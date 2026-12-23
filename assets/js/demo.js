/* ============================================================
   SIGNAL SYSTEM · demo workspace — FICTIONAL sample data
   Shown only to accounts with profiles.is_demo. It lives in that
   person's browser: the database gives demo accounts no access to
   real records. Dates are relative to today, so it never looks old.
   Phone numbers and emails are deliberately not real.
   ============================================================ */
window.SignalDemo = function () {
  const day = (n) => { const x = new Date(); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); };
  const at = (n, h) => { const x = new Date(); x.setDate(x.getDate() + n); if (h != null) x.setHours(h, 15, 0, 0); return x.toISOString(); };
  const who = "Sissy";
  const cid = (n) => "demo-client-" + n, pid = (n) => "demo-project-" + n;
  const row = (p) => (x, i) => ({ id: p + (i + 1), created_at: at(-60 + i), updated_at: at(-3), ...x });
  const items = (...l) => l.map(([description, qty, unit_price]) => ({ description, qty, unit_price, amount: qty * unit_price }));
  const doc = (l, extra) => { const subtotal = l.reduce((a, i) => a + i.amount, 0); return { items: l, subtotal, tax: 0, discount: 0, total: subtotal, currency: "USD", ...extra }; };

  const clients = [
    ["Kopi Lereng", "Bima Prasetya", "F&B", "Active Client", "https://kopilereng.example", "Jl. Contoh No. 1, Bandung", 14200],
    ["Atelier Ranu", "Dewi Anjani", "Fashion", "Active Client", "https://atelierranu.example", "Jl. Contoh No. 2, Yogyakarta", 9800],
    ["Klinik Sehati", "dr. Arum", "Healthcare", "Active Client", null, "Jl. Contoh No. 3, Semarang", 7600],
    ["Rumah Teduh Homestay", "Galih", "Hospitality", "Active Client", "https://rumahteduh.example", "Jl. Contoh No. 4, Malang", 5200],
    ["Warung Bu Tari", "Tari", "F&B", "Prospect", null, "Jl. Contoh No. 5, Solo", 0],
    ["Studio Lentur Pilates", "Nadia", "Wellness", "Prospect", null, "Jl. Contoh No. 6, Yogyakarta", 0],
    ["Toko Kayu Jati Jaya", "Hendra", "Furniture", "Lead", null, "Jl. Contoh No. 7, Jepara", 0],
    ["Bengkel Maju Motor", null, "Automotive", "Lead", null, "Jl. Contoh No. 8, Tegal", 0],
    ["Sanggar Batik Nila", "Ratri", "Retail", "Lead", null, "Jl. Contoh No. 9, Pekalongan", 0],
    ["Lapangan Smash Arena", "Yoga", "Sports", "Past Client", "https://smasharena.example", "Jl. Contoh No. 10, Bandung", 3100],
  ].map(([company_name, contact_person, industry, status, website, address, lifetime_value], i) => row("demo-client-")({
    company_name, contact_person, industry, status, website, address, lifetime_value, account_manager: who, source: ["Referral", "Instagram", "Google Maps", "Website form"][i % 4],
    email: "halo" + (i + 1) + "@contoh.example", phone: "0800-0000-00" + String(i + 10), tags: ["demo"], notes: "Data contoh (fiktif) untuk demo.",
  }, i));

  const leads = [
    ["Toko Kayu Jati Jaya", "Hendra", "E-commerce Platform", 6500, "New Lead", 15, 7, 1],
    ["Bengkel Maju Motor", "Pak Darto", "Website", 2200, "New Lead", 15, 8, 2],
    ["Sanggar Batik Nila", "Ratri", "E-commerce Platform", 4800, "Qualified", 30, 9, 0],
    ["Studio Lentur Pilates", "Nadia", "Website", 3400, "Contacted", 40, 6, 1],
    ["Warung Bu Tari", "Tari", "Point of Sale", 5200, "Discovery", 50, 5, -1],
    ["Klinik Sehati", "dr. Arum", "Custom Systems", 8900, "Solutioning", 60, 3, 3],
    ["Atelier Ranu", "Dewi Anjani", "Social Media Campaign", 4200, "Proposal", 70, 2, 2],
    ["Kopi Lereng", "Bima Prasetya", "ERP Integration", 12500, "Negotiation", 85, 1, 1],
    ["Rumah Teduh Homestay", "Galih", "Website", 5200, "Won", 100, 4, null],
    ["Lapangan Smash Arena", "Yoga", "Digital Marketing", 1800, "Lost", 0, 10, null],
  ].map(([company, contact_person, service_interest, deal_value, stage, probability, c, f], i) => row("demo-lead-")({
    company, contact_person, service_interest, deal_value, stage, probability, client_id: cid(c), converted_client_id: stage === "Won" ? cid(c) : null, services: [],
    email: "halo" + c + "@contoh.example", phone: "0800-0000-00" + (c + 9), source: "Referral", assigned_to: who, next_follow_up: f == null ? null : day(f), last_contact: day(-2 - i),
    stage_reason: stage === "Lost" ? "Memilih vendor lain" : null, notes: "Lead contoh untuk demo.",
  }, i));

  const projects = [
    [1, "pos", "POS & Inventory 3 Outlet", "Active", 8400, 5200, -40, 18, "Kasir, stok bahan baku, dan laporan harian untuk tiga outlet."],
    [2, "ecommerce", "Toko Online Koleksi Baru", "Active", 6200, 3900, -28, 25, "Storefront, katalog, checkout, dan integrasi pengiriman."],
    [3, "website", "Website & Booking Klinik", "Active", 4600, 2800, -20, 9, "Profil klinik, jadwal dokter, dan booking online."],
    [1, "social", "Social Media Retainer", "Active", 5800, 3000, -60, 60, "Konten bulanan Instagram dan TikTok."],
    [4, "website", "Website Homestay", "Completed", 5200, 2900, -95, -12, "Website, galeri kamar, dan reservasi."],
    [2, "marketing", "Campaign Lebaran", "Planning", 3600, 2100, 6, 70, "Perencanaan campaign musiman."],
  ].map(([c, service_key, name, status, contract_value, estimated_cost, s, e, description], i) => row("demo-project-")({
    client_id: cid(c), service_key, name, status, contract_value, budget: Math.round(contract_value * .7), estimated_cost, start_date: day(s), deadline: day(e), description, owner: who, health: "Healthy", health_override: null, progress_override: null,
  }, i));

  const milestones = [];
  projects.forEach((p, i) => ["Discovery & scope", "Design", "Build", "Launch"].forEach((name, k) => milestones.push({
    id: "demo-ms-" + i + k, project_id: p.id, name, sort_order: k, deadline: day(-20 + i * 2 + k * 14), created_at: at(-50),
    status: p.status === "Completed" ? "Done" : p.status === "Planning" ? "To Do" : k === 0 ? "Done" : k === 1 ? (i % 2 ? "Done" : "Review") : k === 2 ? "In Progress" : "To Do",
  })));

  const tasks = [
    [1, 0, "Mapping menu dan resep", "Done", "High", -18], [1, 1, "UI layar kasir", "Done", "High", -6], [1, 2, "Sinkron stok antar outlet", "In Progress", "Urgent", 3],
    [1, 2, "Laporan penjualan harian", "To Do", "Medium", 8], [1, 3, "Training kasir", "To Do", "Medium", 16],
    [2, 0, "Struktur katalog", "Done", "Medium", -15], [2, 1, "Desain halaman produk", "Done", "High", -5], [2, 2, "Integrasi pembayaran", "In Progress", "High", 5], [2, 2, "Ongkir otomatis", "Blocked", "High", 2],
    [3, 0, "Konten profil dokter", "Done", "Low", -9], [3, 1, "Desain halaman booking", "Review", "High", 1], [3, 2, "Form booking + notifikasi", "In Progress", "High", 6], [3, 2, "Foto klinik dari client", "To Do", "Medium", -1],
    [4, 2, "Kalender konten bulan depan", "In Progress", "Medium", 4], [4, 2, "Edit 4 reels", "Review", "Medium", 2],
    [5, 3, "Serah terima akses website", "Done", "High", -12], [6, 0, "Riset ide campaign", "To Do", "Low", 12],
  ].map(([p, m, title, status, priority, due], i) => row("demo-task-")({
    project_id: pid(p), milestone_id: "demo-ms-" + (p - 1) + m, title, status, priority, assignee: who, start_date: day(due - 7), due_date: day(due), description: "Tugas contoh.",
    est_hours: 4 + (i % 5) * 2, actual_hours: status === "Done" ? 5 + (i % 4) * 2 : status === "To Do" ? 0 : 3, tags: ["demo"], sort_order: i,
  }, i));
  const subtasks = ["Cek data stok lama", "Buat aturan transfer stok", "Uji di 2 outlet"].map((title, i) => ({ id: "demo-sub-" + i, task_id: "demo-task-3", title, is_done: i === 0, sort_order: i, created_at: at(-5) }));
  const comments = [["demo-task-3", "Outlet 1 dan 2 sudah sinkron, tinggal outlet 3."], ["demo-task-9", "Menunggu API key kurir dari client."], ["demo-task-11", "Tolong review versi mobile-nya."]]
    .map(([task_id, body], i) => ({ id: "demo-com-" + i, task_id, author_name: who, body, created_at: at(-i) }));

  const campaigns = [
    [1, "Kopi Pagi Challenge", "Awareness", ["Instagram", "TikTok"], 1500, 940, -14, 16, "Active", "18–30, Bandung", "Reach 120k · 9% engagement"],
    [2, "Koleksi Ranu Drop 03", "Sales", ["Instagram", "Website"], 2200, 610, -5, 25, "Active", "Perempuan 24–38", "ROAS 3.8 · 210 order"],
    [6, "Kelas Pilates Pertama", "Leads", ["Instagram"], 800, 0, 7, 37, "Planning", "Perempuan 25–40", "80 pendaftar"],
    [4, "Liburan di Malang", "Bookings", ["Facebook", "Instagram"], 1100, 1080, -75, -45, "Completed", "Keluarga muda", "46 booking"],
  ].map(([c, name, objective, platforms, budget, spend, s, e, status, audience, kpi], i) => row("demo-camp-")({ client_id: cid(c), name, objective, platforms, budget, spend, start_date: day(s), end_date: day(e), status, audience, kpi, results: {} }, i));

  const content = [
    [1, 1, "Behind the bar: seduh pertama", "Instagram", "Reel", "Published", -4], [1, 1, "3 menu favorit barista", "Instagram", "Carousel", "Scheduled", 1], [1, 1, "Challenge: foto kopi pagimu", "TikTok", "Video", "Approved", 3],
    [2, 2, "Teaser Drop 03", "Instagram", "Reel", "Published", -2], [2, 2, "Detail bahan dan jahitan", "Instagram", "Carousel", "Client Review", 2], [2, 2, "Lookbook Drop 03", "Website", "Article", "Production", 5],
    [3, 6, "Pilates untuk pemula", "Instagram", "Carousel", "Brief", 8], [3, 6, "Tur studio", "Instagram", "Story", "Idea", 11], [1, 1, "Kenalan dengan petani kopi", "YouTube", "Video", "Internal Review", 6],
  ].map(([k, c, title, platform, content_type, status, n], i) => row("demo-content-")({ campaign_id: "demo-camp-" + k, client_id: cid(c), title, platform, content_type, status, publish_date: day(n), deadline: day(n - 2), pillar: "Story", assignee: who, caption: "Contoh caption untuk demo.", cta: "Kunjungi kami" }, i));

  const marketingEvents = [[1, 1, "Kopi Pagi Challenge", "campaign", "Instagram", -14, 16, "Active"], [2, 2, "Drop 03 launch", "launch", "Website", 4, 4, "Planned"], [3, 6, "Open class", "event", "Offline", 12, 12, "Planned"], [1, 1, "Kolaborasi kreator", "content", "TikTok", 7, 9, "Planned"]]
    .map(([k, c, title, kind, channel, s, e, status], i) => row("demo-mkt-")({ campaign_id: "demo-camp-" + k, client_id: cid(c), title, kind, channel, start_date: day(s), end_date: day(e), status, owner: who, notes: "" }, i));

  const accounts = [["Rekening Operasional (contoh)", "Bank", 18450], ["PayPal (contoh)", "PayPal", 3920], ["Kas Kecil (contoh)", "Cash", 420]]
    .map(([name, type, balance], i) => row("demo-acc-")({ name, type, balance, currency: "USD", account_no: "000-000-" + i, holder: "Demo", is_active: true }, i));
  const suppliers = [["Cloud Host Contoh", "Rizal"], ["Studio Foto Contoh", "Maya"], ["Percetakan Contoh", "Anton"]]
    .map(([name, contact_person], i) => row("demo-sup-")({ name, contact_person, email: "vendor" + i + "@contoh.example", phone: "0800-0000-009" + i, address: "Jl. Contoh", notes: "" }, i));

  const invoices = [
    ["INV-1", 4, 5, items(["Website homestay", 1, 5200]), "Paid", 5200, -90, -76], ["INV-2", 1, 1, items(["POS – down payment 50%", 1, 4200]), "Paid", 4200, -38, -24],
    ["INV-3", 2, 2, items(["Toko online – down payment 50%", 1, 3100]), "Partially Paid", 1500, -25, 5], ["INV-4", 3, 3, items(["Website klinik – down payment 50%", 1, 2300]), "Overdue", 0, -22, -4],
    ["INV-5", 1, 4, items(["Retainer sosial media", 1, 1450]), "Sent", 0, -6, 8], ["INV-6", 2, 6, items(["Strategi campaign", 1, 900], ["Produksi konten", 3, 300]), "Draft", 0, 0, 14],
  ].map(([number, c, p, l, status, amount_paid, s, e], i) => row("demo-inv-")(doc(l, { number, client_id: cid(c), project_id: pid(p), status, amount_paid, issue_date: day(s), due_date: day(e), notes: "" }), i));
  const salesOrders = [["SO-1", 1, 1, items(["POS & inventory", 1, 8400]), "Invoiced", "demo-inv-2", -39], ["SO-2", 2, 2, items(["Toko online", 1, 6200]), "Invoiced", "demo-inv-3", -26], ["SO-3", 1, 4, items(["Retainer 4 bulan", 4, 1450]), "Confirmed", null, -8], ["SO-4", 6, null, items(["Website studio", 1, 3400]), "Draft", null, -1]]
    .map(([number, c, p, l, status, invoice_id, s], i) => row("demo-so-")(doc(l, { number, client_id: cid(c), project_id: p ? pid(p) : null, status, invoice_id, issue_date: day(s), due_date: day(s + 21), notes: "" }), i));
  const purchaseOrders = [["PO-1", 1, 1, items(["Server tahunan", 1, 480]), "Billed", "demo-bill-1", -30], ["PO-2", 2, 2, items(["Foto produk", 40, 9]), "Confirmed", null, -5], ["PO-3", 3, 4, items(["Cetak materi promo", 200, 1]), "Draft", null, -1]]
    .map(([number, sup, p, l, status, bill_id, s], i) => row("demo-po-")(doc(l, { number, supplier_id: "demo-sup-" + sup, project_id: pid(p), status, bill_id, issue_date: day(s), due_date: day(s + 14), notes: "" }), i));
  const bills = [["BILL-1", 1, 1, "demo-po-1", items(["Server tahunan", 1, 480]), "Paid", 480, -28, -14], ["BILL-2", 2, 3, null, items(["Foto klinik", 1, 350]), "Unpaid", 0, -7, 7]]
    .map(([number, sup, p, purchase_order_id, l, status, amount_paid, s, e], i) => row("demo-bill-")(doc(l, { number, supplier_id: "demo-sup-" + sup, project_id: pid(p), purchase_order_id, status, amount_paid, issue_date: day(s), due_date: day(e), notes: "" }), i));

  const transactions = [
    ["Income", 5200, -80, 4, 5, "demo-inv-1", "INV-1"], ["Income", 4200, -30, 1, 1, "demo-inv-2", "INV-2"], ["Income", 1500, -10, 2, 2, "demo-inv-3", "INV-3"], ["Income", 1450, -3, 1, 4, null, "Retainer"], ["Income", 1450, 0, 1, 4, null, "Retainer"],
    ["Income", 3100, -140, 10, null, null, "Project lama"], ["Income", 2600, -110, 2, null, null, "Konsultasi"], ["Income", 1900, -50, 3, 3, null, "Discovery"], ["Income", 1450, -17, 1, 4, null, "Retainer"],
    ["Expense", 480, -15, null, 1, null, "BILL-1"], ["Expense", 900, -105, null, null, null, "Freelancer"], ["Expense", 1200, -75, null, 5, null, "Freelancer"], ["Expense", 850, -45, null, 1, null, "Freelancer"], ["Expense", 620, -2, null, 2, null, "Freelancer"],
  ].map(([type, amount, n, c, p, invoice_id, reference], i) => row("demo-tx-")({ type, amount, date: day(n), category: type === "Income" ? "Client Payment" : "Freelance", currency: "USD", client_id: c ? cid(c) : null, project_id: p ? pid(p) : null, invoice_id, account_id: "demo-acc-1", payment_method: "Bank Transfer", status: "Completed", reference, notes: "" }, i));
  const expenses = [["Software", 120, -4, "Tools desain", null], ["Marketing", 300, -9, "Iklan", null], ["Transport", 45, -6, "Kunjungan client", 3], ["Equipment", 260, -22, "Tablet uji POS", 1], ["Operations", 180, -33, "Internet dan listrik", null]]
    .map(([category, amount, n, vendor, p], i) => row("demo-exp-")({ category, amount, date: day(n), vendor, project_id: p ? pid(p) : null, status: "Approved", notes: "" }, i));
  const plans = [{ id: "demo-plan-1", month: day(0).slice(0, 8) + "01", revenue_target: 9000, expense_budget: 3200, marketing_budget: 900, ops_budget: 1100, profit_target: 5800 }];

  const files = [["Brief POS Kopi Lereng.pdf", "pdf", 284000, 1], ["Wireframe booking.png", "png", 912000, 3], ["Katalog Drop 03.xlsx", "xlsx", 148000, 2]]
    .map(([name, mime_type, size_bytes, p], i) => row("demo-file-")({ name, mime_type, size_bytes, owner_name: who, linked_kind: "project", linked_id: pid(p) }, i));
  const notes = [["project", pid(1), "Client minta laporan bisa dibuka dari HP."], ["client", cid(1), "Lebih suka dihubungi pagi hari."], ["project", pid(3), "Foto klinik menyusul minggu ini."]]
    .map(([linked_kind, linked_id, body], i) => row("demo-note-")({ linked_kind, linked_id, author_name: who, body }, i));

  const msg = (n) => `Halo Bapak/Ibu dari ${n},\n\nSaya melihat potensi yang besar dari ${n}, dan kami ingin membantu dalam pengembangan websitenya.\n\nApakah berkenan kami buatkan demonya, Pak/Bu?`;
  const approvals = [
    ["outreach", 1, 7, "WhatsApp to Toko Kayu Jati Jaya", "pending", 0, "Toko Kayu Jati Jaya"], ["outreach", 3, 9, "WhatsApp to Sanggar Batik Nila", "pending", -1, "Sanggar Batik Nila"],
    ["outreach", 4, 6, "WhatsApp to Studio Lentur Pilates", "approved", -6, "Studio Lentur Pilates"], ["outreach", 5, 5, "WhatsApp to Warung Bu Tari", "approved", -1, "Warung Bu Tari"], ["outreach", 2, 8, "WhatsApp to Bengkel Maju Motor", "revision_requested", -3, "Bengkel Maju Motor"],
  ].map(([category, l, c, title, status, n, name], i) => ({
    id: "demo-ap-" + (i + 1), category, lead_id: "demo-lead-" + l, client_id: cid(c), title, status, proposed_action: "Send whatsapp", context: "Data contoh", payload: { channel: "whatsapp", recipient: "62800000000" + (c + 9), subject: "", body: msg(name) },
    payload_hash: "demo" + i + "a7c1e94b20f3", requested_at: at(n), due_at: at(n + 1), decided_at: status === "pending" ? null : at(n), decision_note: status === "revision_requested" ? "Sebutkan layanan yang paling relevan." : null,
  }));
  const outbox = [[3, "sent", -5], [4, "ready", 0]].map(([a, status, n], i) => { const p = approvals[a - 1]; return { id: "demo-ob-" + i, approval_id: p.id, lead_id: p.lead_id, client_id: p.client_id, ...p.payload, status, created_at: at(n), sent_at: status === "sent" ? at(n) : null, provider_ref: status === "sent" ? "sent by hand" : null }; });
  const leadActivities = [["demo-lead-4", "outbound", msg("Studio Lentur Pilates"), -5], ["demo-lead-4", "inbound", "Boleh kak, kami tertarik lihat demonya.", -4], ["demo-lead-5", "inbound", "Bisa untuk 2 kasir sekaligus?", -7], ["demo-lead-8", "inbound", "Kami setuju scope-nya, boleh dibahas termin pembayarannya?", -1]]
    .map(([lead_id, direction, body, n], i) => ({ id: "demo-la-" + i, lead_id, kind: "whatsapp", channel: "whatsapp", direction, body, occurred_at: at(n), created_at: at(n) }));
  const policies = [["outreach", "Prospect outreach", "medium", "manager"], ["external-comms", "External communications", "medium", "manager"]].map(([category, name, risk, delegate_role]) => ({ category, name, risk, delegate_role, external: true }));

  const activities = [["moved lead", "lead", "Kopi Lereng → Negotiation", 0], ["created invoice", "invoices", "INV-6", 0], ["received payment", "invoice", "INV-3 · Bank Transfer", -1], ["updated task", "tasks", "Sinkron stok antar outlet", -1], ["created campaign", "campaigns", "Kelas Pilates Pertama", -2], ["created client", "clients", "Sanggar Batik Nila", -3]]
    .map(([action, entity_kind, entity_label, n], i) => ({ id: "demo-act-" + i, actor_name: who, action, entity_kind, entity_label, created_at: at(n, 9 + i) }));
  const notifications = [["Approval needed: Prospect outreach", "Toko Kayu Jati Jaya", "#/approvals"], ["Invoice overdue", "INV-4 · Klinik Sehati", "#/invoices"], ["Payment received", "INV-3 · Atelier Ranu", "#/accounts"]]
    .map(([title, body, link], i) => ({ id: "demo-notif-" + i, title, body, kind: "info", link, is_read: i === 2, created_at: at(-i) }));

  const seed = window.SignalSeed;
  return JSON.parse(JSON.stringify({ clients, leads, projects, milestones, tasks, subtasks, comments, campaigns, content, marketingEvents, invoices, salesOrders, accounts, suppliers, purchaseOrders, bills, transactions, expenses, services: seed.services, templates: seed.templates, files, activities, notifications, notes, plans, approvals, outbox, leadActivities, policies }));
};
