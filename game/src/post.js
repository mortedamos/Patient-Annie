import * as THREE from 'three';
import { fogNoise } from './air.js';
import { sun } from './world.js';

const quad = /* glsl */`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`;

/** Scene -> mist (ray-marched through the flashlight's shadow map) -> camcorder picture. */
export class Camcorder {
  constructor(renderer, scene, camera, lamp) {
    Object.assign(this, { renderer, scene, camera, lamp });
    this.ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.tri = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.tri.frustumCulled = false;
    this.mist = new THREE.ShaderMaterial({
      depthTest: false, depthWrite: false, vertexShader: quad,
      uniforms: { tNoise: { value: fogNoise() }, tDepth: { value: null }, tShadow: { value: null }, invVP: { value: new THREE.Matrix4() }, shadowM: { value: null }, cam: { value: new THREE.Vector3() }, lp: { value: new THREE.Vector3() }, ld: { value: new THREE.Vector3() }, lc: { value: new THREE.Color() }, li: { value: 0 }, time: { value: 0 }, steps: { value: 28 }, density: { value: 0.040 }, sunTop: sun.top, sunHit: sun.hit, sunShade: sun.shade, dust: { value: 1 } },
      fragmentShader: /* glsl */`
        precision highp sampler2DShadow; precision highp sampler3D; uniform sampler3D tNoise;
        uniform sampler2D tDepth; uniform sampler2DShadow tShadow; uniform mat4 invVP, shadowM; uniform vec3 cam, lp, ld, lc; uniform vec3 sunTop, sunHit; uniform float li, time, density, dust, sunShade; uniform int steps; varying vec2 vUv;
        float w3(vec3 p){ return texture(tNoise,p).r; }
        float bayer(vec2 p){ ivec2 i=ivec2(mod(p,4.)); int a=i.x^i.y; return (float(((a&1)<<3)|((i.y&1)<<2)|((a&2))|((i.y&2)>>1))+.5)/16.; }
        void main(){
          float z=texture2D(tDepth,vUv).r; vec4 q=invVP*vec4(vUv*2.-1.,z*2.-1.,1.); vec3 e=q.xyz/q.w-cam; float L=min(length(e),16.); vec3 d=normalize(e);
          float j=bayer(gl_FragCoord.xy); // a fixed 4x4 pattern that the blur pass cancels exactly, so nothing flickers
          vec3 sum=vec3(0.); float T=1., prev=0.;
          for(int i=0;i<steps;i++){
            float s=(float(i)+j)/float(steps); float t=L*s*s; float dt=max(t-prev,0.); prev=t; vec3 p=cam+d*t;
            float pool=max(smoothstep(-9.,-12.,p.z)*smoothstep(-19.,-16.,p.z),smoothstep(-29.5,-32.,p.z)*smoothstep(-43.,-39.,p.z));
            vec3 q=p*vec3(.13,.21,.13)+vec3(time*.006,-time*.004,time*.011); float b=w3(q*.6+vec3(0.,time*.003,0.)); // slow banks, folded by a second sample into wisps
            float w=w3(q+vec3(b*.35,-b*.22,b*.28)+vec3(-time*.004,time*.005,0.))*.62+b*.38;
            float den=density*(.16+3.4*smoothstep(.44,.72,w))*(1.+(.7+pool*1.1)*exp(-max(p.y+.2,0.)*1.5)); // heavier near the ground, thicker over water
            float du=dust*smoothstep(-9.,-1.5,p.z)*(.55+.9*b); den+=density*du*2.2; vec3 tint=mix(vec3(.93,1.,.95),vec3(1.,.93,.82),clamp(du*1.5,0.,1.)); // what the fall left hanging
            vec3 l=p-lp; float d2=dot(l,l); float c=dot(l/sqrt(d2),ld);
            float cone=smoothstep(.80,.985,c)+.10*smoothstep(.68,.82,c);
            vec4 sc=shadowM*vec4(p,1.); sc.xyz/=sc.w; float sh=1.;
            if(sc.x>0.&&sc.x<1.&&sc.y>0.&&sc.y<1.&&sc.w>0.) sh=texture(tShadow,vec3(sc.xy,sc.z-.0006));
            sum+=T*den*dt*lc*tint*li*cone*sh/(d2+.8)*.045; 
            if(p.z>.5){ vec3 ab=sunHit-sunTop; float st=dot(p-sunTop,ab)/dot(ab,ab), sd=length(p-sunTop-ab*st), r=mix(.10,.21,clamp(st,0.,1.)); float beam=st<1.05?exp(-sd*sd/(r*r))*(.55+.9*w):0.; float hz=clamp((p.y-1.)/12.,0.,1.); sum+=T*(density*1.2+den*.5)*dt*(1.-sunShade)*vec3(.80,.92,1.)*(beam*5.2*smoothstep(.2,1.5,length(p-cam))+hz*hz*hz*.8); }
            T*=exp(-den*dt*.8);
          }
          gl_FragColor=vec4(sum,T);
        }`,
    });
    this.soft = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, vertexShader: quad, uniforms: { t: { value: null }, px: { value: new THREE.Vector2() } },
      fragmentShader: /* glsl */`uniform sampler2D t; uniform vec2 px; varying vec2 vUv; void main(){ vec2 a=px*-1.5, b=px*.5; gl_FragColor=(texture2D(t,vUv+a)+texture2D(t,vUv+b)+texture2D(t,vUv+vec2(a.x,b.y))+texture2D(t,vUv+vec2(b.x,a.y)))*.25; }` });
    this.final = new THREE.ShaderMaterial({
      depthTest: false, depthWrite: false, vertexShader: quad,
      uniforms: { tScene: { value: null }, tMist: { value: null }, texel: { value: new THREE.Vector2() }, mpx: { value: new THREE.Vector2() }, time: { value: 0 }, exposure: { value: 1 }, glitch: { value: 0 }, aspect: { value: 1.7 }, flare: { value: 0 } },
      fragmentShader: /* glsl */`
        uniform sampler2D tScene, tMist; uniform vec2 texel, mpx; uniform float time, exposure, glitch, aspect, flare; varying vec2 vUv;
        float h(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
        vec3 S(vec2 u){ vec4 m=texture2D(tMist,u+mpx*.5); return texture2D(tScene,u).rgb*m.a+m.rgb; }
        vec3 aces(vec3 x){ return clamp(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0.,1.); }
        void main(){
          vec2 c=vUv-.5; float r2=dot(c*vec2(aspect,1.),c*vec2(aspect,1.));
          vec2 u=.5+c*(.90+.135*r2);
          float line=floor(vUv.y*480.); float tear=glitch*step(.86,h(vec2(floor(line/9.),floor(time*18.))));
          u.x+=tear*(h(vec2(line,time))-.5)*.05+(h(vec2(line,floor(time*30.)))-.5)*.0007;
          vec2 ca=c*r2*.010;
          vec3 col=vec3(S(u+ca).r,S(u).g,S(u-ca).b);
          vec3 blur=(S(u+texel*vec2(1.6,0.))+S(u-texel*vec2(1.6,0.)))*.5;
          col=max(col+(col-blur)*.35*step(flare,0.),0.);
          if(flare>0.){ // somebody against the sky: the lens lets it spill round him
            vec3 sp=vec3(0.); float w=0., a0=h(gl_FragCoord.xy)*6.283; for(int i=0;i<28;i++){ float k=(float(i)+.5)/28., a=a0+float(i)*2.39996, g=exp(-2.6*k); vec3 q=S(u+vec2(cos(a)/aspect,sin(a))*sqrt(k)*flare); sp+=min(max(q-1.6,0.),4.)*g; w+=g; } col+=sp/w*.19; }
          col*=exposure*(1.-.62*smoothstep(.12,1.05,r2));
          col=aces(col*1.25); col=mix(col,col*col*(3.-2.*col),.35);
          col=pow(col,vec3(1./2.2));
          float l=dot(col,vec3(.3,.59,.11)); col=mix(vec3(l),col,.84);
          col=mix(col,col*vec3(.96,1.01,.98),.7); col=col*.965+vec3(.012,.014,.013);
          float f=floor(time*30.); vec2 gp=floor(vUv*vec2(aspect*540.,540.));
          float g=h(gp+f*17.13)-.5; float g2=h(floor(gp*.5)+f*9.7)-.5;
          float amt=mix(.016,.024,smoothstep(.0,.25,l)); // a clean sensor: grain sits on lit surfaces, not in the black
          col+=g*amt+g2*amt*.8+vec3(h(gp+f)-.5,0.,h(gp-f)-.5)*amt*.5;
          col*=.988+.012*sin(vUv.y*480.*6.28318);
          gl_FragColor=vec4(col,1.);
        }`,
    });
  }
  resize(w, h, samples) {
    this.rt?.depthTexture.dispose(); this.rt?.dispose(); this.mrt?.dispose(); this.mrt2?.dispose();
    this.rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples, depthTexture: new THREE.DepthTexture(w, h, THREE.UnsignedIntType) });
    const mw = Math.ceil(w / 2), mh = Math.ceil(h / 2);
    this.mrt = new THREE.WebGLRenderTarget(mw, mh, { type: THREE.HalfFloatType, depthBuffer: false });
    this.mrt2 = this.mrt.clone(); this.soft.uniforms.px.value.set(1 / mw, 1 / mh);
    this.final.uniforms.texel.value.set(1 / w, 1 / h); this.final.uniforms.mpx.value.set(1 / mw, 1 / mh); this.final.uniforms.aspect.value = w / h;
  }
  pass(mat, target) { this.tri.material = mat; this.renderer.setRenderTarget(target); this.renderer.render(this.tri, this.ortho); }
  render(time, exposure, glitch) {
    const { renderer: R, camera: C, lamp } = this, m = this.mist.uniforms, f = this.final.uniforms;
    R.setRenderTarget(this.rt); R.render(this.scene, C);
    m.tDepth.value = this.rt.depthTexture; m.tShadow.value = lamp.shadow.map?.depthTexture ?? null; m.shadowM.value = lamp.shadow.matrix;
    m.invVP.value.multiplyMatrices(C.matrixWorld, C.projectionMatrixInverse); m.cam.value.setFromMatrixPosition(C.matrixWorld);
    m.lp.value.copy(lamp.position); m.ld.value.copy(lamp.target.position).sub(lamp.position).normalize(); m.lc.value.copy(lamp.color); m.li.value = lamp.intensity; m.time.value = time;
    this.pass(this.mist, this.mrt); this.soft.uniforms.t.value = this.mrt.texture; this.pass(this.soft, this.mrt2);
    f.tScene.value = this.rt.texture; f.tMist.value = this.mrt2.texture; f.time.value = time % 600; f.exposure.value = exposure; f.glitch.value = glitch; f.flare.value = sun.flare.value * C.projectionMatrix.elements[5] * 0.5;
    this.pass(this.final, null);
  }
}
