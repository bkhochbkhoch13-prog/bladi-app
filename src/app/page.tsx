"use client"

import { useEffect, useMemo, useState } from "react";
import { signInWithGoogle } from "../lib/auth";
import { onAuthStateChanged, signOut,updateProfile, type User } from "firebase/auth";
import { auth as firebaseAuth } from "../firebase";

type Language = "fr" | "ar";

const translations = {
  fr: {
    navCategories: "Catégories",
    navProfile: "Profil",
    navMarket: "Découvrir les annonces",
    navAbout: "À propos de BLADI",
    login: "Connexion",
    publish: "+ Publier une annonce",
    heroTag: "Le marché marocain en un seul endroit",
    heroTitle: "Découvrez votre monde.",
    heroAccent: "Trouvez le meilleur.",
    heroText: "Des voitures et de l'immobilier à l'électronique et aux services. Découvrez de nouvelles opportunités, achetez et vendez facilement partout au Maroc.",
    explore: "Découvrir les annonces →",
    browse: "Voir les catégories",
    featuredOffers: "Découvrez des offres exclusives",
    choices: "Un monde de choix",
    closeToYou: "Tout est proche de vous sur BLADI",
    searchPlaceholder: "Que recherchez-vous ? Voiture, appartement, téléphone...",
    allCities: "Toutes les villes",
    search: "Rechercher",
    exploreTag: "EXPLORE BLADI",
    categoriesTitle: "Découvrez les catégories",
    categoriesText: "Tout ce dont vous avez besoin, au même endroit.",
    chooseCategory: "Choisissez votre catégorie →",
    marketTag: "THE MARKETPLACE",
    marketTitle: "Les dernières annonces",
    marketText: "Consultez librement les annonces sans avoir besoin d'un compte.",
    showAll: "Tout afficher",
    results: "résultats",
    featured: "À la une",
    price: "Prix",
    details: "Détails",
    noResults: "Aucun résultat correspondant.",
    clearSearch: "Effacer la recherche",
    ctaTag: "JOIN THE MARKETPLACE",
    ctaTitle: "Vous avez un produit ou un service ?",
    ctaText: "Présentez votre offre aux personnes partout au Maroc. Créez votre compte et publiez votre annonce sur BLADI.",
    startPublish: "Publier votre annonce →",
    usefulLinks: "Liens utiles",
    aboutUs: "Qui sommes-nous",
    contact: "Contactez-nous",
    privacy: "Politique de confidentialité",
    terms: "Conditions d'utilisation",
    support: "Assistance BLADI",
    supportText: "Notre équipe est là pour vous accompagner et répondre à vos questions.",
    rights: "Tous droits réservés.",
    detailDescription: "Ceci est un exemple de détails d'annonce. Après la connexion à la base de données, toutes les informations du produit, ses photos, sa description et les informations du vendeur apparaîtront ici.",
    contactSeller: "Contacter le vendeur",
    favorite: "Favoris",
    welcome: "Bienvenue sur BLADI",
    guestText: "La consultation des annonces est ouverte à tous. Pour interagir, un compte est nécessaire.",
    ok: "D'accord",
    continue: "Continuer la navigation",
    close: "Fermer",
    loginContinue: "Connectez-vous pour continuer",
    loginAccount: "Connectez-vous à votre compte",
    loginPublish: "Connectez-vous pour publier votre annonce",
    loginFavorite: "Connectez-vous pour ajouter cette annonce aux favoris",
    loginContact: "Connectez-vous pour contacter le vendeur",
    registrationMessage: "L'inscription sera activée dans la prochaine étape.",
    car: "Voitures",
    realEstate: "Immobilier",
    electronics: "Électronique",
    furniture: "Meubles",
    fashion: "Mode",
    services: "Services",
    jobs: "Emplois",
    shops: "Magasins",
    carCount: "Voitures à vendre",
    houseCount: "Appartements et maisons",
    electronicsCount: "Téléphones et appareils",
    furnitureCount: "Meubles et décoration",
    fashionCount: "Vêtements et accessoires",
    servicesCount: "Services variés",
    jobsCount: "Offres d'emploi",
    shopsCount: "Commerces locaux",
    mercedes: "Mercedes-Benz C-Class",
    villa: "Villa moderne au design élégant",
    phone: "Smartphone Premium",
    sofa: "Salon moderne de luxe",
    range: "Range Rover Sport",
    laptop: "Ordinateur portable professionnel",
    excellent: "Occasion - Excellent état",
    property: "Bien immobilier à vendre",
    new: "Neuf",
    excellentCondition: "Excellent état",
    featuredChoice: "12+ catégories",
    moroccan: "100% Marocain",
    anytime: "Découvrez à tout moment",
    cityCasablanca: "Casablanca",
    cityMarrakech: "Marrakech",
    cityRabat: "Rabat",
    cityTangier: "Tanger",
    cityMeknes: "Meknès",
    cityFes: "Fès",
    currency: "DH",
    categoryAll: "Tout",
  },
  ar: {
    navCategories: "الأقسام",
    navProfile: "حسابي",
    navMarket: "اكتشف المنتجات",
    navAbout: "عن بلادي",
    login: "تسجيل الدخول",
    publish: "+ نشر إعلان",
    heroTag: "سوق المغرب في مكان واحد",
    heroTitle: "اكتشف عالمك.",
    heroAccent: "اعثر على الأفضل.",
    heroText: "من السيارات والعقارات إلى الإلكترونيات والخدمات. اكتشف فرصاً جديدة، وبع واشترِ بكل سهولة في جميع أنحاء المغرب.",
    explore: "اكتشف الإعلانات ←",
    browse: "تصفح الأقسام",
    featuredOffers: "اكتشف عروضاً مميزة",
    choices: "عالم من الاختيارات",
    closeToYou: "كلشي قريب ليك في BLADI",
    searchPlaceholder: "شنو كتقلب عليه؟ سيارة، شقة، هاتف...",
    allCities: "كل المدن",
    search: "بحث",
    exploreTag: "EXPLORE BLADI",
    categoriesTitle: "اكتشف الأقسام",
    categoriesText: "كل ما تحتاجه، في مكان واحد.",
    chooseCategory: "اختار القسم المناسب ليك ←",
    marketTag: "THE MARKETPLACE",
    marketTitle: "اكتشف أحدث الإعلانات",
    marketText: "تصفح التفاصيل بحرية، بدون الحاجة إلى حساب.",
    showAll: "عرض الكل",
    results: "نتائج",
    featured: "إعلان مميز",
    price: "السعر",
    details: "التفاصيل",
    noResults: "ما لقيناش نتائج مطابقة.",
    clearSearch: "مسح البحث",
    ctaTag: "JOIN THE MARKETPLACE",
    ctaTitle: "عندك منتج أو خدمة؟",
    ctaText: "وصل عرضك للناس في جميع أنحاء المغرب. افتح حسابك وانشر إعلانك على BLADI.",
    startPublish: "ابدأ بنشر إعلانك ←",
    usefulLinks: "روابط مهمة",
    aboutUs: "من نحن",
    contact: "تواصل معنا",
    privacy: "سياسة الخصوصية",
    terms: "شروط الاستخدام",
    support: "BLADI Support",
    supportText: "فريق الدعم والمساعدة لمرافقتك وتلقي استفساراتك.",
    rights: "جميع الحقوق محفوظة.",
    detailDescription: "هذا مثال تجريبي لتفاصيل الإعلان. عند ربط قاعدة البيانات ستظهر هنا جميع معلومات المنتج وصوره ووصفه ومعلومات البائع.",
    contactSeller: "تواصل مع البائع",
    favorite: "المفضلة",
    welcome: "مرحبا بك في BLADI",
    guestText: "تصفح الإعلانات متاح للجميع، أما التفاعل فيتطلب حساباً.",
    ok: "حسناً",
    continue: "متابعة التصفح",
    close: "إغلاق",
    loginContinue: "سجّل الدخول للمتابعة",
    loginAccount: "سجّل الدخول إلى حسابك",
    loginPublish: "سجّل الدخول لنشر إعلانك",
    loginFavorite: "سجّل الدخول لإضافة الإعلان إلى المفضلة",
    loginContact: "سجّل الدخول للتواصل مع البائع",
    registrationMessage: "التسجيل الحقيقي غادي نفعّلو في المرحلة القادمة.",
    car: "السيارات",
    realEstate: "العقارات",
    electronics: "الإلكترونيات",
    furniture: "الأثاث",
    fashion: "الأزياء",
    services: "الخدمات",
    jobs: "الوظائف",
    shops: "المتاجر",
    carCount: "سيارات للبيع",
    houseCount: "شقق ومنازل",
    electronicsCount: "هواتف وأجهزة",
    furnitureCount: "أثاث وديكور",
    fashionCount: "ملابس وإكسسوارات",
    servicesCount: "خدمات متنوعة",
    jobsCount: "فرص العمل",
    shopsCount: "متاجر محلية",
    mercedes: "Mercedes-Benz C-Class",
    villa: "فيلا عصرية بتصميم راقٍ",
    phone: "هاتف ذكي Premium",
    sofa: "صالون عصري فاخر",
    range: "Range Rover Sport",
    laptop: "حاسوب محمول احترافي",
    excellent: "مستعملة - ممتازة",
    property: "عقار للبيع",
    new: "جديد",
    excellentCondition: "حالة ممتازة",
    featuredChoice: "12+ فئة متنوعة",
    moroccan: "100% مغربي",
    anytime: "اكتشف في أي وقت",
    cityCasablanca: "الدار البيضاء",
    cityMarrakech: "مراكش",
    cityRabat: "الرباط",
    cityTangier: "طنجة",
    cityMeknes: "مكناس",
    cityFes: "فاس",
    currency: "درهم",
    categoryAll: "الكل",
  },
};

const categories = [
  { id: "car", image: "photo-1492144534655-ae79c964c9d7", count: "carCount" },
  { id: "realEstate", image: "photo-1600596542815-ffad4c1539a9", count: "houseCount" },
  { id: "electronics", image: "photo-1511707171634-5f897ff02aa9", count: "electronicsCount" },
  { id: "furniture", image: "photo-1600210492486-724fe5c67fb0", count: "furnitureCount" },
  { id: "fashion", image: "photo-1483985988355-763728e1935b", count: "fashionCount" },
  { id: "services", image: "photo-1581578731548-c64695cc6952", count: "servicesCount" },
  { id: "jobs", image: "photo-1497366754035-f200968a6e72", count: "jobsCount" },
  { id: "shops", image: "photo-1441986300917-64674bd600d8", count: "shopsCount" },
] as const;

const products = [
  { id: 1, category: "car", title: "mercedes", price: "285,000", city: "cityCasablanca", condition: "excellent", image: "photo-1618843479313-40f8afb4b4d8", featured: true },
  { id: 2, category: "realEstate", title: "villa", price: "2,400,000", city: "cityMarrakech", condition: "property", image: "photo-1600596542815-ffad4c1539a9", featured: true },
  { id: 3, category: "electronics", title: "phone", price: "8,900", city: "cityRabat", condition: "new", image: "photo-1592899677977-9c10ca588bbd", featured: false },
  { id: 4, category: "furniture", title: "sofa", price: "12,500", city: "cityCasablanca", condition: "excellentCondition", image: "/salon.jpeg", featured: true },
  { id: 5, category: "car", title: "range", price: "620,000", city: "cityMeknes", condition: "excellent", image: "photo-1606664515524-ed2f786a0bd6", featured: false },
  { id: 6, category: "electronics", title: "laptop", price: "11,000", city: "cityFes", condition: "new", image: "photo-1496181133206-80ce9b88a853", featured: false },
] as const;

const photo = (id: string, width = 900) =>  id.startsWith("/") ? id :
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

type Product = (typeof products)[number];

export default function Home() {
  const [lang, setLang] = useState<Language>("fr");
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("all");
  const [category, setCategory] = useState("all");
  const [selected, setSelected] = useState<Product | null>(null);
  const [notice, setNotice] = useState("");
  const [auth, setAuth] = useState(false);
 const [authReason, setAuthReason] = useState("loginContinue");
const [publish, setPublish] = useState(false);
const [listings, setListings] = useState<Product[]>([...products] as unknown as Product[]);
const [form, setForm] = useState({ title: "", price: "", city: "cityCasablanca", category: "car", image: "" });
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
  const unsubscribe = onAuthStateChanged(firebaseAuth, (currentUser) => {
    setUser(currentUser);
    if (currentUser) setAuth(false);
  });
  return unsubscribe;
}, []);

  const t = translations[lang];
  const isRTL = lang === "ar";

  const categoryKeys = ["car", "realEstate", "electronics", "furniture", "fashion", "services", "jobs", "shops"] as const;
  const cityKeys = ["cityMeknes", "cityFes", "cityRabat", "cityCasablanca", "cityMarrakech", "cityTangier"] as const;

  const filtered = useMemo(() => listings.filter((p) => {
    const text = `${translations.fr[p.title]} ${translations.ar[p.title]} ${translations.fr[p.category]} ${translations.ar[p.category]} ${translations.fr[p.city]} ${translations.ar[p.city]}`.toLowerCase();
    const matches = text.includes(search.toLowerCase());
    return matches &&
      (city === "all" || p.city === city) &&
      (category === "all" || p.category === category);
  }), [listings, search, city, category]);
  function requireLogin(reason: string) {
    if (user) { if (reason === "loginPublish") setPublish(true); return; }
    setAuthReason(reason);
    setAuth(true);
  }

  return (
    <main dir={isRTL ? "rtl" : "ltr"} lang={lang}
      className="min-h-screen bg-[#f7f6f2] text-[#172235]">

      <header className="sticky top-0 z-40 border-b border-black/5 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1450px] items-center justify-between gap-4 px-5 py-4">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#172235] text-xl font-black text-white">
              B<span className="text-orange-400">.</span>
            </div>
            <div>
              <div className="text-2xl font-black tracking-tight">BLADI<span className="text-orange-500">.</span></div>
              <div className="text-[10px] font-medium tracking-widest text-gray-400">YOUR WORLD. YOUR MARKET.</div>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-semibold text-gray-600 lg:flex">
            <a href="#profile" className="hover:text-orange-500">{t.navProfile}</a>

            <a href="#categories" className="hover:text-orange-500">{t.navCategories}</a>
            <a href="#market" className="hover:text-orange-500">{t.navMarket}</a>
            <a href="#about" className="hover:text-orange-500">{t.navAbout}</a>
          </nav>

          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setLang(lang === "fr" ? "ar" : "fr")}
              className="rounded-xl border border-orange-500 px-4 py-3 text-sm font-black text-orange-600 hover:bg-orange-50">
              {lang === "fr" ? "العربية AR" : "FR Français"}
            </button>
            {user ? (
  <div className="flex items-center gap-2 sm:flex">
  {user.photoURL && (
    <img src={user.photoURL} alt="" referrerPolicy="no-referrer" className="h-9 w-9 rounded-full" />
  )}
  <span className="hidden text-sm font-bold sm:block">{user.displayName}</span>
  <button onClick={() => signOut(firebaseAuth)} className="rounded-xl px-3 py-2 text-sm font-bold text-red-600 hover:bg-red-50">Déconnexion</button>
</div>
) : (
  <button onClick={() => requireLogin("loginAccount")}
    className=" rounded-xl px-4 py-3 text-sm font-bold hover:bg-gray-100 sm:block">
    {t.login}
  </button>
)}
            <button onClick={() => requireLogin("loginPublish")}
              className="rounded-xl bg-orange-500 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-600">
              {t.publish}
            </button>
          </div>
        </div>
      </header>

      <section className="relative isolate min-h-[570px] overflow-hidden bg-[#101b2d]">
        <div className="absolute inset-0 -z-20">
          <img src={photo("photo-1486406146926-c627a92ad1ab", 1800)}
            alt="Modern architecture" className="h-full w-full object-cover opacity-25"/>
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-l from-[#101b2d] via-[#101b2d]/95 to-[#101b2d]/30"/>
        <div className="mx-auto grid max-w-[1450px] items-center gap-10 px-5 py-24 md:grid-cols-2 md:py-32">
          <div className="max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-orange-300">
              <span>✦</span> {t.heroTag}
            </div>
            <h1 className="text-5xl font-black leading-[1.2] text-white md:text-7xl">
              {t.heroTitle}
              <span className="mt-2 block text-orange-400">{t.heroAccent}</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-9 text-gray-300">{t.heroText}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#market" className="rounded-xl bg-orange-500 px-7 py-4 font-bold text-white transition hover:bg-orange-600">{t.explore}</a>
              <a href="#categories" className="rounded-xl border border-white/30 px-7 py-4 font-bold text-white hover:bg-white/10">{t.browse}</a>
            </div>
            <div className="mt-12 flex gap-8 text-sm text-gray-300">
              <div><strong className="block text-2xl text-white">12+</strong>{t.featuredChoice}</div>
              <div><strong className="block text-2xl text-white">100%</strong>{t.moroccan}</div>
              <div><strong className="block text-2xl text-white">24/7</strong>{t.anytime}</div>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="relative mx-auto max-w-lg">
              <img src={photo("photo-1492144534655-ae79c964c9d7", 1100)}
                alt="Premium car" className="h-[340px] w-full rounded-[32px] object-cover shadow-2xl"/>
              <div className={`absolute -bottom-7 ${isRTL ? "right-6" : "left-6"} rounded-2xl border border-white/60 bg-white/95 p-5 shadow-xl backdrop-blur`}>
                <div className="text-xs text-gray-500">{t.featuredOffers}</div>
                <div className="mt-1 text-xl font-black">{t.choices}</div>
                <div className="mt-2 text-sm text-orange-500">{t.closeToYou}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-9 max-w-6xl px-5">
        <div className="grid gap-3 rounded-3xl border border-gray-100 bg-white p-4 shadow-2xl shadow-black/10 md:grid-cols-[1fr_210px_140px]">
          <div className="flex items-center gap-3 rounded-xl bg-[#f6f6f3] px-4">
            <span className="text-xl text-orange-500">⌕</span>
            <input value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full bg-transparent py-4 text-sm outline-none"/>
          </div>
          <select value={city} onChange={(e) => setCity(e.target.value)}
            className="rounded-xl bg-[#f6f6f3] px-4 py-4 text-sm outline-none">
            <option value="all">{t.allCities}</option>
            {cityKeys.map(c => <option key={c} value={c}>{t[c]}</option>)}
          </select>
          <button onClick={() => document.getElementById("market")?.scrollIntoView({behavior:"smooth"})}
            className="rounded-xl bg-[#172235] px-6 py-4 font-bold text-white transition hover:bg-orange-500">
            {t.search}
          </button>
        </div>
      </section>
            <section id="profile" className="mx-auto max-w-[1450px] scroll-mt-36 px-5 pt-24">
        <p className="mb-3 text-xs font-black tracking-widest text-orange-500">
          BLADI · {isRTL ? "حسابك الشخصي" : "ESPACE PERSONNEL"}
        </p>
        <h2 className="text-3xl font-black md:text-4xl">
          {isRTL ? "الملف الشخصي" : "Mon profil"}
        </h2>
        <p className="mt-3 text-sm text-gray-500">
          {isRTL ? "إدارة معلومات حسابك على بلادي" : "Gérez les informations de votre compte BLADI"}
        </p>

        {!user ? (
          <div className="mt-10 rounded-[32px] bg-white p-10 text-center shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-orange-50 text-4xl">♙</div>
            <h3 className="mt-5 text-xl font-black">{t.welcome}</h3>
            <p className="mx-auto mt-3 max-w-md leading-8 text-gray-500">
              {isRTL ? "سجل الدخول للوصول إلى ملفك الشخصي." : "Connectez-vous pour accéder à votre profil."}
            </p>
            <button onClick={() => requireLogin("loginAccount")}
              className="mt-6 rounded-xl bg-orange-500 px-8 py-4 font-bold text-white hover:bg-orange-600">
              {t.login}
            </button>
          </div>
        ) : (
          <>
            <div className="mt-10 grid gap-6 lg:grid-cols-[380px_1fr]">
              <div className="rounded-[32px] bg-[#172235] p-8 text-white">
                {user.photoURL ? (
                  <img src={user.photoURL} alt="" referrerPolicy="no-referrer" className="h-24 w-24 rounded-full border-4 border-orange-500 object-cover" />
                ) : (
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-orange-500 text-4xl font-black">
                    {(user.displayName || user.email || "B").charAt(0).toUpperCase()}
                  </div>
                )}
                <h3 className="mt-5 flex items-center gap-2 text-2xl font-black">
                  {user.displayName || (isRTL ? "مستخدم بلادي" : "Utilisateur BLADI")}
                  {user.emailVerified && <span className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-500 text-xs">✓</span>}
                </h3>
                <p className="mt-1 break-all text-sm text-gray-300">{user.email}</p>
                {user.metadata.creationTime && (
                  <p className="mt-3 text-xs text-gray-400">
                    {isRTL ? "عضو منذ " : "Membre depuis "}
                    {new Date(user.metadata.creationTime).toLocaleDateString(isRTL ? "ar-MA" : "fr-FR")}
                  </p>
                )}
                <div className="mt-7 grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-2xl bg-white/10 p-4">
                    <strong className="block text-xl">{listings.length}</strong>
                    <span className="text-[11px] text-gray-300">{isRTL ? "إعلان في السوق" : "Annonces"}</span>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-4">
                    <strong className="block text-xl">0</strong>
                    <span className="text-[11px] text-gray-300">{isRTL ? "المفضلة" : "Favoris"}</span>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-4">
                    <strong className="block text-xl">0</strong>
                    <span className="text-[11px] text-gray-300">{isRTL ? "الرسائل" : "Messages"}</span>
                  </div>
                </div>
                <button onClick={() => requireLogin("loginPublish")}
                  className="mt-7 w-full rounded-xl bg-orange-500 py-4 font-bold text-white hover:bg-orange-600">
                  {t.publish}
                </button>
                <button onClick={async () => {
                    await navigator.clipboard.writeText(window.location.href.split("#")[0] + "#profile");
                    setNotice(isRTL ? "تم نسخ رابط البروفيل" : "Lien du profil copié");
                  }}
                  className="mt-3 w-full rounded-xl border border-white/25 py-4 font-bold text-white hover:bg-white/10">
                  {isRTL ? "مشاركة البروفيل" : "Partager mon profil"}
                </button>
                <button onClick={() => signOut(firebaseAuth)}
                  className="mt-3 w-full rounded-xl bg-red-500/15 py-4 font-bold text-red-300 hover:bg-red-500/25">
                  {isRTL ? "تسجيل الخروج" : "Se déconnecter"}
                </button>
              </div>

              <div className="rounded-[32px] bg-white p-6 shadow-sm md:p-8">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl bg-[#f7f6f2] p-4">
                    <p className="mb-1 text-sm text-gray-500">{isRTL ? "البريد الإلكتروني" : "Adresse e-mail"}</p>
                    <p className="break-all font-semibold">{user.email || "—"}</p>
                  </div>
                  <div className="rounded-xl bg-[#f7f6f2] p-4">
                    <p className="mb-1 text-sm text-gray-500">{isRTL ? "رقم الهاتف" : "Téléphone"}</p>
                    <p className="font-semibold">{user.phoneNumber || (isRTL ? "غير مضاف" : "Non renseigné")}</p>
                  </div>
                  <div className="rounded-xl bg-[#f7f6f2] p-4">
                    <p className="mb-1 text-sm text-gray-500">{isRTL ? "حالة البريد الإلكتروني" : "Vérification e-mail"}</p>
                    <p className={`font-semibold ${user.emailVerified ? "text-green-600" : "text-orange-500"}`}>
                      {user.emailVerified ? (isRTL ? "تم التحقق" : "Vérifié") : (isRTL ? "لم يتم التحقق" : "Non vérifié")}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#f7f6f2] p-4">
                    <p className="mb-1 text-sm text-gray-500">{isRTL ? "طريقة تسجيل الدخول" : "Connexion"}</p>
                    <p className="font-semibold">
                      {user.providerData[0]?.providerId === "google.com" ? "Google" : "Firebase"}
                    </p>
                  </div>
                </div>
                <button onClick={async () => {
                    const newName = window.prompt(
                      isRTL ? "أدخل اسمك الجديد:" : "Entrez votre nouveau nom :",
                      user.displayName || ""
                    );
                    if (!newName || !newName.trim()) return;
                    try {
                      await updateProfile(user, { displayName: newName.trim() });
                      window.location.reload();
                    } catch {
                      setNotice(isRTL ? "تعذر تحديث الاسم" : "Impossible de modifier le nom");
                    }
                  }}
                  className="mt-6 w-full rounded-xl bg-[#172235] py-4 font-bold text-white hover:bg-orange-500">
                  {isRTL ? "تعديل الاسم" : "Modifier mon nom"}
                </button>
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { icon: "▦", fr: "Mes annonces", ar: "إعلاناتي", frText: "Modifier, supprimer, marquer comme vendu et booster vos annonces.", arText: "تعديل وحذف إعلاناتك وتمييزها كمباعة ودفعها للأعلى." },
                { icon: "♡", fr: "Mes favoris", ar: "المفضلة", frText: "Les annonces que vous avez sauvegardées.", arText: "الإعلانات اللي حفظتي باش ترجع ليها بسرعة." },
                { icon: "✉", fr: "Messages", ar: "الرسائل", frText: "Les messages reçus sur vos annonces.", arText: "الرسائل اللي وصلاتك على الإعلانات ديالك." },
                { icon: "🔔", fr: "Alertes", ar: "التنبيهات", frText: "Vos recherches sauvegardées et leurs notifications.", arText: "عمليات البحث المحفوظة والتنبيهات ديالها." },
                { icon: "★", fr: "Avis et confiance", ar: "التقييم والثقة", frText: "Votre note et les avis des acheteurs.", arText: "التقييم ديالك وآراء الناس اللي تعاملو معاك." },
                { icon: "⚙", fr: "Paramètres", ar: "الإعدادات", frText: "Téléphone, mot de passe et suppression du compte.", arText: "رقم التيليفون وكلمة السر وحذف الحساب." },
              ].map((item) => (
                <div key={item.fr} className="rounded-3xl bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-2xl text-orange-500">{item.icon}</span>
                    <span className="rounded-full bg-[#f7f6f2] px-3 py-1 text-[11px] font-bold text-gray-400">
                      {isRTL ? "قريباً" : "Bientôt"}
                    </span>
                  </div>
                  <h3 className="mt-4 font-black">{isRTL ? item.ar : item.fr}</h3>
                  <p className="mt-2 text-sm leading-7 text-gray-500">{isRTL ? item.arText : item.frText}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </section>

      
      <section id="categories" className="mx-auto max-w-[1450px] px-5 py-24">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="mb-3 text-xs font-black tracking-widest text-orange-500">{t.exploreTag}</p>
            <h2 className="text-3xl font-black md:text-4xl">{t.categoriesTitle}</h2>
            <p className="mt-3 text-sm text-gray-500">{t.categoriesText}</p>
          </div>
          <span className="hidden text-sm text-gray-400 sm:block">{t.chooseCategory}</span>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-4">
          {categories.map((c) => (
            <button key={c.id} onClick={() => {
              setCategory(c.id);
              document.getElementById("market")?.scrollIntoView({behavior:"smooth"});
            }} className={`group relative h-52 overflow-hidden rounded-2xl shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl md:h-64 ${isRTL ? "text-right" : "text-left"}`}>
              <img src={photo(c.image, 700)} alt={t[c.id]}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent"/>
              <div className={`absolute bottom-0 ${isRTL ? "right-0" : "left-0"} p-5 text-white`}>
                <h3 className="text-xl font-black">{t[c.id]}</h3>
                <p className="mt-1 text-xs text-white/75">{t[c.count]}</p>
              </div>
              <span className={`absolute ${isRTL ? "left-4" : "right-4"} top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur`}>↙</span>
            </button>
          ))}
        </div>
      </section>

      <section id="market" className="bg-white py-24">
        <div className="mx-auto max-w-[1450px] px-5">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-xs font-black tracking-widest text-orange-500">{t.marketTag}</p>
              <h2 className="text-3xl font-black md:text-4xl">{t.marketTitle}</h2>
              <p className="mt-3 text-sm text-gray-500">{t.marketText}</p>
            </div>
            <button onClick={() => {setCategory("all");setSearch("");setCity("all");}}
              className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-bold hover:border-orange-500">
              {t.showAll}
            </button>
          </div>

          <div className="mb-8 flex flex-wrap gap-2">
            <button onClick={() => setCategory("all")}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${category==="all" ? "bg-[#172235] text-white" : "bg-[#f5f4f0] text-gray-600 hover:bg-orange-50"}`}>
              {t.categoryAll}
            </button>
            {categoryKeys.map(c => (
              <button key={c} onClick={() => setCategory(c)}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${category===c ? "bg-[#172235] text-white" : "bg-[#f5f4f0] text-gray-600 hover:bg-orange-50"}`}>
                {t[c]}
              </button>
            ))}
          </div>

          <div className="mb-5 text-sm text-gray-400">{filtered.length} {t.results}</div>

          {filtered.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map(p => (
                <article key={p.id} className="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition hover:-translate-y-1 hover:shadow-2xl">
                  <button onClick={() => setSelected(p)} className={`relative block h-64 w-full overflow-hidden ${isRTL ? "text-right" : "text-left"}`}>
                    <img src={photo(p.image, 900)} alt={t[p.title]}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"/>
                    {p.featured && <span className={`absolute top-4 ${isRTL ? "right-4" : "left-4"} rounded-full bg-orange-500 px-3 py-2 text-xs font-bold text-white`}>{t.featured}</span>}
                    <span className={`absolute bottom-4 ${isRTL ? "right-4" : "left-4"} rounded-lg bg-white/95 px-3 py-2 text-xs font-bold text-[#172235]`}>{t[p.category]}</span>
                  </button>
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-bold">{t[p.title]}</h3>
                      <button aria-label={t.favorite} onClick={() => requireLogin("loginFavorite")}
                        className="text-2xl text-gray-400 hover:text-red-500">♡</button>
                    </div>
                    <p className="mt-2 text-xs text-gray-400">{t[p.condition]} · {t[p.city]}</p>
                    <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                      <div>
                        <p className="text-xs text-gray-400">{t.price}</p>
                        <p className="mt-1 text-xl font-black">{p.price} <span className="text-xs">{t.currency}</span></p>
                      </div>
                      <button onClick={() => setSelected(p)}
                        className="rounded-xl bg-[#172235] px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-500">
                        {t.details}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-[#f7f6f2] py-20 text-center">
              <p className="text-xl font-bold">{t.noResults}</p>
              <button onClick={() => {setSearch("");setCity("all");setCategory("all");}}
                className="mt-4 font-bold text-orange-500">{t.clearSearch}</button>
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-[1450px] px-5 py-24">
        <div className="relative overflow-hidden rounded-[32px] bg-[#172235] px-7 py-16 text-center text-white md:px-20">
          <div className="absolute -left-20 -top-32 h-72 w-72 rounded-full bg-orange-500/20 blur-3xl"/>
          <div className="relative">
            <p className="mb-4 text-xs font-bold tracking-widest text-orange-400">{t.ctaTag}</p>
            <h2 className="text-3xl font-black md:text-5xl">{t.ctaTitle}</h2>
            <p className="mx-auto mt-5 max-w-xl leading-8 text-gray-300">{t.ctaText}</p>
            <button onClick={() => requireLogin("loginPublish")}
              className="mt-8 rounded-xl bg-orange-500 px-8 py-4 font-bold text-white hover:bg-orange-600">
              {t.startPublish}
            </button>
          </div>
        </div>
      </section>

      <footer id="about" className="bg-[#101b2d] px-5 py-14 text-white">
        <div className="mx-auto grid max-w-[1450px] gap-10 md:grid-cols-3">
          <div>
            <div className="text-3xl font-black">BLADI<span className="text-orange-500">.</span></div>
            <p className="mt-4 max-w-sm text-sm leading-8 text-gray-400">{t.heroText}</p>
          </div>
          <div>
            <h3 className="font-bold">{t.usefulLinks}</h3>
            <div className="mt-4 space-y-3 text-sm text-gray-400">
              <p>{t.aboutUs}</p><p>{t.contact}</p><p>{t.privacy}</p><p>{t.terms}</p>
            </div>
          </div>
          <div>
            <h3 className="font-bold">{t.support}</h3>
            <p className="mt-4 text-sm leading-7 text-gray-400">{t.supportText}</p>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-[1450px] border-t border-white/10 pt-6 text-center text-xs text-gray-500">
          © 2026 BLADI. {t.rights}
        </div>
      </footer>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={() => setSelected(null)}>
          <div role="dialog" aria-modal="true" className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white" onClick={e => e.stopPropagation()}>
            <img src={photo(selected.image, 1200)} alt={t[selected.title]} className="h-72 w-full object-cover"/>
            <div className="p-7">
              <div className="flex items-start justify-between gap-4">
                <div><p className="text-sm font-bold text-orange-500">{t[selected.category]}</p><h2 className="mt-2 text-2xl font-black">{t[selected.title]}</h2></div>
                <button onClick={() => setSelected(null)} className="rounded-full bg-gray-100 px-4 py-2">✕</button>
              </div>
              <p className="mt-4 text-sm text-gray-500">{t[selected.condition]} · {t[selected.city]}</p>
              <p className="mt-5 text-2xl font-black">{selected.price} {t.currency}</p>
              <p className="mt-4 rounded-xl bg-[#f7f6f2] p-4 text-sm leading-7 text-gray-600">{t.detailDescription}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button onClick={() => requireLogin("loginContact")}
                  className="flex-1 rounded-xl bg-orange-500 px-5 py-4 font-bold text-white">{t.contactSeller}</button>
                <button onClick={() => requireLogin("loginFavorite")}
                  className="rounded-xl border border-gray-200 px-5 py-4 font-bold">♡ {t.favorite}</button>
              </div>
            </div>
          </div>
        </div>
    )}
{publish && (
<div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-5" onClick={() => setPublish(false)}>
<div className="w-full max-w-md rounded-3xl bg-white p-8" onClick={e => e.stopPropagation()}>
<h2 className="text-2xl font-black">{t.publish}</h2>
<input value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="Title" className="mt-4 w-full rounded-xl border p-3" />
<input value={form.price} onChange={e => setForm({...form, price: e.target.value})} placeholder="Price" className="mt-3 w-full rounded-xl border p-3" />
<select value={form.city} onChange={e => setForm({...form, city: e.target.value})} className="mt-3 w-full rounded-xl border p-3">
<option value="cityCasablanca">{t.cityCasablanca}</option>
<option value="cityRabat">{t.cityRabat}</option>
<option value="cityMarrakech">{t.cityMarrakech}</option>
<option value="cityTangier">{t.cityTangier}</option>
<option value="cityMeknes">{t.cityMeknes}</option>
<option value="cityFes">{t.cityFes}</option>
</select>
<select value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="mt-3 w-full rounded-xl border p-3">
<option value="car">{t.car}</option>
<option value="realEstate">{t.realEstate}</option>
<option value="electronics">{t.electronics}</option>
<option value="furniture">{t.furniture}</option>
<option value="fashion">{t.fashion}</option>
<option value="services">{t.services}</option>
<option value="jobs">{t.jobs}</option>
<option value="shops">{t.shops}</option>
</select>
<input value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="Image URL" className="mt-3 w-full rounded-xl border px-4 py-3 outline-none" />
<button onClick={() => { if (!form.title || !form.price) return; setListings([{ id: Date.now(), title: form.title, price: Number(form.price), city: form.city, category: form.category, image: form.image } as any, ...listings]); setPublish(false); }} className="mt-4 w-full rounded-xl bg-orange-500 py-4 font-bold text-white">{t.publish}</button>
</div>
</div>
)}
      {auth && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-5" onClick={() => setAuth(false)}>
          <div role="dialog" aria-modal="true" className="w-full max-w-md rounded-3xl bg-white p-8 text-center" onClick={e => e.stopPropagation()}>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-3xl">♙</div>
            <h2 className="mt-5 text-2xl font-black">{t.welcome}</h2>
            <p className="mt-3 text-sm leading-7 text-gray-500">{t[authReason as keyof typeof t]}. {t.guestText}</p>
<button onClick={async () => { try { await signInWithGoogle(); setAuth(false); } catch { setNotice(t.registrationMessage); } }}
              className="mt-6 w-full rounded-xl bg-orange-500 py-4 font-bold text-white">{t.ok}</button>
            <button onClick={() => setAuth(false)} className="mt-4 text-sm text-gray-500">{t.continue}</button>
          </div>
        </div>
      )}

      {notice && (
        <div className={`fixed bottom-5 ${isRTL ? "left-5" : "right-5"} z-[70] rounded-xl bg-[#172235] px-5 py-4 text-sm text-white shadow-xl`}>
          {notice}
          <button onClick={() => setNotice("")} className={`${isRTL ? "mr-4" : "ml-4"} text-orange-400`}>{t.close}</button>
        </div>
      )}
    </main>
  );
}