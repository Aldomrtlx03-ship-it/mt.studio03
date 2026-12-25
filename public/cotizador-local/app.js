(() => {
  "use strict";

  const STORAGE_KEY = "cotizador-local-phone-v1";
  const CURRENCY_LOCALES = {
    MXN: "es-MX", USD: "en-US", EUR: "es-ES", COP: "es-CO",
    ARS: "es-AR", CLP: "es-CL", PEN: "es-PE", GTQ: "es-GT",
    DOP: "es-DO", UYU: "es-UY",
  };
  const STATUSES = ["borrador", "enviada", "aceptada", "rechazada"];
  const STATUS_LABELS = {
    borrador: "Borrador", enviada: "Enviada", aceptada: "Aceptada", rechazada: "Rechazada",
  };
  const DEFAULTS = {
    settings: {
      businessName: "Mi negocio", ownerName: "", phone: "", email: "", address: "",
      currency: "MXN", locale: "es-MX", taxRate: 16, taxLabel: "IVA",
      applyTaxDefault: true, quotePrefix: "COT", validityDays: 15, terms: "",
    },
    products: [], clients: [], quotes: [],
  };

  const app = document.getElementById("app");
  const modalRoot = document.getElementById("modal-root");
  const toastRoot = document.getElementById("toast-root");
  const printRoot = document.createElement("div");
  printRoot.id = "print-document";
  printRoot.className = "hidden";
  document.body.appendChild(printRoot);

  let data = loadData();
  let page = "home";
  let catalogSearch = "";
  let catalogFilter = "all";
  let quoteSearch = "";
  let quoteFilter = "all";
  let draft = null;
  let editingQuoteId = null;
  let selectedQuoteId = null;
  let toastTimer = null;

  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULTS);
      const parsed = JSON.parse(raw);
      return {
        settings: { ...DEFAULTS.settings, ...(parsed.settings || {}) },
        products: Array.isArray(parsed.products) ? parsed.products : [],
        clients: Array.isArray(parsed.clients) ? parsed.clients : [],
        quotes: Array.isArray(parsed.quotes) ? parsed.quotes.map((q, index) => ({ ...q, number: q.number || index + 1 })) : [],
      };
    } catch (err) {
      console.warn("No fue posible leer los datos locales", err);
      return structuredClone(DEFAULTS);
    }
  }

  function persist(showMessage = false) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      if (showMessage) toast("Guardado en este teléfono");
      return true;
    } catch (err) {
      console.error("No se pudieron guardar los datos", err);
      toast("No hay espacio para guardar. Exporta un respaldo.", true);
      return false;
    }
  }

  function uid(prefix = "id") {
    const random = globalThis.crypto?.randomUUID?.() || Math.random().toString(36).slice(2);
    return `${prefix}-${Date.now().toString(36)}-${random}`;
  }
  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    })[char]);
  }
  function num(value, fallback = 0) {
    const n = Number(String(value ?? "").replace(/,/g, ""));
    return Number.isFinite(n) ? n : fallback;
  }
  function round2(value) {
    return Math.round((num(value) + Number.EPSILON) * 100) / 100;
  }
  function money(value) {
    try {
      return new Intl.NumberFormat(data.settings.locale || "es-MX", {
        style: "currency", currency: data.settings.currency || "MXN",
        minimumFractionDigits: 2, maximumFractionDigits: 2,
      }).format(num(value));
    } catch {
      return `$${num(value).toFixed(2)}`;
    }
  }
  function numberText(value) {
    try {
      return new Intl.NumberFormat(data.settings.locale || "es-MX", { maximumFractionDigits: 2 }).format(num(value));
    } catch {
      return String(value);
    }
  }
  function fmtDate(value, options) {
    if (!value) return "—";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "—";
    try {
      return new Intl.DateTimeFormat(data.settings.locale || "es-MX", options || {
        day: "numeric", month: "short", year: "numeric",
      }).format(date);
    } catch {
      return date.toLocaleDateString();
    }
  }
  function dateInput(date) {
    const d = date instanceof Date ? date : new Date(date);
    if (Number.isNaN(d.getTime())) return "";
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  function plusDays(days) {
    const d = new Date();
    d.setDate(d.getDate() + Math.max(0, num(days, 15)));
    return dateInput(d);
  }
  function initials(name) {
    return String(name || "?").trim().split(/\s+/).slice(0, 2).map((p) => p[0] || "").join("").toUpperCase();
  }
  function folio(id) {
    const quote = data.quotes.find((q) => q.id === id);
    const sequence = quote?.number || data.quotes.findIndex((q) => q.id === id) + 1;
    return `${data.settings.quotePrefix || "COT"}-${String(sequence).padStart(4, "0")}`;
  }
  function computeTotals(items, discountType, discountValue, applyTax, taxRate) {
    const subtotal = round2(items.reduce((sum, item) => sum + num(item.unitPrice) * num(item.quantity), 0));
    const discount = discountType === "amount"
      ? Math.min(Math.max(round2(discountValue), 0), subtotal)
      : round2(subtotal * Math.min(Math.max(num(discountValue), 0), 100) / 100);
    const base = round2(subtotal - discount);
    const tax = applyTax ? round2(base * Math.max(0, num(taxRate)) / 100) : 0;
    return { subtotal, discountAmount: discount, taxAmount: tax, total: round2(base + tax) };
  }
  function toast(message, error = false) {
    toastRoot.innerHTML = `<div class="toast${error ? " error" : ""}">${esc(message)}</div>`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastRoot.innerHTML = ""; }, 2600);
  }
  function actionButton(action, text, cls = "button", extra = "") {
    return `<button type="button" class="${cls}" data-action="${esc(action)}" ${extra}>${text}</button>`;
  }
  function currentTitle() {
    return ({
      home: data.settings.businessName || "Mi negocio", catalog: "Mi catálogo", clients: "Mis clientes",
      quotes: "Cotizaciones", more: "Más opciones", settings: "Mi negocio", install: "Instalar en el iPhone",
      builder: editingQuoteId ? `Editar ${folio(editingQuoteId)}` : "Nueva cotización",
      detail: selectedQuoteId ? folio(selectedQuoteId) : "Cotización",
    })[page] || data.settings.businessName;
  }
  function renderHeader() {
    const fullPage = ["builder", "detail", "install"].includes(page);
    if (fullPage) {
      const back = page === "builder" ? (editingQuoteId ? `detail` : "home") : page === "detail" ? "quotes" : "more";
      const backLabel = page === "builder" && !editingQuoteId ? "Cancelar" : "‹";
      return `<header class="topbar"><div class="topbar-row">
        <button class="back-button" data-action="go" data-page="${back}" aria-label="Regresar">${backLabel}</button>
        <div class="brand-copy"><p class="eyebrow">Cotizador local</p><h1>${esc(currentTitle())}</h1></div>
        ${page === "detail" ? `<button class="icon-button" data-action="go" data-page="more" aria-label="Opciones">⋯</button>` : ""}
      </div></header>`;
    }
    return `<header class="topbar"><div class="topbar-row">
      <img class="brand-mark" src="./icons/icon-192.png" alt=""><div class="brand-copy"><p class="eyebrow">Cotizador · solo en este dispositivo</p><h1>${esc(currentTitle())}</h1></div>
      <button class="icon-button" data-action="go" data-page="more" aria-label="Más opciones">☰</button>
    </div></header>`;
  }
  function renderNav() {
    if (["builder", "detail", "install"].includes(page)) return "";
    const tabs = [
      ["home", "⌂", "Inicio"], ["catalog", "▦", "Catálogo"], ["newquote", "+", "Cotizar"],
      ["quotes", "▤", "Historial"], ["more", "•••", "Más"],
    ];
    return `<nav class="bottom-nav" aria-label="Navegación"><div class="nav-grid">${tabs.map(([key, icon, label]) => {
      const active = key === page || (key === "more" && ["clients", "settings"].includes(page));
      return `<button class="nav-item${active ? " active" : ""}${key === "newquote" ? " primary" : ""}" data-action="${key === "newquote" ? "new-quote" : "go"}" ${key === "newquote" ? "" : `data-page="${key}"`}>
        <span class="nav-icon">${icon}</span><span>${label}</span></button>`;
    }).join("")}</div></nav>`;
  }
  function render() {
    document.title = `${currentTitle()} · Cotizador`;
    app.innerHTML = `<div class="app-shell">${renderHeader()}<main class="screen">${renderScreen()}</main>${renderNav()}</div>`;
    if (page === "detail") {
      const quote = data.quotes.find((q) => q.id === selectedQuoteId);
      printRoot.innerHTML = quote ? renderQuoteDocument(quote) : "";
      printRoot.classList.toggle("hidden", !quote);
    } else {
      printRoot.innerHTML = "";
      printRoot.classList.add("hidden");
    }
  }
  function renderScreen() {
    switch (page) {
      case "home": return renderHome();
      case "catalog": return renderCatalog();
      case "clients": return renderClients();
      case "quotes": return renderQuotes();
      case "more": return renderMore();
      case "settings": return renderSettings();
      case "install": return renderInstallGuide();
      case "builder": return renderBuilder();
      case "detail": return renderDetail();
      default: return renderHome();
    }
  }

  function renderHome() {
    const now = new Date();
    const monthQuotes = data.quotes.filter((q) => {
      const d = new Date(q.createdAt);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    });
    const monthTotal = monthQuotes.reduce((s, q) => s + num(q.total), 0);
    const accepted = data.quotes.filter((q) => q.status === "aceptada");
    const pending = data.quotes.filter((q) => ["borrador", "enviada"].includes(q.status)).length;
    const recent = [...data.quotes].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 4);
    const bannerHidden = localStorage.getItem("cotizador-local-install-dismissed") === "1" || isStandalone();
    return `${!bannerHidden ? `<div class="banner"><button class="banner-close" data-action="dismiss-install" aria-label="Cerrar">×</button><strong>Instala en la pantalla de inicio</strong>En Safari toca Compartir y luego “Agregar a pantalla de inicio”. <button data-action="go" data-page="install">Ver los pasos →</button></div>` : ""}
      <button class="hero" data-action="new-quote"><span class="hero-icon">▤</span><span class="hero-copy"><strong>Nueva cotización</strong><span>Elige productos y calcula el total al instante</span></span><span class="hero-arrow">›</span></button>
      <section class="metrics" aria-label="Resumen">
        <div class="metric"><span class="metric-label">↗ Este mes</span><strong class="metric-value">${money(monthTotal)}</strong><small class="metric-note">${monthQuotes.length} cotización${monthQuotes.length === 1 ? "" : "es"}</small></div>
        <div class="metric"><span class="metric-label">✓ Aceptadas</span><strong class="metric-value">${money(accepted.reduce((s, q) => s + num(q.total), 0))}</strong><small class="metric-note">${accepted.length} en total</small></div>
        <div class="metric"><span class="metric-label">◷ Pendientes</span><strong class="metric-value">${pending}</strong><small class="metric-note">borradores y enviadas</small></div>
        <div class="metric"><span class="metric-label">▦ Catálogo</span><strong class="metric-value">${data.products.filter((p) => p.active !== false).length}</strong><small class="metric-note">${data.clients.length} cliente${data.clients.length === 1 ? "" : "s"}</small></div>
      </section>
      <div class="quick-grid"><button class="quick-card" data-action="open-product"><span class="quick-icon">＋</span>Agregar producto</button><button class="quick-card" data-action="open-client"><span class="quick-icon">♙</span>Agregar cliente</button></div>
      <div class="section-heading"><h2>Cotizaciones recientes</h2><button class="button soft small" data-action="go" data-page="quotes">Ver todas</button></div>
      ${recent.length ? `<div class="list">${recent.map(renderQuoteRow).join("")}</div>` : emptyState("▤", "Aún no tienes cotizaciones", "Crea la primera y guárdala en este teléfono.", `<button class="button small" data-action="new-quote">Crear cotización</button>`)}
      <div class="data-note">🔒 Tus datos se guardan en este navegador. No se envían a una base de datos. Exporta un respaldo desde “Más opciones”.</div>`;
  }

  function renderQuoteRow(q) {
    const name = q.clientName || "Público general";
    const status = STATUSES.includes(q.status) ? q.status : "borrador";
    return `<button class="quote-row" data-action="open-quote" data-id="${esc(q.id)}"><span class="quote-main"><span class="quote-top"><span class="folio">${esc(folio(q.id))}</span><span class="badge ${status}">${STATUS_LABELS[status]}</span></span><span class="quote-name">${esc(name)}${q.clientCompany ? ` · ${esc(q.clientCompany)}` : ""}</span><span class="quote-date">${fmtDate(q.createdAt)}${q.validUntil ? ` · vence ${fmtDate(q.validUntil)}` : ""}</span></span><span class="quote-amount">${money(q.total)}<br><small class="muted">›</small></span></button>`;
  }

  function productCategories() {
    return [...new Set(data.products.map((p) => (p.category || "").trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  }
  function renderCatalog() {
    const term = catalogSearch.toLowerCase().trim();
    const categories = productCategories();
    const filtered = data.products.filter((p) => {
      if (catalogFilter === "inactive" ? p.active !== false : p.active === false) return false;
      if (catalogFilter !== "all" && catalogFilter !== "inactive" && p.category !== catalogFilter) return false;
      return !term || [p.name, p.sku, p.category, p.description].filter(Boolean).some((v) => String(v).toLowerCase().includes(term));
    }).sort((a, b) => a.name.localeCompare(b.name));
    const activeCount = data.products.filter((p) => p.active !== false).length;
    return `<div class="screen-head"><div><h2>Catálogo</h2><p class="sub">${activeCount} producto${activeCount === 1 ? "" : "s"} activo${activeCount === 1 ? "" : "s"}</p></div><button class="icon-button" data-action="open-product" aria-label="Agregar producto">＋</button></div>
      <div class="search-wrap"><input id="catalog-search" class="search" type="search" placeholder="Buscar producto, SKU o categoría" value="${esc(catalogSearch)}" autocomplete="off"></div>
      <div class="chips"><button class="chip${catalogFilter === "all" ? " active" : ""}" data-action="catalog-filter" data-filter="all">Todos</button>${categories.map((c) => `<button class="chip${catalogFilter === c ? " active" : ""}" data-action="catalog-filter" data-filter="${esc(c)}">${esc(c)}</button>`).join("")}${data.products.some((p) => p.active === false) ? `<button class="chip${catalogFilter === "inactive" ? " active" : ""}" data-action="catalog-filter" data-filter="inactive">Inactivos</button>` : ""}</div>
      ${filtered.length ? `<div class="list">${filtered.map((p) => `<button class="list-row" data-action="edit-product" data-id="${esc(p.id)}"><span class="thumb">${esc(initials(p.name))}</span><span class="row-main"><span class="row-title">${esc(p.name)}</span><span class="row-sub">${esc([p.sku, p.category].filter(Boolean).join(" · ") || "Sin categoría")}${p.active === false ? " · Inactivo" : ""}</span></span><span class="row-value">${money(p.price)}<br><small class="muted">/ ${esc(p.unit || "pza")}</small></span></button>`).join("")}</div>` : emptyState("▦", data.products.length ? "Sin resultados" : "Tu catálogo está vacío", data.products.length ? "Prueba con otra búsqueda." : "Agrega tus productos y servicios para cotizar más rápido.", `<button class="button small" data-action="open-product">＋ Agregar producto</button>`)}
      <button class="button full" style="margin-top:14px" data-action="open-product">＋ Agregar producto o servicio</button>`;
  }

  function renderClients() {
    const term = (document.getElementById("client-search")?.value || "").toLowerCase().trim();
    const filtered = data.clients.filter((c) => !term || [c.name, c.company, c.phone, c.email].filter(Boolean).some((v) => String(v).toLowerCase().includes(term))).sort((a, b) => a.name.localeCompare(b.name));
    return `<div class="screen-head"><button class="back" data-action="go" data-page="more" aria-label="Atrás">‹</button><div style="flex:1"><h2>Mis clientes</h2><p class="sub">${data.clients.length} guardado${data.clients.length === 1 ? "" : "s"} en este teléfono</p></div><button class="icon-button" data-action="open-client" aria-label="Agregar cliente">＋</button></div>
      <div class="search-wrap"><input id="client-search" class="search" type="search" placeholder="Buscar cliente o empresa" value="${esc(term)}" autocomplete="off"></div>
      ${filtered.length ? `<div class="list">${filtered.map((c) => `<div class="list-row"><span class="avatar">${esc(initials(c.name))}</span><span class="row-main"><span class="row-title">${esc(c.name)}</span><span class="row-sub">${esc([c.company, c.phone, c.email].filter(Boolean).join(" · ") || "Sin datos de contacto")}</span></span><button class="icon-button" style="width:34px;height:34px;box-shadow:none;background:#f3f5f8" data-action="edit-client" data-id="${esc(c.id)}" aria-label="Editar cliente">✎</button></div>`).join("")}</div>` : emptyState("♙", data.clients.length ? "Sin resultados" : "Aún no tienes clientes", "Guarda los datos para cotizarles con más rapidez.", `<button class="button small" data-action="open-client">＋ Agregar cliente</button>`)}
      <button class="button full" style="margin-top:14px" data-action="open-client">＋ Agregar cliente</button>`;
  }

  function renderQuotes() {
    const term = quoteSearch.toLowerCase().trim();
    const filtered = [...data.quotes].filter((q) => {
      if (quoteFilter !== "all" && q.status !== quoteFilter) return false;
      return !term || [q.clientName, q.clientCompany, folio(q.id)].filter(Boolean).some((v) => String(v).toLowerCase().includes(term));
    }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    const total = filtered.reduce((s, q) => s + num(q.total), 0);
    return `<div class="screen-head"><div style="flex:1"><h2>Cotizaciones</h2><p class="sub">${filtered.length} · ${money(total)}</p></div><button class="icon-button" data-action="new-quote" aria-label="Nueva cotización">＋</button></div>
      <div class="search-wrap"><input id="quote-search" class="search" type="search" placeholder="Buscar cliente o folio" value="${esc(quoteSearch)}" autocomplete="off"></div>
      <div class="chips"><button class="chip${quoteFilter === "all" ? " active" : ""}" data-action="quote-filter" data-filter="all">Todas (${data.quotes.length})</button>${STATUSES.map((s) => `<button class="chip${quoteFilter === s ? " active" : ""}" data-action="quote-filter" data-filter="${s}">${STATUS_LABELS[s]} (${data.quotes.filter((q) => q.status === s).length})</button>`).join("")}</div>
      ${filtered.length ? `<div class="list">${filtered.map(renderQuoteRow).join("")}</div>` : emptyState("▤", data.quotes.length ? "Sin coincidencias" : "Sin cotizaciones todavía", "Tus cotizaciones se guardarán aquí, solo en este navegador.", `<button class="button small" data-action="new-quote">＋ Nueva cotización</button>`)}
      <button class="button full" style="margin-top:14px" data-action="new-quote">＋ Nueva cotización</button>`;
  }

  function renderMore() {
    return `<h2 class="screen-title">Más opciones</h2><p class="screen-subtitle">Tu información se queda en este navegador.</p>
      <div class="action-grid">
        <button class="action-tile" data-action="go" data-page="clients"><span>♙</span><strong>Mis clientes</strong></button>
        <button class="action-tile" data-action="go" data-page="settings"><span>⚙</span><strong>Datos del negocio</strong></button>
        <button class="action-tile" data-action="go" data-page="install"><span>📲</span><strong>Instalar en el iPhone</strong></button>
        <button class="action-tile" data-action="export"><span>⬇</span><strong>Guardar respaldo</strong></button>
        <button class="action-tile" data-action="import"><span>⬆</span><strong>Restaurar respaldo</strong></button>
        <input id="backup-file" class="hidden" type="file" accept="application/json,.json">
      </div>
      <div class="section-heading"><h2>Antes de empezar</h2></div>
      <div class="local-info">📱 Esta versión es local: las cotizaciones viven en el almacenamiento del navegador de este teléfono. No se sincronizan con otro celular.</div>
      <div class="section-heading"><h2>Respaldo</h2></div>
      <div class="card"><p class="small-text" style="margin:0 0 10px;color:#626873;line-height:1.5">Exporta un archivo de respaldo de vez en cuando. Si borras los datos del navegador, cambias de teléfono o desinstalas, podrías perder la información.</p><div class="button-row"><button class="button secondary small" data-action="export">⬇ Exportar</button><button class="button secondary small" data-action="import">⬆ Importar</button></div></div>
      <div class="section-heading"><h2>Reiniciar</h2></div><button class="button danger full" data-action="reset-data">Borrar todos los datos de este teléfono</button>
      <p class="muted small-text" style="text-align:center;margin:14px 4px 0">Cotizador local · No se envían datos a ningún servidor.</p>`;
  }

  function renderSettings() {
    const s = data.settings;
    const currencies = ["MXN", "USD", "EUR", "COP", "ARS", "CLP", "PEN", "GTQ", "DOP", "UYU"];
    return `<div class="screen-head"><button class="back" data-action="go" data-page="more" aria-label="Atrás">‹</button><div style="flex:1"><h2>Datos del negocio</h2><p class="sub">Aparecen en tus cotizaciones</p></div></div>
      <form id="settings-form">
        <div class="section-heading"><h2>Tu negocio</h2></div><div class="card">
          ${field("Nombre del negocio *", `<input class="input" name="businessName" required value="${esc(s.businessName)}" placeholder="Ej. Servicios López">`)}
          ${field("Tu nombre", `<input class="input" name="ownerName" value="${esc(s.ownerName)}" placeholder="Opcional">`)}
          <div class="form-grid">${field("Teléfono", `<input class="input" name="phone" type="tel" value="${esc(s.phone)}" placeholder="55 0000 0000">`)}${field("Correo", `<input class="input" name="email" type="email" value="${esc(s.email)}" placeholder="correo@...">`)}</div>
          ${field("Dirección", `<input class="input" name="address" value="${esc(s.address)}" placeholder="Opcional">`)}
        </div>
        <div class="section-heading"><h2>Cómo cotizas</h2></div><div class="card">
          <div class="form-grid">${field("Prefijo del folio", `<input class="input" name="quotePrefix" maxlength="10" value="${esc(s.quotePrefix)}">`)}${field("Vigencia (días)", `<input class="input" type="number" name="validityDays" min="1" max="365" value="${esc(s.validityDays)}">`)}</div>
          ${field("Moneda", `<select class="select" name="currency">${currencies.map((c) => `<option value="${c}"${s.currency === c ? " selected" : ""}>${c}${({MXN:" · Peso mexicano",USD:" · Dólar",EUR:" · Euro",COP:" · Peso colombiano",ARS:" · Peso argentino",CLP:" · Peso chileno",PEN:" · Sol",GTQ:" · Quetzal",DOP:" · Peso dominicano",UYU:" · Peso uruguayo"})[c]}</option>`).join("")}</select>`)}
          <div class="form-grid">${field("Impuesto", `<input class="input" name="taxLabel" value="${esc(s.taxLabel)}" placeholder="IVA">`)}${field("Tasa (%)", `<input class="input" type="number" inputmode="decimal" name="taxRate" min="0" max="100" step="0.01" value="${esc(s.taxRate)}">`)}</div>
          <div class="switch-row"><span class="switch-copy"><strong>Aplicar impuesto por defecto</strong><small>Podrás cambiarlo en cada cotización</small></span><button type="button" class="switch${s.applyTaxDefault ? " on" : ""}" data-action="toggle-default-tax" aria-label="Aplicar impuesto por defecto" aria-pressed="${s.applyTaxDefault}"></button></div>
          ${field("Términos y condiciones", `<textarea class="textarea" name="terms" placeholder="Forma de pago, garantías, etc.">${esc(s.terms)}</textarea>`, "Se imprimen al pie de cada cotización.")}
        </div>
        <button class="button full" style="margin-top:14px" type="submit">Guardar ajustes</button>
      </form>`;
  }
  function field(label, control, hint = "") {
    return `<label class="field"><span class="label">${label}</span>${control}${hint ? `<small class="hint">${hint}</small>` : ""}</label>`;
  }

  function renderInstallGuide() {
    return `<h2 class="screen-title">Agregar al iPhone</h2><p class="screen-subtitle">Se instala desde Safari, no desde App Store.</p>
      <div class="card"><ol class="install-steps">
        <li><span class="step-number">1</span><span><strong>Abre esta página en Safari</strong><p>El enlace debe ser el de la página ya publicada y comenzar con https://.</p></span></li>
        <li><span class="step-number">2</span><span><strong>Toca Compartir</strong><p>Es el cuadro con una flecha hacia arriba, abajo en la pantalla.</p></span></li>
        <li><span class="step-number">3</span><span><strong>Elige “Agregar a pantalla de inicio”</strong><p>Si no aparece, desliza hacia arriba en la lista de opciones.</p></span></li>
        <li><span class="step-number">4</span><span><strong>Toca “Agregar”</strong><p>El ícono Cotizador aparecerá junto a tus otras aplicaciones.</p></span></li>
      </ol></div>
      <div class="local-info" style="margin-top:13px">Para instalar el ícono se necesita internet y una dirección https:// pública al menos la primera vez. Después, el catálogo y las cotizaciones se guardan localmente en este navegador. Por seguridad, empieza a capturar datos abriendo el ícono ya instalado y sigue usando ese ícono.</div>
      <button class="button secondary full" style="margin-top:14px" data-action="go" data-page="more">Volver a Más opciones</button>`;
  }

  function emptyState(icon, title, description, action = "") {
    return `<div class="empty"><div class="empty-icon">${icon}</div><h3>${esc(title)}</h3><p>${esc(description)}</p>${action ? `<div style="margin-top:14px">${action}</div>` : ""}</div>`;
  }
  function isStandalone() {
    return window.matchMedia?.("(display-mode: standalone)").matches || window.navigator.standalone === true;
  }

  function startNewQuote() {
    editingQuoteId = null;
    draft = {
      clientId: "", clientName: "", clientCompany: "", clientPhone: "", clientEmail: "", saveClient: true,
      items: [], discountType: "percent", discountValue: "", applyTax: Boolean(data.settings.applyTaxDefault),
      taxRate: num(data.settings.taxRate, 16), notes: "", validUntil: plusDays(data.settings.validityDays),
    };
    page = "builder";
    render();
  }
  function editQuote(id) {
    const quote = data.quotes.find((q) => q.id === id);
    if (!quote) return;
    editingQuoteId = id;
    draft = {
      clientId: quote.clientId || "", clientName: quote.clientName || "", clientCompany: quote.clientCompany || "",
      clientPhone: quote.clientPhone || "", clientEmail: quote.clientEmail || "", saveClient: false,
      items: quote.items.map((it) => ({ ...it, key: it.key || uid("item") })),
      discountType: quote.discountType || "percent", discountValue: String(quote.discountValue || ""),
      applyTax: Boolean(quote.applyTax), taxRate: num(quote.taxRate, data.settings.taxRate), notes: quote.notes || "", validUntil: quote.validUntil || "",
    };
    page = "builder";
    render();
  }
  function renderBuilder() {
    if (!draft) startNewQuote();
    const activeProducts = data.products.filter((p) => p.active !== false).sort((a, b) => a.name.localeCompare(b.name));
    const totals = computeTotals(draft.items, draft.discountType, draft.discountValue, draft.applyTax, draft.taxRate);
    const selectedClient = draft.clientId ? data.clients.find((c) => c.id === draft.clientId) : null;
    const itemsHtml = draft.items.length ? draft.items.map((it) => `<div class="item-card"><div class="item-line"><div class="item-desc"><strong>${esc(it.name)}</strong><small>${money(it.unitPrice)} / ${esc(it.unit || "pza")}${it.description ? ` · ${esc(it.description)}` : ""}</small></div><strong class="nowrap">${money(num(it.unitPrice) * num(it.quantity))}</strong></div><div class="item-actions"><button class="button danger small" data-action="remove-item" data-key="${esc(it.key)}">Quitar</button><button class="button secondary small" data-action="edit-item" data-key="${esc(it.key)}">Editar</button><div class="stepper"><button data-action="qty-down" data-key="${esc(it.key)}" aria-label="Menos">−</button><span>${numberText(it.quantity)}</span><button data-action="qty-up" data-key="${esc(it.key)}" aria-label="Más">＋</button></div></div></div>`).join("") : emptyState("▤", "Sin partidas todavía", "Agrega productos del catálogo o conceptos libres.");
    return `<div class="section-heading" style="margin-top:0"><h2>1. Cliente</h2><button class="button soft small" data-action="open-client">＋ Guardar cliente</button></div>
      <div class="card">
        ${data.clients.length ? field("Elegir cliente guardado", `<select class="select" id="builder-client"><option value="">Capturar cliente rápido</option>${data.clients.map((c) => `<option value="${esc(c.id)}"${draft.clientId === c.id ? " selected" : ""}>${esc(c.name)}${c.company ? ` · ${esc(c.company)}` : ""}</option>`).join("")}</select>`) : ""}
        ${field("Nombre del cliente", `<input class="input" id="builder-name" value="${esc(draft.clientName)}" placeholder="Opcional · Público general">`)}
        <div class="form-grid">${field("Empresa", `<input class="input" id="builder-company" value="${esc(draft.clientCompany)}" placeholder="Opcional">`)}${field("Teléfono / WhatsApp", `<input class="input" id="builder-phone" type="tel" value="${esc(draft.clientPhone)}" placeholder="Opcional">`)}</div>
        ${field("Correo", `<input class="input" id="builder-email" type="email" value="${esc(draft.clientEmail)}" placeholder="Opcional">`)}
        <div class="switch-row"><span class="switch-copy"><strong>Guardar este cliente</strong><small>Se añadirá a Mis clientes al guardar la cotización</small></span><button type="button" class="switch${draft.saveClient ? " on" : ""}" data-action="toggle-save-client" aria-pressed="${draft.saveClient}"></button></div>
      </div>
      <div class="section-heading"><h2>2. Partidas (${draft.items.length})</h2></div>
      ${itemsHtml}
      <div class="card" style="margin-top:10px">
        ${activeProducts.length ? `<label class="field"><span class="label">Agregar desde mi catálogo</span><select class="select" id="product-picker"><option value="">Elige un producto o servicio…</option>${activeProducts.map((p) => `<option value="${esc(p.id)}">${esc(p.name)} · ${money(p.price)} / ${esc(p.unit || "pza")}</option>`).join("")}</select></label><div class="button-row"><label class="field" style="flex:0 0 105px"><span class="label">Cantidad</span><input class="input" id="product-quantity" type="number" min="0.01" step="0.01" value="1" inputmode="decimal"></label><button class="button" style="align-self:flex-end;flex:1;margin-bottom:12px" data-action="add-selected-product">＋ Agregar</button></div>` : `<p class="small-text muted" style="margin-top:0">Aún no hay productos en tu catálogo.</p><button class="button secondary full" data-action="open-product">＋ Agregar producto al catálogo</button>`}
        <button class="button soft full" data-action="add-custom-item">＋ Concepto libre</button>
      </div>
      <div class="section-heading"><h2>3. Descuento e impuesto</h2></div>
      <div class="card">
        <div class="form-grid"><label class="field"><span class="label">Descuento</span><select id="discount-type" class="select"><option value="percent"${draft.discountType === "percent" ? " selected" : ""}>Porcentaje (%)</option><option value="amount"${draft.discountType === "amount" ? " selected" : ""}>Cantidad ($)</option></select></label>${field("Valor", `<input class="input" id="discount-value" type="number" min="0" step="0.01" inputmode="decimal" value="${esc(draft.discountValue)}" placeholder="0">`)}</div>
        <div class="switch-row"><span class="switch-copy"><strong>Aplicar ${esc(data.settings.taxLabel)} (${numberText(draft.taxRate)}%)</strong><small>Calculado después del descuento</small></span><button type="button" class="switch${draft.applyTax ? " on" : ""}" data-action="toggle-quote-tax" aria-pressed="${draft.applyTax}"></button></div>
      </div>
      <div class="section-heading"><h2>4. Vigencia y notas</h2></div><div class="card">${field("Válida hasta", `<input class="input" id="valid-until" type="date" value="${esc(draft.validUntil)}">`)}${field("Notas para el cliente", `<textarea class="textarea" id="quote-notes" placeholder="Entrega, forma de pago, garantía…">${esc(draft.notes)}</textarea>`)}</div>
      <div class="section-heading"><h2>Resumen</h2></div><div class="summary" id="quote-summary">${renderSummary(totals, draft.discountType, draft.discountValue, draft.applyTax, draft.taxRate)}</div>
      <div class="data-note">🔒 Esta cotización se guardará solo en este teléfono.</div>
      <div class="fixed-save"><div class="fixed-save-inner"><div class="fixed-total"><small>${draft.items.length} partida${draft.items.length === 1 ? "" : "s"} · Total</small><strong id="fixed-total">${money(totals.total)}</strong></div><button class="button" data-action="save-quote">${editingQuoteId ? "Guardar cambios" : "Guardar cotización"}</button></div></div>`;
  }
  function renderSummary(totals, discountType, discountValue, applyTax, taxRate) {
    return `<div class="summary-line"><span>Subtotal</span><strong>${money(totals.subtotal)}</strong></div>${totals.discountAmount > 0 ? `<div class="summary-line"><span>Descuento${discountType === "percent" ? ` (${numberText(discountValue)}%)` : ""}</span><strong style="color:var(--green)">− ${money(totals.discountAmount)}</strong></div>` : ""}${applyTax ? `<div class="summary-line"><span>${esc(data.settings.taxLabel)} (${numberText(taxRate)}%)</span><strong>${money(totals.taxAmount)}</strong></div>` : ""}<div class="summary-total"><span>Total</span><strong>${money(totals.total)}</strong></div>`;
  }
  function readDraftInputs() {
    if (!draft) return;
    const clientSelect = document.getElementById("builder-client");
    draft.clientId = clientSelect?.value || "";
    draft.clientName = document.getElementById("builder-name")?.value.trim() || "";
    draft.clientCompany = document.getElementById("builder-company")?.value.trim() || "";
    draft.clientPhone = document.getElementById("builder-phone")?.value.trim() || "";
    draft.clientEmail = document.getElementById("builder-email")?.value.trim() || "";
    draft.discountType = document.getElementById("discount-type")?.value || "percent";
    draft.discountValue = document.getElementById("discount-value")?.value || "";
    draft.validUntil = document.getElementById("valid-until")?.value || "";
    draft.notes = document.getElementById("quote-notes")?.value.trim() || "";
    const saveSwitch = document.querySelector('[data-action="toggle-save-client"]');
    draft.saveClient = saveSwitch ? saveSwitch.classList.contains("on") : draft.saveClient;
    const taxSwitch = document.querySelector('[data-action="toggle-quote-tax"]');
    draft.applyTax = taxSwitch ? taxSwitch.classList.contains("on") : draft.applyTax;
  }
  function updateBuilderTotals() {
    if (page !== "builder" || !draft) return;
    const discountType = document.getElementById("discount-type")?.value || draft.discountType;
    const discountValue = document.getElementById("discount-value")?.value ?? draft.discountValue;
    const taxSwitch = document.querySelector('[data-action="toggle-quote-tax"]');
    const applyTax = taxSwitch ? taxSwitch.classList.contains("on") : draft.applyTax;
    const totals = computeTotals(draft.items, discountType, discountValue, applyTax, draft.taxRate);
    const summary = document.getElementById("quote-summary");
    const fixed = document.getElementById("fixed-total");
    if (summary) summary.innerHTML = renderSummary(totals, discountType, discountValue, applyTax, draft.taxRate);
    if (fixed) fixed.textContent = money(totals.total);
  }
  function saveQuote() {
    if (!draft) return;
    readDraftInputs();
    if (!draft.items.length) return toast("Agrega al menos una partida.", true);
    const selected = draft.clientId ? data.clients.find((c) => c.id === draft.clientId) : null;
    if (selected) {
      draft.clientName = draft.clientName || selected.name;
      draft.clientCompany = draft.clientCompany || selected.company || "";
      draft.clientPhone = draft.clientPhone || selected.phone || "";
      draft.clientEmail = draft.clientEmail || selected.email || "";
    }
    const clientName = draft.clientName || "Público general";
    let clientId = selected?.id || null;
    if (!clientId && draft.saveClient && draft.clientName) {
      let client = data.clients.find((c) => c.name.toLowerCase() === draft.clientName.toLowerCase() && (c.phone || "") === draft.clientPhone);
      if (!client) {
        client = { id: uid("client"), name: draft.clientName, company: draft.clientCompany, phone: draft.clientPhone, email: draft.clientEmail, createdAt: new Date().toISOString() };
        data.clients.push(client);
      } else {
        Object.assign(client, { company: draft.clientCompany, phone: draft.clientPhone, email: draft.clientEmail });
      }
      clientId = client.id;
    }
    const totals = computeTotals(draft.items, draft.discountType, draft.discountValue, draft.applyTax, draft.taxRate);
    const prior = editingQuoteId ? data.quotes.find((q) => q.id === editingQuoteId) : null;
    const nextNumber = Math.max(0, ...data.quotes.map((q) => num(q.number))) + 1;
    const quote = {
      id: editingQuoteId || uid("quote"), number: prior?.number || nextNumber, clientId, clientName, clientCompany: draft.clientCompany,
      clientPhone: draft.clientPhone, clientEmail: draft.clientEmail,
      status: prior?.status || "borrador", createdAt: prior?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(), validUntil: draft.validUntil || "", notes: draft.notes,
      discountType: draft.discountType, discountValue: num(draft.discountValue), applyTax: draft.applyTax,
      taxRate: num(draft.taxRate), items: draft.items.map((it) => ({ ...it, quantity: num(it.quantity), unitPrice: num(it.unitPrice), total: round2(num(it.quantity) * num(it.unitPrice)) })),
      ...totals,
    };
    const index = data.quotes.findIndex((q) => q.id === quote.id);
    if (index >= 0) data.quotes[index] = quote;
    else data.quotes.push(quote);
    persist();
    selectedQuoteId = quote.id;
    editingQuoteId = null;
    draft = null;
    page = "detail";
    render();
    toast("Cotización guardada en este teléfono");
  }

  function renderDetail() {
    const q = data.quotes.find((item) => item.id === selectedQuoteId);
    if (!q) return `<button class="button" data-action="go" data-page="quotes">Volver a cotizaciones</button>`;
    const status = STATUSES.includes(q.status) ? q.status : "borrador";
    const phone = String(q.clientPhone || "").replace(/\D/g, "");
    return `<div class="detail-actions">
        <button class="button" data-action="share-quote">↗ Compartir</button>
        <button class="button success" data-action="whatsapp-quote"${phone ? "" : " disabled"}>WhatsApp</button>
        <button class="button secondary" data-action="print-quote">▤ Guardar / imprimir PDF</button>
        <button class="button secondary" data-action="edit-quote" data-id="${esc(q.id)}">✎ Editar</button>
      </div>
      <div class="card" style="padding:9px;margin-bottom:12px"><label class="field" style="margin:0"><span class="label">Estado de la cotización</span><select class="select" id="detail-status">${STATUSES.map((s) => `<option value="${s}"${s === status ? " selected" : ""}>${STATUS_LABELS[s]}</option>`).join("")}</select></label></div>
      ${renderQuoteDocument(q)}
      <div class="button-row" style="margin-top:12px"><button class="button secondary" data-action="duplicate-quote" data-id="${esc(q.id)}">⧉ Duplicar</button><button class="button danger" data-action="delete-quote" data-id="${esc(q.id)}">Eliminar</button></div>`;
  }
  function renderQuoteDocument(q) {
    const terms = data.settings.terms ? `<div class="doc-notes"><strong>Términos y condiciones</strong><br>${esc(data.settings.terms)}</div>` : "";
    const notes = q.notes ? `<div class="doc-notes"><strong>Notas</strong><br>${esc(q.notes)}</div>` : "";
    const status = STATUS_LABELS[q.status] || q.status;
    return `<article class="document"><div class="document-head"><div><div class="doc-business">${esc(data.settings.businessName)}</div>${data.settings.ownerName ? `<div class="small-text muted">${esc(data.settings.ownerName)}</div>` : ""}${data.settings.phone ? `<div class="small-text muted">Tel: ${esc(data.settings.phone)}</div>` : ""}${data.settings.email ? `<div class="small-text muted">${esc(data.settings.email)}</div>` : ""}${data.settings.address ? `<div class="small-text muted">${esc(data.settings.address)}</div>` : ""}</div><div class="doc-meta"><span class="muted small-text">COTIZACIÓN</span><strong>${esc(folio(q.id))}</strong><span class="badge ${esc(q.status)}">${esc(status)}</span></div></div>
      <div class="doc-client"><div><span class="muted small-text">CLIENTE</span><p><strong>${esc(q.clientName || "Público general")}</strong></p>${q.clientCompany ? `<p>${esc(q.clientCompany)}</p>` : ""}${q.clientPhone ? `<p>Tel: ${esc(q.clientPhone)}</p>` : ""}${q.clientEmail ? `<p>${esc(q.clientEmail)}</p>` : ""}</div><div style="text-align:right"><span class="muted small-text">FECHA</span><p>${fmtDate(q.createdAt)}</p>${q.validUntil ? `<span class="muted small-text">VÁLIDA HASTA</span><p>${fmtDate(q.validUntil)}</p>` : ""}</div></div>
      <table class="doc-table"><thead><tr><th>Concepto</th><th class="qty">Cant.</th><th>Importe</th></tr></thead><tbody>${q.items.map((it) => `<tr><td><strong>${esc(it.name)}</strong>${it.description ? `<br><small>${esc(it.description)}</small>` : ""}<br><small>${money(it.unitPrice)} / ${esc(it.unit || "pza")}</small></td><td class="qty">${numberText(it.quantity)}</td><td>${money(it.total ?? num(it.unitPrice) * num(it.quantity))}</td></tr>`).join("")}</tbody></table>
      <div class="doc-totals"><div><span>Subtotal</span><strong>${money(q.subtotal)}</strong></div>${q.discountAmount > 0 ? `<div><span>Descuento${q.discountType === "percent" ? ` (${numberText(q.discountValue)}%)` : ""}</span><strong>− ${money(q.discountAmount)}</strong></div>` : ""}${q.applyTax ? `<div><span>${esc(data.settings.taxLabel)} (${numberText(q.taxRate)}%)</span><strong>${money(q.taxAmount)}</strong></div>` : ""}<div class="grand"><span>Total</span><strong>${money(q.total)}</strong></div><div><span>Moneda</span><strong>${esc(data.settings.currency)}</strong></div></div>${notes}${terms}<div class="doc-footer">${esc(data.settings.businessName)} · ${esc(folio(q.id))}</div></article>`;
  }
  function quoteShareText(q) {
    const lines = [
      `Cotización ${folio(q.id)} · ${data.settings.businessName}`,
      `Cliente: ${q.clientName || "Público general"}`,
      ...q.items.map((it) => `• ${it.name} — ${numberText(it.quantity)} ${it.unit || "pza"}: ${money(it.total ?? it.unitPrice * it.quantity)}`),
      q.discountAmount > 0 ? `Descuento: −${money(q.discountAmount)}` : "",
      q.applyTax ? `${data.settings.taxLabel}: ${money(q.taxAmount)}` : "",
      `TOTAL: ${money(q.total)}`,
      q.validUntil ? `Válida hasta: ${fmtDate(q.validUntil)}` : "",
      q.notes ? `Notas: ${q.notes}` : "",
    ].filter(Boolean);
    return lines.join("\n");
  }
  async function shareQuote() {
    const q = data.quotes.find((item) => item.id === selectedQuoteId);
    if (!q) return;
    const text = quoteShareText(q);
    try {
      if (navigator.share) await navigator.share({ title: `Cotización ${folio(q.id)}`, text });
      else if (navigator.clipboard) { await navigator.clipboard.writeText(text); toast("Texto copiado"); }
      else toast("Usa Guardar / imprimir PDF para compartir", true);
      if (q.status === "borrador") { q.status = "enviada"; persist(); render(); }
    } catch (err) {
      if (err?.name !== "AbortError") toast("No se pudo compartir", true);
    }
  }
  function whatsappQuote() {
    const q = data.quotes.find((item) => item.id === selectedQuoteId);
    if (!q) return;
    const phone = String(q.clientPhone || "").replace(/\D/g, "");
    if (!phone) return toast("Agrega el teléfono del cliente primero", true);
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(quoteShareText(q))}`, "_blank", "noopener,noreferrer");
    if (q.status === "borrador") { q.status = "enviada"; persist(); render(); }
  }

  function openProductForm(id) {
    const p = id ? data.products.find((item) => item.id === id) : null;
    modal("Producto o servicio", `<form id="product-form"><input type="hidden" name="id" value="${esc(p?.id || "")}">
      ${field("Nombre *", `<input class="input" name="name" required value="${esc(p?.name || "")}" placeholder="Ej. Instalación básica">`)}
      <div class="form-grid">${field("Precio *", `<input class="input" name="price" type="number" min="0" step="0.01" inputmode="decimal" required value="${esc(p?.price ?? "")}" placeholder="0.00">`)}${field("Unidad", `<input class="input" name="unit" value="${esc(p?.unit || "pza")}" placeholder="pza, hora, servicio…">`)}</div>
      ${field("Categoría", `<input class="input" name="category" list="category-list" value="${esc(p?.category || "")}" placeholder="Ej. Servicios"><datalist id="category-list">${productCategories().map((c) => `<option value="${esc(c)}">`).join("")}</datalist>`)}
      ${field("Código / SKU", `<input class="input" name="sku" value="${esc(p?.sku || "")}" placeholder="Opcional">`)}
      ${field("Descripción", `<textarea class="textarea" name="description" placeholder="Detalle opcional">${esc(p?.description || "")}</textarea>`)}
      <label class="switch-row"><span class="switch-copy"><strong>Activo</strong><small>Los inactivos no aparecen al cotizar</small></span><input type="checkbox" name="active" ${p?.active === false ? "" : "checked"}></label>
      </form>`, `<div class="button-row">${p ? `<button type="button" class="button danger" data-action="delete-product" data-id="${esc(p.id)}">Eliminar</button>` : ""}<button class="button" type="submit" form="product-form">${p ? "Guardar cambios" : "Agregar producto"}</button></div>`);
  }
  function openClientForm(id) {
    const c = id ? data.clients.find((item) => item.id === id) : null;
    modal(c ? "Editar cliente" : "Nuevo cliente", `<form id="client-form"><input type="hidden" name="id" value="${esc(c?.id || "")}">
      ${field("Nombre *", `<input class="input" name="name" required value="${esc(c?.name || "")}" placeholder="Nombre de la persona">`)}
      ${field("Empresa", `<input class="input" name="company" value="${esc(c?.company || "")}" placeholder="Opcional">`)}
      <div class="form-grid">${field("Teléfono / WhatsApp", `<input class="input" name="phone" type="tel" value="${esc(c?.phone || "")}" placeholder="Incluye clave de país">`)}${field("Correo", `<input class="input" name="email" type="email" value="${esc(c?.email || "")}" placeholder="Opcional">`)}</div>
      ${field("Dirección", `<input class="input" name="address" value="${esc(c?.address || "")}" placeholder="Opcional">`)}</form>`, `<div class="button-row">${c ? `<button type="button" class="button danger" data-action="delete-client" data-id="${esc(c.id)}">Eliminar</button>` : ""}<button class="button" type="submit" form="client-form">${c ? "Guardar cambios" : "Guardar cliente"}</button></div>`);
  }
  function openItemForm(key = null) {
    const item = key ? draft?.items.find((it) => it.key === key) : null;
    modal(item ? "Editar partida" : "Concepto libre", `<form id="item-form"><input type="hidden" name="key" value="${esc(item?.key || "")}">
      ${field("Concepto *", `<input class="input" name="name" required value="${esc(item?.name || "")}" placeholder="Ej. Flete, instalación…">`)}
      <div class="form-grid">${field("Precio unitario", `<input class="input" name="unitPrice" type="number" min="0" step="0.01" inputmode="decimal" value="${esc(item?.unitPrice ?? "")}" placeholder="0.00">`)}${field("Cantidad", `<input class="input" name="quantity" type="number" min="0.01" step="0.01" inputmode="decimal" value="${esc(item?.quantity ?? 1)}">`)}</div>
      ${field("Unidad", `<input class="input" name="unit" value="${esc(item?.unit || "pza")}" placeholder="pza, hora, servicio…">`)}
      ${field("Descripción", `<textarea class="textarea" name="description" placeholder="Opcional">${esc(item?.description || "")}</textarea>`)}</form>`, `<button class="button full" type="submit" form="item-form">${item ? "Aplicar cambios" : "Agregar partida"}</button>`);
  }
  function modal(title, body, footer = "", tall = false) {
    modalRoot.innerHTML = `<div class="modal-backdrop" data-action="close-modal"><section class="sheet${tall ? " tall" : ""}" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="sheet-handle"></div><div class="sheet-head"><h2>${esc(title)}</h2><button type="button" class="sheet-close" data-action="close-modal" aria-label="Cerrar">×</button></div><div class="sheet-body">${body}</div>${footer ? `<div class="sheet-footer">${footer}</div>` : ""}</section></div>`;
    const input = modalRoot.querySelector("input:not([type=hidden]),textarea,select");
    if (input) setTimeout(() => input.focus({ preventScroll: true }), 120);
  }
  function closeModal() { modalRoot.innerHTML = ""; }

  function exportData() {
    const backup = { app: "cotizador-local", version: 1, exportedAt: new Date().toISOString(), ...data };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `respaldo-cotizador-${dateInput(new Date())}.json`;
    document.body.appendChild(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast("Respaldo descargado");
  }
  function importData(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || !Array.isArray(parsed.products) || !Array.isArray(parsed.clients) || !Array.isArray(parsed.quotes)) throw new Error("Formato inválido");
        if (!confirm("Esto reemplazará los datos actuales de este teléfono. ¿Continuar?")) return;
        data = { settings: { ...DEFAULTS.settings, ...(parsed.settings || {}) }, products: parsed.products, clients: parsed.clients, quotes: parsed.quotes.map((q, index) => ({ ...q, number: q.number || index + 1 })) };
        persist(); page = "home"; render(); toast("Respaldo restaurado");
      } catch { toast("El archivo no es un respaldo válido", true); }
    };
    reader.readAsText(file);
  }

  function handleClick(event) {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const action = button.dataset.action;
    const id = button.dataset.id;
    const key = button.dataset.key;
    if (action === "close-modal") {
      if (event.target.classList.contains("modal-backdrop") || button.tagName === "BUTTON") closeModal();
      return;
    }
    if (action === "go") { page = button.dataset.page || "home"; render(); return; }
    if (action === "new-quote") { startNewQuote(); return; }
    if (action === "dismiss-install") { localStorage.setItem("cotizador-local-install-dismissed", "1"); render(); return; }
    if (action === "open-product") { openProductForm(); return; }
    if (action === "edit-product") { openProductForm(id); return; }
    if (action === "open-client") { openClientForm(); return; }
    if (action === "edit-client") { openClientForm(id); return; }
    if (action === "catalog-filter") { catalogFilter = button.dataset.filter || "all"; render(); return; }
    if (action === "quote-filter") { quoteFilter = button.dataset.filter || "all"; render(); return; }
    if (action === "open-quote") { selectedQuoteId = id; page = "detail"; render(); return; }
    if (action === "edit-quote") { editQuote(id || selectedQuoteId); return; }
    if (action === "save-quote") { saveQuote(); return; }
    if (action === "add-selected-product") {
      const productId = document.getElementById("product-picker")?.value;
      const p = data.products.find((item) => item.id === productId);
      if (!p) return toast("Elige un producto del catálogo", true);
      const quantity = Math.max(num(document.getElementById("product-quantity")?.value, 1), 0.01);
      const existing = draft.items.find((it) => it.productId === p.id);
      if (existing) existing.quantity = round2(num(existing.quantity) + quantity);
      else draft.items.push({ key: uid("item"), productId: p.id, name: p.name, description: p.description || "", unit: p.unit || "pza", unitPrice: num(p.price), quantity });
      render(); return toast("Partida agregada");
    }
    if (action === "add-custom-item") { openItemForm(); return; }
    if (action === "edit-item") { openItemForm(key); return; }
    if (action === "remove-item") { draft.items = draft.items.filter((it) => it.key !== key); render(); return; }
    if (action === "qty-up" || action === "qty-down") {
      const it = draft?.items.find((item) => item.key === key);
      if (!it) return;
      it.quantity = Math.max(0.01, round2(num(it.quantity) + (action === "qty-up" ? 1 : -1)));
      render(); return;
    }
    if (action === "toggle-quote-tax" || action === "toggle-save-client" || action === "toggle-default-tax") {
      button.classList.toggle("on");
      button.setAttribute("aria-pressed", String(button.classList.contains("on")));
      if (action === "toggle-quote-tax") { draft.applyTax = button.classList.contains("on"); updateBuilderTotals(); }
      if (action === "toggle-save-client") draft.saveClient = button.classList.contains("on");
      if (action === "toggle-default-tax") { data.settings.applyTaxDefault = button.classList.contains("on"); persist(true); }
      return;
    }
    if (action === "share-quote") { void shareQuote(); return; }
    if (action === "whatsapp-quote") { whatsappQuote(); return; }
    if (action === "print-quote") { window.print(); return; }
    if (action === "duplicate-quote") {
      const q = data.quotes.find((item) => item.id === id);
      if (!q) return;
      const copy = structuredClone(q); copy.id = uid("quote"); copy.number = Math.max(0, ...data.quotes.map((item) => num(item.number))) + 1; copy.createdAt = new Date().toISOString(); copy.updatedAt = copy.createdAt; copy.status = "borrador"; copy.items = copy.items.map((it) => ({ ...it, key: uid("item") }));
      data.quotes.push(copy); persist(); selectedQuoteId = copy.id; page = "detail"; render(); toast("Cotización duplicada"); return;
    }
    if (action === "delete-quote") {
      const q = data.quotes.find((item) => item.id === id);
      if (!q || !confirm(`¿Eliminar ${folio(q.id)}? No se puede deshacer.`)) return;
      data.quotes = data.quotes.filter((item) => item.id !== id); persist(); page = "quotes"; render(); toast("Cotización eliminada"); return;
    }
    if (action === "delete-product") {
      if (!confirm("¿Eliminar este producto del catálogo? Las cotizaciones guardadas no cambian.")) return;
      data.products = data.products.filter((p) => p.id !== id); persist(); closeModal(); render(); toast("Producto eliminado"); return;
    }
    if (action === "delete-client") {
      if (!confirm("¿Eliminar este cliente? Las cotizaciones guardadas se conservan.")) return;
      data.clients = data.clients.filter((c) => c.id !== id); persist(); closeModal(); render(); toast("Cliente eliminado"); return;
    }
    if (action === "export") { exportData(); return; }
    if (action === "import") { document.getElementById("backup-file")?.click(); return; }
    if (action === "reset-data") {
      if (!confirm("Se borrarán todos los productos, clientes y cotizaciones de este teléfono. ¿Seguro?")) return;
      if (!confirm("Última confirmación: ¿borrar todos los datos?")) return;
      data = structuredClone(DEFAULTS); persist(); page = "home"; render(); toast("Datos borrados"); return;
    }
  }

  function handleSubmit(event) {
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) return;
    if (form.id === "product-form") {
      event.preventDefault();
      const fd = new FormData(form); const id = String(fd.get("id") || "");
      const name = String(fd.get("name") || "").trim();
      if (!name) return toast("Escribe el nombre del producto", true);
      const product = { id: id || uid("product"), name, price: Math.max(0, round2(fd.get("price"))), unit: String(fd.get("unit") || "pza").trim() || "pza", category: String(fd.get("category") || "").trim(), sku: String(fd.get("sku") || "").trim(), description: String(fd.get("description") || "").trim(), active: fd.get("active") === "on", createdAt: new Date().toISOString() };
      const index = data.products.findIndex((p) => p.id === id);
      if (index >= 0) { product.createdAt = data.products[index].createdAt; data.products[index] = product; }
      else data.products.push(product);
      persist(); closeModal(); render(); toast(index >= 0 ? "Producto actualizado" : "Producto agregado"); return;
    }
    if (form.id === "client-form") {
      event.preventDefault();
      const fd = new FormData(form); const id = String(fd.get("id") || "");
      const name = String(fd.get("name") || "").trim(); if (!name) return toast("Escribe el nombre del cliente", true);
      const client = { id: id || uid("client"), name, company: String(fd.get("company") || "").trim(), phone: String(fd.get("phone") || "").trim(), email: String(fd.get("email") || "").trim(), address: String(fd.get("address") || "").trim(), createdAt: new Date().toISOString() };
      const index = data.clients.findIndex((c) => c.id === id);
      if (index >= 0) { client.createdAt = data.clients[index].createdAt; data.clients[index] = client; } else data.clients.push(client);
      persist(); closeModal(); render(); toast(index >= 0 ? "Cliente actualizado" : "Cliente agregado"); return;
    }
    if (form.id === "item-form") {
      event.preventDefault(); const fd = new FormData(form); const key = String(fd.get("key") || "");
      const name = String(fd.get("name") || "").trim(); if (!name) return toast("Escribe el concepto", true);
      const item = { key: key || uid("item"), productId: null, name, description: String(fd.get("description") || "").trim(), unit: String(fd.get("unit") || "pza").trim() || "pza", unitPrice: Math.max(0, round2(fd.get("unitPrice"))), quantity: Math.max(0.01, num(fd.get("quantity"), 1)) };
      const index = draft.items.findIndex((it) => it.key === key);
      if (index >= 0) draft.items[index] = item; else draft.items.push(item);
      closeModal(); render(); return;
    }
    if (form.id === "settings-form") {
      event.preventDefault(); const fd = new FormData(form);
      const currency = String(fd.get("currency") || "MXN");
      data.settings = { ...data.settings, businessName: String(fd.get("businessName") || "Mi negocio").trim() || "Mi negocio", ownerName: String(fd.get("ownerName") || "").trim(), phone: String(fd.get("phone") || "").trim(), email: String(fd.get("email") || "").trim(), address: String(fd.get("address") || "").trim(), currency, locale: CURRENCY_LOCALES[currency] || "es-MX", quotePrefix: String(fd.get("quotePrefix") || "COT").trim().toUpperCase() || "COT", validityDays: Math.min(365, Math.max(1, Math.round(num(fd.get("validityDays"), 15)))), taxLabel: String(fd.get("taxLabel") || "IVA").trim() || "IVA", taxRate: Math.min(100, Math.max(0, round2(fd.get("taxRate")))), terms: String(fd.get("terms") || "").trim() };
      persist(); render(); toast("Ajustes guardados"); return;
    }
  }

  function preserveFocusRender() {
    const active = document.activeElement;
    const id = active?.id;
    const start = typeof active?.selectionStart === "number" ? active.selectionStart : null;
    render();
    if (id) {
      const next = document.getElementById(id);
      if (next) {
        next.focus({ preventScroll: true });
        if (start !== null && typeof next.setSelectionRange === "function") {
          try { next.setSelectionRange(start, start); } catch { /* input type doesn't support selection */ }
        }
      }
    }
  }
  function handleInput(event) {
    const target = event.target;
    if (target.id === "catalog-search") { catalogSearch = target.value; preserveFocusRender(); return; }
    if (target.id === "client-search") { preserveFocusRender(); return; }
    if (target.id === "quote-search") { quoteSearch = target.value; preserveFocusRender(); return; }
    if (page === "builder" && draft) {
      const draftFields = {
        "builder-name": "clientName", "builder-company": "clientCompany",
        "builder-phone": "clientPhone", "builder-email": "clientEmail",
        "discount-value": "discountValue", "discount-type": "discountType",
        "valid-until": "validUntil", "quote-notes": "notes",
      };
      const fieldName = draftFields[target.id];
      if (fieldName) draft[fieldName] = target.value;
      if (["discount-value", "discount-type"].includes(target.id)) updateBuilderTotals();
    }
  }
  function handleChange(event) {
    const target = event.target;
    if (target.id === "builder-client") {
      readDraftInputs();
      const client = data.clients.find((c) => c.id === target.value);
      draft.clientId = client?.id || "";
      if (client) Object.assign(draft, { clientName: client.name, clientCompany: client.company || "", clientPhone: client.phone || "", clientEmail: client.email || "" });
      render(); return;
    }
    if (target.id === "discount-type") { if (draft) draft.discountType = target.value; updateBuilderTotals(); return; }
    if (target.id === "detail-status") {
      const q = data.quotes.find((item) => item.id === selectedQuoteId);
      if (q && STATUSES.includes(target.value)) { q.status = target.value; q.updatedAt = new Date().toISOString(); persist(); render(); toast(`Estado: ${STATUS_LABELS[target.value]}`); }
      return;
    }
    if (target.id === "backup-file" && target.files?.[0]) { importData(target.files[0]); target.value = ""; }
  }

  document.addEventListener("click", handleClick);
  document.addEventListener("submit", handleSubmit);
  document.addEventListener("input", handleInput);
  document.addEventListener("change", handleChange);

  if ("serviceWorker" in navigator && location.protocol === "https:") {
    window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch((err) => console.warn("Offline no disponible", err)));
  }
  render();
})();
