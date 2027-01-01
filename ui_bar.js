/* Đóng khung “🔊 Giọng đọc” khi bấm ra ngoài hoặc nhấn Esc (dùng chung cho các trang có thanh đầu trang chuẩn). */
(function(){
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape'){ document.querySelectorAll('details.vbox[open]').forEach(function(v){ v.open = false; }); } });
  document.addEventListener('click', function(e){ document.querySelectorAll('details.vbox[open]').forEach(function(v){ if(!v.contains(e.target)) v.open = false; }); });
})();

/* Tìm kiếm dùng chung cho 3 trang Từ vựng / Cấu trúc câu / Ngữ pháp nền (2026-11-25):
   · phạm vi: “tiêu đề” (mặc định) hoặc “tất cả (gồm ví dụ)” — ô chọn tự chèn sau ô tìm kiếm;
   · khớp NGUYÊN TỪ (từ ≤2 chữ phải khớp đúng cả từ: “to” không ra “today”; từ ≥3 chữ khớp đầu từ để gõ dở vẫn ra);
   · bỏ dấu tiếng Việt + gộp ’ thành ' ở cả hai phía;
   · test() trả 0 = khớp ở tiêu đề · 1 = chỉ khớp ở phần ví dụ / nội dung · -1 = không khớp (trang dùng số này để xếp tiêu đề lên trước). */
window.UISearch = (function(){
  function low(t){ return String(t == null ? '' : t).toLowerCase().replace(/[’‘]/g,"'"); }
  function strip(t){ return t.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d'); }
  function norm(t){ return strip(low(t)); }
  var cache = new Map();
  /* mỗi từ giữ cả dạng CÓ DẤU (w) và đã bỏ dấu (s); v = từ có dấu tiếng Việt */
  function tokens(t){
    var key = String(t == null ? '' : t), c = cache.get(key);
    if(c) return c;
    c = low(key).split(/[^a-z0-9'à-ỹđ]+/).map(function(w){ return w.replace(/^'+|'+$/g,''); }).filter(Boolean).map(function(w){
      var s = strip(w.normalize('NFC')); return { w: w.normalize('NFC'), s: s, v: s !== w.normalize('NFC') };
    });
    if(cache.size > 4000) cache.clear();
    cache.set(key, c);
    return c;
  }
  /* từ tiếng Anh: khớp đúng cả từ (≥3 chữ: khớp đầu từ). Từ có dấu tiếng Việt chỉ được khớp bằng dạng KHÔNG dấu khi gõ ≥4 chữ
     (để “the” không ra “thế / thể”, “do” không ra “đo / độ”), còn gõ có dấu thì so đúng dấu. */
  function wordHit(q, o){
    if(o.w === q.w || (q.w.length >= 3 && o.w.indexOf(q.w) === 0)) return true;
    return !q.v && o.v && q.w.length >= 4 && (o.s === q.w || o.s.indexOf(q.w) === 0);
  }
  function hasAll(qt, words){
    return qt.every(function(q){ return words.some(function(o){ return wordHit(q, o); }); });
  }
  function test(q, title, body, scope){
    var qt = tokens(q);
    if(!qt.length){
      var raw = norm(String(q).trim());
      if(!raw) return 0;
      if(norm(title).indexOf(raw) >= 0) return 0;
      return (scope === 'all' && norm(body).indexOf(raw) >= 0) ? 1 : -1;
    }
    var tw = tokens(title);
    if(hasAll(qt, tw)) return 0;
    if(scope === 'all' && hasAll(qt, tw.concat(tokens(body)))) return 1;
    return -1;
  }
  function mount(input, onChange){
    var sel = document.createElement('select');
    sel.id = 'selScope'; sel.setAttribute('autocomplete','off'); sel.title = 'Phạm vi tìm kiếm';
    sel.innerHTML = '<option value="title">Tìm: tiêu đề</option><option value="all">Tìm: cả ví dụ</option>';
    input.parentNode.insertBefore(sel, input.nextSibling);
    sel.addEventListener('change', function(){ sel.classList.toggle('on', sel.value === 'all'); onChange(); });
    return { scope: function(){ return sel.value; } };
  }
  return { norm: norm, tokens: tokens, test: test, mount: mount,
    tag: '<div class="hit-note">🔎 khớp trong ví dụ / nội dung, không phải ở tiêu đề</div>' };
})();

/* Mục lục nhóm bên trái (2026-11-25): chỉ hiện khi màn hình rộng ≥1400px; dựng lại sau mỗi lần render từ các `.theme-title` trong danh sách. */
window.UIToc = (function(){
  var nav = null, styled = false;
  function css(){
    if(styled) return; styled = true;
    var st = document.createElement('style');
    st.textContent = '.toc{display:none}.theme-title{scroll-margin-top:120px}' +
      '@media (min-width:1400px){.toc{display:block;position:fixed;top:232px;left:calc(50% - 460px - 230px);width:210px;max-height:calc(100vh - 252px);overflow:auto;font-size:12.5px;line-height:1.35;z-index:5}' +
      '.toc b{display:block;margin:0 0 6px 8px;color:var(--sub);font-size:12px}' +
      '.toc a{display:block;padding:5px 8px;border-radius:6px;color:var(--ink);text-decoration:none;cursor:pointer}' +
      '.toc a:hover{background:rgba(12,90,143,.14);color:var(--accent)}}';
    document.head.appendChild(st);
  }
  function build(list){
    css();
    if(!nav){ nav = document.createElement('nav'); nav.className = 'toc'; nav.setAttribute('aria-label','Mục lục nhóm'); document.body.appendChild(nav); }
    var ts = list.querySelectorAll('.theme-title');
    nav.innerHTML = '<b>Mục lục</b>';
    nav.style.display = ts.length < 2 ? 'none' : '';
    ts.forEach(function(t){
      var a = document.createElement('a'); a.href = '#';
      a.textContent = t.textContent.replace(/\s*\(\d+[^)]*\)\s*$/, '');
      a.addEventListener('click', function(e){ e.preventDefault(); t.scrollIntoView({behavior:'smooth', block:'start'}); });
      nav.appendChild(a);
    });
  }
  return { build: build };
})();

/* Điện thoại: thanh tab cuộn ngang → đưa tab đang xem vào giữa khung nhìn (2026-11-25). */
(function(){
  function go(){ var t = document.querySelector('.tabs'), on = t && t.querySelector('a.on'); if(on) t.scrollLeft = Math.max(0, on.offsetLeft - (t.clientWidth - on.offsetWidth) / 2); }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();

/* Lưới ô + cửa sổ chi tiết dùng chung (2026-11-26, dùng ở trang Cấu trúc câu; trang Từ vựng có bản riêng cùng kiểu).
   Trang gọi: UIGrid.ensure(); mỗi lần render: UIGrid.set([{build:()=>Node, hit:bool}, ...]) rồi UIGrid.tile({...}) cho từng ô.
   Cửa sổ: ◀ ▶ / phím ← → đổi mục (không bắt khi đang gõ ở ô nhập), Esc / ✕ / bấm nền đóng, giữ focus trong cửa sổ (Tab), khóa cuộn nền. */
window.UIGrid = (function(){
  var items = [], cur = -1, modal = null, built = false;
  function css(){
    var st = document.createElement('style');
    st.textContent =
      '.tiles{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:6px}' +
      '.wtile{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-width:112px;max-width:170px;padding:8px 12px;border:1.5px solid #5fb37b;background:#e8f5ec;border-radius:12px;cursor:pointer;font-family:inherit;color:var(--ink)}' +
      '.wtile.wide{min-width:170px;max-width:300px}.wtile.hasb{padding-top:18px}' +
      '.wtile.lv-med{border-color:#cf9f2e;background:#fff4de}.wtile.lv-hard{border-color:#d07474;background:#fdeaea}' +
      '.wtile .tb{position:absolute;top:2px;right:6px;font-size:10px;font-weight:600;color:#555}' +
      '.wtile:hover{filter:brightness(.96);box-shadow:0 1px 5px rgba(0,0,0,.12)}.wtile.hit2{border-style:dashed}.wtile.cur{outline:2px solid var(--accent)}' +
      '.wtile .tw{font-size:16px;font-weight:700;line-height:1.25;text-align:center;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}' +
      '.wtile .tv{font-size:12px;color:var(--sub);line-height:1.25;text-align:center}' +
      '.wtile .th{position:absolute;top:2px;left:6px;font-size:11px}' +
      '.wmodal{display:none;position:fixed;inset:0;z-index:50;background:rgba(15,30,45,.45);align-items:flex-start;justify-content:center;padding:4vh 10px;padding-top:4dvh}.wmodal.open{display:flex}' +
      '.wbox{background:var(--bg,#f7f9fb);border-radius:14px;width:min(760px,100%);max-height:92vh;max-height:92dvh;overflow:auto;overscroll-behavior:contain;padding:10px 14px 16px;box-shadow:0 10px 40px rgba(0,0,0,.3)}' +
      '.wbar{position:sticky;top:-10px;z-index:2;display:flex;gap:8px;align-items:center;background:var(--bg,#f7f9fb);padding:6px 0 8px;margin-bottom:6px}' +
      '.wbar button{padding:6px 12px;border:1px solid var(--line);border-radius:8px;background:#fff;font-size:13px;cursor:pointer;color:var(--ink)}.wbar button:disabled{opacity:.4;cursor:default}.wbar .wclose{margin-left:auto}' +
      '#wcount{font-size:13px;color:var(--sub)}body.wlock{overflow:hidden}.wbox .card{margin-bottom:0}';
    document.head.appendChild(st);
  }
  function isOpen(){ return !!modal && modal.classList.contains('open'); }
  function open(i){
    if(i < 0 || i >= items.length) return;
    var was = isOpen(); cur = i;
    var inModal = was && modal.contains(document.activeElement);
    var body = modal.querySelector('#wbody'); body.innerHTML = '';
    var node;
    try{ node = items[i].build(); } catch(err){ node = document.createElement('div'); node.textContent = 'Không hiển thị được mục này.'; }
    body.appendChild(node);
    if(items[i].hit && node.insertAdjacentHTML) node.insertAdjacentHTML('afterbegin', window.UISearch ? UISearch.tag : '');
    modal.querySelector('#wcount').textContent = (i + 1) + ' / ' + items.length;
    modal.classList.add('open'); document.body.classList.add('wlock');
    document.querySelectorAll('.wtile.cur').forEach(function(e){ e.classList.remove('cur'); });
    var tl = document.querySelector('.wtile[data-i="' + i + '"]'); if(tl) tl.classList.add('cur');
    modal.querySelector('.wbox').scrollTop = 0;
    modal.querySelector('.wprev').disabled = i === 0; modal.querySelector('.wnext').disabled = i === items.length - 1;
    if(!was) modal.querySelector('.wclose').focus();   // đổi mục bằng ◀ ▶ thì giữ focus ở nút đó
    else if(inModal && (!modal.contains(document.activeElement) || document.activeElement.disabled)){   // đi tới đầu/cuối: nút vừa bấm bị vô hiệu → chuyển focus sang nút còn lại
      (i === items.length - 1 ? modal.querySelector('.wprev') : modal.querySelector('.wnext')).focus();
    }
  }
  function close(noFocus){
    if(!isOpen()) return;
    modal.classList.remove('open'); document.body.classList.remove('wlock');
    var tl = document.querySelector('.wtile.cur'); if(tl){ tl.classList.remove('cur'); if(noFocus !== true) tl.focus(); }
  }
  function ensure(){
    if(built) return; built = true; css();
    modal = document.createElement('div'); modal.id = 'wmodal'; modal.className = 'wmodal';
    modal.setAttribute('role','dialog'); modal.setAttribute('aria-modal','true'); modal.setAttribute('aria-label','Chi tiết');
    modal.innerHTML = '<div class="wbox"><div class="wbar"><button type="button" class="wprev" title="Trước (←)" aria-label="Trước">◀</button><span id="wcount"></span><button type="button" class="wnext" title="Sau (→)" aria-label="Sau">▶</button><button type="button" class="wclose" title="Đóng (Esc)">✕ Đóng</button></div><div id="wbody"></div></div>';
    document.body.appendChild(modal);
    modal.addEventListener('click', function(e){
      if(e.target === modal || e.target.closest('.wclose')) close();
      else if(e.target.closest('.wprev')) open(cur - 1);
      else if(e.target.closest('.wnext')) open(cur + 1);
    });
    document.addEventListener('click', function(e){ var t = e.target.closest('.wtile'); if(t && t.dataset.i !== undefined) open(+t.dataset.i); });
    document.addEventListener('keydown', function(e){
      if(!isOpen()) return;
      if(e.key === 'Escape'){ close(); return; }
      if(e.key === 'Tab'){
        var f = [].slice.call(modal.querySelectorAll('button:not([disabled])')); if(!f.length) return;
        var i = f.indexOf(document.activeElement);
        if(e.shiftKey && i <= 0){ e.preventDefault(); f[f.length - 1].focus(); } else if(!e.shiftKey && (i === -1 || i === f.length - 1)){ e.preventDefault(); f[0].focus(); }
        return;
      }
      if(/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
      if(e.key === 'ArrowLeft'){ e.preventDefault(); open(cur - 1); } else if(e.key === 'ArrowRight'){ e.preventDefault(); open(cur + 1); }
    });
  }
  function set(arr){ close(true); items = arr; cur = -1; }
  /* o = {title, sub, cls (chuỗi class thêm), hit, tip}; index = vị trí trong mảng truyền cho set() */
  function tile(o, index){
    var b = document.createElement('button'); b.type = 'button'; b.className = 'wtile ' + (o.cls || '') + (o.hit ? ' hit2' : '') + ((o.badge || o.hit) ? ' hasb' : ''); b.dataset.i = index;
    if(o.tip) b.title = o.tip;
    var tw = document.createElement('span'); tw.className = 'tw'; tw.textContent = o.title; b.appendChild(tw);
    var tv = document.createElement('span'); tv.className = 'tv'; tv.textContent = o.sub || ''; b.appendChild(tv);
    if(o.badge){ var tb = document.createElement('span'); tb.className = 'tb'; tb.textContent = o.badge; b.appendChild(tb); }
    if(o.hit){ var th = document.createElement('span'); th.className = 'th'; th.title = 'chỉ khớp trong ví dụ / nội dung'; th.textContent = '🔎'; b.appendChild(th); }
    return b;
  }
  return { ensure: ensure, set: set, tile: tile, open: open, close: close, isOpen: isOpen };
})();

/* UIFmt — trình bày lời giải thích cho dễ nhìn (2026-12-19; học viên: «giải thích viết luông tuồng, cần rõ ràng, dễ nhìn»; sửa 2026-12-20 theo vòng soi lỗi độc lập).
   Nhận chuỗi thô (có **đậm**), trả HTML đã escape: dòng bắt đầu «- » = gạch đầu dòng; «\n» = xuống dòng; câu có ≥2 phần cách nhau « · » (ngoài ngoặc và ngoài **đậm**) = danh sách;
   đoạn dài nhiều câu = tách mỗi câu một dòng; chuỗi có ≥3 mục «(1) (2) (3)» hoặc ≥2 mục số tròn «① ②» = danh sách đánh số. KHÔNG đổi chữ — chỉ đổi cách xuống dòng và bỏ dấu «;» / «.» ở CUỐI mục danh sách.
   Bọc kết quả trong phần tử có class «fmt». */
window.UIFmt = (function(){
  var UPPER = 'A-ZÀ-ÖØ-ÞĂĐƠƯẠẢẤẦẨẪẬẮẰẲẴẶẸẺẼẾỀỂỄỆỈỊỌỎỐỒỔỖỘỚỜỞỠỢỤỦỨỪỬỮỰỲỴỶỸ';   // chữ HOA tường minh (khoảng À-Ỹ bao luôn chữ thường có dấu)
  var ABBR = /(^|[\s(])([A-Za-z]|e\.g|i\.e|v\.v|VD|vs|etc|Mr|Mrs|Ms|Dr|Prof|St)\.$|[A-Za-z]\.[A-Za-z]\.$/;
  var UPPER_RE = new RegExp('^[ ]+[' + UPPER + ']');   // sau dấu câu chỉ cần xét khoảng trắng thường (ví dụ trong dữ liệu không xuống dòng ở đó)
  function starts(x){ return /^\s+\*\*/.test(x) || UPPER_RE.test(x); }
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
  function bold(s){ return esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>'); }
  function balanced(s){ var o = (s.match(/[(\[«]/g) || []).length, c = (s.match(/[)\]»]/g) || []).length; return o === c; }
  function scan(s, onChar){             // duyệt từng ký tự, báo «đang ở ngoài ngoặc ( ) [ ] « » và ngoài **đậm**?» — ngoặc không cân thì bỏ qua kiểm ngoặc
    var depth = 0, inB = false, useDepth = balanced(s);
    for(var i = 0; i < s.length; i++){
      if(s.substr(i, 2) === '**'){ inB = !inB; i++; if(onChar(i - 1, s.substr(i - 1, 2), false) === false) return; continue; }
      var ch = s[i];
      if(useDepth){ if('([«'.indexOf(ch) >= 0) depth++; else if(')]»'.indexOf(ch) >= 0 && depth > 0) depth--; }
      if(onChar(i, ch, depth === 0 && !inB) === false) return;
    }
  }
  function splitTop(s, sep){            // cắt theo sep nhưng KHÔNG cắt trong ngoặc hoặc trong **đậm**
    var out = [], last = 0;
    scan(s, function(i, ch, top){
      if(top && ch === sep.charAt(0) && s.substr(i, sep.length) === sep){ out.push(s.slice(last, i)); last = i + sep.length; }
    });
    out.push(s.slice(last)); return out;
  }
  function sentences(p, force){         // tách câu: sau . ! ? rồi tới chữ HOA hoặc **; force = bỏ ngưỡng độ dài
    if(!force && p.length < 110) return [p];
    var parts = [], last = 0;
    scan(p, function(i, ch, top){
      if(top && ch.length === 1 && '.!?'.indexOf(ch) >= 0 && starts(p.substr(i + 1, 4)) && !ABBR.test(p.slice(Math.max(0, i - 7), i + 1))){ parts.push(p.slice(last, i + 1).trim()); last = i + 1; }
    });
    if(p.slice(last).trim()) parts.push(p.slice(last).trim());
    return parts;
  }
  function ul(items, tag){ return '<' + (tag || 'ul') + '>' + items.map(function(x){ return '<li>' + bold(x) + '</li>'; }).join('') + '</' + (tag || 'ul') + '>'; }
  function block(p){
    p = p.trim(); if(!p) return '';
    var nums = p.match(/\(\d\)\s|[①-⑩]/g), circled = /[①-⑩]/.test(p);
    if(nums && nums.length >= (circled ? 2 : 3)){        // (1) … (2) … (3) …  hoặc ① … ② … (số tròn, từ 2026-12-27)
      var segs = p.split(/\s*(?=\(\d\)\s|[①-⑩])/).filter(Boolean), lead = /^(\(\d\)|[①-⑩])/.test(segs[0]) ? '' : segs.shift();
      var tail = [], last = sentences(segs[segs.length - 1], true);    // mục cuối thường kéo theo các câu ghi chú → tách ra khỏi danh sách
      if(last.length > 1){ segs[segs.length - 1] = last.shift(); tail = last; }
      return (lead ? '<p>' + bold(lead.replace(/[:：]\s*$/, ':')) + '</p>' : '') + ul(segs.map(function(x){ return x.replace(/[;；.]\s*$/, ''); }), 'ul') + tail.map(function(s){ return '<p>' + bold(s) + '</p>'; }).join('');
    }
    return sentences(p).map(function(s){
      var seg = splitTop(s, ' · ');
      if(seg.length >= 2 && seg.every(function(x){ return x.trim().length > 0 && x.length < 120; })) return ul(seg.map(function(x){ return x.trim().replace(/[.;]$/, ''); }));
      return '<p>' + bold(s) + '</p>';
    }).join('');
  }
  function rich(text){
    var lines = String(text == null ? '' : text).split('\n'), html = '', list = [];
    function flush(){ if(list.length){ html += ul(list); list = []; } }
    lines.forEach(function(l){
      if(/^\s*[-•]\s+/.test(l)) list.push(l.replace(/^\s*[-•]\s+/, ''));
      else { flush(); html += block(l); }
    });
    flush(); return html;
  }
  return { rich: rich };
})();
