import * as THREE from 'three';

/** A tiling block of smooth noise. The mist is cut from this, so it has soft edges and real shape instead of speckle. */
export function fogNoise(n = 64) {
  const out = new Float32Array(n * n * n), fade = (t) => t * t * t * (t * (t * 6 - 15) + 10); let s = 1234567;
  const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  for (const [P, amp] of [[4, 1], [8, 0.5], [16, 0.25], [32, 0.12]]) {
    const G = new Float32Array(P * P * P * 3); for (let i = 0; i < G.length; i += 3) { const z = rnd() * 2 - 1, a = rnd() * 6.2832, r = Math.sqrt(1 - z * z); G[i] = r * Math.cos(a); G[i + 1] = r * Math.sin(a); G[i + 2] = z; }
    const at = [...Array(n)].map((_, i) => { const u = i * P / n, k = Math.floor(u), f = u - k; return [k, (k + 1) % P, f, fade(f)]; });
    const dot = (x, y, z, dx, dy, dz) => { const i = ((z * P + y) * P + x) * 3; return G[i] * dx + G[i + 1] * dy + G[i + 2] * dz; };
    for (let z = 0, o = 0; z < n; z++) { const [z0, z1, fz, wz] = at[z]; for (let y = 0; y < n; y++) { const [y0, y1, fy, wy] = at[y]; for (let x = 0; x < n; x++, o++) { const [x0, x1, fx, wx] = at[x];
      const a = dot(x0, y0, z0, fx, fy, fz), b = dot(x1, y0, z0, fx - 1, fy, fz), c = dot(x0, y1, z0, fx, fy - 1, fz), d = dot(x1, y1, z0, fx - 1, fy - 1, fz);
      const e = dot(x0, y0, z1, fx, fy, fz - 1), f = dot(x1, y0, z1, fx - 1, fy, fz - 1), g = dot(x0, y1, z1, fx, fy - 1, fz - 1), h = dot(x1, y1, z1, fx - 1, fy - 1, fz - 1);
      const p = a + (b - a) * wx, q = c + (d - c) * wx, r = e + (f - e) * wx, t = g + (h - g) * wx, u = p + (q - p) * wy, v = r + (t - r) * wy; out[o] += amp * (u + (v - u) * wz); } } }
  }
  const px = new Uint8Array(out.length); for (let i = 0; i < px.length; i++) px[i] = Math.max(0, Math.min(255, 127.5 + out[i] * 165));
  const t = new THREE.Data3DTexture(px, n, n, n); t.format = THREE.RedFormat; t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping; t.unpackAlignment = 1; t.needsUpdate = true; return t;
}

/** Nothing that drops off old boards is round. Each speck is a torn flake or a sliver, bent, ragged at the edge, and turning over as it falls. */
const TURN = /* glsl */`varying vec4 vK; varying float vW;
  float fleck(float a, float b, float t){ float sd=fract(a*31.7+b*.37), w=mix(.5,2.6,fract(sd*17.))*(fract(sd*5.)>.5?1.:-1.); bool sliver=sd<.22;
    float thin=sliver?mix(.13,.24,fract(sd*23.)):mix(.42,.92,fract(sd*9.))*(.32+.68*abs(cos(t*w+b*3.))); vK=vec4(b+t*w*.45,thin,sd*40.,(fract(sd*41.)-.5)*(sliver?.9:.5)); return sliver?2.1:1.25; }`;
const TORN = /* glsl */`varying vec4 vK; varying float vW;
  float torn(){ vec2 q=(gl_PointCoord-.5)*2.2; float c=cos(vK.x), s=sin(vK.x); q=mat2(c,-s,s,c)*q; q.y+=vK.w*(q.x*q.x-.3); q.y/=vK.y; float a=atan(q.y,q.x), e=.70+.15*sin(a*2.+vK.z)+.13*sin(a*3.-vK.z*1.7)+.09*sin(a*5.+vK.z*2.3)+.05*sin(a*9.+vK.z*3.1);
    float r=length(q)/e, f=clamp(vW+.22,.3,1.); return smoothstep(1.+f*.5,1.-f,r)*(.72+.28*sin(q.x*5.+vK.z)*sin(q.y*4.-vK.z)); }`;

/** Spores and fine droplets hanging in the air. They only show where the torch crosses them. */
export function makeMotes(sun, count = 420) {
  const B = 5, pos = new Float32Array(count * 3), k = new Float32Array(count * 2);
  for (let i = 0; i < count; i++) { for (let j = 0; j < 3; j++) pos[i * 3 + j] = Math.random() * B; k[i * 2] = Math.random(); k[i * 2 + 1] = Math.random() * 6.28; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('k', new THREE.BufferAttribute(k, 2));
  const U = { time: { value: 0 }, eye: { value: new THREE.Vector3() }, lp: { value: new THREE.Vector3() }, ld: { value: new THREE.Vector3() }, lc: { value: new THREE.Color() }, li: { value: 0 }, px: { value: 600 }, sunTop: sun.top, sunHit: sun.hit };
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: U,
    vertexShader: TURN + /* glsl */`attribute vec2 k; uniform float time, li, px; uniform vec3 eye, lp, ld, sunTop, sunHit; varying float vA, vS;
      void main(){ vec3 b=position+vec3(sin(time*.13+k.y)*.22+time*.018, sin(time*.21+k.y*2.)*.10-time*.012*(.4+k.x), cos(time*.11+k.y*1.7)*.22+time*.022);
        vec3 p=eye+mod(b-eye,${B}.)-${B / 2}; vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; float z=max(-v.z,.05), r=mix(.0011,.0034,k.x*k.x);
        float s=r*px/z, soft=1.+.35/z, big=fleck(k.x,k.y,time*.6); gl_PointSize=clamp(s*soft*big*1.3,2.,14.); vW=2.4/gl_PointSize; float e=min(1.,s*s*big*big/(gl_PointSize*gl_PointSize)*3.4);
        vec3 l=p-lp; float d2=dot(l,l), c=dot(l/sqrt(d2),ld); float edge=1.-smoothstep(1.7,2.45,distance(p,eye));
        vA=e*edge*smoothstep(.25,.6,z)*smoothstep(.80,.97,c)*li/(d2+.5)*.05*(.6+.4*sin(time*.7+k.y*3.));
        vec3 ab=sunHit-sunTop; float t=dot(p-sunTop,ab)/dot(ab,ab), sd=length(p-sunTop-ab*t); vS=t>0.&&t<1.05?e*edge*exp(-sd*sd/.06)*.9:0.; }`,
    fragmentShader: TORN + /* glsl */`uniform vec3 lc; varying float vA, vS; void main(){ gl_FragColor=vec4((lc*vA+vec3(.8,.92,1.)*vS)*torn(),1.); }` });
  const o = new THREE.Points(g, m); o.frustumCulled = false; o.U = U; return o;
}

/** What the hole overhead is still letting go of: dust sifting down round you, and now and then a grain of grit. Thick at first, then only a few. */
export function makeSift(start, hit, count = 2400) {
  const pos = new Float32Array(count * 3), k = new Float32Array(count * 4), H = 3.6;
  for (let i = 0; i < count; i++) { const by = Math.random() < 0.6, a = Math.random() * 6.28, r = Math.sqrt(Math.random()) * (by ? 1.7 : 1.25), t = by ? 0 : 0.35 + 0.65 * Math.random(); pos.set([start.x + (hit.x - start.x) * t + Math.cos(a) * r, Math.random() * H, start.z + (hit.z - start.z) * t + Math.sin(a) * r], i * 3); k.set([Math.random(), Math.random() * 6.28, Math.random() < 0.14 ? 1 : 0, Math.random()], i * 4); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('k', new THREE.BufferAttribute(k, 4));
  const U = { age: { value: 0 }, floorY: { value: start.y }, lp: { value: new THREE.Vector3() }, ld: { value: new THREE.Vector3() }, lc: { value: new THREE.Color() }, li: { value: 0 }, px: { value: 600 }, hit: { value: hit.clone() } };
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: U,
    vertexShader: TURN + /* glsl */`attribute vec4 k; uniform float age, floorY, li, px; uniform vec3 lp, ld, hit; varying float vA, vS;
      void main(){ float sp=mix(mix(.09,.30,k.w*k.w),mix(.9,1.9,k.w),k.z), run=position.y+age*sp, turn=floor(run/${H}); vec3 p=position; p.y=floorY+${H}-mod(run,${H});
        p.xz+=vec2(sin(turn*12.9+k.y),cos(turn*7.7+k.y))*.35+vec2(sin(age*.7+k.y),cos(age*.55+k.y*2.))*.09*(1.-k.z)+vec2(sin(age*2.1+k.y*3.),cos(age*1.7+k.y))*.018*(1.-k.z);
        vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; float z=max(-v.z,.05), r=mix(.0016,.0062,pow(fract(k.x*7.3),2.2)), s=r*px/z, soft=1.+.12/z, big=fleck(k.x,k.y,age*(1.+k.z)); gl_PointSize=clamp(s*soft*big*1.9,2.6,34.); vW=2.4/gl_PointSize; float e=min(1.,s*s*big*big/(gl_PointSize*gl_PointSize)*6.);
        float alive=1.-smoothstep(-.06,.04,k.x-(.07+.93*exp(-max(0.,age-6.)/34.))); vec3 l=p-lp; float d2=dot(l,l), c=dot(l/sqrt(d2),ld);
        float lit=smoothstep(.80,.97,c)+.22*smoothstep(.2,.9,c); vA=alive*e*smoothstep(.22,.5,z)*lit*li/(d2+.9)*.42*(.65+.35*sin(age*1.3+k.y*3.));
        vS=alive*e*smoothstep(.22,.5,z)*.16*exp(-dot(p.xz-hit.xz,p.xz-hit.xz)/3.5); }`,
    fragmentShader: TORN + /* glsl */`uniform vec3 lc; varying float vA, vS; void main(){ gl_FragColor=vec4((lc*vA+vec3(.75,.86,1.)*vS)*torn()*.5,1.); }` });
  const o = new THREE.Points(g, m); o.frustumCulled = false; o.U = U; return o;
}

/** Your own breath, just above freezing down here. A few soft puffs to each breath out: they leave with the air, slow at once, spread, rise a little and are gone. Lit by the torch and nothing else. */
export function makeBreath(count = 60) {
  const g = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(2, 2); g.index = q.index; g.setAttribute('position', q.attributes.position); g.instanceCount = count;
  const P = new THREE.InstancedBufferAttribute(new Float32Array(count * 4), 4).setUsage(THREE.DynamicDrawUsage), K = new THREE.InstancedBufferAttribute(new Float32Array(count * 2), 2).setUsage(THREE.DynamicDrawUsage); g.setAttribute('at', P); g.setAttribute('k', K); // where and how big; how much is left and which one it is
  const U = { lp: { value: new THREE.Vector3() }, ld: { value: new THREE.Vector3() }, lc: { value: new THREE.Color() }, li: { value: 0 }, day: { value: 0 } };
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: U,
    vertexShader: /* glsl */`attribute vec4 at; attribute vec2 k; uniform vec3 lp, ld; uniform float li, day; varying vec2 vQ; varying float vA, vS;
      void main(){ vec4 v=viewMatrix*vec4(at.xyz,1.); float z=-v.z; float c=cos(k.y*6.283), s=sin(k.y*6.283); v.xy+=mat2(c,s,-s,c)*position.xy*at.w; gl_Position=k.x>0.?projectionMatrix*v:vec4(2.,2.,2.,1.); vQ=position.xy; vS=k.y*37.+k.x*.5;
        vec3 l=at.xyz-lp; float d2=dot(l,l), cc=dot(l/sqrt(d2+1e-4),ld); vA=k.x*smoothstep(.16,.55,z)*((smoothstep(.62,.95,cc)+.10)*li/(d2+.55)*.0033+day*.032); }`,
    fragmentShader: /* glsl */`uniform vec3 lc; varying vec2 vQ; varying float vA, vS;
      float h(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); } float n(vec2 x){ vec2 i=floor(x), f=fract(x); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      void main(){ vec2 w=vQ*1.5+vS*7.; w+=1.1*vec2(n(w*1.1),n(w*1.1+9.)); float r=dot(vQ,vQ), a=max(0.,1.-r); a*=a*smoothstep(.22,.85,n(w*1.6)*.65+n(w*3.7)*.35); gl_FragColor=vec4(mix(lc,vec3(dot(lc,vec3(.333))),.45)*vA*a,1.); }` });
  const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.castShadow = o.receiveShadow = false; o.renderOrder = 5; o.U = U;
  const puffs = Array.from({ length: count }, () => ({ p: new THREE.Vector3(), v: new THREE.Vector3(), age: 9, life: 1, size: 0, g: 0, id: 0 })), was = new THREE.Vector3(), go = new THREE.Vector3(), side = new THREE.Vector3(); let next = 0, owed = 0, first = true;
  /** out: how hard you are breathing out right now, 0 for not at all. */
  o.step = (dt, camera, fwd, out) => {
    if (first) { was.copy(camera.position); first = false; } go.copy(camera.position).sub(was).divideScalar(Math.max(dt, 1e-3)); if (go.lengthSq() > 25) go.set(0, 0, 0); was.copy(camera.position);
    owed = out > 0 ? owed + dt * 17 : 0;
    while (owed >= 1) { owed--; const b = puffs[next]; next = (next + 1) % count; const r = () => Math.random() - 0.5; side.set(r(), r(), r());
      b.p.copy(camera.position).addScaledVector(fwd, 0.13).addScaledVector(side, 0.03); b.p.y -= 0.115; b.v.copy(fwd).multiplyScalar(0.55 + 0.75 * out).addScaledVector(side, 0.22).addScaledVector(go, 0.75); b.v.y -= 0.10; b.age = 0; b.life = 1.3 + 0.9 * out + Math.random() * 0.7; b.size = 0.05; b.g = out * (0.75 + Math.random() * 0.5); b.id = Math.random(); }
    let any = false; puffs.forEach((b, i) => { b.age += dt; const t = b.age / b.life; if (t >= 1) { K.setX(i, 0); return; } any = true; const k = Math.exp(-2.3 * dt); b.v.multiplyScalar(k); b.v.y += 0.10 * dt; b.p.addScaledVector(b.v, dt); b.size += dt * (0.05 + 0.24 * Math.exp(-1.6 * b.age)); P.setXYZW(i, b.p.x, b.p.y, b.p.z, b.size); K.setXY(i, b.g * Math.min(1, t * 4.5) * (1 - t) ** 1.6, b.id); });
    P.needsUpdate = K.needsUpdate = true; o.visible = any;
  };
  return o;
}
