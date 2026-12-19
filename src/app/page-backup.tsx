"use client";

import { useMemo, useState } from "react";

const categories = [
  { name: "السيارات", image: "photo-1492144534655-ae79c964c9d7", count: "سيارات للبيع" },
  { name: "العقارات", image: "photo-1600596542815-ffad4c1539a9", count: "شقق ومنازل" },
  { name: "الإلكترونيات", image: "photo-1511707171634-5f897ff02aa9", count: "هواتف وأجهزة" },
  { name: "الأثاث", image: "photo-1600210492486-724fe5c67fb0", count: "أثاث وديكور" },
  { name: "الأزياء", image: "photo-1483985988355-763728e1935b", count: "ملابس وإكسسوارات" },
  { name: "الخدمات", image: "photo-1581578731548-c64695cc6952", count: "خدمات متنوعة" },
  { name: "الوظائف", image: "photo-1497366754035-f200968a6e72", count: "فرص العمل" },
  { name: "المتاجر", image: "photo-1441986300917-64674bd600d8", count: "متاجر محلية" },
];

const products = [
  {
    id: 1, category: "السيارات", title: "Mercedes-Benz C-Class",
    price: "285,000", city: "الدار البيضاء", condition: "مستعملة - ممتازة",
    image: "photo-1618843479313-40f8afb4b4d8", featured: true,
  },
  {
    id: 2, category: "العقارات", title: "فيلا عصرية بتصميم راقٍ",
    price: "2,400,000", city: "مراكش", condition: "عقار للبيع",
    image: "photo-1600596542815-ffad4c1539a9", featured: true,
  },
  {
    id: 3, category: "الإلكترونيات", title: "هاتف ذكي Premium",
    price: "8,900", city: "الرباط", condition: "جديد",
    image: "photo-1592899677977-9c10ca588bbd", featured: false,
  },
  {
    id: 4, category: "الأثاث", title: "صالون عصري فاخر",
    price: "12,500", city: "طنجة", condition: "حالة ممتازة",
    image: "photo-1600210492486-724fe5c67fb0", featured: true,
  },
  {
    id: 5, category: "السيارات", title: "Range Rover Sport",
    price: "620,000", city: "مكناس", condition: "مستعملة - ممتازة",
    image: "photo-1606664515524-ed2f786a0bd6", featured: false,
  },
  {
    id: 6, category: "الإلكترونيات", title: "حاسوب محمول احترافي",
    price: "11,000", city: "فاس", condition: "جديد",
    image: "photo-1496181133206-80ce9b88a853", featured: false,
  },
];

const photo = (id: string, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export default function Home() {
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("كل المدن");
  const [category, setCategory] = useState("الكل");
  const [selected, setSelected] = useState<(typeof products)[number] | null>(null);
  const [notice, setNotice] = useState("");
  const [auth, setAuth] = useState(false);
  const [authReason, setAuthReason] = useState("سجّل الدخول للمتابعة");

  const filtered = useMemo(() => products.filter((p) => {
    const textMatch = `${p.title} ${p.category} ${p.city}`.toLowerCase()
      .includes(search.toLowerCase());
    return textMatch &&
      (city === "كل المدن" || p.city === city) &&
      (category === "الكل" || p.category === category);
  }), [search, city, category]);

  function requireLogin(reason: string) {
    setAuthReason(reason);
    setAuth(true);
  }

  return (
    <main dir="rtl" className="min-h-screen bg-[#f7f6f2] text-[#172235]">

      {/* Header */}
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
            <a href="#categories" className="hover:text-orange-500">الأقسام</a>
            <a href="#market" className="hover:text-orange-500">اكتشف المنتجات</a>
            <a href="#about" className="hover:text-orange-500">عن بلادي</a>
          </nav>

          <div className="flex items-center gap-2">
            <button onClick={() => requireLogin("سجّل الدخول إلى حسابك")}
              className="hidden rounded-xl px-4 py-3 text-sm font-bold hover:bg-gray-100 sm:block">
              تسجيل الدخول
            </button>
            <button onClick={() => requireLogin("سجّل الدخول لنشر إعلانك")}
              className="rounded-xl bg-orange-500 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-600">
              + نشر إعلان
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative isolate min-h-[570px] overflow-hidden bg-[#101b2d]">
        <div className="absolute inset-0 -z-20">
          <img src={photo("photo-1486406146926-c627a92ad1ab", 1800)}
            alt="Modern architecture" className="h-full w-full object-cover opacity-25"/>
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-l from-[#101b2d] via-[#101b2d]/95 to-[#101b2d]/30"/>
        <div className="mx-auto grid max-w-[1450px] items-center gap-10 px-5 py-24 md:grid-cols-2 md:py-32">
          <div className="max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-orange-300">
              <span>✦</span> سوق المغرب في مكان واحد
            </div>
            <h1 className="text-5xl font-black leading-[1.2] text-white md:text-7xl">
              اكتشف عالمك.
              <span className="mt-2 block text-orange-400">اعثر على الأفضل.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-9 text-gray-300">
              من السيارات والعقارات إلى الإلكترونيات والخدمات.
              اكتشف فرصاً جديدة، وبع واشترِ بكل سهولة في جميع أنحاء المغرب.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#market" className="rounded-xl bg-orange-500 px-7 py-4 font-bold text-white transition hover:bg-orange-600">
                اكتشف الإعلانات ←
              </a>
              <a href="#categories" className="rounded-xl border border-white/30 px-7 py-4 font-bold text-white hover:bg-white/10">
                تصفح الأقسام
              </a>
            </div>
            <div className="mt-12 flex gap-8 text-sm text-gray-300">
              <div><strong className="block text-2xl text-white">12+</strong> فئة متنوعة</div>
              <div><strong className="block text-2xl text-white">100%</strong> مغربي</div>
              <div><strong className="block text-2xl text-white">24/7</strong> اكتشف في أي وقت</div>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="relative mx-auto max-w-lg">
              <img src={photo("photo-1492144534655-ae79c964c9d7", 1100)}
                alt="Premium car" className="h-[340px] w-full rounded-[32px] object-cover shadow-2xl"/>
              <div className="absolute -bottom-7 right-6 rounded-2xl border border-white/60 bg-white/95 p-5 shadow-xl backdrop-blur">
                <div className="text-xs text-gray-500">اكتشف عروضاً مميزة</div>
                <div className="mt-1 text-xl font-black">عالم من الاختيارات</div>
                <div className="mt-2 text-sm text-orange-500">كلشي قريب ليك في BLADI</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search */}
      <section className="relative z-10 mx-auto -mt-9 max-w-6xl px-5">
        <div className="grid gap-3 rounded-3xl border border-gray-100 bg-white p-4 shadow-2xl shadow-black/10 md:grid-cols-[1fr_210px_140px]">
          <div className="flex items-center gap-3 rounded-xl bg-[#f6f6f3] px-4">
            <span className="text-xl text-orange-500">⌕</span>
            <input value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="شنو كتقلب عليه؟ سيارة، شقة، هاتف..."
              className="w-full bg-transparent py-4 text-sm outline-none"/>
          </div>
          <select value={city} onChange={(e) => setCity(e.target.value)}
            className="rounded-xl bg-[#f6f6f3] px-4 py-4 text-sm outline-none">
            <option>كل المدن</option>
            {["مكناس", "فاس", "الرباط", "الدار البيضاء", "مراكش", "طنجة"].map(c => <option key={c}>{c}</option>)}
          </select>
          <button onClick={() => document.getElementById("market")?.scrollIntoView({behavior:"smooth"})}
            className="rounded-xl bg-[#172235] px-6 py-4 font-bold text-white transition hover:bg-orange-500">
            بحث
          </button>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="mx-auto max-w-[1450px] px-5 py-24">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="mb-3 text-xs font-black tracking-widest text-orange-500">EXPLORE BLADI</p>
            <h2 className="text-3xl font-black md:text-4xl">اكتشف الأقسام</h2>
            <p className="mt-3 text-sm text-gray-500">كل ما تحتاجه، في مكان واحد.</p>
          </div>
          <span className="hidden text-sm text-gray-400 sm:block">اختار القسم المناسب ليك ←</span>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-4">
          {categories.map((c) => (
            <button key={c.name} onClick={() => {
              setCategory(c.name);
              document.getElementById("market")?.scrollIntoView({behavior:"smooth"});
            }} className="group relative h-52 overflow-hidden rounded-2xl text-right shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl md:h-64">
              <img src={photo(c.image, 700)} alt={c.name}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent"/>
              <div className="absolute bottom-0 right-0 p-5 text-white">
                <h3 className="text-xl font-black">{c.name}</h3>
                <p className="mt-1 text-xs text-white/75">{c.count}</p>
              </div>
              <span className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur">↙</span>
            </button>
          ))}
        </div>
      </section>

      {/* Products */}
      <section id="market" className="bg-white py-24">
        <div className="mx-auto max-w-[1450px] px-5">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-xs font-black tracking-widest text-orange-500">THE MARKETPLACE</p>
              <h2 className="text-3xl font-black md:text-4xl">اكتشف أحدث الإعلانات</h2>
              <p className="mt-3 text-sm text-gray-500">تصفح التفاصيل بحرية، بدون الحاجة إلى حساب.</p>
            </div>
            <button onClick={() => {setCategory("الكل");setSearch("");setCity("كل المدن");}}
              className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-bold hover:border-orange-500">
              عرض الكل
            </button>
          </div>

          <div className="mb-8 flex flex-wrap gap-2">
            {["الكل", ...categories.map(c => c.name)].map(c => (
              <button key={c} onClick={() => setCategory(c)}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${category===c ? "bg-[#172235] text-white" : "bg-[#f5f4f0] text-gray-600 hover:bg-orange-50"}`}>
                {c}
              </button>
            ))}
          </div>

          <div className="mb-5 text-sm text-gray-400">{filtered.length} نتائج</div>
          {filtered.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map(p => (
                <article key={p.id} className="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition hover:-translate-y-1 hover:shadow-2xl">
                  <button onClick={() => setSelected(p)} className="relative block h-64 w-full overflow-hidden text-right">
                    <img src={photo(p.image, 900)} alt={p.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"/>
                    {p.featured && <span className="absolute right-4 top-4 rounded-full bg-orange-500 px-3 py-2 text-xs font-bold text-white">إعلان مميز</span>}
                    <span className="absolute bottom-4 right-4 rounded-lg bg-white/95 px-3 py-2 text-xs font-bold text-[#172235]">{p.category}</span>
                  </button>
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-bold">{p.title}</h3>
                      <button aria-label="المفضلة" onClick={() => requireLogin("سجّل الدخول لإضافة الإعلان إلى المفضلة")}
                        className="text-2xl text-gray-400 hover:text-red-500">♡</button>
                    </div>
                    <p className="mt-2 text-xs text-gray-400">{p.condition} · {p.city}</p>
                    <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                      <div>
                        <p className="text-xs text-gray-400">السعر</p>
                        <p className="mt-1 text-xl font-black">{p.price} <span className="text-xs">درهم</span></p>
                      </div>
                      <button onClick={() => setSelected(p)}
                        className="rounded-xl bg-[#172235] px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-500">
                        التفاصيل
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-[#f7f6f2] py-20 text-center">
              <p className="text-xl font-bold">ما لقيناش نتائج مطابقة.</p>
              <button onClick={() => {setSearch("");setCity("كل المدن");setCategory("الكل");}}
                className="mt-4 font-bold text-orange-500">مسح البحث</button>
            </div>
          )}
        </div>
      </section>

      {/* Publish CTA */}
      <section className="mx-auto max-w-[1450px] px-5 py-24">
        <div className="relative overflow-hidden rounded-[32px] bg-[#172235] px-7 py-16 text-center text-white md:px-20">
          <div className="absolute -left-20 -top-32 h-72 w-72 rounded-full bg-orange-500/20 blur-3xl"/>
          <div className="relative">
            <p className="mb-4 text-xs font-bold tracking-widest text-orange-400">JOIN THE MARKETPLACE</p>
            <h2 className="text-3xl font-black md:text-5xl">عندك منتج أو خدمة؟</h2>
            <p className="mx-auto mt-5 max-w-xl leading-8 text-gray-300">وصل عرضك للناس في جميع أنحاء المغرب. افتح حسابك وانشر إعلانك على BLADI.</p>
            <button onClick={() => requireLogin("سجّل الدخول باش تنشر إعلانك")}
              className="mt-8 rounded-xl bg-orange-500 px-8 py-4 font-bold text-white hover:bg-orange-600">
              ابدأ بنشر إعلانك ←
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="about" className="bg-[#101b2d] px-5 py-14 text-white">
        <div className="mx-auto grid max-w-[1450px] gap-10 md:grid-cols-3">
          <div>
            <div className="text-3xl font-black">BLADI<span className="text-orange-500">.</span></div>
            <p className="mt-4 max-w-sm text-sm leading-8 text-gray-400">منصتك المغربية للبيع والشراء والخدمات والفرص. كلشي قريب ليك.</p>
          </div>
          <div>
            <h3 className="font-bold">روابط مهمة</h3>
            <div className="mt-4 space-y-3 text-sm text-gray-400">
              <p>من نحن</p><p>تواصل معنا</p><p>سياسة الخصوصية</p><p>شروط الاستخدام</p>
            </div>
          </div>
          <div>
            <h3 className="font-bold">BLADI Support</h3>
            <p className="mt-4 text-sm leading-7 text-gray-400">فريق الدعم والمساعدة لمرافقتك وتلقي استفساراتك.</p>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-[1450px] border-t border-white/10 pt-6 text-center text-xs text-gray-500">
          © 2026 BLADI. جميع الحقوق محفوظة.
        </div>
      </footer>

      {/* Product details: guest access */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={() => setSelected(null)}>
          <div role="dialog" aria-modal="true" className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white" onClick={e => e.stopPropagation()}>
            <img src={photo(selected.image, 1200)} alt={selected.title} className="h-72 w-full object-cover"/>
            <div className="p-7">
              <div className="flex items-start justify-between gap-4">
                <div><p className="text-sm font-bold text-orange-500">{selected.category}</p><h2 className="mt-2 text-2xl font-black">{selected.title}</h2></div>
                <button onClick={() => setSelected(null)} className="rounded-full bg-gray-100 px-4 py-2">✕</button>
              </div>
              <p className="mt-4 text-sm text-gray-500">{selected.condition} · {selected.city}</p>
              <p className="mt-5 text-2xl font-black">{selected.price} درهم</p>
              <p className="mt-4 rounded-xl bg-[#f7f6f2] p-4 text-sm leading-7 text-gray-600">هذا مثال تجريبي لتفاصيل الإعلان. عند ربط قاعدة البيانات ستظهر هنا جميع معلومات المنتج وصوره ووصفه ومعلومات البائع.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button onClick={() => requireLogin("سجّل الدخول للتواصل مع البائع")}
                  className="flex-1 rounded-xl bg-orange-500 px-5 py-4 font-bold text-white">تواصل مع البائع</button>
                <button onClick={() => requireLogin("سجّل الدخول لإضافة الإعلان إلى المفضلة")}
                  className="rounded-xl border border-gray-200 px-5 py-4 font-bold">♡ المفضلة</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Login prompt */}
      {auth && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-5" onClick={() => setAuth(false)}>
          <div role="dialog" aria-modal="true" className="w-full max-w-md rounded-3xl bg-white p-8 text-center" onClick={e => e.stopPropagation()}>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-3xl">♙</div>
            <h2 className="mt-5 text-2xl font-black">مرحبا بك في BLADI</h2>
            <p className="mt-3 text-sm leading-7 text-gray-500">{authReason}. تصفح الإعلانات متاح للجميع، أما التفاعل فيتطلب حساباً.</p>
            <button onClick={() => {setAuth(false);setNotice("التسجيل الحقيقي غادي نفعّلو في المرحلة القادمة.");}}
              className="mt-6 w-full rounded-xl bg-orange-500 py-4 font-bold text-white">حسناً</button>
            <button onClick={() => setAuth(false)} className="mt-4 text-sm text-gray-500">متابعة التصفح</button>
          </div>
        </div>
      )}

      {notice && (
        <div className="fixed bottom-5 left-5 z-[70] rounded-xl bg-[#172235] px-5 py-4 text-sm text-white shadow-xl">
          {notice}
          <button onClick={() => setNotice("")} className="mr-4 text-orange-400">إغلاق</button>
        </div>
      )}
    </main>
  );
}