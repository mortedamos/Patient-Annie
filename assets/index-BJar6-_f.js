(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var gi=`attached`,yu=1e3,bu=1001,id=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,k=1029,A=1030,j=1031,ee=1033,M=33776,N=33777,te=33778,P=33779,F=35840,I=35841,ne=35842,L=35843,re=36196,ie=37492,ae=37496,oe=37488,se=37489,ce=37490,le=37491,ue=37808,de=37809,fe=37810,pe=37811,me=37812,he=37813,ge=37814,_e=37815,ve=37816,ye=37817,be=37818,xe=37819,Se=37820,Ce=37821,we=36492,Te=36494,Ee=36495,et=36283,tt=36284,nt=36285,rt=36286,it=2300,at=2301,ot=2302,R=2303,st=2400,ct=2401,lt=2402,z=2500,ut=3200,dt=`srgb`,B=`srgb-linear`,ft=`linear`,pt=`srgb`,mt=7680,ht=35044,gt=35048,_t=2e3;function vt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var yt={};function bt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function xt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=xt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=xt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function St(...e){let t=e.join(` `);t in yt||(yt[t]=!0,V(...e))}var Ct={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},wt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Tt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Et=1234567,en=Math.PI/180,tn=180/Math.PI;function nn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Tt[e&255]+Tt[e>>8&255]+Tt[e>>16&255]+Tt[e>>24&255]+`-`+Tt[t&255]+Tt[t>>8&255]+`-`+Tt[t>>16&15|64]+Tt[t>>24&255]+`-`+Tt[n&63|128]+Tt[n>>8&255]+`-`+Tt[n>>16&255]+Tt[n>>24&255]+Tt[r&255]+Tt[r>>8&255]+Tt[r>>16&255]+Tt[r>>24&255]).toLowerCase()}function U(e,t,n){return Math.max(t,Math.min(n,e))}function rn(e,t){return(e%t+t)%t}function an(e,t,n){return(1-n)*e+n*t}function on(e){return 2**Math.floor(Math.log2(e))}function sn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function cn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=sn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ln(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=sn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var un={DEG2RAD:en,RAD2DEG:tn,generateUUID:nn,clamp:U,euclideanModulo:rn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:an,damp:function(e,t,n,r){return an(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(rn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(Et=e);let t=Et+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*en},radToDeg:function(e){return e*tn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:on,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:V(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:ln,denormalize:cn},W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(U(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fn.copy(this).projectOnVector(e),this.sub(fn)}reflect(e){return this.sub(fn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fn=new G,pn=new dn,K=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return St(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(mn.makeScale(e,t)),this}rotate(e){return St(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(mn.makeRotation(-e)),this}translate(e,t){return St(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(mn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mn=new K,hn=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gn=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),_n=function(){let e={enabled:!0,workingColorSpace:B,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=vn(e.r),e.g=vn(e.g),e.b=vn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=yn(e.r),e.g=yn(e.g),e.b=yn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ft:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[B]:{primaries:t,whitePoint:r,transfer:ft,toXYZ:hn,fromXYZ:gn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:dt},outputColorSpaceConfig:{drawingBufferColorSpace:dt}},[dt]:{primaries:t,whitePoint:r,transfer:pt,toXYZ:hn,fromXYZ:gn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:dt}}}),e}();function vn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function yn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var bn,xn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bn===void 0&&(bn=vt(`canvas`)),bn.width=e.width,bn.height=e.height;let t=bn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=bn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=vt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=vn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(vn(t[e]/255)*255):t[e]=vn(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Sn=0,Cn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sn++}),this.uuid=nn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(wn(r[t].image)):e.push(wn(r[t]))}else e=wn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function wn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?xn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var Tn=0,En=new G,er=class e extends wt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=bu,i=bu,a=s,o=l,c=T,d=u,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tn++}),this.uuid=nn(),this.name=``,this.source=new Cn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(En).x}get height(){return this.source.getSize(En).y}get depth(){return this.source.getSize(En).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yu:e.x-=Math.floor(e.x);break;case bu:e.x=e.x<0?0:1;break;case id:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case yu:e.y-=Math.floor(e.y);break;case bu:e.y=e.y<0?0:1;break;case id:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};er.DEFAULT_IMAGE=null,er.DEFAULT_MAPPING=300,er.DEFAULT_ANISOTROPY=1;var tr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=U(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this.w=U(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this.w=U(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nr=class extends wt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tr(0,0,e,t),this.scissorTest=!1,this.viewport=new tr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new er({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Cn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},rr=class extends nr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ir=class extends er{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=bu,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ar=class extends er{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=i,this.minFilter=i,this.wrapR=bu,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},q=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/or.setFromMatrixColumn(e,0).length(),i=1/or.setFromMatrixColumn(e,1).length(),a=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cr,e,lr)}lookAt(e,t,n){let r=this.elements;return fr.subVectors(e,t),fr.lengthSq()===0&&(fr.z=1),fr.normalize(),ur.crossVectors(n,fr),ur.lengthSq()===0&&(Math.abs(n.z)===1?fr.x+=1e-4:fr.z+=1e-4,fr.normalize(),ur.crossVectors(n,fr)),ur.normalize(),dr.crossVectors(fr,ur),r[0]=ur.x,r[4]=dr.x,r[8]=fr.x,r[1]=ur.y,r[5]=dr.y,r[9]=fr.y,r[2]=ur.z,r[6]=dr.z,r[10]=fr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],te=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*ee+c*P,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*ee+f*P,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*ee+g*P,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*ee+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=or.set(r[0],r[1],r[2]).length(),o=or.set(r[4],r[5],r[6]).length(),s=or.set(r[8],r[9],r[10]).length();i<0&&(a=-a),sr.copy(this);let c=1/a,l=1/o,u=1/s;return sr.elements[0]*=c,sr.elements[1]*=c,sr.elements[2]*=c,sr.elements[4]*=l,sr.elements[5]*=l,sr.elements[6]*=l,sr.elements[8]*=u,sr.elements[9]*=u,sr.elements[10]*=u,t.setFromRotationMatrix(sr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=_t,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=_t,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},or=new G,sr=new q,cr=new G(0,0,0),lr=new G(1,1,1),ur=new G,dr=new G,fr=new G,pr=new q,mr=new dn,hr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(U(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-U(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(U(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-U(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(U(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-U(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mr.setFromEuler(this),this.setFromQuaternion(mr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hr.DEFAULT_ORDER=`XYZ`;var gr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},_r=0,vr=new G,yr=new dn,br=new q,xr=new G,Sr=new G,Cr=new G,wr=new dn,Tr=new G(1,0,0),Er=new G(0,1,0),ei=new G(0,0,1),ti={type:`added`},ni={type:`removed`},ri={type:`childadded`,child:null},ii={type:`childremoved`,child:null},ai=!0,oi=!0,si=class e extends wt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_r++}),this.uuid=nn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new hr,r=new dn,i=new G(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new q},normalMatrix:{value:new K}}),this.matrix=new q,this.matrixWorld=new q,this.matrixAutoUpdate=ai,this.matrixWorldAutoUpdate=oi,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis(Tr,e)}rotateY(e){return this.rotateOnAxis(Er,e)}rotateZ(e){return this.rotateOnAxis(ei,e)}translateOnAxis(e,t){return vr.copy(e).applyQuaternion(this.quaternion),this.position.add(vr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tr,e)}translateY(e){return this.translateOnAxis(Er,e)}translateZ(e){return this.translateOnAxis(ei,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(br.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xr.copy(e):xr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?br.lookAt(Sr,xr,this.up):br.lookAt(xr,Sr,this.up),this.quaternion.setFromRotationMatrix(br),r&&(br.extractRotation(r.matrixWorld),yr.setFromRotationMatrix(br),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?H(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ti),ri.child=e,this.dispatchEvent(ri),ri.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ni),ii.child=e,this.dispatchEvent(ii),ii.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),br.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),br.multiply(e.parent.matrixWorld)),e.applyMatrix4(br),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ti),ri.child=e,this.dispatchEvent(ri),ri.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,e,Cr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,wr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return St(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ai}static set DEFAULT_MATRIX_AUTO_UPDATE(e){St(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ai=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return St(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),oi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){St(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),oi=e}};si.DEFAULT_UP=new G(0,1,0);var ci=class extends si{constructor(){super(),this.isGroup=!0,this.type=`Group`}},li={type:`move`},ui=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(li)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ci;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},di={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},fi={h:0,s:0,l:0},pi={h:0,s:0,l:0};function mi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_n.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=_n.workingColorSpace){return this.r=e,this.g=t,this.b=n,_n.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=_n.workingColorSpace){if(e=rn(e,1),t=U(t,0,1),n=U(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=mi(i,r,e+1/3),this.g=mi(i,r,e),this.b=mi(i,r,e-1/3)}return _n.colorSpaceToWorking(this,r),this}setStyle(e,t=dt){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dt){let n=di[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vn(e.r),this.g=vn(e.g),this.b=vn(e.b),this}copyLinearToSRGB(e){return this.r=yn(e.r),this.g=yn(e.g),this.b=yn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dt){return _n.workingToColorSpace(hi.copy(this),e),Math.round(U(hi.r*255,0,255))*65536+Math.round(U(hi.g*255,0,255))*256+Math.round(U(hi.b*255,0,255))}getHexString(e=dt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_n.workingColorSpace){_n.workingToColorSpace(hi.copy(this),t);let n=hi.r,r=hi.g,i=hi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=_n.workingColorSpace){return _n.workingToColorSpace(hi.copy(this),t),e.r=hi.r,e.g=hi.g,e.b=hi.b,e}getStyle(e=dt){_n.workingToColorSpace(hi.copy(this),e);let t=hi.r,n=hi.g,r=hi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(pi),fi.s===0&&(fi.h=pi.h),pi.s===0&&(pi.h=fi.h);let n=an(fi.h,pi.h,t),r=an(fi.s,pi.s,t),i=an(fi.l,pi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new J;J.NAMES=di;var e=class extends si{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hr,this.environmentIntensity=1,this.environmentRotation=new hr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new G,vi=new G,yi=new G,bi=new G,xi=new G,Si=new G,Ci=new G,wi=new G,Ti=new G,Ei=new G,ea=new tr,ta=new tr,na=new tr,ra=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),_i.subVectors(e,t),r.cross(_i);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){_i.subVectors(r,t),vi.subVectors(n,t),yi.subVectors(e,t);let a=_i.dot(_i),o=_i.dot(vi),s=_i.dot(yi),c=vi.dot(vi),l=vi.dot(yi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,bi)!==null&&bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,bi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,bi.x),s.addScaledVector(a,bi.y),s.addScaledVector(o,bi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ea.setScalar(0),ta.setScalar(0),na.setScalar(0),ea.fromBufferAttribute(e,t),ta.fromBufferAttribute(e,n),na.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ea,i.x),a.addScaledVector(ta,i.y),a.addScaledVector(na,i.z),a}static isFrontFacing(e,t,n,r){return _i.subVectors(n,t),vi.subVectors(e,t),_i.cross(vi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),_i.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;xi.subVectors(r,n),Si.subVectors(i,n),wi.subVectors(e,n);let s=xi.dot(wi),c=Si.dot(wi);if(s<=0&&c<=0)return t.copy(n);Ti.subVectors(e,r);let l=xi.dot(Ti),u=Si.dot(Ti);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(xi,a);Ei.subVectors(e,i);let f=xi.dot(Ei),p=Si.dot(Ei);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Si,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ci.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ci,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(xi,a).addScaledVector(Si,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ia=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=oa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,oa):oa.fromBufferAttribute(r,t),oa.applyMatrix4(e.matrixWorld),this.expandByPoint(oa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),sa.copy(e.boundingBox)),sa.applyMatrix4(e.matrixWorld),this.union(sa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,oa),oa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ma),ha.subVectors(this.max,ma),ca.subVectors(e.a,ma),la.subVectors(e.b,ma),ua.subVectors(e.c,ma),!ya(va,ca,la,ua,ha)))return!1;da.subVectors(la,ca),fa.subVectors(ua,la),pa.subVectors(ca,ua);let t=[0,-da.z,da.y,0,-fa.z,fa.y,0,-pa.z,pa.y,da.z,0,-da.x,fa.z,0,-fa.x,pa.z,0,-pa.x,-da.y,da.x,0,-fa.y,fa.x,0,-pa.y,pa.x,0];return ya(t,ca,la,ua,ha)?(ga.crossVectors(da,fa),t=[ga.x,ga.y,ga.z],ya(t,ca,la,ua,ha)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(aa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),aa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),aa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),aa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),aa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),aa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),aa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),aa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(aa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},aa=[new G,new G,new G,new G,new G,new G,new G,new G],oa=new G,sa=new ia,ca=new G,la=new G,ua=new G,da=new G,fa=new G,pa=new G,ma=new G,ha=new G,ga=new G,_a=new G,va=[1,0,0,0,1,0,0,0,1];function ya(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){_a.fromArray(e,a);let o=i.x*Math.abs(_a.x)+i.y*Math.abs(_a.y)+i.z*Math.abs(_a.z),s=t.dot(_a),c=n.dot(_a),l=r.dot(_a);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ba=new G,xa=new W,Sa=0,Ca=class extends wt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sa++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ht,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:sn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXY(t,xa.x,xa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix4(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyNormalMatrix(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.transformDirection(e),this.setXYZ(t,ba.x,ba.y,ba.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?cn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ln(e,this.array):Math.round(e*t)}},wa=class extends Ca{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ta=class extends Ca{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ea=class extends Ca{constructor(e,t,n){super(new Float32Array(e),t,n)}},eo=new ia,to=new G,no=new G,ro=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?eo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;to.subVectors(e,this.center);let t=to.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(to,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(no.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(to.copy(e.center).add(no)),this.expandByPoint(to.copy(e.center).sub(no)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},io=0,ao=new q,oo=new si,so=new G,co=new ia,lo=new ia,uo=new G,fo=new G,po=new G,mo=class e extends wt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:io++}),this.uuid=nn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Ta:wa)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new K().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ao.makeRotationFromQuaternion(e),this.applyMatrix4(ao),this}rotateX(e){return ao.makeRotationX(e),this.applyMatrix4(ao),this}rotateY(e){return ao.makeRotationY(e),this.applyMatrix4(ao),this}rotateZ(e){return ao.makeRotationZ(e),this.applyMatrix4(ao),this}translate(e,t,n){return ao.makeTranslation(e,t,n),this.applyMatrix4(ao),this}scale(e,t,n){return ao.makeScale(e,t,n),this.applyMatrix4(ao),this}lookAt(e){return oo.lookAt(e),oo.updateMatrix(),this.applyMatrix4(oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(so).negate(),this.translate(so.x,so.y,so.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Ea(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ia);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];co.setFromBufferAttribute(n),this.morphTargetsRelative?(fo.addVectors(this.boundingBox.min,co.min),po.addVectors(this.boundingBox.max,co.max),this.boundingBox.expandByPoint(fo),this.boundingBox.expandByPoint(po)):(this.boundingBox.expandByPoint(co.min),this.boundingBox.expandByPoint(co.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ro);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(co.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lo.setFromBufferAttribute(n),this.morphTargetsRelative?(fo.addVectors(co.min,lo.min),po.addVectors(co.max,lo.max),co.expandByPoint(fo),co.expandByPoint(po)):(co.expandByPoint(lo.min),co.expandByPoint(lo.max))}co.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)uo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(uo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)uo.fromBufferAttribute(a,t),o&&(so.fromBufferAttribute(e,t),uo.add(so)),r=Math.max(r,n.distanceToSquared(uo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ca(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ca(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)uo.fromBufferAttribute(e,t),uo.normalize(),e.setXYZ(t,uo.x,uo.y,uo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ca(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ho=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ht,this.updateRanges=[],this.version=0,this.uuid=nn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=go(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=go(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function go(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=nn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var _o=new G,vo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:sn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.applyMatrix4(e),this.setXYZ(t,_o.x,_o.y,_o.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.applyNormalMatrix(e),this.setXYZ(t,_o.x,_o.y,_o.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.transformDirection(e),this.setXYZ(t,_o.x,_o.y,_o.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){bt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Ca(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){bt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?cn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ln(e,this.data.array):Math.round(e*t)}},yo=new G,bo=new G,xo=new K,So=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=yo.subVectors(n,t).cross(bo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(yo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xo.getNormalMatrix(e),r=this.coplanarPoint(yo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Co=0,wo=class extends wt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Co++}),this.uuid=nn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mt,this.stencilZFail=mt,this.stencilZPass=mt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new So().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},To=class extends wo{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Eo,es=new G,ts=new G,ns=new G,rs=new W,is=new W,as=new q,os=new G,ss=new G,cs=new G,ls=new W,us=new W,ds=new W,fs=class extends si{constructor(e=new To){if(super(),this.isSprite=!0,this.type=`Sprite`,Eo===void 0){Eo=new mo;let e=new ho(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Eo.setIndex([0,1,2,0,2,3]),Eo.setAttribute(`position`,new vo(e,3,0,!1)),Eo.setAttribute(`uv`,new vo(e,2,3,!1))}this.geometry=Eo,this.material=e,this.center=new W(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&H(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ts.setFromMatrixScale(this.matrixWorld),as.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ns.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ts.multiplyScalar(-ns.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;ps(os.set(-.5,-.5,0),ns,a,ts,r,i),ps(ss.set(.5,-.5,0),ns,a,ts,r,i),ps(cs.set(.5,.5,0),ns,a,ts,r,i),ls.set(0,0),us.set(1,0),ds.set(1,1);let o=e.ray.intersectTriangle(os,ss,cs,!1,es);if(o===null&&(ps(ss.set(-.5,.5,0),ns,a,ts,r,i),us.set(0,1),(o=e.ray.intersectTriangle(os,cs,ss,!1,es))===null))return;let s=e.ray.origin.distanceTo(es);s<e.near||s>e.far||t.push({distance:s,point:es.clone(),uv:ra.getInterpolation(es,os,ss,cs,ls,us,ds,new W),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ps(e,t,n,r,i,a){rs.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?is.copy(rs):(is.x=a*rs.x-i*rs.y,is.y=i*rs.x+a*rs.y),e.copy(t),e.x+=is.x,e.y+=is.y,e.applyMatrix4(as)}var ms=new G,hs=new G,gs=new G,_s=new G,vs=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ms)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ms.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ms.copy(this.origin).addScaledVector(this.direction,t),ms.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){hs.copy(e).add(t).multiplyScalar(.5),gs.copy(t).sub(e).normalize(),_s.copy(this.origin).sub(hs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(gs),o=_s.dot(this.direction),s=-_s.dot(gs),c=_s.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(hs).addScaledVector(gs,d),f}intersectSphere(e,t){if(e.radius<0)return null;ms.subVectors(e.center,this.origin);let n=ms.dot(this.direction),r=ms.dot(ms)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ms)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,te=C/w,P=1/w,F=T-N*D,I=E-te*D,ne=O-N*A,L=k-te*A,re=j-N*M,ie=ee-te*M,ae=re*L-ie*ne,oe=F*ie-I*re,se=ne*I-L*F;if(r){if(ae<0||oe<0||se<0)return null}else if((ae<0||oe<0||se<0)&&(ae>0||oe>0||se>0))return null;let ce=ae+oe+se;if(ce===0)return null;let le=P*(ae*D+oe*A+se*M);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ys=class extends wo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bs=new q,xs=new vs,Ss=new ro,Cs=new G,ws=new G,Ts=new G,Es=new G,ec=new G,tc=new G,nc=new G,rc=new W,ic=new W,ac=new W,oc=new tr,sc=new tr,cc=new G,lc=new G,uc=class extends si{constructor(e=new mo,t=new ys){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){sc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(oc.fromBufferAttribute(a[e],t),o?sc.addScaledVector(oc,r):sc.addScaledVector(oc.sub(n),r))}n.add(sc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ss.copy(n.boundingSphere),Ss.applyMatrix4(i),xs.copy(e.ray).recast(e.near),Ss.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Ss,Cs)===null||xs.origin.distanceToSquared(Cs)>(e.far-e.near)**2)||(bs.copy(i).invert(),xs.copy(e.ray).applyMatrix4(bs),(n.boundingBox===null||xs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,xs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=dc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=dc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=dc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=dc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function dc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ws),e.getVertexAttribute(`position`,c,Ts),e.getVertexAttribute(`position`,l,Es);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;lc.copy(s),lc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(lc);return c<n.near||c>n.far?null:{distance:c,point:lc.clone(),object:e}}(e,t,n,r,ws,Ts,Es,cc);if(u){let t=new G;ra.getBarycoord(cc,ws,Ts,Es,t),i&&(e.getVertexAttribute(`uv`,s,rc),e.getVertexAttribute(`uv`,c,ic),e.getVertexAttribute(`uv`,l,ac),u.uv=new W().addScaledVector(rc,t.x).addScaledVector(ic,t.y).addScaledVector(ac,t.z)),a&&(e.getVertexAttribute(`uv1`,s,rc),e.getVertexAttribute(`uv1`,c,ic),e.getVertexAttribute(`uv1`,l,ac),u.uv1=new W().addScaledVector(rc,t.x).addScaledVector(ic,t.y).addScaledVector(ac,t.z)),o&&(e.getVertexAttribute(`normal`,s,ec),e.getVertexAttribute(`normal`,c,tc),e.getVertexAttribute(`normal`,l,nc),u.normal=new G().addScaledVector(ec,t.x).addScaledVector(tc,t.y).addScaledVector(nc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new G,materialIndex:0};ra.getNormal(ws,Ts,Es,n.normal),u.face=n,u.barycoord=t}return u}var fc=new tr,pc=new tr,mc=new tr,hc=new tr,gc=new tr,_c=new G,vc=new ro,yc=new q,bc=new vs,xc=class extends uc{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=gi,this.bindMatrix=new q,this.bindMatrixInverse=new q,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ia),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,_c),this.boundingBox.expandByPoint(_c)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ro),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,_c),this.boundingSphere.expandByPoint(_c)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vc.copy(this.boundingSphere),vc.applyMatrix4(r),e.ray.intersectsSphere(vc)!==!1&&(yc.copy(r).invert(),bc.copy(e.ray).applyMatrix4(yc),this.boundingBox===null||bc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,bc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(gc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,gc),n.x=gc.x,n.y=gc.y,n.z=gc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new tr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():V(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;pc.fromBufferAttribute(r.attributes.skinIndex,e),mc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(fc.copy(t),t.set(0,0,0,0)):(fc.set(t.x,t.y,t.z,1),t.set(0,0,0)),fc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=mc.getComponent(e);if(r!==0){let i=pc.getComponent(e);hc.copy(fc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(hc,r)}}return t.isVector4&&(t.w=fc.w),t.applyMatrix4(this.bindMatrixInverse)}},Sc=class extends si{constructor(){super(),this.isBone=!0,this.type=`Bone`}},Cc=class extends er{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wc=new q,Tc=new q,Ec=class e{constructor(e=[],t=[]){this.uuid=nn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){V(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new q)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new q;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Tc;wc.multiplyMatrices(i,t[r]),wc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Cc(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(V(`Skeleton: No bone found with UUID:`,r),i=new Sc),this.bones.push(i),this.boneInverses.push(new q().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},el=class extends Ca{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},tl=new q,nl=new q,rl=[],il=new ia,al=new q,ol=new uc,sl=new ro,cl=class extends uc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new el(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,al)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ia),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tl),il.copy(e.boundingBox).applyMatrix4(tl),this.boundingBox.union(il)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ro),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tl),sl.copy(e.boundingSphere).applyMatrix4(tl),this.boundingSphere.union(sl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ol.geometry=this.geometry,ol.material=this.material,ol.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sl.copy(this.boundingSphere),sl.applyMatrix4(n),e.ray.intersectsSphere(sl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,tl),nl.multiplyMatrices(n,tl),ol.matrixWorld=nl,ol.raycast(e,rl);for(let e=0,n=rl.length;e<n;e++){let n=rl[e];n.instanceId=i,n.object=this,t.push(n)}rl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new el(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cc(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ll=new ro,ul=new W(.5,.5),dl=new G,fl=class{constructor(e=new So,t=new So,n=new So,r=new So,i=new So,a=new So){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=_t,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ll.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ll.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ll)}intersectsSprite(e){return ll.center.set(0,0,0),ll.radius=.7071067811865476+ul.distanceTo(e.center),ll.applyMatrix4(e.matrixWorld),this.intersectsSphere(ll)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(dl.x=r.normal.x>0?e.max.x:e.min.x,dl.y=r.normal.y>0?e.max.y:e.min.y,dl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(dl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pl=new q,ml=class e{constructor(){this.coordinateSystem=_t,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];pl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new fl),n[e].setFromProjectionMatrix(pl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new fl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},hl=class extends wo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},gl=new G,_l=new G,vl=new q,yl=new vs,bl=new ro,xl=new G,Sl=new G,Cl=class extends si{constructor(e=new mo,t=new hl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)gl.fromBufferAttribute(t,e-1),_l.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=gl.distanceTo(_l);e.setAttribute(`lineDistance`,new Ea(n,1))}else V(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(r),bl.radius+=i,e.ray.intersectsSphere(bl)===!1)return;vl.copy(r).invert(),yl.copy(e.ray).applyMatrix4(vl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=wl(this,e,yl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=wl(this,e,yl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=wl(this,e,yl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=wl(this,e,yl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function wl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(gl.fromBufferAttribute(s,i),_l.fromBufferAttribute(s,a),n.distanceSqToSegment(gl,_l,xl,Sl)>r)return;xl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(xl);if(!(c<t.near||c>t.far))return{distance:c,point:Sl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Tl=new G,El=new G,eu=class extends Cl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Tl.fromBufferAttribute(t,e),El.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Tl.distanceTo(El);e.setAttribute(`lineDistance`,new Ea(n,1))}else V(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},tu=class extends Cl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},nu=class extends wo{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ru=new q,iu=new vs,au=new ro,ou=new G,su=class extends si{constructor(e=new mo,t=new nu){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),au.copy(n.boundingSphere),au.applyMatrix4(r),au.radius+=i,e.ray.intersectsSphere(au)===!1)return;ru.copy(r).invert(),iu.copy(e.ray).applyMatrix4(ru);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ou.fromBufferAttribute(l,n),cu(ou,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ou.fromBufferAttribute(l,a),cu(ou,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function cu(e,t,n,r,i,a,o){let s=iu.distanceSqToPoint(e);if(s<n){let n=new G;iu.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var lu=class extends er{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},uu=class extends er{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},du=class extends er{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fu=class extends du{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pu=class extends er{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mu=class e extends mo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Ea(c,3)),this.setAttribute(`normal`,new Ea(l,3)),this.setAttribute(`uv`,new Ea(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},hu=class e extends mo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new G,l=new W;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Ea(a,3)),this.setAttribute(`normal`,new Ea(o,3)),this.setAttribute(`uv`,new Ea(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gu=class e extends mo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Ea(u,3)),this.setAttribute(`normal`,new Ea(d,3)),this.setAttribute(`uv`,new Ea(f,2));function _(n){let i=p,a=new W,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_u=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){V(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new W:new G);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,r=[],i=[],a=[],o=new G,s=new q;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new G)}i[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(U(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(U(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},vu=class extends _u{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new W){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},t=class extends vu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function n(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var xu=new G,Su=new G,Cu=new n,wu=new n,Tu=new n,Eu=class extends _u{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new G){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(Su.subVectors(n[0],n[1]).add(n[0]),s=Su);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(xu.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=xu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Cu.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),wu.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),Tu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(Cu.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),wu.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),Tu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(Cu.calc(o),wu.calc(o),Tu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ed(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function td(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function nd(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var rd=class extends _u{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(nd(e,n.x,r.x,i.x,a.x),nd(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},r=class extends _u{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(nd(e,n.x,r.x,i.x,a.x),nd(e,n.y,r.y,i.y,a.y),nd(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ad=class extends _u{constructor(e=new W,t=new W){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new W){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},od=class extends _u{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new G){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sd=class extends _u{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2;return t.set(td(e,n.x,r.x,i.x),td(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cd=class extends _u{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2;return t.set(td(e,n.x,r.x,i.x),td(e,n.y,r.y,i.y),td(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ld=class extends _u{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new W){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(ed(a,o.x,s.x,c.x,l.x),ed(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this}},ud=Object.freeze({__proto__:null,ArcCurve:t,CatmullRomCurve3:Eu,CubicBezierCurve:rd,CubicBezierCurve3:r,EllipseCurve:vu,LineCurve:ad,LineCurve3:od,QuadraticBezierCurve:sd,QuadraticBezierCurve3:cd,SplineCurve:ld}),dd=class extends _u{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ud[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ud[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},fd=class extends dd{constructor(e){super(),this.type=`Path`,this.currentPoint=new W,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ad(this.currentPoint.clone(),new W(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new sd(this.currentPoint.clone(),new W(e,t),new W(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new rd(this.currentPoint.clone(),new W(e,t),new W(n,r),new W(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new ld([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new vu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},pd=class extends fd{constructor(e){super(e),this.uuid=nn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new fd().fromJSON(n))}return this}};function md(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=hd(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=hd(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Ed(o))}i.sort(Sd);for(let e=0;e<i.length;e++)n=Cd(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return _d(a,o,n,s,c,l,0),o}function hd(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=df(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=df(i/r|0,e[i],e[i+1],a);return a&&af(a,a.next)&&(ff(a),a=a.next),a}function gd(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(af(n,n.next)||rf(n.prev,n,n.next)===0)){if(ff(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function _d(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=Td(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?yd(e,r,i,a):vd(e))t.push(c.i,e.i,l.i),ff(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=bd(gd(e),t),_d(e,t,n,r,i,a,2)):o===2&&xd(e,t,n,r,i,a):_d(gd(e),t,n,r,i,a,1);break}}}function vd(e){let t=e.prev,n=e.next;if(rf(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&tf(r,o,i,s,a,c,p.x,p.y)&&rf(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function yd(e,t,n,r){let i=e.prev,a=e.next;if(rf(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=Td(f,p,t,n,r),_=Td(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&tf(o,l,s,u,c,d,v.x,v.y)&&rf(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&tf(o,l,s,u,c,d,y.x,y.y)&&rf(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&tf(o,l,s,u,c,d,v.x,v.y)&&rf(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&tf(o,l,s,u,c,d,y.x,y.y)&&rf(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function bd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!af(r,i)&&of(r,n,n.next,i)&&lf(r,i)&&lf(i,r)&&(t.push(r.i,n.i,i.i),ff(n),ff(n.next),n=e=i),n=n.next}while(n!==e);return gd(n)}function xd(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&nf(o,e)){let s=uf(o,e);o=gd(o,o.next),s=gd(s,s.next),_d(o,t,n,r,i,a,0),_d(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Sd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function Cd(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(af(e,n))return n;do{if(af(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&ef(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);lf(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&wd(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=uf(n,e);return gd(r,r.next),gd(n,n.next)}function wd(e,t){return rf(e.prev,e,t.prev)<0&&rf(t.next,e,e.next)<0}function Td(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Ed(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function ef(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function tf(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&ef(e,t,n,r,i,a,o,s)}function nf(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&of(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(lf(e,t)&&lf(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(rf(e.prev,e,t.prev)||rf(e,t.prev,t))||af(e,t)&&rf(e.prev,e,e.next)>0&&rf(t.prev,t,t.next)>0)}function rf(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function af(e,t){return e.x===t.x&&e.y===t.y}function of(e,t,n,r){let i=cf(rf(e,t,n)),a=cf(rf(e,t,r)),o=cf(rf(n,r,e)),s=cf(rf(n,r,t));return!!(i!==a&&o!==s||i===0&&sf(e,n,t)||a===0&&sf(e,r,t)||o===0&&sf(n,e,r)||s===0&&sf(n,t,r))}function sf(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function cf(e){return e>0?1:e<0?-1:0}function lf(e,t){return rf(e.prev,e,e.next)<0?rf(e,t,e.next)>=0&&rf(e,e.prev,t)>=0:rf(e,t,e.prev)<0||rf(e,e.next,t)<0}function uf(e,t){let n=pf(e.i,e.x,e.y),r=pf(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function df(e,t,n,r){let i=pf(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ff(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function pf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var mf=class{static triangulate(e,t,n=2){return md(e,t,n)}},hf=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];gf(e),_f(n,e);let a=e.length;t.forEach(gf);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,_f(n,t[e]);let o=mf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function gf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function _f(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var vf=class e extends mo{constructor(e=new pd([new W(.5,.5),new W(-.5,.5),new W(-.5,-.5),new W(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Ea(r,3)),this.setAttribute(`uv`,new Ea(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?yf:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new G,b=new G,x=new G}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;hf.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];hf.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||H(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new W(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new W(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,N=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),N=N.concat(M)}let te;if(p===0)te=hf.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ne(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);ne(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}te=hf.triangulateShape(e,t)}let P=te.length,F=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],N[e],F):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ne(x.x,x.y,x.z)):ne(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],N[t],F):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ne(x.x,x.y,x.z)):ne(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ne(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?ne(i.x,i.y+g[s-1].y,g[s-1].x+n):ne(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<P;e++){let n=te[e];L(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<P;e++){let n=te[e];L(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<P;e++){let t=te[e];L(t[2],t[1],t[0])}for(let e=0;e<P;e++){let t=te[e];L(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;I(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];I(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function I(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);re(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ne(e,t,n){a.push(e),a.push(t),a.push(n)}function L(e,t,i){ie(e),ie(t),ie(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ae(o[0]),ae(o[1]),ae(o[2])}function re(e,t,i,a){ie(e),ie(t),ie(a),ie(t),ie(i),ie(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ae(s[0]),ae(s[1]),ae(s[3]),ae(s[1]),ae(s[2]),ae(s[3])}function ie(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ae(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ud[i.type]().fromJSON(i)),new e(r,t.options)}},yf={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new W(a,o),new W(s,c),new W(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new W(o,1-c),new W(l,1-d),new W(f,1-m),new W(h,1-_)]:[new W(s,1-c),new W(u,1-d),new W(p,1-m),new W(g,1-_)]}},bf=class e extends mo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Ea(p,3)),this.setAttribute(`normal`,new Ea(m,3)),this.setAttribute(`uv`,new Ea(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},xf=class e extends mo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Ea(p,3)),this.setAttribute(`normal`,new Ea(m,3)),this.setAttribute(`uv`,new Ea(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Sf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(wf(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(wf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Cf(e){let t={};for(let n=0;n<e.length;n++){let r=Sf(e[n]);for(let e in r)t[e]=r[e]}return t}function wf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Tf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_n.workingColorSpace}var Ef={clone:Sf,merge:Cf},ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,np=class extends wo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ep,this.fragmentShader=tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sf(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new tr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new q().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},rp=class extends np{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ip=class extends wo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new J(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ap=class extends ip{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new W(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new J(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new J(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new J(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return U(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return St(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){St(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},op=class extends wo{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sp=class extends wo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ut,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cp=class extends wo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function lp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function up(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function dp(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function fp(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var pp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},mp=class extends pp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:st,endingEnd:st}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ct:i=e,o=2*t-n;break;case lt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ct:a=e,s=2*n-t;break;case lt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},hp=class extends pp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},gp=class extends pp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},_p=class extends pp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=bp(n,t,g,y,r);i[p]=vp(x,o,_,b,m)}return i}};function vp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function yp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function bp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=vp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=yp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var xp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=lp(t,this.TimeBufferType),this.values=lp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lp(e.times,Array),values:lp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),up(e.settings)&&(n.settings={inTangents:lp(e.settings.inTangents,Array),outTangents:lp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _p(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case it:t=this.InterpolantFactoryMethodDiscrete;break;case at:t=this.InterpolantFactoryMethodLinear;break;case ot:t=this.InterpolantFactoryMethodSmooth;break;case R:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return it;case this.InterpolantFactoryMethodLinear:return at;case this.InterpolantFactoryMethodSmooth:return ot;case this.InterpolantFactoryMethodBezier:return R}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;up(this.settings)&&(Sp(this.settings.inTangents,e),Sp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;up(this.settings)&&(Cp(this.settings.inTangents,e),Cp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ot,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,up(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Sp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Cp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}xp.prototype.ValueTypeName=``,xp.prototype.TimeBufferType=Float32Array,xp.prototype.ValueBufferType=Float32Array,xp.prototype.DefaultInterpolation=at;var wp=class extends xp{constructor(e,t,n){super(e,t,n)}};wp.prototype.ValueTypeName=`bool`,wp.prototype.ValueBufferType=Array,wp.prototype.DefaultInterpolation=it,wp.prototype.InterpolantFactoryMethodLinear=void 0,wp.prototype.InterpolantFactoryMethodSmooth=void 0;var Tp=class extends xp{constructor(e,t,n,r){super(e,t,n,r)}};Tp.prototype.ValueTypeName=`color`;var Ep=class extends xp{constructor(e,t,n,r){super(e,t,n,r)}};Ep.prototype.ValueTypeName=`number`;var em=class extends pp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)dn.slerpFlat(i,0,a,c-o,a,c,s);return i}},tm=class extends xp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new em(this.times,this.values,this.getValueSize(),e)}};tm.prototype.ValueTypeName=`quaternion`,tm.prototype.InterpolantFactoryMethodSmooth=void 0;var nm=class extends xp{constructor(e,t,n){super(e,t,n)}};nm.prototype.ValueTypeName=`string`,nm.prototype.ValueBufferType=Array,nm.prototype.DefaultInterpolation=it,nm.prototype.InterpolantFactoryMethodLinear=void 0,nm.prototype.InterpolantFactoryMethodSmooth=void 0;var rm=class extends xp{constructor(e,t,n,r){super(e,t,n,r)}};rm.prototype.ValueTypeName=`vector`;var im=class{constructor(e=``,t=-1,n=[],r=z){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=nn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(am(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(xp.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=dp(o);o=fp(o,1,c),s=fp(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new Ep(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function am(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return Ep;case`vector`:case`vector2`:case`vector3`:case`vector4`:return rm;case`color`:return Tp;case`quaternion`:return tm;case`bool`:case`boolean`:return wp;case`string`:return nm}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),up(e.settings)&&(n.settings={inTangents:lp(e.settings.inTangents,Float32Array),outTangents:lp(e.settings.outTangents,Float32Array)}),n}var om={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(sm(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!sm(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function sm(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var cm=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},lm=class{constructor(e){this.manager=e===void 0?cm:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};lm.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var um={},dm=class extends Error{constructor(e,t){super(e),this.response=t}},fm=class extends lm{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=om.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(um[e]!==void 0){um[e].push({onLoad:t,onProgress:n,onError:r});return}um[e]=[],um[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&V(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=um[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new dm(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{om.add(`file:${e}`,t);let n=um[e];delete um[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=um[e];if(n===void 0)throw this.manager.itemError(e),t;delete um[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},pm=new WeakMap,mm=class extends lm{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=om.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=pm.get(a);e===void 0&&(e=[],pm.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=vt(`img`);function s(){l(),t&&t(this);let n=pm.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}pm.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),om.remove(`image:${e}`);let n=pm.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}pm.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),om.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},hm=class extends lm{constructor(e){super(e)}load(e,t,n,r){let i=new er,a=new mm(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},gm=class extends si{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new J(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},_m=new q,vm=new G,ym=new G,bm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new q,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fl,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new tr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;vm.setFromMatrixPosition(e.matrixWorld),t.position.copy(vm),ym.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ym),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){_m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(_m,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(_m)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xm=new G,Sm=new dn,Cm=new G,wm=class extends si{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new q,this.projectionMatrix=new q,this.projectionMatrixInverse=new q,this.coordinateSystem=_t,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(xm,Sm,Cm),Cm.x===1&&Cm.y===1&&Cm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xm,Sm,Cm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(xm,Sm,Cm),Cm.x===1&&Cm.y===1&&Cm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xm,Sm,Cm.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Tm=new G,Em=new W,eh=new W,th=class extends wm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(en*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tn*2*Math.atan(Math.tan(en*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Tm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tm.x,Tm.y).multiplyScalar(-e/Tm.z),Tm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Tm.x,Tm.y).multiplyScalar(-e/Tm.z)}getViewSize(e,t){return this.getViewBounds(e,Em,eh),t.subVectors(eh,Em)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(en*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},nh=class extends bm{constructor(){super(new th(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=tn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},rh=class extends gm{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.target=new si,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new nh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ih=class extends bm{constructor(){super(new th(90,1,.5,500)),this.isPointLightShadow=!0}},ah=class extends gm{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new ih}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},oh=class extends wm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sh=class extends bm{constructor(){super(new oh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ch=class extends gm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.target=new si,this.shadow=new sh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},lh=class extends gm{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},uh=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},dh=class extends mo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},fh=new WeakMap,ph=class extends lm{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&V(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&V(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=om.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{fh.has(a)===!0?(r&&r(fh.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return om.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),fh.set(s,t),om.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});om.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},mh=-90,hh=1,gh=class extends si{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new th(mh,hh,e,t);r.layers=this.layers,this.add(r);let i=new th(mh,hh,e,t);i.layers=this.layers,this.add(i);let a=new th(mh,hh,e,t);a.layers=this.layers,this.add(a);let o=new th(mh,hh,e,t);o.layers=this.layers,this.add(o);let s=new th(mh,hh,e,t);s.layers=this.layers,this.add(s);let c=new th(mh,hh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},_h=class extends th{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},vh=RegExp(`[\\[\\]\\.:\\/]`,`g`),yh=`[^\\[\\]\\.:\\/]`,bh=`((?:WC+[\\/:])*)`.replace(`WC`,yh),xh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,yh),Sh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,yh),Ch=RegExp(`^`+bh+`([^\\[\\]:\\/]+)?`+xh+Sh+`$`),wh=[`material`,`materials`,`bones`,`map`],Th=[`__proto__`,`constructor`,`prototype`],Eh=class{constructor(e,t,n){let r=n||eg.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},eg=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(vh,``)}static parseTrackName(e){let t=Ch.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);wh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Th.includes(r)||Th.includes(n.objectIndex)||Th.includes(i)||Th.includes(a)){H(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){H(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){H(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};eg.Composite=Eh,eg.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},eg.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},eg.prototype.GetterByBindingType=[eg.prototype._getValue_direct,eg.prototype._getValue_array,eg.prototype._getValue_arrayElement,eg.prototype._getValue_toArray],eg.prototype.SetterByBindingTypeAndVersioning=[[eg.prototype._setValue_direct,eg.prototype._setValue_direct_setNeedsUpdate,eg.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[eg.prototype._setValue_array,eg.prototype._setValue_array_setNeedsUpdate,eg.prototype._setValue_array_setMatrixWorldNeedsUpdate],[eg.prototype._setValue_arrayElement,eg.prototype._setValue_arrayElement_setNeedsUpdate,eg.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[eg.prototype._setValue_fromArray,eg.prototype._setValue_fromArray_setNeedsUpdate,eg.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tg=new q,ng=class{constructor(e,t,n=0,r=1/0){this.ray=new vs(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):H(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return tg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tg),this}intersectObject(e,t=!0,n=[]){return ig(e,this,n,t),n.sort(rg),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)ig(e[r],this,n,t);return n.sort(rg),n}};function rg(e,t){return e.distance-t.distance}function ig(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)ig(r[e],t,n,!0)}}function ag(e,t,n,r){let i=function(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case C:return e*t;case O:case k:return e*t/i.components*i.byteLength;case A:case j:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case ee:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case te:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case I:case L:return Math.max(e,16)*Math.max(t,8)/4;case F:case ne:return Math.max(e,8)*Math.max(t,8)/2;case re:case ie:case oe:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ae:case ce:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Se:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case we:case Te:case Ee:return Math.ceil(e/4)*Math.ceil(t/4)*16;case et:case tt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function og(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function sg(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var cg={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},lg=class extends rr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new lu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new mu(5,5,5),i=new np({name:`CubemapFromEquirect`,uniforms:Sf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new uc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new gh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ug=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new gh(1,10,null),this._boxMesh=new uc(new mu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=mg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pg(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function dg(e,t,n){return new lg(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:B,depthBuffer:n})}function fg(e,t,n){return new np({name:e,uniforms:t,vertexShader:cg.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function pg(e){return fg(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function mg(e){return fg(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var hg=256,gg=256,_g=512,vg=class{constructor(e){this._cubeMapGenerator=new ug(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(on(6/i),16),hg),o=Math.min(2*a,gg),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=dg(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=fg(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(on(n),gg),_g);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=dg(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Y={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},yg={basic:{uniforms:Cf([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:cg.meshbasic_vert,fragmentShader:cg.meshbasic_frag},lambert:{uniforms:Cf([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:cg.meshlambert_vert,fragmentShader:cg.meshlambert_frag},phong:{uniforms:Cf([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:cg.meshphong_vert,fragmentShader:cg.meshphong_frag},standard:{uniforms:Cf([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:cg.meshphysical_vert,fragmentShader:cg.meshphysical_frag},toon:{uniforms:Cf([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new J(0)}}]),vertexShader:cg.meshtoon_vert,fragmentShader:cg.meshtoon_frag},matcap:{uniforms:Cf([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:cg.meshmatcap_vert,fragmentShader:cg.meshmatcap_frag},points:{uniforms:Cf([Y.points,Y.fog]),vertexShader:cg.points_vert,fragmentShader:cg.points_frag},dashed:{uniforms:Cf([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:cg.linedashed_vert,fragmentShader:cg.linedashed_frag},depth:{uniforms:Cf([Y.common,Y.displacementmap]),vertexShader:cg.depth_vert,fragmentShader:cg.depth_frag},normal:{uniforms:Cf([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:cg.meshnormal_vert,fragmentShader:cg.meshnormal_frag},sprite:{uniforms:Cf([Y.sprite,Y.fog]),vertexShader:cg.sprite_vert,fragmentShader:cg.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:cg.background_vert,fragmentShader:cg.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:cg.backgroundCube_vert,fragmentShader:cg.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:cg.cube_vert,fragmentShader:cg.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:cg.equirect_vert,fragmentShader:cg.equirect_frag},distance:{uniforms:Cf([Y.common,Y.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:cg.distance_vert,fragmentShader:cg.distance_frag},shadow:{uniforms:Cf([Y.lights,Y.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:cg.shadow_vert,fragmentShader:cg.shadow_frag}};yg.physical={uniforms:Cf([yg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:cg.meshphysical_vert,fragmentShader:cg.meshphysical_frag};var bg={r:0,b:0,g:0},xg=new q,Sg=new K;Sg.set(-1,0,0,0,1,0,0,0,1);function Cg(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new vg(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(bg,Tf(e)),n.buffers.color.setClear(bg.r,bg.g,bg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new uc(new mu(1,1,1),new np({name:`BackgroundCubeMaterial`,uniforms:Sf(yg.backgroundCube.uniforms),vertexShader:yg.backgroundCube.vertexShader,fragmentShader:yg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(xg.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Sg),l.material.toneMapped=_n.getTransfer(i.colorSpace)!==pt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new uc(new bf(2,2),new np({name:`BackgroundMaterial`,uniforms:Sf(yg.background.uniforms),vertexShader:yg.background.vertexShader,fragmentShader:yg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=_n.getTransfer(i.colorSpace)!==pt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function wg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function Tg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Eg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(V(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function e_(e){let t=this,n=null,r=0,i=!1,a=!1,o=new So,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var t_=256,n_=3,r_=20,i_=256,a_=16,o_=3,s_=new G,c_=new J,l_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ug(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=s_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(c_));let h=new gh(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(t_,on(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?t_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=dg(e,!1,!1),n=Math.log2(e)-n_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dg(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=fg(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${i_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=fg(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:a_}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/a_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-o_)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(i_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fg(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${r_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function u_(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new l_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new l_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new lg(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function d_(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&St(`WebGLRenderer: `+e+` extension not supported.`),t}}}function f_(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Ta:wa)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function p_(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function m_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}}}function h_(e,t,n){let r=new WeakMap,i=new tr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new ir(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new W(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function g_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var __={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function v_(e,t,n,r,i,a){let o=new rr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new mo;u.setAttribute(`position`,new Ea([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Ea([0,2,0,0,2,0],2));let d=new rp({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new uc(u,d),p=new oh(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new rr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new rr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new du(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},_n.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=__[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var y_=new er,b_=new du(1,1),x_=new fu(1),S_=new ir,C_=new ar,w_=new lu,T_=[],E_=[],e1=new Float32Array(16),t1=new Float32Array(9),n1=new Float32Array(4);function r1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=T_[i];if(a===void 0&&(a=new Float32Array(i),T_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function i1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function a1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function o1(e,t){let n=E_[t];n===void 0&&(n=new Int32Array(t),E_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function s1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function c1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(i1(n,t))return;e.uniform2fv(this.addr,t),a1(n,t)}}function l1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(i1(n,t))return;e.uniform3fv(this.addr,t),a1(n,t)}}function u1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(i1(n,t))return;e.uniform4fv(this.addr,t),a1(n,t)}}function d1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(i1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),a1(n,t)}else{if(i1(n,r))return;n1.set(r),e.uniformMatrix2fv(this.addr,!1,n1),a1(n,r)}}function f1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(i1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),a1(n,t)}else{if(i1(n,r))return;t1.set(r),e.uniformMatrix3fv(this.addr,!1,t1),a1(n,r)}}function p1(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(i1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),a1(n,t)}else{if(i1(n,r))return;e1.set(r),e.uniformMatrix4fv(this.addr,!1,e1),a1(n,r)}}function m1(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function h1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(i1(n,t))return;e.uniform2iv(this.addr,t),a1(n,t)}}function g1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(i1(n,t))return;e.uniform3iv(this.addr,t),a1(n,t)}}function _1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(i1(n,t))return;e.uniform4iv(this.addr,t),a1(n,t)}}function v1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function y1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(i1(n,t))return;e.uniform2uiv(this.addr,t),a1(n,t)}}function b1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(i1(n,t))return;e.uniform3uiv(this.addr,t),a1(n,t)}}function x1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(i1(n,t))return;e.uniform4uiv(this.addr,t),a1(n,t)}}function S1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function C1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?S1(b_):y_,n.setTexture2D(t||a,i)}function w1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||C_,i)}function T1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?S1(x_):w_,n.setTextureCube(t||a,i)}function E1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||S_,i)}function e0(e,t){e.uniform1fv(this.addr,t)}function t0(e,t){let n=r1(t,this.size,2);e.uniform2fv(this.addr,n)}function n0(e,t){let n=r1(t,this.size,3);e.uniform3fv(this.addr,n)}function r0(e,t){let n=r1(t,this.size,4);e.uniform4fv(this.addr,n)}function i0(e,t){let n=r1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function a0(e,t){let n=r1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function o0(e,t){let n=r1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function s0(e,t){e.uniform1iv(this.addr,t)}function c0(e,t){e.uniform2iv(this.addr,t)}function l0(e,t){e.uniform3iv(this.addr,t)}function u0(e,t){e.uniform4iv(this.addr,t)}function d0(e,t){e.uniform1uiv(this.addr,t)}function f0(e,t){e.uniform2uiv(this.addr,t)}function p0(e,t){e.uniform3uiv(this.addr,t)}function m0(e,t){e.uniform4uiv(this.addr,t)}function h0(e,t,n){let r=this.cache,i=t.length,a=o1(n,i),o;i1(r,a)||(e.uniform1iv(this.addr,a),a1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?S1(b_):y_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function g0(e,t,n){let r=this.cache,i=t.length,a=o1(n,i);i1(r,a)||(e.uniform1iv(this.addr,a),a1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||C_,a[e])}function _0(e,t,n){let r=this.cache,i=t.length,a=o1(n,i),o;i1(r,a)||(e.uniform1iv(this.addr,a),a1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?S1(x_):w_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function v0(e,t,n){let r=this.cache,i=t.length,a=o1(n,i);i1(r,a)||(e.uniform1iv(this.addr,a),a1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||S_,a[e])}var y0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return s1;case 35664:return c1;case 35665:return l1;case 35666:return u1;case 35674:return d1;case 35675:return f1;case 35676:return p1;case 5124:case 35670:return m1;case 35667:case 35671:return h1;case 35668:case 35672:return g1;case 35669:case 35673:return _1;case 5125:return v1;case 36294:return y1;case 36295:return b1;case 36296:return x1;case 35678:case 36198:case 36298:case 36306:case 35682:return C1;case 35679:case 36299:case 36307:return w1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return E1}}(t.type)}},b0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return e0;case 35664:return t0;case 35665:return n0;case 35666:return r0;case 35674:return i0;case 35675:return a0;case 35676:return o0;case 5124:case 35670:return s0;case 35667:case 35671:return c0;case 35668:case 35672:return l0;case 35669:case 35673:return u0;case 5125:return d0;case 36294:return f0;case 36295:return p0;case 36296:return m0;case 35678:case 36198:case 36298:case 36306:case 35682:return h0;case 35679:case 36299:case 36307:return g0;case 35680:case 36300:case 36308:case 36293:return _0;case 36289:case 36303:case 36311:case 36292:return v0}}(t.type)}},x0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},S0=/(\w+)(\])?(\[|\.)?/g;function C0(e,t){e.seq.push(t),e.map[t.id]=t}function w0(e,t,n){let r=e.name,i=r.length;for(S0.lastIndex=0;;){let a=S0.exec(r),o=S0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){C0(n,l===void 0?new y0(s,e,t):new b0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new x0(s),C0(n,e)),n=e}}}var T0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);w0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function E0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var ev=37297,tv=0,nv=new K;function rv(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var iv={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},av=new G;function ov(e){return e!==``}function sv(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cv(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lv=/^[ \t]*#include +<([\w\d./]+)>/gm;function uv(e){return e.replace(lv,dv)}function dv(e,t){let n=cg[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return uv(n)}var fv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pv(e){return e.replace(fv,mv)}function mv(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function hv(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var gv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},_v={302:`ENVMAP_MODE_REFRACTION`},vv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function yv(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return gv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:_v[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:vv[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ov).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ov).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ov).join(`
`)).length>0&&(g+=`
`)):(h=[hv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ov).join(`
`),g=[hv(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:cg.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=iv[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,cg.colorspace_pars_fragment,function(e,t){let n=function(e){_n._getMatrix(nv,_n.workingColorSpace,e);let t=`mat3( ${nv.elements.map(e=>e.toFixed(4))} )`;switch(_n.getTransfer(e)){case ft:return[t,`LinearTransferOETF`];case pt:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(_n.getLuminanceCoefficients(av),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${av.x.toFixed(4)}, ${av.y.toFixed(4)}, ${av.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ov).join(`
`)),o=uv(o),o=sv(o,n),o=cv(o,n),s=uv(s),s=sv(s,n),s=cv(s,n),o=pv(o),s=pv(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=E0(i,i.VERTEX_SHADER,v),x=E0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=rv(i,b,`vertex`),n=rv(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new T0(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,ev)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=tv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var bv=0,xv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sv(e),t.set(e,n)),n}},Sv=class{constructor(e){this.id=bv++,this.code=e,this.usedTimes=0}};function Cv(e,t,n,r,i,a){let o=new gr,s=new xv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=yg[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,te=!!i.map,P=!!i.matcap,F=!!x,I=F&&x.isPMREMTexture===!0,ne=!!i.aoMap,L=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,xe=de&&!!i.diffuseRoughnessMap,Se=me&&!!i.iridescenceMap,Ce=me&&!!i.iridescenceThicknessMap,we=he&&!!i.sheenColorMap,Te=he&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,et=!!i.specularColorMap,tt=!!i.specularIntensityMap,nt=ge&&!!i.transmissionMap,rt=ge&&!!i.thicknessMap,it=!!i.gradientMap,at=!!i.alphaMap,ot=i.alphaTest>0,R=!!i.alphaHash,st=!!i.extensions,ct=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ct=e.toneMapping);let lt=I?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,z={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:_n.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:P,envMap:F,envMapMode:F&&x.mapping,envMapPMREM:I,envMapMaxLod:I?lt.length-1:null,envMapSize:I?lt[0].width:null,aoMap:ne,lightMap:L,bumpMap:re,normalMap:ie,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:xe,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:he,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:et,specularIntensityMap:tt,transmission:ge,transmissionMap:nt,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:at,alphaTest:ot,alphaHash:R,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:L&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:et&&p(i.specularColorMap.channel),specularIntensityMapUv:tt&&p(i.specularIntensityMap.channel),transmissionMapUv:nt&&p(i.transmissionMap.channel),thicknessMapUv:rt&&p(i.thicknessMap.channel),alphaMapUv:at&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ie||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||at),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ct,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&_n.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&_n.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:st&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(st&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return z.vertexUv1s=c.has(1),z.vertexUv2s=c.has(2),z.vertexUv3s=c.has(3),c.clear(),z},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=yg[t];n=Ef.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new yv(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function wv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function Tv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ev(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ey(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||Tv),r.length>1&&r.sort(t||Ev),i.length>1&&i.sort(t||Ev)}}}function ty(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new ey,e.set(t,[i])):n>=r.length?(i=new ey,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function ny(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new J};break;case`SpotLight`:n={position:new G,direction:new G,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}var ry=0;function iy(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ay(e){let t=new ny,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,a=new q,o=new q;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(iy);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=ry++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function oy(e){let t=new ay(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function sy(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new oy(e),t.set(n,[a])):r>=i.length?(a=new oy(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var cy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ly=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,uy=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],dy=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],fy=new q,py=new G,my=new G;function hy(e,t,n){let r=new fl,a=new W,o=new W,c=new tr,l=new sp,u=new cp,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new np({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:cy,fragmentShader:ly}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new mo;y.setAttribute(`position`,new Ca(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new uc(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){V(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new rr(a.x,a.y,{format:A,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new du(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new lg(a.x),p.map.depthTexture=new fu(a.x,h)):(p.map=new rr(a.x,a.y),p.map.depthTexture=new du(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),py.setFromMatrixPosition(d.matrixWorld),e.position.copy(py),my.copy(e.position),my.add(uy[t]),e.up.copy(dy[t]),e.lookAt(my),e.updateMatrixWorld(),n.makeTranslation(-py.x,-py.y,-py.z),fy.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(fy,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new rr(a.x,a.y,{format:A,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function gy(e,t){let n=new function(){let t=!1,n=new tr,r=null,i=new tr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?re(e.DEPTH_TEST):ie(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ct[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?re(e.STENCIL_TEST):ie(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,N={},te=e.getParameter(e.SCISSOR_BOX),P=e.getParameter(e.VIEWPORT),F=new tr().fromArray(te),I=new tr().fromArray(P);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let L={};L[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),L[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),L[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),re(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),re(e.CULL_FACE),se(0);function re(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ie(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ae={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ae[103]=e.MIN,ae[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ie(e.BLEND),p=!1);else if(p===!1&&(re(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ae[n],ae[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?ie(e.CULL_FACE):(re(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(re(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ie(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:re,disable:ie,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?ie(e.CULL_FACE):re(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?re(e.SAMPLE_ALPHA_TO_COVERAGE):ie(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?re(e.SCISSOR_TEST):ie(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||L[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},scissor:function(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))},viewport:function(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,F.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function _y(e,t,n,r,u,d,f){let p=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,m=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),h=new W,g=new WeakMap,_=new Set,v,y=new WeakMap,b=new Set,x=new FinalizationRegistry(e=>b.delete(e)),S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):vt(`canvas`)}function w(e,t,n){let r=1,i=ye(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);v===void 0&&(v=C(n,a));let o=t?C(n,a):v;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function E(t){e.generateMipmap(t)}function O(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function k(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ft:_n.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function A(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);r.get(e).__ref=t,b.add(t),x.register(e,t,t)}function M(e){let t=r.get(e).__ref;t!==void 0&&(b.delete(t),x.unregister(t))}function N(e){P(e.target)}function te(e){F(e.target)}function P(e){e.removeEventListener(`dispose`,N),M(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=y.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&I(e),Object.keys(i).length===0&&y.delete(n)}r.remove(e)}(e),e.isVideoTexture&&g.delete(e),e.isHTMLTexture&&_.delete(e)}function F(t){t.removeEventListener(`dispose`,te),M(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&P(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),f.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function I(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=y.get(i);delete a[n.__cacheKey],f.memory.textures--}let ne=0;function L(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=f.render.frame;g.get(e)!==t&&(g.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ue(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function re(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=ce(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=_n.getPrimaries(_n.workingColorSpace),r=i.colorSpace===``?null:_n.getPrimaries(i.colorSpace),l=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=w(i.image[e],!0,u.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=ve(i,m[e]);let h=m[0],g=d.convert(i.format,i.colorSpace),_=d.convert(i.type),v=k(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=j(i,h),C;if(se(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=A(i.format===D,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let a=C[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(C=i.mipmaps,y&&b){C.length>0&&S++;let t=ye(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}T(i)&&i.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ie={[yu]:e.REPEAT,[bu]:e.CLAMP_TO_EDGE,[id]:e.MIRRORED_REPEAT},ae={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},oe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function se(n,o){let s=o.magFilter,c=o.minFilter;if(o.type===1015&&o.format!==1026&&o.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((s!==1003||c!==1003&&c!==1004)&&St(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),s=i,c=c!==1003&&c!==1006&&o.mipmaps.length>0?a:i),e.texParameteri(n,e.TEXTURE_WRAP_S,ie[o.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ie[o.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ie[o.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ae[s]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ae[c]),o.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,oe[o.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(o.magFilter===1003||o.minFilter!==1005&&o.minFilter!==1008||o.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(o.anisotropy>1||r.get(o).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(o.anisotropy,u.getMaxAnisotropy())),r.get(o).__currentAnisotropy=o.anisotropy}}}function ce(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,N),ee(n));let i=n.source,a=y.get(i);a===void 0&&(a={},y.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},f.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&I(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=ce(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let l=r.get(c);if(c.version!==l.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=_n.getPrimaries(_n.workingColorSpace),r=i.colorSpace===``?null:_n.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=w(i.image,!1,u.maxTextureSize);r=ve(i,r);let f=d.convert(i.format,i.colorSpace),p=d.convert(i.type),m=k(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);se(o,i);let h,g=i.mipmaps,v=i.isVideoTexture!==!0,y=l.__version===void 0||s===!0,b=c.dataReady,x=j(i,r);if(i.isDepthTexture)m=A(i.format===D,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(g.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,g[0].width,g[0].height,r.depth);for(let t=0,a=g.length;t<a;t++)if(h=g[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=ag(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=ag(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),_.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of _)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(v&&y){let t=ye(g[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=g.length;t<r;t++)h=g[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=ye(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);T(i)&&i.mipmapsAutoUpdate===!0&&E(o),l.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function de(t,i,a,o,s,c){let l=d.convert(a.format,a.colorSpace),u=d.convert(a.type),f=k(a.internalFormat,l,u,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,f,t,r,i.depth,0,l,u,null):n.texImage2D(s,c,f,t,r,0,l,u,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),_e(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,ge(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function fe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=A(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;_e(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=d.convert(a.format,a.colorSpace),s=d.convert(a.type),c=k(a.internalFormat,o,s,a.normalized,a.colorSpace);_e(n)?p.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function pe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?re(i.depthTexture,0):L(i.depthTexture,0);let l=s.__webglTexture,u=ge(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,f=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)_e(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else if(i.depthTexture.format===1027)_e(i)?p.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,f,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,f,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function me(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)pe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?pe(i.__webglFramebuffer[0],t,0):pe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),fe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),fe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let he=[];function ge(e){return Math.min(u.maxSamples,e.samples)}function _e(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ve(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(_n.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function ye(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(h.width=e.naturalWidth||e.width,h.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(h.width=e.displayWidth,h.height=e.displayHeight):(h.width=e.width,h.height=e.height),h}this.allocateTextureUnit=function(){let e=ne;return e>=u.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+u.maxTextures),ne+=1,e},this.resetTextureUnits=function(){ne=0},this.getTextureUnits=function(){return ne},this.setTextureUnits=function(e){ne=e},this.setTexture2D=L,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ue(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=re,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&de(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&me(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,te),ee(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,f.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),f.memory.textures++)}if(t.samples>0&&_e(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=d.convert(r.format,r.colorSpace),o=d.convert(r.type),c=k(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=ge(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),fe(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),se(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)de(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else de(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);T(i)?E(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),se(l,o),de(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),T(o)&&E(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),se(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)de(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else de(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);T(i)?E(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&me(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(T(a)&&a.mipmapsAutoUpdate===!0){let t=O(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),E(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(_e(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),m===!0&&(he.length=0,he.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&he.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,he))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&m){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=de,this.useMultisampledRTT=_e,this.dispose=function(){for(let e of b){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?F(t):P(t))}b.clear(),_.clear()}}function vy(e,t){return{convert:function(n,r=``){let i,a=_n.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var yy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,by=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,xy=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new np({vertexShader:yy,fragmentShader:by,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new uc(new bf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sy=class extends wt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new xy,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new W,k=null,A=null,j=new th;j.viewport=new tr;let ee=new th;ee.viewport=new tr;let M=[j,ee],N=new _h,te=null,P=null;function F(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function I(){r.removeEventListener(`select`,F),r.removeEventListener(`selectstart`,F),r.removeEventListener(`selectend`,F),r.removeEventListener(`squeeze`,F),r.removeEventListener(`squeezestart`,F),r.removeEventListener(`squeezeend`,F),r.removeEventListener(`end`,I),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}te=null,P=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function L(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ui,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,F),r.addEventListener(`selectstart`,F),r.addEventListener(`selectend`,F),r.addEventListener(`squeeze`,F),r.addEventListener(`squeezestart`,F),r.addEventListener(`squeezeend`,F),r.addEventListener(`end`,I),r.addEventListener(`inputsourceschange`,ne),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new rr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new du(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new rr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=ee.near=j.near=t,N.far=ee.far=j.far=n,(te!==N.near||P!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),te=N.near,P=N.far),N.layers.mask=e.layers.mask|6,j.layers.mask=N.layers.mask&-5,ee.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;L(N,i);for(let e=0;e<a.length;e++)L(a[e],i);N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=tn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,N,i)},this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let re=null,ie=new og;ie.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new th,o.layers.enable(n),o.viewport=new tr,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new pu,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},Cy=new q,wy=new K;wy.set(-1,0,0,0,1,0,0,0,1);function Ty(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(wy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Tf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function Ey(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var e2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),t2=null,n2=class{constructor(e={}){let{canvas:t=function(){let e=vt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:x=u}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([ee,j,k]),T=new Set([u,h,p,b,v,y]),E=new Uint32Array(4),D=new Int32Array(4),O={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,N=null,te=[],P=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,ne=!1,L=null,re=null,ie=null,ae=null;this._outputColorSpace=dt;let oe=0,se=0,ce=null,le=-1,ue=null,de=new tr,fe=new tr,pe=null,me=new J(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new tr(0,0,ge,_e),Se=new tr(0,0,ge,_e),Ce=!1,we=new fl,Te=new ml,Ee=!1,et=!1,tt=new q,nt=new G,rt=new tr,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ot(){return ce===null?ve:1}let R=n;function st(e,n){return t.getContext(e,n)}let ct,lt,z,ut,B,ft,pt,mt,ht,gt,yt,xt,St,Ct,wt,Tt,Et,en,tn,nn,U,rn,an;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:m};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,cn,!1),t.addEventListener(`webglcontextrestored`,ln,!1),t.addEventListener(`webglcontextcreationerror`,un,!1),R===null){let t=`webgl2`;if((R=st(t,e))===null)throw st(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}on()}catch(e){throw t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),H(`WebGLRenderer: `+e.message),e}function on(){ct=new d_(R),ct.init(),U=new vy(R,ct),lt=new Eg(R,ct,e,U),z=new gy(R,ct),lt.reversedDepthBuffer&&g&&z.buffers.depth.setReversed(!0),re=R.createFramebuffer(),ie=R.createFramebuffer(),ae=R.createFramebuffer(),ut=new m_(R),B=new wv,ft=new _y(R,ct,z,B,lt,U,ut),pt=new u_(I),mt=new sg(R),rn=new wg(R,mt),ht=new f_(R,mt,ut,rn),gt=new g_(R,ht,mt,rn,ut),en=new h_(R,lt,ft),wt=new e_(B),yt=new Cv(I,pt,ct,lt,rn,wt),xt=new Ty(I,B),St=new ty,Ct=new sy(ct),Et=new Cg(I,pt,z,gt,S,c),Tt=new hy(I,gt,lt),an=new Ey(R,ut,lt,z),tn=new Tg(R,ct,ut),nn=new p_(R,ct,ut),ut.programs=yt.programs,I.capabilities=lt,I.extensions=ct,I.properties=B,I.renderLists=St,I.shadowMap=Tt,I.state=z,I.info=ut}C!==1009&&(F=new v_(C,t.width,t.height,o,r,i));let sn=new Sy(I,R);function cn(e){e.preventDefault(),bt(`WebGLRenderer: Context Lost.`),ne=!0}function ln(){bt(`WebGLRenderer: Context Restored.`),ne=!1;let e=ut.autoReset,t=Tt.enabled,n=Tt.autoUpdate,r=Tt.needsUpdate,i=Tt.type;on(),ut.autoReset=e,Tt.enabled=t,Tt.autoUpdate=n,Tt.needsUpdate=r,Tt.type=i}function un(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function W(e){let t=e.target;t.removeEventListener(`dispose`,W),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){yt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&yt.releaseShaderCache(e)})(e),B.remove(e)}(t)}function dn(e,t,n,r){L!==null&&e.isNodeMaterial&&L.setObject(r,e),Ee===!0&&wt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Sn(e,t,r),e.side=0,e.needsUpdate=!0,Sn(e,t,r),e.side=2):Sn(e,t,r)}this.xr=sn,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&e!==ve&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){sn.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}F.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),z.viewport(de.copy(xe).multiplyScalar(ot()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),z.scissor(fe.copy(Se).multiplyScalar(ot()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){z.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ce!==null){let t=ce.texture.format;e=w.has(t)}if(e){let e=ce.texture.type,t=T.has(e),n=Et.getClearColor(),r=Et.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,R.clearBufferuiv(R.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,R.clearBufferiv(R.COLOR,0,D))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),L=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,un,!1),F!==null&&F.dispose(),Et.dispose(),St.dispose(),Ct.dispose(),ft.dispose(),B.dispose(),pt.dispose(),gt.dispose(),ht.dispose(),rn.dispose(),an.dispose(),yt.dispose(),sn.dispose(),sn.removeEventListener(`sessionstart`,pn),sn.removeEventListener(`sessionend`,K),mn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=it);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=it),ft.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=ce===null?I.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:_n.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=pt.get(r.envMap||o,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;r.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(g=I.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=B.get(r),x=N.state.lights;if(Ee===!0&&(et===!0||e!==ue)){let t=e===ue&&r.id===le;wt.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==wt.numPlanes||b.numIntersection!==wt.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===xn(N.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==g)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Sn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,g):Sn(r,t,i),L&&r.isNodeMaterial&&L.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,k=w.getUniforms(),j=b.uniforms;if(z.useProgram(w.program)&&(D=E=T=!0),r.id!==le&&(le=r.id,E=!0),T||ue!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(R,`projectionMatrix`,e.projectionMatrix),k.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(R,nt.setFromMatrixPosition(e.matrixWorld)),lt.logarithmicDepthBuffer&&k.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&k.setValue(R,`sunShadowMap`,x.state.sunShadowMap,ft),x.state.directionalShadowMap.length>0&&k.setValue(R,`directionalShadowMap`,x.state.directionalShadowMap,ft),x.state.spotShadowMap.length>0&&k.setValue(R,`spotShadowMap`,x.state.spotShadowMap,ft),x.state.pointShadowMap.length>0&&k.setValue(R,`pointShadowMap`,x.state.pointShadowMap,ft)),i.isSkinnedMesh){k.setOptional(R,i,`bindMatrix`),k.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(R,`boneTexture`,e.boneTexture,ft))}i.isBatchedMesh&&(k.setOptional(R,i,`batchingTexture`),k.setValue(R,`batchingTexture`,i._matricesTexture,ft),k.setOptional(R,i,`batchingIdTexture`),k.setValue(R,`batchingIdTexture`,i._indirectTexture,ft),k.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(R,`batchingColorTexture`,i._colorsTexture,ft));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&en.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,k.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(t2===null&&(t2=new Cc(e2,16,16,A,_),t2.name=`DFG_LUT`,t2.minFilter=s,t2.magFilter=s,t2.wrapS=bu,t2.wrapT=bu,t2.generateMipmaps=!1,t2.needsUpdate=!0),t2)),E){if(k.setValue(R,`toneMappingExposure`,I.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,D),a&&r.fog===!0&&xt.refreshFogUniforms(j,a),xt.refreshMaterialUniforms(j,r,ve,_e,N.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=O,t=0;for(let n of N.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}T0.upload(R,Cn(b),j,ft)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(T0.upload(R,Cn(b),j,ft),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(R,`center`,i.center),k.setValue(R,`modelViewMatrix`,i.modelViewMatrix),k.setValue(R,`normalMatrix`,i.normalMatrix),k.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];an.update(n,w),an.bind(n,w)}}return w}(e,t,n,r,i);z.setMaterial(r,o);let l=n.index,u=1;if(r.wireframe===!0){if((l=ht.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;rn.setup(i,r,c,n,l);let g,v=tn;if(l!==null&&(g=mt.get(l),(v=nn).setIndex(g)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*ot()),v.setMode(R.LINES)):v.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*ot()),i.isLineSegments?v.setMode(R.LINES):i.isLineLoop?v.setMode(R.LINE_LOOP):v.setMode(R.LINE_STRIP)}else i.isPoints?v.setMode(R.POINTS):i.isSprite&&v.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(ct.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?mt.get(l).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),L!==null&&L.renderStart(e,t,n),N=Ct.get(n),N.init(t),P.push(N),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),N.setupLights(),L!==null&&L.updateLights(N.state.lightsArray),et=this.localClippingEnabled,(Ee=wt.init(this.clippingPlanes,et))===!0&&wt.setGlobalState(this.clippingPlanes,t),L!==null&&Tt.render(N.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];dn(o,n,t,e),r.add(o)}else dn(i,n,t,e),r.add(i)}}),N=P.pop(),L!==null&&L.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ct.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let fn=null;function pn(){mn.stop()}function K(){mn.start()}let mn=new og;function hn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)N.pushLight(e),e.castShadow&&N.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&rt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(tt);let i=gt.update(e),a=e.material;a.visible&&M.push(e,i,a,n,rt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=gt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),rt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),rt.copy(e.boundingSphere.center)),rt.applyMatrix4(e.matrixWorld).applyMatrix4(tt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&M.push(e,i,c,n,rt.z,s,t)}}else a.visible&&M.push(e,i,a,n,rt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)hn(i[e],t,n,r)}function gn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;N.setupLightsView(n),Ee===!0&&wt.setGlobalState(I.clippingPlanes,n),r&&z.viewport(de.copy(r)),i.length>0&&yn(i,t,n),a.length>0&&yn(a,t,n),o.length>0&&yn(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function vn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[r.id]===void 0){let e=ct.has(`EXT_color_buffer_half_float`)||ct.has(`EXT_color_buffer_float`);N.state.transmissionRenderTarget[r.id]=new rr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,lt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_n.workingColorSpace})}let a=N.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*I.transmissionResolutionScale,o.w*I.transmissionResolutionScale);let s=I.getRenderTarget(),c=I.getActiveCubeFace(),d=I.getActiveMipmapLevel();I.setRenderTarget(a),I.getClearColor(me),(he=I.getClearAlpha())<1&&I.setClearColor(0xffffff,.5),I.clear(),at&&Et.render(n);let f=I.toneMapping;I.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),N.setupLightsView(r),Ee===!0&&wt.setGlobalState(I.clippingPlanes,r),yn(e,n,r),ft.updateMultisampleRenderTarget(a),ft.updateRenderTargetMipmap(a),ct.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ft.updateMultisampleRenderTarget(a),ft.updateRenderTargetMipmap(a))}I.setRenderTarget(s,c,d),I.setClearColor(me,he),p!==void 0&&(r.viewport=p),I.toneMapping=f}function yn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bn(o,t,n,s,l,c)}}function bn(e,t,n,r,i,a){L!==null&&i.isNodeMaterial&&L.setObject(e,i),e.onBeforeRender(I,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(I,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,I.renderBufferDirect(n,t,r,i,e,a),i.side=2):I.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(I,t,n,r,i,a)}function xn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Sn(e,t,n){t.isScene!==!0&&(t=it);let r=B.get(e),i=N.state.lights,a=N.state.shadowsArray,o=i.state.version,s=yt.getParameters(e,i.state,a,t,n,N.state.lightProbeGridArray),c=yt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=pt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,W),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wn(e,s),d}else s.uniforms=yt.getUniforms(e),L!==null&&e.isNodeMaterial&&L.build(e,n,s),e.onBeforeCompile(s,I),d=yt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=wt.uniform),wn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=xn(N.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Cn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=T0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wn(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tn(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=lt.textureFormatReadable(e.format),t.__typeReadable=lt.textureTypeReadable(e.type)),t}mn.setAnimationLoop(function(e){fn&&fn(e)}),typeof self<`u`&&mn.setContext(self),this.setAnimationLoop=function(e){fn=e,sn.setAnimationLoop(e),e===null?mn.stop():mn.start()},sn.addEventListener(`sessionstart`,pn),sn.addEventListener(`sessionend`,K),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ne===!0)return;L!==null&&L.renderStart(e,t);let n=sn.enabled===!0&&sn.isPresenting===!0,r=F!==null&&(ce===null||n)&&F.begin(I,ce);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),sn.enabled===!0&&sn.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(sn.cameraAutoUpdate===!0&&sn.updateCamera(t),t=sn.getCamera()),e.isScene===!0&&e.onBeforeRender(I,e,t,ce),N=Ct.get(e,P.length),N.init(t),N.state.textureUnits=ft.getTextureUnits(),P.push(N),tt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(tt,_t,t.reversedDepth),et=this.localClippingEnabled,Ee=wt.init(this.clippingPlanes,et),M=St.get(e,te.length),M.init(),te.push(M),this.info.render.frame++,sn.enabled===!0&&sn.isPresenting===!0){let e=I.xr.getDepthSensingMesh();e!==null&&hn(e,t,-1/0,I.sortObjects)}hn(e,t,0,I.sortObjects),M.finish(),L!==null&&L.updateLights(N.state.lightsArray),I.sortObjects===!0&&M.sort(ye,be),(at=sn.enabled===!1||sn.isPresenting===!1||sn.hasDepthSensing()===!1)&&Et.addToRenderList(M,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&wt.beginShadows();let i=N.state.shadowsArray;if(Tt.render(i,e,t),Ee===!0&&wt.endShadows(),(r&&F.hasRenderPass())===!1){let n=M.opaque,r=M.transmissive;if(N.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)vn(n,r,e,i[t]);at&&Et.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gn(M,e,n,n.viewport)}}else r.length>0&&vn(n,r,e,t),at&&Et.render(e),gn(M,e,t)}ce!==null&&se===0&&(ft.updateMultisampleRenderTarget(ce),ft.updateRenderTargetMipmap(ce)),r&&F.end(I),e.isScene===!0&&e.onAfterRender(I,e,t),rn.resetDefaultState(),le=-1,ue=null,P.pop(),P.length>0?(N=P[P.length-1],ft.setTextureUnits(N.state.textureUnits),Ee===!0&&wt.setGlobalState(I.clippingPlanes,N.state.camera)):N=null,te.pop(),M=te.length>0?te[te.length-1]:null,L!==null&&L.renderEnd()},this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ce=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,z.viewport(de),z.scissor(fe),z.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)ft.setupRenderTarget(e);else if(o.__hasExternalTextures)ft.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ft.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ft.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(xe).multiplyScalar(ve).round(),fe.copy(Se).multiplyScalar(ve).round(),pe=Ce;if(n!==0&&(r=re),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(de),z.scissor(fe),z.setScissorTest(pe),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=B.get(e.textures[r]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}le=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=Tn(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,U.convert(c),U.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=Tn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,U.convert(u),U.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ft.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=U.convert(t.format),_=U.convert(t.type),v;t.isData3DTexture?(ft.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ft.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(ft.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,ie),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&ft.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ft.setTextureCube(e,0):e.isData3DTexture?ft.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ft.setTexture2DArray(e,0):ft.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){oe=0,se=0,ce=null,z.reset(),rn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return _t}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_n._getDrawingBufferColorSpace(e),t.unpackColorSpace=_n._getUnpackColorSpace()}};function r2(e){let t=new Map,n=new Map,r=e.clone();return i2(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function i2(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)i2(e.children[r],t.children[r],n)}var a2=24,o2=1.1,s2=1.72,c2=1/120,{clamp:l2}=un,u2=new G,d2=new G,f2=new q,p2=[[`Chest`,[0,-.02,0],[0,.1,0],.112,.118],[`Pelvis`,[0,.02,0],[0,.26,0],.09,.086],[`Pelvis`,[-.085,0,.004],[.085,0,.004],.08,.08],[`Pelvis`,[-.07,-.075,-.004],[.07,-.075,-.004],.088,.088],...[`L`,`R`].flatMap(e=>[[`Thigh`+e,[0,0,0],`Shin`+e,.062,.04],[`Shin`+e,[0,0,.012],`Foot`+e,.043,.03],[`Shin`+e,[0,.012,.016],[0,-.014,.018],.058,.058],[`Foot`+e,[0,-.02,0],[.008,-.05,.12],.034,.03]])],m2=32,h2=class{constructor(e,t,n){this.fig=e,this.bones=t;let r=n.userData.ring,i=this.N=r.length/3,a=this.n=i*a2;this.ring=r,this.at=new G().fromArray(t.Chest.userData.home),this.x=new Float32Array(a*3),this.o=new Float32Array(a*3),this.cap=new Float32Array(p2.length*8),this.t=null,this.over=0,this.was=new G,this.out=new Float32Array(i*2),this.go=new G;let o=7,s=()=>(o=o*16807%0x7fffffff)/0x7fffffff;this.len=new Float32Array(a),this.down=new Float32Array(a),this.wide=new Float32Array(a2),this.cut=new Uint8Array(a);let c=0;for(let e=0;e<i;e++){c=c*.55+(s()-.5)*.75;let t=l2(.78+c+.22*Math.sin(e/i*Math.PI*4+1),.25,1.2);for(let n=1;n<a2;n++){let r=n*i+e;this.len[r]=o2/23*(n>=17?t:1),this.down[r]=this.down[r-i]+this.len[r]}}for(let e=0;e<8;e++){let t=Math.floor((e+s()*.8)/8*i)%i,n=15+Math.floor(s()*7);for(let e=n;e<a2;e++)this.cut[e*i+t]=1}let l=0;for(let e=0;e<i;e++){let t=e*3,n=(e+1)%i*3;l+=Math.hypot(r[t]-r[n],r[t+2]-r[n+2])}for(let e=0;e<a2;e++)this.wide[e]=(l+(s2-l)*(e/23)**.8)/i;let u=new mo,d=[];for(let e=0;e<23;e++)for(let t=0;t<i;t++){if(this.cut[(e+1)*i+t])continue;let n=e*i+t,r=e*i+(t+1)%i;d.push(n,n+i,r,r,n+i,r+i)}u.setAttribute(`position`,new Ca(new Float32Array(a*3),3).setUsage(gt)),u.setAttribute(`normal`,new Ca(new Float32Array(a*3),3).setUsage(gt)),u.setIndex(d);let f=this.mesh=new uc(u,n.material);f.name=`Gown`,f.userData.kind=`Shroud`,f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1,e.add(f)}frame(){this.fig.updateWorldMatrix(!0,!0);let e=this.cap,t=0;for(let[n,r,i,a,o]of p2){let s=this.bones[n].matrixWorld;u2.fromArray(r).applyMatrix4(s).toArray(e,t),typeof i==`string`?d2.setFromMatrixPosition(this.bones[i].matrixWorld):d2.fromArray(i).applyMatrix4(s),d2.sub(u2).toArray(e,t+3),e[t+6]=a+.01,e[t+7]=o-a,t+=8}this.ground=this.fig.getWorldPosition(u2).y+.012}sew(){let e=this.bones.Chest.matrixWorld,{x:t,ring:n,at:r,N:i}=this;for(let a=0;a<i;a++)u2.fromArray(n,a*3).sub(r).applyMatrix4(e).toArray(t,a*3);let a=0,o=0;for(let e=0;e<i;e++)a+=t[e*3]/i,o+=t[e*3+2]/i;for(let e=0;e<i;e++){let n=t[e*3]-a,r=t[e*3+2]-o,i=Math.hypot(n,r)||1;this.out[e*2]=n/i,this.out[e*2+1]=r/i}}drape(){let{x:e,o:t,N:n,down:r}=this;this.sew(),this.fig.getWorldPosition(this.was);let i=0,a=0;for(let t=0;t<n;t++)i+=e[t*3]/n,a+=e[t*3+2]/n;for(let t=0;t<n;t++){let o=t*3,s=e[o]-i,c=e[o+2]-a,l=Math.hypot(s,c)||1;for(let u=1;u<a2;u++){let d=(u*n+t)*3,f=u/23,p=e[o+1]-r[u*n+t],m=l+.1*f+.022*f*Math.sin(t/n*Math.PI*18+2*Math.sin(t*.5))+Math.max(0,this.ground-p);e[d]=i+s/l*m,e[d+1]=Math.max(this.ground,p),e[d+2]=a+c/l*m}}t.set(e),this.go.set(0,0,0),this.over=0,this.settle(20)}settle(e){for(let t=0;t<e;t++)this.step(.92)}step(e){let{out:t,x:n,o:r,N:i,n:a,len:o,wide:s,cut:c,down:l,cap:u,ground:d}=this,f=-9.8*c2*c2,p=this.go.x,m=this.go.z;for(let t=i;t<a;t++){let i=t*3;n[i]+=p,r[i]+=p,n[i+2]+=m,r[i+2]+=m;for(let t=0;t<3;t++){let a=n[i+t],o=l2((a-r[i+t])*e,-.045,.045);r[i+t]=a,n[i+t]=a+o+(t===1?f:0)}}for(let e=0;e<4;e++)for(let e=1;e<a2;e++)for(let t=0;t<i;t++){let n=e*i+t,r=n*3;this.pull(r,r-i*3,o[n],e===1?1:.5,1),c[n]||this.pull(r,(e*i+(t+1)%i)*3,s[e],.5,.1),e>1&&this.pull(r,r-i*6,o[n]+o[n-i],e===2?1:.5,.06,!0)}for(let e=i;e<a;e++){let a=e*3,o=e%i*3,s=t[e%i*2],c=t[e%i*2+1],f=n[a],p=n[a+1],m=n[a+2];{let t=f-n[o],r=p-n[o+1],i=m-n[o+2],a=Math.hypot(t,r,i),s=l[e]*1.015;if(a>s){let e=s/a;f=n[o]+t*e,p=n[o+1]+r*e,m=n[o+2]+i*e}}for(let e=0;e<u.length;e+=8){if(e>=m2){let t=u[e+3],n=u[e+4],i=u[e+5],o=t*s+i*c,l=i*s-t*c,d=l*l+n*n;if(d>.35*(d+o*o)){let t=f-u[e],i=p-u[e+1],h=m-u[e+2],g=h*s-t*c,_=l2((g*l+i*n)/d,0,1),v=g-l*_,y=i-n*_,b=u[e+6]+u[e+7]*_,x=b*b-v*v-y*y;if(x>0){let e=o*_+Math.sqrt(x)-(t*s+h*c);if(e>0){let t=Math.min(e,.06);f+=s*t,m+=c*t,r[a]+=s*t*.85,r[a+2]+=c*t*.85}continue}}}let t=u[e+3],n=u[e+4],i=u[e+5],o=l2(((f-u[e])*t+(p-u[e+1])*n+(m-u[e+2])*i)/(t*t+n*n+i*i),0,1),l=f-u[e]-t*o,d=p-u[e+1]-n*o,h=m-u[e+2]-i*o,g=u[e+6]+u[e+7]*o,_=l*l+d*d+h*h;if(_<g*g){let e=Math.sqrt(_)||1e-4,t=(g-e)/e;f+=l*t,p+=d*t,m+=h*t,r[a]+=l*t*.85,r[a+1]+=d*t*.85,r[a+2]+=h*t*.85;for(let e=0;e<3;e++)r[a+e]+=((e?e===1?p:m:f)-r[a+e])*.15}}p<d&&(p=d,r[a]+=(f-r[a])*.5,r[a+2]+=(m-r[a+2])*.5),n[a]=f,n[a+1]=p,n[a+2]=m}}pull(e,t,n,r,i,a=!1){let o=this.x,s=o[e]-o[t],c=o[e+1]-o[t+1],l=o[e+2]-o[t+2],u=Math.sqrt(s*s+c*c+l*l)||1e-5;if(a&&u>n*.8)return;let d=(n-u)/u*(u<n?i:1),f=d*r,p=d*(1-r);o[e]+=s*f,o[e+1]+=c*f,o[e+2]+=l*f,p&&(o[t]-=s*p,o[t+1]-=c*p,o[t+2]-=l*p)}moved(){return this.t===null||this.fig.getWorldPosition(d2).distanceToSquared(this.was)>.8}update(e){this.frame();let t=this.fig.getWorldPosition(d2),n=this.moved(),r=e-this.t;if(r<0&&(r=1/60),n)this.drape(),this.over=0;else{this.over+=Math.min(r,.05);let e=Math.floor(this.over/c2),{x:n,N:i}=this,a=this.from??=new Float32Array(i*3),o=this.to??=new Float32Array(i*3);this.over-=e*c2,e&&this.go.copy(t).sub(this.was).setY(0).multiplyScalar(.8/e),a.set(n.subarray(0,i*3)),this.sew(),o.set(n.subarray(0,i*3));for(let t=1;t<=e;t++){for(let r=0;r<i*3;r++)n[r]=a[r]+(o[r]-a[r])*t/e;this.step(.975)}}(n||this.over<c2)&&this.fig.getWorldPosition(this.was),this.t=e,this.show()}show(){let e=this.mesh.geometry,t=e.attributes.position.array,{x:n,n:r}=this,i=f2.copy(this.fig.matrixWorld).invert().elements;for(let e=0;e<r*3;e+=3){let r=n[e],a=n[e+1],o=n[e+2];t[e]=i[0]*r+i[4]*a+i[8]*o+i[12],t[e+1]=i[1]*r+i[5]*a+i[9]*o+i[13],t[e+2]=i[2]*r+i[6]*a+i[10]*o+i[14]}e.attributes.position.needsUpdate=!0,e.computeVertexNormals()}},g2=(e,t,n)=>new G(e,t,n),{clamp:_2,smoothstep:v2,lerp:y2}=un,b2={L:{sh:g2(-.185,1.6,.0065),el:g2(-.3457,1.2307,-.1442),wr:g2(-.27,.86,.06),f:[g2(-.2703,.7908,.0382),g2(-.2723,.7933,.058),g2(-.2743,.7958,.0777),g2(-.2762,.7983,.0975)]},R:{sh:g2(.185,1.6,.0065),el:g2(.4359,1.2769,.1391),wr:g2(.5134,1.4437,.5277),f:[g2(.5759,1.4801,.5328),g2(.5778,1.4602,.5338),g2(.5797,1.4403,.5348),g2(.5816,1.4204,.5358)]}},x2=e=>({hip:g2(.085*e,.95,0),knee:g2(.088*e,.512,.014),ankle:g2(.09*e,.082,-.018)}),S2=1,C2=g2(),w2=g2(),T2=new dn,E2=new dn,e4=new hr,t4=(e,t,n,r)=>{w2.copy(n).sub(t);let i=_2(C2.copy(e).sub(t).dot(w2)/w2.lengthSq(),0,1);return C2.addScaledVector(w2,-i).length()-r},n4=e=>{let t=r2(e);return t.getObjectByName(`Gown`)?.removeFromParent(),t},r4={};for(let e of[`L`,`R`]){let t=b2[e];r4[e]={up:t.el.clone().sub(t.sh).normalize(),fore:t.wr.clone().sub(t.el).normalize(),hand:t.f[1].clone().lerp(t.f[2],.5).sub(t.wr).normalize()}}var i4=[[.38,-.9,-.2],[.12,-.95,.28],[.03,-.97,.2]],a4=[[.42,-.62,.66],[-.05,-.93,.36],[.1,-.55,.83]],o4=(e,t)=>Math.sin(e+t)*.5+Math.sin(e*2.17+t*3.1)*.3+Math.sin(e*4.31+t*7.7)*.2;function s4(e){let t=.45+Math.random()*.25;e.dip={t:0,steps:[[0,e.level],[.2,e.level],[.25,.01],[.25+t,.01],[.3+t,.7],[.36+t,.12],[.46+t,1]],deep:!0},e.glitch=Math.max(e.glitch,.35)}var c4=g2(0,S2,0),l4={};for(let[e,t]of[[`L`,-1],[`R`,1]]){let n=x2(t),r=n.knee.clone().sub(n.hip),i=n.ankle.clone().sub(n.knee);l4[e]={...n,a:r.length(),b:i.length(),up:r.normalize(),low:i.normalize()}}var u4=class{constructor(e){this.B={};let t;e.traverse(e=>{e.isBone&&(this.B[e.name]=e,e.userData.at=e.position.clone()),e.userData.part===`Bodice`&&(t=e)}),this.w=g2(),this.d=g2(),this.e=g2(),this.h1=g2(),this.h2=g2(),this.h3=g2(),this.k=g2(),this.f=g2(),this.s=Math.random()*50,this.gown=new h2(e,this.B,t)}leg(e,t,n,r,i){let a=l4[e],o=this.B.Pelvis,s=this.h1.copy(a.hip).sub(c4).applyQuaternion(o.quaternion).add(o.position),c=this.h2.copy(n).sub(s),l=c.length(),u=(a.a+a.b)*.998;l>u&&(c.multiplyScalar(u/l),l=u);let d=(a.a*a.a-a.b*a.b+l*l)/(2*l),f=Math.sqrt(Math.max(0,a.a*a.a-d*d));c.divideScalar(l);let p=this.h3.copy(r).addScaledVector(c,-r.dot(c)).normalize().multiplyScalar(f).addScaledVector(c,d),m=this.B[`Thigh`+e],h=this.B[`Shin`+e],g=this.B[`Foot`+e];E2.copy(o.quaternion),this.aim(m,a.up,this.w.copy(p),E2),E2.multiply(m.quaternion),this.aim(h,a.low,this.w.copy(c).multiplyScalar(l).sub(p),E2),E2.multiply(h.quaternion),g.quaternion.copy(E2).invert().multiply(T2.setFromAxisAngle(this.w.set(1,0,0),i))}aim(e,t,n,r){this.d.copy(n),r&&this.d.applyQuaternion(T2.copy(r).invert()),e.quaternion.setFromUnitVectors(t,this.d.normalize())}pose(e,t={}){if(this.gown.moved()){let{crouch:n=0,run:r=0,stoop:i=0}=t;if(this.bend(e,{...t,crouch:0,run:0,stoop:0}),this.gown.update(e),n+r+i>0)for(let a=1;a<=10;a++){let o=a/10;this.bend(e,{...t,crouch:n*o,run:r*o,stoop:i*o}),this.gown.frame(),this.gown.sew(),this.gown.settle(3)}}this.bend(e,t),this.gown.update(e)}bend(e,{grip:t=!1,crouch:n=0,run:r=0,stir:i=1,step:a=0,jolt:o=0,stoop:s=0}={}){let c=this.B,l=e+this.s,u=Math.sin(e*5.2+.5*Math.sin(e*1.3)),d=n,f=r,p=Math.sin(a),m=1-f;c.Pelvis.position.copy(c.Pelvis.userData.at),c.Pelvis.position.y-=.012+s+.55*d+.05*f-.03*f*Math.abs(p),c.Pelvis.position.z+=-.1*d,c.Pelvis.position.x+=.012*o4(l*.7,3)*m,c.Pelvis.rotation.set(.42*d+.2*f,.1*p*f+.03*o4(l*.6,9)*i,.02*o4(l*.8,5)*i),c.Chest.rotation.set(.62*d+.22*f-.035*u*i,-.16*p*f+.05*o4(l*1.1,2)*i+.34*o,.035*o4(l*.9,7)*i+.13*o);let h=1+.022*u*(.5+.5*i);c.Chest.scale.set(h,1+.006*u,1+.045*u*(.5+.5*i));let g=Math.max(0,Math.sin(l*2.3)*Math.sin(l*.71+1)-.45)*Math.sin(l*31);c.Skull.rotation.set(-.95*d-.3*f+.03*u+.1*g*i,.1*o4(l*.8,11)*i,(.13*o4(l*.9,13)+.12*g)*i-.42*o);for(let e of[`L`,`R`]){let n=e===`L`?-1:1,r={up:c[`Up`+e],fore:c[`Fore`+e],hand:c[`Hand`+e]},h=t&&e===`R`,g=-n*p*f,_=n*4;if(r.up.position.copy(r.up.userData.at),r.up.position.y+=.012*u*i,h)r.up.quaternion.setFromEuler(e4.set(.02*u,0,.015*u)),r.fore.quaternion.setFromEuler(e4.set(0,.02*o4(l,_),0)),r.hand.quaternion.identity();else{let t=(t,r)=>this.w.set(y2(i4[t][0],a4[t][0],d)*n,y2(i4[t][1],a4[t][1],d),y2(i4[t][2],a4[t][2],d)+g*(t?.8:1)+(t?.75:0)*f).add(this.e.set(.12*n,e===`R`?.95:.25,e===`R`?1:.3).multiplyScalar(o*(t?1:.45))).add(this.d.set(r*o4(l*1.9,_+t),r*.4*o4(l*1.4,_+9+t),r*o4(l*1.7,_+20+t)).multiplyScalar(i*(1-.7*d)));E2.copy(c.Pelvis.quaternion).multiply(c.Chest.quaternion),this.aim(r.up,r4[e].up,t(0,.1),E2),E2.multiply(r.up.quaternion),this.aim(r.fore,r4[e].fore,t(1,.22),E2),E2.multiply(r.fore.quaternion),this.aim(r.hand,r4[e].hand,t(2,.3),E2)}for(let t=0;t<4;t++){let n=c[`Finger${e}${t}`],r=l*(1+.07*t)+t*2.4+_,a=Math.max(0,Math.sin(r*1.7)-.35)*Math.sin(r*23),o=h?.1*a:.2*o4(r*2.3,t)+.42*a;n.quaternion.setFromAxisAngle(this.w.set(1,0,0),o*i*(1-.6*d))}let v=n*Math.cos(a),y=Math.max(0,v)*f;this.f.copy(l4[e].ankle),this.f.x+=n*.07*d*m,this.f.z+=n*p*.44*f+(.05*d+.03*s)*m,this.f.y+=.2*y,this.leg(e,n,this.f,this.k.set(n*(.1+.62*d),.1*d,1),.75*y-.25*Math.max(0,n*p)*f)}}},{clamp:d4,smoothstep:f4,lerp:p4}=un,m4=(e,t)=>e+Math.random()*(t-e),h4=645,g4=675,_4=765,v4=new G(-.42,0,-2.3),y4=.2,b4=.05,x4=2.2,S4=-10,C4=class{constructor(e){this.fig=n4(e.caged),this.moves=new u4(this.fig),this.head=this.fig.getObjectByName(`HeadGroup`),this.fig.visible=!1,this.state=`idle`,this.t=0,this.dark=0,this.soon=!1,this.when=m4(h4,g4),this.log=[],this.jaws=[],this.glow={value:0},this.src={value:e.root.getObjectByName(`SunHit`).getWorldPosition(new G).add(new G(0,.9,0))};let t=new Map;this.cloth=[],this.fig.traverse(n=>{if(n.morphTargetInfluences&&this.jaws.push([n.morphTargetInfluences,n.morphTargetDictionary]),!n.isMesh)return;let r=n.material;t.has(r)||t.set(r,this.wear(r,e)),n.material=t.get(r)}),this.rest=this.head.quaternion.clone(),this.q=new dn,this.e=new hr,this.p=new G}get on(){return this.state===`watch`||this.state===`flee`||this.state===`leave`}wear(e,t){let n=e.clone(),r=/^Face(?!Hair)|Teeth/.test(e.name)||e.vertexColors;if(n.name=e.name,e===t.eyeShine)return n.emissiveIntensity=0,n;n.emissive&&(n.emissiveIntensity=0),!r&&n.color&&(n.userData.base=n.color.clone(),this.cloth.push(n));let i=r?1.25:n.color?n.color.r>.02?.24:n.color.r>.0015?.11:.05:.1,a={glow:this.glow,src:this.src};return n.onBeforeCompile=e=>{e.uniforms.uGlow=a.glow,e.uniforms.uSrc=a.src,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uGlow; uniform vec3 uSrc;`).replace(`#include <opaque_fragment>`,`outgoingLight += ${r?`diffuseColor.rgb`:`vec3(.5)`} * vec3(.88, .94, 1.) * uGlow * ${i.toFixed(2)} * max(dot(normal, normalize((viewMatrix * vec4(uSrc, 1.)).xyz + vViewPosition)), 0.);
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>`watch`+i,n}go(e,t){this.state=e,this.t=0,this.log.push([e,+t.rec.toFixed(1)])}mouth(e){for(let[t,n]of this.jaws)t[n.Shut]=e}lane(e,t){let n=-.3,r=-1;for(let i=-1.4;i<1.2;i+=.1){let a=Math.min(.6,e.sample(e.dist,i,t))-.05*Math.abs(i+.3);a>r&&(r=a,n=i)}return n}update(e,t,n,r,i,a,o){this.t+=e;let s=this.t,c=this.fig;if(this.state===`done`){this.soon=!1;return}if(a.running){c.visible=!1,this.state=`done`;return}if(this.soon=this.state===`idle`&&t.rec>this.when-12,this.state===`idle`){if(this.dark=t.safe&&!t.on?this.dark+e:0,t.rec>_4){this.state=`done`;return}if(t.rec<this.when||this.dark<4||o.state!==`idle`)return;this.go(`watch`,t),this.z=S4,this.there=null,this.walked=0,this.n=0,this.x=this.lane(n,S4),c.position.set(this.x,n.sample(n.floor,this.x,S4),S4),c.rotation.set(.05,0,0),c.visible=!0,this.breath=4,this.inn=!1,this.pace=0,this.glow.value=0;return}if(this.state===`watch`){let a=this.p,l=this.walked;if(this.there===null){let t=v4.z-this.z,r=f4(Math.sin(s*1.15+.5*Math.sin(s*.47)),-.45,.15),o=Math.min(.95,.22+t*.35)*r;this.z=Math.min(v4.z,this.z+o*e),this.walked+=o*e;let l=Math.floor(this.walked/.55);l!==this.n&&(this.n=l,i?.bare(a.copy(c.position),.5)),t<.02&&(this.there=s);let u=f4(this.z,v4.z-2.4,v4.z),d=p4(this.lane(n,this.z),v4.x,u);this.x+=d4(d-this.x,-.5*e,.5*e)}else this.x+=d4(v4.x-this.x,-.1*e,.1*e);this.pace+=(Math.min(1,(this.walked-l)/e/.6)-this.pace)*Math.min(1,e*5),this.moves.pose(s*.7,{stoop:y4,stir:.5,run:.42*this.pace,step:this.walked/.55*Math.PI});let u=this.walked/.55*Math.PI,d=this.there===null?1:Math.exp(-(s-this.there)*1.5);c.position.set(this.x+.035*d*Math.sin(u),n.sample(n.floor,this.x,this.z)+.022*d*Math.abs(Math.cos(u)),this.z),this.glow.value=b4*f4(s,0,2.5)*p4(.42,1,f4(this.z,S4,v4.z))*(.72+.28*Math.sin(s*.23-.6)),c.rotation.y=Math.atan2(r.position.x-c.position.x,r.position.z-c.position.z)+.03*Math.sin(s*.31);let f=Math.exp(-60*(s%11.3-7)**2);this.q.setFromEuler(this.e.set(.05*Math.sin(s*.43+1)+.03*f,.07*Math.sin(s*.27),.17*Math.sin(s*.36)+.05*Math.sin(s*.83+2)+.07*f)),this.head.quaternion.copy(this.rest).multiply(this.q);let p=.5+.5*Math.sin(s*.95+1.4*Math.sin(s*.37));if(this.mouth(.97-.62*p*p*(.78+.22*Math.sin(s*.21+1))),s>this.breath){this.inn=!this.inn;let e=this.inn?m4(1.1,1.4):m4(1.7,2.2);this.breath=s+e+(this.inn?m4(.15,.4):m4(.7,1.5)),i?.rasp(a.copy(c.position).setY(1.5),(this.inn?.6:1)*x4*m4(.85,1.1),e)}if(t.on&&t.level>.25){this.go(`flee`,t),s4(t),this.n=0,this.v=0;for(let e of this.cloth){let t=e.userData.base;t.r>.02?e.color.copy(t).multiplyScalar(2.2):e.color.setRGB(.95,.88,.78).multiplyScalar(t.r>.001?.07:.03)}i?.rasp(a.copy(c.position).setY(1.5),1.3),t.glitch=Math.max(t.glitch,.25)}else t.safe&&o.state===`idle`||(this.go(`leave`,t),this.from=this.glow.value);return}if(this.state===`leave`){let n=f4(s,0,t.safe?4:.8);this.glow.value=this.from*(1-n),c.position.z-=e*.9*f4(s,0,.8),n===1&&(c.visible=!1,this.state=`done`);return}if(this.glow.value*=Math.exp(-e*5),this.mouth(p4(.25,.9,d4(s-.5,0,1))),s<.16)return;this.v=Math.min(8.6,this.v+e*26);let l=c.position.z-this.v*e,u=c.position.x+d4(this.lane(n,l-.8)-c.position.x,-2.6*e,2.6*e),d=Math.atan2(u-c.position.x,l-c.position.z),f=f4(s,.16,.34);c.position.set(u,n.sample(n.floor,u,l)+.03*Math.abs(Math.sin(s*15)),l),this.moves.pose(s,{stoop:y4*(1-.6*f),run:f,crouch:.12*f,step:s*Math.PI/.14}),c.rotation.set(.04*f,p4(0,d<0?d:d-Math.PI*2,f),.05*Math.sin(s*15));let p=Math.floor((s-.16)/.14);p!==this.n&&(this.n=p,i?.bare(c.position,1.5)),l<-15&&(c.visible=!1,this.state=`done`,this.log.push([`gone`,+t.rec.toFixed(1)]))}};new Int32Array(new Float64Array(1).buffer);function w4(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var T4=class extends lm{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new a3(e)}),this.register(function(e){return new o3(e)}),this.register(function(e){return new s3(e)}),this.register(function(e){return new g3(e)}),this.register(function(e){return new _3(e)}),this.register(function(e){return new v3(e)}),this.register(function(e){return new l3(e)}),this.register(function(e){return new u3(e)}),this.register(function(e){return new d3(e)}),this.register(function(e){return new f3(e)}),this.register(function(e){return new i3(e)}),this.register(function(e){return new p3(e)}),this.register(function(e){return new c3(e)}),this.register(function(e){return new h3(e)}),this.register(function(e){return new m3(e)}),this.register(function(e){return new n3(e)}),this.register(function(e){return new y3(e,t3.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new y3(e,t3.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new b3(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=uh.extractUrlBase(e);a=uh.resolveURL(t,this.path)}else a=uh.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new fm(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===x3){try{a[t3.KHR_BINARY_GLTF]=new w3(e)}catch(e){r&&r(e);return}i=JSON.parse(a[t3.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new x6(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case t3.KHR_MATERIALS_UNLIT:a[t]=new r3;break;case t3.KHR_DRACO_MESH_COMPRESSION:a[t]=new T3(i,this.dracoLoader);break;case t3.KHR_TEXTURE_TRANSFORM:a[t]=new E3;break;case t3.KHR_MESH_QUANTIZATION:a[t]=new e6;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function E4(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function e3(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var t3={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},n3=class{constructor(e){this.parser=e,this.name=t3.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new J(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],B);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new ch(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new ah(s),o.distance=c;break;case`spot`:o=new rh(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),h6(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},r3=class{constructor(){this.name=t3.KHR_MATERIALS_UNLIT}getMaterialType(){return ys}extendParams(e,t,n){let r=[];e.color=new J(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],B),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,dt))}return Promise.all(r)}},i3=class{constructor(e){this.parser=e,this.name=t3.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=e3(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},a3=class{constructor(e){this.parser=e,this.name=t3.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return e3(this.parser,e,this.name)===null?null:ap}extendMaterialParams(e,t){let n=e3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new W(e,e)}return Promise.all(r)}},o3=class{constructor(e){this.parser=e,this.name=t3.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return e3(this.parser,e,this.name)===null?null:ap}extendMaterialParams(e,t){let n=e3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},s3=class{constructor(e){this.parser=e,this.name=t3.KHR_MATERIALS_DISPERSION}getMaterialType(e){return e3(this.parser,e,this.name)===null?null:ap}extendMaterialParams(e,t){let n=e3(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},c3=class{constructor(e){this.parser=e,this.name=t3.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return e3(this.parser,e,this.name)===null?null:ap}extendMaterialParams(e,t){let n=e3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},l3=class{constructor(e){this.parser=e,this.name=t3.KHR_MATERIALS_SHEEN}getMaterialType(e){return e3(this.parser,e,this.name)===null?null:ap}extendMaterialParams(e,t){let n=e3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new J(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],B)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,dt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},u3=class{constructor(e){this.parser=e,this.name=t3.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return e3(this.parser,e,this.name)===null?null:ap}extendMaterialParams(e,t){let n=e3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},d3=class{constructor(e){this.parser=e,this.name=t3.KHR_MATERIALS_VOLUME}getMaterialType(e){return e3(this.parser,e,this.name)===null?null:ap}extendMaterialParams(e,t){let n=e3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new J().setRGB(i[0],i[1],i[2],B),Promise.all(r)}},f3=class{constructor(e){this.parser=e,this.name=t3.KHR_MATERIALS_IOR}getMaterialType(e){return e3(this.parser,e,this.name)===null?null:ap}extendMaterialParams(e,t){let n=e3(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},p3=class{constructor(e){this.parser=e,this.name=t3.KHR_MATERIALS_SPECULAR}getMaterialType(e){return e3(this.parser,e,this.name)===null?null:ap}extendMaterialParams(e,t){let n=e3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new J().setRGB(i[0],i[1],i[2],B),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,dt)),Promise.all(r)}},m3=class{constructor(e){this.parser=e,this.name=t3.EXT_MATERIALS_BUMP}getMaterialType(e){return e3(this.parser,e,this.name)===null?null:ap}extendMaterialParams(e,t){let n=e3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},h3=class{constructor(e){this.parser=e,this.name=t3.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return e3(this.parser,e,this.name)===null?null:ap}extendMaterialParams(e,t){let n=e3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},g3=class{constructor(e){this.parser=e,this.name=t3.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},_3=class{constructor(e){this.parser=e,this.name=t3.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},v3=class{constructor(e){this.parser=e,this.name=t3.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},y3=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},b3=class{constructor(e){this.name=t3.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==i6.TRIANGLES&&e.mode!==i6.TRIANGLE_STRIP&&e.mode!==i6.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new q,n=new G,a=new dn,s=new G(1,1,1),c=new cl(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new el(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new mo,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new el(t.array,t.itemSize,t.normalized))}si.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},x3=`glTF`,S3=12,C3={JSON:0x4e4f534a,BIN:5130562},w3=class{constructor(e){this.name=t3.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,S3),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==x3)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-S3,i=new DataView(e,S3),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===C3.JSON){let r=new Uint8Array(e,S3+a,t);this.content=n.decode(r)}else if(r===C3.BIN){let n=S3+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},T3=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=t3.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=l6[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=l6[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=a6[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,B,n)})})}},E3=class{constructor(){this.name=t3.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},e6=class{constructor(){this.name=t3.KHR_MESH_QUANTIZATION}},t6=class extends pp{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},n6=new dn,r6=class extends t6{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return n6.fromArray(i).normalize().toArray(i),i}},i6={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},a6={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},o6={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},s6={33071:bu,33648:id,10497:yu},c6={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},l6={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},u6={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},d6={CUBICSPLINE:void 0,LINEAR:at,STEP:it},f6={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function p6(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new ip({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function m6(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function h6(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function g6(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function _6(e){let t,n=e.extensions&&e.extensions[t3.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+v6(n.attributes):e.indices+`:`+v6(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+v6(e.targets[n]);return t}function v6(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function y6(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var b6=new q,x6=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new E4,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new hm(this.options.manager):new ph(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new fm(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return m6(i,a,r),h6(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[t3.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(uh.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=c6[r.type],t=a6[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Ca(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=c6[r.type],o=a6[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new ho(f,u/s),t.cache.add(n,c)),p=new vo(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Ca(f,a,d);if(r.sparse!==void 0){let t=c6.SCALAR,n=a6[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Ca(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=o6[n.magFilter]||1006,t.minFilter=o6[n.minFilter]||1008,t.wrapS=s6[n.wrapS]||1e3,t.wrapT=s6[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new er(e);t.needsUpdate=!0,n(t)}),t.load(uh.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),h6(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[t3.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[t3.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[t3.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new nu,wo.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new hl,wo.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return ip}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[t3.KHR_MATERIALS_UNLIT]){let e=r[t3.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new J(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],B),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,dt)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||f6.OPAQUE;if(l===f6.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===f6.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==ys&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new W(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==ys&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==ys){let e=i.emissiveFactor;o.emissive=new J().setRGB(e[0],e[1],e[2],B)}return i.emissiveTexture!==void 0&&a!==ys&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,dt)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),h6(n,i),t.associations.set(n,{materials:e}),i.extensions&&m6(r,n,i),n})}createUniqueName(e){let t=eg.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[t3.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return S6(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=_6(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[t3.KHR_DRACO_MESH_COMPRESSION]?i(o):S6(new mo,o,t),o.mode===i6.TRIANGLE_STRIP?e=e.then(e=>w4(e,1)):o.mode===i6.TRIANGLE_FAN&&(e=e.then(e=>w4(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?p6(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===i6.TRIANGLES||u.mode===i6.TRIANGLE_STRIP||u.mode===i6.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new xc(l,f):new uc(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===i6.LINES)d=new eu(l,f);else if(u.mode===i6.LINE_STRIP)d=new Cl(l,f);else if(u.mode===i6.LINE_LOOP)d=new tu(l,f);else if(u.mode===i6.POINTS)d=new su(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&g6(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),h6(d,i),u.extensions&&m6(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&m6(r,c[0],i),c[0];let l=new ci;i.extensions&&m6(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new th(un.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new oh(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),h6(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new q;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new Ec(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new im(i,void 0,l);return h6(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,b6)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new G().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new Sc:t.length>1?new ci:t.length===1?t[0]:new si)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),h6(o,i),i.extensions&&m6(n,o,i),i.matrix!==void 0){let e=new q;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new ci;n.name&&(i.name=r.createUniqueName(n.name)),h6(i,n),n.extensions&&m6(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(r2(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof wo||e instanceof er)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(u6[i.path]===u6.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),u6[i.path]){case u6.weights:c=Ep;break;case u6.rotation:c=tm;break;case u6.translation:case u6.scale:c=rm;break;default:c=n.itemSize===1?Ep:rm}let u=r.interpolation===void 0?at:d6[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+u6[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=y6(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof tm?r6:t6)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function S6(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=l6[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return _n.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${_n.workingColorSpace}" not supported.`),h6(e,t),function(e,t,n){let r=t.attributes,i=new ia;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new G(t[0],t[1],t[2]),new G(a[0],a[1],a[2])),e.normalized){let t=y6(a6[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new G,t=new G;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=y6(a6[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new ro;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var C6=class extends mo{constructor(e=new uc,t=new G,n=new hr,r=new G(1,1,1)){super();let i=[],a=[],o=[],s=new G,c=new K().getNormalMatrix(e.matrixWorld),l=new q;l.makeRotationFromEuler(n),l.setPosition(t);let u=new q;u.copy(l).invert(),function(){let t=[],n=new G,c=new G,u=e.geometry,p=u.attributes.position,m=u.attributes.normal;if(u.index!==null){let e=u.index;for(let r=0;r<e.count;r++)n.fromBufferAttribute(p,e.getX(r)),m?(c.fromBufferAttribute(m,e.getX(r)),d(t,n,c)):d(t,n)}else{if(p===void 0)return;for(let e=0;e<p.count;e++)n.fromBufferAttribute(p,e),m?(c.fromBufferAttribute(m,e),d(t,n,c)):d(t,n)}t=f(t,s.set(1,0,0)),t=f(t,s.set(-1,0,0)),t=f(t,s.set(0,1,0)),t=f(t,s.set(0,-1,0)),t=f(t,s.set(0,0,1)),t=f(t,s.set(0,0,-1));for(let e=0;e<t.length;e++){let n=t[e];o.push(.5+n.position.x/r.x,.5+n.position.y/r.y),n.position.applyMatrix4(l),i.push(n.position.x,n.position.y,n.position.z),n.normal!==null&&a.push(n.normal.x,n.normal.y,n.normal.z)}}(),this.setAttribute(`position`,new Ea(i,3)),this.setAttribute(`uv`,new Ea(o,2)),a.length>0&&this.setAttribute(`normal`,new Ea(a,3));function d(t,n,r=null){n.applyMatrix4(e.matrixWorld),n.applyMatrix4(u),r?(r.applyNormalMatrix(c),t.push(new w6(n.clone(),r.clone()))):t.push(new w6(n.clone()))}function f(e,t){let n=[],i=.5*Math.abs(r.dot(t));for(let r=0;r<e.length;r+=3){let a,o,s,c,l=e[r+0].position.dot(t)-i,u=e[r+1].position.dot(t)-i,d=e[r+2].position.dot(t)-i,f=l>0,m=u>0,h=d>0;switch(+!!f+ +!!m+ +!!h){case 0:n.push(e[r]),n.push(e[r+1]),n.push(e[r+2]);break;case 1:if(f&&(a=e[r+1],o=e[r+2],s=p(e[r],a,t,i),c=p(e[r],o,t,i)),m){a=e[r],o=e[r+2],s=p(e[r+1],a,t,i),c=p(e[r+1],o,t,i),n.push(s),n.push(o.clone()),n.push(a.clone()),n.push(o.clone()),n.push(s.clone()),n.push(c);break}h&&(a=e[r],o=e[r+1],s=p(e[r+2],a,t,i),c=p(e[r+2],o,t,i)),n.push(a.clone()),n.push(o.clone()),n.push(s),n.push(c),n.push(s.clone()),n.push(o.clone());break;case 2:f||(a=e[r].clone(),o=p(a,e[r+1],t,i),s=p(a,e[r+2],t,i),n.push(a),n.push(o),n.push(s)),m||(a=e[r+1].clone(),o=p(a,e[r+2],t,i),s=p(a,e[r],t,i),n.push(a),n.push(o),n.push(s)),h||(a=e[r+2].clone(),o=p(a,e[r],t,i),s=p(a,e[r+1],t,i),n.push(a),n.push(o),n.push(s))}}return n}function p(e,t,n,r){let i=e.position.dot(n)-r,a=i/(i-(t.position.dot(n)-r)),o=new G(e.position.x+a*(t.position.x-e.position.x),e.position.y+a*(t.position.y-e.position.y),e.position.z+a*(t.position.z-e.position.z)),s=null;return e.normal!==null&&t.normal!==null&&(s=new G(e.normal.x+a*(t.normal.x-e.normal.x),e.normal.y+a*(t.normal.y-e.normal.y),e.normal.z+a*(t.normal.z-e.normal.z))),new w6(o,s)}}},w6=class{constructor(e,t=null){this.position=e,this.normal=t}clone(){let e=this.position.clone(),t=this.normal===null?null:this.normal.clone();return new this.constructor(e,t)}},T6={x:-55.45,z:-48.75,turn:.75,way:.25},E6=507,eb=.33,tb=.2,nb=document.documentElement.classList,rb=()=>nb.contains(`touch`),ib=e=>document.getElementById(e),ab=()=>{let e=new Date;return e.setDate(e.getDate()-2),e},ob=[{who:`Maya ♥`,at:`11:47 PM`,msgs:[[`out`,`4:20 PM`,`#maya`,9],[`out`,`4:20 PM`,`New favorite`,9],[`in`,`4:22 PM`,`My eyes are closed!! Delete it`,9],[`out`,`4:23 PM`,`Never`,9],[`in`,`8:15 PM`,`Couch shopping on your next day off. You promised`,2],[`out`,`8:16 PM`,`I remember promising nothing`,2],[`in`,`8:16 PM`,`I have it in writing`,2],[`out`,`8:21 PM`,`Fine. But not another beige one`,2],[`in`,`1:12 PM`,`I can’t believe you made THAT one your background`],[`out`,`1:13 PM`,`It’s my favorite picture of you`],[`in`,`1:15 PM`,`I look like a dork`],[`out`,`1:15 PM`,`My dork`],[`in`,`1:21 PM`,`So where are you off to?`],[`out`,`1:24 PM`,`Patient Annie. Just going to look around`],[`in`,`1:24 PM`,`Who’s Annie??`],[`out`,`1:25 PM`,`It’s a mine lol. An old silver mine near Leadville`],[`in`,`1:25 PM`,`By yourself??`],[`out`,`1:26 PM`,`An hour, tops. Home for dinner, promise`],[`out`,`2:07 PM`,`#cabin`],[`out`,`2:07 PM`,`Found us a house`],[`in`,`2:08 PM`,`Does it have a dishwasher`],[`out`,`2:08 PM`,`You’re texting him`],[`in`,`2:09 PM`,`Sold`],[`new`,`7:20 PM`,`Are you on your way?`],[`new`,`7:56 PM`,`It’s getting cold. I made the thing you like`],[`new`,`8:41 PM`,`Casey?`],[`new`,`9:30 PM`,`I’m not mad. Just call me`],[`new`,`10:14 PM`,`I called your mom. She hasn’t heard from you either`],[`new`,`11:02 PM`,`Please pick up. Please`],[`new`,`11:47 PM`,`I left the porch light on`],[`fail`,`11:58 PM`,`I love you. I should have just come home`]]},{who:`Mom`,at:`11:36 PM`,msgs:[[`in`,`10:05 AM`,`Are you two still coming for lunch next week?`],[`out`,`10:31 AM`,`Wouldn’t miss it`],[`in`,`10:32 AM`,`That’s my boy. Dad bought too much food again`],[`new`,`10:22 PM`,`Maya just called. Call me the minute you see this, honey`],[`new`,`10:51 PM`,`Dad is driving up to Leadville to look for you`],[`new`,`11:36 PM`,`He found your car. Where are you, sweetheart?`]]},{who:`Nora`,at:`11:09 PM`,msgs:[[`in`,`5:30 PM`,`Can you two still watch Biscuit while I’m away?`,4],[`out`,`5:41 PM`,`Obviously. He likes me better anyway`,4],[`in`,`5:42 PM`,`He likes your couch better`,4],[`in`,`11:15 AM`,`Dropped him off with Maya. He’s already asleep on your side of the bed`],[`out`,`11:20 AM`,`Tell him I’ll be back for dinner`],[`new`,`11:08 PM`,`Maya says Biscuit won’t move from the front door`],[`new`,`11:09 PM`,`Call me. Doesn’t matter how late`]]},{who:`Theo`,at:`10:40 PM`,msgs:[[`out`,`7:41 PM`,`#survey`,3],[`out`,`7:42 PM`,`Found it on an old survey map. Patient Annie, up in the Sawatch Range. Dug in 1879. My grandpa used to talk about it`,3],[`in`,`7:44 PM`,`The one up Halfmoon Creek? Isn’t it gated off`,3],[`out`,`7:45 PM`,`The gate is mostly rust`,3],[`in`,`7:45 PM`,`lol ok I’m in`,3],[`out`,`7:50 PM`,`#map`,3],[`out`,`7:51 PM`,`X is the mine. Park at the North Halfmoon trailhead, then it’s half an hour up the trail`,3],[`in`,`7:52 PM`,`Dibs on the good flashlight`,3],[`out`,`9:10 PM`,`Still on for tomorrow? Leaving after lunch`,1],[`in`,`9:26 PM`,`Yep. I’ll bring sandwiches`,1],[`out`,`9:27 PM`,`Hero`,1],[`in`,`1:40 PM`,`Can’t make it today, stuck at work. Don’t go in without me`],[`out`,`1:44 PM`,`Too late lol. I’ll send pics`],[`out`,`2:03 PM`,`#valley`],[`in`,`2:05 PM`,`I hate my job`],[`out`,`2:10 PM`,`#trail`],[`in`,`2:12 PM`,`Ugh. Ok text me when you’re back at the car`],[`fail`,`2:28 PM`,`#mill`],[`new`,`9:58 PM`,`Dude, Maya’s really worried. Call her back`],[`new`,`10:40 PM`,`I should have gone with you`]]},{who:`Jess’s birthday 🎂`,at:`10:02 PM`,msgs:[[`in`,`6:02 PM`,`Ok it’s official, my place next week, 8ish. Bring snacks. No gifts`,2,`Jess`],[`in`,`6:03 PM`,`So, gifts`,2,`Priya`],[`in`,`6:03 PM`,`Priya no`,2,`Jess`],[`out`,`6:10 PM`,`Maya’s making the dip`,2],[`in`,`6:11 PM`,`THE dip??`,2,`Priya`],[`in`,`6:14 PM`,`I am only coming for the dip`,2,`Theo`],[`in`,`12:31 PM`,`Casey you’re on playlist duty`,0,`Jess`],[`out`,`12:40 PM`,`Dangerous choice`],[`in`,`12:41 PM`,`No ten minute drum solos`,0,`Jess`],[`out`,`12:41 PM`,`I can’t promise that`],[`new`,`9:12 PM`,`Casey, has anyone heard from you today?`,0,`Jess`],[`new`,`10:02 PM`,`Maya says he’s not answering her either`,0,`Priya`],[`new`,`10:02 PM`,`Please just text one of us`,0,`Priya`]]},{who:`Lakeside Dental`,at:`10:00 AM`,msgs:[[`in`,`10:00 AM`,`Reminder: Casey, your cleaning is tomorrow at 9:00 AM. Reply C to confirm.`],[`out`,`10:03 AM`,`C`],[`in`,`10:03 AM`,`Thank you! See you tomorrow.`]]},{who:`Dana (work)`,at:`4:55 PM`,msgs:[[`in`,`4:48 PM`,`Any chance you can swap shifts with me next week?`,1],[`out`,`4:52 PM`,`Sure. You owe me a coffee`,1],[`in`,`4:55 PM`,`I owe you like six coffees`,1]]}],sb=[[`Mom`,`11:55 PM`],[`Maya ♥`,`11:51 PM`,3],[`Mom`,`11:20 PM`,2],[`Maya ♥`,`10:58 PM`,2],[`Theo`,`10:38 PM`],[`Mom`,`10:21 PM`,2],[`Maya ♥`,`10:10 PM`],[`Theo`,`9:57 PM`],[`Maya ♥`,`9:28 PM`,2],[`Maya ♥`,`8:40 PM`],[`Maya ♥`,`7:54 PM`]],cb=[[`eyes`,`11:49 PM`,`A dark tunnel with two small lights in it`],[`tunnel`,`2:58 PM`,`The first tunnel, lit by a phone flash`],[`entrance`,`2:36 PM`,`A rusted gate across the mine entrance, with a rotting board hanging from one wire that reads Patient Annie, Sawatch Range, Est. 1879`],[`mill`,`2:27 PM`,`Looking up at a tall, broken timber mine building`],[`trail`,`2:09 PM`,`A stony path leading up toward a dark mountain`],[`cabin`,`2:06 PM`,`An old log cabin at the edge of the pines, beside a heap of fallen timber`],[`valley`,`2:02 PM`,`A wide green valley between bare mountains, under heavy cloud`],[`article`,`Five days ago`,`A screenshot of an online encyclopedia article. Patient Annie is an abandoned silver mine near Leadville, Colorado. It closed in 1957 after four miners disappeared underground. It was named by Josiah Harrow for his wife, Annie, who walked into the mine in the winter of 1880 and was not seen again. At least six people have been reported missing near the mine since it closed`],[`map`,`Five days ago`,`An old folded map of Halfmoon Creek and the Sawatch Range. A dashed trail climbs from the trailhead to a red X on the slope below Mt. Massive`],[`survey`,`Six days ago`,`An old government survey map of the mountains west of Leadville, with a slope below Mt. Massive circled in red pencil`],[`page`,`Six days ago`,`A typewritten letter on folded, yellowed paper. Nov. 3, 1991 Dear Carol, You asked me at Easter about the mine and I didnt give you much of an answer. Your mother never liked me talking about it at the table. I hired on at Patient Annie in April of 57, $2.10 an hour, mostly mucking, and driving the loader when Ed Sipes was too drunk to. It was a wet mine and cold but I have had worse jobs. That August they shot a round on the lower level and it opened into a natural cave, which nobody knew what to do about, and after that fellows started losing things. Gloves, a good lamp, somebodys lunch. We figured it was Ed. Walt Pruitt claimed he saw a lady back in there with long black hair and you can guess the kind of jokes he got for that. I was down to work the 12th of October but I had a tooth pulled and Walt took my shift. The rest was in the papers. I dont think they printed that the table in the dry was laid for four, plates and all, when those boys ate out of a pail same as everybody. I helped look for them. The last night I was the one on the rope and I heard Walt calling me, plain as day, and I told the foreman and he had them haul me up and that was the end of it. I was sore at that foreman for years. But you never met Walt, he had a terrible stammer, it took him three tries to say good morning. I think about that more than I would like. Come up for Thanksgiving if the pass is open. I have your mothers roaster if you want it. Signed, Dad`],[`maya`,`Eleven days ago`,`A young woman in a teal jacket, eyes closed, arms thrown wide`],[`party`,`Three weeks ago`,`A crowd of friends at a party, pulling poses with drinks in hand`],[`tongues`,`Five weeks ago`,`Three friends squeezed together in the dark, two with their tongues out`]],lb=(e,t,n)=>{let r=document.createElement(e);return t&&(r.className=t),n!==void 0&&(r.textContent=n),r},ub=(e,t,n)=>{let r=lb(`button`,e,t);return r.type=`button`,r.onclick=n,r},db=class{constructor(e,t,{code:n,base:r,onClose:i}){this.code=n,this.base=r,this.onClose=i,this.has=this.open=this.unlocked=this.dead=!1,this.left=E6,this.typed=``,this.note=0,this.log=[],this.box=ib(`phone`),this.view=ib(`pview`),this.prompt=ib(`prompt`),this.say=ib(`note`),this.key=ib(`tphone`),this.hint=ib(`phint`),rb()&&(this.hint.textContent=`Tap the phone button for phone`),this.box.style.setProperty(`--wall`,`url("${new URL(r+`assets/phone/maya.jpg`,document.baseURI).href}")`),this.day=ab(),this.at=new G(T6.x,t.sample(t.floor,T6.x,T6.z),T6.z);let a=new pd,o=.011;a.moveTo(-.0265,-.0775),a.lineTo(.0265,-.0775),a.absarc(.0265,-.0665,o,-Math.PI/2,0),a.lineTo(.0375,.0665),a.absarc(.0265,.0665,o,0,Math.PI/2),a.lineTo(-.0265,.0775),a.absarc(-.0265,.0665,o,Math.PI/2,Math.PI),a.lineTo(-.0375,-.0665),a.absarc(-.0265,-.0665,o,Math.PI,Math.PI*1.5);let s=this.model=new ci,c=new ip({color:461584,roughness:.42,metalness:.1}),l=new ip({color:329223,roughness:.15}),u=new uc(new vf(a,{depth:.006,bevelEnabled:!0,bevelSize:.0012,bevelThickness:.0012,bevelSegments:2}),c);u.castShadow=u.receiveShadow=!0,s.add(u);for(let e of[.06,.041]){let t=new uc(new gu(.0072,.0072,.0022,20).rotateX(Math.PI/2),l);t.position.set(-.021,e,.008),s.add(t)}let d=new uc(new hu(.0042,14),new ys({color:new J(9,9.6,10)}));d.position.set(-.003,.058,.0078),s.add(d);let f=document.createElement(`canvas`);f.width=f.height=64;{let e=f.getContext(`2d`),t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,`rgba(255,255,255,1)`),t.addColorStop(.12,`rgba(230,240,255,.55)`),t.addColorStop(.4,`rgba(200,220,255,.10)`),t.addColorStop(1,`rgba(200,220,255,0)`),e.fillStyle=t,e.fillRect(0,0,64,64)}let p=new fs(new To({map:new uu(f),blending:2,depthWrite:!1,color:new J(2.4,2.6,2.8)}));p.scale.setScalar(.42),p.position.set(-.003,.058,.07),s.add(p),s.rotation.set(-Math.PI/2+.05,.04,T6.turn),s.position.copy(this.at),s.position.y+=.006,this.light=new ah(0xeef3ff,1,4.6,1.7),this.light.position.set(this.at.x,this.at.y+1.15,this.at.z),this.prompt.onclick=()=>this.take(),this.key.onclick=()=>this.toggle(),ib(`pshut`).onclick=()=>this.close(),function(e){let t=e.getContext(`2d`),n=()=>{let n=e.getBoundingClientRect(),r=e.offsetWidth,i=e.offsetHeight,a=Math.min(3,devicePixelRatio||1);if(!r||!i||!n.width)return;e.width=Math.round(r*a),e.height=Math.round(i*a),t.setTransform(a,0,0,a,0,0),t.clearRect(0,0,r,i),t.lineCap=`round`,t.lineJoin=`round`;let o=7717,s=()=>((o=o*16807%0x7fffffff)-1)/0x7ffffffe,c=(e,t)=>e+s()*(t-e),l=r*.86,u=i*.17,d=Math.hypot(r,i),f=[],p=[],m=(e,t,n,a,o,s)=>{let l=[[e,t]],u=0;for(;u<a;){let o=c(.05,.13)*r*(1+u/a);if(n+=c(-s,s),e+=Math.cos(n)*o,t+=Math.sin(n)*o,u+=o,l.push([e,t]),e<-4||t<-4||e>r+4||t>i+4)break}return f.push({p:l,wide:o}),l};[-2.75,-1.95,-1.1,-.2,.75,1.45,1.95,2.35,2.85].forEach((e,t)=>p.push(m(l+c(-3,3),u+c(-3,3),e+c(-.08,.08),d*[.4,1,1,1,1,.5,1,.75,.42][t],[1.7,1.5,1.6,1.8,1.7,1.5,2.2,1.9,1.6][t],.17)));for(let[e,t,n,r]of[[6,3,2.75,.3],[7,3,1.75,.34],[4,2,1.7,.2],[1,1,-2.5,.16]]){let i=p[e][Math.min(t,p[e].length-1)];m(i[0],i[1],n,d*r,1.2,.2)}for(let[e,t,n]of[[.075,0,8],[.17,4,8],[.31,5,7]])for(let i=t;i<n;i++){if(e>.1&&s()<.25)continue;let t=t=>{let n=e*r*c(.85,1.2);for(let e=1;e<t.length;e++){let r=Math.hypot(t[e][0]-t[e-1][0],t[e][1]-t[e-1][1]);if(n<=r)return[t[e-1][0]+(t[e][0]-t[e-1][0])*n/r,t[e-1][1]+(t[e][1]-t[e-1][1])*n/r];n-=r}return t[t.length-1]},n=t(p[i]),a=t(p[i+1]);f.push({p:[n,[(n[0]+a[0])/2+c(-3,3),(n[1]+a[1])/2+c(-3,3)],a],wide:1.3})}for(let e=0;e<p.length-1;e++){let n=p[e],r=p[e+1],i=c(-1,1),a=t.createLinearGradient(l,u,n[n.length-1][0],n[n.length-1][1]);a.addColorStop(0,i>0?`rgba(225,236,250,${.13*i})`:`rgba(0,3,8,${-.24*i})`),a.addColorStop(1,`rgba(120,130,140,0)`),t.fillStyle=a,t.beginPath(),n.forEach((e,n)=>t[n?`lineTo`:`moveTo`](e[0],e[1])),[...r].reverse().forEach(e=>t.lineTo(e[0],e[1])),t.fill()}let h=e=>{for(let t of f){let n=0,r=t.p.slice(1).reduce((e,n,r)=>e+Math.hypot(n[0]-t.p[r][0],n[1]-t.p[r][1]),0);for(let i=1;i<t.p.length;i++){let[a,o]=t.p[i-1],[s,c]=t.p[i],l=Math.hypot(s-a,c-o)||1,u=n/r;n+=l,e(a,o,s,c,-(c-o)/l,(s-a)/l,t.wide*(1-.5*u))}}},g=(e,n,r,i,a,o,s,c)=>{t.strokeStyle=c,t.lineWidth=s,t.beginPath(),t.moveTo(e+a,n+o),t.lineTo(r+a,i+o),t.stroke()};t.save(),t.filter=`blur(1.1px)`,h((e,t,n,r,i,a,o)=>g(e,t,n,r,1.3,2.1,o*1.5,`rgba(0,0,0,.42)`)),t.restore(),h((e,t,n,r,i,a,o)=>{let l=i*-.55+a*-.83,u=o*.55,d=Math.sign(l)||1,f=Math.abs(l);g(e,t,n,r,-i*u*d,-a*u*d,o*.8,`rgba(236,244,255,${.16+.5*f})`),g(e,t,n,r,i*u*d,a*u*d,o*.8,`rgba(2,5,9,${.35+.3*f})`),g(e,t,n,r,0,0,o*.45,`rgba(10,15,20,.75)`);for(let o=0;o<2;o++)if(s()<.5){let o=c(0,.8),s=o+c(.04,.18),l=u*1.25;g(e+(n-e)*o,t+(r-t)*o,e+(n-e)*s,t+(r-t)*s,-i*l*d,-a*l*d,.7,`rgba(255,255,255,${.35+.5*f})`)}});for(let e=0;e<26;e++){let e=c(0,6.283),n=Math.abs(c(-1,1))*c(.2,1)*r*.05,i=c(1.2,4.4),a=l+Math.cos(e)*n,o=u+Math.sin(e)*n,d=3+(s()*2|0),f=[];for(let t=0;t<d;t++){let n=e+(t+c(-.25,.25))/d*6.283;f.push([a+Math.cos(n)*i,o+Math.sin(n)*i])}let p=(e,n)=>{t.beginPath(),f.forEach((r,i)=>t[i?`lineTo`:`moveTo`](r[0]+e,r[1]+n)),t.closePath()};p(.8,1.3),t.fillStyle=`rgba(0,0,0,.45)`,t.fill(),p(0,0);let m=s();t.fillStyle=m<.35?`rgba(6,9,13,.85)`:`rgba(${200+40*m},${210+38*m},${222+30*m},${.14+.4*m})`,t.fill(),t.strokeStyle=`rgba(240,247,255,.38)`,t.lineWidth=.5,t.stroke()}};new ResizeObserver(n).observe(e),n()}(this.box.querySelector(`.crack`)),this.box.addEventListener(`pointerdown`,e=>e.stopPropagation())}within(e){let t=this.at.x-e.pos.x,n=this.at.z-e.pos.z,r=Math.hypot(t,n);return r<1.35&&(r<.5||(-Math.sin(e.yaw)*t-Math.cos(e.yaw)*n)/r>.45)}tell(e,t=4){this.say.textContent=e,this.say.hidden=!1,this.note=t}buzz(e=1){if(rb())try{navigator.vibrate?.([160,60,160])}catch{}let t=this.sound;if(t)for(let n of[0,.22])t.burst(t.at(null,.05),{f:165,type:`lowpass`,q:5,g:.5*e,a:.01,d:.16,delay:n}),t.burst(t.at(null,.05),{f:330,q:7,g:.22*e,a:.01,d:.15,delay:n})}tick(){let e=this.sound;e&&e.burst(e.at(null,.02),{f:1900,q:1.2,g:.1,a:.001,d:.022})}take(){if(this.has||!this.ready||!this.S)return;let e=this.S;this.has=!0,this.model.visible=!1,this.prompt.hidden=!0,this.key.hidden=!1,this.lamp(!0),this.log.push([`taken`,+e.time.toFixed(1)]),this.sound?.hit(this.sound.at(null,.2),`grit`,.4),this.show(),this.inhand||this.tell(`Its light still works`,4)}lamp(e){let t=this.S;t&&e!==!!t.pale&&(!e||this.has&&!this.dead)&&(t.pale=e,t.dip=null,t.nextDip=Math.max(t.nextDip,t.time+6),e?(t.own=t.on&&t.batt>0,t.on=!0):t.on=t.own&&t.batt>0,this.log.push([e?`light on`:`light off`,+t.time.toFixed(1)]),this.pills())}flip(){this.dead||this.busy||(this.tick(),this.lamp(!this.S.pale))}pills(){for(let e of this.view.querySelectorAll(`.lamp`))e.setAttribute(`aria-pressed`,!!this.S.pale),e.lastChild.textContent=this.S.pale?`Flashlight on`:`Flashlight off`}pill(){let e=ub(`lamp`,``,()=>this.flip());return e.append(lb(`i`),lb(`span`,``,this.S.pale?`Flashlight on`:`Flashlight off`)),e.setAttribute(`aria-pressed`,!!this.S.pale),e}toggle(){this.open?this.close():this.show()}show(){!this.has||this.dead||this.open||this.S?.playing===!1||this.busy||(this.open=!0,this.hold(),this.box.hidden=!1,this.inhand&&nb.add(`holding`),this.typed=``,document.pointerLockElement&&document.exitPointerLock(),this.go(this.unlocked?`home`:`lock`),this.buzz(.7))}close(e){this.open&&(this.open=!1,this.box.hidden=!0,this.busy||nb.remove(`holding`),e||this.onClose?.())}hold(){this.inhand=rb()&&Math.min(innerWidth,innerHeight)<600,nb.toggle(`inhand`,this.inhand),this.inhand&&(nb.toggle(`flip`,screen.orientation?.type===`landscape-secondary`||window.orientation===-90),this.box.style.transform=``)}press(e){return this.open?e.code===`Escape`||e.code===`KeyP`?(e.code===`Escape`&&this.back?this.back():this.close(),!0):/^[0-9]$/.test(e.key)&&!this.unlocked?(this.page===`lock`&&this.go(`pad`),this.digit(e.key),!0):e.code===`KeyF`?(e.repeat||this.flip(),!0):e.code===`Backspace`&&this.page===`pad`&&(this.typed=this.typed.slice(0,-1),this.dots(),!0):!1}digit(e){if(this.typed.length>3||(this.typed+=e,this.tick(),this.dots(),this.typed.length<4))return;let t=this.typed===this.code;this.log.push([t?`unlocked`:`wrong code`,+this.S.time.toFixed(1)]),setTimeout(()=>{if(this.open&&!this.dead){if(t)this.unlocked=!0,this.go(`home`);else{this.typed=``,this.dots(),this.head.textContent=`Wrong passcode`;let e=this.pips;e.classList.remove(`no`),e.offsetWidth,e.classList.add(`no`),this.buzz()}}},190)}dots(){[...this.pips.children].forEach((e,t)=>e.classList.toggle(`on`,t<this.typed.length))}go(e,t){this.page=e,this.back=null,this.view.className=e,this.view.replaceChildren(...this[e](t)),this.view.scrollTop=0,this.clock()}bar(e,t){this.back=t;let n=lb(`header`);return n.append(ub(`up`,`‹ Back`,()=>{this.tick(),t()}),lb(`b`,``,e)),n}clock(){let e=new Date;ib(`ptime`).textContent=e.toLocaleTimeString(`en-US`,{hour:`numeric`,minute:`2-digit`}).replace(/ [AP]M/,``),this.mins=e.getMinutes()}lock(){let e=new Date,t=lb(`div`,`big`,e.toLocaleTimeString(`en-US`,{hour:`numeric`,minute:`2-digit`}).replace(/ [AP]M/,``)),n=lb(`div`,`date`,e.toLocaleDateString(`en-US`,{weekday:`long`,month:`long`,day:`numeric`})),r=(e,t,n=``)=>{let r=lb(`div`,`card `+n);return r.append(lb(`b`,``,e),lb(`span`,``,t)),r},i=ob.reduce((e,t)=>e+t.msgs.filter(e=>e[0]===`new`).length,0);return[n,t,r(`Battery low`,`${this.percent()}% remaining`,`low`),r(`Phone`,`17 missed calls`),r(`Messages`,`${i} new messages`),this.pill(),ub(`unlock`,`Tap to unlock`,()=>{this.tick(),this.go(`pad`)})]}pad(){this.typed=``,this.head=lb(`p`,``,`Enter passcode`),this.pips=lb(`div`,`pips`);for(let e=0;e<4;e++)this.pips.append(lb(`i`));let e=lb(`div`,`keys4`);for(let t of`123456789`)e.append(ub(``,t,()=>this.digit(t)));return e.append(ub(`small`,`Emergency`,()=>{this.tick(),this.head.textContent=`No service`}),ub(``,`0`,()=>this.digit(`0`)),ub(`small`,`Delete`,()=>{this.tick(),this.typed=this.typed.slice(0,-1),this.dots()})),this.back=()=>this.go(`lock`),[this.head,this.pips,e]}home(){let e=(e,t,n,r)=>{let i=ub(`app `+t,``,()=>{this.tick(),this.go(r)}),a=lb(`i`);return n&&a.append(lb(`em`,``,n)),i.append(a,lb(`span`,``,e)),i},t=lb(`div`,`apps`),n=ob.reduce((e,t)=>e+(t.read?0:t.msgs.filter(e=>e[0]===`new`).length),0);return t.append(e(`Phone`,`call`,this.seenCalls?0:17,`calls`),e(`Messages`,`msg`,n,`chats`),e(`Photos`,`pic`,0,`photos`)),[this.pill(),t]}when(e=0){let t=new Date(this.day);return t.setDate(t.getDate()-e),t.toLocaleDateString(`en-US`,e>6?{month:`long`,day:`numeric`}:{weekday:`long`})}calls(){this.seenCalls=!0;let e=lb(`ul`);for(let[t,n,r]of sb){let i=lb(`li`),a=lb(`div`);a.append(lb(`b`,`miss`,r?`${t} (${r})`:t),lb(`span`,``,`Missed call`)),i.append(a,lb(`time`,``,n)),e.append(i)}return[this.bar(`17 missed calls`,()=>this.go(`home`)),lb(`p`,`day`,this.when()),e]}chats(){let e=lb(`ul`);for(let t of ob){let n=lb(`li`),r=ub(`row`,``,()=>{this.tick(),this.go(`chat`,t)}),i=lb(`div`),a=t.msgs.filter(e=>e[0]!==`fail`).at(-1);i.append(lb(`b`,t.read||a[0]!==`new`?``:`unread`,t.who),lb(`span`,``,(a[4]?a[4]+`: `:``)+(a[2][0]===`#`?`Photo`:a[2]))),r.append(i,lb(`time`,``,a[3]?this.when(a[3]):t.at)),n.append(r),e.append(n)}return[this.bar(`Messages`,()=>this.go(`home`)),e]}chat(e){e.read=!0;let t=lb(`div`,`talk`),n=-99,r=-1,i=``,a=e=>{let[t,n]=e.split(/[: ]/).map(Number);return(t%12+(e.endsWith(`PM`)?12:0))*60+n};for(let[o,s,c,l=0,u=``]of e.msgs){l!==r&&(t.append(lb(`p`,`day`,this.when(l))),r=l,n=-99,i=``),a(s)-n>10&&t.append(lb(`p`,`at`,s)),n=a(s),u&&u!==i&&t.append(lb(`p`,`from`,u)),i=u;let d=o===`in`||o===`new`?`in`:`out`;t.append(c[0]===`#`?this.sent(c.slice(1),d,e):lb(`p`,d,c)),o===`fail`&&t.append(lb(`p`,`fail`,`Not delivered`))}let o=e.msgs.find(e=>e[0]===`new`),s=o&&[...t.children].find(e=>e.textContent===o[2]);return setTimeout(()=>{if(this.page!==`chat`)return;let t=e.top;e.top=void 0,this.view.scrollTop=t===void 0?s?Math.max(0,s.offsetTop-120):9999:t},0),[this.bar(e.who,()=>this.go(`chats`)),t]}sent(e,t,n){let r=cb.findIndex(t=>t[0]===e),i=ub(t+` sent`+(e===`valley`?` wide`:``),void 0,()=>{this.tick(),n.top=this.view.scrollTop,this.go(`photo`,[r,n])});return i.append(this.pic(cb[r])),i}pic([e,,t]){let n=new Image;return n.alt=t,n.src=`${this.base}assets/phone/${e}.jpg`,n.draggable=!1,n}photos(){let e=lb(`div`,`grid`);return cb.forEach((t,n)=>{let r=ub(``,``,()=>{this.tick(),this.go(`photo`,n)});r.append(this.pic(t)),e.append(r)}),[this.bar(`Photos`,()=>this.go(`home`)),e]}photo(e){let[t,n]=Array.isArray(e)?e:[e],r=cb[t],i=lb(`nav`),a=(e,n,r)=>{let i=ub(``,n,()=>{this.tick(),this.go(`photo`,t+e)});return i.setAttribute(`aria-label`,r),i.disabled=!cb[t+e],i},o=lb(`span`,``,/PM$/.test(r[1])?`${this.when()}, ${r[1]}`:r[1]);return i.append(...n?[o]:[a(-1,`‹`,`Previous photo`),o,a(1,`›`,`Next photo`)]),n&&(i.className=`solo`),(this.looked??=new Set).add(r[0]),[n?this.bar(n.who,()=>this.go(`chat`,n)):this.bar(`Photos`,()=>this.go(`photos`)),this.zoom(r),i]}zoom(e){let t=ub(`zoom`,void 0,e=>{let n=t.getBoundingClientRect(),r=e.detail?(e.clientX-n.left)/n.width:.5,i=e.detail?(e.clientY-n.top)/n.height:0;this.tick();let a=t.classList.toggle(`in`);t.setAttribute(`aria-label`,a?`Zoom out`:`Zoom in`),a&&(t.scrollLeft=(t.scrollWidth-t.clientWidth)*r,t.scrollTop=(t.scrollHeight-t.clientHeight)*i)});return t.append(this.pic(e)),t.onpointermove=e=>{if(e.pointerType!==`mouse`||!t.classList.contains(`in`))return;let n=t.getBoundingClientRect();t.scrollLeft=(t.scrollWidth-t.clientWidth)*(e.clientX-n.left)/n.width,t.scrollTop=(t.scrollHeight-t.clientHeight)*(e.clientY-n.top)/n.height},t}percent(){return Math.max(1,Math.ceil(4*this.left/E6))}update(e,t,n,r,i){this.S=t,this.sound=r,this.busy=i.running&&i.state!==`drained`;let a=!this.has||this.dead||this.open||this.busy;this.hint.hidden!==a&&(this.hint.hidden=a),this.note>0&&(this.note-=e)<=0&&(this.say.hidden=!0);let o=this.light;if(!this.has){let e=Math.hypot(this.at.x-t.pos.x,this.at.z-t.pos.z);this.ready=e<1.35&&this.within(t)&&!i.running,this.prompt.hidden===this.ready&&(this.prompt.hidden=!this.ready),o.intensity=e<14?.8*(Math.sin(t.time*.9)>.985?.35:1):0;return}if(this.busy){this.open&&this.close(!0),this.key.hidden=!0,o.intensity=0;return}if(this.dead){o.intensity=0,this.gone>0&&(this.gone-=e)<=0&&(this.close(),this.key.hidden=!0,this.tell(`The phone is dead`));return}i.state===`drained`?this.warned||(this.warned=!0,this.tell(rb()?`Battery dead. Tap Phone for its light`:`Battery dead. Press P, then F, for the phone’s light`,6)):this.warned=!1,this.left-=e*(1+(t.pale?eb:0)+(this.open?tb:0));let s=this.percent();if(s!==this.shown&&(this.shown=s,ib(`ppct`).textContent=s+`%`),new Date().getMinutes()!==this.mins&&this.clock(),this.left<=0){this.lamp(!1),this.dead=!0,this.gone=this.open?2.4:.1,this.open&&this.go(`flat`),this.buzz(1.2),this.log.push([`flat`,+t.time.toFixed(1)]);return}if(!this.open){o.intensity=0;return}if(o.color.setHex(this.page===`photo`?0xb9c4cc:0xcfdcff),o.intensity=.16,o.position.set(0,-.16,-.42).applyMatrix4(n.matrixWorld),this.hold(),this.inhand)return;let c=t.time;this.box.style.transform=`translate(-50%,-50%) translate(${(Math.sin(c*.9)*3+Math.sin(c*2.3)*1.2).toFixed(1)}px,${(Math.sin(c*1.3+1)*3.5).toFixed(1)}px) rotate(${(-1.2+Math.sin(c*.7)*.5).toFixed(2)}deg)`}flat(){return[lb(`div`,`cell`)]}},fb=e=>e.z<-39.6&&e.x<6.6||e.z<-33&&e.x<-1||e.x<9.2&&e.z>-45.6&&e.z<-41.5,pb={bones:[.92,.84,.69],red:[.74,.29,.16],stope:[.62,.71,.8],pit:[.56,.69,.6],gap:[.76,.64,.52],cabin:[.8,.75,.63],larder:[.6,.51,.42],carts:[.82,.6,.46]},mb=e=>e.flatMap(e=>[-4,4].map(t=>{let n=e.localToWorld(new G(t,0,0));return{x:n.x,z:n.z,c:pb[e.name.slice(4)].map(e=>e/.8)}}));function hb(e,t){let n=mb(e),r=new G;for(let e of t){let t=e.geometry.attributes.position,i=e.geometry.attributes.color;if(!i)throw Error(`no colour on `+e.name);for(let a=0;a<t.count;a++){r.fromBufferAttribute(t,a).applyMatrix4(e.matrixWorld);let o=0,s=0,c=0,l=0;for(let e of n){let t=Math.hypot(r.x-e.x,r.z-e.z);if(t>8.5)continue;let n=Math.min(1,t/1.5)*(Math.sin(r.x*2.1+r.y*3.7)*Math.sin(r.z*2.6-r.y*1.9)*1.1+Math.sin(r.x*5.3+r.z*4.1+r.y*6.1)*.35),i=1-un.smoothstep(t+n,.3,7);o+=i,s+=e.c[0]*i,c+=e.c[1]*i,l+=e.c[2]*i}if(o<.002)continue;let u=Math.max(1,o),d=1-o/u;i.setXYZ(a,Math.min(1,i.getX(a)*(s/u+d)),Math.min(1,i.getY(a)*(c/u+d)),Math.min(1,i.getZ(a)*(l/u+d)))}i.needsUpdate=!0}}function gb(e){let t={Rock:0,Mud:1,Rockdark:2},n=.009,r=new Map,i=[],a=[],o=(e,t,n)=>(e+8192)*2**28+(t+8192)*2**14+n+8192,s=e.map((e,t)=>{let s=e.geometry.attributes.position,c=new Uint32Array(s.count);for(let e=0;e<s.count;e++){let t=s.getX(e),l=s.getY(e),u=s.getZ(e),d=-1,f=n*n;for(let e=Math.floor((t-n)/.03);e<=Math.floor((t+n)/.03);e++)for(let a=Math.floor((l-n)/.03);a<=Math.floor((l+n)/.03);a++)for(let s=Math.floor((u-n)/.03);s<=Math.floor((u+n)/.03);s++){let n=r.get(o(e,a,s));if(n)for(let e of n){let n=(i[e*3]-t)**2+(i[e*3+1]-l)**2+(i[e*3+2]-u)**2;n<f&&(f=n,d=e)}}if(d<0){d=a.length/3,a.push(0,0,0),i.push(t,l,u);let e=o(Math.floor(t/.03),Math.floor(l/.03),Math.floor(u/.03)),n=r.get(e);n?n.push(d):r.set(e,[d])}c[e]=d}return c});e.forEach((e,n)=>{let r=e.geometry.index,i=t[e.material.name],o=r?r.count:s[n].length;for(let e=0;e<o;e++)a[s[n][r?r.getX(e):e]*3+i]++});let c=new Int32Array(a.length/3).fill(-1);s.forEach((e,t)=>{for(let n of e)c[n]=c[n]<0||c[n]===t?t:99}),e.forEach((e,t)=>{let n=e.geometry.attributes.position,r=s[t];for(let e=0;e<r.length;e++)c[r[e]]===99&&n.setXYZ(e,i[r[e]*3],i[r[e]*3+1],i[r[e]*3+2]);n.needsUpdate=!0}),e.forEach((e,t)=>{let n=s[t],r=new Float32Array(n.length*3);for(let e=0;e<n.length;e++){let t=n[e]*3,i=a[t]+a[t+1]+a[t+2]||1;for(let n=0;n<3;n++)r[e*3+n]=a[t+n]/i}e.geometry.setAttribute(`ground`,new Ca(r,3))})}var X=(e,t)=>e+Math.random()*(t-e),_b=e=>e[Math.floor(Math.random()*e.length)],vb=[`no way out`,`it's here`,`nothing left`,`eyes in the dark`,`turn it off`,`it counts us`,`do not answer`],yb=[`little sister`,`Alex`,`We found`,`Never never`,`under the under`,`eleven went`,`the other Tuesday`,`mother is a door`,`soft`,`where are my hands`],bb=e=>new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=()=>n(Error(`missing `+e)),r.src=e}),xb=(e,t)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]};async function Sb(e,t){let n=t+`assets/graffiti/`,r=await(await fetch(n+`graffiti.json`)).json(),[i,a,o]=await Promise.all([`plaster_col`,`plaster_nor`,`plaster_catch`].map(e=>bb(`${n}${e}.webp`))),s=i.width,c=i.height,[l,u]=xb(s,c),d=(e,t)=>[...e].sort(()=>Math.random()-.5).slice(0,t),f=e=>_b(r.filter(t=>t.t===e.toLowerCase())),p=ab(),m=String(p.getFullYear()),h=_b([`${p.getMonth()+1}.${p.getDate()}.${m.slice(2)}`,`${p.getMonth()+1}/${p.getDate()}/${m}`]),g=[d(vb,1)[0],h,...d(yb,4)];g.push(...d(vb.filter(e=>!g.includes(e)),2));let _=`13 minutes`,v=function(){let e;do e=String(Math.floor(Math.random()*1e4)).padStart(4,`0`);while(/^(19|20)|^(.)\2{3}$|^(1234|1313|4321)$/.test(e));return e}(),y=u,b=[`no way out`,`it's here`,`turn it off`,`do not answer`,`it counts us`,...yb].filter(e=>!g.includes(e)),x=function(){let e=[];{let[t,n]=_b(Tb);e.push({zone:t,s:n,code:!0})}for(let[t,n]of[[`near`,1],[`wings`,5],[`works`,1]]){let r=0;for(let i of[...Cb[t]].sort(()=>Math.random()-.5))r<n&&e.every(e=>Math.hypot(e.s[0]-i[0],e.s[2]-i[2])>6)&&(e.push({zone:t,s:i}),r++)}return e}().map((e,t)=>({at:e,t:e.code?v:b.length&&(t<4||Math.random()<.6)?b.splice(Math.random()*b.length|0,1)[0]:_b([`#tally`,`#cross`,`#arrow`])})),S=new Map,C=e=>(S.has(e.f)||S.set(e.f,bb(`${n}${e.f}.webp`)),e),w=C(f(_b(yb))),T=C(f(_)),E=g.map(e=>e===h?[...e].map(e=>C(f(e))):[C(f(e))]),D=[`#mist`,`#mist`,`#cross`,`#cross`,`#tally`,...Math.random()<.4?[`#arrow`]:[]].map(e=>C(f(e)));for(let e of x)e.g=e.at.code?[...v].map(e=>C(f(e))):C(f(e.t));let O=new Map(await Promise.all([...S].map(async([e,t])=>[e,await t]))),k=[[13,11,11],[13,11,11],[22,19,20]],A=[[96,14,9],[74,10,8]],j=[[196,190,174]],ee=()=>_b(_b([k,k,k,A,A,j])),M=(e,t,n,r,i,a,o=1)=>{let s=O.get(e.f),[c,l]=xb(s.width,s.height);l.drawImage(s,0,0);let u=l.getImageData(0,0,c.width,c.height),d=u.data;for(let e=0;e<d.length;e+=4)d[e+3]=d[e],d[e]=a[0],d[e+1]=a[1],d[e+2]=a[2];if(l.putImageData(u,0,0),y.save(),y.globalAlpha=o,y.translate(t,n),y.rotate(i),y.scale(r,r),y.drawImage(c,-c.width/2,-c.height/2),y.restore(),!(o<.6)){y.save(),y.globalAlpha=.93*o,y.fillStyle=`rgb(${a})`;for(let[a,o,s,l]of e.runs){let e=(a-c.width/2)*r,u=(o-c.height/2)*r,d=t+e*Math.cos(i)-u*Math.sin(i),f=n+e*Math.sin(i)+u*Math.cos(i),p=s*X(.6,1.3),m=X(0,6),h=e=>d+.9*Math.sin(e*.03+m)+.5*Math.sin(e*.11+m),g=e=>l*(.85-.35*e/p);y.beginPath();for(let e=0;e<=p;e+=4)y.lineTo(h(e)-g(e),f+e);for(let e=p;e>=0;e-=4)y.lineTo(h(e)+g(e),f+e);y.fill(),y.beginPath(),y.ellipse(h(p),f+p,l*.8,l*1.5,0,0,7),y.fill()}y.restore()}},N=e=>{y.save(),y.globalCompositeOperation=`destination-out`,y.globalAlpha=e,y.fillRect(0,0,s,c),y.restore()};{let e=X(-.15,.15),t=X(.3,.42),n=X(s*.25,s*.75),r=X(c*.12,c*.3);for(let i=0;i<8;i++)M(w,n+X(-50,50)+i*X(-14,18),r+i*X(85,120),t*X(.85,1.2),e+X(-.1,.1),[30,26,27],X(.35,.59))}M(D[0],X(0,s),X(c*.2,c*.8),X(1,1.6),X(-1,1),ee(),.59),N(.35);let te=d([[.2,.14],[.72,.12],[.16,.42],[.86,.38],[.22,.88],[.74,.86],[.5,.68]],7);E.slice(1).reverse().forEach((e,t)=>{let n=Math.random()<.25,r=n?_b([-1,1])*X(.55,1.35):X(-.3,.3),i=ee(),[a,o]=te[t],l=X(.78,1),u=_b([X(.42,.55),X(.55,.85),X(.55,.85),X(.9,1.25)]);e.length===1&&(u=Math.min(u,(n?1150:1250)/O.get(e[0].f).width));let d=(e.length===1?O.get(e[0].f).width:e.length*150)*u*.5*Math.cos(r)-X(20,170),f=Math.max(d,Math.min(s-d,(a+X(-.1,.1))*s)),p=(o+X(-.07,.07))*c;if(e.length===1)M(e[0],f,p,u,r,i,l);else{let t=e.map(e=>(O.get(e.f).width-2*e.m+48)*u),n=-t.reduce((e,t)=>e+t,0)/2;e.forEach((e,a)=>{n+=t[a]/2,O.get(e.f);let o=e.t===`.`?85*u:X(-14,14)*u;M(e,f+n*Math.cos(r)-o*Math.sin(r),p+n*Math.sin(r)+o*Math.cos(r),u,r+X(-.12,.12),i,l),n+=t[a]/2})}e.length===1&&Math.random()<.22&&M(D[2+t%2],f,p,u*X(.9,1.2),r+X(-.15,.15),ee(),1),t===3&&N(.18)}),M(D[4],X(.2,.8)*s,c*X(.9,.95),X(.35,.5),X(-.08,.08),k[0],.9),D[5]&&M(D[5],X(.3,.7)*s,X(.3,.7)*c,X(.7,1.1),_b([0,Math.PI])+X(-.5,.5),A[0],.9);{let e=E[0][0],t=_b([k[0],A[0],A[0]]),n=Math.min(1.75,s*X(.92,1.06)/(O.get(e.f).width-e.m)),r=X(-.14,.14),i=s*X(.47,.53),a=c*X(.4,.55);M(D[1],i+X(-300,300),a,X(1.2,1.8),r,t,.5),M(e,i+X(-9,9),a+X(-9,9),n,r+X(-.012,.012),t,.5),M(e,i,a,n,r,t,1)}M(T,s*_b([X(.27,.33),X(.67,.73)]),c*_b([X(.13,.19),X(.8,.86)]),X(.78,1),X(-.12,.12),_b([k[0],A[0]]),1);{let[e,t]=xb(s,c);t.drawImage(o,0,0);let n=t.getImageData(0,0,s,c),r=n.data;for(let e=0;e<r.length;e+=4)r[e+3]=r[e];t.putImageData(n,0,0),y.globalCompositeOperation=`destination-in`,y.drawImage(e,0,0),y.globalCompositeOperation=`source-over`}let[P,F]=xb(s,c);F.drawImage(i,0,0),F.drawImage(l,0,0);let[I,ne]=xb(s>>1,c>>1);ne.drawImage(l,0,0,s>>1,c>>1),ne.globalCompositeOperation=`source-in`,ne.fillStyle=`rgb(0,140,0)`,ne.fillRect(0,0,s,c),ne.globalCompositeOperation=`destination-over`,ne.fillStyle=`rgb(0,236,0)`,ne.fillRect(0,0,s,c);let L=(t,n)=>{let r=new uu(t);return r.flipY=!1,n&&(r.colorSpace=dt),r.anisotropy=e,r},re=new ip({map:L(P,!0),roughnessMap:L(I),normalMap:L(a),roughness:1,metalness:0});re.normalScale.set(.9,.9),re.userData.lines=[...g,_];let ie=({g:e,at:t,t:n})=>{let r=t.code?null:O.get(e.f),i=_b(t.code?[j[0]]:[k[0],k[0],A[0],j[0]]),a=t.code?X(.95,1.1):Math.min(X(.85,1.1),1040/r.width),o=1240,[s,c]=xb(o*.7,574);if(y=c,y.scale(.7,.7),Math.random()<.5&&M(D[0],o/2,410,.9,0,i,.4),t.code){let t=X(-.12,.12),n=e.map(e=>(O.get(e.f).width-2*e.m+52)*a),r=-n.reduce((e,t)=>e+t,0)/2;e.forEach((e,s)=>{r+=n[s]/2,M(e,o/2+r*Math.cos(t),344.4+r*Math.sin(t)+X(-12,12),a,t+X(-.09,.09),i,1),r+=n[s]/2})}else M(e,o/2+X(-40,40),344.4,a,X(-.22,.22),i,1);let l=L(s,!0);return l.flipY=!0,{at:t,w:o/1e3,h:.82,map:l,t:n}},ae=new er(await bb(n+`hands.webp`));return ae.colorSpace=dt,ae.anisotropy=e,ae.needsUpdate=!0,{wall:re,code:v,tags:[...x.map(ie),{at:{zone:`wings`,s:wb},w:1.88,h:1.3,map:ae,t:`hands`}]}}var Cb={near:[[-.93,1.45,-2.9,1,-.04,.08],[1.7,1.47,-8.34,-.99,.08,.07],[1.18,1.3,-13.14,-1,.01,.06],[-1.55,1.4,-16.02,.99,.17,-.02]],wings:[[5.6,1.45,-46.83,-.45,-.23,.86],[.26,1.45,-47.44,.38,.04,-.92],[-12.02,1.45,-42.22,-.38,-.02,-.92],[-20.77,1.45,-37.61,.65,-.06,.76],[-37,1.45,-43.54,-.98,.06,-.17],[-38.75,1.44,-41.59,.9,-.05,-.43],[-22.47,1.45,-50.6,-.95,-.05,-.31],[-20.79,1.45,-63.87,.77,.04,.63],[-14.72,1.45,-61.78,-.96,-.07,.26],[-3.05,1.45,-63.35,-.72,-.03,.7]],works:[[15.86,1.51,-55.33,-1,-.08,-.01],[7.04,1.45,-49.3,.99,.13,-.11],[13.94,1.45,-45.64,.05,-.02,-1]]},wb=[-14.79,.93,-64.59,-.866,0,-.5],Tb=[...Cb.near.map(e=>[`near`,e]),...Cb.wings.map(e=>[`wings`,e])].filter(([,e])=>[1.18,-1.55,5.6,.26,-37,-3.05].includes(e[0])&&Math.hypot(e[0]-T6.x,e[2]-T6.z)>9);function Eb(e,t,n){let r=e.clone();r.name=`Paint`,r.transparent=!0,r.depthWrite=!1,r.vertexColors=!1,r.color.set(0xffffff),r.polygonOffset=!0,r.polygonOffsetFactor=-2,r.polygonOffsetUnits=-2,r.customProgramCacheKey=()=>n?`dried`:`paint`;let i={value:t};return r.onBeforeCompile=t=>{e.onBeforeCompile(t),t.uniforms.paint=i,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vPaint;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vPaint = uv;`);let r=t.fragmentShader.length;if(t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D paint; varying vec2 vPaint;`).replace(`diffuseColor.rgb *= col;`,n?`vec4 can = texture2D(paint, vPaint); float hollow = dot(col, vec3(.33)); diffuseColor.rgb = can.rgb * (.30 + 2.6 * hollow); diffuseColor.a = can.a * smoothstep(-.35, .35, can.a - .30 + (vn(vTP * 23.) - .5) * .7);`:`vec4 can = texture2D(paint, vPaint); float hollow = dot(rockC.rgb, vec3(.33)), miss = smoothstep(.012, .055, hollow + .05 * (vn(vTP * 31.) - .5)); diffuseColor.rgb = can.rgb * (.7 + 2.2 * hollow); diffuseColor.a = can.a * mix(.25, .96, miss);`),t.fragmentShader.length<r+150)throw Error(`paint: the skin shader has changed`)},r}var e8=.1,t8=new dn,n8=new G(1,0,0),r8=new G,i8=class{constructor(e){this.log=[],this.list=[],e.traverse(e=>{if(!/^Fall_\d+$/.test(e.name))return;let t=e.userData,n=new ia,r=e.matrixWorld.clone().invert();e.traverse(e=>{e.isMesh&&(e.geometry.computeBoundingBox(),n.union(e.geometry.boundingBox.clone().applyMatrix4(e.matrixWorld).applyMatrix4(r)))});let i=t.kind!==`drop`&&!t.h,a=i?n.max.z:n.max.y,o=e.getWorldPosition(new G),s=e.localToWorld(i?new G(0,0,a):new G(0,t.end<1.45?.5:.05,a*.8));this.list.push({o:e,...t,slung:i,len:Math.max(.6,a),at:o,tip:s,base:e.quaternion.clone(),y:e.position.y,a:0,v:0,state:`up`})})}near(e,t){if(!e.slung)return Math.hypot(e.at.x-t.x,e.at.z-t.z);let n=e.tip.x-e.at.x,r=e.tip.z-e.at.z,i=Math.max(0,Math.min(1,((t.x-e.at.x)*n+(t.z-e.at.z)*r)/(n*n+r*r)));return Math.hypot(e.at.x+n*i-t.x,e.at.z+r*i-t.z)}go(e,t,n){e.state=`going`,e.t=0,e.v=.25,this.log.push([e.o.name,e.kind,e.late?`late`:`brushed`,+t.time.toFixed(1)]),e.kind===`drop`?n?.hit(n.at(e.at,.8),`wood`,1.2):n?.creak(r8.copy(e.at).setY(e.at.y+1),1.2)}landed(e,t){!e.late&&Math.random()<e8&&(this.woke=!0,this.log.push([`heard`,+t.time.toFixed(1)]))}update(e,t,n,r,i){this.puff=Math.max(0,(this.puff||0)-e*.28);for(let a of this.list){if(a.state===`down`)continue;let o=this.near(a,t.pos);if(a.state===`up`){if(i.running||Math.abs(a.at.y-t.pos.y)>3)continue;if(!a.late){o<a.r&&Math.hypot(t.vel.x,t.vel.y)>.1&&this.go(a,t,r);continue}o<a.r&&(a.passed=t.time+X(5.5,8.5)),a.passed&&t.time>a.passed&&o>3.2&&r8.copy(a.at).sub(t.pos).normalize().dot(n)<.25&&(this.go(a,t,r),t.unsure=t.time+1.2)}else if(a.t+=e,a.kind===`drop`)a.o.position.y=a.y-4.9*a.t*a.t,a.o.quaternion.copy(a.base).multiply(t8.setFromAxisAngle(n8,a.t*1.9)),a.t>1.12&&(a.state=`down`,a.o.visible=!1,this.landed(a,t),r?.crash(r8.copy(a.at).setY(a.at.y-5),`timber`,.55));else{if(a.v+=14.7/a.len*(a.slung?Math.cos(a.a):Math.sin(a.a+.1))*e*.85,a.a+=a.v*e,a.a>=a.end){a.a=a.end;let e=a.v;a.v*=-.2,a.hit||(a.hit=!0,this.landed(a,t),r?.crash(a.tip,a.kind,1),o<6&&(t.glitch=Math.max(t.glitch,.3),this.puff=.9)),e<.35&&(a.state=`down`)}a.o.quaternion.copy(a.base).multiply(t8.setFromAxisAngle(n8,a.a))}}}},a8=new WeakMap,o8=new URL(new URL(`draco_decoder-C32yEggz.wasm`,import.meta.url).href,``+import.meta.url).toString(),s8=new URL(new URL(`draco_wasm_wrapper-DxJM36Ib.js`,import.meta.url).href,``+import.meta.url).toString(),c8=new URL(new URL(`draco_decoder-fzg4nYZr.js`,import.meta.url).href,``+import.meta.url).toString();new URL(new URL(`draco_wasm_wrapper-fZCQGLGb.js`,import.meta.url).href,``+import.meta.url).toString(),new URL(new URL(`draco_decoder-Z1_iN-Ht.wasm`,import.meta.url).href,``+import.meta.url).toString();var l8=class extends lm{constructor(e){super(e),this.decoderPaths={js:s8,wasm:o8,dep_js:c8},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL=``,this.defaultAttributeIDs={position:`POSITION`,normal:`NORMAL`,color:`COLOR`,uv:`TEX_COORD`},this.defaultAttributeTypes={position:`Float32Array`,normal:`Float32Array`,color:`Float32Array`,uv:`Float32Array`}}setDecoderPath(e){let{decoderPaths:t}=this;return typeof e==`object`?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=uh.resolveURL(`draco_wasm_wrapper.js`,e),t.wasm=uh.resolveURL(`draco_decoder.wasm`,e),t.dep_js=uh.resolveURL(`draco_decoder.js`,e)),this}setDecoderConfig(e){return console.warn(`THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194.`),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,r){let i=new fm(this.manager);i.setPriority(this.priority),i.setCache(this.cache),i.setPath(this.path),i.setResponseType(`arraybuffer`),i.setRequestHeader(this.requestHeader),i.setWithCredentials(this.withCredentials),i.load(e,e=>{this.parse(e,t,r)},n,r)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,dt,n).catch(n)}decodeDracoFile(e,t,n,r,i=B,a=()=>{}){let o={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:r||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:i};return this.decodeGeometry(e,o).then(t).catch(a)}decodeGeometry(e,t){let n=JSON.stringify(t);if(a8.has(e)){let t=a8.get(e);if(t.key===n)return t.promise;if(e.byteLength===0)throw Error(`THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.`)}let r,i=this.workerNextTaskID++,a=e.byteLength,o=this._getWorker(i,a).then(n=>(r=n,new Promise((n,a)=>{r._callbacks[i]={resolve:n,reject:a},r.postMessage({type:`decode`,id:i,taskConfig:t,buffer:e},[e])}))).then(e=>this._createGeometry(e.geometry));return o.catch(()=>!0).then(()=>{r&&i&&this._releaseTask(r,i)}),a8.set(e,{key:n,promise:o}),o}_createGeometry(e){let t=new mo;e.index&&t.setIndex(new Ca(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let{name:r,array:i,itemSize:a,stride:o,vertexColorSpace:s}=e.attributes[n],c;c=a===o?new Ca(i,a):new vo(new ho(i,o),a,0),r===`color`&&(this._assignVertexColorSpace(c,s),c.normalized=!(i instanceof Float32Array)),t.setAttribute(r,c)}return t}_assignVertexColorSpace(e,t){if(t!==`srgb`)return;let n=new J;for(let t=0,r=e.count;t<r;t++)n.fromBufferAttribute(e,t),_n.colorSpaceToWorking(n,dt),e.setXYZ(t,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new fm(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((t,r)=>{n.load(e,t,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!=`object`||this.decoderConfig.type===`js`,t=[],{decoderPaths:n}=this;if(e){if(n.dep_js===null)throw Error(`THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.`);t.push(this._loadLibrary(n.dep_js,`text`))}else t.push(this._loadLibrary(n.js,`text`)),t.push(this._loadLibrary(n.wasm,`arraybuffer`));return this.decoderPending=Promise.all(t).then(t=>{let n=t[0];e||(this.decoderConfig.wasmBinary=t[1]);let r=u8.toString(),i=[`/* draco decoder */`,n,``,`/* worker */`,r.substring(r.indexOf(`{`)+1,r.lastIndexOf(`}`))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([i]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let e=new Worker(this.workerSourceURL);e._callbacks={},e._taskCosts={},e._taskLoad=0,e.postMessage({type:`init`,decoderConfig:this.decoderConfig}),e.onmessage=function(t){let n=t.data;switch(n.type){case`decode`:e._callbacks[n.id].resolve(n);break;case`error`:e._callbacks[n.id].reject(n);break;default:console.error(`THREE.DRACOLoader: Unexpected message, "`+n.type+`"`)}},this.workerPool.push(e)}else this.workerPool.sort(function(e,t){return e._taskLoad>t._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log(`Task load: `,this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==``&&URL.revokeObjectURL(this.workerSourceURL),this}};function u8(){let e,t;onmessage=function(r){let i=r.data;switch(i.type){case`init`:e=i.decoderConfig,t=new Promise(function(t){e.onModuleLoaded=function(e){t({draco:e})},DracoDecoderModule(e)});break;case`decode`:let r=i.buffer,a=i.taskConfig;t.then(e=>{let t=e.draco,o=new t.Decoder;try{let e=n(t,o,new Int8Array(r),a),s=e.attributes.map(e=>e.array.buffer);e.index&&s.push(e.index.array.buffer),self.postMessage({type:`decode`,id:i.id,geometry:e},s)}catch(e){console.error(e),self.postMessage({type:`error`,id:i.id,error:e.message})}finally{t.destroy(o)}})}};function n(e,t,n,i){let a=i.attributeIDs,o=i.attributeTypes,s,c,l=t.GetEncodedGeometryType(n);if(l===e.TRIANGULAR_MESH)s=new e.Mesh,c=t.DecodeArrayToMesh(n,n.byteLength,s);else if(l===e.POINT_CLOUD)s=new e.PointCloud,c=t.DecodeArrayToPointCloud(n,n.byteLength,s);else throw Error(`THREE.DRACOLoader: Unexpected geometry type.`);if(!c.ok()||s.ptr===0)throw Error(`THREE.DRACOLoader: Decoding failed: `+c.error_msg());let u={index:null,attributes:[]};for(let n in a){let c=self[o[n]],l,d;if(i.useUniqueIDs)d=a[n],l=t.GetAttributeByUniqueId(s,d);else{if((d=t.GetAttributeId(s,e[a[n]]))===-1)continue;l=t.GetAttribute(s,d)}let f=r(e,t,s,n,c,l);n===`color`&&(f.vertexColorSpace=i.vertexColorSpace),u.attributes.push(f)}return l===e.TRIANGULAR_MESH&&(u.index=function(e,t,n){let r=n.num_faces()*3,i=r*4,a=e._malloc(i);t.GetTrianglesUInt32Array(n,i,a);let o=new Uint32Array(e.HEAPF32.buffer,a,r).slice();return e._free(a),{array:o,itemSize:1}}(e,t,s)),e.destroy(s),u}function r(e,t,n,r,i,a){let o=n.num_points(),s=a.num_components(),c=function(e,t){switch(t){case Float32Array:return e.DT_FLOAT32;case Int8Array:return e.DT_INT8;case Int16Array:return e.DT_INT16;case Int32Array:return e.DT_INT32;case Uint8Array:return e.DT_UINT8;case Uint16Array:return e.DT_UINT16;case Uint32Array:return e.DT_UINT32}}(e,i),l=s*i.BYTES_PER_ELEMENT,u=Math.ceil(l/4)*4,d=u/i.BYTES_PER_ELEMENT,f=o*l,p=o*u,m=e._malloc(f);t.GetAttributeDataArrayForAllPoints(n,a,c,f,m);let h=new i(e.HEAPF32.buffer,m,f/i.BYTES_PER_ELEMENT),g;if(l===u)g=h.slice();else{g=new i(p/i.BYTES_PER_ELEMENT);let e=0;for(let t=0;t<o;t++){for(let n=0;n<s;n++)g[e+n]=h[t*s+n];e+=d}}return e._free(m),{name:r,count:o,itemSize:s,array:g,stride:d}}}var d8={top:{value:new G},hit:{value:new G},shade:{value:0},flare:{value:0}},f8=[`bones`,`gap`,`pit`,`red`,`stope`,`cabin`,`larder`,`carts`,`1`,`3`].map(e=>`Shut_`+e);async function p8(e,t){let n=new l8().setDecoderPath(`./draco/`),r=(await new T4().setDRACOLoader(n).loadAsync(`./assets/mine.glb`,e=>t(Math.min(.99,e.loaded/(e.total||234e5))))).scene,[i,a,o,s,c,l,u]=(await Promise.all([...[`restless`,`gifts`,`gown`].map(e=>new T4().setDRACOLoader(n).loadAsync(`./assets/${e}.glb`)),new T4().setDRACOLoader(n).loadAsync(`./assets/stalker.glb`),new T4().loadAsync(`./assets/face.glb`),new T4().loadAsync(`./assets/shoe.glb`),new T4().loadAsync(`./assets/theo.glb`)])).map(e=>e.scene);r.updateMatrixWorld(!0);let d=function(e){let t=e.children.filter(e=>e.name.startsWith(`Mod_`)).sort((e,t)=>e.name.localeCompare(t.name)),n=t.map((e,t)=>t);for(let e=n.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}return(!1).length===t.length&&(!1).split(``).forEach((e,t)=>{n[t]=+e}),t.forEach((t,r)=>{let i=e.getObjectByName(`Slot_`+n[r]);t.position.copy(i.position),t.quaternion.copy(i.quaternion),t.userData.slot=n[r]}),e.updateMatrixWorld(!0),t}(r);n.dispose(),r.userData.theo=u;let f=[],p=Math.min(8,e.capabilities.getMaxAnisotropy()),m=r.getObjectByName(`Chain`),h=r.getObjectByName(`StalkerEyes`),g=r.getObjectByName(`Kibble`);r.traverse(e=>{if(!e.isMesh)return;e.castShadow=e.receiveShadow=!0;let t=e.material;for(let e of[`map`,`normalMap`,`roughnessMap`])t[e]&&(t[e].anisotropy=p);let n=e,r=!1;for(;n;)(n===m||n===h||n===g||/^(Fall_\d|Shoe$|Hole_|WalkDeck_|Shut_)/.test(n.name)||/Water$/.test(n.name))&&(r=!0),n=n.parent;r||f.push(e),t.name===`Enamel`&&t.color.setRGB(.66,.64,.59),t.name===`Eyes`&&(e.castShadow=!1,e.material.color.set(0))});let _=[`Water`,`DeepWater`,`PitWater`].map(e=>{let t=r.getObjectByName(e),n=new ia().setFromObject(t);return t.removeFromParent(),e===`DeepWater`&&(n.min.x=1.2,n.max.x=15,n.min.z=-41,n.max.z=-29),n}),v=[],y=[];r.traverse(e=>{e.name.startsWith(`DChain_`)&&v.push(e),/^[CDW]?Drip_/.test(e.name)&&y.push(e.getWorldPosition(new G))});let b=e=>r.children.filter(t=>e.test(t.name)),x=b(/^(Tunnel|CaveIn|Fall_x|Sky|TippingTub|Static_|StaticCave_|Chain$)/),S=b(/^(Deep|StaticDeep_)/),C=b(/^(Works|StaticWorks_|Loader|WindingDrum|LooseWheel|Cage|ShaftWater)/),w=b(/^(Wing$|StaticWing_|GraffitiWall)/),T=r.children.filter(e=>/^Fall_\d/.test(e.name));for(let e of T)(e.position.z>-24?x:w).push(e);let E=e=>{let t=[];return r.traverse(n=>{n.isMesh&&e.test(n.name)&&(n.visible=!1,t.push(n))}),t},D={strips:E(/^WalkDeck_/),gaps:E(/^Hole_gap/),pits:E(/^Hole_pit/)},O;{let e={};r.traverse(t=>{t.isMesh&&/^(Rock|Mud|Rockdark)$/.test(t.material.name)&&(e[t.material.name]??=t.material)}),O=function(e){let t=e.Rock.clone();return t.name=`Ground`,t.customProgramCacheKey=()=>`ground`,t.onBeforeCompile=t=>{for(let[n,r]of[[`mud`,e.Mud],[`drk`,e.Rockdark]])t.uniforms[n+`Map`]={value:r.map},t.uniforms[n+`Nor`]={value:r.normalMap},t.uniforms[n+`Arm`]={value:r.roughnessMap};t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 ground; varying vec3 vTP, vTN, vG;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vG = ground; vTP = (modelMatrix * vec4(transformed, 1.)).xyz; vTN = normalize(mat3(modelMatrix) * objectNormal);`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec3 vTP, vTN, vG; uniform sampler2D mudMap, mudNor, mudArm, drkMap, drkNor, drkArm;
      vec3 gW, gP, gX, gY, gBump; float gRough;
      vec4 tri(sampler2D t) { vec4 c = vec4(0.); if (gW.x > .01) c += textureGrad(t, gP.zy, gX.zy, gY.zy) * gW.x; if (gW.y > .01) c += textureGrad(t, gP.xz + .37, gX.xz, gY.xz) * gW.y; if (gW.z > .01) c += textureGrad(t, gP.xy + .61, gX.xy, gY.xy) * gW.z; return c; }
      vec3 triN(sampler2D t) { vec3 q = vec3(0.), a; if (gW.x > .01) { a = textureGrad(t, gP.zy, gX.zy, gY.zy).xyz * 2. - 1.; q += vec3(0., -a.y, a.x) * gW.x; } if (gW.y > .01) { a = textureGrad(t, gP.xz + .37, gX.xz, gY.xz).xyz * 2. - 1.; q += vec3(a.x, 0., -a.y) * gW.y; } if (gW.z > .01) { a = textureGrad(t, gP.xy + .61, gX.xy, gY.xy).xyz * 2. - 1.; q += vec3(a.x, -a.y, 0.) * gW.z; } return q; }
      float hsh(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float vn(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(hsh(i), hsh(i + vec3(1,0,0)), f.x), mix(hsh(i + vec3(0,1,0)), hsh(i + vec3(1,1,0)), f.x), f.y), mix(mix(hsh(i + vec3(0,0,1)), hsh(i + vec3(1,0,1)), f.x), mix(hsh(i + vec3(0,1,1)), hsh(i + vec3(1,1,1)), f.x), f.y), f.z); }`).replace(`#include <map_fragment>`,`
        gW = pow(abs(normalize(vTN)), vec3(5.)); gW /= gW.x + gW.y + gW.z; gP = vTP / 2.4; gX = dFdx(gP); gY = dFdy(gP); gBump = vec3(0.); gRough = 0.;
        vec3 g = vG / max(vG.x + vG.y + vG.z, 1e-4), col = vec3(0.); float mx = 4. * g.y * (1. - g.y), dk = g.z / max(g.x + g.z, 1e-3), dx4 = 4. * dk * (1. - dk);
        float nz = (mx + dx4 > .001) ? vn(vTP * 7.) * .5 + vn(vTP * 19.) * .32 + vn(vTP * 53.) * .18 - .5 : 0.;
        dk = smoothstep(.22, .78, dk + nz * 1.1 * dx4);
        float md = 0., rk = 1.; vec4 rockC = vec4(0.);
        if (g.y < .999) { if (dk < .99) rockC += tri(map) * (1. - dk); if (dk > .01) rockC += tri(drkMap) * dk; }
        vec2 mp = vTP.xz / 1.5, ma = gX.xz * 1.6, mb = gY.xz * 1.6;
        md = smoothstep(.36, .64, g.y + (nz * 1.5 + (.22 - rockC.g) * .7) * mx); rk = 1. - md; // it lies in the hollows of the rock first
        col = rockC.rgb * rk; float up = smoothstep(.40, .65, abs(normalize(vTN).y)); if (md > .004) col += (up > .99 ? textureGrad(mudMap, mp, ma, mb).rgb : mix(mix(textureLod(mudMap, vec2(.5), 11.).rgb, tri(mudMap).rgb, .5), textureGrad(mudMap, mp, ma, mb).rgb, up)) * md;
        col *= 1. - .38 * smoothstep(.0, .5, md) * smoothstep(1., .5, md); // a damp line where they meet
        if (rk > .004) { if (dk < .99) { gRough += tri(roughnessMap).g * (1. - dk) * rk; gBump += triN(normalMap) * (1. - dk) * rk; } if (dk > .01) { gRough += tri(drkArm).g * dk * rk; gBump += triN(drkNor) * dk * rk; } }
        if (md > .004) { gRough += textureGrad(mudArm, mp, ma, mb).g * md; vec3 q = textureGrad(mudNor, mp, ma, mb).xyz * 2. - 1.; q = vec3(q.x, 0., -q.y); gBump += (up > .99 ? q : mix(triN(mudNor) * .28, q, up)) * md; }
        diffuseColor.rgb *= col;`).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = roughness * gRough;`).replace(`#include <normal_fragment_maps>`,`normal = normalize((viewMatrix * vec4(normalize(normalize(vTN) * faceDirection + gBump * .95), 0.)).xyz);`)},t}(e);for(let t of[`Tunnel`,`CaveIn`,`Deep`,`Works`,`Wing`,`Rock_bones`,`Rock_gap`,`Rock_pit`,`Rock_red`,`Rock_stope`,`Rock_cabin`,`Rock_larder`,`Rock_carts`,...f8]){let n=r.getObjectByName(t),i=[];if(!n)throw Error(`no `+t);n.traverse(t=>{t.isMesh&&e[t.material.name]&&i.push(t)}),(t===`Wing`||/^Shut_\d/.test(t))&&hb(d,i),gb(i);for(let e of i)e.userData.surface=e.material.name,e.material=O}}let k=r.getObjectByName(`GraffitiWall`),A=await Sb(p,`./`);k.material=A.wall;let j=function(e,t,n){let r=t.filter(e=>/^Rock/.test(e.userData.surface??``)),i=new G,a=new G,o=new G,s=new G,c=new si,l=e.map(e=>{let[t,n,r,i,a,o]=e.at.s;return c.position.set(t,n,r),c.lookAt(t+i,n+a,r+o),c.updateMatrixWorld(),{...e,pos:c.position.clone(),rot:c.rotation.clone(),out:new G(i,a,o).normalize(),P:[],N:[]}});for(let e of r){let t=e.geometry.attributes.position,n=e.geometry.attributes.normal,r=e.geometry.index,c=e.matrixWorld,u=new K().getNormalMatrix(c);e.geometry.computeBoundingBox();let d=e.geometry.boundingBox.clone().applyMatrix4(c).expandByScalar(.9),f=l.filter(e=>d.containsPoint(e.pos));if(f.length)for(let e=0;e<r.count;e+=3){i.fromBufferAttribute(t,r.getX(e)).applyMatrix4(c);for(let l of f)if(!(Math.abs(i.x-l.pos.x)>.95||Math.abs(i.z-l.pos.z)>.95||Math.abs(i.y-l.pos.y)>.8)&&(a.fromBufferAttribute(t,r.getX(e+1)).applyMatrix4(c),o.fromBufferAttribute(t,r.getX(e+2)).applyMatrix4(c),s.copy(a).sub(i).cross(o.clone().sub(i)).normalize(),!(s.dot(l.out)<.12))){l.P.push(i.x,i.y,i.z,a.x,a.y,a.z,o.x,o.y,o.z);for(let t=0;t<3;t++)s.fromBufferAttribute(n,r.getX(e+t)).applyMatrix3(u).normalize(),l.N.push(s.x,s.y,s.z)}}}return l.map(e=>{let t=new mo;t.setAttribute(`position`,new Ea(e.P,3)),t.setAttribute(`normal`,new Ea(e.N,3));let r=new uc(t);r.updateMatrixWorld();let i=new uc(new C6(r,e.pos,e.rot,new G(e.w,e.h,.6)),Eb(n,e.map));return i.name=`Tag`,i.receiveShadow=!0,i.castShadow=!1,i.renderOrder=1,i.userData={map:e.map,zone:e.at.zone,t:e.t,at:e.at.s},t.dispose(),i})}(A.tags,f,O);for(let e of j)r.add(e),{near:x,wings:w,works:C}[e.userData.zone].push(e);let ee=function(e,t){let n=[],r=[],i=new G,a=new G,o=new G,s=new G,c=T6.way,l=new G(T6.x-Math.sin(c)*.95,.05,T6.z-Math.cos(c)*.95);for(let t of e){if(!t.userData.surface)continue;let e=t.geometry.attributes.position,c=t.geometry.attributes.normal,u=t.geometry.index,d=t.matrixWorld,f=new K().getNormalMatrix(d);if(t.geometry.computeBoundingBox(),t.geometry.boundingBox.clone().applyMatrix4(d).expandByScalar(2).containsPoint(l)){for(let t=0;t<u.count;t+=3)if(i.fromBufferAttribute(e,u.getX(t)).applyMatrix4(d),!(Math.abs(i.x-l.x)>2.2||Math.abs(i.z-l.z)>2.2||Math.abs(i.y)>.6)&&(a.fromBufferAttribute(e,u.getX(t+1)).applyMatrix4(d),o.fromBufferAttribute(e,u.getX(t+2)).applyMatrix4(d),s.copy(a).sub(i).cross(o.clone().sub(i)).normalize(),!(s.y<.3))){n.push(...i,...a,...o);for(let e=0;e<3;e++)s.fromBufferAttribute(c,u.getX(t+e)).applyMatrix3(f).normalize(),r.push(s.x,s.y,s.z)}}}if(!n.length)throw Error(`no floor under the stain`);let u=new mo;u.setAttribute(`position`,new Ea(n,3)),u.setAttribute(`normal`,new Ea(r,3));let d=new uc(u),f=function(){let e=document.createElement(`canvas`),t=e.width=640,n=e.height=1280,r=e.getContext(`2d`),i=91,a=()=>((i=i*16807%0x7fffffff)-1)/0x7ffffffe,o=(e,t)=>e+a()*(t-e),s=(e,t,n,i,a=1,s=1)=>{r.beginPath();let c=[o(0,6),o(0,6),o(0,6),o(0,6)];for(let i=0;i<=90;i++){let o=i/90*Math.PI*2,l=n*(1+.16*Math.sin(o*2+c[0])+.1*Math.sin(o*5+c[1])+.05*Math.sin(o*11+c[2])+.03*Math.sin(o*23+c[3]));r.lineTo(e+Math.cos(o)*l*a,t+Math.sin(o)*l*s)}r.fillStyle=`rgba(${i[0]},${i[1]},${i[2]},${i[3]})`,r.fill()},c=n-330;s(320,c,185,[84,27,14,.6],1,1.12),s(312,c+12,160,[58,15,9,.6],1,1.1),s(330,c-6,112,[36,9,6,.66]),s(470,c+150,52,[78,25,13,.6]),s(200,c-170,40,[78,25,13,.5]);for(let e=0;e<74;e++){let e=(a()+a())/2,t=190+e*250,n=o(330,860)*(.55+.9*Math.sin(e*Math.PI)),i=o(2,13),s=o(0,6),l=t,u=c-o(20,110);for(let e=0;e<26;e++){let d=u-n/26,f=t+34*Math.sin((c-d)*.0042+.4)+5*Math.sin((c-d)*.02+s),p=.3*(1-e/26)**.8*(a()<.18?.15:1);r.strokeStyle=`rgba(${o(56,86)|0},${o(16,28)|0},11,${p})`,r.lineWidth=i*(1-.5*e/26),r.lineCap=`round`,r.beginPath(),r.moveTo(l,u),r.lineTo(f,d),r.stroke(),l=f,u=d}}for(let e=0;e<60;e++){let e=o(0,6.28),t=o(200,330)*(.7+.5*a());s(320+Math.cos(e)*t,c+Math.sin(e)*t*.9,o(2,10)*(a()<.1?2:1),[72,22,12,o(.3,.75)])}r.globalCompositeOperation=`destination-in`;let l=r.createLinearGradient(0,0,t,0);l.addColorStop(0,`rgba(0,0,0,0)`),l.addColorStop(.08,`#000`),l.addColorStop(.92,`#000`),l.addColorStop(1,`rgba(0,0,0,0)`),r.fillStyle=l,r.fillRect(0,0,t,n),(l=r.createLinearGradient(0,0,0,n)).addColorStop(0,`rgba(0,0,0,0)`),l.addColorStop(.1,`#000`),l.addColorStop(.96,`#000`),l.addColorStop(1,`rgba(0,0,0,0)`),r.fillStyle=l,r.fillRect(0,0,t,n);let u=new uu(e);return u.colorSpace=dt,u.anisotropy=4,u}(),p=new uc(new C6(d,l,new hr(-Math.PI/2,0,c),new G(1.35,2.7,.8)),Eb(t,f,!0));return p.name=`Stain`,p.receiveShadow=!0,p.renderOrder=1,p.userData.map=f,u.dispose(),p}(f,O);r.add(ee),w.push(ee),j.push(ee);{let e=await new hm().loadAsync(`./assets/sign.webp`);e.colorSpace=dt,e.anisotropy=p;let t=new ip({map:e,roughness:.86,bumpMap:e,bumpScale:1.4,alphaTest:.5,side:2}),n=new uc(new bf(.72,.225),t);n.name=`MineSign`,n.position.set(.02,1.885,-4.292),n.rotation.set(.05,-.06,-.075),n.castShadow=n.receiveShadow=!0,r.add(n),x.push(n)}let M=new ci;{let e=r.getObjectByName(`ShoeSpot`),t=l;t.rotation.x=.95,t.position.set(0,.012-.055*Math.cos(.95),-.055*Math.sin(.95)),t.traverse(e=>{e.isMesh&&(e.castShadow=e.receiveShadow=!0,e.material.metalness=0,e.material.metalnessMap=null,e.material.roughness=.65,e.material.color.setScalar(1.7),e.material.envMapIntensity=0)}),M.name=`Shoe`,M.position.copy(e.position),M.rotation.order=`YXZ`,M.rotation.y=.8,M.add(t),e.parent.add(M);let n=d.find(e=>e.name===`Mod_larder`),i=[];n.traverse(e=>{e.isMesh&&e.material===O&&i.push(e)});let a=new ng(n.localToWorld(new G(.62,.9,-1.12)),new G(0,-1,0),0,2).intersectObjects(i,!1)[0];if(!a)throw Error(`no floor for the other shoe`);let o=new ci,s=l.clone();s.position.set(0,0,0),s.rotation.set(0,0,0),s.scale.x*=-1,s.traverse(e=>{e.isMesh&&(e.material=e.material.clone(),e.material.color.setRGB(.78,.68,.55),e.material.roughness=.9)}),o.add(s),o.name=`OtherShoe`,o.rotation.order=`YXZ`,o.rotation.set(1.35,2.3,0),n.add(o),o.position.copy(n.worldToLocal(a.point.clone())),o.updateWorldMatrix(!0,!0),o.position.y+=a.point.y-new ia().setFromObject(o,!0).min.y-.016}let N;r.traverse(e=>{e.isMesh&&e.material.name===`Sheet`&&(N=e),e.name===`ShaftWater`&&e.traverse(e=>{e.isMesh&&(e.material=new ip({color:329735,roughness:.12}))})});let te=new ip({color:0,emissive:0xd9ecff,emissiveIntensity:0,roughness:.4}),P={Shroud:new op({color:328964,side:2}),Hair:new op({color:131586,side:2}),Skin:new ip({color:4931379,roughness:.72,side:2}),StalkerEye:te};s.traverse(e=>{e.isMesh&&(e.userData.kind=e.material.name,e.material=P[e.material.name],e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1)});let F=s.getObjectByName(`StalkerCage`),I=s.getObjectByName(`StalkerClose`),ne=new ci;I.parent.add(ne),I.removeFromParent();let L=[],re=[],ie=[],ae=new ip({vertexColors:!0,roughness:.12,emissive:0xd9ecff});Object.defineProperty(ae,"emissiveIntensity",{get:()=>te.emissiveIntensity*.16,set(){}}),ae.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb = pow(diffuseColor.rgb, vec3(1.55)) * .74; // so that the iris can be followed even with the torch full on it`)},c.traverse(e=>{e.isMesh&&(e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1,/Hair/.test(e.material.name)?e.material=new op({color:328707,side:2}):e.material.name.startsWith(`Eye`)?e.material=ae:(e.material.side=2,e.material.map&&(e.material.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`outgoingLight *= smoothstep(.005, .022, max(diffuseColor.r, diffuseColor.g)); // where the skin is painted black, below the jaw, nothing may shine
#include <opaque_fragment>`)})))});let oe=(e,t)=>{let n=c.clone();return n.traverse(n=>{if(!n.morphTargetInfluences)return;let r=n.morphTargetDictionary;n.morphTargetInfluences=Object.keys(r).map(()=>0),n.morphTargetInfluences[r.Shut]=t,e===ne?(L.push(n.morphTargetInfluences),`Dread`in r&&re.push(n.morphTargetInfluences,r)):`Dread`in r&&(n.morphTargetInfluences[r.Dread]=.7)}),e===ne&&n.traverse(e=>{e.isMesh&&e.material===ae&&ie.push([e,e.quaternion.clone()])}),e.add(n),n};oe(ne,0).position.set(.02,.965,.13);{let e=oe(F,.94),t=new G(0,.767,.131),n=new hr(.16,.05,-.05,`XYZ`);e.rotation.copy(n),e.position.set(0,1.841,.075+.07).sub(t.applyEuler(n)),F.updateWorldMatrix(!0,!0);let r=F.matrixWorld.clone().invert(),i=new G;F.traverse(e=>{if(!e.isMesh||e.material!==P.Skin&&e.material!==P.Hair)return;let t=e.geometry,n=t.attributes.position,a=r.clone().multiply(e.matrixWorld),o=[],s=e.material===P.Skin?1.6:1.74,c=e=>(i.fromBufferAttribute(n,e).applyMatrix4(a),Math.abs(i.x)<.17&&i.y>s&&i.z<.3);for(let e=0;e<t.index.count;e+=3){let n=[t.index.getX(e),t.index.getX(e+1),t.index.getX(e+2)];n.some(c)||o.push(...n)}t.setIndex(o)});let a=[];F.traverse(e=>{if(!e.isMesh||(e.material===P.Shroud&&a.push(e),e.material!==P.Skin))return;let t=e.geometry,n=t.attributes.position,r=[];for(let e=0;e<t.index.count;e+=3){let i=t.index.getX(e);n.getY(i)>.4&&r.push(i,t.index.getX(e+1),t.index.getX(e+2))}t.setIndex(r)});for(let e of a)e.removeFromParent();for(let e of[...o.children]){let t=e.name.startsWith(`Leg`);e.userData.part=e.name,e.userData.kind=t?`Skin`:`Shroud`,e.material=t?P.Skin:P.Shroud,e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1,F.add(e)}{let t=e,n=[],r=(e,t,r,i)=>{let a=new Sc;return a.name=e,a.position.copy(r),i&&a.position.sub(i),t.add(a),a.userData.i=n.length,n.push(a),a},i=r(`Root`,F,g2(0,0,0)),a=g2(0,S2,0),o=g2(0,1.32,.01),s=g2(0,1.7,.04),c=r(`Pelvis`,i,a),l=r(`Chest`,c,o,a),u=r(`Skull`,l,s,o),d={},f={};for(let e of[`L`,`R`]){let t=x2(e===`L`?-1:1),n=r(`Thigh`+e,c,t.hip,a),i=r(`Shin`+e,n,t.knee,t.hip);d[e]={thigh:n,shin:i,foot:r(`Foot`+e,i,t.ankle,t.knee)}}for(let e of[`L`,`R`]){let t=b2[e],n=r(`Up`+e,l,t.sh,o),i=r(`Fore`+e,n,t.el,t.sh),a=r(`Hand`+e,i,t.wr,t.el);f[e]={up:n,fore:i,hand:a,f:t.f.map((n,i)=>r(`Finger${e}${i}`,a,n,t.wr))}}l.userData.home=o.toArray();let p=e=>e.userData.i,m=(e,t,n,r)=>{let i=b2[r],a=f[r],o=_2(.5+(t4(e,i.sh,i.el,.05)-t4(e,i.el,i.wr,.042))/.07,0,1),s=w2.copy(i.wr).sub(i.el).normalize(),c=v2(C2.copy(e).sub(i.wr).dot(s),-.02,.02)*+(e.distanceTo(i.wr)<.34)*o;if(t.push([p(a.up),n*(1-o)],[p(a.fore),n*(o-c)]),c>0){let r=0,o=9,s=g2().copy(i.f[3]).sub(i.f[0]),l=g2().copy(i.f[1]).lerp(i.f[2],.5).sub(i.wr).normalize(),u=C2.copy(e).sub(i.f[0]).dot(s)/s.lengthSq()*3;for(let e=0;e<4;e++)Math.abs(u-e)<o&&(o=Math.abs(u-e),r=e);let d=v2(C2.copy(e).sub(i.f[r]).dot(l),-.004,.022)*c;t.push([p(a.f[r]),n*d],[p(a.hand),n*(c-d)])}},h=(e,t)=>{let n=v2(e.y,1.06,1.34);t.push([p(l),n],[p(c),1-n])},g=(e,t,n)=>{let r=d[n],i=1-v2(e.y,.47,.55),a=1-v2(e.y,.065,.105);t.push([p(r.thigh),1-i],[p(r.shin),i-a],[p(r.foot),a])},_=g2(),v=[];F.traverse(e=>{if(e.isMesh){for(let n=e;n;n=n.parent)if(n===t)return;v.push(e)}});let y=e=>/^Hair/.test(e.userData.kind)?`hair`:e.userData.kind,b=[];for(let e of v){let t=e.geometry,n=t.attributes.position,r=new Uint8Array(n.count*4),i=new Float32Array(n.count*4),a=y(e),o=e.userData.part;for(let e=0;e<n.count;e++){_.fromBufferAttribute(n,e);let t=[];if(a===`StalkerEye`)t.push([p(u),1]);else if(a===`hair`){let e=v2(_.y,1.42,1.7);t.push([p(u),e],[p(l),1-e])}else{let e=_.x<0?`L`:`R`;if(b2[e],a===`Skin`){if(o)g(_,t,e);else if(Math.abs(_.x)<.13&&_.y>1.4){let e=v2(_.y,1.52,1.68);t.push([p(u),e],[p(l),1-e])}else m(_,t,1,e)}else o===`Bodice`?h(_,t):m(_,t,1,o.slice(-1))}t.sort((e,t)=>t[1]-e[1]);let s=0;for(let e=0;e<4&&e<t.length;e++)s+=t[e][1];for(let n=0;n<4&&n<t.length;n++)r[e*4+n]=t[n][0],i[e*4+n]=t[n][1]/s}t.setAttribute(`skinIndex`,new Ca(r,4)),t.setAttribute(`skinWeight`,new Ca(i,4));let s=new xc(t,e.material);s.name=e.name,s.userData={kind:e.userData.kind,part:o,ring:e.userData.ring},s.castShadow=e.castShadow,s.receiveShadow=e.receiveShadow,s.frustumCulled=!1,b.push([e,s])}F.updateWorldMatrix(!0,!0);let x=new Ec(n);for(let[e,t]of b)e.parent.add(t),t.updateWorldMatrix(!0,!1),t.bind(x,t.matrixWorld),e.removeFromParent();t.name=`HeadGroup`,u.attach(t)}}let se=new Map;r.traverse(e=>{if(!e.isMesh)return;if(e.material.name===`Sky`){e.material=new ys({color:new J(5.2,6,6.6)}),e.castShadow=!1;return}let t=!1;for(let n=e;n;n=n.parent)t||=/^(CaveIn|StaticCave_|Tunnel$|Static_)/.test(n.name);t&&(se.has(e.material)||se.set(e.material,function(e){let t=e.clone();return t.name=e.name,t.customProgramCacheKey=()=>`daylit`+e.customProgramCacheKey(),t.onBeforeCompile=t=>{e.onBeforeCompile(t),t.uniforms.sunTop=d8.top,t.uniforms.sunHit=d8.hit,t.uniforms.sunShade=d8.shade,t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vDay;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vDay = (modelMatrix * vec4(transformed, 1.)).xyz;`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vDay; uniform vec3 sunTop, sunHit; uniform float sunShade;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
      { vec3 ab = sunHit - sunTop, n = inverseTransformDirection(normal, viewMatrix); float t = clamp(dot(vDay - sunTop, ab) / dot(ab, ab), 0., 1.), d = length(vDay - sunTop - ab * t), h = clamp((vDay.y - 1.) / 12., 0., 1.);
        float inShaft = 1. - smoothstep(1.2, 2.1, length(vDay.xz - mix(sunHit.xz, sunTop.xz, h)));
        float ray = exp(-pow(d / .27, 4.)) * max(dot(n, -normalize(ab)), 0.) * 1.5;
        float sky = inShaft * (.34 * h * h * h * h + .020 * h + .006 * max(n.y, 0.) + exp(-d * d * 1.3) * .035 * (1. - h));
        vec3 lip = sunHit + vec3(0., .5, -.4) - vDay; float far2 = dot(lip, lip); // what comes off the lit rubble and a little way down the first tunnel
        float spill = .30 / (1.6 + far2) * (.25 + .75 * max(dot(n, lip) / sqrt(far2), 0.)) * smoothstep(-11., -1., vDay.z) * (1. - smoothstep(3., 6., vDay.y));
        totalEmissiveRadiance += diffuseColor.rgb * vec3(.80, .92, 1.) * (ray * (1. - sunShade) + sky * (1. - .6 * sunShade) + spill * (1. - .6 * sunShade)); }`)},t}(e.material)),e.material=se.get(e.material))});let ce=e=>{let t;if(r.traverse(n=>{n.isMesh&&n.material.name===e&&(t??=n.material)}),!t)throw Error(`no material `+e);return t},le=d.find(e=>e.name===`Mod_larder`),ue;le.traverse(e=>{e.isMesh&&e.material.name===`Packed`&&(ue=e)});let de=[1,2].map(e=>{let t=i.getObjectByName(`Restless_`+e);return t.traverse(e=>{e.isMesh&&(e.material=ue.material,e.castShadow=e.receiveShadow=!0)}),le.add(t),t}),fe=e=>{let t=ce(e).clone();return t.vertexColors=!1,t.side=2,t},pe={Bone:fe(`Bone`),Timber:fe(`Timber`),ClothC:fe(`ClothC`),Hair_:new op({color:328707,side:2})},me=a.children.filter(e=>e.name.startsWith(`Gift_`));pe.Bone.map=null,pe.Bone.color.setRGB(.37,.31,.215),pe.Bone.roughness=.62;for(let e of me)e.traverse(e=>{e.isMesh&&(e.material=pe[Object.keys(pe).find(t=>e.name.endsWith(t))??`Bone`],e.castShadow=e.receiveShadow=!0)});let he=e=>r.getObjectByName(e).getWorldPosition(new G);d8.top.value.copy(he(`SunTop`)),d8.hit.value.copy(he(`SunHit`));for(let e of f8)r.getObjectByName(e).visible=!1;let ge=[[`C`,1],[`B`,3]].map(([e,t])=>{let n=e=>{let t=r.getObjectByName(e),n=new ci;return r.add(n),n.attach(t),w.push(n),t},i=d.find(e=>e.userData.slot===t);return{name:e,room:i,rock:i.getObjectByName(`Shut_`+i.name.slice(4)),end:n(`Shut_`+t),door:n(`Door_`+t)}});return r.updateMatrixWorld(!0),{packed:ue,restless:de,gifts:me,ways:ge,modules:d,wings:w,zones:D,wall:k,tags:j,code:A.code,shoe:M,root:r,chain:m,eyes:h,kibble:g,pools:_,hung:v,near:x,far:S,works:C,sheet:N,stalker:s,caged:F,close:ne,jaws:L,mood:re,balls:ie,eyeShine:te,solids:f,start:he(`PlayerStart`),drips:y}}var m8=[-23.3,-28.7],h8=[9.7,12.2,-43.98,-43.12],g8=-58.45,_8=class{constructor(e,t,n){let r=this.C=.04,i=this.x0=-57.6,a=this.z0=-83.8,o=this.W=Math.ceil(74.6/r),s=this.H=Math.ceil(91.2/r),c=o*s,l=this.floor=new Float32Array(c).fill(-9),u=this.ceil=new Float32Array(c).fill(9),d=new Uint8Array(c),f=new G,p=new G,m=new G,h=this.each=(e,t)=>{let n=e.geometry,c=n.attributes.position,l=n.index,u=e.matrixWorld;for(let e=0;e<l.count;e+=3){f.fromBufferAttribute(c,l.getX(e)).applyMatrix4(u),p.fromBufferAttribute(c,l.getX(e+1)).applyMatrix4(u),m.fromBufferAttribute(c,l.getX(e+2)).applyMatrix4(u);let n=Math.max(1,Math.ceil(Math.max(f.distanceTo(p),p.distanceTo(m),m.distanceTo(f))/(r*.8)));for(let e=0;e<=n;e++)for(let c=0;c<=n-e;c++){let l=e/n,u=c/n,d=1-l-u,h=(f.x*d+p.x*l+m.x*u-i)/r|0,g=(f.z*d+p.z*l+m.z*u-a)/r|0;h>=0&&g>=0&&h<o&&g<s&&t(g*o+h,f.y*d+p.y*l+m.y*u)}}},g=e=>(e.userData.surface??e.material.name)===`Mud`;for(let t of e)g(t)&&h(t,(e,t)=>{t>l[e]&&(l[e]=t)});for(let e=0;e<24;e++){let e=l.slice();for(let t=o+1;t<c-o-1;t++)e[t]<-8&&(l[t]=Math.max(e[t-1],e[t+1],e[t-o],e[t+o]))}let _=this.fall=new Uint8Array(c),v=new Uint8Array(c),y=new Uint8Array(c);for(let e of n.strips)h(e,e=>{y[e]=1});for(let e of n.gaps)h(e,e=>{v[e]=1});for(let e of n.pits)h(e,e=>{v[e]=2});for(let e=0;e<c;e++)v[e]&&(y[e]?l[e]=.02:v[e]===1?l[e]=-9:(l[e]=.02,_[e]=1));this.deck=y.map((e,t)=>e&&v[t]?1:0);let b=l.slice(),x=this.surf=new Uint8Array(c),S=e=>{let t=a+(e/o|0)*r;return t<m8[0]&&t>m8[1]};for(let t of e)g(t)||h(t,(e,n)=>{let r=n-b[e];b[e]<-8||(r<.32?n>l[e]&&(l[e]=n,r>.012&&(x[e]={Timber:2,Rust:3}[t.material.name]??1)):r<1.2&&!S(e)||r<.52?d[e]=1:n<u[e]&&(u[e]=n))});for(let e=3*o;e<c-3*o;e++)if(b[e]>-8){for(let t of[3,-3,3*o,-3*o])if(b[e+t]>-8&&b[e]-b[e+t]>.4){d[e]=1;break}}for(let e=0;e<Math.floor((g8-a)/r)*o;e++)i+e%o*r>7&&(d[e]=1);for(let e=h8[2];e<h8[3];e+=r)for(let t=h8[0];t<h8[1];t+=r)d[this.idx(t,e)]=1;let C=new Uint8Array(c),w=[this.idx(t.x,t.z)];for(C[w[0]]=1;w.length;){let e=w.pop();for(let t of[1,-1,o,-o]){let n=e+t;n>=0&&n<c&&!C[n]&&!d[n]&&b[n]>-8&&(C[n]=1,w.push(n))}}let T=this.dist=new Float32Array(c),E=Math.SQRT2;for(let e=0;e<c;e++)T[e]=C[e]?1e3:0;for(let e=1;e<s-1;e++)for(let t=1;t<o-1;t++){let n=e*o+t;T[n]=Math.min(T[n],T[n-1]+1,T[n-o]+1,T[n-o-1]+E,T[n-o+1]+E)}for(let e=s-2;e>0;e--)for(let t=o-2;t>0;t--){let n=e*o+t;T[n]=Math.min(T[n],T[n+1]+1,T[n+o]+1,T[n+o+1]+E,T[n+o-1]+E)}for(let e=0;e<c;e++)T[e]*=r;let D=this.raw=l.slice(),O=u.slice();for(let e=4;e<s-4;e++)for(let t=4;t<o-4;t++){let n=e*o+t;if(!C[n])continue;let r=0,i=0,a=9;for(let e=-4;e<=4;e++)for(let t=-4;t<=4;t++){let s=n+e*o+t;C[s]&&(r+=D[s],i++),O[s]<a&&(a=O[s])}l[n]=r/i,u[n]=a}}idx(e,t){return Math.min(this.H-1,Math.max(0,(t-this.z0)/this.C|0))*this.W+Math.min(this.W-1,Math.max(0,(e-this.x0)/this.C|0))}sample(e,t,n){let r=(t-this.x0)/this.C-.5,i=(n-this.z0)/this.C-.5,a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=o*this.W+a;return(e[l]*(1-s)+e[l+1]*s)*(1-c)+(e[l+this.W]*(1-s)+e[l+this.W+1]*s)*c}clear(e,t,n){let r=0,i=0;for(let a=-3;a<=3;a++)for(let o=-2;o<=2;o++){let s=this.idx(e+o*this.C,t+a*this.C);i++,(this.deck[s]||this.surf[s]&&this.raw[s]>n+.005)&&r++}return r>i*.3}under(e,t,n){let r=[0,0,0,0],i=0;for(let n=-3;n<=3;n++)for(let a=-2;a<=2;a++)r[this.surf[this.idx(e+a*this.C,t+n*this.C)]]++,i++;let a=r.indexOf(Math.max(r[1],r[2],r[3]),1);return r[a]>i*.22?[``,`rock`,`wood`,`metal`][a]:this.deck[this.idx(e,t)]?`wood`:t<-23.3&&t>-43&&e>-1?`rock`:n.some(n=>{let r=n.box;return e>r.min.x-1.6&&e<r.max.x+1.6&&t>r.min.z-2.2&&t<r.max.z+2.2})?`mud`:`grit`}plug(e,t){let{C:n,W:r,H:i,dist:a,floor:o}=this,s=new Set,c=r,l=i,u=0,d=0,f=e=>{let t=e%r,n=e/r|0;s.add(e),c=Math.min(c,t),l=Math.min(l,n),u=Math.max(u,t),d=Math.max(d,n)};for(let t of e)t.traverse(e=>{e.isMesh&&this.each(e,(e,t)=>{let n=t-o[e];n>.3&&n<1.25&&f(e)})});for(let e=l,i=d;e<=i;e++)for(let i=c,a=u;i<=a;i++)t(this.x0+(i+.5)*n,this.z0+(e+.5)*n)&&f(e*r+i);let p=Math.ceil(3.2/n),m=Math.max(1,c-p),h=Math.max(1,l-p),g=Math.min(r-2,u+p)-m,_=Math.min(i-2,d+p)-h,v=new Float32Array(g*_),y=n*Math.SQRT2;for(let e=0;e<_;e++)v.set(a.subarray((h+e)*r+m,(h+e)*r+m+g),e*g);let b=v.slice();for(let e of s){let t=e%r-m,n=(e/r|0)-h;b[n*g+t]=0}for(let e=1;e<_-1;e++)for(let t=1;t<g-1;t++){let r=e*g+t;b[r]=Math.min(b[r],b[r-1]+n,b[r-g]+n,b[r-g-1]+y,b[r-g+1]+y)}for(let e=_-2;e>0;e--)for(let t=g-2;t>0;t--){let r=e*g+t;b[r]=Math.min(b[r],b[r+1]+n,b[r+g]+n,b[r+g+1]+y,b[r+g-1]+y)}return{i:m,j:h,w:g,h:_,open:v,shut:b}}fit(e,t){let n=t?e.shut:e.open;for(let t=0;t<e.h;t++)this.dist.set(n.subarray(t*e.w,(t+1)*e.w),(e.j+t)*this.W+e.i)}move(e,t,n,r){let i=Math.max(1,Math.ceil(Math.hypot(t,n)/.03));for(let a=0;a<i;a++){let a=e.x,o=e.z;e.x+=t/i,e.z+=n/i;for(let t=0;t<4;t++){let t=this.sample(this.dist,e.x,e.z);if(t>=r)break;let n=this.sample(this.dist,e.x+.05,e.z)-this.sample(this.dist,e.x-.05,e.z),i=this.sample(this.dist,e.x,e.z+.05)-this.sample(this.dist,e.x,e.z-.05),a=Math.hypot(n,i);if(a<1e-5)break;e.x+=n/a*(r-t),e.z+=i/a*(r-t)}if(this.sample(this.dist,e.x,e.z)<r-.015){e.x=a,e.z=o;break}}}ray(e,t,n=14){for(let r=.1;r<n;r+=.08){let n=e.x+t.x*r,i=e.y+t.y*r,a=e.z+t.z*r,o=this.idx(n,a);if(this.dist[o]<=0||i<this.floor[o]||i>Math.min(this.ceil[o],5))return r}return n}},v8=class e extends uc{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new J(8355711):new J(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,c=n.shader||e.ReflectorShader,l=n.multisample===void 0?4:n.multisample,u=new So,d=new G,f=new G,p=new G,m=new q,h=new G(0,0,-1),g=new tr,v=new G,y=new G,b=new tr,x=new q,S=new rr(a,o,{samples:l,type:_}),C=new np({name:c.name===void 0?`unspecified`:c.name,uniforms:Ef.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});C.uniforms.tDiffuse.value=S.texture,C.uniforms.color.value=i,C.uniforms.textureMatrix.value=x,this.material=C,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(f.setFromMatrixPosition(r.matrixWorld),p.setFromMatrixPosition(n.matrixWorld),m.extractRotation(r.matrixWorld),d.set(0,0,1),d.applyMatrix4(m),v.subVectors(f,p),v.dot(d)>0&&this.forceUpdate===!1)return;v.reflect(d).negate(),v.add(f),m.extractRotation(n.matrixWorld),h.set(0,0,-1),h.applyMatrix4(m),h.add(p),y.subVectors(f,h),y.reflect(d).negate(),y.add(f),i.position.copy(v),i.up.set(0,1,0),i.up.applyMatrix4(m),i.up.reflect(d),i.lookAt(y),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),i.projectionMatrix.elements[8]*=-1,i.projectionMatrix.elements[12]*=-1,x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(i.projectionMatrix),x.multiply(i.matrixWorldInverse),x.multiply(r.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(i.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(b.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],b.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],b.z=-n.far,b.w=1):(b.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],b.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],b.z=-1,b.w=(1+a.elements[10])/a.elements[14]),g.multiplyScalar(2/g.dot(b)),a.elements[2]=g.x,a.elements[6]=g.y,i.isOrthographicCamera?(a.elements[10]=g.z-s,a.elements[14]=g.w-1):(a.elements[10]=g.z+1-s,a.elements[14]=g.w),r.visible=!1;let o=e.getRenderTarget(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(S),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let _=n.viewport;_!==void 0&&e.state.viewport(_),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=()=>{super.dispose(),S.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};v8.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var y8=14,b8=12;function x8(e=64){let t=new Float32Array(e*e*e),n=e=>e*e*e*(e*(e*6-15)+10),r=1234567,i=()=>(r=r*1664525+0x3c6ef35f>>>0)/4294967296;for(let[r,a]of[[4,1],[8,.5],[16,.25],[32,.12]]){let o=new Float32Array(r*r*r*3);for(let e=0;e<o.length;e+=3){let t=i()*2-1,n=i()*6.2832,r=Math.sqrt(1-t*t);o[e]=r*Math.cos(n),o[e+1]=r*Math.sin(n),o[e+2]=t}let s=[...Array(e)].map((t,i)=>{let a=i*r/e,o=Math.floor(a),s=a-o;return[o,(o+1)%r,s,n(s)]}),c=(e,t,n,i,a,s)=>{let c=((n*r+t)*r+e)*3;return o[c]*i+o[c+1]*a+o[c+2]*s};for(let n=0,r=0;n<e;n++){let[i,o,l,u]=s[n];for(let n=0;n<e;n++){let[d,f,p,m]=s[n];for(let n=0;n<e;n++,r++){let[e,h,g,_]=s[n],v=c(e,d,i,g,p,l),y=c(h,d,i,g-1,p,l),b=c(e,f,i,g,p-1,l),x=c(h,f,i,g-1,p-1,l),S=c(e,d,o,g,p,l-1),C=c(h,d,o,g-1,p,l-1),w=c(e,f,o,g,p-1,l-1),T=c(h,f,o,g-1,p-1,l-1),E=v+(y-v)*_,D=b+(x-b)*_,O=S+(C-S)*_,k=w+(T-w)*_,A=E+(D-E)*m,j=O+(k-O)*m;t[r]+=a*(A+(j-A)*u)}}}}let a=new Uint8Array(t.length);for(let e=0;e<a.length;e++)a[e]=Math.max(0,Math.min(255,127.5+t[e]*165));let o=new ar(a,e,e,e);return o.format=O,o.minFilter=o.magFilter=s,o.wrapS=o.wrapT=o.wrapR=yu,o.unpackAlignment=1,o.needsUpdate=!0,o}var S8=`varying vec4 vK; varying float vW;
  float fleck(float a, float b, float t){ float sd=fract(a*31.7+b*.37), w=mix(.5,2.6,fract(sd*17.))*(fract(sd*5.)>.5?1.:-1.); bool sliver=sd<.22;
    float thin=sliver?mix(.13,.24,fract(sd*23.)):mix(.42,.92,fract(sd*9.))*(.32+.68*abs(cos(t*w+b*3.))); vK=vec4(b+t*w*.45,thin,sd*40.,(fract(sd*41.)-.5)*(sliver?.9:.5)); return sliver?2.1:1.25; }`,C8=`varying vec4 vK; varying float vW;
  float torn(){ vec2 q=(gl_PointCoord-.5)*2.2; float c=cos(vK.x), s=sin(vK.x); q=mat2(c,-s,s,c)*q; q.y+=vK.w*(q.x*q.x-.3); q.y/=vK.y; float a=atan(q.y,q.x), e=.70+.15*sin(a*2.+vK.z)+.13*sin(a*3.-vK.z*1.7)+.09*sin(a*5.+vK.z*2.3)+.05*sin(a*9.+vK.z*3.1);
    float r=length(q)/e, f=clamp(vW+.22,.3,1.); return smoothstep(1.+f*.5,1.-f,r)*(.72+.28*sin(q.x*5.+vK.z)*sin(q.y*4.-vK.z)); }`;function w8(e,t,n=2400){let r=new Float32Array(n*3),i=new Float32Array(n*4);for(let a=0;a<n;a++){let n=Math.random()<.6,o=Math.random()*6.28,s=Math.sqrt(Math.random())*(n?1.7:1.25),c=n?0:.35+.65*Math.random();r.set([e.x+(t.x-e.x)*c+Math.cos(o)*s,Math.random()*3.6,e.z+(t.z-e.z)*c+Math.sin(o)*s],a*3),i.set([Math.random(),Math.random()*6.28,+(Math.random()<.14),Math.random()],a*4)}let a=new mo;a.setAttribute(`position`,new Ca(r,3)),a.setAttribute(`k`,new Ca(i,4));let o={age:{value:0},floorY:{value:e.y},lp:{value:new G},ld:{value:new G},lc:{value:new J},li:{value:0},px:{value:600},hit:{value:t.clone()}},s=new su(a,new np({transparent:!0,depthWrite:!1,blending:2,uniforms:o,vertexShader:S8+`attribute vec4 k; uniform float age, floorY, li, px; uniform vec3 lp, ld, hit; varying float vA, vS;
      void main(){ float sp=mix(mix(.09,.30,k.w*k.w),mix(.9,1.9,k.w),k.z), run=position.y+age*sp, turn=floor(run/3.6); vec3 p=position; p.y=floorY+3.6-mod(run,3.6);
        p.xz+=vec2(sin(turn*12.9+k.y),cos(turn*7.7+k.y))*.35+vec2(sin(age*.7+k.y),cos(age*.55+k.y*2.))*.09*(1.-k.z)+vec2(sin(age*2.1+k.y*3.),cos(age*1.7+k.y))*.018*(1.-k.z);
        vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; float z=max(-v.z,.05), r=mix(.0016,.0062,pow(fract(k.x*7.3),2.2)), s=r*px/z, soft=1.+.12/z, big=fleck(k.x,k.y,age*(1.+k.z)); gl_PointSize=clamp(s*soft*big*1.9,2.6,34.); vW=2.4/gl_PointSize; float e=min(1.,s*s*big*big/(gl_PointSize*gl_PointSize)*6.);
        float alive=1.-smoothstep(-.06,.04,k.x-(.07+.93*exp(-max(0.,age-6.)/34.))); vec3 l=p-lp; float d2=dot(l,l), c=dot(l/sqrt(d2),ld);
        float lit=smoothstep(.80,.97,c)+.22*smoothstep(.2,.9,c); vA=alive*e*smoothstep(.22,.5,z)*lit*li/(d2+.9)*.42*(.65+.35*sin(age*1.3+k.y*3.));
        vS=alive*e*smoothstep(.22,.5,z)*.16*exp(-dot(p.xz-hit.xz,p.xz-hit.xz)/3.5); }`,fragmentShader:C8+`uniform vec3 lc; varying float vA, vS; void main(){ gl_FragColor=vec4((lc*vA+vec3(.75,.86,1.)*vS)*torn()*.5,1.); }`}));return s.frustumCulled=!1,s.U=o,s}var T8=`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,E8=class{constructor(e,t,n,r){Object.assign(this,{renderer:e,scene:t,camera:n,lamp:r}),this.ortho=new oh(-1,1,1,-1,0,1),this.tri=new uc(new bf(2,2)),this.tri.frustumCulled=!1,this.mist=new np({depthTest:!1,depthWrite:!1,vertexShader:T8,uniforms:{tNoise:{value:x8()},tDepth:{value:null},tShadow:{value:null},invVP:{value:new q},shadowM:{value:null},cam:{value:new G},lp:{value:new G},ld:{value:new G},lc:{value:new J},li:{value:0},time:{value:0},steps:{value:28},density:{value:.04},sunTop:d8.top,sunHit:d8.hit,sunShade:d8.shade,dust:{value:1}},fragmentShader:`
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
        }`}),this.soft=new np({depthTest:!1,depthWrite:!1,vertexShader:T8,uniforms:{t:{value:null},px:{value:new W}},fragmentShader:`uniform sampler2D t; uniform vec2 px; varying vec2 vUv; void main(){ vec2 a=px*-1.5, b=px*.5; gl_FragColor=(texture2D(t,vUv+a)+texture2D(t,vUv+b)+texture2D(t,vUv+vec2(a.x,b.y))+texture2D(t,vUv+vec2(b.x,a.y)))*.25; }`}),this.final=new np({depthTest:!1,depthWrite:!1,vertexShader:T8,uniforms:{tScene:{value:null},tMist:{value:null},texel:{value:new W},mpx:{value:new W},time:{value:0},exposure:{value:1},glitch:{value:0},aspect:{value:1.7},flare:{value:0}},fragmentShader:`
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
        }`})}resize(e,t,n){this.rt?.depthTexture.dispose(),this.rt?.dispose(),this.mrt?.dispose(),this.mrt2?.dispose(),this.rt=new rr(e,t,{type:_,samples:n,depthTexture:new du(e,t,h)});let r=Math.ceil(e/2),i=Math.ceil(t/2);this.mrt=new rr(r,i,{type:_,depthBuffer:!1}),this.mrt2=this.mrt.clone(),this.soft.uniforms.px.value.set(1/r,1/i),this.final.uniforms.texel.value.set(1/e,1/t),this.final.uniforms.mpx.value.set(1/r,1/i),this.final.uniforms.aspect.value=e/t}pass(e,t){this.tri.material=e,this.renderer.setRenderTarget(t),this.renderer.render(this.tri,this.ortho)}render(e,t,n){let{renderer:r,camera:i,lamp:a}=this,o=this.mist.uniforms,s=this.final.uniforms;r.setRenderTarget(this.rt),r.render(this.scene,i),o.tDepth.value=this.rt.depthTexture,o.tShadow.value=a.shadow.map?.depthTexture??null,o.shadowM.value=a.shadow.matrix,o.invVP.value.multiplyMatrices(i.matrixWorld,i.projectionMatrixInverse),o.cam.value.setFromMatrixPosition(i.matrixWorld),o.lp.value.copy(a.position),o.ld.value.copy(a.target.position).sub(a.position).normalize(),o.lc.value.copy(a.color),o.li.value=a.intensity,o.time.value=e,this.pass(this.mist,this.mrt),this.soft.uniforms.t.value=this.mrt.texture,this.pass(this.soft,this.mrt2),s.tScene.value=this.rt.texture,s.tMist.value=this.mrt2.texture,s.time.value=e%600,s.exposure.value=t,s.glitch.value=n,s.flare.value=d8.flare.value*i.projectionMatrix.elements[5]*.5,this.pass(this.final,null)}},ex=()=>.95+Math.random()*.1,tx=.6,nx=null;async function rx(e,t){let n;for(let r of[`ogg`,`mp3`])try{let n=await fetch(`./assets/sound/${t}.${r}`);if(!n.ok)throw Error(`${t}: ${n.status}`);let i=await e.decodeAudioData(await n.arrayBuffer());return i.mp3=r===`mp3`,i}catch(e){n=e}throw n}async function ix(){let e=async e=>{let t=await fetch(`./assets/sound/${e}`);if(!t.ok)throw Error(`${e}: ${t.status}`);return t},t=new OfflineAudioContext(1,1,44100),n=e=>rx(t,e),[r,i,a]=await Promise.all([n(`clips`),n(`cave`),e(`clips.json`).then(e=>e.json())]),o={},s=Math.max(...Object.values(a).flat().map(([e,t])=>e+t)),c=r.getChannelData(0).subarray(r.mp3&&r.length-s*44100>1e3?1105:0);for(let e in a)o[e]=a[e].map(([e,n])=>{let r=Math.round(e*44100),i=Math.round(n*44100),a=t.createBuffer(1,i,44100);return a.copyToChannel(c.subarray(r,r+i),0),a});nx={bank:o,cave:i}}var ax=class{constructor(e=new AudioContext){let t=this.C=e;this.bank={...function(e){let t=e.sampleRate,n=(e=1,t=0)=>t+Math.random()*(e-t),r=e=>new Float32Array(Math.ceil(e*t)),i=(e,n,r,i,a,o,s=.002,c=i)=>{let l=0,u=0,d=0,f=0,p=Math.floor(n*t),m=Math.floor((s+r*2.2)*t);for(let n=0,h,g,_;n<m&&p+n<e.length;n++){if(!(n&31)){let e=2*Math.PI*Math.min(.45*t,i*(c/i)**+Math.min(1,n/m))/t,r=Math.sin(e)/(2*a),o=1+r;h=r/o,g=-2*Math.cos(e)/o,_=(1-r)/o}let v=Math.random()*2-1,y=h*(v-u)-g*d-_*f;u=l,l=v,f=d,d=y;let b=n/t;e[p+n]+=y*o*Math.sqrt(a)*(b<s?b/s:Math.exp(-(b-s)/r*2.3))}},a=(e,n,r,i,a,o=1)=>{let s=Math.floor(n*t),c=Math.floor(i*3*t),l=0;for(let n=0;n<c&&s+n<e.length;n++){let c=n/t;l+=2*Math.PI*r*(1+(o-1)*Math.min(1,c/i))/t,e[s+n]+=Math.sin(l)*a*Math.min(1,c/.0012)*Math.exp(-c/i*2.3)}},o=(e,t,r,a,o,s,c)=>{for(let l=0;l<a;l++)i(e,t+Math.random()**1.6*r,n(.014,.004),n(s,o),2.2,c*n(1,.15),6e-4)},s=(e,t,r,i,o,s,c)=>{for(let l=0;l<i;l++)a(e,t+Math.random()*r,n(s,o),n(.05,.015),c*n(1,.2),n(1.6,1.1))},c={grit:e=>{i(e,0,.05,105,.8,1.1),o(e,0,.09,26,1300,5200,.55),i(e,.11,.05,150,.8,.4),o(e,.11,.11,22,1700,6e3,.4)},mud:e=>{i(e,0,.07,90,.9,1.1,.006),i(e,.01,.09,420,1.2,.55,.02,230),i(e,n(.2,.15),.08,380,1.6,.42,.045,1250),s(e,.14,.14,7,260,820,.1)},rock:e=>{i(e,0,.022,2300,.8,.55,8e-4),i(e,0,.05,190,1.4,.9),i(e,.09,.05,3200,.7,.16,.02),o(e,.02,.16,8,2200,6500,.3),i(e,.12,.03,240,1.4,.35)},wood:e=>{i(e,0,.055,n(125,95),.8,1.1,.002),i(e,0,.022,n(420,320),.8,.4,.001),o(e,.004,.07,9,900,3200,.22),i(e,.1,.045,140,.8,.45,.004),i(e,.09,.07,1500,.6,.12,.03),o(e,.1,.1,9,1300,4500,.2)},metal:e=>{i(e,0,.045,n(150,115),.8,1.1,.0015),i(e,0,.012,1900,.6,.3,6e-4),i(e,.03,.1,2600,.6,.13,.03,1700),o(e,.01,.12,14,1800,5200,.26),i(e,.11,.045,170,.8,.4,.004),o(e,.11,.09,9,1700,5e3,.22)},crawl:e=>{i(e,0,.2,700,.6,.42,.1,1150),i(e,n(.08,.02),.04,170,1,.8),o(e,.02,.36,26,1500,5600,.3),i(e,.3,.13,480,.8,.3,.07,800)},bare:e=>{i(e,0,.045,165,1,1),i(e,0,.03,950,.9,.35,.002,520),i(e,.09,.05,1500,.7,.1,.03)},pat:e=>{i(e,0,.012,n(2600,1500),1.1,.55,5e-4),i(e,.002,.03,520,1.5,.45),o(e,.008,.05,5,3e3,7e3,.16)}},l={crawl:.8,pat:.2},u={};for(let n in c)u[n]=Array.from({length:6},()=>{let i=r(l[n]??.5);c[n](i);let a=0;for(let e of i)a=Math.max(a,Math.abs(e));let o=Math.floor(.03*t);for(let e=0;e<i.length;e++)i[e]*=.9/a*Math.min(1,(i.length-e)/o);let s=e.createBuffer(1,i.length,t);return s.copyToChannel(i,0),s});return u}(t),...nx.bank},this.out=t.createGain(),this.out.gain.value=.9;let n=this.lim=t.createDynamicsCompressor();n.threshold.value=-10,n.ratio.value=8;let r=t.createWaveShaper(),i=new Float32Array(2049);for(let e=0;e<i.length;e++){let t=(e/1024-1)*4,n=Math.abs(t);i[e]=Math.sign(t)*(n<.6?n:.6+.3*Math.tanh((n-.6)/.3))}r.curve=i;let a=t.createGain();a.gain.value=.25,this.out.connect(n).connect(a).connect(r).connect(t.destination),this.noise=t.createBuffer(1,t.sampleRate*3,t.sampleRate);let o=this.noise.getChannelData(0);for(let e=0;e<o.length;e++)o[e]=Math.random()*2-1;let s=t.sampleRate*3.2,c=t.createBuffer(2,s,t.sampleRate);for(let e=0;e<2;e++){let t=c.getChannelData(e),n=0;for(let e=0;e<s;e++){let r=e/s;n+=(Math.random()*2-1-n)*(.55-.45*r),t[e]=n*(1-r)**3.2*(e<900?e/900:1)}}this.verb=t.createConvolver(),this.verb.buffer=c;let l=t.createGain();l.gain.value=.55,this.verb.connect(l).connect(this.out);let u=this.loop(`bandpass`,170,.5,.05),d=t.createOscillator(),f=t.createGain();d.frequency.value=.06,f.gain.value=.028,d.connect(f).connect(u.gain),d.start(),this.loop(`lowpass`,70,.7,.2);let p=t.createBufferSource(),m=t.createGain();p.buffer=nx.cave,p.loop=!0,m.gain.value=.16,p.connect(m).connect(this.out),p.start(0,Math.random()*60)}loop(e,t,n,r){let i=this.C,a=i.createBufferSource(),o=i.createBiquadFilter(),s=i.createGain();return a.buffer=this.noise,a.loop=!0,a.loopStart=Math.random(),o.type=e,o.frequency.value=t,o.Q.value=n,s.gain.value=r,a.connect(o).connect(s).connect(this.out),a.start(),s}listener(e,t){let n=this.C.listener;n.positionX?(n.positionX.value=e.x,n.positionY.value=e.y,n.positionZ.value=e.z,n.forwardX.value=t.x,n.forwardY.value=t.y,n.forwardZ.value=t.z):(n.setPosition(e.x,e.y,e.z),n.setOrientation(t.x,t.y,t.z,0,1,0))}at(e,t=.6,n=0){this.k=ex();let r=this.C,i=r.createGain(),a=i;if(n&&(a=r.createBiquadFilter(),a.type=`lowpass`,a.frequency.value=n,i.connect(a)),e){let t=new PannerNode(r,{panningModel:`HRTF`,distanceModel:`inverse`,refDistance:1.2,rolloffFactor:1.1,positionX:e.x,positionY:e.y,positionZ:e.z});a.connect(t),a=t}a.connect(this.out);let o=r.createGain();return o.gain.value=t,a.connect(o).connect(this.verb),i}hit(e,t,n=1,r=1,i=0){let a=this.C,o=this.bank[t],s=a.createBufferSource(),c=a.createGain();this.last??={};let l=Math.floor(Math.random()*o.length);l===this.last[t]&&(l=(l+1)%o.length),this.last[t]=l,s.buffer=o[l],s.playbackRate.value=r*ex(),c.gain.value=n,s.connect(c).connect(e),s.start(a.currentTime+i)}burst(e,{f:t=800,q:n=1,type:r=`bandpass`,g:i=.3,a=.004,d:o=.12,delay:s=0,to:c=t}){let l=this.C,u=l.currentTime+s,d=l.createBufferSource(),f=l.createBiquadFilter(),p=l.createGain();d.buffer=this.noise,f.type=r,f.Q.value=n,f.frequency.setValueAtTime(t*this.k,u),f.frequency.exponentialRampToValueAtTime(c*this.k,u+a+o),p.gain.setValueAtTime(1e-4,u),p.gain.linearRampToValueAtTime(i,u+a),p.gain.exponentialRampToValueAtTime(1e-4,u+a+o),d.connect(f).connect(p).connect(e),d.start(u,Math.random()*2),d.stop(u+a+o+.05)}tone(e,t,n,r,i,a=0){let o=this.C,s=o.currentTime+a,c=o.createOscillator(),l=o.createGain();c.frequency.setValueAtTime(t*this.k,s),c.frequency.exponentialRampToValueAtTime(n*this.k,s+i*.6),l.gain.setValueAtTime(1e-4,s),l.gain.linearRampToValueAtTime(r,s+.003),l.gain.exponentialRampToValueAtTime(1e-4,s+i),c.connect(l).connect(e),c.start(s),c.stop(s+i+.05)}drip(e,t,n=1){this.hit(this.at(e,1.5,t?0:3200),`drip`,(t?3.6:6.5)*n*(.6+Math.random()*.5),t?1:1.4)}step(e,t){let n=e===`deep`,r=this.at(null,e===`crawl`?.25:.4),i={grit:.52,mud:.36,rock:.52,wood:.46,metal:.46,water:.36,deep:.42,crawl:.34}[e];this.hit(r,e,tx*i*(t?1.4:1)*(.85+Math.random()*.3),t&&!n?1.06:1)}breath(e,t=1){let n=this.bank[e];this.nth??={};let r=this.nth[e]=((this.nth[e]??Math.floor(Math.random()*n.length))+1)%n.length,i=ex();this.hush();let a=this.C,o=a.createBufferSource(),s=this.air=a.createGain();return o.buffer=n[r],o.playbackRate.value=i,s.gain.value=t,o.connect(s).connect(this.at(null,.1)),o.start(),this.turns??=new WeakMap,this.turns.has(n[r])||this.turns.set(n[r],function(e){let t=e.getChannelData(0),n=Math.floor(e.sampleRate*.05),r=Math.floor(t.length/n),i=r*.45,a=1/0;for(let e=Math.floor(r*.28);e<r*.66;e++){let r=0;for(let i=(e-1)*n;i<(e+2)*n;i++)r+=(t[i]??0)**2;r<a&&(a=r,i=e)}return(i+.5)*n/e.sampleRate}(n[r])),this.outAt=this.turns.get(n[r])/i,n[r].duration/i}hush(){if(!this.air)return;let e=this.air.gain,t=this.C.currentTime;e.cancelScheduledValues(t),e.setTargetAtTime(0,t,.03),this.air=null}cough(e,t=.55){this.hush();let n=this.C,r=n.createBufferSource(),i=n.createGain();r.buffer=this.bank.cough[e];let a=r.playbackRate.value=ex();return i.gain.value=t,r.connect(i).connect(this.at(null,.3)),r.start(),r.buffer.duration/a}scream(e){this.hit(this.at(e,.7),`scream`,1.7)}howl(e,t=1,n){let r=n?`answer`:`howl`;this.bank[r]&&this.hit(this.at(e,.7),r,6*t)}async loadHowls(){let e=await Promise.all([0,1,2,3,4].map(e=>rx(this.C,`howl_${e}`)));this.bank.howl=e.slice(0,3),this.bank.answer=e.slice(3)}knock(e,t=1,n=0){let r=this.at(e,1.4-.7*n,900+2200*n),i=t*(17-6*n);this.burst(r,{f:92,type:`lowpass`,g:1.5*i,a:.002,d:.13}),this.burst(r,{f:330,to:210,q:.9,g:.7*i,a:.001,d:.045}),this.hit(r,`wood`,.55*i,.7)}strain(e){this.hush();let t=this.at(null,.15);this.hit(t,`effort`,.48,e?.96:1.03),this.hit(t,`crawl`,.16,.9,.1)}creak(e,t=1){let n=this.C,r=this.at(e,1.2),i=n.currentTime,a=n.createOscillator(),o=n.createBiquadFilter(),s=n.createGain(),c=210+Math.random()*120;a.type=`sawtooth`,a.frequency.setValueAtTime(c*this.k,i),a.frequency.linearRampToValueAtTime(c*(1.15+Math.random()*.25)*this.k,i+.45),o.type=`bandpass`,o.frequency.value=c*4.2*this.k,o.Q.value=9,s.gain.setValueAtTime(1e-4,i),s.gain.linearRampToValueAtTime(.16*t,i+.12),s.gain.exponentialRampToValueAtTime(1e-4,i+.6),a.connect(o).connect(s).connect(r),a.start(i),a.stop(i+.65)}thud(e=1){let t=this.at(null,.8);this.burst(t,{f:75,type:`lowpass`,g:.9*e,d:.28}),this.burst(t,{f:900,to:300,q:.8,g:.3*e,d:.1}),this.burst(t,{f:2600,q:4,g:.16*e,d:.05,delay:.09})}bare(e,t=1,n=0){this.hit(this.at(e,.9),`bare`,2.4*t,1,n)}wade(e,t=1){this.hit(this.at(e,1),`deep`,.85*t,.92)}rasp(e,t=1,n=1.6){let r=this.C,i=this.at(e,.7),a=r.currentTime,o=r.createBufferSource(),s=r.createBiquadFilter(),c=r.createGain(),l=r.createGain(),u=r.createOscillator(),d=r.createGain();o.buffer=this.noise,o.loop=!0,s.type=`bandpass`,s.Q.value=2.2,s.frequency.setValueAtTime(740*this.k,a),s.frequency.linearRampToValueAtTime(1620*this.k,a+n*.6),s.frequency.linearRampToValueAtTime(980*this.k,a+n),c.gain.setValueAtTime(1e-4,a),c.gain.linearRampToValueAtTime(.5*t,a+n*.45),c.gain.exponentialRampToValueAtTime(1e-4,a+n),u.type=`sawtooth`,u.frequency.setValueAtTime(23*this.k,a),u.frequency.linearRampToValueAtTime(34*this.k,a+n),d.gain.value=.55,l.gain.value=.5,u.connect(d).connect(l.gain),o.connect(s).connect(l).connect(c).connect(i),o.start(a,Math.random()),u.start(a),o.stop(a+n+.05),u.stop(a+n+.05)}sting(){let e=this.C,t=this.at(null,.9),n=e.currentTime;for(let[r,i]of[[61,.3],[64.7,.26],[185,.1],[277,.08],[831,.035]]){let a=e.createOscillator(),o=e.createGain();a.type=`sawtooth`,a.frequency.setValueAtTime(r*1.06*this.k,n),a.frequency.exponentialRampToValueAtTime(r*.93*this.k,n+1.3),o.gain.setValueAtTime(1e-4,n),o.gain.linearRampToValueAtTime(i,n+.03),o.gain.exponentialRampToValueAtTime(1e-4,n+1.5),a.connect(o).connect(t),a.start(n),a.stop(n+1.6)}this.rasp(null,1.5,1)}crash(e,t,n=1){let r=this.at(e,1.1),i=(e,t)=>e+Math.random()*(t-e),a=t!==`timber`,o=t===`machine`?1.35:1;n*=1.5;for(let[e,t]of[[0,1],[i(.1,.17),.5],[i(.26,.4),.26]])if(this.burst(r,{f:i(70,100)/o,type:`lowpass`,g:1.3*t*n*o,a:.003,d:.26,delay:e}),this.hit(r,a?`metal`:`wood`,1.9*t*n,i(.62,.85)/o,e),this.burst(r,{f:i(420,700),to:240,q:.8,g:.8*t*n,a:.002,d:.1,delay:e}),a){this.hit(r,`chain`,+t*n,i(.55,.75),e+.02);for(let a=0;a<4;a++)this.burst(r,{f:i(900,4200),q:2.2,g:.32*t*n,a:.001,d:i(.05,.22),delay:e+i(0,.03)})}for(let e=0;e<9;e++)this.hit(r,`pat`,i(.2,.7)*n,i(.7,1.5),i(.15,1.3))}splash(){let e=this.at(null,.7);this.burst(e,{f:130,to:55,type:`lowpass`,g:1.3,a:.004,d:.7}),this.burst(e,{f:1500,to:380,q:.5,g:.8,a:.01,d:.55});for(let t=0;t<3;t++)this.hit(e,`deep`,1.1-t*.25,.7+t*.12,t*.09);let t=this.C,n=t.currentTime,r=t.createBiquadFilter();r.type=`lowpass`,r.frequency.setValueAtTime(9e3,n+.15),r.frequency.exponentialRampToValueAtTime(260,n+.75),this.out.disconnect(),this.out.connect(r).connect(this.lim),this.under=!0}bubbles(e=1){let t=this.at(null,.2),n=0;for(let r=0;r<11;r++){let r=120+Math.random()*170;this.tone(t,r,r*1.7,.5*e*Math.random(),.09,n),this.burst(t,{f:220,q:.8,g:.7*e*Math.random(),a:.02,d:.1,delay:n}),n+=.03+Math.random()*.12}}snap(){let e=this.at(null,.3);this.burst(e,{f:2100+Math.random()*900,q:3,g:.75,a:.001,d:.022}),this.burst(e,{f:640,q:1.6,g:.5,a:.001,d:.035}),this.burst(e,{f:1300,to:500,q:.8,g:.1,a:.05,d:.09,delay:.03})}heave(e,t=1){t*=2.8;let n=this.at(null,.7),r=(e,t)=>e+Math.random()*(t-e),i=0;for(;i<e;){let a=i/e,o=t*Math.min(1,a*6+.25)*(1-.55*a)*r(.35,1),s=r(.07,.24);this.burst(n,{f:r(170,330),to:r(140,420),q:.6,g:.62*o,a:s*.4,d:s,delay:i}),Math.random()<.7&&this.burst(n,{f:r(1100,2600),to:r(800,1800),q:.8,g:.13*o,a:s*.3,d:s*.8,delay:i+r(0,.05)}),i+=s*r(.35,.8)}for(let i=Math.floor(r(1,4));i--;)this.burst(n,{f:r(1800,3800),q:3,g:r(.05,.16)*t,a:.002,d:r(.02,.05),delay:r(0,e)});Math.random()<.6&&this.burst(n,{f:85,type:`lowpass`,g:.7*t,a:.01,d:.2,delay:e*r(.8,1)})}fade(e){let t=this.out.gain,n=this.C.currentTime;t.setValueAtTime(t.value,n),t.linearRampToValueAtTime(1e-4,n+e)}click(){let e=this.at(null,.15);this.burst(e,{f:2600,q:3,g:.3,a:.001,d:.02}),this.burst(e,{f:1500,q:3,g:.2,a:.001,d:.025,delay:.045})}chain(e,t=1){this.hit(this.at(e,1),`chain`,2.4*t)}farChain(e){this.hit(this.at(e,2.6,2400),`far`,16,.86)}scrape(e){let t=this.at(e,1.1);for(let e=0;e<3;e++){let n=e*.85+Math.random()*.1,r=n+.5;for(;n<r;)this.burst(t,{f:1500+1700*(r-n)+Math.random()*500,q:5,g:1.7*(.4+Math.random()*.6),a:.002,d:.022,delay:n}),n+=.009+Math.random()*.013}}trickle(e,t=1,n=0){let r=this.at(e,1),i=n,a=5+Math.random()*9|0;for(let e=0;e<a;e++)this.hit(r,Math.random()<.3?`rock`:`pat`,t*(.25+.6*Math.random()),.6+Math.random()*.9,i),i+=.04+Math.random()*Math.random()*.4;this.burst(r,{f:1900,to:900,q:.5,g:.1*t,a:.3,d:1.1,delay:n})}aftermath(e){let t=this.C,n=t.currentTime+.05,r=this.at(null,.8);this.burst(r,{f:95,to:42,type:`lowpass`,g:.9,a:.05,d:4.2}),this.burst(r,{f:320,to:110,q:.5,g:.35,a:.1,d:3});for(let t=0;t<9;t++)this.hit(this.at(e,.9),`rock`,1.5*(1-t/11),.35+Math.random()*.35,.05+t*.21+Math.random()*.2);this.trickle(e,1.2,.7),this.trickle(e,.9,2.3),this.trickle(e,.6,4.2);for(let[e,r]of[[3650,.02],[3707,.014]]){let i=t.createOscillator(),a=t.createGain();i.frequency.value=e*this.k,a.gain.setValueAtTime(r,n),a.gain.exponentialRampToValueAtTime(1e-4,n+7.5),i.connect(a).connect(this.out),i.start(n),i.stop(n+7.6)}}swell(){let e=this.C,t=this.at(null,.5),n=e.currentTime;for(let r of[43,45.6,86.5]){let i=e.createOscillator(),a=e.createGain();i.frequency.setValueAtTime(r*this.k,n),i.frequency.linearRampToValueAtTime(r*.92*this.k,n+4),a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(r>80?.07:.11,n+1.5),a.gain.linearRampToValueAtTime(1e-4,n+4),i.connect(a).connect(t),i.start(n),i.stop(n+4.1)}}groan(e,t=1){let n=this.C,r=this.at(e,1.6),i=n.currentTime,a=n.createOscillator(),o=n.createBiquadFilter(),s=n.createGain();a.type=`sawtooth`,a.frequency.setValueAtTime(52*this.k,i),a.frequency.linearRampToValueAtTime(37*this.k,i+3.4),o.type=`bandpass`,o.Q.value=5,o.frequency.setValueAtTime(140*this.k,i),o.frequency.linearRampToValueAtTime(260*this.k,i+1.4),o.frequency.linearRampToValueAtTime(110*this.k,i+3.4),s.gain.setValueAtTime(1e-4,i),s.gain.linearRampToValueAtTime(.8*t,i+1.1),s.gain.exponentialRampToValueAtTime(1e-4,i+3.6),a.connect(o).connect(s).connect(r),a.start(i),a.stop(i+3.8)}},ox=.07,sx=new G(0,1,0),cx=class{constructor(e){this.group=new ci;let t=e.chain.children,n=t[0].geometry,r=t[0].material;this.base=[t[0].quaternion.clone(),t[1].quaternion.clone()],this.list=e.hung.map((t,i)=>{let a=t.userData.links,o=t.userData.size,s=t.getWorldPosition(new G),c=new cl(n,r,a),l=a*ox*o;c.castShadow=c.receiveShadow=!0,c.position.copy(s),c.boundingSphere=new ro(new G(0,-l/2,0),l*.75+.3),this.group.add(c);let u={name:t.name,mesh:c,n:a,s:o,top:s,len:l,bottom:s.y-l,x:0,z:0,vx:0,vz:0,w2:9.8/(l*.72),twist:i*2.399%6.28,quiet:0,live:!0};return t.name===`DChain_Swing`&&(u.haunted=!0,u.dir=new W(-.94,.34),u.x=u.dir.x*.24,u.z=u.dir.y*.24),t.name===`DChain_Kibble`&&(u.kibble=e.kibble,u.kq=e.kibble.quaternion.clone(),u.kp=e.kibble.position.clone().sub(s),u.kh=u.kp.length()),u}),this.seenFor=0,this.tilt=new dn,this.q=new dn,this.tw=new dn,this.v=new G,this.p=new G,this.sc=new G,this.m=new q;for(let e of this.list)this.pose(e)}pose(e){let t=Math.min(.9,Math.hypot(e.x,e.z)),n=ox*e.s,r=t>1e-5?1/t:0,i=0,a=0;this.sc.setScalar(e.s);for(let o=0;o<e.n;o++){let s=t*(.75+.45*o/e.n),c=Math.sin(s),l=Math.cos(s);this.v.set(-e.x*r*c,l,-e.z*r*c),this.tilt.setFromUnitVectors(sx,this.v),this.tw.setFromAxisAngle(sx,e.twist+Math.sin(o*1.7+e.twist)*.12),this.q.copy(this.tilt).multiply(this.tw).multiply(this.base[o&1]),this.p.set(e.x*r*i,a,e.z*r*i),e.mesh.setMatrixAt(o,this.m.compose(this.p,this.q,this.sc)),i+=c*n,a-=l*n}if(e.mesh.instanceMatrix.needsUpdate=!0,e.ex=e.x*r*i,e.ez=e.z*r*i,e.kibble){let n=t*1.1;this.v.set(-e.x*r*Math.sin(n),Math.cos(n),-e.z*r*Math.sin(n)),this.tilt.setFromUnitVectors(sx,this.v),e.kibble.quaternion.copy(this.tilt).multiply(e.kq),this.p.copy(e.kp).applyQuaternion(this.tilt),e.kibble.position.copy(e.top).add(this.p)}}blockPlayer(e,t,n){let r=this.list.find(e=>e.kibble),i=r.kibble.position,a=e.x-i.x,o=e.z-i.z,s=Math.hypot(a,o);if(s>=.62||s<1e-4)return;let c=a/s,l=o/s;n.move(e,c*(.62-s),l*(.62-s),.2);let u=Math.max(0,-(t.x*c+t.y*l));r.vx-=c*u*.045,r.vz-=l*u*.045,r.hit=u>.2}update(e,t,n,r,i,a){if(t.pos.z>-23.5)return;let o=t.pos.y+t.eye*.75;for(let s of this.list){let c=s.top.y-o,l=Math.min(1,c/s.len),u=s.top.x+s.ex*l,d=s.top.z+s.ez*l,f=u-t.pos.x,p=d-t.pos.z,m=Math.hypot(f,p),h=!1;if(!s.kibble&&s.bottom<t.pos.y+t.eye&&m<.3){let t=m>.001?1/m:0,n=t?f*t:1,r=t?p*t:0,i=(.3-m)/Math.max(.6,c);s.vx+=n*i*60*e,s.vz+=r*i*60*e,s.vx*=Math.exp(-3*e),s.vz*=Math.exp(-3*e),h=!0,s.haunted&&=!1}if(h&&!s.touch&&i&&i.chain(this.v.set(u,o,d),1.2),s.touch=h,s.hit&&=(t.time>s.quiet&&(s.quiet=t.time+1.6,i?.creak(s.kibble.position,1.6)),!1),s.haunted){let a=s.vx;s.vx-=s.w2*s.x*e,s.vz-=s.w2*s.z*e,s.x+=s.vx*e,s.z+=s.vz*e;let c=1+(.24-Math.sqrt(s.x*s.x+s.z*s.z+(s.vx*s.vx+s.vz*s.vz)/s.w2))*e;s.x*=c,s.z*=c,s.vx*=c,s.vz*=c,a*s.vx<0&&i?.creak(this.v.set(s.top.x,s.top.y-.3,s.top.z),.9),this.v.set(s.top.x+s.ex,o,s.top.z+s.ez).sub(n.position);let l=this.v.length();t.level>.3&&l<8.5&&this.v.normalize().dot(r)>.95&&(this.seenFor+=e),this.seenFor>5&&(s.haunted=!1),s.live=!0}else{if(Math.abs(s.x)+Math.abs(s.z)+Math.abs(s.vx)+Math.abs(s.vz)<.0015&&!h){s.live&&(s.live=!1,this.pose(s));continue}s.live=!0;let t=s.bottom<a.level?1.5:s.kibble?.1:.3;s.vx+=(-s.w2*s.x-t*s.vx)*e,s.vz+=(-s.w2*s.z-t*s.vz)*e,s.x+=s.vx*e,s.z+=s.vz*e;let n=Math.hypot(s.x,s.z),r=s.kibble?.22:.5;n>r&&(s.x*=r/n,s.z*=r/n,s.vx*=.5,s.vz*=.5)}this.pose(s),s.bottom<a.level&&Math.hypot(s.vx,s.vz)>.06&&t.time>(s.ripple||0)&&(s.ripple=t.time+.7,a.ring(s.top.x+s.ex,s.top.z+s.ez,.12,t.time))}}},{clamp:lx,smoothstep:ux,lerp:dx}=un,fx=new G(.02,1.7,.24),px=new G(11.6,1.45,-59.3),mx=(e,t)=>{let n=1;for(;n<t.length-1&&t[n][0]<e;)n++;let[r,i]=t[n-1],[a,o]=t[n];return i+(o-i)*ux(e,r,a)},hx=(e,t)=>e+Math.random()*(t-e),gx=()=>{let e=[[.75,1],[.28,.35],[1.25,1.7],[.45,.6],[.95,1.2]].sort(()=>Math.random()-.5),t=[],n=5.4;e.forEach(([e,r],i)=>{e*=hx(.8,1.2),t.push([n,e,r,Math.min(1.15,.55+r*.4)]),n+=e+(Math.random()<.35?hx(.06,.18):hx(.4,1))});let r=t.reduce((e,t)=>e+t[2],0);for(let e of t)e[2]/=r;return t},_x=class{constructor(e){this.mine=e,this.state=`idle`,this.t=0,this.done=new Set,this.v=new G,this.d=new G,this.at=new G,this.q=new dn,this.e=new hr,this.show(!1)}get running(){return this.state!==`idle`}get held(){return[`face`,`fall`,`plunge`,`climb`,`over`].includes(this.state)}get over(){return this.state===`over`}cage(e,t,n){this.parts??=[`Cage`,`CageGate`].map(e=>{let t=this.mine.root.getObjectByName(e);return[t,t.position.clone(),t.quaternion.clone()]});let r=this.parts[0][1];this.q.setFromEuler(this.e.set(t,0,n));for(let[t,n,i]of this.parts)t.position.copy(n).sub(r).applyQuaternion(this.q).add(r),t.position.y-=e,t.quaternion.copy(this.q).multiply(i)}show(e){this.mine.caged.visible=this.mine.close.visible=e}go(e){this.state=e,this.t=0}once(e,t,n){t&&!this.done.has(e)&&(this.done.add(e),n())}level(){let e=this.t;switch(this.state){case`near`:return .92;case`glimpse`:return mx(e,[[0,.92],[.09,.06],[.17,.06],[.22,1.5],[.5,1.5],[.56,0]]);case`dark`:return 0;case`drop`:return mx(e,[[0,0],[.16,.7],[.3,.35],[.5,1.6],[3.2,1.6],[4.2,.92]]);case`wait`:return .92+.05*Math.sin(e*4.3)*Math.sin(e*1.9);case`drained`:return mx(e,[[0,this.from??.5],[.4,.12],[.9,.4],[1.7,0],[9,0]]);case`taken`:return 0;case`climb`:return this.saved.lit;case`face`:return mx(e,this.dead?[[0,0],[.1,.34],[.3,.26],[.48,.15],[1,.13]]:[[0,.92],[.12,.38],[.3,.28],[.48,.16],[1,.14]]);case`fall`:return mx(e,[[0,.28],[.5,.3],[.9,.95],[2.1,.9],[2.4,0],[2.75,0],[2.84,.5],[3.06,.13],[4.6,.12],[4.8,0],[4.95,0],[5.2,.6],[this.end-1.6,.5],[this.end-.7,0],[this.end,0]])*(this.dead?.55:1);case`plunge`:return mx(e,[[0,.95],[.75,.95],[.95,.35],[2.2,.55],[3.3,.16],[3.9,.3],[4.8,0],[9,0]]);case`over`:return 0;default:return null}}update(e,t,n,r,i,a){let{caged:o,close:s,sheet:c,eyeShine:l}=this.mine,u=t.pos.x>7?t.pos.z:0;this.t+=e;let d=this.t;if(this.state===`idle`){this.once(`settle`,u<-52.5,()=>a?.creak(px,1.4)),u<-56.3&&(this.go(`near`),t.dip=null,t.nextDip=1/0,t.on=!0);return}let f=e=>lx(this.v.copy(e).sub(r.position).normalize().dot(i)*9-8,0,1);if(this.state===`near`)(f(px)>.55&&d>.25||d>7||u>-54.5)&&(this.go(`glimpse`),t.glitch=.4);else if(this.state===`glimpse`)this.once(`swap`,d>.11,()=>{c&&(c.visible=!1),o.visible=!0}),l.emissiveIntensity=1.6*f(px)*this.level(),o.visible&&(this.body??=new u4(o)).pose(d*2.2,{grip:!0,stir:1.7,jolt:ux(d,.18,.56)}),d>.56&&(this.go(`dark`),o.visible=!1,l.emissiveIntensity=0,t.glitch=.6);else if(this.state===`dark`)this.once(`rasp`,d>.7,()=>a?.rasp(px,.9)),this.once(`strain`,d>1.5,()=>a?.creak(px,2.4)),this.once(`strain2`,d>2.2,()=>a?.chain(px,1.3)),d>2.6&&this.go(`drop`);else if(this.state===`drop`){this.once(`give`,d>.35,()=>{a?.creak(px,3),t.glitch=.3}),this.once(`groan`,d>.7,()=>a?.groan(px,1.2)),this.cut===void 0&&d>1.45&&(f(px)>.4||d>2.8)&&(this.cut=d,a?.chain(px,2.4),a?.crash(px,`pipe`,.7),t.glitch=.6);let e=this.cut===void 0?0:d-this.cut,n=ux(d,.35,.55)+.5*ux(d,.95,1.05);if(this.cage(.07*n+4.9*e*e,.045*n+.006*Math.sin(d*23)*(e?0:n)+.42*e*e,.03*n+.16*e),e>.25&&this.once(`scrape`,!0,()=>a?.crash(this.v.copy(px).setY(-1.5),`machine`,.8)),e>.9&&this.once(`water`,!0,()=>{a?.crash(this.v.copy(px).setY(-3.5),`machine`,1.3),a?.burst(a.at(this.v.copy(px).setY(-3),1.4),{f:700,to:180,q:.5,g:1.1,a:.02,d:1.3}),t.glitch=.5}),e>1.5)for(let[e]of this.parts)e.visible=!1;e>2.4&&(this.go(`wait`),this.due=7+Math.random()*6)}else if(this.state===`wait`)d>this.due&&this.lunge(t,n,a);else if(this.state===`drained`){let e=e=>this.v.set(t.pos.x+Math.sin(t.yaw)*e,t.pos.y+1,t.pos.z+Math.cos(t.yaw)*e);this.once(`dead rasp`,d>2.6,()=>a?.rasp(e(2.2),1.2,2));for(let t=0;t<5;t++)this.once(`rush`+t,d>this.due-1.25+t*.24,()=>a?.bare(e(4.5-t*.8),.7+t*.1));d>this.due&&this.lunge(t,n,a)}else if(this.state===`taken`)d>.35&&this.lunge(t,n,a);else if(this.state===`face`){let n=lx((d-.07)/.21,0,1),r=d>.28?.13*Math.exp(-(d-.28)*11)*Math.sin((d-.28)*21):0;this.whip=n,t.yaw=this.was+this.turn*(n*n*(3-2*n)+r),this.place(s,this.d0=dx(.74,.37,lx((d-.16)/.26,0,1)**1.6)-.048*(this.near=ux(d,.55,.95))+(d>.42?.006*Math.sin(d*61):0)),s.position.y=this.lens=t.pos.y+t.eye+.012+.03*this.near-fx.y,this.feel(1,0,this.look(d),d),this.jaw(.9*(1-ux(d,.1,.36))+.62*ux(d,1.02,1.16)),this.once(`teeth`,d>1.1,()=>a?.snap()),t.pitch+=(.06-t.pitch)*Math.min(1,e*14),l.emissiveIntensity=.75,t.glitch=Math.max(t.glitch,.75),d>.42&&(t.exposure=Math.min(t.exposure,.24)),d>1.18&&(t.yaw=this.yaw,this.go(`fall`),a?.thud(),s.visible=!1)}else if(this.state===`plunge`){this.once(`gasp`,!0,()=>{a?.hush(),a?.hit(a.at(null,.3),`effort`,.8,1.05)}),this.once(`under`,d>this.hits-.12,()=>{a?.splash(),t.glitch=1,this.pool.ring(this.at.x+this.push.x*.5,this.at.z+this.push.y*.5,.8,t.time)});for(let e=0;e<3;e++)this.once(`bub`+e,d>this.hits+.7+e*.95,()=>a?.bubbles(1-e*.25));this.once(`out`,d>4.4,()=>a?.fade(1.6)),d>6.3&&this.go(`over`)}else if(this.state===`fall`){if(s.visible=d>2.84&&d<4.8,l.emissiveIntensity=s.visible?.6*this.level():0,s.visible){let t=.12,n=0;this.bites.forEach(([e,r,i],o)=>{let s=(d-e)/r;s>0&&s<1&&(t=Math.max(t,s<.4?ux(s,0,.4):1-.9*ux(s,.45,1)),n=i*Math.sin(Math.PI*s)),this.once(`bite`+o,s>.36,()=>a?.snap())}),this.ease=(this.ease??0)+((t<.3?1:.15)*ux(d,3,3.5)-(this.ease??0))*Math.min(1,e*9),this.feel(.86+.14*Math.sin(d*31)*Math.sin(d*17.3),this.ease,this.look(d),d),this.jaw(t),this.stoop(s,r,dx(.4,.19,lx((d-2.84)/.24,0,1)**1.5)-.02*ux(d,3.1,4.6)-.025*t,n)}this.once(`blink`,d>2.75,()=>{t.glitch=.8}),this.once(`land`,d>.42,()=>{a?.thud(1.2),t.glitch=1}),this.once(`near`,d>1.4,()=>a?.rasp(null,.8,1.9)),this.heaves.forEach(([e,n,,r],i)=>this.once(`heave`+i,d>e,()=>{a?.heave(n,r),(i===0||Math.random()<.4)&&(t.glitch=.6)})),this.once(`out`,d>this.end-1.4,()=>a?.fade(1.4)),d>this.end&&this.go(`over`)}}plunge(e,t,n){this.running||(this.fell=!0,this.go(`plunge`),e.dip=null,e.nextDip=1/0,this.pool=n,this.at.copy(e.pos),this.yaw=e.yaw,this.floor=n.level-2,this.eye=e.eye,this.up=e.pos.y,this.push=new W(e.vel.x,e.vel.y).multiplyScalar(.5),this.hits=Math.sqrt((e.pos.y+e.eye-n.level)/4.9))}drain(e){this.running||(this.dead=!0,this.from=e.level,this.go(`drained`),this.due=5+Math.random()*3,e.dip=null,e.nextDip=1/0,e.on=!0,e.glitch=.5)}spare(e){this.dead=!1;for(let e of[...this.done])/^(rush|dead rasp)/.test(e)&&this.done.delete(e);this.go(`idle`),e.on=!1}taken(e,t,n){this.running||(this.reading=!!t,this.loud=!!n,this.dead=this.unlit=!0,this.go(`taken`),e.dip=null,e.nextDip=1/0,e.on=!0)}lunge(e,t,n){this.bites=[];for(let e=3.05;e<4.7;){let t=hx(.17,.3);this.bites.push([e,t,hx(-.16,.16)]),e+=t+(Math.random()<.45?hx(.1,.26):0)}this.darts=Array.from({length:5},(e,t)=>[(t%2?1:-1)*hx(.16,.36),hx(-.18,.2)]),this.near=0,this.tip=Math.random()<.5?.85:-.85,this.go(`face`),this.heaves=gx();let r=this.heaves.at(-1);this.end=r[0]+r[1]+.9,this.was=e.yaw,this.whip=0,this.floor=t.sample(t.floor,e.pos.x,e.pos.z),this.at.copy(e.pos),this.eye=e.eye,this.drop=Math.min(0,e.eye-1.62),this.rest=Math.max(this.floor+.21,(e.water??-99)+.12),e.glitch=1,e.exposure=.42,this.mine.close.visible=!0;let i=-9;for(let e of[-1,1])for(let n of[1.3,1.7,2.1,2.5,2.9]){this.yaw=this.was+n*e;let r=this.room(t,1,1.4)-.12*Math.abs(n-1.9)+Math.random()*.05;r>i&&(i=r,this.turn=n*e)}this.yaw=this.was+this.turn,n?.sting(),n?.scream(this.v.set(e.pos.x-Math.sin(this.yaw)*.95,e.pos.y+e.eye,e.pos.z-Math.cos(this.yaw)*.95));let a=this.room(t,1,1.5),o=this.room(t,-1,1.6);this.stand=lx(a,.75,1.5),this.back=Math.min(1.5-this.stand,Math.max(0,o-.75)),this.pull=lx(o-this.back-.15,.1,.75)}room(e,t,n){let r=.1;for(;r<n&&e.sample(e.dist,this.at.x-Math.sin(this.yaw)*r*t,this.at.z-Math.cos(this.yaw)*r*t)>.14;)r+=.05;return r}place(e,t){let n=this.yaw;e.position.set(this.at.x-Math.sin(n)*t,this.floor+.02+this.drop,this.at.z-Math.cos(n)*t),e.rotation.y=n}feel(e,t,n,r){let[i,a]=this.mine.mood;i[a.Dread]=e,i[a.Relief]=t;let o=e=>Math.sin(r*57+e)*Math.sin(r*38.7+e*2.3),s=n?n[0]:.03*o(1),c=n?n[1]:.022*o(4);this.gx=(this.gx??0)+(s-(this.gx??0))*.6,this.gy=(this.gy??0)+(c-(this.gy??0))*.6;for(let[e,t]of this.mine.balls)e.quaternion.copy(this.q.setFromEuler(this.e.set(-this.gy,this.gx,0))).multiply(t)}look(e){let t=Math.floor(e/.15);return t%4==3?null:this.darts[t%5]}frame(e,t,n,r){let i=this.mine.close;this.mine.balls[t][0].getWorldPosition(this.v),this.d.set(0,0,-n).applyQuaternion(e.quaternion).add(e.position).sub(this.v),i.position.addScaledVector(this.d,r),i.updateMatrixWorld(!0)}jaw(e){for(let t of this.mine.jaws)t[0]=e}stoop(e,t,n,r=0){this.d.set(0,0,-1).applyQuaternion(t.quaternion).multiplyScalar(n).add(t.position),this.d.y=Math.max(this.d.y,this.floor+.16),e.rotation.set(.12+r*.5,this.yaw+r,.62+r*.8,`YXZ`),e.position.copy(this.d).sub(this.v.copy(fx).applyEuler(e.rotation))}hauled(e){let t=0,n=0;for(let[r,i,a]of this.heaves){let o=lx((e-r)/i,0,1);t+=a*(1-(1-o)**2.2),o>0&&o<1&&(n=Math.sin(Math.PI*Math.sqrt(o)))}return[t,n]}pose(e){if(this.cam=e,this.saved)return this.saved.pose(e);if(this.state===`face`&&(e.rotation.z+=Math.sign(this.turn)*.2*Math.sin(Math.PI*this.whip)),this.state===`face`){let t=this.t,n=ux(t,.3,.55);this.mine.close.rotation.set(0,this.yaw,this.tip*n,`YXZ`),this.frame(e,this.tip>0?0:1,dx(.132,.107,this.near??0)+.003*Math.sin(t*61),n)}if(this.fell){let t=this.t,n=this.hits,r=this.up+this.eye,i=lx((t-n)/3.6,0,1),a=Math.min(t,n)/n,o=Math.max(0,t-n);e.position.set(this.at.x+this.push.x*Math.min(t,.9),t<n?r-4.9*t*t:this.pool.level-.25-1.55*(1-(1-i)**1.7)+.05*Math.sin(o*1.7),this.at.z+this.push.y*Math.min(t,.9)),e.rotation.set(dx(e.rotation.x,-.75,ux(a,0,1))+1.75*ux(o,.2,2.8)+.05*Math.sin(o*2.1),this.yaw+.5*ux(o,0,4),.5*a*a-.35*ux(o,.3,3.5)+.07*Math.sin(o*1.3));return}if(this.state!==`fall`&&this.state!==`over`)return;let[t,n]=this.hauled(this.t),r=e=>Math.sin(this.t*7.3+e)*Math.sin(this.t*11.9+e*2.7)*n,i=this.t,a=lx(i/.45,0,1),o=a*a,s=this.back+this.pull*t,c=i>.45?.05*Math.exp(-(i-.45)*6)*Math.abs(Math.sin((i-.45)*14)):0;e.position.set(this.at.x+Math.sin(this.yaw)*s*o,dx(this.floor+this.eye,this.rest,o)+c+.022*n+.012*r(1),this.at.z+Math.cos(this.yaw)*s*o),e.rotation.set(dx(e.rotation.x,.13,o),this.yaw+.05*o+.1*r(3)+.22*t,1.12*o+.4*o*(1-a)-.1*t+.07*r(5)),this.mine.close.visible&&this.frame(e,1,dx(.3,.13,lx((i-2.84)/.24,0,1)**1.5)-.012*this.mine.jaws[0][0],.94)}torch(e,t){if(this.saved){t.set(0,0,-1).applyQuaternion(this.cam.quaternion);return}if(this.state===`face`&&this.t>.42){e.position.set(.06,.06,.04).applyQuaternion(this.cam.quaternion).add(this.cam.position),t.copy(this.mine.close.localToWorld(this.d.copy(fx))).sub(e.position).normalize();return}if(this.state===`face`){let n=(this.d0??1.15)-.23,r=this.was+this.turn*this.whip;t.set(this.at.x-Math.sin(r)*n,(this.lens??0)+fx.y-.025,this.at.z-Math.cos(r)*n).sub(e.position).normalize();return}if(this.fell||this.state!==`fall`&&this.state!==`over`)return;let n=lx(this.t/.45,0,1);e.position.y=Math.max(e.position.y,this.floor+.24),this.t>2.75&&this.t<4.9?(e.position.set(.03,.05,.05).applyQuaternion(this.cam.quaternion).add(this.cam.position),t.copy(this.mine.close.localToWorld(this.d.copy(fx))).sub(e.position).normalize()):(this.d.set(this.at.x-Math.sin(this.yaw)*this.stand,this.floor+.12,this.at.z-Math.cos(this.yaw)*this.stand).sub(e.position).normalize(),t.lerp(this.d,n).normalize())}},{clamp:vx,smoothstep:yx,lerp:bx}=un,xx=[{from:-3.5,to:-10.5,kind:`bare`},{from:-32.5,to:-38,kind:`deep`},{from:-40.5,to:-47.5,kind:`bare`}],Sx=new G(6.15,-.62,-31.15),Cx=new G(9.05,1.1,-52.6),wx=[new G(12,0,-53.75),new G(8.4,0,-54.35)],Tx=.2,Ex=class{constructor(e){this.fig=n4(e.caged),this.body=new u4(this.fig),this.eye=e.eyeShine.clone(),this.looks=new Map,this.fig.traverse(t=>{if(!t.isMesh)return;let n=t.material;this.looks.has(n)||this.looks.set(n,n===e.eyeShine?this.eye:Object.assign(n.clone(),{userData:{base:n.color.clone()}})),t.material=this.looks.get(n)}),this.fig.visible=!1,this.queue=[],this.path=[],this.trails=xx.map(e=>({...e,steps:0,echoes:0,done:!1})),this.slot={state:`wait`,seen:0},this.drum={state:`wait`,t:0},this.v=new G,this.log=[],this.tail={on:!1,n:0,next:40},this.run=0}tone(e,t){for(let n of this.looks.values())if(n!==this.eye){let r=n.userData.base;r.r>.02?n.color.copy(r).multiplyScalar(t):n.color.setRGB(.95,.88,.78).multiplyScalar(r.r>.001?e:e*.35)}}show(e){this.fig.visible=e}note(e,t){this.log.push([e,+t.time.toFixed(1),+t.pos.x.toFixed(1),+t.pos.z.toFixed(1)])}dim(e,t,n){e.dip={t:0,steps:[[0,e.level],[.28,t],[.28+n,t],[.75+n,1]],deep:!0},e.glitch=Math.max(e.glitch,.3)}face(e){this.fig.rotation.y=Math.atan2(e.pos.x-this.fig.position.x,e.pos.z-this.fig.position.z)}aim(e,t,n){return this.v.copy(e).sub(t.position).normalize().dot(n)}put(e,t){!e.knocks&&!e.watched&&this.queue.push(t)}walking(e){return this.tail.on||this.queue.length>0||e.time<(this.heard??-99)+3}step(e){let t=e.pos.clone();if(this.path.push(t),this.path.length>40&&this.path.shift(),this.run++,this.follow(e)||fb(e.pos))return;let n=this.trails.find(t=>!t.done&&e.pos.z<t.from&&e.pos.z>t.to);n&&(++n.steps<5||this.echo(e,n,.34))}follow(e){let t=this.tail;if(this.trails.some(t=>!t.done&&e.pos.z<t.from+1&&e.pos.z>t.to&&!fb(e.pos))||e.surface===`crawl`||e.hunted||e.safe||e.knocks)return t.on=!1,!1;if(!t.on){if(e.time<t.next||this.run<4)return!1;t.on=!0,t.n=0,t.len=8+Math.random()*8|0,this.note(`followed`,e)}return++t.n>t.len+10?(t.on=!1,t.next=e.time+this.lull(e),!1):(this.put(e,{at:e.time+.3+Math.random()*.07,kind:e.water>-50?`wet`:`bare`,g:Math.min(.8,.28+t.n*.05),p:this.behind(e)}),!0)}lull(e){return bx(60,26,vx(e.time/480,0,1))*(.8+.4*Math.random())}extra(e,t){let n=this.behind(e);for(let r=0;r<t;r++)this.put(e,{at:e.time+.38+r*.58+Math.random()*.1,kind:e.water>-50?`wet`:`bare`,g:.8-r*.12,p:n.clone().lerp(e.pos,r*.16)})}echo(e,t,n){t.echoes++,t.last=e.time,this.put(e,{at:e.time+n,kind:t.kind,g:Math.min(.75,.3+t.echoes*.06),p:this.behind(e)})}behind(e){let t=0,n=e.pos,r=this.path.length-1;for(;r>=0&&t<4;r--)t+=this.path[r].distanceTo(n),n=this.path[r];return n.clone().setY(n.y+.1)}update(e,t,n,r,i,a,o,s){if(s.running){this.over||(this.over=!0,this.show(!1),this.queue.length=0);return}let c=Math.hypot(t.vel.x,t.vel.y),l=this.tail;if(t.watched&&(this.queue.length=0,l.on=!1,l.next=Math.max(l.next,t.time+12)),c<.12){if(l.on&&l.n>2&&!t.hunted&&!t.knocks){if(Math.random()<Tx){let e=1+(Math.random()*3|0);this.extra(t,e),this.note(`extra `+e,t)}else this.queue.length=0;l.on=!1,l.next=t.time+this.lull(t)}else this.run>5&&!l.on&&!t.hunted&&!t.knocks&&!t.safe&&t.time>30&&Math.random()<.02&&(this.extra(t,1),this.note(`one more`,t));this.run=0}else l.on&&this.path.length>6&&this.aim(this.behind(t).setY(t.pos.y+1),r,i)>.5&&(l.on=!1,l.next=t.time+this.lull(t));let u=fb(t.pos);if(!u){for(let e of this.trails)if(!e.done&&e.echoes>=3){let n=t.pos.z<e.to||t.pos.z>e.from+1;if(c<.12||n){if(e.done=!0,this.note(`steps `+e.kind+(n?` passed`:` caught`),t),c<.12&&Math.random()>=Tx){this.queue.length=0;continue}let r=this.behind(t);this.put(t,{at:t.time+.42,kind:e.kind,g:.75,p:r}),this.put(t,{at:t.time+1.02,kind:e.kind,g:.6,p:r})}}}for(let e=this.queue.length-1;e>=0;e--)if(t.time>=this.queue[e].at){let n=this.queue.splice(e,1)[0];this.heard=t.time,n.kind===`wet`?a?.wade(n.p,n.g*tx):n.kind===`deep`?(a?.wade(n.p,n.g*tx),o.ring(n.p.x,n.p.z,.3,t.time)):a?.bare(n.p,n.g*tx)}u||(this.inSlot(e,t,r,i,a,o),this.byDrum(e,t,n,r,i,a))}inSlot(e,t,n,r,i,a){let o=this.slot,s=this.fig;if(o.state!==`done`){if(o.state===`wait`){if(t.pos.z>-26.5||t.pos.z<-31)return;if(t.pos.z<-29)return this.leave(t,i,a,`unseen`);this.v.copy(Sx),this.v.y+=1.3,o.seen=this.aim(this.v.clone(),n,r)>.95&&t.level>.6&&!t.dip?o.seen+e:0,o.seen>.12&&(o.state=`blink`,o.t=0,t.dip={t:0,steps:[[0,t.level],[.09,.02],[.24,.02],[.27,1],[.33,1],[.37,.02],[.85,.02],[1.35,1]],deep:!0},t.glitch=Math.max(t.glitch,.35),s.position.copy(Sx),this.tone(.2,6))}else o.t+=e,this.face(t),this.body.pose(o.t*2.4,{stir:1.8,jolt:yx(o.t,.19,.42)}),this.show(o.t>.12&&o.t<.38),this.eye.emissiveIntensity=2.4*t.level,o.t>.38&&this.leave(t,i,a,`seen`)}}leave(e,t,n,r){this.slot.state=`done`,this.show(!1),this.note(`slot `+r,e);for(let t=0;t<3;t++)this.queue.push({at:e.time+.15+t*.75,kind:`deep`,g:.8-t*.18,p:new G(Sx.x+.35*t,-.35,Sx.z-.8*t)})}byDrum(e,t,n,r,i,a){let o=this.drum,s=this.fig;if(o.state===`done`)return;if(o.state===`wait`){if(t.pos.z>-48.6||t.pos.z<-52.2)return;if(this.aim(Cx,r,i)>.9&&t.level>.5&&(o.look=(o.look||0)+e),o.look>.35)o.state=`run`,o.t=0,this.tone(.09,3.2),this.show(!0),a?.creak(Cx,1.1),this.note(`drum`,t);else if(t.pos.z<-51.9){o.state=`done`,this.note(`drum heard only`,t);for(let e=0;e<4;e++)this.queue.push({at:t.time+e*.24,kind:`bare`,g:.8,p:wx[0].clone().lerp(wx[1],e/3)})}return}o.t+=e;let c=vx(o.t/.85,0,1),l=c*c*(3-2*c),u=Math.floor(o.t/.19);s.position.lerpVectors(wx[0],wx[1],l),s.position.y=n.sample(n.floor,s.position.x,s.position.z)+.02*Math.abs(Math.sin(o.t*16.5)),s.rotation.y=bx(-Math.PI/2,-.5,yx(c,.75,1)),this.eye.emissiveIntensity=0,this.body.pose(o.t,{run:1,crouch:.15,step:o.t*Math.PI/.19}),u!==o.n&&c<1&&(o.n=u,a?.bare(s.position,.9)),!o.dim&&o.t>.53&&(o.dim=!0,this.dim(t,.05,.3)),o.t>.95&&(o.state=`done`,this.show(!1))}},{clamp:e5,damp:t5,lerp:n5}=un,r5=(e,t)=>e+Math.random()*(t-e),i5=new G(8,1.6,-35.5),a5=[[2.7,0,[[.04,1],[.4,.7]]],[4.3,1,[[.03,1],[.6,.7]]],[6.9,2,[[.04,.7],[.72,.5]]],[12.5,3,[[.03,.35]]],[20.5,4,[[.03,.25]]]],o5=class{constructor(){this.effort=.95,this.next=.6,this.fear=22,this.mood=``,this.ready=!1,this.coughs=0,this.jerks=[],this.puffs=[],this.kickV=0,this.still=0,this.held=0,this.holdAt=24,this.low=!0,this.fallAt=6,this.chainAt=11,this.dripAt=1,this.dark=0,this.turn=0,this.p=new G,this.log=[]}around(e,t,n){let r=e.yaw+n;return this.p.set(e.pos.x-Math.sin(r)*t,e.pos.y+1.1,e.pos.z-Math.cos(r)*t).clone()}update(e,t,{prone:n,run:r,v:i,depth:a},o,s){if(s.running||!o||!this.ready){t.kick=0;return}this.cough(e,t,o);let c=t.watched;c&&(this.chainAt=Math.max(this.chainAt,t.time+9),this.fallAt=Math.max(this.fallAt,t.time+5),this.dark=Math.max(this.dark,t.time+7));let l=e5(i/1.3,0,1),u=Math.max(.1+.14*l,r?.85*l:0,n?.62+.25*l:0,t.eye<1.3?.28+.17*l:0,a>.25?.25+.3*l:0)+(t.on?0:.12);this.effort=t5(this.effort,Math.min(1,u),u>this.effort?.9:.16,e);let d=t.eye<(this.low?1.42:1.22);if(d!==this.low&&(this.low=d,o.strain(d),this.puffs=[[t.time+.08,t.time+.5,.9]],this.next=t.time+.62,this.fear=Math.max(this.fear,t.time+5),this.effort=Math.max(this.effort,.55),this.log.push([d?`crouch`:`stand`,+t.time.toFixed(1)])),this.still=i<.12?this.still+e:0,this.held&&r&&l>.5&&(this.next=Math.min(this.next,t.time+.2)),t.time>this.next&&!this.held&&t.time>this.holdAt&&this.effort<.7&&Math.random()<(this.still>1.2?.34:.09))this.held=this.still>1.2?r5(3.5,8):r5(2,3.5),this.next=t.time+this.held,this.log.push([`hold `+this.held.toFixed(1),+t.time.toFixed(1)]);else if(t.time>this.next){let e=!t.on||n||t.time<this.fear?`scared`:this.effort>.4?`hard`:`calm`,r=this.effort;e!==this.mood&&(this.mood=e,this.log.push([e,+t.time.toFixed(1)]));let i=this.held?1.45:1;this.held&&(this.held=0,this.holdAt=t.time+r5(9,22));let a=o.breath(e,(c?.45:1)*i*(e===`calm`?.13+.25*r:.16+.26*r));this.puffs=[[t.time+o.outAt,t.time+a*.94,e5((e===`calm`?.42:e===`hard`?.85:.68)*(i>1?1.4:1),0,1.1)]],this.next=t.time+a+(e===`calm`?r5(.5,1.1):e===`hard`?.02:r5(0,.12))}if(t.time>this.fallAt&&t.pos.z>-7&&(this.fallAt=t.time+r5(4,9)+t.time*.12,o.trickle(d8.hit.value,r5(.4,1))),t.time>this.dripAt&&(this.dripAt=t.time+r5(3,9),o.drip(this.around(t,r5(5,11),r5(0,6.28)),Math.random()<.7,1.7)),t.time>this.chainAt){this.chainAt=t.time+r5(16,34);let e=this.p.copy(i5).sub(t.pos).setY(0),n=e.length();if(n>4){let r=e.multiplyScalar(Math.min(n,9)/n).add(t.pos).setY(t.pos.y+1.6).clone();o.farChain(r),this.log.push([`chain`,+t.time.toFixed(1)])}}t.on?this.dark=0:this.dark?t.time>this.dark&&!t.hunted&&(this.dark=t.time+r5(8,13),this.answer(t,o,this.turn++)):this.dark=t.time+r5(2.4,3.8)}out(e){for(let[t,n,r]of this.puffs)if(e>=t&&e<n)return r*(1-.65*(e-t)/(n-t));return 0}cough(e,t,n){let r=a5[this.coughs];if(r&&t.time>r[0]){this.coughs++;let e=n.cough(r[1]);this.puffs=r[2].map(([e,n])=>[t.time+e,t.time+e+.24,.5+.6*n]),this.next=Math.max(this.next,t.time+e+.15);for(let[e,n]of r[2])this.jerks.push([t.time+e,n]);this.log.push([`cough `+r[1],+t.time.toFixed(1)])}for(;this.jerks.length&&t.time>=this.jerks[0][0];)this.kickV-=1.1*this.jerks.shift()[1];this.kickV+=(-170*t.kick-15*this.kickV)*e,t.kick+=this.kickV*e}answer(e,t,n){let r=n<4?n:Math.floor(Math.random()*4);r===2&&(e.knocks?r=0:e.walkers=e.time+6);let i=Math.random()<.5?1:-1;if(this.log.push([`dark `+r,+e.time.toFixed(1)]),t.swell(),r===0&&t.groan(this.around(e,6,.5*i),2.2),r===1&&t.scrape(this.around(e,2.6,2.1*i)),r===2){t.farChain(this.around(e,5,2.7*i));for(let n=0;n<3;n++)t.bare(this.around(e,4.2-n*.9,2.9*i),.8,1.3+n*.62)}r===3&&t.rasp(this.around(e,.9,2.7*i),1.7,2.3)}},s5=(e,t)=>e+Math.random()*(t-e),c5=[36.7,41.2,43.7,49,55],l5=[[0],[0],[0,-1],[0,6],[0,1,-1],[0,3,6,5],[0,-5]],u5=class{constructor(){this.next=s5(28,45),this.last=-1,this.log=[]}update(e,t,n){if(!t)return;if(n.running){this.over||(this.over=!0,this.bus&&this.bus.gain.setTargetAtTime(0,t.C.currentTime,.4));return}if(e.watched&&(this.next=Math.max(this.next,e.time+12)),e.time<this.next)return;let r=Math.floor(Math.random()*l5.length);r===this.last&&(r=(r+1)%l5.length),this.last=r;let i=this.play(t,l5[r],(e=>e[Math.floor(Math.random()*e.length)])(c5));this.log.push([+e.time.toFixed(1),r,+i.toFixed(1)]),this.next=e.time+i+(Math.random()<.25?s5(75,130):s5(32,75))}wire(e){let t=e.C,n=this.bus=t.createGain(),r=this.inn=t.createGain(),i=t.createDelay(3),a=t.createDelay(3),o=t.createBiquadFilter(),s=t.createGain(),c=t.createGain(),l=t.createStereoPanner(),u=t.createStereoPanner(),d=t.createGain();i.delayTime.value=1.13,a.delayTime.value=1.71,o.type=`lowpass`,o.frequency.value=520,s.gain.value=.58,c.gain.value=.55,l.pan.value=-.65,u.pan.value=.65,d.gain.value=.9,r.connect(n),r.connect(i),i.connect(o).connect(a),a.connect(s).connect(i),i.connect(l).connect(c),a.connect(u).connect(c),c.connect(n),n.connect(e.out),n.connect(d).connect(e.verb)}play(e,t,n,r=1){this.bus||this.wire(e);let i=e.C,a=i.currentTime+.05,o=a;for(let[e,o]of t.entries()){let s=s5(2.4,4.2),c=s5(3.8,6);this.note(i,a,n*2**(o/12),s,c,r*(e?.85:1)),a+=s+(e===t.length-1?c:c*.45)}return a-o+6}note(e,t,n,r,i,a){let o=e.createGain(),s=e.createBiquadFilter(),c=t+r+i,l=s5(.955,.985);s.type=`lowpass`,s.Q.value=1.4,s.frequency.setValueAtTime(n*2,t),s.frequency.linearRampToValueAtTime(n*s5(6,10),t+r),s.frequency.exponentialRampToValueAtTime(n*1.6,c),o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(.16*a,t+r),o.gain.exponentialRampToValueAtTime(8e-4,c),o.gain.linearRampToValueAtTime(0,c+.1),s.connect(o).connect(this.inn);for(let[i,a,o]of[[1,`sine`,1],[1.004,`sawtooth`,.42],[2.009,`sawtooth`,.3],[1.994,`triangle`,.55],[3.01,`sine`,.2]]){let u=e.createOscillator(),d=e.createGain();u.type=a,u.frequency.setValueAtTime(n*i*.985,t),u.frequency.linearRampToValueAtTime(n*i,t+r),u.frequency.linearRampToValueAtTime(n*i*l,c),d.gain.value=o,u.connect(d).connect(s),u.start(t),u.stop(c+.15)}}},{lerp:d5}=un,f5=(e,t)=>e+Math.random()*(t-e),p5=9,m5=class{constructor(){this.dark=0,this.gaze=0,this.wait=f5(10,14),this.on=!1,this.t=0,this.step=0,this.p=new G,this.log=[]}at(e,t){return this.p.set(e.pos.x+Math.sin(this.from)*t,e.pos.y+.2,e.pos.z+Math.cos(this.from)*t)}foot(e,t,n,r){e.water>-50&&n<5?t?.wade(this.at(e,n),r*d5(1.3,2.4,n/5)):t?.bare(this.at(e,n),r*d5(1.1,3.2,Math.min(1,n/13)))}set(e,t,n){this.on=!0,this.t=this.step=t,this.rasps=0,this.flee=null,this.d=13,this.from=e.yaw+f5(-.7,.7),this.log.push([n,+e.time.toFixed(1)])}rush(e){if(this.r||e.safe)return;this.on=!1,this.flee=null;let t=f5(4,7),n=t+f5(5.5,7),r=n+f5(3,4.5);this.r={t:0,n:0,step:r,a:t,b:n,c:r},this.from=e.yaw+f5(-.6,.6),this.log.push([`heard you`,+e.time.toFixed(1)])}rushing(e,t,n,r){let i=this.r;if(i.t+=e,t.safe){this.r=null,this.log.push([`daylight`,+t.time.toFixed(1)]);return}i.n===0&&i.t>i.a&&(i.n=1,n?.howl(this.at(t,12).setY(t.pos.y+1.2),1)),i.n===1&&i.t>i.b&&(i.n=2,n?.howl(this.at(t,8).setY(t.pos.y+1.2),.9,!0));let a=Math.min(1,Math.max(0,(i.t-i.c)/3.7));this.d=d5(17,.9,a),i.t>i.step&&(i.step=i.t+d5(.27,.16,a)*f5(.92,1.08),this.foot(t,n,this.d,d5(.9,1.4,a)),a>.6&&(t.glitch=Math.max(t.glitch,.35*a))),a===1&&(this.r=null,this.log.push([`ran you down`,+t.time.toFixed(1)]),r.taken(t,!1,!0))}update(e,t,n,r,i){if(r.running){this.on=!1,this.r=null;return}if(this.r)return this.rushing(e,t,n,r);this.gaze=i&&!t.safe?this.gaze+e:Math.max(0,this.gaze-e*2);let a=i&&!t.safe&&this.gaze>58,o=t.on||t.safe;if(o&&!a){this.on&&(this.on=!1,this.flee={t:0,n:0,d:this.d},this.wait=f5(7,11),this.dark=0,s4(t),this.log.push([`fled at `+this.d.toFixed(1)+` m`,+t.time.toFixed(1)])),this.dark=Math.max(0,this.dark-e*2);let r=this.flee;r&&(r.t+=e,r.t>.1+r.n*.14&&(r.n++,this.foot(t,n,r.d+r.n*1.1,.9-r.n*.1),r.n>6&&(this.flee=null)));return}if(o?this.dark=Math.max(0,this.dark-e*2):(this.dark+=e,this.flee=null),!this.on){a?this.set(t,this.gaze-58,`coming, phone`):this.dark>this.wait&&this.set(t,0,`coming`);return}this.t+=e;let s=Math.min(1,this.t/p5);this.d=d5(13,1.1,s**1.25),this.t>this.step&&(this.step=this.t+d5(.82,.21,s*s)*f5(.92,1.08),this.foot(t,n,this.d,d5(.75,1.15,s))),this.rasps<2&&s>[.42,.8][this.rasps]&&(this.rasps++,n?.rasp(this.at(t,this.d).setY(t.pos.y+1.4),1+.4*this.rasps,1.5)),s===1&&(this.log.push([`caught`,+t.time.toFixed(1)]),r.taken(t,a))}},{clamp:h5,smoothstep:g5,lerp:_5}=un,v5=(e,t)=>e+Math.random()*(t-e),y5=new G,b5=new G,x5=new G,S5=10.5,C5=2.5,w5=e=>Math.atan2(Math.sin(e),Math.cos(e));function T5(e,t,n,r,i){let a=n.position,o=null,s=i;for(let t of e){if(Math.abs(t.x-a.x)>.9||Math.abs(t.z-a.z)>.9)continue;let e=Math.abs(w5(t.a-r));e<s&&(s=e,o=t)}if(!o)return null;let c=0,l=o.a;for(let e=-4;e<=4;e++){let n=o.a+e*.03,r=t.ray(a,y5.set(-Math.sin(n),-.02,-Math.cos(n)),26);r>c&&(c=r,l=n)}return c>=S5?{a:l,len:c}:null}var E5=class{constructor(e){this.views=e,this.o=new ci,this.o.visible=!1,this.log=[],this.next=v5(75,160),this.set=0;let t=new xf(.0088,10,8);this.e=[-1,1].map(e=>{let n=new uc(t,new ys({color:0}));return n.userData.s=e,this.o.add(n),n})}clear(e,t,n){let r=99;for(let i of[0,-.3,.3])r=Math.min(r,e.ray(t,b5.set(y5.x*n-y5.z*i,y5.y*n,y5.z*n+y5.x*i).normalize(),n+C5+.1));return r}place(e,t,n){let r=T5(this.views,t,n,e.yaw,.45);if(!r)return 0;for(let e=0;e<40;e++){let e=r.a+v5(-.08,.08),i=v5(Math.max(7.5,Math.min(10,r.len*.55)),Math.min(12.5,r.len-C5)),a=n.position.x-Math.sin(e)*i,o=n.position.z-Math.cos(e)*i,s=t.idx(a,o),c=t.floor[s]+v5(.5,1.8);if(!(t.dist[s]<.35||t.fall[s]||c>t.ceil[s]-.12)&&(y5.set(a,c,o).sub(n.position).normalize(),!(this.clear(t,n.position,i)<i+C5)))return this.o.position.set(a,c,o),this.yaw=Math.atan2(n.position.x-a,n.position.z-o),this.tilt=v5(-.22,.22),this.o.scale.setScalar(Math.max(1.1,i/6.5)),i}return 0}start(e){this.kind=e,this.t=0,this.way=Math.random()<.5?-1:1,this.hold=e===`flick`?v5(.18,.28):e===`blink`?v5(.45,.8):v5(.9,1.7),this.life=e===`flick`?this.hold:e===`blink`?this.hold+.15+v5(.3,.6):this.hold+.5,this.o.visible=!0}update(e,t,n,r,i,a,o){if(this.o.visible){let n=this.t+=e,o=this.o.position.distanceTo(r.position)<5;if(n>this.life||a.running||o){this.o.visible=!1,Math.random()<.4&&i?.hit(i.at(this.o.position,1.2),`pat`,.7);return}let s=1,c=0,l=n-this.hold;this.kind===`blink`&&(s=Math.max(1-g5(l,0,.05)+g5(l,.1,.15),0)*(1-g5(n,this.life-.06,this.life))),this.kind===`turn`&&(c=this.way*1.7*g5(l,0,.5)+.05*Math.sin(n*1.7)),this.o.rotation.set(0,this.yaw,0),this.o.rotateZ(this.tilt),this.o.rotateY(c);for(let e of this.e){let n=e.userData.s,r=Math.cos(c+n*.38*Math.min(1,Math.abs(c)*3));e.position.set(n*.032,0,.075),e.scale.set(1,Math.max(.04,s),1),e.material.color.setHex(0xd9ecff).multiplyScalar(.55*t.level*(s<.08?0:1)*g5(r,.45,.9))}return}if(a.running||t.time<this.next||o||t.dip||t.level<.6||!t.eyesGone&&t.pos.z>-21)return;let s=this.place(t,n,r);if(!s){this.next=t.time+.25;return}let c=Math.random();this.start(c<.3?`flick`:c<.62?`blink`:`turn`),this.next=t.time+v5(130,280),this.log.push([+t.time.toFixed(1),+s.toFixed(1),this.kind])}},e7=.12,t7=2,n7=90,r7=class{constructor(e,t){this.views=t,this.fig=n4(e.caged),this.fig.visible=!1,this.body=new u4(this.fig),this.state=`wait`,this.past=[],this.count=0,this.next=60,this.log=[],this.spun=!1,this.v=0;let n=new Map;this.fig.traverse(t=>{if(!t.isMesh)return;let r=t.material;if(!n.has(r)){let t=r.clone();r===e.eyeShine?this.eye=t:t.color&&!t.map&&!t.vertexColors&&(t.color.r>.02?t.color.multiplyScalar(3.2):t.color.setRGB(.95,.88,.78).multiplyScalar(t.color.r>.001?.14:.05)),r!==e.eyeShine&&t.emissive&&(t.emissiveIntensity=0),n.set(r,t)}t.material=n.get(r)})}get on(){return this.state!==`wait`}spin(e){let t=this.past;for(t.push([e.time,e.yaw]);e.time-t[0][0]>1;)t.shift();let n=Math.abs(e.yaw-t[0][1])>1.9,r=n&&!this.spun;return this.spun=n,r}place(e,t,n){let r=T5(this.views,t,n,e.yaw,.45);if(!r)return!1;for(let e=0;e<30;e++){let e=v5(6.6,Math.min(8.6,r.len-3.5)),i=r.a+v5(-.1,.1),a=n.position.x-Math.sin(i)*e,o=n.position.z-Math.cos(i)*e,s=t.idx(a,o);if(t.dist[s]<.42||t.fall[s]||t.ceil[s]-t.floor[s]<1.5)continue;y5.set(a,t.floor[s]+.7,o).sub(n.position);let c=y5.length();if(!(t.ray(n.position,y5.divideScalar(c),c)<c-.15))return this.fig.position.set(a,t.floor[s],o),this.fig.rotation.set(0,Math.atan2(n.position.x-a,n.position.z-o)+v5(-.35,.35),0),this.a=r.a,!0}return!1}begin(e){this.state=`crouch`,this.due=0,this.t=this.seen=this.v=this.step=0,this.hold=v5(.3,.6),this.count++,this.next=e.time+n7,this.fig.visible=!0,this.log.push([+e.time.toFixed(1),+this.fig.position.x.toFixed(1),+this.fig.position.z.toFixed(1)])}end(){this.state=`wait`,this.fig.visible=!1}update(e,t,n,r,i,a,o,s){let c=this.spin(t),l=this.fig;if(this.state===`wait`){if(c&&(this.due=Math.random()<e7?t.time+.8:0),!this.due||t.time>this.due||o.running||s||t.time<this.next||this.count>=t7||t.dip||t.level<.6||!t.on||t.safe)return;if(this.place(t,n,r))this.begin(t);else return}if(o.running||s)return this.end();this.t+=e;let u=y5.copy(l.position).setY(l.position.y+.8),d=u.distanceTo(r.position),f=u.sub(r.position).normalize().dot(i);if(this.state===`crouch`){this.eye.emissiveIntensity=.7*h5(f*9-8,0,1)*t.level,this.body.pose(this.t,{crouch:1,stir:1}),f>.9&&t.level>.3&&(this.seen+=e),this.seen>this.hold||this.seen>0&&d<4.5?(this.state=`run`,s4(t),this.t=0,this.n=-1,this.from=l.rotation.y,a?.rasp(u.copy(l.position).setY(1),.7),t.glitch=Math.max(t.glitch,.2)):this.t>2.6&&!this.seen&&this.end();return}let p=this.t;this.v=Math.min(8.8,this.v+e*28);let m=-9,h=this.a;for(let e=-7;e<=7;e++){let t=this.a+e*.16,r=l.position.x-Math.sin(t)*.9,i=l.position.z-Math.cos(t)*.9,a=Math.min(.7,n.sample(n.dist,r,i))-.03*Math.abs(e)-(n.fall[n.idx(r,i)]?5:0);a>m&&(m=a,h=t)}this.a+=w5(h-this.a)*Math.min(1,e*10);let g=l.position.x-Math.sin(this.a)*this.v*e,_=l.position.z-Math.cos(this.a)*this.v*e;n.sample(n.dist,g,_)>.12&&l.position.set(g,n.sample(n.floor,g,_),_),l.rotation.y=this.from+w5(this.a+Math.PI-this.from)*g5(p,0,.18),this.eye.emissiveIntensity=0,this.step+=this.v*e*2.7,this.body.pose(p,{crouch:1-.62*g5(p,0,.5),run:g5(p,.02,.2),step:this.step});let v=Math.floor(this.step/Math.PI);v!==this.n&&(this.n=v,a?.bare(l.position,1.1)),(p>2.6||d>17||p>.5&&n.ray(r.position,u.copy(l.position).setY(l.position.y+.9).sub(r.position).normalize(),d)<d-.6)&&this.end()}},i7=11,a7=12e3;function o7(e,t=.0165){let n=new Eu(e),r=n.getLength(),i=Math.ceil(r/.105*8),a=t*.56,o=t*.52,s=[],c=[],l=[],u=new G,d=new G,f=new G,p=new G,m=new G,h=new G(1,0,0),g=(e,t,n,r)=>{let i=s.length/3,a=Array.from({length:e+1},(e,n)=>t(n).clone());a.forEach((t,o)=>{d.copy(a[Math.min(e,o+1)]).sub(a[Math.max(0,o-1)]).normalize(),f.crossVectors(d,h).normalize(),p.crossVectors(d,f);for(let e=0;e<5;e++){let i=e/5*Math.PI*2;m.copy(t).addScaledVector(f,Math.cos(i)*n(o)).addScaledVector(p,Math.sin(i)*n(o)),s.push(m.x,m.y,m.z);let a=r(o,e);c.push(a,a*.96,a*.88)}if(o)for(let e=0;e<5;e++){let t=i+(o-1)*5+e,n=i+(o-1)*5+(e+1)%5;l.push(t,n,t+5,n,n+5,t+5)}})},_=(e,t,n)=>.72+.28*Math.abs(Math.sin(e*12.9898+t*78.233+n*37.7));for(let e=0;e<3;e++)g(i,t=>{n.getPointAt(t/i,u);let a=t/i*r/.105*Math.PI*2+e*2.0944,s=o*(1+1.6*Math.max(0,1-t/i*r/.07));return u.set(u.x+Math.cos(a)*s,u.y,u.z+Math.sin(a)*s)},()=>a,(t,n)=>_(t,n,e));let v=e[0];for(let e=0;e<26;e++){let i=e*2.4,a=e<17,o=a?.015:.1+(e-17)*.23,s=a?.05+.05*Math.abs(Math.sin(e*7.1)):.028,c=a?.022:.026;n.getPointAt(Math.min(1,o/r),u);let l=u.clone();g(4,e=>{let n=e/4;return u.set(l.x+Math.cos(i)*(t*.7+c*n*n),l.y-s*n*(a?1:.5),l.z+Math.sin(i)*(t*.7+c*n*n))},e=>(a?.0026:.0011)*(1-.6*e/4),(t,n)=>_(t,n,e)*1.1)}let y=new mo;return y.setAttribute(`position`,new Ea(s,3)),y.setAttribute(`color`,new Ea(c,3)),y.setIndex(l),y.computeVertexNormals(),y.userData.end=v,y}var{smoothstep:s7,lerp:c7,clamp:l7}=un,u7=(e,t)=>e+Math.random()*(t-e),d7=(e,t,n)=>new G(e,t,n),f7=13.14,p7=d7(.3,f7,4.62),m7=d7(3.4,f7,5.35),h7=d7(0,1,0),g7=new J(5.2,6,6.6),_7=1.25,v7=d7(.3,13.34,4.25),y7=(e,t)=>Math.sin(e+t)*.5+Math.sin(e*2.17+t*3.1)*.3+Math.sin(e*4.31+t*7.7)*.2,b7=d7(),x7=d7(),S7=d7(),C7=d7(),w7=new dn,T7=new dn,E7=class{constructor(e,t){this.fig=e,this.B={},this.rest={},this.on=!1,this.T=0,this.k=0,this.work=0,this.reach=0,this.look=d7(.3,2,3.4),this.gaze=this.look.clone(),this.next=0,this.side=0,this.tug=0,t.geometry=new bf(60,60).rotateX(Math.PI/2),t.position.set(.3,19,4.2),t.rotation.set(0,0,0),t.scale.setScalar(1),t.frustumCulled=!1,t.material.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSky;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vSky = (modelMatrix * vec4(transformed, 1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vSky;`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
        { vec3 d = vSky - cameraPosition; vec3 h = cameraPosition + d * ((${f7.toFixed(2)} - cameraPosition.y) / max(d.y, 1e-3)); if (cameraPosition.y < ${f7.toFixed(2)} && distance(h.xz, vec2(${p7.x.toFixed(2)}, ${p7.z.toFixed(2)})) > 2.2) discard; }`)};let n=this.m=new ip({vertexColors:!0,roughness:.95});n.onBeforeCompile=e=>{e.uniforms.tSky={value:g7},e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 tSky;`).replace(`#include <opaque_fragment>`,`{
        vec3 up = normalize((viewMatrix * vec4(0., 1., 0., 0.)).xyz); float nv = abs(dot(normalize(normal), normalize(vViewPosition))), over = .5 + .5 * dot(normalize(normal), up);
        outgoingLight += diffuseColor.rgb * tSky * (.04 + .45 * over * over * over); // open sky on his back and shoulders, a little thrown up from below
        outgoingLight = mix(outgoingLight + tSky * .003, tSky, pow(1. - nv, 5.) * .12 * over); } // and a little of it on the nap of the cloth
        #include <opaque_fragment>`)},e.traverse(e=>{e.isMesh&&(e.material=n,e.frustumCulled=!1,e.castShadow=e.receiveShadow=!1),e.isBone&&(this.B[e.name]=e)}),e.position.set(0,0,0),e.updateMatrixWorld(!0);for(let e in this.B){let t=this.B[e];this.rest[e]=[t.position.clone(),t.quaternion.clone()]}this.face=d7(0,0,1).applyQuaternion(this.B.Head.getWorldQuaternion(w7).invert());let r=(e,t)=>this.B[e].getWorldPosition(b7).distanceTo(this.B[t].getWorldPosition(x7));this.len=[r(`UpL`,`ForeL`),r(`ForeL`,`HandL`)],this.palm={};for(let e of[`L`,`R`])this.palm[e]=this.B[`Hand`+e].getWorldPosition(d7()).sub(this.B[`Fore`+e].getWorldPosition(b7)).normalize().applyQuaternion(this.B[`Hand`+e].getWorldQuaternion(w7).invert());this.pos=m7.clone(),e.visible=!1}spin(e,t){e.parent.getWorldQuaternion(T7),e.getWorldQuaternion(w7),e.quaternion.copy(T7.invert()).multiply(t).multiply(w7),e.updateMatrixWorld(!0)}bend(e,t,n){this.spin(this.B[e],new dn().setFromAxisAngle(t,n))}point(e,t,n){let r=this.B[e];r.getWorldPosition(b7),this.B[t].getWorldPosition(x7).sub(b7).normalize(),this.spin(r,new dn().setFromUnitVectors(x7,S7.copy(n).normalize()))}hand(e,t,n,r){let i=this.B[`Up`+e].getWorldPosition(d7()),[a,o]=this.len,s=d7().copy(t).sub(i),c=Math.min(s.length(),(a+o)*.985);s.normalize();let l=(a*a-o*o+c*c)/(2*c),u=Math.sqrt(Math.max(0,a*a-l*l)),d=d7().copy(n).addScaledVector(s,-n.dot(s)).normalize(),f=i.clone().addScaledVector(s,l).addScaledVector(d,u),p=i.clone().addScaledVector(s,c);this.point(`Up`+e,`Fore`+e,C7.copy(f).sub(i)),this.point(`Fore`+e,`Hand`+e,C7.copy(p).sub(f));let m=this.B[`Hand`+e];m.getWorldQuaternion(w7),this.spin(m,new dn().setFromUnitVectors(b7.copy(this.palm[e]).applyQuaternion(w7),S7.copy(r).normalize()))}update(e,t,n,r,i=0){let a=t===`call`||t===`rope`||t===`climb`;if(a&&!this.on&&(this.on=!0,this.pos.copy(m7),this.k=this.work=this.reach=0,this.stride=0,this.head=-Math.PI/2,this.next=0),this.fig.visible=this.on,!this.on)return;let o=this.T+=e,s=t===`rope`||t===`climb`,c=this.B,l=a?p7:m7,u=this.k<.25,d=Math.hypot(l.x-this.pos.x,l.z-this.pos.z),f=u&&d>.02?Math.min(_7,d*3+.1):0;f&&(this.pos.x+=(l.x-this.pos.x)/d*Math.min(d,f*e),this.pos.z+=(l.z-this.pos.z)/d*Math.min(d,f*e)),this.stride+=f*e*4.4;let p=l7(f/_7,0,1),m=a?d>.7?-Math.PI/2:-Math.PI:Math.PI/2;this.head+=Math.atan2(Math.sin(m-this.head),Math.cos(m-this.head))*Math.min(1,e*4),this.k=l7(this.k+(a&&d<.12?e/1.1:-e/.9),0,1);let h=s7(this.k,0,1);this.work+=((s&&h>.8?1:0)-this.work)*Math.min(1,e*3),this.tug+=(i-this.tug)*Math.min(1,e*9),o>this.next&&(this.next=o+u7(1.1,3),this.side=u7(-1,1),this.want=+(!s&&Math.random()<.45),this.stray=Math.random()<.3?d7(u7(-1.4,1.4),u7(3,9),u7(-1,1)):d7(u7(-.3,.3),0,u7(-.3,.3))),this.reach+=((this.want??0)*h-this.reach)*Math.min(1,e*2.2),this.lean=(this.lean??0)+(this.side-(this.lean??0))*Math.min(1,e*1.6);for(let e in this.rest)c[e].position.copy(this.rest[e][0]),c[e].quaternion.copy(this.rest[e][1]);let g=d7(Math.sin(this.head),0,Math.cos(this.head)),_=d7().crossVectors(h7,g),v=Math.sin(o*1.9),y=this.tug,b=.42*h,x=.022*Math.abs(Math.sin(this.stride))*p;this.fig.position.copy(this.pos),this.fig.position.y+=x-b,this.fig.position.addScaledVector(g,-.1*y).addScaledVector(_,.05*this.lean*h),this.fig.rotation.set(0,this.head,0),this.fig.updateMatrixWorld(!0);let S=h*(1.12+.1*this.reach-.1*this.work+.05*y7(o*.7,2))-.3*y+.05*p;this.bend(`Pelvis`,_,S*.5),this.bend(`Pelvis`,g,.06*this.lean*h),this.bend(`Spine`,_,S*.28+.012*v),this.bend(`Chest`,_,S*.3+.02*v),this.bend(`Chest`,h7,.16*this.lean*h*(1-this.work)+.1*Math.sin(this.stride)*p+.09*Math.sin(o*3.1)*this.work*(1-y)),this.bend(`Chest`,g,.07*this.lean*h);for(let[e,t]of[[`L`,1],[`R`,-1]]){let n=Math.sin(this.stride+(t>0?0:Math.PI));this.point(`Thigh`+e,`Shin`+e,C7.set(0,-1,0).addScaledVector(g,.42*n*p+.55*h).addScaledVector(_,t*(.04+.2*h))),this.point(`Shin`+e,`Foot`+e,C7.set(0,-1+.94*h,0).addScaledVector(g,-Math.max(0,-Math.cos(this.stride+(t>0?0:Math.PI)))*.7*p-h).addScaledVector(_,t*.03))}this.gaze.lerp(this.look.copy(r).add(this.stray??b7.set(0,0,0)),Math.min(1,e*4));let C=c.Head;C.getWorldPosition(b7);let w=d7().copy(this.gaze).sub(b7).normalize(),T=d7().copy(g).addScaledVector(h7,-.25).normalize();w.lerp(T,1-.8*h).addScaledVector(g,.45*h).normalize();let E=(e,t)=>{C.getWorldQuaternion(w7);let n=d7().copy(this.face).applyQuaternion(w7);this.spin(c[t],new dn().slerp(new dn().setFromUnitVectors(n,w),e))};E(.35,`Neck`),E(.9,`Head`),this.bend(`Head`,w,.12*this.lean+.05*y7(o*.9,5));let D=o*3.1;for(let[e,n]of[[`L`,1],[`R`,-1]]){let r=c[`Up`+e].getWorldPosition(d7()),i=d7().copy(r).addScaledVector(h7,-.5).addScaledVector(g,.1-.2*Math.sin(this.stride+(n>0?0:Math.PI))*p).addScaledVector(_,.06*n),a=d7(p7.x-.46*n,13.200000000000001,4.3+(n>0?.03:-.05)),s=i.lerp(a,s7(h,.35,1));n<0&&s.lerp(d7(.36,13.02,3.95).addScaledVector(_,.05*y7(o*1.3,4)),this.reach);let l=Math.sin(D+(n>0?0:Math.PI)),u=d7().copy(v7).addScaledVector(_,.035*n);u.y+=t===`climb`?(n>0?.1:-.04)+.16*y:.11*l,u.addScaledVector(g,-.22*y+(t===`climb`?0:.05*Math.cos(D+(n>0?0:Math.PI)))),s.lerp(u,this.work),this.hand(e,s,C7.copy(_).multiplyScalar(n).addScaledVector(h7,.25*h).addScaledVector(g,-.5).clone(),d7(0,-1,0).addScaledVector(g,.6*h*(1-this.work*.6)).addScaledVector(_,-.5*n*this.work))}d8.flare.value=.17/Math.max(1,this.pos.distanceTo(r));let O=.5*h;d8.shade.value+=(O-d8.shade.value)*Math.min(1,e*7),!a&&d<.1&&(this.on=this.fig.visible=!1,d8.shade.value=d8.flare.value=0)}},{clamp:e9,smoothstep:t9,lerp:n9}=un,r9=(e,t)=>e+Math.random()*(t-e),i9=780,a9=90,o9=1.55,s9=.95,c9=8,l9=class{constructor(e){this.state=`idle`,this.theo=new E7(e.root.userData.theo,e.root.getObjectByName(`Sky`)),this.t=0,this.next=0,this.pace=r9(6,12),this.log=[],this.hit=e.root.getObjectByName(`SunHit`).getWorldPosition(new G),this.top=v7.clone(),this.q=new G,this.foot=new G(-.1,s9,3.52);let t=new ip({color:9074770,vertexColors:!0,roughness:.95,emissive:2762786,emissiveIntensity:.5}),n=[],r=this.top.clone().sub(this.foot);t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float vHigh;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vHigh = (modelMatrix * vec4(transformed, 1.)).y;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vHigh;`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
if (vHigh > ${(v7.y+.12).toFixed(3)}) discard;`)};for(let e=0;e<=36;e++){let t=e/36;n.push(new G(r.x*t+.016*Math.sin(e*.9),r.y*t,r.z*t+.016*Math.cos(e*1.3)))}this.rope=new ci,this.rope.add(new uc(o7(n),t)),this.rope.visible=!1,this.eyes=e.eyes.clone(),this.eyeMat=e.eyeMat.clone(),this.eyes.traverse(e=>{e.isMesh&&(e.material=this.eyeMat)}),this.eyeMat.emissiveIntensity=3.2,this.eyes.visible=!1,this.white=document.getElementById(`white`)}async load(e,t){this.hello=await Promise.all([0,1,2,3,4,5].map(t=>rx(e.C,`hello_${t}`)))}safe(e){return Math.hypot(e.pos.x-this.hit.x,e.pos.z-this.hit.z)<o9}get near(){return this.state!==`idle`&&this.state!==`gone`}go(e){this.state=e,this.t=0,this.log.push(e)}say(e,t,n,r=1,i=0){if(!e||!n)return;let a=Math.hypot(this.top.x-t.pos.x,this.top.z-t.pos.z),o=this.top.clone().setY(t.pos.y+9),s=0;a>9&&(o.sub(t.pos).setY(1.5).setLength(9).add(t.pos),s=e9(2600-a*34,420,2400),r*=e9(1.25-a/90,.35,1));let c=n.C.createBufferSource(),l=n.C.createGain();c.buffer=e,c.playbackRate.value=r9(.97,1.03),l.gain.value=5.5*r,c.connect(l).connect(n.at(o,1.3,s)),c.start(n.C.currentTime+i)}shout(e,t,n,r=1,i=2.4,a=1){if(!this.hello)return;let o=0;for(;r--;o+=i*r9(.9,1.15)){let r;do r=n[Math.random()*n.length|0];while(r===this.last&&n.length>1);this.last=r,(this.heard??=[]).push(r),this.say(this.hello[r],e,t,a,o)}}update(e,t,n,r,i){this.t+=e;let a=this.t,o=this.safe(t);if(t.safe=o&&!r.held,this.clock=t.time,this.theo.update(e,this.state,a,i.position,this.state===`climb`?this.height()[1]:0),r.saved)return this.climb(t,n,r);if(r.running)return;if(this.watched)this.pace=Math.max(this.pace,15),this.eyes.visible=!1;else if(o&&!t.on&&(this.pace-=e,this.pace<0&&!t.knocks)){t.walkers=t.time+7,this.pace=r9(8,19);let e=r9(-.5,.5),r=r9(-1.6,-.4),i=Math.random()<.5?1:-1;for(let t=0;t<3+Math.random()*4;t++)n?.bare(new G(e,.1,r+i*t*.35),1.1,t*r9(.42,.6));Math.random()<.4&&n?.rasp(new G(e,1.5,r),1.1),Math.random()<.45&&(this.eyes.position.set(e,1.62,r-.4),this.eyes.rotation.set(0,0,0),this.eyes.visible=!0,this.blink=t.time+.28)}if(this.eyes.visible&&t.time>this.blink&&(this.eyes.visible=!1),this.state===`idle`){t.rec>=i9&&(this.go(`call`),this.next=0);return}if(this.state===`call`){a>this.next&&(this.next=a+r9(9,13),this.shout(t,n,[1,2,3],Math.random()<.3?2:1),o&&n?.trickle(new G(0,2.5,3.7),.7,.8)),this.held=o?(this.held??0)+e:0,this.held>1.6&&a>3.6?(this.go(`rope`),this.shout(t,n,[3,4,5],3,1.6,1.15)):a>a9&&(this.go(`gone`),this.shout(t,n,[0],1,1,.55));return}if(this.state===`gone`)return;let s=e9((a-3.4)/c9,0,1),c=.05*Math.sin(a*5.3)*(s<1);this.rope.visible=a>3.4;let l=.02*(1.3-s)+.004;if(this.rope.rotation.set(l*Math.sin(a*1.7),0,l*Math.cos(a*1.3)),this.rope.position.copy(this.top).sub(this.q.copy(this.top).sub(this.foot).multiplyScalar(s).applyEuler(this.rope.rotation)),this.rope.position.y+=c,s>0&&s<1&&a>this.next&&(this.next=a+r9(.5,1.1),n?.burst(n.at(this.foot,.9),{f:900,to:500,q:.7,g:.13,a:.08,d:.3}),Math.random()<.5&&n?.trickle(new G(0,2,3.7),.6)),s===1&&!this.asked&&(this.asked=!0,this.next=0,this.shout(t,n,[3,4],2,1.9)),s===1&&o&&a>11.4+2.2){this.go(`climb`),r.saved=this,r.go(`climb`),this.from=i.position.clone(),this.yaw=t.yaw,this.pitch=t.pitch,this.lit=t.on?.85:0,t.dip=null,t.nextDip=1/0,this.beats=new Set;let e=0;this.pulls=Array.from({length:8},(t,n)=>{let r=2.3+n*1.32+r9(-.12,.12),i=r9(.85,1.15)*(n===3?.35:1);return e+=i,[r,r9(.75,1),i]}),this.rise=e}}once(e,t,n){t&&!this.beats.has(e)&&(this.beats.add(e),n())}climb(e,t,n){let r=this.t;e.safe=!0,e.yaw=this.yaw,e.pitch=this.pitch,this.once(`grip`,r>.9,()=>{t?.strain(!0),t?.burst(t.at(null,.3),{f:700,q:.8,g:.3,a:.03,d:.22})}),this.pulls.forEach(([e,n],i)=>this.once(`pull`+i,r>e,()=>{t?.burst(t.at(null,.5),{f:520,to:260,q:.8,g:.3,a:.12,d:n}),t?.trickle(new G(0,.6,3.5),.5,.2),i%2&&t?.hit(t.at(null,.3),`effort`,.34,1)})),this.once(`steps`,r>5.6,()=>{for(let e=0;e<6;e++)t?.bare(new G(0,.1,-3+e*.75),1.6,e*.17)}),this.once(`eyes`,r>6.75,()=>{this.eyes.position.set(.02,1.25,2.52),this.eyes.rotation.set(-1.25,0,0),this.eyes.scale.setScalar(2.2),this.eyeMat.emissiveIntensity=7,this.eyes.visible=!0,t?.rasp(new G(0,1,1.7),1.6),e.glitch=.6}),this.once(`shut`,r>7.15,()=>{this.eyes.visible=!1}),this.once(`scream`,r>7.7,()=>{t?.scream(new G(0,.5,-3))}),this.white.style.opacity=t9(r,8.9,12.8),this.once(`out`,r>12.3,()=>t?.fade(2.2)),r>14.5&&n.go(`over`)}shine(e,t,n,r){let i=+(this.state===`rope`||this.state===`climb`);this.beam=(this.beam??0)+(i-(this.beam??0))*Math.min(1,r*1.6);let a=t.safe&&t.level<.1?1:0;if(this.day=(this.day??0)+(a-(this.day??0))*Math.min(1,r*.8),this.beam<.01&&this.day<.01){e.distance=5;return}let o=this.state===`climb`?n.position.y+2.6:4.6,s=.75+.25*Math.sin(this.clock*1.9)*Math.sin(this.clock*3.1);e.distance=9,e.color.setRGB(.8,.9,1),e.position.set(.02+.22*Math.sin(this.clock*1.3)*this.beam,n9(2.1,o,this.beam),3.72),e.intensity=.16*this.day+7.5*this.beam*s}height(){let e=0,t=0;for(let[n,r,i]of this.pulls){let a=e9((this.t-n)/r,0,1);e+=i*(1-(1-a)**2),a>0&&a<1&&(t=Math.sin(Math.PI*a))}return[e,t]}pose(e){let t=this.t,[n,r]=this.height(),i=t9(t,0,1.9),a=n/13,o=n9(this.foot.x,this.top.x,a),s=n9(this.foot.z,this.top.z,a)-.4,c=t9(t,6.05,6.55)*(1-t9(t,7.5,8.1)),l=Math.sin(t*1.5);e.position.set(n9(this.from.x,o+.05*l,i),n9(this.from.y,this.foot.y+.62+n,i),n9(this.from.z,s+.03*Math.cos(t*1.2),i));let u=Math.atan2(Math.sin(Math.PI-this.yaw),Math.cos(Math.PI-this.yaw)),d=this.yaw+u*t9(t,.2,1.7);e.rotation.set(n9(n9(this.pitch,1.12,i),-1.33,c)+.05*r+.02*Math.sin(t*2.3),d+.1*l+Math.PI*c*.98,.1*Math.sin(t*1.1)+.06*r)}},u9=[{id:`cage`,name:`The Cage`,text:`The camera was found at the foot of the shaft. The cage was empty.`},{id:`battery`,name:`Flat Battery`,text:`The camera was found in the dark, its battery empty. Something had carried it.`},{id:`dark`,name:`Lights Out`,text:`The camera was found in the dark. Its light still worked.`},{id:`reading`,name:`Someone Else’s Phone`,text:`The camera was found beside a phone. The phone belonged to somebody else.`},{id:`water`,name:`Nine Feet of Water`,text:`The camera was found in nine feet of water. The rest of the pit has never been searched.`},{id:`rescued`,name:`Daylight`,text:`The camera came up with its owner. Nobody has gone back down for the others.`},{id:`locked`,name:`Lost Property`,text:`The camera came up with its owner. He also had a phone in his jacket that he had picked up in one of the tunnels. It was dead by the time he got it home, and he had never found the passcode, so he could not say whose it was.

The man on the rope had asked if he saw anybody else down there. He said no.`},{id:`casey`,name:`Casey`,long:!0,text:`The man on the rope was Theo. He had been up on the hillside for two days, calling down every hole he could find, and he thought it was Casey who had answered. The man he pulled up was a stranger with a camera, who had never heard of Casey but had his phone in his jacket.

They plugged it in on the drive down to Leadville, and it found a signal. One of the messages that went out was to Maya, written at 11:58 the first night: “I love you. I should have just come home.”

Casey has not been found. The county sealed the mine in the spring.`},{id:`noise`,name:`Too Loud`,text:`The camera was found a few feet from something that had fallen over. On the tape you can hear it come down. Then you can hear something answer.`}],d9=(e,t)=>e.saved?t.has?t.unlocked?`casey`:`locked`:`rescued`:e.fell?`water`:e.loud?`noise`:e.reading?`reading`:e.unlit?`dark`:e.dead?`battery`:`cage`,f9=`endings`,p9=null;function m9(){if(!p9){p9=new Set;try{for(let e of JSON.parse(localStorage.getItem(f9))??[])u9.some(t=>t.id===e)&&p9.add(e)}catch{}}return p9}var h9=navigator.maxTouchPoints>0&&matchMedia(`(pointer: coarse)`).matches||/Android|iPhone|iPad|iPod|Mobi/i.test(navigator.userAgent),g9=56,_9=.0048,v9=class{constructor({look:e,light:t,crouch:n,pause:r}){this.x=this.y=0,this.run=!1,this.stick=this.eye=null;let i=e=>document.getElementById(e),a=this.pad=i(`touch`),o=i(`stick`),s=o.firstElementChild,c=e=>{let t=e.clientX-this.ox,n=e.clientY-this.oy,r=Math.hypot(t,n);this.run=r>g9*1.45,o.classList.toggle(`run`,this.run),r>g9&&(t*=g9/r,n*=g9/r),s.style.transform=`translate(${t}px,${n}px)`;let i=Math.min(1,r/g9),a=i<.14?0:(i-.14)/.86/(i*g9);this.x=t*a,this.y=n*a};a.addEventListener(`pointerdown`,e=>{if(!e.target.closest(`button`)){e.preventDefault();try{a.setPointerCapture(e.pointerId)}catch{}if(e.clientX<innerWidth*.45){if(this.stick!==null)return;this.stick=e.pointerId,this.ox=Math.max(70,e.clientX),this.oy=Math.min(innerHeight-g9-14,e.clientY),o.style.left=this.ox+`px`,o.style.top=this.oy+`px`,o.classList.add(`held`),c(e)}else this.eye===null&&(this.eye=e.pointerId,this.lx=e.clientX,this.ly=e.clientY)}}),a.addEventListener(`pointermove`,t=>{t.pointerId===this.stick?c(t):t.pointerId===this.eye&&(e((t.clientX-this.lx)*_9,(t.clientY-this.ly)*_9),this.lx=t.clientX,this.ly=t.clientY)});let l=e=>{e.pointerId===this.stick?this.let():e.pointerId===this.eye&&(this.eye=null)};this.ring=o,this.knob=s;for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])a.addEventListener(e,l);for(let[e,a]of[[`tlight`,t],[`tcrouch`,n],[`tpause`,r]]){let t=i(e);t.addEventListener(`pointerdown`,e=>{e.preventDefault(),t.classList.add(`down`),a()});for(let e of[`pointerup`,`pointercancel`,`pointerleave`])t.addEventListener(e,()=>t.classList.remove(`down`));t.addEventListener(`click`,e=>{e.detail===0&&a()})}document.addEventListener(`contextmenu`,e=>e.preventDefault()),document.addEventListener(`gesturestart`,e=>e.preventDefault())}let(){this.stick=null,this.x=this.y=0,this.run=!1,this.ring.classList.remove(`held`,`run`),this.ring.style.left=this.ring.style.top=``,this.knob.style.transform=``}clear(){this.let(),this.eye=null}show(e){this.pad.hidden=!e,this.clear()}state(e){let t=e.on?`on`:`off`,n=e.crouch?`on`:`off`;if(t+n===this.was)return;this.was=t+n,document.getElementById(`tlight`).setAttribute(`aria-pressed`,e.on);let r=document.getElementById(`tcrouch`);r.setAttribute(`aria-pressed`,e.crouch),r.lastChild.textContent=e.crouch?`Stand`:`Crouch`}};async function y9(){try{navigator.audioSession&&(navigator.audioSession.type=`playback`)}catch{}try{document.fullscreenElement||await document.documentElement.requestFullscreen?.({navigationUI:`hide`}),await screen.orientation?.lock?.(`landscape`)}catch{}try{await navigator.wakeLock?.request(`screen`)}catch{}}var b9=.5,x9=5,S9=class{constructor(e,t){this.b=e,this.rec=t,this.want=!0,this.over=!1;try{this.want=localStorage.getItem(`music`)!==`off`}catch{}e.onclick=()=>this.set(!this.playing),this.first=n=>{n.key===`Escape`||n.key===`Tab`||e.contains(n.target)||t.contains(n.target)&&!t.disabled||this.want&&this.set(!0)};for(let e of[`pointerup`,`keydown`])addEventListener(e,this.first,!0);this.hide=()=>{this.playing&&(document.hidden?this.a.pause():this.a.play().catch(()=>{}))},document.addEventListener(`visibilitychange`,this.hide),this.ready=fetch(`./assets/sound/title.mp3`).then(e=>{if(!e.ok)throw Error(e.status);return e.blob()}).then(e=>{this.a=new Audio(this.url=URL.createObjectURL(e)),this.a.onended=()=>{this.again=setTimeout(()=>{this.playing&&!document.hidden&&this.a.play().catch(()=>{})},x9*1e3)}}).catch(()=>{e.hidden=!0}),this.show()}get playing(){return!!this.on}show(){this.b.textContent=this.playing?`Music on`:`Music off`,this.b.setAttribute(`aria-pressed`,this.playing)}fade(e,t){let n=this.g.gain,r=this.C.currentTime;n.cancelScheduledValues(r),n.setValueAtTime(n.value,r),n.linearRampToValueAtTime(e,r+t)}async set(e){if(!(this.over||e===this.playing)){this.on=e,this.show(),clearTimeout(this.stop);try{localStorage.setItem(`music`,e?`on`:`off`)}catch{}if(!e)clearTimeout(this.again),this.g&&(this.fade(0,.6),this.stop=setTimeout(()=>this.a.pause(),700));else if(this.C??=new(window.AudioContext||window.webkitAudioContext),this.C.resume(),await this.ready,this.a&&this.on&&!this.over){this.g||(this.g=this.C.createGain(),this.g.gain.value=0,this.C.createMediaElementSource(this.a).connect(this.g).connect(this.C.destination));try{await this.a.play(),this.over?this.a.pause():this.on&&this.fade(b9,2.5)}catch{this.over||(this.on=!1,this.show())}}}}end(){if(!this.over){this.over=!0,this.on=!1,this.b.hidden=!0,clearTimeout(this.again),clearTimeout(this.stop);for(let e of[`pointerup`,`keydown`])removeEventListener(e,this.first,!0);document.removeEventListener(`visibilitychange`,this.hide),this.g&&this.fade(0,.25),setTimeout(()=>{this.a?.pause(),this.C?.close(),this.url&&URL.revokeObjectURL(this.url)},300)}}},C9=new G,w9=.35,T9=class{constructor(e,t){this.log=[],this.ways=e.ways.map(e=>{let n=new ia,r=e.room.matrixWorld.clone().invert();for(let t of[e.rock,e.end,e.door])t.traverse(e=>{e.isMesh&&(e.geometry.computeBoundingBox(),n.union(e.geometry.boundingBox.clone().applyMatrix4(r.clone().multiply(e.matrixWorld))))});n.max.y=Math.min(n.max.y,2.4),n.min.y=Math.max(n.min.y,0);let i=[];for(let t of[0,.33,.67,1])for(let r of[0,.5,1])for(let a of[0,.25,.5,.75,1])i.push(e.room.localToWorld(new G(t,r,a).multiply(n.getSize(new G)).add(n.min)));let a=t.plug([e.rock,e.end],(t,n)=>{let r=e.room.worldToLocal(C9.set(t,0,n));return r.x>-4.8&&r.x<-3.85&&Math.abs(r.z)<1.6});return{...e,pts:i,patch:a,map:t,shut:!1,near:!1,armed:!1,unseen:0}});for(let e of this.ways)this.set(e,!1)}set(e,t){e.shut=t,e.rock.visible=e.end.visible=t,e.door.visible=!t,e.map.fit(e.patch,t)}seen(e,t){let n=t.projectionMatrix.elements;return e.pts.some(e=>(C9.copy(e).applyMatrix4(t.matrixWorldInverse),C9.z<.1&&Math.abs(C9.x*n[0])<1.2*-C9.z+.35))}update(e,t,n,r){if(!(r.running||this.ways.some(e=>e.shut))){n.updateMatrixWorld();for(let r of this.ways){let i=r.room.worldToLocal(C9.copy(t.pos)),a=i.x,o=Math.abs(i.z);if(a>-6.5&&a<-4.3&&o<1.8?(r.near=!0,r.armed=!1):r.near&&a>-2.1&&a<4.2&&o<3?(r.near=!1,r.armed=!r.shut):(a<-7||a>6||o>5)&&(r.near=!1),r.armed&&(r.unseen=this.seen(r,n)||E9(r,t)<.3?0:r.unseen+e,!(r.unseen<w9))){this.set(r,!0),r.armed=!1,r.unseen=0,this.log.push([`shut`,r.name,+t.time.toFixed(1)]);return}}}}};function E9(e,t){let{x0:n,z0:r,C:i}=e.map,a=e.patch,o=Math.floor((t.pos.x-n)/i)-a.i,s=Math.floor((t.pos.z-r)/i)-a.j;return o<0||s<0||o>=a.w||s>=a.h?9:a.shut[s*a.w+o]}var eS=new G,tS=.4,nS=class{constructor(e,t){this.room=e.modules.find(e=>e.name===`Mod_larder`),this.sets=[e.packed,...e.restless],this.map=t,this.k=0,this.with=0,this.unseen=0,this.log=[],this.set(0),this.pts=[];for(let e of[-2.1,-1.4,-.7,0,.7,1.4,1.9])for(let t of[0,.9,1.9])for(let n of[-1.9,1.7])this.pts.push(this.room.localToWorld(new G(e,t,n)));let n=this.room.localToWorld(new G(.62,.7,-1.48)),r=new uc(new gu(.4,.4,1.3,20,6));r.position.copy(n),r.updateMatrixWorld(!0),this.patch=t.plug([r],(e,t)=>Math.hypot(e-n.x,t-n.z)<.42)}set(e){this.k=e,this.sets.forEach((t,n)=>{t.visible=n===e})}seen(e){let t=e.projectionMatrix.elements;return this.pts.some(n=>(eS.copy(n).applyMatrix4(e.matrixWorldInverse),eS.z<.1&&Math.abs(eS.x*t[0])<1.1*-eS.z+.3))}update(e,t,n,r){if(r.running||this.k===this.sets.length-1)return;let i=this.room.worldToLocal(eS.copy(t.pos)),a=Math.abs(i.x);if(a<2.9&&Math.abs(i.z)<2.4)t.level>.3&&(this.with+=e),this.unseen=0;else if(!(this.with<1.5||a<3.4)&&(n.updateMatrixWorld(),this.unseen=this.seen(n)?0:this.unseen+e,!(this.unseen<tS)&&(this.set(this.k+1),this.with=this.unseen=0,this.log.push([this.k,+t.time.toFixed(1)]),this.k===2))){let e=this.patch,t=this.map.dist;for(let n=0;n<e.h;n++)for(let r=0;r<e.w;r++){let i=(e.j+n)*this.map.W+e.i+r;t[i]=Math.min(t[i],e.shut[n*e.w+r])}}}},rS=(e,t)=>e+Math.random()*(t-e),iS=new G,aS=5,oS=70,sS={Gift_row:1.7,Gift_face:1.45,Gift_doll:1.25,Gift_pair:1.25},cS=[`Gift_row`,`Gift_face`,`Gift_doll`,`Gift_pair`],lS=class{constructor(e,t,n){this.all=cS.map(t=>e.find(e=>e.name===t));for(let e of this.all)e.visible=!1;this.map=t,this.pools=n,this.i=0,this.next=oS,this.tries=0,this.now=null,this.path=[],this.log=[]}reach(e,t){let n=this.map,r=n.W,i=[],a=new Set,o=n.idx(e.pos.x,e.pos.z),s=[[o,0,o]];a.add(o);for(let e=0;e<s.length;e++){let[o,c]=s[e];if(i.push(s[e]),!(c>t))for(let e of[aS,-5,aS*r,-5*r]){let t=o+e;!a.has(t)&&n.dist[t]>.2&&(a.add(t),s.push([t,c+aS*n.C,o]))}}return i}xz(e){let t=this.map;return[t.x0+(e%t.W+.5)*t.C,t.z0+(Math.floor(e/t.W)+.5)*t.C]}good(e){let t=this.map,n=t.dist[e];if(n<.4||n>.66||t.fall[e]||t.ceil[e]-t.floor[e]<1.5)return!1;let[r,i]=this.xz(e);if(i>-5||i<-55&&r>7||this.pools.some(n=>n.contains(r,i)&&n.level>t.floor[e]-.02))return!1;let a=9,o=-9;for(let e=0;e<16;e++){let n=e<8?.34:.17,s=t.raw[t.idx(r+n*Math.cos(e*.785),i+n*Math.sin(e*.785))];a=Math.min(a,s),o=Math.max(o,s)}return o-a<.045}view(e,t,n,r,i){iS.set(e,this.map.floor[this.map.idx(e,t)]+.15,t).sub(n.position);let a=iS.length();return iS.divideScalar(a),iS.dot(r)>i&&this.map.ray(n.position,iS,a)>a-.35}place(e,t,n,r){let i=this.i<2&&!this.tries,a=(e,t)=>this.path.some(n=>Math.hypot(n.x-e,n.z-t)<1.3),o=this.reach(e,i?9:17),s=new Map(o.map(e=>[e[0],e[2]])),c=[];for(let[e,r]of o){if(r<(i?4.5:8.5)||!this.good(e))continue;let[o,s]=this.xz(e);a(o,s)!==i||this.view(o,s,t,n,i?.35:-2)||c.push([e,o,s])}if(!c.length)return!1;let[l,u,d]=c[Math.random()*c.length|0],f=l;for(let e=0;e<9;e++)f=s.get(f)??f;let[p,m]=this.xz(f),h=this.all[this.i],g=this.map;h.position.set(u,0,d),h.rotation.y=Math.atan2(p-u,m-d)+rS(-.25,.25),h.updateMatrixWorld(!0),h.scale.setScalar(sS[h.name]),h.updateMatrixWorld(!0);let _=sS[h.name],v=e=>{let t=-9;for(let[n,r]of[[0,0],[.03,0],[-.03,0],[0,.03],[0,-.03]])t=Math.max(t,g.raw[g.idx(e.x+n,e.z+r)]);return t};if(h.children.length>6)for(let e of h.children)e.position.y=(v(e.getWorldPosition(iS))+.004)/_;else h.position.y=Math.min(v(h.position),v(iS.set(u+.06,0,d)),v(iS.set(u-.06,0,d)))-.004;if(h.visible=!0,this.now={g:h,x:u,z:d,t:e.time,behind:i},this.log.push([`left `+h.name.slice(5)+(i?` behind`:` ahead`),+e.time.toFixed(1),+u.toFixed(1),+d.toFixed(1)]),i)for(let e=0;e<3;e++)r?.hit(r.at(iS.set(u,.1,d),.9),`pat`,3.2-e*.6,1.3,.5+e*rS(.22,.4));return!0}update(e,t,n,r,i,a){if(i.running)return;let o=this.path.at(-1);(!o||Math.hypot(o.x-e.pos.x,o.z-e.pos.z)>.6)&&this.path.push({x:e.pos.x,z:e.pos.z});let s=this.now;if(s&&!s.found){let r=Math.hypot(s.x-e.pos.x,s.z-e.pos.z);if(r<4.2&&e.level>.35&&this.view(s.x,s.z,t,n,.9)){s.found=!0,this.i++,this.tries=0,this.next=e.time+rS(45,75),this.log.push([`found`,+e.time.toFixed(1)]);return}(r>13&&s.behind||r>24||e.time-s.t>90)&&r>6&&!this.view(s.x,s.z,t,n,.3)&&(s.g.visible=!1,this.now=null,this.tries++,this.next=e.time+rS(3,8))}else a||this.i>=this.all.length||e.time<this.next||e.safe||e.pos.z>-7||(this.next=e.time+1.5,this.place(e,t,n,r))}},{clamp:uS,lerp:dS}=un,fS=(e,t)=>e+Math.random()*(t-e),pS=95,mS=13,hS=class{constructor(){this.next=pS,this.n=0,this.bout=null,this.last=-99,this.p=new G,this.log=[]}loud(e){return!!this.bout||e.time<this.last+3}update(e,t,n,r,i){if(n.running||r){this.bout=null,this.next=Math.max(this.next,e.time+fS(12,20));return}let a=Math.min(e.safe?.35:1,uS((e.time-pS)/385,0,1)),o=this.bout;if(o)e.time<o.at||(o.left--,this.last=e.time,t?.knock(this.p,dS(.75,1.25,o.k)*(o.left?fS(.82,1):1.2),o.k),o.left?o.at=e.time+o.gap*fS(.9,1.12):(this.bout=null,this.next=e.time+dS(56,10,a)*fS(.8,1.2)));else{if(e.time<this.next||i)return;this.n=Math.min(mS,this.n+1);let t=e.yaw+Math.PI+fS(-1.5,1.5),n=dS(15,5,a)*fS(.85,1.15);this.bout={left:this.n,at:e.time,gap:dS(1.15,.27,a),k:a},this.p.set(e.pos.x-Math.sin(t)*n,e.pos.y+1.2,e.pos.z-Math.cos(t)*n),this.log.push([this.n,+e.time.toFixed(1),+n.toFixed(1)])}}},gS=[{size:1,mist:28,shadow:2048,refl:1,msaa:4},{size:.86,mist:22,shadow:2048,refl:.75,msaa:2},{size:.74,mist:17,shadow:1024,refl:.55,msaa:2},{size:.62,mist:13,shadow:1024,refl:.4,msaa:0}],_S=gS.length-1,vS=class{constructor(e,t=!1){this.changed=e,this.soft=t?1:_S,this.tick=1/60,this.idle=[],this.log=[],this.reset()}reset(){this.step=0,this.cap=0,this.d=[],this.span=0,this.skip=15,this.good=0,this.hold=25,this.back=null,this.base=0,this.wait=0,this.leave=90,this.log.length=0}rest(e){if(this.d=[],this.span=0,this.skip=15,e>.002&&e<.03&&this.idle.push(e),this.idle.length>=40){let e=this.idle.sort((e,t)=>e-t).slice(6,34);this.tick=e.reduce((e,t)=>e+t,0)/e.length,this.idle=[]}}get every(){return this.cap?Math.max(1,Math.round(1/this.cap/this.tick)):1}due(e){return e>(this.every-.5)*this.tick}set(e,t,n){let r=e!==this.step;this.step=e,this.cap=t,this.d=[],this.span=0,this.skip=15,this.good=0,this.log.push([n,e,t]),r&&this.changed()}frame(e){if(e>.25)return;if(this.wait>0){this.wait-=e;return}if(this.skip>0){this.skip--;return}if(this.d.push(e),this.span+=e,this.span<1.5||this.d.length<24)return;let t=this.d.length,n=this.d.sort((e,t)=>e-t),r=n.slice(t*.06|0,Math.ceil(t*.92)),i=r.reduce((e,t)=>e+t,0)/r.length,a=this.span;this.d=[],this.span=0;let o=this.every*this.tick,s=n.filter(e=>e>o+Math.max(.7*this.tick,.005)).length/t;if(i<o*1.15&&s<.15){this.good+=a,this.back&&this.good>6&&(this.back=null),(this.step||this.cap===30)&&this.good>this.hold&&(this.back=[this.step,this.cap],this.cap===30?this.set(this.step,this.full,`try faster`):this.set(this.step-1,this.cap,`try sharper`));return}if(this.back){let[e,t]=this.back;return this.back=null,this.hold=Math.min(600,this.hold*2.5),this.set(e,t,`no, back`)}if(this.base||=i,!this.cap&&this.full)return this.set(this.step,this.full,`even 60`);let c=this.cap===30?_S:this.soft;if(this.step<c)return this.set(Math.min(c,this.step+(i>o*1.8?2:1)),this.cap,`lighter`);if(this.cap!==30)return this.set(this.step,30,`even 30`);i>this.base*.88&&(this.set(0,30,`not the picture`),this.wait=this.leave,this.leave*=4)}get full(){return this.tick<.0115?60:0}};document.getElementById(`build`).textContent=`Build 15  2026-12-31`;var yS=e=>document.getElementById(e),bS=yS(`view`),xS=yS(`menu`),SS=yS(`hud`),CS=yS(`rec`),wS=yS(`reclabel`),TS=yS(`quality`),ES={low:{h:480,msaa:0,shadow:1024,refl:384,out:1280},medium:{h:720,msaa:2,shadow:2048,refl:640,out:1920},high:{h:1080,msaa:4,shadow:2048,refl:960,out:2560}},eC=(()=>{try{return localStorage.getItem(`quality`)}catch{return null}})();TS.value=ES[eC]?eC:h9?`low`:`medium`;var tC=null,nC=new vS(()=>mw(),h9);h9&&document.documentElement.classList.add(`touch`);var rC=new n2({canvas:bS,antialias:!1,powerPreference:`high-performance`});rC.setPixelRatio(1),rC.shadowMap.enabled=!0,rC.shadowMap.type=1,rC.toneMapping=0,rC.outputColorSpace=B;var iC=new e;iC.background=new J(0);var aC=new th(66,16/9,.06,40);aC.rotation.order=`YXZ`;function oC(e){let t=document.createElement(`canvas`),n=t.width=t.height=512,r=t.getContext(`2d`),i=r.createImageData(n,n);for(let t=0;t<n;t++)for(let r=0;r<n;r++){let a=r/n*2-1.02,o=t/n*2-.99,s=Math.hypot(a,o),c=Math.atan2(o,a),l=Math.exp(-s*s*13)+.3*Math.exp(-((s-.4)**2)*90)+.24*Math.exp(-s*s*1.9);e&&(l=.56*Math.exp(-s*s*1.5)+.16*Math.exp(-s*s*9)),l*=1+ +!e*(.05*Math.sin(c*7+1)*s+.04*Math.sin(c*13)*s),l*=Math.min(1,Math.max(0,(.98-s)*5));let u=255*Math.min(1,l)**(1/2.2),d=(t*n+r)*4;i.data[d]=u,i.data[d+1]=e?u:u*.985,i.data[d+2]=e?u:u*(.95+.05*Math.min(1,s)),i.data[d+3]=255}r.putImageData(i,0,0);let a=new uu(t);return a.colorSpace=dt,a.generateMipmaps=!1,a.minFilter=s,a}var sC=26,cC={base:.12,perMetre:.19,min:.19,max:.8,lampOff:1.15},Z=new rh(0xffe0b4,sC,0,.72,.4,2),lC=[oC(!1),oC(!0)],uC=1.35;Z.map=lC[0],Z.castShadow=!0,Z.shadow.camera.near=.08,Z.shadow.camera.far=24,Z.shadow.bias=-6e-4,Z.shadow.normalBias=.012,Z.shadow.radius=1.6;var dC=new ah(0xd8b88e,0,5,1.6);iC.add(Z,Z.target,dC,new lh(8885416,.006));var fC,pC=new E8(rC,iC,aC,Z),mC=null,hC,gC,_C,Q,vC,yC=[],bC,xC,SC,CC,wC,TC,EC,ew,tw,nw,rw=[],iw=new m5,aw=new u5,ow=new hS,sw=new o5,cw=function(e,t=420){let n=new Float32Array(t*3),r=new Float32Array(t*2);for(let e=0;e<t;e++){for(let t=0;t<3;t++)n[e*3+t]=Math.random()*5;r[e*2]=Math.random(),r[e*2+1]=Math.random()*6.28}let i=new mo;i.setAttribute(`position`,new Ca(n,3)),i.setAttribute(`k`,new Ca(r,2));let a={time:{value:0},eye:{value:new G},lp:{value:new G},ld:{value:new G},lc:{value:new J},li:{value:0},px:{value:600},sunTop:e.top,sunHit:e.hit},o=new su(i,new np({transparent:!0,depthWrite:!1,blending:2,uniforms:a,vertexShader:S8+`attribute vec2 k; uniform float time, li, px; uniform vec3 eye, lp, ld, sunTop, sunHit; varying float vA, vS;
      void main(){ vec3 b=position+vec3(sin(time*.13+k.y)*.22+time*.018, sin(time*.21+k.y*2.)*.10-time*.012*(.4+k.x), cos(time*.11+k.y*1.7)*.22+time*.022);
        vec3 p=eye+mod(b-eye,5.)-2.5; vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; float z=max(-v.z,.05), r=mix(.0011,.0034,k.x*k.x);
        float s=r*px/z, soft=1.+.35/z, big=fleck(k.x,k.y,time*.6); gl_PointSize=clamp(s*soft*big*1.3,2.,14.); vW=2.4/gl_PointSize; float e=min(1.,s*s*big*big/(gl_PointSize*gl_PointSize)*3.4);
        vec3 l=p-lp; float d2=dot(l,l), c=dot(l/sqrt(d2),ld); float edge=1.-smoothstep(1.7,2.45,distance(p,eye));
        vA=e*edge*smoothstep(.25,.6,z)*smoothstep(.80,.97,c)*li/(d2+.5)*.05*(.6+.4*sin(time*.7+k.y*3.));
        vec3 ab=sunHit-sunTop; float t=dot(p-sunTop,ab)/dot(ab,ab), sd=length(p-sunTop-ab*t); vS=t>0.&&t<1.05?e*edge*exp(-sd*sd/.06)*.9:0.; }`,fragmentShader:C8+`uniform vec3 lc; varying float vA, vS; void main(){ gl_FragColor=vec4((lc*vA+vec3(.8,.92,1.)*vS)*torn(),1.); }`}));return o.frustumCulled=!1,o.U=a,o}(d8),lw=function(e=60){let t=new dh,n=new bf(2,2);t.index=n.index,t.setAttribute(`position`,n.attributes.position),t.instanceCount=e;let r=new el(new Float32Array(e*4),4).setUsage(gt),i=new el(new Float32Array(e*2),2).setUsage(gt);t.setAttribute(`at`,r),t.setAttribute(`k`,i);let a={lp:{value:new G},ld:{value:new G},lc:{value:new J},li:{value:0},day:{value:0}},o=new uc(t,new np({transparent:!0,depthWrite:!1,blending:2,uniforms:a,vertexShader:`attribute vec4 at; attribute vec2 k; uniform vec3 lp, ld; uniform float li, day; varying vec2 vQ; varying float vA, vS;
      void main(){ vec4 v=viewMatrix*vec4(at.xyz,1.); float z=-v.z; float c=cos(k.y*6.283), s=sin(k.y*6.283); v.xy+=mat2(c,s,-s,c)*position.xy*at.w; gl_Position=k.x>0.?projectionMatrix*v:vec4(2.,2.,2.,1.); vQ=position.xy; vS=k.y*37.+k.x*.5;
        vec3 l=at.xyz-lp; float d2=dot(l,l), cc=dot(l/sqrt(d2+1e-4),ld); vA=k.x*smoothstep(.16,.55,z)*((smoothstep(.62,.95,cc)+.10)*li/(d2+.55)*.0033+day*.032); }`,fragmentShader:`uniform vec3 lc; varying vec2 vQ; varying float vA, vS;
      float h(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); } float n(vec2 x){ vec2 i=floor(x), f=fract(x); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      void main(){ vec2 w=vQ*1.5+vS*7.; w+=1.1*vec2(n(w*1.1),n(w*1.1+9.)); float r=dot(vQ,vQ), a=max(0.,1.-r); a*=a*smoothstep(.22,.85,n(w*1.6)*.65+n(w*3.7)*.35); gl_FragColor=vec4(mix(lc,vec3(dot(lc,vec3(.333))),.45)*vA*a,1.); }`}));o.frustumCulled=!1,o.castShadow=o.receiveShadow=!1,o.renderOrder=5,o.U=a;let s=Array.from({length:e},()=>({p:new G,v:new G,age:9,life:1,size:0,g:0,id:0})),c=new G,l=new G,u=new G,d=0,f=0,p=!0;return o.step=(t,n,a,m)=>{for(p&&=(c.copy(n.position),!1),l.copy(n.position).sub(c).divideScalar(Math.max(t,.001)),l.lengthSq()>25&&l.set(0,0,0),c.copy(n.position),f=m>0?f+t*17:0;f>=1;){f--;let t=s[d];d=(d+1)%e;let r=()=>Math.random()-.5;u.set(r(),r(),r()),t.p.copy(n.position).addScaledVector(a,.13).addScaledVector(u,.03),t.p.y-=.115,t.v.copy(a).multiplyScalar(.55+.75*m).addScaledVector(u,.22).addScaledVector(l,.75),t.v.y-=.1,t.age=0,t.life=1.3+.9*m+Math.random()*.7,t.size=.05,t.g=m*(.75+Math.random()*.5),t.id=Math.random()}let h=!1;s.forEach((e,n)=>{e.age+=t;let a=e.age/e.life;if(a>=1){i.setX(n,0);return}h=!0;let o=Math.exp(-2.3*t);e.v.multiplyScalar(o),e.v.y+=.1*t,e.p.addScaledVector(e.v,t),e.size+=t*(.05+.24*Math.exp(-1.6*e.age)),r.setXYZW(n,e.p.x,e.p.y,e.p.z,e.size),i.setXY(n,e.g*Math.min(1,a*4.5)*(1-a)**1.6,e.id)}),r.needsUpdate=i.needsUpdate=!0,o.visible=h},o}();iC.add(cw,lw);var $={playing:!1,time:0,rec:0,yaw:0,pitch:0,vel:new W,pos:new G,eye:1.62,stride:0,on:!0,level:1,dip:null,nextDip:7,breath:0,exposure:.6,kick:0,batt:1,crouch:!1,water:-99,glitch:0,seen:!1,eyesGone:!1,chainA:0,chainV:0,wake:0,lyaw:0,lpitch:0},uw=new Set,dw=(e,t)=>Math.sin(+e+t)*.5+Math.sin(e*2.17+t*3.1)*.3+Math.sin(e*4.31+t*7.7)*.2,fw=un.clamp,pw=un.damp;function mw(){let e=ES[TS.value],t=gS[nC.step],n=innerWidth/Math.max(1,innerHeight),r=Math.min(e.h,Math.max(240,innerHeight*devicePixelRatio))*t.size,i=(h9?Math.min(1600,e.out):e.out)*t.size,a=Math.round(r*n);rC.setSize(Math.min(innerWidth*devicePixelRatio,i)|0,Math.min(innerWidth*devicePixelRatio,i)/n|0,!1),aC.aspect=n,aC.updateProjectionMatrix(),pC.resize(a,Math.round(r),Math.min(e.msaa,t.msaa)),pC.mist.uniforms.steps.value=t.mist;let o=Math.min(e.shadow,t.shadow);Z.shadow.mapSize.x!==o&&(Z.shadow.mapSize.set(o,o),Z.shadow.map?.dispose(),Z.shadow.map=null);for(let r of yC)r.getRenderTarget().setSize(Math.round(e.refl*t.refl),Math.round(e.refl*t.refl/n))}addEventListener(`resize`,mw),TS.onchange=()=>{try{localStorage.setItem(`quality`,TS.value)}catch{}nC.reset(),mw(),!$.playing&&Q&&Cw()};function hw(e){let t=[[0,$.level]],n=0,r=e?1:1+(Math.random()*3|0);if(e)t.push([.12,.15],[.42,.4],[.62,0],[2,0],[2.25,.5],[2.7,.25],[3.2,1]);else for(let e=0;e<r;e++)n+=.16+Math.random()*.1,t.push([n,.12+Math.random()*.45]),n+=.26+Math.random()*.35,t.push([n,e===r-1?1:.65+Math.random()*.3]);$.dip={t:0,steps:t,deep:e},$.glitch=Math.max($.glitch,e?.9:.25)}var gw=510,_w={x:10.29,z:-43.8},vw=(e,t)=>yC.find(n=>n.contains(e,t)),yw=new G,bw=new G,xw=new G;function Sw(e){$.time+=e,$.rec+=e,function(e){xC.state===`drained`&&($.safe||$.pale)&&(xC.spare($),$.on=!!$.pale),xC.running||$.pale||($.on&&($.batt=Math.max(0,$.batt-e/gw)),$.batt===0&&($.safe?($.on=!1,$.dip=null):xC.drain($)))}(e),xC.update(e,$,vC,aC,yw,nw),xC.held&&(uw.clear(),tC?.clear());let t=tC?Math.min(1,Math.hypot(tC.x,tC.y)):0,n=t?-tC.y:(uw.has(`KeyW`)||uw.has(`ArrowUp`)?1:0)-(uw.has(`KeyS`)||uw.has(`ArrowDown`)?1:0),r=t?tC.x:(uw.has(`KeyD`)||uw.has(`ArrowRight`)?1:0)-(uw.has(`KeyA`)||uw.has(`ArrowLeft`)?1:0),i=vC.sample(vC.floor,$.pos.x,$.pos.z),a=vw($.pos.x,$.pos.z),o=a?Math.max(0,a.level-i):0,s=o>.03,c=uw.has(`ShiftLeft`)||uw.has(`ShiftRight`)||!!tC?.run;$.water=s?a.level:-99;let l=$.eye<.95,u=$.pos.x+$.vel.x*.35,d=$.pos.z+$.vel.y*.35,f=fw(Math.min(vC.ceil[vC.idx(u,d)],vC.ceil[vC.idx($.pos.x,$.pos.z)])-$.pos.y-(l?.2:.16),.4,1.62),p=$.crouch?Math.min(f,1):f,m=1-.88*un.smoothstep($.eye-f,.12,.45),h=fw(($.eye-1)/.5,.45,1),g=(l?c?.85:.55:(c?2.5:1.35)*h)*(s?1-Math.min(.58,o*1.6):1)*m*(t||1),_=Math.hypot(n,r)||1,v=Math.sin($.yaw),y=Math.cos($.yaw);$.vel.x=pw($.vel.x,(-v*n+y*r)/_*g,9,e),$.vel.y=pw($.vel.y,(-y*n-v*r)/_*g,9,e);let b=$.pos.x,x=$.pos.z;vC.move($.pos,$.vel.x*e,$.vel.y*e,l?.13:.2),fb($.pos)||bC.blockPlayer($.pos,$.vel,vC),vC.fall[vC.idx($.pos.x,$.pos.z)]&&xC.plunge($,vC,yC[2]);let S=Math.hypot($.pos.x-b,$.pos.z-x),C=S/Math.max(e,1e-4);$.pos.y=pw($.pos.y,vC.sample(vC.floor,$.pos.x,$.pos.z),12,e),$.eye=pw($.eye,p,$.time<4?.9:p<.95||l?3.2:7,e);let w=Math.floor($.stride);if($.stride+=S/(l?.36:c?.92:.7),Math.floor($.stride)!==w){SC.step($);let e=(Math.floor($.stride)&1?1:-1)*.11,t=$.pos.x+y*e,n=$.pos.z-v*e,r=s&&!vC.clear(t,n,a.level);$.surface=l?`crawl`:r?o>.3?`deep`:`water`:vC.under(t,n,yC),nw?.step($.surface,c),r&&a.ring($.pos.x,$.pos.z,.34,$.time)}sw.update(e,$,{prone:l,run:c,v:C,depth:o},nw,xC),$.wake+=S,s&&$.wake>.28&&($.wake=0,a.ring($.pos.x,$.pos.z,.15,$.time));let T=l?fw(C/.4,0,1.4):fw(C/1.4,0,1.6),E=l?2.6:1+o*1.2,D=$.stride*Math.PI,O=$.time;xw.set(y,0,-v),aC.position.set($.pos.x,$.pos.y+$.eye+Math.abs(Math.sin(D))*(l?.022:.042)*T+dw(O*.9,1)*.006,$.pos.z).addScaledVector(xw,Math.sin(D)*.022*T),aC.rotation.set(fw($.pitch+$.kick+dw(O*.8,4)*.01+Math.sin(D*2)*.007*T,-1.5,1.5),$.yaw+dw(O*.7,9)*.012+Math.sin(D)*.007*T,dw(O*.6,13)*.011+Math.sin(D)*.01*T*E),xC.pose(aC);{let e=xC.state===`face`?.02:.06;aC.near!==e&&(aC.near=e,aC.updateProjectionMatrix())}aC.updateMatrixWorld(),$.lyaw=pw($.lyaw,$.yaw,9,e),$.lpitch=pw($.lpitch,$.pitch,9,e);let k=$.lyaw+dw(O*1.1,21)*.02+Math.sin(D+.6)*.022*T,A=fw($.lpitch+$.kick*1.3-.03+dw(+O,25)*.016+Math.sin(D*2+.5)*.014*T,-1.5,1.5),j=fw(vC.sample(vC.dist,$.pos.x+xw.x*.17,$.pos.z+xw.z*.17)*1.2,.02,.17)*(1-($.peek=pw($.peek??0,function(){let e=_w.x-$.pos.x,t=_w.z-$.pos.z,n=Math.hypot(e,t);return n>2.2||n<.1?0:un.smoothstep(-(Math.sin($.yaw)*e+Math.cos($.yaw)*t)/n,.955,.988)*(1-un.smoothstep(n,1.4,2.2))}(),5,e)));Z.position.copy(aC.position).addScaledVector(xw,j),Z.position.y-=.17*(1-.8*$.peek)*fw($.eye-.2,.3,1),yw.set(-Math.sin(k)*Math.cos(A),Math.sin(A),-Math.cos(k)*Math.cos(A)),xC.torch(Z,yw),Z.target.position.copy(Z.position).add(yw),Z.target.updateMatrixWorld(),$.level=function(e){let t=xC.level();if(t!==null)return t;let n=$.pale?1:Math.min(1,$.batt/.2),r=$.pale?1:(1+.05*dw($.time*3.1,2))*(.5+.5*n);if($.pale&&gC.left<7&&(r*=fw(.62+.55*dw($.time*2.2,5),.15,1)),$.dip){let t=$.dip;t.t+=e;let i=t.steps[t.steps.length-1];if(t.t>=i[0])$.dip=null,$.nextDip=$.time+(8+Math.random()*16)*(.3+.7*n);else{let e=1;for(;t.steps[e][0]<t.t;)e++;let[n,i]=t.steps[e-1],[a,o]=t.steps[e];r*=un.smoothstep(t.t,n,a)*(o-i)+i}}else $.time>$.nextDip&&$.on&&!$.pale&&hw(!1);return $.on?r:0}(e),Z.map=lC[+!!$.pale],Z.intensity=sC*$.level*($.pale?uC:1),$.pale?Z.color.setRGB(.88,.95,1):Z.color.setRGB(1,.85-.22*(1-fw($.level,0,1)),.66-.36*(1-fw($.level,0,1))),dC.color.setHex($.pale?0xc3cddb:0xd8b88e);let ee=vC.ray(Z.position,yw);if(dC.position.copy(Z.position).addScaledVector(yw,Math.max(.15,ee-.45)),dC.intensity=sC/34*$.level*fw(1.5/(ee*ee+1.2),0,.75),$.peek>.01){let e=_w.x-Z.position.x,t=_w.z-Z.position.z,n=Math.hypot(e,t)||1;dC.position.set(_w.x+e/n*5.4,Z.position.y+.3,_w.z+t/n*5.4),dC.intensity=sC/34*$.level*30*$.peek,dC.distance=5.6,Z.intensity*=1-.55*$.peek}else dC.distance=5;hC.shine(dC,$,aC,e),$.exposure=pw($.exposure,($.safe&&$.level<.1?cC.max:fw(cC.base+un.lerp(ee,5,$.peek)*cC.perMetre,cC.min,cC.max))*($.level<.1?cC.lampOff:1),2.2,e),$.glitch=Math.max(0,$.glitch-e*.6);for(let t of rw)if(t.fall<0)t.wait-=e,t.m.visible=!1,t.wait<0&&(t.fall=0);else{t.fall+=e;let n=t.p.y-4.9*t.fall*t.fall;t.m.visible=!0,t.m.position.set(t.p.x,n,t.p.z),n<t.ground&&(Math.hypot(t.p.x-$.pos.x,t.p.z-$.pos.z)<13&&nw?.drip(bw.set(t.p.x,t.ground,t.p.z),t.wet),t.wet&&t.pool.ring(t.p.x,t.p.z,.26,$.time),t.fall=-1,t.wait=t.every*(.9+Math.random()*.2))}let M=Q.chain.position;Math.hypot($.pos.x-M.x,$.pos.z-M.z)<.38&&S>.002&&(Math.abs($.chainV)<.25&&nw?.chain(M),$.chainV+=($.vel.x||.1)*e*5),$.chainV+=(-6.4*$.chainA-.22*$.chainV)*e,$.chainA+=$.chainV*e,$.chainA=fw($.chainA,-.5,.5),Q.links.forEach((e,t)=>{let n=t*.07;e.position.x=$.chainA*n*(.55+.35*n)});let N=Q.eyes.position,te=Math.hypot($.pos.x-N.x,$.pos.z-N.z);if($.eyesGone)$.groan&&$.time>$.groan?($.groan=0,nw?.groan(N.clone())):$.after&&$.time>$.after&&($.after=0,$.chainV+=.75,nw?.chain(M,1.6));else{let e=fw(bw.copy(N).sub(Z.position).normalize().dot(yw)*6-5,0,1)*$.level;!$.seen&&$.on&&!$.dip&&(te<9.5&&e>.35||te<4)&&($.seen=!0,$.glint=$.time),Q.eyeMat.emissiveIntensity=$.seen?e*3.2:0,$.seen&&$.time-$.glint>.24&&($.eyesGone=!0,Q.eyes.visible=!1,hw(!0),sw.fear=$.time+16,$.after=$.time+1.4,$.groan=$.time+.8)}SC.log.length!==$.scares&&($.scares=SC.log.length,$.scares&&(sw.fear=$.time+16)),_C.update(e,$,vC,aC,nw,xC,hC),$.watched=_C.on,hC.watched=_C.on||_C.soon,hC.update(e,$,nw,xC,aC),iw.update(e,$,nw,xC,gC.open&&!gC.dead),$.hunted=iw.on||!!iw.r,aw.update($,nw,xC),gC.update(e,$,aC,nw,xC),gC.model.visible=!gC.has&&fb($.pos),SC.update(e,$,vC,aC,yw,nw,yC[1],xC),CC.update(e,$,yw,nw,xC),CC.woke&&(CC.woke=!1,iw.rush($),sw.fear=$.time+23),$.unsure&&$.time>$.unsure&&($.unsure=0,sw.fear=$.time+14);{let t=SC.fig.visible||$.hunted||_C.on||gC.open;ow.update($,nw,xC,$.hunted||_C.on||hC.near,SC.walking($)||$.time<($.walkers??0)||ew.on||!!iw.flee),$.knocks=ow.loud($),TC.update($,aC,yw,nw,xC,t),TC.i!==($.given??0)&&($.given=TC.i,sw.fear=$.time+12),hC.watched&&(EC.next=Math.max(EC.next,$.time+45),EC.o.visible=!1),EC.update(e,$,vC,aC,nw,xC,t||ew.on),ew.update(e,$,vC,aC,yw,nw,xC,t||EC.o.visible&&!ew.on),ew.log.length!==($.lurks??0)&&($.lurks=ew.log.length,sw.fear=$.time+16)}if(Q.shoe){let e=Q.shoe,t=$.time;e.userData.y??=e.position.y,e.position.y=e.userData.y+.007*Math.sin(t*1.1),e.rotation.x=.1+.035*Math.sin(t*.9+1),e.rotation.z=.05*Math.sin(t*.7)}tw.update(e,$,aC,xC),wC.update(e,$,aC,xC);let P=fb($.pos);P||bC.update(e,$,aC,yw,nw,yC[1]);let F=$.pos.z,I=$.pos.x,ne=F<-7&&F>-51&&(!P||I>4.5);for(let e of Q.near)e.visible=F>-36&&!P;for(let e of Q.wings)e.visible=P||F<(e.name===`Wing`?-28:-36)&&F>(e.name===`Wing`?-62:-51);for(let e of Q.modules)e.visible=(P||F<-38&&F>-47)&&Math.hypot(I-e.position.x,F-e.position.z)<15;yC[2].visible=fC.visible&&Math.hypot(I-fC.position.x,F-fC.position.z)<9;for(let e of Q.far)e.visible=ne;for(let e of Q.works)e.visible=F<-27&&(!P||I>2.5);bC.group.visible=yC[1].visible=F<-21&&F>-51&&(!P||I>6.5),Q.kibble.visible=bC.group.visible,yC[0].visible=F>-24.5&&!P;for(let{U:e}of yC)e.time.value=$.time,e.lp.value.copy(Z.position),e.ld.value.copy(yw),e.li.value=Z.intensity,e.lc.value.copy(Z.color);{let e=cw.U;e.time.value=$.time,e.eye.value.copy(aC.position),e.lp.value.copy(Z.position),e.ld.value.copy(yw),e.li.value=Z.intensity,e.lc.value.copy(Z.color),e.px.value=pC.rt.height*.77}{let t=lw.U;lw.step(e,aC,yw,xC.running?0:sw.out($.time)),t.lp.value.copy(Z.position),t.ld.value.copy(yw),t.li.value=Z.intensity,t.lc.value.copy(Z.color),t.day.value=+!!hC?.near}if(mC){let e=mC.U;hC.near&&(hC.since??=$.rec);let t=hC.near?$.rec-hC.since:$.rec;mC.visible=t<240&&aC.position.distanceToSquared(mC.at)<90,e.age.value=t,e.lp.value.copy(Z.position),e.ld.value.copy(yw),e.li.value=Z.intensity,e.lc.value.copy(Z.color),e.px.value=pC.rt.height*.77}nw&&(aC.getWorldDirection(bw),nw.listener(aC.position,bw))}function Cw(){pC.mist.uniforms.density.value=.04*(1-.8*($.peek??0)),pC.mist.uniforms.dust.value=.22+.95*Math.exp(-$.rec/24)+.8*CC.puff**2+(xC.fell&&xC.t>xC.hits?2.6:0),pC.render($.time,$.exposure,$.glitch)}var ww=new URLSearchParams(location.search).has(`fps`)&&(()=>{let e=document.createElement(`pre`),t=rC.getContext(),n=t.getExtension(`WEBGL_debug_renderer_info`),r=String(t.getParameter(n?n.UNMASKED_RENDERER_WEBGL:t.RENDERER)).replace(/^ANGLE \([^,]*, |\(0x.*$| Direct3D.*$/g,``);e.id=`fps`,document.body.append(e);let i=[];return t=>{i.push(t),i.length<60||(i.sort((e,t)=>e-t),e.textContent=`${Math.round(60/i.reduce((e,t)=>e+t,0))} fps, slowest ${Math.round(i[59]*1e3)} ms
${TS.value}${nC.step?`, lightened ${nC.step} of ${gS.length-1}`:``}${nC.cap?`, steady ${Math.round(1/nC.every/nC.tick)}`:``}, screen ${Math.round(1/nC.tick)} Hz
${pC.rt.width}x${pC.rt.height} shown at ${bS.width}x${bS.height}
${r}`,i=[])}})(),Tw=e=>String(Math.floor(e)).padStart(2,`0`),Ew=matchMedia(`(orientation: portrait)`),eT=0,tT=``;function nT(e){if(requestAnimationFrame(nT),!$.playing){nC.rest((e-eT)/1e3),eT=e;return}if(!nC.due((e-eT)/1e3))return;if(xC.over)return function(){$.playing=!1,$.ended=!0,uw.clear(),tC?.show(!1),SS.hidden=!0,gC.close(!0);for(let e of[`prompt`,`note`])yS(e).hidden=!0;document.pointerLockElement&&document.exitPointerLock();let e=function(e){let t=m9(),n=!t.has(e);t.add(e);try{localStorage.setItem(f9,JSON.stringify([...t]))}catch{}return{...u9.find(t=>t.id===e),n:u9.findIndex(t=>t.id===e)+1,of:u9.length,fresh:n,count:t.size}}(d9(xC,gC));yS(`found`).textContent=e.text,yS(`end`).classList.toggle(`solved`,!!e.long),yS(`which`).textContent=`Ending ${e.n} of ${e.of}: ${e.name}`,yS(`tally`).textContent=(e.fresh?`New ending. `:`You have seen this one before. `)+(e.count===e.of?`You have found all ${e.of}.`:`You have found ${e.count} of ${e.of}.`),yS(`slots`).replaceChildren(...u9.map((t,n)=>{let r=document.createElement(`li`),i=m9().has(t.id);return r.textContent=i?`${n+1}  ${t.name}`:`${n+1}  Not found`,r.className=t.id===e.id?`now`:i?`got`:``,t.id===e.id&&r.setAttribute(`aria-current`,`true`),r})),yS(`length`).textContent=tT.slice(0,8),yS(`end`).hidden=!1,yS(`again`).focus(),setTimeout(()=>nw?.C.suspend(),1500)}();if(tC&&Ew.matches&&![`upright`,`holding`].some(e=>document.documentElement.classList.contains(e))){eT=e,uw.clear(),tC.clear();return}let t=(e-eT)/1e3;Sw(Math.min(.05,t)),eT=e,gC.open&&gC.inhand||Cw(),tC&&tC.state($),!gC.open&&!xC.running&&nC.frame(t),ww&&ww(t);let n=$.rec,r=`${Tw(n/3600)}:${Tw(n/60%60)}:${Tw(n%60)}:${Tw(n%1*30)}`;r!==tT&&(yS(`tc`).textContent=tT=r);let i=Math.min(100,Math.ceil((xC.running&&!xC.dead?Math.max($.batt,.04):$.batt)*50)*2);i!==$.shownBatt&&($.shownBatt=i,yS(`batt`).firstElementChild.style.width=i+`%`,yS(`batt`).classList.toggle(`low`,i<=14))}var rT=!1,iT=!1;yS(`again`).onclick=()=>location.reload(),m9().size&&(yS(`sofar`).textContent=`Endings found: ${m9().size} of ${u9.length}`,yS(`sofar`).hidden=!1);var aT=yS(`credits`),oT=e=>{aT.hidden=!e,xS.hidden=e,e?(aT.scrollTop=0,yS(`cback`).focus({preventScroll:!0})):yS(`copen`).focus()};yS(`copen`).onclick=()=>oT(!0),yS(`cback`).onclick=()=>oT(!1),aT.addEventListener(`keydown`,e=>{e.key===`Escape`&&(e.stopPropagation(),oT(!1))});var sT=new S9(yS(`music`),CS);function cT(){if($.playing){gC.close(!0),$.playing=!1,uw.clear(),tC?.show(!1),xS.hidden=!1;for(let e of xS.querySelectorAll(`.found`))e.hidden=!gC.has||gC.dead;wS.textContent=`Resume`,nw?.C.suspend(),document.pointerLockElement&&document.exitPointerLock(),CS.focus()}}CS.onclick=function(){sT.end(),$.playing=!0,xS.hidden=!0,xS.classList.remove(`title`),SS.hidden=!1,nw.C.resume().then(()=>{$.begun||($.begun=!0,nw.aftermath(d8.hit.value))}),tC?(tC.show(!0),y9()):bS.requestPointerLock?.()?.catch?.(()=>{}),CS.blur()},document.addEventListener(`pointerlockchange`,()=>{let e=document.pointerLockElement===bS;rT&&!e&&!gC.open&&cT(),rT=e}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&cT()}),addEventListener(`blur`,()=>uw.clear()),bS.addEventListener(`pointerdown`,()=>{if(gC?.open)return gC.close();iT=!0,$.playing&&!rT&&!h9&&bS.requestPointerLock?.()?.catch?.(()=>{})}),addEventListener(`pointerup`,()=>{iT=!1}),addEventListener(`mousemove`,e=>{!h9&&$.playing&&!xC.held&&(rT||iT)&&($.yaw-=fw(e.movementX,-200,200)*.0021,$.pitch=fw($.pitch-fw(e.movementY,-200,200)*.0021,-1.35,1.35))}),addEventListener(`keydown`,e=>{if($.playing){if(gC.press(e))return e.preventDefault();if(e.code===`Escape`)return cT();e.code===`KeyE`&&!e.repeat?gC.take():e.code===`KeyP`&&!e.repeat&&gC.show(),/^(Key[WASDFC]|Arrow|Shift|Control)/.test(e.code)&&(uw.add(e.code),e.preventDefault()),/^(Control|KeyC$)/.test(e.code)&&!e.repeat&&uT(),e.code===`KeyF`&&!e.repeat&&lT()}});function lT(){if($.playing&&!xC.running){if($.pale)return gC.tell(h9?`The phone’s light is on. Tap Phone to turn it off`:`The phone’s light is on. Press P, then F, to turn it off`,5);$.batt>0&&($.on=!$.on),nw?.click()}}function uT(){$.playing&&!xC.held&&($.crouch=!$.crouch)}if(h9){tC=new v9({look:(e,t)=>{$.playing&&!xC.held&&($.yaw-=e,$.pitch=fw($.pitch-t,-1.35,1.35))},light:lT,crouch:uT,pause:cT});let e=document.documentElement.classList;document.getElementById(`upright`).onclick=()=>e.add(`upright`),matchMedia(`(orientation: portrait)`).addEventListener(`change`,t=>{t.matches&&!e.contains(`upright`)&&!e.contains(`holding`)&&cT()});let t=!1;document.addEventListener(`fullscreenchange`,()=>{t&&!document.fullscreenElement&&cT(),t=!!document.fullscreenElement})}addEventListener(`beforeunload`,e=>{$.playing&&e.preventDefault()}),addEventListener(`keyup`,e=>uw.delete(e.code)),(async()=>{let e=ix();e.catch(()=>{}),Q=await p8(rC,e=>{wS.textContent=`Loading ${Math.round(e*100)}%`}),fC=Q.modules.find(e=>e.name===`Mod_pit`),wS.textContent=`Preparing`,await new Promise(e=>setTimeout(e,30)),await e,(nw=new ax).loadHowls().catch(()=>{}),vC=new _8(Q.solids,Q.start,Q.zones),tw=new T9(Q,vC),wC=new nS(Q,vC),CC=new i8(Q.root);let t=function(e){let t=[],n=new Float32Array(48);for(let r=-79;r<-7;r+=.8)for(let i=-56;i<16;i+=.8){let a=e.idx(i,r);if(!(e.dist[a]<.35||e.dist[a]>90||e.fall[a]||e.ceil[a]-e.floor[a]<1.75||i>7&&r<-54)){x5.set(i,e.floor[a]+1.5,r);for(let t=0;t<48;t++){let r=t/48*Math.PI*2;n[t]=e.ray(x5,y5.set(-Math.sin(r),0,-Math.cos(r)),26)}for(let e=0;e<48;e++)if(n[e]>=S5&&n[e]>=n[(e+1)%48]&&n[e]>n[(e+48-1)%48]){let a=e/48*Math.PI*2;r-Math.cos(a)*n[e]<-4&&t.push({x:i,z:r,a,len:n[e]})}}}return t}(vC);EC=new E5(t),ew=new r7(Q,t),iC.add(ew.fig),iC.add(EC.o),Q.links=Q.chain.children.slice().sort((e,t)=>t.position.y-e.position.y),Q.eyeMat=Q.eyes.children[0].material,iC.add(Q.root),yC=Q.pools.map(e=>function(e,t){let n=e.max.x-e.min.x,r=e.max.z-e.min.z,i={name:`MineWater`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},time:{value:0},rings:{value:Array.from({length:y8},()=>new tr(0,0,-99,0))},lp:{value:new G},ld:{value:new G(0,0,-1)},li:{value:0},lc:{value:new J}},vertexShader:`
      uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vW;
      void main(){ vUv = textureMatrix*vec4(position,1.); vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`
      uniform vec3 color, lp, ld, lc; uniform float time, li; uniform sampler2D tDiffuse; uniform vec4 rings[${y8}];
      varying vec4 vUv; varying vec3 vW;
      float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
      vec3 nd(vec2 p){ vec2 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.);
        float a=h21(i),b=h21(i+vec2(1,0)),c=h21(i+vec2(0,1)),d=h21(i+1.); float k=a-b-c+d;
        return vec3(a+(b-a)*u.x+(c-a)*u.y+k*u.x*u.y, du*(vec2(b-a,c-a)+k*u.yx)); }
      void main(){
        vec2 p=vW.xz, g=vec2(0.);
        g+=nd(p*2.1+vec2(time*.10,time*.07)).yz*.016;
        g+=nd(p*5.7-vec2(time*.16,-time*.11)).yz*.006;
        for(int i=0;i<${y8};i++){ float t=time-rings[i].z; if(t<0.||t>5.) continue;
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
      }`},a=new v8(new bf(n,r),{shader:i,color:857106,textureWidth:t,textureHeight:Math.round(t*9/16),clipBias:.002,multisample:0});a.material.transparent=!0,a.rotation.x=-Math.PI/2,a.position.set((e.min.x+e.max.x)/2,e.max.y,(e.min.z+e.max.z)/2);let o=a.material.uniforms,s=0,c=a.onBeforeRender,l=new G;return a.onBeforeRender=(...t)=>{e.distanceToPoint(l.setFromMatrixPosition(t[2].matrixWorld))<b8&&c.apply(a,t)},a.ring=(e,t,n,r)=>{o.rings.value[s].set(e,t,r,n),s=(s+1)%y8},a.contains=(t,n)=>t>e.min.x&&t<e.max.x&&n>e.min.z&&n<e.max.z,a.level=e.max.y,a.box=e,a.U=o,a}(e,ES[TS.value].refl)),iC.add(...yC),TC=new lS(Q.gifts,vC,yC),iC.add(...Q.gifts),bC=new cx(Q),iC.add(bC.group),xC=new _x(Q),iC.add(Q.stalker),hC=new l9(Q),iC.add(hC.rope,hC.eyes,hC.theo.fig),hC.load(nw,`./`).catch(()=>{}),SC=new Ex(Q),_C=new C4(Q),iC.add(SC.fig,_C.fig),gC=new db(Q,vC,{code:Q.code,base:`./`,onClose:()=>{$.playing&&!h9&&bS.requestPointerLock?.()?.catch?.(()=>{})}}),iC.add(gC.model,gC.light);let n=new xf(.006,6,6).scale(.6,3,.6),r=new ip({color:0x9fb0b4,roughness:.1});rw=Q.drips.map(e=>{let t=vC.sample(vC.floor,e.x,e.z),i=vw(e.x,e.z),a=!!i&&t<i.level,o=new uc(n,r);return iC.add(o),{p:e,m:o,wet:a,pool:i,ground:a?i.level:t,fall:-1,every:1.8+Math.random()*5,wait:Math.random()*3}}),$.pos.set(Q.start.x,vC.sample(vC.floor,Q.start.x,Q.start.z),Q.start.z),mC=w8($.pos,d8.hit.value),mC.at=$.pos.clone(),iC.add(mC),function(e){let t=[];e.traverse(e=>{e.isMesh&&!e.isSkinnedMesh&&!e.morphTargetInfluences?.length&&!Array.isArray(e.material)&&e.geometry.index?.count/3>a7&&t.push(e)});for(let e of t){let t=e.geometry,n=t.attributes.position,r=t.index,i=new Map,a=new G;for(let e=0;e<r.count;e+=3){let t=r.getX(e),a=r.getX(e+1),o=r.getX(e+2),s=e=>Math.floor((e.call(n,t)+e.call(n,a)+e.call(n,o))/3/i7),c=`${s(n.getX)},${s(n.getZ)}`,l=i.get(c);l||i.set(c,l=[]),l.push(t,a,o)}if(!(i.size<2)){for(let r of i.values()){let i=new mo;for(let e in t.attributes)i.setAttribute(e,t.attributes[e]);i.setIndex(n.count>65535?new Ta(r,1):new wa(r,1));let o=new ia;for(let e of r)o.expandByPoint(a.fromBufferAttribute(n,e));i.boundingBox=o,i.boundingSphere=o.getBoundingSphere(new ro);let s=new uc(i,e.material);s.castShadow=e.castShadow,s.receiveShadow=e.receiveShadow,s.renderOrder=e.renderOrder,s.name=e.name+`_part`,e.add(s)}e.layers.disableAll()}}return t.length}(iC),mw(),xC.show(!0),SC.show(_C.fig.visible=ew.fig.visible=!0),hC.rope.visible=hC.eyes.visible=hC.theo.fig.visible=!0,await rC.compileAsync(iC,aC);for(let e of[`map`,`roughnessMap`,`normalMap`])rC.initTexture(Q.wall.material[e]);rC.initTexture(lC[1]);for(let e of Q.tags)rC.initTexture(e.userData.map);Sw(.016),function(e,t){let n=[];e.traverse(e=>{/^(WalkDeck_|Hole_)/.test(e.name)||(n.push([e,e.visible,e.frustumCulled]),e.visible=!0,e.frustumCulled=!1)}),t();for(let[e,t,r]of n)e.visible=t,e.frustumCulled=r}(iC,Cw),xC.show(!1),SC.show(_C.fig.visible=ew.fig.visible=!1),hC.rope.visible=hC.eyes.visible=!1,$.rec=0,Cw(),Cw(),yS(`date`).textContent=new Date().toLocaleDateString(`en-US`,{month:`short`,day:`2-digit`,year:`numeric`}).toUpperCase(),$.eye=.4,sw.low=!0,sw.ready=!0,$.yaw=$.lyaw=.1,$.pitch=$.lpitch=.16,$.time=0,$.nextDip=9,wS.textContent=`Record`,CS.disabled=!1,requestAnimationFrame(nT)})().catch(e=>{console.error(e),wS.textContent=`Could not load the mine`});