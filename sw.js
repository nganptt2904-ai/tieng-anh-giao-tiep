const CACHE='tienganh-6f6dab233e88';
const FILES=["data_cau_truc.js","data_dong_tu_bat_quy_tac.js","data_hoi_thoai.js","data_ipa_nguyen_am.js","data_ipa_phu_am.js","data_ipa_thong_dung.js","data_ngu_phap_nen.js","data_nguyen_am.js","data_tu_vung_nhom.js","data_tu_vung_sau.js","data_tu_vung_so_tay.js","data_tu_vung_vidu.js","dong_tu_bat_quy_tac.html","hoi_thoai.html","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","index.html","ipa_core.js","ipa_visuals.js","luyen_doi_thoai.html","luyen_noi.html","luyen_viet.html","manifest.webmanifest","meta_01_doi_song_hang_ngay.html","meta_02_cau_truc_giao_tiep.html","ngu_phap_nen.html","nguyen_am.html","phan_hoi/luyen_noi_phan_hoi.js","phan_hoi/luyen_viet_phan_hoi.js","phat_am_ipa.html","thuc_hanh.html","ui_bar.css","ui_bar.js","ui_shell.js","ui_theme.css","viet_dich.js","viet_loi_hay_gap.js","./"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET') return;
  const u=new URL(r.url); if(u.origin!==location.origin) return;
  e.respondWith(fetch(r,{cache:'no-store'}).then(resp=>{ if(resp&&resp.ok){ const cp=resp.clone(); caches.open(CACHE).then(c=>c.put(r,cp)); } return resp; }).catch(()=>caches.match(r,{ignoreSearch:true})));  // ưu tiên mạng: thu hồi người có hiệu lực ngay khi máy online; offline thì dùng bản đã lưu
});
