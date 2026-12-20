/* Lõi dùng chung cho các trang phát âm / luyện: đọc dữ liệu IPA, tạo kho tra IPA cục bộ, đọc thành tiếng UK/US.
   Nạp SAU data_ipa_*.js (và các file data khác muốn đưa vào kho). Không gọi dịch vụ ngoài nào để tra IPA. */
(function(){
  'use strict';
  // ---- 1. Phân tích IPA_RAW -> IPA_SOUNDS ------------------------------------------------
  var TYPE_LABEL = {vm:'Nguyên âm đơn', vd:'Nguyên âm đôi', c:'Phụ âm'};
  var sounds = [], cur = null;
  (window.IPA_RAW || []).forEach(function(block){
    String(block).split('\n').forEach(function(line){
      line = line.trim();
      if(!line) return;
      if(line.charAt(0) === '@'){
        var p = line.slice(1).split('|').map(function(s){return s.trim();});
        cur = {sym:p[0], type:p[1], name:p[2]||'', tip:p[3]||'', vs:p[4]||'', words:[]};
        sounds.push(cur);
      } else if(cur){
        var q = line.split('|');
        if(q.length < 4) return;
        var uk = q[1].trim();
        cur.words.push({w:q[0].trim(), uk:uk, us:(q[2].trim() || uk), vn:q[3].trim()});
      }
    });
  });
  window.IPA_SOUNDS = sounds;
  window.IPA_TYPE_LABEL = TYPE_LABEL;

  // ---- 2. Kho tra IPA cục bộ: từ (chữ thường) -> {uk, us} ---------------------------------
  var kho = Object.create(null);
  function add(w, uk, us){
    if(!w || !uk) return;
    w = String(w).toLowerCase().replace(/[’]/g,"'").trim();
    if(!/^[a-z][a-z'\- ]*$/.test(w)) return;
    uk = String(uk).replace(/\(r\)/g,'');            // sổ tay ghi ˈaʊə(r): UK bỏ r, US thêm r
    us = String(us || uk).replace(/\(r\)/g,'r');
    var e = kho[w];
    if(!e){ kho[w] = {uk:uk, us:us}; return; }
    // đã có: nếu cách đọc khác (vd live /lɪv/ và /laɪv/) thì ghi cả hai, không mất cách nào
    if(e.uk.split(' / ').indexOf(uk) < 0) e.uk += ' / ' + uk;
    if(e.us.split(' / ').indexOf(us) < 0) e.us += ' / ' + us;
  }
  sounds.forEach(function(s){ s.words.forEach(function(x){ add(x.w, x.uk, x.us); }); });
  (window.VOCAB || []).forEach(function(d){
    if(!d.ipaUK) return;
    var w = String(d.w || '').replace(/\s*\/[^/]*\/\s*/g,' ').trim();
    add(w, d.ipaUK.replace(/^\/|\/$/g,''), (d.ipaUS || d.ipaUK).replace(/^\/|\/$/g,'').replace(/\(r\)/g,'(r)'));
  });
  (window.IPA_EXTRA || []).forEach(function(x){ add(x[0], x[1], x[2]); });
  window.IPA_KHO = kho;

  // Tra 1 từ trong kho cục bộ. Không đoán dạng biến đổi (dogs, worked…): thiếu thì trả null để trang hiện “—”.
  window.ipaLookup = function(word){
    var w = String(word || '').toLowerCase().replace(/[’]/g,"'").replace(/^[^a-z]+|[^a-z]+$/g,'');
    if(!w || !kho[w]) return null;
    return {w:w, uk:kho[w].uk, us:kho[w].us};
  };

  // ---- 3. Đọc thành tiếng UK/US -------------------------------------------------------------
  var voices = [];
  function loadVoices(){ voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : []; }
  if(window.speechSynthesis){ window.speechSynthesis.onvoiceschanged = loadVoices; loadVoices(); }
  window.IPA_RATE = 0.9;
  function makeUtterance(text, lang, onWarn){
    var u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    var same = voices.filter(function(v){return v.lang.replace('_','-') === lang;});
    var en = voices.filter(function(v){return v.lang.indexOf(lang.slice(0,2)) === 0;});
    var v = same.filter(function(x){return x.localService;})[0] || en.filter(function(x){return x.localService;})[0] || same[0] || en[0];
    if(v){
      u.voice = v;
      if(!v.localService && !window.__ipaWarned){ window.__ipaWarned = true;
        if(onWarn) onWarn('Lưu ý: giọng đang dùng là giọng trực tuyến (Google) — câu đọc được gửi lên Google (câu đầu tiên đã được gửi trước khi thông báo này hiện). Cài giọng tiếng Anh trong Windows (Settings > Time & Language > Speech) để đọc ngay trên máy.'); }
      else if(v.localService && v.lang.replace('_','-') !== lang && !window.__ipaWarnedAcc){ window.__ipaWarnedAcc = true;
        if(onWarn) onWarn('Máy chưa có giọng ' + lang + ' cài sẵn — đang dùng giọng ' + v.lang + ' nên nút UK có thể nghe giống US. Muốn nghe giọng Anh: Windows Settings > Time & Language > Speech > Add voices > English (United Kingdom).'); }
    }
    u.rate = window.IPA_RATE;
    return u;
  }
  window.ipaSpeak = function(text, lang, onWarn){
    if(!window.speechSynthesis){ alert('Trình duyệt không hỗ trợ đọc thành tiếng. Hãy dùng Chrome.'); return; }
    var u = makeUtterance(text, lang, onWarn);
    window.speechSynthesis.cancel();
    setTimeout(function(){ window.speechSynthesis.speak(u); }, 60); // Chrome hay nuốt câu nếu speak ngay sau cancel
  };
  /* Đọc LIÊN TIẾP nhiều câu (hội thoại). items = [{text, lang}]; onStart(i) khi bắt đầu câu i; onEnd(done) khi kết thúc:
     done=true = đọc hết; done=false = bị dừng (stop()), bị NGẮT bởi lời đọc khác (cancel từ nơi khác) hoặc LỖI giọng (khi đó onWarn nhận 1 thông báo).
     Trả về hàm stop(). Giữ tham chiếu utterance (window.__ipaKeep) để Chrome không dọn rác làm mất sự kiện onend. */
  window.ipaSpeakMany = function(items, onWarn, onStart, onEnd){
    var stopped = false, i = 0, mine = null;
    function finish(done){ if(stopped) return; stopped = true; if(window.__ipaKeep === mine) window.__ipaKeep = null; if(onEnd) onEnd(done); }
    if(!window.speechSynthesis){ alert('Trình duyệt không hỗ trợ đọc thành tiếng. Hãy dùng Chrome.'); finish(false); return function(){}; }
    function next(){
      if(stopped) return;
      if(i >= items.length){ finish(true); return; }
      var idx = i++, u = makeUtterance(items[idx].text, items[idx].lang, onWarn);
      window.__ipaKeep = mine = u;
      u.onstart = function(){ if(onStart && !stopped) onStart(idx); };
      u.onend = function(){ setTimeout(next, 250); };
      u.onerror = function(e){
        if(stopped) return;
        var code = e && e.error;
        if(code === 'canceled' || code === 'interrupted'){ finish(false); return; }   // lời đọc khác chen vào → dừng, KHÔNG tự đọc tiếp
        if(onWarn) onWarn('Giọng đọc của máy báo lỗi' + (code ? ' (' + code + ')' : '') + ' — dừng đọc. Kiểm tra giọng tiếng Anh đã cài trong máy.');
        finish(false);
      };
      window.speechSynthesis.speak(u);
    }
    window.speechSynthesis.cancel();
    setTimeout(next, 60);
    return function stop(){ if(stopped) return; window.speechSynthesis.cancel(); finish(false); };
  };
  window.ipaEsc = function(s){ return String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); };
  window.ipaToast = function(msg){
    var t = document.getElementById('toast');
    if(!t){ t = document.createElement('div'); t.id = 'toast';
      t.style.cssText = 'position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#222;color:#fff;padding:10px 18px;border-radius:8px;font-size:13px;max-width:90vw;z-index:50;transition:opacity .25s;opacity:0';
      document.body.appendChild(t); }
    t.textContent = msg; t.style.opacity = '.95'; clearTimeout(window.ipaToast._t);
    window.ipaToast._t = setTimeout(function(){ t.style.opacity = '0'; }, 5000);
  };
})();
