(function seoPanelRuntimeBootstrap(mountConsent                             ) {
                                                                                                  
                      
                  
                        
                      
                                                
                                                                                   
                       
    
                   
                                       
                   
                                    
                                   
                             
                             
                                    
                               
      
    
                                  
                          
                                        
                                                                                     
                                                                   
                                                                         
    

  const trackingWindow = window                  ;
  let manifest                  = null;
  let busy = false;
  let lastPath = "";
  let lastGoogleTrackedPath = "";
  let lastMetaTrackedPath = "";
  let lastGreenSenderTrackedPath = "";
  let lastGoogleConsent = "";
  const loaded = new Set        ();
  const loadedTrackingCategories = new Set                           ();

  const normalize = (value        ) => value === "/" ? "/" : `/${value.replace(/^\/+|\/+$/g, "")}`;

  function readPreferences() {
    try {
      const saved = JSON.parse(localStorage.getItem("mh_cookie_consent_v2") || "null")     
                         
                           
                                              
              ;
      if (saved?.version === 2 && saved.expiresAt && new Date(saved.expiresAt).getTime() > Date.now()) {
        return saved.preferences || {};
      }
    } catch {
      // Try the compatibility record used by the newer MH banner.
    }
    try {
      return JSON.parse(localStorage.getItem("cookiePreferences") || "{}")                           ;
    } catch {
      return {};
    }
  }

  function allowed(category                           ) {
    return readPreferences()[category] === true;
  }

  function googleMarketingAllowed() {
    return allowed("marketing") && [manifest?.integrations.googleTagManager, manifest?.integrations.googleAds]
      .some(integration => integration?.enabled && integration.id && integration.consentCategory === "marketing");
  }

  function externalScript(key        , source        ) {
    if (loaded.has(key) || document.querySelector(`script[data-seo-integration="${CSS.escape(key)}"]`)) return;
    const script = document.createElement("script");
    script.async = true;
    script.src = source;
    script.dataset.seoIntegration = key;
    document.head.append(script);
    loaded.add(key);
  }

  function initializeGoogleConsent() {
    trackingWindow.dataLayer ||= [];
    // Google consumes command messages as Arguments objects, not Arrays.
    trackingWindow.gtag ||= function () { trackingWindow.dataLayer?.push(arguments); };
    if (loaded.has("google-consent-default")) return;
    trackingWindow.gtag("consent", "default", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "denied"
    });
    loaded.add("google-consent-default");
  }

  function activateGoogleTag(integration             ) {
    initializeGoogleConsent();
    const analytics = allowed("analytics");
    const marketing = googleMarketingAllowed();
    const consent = {
      analytics_storage: analytics ? "granted" : "denied",
      ad_storage: marketing ? "granted" : "denied",
      ad_user_data: marketing ? "granted" : "denied",
      ad_personalization: marketing ? "granted" : "denied"
    };
    const consentKey = JSON.stringify(consent);
    if (consentKey !== lastGoogleConsent) {
      trackingWindow.gtag?.("consent", "update", consent);
      lastGoogleConsent = consentKey;
    }
    if (!integration.enabled || !integration.id || !allowed(integration.consentCategory)) return;
    loadedTrackingCategories.add(integration.consentCategory);
    if (integration.id.startsWith("GTM-")) {
      if (!loaded.has(`gtm-${integration.id}`)) trackingWindow.dataLayer?.push({ "gtm.start": Date.now(), event: "gtm.js" });
      externalScript(`gtm-${integration.id}`, `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(integration.id)}`);
      return;
    }
    externalScript("google-tag", `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(integration.id)}`);
    if (!loaded.has(`google-config-${integration.id}`)) {
      trackingWindow.gtag?.("js", new Date());
      trackingWindow.gtag?.("config", integration.id, { anonymize_ip: true, send_page_view: false });
      loaded.add(`google-config-${integration.id}`);
    }
  }

  function activateMeta(integration             ) {
    if (!integration.enabled || !integration.id || !allowed("marketing")) return;
    loadedTrackingCategories.add("marketing");
    if (!trackingWindow.fbq) {
      const pixel = ((...args           ) => pixel.queue?.push(args))                                      ;
      pixel.queue = [];
      pixel.loaded = true;
      trackingWindow.fbq = pixel;
      externalScript("meta-pixel", "https://connect.facebook.net/en_US/fbevents.js");
    }
    if (!loaded.has(`meta-config-${integration.id}`)) {
      trackingWindow.fbq?.("init", integration.id);
      loaded.add(`meta-config-${integration.id}`);
    }
  }

  function activateClarity(integration             ) {
    if (!integration.enabled || !integration.id || !allowed("analytics")) return;
    loadedTrackingCategories.add("analytics");
    if (!trackingWindow.clarity) {
      const clarity = ((...args           ) => clarity.q?.push(args))                                          ;
      clarity.q = [];
      trackingWindow.clarity = clarity;
    }
    trackingWindow.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
    externalScript(`clarity-${integration.id}`, `https://www.clarity.ms/tag/${encodeURIComponent(integration.id)}`);
  }

  function activateGreenSender(integration             ) {
    if (!integration.enabled || !allowed("marketing")) return;
    const key = "greensender";
    loadedTrackingCategories.add("marketing");
    function track() {
      if (!allowed("marketing") || !trackingWindow.am) return;
      if (!loaded.has("greensender-config")) {
        trackingWindow.am.create(integration.id);
        loaded.add("greensender-config");
      }
      const currentPath = normalize(location.pathname);
      if (currentPath === lastGreenSenderTrackedPath) return;
      lastGreenSenderTrackedPath = currentPath;
      trackingWindow.am.send("pageview");
      // The provider installs exit tracking after each pageview. Respect a
      // withdrawal before the shared consent handler reloads the document.
      const beforeUnload = window.onbeforeunload;
      const unload = window.onunload;
      if (beforeUnload) window.onbeforeunload = event => allowed("marketing") ? beforeUnload.call(window, event) : undefined;
      if (unload) window.onunload = event => { if (allowed("marketing")) unload.call(window, event); };
    }
    if (loaded.has(key)) {
      track();
      return;
    }
    loaded.add(key);
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://analytics.greensender.pl/scripts/js/am.js";
    script.dataset.seoIntegration = key;
    script.onload = track;
    document.head.append(script);
  }

  function activateIntegrations() {
    if (!manifest?.integrations) return;
    const integrations = manifest.integrations;
    activateGoogleTag(integrations.googleTagManager);
    activateGoogleTag(integrations.googleAnalytics);
    activateGoogleTag(integrations.googleAds);
    activateMeta(integrations.metaPixel);
    activateClarity(integrations.microsoftClarity);
    activateGreenSender(integrations.greenSender);
    const currentPath = normalize(location.pathname);
    if (
      currentPath !== lastGoogleTrackedPath &&
      integrations.googleAnalytics.enabled &&
      integrations.googleAnalytics.id &&
      allowed("analytics")
    ) {
      trackingWindow.gtag?.("event", "page_view", { page_path: currentPath });
      lastGoogleTrackedPath = currentPath;
    }
    if (
      currentPath !== lastMetaTrackedPath &&
      integrations.metaPixel.enabled &&
      integrations.metaPixel.id &&
      allowed("marketing")
    ) {
      trackingWindow.fbq?.("track", "PageView");
      lastMetaTrackedPath = currentPath;
    }
  }

  function handleConsentChange() {
    const preferences = readPreferences();
    const analyticsWithdrawn = loadedTrackingCategories.has("analytics") && preferences.analytics !== true;
    const marketingWithdrawn = loadedTrackingCategories.has("marketing") && preferences.marketing !== true;
    if (analyticsWithdrawn || marketingWithdrawn) {
      trackingWindow.gtag?.("consent", "update", {
        analytics_storage: preferences.analytics === true ? "granted" : "denied",
        ad_storage: googleMarketingAllowed() ? "granted" : "denied",
        ad_user_data: googleMarketingAllowed() ? "granted" : "denied",
        ad_personalization: googleMarketingAllowed() ? "granted" : "denied"
      });
      if (analyticsWithdrawn) trackingWindow.clarity?.("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" });
      location.reload();
      return;
    }
    activateIntegrations();
  }

  function setMeta(attribute                     , key        , value        ) {
    let element = document.head.querySelector                 (`meta[${attribute}="${CSS.escape(key)}"]`);
    if (!value) {
      element?.remove();
      return;
    }
    if (!element) {
      element = document.createElement("meta");
      element.setAttribute(attribute, key);
      document.head.append(element);
    }
    if (element.content !== value) element.content = value;
  }

  function apply() {
    if (!manifest || busy) return;
    const key = normalize(location.pathname);
    const page = manifest.pages[key];
    if (!page) return;
    busy = true;
    try {
      if (page.title && document.title !== page.title) document.title = page.title;
      setMeta("name", "description", page.description);
      setMeta("name", "robots", `${page.robots.index ? "index" : "noindex"}, ${page.robots.follow ? "follow" : "nofollow"}`);
      let canonical = document.head.querySelector                 ('link[rel="canonical"]');
      if (page.canonical) {
        if (!canonical) {
          canonical = document.createElement("link");
          canonical.rel = "canonical";
          document.head.append(canonical);
        }
        if (canonical.href !== page.canonical) canonical.href = page.canonical;
      } else canonical?.remove();
      setMeta("property", "og:title", page.openGraph.title);
      setMeta("property", "og:description", page.openGraph.description);
      setMeta("property", "og:image", page.openGraph.image);
      setMeta("property", "og:type", page.openGraph.type);
      setMeta("property", "og:url", page.canonical);
      const schemaValue = JSON.stringify(page.schemas || []);
      const schemaScripts = [...document.head.querySelectorAll                   ('script[type="application/ld+json"]')];
      const ownSchema = schemaScripts.find((script) => script.hasAttribute("data-seo-panel-runtime-schema"));
      if (ownSchema?.dataset.value !== schemaValue || schemaScripts.some((script) => script !== ownSchema)) {
        schemaScripts.forEach((script) => script.remove());
        if (page.schemas?.length) {
          const script = document.createElement("script");
          script.type = "application/ld+json";
          script.dataset.seoPanelRuntimeSchema = "";
          script.dataset.value = schemaValue;
          script.text = schemaValue;
          document.head.append(script);
        }
      }
      lastPath = key;
      activateIntegrations();
    } finally {
      busy = false;
    }
  }

  const schedule = () => queueMicrotask(apply);
  fetch("/mhzima/seo-managed.json", { cache: "no-store" })
    .then((response) => {
      if (!response.ok) throw new Error(String(response.status));
      return response.json()                     ;
    })
    .then((value) => {
      manifest = value;
      // Site-owned integration, retained when the SEO panel republishes its
      // existing configuration. The public account ID comes from the owner.
      manifest.integrations.greenSender = { enabled: true, id: "DMS6AB259838BB8A", consentCategory: "marketing" };
      initializeGoogleConsent();
      apply();
      new MutationObserver(schedule).observe(document.head, { childList: true, subtree: true, attributes: true });
      addEventListener("popstate", schedule);
      addEventListener("mh-cookie-consent-updated", handleConsentChange);
      addEventListener("mazury:consent-updated", handleConsentChange);
      addEventListener("storage", (event) => {
        if (event.key === "mh_cookie_consent_v2" || event.key === "cookiePreferences") handleConsentChange();
      });
      mountConsent(manifest.integrations);
      setInterval(() => {
        if (normalize(location.pathname) !== lastPath) apply();
      }, 500);
    })
    .catch(() => undefined);
})(function installConsentBanner(integrations                                                                           ) {
  const key = "mh_cookie_consent_v2";
  if (document.getElementById("mh-consent-panel")) return;
  const analytics = Object.values(integrations).some(i => i.enabled && i.id && i.consentCategory === "analytics");
  const marketing = Object.values(integrations).some(i => i.enabled && i.id && i.consentCategory === "marketing");
  const texts = {
    pl: {
      title: "Ustawienia prywatności", intro: "Niezbędne ustawienia zapewniają działanie strony. Ty decydujesz o mapach i opcjonalnych narzędziach opisanych poniżej.",
      necessary: "Niezbędne i funkcjonalne", necessaryDesc: "Zapamiętują zgodę, język, motyw i ustawienia dostępności. Zawsze aktywne.",
      externalMedia: "Mapy Google", externalMediaDesc: "Wyświetlają mapy. Po włączeniu Google otrzyma dane techniczne, np. adres IP.",
      analytics: "Analityka", analyticsDesc: "Google Tag Manager i Microsoft Clarity pomagają mierzyć ruch oraz analizować korzystanie ze strony, w tym mapy kliknięć i nagrania sesji. Uruchomimy je tylko za Twoją zgodą.",
      marketing: "Marketing", marketingDesc: "DMSales (GreenSender) rejestruje odwiedziny i aktywność na stronie do celów marketingowych. Uruchomimy go tylko za Twoją zgodą.",
      save: "Zapisz wybór", accept: "Akceptuj opcjonalne", decline: "Tylko niezbędne", close: "Zamknij", privacy: "Polityka prywatności", error: "Nie udało się zapisać wyboru w przeglądarce. Narzędzia nie zostały włączone."
    },
    en: {
      title: "Privacy settings", intro: "Essential settings keep the site working. You choose whether to enable maps and the optional tools described below.",
      necessary: "Essential and functional", necessaryDesc: "Remember consent, language, theme and accessibility settings. Always active.",
      externalMedia: "Google Maps", externalMediaDesc: "Displays maps. When enabled, Google receives technical data such as your IP address.",
      analytics: "Analytics", analyticsDesc: "Google Tag Manager and Microsoft Clarity help measure traffic and analyse site usage, including click maps and session recordings. They load only with your consent.",
      marketing: "Marketing", marketingDesc: "DMSales (GreenSender) records visits and activity on this site for marketing purposes. It loads only with your consent.",
      save: "Save selection", accept: "Accept optional", decline: "Essential only", close: "Close", privacy: "Privacy policy", error: "Your choice could not be saved in this browser. The tools were not enabled."
    },
    de: {
      title: "Datenschutzeinstellungen", intro: "Notwendige Einstellungen sichern die Funktion der Website. Sie entscheiden über Karten und die unten beschriebenen optionalen Dienste.",
      necessary: "Notwendig und funktional", necessaryDesc: "Speichert Einwilligung, Sprache, Design und Barrierefreiheit. Immer aktiv.",
      externalMedia: "Google Maps", externalMediaDesc: "Zeigt Karten an. Google erhält nach Aktivierung technische Daten wie Ihre IP-Adresse.",
      analytics: "Analyse", analyticsDesc: "Google Tag Manager und Microsoft Clarity messen Besuche und analysieren die Nutzung, einschließlich Klickkarten und Sitzungsaufzeichnungen. Nur mit Ihrer Einwilligung.",
      marketing: "Marketing", marketingDesc: "DMSales (GreenSender) erfasst Besuche und Aktivitäten auf dieser Website für Marketingzwecke. Nur mit Ihrer Einwilligung.",
      save: "Auswahl speichern", accept: "Optionale akzeptieren", decline: "Nur notwendige", close: "Schließen", privacy: "Datenschutzerklärung", error: "Ihre Auswahl konnte nicht gespeichert werden. Die Dienste wurden nicht aktiviert."
    },
    lt: {
      title: "Privatumo nustatymai", intro: "Būtini nustatymai užtikrina svetainės veikimą. Jūs pasirenkate, ar įjungti žemėlapius ir toliau aprašytus įrankius.",
      necessary: "Būtini ir funkciniai", necessaryDesc: "Įsimena sutikimą, kalbą, temą ir prieinamumo nustatymus. Visada aktyvūs.",
      externalMedia: "Google Maps", externalMediaDesc: "Rodo žemėlapius. Įjungus „Google“ gauna techninius duomenis, pvz., IP adresą.",
      analytics: "Analitika", analyticsDesc: "„Google Tag Manager“ ir „Microsoft Clarity“ matuoja lankomumą ir analizuoja naudojimą, įskaitant paspaudimų žemėlapius bei sesijų įrašus. Tik gavus jūsų sutikimą.",
      marketing: "Rinkodara", marketingDesc: "„DMSales“ („GreenSender“) registruoja apsilankymus ir veiklą šioje svetainėje rinkodaros tikslais. Tik gavus jūsų sutikimą.",
      save: "Išsaugoti pasirinkimą", accept: "Priimti pasirenkamus", decline: "Tik būtini", close: "Uždaryti", privacy: "Privatumo politika", error: "Nepavyko išsaugoti pasirinkimo. Įrankiai nebuvo įjungti."
    },
    cs: {
      title: "Nastavení soukromí", intro: "Nezbytná nastavení zajišťují fungování webu. Vy rozhodujete o mapách a níže popsaných volitelných nástrojích.",
      necessary: "Nezbytné a funkční", necessaryDesc: "Pamatují si souhlas, jazyk, motiv a nastavení přístupnosti. Vždy aktivní.",
      externalMedia: "Mapy Google", externalMediaDesc: "Zobrazují mapy. Po zapnutí Google obdrží technické údaje, například IP adresu.",
      analytics: "Analytika", analyticsDesc: "Google Tag Manager a Microsoft Clarity měří návštěvnost a analyzují používání, včetně map kliknutí a záznamů návštěv. Pouze s vaším souhlasem.",
      marketing: "Marketing", marketingDesc: "DMSales (GreenSender) zaznamenává návštěvy a aktivitu na tomto webu pro marketingové účely. Pouze s vaším souhlasem.",
      save: "Uložit výběr", accept: "Přijmout volitelné", decline: "Pouze nezbytné", close: "Zavřít", privacy: "Zásady ochrany soukromí", error: "Výběr se nepodařilo uložit. Nástroje nebyly zapnuty."
    }
  };
  function read() {
    try {
      const record = JSON.parse(localStorage.getItem(key) || "null");
      return record?.version === 2 && new Date(record.expiresAt).getTime() > Date.now() ? record : null;
    } catch { return null; }
  }
  function language() {
    let lang = document.documentElement.lang.split("-")[0];
    try { lang = localStorage.getItem("mazury_lang") || lang; } catch { /* use document language */ }
    return texts[lang                      ] || texts.en;
  }
  const style = document.createElement("style");
  // Only the legacy cookie banner has this class combination in the LH export.
  // Its React-owned DOM stays intact, but there is one visible consent UI.
  style.textContent = `
    .fixed.bottom-4.left-4.right-4.md\\:max-w-lg { display:none!important }
    #mh-consent-panel { position:fixed;bottom:24px;right:24px;width:480px;max-width:calc(100vw - 32px);max-height:calc(100dvh - 32px);overflow:auto;z-index:2147483000;padding:24px;border:1px solid #cbd5e1;border-radius:20px;background:#fff;color:#0f172a;box-shadow:0 16px 48px #0f172a33;font:14px/1.5 system-ui,sans-serif;box-sizing:border-box; }
    #mh-consent-panel[hidden] { display:none!important }
    #mh-consent-panel h2 { font-size:20px;font-weight:650;margin:0 28px 12px 0;color:inherit }
    #mh-consent-panel p { margin:0 0 14px }
    #mh-consent-panel label { display:flex;gap:14px;align-items:flex-start;margin:10px 0;padding:12px;background:#f1f5f9;border-radius:10px;cursor:pointer }
    #mh-consent-panel label span { flex:1;min-width:0 }
    #mh-consent-panel strong { display:block;font-weight:650 }
    #mh-consent-panel small { display:block;font-size:12px;color:#475569;margin-top:3px }
    #mh-consent-panel input { flex:none;width:20px;height:20px;margin-top:4px;accent-color:#fbbf24;-webkit-appearance:none;appearance:none;display:grid;place-content:center;border:1px solid #94a3b8;border-radius:3px;background:transparent;opacity:1;cursor:pointer }
    #mh-consent-panel input:checked { background:#fbbf24;border-color:#fbbf24 }
    #mh-consent-panel input:checked::after { content:"";width:5px;height:10px;border:solid #0f172a;border-width:0 2px 2px 0;transform:translateY(-1px) rotate(45deg) }
    #mh-consent-panel input:disabled { cursor:default }
    #mh-consent-panel .mh-actions { display:flex;flex-wrap:wrap;gap:8px;margin-top:16px }
    #mh-consent-panel button { cursor:pointer;border:1px solid #94a3b8;border-radius:8px;padding:10px 12px;font:600 13px/1.4 system-ui;background:#fff;color:#0f172a;min-height:42px;flex:1 }
    #mh-consent-panel .mh-save { background:#fbbf24;color:#0f172a;border-color:#fbbf24 }
    #mh-consent-panel .mh-close { position:absolute;right:12px;top:12px;border:0;font-size:22px;padding:2px 10px }
    #mh-consent-panel a { color:#92400e;text-decoration:underline }
    #mh-consent-panel :focus-visible { outline:3px solid #2563eb;outline-offset:3px }
    .dark #mh-consent-panel { background:#0f172a;color:#f8fafc;border-color:#475569 }
    .dark #mh-consent-panel label { background:#1e293b }
    .dark #mh-consent-panel small { color:#cbd5e1 }
    .dark #mh-consent-panel a { color:#fbbf24 }
    @media(max-width:520px) { #mh-consent-panel { bottom:16px;right:16px;padding:18px } #mh-consent-panel .mh-actions { flex-direction:column } }
  `;
  const panel = document.createElement("section");
  panel.id = "mh-consent-panel";
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-modal", "false");
  panel.setAttribute("aria-labelledby", "mh-consent-title");
  let returnFocus                     = null;
  const fields                                   = {};
  const translations                                         = [];
  let renderedLanguage                         = null;
  function bind(element             , name                       , attribute         ) {
    const update = (text                 ) => {
      if (attribute) element.setAttribute(attribute, text[name]);
      else element.textContent = text[name];
    };
    translations.push(update);
    update(language());
  }
  function translate() {
    const text = language();
    if (panel.hidden || renderedLanguage === text) return;
    for (const update of translations) update(text);
    panel.lang = Object.keys(texts).find(code => texts[code                      ] === text) || "en";
    renderedLanguage = text;
  }
  function attach() {
    if (!style.isConnected) document.body.append(style);
    if (!panel.isConnected) document.body.append(panel);
  }
  function close() {
    panel.hidden = true;
    if (returnFocus?.isConnected) returnFocus.focus();
  }
  function show(focus = false) {
    attach();
    const t = language();
    const record = read();
    const preferences = record?.preferences || {};
    translations.length = 0;
    renderedLanguage = null;
    panel.replaceChildren();
    const title = document.createElement("h2"); title.id = "mh-consent-title"; title.textContent = t.title; panel.append(title);
    const intro = document.createElement("p"); intro.textContent = t.intro; panel.append(intro);
    bind(title, "title"); bind(intro, "intro");
    if (record) {
      const button = document.createElement("button"); button.type = "button"; button.className = "mh-close"; button.textContent = "×"; button.setAttribute("aria-label", t.close); button.onclick = close; panel.append(button);
      bind(button, "close", "aria-label");
    }
    const categories = ["necessary", "externalMedia", ...(analytics ? ["analytics"] : []), ...(marketing ? ["marketing"] : [])]         ;
    for (const name of categories) {
      const label = document.createElement("label");
      const span = document.createElement("span");
      const strong = document.createElement("strong"); strong.textContent = t[name                  ];
      const small = document.createElement("small"); small.id = `mh-consent-${name}-description`; small.textContent = t[`${name}Desc`                  ];
      bind(strong, name                  ); bind(small, `${name}Desc`                  );
      span.append(strong, small);
      const input = document.createElement("input"); input.type = "checkbox"; input.name = name; input.checked = name === "necessary" || preferences[name] === true; input.disabled = name === "necessary";
      input.setAttribute("aria-label", strong.textContent); input.setAttribute("aria-describedby", small.id);
      bind(input, name                  , "aria-label");
      fields[name] = input; label.append(span, input); panel.append(label);
    }
    const link = document.createElement("a"); link.href = "/polityka-prywatnosci/"; link.textContent = t.privacy; panel.append(link);
    bind(link, "privacy");
    const error = document.createElement("p"); error.setAttribute("role", "alert"); error.hidden = true;
    bind(error, "error");
    function save(mode                             ) {
      const chosen = (name        , enabled         ) => enabled && (mode === "all" || (mode === "selected" && fields[name]?.checked === true));
      const now = new Date();
      const value = { version: 2, savedAt: now.toISOString(), expiresAt: new Date(now.getTime() + 31536000000).toISOString(), preferences: {
        necessary: true, externalMedia: chosen("externalMedia", true), analytics: chosen("analytics", analytics), marketing: chosen("marketing", marketing)
      } };
      try { localStorage.setItem(key, JSON.stringify(value)); }
      catch { error.hidden = false; error.textContent = language().error; return; }
      close();
      window.dispatchEvent(new CustomEvent("mh-cookie-consent-updated", { detail: value }));
    }
    const actions = document.createElement("div"); actions.className = "mh-actions";
    for (const [mode, text] of [["none", t.decline], ["selected", t.save], ["all", t.accept]]         ) {
      const button = document.createElement("button"); button.type = "button"; button.textContent = text; if (mode === "selected") button.className = "mh-save"; button.onclick = () => save(mode); actions.append(button);
      bind(button, mode === "none" ? "decline" : mode === "selected" ? "save" : "accept");
    }
    panel.append(actions, error); panel.hidden = false;
    translate();
    if (focus) { returnFocus = document.activeElement               ; title.tabIndex = -1; title.focus(); }
  }
  // Capture avoids opening the old map-only React dialog as well.
  window.addEventListener("mh-cookie-consent-open", event => { event.stopImmediatePropagation(); show(true); }, true);
  panel.addEventListener("keydown", event => { if (event.key === "Escape" && read()) { event.preventDefault(); close(); } });
  window.addEventListener("storage", event => { if (event.key === key && !panel.hidden) show(); });
  window.addEventListener("storage", event => { if (event.key === "mazury_lang" || event.key === null) translate(); });
  // The production React language selector writes localStorage without emitting
  // an event in this tab. Refresh labels only; preserve draft checks and focus.
  setInterval(translate, 250);
  attach();
  // Next hydrates the exported body; keep our independently-owned UI attached.
  new MutationObserver(() => { attach(); }).observe(document.body, { childList: true });
  setTimeout(() => {
    const record = read();
    if (!record || (analytics && typeof record.preferences?.analytics !== "boolean") || (marketing && typeof record.preferences?.marketing !== "boolean")) show();
  }, 1800);
});
(function installMobileLanguageStyles() {
  if (document.getElementById('mh-mobile-language-style')) return;
  var style = document.createElement('style');
  style.id = 'mh-mobile-language-style';
  style.textContent = `
@media (max-width: 1279px) {
  nav > div > div > div.hidden:has(> div > button[title="Polski"], > div > button[title="English"], > div > button[title="Deutsch"], > div > button[title="Lietuvių"], > div > button[title="Čeština"]) {
    display: flex;
  }
  nav > div > div > div.hidden:has(> div > button[title="Polski"], > div > button[title="English"], > div > button[title="Deutsch"], > div > button[title="Lietuvių"], > div > button[title="Čeština"]) > :not(div:has(> button[title="Polski"], > button[title="English"], > button[title="Deutsch"], > button[title="Lietuvių"], > button[title="Čeština"])) {
    display: none;
  }
}
@media (max-width: 639px) {
  nav > div > a:has(> img[alt="Mazury.Holiday"]) {
    max-width: calc(100vw - 240px);
  }
  nav > div > div > div:has(> button[aria-label="Toggle menu"]) {
    gap: 4px;
  }
  nav > div > div > div > button[aria-label="Toggle menu"] {
    margin-left: 0;
  }
  nav > div > div > div.hidden > div:has(> button[title="Polski"], > button[title="English"], > button[title="Deutsch"], > button[title="Lietuvių"], > button[title="Čeština"]) > div.absolute {
    right: auto;
    left: -40px;
  }
}
`;
  document.head.appendChild(style);
})();
