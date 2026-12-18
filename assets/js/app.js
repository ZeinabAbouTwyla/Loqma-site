/* لُقمة — Loqma. Language, cart, menu filters, product page, box builder. */
(function () {
  "use strict";

  const LS_LANG = "loqma-lang";
  const LS_CART = "loqma-cart";
  let lang = localStorage.getItem(LS_LANG) || "ar";
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(LS_CART) || "[]"); } catch (e) { cart = []; }

  /* ---------- helpers ---------- */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const P = (id) => PRODUCTS.find((p) => p.id === id);
  const catName = (id) => {
    const c = CATS.find((x) => x.id === id);
    return c ? c[lang] : "";
  };
  const money = (n) => (lang === "ar" ? n + " ج.م" : "EGP " + n);
  const t = (key) => (I18N[lang] && I18N[lang][key]) || (I18N.ar[key] || key);
  const BASE = document.documentElement.getAttribute("data-base") || "";
  const img = (name, size) => BASE + "assets/img/" + name + (size ? "-" + size : "") + ".jpg";
  const unitLabel = (p) => (p.unit ? p.unit[lang] : "");

  function saveCart() {
    localStorage.setItem(LS_CART, JSON.stringify(cart));
    paintCount();
  }

  function toast(msg) {
    let el = $(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function waLink(text) {
    return "https://wa.me/" + SHOP.whatsapp + "?text=" + encodeURIComponent(text);
  }

  /* ---------- language ---------- */
  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    $$("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      const v = t(k);
      if (v) el.textContent = v;
    });
    $$("[data-i18n-ph]").forEach((el) => {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph")));
    });
    $$("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    $$("[data-brand]").forEach((el) => {
      el.textContent = lang === "ar" ? "لُقمة" : "Loqma";
    });
    shopLinks();
    renderRibbon();
    const brandSub = $(".brand-sub");
    if (brandSub) brandSub.textContent = lang === "ar" ? "LOQMA" : "لُقمة";
    localStorage.setItem(LS_LANG, lang);
    document.dispatchEvent(new CustomEvent("langchange"));
  }

  function renderRibbon() {
    const track = document.getElementById("ribbonTrack");
    if (!track) return;
    const words = CATS.map((c) => c[lang]);
    const html = words.map((w) => "<span>" + w + "</span>").join("");
    track.innerHTML = html + html;
  }

  function shopLinks() {
    const msg = lang === "ar" ? "مرحباً، عايز أطلب من لُقمة" : "Hello, I would like to order from Loqma";
    $$("[data-wa]").forEach((a) => { a.href = waLink(msg); a.target = "_blank"; a.rel = "noopener"; });
    $$("[data-maps]").forEach((a) => { a.href = SHOP.maps; });
    $$("[data-instagram]").forEach((a) => { a.href = SHOP.instagram; });
    $$("[data-facebook]").forEach((a) => { a.href = SHOP.facebook; });
    $$("[data-email]").forEach((a) => { a.href = "mailto:" + SHOP.email; });
    $$("[data-phone]").forEach((a) => { a.href = "tel:" + SHOP.phone.replace(/\s/g, ""); });
  }

  function toggleLang() {
    lang = lang === "ar" ? "en" : "ar";
    applyLang();
    renderCart();
    if (document.body.dataset.page === "menu") renderMenu();
    if (document.body.dataset.page === "product") renderProduct();
    if (document.body.dataset.page === "home") { renderBest(); renderBoxItems(); renderBoxSummary(); }
  }

  /* ---------- cart ---------- */
  function addToCart(id, qty) {
    const p = P(id);
    if (!p) return;
    const q = qty || 1;
    const line = cart.find((l) => l.id === id);
    if (line) line.q += q;
    else cart.push({ id: id, q: q });
    saveCart();
    renderCart();
    toast((lang === "ar" ? "اتضاف: " : "Added: ") + p[lang].name);
  }

  function setQty(id, q) {
    const line = cart.find((l) => l.id === id);
    if (!line) return;
    line.q = q;
    if (line.q <= 0) cart = cart.filter((l) => l.id !== id);
    saveCart();
    renderCart();
  }

  function cartTotal() {
    return cart.reduce((sum, l) => {
      const p = P(l.id);
      return sum + (p ? p.price * l.q : 0);
    }, 0);
  }

  function paintCount() {
    const n = cart.reduce((s, l) => s + l.q, 0);
    $$(".cart-count").forEach((el) => {
      el.textContent = n;
      el.hidden = n === 0;
    });
  }

  function renderCart() {
    const body = $("#cartBody");
    if (!body) return;
    paintCount();
    if (!cart.length) {
      body.innerHTML =
        '<div class="cart-empty"><b>' + t("cart.empty") + "</b><span>" + t("cart.emptyHint") + "</span></div>";
      const tot = $("#cartTotal");
      if (tot) tot.textContent = money(0);
      const btn = $("#cartCheckout");
      if (btn) btn.setAttribute("disabled", "disabled");
      return;
    }
    body.innerHTML = cart
      .map((l) => {
        const p = P(l.id);
        if (!p) return "";
        return (
          '<div class="cart-item">' +
          '<img src="' + img(p.img, 560) + '" alt="' + p[lang].name + '" loading="lazy">' +
          "<div>" +
          '<div class="ci-name">' + p[lang].name + "</div>" +
          '<div class="ci-meta">' + money(p.price) + (unitLabel(p) ? " · " + unitLabel(p) : "") + "</div>" +
          '<div class="qty" data-id="' + p.id + '">' +
          '<button type="button" data-act="dec" aria-label="-">−</button>' +
          "<span>" + l.q + "</span>" +
          '<button type="button" data-act="inc" aria-label="+">+</button>' +
          "</div>" +
          "</div>" +
          '<div style="text-align:end">' +
          '<div class="ci-price">' + money(p.price * l.q) + "</div>" +
          '<button class="ci-remove" type="button" data-act="rm" data-id="' + p.id + '">' + t("cart.remove") + "</button>" +
          "</div>" +
          "</div>"
        );
      })
      .join("");
    const tot = $("#cartTotal");
    if (tot) tot.textContent = money(cartTotal());
    const btn = $("#cartCheckout");
    if (btn) btn.removeAttribute("disabled");
  }

  function orderMessage() {
    const head = lang === "ar" ? "طلب من موقع لُقمة:" : "Order from the Loqma site:";
    const lines = cart.map((l) => {
      const p = P(l.id);
      return "• " + p[lang].name + " × " + l.q + " — " + money(p.price * l.q);
    });
    const total = (lang === "ar" ? "الإجمالي: " : "Total: ") + money(cartTotal());
    const tail = lang === "ar" ? "الاسم:\nالعنوان:\nميعاد التسليم:" : "Name:\nAddress:\nDelivery time:";
    return [head, "", lines.join("\n"), "", total, "", tail].join("\n");
  }

  function bindCartUI() {
    const drawer = $("#cartDrawer");
    if (!drawer) return;
    const open = () => {
      drawer.classList.add("open");
      document.body.classList.add("no-scroll");
    };
    const close = () => {
      drawer.classList.remove("open");
      document.body.classList.remove("no-scroll");
    };
    $$("[data-open-cart]").forEach((b) => b.addEventListener("click", open));
    $$("[data-close-cart]").forEach((b) => b.addEventListener("click", close));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
    drawer.addEventListener("click", (e) => {
      const q = e.target.closest(".qty");
      if (q && q.dataset.id) {
        const id = q.dataset.id;
        const line = cart.find((l) => l.id === id);
        const act = e.target.closest("button") && e.target.closest("button").dataset.act;
        if (!act) return;
        if (act === "inc") setQty(id, line.q + 1);
        if (act === "dec") setQty(id, line.q - 1);
      }
      const rm = e.target.closest('[data-act="rm"]');
      if (rm) setQty(rm.dataset.id, 0);
    });
    const checkout = $("#cartCheckout");
    if (checkout) {
      checkout.addEventListener("click", () => {
        if (!cart.length) return;
        window.open(waLink(orderMessage()), "_blank", "noopener");
      });
    }
    renderCart();
  }

  /* ---------- shared card ---------- */
  function cardHTML(p, big) {
    const tag = p.best ? '<span class="p-tag">' + (lang === "ar" ? "الأكثر طلباً" : "Best seller") + "</span>" : "";
    return (
      '<article class="p-card' + (big ? " p-card--big" : "") + '">' +
      '<a class="p-media" href="' + BASE + 'product/' + p.id + '.html">' + tag +
      '<img src="' + img(p.img, 560) + '" srcset="' + img(p.img, 560) + ' 560w, ' + img(p.img) + ' 1100w" ' +
      'sizes="(max-width:720px) 90vw, 320px" alt="' + p[lang].name + '" loading="lazy" decoding="async"></a>' +
      '<div class="p-body">' +
      '<span class="p-cat">' + catName(p.cat) + "</span>" +
      '<a class="p-name" href="' + BASE + 'product/' + p.id + '.html">' + p[lang].name + "</a>" +
      '<p class="p-desc">' + p[lang].desc + "</p>" +
      '<div class="p-foot">' +
      '<span class="p-price">' + money(p.price) + (unitLabel(p) ? "<small>/" + unitLabel(p) + "</small>" : "") + "</span>" +
      '<button class="p-add" type="button" data-add="' + p.id + '" aria-label="' + t("card.add") + '">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>' +
      "</button>" +
      "</div></div></article>"
    );
  }

  function bindAdd(scope) {
    $$("[data-add]", scope || document).forEach((btn) => {
      if (btn._bound) return;
      btn._bound = true;
      btn.addEventListener("click", () => {
        addToCart(btn.dataset.add, 1);
        btn.classList.add("done");
        btn.innerHTML =
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
        setTimeout(() => {
          btn.classList.remove("done");
          btn.innerHTML =
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
        }, 1400);
      });
    });
  }

  /* ---------- home ---------- */
  function renderBest() {
    const host = $("#bestGrid");
    if (!host) return;
    const list = PRODUCTS.filter((p) => p.best).slice(0, 5);
    host.innerHTML = list.map((p) => cardHTML(p)).join("");
    bindAdd(host);
  }

  let boxSize = 6;
  let box = {};

  function boxItemPool() {
    return PRODUCTS.filter((p) => !p.unit).slice(0, 9);
  }

  function renderBoxItems() {
    const host = $("#boxItems");
    if (!host) return;
    host.innerHTML = boxItemPool()
      .map((p) => {
        const q = box[p.id] || 0;
        return (
          '<button class="bb-item" type="button" data-box="' + p.id + '" data-qty="' + q + '">' +
          '<img src="' + img(p.img, 560) + '" alt="' + p[lang].name + '" loading="lazy">' +
          '<span class="bb-n">' + p[lang].name + "</span>" +
          '<span class="bb-q">' + q + "</span>" +
          "</button>"
        );
      })
      .join("");
    $$("[data-box]", host).forEach((b) => {
      b.addEventListener("click", () => {
        const id = b.dataset.box;
        const count = Object.values(box).reduce((a, c) => a + c, 0);
        if (count >= boxSize) {
          toast(lang === "ar" ? "البوكس امتلأ — فضّيه أو كبّره" : "Box is full — empty it or size up");
          return;
        }
        box[id] = (box[id] || 0) + 1;
        renderBoxItems();
        renderBoxSummary();
      });
    });
  }

  function boxCount() {
    return Object.values(box).reduce((a, c) => a + c, 0);
  }
  function boxTotal() {
    return Object.entries(box).reduce((s, [id, q]) => s + (P(id) ? P(id).price * q : 0), 0);
  }

  function renderBoxSummary() {
    const n = $("#boxCount");
    const tot = $("#boxTotal");
    const cta = $("#boxCta");
    const clear = $("#boxClear");
    if (n) n.textContent = boxCount() + " / " + boxSize;
    if (tot) tot.textContent = money(boxTotal());
    if (cta) {
      const full = boxCount() === boxSize;
      cta.setAttribute("aria-disabled", full ? "false" : "true");
      cta.style.opacity = full ? "1" : ".55";
      cta.onclick = () => {
        if (boxCount() !== boxSize) {
          toast(lang === "ar" ? "كمّل البوكس الأول" : "Fill the box first");
          return;
        }
        const head = lang === "ar" ? "طلب بوكس من موقع لُقمة:" : "Box order from the Loqma site:";
        const lines = Object.entries(box).map(([id, q]) => "• " + P(id)[lang].name + " × " + q);
        const msg = [head, "", lines.join("\n"), "", (lang === "ar" ? "الإجمالي: " : "Total: ") + money(boxTotal()), "", lang === "ar" ? "الاسم:\nالعنوان:" : "Name:\nAddress:"].join("\n");
        window.open(waLink(msg), "_blank", "noopener");
      };
    }
    if (clear) {
      clear.onclick = () => {
        box = {};
        renderBoxItems();
        renderBoxSummary();
      };
    }
  }

  function bindBoxSwitch() {
    $$("[data-size]").forEach((b) => {
      b.addEventListener("click", () => {
        boxSize = parseInt(b.dataset.size, 10);
        $$("[data-size]").forEach((x) => x.classList.toggle("on", x === b));
        if (boxCount() > boxSize) {
          box = {};
          renderBoxItems();
        }
        renderBoxSummary();
      });
    });
  }

  /* ---------- menu page ---------- */
  const menuState = { cat: "all", q: "", sort: "default" };

  function renderMenu() {
    const host = $("#menuGrid");
    if (!host) return;
    let list = PRODUCTS.slice();
    if (menuState.cat !== "all") list = list.filter((p) => p.cat === menuState.cat);
    if (menuState.q) {
      const q = menuState.q.toLowerCase();
      list = list.filter((p) =>
        (p.ar.name + " " + p.en.name + " " + p.ar.desc + " " + p.en.desc).toLowerCase().includes(q)
      );
    }
    if (menuState.sort === "low") list.sort((a, b) => a.price - b.price);
    if (menuState.sort === "high") list.sort((a, b) => b.price - a.price);
    if (menuState.sort === "default") list.sort((a, b) => (b.best ? 1 : 0) - (a.best ? 1 : 0));

    host.innerHTML = list.map((p) => cardHTML(p)).join("");
    bindAdd(host);
    const count = $("#menuCount");
    if (count) count.textContent = list.length + " " + t("menu.count");
    const empty = $("#menuEmpty");
    if (empty) empty.hidden = list.length > 0;
    $$(".chip").forEach((c) => c.classList.toggle("on", c.dataset.cat === menuState.cat));
  }

  function bindMenu() {
    const chips = $("#chips");
    if (chips) {
      chips.innerHTML =
        '<button class="chip on" type="button" data-cat="all">' + t("menu.all") + "</button>" +
        CATS.map((c) => '<button class="chip" type="button" data-cat="' + c.id + '">' + c[lang] + "</button>").join("");
      $$(".chip", chips).forEach((c) =>
        c.addEventListener("click", () => {
          menuState.cat = c.dataset.cat;
          history.replaceState(null, "", c.dataset.cat === "all" ? "products.html" : "products.html?cat=" + c.dataset.cat);
          renderMenu();
        })
      );
    }
    const search = $("#search");
    if (search) {
      let timer;
      search.addEventListener("input", () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          menuState.q = search.value.trim();
          renderMenu();
        }, 160);
      });
    }
    const sort = $("#sort");
    if (sort) {
      sort.innerHTML =
        '<option value="default">' + t("menu.sortDefault") + "</option>" +
        '<option value="low">' + t("menu.sortLow") + "</option>" +
        '<option value="high">' + t("menu.sortHigh") + "</option>";
      sort.addEventListener("change", () => {
        menuState.sort = sort.value;
        renderMenu();
      });
    }
    const params = new URLSearchParams(location.search);
    if (params.get("cat") && CATS.some((c) => c.id === params.get("cat"))) menuState.cat = params.get("cat");
    renderMenu();
  }

  /* ---------- product page ---------- */
  let prodQty = 1;

  function renderProduct() {
    const host = $("#prodRoot");
    if (!host) return;
    const id = new URLSearchParams(location.search).get("id") || window.LOQMA_PRODUCT || "";
    const p = P(id) || PRODUCTS[0];
    document.title = p[lang].name + " — " + (lang === "ar" ? "لُقمة" : "Loqma");
    host.innerHTML =
      '<div class="prod-media"><img src="' + img(p.img) + '" alt="' + p[lang].name + '"></div>' +
      '<div class="prod-info">' +
      '<span class="p-cat">' + catName(p.cat) + "</span>" +
      "<h1>" + p[lang].name + "</h1>" +
      '<div class="prod-price">' + money(p.price) + (unitLabel(p) ? "<small> / " + unitLabel(p) + "</small>" : "") + "</div>" +
      '<p class="prod-desc">' + p[lang].desc + "</p>" +
      '<ul class="prod-meta">' + p.meta[lang].map((m) => "<li>" + m + "</li>").join("") + "</ul>" +
      '<div class="prod-buy">' +
      '<div class="qty"><button type="button" id="qDec" aria-label="-">−</button><span id="qVal">' + prodQty + '</span><button type="button" id="qInc" aria-label="+">+</button></div>' +
      '<button class="btn btn--berry" type="button" id="prodAdd">' + t("prod.add") + "</button>" +
      '<button class="btn btn--ghost" type="button" id="prodWa">' + t("prod.order") + "</button>" +
      "</div>" +
      '<p class="prod-note">' + t("prod.delivery") + "</p>" +
      "</div>";
    $("#qDec").onclick = () => {
      prodQty = Math.max(1, prodQty - 1);
      $("#qVal").textContent = prodQty;
    };
    $("#qInc").onclick = () => {
      prodQty = Math.min(50, prodQty + 1);
      $("#qVal").textContent = prodQty;
    };
    $("#prodAdd").onclick = () => addToCart(p.id, prodQty);
    $("#prodWa").onclick = () => {
      const msg =
        (lang === "ar" ? "عايز أطلب من موقع لُقمة:\n\n" : "I would like to order from Loqma:\n\n") +
        p[lang].name + " × " + prodQty + " — " + money(p.price * prodQty) +
        (lang === "ar" ? "\n\nالاسم:\nالعنوان:" : "\n\nName:\nAddress:");
      window.open(waLink(msg), "_blank", "noopener");
    };
    const rel = $("#related");
    if (rel) {
      const list = PRODUCTS.filter((x) => x.cat === p.cat && x.id !== p.id).slice(0, 4);
      const fallback = PRODUCTS.filter((x) => x.id !== p.id).slice(0, 4);
      const use = list.length ? list : fallback;
      rel.innerHTML = use.map((x) => cardHTML(x)).join("");
      bindAdd(rel);
    }
    const crumb = $("#crumbName");
    if (crumb) crumb.textContent = p[lang].name;
  }

  /* ---------- contact form ---------- */
  function bindContactForm() {
    const form = $("#contactForm");
    if (!form) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#cName").value.trim();
      const phone = $("#cPhone").value.trim();
      const type = $("#cType").value;
      const msg = $("#cMsg").value.trim();
      if (!name || !msg) {
        toast(lang === "ar" ? "اكتب اسمك ورسالتك" : "Add your name and message");
        return;
      }
      const typeLabel = $("#cType").selectedOptions[0].textContent;
      const text =
        (lang === "ar" ? "رسالة من موقع لُقمة:\n\n" : "Message from the Loqma site:\n\n") +
        (lang === "ar" ? "الاسم: " : "Name: ") + name + "\n" +
        (lang === "ar" ? "التليفون: " : "Phone: ") + (phone || "—") + "\n" +
        (lang === "ar" ? "النوع: " : "About: ") + typeLabel + "\n\n" + msg;
      window.open(waLink(text), "_blank", "noopener");
    });
  }

  /* ---------- chrome: nav, header, reveal ---------- */
  function bindChrome() {
    const burger = $("#burger");
    const mnav = $("#mobileNav");
    if (burger && mnav) {
      burger.addEventListener("click", () => {
        mnav.classList.add("open");
        document.body.classList.add("no-scroll");
      });
      $$("[data-close-nav]", mnav).forEach((b) =>
        b.addEventListener("click", () => {
          mnav.classList.remove("open");
          document.body.classList.remove("no-scroll");
        })
      );
    }
    $$("[data-lang-toggle]").forEach((b) => b.addEventListener("click", toggleLang));

    const header = $(".site-header");
    let last = window.scrollY;
    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      if (header) {
        header.classList.toggle("scrolled", y > 12);
        if (y > 320 && y > last + 6) header.classList.add("is-hidden");
        else if (y < last - 6 || y < 200) header.classList.remove("is-hidden");
      }
      last = y;
    }, { passive: true });

    const items = $$(".reveal");
    if ("IntersectionObserver" in window && items.length) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
      items.forEach((el) => io.observe(el));
    } else {
      items.forEach((el) => el.classList.add("in"));
    }
    const year = $("#year");
    if (year) year.textContent = new Date().getFullYear();
  }

  /* ---------- boot ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    applyLang();
    bindChrome();
    bindCartUI();
    bindAdd(document);
    const page = document.body.dataset.page;
    if (page === "home") {
      renderBest();
      bindBoxSwitch();
      renderBoxItems();
      renderBoxSummary();
    }
    if (page === "menu") bindMenu();
    if (page === "product") renderProduct();
    bindContactForm();
  });

  document.addEventListener("langchange", function () {
    if (document.body.dataset.page === "menu") {
      const chips = $("#chips");
      if (chips) {
        $$(".chip", chips).forEach((c) => {
          c.textContent = c.dataset.cat === "all" ? t("menu.all") : catName(c.dataset.cat);
        });
      }
      const sort = $("#sort");
      if (sort) {
        const v = sort.value;
        sort.innerHTML =
          '<option value="default">' + t("menu.sortDefault") + "</option>" +
          '<option value="low">' + t("menu.sortLow") + "</option>" +
          '<option value="high">' + t("menu.sortHigh") + "</option>";
        sort.value = v;
      }
    }
  });
})();
