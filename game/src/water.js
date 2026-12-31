import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';

const RINGS = 14, REACH = 12;
export function makeWater(box, size) {
  const w = box.max.x - box.min.x, h = box.max.z - box.min.z;
  const shader = {
    name: 'MineWater',
    uniforms: {
      color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, time: { value: 0 },
      rings: { value: Array.from({ length: RINGS }, () => new THREE.Vector4(0, 0, -99, 0)) },
      lp: { value: new THREE.Vector3() }, ld: { value: new THREE.Vector3(0, 0, -1) }, li: { value: 0 }, lc: { value: new THREE.Color() },
    },
    vertexShader: /* glsl */`
      uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vW;
      void main(){ vUv = textureMatrix*vec4(position,1.); vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,
    fragmentShader: /* glsl */`
      uniform vec3 color, lp, ld, lc; uniform float time, li; uniform sampler2D tDiffuse; uniform vec4 rings[${RINGS}];
      varying vec4 vUv; varying vec3 vW;
      float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
      vec3 nd(vec2 p){ vec2 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.);
        float a=h21(i),b=h21(i+vec2(1,0)),c=h21(i+vec2(0,1)),d=h21(i+1.); float k=a-b-c+d;
        return vec3(a+(b-a)*u.x+(c-a)*u.y+k*u.x*u.y, du*(vec2(b-a,c-a)+k*u.yx)); }
      void main(){
        vec2 p=vW.xz, g=vec2(0.);
        g+=nd(p*2.1+vec2(time*.10,time*.07)).yz*.016;
        g+=nd(p*5.7-vec2(time*.16,-time*.11)).yz*.006;
        for(int i=0;i<${RINGS};i++){ float t=time-rings[i].z; if(t<0.||t>5.) continue;
          vec2 d=p-rings[i].xy; float r=length(d)+1e-4, front=t*.42, x=r-front;
          float env=exp(-x*x*70.)*exp(-t*.95)*rings[i].w/(1.+r*1.6);
          g+=d/r*cos(x*62.)*env; }
        vec3 n=normalize(vec3(-g.x,1.,-g.y)), v=normalize(cameraPosition-vW);
        vec2 uv=vUv.xy/vUv.w+n.xz*.45;
        vec3 refl=texture2D(tDiffuse,clamp(uv,.002,.998)).rgb;
        float fr=.10+.90*pow(1.-max(dot(n,v),0.),2.6);
        vec3 L=lp-vW; float d2=dot(L,L); L/=sqrt(d2);
        float cone=smoothstep(.80,.97,dot(-L,ld));
        float nh=max(dot(n,normalize(L+v)),0.);
        vec3 spec=lc*li*cone/(d2+.3)*(pow(nh,900.)*5.+pow(nh,90.)*.12);
        vec3 murk=color*lc*li*cone/(d2+.4)*.35*max(dot(n,L),0.);
        float a=mix(.86,1.,fr);
        gl_FragColor=vec4((refl*fr*1.9+murk*(1.-fr)+spec)/a, a);
      }`,
  };
  const water = new Reflector(new THREE.PlaneGeometry(w, h), { shader, color: 0x0d1412, textureWidth: size, textureHeight: Math.round(size * 9 / 16), clipBias: 0.002, multisample: 0 });
  water.material.transparent = true;
  water.rotation.x = -Math.PI / 2;
  water.position.set((box.min.x + box.max.x) / 2, box.max.y, (box.min.z + box.max.z) / 2);
  // Reflector clones the uniforms, so keep our own handles
  const U = water.material.uniforms; let next = 0;
  // drawing the cave twice is dear, so not for water too far off for the light to reach. Every frame when near: skipping frames makes them uneven
  const reflect = water.onBeforeRender, eye = new THREE.Vector3(); water.onBeforeRender = (...a) => { if (box.distanceToPoint(eye.setFromMatrixPosition(a[2].matrixWorld)) < REACH) reflect.apply(water, a); };
  water.ring = (x, z, amp, now) => { U.rings.value[next].set(x, z, now, amp); next = (next + 1) % RINGS; };
  water.contains = (x, z) => x > box.min.x && x < box.max.x && z > box.min.z && z < box.max.z;
  water.level = box.max.y; water.box = box; water.U = U;
  return water;
}
