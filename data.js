/* CGN Fix Station (Nasr City) - demo content. English opens first.
   Photos: CGN's Google Maps profile (enhanced). Car photo in the feature: Unsplash. Videos: free Pexels stock clips (display only). Reviews: Google. No prices shown. */
const C = {
 key: 'cg', lang: 'en',
 name: { ar: 'CGN فيكس ستيشن', en: 'CGN Fix Station' }, sub: { ar: 'صيانة وإصلاح سيارات · مدينة نصر', en: 'Car service & repair · Nasr City' },
 title: { ar: 'CGN فيكس ستيشن | صيانة سيارات في مدينة نصر', en: 'CGN Fix Station | Car service & repair in Nasr City' },
 phone: '01221793453', phoneShow: '012 2179 3453', wa: '201221793453',
 soc: [['Google Maps', 'https://www.google.com/maps/search/?api=1&query=CGN+Fix+Station+Nasr+City']],
 rating: '4.9', ratingTxt: { ar: '833 تقييمًا على جوجل', en: '833 Google reviews' },
 stats: [{ v: '4.9', ar: 'تقييم جوجل', en: 'Google rating' }, { v: '833', ar: 'سائقًا قيّمونا', en: 'drivers rated us' }, { v: '6', ar: 'أقسام صيانة', en: 'service areas' }, { v: '1 min', ar: 'لحجز ميعاد', en: 'to book' }],
 marquee: { ar: ['صيانة دورية', 'تغيير زيت', 'كمبيوتر', 'فتيس', 'فرامل', 'عفشة', 'تكييف', 'كهرباء', 'مدينة نصر'], en: ['Periodic service', 'Oil change', 'Diagnostics', 'Gearbox', 'Brakes', 'Suspension', 'A/C', 'Electrics', 'Nasr City'] },
 hero: { mode: 'cine', wide: 'lift-w', v: ['mechanic', 'engine', 'obd'] },
 cats: [{ id: 'svc', ar: 'صيانة', en: 'Service' }, { id: 'fix', ar: 'إصلاح', en: 'Repair' }],
 services: [
  { id: 'service', cat: 'svc', v: 'oil', ar: 'صيانة دورية وتغيير زيت', en: 'Periodic service & oil change', dAr: 'زيت وفلاتر وفحص شامل على حسب الكيلومترات ومواصفات المصنع.', dEn: 'Oil, filters and a full check by mileage and maker specs.', meta: [{ ar: 'نفس اليوم', en: 'Same day' }], incAr: ['زيت وفلاتر', 'فحص 30 نقطة', 'تقرير'], incEn: ['Oil & filters', '30-point check', 'Report'] },
  { id: 'diag', cat: 'svc', v: 'obd', ar: 'فحص كمبيوتر', en: 'Computer diagnostics', dAr: 'نقرأ الأعطال بجهاز الفحص ونشرحلك المشكلة قبل أي تصليح.', dEn: 'We read fault codes with a scanner and explain the problem before any repair.', meta: [{ ar: 'تقرير واضح', en: 'Clear report' }], incAr: ['قراءة الأعطال', 'اختبار حي', 'شرح وتسعير'], incEn: ['Fault codes', 'Live test', 'Explained quote'] },
  { id: 'engine', cat: 'fix', v: 'engine', ar: 'موتور وفتيس', en: 'Engine & gearbox', dAr: 'من تهريب الزيت لمشاكل الفتيس الأوتوماتيك والدبل كلتش.', dEn: 'From oil leaks to automatic and dual-clutch gearbox problems.', meta: [{ ar: 'خبرة', en: 'Specialist' }], incAr: ['تشخيص', 'إصلاح', 'تجربة طريق'], incEn: ['Diagnosis', 'Repair', 'Road test'] },
  { id: 'brakes', cat: 'fix', v: 'wheel', ar: 'فرامل وعفشة', en: 'Brakes & suspension', dAr: 'تيل وطنابير ومساعدين وأذرعة، عشان عربيتك تمسك الطريق.', dEn: 'Pads, discs, shocks and arms, so your car holds the road.', meta: [{ ar: 'أمان', en: 'Safety' }], incAr: ['فحص', 'تغيير قطع', 'ضبط زوايا'], incEn: ['Inspection', 'Parts', 'Alignment'] },
  { id: 'ac', cat: 'fix', v: 'inspect', ar: 'تكييف العربية', en: 'Car A/C', dAr: 'شحن فريون وكشف تسريب وتنظيف، عشان صيف القاهرة.', dEn: 'Gas recharge, leak test and cleaning, for a Cairo summer.', meta: [{ ar: 'صيفي', en: 'Summer ready' }], incAr: ['كشف تسريب', 'شحن', 'تنظيف'], incEn: ['Leak test', 'Recharge', 'Cleaning'] },
  { id: 'elec', cat: 'fix', v: 'hazard', ar: 'كهرباء وإضاءة', en: 'Electrics & lights', dAr: 'فوانيس وبطارية ودينامو وأي لمبة منورة في التابلوه.', dEn: 'Lights, battery, alternator and any warning light on the dash.', meta: [{ ar: 'فحص سريع', en: 'Quick check' }], incAr: ['بطارية', 'فوانيس', 'لمبات التابلوه'], incEn: ['Battery', 'Lights', 'Dash warnings'] }
 ],
 works: [
  { v: 'lift', ar: 'على الرافعة', en: 'On the lift', sAr: 'نشوف كل حاجة', sEn: 'We see everything' },
  { v: 'obd', ar: 'الكمبيوتر', en: 'Diagnostics', sAr: 'قبل أي تصليح', sEn: 'Before any repair' },
  { v: 'engine', ar: 'الموتور', en: 'Engine', sAr: 'إيد خبيرة', sEn: 'Expert hands' },
  { v: 'oil', ar: 'الزيت', en: 'Oil', sAr: 'مواصفات المصنع', sEn: 'Maker specs' },
  { v: 'wrench', ar: 'الشغل', en: 'The work', sAr: 'بدقة', sEn: 'Precise' },
  { v: 'under', ar: 'تحت العربية', en: 'Underneath', sAr: 'عفشة وشكمان', sEn: 'Suspension & exhaust' }
 ],
 wall: [{ img: 'media/g0.jpg', ar: 'CGN فيكس ستيشن', en: 'CGN Fix Station' }, { img: 'media/g6.jpg', ar: 'الموتور', en: 'Engine bay' }, { img: 'media/g4.jpg' }, { img: 'media/g1.jpg' }, { img: 'media/g3.jpg' }, { img: 'media/g7.jpg' }, { img: 'media/g5.jpg' }, { img: 'media/g2.jpg' }, { img: 'media/g8.jpg' }],
 why: [
  { ar: 'أمانة في كل تفصيلة', en: 'Honest in every detail', dAr: 'زباينا بيوصفونا: مهندس أمين ومحترف، وبيحسوا بالأمانة في كل تفصيلة.', dEn: 'Drivers call us honest and professional, in every single detail.' },
  { ar: 'نشرح قبل ما نصلّح', en: 'We explain before we fix', dAr: 'تعرف المشكلة والحل قبل ما نبدأ، من غير مفاجآت.', dEn: 'You know the problem and the fix before we start. No surprises.' },
  { ar: 'مواعيد مرنة', en: 'Flexible appointments', dAr: 'احجز الميعاد اللي يناسبك من موبايلك.', dEn: 'Book the time that suits you from your phone.' },
  { ar: 'قيمة تستاهل', en: 'Worth the money', dAr: 'جودة شغل تستاهل اللي بتدفعه.', dEn: 'Quality work that is worth what you pay.' }
 ],
 reviews: [
  { n: 'Basel Askar', native: true, en: 'Professional crew, very knowledgeable, and they pay attention to detail very much. I highly recommend them.', ar: 'فريق محترف وفاهم جدًا وبيهتم بالتفاصيل جدًا. أنصح بيهم جدًا.' },
  { n: 'Sherif Allam', native: true, en: 'Honest, professional engineer. Flexible appointments. Keep up the good work.', ar: 'مهندس أمين ومحترف. مواعيد مرنة. استمروا.' },
  { n: 'mina attia', native: true, en: 'It is more comfortable to deal with experts there, and you feel the honesty in every single detail. Thank you CGN.', ar: 'مريح جدًا التعامل مع خبراء هناك، وبتحس بالأمانة في كل تفصيلة. شكرًا CGN.' },
  { n: 'Essam Hassan', native: true, en: 'Great experience, staff is very professional and honest. Money vs value.', ar: 'تجربة ممتازة، فريق محترف وأمين جدًا. الفلوس تستاهل.' }
 ],
 visit: { addr: { ar: 'منطقة الحديقة الدولية، مدينة نصر، القاهرة', en: 'International Garden area, Nasr City, Cairo' }, hours: { ar: 'السبت والاتنين للخميس 11 الصبح – 10 بالليل · الجمعة 1 – 10 · الحد إجازة', en: 'Sat & Mon–Thu 11 AM – 10 PM · Fri 1 – 10 PM · Sunday closed' }, map: 'https://www.google.com/maps/search/?api=1&query=30.0380684,31.3396503', q: '30.0380684,31.3396503' },
 form: {
  svcLabel: { ar: 'محتاج إيه؟', en: 'What does your car need?' },
  fields: [
   { k: 'car', ar: 'العربية (الماركة والموديل والسنة)', en: 'Car (make, model, year)', ph: { ar: 'مثلًا: كيا سبورتاج 2018', en: 'e.g. KIA Sportage 2018' } },
   { k: 'date', type: 'date', def: 1, ar: 'اليوم', en: 'Day' },
   { k: 'time', type: 'times', opts: ['11:00', '13:00', '15:00', '17:00', '19:00'], ar: 'الساعة', en: 'Time' }
  ]
 },
 T: {
  ar: {
   slogan: 'صيانة وإصلاح سيارات في مدينة نصر', navFeat: 'المشكلة فين؟', navBook: 'احجز ميعاد',
   heroKick: 'صيانة سيارات · مدينة نصر', heroTitle: 'عربيتك في <em>إيد أمينة.</em>', heroSub: 'صيانة دورية وكمبيوتر وموتور وفتيس وفرامل وتكييف، بتقييم 4.9 من 833 سائق. دوس على مكان المشكلة في العربية واحجز ميعادك.',
   heroCta: 'المشكلة فين؟', heroCta2: 'الخدمات',
   svKick: 'الخدمات', svTitle: 'كل اللي عربيتك <em>محتاجاه.</em>', svSub: 'الفيديوهات لقطات توضيحية للعرض.',
   wkKick: 'في الورشة', wkTitle: 'شغل نضيف، <em>وشرح واضح.</em>',
   glKick: 'من الورشة', glTitle: 'صور حقيقية <em>من CGN.</em>',
   whyKick: 'ليه CGN', whyTitle: '4.9 من <em>833 سائق.</em>',
   rvKick: 'آراء الزباين', rvTitle: '4.9 على <em>جوجل.</em>',
   bkKick: 'احجز', bkTitle: 'ميعاد، <em>من غير انتظار.</em>', bkSub: 'ابعت الطلب ونأكدلك الميعاد على واتساب.',
   st1: 'اختار الخدمة والميعاد', st2: 'نأكدلك على واتساب', st3: 'هات العربية',
   fNotesPh: 'اوصف الصوت أو المشكلة',
   viKick: 'العنوان', viTitle: 'الحديقة الدولية، <em>مدينة نصر.</em>',
   demoNote: 'نموذج تجريبي من Nova Digital Foundry. صور الورشة من صفحتها على خرائط جوجل (محسّنة)، وصورة العربية في أداة «المشكلة فين؟» من Unsplash، والفيديوهات لقطات مجانية من Pexels للعرض فقط، والتقييمات من جوجل.'
  },
  en: {
   slogan: 'Car service & repair in Nasr City', navFeat: 'Where is the problem?', navBook: 'Book a visit',
   heroKick: 'Car service · Nasr City', heroTitle: 'Your car, in <em>honest hands.</em>', heroSub: 'Periodic service, diagnostics, engine, gearbox, brakes and A/C, rated 4.9 by 833 drivers. Tap where the problem is on the car and book your visit.',
   heroCta: 'Where is the problem?', heroCta2: 'Services',
   svKick: 'Services', svTitle: 'Everything your car <em>needs.</em>', svSub: 'Videos are illustrative clips for display.',
   wkKick: 'In the workshop', wkTitle: 'Clean work, <em>clear answers.</em>',
   glKick: 'From the workshop', glTitle: 'Real photos <em>from CGN.</em>',
   whyKick: 'Why CGN', whyTitle: '4.9 from <em>833 drivers.</em>',
   rvKick: 'Reviews', rvTitle: '4.9 on <em>Google.</em>',
   bkKick: 'Book', bkTitle: 'A time slot, <em>no waiting.</em>', bkSub: 'Send your request and we confirm the time on WhatsApp.',
   st1: 'Pick the service and time', st2: 'We confirm on WhatsApp', st3: 'Bring the car',
   fNotesPh: 'Describe the noise or the problem',
   viKick: 'Address', viTitle: 'International Garden, <em>Nasr City.</em>',
   demoNote: 'A demo by Nova Digital Foundry. Workshop photos are from its Google Maps page (enhanced), the car photo in "Where is the problem?" is from Unsplash, videos are free Pexels stock clips for display only, and reviews are from Google.'
  }
 },
 crm: {
  prefix: 'CG', start: 5400, money: true,
  item: { ar: 'عربية', en: 'car' },
  flow: [{ id: 'new', ar: 'طلب جديد', en: 'Request' }, { id: 'in', ar: 'في الورشة', en: 'Checked in' }, { id: 'diag', ar: 'تشخيص', en: 'Diagnosis' }, { id: 'work', ar: 'شغّالين', en: 'In repair' }, { id: 'ready', ar: 'جاهزة', en: 'Ready' }, { id: 'done', ar: 'اتسلمت', en: 'Delivered' }],
  doneId: 'done', lostId: 'cancel', lost: { ar: 'اتلغى', en: 'Cancelled' },
  kpi: ['new', 'work', 'ready'],
  kpiExtra: (I, h) => [[h.lang === 'ar' ? 'عربيات في الورشة' : 'Cars in the shop', I.filter(j => ['in', 'diag', 'work', 'ready'].includes(j.status)).length]],
  sources: ['website', 'whatsapp', 'google', 'facebook', 'referral', 'repeat', 'walkin'],
  fields: [
   { k: 'car', ar: 'العربية', en: 'Car', card: true },
   { k: 'plate', ar: 'رقم اللوحة', en: 'Plate' },
   { k: 'km', type: 'number', ar: 'العداد (كم)', en: 'Mileage (km)' },
   { k: 'area', type: 'select', ar: 'مكان المشكلة', en: 'Problem area', card: true, opts: [{ v: 'engine', ar: 'الموتور', en: 'Engine' }, { v: 'brakes', ar: 'فرامل/عجل', en: 'Brakes/wheels' }, { v: 'lights', ar: 'إضاءة/كهرباء', en: 'Lights/electrics' }, { v: 'ac', ar: 'تكييف', en: 'A/C' }, { v: 'susp', ar: 'عفشة', en: 'Suspension' }, { v: 'service', ar: 'صيانة', en: 'Service' }] },
   { k: 'tech', type: 'select', ar: 'الفني', en: 'Technician', opts: [{ v: 't1', ar: 'فني 1', en: 'Tech 1' }, { v: 't2', ar: 'فني 2', en: 'Tech 2' }, { v: 't3', ar: 'كهربائي', en: 'Electrician' }] },
   { k: 'cars', grp: 'cust', ar: 'عربيات العميل', en: 'Customer cars' }
  ],
  blank: { area: 'service', tech: 't1', source: 'whatsapp' },
  custCol: 'cars',
  line: (j, h) => (j.car || '') + ' · ' + h.fv(j, 'area'),
  msgs: (j, h) => h.lang === 'ar' ? [
   { ar: 'تأكيد الميعاد', en: 'Confirm', text: `أهلًا ${j.name}، ميعاد ${j.car || 'العربية'} في CGN فيكس ستيشن ${h.fmtD(j.date)} الساعة ${j.time || ''}. مستنيينك.` },
   { ar: 'العربية جاهزة', en: 'Ready', text: `أهلًا ${j.name}، ${j.car || 'العربية'} جاهزة للاستلام. التقرير والفاتورة معانا لما توصل.` }
  ] : [
   { ar: 'تأكيد', en: 'Confirm', text: `Hello ${j.name}, your ${j.car || 'car'} is booked at CGN Fix Station ${h.fmtD(j.date)} at ${j.time || ''}. See you then.` },
   { ar: 'جاهزة', en: 'Ready', text: `Hello ${j.name}, your ${j.car || 'car'} is ready for pick-up. The report and invoice are waiting for you.` }
  ],
  follow: { days: 150, ar: 'تذكير الصيانة الجاية', en: 'Next service reminder', msg: (j, h) => h.lang === 'en' ? `Hello ${j.name}, your ${j.car || 'car'} is probably due for its next service soon. Shall we book a time at CGN?` : `أهلًا ${j.name}، غالبًا ${j.car || 'العربية'} قربت على الصيانة الجاية. نحجزلك ميعاد في CGN؟` },
  print: { ar: 'كارت الشغل', en: 'Job card' },
  T: {
   ar: { newItem: '+ عربية جديدة', v_board: 'العربيات', s_board: 'من الاستلام للتسليم', v_agenda: 'جدول الورشة', s_agenda: 'المواعيد بالساعة', v_cust: 'العملاء', bySvc: 'الأكثر طلبًا', d_info: 'الشغلانة' },
   en: { newItem: '+ New car', v_board: 'Cars', s_board: 'From check-in to delivery', v_agenda: 'Workshop plan', s_agenda: 'Visits by time', v_cust: 'Customers', bySvc: 'Most requested', d_info: 'Job' }
  },
  seed: [
   { name: 'Tamer Saad', phone: '01011223344', services: ['engine'], d: 0, time: '11:00', status: 'work', car: 'KIA Sportage 2018', area: 'engine', km: 96000, tech: 't1', source: 'google', total: 14500, paid: 5000, notes: 'Dual clutch jerks at low speed' },
   { name: 'Nada Hussein', phone: '01122334455', services: ['service'], d: 0, time: '13:00', status: 'ready', car: 'Hyundai Elantra 2021', area: 'service', km: 40000, tech: 't2', source: 'repeat', total: 2600, paid: 0 },
   { name: 'Hossam Ali', phone: '01233445566', services: ['diag', 'elec'], d: 0, time: '15:00', status: 'diag', car: 'BMW 520i 2016', area: 'lights', tech: 't3', source: 'website' },
   { name: 'Rania Kamal', phone: '01544556677', services: ['ac'], d: 0, time: '17:00', status: 'in', car: 'Toyota Corolla 2019', area: 'ac', tech: 't2', source: 'whatsapp' },
   { name: 'Mostafa Gaber', phone: '01066778899', services: ['brakes'], d: 1, time: '11:00', status: 'new', car: 'Nissan Sunny 2020', area: 'brakes', source: 'facebook' },
   { name: 'Ayman Fathy', phone: '01277889900', services: ['service'], d: 1, time: '19:00', status: 'new', car: 'Mercedes C180 2017', area: 'service', source: 'referral' },
   { name: 'Yara Magdy', phone: '01188990011', services: ['brakes'], d: -2, status: 'done', car: 'Peugeot 3008 2020', area: 'susp', tech: 't1', source: 'google', total: 6800, paid: 6800 },
   { name: 'Sherif Nour', phone: '01099001122', services: ['service'], d: -151, status: 'done', car: 'Skoda Octavia 2019', area: 'service', tech: 't2', source: 'repeat', total: 2400, paid: 2400 },
   { name: 'Khaled Emad', phone: '01200112233', services: ['engine'], d: -1, status: 'cancel', car: 'Chevrolet Optra 2015', area: 'engine', source: 'website' }
  ]
 }
};
