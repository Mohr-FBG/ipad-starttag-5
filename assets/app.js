/* iPad-Starttag – gemeinsame Funktionen: Fortschritt, Haken, Quiz */
(function(){
  const KEY = "ipadStarttag.v1";
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch(e){ return {}; } };
  const save = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch(e){} };
  const S = Object.assign({checks:{}, badges:{}, codes:{}}, load());
  window.STARTTAG = S;
  window.STARTTAG_SAVE = () => save(S);

  // Schulspezifische Angaben einsetzen
  const C = window.CONFIG || {};
  document.querySelectorAll("[data-cfg]").forEach(el => { const v = C[el.dataset.cfg]; if (v) el.textContent = v; });

  // Sterne-Zähler
  function stars(){
    const n = ["m1","m2","m0","m3","m4","m5","m6","m7","fs"].filter(k => S.badges[k]).length;
    document.querySelectorAll(".stars").forEach(el => el.textContent = "🏅 " + n + " / 9 Abzeichen");
    document.querySelectorAll(".m[data-m]").forEach(el => el.classList.toggle("got", !!S.badges[el.dataset.m]));
  }
  window.STARTTAG_STARS = stars;

  // Abhak-Aufgaben: <ul class="tasks"><li data-id="m1-a">…</li></ul>
  document.querySelectorAll(".tasks li[data-id]").forEach(li => {
    const id = li.dataset.id;
    const box = document.createElement("input");
    box.type = "checkbox"; box.setAttribute("aria-label", "erledigt");
    box.checked = !!S.checks[id];
    li.prepend(box);
    const set = v => { box.checked = v; li.classList.toggle("done", v); S.checks[id] = v; save(S); };
    li.classList.toggle("done", box.checked);
    li.addEventListener("click", e => { if (e.target.closest("a")) return; if (e.target !== box) set(!box.checked); else set(box.checked); });
  });

  // Quiz: <div class="quiz" data-quiz="m1"></div> + window.QUIZ.m1 = {title, code, pass, questions:[{q,a:[],c,why}]}
  const shuffle = a => { a = a.slice(); for (let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
  document.querySelectorAll(".quiz[data-quiz]").forEach(box => {
    const id = box.dataset.quiz, Q = (window.QUIZ||{})[id]; if (!Q) return;
    const pass = Q.pass || 0.8;
    let qs, i, pts;
    function start(){ qs = shuffle(Q.questions); i = 0; pts = 0; show(); }
    function intro(){
      const done = S.badges[id];
      box.innerHTML = `<div class="qhead"><span>🎯 ${Q.title||"Quiz"}</span><span>${Q.questions.length} Fragen</span></div>
        <p>Beantworte die Fragen. Ab ${Math.round(pass*100)} % richtig bekommst du das Abzeichen und einen <b>Geheimcode</b> für deinen Laufzettel.</p>
        ${done ? `<p>✅ Schon geschafft! Dein Code: <span class="code">${Q.code}</span></p>` : ""}
        <button class="btn">${done ? "Nochmal spielen" : "Quiz starten"}</button>`;
      box.querySelector(".btn").onclick = start;
    }
    function show(){
      const q = qs[i];
      const order = shuffle(q.a.map((t,k)=>({t,k})));
      box.innerHTML = `<div class="qhead"><span>Frage ${i+1} von ${qs.length}</span><span>⭐ ${pts}</span></div>
        <div class="prog"><i style="width:${i/qs.length*100}%"></i></div>
        <div class="q">${q.q}</div><div class="ans"></div>`;
      const ans = box.querySelector(".ans");
      order.forEach(o => {
        const b = document.createElement("button"); b.className = "a"; b.innerHTML = o.t;
        b.onclick = () => {
          const right = o.k === q.c; if (right) pts++;
          ans.querySelectorAll("button").forEach(x => { x.disabled = true; });
          b.classList.add(right ? "right" : "wrong");
          if (!right) [...ans.children][order.findIndex(x=>x.k===q.c)].classList.add("right");
          const w = document.createElement("div"); w.className = "why";
          w.innerHTML = (right ? "✅ <b>Richtig!</b> " : "❌ <b>Nicht ganz.</b> ") + (q.why||"");
          const n = document.createElement("button"); n.className = "btn"; n.textContent = i+1<qs.length ? "Weiter →" : "Ergebnis";
          n.onclick = () => { i++; i<qs.length ? show() : result(); };
          box.append(w, n); n.scrollIntoView({block:"nearest", behavior:"smooth"});
        };
        ans.append(b);
      });
    }
    function result(){
      const ok = pts/qs.length >= pass;
      if (ok){ S.badges[id] = true; S.codes[id] = Q.code; save(S); stars(); }
      box.innerHTML = `<div class="result"><div class="big">${ok?"🏅":"💪"}</div>
        <h3>${pts} von ${qs.length} richtig</h3>
        ${ok ? `<p>Super! Du hast das Abzeichen. Zeig deiner Lehrkraft diesen Code oder trag ihn in deinen Laufzettel ein:</p><div class="code">${Q.code}</div>`
             : `<p>Fast! Schau dir die Mission noch einmal an und versuch es erneut.</p>`}
        <div><button class="btn ${ok?"ghost":""}">Nochmal versuchen</button></div></div>`;
      box.querySelector(".btn").onclick = start;
      if (ok && typeof window.onQuizPassed === "function") window.onQuizPassed(id);
    }
    intro();
  });
  stars();
})();
