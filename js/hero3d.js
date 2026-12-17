/* Hero: Blender loop with transparency. The video holds colour on the top half and alpha on the
   bottom half; a small shader joins them. If anything is unavailable the still photo stays. */
(() => {
const cv = document.getElementById('h3d'), fig = document.querySelector('.fig');
if (matchMedia('(prefers-reduced-motion:reduce)').matches || navigator.connection?.saveData) return;
const gl = cv.getContext('webgl', { premultipliedAlpha: true, alpha: true }); if (!gl) return;
const sh = (ty, s) => { const o = gl.createShader(ty); gl.shaderSource(o, s); gl.compileShader(o); return o; }, p = gl.createProgram();
gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}'));
gl.attachShader(p, sh(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec2 v;uniform sampler2D t;void main(){float y=1.-v.y;vec3 c=texture2D(t,vec2(v.x,min(y,.998)*.5)).rgb;float a=smoothstep(.03,.97,texture2D(t,vec2(v.x,.5+max(y,.002)*.5)).r);gl_FragColor=vec4(c*a,a);}'));
gl.linkProgram(p); gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
const l = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
[[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v));
const vid = document.createElement('video'); vid.muted = vid.loop = vid.playsInline = true; vid.setAttribute('muted', ''); vid.setAttribute('playsinline', ''); vid.preload = 'auto';
vid.style.cssText = 'position:absolute;width:1px;height:1px;opacity:0;pointer-events:none'; fig.append(vid);
let on = false, seen = true, dead = false;
const stop = () => { dead = true; fig.classList.remove('v3d'); vid.remove(); };
const draw = () => { if (dead) return; if (vid.readyState >= 2 && !vid.paused) { try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, vid); } catch (e) { return stop(); } gl.drawArrays(gl.TRIANGLES, 0, 3); if (!on) { on = true; fig.classList.add('v3d'); } }
  if (seen) requestAnimationFrame(draw); };
cv.addEventListener('webglcontextlost', stop);
const go = src => { vid.src = src; new IntersectionObserver(es => { const s = es[0].isIntersecting; if (s) { vid.play().catch(() => {}); if (!seen || !on) { seen = true; requestAnimationFrame(draw); } } else { seen = false; vid.pause(); } }).observe(fig); };
if (location.protocol.startsWith('http')) go('assets/video/hero-3d.mp4?v=2');
else { const s = document.createElement('script'); s.src = 'js/hero3d-local.js?v=2'; s.onload = () => { const b = Uint8Array.from(atob(window.HERO3D), c => c.charCodeAt(0)); window.HERO3D = null; go(URL.createObjectURL(new Blob([b], { type: 'video/mp4' }))); }; document.body.append(s); }
})();
