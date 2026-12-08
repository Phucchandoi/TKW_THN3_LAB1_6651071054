/* ===== Các trang bổ sung: chi tiết sản phẩm, thanh toán, blog, liên hệ, yêu thích ===== */
/* Dùng chung hàm và dữ liệu trong main.js (PRODUCTS, Cart, Wish, Store, pricing...) */

const CAT_INFO = {
  'mu-khan': {
    material: 'Liên hệ shop để biết loại len',
    size: 'Liên hệ shop để biết số đo',
    time: '3 – 5 ngày làm',
    care: 'Giặt tay nước lạnh, phơi ngang, không vắt mạnh',
    desc: 'Đan tay từng mũi với len mềm, đường đan đều, giữ ấm tốt nhưng không bí. Hợp mặc hằng ngày hoặc tặng người thân vào mùa lạnh.'
  },
  'ao-len': {
    material: 'Len sữa pha cotton, nhẹ và ấm',
    size: 'Size S, M, L (nhắn shop để đặt số đo riêng)',
    time: '7 – 10 ngày làm',
    care: 'Giặt tay, phơi phẳng trên khăn, tránh treo móc',
    desc: 'Áo len đan tay có cúc gỗ nhỏ, bo gấu và bo cổ chắc chắn. Dáng rộng vừa phải, dễ phối với quần jeans hoặc chân váy.'
  },
  'thu-bong': {
    material: 'Liên hệ shop để biết loại len và ruột nhồi',
    size: 'Liên hệ shop để biết kích thước',
    time: '4 – 6 ngày làm',
    care: 'Lau bằng khăn ẩm, tránh ngâm nước lâu',
    desc: 'Thú len amigurumi móc tay tỉ mỉ, đường móc chắc chắn. Là món quà dễ thương cho bạn bè, người yêu.'
  },
  'tui-decor': {
    material: 'Len cotton dày, lót vải bên trong (với túi)',
    size: 'Theo từng mẫu, ghi rõ trong ảnh sản phẩm',
    time: '5 – 8 ngày làm',
    care: 'Giặt tay nhẹ, định hình khi còn ẩm rồi phơi khô',
    desc: 'Đồ đan dùng để mang theo hoặc trang trí nhà. Chắc tay, màu sắc tươi và có thể làm theo màu bạn thích.'
  },
  'nguyen-lieu': {
    material: 'Len cotton cỡ vừa, mỗi cuộn khoảng 50 g',
    size: 'Phù hợp kim đan số 4 đến 5 mm',
    time: 'Có sẵn, giao trong 1 – 2 ngày',
    care: 'Bảo quản nơi khô ráo, tránh ánh nắng trực tiếp',
    desc: 'Bộ 3 cuộn len cùng tông màu cho người mới học đan hoặc muốn tự làm khăn, mũ. Sợi đều, ít xù, dễ nhìn mũi đan.'
  }
};

const SAMPLE_REVIEWS = [];

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const catName = id => CATEGORIES.find(c => c.id === id)?.name || '';
const emailOk = v => /^\S+@\S+\.\S+$/.test(v);
const phoneOk = v => /^(0|\+84)\d{9}$/.test(v.replace(/[\s.-]/g, ''));
const today = () => new Date().toLocaleDateString('vi-VN');

window.PAGE_INITS = {

  /* ---------- Chi tiết sản phẩm ---------- */
  product() {
    const id = +new URLSearchParams(location.search).get('id');
    const p = byId(id);
    const wrap = $('#product-wrap');
    if (!p) {
      wrap.innerHTML = '<div class="empty-cart"><h2>Không tìm thấy sản phẩm</h2><p>Sản phẩm có thể đã ngừng bán.</p><a class="btn" href="shop.html">Về cửa hàng</a></div>';
      return;
    }
    const info = { ...CAT_INFO[p.cat], ...(p.info || {}) };   // thông tin riêng của sản phẩm đè lên thông tin chung của danh mục
    document.title = `${p.name} – Sợi Nhỏ`;
    $('#crumb-title').textContent = p.name;
    $('#crumb-cat').innerHTML = `<a href="shop.html?cat=${p.cat}">${catName(p.cat)}</a>`;

    const reviews = () => [...Store.get('sn_rev_' + p.id, []), ...SAMPLE_REVIEWS];
    let qty = 1, tab = 'desc';

    wrap.innerHTML = `
    <div class="pd-grid">
      <div class="pd-pic">${p.tag ? `<span class="tag">${p.tag}</span>` : ''}<img src="${imgSrc(p.img)}" alt="${esc(p.name)}"></div>
      <div class="pd-info">
        <h2>${esc(p.name)}</h2>
        <div class="stars" id="pd-stars"></div>
        <div class="price big">${vnd(p.price)}${p.old ? `<s>${vnd(p.old)}</s>` : ''}</div>
        <p class="pd-desc">${info.desc}</p>
        <div class="pd-buy">
          <div class="qty"><button type="button" id="q-dec" aria-label="Giảm">−</button><input id="q-in" value="1" inputmode="numeric" aria-label="Số lượng"><button type="button" id="q-inc" aria-label="Tăng">+</button></div>
          <button class="btn" id="pd-add">Thêm vào giỏ</button>
          <button class="heart-btn ${Wish.has(p.id) ? 'on' : ''}" data-wish="${p.id}" aria-label="Yêu thích" aria-pressed="${Wish.has(p.id)}">♥</button>
        </div>
        <ul class="pd-meta">
          <li><span>Danh mục</span><a href="shop.html?cat=${p.cat}">${catName(p.cat)}</a></li>
          <li><span>Chất liệu</span>${info.material}</li>
          <li><span>Thời gian làm</span>${info.time}</li>
          <li><span>Vận chuyển</span>Miễn phí cho đơn từ 500.000₫</li>
        </ul>
      </div>
    </div>
    <div class="pd-tabs" role="tablist">
      <button class="on" data-t="desc" role="tab">Mô tả</button>
      <button data-t="spec" role="tab">Thông tin</button>
      <button data-t="rev" role="tab" id="rev-tab">Đánh giá</button>
    </div>
    <div class="pd-panel" id="pd-panel"></div>`;

    const paintStars = () => {
      const r = reviews();
      const avg = r.length ? Math.round(r.reduce((s, x) => s + x.rating, 0) / r.length) : 0;
      $('#pd-stars').innerHTML = `${stars(avg)} <span class="cnt">(${r.length} đánh giá)</span>`;
      $('#rev-tab').textContent = `Đánh giá (${r.length})`;
    };

    const paintPanel = () => {
      $$('.pd-tabs button').forEach(b => b.classList.toggle('on', b.dataset.t === tab));
      const panel = $('#pd-panel');
      if (tab === 'desc') {
        panel.innerHTML = `<p>${info.desc}</p><p>${esc(p.name)} được làm thủ công theo đơn nên mỗi sản phẩm có thể chênh lệch nhỏ về hình dáng. Màu sắc ngoài đời có thể khác nhẹ so với ảnh tùy màn hình.</p>`;
      } else if (tab === 'spec') {
        panel.innerHTML = `<table class="spec"><tr><th>Chất liệu</th><td>${info.material}</td></tr><tr><th>Kích thước</th><td>${info.size}</td></tr><tr><th>Thời gian làm</th><td>${info.time}</td></tr><tr><th>Bảo quản</th><td>${info.care}</td></tr></table>`;
      } else {
        const user = Store.get('sn_user', null);
        panel.innerHTML = `
        <div class="reviews">${reviews().map(r => `
          <div class="review"><div class="rv-h"><b>${esc(r.name)}</b><span class="stars">${stars(r.rating)}</span><small>${r.date}</small></div><p>${esc(r.text)}</p></div>`).join('')}</div>
        <form class="rv-form" id="rv-form" novalidate>
          <h4>Viết đánh giá</h4>
          <div class="two">
            <label class="fld">Tên của bạn<input id="rv-name" value="${user ? esc(user.name) : ''}"></label>
            <label class="fld">Số sao<select id="rv-rate"><option value="5">5 sao</option><option value="4">4 sao</option><option value="3">3 sao</option><option value="2">2 sao</option><option value="1">1 sao</option></select></label>
          </div>
          <label class="fld">Nhận xét<textarea id="rv-text" rows="3"></textarea></label>
          <p class="err" id="rv-err" role="alert"></p>
          <button class="btn">Gửi đánh giá</button>
        </form>`;
        $('#rv-form').addEventListener('submit', e => {
          e.preventDefault();
          const name = $('#rv-name').value.trim(), text = $('#rv-text').value.trim();
          if (!name || text.length < 5) { $('#rv-err').textContent = 'Vui lòng nhập tên và nhận xét (ít nhất 5 ký tự).'; return; }
          const mine = Store.get('sn_rev_' + p.id, []);
          mine.unshift({ name, rating: +$('#rv-rate').value, text, date: today() });
          Store.set('sn_rev_' + p.id, mine);
          paintStars(); paintPanel(); toast('Cảm ơn bạn đã đánh giá!');
        });
      }
    };

    const setQty = n => { qty = Math.max(1, Math.min(99, n || 1)); $('#q-in').value = qty; };
    $('#q-dec').onclick = () => setQty(qty - 1);
    $('#q-inc').onclick = () => setQty(qty + 1);
    $('#q-in').onchange = e => setQty(parseInt(e.target.value));
    $('#pd-add').onclick = () => { Cart.add(p.id, qty); toast(`Đã thêm ${qty} “${p.name}” vào giỏ`); };
    $('.pd-tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { tab = b.dataset.t; paintPanel(); } });
    paintStars(); paintPanel();

    const rel = PRODUCTS.filter(x => x.cat === p.cat && x.id !== p.id);
    const more = PRODUCTS.filter(x => x.cat !== p.cat && x.id !== p.id);
    $('#related').innerHTML = [...rel, ...more].slice(0, 4).map(productCard).join('');
  },

  /* ---------- Thanh toán ---------- */
  checkout() {
    const wrap = $('#checkout-wrap');
    const CITIES = ['TP. Hồ Chí Minh', 'Hà Nội', 'Đà Nẵng', 'Cần Thơ', 'Tỉnh / thành khác'];

    const showEmpty = () => {
      wrap.innerHTML = '<div class="empty-cart"><h2>Chưa có gì để thanh toán</h2><p>Giỏ hàng của bạn đang trống.</p><a class="btn" href="shop.html">Đi mua sắm</a></div>';
    };
    const items = Cart.get().filter(i => byId(i.id));
    if (!items.length) return showEmpty();

    const P = pricing();
    const user = Store.get('sn_user', null);
    wrap.innerHTML = `
    <form class="co-grid" id="co-form" novalidate>
      <div class="co-left">
        <h3>Thông tin giao hàng</h3>
        ${user ? '' : '<p class="note">Đã có tài khoản? Bấm “Đăng nhập” ở góc trên để điền nhanh thông tin.</p>'}
        <div class="two">
          <label class="fld">Họ và tên *<input id="c-name" autocomplete="name" value="${user ? esc(user.name) : ''}"><span class="fe" data-for="c-name"></span></label>
          <label class="fld">Số điện thoại *<input id="c-phone" inputmode="tel" autocomplete="tel"><span class="fe" data-for="c-phone"></span></label>
        </div>
        <label class="fld">Email *<input id="c-email" type="email" autocomplete="email" value="${user ? esc(user.email) : ''}"><span class="fe" data-for="c-email"></span></label>
        <label class="fld">Tỉnh / thành phố *<select id="c-city">${CITIES.map(c => `<option>${c}</option>`).join('')}</select></label>
        <label class="fld">Địa chỉ nhận hàng *<input id="c-addr" autocomplete="street-address" placeholder="Số nhà, đường, phường / xã, quận / huyện"><span class="fe" data-for="c-addr"></span></label>
        <label class="fld">Ghi chú đơn hàng<textarea id="c-note" rows="3" placeholder="Ví dụ: giao giờ hành chính, thêu tên lên sản phẩm…"></textarea></label>
      </div>
      <aside class="summary">
        <h3>Đơn hàng của bạn</h3>
        <ul class="co-items">${items.map(i => { const p = byId(i.id); return `<li><span>${esc(p.name)} <em>× ${i.qty}</em></span><b>${vnd(p.price * i.qty)}</b></li>`; }).join('')}</ul>
        <div class="row"><span>Tạm tính</span><b>${vnd(P.sub)}</b></div>
        ${P.discount ? `<div class="row disc"><span>Giảm giá (${P.code})</span><b>−${vnd(P.discount)}</b></div>` : ''}
        <div class="row"><span>Phí vận chuyển</span><b>${P.ship ? vnd(P.ship) : 'Miễn phí'}</b></div>
        <div class="row total"><span>Tổng cộng</span><b>${vnd(P.total)}</b></div>
        <fieldset class="pay">
          <legend>Hình thức thanh toán</legend>
          <label class="radio"><input type="radio" name="pay" value="cod" checked> Thanh toán khi nhận hàng (COD)</label>
          <label class="radio"><input type="radio" name="pay" value="bank"> Chuyển khoản ngân hàng</label>
          <p class="bank" id="bank-info" hidden>Ngân hàng Demo · STK 0123 456 789 · Chủ TK: SOI NHO<br>Nội dung chuyển khoản: số điện thoại của bạn.</p>
        </fieldset>
        <button class="btn block" id="co-submit">Đặt hàng</button>
        <a class="back" href="cart.html">← Quay lại giỏ hàng</a>
      </aside>
    </form>`;

    $$('input[name=pay]').forEach(r => r.addEventListener('change', () => { $('#bank-info').hidden = $('input[name=pay]:checked').value !== 'bank'; }));

    const setErr = (id, msg) => { const el = $(`.fe[data-for="${id}"]`); if (el) el.textContent = msg; $('#' + id).classList.toggle('bad', !!msg); return !msg; };
    $('#co-form').addEventListener('input', e => { if ($(`.fe[data-for="${e.target.id}"]`)) setErr(e.target.id, ''); });
    $('#co-form').addEventListener('submit', e => {
      e.preventDefault();
      const v = id => $('#' + id).value.trim();
      const ok = [
        setErr('c-name', v('c-name') ? '' : 'Vui lòng nhập họ tên.'),
        setErr('c-phone', phoneOk(v('c-phone')) ? '' : 'Số điện thoại gồm 10 số, bắt đầu bằng 0.'),
        setErr('c-email', emailOk(v('c-email')) ? '' : 'Email chưa đúng định dạng.'),
        setErr('c-addr', v('c-addr').length >= 8 ? '' : 'Vui lòng nhập địa chỉ đầy đủ.')
      ].every(Boolean);
      if (!ok) { $('.bad')?.focus(); return; }

      const P2 = pricing();
      const order = {
        code: 'SN' + Date.now().toString().slice(-8),
        date: new Date().toLocaleString('vi-VN'),
        items: Cart.get().map(i => ({ ...i, name: byId(i.id).name, price: byId(i.id).price })),
        pricing: P2,
        customer: { name: v('c-name'), phone: v('c-phone'), email: v('c-email'), city: $('#c-city').value, addr: v('c-addr'), note: v('c-note') },
        pay: $('input[name=pay]:checked').value
      };
      const orders = Store.get('sn_orders', []);
      orders.unshift(order);
      Store.set('sn_orders', orders);
      Cart.save([]);
      Store.set('sn_coupon', '');

      wrap.innerHTML = `
      <div class="success">
        <div class="ok-mark" aria-hidden="true">✓</div>
        <h2>Đặt hàng thành công</h2>
        <p>Cảm ơn <b>${esc(order.customer.name)}</b>. Shop sẽ gọi xác nhận qua số <b>${esc(order.customer.phone)}</b> trong vòng 24 giờ.</p>
        <div class="ok-box">
          <div class="row"><span>Mã đơn hàng</span><b>${order.code}</b></div>
          <div class="row"><span>Thời gian</span><b>${order.date}</b></div>
          <div class="row"><span>Thanh toán</span><b>${order.pay === 'cod' ? 'Khi nhận hàng (COD)' : 'Chuyển khoản'}</b></div>
          <div class="row"><span>Giao đến</span><b>${esc(order.customer.addr)}, ${order.customer.city}</b></div>
          <div class="row total"><span>Tổng thanh toán</span><b>${vnd(order.pricing.total)}</b></div>
        </div>
        <a class="btn" href="shop.html">Tiếp tục mua sắm</a>
      </div>`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  },

  /* ---------- Danh sách blog ---------- */
  blog() {
    const PER = 4;
    const st = { cat: 'all', q: '', page: 1 };
    const cats = [...new Set(BLOGS.map(b => b.cat))];
    $('#blog-cats').innerHTML = [['all', 'Tất cả'], ...cats.map(c => [c, c])].map(([k, n]) =>
      `<li><a href="#" data-c="${esc(k)}">${esc(n)}<span>${k === 'all' ? BLOGS.length : BLOGS.filter(b => b.cat === k).length}</span></a></li>`).join('');
    $('#blog-recent').innerHTML = BLOGS.slice(0, 3).map(b =>
      `<a class="mini" href="blog-details.html?id=${b.id}"><img src="${imgSrc(b.img)}" alt=""><span><b>${esc(b.title)}</b><em>${b.date}</em></span></a>`).join('');

    const render = () => {
      $$('#blog-cats a').forEach(a => a.classList.toggle('on', a.dataset.c === st.cat));
      const list = BLOGS.filter(b => (st.cat === 'all' || b.cat === st.cat) && (b.title + b.excerpt).toLowerCase().includes(st.q.toLowerCase()));
      const pages = Math.max(1, Math.ceil(list.length / PER));
      st.page = Math.min(st.page, pages);
      $('#blog-list').innerHTML = list.length
        ? list.slice((st.page - 1) * PER, st.page * PER).map(b => `
          <a class="post" href="blog-details.html?id=${b.id}"><div class="post-pic"><img src="${imgSrc(b.img)}" alt=""></div>
          <small>${b.date} · ${esc(b.cat)}</small><h3>${esc(b.title)}</h3><p>${esc(b.excerpt)}</p></a>`).join('')
        : '<p class="empty">Không có bài viết phù hợp.</p>';
      $('#blog-pager').innerHTML = pages > 1
        ? Array.from({ length: pages }, (_, i) => `<button class="${i + 1 === st.page ? 'on' : ''}" data-p="${i + 1}">${i + 1}</button>`).join('') : '';
    };
    $('#blog-cats').addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); st.cat = a.dataset.c; st.page = 1; render(); });
    $('#blog-q').addEventListener('input', e => { st.q = e.target.value; st.page = 1; render(); });
    $('#blog-search').addEventListener('submit', e => e.preventDefault());
    $('#blog-pager').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { st.page = +b.dataset.p; render(); } });
    render();
  },

  /* ---------- Chi tiết blog ---------- */
  'blog-details'() {
    const id = +new URLSearchParams(location.search).get('id');
    const b = BLOGS.find(x => x.id === id);
    const wrap = $('#post-wrap');
    if (!b) { wrap.innerHTML = '<div class="empty-cart"><h2>Không tìm thấy bài viết</h2><a class="btn" href="blog.html">Về trang blog</a></div>'; return; }
    document.title = `${b.title} – Sợi Nhỏ`;
    $('#crumb-title').textContent = 'Chi tiết bài viết';
    wrap.innerHTML = `
      <article class="article">
        <small>${b.date} · ${esc(b.cat)}</small>
        <h1>${esc(b.title)}</h1>
        <img src="${imgSrc(b.img)}" alt="">
        ${b.body.map(t => `<p>${esc(t)}</p>`).join('')}
        <div class="share"><span>Chia sẻ bài viết</span><button type="button" id="copy-link">Sao chép liên kết</button></div>
      </article>`;
    $('#copy-link').onclick = () => {
      const done = () => toast('Đã sao chép liên kết');
      (navigator.clipboard?.writeText(location.href).then(done, () => toast('Không sao chép được, hãy copy từ thanh địa chỉ'))) || toast('Hãy copy từ thanh địa chỉ');
    };
    $('#more-posts').innerHTML = BLOGS.filter(x => x.id !== b.id).slice(0, 3).map(x => `
      <a class="post" href="blog-details.html?id=${x.id}"><div class="post-pic"><img src="${imgSrc(x.img)}" alt=""></div><small>${x.date}</small><h3>${esc(x.title)}</h3></a>`).join('');
  },

  /* ---------- Liên hệ ---------- */
  contact() {
    const form = $('#ct-form');
    const setErr = (id, msg) => { $(`.fe[data-for="${id}"]`).textContent = msg; $('#' + id).classList.toggle('bad', !!msg); return !msg; };
    const user = Store.get('sn_user', null);
    if (user) { $('#ct-name').value = user.name; $('#ct-email').value = user.email; }
    form.addEventListener('input', e => { if ($(`.fe[data-for="${e.target.id}"]`)) setErr(e.target.id, ''); });
    form.addEventListener('submit', e => {
      e.preventDefault();
      const v = id => $('#' + id).value.trim();
      const ok = [
        setErr('ct-name', v('ct-name') ? '' : 'Vui lòng nhập họ tên.'),
        setErr('ct-email', emailOk(v('ct-email')) ? '' : 'Email chưa đúng định dạng.'),
        setErr('ct-msg', v('ct-msg').length >= 10 ? '' : 'Nội dung cần ít nhất 10 ký tự.')
      ].every(Boolean);
      if (!ok) return;
      const list = Store.get('sn_messages', []);
      list.unshift({ name: v('ct-name'), email: v('ct-email'), msg: v('ct-msg'), date: new Date().toLocaleString('vi-VN') });
      Store.set('sn_messages', list);
      form.reset();
      $('#ct-ok').hidden = false;
      toast('Đã gửi tin nhắn tới Sợi Nhỏ');
    });
  },

  /* ---------- Yêu thích ---------- */
  wishlist() {
    const render = () => {
      const list = Wish.get().map(byId).filter(Boolean);
      $('#wish-grid').innerHTML = list.length
        ? list.map(productCard).join('')
        : '<div class="empty-cart" style="grid-column:1/-1"><h2>Chưa có sản phẩm yêu thích</h2><p>Bấm vào biểu tượng trái tim trên sản phẩm để lưu lại.</p><a class="btn" href="shop.html">Đi mua sắm</a></div>';
    };
    document.addEventListener('wishchange', render);
    render();
  }
};
