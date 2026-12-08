/* Virtelon site v2. Small, dependency-free. */
(function () {
  var d = document;
  d.documentElement.classList.add('js');

  /* mobile menu */
  var mb = d.getElementById('menu-btn'), dr = d.getElementById('drawer');
  if (mb && dr) mb.addEventListener('click', function () {
    var o = dr.classList.toggle('open'); mb.setAttribute('aria-expanded', o); mb.textContent = o ? 'Close' : 'Menu';
  });

  /* light reveal on scroll */
  var rv = d.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(function (el) { io.observe(el); });
    setTimeout(function () { rv.forEach(function (el) { el.classList.add('in'); }); }, 2500);
  } else rv.forEach(function (el) { el.classList.add('in'); });

  /* playable OneView (home) */
  var board = d.getElementById('board');
  if (board) {
    var D = {
      factory: { word: 'factory', label: 'Factory', url: 'https://pvc-tape-oneview-demo.vercel.app', stages: ['Enquiry', 'Quoted', 'Production', 'Dispatched'], kpi: ['Open orders', 'In production', 'Payment due'], money: '₹6.8L',
        cards: [['Shree Packaging, 400 cartons', 0], ['Delta Traders, 48mm brown', 0], ['Om Enterprises, 120 rolls', 1], ['Kiran Stores, repeat order', 2], ['Metro Supplies, 60 cartons', 2]],
        msg: ['Quotation PDF sent on WhatsApp', 'Job card made, raw material reserved', 'Dispatched, LR number sent to customer'] },
      mill: { word: 'rice mill', label: 'Rice mill', url: 'https://rice-mill-oneview-demo.vercel.app', stages: ['Paddy in', 'Milling', 'Packed', 'Dispatched'], kpi: ['Lots open', 'In milling', 'Party dues'], money: '₹11.2L',
        cards: [['Lot 218, 140 quintal', 0], ['Lot 219, 95 quintal', 0], ['Lot 214, Sharbati', 1], ['Lot 211, 26 kg bags', 2]],
        msg: ['Lot sent to milling, weight saved', 'Bags packed, stock updated', 'Truck loaded, party ledger updated'] },
      mart: { word: 'supermart', label: 'Supermart', url: 'https://supermart-oneview-demo.vercel.app', stages: ['Ordered', 'Received', 'On shelf', 'Sold out'], kpi: ['Vendor orders', 'To receive', 'Udhaar to collect'], money: '₹14,690',
        cards: [['Atta 10 kg, 40 bags', 0], ['Cooking oil 1 L, 10 cases', 0], ['Biscuits, 25 boxes', 1], ['Tea 500 g, 60 packs', 2]],
        msg: ['Goods received, vendor balance updated', 'Barcode labels printed, stock is live', 'Fast seller, reorder suggested'] },
      venue: { word: 'venue', label: 'Venue', url: 'https://green-heritage-oneview-demo.vercel.app', stages: ['Enquiry', 'Visit', 'Quoted', 'Booked'], kpi: ['Open enquiries', 'Visits this week', 'Advance due'], money: '₹3.5L',
        cards: [['Wedding, 14 Feb, 600 guests', 0], ['Reception, 2 Mar, lawn', 0], ['Engagement, 21 Jan, hall', 1], ['Tilak, 9 Feb, 250 guests', 2]],
        msg: ['Visit fixed, reminder set', 'Quotation sent on WhatsApp', 'Date blocked, advance receipt made'] },
      imp: { word: 'import business', label: 'Importer', url: 'https://infrared-oneview-demo.vercel.app', stages: ['PO sent', 'At sea', 'In godown', 'Delivered'], kpi: ['Open shipments', 'Arriving', 'Dealer dues'], money: '₹18.4L',
        cards: [['Container 07, heaters', 0], ['Container 08, panels', 1], ['Dealer order, Jaipur', 2], ['Dealer order, Indore', 2]],
        msg: ['Shipment booked, arrival date added', 'Goods received, landed cost calculated', 'Delivered with serial numbers and warranty'] }
    };
    var cur = 'factory', state = [], chips = d.getElementById('chips'), sw = d.getElementById('sw'), toast = d.getElementById('toast');
    var auto = !matchMedia('(prefers-reduced-motion:reduce)').matches, keys = Object.keys(D), ix = 0;
    keys.forEach(function (k) {
      var b = d.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = D[k].label; b.dataset.k = k;
      b.addEventListener('click', function () { auto = false; pick(k); }); chips.appendChild(b);
    });
    function swap(w) { if (!sw || sw.textContent === w) return; sw.classList.add('out'); setTimeout(function () { sw.textContent = w; sw.classList.remove('out'); }, 220); }
    function pick(k) {
      cur = k; state = D[k].cards.map(function (c) { return { t: c[0], s: c[1] }; });
      [].forEach.call(chips.children, function (c) { c.setAttribute('aria-pressed', c.dataset.k === k); });
      d.getElementById('app-title').textContent = 'oneview / ' + D[k].word;
      d.getElementById('full').href = D[k].url;
      toast.textContent = 'Tap "Next" on any card to move it forward';
      swap(D[k].word); draw();
    }
    function draw() {
      var x = D[cur], n = x.stages.length, c = function (i) { return state.filter(function (y) { return y.s === i; }).length; };
      d.getElementById('kpis').innerHTML = '<div class="kpi"><b>' + (state.length - c(n - 1)) + '</b><span class="mono">' + x.kpi[0] + '</span></div><div class="kpi"><b>' + (c(1) + c(2)) + '</b><span class="mono">' + x.kpi[1] + '</span></div><div class="kpi"><b class="gold">' + x.money + '</b><span class="mono">' + x.kpi[2] + '</span></div>';
      board.innerHTML = '';
      x.stages.forEach(function (s, i) {
        var col = d.createElement('div'); col.className = 'col'; col.innerHTML = '<h3><span>' + s + '</span><span>' + c(i) + '</span></h3>';
        state.forEach(function (y) {
          if (y.s !== i) return; var el = d.createElement('div'); el.className = 'card' + (i === n - 1 ? ' done' : '');
          el.innerHTML = '<strong>' + y.t + '</strong><small>' + (i === n - 1 ? '✓ done' : 'tap to move') + '</small><button type="button" aria-label="Move ' + y.t + ' to ' + (x.stages[i + 1] || '') + '">Next →</button>';
          el.querySelector('button').addEventListener('click', function () { y.s++; toast.textContent = '✓ ' + x.msg[y.s - 1]; auto = false; draw(); });
          col.appendChild(el);
        });
        board.appendChild(col);
      });
    }
    pick('factory');
    setInterval(function () { if (!auto || d.hidden) return; ix = (ix + 1) % keys.length; pick(keys[ix]); }, 3400);
  }

  /* lead forms: save through Web3Forms, then hand over to WhatsApp */
  var KEY = 'a224fef6-9945-408f-9645-70c38e6e9385', WA = 'https://wa.me/919220245244?text=';
  [].forEach.call(d.querySelectorAll('form[data-lead]'), function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var g = function (n) { var el = f.querySelector('[name="' + n + '"]'); return el ? el.value.trim() : ''; };
      if (g('botcheck')) return;
      var name = g('name'), phone = g('phone'), type = g('business'), msg = g('message');
      var btn = f.querySelector('button[type="submit"]'), ok = d.getElementById(f.dataset.ok);
      if (!name || phone.replace(/\D/g, '').length < 10) { btn.textContent = 'Add name and number'; setTimeout(function () { btn.textContent = 'Send →'; }, 1800); return; }
      btn.disabled = true; btn.textContent = 'Sending…';
      var text = 'Hi Virtelon, I am ' + name + '. Business: ' + type + '.' + (msg ? ' ' + msg : '') + ' (from virtelon.com' + location.pathname + ')';
      var link = WA + encodeURIComponent(text);
      var done = function () {
        f.style.display = 'none';
        if (ok) { ok.classList.add('show'); var a = ok.querySelector('a'); if (a) a.href = link; }
        setTimeout(function () { location.href = link; }, 1200);
      };
      var body = { access_key: KEY, subject: 'Website lead: ' + name + ' (' + type + ')', from_name: 'Virtelon Website', name: name, phone: phone, business: type, message: msg, page: location.pathname };
      fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) })
        .then(done, done);
    });
  });
})();
