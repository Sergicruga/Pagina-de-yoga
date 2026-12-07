const storageKey = "luma-yoga-prototype";
const checkoutStorageKey = "reset-checkout-return";

const seedItems = [];
const legacySampleItemIds = new Set(["item-1", "item-2", "item-3", "item-4"]);

const seedUsers = [];
const legacySampleUserEmails = new Set(["alumna@demo.com", "premium@demo.com", "profesora@demo.com"]);

const commercialOffers = [
  {
    code: "challenge-21",
    title: "Reto 21 dias: Compromiso contigo",
    description: "Un recorrido guiado de 21 dias para sostener tu practica y tu compromiso personal.",
    price: 60,
    accessDays: 30,
    type: "pack",
    category: "Retos",
    includedInSubscription: false
  },
  {
    code: "meditation-7",
    title: "Pack 7 dias de meditacion",
    description: "Siete meditaciones para crear una semana de practica a tu ritmo.",
    price: 25,
    accessDays: 21,
    type: "pack",
    category: "Meditacion",
    includedInSubscription: false
  },
  {
    code: "meditation-14",
    title: "Pack 14 dias de meditacion",
    description: "Catorce meditaciones para profundizar en una rutina de calma y presencia.",
    price: 39,
    accessDays: 30,
    type: "pack",
    category: "Meditacion",
    includedInSubscription: false
  },
  {
    code: "conscious-breathing",
    title: "Pack respiraciones conscientes",
    description: "Practicas de respiracion para regular la energia, volver al cuerpo y recuperar el foco.",
    price: 20,
    accessDays: 30,
    type: "pack",
    category: "Respiracion",
    includedInSubscription: false
  },
  {
    code: "recorded-classes-5",
    title: "Bono 5 clases grabadas",
    description: "Cinco clases grabadas para practicar cuando quieras durante el periodo de acceso.",
    price: null,
    accessDays: 0,
    expectedVideoCount: 5,
    type: "pack",
    category: "Yoga",
    includedInSubscription: false
  },
  {
    code: "recorded-classes-10",
    title: "Bono 10 clases grabadas",
    description: "Diez clases grabadas para practicar cuando quieras durante el periodo de acceso.",
    price: null,
    accessDays: 0,
    expectedVideoCount: 10,
    type: "pack",
    category: "Yoga",
    includedInSubscription: false
  },
  {
    code: "live-class",
    title: "Clase en directo",
    description: "Una practica en directo con Miriam. Gratuita para personas con una suscripcion activa.",
    price: 10,
    accessDays: 0,
    type: "live",
    category: "Directos",
    includedInSubscription: true
  }
];

const serviceDetails = {
  yoga: {
    eyebrow: "Clases online",
    title: "Yoga online a tu ritmo",
    intro: "Practicas guiadas para moverte con seguridad desde casa, elegir el nivel adecuado y construir una rutina que puedas mantener.",
    image: "assets/hero-yoga.png",
    imageAlt: "Estudio luminoso preparado para una clase de yoga",
    libraryTitle: "Clases de yoga disponibles",
    categories: ["Yoga"],
    facts: [
      ["Que encontraras", "Clases organizadas por nivel, duracion y objetivo para elegir sin perder tiempo."],
      ["Para quien", "Para personas que empiezan, retoman la practica o quieren avanzar con una guia clara."],
      ["Como practicar", "Elige una sesion, prepara tu esterilla y sigue el video desde cualquier dispositivo."]
    ]
  },
  meditacion: {
    eyebrow: "Calma y respiracion",
    title: "Meditaciones para cada momento",
    intro: "Audios breves y sesiones guiadas para descansar, recuperar el foco y volver al cuerpo cuando necesitas bajar el ritmo.",
    image: "assets/hero-yoga.png",
    imageAlt: "Sala tranquila preparada para meditacion y respiracion",
    libraryTitle: "Audios y practicas de calma",
    categories: ["Meditacion", "Respiracion", "Relajacion"],
    facts: [
      ["Que encontraras", "Meditaciones, respiraciones y relajaciones con objetivos y duraciones diferentes."],
      ["Para quien", "Para quienes buscan dormir mejor, reducir tension o crear pequenos momentos de pausa."],
      ["Como practicar", "Solo necesitas auriculares y unos minutos; puedes escuchar cada audio donde estes."]
    ]
  },
  premium: {
    eyebrow: "Contenido exclusivo",
    title: "Premium con libertad para elegir",
    intro: "Accede sin limites a meditaciones y clases mediante suscripcion, o elige un reto, pack o clase concreta con una compra unica.",
    image: "assets/profesora-provisional.png",
    imageAlt: "Profesora de yoga en un estudio luminoso",
    libraryTitle: "Contenido premium destacado",
    premiumOnly: true,
    facts: [
      ["Suscripcion", "Acceso ilimitado a meditaciones y clases mientras el plan este activo."],
      ["Compra individual", "Elige una clase, reto o pack y consulta claramente su periodo de acceso."],
      ["Vista previa", "Reproduce el trailer antes de decidir que contenido encaja mejor contigo."]
    ]
  }
};

const defaultSiteContent = {
  brandingVersion: 2,
  heroTitle: "Reset de Conciencia",
  heroDescription: "Un espacio para volver al cuerpo, respirar con calma y practicar a tu ritmo mediante clases de yoga, meditaciones y audios guiados.",
  teacherPhotoCustom: false,
  teacherPhotoUrl: "",
  teacherPhotoStoragePath: "",
  teacherSlides: [
    {
      title: "Hola, soy Miriam",
      description: "Acompano a personas que quieren cuidarse con una practica cercana, sencilla y respetuosa con su propio ritmo."
    },
    {
      title: "Una practica que se adapta a ti",
      description: "Cada clase incluye opciones claras para que puedas avanzar con confianza, tengas experiencia previa o estes empezando."
    },
    {
      title: "Movimiento, respiracion y descanso",
      description: "Encontraras yoga, meditaciones y ejercicios de respiracion pensados para integrar el bienestar en tu vida cotidiana."
    }
  ],
  about: {
    photoLabel: "Miriam",
    eyebrow: "La profesora",
    title: "Yoga, respiracion y bienestar con cercania",
    lead: "Soy Miriam y acompano a personas que quieren cuidarse mediante una practica consciente, cercana y respetuosa con su propio ritmo.",
    body: "En este espacio encontraras propuestas para moverte, respirar y crear momentos de calma que puedas integrar en tu vida cotidiana.",
    stats: [
      { value: "Yoga", label: "movimiento consciente" },
      { value: "Respira", label: "practicas de calma" },
      { value: "Online", label: "desde donde estes" }
    ],
    methods: [
      { title: "Practica amable", description: "Sesiones pensadas para volver al cuerpo sin exigencia, con progresiones claras y opciones sencillas." },
      { title: "Respiracion y calma", description: "Audios y ejercicios breves para regular energia, descansar mejor y sostener una rutina realista." },
      { title: "Contenido premium", description: "Una biblioteca privada para alumnas que quieren seguir practicando con acompanamiento constante." }
    ],
    libraryEyebrow: "Libros y reflexiones",
    libraryTitle: "Un espacio para compartir con calma",
    libraryDescription: "Textos, libros y pensamientos de la profesora para seguir acompanando la practica dentro y fuera de la esterilla.",
    ctaEyebrow: "Empieza a practicar",
    ctaTitle: "Descubre las clases y contenidos disponibles",
    ctaButtonText: "Ver contenido"
  },
  contact: {
    eyebrow: "Contacto",
    title: "Reserva y dudas",
    intro: "Escribeme para resolver tus dudas o encontrar la practica que mejor encaja contigo.",
    phone: "",
    whatsapp: ""
  },
  services: {
    yoga: {
      cardTitle: "Yoga online",
      cardDescription: "Videos organizados por nivel, duracion y objetivo.",
      detailTitle: serviceDetails.yoga.title,
      detailIntro: serviceDetails.yoga.intro
    },
    meditacion: {
      cardTitle: "Meditacion",
      cardDescription: "Audios para descanso, foco, respiracion y calma.",
      detailTitle: serviceDetails.meditacion.title,
      detailIntro: serviceDetails.meditacion.intro
    },
    premium: {
      cardTitle: "Premium",
      cardDescription: "Contenido privado para alumnas con acceso activo.",
      detailTitle: serviceDetails.premium.title,
      detailIntro: serviceDetails.premium.intro
    }
  }
};

const supabaseMediaBucket = "lesson-media";
const state = loadState();

const views = [...document.querySelectorAll("[data-view]")];
const navLinks = [...document.querySelectorAll(".main-nav a")];
const authDialog = document.querySelector("#authDialog");
const authForm = document.querySelector("#authForm");
const forgotPasswordButton = document.querySelector("#forgotPasswordButton");
const passwordRecoveryDialog = document.querySelector("#passwordRecoveryDialog");
const passwordRecoveryForm = document.querySelector("#passwordRecoveryForm");
const closeAuthButton = document.querySelector("#closeAuthButton");
const deleteUserDialog = document.querySelector("#deleteUserDialog");
const deleteUserForm = document.querySelector("#deleteUserForm");
const closeDeleteUserButton = document.querySelector("#closeDeleteUserButton");
const cancelDeleteUserButton = document.querySelector("#cancelDeleteUserButton");
const deleteUserSummary = document.querySelector("#deleteUserSummary");
const deleteUserPassword = document.querySelector("#deleteUserPassword");
const deleteUserStatus = document.querySelector("#deleteUserStatus");
const confirmDeleteUserButton = document.querySelector("#confirmDeleteUserButton");
const loginButton = document.querySelector("#loginButton");
const registerButton = document.querySelector("#registerButton");
const logoutButton = document.querySelector("#logoutButton");
const contentGrid = document.querySelector("#contentGrid");
const aboutContentGrid = document.querySelector("#aboutContentGrid");
const dashboardGrid = document.querySelector("#dashboardGrid");
const typeFilter = document.querySelector("#typeFilter");
const categoryFilter = document.querySelector("#categoryFilter");
const contentForm = document.querySelector("#contentForm");
const contentFormTitle = document.querySelector("#contentFormTitle");
const contentSubmitButton = document.querySelector("#contentSubmitButton");
const cancelEditButton = document.querySelector("#cancelEditButton");
const profileForm = document.querySelector("#profileForm");
const adminRows = document.querySelector("#adminContentRows");
const userRows = document.querySelector("#userRows");
const toast = document.querySelector("#toast");
const authModeToggle = document.querySelector("#authModeToggle");
const mediaDialog = document.querySelector("#mediaDialog");
const mediaDialogTitle = document.querySelector("#mediaDialogTitle");
const mediaDialogBody = document.querySelector("#mediaDialogBody");
const closeMediaButton = document.querySelector("#closeMediaButton");
const teacherCarousel = document.querySelector("#teacherCarousel");
const teacherSlides = [...document.querySelectorAll("[data-teacher-slide]")];
const teacherCarouselDots = [...document.querySelectorAll("[data-teacher-slide-index]")];
const teacherCarouselStatus = document.querySelector("#teacherCarouselStatus");
const serviceDetailHero = document.querySelector("#serviceDetailHero");
const serviceDetailImage = document.querySelector("#serviceDetailImage");
const serviceDetailEyebrow = document.querySelector("#serviceDetailEyebrow");
const serviceDetailTitle = document.querySelector("#serviceDetailTitle");
const serviceDetailIntro = document.querySelector("#serviceDetailIntro");
const serviceDetailFacts = document.querySelector("#serviceDetailFacts");
const serviceDetailLibraryTitle = document.querySelector("#serviceDetailLibraryTitle");
const serviceDetailGrid = document.querySelector("#serviceDetailGrid");
const siteContentForm = document.querySelector("#siteContentForm");
const publicTeacherPhoto = document.querySelector("#publicTeacherPhoto");
const aboutTeacherPhoto = document.querySelector("#aboutTeacherPhoto");
const teacherPhotoLabel = document.querySelector("#teacherPhotoLabel");
const siteTeacherPhotoInput = document.querySelector("#siteTeacherPhoto");
const siteTeacherPhotoPreview = document.querySelector("#siteTeacherPhotoPreview");
const resetTeacherPhotoButton = document.querySelector("#resetTeacherPhotoButton");
const contactForm = document.querySelector("#contactForm");
const contactDetails = document.querySelector("#contactDetails");
const contactPhoneLink = document.querySelector("#contactPhoneLink");
const contactWhatsappLink = document.querySelector("#contactWhatsappLink");
const contactStatus = document.querySelector("#contactStatus");
const contactSubmitButton = document.querySelector("#contactSubmitButton");
const subscriptionPlanContainers = [
  document.querySelector("#publicSubscriptionPlans"),
  document.querySelector("#dashboardSubscriptionPlans")
];
const subscriptionPlanMessages = [
  document.querySelector("#publicSubscriptionMessage"),
  document.querySelector("#dashboardSubscriptionMessage")
];
const offerCatalogContainers = [
  document.querySelector("#publicOfferCatalog"),
  document.querySelector("#dashboardOfferCatalog")
];
const manageSubscriptionButton = document.querySelector("#manageSubscriptionButton");
let authMode = "login";
const mediaUrls = new Map();
const mediaDatabaseName = "luma-yoga-media";
const mediaStoreName = "uploads";

const siteTeacherPhotoStorageId = "site-teacher-photo";
const siteSettingsSlug = "site-settings";
const siteSettingsCategory = "__site";
let pendingPanel = null;
let siteSettingsDatabaseId = null;
let editingItemId = null;
let pendingAudioFiles = [];
let currentTeacherSlide = 0;
let pendingSitePhotoPreviewUrl = null;
let pendingSubscriptionPlan = null;
const fallbackSubscriptionPlans = [
  { id: "1-month", label: "1 mes", months: 1, amount: 3150, currency: "eur", available: false },
  { id: "3-months", label: "3 meses", months: 3, amount: 8150, currency: "eur", available: false },
  { id: "6-months", label: "6 meses", months: 6, amount: 14050, currency: "eur", available: false }
];
let loadedSubscriptionPlans = fallbackSubscriptionPlans.map((plan) => ({ ...plan }));
let subscriptionPlansError = "";
let pendingDeleteUserId = null;
let authListenerRegistered = false;

function loadState() {
  const saved = localStorage.getItem(storageKey);
  if (saved) {
    const parsed = normalizeState(JSON.parse(saved));
    return { ...parsed, session: null };
  }

  return normalizeState({
    session: null,
    items: seedItems,
    users: seedUsers
  });
}

function normalizeSiteContent(savedContent = {}) {
  const savedSlides = Array.isArray(savedContent.teacherSlides) ? savedContent.teacherSlides : [];
  const savedServices = savedContent.services || {};
  const savedContact = savedContent.contact || {};
  const hasCurrentBranding = Number(savedContent.brandingVersion || 0) >= defaultSiteContent.brandingVersion;
  const savedAbout = hasCurrentBranding ? savedContent.about || {} : {};
  const savedStats = Array.isArray(savedAbout.stats) ? savedAbout.stats : [];
  const savedMethods = Array.isArray(savedAbout.methods) ? savedAbout.methods : [];

  return {
    brandingVersion: defaultSiteContent.brandingVersion,
    heroTitle: hasCurrentBranding ? savedContent.heroTitle ?? defaultSiteContent.heroTitle : defaultSiteContent.heroTitle,
    heroDescription: hasCurrentBranding ? savedContent.heroDescription ?? defaultSiteContent.heroDescription : defaultSiteContent.heroDescription,
    teacherPhotoCustom: Boolean(savedContent.teacherPhotoCustom || savedContent.teacherPhotoUrl || savedContent.teacherPhotoStoragePath),
    teacherPhotoUrl: String(savedContent.teacherPhotoUrl || ""),
    teacherPhotoStoragePath: String(savedContent.teacherPhotoStoragePath || ""),
    teacherSlides: defaultSiteContent.teacherSlides.map((slide, index) => ({
      ...slide,
      ...(savedSlides[index] || {})
    })),
    about: {
      ...defaultSiteContent.about,
      ...savedAbout,
      stats: defaultSiteContent.about.stats.map((stat, index) => ({
        ...stat,
        ...(savedStats[index] || {})
      })),
      methods: defaultSiteContent.about.methods.map((method, index) => ({
        ...method,
        ...(savedMethods[index] || {})
      }))
    },
    contact: {
      eyebrow: savedContact.eyebrow ?? defaultSiteContent.contact.eyebrow,
      title: savedContact.title ?? defaultSiteContent.contact.title,
      intro: savedContact.intro ?? defaultSiteContent.contact.intro,
      phone: savedContact.phone ?? defaultSiteContent.contact.phone,
      whatsapp: savedContact.whatsapp ?? defaultSiteContent.contact.whatsapp
    },
    services: Object.fromEntries(Object.entries(defaultSiteContent.services).map(([key, service]) => [
      key,
      {
        ...service,
        ...(savedServices[key] || {})
      }
    ]))
  };
}

function normalizeState(savedState) {
  const savedItems = Array.isArray(savedState.items) ? savedState.items : [];
  const mergedItems = savedItems.filter((savedItem) => !legacySampleItemIds.has(savedItem.id));
  const savedUsers = Array.isArray(savedState.users) ? savedState.users : seedUsers;
  const mergedUsers = [
    ...seedUsers,
    ...savedUsers.filter((savedUser) => !seedUsers.some((seedUser) => seedUser.email === savedUser.email))
  ].filter((user) => !legacySampleUserEmails.has(user.email));

  return {
    ...savedState,
    siteContent: normalizeSiteContent(savedState.siteContent),
    items: mergedItems.map((item) => ({
      ...item,
      body: item.body || "",
      assets: normalizeItemAssets(item),
      price: item.price ?? (item.premium ? 6 : 0),
      offerCode: item.offerCode || "",
      accessDays: normalizeAccessDays(item.accessDays),
      includedInSubscription: item.includedInSubscription ?? (item.premium && item.type !== "pack"),
      liveUrl: item.liveUrl || "",
      previewEnabled: item.previewEnabled ?? (item.premium && ["item-3", "item-4"].includes(item.id)),
      previewDuration: item.previewDuration ?? (item.id === "item-4" ? "4 min" : "2 min")
    })),
    users: mergedUsers.map((user) => {
      const seedUser = seedUsers.find((entry) => entry.email === user.email);
      const safeUser = { ...user };
      delete safeUser.passwordHash;
      delete safeUser.password_hash;

      return {
        ...safeUser,
        name: user.name || user.full_name || seedUser?.name || "",
        purchases: user.purchases || [],
        purchaseExpirations: user.purchaseExpirations || {}
      };
    })
  };
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function currentUser() {
  if (!state.session) return null;
  return state.users.find((user) => user.email === state.session.email) || null;
}

function rememberCheckout(user, purchaseType, item, subscriptionPlanId = null) {
  sessionStorage.setItem(checkoutStorageKey, JSON.stringify({
    email: user.email,
    purchaseType,
    lessonId: item?.databaseId || null,
    subscriptionPlanId
  }));
}

function pendingCheckout() {
  try {
    return JSON.parse(sessionStorage.getItem(checkoutStorageKey) || "null");
  } catch (error) {
    console.error("Could not read pending checkout:", error);
    return null;
  }
}

function clearPendingCheckout() {
  sessionStorage.removeItem(checkoutStorageKey);
}

async function startStripeCheckout(purchaseType, item, button, subscriptionPlanId = null) {
  const user = currentUser();
  if (!user) {
    if (purchaseType === "subscription" && subscriptionPlanId) {
      pendingSubscriptionPlan = { planId: subscriptionPlanId, button };
    }
    openAuthDialog("login");
    notify(purchaseType === "lesson"
      ? "Inicia sesion para comprar este contenido."
      : "Inicia sesion para activar la suscripcion.");
    return;
  }

  if (!user.id) {
    notify("Esta cuenta todavia no esta disponible para realizar pagos.");
    return;
  }

  if (purchaseType === "lesson" && !item?.databaseId) {
    notify("Este contenido todavia no esta disponible para compra.");
    return;
  }

  if (window.location.protocol === "file:") {
    notify("La pasarela se puede probar cuando la web este publicada en Vercel.");
    return;
  }

  const originalText = button.textContent;
  let redirecting = false;
  button.disabled = true;
  button.textContent = "Abriendo pago...";

  try {
    rememberCheckout(user, purchaseType, item, subscriptionPlanId);
    const headers = await authenticatedHeaders({ "Content-Type": "application/json" });
    const response = await fetch("/api/create-checkout-session", {
      method: "POST",
      headers,
      body: JSON.stringify({
        purchaseType,
        lessonId: item?.databaseId || null,
        subscriptionPlanId
      })
    });
    const result = await response.json();
    if (!response.ok || !result.url) {
      throw new Error(result.message || "No se pudo abrir la pagina de pago.");
    }

    redirecting = true;
    window.location.assign(result.url);
  } catch (error) {
    clearPendingCheckout();
    console.error("Could not start Stripe Checkout:", error);
    notify(error.message || "No se pudo iniciar el pago.");
  } finally {
    if (!redirecting) {
      button.disabled = false;
      button.textContent = originalText;
    }
  }
}

async function processCheckoutReturn() {
  const query = new URLSearchParams(window.location.search);
  const checkoutResult = query.get("checkout");
  if (!checkoutResult) return;

  const pending = pendingCheckout();
  const pendingUser = pending?.email
    ? state.users.find((user) => user.email === pending.email)
    : null;

  if (checkoutResult === "cancel") {
    if (pendingUser) state.session = { email: pendingUser.email };
    clearPendingCheckout();
    saveState();
    history.replaceState(null, "", pendingUser ? "#dashboard" : "#contenido");
    updateHeader();
    renderPublicContent();
    routeFromHash();
    notify("Pago cancelado. No se ha realizado ningun cargo.");
    return;
  }

  const sessionId = query.get("session_id");
  if (checkoutResult !== "success" || !sessionId) return;

  notify("Confirmando el pago con Stripe...");
  try {
    const headers = await authenticatedHeaders();
    const response = await fetch(`/api/checkout-status?session_id=${encodeURIComponent(sessionId)}`, { headers });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || "No se pudo confirmar el pago.");
    if (!result.accessGranted) {
      throw new Error("Stripe todavia no ha confirmado el pago. Actualiza la pagina en unos segundos.");
    }

    const email = String(result.email || "").toLowerCase();
    if (pending?.email && email !== pending.email) {
      throw new Error("El pago no coincide con la cuenta que lo inicio.");
    }

    const user = state.users.find((entry) => entry.email === email);
    if (user) {
      state.session = { email: user.email };
      if (result.purchaseType === "subscription") {
        user.premium = true;
        user.subscriptionStatus = result.subscriptionStatus || "active";
        user.premiumUntil = result.premiumUntil || null;
        user.stripeCustomerId = result.stripeCustomerId || user.stripeCustomerId || null;
      } else if (result.purchaseType === "lesson" && result.lessonId) {
        user.purchases = user.purchases || [];
        user.purchaseExpirations = user.purchaseExpirations || {};
        const itemId = databaseItemId(result.lessonId);
        if (!user.purchases.includes(itemId)) user.purchases.push(itemId);
        user.purchaseExpirations[itemId] = result.expiresAt || null;
      }
    }

    clearPendingCheckout();
    saveState();
    await syncContentFromDatabase();
    history.replaceState(null, "", user ? "#dashboard" : "#inicio");
    updateHeader();
    if (user) renderDashboard();
    renderPublicContent();
    routeFromHash();
    notify(result.purchaseType === "subscription"
      ? "Suscripcion activada. Ya tienes acceso al contenido premium."
      : "Pago confirmado. El contenido ya esta disponible en tu biblioteca.");
  } catch (error) {
    console.error("Could not finish Stripe Checkout:", error);
    notify(error.message || "No se pudo confirmar el pago.");
  }
}

async function getDatabase() {
  if (typeof window.getSupabase !== "function") return null;
  return window.getSupabase();
}

async function authenticatedHeaders(extraHeaders = {}) {
  const db = await getDatabase();
  if (!db) throw new Error("No se pudo iniciar la conexion segura.");
  const { data, error } = await db.auth.getSession();
  if (error || !data?.session?.access_token) {
    throw new Error("Tu sesion ha caducado. Inicia sesion de nuevo.");
  }
  return {
    ...extraHeaders,
    Authorization: `Bearer ${data.session.access_token}`
  };
}

function databaseItemId(databaseId) {
  return `db-${databaseId}`;
}

function normalizeAccessDays(value) {
  return Math.max(0, Math.floor(Number(value) || 0));
}

function slugify(value) {
  return String(value || "contenido")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "contenido";
}

function safeStorageFileName(fileName) {
  const normalizedName = String(fileName || "archivo")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return normalizedName || "archivo";
}

function siteContentFromDatabase(row) {
  let storedContent = {};
  try {
    storedContent = JSON.parse(row?.body || "{}");
  } catch (error) {
    console.error("Could not parse site settings:", error);
  }

  return normalizeSiteContent({
    ...storedContent,
    teacherPhotoUrl: storedContent.teacherPhotoUrl || row?.thumbnail_url || ""
  });
}

async function syncSiteContentFromDatabase() {
  try {
    const db = await getDatabase();
    if (!db) return;

    const { data, error } = await db
      .from("lessons")
      .select("id,body,thumbnail_url")
      .eq("slug", siteSettingsSlug)
      .maybeSingle();

    if (error) throw error;
    if (!data) return;

    siteSettingsDatabaseId = data.id;
    state.siteContent = siteContentFromDatabase(data);
    if (state.siteContent.teacherPhotoStoragePath) {
      const { data: signedPhoto } = await db.storage
        .from(supabaseMediaBucket)
        .createSignedUrl(state.siteContent.teacherPhotoStoragePath, 3600);
      if (signedPhoto?.signedUrl) state.siteContent.teacherPhotoUrl = signedPhoto.signedUrl;
    }
    saveState();
    renderSiteContent();
    if (isTeacher() && window.location.hash === "#dashboard") populateSiteEditor();
  } catch (error) {
    console.error("Could not load public site settings from Supabase:", error);
  }
}

async function saveSiteContentToDatabase(siteContent, selectedPhotoFile = null) {
  const db = await getDatabase();
  if (!db) throw new Error("No se pudo iniciar la conexion con Supabase");

  const previousPath = state.siteContent.teacherPhotoStoragePath || "";
  let nextContent = normalizeSiteContent(siteContent);
  let uploadedPath = "";
  let photoFile = selectedPhotoFile;
  let photoFileName = selectedPhotoFile?.name || "";

  if (!photoFile && nextContent.teacherPhotoCustom && !nextContent.teacherPhotoUrl) {
    const storedPhoto = await getStoredMedia(siteTeacherPhotoStorageId).catch(() => null);
    if (storedPhoto?.blob) {
      photoFile = storedPhoto.blob;
      photoFileName = storedPhoto.name || "foto-profesora.jpg";
    }
  }

  try {
    if (photoFile) {
      uploadedPath = `site/${Date.now()}-${safeStorageFileName(photoFileName || "foto-profesora.jpg")}`;
      const { error: uploadError } = await db.storage
        .from(supabaseMediaBucket)
        .upload(uploadedPath, photoFile, {
          cacheControl: "3600",
          contentType: photoFile.type || "image/jpeg",
          upsert: false
        });
      if (uploadError) throw uploadError;

      const { data: signedPhoto, error: signedPhotoError } = await db.storage
        .from(supabaseMediaBucket)
        .createSignedUrl(uploadedPath, 3600);
      if (signedPhotoError || !signedPhoto?.signedUrl) throw signedPhotoError || new Error("No se pudo proteger la fotografia");

      nextContent = normalizeSiteContent({
        ...nextContent,
        teacherPhotoCustom: true,
        teacherPhotoUrl: signedPhoto.signedUrl,
        teacherPhotoStoragePath: uploadedPath
      });
    }

    if (!nextContent.teacherPhotoCustom) {
      nextContent.teacherPhotoUrl = "";
      nextContent.teacherPhotoStoragePath = "";
    }

    const payload = {
      title: "Configuracion de la web",
      slug: siteSettingsSlug,
      description: "Textos y datos publicos de Reset de Conciencia",
      body: JSON.stringify(nextContent),
      category: siteSettingsCategory,
      thumbnail_url: nextContent.teacherPhotoUrl || null,
      is_premium: false,
      is_published: false,
      published_at: null
    };

    const { data, error } = await db
      .from("lessons")
      .upsert(payload, { onConflict: "slug" })
      .select("id,body,thumbnail_url")
      .single();
    if (error) throw error;

    siteSettingsDatabaseId = data.id;
    const savedContent = siteContentFromDatabase(data);
    if (previousPath && previousPath !== savedContent.teacherPhotoStoragePath) {
      const { error: removeError } = await db.storage.from(supabaseMediaBucket).remove([previousPath]);
      if (removeError) console.error("Could not remove previous teacher photo:", removeError);
    }
    return savedContent;
  } catch (error) {
    if (uploadedPath) await db.storage.from(supabaseMediaBucket).remove([uploadedPath]);
    throw error;
  }
}

const contentTypeLabels = {
  video: "Video",
  audio: "Audio",
  book: "Libro",
  thought: "Pensamiento",
  pack: "Pack",
  live: "Clase en directo"
};

function contentTypeLabel(type) {
  return contentTypeLabels[type] || "Contenido";
}

function youtubeVideoId(value) {
  const source = String(value || "").trim();
  if (!source) return "";

  try {
    const url = new URL(source.startsWith("http") ? source : `https://${source}`);
    const host = url.hostname.replace(/^www\./, "");
    if (host === "youtu.be") return url.pathname.split("/").filter(Boolean)[0] || "";
    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      if (url.searchParams.get("v")) return url.searchParams.get("v");
      const parts = url.pathname.split("/").filter(Boolean);
      if (["embed", "shorts", "live"].includes(parts[0])) return parts[1] || "";
    }
  } catch (error) {
    return "";
  }

  return "";
}

function youtubeEmbedUrl(value, endSeconds = 0) {
  const videoId = youtubeVideoId(value);
  if (!videoId) return "";
  const url = new URL(`https://www.youtube-nocookie.com/embed/${videoId}`);
  url.searchParams.set("rel", "0");
  url.searchParams.set("playsinline", "1");
  if (endSeconds > 0) {
    url.searchParams.set("start", "0");
    url.searchParams.set("end", String(endSeconds));
    url.searchParams.set("autoplay", "1");
    url.searchParams.set("controls", "0");
    url.searchParams.set("disablekb", "1");
    url.searchParams.set("fs", "0");
    url.searchParams.set("iv_load_policy", "3");
  }
  return url.toString();
}

function youtubeUrlsFromInput(value) {
  const seenVideoIds = new Set();
  return String(value || "")
    .split(/\r?\n/)
    .map((entry) => entry.trim())
    .filter(Boolean)
    .filter((entry) => {
      const videoId = youtubeVideoId(entry);
      if (!videoId || seenVideoIds.has(videoId)) return false;
      seenVideoIds.add(videoId);
      return true;
    });
}

function normalizeItemAssets(item) {
  if (Array.isArray(item?.assets) && item.assets.length > 0) return [...item.assets];
  if (!item?.mediaUrl) return [];
  return [{
    id: item.mediaId || null,
    type: item.type === "book" ? "document" : item.type,
    url: item.mediaUrl,
    storageBucket: item.storagePath ? supabaseMediaBucket : null,
    storagePath: item.storagePath || null,
    fileName: item.fileName || "archivo",
    mimeType: "",
    metadata: {}
  }];
}

function assetFromDatabase(entry) {
  return {
    id: entry.id,
    type: entry.type,
    url: entry.url || "",
    storageBucket: entry.storage_bucket || null,
    storagePath: entry.storage_path || null,
    fileName: entry.file_name || entry.title || "archivo",
    mimeType: entry.mime_type || "",
    fileSize: Number(entry.file_size_bytes || 0),
    durationSeconds: Number(entry.duration_seconds || 0),
    position: Number(entry.position || 0),
    metadata: entry.metadata || {}
  };
}

function inferContentType(row, assets) {
  if (row.content_type) return row.content_type;
  if (assets.length > 1) return "pack";
  if (assets[0]?.type === "document") return "book";
  if (assets[0]?.type === "audio") return "audio";
  if (assets[0]?.type === "video") return "video";
  return row.body ? "thought" : "video";
}

const lessonSelect = `
  id,
  title,
  description,
  body,
  is_premium,
  price_individual,
  content_type,
  commercial_offer_code,
  access_duration_days,
  included_in_subscription,
  preview_enabled,
  preview_duration_seconds,
  level,
  duration,
  duration_seconds,
  category,
  is_published,
  created_at,
  lesson_secrets (
    live_url,
    content_body
  ),
  media (
    id,
    type,
    url,
    storage_bucket,
    storage_path,
    file_name,
    mime_type,
    file_size_bytes,
    duration_seconds,
    position,
    metadata
  )
`;

function itemFromDatabase(row) {
  const assets = (Array.isArray(row.media) ? row.media : [])
    .map(assetFromDatabase)
    .sort((first, second) => first.position - second.position);
  const type = inferContentType(row, assets);
  const primaryAsset = assets.find((asset) => asset.type === "video") || assets[0] || null;
  const lessonSecret = Array.isArray(row.lesson_secrets)
    ? row.lesson_secrets[0]
    : row.lesson_secrets;

  return {
    id: databaseItemId(row.id),
    databaseId: row.id,
    mediaId: primaryAsset?.id || null,
    storagePath: primaryAsset?.storagePath || null,
    title: row.title,
    description: row.description || "",
    body: lessonSecret?.content_body || row.body || "",
    type,
    category: row.category || (type === "book" || type === "thought" ? "Sobre mi" : "Yoga"),
    level: row.level || "Todos los niveles",
    duration: row.duration || formatDuration(Number(row.duration_seconds || primaryAsset?.durationSeconds || 0)) || "Lectura libre",
    durationSeconds: Number(row.duration_seconds || primaryAsset?.durationSeconds || 0),
    price: Number(row.price_individual || 0),
    offerCode: row.commercial_offer_code || "",
    accessDays: normalizeAccessDays(row.access_duration_days),
    includedInSubscription: Boolean(row.included_in_subscription),
    liveUrl: lessonSecret?.live_url || "",
    premium: Boolean(row.is_premium),
    previewEnabled: Boolean(row.preview_enabled),
    previewDuration: formatDuration(Number(row.preview_duration_seconds || 0)),
    fileName: assets.length > 1 ? `${assets.length} recursos` : primaryAsset?.fileName || (type === "thought" ? "Texto" : "Sin archivo"),
    mediaUrl: primaryAsset?.url || "",
    assets,
    hasStoredMedia: assets.some((asset) => Boolean(asset.url))
  };
}

async function hydrateSignedMediaUrls(db, rows) {
  await Promise.all((rows || []).flatMap((row) => (row.media || []).map(async (asset) => {
    if (asset.storage_bucket !== supabaseMediaBucket || !asset.storage_path) return;
    const { data, error } = await db.storage
      .from(supabaseMediaBucket)
      .createSignedUrl(asset.storage_path, 3600);
    if (!error && data?.signedUrl) asset.url = data.signedUrl;
  })));
  return rows || [];
}
async function syncContentFromDatabase() {
  try {
    const db = await getDatabase();
    if (!db) return;

    const { data, error } = await db
      .from("lessons")
      .select(lessonSelect)
      .eq("is_published", true)
      .order("created_at", { ascending: false });

    if (error) throw error;

    await hydrateSignedMediaUrls(db, data || []);
    const databaseItems = (data || []).map(itemFromDatabase);
    const localItems = state.items.filter((item) => !item.databaseId && !legacySampleItemIds.has(item.id));
    state.items = databaseItems.length > 0
      ? [...databaseItems, ...localItems]
      : localItems;
    saveState();
    renderPublicContent();
    if (state.session && window.location.hash === "#dashboard") renderDashboard();
  } catch (error) {
    console.error("Could not sync content from Supabase:", error);
    notify("No se pudo actualizar el contenido. Intentalo de nuevo mas tarde.");
  }
}

async function saveContentToDatabase(item, inputs = {}) {
  const db = await getDatabase();
  if (!db) throw new Error("No se pudo iniciar la conexion con Supabase");

  const lessonPayload = {
    title: item.title,
    description: item.description || null,
    body: item.premium ? null : item.body || null,
    is_premium: Boolean(item.premium),
    price_individual: Number(item.price || 0),
    content_type: item.type,
    commercial_offer_code: item.offerCode || null,
    access_duration_days: normalizeAccessDays(item.accessDays),
    included_in_subscription: Boolean(item.includedInSubscription),
    preview_enabled: Boolean(item.previewEnabled),
    preview_duration_seconds: previewLimitInSeconds(item.previewDuration),
    level: item.level || null,
    duration: item.duration || null,
    duration_seconds: previewLimitInSeconds(item.duration) || null,
    category: item.category || null,
    is_published: true,
    published_at: new Date().toISOString()
  };

  let lesson;
  let createdLesson = false;
  const uploadedPaths = [];
  const createdMediaIds = [];

  if (item.databaseId) {
    const { data, error } = await db
      .from("lessons")
      .update(lessonPayload)
      .eq("id", item.databaseId)
      .select()
      .single();
    if (error) throw error;
    lesson = data;
  } else {
    const currentTeacher = currentUser();
    const insertPayload = {
      ...lessonPayload,
      slug: `${slugify(item.title)}-${Date.now().toString(36)}`
    };
    if (currentTeacher?.id) insertPayload.created_by = currentTeacher.id;

    const { data, error } = await db
      .from("lessons")
      .insert(insertPayload)
      .select()
      .single();
    if (error) throw error;
    lesson = data;
    createdLesson = true;
  }

  const existingAssets = normalizeItemAssets(item);
  const allowedTypes = {
    video: ["video"],
    audio: ["audio"],
    book: ["document"],
    thought: [],
    pack: ["video", "audio", "document"],
    live: []
  }[item.type] || [];
  const retainedAssets = [];
  const newAssets = [];

  const existingVideos = existingAssets.filter((asset) => asset.type === "video");
  const youtubeUrls = Array.isArray(inputs.youtubeUrls) ? inputs.youtubeUrls : [];
  if (allowedTypes.includes("video")) {
    if (youtubeUrls.length) {
      const existingByVideoId = new Map(existingVideos
        .filter((asset) => asset.storageBucket === "youtube" && youtubeVideoId(asset.url))
        .map((asset) => [youtubeVideoId(asset.url), asset]));

      youtubeUrls.forEach((youtubeUrl, index) => {
        const videoId = youtubeVideoId(youtubeUrl);
        if (!videoId) throw new Error("Uno de los enlaces de YouTube no es valido");
        const existingVideo = existingByVideoId.get(videoId);
        if (existingVideo) {
          retainedAssets.push({ ...existingVideo, position: index });
          return;
        }

        newAssets.push({
          type: "video",
          url: `https://www.youtube.com/watch?v=${videoId}`,
          storageBucket: "youtube",
          storagePath: null,
          fileName: youtubeUrls.length > 1 ? `Clase ${index + 1}` : "YouTube",
          mimeType: "text/html",
          position: index,
          metadata: { provider: "youtube", videoId }
        });
      });
    } else {
      retainedAssets.push(...existingVideos);
    }
  }

  async function prepareUploadedAssets(type, files, startPosition) {
    const existing = existingAssets.filter((asset) => asset.type === type);
    if (!allowedTypes.includes(type)) return;
    if (!files.length) {
      retainedAssets.push(...existing);
      return;
    }

    for (const [index, file] of files.entries()) {
      const storagePath = `${lesson.id}/${Date.now()}-${type}-${index}-${safeStorageFileName(file.name)}`;
      const { error: uploadError } = await db.storage
        .from(supabaseMediaBucket)
        .upload(storagePath, file, {
          cacheControl: "3600",
          contentType: file.type || undefined,
          upsert: false
        });
      if (uploadError) throw uploadError;
      uploadedPaths.push(storagePath);

      newAssets.push({
        type,
        url: storagePath,
        storageBucket: supabaseMediaBucket,
        storagePath,
        fileName: file.name,
        mimeType: file.type || null,
        fileSize: file.size,
        durationSeconds: type === "audio" ? previewLimitInSeconds(item.duration) || null : null,
        position: startPosition + index,
        metadata: { category: item.category, level: item.level, premium: Boolean(item.premium) }
      });
    }
  }

  try {
    const secretPayload = {
      lesson_id: lesson.id,
      live_url: item.type === "live" ? item.liveUrl || null : null,
      content_body: item.premium ? item.body || null : null
    };
    if (secretPayload.live_url || secretPayload.content_body) {
      const { error: secretError } = await db
        .from("lesson_secrets")
        .upsert(secretPayload, { onConflict: "lesson_id" });
      if (secretError) throw secretError;
    } else {
      const { error: secretDeleteError } = await db
        .from("lesson_secrets")
        .delete()
        .eq("lesson_id", lesson.id);
      if (secretDeleteError) throw secretDeleteError;
    }

    await prepareUploadedAssets("audio", inputs.audioFiles || [], 1);
    await prepareUploadedAssets("document", inputs.bookFile ? [inputs.bookFile] : [], 100);

    for (const asset of newAssets) {
      const { data, error } = await db
        .from("media")
        .insert({
          lesson_id: lesson.id,
          title: item.title,
          type: asset.type,
          url: asset.url,
          storage_bucket: asset.storageBucket,
          storage_path: asset.storagePath,
          file_name: asset.fileName,
          mime_type: asset.mimeType,
          file_size_bytes: asset.fileSize || null,
          duration_seconds: asset.durationSeconds || null,
          position: asset.position,
          metadata: asset.metadata || {}
        })
        .select()
        .single();
      if (error) throw error;
      createdMediaIds.push(data.id);
      retainedAssets.push(assetFromDatabase(data));
    }

    const retainedIds = new Set(retainedAssets.map((asset) => asset.id).filter(Boolean));
    const removedAssets = existingAssets.filter((asset) => asset.id && !retainedIds.has(asset.id));
    if (removedAssets.length > 0) {
      const { error: removeMediaError } = await db
        .from("media")
        .delete()
        .in("id", removedAssets.map((asset) => asset.id));
      if (removeMediaError) throw removeMediaError;

      const oldStoragePaths = removedAssets
        .filter((asset) => asset.storageBucket === supabaseMediaBucket && asset.storagePath)
        .map((asset) => asset.storagePath);
      if (oldStoragePaths.length > 0) {
        const { error: removeStorageError } = await db.storage.from(supabaseMediaBucket).remove(oldStoragePaths);
        if (removeStorageError) console.error("Could not remove replaced media:", removeStorageError);
      }
    }

    const { data: savedLesson, error: reloadError } = await db
      .from("lessons")
      .select(lessonSelect)
      .eq("id", lesson.id)
      .single();
    if (reloadError) throw reloadError;
    await hydrateSignedMediaUrls(db, [savedLesson]);
    return itemFromDatabase(savedLesson);
  } catch (error) {
    if (createdMediaIds.length > 0) await db.from("media").delete().in("id", createdMediaIds);
    if (uploadedPaths.length > 0) await db.storage.from(supabaseMediaBucket).remove(uploadedPaths);
    if (createdLesson) await db.from("lessons").delete().eq("id", lesson.id);
    throw error;
  }
}
async function deleteContentFromDatabase(item) {
  if (!item.databaseId) return;
  const db = await getDatabase();
  if (!db) throw new Error("No se pudo iniciar la conexion con Supabase");

  const assets = normalizeItemAssets(item);
  const { error } = await db.from("lessons").delete().eq("id", item.databaseId);
  if (error) throw error;

  const storagePaths = assets
    .filter((asset) => asset.storageBucket === supabaseMediaBucket && asset.storagePath)
    .map((asset) => asset.storagePath);
  if (storagePaths.length > 0) {
    const { error: storageError } = await db.storage.from(supabaseMediaBucket).remove(storagePaths);
    if (storageError) console.error("Could not remove deleted lesson media:", storageError);
  }
}
function userFromDatabase(row) {
  return {
    id: row.id,
    authUserId: row.auth_user_id || null,
    email: row.email,
    name: row.full_name || "",
    role: row.role || "user",
    premium: Boolean(row.is_premium),
    subscriptionStatus: row.subscription_status || "inactive",
    premiumUntil: row.premium_until || null,
    stripeCustomerId: row.stripe_customer_id || null,
    purchases: [],
    purchaseExpirations: {}
  };
}

function upsertLocalUser(user) {
  const index = state.users.findIndex((entry) => entry.email === user.email);
  if (index >= 0) {
    state.users[index] = {
      ...state.users[index],
      ...user,
      purchases: state.users[index].purchases || user.purchases || [],
      purchaseExpirations: state.users[index].purchaseExpirations || user.purchaseExpirations || {}
    };
    return state.users[index];
  }

  state.users.push(user);
  return user;
}

async function syncUsersFromDatabase() {
  try {
    const db = await getDatabase();
    if (!db) return;

    const { data, error } = await db
      .from("users")
      .select("id,auth_user_id,email,full_name,role,is_premium,subscription_status,premium_until,stripe_customer_id")
      .order("created_at", { ascending: false });

    if (error) throw error;

    const existingUsers = new Map(state.users.map((user) => [user.email, user]));
    const databaseUsers = data.map((row) => {
      const databaseUser = userFromDatabase(row);
      return {
        ...databaseUser,
        purchases: existingUsers.get(databaseUser.email)?.purchases || [],
        purchaseExpirations: existingUsers.get(databaseUser.email)?.purchaseExpirations || {}
      };
    });
    const databaseEmails = new Set(databaseUsers.map((user) => user.email));
    const localOnlyUsers = state.users.filter((user) => !user.id && !databaseEmails.has(user.email));
    state.users = [...databaseUsers, ...localOnlyUsers];
    saveState();
    renderUserRows();
  } catch (error) {
    console.error("Could not sync users from Supabase:", error);
    notify("No se pudo actualizar la lista de usuarios.");
  }
}

async function syncCurrentUserAccess(user = currentUser()) {
  if (!user?.id || window.location.protocol === "file:") return;

  try {
    const headers = await authenticatedHeaders({ "Content-Type": "application/json" });
    const response = await fetch("/api/user-access", {
      method: "POST",
      headers,
      body: "{}"
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.message || "No se pudo actualizar el acceso.");

    user.premium = Boolean(result.premium);
    user.subscriptionStatus = result.subscriptionStatus || "inactive";
    user.premiumUntil = result.premiumUntil || null;
    user.stripeCustomerId = result.stripeCustomerId || null;
    user.purchases = [];
    user.purchaseExpirations = {};
    (result.purchases || []).forEach((purchase) => {
      const itemId = databaseItemId(purchase.lessonId);
      user.purchases.push(itemId);
      user.purchaseExpirations[itemId] = purchase.expiresAt || null;
    });
    saveState();
  } catch (error) {
    console.error("Could not sync current user access:", error);
  }
}

function isTeacher() {
  return ["teacher", "admin"].includes(currentUser()?.role);
}

function hasActivePurchase(user, item) {
  if (!user?.purchases?.includes(item.id)) return false;
  const expiresAt = user.purchaseExpirations?.[item.id];
  return !expiresAt || Date.parse(expiresAt) > Date.now();
}

function canOpen(item) {
  const user = currentUser();
  return !item.premium
    || ["teacher", "admin"].includes(user?.role)
    || hasActivePurchase(user, item)
    || Boolean(user?.premium && item.includedInSubscription);
}

function showView(route) {
  const requestedService = route.startsWith("servicio-") ? route.replace("servicio-", "") : null;
  const serviceKey = serviceDetails[requestedService] ? requestedService : null;
  const visibleRoute = serviceKey ? "servicio" : route;

  views.forEach((view) => {
    view.hidden = view.dataset.view !== visibleRoute;
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.route === (serviceKey ? "clases" : visibleRoute));
  });

  if (visibleRoute === "dashboard") {
    if (!state.session) {
      openAuthDialog("login");
      showView("inicio");
      return;
    }
    renderDashboard();
  }

  if (visibleRoute === "contenido") {
    renderPublicContent();
  }

  if (visibleRoute === "suscripcion") {
    renderSubscriptionPlans();
  }

  if (visibleRoute === "sobre") {
    renderAboutContent();
  }

  if (serviceKey) {
    renderServiceDetail(serviceKey);
  }

  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
}

function routeFromHash() {
  const route = window.location.hash.replace("#", "") || "inicio";
  showView(route);
}

function renderPublicContent() {
  const type = typeFilter.value;
  const category = categoryFilter.value;
  const items = state.items.filter((item) => {
    const typeOk = type === "all" || item.type === type;
    const categoryOk = category === "all" || item.category === category;
    return typeOk && categoryOk;
  });

  contentGrid.innerHTML = items.length
    ? items.map(contentCard).join("")
    : '<p class="empty-service-content">Todavia no hay contenido publicado con estos filtros.</p>';
  renderAboutContent();
  renderCommercialOffers();
}

function renderAboutContent() {
  if (!aboutContentGrid) return;
  const personalItems = state.items.filter((item) => ["book", "thought"].includes(item.type));
  aboutContentGrid.innerHTML = personalItems.length
    ? personalItems.map(contentCard).join("")
    : '<p class="empty-service-content">Proximamente encontraras aqui libros y pensamientos de la profesora.</p>';
}
function currentTeacherPhotoUrl() {
  return state.siteContent.teacherPhotoUrl || mediaUrls.get(siteTeacherPhotoStorageId) || "assets/profesora-provisional.png";
}

function renderSiteContent() {
  const siteContent = state.siteContent;
  document.querySelector("#publicHeroTitle").textContent = siteContent.heroTitle;
  document.querySelector("#publicHeroDescription").textContent = siteContent.heroDescription;

  siteContent.teacherSlides.forEach((slide, index) => {
    document.querySelector(`[data-teacher-slide-title="${index}"]`).textContent = slide.title;
    document.querySelector(`[data-teacher-slide-description="${index}"]`).textContent = slide.description;
  });

  Object.entries(siteContent.services).forEach(([key, service]) => {
    document.querySelector(`[data-service-card-title="${key}"]`).textContent = service.cardTitle;
    document.querySelector(`[data-service-card-description="${key}"]`).textContent = service.cardDescription;
  });

  const photoUrl = currentTeacherPhotoUrl();
  publicTeacherPhoto.src = photoUrl;
  aboutTeacherPhoto.src = photoUrl;
  siteTeacherPhotoPreview.src = photoUrl;

  const about = siteContent.about;
  teacherPhotoLabel.textContent = about.photoLabel;
  document.querySelector("#aboutPhotoLabel").textContent = about.photoLabel;
  document.querySelector("#aboutEyebrow").textContent = about.eyebrow;
  document.querySelector("#aboutTitle").textContent = about.title;
  document.querySelector("#aboutLead").textContent = about.lead;
  document.querySelector("#aboutBody").textContent = about.body;
  about.stats.forEach((stat, index) => {
    document.querySelector(`#aboutStatValue${index + 1}`).textContent = stat.value;
    document.querySelector(`#aboutStatLabel${index + 1}`).textContent = stat.label;
  });
  about.methods.forEach((method, index) => {
    document.querySelector(`#aboutMethodTitle${index + 1}`).textContent = method.title;
    document.querySelector(`#aboutMethodDescription${index + 1}`).textContent = method.description;
  });
  document.querySelector("#aboutLibraryEyebrow").textContent = about.libraryEyebrow;
  document.querySelector("#aboutLibraryTitle").textContent = about.libraryTitle;
  document.querySelector("#aboutLibraryDescription").textContent = about.libraryDescription;
  document.querySelector("#aboutCtaEyebrow").textContent = about.ctaEyebrow;
  document.querySelector("#aboutCtaTitle").textContent = about.ctaTitle;
  document.querySelector("#aboutCtaButton").textContent = about.ctaButtonText;

  const contact = siteContent.contact;
  document.querySelector("#contactEyebrow").textContent = contact.eyebrow;
  document.querySelector("#contactTitle").textContent = contact.title;
  document.querySelector("#contactIntro").textContent = contact.intro;

  contactPhoneLink.hidden = !contact.phone;
  contactPhoneLink.href = contact.phone ? `tel:${contact.phone.replace(/\s+/g, "")}` : "#";
  contactPhoneLink.textContent = contact.phone || "";
  const whatsappNumber = String(contact.whatsapp || "").replace(/\D/g, "");
  contactWhatsappLink.hidden = !whatsappNumber;
  contactWhatsappLink.href = whatsappNumber ? `https://wa.me/${whatsappNumber}` : "#";
  const hasPublicContactDetails = Boolean(contact.phone || whatsappNumber);
  contactDetails.hidden = !hasPublicContactDetails;
  document.querySelector(".contact-layout").classList.toggle("single-column", !hasPublicContactDetails);
  contactStatus.textContent = "";

  const currentRoute = window.location.hash.replace("#", "");
  const serviceKey = currentRoute.startsWith("servicio-") ? currentRoute.replace("servicio-", "") : null;
  if (serviceDetails[serviceKey]) renderServiceDetail(serviceKey);
}

function populateSiteEditor() {
  const siteContent = state.siteContent;
  document.querySelector("#siteHeroTitle").value = siteContent.heroTitle;
  document.querySelector("#siteHeroDescription").value = siteContent.heroDescription;
  siteContent.teacherSlides.forEach((slide, index) => {
    document.querySelector(`#siteTeacherTitle${index + 1}`).value = slide.title;
    document.querySelector(`#siteTeacherDescription${index + 1}`).value = slide.description;
  });

  const about = siteContent.about;
  document.querySelector("#siteAboutPhotoLabel").value = about.photoLabel;
  document.querySelector("#siteAboutEyebrow").value = about.eyebrow;
  document.querySelector("#siteAboutTitle").value = about.title;
  document.querySelector("#siteAboutLead").value = about.lead;
  document.querySelector("#siteAboutBody").value = about.body;
  about.stats.forEach((stat, index) => {
    document.querySelector(`#siteAboutStatValue${index + 1}`).value = stat.value;
    document.querySelector(`#siteAboutStatLabel${index + 1}`).value = stat.label;
  });
  about.methods.forEach((method, index) => {
    document.querySelector(`#siteAboutMethodTitle${index + 1}`).value = method.title;
    document.querySelector(`#siteAboutMethodDescription${index + 1}`).value = method.description;
  });
  document.querySelector("#siteAboutLibraryEyebrow").value = about.libraryEyebrow;
  document.querySelector("#siteAboutLibraryTitle").value = about.libraryTitle;
  document.querySelector("#siteAboutLibraryDescription").value = about.libraryDescription;
  document.querySelector("#siteAboutCtaEyebrow").value = about.ctaEyebrow;
  document.querySelector("#siteAboutCtaTitle").value = about.ctaTitle;
  document.querySelector("#siteAboutCtaButtonText").value = about.ctaButtonText;

  const contact = siteContent.contact;
  document.querySelector("#siteContactEyebrow").value = contact.eyebrow;
  document.querySelector("#siteContactTitle").value = contact.title;
  document.querySelector("#siteContactIntro").value = contact.intro;
  document.querySelector("#siteContactPhone").value = contact.phone;
  document.querySelector("#siteContactWhatsapp").value = contact.whatsapp;

  const fieldPrefixes = {
    yoga: "Yoga",
    meditacion: "Meditacion",
    premium: "Premium"
  };
  Object.entries(siteContent.services).forEach(([key, service]) => {
    const prefix = fieldPrefixes[key];
    document.querySelector(`#site${prefix}CardTitle`).value = service.cardTitle;
    document.querySelector(`#site${prefix}CardDescription`).value = service.cardDescription;
    document.querySelector(`#site${prefix}DetailTitle`).value = service.detailTitle;
    document.querySelector(`#site${prefix}DetailIntro`).value = service.detailIntro;
  });

  if (pendingSitePhotoPreviewUrl) {
    URL.revokeObjectURL(pendingSitePhotoPreviewUrl);
    pendingSitePhotoPreviewUrl = null;
  }
  siteTeacherPhotoInput.value = "";
  siteTeacherPhotoPreview.src = currentTeacherPhotoUrl();
}

function renderServiceDetail(serviceKey) {
  const detail = serviceDetails[serviceKey];
  const editableDetail = state.siteContent.services[serviceKey];
  if (!detail) return;

  serviceDetailHero.dataset.service = serviceKey;
  serviceDetailImage.src = serviceKey === "premium" ? currentTeacherPhotoUrl() : detail.image;
  serviceDetailImage.alt = detail.imageAlt;
  serviceDetailEyebrow.textContent = detail.eyebrow;
  serviceDetailTitle.textContent = editableDetail.detailTitle;
  serviceDetailIntro.textContent = editableDetail.detailIntro;
  serviceDetailLibraryTitle.textContent = detail.libraryTitle;
  serviceDetailFacts.innerHTML = detail.facts.map(([title, description]) => `
    <article class="service-detail-fact">
      <h3>${escapeHtml(title)}</h3>
      <p>${escapeHtml(description)}</p>
    </article>
  `).join("");

  const relatedItems = state.items.filter((item) => detail.premiumOnly
    ? item.premium
    : detail.categories.includes(item.category));
  serviceDetailGrid.innerHTML = relatedItems.length
    ? relatedItems.map(contentCard).join("")
    : '<p class="empty-service-content">Todavia no hay contenido publicado en esta categoria.</p>';
}

function showTeacherSlide(index) {
  currentTeacherSlide = (index + teacherSlides.length) % teacherSlides.length;
  teacherSlides.forEach((slide, slideIndex) => {
    slide.hidden = slideIndex !== currentTeacherSlide;
  });
  teacherCarouselDots.forEach((dot, dotIndex) => {
    const active = dotIndex === currentTeacherSlide;
    dot.classList.toggle("active", active);
    if (active) {
      dot.setAttribute("aria-current", "true");
    } else {
      dot.removeAttribute("aria-current");
    }
  });
  teacherCarouselStatus.textContent = `${currentTeacherSlide + 1} de ${teacherSlides.length}`;
}

function contentCard(item) {
  const user = currentUser();
  const locked = !canOpen(item);
  const hasIndividualPrice = item.premium && item.price > 0;
  const canBuySingle = locked && hasIndividualPrice && Boolean(item.databaseId);
  const typeLabel = contentTypeLabel(item.type);
  const symbols = {
    video: "play",
    audio: "audio",
    book: "libro",
    thought: "texto",
    pack: "pack",
    live: "directo"
  };
  const boughtSingle = hasActivePurchase(user, item);
  const subscriptionAccess = Boolean(user?.premium && item.includedInSubscription);
  const accessText = locked
    ? item.includedInSubscription ? "Suscripcion o compra" : "Compra individual"
    : item.premium ? boughtSingle ? "Comprado" : subscriptionAccess ? "Incluido en suscripcion" : "Acceso activo" : "Gratis";
  const purchaseExpiry = boughtSingle ? user.purchaseExpirations?.[item.id] : null;
  const assets = normalizeItemAssets(item);
  const hasPreview = item.previewEnabled
    && assets.some((asset) => ["video", "audio"].includes(asset.type) && asset.url);
  const videoAsset = assets.find((asset) => asset.type === "video");
  const audioAsset = assets.find((asset) => asset.type === "audio");
  const localMediaUrl = mediaUrls.get(item.id);
  let media = `<div class="media-thumb media-thumb-${escapeHtml(item.type)}">${symbols[item.type] || "abrir"}</div>`;

  if (!locked && videoAsset?.url) {
    const embedUrl = youtubeEmbedUrl(videoAsset.url);
    media = embedUrl
      ? `<iframe class="media-player youtube-player" src="${escapeHtml(embedUrl)}" title="${escapeHtml(item.title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`
      : `<video class="media-player" controls preload="metadata" playsinline src="${escapeHtml(localMediaUrl || videoAsset.url)}" aria-label="${escapeHtml(item.title)}"></video>`;
  } else if (!locked && (localMediaUrl || audioAsset?.url)) {
    media = `<audio class="media-player" controls preload="metadata" src="${escapeHtml(localMediaUrl || audioAsset.url)}" aria-label="${escapeHtml(item.title)}"></audio>`;
  }

  const resourceLabel = item.type === "pack"
    ? `${assets.length} recursos`
    : item.type === "live"
      ? "Acceso online"
    : item.type === "thought"
      ? "Lectura"
      : item.fileName || "Contenido";

  return `
    <article class="content-card ${locked ? "locked" : ""}">
      ${media}
      <div class="card-meta">
        <span class="chip">${escapeHtml(typeLabel)}</span>
        <span class="chip">${escapeHtml(item.category)}</span>
        <span class="chip">${escapeHtml(item.level)}</span>
        <span class="chip ${item.premium ? "premium" : ""}">${escapeHtml(accessText)}</span>
        ${hasPreview ? `<span class="chip preview">Trailer ${escapeHtml(item.previewDuration || "2 min")}</span>` : ""}
        ${item.premium && item.price > 0 ? `<span class="chip price">${escapeHtml(formatPrice(item.price))}</span>` : ""}
        ${item.accessDays > 0 ? `<span class="chip">Acceso ${escapeHtml(String(item.accessDays))} dias</span>` : ""}
      </div>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.description || (item.type === "thought" ? item.body.slice(0, 180) : ""))}</p>
      ${locked ? `<p class="preview-note">${!item.databaseId
        ? "La compra individual se activara cuando termine la publicacion de este contenido."
        : hasIndividualPrice
          ? item.includedInSubscription
            ? "Puedes comprar este contenido suelto o acceder con una suscripcion activa."
            : `Compra este contenido y disfrutalo durante ${item.accessDays || "todos los"} dias.`
          : "La compra individual estara disponible cuando la profesora asigne un precio."}</p>` : ""}
      ${purchaseExpiry ? `<p class="access-expiry">Disponible hasta ${escapeHtml(formatAccessDate(purchaseExpiry))}.</p>` : ""}
      <p><strong>${escapeHtml(item.duration)}</strong> - ${escapeHtml(resourceLabel)}</p>
      <div class="card-actions">
        ${!locked ? `<button class="primary-button" type="button" data-open-item="${item.id}">Abrir contenido</button>` : ""}
        ${hasPreview ? `<button class="secondary-button" type="button" data-preview-item="${item.id}">Ver trailer ${escapeHtml(item.previewDuration || "")}</button>` : ""}
        ${canBuySingle ? `<button class="primary-button" type="button" data-buy-item="${item.id}">Comprar ${escapeHtml(formatPrice(item.price))}</button>` : ""}
        ${locked && item.premium && !hasIndividualPrice ? `<button class="secondary-button" type="button" data-price-pending>Compra individual: precio pendiente</button>` : ""}
        ${locked && item.includedInSubscription ? `<button class="secondary-button" type="button" data-route="suscripcion">Ver planes</button>` : ""}
      </div>
    </article>
  `;
}
function renderDashboard() {
  const user = currentUser();
  const teacher = isTeacher();
  const displayName = user.name || user.email;
  document.querySelector("#sidebarTitle").textContent = teacher ? "Panel" : "Mi espacio";
  document.querySelector("#welcomeTitle").textContent = teacher ? "Gestion de contenidos" : `Hola, ${displayName}`;
  document.querySelector("#sessionRole").textContent = teacher ? "Administracion" : "Alumna/o";
  document.querySelector("#premiumStatus").hidden = teacher;
  document.querySelector("#premiumStatus").textContent = user.premium ? "Premium activo" : "Plan gratis";
  document.querySelector("#premiumStatus").classList.toggle("premium", user.premium);
  const purchasedCount = state.items.filter((item) => hasActivePurchase(user, item)).length;
  document.querySelector("#profileName").value = user.name || "";
  document.querySelector("#profileEmail").value = user.email || "";
  document.querySelector("#profileText").textContent = `Nombre: ${displayName}. Email: ${user.email}. Acceso: ${user.premium ? "suscripcion premium" : "plan gratis"}. Compras individuales: ${purchasedCount}.`;

  document.querySelectorAll(".admin-only").forEach((element) => {
    element.hidden = !teacher;
  });
  document.querySelectorAll(".side-link.student-only").forEach((element) => {
    element.hidden = teacher;
  });

  dashboardGrid.innerHTML = state.items.map(contentCard).join("");
  renderSubscriptionPlans();
  renderAdminRows();
  renderUserRows();
  if (teacher) {
    populateSiteEditor();
    syncUsersFromDatabase();
  }
}

function renderAdminRows() {
  adminRows.innerHTML = state.items.map((item) => {
    const resourceCount = normalizeItemAssets(item).length;
    const typeSummary = item.type === "pack"
      ? `${escapeHtml(contentTypeLabel(item.type))}<br><small>${resourceCount} recurso${resourceCount === 1 ? "" : "s"}</small>`
      : escapeHtml(contentTypeLabel(item.type));

    return `
    <tr>
      <td>${escapeHtml(item.title)}</td>
      <td>${typeSummary}</td>
      <td>${item.premium ? item.includedInSubscription ? "Suscripcion y compra" : "Compra individual" : "Gratis"}</td>
      <td>${item.premium ? item.price > 0 ? escapeHtml(formatPrice(item.price)) : "Falta precio" : "-"}</td>
      <td>${item.accessDays > 0 ? `${escapeHtml(String(item.accessDays))} dias` : "Sin caducidad"}</td>
      <td>${item.previewEnabled ? escapeHtml(item.previewDuration || "Si") : "No"}</td>
      <td>
        <div class="table-actions">
          <button class="secondary-button" type="button" data-edit-item="${item.id}">Editar</button>
          <button class="secondary-button" type="button" data-delete-item="${item.id}">Eliminar</button>
        </div>
      </td>
    </tr>
  `;
  }).join("");
}

function updateContentTypeFields(syncCategory = false) {
  const type = document.querySelector("#itemType").value;
  const youtubeField = document.querySelector("#itemYoutubeField");
  const audioField = document.querySelector("#itemAudioField");
  const bookField = document.querySelector("#itemBookField");
  const liveField = document.querySelector("#itemLiveField");
  const bodyField = document.querySelector("#itemBodyField");
  const previewOptions = contentForm.querySelector(".preview-options");
  const categoryInput = document.querySelector("#itemCategory");
  const help = document.querySelector("#itemTypeHelp");
  const youtubeLabel = document.querySelector("#itemYoutubeLabel");
  const youtubeHelp = document.querySelector("#itemYoutubeHelp");
  const priceLabel = document.querySelector("#itemPriceLabel");
  const priceHelp = document.querySelector("#itemPriceHelp");
  const accessDaysLabel = document.querySelector("#itemAccessDaysLabel");

  youtubeField.hidden = !["video", "pack"].includes(type);
  audioField.hidden = !["audio", "pack"].includes(type);
  bookField.hidden = !["book", "pack"].includes(type);
  liveField.hidden = type !== "live";
  bodyField.hidden = !["book", "thought", "pack"].includes(type);
  previewOptions.hidden = !["video", "audio", "pack"].includes(type);

  const helpMessages = {
    video: "Pega un enlace de YouTube. El video se reproducira directamente dentro de la web.",
    audio: "Sube el archivo de audio que escucharan las alumnas.",
    book: "Sube un PDF o EPUB y anade, si quieres, una introduccion.",
    thought: "Escribe el pensamiento completo. No necesita ningun archivo.",
    pack: "Reune uno o varios recursos en una sola compra. Puedes combinar video, audios y libro.",
    live: "Anade el enlace privado de Zoom, Meet u otra plataforma. Las personas suscritas acceden sin coste adicional."
  };
  help.textContent = helpMessages[type] || "";
  const selectedOffer = commercialOffers.find((offer) => offer.code === document.querySelector("#itemOfferCode").value);
  const expectedVideoCount = Number(selectedOffer?.expectedVideoCount || 0);
  const enteredVideoCount = youtubeUrlsFromInput(document.querySelector("#itemYoutubeUrls").value).length;
  youtubeLabel.textContent = type === "pack" ? "Enlaces de YouTube" : "Enlace de YouTube";
  youtubeHelp.textContent = expectedVideoCount
    ? `${enteredVideoCount} de ${expectedVideoCount} enlaces validos. Anade uno por linea.`
    : type === "pack"
      ? `${enteredVideoCount ? `${enteredVideoCount} enlace${enteredVideoCount === 1 ? "" : "s"} valido${enteredVideoCount === 1 ? "" : "s"}. ` : ""}Puedes anadir varios, uno por linea.`
      : "Puede ser un enlace normal, corto, Shorts o embed.";
  priceLabel.textContent = type === "pack"
    ? "Precio total del pack (obligatorio si es de pago)"
    : type === "live"
      ? "Precio de la clase para no suscritos"
      : "Precio del contenido (obligatorio si es de pago)";
  priceHelp.hidden = type !== "pack";
  priceHelp.textContent = type === "pack"
    ? "Este importe corresponde al pack completo, no a cada archivo."
    : "";
  accessDaysLabel.textContent = type === "pack" ? "Dias de acceso al pack" : "Dias de acceso tras la compra";

  if (syncCategory && ["book", "thought"].includes(type)) categoryInput.value = "Sobre mi";
  if (syncCategory && !["book", "thought"].includes(type) && categoryInput.value === "Sobre mi") {
    categoryInput.value = "Yoga";
  }
}

function editingAudioAssets() {
  if (!editingItemId) return [];
  const item = state.items.find((entry) => entry.id === editingItemId);
  return normalizeItemAssets(item).filter((asset) => asset.type === "audio");
}

function renderAudioSelection() {
  const status = document.querySelector("#itemAudioStatus");
  const list = document.querySelector("#itemAudioList");
  const clearButton = document.querySelector("#clearSelectedAudiosButton");
  const existingAssets = editingAudioAssets();
  const displayedNames = pendingAudioFiles.length
    ? pendingAudioFiles.map((file) => file.name)
    : existingAssets.map((asset) => asset.fileName || "Audio guardado");

  if (pendingAudioFiles.length) {
    const count = pendingAudioFiles.length;
    status.textContent = `${count} audio${count === 1 ? "" : "s"} seleccionado${count === 1 ? "" : "s"}. Puedes anadir mas en otra seleccion.`;
  } else if (existingAssets.length) {
    const count = existingAssets.length;
    status.textContent = `${count} audio${count === 1 ? "" : "s"} guardado${count === 1 ? "" : "s"}. Selecciona archivos nuevos para sustituirlos.`;
  } else {
    status.textContent = "Puedes seleccionar los audios en una o varias tandas.";
  }

  list.replaceChildren(...displayedNames.map((name) => {
    const item = document.createElement("li");
    item.textContent = name;
    return item;
  }));
  list.hidden = displayedNames.length === 0;
  clearButton.hidden = pendingAudioFiles.length === 0;
}

function applyCommercialOffer(code) {
  const offer = commercialOffers.find((entry) => entry.code === code);
  if (!offer) {
    updateContentTypeFields();
    return;
  }

  document.querySelector("#itemTitle").value = offer.title;
  document.querySelector("#itemDescription").value = offer.description;
  document.querySelector("#itemType").value = offer.type;
  document.querySelector("#itemCategory").value = offer.category;
  document.querySelector("#itemPrice").value = offer.price ?? "";
  document.querySelector("#itemAccessDays").value = offer.accessDays;
  document.querySelector("#itemPremium").checked = true;
  document.querySelector("#itemIncludedInSubscription").checked = offer.includedInSubscription;
  updateContentTypeFields();
}

function resetContentEditor() {
  editingItemId = null;
  pendingAudioFiles = [];
  contentForm.reset();
  contentFormTitle.textContent = "Subir contenido";
  contentSubmitButton.textContent = "Guardar contenido";
  cancelEditButton.hidden = true;
  renderAudioSelection();
  document.querySelector("#itemBookStatus").textContent = "PDF o EPUB.";
  document.querySelector("#itemAccessDays").value = 0;
  document.querySelector("#itemIncludedInSubscription").checked = false;
  updateContentTypeFields();
}

function editContentItem(item) {
  if (!item || !isTeacher()) return;

  editingItemId = item.id;
  pendingAudioFiles = [];
  contentForm.reset();
  const assets = normalizeItemAssets(item);
  const videoAssets = assets.filter((asset) => asset.type === "video");
  const audioAssets = assets.filter((asset) => asset.type === "audio");
  const bookAsset = assets.find((asset) => asset.type === "document");

  document.querySelector("#itemTitle").value = item.title || "";
  document.querySelector("#itemDescription").value = item.description || "";
  document.querySelector("#itemBody").value = item.body || "";
  document.querySelector("#itemType").value = item.type || "video";
  document.querySelector("#itemCategory").value = item.category || "Yoga";
  document.querySelector("#itemLevel").value = item.level || "Principiante";
  document.querySelector("#itemDuration").value = item.duration || "";
  document.querySelector("#itemPrice").value = Number(item.price || 0);
  document.querySelector("#itemOfferCode").value = item.offerCode || "";
  document.querySelector("#itemAccessDays").value = Number(item.accessDays || 0);
  document.querySelector("#itemPremium").checked = Boolean(item.premium);
  document.querySelector("#itemIncludedInSubscription").checked = Boolean(item.includedInSubscription);
  document.querySelector("#itemLiveUrl").value = item.liveUrl || "";
  document.querySelector("#itemPreview").checked = Boolean(item.previewEnabled);
  document.querySelector("#itemPreviewDuration").value = item.previewDuration || "";
  document.querySelector("#itemYoutubeUrls").value = videoAssets
    .filter((asset) => youtubeVideoId(asset.url))
    .map((asset) => asset.url)
    .join("\n");
  renderAudioSelection();
  document.querySelector("#itemBookStatus").textContent = bookAsset
    ? `Libro actual: ${bookAsset.fileName}. Selecciona otro para sustituirlo.`
    : "PDF o EPUB.";

  updateContentTypeFields();
  if (videoAssets.some((asset) => asset.url && !youtubeVideoId(asset.url))) {
    document.querySelector("#itemTypeHelp").textContent += " El video MP4 actual se conservara mientras no pegues un enlace nuevo.";
  }
  contentFormTitle.textContent = `Editar: ${item.title}`;
  contentSubmitButton.textContent = "Guardar cambios";
  cancelEditButton.hidden = false;
  showPanel("admin");
  contentForm.scrollIntoView({ behavior: "smooth", block: "start" });
  document.querySelector("#itemTitle").focus({ preventScroll: true });
}
function renderUserRows() {
  const visibleUsers = state.users.filter((user) => user.id);
  userRows.innerHTML = visibleUsers.length ? visibleUsers.map((user) => `
    <tr>
      <td>${escapeHtml(user.name || user.email)}<br><small>${escapeHtml(user.email)}</small></td>
      <td>${user.role === "teacher" ? "Profesora" : user.role === "admin" ? "Administracion" : "Alumna/o"}</td>
      <td>${user.premium ? "Si" : "No"}</td>
      <td>
        ${["teacher", "admin"].includes(user.role)
          ? '<span class="protected-account">Cuenta protegida</span>'
          : `<div class="table-actions">
              <button class="secondary-button" type="button" data-toggle-user="${escapeHtml(user.email)}">${user.premium ? "Quitar" : "Dar"} premium</button>
              <button class="danger-button" type="button" data-delete-user="${escapeHtml(user.id)}">Eliminar</button>
            </div>`}
      </td>
    </tr>
  `).join("") : '<tr><td colspan="4">Todavia no hay usuarios registrados.</td></tr>';
}

function openDeleteUserDialog(user) {
  if (!user || ["teacher", "admin"].includes(user.role)) {
    notify("La cuenta de la profesora esta protegida y no se puede eliminar.");
    return;
  }

  pendingDeleteUserId = user.id;
  deleteUserSummary.textContent = `Vas a eliminar la cuenta de ${user.name || user.email} (${user.email}).`;
  deleteUserPassword.value = "";
  deleteUserStatus.textContent = "";
  confirmDeleteUserButton.disabled = false;
  confirmDeleteUserButton.textContent = "Eliminar usuario";
  deleteUserDialog.showModal();
  deleteUserPassword.focus();
}

function closeDeleteUserDialog() {
  pendingDeleteUserId = null;
  deleteUserPassword.value = "";
  deleteUserStatus.textContent = "";
  if (deleteUserDialog.open) deleteUserDialog.close();
}

function showPanel(panelName) {
  if (panelName === "profile" && isTeacher()) {
    panelName = "admin";
  }

  document.querySelectorAll(".panel-view").forEach((panel) => {
    panel.hidden = panel.id !== `panel-${panelName}`;
  });
  document.querySelectorAll(".side-link[data-panel]").forEach((button) => {
    button.classList.toggle("active", button.dataset.panel === panelName);
  });
}

function openDashboardPanel(panelName) {
  if (!state.session) {
    pendingPanel = panelName;
    openAuthDialog("login");
    notify(panelName === "admin" ? "Inicia sesion como profesora." : "Inicia sesion para abrir tu biblioteca.");
    return;
  }

  if (panelName === "admin" && !isTeacher()) {
    notify("Este panel solo esta disponible para la profesora.");
    return;
  }

  window.location.hash = "dashboard";
  showView("dashboard");
  showPanel(panelName);
}

async function profileForAuthUser(db, authUser) {
  const { data, error } = await db
    .from("users")
    .select("id,auth_user_id,email,full_name,role,is_premium,subscription_status,premium_until,stripe_customer_id")
    .eq("auth_user_id", authUser.id)
    .maybeSingle();
  if (error) throw error;
  if (!data) throw new Error("No se encontro el perfil asociado a esta cuenta.");
  return userFromDatabase(data);
}

async function finishLogin(user) {
  user = upsertLocalUser(user);
  state.session = { email: user.email };
  saveState();
  await syncCurrentUserAccess(user);
  await syncContentFromDatabase();
  updateHeader();
  showView("dashboard");
  window.location.hash = "dashboard";

  const targetPanel = pendingPanel;
  pendingPanel = null;
  if (targetPanel === "admin" && !isTeacher()) {
    showPanel("library");
    notify("La cuenta iniciada no tiene acceso al panel de profesora.");
  } else {
    showPanel(targetPanel || (isTeacher() ? "admin" : "library"));
  }

  const selectedPlan = pendingSubscriptionPlan;
  pendingSubscriptionPlan = null;
  if (selectedPlan) {
    await startStripeCheckout("subscription", null, selectedPlan.button, selectedPlan.planId);
  }
}

async function login(email, password) {
  const normalizedEmail = email.trim().toLowerCase();
  const fullName = document.querySelector("#nameInput").value.trim();

  if (!password) {
    notify("Introduce una contraseña.");
    openAuthDialog(authMode);
    document.querySelector("#emailInput").value = normalizedEmail;
    return;
  }
  if (authMode === "register" && !fullName) {
    notify("Introduce tu nombre para crear la cuenta.");
    openAuthDialog("register");
    document.querySelector("#emailInput").value = normalizedEmail;
    return;
  }

  try {
    const db = await getDatabase();
    if (!db) throw new Error("No se pudo iniciar la conexion segura.");

    const result = authMode === "register"
      ? await db.auth.signUp({
        email: normalizedEmail,
        password,
        options: {
          data: { full_name: fullName },
          emailRedirectTo: `${window.location.origin}/`
        }
      })
      : await db.auth.signInWithPassword({ email: normalizedEmail, password });
    if (result.error) throw result.error;

    if (!result.data.session) {
      notify("Cuenta creada. Revisa tu correo y confirma el acceso antes de iniciar sesion.");
      return;
    }

    const user = await profileForAuthUser(db, result.data.user);
    await finishLogin(user);
    notify(authMode === "register" ? "La cuenta se ha creado con exito." : "Sesion iniciada con exito.");
  } catch (error) {
    console.error("Supabase authentication failed:", error);
    const message = String(error?.message || "").toLowerCase();
    notify(message.includes("invalid login")
      ? "Email o contraseña incorrectos."
      : "No se pudo iniciar sesion. Comprueba los datos e intentalo de nuevo.");
    openAuthDialog(authMode);
    document.querySelector("#emailInput").value = normalizedEmail;
  }
}

async function restoreAuthenticatedSession() {
  try {
    const db = await getDatabase();
    if (!db) return;
    if (!authListenerRegistered) {
      db.auth.onAuthStateChange((event) => {
        if (event === "PASSWORD_RECOVERY" && !passwordRecoveryDialog.open) {
          passwordRecoveryDialog.showModal();
        }
      });
      authListenerRegistered = true;
    }
    const { data, error } = await db.auth.getSession();
    if (error) throw error;
    if (!data?.session?.user) {
      state.session = null;
      saveState();
      updateHeader();
      return;
    }

    const user = await profileForAuthUser(db, data.session.user);
    upsertLocalUser(user);
    state.session = { email: user.email };
    saveState();
    await syncCurrentUserAccess(user);
    updateHeader();
    renderPublicContent();
    if (window.location.hash === "#dashboard") renderDashboard();
  } catch (error) {
    console.error("Could not restore Supabase session:", error);
    state.session = null;
    saveState();
    updateHeader();
  }
}

function formatPrice(value) {
  return `${Number(value || 0).toFixed(2).replace(".", ",")} EUR`;
}

function formatAccessDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "la fecha indicada";
  return new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  }).format(date);
}

function subscriptionIsActive(user = currentUser()) {
  return Boolean(user?.premium && ["active", "trialing"].includes(user.subscriptionStatus));
}

function renderCommercialOffers() {
  offerCatalogContainers.forEach((container) => {
    if (!container) return;
    container.innerHTML = commercialOffers.map((offer) => {
      const item = state.items.find((entry) => entry.offerCode === offer.code);
      const available = Boolean(item?.databaseId);
      const unlocked = Boolean(item && canOpen(item));
      const price = Number(item?.price || offer.price || 0);
      const accessDays = item?.accessDays ?? offer.accessDays;
      const displayedPrice = price > 0 ? formatPrice(price) : "Precio por confirmar";
      let action = '<button class="secondary-button" type="button" disabled>Proximamente</button>';

      if (available && unlocked) {
        action = `<button class="primary-button" type="button" data-open-item="${escapeHtml(item.id)}">Abrir contenido</button>`;
      } else if (available) {
        action = `<button class="primary-button" type="button" data-buy-item="${escapeHtml(item.id)}">Comprar ${escapeHtml(formatPrice(price))}</button>`;
      }

      return `
        <article class="subscription-plan offer-card ${available ? "" : "unavailable"}">
          <p class="eyebrow">${offer.code === "live-class" ? "Clase en directo" : "Compra unica"}</p>
          <h3>${escapeHtml(offer.title)}</h3>
          <p>${escapeHtml(offer.description)}</p>
          <div class="offer-price-row">
            <strong>${escapeHtml(displayedPrice)}</strong>
            <span>${accessDays > 0 ? `${escapeHtml(String(accessDays))} dias de acceso` : "Sin caducidad"}</span>
          </div>
          ${offer.includedInSubscription ? '<p class="offer-benefit">Gratis con una suscripcion activa.</p>' : ""}
          ${action}
        </article>
      `;
    }).join("");
  });
}

function renderSubscriptionPlans() {
  const activeSubscription = subscriptionIsActive();
  subscriptionPlanContainers.forEach((container) => {
    if (!container) return;
    container.innerHTML = loadedSubscriptionPlans.map((plan) => `
      <article class="subscription-plan ${plan.available ? "" : "unavailable"}">
        <p class="eyebrow">${escapeHtml(plan.label)}</p>
        <h3>${escapeHtml(formatPrice(plan.amount / 100))}</h3>
        <p>Renovacion automatica cada ${escapeHtml(plan.label)}.</p>
        <button class="primary-button" type="button" data-subscription-plan="${escapeHtml(plan.id)}"
          ${!plan.available || activeSubscription ? "disabled" : ""}>
          ${activeSubscription ? "Premium activo" : plan.available ? "Elegir plan" : "No disponible"}
        </button>
      </article>
    `).join("");
  });

  subscriptionPlanMessages.forEach((message) => {
    if (!message) return;
    if (subscriptionPlansError) {
      message.textContent = subscriptionPlansError;
    } else if (activeSubscription) {
      message.textContent = "Tu suscripcion esta activa y tienes acceso ilimitado a meditaciones y clases incluidas.";
    } else if (loadedSubscriptionPlans.length === 0) {
      message.textContent = "Cargando planes...";
    } else if (loadedSubscriptionPlans.every((plan) => !plan.available)) {
      message.textContent = "Los planes aun no estan configurados. Vuelve pronto.";
    } else {
      message.textContent = currentUser()
        ? "Elige un periodo. La renovacion se puede cancelar desde este espacio."
        : "Elige un periodo. Inicia sesion o crea una cuenta para continuar con el pago.";
    }
  });

  if (manageSubscriptionButton) {
    manageSubscriptionButton.hidden = !subscriptionIsActive() || !currentUser()?.stripeCustomerId;
  }
  renderCommercialOffers();
}

async function loadSubscriptionPlans() {
  try {
    const response = await fetch("/api/subscription-plans", { cache: "no-store" });
    let result;
    try {
      result = await response.json();
    } catch {
      throw new Error("No se pudieron cargar los planes de suscripcion.");
    }
    if (!response.ok) throw new Error(result.message || "No se pudieron cargar los planes.");
    if (!Array.isArray(result.plans)) throw new Error("La respuesta de planes no es valida.");
    loadedSubscriptionPlans = result.plans;
    subscriptionPlansError = "";
  } catch (error) {
    console.error("Could not load subscription plans:", error);
    loadedSubscriptionPlans = fallbackSubscriptionPlans.map((plan) => ({ ...plan }));
    subscriptionPlansError = "Los pagos no estan disponibles en este momento. Intentalo de nuevo en unos minutos.";
  }
  renderSubscriptionPlans();
}

async function selectSubscriptionPlan(planId, button) {
  const plan = loadedSubscriptionPlans.find((entry) => entry.id === planId && entry.available);
  if (!plan) {
    notify("Este plan no esta disponible ahora.");
    return;
  }
  if (subscriptionIsActive()) {
    notify("Tu suscripcion Premium ya esta activa.");
    return;
  }

  const user = currentUser();
  if (!user) {
    pendingSubscriptionPlan = { planId, button };
    openAuthDialog("login");
    notify("Inicia sesion o crea una cuenta para continuar con la suscripcion.");
    return;
  }

  await startStripeCheckout("subscription", null, button, planId);
}

async function openBillingPortal(button) {
  const user = currentUser();
  if (!user?.id || !user.stripeCustomerId) {
    notify("No se encontro una suscripcion de Stripe para esta cuenta.");
    return;
  }

  button.disabled = true;
  const originalText = button.textContent;
  button.textContent = "Abriendo...";
  try {
    const headers = await authenticatedHeaders({ "Content-Type": "application/json" });
    const response = await fetch("/api/create-billing-portal-session", {
      method: "POST",
      headers,
      body: "{}"
    });
    const result = await response.json();
    if (!response.ok || !result.url) {
      throw new Error(result.message || "No se pudo abrir la gestion de suscripcion.");
    }
    window.location.assign(result.url);
  } catch (error) {
    console.error("Could not open Stripe billing portal:", error);
    notify(error.message || "No se pudo abrir la gestion de suscripcion.");
    button.disabled = false;
    button.textContent = originalText;
  }
}

function formatDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds <= 0) return "";
  const totalSeconds = Math.round(seconds);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const remainingSeconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours} h ${minutes} min`;
  }

  if (minutes > 0) {
    return remainingSeconds > 0 ? `${minutes} min ${remainingSeconds} s` : `${minutes} min`;
  }

  return `${remainingSeconds} s`;
}

function readMediaDuration(file) {
  return new Promise((resolve) => {
    if (!file || !file.type.match(/^(audio|video)\//)) {
      resolve("");
      return;
    }

    const media = document.createElement(file.type.startsWith("video/") ? "video" : "audio");
    const url = URL.createObjectURL(file);

    media.preload = "metadata";
    media.onloadedmetadata = () => {
      URL.revokeObjectURL(url);
      resolve(formatDuration(media.duration));
    };
    media.onerror = () => {
      URL.revokeObjectURL(url);
      resolve("");
    };
    media.src = url;
  });
}

function openMediaDatabase() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) {
      reject(new Error("Este navegador no permite guardar archivos localmente"));
      return;
    }

    const request = indexedDB.open(mediaDatabaseName, 1);
    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(mediaStoreName)) {
        database.createObjectStore(mediaStoreName, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("No se pudo abrir el almacen de archivos"));
  });
}

async function storeMediaFile(itemId, file) {
  const database = await openMediaDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(mediaStoreName, "readwrite");
    transaction.objectStore(mediaStoreName).put({
      id: itemId,
      blob: file,
      name: file.name,
      type: file.type,
      savedAt: Date.now()
    });
    transaction.oncomplete = () => {
      database.close();
      resolve();
    };
    transaction.onerror = () => {
      database.close();
      reject(transaction.error || new Error("No se pudo guardar el archivo"));
    };
  });
}

async function getStoredMedia(itemId) {
  const database = await openMediaDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(mediaStoreName, "readonly");
    const request = transaction.objectStore(mediaStoreName).get(itemId);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error || new Error("No se pudo leer el archivo"));
    transaction.oncomplete = () => database.close();
  });
}

async function deleteStoredMedia(itemId) {
  const database = await openMediaDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(mediaStoreName, "readwrite");
    transaction.objectStore(mediaStoreName).delete(itemId);
    transaction.oncomplete = () => {
      database.close();
      resolve();
    };
    transaction.onerror = () => {
      database.close();
      reject(transaction.error || new Error("No se pudo eliminar el archivo"));
    };
  });
}

async function restoreStoredMedia() {
  let restoredCount = 0;

  try {
    const records = await Promise.all(state.items.map((item) => getStoredMedia(item.id)));
    records.forEach((record, index) => {
      if (!record?.blob) return;
      const item = state.items[index];
      const previousUrl = mediaUrls.get(item.id);
      if (previousUrl) URL.revokeObjectURL(previousUrl);
      mediaUrls.set(item.id, URL.createObjectURL(record.blob));
      restoredCount += 1;
    });

    const teacherPhotoRecord = await getStoredMedia(siteTeacherPhotoStorageId);
    if (teacherPhotoRecord?.blob) {
      const previousUrl = mediaUrls.get(siteTeacherPhotoStorageId);
      if (previousUrl) URL.revokeObjectURL(previousUrl);
      mediaUrls.set(siteTeacherPhotoStorageId, URL.createObjectURL(teacherPhotoRecord.blob));
      restoredCount += 1;
    }
  } catch (error) {
    console.error("Could not restore media files:", error);
  }

  if (restoredCount > 0) {
    renderSiteContent();
    renderPublicContent();
    if (state.session && window.location.hash === "#dashboard") {
      renderDashboard();
    }
  }
}

function previewLimitInSeconds(value) {
  const text = String(value || "").toLowerCase();
  const hours = Number(text.match(/([\d.,]+)\s*h/)?.[1]?.replace(",", ".") || 0);
  const minutes = Number(text.match(/([\d.,]+)\s*min/)?.[1]?.replace(",", ".") || 0);
  const seconds = Number(text.match(/([\d.,]+)\s*s/)?.[1]?.replace(",", ".") || 0);
  return Math.round((hours * 3600) + (minutes * 60) + seconds);
}

function createPlayableMedia(asset, item, previewLimit = 0) {
  const embedUrl = asset.type === "video" ? youtubeEmbedUrl(asset.url, previewLimit) : "";
  if (embedUrl) {
    const iframe = document.createElement("iframe");
    iframe.className = "dialog-media youtube-dialog-player";
    iframe.src = embedUrl;
    iframe.title = item.title;
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = previewLimit <= 0;
    return iframe;
  }

  const media = document.createElement(asset.type === "video" ? "video" : "audio");
  media.className = "dialog-media";
  media.controls = true;
  media.preload = "metadata";
  media.src = asset.url;
  if (asset.type === "video") media.playsInline = true;

  if (previewLimit > 0) {
    media.addEventListener("timeupdate", () => {
      if (media.currentTime < previewLimit) return;
      media.pause();
      media.currentTime = 0;
      notify("Has llegado al final del trailer.");
    });
  }

  return media;
}

function appendDocumentViewer(container, asset) {
  const documentBlock = document.createElement("section");
  documentBlock.className = "pack-resource document-resource";
  const heading = document.createElement("h3");
  heading.textContent = asset.fileName || "Libro";
  documentBlock.append(heading);

  const isPdf = asset.mimeType === "application/pdf" || asset.url.toLowerCase().includes(".pdf");
  if (isPdf) {
    const frame = document.createElement("iframe");
    frame.className = "document-viewer";
    frame.src = asset.url;
    frame.title = asset.fileName || "Libro";
    documentBlock.append(frame);
  }

  const link = document.createElement("a");
  link.className = "primary-button document-link";
  link.href = asset.url;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = isPdf ? "Abrir libro en otra pestana" : "Abrir o descargar libro";
  documentBlock.append(link);
  container.append(documentBlock);
}

function openMediaViewer(item, preview = false) {
  const restrictedPreview = preview && item.premium && !canOpen(item);
  const assets = normalizeItemAssets(item);
  const fallbackUrl = mediaUrls.get(item.id);
  if (fallbackUrl && assets.length === 0) {
    assets.push({
      type: item.type === "book" ? "document" : item.type,
      url: fallbackUrl,
      fileName: item.fileName || "Contenido",
      mimeType: ""
    });
  }

  mediaDialogTitle.textContent = restrictedPreview ? `Trailer: ${item.title}` : item.title;
  mediaDialogBody.replaceChildren();

  const previewLimit = preview ? previewLimitInSeconds(item.previewDuration) || 120 : 0;
  if (preview) {
    const note = document.createElement("p");
    note.className = "media-preview-note";
    note.textContent = `Vista previa disponible: ${item.previewDuration || "2 min"}.`;
    mediaDialogBody.append(note);
  }

  if (!preview && item.type === "live") {
    if (!item.liveUrl) {
      notify("El enlace de la clase todavia no esta disponible.");
      return;
    }
    const intro = document.createElement("p");
    intro.className = "media-preview-note";
    intro.textContent = "El enlace se abrira en una pestana nueva. Entra unos minutos antes del comienzo.";
    const link = document.createElement("a");
    link.className = "primary-button document-link";
    link.href = item.liveUrl;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "Entrar en la clase en directo";
    mediaDialogBody.append(intro, link);
  } else if (!preview && item.type === "thought") {
    const body = document.createElement("div");
    body.className = "thought-body";
    String(item.body || item.description || "")
      .split(/\n{2,}/)
      .filter(Boolean)
      .forEach((paragraph) => {
        const text = document.createElement("p");
        text.textContent = paragraph;
        body.append(text);
      });
    mediaDialogBody.append(body);
  } else if (preview) {
    const previewAsset = assets.find((asset) => ["video", "audio"].includes(asset.type));
    if (!previewAsset?.url) {
      notify("Este contenido no tiene un trailer reproducible.");
      return;
    }
    mediaDialogBody.append(createPlayableMedia(previewAsset, item, previewLimit));
  } else {
    const availableAssets = assets.filter((asset) => asset.url);
    if (availableAssets.length === 0) {
      notify("El contenido no esta disponible. La profesora debe revisarlo.");
      return;
    }

    availableAssets.forEach((asset, index) => {
      if (asset.type === "document") {
        appendDocumentViewer(mediaDialogBody, asset);
        return;
      }

      const block = document.createElement("section");
      block.className = "pack-resource";
      if (availableAssets.length > 1) {
        const heading = document.createElement("h3");
        heading.textContent = asset.fileName && asset.fileName !== "YouTube"
          ? asset.fileName
          : asset.type === "video" ? `Clase ${index + 1}` : "Audio del pack";
        block.append(heading);
      }
      block.append(createPlayableMedia(asset, item));
      mediaDialogBody.append(block);
    });

    if (item.body) {
      const note = document.createElement("div");
      note.className = "thought-body pack-note";
      const paragraph = document.createElement("p");
      paragraph.textContent = item.body;
      note.append(paragraph);
      mediaDialogBody.prepend(note);
    }
  }

  mediaDialog.showModal();
  const firstPlayable = mediaDialogBody.querySelector("audio, video");
  firstPlayable?.play().catch(() => {});
}

function closeMediaViewer() {
  if (mediaDialog.open) mediaDialog.close();
}

function clearMediaViewer() {
  mediaDialogBody.querySelectorAll("audio, video").forEach((media) => {
    media.pause();
    media.removeAttribute("src");
    media.load();
  });
  mediaDialogBody.querySelectorAll("iframe").forEach((frame) => {
    frame.src = "about:blank";
  });
  mediaDialogBody.replaceChildren();
}
function updateHeader() {
  const user = currentUser();
  const teacher = ["teacher", "admin"].includes(user?.role);
  loginButton.textContent = user ? teacher ? "Profesora" : user.name || user.email : "Iniciar sesion";
  registerButton.textContent = user ? teacher ? "Panel" : "Mi espacio" : "Registrarse";
  document.querySelectorAll(".teacher-home-only").forEach((element) => {
    element.hidden = !teacher;
  });
}

function openAuthDialog(mode) {
  authMode = mode;
  const isRegister = mode === "register";
  document.querySelector("#authEyebrow").textContent = isRegister ? "Crear cuenta" : "Acceso privado";
  document.querySelector("#authTitle").textContent = isRegister ? "Registrarse" : "Iniciar sesion";
  document.querySelector("#authHelper").textContent = isRegister
    ? "Crea una cuenta gratuita y entra directamente a tu espacio privado."
    : "Entra con tu email para acceder a tu espacio privado.";
  document.querySelector("#authNote").textContent = isRegister
    ? "Tus datos se utilizaran para acceder a tu espacio privado."
    : "Introduce los datos de tu cuenta para continuar.";
  document.querySelector("#authSubmitButton").textContent = isRegister ? "Crear cuenta" : "Entrar";
  authModeToggle.textContent = isRegister ? "Ya tengo cuenta: iniciar sesion" : "Crear una cuenta nueva";
  document.querySelectorAll(".register-only").forEach((element) => {
    element.hidden = !isRegister;
  });
  forgotPasswordButton.hidden = isRegister;
  document.querySelector("#emailInput").value = "";
  document.querySelector("#passwordInput").value = "";
  document.querySelector("#passwordInput").autocomplete = isRegister ? "new-password" : "current-password";
  authDialog.showModal();
}

function notify(message) {
  toast.textContent = message;
  toast.hidden = false;
  window.setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

document.body.addEventListener("click", async (event) => {
  const authButton = event.target.closest("[data-auth-mode]");
  if (authButton) {
    pendingPanel = null;
    openAuthDialog(authButton.dataset.authMode);
    return;
  }

  const dashboardShortcut = event.target.closest("[data-dashboard-panel]");
  if (dashboardShortcut) {
    openDashboardPanel(dashboardShortcut.dataset.dashboardPanel);
    return;
  }

  const routeButton = event.target.closest("[data-route]");
  if (routeButton) {
    window.location.hash = routeButton.dataset.route;
  }

  const panelButton = event.target.closest("[data-panel]");
  if (panelButton) {
    if (panelButton.classList.contains("admin-only") && !isTeacher()) {
      notify("Solo la profesora puede abrir este panel.");
      return;
    }
    showPanel(panelButton.dataset.panel);
  }

  const openButton = event.target.closest("[data-open-item]");
  if (openButton) {
    const item = state.items.find((entry) => entry.id === openButton.dataset.openItem);
    if (!item || !canOpen(item)) {
      notify("Este contenido es premium.");
      return;
    }
    openMediaViewer(item);
  }

  const previewButton = event.target.closest("[data-preview-item]");
  if (previewButton) {
    const item = state.items.find((entry) => entry.id === previewButton.dataset.previewItem);
    if (item) openMediaViewer(item, true);
  }

  const pricePendingButton = event.target.closest("[data-price-pending]");
  if (pricePendingButton) {
    notify("La profesora todavia no ha asignado un precio individual a este contenido.");
    return;
  }

  const buyButton = event.target.closest("[data-buy-item]");
  if (buyButton) {
    const item = state.items.find((entry) => entry.id === buyButton.dataset.buyItem);
    if (item) await startStripeCheckout("lesson", item, buyButton);
    return;
  }

  const planButton = event.target.closest("[data-subscription-plan]");
  if (planButton) {
    await selectSubscriptionPlan(planButton.dataset.subscriptionPlan, planButton);
    return;
  }

  const editButton = event.target.closest("[data-edit-item]");
  if (editButton) {
    const item = state.items.find((entry) => entry.id === editButton.dataset.editItem);
    editContentItem(item);
    return;
  }

  const deleteButton = event.target.closest("[data-delete-item]");
  if (deleteButton) {
    const itemId = deleteButton.dataset.deleteItem;
    const index = state.items.findIndex((entry) => entry.id === itemId);
    if (index < 0) return;
    const item = state.items[index];
    deleteButton.disabled = true;
    deleteButton.textContent = "Eliminando...";

    try {
      await deleteContentFromDatabase(item);
      state.items.splice(index, 1);
      const mediaUrl = mediaUrls.get(itemId);
      if (mediaUrl) URL.revokeObjectURL(mediaUrl);
      mediaUrls.delete(itemId);
      deleteStoredMedia(itemId).catch((error) => console.error("Could not delete local media file:", error));
      if (editingItemId === itemId) resetContentEditor();
      saveState();
      renderDashboard();
      renderPublicContent();
      notify("El contenido se ha eliminado con exito.");
    } catch (error) {
      console.error("Could not delete content from Supabase:", error);
      deleteButton.disabled = false;
      deleteButton.textContent = "Eliminar";
      notify("No se pudo eliminar el contenido. Intentalo de nuevo.");
    }
  }

  const deleteUserButton = event.target.closest("[data-delete-user]");
  if (deleteUserButton) {
    if (!isTeacher()) {
      notify("Solo la profesora puede eliminar usuarios.");
      return;
    }

    const user = state.users.find((entry) => entry.id === deleteUserButton.dataset.deleteUser);
    openDeleteUserDialog(user);
    return;
  }

  const toggleUser = event.target.closest("[data-toggle-user]");
  if (toggleUser) {
    const user = state.users.find((entry) => entry.email === toggleUser.dataset.toggleUser);
    const nextPremium = !user.premium;
    authenticatedHeaders({ "Content-Type": "application/json" }).then((headers) => fetch("/api/update-user-access", {
      method: "POST",
      headers,
      body: JSON.stringify({ targetUserId: user.id, premium: nextPremium })
    })).then(async (response) => {
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.message || "No se pudo actualizar el acceso.");
      user.premium = nextPremium;
      user.subscriptionStatus = nextPremium ? "active" : "inactive";
      saveState();
      renderDashboard();
      notify(`El acceso premium de ${user.email} se ha actualizado con exito.`);
    }).catch((error) => {
      console.error("Could not update premium access:", error);
      notify(error.message || "No se pudo actualizar el acceso premium.");
    });
  }
});

loginButton.addEventListener("click", () => {
  if (state.session) {
    window.location.hash = "dashboard";
    return;
  }
  openAuthDialog("login");
});
closeAuthButton.addEventListener("click", () => {
  pendingPanel = null;
  pendingSubscriptionPlan = null;
  authDialog.close();
});
authDialog.addEventListener("cancel", () => {
  pendingPanel = null;
  pendingSubscriptionPlan = null;
});
authModeToggle.addEventListener("click", () => {
  const email = document.querySelector("#emailInput").value;
  const name = document.querySelector("#nameInput").value;
  openAuthDialog(authMode === "register" ? "login" : "register");
  document.querySelector("#emailInput").value = email;
  document.querySelector("#nameInput").value = name;
});
forgotPasswordButton.addEventListener("click", async () => {
  const email = document.querySelector("#emailInput").value.trim().toLowerCase();
  if (!email) {
    notify("Introduce primero el email de la cuenta.");
    document.querySelector("#emailInput").focus();
    return;
  }

  try {
    const db = await getDatabase();
    if (!db) throw new Error("No se pudo iniciar la conexion segura.");
    const { error } = await db.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/`
    });
    if (error) throw error;
    authDialog.close();
    notify("Te hemos enviado un enlace para crear una contraseña nueva.");
  } catch (error) {
    console.error("Could not request password recovery:", error);
    notify("No se pudo enviar el correo de recuperacion. Intentalo de nuevo.");
  }
});
passwordRecoveryForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const password = document.querySelector("#recoveryPassword").value;
  const confirmation = document.querySelector("#recoveryPasswordConfirm").value;
  const status = document.querySelector("#passwordRecoveryStatus");
  if (password.length < 8) {
    status.textContent = "La contraseña debe tener al menos 8 caracteres.";
    return;
  }
  if (password !== confirmation) {
    status.textContent = "Las contraseñas no coinciden.";
    return;
  }

  try {
    const db = await getDatabase();
    if (!db) throw new Error("No se pudo iniciar la conexion segura.");
    const { error } = await db.auth.updateUser({ password });
    if (error) throw error;
    passwordRecoveryDialog.close();
    passwordRecoveryForm.reset();
    notify("La contraseña se ha actualizado con exito.");
    await restoreAuthenticatedSession();
  } catch (error) {
    console.error("Could not update recovered password:", error);
    status.textContent = "No se pudo guardar la contraseña. Solicita otro enlace.";
  }
});
closeDeleteUserButton.addEventListener("click", closeDeleteUserDialog);
cancelDeleteUserButton.addEventListener("click", closeDeleteUserDialog);
deleteUserDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeDeleteUserDialog();
});
deleteUserDialog.addEventListener("click", (event) => {
  if (event.target === deleteUserDialog) closeDeleteUserDialog();
});
deleteUserForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const teacher = currentUser();
  const targetUser = state.users.find((user) => user.id === pendingDeleteUserId);
  const password = deleteUserPassword.value;

  if (!teacher || !["teacher", "admin"].includes(teacher.role) || !targetUser) {
    deleteUserStatus.textContent = "No se pudo identificar la cuenta que quieres eliminar.";
    return;
  }

  if (!password) {
    deleteUserStatus.textContent = "Introduce tu contraseña para confirmar.";
    deleteUserPassword.focus();
    return;
  }

  confirmDeleteUserButton.disabled = true;
  confirmDeleteUserButton.textContent = "Eliminando...";
  deleteUserStatus.textContent = "Comprobando la cuenta...";

  try {
    const db = await getDatabase();
    if (!db) throw new Error("No se pudo iniciar la conexion segura.");
    const { error: reauthenticationError } = await db.auth.signInWithPassword({
      email: teacher.email,
      password
    });
    if (reauthenticationError) throw new Error("La contraseña de la profesora no es correcta.");
    const headers = await authenticatedHeaders({ "Content-Type": "application/json" });
    const response = await fetch("/api/delete-user", {
      method: "POST",
      headers,
      body: JSON.stringify({
        targetUserId: targetUser.id
      })
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.message || "No se pudo eliminar la cuenta.");

    state.users = state.users.filter((user) => user.id !== targetUser.id);
    saveState();
    renderUserRows();
    closeDeleteUserDialog();
    notify("La cuenta se ha eliminado con exito.");
  } catch (error) {
    console.error("Could not delete user:", error);
    deleteUserStatus.textContent = error.message || "No se pudo eliminar la cuenta.";
    confirmDeleteUserButton.disabled = false;
    confirmDeleteUserButton.textContent = "Eliminar usuario";
  }
});
closeMediaButton.addEventListener("click", closeMediaViewer);
mediaDialog.addEventListener("click", (event) => {
  if (event.target === mediaDialog) closeMediaViewer();
});
mediaDialog.addEventListener("close", clearMediaViewer);
registerButton.addEventListener("click", () => {
  if (!state.session) {
    openAuthDialog("register");
    return;
  }
  window.location.hash = "dashboard";
});

logoutButton.addEventListener("click", async () => {
  const db = await getDatabase();
  if (db) await db.auth.signOut();
  state.session = null;
  pendingPanel = null;
  pendingSubscriptionPlan = null;
  saveState();
  updateHeader();
  showPanel("library");
  renderSubscriptionPlans();
  renderPublicContent();
  history.replaceState(null, "", "#inicio");
  showView("inicio");
  await syncContentFromDatabase();
  notify("Sesion cerrada.");
});

manageSubscriptionButton.addEventListener("click", () => {
  openBillingPortal(manageSubscriptionButton);
});

authForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = document.querySelector("#emailInput").value.trim();
  const password = document.querySelector("#passwordInput").value;
  if (!email) {
    notify("Introduce tu email.");
    return;
  }
  const submitButton = document.querySelector("#authSubmitButton");
  submitButton.disabled = true;
  submitButton.textContent = authMode === "register" ? "Creando cuenta..." : "Comprobando...";
  notify(authMode === "register" ? "Creando tu cuenta..." : "Comprobando tus datos...");
  authDialog.close();
  login(email, password).finally(() => {
    submitButton.disabled = false;
    submitButton.textContent = authMode === "register" ? "Crear cuenta" : "Entrar";
  });
});

document.querySelector("#itemType").addEventListener("change", () => updateContentTypeFields(true));
document.querySelector("#itemOfferCode").addEventListener("change", (event) => {
  applyCommercialOffer(event.target.value);
});
document.querySelector("#itemYoutubeUrls").addEventListener("input", () => updateContentTypeFields());
document.querySelector("#itemPremium").addEventListener("change", (event) => {
  if (!event.target.checked) document.querySelector("#itemIncludedInSubscription").checked = false;
});

document.querySelector("#itemAudioFile").addEventListener("change", async (event) => {
  const selectedFiles = [...event.target.files];
  const existingKeys = new Set(pendingAudioFiles.map((file) => `${file.name}:${file.size}:${file.lastModified}`));
  selectedFiles.forEach((file) => {
    const key = `${file.name}:${file.size}:${file.lastModified}`;
    if (!existingKeys.has(key)) {
      pendingAudioFiles.push(file);
      existingKeys.add(key);
    }
  });
  event.target.value = "";
  renderAudioSelection();

  const duration = await readMediaDuration(pendingAudioFiles.length === 1 ? pendingAudioFiles[0] : null);
  if (!duration) return;

  document.querySelector("#itemDuration").value = duration;
  notify(`Duracion detectada: ${duration}.`);
});

document.querySelector("#clearSelectedAudiosButton").addEventListener("click", () => {
  pendingAudioFiles = [];
  document.querySelector("#itemAudioFile").value = "";
  renderAudioSelection();
});

document.querySelector("#itemBookFile").addEventListener("change", (event) => {
  const file = event.target.files[0];
  document.querySelector("#itemBookStatus").textContent = file
    ? `Libro seleccionado: ${file.name}.`
    : "PDF o EPUB.";
});
cancelEditButton.addEventListener("click", () => {
  resetContentEditor();
  notify("Edicion cancelada.");
});

document.querySelector("#previousTeacherSlide").addEventListener("click", () => {
  showTeacherSlide(currentTeacherSlide - 1);
});

document.querySelector("#nextTeacherSlide").addEventListener("click", () => {
  showTeacherSlide(currentTeacherSlide + 1);
});

teacherCarouselDots.forEach((dot) => {
  dot.addEventListener("click", () => showTeacherSlide(Number(dot.dataset.teacherSlideIndex)));
});

teacherCarousel.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showTeacherSlide(currentTeacherSlide - 1);
  if (event.key === "ArrowRight") showTeacherSlide(currentTeacherSlide + 1);
});

siteTeacherPhotoInput.addEventListener("change", () => {
  const file = siteTeacherPhotoInput.files[0];
  if (!file || !file.type.startsWith("image/")) return;
  if (pendingSitePhotoPreviewUrl) URL.revokeObjectURL(pendingSitePhotoPreviewUrl);
  pendingSitePhotoPreviewUrl = URL.createObjectURL(file);
  siteTeacherPhotoPreview.src = pendingSitePhotoPreviewUrl;
});

resetTeacherPhotoButton.addEventListener("click", async () => {
  if (!isTeacher()) return;
  resetTeacherPhotoButton.disabled = true;
  try {
    const nextContent = normalizeSiteContent({
      ...state.siteContent,
      teacherPhotoCustom: false,
      teacherPhotoUrl: "",
      teacherPhotoStoragePath: ""
    });
    state.siteContent = await saveSiteContentToDatabase(nextContent);
    saveState();

    const currentUrl = mediaUrls.get(siteTeacherPhotoStorageId);
    if (currentUrl) URL.revokeObjectURL(currentUrl);
    mediaUrls.delete(siteTeacherPhotoStorageId);
    if (pendingSitePhotoPreviewUrl) {
      URL.revokeObjectURL(pendingSitePhotoPreviewUrl);
      pendingSitePhotoPreviewUrl = null;
    }
    siteTeacherPhotoInput.value = "";
    await deleteStoredMedia(siteTeacherPhotoStorageId);
    renderSiteContent();
    populateSiteEditor();
    notify("La foto por defecto se ha restaurado con exito.");
  } catch (error) {
    console.error("Could not reset teacher photo:", error);
    notify("No se pudo restaurar la foto. Intentalo de nuevo.");
  } finally {
    resetTeacherPhotoButton.disabled = false;
  }
});

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const name = document.querySelector("#contactName").value.trim();
  const replyEmail = document.querySelector("#contactReplyEmail").value.trim();
  const message = document.querySelector("#contactMessage").value.trim();
  const website = document.querySelector("#contactWebsite").value.trim();
  contactSubmitButton.disabled = true;
  contactSubmitButton.textContent = "Enviando...";
  contactStatus.textContent = "Enviando tu consulta...";

  try {
    const response = await fetch("/api/send-contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, replyEmail, message, website })
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.message || "No se pudo enviar la consulta.");

    contactForm.reset();
    contactStatus.textContent = "Tu consulta se ha enviado con exito. Te responderemos lo antes posible.";
    notify("La consulta se ha enviado con exito.");
  } catch (error) {
    console.error("Could not send contact form:", error);
    contactStatus.textContent = error.message || "No se pudo enviar la consulta. Intentalo de nuevo.";
  } finally {
    contactSubmitButton.disabled = false;
    contactSubmitButton.textContent = "Enviar consulta";
  }
});

siteContentForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!isTeacher()) return;

  const photoFile = siteTeacherPhotoInput.files[0];
  if (photoFile && !photoFile.type.startsWith("image/")) {
    notify("Selecciona un archivo de imagen valido.");
    return;
  }

  const readValue = (selector) => document.querySelector(selector).value.trim();
  const nextSiteContent = normalizeSiteContent({
    brandingVersion: defaultSiteContent.brandingVersion,
    heroTitle: readValue("#siteHeroTitle"),
    heroDescription: readValue("#siteHeroDescription"),
    teacherPhotoCustom: photoFile ? true : state.siteContent.teacherPhotoCustom,
    teacherPhotoUrl: state.siteContent.teacherPhotoUrl,
    teacherPhotoStoragePath: state.siteContent.teacherPhotoStoragePath,
    teacherSlides: [1, 2, 3].map((number) => ({
      title: readValue(`#siteTeacherTitle${number}`),
      description: readValue(`#siteTeacherDescription${number}`)
    })),
    about: {
      photoLabel: readValue("#siteAboutPhotoLabel"),
      eyebrow: readValue("#siteAboutEyebrow"),
      title: readValue("#siteAboutTitle"),
      lead: readValue("#siteAboutLead"),
      body: readValue("#siteAboutBody"),
      stats: [1, 2, 3].map((number) => ({
        value: readValue(`#siteAboutStatValue${number}`),
        label: readValue(`#siteAboutStatLabel${number}`)
      })),
      methods: [1, 2, 3].map((number) => ({
        title: readValue(`#siteAboutMethodTitle${number}`),
        description: readValue(`#siteAboutMethodDescription${number}`)
      })),
      libraryEyebrow: readValue("#siteAboutLibraryEyebrow"),
      libraryTitle: readValue("#siteAboutLibraryTitle"),
      libraryDescription: readValue("#siteAboutLibraryDescription"),
      ctaEyebrow: readValue("#siteAboutCtaEyebrow"),
      ctaTitle: readValue("#siteAboutCtaTitle"),
      ctaButtonText: readValue("#siteAboutCtaButtonText")
    },
    contact: {
      eyebrow: readValue("#siteContactEyebrow"),
      title: readValue("#siteContactTitle"),
      intro: readValue("#siteContactIntro"),
      phone: readValue("#siteContactPhone"),
      whatsapp: readValue("#siteContactWhatsapp")
    },
    services: {
      yoga: {
        cardTitle: readValue("#siteYogaCardTitle"),
        cardDescription: readValue("#siteYogaCardDescription"),
        detailTitle: readValue("#siteYogaDetailTitle"),
        detailIntro: readValue("#siteYogaDetailIntro")
      },
      meditacion: {
        cardTitle: readValue("#siteMeditacionCardTitle"),
        cardDescription: readValue("#siteMeditacionCardDescription"),
        detailTitle: readValue("#siteMeditacionDetailTitle"),
        detailIntro: readValue("#siteMeditacionDetailIntro")
      },
      premium: {
        cardTitle: readValue("#sitePremiumCardTitle"),
        cardDescription: readValue("#sitePremiumCardDescription"),
        detailTitle: readValue("#sitePremiumDetailTitle"),
        detailIntro: readValue("#sitePremiumDetailIntro")
      }
    }
  });

  const submitButton = event.submitter;
  submitButton.disabled = true;
  submitButton.textContent = "Guardando...";

  try {
    state.siteContent = await saveSiteContentToDatabase(nextSiteContent, photoFile);
    if (photoFile) await storeMediaFile(siteTeacherPhotoStorageId, photoFile);
    saveState();
    renderSiteContent();
    populateSiteEditor();
    notify("La web se ha guardado con exito.");
  } catch (error) {
    console.error("Could not save site content:", error);
    notify("No se pudieron guardar los cambios. Intentalo de nuevo.");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Guardar cambios de la web";
  }
});

profileForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const user = currentUser();
  if (!user) return;

  const newName = document.querySelector("#profileName").value.trim();

  if (!newName) {
    notify("Introduce tu nombre para guardar el perfil.");
    return;
  }

  try {
    const db = await getDatabase();
    if (!db) throw new Error("No se pudo iniciar la conexion segura.");
    const { error } = await db
      .from("users")
      .update({ full_name: newName })
      .eq("auth_user_id", user.authUserId);
    if (error) throw error;

    user.name = newName;
    saveState();
    updateHeader();
    renderDashboard();
    renderPublicContent();
    notify("El perfil se ha guardado con exito.");
  } catch (error) {
    console.error("Could not update profile in Supabase:", error);
    notify("No se pudo sincronizar el perfil. Intentalo de nuevo.");
  }
});

contentForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const titleInput = document.querySelector("#itemTitle");
  const rawTitle = titleInput.value.trim();
  const type = document.querySelector("#itemType").value;
  const body = document.querySelector("#itemBody").value.trim();
  const youtubeInput = document.querySelector("#itemYoutubeUrls");
  const rawYoutubeEntries = youtubeInput.value
    .split(/\r?\n/)
    .map((entry) => entry.trim())
    .filter(Boolean);
  const youtubeUrls = youtubeUrlsFromInput(youtubeInput.value);
  const audioFiles = [...pendingAudioFiles];
  const bookFile = document.querySelector("#itemBookFile").files[0] || null;
  const liveUrl = document.querySelector("#itemLiveUrl").value.trim();
  const premiumInput = document.querySelector("#itemPremium");
  const includedInSubscription = document.querySelector("#itemIncludedInSubscription").checked;
  const priceInput = document.querySelector("#itemPrice");
  const price = Number(priceInput.value || 0);
  const accessDays = normalizeAccessDays(document.querySelector("#itemAccessDays").value);
  const offerCode = document.querySelector("#itemOfferCode").value;
  const existingItem = editingItemId
    ? state.items.find((entry) => entry.id === editingItemId)
    : null;
  const existingAssets = normalizeItemAssets(existingItem);
  const hasExistingVideo = existingAssets.some((asset) => asset.type === "video");
  const hasExistingAudio = existingAssets.some((asset) => asset.type === "audio");
  const hasExistingBook = existingAssets.some((asset) => asset.type === "document");
  const hasVideo = youtubeUrls.length > 0 || (rawYoutubeEntries.length === 0 && hasExistingVideo);
  const hasAudio = audioFiles.length > 0 || hasExistingAudio;
  const hasBook = Boolean(bookFile) || hasExistingBook;

  if (!rawTitle) {
    notify("El titulo es obligatorio para guardar contenido.");
    titleInput.focus();
    titleInput.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  if (youtubeUrls.length !== rawYoutubeEntries.length) {
    notify("Revisa los enlaces de YouTube. Debe haber un enlace valido y diferente por linea.");
    youtubeInput.focus();
    return;
  }

  if (type === "video" && youtubeUrls.length > 1) {
    notify("El contenido de tipo video admite un solo enlace. Para varios videos utiliza un pack.");
    youtubeInput.focus();
    return;
  }

  if (type === "video" && !hasVideo) {
    notify("Pega el enlace de YouTube del video.");
    youtubeInput.focus();
    return;
  }

  if (type === "audio" && !hasAudio) {
    notify("Selecciona el archivo de audio.");
    document.querySelector("#itemAudioFile").focus();
    return;
  }

  if (type === "book" && !hasBook) {
    notify("Selecciona el PDF o EPUB del libro.");
    document.querySelector("#itemBookFile").focus();
    return;
  }

  if (type === "thought" && !body) {
    notify("Escribe el pensamiento antes de publicarlo.");
    document.querySelector("#itemBody").focus();
    return;
  }

  if (type === "pack" && !hasVideo && !hasAudio && !hasBook) {
    notify("Anade al menos un video, audio o libro al pack.");
    return;
  }

  const selectedOffer = commercialOffers.find((offer) => offer.code === offerCode);
  if (selectedOffer?.expectedVideoCount && youtubeUrls.length !== selectedOffer.expectedVideoCount) {
    notify(`Este bono debe incluir exactamente ${selectedOffer.expectedVideoCount} clases de YouTube.`);
    youtubeInput.focus();
    return;
  }

  if (type === "live") {
    try {
      const parsedLiveUrl = new URL(liveUrl);
      if (!/^https?:$/.test(parsedLiveUrl.protocol)) throw new Error("invalid protocol");
    } catch {
      notify("Anade un enlace valido para la clase en directo.");
      document.querySelector("#itemLiveUrl").focus();
      return;
    }
  }

  if (premiumInput.checked && price <= 0) {
    notify("Anade un precio individual mayor que 0 para publicar contenido premium.");
    priceInput.focus();
    priceInput.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  if (offerCode && state.items.some((entry) => entry.offerCode === offerCode && entry.id !== existingItem?.id)) {
    notify("Esta plantilla comercial ya esta publicada. Edita el contenido existente.");
    return;
  }

  let item = {
    ...existingItem,
    id: existingItem?.id || `item-${Date.now()}`,
    title: rawTitle,
    description: document.querySelector("#itemDescription").value.trim(),
    body,
    type,
    offerCode,
    category: document.querySelector("#itemCategory").value,
    level: document.querySelector("#itemLevel").value,
    duration: document.querySelector("#itemDuration").value.trim() || (["book", "thought"].includes(type) ? "Lectura libre" : type === "live" ? "En directo" : "Sin duracion"),
    price,
    accessDays,
    premium: premiumInput.checked,
    includedInSubscription: premiumInput.checked && includedInSubscription,
    liveUrl: type === "live" ? liveUrl : "",
    previewEnabled: document.querySelector("#itemPreview").checked && ["video", "audio", "pack"].includes(type),
    previewDuration: document.querySelector("#itemPreviewDuration").value.trim() || "2 min"
  };

  const wasEditing = Boolean(existingItem);
  contentSubmitButton.disabled = true;
  contentSubmitButton.textContent = "Guardando...";

  try {
    const previousItemId = item.id;
    item = await saveContentToDatabase(item, { youtubeUrls, audioFiles, bookFile });

    if (wasEditing) {
      const itemIndex = state.items.findIndex((entry) => entry.id === previousItemId);
      if (itemIndex >= 0) state.items[itemIndex] = item;
    } else {
      state.items.unshift(item);
    }

    if (previousItemId !== item.id) {
      const previousUrl = mediaUrls.get(previousItemId);
      if (previousUrl) URL.revokeObjectURL(previousUrl);
      mediaUrls.delete(previousItemId);
      deleteStoredMedia(previousItemId).catch((error) => console.error("Could not remove migrated local media:", error));
    }

    saveState();
    resetContentEditor();
    renderDashboard();
    renderPublicContent();
    const resourceCount = normalizeItemAssets(item).length;
    notify(item.type === "pack"
      ? `El pack se ha guardado con ${resourceCount} recurso${resourceCount === 1 ? "" : "s"}.`
      : "El contenido se ha guardado con exito.");
  } catch (error) {
    console.error("Could not save content in Supabase:", error);
    notify("No se pudo guardar el contenido. Intentalo de nuevo.");
  } finally {
    contentSubmitButton.disabled = false;
    contentSubmitButton.textContent = editingItemId ? "Guardar cambios" : "Guardar contenido";
  }
});
typeFilter.addEventListener("change", renderPublicContent);
categoryFilter.addEventListener("change", renderPublicContent);

window.addEventListener("hashchange", routeFromHash);

updateHeader();
renderSiteContent();
showTeacherSlide(0);
renderPublicContent();
loadSubscriptionPlans();
updateContentTypeFields();
routeFromHash();
restoreStoredMedia().then(async () => {
  await restoreAuthenticatedSession();
  await processCheckoutReturn();
  await Promise.all([
    syncContentFromDatabase(),
    syncSiteContentFromDatabase()
  ]);
});
