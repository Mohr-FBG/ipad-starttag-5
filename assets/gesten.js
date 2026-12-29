/* Gesten-Trainer: erkennt Tippen, Doppeltippen, Halten, Wischen, Ziehen, Zoomen, Drehen */
(function(){
  const pad = document.getElementById("pad"); if (!pad) return;
  const title = document.getElementById("gt-title"), info = document.getElementById("gt-info"),
        stage = document.getElementById("gt-stage"), bar = document.getElementById("gt-bar"),
        timeEl = document.getElementById("gt-time"), startBtn = document.getElementById("gt-start"),
        skipBtn = document.getElementById("gt-skip");
  ["gesturestart","gesturechange","gestureend"].forEach(e => pad.addEventListener(e, ev => ev.preventDefault()));
  pad.addEventListener("contextmenu", e => e.preventDefault());

  const C = [
    {t:"Tippen", i:"Tippe einmal kurz auf den Stern.", e:"⭐", type:"tap"},
    {t:"Doppeltippen", i:"Tippe zweimal schnell hintereinander auf die Tür.", e:"🚪", type:"dtap"},
    {t:"Gedrückt halten", i:"Leg deinen Finger auf die Schildkröte und halte ihn dort, bis der Balken voll ist.", e:"🐢", type:"hold"},
    {t:"Nach links wischen", i:"Wisch mit einem Finger schnell nach links.", e:"⬅️", type:"swipe", dir:"left"},
    {t:"Nach rechts wischen", i:"Wisch mit einem Finger schnell nach rechts.", e:"➡️", type:"swipe", dir:"right"},
    {t:"Nach oben wischen", i:"Wisch mit einem Finger schnell nach oben.", e:"⬆️", type:"swipe", dir:"up"},
    {t:"Ziehen und ablegen", i:"Zieh den Apfel in den Korb.", e:"🍎", type:"drag"},
    {t:"Groß zoomen", i:"Leg zwei Finger auf die Maus und zieh sie auseinander, bis sie riesig ist.", e:"🐭", type:"pinch", dir:"out"},
    {t:"Klein zoomen", i:"Leg zwei Finger auf den Elefanten und schieb sie zusammen, bis er winzig ist.", e:"🐘", type:"pinch", dir:"in"},
    {t:"Drehen", i:"Dreh das Rad mit zwei Fingern, bis es einmal auf dem Kopf steht.", e:"🎡", type:"rotate"}
  ];
  let n = -1, t0 = 0, tick = null, P = new Map(), st = {};

  function el(){ return stage.querySelector(".obj"); }
  function show(){
    const c = C[n]; st = {scale:1, rot:0, taps:0};
    title.textContent = (n+1) + ". " + c.t; info.textContent = c.i;
    bar.style.width = (n / C.length * 100) + "%";
    stage.innerHTML = `<div class="obj">${c.e}</div>` + (c.type==="drag" ? `<div class="basket">🧺</div>` : "") + (c.type==="hold" ? `<div class="ring"><i></i></div>` : "");
    if (c.type==="drag"){ const o = el(); o.style.left = "18%"; o.style.top = "50%"; }
  }
  function ok(){
    const o = el(); if (o){ o.classList.add("yay"); }
    pad.classList.add("flash"); setTimeout(()=>pad.classList.remove("flash"), 300);
    P.clear(); n++;
    if (n >= C.length) return finish();
    setTimeout(show, 450);
  }
  function finish(){
    clearInterval(tick); const s = ((Date.now()-t0)/1000).toFixed(1);
    bar.style.width = "100%";
    const S = window.STARTTAG; const best = S.gestenBest;
    if (!best || +s < best) { S.gestenBest = +s; window.STARTTAG_SAVE(); }
    title.textContent = "🎉 Geschafft in " + s + " Sekunden!";
    info.textContent = "Deine Bestzeit: " + window.STARTTAG.gestenBest + " s. 📸 Mach jetzt ein Bildschirmfoto von deiner Zeit! Du brauchst es später in Outlook, Teams und OneNote.";
    stage.innerHTML = `<div class="obj">🏆</div>`;
    startBtn.textContent = "Nochmal"; startBtn.hidden = false; skipBtn.hidden = true;
    const li = document.querySelector('[data-id="m2-trainer"]'); if (li && !li.classList.contains("done")) li.click();
  }
  startBtn.onclick = () => { n = 0; t0 = Date.now(); startBtn.hidden = true; skipBtn.hidden = false; show();
    clearInterval(tick); tick = setInterval(()=> timeEl.textContent = ((Date.now()-t0)/1000).toFixed(0) + " s", 250); };
  skipBtn.onclick = () => { if (n>=0 && n<C.length){ n++; n>=C.length ? finish() : show(); } };

  const dist = (a,b) => Math.hypot(a.x-b.x, a.y-b.y);
  const ang = (a,b) => Math.atan2(b.y-a.y, b.x-a.x) * 180 / Math.PI;
  const onObj = e => { const o = el(); if (!o) return false; const r = o.getBoundingClientRect(); const m = 30;
    return e.clientX > r.left-m && e.clientX < r.right+m && e.clientY > r.top-m && e.clientY < r.bottom+m; };

  pad.addEventListener("pointerdown", e => {
    if (n < 0 || n >= C.length) return;
    e.preventDefault(); pad.setPointerCapture(e.pointerId);
    P.set(e.pointerId, {x0:e.clientX, y0:e.clientY, x:e.clientX, y:e.clientY, t:Date.now(), on:onObj(e)});
    const c = C[n];
    if (c.type==="hold" && P.size===1 && onObj(e)){
      const ring = stage.querySelector(".ring i"); const start = Date.now();
      clearInterval(st.h); st.h = setInterval(()=>{ const p = Math.min(1,(Date.now()-start)/1000); ring.style.width = p*100+"%";
        if (p>=1){ clearInterval(st.h); ok(); } }, 30);
    }
    if (P.size===2){ const [a,b] = [...P.values()]; st.d0 = dist(a,b); st.a0 = ang(a,b); st.s0 = st.scale; st.r0 = st.rot; }
  });
  pad.addEventListener("pointermove", e => {
    const p = P.get(e.pointerId); if (!p) return; p.x = e.clientX; p.y = e.clientY;
    const c = C[n]; if (!c) return; const o = el();
    if (c.type==="hold" && Math.hypot(p.x-p.x0,p.y-p.y0) > 25){ clearInterval(st.h); const r = stage.querySelector(".ring i"); if (r) r.style.width = "0"; }
    if (c.type==="drag" && P.size===1 && p.on){
      const r = stage.getBoundingClientRect();
      o.style.left = ((p.x - r.left)/r.width*100) + "%"; o.style.top = ((p.y - r.top)/r.height*100) + "%";
    }
    if ((c.type==="pinch" || c.type==="rotate") && P.size===2){
      const [a,b] = [...P.values()];
      if (c.type==="pinch"){ st.scale = Math.max(.2, Math.min(4, st.s0 * dist(a,b)/st.d0)); o.style.transform = `translate(-50%,-50%) scale(${st.scale})`;
        if (c.dir==="out" && st.scale > 2.2) ok(); if (c.dir==="in" && st.scale < .45) ok(); }
      else { let d = ((ang(a,b) - st.a0 + 540) % 360) - 180; st.rot = st.r0 + d; o.style.transform = `translate(-50%,-50%) rotate(${st.rot}deg)`;
        if (Math.abs(st.rot) > 150) ok(); }
    }
  });
  const up = e => {
    const p = P.get(e.pointerId); if (!p) return; P.delete(e.pointerId);
    const c = C[n]; if (!c) return; const dt = Date.now()-p.t, dx = p.x-p.x0, dy = p.y-p.y0, d = Math.hypot(dx,dy);
    if (c.type==="hold"){ clearInterval(st.h); const r = stage.querySelector(".ring i"); if (r && n<C.length) r.style.width = "0"; }
    if (c.type==="tap" && d<20 && dt<400 && p.on) ok();
    if (c.type==="dtap" && d<20 && dt<400 && p.on){
      const now = Date.now(); if (st.last && now - st.last < 450){ st.last = 0; ok(); } else st.last = now; }
    if (c.type==="swipe" && dt<800 && d>80){
      const dir = Math.abs(dx) > Math.abs(dy) ? (dx<0?"left":"right") : (dy<0?"up":"down");
      if (dir===c.dir) ok(); else { info.textContent = "Fast! Andere Richtung: " + c.i; }
    }
    if (c.type==="drag" && p.on){
      const b = stage.querySelector(".basket").getBoundingClientRect(), o = el().getBoundingClientRect();
      const cx = o.left+o.width/2, cy = o.top+o.height/2;
      if (cx>b.left-20 && cx<b.right+20 && cy>b.top-20 && cy<b.bottom+20) ok();
    }
    if (P.size<2 && n<C.length){ st.s0 = st.scale; st.r0 = st.rot; }
  };
  pad.addEventListener("pointerup", up); pad.addEventListener("pointercancel", up);
})();
