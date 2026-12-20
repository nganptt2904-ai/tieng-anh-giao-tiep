/* DỊCH VIỆT → ANH (Luyện viết) — phần LOGIC, không đụng giao diện (thêm 2026-12-20, học viên: «luyện viết thêm phần từ tiếng Việt ra tiếng Anh»).
   Lấy câu từ kho đã soát của trang: (1) Cấu trúc câu — câu ví dụ nói / viết + dịch Việt; (2) Từ vựng — câu ví dụ của từng CỤM + dịch Việt.
   Kiểm tra chạy NGAY TRÊN MÁY (không gửi bài đi đâu): có dùng đúng cụm cần luyện không · trùng bao nhiêu từ nội dung với đáp án mẫu · kho lỗi người Việt hay gặp (viet_loi_hay_gap.js).
   Một câu tiếng Việt có NHIỀU cách dịch đúng → máy chỉ so với MỘT đáp án mẫu, nên kết quả chỉ là gợi ý; người học tự đối chiếu rồi tự chấm. Kiểm bằng code/test_viet_dich.js. */
(function(){
  var STOP = {a:1,an:1,the:1,to:1,of:1,in:1,on:1,at:1,for:1,and:1,or:1,is:1,are:1,was:1,were:1,be:1,been:1,am:1,it:1,its:1,this:1,that:1,with:1,my:1,your:1,his:1,her:1,our:1,their:1,i:1,you:1,he:1,she:1,we:1,they:1,do:1,does:1,did:1,will:1,would:1,can:1,could:1,s:1,t:1,d:1,ll:1,re:1,ve:1,m:1};
  function plain(s){ return String(s == null ? '' : s).replace(/\*\*/g, ''); }
  function tokens(s){ return plain(s).toLowerCase().replace(/[’']/g, ' ').replace(/[^a-z0-9\s-]/g, ' ').split(/[\s-]+/).filter(Boolean); }
  function stem(w){   // cắt đuôi chia từ, rồi bỏ e / y / i cuối + chữ đôi cuối: take = takes = taking · try = tried · make = making
    if(w.length > 5 && /ing$/.test(w)) w = w.slice(0, -3); else if(w.length > 4 && /ed$/.test(w)) w = w.slice(0, -2); else if(w.length > 4 && /es$/.test(w)) w = w.slice(0, -2); else if(w.length > 3 && /s$/.test(w)) w = w.slice(0, -1);
    if(w.length > 2) w = w.replace(/[eyi]$/, '');
    return w.replace(/([^aeiou])\1$/, '$1');
  }
  function content(s){ return tokens(s).filter(function(w){ return !STOP[w]; }).map(stem); }
  function boldKey(s){ var m = String(s).match(/\*\*(.+?)\*\*/); return m ? m[1] : ''; }
  function clean(s){ return String(s).replace(/\s*\((?:[nvNV]|adj|adv|nhấn[^)]*)\)\s*$/, ''); }   // bỏ chú thích loại từ / nhấn mạnh làm lộ đáp án

  // kho câu: [{vn, en, key, hint, m, grp}]
  function pool(opts){
    opts = opts || {};
    var out = [], src = opts.source || 'ct';
    if(src === 'ct'){
      (window.CAU_TRUC || []).forEach(function(s){
        if(opts.sub && opts.sub !== 'all' && s.g !== opts.sub) return;
        (s.ex || []).forEach(function(e){
          if(opts.reg && opts.reg !== 'all' && e[2] !== opts.reg) return;
          if(!e[1]) return;
          out.push({vn: clean(e[1]), en: plain(e[0]), key: boldKey(e[0]), hint: s.f, m: e[2], grp: s.g, src: 'ct'});
        });
      });
    } else {
      (window.VOCAB || []).forEach(function(v){
        if(opts.sub && opts.sub !== 'all' && v.t !== opts.sub) return;
        (v.phrases || []).forEach(function(p){
          if(!p.ex || !p.exVN) return;
          out.push({vn: clean(p.exVN), en: plain(p.ex), key: boldKey(p.ex), hint: p.p + ' — ' + p.vn, m: null, grp: v.t, src: 'vocab'});
        });
        ((window.VOCAB_MORE || {})[v.w] || []).forEach(function(e){      // ví dụ thêm có nhãn nói / viết
          if(opts.reg && opts.reg !== 'all' && e[2] !== opts.reg) return;
          out.push({vn: clean(e[1]), en: e[0], key: '', hint: v.w + ' — ' + plain(v.vn || ''), m: e[2], grp: v.t, src: 'vocab'});
        });
      });
    }
    return out;
  }

  // so bài làm với đáp án mẫu
  function check(user, item){
    var u = String(user || '').trim();
    var res = {empty: !u, exact: false, keyUsed: null, keyMissing: [], overlap: 0, missing: [], local: []};
    if(!u) return res;
    res.exact = tokens(u).join(' ') === tokens(item.en).join(' ');
    var us = content(u), usSet = {}; us.forEach(function(w){ usSet[w] = 1; });
    if(item.key){      // cụm cần luyện (VD «want to»): xét MỌI từ kể cả «to», và phải đứng LIỀN nhau theo thứ tự (không để «want» ở chỗ này, «to» ở chỗ khác)
      var kt = tokens(item.key).map(stem), ut = tokens(u).map(stem), found = false;
      for(var i = 0; i + kt.length <= ut.length && kt.length; i++){
        var ok = true;
        for(var j = 0; j < kt.length; j++){ if(ut[i + j] !== kt[j]){ ok = false; break; } }
        if(ok){ found = true; break; }
      }
      res.keyMissing = kt.filter(function(w){ return ut.indexOf(w) < 0; });
      res.keyUsed = kt.length ? found : null;
    }
    var rs = content(item.en), seen = {}, hit = 0;
    rs.forEach(function(w){ if(seen[w]) return; seen[w] = 1; if(usSet[w]) hit++; else res.missing.push(w); });
    var n = Object.keys(seen).length;
    res.overlap = n ? hit / n : 0;
    if(window.vietLocalMatches) res.local = window.vietLocalMatches(u);
    return res;
  }
  window.VietDich = {pool: pool, check: check, tokens: tokens, content: content, boldKey: boldKey};
})();
