const IntroSection = () => {
  const [revealedTraps, setRevealedTraps] = useState({});
  const toggleTrap = (index) => setRevealedTraps((prev) => ({ ...prev, [index]: !prev[index] }));

  return (
    <div className="max-w-5xl mx-auto p-3 sm:p-4 md:p-6 mt-2 sm:mt-4 space-y-5 sm:space-y-6" dir="rtl">
      {/* Header Banner */}
      <div className="bg-gradient-to-l from-amber-500/15 via-amber-50 to-white border border-amber-200 rounded-2xl p-4 sm:p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="inline-flex items-center gap-1.5 bg-amber-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-2xs">
            <Icon name="BookOpen" size={14} />
            <span>سؤال المقالي الأساسي</span>
          </span>
          <span className="text-xs font-semibold text-amber-900 bg-amber-100 border border-amber-200 px-2.5 py-0.5 rounded-md" dir="ltr">
            Gardiner §4 (p. 5)
          </span>
        </div>
        <h2 className="text-lg sm:text-2xl font-bold text-slate-900 leading-snug">{introData.titleAr}</h2>
        <p className="text-xs sm:text-sm font-medium text-stone-500 mt-1" dir="ltr">{introData.titleEn}</p>
        <p className="text-xs sm:text-sm text-stone-700 mt-2 leading-relaxed">{introData.subtitleAr}</p>
      </div>

      {/* Audio Summary Player */}
      <div className="bg-white border border-amber-200 rounded-2xl p-4 sm:p-5 shadow-sm space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-amber-100 text-amber-800 rounded-lg text-base leading-none" aria-hidden="true">
              🎧
            </span>
            <div>
              <h3 className="font-bold text-slate-900 text-sm sm:text-base">الشرح الصوتي للمقدمة (ملخص المقالي والصح والخطأ)</h3>
              <p className="text-xs text-stone-500">اسمع التسجيل أولاً لتثبيت الفرق بين اللغة والخطوط الأربعة والمراحل الخمس</p>
            </div>
          </div>
          <span className="text-xs font-bold text-amber-900 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">14 دقيقة</span>
        </div>
        <audio
          controls
          preload="metadata"
          className="w-full"
          src={typeof window !== 'undefined' && window.location.pathname.includes('/ancient-egyptian-language') ? '../assets/audio/lectures/ancient-egyptian-intro.mp3' : 'assets/audio/lectures/ancient-egyptian-intro.mp3'}
        >
          متصفحك لا يدعم تشغيل الصوت.
        </audio>
      </div>

      {/* Section 1: Golden Rule & Origins */}
      <section id="intro-basics" data-nav-target="intro-basics" data-content-id="intro-basics" data-content-detail="القاعدة الذهبية ونشأة الكتابة" className="bg-white border border-stone-200 rounded-2xl p-4 sm:p-6 shadow-sm space-y-4 scroll-mt-20">
        <div className="border-r-4 border-amber-500 bg-amber-50/70 p-3.5 sm:p-4 rounded-xl">
          <span className="text-xs font-bold text-amber-800 block mb-1">{introData.goldenRule.title}</span>
          <h3 className="text-base sm:text-xl font-bold text-slate-900">{introData.goldenRule.rule}</h3>
          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed mt-2">{introData.goldenRule.explanation}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-stone-50 border border-stone-200 rounded-xl p-3.5 sm:p-4 space-y-2">
            <h4 className="font-bold text-slate-800 text-sm sm:text-base">تسمية المصريين للغتهم</h4>
            <div className="flex flex-wrap gap-1.5">
              {introData.goldenRule.names.map((name, i) => (
                <span key={i} className="text-xs bg-white border border-amber-200 text-amber-900 font-semibold px-2.5 py-1 rounded-lg">{name}</span>
              ))}
            </div>
          </div>
          <div className="bg-stone-50 border border-stone-200 rounded-xl p-3.5 sm:p-4 space-y-2">
            <h4 className="font-bold text-slate-800 text-sm sm:text-base">لماذا اخترع المصري الكتابة؟</h4>
            <ul className="space-y-1.5 text-xs sm:text-sm text-stone-700 list-disc pr-4 leading-relaxed">
              {introData.goldenRule.whyInvented.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section 2: Four Scripts */}
      <section id="intro-scripts" data-nav-target="intro-scripts" data-content-id="intro-scripts" data-content-detail="الخطوط الأربعة للغة المصرية" className="bg-white border border-stone-200 rounded-2xl p-4 sm:p-6 shadow-sm space-y-4 scroll-mt-20">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3">
          <div>
            <h3 className="text-base sm:text-xl font-bold text-slate-900">الخطوط الأربعة للغة المصرية القديمة</h3>
            <p className="text-xs sm:text-sm text-stone-500">الثلاثة الأولى مراحل تبسيط لنفس النظام، والرابع (القبطي) استخدم الأبجدية اليونانية</p>
          </div>
          <span className="text-xs font-bold text-amber-900 bg-amber-100 border border-amber-200 px-3 py-1 rounded-full">4 خطوط</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
          {introData.scripts.map((s) => (
            <div key={s.id} className="bg-stone-50/80 border border-stone-200 rounded-xl p-4 space-y-2 hover:border-amber-300 transition-colors">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-amber-600 text-white font-bold text-xs flex items-center justify-center shrink-0">{s.order}</span>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">{s.nameAr}</h4>
                </div>
                <span className="text-xs font-bold text-amber-800 bg-amber-100/80 px-2 py-0.5 rounded-md" dir="ltr">{s.nameEn}</span>
              </div>
              <p className="text-xs text-amber-900 font-semibold">{s.etymology}</p>
              <div className="text-xs text-stone-700 space-y-1 leading-relaxed">
                <p><b>الأداة والمادة:</b> {s.material}</p>
                <p><b>الاتجاه:</b> {s.direction}</p>
                <p><b>الخصائص:</b> {s.features}</p>
              </div>
              <div className="pt-1">
                <span className="inline-block text-[11px] font-bold bg-white border border-amber-300 text-amber-900 px-2.5 py-0.5 rounded-md">
                  مفتاح الحفظ: {s.memoryKey}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Five Linguistic Stages (Gardiner §4) */}
      <section id="intro-stages" data-nav-target="intro-stages" data-content-id="intro-stages" data-content-detail="المراحل اللغوية الخمس (جاردنر §4)" className="bg-white border border-stone-200 rounded-2xl p-4 sm:p-6 shadow-sm space-y-4 scroll-mt-20">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3">
          <div>
            <h3 className="text-base sm:text-xl font-bold text-slate-900">المراحل اللغوية الخمس (Gardiner §4)</h3>
            <p className="text-xs sm:text-sm text-stone-500">تغيّرت اللغة في النحو والصرف والمفردات عبر الزمن — فرّق بين المرحلة اللغوية والخط</p>
          </div>
          <span className="text-xs font-bold text-amber-900 bg-amber-100 border border-amber-200 px-3 py-1 rounded-full">5 مراحل</span>
        </div>

        <div className="space-y-3">
          {introData.stages.map((st) => (
            <div key={st.id} className="bg-stone-50/70 border border-stone-200 rounded-xl p-3.5 sm:p-4 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-md bg-amber-500 text-white font-bold text-xs flex items-center justify-center shrink-0">{st.order}</span>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">{st.nameAr}</h4>
                  <span className="text-xs font-semibold text-stone-500" dir="ltr">({st.nameEn})</span>
                </div>
                <span className="text-xs font-bold text-amber-900 bg-amber-100/90 border border-amber-200 px-2.5 py-0.5 rounded-md">{st.dates}</span>
              </div>
              <p className="text-xs font-semibold text-stone-600"><b>الفترة:</b> {st.dynasties}</p>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed"><b>نص جاردنر (§4):</b> {st.gardinerSummary}</p>
              <p className="text-xs sm:text-sm text-amber-900 bg-amber-50/80 border border-amber-200/70 rounded-lg px-3 py-1.5 leading-relaxed">
                <b>خلاصة المحاضرة:</b> {st.lectureSummary}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Rosetta Stone & Scholars */}
      <section id="intro-rosetta" data-nav-target="intro-rosetta" data-content-id="intro-rosetta" data-content-detail="حجر رشيد وفك الرموز" className="bg-white border border-stone-200 rounded-2xl p-4 sm:p-6 shadow-sm space-y-4 scroll-mt-20">
        <h3 className="text-base sm:text-xl font-bold text-slate-900 border-b border-stone-100 pb-2">حجر رشيد، فك الرموز، وجهود العلماء العرب</h3>
        <p className="text-xs sm:text-sm text-amber-900 bg-amber-50 border border-amber-200 rounded-xl p-3 leading-relaxed">
          <b>تنبيه مهم:</b> {introData.rosettaAndScholars.manethoNote}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-stone-50 border border-stone-200 rounded-xl p-4 space-y-2">
            <h4 className="font-bold text-slate-800 text-sm sm:text-base">حجر رشيد وشامبليون</h4>
            <ul className="space-y-1.5 text-xs sm:text-sm text-stone-700 list-disc pr-4 leading-relaxed">
              {introData.rosettaAndScholars.rosettaPoints.map((pt, i) => <li key={i}>{pt}</li>)}
            </ul>
          </div>
          <div className="bg-stone-50 border border-stone-200 rounded-xl p-4 space-y-2">
            <h4 className="font-bold text-slate-800 text-sm sm:text-base">سبق العلماء العرب</h4>
            <ul className="space-y-1.5 text-xs sm:text-sm text-stone-700 list-disc pr-4 leading-relaxed">
              {introData.rosettaAndScholars.arabScholars.map((pt, i) => <li key={i}>{pt}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* Section 5: Interactive Exam Traps (True/False) */}
      <section id="intro-traps" data-nav-target="intro-traps" data-content-id="intro-traps" data-content-detail="فخاخ الصح والخطأ في الامتحان" className="bg-white border border-stone-200 rounded-2xl p-4 sm:p-6 shadow-sm space-y-4 scroll-mt-20">
        <div>
          <h3 className="text-base sm:text-xl font-bold text-slate-900">فخاخ الصح والخطأ في الامتحان</h3>
          <p className="text-xs sm:text-sm text-stone-500">اختبر نفسك أولاً، ثم اضغط على أي عبارة لكشف الإجابة والتعليل</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {introData.examTraps.map((trap, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => toggleTrap(idx)}
              className="text-right bg-stone-50 hover:bg-amber-50/40 border border-stone-200 hover:border-amber-300 rounded-xl p-3.5 transition-all space-y-2 cursor-pointer"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="font-bold text-slate-900 text-xs sm:text-sm leading-relaxed">{idx + 1}. {trap.statement}</span>
                <Icon name="Eye" size={15} className="text-amber-600 shrink-0 mt-0.5" />
              </div>
              {revealedTraps[idx] ? (
                <p className={`text-xs font-semibold px-2.5 py-1.5 rounded-lg border ${trap.isTrue ? 'bg-green-50 text-green-900 border-green-200' : 'bg-red-50 text-red-900 border-red-200'}`}>
                  {trap.correction}
                </p>
              ) : (
                <span className="text-[11px] font-bold text-amber-700 block">اضغط لكشف الإجابة والتصحيح</span>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* Section 6: Essay Answer Blueprint */}
      <section id="intro-essay" data-nav-target="intro-essay" data-content-id="intro-essay" data-content-detail="خطة إجابة السؤال المقالي" className="bg-gradient-to-l from-amber-50 via-white to-stone-50 border border-amber-200 rounded-2xl p-4 sm:p-6 shadow-sm space-y-3 scroll-mt-20">
        <h3 className="text-base sm:text-xl font-bold text-slate-900">خطة إجابة السؤال المقالي في الامتحان</h3>
        <p className="text-xs sm:text-sm text-stone-600">رتّب إجابتك في هذه العناصر الأربعة لضمان الدرجة الكاملة:</p>
        <ol className="space-y-2 text-xs sm:text-sm text-slate-800 leading-relaxed">
          {introData.essayPlan.map((step, i) => (
            <li key={i} className="bg-white border border-amber-200/80 rounded-xl px-3.5 py-2.5 font-medium">{step}</li>
          ))}
        </ol>
      </section>
    </div>
  );
};
