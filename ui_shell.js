/* ui_shell.js — phần JS rất nhỏ của lớp giao diện chung (2026-12-13): (1) thêm khối thương hiệu vào thanh điều hướng dọc (màn ≥1024px, ẩn bằng CSS ở màn nhỏ);
   (2) chú giải dài (.legendbox) thu gọn + nút «Xem thêm / Thu gọn». KHÔNG đổi nội dung / ID / class sẵn có, KHÔNG gọi mạng, KHÔNG lưu gì. */
(function(){
  try{
    var nav = document.querySelector('nav.tabs');
    if(nav && !nav.querySelector('.brand')){
      var b = document.createElement('div'); b.className = 'brand';
      b.innerHTML = '<span class="logo">EN</span><span><b>Tiếng Anh giao tiếp</b><small>Sổ tay học mỗi ngày</small></span>';
      nav.insertBefore(b, nav.firstChild);
    }
    document.querySelectorAll('.legendbox').forEach(function(box){
      if((box.textContent || '').length < 170 || box.querySelector('input,select,button,textarea,.key,.chip')) return;
      box.classList.add('clamp');
      var t = document.createElement('button'); t.type = 'button'; t.className = 'legend-toggle'; t.textContent = 'Xem thêm ▾';
      t.addEventListener('click', function(){ var o = box.classList.toggle('open'); t.textContent = o ? 'Thu gọn ▴' : 'Xem thêm ▾'; });
      box.parentNode.insertBefore(t, box.nextSibling);
    });
  }catch(e){}
})();
