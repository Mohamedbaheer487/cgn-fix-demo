/* CGN Fix Station - "Where is the problem?" A real HD car photo with tap points on the real parts (engine, lights, brakes, A/C, suspension, service).
   The lights point switches the scene to dusk and turns the real headlights on with layered light (core, bloom, beam on the road). Pick symptoms, book. */
window.FEATURE = (() => {
 const P = [
  { id: 'engine', x: 75.9, y: 55.5, svc: 'engine', img: 'media/g6.jpg', ar: 'الموتور والفتيس', en: 'Engine & gearbox', sAr: ['صوت غريب', 'لمبة الموتور منورة', 'تهريب زيت', 'الفتيس بيخبط', 'العربية بتسخن'], sEn: ['Strange noise', 'Check-engine light', 'Oil leak', 'Gearbox jerks', 'Overheating'], cAr: 'فحص كمبيوتر، ضغط، تسريب، وتجربة طريق.', cEn: 'Scanner check, pressure, leaks and a road test.' },
  { id: 'lights', x: 68.9, y: 65.2, svc: 'elec', img: 'media/v/hazard.jpg', ar: 'الإضاءة والكهرباء', en: 'Lights & electrics', sAr: ['فانوس مش شغال', 'إضاءة ضعيفة', 'البطارية بتفضى', 'لمبة في التابلوه'], sEn: ['A light is out', 'Weak headlights', 'Battery drains', 'Dash warning light'], cAr: 'الفوانيس، البطارية، الدينامو، والفيوزات.', cEn: 'Lights, battery, alternator and fuses.' },
  { id: 'brakes', x: 52, y: 73.2, svc: 'brakes', img: 'media/v/wheel.jpg', ar: 'الفرامل والعجل', en: 'Brakes & wheels', sAr: ['صوت صفير في الفرامل', 'الدواسة بعيدة', 'الدركسيون بيرعش', 'العربية بتشد لجنب'], sEn: ['Squeaking brakes', 'Soft pedal', 'Steering shakes', 'Pulls to one side'], cAr: 'التيل، الطنابير، الزوايا والترصيص.', cEn: 'Pads, discs, alignment and balancing.' },
  { id: 'ac', x: 54.9, y: 41.5, svc: 'ac', img: 'media/v/inspect.jpg', ar: 'التكييف', en: 'A/C', sAr: ['مش بيبرّد', 'ريحة وحشة', 'صوت من الكمبروسر', 'بيبرد وبيقطع'], sEn: ['Not cooling', 'Bad smell', 'Compressor noise', 'Cools then stops'], cAr: 'ضغط الفريون، كشف تسريب، وتنظيف.', cEn: 'Gas pressure, leak test and cleaning.' },
  { id: 'susp', x: 70.5, y: 80.5, svc: 'brakes', img: 'media/v/under.jpg', ar: 'العفشة', en: 'Suspension', sAr: ['خبط في المطبات', 'العربية بتتمايل', 'صوت طقطقة', 'كاوتش بيتآكل غلط'], sEn: ['Knocks over bumps', 'Body sways', 'Clicking noise', 'Uneven tyre wear'], cAr: 'المساعدين، المقصات، الجلب والكوبلن.', cEn: 'Shocks, arms, bushings and joints.' },
  { id: 'service', x: 87.6, y: 68.2, svc: 'service', img: 'media/v/oil.jpg', ar: 'صيانة دورية', en: 'Periodic service', sAr: ['ميعاد الزيت', 'صيانة الـ 10,000', 'صيانة الـ 40,000', 'فحص قبل السفر'], sEn: ['Oil change due', '10,000 km service', '40,000 km service', 'Pre-trip check'], cAr: 'زيت وفلاتر وفحص 30 نقطة على حسب المصنع.', cEn: 'Oil, filters and a 30-point check by maker specs.' }
 ];
 const st = { pt: 'engine', sym: new Set(), lights: false };
 const L = {
  ar: { kick: 'المشكلة فين؟', title: 'دوس على مكان المشكلة، <em>وإحنا نكمل.</em>', sub: 'اختار الجزء من العربية، وعلّم على اللي حاسس بيه. نوصل للمشكلة أسرع ونجهزلك الميعاد.', lights: 'شغّل الفوانيس', off: 'اطفي الفوانيس', what: 'إيه اللي حاسس بيه؟', check: 'هنفحص', car: 'العربية', carPh: 'مثلًا: كيا سبورتاج 2018', day: 'اليوم', name: 'الاسم', phone: 'واتساب', book: 'احجز ميعاد', need: 'اكتب اسمك ورقمك', ok: 'اتحجز! رقم الطلب', wa: 'ابعت التفاصيل على واتساب', days: ['بكرة', 'بعد بكرة', 'خلال أسبوع'], tap: 'دوس على أي نقطة' },
  en: { kick: 'Where is the problem?', title: 'Tap where it hurts, <em>we take it from there.</em>', sub: 'Pick the part of the car and tick what you notice. We find the problem faster and get your visit ready.', lights: 'Turn the lights on', off: 'Turn the lights off', what: 'What do you notice?', check: 'We will check', car: 'Your car', carPh: 'e.g. KIA Sportage 2018', day: 'Day', name: 'Name', phone: 'WhatsApp', book: 'Book a visit', need: 'Add your name and number', ok: 'Booked! Ref.', wa: 'Send details on WhatsApp', days: ['Tomorrow', 'Day after', 'This week'], tap: 'Tap any point' }
 };
 function panel(ctx) {
  const l = L[ctx.lang], p = P.find(x => x.id === st.pt), sy = ctx.lang === 'ar' ? p.sAr : p.sEn;
  ctx.$('#cxPanel').innerHTML = `<div class="cx-ph"><img src="${p.img}" alt=""><b>${ctx.nm(p)}</b></div>
   <p class="cx-l">${l.what}</p><div class="cx-sy">${sy.map((s, i) => `<button type="button" data-sy="${i}" class="${st.sym.has(i) ? 'on' : ''}">${s}</button>`).join('')}</div>
   <p class="cx-chk"><span>${l.check}:</span> ${ctx.lang === 'ar' ? p.cAr : p.cEn}</p>`;
  ctx.$$('[data-sy]').forEach(b => b.onclick = () => { const i = +b.dataset.sy; st.sym.has(i) ? st.sym.delete(i) : st.sym.add(i); b.classList.toggle('on'); });
  ctx.$$('[data-pt]').forEach(b => b.classList.toggle('on', b.dataset.pt === st.pt));
 }
 function lights(ctx, on) {
  st.lights = on; const s = ctx.$('#cxStage'); s.classList.toggle('night', on); s.classList.remove('ign'); if (on) { void s.offsetWidth; s.classList.add('ign'); }
  ctx.$('#cxLt').innerHTML = `<i></i>${on ? L[ctx.lang].off : L[ctx.lang].lights}`; ctx.$('#cxLt').classList.toggle('on', on);
 }
 return {
  render(ctx) {
   const l = L[ctx.lang];
   return `<div class="feat cx-w"><div class="head"><p class="kick">${l.kick}</p><h2>${l.title}</h2><p class="lead">${l.sub}</p></div>
   <div class="cx"><div class="cx-left"><div class="cx-stage" id="cxStage" dir="ltr"><img class="cx-car" src="media/car.jpg" alt="">
     <div class="cx-dusk"></div><div class="cx-beam"></div><div class="cx-hl l"><i></i></div><div class="cx-hl r"><i></i></div>
     ${P.map(p => `<button type="button" class="cx-pt" data-pt="${p.id}" style="left:${p.x}%;top:${p.y}%" aria-label="${ctx.nm(p)}"><span>${ctx.nm(p)}</span></button>`).join('')}
     <p class="cx-tap">${l.tap}</p></div>
    <button type="button" class="cx-lt" id="cxLt"><i></i>${l.lights}</button></div>
   <div class="cx-side"><div id="cxPanel"></div>
    <label><span>${l.car}</span><input id="cxCar" placeholder="${l.carPh}"></label>
    <div class="cx-2"><label><span>${l.day}</span><select id="cxDay">${l.days.map((d, i) => `<option value="${[1, 2, 5][i]}">${d}</option>`).join('')}</select></label><label><span>${l.name}</span><input id="cxName" autocomplete="name"></label></div>
    <label><span>${l.phone}</span><input id="cxPhone" dir="ltr" inputmode="tel"></label>
    <button type="button" class="btn pri wide" id="cxBook">${l.book}</button><p class="err" id="cxErr" hidden>${l.need}</p><div class="cx-ok" id="cxOk" hidden></div></div></div></div>`;
  },
  after(ctx) {
   const $ = ctx.$; panel(ctx);
   ctx.$$('[data-pt]').forEach(b => b.onclick = () => { st.pt = b.dataset.pt; st.sym = new Set(); panel(ctx); if (st.pt === 'lights' && !st.lights) lights(ctx, true); });
   $('#cxLt').onclick = () => lights(ctx, !st.lights);
   $('#cxBook').onclick = () => {
    const l = L[ctx.lang], n = $('#cxName').value.trim(), ph = $('#cxPhone').value.replace(/\D/g, '');
    if (n.length < 2 || ph.length < 8) { $('#cxErr').hidden = false; return; }
    $('#cxErr').hidden = true;
    const p = P.find(x => x.id === st.pt), sy = [...st.sym].map(i => p.sEn[i]);
    const area = { engine: 'engine', lights: 'lights', brakes: 'brakes', ac: 'ac', susp: 'susp', service: 'service' }[p.id];
    const it = ctx.DB.add({ name: n, phone: ph, services: [p.svc], date: ctx.DB.off(+$('#cxDay').value), time: '11:00', car: $('#cxCar').value.trim(), area, status: 'new', source: 'website', notes: sy.length ? 'Symptoms: ' + sy.join(', ') : '' });
    $('#cxOk').hidden = false; $('#cxOk').innerHTML = `<b>✓ ${l.ok} ${it.id}</b><a class="btn ghost sm" target="_blank" rel="noopener" href="${ctx.wa(`CGN visit ${it.id}: ${it.car || 'my car'} · ${p.en}${sy.length ? ' (' + sy.join(', ') + ')' : ''} · ${it.date} · ${n}`)}">${l.wa}</a>`;
   };
  }
 };
})();
