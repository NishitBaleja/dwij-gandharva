(() => {
const D = window.SITE, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, small = () => innerWidth <= 820;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const use = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;

/* ---------- content ---------- */
const keys = /^(prodigy|Vadodara|tabla)$/i;
$('#statement').innerHTML = D.statement.split(' ').map(w => `<span class="${keys.test(w.replace(/\W/g, '')) ? 'k' : ''}">${esc(w)}</span>`).join(' ');
$('#training').innerHTML = D.training.map(t => `<div><dt>${esc(t.who)}</dt><dd>${esc(t.what)}</dd></div>`).join('');
const names = D.sharedStage.map(n => `<span>${esc(n)}</span>`).join('');
$('#mq').innerHTML = names + names.replace(/<span/g, '<span aria-hidden="true"');
$('#covers').innerHTML = D.releases.map((r, i) => `<img src="${esc(r.cover)}" alt="Cover of ${esc(r.title)}" loading="lazy" class="${i ? '' : 'on'}">`).join('');
$('#releases').innerHTML = D.releases.map(r => `<li>${r.preview ? `<button class="pb" aria-label="Play preview of ${esc(r.title)}">${use('play')}</button>` : '<i></i>'}
 <div><h3>${esc(r.title)}</h3><p>${[r.with, r.year, r.length].filter(Boolean).map(esc).join(', ')}</p></div>
 <a class="ext" href="${esc(r.link)}" target="_blank" rel="noopener" aria-label="Open ${esc(r.title)} on Apple Music">${use('arr')}</a><i class="bar"></i></li>`).join('');
$('#strip').innerHTML = D.videos.map(v => `<button class="vc" style="--h:${v.h || 85}%" data-id="${esc(v.id)}" aria-label="Watch ${esc(v.title)}, ${esc(v.note)}"><span><img loading="lazy" src="assets/img/videos/${esc(v.id)}.jpg" onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg'" style="object-position:${esc(v.focus || '50%')} 50%" alt=""></span><h3>${esc(v.title)}</h3><p>${esc(v.note)}</p></button>`).join('');
$('#steps').innerHTML = D.journey.map(j => `<li><h3>${esc(j.title)}</h3><p>${esc(j.text)}</p></li>`).join('');
$('#arc').innerHTML = D.journey.map(j => `<span>${esc(j.year)}</span>`).join('');
const c = D.contact;
$('#links').innerHTML = [
  c.whatsapp && ['WhatsApp', 'https://wa.me/' + c.whatsapp], c.phone && [c.phone, 'tel:' + c.phone.replace(/\s/g, '')], c.email && [c.email, 'mailto:' + c.email],
  c.instagram && ['Instagram', c.instagram], c.youtube && ['YouTube', c.youtube], c.apple && ['Apple Music', c.apple], c.spotify && ['Spotify', c.spotify]
].filter(Boolean).map(([t, u]) => `<a href="${esc(u)}"${/^http/.test(u) ? ' target="_blank" rel="noopener"' : ''}>${esc(t)}${use('arr')}</a>`).join('');
$('.big').innerHTML = [...'DWIJ'].map(l => `<span>${l}</span>`).join('');
$('#yr').textContent = new Date().getFullYear();

/* ---------- loader: liquid drum icon ---------- */
(() => {
  const L = $('#loader'), cv = $('#ld-gl'), gl = cv.getContext('webgl', { premultipliedAlpha: true, alpha: true }), bols = [...L.querySelectorAll('.ld-bol span')];
  const pic = $('.rig img'); let t0 = performance.now(), hit = -9, done = false, draw = () => {};
  if (gl) {
    const sh = (ty, s) => { const o = gl.createShader(ty); gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0.,1.);}'));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, `precision highp float;varying vec2 v;uniform float t,h,m;
      float sq(vec2 p,float r){p=abs(p);return pow(pow(p.x,4.5)+pow(p.y,4.5),1./4.5)-r;}
      float drum(vec2 p,vec2 c,float r,vec2 o,float s){return max(length(p-c)-r,s-length(p-c-o));}
      void main(){vec2 p=v*1.9;float k=exp(-h*3.6);float d=sq(p,.98+.05*k);
        float e=smoothstep(-.5,0.,d);vec2 q=p*(1.-.42*e*e);
        float w=(1.-m)*.34+.07*k;
        q+=w*vec2(sin(q.y*4.+t*3.)+.5*sin(q.y*7.-t*2.),cos(q.x*4.3-t*2.6)+.5*sin(q.x*6.+t*3.4));
        float R=length(q);q+=normalize(q+.0001)*.09*k*sin(R*16.-h*22.);
        float a=drum(q,vec2(-.47,-.1),.31*(.5+.5*m),vec2(0.),.115);float b=drum(q,vec2(.27,.02),.43*(.5+.5*m),vec2(.08,.08),.165);
        float s=-log(exp(-14.*a)+exp(-14.*b))/14.*(1.)+0.;s=mix(s,min(a,b),m);
        float f=1.-smoothstep(-.012,.012,s);
        vec3 c=mix(vec3(.91,.17,0.),vec3(1.,.42,.02),v.y*.9+.5);
        c=mix(c,vec3(1.),f);
        c+=vec3(1.,.55,.2)*smoothstep(-.13,-.01,d)*(.35+.5*max(0.,dot(normalize(p),vec2(-.5,.85))));
        c+=.35*smoothstep(.06,0.,abs(sq(p-vec2(.02,-.05),.86)))*smoothstep(.2,1.,p.y);
        float al=1.-smoothstep(-.012,.012,d);float g=(1.-al)*exp(-max(d,0.)*5.)*(.22+.5*k)*smoothstep(1.9,1.3,length(p));
        gl_FragColor=vec4(c*al+vec3(1.,.35,0.)*g,al+g);}`));
    gl.linkProgram(p); gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(p, 0, 'a'); const al = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(al); gl.vertexAttribPointer(al, 2, gl.FLOAT, false, 0, 0);
    const U = n => gl.getUniformLocation(p, n), ut = U('t'), uh = U('h'), um = U('m');
    draw = t => { gl.uniform1f(ut, t); gl.uniform1f(uh, t - hit); const m = clamp((t - .2) / 1.7); gl.uniform1f(um, m * m * (3 - 2 * m)); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  }
  const finish = () => { if (done) return; done = true;
    L.style.setProperty('--s', Math.ceil(Math.hypot(innerWidth, innerHeight) / 140)); L.classList.add('open');
    setTimeout(() => { L.classList.add('gone'); document.body.classList.remove('loading'); scrollTo({ top: 0, behavior: 'instant' }); }, calm ? 50 : 850);
    setTimeout(() => L.remove(), 1700); };
  let n = -1;
  const tick = now => { const t = (now - t0) / 1000, i = Math.floor((t - .45) / .48);
    if (i > n && i < 4) { n = i; hit = t; bols.forEach((b, j) => b.classList.toggle('on', j <= i)); }
    if (!done && scrollY) scrollTo({ top: 0, behavior: 'instant' }); draw(t); if (t > 2.55 && (pic.complete || t > 9)) finish(); if (L.isConnected) requestAnimationFrame(tick); };
  requestAnimationFrame(tick); L.onclick = finish; if (calm) finish();
  setTimeout(finish, 10000); // rAF throttled (background tab)
})();

/* ---------- nav ---------- */
const burger = $('#burger'), menu = $('#menu');
const setMenu = o => { document.body.classList.toggle('mopen', o); burger.setAttribute('aria-expanded', o); menu.inert = !o; };
burger.onclick = () => setMenu(!document.body.classList.contains('mopen'));
menu.onclick = e => e.target.closest('a') && setMenu(false);
addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));

// section links scroll without writing #section into the address, so a refresh always starts at the hero
document.addEventListener('click', e => { const l = e.target.closest('a[href^="#"]'); if (!l) return; e.preventDefault(); const to = document.querySelector('main ' + l.hash) || $(l.hash); to?.scrollIntoView({ behavior: calm ? 'instant' : 'smooth' }); });

/* ---------- reveals ---------- */
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { rootMargin: '0px 0px -8% 0px' });
$$('.train h2,dl div,.stage>p,.top>*,.covers,.ring,.contact h2,.links a').forEach(e => { e.classList.add('up'); io.observe(e); });

/* ---------- dithered edge ---------- */
const dz = $('.dither'), dx = dz.getContext('2d');
const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const dither = t => { const s = 5, w = Math.ceil(dz.clientWidth / s), h = Math.ceil(dz.clientHeight / s);
  if (dz.width !== w || dz.height !== h) { dz.width = w; dz.height = h; }
  const im = dx.createImageData(w, h), a = im.data;
  for (let x = 0; x < w; x++) { const e = h * (.52 + .2 * Math.sin(x * .021 + t * .5) + .12 * Math.sin(x * .053 - t * .8) + .05 * Math.sin(x * .13 + t));
    for (let y = 0; y < h; y++) { const v = 1 - (y - e * .35) / (h * .62 * (e / h + .35)); if (v > (bayer[(y & 3) * 4 + (x & 3)] + .5) / 16) { const i = (y * w + x) * 4; a[i] = 232; a[i + 1] = 43; a[i + 3] = 255; } } }
  dx.putImageData(im, 0, 0); };

/* ---------- music previews ---------- */
const aud = $('#aud'), rows = $$('#releases li'), cov = $$('#covers img'); let cur = 0, loaded = -1;
const show = i => { if (i === cur) return; cov.forEach((e, j) => { e.classList.toggle('prev', j === cur); e.classList.toggle('on', j === i); }); rows.forEach((r, j) => r.classList.toggle('on', j === i)); cur = i; };
rows[0]?.classList.add('on');
const paint = () => rows.forEach((r, i) => { const p = i === loaded && !aud.paused; r.classList.toggle('playing', p); const b = r.querySelector('.pb'); if (b) { b.querySelector('use').setAttribute('href', p ? '#pause' : '#play'); b.setAttribute('aria-label', (p ? 'Pause' : 'Play') + ' preview of ' + D.releases[i].title); } });
rows.forEach((r, i) => { r.onmouseenter = () => aud.paused && show(i); const b = r.querySelector('.pb');
  if (b) b.onclick = () => { if (loaded === i && !aud.paused) return aud.pause(); stopTheka(); if (loaded !== i) { aud.src = D.releases[i].preview; loaded = i; } show(i); aud.play().catch(() => { loaded = -1; paint(); open(D.releases[i].link, '_blank', 'noopener'); }); }; });
['play', 'pause', 'ended'].forEach(e => aud.addEventListener(e, () => { paint(); aud.paused ? BG.release('clip') : BG.hold('clip'); }));

/* ---------- tabla synthesis ---------- */
let ac, out, nz;
const audio = () => { if (!ac) { ac = new (window.AudioContext || webkitAudioContext)(); const cp = ac.createDynamicsCompressor(); out = ac.createGain(); out.gain.value = .8; out.connect(cp).connect(ac.destination);
  nz = ac.createBuffer(1, ac.sampleRate * .25, ac.sampleRate); const d = nz.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } if (ac.state === 'suspended') ac.resume(); return ac; };
const F = 311; // D#4
const tone = (t, f, g, dec, f2, gt) => { const o = ac.createOscillator(), a = ac.createGain(); o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + gt); a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + .002); a.gain.exponentialRampToValueAtTime(.0001, t + dec); o.connect(a).connect(out); o.start(t); o.stop(t + dec + .02); };
const noise = (t, f, q, g, dec) => { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), a = ac.createGain(); s.buffer = nz; b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; a.gain.setValueAtTime(g, t); a.gain.exponentialRampToValueAtTime(.0001, t + dec); s.connect(b).connect(a).connect(out); s.start(t); s.stop(t + dec + .02); };
// the syahi makes the tabla's overtones nearly harmonic: 1,2,3,4,5 x fundamental
const V = {
  Na: t => { [[1, .05, .25], [2, .34, .75], [3, .3, .55], [4, .14, .3], [5, .08, .2]].forEach(([m, g, d]) => tone(t, F * m, g, d)); noise(t, 3200, 1, .5, .02); },
  Tin: t => { [[1, .16, .9], [2, .3, .95], [3, .09, .4], [4, .03, .2]].forEach(([m, g, d]) => tone(t, F * m, g, d)); noise(t, 1800, 1, .22, .02); },
  Tu: t => { [[1, .42, .8], [2, .08, .4]].forEach(([m, g, d]) => tone(t, F * m, g, d)); noise(t, 1200, 1, .2, .02); },
  Te: t => { noise(t, 950, 1.6, 1.1, .05); tone(t, F * 1.5, .12, .05); },
  Ge: t => { tone(t, 78, .75, .85, 104, .22); tone(t, 156, .16, .4, 205, .22); noise(t, 420, 1, .4, .03); },
  Ka: t => { noise(t, 520, 1.2, 1.2, .06); tone(t, 130, .18, .05); }
};
const BOL = { Dha: ['Na', 'Ge'], Dhin: ['Tin', 'Ge'], Dhi: ['Tin', 'Ge'], Ta: ['Na'], Na: ['Na'], Tin: ['Tin'], Ti: ['Tin'], Tu: ['Tu'], Te: ['Te'], Ge: ['Ge'], Ka: ['Ka'] };
const STROKES = [['Na', 'J'], ['Tin', 'K'], ['Te', 'L'], ['Ge', 'F'], ['Ka', 'D'], ['Dha', 'Space']];
const NS = 'http://www.w3.org/2000/svg';
const flash = b => { const parts = BOL[b] || []; [['r', parts.some(p => 'NaTinTuTe'.includes(p))], ['l', parts.some(p => p === 'Ge' || p === 'Ka')]].forEach(([k, on]) => { if (!on) return; const d = $('#d' + k); d.classList.add('hit'); requestAnimationFrame(() => requestAnimationFrame(() => d.classList.remove('hit')));
    if (!calm) { const r = document.createElementNS(NS, 'circle'), q = DR[k]; r.setAttribute('cx', q[0]); r.setAttribute('cy', q[1]); r.setAttribute('r', q[2]); r.setAttribute('class', 'rip'); r.style.transformOrigin = `${q[0]}px ${q[1]}px`; r.onanimationend = () => r.remove(); $('#ring').append(r); } });
  const k = $(`#bols [data-b="${b}"]`); if (k) { k.classList.add('hit'); setTimeout(() => k.classList.remove('hit'), 110); } };
const strike = b => { BG.duck(); audio(); const t = ac.currentTime + .005; BOL[b].forEach(p => V[p](t)); flash(b); };
$('#bols').innerHTML = STROKES.map(([b, k]) => `<button data-b="${b}">${b}<small>${k}</small></button>`).join('');
$('#bols').addEventListener('pointerdown', e => { const b = e.target.closest('button'); if (b) strike(b.dataset.b); });
$('#bols').addEventListener('click', e => { if (e.detail === 0) strike(e.target.closest('button').dataset.b); }); // keyboard

const DR = { l: [232, 318, 100], r: [420, 332, 82] };
const drum = (k, [x, y, r], sx, sy, sr, z) => { let lace = ''; for (let i = 0; i < 32; i++) { const a = i / 16 * Math.PI, q = a + .1; lace += `M${x + Math.cos(a) * r} ${y + Math.sin(a) * r}L${x + Math.cos(q) * (r - 11)} ${y + Math.sin(q) * (r - 11)}`; }
  return `<g id="d${k}" class="drum"><circle class="zone" data-b="${z[0]}" cx="${x}" cy="${y}" r="${r}" fill="#121213"/><path d="${lace}" stroke="#fff2da" stroke-width="3" pointer-events="none"/><circle class="zone" data-b="${z[0]}" cx="${x}" cy="${y}" r="${r - 14}" fill="#f3d9ae"/><circle class="zone" data-b="${z[1]}" cx="${x}" cy="${y}" r="${r - 27}" fill="#fff2da"/><circle class="zone" data-b="${z[2]}" cx="${x + sx}" cy="${y + sy}" r="${sr}" fill="#121213"/><circle cx="${x + sx}" cy="${y + sy}" r="${sr - 7}" fill="none" stroke="#3b3b3d" pointer-events="none"/><circle cx="${x + sx}" cy="${y + sy}" r="${sr - 16}" fill="none" stroke="#333" pointer-events="none"/></g>`; };

/* ---------- taal ring ---------- */
const T = {
  Teentaal: ['Dha Dhin Dhin Dha|Dha Dhin Dhin Dha|Dha Tin Tin Ta|Ta Dhin Dhin Dha', 'X 2 0 3'],
  Jhaptaal: ['Dhi Na|Dhi Dhi Na|Ti Na|Dhi Dhi Na', 'X 2 0 3'],
  Rupak: ['Tin Tin Na|Dhi Na|Dhi Na', '0 1 2'],
  Keherwa: ['Dha Ge Na Ti|Na Ka Dhi Na', 'X 0'],
  Dadra: ['Dha Dhi Na|Dha Tu Na', 'X 0']
};
let taal = 'Teentaal', seq = [], beat = 0, next = 0, timer = 0;
const buildRing = () => { const [s, marks] = T[taal], mk = marks.split(' '); seq = []; s.split('|').forEach((v, i) => v.split(' ').forEach((b, j) => seq.push([b, j ? '' : mk[i]])));
  const N = seq.length; $('#ring').innerHTML = `<circle cx="320" cy="320" r="266" fill="none" stroke="#121213" stroke-opacity=".35"/>` + seq.map(([b, m], i) => { const a = i / N * Math.PI * 2 - Math.PI / 2, x = 320 + 266 * Math.cos(a), y = 320 + 266 * Math.sin(a), ix = 320 + 214 * Math.cos(a), iy = 320 + 214 * Math.sin(a);
    return `<g class="mt${m ? ' v' : ''}"><circle cx="${x}" cy="${y}" r="28"/><text x="${x}" y="${y}">${b}</text>${m ? `<text x="${ix}" y="${iy}" style="font-size:22px">${m}</text>` : ''}</g>`; }).join('') + drum('l', DR.l, 20, -14, 31, ['Ge', 'Ge', 'Ka']) + drum('r', DR.r, 0, 0, 30, ['Na', 'Tin', 'Te'])
    + `<text id="now" x="320" y="474" style="font-size:42px;letter-spacing:-.04em">${taal}</text>`;
  $$('#taals button').forEach(b => b.setAttribute('aria-pressed', b.textContent === taal)); };
$('#taals').innerHTML = Object.keys(T).map(k => `<button>${k}</button>`).join('');
$('#taals').onclick = e => { const b = e.target.closest('button'); if (!b) return; taal = b.textContent; const on = !!timer; stopTheka(); buildRing(); if (on) startTheka(); };
$('#ring').addEventListener('pointerdown', e => { const b = e.target.dataset?.b; if (b) strike(b); });
const pend = new Set();
const sched = () => { while (next < ac.currentTime + .12) { const i = beat % seq.length, b = seq[i][0], t = next; BOL[b].forEach(p => V[p](t));
    const id = setTimeout(() => { pend.delete(id); $$('.mt').forEach((m, j) => m.classList.toggle('on', j === i)); $('#now').textContent = b; flash(b); }, Math.max(0, (t - ac.currentTime) * 1000)); pend.add(id);
    beat++; next += 60 / +$('#bpm').value; } };
const goUI = p => { $('#go use').setAttribute('href', p ? '#pause' : '#play'); $('#go span').textContent = p ? 'Stop' : 'Play theka'; };
function startTheka() { BG.hold('theka'); audio(); aud.pause(); beat = 0; next = ac.currentTime + .08; timer = setInterval(sched, 30); sched(); goUI(true); }
function stopTheka() { if (!timer) return; clearInterval(timer); timer = 0; pend.forEach(clearTimeout); pend.clear(); BG.release('theka'); $$('.mt').forEach(m => m.classList.remove('on')); $('#now').textContent = taal; goUI(false); }
$('#go').onclick = () => timer ? stopTheka() : startTheka();
$('#bpm').oninput = e => $('#bpmo').textContent = e.target.value;
buildRing();
let playIn = false; new IntersectionObserver(es => { playIn = es[0].isIntersecting; if (!playIn) stopTheka(); }, { threshold: .15 }).observe($('#tabla'));
addEventListener('keydown', e => { if (!playIn || e.repeat || e.metaKey || e.ctrlKey || e.altKey || document.body.classList.contains('mopen')) return; const b = { j: 'Na', k: 'Tin', l: 'Te', f: 'Ge', d: 'Ka' }[e.key.toLowerCase()]; if (b) strike(b); else if (e.key === ' ' && !e.target.closest('button,a,input')) { e.preventDefault(); strike('Dha'); } });

/* ---------- videos ---------- */
const strip = $('#strip'), vcs = $$('.vc'), dlg = $('#vid'); let vi = 0;
const step = d => { const e = vcs[clamp(vi + d, 0, vcs.length - 1)]; strip.scrollTo({ left: e.offsetLeft - strip.offsetLeft - (strip.clientWidth - e.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' }); };
const focusStrip = () => { const m = strip.getBoundingClientRect().left + strip.clientWidth / 2; let best = 1e9; vcs.forEach((e, i) => { const r = e.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - m); if (d < best) { best = d; vi = i; } const b = small() ? 0 : clamp((d / strip.clientWidth - .3) * 22, 0, 6); e.style.filter = b > .2 ? `blur(${b.toFixed(1)}px)` : ''; }); $('#scount').textContent = `${vi + 1} of ${vcs.length}`; };
strip.addEventListener('scroll', focusStrip, { passive: true }); addEventListener('resize', focusStrip);
$$('.sctl button').forEach(b => b.onclick = () => step(+b.dataset.d));
strip.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); step(d); } });
strip.onclick = e => { const b = e.target.closest('.vc'); if (!b) return; aud.pause(); const id = b.dataset.id;
  // YouTube refuses embeds on file:// pages, so open the video itself there
  if (!location.protocol.startsWith('http')) return void open('https://www.youtube.com/watch?v=' + id, '_blank', 'noopener');
  dlg.lastElementChild.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="Performance video" allow="autoplay; encrypted-media; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`; dlg.showModal(); BG.hold('video'); };
dlg.onclick = e => (e.target === dlg || e.target.tagName === 'BUTTON') && dlg.close(); dlg.onclose = () => { dlg.lastElementChild.innerHTML = ''; BG.release('video'); };
strip.style.scrollSnapType = 'none'; strip.scrollLeft = Math.max(0, (vcs[2]?.offsetLeft || 0) - strip.offsetLeft - (strip.clientWidth - (vcs[2]?.offsetWidth || 0)) / 2); strip.style.scrollSnapType = ''; focusStrip();

/* ---------- journey: particle years ---------- */
const jy = $('#journey'), dc = $('#dots'), jx = dc.getContext('2d'), steps = $$('#steps li'), yrs = $$('#arc span'); let pts = [], shapes = [], ji = -1;
jy.style.height = (D.journey.length * 75 + 60) + 'vh';
const buildDots = () => { const r = Math.min(devicePixelRatio || 1, 2); const w = dc.clientWidth, h = dc.clientHeight; dc.width = w * r; dc.height = h * r; jx.setTransform(r, 0, 0, r, 0, 0);
  const n = innerWidth <= 600 ? 2200 : 5200, o = document.createElement('canvas'); o.width = w; o.height = h; const g = o.getContext('2d', { willReadFrequently: true });
  shapes = D.journey.map(j => { g.clearRect(0, 0, w, h); g.font = `${Math.min(w * .58, h * .62)}px Anton, Impact, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    // two digits per line: big enough to read as a picture
    if (small()) { g.font = `${w * .42}px Anton, Impact, sans-serif`; g.fillText(j.year, w / 2, h * .55); } else { const s = Math.min(w * .5, h * .41); g.font = `${s}px Anton, Impact, sans-serif`; g.fillText(j.year.slice(0, 2), w * .69, h * .54 - s * .52); g.fillText(j.year.slice(2), w * .69, h * .54 + s * .56); }
    const a = g.getImageData(0, 0, w, h).data, s = []; for (let y = 0; y < h; y += 3) for (let x = 0; x < w; x += 3) if (a[(y * w + x) * 4 + 3] > 120) s.push(x, y);
    const q = new Float32Array(n * 2); for (let i = 0; i < n; i++) { const k = Math.floor(Math.random() * s.length / 2) * 2; q[i * 2] = (s[k] || 0) + Math.random() * 5 - 1; q[i * 2 + 1] = (s[k + 1] || 0) + Math.random() * 5 - 1; } return q; });
  if (pts.length !== n) pts = Array.from({ length: n }, () => ({ x: w * .69 + (Math.random() - .5) * w * .7, y: Math.random() * h, s: .05 + Math.random() * .09, p: Math.random() * 6.3, v: Math.random() })); };
const dots = (t, f) => { const w = dc.clientWidth, h = dc.clientHeight, i = Math.round(f), q = shapes[clamp(i, 0, shapes.length - 1)]; if (!q) return; const loose = Math.pow(Math.abs(f - i) * 2, 3) * 130; jx.clearRect(0, 0, w, h);
  const z = innerWidth <= 600 ? 1.7 : w > 1200 ? 3 : 2.3; [['#ff6200', 0, .6], ['#e82b00', .6, .92], ['#fff2da', .92, 1]].forEach(([c, a, b]) => { jx.fillStyle = c; for (let k = 0; k < pts.length; k++) { const p = pts[k]; if (p.v < a || p.v >= b) continue; const tx = q[k * 2] + Math.cos(p.p + t * .9) * (1.5 + loose * p.v), ty = q[k * 2 + 1] + Math.sin(p.p * 1.7 + t) * (1.5 + loose * p.s * 9); p.x += (tx - p.x) * p.s; p.y += (ty - p.y) * p.s; jx.fillRect(p.x, p.y, z, z); } }); };
document.fonts.load('40px Anton', '2019').catch(() => {}).then(buildDots); let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(buildDots, 200); });

/* ---------- scroll loop ---------- */
let mx = 0, my = 0, ex = 0, ey = 0; addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; } });
const nav = $('#nav'), fig = $('.rig'), hd = $('.hd'), words = $$('#statement span'), st = $('#statement'), por = $('.say img'), big = $('.big'), bl = $$('.big span'), bars = $$('.bar');
const near = (e, p = 0) => { const r = e.getBoundingClientRect(); return r.bottom > -p && r.top < innerHeight + p ? r : null; };
let lit = -1;
const loop = now => { const t = now / 1000, y = scrollY, H = innerHeight; nav.classList.toggle('on', y > H * .86 || document.body.classList.contains('mopen'));
  ex += (mx - ex) * .06; ey += (my - ey) * .06;
  if (y < H && !calm) { const k = y / H; fig.style.transform = `translate(${-ex * 26}px,${-ey * 10 + y * .22}px) scale(${1 + k * .1})`; hd.style.transform = `translate(${ex * 12}px,${small() ? 0 : y * .16}px)`; }
  let r; if (near(dz)) dither(calm ? 0 : t);
  if (r = near(st)) { const n = Math.round(clamp((H * .86 - r.top) / (r.height + H * .34)) * words.length); if (n !== lit) { lit = n; words.forEach((w, i) => w.classList.toggle('l', i < n)); } }
  if (!calm && (r = near(por))) por.style.transform = `translateY(${(r.top + r.height / 2 - H / 2) * -.06}px)`;
  if (r = near(jy)) { const N = steps.length, f = clamp(-r.top / (r.height - H)) * (N - 1), i = Math.round(f); if (i !== ji) { ji = i; steps.forEach((s, k) => s.classList.toggle('on', k === i)); yrs.forEach((s, k) => s.classList.toggle('on', k === i)); }
    yrs.forEach((s, k) => s.style.setProperty('--a', (k - f) * 17 + 'deg')); dots(calm ? 0 : t, calm ? i : f); }
  if (r = near(big)) { const p = clamp((H - r.top) / r.height); bl.forEach((s, i) => s.style.transform = calm ? '' : `translateY(${(1 - clamp(p * 1.7 - i * .2)) * 95}%)`); }
  if (loaded >= 0) bars.forEach((b, i) => b.style.transform = `scaleX(${i === loaded && aud.duration ? aud.currentTime / aud.duration : 0})`);
  requestAnimationFrame(loop); };
requestAnimationFrame(loop);
})();
