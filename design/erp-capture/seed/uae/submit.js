// EalSuite fast entry: submits the app's own save requests from the signed-in tab.
// Install (once per browser profile; survives reloads):  paste this whole file into javascript_tool.
// Later, on any page of the workspace:  eval(localStorage.__sub)   -> window.EAL
// See FAST-ENTRY.md for usage and the request formats.
function __EALinstall() {
  const E = window.EAL = {};
  const BASE = '/?app=';
  E.gap = 700;                       // ms pause between write requests (throttle)
  E.sleep = ms => new Promise(r => setTimeout(r, ms));

  // ---------- storage ----------
  E.ls = (k, d) => { try { return JSON.parse(localStorage['__eal_' + k] || 'null') ?? d; } catch (e) { return d; } };
  E.lsSet = (k, v) => { localStorage['__eal_' + k] = JSON.stringify(v); };
  // log: seed_id -> {num, id, path, note}
  E.log = () => E.ls('log', {});
  E.logSet = (sid, o) => { const l = E.log(); l[sid] = Object.assign(l[sid] || {}, o); E.lsSet('log', l); };
  E.loadCsv = csv => {                // paste entry-log.csv text: fills seed_id -> app number
    const l = E.log(); let n = 0;
    csv.split(/\r?\n/).slice(1).forEach(line => {
      const m = line.match(/^([^,]+),([^,]*),([^,]*)/); if (!m) return;
      if (m[3] === 'done' && m[2] && !l[m[1]]) { l[m[1]] = { num: m[2] }; n++; }
      else if (m[3] === 'done' && m[2] && l[m[1]] && !l[m[1]].num) { l[m[1]].num = m[2]; }
    });
    E.lsSet('log', l); return n;
  };

  // ---------- http ----------
  E.get = async (path) => { const r = await fetch(BASE + path, { credentials: 'same-origin' }); if (/login/i.test(r.url)) throw new Error('LOGGED_OUT'); return r.text(); };
  E.json = async (path) => JSON.parse(await E.get(path));
  E.doc = async (path) => { const h = await E.get(path); if (/name="password"/i.test(h) && /login/i.test(h)) throw new Error('LOGGED_OUT'); return new DOMParser().parseFromString(h, 'text/html'); };
  E.post = async (path, body) => {
    const b = body instanceof URLSearchParams ? body : new URLSearchParams(body);
    const r = await fetch(BASE + path, { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8', 'X-Requested-With': 'XMLHttpRequest' }, body: b.toString() });
    const t = await r.text(); let j; try { j = JSON.parse(t); } catch (e) { j = { raw: t.slice(0, 500) }; }
    await E.sleep(E.gap); return j;
  };
  E.title = async (path) => { const h = await E.get(path); const m = h.match(/<title>#?([^<]*?) - /); return m ? m[1].trim() : null; };

  // ---------- form helpers ----------
  E.params = (doc, sel) => {         // all named fields of the form, incl. disabled ones, in DOM order
    const f = doc.querySelector(sel || '#invform') || doc.forms[0]; const p = new URLSearchParams();
    for (const el of f.querySelectorAll('input,select,textarea')) {
      if (!el.name) continue; const t = (el.type || '').toLowerCase();
      if (t === 'button' || t === 'submit' || t === 'file') continue;
      if ((t === 'checkbox' || t === 'radio') && !el.checked) continue;
      if (el.tagName === 'SELECT') { if (el.multiple) [...el.selectedOptions].forEach(o => p.append(el.name, o.value)); else p.append(el.name, el.value); }
      else p.append(el.name, el.value);
    }
    const br = doc.querySelector('#branch_id'); if (br && !p.has('branch_id')) p.append('branch_id', br.value || '1');
    return p;
  };
  E.opt = (doc, name, text) => {      // option value by visible text (exact, then startsWith, then includes)
    const s = doc.querySelector(`select[name="${name}"]`); if (!s) throw new Error('no select ' + name);
    const t = String(text).toLowerCase().trim(); const os = [...s.options];
    const o = os.find(o => o.text.trim().toLowerCase() === t) || os.find(o => o.text.trim().toLowerCase().startsWith(t)) || os.find(o => o.text.trim().toLowerCase().includes(t));
    if (!o) throw new Error(`option "${text}" not in ${name}`); return o.value;
  };
  E.isLineKey = k => /\[\]$/.test(k) && !/^expense_/.test(k);
  E.dropLines = (p) => { const keys = [...new Set([...p.keys()].filter(E.isLineKey))]; keys.forEach(k => p.delete(k)); return keys; };
  E.num = v => (Math.round(Number(v) * 100) / 100).toFixed(2);

  // ---------- master lookups (cached in localStorage) ----------
  E.contact = async (name, type) => {        // type Customer|Supplier ; returns {id,text}
    const c = E.ls('contacts', {}); const key = type + '|' + name; if (c[key]) return c[key];
    const bt = type === 'Supplier' ? 'Purchase Bill' : 'Invoice';
    const r = await E.json(`json/get_contact_list_for_bill/&contact_type=${type}&branch_id=1&search=${encodeURIComponent(name)}&bill_type=${encodeURIComponent(bt)}`);
    const lo = name.toLowerCase();
    const m = r.find(x => x.text.toLowerCase().includes(' - ' + lo + ' - ')) || r.find(x => x.text.toLowerCase().includes(lo));
    if (!m) throw new Error('contact not found: ' + name);
    c[key] = { id: m.id, text: m.text }; E.lsSet('contacts', c); return c[key];
  };
  E.contactInfo = async (cid, method) => {
    const r = await fetch(BASE + 'contacts/json-single-contact/', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8', 'X-Requested-With': 'XMLHttpRequest' }, body: `cid=${cid}&method=${method}&items=&branch_id=1` });
    return r.json();
  };
  E.setContact = async (p, cid, method) => {  // fills header fields the way the form's JS does
    const c = await E.contactInfo(cid, method); const n = v => (v == null ? '' : v);
    const m = {
      cid, company: c.company, tax_reg_type: c.tax_reg_type, business_number: c.business_number,
      billing_street: c.address_full, billing_city: c.billing_city, billing_state: c.billing_state, billing_zip: c.billing_zip, billing_country: c.billing_country, billing_address: c.billing_address,
      shipping_street: c.shipping_street, shipping_city: c.shipping_city, shipping_state: c.shipping_state, shipping_zip: c.shipping_zip, shipping_country: c.shipping_country, shipping_address: c.shipping_address,
      shipping_contact_person: c.shipping_contact_person, shipping_phone: c.shipping_phone,
      secondary_contact_name: c.secondary_name, secondary_address: c.secondary_address, secondary_city: c.secondary_city, secondary_state: c.secondary_state, secondary_zip: c.secondary_zip, secondary_country: c.secondary_country, secondary_address_full: c.secondary_address_full,
      currency: c.currency, currency_iso: c.iso_code, payment_terms: c.payment_terms,
    };
    for (const k in m) if (p.has(k) || k === 'cid') p.set(k, n(m[k]));
    return c;
  };
  E.item = async (name, cid) => {           // item details for a line
    const c = E.ls('items', {}); if (c[name]) return c[name];
    cid = cid || 1;
    const r = await E.json(`json/bill_items/Sales/${cid}/&note_bill_id=undefined&bill_type=Invoice&taxed_bill=1&catalog_id=undefined&term=${encodeURIComponent(name)}&_type=query&q=${encodeURIComponent(name)}`);
    const lo = name.toLowerCase();
    const m = r.find(x => x.text.toLowerCase().startsWith(lo + ' - ')) || r.find(x => x.text.toLowerCase() === lo) || r[0];
    if (!m) throw new Error('item not found: ' + name);
    const d = await E.json(`json/get_bill_item_details/Sales/${m.id}/${cid}&bill_id=0&bill_type=Invoice&stock_date=01/01/2026&taxed_bill=1&catalog_id=undefined`);
    const u = await E.json(`ps/get_item_units/&item_id=${m.id}&cid=${cid}&bill_type=Invoice&catalog_id=undefined&method=Sales`);
    const it = { id: d.id, number: d.item_number, name: d.name, sec: d.item_secondary_name || '', tax_code: d.tax_code || '', unit: d.unit, unit_id: (u.first_unit_result_array || {}).unit_id || '', type: d.type, track: d.track_inventory, sell: d.sell_account, purch: d.purchase_account, price: d.price, quill: d.description_quill || '{"ops":[{"insert":"\\n"}]}' };
    c[name] = it; E.lsSet('items', c); return it;
  };
  E.taxes = { VAT: { id: '1', rate: '5.00', name: 'VAT' } };   // Zero Rate filled from the form on first use
  E.readTaxes = (doc) => {
    const s = doc.querySelector('select[name="tax_id[]"], select[name="tax[]"], select[name="taxed[]"]');
    if (!s) return; [...s.options].forEach(o => { const t = o.text.trim(); if (/zero/i.test(t)) E.taxes['Zero Rate'] = { id: o.dataset.id || o.value, rate: '0.00', name: 'Zero Rate', raw: o.outerHTML.slice(0, 200) }; });
  };

  // build line params. keys = the line keys of the target form (from E.dropLines). L: {item, qty, price, discount_pct, tax}
  E.addLines = async (p, keys, lines, o) => {
    o = o || {}; const wh = o.wh || p.get('user_default_warehouse') || '1';
    for (const L of lines) {
      const it = await E.item(L.item, o.cid);
      const tx = E.taxes[L.tax || 'VAT'] || E.taxes.VAT; const vat = (L.tax || 'VAT') !== 'none';
      const v = {
        'item_name[]': it.id, 'item_code[]': it.id, 'item_id[]': it.id, 'desc[]': L.description || '', 'desc_quill[]': L.description ? JSON.stringify({ ops: [{ insert: L.description + '\n' }] }) : it.quill,
        'item_number[]': it.number, 'item_secondary_name[]': it.sec, 'tax_code[]': it.tax_code, 'hash[]': '',
        'qty[]': E.num(L.qty), 'item_unit[]': it.unit_id, 'warehouse_json[]': JSON.stringify({ [wh]: String(L.qty) }), 'unit[]': it.unit,
        'item_type[]': it.type, 'track_inventory[]': it.track, 'sell_account[]': it.sell, 'purchase_account[]': it.purch, 'unit_rate[]': '1', 'batches[]': '', 'is_landing_cost[]': '0',
        'amount[]': E.num(L.price), 'discount[]': E.num(L.discount_pct || 0), 'item_discount_type[]': 'p',
        'taxed[]': vat ? tx.rate : '0.00', 'is_taxgroup[]': '0', 'taxrate1[]': '0.00', 'taxrate2[]': '0.00', 'taxname[]': vat ? tx.name : '', 'tax1_name[]': '', 'tax2_name[]': '',
        'tax_type[]': 'tax', 'tax_type1[]': '', 'tax_type2[]': '', 'tax_id[]': vat ? tx.id : '0', 'bill_item_group_header[]': '',
        'adjustment[]': L.adjustment != null ? String(L.adjustment) : '',
      };
      if (o.lineExtra) Object.assign(v, o.lineExtra(L, it));
      for (const k of keys) p.append(k, v[k] != null ? v[k] : '');
    }
  };

  // ---------- generic save ----------
  // formPath: page holding the form; postPath: where the form posts; set: field overrides; after: fn(params)
  E.save = async (formPath, postPath, set, opt) => {
    opt = opt || {};
    const d = await E.doc(formPath); E.readTaxes(d);
    const p = E.params(d, opt.form);
    if (opt.prep) await opt.prep(p, d);
    for (const k in (set || {})) { const v = set[k]; if (v === undefined) continue; if (Array.isArray(v)) { p.delete(k); v.forEach(x => p.append(k, x)); } else p.set(k, v == null ? '' : v); }
    if (opt.dry) return { dry: true, body: p.toString() };
    const r = await E.post(postPath, p);
    if (!r || r.success === false || r.raw) throw new Error('SAVE_FAILED ' + JSON.stringify(r).slice(0, 300));
    return r;
  };
  E.ref = (sid) => { const l = E.log()[sid]; if (!l) throw new Error('not in log: ' + sid); return l; };

  // id of a document from its number (e.g. 'DC-00905') by probing view pages; cached
  E.ids = () => E.ls('ids', {});
  E.idOf = async (num, viewPath) => {
    const ids = E.ids(); if (ids[num]) return ids[num];
    const [pre, n] = [num.replace(/-?\d+$/, ''), parseInt(num.match(/(\d+)$/)[1], 10)];
    // nearest known anchor of the same series
    let guess = 1; let best = 1e9;
    for (const k in ids) if (k.replace(/-?\d+$/, '') === pre) { const kn = parseInt(k.match(/(\d+)$/)[1], 10); if (Math.abs(kn - n) < best) { best = Math.abs(kn - n); guess = ids[k] + (n - kn); } }
    const tried = new Set();
    for (const delta of [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, 7, 8, 9, 10, 11, 12]) {
      const id = guess + delta; if (id < 1 || tried.has(id)) continue; tried.add(id);
      const t = await E.title(viewPath.replace('{id}', id));
      if (t) { const all = E.ids(); all[t] = id; E.lsSet('ids', all); if (t === num) return id; }
    }
    throw new Error('id not found for ' + num);
  };
  E.remember = (num, id) => { const all = E.ids(); all[num] = Number(id); E.lsSet('ids', all); };

  // view page -> {num, total, text}
  E.view = async (path) => {
    const h = await E.get(path); const num = (h.match(/<title>#?([^<]*?) - /) || [])[1];
    const d = new DOMParser().parseFromString(h, 'text/html'); const txt = (d.body.innerText || d.body.textContent || '').replace(/[ \t]+/g, ' ');
    const tm = txt.match(/Total\s*:?\s*\S*\s*([\d,]+\.\d\d)/); return { num, total: tm ? Number(tm[1].replace(/,/g, '')) : null, txt };
  };
  E.cmp = (got, want) => (want == null || got == null) ? '' : (Math.abs(got - want) <= 1 ? `total ${E.num(got)} ok` : `MISMATCH total ${E.num(got)} vs ${E.num(want)}`);

  // line keys of the sales/purchase line grid (as the form posts them)
  E.LINE_KEYS = ['item_name[]', 'desc[]', 'desc_quill[]', 'item_code[]', 'item_number[]', 'item_secondary_name[]', 'tax_code[]', 'qty[]', 'item_unit[]', 'warehouse_json[]', 'unit[]', 'item_type[]', 'track_inventory[]', 'sell_account[]', 'purchase_account[]', 'unit_rate[]', 'batches[]', 'is_landing_cost[]', 'amount[]', 'discount[]', 'item_discount_type[]', 'taxed[]', 'is_taxgroup[]', 'taxrate1[]', 'taxrate2[]', 'taxname[]', 'tax1_name[]', 'tax2_name[]', 'tax_type[]', 'tax_type1[]', 'tax_type2[]', 'tax_id[]', 'bill_item_group_header[]'];
  E.taxes['Zero Rate'] = { id: '2', rate: '0.00', name: 'Zero Rate' };
  E.FREIGHT_ITEM = 'Site Delivery - Dubai & Sharjah';      // WC-0055 service item: freight carries VAT
  E.chargeLines = (s) => (s.extra_charges || []).map(c => ({ item: E.FREIGHT_ITEM, qty: 1, price: c.amount, discount_pct: 0, tax: 'VAT' }));
  E.keysOf = (p) => { const k = [...new Set([...p.keys()].filter(E.isLineKey))]; return k.length ? k : E.LINE_KEYS; };

  // ---------- kinds ----------
  E.K = {};
  const done = (s, num, id, path, note) => { E.logSet(s.id, { num, id: Number(id), path }); E.remember(num, id); return { seed_id: s.id, num, id: Number(id), path, note: note || '' }; };

  // direct sales doc (invoice / delivery note) or a conversion form; fills contact + lines
  const salesDoc = async (s, formPath, postPath, viewPath, set, convert) => {
    const d = await E.doc(formPath); const p = E.params(d);
    let cid = p.get('cid');
    if (!convert) { cid = (await E.contact(s.customer, 'Customer')).id; await E.setContact(p, cid, 'Sales'); E.dropLines(p); await E.addLines(p, E.LINE_KEYS, s.lines || [], { cid }); }
    const extra = E.chargeLines(s); if (extra.length) await E.addLines(p, E.keysOf(p), extra, { cid, append: true });
    if (convert) { // appended lines must come after existing ones for each key: rebuild order not needed (PHP arrays keep append order)
    }
    for (const k in set) if (set[k] !== undefined) p.set(k, set[k]);
    const r = await E.post(postPath, p);
    if (!r || !r.success) throw new Error('SAVE_FAILED ' + JSON.stringify(r).slice(0, 300));
    const v = await E.view(viewPath.replace('{id}', r.result));
    return { r, v };
  };

  E.K.delivery_note = async (s) => {
    let form = 'delivery_challan/add/', conv = false;
    if (s.convert_from) { const so = E.ref(s.convert_from); const id = so.id || await E.idOf(so.num, 'sales_order/view/{id}/'); form = `delivery_challan/add/&convert=Sales Order&convert_ids=${id}`; conv = true; }
    const d = await E.doc('delivery_challan/add/');
    const set = { idate: s.date, status: E.opt(d, 'status', s.status || 'Delivered'), challan_type: E.opt(d, 'challan_type', s.challan_type || 'Others') };
    const { r, v } = await salesDoc(s, form, 'delivery_challan/add_post/', 'delivery_challan/view/{id}/', set, conv);
    return done(s, v.num, r.result, 'delivery_challan/view/' + r.result + '/', E.cmp(v.total, s.total));
  };

  E.K.invoice = async (s) => {
    let form = 'invoices/add/', conv = false;
    if (s.convert_from) { const dn = E.ref(s.convert_from); const id = dn.id || await E.idOf(dn.num, 'delivery_challan/view/{id}/'); form = `invoices/add/&convert=Delivery Challan&convert_ids=${id}`; conv = true; }
    const d = await E.doc('invoices/add/');
    const set = { idate: s.date, reference: s.reference || '' };
    if (s.payment_terms) set.payment_terms = E.opt(d, 'payment_terms', s.payment_terms);
    if (s.project) set.project_id = await E.projectId(s.project);
    const { r, v } = await salesDoc(s, form, 'invoices/add-post/', 'invoices/view/{id}/', set, conv);
    return done(s, v.num, r.result, 'invoices/view/' + r.result + '/', E.cmp(v.total, s.total));
  };

  // generic bill-style form (quote, PO, PB, lead quote, credit/debit note, retail): page has #post_url/#view_url
  E.billForm = async (s, formPath, o) => {
    o = o || {};
    const d = await E.doc(formPath); const p = E.params(d);
    const postUrl = (d.querySelector('#post_url') || {}).value, viewUrl = (d.querySelector('#view_url') || {}).value;
    if (!postUrl) throw new Error('no #post_url on ' + formPath);
    let cid = p.get('cid');
    if (o.party) { cid = (await E.contact(o.party[0], o.party[1])).id; await E.setContact(p, cid, o.party[1] === 'Supplier' ? 'Purchase' : 'Sales'); }
    if (o.lines) { E.dropLines(p); await E.addLines(p, E.LINE_KEYS, o.lines, { cid }); }
    const extra = o.extraLines || []; if (extra.length) await E.addLines(p, E.keysOf(p), extra, { cid });
    if (o.payment_terms && p.has('payment_terms')) p.set('payment_terms', E.opt(d, 'payment_terms', o.payment_terms));
    for (const k in (o.set || {})) if (o.set[k] !== undefined) p.set(k, o.set[k]);
    if (o.fix) await o.fix(p, d);
    if (o.dry) return { dry: p.toString() };
    const r = await E.post(postUrl, p);
    if (!r || !r.success) throw new Error('SAVE_FAILED ' + JSON.stringify(r).slice(0, 300));
    const path = viewUrl + r.result + '/'; const v = await E.view(path);
    return { id: r.result, path, v, d };
  };
  const salesLines = s => (s.lines || []).map(l => ({ item: l.item, qty: l.qty, price: l.price, discount_pct: l.discount_pct || 0, tax: l.tax }));
  const fin = async (s, res, want, extraNote) => done(s, res.v.num, res.id, res.path, [E.cmp(res.v.total, want), extraNote].filter(Boolean).join('; '));

  E.K.quote = async (s) => {
    const res = await E.billForm(s, 'quotes/add/', { party: [s.customer, 'Customer'], lines: salesLines(s), payment_terms: s.payment_terms, set: { idate: s.date, edate: s.expiry, title: s.title || '' } });
    let note = '';
    if (s.status_after) { const m = 'quotes/mark_' + s.status_after.toLowerCase().replace(/\s+/g, '_') + '/'; await E.post(m, { iid: res.id, branch_id: 1 }); note = s.status_after; }
    return fin(s, res, s.total, note);
  };
  E.K.sales_order = async (s) => {
    const q = E.ref(s.convert_from); const qid = q.id || await E.idOf(q.num, 'quotes/view/{id}/');
    const res = await E.billForm(s, `sales_order/add/&convert=Quote&convert_ids=${qid}`, { set: { idate: s.date, sales_order_shipment_date: s.shipment_date } });
    if (!/Quote/.test(res.d.querySelector('[name=converted_from_type]').value)) throw new Error('conversion form empty');
    return fin(s, res, s.total, 'from ' + q.num);
  };
  E.K.retail_invoice = async (s) => {
    const accts = { 'Petty Cash': '1', 'Emirates NBD - Current A/C': '2', 'Mashreq - Current A/C': '3' };
    const pay = s.payment;
    const res = await E.billForm(s, 'invoices/add/&retail_invoice=1', {
      lines: salesLines(s), set: { idate: s.date, name: s.customer_name, phone: s.phone || '' },
      fix: (p) => { if (pay) { p.set('account', accts[pay.account] || E.acct(pay.account)); p.set('date', s.date); p.set('pmethod', pay.method); p.set('ref', pay.reference || ''); p.set('is_pay_now', '1'); } },
    });
    return fin(s, res, s.total, pay ? 'paid ' + pay.method : '');
  };
  E.K.purchase_order = async (s) => {
    const res = await E.billForm(s, 'purchases/add/', { party: [s.supplier, 'Supplier'], lines: salesLines(s), payment_terms: s.payment_terms, set: { idate: s.date } });
    return fin(s, res, s.total);
  };
  E.K.purchase_receipt = async (s) => {
    const po = E.ref(s.convert_from); const id = po.id || await E.idOf(po.num, 'purchases/view/{id}/');
    const d = await E.doc('purchase-receipt/add/');
    const res = await E.billForm(s, `purchase-receipt/add/&convert=Purchase Order&convert_ids=${id}`, { set: { idate: s.date, status: E.opt(d, 'status', s.status || 'Received') }, fix: (p) => { if (!p.getAll('item_name[]').length) throw new Error('conversion form empty (PO already received?)'); } });
    return fin(s, res, s.total, 'from ' + po.num);
  };
  E.K.purchase_bill = async (s) => {
    const o = { set: { idate: s.date, bill_no: s.bill_number || '' }, payment_terms: s.payment_terms };
    let form = 'purchase_bill/add/', note = '';
    if (s.convert_from) { const pr = E.ref(s.convert_from); const id = pr.id || await E.idOf(pr.num, 'purchase-receipt/view/{id}/'); form = `purchase_bill/add/&convert=Purchase Receipt&convert_ids=${id}`; note = 'from ' + pr.num; o.fix = (p) => { if (!p.getAll('item_name[]').length) throw new Error('conversion form empty'); }; }
    else {
      o.party = [s.supplier, 'Supplier'];
      // service lines (account_line): service item WC-0055 with VAT, its purchase account switched to the given expense account
      const svc = [];
      for (const l of (s.lines || [])) {
        if (l.account_line) svc.push({ item: E.FREIGHT_ITEM, qty: 1, price: l.amount, tax: l.tax || 'VAT', description: l.description, _acct: l.account_line });
        else svc.push({ item: l.item, qty: l.qty, price: l.price, tax: l.tax, discount_pct: l.discount_pct || 0 });
      }
      o.lines = svc;
      o.fix = async (p) => { const accs = p.getAll('purchase_account[]'); let i = 0; for (const l of svc) { if (l._acct) accs[i] = await E.catId(l._acct); i++; } p.delete('purchase_account[]'); accs.forEach(a => p.append('purchase_account[]', a)); };
    }
    if (s.apply_reverse_charge) o.set.reverse_charge_mechanism = '1';
    const res = await E.billForm(s, form, o);
    return fin(s, res, s.total, note);
  };
  E.K.credit_note = async (s) => {
    const inv = s.reference_invoice ? E.ref(s.reference_invoice) : null;
    const res = await E.billForm(s, 'sales_return/add/', { party: [s.customer, 'Customer'], lines: salesLines(s), set: { idate: s.date, title: s.title || '' },
      fix: async (p, d) => { if (inv) { const sel = d.querySelector('[name=reference], [name=invoice_id], [name=ref_bill_id]'); if (sel) p.set(sel.name, inv.id || await E.idOf(inv.num, 'invoices/view/{id}/')); } } });
    return fin(s, res, s.total, inv ? 'ref ' + inv.num : '');
  };
  E.K.debit_note = async (s) => {
    const pb = s.reference_bill ? E.ref(s.reference_bill) : null;
    const res = await E.billForm(s, 'purchases_return/add/', { party: [s.supplier, 'Supplier'], lines: salesLines(s), set: { idate: s.date, title: s.title || '' },
      fix: async (p, d) => { if (pb) { const sel = d.querySelector('[name=reference], [name=invoice_id], [name=ref_bill_id], [name=bill_id_ref]'); if (sel) p.set(sel.name, pb.id || await E.idOf(pb.num, 'purchase_bill/view/{id}/')); } } });
    return fin(s, res, s.total, pb ? 'ref ' + pb.num : '');
  };

  // ---------- accounts / categories ----------
  E.ACCTS = { 'Petty Cash': '1', 'Emirates NBD - Current A/C': '2', 'Mashreq - Current A/C': '3' };
  E.acct = (name) => { const a = E.ACCTS[name]; if (!a) throw new Error('unknown bank/cash account ' + name); return a; };
  E.catId = async (name) => {     // chart-of-accounts category id (expense/income accounts)
    const c = E.ls('cats', {}); if (c[name]) return c[name];
    const r = await E.json(`json/get_category_list/&branch_id=1&search=${encodeURIComponent(name)}`);
    for (const g of r) for (const o of (g.options || [g])) if (o.text.trim().toLowerCase() === name.toLowerCase()) { c[name] = o.id; E.lsSet('cats', c); return o.id; }
    throw new Error('category not found: ' + name);
  };
  E.trn = (payee) => {           // stable made-up TRN per payee (the app requires one on taxed expenses)
    const c = E.ls('trn', {}); if (c[payee]) return c[payee];
    let h = 7; for (const ch of payee) h = (h * 31 + ch.charCodeAt(0)) % 9000000;
    c[payee] = '100' + String(1000000 + h).padStart(7, '0') + '00003'; E.lsSet('trn', c); return c[payee];
  };
  E.leaf = async (account) => {  // lowest unused cheque leaf of our cheque book for this account -> {id, no}
    const h = await (await fetch(BASE + `transactions/get_cheques/${account}/0`, { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8', 'X-Requested-With': 'XMLHttpRequest' }, body: 'branch_id=1' })).text();
    const m = [...h.matchAll(/<option value="(\d+)"\s*>(\d+)<\/option>/g)].map(x => ({ id: x[1], no: x[2] })).filter(x => x.id !== '0').sort((a, b) => Number(a.no) - Number(b.no));
    if (!m.length) throw new Error('no free cheque leaf for account ' + account); return m[0];
  };
  E.money = v => 'ê ' + Number(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  // ---------- payments (customer / supplier) ----------
  const payment = async (s, type) => {
    const isC = type === 'Customer';
    const d = await E.doc(`transactions/add_bulk_payment/&contact_type=${type}`); const p = E.params(d);
    const ser = d.querySelector('[name=serial_code_id] option:checked'); const num = ser ? ser.textContent.trim() : '';
    const cid = (await E.contact(isC ? s.customer : s.supplier, type)).id;
    const acct = E.acct(s.account);
    const rows = await E.json(`transactions/get_unpaid_bills/${cid}/0/&contact_type=${type}&transaction_id=0`);
    const html = (rows.result || []).join(''); const bills = {};
    for (const m of html.matchAll(/<td>\s*([A-Z_]+-\d+)[\s\S]*?name="data_id\[\]" value="(\d+)"/g)) bills[m[1]] = m[2];
    const ids = [], amts = []; let left = Number(s.amount);
    for (const sid of (s.allocate || [])) {
      const ref = E.ref(sid); const bid = bills[ref.num]; if (!bid) throw new Error(`${ref.num} not open for ${type} ${cid}`);
      const due = Number((html.split(ref.num)[1] || '').match(/amount_due">\s*([\d.,]+)/)[1].replace(/,/g, ''));
      const a = Math.min(due, left); left = Math.round((left - a) * 100) / 100; ids.push(bid); amts.push(E.money(a));
    }
    const data = {
      serial_code_id: p.get('serial_code_id'), contact: cid, date: s.date, account: acct, currency_rate: '1', currency: p.get('currency') || '6',
      amount: E.money(s.amount), bank_charges: '', description: s.narration || '', pmethod: s.method,
    };
    let leafNo = '';
    if (s.method === 'Cheque') {
      if (isC) { data.cheque_number = s.cheque_number; data.cheque_date = s.cheque_date || s.date; }
      else { const lf = await E.leaf(acct); data.cheque_id = lf.id; data.cheque_date = s.cheque_date || s.date; leafNo = lf.no; }
    } else { if (isC) { data.cheque_number = ''; data.cheque_date = s.date; } else { data.cheque_id = '0'; data.cheque_date = s.date; } }
    Object.assign(data, { ref: s.reference || '', cost_center: '0', project_id: '0', contact_type: type, transaction_id: '0', name: '',
      data_amount: amts.concat(['0']), data_id: ids.concat(['0']), amount_exceeded: E.num(Math.max(left, 0)) === '0.00' ? '0' : String(left), refunded_amount: '0', credits_used: '0', represent_cheque: '0',
      term_id: p.get('term_id') || '', terms: '', other_notes: '' });
    const r = await E.post(isC ? 'transactions/invoice_payment_post' : 'transactions/purchase_payment_post', { branch_id: 1, data: JSON.stringify(data) });
    if (!r || !r.success) throw new Error('SAVE_FAILED ' + JSON.stringify(r).slice(0, 300));
    const note = [s.method === 'Cheque' ? `cheque ${isC ? s.cheque_number : leafNo} dated ${data.cheque_date}` : s.method, ids.length ? 'allocated ' + (s.allocate || []).map(x => E.ref(x).num).join('+') : 'unallocated', left > 0.005 ? 'excess ' + left : ''].filter(Boolean).join(', ');
    return done(s, num, r.result, `txn ${r.result}`, note);
  };
  E.K.customer_payment = s => payment(s, 'Customer');
  E.K.supplier_payment = s => payment(s, 'Supplier');

  // cheque Mark as Cleared / Bounced. cheque id = the payment's transaction id (logged as id)
  E.K.cheque_action = async (s) => {
    const pay = E.ref(s.cheque_of); if (!pay.id) throw new Error('payment txn id unknown for ' + s.cheque_of);
    const method = /^customer/.test(s.cheque_of) ? 'Incoming' : 'Outgoing';
    let r;
    if (/clear/i.test(s.action)) r = await E.post('transactions/cheque_cleared_post/', { date: s.clearing_date || s.date, id: pay.id, branch_id: 1 });
    else { const d = await E.doc(`transactions/cheque_bounced/${pay.id}&method=Bounced`); const p = E.params(d, 'form'); p.set('date', s.date); p.set('id', pay.id); p.set('method', 'Bounced'); if (!p.has('branch_id')) p.set('branch_id', '1'); r = await E.post('transactions/cheque_bounced_post/', p); if (!/bounce|success|true/i.test(JSON.stringify(r)) && !(typeof r==='number')) throw new Error('BOUNCE_FAILED '+JSON.stringify(r).slice(0,120)); }
    return done(s, `${pay.num} cheque`, pay.id, 'transactions/outstanding_cheques/', `${s.action} ${s.clearing_date || s.date}; resp ${JSON.stringify(r).slice(0, 80)}`);
  };

  // ---------- expense ----------
  E.K.expense = async (s) => {
    const d = await E.doc('transactions/modal_mark_expense/0&bill_id=0&bill_type=&sr_sc_id=0&clone=false'); const p = E.params(d, 'form');
    const ser = d.querySelector('[name=serial_code_id] option:checked'); const num = ser ? ser.textContent.trim() : '';
    const acct = E.acct(s.account);
    const set = { date: s.date, account: acct, cats: await E.catId(s.category), amount: E.num(s.amount), description: s.narration, payee_type: 'payee', payee: s.payee || '', supplier: '0', currency: '6', currency_rate: '1', pmethod: s.method, cheque_id: '0', cheque_date: s.date, status: 'Cleared', ref: s.reference || '' };
    let leafNo = '';
    if (s.method === 'Cheque') { const lf = await E.leaf(acct); set.cheque_id = lf.id; set.cheque_date = s.cheque_date || s.date; leafNo = lf.no; }
    for (const k in set) p.set(k, set[k]);
    ['taxed', 'is_tax_inclusive', 'tax_id', 'tax_reg_type', 'emirate', 'gcc', 'taxnumber'].forEach(k => p.delete(k));
    if (s.taxed) {
      p.set('taxed', 'on'); p.set('is_tax_inclusive', s.tax_method === 'Tax Inclusive' ? '1' : '0'); p.set('tax_id', (E.taxes[s.tax || 'VAT'] || E.taxes.VAT).id);
      p.set('tax_reg_type', 'Vat Registered'); p.set('emirate', s.source_of_supply || 'Dubai'); p.set('gcc', 'Saudi Arabia'); p.set('taxnumber', s.trn || E.trn(s.payee || 'payee'));
    }
    if (!p.has('branch_id')) p.set('branch_id', '1');
    const r = await E.post('transactions/expense-post', p);
    if (!r || r.success === false || r.raw && !/^\d+$/.test(r.raw.trim())) throw new Error('SAVE_FAILED ' + JSON.stringify(r).slice(0, 300));
    const id = r.result || (r.raw || '').trim();
    const want = s.taxed && s.tax_method !== 'Tax Inclusive' ? s.amount * 1.05 : s.amount;
    return done(s, num, id, `txn ${id}`, [s.taxed ? `${E.num(want)} incl VAT; TRN ${p.get('taxnumber')}` : '', leafNo ? 'cheque leaf ' + leafNo : ''].filter(Boolean).join('; '));
  };

  // ---------- leads ----------
  E.leadId = async (label) => {   // "Name (Company)" -> lead id
    const c = E.ls('leads', {}); if (c[label]) return c[label];
    const name = label.replace(/\s*\(.*\)\s*$/, '');
    for (const [sid, l] of Object.entries(E.log())) if (/^lead-/.test(sid) && l.label === label && l.id) { c[label] = l.id; E.lsSet('leads', c); return l.id; }
    // probe lead views
    for (let id = 1; id < 400; id++) { const t = await E.title('leads/lead_view/' + id); if (t && t.toLowerCase() === name.toLowerCase()) { c[label] = id; E.lsSet('leads', c); return id; } if (!t && id > 5) { const t2 = await E.title('leads/lead_view/' + (id + 1)); if (!t2) break; } }
    throw new Error('lead not found: ' + label);
  };
  E.K.lead = async (s) => {
    const L = s.lead_details; const d = await E.doc('leads/add'); const p = E.params(d, '#rform');
    const ser = d.querySelector('[name=serial_code_id] option:checked'); const num = ser ? ser.textContent.trim() : '';
    const set = { last_name: L.Name, company: L.Company || '', stage: E.opt(d, 'stage', L.Stage || 'Lead'), title: L.Designation || '', email: L.Email || '', phone: L.Phone || '', memo: L.Notes || '',
      source: E.opt(d, 'source', L.Source || 'Other'), industry: L.Industry ? E.opt(d, 'industry', L.Industry) : '', city: L.City || '', state: L['State Region'] || '', country: L.Country ? E.opt(d, 'country', L.Country) : p.get('country') };
    for (const k in set) if (p.has(k) || k === 'memo') p.set(k, set[k]);
    if (!p.has('branch_id')) p.set('branch_id', '1');
    const r = await E.post('leads/post/', p);
    const id = typeof r === 'number' ? String(r) : ((r.raw || '').match(/^\s*(\d+)\s*$/) ? r.raw.trim() : r.result);   // response: new lead id
    if (!id) throw new Error('lead save: ' + JSON.stringify(r).slice(0, 200));
    E.logSet(s.id, { label: s.lead }); const c = E.ls('leads', {}); c[s.lead] = Number(id); E.lsSet('leads', c);
    return done(s, num, id, 'leads/lead_view/' + id, 'created date = today (app stamps)');
  };
  E.K.appointment = async (s) => {
    const lid = await E.leadId(s.lead);
    const d = await E.doc('leads/modal_appointment/new/' + lid); const p = E.params(d, 'form');
    p.delete('appointment_mail');                          // never send the appointment mail
    p.set('lead', lid); p.set('adate', s.date); p.set('atime', s.time || '10:00'); p.set('branch_id', '1');
    const r = await E.post('leads/appointment_post/', p);          // response: the new appointment id (a bare number)
    const id = String(typeof r === 'number' ? r : (r.raw || '')).trim(); if (!/^\d+$/.test(id)) throw new Error('appointment save: ' + JSON.stringify(r).slice(0, 200));
    let note = 'mail off';
    if (s.status) {                                                  // Update: a_status Completed/Rescheduled/Cancelled + feedback
      const d2 = await E.doc('leads/modal_appointment_edit/' + id); const p2 = E.params(d2, 'form');
      p2.delete('appointment_mail');
      p2.set('a_status', E.opt(d2, 'a_status', s.status)); p2.set('feedback', s.feedback || ''); p2.set('branch_id', '1');
      const r2 = await E.post('leads/appointment_edit_post/', p2); if (r2 !== 1 && !(r2 && r2.success)) throw new Error('appointment update: ' + JSON.stringify(r2).slice(0, 100));
      note += '; ' + s.status;
    }
    return done(s, 'Appointment ' + s.date + ' ' + (s.time || ''), id, 'leads/lead_view/' + lid, note);
  };
  E.K.lead_quote = async (s) => {
    const lid = await E.leadId(s.lead);
    // the form's JS fills company/currency/address from the lead; without currency the server refuses the save
    const lv = (await E.view('leads/lead_view/' + lid)).txt.replace(/\s+/g, ' ');
    const company = (s.lead.match(/\(([^)]*)\)\s*$/) || [])[1] || '';
    const addr = (lv.match(/Address (.*?) TRN/) || [])[1] || '';
    const rem = addr.trim().replace(/\s*United Arab Emirates.*$/, ''); const w = rem.split(' ');
    const half = (w.length % 2 === 0 && w.slice(0, w.length / 2).join(' ') === w.slice(w.length / 2).join(' ')) ? w.slice(0, w.length / 2).join(' ') : rem;
    const parts = [half, half];
    const res = await E.billForm(s, `leads/quotes_add/&cid=${lid}`, { lines: salesLines(s), set: { idate: s.date, edate: s.expiry || E.addDays(s.date, 30), company, currency: '6', currency_iso: 'AED', billing_city: parts[0] || '', billing_state: parts[1] || '', billing_country: 'United Arab Emirates', billing_street: `\r\n${parts[0] || ''}\r\n${parts[1] || ''} \r\nUnited Arab Emirates\r\n`, proposal_text_quill: '{"ops":[{"insert":"\\n"}]}' } });
    let note = '';
    if (s.status_after) { const st = s.status_after.toLowerCase().replace(/\s+/g, '_'); const r = await E.post(E.LEAD_QUOTE_MARK.replace('{st}', st), { iid: res.id, branch_id: 1 }); note = s.status_after + ' ' + JSON.stringify(r).slice(0, 40); }
    return fin(s, res, s.total, note);
  };
  E.LEAD_QUOTE_MARK = 'leads/mark_{st}/';         // body {iid, branch_id}; st = accepted|lost|on_hold|delivered|dead
  E.addDays = (dmy, n) => { const [d, m, y] = dmy.split('/').map(Number); const t = new Date(Date.UTC(y, m - 1, d + n)); return [t.getUTCDate(), t.getUTCMonth() + 1].map(x => String(x).padStart(2, '0')).join('/') + '/' + t.getUTCFullYear(); };
  E.K.lead_convert = async (s) => {
    const lid = await E.leadId(s.lead);
    const d = await E.doc('leads/quote_conversion_type/' + lid);
    const ct = d.querySelector('#quote_conversion_type, [name=quote_conversion_type]');
    const want = (s.quote_conversion || s.quote_conversion_type || 'Last Revised Quote').toLowerCase();   // options: child = Last Revised Quote, all = All quotations
    const o = ct && [...ct.options].find(o => o.text.trim().toLowerCase().startsWith(want.slice(0, 8))); const val = o ? o.value : 'child';
    const r = await E.post('leads/convert_to_customer/', { lid, conversion_type: val, branch_id: 1 });
    const id = String(typeof r === 'number' ? r : (r.raw || '')).trim(); if (!/^\d+$/.test(id)) throw new Error('convert: ' + JSON.stringify(r).slice(0, 200));   // response: new customer id
    // then complete the new customer: Vat Registered, made-up TRN, Place of Supply = lead's emirate, Net 30
    const cd = await E.doc('contacts/add/customer&id=' + id); const cp = E.params(cd, '#rform');
    const company = cp.get('company') || (s.lead.match(/\(([^)]*)\)\s*$/) || [])[1] || '';
    cp.set('tax_reg_type', 'Vat Registered'); cp.set('business_number', E.trn(company)); cp.set('emirate', cp.get('state') || 'Dubai');
    cp.set('payment_terms', E.opt(cd, 'payment_terms', s.payment_terms || 'Net 30')); cp.set('allow_duplicate', 'No'); if (!cp.has('branch_id')) cp.set('branch_id', '1');
    const r2 = await E.post('contacts/add-post/', cp); if (!r2 || !r2.success) throw new Error('customer update: ' + JSON.stringify(r2).slice(0, 150));
    const cnum = ((await E.view('contacts/view/' + id)).txt.match(/CUS-\d+/) || [''])[0];
    const c = E.ls('contacts', {}); c['Customer|' + company] = { id, text: company }; E.lsSet('contacts', c);
    return done(s, cnum || 'customer ' + id, id, 'contacts/view/' + id, `lead Won; customer ${company}, TRN ${cp.get('business_number')}, Place of Supply ${cp.get('emirate')}, Net 30`);
  };
  // lead_update: form only (no handler)

  E.projectId = async (name) => {
    const c = E.ls('projects', {}); if (c[name]) return c[name];
    throw new Error('project id unknown for "' + name + '": set EAL.lsSet("projects", {...name: id})');
  };

  // narrations in the batch name seed ids ("PDC received against invoice-0023"): show the app numbers instead
  E.fixSpec = (s) => {
    const c = JSON.parse(JSON.stringify(s)); const L = E.log();
    for (const k of ['narration', 'title', 'reference']) if (typeof c[k] === 'string') c[k] = c[k].replace(/\b([a-z_]+-\d{4})\b/g, (m) => (L[m] && L[m].num) || m);
    return c;
  };

  // ---------- runner ----------
  // EAL.run(batchArray, {only:[kinds], from:'seed_id', max:n, dry:false}) -> rows for entry-log.csv
  // Kinds without a handler (form-only) are listed as "skipped" and the run goes on (they never feed a later
  // conversion); o.stopOnSkip:true stops there instead. Any failure stops the run. A document whose convert_from
  // comes later in the batch (e.g. a bill listed before its receipt) runs that source first.
  E.clean = t => String(t).replace(/"/g, "'").replace(/=/g, ':').replace(/[&?]/g, ' ');
  E.run = async (batch, o) => {
    o = o || {}; const out = []; let started = !o.from; let n = 0; const t0 = Date.now(); let stop = false;
    const byId = {}; batch.forEach(s => { byId[s.id] = s; });
    const one = async (s, depth) => {
      if (stop || E.log()[s.id]) return;
      if (s.convert_from && !E.log()[s.convert_from] && byId[s.convert_from] && depth < 3) await one(byId[s.convert_from], depth + 1);
      if (stop || E.log()[s.id]) return;
      const f = E.K[s.kind];
      if (!f) { out.push(`${s.id},,skipped,"form only: ${s.kind}"`); if (o.stopOnSkip) stop = true; return; }
      if (o.max && n >= o.max) { stop = true; return; }
      try { const r = await f(E.fixSpec(s)); n++; out.push(`${s.id},${r.num},done,"${E.clean(r.note || '')}${r.note ? '; ' : ''}${r.path}"`); }
      catch (e) { out.push(`${s.id},,failed,"${E.clean(String(e.message || e).slice(0, 200))}"`); stop = true; }
    };
    for (const s of batch) {
      if (stop) break;
      if (!started) { if (s.id === o.from) started = true; else continue; }
      if (o.only && !o.only.includes(s.kind)) continue;
      if (o.ids && !o.ids.includes(s.id)) continue;
      await one(s, 0);
    }
    const secs = Math.round((Date.now() - t0) / 1000);
    E.lsSet('lastRun', { rows: out, secs });
    return { rows: out.join('\n'), n, secs, perDoc: n ? +(secs / n).toFixed(1) : 0 };
  };
}
localStorage.__sub = '(' + __EALinstall.toString() + ')()';
__EALinstall();
'EAL installed: ' + Object.keys(EAL.K).join(' ');
