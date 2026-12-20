/* Hình minh họa cho trang Bảng IPA — TỰ VẼ bằng SVG (không dùng ảnh có sẵn của ai).
   (1) 13 khẩu hình môi theo NHÓM (kiểu bảng khẩu hình chữ cái): nhiều âm dùng chung 1 hình, chỉ là DÁNG MIỆNG GẦN ĐÚNG —
       KHÔNG phân biệt được các âm giống nhau (VD /iː/ và /ɪ/); phần phân biệt nằm ở mẹo + sơ đồ lưỡi.
   (2) Sơ đồ vị trí lưỡi cho 20 nguyên âm (hình thang đóng/mở – trước/sau), vị trí GẦN ĐÚNG theo bảng nguyên âm IPA (giọng Anh chuẩn).
   Dùng bởi phat_am_ipa.html. Hàm: ipaMouthKey(sym), ipaMouthSvg(key), ipaMouthLabel(key), ipaVowelChart(sym, color). */
(function(){
  var CX = 60, CY = 40;
  var LIP = '#d9453b', LIP_LINE = '#a52c25', INNER = '#4a1414', TEETH = '#ffffff', TEETH_LINE = '#cfd4da', TONGUE = '#e8837a';

  function hw(irx, iry, y){ var d = (y - CY) / iry; return irx * Math.sqrt(Math.max(0, 1 - d * d)); }
  // răng trên: phần elip bên trên đường cắt y0 · răng dưới: phần elip bên dưới đường cắt y1
  function topTeeth(irx, iry, t){
    if(!t) return '';
    var y0 = CY - iry + t, w = hw(irx, iry, y0), s = '';
    s += '<path d="M' + (CX - w) + ',' + y0 + ' A' + irx + ',' + iry + ' 0 0 1 ' + (CX + w) + ',' + y0 + ' Z" fill="' + TEETH + '"/>';
    for(var k = -2; k <= 2; k += 1){ if(!k) continue; var x = CX + k * irx * 0.28, yt = CY - iry * Math.sqrt(Math.max(0, 1 - Math.pow((x - CX) / irx, 2)));
      if(yt < y0) s += '<line x1="' + x + '" y1="' + yt + '" x2="' + x + '" y2="' + y0 + '" stroke="' + TEETH_LINE + '" stroke-width="1"/>'; }
    return s;
  }
  function botTeeth(irx, iry, t){
    if(!t) return '';
    var y1 = CY + iry - t, w = hw(irx, iry, y1), s = '';
    s += '<path d="M' + (CX - w) + ',' + y1 + ' A' + irx + ',' + iry + ' 0 0 0 ' + (CX + w) + ',' + y1 + ' Z" fill="' + TEETH + '"/>';
    for(var k = -2; k <= 2; k += 1){ if(!k) continue; var x = CX + k * irx * 0.28, yb = CY + iry * Math.sqrt(Math.max(0, 1 - Math.pow((x - CX) / irx, 2)));
      if(yb > y1) s += '<line x1="' + x + '" y1="' + y1 + '" x2="' + x + '" y2="' + yb + '" stroke="' + TEETH_LINE + '" stroke-width="1"/>'; }
    return s;
  }
  function el(cx, cy, rx, ry, fill, stroke, sw){ return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + '/>'; }
  function wrap(inner){ return '<svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" focusable="false">' + inner + '</svg>'; }
  // mouth(lipRx, lipRy, innerRx, innerRy, topT, botT, extra) — extra = SVG vẽ SAU răng (lưỡi, môi dưới…)
  function mouth(lrx, lry, irx, iry, tt, bt, extra){
    return wrap(el(CX, CY, lrx, lry, LIP, LIP_LINE, 2.5) + el(CX, CY, irx, iry, INNER) + topTeeth(irx, iry, tt) + botTeeth(irx, iry, bt) + (extra || ''));
  }

  var MOUTH = {
    aei:   mouth(52, 26, 44, 19, 10, 8, el(CX, 51, 18, 5, TONGUE)),
    o:     mouth(26, 36, 17, 27, 4, 0, el(CX, 58, 10, 6, TONGUE)),
    cdnst: mouth(52, 18, 44, 10, 9, 8, ''),
    gk:    mouth(50, 24, 42, 17, 9, 0, el(CX, 49, 20, 7, TONGUE)),
    nt:    mouth(48, 22, 40, 15, 8, 4, el(CX, 51, 17, 5, TONGUE)),
    l:     mouth(50, 24, 42, 17, 9, 7, el(CX, 34, 14, 6, TONGUE)),
    bmp:   wrap(el(CX, CY, 46, 12, LIP, LIP_LINE, 2.5) + '<path d="M16,40 Q60,45 104,40" fill="none" stroke="#7a1a16" stroke-width="2.5" stroke-linecap="round"/>'),
    fv:    mouth(46, 20, 38, 12, 10, 0, el(CX, 49, 33, 7, LIP, LIP_LINE, 2)),
    ee:    mouth(56, 18, 50, 11, 8, 7, ''),
    th:    mouth(50, 22, 42, 15, 9, 8, el(CX, 41, 20, 6.5, TONGUE)),
    chjsh: mouth(30, 20, 20, 11, 6, 5, ''),
    u:     mouth(44, 30, 36, 24, 8, 0, el(CX, 56, 22, 8, TONGUE)),
    qw:    wrap(el(CX, CY, 15, 15, LIP, LIP_LINE, 2.5) + el(CX, CY, 8, 8, INNER))
  };
  var LABEL = {
    aei:   'Miệng mở rộng, môi kéo ngang (A E I)',
    o:     'Môi tròn, miệng mở theo chiều dọc (O)',
    cdnst: 'Răng gần khít, môi hé (C D N S T X Z)',
    gk:    'Miệng hé vừa, gốc lưỡi nâng lên chạm vòm mềm (G K)',
    nt:    'Miệng hé, môi và lưỡi thả lỏng (âm trung tính, gần như không chủ động tạo dáng)',
    l:     'Đầu lưỡi chạm lợi hàm trên (L)',
    bmp:   'Hai môi khép chặt (B M P)',
    fv:    'Răng trên chạm môi dưới (F V)',
    ee:    'Môi kéo ngang như đang cười (Ee)',
    th:    'Đầu lưỡi thè giữa hai hàm răng (TH)',
    chjsh: 'Môi chu ra phía trước (CH J SH R)',
    u:     'Miệng mở to, hàm hạ thấp (giống nhóm “U” ở slide 4 của cô — do bên soạn tự ghép)',
    qw:    'Môi tròn nhỏ (Q W U)'
  };
  // âm → nhóm khẩu hình (gần đúng, do bên soạn gán — chưa ai đối chiếu với giáo viên phát âm)
  var OF = {
    'iː':'ee','ɪ':'aei','ʊ':'qw','uː':'qw','ɪə':'aei','eɪ':'ee','e':'aei','ə':'nt','ɜː':'nt','ɔː':'o','ʊə':'qw','ɔɪ':'o','əʊ':'o',
    'æ':'aei','ʌ':'nt','ɑː':'u','ɒ':'o','eə':'aei','aɪ':'aei','aʊ':'u',
    'p':'bmp','b':'bmp','t':'cdnst','d':'cdnst','tʃ':'chjsh','dʒ':'chjsh','k':'gk','ɡ':'gk','f':'fv','v':'fv','θ':'th','ð':'th',
    's':'cdnst','z':'cdnst','ʃ':'chjsh','ʒ':'chjsh','m':'bmp','n':'cdnst','ŋ':'gk','h':'nt','l':'l','r':'chjsh','w':'qw','j':'ee'
  };

  // ---- sơ đồ vị trí lưỡi (px: 0 = trước … 1 = sau · py: 0 = đóng … 1 = mở) ----
  var VPOS = {
    'iː':[0.04,0.00], 'ɪ':[0.30,0.20], 'e':[0.10,0.50], 'æ':[0.14,0.88], 'ə':[0.50,0.45], 'ɜː':[0.50,0.60],
    'ʌ':[0.74,0.68], 'ɑː':[0.86,1.00], 'ɒ':[0.95,0.90], 'ɔː':[0.97,0.58], 'ʊ':[0.70,0.20], 'uː':[0.97,0.00]
  };
  var VGLIDE = { // nguyên âm đôi: [bắt đầu, kết thúc] (tên nguyên âm đơn hoặc [px,py])
    'ɪə':['ɪ','ə'], 'eɪ':['e','ɪ'], 'ʊə':['ʊ','ə'], 'ɔɪ':['ɔː','ɪ'], 'əʊ':['ə','ʊ'], 'eə':['e','ə'], 'aɪ':[[0.45,0.92],'ɪ'], 'aʊ':[[0.45,0.92],'ʊ']
  };
  var TOP = 22, BOT = 128, L0 = 30, L1 = 112, R = 214;
  function pt(p){ var y = TOP + (BOT - TOP) * p[1], left = L0 + (L1 - L0) * p[1]; return [left + p[0] * (R - left), y]; }
  function ref(v){ return typeof v === 'string' ? VPOS[v] : v; }
  function r1(n){ return Math.round(n * 10) / 10; }

  var uid = 0; // id mũi tên riêng cho từng hình (resource trong thẻ đang ẩn display:none có thể không dùng được)
  function vowelChart(sym, color){
    var mid_ = 'vca' + (++uid);
    var isGlide = !!VGLIDE[sym];
    if(!VPOS[sym] && !isGlide) return '';
    var s = '<svg viewBox="0 0 240 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sơ đồ vị trí lưỡi gần đúng của /' + sym + '/" focusable="false">';
    s += '<defs><marker id="' + mid_ + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="' + color + '"/></marker></defs>';
    s += '<polygon points="' + L0 + ',' + TOP + ' ' + R + ',' + TOP + ' ' + R + ',' + BOT + ' ' + L1 + ',' + BOT + '" fill="#f7f9fb" stroke="#b9c2cc" stroke-width="1.5"/>';
    var mid = pt([0, 0.5]), midR = pt([1, 0.5]);
    s += '<line x1="' + r1(mid[0]) + '" y1="' + r1(mid[1]) + '" x2="' + R + '" y2="' + r1(midR[1]) + '" stroke="#dde3e9" stroke-dasharray="3 3"/>';
    var cTop = pt([0.5, 0]), cBot = pt([0.5, 1]);
    s += '<line x1="' + r1(cTop[0]) + '" y1="' + TOP + '" x2="' + r1(cBot[0]) + '" y2="' + BOT + '" stroke="#dde3e9" stroke-dasharray="3 3"/>';
    // nhãn trục
    s += '<text x="' + L0 + '" y="14" font-size="10" fill="#7b8794">Trước</text><text x="' + R + '" y="14" font-size="10" fill="#7b8794" text-anchor="end">Sau</text>';
    s += '<text x="2" y="' + (TOP + 4) + '" font-size="10" fill="#7b8794">Đóng</text><text x="2" y="' + (BOT + 3) + '" font-size="10" fill="#7b8794">Mở</text>';
    // chấm mờ cho 12 nguyên âm đơn
    Object.keys(VPOS).forEach(function(k){
      var p = pt(VPOS[k]), on = (k === sym);
      if(on) return;
      if(isGlide && VGLIDE[sym].indexOf(k) >= 0) return; // điểm đầu/đích của nguyên âm đôi: để nhãn đậm
      var rt = VPOS[k][0] > 0.85;
      s += '<circle cx="' + r1(p[0]) + '" cy="' + r1(p[1]) + '" r="3" fill="#c3ccd6"/><text x="' + r1(rt ? p[0] - 5 : p[0] + 5) + '" y="' + r1(p[1] + 3.5) + '" font-size="10" fill="#8c97a3"' + (rt ? ' text-anchor="end"' : '') + '>' + k + '</text>';
    });
    if(isGlide){
      var a = pt(ref(VGLIDE[sym][0])), b = pt(ref(VGLIDE[sym][1]));
      s += '<line x1="' + r1(a[0]) + '" y1="' + r1(a[1]) + '" x2="' + r1(b[0]) + '" y2="' + r1(b[1]) + '" stroke="' + color + '" stroke-width="2.5" marker-end="url(#' + mid_ + ')"/>';
      s += '<circle cx="' + r1(a[0]) + '" cy="' + r1(a[1]) + '" r="4.5" fill="' + color + '"/>';
      var ra = a[0] > 150;
      s += '<text x="' + r1(ra ? a[0] - 8 : a[0] + 8) + '" y="' + r1(a[1] + (a[1] > 100 ? -6 : 4)) + '" font-size="13" font-weight="700" fill="' + color + '" stroke="#fff" stroke-width="3" paint-order="stroke"' + (ra ? ' text-anchor="end"' : '') + '>' + sym + '</text>';
    } else {
      var p0 = pt(VPOS[sym]);
      s += '<circle cx="' + r1(p0[0]) + '" cy="' + r1(p0[1]) + '" r="6" fill="' + color + '"/>';
      var rt0 = VPOS[sym][0] > 0.85;
      s += '<text x="' + r1(rt0 ? p0[0] - 9 : p0[0] + 9) + '" y="' + r1(p0[1] + 4) + '" font-size="13" font-weight="700" fill="' + color + '"' + (rt0 ? ' text-anchor="end"' : '') + '>' + sym + '</text>';
    }
    return s + '</svg>';
  }

  window.IPA_MOUTH_KEYS = Object.keys(MOUTH);
  window.ipaMouthKey = function(sym){ return OF[sym] || ''; };
  window.ipaMouthSvg = function(key){ return MOUTH[key] || ''; };
  window.ipaMouthLabel = function(key){ return LABEL[key] || ''; };
  window.ipaVowelChart = vowelChart;
  window.IPA_HAS_VOWEL_POS = function(sym){ return !!(VPOS[sym] || VGLIDE[sym]); };
})();
