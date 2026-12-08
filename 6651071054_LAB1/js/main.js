/* ===== Sợi Nhỏ – Cửa hàng đồ đan len handmade (DEMO) ===== */

const CATEGORIES = [
  { id: 'mu-khan',    name: 'Mũ, khăn & găng',   img: 'mu-trang.jpg' },
  { id: 'ao-len',     name: 'Áo len',            img: 'ao-trang.jpg' },
  { id: 'thu-bong',   name: 'Thú bông len',      img: 'ech.jpg' },
  { id: 'tui-decor',  name: 'Túi & decor',       img: 'balo-tho.jpg' },
  { id: 'nguyen-lieu',name: 'Cuộn len & phụ liệu', img: 'len-pastel.jpg' }
];

const PRODUCTS = [
  { id: 1,  name: 'Mũ len trùm tai trắng viền lông',      cat: 'mu-khan',     price: 189000, old: 229000, img: 'mu-trang.jpg',  tag: 'Bán chạy', rating: 5,
    info: { desc: 'Như đội một đám mây nhỏ lên đầu: viền lông trắng xốp ôm quanh gương mặt, phần che phủ hai tai, hai dây dài buông nhẹ để bạn thắt nơ hoặc thả tự nhiên.', material: 'Len đan, viền lông', size: 'Free size' } },
  { id: 2,  name: 'Mũ len tai gấu đen hồng',     cat: 'mu-khan',     price: 189000, img: 'mu-den-hong.jpg',  rating: 4,
    info: { desc: 'Dành cho cô nàng thích nổi bật. Hai chiếc tai tròn tinh nghịch, viền hồng trên nền đen và cặp bím len dài biến bộ đồ đơn giản thành tâm điểm mọi khung hình.', material: 'Len móc tay', size: 'Free size' } },
  { id: 3,  name: 'Khăn len quàng cổ vàng nghệ', cat: 'mu-khan',    price: 249000, img: 'khan-vang.jpg', rating: 5,
    info: { desc: 'Một vệt nắng quàng quanh cổ. Sợi vàng tươi xen vàng cam tạo vân xương cá nổi rõ, dày dặn và rực rỡ giữa ngày trời xám.' } },
  { id: 4,  name: 'Khăn len hồng trắng',        cat: 'mu-khan',     price: 249000, old: 289000, img: 'khan-hong.jpg', tag: '-14%', rating: 4,
    info: { desc: 'Sắc hồng loang dịu vào trắng như kẹo bông gòn. Bản khăn rộng, quấn hờ qua vai là đã có ngay bức ảnh thơ mộng giữa đồi chè.' } },
  { id: 5,  name: 'Bao tay len đốm màu',      cat: 'mu-khan',     price: 159000, img: 'gang-tay.jpg',  rating: 4,
    info: { desc: 'Mỗi chiếc là một bảng màu lốm đốm riêng, điểm đường chỉ zigzag ở cổ tay. Bốn ngón nằm chung cho hơi ấm sưởi lẫn nhau, ngón cái vẫn tự do cầm nắm.', material: 'Len pha đốm màu', size: 'Free size, chọn màu khi đặt' } },
  { id: 6,  name: 'Vớ len đỏ đô cổ cao',      cat: 'mu-khan',     price: 99000,  img: 'vo-do.jpg',   rating: 5,
    info: { desc: 'Màu đỏ đô trầm ấm như một tách vang nóng. Cổ bo gân đứng dáng, hợp đi cùng giày boot hoặc cuộn chân đọc sách tối mùa đông.', material: 'Len mềm', size: 'Free size' } },
  { id: 7,  name: 'Áo cardigan len trắng kem', cat: 'ao-len',      price: 590000, img: 'ao-trang.jpg', tag: 'Mới', rating: 5,
    info: { desc: 'Nét cổ điển của tủ đồ bà ngoại: dây vặn thừng chạy dọc thân, mảng tổ ong nổi khối, cổ bẻ gọn gàng và hai túi nhỏ để giấu đôi tay.', material: 'Len đan', size: 'Liên hệ shop' } },
  { id: 8,  name: 'Áo cardigan đỏ thêu hoa',   cat: 'ao-len',      price: 590000, old: 690000, img: 'ao-do.jpg', tag: '-15%', rating: 4,
    info: { desc: 'Cả khu vườn hoa trắng nở trên nền đỏ. Dáng ngắn trẻ trung, hàng cúc đồng màu, hợp diện Tết, Giáng sinh hay một buổi hẹn cà phê.', material: 'Len mềm, hoa thêu', size: 'Liên hệ shop' } },
  { id: 9,  name: 'Ếch bông len',               cat: 'thu-bong',    price: 220000, img: 'ech.jpg',   tag: 'Bán chạy', rating: 5,
    info: { desc: 'Chú ếch bụng trắng tròn vo, mắt đen long lanh, má hồng phơn phớt, lúc nào cũng dang tay như đang đòi được ôm. Lưu ý: có mắt hạt gắn, không dành cho trẻ dưới 3 tuổi.' } },
  { id: 10, name: 'Gà bông len',                cat: 'thu-bong',    price: 199000, img: 'ga.jpg',   rating: 5,
    info: { desc: 'Đôi mắt to hết cỡ khiến chú gà vàng trông như vừa nghe tin động trời. Mào và đuôi đỏ xù bông, đặt đâu là ở đó có tiếng cười. Lưu ý: có mắt hạt gắn, không dành cho trẻ dưới 3 tuổi.' } },
  { id: 11, name: 'Túi len xách tay nhiều mẫu',    cat: 'tui-decor',   price: 320000, img: 'tui-xach.jpg',     rating: 4,
    info: { desc: 'Sáu cá tính trên một kệ: nơ ngọt ngào, vỏ sò gọi hè, sọc nâu hoài cổ, lưới hồng nữ tính. Chọn chiếc hợp với tâm trạng của bạn.', material: 'Len móc tay', size: 'Tùy mẫu' } },
  { id: 12, name: 'Balo len hình thỏ',    cat: 'tui-decor',   price: 320000, img: 'balo-tho.jpg',     rating: 5,
    info: { desc: 'Bạn thỏ đồng hành trên lưng với tai dài vểnh, má nâu tròn và bông cúc nhỏ cài duyên. Ngăn trước viền bèo để cất những món bí mật.', material: 'Len móc tay', size: 'Liên hệ shop' } },
  { id: 14, name: 'Chăn len xanh viền hoa tulip',          cat: 'tui-decor',   price: 175000, img: 'chan-tulip.jpg',  rating: 5,
    info: { desc: 'Một mùa xuân có thể đắp lên người. Nền xanh da trời dịu mắt, mép chăn là cả luống tulip hồng được kết nổi từng bông.', material: 'Len móc tay', size: 'Liên hệ shop' } },
  { id: 15, name: 'Set 4 cuộn len pastel',   cat: 'nguyen-lieu', price: 120000, img: 'len-pastel.jpg',    rating: 4,
    info: { desc: 'Bốn cuộn len mang màu của tiệm bánh ngọt: dâu sữa, cốm non, kem vani và một cuộn cầu vồng nhạt cho những mũi đan đầy bất ngờ.', material: 'Len sợi mảnh', size: '4 cuộn' } },
  { id: 16, name: 'Set len sợi to tông tím',    cat: 'nguyen-lieu', price: 120000, img: 'len-tim.jpg',    rating: 4,
    info: { desc: 'Từ tím oải hương đến xám khói và be sữa, sợi to mập giúp sản phẩm lên hình nhanh, người mới đan cũng sớm thấy thành quả.', material: 'Len sợi to', size: 'Bộ nhiều cuộn' } },
  { id: 17, name: 'Sứa bông len',               cat: 'thu-bong',    price: 199000, img: 'sua.jpg',       tag: 'Mới', rating: 5,
    info: { desc: 'Những bé sứa tím mộng mơ và xanh biển mát lành, viền bông tròn như bọt sóng, xúc tu xù mềm đung đưa như đang bơi. Nhắn shop để xác nhận số lượng và kích thước trong mỗi phần.' } },
  { id: 18, name: 'Khăn len đỏ sao vàng',       cat: 'mu-khan',     price: 149000, img: 'khan-do.jpg',   rating: 5,
    info: { desc: 'Rực đỏ với ngôi sao vàng móc nổi, món len móc tay mang tinh thần Việt Nam. Nhắn shop để biết kích thước và cách sử dụng.' } }
];

const BLOGS = [
  { id: 1, cat: 'Mẹo & hướng dẫn', title: '5 mẹo giặt đồ len không bị xù, không co rút', date: '04/12/2026', img: 'len-pastel.jpg',
    excerpt: 'Giặt tay nước lạnh, phơi ngang và vài thói quen nhỏ giúp áo len bền màu qua nhiều mùa đông.',
    body: ['Đồ len handmade đẹp nhất khi còn mềm và giữ dáng. Phần lớn lỗi hỏng đến từ việc giặt máy ở nhiệt độ cao hoặc vắt mạnh làm sợi bị kéo giãn.',
           'Hãy giặt tay với nước lạnh, dùng ít nước giặt dịu nhẹ và ngâm khoảng 10 phút. Không vò, không xoắn; chỉ ép nhẹ cho nước chảy ra rồi cuộn khăn tắm để thấm bớt nước.',
           'Khi phơi, trải phẳng sản phẩm trên khăn khô thay vì treo móc, vì áo ướt rất nặng và sẽ bị dài ra. Tránh nắng gắt để len không phai màu. Với áo bị xù, dùng lược gỡ xù thay vì kéo tay.'] },
  { id: 2, cat: 'Mẹo & hướng dẫn', title: 'Chọn len cotton hay len sữa cho người mới học đan?', date: '28/11/2026', img: 'len-tim.jpg',
    excerpt: 'Hai loại len phổ biến nhất khác nhau thế nào về độ mềm, độ co giãn và giá thành.',
    body: ['Len cotton ít xù, thấm mồ hôi tốt và dễ nhìn rõ từng mũi đan, nên rất hợp với người mới. Nhược điểm là sợi ít co giãn nên đan lâu sẽ mỏi tay.',
           'Len sữa mềm, nhẹ và ấm hơn, giá dễ chịu. Sợi hơi trơn nên đôi khi tuột mũi, nhưng khi quen tay bạn sẽ thấy rất dễ đan.',
           'Gợi ý: bắt đầu bằng len cotton cỡ vừa với kim số 4 cho khăn hoặc miếng lót ly, rồi chuyển sang len sữa khi muốn đan mũ và áo.'] },
  { id: 3, cat: 'Quà tặng', title: 'Gợi ý quà tặng handmade cho mùa đông này', date: '20/11/2026', img: 'ech.jpg',
    excerpt: 'Ếch len, khăn cổ hay balo len: những món quà nhỏ nhưng ghi dấu tình cảm.',
    body: ['Một món quà đan tay luôn có câu chuyện riêng. Với người thân, khăn len và mũ beanie là lựa chọn an toàn vì ai cũng dùng được.',
           'Với bạn bè hoặc người yêu, thú bông len hay balo len là món quà giữ được lâu. Bạn có thể chọn màu theo sở thích người nhận.',
           'Nếu muốn món quà độc nhất, hãy nhắn cho shop để đặt làm theo yêu cầu về màu sắc, kích thước và thêu tên.'] },
  { id: 4, cat: 'Mẫu đan mới', title: 'Mũ tai gấu đen hồng: điểm nhấn cho ngày se lạnh', date: '12/11/2026', img: 'mu-den-hong.jpg',
    excerpt: 'Hai tai tròn và dây tết dài làm nên nét riêng của mẫu mũ.',
    body: ['Mẫu mũ phối đen và hồng, có hai tai tròn và dây tết dài hai bên. Hợp đi chơi, chụp ảnh và dễ phối với đồ tối màu.'] },
  { id: 5, cat: 'Mẫu đan mới', title: 'Khăn len vàng nghệ và cách phối đồ ngày lạnh', date: '05/11/2026', img: 'khan-vang.jpg',
    excerpt: 'Một chiếc khăn màu nổi giúp bộ đồ đơn giản có điểm nhấn.',
    body: ['Màu vàng nghệ ấm, hợp với áo khoác đen, xám hoặc be. Chỉ cần quấn quanh cổ là bộ đồ đã có điểm nhấn.'] },
  { id: 6, cat: 'Quà tặng', title: 'Túi len móc tay: chọn mẫu hợp phong cách của bạn', date: '30/10/2026', img: 'tui-xach.jpg',
    excerpt: 'Túi thắt nơ, vỏ sò, sọc hay lưới.',
    body: ['Mỗi kiểu túi có một cá tính riêng. Mẫu thắt nơ nhẹ nhàng, mẫu vỏ sò hợp đi biển, mẫu sọc và lưới dễ dùng hằng ngày.'] }
];

/* ---------- tiện ích ---------- */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const vnd = n => n.toLocaleString('vi-VN') + '₫';
const imgSrc = n => n.includes('.') ? `img/${n}` : `img/${n}.svg`;
const byId = id => PRODUCTS.find(p => p.id === id);
const stars = n => '★'.repeat(n) + '<span class="off">' + '★'.repeat(5 - n) + '</span>';

/* ---------- kho lưu trữ nhỏ (localStorage, có fallback bộ nhớ) ---------- */
const Store = {
  _m: {},
  get(k, d) {
    try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); }
    catch (e) { return k in this._m ? this._m[k] : d; }
  },
  set(k, v) { this._m[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};

/* ---------- yêu thích ---------- */
const Wish = {
  get() { return Store.get('sn_wish', []).filter(id => byId(id)); },
  has(id) { return this.get().includes(id); },
  toggle(id) {
    const w = this.get();
    const i = w.indexOf(id);
    i >= 0 ? w.splice(i, 1) : w.push(id);
    Store.set('sn_wish', w);
    updateBadge();
    return i < 0;
  }
};

/* ---------- mã giảm giá & tính tiền ---------- */
const COUPONS = {
  LENXINH10: { type: 'pct', v: 10, label: 'giảm 10% tiền hàng' },
  FREESHIP:  { type: 'ship', label: 'miễn phí vận chuyển' }
};
const SHIP_FREE_FROM = 500000, SHIP_FEE_BASE = 30000;
function pricing() {
  const sub = Cart.total();
  const code = Store.get('sn_coupon', '');
  const cp = COUPONS[code];
  const discount = cp && cp.type === 'pct' ? Math.round(sub * cp.v / 100) : 0;
  const after = sub - discount;
  const ship = !sub ? 0 : (after >= SHIP_FREE_FROM || (cp && cp.type === 'ship')) ? 0 : SHIP_FEE_BASE;
  return { sub, code: cp ? code : '', cp, discount, ship, total: after + ship };
}

/* ---------- giỏ hàng (lưu localStorage, có fallback bộ nhớ) ---------- */
const Cart = {
  _mem: [],
  get() {
    try { return JSON.parse(localStorage.getItem('sn_cart') || '[]').filter(i => byId(i.id)); }
    catch (e) { return this._mem; }
  },
  save(items) {
    this._mem = items;
    try { localStorage.setItem('sn_cart', JSON.stringify(items)); } catch (e) {}
    updateBadge();
  },
  add(id, qty = 1) {
    const items = this.get();
    const it = items.find(i => i.id === id);
    it ? (it.qty += qty) : items.push({ id, qty });
    this.save(items);
  },
  setQty(id, qty) {
    let items = this.get();
    items = qty <= 0 ? items.filter(i => i.id !== id) : items.map(i => i.id === id ? { ...i, qty } : i);
    this.save(items);
  },
  remove(id) { this.save(this.get().filter(i => i.id !== id)); },
  count() { return this.get().reduce((s, i) => s + i.qty, 0); },
  total() { return this.get().reduce((s, i) => s + (byId(i.id)?.price || 0) * i.qty, 0); }
};

function updateBadge() {
  $$('.js-cart-count').forEach(el => el.textContent = Cart.count());
  $$('.js-cart-total').forEach(el => el.textContent = vnd(Cart.total()));
  $$('.js-wish-count').forEach(el => el.textContent = Wish.get().length);
}

function toast(msg) {
  let t = $('#toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove('show'), 1800);
}

/* ---------- header & footer dùng chung ---------- */
function layout(page) {
  const navKey = { wishlist: 'shop', product: 'pages', cart: 'pages', checkout: 'pages', 'blog-details': 'pages' }[page] || page;
  const PAGES_MENU = [
    ['product.html?id=1', 'Chi tiết sản phẩm'],
    ['cart.html', 'Giỏ hàng'],
    ['checkout.html', 'Thanh toán'],
    ['blog-details.html?id=1', 'Chi tiết bài viết']
  ];
  const nav = [
    ['index.html', 'Trang chủ', 'home'],
    ['shop.html', 'Cửa hàng', 'shop'],
    ['#', 'Trang', 'pages'],
    ['blog.html', 'Blog', 'blog'],
    ['contact.html', 'Liên hệ', 'contact']
  ].map(([h, t, k]) => k === 'pages'
    ? `<li class="has-sub"><a href="#" class="${k === navKey ? 'active' : ''}" aria-haspopup="true" aria-expanded="false">${t} <span aria-hidden="true">▾</span></a>
        <ul class="sub">${PAGES_MENU.map(([sh, st]) => `<li><a href="${sh}">${st}</a></li>`).join('')}</ul></li>`
    : `<li><a href="${h}" class="${k === navKey ? 'active' : ''}">${t}</a></li>`).join('');

  $('#site-header').innerHTML = `
  <div class="topbar"><div class="wrap topbar-in">
    <span>Miễn phí vận chuyển cho đơn từ 500.000₫</span>
    <span class="topbar-r"><a href="#" id="auth-link">Đăng nhập</a></span>
  </div></div>
  <div class="mainbar"><div class="wrap mainbar-in">
    <a class="logo" href="index.html"><span class="logo-mark" aria-hidden="true"></span>Sợi Nhỏ<small>đồ đan len handmade</small></a>
    <nav><ul class="nav">${nav}</ul></nav>
    <div class="head-r">
    <a class="wish-link" href="wishlist.html" aria-label="Sản phẩm yêu thích">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>
      <b class="js-wish-count">0</b>
    </a>
    <a class="cart-link" href="cart.html" aria-label="Giỏ hàng">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l-1 13H7L6 7z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>
      <b class="js-cart-count">0</b>
      <span class="cart-sum js-cart-total">0₫</span>
    </a>
    </div>
  </div></div>`;

  $('#site-footer').innerHTML = `
  <footer id="lienhe"><div class="wrap foot-grid">
    <div><a class="logo light" href="index.html"><span class="logo-mark" aria-hidden="true"></span>Sợi Nhỏ</a>
      <p>Từng mũi đan là một chút ấm áp. Sản phẩm len handmade, làm theo đơn, giao tận nhà.</p>
      <p class="muted">Địa chỉ: 123 Đường Mẫu, TP. Hồ Chí Minh<br>Điện thoại: 0900 000 000<br>Email: hello@soinho.demo</p></div>
    <div><h4>Cửa hàng</h4><ul>${CATEGORIES.map(c => `<li><a href="shop.html?cat=${c.id}">${c.name}</a></li>`).join('')}</ul></div>
    <div><h4>Hỗ trợ</h4><ul><li><a href="#">Hướng dẫn chọn size</a></li><li><a href="#">Cách giặt đồ len</a></li><li><a href="#">Chính sách đổi trả</a></li><li><a href="#">Đặt làm theo yêu cầu</a></li></ul></div>
    <div><h4>Nhận ưu đãi</h4><p>Đăng ký email để nhận mẫu đan mới mỗi tuần.</p>
      <form class="news" onsubmit="event.preventDefault();toast('Cảm ơn bạn đã đăng ký!');this.reset()"><input type="email" required placeholder="Email của bạn"><button>Đăng ký</button></form></div>
  </div><div class="copy">© 2026 Sợi Nhỏ – Website demo cho bài thực hành Thiết kế Web.</div></footer>`;
  updateBadge();
  authUI();
  menuUI();
}

/* menu "Trang" xổ xuống: mở khi bấm (điện thoại) hoặc di chuột (máy tính) */
function menuUI() {
  const li = $('.has-sub');
  if (!li) return;
  const a = $('a', li);
  const set = open => { li.classList.toggle('open', open); a.setAttribute('aria-expanded', open); };
  a.addEventListener('click', e => { e.preventDefault(); set(!li.classList.contains('open')); });
  document.addEventListener('click', e => { if (!li.contains(e.target)) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
}

/* ---------- thẻ sản phẩm ---------- */
function productCard(p) {
  return `<article class="card">
    <div class="card-pic">
      ${p.tag ? `<span class="tag">${p.tag}</span>` : ''}
      <button class="heart ${Wish.has(p.id) ? 'on' : ''}" data-wish="${p.id}" aria-label="Yêu thích" aria-pressed="${Wish.has(p.id)}">♥</button>
      <a href="product.html?id=${p.id}"><img src="${imgSrc(p.img)}" alt="${p.name}" loading="lazy"></a>
      <button class="quick" data-add="${p.id}">Thêm vào giỏ</button>
    </div>
    <div class="card-body">
      <div class="stars" aria-label="${p.rating} sao">${stars(p.rating)}</div>
      <h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
      <div class="price">${vnd(p.price)}${p.old ? `<s>${vnd(p.old)}</s>` : ''}</div>
    </div></article>`;
}

document.addEventListener('click', e => {
  const b = e.target.closest('[data-add]');
  if (!b) return;
  const p = byId(+b.dataset.add);
  Cart.add(p.id);
  toast(`Đã thêm “${p.name}” vào giỏ`);
});

document.addEventListener('click', e => {
  const b = e.target.closest('[data-wish]');
  if (!b) return;
  const id = +b.dataset.wish;
  const on = Wish.toggle(id);
  $$(`[data-wish="${id}"]`).forEach(x => { x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
  toast(on ? 'Đã thêm vào yêu thích' : 'Đã bỏ khỏi yêu thích');
  document.dispatchEvent(new CustomEvent('wishchange'));
});

/* ---------- đăng nhập / đăng ký (demo, lưu trên trình duyệt) ---------- */
function authUI() {
  const link = $('#auth-link');
  if (!link) return;
  const paint = () => {
    const u = Store.get('sn_user', null);
    link.textContent = u ? `Xin chào, ${u.name} · Đăng xuất` : 'Đăng nhập';
  };
  paint();
  link.addEventListener('click', e => {
    e.preventDefault();
    if (Store.get('sn_user', null)) { Store.set('sn_user', null); paint(); toast('Đã đăng xuất'); return; }
    openAuth(paint);
  });
}

function openAuth(done) {
  const m = document.createElement('div');
  m.className = 'modal';
  m.innerHTML = `<div class="modal-box" role="dialog" aria-modal="true" aria-label="Đăng nhập hoặc đăng ký">
    <button class="modal-x" type="button" aria-label="Đóng">×</button>
    <div class="tabs"><button type="button" data-m="login" class="on">Đăng nhập</button><button type="button" data-m="reg">Đăng ký</button></div>
    <form id="auth-form" novalidate>
      <label class="fld" id="a-name-wrap" hidden>Họ tên<input id="a-name" autocomplete="name"></label>
      <label class="fld">Email<input id="a-email" type="email" autocomplete="email"></label>
      <label class="fld">Mật khẩu<input id="a-pass" type="password" autocomplete="current-password"></label>
      <p class="err" id="a-err" role="alert"></p>
      <button class="btn block" id="a-submit">Đăng nhập</button>
    </form></div>`;
  document.body.appendChild(m);
  let mode = 'login';
  const close = () => { m.remove(); document.removeEventListener('keydown', esc); };
  const esc = e => e.key === 'Escape' && close();
  document.addEventListener('keydown', esc);
  m.addEventListener('click', e => {
    if (e.target === m || e.target.closest('.modal-x')) close();
    const t = e.target.closest('[data-m]');
    if (t) {
      mode = t.dataset.m;
      $$('.tabs button', m).forEach(x => x.classList.toggle('on', x === t));
      $('#a-name-wrap', m).hidden = mode === 'login';
      $('#a-submit', m).textContent = mode === 'login' ? 'Đăng nhập' : 'Tạo tài khoản';
      $('#a-err', m).textContent = '';
    }
  });
  $('#auth-form', m).addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#a-name', m).value.trim(), email = $('#a-email', m).value.trim().toLowerCase(), pass = $('#a-pass', m).value;
    const err = msg => { $('#a-err', m).textContent = msg; };
    if (!/^\S+@\S+\.\S+$/.test(email)) return err('Email chưa đúng định dạng.');
    if (pass.length < 6) return err('Mật khẩu cần ít nhất 6 ký tự.');
    const users = Store.get('sn_users', []);
    if (mode === 'reg') {
      if (!name) return err('Vui lòng nhập họ tên.');
      if (users.some(u => u.email === email)) return err('Email này đã được đăng ký.');
      users.push({ name, email, pass });
      Store.set('sn_users', users);
      Store.set('sn_user', { name, email });
    } else {
      const u = users.find(u => u.email === email && u.pass === pass);
      if (!u) return err('Email hoặc mật khẩu chưa đúng.');
      Store.set('sn_user', { name: u.name, email: u.email });
    }
    close(); done(); toast('Đăng nhập thành công');
  });
  $('#a-email', m).focus();
}

/* ---------- Trang chủ ---------- */
function initHome() {
  $('#cat-slider').innerHTML = CATEGORIES.map(c => `
    <a class="cat" href="shop.html?cat=${c.id}"><img src="${imgSrc(c.img)}" alt=""><span>${c.name}</span></a>`).join('');

  const tabs = [{ id: 'all', name: 'Tất cả' }, ...CATEGORIES.slice(0, 4)];
  $('#feat-tabs').innerHTML = tabs.map((t, i) => `<button class="${i ? '' : 'on'}" data-f="${t.id}">${t.name}</button>`).join('');
  const draw = f => {
    const list = PRODUCTS.filter(p => f === 'all' || p.cat === f).slice(0, 8);
    $('#feat-grid').innerHTML = list.map(productCard).join('');
  };
  draw('all');
  $('#feat-tabs').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#feat-tabs button').forEach(x => x.classList.toggle('on', x === b));
    draw(b.dataset.f);
  });

  const col = (title, arr) => `<div><h4 class="col-t">${title}</h4>${arr.map(p => `
    <a class="mini" href="product.html?id=${p.id}"><img src="${imgSrc(p.img)}" alt=""><span><b>${p.name}</b><em>${vnd(p.price)}</em></span></a>`).join('')}</div>`;
  $('#latest').innerHTML =
    col('Sản phẩm mới', PRODUCTS.slice().reverse().slice(0, 3)) +
    col('Được yêu thích', PRODUCTS.filter(p => p.rating === 5).slice(0, 3)) +
    col('Đang giảm giá', PRODUCTS.filter(p => p.old).slice(0, 3));

  $('#blog-grid').innerHTML = BLOGS.slice(0, 3).map(b => `
    <a class="post" href="blog-details.html?id=${b.id}"><div class="post-pic"><img src="${imgSrc(b.img)}" alt=""></div>
    <small>${b.date}</small><h3>${b.title}</h3></a>`).join('');

  $('#hero-cats').innerHTML = CATEGORIES.map(c => `<li><a href="shop.html?cat=${c.id}">${c.name}</a></li>`).join('');
  $('#hero-search').addEventListener('submit', e => {
    e.preventDefault();
    location.href = 'shop.html?q=' + encodeURIComponent($('#hero-q').value.trim());
  });
}

/* ---------- Cửa hàng ---------- */
function initShop() {
  const params = new URLSearchParams(location.search);
  const state = { cat: params.get('cat') || 'all', q: params.get('q') || '', sort: 'default', max: 700000 };
  $('#q').value = state.q;

  $('#shop-cats').innerHTML = [{ id: 'all', name: 'Tất cả sản phẩm' }, ...CATEGORIES].map(c => `
    <li><a href="#" data-c="${c.id}">${c.name}<span>${c.id === 'all' ? PRODUCTS.length : PRODUCTS.filter(p => p.cat === c.id).length}</span></a></li>`).join('');

  const render = () => {
    $$('#shop-cats a').forEach(a => a.classList.toggle('on', a.dataset.c === state.cat));
    let list = PRODUCTS.filter(p =>
      (state.cat === 'all' || p.cat === state.cat) &&
      p.price <= state.max &&
      p.name.toLowerCase().includes(state.q.toLowerCase()));
    if (state.sort === 'asc') list.sort((a, b) => a.price - b.price);
    if (state.sort === 'desc') list.sort((a, b) => b.price - a.price);
    $('#count').textContent = list.length;
    $('#max-out').textContent = vnd(state.max);
    $('#shop-grid').innerHTML = list.length ? list.map(productCard).join('')
      : '<p class="empty">Không tìm thấy sản phẩm phù hợp. Thử bỏ bớt bộ lọc nhé.</p>';
  };

  $('#shop-cats').addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a) return;
    e.preventDefault(); state.cat = a.dataset.c; render();
  });
  $('#sort').addEventListener('change', e => { state.sort = e.target.value; render(); });
  $('#max').addEventListener('input', e => { state.max = +e.target.value; render(); });
  $('#shop-search').addEventListener('submit', e => { e.preventDefault(); state.q = $('#q').value; render(); });
  $('#q').addEventListener('input', e => { state.q = e.target.value; render(); });
  render();
}

/* ---------- Giỏ hàng ---------- */
function initCart() {
  const SHIP_FREE = 500000, SHIP_FEE = 30000;
  const render = () => {
    const items = Cart.get().filter(i => byId(i.id));
    const wrap = $('#cart-wrap');
    if (!items.length) {
      wrap.innerHTML = `<div class="empty-cart"><h2>Giỏ hàng đang trống</h2><p>Chưa có món len nào được chọn.</p><a class="btn" href="shop.html">Đi mua sắm</a></div>`;
      return;
    }
    const P = pricing();
    const sub = P.sub, ship = P.ship;
    const couponBox = P.code
      ? `<div class="coupon on"><span>Mã <b>${P.code}</b>: ${P.cp.label}</span><button class="link" id="remove-coupon">Bỏ mã</button></div>`
      : `<div class="coupon"><input id="coupon-in" placeholder="Nhập mã giảm giá" aria-label="Mã giảm giá"><button class="btn ghost" id="apply-coupon">Áp dụng</button></div><p class="hint2">Thử mã: LENXINH10 hoặc FREESHIP</p>`;
    wrap.innerHTML = `
    <div class="cart-grid">
      <div class="cart-table">
        <div class="ct-head"><span>Sản phẩm</span><span>Đơn giá</span><span>Số lượng</span><span>Thành tiền</span><span></span></div>
        ${items.map(i => { const p = byId(i.id); return `
        <div class="ct-row">
          <div class="ct-prod"><img src="${imgSrc(p.img)}" alt=""><b>${p.name}</b></div>
          <div data-l="Đơn giá">${vnd(p.price)}</div>
          <div class="qty" data-l="Số lượng"><button data-dec="${p.id}" aria-label="Giảm">−</button><input value="${i.qty}" data-q="${p.id}" inputmode="numeric" aria-label="Số lượng"><button data-inc="${p.id}" aria-label="Tăng">+</button></div>
          <div data-l="Thành tiền"><b>${vnd(p.price * i.qty)}</b></div>
          <button class="del" data-del="${p.id}" aria-label="Xóa">×</button>
        </div>`; }).join('')}
        <div class="ct-foot"><a class="btn ghost" href="shop.html">← Tiếp tục mua sắm</a>
        <button class="btn ghost" id="clear">Xóa giỏ hàng</button></div>
      </div>
      <aside class="summary">
        <h3>Tổng đơn hàng</h3>
        ${couponBox}
        <div class="row"><span>Tạm tính</span><b>${vnd(sub)}</b></div>
        ${P.discount ? `<div class="row disc"><span>Giảm giá</span><b>−${vnd(P.discount)}</b></div>` : ''}
        <div class="row"><span>Phí vận chuyển</span><b>${ship ? vnd(ship) : 'Miễn phí'}</b></div>
        ${ship ? `<p class="hint">Mua thêm ${vnd(SHIP_FREE - (sub - P.discount))} để được miễn phí vận chuyển.</p>` : ''}
        <div class="row total"><span>Tổng cộng</span><b>${vnd(P.total)}</b></div>
        <button class="btn block" id="checkout">Tiến hành đặt hàng</button>
      </aside>
    </div>`;
  };
  document.addEventListener('click', e => {
    const t = e.target;
    const g = a => t.closest(`[${a}]`)?.getAttribute(a);
    let id;
    if ((id = g('data-inc'))) { Cart.setQty(+id, Cart.get().find(i => i.id == id).qty + 1); render(); }
    else if ((id = g('data-dec'))) { Cart.setQty(+id, Cart.get().find(i => i.id == id).qty - 1); render(); }
    else if ((id = g('data-del'))) { Cart.remove(+id); render(); }
    else if (t.id === 'apply-coupon') {
      const code = $('#coupon-in').value.trim().toUpperCase();
      if (COUPONS[code]) { Store.set('sn_coupon', code); render(); toast('Đã áp dụng mã ' + code); }
      else toast('Mã giảm giá không hợp lệ');
    }
    else if (t.id === 'remove-coupon') { Store.set('sn_coupon', ''); render(); }
    else if (t.id === 'clear') { Cart.save([]); render(); }
    else if (t.id === 'checkout') { location.href = 'checkout.html'; }
  });
  document.addEventListener('change', e => {
    const id = e.target.dataset?.q;
    if (id) { Cart.setQty(+id, Math.max(0, parseInt(e.target.value) || 1)); render(); }
  });
  render();
}

document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;
  layout(page);
  ({ home: initHome, shop: initShop, cart: initCart, ...(window.PAGE_INITS || {}) })[page]?.();
});
