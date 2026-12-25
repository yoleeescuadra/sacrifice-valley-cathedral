var Tp=Object.defineProperty;var l=(i,t)=>Tp(i,"name",{value:t,configurable:!0});/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Lf=0,Pl=1,Uf=2;var Dl=1,Fa=2,hi=3,wi=0,an=1,Ve=2,Ii=0,us=1,Ll=2,Ul=3,Nl=4,Nf=5,Zi=100,Ff=101,Of=102,Bf=103,zf=104,kf=200,Vf=201,Gf=202,Hf=203,Go=204,Ho=205,Wf=206,Xf=207,qf=208,Yf=209,Zf=210,Jf=211,$f=212,Kf=213,jf=214,Oa=0,Ba=1,za=2,fs=3,ka=4,Va=5,Ga=6,Ha=7,Wa=0,Qf=1,td=2,Pi=0,ed=1,nd=2,id=3,sd=4,rd=5,od=6,Xa=7;var Fl=300,Ss=301,Ts=302,qa=303,Ya=304,oo=306,Wn=1e3,Yi=1001,Wo=1002,Tn=1003,ad=1004;var ao=1005;var Un=1006,Za=1007;var ui=1008;var ci=1009,Ol=1010,Bl=1011,pr=1012,Ja=1013,fi=1014,di=1015,ji=1016,$a=1017,Ka=1018,mr=1020,zl=35902,kl=35899,Vl=1021,Gl=1022,Zn=1023,Ks=1026,gr=1027,Hl=1028,ja=1029,Wl=1030,Qa=1031;var tc=1033,co=33776,lo=33777,ho=33778,uo=33779,ec=35840,nc=35841,ic=35842,sc=35843,rc=36196,oc=37492,ac=37496,cc=37808,lc=37809,hc=37810,uc=37811,fc=37812,dc=37813,pc=37814,mc=37815,gc=37816,xc=37817,_c=37818,yc=37819,vc=37820,Mc=37821,bc=36492,Sc=36494,Tc=36495,wc=36283,Ec=36284,Ac=36285,Cc=36286;var Ur=2300,Xo=2301,Vo=2302,yl=2400,vl=2401,Ml=2402;var cd=3200,ld=3201;var Rc=0,hd=1,Di="",Je="srgb",ds="srgb-linear",Nr="linear",Le="srgb";var ls=7680;var bl=519,ud=512,fd=513,dd=514,Xl=515,pd=516,md=517,gd=518,xd=519,Sl=35044;var ql="300 es",ni=2e3,Fr=2001;var th=class th{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}};l(th,"EventDispatcher");var Ei=th,mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],of=1234567,Rr=Math.PI/180,js=180/Math.PI;function ws(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}l(ws,"generateUUID");function we(i,t,e){return Math.max(t,Math.min(e,i))}l(we,"clamp");function Yl(i,t){return(i%t+t)%t}l(Yl,"euclideanModulo");function wp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}l(wp,"mapLinear");function Ep(i,t,e){return i!==t?(e-i)/(t-i):0}l(Ep,"inverseLerp");function Ir(i,t,e){return(1-e)*i+e*t}l(Ir,"lerp");function Ap(i,t,e,n){return Ir(i,t,1-Math.exp(-e*n))}l(Ap,"damp");function Cp(i,t=1){return t-Math.abs(Yl(i,t*2)-t)}l(Cp,"pingpong");function Rp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}l(Rp,"smoothstep");function Ip(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}l(Ip,"smootherstep");function Pp(i,t){return i+Math.floor(Math.random()*(t-i+1))}l(Pp,"randInt");function Dp(i,t){return i+Math.random()*(t-i)}l(Dp,"randFloat");function Lp(i){return i*(.5-Math.random())}l(Lp,"randFloatSpread");function Up(i){i!==void 0&&(of=i);let t=of+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}l(Up,"seededRandom");function Np(i){return i*Rr}l(Np,"degToRad");function Fp(i){return i*js}l(Fp,"radToDeg");function Op(i){return(i&i-1)===0&&i!==0}l(Op,"isPowerOfTwo");function Bp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}l(Bp,"ceilPowerOfTwo");function zp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}l(zp,"floorPowerOfTwo");function kp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),h=o(e/2),c=r((t+n)/2),u=o((t+n)/2),f=r((t-n)/2),p=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*u,h*f,h*p,a*c);break;case"YZY":i.set(h*p,a*u,h*f,a*c);break;case"ZXZ":i.set(h*f,h*p,a*u,a*c);break;case"XZX":i.set(a*u,h*m,h*d,a*c);break;case"YXY":i.set(h*d,a*u,h*m,a*c);break;case"ZYZ":i.set(h*m,h*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}l(kp,"setQuaternionFromProperEuler");function Ys(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}l(Ys,"denormalize");function Mn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}l(Mn,"normalize");var Ic={DEG2RAD:Rr,RAD2DEG:js,generateUUID:ws,clamp:we,euclideanModulo:Yl,mapLinear:wp,inverseLerp:Ep,lerp:Ir,damp:Ap,pingpong:Cp,smoothstep:Rp,smootherstep:Ip,randInt:Pp,randFloat:Dp,randFloatSpread:Lp,seededRandom:Up,degToRad:Np,radToDeg:Fp,isPowerOfTwo:Op,ceilPowerOfTwo:Bp,floorPowerOfTwo:zp,setQuaternionFromProperEuler:kp,normalize:Mn,denormalize:Ys},pa=class pa{constructor(t=0,e=0){pa.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};l(pa,"Vector2");var Qt=pa,eh=class eh{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let h=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],p=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(a===0){t[e+0]=h,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=p,t[e+1]=d,t[e+2]=m,t[e+3]=v;return}if(f!==v||h!==p||c!==d||u!==m){let x=1-a,g=h*p+c*d+u*m+f*v,C=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){let D=Math.sqrt(_),y=Math.atan2(D,g*C);x=Math.sin(x*y)/D,a=Math.sin(a*y)/D}let T=a*C;if(h=h*x+p*T,c=c*x+d*T,u=u*x+m*T,f=f*x+v*T,x===1-a){let D=1/Math.sqrt(h*h+c*c+u*u+f*f);h*=D,c*=D,u*=D,f*=D}}t[e]=h,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],h=n[s+1],c=n[s+2],u=n[s+3],f=r[o],p=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+u*f+h*d-c*p,t[e+1]=h*m+u*p+c*f-a*d,t[e+2]=c*m+u*d+a*p-h*f,t[e+3]=u*m-a*f-h*p-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,h=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),p=h(n/2),d=h(s/2),m=h(r/2);switch(o){case"XYZ":this._x=p*u*f+c*d*m,this._y=c*d*f-p*u*m,this._z=c*u*m+p*d*f,this._w=c*u*f-p*d*m;break;case"YXZ":this._x=p*u*f+c*d*m,this._y=c*d*f-p*u*m,this._z=c*u*m-p*d*f,this._w=c*u*f+p*d*m;break;case"ZXY":this._x=p*u*f-c*d*m,this._y=c*d*f+p*u*m,this._z=c*u*m+p*d*f,this._w=c*u*f-p*d*m;break;case"ZYX":this._x=p*u*f-c*d*m,this._y=c*d*f+p*u*m,this._z=c*u*m-p*d*f,this._w=c*u*f+p*d*m;break;case"YZX":this._x=p*u*f+c*d*m,this._y=c*d*f+p*u*m,this._z=c*u*m-p*d*f,this._w=c*u*f-p*d*m;break;case"XZY":this._x=p*u*f-c*d*m,this._y=c*d*f-p*u*m,this._z=c*u*m+p*d*f,this._w=c*u*f+p*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],h=e[9],c=e[2],u=e[6],f=e[10],p=n+a+f;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(u-h)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-h)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(h+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(h+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,h=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*h,this._y=s*u+o*h+r*a-n*c,this._z=r*u+o*c+n*h-s*a,this._w=o*u-n*a-s*h-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let h=1-a*a;if(h<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(h),u=Math.atan2(c,a),f=Math.sin((1-e)*u)/c,p=Math.sin(e*u)/c;return this._w=o*f+this._w*p,this._x=n*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};l(eh,"Quaternion");var Ai=eh,ma=class ma{constructor(t=0,e=0,n=0){ma.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(af.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(af.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,h=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+h*c+o*f-a*u,this.y=n+h*u+a*c-r*f,this.z=s+h*f+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,h=e.z;return this.x=s*h-r*a,this.y=r*o-n*h,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yc.copy(this).projectOnVector(t),this.sub(Yc)}reflect(t){return this.sub(Yc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};l(ma,"Vector3");var ct=ma,Yc=new ct,af=new Ai,ga=class ga{constructor(t,e,n,s,r,o,a,h,c){ga.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,h,c)}set(t,e,n,s,r,o,a,h,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=h,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],h=n[6],c=n[1],u=n[4],f=n[7],p=n[2],d=n[5],m=n[8],v=s[0],x=s[3],g=s[6],C=s[1],_=s[4],T=s[7],D=s[2],y=s[5],M=s[8];return r[0]=o*v+a*C+h*D,r[3]=o*x+a*_+h*y,r[6]=o*g+a*T+h*M,r[1]=c*v+u*C+f*D,r[4]=c*x+u*_+f*y,r[7]=c*g+u*T+f*M,r[2]=p*v+d*C+m*D,r[5]=p*x+d*_+m*y,r[8]=p*g+d*T+m*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*h+s*r*c-s*o*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],c=t[7],u=t[8],f=u*o-a*c,p=a*h-u*r,d=c*r-o*h,m=e*f+n*p+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=f*v,t[1]=(s*c-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=p*v,t[4]=(u*e-s*h)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*h-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let h=Math.cos(r),c=Math.sin(r);return this.set(n*h,n*c,-n*(h*o+c*a)+o+t,-s*c,s*h,-s*(-c*o+h*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Zc.makeScale(t,e)),this}rotate(t){return this.premultiply(Zc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Zc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};l(ga,"Matrix3");var be=ga,Zc=new be;function Zl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}l(Zl,"arrayNeedsUint32");function Or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}l(Or,"createElementNS");function _d(){let i=Or("canvas");return i.style.display="block",i}l(_d,"createCanvasElement");var cf={};function Qs(i){i in cf||(cf[i]=!0,console.warn(i))}l(Qs,"warnOnce");function yd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}l(r,"probe"),setTimeout(r,e)})}l(yd,"probeAsync");var lf=new be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hf=new be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vp(){let i={enabled:!0,workingColorSpace:ds,spaces:{},convert:l(function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Le&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Le&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b))),s},"convert"),workingToColorSpace:l(function(s,r){return this.convert(s,this.workingColorSpace,r)},"workingToColorSpace"),colorSpaceToWorking:l(function(s,r){return this.convert(s,r,this.workingColorSpace)},"colorSpaceToWorking"),getPrimaries:l(function(s){return this.spaces[s].primaries},"getPrimaries"),getTransfer:l(function(s){return s===Di?Nr:this.spaces[s].transfer},"getTransfer"),getToneMappingMode:l(function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},"getToneMappingMode"),getLuminanceCoefficients:l(function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},"getLuminanceCoefficients"),define:l(function(s){Object.assign(this.spaces,s)},"define"),_getMatrix:l(function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},"_getMatrix"),_getDrawingBufferColorSpace:l(function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},"_getDrawingBufferColorSpace"),_getUnpackColorSpace:l(function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},"_getUnpackColorSpace"),fromWorkingColorSpace:l(function(s,r){return Qs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},"fromWorkingColorSpace"),toWorkingColorSpace:l(function(s,r){return Qs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)},"toWorkingColorSpace")},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ds]:{primaries:t,whitePoint:n,transfer:Nr,toXYZ:lf,fromXYZ:hf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:Le,toXYZ:lf,fromXYZ:hf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),i}l(Vp,"createColorManagement");var Re=Vp();function Ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}l(Ti,"SRGBToLinear");function $s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}l($s,"LinearToSRGB");var Ns,nh=class nh{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ns===void 0&&(Ns=Or("canvas")),Ns.width=t.width,Ns.height=t.height;let s=Ns.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ns}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Or("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ti(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ti(e[n]/255)*255):e[n]=Ti(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}};l(nh,"ImageUtils");var qo=nh,Gp=0,ih=class ih{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=ws(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Jc(s[o].image)):r.push(Jc(s[o]))}else r=Jc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};l(ih,"Source");var tr=ih;function Jc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}l(Jc,"serializeImage");var Hp=0,$c=new ct,Zs=class Zs extends Ei{constructor(t=Zs.DEFAULT_IMAGE,e=Zs.DEFAULT_MAPPING,n=Yi,s=Yi,r=Un,o=ui,a=Zn,h=ci,c=Zs.DEFAULT_ANISOTROPY,u=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=ws(),this.name="",this.source=new tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize($c).x}get height(){return this.source.getSize($c).y}get depth(){return this.source.getSize($c).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wn:t.x=t.x-Math.floor(t.x);break;case Yi:t.x=t.x<0?0:1;break;case Wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wn:t.y=t.y-Math.floor(t.y);break;case Yi:t.y=t.y<0?0:1;break;case Wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};l(Zs,"Texture");var fn=Zs;fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Fl;fn.DEFAULT_ANISOTROPY=1;var xa=class xa{constructor(t=0,e=0,n=0,s=1){xa.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,c=h[0],u=h[4],f=h[8],p=h[1],d=h[5],m=h[9],v=h[2],x=h[6],g=h[10];if(Math.abs(u-p)<.01&&Math.abs(f-v)<.01&&Math.abs(m-x)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+v)<.1&&Math.abs(m+x)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,T=(d+1)/2,D=(g+1)/2,y=(u+p)/4,M=(f+v)/4,I=(m+x)/4;return _>T&&_>D?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=y/n,r=M/n):T>D?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=y/s,r=I/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=M/r,s=I/r),this.set(n,s,r,e),this}let C=Math.sqrt((x-m)*(x-m)+(f-v)*(f-v)+(p-u)*(p-u));return Math.abs(C)<.001&&(C=1),this.x=(x-m)/C,this.y=(f-v)/C,this.z=(p-u)/C,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};l(xa,"Vector4");var De=xa,sh=class sh extends Ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new fn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new tr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}};l(sh,"RenderTarget");var Yo=sh,rh=class rh extends Yo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}};l(rh,"WebGLRenderTarget");var Xn=rh,oh=class oh extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};l(oh,"DataArrayTexture");var Br=oh;var ah=class ah extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};l(ah,"Data3DTexture");var Zo=ah;var ch=class ch{constructor(t=new ct(1/0,1/0,1/0),e=new ct(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vo.copy(n.boundingBox)),vo.applyMatrix4(t.matrixWorld),this.union(vo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Sr),Mo.subVectors(this.max,Sr),Fs.subVectors(t.a,Sr),Os.subVectors(t.b,Sr),Bs.subVectors(t.c,Sr),Bi.subVectors(Os,Fs),zi.subVectors(Bs,Os),rs.subVectors(Fs,Bs);let e=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-rs.z,rs.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,rs.z,0,-rs.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-rs.y,rs.x,0];return!Kc(e,Fs,Os,Bs,Mo)||(e=[1,0,0,0,1,0,0,0,1],!Kc(e,Fs,Os,Bs,Mo))?!1:(bo.crossVectors(Bi,zi),e=[bo.x,bo.y,bo.z],Kc(e,Fs,Os,Bs,Mo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}};l(ch,"Box3");var Nn=ch,yi=[new ct,new ct,new ct,new ct,new ct,new ct,new ct,new ct],Qn=new ct,vo=new Nn,Fs=new ct,Os=new ct,Bs=new ct,Bi=new ct,zi=new ct,rs=new ct,Sr=new ct,Mo=new ct,bo=new ct,os=new ct;function Kc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){os.fromArray(i,r);let a=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),h=t.dot(os),c=e.dot(os),u=n.dot(os);if(Math.max(-Math.max(h,c,u),Math.min(h,c,u))>a)return!1}return!0}l(Kc,"satForAxes");var Wp=new Nn,Tr=new ct,jc=new ct,lh=class lh{constructor(t=new ct,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);let e=Tr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Tr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add(jc)),this.expandByPoint(Tr.copy(t.center).sub(jc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}};l(lh,"Sphere");var er=lh,vi=new ct,Qc=new ct,So=new ct,ki=new ct,tl=new ct,To=new ct,el=new ct,hh=class hh{constructor(t=new ct,e=new ct(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vi.copy(this.origin).addScaledVector(this.direction,e),vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Qc.copy(t).add(e).multiplyScalar(.5),So.copy(e).sub(t).normalize(),ki.copy(this.origin).sub(Qc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(So),a=ki.dot(this.direction),h=-ki.dot(So),c=ki.lengthSq(),u=Math.abs(1-o*o),f,p,d,m;if(u>0)if(f=o*h-a,p=o*a-h,m=r*u,f>=0)if(p>=-m)if(p<=m){let v=1/u;f*=v,p*=v,d=f*(f+o*p+2*a)+p*(o*f+p+2*h)+c}else p=r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*h)+c;else p=-r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*h)+c;else p<=-m?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-h),r),d=-f*f+p*(p+2*h)+c):p<=m?(f=0,p=Math.min(Math.max(-r,-h),r),d=p*(p+2*h)+c):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-h),r),d=-f*f+p*(p+2*h)+c);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Qc).addScaledVector(So,p),d}intersectSphere(t,e){vi.subVectors(t.center,this.origin);let n=vi.dot(this.direction),s=vi.dot(vi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,h,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),u>=0?(r=(t.min.y-p.y)*u,o=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,o=(t.min.y-p.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,h=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,h=(t.min.z-p.z)*f),n>h||a>s)||((a>n||n!==n)&&(n=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,vi)!==null}intersectTriangle(t,e,n,s,r){tl.subVectors(e,t),To.subVectors(n,t),el.crossVectors(tl,To);let o=this.direction.dot(el),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ki.subVectors(this.origin,t);let h=a*this.direction.dot(To.crossVectors(ki,To));if(h<0)return null;let c=a*this.direction.dot(tl.cross(ki));if(c<0||h+c>o)return null;let u=-a*ki.dot(el);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}};l(hh,"Ray");var ps=hh,Lr=class Lr{constructor(t,e,n,s,r,o,a,h,c,u,f,p,d,m,v,x){Lr.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,h,c,u,f,p,d,m,v,x)}set(t,e,n,s,r,o,a,h,c,u,f,p,d,m,v,x){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=h,g[2]=c,g[6]=u,g[10]=f,g[14]=p,g[3]=d,g[7]=m,g[11]=v,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Lr().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/zs.setFromMatrixColumn(t,0).length(),r=1/zs.setFromMatrixColumn(t,1).length(),o=1/zs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=o*u,d=o*f,m=a*u,v=a*f;e[0]=h*u,e[4]=-h*f,e[8]=c,e[1]=d+m*c,e[5]=p-v*c,e[9]=-a*h,e[2]=v-p*c,e[6]=m+d*c,e[10]=o*h}else if(t.order==="YXZ"){let p=h*u,d=h*f,m=c*u,v=c*f;e[0]=p+v*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=d*a-m,e[6]=v+p*a,e[10]=o*h}else if(t.order==="ZXY"){let p=h*u,d=h*f,m=c*u,v=c*f;e[0]=p-v*a,e[4]=-o*f,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*u,e[9]=v-p*a,e[2]=-o*c,e[6]=a,e[10]=o*h}else if(t.order==="ZYX"){let p=o*u,d=o*f,m=a*u,v=a*f;e[0]=h*u,e[4]=m*c-d,e[8]=p*c+v,e[1]=h*f,e[5]=v*c+p,e[9]=d*c-m,e[2]=-c,e[6]=a*h,e[10]=o*h}else if(t.order==="YZX"){let p=o*h,d=o*c,m=a*h,v=a*c;e[0]=h*u,e[4]=v-p*f,e[8]=m*f+d,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*f+m,e[10]=p-v*f}else if(t.order==="XZY"){let p=o*h,d=o*c,m=a*h,v=a*c;e[0]=h*u,e[4]=-f,e[8]=c*u,e[1]=p*f+v,e[5]=o*u,e[9]=d*f-m,e[2]=m*f-d,e[6]=a*u,e[10]=v*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xp,t,qp)}lookAt(t,e,n){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Vi.crossVectors(n,Dn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Vi.crossVectors(n,Dn)),Vi.normalize(),wo.crossVectors(Dn,Vi),s[0]=Vi.x,s[4]=wo.x,s[8]=Dn.x,s[1]=Vi.y,s[5]=wo.y,s[9]=Dn.y,s[2]=Vi.z,s[6]=wo.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],h=n[8],c=n[12],u=n[1],f=n[5],p=n[9],d=n[13],m=n[2],v=n[6],x=n[10],g=n[14],C=n[3],_=n[7],T=n[11],D=n[15],y=s[0],M=s[4],I=s[8],w=s[12],b=s[1],P=s[5],O=s[9],V=s[13],Y=s[2],X=s[6],tt=s[10],Z=s[14],J=s[3],ut=s[7],vt=s[11],gt=s[15];return r[0]=o*y+a*b+h*Y+c*J,r[4]=o*M+a*P+h*X+c*ut,r[8]=o*I+a*O+h*tt+c*vt,r[12]=o*w+a*V+h*Z+c*gt,r[1]=u*y+f*b+p*Y+d*J,r[5]=u*M+f*P+p*X+d*ut,r[9]=u*I+f*O+p*tt+d*vt,r[13]=u*w+f*V+p*Z+d*gt,r[2]=m*y+v*b+x*Y+g*J,r[6]=m*M+v*P+x*X+g*ut,r[10]=m*I+v*O+x*tt+g*vt,r[14]=m*w+v*V+x*Z+g*gt,r[3]=C*y+_*b+T*Y+D*J,r[7]=C*M+_*P+T*X+D*ut,r[11]=C*I+_*O+T*tt+D*vt,r[15]=C*w+_*V+T*Z+D*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],h=t[9],c=t[13],u=t[2],f=t[6],p=t[10],d=t[14],m=t[3],v=t[7],x=t[11],g=t[15];return m*(+r*h*f-s*c*f-r*a*p+n*c*p+s*a*d-n*h*d)+v*(+e*h*d-e*c*p+r*o*p-s*o*d+s*c*u-r*h*u)+x*(+e*c*f-e*a*d-r*o*f+n*o*d+r*a*u-n*c*u)+g*(-s*a*u-e*h*f+e*a*p+s*o*f-n*o*p+n*h*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],c=t[7],u=t[8],f=t[9],p=t[10],d=t[11],m=t[12],v=t[13],x=t[14],g=t[15],C=f*x*c-v*p*c+v*h*d-a*x*d-f*h*g+a*p*g,_=m*p*c-u*x*c-m*h*d+o*x*d+u*h*g-o*p*g,T=u*v*c-m*f*c+m*a*d-o*v*d-u*a*g+o*f*g,D=m*f*h-u*v*h-m*a*p+o*v*p+u*a*x-o*f*x,y=e*C+n*_+s*T+r*D;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/y;return t[0]=C*M,t[1]=(v*p*r-f*x*r-v*s*d+n*x*d+f*s*g-n*p*g)*M,t[2]=(a*x*r-v*h*r+v*s*c-n*x*c-a*s*g+n*h*g)*M,t[3]=(f*h*r-a*p*r-f*s*c+n*p*c+a*s*d-n*h*d)*M,t[4]=_*M,t[5]=(u*x*r-m*p*r+m*s*d-e*x*d-u*s*g+e*p*g)*M,t[6]=(m*h*r-o*x*r-m*s*c+e*x*c+o*s*g-e*h*g)*M,t[7]=(o*p*r-u*h*r+u*s*c-e*p*c-o*s*d+e*h*d)*M,t[8]=T*M,t[9]=(m*f*r-u*v*r-m*n*d+e*v*d+u*n*g-e*f*g)*M,t[10]=(o*v*r-m*a*r+m*n*c-e*v*c-o*n*g+e*a*g)*M,t[11]=(u*a*r-o*f*r-u*n*c+e*f*c+o*n*d-e*a*d)*M,t[12]=D*M,t[13]=(u*v*s-m*f*s+m*n*p-e*v*p-u*n*x+e*f*x)*M,t[14]=(m*a*s-o*v*s-m*n*h+e*v*h+o*n*x-e*a*x)*M,t[15]=(o*f*s-u*a*s+u*n*h-e*f*h-o*n*p+e*a*p)*M,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,h=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*h,c*h+s*a,0,c*a+s*h,u*a+n,u*h-s*o,0,c*h-s*a,u*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,h=e._w,c=r+r,u=o+o,f=a+a,p=r*c,d=r*u,m=r*f,v=o*u,x=o*f,g=a*f,C=h*c,_=h*u,T=h*f,D=n.x,y=n.y,M=n.z;return s[0]=(1-(v+g))*D,s[1]=(d+T)*D,s[2]=(m-_)*D,s[3]=0,s[4]=(d-T)*y,s[5]=(1-(p+g))*y,s[6]=(x+C)*y,s[7]=0,s[8]=(m+_)*M,s[9]=(x-C)*M,s[10]=(1-(p+v))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=zs.set(s[0],s[1],s[2]).length(),o=zs.set(s[4],s[5],s[6]).length(),a=zs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ti.copy(this);let c=1/r,u=1/o,f=1/a;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=u,ti.elements[5]*=u,ti.elements[6]*=u,ti.elements[8]*=f,ti.elements[9]*=f,ti.elements[10]*=f,e.setFromRotationMatrix(ti),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ni,h=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-s),p=(e+t)/(e-t),d=(n+s)/(n-s),m,v;if(h)m=r/(o-r),v=o*r/(o-r);else if(a===ni)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Fr)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ni,h=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),p=-(e+t)/(e-t),d=-(n+s)/(n-s),m,v;if(h)m=1/(o-r),v=o/(o-r);else if(a===ni)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===Fr)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};l(Lr,"Matrix4");var Ie=Lr,zs=new ct,ti=new Ie,Xp=new ct(0,0,0),qp=new ct(1,1,1),Vi=new ct,wo=new ct,Dn=new ct,uf=new Ie,ff=new Ai,_a=class _a{constructor(t=0,e=0,n=0,s=_a.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],h=s[1],c=s[5],u=s[9],f=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-we(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-we(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(we(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ff.setFromEuler(this),this.setFromQuaternion(ff,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};l(_a,"Euler");var bn=_a;bn.DEFAULT_ORDER="XYZ";var uh=class uh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}};l(uh,"Layers");var nr=uh,Yp=0,df=new ct,ks=new Ai,Mi=new Ie,Eo=new ct,wr=new ct,Zp=new ct,Jp=new Ai,pf=new ct(1,0,0),mf=new ct(0,1,0),gf=new ct(0,0,1),xf={type:"added"},$p={type:"removed"},Vs={type:"childadded",child:null},nl={type:"childremoved",child:null},Js=class Js extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Js.DEFAULT_UP.clone();let t=new ct,e=new bn,n=new Ai,s=new ct(1,1,1);function r(){n.setFromEuler(e,!1)}l(r,"onRotationChange");function o(){e.setFromQuaternion(n,void 0,!1)}l(o,"onQuaternionChange"),e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new be}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=Js.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Js.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.multiply(ks),this}rotateOnWorldAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.premultiply(ks),this}rotateX(t){return this.rotateOnAxis(pf,t)}rotateY(t){return this.rotateOnAxis(mf,t)}rotateZ(t){return this.rotateOnAxis(gf,t)}translateOnAxis(t,e){return df.copy(t).applyQuaternion(this.quaternion),this.position.add(df.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pf,t)}translateY(t){return this.translateOnAxis(mf,t)}translateZ(t){return this.translateOnAxis(gf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Eo.copy(t):Eo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(wr,Eo,this.up):Mi.lookAt(Eo,wr,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(Mi),this.quaternion.premultiply(ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xf),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($p),nl.child=t,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xf),Vs.child=t,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,t,Zp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,Jp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(t)),h.uuid}if(l(r,"serialize"),this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let c=0,u=h.length;c<u;c++){let f=h[c];r(t.shapes,f)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,c=this.material.length;h<c;h++)a.push(r(t.materials,this.material[h]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];s.animations.push(r(t.animations,h))}}if(e){let a=o(t.geometries),h=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),p=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let h=[];for(let c in a){let u=a[c];delete u.metadata,h.push(u)}return h}l(o,"extractFromCache")}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};l(Js,"Object3D");var xn=Js;xn.DEFAULT_UP=new ct(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new ct,bi=new ct,il=new ct,Si=new ct,Gs=new ct,Hs=new ct,_f=new ct,sl=new ct,rl=new ct,ol=new ct,al=new De,cl=new De,ll=new De,Wi=class Wi{constructor(t=new ct,e=new ct,n=new ct){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ei.subVectors(s,e),bi.subVectors(n,e),il.subVectors(t,e);let o=ei.dot(ei),a=ei.dot(bi),h=ei.dot(il),c=bi.dot(bi),u=bi.dot(il),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,d=(c*h-a*u)*p,m=(o*u-a*h)*p;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(t,e,n,s,r,o,a,h){return this.getBarycoord(t,e,n,s,Si)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Si.x),h.addScaledVector(o,Si.y),h.addScaledVector(a,Si.z),h)}static getInterpolatedAttribute(t,e,n,s,r,o){return al.setScalar(0),cl.setScalar(0),ll.setScalar(0),al.fromBufferAttribute(t,e),cl.fromBufferAttribute(t,n),ll.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(al,r.x),o.addScaledVector(cl,r.y),o.addScaledVector(ll,r.z),o}static isFrontFacing(t,e,n,s){return ei.subVectors(n,e),bi.subVectors(t,e),ei.cross(bi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),ei.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Wi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Wi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Wi.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Wi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Wi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Gs.subVectors(s,n),Hs.subVectors(r,n),sl.subVectors(t,n);let h=Gs.dot(sl),c=Hs.dot(sl);if(h<=0&&c<=0)return e.copy(n);rl.subVectors(t,s);let u=Gs.dot(rl),f=Hs.dot(rl);if(u>=0&&f<=u)return e.copy(s);let p=h*f-u*c;if(p<=0&&h>=0&&u<=0)return o=h/(h-u),e.copy(n).addScaledVector(Gs,o);ol.subVectors(t,r);let d=Gs.dot(ol),m=Hs.dot(ol);if(m>=0&&d<=m)return e.copy(r);let v=d*c-h*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Hs,a);let x=u*m-d*f;if(x<=0&&f-u>=0&&d-m>=0)return _f.subVectors(r,s),a=(f-u)/(f-u+(d-m)),e.copy(s).addScaledVector(_f,a);let g=1/(x+v+p);return o=v*g,a=p*g,e.copy(n).addScaledVector(Gs,o).addScaledVector(Hs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}};l(Wi,"Triangle");var qi=Wi,vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},Ao={h:0,s:0,l:0};function hl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}l(hl,"hue2rgb");var fh=class fh{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Re.workingColorSpace){return this.r=t,this.g=e,this.b=n,Re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Re.workingColorSpace){if(t=Yl(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=hl(o,r,t+1/3),this.g=hl(o,r,t),this.b=hl(o,r,t-1/3)}return Re.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}l(n,"handleAlpha");let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=vd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}copyLinearToSRGB(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return Re.workingToColorSpace(gn.copy(this),t),Math.round(we(gn.r*255,0,255))*65536+Math.round(we(gn.g*255,0,255))*256+Math.round(we(gn.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Re.workingColorSpace){Re.workingToColorSpace(gn.copy(this),e);let n=gn.r,s=gn.g,r=gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),h,c,u=(a+o)/2;if(a===o)h=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:h=(s-r)/f+(s<r?6:0);break;case s:h=(r-n)/f+2;break;case r:h=(n-s)/f+4;break}h/=6}return t.h=h,t.s=c,t.l=u,t}getRGB(t,e=Re.workingColorSpace){return Re.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=Je){Re.workingToColorSpace(gn.copy(this),t);let e=gn.r,n=gn.g,s=gn.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(Ao);let n=Ir(Gi.h,Ao.h,e),s=Ir(Gi.s,Ao.s,e),r=Ir(Gi.l,Ao.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};l(fh,"Color");var ue=fh,gn=new ue;ue.NAMES=vd;var Kp=0,dh=class dh extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=us,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Go,this.blendDst=Ho,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ls,this.stencilZFail=ls,this.stencilZPass=ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==us&&(n.blending=this.blending),this.side!==wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Go&&(n.blendSrc=this.blendSrc),this.blendDst!==Ho&&(n.blendDst=this.blendDst),this.blendEquation!==Zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let h=r[a];delete h.metadata,o.push(h)}return o}if(l(s,"extractFromCache"),e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};l(dh,"Material");var ii=dh,ph=class ph extends ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};l(ph,"MeshBasicMaterial");var si=ph;var Ke=new ct,Co=new Qt,jp=0,mh=class mh{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sl,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Co.fromBufferAttribute(this,e),Co.applyMatrix3(t),this.setXY(e,Co.x,Co.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ys(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Mn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ys(e,this.array)),e}setX(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ys(e,this.array)),e}setY(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ys(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ys(e,this.array)),e}setW(t,e){return this.normalized&&(e=Mn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array),s=Mn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Mn(e,this.array),n=Mn(n,this.array),s=Mn(s,this.array),r=Mn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Sl&&(t.usage=this.usage),t}};l(mh,"BufferAttribute");var Qe=mh;var gh=class gh extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};l(gh,"Uint16BufferAttribute");var zr=gh;var xh=class xh extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};l(xh,"Uint32BufferAttribute");var kr=xh;var _h=class _h extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}};l(_h,"Float32BufferAttribute");var oe=_h,Qp=0,Hn=new Ie,ul=new xn,Ws=new ct,Ln=new Nn,Er=new Nn,sn=new ct,ya=class ya extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zl(t)?kr:zr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new be().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,n){return Hn.makeTranslation(t,e,n),this.applyMatrix4(Hn),this}scale(t,e,n){return Hn.makeScale(t,e,n),this.applyMatrix4(Hn),this}lookAt(t){return ul.lookAt(t),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ct(-1/0,-1/0,-1/0),new ct(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new er);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ct,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Er.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Ln.min,Er.min),Ln.expandByPoint(sn),sn.addVectors(Ln.max,Er.max),Ln.expandByPoint(sn)):(Ln.expandByPoint(Er.min),Ln.expandByPoint(Er.max))}Ln.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)sn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(sn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],h=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)sn.fromBufferAttribute(a,c),h&&(Ws.fromBufferAttribute(t,c),sn.add(Ws)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],h=[];for(let I=0;I<n.count;I++)a[I]=new ct,h[I]=new ct;let c=new ct,u=new ct,f=new ct,p=new Qt,d=new Qt,m=new Qt,v=new ct,x=new ct;function g(I,w,b){c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,w),f.fromBufferAttribute(n,b),p.fromBufferAttribute(r,I),d.fromBufferAttribute(r,w),m.fromBufferAttribute(r,b),u.sub(c),f.sub(c),d.sub(p),m.sub(p);let P=1/(d.x*m.y-m.x*d.y);isFinite(P)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(P),x.copy(f).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(P),a[I].add(v),a[w].add(v),a[b].add(v),h[I].add(x),h[w].add(x),h[b].add(x))}l(g,"handleTriangle");let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let I=0,w=C.length;I<w;++I){let b=C[I],P=b.start,O=b.count;for(let V=P,Y=P+O;V<Y;V+=3)g(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let _=new ct,T=new ct,D=new ct,y=new ct;function M(I){D.fromBufferAttribute(s,I),y.copy(D);let w=a[I];_.copy(w),_.sub(D.multiplyScalar(D.dot(w))).normalize(),T.crossVectors(y,w);let P=T.dot(h[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,P)}l(M,"handleVertex");for(let I=0,w=C.length;I<w;++I){let b=C[I],P=b.start,O=b.count;for(let V=P,Y=P+O;V<Y;V+=3)M(t.getX(V+0)),M(t.getX(V+1)),M(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let s=new ct,r=new ct,o=new ct,a=new ct,h=new ct,c=new ct,u=new ct,f=new ct;if(t)for(let p=0,d=t.count;p<d;p+=3){let m=t.getX(p+0),v=t.getX(p+1),x=t.getX(p+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,x),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,m),h.fromBufferAttribute(n,v),c.fromBufferAttribute(n,x),a.add(u),h.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,h.x,h.y,h.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(a,h){let c=a.array,u=a.itemSize,f=a.normalized,p=new c.constructor(h.length*u),d=0,m=0;for(let v=0,x=h.length;v<x;v++){a.isInterleavedBufferAttribute?d=h[v]*a.data.stride+a.offset:d=h[v]*u;for(let g=0;g<u;g++)p[m++]=c[d++]}return new Qe(p,u,f)}if(l(t,"convertBufferAttribute"),this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new ya,n=this.index.array,s=this.attributes;for(let a in s){let h=s[a],c=t(h,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let h=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let p=c[u],d=t(p,n);h.push(d)}e.morphAttributes[a]=h}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(t[c]=h[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let c=n[h];t.data.attributes[h]=c.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],u=[];for(let f=0,p=c.length;f<p;f++){let d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(s[h]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let p=0,d=f.length;p<d;p++)u.push(f[p].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};l(ya,"BufferGeometry");var Ce=ya,yf=new Ie,as=new ps,Ro=new er,vf=new ct,Io=new ct,Po=new ct,Do=new ct,fl=new ct,Lo=new ct,Mf=new ct,Uo=new ct,yh=class yh extends xn{constructor(t=new Ce,e=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Lo.set(0,0,0);for(let h=0,c=r.length;h<c;h++){let u=a[h],f=r[h];u!==0&&(fl.fromBufferAttribute(f,t),o?Lo.addScaledVector(fl,u):Lo.addScaledVector(fl.sub(e),u))}e.add(Lo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(r),as.copy(t.ray).recast(t.near),!(Ro.containsPoint(as.origin)===!1&&(as.intersectSphere(Ro,vf)===null||as.origin.distanceToSquared(vf)>(t.far-t.near)**2))&&(yf.copy(r).invert(),as.copy(t.ray).applyMatrix4(yf),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=p.length;m<v;m++){let x=p[m],g=o[x.materialIndex],C=Math.max(x.start,d.start),_=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let T=C,D=_;T<D;T+=3){let y=a.getX(T),M=a.getX(T+1),I=a.getX(T+2);s=No(this,g,t,n,c,u,f,y,M,I),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let x=m,g=v;x<g;x+=3){let C=a.getX(x),_=a.getX(x+1),T=a.getX(x+2);s=No(this,o,t,n,c,u,f,C,_,T),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let m=0,v=p.length;m<v;m++){let x=p[m],g=o[x.materialIndex],C=Math.max(x.start,d.start),_=Math.min(h.count,Math.min(x.start+x.count,d.start+d.count));for(let T=C,D=_;T<D;T+=3){let y=T,M=T+1,I=T+2;s=No(this,g,t,n,c,u,f,y,M,I),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(h.count,d.start+d.count);for(let x=m,g=v;x<g;x+=3){let C=x,_=x+1,T=x+2;s=No(this,o,t,n,c,u,f,C,_,T),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};l(yh,"Mesh");var Fe=yh;function t0(i,t,e,n,s,r,o,a){let h;if(t.side===an?h=n.intersectTriangle(o,r,s,!0,a):h=n.intersectTriangle(s,r,o,t.side===wi,a),h===null)return null;Uo.copy(a),Uo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Uo);return c<e.near||c>e.far?null:{distance:c,point:Uo.clone(),object:i}}l(t0,"checkIntersection$1");function No(i,t,e,n,s,r,o,a,h,c){i.getVertexPosition(a,Io),i.getVertexPosition(h,Po),i.getVertexPosition(c,Do);let u=t0(i,t,e,n,Io,Po,Do,Mf);if(u){let f=new ct;qi.getBarycoord(Mf,Io,Po,Do,f),s&&(u.uv=qi.getInterpolatedAttribute(s,a,h,c,f,new Qt)),r&&(u.uv1=qi.getInterpolatedAttribute(r,a,h,c,f,new Qt)),o&&(u.normal=qi.getInterpolatedAttribute(o,a,h,c,f,new ct),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:h,c,normal:new ct,materialIndex:0};qi.getNormal(Io,Po,Do,p.normal),u.face=p,u.barycoord=f}return u}l(No,"checkGeometryIntersection");var va=class va extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],c=[],u=[],f=[],p=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(f,2));function m(v,x,g,C,_,T,D,y,M,I,w){let b=T/M,P=D/I,O=T/2,V=D/2,Y=y/2,X=M+1,tt=I+1,Z=0,J=0,ut=new ct;for(let vt=0;vt<tt;vt++){let gt=vt*P-V;for(let Wt=0;Wt<X;Wt++){let Yt=Wt*b-O;ut[v]=Yt*C,ut[x]=gt*_,ut[g]=Y,c.push(ut.x,ut.y,ut.z),ut[v]=0,ut[x]=0,ut[g]=y>0?1:-1,u.push(ut.x,ut.y,ut.z),f.push(Wt/M),f.push(1-vt/I),Z+=1}}for(let vt=0;vt<I;vt++)for(let gt=0;gt<M;gt++){let Wt=p+gt+X*vt,Yt=p+gt+X*(vt+1),Kt=p+(gt+1)+X*(vt+1),jt=p+(gt+1)+X*vt;h.push(Wt,Yt,jt),h.push(Yt,Kt,jt),J+=6}a.addGroup(d,J,w),d+=J,p+=Z}l(m,"buildPlane")}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new va(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};l(va,"BoxGeometry");var ri=va;function Es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}l(Es,"cloneUniforms");function _n(i){let t={};for(let e=0;e<i.length;e++){let n=Es(i[e]);for(let s in n)t[s]=n[s]}return t}l(_n,"mergeUniforms");function e0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}l(e0,"cloneUniformsGroups");function Jl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Re.workingColorSpace}l(Jl,"getUnlitUniformColorSpace");var Md={clone:Es,merge:_n},n0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vh=class vh extends ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n0,this.fragmentShader=i0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=e0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}};l(vh,"ShaderMaterial");var wn=vh,Mh=class Mh extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};l(Mh,"Camera");var Vr=Mh,Hi=new ct,bf=new Qt,Sf=new Qt,bh=class bh extends Vr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Rr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return js*2*Math.atan(Math.tan(Rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z)}getViewSize(t,e){return this.getViewBounds(t,bf,Sf),e.subVectors(Sf,bf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Rr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/h,e-=o.offsetY*n/c,s*=o.width/h,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};l(bh,"PerspectiveCamera");var un=bh,Xs=-90,qs=1,Sh=class Sh extends xn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Xs,qs,t,e);s.layers=this.layers,this.add(s);let r=new un(Xs,qs,t,e);r.layers=this.layers,this.add(r);let o=new un(Xs,qs,t,e);o.layers=this.layers,this.add(o);let a=new un(Xs,qs,t,e);a.layers=this.layers,this.add(a);let h=new un(Xs,qs,t,e);h.layers=this.layers,this.add(h);let c=new un(Xs,qs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,h]=e;for(let c of e)this.remove(c);if(t===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===Fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,h,c,u]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,h),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(f,p,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}};l(Sh,"CubeCamera");var Jo=Sh,Th=class Th extends fn{constructor(t=[],e=Ss,n,s,r,o,a,h,c,u){super(t,e,n,s,r,o,a,h,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};l(Th,"CubeTexture");var Gr=Th,wh=class wh extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Gr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ri(5,5,5),r=new wn({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Ii});r.uniforms.tEquirect.value=e;let o=new Fe(s,r),a=e.minFilter;return e.minFilter===ui&&(e.minFilter=Un),new Jo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}};l(wh,"WebGLCubeRenderTarget");var $o=wh,Eh=class Eh extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}};l(Eh,"Group");var rn=Eh,s0={type:"move"},Ah=class Ah{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ct,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ct),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ct,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ct),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,h=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let x=e.getJointPose(v,n),g=this._getHandJoint(c,v);x!==null&&(g.matrix.fromArray(x.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=x.radius),g.visible=x!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=u.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&p>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(s0)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new rn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};l(Ah,"WebXRController");var ir=Ah,Ma=class Ma{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ue(t),this.density=e}clone(){return new Ma(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};l(Ma,"FogExp2");var Hr=Ma;var Ch=class Ch extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};l(Ch,"Scene");var sr=Ch;var Rh=class Rh extends fn{constructor(t=null,e=1,n=1,s,r,o,a,h,c=Tn,u=Tn,f,p){super(null,o,a,h,c,u,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};l(Rh,"DataTexture");var Wr=Rh;var dl=new ct,r0=new ct,o0=new be,Ih=class Ih{constructor(t=new ct(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=dl.subVectors(n,e).cross(r0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(dl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||o0.getNormalMatrix(t),s=this.coplanarPoint(dl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}};l(Ih,"Plane");var li=Ih,cs=new er,a0=new Qt(.5,.5),Fo=new ct,Ph=class Ph{constructor(t=new li,e=new li,n=new li,s=new li,r=new li,o=new li){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ni,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],h=r[2],c=r[3],u=r[4],f=r[5],p=r[6],d=r[7],m=r[8],v=r[9],x=r[10],g=r[11],C=r[12],_=r[13],T=r[14],D=r[15];if(s[0].setComponents(c-o,d-u,g-m,D-C).normalize(),s[1].setComponents(c+o,d+u,g+m,D+C).normalize(),s[2].setComponents(c+a,d+f,g+v,D+_).normalize(),s[3].setComponents(c-a,d-f,g-v,D-_).normalize(),n)s[4].setComponents(h,p,x,T).normalize(),s[5].setComponents(c-h,d-p,g-x,D-T).normalize();else if(s[4].setComponents(c-h,d-p,g-x,D-T).normalize(),e===ni)s[5].setComponents(c+h,d+p,g+x,D+T).normalize();else if(e===Fr)s[5].setComponents(h,p,x,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(t){cs.center.set(0,0,0);let e=a0.distanceTo(t.center);return cs.radius=.7071067811865476+e,cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Fo.x=s.normal.x>0?t.max.x:t.min.x,Fo.y=s.normal.y>0?t.max.y:t.min.y,Fo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};l(Ph,"Frustum");var Ji=Ph;var Dh=class Dh extends fn{constructor(t,e,n,s,r,o,a,h,c){super(t,e,n,s,r,o,a,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};l(Dh,"CanvasTexture");var oi=Dh,Lh=class Lh extends fn{constructor(t,e,n=fi,s,r,o,a=Tn,h=Tn,c,u=Ks,f=1){if(u!==Ks&&u!==gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,s,r,o,a,h,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};l(Lh,"DepthTexture");var ms=Lh,Uh=class Uh extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};l(Uh,"ExternalTexture");var Xr=Uh;var ba=class ba extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],h=[],c=new ct,u=new Qt;o.push(0,0,0),a.push(0,0,1),h.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[p]/t+1)/2,u.y=(o[p+1]/t+1)/2,h.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(a,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ba(t.radius,t.segments,t.thetaStart,t.thetaLength)}};l(ba,"CircleGeometry");var Ci=ba,Sa=class Sa extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:h};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],p=[],d=[],m=0,v=[],x=n/2,g=0;C(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new oe(f,3)),this.setAttribute("normal",new oe(p,3)),this.setAttribute("uv",new oe(d,2));function C(){let T=new ct,D=new ct,y=0,M=(e-t)/n;for(let I=0;I<=r;I++){let w=[],b=I/r,P=b*(e-t)+t;for(let O=0;O<=s;O++){let V=O/s,Y=V*h+a,X=Math.sin(Y),tt=Math.cos(Y);D.x=P*X,D.y=-b*n+x,D.z=P*tt,f.push(D.x,D.y,D.z),T.set(X,M,tt).normalize(),p.push(T.x,T.y,T.z),d.push(V,1-b),w.push(m++)}v.push(w)}for(let I=0;I<s;I++)for(let w=0;w<r;w++){let b=v[w][I],P=v[w+1][I],O=v[w+1][I+1],V=v[w][I+1];(t>0||w!==0)&&(u.push(b,P,V),y+=3),(e>0||w!==r-1)&&(u.push(P,O,V),y+=3)}c.addGroup(g,y,0),g+=y}l(C,"generateTorso");function _(T){let D=m,y=new Qt,M=new ct,I=0,w=T===!0?t:e,b=T===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,x*b,0),p.push(0,b,0),d.push(.5,.5),m++;let P=m;for(let O=0;O<=s;O++){let Y=O/s*h+a,X=Math.cos(Y),tt=Math.sin(Y);M.x=w*tt,M.y=x*b,M.z=w*X,f.push(M.x,M.y,M.z),p.push(0,b,0),y.x=X*.5+.5,y.y=tt*.5*b+.5,d.push(y.x,y.y),m++}for(let O=0;O<s;O++){let V=D+O,Y=P+O;T===!0?u.push(Y,Y+1,V):u.push(Y+1,Y,V),I+=3}c.addGroup(g,I,T===!0?1:2),g+=I}l(_,"generateCap")}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sa(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};l(Sa,"CylinderGeometry");var qn=Sa;var Ta=class Ta extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(C){let _=new ct,T=new ct,D=new ct;for(let y=0;y<e.length;y+=3)d(e[y+0],_),d(e[y+1],T),d(e[y+2],D),h(_,T,D,C)}l(a,"subdivide");function h(C,_,T,D){let y=D+1,M=[];for(let I=0;I<=y;I++){M[I]=[];let w=C.clone().lerp(T,I/y),b=_.clone().lerp(T,I/y),P=y-I;for(let O=0;O<=P;O++)O===0&&I===y?M[I][O]=w:M[I][O]=w.clone().lerp(b,O/P)}for(let I=0;I<y;I++)for(let w=0;w<2*(y-I)-1;w++){let b=Math.floor(w/2);w%2===0?(p(M[I][b+1]),p(M[I+1][b]),p(M[I][b])):(p(M[I][b+1]),p(M[I+1][b+1]),p(M[I+1][b]))}}l(h,"subdivideFace");function c(C){let _=new ct;for(let T=0;T<r.length;T+=3)_.x=r[T+0],_.y=r[T+1],_.z=r[T+2],_.normalize().multiplyScalar(C),r[T+0]=_.x,r[T+1]=_.y,r[T+2]=_.z}l(c,"applyRadius");function u(){let C=new ct;for(let _=0;_<r.length;_+=3){C.x=r[_+0],C.y=r[_+1],C.z=r[_+2];let T=x(C)/2/Math.PI+.5,D=g(C)/Math.PI+.5;o.push(T,1-D)}m(),f()}l(u,"generateUVs");function f(){for(let C=0;C<o.length;C+=6){let _=o[C+0],T=o[C+2],D=o[C+4],y=Math.max(_,T,D),M=Math.min(_,T,D);y>.9&&M<.1&&(_<.2&&(o[C+0]+=1),T<.2&&(o[C+2]+=1),D<.2&&(o[C+4]+=1))}}l(f,"correctSeam");function p(C){r.push(C.x,C.y,C.z)}l(p,"pushVertex");function d(C,_){let T=C*3;_.x=t[T+0],_.y=t[T+1],_.z=t[T+2]}l(d,"getVertexByIndex");function m(){let C=new ct,_=new ct,T=new ct,D=new ct,y=new Qt,M=new Qt,I=new Qt;for(let w=0,b=0;w<r.length;w+=9,b+=6){C.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),T.set(r[w+6],r[w+7],r[w+8]),y.set(o[b+0],o[b+1]),M.set(o[b+2],o[b+3]),I.set(o[b+4],o[b+5]),D.copy(C).add(_).add(T).divideScalar(3);let P=x(D);v(y,b+0,C,P),v(M,b+2,_,P),v(I,b+4,T,P)}}l(m,"correctUVs");function v(C,_,T,D){D<0&&C.x===1&&(o[_]=C.x-1),T.x===0&&T.z===0&&(o[_]=D/2/Math.PI+.5)}l(v,"correctUV");function x(C){return Math.atan2(C.z,-C.x)}l(x,"azimuth");function g(C){return Math.atan2(-C.y,Math.sqrt(C.x*C.x+C.z*C.z))}l(g,"inclination")}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ta(t.vertices,t.indices,t.radius,t.details)}};l(Ta,"PolyhedronGeometry");var rr=Ta,wa=class wa extends rr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new wa(t.radius,t.detail)}};l(wa,"DodecahedronGeometry");var qr=wa;var Nh=class Nh{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,h=r-1,c;for(;a<=h;)if(s=Math.floor(a+(h-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)h=s-1;else{h=s;break}if(s=h,n[s]===o)return s/(r-1);let u=n[s],p=n[s+1]-u,d=(o-u)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),h=e||(o.isVector2?new Qt:new ct);return h.copy(a).sub(o).normalize(),h}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new ct,s=[],r=[],o=[],a=new ct,h=new Ie;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new ct)}r[0]=new ct,o[0]=new ct;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(we(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(h.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(we(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(h.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};l(Nh,"Curve");var Fn=Nh,Fh=class Fh extends Fn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=h}getPoint(t,e=new Qt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,h=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=h-this.aX,d=c-this.aY;h=p*u-d*f+this.aX,c=p*f+d*u+this.aY}return n.set(h,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}};l(Fh,"EllipseCurve");var or=Fh,Oh=class Oh extends or{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};l(Oh,"ArcCurve");var Ko=Oh;function $l(){let i=0,t=0,e=0,n=0;function s(r,o,a,h){i=r,t=a,e=-3*r+3*o-2*a-h,n=2*r-2*o+a+h}return l(s,"init"),{initCatmullRom:l(function(r,o,a,h,c){s(o,a,c*(a-r),c*(h-o))},"initCatmullRom"),initNonuniformCatmullRom:l(function(r,o,a,h,c,u,f){let p=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(h-o)/(u+f)+(h-a)/f;p*=u,d*=u,s(o,a,p,d)},"initNonuniformCatmullRom"),calc:l(function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a},"calc")}}l($l,"CubicPoly");var Oo=new ct,pl=new $l,ml=new $l,gl=new $l,Bh=class Bh extends Fn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new ct){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),h=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:h===0&&a===r-1&&(a=r-2,h=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Oo.subVectors(s[0],s[1]).add(s[0]),c=Oo);let f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Oo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Oo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(p),d),x=Math.pow(p.distanceToSquared(u),d);v<1e-4&&(v=1),m<1e-4&&(m=v),x<1e-4&&(x=v),pl.initNonuniformCatmullRom(c.x,f.x,p.x,u.x,m,v,x),ml.initNonuniformCatmullRom(c.y,f.y,p.y,u.y,m,v,x),gl.initNonuniformCatmullRom(c.z,f.z,p.z,u.z,m,v,x)}else this.curveType==="catmullrom"&&(pl.initCatmullRom(c.x,f.x,p.x,u.x,this.tension),ml.initCatmullRom(c.y,f.y,p.y,u.y,this.tension),gl.initCatmullRom(c.z,f.z,p.z,u.z,this.tension));return n.set(pl.calc(h),ml.calc(h),gl.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};l(Bh,"CatmullRomCurve3");var gs=Bh;function Tf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,h=i*a;return(2*e-2*n+r+o)*h+(-3*e+3*n-2*r-o)*a+r*i+e}l(Tf,"CatmullRom");function c0(i,t){let e=1-i;return e*e*t}l(c0,"QuadraticBezierP0");function l0(i,t){return 2*(1-i)*i*t}l(l0,"QuadraticBezierP1");function h0(i,t){return i*i*t}l(h0,"QuadraticBezierP2");function Pr(i,t,e,n){return c0(i,t)+l0(i,e)+h0(i,n)}l(Pr,"QuadraticBezier");function u0(i,t){let e=1-i;return e*e*e*t}l(u0,"CubicBezierP0");function f0(i,t){let e=1-i;return 3*e*e*i*t}l(f0,"CubicBezierP1");function d0(i,t){return 3*(1-i)*i*i*t}l(d0,"CubicBezierP2");function p0(i,t){return i*i*i*t}l(p0,"CubicBezierP3");function Dr(i,t,e,n,s){return u0(i,t)+f0(i,e)+d0(i,n)+p0(i,s)}l(Dr,"CubicBezier");var zh=class zh extends Fn{constructor(t=new Qt,e=new Qt,n=new Qt,s=new Qt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Qt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Dr(t,s.x,r.x,o.x,a.x),Dr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}};l(zh,"CubicBezierCurve");var Yr=zh,kh=class kh extends Fn{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Dr(t,s.x,r.x,o.x,a.x),Dr(t,s.y,r.y,o.y,a.y),Dr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}};l(kh,"CubicBezierCurve3");var ar=kh,Vh=class Vh extends Fn{constructor(t=new Qt,e=new Qt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Qt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Qt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}};l(Vh,"LineCurve");var Zr=Vh,Gh=class Gh extends Fn{constructor(t=new ct,e=new ct){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}};l(Gh,"LineCurve3");var jo=Gh,Hh=class Hh extends Fn{constructor(t=new Qt,e=new Qt,n=new Qt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Qt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Pr(t,s.x,r.x,o.x),Pr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}};l(Hh,"QuadraticBezierCurve");var Jr=Hh,Wh=class Wh extends Fn{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Pr(t,s.x,r.x,o.x),Pr(t,s.y,r.y,o.y),Pr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}};l(Wh,"QuadraticBezierCurve3");var $r=Wh,Xh=class Xh extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Qt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,h=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Tf(a,h.x,c.x,u.x,f.x),Tf(a,h.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Qt().fromArray(s))}return this}};l(Xh,"SplineCurve");var Kr=Xh,Qo=Object.freeze({__proto__:null,ArcCurve:Ko,CatmullRomCurve3:gs,CubicBezierCurve:Yr,CubicBezierCurve3:ar,EllipseCurve:or,LineCurve:Zr,LineCurve3:jo,QuadraticBezierCurve:Jr,QuadraticBezierCurve3:$r,SplineCurve:Kr}),qh=class qh extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],h=a.getLength(),c=h===0?0:1-o/h;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,h=o.getPoints(a);for(let c=0;c<h.length;c++){let u=h[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Qo[s.type]().fromJSON(s))}return this}};l(qh,"CurvePath");var ta=qh,Yh=class Yh extends ta{constructor(t){super(),this.type="Path",this.currentPoint=new Qt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Zr(this.currentPoint.clone(),new Qt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Jr(this.currentPoint.clone(),new Qt(t,e),new Qt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Yr(this.currentPoint.clone(),new Qt(t,e),new Qt(n,s),new Qt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Kr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+a,e+h,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,h){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,h),this}absellipse(t,e,n,s,r,o,a,h){let c=new or(t,e,n,s,r,o,a,h);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};l(Yh,"Path");var xs=Yh,Zh=class Zh extends xs{constructor(t){super(t),this.uuid=ws(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new xs().fromJSON(s))}return this}};l(Zh,"Shape");var Yn=Zh;function m0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=bd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,h,c;if(n&&(r=v0(i,t,r,e)),i.length>80*e){a=1/0,h=1/0;let u=-1/0,f=-1/0;for(let p=e;p<s;p+=e){let d=i[p],m=i[p+1];d<a&&(a=d),m<h&&(h=m),d>u&&(u=d),m>f&&(f=m)}c=Math.max(u-a,f-h),c=c!==0?32767/c:0}return jr(r,o,e,a,h,c,0),o}l(m0,"earcut");function bd(i,t,e,n,s){let r;if(s===P0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=wf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=wf(o/n|0,i[o],i[o+1],r);return r&&cr(r,r.next)&&(to(r),r=r.next),r}l(bd,"linkedList");function _s(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(cr(e,e.next)||He(e.prev,e,e.next)===0)){if(to(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}l(_s,"filterPoints");function jr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&w0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let h=i.prev,c=i.next;if(r?x0(i,n,s,r):g0(i)){t.push(h.i,i.i,c.i),to(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=_0(_s(i),t),jr(i,t,e,n,s,r,2)):o===2&&y0(i,t,e,n,s,r):jr(_s(i),t,e,n,s,r,1);break}}}l(jr,"earcutLinked");function g0(i){let t=i.prev,e=i,n=i.next;if(He(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,h=e.y,c=n.y,u=Math.min(s,r,o),f=Math.min(a,h,c),p=Math.max(s,r,o),d=Math.max(a,h,c),m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=p&&m.y>=f&&m.y<=d&&Cr(s,a,r,h,o,c,m.x,m.y)&&He(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}l(g0,"isEar");function x0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(He(s,r,o)>=0)return!1;let a=s.x,h=r.x,c=o.x,u=s.y,f=r.y,p=o.y,d=Math.min(a,h,c),m=Math.min(u,f,p),v=Math.max(a,h,c),x=Math.max(u,f,p),g=Tl(d,m,t,e,n),C=Tl(v,x,t,e,n),_=i.prevZ,T=i.nextZ;for(;_&&_.z>=g&&T&&T.z<=C;){if(_.x>=d&&_.x<=v&&_.y>=m&&_.y<=x&&_!==s&&_!==o&&Cr(a,u,h,f,c,p,_.x,_.y)&&He(_.prev,_,_.next)>=0||(_=_.prevZ,T.x>=d&&T.x<=v&&T.y>=m&&T.y<=x&&T!==s&&T!==o&&Cr(a,u,h,f,c,p,T.x,T.y)&&He(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;_&&_.z>=g;){if(_.x>=d&&_.x<=v&&_.y>=m&&_.y<=x&&_!==s&&_!==o&&Cr(a,u,h,f,c,p,_.x,_.y)&&He(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;T&&T.z<=C;){if(T.x>=d&&T.x<=v&&T.y>=m&&T.y<=x&&T!==s&&T!==o&&Cr(a,u,h,f,c,p,T.x,T.y)&&He(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}l(x0,"isEarHashed");function _0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!cr(n,s)&&Td(n,e,e.next,s)&&Qr(n,s)&&Qr(s,n)&&(t.push(n.i,e.i,s.i),to(e),to(e.next),e=i=s),e=e.next}while(e!==i);return _s(e)}l(_0,"cureLocalIntersections");function y0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&C0(o,a)){let h=wd(o,a);o=_s(o,o.next),h=_s(h,h.next),jr(o,t,e,n,s,r,0),jr(h,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}l(y0,"splitEarcut");function v0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,h=r<o-1?t[r+1]*n:i.length,c=bd(i,a,h,n,!1);c===c.next&&(c.steiner=!0),s.push(A0(c))}s.sort(M0);for(let r=0;r<s.length;r++)e=b0(s[r],e);return e}l(v0,"eliminateHoles");function M0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}l(M0,"compareXYSlope");function b0(i,t){let e=S0(i,t);if(!e)return t;let n=wd(e,i);return _s(n,n.next),_s(e,e.next)}l(b0,"eliminateHole");function S0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(cr(i,e))return e;do{if(cr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,h=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=h&&n!==e.x&&Sd(s<c?n:r,s,h,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Qr(e,i)&&(f<u||f===u&&(e.x>o.x||e.x===o.x&&T0(o,e)))&&(o=e,u=f)}e=e.next}while(e!==a);return o}l(S0,"findHoleBridge");function T0(i,t){return He(i.prev,i,t.prev)<0&&He(t.next,i,i.next)<0}l(T0,"sectorContainsSector");function w0(i,t,e,n){let s=i;do s.z===0&&(s.z=Tl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,E0(s)}l(w0,"indexCurve");function E0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let h=e;for(;a>0||h>0&&o;)a!==0&&(h===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}l(E0,"sortLinked");function Tl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}l(Tl,"zOrder");function A0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}l(A0,"getLeftmost");function Sd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}l(Sd,"pointInTriangle");function Cr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Sd(i,t,e,n,s,r,o,a)}l(Cr,"pointInTriangleExceptFirst");function C0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!R0(i,t)&&(Qr(i,t)&&Qr(t,i)&&I0(i,t)&&(He(i.prev,i,t.prev)||He(i,t.prev,t))||cr(i,t)&&He(i.prev,i,i.next)>0&&He(t.prev,t,t.next)>0)}l(C0,"isValidDiagonal");function He(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}l(He,"area");function cr(i,t){return i.x===t.x&&i.y===t.y}l(cr,"equals");function Td(i,t,e,n){let s=zo(He(i,t,e)),r=zo(He(i,t,n)),o=zo(He(e,n,i)),a=zo(He(e,n,t));return!!(s!==r&&o!==a||s===0&&Bo(i,e,t)||r===0&&Bo(i,n,t)||o===0&&Bo(e,i,n)||a===0&&Bo(e,t,n))}l(Td,"intersects");function Bo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}l(Bo,"onSegment");function zo(i){return i>0?1:i<0?-1:0}l(zo,"sign");function R0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Td(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}l(R0,"intersectsPolygon");function Qr(i,t){return He(i.prev,i,i.next)<0?He(i,t,i.next)>=0&&He(i,i.prev,t)>=0:He(i,t,i.prev)<0||He(i,i.next,t)<0}l(Qr,"locallyInside");function I0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}l(I0,"middleInside");function wd(i,t){let e=wl(i.i,i.x,i.y),n=wl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}l(wd,"splitPolygon");function wf(i,t,e,n){let s=wl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}l(wf,"insertNode");function to(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}l(to,"removeNode");function wl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}l(wl,"createNode");function P0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}l(P0,"signedArea");var Jh=class Jh{static triangulate(t,e,n=2){return m0(t,e,n)}};l(Jh,"Earcut");var El=Jh,Ea=class Ea{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Ea.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ef(t),Af(n,t);let o=t.length;e.forEach(Ef);for(let h=0;h<e.length;h++)s.push(o),o+=e[h].length,Af(n,e[h]);let a=El.triangulate(n,s);for(let h=0;h<a.length;h+=3)r.push(a.slice(h,h+3));return r}};l(Ea,"ShapeUtils");var hs=Ea;function Ef(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}l(Ef,"removeDupEndPts");function Af(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}l(Af,"addContour");var Aa=class Aa extends Ce{constructor(t=new Yn([new Qt(.5,.5),new Qt(-.5,.5),new Qt(-.5,-.5),new Qt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,h=t.length;a<h;a++){let c=t[a];o(c)}this.setAttribute("position",new oe(s,3)),this.setAttribute("uv",new oe(r,2)),this.computeVertexNormals();function o(a){let h=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,C=e.UVGenerator!==void 0?e.UVGenerator:D0,_,T=!1,D,y,M,I;g&&(_=g.getSpacedPoints(u),T=!0,p=!1,D=g.computeFrenetFrames(u,!1),y=new ct,M=new ct,I=new ct),p||(x=0,d=0,m=0,v=0);let w=a.extractPoints(c),b=w.shape,P=w.holes;if(!hs.isClockWise(b)){b=b.reverse();for(let W=0,H=P.length;W<H;W++){let lt=P[W];hs.isClockWise(lt)&&(P[W]=lt.reverse())}}function V(W){let lt=10000000000000001e-36,nt=W[0];for(let et=1;et<=W.length;et++){let rt=et%W.length,pt=W[rt],Nt=pt.x-nt.x,Dt=pt.y-nt.y,L=Nt*Nt+Dt*Dt,E=Math.max(Math.abs(pt.x),Math.abs(pt.y),Math.abs(nt.x),Math.abs(nt.y)),j=lt*E*E;if(L<=j){W.splice(rt,1),et--;continue}nt=pt}}l(V,"mergeOverlappingPoints"),V(b),P.forEach(V);let Y=P.length,X=b;for(let W=0;W<Y;W++){let H=P[W];b=b.concat(H)}function tt(W,H,lt){return H||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(H,lt)}l(tt,"scalePt2");let Z=b.length;function J(W,H,lt){let nt,et,rt,pt=W.x-H.x,Nt=W.y-H.y,Dt=lt.x-W.x,L=lt.y-W.y,E=pt*pt+Nt*Nt,j=pt*L-Nt*Dt;if(Math.abs(j)>Number.EPSILON){let xt=Math.sqrt(E),wt=Math.sqrt(Dt*Dt+L*L),Tt=H.x-Nt/xt,Zt=H.y+pt/xt,kt=lt.x-L/wt,Gt=lt.y+Dt/wt,Vt=((kt-Tt)*L-(Gt-Zt)*Dt)/(pt*L-Nt*Dt);nt=Tt+pt*Vt-W.x,et=Zt+Nt*Vt-W.y;let Lt=nt*nt+et*et;if(Lt<=2)return new Qt(nt,et);rt=Math.sqrt(Lt/2)}else{let xt=!1;pt>Number.EPSILON?Dt>Number.EPSILON&&(xt=!0):pt<-Number.EPSILON?Dt<-Number.EPSILON&&(xt=!0):Math.sign(Nt)===Math.sign(L)&&(xt=!0),xt?(nt=-Nt,et=pt,rt=Math.sqrt(E)):(nt=pt,et=Nt,rt=Math.sqrt(E/2))}return new Qt(nt/rt,et/rt)}l(J,"getBevelVec");let ut=[];for(let W=0,H=X.length,lt=H-1,nt=W+1;W<H;W++,lt++,nt++)lt===H&&(lt=0),nt===H&&(nt=0),ut[W]=J(X[W],X[lt],X[nt]);let vt=[],gt,Wt=ut.concat();for(let W=0,H=Y;W<H;W++){let lt=P[W];gt=[];for(let nt=0,et=lt.length,rt=et-1,pt=nt+1;nt<et;nt++,rt++,pt++)rt===et&&(rt=0),pt===et&&(pt=0),gt[nt]=J(lt[nt],lt[rt],lt[pt]);vt.push(gt),Wt=Wt.concat(gt)}let Yt;if(x===0)Yt=hs.triangulateShape(X,P);else{let W=[],H=[];for(let lt=0;lt<x;lt++){let nt=lt/x,et=d*Math.cos(nt*Math.PI/2),rt=m*Math.sin(nt*Math.PI/2)+v;for(let pt=0,Nt=X.length;pt<Nt;pt++){let Dt=tt(X[pt],ut[pt],rt);Jt(Dt.x,Dt.y,-et),nt===0&&W.push(Dt)}for(let pt=0,Nt=Y;pt<Nt;pt++){let Dt=P[pt];gt=vt[pt];let L=[];for(let E=0,j=Dt.length;E<j;E++){let xt=tt(Dt[E],gt[E],rt);Jt(xt.x,xt.y,-et),nt===0&&L.push(xt)}nt===0&&H.push(L)}}Yt=hs.triangulateShape(W,H)}let Kt=Yt.length,jt=m+v;for(let W=0;W<Z;W++){let H=p?tt(b[W],Wt[W],jt):b[W];T?(M.copy(D.normals[0]).multiplyScalar(H.x),y.copy(D.binormals[0]).multiplyScalar(H.y),I.copy(_[0]).add(M).add(y),Jt(I.x,I.y,I.z)):Jt(H.x,H.y,0)}for(let W=1;W<=u;W++)for(let H=0;H<Z;H++){let lt=p?tt(b[H],Wt[H],jt):b[H];T?(M.copy(D.normals[W]).multiplyScalar(lt.x),y.copy(D.binormals[W]).multiplyScalar(lt.y),I.copy(_[W]).add(M).add(y),Jt(I.x,I.y,I.z)):Jt(lt.x,lt.y,f/u*W)}for(let W=x-1;W>=0;W--){let H=W/x,lt=d*Math.cos(H*Math.PI/2),nt=m*Math.sin(H*Math.PI/2)+v;for(let et=0,rt=X.length;et<rt;et++){let pt=tt(X[et],ut[et],nt);Jt(pt.x,pt.y,f+lt)}for(let et=0,rt=P.length;et<rt;et++){let pt=P[et];gt=vt[et];for(let Nt=0,Dt=pt.length;Nt<Dt;Nt++){let L=tt(pt[Nt],gt[Nt],nt);T?Jt(L.x,L.y+_[u-1].y,_[u-1].x+lt):Jt(L.x,L.y,f+lt)}}}St(),yt();function St(){let W=s.length/3;if(p){let H=0,lt=Z*H;for(let nt=0;nt<Kt;nt++){let et=Yt[nt];mt(et[2]+lt,et[1]+lt,et[0]+lt)}H=u+x*2,lt=Z*H;for(let nt=0;nt<Kt;nt++){let et=Yt[nt];mt(et[0]+lt,et[1]+lt,et[2]+lt)}}else{for(let H=0;H<Kt;H++){let lt=Yt[H];mt(lt[2],lt[1],lt[0])}for(let H=0;H<Kt;H++){let lt=Yt[H];mt(lt[0]+Z*u,lt[1]+Z*u,lt[2]+Z*u)}}n.addGroup(W,s.length/3-W,0)}l(St,"buildLidFaces");function yt(){let W=s.length/3,H=0;zt(X,H),H+=X.length;for(let lt=0,nt=P.length;lt<nt;lt++){let et=P[lt];zt(et,H),H+=et.length}n.addGroup(W,s.length/3-W,1)}l(yt,"buildSideFaces");function zt(W,H){let lt=W.length;for(;--lt>=0;){let nt=lt,et=lt-1;et<0&&(et=W.length-1);for(let rt=0,pt=u+x*2;rt<pt;rt++){let Nt=Z*rt,Dt=Z*(rt+1),L=H+nt+Nt,E=H+et+Nt,j=H+et+Dt,xt=H+nt+Dt;B(L,E,j,xt)}}}l(zt,"sidewalls");function Jt(W,H,lt){h.push(W),h.push(H),h.push(lt)}l(Jt,"v");function mt(W,H,lt){K(W),K(H),K(lt);let nt=s.length/3,et=C.generateTopUV(n,s,nt-3,nt-2,nt-1);A(et[0]),A(et[1]),A(et[2])}l(mt,"f3");function B(W,H,lt,nt){K(W),K(H),K(nt),K(H),K(lt),K(nt);let et=s.length/3,rt=C.generateSideWallUV(n,s,et-6,et-3,et-2,et-1);A(rt[0]),A(rt[1]),A(rt[3]),A(rt[1]),A(rt[2]),A(rt[3])}l(B,"f4");function K(W){s.push(h[W*3+0]),s.push(h[W*3+1]),s.push(h[W*3+2])}l(K,"addVertex");function A(W){r.push(W.x),r.push(W.y)}l(A,"addUV")}l(o,"addShape")}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return L0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Qo[s.type]().fromJSON(s)),new Aa(n,t.options)}};l(Aa,"ExtrudeGeometry");var ai=Aa,D0={generateTopUV:l(function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],h=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new Qt(r,o),new Qt(a,h),new Qt(c,u)]},"generateTopUV"),generateSideWallUV:l(function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],h=t[e*3+2],c=t[n*3],u=t[n*3+1],f=t[n*3+2],p=t[s*3],d=t[s*3+1],m=t[s*3+2],v=t[r*3],x=t[r*3+1],g=t[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Qt(o,1-h),new Qt(c,1-f),new Qt(p,1-m),new Qt(v,1-g)]:[new Qt(a,1-h),new Qt(u,1-f),new Qt(d,1-m),new Qt(x,1-g)]},"generateSideWallUV")};function L0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}l(L0,"toJSON$1");var Ca=class Ca extends rr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ca(t.radius,t.detail)}};l(Ca,"IcosahedronGeometry");var ys=Ca,Ra=class Ra extends Ce{constructor(t=[new Qt(0,-.5),new Qt(.5,0),new Qt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=we(s,0,Math.PI*2);let r=[],o=[],a=[],h=[],c=[],u=1/e,f=new ct,p=new Qt,d=new ct,m=new ct,v=new ct,x=0,g=0;for(let C=0;C<=t.length-1;C++)switch(C){case 0:x=t[C+1].x-t[C].x,g=t[C+1].y-t[C].y,d.x=g*1,d.y=-x,d.z=g*0,v.copy(d),d.normalize(),h.push(d.x,d.y,d.z);break;case t.length-1:h.push(v.x,v.y,v.z);break;default:x=t[C+1].x-t[C].x,g=t[C+1].y-t[C].y,d.x=g*1,d.y=-x,d.z=g*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),h.push(d.x,d.y,d.z),v.copy(m)}for(let C=0;C<=e;C++){let _=n+C*u*s,T=Math.sin(_),D=Math.cos(_);for(let y=0;y<=t.length-1;y++){f.x=t[y].x*T,f.y=t[y].y,f.z=t[y].x*D,o.push(f.x,f.y,f.z),p.x=C/e,p.y=y/(t.length-1),a.push(p.x,p.y);let M=h[3*y+0]*T,I=h[3*y+1],w=h[3*y+0]*D;c.push(M,I,w)}}for(let C=0;C<e;C++)for(let _=0;_<t.length-1;_++){let T=_+C*t.length,D=T,y=T+t.length,M=T+t.length+1,I=T+1;r.push(D,y,I),r.push(M,I,y)}this.setIndex(r),this.setAttribute("position",new oe(o,3)),this.setAttribute("uv",new oe(a,2)),this.setAttribute("normal",new oe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ra(t.points,t.segments,t.phiStart,t.phiLength)}};l(Ra,"LatheGeometry");var lr=Ra,Ia=class Ia extends rr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ia(t.radius,t.detail)}};l(Ia,"OctahedronGeometry");var vs=Ia,Pa=class Pa extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),h=Math.floor(s),c=a+1,u=h+1,f=t/a,p=e/h,d=[],m=[],v=[],x=[];for(let g=0;g<u;g++){let C=g*p-o;for(let _=0;_<c;_++){let T=_*f-r;m.push(T,-C,0),v.push(0,0,1),x.push(_/a),x.push(1-g/h)}}for(let g=0;g<h;g++)for(let C=0;C<a;C++){let _=C+c*g,T=C+c*(g+1),D=C+1+c*(g+1),y=C+1+c*g;d.push(_,T,y),d.push(T,D,y)}this.setIndex(d),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pa(t.width,t.height,t.widthSegments,t.heightSegments)}};l(Pa,"PlaneGeometry");var on=Pa,Da=class Da extends Ce{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],h=[],c=[],u=[],f=t,p=(e-t)/s,d=new ct,m=new Qt;for(let v=0;v<=s;v++){for(let x=0;x<=n;x++){let g=r+x/n*o;d.x=f*Math.cos(g),d.y=f*Math.sin(g),h.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,u.push(m.x,m.y)}f+=p}for(let v=0;v<s;v++){let x=v*(n+1);for(let g=0;g<n;g++){let C=g+x,_=C,T=C+n+1,D=C+n+2,y=C+1;a.push(_,T,y),a.push(T,D,y)}}this.setIndex(a),this.setAttribute("position",new oe(h,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Da(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};l(Da,"RingGeometry");var hr=Da;var La=class La extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let h=Math.min(o+a,Math.PI),c=0,u=[],f=new ct,p=new ct,d=[],m=[],v=[],x=[];for(let g=0;g<=n;g++){let C=[],_=g/n,T=0;g===0&&o===0?T=.5/e:g===n&&h===Math.PI&&(T=-.5/e);for(let D=0;D<=e;D++){let y=D/e;f.x=-t*Math.cos(s+y*r)*Math.sin(o+_*a),f.y=t*Math.cos(o+_*a),f.z=t*Math.sin(s+y*r)*Math.sin(o+_*a),m.push(f.x,f.y,f.z),p.copy(f).normalize(),v.push(p.x,p.y,p.z),x.push(y+T,1-_),C.push(c++)}u.push(C)}for(let g=0;g<n;g++)for(let C=0;C<e;C++){let _=u[g][C+1],T=u[g][C],D=u[g+1][C],y=u[g+1][C+1];(g!==0||o>0)&&d.push(_,T,y),(g!==n-1||h<Math.PI)&&d.push(T,D,y)}this.setIndex(d),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(v,3)),this.setAttribute("uv",new oe(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new La(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};l(La,"SphereGeometry");var Ri=La;var Ua=class Ua extends Ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],h=[],c=[],u=new ct,f=new ct,p=new ct;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let v=m/s*r,x=d/n*Math.PI*2;f.x=(t+e*Math.cos(x))*Math.cos(v),f.y=(t+e*Math.cos(x))*Math.sin(v),f.z=e*Math.sin(x),a.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),c.push(m/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let v=(s+1)*d+m-1,x=(s+1)*(d-1)+m-1,g=(s+1)*(d-1)+m,C=(s+1)*d+m;o.push(v,x,C),o.push(x,g,C)}this.setIndex(o),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ua(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};l(Ua,"TorusGeometry");var We=Ua;var Na=class Na extends Ce{constructor(t=new $r(new ct(-1,-1,0),new ct(-1,1,0),new ct(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new ct,h=new ct,c=new Qt,u=new ct,f=[],p=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new oe(f,3)),this.setAttribute("normal",new oe(p,3)),this.setAttribute("uv",new oe(d,2));function v(){for(let _=0;_<e;_++)x(_);x(r===!1?e:0),C(),g()}l(v,"generateBufferData");function x(_){u=t.getPointAt(_/e,u);let T=o.normals[_],D=o.binormals[_];for(let y=0;y<=s;y++){let M=y/s*Math.PI*2,I=Math.sin(M),w=-Math.cos(M);h.x=w*T.x+I*D.x,h.y=w*T.y+I*D.y,h.z=w*T.z+I*D.z,h.normalize(),p.push(h.x,h.y,h.z),a.x=u.x+n*h.x,a.y=u.y+n*h.y,a.z=u.z+n*h.z,f.push(a.x,a.y,a.z)}}l(x,"generateSegment");function g(){for(let _=1;_<=e;_++)for(let T=1;T<=s;T++){let D=(s+1)*(_-1)+(T-1),y=(s+1)*_+(T-1),M=(s+1)*_+T,I=(s+1)*(_-1)+T;m.push(D,y,I),m.push(y,M,I)}}l(g,"generateIndices");function C(){for(let _=0;_<=e;_++)for(let T=0;T<=s;T++)c.x=_/e,c.y=T/s,d.push(c.x,c.y)}l(C,"generateUVs")}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Na(new Qo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};l(Na,"TubeGeometry");var eo=Na;var $h=class $h extends ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};l($h,"MeshStandardMaterial");var On=$h;var Kh=class Kh extends ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rc,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};l(Kh,"MeshLambertMaterial");var ur=Kh,jh=class jh extends ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}};l(jh,"MeshDepthMaterial");var ea=jh,Qh=class Qh extends ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};l(Qh,"MeshDistanceMaterial");var na=Qh;function ko(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}l(ko,"convertArray");function U0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}l(U0,"isTypedArray");var tu=class tu{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}};l(tu,"Interpolant");var Ms=tu,eu=class eu extends Ms{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yl,endingEnd:yl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],h=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case vl:r=t,a=2*e-n;break;case Ml:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(h===void 0)switch(this.getSettings_().endingEnd){case vl:o=t,h=2*n-e;break;case Ml:o=1,h=n+s[1]-s[0];break;default:o=t-1,h=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(h-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,c=h-a,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),v=m*m,x=v*m,g=-p*x+2*p*v-p*m,C=(1+p)*x+(-1.5-2*p)*v+(-.5+p)*m+1,_=(-1-d)*x+(1.5+d)*v+.5*m,T=d*x-d*v;for(let D=0;D!==a;++D)r[D]=g*o[u+D]+C*o[c+D]+_*o[h+D]+T*o[f+D];return r}};l(eu,"CubicInterpolant");var ia=eu,nu=class nu extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,c=h-a,u=(n-e)/(s-e),f=1-u;for(let p=0;p!==a;++p)r[p]=o[c+p]*f+o[h+p]*u;return r}};l(nu,"LinearInterpolant");var sa=nu,iu=class iu extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}};l(iu,"DiscreteInterpolant");var ra=iu,su=class su{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ko(e,this.TimeBufferType),this.values=ko(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ko(t.times,Array),values:ko(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ia(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ur:e=this.InterpolantFactoryMethodDiscrete;break;case Xo:e=this.InterpolantFactoryMethodLinear;break;case Vo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return Xo;case this.InterpolantFactoryMethodSmooth:return Vo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let h=n[a];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,h),t=!1;break}if(o!==null&&o>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,h,o),t=!1;break}o=h}if(s!==void 0&&U0(s))for(let a=0,h=s.length;a!==h;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vo,r=t.length-1,o=1;for(let a=1;a<r;++a){let h=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)h=!0;else{let f=a*n,p=f-n,d=f+n;for(let m=0;m!==n;++m){let v=e[f+m];if(v!==e[p+m]||v!==e[d+m]){h=!0;break}}}if(h){if(a!==o){t[o]=t[a];let f=a*n,p=o*n;for(let d=0;d!==n;++d)e[p+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,h=o*n,c=0;c!==n;++c)e[h+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};l(su,"KeyframeTrack");var Bn=su;Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=Xo;var ru=class ru extends Bn{constructor(t,e,n){super(t,e,n)}};l(ru,"BooleanKeyframeTrack");var $i=ru;$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Ur;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var ou=class ou extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};l(ou,"ColorKeyframeTrack");var oa=ou;oa.prototype.ValueTypeName="color";var au=class au extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};l(au,"NumberKeyframeTrack");var aa=au;aa.prototype.ValueTypeName="number";var cu=class cu extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)Ai.slerpFlat(r,0,o,c-a,o,c,h);return r}};l(cu,"QuaternionLinearInterpolant");var ca=cu,lu=class lu extends Bn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ca(this.times,this.values,this.getValueSize(),t)}};l(lu,"QuaternionKeyframeTrack");var no=lu;no.prototype.ValueTypeName="quaternion";no.prototype.InterpolantFactoryMethodSmooth=void 0;var hu=class hu extends Bn{constructor(t,e,n){super(t,e,n)}};l(hu,"StringKeyframeTrack");var Ki=hu;Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Ur;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var uu=class uu extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};l(uu,"VectorKeyframeTrack");var la=uu;la.prototype.ValueTypeName="vector";var fu=class fu{constructor(t,e,n){let s=this,r=!1,o=0,a=0,h,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return h?h(u):u},this.setURLModifier=function(u){return h=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=c.length;f<p;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}};l(fu,"LoadingManager");var ha=fu,Ed=new ha,du=class du{constructor(t){this.manager=t!==void 0?t:Ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};l(du,"Loader");var ua=du;ua.DEFAULT_MATERIAL_NAME="__DEFAULT";var pu=class pu extends xn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};l(pu,"Light");var fr=pu,mu=class mu extends fr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}};l(mu,"HemisphereLight");var io=mu,xl=new Ie,Cf=new ct,Rf=new ct,gu=class gu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qt(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ji,this._frameExtents=new Qt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Cf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cf),Rf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rf),e.updateMatrixWorld(),xl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(xl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};l(gu,"LightShadow");var fa=gu;var If=new Ie,Ar=new ct,_l=new ct,xu=class xu extends fa{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Qt(4,2),this._viewportCount=6,this._viewports=[new De(2,1,1,1),new De(0,1,1,1),new De(3,1,1,1),new De(1,1,1,1),new De(3,0,1,1),new De(1,0,1,1)],this._cubeDirections=[new ct(1,0,0),new ct(-1,0,0),new ct(0,0,1),new ct(0,0,-1),new ct(0,1,0),new ct(0,-1,0)],this._cubeUps=[new ct(0,1,0),new ct(0,1,0),new ct(0,1,0),new ct(0,1,0),new ct(0,0,1),new ct(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ar.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ar),_l.copy(n.position),_l.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(_l),n.updateMatrixWorld(),s.makeTranslation(-Ar.x,-Ar.y,-Ar.z),If.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(If,n.coordinateSystem,n.reversedDepth)}};l(xu,"PointLightShadow");var Al=xu,_u=class _u extends fr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Al}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}};l(_u,"PointLight");var dr=_u,yu=class yu extends Vr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,h=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};l(yu,"OrthographicCamera");var bs=yu,vu=class vu extends fa{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}};l(vu,"DirectionalLightShadow");var Cl=vu,Mu=class Mu extends fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new Cl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};l(Mu,"DirectionalLight");var so=Mu;var bu=class bu extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};l(bu,"ArrayCamera");var da=bu;var Kl="\\[\\]\\.:\\/",N0=new RegExp("["+Kl+"]","g"),jl="[^"+Kl+"]",F0="[^"+Kl.replace("\\.","")+"]",O0=/((?:WC+[\/:])*)/.source.replace("WC",jl),B0=/(WCOD+)?/.source.replace("WCOD",F0),z0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jl),k0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jl),V0=new RegExp("^"+O0+B0+z0+k0+"$"),G0=["material","materials","bones","map"],Su=class Su{constructor(t,e,n){let s=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}};l(Su,"Composite");var Rl=Su,Xi=class Xi{constructor(t,e,n){this.path=e,this.parsedPath=n||Xi.parseTrackName(e),this.node=Xi.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Xi.Composite(t,e,n):new Xi(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(N0,"")}static parseTrackName(t){let e=V0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);G0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=l(function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let h=n(a.children);if(h)return h}return null},"searchNodeSubtree"),s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=Xi.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};l(Xi,"PropertyBinding");var ze=Xi;ze.Composite=Rl;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y2=new Float32Array(1);var Pf=new Ie,Tu=class Tu{constructor(t,e,n=0,s=1/0){this.ray=new ps(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new nr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Pf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pf),this}intersectObject(t,e=!0,n=[]){return Il(t,this,n,e),n.sort(Df),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Il(t[s],this,n,e);return n.sort(Df),n}};l(Tu,"Raycaster");var ro=Tu;function Df(i,t){return i.distance-t.distance}l(Df,"ascSort");function Il(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Il(r[o],t,e,!0)}}l(Il,"intersect");function Ql(i,t,e,n){let s=H0(n);switch(e){case Vl:return i*t;case Hl:return i*t/s.components*s.byteLength;case ja:return i*t/s.components*s.byteLength;case Wl:return i*t*2/s.components*s.byteLength;case Qa:return i*t*2/s.components*s.byteLength;case Gl:return i*t*3/s.components*s.byteLength;case Zn:return i*t*4/s.components*s.byteLength;case tc:return i*t*4/s.components*s.byteLength;case co:case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nc:case sc:return Math.max(i,16)*Math.max(t,8)/4;case ec:case ic:return Math.max(i,8)*Math.max(t,8)/2;case rc:case oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case uc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case dc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case pc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case gc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case xc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case yc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case bc:case Sc:case Tc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wc:case Ec:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ac:case Cc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}l(Ql,"getByteLength");function H0(i){switch(i){case ci:case Ol:return{byteLength:1,components:1};case pr:case Bl:case ji:return{byteLength:2,components:1};case $a:case Ka:return{byteLength:2,components:4};case fi:case Ja:case di:return{byteLength:4,components:1};case zl:case kl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}l(H0,"getTextureTypeByteLength");typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function $d(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return l(s,"onAnimationFrame"),{start:l(function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},"start"),stop:l(function(){i.cancelAnimationFrame(n),t=!1},"stop"),setAnimationLoop:l(function(r){e=r},"setAnimationLoop"),setContext:l(function(r){i=r},"setContext")}}l($d,"WebGLAnimation");function X0(i){let t=new WeakMap;function e(a,h){let c=a.array,u=a.usage,f=c.byteLength,p=i.createBuffer();i.bindBuffer(h,p),i.bufferData(h,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}l(e,"createBuffer");function n(a,h,c){let u=h.array,f=h.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((d,m)=>d.start-m.start);let p=0;for(let d=1;d<f.length;d++){let m=f[p],v=f[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++p,f[p]=v)}f.length=p+1;for(let d=0,m=f.length;d<m;d++){let v=f[d];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}h.clearUpdateRanges()}h.onUploadCallback()}l(n,"updateBuffer");function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}l(s,"get");function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let h=t.get(a);h&&(i.deleteBuffer(h.buffer),t.delete(a))}l(r,"remove");function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,h));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,h),c.version=a.version}}return l(o,"update"),{get:s,remove:r,update:o}}l(X0,"WebGLAttributes");var q0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Y0=`#ifdef USE_ALPHAHASH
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
#endif`,Z0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,J0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,K0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,j0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT )
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN )
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Q0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tm=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,em=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,im=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rm=`#ifdef USE_IRIDESCENCE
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
#endif`,om=`#ifdef USE_BUMPMAP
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,um=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,mm=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,gm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,xm=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,_m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,wm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,Em=`#ifdef USE_ENVMAP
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
#endif`,Am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Rm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Im=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Um=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Om=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Bm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Wm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Xm=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,qm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ym=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e1=`#if defined( USE_POINTS_UV )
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
#endif`,n1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,o1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a1=`#ifdef USE_MORPHTARGETS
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
#endif`,c1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,h1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,u1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,p1=`#ifdef USE_NORMALMAP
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
#endif`,m1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,y1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,M1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,S1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,E1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;

		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,C1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,R1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,I1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,P1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D1=`#ifdef USE_SKINNING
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
#endif`,L1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,U1=`#ifdef USE_SKINNING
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
#endif`,N1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z1=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,k1=`#ifdef USE_TRANSMISSION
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
#endif`,V1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,X1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,q1=`uniform sampler2D t2D;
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
}`,Y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K1=`#include <common>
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
}`,j1=`#if DEPTH_PACKING == 3200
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
}`,Q1=`#define DISTANCE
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
}`,tg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`uniform float scale;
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#include <common>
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
}`,og=`uniform vec3 diffuse;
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
}`,ag=`#define LAMBERT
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
}`,cg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,lg=`#define MATCAP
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
}`,hg=`#define MATCAP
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
}`,ug=`#define NORMAL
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
}`,fg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,dg=`#define PHONG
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
}`,pg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,mg=`#define STANDARD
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
}`,gg=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,xg=`#define TOON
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
}`,_g=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,yg=`uniform float size;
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
}`,vg=`uniform vec3 diffuse;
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
}`,Mg=`#include <common>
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
}`,bg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Sg=`uniform float rotation;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Se={alphahash_fragment:q0,alphahash_pars_fragment:Y0,alphamap_fragment:Z0,alphamap_pars_fragment:J0,alphatest_fragment:$0,alphatest_pars_fragment:K0,aomap_fragment:j0,aomap_pars_fragment:Q0,batching_pars_vertex:tm,batching_vertex:em,begin_vertex:nm,beginnormal_vertex:im,bsdfs:sm,iridescence_fragment:rm,bumpmap_pars_fragment:om,clipping_planes_fragment:am,clipping_planes_pars_fragment:cm,clipping_planes_pars_vertex:lm,clipping_planes_vertex:hm,color_fragment:um,color_pars_fragment:fm,color_pars_vertex:dm,color_vertex:pm,common:mm,cube_uv_reflection_fragment:gm,defaultnormal_vertex:xm,displacementmap_pars_vertex:_m,displacementmap_vertex:ym,emissivemap_fragment:vm,emissivemap_pars_fragment:Mm,colorspace_fragment:bm,colorspace_pars_fragment:Sm,envmap_fragment:Tm,envmap_common_pars_fragment:wm,envmap_pars_fragment:Em,envmap_pars_vertex:Am,envmap_physical_pars_fragment:Bm,envmap_vertex:Cm,fog_vertex:Rm,fog_pars_vertex:Im,fog_fragment:Pm,fog_pars_fragment:Dm,gradientmap_pars_fragment:Lm,lightmap_pars_fragment:Um,lights_lambert_fragment:Nm,lights_lambert_pars_fragment:Fm,lights_pars_begin:Om,lights_toon_fragment:zm,lights_toon_pars_fragment:km,lights_phong_fragment:Vm,lights_phong_pars_fragment:Gm,lights_physical_fragment:Hm,lights_physical_pars_fragment:Wm,lights_fragment_begin:Xm,lights_fragment_maps:qm,lights_fragment_end:Ym,logdepthbuf_fragment:Zm,logdepthbuf_pars_fragment:Jm,logdepthbuf_pars_vertex:$m,logdepthbuf_vertex:Km,map_fragment:jm,map_pars_fragment:Qm,map_particle_fragment:t1,map_particle_pars_fragment:e1,metalnessmap_fragment:n1,metalnessmap_pars_fragment:i1,morphinstance_vertex:s1,morphcolor_vertex:r1,morphnormal_vertex:o1,morphtarget_pars_vertex:a1,morphtarget_vertex:c1,normal_fragment_begin:l1,normal_fragment_maps:h1,normal_pars_fragment:u1,normal_pars_vertex:f1,normal_vertex:d1,normalmap_pars_fragment:p1,clearcoat_normal_fragment_begin:m1,clearcoat_normal_fragment_maps:g1,clearcoat_pars_fragment:x1,iridescence_pars_fragment:_1,opaque_fragment:y1,packing:v1,premultiplied_alpha_fragment:M1,project_vertex:b1,dithering_fragment:S1,dithering_pars_fragment:T1,roughnessmap_fragment:w1,roughnessmap_pars_fragment:E1,shadowmap_pars_fragment:A1,shadowmap_pars_vertex:C1,shadowmap_vertex:R1,shadowmask_pars_fragment:I1,skinbase_vertex:P1,skinning_pars_vertex:D1,skinning_vertex:L1,skinnormal_vertex:U1,specularmap_fragment:N1,specularmap_pars_fragment:F1,tonemapping_fragment:O1,tonemapping_pars_fragment:B1,transmission_fragment:z1,transmission_pars_fragment:k1,uv_pars_fragment:V1,uv_pars_vertex:G1,uv_vertex:H1,worldpos_vertex:W1,background_vert:X1,background_frag:q1,backgroundCube_vert:Y1,backgroundCube_frag:Z1,cube_vert:J1,cube_frag:$1,depth_vert:K1,depth_frag:j1,distanceRGBA_vert:Q1,distanceRGBA_frag:tg,equirect_vert:eg,equirect_frag:ng,linedashed_vert:ig,linedashed_frag:sg,meshbasic_vert:rg,meshbasic_frag:og,meshlambert_vert:ag,meshlambert_frag:cg,meshmatcap_vert:lg,meshmatcap_frag:hg,meshnormal_vert:ug,meshnormal_frag:fg,meshphong_vert:dg,meshphong_frag:pg,meshphysical_vert:mg,meshphysical_frag:gg,meshtoon_vert:xg,meshtoon_frag:_g,points_vert:yg,points_frag:vg,shadow_vert:Mg,shadow_frag:bg,sprite_vert:Sg,sprite_frag:Tg},re={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new be}},envmap:{envMap:{value:null},envMapRotation:{value:new be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new be},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0},uvTransform:{value:new be}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}}},pi={basic:{uniforms:_n([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:_n([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new ue(0)}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:_n([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:_n([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:_n([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new ue(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:_n([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:_n([re.points,re.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:_n([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:_n([re.common,re.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:_n([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:_n([re.sprite,re.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new be}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distanceRGBA:{uniforms:_n([re.common,re.displacementmap,{referencePosition:{value:new ct},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distanceRGBA_vert,fragmentShader:Se.distanceRGBA_frag},shadow:{uniforms:_n([re.lights,re.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};pi.physical={uniforms:_n([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new be},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new be},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new be},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new be},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new be},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new be}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};var Pc={r:0,b:0,g:0},As=new bn,wg=new Ie;function Eg(i,t,e,n,s,r,o){let a=new ue(0),h=r===!0?0:1,c,u,f=null,p=0,d=null;function m(_){let T=_.isScene===!0?_.background:null;return T&&T.isTexture&&(T=(_.backgroundBlurriness>0?e:t).get(T)),T}l(m,"getBackground");function v(_){let T=!1,D=m(_);D===null?g(a,h):D&&D.isColor&&(g(D,1),T=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}l(v,"render");function x(_,T){let D=m(T);D&&(D.isCubeTexture||D.mapping===oo)?(u===void 0&&(u=new Fe(new ri(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:Es(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(y,M,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:l(function(){return this.uniforms.envMap.value},"get")}),s.update(u)),As.copy(T.backgroundRotation),As.x*=-1,As.y*=-1,As.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),u.material.uniforms.envMap.value=D,u.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(wg.makeRotationFromEuler(As)),u.material.toneMapped=Re.getTransfer(D.colorSpace)!==Le,(f!==D||p!==D.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,f=D,p=D.version,d=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):D&&D.isTexture&&(c===void 0&&(c=new Fe(new on(2,2),new wn({name:"BackgroundMaterial",uniforms:Es(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:l(function(){return this.uniforms.t2D.value},"get")}),s.update(c)),c.material.uniforms.t2D.value=D,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=Re.getTransfer(D.colorSpace)!==Le,D.matrixAutoUpdate===!0&&D.updateMatrix(),c.material.uniforms.uvTransform.value.copy(D.matrix),(f!==D||p!==D.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=D,p=D.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}l(x,"addToRenderList");function g(_,T){_.getRGB(Pc,Jl(i)),n.buffers.color.setClear(Pc.r,Pc.g,Pc.b,T,o)}l(g,"setClear");function C(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return l(C,"dispose"),{getClearColor:l(function(){return a},"getClearColor"),setClearColor:l(function(_,T=1){a.set(_),h=T,g(a,h)},"setClearColor"),getClearAlpha:l(function(){return h},"getClearAlpha"),setClearAlpha:l(function(_){h=_,g(a,h)},"setClearAlpha"),render:v,addToRenderList:x,dispose:C}}l(Eg,"WebGLBackground");function Ag(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(b,P,O,V,Y){let X=!1,tt=f(V,O,P);r!==tt&&(r=tt,c(r.object)),X=d(b,V,O,Y),X&&m(b,V,O,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,T(b,P,O,V),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}l(a,"setup");function h(){return i.createVertexArray()}l(h,"createVertexArrayObject");function c(b){return i.bindVertexArray(b)}l(c,"bindVertexArrayObject");function u(b){return i.deleteVertexArray(b)}l(u,"deleteVertexArrayObject");function f(b,P,O){let V=O.wireframe===!0,Y=n[b.id];Y===void 0&&(Y={},n[b.id]=Y);let X=Y[P.id];X===void 0&&(X={},Y[P.id]=X);let tt=X[V];return tt===void 0&&(tt=p(h()),X[V]=tt),tt}l(f,"getBindingState");function p(b){let P=[],O=[],V=[];for(let Y=0;Y<e;Y++)P[Y]=0,O[Y]=0,V[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:V,object:b,attributes:{},index:null}}l(p,"createBindingState");function d(b,P,O,V){let Y=r.attributes,X=P.attributes,tt=0,Z=O.getAttributes();for(let J in Z)if(Z[J].location>=0){let vt=Y[J],gt=X[J];if(gt===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(gt=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(gt=b.instanceColor)),vt===void 0||vt.attribute!==gt||gt&&vt.data!==gt.data)return!0;tt++}return r.attributesNum!==tt||r.index!==V}l(d,"needsUpdate");function m(b,P,O,V){let Y={},X=P.attributes,tt=0,Z=O.getAttributes();for(let J in Z)if(Z[J].location>=0){let vt=X[J];vt===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(vt=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(vt=b.instanceColor));let gt={};gt.attribute=vt,vt&&vt.data&&(gt.data=vt.data),Y[J]=gt,tt++}r.attributes=Y,r.attributesNum=tt,r.index=V}l(m,"saveCache");function v(){let b=r.newAttributes;for(let P=0,O=b.length;P<O;P++)b[P]=0}l(v,"initAttributes");function x(b){g(b,0)}l(x,"enableAttribute");function g(b,P){let O=r.newAttributes,V=r.enabledAttributes,Y=r.attributeDivisors;O[b]=1,V[b]===0&&(i.enableVertexAttribArray(b),V[b]=1),Y[b]!==P&&(i.vertexAttribDivisor(b,P),Y[b]=P)}l(g,"enableAttributeAndDivisor");function C(){let b=r.newAttributes,P=r.enabledAttributes;for(let O=0,V=P.length;O<V;O++)P[O]!==b[O]&&(i.disableVertexAttribArray(O),P[O]=0)}l(C,"disableUnusedAttributes");function _(b,P,O,V,Y,X,tt){tt===!0?i.vertexAttribIPointer(b,P,O,Y,X):i.vertexAttribPointer(b,P,O,V,Y,X)}l(_,"vertexAttribPointer");function T(b,P,O,V){v();let Y=V.attributes,X=O.getAttributes(),tt=P.defaultAttributeValues;for(let Z in X){let J=X[Z];if(J.location>=0){let ut=Y[Z];if(ut===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(ut=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(ut=b.instanceColor)),ut!==void 0){let vt=ut.normalized,gt=ut.itemSize,Wt=t.get(ut);if(Wt===void 0)continue;let Yt=Wt.buffer,Kt=Wt.type,jt=Wt.bytesPerElement,St=Kt===i.INT||Kt===i.UNSIGNED_INT||ut.gpuType===Ja;if(ut.isInterleavedBufferAttribute){let yt=ut.data,zt=yt.stride,Jt=ut.offset;if(yt.isInstancedInterleavedBuffer){for(let mt=0;mt<J.locationSize;mt++)g(J.location+mt,yt.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let mt=0;mt<J.locationSize;mt++)x(J.location+mt);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let mt=0;mt<J.locationSize;mt++)_(J.location+mt,gt/J.locationSize,Kt,vt,zt*jt,(Jt+gt/J.locationSize*mt)*jt,St)}else{if(ut.isInstancedBufferAttribute){for(let yt=0;yt<J.locationSize;yt++)g(J.location+yt,ut.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let yt=0;yt<J.locationSize;yt++)x(J.location+yt);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let yt=0;yt<J.locationSize;yt++)_(J.location+yt,gt/J.locationSize,Kt,vt,gt*jt,gt/J.locationSize*yt*jt,St)}}else if(tt!==void 0){let vt=tt[Z];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(J.location,vt);break;case 3:i.vertexAttrib3fv(J.location,vt);break;case 4:i.vertexAttrib4fv(J.location,vt);break;default:i.vertexAttrib1fv(J.location,vt)}}}}C()}l(T,"setupVertexAttributes");function D(){I();for(let b in n){let P=n[b];for(let O in P){let V=P[O];for(let Y in V)u(V[Y].object),delete V[Y];delete P[O]}delete n[b]}}l(D,"dispose");function y(b){if(n[b.id]===void 0)return;let P=n[b.id];for(let O in P){let V=P[O];for(let Y in V)u(V[Y].object),delete V[Y];delete P[O]}delete n[b.id]}l(y,"releaseStatesOfGeometry");function M(b){for(let P in n){let O=n[P];if(O[b.id]===void 0)continue;let V=O[b.id];for(let Y in V)u(V[Y].object),delete V[Y];delete O[b.id]}}l(M,"releaseStatesOfProgram");function I(){w(),o=!0,r!==s&&(r=s,c(r.object))}l(I,"reset");function w(){s.geometry=null,s.program=null,s.wireframe=!1}return l(w,"resetDefaultState"),{setup:a,reset:I,resetDefaultState:w,dispose:D,releaseStatesOfGeometry:y,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:x,disableUnusedAttributes:C}}l(Ag,"WebGLBindingStates");function Cg(i,t,e){let n;function s(c){n=c}l(s,"setMode");function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}l(r,"render");function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}l(o,"renderInstances");function a(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let d=0;for(let m=0;m<f;m++)d+=u[m];e.update(d,n,1)}l(a,"renderMultiDraw");function h(c,u,f,p){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],u[m],p[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,p,0,f);let m=0;for(let v=0;v<f;v++)m+=u[v]*p[v];e.update(m,n,1)}}l(h,"renderMultiDrawInstances"),this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=h}l(Cg,"WebGLBufferRenderer");function Rg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}l(r,"getMaxAnisotropy");function o(M){return!(M!==Zn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}l(o,"textureFormatReadable");function a(M){let I=M===ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==ci&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==di&&!I)}l(a,"textureTypeReadable");function h(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}l(h,"getMaxPrecision");let c=e.precision!==void 0?e.precision:"highp",u=h(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=m>0,y=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:x,maxAttributes:g,maxVertexUniforms:C,maxVaryings:_,maxFragmentUniforms:T,vertexTextures:D,maxSamples:y}}l(Rg,"WebGLCapabilities");function Ig(i){let t=this,e=null,n=0,s=!1,r=!1,o=new li,a=new be,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let d=f.length!==0||p||n!==0||s;return s=p,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=u(f,p,0)},this.setState=function(f,p,d){let m=f.clippingPlanes,v=f.clipIntersection,x=f.clipShadows,g=i.get(f);if(!s||m===null||m.length===0||r&&!x)r?u(null):c();else{let C=r?0:n,_=C*4,T=g.clippingState||null;h.value=T,T=u(m,p,_,d);for(let D=0;D!==_;++D)T[D]=e[D];g.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=C}};function c(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}l(c,"resetGlobalState");function u(f,p,d,m){let v=f!==null?f.length:0,x=null;if(v!==0){if(x=h.value,m!==!0||x===null){let g=d+v*4,C=p.matrixWorldInverse;a.getNormalMatrix(C),(x===null||x.length<g)&&(x=new Float32Array(g));for(let _=0,T=d;_!==v;++_,T+=4)o.copy(f[_]).applyMatrix4(C,a),o.normal.toArray(x,T),x[T+3]=o.constant}h.value=x,h.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,x}l(u,"projectPlanes")}l(Ig,"WebGLClipping");function Pg(i){let t=new WeakMap;function e(o,a){return a===qa?o.mapping=Ss:a===Ya&&(o.mapping=Ts),o}l(e,"mapTextureMapping");function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===qa||a===Ya)if(t.has(o)){let h=t.get(o).texture;return e(h,o.mapping)}else{let h=o.image;if(h&&h.height>0){let c=new $o(h.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}l(n,"get");function s(o){let a=o.target;a.removeEventListener("dispose",s);let h=t.get(a);h!==void 0&&(t.delete(a),h.dispose())}l(s,"onTextureDispose");function r(){t=new WeakMap}return l(r,"dispose"),{get:n,dispose:r}}l(Pg,"WebGLCubeMaps");var _r=4,Ad=[.125,.215,.35,.446,.526,.582],Is=20,wu=new bs,Cd=new ue,Eu=null,Au=0,Cu=0,Ru=!1,Rs=(1+Math.sqrt(5))/2,xr=1/Rs,Rd=[new ct(-Rs,xr,0),new ct(Rs,xr,0),new ct(-xr,0,Rs),new ct(xr,0,Rs),new ct(0,Rs,-xr),new ct(0,Rs,xr),new ct(-1,1,-1),new ct(1,1,-1),new ct(-1,1,1),new ct(1,1,1)],Dg=new ct,ku=class ku{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Dg}=r;Eu=this._renderer.getRenderTarget(),Au=this._renderer.getActiveCubeFace(),Cu=this._renderer.getActiveMipmapLevel(),Ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(t,n,s,h,a),e>0&&this._blur(h,0,0,e),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Eu,Au,Cu),this._renderer.xr.enabled=Ru,t.scissorTest=!1,Dc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ss||t.mapping===Ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Eu=this._renderer.getRenderTarget(),Au=this._renderer.getActiveCubeFace(),Cu=this._renderer.getActiveMipmapLevel(),Ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:ji,format:Zn,colorSpace:ds,depthBuffer:!1},s=Id(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Id(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lg(r)),this._blurMaterial=Ug(r,t,e)}return s}_compileMaterial(t){let e=new Fe(this._lodPlanes[0],t);this._renderer.compile(e,wu)}_sceneToCubeUV(t,e,n,s,r){let h=new un(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,d=f.toneMapping;f.getClearColor(Cd),f.toneMapping=Pi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let v=new si({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),x=new Fe(new ri,v),g=!1,C=t.background;C?C.isColor&&(v.color.copy(C),t.background=null,g=!0):(v.color.copy(Cd),g=!0);for(let _=0;_<6;_++){let T=_%3;T===0?(h.up.set(0,c[_],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+u[_],r.y,r.z)):T===1?(h.up.set(0,0,c[_]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+u[_],r.z)):(h.up.set(0,c[_],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+u[_]));let D=this._cubeSize;Dc(s,T*D,_>2?D:0,D,D),f.setRenderTarget(s),g&&f.render(x,h),f.render(t,h)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=d,f.autoClear=p,t.background=C}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ss||t.mapping===Ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Fe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let h=this._cubeSize;Dc(e,0,0,3*h,2*h),n.setRenderTarget(e),n.render(o,wu)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Rd[(s-r-1)%Rd.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let h=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Fe(this._lodPlanes[s],c),p=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Is-1),v=r/m,x=isFinite(r)?1+Math.floor(u*v):Is;x>Is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Is}`);let g=[],C=0;for(let M=0;M<Is;++M){let I=M/v,w=Math.exp(-I*I/2);g.push(w),M===0?C+=w:M<x&&(C+=2*w)}for(let M=0;M<g.length;M++)g[M]=g[M]/C;p.envMap.value=t.texture,p.samples.value=x,p.weights.value=g,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:_}=this;p.dTheta.value=m,p.mipInt.value=_-n;let T=this._sizeLods[s],D=3*T*(s>_-_r?s-_+_r:0),y=4*(this._cubeSize-T);Dc(e,D,y,3*T,2*T),h.setRenderTarget(e),h.render(f,wu)}};l(ku,"PMREMGenerator");var Uc=ku;function Lg(i){let t=[],e=[],n=[],s=i,r=i-_r+1+Ad.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let h=1/a;o>i-_r?h=Ad[o-i+_r-1]:o===0&&(h=0),n.push(h);let c=1/(a-2),u=-c,f=1+c,p=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,m=6,v=3,x=2,g=1,C=new Float32Array(v*m*d),_=new Float32Array(x*m*d),T=new Float32Array(g*m*d);for(let y=0;y<d;y++){let M=y%3*2/3-1,I=y>2?0:-1,w=[M,I,0,M+2/3,I,0,M+2/3,I+1,0,M,I,0,M+2/3,I+1,0,M,I+1,0];C.set(w,v*m*y),_.set(p,x*m*y);let b=[y,y,y,y,y,y];T.set(b,g*m*y)}let D=new Ce;D.setAttribute("position",new Qe(C,v)),D.setAttribute("uv",new Qe(_,x)),D.setAttribute("faceIndex",new Qe(T,g)),t.push(D),s>_r&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}l(Lg,"_createPlanes");function Id(i,t,e){let n=new Xn(i,t,e);return n.texture.mapping=oo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}l(Id,"_createRenderTarget");function Dc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}l(Dc,"_setViewport");function Ug(i,t,e){let n=new Float32Array(Is),s=new ct(0,1,0);return new wn({name:"SphericalGaussianBlur",defines:{n:Is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}l(Ug,"_getBlurShader");function Pd(){return new wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}l(Pd,"_getEquirectMaterial");function Dd(){return new wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}l(Dd,"_getCubemapMaterial");function zu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}l(zu,"_getCommonVertexShader");function Ng(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let h=a.mapping,c=h===qa||h===Ya,u=h===Ss||h===Ts;if(c||u){let f=t.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Uc(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Uc(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}l(n,"get");function s(a){let h=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&h++;return h===c}l(s,"isCubeTextureComplete");function r(a){let h=a.target;h.removeEventListener("dispose",r);let c=t.get(h);c!==void 0&&(t.delete(h),c.dispose())}l(r,"onTextureDispose");function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return l(o,"dispose"),{get:n,dispose:o}}l(Ng,"WebGLCubeUVMaps");function Fg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return l(e,"getExtension"),{has:l(function(n){return e(n)!==null},"has"),init:l(function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},"init"),get:l(function(n){let s=e(n);return s===null&&Qs("THREE.WebGLRenderer: "+n+" extension not supported."),s},"get")}}l(Fg,"WebGLExtensions");function Og(i,t,e,n){let s={},r=new WeakMap;function o(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id];let d=r.get(p);d&&(t.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}l(o,"onGeometryDispose");function a(f,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}l(a,"get");function h(f){let p=f.attributes;for(let d in p)t.update(p[d],i.ARRAY_BUFFER)}l(h,"update");function c(f){let p=[],d=f.index,m=f.attributes.position,v=0;if(d!==null){let C=d.array;v=d.version;for(let _=0,T=C.length;_<T;_+=3){let D=C[_+0],y=C[_+1],M=C[_+2];p.push(D,y,y,M,M,D)}}else if(m!==void 0){let C=m.array;v=m.version;for(let _=0,T=C.length/3-1;_<T;_+=3){let D=_+0,y=_+1,M=_+2;p.push(D,y,y,M,M,D)}}else return;let x=new(Zl(p)?kr:zr)(p,1);x.version=v;let g=r.get(f);g&&t.remove(g),r.set(f,x)}l(c,"updateWireframeAttribute");function u(f){let p=r.get(f);if(p){let d=f.index;d!==null&&p.version<d.version&&c(f)}else c(f);return r.get(f)}return l(u,"getWireframeAttribute"),{get:a,update:h,getWireframeAttribute:u}}l(Og,"WebGLGeometries");function Bg(i,t,e){let n;function s(p){n=p}l(s,"setMode");let r,o;function a(p){r=p.type,o=p.bytesPerElement}l(a,"setIndex");function h(p,d){i.drawElements(n,d,r,p*o),e.update(d,n,1)}l(h,"render");function c(p,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,p*o,m),e.update(d,n,m))}l(c,"renderInstances");function u(p,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,m);let x=0;for(let g=0;g<m;g++)x+=d[g];e.update(x,n,1)}l(u,"renderMultiDraw");function f(p,d,m,v){if(m===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let g=0;g<p.length;g++)c(p[g]/o,d[g],v[g]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,v,0,m);let g=0;for(let C=0;C<m;C++)g+=d[C]*v[C];e.update(g,n,1)}}l(f,"renderMultiDrawInstances"),this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}l(Bg,"WebGLIndexedBufferRenderer");function zg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}l(n,"update");function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return l(s,"reset"),{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}l(zg,"WebGLInfo");function kg(i,t,e){let n=new WeakMap,s=new De;function r(o,a,h){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,p=n.get(a);if(p===void 0||p.count!==f){let w=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",w)};l(w,"disposeTexture"),p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],C=a.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),v===!0&&(_=3);let T=a.attributes.position.count*_,D=1;T>t.maxTextureSize&&(D=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let y=new Float32Array(T*D*4*f),M=new Br(y,T,D,f);M.type=di,M.needsUpdate=!0;let I=_*4;for(let b=0;b<f;b++){let P=x[b],O=g[b],V=C[b],Y=T*D*4*b;for(let X=0;X<P.count;X++){let tt=X*I;d===!0&&(s.fromBufferAttribute(P,X),y[Y+tt+0]=s.x,y[Y+tt+1]=s.y,y[Y+tt+2]=s.z,y[Y+tt+3]=0),m===!0&&(s.fromBufferAttribute(O,X),y[Y+tt+4]=s.x,y[Y+tt+5]=s.y,y[Y+tt+6]=s.z,y[Y+tt+7]=0),v===!0&&(s.fromBufferAttribute(V,X),y[Y+tt+8]=s.x,y[Y+tt+9]=s.y,y[Y+tt+10]=s.z,y[Y+tt+11]=V.itemSize===4?s.w:1)}}p={count:f,texture:M,size:new Qt(T,D)},n.set(a,p),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=a.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",m),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return l(r,"update"),{update:r}}l(kg,"WebGLMorphtargets");function Vg(i,t,e,n){let s=new WeakMap;function r(h){let c=n.render.frame,u=h.geometry,f=t.get(h,u);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",a)===!1&&h.addEventListener("dispose",a),s.get(h)!==c&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,c))),h.isSkinnedMesh){let p=h.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}l(r,"update");function o(){s=new WeakMap}l(o,"dispose");function a(h){let c=h.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return l(a,"onInstancedMeshDispose"),{update:r,dispose:o}}l(Vg,"WebGLObjects");var Kd=new fn,Ld=new ms(1,1),jd=new Br,Qd=new Zo,tp=new Gr,Ud=[],Nd=[],Fd=new Float32Array(16),Od=new Float32Array(9),Bd=new Float32Array(4);function vr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ud[s];if(r===void 0&&(r=new Float32Array(s),Ud[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}l(vr,"flatten");function tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}l(tn,"arraysEqual");function en(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}l(en,"copyArray");function Fc(i,t){let e=Nd[t];e===void 0&&(e=new Int32Array(t),Nd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}l(Fc,"allocTexUnits");function Gg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}l(Gg,"setValueV1f");function Hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2fv(this.addr,t),en(e,t)}}l(Hg,"setValueV2f");function Wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;i.uniform3fv(this.addr,t),en(e,t)}}l(Wg,"setValueV3f");function Xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4fv(this.addr,t),en(e,t)}}l(Xg,"setValueV4f");function qg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Bd.set(n),i.uniformMatrix2fv(this.addr,!1,Bd),en(e,n)}}l(qg,"setValueM2");function Yg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Od.set(n),i.uniformMatrix3fv(this.addr,!1,Od),en(e,n)}}l(Yg,"setValueM3");function Zg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Fd.set(n),i.uniformMatrix4fv(this.addr,!1,Fd),en(e,n)}}l(Zg,"setValueM4");function Jg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}l(Jg,"setValueV1i");function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2iv(this.addr,t),en(e,t)}}l($g,"setValueV2i");function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3iv(this.addr,t),en(e,t)}}l(Kg,"setValueV3i");function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4iv(this.addr,t),en(e,t)}}l(jg,"setValueV4i");function Qg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}l(Qg,"setValueV1ui");function tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2uiv(this.addr,t),en(e,t)}}l(tx,"setValueV2ui");function ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3uiv(this.addr,t),en(e,t)}}l(ex,"setValueV3ui");function nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4uiv(this.addr,t),en(e,t)}}l(nx,"setValueV4ui");function ix(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ld.compareFunction=Xl,r=Ld):r=Kd,e.setTexture2D(t||r,s)}l(ix,"setValueT1");function sx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qd,s)}l(sx,"setValueT3D1");function rx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||tp,s)}l(rx,"setValueT6");function ox(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||jd,s)}l(ox,"setValueT2DArray1");function ax(i){switch(i){case 5126:return Gg;case 35664:return Hg;case 35665:return Wg;case 35666:return Xg;case 35674:return qg;case 35675:return Yg;case 35676:return Zg;case 5124:case 35670:return Jg;case 35667:case 35671:return $g;case 35668:case 35672:return Kg;case 35669:case 35673:return jg;case 5125:return Qg;case 36294:return tx;case 36295:return ex;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return ox}}l(ax,"getSingularSetter");function cx(i,t){i.uniform1fv(this.addr,t)}l(cx,"setValueV1fArray");function lx(i,t){let e=vr(t,this.size,2);i.uniform2fv(this.addr,e)}l(lx,"setValueV2fArray");function hx(i,t){let e=vr(t,this.size,3);i.uniform3fv(this.addr,e)}l(hx,"setValueV3fArray");function ux(i,t){let e=vr(t,this.size,4);i.uniform4fv(this.addr,e)}l(ux,"setValueV4fArray");function fx(i,t){let e=vr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}l(fx,"setValueM2Array");function dx(i,t){let e=vr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}l(dx,"setValueM3Array");function px(i,t){let e=vr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}l(px,"setValueM4Array");function mx(i,t){i.uniform1iv(this.addr,t)}l(mx,"setValueV1iArray");function gx(i,t){i.uniform2iv(this.addr,t)}l(gx,"setValueV2iArray");function xx(i,t){i.uniform3iv(this.addr,t)}l(xx,"setValueV3iArray");function _x(i,t){i.uniform4iv(this.addr,t)}l(_x,"setValueV4iArray");function yx(i,t){i.uniform1uiv(this.addr,t)}l(yx,"setValueV1uiArray");function vx(i,t){i.uniform2uiv(this.addr,t)}l(vx,"setValueV2uiArray");function Mx(i,t){i.uniform3uiv(this.addr,t)}l(Mx,"setValueV3uiArray");function bx(i,t){i.uniform4uiv(this.addr,t)}l(bx,"setValueV4uiArray");function Sx(i,t,e){let n=this.cache,s=t.length,r=Fc(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Kd,r[o])}l(Sx,"setValueT1Array");function Tx(i,t,e){let n=this.cache,s=t.length,r=Fc(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Qd,r[o])}l(Tx,"setValueT3DArray");function wx(i,t,e){let n=this.cache,s=t.length,r=Fc(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||tp,r[o])}l(wx,"setValueT6Array");function Ex(i,t,e){let n=this.cache,s=t.length,r=Fc(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||jd,r[o])}l(Ex,"setValueT2DArrayArray");function Ax(i){switch(i){case 5126:return cx;case 35664:return lx;case 35665:return hx;case 35666:return ux;case 35674:return fx;case 35675:return dx;case 35676:return px;case 5124:case 35670:return mx;case 35667:case 35671:return gx;case 35668:case 35672:return xx;case 35669:case 35673:return _x;case 5125:return yx;case 36294:return vx;case 36295:return Mx;case 36296:return bx;case 35678:case 36198:case 36298:case 36306:case 35682:return Sx;case 35679:case 36299:case 36307:return Tx;case 35680:case 36300:case 36308:case 36293:return wx;case 36289:case 36303:case 36311:case 36292:return Ex}}l(Ax,"getPureArraySetter");var Vu=class Vu{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ax(e.type)}};l(Vu,"SingleUniform");var Pu=Vu,Gu=class Gu{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ax(e.type)}};l(Gu,"PureArrayUniform");var Du=Gu,Hu=class Hu{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}};l(Hu,"StructuredUniform");var Lu=Hu,Iu=/(\w+)(\])?(\[|\.)?/g;function zd(i,t){i.seq.push(t),i.map[t.id]=t}l(zd,"addUniform");function Cx(i,t,e){let n=i.name,s=n.length;for(Iu.lastIndex=0;;){let r=Iu.exec(n),o=Iu.lastIndex,a=r[1],h=r[2]==="]",c=r[3];if(h&&(a=a|0),c===void 0||c==="["&&o+2===s){zd(e,c===void 0?new Pu(a,i,t):new Du(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Lu(a),zd(e,f)),e=f}}}l(Cx,"parseUniform");var Wu=class Wu{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Cx(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],h=n[a.id];h.needsUpdate!==!1&&a.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};l(Wu,"WebGLUniforms");var yr=Wu;function kd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}l(kd,"WebGLShader");var Rx=37297,Ix=0;function Px(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}l(Px,"handleSource");var Vd=new be;function Dx(i){Re._getMatrix(Vd,Re.workingColorSpace,i);let t=`mat3( ${Vd.elements.map(e=>e.toFixed(4))} )`;switch(Re.getTransfer(i)){case Nr:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}l(Dx,"getEncodingComponents");function Gd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Px(i.getShaderSource(t),a)}else return r}l(Gd,"getShaderErrors");function Lx(i,t){let e=Dx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}l(Lx,"getTexelEncodingFunction");function Ux(i,t){let e;switch(t){case ed:e="Linear";break;case nd:e="Reinhard";break;case id:e="Cineon";break;case sd:e="ACESFilmic";break;case od:e="AgX";break;case Xa:e="Neutral";break;case rd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}l(Ux,"getToneMappingFunction");var Lc=new ct;function Nx(){Re.getLuminanceCoefficients(Lc);let i=Lc.x.toFixed(4),t=Lc.y.toFixed(4),e=Lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}l(Nx,"getLuminanceFunction");function Fx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}l(Fx,"generateVertexExtensions");function Ox(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}l(Ox,"generateDefines");function Bx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}l(Bx,"fetchAttributeLocations");function fo(i){return i!==""}l(fo,"filterEmptyLine");function Hd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}l(Hd,"replaceLightNums");function Wd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}l(Wd,"replaceClippingPlaneNums");var zx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uu(i){return i.replace(zx,Vx)}l(Uu,"resolveIncludes");var kx=new Map;function Vx(i,t){let e=Se[t];if(e===void 0){let n=kx.get(t);if(n!==void 0)e=Se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Uu(e)}l(Vx,"includeReplacer");var Gx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xd(i){return i.replace(Gx,Hx)}l(Xd,"unrollLoops");function Hx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}l(Hx,"loopReplacer");function qd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}l(qd,"generatePrecision");function Wx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Dl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Fa?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===hi&&(t="SHADOWMAP_TYPE_VSM"),t}l(Wx,"generateShadowMapTypeDefine");function Xx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ss:case Ts:t="ENVMAP_TYPE_CUBE";break;case oo:t="ENVMAP_TYPE_CUBE_UV";break}return t}l(Xx,"generateEnvMapTypeDefine");function qx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ts&&(t="ENVMAP_MODE_REFRACTION"),t}l(qx,"generateEnvMapModeDefine");function Yx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Wa:t="ENVMAP_BLENDING_MULTIPLY";break;case Qf:t="ENVMAP_BLENDING_MIX";break;case td:t="ENVMAP_BLENDING_ADD";break}return t}l(Yx,"generateEnvMapBlendingDefine");function Zx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}l(Zx,"generateCubeUVSize");function Jx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,h=Wx(e),c=Xx(e),u=qx(e),f=Yx(e),p=Zx(e),d=Fx(e),m=Ox(r),v,x,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(fo).join(`
`),v.length>0&&(v+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(fo).join(`
`),x.length>0&&(x+=`
`)):(v=[qd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),x=[qd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?Se.tonemapping_pars_fragment:"",e.toneMapping!==Pi?Ux("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,Lx("linearToOutputTexel",e.outputColorSpace),Nx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fo).join(`
`)),o=Uu(o),o=Hd(o,e),o=Wd(o,e),a=Uu(a),a=Hd(a,e),a=Wd(a,e),o=Xd(o),a=Xd(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,x=["#define varying in",e.glslVersion===ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let C=g+v+o,_=g+x+a,T,D,y,M=e.index0AttributeName===void 0&&!e.morphTargets&&window.valleyPrep?.take?.(s,C,_);M?[T,D,y]=M:(T=s.createProgram(),D=kd(s,s.VERTEX_SHADER,C),y=kd(s,s.FRAGMENT_SHADER,_),s.attachShader(T,D),s.attachShader(T,y),e.index0AttributeName!==void 0?s.bindAttribLocation(T,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(T,0,"position"),s.linkProgram(T));function I(O){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(T)||"",Y=s.getShaderInfoLog(D)||"",X=s.getShaderInfoLog(y)||"",tt=V.trim(),Z=Y.trim(),J=X.trim(),ut=!0,vt=!0;if(s.getProgramParameter(T,s.LINK_STATUS)===!1)if(ut=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,T,D,y);else{let gt=Gd(s,D,"vertex"),Wt=Gd(s,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(T,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+tt+`
`+gt+`
`+Wt)}else tt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",tt):(Z===""||J==="")&&(vt=!1);vt&&(O.diagnostics={runnable:ut,programLog:tt,vertexShader:{log:Z,prefix:v},fragmentShader:{log:J,prefix:x}})}s.deleteShader(D),s.deleteShader(y),w=new yr(s,T),b=Bx(s,T)}l(I,"onFirstUse");let w;this.getUniforms=function(){return w===void 0&&I(this),w};let b;this.getAttributes=function(){return b===void 0&&I(this),b};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(T,Rx)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(T),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ix++,this.cacheKey=t,this.usedTimes=1,this.program=T,this.vertexShader=D,this.fragmentShader=y,this}l(Jx,"WebGLProgram");var $x=0,Xu=class Xu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Fu(t),e.set(t,n)),n}};l(Xu,"WebGLShaderCache");var Nu=Xu,qu=class qu{constructor(t){this.id=$x++,this.code=t,this.usedTimes=0}};l(qu,"WebGLShaderStage");var Fu=qu;function Kx(i,t,e,n,s,r,o){let a=new nr,h=new Nu,c=new Set,u=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}l(v,"getChannel");function x(w,b,P,O,V){let Y=O.fog,X=V.geometry,tt=w.isMeshStandardMaterial?O.environment:null,Z=(w.isMeshStandardMaterial?e:t).get(w.envMap||tt),J=Z&&Z.mapping===oo?Z.image.height:null,ut=m[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let vt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,gt=vt!==void 0?vt.length:0,Wt=0;X.morphAttributes.position!==void 0&&(Wt=1),X.morphAttributes.normal!==void 0&&(Wt=2),X.morphAttributes.color!==void 0&&(Wt=3);let Yt,Kt,jt,St;if(ut){let ye=pi[ut];Yt=ye.vertexShader,Kt=ye.fragmentShader}else Yt=w.vertexShader,Kt=w.fragmentShader,h.update(w),jt=h.getVertexShaderID(w),St=h.getFragmentShaderID(w);let yt=i.getRenderTarget(),zt=i.state.buffers.depth.getReversed(),Jt=V.isInstancedMesh===!0,mt=V.isBatchedMesh===!0,B=!!w.map,K=!!w.matcap,A=!!Z,W=!!w.aoMap,H=!!w.lightMap,lt=!!w.bumpMap,nt=!!w.normalMap,et=!!w.displacementMap,rt=!!w.emissiveMap,pt=!!w.metalnessMap,Nt=!!w.roughnessMap,Dt=w.anisotropy>0,L=w.clearcoat>0,E=w.dispersion>0,j=w.iridescence>0,xt=w.sheen>0,wt=w.transmission>0,Tt=Dt&&!!w.anisotropyMap,Zt=L&&!!w.clearcoatMap,kt=L&&!!w.clearcoatNormalMap,Gt=L&&!!w.clearcoatRoughnessMap,Vt=j&&!!w.iridescenceMap,Lt=j&&!!w.iridescenceThicknessMap,$t=xt&&!!w.sheenColorMap,st=xt&&!!w.sheenRoughnessMap,Q=!!w.specularMap,q=!!w.specularColorMap,Pt=!!w.specularIntensityMap,F=wt&&!!w.transmissionMap,ht=wt&&!!w.thicknessMap,Ut=!!w.gradientMap,Bt=!!w.alphaMap,Mt=w.alphaTest>0,ot=!!w.alphaHash,Xt=!!w.extensions,ce=Pi;w.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(ce=i.toneMapping);let xe={shaderID:ut,shaderType:w.type,shaderName:w.name,vertexShader:Yt,fragmentShader:Kt,defines:w.defines,customVertexShaderID:jt,customFragmentShaderID:St,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:mt,batchingColor:mt&&V._colorsTexture!==null,instancing:Jt,instancingColor:Jt&&V.instanceColor!==null,instancingMorph:Jt&&V.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:yt===null?i.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:ds,alphaToCoverage:!!w.alphaToCoverage,map:B,matcap:K,envMap:A,envMapMode:A&&Z.mapping,envMapCubeUVHeight:J,aoMap:W,lightMap:H,bumpMap:lt,normalMap:nt,displacementMap:p&&et,emissiveMap:rt,normalMapObjectSpace:nt&&w.normalMapType===hd,normalMapTangentSpace:nt&&w.normalMapType===Rc,metalnessMap:pt,roughnessMap:Nt,anisotropy:Dt,anisotropyMap:Tt,clearcoat:L,clearcoatMap:Zt,clearcoatNormalMap:kt,clearcoatRoughnessMap:Gt,dispersion:E,iridescence:j,iridescenceMap:Vt,iridescenceThicknessMap:Lt,sheen:xt,sheenColorMap:$t,sheenRoughnessMap:st,specularMap:Q,specularColorMap:q,specularIntensityMap:Pt,transmission:wt,transmissionMap:F,thicknessMap:ht,gradientMap:Ut,opaque:w.transparent===!1&&w.blending===us&&w.alphaToCoverage===!1,alphaMap:Bt,alphaTest:Mt,alphaHash:ot,combine:w.combine,mapUv:B&&v(w.map.channel),aoMapUv:W&&v(w.aoMap.channel),lightMapUv:H&&v(w.lightMap.channel),bumpMapUv:lt&&v(w.bumpMap.channel),normalMapUv:nt&&v(w.normalMap.channel),displacementMapUv:et&&v(w.displacementMap.channel),emissiveMapUv:rt&&v(w.emissiveMap.channel),metalnessMapUv:pt&&v(w.metalnessMap.channel),roughnessMapUv:Nt&&v(w.roughnessMap.channel),anisotropyMapUv:Tt&&v(w.anisotropyMap.channel),clearcoatMapUv:Zt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:kt&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Gt&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Vt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:$t&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:st&&v(w.sheenRoughnessMap.channel),specularMapUv:Q&&v(w.specularMap.channel),specularColorMapUv:q&&v(w.specularColorMap.channel),specularIntensityMapUv:Pt&&v(w.specularIntensityMap.channel),transmissionMapUv:F&&v(w.transmissionMap.channel),thicknessMapUv:ht&&v(w.thicknessMap.channel),alphaMapUv:Bt&&v(w.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(nt||Dt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!X.attributes.uv&&(B||Bt),fog:!!Y,useFog:w.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:zt,skinning:V.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Wt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:B&&w.map.isVideoTexture===!0&&Re.getTransfer(w.map.colorSpace)===Le,decodeVideoTextureEmissive:rt&&w.emissiveMap.isVideoTexture===!0&&Re.getTransfer(w.emissiveMap.colorSpace)===Le,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ve,flipSided:w.side===an,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Xt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&w.extensions.multiDraw===!0||mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return xe.vertexUv1s=c.has(1),xe.vertexUv2s=c.has(2),xe.vertexUv3s=c.has(3),c.clear(),xe}l(x,"getParameters");function g(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let P in w.defines)b.push(P),b.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(C(b,w),_(b,w),b.push(i.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}l(g,"getProgramCacheKey");function C(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}l(C,"getProgramCacheKeyParameters");function _(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}l(_,"getProgramCacheKeyBooleans");function T(w){let b=m[w.type],P;if(b){let O=pi[b];P=Md.clone(O.uniforms)}else P=w.uniforms;return P}l(T,"getUniforms");function D(w,b){let P;for(let O=0,V=u.length;O<V;O++){let Y=u[O];if(Y.cacheKey===b){P=Y,++P.usedTimes;break}}return P===void 0&&(P=new Jx(i,b,w,r),u.push(P)),P}l(D,"acquireProgram");function y(w){if(--w.usedTimes===0){let b=u.indexOf(w);u[b]=u[u.length-1],u.pop(),w.destroy()}}l(y,"releaseProgram");function M(w){h.remove(w)}l(M,"releaseShaderCache");function I(){h.dispose()}return l(I,"dispose"),{getParameters:x,getProgramCacheKey:g,getUniforms:T,acquireProgram:D,releaseProgram:y,releaseShaderCache:M,programs:u,dispose:I}}l(Kx,"WebGLPrograms");function jx(){let i=new WeakMap;function t(o){return i.has(o)}l(t,"has");function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}l(e,"get");function n(o){i.delete(o)}l(n,"remove");function s(o,a,h){i.get(o)[a]=h}l(s,"update");function r(){i=new WeakMap}return l(r,"dispose"),{has:t,get:e,remove:n,update:s,dispose:r}}l(jx,"WebGLProperties");function Qx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}l(Qx,"painterSortStable");function Yd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}l(Yd,"reversePainterSortStable");function Zd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}l(r,"init");function o(f,p,d,m,v,x){let g=i[t];return g===void 0?(g={id:f.id,object:f,geometry:p,material:d,groupOrder:m,renderOrder:f.renderOrder,z:v,group:x},i[t]=g):(g.id=f.id,g.object=f,g.geometry=p,g.material=d,g.groupOrder=m,g.renderOrder=f.renderOrder,g.z=v,g.group=x),t++,g}l(o,"getNextRenderItem");function a(f,p,d,m,v,x){let g=o(f,p,d,m,v,x);d.transmission>0?n.push(g):d.transparent===!0?s.push(g):e.push(g)}l(a,"push");function h(f,p,d,m,v,x){let g=o(f,p,d,m,v,x);d.transmission>0?n.unshift(g):d.transparent===!0?s.unshift(g):e.unshift(g)}l(h,"unshift");function c(f,p){e.length>1&&e.sort(f||Qx),n.length>1&&n.sort(p||Yd),s.length>1&&s.sort(p||Yd)}l(c,"sort");function u(){for(let f=t,p=i.length;f<p;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return l(u,"finish"),{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:h,finish:u,sort:c}}l(Zd,"WebGLRenderList");function t2(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Zd,i.set(n,[o])):s>=r.length?(o=new Zd,r.push(o)):o=r[s],o}l(t,"get");function e(){i=new WeakMap}return l(e,"dispose"),{get:t,dispose:e}}l(t2,"WebGLRenderLists");function e2(){let i={};return{get:l(function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new ct,color:new ue};break;case"SpotLight":e={position:new ct,direction:new ct,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new ct,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new ct,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new ct,halfWidth:new ct,halfHeight:new ct};break}return i[t.id]=e,e},"get")}}l(e2,"UniformsCache");function n2(){let i={};return{get:l(function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e},"get")}}l(n2,"ShadowUniformsCache");var i2=0;function s2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}l(s2,"shadowCastingAndTexturingLightsFirst");function r2(i){let t=new e2,e=n2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new ct);let s=new ct,r=new Ie,o=new Ie;function a(c){let u=0,f=0,p=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,m=0,v=0,x=0,g=0,C=0,_=0,T=0,D=0,y=0,M=0;c.sort(s2);for(let w=0,b=c.length;w<b;w++){let P=c[w],O=P.color,V=P.intensity,Y=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=O.r*V,f+=O.g*V,p+=O.b*V;else if(P.isLightProbe){for(let tt=0;tt<9;tt++)n.probe[tt].addScaledVector(P.sh.coefficients[tt],V);M++}else if(P.isDirectionalLight){let tt=t.get(P);if(tt.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,J=e.get(P);J.shadowIntensity=Z.intensity,J.shadowBias=Z.bias,J.shadowNormalBias=Z.normalBias,J.shadowRadius=Z.radius,J.shadowMapSize=Z.mapSize,n.directionalShadow[d]=J,n.directionalShadowMap[d]=X,n.directionalShadowMatrix[d]=P.shadow.matrix,C++}n.directional[d]=tt,d++}else if(P.isSpotLight){let tt=t.get(P);tt.position.setFromMatrixPosition(P.matrixWorld),tt.color.copy(O).multiplyScalar(V),tt.distance=Y,tt.coneCos=Math.cos(P.angle),tt.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),tt.decay=P.decay,n.spot[v]=tt;let Z=P.shadow;if(P.map&&(n.spotLightMap[D]=P.map,D++,Z.updateMatrices(P),P.castShadow&&y++),n.spotLightMatrix[v]=Z.matrix,P.castShadow){let J=e.get(P);J.shadowIntensity=Z.intensity,J.shadowBias=Z.bias,J.shadowNormalBias=Z.normalBias,J.shadowRadius=Z.radius,J.shadowMapSize=Z.mapSize,n.spotShadow[v]=J,n.spotShadowMap[v]=X,T++}v++}else if(P.isRectAreaLight){let tt=t.get(P);tt.color.copy(O).multiplyScalar(V),tt.halfWidth.set(P.width*.5,0,0),tt.halfHeight.set(0,P.height*.5,0),n.rectArea[x]=tt,x++}else if(P.isPointLight){let tt=t.get(P);if(tt.color.copy(P.color).multiplyScalar(P.intensity),tt.distance=P.distance,tt.decay=P.decay,P.castShadow){let Z=P.shadow,J=e.get(P);J.shadowIntensity=Z.intensity,J.shadowBias=Z.bias,J.shadowNormalBias=Z.normalBias,J.shadowRadius=Z.radius,J.shadowMapSize=Z.mapSize,J.shadowCameraNear=Z.camera.near,J.shadowCameraFar=Z.camera.far,n.pointShadow[m]=J,n.pointShadowMap[m]=X,n.pointShadowMatrix[m]=P.shadow.matrix,_++}n.point[m]=tt,m++}else if(P.isHemisphereLight){let tt=t.get(P);tt.skyColor.copy(P.color).multiplyScalar(V),tt.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[g]=tt,g++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=re.LTC_FLOAT_1,n.rectAreaLTC2=re.LTC_FLOAT_2):(n.rectAreaLTC1=re.LTC_HALF_1,n.rectAreaLTC2=re.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=p;let I=n.hash;(I.directionalLength!==d||I.pointLength!==m||I.spotLength!==v||I.rectAreaLength!==x||I.hemiLength!==g||I.numDirectionalShadows!==C||I.numPointShadows!==_||I.numSpotShadows!==T||I.numSpotMaps!==D||I.numLightProbes!==M)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=x,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=C,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=T+D-y,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=M,I.directionalLength=d,I.pointLength=m,I.spotLength=v,I.rectAreaLength=x,I.hemiLength=g,I.numDirectionalShadows=C,I.numPointShadows=_,I.numSpotShadows=T,I.numSpotMaps=D,I.numLightProbes=M,n.version=i2++)}l(a,"setup");function h(c,u){let f=0,p=0,d=0,m=0,v=0,x=u.matrixWorldInverse;for(let g=0,C=c.length;g<C;g++){let _=c[g];if(_.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),f++}else if(_.isSpotLight){let T=n.spot[d];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(x),d++}else if(_.isRectAreaLight){let T=n.rectArea[m];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(x),o.identity(),r.copy(_.matrixWorld),r.premultiply(x),o.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(x),p++}else if(_.isHemisphereLight){let T=n.hemi[v];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(x),v++}}}return l(h,"setupView"),{setup:a,setupView:h,state:n}}l(r2,"WebGLLights");function Jd(i){let t=new r2(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}l(s,"init");function r(u){e.push(u)}l(r,"pushLight");function o(u){n.push(u)}l(o,"pushShadow");function a(){t.setup(e)}l(a,"setupLights");function h(u){t.setupView(e,u)}l(h,"setupLightsView");let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:h,pushLight:r,pushShadow:o}}l(Jd,"WebGLRenderState");function o2(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Jd(i),t.set(s,[a])):r>=o.length?(a=new Jd(i),o.push(a)):a=o[r],a}l(e,"get");function n(){t=new WeakMap}return l(n,"dispose"),{get:e,dispose:n}}l(o2,"WebGLRenderStates");var a2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function l2(i,t,e){let n=new Ji,s=new Qt,r=new Qt,o=new De,a=new ea({depthPacking:ld}),h=new na,c={},u=e.maxTextureSize,f={[wi]:an,[an]:wi,[Ve]:Ve},p=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:a2,fragmentShader:c2}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ce;m.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Fe(m,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dl;let g=this.type;this.render=function(y,M,I){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||y.length===0)return;let w=i.getRenderTarget(),b=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ii),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let V=g!==hi&&this.type===hi,Y=g===hi&&this.type!==hi;for(let X=0,tt=y.length;X<tt;X++){let Z=y[X],J=Z.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let ut=J.getFrameExtents();if(s.multiply(ut),r.copy(J.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ut.x),s.x=r.x*ut.x,J.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ut.y),s.y=r.y*ut.y,J.mapSize.y=r.y)),J.map===null||V===!0||Y===!0){let gt=this.type!==hi?{minFilter:Tn,magFilter:Tn}:{};J.map!==null&&J.map.dispose(),J.map=new Xn(s.x,s.y,gt),J.map.texture.name=Z.name+".shadowMap",J.camera.updateProjectionMatrix()}i.setRenderTarget(J.map),i.clear();let vt=J.getViewportCount();for(let gt=0;gt<vt;gt++){let Wt=J.getViewport(gt);o.set(r.x*Wt.x,r.y*Wt.y,r.x*Wt.z,r.y*Wt.w),O.viewport(o),J.updateMatrices(Z,gt),n=J.getFrustum(),T(M,I,J.camera,Z,this.type)}J.isPointLightShadow!==!0&&this.type===hi&&C(J,I),J.needsUpdate=!1}g=this.type,x.needsUpdate=!1,i.setRenderTarget(w,b,P)};function C(y,M){let I=t.update(v);p.defines.VSM_SAMPLES!==y.blurSamples&&(p.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Xn(s.x,s.y)),p.uniforms.shadow_pass.value=y.map.texture,p.uniforms.resolution.value=y.mapSize,p.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(M,null,I,p,v,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(M,null,I,d,v,null)}l(C,"VSMPass");function _(y,M,I,w){let b=null,P=I.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(P!==void 0)b=P;else if(b=I.isPointLight===!0?h:a,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let O=b.uuid,V=M.uuid,Y=c[O];Y===void 0&&(Y={},c[O]=Y);let X=Y[V];X===void 0&&(X=b.clone(),Y[V]=X,M.addEventListener("dispose",D)),b=X}if(b.visible=M.visible,b.wireframe=M.wireframe,w===hi?b.side=M.shadowSide!==null?M.shadowSide:M.side:b.side=M.shadowSide!==null?M.shadowSide:f[M.side],b.alphaMap=M.alphaMap,b.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,b.map=M.map,b.clipShadows=M.clipShadows,b.clippingPlanes=M.clippingPlanes,b.clipIntersection=M.clipIntersection,b.displacementMap=M.displacementMap,b.displacementScale=M.displacementScale,b.displacementBias=M.displacementBias,b.wireframeLinewidth=M.wireframeLinewidth,b.linewidth=M.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let O=i.properties.get(b);O.light=I}return b}l(_,"getDepthMaterial");function T(y,M,I,w,b){if(y.visible===!1)return;if(y.layers.test(M.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&b===hi)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,y.matrixWorld);let V=t.update(y),Y=y.material;if(Array.isArray(Y)){let X=V.groups;for(let tt=0,Z=X.length;tt<Z;tt++){let J=X[tt],ut=Y[J.materialIndex];if(ut&&ut.visible){let vt=_(y,ut,w,b);y.onBeforeShadow(i,y,M,I,V,vt,J),i.renderBufferDirect(I,null,V,vt,y,J),y.onAfterShadow(i,y,M,I,V,vt,J)}}}else if(Y.visible){let X=_(y,Y,w,b);y.onBeforeShadow(i,y,M,I,V,X,null),i.renderBufferDirect(I,null,V,X,y,null),y.onAfterShadow(i,y,M,I,V,X,null)}}let O=y.children;for(let V=0,Y=O.length;V<Y;V++)T(O[V],M,I,w,b)}l(T,"renderObject");function D(y){y.target.removeEventListener("dispose",D);for(let I in c){let w=c[I],b=y.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}l(D,"onMaterialDispose")}l(l2,"WebGLShadowMap");var h2={[Oa]:Ba,[za]:Ga,[ka]:Ha,[fs]:Va,[Ba]:Oa,[Ga]:za,[Ha]:ka,[Va]:fs};function u2(i,t){function e(){let F=!1,ht=new De,Ut=null,Bt=new De(0,0,0,0);return{setMask:l(function(Mt){Ut!==Mt&&!F&&(i.colorMask(Mt,Mt,Mt,Mt),Ut=Mt)},"setMask"),setLocked:l(function(Mt){F=Mt},"setLocked"),setClear:l(function(Mt,ot,Xt,ce,xe){xe===!0&&(Mt*=ce,ot*=ce,Xt*=ce),ht.set(Mt,ot,Xt,ce),Bt.equals(ht)===!1&&(i.clearColor(Mt,ot,Xt,ce),Bt.copy(ht))},"setClear"),reset:l(function(){F=!1,Ut=null,Bt.set(-1,0,0,0)},"reset")}}l(e,"ColorBuffer");function n(){let F=!1,ht=!1,Ut=null,Bt=null,Mt=null;return{setReversed:l(function(ot){if(ht!==ot){let Xt=t.get("EXT_clip_control");ot?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),ht=ot;let ce=Mt;Mt=null,this.setClear(ce)}},"setReversed"),getReversed:l(function(){return ht},"getReversed"),setTest:l(function(ot){ot?yt(i.DEPTH_TEST):zt(i.DEPTH_TEST)},"setTest"),setMask:l(function(ot){Ut!==ot&&!F&&(i.depthMask(ot),Ut=ot)},"setMask"),setFunc:l(function(ot){if(ht&&(ot=h2[ot]),Bt!==ot){switch(ot){case Oa:i.depthFunc(i.NEVER);break;case Ba:i.depthFunc(i.ALWAYS);break;case za:i.depthFunc(i.LESS);break;case fs:i.depthFunc(i.LEQUAL);break;case ka:i.depthFunc(i.EQUAL);break;case Va:i.depthFunc(i.GEQUAL);break;case Ga:i.depthFunc(i.GREATER);break;case Ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Bt=ot}},"setFunc"),setLocked:l(function(ot){F=ot},"setLocked"),setClear:l(function(ot){Mt!==ot&&(ht&&(ot=1-ot),i.clearDepth(ot),Mt=ot)},"setClear"),reset:l(function(){F=!1,Ut=null,Bt=null,Mt=null,ht=!1},"reset")}}l(n,"DepthBuffer");function s(){let F=!1,ht=null,Ut=null,Bt=null,Mt=null,ot=null,Xt=null,ce=null,xe=null;return{setTest:l(function(ye){F||(ye?yt(i.STENCIL_TEST):zt(i.STENCIL_TEST))},"setTest"),setMask:l(function(ye){ht!==ye&&!F&&(i.stencilMask(ye),ht=ye)},"setMask"),setFunc:l(function(ye,Be,Oe){(Ut!==ye||Bt!==Be||Mt!==Oe)&&(i.stencilFunc(ye,Be,Oe),Ut=ye,Bt=Be,Mt=Oe)},"setFunc"),setOp:l(function(ye,Be,Oe){(ot!==ye||Xt!==Be||ce!==Oe)&&(i.stencilOp(ye,Be,Oe),ot=ye,Xt=Be,ce=Oe)},"setOp"),setLocked:l(function(ye){F=ye},"setLocked"),setClear:l(function(ye){xe!==ye&&(i.clearStencil(ye),xe=ye)},"setClear"),reset:l(function(){F=!1,ht=null,Ut=null,Bt=null,Mt=null,ot=null,Xt=null,ce=null,xe=null},"reset")}}l(s,"StencilBuffer");let r=new e,o=new n,a=new s,h=new WeakMap,c=new WeakMap,u={},f={},p=new WeakMap,d=[],m=null,v=!1,x=null,g=null,C=null,_=null,T=null,D=null,y=null,M=new ue(0,0,0),I=0,w=!1,b=null,P=null,O=null,V=null,Y=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),tt=!1,Z=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(J)[1]),tt=Z>=1):J.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),tt=Z>=2);let ut=null,vt={},gt=i.getParameter(i.SCISSOR_BOX),Wt=i.getParameter(i.VIEWPORT),Yt=new De().fromArray(gt),Kt=new De().fromArray(Wt);function jt(F,ht,Ut,Bt){let Mt=new Uint8Array(4),ot=i.createTexture();i.bindTexture(F,ot),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<Ut;Xt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,Bt,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(ht+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return ot}l(jt,"createTexture");let St={};St[i.TEXTURE_2D]=jt(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=jt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=jt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=jt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),yt(i.DEPTH_TEST),o.setFunc(fs),lt(!1),nt(Pl),yt(i.CULL_FACE),W(Ii);function yt(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}l(yt,"enable");function zt(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}l(zt,"disable");function Jt(F,ht){return f[F]!==ht?(i.bindFramebuffer(F,ht),f[F]=ht,F===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ht),F===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ht),!0):!1}l(Jt,"bindFramebuffer");function mt(F,ht){let Ut=d,Bt=!1;if(F){Ut=p.get(ht),Ut===void 0&&(Ut=[],p.set(ht,Ut));let Mt=F.textures;if(Ut.length!==Mt.length||Ut[0]!==i.COLOR_ATTACHMENT0){for(let ot=0,Xt=Mt.length;ot<Xt;ot++)Ut[ot]=i.COLOR_ATTACHMENT0+ot;Ut.length=Mt.length,Bt=!0}}else Ut[0]!==i.BACK&&(Ut[0]=i.BACK,Bt=!0);Bt&&i.drawBuffers(Ut)}l(mt,"drawBuffers");function B(F){return m!==F?(i.useProgram(F),m=F,!0):!1}l(B,"useProgram");let K={[Zi]:i.FUNC_ADD,[Ff]:i.FUNC_SUBTRACT,[Of]:i.FUNC_REVERSE_SUBTRACT};K[Bf]=i.MIN,K[zf]=i.MAX;let A={[kf]:i.ZERO,[Vf]:i.ONE,[Gf]:i.SRC_COLOR,[Go]:i.SRC_ALPHA,[Zf]:i.SRC_ALPHA_SATURATE,[qf]:i.DST_COLOR,[Wf]:i.DST_ALPHA,[Hf]:i.ONE_MINUS_SRC_COLOR,[Ho]:i.ONE_MINUS_SRC_ALPHA,[Yf]:i.ONE_MINUS_DST_COLOR,[Xf]:i.ONE_MINUS_DST_ALPHA,[Jf]:i.CONSTANT_COLOR,[$f]:i.ONE_MINUS_CONSTANT_COLOR,[Kf]:i.CONSTANT_ALPHA,[jf]:i.ONE_MINUS_CONSTANT_ALPHA};function W(F,ht,Ut,Bt,Mt,ot,Xt,ce,xe,ye){if(F===Ii){v===!0&&(zt(i.BLEND),v=!1);return}if(v===!1&&(yt(i.BLEND),v=!0),F!==Nf){if(F!==x||ye!==w){if((g!==Zi||T!==Zi)&&(i.blendEquation(i.FUNC_ADD),g=Zi,T=Zi),ye)switch(F){case us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ll:i.blendFunc(i.ONE,i.ONE);break;case Ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ll:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ul:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}C=null,_=null,D=null,y=null,M.set(0,0,0),I=0,x=F,w=ye}return}Mt=Mt||ht,ot=ot||Ut,Xt=Xt||Bt,(ht!==g||Mt!==T)&&(i.blendEquationSeparate(K[ht],K[Mt]),g=ht,T=Mt),(Ut!==C||Bt!==_||ot!==D||Xt!==y)&&(i.blendFuncSeparate(A[Ut],A[Bt],A[ot],A[Xt]),C=Ut,_=Bt,D=ot,y=Xt),(ce.equals(M)===!1||xe!==I)&&(i.blendColor(ce.r,ce.g,ce.b,xe),M.copy(ce),I=xe),x=F,w=!1}l(W,"setBlending");function H(F,ht){F.side===Ve?zt(i.CULL_FACE):yt(i.CULL_FACE);let Ut=F.side===an;ht&&(Ut=!Ut),lt(Ut),F.blending===us&&F.transparent===!1?W(Ii):W(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let Bt=F.stencilWrite;a.setTest(Bt),Bt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),rt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):zt(i.SAMPLE_ALPHA_TO_COVERAGE)}l(H,"setMaterial");function lt(F){b!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),b=F)}l(lt,"setFlipSided");function nt(F){F!==Lf?(yt(i.CULL_FACE),F!==P&&(F===Pl?i.cullFace(i.BACK):F===Uf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):zt(i.CULL_FACE),P=F}l(nt,"setCullFace");function et(F){F!==O&&(tt&&i.lineWidth(F),O=F)}l(et,"setLineWidth");function rt(F,ht,Ut){F?(yt(i.POLYGON_OFFSET_FILL),(V!==ht||Y!==Ut)&&(i.polygonOffset(ht,Ut),V=ht,Y=Ut)):zt(i.POLYGON_OFFSET_FILL)}l(rt,"setPolygonOffset");function pt(F){F?yt(i.SCISSOR_TEST):zt(i.SCISSOR_TEST)}l(pt,"setScissorTest");function Nt(F){F===void 0&&(F=i.TEXTURE0+X-1),ut!==F&&(i.activeTexture(F),ut=F)}l(Nt,"activeTexture");function Dt(F,ht,Ut){Ut===void 0&&(ut===null?Ut=i.TEXTURE0+X-1:Ut=ut);let Bt=vt[Ut];Bt===void 0&&(Bt={type:void 0,texture:void 0},vt[Ut]=Bt),(Bt.type!==F||Bt.texture!==ht)&&(ut!==Ut&&(i.activeTexture(Ut),ut=Ut),i.bindTexture(F,ht||St[F]),Bt.type=F,Bt.texture=ht)}l(Dt,"bindTexture");function L(){let F=vt[ut];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}l(L,"unbindTexture");function E(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}l(E,"compressedTexImage2D");function j(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}l(j,"compressedTexImage3D");function xt(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}l(xt,"texSubImage2D");function wt(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}l(wt,"texSubImage3D");function Tt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}l(Tt,"compressedTexSubImage2D");function Zt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}l(Zt,"compressedTexSubImage3D");function kt(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}l(kt,"texStorage2D");function Gt(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}l(Gt,"texStorage3D");function Vt(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}l(Vt,"texImage2D");function Lt(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}l(Lt,"texImage3D");function $t(F){Yt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Yt.copy(F))}l($t,"scissor");function st(F){Kt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Kt.copy(F))}l(st,"viewport");function Q(F,ht){let Ut=c.get(ht);Ut===void 0&&(Ut=new WeakMap,c.set(ht,Ut));let Bt=Ut.get(F);Bt===void 0&&(Bt=i.getUniformBlockIndex(ht,F.name),Ut.set(F,Bt))}l(Q,"updateUBOMapping");function q(F,ht){let Bt=c.get(ht).get(F);h.get(ht)!==Bt&&(i.uniformBlockBinding(ht,Bt,F.__bindingPointIndex),h.set(ht,Bt))}l(q,"uniformBlockBinding");function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ut=null,vt={},f={},p=new WeakMap,d=[],m=null,v=!1,x=null,g=null,C=null,_=null,T=null,D=null,y=null,M=new ue(0,0,0),I=0,w=!1,b=null,P=null,O=null,V=null,Y=null,Yt.set(0,0,i.canvas.width,i.canvas.height),Kt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return l(Pt,"reset"),{buffers:{color:r,depth:o,stencil:a},enable:yt,disable:zt,bindFramebuffer:Jt,drawBuffers:mt,useProgram:B,setBlending:W,setMaterial:H,setFlipSided:lt,setCullFace:nt,setLineWidth:et,setPolygonOffset:rt,setScissorTest:pt,activeTexture:Nt,bindTexture:Dt,unbindTexture:L,compressedTexImage2D:E,compressedTexImage3D:j,texImage2D:Vt,texImage3D:Lt,updateUBOMapping:Q,uniformBlockBinding:q,texStorage2D:kt,texStorage3D:Gt,texSubImage2D:xt,texSubImage3D:wt,compressedTexSubImage2D:Tt,compressedTexSubImage3D:Zt,scissor:$t,viewport:st,reset:Pt}}l(u2,"WebGLState");function f2(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qt,u=new WeakMap,f,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,E){return d?new OffscreenCanvas(L,E):Or("canvas")}l(m,"createCanvas");function v(L,E,j){let xt=1,wt=Dt(L);if((wt.width>j||wt.height>j)&&(xt=j/Math.max(wt.width,wt.height)),xt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Tt=Math.floor(xt*wt.width),Zt=Math.floor(xt*wt.height);f===void 0&&(f=m(Tt,Zt));let kt=E?m(Tt,Zt):f;return kt.width=Tt,kt.height=Zt,kt.getContext("2d").drawImage(L,0,0,Tt,Zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+wt.width+"x"+wt.height+") to ("+Tt+"x"+Zt+")."),kt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+wt.width+"x"+wt.height+")."),L;return L}l(v,"resizeImage");function x(L){return L.generateMipmaps}l(x,"textureNeedsGenerateMipmaps");function g(L){i.generateMipmap(L)}l(g,"generateMipmap");function C(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}l(C,"getTargetType");function _(L,E,j,xt,wt=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Tt=E;if(E===i.RED&&(j===i.FLOAT&&(Tt=i.R32F),j===i.HALF_FLOAT&&(Tt=i.R16F),j===i.UNSIGNED_BYTE&&(Tt=i.R8)),E===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(Tt=i.R8UI),j===i.UNSIGNED_SHORT&&(Tt=i.R16UI),j===i.UNSIGNED_INT&&(Tt=i.R32UI),j===i.BYTE&&(Tt=i.R8I),j===i.SHORT&&(Tt=i.R16I),j===i.INT&&(Tt=i.R32I)),E===i.RG&&(j===i.FLOAT&&(Tt=i.RG32F),j===i.HALF_FLOAT&&(Tt=i.RG16F),j===i.UNSIGNED_BYTE&&(Tt=i.RG8)),E===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(Tt=i.RG8UI),j===i.UNSIGNED_SHORT&&(Tt=i.RG16UI),j===i.UNSIGNED_INT&&(Tt=i.RG32UI),j===i.BYTE&&(Tt=i.RG8I),j===i.SHORT&&(Tt=i.RG16I),j===i.INT&&(Tt=i.RG32I)),E===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(Tt=i.RGB8UI),j===i.UNSIGNED_SHORT&&(Tt=i.RGB16UI),j===i.UNSIGNED_INT&&(Tt=i.RGB32UI),j===i.BYTE&&(Tt=i.RGB8I),j===i.SHORT&&(Tt=i.RGB16I),j===i.INT&&(Tt=i.RGB32I)),E===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(Tt=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(Tt=i.RGBA16UI),j===i.UNSIGNED_INT&&(Tt=i.RGBA32UI),j===i.BYTE&&(Tt=i.RGBA8I),j===i.SHORT&&(Tt=i.RGBA16I),j===i.INT&&(Tt=i.RGBA32I)),E===i.RGB&&(j===i.UNSIGNED_INT_5_9_9_9_REV&&(Tt=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(Tt=i.R11F_G11F_B10F)),E===i.RGBA){let Zt=wt?Nr:Re.getTransfer(xt);j===i.FLOAT&&(Tt=i.RGBA32F),j===i.HALF_FLOAT&&(Tt=i.RGBA16F),j===i.UNSIGNED_BYTE&&(Tt=Zt===Le?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(Tt=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(Tt=i.RGB5_A1)}return(Tt===i.R16F||Tt===i.R32F||Tt===i.RG16F||Tt===i.RG32F||Tt===i.RGBA16F||Tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Tt}l(_,"getInternalFormat");function T(L,E){let j;return L?E===null||E===fi||E===mr?j=i.DEPTH24_STENCIL8:E===di?j=i.DEPTH32F_STENCIL8:E===pr&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===fi||E===mr?j=i.DEPTH_COMPONENT24:E===di?j=i.DEPTH_COMPONENT32F:E===pr&&(j=i.DEPTH_COMPONENT16),j}l(T,"getInternalDepthFormat");function D(L,E){return x(L)===!0||L.isFramebufferTexture&&L.minFilter!==Tn&&L.minFilter!==Un?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}l(D,"getMipLevels");function y(L){let E=L.target;E.removeEventListener("dispose",y),I(E),E.isVideoTexture&&u.delete(E)}l(y,"onTextureDispose");function M(L){let E=L.target;E.removeEventListener("dispose",M),b(E)}l(M,"onRenderTargetDispose");function I(L){let E=n.get(L);if(E.__webglInit===void 0)return;let j=L.source,xt=p.get(j);if(xt){let wt=xt[E.__cacheKey];wt.usedTimes--,wt.usedTimes===0&&w(L),Object.keys(xt).length===0&&p.delete(j)}n.remove(L)}l(I,"deallocateTexture");function w(L){let E=n.get(L);i.deleteTexture(E.__webglTexture);let j=L.source,xt=p.get(j);delete xt[E.__cacheKey],o.memory.textures--}l(w,"deleteTexture");function b(L){let E=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(E.__webglFramebuffer[xt]))for(let wt=0;wt<E.__webglFramebuffer[xt].length;wt++)i.deleteFramebuffer(E.__webglFramebuffer[xt][wt]);else i.deleteFramebuffer(E.__webglFramebuffer[xt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[xt])}else{if(Array.isArray(E.__webglFramebuffer))for(let xt=0;xt<E.__webglFramebuffer.length;xt++)i.deleteFramebuffer(E.__webglFramebuffer[xt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let xt=0;xt<E.__webglColorRenderbuffer.length;xt++)E.__webglColorRenderbuffer[xt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[xt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let j=L.textures;for(let xt=0,wt=j.length;xt<wt;xt++){let Tt=n.get(j[xt]);Tt.__webglTexture&&(i.deleteTexture(Tt.__webglTexture),o.memory.textures--),n.remove(j[xt])}n.remove(L)}l(b,"deallocateRenderTarget");let P=0;function O(){P=0}l(O,"resetTextureUnits");function V(){let L=P;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),P+=1,L}l(V,"allocateTextureUnit");function Y(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}l(Y,"getTextureCacheKey");function X(L,E){let j=n.get(L);if(L.isVideoTexture&&pt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&j.__version!==L.version){let xt=L.image;if(xt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{St(j,L,E);return}}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+E)}l(X,"setTexture2D");function tt(L,E){let j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){St(j,L,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+E)}l(tt,"setTexture2DArray");function Z(L,E){let j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){St(j,L,E);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+E)}l(Z,"setTexture3D");function J(L,E){let j=n.get(L);if(L.version>0&&j.__version!==L.version){yt(j,L,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+E)}l(J,"setTextureCube");let ut={[Wn]:i.REPEAT,[Yi]:i.CLAMP_TO_EDGE,[Wo]:i.MIRRORED_REPEAT},vt={[Tn]:i.NEAREST,[ad]:i.NEAREST_MIPMAP_NEAREST,[ao]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[Za]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},gt={[ud]:i.NEVER,[xd]:i.ALWAYS,[fd]:i.LESS,[Xl]:i.LEQUAL,[dd]:i.EQUAL,[gd]:i.GEQUAL,[pd]:i.GREATER,[md]:i.NOTEQUAL};function Wt(L,E){if(E.type===di&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Un||E.magFilter===Za||E.magFilter===ao||E.magFilter===ui||E.minFilter===Un||E.minFilter===Za||E.minFilter===ao||E.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,ut[E.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ut[E.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ut[E.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,vt[E.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,vt[E.minFilter]),E.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,gt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Tn||E.minFilter!==ao&&E.minFilter!==ui||E.type===di&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}l(Wt,"setTextureParameters");function Yt(L,E){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",y));let xt=E.source,wt=p.get(xt);wt===void 0&&(wt={},p.set(xt,wt));let Tt=Y(E);if(Tt!==L.__cacheKey){wt[Tt]===void 0&&(wt[Tt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),wt[Tt].usedTimes++;let Zt=wt[L.__cacheKey];Zt!==void 0&&(wt[L.__cacheKey].usedTimes--,Zt.usedTimes===0&&w(E)),L.__cacheKey=Tt,L.__webglTexture=wt[Tt].texture}return j}l(Yt,"initTexture");function Kt(L,E,j){return Math.floor(Math.floor(L/j)/E)}l(Kt,"getRow");function jt(L,E,j,xt){let Tt=L.updateRanges;if(Tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,j,xt,E.data);else{Tt.sort((Lt,$t)=>Lt.start-$t.start);let Zt=0;for(let Lt=1;Lt<Tt.length;Lt++){let $t=Tt[Zt],st=Tt[Lt],Q=$t.start+$t.count,q=Kt(st.start,E.width,4),Pt=Kt($t.start,E.width,4);st.start<=Q+1&&q===Pt&&Kt(st.start+st.count-1,E.width,4)===q?$t.count=Math.max($t.count,st.start+st.count-$t.start):(++Zt,Tt[Zt]=st)}Tt.length=Zt+1;let kt=i.getParameter(i.UNPACK_ROW_LENGTH),Gt=i.getParameter(i.UNPACK_SKIP_PIXELS),Vt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Lt=0,$t=Tt.length;Lt<$t;Lt++){let st=Tt[Lt],Q=Math.floor(st.start/4),q=Math.ceil(st.count/4),Pt=Q%E.width,F=Math.floor(Q/E.width),ht=q,Ut=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),e.texSubImage2D(i.TEXTURE_2D,0,Pt,F,ht,Ut,j,xt,E.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,kt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Gt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Vt)}}l(jt,"updateTexture");function St(L,E,j){let xt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(xt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(xt=i.TEXTURE_3D);let wt=Yt(L,E),Tt=E.source;e.bindTexture(xt,L.__webglTexture,i.TEXTURE0+j);let Zt=n.get(Tt);if(Tt.version!==Zt.__version||wt===!0){e.activeTexture(i.TEXTURE0+j);let kt=Re.getPrimaries(Re.workingColorSpace),Gt=E.colorSpace===Di?null:Re.getPrimaries(E.colorSpace),Vt=E.colorSpace===Di||kt===Gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);let Lt=v(E.image,!1,s.maxTextureSize);Lt=Nt(E,Lt);let $t=r.convert(E.format,E.colorSpace),st=r.convert(E.type),Q=_(E.internalFormat,$t,st,E.colorSpace,E.isVideoTexture);Wt(xt,E);let q,Pt=E.mipmaps,F=E.isVideoTexture!==!0,ht=Zt.__version===void 0||wt===!0,Ut=Tt.dataReady,Bt=D(E,Lt);if(E.isDepthTexture)Q=T(E.format===gr,E.type),ht&&(F?e.texStorage2D(i.TEXTURE_2D,1,Q,Lt.width,Lt.height):e.texImage2D(i.TEXTURE_2D,0,Q,Lt.width,Lt.height,0,$t,st,null));else if(E.isDataTexture)if(Pt.length>0){F&&ht&&e.texStorage2D(i.TEXTURE_2D,Bt,Q,Pt[0].width,Pt[0].height);for(let Mt=0,ot=Pt.length;Mt<ot;Mt++)q=Pt[Mt],F?Ut&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,q.width,q.height,$t,st,q.data):e.texImage2D(i.TEXTURE_2D,Mt,Q,q.width,q.height,0,$t,st,q.data);E.generateMipmaps=!1}else F?(ht&&e.texStorage2D(i.TEXTURE_2D,Bt,Q,Lt.width,Lt.height),Ut&&jt(E,Lt,$t,st)):e.texImage2D(i.TEXTURE_2D,0,Q,Lt.width,Lt.height,0,$t,st,Lt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){F&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,Q,Pt[0].width,Pt[0].height,Lt.depth);for(let Mt=0,ot=Pt.length;Mt<ot;Mt++)if(q=Pt[Mt],E.format!==Zn)if($t!==null)if(F){if(Ut)if(E.layerUpdates.size>0){let Xt=Ql(q.width,q.height,E.format,E.type);for(let ce of E.layerUpdates){let xe=q.data.subarray(ce*Xt/q.data.BYTES_PER_ELEMENT,(ce+1)*Xt/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,ce,q.width,q.height,1,$t,xe)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,q.width,q.height,Lt.depth,$t,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,Q,q.width,q.height,Lt.depth,0,q.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?Ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,q.width,q.height,Lt.depth,$t,st,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,Q,q.width,q.height,Lt.depth,0,$t,st,q.data)}else{F&&ht&&e.texStorage2D(i.TEXTURE_2D,Bt,Q,Pt[0].width,Pt[0].height);for(let Mt=0,ot=Pt.length;Mt<ot;Mt++)q=Pt[Mt],E.format!==Zn?$t!==null?F?Ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,q.width,q.height,$t,q.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,Q,q.width,q.height,0,q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?Ut&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,q.width,q.height,$t,st,q.data):e.texImage2D(i.TEXTURE_2D,Mt,Q,q.width,q.height,0,$t,st,q.data)}else if(E.isDataArrayTexture)if(F){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,Q,Lt.width,Lt.height,Lt.depth),Ut)if(E.layerUpdates.size>0){let Mt=Ql(Lt.width,Lt.height,E.format,E.type);for(let ot of E.layerUpdates){let Xt=Lt.data.subarray(ot*Mt/Lt.data.BYTES_PER_ELEMENT,(ot+1)*Mt/Lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,Lt.width,Lt.height,1,$t,st,Xt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Lt.width,Lt.height,Lt.depth,$t,st,Lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,Lt.width,Lt.height,Lt.depth,0,$t,st,Lt.data);else if(E.isData3DTexture)F?(ht&&e.texStorage3D(i.TEXTURE_3D,Bt,Q,Lt.width,Lt.height,Lt.depth),Ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Lt.width,Lt.height,Lt.depth,$t,st,Lt.data)):e.texImage3D(i.TEXTURE_3D,0,Q,Lt.width,Lt.height,Lt.depth,0,$t,st,Lt.data);else if(E.isFramebufferTexture){if(ht)if(F)e.texStorage2D(i.TEXTURE_2D,Bt,Q,Lt.width,Lt.height);else{let Mt=Lt.width,ot=Lt.height;for(let Xt=0;Xt<Bt;Xt++)e.texImage2D(i.TEXTURE_2D,Xt,Q,Mt,ot,0,$t,st,null),Mt>>=1,ot>>=1}}else if(Pt.length>0){if(F&&ht){let Mt=Dt(Pt[0]);e.texStorage2D(i.TEXTURE_2D,Bt,Q,Mt.width,Mt.height)}for(let Mt=0,ot=Pt.length;Mt<ot;Mt++)q=Pt[Mt],F?Ut&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,$t,st,q):e.texImage2D(i.TEXTURE_2D,Mt,Q,$t,st,q);E.generateMipmaps=!1}else if(F){if(ht){let Mt=Dt(Lt);e.texStorage2D(i.TEXTURE_2D,Bt,Q,Mt.width,Mt.height)}Ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,$t,st,Lt)}else e.texImage2D(i.TEXTURE_2D,0,Q,$t,st,Lt);x(E)&&g(xt),Zt.__version=Tt.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}l(St,"uploadTexture");function yt(L,E,j){if(E.image.length!==6)return;let xt=Yt(L,E),wt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+j);let Tt=n.get(wt);if(wt.version!==Tt.__version||xt===!0){e.activeTexture(i.TEXTURE0+j);let Zt=Re.getPrimaries(Re.workingColorSpace),kt=E.colorSpace===Di?null:Re.getPrimaries(E.colorSpace),Gt=E.colorSpace===Di||Zt===kt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let Vt=E.isCompressedTexture||E.image[0].isCompressedTexture,Lt=E.image[0]&&E.image[0].isDataTexture,$t=[];for(let ot=0;ot<6;ot++)!Vt&&!Lt?$t[ot]=v(E.image[ot],!0,s.maxCubemapSize):$t[ot]=Lt?E.image[ot].image:E.image[ot],$t[ot]=Nt(E,$t[ot]);let st=$t[0],Q=r.convert(E.format,E.colorSpace),q=r.convert(E.type),Pt=_(E.internalFormat,Q,q,E.colorSpace),F=E.isVideoTexture!==!0,ht=Tt.__version===void 0||xt===!0,Ut=wt.dataReady,Bt=D(E,st);Wt(i.TEXTURE_CUBE_MAP,E);let Mt;if(Vt){F&&ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,Pt,st.width,st.height);for(let ot=0;ot<6;ot++){Mt=$t[ot].mipmaps;for(let Xt=0;Xt<Mt.length;Xt++){let ce=Mt[Xt];E.format!==Zn?Q!==null?F?Ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Xt,0,0,ce.width,ce.height,Q,ce.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Xt,Pt,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Xt,0,0,ce.width,ce.height,Q,q,ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Xt,Pt,ce.width,ce.height,0,Q,q,ce.data)}}}else{if(Mt=E.mipmaps,F&&ht){Mt.length>0&&Bt++;let ot=Dt($t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,Pt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(Lt){F?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,$t[ot].width,$t[ot].height,Q,q,$t[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Pt,$t[ot].width,$t[ot].height,0,Q,q,$t[ot].data);for(let Xt=0;Xt<Mt.length;Xt++){let xe=Mt[Xt].image[ot].image;F?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Xt+1,0,0,xe.width,xe.height,Q,q,xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Xt+1,Pt,xe.width,xe.height,0,Q,q,xe.data)}}else{F?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Q,q,$t[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Pt,Q,q,$t[ot]);for(let Xt=0;Xt<Mt.length;Xt++){let ce=Mt[Xt];F?Ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Xt+1,0,0,Q,q,ce.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Xt+1,Pt,Q,q,ce.image[ot])}}}x(E)&&g(i.TEXTURE_CUBE_MAP),Tt.__version=wt.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}l(yt,"uploadCubeTexture");function zt(L,E,j,xt,wt,Tt){let Zt=r.convert(j.format,j.colorSpace),kt=r.convert(j.type),Gt=_(j.internalFormat,Zt,kt,j.colorSpace),Vt=n.get(E),Lt=n.get(j);if(Lt.__renderTarget=E,!Vt.__hasExternalTextures){let $t=Math.max(1,E.width>>Tt),st=Math.max(1,E.height>>Tt);wt===i.TEXTURE_3D||wt===i.TEXTURE_2D_ARRAY?e.texImage3D(wt,Tt,Gt,$t,st,E.depth,0,Zt,kt,null):e.texImage2D(wt,Tt,Gt,$t,st,0,Zt,kt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),rt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,wt,Lt.__webglTexture,0,et(E)):(wt===i.TEXTURE_2D||wt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&wt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xt,wt,Lt.__webglTexture,Tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}l(zt,"setupFrameBufferTexture");function Jt(L,E,j){if(i.bindRenderbuffer(i.RENDERBUFFER,L),E.depthBuffer){let xt=E.depthTexture,wt=xt&&xt.isDepthTexture?xt.type:null,Tt=T(E.stencilBuffer,wt),Zt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=et(E);rt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt,Tt,E.width,E.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,Tt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Zt,i.RENDERBUFFER,L)}else{let xt=E.textures;for(let wt=0;wt<xt.length;wt++){let Tt=xt[wt],Zt=r.convert(Tt.format,Tt.colorSpace),kt=r.convert(Tt.type),Gt=_(Tt.internalFormat,Zt,kt,Tt.colorSpace),Vt=et(E);j&&rt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,Gt,E.width,E.height):rt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt,Gt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Gt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}l(Jt,"setupRenderBufferStorage");function mt(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let xt=n.get(E.depthTexture);xt.__renderTarget=E,(!xt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),X(E.depthTexture,0);let wt=xt.__webglTexture,Tt=et(E);if(E.depthTexture.format===Ks)rt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,wt,0,Tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,wt,0);else if(E.depthTexture.format===gr)rt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,wt,0,Tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,wt,0);else throw new Error("Unknown depthTexture format")}l(mt,"setupDepthTexture");function B(L){let E=n.get(L),j=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let xt=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),xt){let wt=l(()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,xt.removeEventListener("dispose",wt)},"disposeEvent");xt.addEventListener("dispose",wt),E.__depthDisposeCallback=wt}E.__boundDepthTexture=xt}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let xt=L.texture.mipmaps;xt&&xt.length>0?mt(E.__webglFramebuffer[0],L):mt(E.__webglFramebuffer,L)}else if(j){E.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[xt]),E.__webglDepthbuffer[xt]===void 0)E.__webglDepthbuffer[xt]=i.createRenderbuffer(),Jt(E.__webglDepthbuffer[xt],L,!1);else{let wt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=E.__webglDepthbuffer[xt];i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,Tt)}}else{let xt=L.texture.mipmaps;if(xt&&xt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Jt(E.__webglDepthbuffer,L,!1);else{let wt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,Tt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}l(B,"setupDepthRenderbuffer");function K(L,E,j){let xt=n.get(L);E!==void 0&&zt(xt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&B(L)}l(K,"rebindTextures");function A(L){let E=L.texture,j=n.get(L),xt=n.get(E);L.addEventListener("dispose",M);let wt=L.textures,Tt=L.isWebGLCubeRenderTarget===!0,Zt=wt.length>1;if(Zt||(xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture()),xt.__version=E.version,o.memory.textures++),Tt){j.__webglFramebuffer=[];for(let kt=0;kt<6;kt++)if(E.mipmaps&&E.mipmaps.length>0){j.__webglFramebuffer[kt]=[];for(let Gt=0;Gt<E.mipmaps.length;Gt++)j.__webglFramebuffer[kt][Gt]=i.createFramebuffer()}else j.__webglFramebuffer[kt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){j.__webglFramebuffer=[];for(let kt=0;kt<E.mipmaps.length;kt++)j.__webglFramebuffer[kt]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Zt)for(let kt=0,Gt=wt.length;kt<Gt;kt++){let Vt=n.get(wt[kt]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&rt(L)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let kt=0;kt<wt.length;kt++){let Gt=wt[kt];j.__webglColorRenderbuffer[kt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[kt]);let Vt=r.convert(Gt.format,Gt.colorSpace),Lt=r.convert(Gt.type),$t=_(Gt.internalFormat,Vt,Lt,Gt.colorSpace,L.isXRRenderTarget===!0),st=et(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,$t,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,j.__webglColorRenderbuffer[kt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),Jt(j.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(i.TEXTURE_CUBE_MAP,xt.__webglTexture),Wt(i.TEXTURE_CUBE_MAP,E);for(let kt=0;kt<6;kt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Gt=0;Gt<E.mipmaps.length;Gt++)zt(j.__webglFramebuffer[kt][Gt],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,Gt);else zt(j.__webglFramebuffer[kt],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0);x(E)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Zt){for(let kt=0,Gt=wt.length;kt<Gt;kt++){let Vt=wt[kt],Lt=n.get(Vt),$t=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&($t=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($t,Lt.__webglTexture),Wt($t,Vt),zt(j.__webglFramebuffer,L,Vt,i.COLOR_ATTACHMENT0+kt,$t,0),x(Vt)&&g($t)}e.unbindTexture()}else{let kt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(kt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(kt,xt.__webglTexture),Wt(kt,E),E.mipmaps&&E.mipmaps.length>0)for(let Gt=0;Gt<E.mipmaps.length;Gt++)zt(j.__webglFramebuffer[Gt],L,E,i.COLOR_ATTACHMENT0,kt,Gt);else zt(j.__webglFramebuffer,L,E,i.COLOR_ATTACHMENT0,kt,0);x(E)&&g(kt),e.unbindTexture()}L.depthBuffer&&B(L)}l(A,"setupRenderTarget");function W(L){let E=L.textures;for(let j=0,xt=E.length;j<xt;j++){let wt=E[j];if(x(wt)){let Tt=C(L),Zt=n.get(wt).__webglTexture;e.bindTexture(Tt,Zt),g(Tt),e.unbindTexture()}}}l(W,"updateRenderTargetMipmap");let H=[],lt=[];function nt(L){if(L.samples>0){if(rt(L)===!1){let E=L.textures,j=L.width,xt=L.height,wt=i.COLOR_BUFFER_BIT,Tt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Zt=n.get(L),kt=E.length>1;if(kt)for(let Vt=0;Vt<E.length;Vt++)e.bindFramebuffer(i.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer);let Gt=L.texture.mipmaps;Gt&&Gt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let Vt=0;Vt<E.length;Vt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(wt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(wt|=i.STENCIL_BUFFER_BIT)),kt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Zt.__webglColorRenderbuffer[Vt]);let Lt=n.get(E[Vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Lt,0)}i.blitFramebuffer(0,0,j,xt,0,0,j,xt,wt,i.NEAREST),h===!0&&(H.length=0,lt.length=0,H.push(i.COLOR_ATTACHMENT0+Vt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(H.push(Tt),lt.push(Tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,lt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,H))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),kt)for(let Vt=0;Vt<E.length;Vt++){e.bindFramebuffer(i.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.RENDERBUFFER,Zt.__webglColorRenderbuffer[Vt]);let Lt=n.get(E[Vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Vt,i.TEXTURE_2D,Lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&h){let E=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}l(nt,"updateMultisampleRenderTarget");function et(L){return Math.min(s.maxSamples,L.samples)}l(et,"getRenderTargetSamples");function rt(L){let E=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}l(rt,"useMultisampledRTT");function pt(L){let E=o.render.frame;u.get(L)!==E&&(u.set(L,E),L.update())}l(pt,"updateVideoTexture");function Nt(L,E){let j=L.colorSpace,xt=L.format,wt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||j!==ds&&j!==Di&&(Re.getTransfer(j)===Le?(xt!==Zn||wt!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),E}l(Nt,"verifyColorSpace");function Dt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}l(Dt,"getDimensions"),this.allocateTextureUnit=V,this.resetTextureUnits=O,this.setTexture2D=X,this.setTexture2DArray=tt,this.setTexture3D=Z,this.setTextureCube=J,this.rebindTextures=K,this.setupRenderTarget=A,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=B,this.setupFrameBufferTexture=zt,this.useMultisampledRTT=rt}l(f2,"WebGLTextures");function d2(i,t){function e(n,s=Di){let r,o=Re.getTransfer(s);if(n===ci)return i.UNSIGNED_BYTE;if(n===$a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ka)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ol)return i.BYTE;if(n===Bl)return i.SHORT;if(n===pr)return i.UNSIGNED_SHORT;if(n===Ja)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===di)return i.FLOAT;if(n===ji)return i.HALF_FLOAT;if(n===Vl)return i.ALPHA;if(n===Gl)return i.RGB;if(n===Zn)return i.RGBA;if(n===Ks)return i.DEPTH_COMPONENT;if(n===gr)return i.DEPTH_STENCIL;if(n===Hl)return i.RED;if(n===ja)return i.RED_INTEGER;if(n===Wl)return i.RG;if(n===Qa)return i.RG_INTEGER;if(n===tc)return i.RGBA_INTEGER;if(n===co||n===lo||n===ho||n===uo)if(o===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ec||n===nc||n===ic||n===sc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rc||n===oc||n===ac)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rc||n===oc)return o===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ac)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===cc||n===lc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===_c||n===yc||n===vc||n===Mc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_c)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mc)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bc||n===Sc||n===Tc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===bc)return o===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wc||n===Ec||n===Ac||n===Cc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return l(e,"convert"),{convert:e}}l(d2,"WebGLUtils");var p2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m2=`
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

}`,Yu=class Yu{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Xr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new wn({vertexShader:p2,fragmentShader:m2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Fe(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}};l(Yu,"WebXRDepthSensing");var Ou=Yu,Zu=class Zu extends Ei{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",h=1,c=null,u=null,f=null,p=null,d=null,m=null,v=typeof XRWebGLBinding<"u",x=new Ou,g={},C=e.getContextAttributes(),_=null,T=null,D=[],y=[],M=new Qt,I=null,w=new un;w.viewport=new De;let b=new un;b.viewport=new De;let P=[w,b],O=new da,V=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(St){let yt=D[St];return yt===void 0&&(yt=new ir,D[St]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(St){let yt=D[St];return yt===void 0&&(yt=new ir,D[St]=yt),yt.getGripSpace()},this.getHand=function(St){let yt=D[St];return yt===void 0&&(yt=new ir,D[St]=yt),yt.getHandSpace()};function X(St){let yt=y.indexOf(St.inputSource);if(yt===-1)return;let zt=D[yt];zt!==void 0&&(zt.update(St.inputSource,St.frame,c||o),zt.dispatchEvent({type:St.type,data:St.inputSource}))}l(X,"onSessionEvent");function tt(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",tt),s.removeEventListener("inputsourceschange",Z);for(let St=0;St<D.length;St++){let yt=y[St];yt!==null&&(y[St]=null,D[St].disconnect(yt))}V=null,Y=null,x.reset();for(let St in g)delete g[St];t.setRenderTarget(_),d=null,p=null,f=null,s=null,T=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}l(tt,"onSessionEnd"),this.setFramebufferScaleFactor=function(St){r=St,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(St){a=St,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(St){c=St},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(St){if(s=St,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",tt),s.addEventListener("inputsourceschange",Z),C.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(M),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let zt=null,Jt=null,mt=null;C.depth&&(mt=C.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,zt=C.stencil?gr:Ks,Jt=C.stencil?mr:fi);let B={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(B),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),T=new Xn(p.textureWidth,p.textureHeight,{format:Zn,type:ci,depthTexture:new ms(p.textureWidth,p.textureHeight,Jt,void 0,void 0,void 0,void 0,void 0,void 0,zt),stencilBuffer:C.stencil,colorSpace:t.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let zt={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,zt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new Xn(d.framebufferWidth,d.framebufferHeight,{format:Zn,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(h),c=null,o=await s.requestReferenceSpace(a),jt.setContext(s),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Z(St){for(let yt=0;yt<St.removed.length;yt++){let zt=St.removed[yt],Jt=y.indexOf(zt);Jt>=0&&(y[Jt]=null,D[Jt].disconnect(zt))}for(let yt=0;yt<St.added.length;yt++){let zt=St.added[yt],Jt=y.indexOf(zt);if(Jt===-1){for(let B=0;B<D.length;B++)if(B>=y.length){y.push(zt),Jt=B;break}else if(y[B]===null){y[B]=zt,Jt=B;break}if(Jt===-1)break}let mt=D[Jt];mt&&mt.connect(zt)}}l(Z,"onInputSourcesChange");let J=new ct,ut=new ct;function vt(St,yt,zt){J.setFromMatrixPosition(yt.matrixWorld),ut.setFromMatrixPosition(zt.matrixWorld);let Jt=J.distanceTo(ut),mt=yt.projectionMatrix.elements,B=zt.projectionMatrix.elements,K=mt[14]/(mt[10]-1),A=mt[14]/(mt[10]+1),W=(mt[9]+1)/mt[5],H=(mt[9]-1)/mt[5],lt=(mt[8]-1)/mt[0],nt=(B[8]+1)/B[0],et=K*lt,rt=K*nt,pt=Jt/(-lt+nt),Nt=pt*-lt;if(yt.matrixWorld.decompose(St.position,St.quaternion,St.scale),St.translateX(Nt),St.translateZ(pt),St.matrixWorld.compose(St.position,St.quaternion,St.scale),St.matrixWorldInverse.copy(St.matrixWorld).invert(),mt[10]===-1)St.projectionMatrix.copy(yt.projectionMatrix),St.projectionMatrixInverse.copy(yt.projectionMatrixInverse);else{let Dt=K+pt,L=A+pt,E=et-Nt,j=rt+(Jt-Nt),xt=W*A/L*Dt,wt=H*A/L*Dt;St.projectionMatrix.makePerspective(E,j,xt,wt,Dt,L),St.projectionMatrixInverse.copy(St.projectionMatrix).invert()}}l(vt,"setProjectionFromUnion");function gt(St,yt){yt===null?St.matrixWorld.copy(St.matrix):St.matrixWorld.multiplyMatrices(yt.matrixWorld,St.matrix),St.matrixWorldInverse.copy(St.matrixWorld).invert()}l(gt,"updateCamera"),this.updateCamera=function(St){if(s===null)return;let yt=St.near,zt=St.far;x.texture!==null&&(x.depthNear>0&&(yt=x.depthNear),x.depthFar>0&&(zt=x.depthFar)),O.near=b.near=w.near=yt,O.far=b.far=w.far=zt,(V!==O.near||Y!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),V=O.near,Y=O.far),O.layers.mask=St.layers.mask|6,w.layers.mask=O.layers.mask&3,b.layers.mask=O.layers.mask&5;let Jt=St.parent,mt=O.cameras;gt(O,Jt);for(let B=0;B<mt.length;B++)gt(mt[B],Jt);mt.length===2?vt(O,w,b):O.projectionMatrix.copy(w.projectionMatrix),Wt(St,O,Jt)};function Wt(St,yt,zt){zt===null?St.matrix.copy(yt.matrixWorld):(St.matrix.copy(zt.matrixWorld),St.matrix.invert(),St.matrix.multiply(yt.matrixWorld)),St.matrix.decompose(St.position,St.quaternion,St.scale),St.updateMatrixWorld(!0),St.projectionMatrix.copy(yt.projectionMatrix),St.projectionMatrixInverse.copy(yt.projectionMatrixInverse),St.isPerspectiveCamera&&(St.fov=js*2*Math.atan(1/St.projectionMatrix.elements[5]),St.zoom=1)}l(Wt,"updateUserCamera"),this.getCamera=function(){return O},this.getFoveation=function(){if(!(p===null&&d===null))return h},this.setFoveation=function(St){h=St,p!==null&&(p.fixedFoveation=St),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=St)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(O)},this.getCameraTexture=function(St){return g[St]};let Yt=null;function Kt(St,yt){if(u=yt.getViewerPose(c||o),m=yt,u!==null){let zt=u.views;d!==null&&(t.setRenderTargetFramebuffer(T,d.framebuffer),t.setRenderTarget(T));let Jt=!1;zt.length!==O.cameras.length&&(O.cameras.length=0,Jt=!0);for(let A=0;A<zt.length;A++){let W=zt[A],H=null;if(d!==null)H=d.getViewport(W);else{let nt=f.getViewSubImage(p,W);H=nt.viewport,A===0&&(t.setRenderTargetTextures(T,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(T))}let lt=P[A];lt===void 0&&(lt=new un,lt.layers.enable(A),lt.viewport=new De,P[A]=lt),lt.matrix.fromArray(W.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(W.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(H.x,H.y,H.width,H.height),A===0&&(O.matrix.copy(lt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Jt===!0&&O.cameras.push(lt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let A=f.getDepthInformation(zt[0]);A&&A.isValid&&A.texture&&x.init(A,s.renderState)}if(mt&&mt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let A=0;A<zt.length;A++){let W=zt[A].camera;if(W){let H=g[W];H||(H=new Xr,g[W]=H);let lt=f.getCameraImage(W);H.sourceTexture=lt}}}}for(let zt=0;zt<D.length;zt++){let Jt=y[zt],mt=D[zt];Jt!==null&&mt!==void 0&&mt.update(Jt,yt,c||o)}Yt&&Yt(St,yt),yt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:yt}),m=null}l(Kt,"onAnimationFrame");let jt=new $d;jt.setAnimationLoop(Kt),this.setAnimationLoop=function(St){Yt=St},this.dispose=function(){}}};l(Zu,"WebXRManager");var Bu=Zu,Cs=new bn,g2=new Ie;function x2(i,t){function e(x,g){x.matrixAutoUpdate===!0&&x.updateMatrix(),g.value.copy(x.matrix)}l(e,"refreshTransformUniform");function n(x,g){g.color.getRGB(x.fogColor.value,Jl(i)),g.isFog?(x.fogNear.value=g.near,x.fogFar.value=g.far):g.isFogExp2&&(x.fogDensity.value=g.density)}l(n,"refreshFogUniforms");function s(x,g,C,_,T){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(x,g):g.isMeshToonMaterial?(r(x,g),f(x,g)):g.isMeshPhongMaterial?(r(x,g),u(x,g)):g.isMeshStandardMaterial?(r(x,g),p(x,g),g.isMeshPhysicalMaterial&&d(x,g,T)):g.isMeshMatcapMaterial?(r(x,g),m(x,g)):g.isMeshDepthMaterial?r(x,g):g.isMeshDistanceMaterial?(r(x,g),v(x,g)):g.isMeshNormalMaterial?r(x,g):g.isLineBasicMaterial?(o(x,g),g.isLineDashedMaterial&&a(x,g)):g.isPointsMaterial?h(x,g,C,_):g.isSpriteMaterial?c(x,g):g.isShadowMaterial?(x.color.value.copy(g.color),x.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}l(s,"refreshMaterialUniforms");function r(x,g){x.opacity.value=g.opacity,g.color&&x.diffuse.value.copy(g.color),g.emissive&&x.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.bumpMap&&(x.bumpMap.value=g.bumpMap,e(g.bumpMap,x.bumpMapTransform),x.bumpScale.value=g.bumpScale,g.side===an&&(x.bumpScale.value*=-1)),g.normalMap&&(x.normalMap.value=g.normalMap,e(g.normalMap,x.normalMapTransform),x.normalScale.value.copy(g.normalScale),g.side===an&&x.normalScale.value.negate()),g.displacementMap&&(x.displacementMap.value=g.displacementMap,e(g.displacementMap,x.displacementMapTransform),x.displacementScale.value=g.displacementScale,x.displacementBias.value=g.displacementBias),g.emissiveMap&&(x.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,x.emissiveMapTransform)),g.specularMap&&(x.specularMap.value=g.specularMap,e(g.specularMap,x.specularMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest);let C=t.get(g),_=C.envMap,T=C.envMapRotation;_&&(x.envMap.value=_,Cs.copy(T),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),x.envMapRotation.value.setFromMatrix4(g2.makeRotationFromEuler(Cs)),x.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=g.reflectivity,x.ior.value=g.ior,x.refractionRatio.value=g.refractionRatio),g.lightMap&&(x.lightMap.value=g.lightMap,x.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,x.lightMapTransform)),g.aoMap&&(x.aoMap.value=g.aoMap,x.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,x.aoMapTransform))}l(r,"refreshUniformsCommon");function o(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform))}l(o,"refreshUniformsLine");function a(x,g){x.dashSize.value=g.dashSize,x.totalSize.value=g.dashSize+g.gapSize,x.scale.value=g.scale}l(a,"refreshUniformsDash");function h(x,g,C,_){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.size.value=g.size*C,x.scale.value=_*.5,g.map&&(x.map.value=g.map,e(g.map,x.uvTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}l(h,"refreshUniformsPoints");function c(x,g){x.diffuse.value.copy(g.color),x.opacity.value=g.opacity,x.rotation.value=g.rotation,g.map&&(x.map.value=g.map,e(g.map,x.mapTransform)),g.alphaMap&&(x.alphaMap.value=g.alphaMap,e(g.alphaMap,x.alphaMapTransform)),g.alphaTest>0&&(x.alphaTest.value=g.alphaTest)}l(c,"refreshUniformsSprites");function u(x,g){x.specular.value.copy(g.specular),x.shininess.value=Math.max(g.shininess,1e-4)}l(u,"refreshUniformsPhong");function f(x,g){g.gradientMap&&(x.gradientMap.value=g.gradientMap)}l(f,"refreshUniformsToon");function p(x,g){x.metalness.value=g.metalness,g.metalnessMap&&(x.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,x.metalnessMapTransform)),x.roughness.value=g.roughness,g.roughnessMap&&(x.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,x.roughnessMapTransform)),g.envMap&&(x.envMapIntensity.value=g.envMapIntensity)}l(p,"refreshUniformsStandard");function d(x,g,C){x.ior.value=g.ior,g.sheen>0&&(x.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),x.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(x.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,x.sheenColorMapTransform)),g.sheenRoughnessMap&&(x.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,x.sheenRoughnessMapTransform))),g.clearcoat>0&&(x.clearcoat.value=g.clearcoat,x.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(x.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,x.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(x.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===an&&x.clearcoatNormalScale.value.negate())),g.dispersion>0&&(x.dispersion.value=g.dispersion),g.iridescence>0&&(x.iridescence.value=g.iridescence,x.iridescenceIOR.value=g.iridescenceIOR,x.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(x.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,x.iridescenceMapTransform)),g.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),g.transmission>0&&(x.transmission.value=g.transmission,x.transmissionSamplerMap.value=C.texture,x.transmissionSamplerSize.value.set(C.width,C.height),g.transmissionMap&&(x.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,x.transmissionMapTransform)),x.thickness.value=g.thickness,g.thicknessMap&&(x.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=g.attenuationDistance,x.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(x.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(x.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=g.specularIntensity,x.specularColor.value.copy(g.specularColor),g.specularColorMap&&(x.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,x.specularColorMapTransform)),g.specularIntensityMap&&(x.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,x.specularIntensityMapTransform))}l(d,"refreshUniformsPhysical");function m(x,g){g.matcap&&(x.matcap.value=g.matcap)}l(m,"refreshUniformsMatcap");function v(x,g){let C=t.get(g).light;x.referencePosition.value.setFromMatrixPosition(C.matrixWorld),x.nearDistance.value=C.shadow.camera.near,x.farDistance.value=C.shadow.camera.far}return l(v,"refreshUniformsDistance"),{refreshFogUniforms:n,refreshMaterialUniforms:s}}l(x2,"WebGLMaterials");function _2(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(C,_){let T=_.program;n.uniformBlockBinding(C,T)}l(h,"bind");function c(C,_){let T=s[C.id];T===void 0&&(m(C),T=u(C),s[C.id]=T,C.addEventListener("dispose",x));let D=_.program;n.updateUBOMapping(C,D);let y=t.render.frame;r[C.id]!==y&&(p(C),r[C.id]=y)}l(c,"update");function u(C){let _=f();C.__bindingPointIndex=_;let T=i.createBuffer(),D=C.__size,y=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,D,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,T),T}l(u,"createBuffer");function f(){for(let C=0;C<a;C++)if(o.indexOf(C)===-1)return o.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}l(f,"allocateBindingPointIndex");function p(C){let _=s[C.id],T=C.uniforms,D=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let y=0,M=T.length;y<M;y++){let I=Array.isArray(T[y])?T[y]:[T[y]];for(let w=0,b=I.length;w<b;w++){let P=I[w];if(d(P,y,w,D)===!0){let O=P.__offset,V=Array.isArray(P.value)?P.value:[P.value],Y=0;for(let X=0;X<V.length;X++){let tt=V[X],Z=v(tt);typeof tt=="number"||typeof tt=="boolean"?(P.__data[0]=tt,i.bufferSubData(i.UNIFORM_BUFFER,O+Y,P.__data)):tt.isMatrix3?(P.__data[0]=tt.elements[0],P.__data[1]=tt.elements[1],P.__data[2]=tt.elements[2],P.__data[3]=0,P.__data[4]=tt.elements[3],P.__data[5]=tt.elements[4],P.__data[6]=tt.elements[5],P.__data[7]=0,P.__data[8]=tt.elements[6],P.__data[9]=tt.elements[7],P.__data[10]=tt.elements[8],P.__data[11]=0):(tt.toArray(P.__data,Y),Y+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}l(p,"updateBufferData");function d(C,_,T,D){let y=C.value,M=_+"_"+T;if(D[M]===void 0)return typeof y=="number"||typeof y=="boolean"?D[M]=y:D[M]=y.clone(),!0;{let I=D[M];if(typeof y=="number"||typeof y=="boolean"){if(I!==y)return D[M]=y,!0}else if(I.equals(y)===!1)return I.copy(y),!0}return!1}l(d,"hasUniformChanged");function m(C){let _=C.uniforms,T=0,D=16;for(let M=0,I=_.length;M<I;M++){let w=Array.isArray(_[M])?_[M]:[_[M]];for(let b=0,P=w.length;b<P;b++){let O=w[b],V=Array.isArray(O.value)?O.value:[O.value];for(let Y=0,X=V.length;Y<X;Y++){let tt=V[Y],Z=v(tt),J=T%D,ut=J%Z.boundary,vt=J+ut;T+=ut,vt!==0&&D-vt<Z.storage&&(T+=D-vt),O.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=T,T+=Z.storage}}}let y=T%D;return y>0&&(T+=D-y),C.__size=T,C.__cache={},this}l(m,"prepareUniformsGroup");function v(C){let _={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(_.boundary=4,_.storage=4):C.isVector2?(_.boundary=8,_.storage=8):C.isVector3||C.isColor?(_.boundary=16,_.storage=12):C.isVector4?(_.boundary=16,_.storage=16):C.isMatrix3?(_.boundary=48,_.storage=48):C.isMatrix4?(_.boundary=64,_.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),_}l(v,"getUniformSize");function x(C){let _=C.target;_.removeEventListener("dispose",x);let T=o.indexOf(_.__bindingPointIndex);o.splice(T,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}l(x,"onUniformsGroupsDispose");function g(){for(let C in s)i.deleteBuffer(s[C]);o=[],s={},r={}}return l(g,"dispose"),{bind:h,update:c,dispose:g}}l(_2,"WebGLUniformsGroups");var Ju=class Ju{constructor(t={}){let{canvas:e=_d(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),v=new Int32Array(4),x=null,g=null,C=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,D=!1;this._outputColorSpace=Je;let y=0,M=0,I=null,w=-1,b=null,P=new De,O=new De,V=null,Y=new ue(0),X=0,tt=e.width,Z=e.height,J=1,ut=null,vt=null,gt=new De(0,0,tt,Z),Wt=new De(0,0,tt,Z),Yt=!1,Kt=new Ji,jt=!1,St=!1,yt=new Ie,zt=new ct,Jt=new De,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},B=!1;function K(){return I===null?J:1}l(K,"getTargetPixelRatio");let A=n;function W(S,U){return e.getContext(S,U)}l(W,"getContext");try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),A===null){let U="webgl2";if(A=W(U,S),A===null)throw W(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let H,lt,nt,et,rt,pt,Nt,Dt,L,E,j,xt,wt,Tt,Zt,kt,Gt,Vt,Lt,$t,st,Q,q,Pt;function F(){H=new Fg(A),H.init(),Q=new d2(A,H),lt=new Rg(A,H,t,Q),nt=new u2(A,H),lt.reversedDepthBuffer&&p&&nt.buffers.depth.setReversed(!0),et=new zg(A),rt=new jx,pt=new f2(A,H,nt,rt,lt,Q,et),Nt=new Pg(T),Dt=new Ng(T),L=new X0(A),q=new Ag(A,L),E=new Og(A,L,et,q),j=new Vg(A,E,L,et),Lt=new kg(A,lt,pt),kt=new Ig(rt),xt=new Kx(T,Nt,Dt,H,lt,q,kt),wt=new x2(T,rt),Tt=new t2,Zt=new o2(H),Vt=new Eg(T,Nt,Dt,nt,j,d,h),Gt=new l2(T,j,lt),Pt=new _2(A,et,lt,nt),$t=new Cg(A,H,et),st=new Bg(A,H,et),et.programs=xt.programs,T.capabilities=lt,T.extensions=H,T.properties=rt,T.renderLists=Tt,T.shadowMap=Gt,T.state=nt,T.info=et}l(F,"initGLContext"),F();let ht=new Bu(T,A);this.xr=ht,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let S=H.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=H.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(S){S!==void 0&&(J=S,this.setSize(tt,Z,!1))},this.getSize=function(S){return S.set(tt,Z)},this.setSize=function(S,U,N=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}tt=S,Z=U,e.width=Math.floor(S*J),e.height=Math.floor(U*J),N===!0&&(e.style.width=S+"px",e.style.height=U+"px"),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(tt*J,Z*J).floor()},this.setDrawingBufferSize=function(S,U,N){tt=S,Z=U,J=N,e.width=Math.floor(S*N),e.height=Math.floor(U*N),this.setViewport(0,0,S,U)},this.getCurrentViewport=function(S){return S.copy(P)},this.getViewport=function(S){return S.copy(gt)},this.setViewport=function(S,U,N,k){S.isVector4?gt.set(S.x,S.y,S.z,S.w):gt.set(S,U,N,k),nt.viewport(P.copy(gt).multiplyScalar(J).round())},this.getScissor=function(S){return S.copy(Wt)},this.setScissor=function(S,U,N,k){S.isVector4?Wt.set(S.x,S.y,S.z,S.w):Wt.set(S,U,N,k),nt.scissor(O.copy(Wt).multiplyScalar(J).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(S){nt.setScissorTest(Yt=S)},this.setOpaqueSort=function(S){ut=S},this.setTransparentSort=function(S){vt=S},this.getClearColor=function(S){return S.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor(...arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,N=!0){let k=0;if(S){let z=!1;if(I!==null){let dt=I.texture.format;z=dt===tc||dt===Qa||dt===ja}if(z){let dt=I.texture.type,bt=dt===ci||dt===fi||dt===pr||dt===mr||dt===$a||dt===Ka,It=Vt.getClearColor(),Et=Vt.getClearAlpha(),Ct=It.r,Ot=It.g,Ht=It.b;bt?(m[0]=Ct,m[1]=Ot,m[2]=Ht,m[3]=Et,A.clearBufferuiv(A.COLOR,0,m)):(v[0]=Ct,v[1]=Ot,v[2]=Ht,v[3]=Et,A.clearBufferiv(A.COLOR,0,v))}else k|=A.COLOR_BUFFER_BIT}U&&(k|=A.DEPTH_BUFFER_BIT),N&&(k|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Vt.dispose(),Tt.dispose(),Zt.dispose(),rt.dispose(),Nt.dispose(),Dt.dispose(),j.dispose(),q.dispose(),Pt.dispose(),xt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Oe),ht.removeEventListener("sessionend",nn),yn.stop()};function Ut(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}l(Ut,"onContextLost");function Bt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let S=et.autoReset,U=Gt.enabled,N=Gt.autoUpdate,k=Gt.needsUpdate,z=Gt.type;F(),et.autoReset=S,Gt.enabled=U,Gt.autoUpdate=N,Gt.needsUpdate=k,Gt.type=z}l(Bt,"onContextRestore");function Mt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}l(Mt,"onContextCreationError");function ot(S){let U=S.target;U.removeEventListener("dispose",ot),Xt(U)}l(ot,"onMaterialDispose");function Xt(S){ce(S),rt.remove(S)}l(Xt,"deallocateMaterial");function ce(S){let U=rt.get(S).programs;U!==void 0&&(U.forEach(function(N){xt.releaseProgram(N)}),S.isShaderMaterial&&xt.releaseShaderCache(S))}l(ce,"releaseMaterialProgramReferences"),this.renderBufferDirect=function(S,U,N,k,z,dt){U===null&&(U=mt);let bt=z.isMesh&&z.matrixWorld.determinant()<0,It=Oi(S,U,N,k,z);nt.setMaterial(k,bt);let Et=N.index,Ct=1;if(k.wireframe===!0){if(Et=E.getWireframeAttribute(N),Et===void 0)return;Ct=2}let Ot=N.drawRange,Ht=N.attributes.position,ee=Ot.start*Ct,ie=(Ot.start+Ot.count)*Ct;dt!==null&&(ee=Math.max(ee,dt.start*Ct),ie=Math.min(ie,(dt.start+dt.count)*Ct)),Et!==null?(ee=Math.max(ee,0),ie=Math.min(ie,Et.count)):Ht!=null&&(ee=Math.max(ee,0),ie=Math.min(ie,Ht.count));let fe=ie-ee;if(fe<0||fe===1/0)return;q.setup(z,k,It,N,Et);let pe,de=$t;if(Et!==null&&(pe=L.get(Et),de=st,de.setIndex(pe)),z.isMesh)k.wireframe===!0?(nt.setLineWidth(k.wireframeLinewidth*K()),de.setMode(A.LINES)):de.setMode(A.TRIANGLES);else if(z.isLine){let te=k.linewidth;te===void 0&&(te=1),nt.setLineWidth(te*K()),z.isLineSegments?de.setMode(A.LINES):z.isLineLoop?de.setMode(A.LINE_LOOP):de.setMode(A.LINE_STRIP)}else z.isPoints?de.setMode(A.POINTS):z.isSprite&&de.setMode(A.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Qs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(H.get("WEBGL_multi_draw"))de.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let te=z._multiDrawStarts,he=z._multiDrawCounts,se=z._multiDrawCount,ve=Et?L.get(Et).bytesPerElement:1,R=rt.get(k).currentProgram.getUniforms();for(let G=0;G<se;G++)R.setValue(A,"_gl_DrawID",G),de.render(te[G]/ve,he[G])}else if(z.isInstancedMesh)de.renderInstances(ee,fe,z.count);else if(N.isInstancedBufferGeometry){let te=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,he=Math.min(N.instanceCount,te);de.renderInstances(ee,fe,he)}else de.render(ee,fe)};function xe(S,U,N){S.transparent===!0&&S.side===Ve&&S.forceSinglePass===!1?(S.side=an,S.needsUpdate=!0,Kn(S,U,N),S.side=wi,S.needsUpdate=!0,Kn(S,U,N),S.side=Ve):Kn(S,U,N)}l(xe,"prepareMaterial"),this.compile=function(S,U,N=null){N===null&&(N=S),g=Zt.get(N),g.init(U),_.push(g),N.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(g.pushLight(z),z.castShadow&&g.pushShadow(z))}),S!==N&&S.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(g.pushLight(z),z.castShadow&&g.pushShadow(z))}),g.setupLights();let k=new Set;return S.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let dt=z.material;if(dt)if(Array.isArray(dt))for(let bt=0;bt<dt.length;bt++){let It=dt[bt];xe(It,N,z),k.add(It)}else xe(dt,N,z),k.add(dt)}),g=_.pop(),k},this.compileAsync=function(S,U,N=null){let k=this.compile(S,U,N);return new Promise(z=>{function dt(){if(k.forEach(function(bt){rt.get(bt).currentProgram.isReady()&&k.delete(bt)}),k.size===0){z(S);return}setTimeout(dt,10)}l(dt,"checkMaterialsReady"),H.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let ye=null;function Be(S){ye&&ye(S)}l(Be,"onAnimationFrame");function Oe(){yn.stop()}l(Oe,"onXRSessionStart");function nn(){yn.start()}l(nn,"onXRSessionEnd");let yn=new $d;yn.setAnimationLoop(Be),typeof self<"u"&&yn.setContext(self),this.setAnimationLoop=function(S){ye=S,ht.setAnimationLoop(S),S===null?yn.stop():yn.start()},ht.addEventListener("sessionstart",Oe),ht.addEventListener("sessionend",nn),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(U),U=ht.getCamera()),S.isScene===!0&&S.onBeforeRender(T,S,U,I),g=Zt.get(S,_.length),g.init(U),_.push(g),yt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Kt.setFromProjectionMatrix(yt,ni,U.reversedDepth),St=this.localClippingEnabled,jt=kt.init(this.clippingPlanes,St),x=Tt.get(S,C.length),x.init(),C.push(x),ht.enabled===!0&&ht.isPresenting===!0){let dt=T.xr.getDepthSensingMesh();dt!==null&&xi(dt,U,-1/0,T.sortObjects)}xi(S,U,0,T.sortObjects),x.finish(),T.sortObjects===!0&&x.sort(ut,vt),B=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,B&&Vt.addToRenderList(x,S),this.info.render.frame++,jt===!0&&kt.beginShadows();let N=g.state.shadowsArray;Gt.render(N,S,U),jt===!0&&kt.endShadows(),this.info.autoReset===!0&&this.info.reset();let k=x.opaque,z=x.transmissive;if(g.setupLights(),U.isArrayCamera){let dt=U.cameras;if(z.length>0)for(let bt=0,It=dt.length;bt<It;bt++){let Et=dt[bt];Ze(k,z,S,Et)}B&&Vt.render(S);for(let bt=0,It=dt.length;bt<It;bt++){let Et=dt[bt];_i(x,S,Et,Et.viewport)}}else z.length>0&&Ze(k,z,S,U),B&&Vt.render(S),_i(x,S,U);I!==null&&M===0&&(pt.updateMultisampleRenderTarget(I),pt.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(T,S,U),q.resetDefaultState(),w=-1,b=null,_.pop(),_.length>0?(g=_[_.length-1],jt===!0&&kt.setGlobalState(T.clippingPlanes,g.state.camera)):g=null,C.pop(),C.length>0?x=C[C.length-1]:x=null};function xi(S,U,N,k){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)N=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)g.pushLight(S),S.castShadow&&g.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Kt.intersectsSprite(S)){k&&Jt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(yt);let bt=j.update(S),It=S.material;It.visible&&x.push(S,bt,It,N,Jt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Kt.intersectsObject(S))){let bt=j.update(S),It=S.material;if(k&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Jt.copy(S.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Jt.copy(bt.boundingSphere.center)),Jt.applyMatrix4(S.matrixWorld).applyMatrix4(yt)),Array.isArray(It)){let Et=bt.groups;for(let Ct=0,Ot=Et.length;Ct<Ot;Ct++){let Ht=Et[Ct],ee=It[Ht.materialIndex];ee&&ee.visible&&x.push(S,bt,ee,N,Jt.z,Ht)}}else It.visible&&x.push(S,bt,It,N,Jt.z,null)}}let dt=S.children;for(let bt=0,It=dt.length;bt<It;bt++)xi(dt[bt],U,N,k)}l(xi,"projectObject");function _i(S,U,N,k){let z=S.opaque,dt=S.transmissive,bt=S.transparent;g.setupLightsView(N),jt===!0&&kt.setGlobalState(T.clippingPlanes,N),k&&nt.viewport(P.copy(k)),z.length>0&&Rn(z,U,N),dt.length>0&&Rn(dt,U,N),bt.length>0&&Rn(bt,U,N),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}l(_i,"renderScene");function Ze(S,U,N,k){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[k.id]===void 0&&(g.state.transmissionRenderTarget[k.id]=new Xn(1,1,{generateMipmaps:!0,type:H.has("EXT_color_buffer_half_float")||H.has("EXT_color_buffer_float")?ji:ci,minFilter:ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Re.workingColorSpace}));let dt=g.state.transmissionRenderTarget[k.id],bt=k.viewport||P;dt.setSize(bt.z*T.transmissionResolutionScale,bt.w*T.transmissionResolutionScale);let It=T.getRenderTarget(),Et=T.getActiveCubeFace(),Ct=T.getActiveMipmapLevel();T.setRenderTarget(dt),T.getClearColor(Y),X=T.getClearAlpha(),X<1&&T.setClearColor(16777215,.5),T.clear(),B&&Vt.render(N);let Ot=T.toneMapping;T.toneMapping=Pi;let Ht=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),g.setupLightsView(k),jt===!0&&kt.setGlobalState(T.clippingPlanes,k),Rn(S,N,k),pt.updateMultisampleRenderTarget(dt),pt.updateRenderTargetMipmap(dt),H.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let ie=0,fe=U.length;ie<fe;ie++){let pe=U[ie],de=pe.object,te=pe.geometry,he=pe.material,se=pe.group;if(he.side===Ve&&de.layers.test(k.layers)){let ve=he.side;he.side=an,he.needsUpdate=!0,$n(de,N,k,te,he,se),he.side=ve,he.needsUpdate=!0,ee=!0}}ee===!0&&(pt.updateMultisampleRenderTarget(dt),pt.updateRenderTargetMipmap(dt))}T.setRenderTarget(It,Et,Ct),T.setClearColor(Y,X),Ht!==void 0&&(k.viewport=Ht),T.toneMapping=Ot}l(Ze,"renderTransmissionPass");function Rn(S,U,N){let k=U.isScene===!0?U.overrideMaterial:null;for(let z=0,dt=S.length;z<dt;z++){let bt=S[z],It=bt.object,Et=bt.geometry,Ct=bt.group,Ot=bt.material;Ot.allowOverride===!0&&k!==null&&(Ot=k),It.layers.test(N.layers)&&$n(It,U,N,Et,Ot,Ct)}}l(Rn,"renderObjects");function $n(S,U,N,k,z,dt){S.onBeforeRender(T,U,N,k,z,dt),S.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(T,U,N,k,S,dt),z.transparent===!0&&z.side===Ve&&z.forceSinglePass===!1?(z.side=an,z.needsUpdate=!0,T.renderBufferDirect(N,U,k,z,S,dt),z.side=wi,z.needsUpdate=!0,T.renderBufferDirect(N,U,k,z,S,dt),z.side=Ve):T.renderBufferDirect(N,U,k,z,S,dt),S.onAfterRender(T,U,N,k,z,dt)}l($n,"renderObject");function Kn(S,U,N){U.isScene!==!0&&(U=mt);let k=rt.get(S),z=g.state.lights,dt=g.state.shadowsArray,bt=z.state.version,It=xt.getParameters(S,z.state,dt,U,N),Et=xt.getProgramCacheKey(It),Ct=k.programs;k.environment=S.isMeshStandardMaterial?U.environment:null,k.fog=U.fog,k.envMap=(S.isMeshStandardMaterial?Dt:Nt).get(S.envMap||k.environment),k.envMapRotation=k.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Ct===void 0&&(S.addEventListener("dispose",ot),Ct=new Map,k.programs=Ct);let Ot=Ct.get(Et);if(Ot!==void 0){if(k.currentProgram===Ot&&k.lightsStateVersion===bt)return Ds(S,It),Ot}else It.uniforms=xt.getUniforms(S),S.onBeforeCompile(It,T),Ot=xt.acquireProgram(It,Et),Ct.set(Et,Ot),k.uniforms=It.uniforms;let Ht=k.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ht.clippingPlanes=kt.uniform),Ds(S,It),k.needsLights=Vn(S),k.lightsStateVersion=bt,k.needsLights&&(Ht.ambientLightColor.value=z.state.ambient,Ht.lightProbe.value=z.state.probe,Ht.directionalLights.value=z.state.directional,Ht.directionalLightShadows.value=z.state.directionalShadow,Ht.spotLights.value=z.state.spot,Ht.spotLightShadows.value=z.state.spotShadow,Ht.rectAreaLights.value=z.state.rectArea,Ht.ltc_1.value=z.state.rectAreaLTC1,Ht.ltc_2.value=z.state.rectAreaLTC2,Ht.pointLights.value=z.state.point,Ht.pointLightShadows.value=z.state.pointShadow,Ht.hemisphereLights.value=z.state.hemi,Ht.directionalShadowMap.value=z.state.directionalShadowMap,Ht.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ht.spotShadowMap.value=z.state.spotShadowMap,Ht.spotLightMatrix.value=z.state.spotLightMatrix,Ht.spotLightMap.value=z.state.spotLightMap,Ht.pointShadowMap.value=z.state.pointShadowMap,Ht.pointShadowMatrix.value=z.state.pointShadowMatrix),k.currentProgram=Ot,k.uniformsList=null,Ot}l(Kn,"getProgram");function $e(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=yr.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}l($e,"getUniformList");function Ds(S,U){let N=rt.get(S);N.outputColorSpace=U.outputColorSpace,N.batching=U.batching,N.batchingColor=U.batchingColor,N.instancing=U.instancing,N.instancingColor=U.instancingColor,N.instancingMorph=U.instancingMorph,N.skinning=U.skinning,N.morphTargets=U.morphTargets,N.morphNormals=U.morphNormals,N.morphColors=U.morphColors,N.morphTargetsCount=U.morphTargetsCount,N.numClippingPlanes=U.numClippingPlanes,N.numIntersection=U.numClipIntersection,N.vertexAlphas=U.vertexAlphas,N.vertexTangents=U.vertexTangents,N.toneMapping=U.toneMapping}l(Ds,"updateCommonMaterialProperties");function Oi(S,U,N,k,z){U.isScene!==!0&&(U=mt),pt.resetTextureUnits();let dt=U.fog,bt=k.isMeshStandardMaterial?U.environment:null,It=I===null?T.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ds,Et=(k.isMeshStandardMaterial?Dt:Nt).get(k.envMap||bt),Ct=k.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,Ot=!!N.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Ht=!!N.morphAttributes.position,ee=!!N.morphAttributes.normal,ie=!!N.morphAttributes.color,fe=Pi;k.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(fe=T.toneMapping);let pe=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,de=pe!==void 0?pe.length:0,te=rt.get(k),he=g.state.lights;if(jt===!0&&(St===!0||S!==b)){let At=S===b&&k.id===w;kt.setState(k,S,At)}let se=!1;k.version===te.__version?(te.needsLights&&te.lightsStateVersion!==he.state.version||te.outputColorSpace!==It||z.isBatchedMesh&&te.batching===!1||!z.isBatchedMesh&&te.batching===!0||z.isBatchedMesh&&te.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&te.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&te.instancing===!1||!z.isInstancedMesh&&te.instancing===!0||z.isSkinnedMesh&&te.skinning===!1||!z.isSkinnedMesh&&te.skinning===!0||z.isInstancedMesh&&te.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&te.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&te.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&te.instancingMorph===!1&&z.morphTexture!==null||te.envMap!==Et||k.fog===!0&&te.fog!==dt||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==kt.numPlanes||te.numIntersection!==kt.numIntersection)||te.vertexAlphas!==Ct||te.vertexTangents!==Ot||te.morphTargets!==Ht||te.morphNormals!==ee||te.morphColors!==ie||te.toneMapping!==fe||te.morphTargetsCount!==de)&&(se=!0):(se=!0,te.__version=k.version);let ve=te.currentProgram;se===!0&&(ve=Kn(k,U,z));let R=!1,G=!1,_t=!1,$=ve.getUniforms(),it=te.uniforms;if(nt.useProgram(ve.program)&&(R=!0,G=!0,_t=!0),k.id!==w&&(w=k.id,G=!0),R||b!==S){nt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),$.setValue(A,"projectionMatrix",S.projectionMatrix),$.setValue(A,"viewMatrix",S.matrixWorldInverse);let qt=$.map.cameraPosition;qt!==void 0&&qt.setValue(A,zt.setFromMatrixPosition(S.matrixWorld)),lt.logarithmicDepthBuffer&&$.setValue(A,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&$.setValue(A,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,G=!0,_t=!0)}if(z.isSkinnedMesh){$.setOptional(A,z,"bindMatrix"),$.setOptional(A,z,"bindMatrixInverse");let At=z.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),$.setValue(A,"boneTexture",At.boneTexture,pt))}z.isBatchedMesh&&($.setOptional(A,z,"batchingTexture"),$.setValue(A,"batchingTexture",z._matricesTexture,pt),$.setOptional(A,z,"batchingIdTexture"),$.setValue(A,"batchingIdTexture",z._indirectTexture,pt),$.setOptional(A,z,"batchingColorTexture"),z._colorsTexture!==null&&$.setValue(A,"batchingColorTexture",z._colorsTexture,pt));let at=N.morphAttributes;if((at.position!==void 0||at.normal!==void 0||at.color!==void 0)&&Lt.update(z,N,ve),(G||te.receiveShadow!==z.receiveShadow)&&(te.receiveShadow=z.receiveShadow,$.setValue(A,"receiveShadow",z.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(it.envMap.value=Et,it.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&U.environment!==null&&(it.envMapIntensity.value=U.environmentIntensity),G&&($.setValue(A,"toneMappingExposure",T.toneMappingExposure),te.needsLights&&Ls(it,_t),dt&&k.fog===!0&&wt.refreshFogUniforms(it,dt),wt.refreshMaterialUniforms(it,k,J,Z,g.state.transmissionRenderTarget[S.id]),yr.upload(A,$e(te),it,pt)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(yr.upload(A,$e(te),it,pt),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&$.setValue(A,"center",z.center),$.setValue(A,"modelViewMatrix",z.modelViewMatrix),$.setValue(A,"normalMatrix",z.normalMatrix),$.setValue(A,"modelMatrix",z.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let At=k.uniformsGroups;for(let qt=0,le=At.length;qt<le;qt++){let Me=At[qt];Pt.update(Me,ve),Pt.bind(Me,ve)}}return ve}l(Oi,"setProgram");function Ls(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}l(Ls,"markUniformsLightsNeedsUpdate");function Vn(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}l(Vn,"materialNeedsLights"),this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,U,N){let k=rt.get(S);k.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),rt.get(S.texture).__webglTexture=U,rt.get(S.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:N,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let N=rt.get(S);N.__webglFramebuffer=U,N.__useDefaultFramebuffer=U===void 0};let Rt=A.createFramebuffer();this.setRenderTarget=function(S,U=0,N=0){I=S,y=U,M=N;let k=!0,z=null,dt=!1,bt=!1;if(S){let Et=rt.get(S);if(Et.__useDefaultFramebuffer!==void 0)nt.bindFramebuffer(A.FRAMEBUFFER,null),k=!1;else if(Et.__webglFramebuffer===void 0)pt.setupRenderTarget(S);else if(Et.__hasExternalTextures)pt.rebindTextures(S,rt.get(S.texture).__webglTexture,rt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ht=S.depthTexture;if(Et.__boundDepthTexture!==Ht){if(Ht!==null&&rt.has(Ht)&&(S.width!==Ht.image.width||S.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(S)}}let Ct=S.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(bt=!0);let Ot=rt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ot[U])?z=Ot[U][N]:z=Ot[U],dt=!0):S.samples>0&&pt.useMultisampledRTT(S)===!1?z=rt.get(S).__webglMultisampledFramebuffer:Array.isArray(Ot)?z=Ot[N]:z=Ot,P.copy(S.viewport),O.copy(S.scissor),V=S.scissorTest}else P.copy(gt).multiplyScalar(J).floor(),O.copy(Wt).multiplyScalar(J).floor(),V=Yt;if(N!==0&&(z=Rt),nt.bindFramebuffer(A.FRAMEBUFFER,z)&&k&&nt.drawBuffers(S,z),nt.viewport(P),nt.scissor(O),nt.setScissorTest(V),dt){let Et=rt.get(S.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+U,Et.__webglTexture,N)}else if(bt){let Et=U;for(let Ct=0;Ct<S.textures.length;Ct++){let Ot=rt.get(S.textures[Ct]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Ct,Ot.__webglTexture,N,Et)}}else if(S!==null&&N!==0){let Et=rt.get(S.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Et.__webglTexture,N)}w=-1},this.readRenderTargetPixels=function(S,U,N,k,z,dt,bt,It=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=rt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&bt!==void 0&&(Et=Et[bt]),Et){nt.bindFramebuffer(A.FRAMEBUFFER,Et);try{let Ct=S.textures[It],Ot=Ct.format,Ht=Ct.type;if(!lt.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!lt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-k&&N>=0&&N<=S.height-z&&(S.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+It),A.readPixels(U,N,k,z,Q.convert(Ot),Q.convert(Ht),dt))}finally{let Ct=I!==null?rt.get(I).__webglFramebuffer:null;nt.bindFramebuffer(A.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(S,U,N,k,z,dt,bt,It=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=rt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&bt!==void 0&&(Et=Et[bt]),Et)if(U>=0&&U<=S.width-k&&N>=0&&N<=S.height-z){nt.bindFramebuffer(A.FRAMEBUFFER,Et);let Ct=S.textures[It],Ot=Ct.format,Ht=Ct.type;if(!lt.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!lt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ee=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,ee),A.bufferData(A.PIXEL_PACK_BUFFER,dt.byteLength,A.STREAM_READ),S.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+It),A.readPixels(U,N,k,z,Q.convert(Ot),Q.convert(Ht),0);let ie=I!==null?rt.get(I).__webglFramebuffer:null;nt.bindFramebuffer(A.FRAMEBUFFER,ie);let fe=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await yd(A,fe,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,ee),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,dt),A.deleteBuffer(ee),A.deleteSync(fe),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,N=0){let k=Math.pow(2,-N),z=Math.floor(S.image.width*k),dt=Math.floor(S.image.height*k),bt=U!==null?U.x:0,It=U!==null?U.y:0;pt.setTexture2D(S,0),A.copyTexSubImage2D(A.TEXTURE_2D,N,0,0,bt,It,z,dt),nt.unbindTexture()};let Ft=A.createFramebuffer(),ft=A.createFramebuffer();this.copyTextureToTexture=function(S,U,N=null,k=null,z=0,dt=null){dt===null&&(z!==0?(Qs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),dt=z,z=0):dt=0);let bt,It,Et,Ct,Ot,Ht,ee,ie,fe,pe=S.isCompressedTexture?S.mipmaps[dt]:S.image;if(N!==null)bt=N.max.x-N.min.x,It=N.max.y-N.min.y,Et=N.isBox3?N.max.z-N.min.z:1,Ct=N.min.x,Ot=N.min.y,Ht=N.isBox3?N.min.z:0;else{let at=Math.pow(2,-z);bt=Math.floor(pe.width*at),It=Math.floor(pe.height*at),S.isDataArrayTexture?Et=pe.depth:S.isData3DTexture?Et=Math.floor(pe.depth*at):Et=1,Ct=0,Ot=0,Ht=0}k!==null?(ee=k.x,ie=k.y,fe=k.z):(ee=0,ie=0,fe=0);let de=Q.convert(U.format),te=Q.convert(U.type),he;U.isData3DTexture?(pt.setTexture3D(U,0),he=A.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(pt.setTexture2DArray(U,0),he=A.TEXTURE_2D_ARRAY):(pt.setTexture2D(U,0),he=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,U.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,U.unpackAlignment);let se=A.getParameter(A.UNPACK_ROW_LENGTH),ve=A.getParameter(A.UNPACK_IMAGE_HEIGHT),R=A.getParameter(A.UNPACK_SKIP_PIXELS),G=A.getParameter(A.UNPACK_SKIP_ROWS),_t=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,pe.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,pe.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ct),A.pixelStorei(A.UNPACK_SKIP_ROWS,Ot),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Ht);let $=S.isDataArrayTexture||S.isData3DTexture,it=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let at=rt.get(S),At=rt.get(U),qt=rt.get(at.__renderTarget),le=rt.get(At.__renderTarget);nt.bindFramebuffer(A.READ_FRAMEBUFFER,qt.__webglFramebuffer),nt.bindFramebuffer(A.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let Me=0;Me<Et;Me++)$&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,rt.get(S).__webglTexture,z,Ht+Me),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,rt.get(U).__webglTexture,dt,fe+Me)),A.blitFramebuffer(Ct,Ot,bt,It,ee,ie,bt,It,A.DEPTH_BUFFER_BIT,A.NEAREST);nt.bindFramebuffer(A.READ_FRAMEBUFFER,null),nt.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(z!==0||S.isRenderTargetTexture||rt.has(S)){let at=rt.get(S),At=rt.get(U);nt.bindFramebuffer(A.READ_FRAMEBUFFER,Ft),nt.bindFramebuffer(A.DRAW_FRAMEBUFFER,ft);for(let qt=0;qt<Et;qt++)$?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,at.__webglTexture,z,Ht+qt):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,at.__webglTexture,z),it?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,At.__webglTexture,dt,fe+qt):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,At.__webglTexture,dt),z!==0?A.blitFramebuffer(Ct,Ot,bt,It,ee,ie,bt,It,A.COLOR_BUFFER_BIT,A.NEAREST):it?A.copyTexSubImage3D(he,dt,ee,ie,fe+qt,Ct,Ot,bt,It):A.copyTexSubImage2D(he,dt,ee,ie,Ct,Ot,bt,It);nt.bindFramebuffer(A.READ_FRAMEBUFFER,null),nt.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else it?S.isDataTexture||S.isData3DTexture?A.texSubImage3D(he,dt,ee,ie,fe,bt,It,Et,de,te,pe.data):U.isCompressedArrayTexture?A.compressedTexSubImage3D(he,dt,ee,ie,fe,bt,It,Et,de,pe.data):A.texSubImage3D(he,dt,ee,ie,fe,bt,It,Et,de,te,pe):S.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,dt,ee,ie,bt,It,de,te,pe.data):S.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,dt,ee,ie,pe.width,pe.height,de,pe.data):A.texSubImage2D(A.TEXTURE_2D,dt,ee,ie,bt,It,de,te,pe);A.pixelStorei(A.UNPACK_ROW_LENGTH,se),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ve),A.pixelStorei(A.UNPACK_SKIP_PIXELS,R),A.pixelStorei(A.UNPACK_SKIP_ROWS,G),A.pixelStorei(A.UNPACK_SKIP_IMAGES,_t),dt===0&&U.generateMipmaps&&A.generateMipmap(he),nt.unbindTexture()},this.initRenderTarget=function(S){rt.get(S).__webglFramebuffer===void 0&&pt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?pt.setTextureCube(S,0):S.isData3DTexture?pt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?pt.setTexture2DArray(S,0):pt.setTexture2D(S,0),nt.unbindTexture()},this.resetState=function(){y=0,M=0,I=null,nt.reset(),q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Re._getDrawingBufferColorSpace(t),e.unpackColorSpace=Re._getUnpackColorSpace()}};l(Ju,"WebGLRenderer");var Nc=Ju;var $u=new URLSearchParams(location.search),v2=["cathedral","bridge","cross","steps","sanctuary","dome","angel","shrine","santiago"],Oc={"concrete.jpg":"art/concrete.webp","earth.jpg":"art/earth.webp","grass.jpg":"art/grass.webp","iron.jpg":"art/iron.webp","marble.jpg":"art/marble.webp","road.jpg":"art/road.webp","roof.jpg":"art/roof.webp","sky.jpg":"art/sky.webp","stone.jpg":"art/stone.webp","wall.jpg":"art/wall.webp"},M2=window.valleyPrep?.compact?"art/quiet-mobile.mp3":"art/a-quiet-prayer.mp3";window.valleyPrep?.step(2);var Ee=matchMedia("(pointer:coarse)").matches||innerWidth<=720||(navigator.deviceMemory||8)<=4,ge=l((i=0,t=0,e=0)=>new ct(i,t,e),"V"),ke=Math.PI*2,Ge=l((i,t,e)=>Math.min(e,Math.max(t,i)),"clamp"),Ue=l((i,t,e)=>{let n=Ge((e-i)/(t-i),0,1);return n*n*(3-2*n)},"smooth"),Ae=l((i,t,e)=>i+(t-i)*e,"mix");function kc(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}l(kc,"random");var ne=l(i=>document.getElementById(i),"$"),Xe=new sr,_e=new un(58,1,.065,1800),Ye=new Nc({canvas:ne("world"),antialias:!Ee||(navigator.deviceMemory||8)>4,alpha:!1,powerPreference:"high-performance"});Ye.shadowMap.enabled=!0;Ye.shadowMap.type=Fa;Ye.shadowMap.autoUpdate=!1;Ye.toneMapping=Xa;Ye.toneMappingExposure=1.045;var ap=[],Vc=l(i=>ap.push(i),"animate"),b2=l(i=>Oc[i]||null,"asset"),Gc={},Ku=new Map;function S2(){let i=Object.keys(Oc).map(async e=>{let n=e.split(".")[0],s=Gc[n]=new fn;s.wrapS=s.wrapT=Wn,s.colorSpace=Je,s.anisotropy=Math.min(Ee?/^(concrete|road|roof)$/.test(n)?4:2:8,Ye.capabilities.getMaxAnisotropy());let r=window.valleyPrep?.images[e];r||(r=new Image,r.src=Oc[e]);try{await r.decode()}catch{let h=r.src;r=new Image,r.src=h;try{await r.decode()}catch{throw Object.assign(new Error("Material unavailable: "+e),{network:!0})}}let o=r,a={wall:[.38,1.74],concrete:[.54,1.47],road:[.9,1.63],roof:[.9,2],iron:[.98,1.55],stone:[.86,1],earth:[.93,1.74],grass:[.85,1.06],marble:[.68,1.05]}[n];if(a||Ee&&n==="sky"){let h=document.createElement("canvas"),c=Ee?Math.min(1,(n==="sky"?2048:1024)/Math.max(r.width,r.height)):1;h.width=Math.round(r.width*c),h.height=Math.round(r.height*c);let u=h.getContext("2d");a&&(u.filter="contrast("+a[0]+") brightness("+a[1]+") saturate("+(n==="iron"?.44:n==="earth"?.51:.34)+")"),u.drawImage(r,0,0,h.width,h.height),o=h}s.image=o,s.needsUpdate=!0}),t=Promise.all(i);return t.catch(()=>{}),{marble:i[Object.keys(Oc).indexOf("marble.jpg")],done:t}}l(S2,"loadMaps");function cn(i,t=1,e=1){let n=i+"_"+t+"_"+e;if(!Ku.has(n)){let s=Gc[i].clone();s.repeat.set(t,e),Ku.set(n,s)}return Ku.get(n)}l(cn,"texture");var Hc=typeof Ee<"u"&&Ee,ju=new Map;function cp(i){let t=new Map;i.updateWorldMatrix(!0,!0);let e=i.matrixWorld.clone().invert();i.traverse(n=>{if(n.userData.independent||!n.isMesh||n.isInstancedMesh||Array.isArray(n.material))return;let s=n.geometry,{position:r,normal:o,uv:a,color:h}=s.attributes,c=n.material,u=null,f="";if(Hc&&c.isMeshStandardMaterial&&!c.map&&!c.transparent&&!c.emissive.getHex()&&!c.emissiveMap&&!c.vertexColors&&!c.normalMap&&!c.roughnessMap&&!c.alphaMap&&c.onBeforeCompile===ii.prototype.onBeforeCompile){u=c.color;let m=[c.side,c.metalness>.1,c.roughness<.5].join(":");if(ju.has(m)||ju.set(m,new On({vertexColors:!0,side:c.side,metalness:c.metalness>.1?.24:0,roughness:c.roughness<.5?.389:.72})),c=ju.get(m),i===En.village){let v=n.matrixWorld.elements;f=v[14]>42?"gate":v[12]<-15?"west":v[12]>15?"east":"court"}}let p=c.uuid+f+"|"+n.castShadow+"|"+n.receiveShadow+"|"+n.renderOrder;t.has(p)||t.set(p,{mat:c,els:[],vs:0,is:0,cs:n.castShadow,rs:n.receiveShadow,order:n.renderOrder,colors:!!h||!!u});let d=t.get(p);d.els.push({m:n,g:s,p:r,n:o,uv:a,color:h,flat:u,matrix:new Ie().multiplyMatrices(e,n.matrixWorld)}),d.vs+=r.count,d.is+=s.index?s.index.count:r.count});for(let{mat:n,els:s,vs:r,is:o,cs:a,rs:h,order:c,colors:u}of t.values()){if(s.length<2)continue;let f=new Ce,p=new Qe(new Float32Array(r*3),3),d=new Qe(new Float32Array(r*3),3),m=new Qe(new Float32Array(r*2),2),v=r>=65535?new Uint32Array(o):new Uint16Array(o),x=u?new Qe(new Float32Array(r*3),3):null,g=0,C=0,_=ge(),T=new be;for(let{m:y,g:M,p:I,n:w,uv:b,color:P,flat:O,matrix:V}of s){T.getNormalMatrix(V);for(let tt=0;tt<I.count;tt++)_.fromBufferAttribute(I,tt).applyMatrix4(V),p.setXYZ(tt+g,_.x,_.y,_.z),w&&(_.fromBufferAttribute(w,tt).applyNormalMatrix(T),d.setXYZ(tt+g,_.x,_.y,_.z)),b&&m.copyAt(tt+g,b,tt),x&&O?x.setXYZ(tt+g,O.r,O.g,O.b):x&&P&&x.copyAt(tt+g,P,tt);let Y=M.index?M.index.count:I.count,X=V.determinant()<0;for(let tt=0;tt<Y;tt++){let Z=X?tt+(tt%3===1?1:tt%3===2?-1:0):tt;v[C++]=g+(M.index?M.index.getX(Z):Z)}g+=I.count,y.removeFromParent()}f.setAttribute("position",p),f.setAttribute("normal",d),f.setAttribute("uv",m),f.setIndex(new Qe(v,1)),x&&f.setAttribute("color",x);let D=new Fe(f,n);D.castShadow=a,D.receiveShadow=h,D.renderOrder=c,i.add(D)}}l(cp,"batch");var lp=[],po=new Map;function T2(i){let t=[];for(let h=-5;h<=5;h++){let c=h*ke/16,u=new Nn;for(let f of[-1.65,1.65])for(let p of[15.54,16.21])for(let d of[.83,4.22])u.expandByPoint(ge(Math.sin(c)*p+f*Math.cos(c),d,Math.cos(c)*p-f*Math.sin(c)));t.push(u)}let e=new Ji,n=new Ie,s=Xe.children.filter(h=>h!==i&&h!==En.church&&!h.isLight&&h.visible),r=[];for(let h of[En.church,i,En.village,En.outskirts,Xe]){h.updateWorldMatrix(!0,!0);for(let c of h.children)c.isMesh&&c.visible&&!c.userData.independent&&(h!==Xe||c.name.startsWith("Gardens "))&&(c.geometry.computeBoundingBox(),r.push([c,c.geometry.boundingBox.clone().applyMatrix4(c.matrixWorld),h===Xe]))}let o=new Nn(ge(-16,.84,-16),ge(16,7.2,16));Vc(()=>{if(Ye.shadowMap.needsUpdate)return;let{x:h,y:c,z:u}=_e.position,f=Math.hypot(h,u);_e.updateMatrixWorld(),e.setFromProjectionMatrix(n.multiplyMatrices(_e.projectionMatrix,_e.matrixWorldInverse));let p=f>15.26||c>6.92||t.some(d=>e.intersectsBox(d));for(let d of s)d.visible=p;for(let[d,m,v]of r)d.visible=(!v||p)&&e.intersectsBox(m);i.visible=e.intersectsBox(o)&&!(c>7.2&&f<15.65)&&f<90,En.outskirts&&(En.outskirts.visible=p&&e.intersectsBox(a))});let a=new Nn().setFromObject(En.outskirts)}l(T2,"limitHiddenScenery");function hp(i,t){lp.push(i);for(let e=Math.floor((i.x-t)/8);e<=Math.floor((i.x+t)/8);e++)for(let n=Math.floor((i.z-t)/8);n<=Math.floor((i.z+t)/8);n++){let s=e*65536+n;po.has(s)||po.set(s,[]),po.get(s).push(i)}}l(hp,"register");function Bc(i,t,e){hp({x:i,z:t,r:e},e+2)}l(Bc,"blockCircle");function Li(i,t,e,n,s=0){hp({x:i,z:t,w:e*.5,d:n*.5,co:Math.cos(s),si:Math.sin(s)},Math.hypot(e,n)*.5+2)}l(Li,"blockBox");function _o(i,t,e=.28){let n=po.get(Math.floor(i/8)*65536+Math.floor(t/8));if(!n)return!1;for(let s of n){let r=i-s.x,o=t-s.z;if(s.r!==void 0){if(r*r+o*o<(s.r+e)**2)return!0}else if(Math.abs(r*s.co-o*s.si)<s.w+e&&Math.abs(r*s.si+o*s.co)<s.d+e)return!0}return!1}l(_o,"occupied");function w2(i,t,e=.3){return Math.abs(i)<32+e&&t>-19-e&&t<57+e||Math.abs(i)<4.8+e&&t>55&&t<169||t>96&&t<128||i>3&&i<18&&t>76&&t<90||_o(i,t,e)}l(w2,"blocked");function ef(i,t){let e=Math.hypot(i,t),n=Math.abs(i),s=Ue(34,76,n),o=-3*Ue(60,94,t);return o+=4.8*Ue(12.5,27,i)*(1-Ue(10,19,Math.abs(t-83))),o+=Math.max(s,Ue(24,87,-t),Ue(167,210,t))*(1.77*Math.sin(i*.062-t*.015)+.8*Math.sin(t*.14+i*.054)+1.6),o+=Math.max(Ue(5,30,n),Ue(167,210,t),Ue(0,20,-t))*Ue(90,340,e)*(14+9*Math.sin(i*.032+t*.004)+8*Math.cos(t*.034)+4*Math.cos(i*.074-t*.067)),Ae(o,-6.6,Ue(97,101,t)*(1-Ue(123,127,t)))}l(ef,"groundRaw");function kn(i,t){if(Math.abs(i)<3.4&&t>=95&&t<=129)return-3;let e=Math.hypot(i,t);return e<18.95?Math.min(5,Math.ceil((18.95-e)/.36))*.18:Math.max(ef(i,t),En.villageFloor?.(i,t)??-1/0)}l(kn,"ground");function Cn(i,t){return Math.abs(i)>83||t<-87||t>165||t>97.5&&t<126.5&&Math.abs(i)>2.68?!1:!_o(i,t,.26)}l(Cn,"canWalk");var En={scene:Xe,ground:kn,groundRaw:ef,blocked:w2,blockCircle:Bc,blockBox:Li,asset:b2,texture:cn,animate:Vc,random:kc,batch:cp},E2=new On({vertexColors:!0,roughness:.69,side:Ve});function ep(i,t,e){let n=[],s=[],r=[],o=new Map,a=null,h=!1,c=ge(),u=new ue;function f(g,C,_,T,D=1,y=0){if(o.has(g)||o.set(g,new ue(g)),u.copy(o.get(g)),y&&(u.g*=1-y,u.b*=1-.67*y),h){let M=.5+.5*Math.sin((C*7231+_*4353+T*1761)*128.4);D*=.9+.18*M,M<.075&&_<.48&&u.lerp(new ue(14342085),.46)}c.set(C,_,T),a&&c.applyMatrix4(a),n.push(c.x,c.y,c.z),r.push(D*u.r,D*u.g,D*u.b)}l(f,"point");function p(g,C,_,T,D=!0){let y=n.length/3,M=D?C:C+1;for(let I=0;I<=_;I++)for(let w=0;w<M;w++){let b=y+I*M+w,P=y+I*M+(w+1)%M;f(g,...T(w/C,I/_,w,I)),w<C&&I<_&&s.push(b,P,b+M,P,P+M,b+M)}}l(p,"sheet");function d(g,C,_,T,D,y,M,I=0,w=e?9:6,b=e?6:4,P=0){e||(w=Math.min(w,5),b=Math.min(b,3));let O=Math.sin(I),V=Math.cos(I),Y=Math.sin(P),X=Math.cos(P);p(g,w,b,(tt,Z)=>{let J=ke*tt,ut=(Z-.5)*Math.PI,vt=Math.cos(ut),gt=D*vt*Math.sin(J),Wt=y*Math.sin(ut),Yt=M*vt*Math.cos(J),Kt=Wt*X-Yt*Y;return[C+gt*V-Kt*O,_+gt*O+Kt*V,T+Wt*Y+Yt*X,.85+.15*Z]})}l(d,"oval");function m(g,C,_=6,T=0,D=0){e||(_=Math.min(4,_));let y=C.map(b=>ge(...b)),M=y.map((b,P)=>y[Math.min(y.length-1,P+1)].clone().sub(y[Math.max(P-1,0)]).normalize()),I=Math.abs(M[0].x)>.94?ge(0,0,1):ge(1,0,0),w=M.map(b=>{let P=ge().crossVectors(I,b).normalize();return I=ge().crossVectors(b,P),[I,P]});p(g,_,C.length-1,(b,P,O,V)=>{let Y=ke*b,X=y[V],[tt,Z]=w[V],J=C[V][3],ut=Math.sin(Y),vt=Math.cos(Y),gt=1+T*Math.sin(Y*5+P*2.8),Wt=J*ut*gt,Yt=(C[V][4]||J)*vt*gt;return[X.x+Wt*tt.x+Yt*Z.x,X.y+Wt*tt.y+Yt*Z.y-D*J*vt*vt,X.z+Wt*tt.z+Yt*Z.z,(.89+.1*vt)*gt]})}l(m,"strand"),t({sheet:p,oval:d,strand:m,detail:e,transform:l(g=>a=g,"transform"),patina:l(g=>h=g,"patina")});let v=new Ce;v.setAttribute("position",new oe(n,3)),v.setAttribute("color",new oe(r,3)),v.setIndex(s),v.computeVertexNormals(),v.computeBoundingSphere();let x=new Fe(v,E2);return x.userData.independent=!0,x.castShadow=!0,x.receiveShadow=!0,i.add(x),x}l(ep,"carvingMesh");function nf(i,t,e){let n=new rn;i.add(n),n.position.set(t.x||0,t.y||0,t.z||0),n.rotation.set(t.pitch||0,t.yaw||0,t.tilt||0,"YXZ"),n.scale.setScalar(t.height||1);let s=ep(n,e,!0),r=ep(n,e,!1),o=ge();r.visible=!1;let a=!1,h;return Vc(()=>{a||(n.updateWorldMatrix(!0,!1),o.copy(s.geometry.boundingSphere.center).applyMatrix4(n.matrixWorld),h=t.detailRange??Ge(n.matrixWorld.getMaxScaleOnAxis()*4.75,3.8,13),a=!0);let c=_e.position.distanceToSquared(o),u=Math.min(22,h*Math.pow(_e.zoom,.8));s.visible=c<u*u*(s.visible?1.12:.92),r.visible=!s.visible}),n}l(nf,"carved");function sf(i,t){let{sheet:e,oval:n,strand:s,detail:r}=i,o=t.hair??3351328,a=t.skin??14856587,h=t.hairStyle||"short",c=t.beard||"none",u=t.soft||h==="veil",f=h==="bald",p=h==="long"||h==="curly"||h==="veil"||f,d=l((y,M)=>new ue(y).multiplyScalar(M).getHex(),"shade"),m=d(o,1.38),v=d(o,.62),x=t.iris||3679003,g=t.lips||(u?12937063:d(a,.37)),_=[[-.071,.009,.013,.028],[-.066,.022,.026,.019],[-.055,u?.028:.034,.038,.011],[-.041,u?.037:.041,.045,.006],[-.023,.049,.05,.002],[-.013,.051,.052,0],[-.004,.052,.05,0],[.007,.052,.054,0],[.021,.051,.055,-.001],[.042,.049,.053,-.004],[.056,.039,.045,-.005],[.066,.022,.026,-.006],[.069,.001,.001,-.006]],T=(u?1.015:f?.957:1)*(t.faceWidth||1);if(!r&&!t.keepProfile){n(a,0,0,.004,.053*T,.071,.054),h!=="shaved"&&(f||n(o,0,.036,-.006,.059*T,.041,.063),n(o,0,p?-.039:0,-.042,.063*T,p?.093:.061,.039)),c!=="none"&&n(o,0,-.06,.033,.04,c==="short"?.023:.039,.024);for(let y of[-1,1])n(v,.021*y,-.004,.051,.01,.003,.003);return}let D=l((y,M)=>{let I=Math.min(Math.floor(y),_.length-2),w=y-I,b=_[Math.max(0,I-1)][M],P=_[I][M],O=_[I+1][M],V=_[Math.min(I+2,_.length-1)][M];return P+.5*w*(O-b+w*(2*b-5*P+4*O-V+w*(3*(P-O)+V-b)))},"interpolate");e(a,r?48:14,r?32:12,(y,M,I,w)=>{let b=M*(_.length-1),P=D(b,0),O=D(b,1),V=D(b,2),Y=D(b,3),X=2*y-1,tt=X*(1.08+2.06159265*X*X),Z=Math.sin(tt),J=Math.cos(tt),ut=Math.max(0,J),vt=Math.abs(Z*O),gt=l((B,K)=>Math.exp(-B*B/(K*K)),"bell"),Wt=ut*gt(vt-.019,.015)*gt(P+.005,.009),Yt=ut*gt(vt-.029,.017)*gt(P+.023,.014),Kt=gt(vt,.0056)*Ue(-.031,-.022,P)*(1-Ue(-.02,.017,P)),jt=gt(vt,.0071)*gt(P+.023,.0052),St=gt(vt-.007,.0039)*gt(P+.025,.0036),yt=gt(vt,.0021)*gt(P+.034,.005),zt=gt(vt,.013)*gt(P+.058,.007),Jt=ut*((u?.0087:.011)*Kt+.004*jt+.006*St-7e-4*yt+.0027*zt+.0024*gt(vt,.021)*gt(P+.04,.009)),mt=1.03-.245*Wt-.048*Yt+.09*Kt-.15*ut*gt(vt-.008,.004)*gt(P+.017,.014)-.18*(1-Ue(-.067,-.04,P))-.075*(1-ut)-.19*gt(vt,.011)*gt(P+.029,.003)+.025*jt-.16*gt(P-.01,.016)*gt(vt-.046,.01);return[Z*O*T,P,Y+V*J+.003*Yt-.0023*Wt+Jt,mt,u?Yt*.19:0]});for(let y of[-1,1])n(a,.05*y,-.015,-.001,.008,.016,.009,-y*.15,6,4);if(r){let y=d(a,.5);for(let M of[-1,1]){n(y,M*.0057,-.0277,.0569,.0017,7e-4,.0014,0,6,4);let I=l((O,V,Y,X)=>[M*(.008+.023*O)*T,-.0051+V+7e-4*O,Y-.0093*O,25e-5+X],"form");if(!t.closed){e(u?14404294:12298647,8,3,(V,Y)=>{let X=Math.sin(Math.PI*V);return I(V,(-.0022+.0069*Y)*X,.0502+.0026*X+.001*X*Math.sin(Math.PI*Y),0).slice(0,3)},!1);let O=.0193*M*T+(t.gaze||0);n(x,O,-.0046,.0492,.0044,.0041,.0017,0,9,5),n(1512209,O,-.0048,.05055,.0027,.0028,.0011,0,7,4),n(16777215,O-.0015,-.0031,.0518,83e-5,79e-5,6e-4,0,4,3)}let w=[],b=[],P=[];for(let O=0;O<=5;O++){let V=O/5,Y=Math.sin(Math.PI*V);w.push(I(V,(t.closed?-.002:.0037)*Y,.0511+.0032*Y,74e-5*Y)),P.push(I(V,-.0033*Y-6e-4,.0508+.0023*Y,36e-5*Y)),b.push([M*(.008+.03*V)*T,.0076+.0044*Y-.0014*V,.0544-.0135*V+.0027*Y,(u?.00109:.00208)*Math.pow(1-V,.51)*(.54+.69*Math.sin(Math.min(1,V*2)*1.57))+25e-5])}s(u?6373950:v,w,5),s(d(a,.72),P,4),s(u?6569782:v,b,6),s(g,[[0,-.041,.054,.00145],[.005*M,-.04,.053,.00196],[.0117*M,-.041,.0499,48e-5]],6)}n(u?14912901:d(a,.65),0,-.044,.0515,.009,.00245,.0035,0,12,5),s(d(g,.65),[[-.012,-.041,.05,3e-4],[0,-.042,.055,61e-5],[.012,-.041,.05,3e-4]],5)}else{for(let y of[-1,1])n(x,y*.019,-.004,.05,.007,.0036,.003),n(v,y*.021,.008,.05,.013,.002,.003,-.15*y);n(g,0,-.042,.054,.01,.0028,.002)}if(h!=="shaved"){f||n(o,0,.041,-.002,.057,.0355,.059,0,22,9),e(o,r?20:9,r?8:4,(y,M)=>{let I=y*ke,w=Math.cos(I),b=f?Math.max(0,1.9*(.69-w)):1.48-.48*w-.14*w*w+.076*Math.cos(5*I),P=(1-M)*Math.min(2.57,b),O=Math.sin(P)*(1+.032*Math.sin(13*I+P*1.6));return[.059*T*O*Math.sin(I),.003+.071*Math.cos(P),(f?-.014:-.005)+.066*O*w,.77+.2*Math.sin(I*11+P*3)]}),p&&n(o,0,-.035,-.045,f?.055:.064,f?.066:.081,.035,0,10,6);for(let y of[-1,1]){if(!f&&r)for(let M=0;M<4;M++){let I=.032+M*.005;if(h==="curly"&&u){let w=.005*M;s(M%2?d(o,1.9):o,[[y*1e-4,.044+w,.05-.004*M,.0045],[y*.01,.038+w,.053-.003*M,.007],[y*.025,.039+w,.049-.002*M,.009],[y*.035,.031+w,.044-.002*M,.009],[y*.045,.025+w,.035-.004*M,.011],[y*.052,.019+w,.02-.003*M,.011],[y*.054,.003,.014-.003*M,.005]],9);continue}s(M%2?o:m,[[0,I+.013,.047-M*.004,.003],[.019*y,I+.007,.055-M*.003,.008],[.04*y,I,.04-M*.005,.01],[.052*y,I-.014,.022-M*.006,.009],[.054*y,.004,-.005,.005]],7)}if(p)for(let M=0;M<(r?5:2);M++){let I=(f?.001:.013)-M*.012,w=(f?.042:.047)+.003*(M%3),b=h==="curly"?.011:.005;if(f&&c==="short"){s(M%2?m:o,[[y*w,.031,I-.01,.006],[y*.05,.005,I,.009],[y*.05,-.023,I-.01,.012],[y*.041,-.052,I-.012,.009],[y*.036,-.077,I-.017,.002]],6);continue}s(M%2?m:o,[[y*w,.036,I-.015,.009],[y*(w+.003),.005,I,.014],[y*w,-.032,I+.003,.014],[y*(w+b),-.064,I-.002,.016],[y*w,-.088,I+.008,.013],[y*(w+b+.003*M),-.116-M*.003,I+.019,.01],[y*(w+.006),-.129,I+.014,.002]],r?7:4)}}}if(c!=="none"){let y=c==="long"?.122:c==="forked"?.105:.083;for(let M of[-1,1]){let I=r?10:3;for(let w=0;w<I;w++){let b=w/(I-1),P=b*1.48,O=.045*Math.sin(P),V=.046*Math.cos(P),Y=(c==="forked"?.005:.001)+b*.024;s(w%3===1?m:o,[[M*O,-.053+.041*b*b,V,.003],[M*O,-.061+.023*b,V+.003,.009],[M*O*.86,-.071+.013*b,V+.008,.009],[M*Y,-y+.024*b,.047-b*.025,.007],[M*Y*.91,-y-.004+.031*b+.005*Math.sin(b*25),.044-b*.02,.001]],r?7:4)}s(o,[[0,-.033,.054,.002],[.008*M,-.034,.055,.0032],[.018*M,-.039,.051,.0037],[.025*M,-.049,.047,.003],[.033*M,-.054,.044,6e-4]],6)}}}l(sf,"portrait");function A2(i,t){return nf(i,{...t,yaw:(t.yaw||0)+(t.headYaw||0),pitch:t.headPitch,tilt:t.headTilt},e=>sf(e,t))}l(A2,"sculptHead");function dn(i,t={}){let e=t.robe??16775662,n=t.cloak??e,s=t.drape||"none",r=t.trim??e,o=t.skin??14856587;return nf(i,t,a=>{let{detail:h,sheet:c,strand:u,oval:f}=a,p=h?44:8,d=t.skirt||.136,m=t.hem||.027,v=t.sway??.011,x=t.width||1;for(let D of[-1,1]){let y=D*.049,M=D*.018;if(f(o,y,.025,M+.021,.029,.023,.067,0,8,4),u(o,[[y,.018,M,.025],[y,.102,M-.008,.03],[D*.037,.421,0,.042]],7),h){for(let I=0;I<5;I++)f(o,y+D*(I-2)*.009,.017,M+.076-I*.002,.005,.009,.015,0,5,3);if(t.sandals){f(6175784,y,.007,M+.018,.032,.008,.078,0,7,4);for(let I of[-1,1])u(8474921,[[y+D*.03,.013,M+.041+I*.019,.005],[y,.047,M+.042,.006],[y-D*.03,.013,M+.041-I*.019,.005]],5);for(let I=0;I<3&&m>.18;I++)u(8869938,[[y-.026,.056+.036*I,M,.005],[y,.073+.036*I,M+.024,.006],[y+.026,.089+.036*I,M,.005]],5)}}}a.patina(t.weathered);let g=[[m+.009,d*.7,.073,.07],[m,d,d*.82,.093],[m+.023,d*.99,d*.804,.094],[Ae(m,.49,.39),d*.84+.011,d*.64+.012,.098],[Ae(m,.49,.72),d*.67+.024,.085,.1],[.5,.095,.076,.089],[.56,.087,.068,.062],[.58,.095,.075,.072],[.596,.092,.067,.093],[.663,.098,.072,.052],[.738,.112,.071,.043],[.785,.115,.064,.055],[.805,.093,.056,.063],[.829,.046,.043,.07],[.826,.021,.021,.064]];function C(D,y){let[M,I,w,b]=g[y],P=D*ke,O=Math.sin(8*P+M*4+.9*Math.sin(P*3+M*4))+.52*Math.cos(12*P-M*5.2)+.19*Math.sin(16*P+M*9),V=1+(h?b*O:.046*Math.sin(6*P+M)),Y=Math.sin(Math.PI*M/.83);return[I*x*V*Math.sin(P)+Y*v,M+(M<.09?.007*Math.cos(3*P):0),w*V*Math.cos(P)+.012*Y*Math.sin(P*2)+.007*Y,.88+(t.gathered&&y>=8?.174:.108)*O]}l(C,"silhouette");let _=h?g.map((D,y)=>y):[1,5,7,11,13];if(c(e,p,_.length-1,(D,y,M,I)=>C(M/p,_[I])),a.stitch=(D,y)=>{let M=2;for(;M<g.length-1&&g[M][0]<y;)M++;let I=D*p/ke,w=Math.floor(I),b=I-w,P=l(X=>{let tt=C(w/p,X),Z=C((w+1)/p,X);return tt.map((J,ut)=>Ae(J,Z[ut],b))},"pos"),O=P(M-1),V=P(M),Y=Ge((y-O[1])/(V[1]-O[1]),0,1);return[Ae(O[0],V[0],Y)+.002*Math.sin(D),y,Ae(O[2],V[2],Y)+.002*Math.cos(D)]},t.trim&&h&&(c(r,p,1,(D,y)=>{let M=C(D,1);return[M[0]*1.012,M[1]+.005+y*.009,M[2]*1.012,1]}),c(r,25,1,(D,y)=>[.063*Math.sin(D*ke),.82-.022*Math.cos(D*ke)+y*.005,.061*Math.cos(D*ke),1])),f(o,0,.846,-.003,.032,.055,.033),t.soft&&h&&c(e,32,4,(D,y)=>{let M=D*ke,I=Math.cos(M),w=.066-.031*y+.0017*Math.sin(M*14);return[w*Math.sin(M),.804+.025*y-.014*I+.0016*Math.sin(M*14),w*I,.89+.103*Math.cos(M*14)]}),s!=="none"){let D=s==="left"?-1:1,y=s==="sash"||s==="left"||s==="right",M=h?27:8,I=h?13:3;c(n,M,I,(b,P)=>{let O=.055+.761*P,V=Ue(.67,.95,P),Y=(1-P)**3,X=Math.sin(b*36+P*2.7)+.45*Math.cos(b*69+P*5),tt=Ae(s==="back"?1.46:1.04,s==="back"?4.82:5.24,b),Z=.122+Y*(d-.091)+.009*X;return[.96*x*Z*Math.sin(tt),O+.036*Math.sin(b*4)*Y+.013*Math.sin(5*b)*V,Z*.85*Math.cos(tt)-.013,.84+.11*X]},!1);let w=l((b,P,O)=>{let V=Ae(.035,.791,P),Y=Math.sin(19*b+2.5*P)+.45*Math.cos(29*b-3*P),X=.017*Math.sin(b*3.14)*Math.sin(P*3.14),tt=Ue(.87,1,P);return[O*Ae(.122+.022*(1-P),.052-.032*(1-P)-tt*.015,b)*x,V+tt*(.018*b-.016)+.013*Math.sin(b*3.4),.035+.053*Math.sin(b*2.17)+X+.005*Y+(.052+Math.max(0,d-.136)*.87)*(1-P)**2-.04*tt,.84+.103*Y]},"front");if(s==="both")for(let b of[-1,1])c(n,h?16:5,I,(P,O)=>w(P,O,b),!1),t.trim&&h&&c(r,1,I,(P,O)=>{let V=w(.91+P*.09,O,b);return V[2]+=.003,V},!1);if(y){let b=l((P,O)=>{let V=Math.sin(Math.PI*O),Y=Math.sin(P*17-O*4+.7*Math.sin(6*O))+.5*Math.cos(27*P-O*2),X=D*(Ae(-.103,.084,O)+(P-.5)*(.107+.082*V)-.022*V),tt=.097+.019*V-.047*(Math.abs(X)/.15)**3+.007*Y,Z=Ae(.293+.25*P,.818-.024*P,O)-.044*V;return[X,Z,tt,.85+.123*Y]},"shawl");c(n,h?21:7,I,(P,O)=>b(P,O),!1),c(n,h?18:5,I,(P,O)=>{let V=b(P,0),Y=Math.sin(P*17+O*1.3);return[Ae(-D*(.135-.082*P),V[0],O),Ae(.048+.205*P,V[1],O),Ae(.061+.052*P+.009*Y,V[2],O),.84+.125*Y]},!1),t.trim&&h&&c(r,1,I,(P,O)=>{let V=b(.03+P*.042,O);return V[2]+=.0025,V},!1)}}for(let D=0;D<2;D++){let y=D*2-1,M=ge(...t.elbows?.[D]||[.135*y,.611,.026]),I=ge(...t.hands?.[D]||[y*.063,.64,.153]),w=I.clone().sub(M).normalize(),b=ge(.092*y*x,.77,0),P=I.clone().addScaledVector(w,-.042),O=t.sleeves?.[D]??(s==="both"||s==="left"&&!D||s==="right"&&D||t.weathered?n:e),V=l((gt,Wt,Yt)=>[gt.x,gt.y,gt.z,Wt,Yt],"at"),Y=t.shortSleeves;f(O,b.x,b.y,b.z,.049,.046,.057,y*.14),u(O,[V(b,.049,.054),V(b.clone().lerp(M,.33),.052,.052),V(b.clone().lerp(M,.75),.043,.049),V(M,.046,.05),V(M.clone().addScaledVector(w,.012),.032)],h?15:7,.092,.27),f(O,M.x,M.y,M.z,.046,.046,.046,0,7,4);let X=M.clone().lerp(P,.55),tt=P.clone().addScaledVector(w,-.009);h?Y?u(o,[V(M,.033),V(X,.029),V(P,.018)],h?9:6):(u(O,[V(M,.043,.048),V(X,.046,.051),V(tt,.046,.052),V(P.clone().addScaledVector(w,-.006),.041,.045)],h?16:7,.113,.38),u(t.cuff??(t.trim||e),[V(tt.clone().addScaledVector(w,-.014),.045,.053),V(tt,.051,.06),V(P,.05,.058),V(P.clone().addScaledVector(w,.003),.047,.052),V(P.clone().addScaledVector(w,-.004),.019)],h?16:7,.074,.38)):u(Y?o:O,[V(M,.041),V(P,.04),V(I,.016)],4),a.patina(!1),u(o,[V(P.clone().addScaledVector(w,-.015),.021),V(P,.017),V(I,.018)],h?9:5);let Z=t.fingers?.[D]?ge(...t.fingers[D]).normalize():w.clone(),J=t.grip?.[D];J&&!t.fingers?.[D]&&Z.set(-y*.94,.1,.22).normalize();let ut=ge().crossVectors(ge(0,0,1),Z);ut.lengthSq()<.1&&ut.set(1,0,0),ut.normalize(),ut.y<0&&ut.negate();let vt=l((gt,Wt,Yt,Kt)=>{let jt=I.clone().addScaledVector(Z,gt).addScaledVector(ut,Wt);return jt.z+=Yt,V(jt,Kt)},"knuckle");if(f(o,I.x,I.y,I.z,.019,.021,.016),h){for(let gt=0;gt<4;gt++){let Wt=(gt-1.5)*.009,Yt=.04-(gt===0?.009:gt===3?.004:0);u(o,[vt(.003,Wt,.004,.0063),vt(.021,Wt,.009,.0059),vt(Yt-.008,Wt*1.06,J?0:.009,.0052),vt(Yt,Wt*1.14,J?-.013:.005,.003)],6)}u(o,[vt(-.014,.007,.006,.009),vt(-.003,.021,.012,.0078),vt(.015,.024,.011,.006),vt(.022,.021,.007,.004)],7)}a.patina(t.weathered)}if(a.patina(!1),t.veil){f(t.veil,0,.968,-.014,.076,.055,.063,0,16,8);let D=l((y,M)=>{let I=Ae(.786,ke-.786,y),w=1+.048*Math.sin(y*42+M*3),b=Ue(.939,1,M),P=Ae((t.skirt||.17)+.013,.08,M)*w*(1-b*.88),O=Ue(.68,.88,M);return[P*Math.sin(I),.068+.96*M-.019*(1-M)*Math.cos(I),P*Math.cos(I)+.01*O,.86+.1*Math.sin(y*42+M*3)]},"cloth");if(c(t.veil,h?34:10,h?24:12,D,!1),h)for(let y of[0,1])c(r,2,24,(M,I)=>{let w=D(y?1-M*.013:M*.013,I);return w[2]+=.002,w},!1)}t.accessories?.(a);let T=new Ie().makeRotationFromEuler(new bn(t.headPitch||0,t.headYaw||0,t.headTilt||0,"YXZ"));T.setPosition(0,.924,.004),a.transform(T),sf(a,t)})}l(dn,"sculpt");function C2(i){let r=nf(i,{y:6.158,z:.139,detailRange:9.5},o=>{let{sheet:a,strand:h,oval:c,detail:u}=o,f=[[-.006,.024,.045,-.027],[.008,.095,.101,-.018],[.033,.172,.131,-.014],[.077,.213,.153,-.01],[.158,.268,.164,0],[.247,.295,.166,-.002],[.311,.312,.161,-.002],[.367,.308,.155,-.004],[.423,.272,.136,-.007],[.462,.179,.111,-.003],[.477,.095,.086,.001],[.477,.058,.06,.004]];a(16776172,u?72:30,f.length-1,(m,v,x,g)=>{let[C,_,T,D]=f[g],y=m*ke,M=Math.cos(y),I=Math.sin(y),w=Math.sin(11*y-7*C+.64*Math.sin(3*y))+.45*Math.cos(18*y+7*C),b=.018*Math.sin(4*C)*(1-.66*v);return[_*I*(1+.024*w),C+b*Math.cos(4*y),D+T*M*(1+.065*w),.83+.139*w]});for(let m of[-1,1]){let v=m*.007,x=[[.158,.345,-.018,.095,.101,0,-.06],[.217,.344,-.005,.115,.125,.12,-.03],[.282,.335,.012,.127,.126,.26,-.06],[.349,.333,.044,.123,.124,.46,-.02],[.391,.339,.089,.126,.125,.78,.075],[.417,.352,.143,.137,.126,.95,.12],[.433,.365,.215,.141,.126,1.01,.14],[.446,.377,.265,.144,.126,1.065,.14],[.452,.384,.297,.149,.131,1.08,.155],[.454,.386,.302,.135,.118,1.08,.155],[.448,.377,.276,.109,.096,1.08,.15],[.438,.364,.219,.063,.058,1.035,.135],[.425,.352,.178,5e-4,5e-4,1.01,.2]],g=l((y,M)=>{let[I,w,b,P,O,V,Y]=x[M],X=ke*y,tt=Math.cos(7*X-.24*M+m*.34)+.38*Math.sin(11*X+.24*M),Z=P*(1+.098*tt)*Math.cos(X),J=O*Math.sin(X)*(1+.094*tt),ut=Math.sin(Y)*Z;return[m*(I-Math.cos(V)*ut-Math.sin(V)*J),w+v+Math.cos(Y)*Z-.067*(1-Math.cos(X))*.5-.016*Math.sin(X+1.1)*Math.min(1,M/7),b-Math.sin(V)*ut+Math.cos(V)*J,(M>9?.34:.81)+.161*tt]},"sleeve");a(16776172,u?42:16,12,(y,M,I,w)=>g(y,w)),u&&a(16775400,42,2,(y,M,I,w)=>{let b=g(y,w+6);return b[0]+=.001*m,b[2]+=.002,b});let C=ge(m*(.36+.021*m),-.114-.023*m,.927).normalize(),_=ge().crossVectors(C,ge(-.24*m,-.97,.04)).normalize(),T=ge().crossVectors(_,C).normalize(),D=new Ie().makeBasis(_,C,T);D.setPosition(.512*m,.33+v,.452),o.transform(D),h(13080438,[[.013*m,-.274,.009,.051],[.002*m,-.157,-.001,.043],[0,-.074,.004,.032],[0,-.038,.002,.029],[0,.001,0,.033]],u?12:7),c(13080438,0,.004,0,.044,.056,.021,0,u?16:7,u?10:5),c(13080438,-m*.02,-.003,.011,.018,.032,.014,m*.34,9,6);for(let y=0;y<2;y++){let M=m*(y-1.5)*.021,I=y?.13:.124,w=y?.0107:.0113;h(13080438,[[M,.022,.001,w*1.11],[M,.051,0,w],[M*1.03,.079,-.004+y*.003,w*.94],[M*1.05,I-.017,-.007+.004*y,w*.85],[M*1.05,I-.005,-.004+.005*y,w*.65],[M*1.05,I,-.001+.005*y,w*.21]],9)}if(u){for(let y=0;y<2;y++){let M=m*(.011+y*.02),I=.119-y*.018,w=.0103-.001*y;h(13080438,[[M,.021,0,w*1.13],[M,.048,.002,w],[M*1.03,.069,.007+.005*y,w*.93],[M*1.045,I-.018,.014+.006*y,w*.82],[M*1.035,I-.008,.022+.006*y,w*.72],[M*1.02,I-.003,.028+.006*y,w*.46],[M,I,.031+.006*y,w*.2]],8)}h(13080438,[[-m*.021,-.011,.008,.017],[-m*.041,.008,.019,.016],[-m*.051,.025,.027,.013],[-m*.055,.044,.034,.011],[-m*.055,.056,.034,.008],[-m*.054,.061,.033,.003]],9)}else c(13080438,m*.024,.067,.01,.022,.046,.014,0,6,4),c(13080438,-m*.044,.022,.018,.014,.041,.014,.59*m);o.transform(null)}let p=l((m,v)=>{let x=2*v-1,g=x*x,C=Math.sin(14.3*m+2.1*g+.5*x)+.35*Math.cos(22*m-2*v);return[x*(.299-.112*m),Ae(.163+.111*m,.406+.043*m,g)+.004*C,.19+.021*m-.17*g+.014*C,.78+.148*C]},"shawl");a(15657436,u?28:10,u?40:14,p,!1),u&&a(16775400,2,40,(m,v)=>{let x=p(.062*m,v);return x[2]+=.002,x},!1),a(15657436,u?44:16,u?18:7,(m,v)=>{let x=m*ke,g=Math.cos(x),C=Math.max(g,0),_=Math.sin(Math.PI*v),T=Math.sin(17*v+3*g)+.37*Math.sin(6*x+7*v),D=Ae(.223,.088,v)+.012*T,y=Ae(.394,.49,v)-C*C*(.148-.092*v)+.0069*T;return[D*Math.sin(x),y,(D*.63+.012*_)*g+.071+.007*T,.77+.16*T]}),c(13080438,0,.484,.008,.073,.11,.072);let d=new Ie().makeRotationX(.308);if(d.scale(ge(2.01,2.08,2.04)),d.setPosition(0,.628,.054),o.transform(d),sf(o,{skin:13080438,keepProfile:!0,hair:12564646,hairStyle:"long",beard:"long",faceWidth:1.028,iris:4929838,lips:7881524}),u)for(let m of[-1,1])for(let v=0;v<5;v++){let x=v*.007,g=m*(.031+v*.004);h(v%2?13025974:14999503,[[m*.047,.041,.036-x,.002],[m*(.054+x*.24),.022,.033-x,.008],[m*(.061+x*.29),-.003,.017-x,.009],[m*(.057+x*.47),-.041,.023-x,.011],[m*(.068+x*.37),-.066,.016-x,.008],[m*(.059+x*.41),-.092,.027-x,.006],[m*(.075+x*.19),-.108,.029-x,.001]],7),h(v%2?14933710:14078140,[[g,-.018,.031-x*.54,.0012],[g*.86,-.043,.049-x*.66,.0065],[g*.67,-.061,.056-x*.61,.007],[g*.77,-.075,.059-x*.61,.006],[g*.55,-.091,.061-x*.5,.0062],[g*.62,-.113+v*.004,.056-x*.45,.0036],[g*.34,-.139+v*.006,.047-x*.51,8e-4]],7)}o.transform(null)});r.scale.set(.963,.9,.878),r.name="God the Father";for(let o of r.children){let{position:a,color:h}=o.geometry.attributes;for(let c=0;c<a.count;c++){let u=a.getX(c),f=a.getY(c),p=a.getZ(c),m=.95+1.41*Math.exp(-9*u*u-14*(f-.015)**2)*Ue(-.07,.1,p)-.095*Ue(.46,.79,f);h.setXYZ(c,h.getX(c)*m,h.getY(c)*m,h.getZ(c)*(m+.022))}}return r}l(C2,"sculptFather");function R2(){let i=new Fe(new Ri(1470,Ee?48:72,Ee?28:42),new si({map:Gc.sky,side:an,fog:!1,toneMapped:!1,depthWrite:!1}));i.rotation.y=2.25,i.renderOrder=-100,Xe.add(i),Vc(()=>i.position.copy(_e.position)),Xe.background=new ue(15002864),Xe.fog=new Hr(14935519,.00258);let t=new io(13951999,13549484,1.71);Xe.add(t);let e=new so(16773594,2.95);e.target.position.set(0,0,39),e.position.set(69,96,95),e.castShadow=!0;let n=e.shadow,s=103;n.mapSize.setScalar(Ee?2048:4096),Object.assign(n.camera,{left:-s,right:s,top:s,bottom:-s,near:2,far:295}),n.camera.updateProjectionMatrix(),n.normalBias=.036,n.bias=-16e-5,n.radius=2.3,Xe.add(e,e.target);let r=new dr(16774882,20,18,1.56);r.position.set(0,5.86,-2),Xe.add(r);let o=new dr(16770493,8,9,1.35);o.position.set(0,5,-9.4),Xe.add(o);let a=l((h,c)=>.5*Math.sin(3*h+1.1+c)+.34*Math.cos(7*h-.9+2*c)+.17*Math.sin(12*h+5.9+c)+.098*Math.sin(29*h+.7*c)+.041*Math.cos(63*h+3*c)+.025*Math.sin(125*h+5*c)+.014*Math.sin(256*h+8*c)+.011*Math.sin(349*h+3.1*c),"ridgeShape");for(let h=0;h<2;h++){let c=kc(593+h),u=[],f=[],p=[],d=768,m=new ue(h?7438726:4874574),v=new ue(h?8425624:6781288),x=Ee?5:18;for(let _=0;_<=x;_++){let T=_/x;for(let D=0;D<=d;D++){let y=D/d*ke,M=a(y,h),I=a(y+.12,h+4),w=(h?440:235)+T*(h?440:326)+T*65*I,b=-11+T*((h?112:65)+(h?62:38)*M)+Math.sin(T*3.14159)*(10*I+8*Math.sin(33*y+I*1.4)+13*Math.sin(8*y+.02*T)+4*c());u.push(w*Math.sin(y),b,w*Math.cos(y));let P=m.clone().lerp(v,T*T).multiplyScalar(.69+.18*I+.21*Math.sin(33*y+I*1.4)+.18*c());if(f.push(P.r,P.g,P.b),D&&_){let O=_*(d+1)+D;p.push(O-d-2,O-d-1,O,O-d-2,O,O-1)}}}let g=new Ce;g.setAttribute("position",new oe(u,3)),g.setAttribute("color",new oe(f,3)),g.setIndex(p);let C=new si({vertexColors:!0,side:Ve,fog:!1,toneMapped:!1});C.onBeforeCompile=_=>{_.uniforms.slope={value:cn("grass")},_.vertexShader=`varying vec3 hillside;
`+_.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
hillside=position;`),_.fragmentShader=`varying vec3 hillside; uniform sampler2D slope;
`+_.fragmentShader.replace("#include <opaque_fragment>",`vec2 fuv=vec2(hillside.x+hillside.z,hillside.y+.41*hillside.z);
   vec3 shrub=texture2D(slope,fuv*.023).rgb;
   outgoingLight*=.63+shrub*1.79+texture2D(slope,fuv*.006).r;
   float distant=smoothstep(0.,1200.,length(hillside-cameraPosition));
   outgoingLight=mix(outgoingLight,vec3(.63,.71,.79),.043+.77*distant);
   #include <opaque_fragment>`)},Xe.add(new Fe(g,C))}}l(R2,"lightValley");function I2(){function i(m,v,x,g,C){let _=[],T=[],D=[],y=[],M=m.length;for(let w=0;w<v.length;w++)for(let b=0;b<M;b++){let P=m[b],O=v[w],V=x(P,O);if(_.push(P,V,O),T.push(P/g,-O/g),C){let Y=C(P,O,V);y.push(Y.r,Y.g,Y.b)}if(w&&b){let Y=w*M+b;D.push(Y-M-1,Y-1,Y,Y-M-1,Y,Y-M)}}let I=new Ce;return I.setAttribute("position",new oe(_,3)),I.setAttribute("uv",new oe(T,2)),C&&I.setAttribute("color",new oe(y,3)),I.setIndex(D),I.computeVertexNormals(),I}l(i,"geometry");let t=l((m,v)=>{if(Ee){let g=new Set;for(let C=m-10;C>=-480;C-=C<m-60?16:10)g.add(C);g.add(-480);for(let C=m;C<=v;C+=2)g.add(C);for(let C=v+10;C<=480;C+=C>v+60?16:10)g.add(C);if(g.add(480),v===178){for(let C=63;C<=101;C+=2)g.add(C);for(let C=123;C<=129;C+=2)g.add(C)}else for(let C=11;C<=29;C+=2)g.add(C);return Array.from(g).sort((C,_)=>C-_)}let x=[];for(let g=-480;g<m;g+=5)x.push(g);for(let g=m;g<=v;g++)x.push(g);for(let g=v+5;g<=480;g+=5)x.push(g);return x},"axis"),e=i(t(-90,90),t(-90,178),(m,v)=>ef(m,v)-.038,12,(m,v,x)=>{let g=new ue(8563038),C=new ue(15326137),_=Math.sin(m*.12-v*.05)+Math.sin(v*.146+m*.026)+Math.cos(m*.33-v*.15)+Math.cos(v*.54+m*.28)*.41;return g.lerp(C,Ge(.29+.18*_+(1-Ue(0,9,Math.abs(m)))*.57,.08,1)).multiplyScalar(.78+.099*_)}),n=new On({map:cn("earth"),roughness:1,vertexColors:!0});n.onBeforeCompile=m=>{m.uniforms.broken={value:cn("grass")},m.fragmentShader=`uniform sampler2D broken;
`+m.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=0.64+1.72*texture2D(broken,mat2(0.37,-.29,.29,.37)*vMapUv).rgb;`)};let s=new Fe(e,n);s.receiveShadow=!0,Xe.add(s);let r=kc(261),o=Ee?1:2,a=l((m,v)=>Array.from({length:(v-m)*o+1},(x,g)=>m+g/o),"axisN"),h=i(a(-32,32),a(-20,56),()=>0,7,(m,v)=>{let x=Math.min(32-Math.abs(m),56-v,v+20,Math.max(0,Math.hypot(m,v)-18.95)),g=.62+.34*Ue(0,1.95,x)+.025*Math.cos(m*3.53)+.039*r()+.043*Math.sin(m*.457-v*.145);return new ue(16644334).multiplyScalar(g)}),c=new On({map:cn("road"),vertexColors:!0,roughness:.87,bumpMap:cn("concrete"),bumpScale:.035});c.onBeforeCompile=m=>{m.uniforms.stain={value:cn("concrete")},m.fragmentShader=`uniform sampler2D stain;
`+m.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
  vec2 slabs=vMapUv*1.75;vec2 f=abs(fract(slabs-.5)-.5);
  vec2 line=smoothstep(vec2(0.),fwidth(slabs)+.002, f);
  vec3 mask=texture2D(stain,mat2(0.49,-.46,.46,.49)*vMapUv).rgb;
  float randP=fract(sin(dot(floor(slabs),vec2(13.17,71.91)))*4391.82);
  diffuseColor.rgb*=(.94+.09*randP)*(.61+vec3(.81)*mask)*(.86+.14*min(line.x,line.y));`)};let u=new Fe(h,c);u.receiveShadow=!0,Xe.add(u);let f=document.createElement("canvas");f.width=f.height=1024;let p=f.getContext("2d");p.scale(16,1024/76),p.translate(32,20),p.fillStyle="rgba(43,35,26,.7)",p.filter="blur(8px)";for(let m of lp)Math.abs(m.x)>33||m.z<-21||m.z>57||Math.hypot(m.x,m.z)<17.8||(p.save(),p.translate(m.x,m.z),m.r?(p.beginPath(),p.arc(0,0,m.r+.31,0,ke),p.fill()):(p.rotate(-Math.atan2(m.si,m.co)),p.fillRect(-m.w-.21,-m.d-.24,2*m.w+.42,2*m.d+.48)),p.restore());let d=new Fe(new on(64,76),new si({map:new oi(f),transparent:!0,depthWrite:!1,opacity:.81}));d.rotation.x=-Math.PI/2,d.position.set(0,.004,18),Xe.add(d)}l(I2,"makeTerrain");function P2(i){let t=new rn;i.church=t,t.name="Sacrifice Valley Cathedral",Xe.add(t);let e=kc(1725),n=ke/16,s=15.86,r=Math.tan(n/2)*s,o=l((st,Q=null,q={})=>new On({color:st,map:Q,roughness:.83,...q}),"palette"),a=l((st,Q,q,Pt=0,F=0,ht=0,Ut=!0)=>{let Bt=new Fe(Q,q);return Bt.position.set(Pt,F,ht),Bt.castShadow=Ut,Bt.receiveShadow=!0,st.add(Bt),Bt},"render"),h=l((st,Q=0,q=0,Pt=0,F=0)=>{let ht=new rn;return ht.rotation.y=F,ht.position.set(Q,q,Pt),st.add(ht),ht},"group"),c=l((st,Q,q,Pt=0)=>h(st,Math.sin(Q)*q,Pt,Math.cos(Q)*q,Q),"polar");function u(st,Q,q,Pt,F,ht,Ut,Bt){let Mt=new ri(ht,Ut,Bt);if(Q.map&&Q!==O){let ot=Mt.attributes.uv;for(let Xt=0;Xt<24;Xt++){let ce=Xt>>3;ot.setXY(Xt,ot.getX(Xt)*(ce===0?Bt:ht)/3,ot.getY(Xt)*(ce===1?Bt:Ut)/3)}}return a(st,Mt,Q,q,Pt,F)}l(u,"box");function f(st,Q,q,Pt,F,ht,Ut,Bt=ht,Mt=24,ot=!1){return a(st,new qn(Bt,ht,Ut,Mt,1,ot),Q,q,Pt,F)}l(f,"cyl");function p(st,Q,q,Pt,F,ht=7){let Ut=ge(...q),Bt=ge(...Pt),Mt=Ut.clone().lerp(Bt,.5),ot=Bt.sub(Ut),Xt=f(st,Q,...Mt.toArray(),F,ot.length(),F,ht,!0);return Xt.quaternion.setFromUnitVectors(ge(0,1,0),ot.normalize()),Xt}l(p,"rod");let d=o(16776437,cn("wall")),m=o(13027006,cn("wall")),v=o(3317751,cn("wall")),x=o(1201799),g=o(15856626),C=o(16776692),_=o(3488578),T=o(14276295),D=o(12896714,null,{metalness:.38,roughness:.33}),y=o(13342280,null,{metalness:.43,roughness:.42}),M=o(1648941),I=o(1656895,null,{roughness:.24,metalness:.12}),w=o(1598116),b=o(6112568),P=o(13157301,cn("concrete")),O=(()=>{let st=document.createElement("canvas");st.width=1024,st.height=192;let Q=st.getContext("2d");Q.fillStyle="#ecebe0",Q.fillRect(0,0,1024,192),Q.strokeStyle="#546b70",Q.lineWidth=9,Q.strokeRect(8,8,1008,176),Q.textAlign="center",Q.fillStyle="#223338",Q.font="bold 50px Georgia",Q.fillText("CHURCH OF THE",512,77),Q.font="bold 76px Georgia",Q.fillText("MOST HOLY TRINITY",512,157);let q=new oi(st);return q.colorSpace=Je,q.anisotropy=8,o(16777215,q)})();function V(st){let Q=document.createElement("canvas");Q.width=Q.height=1024;let q=Q.getContext("2d");q.fillStyle=st?"#858786":"#5d6466",q.fillRect(0,0,1024,1024);let Pt=st?8:6,F=1024/Pt;for(let Ut=0;Ut<Pt;Ut++)for(let Bt=0;Bt<Pt;Bt++){let Mt=Ut*F,ot=Bt*F,Xt=e();q.save(),q.beginPath(),q.rect(Mt+1,ot+1,F-2,F-2),q.clip(),q.translate(Mt+F*.5,ot+F*.5),q.rotate(Math.floor(e()*4)*Math.PI/2),q.filter="saturate(0.2) brightness("+(st?1.38+Xt*.1:.77+Xt*.39)+")",q.drawImage(Gc.marble.image,Math.floor(e()*710),Math.floor(e()*710),202,202,-F*.5,-F*.5,F,F),q.filter="none",q.fillStyle=st?"#cad4dd36":"#7491a132",q.fillRect(-F*.5,-F*.5,F,F),q.restore()}let ht=new oi(Q);return ht.wrapS=ht.wrapT=Wn,ht.anisotropy=8,ht.colorSpace=Je,ht}l(V,"tiles");let Y=V(!0),X=o(16777215,Y,{roughness:.56}),tt=o(14409699,Y),Z=o(14937578,V(!1),{roughness:.23});i.sanctuaryFloor=Z;function J(st,Q,q,Pt,F){let ht=new hr(st,Q,256,1);ht.rotateX(-Math.PI/2);let Ut=ht.attributes.position,Bt=ht.attributes.uv;for(let Mt=0;Mt<Ut.count;Mt++)Bt.setXY(Mt,Ut.getX(Mt)/F,Ut.getZ(Mt)/F);a(t,ht,Pt,0,q,0,!1)}l(J,"disk"),J(0,15.97,.9,Z,4.1);for(let st=0;st<5;st++){let Q=18.95-st*.36,q=(st+1)*.18,Pt=new qn(Q,Q,.182,256,1,!0),F=Pt.attributes.uv;for(let ht=0;ht<F.count;ht++)F.setXY(ht,Math.round(Q*ke/3)*F.getX(ht),F.getY(ht)*.125);a(t,Pt,tt,0,q-.091,0),J(st===4?15.967:Q-.361,Q+.014,q,X,3),f(t,T,0,q-.025,0,Q+.014,.035,Q+.014,256,!0)}let ut=(()=>{let st=document.createElement("canvas");st.width=st.height=128;let Q=st.getContext("2d");for(let Pt of[-128,0,128])Q.lineWidth=12,Q.strokeStyle="#165185",Q.beginPath(),Q.moveTo(Pt-10,-10),Q.lineTo(Pt+138,138),Q.stroke(),Q.lineWidth=5,Q.strokeStyle="#277ac2",Q.stroke();let q=new oi(st);return q.repeat.set(10,11),q.wrapS=q.wrapT=Wn,q.colorSpace=Je,q.anisotropy=4,o(16777215,q,{alphaTest:.04,transparent:!0,side:Ve,depthWrite:!1})})();function vt(st,Q=3.01,q=3.18,Pt=!1){for(let F of[-1,1]){let ht=h(st,F*Q/2,.916,.025,Pt?-F*1.52:0),Ut=Q/2,Bt=-F*Ut/2;for(let ot of[-1,1])a(ht,new on(Ut,q/2),ut,Bt,q*(.5+ot*.25),0,!1).scale.set(-F,ot,1);for(let ot=0;ot<3;ot++)u(ht,w,Bt,q*ot/2,0,Ut,.055,.047);for(let ot=0;ot<2;ot++)u(ht,w,-F*Ut*ot,q/2,0,.052,q,.047);for(let ot=0;ot<3;ot++)u(ht,x,-F*.025,q*(.1+.4*ot),.04,.06,.135,.064);let Mt=l(ot=>-F*(Ut-ot),"at");u(ht,M,Mt(.066),1.405,0,.087,1.754,.057),u(ht,M,Mt(.379),1.682,0,.55,.182,.058);for(let ot of[1.59,1.774])u(ht,C,Mt(.38),ot,0,.56,.013,.067);for(let[ot,Xt]of[[2.028,.511],[1.057,1.073]])u(ht,C,Mt(.106),ot,0,.013,Xt,.067);for(let ot of[.523,2.284])u(ht,C,Mt(.065),ot,0,.091,.013,.067);u(ht,C,Mt(.654),1.682,0,.013,.193,.067);for(let ot of[1.29,1.47])p(ht,D,[Mt(.11),ot,.03],[Mt(.27),ot,.075],.009,5);p(ht,D,[Mt(.27),1.29,.075],[Mt(.27),1.47,.075],.01,5)}}l(vt,"gate");function gt(st,Q,q,Pt){let F=q*.5,ht=a(st,new Ci(F,32,0,Math.PI),I,0,Q,Pt);ht.scale.y=.74;let Ut=a(st,new Ci(F,32,0,Math.PI),Wt,0,Q,-.2);Ut.rotation.y=Math.PI,Ut.scale.y=.74;for(let Bt of[-1,1]){let Mt=a(st,new We(F,.055,6,36,Math.PI),Bt===1?v:C,0,Q,Bt===1?Pt+.024:-.227);Mt.scale.y=.74;for(let ot of[-.76,.76,0])p(st,Bt===1?v:C,[0,Q,Bt*.23],[Math.sin(ot)*F,Q+.74*F*Math.cos(ot),Bt*.23],.036)}u(st,v,0,Q,Pt,q+.08,.085,.13)}l(gt,"arch");let Wt=o(13491607,null,{emissive:7636302,emissiveIntensity:.6});for(let st=-7;st<=8;st++){let Q=n*st,q=c(t,Q,s),Pt=Math.abs(st)<=5,F=st===1,ht=l((Bt,Mt,ot=.39)=>Li(Math.sin(Q)*s+Math.cos(Q)*Bt,Math.cos(Q)*s-Math.sin(Q)*Bt,Mt,ot,Q),"collider"),Ut=l((Bt,Mt,ot,Xt)=>u(q,d,Bt,Mt,0,ot,Xt,.38),"wall");if(Pt){let Bt=r-1.53;for(let Mt of[-1,1])Ut(Mt*(1.53+Bt/2),3.99,Bt+.009,6.18),u(q,v,Mt*(1.53+Bt/2),1.034,0,Bt+.014,.268,.419),u(q,v,Mt*1.556,2.526,0,.112,3.28,.47);if(Ut(0,5.616,3.078,2.932),u(q,v,0,4.121,0,3.22,.112,.47),vt(q,3.01,3.17,F),F)for(let Mt of[-1,1])ht(Mt*(1.53+Bt/2),Bt),Li(Math.sin(Q)*(s-.69)+Mt*1.5*Math.cos(Q),Math.cos(Q)*(s-.69)-Mt*1.5*Math.sin(Q),.1,1.52,Q);else ht(0,2*r+.06);if(st<0||st>=2)gt(q,4.57,3.02,.201);else{u(q,M,0,5.62,.196,1.64,.82,.042);for(let Mt of[5.22,5.645]){u(q,m,0,Mt+.11,.33,1.72,.34,.036).rotation.x=-.79;for(let ot=-3;ot<=3;ot++)u(q,I,ot*.238,Mt+.11,.36,.219,.298,.016).rotation.x=-.79;u(q,m,0,Mt+.366,.245,1.72,.045,.106)}for(let Mt of[-.85,0,.85])u(q,m,Mt,5.62,.252,.041,.88,.152);st||(u(q,m,0,4.728,.218,3.23,.646,.128),a(q,new on(3.19,.602),O,0,4.726,.287))}}else Ut(0,3.99,2*r+.025,6.18),u(q,v,0,1.034,0,2*r+.025,.268,.419),ht(0,2*r+.06);u(q,d,r-.01,3.986,.205,.18,6.155,.17),u(q,v,r-.01,1.032,.242,.2,.262,.18),u(q,m,0,6.57,.309,.095,.12,.36),u(q,_,0,6.56,.491,.342,.232,.086).rotation.x=.55,u(q,C,0,6.537,.532,.298,.178,.024).rotation.x=.55;for(let Bt of[-2.7,-1.35,0,1.35,2.7])u(q,b,Bt,7.05,.73,.078,.148,1.7).rotation.x=.235;st%3===0&&(p(q,m,[r,1,.44],[r,6.56,.44],.051),p(q,m,[r,6.56,.44],[r,6.87,1.43],.052))}let Yt=.222,Kt=16.71,jt=c(t,Yt,Kt),St=o(8750724,cn("stone"));u(jt,St,0,1.064,0,.897,.33,.749),u(jt,P,0,1.286,0,.816,.314,.718);for(let st=0;st<2;st++)for(let Q=0;Q<5;Q++){let q=a(jt,new qr(.121+e()*.03),Q%3?St:P,-.36+.176*Q+.02*st,.981+.144*st,.329);q.rotation.y=e()*ke,q.scale.set(.97,.73,.53)}u(jt,m,0,1.339,.36,.255,.129,.022),u(jt,_,0,1.343,.374,.214,.089,.011),u(jt,T,0,1.359,.381,.155,.011,.003);let yt=dn(jt,{height:2.334,y:1.428,z:-.021,yaw:.04,skin:14143423,hair:12894906,hairStyle:"bald",beard:"short",headYaw:.182,headPitch:.145,headTilt:-.021,robe:16052712,cloak:3622487,drape:"back",sleeves:[16052712,3622487],cuff:15525337,fingers:[null,[-.16,-1,.036]],skirt:.117,hem:.013,faceWidth:1.052,iris:5654852,elbows:[[-.115,.611,.031],[.123,.618,.029]],hands:[[-.024,.651,.129],[.076,.535,.128]],grip:[!0,!1],sandals:!1,accessories:zt});function zt({detail:st,sheet:Q,strand:q,oval:Pt,transform:F}){let Ut=l((Mt,ot)=>{let Xt=3.51*(Mt-.5),ce=Math.sin(Xt),xe=Math.cos(Xt),ye=.028+.16*Ue(.35,.91,Mt),Be=.579+.04*ce-.033*xe,Oe=.44*Math.sin(Xt*5+ot*4.7+1.6*Math.sin(ot*4))+.32*Math.cos(Xt*11-ot*3)+Math.sin(Math.PI*ot)*Math.sin(ot*17+5*Xt-2.7*Math.sin(Xt*1.5+ot*1.9)),nn=.127+(1-ot)*.013+.011*Oe-.012*ot;return[ce*nn+.016*ot,ye+(Be-ye)*ot-.012*Math.sin(Math.PI*ot),xe*nn*.91+.013*ot,.835+.221*Oe]},"wrap");if(Q(3426400,st?31:9,st?19:5,Ut,!1),Q(3426400,st?31:9,st?5:2,(Mt,ot)=>{let[Xt,ce,xe,ye]=Ut(Mt,1);return[Xt*(1+.013*ot),ce+.045*ot,xe*(1+.051*Math.sin(ot*Math.PI))+.005*ot,ye*(.87+.12*Math.sin(ot*6))]},!1),Q(3426400,st?12:5,st?8:4,(Mt,ot)=>{let Xt=Math.sin(Mt*Math.PI),ce=Math.cos(4*Math.PI*Mt+ot*3);return[.03+.102*Mt+.035*(1-ot),.58+.246*ot-.014*Mt,.031+.053*Xt+.029*(1-ot)+.006*ce,.844+.11*ce]},!1),q(6444106,[[-.058,.818,.009,.005],[-.049,.812,.038,.006],[-.036,.804,.057,.006],[-.027,.802,.061,.007],[.016,.799,.061,.007],[.043,.798,.059,.007],[.048,.816,.043,.006]],st?9:5),!st)return;for(let Mt=0;Mt<4;Mt++){let ot=.013*Mt;q(15657696,[[-.111+ot*.32,.657,.021+ot,.004],[-.133+ot*.51,.609,.022+ot,.026],[-.117+ot*.68,.579,.031+ot,.021],[-.084+ot*.62,.58,.073+ot,.016],[-.064+ot*.53,.622,.095+ot,.002]],7)}let Bt=new Ie().makeRotationFromEuler(new bn(.145,.182,-.021,"YXZ"));Bt.setPosition(0,.924,.004),F(Bt);for(let Mt of[-1,1]){for(let ot=0;ot<5;ot++){let Xt=ot*.006;q(ot%2?13289663:12500148,[[0,.062+Xt*.34,.035-Xt,.006],[Mt*.019,.058+Xt*.25,.041-Xt,.007],[Mt*.036,.045+Xt*.21,.039-Xt,.009],[Mt*.047,.029,.03-Xt,.009],[Mt*.053,.008,.015-Xt,.007],[Mt*.051,-.011,.005-Xt,.002]],7)}q(10591892,[[Mt*.006,.009,.053,.0016],[Mt*.015,.011,.052,.0027],[Mt*.026,.009,.047,.0025],[Mt*.037,.005,.034,5e-4]],6),q(13156274,[[Mt*.009,-.011,.05,5e-4],[Mt*.019,-.013,.047,.001],[Mt*.026,-.013,.042,.001],[Mt*.034,-.009,.036,3e-4]],5),q(12695206,[[Mt*.011,-.027,.049,5e-4],[Mt*.017,-.033,.048,.001],[Mt*.022,-.039,.044,4e-4]],5),Pt(13289920,Mt*.023,-.055,.037,.016,.018,.009,-Mt*.21,7,4)}F(null)}l(zt,"wrapElder");let Jt=h(yt,-.008,.651,.129);Jt.rotation.z=.285;for(let[st,Q,q]of[[-.008,.082,.003],[.008,.066,-.008]])a(Jt,new We(.012,.0046,5,12),_,st,Q,q).scale.y=1.25,p(Jt,_,[st,Q-.017,q],[st,Q-.137,q],.0049,6),u(Jt,_,st+.007,Q-.129,q,.02,.013,.007),u(Jt,_,st+.014,Q-.129,q,.004,.018,.007);let mt=h(yt,.07,.526,.097,-.22);mt.rotation.z=-.21,u(mt,b,0,0,0,.072,.124,.029),u(mt,T,-.003,0,0,.069,.117,.02),u(mt,y,0,-.042,.014,.064,.003,.003),Li(Math.sin(Yt)*Kt,Math.cos(Yt)*Kt,.934,.812,Yt);for(let st of[-.109,.501]){let Q=c(t,st,16.245);u(Q,d,0,2.559,0,.376,3.311,.382),u(Q,v,0,1.027,0,.388,.254,.402);for(let[q,Pt,F]of[[4.158,.446,.104],[4.247,.546,.074],[4.356,.607,.154]])u(Q,m,0,q,0,Pt,F,Pt*.84);Bc(Math.sin(st)*16.245,Math.cos(st)*16.245,.217)}let B=h(t,.94,5.907,16.42,.413);p(t,_,[.94,5.907,16.06],[.94,5.907,16.47],.044),B.rotation.x=.199;for(let[st,Q,q,Pt,F]of[[_,.043,.063,.093,.148],[_,.233,.235,.054,.25],[M,.353,.211,.211,.012],[_,.367,.031,.043,.046]])f(B,st,0,0,Q,Pt,F,q,16).rotation.x=Math.PI/2;let K=o(16777215,null,{side:Ve,vertexColors:!0}),A=new Ce;A.setAttribute("position",new oe([0,0,0,-1,.66,.32,0,.81,.32,1,.66,.32,-.55,.752,.75,0,.87,.75,.55,.752,.75,0,.52,1],3)),A.setAttribute("color",new oe([3494956,4351276,8495178,4808491,6258740,9150536,6781225,4546603].flatMap(st=>new ue(st).toArray()),3)),A.setIndex([0,1,2,0,2,3,1,4,2,2,4,5,2,5,3,3,5,6,4,7,5,5,7,6]),A.computeVertexNormals();function W(st,Q,q,Pt,F=!1,ht=1){let Ut=h(st,Q,q,Pt);Ut.scale.setScalar(ht);let Bt=F?v:w;f(Ut,Bt,0,.157,0,.134,.312,.191,10,!0),f(Ut,Bt,0,.277,0,.195,.052,.202,10,!0),a(Ut,new Ci(.186,10),b,0,.313,0,!1).rotation.x=-Math.PI/2;let Mt=F?4:1;for(let ot=0;ot<Mt;ot++){let Xt=ot*2.37+.34,ce=F?.044+.118*e():0,xe=F?.631+.621*e():.309,ye=ce*Math.sin(Xt),Be=ce*Math.cos(Xt);F&&p(Ut,b,[ye*.42,.29,Be*.51],[ye,xe,Be],.007,4);for(let Oe=0;Oe<(F?7:10);Oe++){let nn=a(Ut,A,K,ye,xe,Be,!1);nn.rotation.order="YXZ",nn.rotation.y=Oe*2.4+Xt,nn.rotation.x=F?.19+e()*.69:-e()*.91,nn.scale.set((F?.017:.044)*(.72+e()*.62),.093+e()*.164,.123+e()*.183)}}}l(W,"pot");for(let st of[-.245,-.147,.141,.168,.543]){let Q=c(t,st,16.551,.9);W(Q,0,0,0,!0,st>0?.984:.906),Bc(Q.position.x,Q.position.z,.178)}for(let st of[-.188,.13,.59,1.35]){let Q=c(t,st,0);for(let[q,Pt]of[[16.926,.91],[17.356,.897],[18.746,.183]])f(Q,D,0,Pt+.432,q,.022,.878,.022,8),f(Q,D,0,Pt+.019,q,.055,.039,.055,8);for(let q of[1.329,1.779])p(Q,D,[0,q,16.926],[0,q,17.356],.024),p(Q,D,[0,q,17.356],[0,q-.731,18.746],.024);Li(Math.sin(st)*17.832,Math.cos(st)*17.832,.071,1.86,st)}let H=new lr([[.108,0],[.064,.103],[.096,.167],[.103,.302],[.061,.353],[.051,.468],[.106,.568]].map(([st,Q])=>new Qt(st,Q)),6),lt=17.323;for(let st=0;st<3;st++){let Q=-.851-.346*st,q=lt,Pt=c(t,Q,q*Math.cos(.173),.898),F=2*q*Math.sin(.173);u(Pt,P,0,.056,0,F+.033,.112,.293),u(Pt,P,0,.731,0,F+.05,.116,.338),Li(Pt.position.x,Pt.position.z,F+.04,.329,Q);for(let ht=0;ht<16;ht++){let Ut=(ht-7.5)*F/16;a(Pt,H,g,Ut,.108,0),f(Pt,w,Ut,.41,0,.107,.022,.1,6,!0)}for(let ht=0;ht<11;ht++)W(Pt,(ht-5)*F/11,.788,0,!1,.73+e()*.35)}let nt=-2.103,rt=c(t,nt,20.707);Bc(rt.position.x,rt.position.z,3.136);let pt=c(t,nt,16.91);Li(pt.position.x,pt.position.z,3.186,2.358,nt),u(pt,d,0,2.083,0,3.156,4.16,2.53),u(pt,w,0,4.215,0,3.45,.129,2.719);for(let st of[-1,1])u(pt,I,1.584*st,2.428,0,.033,1.352,1.383),u(pt,v,1.609*st,1.751,0,.126,.074,1.467);let Nt=l((st,Q,q,Pt,F=q)=>{f(rt,st,0,Q,0,q,Pt,F,8).rotation.y=Math.PI/8},"oct");Nt(St,.403,3.24,.82),Nt(d,2.502,3.134,3.408);for(let[st,Q,q,Pt]of[[m,3.781,3.168,.079],[C,3.862,3.194,.088],[m,3.944,3.247,.086],[C,4.047,3.301,.129],[v,4.206,3.41,.142]])Nt(st,Q,q,Pt);Nt(x,4.811,3.395,1.083,.552),Nt(_,5.376,.644,.101),Nt(x,6.132,.785,.371,.049),Nt(_,5.956,.781,.068);for(let st=0;st<8;st++){let Q=st*Math.PI/4,q=c(rt,Q,2.9),Pt=c(rt,Q+.125*Math.PI,0);if(p(Pt,w,[0,4.27,3.39],[0,5.352,.542],.023,4),f(Pt,b,0,5.68,.593,.043,.56,.043,5),f(Pt,d,0,2.338,3.08,.159,2.996,.159,10,!0),f(Pt,m,0,3.776,3.08,.17,.242,.268,10),f(Pt,C,0,3.906,3.08,.278,.061,.278,10),u(Pt,_,0,3.172,3.246,.061,.198,.118),f(Pt,T,0,3.2,3.366,.051,.17,.085,6),f(Pt,D,0,3.319,3.366,.114,.08,.017,6),st!==4)if(st===1){u(q,v,0,2.323,.009,1.254,2.541,.064),u(q,_,0,2.323,.057,1.15,2.449,.051);for(let ht=0;ht<13;ht++){let Ut=(ht-6)*.078;u(q,ht%2===0?m:T,Ut,2.354,.096,.081,2.186,.022).rotation.y=(ht%2===0?1:-1)*.34,u(q,ht%2===0?v:x,Ut,3.34,.127,.081,.317,.022).rotation.y=(ht%2===0?1:-1)*.38}for(let ht of[-.54,.54])u(q,D,ht,2.323,.149,.049,2.417,.071);for(let ht of[1.126,2.274,3.519])u(q,D,0,ht,.148,1.121,.06,.071);for(let ht=0;ht<4;ht++){let Ut=.802-.191*ht,Bt=.813+.36*ht;u(q,St,0,Ut/2,Bt/2,2.468,Ut,Bt),u(q,P,0,Ut-.022,Bt-.18,2.496,.049,.367)}let F=nt+Q;Li(rt.position.x+3.944*Math.sin(F),rt.position.z+3.944*Math.cos(F),2.489,1.925,F)}else{u(q,I,0,2.387,.016,1.304,1.207,.036),u(q,v,0,1.77,.072,1.44,.146,.18),a(q,new Ci(.652,16,0,Math.PI),I,0,2.99,.034),a(q,new We(.647,.036,4,16,Math.PI),_,0,2.99,.055);for(let F of[-.643,-.325,0,.325,.643])u(q,_,F,2.387,.055,.034,1.207,.04);for(let F of[2.171,2.58,2.99])u(q,_,0,F,.055,1.307,.035,.04);for(let F of[-.789,0,.789])p(q,_,[0,2.99,.061],[.649*Math.sin(F),2.99+.649*Math.cos(F),.061],.019,4)}}let Dt=[15191244,14864586,14865613,16370111].map(st=>o(st,cn("iron"),{roughness:.74,side:Ve}));for(let st of Dt)st.bumpMap=cn("roof",1.24,1),st.bumpScale=.024,st.onBeforeCompile=Q=>{Q.uniforms.patina={value:cn("concrete")},Q.fragmentShader=`uniform sampler2D patina;
`+Q.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
    vec3 scuff=texture2D(patina,vMapUv*.68).rgb;
    float sheet=fract(sin(floor(vMapUv.x*4.0)*12.141+floor(vMapUv.y*1.44)*32.1)*2564.);
    float worn=smoothstep(.33,.78,scuff.r+.13*sheet);
    diffuseColor.rgb=mix(diffuseColor.rgb,scuff*vec3(.54,.58,.61),.34*worn);
    diffuseColor.rgb*=.89+.18*sheet;
    vec2 folds=fract(vMapUv*vec2(4.,1.44));diffuseColor.rgb*=1.-.23*(1.-smoothstep(.0,.017,min(folds.x,folds.y)));`)};let L=o(5716532),E=o(14933968,cn("wall")),j=20,xt=7.01,wt=10.54,Tt=l(st=>Ae(wt,xt,(st-3.42)/(17.46-3.42)),"roofY");for(let st=0;st<j;st++){let Q=ke*st/j,q=c(t,Q,0),Pt=Math.PI/j,F=[],ht=[],Ut=[];for(let ot=0;ot<=12;ot++){let Xt=(ot/6-1)*Pt;for(let xe of[3.42,17.46])F.push(Math.sin(Xt)*xe,Tt(xe),Math.cos(Xt)*xe),ht.push(.46+Math.sin(Xt)*xe/2.8,xe*.241+st*.171);let ce=ot*2;ot&&Ut.push(ce-2,ce-1,ce,ce,ce-1,ce+1)}let Bt=new Ce;Bt.setAttribute("position",new oe(F,3)),Bt.setAttribute("uv",new oe(ht,2)),Bt.setIndex(Ut),Bt.computeVertexNormals(),a(q,Bt,Dt[st%4]);let Mt=c(t,Q+Pt,0);u(Mt,E,0,8.82,10.44,.19,.072,14.51).rotation.x=.246;for(let ot of[4.2,7.8,11.4,15,17.2])f(Mt,D,0,Tt(ot)+.101,ot,.039,.027,.031,6)}f(t,L,0,6.914,0,17.455,.216,17.464,200,!0),f(t,b,0,6.8,0,17.44,.036,17.44,200,!0),f(t,b,0,7.186,0,16.39,.037,16.39,128);let Zt=o(3251702,cn("wall",7,1)),kt=o(16711158,cn("wall",4,1));f(t,Zt,0,11.953,0,3.58,3.035,3.58,96);for(let[st,Q,q,Pt]of[[10.48,3.8,.155,m],[10.67,3.715,.176,v],[11.08,3.618,.103,x],[13.26,3.676,.14,v],[13.405,3.766,.146,C],[13.52,3.76,.084,m]])f(t,Pt,0,st,0,Q,q,Q,96);for(let st=0;st<10;st++){let Q=c(t,st*ke/10,3.588,12.116);u(Q,x,0,0,0,1.745,1.584,.132),u(Q,I,0,0,.074,1.574,1.376,.064);for(let q=0;q<=4;q++)u(Q,C,(q-2)*.409,0,.127,q%2===0?.068:.031,1.49,.079);for(let q of[-.712,.287,.712])u(Q,C,0,q,.127,1.726,.067,.08);u(Q,m,0,-.777,.093,1.86,.085,.243),u(Q,v,0,.811,.026,1.86,.109,.261)}let Gt=a(t,new Ri(3.631,80,23,0,ke,0,Math.PI/2),kt,0,13.553,0);Gt.scale.y=.865;for(let st=0;st<16;st++){let Q=c(t,st*ke/16,0,13.546),q=a(Q,new We(3.64,.022,4,26,Math.PI/2),st%4===0?m:g);q.rotation.y=-Math.PI/2,q.scale.y=.866}function Vt(st,Q,q,Pt){let F=q*.059;u(st,Pt,0,Q+q*.5,0,F,q,F*.85),u(st,Pt,0,Q+q*.69,0,q*.584,F,F*.85),f(st,m,0,Q+.07,0,F*1.49,.225,F*.96,10)}l(Vt,"cross"),Vt(t,16.61,3.47,C);let Lt=c(t,-2.36,0,13.59);for(let st=0;st<14;st++){let Q=st*.103;p(Lt,D,[-.227,3.27*Math.sin(Q),3.76*Math.cos(Q)],[.227,3.27*Math.sin(Q),3.76*Math.cos(Q)],.019);for(let q of[-.227,.227])p(Lt,D,[q,3.27*Math.sin(Q),3.76*Math.cos(Q)],[q,3.27*Math.sin(Q+.103),3.76*Math.cos(Q+.103)],.022)}$t();function $t(){let Q=c(t,-.59,17.605);Li(Math.sin(-.59)*17.605,Math.cos(-.59)*17.605,2.94,2.93,-.59),u(Q,v,0,.66,0,2.99,1.32,2.89);for(let q of[-.629,0,.629])W(Q,q,1.418,1.205,!1,.98);for(let q=0;q<4;q++){let Pt=c(Q,q*Math.PI/2,1.237);u(Pt,d,1.215,4.21,0,.462,6.02,.455),q===0&&a(Pt,new on(1.92,3.25),ut,0,2.91,.055,!1),u(Pt,m,1.015,4.24,.168,.08,5.928,.13),u(Pt,d,0,7.121,0,2.51,.75,.389);for(let ht of[1.29,4.57]){u(Pt,m,0,ht,0,2.6,.122,.58),u(Pt,g,0,ht+.94,.02,2.16,.106,.238);for(let Ut=-3;Ut<=3;Ut++)f(Pt,d,Ut*.256,ht+.505,0,.052,.862,.053,7,!0),f(Pt,d,Ut*.256,ht+.467,0,.085,.332,.058,8)}let F=a(Pt,new We(.972,.096,6,20,Math.PI),C,0,6.26,.17);F.scale.y=.618;for(let ht of[-.634,.634])u(Pt,d,ht,6.683,0,.694,.378,.361);u(Pt,m,0,7.515,0,3.054,.147,.639)}for(let q of[-.31,.31])p(Q,_,[q,1.35,.9],[q,8.673,-.32],.041);for(let q=0;q<23;q++)p(Q,_,[-.31,1.48+q*.31,.87-q*.052],[.31,1.48+q*.31,.87-q*.052],.029);f(Q,C,0,7.673,0,1.819,.225,1.819,8);for(let q=0;q<8;q++){let Pt=c(Q,(q+.5)*Math.PI/4,1.361);for(let[F,ht]of[[9.11,2.81],[11.66,2.19]]){u(Pt,d,.555,F,0,.33,ht,.29),u(Pt,d,0,F+ht*.5-.2,0,1.202,.41,.267);let Ut=a(Pt,new We(.419,.065,7,12,Math.PI),g,0,F+ht*.5-.72,.08);u(Pt,m,0,F-ht/2+.578,0,.968,.073,.193);for(let Bt of[-.216,0,.216])f(Pt,C,Bt,F-ht/2+.285,0,.046,.564,.058,7,!0)}}for(let[q,Pt,F,ht]of[[10.436,1.598,.22,m],[10.59,1.657,.147,C],[12.732,1.658,.162,g],[12.878,1.748,.135,v],[12.966,1.82,.104,C]])f(Q,ht,0,q,0,Pt,F,Pt,8);f(Q,y,0,11.661,0,.451,.57,.264,24),f(Q,y,0,11.328,0,.519,.116,.457,24),f(Q,_,0,12.146,0,.054,.555),f(Q,m,0,13.59,0,1.861,1.16,.137,8),Vt(Q,14.1,1.453,g)}l($t,"belfry"),cp(t)}l(P2,"makeChurch");function D2(i){let{scene:t,ground:e,groundRaw:n,blockBox:s,blockCircle:r,texture:o,batch:a}=i,h=new rn,c=i.random(87304),u=l((mt,B,K)=>new ct(mt,B,K),"V"),f=Math.PI*2,p=u(0,1,0);h.name="Crossing and devotional terrace",t.add(h),i.outskirts=h;let d=l((mt,B,K=.88,A=0)=>new On({color:mt,map:B?o(B):null,roughness:K,metalness:A,side:Ve}),"paint"),m=d(13092028,"concrete"),v=d(15065303,"concrete"),x=d(16579568,"wall"),g=d(14605007,"wall"),C=d(8421228,"concrete"),_=d(13287594,"stone"),T=d(7828069,"stone"),D=d(16379870,"road"),y=d(7630178),M=d(4407100,null,.72,.3),I=d(2237218),w=d(9671052,null,.58,.25),b=d(6648946,null,.28,.16),P=d(16495654),O=d(2828580);function V(mt,B,K,A=h,W=!0){let H=new Fe(mt,B);return H.position.copy(K),H.castShadow=W,H.receiveShadow=!0,A.add(H),H}l(V,"add");function Y(mt,B,K,A,W,H,lt,nt=h,et=2.7){let rt=new ri(W,H,lt);if(mt.map){let pt=rt.attributes.uv;for(let Nt=0;Nt<24;Nt++){let Dt=Nt>>3;pt.setXY(Nt,pt.getX(Nt)*(Dt===0?lt:W)/et,pt.getY(Nt)*(Dt===1?lt:H)/et)}}return V(rt,mt,u(B,K,A),nt)}l(Y,"box");function X(mt,B,K,A,W=A,H=h,lt=8,nt=!0){Ee&&(lt=A<.02?3:Math.max(6,Math.round(lt*.75)));let et=K.clone().sub(B),rt=V(new qn(W,A,et.length(),lt,1,!nt),mt,B.clone().lerp(K,.5),H,nt);return rt.quaternion.setFromUnitVectors(p,et.normalize()),rt}l(X,"rod");function tt(mt,B,K){let A=new Ce;return A.setAttribute("position",new oe(mt,3)),A.setAttribute("uv",new oe(B,2)),A.setIndex(K),A.computeVertexNormals(),A}l(tt,"geom");function Z(mt,B,K,A,W,H,lt,nt,et=3,rt=0){let pt=[],Nt=[],Dt=[];for(let L=0;L<=lt;L++)for(let E=0;E<=H;E++){let j=B+(K-B)*E/H,xt=A+(W-A)*L/lt,wt=L*(H+1)+E;pt.push(j,nt(j,xt)+rt,xt),Nt.push(j/et,-xt/et),E<H&&L<lt&&Dt.push(wt,wt+H+1,wt+1,wt+1,wt+H+1,wt+H+2)}return V(tt(pt,Nt,Dt),mt,u(0,0,0),h,!1)}l(Z,"patch");let J=l((mt,B)=>e(0,B),"grade");D.bumpMap=o("concrete"),D.bumpScale=.025;let ut=Z(D,-3,3,56,167,18,111,J,4.6,.035),vt=[];for(let mt=0;mt<=111;mt++)for(let B=0;B<=18;B++){let K=Math.abs(B/3-3),A=mt+56,W=Math.exp(-(((K-1.02+.08*Math.cos(A*.34))/.29)**2)),H=Math.min(1,Math.max(0,(K-2.28)*1.52)),lt=1-.073*W-.27*H+.04*Math.cos(.53*A+B*.25)+.047*Math.sin(.21*A-B*.62);vt.push(lt,lt,lt-.057*H)}ut.geometry.setAttribute("color",new oe(vt,3)),D.vertexColors=!0,Z(y,-.009,.009,56,167,1,222,J,1,.041);for(let mt=0;mt<25;mt++){let B=56+mt*4.4;if(Z(y,-3,3,B-.011,B+.011,2,1,J,1,.042),mt%3!==1)continue;let K=(c()>.5?1:-1)*2.985,A=B+.35+c()*3,W=-Math.sign(K);for(let H=0;H<7;H++){let lt=K+W*(.035+.28*c()),nt=A+(c()-.46)*.38;X(y,u(K,J(K,A)+.036,A),u(lt,J(lt,nt)+.036,nt),.009,.007,h,4,!1),K=lt,A=nt}}for(let mt of[-1,1])for(let[B,K]of[[56,100],[124,167]]){let A=mt===-1?-3.22:2.965;Z(m,A,A+.255,B,K,1,2*(K-B),J,2.8,.045),Z(m,mt===-1?-3.26:3.22,mt===-1?-3.22:3.26,B,K,1,2*(K-B),(W,H)=>J(W,H)+.045-4.3*(Math.abs(W)-3.22))}let gt=J(0,112);Y(m,0,gt-.175,112,6.55,.39,24.5);for(let mt of[-1,1]){Y(C,mt*2.48,gt-.61,112,.55,.55,24.45),Y(g,mt*3.06,gt+.145,112,.4,.245,24.3),Y(x,mt*3.06,gt+.827,112,.21,.205,24.35),Y(v,mt*3.06,gt+.93,112,.245,.04,24.38),s(mt*3.04,112,.45,24.9);for(let B=0;B<=12;B++){let K=100+B*2;Y(g,mt*3.06,gt+.47,K,.275,.75,.32),Y(m,mt*3.06,gt+.29,K,.3,.12,.39),B%3===0&&Y(P,mt*2.913,gt+.66,K,.014,.083,.1)}for(let B of[-1,1]){let K=112+12*B;Y(O,mt*3.05,gt+.536,K+B*.093,.5,1.025,.61);for(let A=0;A<3;A++){let W=Y(P,mt*3.05,gt+.207+A*.313,K+B*.406,.538,.132,.015);W.rotation.z=mt*.455,Y(P,mt*3.05-mt*.254,gt+.092+A*.313,K+B*.093,.014,.126,.6)}Y(v,mt*3.05,gt+1.065,K+B*.095,.547,.073,.644),Y(m,mt*4.05,gt-1.63,K+B*.55,.43,3.27,2.95).rotation.y=mt*B*.82,Y(C,mt*4.05,-5.58,K+B*.55,.455,.48,2.95).rotation.y=mt*B*.82,mt===1&&Y(m,0,gt-1.81,K+B*1.76,6.42,3.65,3.53)}}for(let mt of[100,108,116,124])if(Y(m,0,gt-.91,mt,6.17,.41,.82),mt===100||mt===124)Y(m,0,gt-2.03,mt,6.55,3.03,.76),Y(C,0,-5.56,mt,6.57,.62,.8);else for(let B of[-1,1])X(m,u(B*2.05,-6.75,mt),u(B*2.05,gt-1.08,mt),.47,.37,h,16),X(C,u(B*2.05,-6.03,mt),u(B*2.05,-5.39,mt),.5,.45,h,16);for(let mt of[100,124])Y(M,0,gt+.038,mt,5.61,.008,.065);for(let mt=0;mt<7;mt++){let B=-17+mt*1.67;Z(mt%4===2?m:v,B,B+1.655,97.6,102,3,16,n,2.7,.072)}let Wt=[[-7.2,57.5],[-3.54,71],[-3.54,97.6],[-3.54,126.4],[-3.54,147],[-3.54,165]],Yt=null;for(let[mt,[B,K]]of Wt.entries()){let A=e(B,K),W=u(B,A+8.55,K);if(mt){X(m,u(B,A-.35,K),u(B,A+8.64,K),.16,.084,h,11),r(B,K,.165),Y(M,B,A+8.35,K,2.02,.083,.11);for(let H of[-1,1])X(M,u(B,A+7.69,K),u(B+H*.77,A+8.346,K),.025);for(let H of[2.7,6.9,7.66,8.25])X(w,u(B,A+H,K),u(B,A+H+.055,K),.164-H*.008);for(let H of[-.85,0,.85]){X(b,u(B+H,A+8.36,K),u(B+H,A+8.56,K),.04);for(let et=0;et<3;et++)X(b,u(B+H,A+8.41+et*.047,K),u(B+H,A+8.44+et*.047,K),.061);let lt=Yt.clone();lt.x+=H;let nt=Ee?7:12;for(let et=1;et<=nt;et++){let rt=et/nt,pt=Yt.clone().lerp(W,rt);pt.x+=H,pt.y-=.082*(W.z-Yt.z)*rt*(1-rt),X(I,lt,pt,.013,.013,h,5,!1),lt=pt}}(mt===2||mt===3)&&(X(w,u(B,A+6.89,K),u(B+1.05,A+7.44,K),.037),X(w,u(B+1.05,A+7.44,K),u(B+1.62,A+7.44,K),.036),Y(w,B+1.72,A+7.43,K,.62,.105,.237),Y(x,B+1.74,A+7.371,K,.53,.033,.185))}Yt=W}Z(v,2.98,11.82,81.77,84.24,18,8,e,2.7,.054),Z(m,7.6,12.28,80.85,85.18,10,10,e,2.65,.059);for(let mt of[4.25,5.52,6.79])Z(y,mt,mt+.015,81.77,84.24,1,5,e,1,.059);for(let[mt,B]of[14.5,18.7,22.55].entries())for(let A=0;A<15;A++){let W=71.9+(A+.5)*1.43,H=e(B,W)+.92;A===0||A===14||mt===2&&(A===1||A>11)||(Y(_,B,H-1.06,W,.49,2.12,1.43+.003,h,1.96),Y(T,B,H+.008,W,.555,.096,1.43+.003,h,2.04),s(B,W,.5,1.43+.001),A%4===0&&Y(_,B-.055,H-.51,W,.535,1.25,.39,h,1.96))}let Kt=new rn;Kt.name="Wayside cross",Kt.position.set(10,e(10,83),83),Kt.rotation.y=-1.03,h.add(Kt);function jt(mt,B,K,A,W,H,lt){return Y(mt,B,K,A,W,H,lt,Kt,2.36)}l(jt,"atShrine");let St=Kt.localToWorld(u(0,0,.415));s(St.x,St.z,2.65,2.19,Kt.rotation.y),jt(_,0,.012,.415,2.64,.4,2.18),jt(v,0,.233,.415,2.69,.105,2.24),jt(g,0,.349,.426,2.49,.155,2.042),jt(x,0,3.43,0,.487,6.34,.374),jt(x,0,4.766,0,3.882,.49,.369),jt(v,0,6.608,0,.496,.027,.39),jt(v,0,5.016,0,3.904,.022,.386),zt(),Jt(),yt(),a(h);function yt(){let mt=[],B=[],K=[],A=[],W=[8427334,6384934,3429663,8557369,8298307,9477443,11837522,12033133,8478773].map(rt=>new ue(rt)),H=l((rt,pt)=>W[rt+Math.floor(c()*(pt-rt))],"choose");function lt(rt,pt,Nt,Dt,L,E,j,xt){let wt=mt.length/3,Tt=Math.sin(Dt),Zt=Math.cos(Dt),kt=.09*L,Gt=E*(.44+c()*.56);mt.push(rt,pt,Nt,rt+Tt*L*.54+Zt*j,pt+Gt*.84+kt,Nt+Zt*L*.54-Tt*j,rt+Tt*L,pt+Gt*.62+E*.14,Nt+Zt*L,rt+Tt*L*.54-Zt*j,pt+Gt+kt,Nt+Zt*L*.54+Tt*j);for(let Vt of[.33,.78,1,.94])A.push(xt.r*Vt,xt.g*Vt,xt.b*Vt);B.push(.5,0,1,.5,.5,1,0,.5),K.push(wt,wt+2,wt+1,wt,wt+3,wt+2)}l(lt,"blade");for(let rt of[13.91,18.06,21.92])for(let pt=0;pt<48;pt++){let Nt=74.5+c()*16.25,Dt=rt+(c()-.5)*.45,L=e(Dt,Nt)-.061,E=.48+c();for(let j=0;j<11;j++)lt(Dt,L,Nt,j*2.4+pt,.27*E*c()+.1,(.12+c()*.39)*E,.023*E+.027*c(),H(0,6))}for(let rt=0;rt<287;rt++){let pt=56.5+c()*109.4,Nt=(c()>.5?1:-1)*(3.34+c()**2*1.31);if(!(pt>96&&pt<128||Nt>0&&pt>81.43&&pt<84.53))for(let Dt=0;Dt<7;Dt++){let L=Nt+c()*.14-.07,E=pt+c()*.22-.11;lt(L,e(L,E)-.053,E,Dt*2.4+rt,.074+c()*.188,.081+c()*.31,.011+c()*.018,H(0,7))}}for(let rt=0;rt<251;rt++){let pt=57.5+c()*106,Nt=(c()>.5?1:-1)*(2.93-c()**3*1.13);pt>99&&pt<125||lt(Nt,J(Nt,pt)+.043,pt,f*c(),.07+c()*.186,.004,.013+c()*.031,H(6,9))}let nt=tt(mt,B,K);nt.setAttribute("color",new oe(A,3));let et=d(16777215);et.vertexColors=!0,V(nt,et,u(0,0,0),h,!1)}l(yt,"plantVerges");function zt(){let mt=d(16231993,null,.39,.26),B=d(14190628,null,.46,.27),K=d(10901526,null,.46,.22),A=d(16764007,null,.37,.26),W=l((et,rt,pt,Nt,Dt,L,E,j=Kt)=>{let xt=V(new Ri(1,Dt<.06?7:13,Dt<.06?5:9),et,u(rt,pt,Nt),j);return xt.scale.set(Dt,L,E),xt},"ball");function H(et,rt,pt=0,Nt=0,Dt=12,L=Kt,E=3){let j=new gs(rt.map(([Gt,Vt,Lt])=>u(Gt,Vt,Lt))),xt=(rt.length-1)*E,wt=[],Tt=[],Zt=[],kt=u(0,0,1);for(let Gt=0;Gt<=xt;Gt++){let Vt=Gt/xt,Lt=Math.min(rt.length-2,Math.floor(Gt/E)),$t=rt[Lt],st=rt[Lt+1],Q=Gt/E-Lt,q=j.getPoint(Vt),Pt=j.getTangent(Vt);kt.addScaledVector(Pt,-kt.dot(Pt)),kt.lengthSq()<1e-7&&(kt=u(0,1,0).cross(Pt)),kt.normalize();let F=u(0,0,0).crossVectors(Pt,kt).normalize(),ht=Ic.lerp($t[3],st[3],Q),Ut=Ic.lerp($t[4]??$t[3],st[4]??st[3],Q);for(let Bt=0;Bt<Dt;Bt++){let Mt=f*Bt/Dt,ot=Mt*pt+Vt*1.34,Xt=1+Nt*(Math.sin(ot)+.35*Math.cos(2*ot+Vt*3.1)),ce=q.clone().addScaledVector(F,Math.cos(Mt)*ht*Xt).addScaledVector(kt,Math.sin(Mt)*Ut*Xt);wt.push(...ce.toArray()),Tt.push(Bt/Dt,Vt);let xe=Gt*Dt+Bt,ye=Gt*Dt+(Bt+1)%Dt;Gt<xt&&Zt.push(xe,xe+Dt,ye,ye,xe+Dt,ye+Dt)}}for(let Gt=1;Gt<Dt-1;Gt++){let Vt=Dt*xt;Zt.push(0,Gt,Gt+1,Vt,Vt+Gt+1,Vt+Gt)}V(tt(wt,Tt,Zt),et,u(0,0,0),L)}l(H,"fold");function lt(et,rt,pt,Nt,Dt,L,E){let j=new rn;Kt.add(j),j.position.set(et,rt,pt),j.rotation.set(Nt,Dt,L,"ZYX");let xt=48,wt=32,Tt=[],Zt=[],kt=[];function Gt(Vt,Lt,$t,st){return Math.exp(-Vt*Vt/($t*$t)-Lt*Lt/(st*st))}l(Gt,"bump");for(let Vt=0;Vt<=wt;Vt++)for(let Lt=0;Lt<xt;Lt++){let $t=Lt*f/xt,st=Math.PI*(Vt/wt-.5),Q=Math.sin(st),q=Math.sin($t)*Math.cos(st),Pt=Math.abs(q),F=Math.cos($t)*Math.cos(st);F>0&&(F+=.2*Gt(q,Q+.11,.122,.32)+.148*Gt(q,Q+.202,.16,.087)+.078*Gt(Pt-.407,Q+.203,.213,.166)-.117*Gt(Pt-.385,Q-.025,.205,.131)+.096*Gt(Pt-.343,Q-.149,.26,.081)+.069*Gt(q,Q+.394,.312,.084)+.078*Gt(q,Q+.728,.31,.206)),Tt.push(.143*q*(1+Math.min(Q,0)*.257),.197*Q,.154*F),Zt.push(Lt/xt,Vt/wt);let ht=Vt*xt+Lt,Ut=Vt*xt+(Lt+1)%xt;Vt<wt&&kt.push(ht,Ut,ht+xt,Ut,Ut+xt,ht+xt)}V(tt(Tt,Zt,kt),mt,u(0,0,0),j);for(let Vt of[-1,1])H(K,[[Vt*.023,.004,.15,.001],[Vt*.057,-.004,.132,.004],[Vt*.086,.013,.118,.001]],0,0,6,j),H(B,[[Vt*.016,.036,.156,.002],[Vt*.056,.042,.152,.009],[Vt*.095,.024,.115,.001]],0,0,6,j),W(mt,Vt*.126,-.018,-.016,.027,.043,.029,j);if(H(K,[[-.036,-.084,.141,.001],[0,-.082,.156,.0035],[.036,-.084,.141,.001]],0,0,6,j),W(E?K:B,0,.037,-.041,.166,.186,.166,j),E){H(B,[[0,-.102,.072,.105,.051],[0,-.146,.082,.092,.076],[.013,-.218,.076,.031,.043]],7,.067,29,j);for(let Vt of[-1,1]){H(B,[[0,-.065,.163,.009],[Vt*.054,-.077,.143,.019],[Vt*.083,-.142,.111,.019]],0,0,8,j);for(let Lt=0;Lt<4;Lt++)H(Lt===1?K:B,[[0,.17,.017+.026*Lt,.03],[Vt*.13,.107,-.035+.036*Lt,.043],[Vt*.155,-.013,-.073+.033*Lt,.037],[Vt*.142,-.131,-.102+.035*Lt,.044],[Vt*.174,-.217,-.147+.035*Lt,.008]],0,0,7,j,2)}}else{W(B,0,.027,-.069,.203,.219,.195,j);let Vt=[[-.2,-.228,.072,.057],[-.173,.002,.083,.043],[-.134,.143,.103,.054],[0,.192,.117,.052],[.134,.143,.103,.054],[.173,.002,.083,.043],[.2,-.228,.072,.057]];H(mt,Vt,0,0,12,j),H(A,Vt.map(([Lt,$t,st])=>[Lt,$t,st+.047,.009]),0,0,7,j)}}l(lt,"carvedHead");function nt(et,rt,pt,Nt,Dt){W(mt,et,rt,pt,.067,.074,.038).rotation.z=Nt;for(let L=0;L<4;L++){let E=(L-1.5)*.028,j=.118+(L===0?-.025:L===2?.013:0),xt=l((wt,Tt,Zt,kt)=>[et+Math.cos(Nt)*wt+Math.sin(Nt)*Tt,rt+Math.sin(Nt)*wt-Math.cos(Nt)*Tt,pt+Zt,kt],"p");H(mt,[xt(E,.032,0,.019),xt(E,.094,.015,.016),xt(E*.87,j+.031,.037,.008)],0,0,6,Kt,2)}H(mt,[[et,rt,pt,.03],[et+.055*Dt,rt-.019,pt+.034,.023],[et+.072*Dt,rt-.048,pt+.045,.011]],0,0,7)}l(nt,"hand"),H(B,[[0,.412,.654,.82,.62],[.01,.51,.68,.778,.567],[0,.836,.654,.645,.472],[-.03,1.19,.672,.603,.457],[-.021,1.432,.59,.484,.364],[-.051,1.69,.54,.32,.238],[-.025,1.968,.546,.365,.227],[-.06,2.094,.525,.304,.19],[-.064,2.229,.509,.161,.142]],14,.067,60);for(let et of[-1,1])H(mt,[[.46*et,.42,1.052,.249,.125],[.374*et,.641,1.014,.177,.139],[.322*et,1.063,.967,.203,.183],[.26*et,1.255,.907,.184,.17]],6,.078,24),H(B,[[-.085+.138*et,2.444,.606,.081,.105],[-.065+.245*et,2.177,.526,.111,.186],[-.058+.312*et,2.041,.483,.167,.234],[.412*et,1.823,.417,.167,.224],[.579*et,1.195,.443,.162,.226],[.724*et,.413,.49,.181,.329]],5,.094,22),H(mt,[[-.082+et*.171,2.264,.703,.033],[-.065+et*.248,2.042,.727,.062],[-.02+et*.188,1.87,.758,.057],[et*.068,1.767,.797,.039],[.018*et,1.687,.786,.028]],3,.09,14),H(A,[[-.082+et*.166,2.237,.739,.009],[-.065+et*.216,2.042,.765,.008],[-.02+et*.146,1.87,.786,.008],[et*.056,1.767,.823,.008],[.015*et,1.687,.808,.007]],0,0,6),H(mt,[[et*.693,.418,.959,.053],[et*.607,.707,.843,.049],[et*.561,1.134,.817,.068],[et*.455,1.412,.721,.037],[et*.433,1.65,.549,.008]],0,0,8);H(mt,[[-.052,2.038,.585,.134],[-.065,2.241,.635,.108],[-.089,2.333,.686,.112]]),lt(-.091,2.372,.684,.308,-.341,.157,!1),H(mt,[[-.006,1.812,.782,.017],[.094,1.848,.786,.021],[.192,1.928,.754,.019],[.263,2.046,.693,.009]]),H(mt,[[-.022,1.722,.784,.013],[-.192,1.697,.752,.045],[-.316,1.72,.696,.03],[-.457,1.848,.662,.009]]),H(B,[[-.319,2.063,.506,.124],[-.474,1.924,.629,.152],[-.571,1.659,.71,.174],[-.687,1.513,.857,.129]],6,.08,25),H(mt,[[-.636,1.54,.855,.091],[-.748,1.486,.918,.071],[-.809,1.469,.975,.065]]),nt(-.829,1.475,1.018,-1.775,-1),H(B,[[.21,2.069,.528,.133],[.389,1.974,.572,.158],[.548,1.732,.68,.166],[.604,1.538,.837,.17],[.535,1.512,1.006,.133]],5,.081,23),H(mt,[[.537,1.51,.988,.077],[.472,1.474,1.11,.068],[.408,1.491,1.224,.046]]),nt(.381,1.443,1.235,-.724,1),H(mt,[[-.745,1.54,.98,.102,.135],[-.601,1.513,.977,.143,.213],[-.421,1.467,.984,.169,.206],[-.169,1.353,.965,.13,.165],[.049,1.287,.987,.144,.203],[.175,1.257,.99,.141,.204]],4,.025,21),H(A,[[-.62,1.434,.957,.085,.216],[-.37,1.388,.989,.133,.235],[-.166,1.348,.992,.134,.209],[.037,1.273,1.005,.18,.244],[.318,1.296,.99,.164,.213],[.48,1.285,.98,.136,.196]],6,.066,26),H(A,[[-.16,1.381,1.168,.066,.066],[-.062,1.25,1.2,.143,.077],[.013,.99,1.188,.109,.086],[.119,.83,1.202,.132,.064],[.132,.749,1.224,.055,.043]],5,.161,24),H(A,[[-.436,1.44,1.154,.009],[-.224,1.431,1.178,.024],[.015,1.335,1.239,.031],[.127,1.151,1.215,.023],[.136,.975,1.227,.006]],0,0,9),H(mt,[[-.141,1.369,1.187,.012],[-.029,1.203,1.274,.016],[.018,1.02,1.277,.014],[.127,.867,1.267,.011],[.132,.766,1.261,.006]],0,0,7),lt(-.807,1.624,1.017,-.497,-.215,1.196,!0),H(mt,[[-.552,1.519,1.103,.087],[-.527,1.44,1.203,.089],[-.52,1.157,1.283,.061],[-.596,1.007,1.299,.062],[-.702,.838,1.31,.039]]),nt(-.725,.797,1.306,-.225,1);for(let et of[-1,1]){let rt=et*.05,pt=.978+et*.116;H(mt,[[.263,1.273,pt,.109],[.529+rt,1.306,pt,.104],[.619+rt,1.251,pt,.081],[.715+rt,1.103,pt,.084],[.879+rt,.816,pt,.052],[.916+rt,.76,pt,.05]]),W(mt,.978+rt,.714,pt+.017,.125,.053,.06).rotation.z=-.487;for(let Nt=0;Nt<5;Nt++){let Dt=(Nt-2)*.021;W(mt,1.077+rt-Nt*.005,.665+Nt*.001,pt+.014+Dt,.031-Nt*.0018,.019-Nt*.0012,.013).rotation.z=-.305}}}l(zt,"devotional");function Jt(){let B=new Float32Array(32768),K=new Uint8Array(16384*4);for(let L=0;L<17;L++){let E=Math.floor(c()*14)-7,j=2+Math.floor(c()*16),xt=f*c(),wt=1/(E*E+j*j)**.5;for(let Tt=0;Tt<128;Tt++)for(let Zt=0;Zt<128;Zt++){let kt=(Tt*128+Zt)*2,Gt=Math.cos(f*(E*Zt+j*Tt)/128+xt)*wt;B[kt]+=Gt*E,B[kt+1]+=Gt*j}}for(let L=0;L<16384;L++)K[L*4]=Math.max(0,Math.min(255,128+B[L*2]*26)),K[L*4+1]=Math.max(0,Math.min(255,128+B[L*2+1]*19)),K[L*4+3]=255;let A=new Wr(K,128,128);A.wrapS=A.wrapT=Wn,A.magFilter=Un,A.minFilter=ui,A.generateMipmaps=!0,A.needsUpdate=!0;let W=t.children.find(L=>L.isDirectionalLight),H=W?W.position.clone().sub(W.target.position).normalize():u(.44,.86,.26).normalize(),lt={waveMap:{value:A},time:{value:0},sunDir:{value:H},haze:{value:t.fog?.color||new ue(13293275)}},nt=new wn({uniforms:lt,vertexShader:`
        varying vec3 vPos;
        void main(){
          vec4 p=modelMatrix*vec4(position,1.);
          vPos=p.xyz;
          gl_Position=projectionMatrix*viewMatrix*p;
        }`,fragmentShader:`
        uniform float time;
        uniform sampler2D waveMap;
        uniform vec3 sunDir, haze;
        varying vec3 vPos;
        void main(){
          vec2 p=vPos.xz;
          vec3 eye=normalize(cameraPosition-vPos);
          vec2 st=texture2D(waveMap,p*.157+time*vec2(-.018,.011)).rg-.5;
          st+=.57*(texture2D(waveMap,mat2(.39,.21,-.21,.39)*p+time*vec2(-.026,-.037)).rg-.5);
          vec3 normal=normalize(vec3(st.x*.14,1.,st.y*.16));
          vec3 ray=reflect(-eye,normal);
          float depth=clamp(dot(normal,eye),0.,1.);
          float fresnel=.12+.62*pow(1.-depth,3.);
          float nearEdge=smoothstep(4.,11.4,abs(p.y-112.)+st.x*2.);
          vec2 at=p+st*1.81+ray.xz*1.76;
          float broken=texture2D(waveMap,at*.016).r-.44;
          broken+=.61*(texture2D(waveMap,at*.045).g-.5);
          float sky=smoothstep(.29,.78,ray.y+broken*.162+st.x*.34);
          vec3 refl=mix(vec3(.049,.09,.038),haze*.81+vec3(.0,.048,.11),sky);
          vec3 pool=mix(vec3(.035,.072,.048),vec3(.072,.083,.037),nearEdge);
          vec3 color=mix(pool,refl,fresnel);
          float shine=pow(max(0.,dot(sunDir,ray)),408.)*1.35;
          float bridge=1.-smoothstep(3.1,3.65,abs(p.x+2.3*sunDir.x/max(.2,sunDir.y)));
          float bank=1.-smoothstep(.0,2.5,11.5-abs(p.y-112.)+st.y*.7);
          color=(color+shine*vec3(.97,.91,.76))*(1.-.58*max(bridge,bank));
          color=mix(color,haze,smoothstep(58.,340.,distance(vPos,cameraPosition)));
          gl_FragColor=vec4(color,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),et=new Fe(new on(1e3,32),nt);et.name="Channel water",et.rotation.x=-Math.PI/2,et.position.set(0,-5.6,112),t.add(et),i.animate(L=>{lt.time.value=L});let rt=[6322219,4677409,3426841].map(L=>d(L)),pt=[],Nt=[],Dt=[];for(let L=0;L<47;L++){let j=(c()>.5?1:-1)*(4.9+c()**1.55*38),xt=112+(c()>.5?1:-1)*(6+c()*4.5);for(let wt=0;wt<32;wt++){let Tt=c()*f,Zt=c()**.64,kt=j+Math.sin(Tt)*Zt*2.15,Gt=xt+Math.cos(Tt)*Zt*1.23;if(n(kt,Gt)>-5.53)continue;let Vt=.064+c()*.139,Lt=-5.595+c()*.027,$t=f*c(),st=pt.length/3;pt.push(kt,Lt,Gt),Nt.push(.5,.5);let Q=Ee?4:6;for(let q=0;q<Q;q++){let Pt=q*f/Q+$t,F=Math.cos(Pt),ht=Math.sin(Pt);pt.push(kt+Vt*F,Lt+Vt*(.24+ht*.21),Gt+Vt*ht*.85),Nt.push(.5+.5*F,.5+.5*ht),Dt.push(st,st+1+(q+1)%Q,st+1+q)}}(L%16===15||L===46)&&(pt.length&&V(tt(pt,Nt,Dt),rt[Math.floor(L/16)],u(0,0,0),h,!1),pt.length=Nt.length=Dt.length=0)}}l(Jt,"createRiver")}l(D2,"makeApproach");function L2(i){let{scene:t,ground:e,blockBox:n,blockCircle:s,texture:r,batch:o}=i,a=i.random(799116),h=l(Rt=>Rt[Math.floor(a()*Rt.length)],"pick"),c=new rn,u=Math.PI,f=u/2;c.name="Church compound and hillside neighborhood",t.add(c),i.village=c;let p=l((Rt,Ft,ft,S,U=0)=>{let N=new rn;return N.position.set(Ft,ft,S),N.rotation.y=U,Rt.add(N),N},"group"),d=l((Rt,Ft,ft)=>new ct(Rt,Ft,ft),"V");function m(Rt,Ft,ft,S,U,N){let k=new Fe(Ft,ft);return k.position.set(S,U,N),k.castShadow=k.receiveShadow=!0,Rt.add(k),k}l(m,"put");let v=new ri,x=new Map,g=new on;function C(Rt,Ft,ft,S,U,N,k){let z=m(Rt,g,Ft,ft,S,U);return z.scale.set(N,k,1),z}l(C,"sheet");function _(Rt,Ft,ft,S,U,N,k,z){let dt=v;if(Ft.map&&Math.max(N,k,z)>2.5){let It=Ft.map===w?5:3.7,Et=[It,N,k,z].join("/");if(!x.has(Et)){let Ct=v.clone(),Ot=Ct.attributes.uv;for(let Ht=0;Ht<24;Ht++){let ee=Ht>>3;Ot.setXY(Ht,Ot.getX(Ht)*(ee===0?z:N)/(2*It),Ot.getY(Ht)*(ee===1?z:k)/It)}x.set(Et,Ct)}dt=x.get(Et)}let bt=m(Rt,dt,Ft,ft,S,U);return bt.scale.set(N,k,z),bt}l(_,"box");let T=new Map;function D(Rt,Ft,ft,S,U,N,k,z=8,dt=1){Ee&&z>10&&(z=Math.max(9,Math.round(z*.7)));let bt=z+":"+dt;T.has(bt)||T.set(bt,new qn(dt,1,1,z));let It=m(Rt,T.get(bt),Ft,ft,S,U);return It.scale.set(N,k,N),It}l(D,"cyl");function y(Rt,Ft,ft,S,U,N=6){let k=S.clone().sub(ft),z="open:"+N;T.has(z)||T.set(z,new qn(1,1,1,N,1,!0));let dt=m(Rt,T.get(z),Ft,(ft.x+S.x)/2,(ft.y+S.y)/2,(ft.z+S.z)/2);return dt.scale.set(U,k.length(),U),dt.quaternion.setFromUnitVectors(d(0,1,0),k.normalize()),dt}l(y,"tube");function M(Rt,Ft=null,ft=.87,S=0){return new On({color:Rt,roughness:ft,metalness:S,map:Ft})}l(M,"paint");let I=r("wall",2,1),w=r("roof",2,1),b=r("concrete",2,1),P=M(16052703,I),O=M(3573949,I),V=M(1529981),Y=M(15329240),X=M(11841958,b),tt=M(9276031,b),Z=M(7510444,b),J=M(3424325,null,.64,.2),ut=M(10267566,null,.42,.38),vt=M(2368293),gt=M(1646366),Wt=M(3426380,null,.26,.14),Yt=M(7496018),Kt=M(11905179,w),jt=[P,X,M(10730433,I),M(12901060,I),M(15058323,I),M(15588818,I),M(13163746,I),M(11184530,I)],St=[10114625,9193017,11435109,4422022,4682134,9671817,4486498,12105908].map(Rt=>M(Rt,w)),yt=[V,Yt,Z,J,Y],zt=M(7567218,b,.48);function Jt(Rt,Ft,ft,S,U,N,k,z=0){let dt=Math.atan2(U,ft/2),bt=Math.hypot(U,ft/2),It=z?.56:.36;for(let Ct of[-1,1]){let Ot=p(Rt,0,S+U,0);if(Ot.rotation.x=Ct*dt,_(Ot,N,0,0,Ct*(bt+It)/2,Ft+It*1.8,.104,bt+It),z){_(Ot,Yt,0,-.084,Ct*(bt+It-.06),Ft+It*1.81,.19,.11),_(Ot,ut,0,-.057,Ct*(bt+It+.024),Ft+It*1.82,.09,.068);for(let Ht of[-1,1])_(Ot,N,Ht*(Ft/2+.87*It),-.048,Ct*(bt+It)/2,.069,.163,bt+It+.05);if(z>1){for(let Ht=-Ft/2-.32;Ht<Ft/2+.45;Ht+=.77)_(Ot,N,Ht,.055,Ct*(bt+It)/2,.037,.034,bt+It);for(let Ht=0;Ht<Ft/2;Ht++){let ee=a()*(Ft-.8)-Ft/2,ie=a()*(bt+It-.7)+.33;_(Ot,tt,ee,.056,ie*Ct,.43,.007,.44+a()*.4)}}}}z&&(D(Rt,N,0,S+U+.053,0,.113,Ft+It*1.83,8).rotation.z=f);let Et=new Ce;if(Et.setAttribute("position",new oe([0,0,-ft/2,0,U,0,0,0,ft/2],3)),Et.setAttribute("uv",new oe([0,0,.5,.55,1,0],2)),Et.computeVertexNormals(),m(Rt,Et,k,Ft/2,S,0),m(Rt,Et,k,-Ft/2,S,0).rotation.y=u,z)for(let Ct of[-1,1]){_(Rt,gt,Ct*(Ft/2+.012),S+U*.355,0,.04,U*.44,ft*.28);for(let Ot=0;Ot<4;Ot++)_(Rt,Yt,Ct*(Ft/2+.045),S+U*(.187+.11*Ot),0,.055,.052,ft*.297)}}l(Jt,"gable");function mt(Rt,Ft,ft,S,U,N,k,z=!0){let dt=Ee?(bt,It,Et,Ct,Ot,Ht,ee,ie)=>C(bt,It,Et,Ct,Ot+ie*.5,Ht,ee):_;if(_(Rt,k,Ft,ft,S,U+.19,N+.19,.084),dt(Rt,Wt,Ft,ft,S+.047,U,N,.038),_(Rt,X,Ft,ft-N/2-.092,S+.038,U+.29,.088,.24),dt(Rt,k,Ft,ft,S+.081,.047,N,.031),dt(Rt,k,Ft,ft+N*.29,S+.081,U,.048,.031),z){for(let bt=1;bt<7;bt++)dt(Rt,J,Ft+U*(bt/7-.5),ft,S+.108,.019,N,.024);dt(Rt,J,Ft,ft-.075,S+.108,U,.028,.022)}}l(mt,"windowPane");function B(){let ft=p(c,-24.58,0,18.7,f);function S(k,z,dt,bt,It,Et,Ct,Ot){let Ht=new Yn,ee=Et/2,ie=Ct/2;Ht.moveTo(-ee,ie),Ht.lineTo(ee,ie),Ht.lineTo(ee,-ie+Ot),Ht.quadraticCurveTo(ee,-ie,ee-Ot,-ie),Ht.lineTo(-ee+Ot,-ie),Ht.quadraticCurveTo(-ee,-ie,-ee,-ie+Ot),Ht.lineTo(-ee,ie);let fe=new ai(Ht,{depth:It,bevelEnabled:!1,curveSegments:7}),pe=fe.attributes.uv;for(let de=0;de<pe.count;de++)pe.setXY(de,pe.getX(de)/7,pe.getY(de)/3.5);m(ft,fe,k,z,bt,dt).rotation.x=-f}l(S,"slab"),S(V,0,.32,-.13,.297,12.64,11.78,1.19),S(P,0,.32,.167,.486,12.64,11.78,1.19),S(P,0,.32,.653,.091,12.76,11.89,1.18),S(O,0,.32,.744,.155,12.78,11.93,1.18),S(X,0,.32,.899,.011,12.59,11.77,1.13),_(ft,P,0,2.797,-3.883,12.41,3.833,3.41),_(ft,O,0,1.04,-3.874,12.454,.298,3.464),_(ft,Yt,-4.58,2.088,-2.145,1.149,2.388,.044),_(ft,Z,-4.58,2.04,-2.106,1.021,2.297,.048),D(ft,ut,-4.204,1.877,-2.059,.057,.09,10).rotation.x=f,n(-24.58-3.883,18.7,3.45,12.43),_(ft,Yt,0,4.765,-1.319,12.21,.125,9.89).rotation.x=-.095,_(ft,St[0],0,4.893,-1.319,12.27,.151,9.92).rotation.x=-.095;let U=p(ft,0,4.893,-1.319);U.rotation.x=-.095;for(let[k,z,dt,bt]of[[3.4,-2.4,1.44,1.21],[2.55,-.15,1.4,1.9],[-.417,-2.52,1.52,.93],[-4.3,1.17,.75,1.25]])_(U,Kt,k,.083,z,dt,.017,bt);for(let k=-7;k<=7;k++)_(ft,St[2],k*.85,4.97,-1.319,.067,.028,9.91).rotation.x=-.095;for(let k=0;k<3;k++)_(ft,P,0,4.433,-1.433+k*2.43,12.606,.233,.227);for(let k=0;k<4;k++)_(ft,P,-5.85+k*3.9,4.394,.976,.224,.274,6.112);S(P,0,.743,4.504,.409,12.893,6.48,.768);let N=[[4.84,.186,O,0],[5.026,.084,V,.037],[5.107,.182,O,.031],[5.289,.537,P,0],[5.826,.703,O,.026]];for(let k=0;k<N.length;k++){let[z,dt,bt,It]=N[k],Et=new Yn,Ct=6.467+It,Ot=4.011+It,Ht=.997;Et.moveTo(-Ct,-2.63),Et.lineTo(-Ct,Ot-Ht),Et.quadraticCurveTo(-Ct,Ot,-Ct+Ht,Ot),Et.lineTo(Ct-Ht,Ot),Et.quadraticCurveTo(Ct,Ot,Ct,Ot-Ht),Et.lineTo(Ct,-2.63),Et.lineTo(Ct-.222,-2.63),Et.lineTo(Ct-.222,Ot-Ht),Et.quadraticCurveTo(Ct-.222,Ot-.222,Ct-Ht,Ot-.222),Et.lineTo(-Ct+Ht,Ot-.222),Et.quadraticCurveTo(-Ct+.222,Ot-.222,-Ct+.222,Ot-Ht),Et.lineTo(-Ct+.222,-2.63);let ee=new ai(Et,{depth:dt,bevelEnabled:!1,curveSegments:7}),ie=ee.attributes.uv;for(let fe=0;fe<ie.count;fe++)ie.setXY(fe,ie.getX(fe)/8,ie.getY(fe)/4.5);m(ft,ee,bt,0,z+dt,0).rotation.x=f}for(let k of[-1,1]){let z=k*5.84,dt=3.206;_(ft,P,z,2.812,dt,.495,3.826,.524),_(ft,O,z,1.072,dt,.521,.344,.548),_(ft,O,z,3.687,dt,.548,.084,.569),_(ft,O,z,3.798,dt,.573,.084,.601),_(ft,O,z,3.939,dt,.673,.189,.707),D(ft,P,z,4.265,dt,.396,.506,4,2.21).rotation.y=u/4,n(-24.58+dt,18.7-z,.529,.51);let bt=new Yn;bt.moveTo(-2.87,0),bt.lineTo(-2.58,0),bt.quadraticCurveTo(-2.51,1.75,-1.22,1.75),bt.lineTo(1.22,1.75),bt.quadraticCurveTo(2.51,1.75,2.58,0),bt.lineTo(2.87,0),bt.lineTo(2.87,2.088),bt.lineTo(-2.87,2.088),bt.closePath();let It=new ai(bt,{depth:.236,bevelEnabled:!1,curveSegments:8});m(ft,It,P,z-.118,2.582,.547).rotation.y=f;let Et=p(ft,k*6.205,0,-3.883,k*f);mt(Et,0,2.455,.021,1.473,1.658,Yt,!0);for(let Ct=0;Ct<4;Ct++)_(ft,X,k*(6.483+Ct*.355),.091*(4-Ct),.444,.359,.182*(4-Ct),4.54);for(let Ct of[-1,1]){let Ot=.444+Ct*2.228;y(ft,V,d(k*6.308,1.784,Ot),d(k*7.746,1.08,Ot),.033);for(let Ht=0;Ht<=4;Ht++)_(ft,V,k*(6.308+Ht*.3595),1.306-Ht*.176,Ot,.033,.954,.034);n(-24.58+Ot,18.7-k*7.027,.085,1.44)}n(-24.58+4.514,18.7-k*6.325,3.445,.062)}n(-24.58+6.228,18.7,.071,12.506),i.villageFloor=(k,z)=>{let dt=Math.abs(z-18.7),bt=k- -24.58;return dt<=6.358&&bt>=-5.558&&bt<=6.243?.91:Math.abs(bt-.444)<2.231&&dt>6.358&&dt<7.727?Math.max(0,Math.ceil((7.727-dt)/.355))*.182:-1/0}}l(B,"hall"),B();function K(Rt,Ft,ft,S,U=!1){let N=Math.hypot(ft-Rt,S-Ft),k=-Math.atan2(S-Ft,ft-Rt),z=p(c,(Rt+ft)/2,0,(Ft+S)/2,k);n((Rt+ft)/2,(Ft+S)/2,N+.25,.32,k);let dt=U?.57:1.48;_(z,P,0,dt/2-.16,0,N,dt+.32,.239),U||_(z,V,0,.098,0,N,.2,.249),_(z,O,0,dt-(U?.028:.079),0,N,U?.056:.161,.271),_(z,U?V:X,0,dt+.027,0,N,.055,.28);let bt=Math.ceil(N/3.65);for(let It=0;It<=bt;It++){let Et=-N/2+N*It/bt;_(z,O,Et,.754,0,.305,1.946,.351),U||(_(z,P,Et,1.737,0,.376,.114,.407),_(z,X,Et,1.815,0,.27,.069,.316))}if(U){let Ct=function(ee,ie,fe,pe,de){let te=de*.5/Math.hypot(fe-ee,pe-ie),he=(ie-pe)*te,se=(fe-ee)*te;Et.push(ee+he,ie+se,.002,ee-he,ie-se,.002,fe+he,pe+se,.002,fe+he,pe+se,.002,ee-he,ie-se,.002,fe-he,pe-se,.002)};l(Ct,"stroke");let It=N/bt,Et=[];for(let ee=0;ee<bt;ee++){let ie=-N/2+It*ee,fe=l(de=>1.34+.34*(2*de-1)**2,"point"),pe=d(ie,fe(0),0);for(let de=1;de<=20;de++){let te=ie+It*de/20,he=fe(de/20);if(Ee?Ct(pe.x,pe.y,te,he,.018):y(z,Y,pe,d(te,he,0),.009,4),pe=d(te,he,0),!(de>=19||de<=1)){Ee?Ct(te,.57,te,he+.04,.012):_(z,Y,te,(he+.61)*.5,0,.012,he-.53,.016);for(let se of[-1,1]){let ve=[[0,0],[.055,.066],[.058,.089],[.041,.108],[.019,.109],[0,.091]];for(let R=1;R<ve.length;R++){let[G,_t]=ve[R-1],[$,it]=ve[R];Ct(te+G*se,he+_t+.034,te+$*se,he+it+.034,.01)}}if(de%4===2){let se=Ee?24:32;for(let ve=0;ve<se;ve++){let R=l(G=>{let _t=G/(se/2)*u,$=.026+.113*Math.abs(Math.cos(_t*2));return[te+Math.sin(_t)*$,.97+Math.cos(_t)*$]},"pos");Ct(...R(ve),...R(ve+1),.011)}}}}}let Ot=new Ce;Ot.setAttribute("position",new oe(Et,3)),Ot.computeVertexNormals();let Ht=M(16118751);Ht.side=Ve,m(z,Ot,Ht,0,0,0).castShadow=!1}}l(K,"wallRun");for(let Rt of[-1,1]){K(Rt*31.8,-18,Rt*31.8,31.55),K(Rt*31.8,36.45,Rt*31.8,55.8),K(Rt*31.8,55.8,Rt*5.31,55.8,!0);let Ft=Rt*5.31,ft=55.8;_(c,O,Ft,1.18,ft,.59,2.39,.606),_(c,V,Ft,2.356,ft,.602,.051,.627),_(c,O,Ft,2.397,ft,.603,.044,.632),n(Ft,ft,.605,.64)}function A(Rt){let Ft=5.13*Rt,ft=53.073,S=p(c,Ft,0,ft,f);n(Ft,ft,.087,4.964);for(let U of[.108,.919,1.91])_(S,V,0,U,0,4.967,.052,.049);for(let U=0;U<=28;U++){let N=(U-14)*.176,k=2.138-.21*(U/28);_(S,V,N,.5*k+.026,0,.022,k-.073,.023);for(let z of[-1,1]){let dt=d(N,k-.047,0),bt=d(N+z*.07,k+.054,0),It=d(N+z*.056,k+.096,0);y(S,Y,dt,bt,.008,4),y(S,Y,bt,It,.008,4),y(S,Y,It,d(N+z*.023,k+.1,0),.008,4),y(S,Y,d(N+z*.023,k+.1,0),d(N,k+.076,0),.008,4)}}for(let U=-2;U<=2;U++){let N=U*.879;for(let k=0;k<4;k++){let z=k*f+u/4;m(S,new We(.063,.009,3,Ee?8:10),Y,N+Math.cos(z)*.088,.918+Math.sin(z)*.088,.018)}}}l(A,"gate"),A(-1),A(1);let W=i.random(978441),H=384,lt=272,nt=document.createElement("canvas");nt.width=H*4,nt.height=lt*3;let et=nt.getContext("2d"),rt=new oi(nt);rt.colorSpace=Je,rt.anisotropy=4;let pt=M(16777215,rt);function Nt(Rt,Ft,ft,S){let U=Ft%4,N=Math.floor(Ft/4);et.save(),et.translate(H*U,lt*N),et.beginPath(),et.rect(0,0,H,lt),et.clip();let k=et.createLinearGradient(0,0,180,268);k.addColorStop(0,"#c2bfb4"),k.addColorStop(.27,"#dddbd2"),k.addColorStop(.66,"#d5d3c8"),k.addColorStop(1,"#b4b0a7"),et.fillStyle=k,et.fillRect(0,0,H,lt),et.strokeStyle="#797872",et.lineWidth=3,et.strokeRect(2,2,H-4,lt-4);for(let Et=0;Et<4;Et++){et.save(),et.translate(Et%2*H,Math.floor(Et/2)*lt),et.rotate(Et===0?0:Et===1?Math.PI/2:Et===2?-Math.PI/2:Math.PI);let Ct=30+W()*135,Ot=5+W()*17;et.beginPath(),et.moveTo(Ct,0),et.lineTo(Ct+8,Ot),et.lineTo(Ct+Ot,0),et.fillStyle="#faf9f1",et.fill(),et.stroke(),et.lineWidth=1,et.moveTo(Ct+8,Ot),et.lineTo(Ct+3,1.4*Ot),et.lineTo(Ct+8,2.8*Ot),et.stroke(),et.restore()}et.textAlign="center",et.textBaseline="middle";let z=l((Et,Ct,Ot)=>{et.fillStyle="#fffcf1",et.fillText(Et,194,Ct+3,347),et.fillStyle=Ot,et.fillText(Et,192,Ct,347)},"write");if(et.globalAlpha=.55+.39*S,et.font='italic bold 60px "Brush Script MT","Segoe Script",serif',z("Apostol",55,"#286183"),et.font='bold 60px "Arial Narrow",sans-serif',et.globalAlpha=S,ft)ft.split("/").forEach((Et,Ct)=>z(Et,119+64*Ct,"#8c3937"));else for(let Et=0;Et<43;Et++)et.fillStyle=W()>.4?"#68403c":"#fffdfa",et.fillRect(65+W()*248,105+W()*12,3+W()*9,12+W()*29);for(let Et=0;Et<2660;Et++)et.globalAlpha=.09+W()*.32,et.fillStyle=W()<.31?"#968f83":"#fffdf8",et.fillRect(W()*H,W()*lt,W()*4,W()*5);et.restore();let dt=new on(.523,.368),bt=dt.attributes.uv;for(let Et=0;Et<4;Et++)bt.setXY(Et,(U+bt.getX(Et))/4,(2-N+bt.getY(Et))/3);let It=m(Rt,dt,pt,0,.422,.385);It.rotation.x=-.109,It.castShadow=!1}l(Nt,"inscription");let Dt=M(5748197,I),L=M(15921386,I);function E(Rt,Ft,ft,S,U,N,k){let z=p(c,Rt,0,Ft,ft);n(Rt,Ft,.874,.874,ft),D(z,L,0,.394,0,.605,.79,4,.797).rotation.y=u/4;for(let dt of[f,-f,u]){let bt=p(z,0,.394,0,dt),It=C(bt,Dt,0,0,.387,.616,.776);It.geometry=g.clone();let Et=It.geometry.attributes.position;for(let Ct=2;Ct<4;Ct++)Et.setX(Ct,Et.getX(Ct)*1.26);It.rotation.x=-.109,It.castShadow=!1}if(Nt(z,S,U,N),k==="chipped"){_(z,L,0,.747,.342,.672,.093,.058);let dt=new ys(1);for(let bt=0;bt<33;bt++){let It=m(z,dt,bt%5?L:X,(bt-16)*.0199,.748+W()*.023,.37);It.scale.set(.014+W()*.033,.009+W()*.026,.012+W()*.018),It.rotation.x=W()*u}}else k!=="plain"&&(_(z,L,0,.704,.356,.686,.021,.058),_(z,L,0,.748,.364,.682,.056,.065),_(z,L,0,.782,.379,.695,.022,.078));return z}l(E,"plinth");let j=M(11118498,I),xt=M(12499374,I),wt=M(12171182,null,.66,.07),Tt=M(5589570,I),Zt=M(10855325,b);function kt(Rt,Ft,ft,S,U=0,N=.152,k=.112,z=0){let dt=p(Rt,Ft,ft,S,z);dt.rotation.z=U,_(dt,xt,0,0,0,N-.008,k-.008,.028);for(let bt of[-1,1])_(dt,j,0,0,.016*bt,N,k,.005);D(dt,j,-N/2+.004,0,0,.0187,k,9).scale.x=.011;for(let bt of[-1,0,1])_(dt,Zt,N/2-.004,0,bt*.006,.001,k-.011,.001)}l(kt,"book");function Gt(Rt,Ft,ft,S=.008,U=Tt){y(Rt,U,d(...Ft),d(...ft),S,9)}l(Gt,"staff");function Vt(Rt){Gt(Rt,[.064,.001,.127],[.064,.971,.127],.0074),D(Rt,wt,.064,.954,.127,.009,.044,10,1.14);let Ft=new vs(1);m(Rt,Ft,wt,.064,1.006,.127).scale.set(.031,.059,.008),Gt(Rt,[.064,.967,.135],[.064,1.06,.128],.0017,xt)}l(Vt,"spear");function Lt(Rt){let Ft=p(Rt,-.019,.62,.112);Ft.rotation.z=-.32,Ft.rotation.x=-.09,D(Ft,Zt,0,-.137,0,.023,.275,10,.59),D(Ft,Zt,0,-.27,0,.016,.018,10,1.43);let ft=new ys(.005);for(let S=0;S<108;S++){let U=S*2.39996,N=.017+.006*(S/108),k=m(Ft,ft,S%3?Zt:j,N*Math.cos(U),-.06-S*.00193,N*Math.sin(U));k.rotation.set(U,0,.13*S),k.scale.set(1+W(),.91+W()*.5,.82+W())}}l(Lt,"club");function $t(Rt){let Ft=p(Rt,-.056,.702,.138);Ft.rotation.z=.584;let ft=new vs(1);m(Ft,ft,wt,0,.072,0).scale.set(.019,.085,.004),Gt(Ft,[0,-.042,.004],[0,.146,0],.0028,xt);for(let U=1;U<=11;U++)for(let N of[-1,1]){let k=U/12;Gt(Ft,[0,k*.124,.003],[N*.017*Math.sin(u*k),k*.124+.013,.003],.0013,Y)}let S=p(Rt,.053,.44,.116);S.rotation.z=.214,_(S,xt,0,0,0,.116,.154,.011),D(S,wt,0,.079,0,.014,.128,10).rotation.z=f;for(let U=0;U<6;U++)_(S,Zt,0,.034-U*.016,.0058,.081*.9**(U%3),.002,.001);D(S,Zt,-.0645,.079,0,.009,.002,10).rotation.z=f}l($t,"quill");let st=14998472,Q=15855591,q=6776934,Pt=M(16777215);Pt.vertexColors=!0,Pt.side=Ve;function F(Rt,Ft){let ft=new ue(Ft?3571614:4560301),S=[],U=[],N=[];for(let z=0;z<=22;z++)for(let dt=0;dt<=7;dt++){let bt=z*8+dt,It=(z-11)/11,Et=dt/7,Ct=Math.abs(It),Ot=Math.sin(Et*11+It*2),Ht=.828-.035*Ct*Ct-Et*(Ft?.028+Ct*.057:.047+.017*Ct)+.004*Ot,ee=.048+.041*Math.sin(Math.PI*Et*.82)+.006*Ot-.023*Ct*Ct,ie=.94+.104*Ot;N.push(It*.117,Ht,ee),S.push(ie*ft.r,ie*ft.g,ie*ft.b),z&&dt&&U.push(bt-8,bt-1,bt-9,bt-8,bt,bt-1)}let k=new Ce;k.setAttribute("position",new oe(N,3)),k.setAttribute("color",new oe(S,3)),k.setIndex(U),k.computeVertexNormals(),m(Rt,k,Pt,0,0,0),Ft&&(D(Rt,wt,0,.806,.093,.009,.007,9).rotation.x=f)}l(F,"neckpiece");function ht(Rt,Ft,ft,S,U,N,k,z,dt){let bt=E(Ft,ft,S,Rt,U,N,k),It=dn(bt,{weathered:!0,y:.792,height:1.776,skin:st,robe:Q,hair:q,beard:"short",sandals:!1,...z});dt&&dt(It)}l(ht,"apostle"),ht(0,8.1,53.2,u+.07,"MATIAS",.44,"rim",{height:1.79,faceWidth:.944,cloak:3571614,drape:"both",hairStyle:"bald",hair:9012608,headYaw:.17,headPitch:.022,headTilt:.023,elbows:[[-.106,.58,.028],[.129,.583,.04]],hands:[[.049,.686,.131],[.078,.738,.136]],grip:[!0,!0]},Rt=>{Vt(Rt),F(Rt,!0)}),ht(1,11.55,53.2,u+.044,"SANTIAGO-1",.72,"chipped",{cloak:4560301,drape:"both",hairStyle:"bald",beard:"forked",headPitch:.086,headTilt:-.051,headYaw:-.035,elbows:[[-.137,.617,.031],[.146,.627,.034]],hands:[[-.04,.606,.127],[.023,.686,.139]],grip:[!0,!1]},Rt=>{kt(Rt,.044,.724,.109,-.121),Lt(Rt),F(Rt,!1)}),ht(2,14.975,53.19,u+.046,null,.16,"rim",{cloak:8566956,drape:"both",hairStyle:"short",headYaw:.12,headPitch:.123,faceWidth:1.031,elbows:[[-.1,.561,.038],[.12,.589,.004]],hands:[[-.033,.739,.101],[.123,.45,.128]],fingers:[[.96,.34,.08],[-.06,-.98,-.04]]},Rt=>kt(Rt,.083,.457,.099,.663,.114,.147,.178)),ht(3,21.89,53.14,u+.048,"JUAN/EVANGELISTA",.96,"rim",{skin:13867120,cloak:8402741,drape:"both",hair:3352614,hairStyle:"long",beard:"none",soft:!0,faceWidth:.937,headPitch:.245,headYaw:-.211,headTilt:.035,elbows:[[-.115,.582,.039],[.121,.572,.042]],hands:[[-.049,.684,.134],[.048,.521,.132]],grip:[!0,!0]},Rt=>{$t(Rt);let Ft=new Ce,ft=new ue(8402741),S=[],U=[],N=[];for(let k=0;k<=20;k++)for(let z=0;z<=6;z++){let dt=k*.1-1,bt=z/6,It=k*7+z,Et=Math.sin(bt*12+dt),Ct=.91+.084*Et;U.push(.097*dt,.685+.076*dt*dt-.084*bt+.052*dt,.103-.056*dt*dt+.007*Et),S.push(ft.r*Ct,ft.g*Ct,ft.b*Ct),k&&z&&N.push(It-7,It-1,It-8,It-7,It,It-1)}Ft.setAttribute("position",new oe(U,3)),Ft.setAttribute("color",new oe(S,3)),Ft.setIndex(N),Ft.computeVertexNormals(),m(Rt,Ft,Pt,0,0,0)}),ht(4,24.66,53.046,u+.056,null,.138,"rim",{cloak:9343377,drape:"right",hairStyle:"long",beard:"long",hair:9999762,faceWidth:.974,headYaw:-.164,headTilt:.017,headPitch:.19,elbows:[[-.11,.574,.058],[.126,.576,.014]],hands:[[-.04,.745,.104],[.031,.485,.13]]},Rt=>kt(Rt,.033,.552,.098,-.647,.129,.16)),ht(5,27.3,53,u+.042,null,.084,"plain",{cloak:8107694,drape:"both",hairStyle:"short",hair:4275516,faceWidth:.952,headYaw:-.19,headPitch:.13,elbows:[[-.125,.577,.057],[.116,.56,.026]],hands:[[-.085,.483,.121],[.008,.722,.099]]}),ht(6,29.9,52.99,u+.122,null,.077,"plain",{cloak:4491171,drape:"both",hairStyle:"short",hair:12762291,beard:"long",faceWidth:1.061,headYaw:.025,headPitch:.073,elbows:[[-.128,.567,.034],[.118,.6,.044]],hands:[[-.061,.677,.129],[-.012,.593,.13]],grip:[!0,!0]},Rt=>Gt(Rt,[-.049,.002,.133],[-.059,.97,.131],.0085,Zt)),ht(7,29.64,46.94,-f-.056,null,.106,"plain",{cloak:7501698,drape:"back",hairStyle:"curly",headYaw:-.072,headPitch:.063,faceWidth:1.051,elbows:[[-.122,.583,.032],[.115,.574,.015]],hands:[[.006,.66,.104],[.076,.675,.147]]},Rt=>kt(Rt,.077,.67,.1,.126,.108,.163,.499)),ht(8,29.64,41.14,-f-.083,null,.127,"rim",{cloak:4558489,drape:"sash",sleeves:[Q,Q],hairStyle:"bald",hair:13092025,beard:"long",headYaw:.173,headPitch:.117,elbows:[[-.111,.58,.037],[.124,.613,.045]],hands:[[.042,.624,.13],[.082,.759,.125]],grip:[!0,!0]},Rt=>Gt(Rt,[.065,.014,.123],[.09,.923,.132],.01,xt)),ht(9,-8.12,53.03,u-.13,null,.112,"rim",{cloak:3506039,drape:"both",hairStyle:"long",hair:5460308,beard:"forked",headYaw:-.311,headPitch:.192,headTilt:-.02,elbows:[[-.105,.58,.05],[.121,.587,.024]],hands:[[-.065,.748,.115],[-.031,.642,.137]],grip:[!0,!0]},Rt=>Gt(Rt,[-.046,.001,.146],[-.054,1.044,.111],.0094,Tt)),ht(10,-12.2,49.44,u-.297,null,.172,"rim",{height:1.824,cloak:3102323,drape:"right",hairStyle:"bald",hair:12236975,beard:"long",faceWidth:.949,headYaw:-.158,headPitch:.16,headTilt:.03,elbows:[[-.109,.576,.023],[.137,.555,.022]],hands:[[-.068,.497,.125],[.064,.441,.127]],fingers:[[.96,-.24,.008],[-.96,-.21,.014]]},Rt=>kt(Rt,.066,.513,.1,.05,.131,.141,.343));function Ut(){let ft=p(c,9.88,e(9.88,60.65),60.65),S=M(9975596,null,.71,.13);for(let U of[-1,1]){let N=U*2.1;n(9.88+N,60.65,.24,.14);for(let k of[-1,1])_(ft,S,N+.102*k,1.53,0,.032,3.18,.048);for(let k=0;k<9;k++)for(let z of[-1,1])y(ft,Y,d(N+z*.102,k*.34,0),d(N-z*.102,(k+1)*.34,0),.01,4);_(ft,S,0,3.22+U*.157,0,4.72,.042,.049),_(ft,S,U*2.34,3.22,0,.041,.327,.049),y(ft,Y,d(N,2.675,0),d(N-.39*U,3.067,0),.016,4),_(ft,X,N,.245,0,.37,.57,.31)}for(let U=0;U<10;U++){let N=-2.34+U*.468;y(ft,Y,d(N,U%2?3.069:3.38,0),d(N+.468,U%2?3.38:3.069,0),.012,4),_(ft,Y,N,3.22,0,.014,.309,.025)}for(let U=-3;U<=3;U++){let N=U*.388;y(ft,Y,d(0,3.38,0),d(1.414*Math.sin(N),3.38+1.414*Math.cos(N),0),.011,4)}m(ft,new We(1.12,.012,4,28,u),S,0,3.38,0),m(ft,new We(.344,.012,4,20),S,0,3.82,0),D(ft,S,0,3.841,0,.179,.127,4,.038),_(ft,Y,0,4.821,0,.041,.784,.045),_(ft,Y,0,4.977,0,.502,.039,.045)}l(Ut,"streetArch"),Ut();function Bt(){let ft=p(c,18.53,e(18.53,63.4),63.4),S=jt[4],U=M(15067058,I);_(ft,X,0,2.383,2.5,6.42,6.41,5.11),_(ft,U,0,1.164,-.05,6.7,3.02,4.7),n(18.53,63.4+1.33,6.7,7.53);for(let N of[-1,1]){let k=N*3.142;_(ft,U,k,3.973,-2.213,.336,2.777,.366),_(ft,U,k,3.973,.087,.336,2.777,.366),_(ft,U,k,5.379,-1.063,.46,.493,2.83),_(ft,U,k,6.285,-2.213,.29,1.603,.296),_(ft,U,k,6.045,-1.017,.233,.196,2.45),_(ft,S,k,2.83,-2.27,.396,.127,.413),y(ft,U,d(k,4.752,-2.213),d(k-N*.55,5.287,-2.213),.139,4);for(let z=0;z<10;z++)D(ft,U,k,5.819,-2.118+.236*z,.055,.53,6)}_(ft,U,0,2.624,-1.166,6.857,.302,2.646),_(ft,U,0,5.391,-1.126,6.861,.435,2.74),_(ft,U,0,6.16,-2.193,6.661,.164,.3),_(ft,U,0,5.572,-2.182,6.887,.101,.431),_(ft,U,0,6.935,-2.213,1.957,.157,.255);for(let N of[-.88,.88])_(ft,U,N,6.552,-2.213,.197,.798,.255);for(let N=-12;N<=12;N++){let k=N*.231;D(ft,U,k,5.862,-2.193,.058,.544,6),D(ft,U,k,5.79,-2.193,.091,.182,6,.637),_(ft,J,k,3.145,-2.293,.018,.785,.018)}for(let N of[2.843,3.421,3.5])_(ft,J,0,N,-2.293,6.222,.033,.034);_(ft,St[3],0,5.827,2.702,7.05,.139,5.753).rotation.x=.084;for(let N=-1;N<=1;N++)mt(p(ft,N*1.989,0,-.066,u),0,3.942,0,1.431,1.641,Yt,!1);_(ft,J,0,1.13,-2.427,4.35,2.354,.07);for(let N=-14;N<=14;N++)_(ft,ut,N*.146,1.13,-2.474,.041,2.178,.032);_(ft,ut,0,1.184,-2.484,4.345,.066,.049)}l(Bt,"terrace"),Bt();let Mt=M(16776684,I);Mt.polygonOffset=!0,Mt.polygonOffsetFactor=-2,Mt.polygonOffsetUnits=-2;function ot(Rt,Ft,ft,S,U=0){let N=m(c,new on(ft,S),Mt,Rt,.018,Ft);N.rotation.order="YXZ",N.rotation.set(-f,U,0),N.castShadow=!1}l(ot,"stripe");let Xt=36.4;for(let Rt=-1;Rt<=1;Rt++)ot(0,Xt+6.7*Rt,25.15,.077);for(let Rt of[-12.5,-8.2,0,8.2,12.5])ot(Rt,Xt,.076,13.4);for(let Rt of[-10.33,10.33])for(let Ft=0;Ft<2;Ft++)ot(Rt,Xt-3.34+6.68*Ft,4.31,.071);for(let Rt=0;Rt<48;Rt++){let Ft=Rt*u/24;ot(Math.cos(Ft)*1.87,Xt+Math.sin(Ft)*1.87,.25,.064,f-Ft)}function ce(Rt,Ft,ft,S,U,N,k,z,dt){let bt=Math.cos(U),It=Math.sin(U),Et=l((_t,$)=>e(Rt+_t*bt+$*It,Ft-_t*It+$*bt),"corner"),Ct=[e(Rt,Ft),Et(-ft/2,-S/2),Et(-ft/2,S/2),Et(ft/2,-S/2),Et(ft/2,S/2)],Ot=Math.max(...Ct),Ht=Math.min(...Ct),ee=Ht-.56;if(Ot-Ht>(dt?1.65:2.38))return;let ie=.35*Ot+.65*Ct[0]-.12,fe=p(c,Rt,ie,Ft,U),pe=N*3.05+.19,de=jt[k],te=St[z],he=h(yt);_(fe,X,0,(ee-ie+.19)/2,0,ft+.14,ie-ee+.19,S+.14),_(fe,tt,0,.194,0,ft+.205,.112,S+.21),_(fe,de,0,pe/2+.09,0,ft,pe-.17,S),n(Rt,Ft,ft+.16,S+.16,U),Jt(fe,ft,S,pe,Math.min(2,S*(.128+a()*.123)),te,de,dt);let se=p(fe,0,0,S/2);if(!dt){for(let _t of[-1,1]){let $=_t>0?se:p(fe,0,0,-S/2,u),it=p(fe,_t*ft/2,0,0,f*_t),at=he===J?X:he;_($,at,0,pe-.137,.324,ft+.77,.178,.096),_($,te,0,2.631,.529,ft*.64,.104,1.13).rotation.x=.154,_($,Yt,0,2.489,1.031,ft*.654,.164,.126);for(let At=0;At<N;At++){let qt=1.611+3.058*At,le=h([Wt,J,zt]);for(let Me of[$,it]){let Te=(Me===$?ft:S)*.614;C(Me,at,0,qt,.041,Te+.16,1.249),C(Me,le,0,qt,.078,Te,1.061),_(Me,X,0,qt-.655,.078,Te+.327,.132,.318),C(Me,de,0,qt,.131,Te*.21,1.261);for(let je of[-1,1])C(Me,at,je*Te*.3,qt,.112,.089,1.134)}}C($,Yt,0,1.255,.192,1.105,2.151)}return}let ve=Math.max(3,Math.round(ft/2.45)),R=ft/ve,G=h([V,X,Yt]);for(let _t=0;_t<N;_t++){let $=_t*3.05;_(fe,he,0,$+3.07,0,ft+.14,.235,S+.15);for(let at=0;at<ve;at++){let At=(at-(ve-1)*.5)*R;if(_t!==0||at!==1)mt(se,At,$+1.745,0,R*.634,1.265,he,dt>1&&_t===0);else{_(se,G,At,1.34,.034,R*.75,2.35,.105),_(se,gt,At,1.297,.097,R*.68,2.23,.046);for(let qt=0;qt<12;qt++)_(se,J,At,.32+.173*qt,.125,R*.682,.133,.022)}}for(let at of[-1,1]){let At=p(fe,ft*.5*at,0,0,f*at);for(let qt of[-1,1])mt(At,S*.231*qt,$+1.69,.01,1.34,1.24,he,!1);_(fe,he,at*(ft/2-.11),$+1.55,S*.5,.262,3.04,.161)}let it=p(fe,0,0,-S/2,u);for(let at=0;at<ve;at++){let At=(at-(ve-1)*.5)*R,qt=at===0&&N===2;mt(it,At,$+1.7,.01,R*(qt?.46:.618),qt?.811:1.185,he===J?X:he,at%3===0),(at===ve-1||at===1)&&(_(it,te,At,$+2.526,.308,R*.874,.083,.752).rotation.x=.23,_(it,Yt,At,$+2.396,.669,R*.887,.134,.088))}for(let at of[-1,1])_(it,he,(ft/2-.121)*at,$+1.55,.037,.25,3.036,.111),D(it,Z,(ft/2-.163)*at,$+1.55,.156,.068,3.052)}if(dt===2&&N>1){_(se,X,0,3.063,.717,ft+.35,.16,1.49),_(se,he,0,3.167,1.438,ft+.39,.177,.152);for(let _t=0;_t<=ve;_t++)_(se,de,_t*R-ft/2,2.115,1.29,.198,4.32,.222);for(let _t=0;_t<ft/.221;_t++)_(se,J,_t*.221-ft/2,3.729,1.361,.035,1.02,.035);_(se,J,0,4.24,1.355,ft,.076,.086);for(let _t of[-1,1])_(se,J,_t*ft*.5,4.24,.68,.08,.076,1.362)}if(_(se,te,0,2.858,.866,ft+.331,.102,1.965).rotation.x=.16,_(se,he,0,2.653,1.827,ft+.35,.223,.085),dt>1){_(se,X,0,.055,1,ft+.1,.12,2.062);let _t=Math.max(.149,ie-Et(0,S/2+1.96)+.061);_(se,tt,0,-_t/2,.968,ft+.105,_t,2.034),_(se,X,0,-_t*.67,2.153,2.366,_t*.74,.338);for(let $ of[-1,1])D(se,Yt,$*(ft/2-.125),1.344,1.656,.053,2.755),s(Rt+$*(ft/2-.125)*bt+(S/2+1.656)*It,Ft-$*(ft/2-.125)*It+(S/2+1.656)*bt,.105)}}l(ce,"house");let xe=[[-45.3,64.4,10.2,7.7,f+.133,1,1,4],[-43.4,-21.1,10,8.8,f-.05,2,4,1],[43.4,-19.8,10.22,7.9,-f+.05,2,5,1],[45.1,57.1,10.61,8.06,-f-.057,1,6,7],[-43.6,51.2,10,8.2,f+.05,2,5,3],[-43,37.8,9.83,8.3,f-.11,1,6,5],[-42.6,23,10.36,8.35,f,1,1,0],[-43,9.6,9.66,9.88,f+.084,2,0,4],[-44,-6,12.19,7.94,f-.055,1,5,5],[44,44.2,10.3,8.52,-f,2,6,1],[44,26,9.74,7.92,-f+.05,1,7,6],[45,10,9.6,7.89,-f+.125,1,1,1],[44,-4.5,10,7.7,-f,1,5,0]];for(let Rt=0;Rt<xe.length;Rt++)ce(...xe[Rt],Rt<6?2:1);for(let Rt=-10;Rt<=10;Rt++)for(let Ft=-10;Ft<=10;Ft++){let ft=Rt*15.5+(a()-.5)*2.4,S=Ft*15.5+(a()-.5)*2.4;Math.abs(ft)<55&&S>-34&&S<90||Math.abs(ft)<55&&S<-30&&S>-54||Math.abs(ft)<25&&S>56||S>87&&S<135||Math.hypot(ft,S)>166||a()<(S<0?.79:.62)||ce(ft,S,6.5+3.84*a(),6.2+a()*3.22,f*Math.round(a()*3)+(a()-.5)*.318,a()<.37?2:1,Math.floor(a()*jt.length),Math.floor(a()*St.length),0)}function ye(Rt){let Ft;for(let[ft,S]of Rt){let U=e(ft,S),N=p(c,ft,U,S);D(N,tt,0,4.15,0,.163,8.57,10,.68),_(N,Yt,0,8.24,0,2.19,.125,.145),s(ft,S,.184);let k=d(ft,U+8.55,S);for(let z=-1;z<=1;z++){if(D(N,P,z*.85,8.422,0,.084,.238),D(N,J,z*.85,8.552,0,.068,.051),!Ft)continue;let dt=Ft.clone();dt.x+=z*.85;let bt=.034*k.distanceTo(Ft),It=Ee?5:8;for(let Et=1;Et<=It;Et++){let Ct=Et/It,Ot=Ft.clone().lerp(k,Ct);Ot.y-=4*Ct*(1-Ct)*bt,Ot.x+=z*.85,y(c,vt,dt,Ot,.014,Ee?3:4),dt=Ot}}Ft=k}}l(ye,"wires"),ye([[-7.2,57.5],[-34.3,57.68],[-34.7,34.44],[-34.3,10.05],[-35.13,-16.3],[-42,-38]]),ye([[18,58.16],[35.21,58.16],[35.35,34.82],[35.1,10.88],[35,-12.51]]);let Be=M(16053225,null,.4,.09),Oe=M(9575958,null,.42,.08),nn=M(10593187,null,.47,.17);function yn(Rt,Ft,ft){let S=[],U=[],N=ft.map(([z,dt,bt,It,Et])=>[[dt-Et,z,bt],[-dt+Et,z,bt],[-dt,z,bt-Et],[-dt,z,It+Et],[-dt+Et,z,It],[dt-Et,z,It],[dt,z,It+Et],[dt,z,bt-Et]]);for(let z=0;z<8;z++){let dt=(z+1)%8;for(let It=1;It<N.length;It++){let Et=N[It-1],Ct=N[It];S.push(...Et[z],...Ct[z],...Et[dt],...Et[dt],...Ct[z],...Ct[dt]),U.push(0,0,0,1,1,0,1,0,0,1,1,1)}let bt=N.at(-1);S.push(0,bt[0][1],0,...bt[dt],...bt[z]),U.push(.5,.5,1,1,0,1)}let k=new Ce;k.setAttribute("position",new oe(S,3)),k.setAttribute("uv",new oe(U,2)),k.computeVertexNormals(),m(Rt,k,Ft,0,0,0)}l(yn,"panel");function xi(Rt,Ft,ft,S){let U=p(c,Rt,0,Ft,ft);n(Rt,Ft,1.86,4.53,ft),yn(U,S,[[.255,.788,2.207,-2.16,.13],[.425,.879,2.29,-2.22,.162],[.78,.889,2.209,-2.238,.149],[.95,.845,2.061,-2.22,.155],[1.082,.841,1.39,-2.19,.16]]),yn(U,Wt,[[1.05,.836,1.397,-2.179,.15],[1.662,.733,.677,-2.021,.117]]),yn(U,S,[[1.627,.75,.721,-2.061,.139],[1.74,.717,.601,-1.99,.143],[1.774,.591,.44,-1.88,.12]]),_(U,gt,0,.755,2.218,1.033,.303,.053),_(U,gt,0,.44,2.292,1.225,.133,.051),_(U,Be,0,.536,2.319,.41,.149,.025),_(U,vt,0,.361,-2.182,1.593,.176,.135),_(U,vt,0,.768,-2.232,.57,.211,.027),_(U,Be,0,.778,-2.25,.419,.142,.026);for(let N=0;N<3;N++)_(U,ut,0,.666+.072*N,2.252,1.038,.024,.022);D(U,ut,0,.749,2.27,.08,.042,12).rotation.x=f;for(let N of[-1,1]){_(U,Be,N*.674,.759,2.193,.329,.174,.064).rotation.y=N*.35,_(U,Oe,N*.716,.948,-2.179,.247,.471,.139).rotation.y=-N*.36,_(U,ut,N*.684,.914,-2.27,.173,.09,.055),_(U,J,N*.598,1.787,-.692,.044,.057,2.019);for(let k of[-1,1])_(U,vt,N*.602,1.737,-.692+.954*k,.077,.116,.116);_(U,J,N*.875,.314,-.059,.141,.121,2.104),_(U,vt,N*.895,.975,-.43,.014,.033,3.291);for(let k of[-.275,-1.216])_(U,ut,N*.877,.944,k,.049,.064,.192),_(U,J,N*.892,.653,k-.151,.012,.571,.011),_(U,vt,N*.792,1.354,k-.152,.061,.617,.117).rotation.z=N*.161;y(U,S,d(N*.786,1.079,1.313),d(N*.678,1.65,.638),.052),y(U,S,d(N*.786,1.079,-2.123),d(N*.685,1.652,-1.976),.106),y(U,vt,d(N*.771,1.102,.911),d(N*.978,1.192,.834),.041),_(U,S,N*.987,1.21,.83,.245,.131,.157),_(U,Wt,N*.987,1.212,.746,.216,.108,.017);for(let k of[-1,1]){let z=p(U,N*.812,.356,k*1.448);D(z,vt,0,0,0,.358,.259,22).rotation.z=f,D(z,ut,N*.131,0,0,.232,.031,18).rotation.z=f,D(z,J,N*.152,0,0,.189,.026,16).rotation.z=f;for(let dt=0;dt<4;dt++)_(z,nn,N*.166,0,0,.035,.041,.413).rotation.x=u*dt/4;D(z,nn,N*.173,0,0,.071,.044,10).rotation.z=f}}}l(xi,"car"),xi(-15.75,23.93,u-.099,Be),xi(26.25,19.27,-f+.155,nn),xi(22.5,47.63,u+.053,Be);function _i(Rt,Ft,ft,S){let U=p(c,Rt,0,Ft,ft);n(Rt,Ft,.69,2.01,ft);let N=new We(.265,.052,Ee?5:6,Ee?15:18);for(let k of[-1,1]){let z=k*.644;m(U,N,vt,0,.316,z).rotation.y=f;for(let dt=0;dt<8;dt++)_(U,ut,0,.316,z,.023,.016,.505).rotation.x=dt*u/8;D(U,ut,0,.316,z,.089,.136,12).rotation.z=f,y(U,ut,d(.058*k,.316,.644),d(.058*k,.971,.349),.032),y(U,J,d(.061*k,.316,-.644),d(.061*k,.34,.021),.043),y(U,J,d(.058*k,.316,.644),d(.058*k,.531,.546),.043),y(U,J,d(.257*k,1.02,.363),d(.303*k,1.243,.374),.011),D(U,vt,.32*k,1.25,.382,.071,.038,10).rotation.x=f,_(U,vt,.274*k,1.012,.32,.192,.051,.059)}D(U,J,0,.426,-.056,.153,.279,12).rotation.z=f,_(U,S,0,.611,-.35,.309,.195,.94).rotation.x=.204,_(U,S,0,.729,.304,.314,.532,.2).rotation.x=.277,_(U,gt,0,.763,-.384,.361,.123,.859).rotation.x=.148,_(U,Oe,0,.688,-.843,.215,.089,.071),_(U,Be,0,.536,-.898,.167,.135,.028).rotation.x=-.2,_(U,S,0,.98,.401,.351,.198,.191),_(U,Be,0,.998,.503,.198,.104,.044),_(U,J,0,1.015,.337,.618,.052,.04),D(U,ut,.175,.297,-.461,.056,.697).rotation.x=f+.083,_(U,vt,0,.332,.169,.191,.079,.411),y(U,vt,d(-.11,.341,-.296),d(-.195,.013,-.164),.022)}l(_i,"motorbike"),_i(-16.44,17.05,1.106,Oe),_i(-16.47,18.25,1.223,J),_i(18.2,11.3,-.584,V);let Ze=M(12812638,b),Rn=M(5651240,b),$n=M(15068122,I,.65);$n.vertexColors=!0,$n.side=Ve;let Kn=i.random(17368);function $e(Rt,Ft,ft,S=Ze,U=!1){let N=p(c,Rt,0,Ft);N.scale.setScalar(ft),s(Rt,Ft,.347*ft),D(N,S,0,.231,0,.222,.434,18,1.425),D(N,S,0,.433,0,.345,.107,18,1.015),D(N,Rn,0,.489,0,.298,.014,18),D(N,S,0,.052,0,.253,.103,18,.92),D(N,S===Ze?Yt:Z,0,.361,0,.305,.022,18,1.023);let k=[],z=[],dt=[],bt=[],It=Kn,Et=U?18:22;for(let Ot=0;Ot<Et;Ot++){let Ht=(Ot+It()*.55)/Et,ee=Ot*2.39996+It()*.38,ie=.088+Ht*(U?.613:.532),fe=(U?1.04:1.23)*(.9+It()*.27)-Ht*.45,pe=Ht*Ht*(U?.714:.697),de=(U?.127:.054)*(.75+It()*.57),te=(It()-.5)*.735,he=new ue(U?6590024:7574346);he.lerp(new ue(U?3295007:3163691),Ht*.86+It()*.091),!U&&Ot%7===0&&he.lerp(new ue(12102750),.53);let se=Ee?4:5;for(let ve=0;ve<=se;ve++){let R=Ee?ve/se:ve*.2,G=ie*(.14+R*.86),_t=ee+R*te,$=de*Math.sin(U?Math.pow(R,1.23)*u:(R*.74+.26)*u),it=.448+fe*Math.sin(1.405*R)-pe*R*R*R,at=k.length/3;for(let At=-1;At<=1;At++){k.push(Math.sin(_t)*G+At*Math.cos(_t)*$,it+(At===0?$*.264:At*$*Math.sin(R*2+ee)*.39),Math.cos(_t)*G-At*Math.sin(_t)*$),z.push(At*.5+.5,R);let qt=(.43+R*.71)*(At===0?1.44:1);dt.push(he.r*qt,he.g*qt,he.b*qt)}if(ve)for(let At=at;At<at+2;At++)bt.push(At-3,At-2,At,At-2,At+1,At)}}let Ct=new Ce;Ct.setAttribute("position",new oe(k,3)),Ct.setAttribute("color",new oe(dt,3)),Ct.setAttribute("uv",new oe(z,2)),Ct.setIndex(bt),Ct.computeVertexNormals(),m(N,Ct,$n,0,0,0)}l($e,"planter");for(let Rt of[-1,1])$e(Rt*6.136,50.483,1.214,X),$e(Rt*7.06,50.82,.802,Ze,!0),$e(Rt*6.324,54.439,.892,Ze,!0),$e(Rt*15.824,53.632,1.035,X,!0);let Ds=M(13878682,r("grass",5,1)),Oi=M(7360823,b);for(let[Rt,Ft,ft]of[[10.91,10.412,54.323],[26.159,10.813,54.288],[-18.759,24.954,54.258]]){let S=m(c,new on(Ft,2.537),Ds,Rt,.011,ft);S.rotation.x=-f,S.castShadow=!1;let U=Math.ceil(Ft/.73);for(let N=0;N<U;N++)_(c,N%3?tt:X,Rt-Ft*.5+(N+.5)*Ft/U,.023,ft-1.28,Ft/U-.007,.073,.098)}let Ls=new ys(1);function Vn(Rt,Ft,ft,S){let U=p(c,Rt,0,Ft);U.scale.setScalar(ft);let N=S!==null,k=N?1.208:.24,z=N?.817:.698;if(N){s(Rt,Ft,.12*ft),y(U,Oi,d(0,0,0),d(S,k,0),.104,8);for(let Ct=0;Ct<9;Ct++){let Ot=(Ct+.5)/9;D(U,Oi,Ot*S,Ot*k,0,.119,.084,8,.71).rotation.z=-S/k}}let dt=[],bt=[],It=[];for(let Ct=0;Ct<12;Ct++){let Ot=Ct*u/6,Ht=.331+W()*.047,ee=m(U,Ls,Ct%2?X:tt,Ht*Math.sin(Ot),.042,Ht*Math.cos(Ot));ee.scale.set(.08+W()*.046,.048+W()*.044,.061+W()*.024),ee.rotation.y=Ot}for(let Ct=0;Ct<114;Ct++){let Ot=W()*u*2,Ht=.135+.65*W(),ee=bt.length/3,ie=Ht*Math.sin(Ot),fe=Ht*Math.cos(Ot),pe=.054+.188*W(),de=.008+W()*.015,te=new ue(Ct%4?8554316:12168035);bt.push(ie+de,.01,fe-de,ie-de,.01,fe+de,ie+.064*Math.sin(Ot),pe,fe+.075*Math.cos(Ot)),dt.push(.58*te.r,.58*te.g,.58*te.b,.54*te.r,.54*te.g,.54*te.b,te.r*1.26,te.g*1.26,te.b*1.26),It.push(ee,ee+1,ee+2)}for(let Ct=0;Ct<17;Ct++){let Ot=Ct*2.4+W()*.43,Ht=Ct/17,ee=Math.sin(Ot),ie=Math.cos(Ot),fe=N?.2+.398*Ht:2.023-Ht*.658,pe=z*(.13+Ht*.94),de=N?.73*Ht:.142+Ht*Ht*1.116,te=new ue(N?Ct%6===0?10580782:6714164:Ct%3?8755278:14275428),he=Ee?5:7;for(let se=0;se<=he;se++){let ve=se/he,R=pe*ve,G=k+fe*Math.sin(ve*f)-de*ve*ve*ve,_t=Math.sin((.14+.86*ve)*u)*(N?.102:.055),$=bt.length/3;for(let it=-1;it<=1;it++){let at=(it===0?1.28:.768)*(.54+ve*.65);dt.push(te.r*at,te.g*at,te.b*at);let At=it&&N?.044:0;bt.push((S||0)+ee*(R+At)+_t*it*ie,G+(it?-.36*_t:.015),ie*(R+At)-_t*it*ee)}if(se)for(let it=$;it<$+2;it++)It.push(it-3,it,it-2,it-2,it,it+1)}}let Et=new Ce;Et.setAttribute("position",new oe(bt,3)),Et.setAttribute("color",new oe(dt,3)),Et.setIndex(It),Et.computeVertexNormals(),m(U,Et,$n,0,0,0),N||D(U,Oi,0,.205,0,.077,.409,7)}l(Vn,"leaves"),Vn(10.76,54.44,.935,.042),Vn(12.242,54.41,1.015,null),Vn(9.45,54.616,.679,null),Vn(13.48,54.061,.787,-.11),Vn(21.36,54.456,.931,.084),Vn(23.667,54.3,1.12,.657),Vn(27.712,54.613,.831,-.114),$e(-17.77,12.78,1.059,X),$e(-18.35,12.037,.686,Ze,!0),$e(-17.692,24.86,1.101,Ze,!0),$e(-18.587,25.576,.756,X),$e(24.921,4.976,.926,Ze),$e(25.697,4.619,.614,X,!0),o(c)}l(L2,"makeVillage");function U2(i){let{scene:t,ground:e,blocked:n,blockCircle:s}=i,r=ct,o=Math.PI*2,a=9181615;function h(){return a=Math.imul(a,1664525)+1013904223>>>0,a/4294967296}l(h,"rnd");let c=l((B,K)=>B+(K-B)*h(),"range"),u=l(B=>B[B.length*h()|0],"choose"),f=l((B,K,A)=>new r(K*Math.cos(B),A,K*Math.sin(B)),"dir"),p=new r(0,1,0),d=l((B,K,A)=>"rgb("+[B,K,A].map(W=>Math.round(W)).join(",")+")","rgb");function m(B,K=B){let A=document.createElement("canvas");return A.width=B,A.height=K,A.getContext("2d")}l(m,"paper");function v(B,K=!1){let A=new oi(B.canvas);return A.colorSpace=Je,A.anisotropy=2,K&&(A.wrapS=A.wrapT=Wn),A}l(v,"texture");function x(B,K,A,W,H,lt,nt){B.strokeStyle=nt,B.lineWidth=lt,B.beginPath(),B.moveTo(K,A),B.lineTo(W,H),B.stroke()}l(x,"line");function g(){let B=m(512);B.lineCap="round";for(let K=0;K<19;K++){let A=K*2.4+c(-.18,.18),W=c(85,189),H=256+W*Math.cos(A),lt=243+W*Math.sin(A),nt=254+(H-254)*.55+c(-24,24),et=323+(lt-323)*.42;x(B,253,334,nt,et,c(1.6,3.4),"#564d40"),x(B,nt,et,H,lt,1.8,"#685f4d");for(let rt=0;rt<9;rt++){let pt=A+rt*2.43,Nt=c(21,62),Dt=rt<6?1:.52,L=H*Dt+nt*(1-Dt)+Math.cos(pt)*Nt,E=lt*Dt+et*(1-Dt)+Math.sin(pt)*Nt*.85,j=c(.63,1.19)*(1.35-E/782);x(B,H*Dt+nt*(1-Dt),lt*Dt+et*(1-Dt),L,E,1.14,"#64533a");let xt=c(13,44);for(let wt=0;wt<38;wt++){let Tt=h()*o,Zt=Math.sqrt(h())*xt,kt=L+Math.sin(Tt)*Zt,Gt=E+Math.cos(Tt)*Zt*.76,Vt=c(2.7,8.3),Lt=pt*.28+c(-1.43,1.43),$t=j*c(.39,1.38),st=c(-7,12);B.beginPath(),B.ellipse(kt,Gt,Vt,Vt*c(.22,.53),Lt,0,o),B.fillStyle=d((106+st)*$t,119*$t,(79-st*.5)*$t),B.fill(),h()<.24&&x(B,kt,Gt,kt+.83*Vt*Math.cos(Lt),Gt+.83*Vt*Math.sin(Lt),.93,d(163*$t,172*$t,108*$t))}}}return B}l(g,"leaves");let C=g();function _(){let B=m(512);B.lineCap="round";let K=c(245,268);x(B,256,522,K,245,14,"#3e3b2e"),x(B,260,510,K+3,269,4,"#655d50");for(let A=0;A<15;A++){let W=c(85,432),H=c(162,331);x(B,256,c(305,425),W,H,c(4,9),"#453f2b")}for(let A=0;A<88;A++){let W=(A+.25)/88,H=Math.sin(Math.PI*W)*.57+.47,lt=256+c(-1,1)*171*H,nt=317-218*W+c(-29,29),et=c(44,107);B.drawImage(C.canvas,lt-et,nt-et*.82,2*et,et*1.64),A===41&&(B.globalCompositeOperation="source-atop",B.fillStyle="rgba(9,17,13,0.38)",B.fillRect(0,0,512,512),B.globalCompositeOperation="source-over")}return B}l(_,"crown");function T(){let B=m(384,256);for(let K=0;K<41;K++){let A=c(47,337),W=c(248,275),H=c(78,202);for(let lt=0;lt<14;lt++){let nt=c(-1,1),et=c(.5,1.25),rt=(1-.52*Math.abs(nt))*H*c(.56,1),pt=c(1.1,4.2),Nt=A+c(-13,13),Dt=B.createLinearGradient(0,W-rt,0,W);Dt.addColorStop(0,d(et*169,et*173,et*108)),Dt.addColorStop(1,d(et*48,et*51,et*32)),B.fillStyle=Dt,B.beginPath(),B.moveTo(Nt,W),B.quadraticCurveTo(Nt+8*nt,W-rt,Nt+49*nt,W-rt*.91),B.quadraticCurveTo(Nt+14*nt,W-rt*.94,Nt+pt,W),B.fill(),h()<.028&&x(B,Nt,W,Nt+nt*44,W-1.18*rt,1.16,d(et*193,et*174,et*113))}}return B}l(T,"grass");function D(){let B=m(256,1024);for(let K of[-1,1])for(let A=0;A<92;A++){let W=(A+h())/93,H=127,lt=1014-986*W,nt=c(.54,1.16),et=c(96,122)*Math.pow(Math.sin(.1+W*3),.57),rt=c(7,18),pt=Math.max(1,lt-c(83,174)*(.4+W*.62)*(1-W*W*W));B.beginPath(),B.moveTo(H,lt),B.quadraticCurveTo(H+K*et*.8,lt-50,H+K*et,pt),B.quadraticCurveTo(H+K*et*.72,lt-26,H,lt+rt),B.fillStyle=d(nt*116,nt*133,nt*81),B.fill(),x(B,H,lt,H+K*et*.6,lt-31,1,d(nt*178,nt*186,nt*95))}return B.fillStyle="#a99e5d",B.beginPath(),B.moveTo(121,1024),B.lineTo(127,1),B.lineTo(135,1024),B.fill(),B}l(D,"frond");function y(){let B=m(256,512);B.fillStyle="#766555",B.fillRect(0,0,256,512);for(let K=0;K<5700;K++){let A=c(-5,260),W=c(-55,515),H=c(1,72),lt=c(.25,3.5),nt=c(.38,1.47),et=c(-3,3);B.globalAlpha=c(.13,.57),x(B,A,W,A+et,W+H,lt,d(nt*121,nt*106,nt*92))}for(let K=0;K<2500;K++){let A=h()*256,W=h()*512;B.fillStyle=h()<.4?"#abac90":"#393423",B.fillRect(A,W,c(.5,2.3),c(.5,4))}return B}l(y,"bark");let M=new Map,I=new ur({map:v(y(),!0),vertexColors:!0});function w(B,K){let A=new ur({map:v(B),vertexColors:!0,side:Ve,alphaTest:K});return A.onBeforeCompile=W=>{W.fragmentShader=W.fragmentShader.replace("#include <normal_fragment_begin>",Se.normal_fragment_begin.replace("normal *= faceDirection;",""))},A}l(w,"leafMat");let b=w(C,.25),P=w(T(),.255),O=w(D(),.36),V=w(_(),.38),Y={wood:I,canopy:b,meadow:P,coconut:O,horizon:V},X;function tt(B){let K=X+"-"+B;return M.has(K)||M.set(K,{type:B,p:[],n:[],c:[],uv:[],ix:[]}),M.get(K)}l(tt,"batch");function Z(B,K,A,W,H,lt,nt=1){B.p.push(K.x,K.y,K.z),B.n.push(A.x,A.y,A.z),B.uv.push(H,lt),B.c.push(W.r*nt,W.g*nt,W.b*nt)}l(Z,"vertex");function J(B,K,A,W){Ee&&(A=A>=7?6:3);let H=tt("wood"),lt=H.p.length/3,nt=0,et=new r(1,0,0);for(let rt=0;rt<B.length;rt++){let pt=B[rt],Nt=K[rt];if(Ee&&A===3&&rt===B.length-1&&Nt<.036){let E=H.p.length/3;Z(H,pt,pt.clone().sub(B[rt-1]).normalize(),W,.5,nt*.37+pt.distanceTo(B[rt-1])*.37);for(let j=0;j<A;j++)H.ix.push(E-4+j,E-3+j,E);break}rt&&(nt+=pt.distanceTo(B[rt-1]));let Dt=B[Math.min(B.length-1,rt+1)].clone().sub(B[Math.max(0,rt-1)]).normalize(),L=new r().crossVectors(Dt,et).normalize();et.crossVectors(L,Dt).normalize();for(let E=0;E<=A;E++){let j=E*o/A,xt=et.clone().multiplyScalar(Math.cos(j)).addScaledVector(L,Math.sin(j));if(Z(H,pt.clone().addScaledVector(xt,Nt),xt,W,E/A,nt*.37,rt===0?.59:1),rt&&E){let wt=lt+rt*(A+1)+E;H.ix.push(wt-A-2,wt-A-1,wt,wt-A-2,wt,wt-1)}}}}l(J,"stem");function ut(B,K,A,W,H,lt,nt,et,rt=0){Ee&&(rt=0);let pt=tt(B),Nt=pt.p.length/3,Dt=f(A,W*.5,0),L=f(A+Math.PI*.5,Math.cos(lt)*H*.5,Math.sin(lt)*H*.5);for(let j=0;j<4;j++){let xt=j===0||j===3?-1:1,wt=j<2?-1:1,Tt=et.clone().addScaledVector(Dt,.42*xt/W).addScaledVector(L,.56*wt/H).normalize();Z(pt,K.clone().addScaledVector(Dt,xt).addScaledVector(L,wt),Tt,nt,(xt+1)/2,(wt+1)/2,wt===1?1:.74)}let E=Nt;if(rt){Z(pt,K.clone().addScaledVector(et,rt),et,nt,.5,.5);for(let j=0;j<4;j++)pt.ix.push(E+j,E+(j+1)%4,E+4)}else pt.ix.push(E,E+1,E+2,E,E+2,E+3)}l(ut,"plane");let vt=[16709874,15392458,12178138,13490385,15982295,12695978,15784408,14149081,15330779],gt=l(()=>new ue(u(vt)),"foliage");function Wt(B,K){let A=new ue(u([14868941,14207156,12564662,16711147])),W=K*c(.34,.57),H=K*c(.017,.029),lt=h()*o,nt=B.clone().add(f(lt,H*.47,K*.14)),et=B.clone().add(f(lt,H*1.65,K*.33)),rt=B.clone().add(f(lt,K*.095,K*.64)),pt=rt.clone().add(f(lt+.72,K*.04,K*.21));J([B,nt,et,rt,pt],[H*1.55,H*1.05,H*.93,H*.46,H*.15],8,A);for(let L=0;L<4;L++){let E=L*1.57+h();J([B.clone().add(f(E,H*3.4,.04)),B.clone().add(f(E,H*1.4,.5)),nt],[H*.37,H*.78,H*.6],4,A)}let Nt=gt(),Dt=c(.67,1.14);for(let L=0;L<8;L++){let E=L*2.39996+lt+c(-.3,.3),j=L/8,xt=et.clone().lerp(rt,j),wt=xt.clone().add(f(E,W*(.25-.095*j),K*c(.085,.18))),Tt=wt.clone().add(f(E+.38,W*(.39-.29*j),K*c(.055,.14)*Dt)),Zt=Tt.clone().add(f(E-.22,W*.16,K*c(.074,.179)*Dt));Ee?J([xt,wt,Zt],[H*(.58-.21*j),H*.32,H*.065],5,A):J([xt,wt,Tt,Zt],[H*(.58-.21*j),H*.32,H*.16,H*.065],5,A);let kt=wt.clone().add(f(E-.77,W*.48,K*.17));J([wt,kt],[H*.19,H*.042],4,A);for(let Gt=0;Gt<11;Gt++){let Vt=E+Gt*2.39996,Lt=f(Vt,c(.42,.91),c(.48,1.35)).normalize(),$t=(Gt<4?kt:Gt<8?Zt:Tt).clone().add(f(Vt,W*.114,c(-.061,.081)*K)),st=W*c(.42,.98),Q=Nt.clone().multiplyScalar((.74+.5*j)*c(.77,1.29));ut("canopy",$t,Vt+Math.PI*.5,st,st*c(.64,1.14),c(.23,1.65),Q,Lt,st*.158)}}return H}l(Wt,"broadleaf");function Yt(B,K){let A=h()*o,W=K*c(.08,.21),H=[],lt=[];for(let rt=0;rt<=10;rt++){let pt=rt*.1;H.push(B.clone().add(f(A,W*pt*pt,K*pt))),lt.push(.122+.089*(1-pt)+.12*Math.exp(-22*pt))}J(H,lt,7,new ue(14866619));let nt=H[10],et=tt("coconut");for(let rt=0;rt<18;rt++){let pt=rt*2.4+A,Nt=rt/18,Dt=c(2.8,4.7)*(.65+.38*Math.sin(Math.PI*Nt)),L=(Nt-.5)*4.9,E=new ue(rt<3?11833434:u(vt)),j=et.p.length/3,xt=Ee?5:7;for(let wt=0;wt<=xt;wt++){let Tt=wt/xt,Zt=nt.clone().add(f(pt,Tt*Dt*.86,Tt*L+3.72*Tt*(1-Tt)));for(let kt=0;kt<3;kt++){let Gt=Zt.clone().add(f(pt+Math.PI*.5,(kt-1)*.79,kt===1?0:-.51)),Vt=f(pt,1.45*Tt-.78,.86).add(f(pt+Math.PI*.5,(kt-1)*.78,0)).normalize();if(Z(et,Gt,Vt,E,kt*.5,Tt,.78+.2*Tt),wt&&kt){let Lt=j+wt*3+kt;et.ix.push(Lt-4,Lt-3,Lt,Lt-4,Lt,Lt-1)}}}}return .23}l(Yt,"palm");function Kt(B,K){let A=h()*o,W=K*c(.74,1.48),H=gt().multiplyScalar(c(.64,1.11)),lt=B.clone().addScaledVector(p,K*.5);for(let nt=0;nt<2;nt++)ut("horizon",lt,A+Math.PI*.5*nt,W,K,Math.PI*.5,H,p);ut("canopy",lt.clone().addScaledVector(p,.12*K),A,W*.74,W*.71,.23,H,p,K*.16)}l(Kt,"distant");let jt=new Map,St=0;function yt(B,K,A){return B*B+K*K<(21+A)*(21+A)||Math.abs(B)<31+A&&K>11-A&&K<56+A||K>=55&&K<=165&&Math.abs(B)<4.5+A||K>99-A&&K<125+A||K>77-A&&K<91+A&&B>0&&B<13+A||K>55&&K<61+A&&Math.abs(B)<37+A||Math.abs(B)>32&&Math.abs(B)<38&&K>30-A&&K<38+A||Math.abs(B)<190&&Math.abs(K)<205&&n(B,K,A)?!1:Number.isFinite(e(B,K))}l(yt,"clear");function zt(B,K,A,W=!1,H=4.2){if(K>70&&K<94&&B>12.7&&B<24.5||!yt(B,K,.78))return!1;let lt=Math.floor(B/10),nt=Math.floor(K/10);for(let Nt=lt-1;Nt<=lt+1;Nt++)for(let Dt=nt-1;Dt<=nt+1;Dt++){let L=jt.get(Nt*256+Dt);if(L&&L.some(E=>(E.x-B)**2+(E.z-K)**2<H**2))return!1}let et=new r(B,e(B,K)-.27,K),rt=Math.abs(B)<88&&K>-94&&K<175;X=(rt?"local":"belt")+(B<0?"W":"E")+(K<36?"N":"S"),Hc&&rt&&(X+=K<0?"back":K>72?"approach":"court");let pt=lt*256+nt;if(jt.has(pt)||jt.set(pt,[]),jt.get(pt).push(et),St++,rt){let Nt=W?Yt(et,A):Wt(et,A);s(B,K,Nt+.04)}else Kt(et,A);return!0}l(zt,"addTree");for(let[B,K,A,W]of[[-27,-3,16],[26,2,14],[21,-17,18],[-17,-19,16],[12,-24,13],[-7,-27,15],[5,-33,17],[-33,13,12],[33,14,14],[34,28,11,1],[-34,42,13],[-8,92,15],[9,93,12],[-11,74,14],[11,71,13],[-6,65,10],[10,130,13],[13,136,12,1],[-10,147,15]])zt(B,K,A,W);for(let B of[-1,1]){for(let[K,A,W,H]of[[9,64,14],[15,67,16],[22,65,12,1],[29,69,15],[25,74,10],[16,73,9,1],[31,80,11],[28,84,14],[36,92,15],[17,96,10,1],[22,95,13]])zt(K*B,A,W,H,3.85);for(let K=0;K<15;K++)zt(B*c(8,57),c(128,151),c(5.1,13),K%6===2,3.2)}for(let B=0;B<610;B++){let K=c(-84,84),A=c(-88,170);if(!(A>55&&A<88&&Math.abs(K)<30&&h()<.72)&&zt(K,A,c(5,16),h()<.092,c(3.9,7.8))&&St>=194)break}for(let B=0;B<(Ee?7e3:11300);B++){let K=c(-345,345),A=c(-342,353);if(Math.abs(K)<88&&A>-94&&A<175||K*K+A*A>348*348)continue;let W=Math.sin(K*.046+A*.013)+Math.cos(A*.077-K*.047);W+h()<-1.18||zt(K,A,c(5,17)+W*1.4,!1,3.25)}let Jt=l(()=>new ue(u([15326138,13819592,15722673,14272415,15002032])),"blades");for(let B=0;B<(Ee?1025:2050);B++){let K=c(-79,79),A=c(-79,164);if(!yt(K,A,.72))continue;X="herbs"+(K<0?"W":"E")+(A<36?"N":"S");let W=h()<.18,H=W?c(.83,2.73):c(.28,.89),lt=W?gt():Jt(),nt=W?8:5;for(let et=0;et<nt;et++){let rt=c(0,o),pt=W?H*.63:2.9,Nt=K+Math.cos(rt)*h()*pt,Dt=A+Math.sin(rt)*h()*pt;if(!yt(Nt,Dt,.32))continue;let L=H*c(.46,1.12),E=new r(Nt,e(Nt,Dt)+L*.338-.02,Dt),j=lt.clone().multiplyScalar(c(.66,1.15));ut(W?"canopy":"meadow",E,rt,L*(W?1.21:1.82),L,c(.92,1.89),j,p,W?L*.19:0),ut(W?"canopy":"meadow",E,rt+1.57,L*(W?.93:1.49),L,c(.93,1.71),j,p)}}let mt=0;for(let[B,K]of M){let A=new Ce;A.setAttribute("position",new oe(K.p,3)),A.setAttribute("normal",new oe(K.n,3)),A.setAttribute("color",new oe(K.c,3)),A.setAttribute("uv",new oe(K.uv,2)),A.setIndex(K.ix),A.computeBoundingSphere();let W=new Fe(A,Y[K.type]);W.name="Gardens "+B,W.castShadow=B.startsWith("local"),W.receiveShadow=!B.startsWith("belt"),t.add(W),mt+=K.ix.length/3}return{trees:St,triangles:mt,draws:M.size}}l(U2,"makeTrees");function N2(i){let{scene:t,blockCircle:e,blockBox:n,texture:s,batch:r}=i,o=Math.PI,a=2*o,h=.9,c=7.1,u=new rn;u.name="Cathedral sanctuary",t.add(u);let f=i.random(830731),p=l((R,G,_t)=>new ct(R,G,_t),"vec");function d(R,G=null,_t=.65,$=0){return new On({color:R,map:G,roughness:_t,metalness:$})}l(d,"surface");let m=d(16776698,s("wall",1,1),.54),v=d(16184557,null,.28),x=d(5420258,null,.39),g=d(13096925,s("marble",6,2),.39),C=d(12502473,null,.35,.25),_=d(11834460,null,.6,.26),T=d(15906889,null,.31,.29),D=d(7815979,null,.58,.17),y=d(5057052),M=d(2565415),I=d(9707822,null,.41),w=d(6917037),b=d(15325625,null,.56),P=new si({color:16775649}),O=new ri,V=new Ri(1,10,7),Y=new Map;function X(R,G,_t,$,it,at){let At=new Fe(G,_t);return At.position.set($,it,at),R.add(At),At.receiveShadow=!0,At}l(X,"add");function tt(R,G,_t,$,it=0){let at=new rn;return at.position.set(G,_t,$),at.rotation.y=it,R.add(at),at}l(tt,"group");function Z(R,G,_t,$,it,at,At,qt){let le=X(R,O,G,_t,$,it);return le.scale.set(at,At,qt),le}l(Z,"box");function J(R,G,_t,$,it,at,At,qt){let le=X(R,V,G,_t,$,it);return le.scale.set(at,At,qt),le}l(J,"egg");function ut(R,G,_t,$,it,at,At,qt=20,le=1){let Me=qt+":"+le;Y.has(Me)||Y.set(Me,new qn(le,1,1,qt));let me=X(R,Y.get(Me),G,_t,$,it);return me.scale.set(at,At,at),me}l(ut,"cyl");function vt(R,G,_t,$,it,at=6,At=1){let qt=$.clone().sub(_t),le=_t.clone().lerp($,.5),Me=ut(R,G,le.x,le.y,le.z,it,qt.length(),at,At);return Me.quaternion.setFromUnitVectors(p(0,1,0),qt.normalize()),Me}l(vt,"rod");function gt(R,G,_t,$,it,at,At=20){return X(R,new lr(at.map(([qt,le])=>new Qt(qt,le)),At),G,_t,$,it)}l(gt,"profile");function Wt(R,G,_t){let $=document.createElement("canvas");$.width=R,$.height=G,_t($.getContext("2d"),R,G);let it=new oi($);return it.colorSpace=Je,it.anisotropy=4,it}l(Wt,"brush");let Yt=Wt(128,128,R=>{let G=R.createRadialGradient(64,64,0,64,64,64);G.addColorStop(0,"rgba(0,0,0,.68)"),G.addColorStop(.27,"rgba(0,0,0,.54)"),G.addColorStop(.48,"rgba(0,0,0,.17)"),G.addColorStop(1,"rgba(0,0,0,0)"),R.fillStyle=G,R.fillRect(0,0,128,128)}),Kt=new si({transparent:!0,map:Yt,depthWrite:!1}),jt=new on;function St(R,G,_t,$=_t,it=h+.009){let at=X(u,jt,Kt,R,it,G);at.scale.set(_t,$,1),at.rotation.x=-o/2,at.renderOrder=1}if(l(St,"contact"),i.sanctuaryFloor){let R=i.sanctuaryFloor,G=R.map.image,_t=Wt(1024,1024,($,it,at)=>{$.fillStyle="#727a81",$.fillRect(0,0,it,at);for(let At=-1;At<12;At++)for(let qt=-1;qt<12;qt++){let le=(At+qt+4)%4;if(le===1||le===3)continue;let Me=le===2,me=it/12,Te=At*me,je=qt*me;$.save(),$.translate(Te,je),Me&&($.translate(me,0),$.rotate(o*.5)),$.beginPath(),$.rect(.51,.51,2*me-1,me-1),$.clip();let Ne=99+f()*88;$.fillStyle="rgb("+Ne+","+(Ne+3)+","+(Ne+8)+")",$.fillRect(0,0,2*me,me),$.globalAlpha=.32,$.drawImage(G,f()*640,f()*822,315,153,0,0,2*me,me);for(let Sn=0;Sn<27;Sn++){let qe=f()*me*1.5-me*.3,pn=f()*me*.6;$.strokeStyle=Sn%4?"#3c4c57":"#fffefa",$.lineWidth=.35+f()*1.7,$.globalAlpha=.023+f()*.09,$.beginPath(),$.moveTo(qe,0);for(let vn=1;vn<=16;vn++)$.lineTo(qe+pn*vn/16+Math.sin(vn*.85)*1.2+f()*3,vn*me/16);$.stroke()}$.restore()}});_t.wrapS=_t.wrapT=Wn,_t.anisotropy=8,R.map=_t,R.color.set(16775922),R.roughness=.32,R.onBeforeCompile=$=>{$.vertexShader=`varying vec3 floorPt;
`+$.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 floorPt=(modelMatrix*vec4(position,1.)).xyz;`),$.fragmentShader=`varying vec3 floorPt;
`+$.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 look=floorPt-cameraPosition;
        vec2 through=normalize(look.xz+vec2(.00001));
        float along=dot(through,floorPt.xz);
        float rayLength=sqrt(max(0.,along*along+252.-dot(floorPt.xz,floorPt.xz)))-along;
        vec2 hit=floorPt.xz+rayLength*through;
        float sector=atan(hit.x,hit.y)*2.54648;
        float dx=abs(fract(sector+.5)-.5)*6.25;
        float dy=abs(look.y)*rayLength/max(.01,length(look.xz));
        float blur=.06+.062*rayLength;
        float windows=1.-smoothstep(5.25,5.4,abs(sector));
        float beam=(1.-smoothstep(1.5-blur,1.5+blur,dx))*(1.-smoothstep(3.05-blur,3.05+blur,dy));
        float arc=1.-smoothstep(1.0-blur,1.0+blur,length(vec2(dx*.69,(dy-3.94)*1.26)));
        float f=1.-abs(look.y)/max(.01,length(look));
        outgoingLight+=windows*f*f*(.41+diffuseColor.r)*(.32*beam*vec3(.91,1.,1.07)+.14*arc*vec3(.87,1.,.64));
        #include <opaque_fragment>`)}}let yt=d(16777215,Wt(1024,640,(R,G,_t)=>{R.fillStyle="#aa9b83",R.fillRect(0,0,G,_t);for(let it=0;it<20;it++)for(let at=0;at<32;at++){let At=162+f()*36,qt=f()*8;R.fillStyle="rgb("+At+","+(At-14-qt)+","+(At-40-qt)+")",R.fillRect(at*32,it*32,31.6,31.6),R.globalAlpha=.16,R.drawImage(s("marble").image,f()*825,f()*820,152,146,at*32,it*32,31.6,31.6),R.globalAlpha=1}let $=R.createRadialGradient(G/2,_t*.48,80,G/2,_t*.48,G*.58);$.addColorStop(0,"rgba(255,217,121,.08)"),$.addColorStop(.86,"rgba(63,35,13,.11)"),$.addColorStop(1,"rgba(39,23,11,.3)"),R.fillStyle=$,R.fillRect(0,0,G,_t);for(let it=0;it<21e3;it++)R.fillStyle=f()<.5?"rgba(255,250,233,.082)":"rgba(60,52,30,.085)",R.fillRect(f()*G,f()*_t,f()*4,f()*3)}),.33),zt=Wt(512,512,(R,G,_t)=>{let $=R.createLinearGradient(0,0,0,_t);$.addColorStop(0,"#277ab9"),$.addColorStop(.31,"#4fb7e3"),$.addColorStop(.88,"#1e5b86"),$.addColorStop(1,"#124974"),R.fillStyle=$,R.fillRect(0,0,G,_t);let it=document.createElement("canvas");it.width=96,it.height=96;let at=it.getContext("2d"),At=at.createRadialGradient(48,48,0,48,48,48);At.addColorStop(0,"rgba(241,253,255,.133)"),At.addColorStop(.6,"rgba(233,254,255,.057)"),At.addColorStop(1,"rgba(243,255,255,0)"),at.fillStyle=At,at.fillRect(0,0,96,96);for(let qt=0;qt<48;qt++){let le=f()*G,Me=f()*_t;for(let me=0;me<42;me++)R.drawImage(it,le+f()*120-80,Me+f()*64-48,f()*48+22,f()*28+21)}}),Jt=d(16777215,zt);Jt.emissiveMap=zt,Jt.emissive=new ue(7056082);let mt=Wt(256,256,(R,G,_t)=>{R.fillStyle="#c8c4bc",R.fillRect(0,0,G,_t);for(let $=0;$<4;$++)for(let it=0;it<4;it++){let at=229+12*f();R.fillStyle="rgb("+at+","+at+","+(at-2)+")",R.fillRect($*64,it*64,63,63)}});mt.wrapS=mt.wrapT=Wn,mt.repeat.set(13,13);let B=d(16776954,mt,.57),K=X(u,new hr(2.27,16.05,96),B,0,7.045,0);K.rotation.x=o/2;for(let R of[15.65]){let G=X(u,new We(R,.063,6,96),R>12?x:v,0,7.01,0);G.rotation.x=o/2}function A(R,G,_t,$){let it=new Yn;it.moveTo(-G,-G),it.lineTo(G,-G),it.lineTo(G,G),it.lineTo(-G,G),it.closePath();let at=new xs;at.absarc(0,0,2.29,0,a,!0),it.holes.push(at);let At=new ai(it,{depth:$,curveSegments:36,bevelEnabled:!1});X(u,At,_t,0,R,0).rotation.x=-o/2}l(A,"wellPlate"),A(5.79,4.85,v,.68),A(6.47,4.91,x,.115),A(6.585,4.82,v,.33);for(let R of[-1,1])for(let G=0;G<2;G++)for(let _t of[6.605,6.91])Z(u,M,G?0:R*4.826,_t,G?R*4.826:0,G?9.676:.06,.051,G?.06:9.676);A(6.915,4.91,x,.128),X(u,new qn(2.276,2.276,1.29,72,1,!0),Jt,0,6.44,0),Jt.side=Ve,X(u,new Ci(2.289,72),Jt,0,7.065,0).rotation.x=o/2;for(let R of[-1,1]){for(let G of[6.48,6.97])Z(u,v,9.24*R,G,0,.067,.055,16.05);for(let G=0;G<20;G++){let _t=.8*G-8;vt(u,v,p(9.24*R,G%2?6.97:6.48,_t),p(9.24*R,G%2?6.48:6.97,_t+.8),.027)}for(let G of[-5.6,-1.8,2,5.8]){for(let _t of[-.66,.66])ut(u,C,9.24*R,6.29,G+_t,.011,.4,5);Z(u,C,9.24*R,6.075,G,.102,.065,1.65),Z(u,P,9.24*R,6.037,G,.069,.028,1.59)}}function W(R,G,_t,$){let it=tt(u,R,G,_t,$);Z(it,v,0,-.21,-.135,.09,.41,.115),it.scale.setScalar(1.24);for(let at=0;at<3;at++)ut(it,C,0,-.26-.044*at,-.076,.014,.024,7).rotation.x=o/2;ut(it,v,0,0,.014,.081,.217,16).rotation.x=o/2;for(let at=0;at<3;at++){let At=at*a/3;J(it,x,.112*Math.cos(At),.112*Math.sin(At),.121,.123,.052,.019).rotation.z=At+.27}for(let at of[.24,.214,.179,.144,.112])X(it,new We(at,.006,4,24),C,0,0,.173);for(let at=0;at<16;at++)vt(it,C,p(0,0,.191),p(.24*Math.cos(at*o/8),.24*Math.sin(at*o/8),.17),.0034,4);J(it,v,0,0,.187,.066,.066,.02)}l(W,"fan");function H(R,G,_t,$,it=!1){let at=_t-h;if(it||ut(u,m,R,h+at/2,G,$,at,24),ut(u,x,R,h+.085,G,$+.019,.17,24),it&&(Z(u,x,R,h+.065,G,1.24,.13,1.24),gt(u,v,R,h,G,[[$+.12,.123],[$+.13,.19],[$+.05,.24],[$,.27],[$+.024,at*.52],[$,at-.68],[$+.05,at-.44],[$+.17,at-.16],[$+.2,at-.11],[$+.18,at-.04],[$+.12,at]],28),ut(u,x,R,_t-.037,G,$+.15,.073,28)),it){gt(u,v,R,_t-.24,G,[[$+.18,.048],[$+.229,.068],[$+.25,.111],[$+.25,.18],[$+.227,.221]],32),ut(u,x,R,_t-.012,G,$+.211,.067,28);for(let At of[.2,.235])ut(u,x,R,h+At,G,$+.129,.033,28)}else ut(u,v,R,_t-.069,G,$+.017,.137,24);St(R,G,$*7.5),e(R,G,$+(it?.16:.01))}l(H,"column");for(let R of[-1,1]){for(let G of[-4.08,4.08]){let _t=R*4.25;H(_t,G,5.8,.26),W(_t-R*.379,3.96,G,-R*o/2)}for(let G of[-7.55,.4,7.52])H(9.24*R,G,7.12,.24),W(8.891*R,3.97,G,-R*o/2)}for(let R of[-1,1])H(R*3.43,10.42,4.94,.465,!0),W(3.43*R-R*.41,4.06,10.73,-R*.99);Z(u,v,0,5.12,11.4,14.5,.43,4.9);for(let R of[4.92,5.3])Z(u,x,0,R,8.924,14.55,.066,.12);for(let R of[5.37,6.47])Z(u,x,0,R,9.04,14.41,.07,.085);for(let R=0;R<=64;R++)Z(u,x,R*.224-7.17,5.91,9.04,.024,1.09,.026);for(let R of[-1,1])Z(u,v,0,4.816,11.44+R*1.94,13.88,.197,.155),Z(u,x,0,4.722,11.44+R*1.94,13.9,.043,.174),Z(u,x,0,4.892,11.44+R*1.837,13.9,.022,.087),Z(u,v,R*6.86,4.816,11.44,.141,.197,3.91),Z(u,x,R*6.86,4.722,11.44,.164,.043,3.91);for(let R=-3;R<=3;R++)for(let G of[10.07,12.88])ut(u,C,R*2,4.889,G,.099,.031,14),ut(u,P,R*2,4.872,G,.075,.012,14);let lt=d(16777215,Wt(256,160,(R,G,_t)=>{R.fillStyle="#f9f8ee",R.fillRect(0,0,G,_t),R.fillStyle="#242838",R.textAlign="center",R.font="bold 38px serif",R.fillText("DONATION",128,67),R.fillText("BOX",128,111)}));for(let R of[-1,1]){let G=3.43*R,_t=11.36;for(let $ of[-.29,.29])for(let it of[-.173,.173])ut(u,C,G+$,1.2,_t+it,.013,.6,5);Z(u,v,G,1.67,_t,.626,.407,.399),Z(u,C,G,1.88,_t,.644,.026,.405),Z(u,M,G,1.896,_t,.193,.007,.024),Z(u,C,G,1.865,_t+.208,.047,.104,.021),Z(u,_,G,1.828,_t+.226,.038,.043,.018);for(let $ of[-.29,.29])vt(u,C,p(G+$,1.17,_t+.177),p(G+$*.61,1.47,_t+.177),.01);if(R<0)for(let $=0;$<4;$++){let it=X(u,new We(.165,.012,5,23),I,G,1.907+.017*$,_t+.005*$);it.rotation.x=o*.5,it.scale.y=.58}X(u,new on(.585,.353),lt,G,1.678,_t+.201),St(G,_t,1.33,.96),n(G,_t,.66,.42)}let nt=tt(u,0,0,-13.19);for(let R=0;R<3;R++){let G=4.97-R*.33;X(nt,new qn(G,G,.16,54,1,!1,-o/2,o),g,0,.98+.16*R,0)}e(0,-13.19,4.97),n(0,-13.48,9.87,.57),Z(nt,yt,0,4,-.26,9.88,6.17,.37);for(let R of[-1,1]){H(R*4.88,-13.2,7.1,.405);for(let G of[6.62,7])ut(nt,x,R*4.88,G,0,.459,.094,24)}{let R=new Yn;R.moveTo(-4.87,6.12),R.lineTo(-3.42,6.12),R.bezierCurveTo(-2.85,7.35,2.85,7.35,3.42,6.12),R.lineTo(4.87,6.12),R.lineTo(4.87,7.06),R.lineTo(-4.87,7.06),R.closePath(),X(nt,new ai(R,{depth:.209,bevelEnabled:!1}),m,0,0,-.069);let G=new ar(p(-3.42,6.12,.14),p(-2.85,7.35,.14),p(2.85,7.35,.14),p(3.42,6.12,.14));X(nt,new eo(G,24,.034,6,!1),x,0,0,0);let _t=Wt(512,88,($,it,at)=>{let At=$.createLinearGradient(0,0,0,at);At.addColorStop(0,"#143344"),At.addColorStop(.6,"#35566a"),At.addColorStop(1,"#537080"),$.fillStyle=At,$.fillRect(0,0,it,at),$.translate(it/2,at*.58),$.scale(1,.71);let qt=$.createRadialGradient(0,0,5,0,0,70);qt.addColorStop(0,"#030e19df"),qt.addColorStop(.58,"#030e198f"),qt.addColorStop(1,"#030e1900"),$.fillStyle=qt,$.fillRect(-78,-85,156,170)});Z(nt,d(16777215,_t),0,6.571,-.058,6.849,.9,.026)}function et(R,G,_t){let $=new Yn;$.moveTo(0,-1.15),$.bezierCurveTo(-.28,-.8,-1.03,-.07,-1.03,.48),$.bezierCurveTo(-1.03,1.11,-.35,1.23,0,.78),$.bezierCurveTo(.35,1.23,1.03,1.11,1.03,.48),$.bezierCurveTo(1.03,-.07,.28,-.8,0,-1.15);let it=new ai($,{depth:.055,curveSegments:15,bevelEnabled:!0,bevelSize:.022,bevelThickness:.016,bevelSegments:1}),at=it.getAttribute("uv");for(let qt=0;qt<at.count;qt++)at.setXY(qt,.5+at.getX(qt)*.46,.5+at.getY(qt)*.427);X(nt,it,_t,0,4.53,G).scale.set(R,R,1)}l(et,"heart"),et(1.469,-.017,I),et(1.184,.068,Jt);let rt=10445384,pt=d(rt,null,.48),Nt=d(8589346,null,.45),Dt=d(16171605,null,.27,.39),L=d(11958826,null,.36,.32),E=d(16768672,null,.28,.21),j=d(4794912),xt=d(3153955,null,.41,.31);function wt(R,G,_t,$=18,it=0,at=!1){let At=[],qt=[];for(let[Me,[me,Te,je,Ne=0,Sn=0]]of _t.entries())for(let qe=0;qe<$;qe++){let pn=qe*a/$,vn=1+it*(Math.sin(10*pn+me*5)+.33*Math.sin(17*pn-me*6)),In=Te*Math.sin(pn)*vn,Gn=je*Math.cos(pn)*vn;if(at&&Gn>0){let ss=Math.exp(-(((Math.abs(In)-.071)/.062)**2)-((me-.329)/.063)**2),yo=Math.exp(-(((Math.abs(In)-.054)/.044)**2)-((me-.18)/.087)**2);Gn+=Math.pow(Math.cos(pn),.4)*(.019*ss+.0043*Math.cos(115*me-34*Math.abs(In))*yo)}At.push(Ne+In,me,Sn+Gn);let Pn=Me*$+qe,jn=Me*$+(qe+1)%$;Me&&qt.push(Pn-$,jn-$,Pn,Pn,jn-$,jn)}let le=new Ce;return le.setIndex(qt),le.setAttribute("position",new oe(At,3)),le.computeVertexNormals(),X(R,le,G,0,0,0)}l(wt,"carving");function Tt(R,G,_t,$,it){let at=_t.clone().sub(G);gt(R,pt,G.x,G.y,G.z,it.map(([qt,le])=>[$*le,at.length()*qt]),10).quaternion.setFromUnitVectors(p(0,1,0),at.normalize())}l(Tt,"sinew");function Zt(R,G){let _t=G?.01:0;wt(R,pt,[[-.169,.098,.064,.001,.148],[-.135,.119,.083,.006,.143],[-.061,.105,.075,.012,.139],[.036,.092,.073,.009,.132],[.115,.099,.08,.006,.133],[.144,.106,.084,.006,.132],[.172,.113,.086,.005,.132],[.197,.124,.088,.004,.132],[.221,.135,.093,.003,.132],[.248,.142,.098,.003,.132],[.275,.149,.098,.003,.132],[.312,.155,.096,.003,.133],[.344,.157,.091,.002,.138],[.394,.163,.086,0,.135],[.43,.14,.07,0,.134],[.46,.069,.048,-.004,.144],[.507,.046,.04,-.011,.154]],30,0,!0);for(let it of[-1,1]){let at=p(it*.133,.398,.13),At=G?p(it*.183,.115,.154):p(it*.414,.449,.114),qt=G?p(it*.066,.086+it*.035,.228):p(it*.635,.55,.073),le=G?p(it*.02,.089+it*.039,.231):p(it*.678,.559,.071);J(R,pt,it*.141,.397,.129,.056,.046,.051),Tt(R,at,At,.049,[[0,.94],[.24,1],[.52,.934],[.85,.669],[1,.71]]),J(R,pt,...At.toArray(),.032,.033,.03),Tt(R,At,qt,.04,[[0,.76],[.21,1],[.4,.92],[.71,.704],[1,.545]]),J(R,pt,...le.toArray(),.05,.031,.02).rotation.z=it*(G?-.17:.19);for(let Ne=0;Ne<4;Ne++){let Sn=(Ne-1.5)*.0125,qe=p(le.x+it*(G?-.024:.024),le.y+Sn,le.z),pn=p(qe.x+it*(G?-.048:.055)*(1-.11*Math.abs(Ne-2)),qe.y+(G?.009:.018)+.17*Sn,le.z-.006);vt(R,pt,qe,pn,.0079,6,.83),J(R,pt,...pn.toArray(),.0065,.0065,.0065)}vt(R,pt,le.clone().add(p(0,.017,0)),le.clone().add(p(it*(G?-.024:.022),.057,.004)),.012,7,.65),G||(ut(R,xt,le.x,le.y,le.z+.022,.012,.023,8).rotation.x=o*.5);let Me=p(it*.066,-.173,.143),me=p(it*.047+.021,-.463,.156+(G?0:.061+it*.017)),Te=G?p(it*.04,-.781,.127):p(-.009+it*.014,-.782,.092+it*.024);Tt(R,Me,me,.071,[[0,1.04],[.32,1.01],[.72,.783],[.958,.608],[1,.613]]),J(R,pt,...me.toArray(),.045,.048,.047),Tt(R,me,Te,.055,[[0,.8],[.18,.937],[.35,1],[.71,.627],[.93,.455],[1,.478]]);let je=tt(R,...Te.toArray(),it*(G?.17:.083));je.rotation.x=G?.16:.796,J(je,pt,0,-.005,.018,.034,.036,.061),J(je,pt,0,-.021,.083,.04,.024,.055);for(let Ne=0;Ne<5;Ne++)J(je,pt,it*(-.026+.014*Ne),-.024,.133-Ne*.004,.0093-Ne*83e-5,.011,.019-Ne*.001);!G&&it>0&&ut(je,xt,0,-.001,.072,.011,.023,8)}let $=tt(R,G?-.013:-.038,.536+_t,G?.141:.198);if($.rotation.set(G?.12:.48,G?-.24:-.21,G?.034:.34),A2($,{x:0,y:0,z:0,height:1.536,skin:rt,hair:3152921,hairStyle:"long",beard:"short",closed:!0}),!G){for(let it=0;it<3;it++){let at=X($,new We(.097,.004,5,24),j,0,.041+it*.006,0);at.rotation.set(o/2+.073*it,0,.26*it),at.scale.y=1.12}for(let it=0;it<16;it++){let at=it*a/16;vt($,j,p(.095*Math.sin(at),.047,.107*Math.cos(at)),p(.109*Math.sin(at-.1),.047+.016*(it%2?1:-1),.123*Math.cos(at-.1)),.0035,4,.01)}}if(G){wt(R,Nt,[[-.765,.037,.05,0,.13],[-.742,.119,.084,0,.13],[-.524,.139,.108,0,.138],[-.179,.145,.119,0,.139],[-.036,.129,.105,.005,.147],[-.017,.108,.082,.003,.141]],40,.057);for(let it of[-.726,-.701,-.052])wt(R,_,[[it,.127,it<-.5?.093:.108,0,it<-.5?.13:.145],[it+.011,.126,it<-.5?.093:.108,0,it<-.5?.13:.145]],40,.052);for(let it=0;it<5;it++){let at=tt(R,0,-.127-.119*it,.254-it*.005);for(let At=0;At<4;At++)J(at,Dt,.018*Math.sin(At*o*.5),.021*Math.cos(At*o*.5),-.007,.011,.018,.014).rotation.z=-At*o*.5}}else{wt(R,Nt,[[-.257,.137,.112,0,.15],[-.228,.143,.106,0,.148],[-.153,.135,.115,.003,.142],[-.067,.124,.096,.006,.14],[-.037,.115,.082,.01,.137]],40,.052);for(let it of[-.251,-.057,-.036]){let at=it<-.2;wt(R,at?L:Dt,[[it,at?.145:.124,at?.114:.099,.005,.15],[it+.012,at?.146:.123,at?.114:.099,.005,.15]],40,.044)}for(let it=-3;it<=3;it++){let at=it*.397,At=tt(R,.143*Math.sin(at),-.132+.025*(it%2),.15+.112*Math.cos(at),at);for(let qt=0;qt<4;qt++){let le=qt*o*.5;J(At,L,.014*Math.sin(le),.022*Math.cos(le),0,.008,.017,.005).rotation.z=-le}J(At,E,0,0,.006,.011,.011,.005)}J(R,Dt,.084,-.043,.227,.039,.026,.014).rotation.z=-.29,vt(R,L,p(.098,-.046,.231),p(.147,-.172,.206),.014,8,.641)}}l(Zt,"corpus");let kt=tt(nt,0,4.54,.208);Z(kt,y,0,-.149,0,.132,1.67,.082),Z(kt,y,0,.564,0,1.61,.121,.086),wt(kt,j,[[-1.291,.094,.053,0,-.011],[-1.173,.207,.081,-.011,-.002],[-1.002,.353,.092,0,-.003],[-.943,.326,.101,.014,.013],[-.904,.204,.107,.007,.005],[-.882,.063,.114,-.031,.003],[-.873,.003,.003,-.027,.023]],16,.065),Zt(kt,!1),C2(nt);let Gt=tt(nt,0,6.003,.24);Gt.scale.set(.757,.808,.808);let Vt=d(16776694,null,.35);Vt.emissive.set(6973273);for(let R of[-1,1]){J(Gt,v,R*.18,-.009,-.025,.157,.117,.052).rotation.z=R*.322;for(let G=0;G<9;G++){let _t=(8-G)*.024,$=p(R*(.144+_t),.027-_t*.286,-.026),it=p(R*(.164+1.89*_t),-.15+_t*2.06,.004),at=it.clone().sub($),At=it.clone().lerp($,.55);J(Gt,G%2?Vt:v,...At.toArray(),.035,at.length()*.63,.024).quaternion.setFromUnitVectors(p(0,1,0),at.normalize())}for(let G=0;G<6;G++)J(Gt,Vt,R*(.123+.045*G),-.026+.007*G*G,.031,.046,.098,.023).rotation.z=-R*(.21+.121*G)}for(let R=-3;R<=3;R++)J(Gt,Vt,R*.031,-.225,-.01,.043,.142,.031).rotation.z=R*.168;J(Gt,Vt,0,-.042,.047,.141,.195,.109),J(Gt,Vt,0,.086,.125,.091,.092,.097);for(let R of[-1,1])J(Gt,j,R*.054,.101,.202,.009,.009,.008);vt(Gt,E,p(0,.066,.201),p(0,.043,.259),.026,7,.017);let Lt=tt(nt,0,2.777,.303);Z(Lt,Dt,0,.182,0,.414,.361,.346),Z(Lt,L,0,.179,.174,.281,.274,.015),J(Lt,Dt,0,.34,0,.203,.149,.17),Z(Lt,_,0,.008,.01,.513,.058,.42),Z(Lt,E,0,.032,.01,.478,.025,.371);for(let R of[-1,1])gt(Lt,Dt,R*.151,0,.183,[[.033,.047],[.033,.073],[.021,.092],[.018,.265],[.031,.297],[.027,.321]],9),Z(Lt,E,0,.192+R*.119,.188,.251,.012,.013);J(Lt,E,0,.201,.193,.041,.041,.008);for(let R=0;R<12;R++){let G=R*o/6;vt(Lt,Dt,p(.047*Math.sin(G),.201+.047*Math.cos(G),.194),p(.091*Math.sin(G),.201+.091*Math.cos(G),.194),.005,4,.18)}let $t=X(Lt,new We(.146,.013,6,18,o),E,0,.322,.139);$t.scale.y=.728;function st(R,G,_t,$,it,at,At,qt,le){let Me=tt(R,G,0,_t);Z(Me,v,0,At-.024,0,$,.048,it);for(let me=0;me<4;me++){let Te=me%2?it:$,je=me%2?$:it,Ne=4*Math.ceil(Te*8),Sn=tt(Me,0,0,0,me*o*.5),qe=[],pn=[],vn=[];for(let Gn=0;Gn<6;Gn++){let Pn=[0,.003,.49,.83,.832,1][Gn];for(let jn=0;jn<=Ne;jn++){let ss=jn/Ne,yo=Math.sin(1.57*jn+Pn)*.69+.31*Math.sin(3.85*jn-Pn*1.92),rf=Pn*Pn*le,Mp=(Te+2*rf)*(ss-.5),bp=je*.5+rf+Math.sin(ss*o)*le*(.17+.83*Pn)*yo,Sp=At-(At-at)*Pn+le*Pn*Pn*(.32*Math.sin(14*ss)+.24*Math.sin(28*ss+1));qe.push(Mp,Sp,bp);let Xc=1-.075*Pn+Math.sin(ss*o)*yo*.075,qc=new ue(Gn>3?qt:16776440);vn.push(Xc*qc.r,Xc*qc.g,Xc*qc.b);let Us=Gn*(Ne+1)+jn;jn&&Gn&&pn.push(Us-1,Us,Us-1-Ne,Us-1,Us-1-Ne,Us-2-Ne)}}let In=new Ce;In.setIndex(pn),In.setAttribute("position",new oe(qe,3)),In.setAttribute("color",new oe(vn,3)),In.computeVertexNormals(),X(Sn,In,Q,0,0,0)}}l(st,"cloth");let Q=d(16777215,null,.84);Q.vertexColors=!0,Q.side=Ve,Z(nt,m,0,1.908,1.596,3.199,1.045,1.17),st(nt,0,1.596,3.314,1.317,1.415,2.466,15855332,.025);for(let R of[-1,1]){let G=tt(nt,R*1.743,1.38,1.781);gt(G,Dt,0,0,0,[[.113,0],[.115,.025],[.078,.047],[.024,.088],[.013,.259],[.023,.278],[.012,.314],[.012,.98],[.045,1.072],[.069,1.1],[.069,1.123]],10);for(let _t=0;_t<3;_t++)X(G,new We(.046,.008,4,14),_,R*.048,.37+_t*.203,0);ut(G,v,0,1.21,0,.045,.214,12),ut(G,Nt,0,1.242,0,.046,.053,12),J(G,P,0,1.353,0,.011,.033,.011)}let q=tt(nt,0,1.38,2.435);gt(q,j,0,0,0,[[.076,0],[.08,.017],[.045,.034],[.051,.156],[.092,.24],[.081,.284]],12);let Pt=d(3688233);for(let R=0;R<23;R++){let G=R*2.4,_t=.206*Math.sin(G)*Math.sqrt(R/23),$=.128*Math.cos(G),it=.592-.147*R/23;vt(q,Pt,p(0,.23,0),p(_t,it,$),.006,4),R%4===3?J(q,Pt,_t*1.19,it-.019,$,.033,.121,.022).rotation.z=-3*_t:(J(q,R%3?I:L,_t,it,$,.049,.044,.042),J(q,R%3?L:E,_t,it+.008,$+.036,.019,.018,.012))}St(0,-10.74,.46,.33,1.387);let F=tt(nt,-3.003,1.38,1.1,.19);Z(F,Dt,0,.055,0,1.03,.11,.823),Z(F,Nt,0,.123,0,1.042,.063,.836);for(let R of[-1,1])for(let G of[-.31,.31])gt(F,Dt,.398*R,.149,G,[[.059,0],[.061,.039],[.036,.072],[.027,.146],[.051,.284],[.034,.346],[.061,.371],[.059,.472],[.042,.488],[.039,.697],[.065,.743]],10),J(F,Dt,.398*R,.891,G,.066,.059,.061);Z(F,Dt,0,.526,0,.855,.083,.657),Z(F,Nt,0,.615,0,.827,.105,.648),Z(F,Dt,0,1.053,-.296,.834,1.042,.13),Z(F,Nt,0,1.037,-.22,.653,.862,.071),J(F,Nt,0,1.415,-.221,.325,.195,.06);for(let R=0;R<13;R++){let G=R*o/12;J(F,Dt,.359*Math.cos(G),1.413+.201*Math.sin(G),-.226,.065,.053,.055)}for(let R of[-1,1]){Z(F,Dt,R*.398,.881,0,.08,.066,.72),J(F,Nt,R*.398,.921,.011,.047,.043,.239),ut(F,Dt,R*.409,1.205,-.3,.039,1.042,12);for(let G=0;G<9;G++)J(F,L,R*.408,.826+G*.108,-.296,.058,.029,.058);J(F,Dt,R*.41,1.754,-.297,.058,.083,.058);for(let G=0;G<4;G++)J(F,Dt,R*(.061+.082*G),1.709-G*.029,-.302,.039,.13,.038).rotation.z=-R*(.357+G*.286)}J(F,Dt,0,1.734,-.286,.052,.139,.051);let ht=tt(nt,-2.211,1.38,.429);Z(ht,m,0,.637,0,.613,1.256,.55),st(ht,0,0,.694,.606,.034,1.317,16775665,.045),St(-3.003,-12.09,1.92,1.73,1.389),St(0,-11.61,5.29,2.9,1.388);for(let R of[-1,1])for(let G=0;G<2;G++)Z(nt,x,4.37*R,1.305+G*.185,-.299,.927,.185,2.27-G*.386);{let R=tt(u,6.95,h,-12.28,-.49);Z(R,y,0,1.96,-.75,.209,3.92,.146),Z(R,y,0,3.095,-.75,2.196,.213,.149),Z(R,D,0,1.963,-.674,.192,3.896,.011),Z(R,D,0,3.092,-.672,2.175,.197,.014);for(let at of[-1,1]){ut(R,b,at*1.27,.747,.124,.029,1.492,9),J(R,b,at*1.27,1.509,.124,.042,.062,.042),Z(R,b,at*1.27,1.474,-.541,.039,.049,1.397);for(let At=0;At<7;At++)ut(R,b,at*1.27,.727,.111-At*.216,.011,1.456,6)}for(let at of[.181,1.205,1.473])Z(R,b,0,at,.124,2.59,.039,.041);for(let at=-4;at<=4;at++)ut(R,b,at*.281,.742,.124,.014,1.456,6);for(let at=-4;at<4;at++)for(let At of[-1,1])for(let qt of[-1,1]){let le=(at+.5)*.281;vt(R,b,p(le,.685+.516*At,.13),p(le+qt*.146,.684,.13),.009,5)}let G=tt(R,.556,0,1.005);gt(G,L,0,0,0,[[.259,0],[.269,.052],[.227,.093],[.201,.112],[.171,.194],[.183,.21],[.129,.243]],20),gt(G,v,0,0,0,[[.129,.239],[.142,.305],[.152,.389],[.098,.535],[.119,.587]],24),ut(G,Dt,0,.581,0,.138,.062,24),gt(G,v,0,0,0,[[.12,.606],[.23,.678],[.363,.799],[.398,.862],[.357,.896],[.317,.8],[.157,.725],[.022,.713]],30);let _t=X(G,new We(.388,.025,7,32),L,0,.873,0);_t.rotation.x=o/2,ut(G,w,0,.783,0,.273,.012,30);let $=6.95+.556*Math.cos(.49)-1.005*Math.sin(.49),it=-12.28+1.005*Math.cos(.49)+.556*Math.sin(.49);e($,it,.391),St($,it,1.58),n(7.19,-12.73,2.62,1.405,-.49),ut(R,D,0,5.478,-.019,.016,1.394,7),gt(R,L,0,4.507,-.019,[[.019,0],[.091,.079],[.052,.176],[.077,.249],[.03,.367]],12);for(let at=0;at<5;at++){let At=tt(R,0,4.676,-.019,at*a/5);vt(At,_,p(0,0,0),p(.192,.114,0),.019),vt(At,_,p(.192,.114,0),p(.287,.034,0),.019),gt(At,b,.287,-.101,0,[[.096,0],[.089,.029],[.059,.128],[.031,.149]],10),J(At,P,.287,-.104,0,.048,.037,.048)}}{let R=tt(u,11.4,h,-8.85,-.8),G=new On({color:14085616,roughness:.174,transparent:!0,opacity:.119,depthWrite:!1});Z(R,m,0,.449,0,2.379,.873,.872),st(R,0,0,2.482,.981,.034,.923,11674167,.063);for(let $ of[.941,1.728])Z(R,C,0,$,0,2.427,.057,.938);for(let $ of[-1,1]){for(let it of[-1,1])Z(R,C,$*1.192,1.334,it*.451,.041,.75,.039);Z(R,G,$*1.19,1.334,0,.009,.746,.879),Z(R,G,0,1.334,$*.447,2.34,.746,.008),Z(R,C,$*1.197,1.334,-.037,.037,.75,.04),Z(R,C,$*1.198,1.4,.205,.037,.034,.452)}Z(R,Nt,0,.986,0,2.324,.052,.89),J(R,v,-.755,1.067,0,.316,.086,.297);let _t=tt(R,-.106,.994,0);_t.scale.setScalar(1.238),_t.rotation.set(-o/2,o/2,0,"YXZ"),Zt(_t,!0),n(11.4,-8.85,2.601,1.134,-.8),St(11.4,-8.85,4.12,3.91)}let Ut=16447469,Bt=13144630,Mt=13947857,ot=3154986,Xt=15909552,ce=8868397,xe=2365473,ye=10756647,Be=1275794,Oe=d(14215146,null,.19),nn=d(10142646),yn=d(8068134);Oe.transparent=!0,Oe.opacity=.085,Oe.depthWrite=!1;let xi=new vs(1),_i=new Ri(1,6,4);function Ze(R,G,_t,$,it,at=T){X(R,_i,at,G,_t,$).scale.setScalar(it)}l(Ze,"jewel");function Rn(R,G,_t,$=_,it=0,at=.004){return X(R,new We(_t,at,5,28),$,0,G,it)}l(Rn,"ring");function $n(R,G=!1){ut(R,_,0,1.002,.002,.05,.022,14,1.11);for(let _t=0;_t<8;_t++){let $=_t*a/8,it=.051*Math.sin($),at=.051*Math.cos($);X(R,xi,T,it,1.021,at).scale.set(.014,.031,.014),Ze(R,it,1.041,at,.005),Ze(R,1.075*it,1.01,1.075*at,.006,_t%2?yn:nn),G||vt(R,_,p(it,1.03,at),p(0,1.068,0),.003,5)}G||(Ze(R,0,1.065,0,.009),Z(R,T,0,1.085,0,.004,.034,.005),Z(R,T,0,1.089,0,.023,.004,.005))}l($n,"crown");function Kn(R,G,_t=.38,$=v){ut(R,$,0,G+.048,0,_t,.096,13,.91);for(let it=0;it<9;it++){let at=it*a/9;X(R,_i,$,_t*.68*Math.sin(at),G+.103,_t*.62*Math.cos(at)).scale.set(_t*.403,.092+.03*Math.cos(4*at),_t*.39)}}l(Kn,"cloud");function $e(R,G,_t,$=.05,it=.55,at=!1){if(!R.detail)return;let At=at?5:8;for(let qt=0;qt<At;qt++){let le=Ae($,it,(qt+.5)/At),Me=Ae(G,.087,le/.56);for(let me=-4;me<=4;me++){let Te=me*.331+(qt%2?.161:0),[je,Ne,Sn]=R.stitch(Te,le),qe=at?.012:.004;if(R.oval(_t,je,le,Sn,qe,qe*1.45,qe*.64,.4,5,3),Math.abs(me)<4){let pn=[];for(let vn=0;vn<=6;vn++){let In=vn*a/6,Gn=Te+.15*Math.cos(In);pn.push([...R.stitch(Gn,le+.202*Me*Math.sin(In)),at?.0034:.0018])}R.strand(_t,pn,4)}}}}l($e,"lace");let Ds=dn(nt,{x:2.79,y:1.412,z:1.03,height:1.994,yaw:-.13,skin:14066054,hair:ot,hairStyle:"long",soft:!0,headPitch:.061,headTilt:.024,faceWidth:.97,robe:Mt,skirt:.19,trim:16183519,elbows:[[-.141,.632,.01],[.145,.634,.01]],shortSleeves:!0,hands:[[-.153,.485,.076],[.134,.487,.089]],accessories(R){for(let G of[-1,1])R.oval(14539477,.117*G,.733,0,.063,.085,.073,G*.21,12,8);if($e(R,.19,16774623),R.detail)for(let G=-5;G<=5;G++)R.oval(16709615,.009*G,.774+.001*G*G,.069,.004,.006,.003,0,5,3)}});ut(nt,_,2.79,1.398,1.03,.401,.036),$n(Ds);function Oi(R,G=16117729,_t=!1){let $=R.detail?14:4;for(let it of[-1,1]){for(let at=0;at<$;at++){let At=at/($-1),qt=it*(.186+.092*At+.039*Math.sin(At*o)),le=.685+.47*At-.036*At*At,Me=-.092-.065*At,me=[it*(.05+.042*At),.558+.177*At,-.066,.009],Te=[it*(.098+.087*At),.619+.236*At,Me+.035,.031];R.detail?R.strand(G,[me,Te,[qt*.893,le-.059,Me+.017,.024],[qt,le,Me,.015],[qt+.005*it,le+.016,Me-.002,.001]],7):R.strand(G,[me,[it*(.098+.087*At),.619+.236*At,Me+.035,.05],[qt,le,Me,.025],[qt+.008*it,le+.023,Me-.002,.001]],4),R.detail&&R.strand(13154976,[[Te[0],Te[1],Te[2]+.034,.0025],[qt*.893,le-.059,Me+.041,.002],[qt,le,Me+.018,7e-4]],4)}if(R.detail)for(let at=0;at<3;at++)for(let At=0;At<6;At++){let qt=.084+.023*At-.01*at;R.oval(at===1?14867658:G,it*qt,.592+.042*At+.047*at,-.049-.011*At+.007*at,.023,.058,.018,-it*.46,6,4)}}}l(Oi,"wings");let Ls=tt(nt,3.72,1.386,.91,-.19);Kn(Ls,0,.257,nn);let Vn=dn(Ls,{y:.176,height:1.45,skin:14923408,robe:14209989,trim:Bt,hem:.365,skirt:.126,shortSleeves:!0,hair:6964518,hairStyle:"curly",headPitch:.11,soft:!0,sandals:!0,hands:[[-.12,.55,.118],[.098,.658,.113]],accessories:l(R=>Oi(R,10782033,!0),"accessories")});ut(Vn,_,0,1.014,0,.037,.047,10,.91),Ze(Vn,0,1.044,0,.015);function Rt(R,G){let _t=R*8.49,$=[7.19,.39,-7.11][G],it=-R*[2.07,1.63,1.13][G],at=tt(u,_t,h,$,it),At=G===1,qt=G===0,le=qt?16775924:At?15525335:13149300;ut(at,g,0,.043,0,.403,.085,10),Kn(at,.048,.364);let Me=dn(at,{height:qt?1.772:1.733,y:.218,soft:!0,gathered:qt,gaze:qt?-9e-4:0,skin:qt?16768460:14135693,robe:le,trim:qt?14801875:8938046,hair:qt?4534583:3680033,hairStyle:"curly",headPitch:qt?.232:.083,headYaw:R*.046,headTilt:R*.036,faceWidth:qt?1.042:.97,skirt:.148,hem:G===2?.318:.033,sandals:!0,shortSleeves:G===2,elbows:[[-.137,.596,.019],[.134,.597,.02]],hands:qt?[[-.09,.581,.157],[.069,.557,.171]]:At?[[-.021,.704,.138],[.021,.704,.138]]:[[-.14,.759,.13],[.123,.454,.118]],fingers:qt?[[.58,.66,.1],[-.89,.36,.01]]:At?[[.02,1,.12],[-.02,1,.13]]:[[0,1,0],[.2,-.97,0]],accessories(me){if(Oi(me),qt){me.sheet(16183527,me.detail?34:12,7,(Te,je)=>{let Ne=(Te-.5)*.202,Sn=.601-.039*Math.sin(Te*o),qe=je*2.62-.37;return[Ne,Sn+.027*Math.cos(qe)+.012*Math.cos(Te*29),.137+.026*Math.sin(qe)+.019*Math.cos(Te*25),.81+.19*Math.cos(Te*25)]},!1);for(let Te=-2;Te<=2;Te++)me.oval(15657180,.04*Te,.589+.004*Te*Te,.147,.021,.008,.016,.18*Te,8,4)}else G===2&&me.sheet(8998956,17,1,(Te,je)=>[.107*Math.sin(a*Te),.566+.04*je,.08*Math.cos(a*Te)])}});St(_t,$,1.9),e(_t,$,.465)}l(Rt,"angel");for(let R of[-1,1])for(let G=0;G<3;G++)Rt(R,G);let Ft=tt(u,9.25,h,-10.93,-.713);n(9.25,-10.93,2.13,1.24,-.713),St(9.25,-10.93,3.42),Z(Ft,g,0,.09,0,2.13,.18,1.23),Z(Ft,v,-.544,.539,0,.833,.719,.809),Z(Ft,g,-.544,.542,.41,.403,.403,.026).rotation.z=o/4,Kn(tt(Ft,-.544,.898,0),0,.326);let ft=dn(Ft,{x:-.544,y:1.052,height:1.752,skin:14856332,hair:3547418,hairStyle:"long",beard:"short",headPitch:.083,robe:15982516,cloak:9968417,drape:"right",trim:12885073,headTilt:-.022,elbows:[[-.133,.592,.039],[.133,.594,.039]],hands:[[-.124,.741,.142],[.045,.679,.126]],fingers:[[0,1,.13],[-.71,.61,0]]});for(let R of[-1,1])J(ft,yn,.012*R,.729,.124,.018,.029,.009,-R*.435);for(let R=0;R<14;R++){let G=a*R/14;vt(ft,_,p(.034*Math.cos(G),.727+.034*Math.sin(G),.119),p(.047*Math.cos(G),.727+.047*Math.sin(G),.119),.0016,4)}Z(ft,_,0,.768,.128,.004,.029,.004),Z(ft,_,0,.773,.128,.018,.004,.004);let S=tt(Ft,.498,.18,0,.29);for(let[R,G,_t,$]of[[.532,.06,.12,_],[.495,.138,.063,y],[.512,.186,.047,T]])ut(S,$,0,G,0,R,_t,12);let U=dn(S,{height:1.674,y:.204,skin:8671545,hair:2103323,hairStyle:"long",beard:"long",headTilt:-.199,headYaw:-.24,headPitch:.226,tilt:.082,robe:6557732,skirt:.246,cloak:4723746,drape:"back",trim:Bt,elbows:[[-.151,.62,.077],[.145,.556,.042]],hands:[[-.119,.783,.157],[-.042,.663,.155]],grip:[!0,!0],accessories:l(R=>$e(R,.246,15246908,.037,.634,!0),"accessories")}),N=tt(U,-.108,.785,.116);N.rotation.set(.09,.03,.46),Z(N,y,0,.045,0,.046,.973,.042),Z(N,y,0,.263,0,.526,.047,.043);for(let R of[-1,1])Z(N,_,.257*R,.263,0,.014,.05,.047);for(let R=-1;R<=1;R++)vt(U,T,p(R*.034,.975,0),p(.076*R,1.069-.021*R*R,0),.005,6);Ze(Ft,.451,.229,.577,.032,P);function k(R,G=15.06,_t=.93,$=.78){let it=G*Math.sin(R*o/8),at=G*Math.cos(R*o/8);return n(it,at,_t,$,R*o/8),St(it,at,_t*2),tt(u,it,h,at,R*o/8+o)}l(k,"bay");function z(R,G=y){let _t=k(R);return Z(_t,v,0,.437,0,.899,.874,.73),Z(_t,x,0,.114,0,.909,.228,.738),Z(_t,G,0,.897,0,.947,.062,.761),ut(_t,G,0,.957,0,.283,.071,12,.94),tt(_t,0,.993,0)}l(z,"pedestal");let dt=dn(z(4.5,D),{height:1.706,skin:12747086,robe:1529681,cloak:13932075,drape:"right",sleeves:[1393984,13932075],trim:Bt,hair:xe,hairStyle:"long",beard:"short",headPitch:.089,headYaw:-.11,hands:[[-.142,.601,.133],[.021,.705,.118]],grip:[!0,!1],fingers:[null,[-1,.16,0]]});Rn(dt,.933,.081,_,-.068,.007),vt(dt,D,p(-.118,.01,.117),p(-.16,.974,.148),.006);for(let R=0;R<19;R++){let G=R*o/18;vt(dt,T,p(.078*Math.cos(G),.933+.078*Math.sin(G),-.068),p(.1*Math.cos(G),.933+.1*Math.sin(G),-.068),.0024,4)}let bt=dn(z(3.5),{height:1.666,skin:13471332,robe:4728616,cloak:8924719,drape:"both",trim:12031332,hair:ot,hairStyle:"long",beard:"forked",headPitch:.056,headYaw:-.09,faceWidth:.946,hands:[[-.081,.649,.127],[.041,.679,.134]],grip:[!0,!1]});Z(bt,y,-.082,.476,.125,.019,.975,.019),Z(bt,_,-.082,.87,.125,.148,.015,.021),Rn(bt,.924,.074,_,-.056,.003);let It=dn(z(2.5,v),{height:1.798,skin:14921601,robe:1328703,cloak:7360566,drape:"right",hair:xe,hairStyle:"long",beard:"long",headPitch:.136,headTilt:.042,hands:[[-.092,.63,.123],[.034,.697,.114]],grip:[!0,!1]});vt(It,D,p(-.116,0,.139),p(-.08,1,.115),.007),Ze(It,-.08,.989,.116,.012);let Et=dn(z(-2.5),{height:1.64,soft:!0,skin:12026467,robe:3481128,veil:3284774,trim:9661748,hairStyle:"veil",skirt:.194,headPitch:.19,headYaw:.174,hands:[[-.031,.697,.115],[.072,.714,.128]],accessories:l(R=>$e(R,.174,9265205),"accessories")});Rn(Et,.971,.096,_,-.08);for(let R=0;R<5;R++)Ze(Et,.145+.023*Math.cos(R*1.43),.114+.02*Math.sin(R*1.43),.113,.014,yn);let Ot={soft:!0,skin:15843481,hair:ot,hairStyle:"veil",robe:Ut,skirt:.187,veil:Ut,trim:Bt,headPitch:.115,...{hands:[[-.017,.742,.122],[.017,.742,.122]],fingers:[[.062,1,.138],[-.062,1,.138]]}},Ht=dn(z(-3.5,v),{...Ot,height:1.627,headTilt:.028,accessories:l(R=>$e(R,.179,14132304),"accessories")});$n(Ht,!0),Rn(Ht,.987,.107,_,-.084);for(let R=0;R<12;R++)Ze(Ht,.106*Math.cos(R*o/6),.987+.106*Math.sin(R*o/6),-.084,.01);function ee(R,G,_t){let $=k(R,14.84,1.68,1.057),it=.748;for(let at of[-1,1]){for(let At of[-1,1])Z($,G?y:v,it*at,.224,.427*At,.063,.447,.082);Z($,y,at*it,1.451,0,.086,2.146,.902),Z($,D,at*it,1.476,.462,.117,2.21,.048),Z($,_,at*it,1.479,.49,.015,2.18,.014)}if(Z($,y,0,1.423,-.47,1.574,2.169,.066),Z($,m,0,1.446,-.431,1.4,2.078,.022),Z($,y,0,.416,0,1.653,.125,1.04),Z($,D,0,2.54,0,1.682,.127,1.028),G){let at=X($,new We(.64,.068,6,28,o),y,0,2.267,.452);at.scale.y=.43;for(let At=0;At<3;At++)Z($,At===1?D:y,0,2.625+At*.065,0,1.71+.044*At,.059,1.047)}else{for(let At of[-1,1]){let qt=Z($,y,.422*At,2.791,0,1.002,.101,1.092);qt.rotation.z=-At*.518}let at=new Yn;at.moveTo(-.87,0),at.lineTo(.87,0),at.lineTo(0,.481),at.closePath(),X($,new ai(at,{depth:.958,bevelEnabled:!1}),D,0,2.539,-.478);for(let At of[-1,1])J($,v,.067*At,2.805,.509,.083,.033,.014).rotation.z=.622*At;J($,v,0,2.736,.513,.038,.077,.018)}return Z($,Oe,0,1.482,.436,1.436,2.068,.009),tt($,0,.485,0)}l(ee,"casework");let ie=k(-4.37,14.852,.693,.71);Z(ie,m,0,.414,0,.73,.828,.742),Z(ie,M,0,1.385,0,.676,1.119,.616);for(let R of[1.165,1.633])ut(ie,y,0,R,.318,.204,.024,20).rotation.x=o/2,ut(ie,M,0,R,.331,.181,.018,20).rotation.x=o/2;let fe=ee(-4.67,!1),pe=dn(fe,{...Ot,height:1.68,skirt:.203,veil:2195337,robe:3245194,trim:16378577,headPitch:.059,accessories:l(R=>$e(R,.19,14997693),"accessories")});$n(pe);for(let R=0;R<14;R++)Ze(pe,.016*Math.sin(R*.67),.715-R*.016,.131,.0048,C);let de=ee(-5.57,!0);Kn(de,0,.312,nn),dn(de,{...Ot,y:.173,height:1.576,headYaw:.07,robe:15526117,trim:12762820,accessories:l(R=>$e(R,.18,13946570),"accessories")});let te=k(-5.02,13.64,.612,.694);Z(te,v,0,.36,0,.612,.72,.618),dn(te,{...Ot,y:.72,height:1.053,veil:3704515});let he=k(-6.015,15.19,2.021,.394);Z(he,m,0,1.387,.041,1.715,2.764,.176);for(let R=-10;R<=10;R++)ut(he,R%2?v:m,.074*R,1.386,.175,.047,2.61,6);for(let R of[-1,1])Z(he,v,R*.917,1.475,.134,.19,2.95,.26),Z(he,x,R*.919,.106,.128,.224,.212,.284),Z(he,v,.534*R,3.271,.124,1.225,.112,.323).rotation.z=-R*.454,Z(he,x,R*.85,2.648,.286,.293,.224,.049);Z(he,v,0,2.978,.137,2.223,.191,.366),Z(he,w,0,3.14,.051,1.274,.16,.039);let se=k(-6.51,14.58,1.91,1.01);ut(se,g,0,.115,0,.991,.23,22),ut(se,g,0,.32,0,.803,.187,22);let ve=dn(se,{...Ot,height:1.944,y:.412,robe:11224913,veil:null,hairStyle:"long",cloak:1527415,drape:"both",headPitch:.143,skin:Xt});Rn(ve,.926,.08,_,-.066),Ze(ve,0,.719,.144,.023,I);for(let R=-1;R<=1;R++){let G=dn(se,{...Ot,x:R*.442,y:.424,z:R===0?.482:.279,yaw:-.42*R,height:R===0?.707:.765,veil:null,robe:R===0?5256230:Be,cloak:9383987,drape:"both",hairStyle:"short",headPitch:-.07*R*R});Rn(G,.925,.087,_,-.047,.006)}return r(u),u}l(N2,"makeInterior");function F2(){if(Ee)return null;let i=Ye.getContext();if(!Ye.extensions.has("EXT_color_buffer_float")||!i.getInternalformatParameter(i.RENDERBUFFER,i.RGBA16F,i.SAMPLES).length||matchMedia("(pointer:coarse)").matches||location.search.includes("basic"))return null;let t=new ms(4,4,fi),e=new Xn(4,4,{type:ji,depthTexture:t,samples:Math.min(4,Ye.capabilities.maxSamples)}),n=new bs(-1,1,1,-1,0,1),s=new sr,r={colorTex:{value:e.texture},depthTex:{value:t},px:{value:new Qt},slope:{value:new Qt},limits:{value:new Qt(_e.near,_e.far)}},o=new wn({uniforms:r,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 coord;
   void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
  varying vec2 coord;
  uniform sampler2D colorTex,depthTex;
  uniform vec2 px,slope,limits;
  vec3 atPoint(vec2 q){
   float s=textureLod(depthTex,q,0.).r;
   float z=limits.x*limits.y/(limits.y-s*(limits.y-limits.x));
   return vec3((q*2.-1.)*slope,-1.)*z;
  }
  float occlude(vec3 p){
   vec3 vx=dFdx(p),vy=dFdy(p);
   vec3 n=normalize(cross(vx,vy));
   if(-p.z>105.||-p.z<.05||abs(vx.z)+abs(vy.z)>-p.z*.2)return 0.;
   float r=clamp(-.039*p.z,.31,1.2);
   float radiusPx=clamp(r/(-2.*p.z*slope.y*px.y),3.,62.);
   float f=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   float ao=0.;
   vec2 rot=vec2(cos(f*6.283),sin(f*6.283));
   for(int j=0;j<14;j++){
    float mag=(float(j)+.8)/14.;
    vec2 q=coord+px*rot*(1.55+mag*mag*radiusPx);
    vec3 d=atPoint(q)-p;
    float l=max(.0005,length(d));
    ao+=max(0.,dot(n,d/l)-.092)*(1.-smoothstep(r*.45,r*1.43,l));
    rot=mat2(-.737369,.675490,-.675490,-.737369)*rot;
   }
   return clamp(ao*.124,0.,.61)*(1.-smoothstep(56.,105.,-p.z));
  }
  void main(){
   vec3 p=atPoint(coord);
   vec3 c=texture2D(colorTex,coord).rgb;
   float ao=occlude(p);
   c*=1.-ao;
   float v=dot(coord-.5,coord-.5);
   float lum=dot(c,vec3(.2126,.7152,.0722));
   c=mix(vec3(lum),c,.93);
   c*=vec3(1.022,1.008,.999)*(1.04-.28*v);
   c+=vec3(.006,.009,.013)*exp(-4.*lum);
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}),a=new Fe(new on(2,2),o);return a.frustumCulled=!1,s.add(a),{paint(){let{width:h,height:c}=Ye.domElement;(h!==e.width||c!==e.height)&&e.setSize(h,c),r.px.value.set(1/h,1/c),r.slope.value.set(1/_e.projectionMatrix.elements[0],1/_e.projectionMatrix.elements[5]),Ye.setRenderTarget(e),Ye.render(Xe,_e),Ye.setRenderTarget(null),Ye.render(s,n)},dispose(){e.dispose(),a.geometry.dispose(),o.dispose()}}}l(F2,"makeFinish");var Qu=null;document.getElementById("world").setAttribute("aria-label",matchMedia("(pointer:coarse)").matches?"Explore Sacrifice Valley Cathedral. Move with the left pad and swipe to look around.":"Explore Sacrifice Valley Cathedral. Move with WASD or arrows. Drag or use IJKL to look around. Press F to walk or fly and ? for controls.");var up=[["Cathedral",!0,8.2,11.4,47.6,0,7.05,1],["Bridge",!1,0,0,134,0,-.33,102],["Hillside cross",!1,1.3,0,86.6,10,1.12,83],["Courtyard",!1,4,0,38,6.47,5.35,11],["Sanctuary",!1,1.32,0,11.9,0,3.26,-12],["Above the dome",!0,-12,20,24,1,12.94,0],["Aisle angel",!1,6.86,0,6.77,8.49,2.44,7.19],["Side shrine",!1,6.65,0,-8.19,9.23,2.33,-10.93],["Santiago",!1,11.13,0,51.29,11.55,1.94,53.2]],Jn=[[0,0,4,152,0,-1.5,121],[5,0,2.5,128,0,-2,108],[10,.04,1.8,105,1,-1.45,90],[13,.7,2.5,94,8,.65,83],[16,3.9,1.64,87.1,10,.78,83],[19,1.13,6.2,80,3.7,1,62],[49,10.54,13.2,49.4,0,7.12,1],[52,4.36,11.25,42.32,.72,6.78,5],[55,3.18,7.3,33,3,4.3,13],[58.8,7.84,2.03,23.55,6.12,2.85,14.75],[60,7.94,1.64,20.65,6.02,2.62,14.46],[61.4,7.26,1.66,17.49,5.38,2.73,13.24],[62.4,6.45,2.54,15.58,4.29,2.78,12.73],[63.2,5.81,2.54,14.04,1.46,2.69,10.6],[64.1,4.66,2.54,12.91,-.52,2.71,8.74],[65.4,2.04,2.54,12.57,-.46,2.84,6.82],[66.6,.39,2.54,10.78,-.05,3.02,2.29],[68.5,.02,2.54,6.11,0,3.65,-8.56],[70,0,2.54,2.1,0,4.04,-12.23],[71,0,2.54,.43,0,4.18,-12.79]],O2=[1,4].map(i=>new gs(Jn.map(t=>ge(...t.slice(i,i+3))),!1,"centripetal")),mo=49,B2=60,zc=Jn.at(-1)[0],np=O2.map(i=>{let t=Jn.slice(1).map((e,n)=>Math.sqrt(i.points[n].distanceTo(i.points[n+1]))/(e[0]-Jn[n][0]));return(e,n)=>{let s=t[e],r=1-n,o=Jn[e][0]===mo?0:2*t[e-1]/(t[e-1]+s),a=e===t.length-1?0:2*t[e+1]/(t[e+1]+s),h=n*n*(3-2*n)+n*r*(o*r-a*n);return i.getPoint((e+h)/(Jn.length-1))}}),ae={p:ge(),yaw:0,pitch:0,flying:!0,speed:0,walkTime:0},zn=new Set,hn=!1,fp=0,mi=0,ip,ts=0,es=0;function Qi(i){let t=i.clone().sub(ae.p);ae.yaw=Math.atan2(-t.x,-t.z),ae.pitch=Math.atan2(t.y,Math.hypot(t.x,t.z))}l(Qi,"aim");function Ni(i){matchMedia("(pointer:coarse)").matches&&(i=i.replace("Use Q and E","Use + and \u2212").replace("Drag to look around","Swipe to look around")),ne("guide").textContent=i,ne("guide").classList.add("show"),clearTimeout(ip),ip=setTimeout(()=>ne("guide").classList.remove("show"),3800)}l(Ni,"note");function Fi(){let i=ae.flying;ne("mode").querySelector("span").textContent=i?"Walk":"Fly",ne("mode").setAttribute("aria-label",i?"Walk around the valley":"Fly over the valley"),ne("tour").querySelector("use").setAttribute("href",hn?"#stopIcon":"#playIcon"),ne("mode").querySelector("use").setAttribute("href",i?"#walkIcon":"#droneIcon"),ne("tour").querySelector("span").textContent=hn?"Stop":xo()?"Resume":"Tour",ne("tour").title=(hn?"Stop guided tour":xo()?"Resume guided tour":"Guided tour")+" (Space)",ne("tour").setAttribute("aria-label",ne("tour").title),ne("tour").classList.toggle("on",hn),ne("air").hidden=ne("lift").hidden=!i}l(Fi,"refresh");function gi(){ne("help").setAttribute("aria-expanded","false"),ne("manual").hidden=!0}l(gi,"closePanels");var is=null,ns=null;function xo(){return!hn&&is!==null}l(xo,"hasPausedTour");function dp(){return{p:ae.p.clone(),yaw:ae.yaw,pitch:ae.pitch,flying:ae.flying,zoom:_e.zoom}}l(dp,"tourView");function An(){hn&&(hn=!1,mi>=zc?(is=null,ne("scrub").firstElementChild.style.width="0"):ns||(is=dp()),ns?.fade&&(ne("world").style.opacity=""),ns=null,Fi())}l(An,"stop");function z2(){let i=dp(),t=is,e=i.p.distanceTo(t.p),n=t.yaw-i.yaw,s=Math.atan2(Math.sin(n),Math.cos(n)),r=Math.hypot(s,t.pitch-i.pitch),o=Math.abs(i.zoom-t.zoom);if(hn=!0,e<.001&&r<.001&&o<.001&&i.flying===t.flying)is=null,Wc(0);else{let a=Mr||i.flying!==t.flying||e>1.6||r>1.8;if(!a&&!i.flying&&e>.01){let c=Math.ceil(e/.1);for(let u=1;u<c;u++)if(!Cn(Ae(i.p.x,t.p.x,u/c),Ae(i.p.z,t.p.z,u/c))){a=!0;break}}let h=a?.48:Ge(.24+r*.34+e*.13+o*.1,.24,.95);ns={from:i,turn:s,fade:a,duration:h,elapsed:0}}Fi()}l(z2,"resumeTour");function k2(i){let t=ns,e=t.from,n=is;t.elapsed+=i;let s=Ge(t.elapsed/t.duration,0,1),r=t.fade?+(s>=.5):Ue(0,1,s);return t.fade&&(ne("world").style.opacity=s===1?"":String(Ue(.08,.5,Math.abs(s-.5)))),ae.p.lerpVectors(e.p,n.p,r),ae.yaw=e.yaw+t.turn*r,ae.pitch=Ae(e.pitch,n.pitch,r),ae.flying!==n.flying&&r===1&&(ae.flying=n.flying,Fi()),e.zoom!==n.zoom&&ln(Ae(e.zoom,n.zoom,r)),s<1?0:(ns=is=null,t.elapsed-t.duration)}l(k2,"returnStep");function ln(i){Ps=performance.now();let t=Pe?.baseZoom||1;_e.zoom=Ge(i,1,Math.max(3.6,t*2.35)),_e.updateProjectionMatrix(),ne("resetZoom").hidden=Math.abs(_e.zoom-t)<.02}l(ln,"magnify");function br(i){Pe?.reset(),ln(1),An(),gi(),ne("guide").classList.remove("show");let[,t,e,n,s,r,o,a]=up[i];if(ae.p.set(e,t?n:kn(e,s)+1.64,s),i>=6&&_e.aspect<.86){let h=[.152,.115,.161][i-6],c=Ae(e,r,h),u=Ae(s,a,h);Cn(c,u)&&ae.p.set(c,kn(c,u)+1.64,u)}ae.flying=t,ae.speed=0,Qi(ge(r,o,a)),Fi(),i===3&&Ni("Open gate on the right \u2192")}l(br,"jumpTo");function sp(){Pe?.reset(),ln(1),An(),gi();let i=ae.p;if(ae.flying){let t=Cn(i.x,i.z)&&Math.hypot(i.x,i.z)>18.95;if(!t)t:for(let e=.4;e<45;e+=.4)for(let n=0;n<36;n++){let s=i.x+Math.sin(n*ke/36)*e,r=i.z+Math.cos(n*ke/36)*e;if(Cn(s,r)&&Math.hypot(s,r)>19.3){i.x=s,i.z=r,t=!0;break t}}if(!t){br(3);return}ae.flying=!1,i.y=kn(i.x,i.z)+1.64,ae.pitch=.022,Math.abs(i.x)<25&&i.z>18&&i.z<56?(Qi(ge(6.14,1.64+Math.min(3.22,(i.z-14.8)*.106),14.8)),Ni("Open gate on the right \u2192")):Ni("Drag to look around")}else ae.flying=!0,i.y=Math.max(i.y+6,pp(i.x,i.z)+3),ae.pitch=-.23,Math.hypot(i.x,i.z)<20&&br(5),Ni("Use Q and E to fly up or down");Fi()}l(sp,"switchMode");function tf(){if(Pe?.reset(),ne("guide").classList.remove("show"),gi(),hn){An();return}if(xo()){z2();return}ln(1),mi=mo,hn=!0,ae.flying=!0,Wc(0),Fi()}l(tf,"flyover");function pp(i,t){let e=Math.hypot(i,t),n=kn(i,t)+1.24;return e<18.32&&(n=Math.max(n,8.05+Math.max(0,17.65-e)*.246)),e<4.75&&(n=Math.max(n,14.6+3.4*Math.sqrt(Math.max(0,1-e*e/21)))),e<1&&(n=21.1),Math.hypot(i+9.79,t-14.65)<2.39&&(n=16.3),i<-19&&i>-33&&t>7&&t<32&&(n=Math.max(n,8.4)),_o(i,t,.45)&&e>19&&(n=Math.max(n,kn(i,t)+7.3)),n}l(pp,"flightFloor");function Wc(i){if(!hn||ns&&(i=k2(i),ns))return;mi=Ge(mi+i,mo,zc);let t=0;for(;t<Jn.length-2&&Jn[t+1][0]<=mi;)t++;let e=(mi-Jn[t][0])/(Jn[t+1][0]-Jn[t][0]);if(ae.p.copy(np[0](t,e)),mi>=B2){ae.flying&&(ae.flying=!1,Fi());let n=Math.hypot(ae.p.x,ae.p.z),s=Ge(n,17.24,19.22),r=(19.13-s)*.5;s>19.04&&(r=(19.22-s)**2/.72),s<17.42&&(r=.9-(s-17.24)**2/.72),ae.p.y=1.64+r}Qi(np[1](t,e)),ne("scrub").firstElementChild.style.width=(mi-mo)/(zc-mo)*100+"%",mi>=zc&&An()}l(Wc,"updateTour");var rp=!1;function mp(i){let{p:t,yaw:e,pitch:n,flying:s}=ae,r=l((...x)=>+x.some(g=>zn.has(g)),"hit"),o=r("ShiftLeft","ShiftRight");ae.yaw+=(r("KeyJ")-r("KeyL"))*1.26*i,ae.pitch=Ge(ae.pitch+(r("KeyI")-r("KeyK"))*i,-1.545,1.54);let a=r("KeyD","ArrowRight")-r("KeyA","ArrowLeft")+ts,h=r("KeyW","ArrowUp")-r("KeyS","ArrowDown")-es,c=r("KeyE")-r("KeyQ"),u=Math.hypot(a,h),f=o?s?22:6.7:s?8.4:3.05,p=f*i/(Math.max(1,u)*Math.sqrt(_e.zoom)),d=h*p*(s?Math.cos(n):1),m=a*p*Math.cos(e)-d*Math.sin(e),v=-d*Math.cos(e)-a*p*Math.sin(e);if(s)(u||c)&&(t.x=Ge(t.x+m,-110,110),t.z=Ge(t.z+v,-115,182),t.y=Ge(t.y+p*h*Math.sin(n)+i*c*f*.78,pp(t.x,t.z),105));else{let x=Math.max(1,Math.ceil(Math.hypot(m,v)/.1));for(let _=0;_<x;_++)Cn(t.x+m/x,t.z)&&(t.x+=m/x),Cn(t.x,t.z+v/x)&&(t.z+=v/x);let g=t.z>=15.96&&t.z<=19.3&&Math.abs(t.x)<1.75;if(g&&!rp&&Ni("Next gate \u2192"),rp=g,xo()&&!u&&t.equals(is.p))return;let C=kn(t.x,t.z);ae.walkTime+=Math.hypot(m,v)*3.41,t.y=Ae(t.y,C+1.64+(u&&!Mr?.026*Math.sin(ae.walkTime):0),1-Math.exp(-i*20))}}l(mp,"move");var Mr=matchMedia("(prefers-reduced-motion: reduce)").matches;function gp(){Pe?.sync();let{p:i,yaw:t,pitch:e,flying:n}=ae;_e.position.copy(i),_e.rotation.set(e,t,0,"YXZ");let s=Math.hypot(i.x,i.z),r=s<16&&i.y<7?"Sanctuary":s<20&&i.y>9?"Cathedral dome":i.z>126?"Approach road":i.z>=98?"Bridge":i.z>=74?"Hillside cross":i.z>56?"Valley road":i.x<-19&&i.x>-33&&i.z>8&&i.z<32?"Side stage":Math.abs(i.x)>34||i.z<-20?"Village":s<20?"Cathedral steps":"Cathedral courtyard",o=n?"Drone \xB7 "+Math.round(i.y-kn(i.x,i.z))+" m":"On foot";ne("loc").textContent!==r&&(ne("loc").textContent=r),ne("alt").textContent!==o&&(ne("alt").textContent=o),ne("needle").style.transform="rotate("+t+"rad)";for(let a of ap)a(fp,xp);Qu?Qu.paint():Ye.render(Xe,_e)}l(gp,"display");var Ps=performance.now(),Ui=0,xp=0,op=Math.min(devicePixelRatio,1.5,Math.max(.73,Math.sqrt(235e4/(innerWidth*innerHeight)))),go=0;function _p(){let i=innerWidth,t=innerHeight;Ee&&(op=vp.ratio(i,t)),Ye.setPixelRatio(op),Ye.setSize(i,t,!1),_e.aspect=i/t,_e.fov=Ge(2*Math.atan(Math.tan(51*Math.PI/360)*1.085/_e.aspect)*180/Math.PI,51,93),_e.updateProjectionMatrix()}l(_p,"resize");function yp(i){if(requestAnimationFrame(yp),document.hidden||ne("send").open){Ui=0;return}if((hn||Pe.active||zn.size||ts||es)&&(Ps=i),Pe.isPraying&&!Pe.active&&i-Ps>240){Ui=0;return}if(Hc&&go>3&&i-Ps>3e3&&!ae.flying&&ae.p.z<58){Ui=0;return}if(i-Ps>3e3&&Ui&&i-Ui<90)return;let t=Ui?Ge((i-Ui)*.001,0,.09):0;Ui=i,xp=t,fp+=t,hn?Wc(t):Pe.advance(t)||mp(t),Ee&&vp.update(i),gp(),go++,go===2&&(window.valleyPrep?.step(1),window.valleyPrep?.release?.(),delete window.valleyPrep,ne("loading").inert=!0,ne("loading").classList.add("done"),document.body.dataset.ready="true")}l(yp,"frame");function V2(){let i=[],t=new Map,e=new Map,n=new Map,s=ne("world"),r=new ro,o=new Qt,a=ge(),h=ge();Xe.updateMatrixWorld(!0);let c=new Set;Xe.traverse(b=>{b.isMesh&&b.userData.independent&&c.add(b.parent)});function u(b,P){return ge(b,kn(b,P)+1.64,P)}l(u,"standing");function f(b,P,O,V,Y,X,tt=3.6){let Z={id:b,title:P,eye:O,aim:V,get zoom(){let J=Math.tan(_e.fov*Math.PI/360),ut=O.distanceTo(V);return Ge(2*J*ut*Math.min(.77/X,.78*_e.aspect/Y),1,tt)}};return i.push(Z),t.set(b,Z),Z}l(f,"add"),f("altar","Altar",u(0,-3.83),ge(0,4.24,-12.83),4.74,5.82),f("father","God the Father",u(0,-7.57),ge(0,6.31,-12.93),1.34,1.31),f("crucifix","Crucifix",u(0,-6.72),ge(0,4.57,-12.83),1.79,2.35),f("recumbent","Glass shrine",u(9.3,-6.36),ge(11.36,2.11,-8.83),2.38,1.19);let p=[["entrance","Entrance figure",3.67,16.28],["crowned","Crowned figure",2.79,-12.16,2.43,-7.87],["guardian","Guardian angel",3.72,-12.28,3.31,-8.48],["sacred-heart","Sacred Heart",8.84,-11.29,7.02,-9.43],["nazarene","Nazarene",9.63,-10.6,8.16,-8.48],["pilgrim","Pilgrim",14.77,-2.94],["follower","Follower",14.77,2.94],["staff","Staff bearer",12.52,8.37],["dark-veil","Veiled figure",-12.52,8.37],["gold-trim","Gilded figure",-14.77,2.94],["blue-veil","Blue mantle",-14.33,-3.86],["white-veil","White mantle",-12.11,-8.58],["aisle","Aisle figure",-12.56,-5.32],["family","Family shrine",-8.05,-12.15],["child-left","Child at the left",-8.27,-11.68,-7.54,-10.49],["child-center","Child at the center",-7.79,-11.75,-6.92,-10.38],["child-right","Child at the right",-7.53,-12.17,-6.36,-10.64],["matias","Matias",8.1,53.2],["santiago","Santiago",11.55,53.2],["apostle-3","Apostle",14.97,53.19],["juan","Juan",21.89,53.14],["apostle-5","Apostle",24.66,53.05],["apostle-6","Apostle",27.3,53],["apostle-7","Apostle",29.9,52.99],["apostle-8","Apostle",29.64,46.94],["apostle-9","Apostle",29.64,41.14],["apostle-10","Apostle",-8.12,53.03],["apostle-11","Apostle",-12.2,49.44]];for(let b of[1,-1])for(let[P,O]of[7.19,.39,-7.11].entries()){let V=["angel","praying-angel","winged-angel"][P]+(b<0?"-left":"");p.push([V,"Aisle angel",8.49*b,O])}for(let b of c){b.getWorldPosition(a),b.getWorldDirection(h);let P;if(b.name==="God the Father")P=t.get("father");else if(Math.abs(a.x)<.12&&a.y>4.9)P=t.get("crucifix");else if(h.y>.75)P=t.get("recumbent");else{let O=p.find(Yt=>Math.hypot(Yt[2]-a.x,Yt[3]-a.z)<.1);if(!O)continue;let[V,Y,,,X,tt]=O,Z=b.getWorldScale(ge()).y,J=a.clone().add(ge(0,.53*Z,0)),ut;X!==void 0&&Cn(X,tt)&&(ut=u(X,tt));let vt=Math.atan2(h.x,h.z),gt=Ge(1.33*Z,1.46,3.25);t:for(let Yt of[0,.24,-.24,.52,-.52,.78,-.78])for(let Kt of[0,.28,-.28,.5,-.56,.84]){if(ut)break t;let jt=J.x+Math.sin(vt+Yt)*(gt+Kt),St=J.z+Math.cos(vt+Yt)*(gt+Kt);if(!(!Cn(jt,St)||_o(jt,St,.34))){ut=u(jt,St);break t}}if(!ut)continue;let Wt=V.includes("angel")||V==="guardian";P=f(V,Y,ut,J,Z*(Wt?.56:.43),Z*(Wt?1.19:1.09)),e.set(P,[a.clone().add(ge(0,Z*.11,0)),a.clone().add(ge(0,Z*.91,0)),Z*.108])}n.set(b,P)}let d=new WeakMap,m=new Ie,v=new ps,x=ge(),g=ge(),C=ge(),_=ge(),T=ge(),D=288;function y(b,P){let O=b.geometry,V=O.index?.array,Y=O.attributes.position;if(!V||V.length<D*2||!O.boundingSphere||Array.isArray(b.material))return P.length=0,r.intersectObject(b,!1,P),!!P.length;if(m.copy(b.matrixWorld).invert(),v.copy(r.ray).applyMatrix4(m),!v.intersectsSphere(O.boundingSphere))return!1;r.ray.at(r.far,T).applyMatrix4(m);let X=v.origin.distanceToSquared(T);if(O.boundingBox&&(!v.intersectsBox(O.boundingBox)||O.boundingBox.distanceToPoint(v.origin)**2>X))return!1;let tt=d.get(O);if(!tt){tt=[];for(let J=0;J<V.length;J+=D){let ut=new Nn,vt=Math.min(J+D,V.length);for(let gt=J;gt<vt;gt++)ut.expandByPoint(_.fromBufferAttribute(Y,V[gt]));tt.push(ut)}d.set(O,tt)}let Z=b.material.side;for(let J=0;J<tt.length;J++){let ut=tt[J];if(!v.intersectsBox(ut)||ut.distanceToPoint(v.origin)**2>X)continue;let vt=Math.min((J+1)*D,V.length);for(let gt=J*D;gt<vt;gt+=3){x.fromBufferAttribute(Y,V[gt]),g.fromBufferAttribute(Y,V[gt+1]),C.fromBufferAttribute(Y,V[gt+2]);let Wt=Z===an?v.intersectTriangle(C,g,x,!0,_):v.intersectTriangle(x,g,C,Z!==Ve,_);if(Wt&&v.origin.distanceToSquared(Wt)<=X&&_.applyMatrix4(b.matrixWorld).distanceToSquared(r.ray.origin)>=r.near**2)return!0}}return!1}l(y,"blocks");function M(b,P){let O=s.getBoundingClientRect();if(!O.width||!O.height||b<O.left||b>O.right||P<O.top||P>O.bottom)return null;_e.updateMatrixWorld(),o.set((b-O.left)*2/O.width-1,1-(P-O.top)*2/O.height),r.setFromCamera(o,_e),r.near=.055,r.far=34;let V=r.ray,Y=V.origin,X=V.direction,tt=null,Z=r.far,J=0,ut=l((Kt,jt,St=0)=>{Kt&&jt>.1&&jt<Z&&(tt=Kt,Z=jt,J=St)},"accept"),vt=[];for(let[Kt,jt]of n)if(!(jt.aim.distanceToSquared(Y)>1296))for(let St of Kt.children)St.visible&&St.userData.independent&&(vt.length=0,r.intersectObject(St,!1,vt),vt.length&&ut(jt,vt[0].distance,.13));if(X.z<-.01){let Kt=(-12.955-Y.z)/X.z,jt=Math.abs(Y.x+Kt*X.x),St=Y.y+Kt*X.y;jt<.59&&St>5.74&&St<6.91?ut(t.get("father"),Kt,.26):jt<.265&&St>3.29&&St<5.34||jt<.86&&St>4.93&&St<5.26?ut(t.get("crucifix"),Kt,.44):St>2.76&&St<6.11&&jt<Math.min(1.49,(St-2.64)*.73)&&ut(t.get("altar"),Kt,.26);let yt=(-11.02-Y.z)/X.z;Math.abs(Y.x+yt*X.x)<1.65&&Y.y+yt*X.y>1.38&&Y.y+yt*X.y<2.51&&ut(t.get("altar"),yt,.38)}let gt=ge();if(V.distanceSqToSegment(ge(10.8,2.13,-9.48),ge(12.06,2.07,-8.19),gt)<.25*.25&&ut(t.get("recumbent"),gt.distanceTo(Y),.18),!tt){let Kt=2*Math.tan(_e.fov*Math.PI/360)/(O.height*_e.zoom);for(let[jt,[St,yt,zt]]of e){let Jt=V.distanceSqToSegment(St,yt,gt),mt=gt.distanceTo(Y);Jt<(zt+Math.min(.1,mt*Kt*5))**2&&ut(jt,mt,zt*.42)}}if(!tt)return null;r.far=Z-J-.025;let Yt=!1;return Xe.traverseVisible(Kt=>{Yt||!Kt.isMesh||Kt.isInstancedMesh||Kt.userData.independent||Kt.material?.transparent||(Yt=y(Kt,vt))}),Yt?null:tt}l(M,"pick");function I(b,P){let O=P.x-b.x,V=P.z-b.z,Y=O*O+V*V;if(!Cn(P.x,P.z))return!1;if(Y<1e-10)return!0;let X=Math.ceil(Math.sqrt(Y)/1.5),tt;for(let Z=0;Z<=X;Z++){let J=b.x+O*Z/X,ut=b.z+V*Z/X;if(!Cn(J,ut))return!1;let vt=po.get(Math.floor(J/8)*65536+Math.floor(ut/8));if(!(!vt||tt===vt)){tt=vt;for(let gt of vt){let Wt=b.x-gt.x,Yt=b.z-gt.z;if(gt.r!==void 0){let Kt=Ge(-(Wt*O+Yt*V)/Y,0,1);if((Wt+Kt*O)**2+(Yt+Kt*V)**2<(gt.r+.26)**2)return!1}else{let Kt=Wt*gt.co-Yt*gt.si,jt=Wt*gt.si+Yt*gt.co,St=O*gt.co-V*gt.si,yt=O*gt.si+V*gt.co,zt=gt.w+.26,Jt=gt.d+.26;if(Math.abs(2*Kt+St)>=2*zt+Math.abs(St)||Math.abs(2*jt+yt)>=2*Jt+Math.abs(yt))continue;if(Math.abs(Kt*yt-jt*St)<zt*Math.abs(yt)+Jt*Math.abs(St))return!1}}}}return!0}l(I,"clear");function w(b){if(!b?.eye)return null;let P={x:ae.p.x,z:ae.p.z},O={x:b.eye.x,z:b.eye.z};if(!Cn(P.x,P.z)||!Cn(O.x,O.z))return null;if(I(P,O))return[O];let V=.4,Y=new Map,X=[];function tt(ut){let vt=X.length;for(;vt&&X[vt-1>>1].rank>ut.rank;)X[vt]=X[vt-1>>1],vt=vt-1>>1;X[vt]=ut}l(tt,"push");function Z(){let ut=X[0],vt=X.pop();if(X.length){let gt=0;for(;gt*2+1<X.length;){let Wt=gt*2+1;if(Wt+1<X.length&&X[Wt+1].rank<X[Wt].rank&&Wt++,X[Wt].rank>=vt.rank)break;X[gt]=X[Wt],gt=Wt}X[gt]=vt}return ut}l(Z,"pop");let J={...P,i:0,j:0,key:0,cost:0,rank:0};for(tt(J),Y.set(0,J);X.length&&Y.size<27e3;){let ut=Z();if(Y.get(ut.key)===ut){if(Math.hypot(O.x-ut.x,O.z-ut.z)<.85&&I(ut,O)){let vt=[O];for(let Wt=ut;Wt;Wt=Wt.parent)vt.push(Wt);let gt=[];for(let Wt=vt.length-1;Wt>0;){let Yt=0;for(;Yt<Wt-1&&!I(vt[Wt],vt[Yt]);)Yt++;gt.push({x:vt[Yt].x,z:vt[Yt].z}),Wt=Yt}return gt}for(let vt=-1;vt<=1;vt++)for(let gt=-1;gt<=1;gt++){if(!vt&&!gt)continue;let Wt=ut.i+vt,Yt=ut.j+gt,Kt=Wt*2048+Yt,jt=ut.cost+V*(vt&&gt?Math.SQRT2:1);if((Y.get(Kt)?.cost??1/0)<=jt+1e-6)continue;let St=P.x+Wt*V,yt=P.z+Yt*V;if(!I(ut,{x:St,z:yt}))continue;let zt={i:Wt,j:Yt,x:St,z:yt,key:Kt,cost:jt,parent:ut,rank:jt+1.08*Math.hypot(St-O.x,yt-O.z)};Y.set(Kt,zt),tt(zt)}}}return null}return l(w,"pathTo"),{items:i,pick:M,pathTo:w}}l(V2,"makePilgrimRoutes");function G2(i){let t=document.createElement("canvas");t.className="sv-votive",t.setAttribute("aria-hidden","true"),t.hidden=!0,i.append(t);let e=matchMedia("(prefers-reduced-motion: reduce)"),n,s,r,o=!1;function a(d,m){for(let[v,x]of m)d.addColorStop(v,x);return d}l(a,"gradient");function h(d,m,v){d.fillStyle=m,d.fill(new Path2D(v))}l(h,"fill");function c(d,m,v,x,g,C){d.save(),d.translate(m,v),d.scale(x,g),d.fillStyle=a(d.createRadialGradient(0,0,0,0,0,1),C),d.fillRect(-1,-1,2,2),d.restore()}l(c,"light");function u(){let d=devicePixelRatio>1?480:300;s=document.createElement("canvas"),t.width=t.height=s.width=s.height=d,n=t.getContext("2d");let m=s.getContext("2d");n.scale(d/200,d/200),m.scale(d/200,d/200);let v=new Path2D("M67 135 Q68 129 83 128 Q102 124 123 129 Q134 131 134 136 L135 202 H66 Z");m.save(),m.clip(v),m.fillStyle=a(m.createLinearGradient(66,0,135,0),[[0,"#864b25"],[.06,"#b17b47"],[.24,"#e1ae71"],[.46,"#ffe0a2"],[.69,"#ebba79"],[.94,"#ab6e35"],[1,"#774019"]]),m.fillRect(65,124,71,78),c(m,100,128,52,63,[[0,"#ffffee"],[.34,"#ffda77"],[.7,"#ff8b2190"],[1,"#ff7d1800"]]),m.fillStyle=a(m.createLinearGradient(0,150,0,204),[[0,"#41200a00"],[1,"#33150654"]]),m.fillRect(65,150,71,55),h(m,"#fef3c344","M75 138 Q80 140 79 148 C77 158 82 169 78 169 Q75 169 76 161 Z"),h(m,"#fff7c736","M119 140 Q124 135 125 140 Q124 146 124 151 C124 155 121 155 121 150 Z"),m.restore(),h(m,"#ffde83","M67 135 Q67 130 81 128 C92 127 96 124 109 127 Q135 127 134 136 Q130 141 120 141 C99 147 93 141 82 142 Q70 140 67 135Z"),c(m,99,135,31,8,[[0,"#fff5d0"],[.52,"#ffcf59"],[.76,"#d18c2d"],[1,"#ffdf7800"]]),h(m,"#fff6b8","M67 135 Q77 142 95 141 Q123 144 134 135 C128 144 76 148 67 135Z"),h(m,"#3e210f","M98.4 135 Q99 127 96.4 122 L100 121 Q103 130 101 135 Z")}l(u,"prepare");function f(){let d=e.matches?0:performance.now()/1e3,m=.59*Math.sin(7.1*d)+.25*Math.sin(16.3*d)+.16*Math.sin(23*d),v=2.3*Math.sin(4.4*d)+1.7*Math.sin(8.3*d)+m,x=77+3*m+1.6*Math.cos(11.2*d);n.clearRect(0,0,200,200),n.drawImage(s,0,0,200,200),n.globalAlpha=.85+.13*m,c(n,100,109,88,97,[[0,"#fff69ee0"],[.18,"#ffd56187"],[.44,"#ffac3636"],[.73,"#ff9b2212"],[1,"#ff942400"]]),c(n,100,117,29,48,[[0,"#ffeda5ac"],[.44,"#ffbe4890"],[1,"#ff8c1d00"]]),n.globalAlpha=1;let g=a(n.createLinearGradient(0,x,0,130),[[0,"#f78a23b0"],[.25,"#ffbc35"],[.69,"#fff098"],[.85,"#ffdb74"],[1,"#847aff66"]]),C=101+v;h(n,g,`M99 129 C80 121 ${99+v} 99 ${C} ${x} C${104+v} 98 122 121 99 129Z`),h(n,"#fffde3",`M99 125 C86 119 ${99+v} 99 ${C} ${x+7} C${103+v} 100 114 118 99 125Z`),c(n,100,127,8,10,[[0,"#29213ec4"],[.66,"#6257b573"],[1,"#5356ce00"]]),h(n,"#462116","M98.7 132 Q99.3 125 96 121 L98.6 120 Q102 125 101 132 Z"),c(n,97.6,120.5,2.6,3.1,[[0,"#ffe597"],[.48,"#ff822d"],[1,"#af1a0000"]])}l(f,"paint");function p(){clearInterval(r),!(!o||document.hidden)&&(f(),e.matches||(r=setInterval(f,50)))}return l(p,"sync"),{start(){o||(s||u(),o=!0,t.hidden=!1,document.addEventListener("visibilitychange",p),e.addEventListener("change",p),p())},stop(){o=!1,t.hidden=!0,clearInterval(r),document.removeEventListener("visibilitychange",p),e.removeEventListener("change",p)}}}l(G2,"makeVotive");var Pe;function H2(i){let t=ne("sanctuaryActions"),e=ne("statueNav"),n=ne("approachBar"),s=ne("endPrayer"),r=ne("visitVeil"),o=G2(s),a,h,c,u=null,f=null,p=null,d=null,m=1,v=0,x=!0,g=0;function C(){return a||(a=V2(),c=a.items.find(yt=>yt.id==="angel"),h=[c,...a.items.filter(yt=>yt!==c&&yt.id!=="altar")]),a}l(C,"catalogue");let _=l(()=>{Ps=performance.now()},"wake"),T=l(()=>({p:ae.p.clone(),yaw:ae.yaw,pitch:ae.pitch,zoom:_e.zoom,flying:ae.flying}),"remember");function D(yt){ae.p.copy(yt.p),ae.yaw=yt.yaw,ae.pitch=yt.pitch,ae.flying=yt.flying,ln(yt.zoom),Fi(),_()}l(D,"restore");function y(yt=295){if(!(Mr||!r.animate)){for(let zt of r.getAnimations())zt.cancel();r.animate([{opacity:.83},{opacity:0}],{duration:yt,easing:"ease-out"})}}l(y,"soften");function M(){let yt=!hn&&!d,zt=!ae.flying&&Math.hypot(ae.p.x,ae.p.z)<16.05,Jt=yt&&zt&&!f&&!u;t.hidden===Jt&&(t.hidden=!Jt),e.hidden===!!(yt&&f&&!u)&&(e.hidden=!(yt&&f&&!u)),n.hidden===!!(yt&&u)&&(n.hidden=!(yt&&u))}l(M,"sync");function I(){clearTimeout(g),g=0}l(I,"cancelTap");function w(){let yt=!!f;I(),u=f=p=null,yt&&ln(1),M(),_()}l(w,"reset");function b(){return I(),u?(w(),!0):!1}l(b,"interrupt");function P(){zn.clear(),ts=es=0,ne("pad").firstChild.style.transform="",ne("guide").classList.remove("show"),gi()}l(P,"stopInput");function O(yt){if(yt===c){let[,zt,Jt,mt,B,K,A,W]=up[6],H=_e.aspect<.86?.152:0,lt=Ae(Jt,K,H),nt=Ae(B,W,H);ae.p.set(lt,kn(lt,nt)+1.64,nt),Qi(ge(K,A,W)),m=1}else ae.p.copy(yt.eye),Qi(yt.aim),m=Ge(yt.zoom,1,3.6);ae.flying=!1,ln(m),Fi(),_()}l(O,"fixedView");function V(yt,zt=!1){if(u=null,f=yt.id==="altar"?null:yt,zt?(m=_e.zoom,ln(m),_()):(y(),O(yt)),f){let Jt=h.indexOf(f)+1,mt=ne("statuePosition");mt.textContent=Jt+" / "+h.length,mt.setAttribute("aria-label",(yt.title||"Statue")+", "+Jt+" of "+h.length)}else p=null;M()}l(V,"present");function Y(){C(),An(),P(),I(),p=T(),V(c),i.focus({preventScroll:!0})}l(Y,"browse");function X(yt){if(!f)return;let zt=h.indexOf(f);V(h[(zt+yt+h.length)%h.length])}l(X,"step");function tt(){if(!p)return;let yt=p;w(),y(),D(yt),M(),i.focus({preventScroll:!0})}l(tt,"back"),ne("prevStatue").onclick=()=>X(-1),ne("nextStatue").onclick=()=>X(1),ne("leaveStatues").onclick=tt,ne("stopApproach").onclick=()=>{b(),i.focus()};function Z(yt){if(!yt||ae.flying||d||f||u)return;let zt=C().pathTo(yt);if(!zt){Ni("Move closer for a clear path");return}if(An(),P(),p=T(),Mr){V(yt);return}let Jt=[{x:ae.p.x,z:ae.p.z,at:0}],mt=0;for(let K of zt){let A=Jt[Jt.length-1],W=Math.hypot(K.x-A.x,K.z-A.z);W<1e-5||(mt+=W,Jt.push({x:K.x,z:K.z,at:mt}))}let B=Math.max(1.06,mt/3.45+.62);u={points:Jt,length:mt,duration:B,item:yt,elapsed:0,index:1},_(),M()}l(Z,"begin");function J(yt){let zt=u,Jt=ae.p;zt.elapsed+=yt;let mt=Ge(zt.elapsed/zt.duration,0,1),B=Math.min(.31,.61/zt.duration),K=(mt<B?mt*mt/(2*B):mt>1-B?1-B-(1-mt)**2/(2*B):mt-B/2)/(1-B),A=Ge(K,0,1)*zt.length;if(zt.points.length>1){for(;zt.index<zt.points.length-1&&A>zt.points[zt.index].at;)zt.index++;let Nt=zt.points[zt.index-1],Dt=zt.points[zt.index],L=Ge((A-Nt.at)/(Dt.at-Nt.at),0,1),E=Ae(Nt.x,Dt.x,L),j=Ae(Nt.z,Dt.z,L);if(!Cn(E,j)){b(),Ni("Move closer for a clear path");return}Jt.set(E,Ae(Jt.y,kn(E,j)+1.64,1-Math.exp(-yt*18)),j)}let W=zt.item,H=Ue(0,.73,zt.elapsed),lt=Ue(0,Math.min(1.32,zt.duration),zt.duration-zt.elapsed),nt=Jt.x-W.aim.x,et=Jt.z-W.aim.z,rt=Math.atan2(nt,et)-p.yaw;ae.yaw=p.yaw+Math.atan2(Math.sin(rt),Math.cos(rt))*H,ae.pitch=Ae(p.pitch,Math.atan2(W.aim.y-Jt.y,Math.hypot(nt,et)),H);let pt=Ae(Ae(1,p.zoom,1-H),W.zoom,1-lt);Math.abs(pt-_e.zoom)>.001&&ln(pt),mt===1&&(ae.p.copy(W.eye),Qi(W.aim),ln(W.zoom),V(W,!0))}l(J,"follow");function ut(yt,zt){ae.flying||d||f||u||hn||zn.size||(I(),g=setTimeout(()=>{if(g=0,document.hidden||ne("send").open||!ne("manual").hidden||d||f||u||hn||ae.flying||zn.size||ts||es)return;let Jt=C().pick(yt,zt);Jt&&Z(Jt)},390))}l(ut,"single");function vt(){let yt=_e.fov*Math.PI/360,zt=Math.tan(yt)/Math.max(.443,.258/_e.aspect);return Ge(zt,1,3.6)}l(vt,"prayerLens");function gt(){d||(An(),I(),P(),d=T(),v=Mr?2:0,ne("hud").inert=!0,i.inert=!0,document.body.classList.add("praying"),y(650),ae.flying=!1,ae.p.set(0,kn(0,-4.25)+1.64,-4.25),Qi(ge(0,3.67,-13.05)),ln(vt()*(Mr?1:.92)),s.hidden=!1,s.classList.toggle("show-tip",x),x=!1,o.start(),M(),s.focus({preventScroll:!0}),_())}l(gt,"pray");function Wt(){if(!d)return;let yt=d;d=null,o.stop(),s.hidden=!0,s.classList.remove("show-tip"),document.body.classList.remove("praying"),ne("hud").inert=!1,i.inert=!1,y(360),D(yt),M(),i.focus({preventScroll:!0})}l(Wt,"leavePrayer"),ne("pray").onclick=gt,s.onclick=Wt;function Yt(yt){return d?(v<1.4&&(v+=yt,ln(vt()*(.92+.08*Ue(0,1.4,v)))),!0):u?(J(yt),!0):!1}l(Yt,"advance");function Kt(yt){let zt=yt.code;return d?((zt==="Escape"||zt==="KeyP")&&(yt.preventDefault(),Wt()),zt==="KeyM"&&!yt.repeat&&ne("audio").click(),!0):zt==="Escape"&&ne("manual").hidden&&(f||u)?(u?b():tt(),!0):zt==="Digit7"&&ne("manual").hidden&&!t.hidden&&!yt.repeat?(Y(),!0):zt==="KeyP"&&ne("manual").hidden&&!t.hidden&&!yt.repeat?(gt(),!0):f&&(zt==="ArrowLeft"||zt==="ArrowRight")&&!yt.shiftKey?(yt.preventDefault(),yt.repeat||X(zt==="ArrowLeft"?-1:1),!0):!1}l(Kt,"key");function jt(){f?O(f):ln(1)}l(jt,"resetDetail");function St(){d?ln(vt()):f&&O(f),_()}return l(St,"resizeVisit"),addEventListener("blur",I),{sync:M,reset:w,interrupt:b,advance:Yt,cancelTap:I,single:ut,step:X,key:Kt,resizeVisit:St,catalogue:C,canSwipe:l(()=>!!f&&_e.zoom<=m+.04,"canSwipe"),get baseZoom(){return f?m:1},resetDetail:jt,get active(){return!!u||!!d&&v<1.4},get target(){return u?.item.id||f?.id||null},get isPraying(){return!!d}}}l(H2,"makeVisitTools");var vp=(()=>{let i=1.55,t=0,e=0,n=0,s=0,r=0,o=0,a=!1,h=(navigator.deviceMemory||8)<=4;function c(f,p){return Math.min(devicePixelRatio,a?2.5:i,Math.sqrt((a?h?13e5:185e4:h?76e4:96e4)/Math.max(f*p,1)))}l(c,"ratio");function u(f){let p=hn||Pe.active||zn.size||ts||es,d=Math.abs(_e.rotation.y-ae.yaw)+Math.abs(_e.rotation.x-ae.pitch)>2e-4,m=!!(p||d);m&&(o=f+260);let v=f-r;if(r=f,m&&go>5&&v>0&&v<200){if(t+=v,e++,t>=1050&&e>=10){let g=t/e;n=g>42?n+1:0,s=g<24?s+1:0,n>=2?(i=Math.max(1.15,i-.2),n=s=0):s>=3&&(i=Math.min(1.75,i+.2),n=s=0),e=t=0}}else m||(e=t=n=s=0);a=!m&&f>=o||Pe.isPraying&&!Pe.active;let x=c(innerWidth,innerHeight);Math.abs(Ye.getPixelRatio()-x)>.001&&Ye.setPixelRatio(x)}return l(u,"update"),{ratio:c,update:u}})();function W2(){for(let y of["pointerdown","pointermove","keydown","resize","focus","visibilitychange"])addEventListener(y,()=>{Ps=performance.now()},{passive:!0});let i=null;if(window!==window.parent)try{let y=window.parent.cathedralVisit;y&&y.frame.contentWindow===window&&(i=y)}catch{}i?.early?.remove();let t=i?.sound||new Audio;t.loop=!0,i||(t.volume=.7);let e=i?.mute||!1;if(!i)try{e=localStorage.getItem("valley.muted")==="1"}catch{}let n=!e&&!t.paused,s=0,r=ne("audio");function o(){ne("soundOn").style.display=n?"":"none",ne("soundOff").style.display=n?"none":"",ne("audio").setAttribute("aria-pressed",String(n));let y=n?"Mute music":"Enable music";ne("audio").setAttribute("aria-label",y),ne("audio").title=y+" (M)"}l(o,"syncAudio");function a(){++s,t.pause(),n=!1,o()}l(a,"pauseBed");async function h(y=!1){if(document.hidden||e)return;let M=++s;t.src||(t.src=M2);try{if(await t.play(),M!==s||e||document.hidden)return;n=!0,o()}catch{if(M!==s)return;n=!1,o(),y&&Ni("Sound could not start in this browser.")}}l(h,"listen"),r.onclick=()=>{e=n||!t.paused,i&&(i.mute=e);try{localStorage.setItem("valley.muted",e?"1":"0")}catch{}e?a():h(!0)};let c=l(y=>{!e&&!n&&t.paused&&y.code!=="KeyM"&&!r.contains(y.target)&&!y.target.closest("a")&&h()},"wake");for(let y of["pointerdown","touchend","keydown"])addEventListener(y,c,{passive:!0});o(),!e&&!n&&h(),document.addEventListener("visibilitychange",()=>{document.hidden?a():h()}),addEventListener("pagehide",a),addEventListener("pageshow",y=>{y.persisted&&h()});let u=ne("world");Pe=H2(u),ne("mode").onclick=sp,ne("tour").onclick=tf,ne("help").onclick=()=>{let y=ne("manual").hidden;gi(),ne("manual").hidden=!y,ne("help").setAttribute("aria-expanded",String(y))},ne("manual").querySelector("button").onclick=()=>{gi(),ne("help").focus()},ne("full").onclick=()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>Ni("Full screen is unavailable in this window."))},document.fullscreenEnabled||(ne("full").hidden=!0);let f=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyQ","KeyE","KeyI","KeyJ","KeyK","KeyL"];addEventListener("keydown",y=>{if(y.ctrlKey||y.altKey||y.metaKey)return;let M=y.code;if(Pe.cancelTap(),!(!ne("send").open&&Pe.key(y))&&!(ne("send").open||M==="Space"&&y.target.closest("button,a,input"))){if(f.includes(M)){y.preventDefault(),An(),Pe.reset(),gi(),zn.add(M);return}if(M.startsWith("Shift")){zn.add(M);return}M==="Space"&&y.preventDefault(),!y.repeat&&((M==="Equal"||M==="NumpadAdd")&&ln(_e.zoom*1.35),(M==="Minus"||M==="NumpadSubtract")&&ln(_e.zoom/1.35),/^Digit[1-9]$/.test(M)&&br(Number(M.at(-1))-1),M==="KeyR"&&br(0),M==="KeyM"&&ne("audio").click(),M==="Space"&&tf(),M==="KeyF"&&sp(),M==="KeyH"&&(gi(),ne("hud").classList.toggle("quiet")),M==="Slash"&&ne("help").click(),M==="Escape"&&(ne("manual").hidden||ne("help").focus(),An(),gi(),ne("hud").classList.remove("quiet")))}}),addEventListener("keyup",y=>zn.delete(y.code));let p=null,d=0,m=null,v=null,x=new Map,g=l(()=>{let[y,M]=x.values();return Math.max(8,Math.hypot(M[0]-y[0],M[1]-y[1]))},"gap"),C=l((y,M)=>{if(_e.zoom>Pe.baseZoom+.04){Pe.resetDetail();return}_e.updateMatrixWorld();let I=u.getBoundingClientRect();Qi(ge((y-I.left)*2/I.width-1,1-(M-I.top)*2/I.height,.2).unproject(_e)),ln(Pe.baseZoom*2.35)},"inspectAt");ne("resetZoom").onclick=()=>{Pe.interrupt(),Pe.resetDetail(),u.focus()};let _=null;for(let y of document.querySelectorAll(".visit-bar button,#tour,#mode,#resetZoom")){let M=null;y.addEventListener("touchstart",I=>{M=I.touches.length===1?I.touches[0]:null},{passive:!0}),y.addEventListener("touchcancel",()=>{M=null},{passive:!0}),y.addEventListener("touchend",I=>{let w=M,b=I.changedTouches[0];M=null,!(!w||!b||I.touches.length||!I.cancelable)&&(I.preventDefault(),!(Math.hypot(w.clientX-b.clientX,w.clientY-b.clientY)>12||!y.contains(document.elementFromPoint(b.clientX,b.clientY)))&&y.click())},{passive:!1})}addEventListener("pointerdown",y=>{y.target!==u&&(Pe.cancelTap(),v=null)},!0),u.onpointerdown=y=>{gi(),u.focus({preventScroll:!0}),u.setPointerCapture(y.pointerId);let M=Pe.interrupt();x.set(y.pointerId,[y.clientX,y.clientY]),x.size===1?(p=[y.clientX,y.clientY,y.pointerId],_=null,m=M?null:[y.clientX,y.clientY,y.timeStamp],M&&(v=null)):(An(),m=v=p=_=null,d=g())},u.onpointermove=y=>{if(!x.has(y.pointerId))return;if(x.set(y.pointerId,[y.clientX,y.clientY]),x.size>=2){let b=g();ln(_e.zoom*b/d),d=b;return}if(!p||p[2]!==y.pointerId||_)return;let M=y.clientX-p[0],I=y.clientY-p[1];if(m){if(Math.hypot(M,I)<8)return;if(m=v=null,Pe.canSwipe()&&Math.abs(M)>Math.abs(I)*1.25){_=p;return}}An();let w=(y.pointerType==="touch"?.004:.0033)/_e.zoom;ae.yaw-=M*w,ae.pitch=Ge(ae.pitch-I*w,-1.545,1.54),p=[y.clientX,y.clientY,y.pointerId]},u.onpointerup=y=>{if(_&&_[2]===y.pointerId){let M=y.clientX-_[0];Math.abs(M)>40&&Pe.step(M<0?1:-1)}else m&&y.timeStamp-m[2]<290&&(v&&m[2]-v[2]<390&&Math.hypot(m[0]-v[0],m[1]-v[1])<32?(An(),C(m[0],m[1]),v=null):(v=m,Pe.single(m[0],m[1])));m=_=null},u.onlostpointercapture=y=>{if(x.delete(y.pointerId),m=p=_=null,x.size===1){let[M,I]=x.entries().next().value;p=[...I,M]}},u.oncontextmenu=y=>y.preventDefault();let T=ne("pad"),D=l(y=>{let M=T.getBoundingClientRect(),I=y.clientX-M.x-M.width/2,w=y.clientY-M.y-M.height/2,b=Math.max(31,Math.hypot(I,w));ts=I/b,es=w/b,T.firstChild.style.transform="translate("+ts*30+"px,"+es*30+"px)"},"steer");T.onpointerdown=y=>{An(),Pe.reset(),T.setPointerCapture(y.pointerId),D(y)},T.onpointermove=y=>{T.hasPointerCapture(y.pointerId)&&D(y)},T.onlostpointercapture=()=>{ts=es=0,T.firstChild.style.transform=""};for(let y of ne("lift").children)y.onpointerdown=M=>{An(),Pe.reset(),y.setPointerCapture(M.pointerId),zn.add(y.dataset.key)},y.onlostpointercapture=()=>zn.delete(y.dataset.key);addEventListener("blur",()=>{x.clear(),m=v=p=null,zn.clear(),T.onlostpointercapture(),Ui=0}),addEventListener("resize",()=>{_p(),Pe.resizeVisit()})}l(W2,"setupControls");async function X2(){_p();let i=S2();await i.marble,R2(),P2(En);let t=N2(En);L2(En),D2(En),U2(En),I2(),Hc&&T2(t),await i.done,Ye.shadowMap.needsUpdate=!0,Qu=F2(),window.valleyPrep?.step(2),W2();let e=v2.indexOf($u.get("view"));br(Math.max(0,e)),$u.get("tour")==="1"&&tf(),$u.has("qa")&&["127.0.0.1","localhost"].includes(location.hostname)&&(window.inspectValley={visitTools:Pe,hasPausedTour:xo,player:ae,scene:Xe,camera:_e,renderer:Ye,ground:kn,canWalk:Cn,occupied:_o,move:mp,display:gp,keys:zn,jumpTo:br,route:Jn,updateTour:Wc,get frames(){return go},get tourTime(){return mi},get touring(){return hn}}),requestAnimationFrame(yp)}l(X2,"boot");X2().catch(i=>{problem(i),console.error(i)});
