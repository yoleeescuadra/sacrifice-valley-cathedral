/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Nh=0,gl=1,Fh=2;var xl=1,ya=2,yi=3,Ni=0,ln=1,ke=2,ki=0,ms=1,_l=2,yl=3,vl=4,Bh=5,es=100,Oh=101,zh=102,kh=103,Vh=104,Gh=200,Hh=201,Wh=202,Xh=203,Yo=204,Zo=205,qh=206,Yh=207,Zh=208,Jh=209,$h=210,Kh=211,jh=212,Qh=213,tu=214,va=0,Ma=1,ba=2,gs=3,Sa=4,Ta=5,wa=6,Ea=7,Aa=0,eu=1,nu=2,Vi=0,iu=1,su=2,ru=3,ou=4,au=5,cu=6,Ca=7;var Ml=300,Es=301,As=302,Ra=303,Ia=304,co=306,zn=1e3,ts=1001,Jo=1002,Cn=1003,lu=1004;var lo=1005;var kn=1006,Pa=1007;var vi=1008;var di=1009,bl=1010,Sl=1011,mr=1012,La=1013,Mi=1014,bi=1015,rs=1016,Da=1017,Ua=1018,gr=1020,Tl=35902,wl=35899,El=1021,Al=1022,ti=1023,js=1026,xr=1027,Cl=1028,Na=1029,Rl=1030,Fa=1031;var Ba=1033,ho=33776,uo=33777,fo=33778,po=33779,Oa=35840,za=35841,ka=35842,Va=35843,Ga=36196,Ha=37492,Wa=37496,Xa=37808,qa=37809,Ya=37810,Za=37811,Ja=37812,$a=37813,Ka=37814,ja=37815,Qa=37816,tc=37817,ec=37818,nc=37819,ic=37820,sc=37821,rc=36492,oc=36494,ac=36495,cc=36283,lc=36284,hc=36285,uc=36286;var Fr=2300,$o=2301,qo=2302,sl=2400,rl=2401,ol=2402;var hu=3200,uu=3201;var fc=0,fu=1,Gi="",Je="srgb",xs="srgb-linear",Br="linear",Ue="srgb";var ds=7680;var al=519,du=512,pu=513,mu=514,Il=515,gu=516,xu=517,_u=518,yu=519,cl=35044;var Pl="300 es",hi=2e3,Or=2001;var Fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ch=1234567,Lr=Math.PI/180,Qs=180/Math.PI;function Cs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function we(i,t,e){return Math.max(t,Math.min(e,i))}function Ll(i,t){return(i%t+t)%t}function Cf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Rf(i,t,e){return i!==t?(e-i)/(t-i):0}function Dr(i,t,e){return(1-e)*i+e*t}function If(i,t,e,n){return Dr(i,t,1-Math.exp(-e*n))}function Pf(i,t=1){return t-Math.abs(Ll(i,t*2)-t)}function Lf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Df(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Uf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Nf(i,t){return i+Math.random()*(t-i)}function Ff(i){return i*(.5-Math.random())}function Bf(i){i!==void 0&&(ch=i);let t=ch+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Of(i){return i*Lr}function zf(i){return i*Qs}function kf(i){return(i&i-1)===0&&i!==0}function Vf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Gf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Hf(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $s(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function En(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var dc={DEG2RAD:Lr,RAD2DEG:Qs,generateUUID:Cs,clamp:we,euclideanModulo:Ll,mapLinear:Cf,inverseLerp:Rf,lerp:Dr,damp:If,pingpong:Pf,smoothstep:Lf,smootherstep:Df,randInt:Uf,randFloat:Nf,randFloatSpread:Ff,seededRandom:Bf,degToRad:Of,radToDeg:zf,isPowerOfTwo:kf,ceilPowerOfTwo:Vf,floorPowerOfTwo:Gf,setQuaternionFromProperEuler:Hf,normalize:En,denormalize:$s},Jt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],p=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=p,t[e+3]=y;return}if(f!==y||l!==u||c!==d||h!==p){let g=1-a,m=l*u+c*d+h*p+f*y,C=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){let R=Math.sqrt(x),_=Math.atan2(R,m*C);g=Math.sin(g*_)/R,a=Math.sin(a*_)/R}let b=a*C;if(l=l*g+u*b,c=c*g+d*b,h=h*g+p*b,f=f*g+y*b,g===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=R,c*=R,h*=R,f*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-a*d,t[e+2]=c*p+h*d+a*u-l*f,t[e+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},rt=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Lc.copy(this).projectOnVector(t),this.sub(Lc)}reflect(t){return this.sub(Lc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lc=new rt,lh=new Bi,Me=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],y=s[0],g=s[3],m=s[6],C=s[1],x=s[4],b=s[7],R=s[2],_=s[5],v=s[8];return r[0]=o*y+a*C+l*R,r[3]=o*g+a*x+l*_,r[6]=o*m+a*b+l*v,r[1]=c*y+h*C+f*R,r[4]=c*g+h*x+f*_,r[7]=c*m+h*b+f*v,r[2]=u*y+d*C+p*R,r[5]=u*g+d*x+p*_,r[8]=u*m+d*b+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=f*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=d*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Dc.makeScale(t,e)),this}rotate(t){return this.premultiply(Dc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Dc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Dc=new Me;function Dl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vu(){let i=zr("canvas");return i.style.display="block",i}var hh={};function tr(i){i in hh||(hh[i]=!0,console.warn(i))}function Mu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var uh=new Me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fh=new Me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wf(){let i={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ue&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ue&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gi?Br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return tr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return tr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xs]:{primaries:t,whitePoint:n,transfer:Br,toXYZ:uh,fromXYZ:fh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:Ue,toXYZ:uh,fromXYZ:fh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),i}var Re=Wf();function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Os,Ko=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Os===void 0&&(Os=zr("canvas")),Os.width=t.width,Os.height=t.height;let s=Os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ui(e[n]/255)*255):e[n]=Ui(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xf=0,er=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Cs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Uc(s[o].image)):r.push(Uc(s[o]))}else r=Uc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Uc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qf=0,Nc=new rt,mn=class i extends Fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ts,s=ts,r=kn,o=vi,a=ti,l=di,c=i.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Cs(),this.name="",this.source=new er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Nc).x}get height(){return this.source.getSize(Nc).y}get depth(){return this.source.getSize(Nc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ml)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zn:t.x=t.x-Math.floor(t.x);break;case ts:t.x=t.x<0?0:1;break;case Jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zn:t.y=t.y-Math.floor(t.y);break;case ts:t.y=t.y<0?0:1;break;case Jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Ml;mn.DEFAULT_ANISOTROPY=1;var De=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,b=(d+1)/2,R=(m+1)/2,_=(h+u)/4,v=(f+y)/4,I=(p+g)/4;return x>b&&x>R?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=_/n,r=v/n):b>R?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=_/s,r=I/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=v/r,s=I/r),this.set(n,s,r,e),this}let C=Math.sqrt((g-p)*(g-p)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(C)<.001&&(C=1),this.x=(g-p)/C,this.y=(f-y)/C,this.z=(u-h)/C,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(we(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jo=class extends Fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new mn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new er(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends jo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},kr=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qo=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class{constructor(t=new rt(1/0,1/0,1/0),e=new rt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(t.matrixWorld),this.expandByPoint(ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(t.matrixWorld),this.union(wo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ai),ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Er),Eo.subVectors(this.max,Er),zs.subVectors(t.a,Er),ks.subVectors(t.b,Er),Vs.subVectors(t.c,Er),Yi.subVectors(ks,zs),Zi.subVectors(Vs,ks),ls.subVectors(zs,Vs);let e=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-ls.z,ls.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,ls.z,0,-ls.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-ls.y,ls.x,0];return!Fc(e,zs,ks,Vs,Eo)||(e=[1,0,0,0,1,0,0,0,1],!Fc(e,zs,ks,Vs,Eo))?!1:(Ao.crossVectors(Yi,Zi),e=[Ao.x,Ao.y,Ao.z],Fc(e,zs,ks,Vs,Eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ri=[new rt,new rt,new rt,new rt,new rt,new rt,new rt,new rt],ai=new rt,wo=new Rn,zs=new rt,ks=new rt,Vs=new rt,Yi=new rt,Zi=new rt,ls=new rt,Er=new rt,Eo=new rt,Ao=new rt,hs=new rt;function Fc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){hs.fromArray(i,r);let a=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),l=t.dot(hs),c=e.dot(hs),h=n.dot(hs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Yf=new Rn,Ar=new rt,Bc=new rt,nr=class{constructor(t=new rt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Yf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ar.subVectors(t,this.center);let e=Ar.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ar,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ar.copy(t.center).add(Bc)),this.expandByPoint(Ar.copy(t.center).sub(Bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ii=new rt,Oc=new rt,Co=new rt,Ji=new rt,zc=new rt,Ro=new rt,kc=new rt,_s=class{constructor(t=new rt,e=new rt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Oc.copy(t).add(e).multiplyScalar(.5),Co.copy(e).sub(t).normalize(),Ji.copy(this.origin).sub(Oc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Co),a=Ji.dot(this.direction),l=-Ji.dot(Co),c=Ji.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let y=1/h;f*=y,u*=y,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Oc).addScaledVector(Co,u),d}intersectSphere(t,e){Ii.subVectors(t.center,this.origin);let n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,n,s,r){zc.subVectors(e,t),Ro.subVectors(n,t),kc.crossVectors(zc,Ro);let o=this.direction.dot(kc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ji.subVectors(this.origin,t);let l=a*this.direction.dot(Ro.crossVectors(Ji,Ro));if(l<0)return null;let c=a*this.direction.dot(zc.cross(Ji));if(c<0||l+c>o)return null;let h=-a*Ji.dot(kc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class i{constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,p,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,y,g)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,y,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Gs.setFromMatrixColumn(t,0).length(),r=1/Gs.setFromMatrixColumn(t,1).length(),o=1/Gs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,y=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-y*c,e[9]=-a*l,e[2]=y-u*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,y=c*f;e[0]=u+y*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=y+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,y=c*f;e[0]=u-y*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=y-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,y=a*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+y,e[1]=l*f,e[5]=y*c+u,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,p=a*l,y=a*c;e[0]=l*h,e[4]=y-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-y*f}else if(t.order==="XZY"){let u=o*l,d=o*c,p=a*l,y=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+y,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zf,t,Jf)}lookAt(t,e,n){let s=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),$i.crossVectors(n,Bn),$i.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),$i.crossVectors(n,Bn)),$i.normalize(),Io.crossVectors(Bn,$i),s[0]=$i.x,s[4]=Io.x,s[8]=Bn.x,s[1]=$i.y,s[5]=Io.y,s[9]=Bn.y,s[2]=$i.z,s[6]=Io.z,s[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],y=n[6],g=n[10],m=n[14],C=n[3],x=n[7],b=n[11],R=n[15],_=s[0],v=s[4],I=s[8],T=s[12],M=s[1],L=s[5],F=s[9],k=s[13],X=s[2],H=s[6],K=s[10],Z=s[14],q=s[3],at=s[7],_t=s[11],dt=s[15];return r[0]=o*_+a*M+l*X+c*q,r[4]=o*v+a*L+l*H+c*at,r[8]=o*I+a*F+l*K+c*_t,r[12]=o*T+a*k+l*Z+c*dt,r[1]=h*_+f*M+u*X+d*q,r[5]=h*v+f*L+u*H+d*at,r[9]=h*I+f*F+u*K+d*_t,r[13]=h*T+f*k+u*Z+d*dt,r[2]=p*_+y*M+g*X+m*q,r[6]=p*v+y*L+g*H+m*at,r[10]=p*I+y*F+g*K+m*_t,r[14]=p*T+y*k+g*Z+m*dt,r[3]=C*_+x*M+b*X+R*q,r[7]=C*v+x*L+b*H+R*at,r[11]=C*I+x*F+b*K+R*_t,r[15]=C*T+x*k+b*Z+R*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],y=t[7],g=t[11],m=t[15];return p*(+r*l*f-s*c*f-r*a*u+n*c*u+s*a*d-n*l*d)+y*(+e*l*d-e*c*u+r*o*u-s*o*d+s*c*h-r*l*h)+g*(+e*c*f-e*a*d-r*o*f+n*o*d+r*a*h-n*c*h)+m*(-s*a*h-e*l*f+e*a*u+s*o*f-n*o*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],y=t[13],g=t[14],m=t[15],C=f*g*c-y*u*c+y*l*d-a*g*d-f*l*m+a*u*m,x=p*u*c-h*g*c-p*l*d+o*g*d+h*l*m-o*u*m,b=h*y*c-p*f*c+p*a*d-o*y*d-h*a*m+o*f*m,R=p*f*l-h*y*l-p*a*u+o*y*u+h*a*g-o*f*g,_=e*C+n*x+s*b+r*R;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/_;return t[0]=C*v,t[1]=(y*u*r-f*g*r-y*s*d+n*g*d+f*s*m-n*u*m)*v,t[2]=(a*g*r-y*l*r+y*s*c-n*g*c-a*s*m+n*l*m)*v,t[3]=(f*l*r-a*u*r-f*s*c+n*u*c+a*s*d-n*l*d)*v,t[4]=x*v,t[5]=(h*g*r-p*u*r+p*s*d-e*g*d-h*s*m+e*u*m)*v,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*v,t[7]=(o*u*r-h*l*r+h*s*c-e*u*c-o*s*d+e*l*d)*v,t[8]=b*v,t[9]=(p*f*r-h*y*r-p*n*d+e*y*d+h*n*m-e*f*m)*v,t[10]=(o*y*r-p*a*r+p*n*c-e*y*c-o*n*m+e*a*m)*v,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*d-e*a*d)*v,t[12]=R*v,t[13]=(h*y*s-p*f*s+p*n*u-e*y*u-h*n*g+e*f*g)*v,t[14]=(p*a*s-o*y*s-p*n*l+e*y*l+o*n*g-e*a*g)*v,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*u+e*a*u)*v,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,p=r*f,y=o*h,g=o*f,m=a*f,C=l*c,x=l*h,b=l*f,R=n.x,_=n.y,v=n.z;return s[0]=(1-(y+m))*R,s[1]=(d+b)*R,s[2]=(p-x)*R,s[3]=0,s[4]=(d-b)*_,s[5]=(1-(u+m))*_,s[6]=(g+C)*_,s[7]=0,s[8]=(p+x)*v,s[9]=(g-C)*v,s[10]=(1-(u+y))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Gs.set(s[0],s[1],s[2]).length(),o=Gs.set(s[4],s[5],s[6]).length(),a=Gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ci.copy(this);let c=1/r,h=1/o,f=1/a;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=f,ci.elements[9]*=f,ci.elements[10]*=f,e.setFromRotationMatrix(ci),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=hi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,y;if(l)p=r/(o-r),y=o*r/(o-r);else if(a===hi)p=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Or)p=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=hi,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),p,y;if(l)p=1/(o-r),y=o/(o-r);else if(a===hi)p=-2/(o-r),y=-(o+r)/(o-r);else if(a===Or)p=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Gs=new rt,ci=new Ie,Zf=new rt(0,0,0),Jf=new rt(1,1,1),$i=new rt,Io=new rt,Bn=new rt,dh=new Ie,ph=new Bi,vn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-we(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return dh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ph.setFromEuler(this),this.setFromQuaternion(ph,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var ir=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$f=0,mh=new rt,Hs=new Bi,Pi=new Ie,Po=new rt,Cr=new rt,Kf=new rt,jf=new Bi,gh=new rt(1,0,0),xh=new rt(0,1,0),_h=new rt(0,0,1),yh={type:"added"},Qf={type:"removed"},Ws={type:"childadded",child:null},Vc={type:"childremoved",child:null},Mn=class i extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new rt,e=new vn,n=new Bi,s=new rt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new Me}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.premultiply(Hs),this}rotateX(t){return this.rotateOnAxis(gh,t)}rotateY(t){return this.rotateOnAxis(xh,t)}rotateZ(t){return this.rotateOnAxis(_h,t)}translateOnAxis(t,e){return mh.copy(t).applyQuaternion(this.quaternion),this.position.add(mh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gh,t)}translateY(t){return this.translateOnAxis(xh,t)}translateZ(t){return this.translateOnAxis(_h,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Po.copy(t):Po.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Cr,Po,this.up):Pi.lookAt(Po,Cr,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(Pi),this.quaternion.premultiply(Hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yh),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qf),Vc.child=t,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yh),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,t,Kf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,jf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Mn.DEFAULT_UP=new rt(0,1,0);Mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var li=new rt,Li=new rt,Gc=new rt,Di=new rt,Xs=new rt,qs=new rt,vh=new rt,Hc=new rt,Wc=new rt,Xc=new rt,qc=new De,Yc=new De,Zc=new De,Qi=class i{constructor(t=new rt,e=new rt,n=new rt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),li.subVectors(t,e),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){li.subVectors(s,e),Li.subVectors(n,e),Gc.subVectors(t,e);let o=li.dot(li),a=li.dot(Li),l=li.dot(Gc),c=Li.dot(Li),h=Li.dot(Gc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(o,Di.y),l.addScaledVector(a,Di.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return qc.setScalar(0),Yc.setScalar(0),Zc.setScalar(0),qc.fromBufferAttribute(t,e),Yc.fromBufferAttribute(t,n),Zc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(qc,r.x),o.addScaledVector(Yc,r.y),o.addScaledVector(Zc,r.z),o}static isFrontFacing(t,e,n,s){return li.subVectors(n,e),Li.subVectors(t,e),li.cross(Li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),li.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Xs.subVectors(s,n),qs.subVectors(r,n),Hc.subVectors(t,n);let l=Xs.dot(Hc),c=qs.dot(Hc);if(l<=0&&c<=0)return e.copy(n);Wc.subVectors(t,s);let h=Xs.dot(Wc),f=qs.dot(Wc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Xs,o);Xc.subVectors(t,r);let d=Xs.dot(Xc),p=qs.dot(Xc);if(p>=0&&d<=p)return e.copy(r);let y=d*c-l*p;if(y<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(qs,a);let g=h*p-d*f;if(g<=0&&f-h>=0&&d-p>=0)return vh.subVectors(r,s),a=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(vh,a);let m=1/(g+y+u);return o=y*m,a=u*m,e.copy(n).addScaledVector(Xs,o).addScaledVector(qs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},Lo={h:0,s:0,l:0};function Jc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ue=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Re.workingColorSpace){return this.r=t,this.g=e,this.b=n,Re.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Re.workingColorSpace){if(t=Ll(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Jc(o,r,t+1/3),this.g=Jc(o,r,t),this.b=Jc(o,r,t-1/3)}return Re.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=bu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return Re.workingToColorSpace(yn.copy(this),t),Math.round(we(yn.r*255,0,255))*65536+Math.round(we(yn.g*255,0,255))*256+Math.round(we(yn.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Re.workingColorSpace){Re.workingToColorSpace(yn.copy(this),e);let n=yn.r,s=yn.g,r=yn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Re.workingColorSpace){return Re.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=Je){Re.workingToColorSpace(yn.copy(this),t);let e=yn.r,n=yn.g,s=yn.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+e,Ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ki),t.getHSL(Lo);let n=Dr(Ki.h,Lo.h,e),s=Dr(Ki.s,Lo.s,e),r=Dr(Ki.l,Lo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new ue;ue.NAMES=bu;var td=0,ui=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=ms,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yo,this.blendDst=Zo,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=al,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ms&&(n.blending=this.blending),this.side!==Ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yo&&(n.blendSrc=this.blendSrc),this.blendDst!==Zo&&(n.blendDst=this.blendDst),this.blendEquation!==es&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==al&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},$n=class extends ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Aa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Qe=new rt,Do=new Jt,ed=0,nn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ed++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cl,this.updateRanges=[],this.gpuType=bi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Do.fromBufferAttribute(this,e),Do.applyMatrix3(t),this.setXY(e,Do.x,Do.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=$s(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=En(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$s(e,this.array)),e}setX(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$s(e,this.array)),e}setY(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$s(e,this.array)),e}setZ(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$s(e,this.array)),e}setW(t,e){return this.normalized&&(e=En(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=En(e,this.array),n=En(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=En(e,this.array),n=En(n,this.array),s=En(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=En(e,this.array),n=En(n,this.array),s=En(s,this.array),r=En(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==cl&&(t.usage=this.usage),t}};var Vr=class extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Gr=class extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ce=class extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}},nd=0,Zn=new Ie,$c=new Mn,Ys=new rt,On=new Rn,Rr=new Rn,cn=new rt,Ce=class i extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dl(t)?Gr:Vr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,n){return Zn.makeTranslation(t,e,n),this.applyMatrix4(Zn),this}scale(t,e,n){return Zn.makeScale(t,e,n),this.applyMatrix4(Zn),this}lookAt(t){return $c.lookAt(t),$c.updateMatrix(),this.applyMatrix4($c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ce(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new rt(-1/0,-1/0,-1/0),new rt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new rt,1/0);return}if(t){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Rr.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(On.min,Rr.min),On.expandByPoint(cn),cn.addVectors(On.max,Rr.max),On.expandByPoint(cn)):(On.expandByPoint(Rr.min),On.expandByPoint(Rr.max))}On.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(cn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)cn.fromBufferAttribute(a,c),l&&(Ys.fromBufferAttribute(t,c),cn.add(Ys)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new rt,l[I]=new rt;let c=new rt,h=new rt,f=new rt,u=new Jt,d=new Jt,p=new Jt,y=new rt,g=new rt;function m(I,T,M){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,M),u.fromBufferAttribute(r,I),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,M),h.sub(c),f.sub(c),d.sub(u),p.sub(u);let L=1/(d.x*p.y-p.x*d.y);isFinite(L)&&(y.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(L),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(L),a[I].add(y),a[T].add(y),a[M].add(y),l[I].add(g),l[T].add(g),l[M].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let I=0,T=C.length;I<T;++I){let M=C[I],L=M.start,F=M.count;for(let k=L,X=L+F;k<X;k+=3)m(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let x=new rt,b=new rt,R=new rt,_=new rt;function v(I){R.fromBufferAttribute(s,I),_.copy(R);let T=a[I];x.copy(T),x.sub(R.multiplyScalar(R.dot(T))).normalize(),b.crossVectors(_,T);let L=b.dot(l[I])<0?-1:1;o.setXYZW(I,x.x,x.y,x.z,L)}for(let I=0,T=C.length;I<T;++I){let M=C[I],L=M.start,F=M.count;for(let k=L,X=L+F;k<X;k+=3)v(t.getX(k+0)),v(t.getX(k+1)),v(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new rt,r=new rt,o=new rt,a=new rt,l=new rt,c=new rt,h=new rt,f=new rt;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),y=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new nn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mh=new Ie,us=new _s,Uo=new nr,bh=new rt,No=new rt,Fo=new rt,Bo=new rt,Kc=new rt,Oo=new rt,Sh=new rt,zo=new rt,Ne=class extends Mn{constructor(t=new Ce,e=new $n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Oo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(Kc.fromBufferAttribute(f,t),o?Oo.addScaledVector(Kc,h):Oo.addScaledVector(Kc.sub(e),h))}e.add(Oo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(r),us.copy(t.ray).recast(t.near),!(Uo.containsPoint(us.origin)===!1&&(us.intersectSphere(Uo,bh)===null||us.origin.distanceToSquared(bh)>(t.far-t.near)**2))&&(Mh.copy(r).invert(),us.copy(t.ray).applyMatrix4(Mh),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,us)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,y=u.length;p<y;p++){let g=u[p],m=o[g.materialIndex],C=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let b=C,R=x;b<R;b+=3){let _=a.getX(b),v=a.getX(b+1),I=a.getX(b+2);s=ko(this,m,t,n,c,h,f,_,v,I),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let g=p,m=y;g<m;g+=3){let C=a.getX(g),x=a.getX(g+1),b=a.getX(g+2);s=ko(this,o,t,n,c,h,f,C,x,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,y=u.length;p<y;p++){let g=u[p],m=o[g.materialIndex],C=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let b=C,R=x;b<R;b+=3){let _=b,v=b+1,I=b+2;s=ko(this,m,t,n,c,h,f,_,v,I),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=p,m=y;g<m;g+=3){let C=g,x=g+1,b=g+2;s=ko(this,o,t,n,c,h,f,C,x,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function id(i,t,e,n,s,r,o,a){let l;if(t.side===ln?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ni,a),l===null)return null;zo.copy(a),zo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(zo);return c<e.near||c>e.far?null:{distance:c,point:zo.clone(),object:i}}function ko(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,No),i.getVertexPosition(l,Fo),i.getVertexPosition(c,Bo);let h=id(i,t,e,n,No,Fo,Bo,Sh);if(h){let f=new rt;Qi.getBarycoord(Sh,No,Fo,Bo,f),s&&(h.uv=Qi.getInterpolatedAttribute(s,a,l,c,f,new Jt)),r&&(h.uv1=Qi.getInterpolatedAttribute(r,a,l,c,f,new Jt)),o&&(h.normal=Qi.getInterpolatedAttribute(o,a,l,c,f,new rt),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new rt,materialIndex:0};Qi.getNormal(No,Fo,Bo,u.normal),h.face=u,h.barycoord=f}return h}var Kn=class i extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(f,2));function p(y,g,m,C,x,b,R,_,v,I,T){let M=b/v,L=R/I,F=b/2,k=R/2,X=_/2,H=v+1,K=I+1,Z=0,q=0,at=new rt;for(let _t=0;_t<K;_t++){let dt=_t*L-k;for(let Ht=0;Ht<H;Ht++){let Zt=Ht*M-F;at[y]=Zt*C,at[g]=dt*x,at[m]=X,c.push(at.x,at.y,at.z),at[y]=0,at[g]=0,at[m]=_>0?1:-1,h.push(at.x,at.y,at.z),f.push(Ht/v),f.push(1-_t/I),Z+=1}}for(let _t=0;_t<I;_t++)for(let dt=0;dt<v;dt++){let Ht=u+dt+H*_t,Zt=u+dt+H*(_t+1),Kt=u+(dt+1)+H*(_t+1),$t=u+(dt+1)+H*_t;l.push(Ht,Zt,$t),l.push(Zt,Kt,$t),q+=6}a.addGroup(d,q,T),d+=q,u+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function bn(i){let t={};for(let e=0;e<i.length;e++){let n=Rs(i[e]);for(let s in n)t[s]=n[s]}return t}function sd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ul(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Re.workingColorSpace}var Su={clone:Rs,merge:bn},rd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,od=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rd,this.fragmentShader=od,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=sd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Hr=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ji=new rt,Th=new Jt,wh=new Jt,pn=class extends Hr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qs*2*Math.atan(Math.tan(Lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,Th,wh),e.subVectors(wh,Th)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Zs=-90,Js=1,ta=class extends Mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(Zs,Js,t,e);s.layers=this.layers,this.add(s);let r=new pn(Zs,Js,t,e);r.layers=this.layers,this.add(r);let o=new pn(Zs,Js,t,e);o.layers=this.layers,this.add(o);let a=new pn(Zs,Js,t,e);a.layers=this.layers,this.add(a);let l=new pn(Zs,Js,t,e);l.layers=this.layers,this.add(l);let c=new pn(Zs,Js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Wr=class extends mn{constructor(t=[],e=Es,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ea=class extends Jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Wr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kn(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ln,blending:ki});r.uniforms.tEquirect.value=e;let o=new Ne(s,r),a=e.minFilter;return e.minFilter===vi&&(e.minFilter=kn),new ta(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},en=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ad={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new rt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new rt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new rt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new rt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ad)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Xr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ue(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var rr=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var qr=class extends mn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Cn,h=Cn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jc=new rt,cd=new rt,ld=new Me,xi=class{constructor(t=new rt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=jc.subVectors(n,e).cross(cd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(jc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ld.getNormalMatrix(t),s=this.coplanarPoint(jc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},fs=new nr,hd=new Jt(.5,.5),Vo=new rt,Oi=class{constructor(t=new xi,e=new xi,n=new xi,s=new xi,r=new xi,o=new xi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],y=r[9],g=r[10],m=r[11],C=r[12],x=r[13],b=r[14],R=r[15];if(s[0].setComponents(c-o,d-h,m-p,R-C).normalize(),s[1].setComponents(c+o,d+h,m+p,R+C).normalize(),s[2].setComponents(c+a,d+f,m+y,R+x).normalize(),s[3].setComponents(c-a,d-f,m-y,R-x).normalize(),n)s[4].setComponents(l,u,g,b).normalize(),s[5].setComponents(c-l,d-u,m-g,R-b).normalize();else if(s[4].setComponents(c-l,d-u,m-g,R-b).normalize(),e===hi)s[5].setComponents(c+l,d+u,m+g,R+b).normalize();else if(e===Or)s[5].setComponents(l,u,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(t){fs.center.set(0,0,0);let e=hd.distanceTo(t.center);return fs.radius=.7071067811865476+e,fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Vo.x=s.normal.x>0?t.max.x:t.min.x,Vo.y=s.normal.y>0?t.max.y:t.min.y,Vo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var jn=class extends mn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ys=class extends mn{constructor(t,e,n=Mi,s,r,o,a=Cn,l=Cn,c,h=js,f=1){if(h!==js&&h!==xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Yr=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var zi=class i extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new rt,h=new Jt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(a,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Vn=class i extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,y=[],g=n/2,m=0;C(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ce(f,3)),this.setAttribute("normal",new ce(u,3)),this.setAttribute("uv",new ce(d,2));function C(){let b=new rt,R=new rt,_=0,v=(e-t)/n;for(let I=0;I<=r;I++){let T=[],M=I/r,L=M*(e-t)+t;for(let F=0;F<=s;F++){let k=F/s,X=k*l+a,H=Math.sin(X),K=Math.cos(X);R.x=L*H,R.y=-M*n+g,R.z=L*K,f.push(R.x,R.y,R.z),b.set(H,v,K).normalize(),u.push(b.x,b.y,b.z),d.push(k,1-M),T.push(p++)}y.push(T)}for(let I=0;I<s;I++)for(let T=0;T<r;T++){let M=y[T][I],L=y[T+1][I],F=y[T+1][I+1],k=y[T][I+1];(t>0||T!==0)&&(h.push(M,L,k),_+=3),(e>0||T!==r-1)&&(h.push(L,F,k),_+=3)}c.addGroup(m,_,0),m+=_}function x(b){let R=p,_=new Jt,v=new rt,I=0,T=b===!0?t:e,M=b===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,g*M,0),u.push(0,M,0),d.push(.5,.5),p++;let L=p;for(let F=0;F<=s;F++){let X=F/s*l+a,H=Math.cos(X),K=Math.sin(X);v.x=T*K,v.y=g*M,v.z=T*H,f.push(v.x,v.y,v.z),u.push(0,M,0),_.x=H*.5+.5,_.y=K*.5*M+.5,d.push(_.x,_.y),p++}for(let F=0;F<s;F++){let k=R+F,X=L+F;b===!0?h.push(X,X+1,k):h.push(X+1,X,k),I+=3}c.addGroup(m,I,b===!0?1:2),m+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var or=class i extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(r.slice(),3)),this.setAttribute("uv",new ce(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(C){let x=new rt,b=new rt,R=new rt;for(let _=0;_<e.length;_+=3)d(e[_+0],x),d(e[_+1],b),d(e[_+2],R),l(x,b,R,C)}function l(C,x,b,R){let _=R+1,v=[];for(let I=0;I<=_;I++){v[I]=[];let T=C.clone().lerp(b,I/_),M=x.clone().lerp(b,I/_),L=_-I;for(let F=0;F<=L;F++)F===0&&I===_?v[I][F]=T:v[I][F]=T.clone().lerp(M,F/L)}for(let I=0;I<_;I++)for(let T=0;T<2*(_-I)-1;T++){let M=Math.floor(T/2);T%2===0?(u(v[I][M+1]),u(v[I+1][M]),u(v[I][M])):(u(v[I][M+1]),u(v[I+1][M+1]),u(v[I+1][M]))}}function c(C){let x=new rt;for(let b=0;b<r.length;b+=3)x.x=r[b+0],x.y=r[b+1],x.z=r[b+2],x.normalize().multiplyScalar(C),r[b+0]=x.x,r[b+1]=x.y,r[b+2]=x.z}function h(){let C=new rt;for(let x=0;x<r.length;x+=3){C.x=r[x+0],C.y=r[x+1],C.z=r[x+2];let b=g(C)/2/Math.PI+.5,R=m(C)/Math.PI+.5;o.push(b,1-R)}p(),f()}function f(){for(let C=0;C<o.length;C+=6){let x=o[C+0],b=o[C+2],R=o[C+4],_=Math.max(x,b,R),v=Math.min(x,b,R);_>.9&&v<.1&&(x<.2&&(o[C+0]+=1),b<.2&&(o[C+2]+=1),R<.2&&(o[C+4]+=1))}}function u(C){r.push(C.x,C.y,C.z)}function d(C,x){let b=C*3;x.x=t[b+0],x.y=t[b+1],x.z=t[b+2]}function p(){let C=new rt,x=new rt,b=new rt,R=new rt,_=new Jt,v=new Jt,I=new Jt;for(let T=0,M=0;T<r.length;T+=9,M+=6){C.set(r[T+0],r[T+1],r[T+2]),x.set(r[T+3],r[T+4],r[T+5]),b.set(r[T+6],r[T+7],r[T+8]),_.set(o[M+0],o[M+1]),v.set(o[M+2],o[M+3]),I.set(o[M+4],o[M+5]),R.copy(C).add(x).add(b).divideScalar(3);let L=g(R);y(_,M+0,C,L),y(v,M+2,x,L),y(I,M+4,b,L)}}function y(C,x,b,R){R<0&&C.x===1&&(o[x]=C.x-1),b.x===0&&b.z===0&&(o[x]=R/2/Math.PI+.5)}function g(C){return Math.atan2(C.z,-C.x)}function m(C){return Math.atan2(-C.y,Math.sqrt(C.x*C.x+C.z*C.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Zr=class i extends or{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Jt:new rt);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new rt,s=[],r=[],o=[],a=new rt,l=new Ie;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new rt)}r[0]=new rt,o[0]=new rt;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(we(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(we(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ar=class extends Gn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Jt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},na=class extends ar{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Nl(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Go=new rt,Qc=new Nl,tl=new Nl,el=new Nl,ns=class extends Gn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new rt){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Go.subVectors(s[0],s[1]).add(s[0]),c=Go);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Go.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Go),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);y<1e-4&&(y=1),p<1e-4&&(p=y),g<1e-4&&(g=y),Qc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,y,g),tl.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,y,g),el.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,y,g)}else this.curveType==="catmullrom"&&(Qc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),tl.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),el.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Qc.calc(l),tl.calc(l),el.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Eh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function ud(i,t){let e=1-i;return e*e*t}function fd(i,t){return 2*(1-i)*i*t}function dd(i,t){return i*i*t}function Ur(i,t,e,n){return ud(i,t)+fd(i,e)+dd(i,n)}function pd(i,t){let e=1-i;return e*e*e*t}function md(i,t){let e=1-i;return 3*e*e*i*t}function gd(i,t){return 3*(1-i)*i*i*t}function xd(i,t){return i*i*i*t}function Nr(i,t,e,n,s){return pd(i,t)+md(i,e)+gd(i,n)+xd(i,s)}var Jr=class extends Gn{constructor(t=new Jt,e=new Jt,n=new Jt,s=new Jt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Jt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Nr(t,s.x,r.x,o.x,a.x),Nr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cr=class extends Gn{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Nr(t,s.x,r.x,o.x,a.x),Nr(t,s.y,r.y,o.y,a.y),Nr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$r=class extends Gn{constructor(t=new Jt,e=new Jt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Jt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Jt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ia=class extends Gn{constructor(t=new rt,e=new rt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kr=class extends Gn{constructor(t=new Jt,e=new Jt,n=new Jt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Jt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ur(t,s.x,r.x,o.x),Ur(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},jr=class extends Gn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ur(t,s.x,r.x,o.x),Ur(t,s.y,r.y,o.y),Ur(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qr=class extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Jt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Eh(a,l.x,c.x,h.x,f.x),Eh(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Jt().fromArray(s))}return this}},sa=Object.freeze({__proto__:null,ArcCurve:na,CatmullRomCurve3:ns,CubicBezierCurve:Jr,CubicBezierCurve3:cr,EllipseCurve:ar,LineCurve:$r,LineCurve3:ia,QuadraticBezierCurve:Kr,QuadraticBezierCurve3:jr,SplineCurve:Qr}),ra=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new sa[s.type]().fromJSON(s))}return this}},vs=class extends ra{constructor(t){super(),this.type="Path",this.currentPoint=new Jt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new $r(this.currentPoint.clone(),new Jt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Kr(this.currentPoint.clone(),new Jt(t,e),new Jt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Jr(this.currentPoint.clone(),new Jt(t,e),new Jt(n,s),new Jt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Qr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new ar(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Qn=class extends vs{constructor(t){super(t),this.uuid=Cs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new vs().fromJSON(s))}return this}};function _d(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Tu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Sd(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,f=-1/0;for(let u=e;u<s;u+=e){let d=i[u],p=i[u+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return to(r,o,e,a,l,c,0),o}function Tu(i,t,e,n,s){let r;if(s===Ud(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Ah(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Ah(o/n|0,i[o],i[o+1],r);return r&&lr(r,r.next)&&(no(r),r=r.next),r}function Ms(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(lr(e,e.next)||Xe(e.prev,e,e.next)===0)){if(no(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function to(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Cd(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?vd(i,n,s,r):yd(i)){t.push(l.i,i.i,c.i),no(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Md(Ms(i),t),to(i,t,e,n,s,r,2)):o===2&&bd(i,t,e,n,s,r):to(Ms(i),t,e,n,s,r,1);break}}}function yd(i){let t=i.prev,e=i,n=i.next;if(Xe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Pr(s,a,r,l,o,c,p.x,p.y)&&Xe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function vd(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Xe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),p=Math.min(h,f,u),y=Math.max(a,l,c),g=Math.max(h,f,u),m=ll(d,p,t,e,n),C=ll(y,g,t,e,n),x=i.prevZ,b=i.nextZ;for(;x&&x.z>=m&&b&&b.z<=C;){if(x.x>=d&&x.x<=y&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&Pr(a,h,l,f,c,u,x.x,x.y)&&Xe(x.prev,x,x.next)>=0||(x=x.prevZ,b.x>=d&&b.x<=y&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&Pr(a,h,l,f,c,u,b.x,b.y)&&Xe(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;x&&x.z>=m;){if(x.x>=d&&x.x<=y&&x.y>=p&&x.y<=g&&x!==s&&x!==o&&Pr(a,h,l,f,c,u,x.x,x.y)&&Xe(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;b&&b.z<=C;){if(b.x>=d&&b.x<=y&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&Pr(a,h,l,f,c,u,b.x,b.y)&&Xe(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Md(i,t){let e=i;do{let n=e.prev,s=e.next.next;!lr(n,s)&&Eu(n,e,e.next,s)&&eo(n,s)&&eo(s,n)&&(t.push(n.i,e.i,s.i),no(e),no(e.next),e=i=s),e=e.next}while(e!==i);return Ms(e)}function bd(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Pd(o,a)){let l=Au(o,a);o=Ms(o,o.next),l=Ms(l,l.next),to(o,t,e,n,s,r,0),to(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Sd(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Tu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Id(c))}s.sort(Td);for(let r=0;r<s.length;r++)e=wd(s[r],e);return e}function Td(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function wd(i,t){let e=Ed(i,t);if(!e)return t;let n=Au(e,i);return Ms(n,n.next),Ms(e,e.next)}function Ed(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(lr(i,e))return e;do{if(lr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&wu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);eo(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Ad(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Ad(i,t){return Xe(i.prev,i,t.prev)<0&&Xe(t.next,i,i.next)<0}function Cd(i,t,e,n){let s=i;do s.z===0&&(s.z=ll(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Rd(s)}function Rd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function ll(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Id(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function wu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Pr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&wu(i,t,e,n,s,r,o,a)}function Pd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ld(i,t)&&(eo(i,t)&&eo(t,i)&&Dd(i,t)&&(Xe(i.prev,i,t.prev)||Xe(i,t.prev,t))||lr(i,t)&&Xe(i.prev,i,i.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function lr(i,t){return i.x===t.x&&i.y===t.y}function Eu(i,t,e,n){let s=Wo(Xe(i,t,e)),r=Wo(Xe(i,t,n)),o=Wo(Xe(e,n,i)),a=Wo(Xe(e,n,t));return!!(s!==r&&o!==a||s===0&&Ho(i,e,t)||r===0&&Ho(i,n,t)||o===0&&Ho(e,i,n)||a===0&&Ho(e,t,n))}function Ho(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Wo(i){return i>0?1:i<0?-1:0}function Ld(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Eu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function eo(i,t){return Xe(i.prev,i,i.next)<0?Xe(i,t,i.next)>=0&&Xe(i,i.prev,t)>=0:Xe(i,t,i.prev)<0||Xe(i,i.next,t)<0}function Dd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Au(i,t){let e=hl(i.i,i.x,i.y),n=hl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ah(i,t,e,n){let s=hl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function no(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function hl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ud(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ul=class{static triangulate(t,e,n=2){return _d(t,e,n)}},ps=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ch(t),Rh(n,t);let o=t.length;e.forEach(Ch);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Rh(n,e[l]);let a=ul.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ch(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Rh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var fi=class i extends Ce{constructor(t=new Qn([new Jt(.5,.5),new Jt(-.5,.5),new Jt(-.5,-.5),new Jt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ce(s,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,C=e.UVGenerator!==void 0?e.UVGenerator:Nd,x,b=!1,R,_,v,I;m&&(x=m.getSpacedPoints(h),b=!0,u=!1,R=m.computeFrenetFrames(h,!1),_=new rt,v=new rt,I=new rt),u||(g=0,d=0,p=0,y=0);let T=a.extractPoints(c),M=T.shape,L=T.holes;if(!ps.isClockWise(M)){M=M.reverse();for(let W=0,G=L.length;W<G;W++){let ot=L[W];ps.isClockWise(ot)&&(L[W]=ot.reverse())}}function k(W){let ot=10000000000000001e-36,nt=W[0];for(let j=1;j<=W.length;j++){let it=j%W.length,ft=W[it],Nt=ft.x-nt.x,Lt=ft.y-nt.y,D=Nt*Nt+Lt*Lt,w=Math.max(Math.abs(ft.x),Math.abs(ft.y),Math.abs(nt.x),Math.abs(nt.y)),$=ot*w*w;if(D<=$){W.splice(it,1),j--;continue}nt=ft}}k(M),L.forEach(k);let X=L.length,H=M;for(let W=0;W<X;W++){let G=L[W];M=M.concat(G)}function K(W,G,ot){return G||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(G,ot)}let Z=M.length;function q(W,G,ot){let nt,j,it,ft=W.x-G.x,Nt=W.y-G.y,Lt=ot.x-W.x,D=ot.y-W.y,w=ft*ft+Nt*Nt,$=ft*D-Nt*Lt;if(Math.abs($)>Number.EPSILON){let gt=Math.sqrt(w),Tt=Math.sqrt(Lt*Lt+D*D),bt=G.x-Nt/gt,Xt=G.y+ft/gt,zt=ot.x-D/Tt,Vt=ot.y+Lt/Tt,kt=((zt-bt)*D-(Vt-Xt)*Lt)/(ft*D-Nt*Lt);nt=bt+ft*kt-W.x,j=Xt+Nt*kt-W.y;let Ut=nt*nt+j*j;if(Ut<=2)return new Jt(nt,j);it=Math.sqrt(Ut/2)}else{let gt=!1;ft>Number.EPSILON?Lt>Number.EPSILON&&(gt=!0):ft<-Number.EPSILON?Lt<-Number.EPSILON&&(gt=!0):Math.sign(Nt)===Math.sign(D)&&(gt=!0),gt?(nt=-Nt,j=ft,it=Math.sqrt(w)):(nt=ft,j=Nt,it=Math.sqrt(w/2))}return new Jt(nt/it,j/it)}let at=[];for(let W=0,G=H.length,ot=G-1,nt=W+1;W<G;W++,ot++,nt++)ot===G&&(ot=0),nt===G&&(nt=0),at[W]=q(H[W],H[ot],H[nt]);let _t=[],dt,Ht=at.concat();for(let W=0,G=X;W<G;W++){let ot=L[W];dt=[];for(let nt=0,j=ot.length,it=j-1,ft=nt+1;nt<j;nt++,it++,ft++)it===j&&(it=0),ft===j&&(ft=0),dt[nt]=q(ot[nt],ot[it],ot[ft]);_t.push(dt),Ht=Ht.concat(dt)}let Zt;if(g===0)Zt=ps.triangulateShape(H,L);else{let W=[],G=[];for(let ot=0;ot<g;ot++){let nt=ot/g,j=d*Math.cos(nt*Math.PI/2),it=p*Math.sin(nt*Math.PI/2)+y;for(let ft=0,Nt=H.length;ft<Nt;ft++){let Lt=K(H[ft],at[ft],it);Yt(Lt.x,Lt.y,-j),nt===0&&W.push(Lt)}for(let ft=0,Nt=X;ft<Nt;ft++){let Lt=L[ft];dt=_t[ft];let D=[];for(let w=0,$=Lt.length;w<$;w++){let gt=K(Lt[w],dt[w],it);Yt(gt.x,gt.y,-j),nt===0&&D.push(gt)}nt===0&&G.push(D)}}Zt=ps.triangulateShape(W,G)}let Kt=Zt.length,$t=p+y;for(let W=0;W<Z;W++){let G=u?K(M[W],Ht[W],$t):M[W];b?(v.copy(R.normals[0]).multiplyScalar(G.x),_.copy(R.binormals[0]).multiplyScalar(G.y),I.copy(x[0]).add(v).add(_),Yt(I.x,I.y,I.z)):Yt(G.x,G.y,0)}for(let W=1;W<=h;W++)for(let G=0;G<Z;G++){let ot=u?K(M[G],Ht[G],$t):M[G];b?(v.copy(R.normals[W]).multiplyScalar(ot.x),_.copy(R.binormals[W]).multiplyScalar(ot.y),I.copy(x[W]).add(v).add(_),Yt(I.x,I.y,I.z)):Yt(ot.x,ot.y,f/h*W)}for(let W=g-1;W>=0;W--){let G=W/g,ot=d*Math.cos(G*Math.PI/2),nt=p*Math.sin(G*Math.PI/2)+y;for(let j=0,it=H.length;j<it;j++){let ft=K(H[j],at[j],nt);Yt(ft.x,ft.y,f+ot)}for(let j=0,it=L.length;j<it;j++){let ft=L[j];dt=_t[j];for(let Nt=0,Lt=ft.length;Nt<Lt;Nt++){let D=K(ft[Nt],dt[Nt],nt);b?Yt(D.x,D.y+x[h-1].y,x[h-1].x+ot):Yt(D.x,D.y,f+ot)}}}Mt(),pt();function Mt(){let W=s.length/3;if(u){let G=0,ot=Z*G;for(let nt=0;nt<Kt;nt++){let j=Zt[nt];ut(j[2]+ot,j[1]+ot,j[0]+ot)}G=h+g*2,ot=Z*G;for(let nt=0;nt<Kt;nt++){let j=Zt[nt];ut(j[0]+ot,j[1]+ot,j[2]+ot)}}else{for(let G=0;G<Kt;G++){let ot=Zt[G];ut(ot[2],ot[1],ot[0])}for(let G=0;G<Kt;G++){let ot=Zt[G];ut(ot[0]+Z*h,ot[1]+Z*h,ot[2]+Z*h)}}n.addGroup(W,s.length/3-W,0)}function pt(){let W=s.length/3,G=0;Bt(H,G),G+=H.length;for(let ot=0,nt=L.length;ot<nt;ot++){let j=L[ot];Bt(j,G),G+=j.length}n.addGroup(W,s.length/3-W,1)}function Bt(W,G){let ot=W.length;for(;--ot>=0;){let nt=ot,j=ot-1;j<0&&(j=W.length-1);for(let it=0,ft=h+g*2;it<ft;it++){let Nt=Z*it,Lt=Z*(it+1),D=G+nt+Nt,w=G+j+Nt,$=G+j+Lt,gt=G+nt+Lt;B(D,w,$,gt)}}}function Yt(W,G,ot){l.push(W),l.push(G),l.push(ot)}function ut(W,G,ot){Y(W),Y(G),Y(ot);let nt=s.length/3,j=C.generateTopUV(n,s,nt-3,nt-2,nt-1);E(j[0]),E(j[1]),E(j[2])}function B(W,G,ot,nt){Y(W),Y(G),Y(nt),Y(G),Y(ot),Y(nt);let j=s.length/3,it=C.generateSideWallUV(n,s,j-6,j-3,j-2,j-1);E(it[0]),E(it[1]),E(it[3]),E(it[1]),E(it[2]),E(it[3])}function Y(W){s.push(l[W*3+0]),s.push(l[W*3+1]),s.push(l[W*3+2])}function E(W){r.push(W.x),r.push(W.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Fd(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new sa[s.type]().fromJSON(s)),new i(n,t.options)}},Nd={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Jt(r,o),new Jt(a,l),new Jt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],y=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Jt(o,1-l),new Jt(c,1-f),new Jt(u,1-p),new Jt(y,1-m)]:[new Jt(a,1-l),new Jt(h,1-f),new Jt(d,1-p),new Jt(g,1-m)]}};function Fd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var bs=class i extends or{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},hr=class i extends Ce{constructor(t=[new Jt(0,-.5),new Jt(.5,0),new Jt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=we(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new rt,u=new Jt,d=new rt,p=new rt,y=new rt,g=0,m=0;for(let C=0;C<=t.length-1;C++)switch(C){case 0:g=t[C+1].x-t[C].x,m=t[C+1].y-t[C].y,d.x=m*1,d.y=-g,d.z=m*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(y.x,y.y,y.z);break;default:g=t[C+1].x-t[C].x,m=t[C+1].y-t[C].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(p)}for(let C=0;C<=e;C++){let x=n+C*h*s,b=Math.sin(x),R=Math.cos(x);for(let _=0;_<=t.length-1;_++){f.x=t[_].x*b,f.y=t[_].y,f.z=t[_].x*R,o.push(f.x,f.y,f.z),u.x=C/e,u.y=_/(t.length-1),a.push(u.x,u.y);let v=l[3*_+0]*b,I=l[3*_+1],T=l[3*_+0]*R;c.push(v,I,T)}}for(let C=0;C<e;C++)for(let x=0;x<t.length-1;x++){let b=x+C*t.length,R=b,_=b+t.length,v=b+t.length+1,I=b+1;r.push(R,_,I),r.push(v,I,_)}this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("uv",new ce(a,2)),this.setAttribute("normal",new ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Ss=class i extends or{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},sn=class i extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],p=[],y=[],g=[];for(let m=0;m<h;m++){let C=m*u-o;for(let x=0;x<c;x++){let b=x*f-r;p.push(b,-C,0),y.push(0,0,1),g.push(x/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let C=0;C<a;C++){let x=C+c*m,b=C+c*(m+1),R=C+1+c*(m+1),_=C+1+c*m;d.push(x,b,_),d.push(b,R,_)}this.setIndex(d),this.setAttribute("position",new ce(p,3)),this.setAttribute("normal",new ce(y,3)),this.setAttribute("uv",new ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ur=class i extends Ce{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new rt,p=new Jt;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let m=r+g/n*o;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let y=0;y<s;y++){let g=y*(n+1);for(let m=0;m<n;m++){let C=m+g,x=C,b=C+n+1,R=C+n+2,_=C+1;a.push(x,b,_),a.push(b,R,_)}}this.setIndex(a),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var _i=class i extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new rt,u=new rt,d=[],p=[],y=[],g=[];for(let m=0;m<=n;m++){let C=[],x=m/n,b=0;m===0&&o===0?b=.5/e:m===n&&l===Math.PI&&(b=-.5/e);for(let R=0;R<=e;R++){let _=R/e;f.x=-t*Math.cos(s+_*r)*Math.sin(o+x*a),f.y=t*Math.cos(o+x*a),f.z=t*Math.sin(s+_*r)*Math.sin(o+x*a),p.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),g.push(_+b,1-x),C.push(c++)}h.push(C)}for(let m=0;m<n;m++)for(let C=0;C<e;C++){let x=h[m][C+1],b=h[m][C],R=h[m+1][C],_=h[m+1][C+1];(m!==0||o>0)&&d.push(x,b,_),(m!==n-1||l<Math.PI)&&d.push(b,R,_)}this.setIndex(d),this.setAttribute("position",new ce(p,3)),this.setAttribute("normal",new ce(y,3)),this.setAttribute("uv",new ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ge=class i extends Ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new rt,f=new rt,u=new rt;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){let y=p/s*r,g=d/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(y),f.y=(t+e*Math.cos(g))*Math.sin(y),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(p/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){let y=(s+1)*d+p-1,g=(s+1)*(d-1)+p-1,m=(s+1)*(d-1)+p,C=(s+1)*d+p;o.push(y,g,C),o.push(g,m,C)}this.setIndex(o),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var io=class i extends Ce{constructor(t=new jr(new rt(-1,-1,0),new rt(-1,1,0),new rt(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new rt,l=new rt,c=new Jt,h=new rt,f=[],u=[],d=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new ce(f,3)),this.setAttribute("normal",new ce(u,3)),this.setAttribute("uv",new ce(d,2));function y(){for(let x=0;x<e;x++)g(x);g(r===!1?e:0),C(),m()}function g(x){h=t.getPointAt(x/e,h);let b=o.normals[x],R=o.binormals[x];for(let _=0;_<=s;_++){let v=_/s*Math.PI*2,I=Math.sin(v),T=-Math.cos(v);l.x=T*b.x+I*R.x,l.y=T*b.y+I*R.y,l.z=T*b.z+I*R.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function m(){for(let x=1;x<=e;x++)for(let b=1;b<=s;b++){let R=(s+1)*(x-1)+(b-1),_=(s+1)*x+(b-1),v=(s+1)*x+b,I=(s+1)*(x-1)+b;p.push(R,_,I),p.push(_,v,I)}}function C(){for(let x=0;x<=e;x++)for(let b=0;b<=s;b++)c.x=x/e,c.y=b/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new sa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Pn=class extends ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fc,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var fr=class extends ui{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fc,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Aa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},oa=class extends ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},aa=class extends ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Bd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ts=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ca=class extends Ts{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sl,endingEnd:sl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case rl:r=t,a=2*e-n;break;case ol:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case rl:o=t,l=2*n-e;break;case ol:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),y=p*p,g=y*p,m=-u*g+2*u*y-u*p,C=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*p+1,x=(-1-d)*g+(1.5+d)*y+.5*p,b=d*g-d*y;for(let R=0;R!==a;++R)r[R]=m*o[h+R]+C*o[c+R]+x*o[l+R]+b*o[f+R];return r}},la=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},ha=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xo(e,this.TimeBufferType),this.values=Xo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Xo(t.times,Array),values:Xo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new la(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ca(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Fr:e=this.InterpolantFactoryMethodDiscrete;break;case $o:e=this.InterpolantFactoryMethodLinear;break;case qo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fr;case this.InterpolantFactoryMethodLinear:return $o;case this.InterpolantFactoryMethodSmooth:return qo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Bd(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let y=e[f+p];if(y!==e[u+p]||y!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=$o;var is=class extends Hn{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Fr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var ua=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};ua.prototype.ValueTypeName="color";var fa=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};fa.prototype.ValueTypeName="number";var da=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Bi.slerpFlat(r,0,o,c-a,o,c,l);return r}},so=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new da(this.times,this.values,this.getValueSize(),t)}};so.prototype.ValueTypeName="quaternion";so.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Hn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Fr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var pa=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};pa.prototype.ValueTypeName="vector";var ma=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Cu=new ma,ga=class{constructor(t){this.manager=t!==void 0?t:Cu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ga.DEFAULT_MATERIAL_NAME="__DEFAULT";var dr=class extends Mn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ro=class extends dr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},nl=new Ie,Ih=new rt,Ph=new rt,xa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oi,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Ih.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ih),Ph.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ph),e.updateMatrixWorld(),nl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(nl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Lh=new Ie,Ir=new rt,il=new rt,fl=class extends xa{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Jt(4,2),this._viewportCount=6,this._viewports=[new De(2,1,1,1),new De(0,1,1,1),new De(3,1,1,1),new De(1,1,1,1),new De(3,0,1,1),new De(1,0,1,1)],this._cubeDirections=[new rt(1,0,0),new rt(-1,0,0),new rt(0,0,1),new rt(0,0,-1),new rt(0,1,0),new rt(0,-1,0)],this._cubeUps=[new rt(0,1,0),new rt(0,1,0),new rt(0,1,0),new rt(0,1,0),new rt(0,0,1),new rt(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ir.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ir),il.copy(n.position),il.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(il),n.updateMatrixWorld(),s.makeTranslation(-Ir.x,-Ir.y,-Ir.z),Lh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lh,n.coordinateSystem,n.reversedDepth)}},pr=class extends dr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new fl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ws=class extends Hr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},dl=class extends xa{constructor(){super(new ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oo=class extends dr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new dl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var _a=class extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Fl="\\[\\]\\.:\\/",Od=new RegExp("["+Fl+"]","g"),Bl="[^"+Fl+"]",zd="[^"+Fl.replace("\\.","")+"]",kd=/((?:WC+[\/:])*)/.source.replace("WC",Bl),Vd=/(WCOD+)?/.source.replace("WCOD",zd),Gd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bl),Hd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bl),Wd=new RegExp("^"+kd+Vd+Gd+Hd+"$"),Xd=["material","materials","bones","map"],pl=class{constructor(t,e,n){let s=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Od,"")}static parseTrackName(t){let e=Wd.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=pl;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jg=new Float32Array(1);var Dh=new Ie,ao=class{constructor(t,e,n=0,s=1/0){this.ray=new _s(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Dh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dh),this}intersectObject(t,e=!0,n=[]){return ml(t,this,n,e),n.sort(Uh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)ml(t[s],this,n,e);return n.sort(Uh),n}};function Uh(i,t){return i.distance-t.distance}function ml(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)ml(r[o],t,e,!0)}}function Ol(i,t,e,n){let s=qd(n);switch(e){case El:return i*t;case Cl:return i*t/s.components*s.byteLength;case Na:return i*t/s.components*s.byteLength;case Rl:return i*t*2/s.components*s.byteLength;case Fa:return i*t*2/s.components*s.byteLength;case Al:return i*t*3/s.components*s.byteLength;case ti:return i*t*4/s.components*s.byteLength;case Ba:return i*t*4/s.components*s.byteLength;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fo:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case za:case Va:return Math.max(i,16)*Math.max(t,8)/4;case Oa:case ka:return Math.max(i,8)*Math.max(t,8)/2;case Ga:case Ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Za:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case $a:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ic:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case rc:case oc:case ac:return Math.ceil(i/4)*Math.ceil(t/4)*16;case cc:case lc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case hc:case uc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qd(i){switch(i){case di:case bl:return{byteLength:1,components:1};case mr:case Sl:case rs:return{byteLength:2,components:1};case Da:case Ua:return{byteLength:2,components:4};case Mi:case La:case bi:return{byteLength:4,components:1};case Tl:case wl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ju(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Zd(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],y=f[d];y.start<=p.start+p.count+1?p.count=Math.max(p.count,y.start+y.count-p.start):(++u,f[u]=y)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let y=f[d];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Jd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$d=`#ifdef USE_ALPHAHASH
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
#endif`,Kd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ep=`#ifdef USE_AOMAP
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
#endif`,np=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ip=`#ifdef USE_BATCHING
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
#endif`,sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,op=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ap=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cp=`#ifdef USE_IRIDESCENCE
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
#endif`,lp=`#ifdef USE_BUMPMAP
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
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_p=`#define PI 3.141592653589793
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
} // validated`,yp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vp=`vec3 transformedNormal = objectNormal;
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
#endif`,Mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ep=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ap=`#ifdef USE_ENVMAP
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
#endif`,Cp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Up=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fp=`#ifdef USE_GRADIENTMAP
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
}`,Bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Op=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kp=`uniform bool receiveShadow;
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
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qp=`PhysicalMaterial material;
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
#endif`,Yp=`struct PhysicalMaterial {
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
}`,Zp=`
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
#endif`,Jp=`#if defined( RE_IndirectDiffuse )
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
#endif`,$p=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s0=`#if defined( USE_POINTS_UV )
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
#endif`,r0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,l0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h0=`#ifdef USE_MORPHTARGETS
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
#endif`,u0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,x0=`#ifdef USE_NORMALMAP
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
#endif`,_0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,v0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D0=`float getShadowMask() {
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
}`,U0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,N0=`#ifdef USE_SKINNING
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
#endif`,F0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,O0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G0=`#ifdef USE_TRANSMISSION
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
#endif`,H0=`#ifdef USE_TRANSMISSION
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
#endif`,W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J0=`uniform sampler2D t2D;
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`#include <common>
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
}`,em=`#if DEPTH_PACKING == 3200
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
}`,nm=`#define DISTANCE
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
}`,im=`#define DISTANCE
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
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,om=`uniform float scale;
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
}`,am=`uniform vec3 diffuse;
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
}`,cm=`#include <common>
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
}`,lm=`uniform vec3 diffuse;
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
}`,hm=`#define LAMBERT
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
}`,um=`#define LAMBERT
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
}`,fm=`#define MATCAP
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
}`,dm=`#define MATCAP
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
}`,pm=`#define NORMAL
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
}`,mm=`#define NORMAL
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
}`,gm=`#define PHONG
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
}`,xm=`#define PHONG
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
}`,_m=`#define STANDARD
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
}`,ym=`#define STANDARD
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
}`,vm=`#define TOON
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
}`,Mm=`#define TOON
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
}`,bm=`uniform float size;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,Tm=`#include <common>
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
}`,wm=`uniform vec3 color;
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
}`,Em=`uniform float rotation;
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
}`,Am=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:Jd,alphahash_pars_fragment:$d,alphamap_fragment:Kd,alphamap_pars_fragment:jd,alphatest_fragment:Qd,alphatest_pars_fragment:tp,aomap_fragment:ep,aomap_pars_fragment:np,batching_pars_vertex:ip,batching_vertex:sp,begin_vertex:rp,beginnormal_vertex:op,bsdfs:ap,iridescence_fragment:cp,bumpmap_pars_fragment:lp,clipping_planes_fragment:hp,clipping_planes_pars_fragment:up,clipping_planes_pars_vertex:fp,clipping_planes_vertex:dp,color_fragment:pp,color_pars_fragment:mp,color_pars_vertex:gp,color_vertex:xp,common:_p,cube_uv_reflection_fragment:yp,defaultnormal_vertex:vp,displacementmap_pars_vertex:Mp,displacementmap_vertex:bp,emissivemap_fragment:Sp,emissivemap_pars_fragment:Tp,colorspace_fragment:wp,colorspace_pars_fragment:Ep,envmap_fragment:Ap,envmap_common_pars_fragment:Cp,envmap_pars_fragment:Rp,envmap_pars_vertex:Ip,envmap_physical_pars_fragment:Vp,envmap_vertex:Pp,fog_vertex:Lp,fog_pars_vertex:Dp,fog_fragment:Up,fog_pars_fragment:Np,gradientmap_pars_fragment:Fp,lightmap_pars_fragment:Bp,lights_lambert_fragment:Op,lights_lambert_pars_fragment:zp,lights_pars_begin:kp,lights_toon_fragment:Gp,lights_toon_pars_fragment:Hp,lights_phong_fragment:Wp,lights_phong_pars_fragment:Xp,lights_physical_fragment:qp,lights_physical_pars_fragment:Yp,lights_fragment_begin:Zp,lights_fragment_maps:Jp,lights_fragment_end:$p,logdepthbuf_fragment:Kp,logdepthbuf_pars_fragment:jp,logdepthbuf_pars_vertex:Qp,logdepthbuf_vertex:t0,map_fragment:e0,map_pars_fragment:n0,map_particle_fragment:i0,map_particle_pars_fragment:s0,metalnessmap_fragment:r0,metalnessmap_pars_fragment:o0,morphinstance_vertex:a0,morphcolor_vertex:c0,morphnormal_vertex:l0,morphtarget_pars_vertex:h0,morphtarget_vertex:u0,normal_fragment_begin:f0,normal_fragment_maps:d0,normal_pars_fragment:p0,normal_pars_vertex:m0,normal_vertex:g0,normalmap_pars_fragment:x0,clearcoat_normal_fragment_begin:_0,clearcoat_normal_fragment_maps:y0,clearcoat_pars_fragment:v0,iridescence_pars_fragment:M0,opaque_fragment:b0,packing:S0,premultiplied_alpha_fragment:T0,project_vertex:w0,dithering_fragment:E0,dithering_pars_fragment:A0,roughnessmap_fragment:C0,roughnessmap_pars_fragment:R0,shadowmap_pars_fragment:I0,shadowmap_pars_vertex:P0,shadowmap_vertex:L0,shadowmask_pars_fragment:D0,skinbase_vertex:U0,skinning_pars_vertex:N0,skinning_vertex:F0,skinnormal_vertex:B0,specularmap_fragment:O0,specularmap_pars_fragment:z0,tonemapping_fragment:k0,tonemapping_pars_fragment:V0,transmission_fragment:G0,transmission_pars_fragment:H0,uv_pars_fragment:W0,uv_pars_vertex:X0,uv_vertex:q0,worldpos_vertex:Y0,background_vert:Z0,background_frag:J0,backgroundCube_vert:$0,backgroundCube_frag:K0,cube_vert:j0,cube_frag:Q0,depth_vert:tm,depth_frag:em,distanceRGBA_vert:nm,distanceRGBA_frag:im,equirect_vert:sm,equirect_frag:rm,linedashed_vert:om,linedashed_frag:am,meshbasic_vert:cm,meshbasic_frag:lm,meshlambert_vert:hm,meshlambert_frag:um,meshmatcap_vert:fm,meshmatcap_frag:dm,meshnormal_vert:pm,meshnormal_frag:mm,meshphong_vert:gm,meshphong_frag:xm,meshphysical_vert:_m,meshphysical_frag:ym,meshtoon_vert:vm,meshtoon_frag:Mm,points_vert:bm,points_frag:Sm,shadow_vert:Tm,shadow_frag:wm,sprite_vert:Em,sprite_frag:Am},ae={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Me}},envmap:{envMap:{value:null},envMapRotation:{value:new Me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Me},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0},uvTransform:{value:new Me}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Me},alphaMap:{value:null},alphaMapTransform:{value:new Me},alphaTest:{value:0}}},Si={basic:{uniforms:bn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:bn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new ue(0)}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:bn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:bn([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:bn([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new ue(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:bn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:bn([ae.points,ae.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:bn([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:bn([ae.common,ae.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:bn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:bn([ae.sprite,ae.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new Me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Me}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distanceRGBA:{uniforms:bn([ae.common,ae.displacementmap,{referencePosition:{value:new rt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distanceRGBA_vert,fragmentShader:be.distanceRGBA_frag},shadow:{uniforms:bn([ae.lights,ae.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};Si.physical={uniforms:bn([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Me},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Me},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Me},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Me},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Me},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Me}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var pc={r:0,b:0,g:0},Is=new vn,Cm=new Ie;function Rm(i,t,e,n,s,r,o){let a=new ue(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function p(x){let b=x.isScene===!0?x.background:null;return b&&b.isTexture&&(b=(x.backgroundBlurriness>0?e:t).get(b)),b}function y(x){let b=!1,R=p(x);R===null?m(a,l):R&&R.isColor&&(m(R,1),b=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(x,b){let R=p(b);R&&(R.isCubeTexture||R.mapping===co)?(h===void 0&&(h=new Ne(new Kn(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Rs(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,v,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Is.copy(b.backgroundRotation),Is.x*=-1,Is.y*=-1,Is.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Cm.makeRotationFromEuler(Is)),h.material.toneMapped=Re.getTransfer(R.colorSpace)!==Ue,(f!==R||u!==R.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=R,u=R.version,d=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new Ne(new sn(2,2),new In({name:"BackgroundMaterial",uniforms:Rs(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Re.getTransfer(R.colorSpace)!==Ue,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(f!==R||u!==R.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=R,u=R.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,b){x.getRGB(pc,Ul(i)),n.buffers.color.setClear(pc.r,pc.g,pc.b,b,o)}function C(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,b=1){a.set(x),l=b,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,m(a,l)},render:y,addToRenderList:g,dispose:C}}function Im(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(M,L,F,k,X){let H=!1,K=f(k,F,L);r!==K&&(r=K,c(r.object)),H=d(M,k,F,X),H&&p(M,k,F,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,b(M,L,F,k),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,L,F){let k=F.wireframe===!0,X=n[M.id];X===void 0&&(X={},n[M.id]=X);let H=X[L.id];H===void 0&&(H={},X[L.id]=H);let K=H[k];return K===void 0&&(K=u(l()),H[k]=K),K}function u(M){let L=[],F=[],k=[];for(let X=0;X<e;X++)L[X]=0,F[X]=0,k[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:k,object:M,attributes:{},index:null}}function d(M,L,F,k){let X=r.attributes,H=L.attributes,K=0,Z=F.getAttributes();for(let q in Z)if(Z[q].location>=0){let _t=X[q],dt=H[q];if(dt===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(dt=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(dt=M.instanceColor)),_t===void 0||_t.attribute!==dt||dt&&_t.data!==dt.data)return!0;K++}return r.attributesNum!==K||r.index!==k}function p(M,L,F,k){let X={},H=L.attributes,K=0,Z=F.getAttributes();for(let q in Z)if(Z[q].location>=0){let _t=H[q];_t===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(_t=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(_t=M.instanceColor));let dt={};dt.attribute=_t,_t&&_t.data&&(dt.data=_t.data),X[q]=dt,K++}r.attributes=X,r.attributesNum=K,r.index=k}function y(){let M=r.newAttributes;for(let L=0,F=M.length;L<F;L++)M[L]=0}function g(M){m(M,0)}function m(M,L){let F=r.newAttributes,k=r.enabledAttributes,X=r.attributeDivisors;F[M]=1,k[M]===0&&(i.enableVertexAttribArray(M),k[M]=1),X[M]!==L&&(i.vertexAttribDivisor(M,L),X[M]=L)}function C(){let M=r.newAttributes,L=r.enabledAttributes;for(let F=0,k=L.length;F<k;F++)L[F]!==M[F]&&(i.disableVertexAttribArray(F),L[F]=0)}function x(M,L,F,k,X,H,K){K===!0?i.vertexAttribIPointer(M,L,F,X,H):i.vertexAttribPointer(M,L,F,k,X,H)}function b(M,L,F,k){y();let X=k.attributes,H=F.getAttributes(),K=L.defaultAttributeValues;for(let Z in H){let q=H[Z];if(q.location>=0){let at=X[Z];if(at===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(at=M.instanceColor)),at!==void 0){let _t=at.normalized,dt=at.itemSize,Ht=t.get(at);if(Ht===void 0)continue;let Zt=Ht.buffer,Kt=Ht.type,$t=Ht.bytesPerElement,Mt=Kt===i.INT||Kt===i.UNSIGNED_INT||at.gpuType===La;if(at.isInterleavedBufferAttribute){let pt=at.data,Bt=pt.stride,Yt=at.offset;if(pt.isInstancedInterleavedBuffer){for(let ut=0;ut<q.locationSize;ut++)m(q.location+ut,pt.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let ut=0;ut<q.locationSize;ut++)g(q.location+ut);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let ut=0;ut<q.locationSize;ut++)x(q.location+ut,dt/q.locationSize,Kt,_t,Bt*$t,(Yt+dt/q.locationSize*ut)*$t,Mt)}else{if(at.isInstancedBufferAttribute){for(let pt=0;pt<q.locationSize;pt++)m(q.location+pt,at.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let pt=0;pt<q.locationSize;pt++)g(q.location+pt);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let pt=0;pt<q.locationSize;pt++)x(q.location+pt,dt/q.locationSize,Kt,_t,dt*$t,dt/q.locationSize*pt*$t,Mt)}}else if(K!==void 0){let _t=K[Z];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv(q.location,_t);break;case 3:i.vertexAttrib3fv(q.location,_t);break;case 4:i.vertexAttrib4fv(q.location,_t);break;default:i.vertexAttrib1fv(q.location,_t)}}}}C()}function R(){I();for(let M in n){let L=n[M];for(let F in L){let k=L[F];for(let X in k)h(k[X].object),delete k[X];delete L[F]}delete n[M]}}function _(M){if(n[M.id]===void 0)return;let L=n[M.id];for(let F in L){let k=L[F];for(let X in k)h(k[X].object),delete k[X];delete L[F]}delete n[M.id]}function v(M){for(let L in n){let F=n[L];if(F[M.id]===void 0)continue;let k=F[M.id];for(let X in k)h(k[X].object),delete k[X];delete F[M.id]}}function I(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:T,dispose:R,releaseStatesOfGeometry:_,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:g,disableUnusedAttributes:C}}function Pm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];e.update(d,n,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let p=0;for(let y=0;y<f;y++)p+=h[y]*u[y];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Lm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==ti&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let I=v===rs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==di&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&v!==bi&&!I)}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=p>0,_=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:C,maxVaryings:x,maxFragmentUniforms:b,vertexTextures:R,maxSamples:_}}function Dm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new xi,a=new Me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let C=r?0:n,x=C*4,b=m.clippingState||null;l.value=b,b=h(p,u,x,d);for(let R=0;R!==x;++R)b[R]=e[R];m.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=C}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let m=d+y*4,C=u.matrixWorldInverse;a.getNormalMatrix(C),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,b=d;x!==y;++x,b+=4)o.copy(f[x]).applyMatrix4(C,a),o.normal.toArray(g,b),g[b+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function Um(i){let t=new WeakMap;function e(o,a){return a===Ra?o.mapping=Es:a===Ia&&(o.mapping=As),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ra||a===Ia)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ea(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var yr=4,Ru=[.125,.215,.35,.446,.526,.582],Ds=20,zl=new ws,Iu=new ue,kl=null,Vl=0,Gl=0,Hl=!1,Ls=(1+Math.sqrt(5))/2,_r=1/Ls,Pu=[new rt(-Ls,_r,0),new rt(Ls,_r,0),new rt(-_r,0,Ls),new rt(_r,0,Ls),new rt(0,Ls,-_r),new rt(0,Ls,_r),new rt(-1,1,-1),new rt(1,1,-1),new rt(-1,1,1),new rt(1,1,1)],Nm=new rt,xc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Nm}=r;kl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Du(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(kl,Vl,Gl),this._renderer.xr.enabled=Hl,t.scissorTest=!1,mc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Es||t.mapping===As?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),kl=this._renderer.getRenderTarget(),Vl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Hl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:rs,format:ti,colorSpace:xs,depthBuffer:!1},s=Lu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fm(r)),this._blurMaterial=Bm(r,t,e)}return s}_compileMaterial(t){let e=new Ne(this._lodPlanes[0],t);this._renderer.compile(e,zl)}_sceneToCubeUV(t,e,n,s,r){let l=new pn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(Iu),f.toneMapping=Vi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let y=new $n({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),g=new Ne(new Kn,y),m=!1,C=t.background;C?C.isColor&&(y.color.copy(C),t.background=null,m=!0):(y.color.copy(Iu),m=!0);for(let x=0;x<6;x++){let b=x%3;b===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[x],r.y,r.z)):b===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[x]));let R=this._cubeSize;mc(s,b*R,x>2?R:0,R,R),f.setRenderTarget(s),m&&f.render(g,l),f.render(t,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=d,f.autoClear=u,t.background=C}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Es||t.mapping===As;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Du());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ne(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;mc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,zl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Pu[(s-r-1)%Pu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Ne(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ds-1),y=r/p,g=isFinite(r)?1+Math.floor(h*y):Ds;g>Ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ds}`);let m=[],C=0;for(let v=0;v<Ds;++v){let I=v/y,T=Math.exp(-I*I/2);m.push(T),v===0?C+=T:v<g&&(C+=2*T)}for(let v=0;v<m.length;v++)m[v]=m[v]/C;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:x}=this;u.dTheta.value=p,u.mipInt.value=x-n;let b=this._sizeLods[s],R=3*b*(s>x-yr?s-x+yr:0),_=4*(this._cubeSize-b);mc(e,R,_,3*b,2*b),l.setRenderTarget(e),l.render(f,zl)}};function Fm(i){let t=[],e=[],n=[],s=i,r=i-yr+1+Ru.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-yr?l=Ru[o-i+yr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,y=3,g=2,m=1,C=new Float32Array(y*p*d),x=new Float32Array(g*p*d),b=new Float32Array(m*p*d);for(let _=0;_<d;_++){let v=_%3*2/3-1,I=_>2?0:-1,T=[v,I,0,v+2/3,I,0,v+2/3,I+1,0,v,I,0,v+2/3,I+1,0,v,I+1,0];C.set(T,y*p*_),x.set(u,g*p*_);let M=[_,_,_,_,_,_];b.set(M,m*p*_)}let R=new Ce;R.setAttribute("position",new nn(C,y)),R.setAttribute("uv",new nn(x,g)),R.setAttribute("faceIndex",new nn(b,m)),t.push(R),s>yr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Lu(i,t,e){let n=new Jn(i,t,e);return n.texture.mapping=co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function mc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Bm(i,t,e){let n=new Float32Array(Ds),s=new rt(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:Ds,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Du(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Uu(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Ql(){return`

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
	`}function Om(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ra||l===Ia,h=l===Es||l===As;if(c||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new xc(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new xc(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function zm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&tr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function km(i,t,e,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let d in u)t.update(u[d],i.ARRAY_BUFFER)}function c(f){let u=[],d=f.index,p=f.attributes.position,y=0;if(d!==null){let C=d.array;y=d.version;for(let x=0,b=C.length;x<b;x+=3){let R=C[x+0],_=C[x+1],v=C[x+2];u.push(R,_,_,v,v,R)}}else if(p!==void 0){let C=p.array;y=p.version;for(let x=0,b=C.length/3-1;x<b;x+=3){let R=x+0,_=x+1,v=x+2;u.push(R,_,_,v,v,R)}}else return;let g=new(Dl(u)?Gr:Vr)(u,1);g.version=y;let m=r.get(f);m&&t.remove(m),r.set(f,g)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Vm(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*o,p),e.update(d,n,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,n,1)}function f(u,d,p,y){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<u.length;m++)c(u[m]/o,d[m],y[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,y,0,p);let m=0;for(let C=0;C<p;C++)m+=d[C]*y[C];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Gm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Hm(i,t,e){let n=new WeakMap,s=new De;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let T=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],C=a.morphAttributes.color||[],x=0;d===!0&&(x=1),p===!0&&(x=2),y===!0&&(x=3);let b=a.attributes.position.count*x,R=1;b>t.maxTextureSize&&(R=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let _=new Float32Array(b*R*4*f),v=new kr(_,b,R,f);v.type=bi,v.needsUpdate=!0;let I=x*4;for(let M=0;M<f;M++){let L=g[M],F=m[M],k=C[M],X=b*R*4*M;for(let H=0;H<L.count;H++){let K=H*I;d===!0&&(s.fromBufferAttribute(L,H),_[X+K+0]=s.x,_[X+K+1]=s.y,_[X+K+2]=s.z,_[X+K+3]=0),p===!0&&(s.fromBufferAttribute(F,H),_[X+K+4]=s.x,_[X+K+5]=s.y,_[X+K+6]=s.z,_[X+K+7]=0),y===!0&&(s.fromBufferAttribute(k,H),_[X+K+8]=s.x,_[X+K+9]=s.y,_[X+K+10]=s.z,_[X+K+11]=k.itemSize===4?s.w:1)}}u={count:f,texture:v,size:new Jt(b,R)},n.set(a,u),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Wm(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Qu=new mn,Nu=new ys(1,1),tf=new kr,ef=new Qo,nf=new Wr,Fu=[],Bu=[],Ou=new Float32Array(16),zu=new Float32Array(9),ku=new Float32Array(4);function Mr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Fu[s];if(r===void 0&&(r=new Float32Array(s),Fu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function on(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function yc(i,t){let e=Bu[t];e===void 0&&(e=new Int32Array(t),Bu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Xm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2fv(this.addr,t),on(e,t)}}function Ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;i.uniform3fv(this.addr,t),on(e,t)}}function Zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4fv(this.addr,t),on(e,t)}}function Jm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;ku.set(n),i.uniformMatrix2fv(this.addr,!1,ku),on(e,n)}}function $m(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;zu.set(n),i.uniformMatrix3fv(this.addr,!1,zu),on(e,n)}}function Km(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;Ou.set(n),i.uniformMatrix4fv(this.addr,!1,Ou),on(e,n)}}function jm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2iv(this.addr,t),on(e,t)}}function t1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3iv(this.addr,t),on(e,t)}}function e1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4iv(this.addr,t),on(e,t)}}function n1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function i1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2uiv(this.addr,t),on(e,t)}}function s1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3uiv(this.addr,t),on(e,t)}}function r1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4uiv(this.addr,t),on(e,t)}}function o1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Nu.compareFunction=Il,r=Nu):r=Qu,e.setTexture2D(t||r,s)}function a1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ef,s)}function c1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||nf,s)}function l1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||tf,s)}function h1(i){switch(i){case 5126:return Xm;case 35664:return qm;case 35665:return Ym;case 35666:return Zm;case 35674:return Jm;case 35675:return $m;case 35676:return Km;case 5124:case 35670:return jm;case 35667:case 35671:return Qm;case 35668:case 35672:return t1;case 35669:case 35673:return e1;case 5125:return n1;case 36294:return i1;case 36295:return s1;case 36296:return r1;case 35678:case 36198:case 36298:case 36306:case 35682:return o1;case 35679:case 36299:case 36307:return a1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return l1}}function u1(i,t){i.uniform1fv(this.addr,t)}function f1(i,t){let e=Mr(t,this.size,2);i.uniform2fv(this.addr,e)}function d1(i,t){let e=Mr(t,this.size,3);i.uniform3fv(this.addr,e)}function p1(i,t){let e=Mr(t,this.size,4);i.uniform4fv(this.addr,e)}function m1(i,t){let e=Mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function g1(i,t){let e=Mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function x1(i,t){let e=Mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _1(i,t){i.uniform1iv(this.addr,t)}function y1(i,t){i.uniform2iv(this.addr,t)}function v1(i,t){i.uniform3iv(this.addr,t)}function M1(i,t){i.uniform4iv(this.addr,t)}function b1(i,t){i.uniform1uiv(this.addr,t)}function S1(i,t){i.uniform2uiv(this.addr,t)}function T1(i,t){i.uniform3uiv(this.addr,t)}function w1(i,t){i.uniform4uiv(this.addr,t)}function E1(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Qu,r[o])}function A1(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ef,r[o])}function C1(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||nf,r[o])}function R1(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||tf,r[o])}function I1(i){switch(i){case 5126:return u1;case 35664:return f1;case 35665:return d1;case 35666:return p1;case 35674:return m1;case 35675:return g1;case 35676:return x1;case 5124:case 35670:return _1;case 35667:case 35671:return y1;case 35668:case 35672:return v1;case 35669:case 35673:return M1;case 5125:return b1;case 36294:return S1;case 36295:return T1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return A1;case 35680:case 36300:case 36308:case 36293:return C1;case 36289:case 36303:case 36311:case 36292:return R1}}var Xl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=h1(e.type)}},ql=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=I1(e.type)}},Yl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Wl=/(\w+)(\])?(\[|\.)?/g;function Vu(i,t){i.seq.push(t),i.map[t.id]=t}function P1(i,t,e){let n=i.name,s=n.length;for(Wl.lastIndex=0;;){let r=Wl.exec(n),o=Wl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Vu(e,c===void 0?new Xl(a,i,t):new ql(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Yl(a),Vu(e,f)),e=f}}}var vr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);P1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Gu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var L1=37297,D1=0;function U1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Hu=new Me;function N1(i){Re._getMatrix(Hu,Re.workingColorSpace,i);let t=`mat3( ${Hu.elements.map(e=>e.toFixed(4))} )`;switch(Re.getTransfer(i)){case Br:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+U1(i.getShaderSource(t),a)}else return r}function F1(i,t){let e=N1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function B1(i,t){let e;switch(t){case iu:e="Linear";break;case su:e="Reinhard";break;case ru:e="Cineon";break;case ou:e="ACESFilmic";break;case cu:e="AgX";break;case Ca:e="Neutral";break;case au:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gc=new rt;function O1(){Re.getLuminanceCoefficients(gc);let i=gc.x.toFixed(4),t=gc.y.toFixed(4),e=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function k1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function V1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function mo(i){return i!==""}function Xu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var G1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zl(i){return i.replace(G1,W1)}var H1=new Map;function W1(i,t){let e=be[t];if(e===void 0){let n=H1.get(t);if(n!==void 0)e=be[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Zl(e)}var X1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yu(i){return i.replace(X1,q1)}function q1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Y1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===xl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ya?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===yi&&(t="SHADOWMAP_TYPE_VSM"),t}function Z1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Es:case As:t="ENVMAP_TYPE_CUBE";break;case co:t="ENVMAP_TYPE_CUBE_UV";break}return t}function J1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===As&&(t="ENVMAP_MODE_REFRACTION"),t}function $1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Aa:t="ENVMAP_BLENDING_MULTIPLY";break;case eu:t="ENVMAP_BLENDING_MIX";break;case nu:t="ENVMAP_BLENDING_ADD";break}return t}function K1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function j1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Y1(e),c=Z1(e),h=J1(e),f=$1(e),u=K1(e),d=z1(e),p=k1(r),y,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(mo).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(mo).join(`
`),g.length>0&&(g+=`
`)):(y=[Zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),g=[Zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?be.tonemapping_pars_fragment:"",e.toneMapping!==Vi?B1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,F1("linearToOutputTexel",e.outputColorSpace),O1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mo).join(`
`)),o=Zl(o),o=Xu(o,e),o=qu(o,e),a=Zl(a),a=Xu(a,e),a=qu(a,e),o=Yu(o),a=Yu(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===Pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let C=m+y+o,x=m+g+a,b,R,_,v=e.index0AttributeName===void 0&&!e.morphTargets&&window.valleyPrep?.take?.(s,C,x);v?[b,R,_]=v:(b=s.createProgram(),R=Gu(s,s.VERTEX_SHADER,C),_=Gu(s,s.FRAGMENT_SHADER,x),s.attachShader(b,R),s.attachShader(b,_),e.index0AttributeName!==void 0?s.bindAttribLocation(b,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b));function I(F){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(b)||"",X=s.getShaderInfoLog(R)||"",H=s.getShaderInfoLog(_)||"",K=k.trim(),Z=X.trim(),q=H.trim(),at=!0,_t=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(at=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,R,_);else{let dt=Wu(s,R,"vertex"),Ht=Wu(s,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+K+`
`+dt+`
`+Ht)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(Z===""||q==="")&&(_t=!1);_t&&(F.diagnostics={runnable:at,programLog:K,vertexShader:{log:Z,prefix:y},fragmentShader:{log:q,prefix:g}})}s.deleteShader(R),s.deleteShader(_),T=new vr(s,b),M=V1(s,b)}let T;this.getUniforms=function(){return T===void 0&&I(this),T};let M;this.getAttributes=function(){return M===void 0&&I(this),M};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(b,L1)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=D1++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=R,this.fragmentShader=_,this}var Q1=0,Jl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $l(t),e.set(t,n)),n}},$l=class{constructor(t){this.id=Q1++,this.code=t,this.usedTimes=0}};function tg(i,t,e,n,s,r,o){let a=new ir,l=new Jl,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(T){return c.add(T),T===0?"uv":`uv${T}`}function g(T,M,L,F,k){let X=F.fog,H=k.geometry,K=T.isMeshStandardMaterial?F.environment:null,Z=(T.isMeshStandardMaterial?e:t).get(T.envMap||K),q=Z&&Z.mapping===co?Z.image.height:null,at=p[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));let _t=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,dt=_t!==void 0?_t.length:0,Ht=0;H.morphAttributes.position!==void 0&&(Ht=1),H.morphAttributes.normal!==void 0&&(Ht=2),H.morphAttributes.color!==void 0&&(Ht=3);let Zt,Kt,$t,Mt;if(at){let fe=Si[at];Zt=fe.vertexShader,Kt=fe.fragmentShader}else Zt=T.vertexShader,Kt=T.fragmentShader,l.update(T),$t=l.getVertexShaderID(T),Mt=l.getFragmentShaderID(T);let pt=i.getRenderTarget(),Bt=i.state.buffers.depth.getReversed(),Yt=k.isInstancedMesh===!0,ut=k.isBatchedMesh===!0,B=!!T.map,Y=!!T.matcap,E=!!Z,W=!!T.aoMap,G=!!T.lightMap,ot=!!T.bumpMap,nt=!!T.normalMap,j=!!T.displacementMap,it=!!T.emissiveMap,ft=!!T.metalnessMap,Nt=!!T.roughnessMap,Lt=T.anisotropy>0,D=T.clearcoat>0,w=T.dispersion>0,$=T.iridescence>0,gt=T.sheen>0,Tt=T.transmission>0,bt=Lt&&!!T.anisotropyMap,Xt=D&&!!T.clearcoatMap,zt=D&&!!T.clearcoatNormalMap,Vt=D&&!!T.clearcoatRoughnessMap,kt=$&&!!T.iridescenceMap,Ut=$&&!!T.iridescenceThicknessMap,qt=gt&&!!T.sheenColorMap,se=gt&&!!T.sheenRoughnessMap,te=!!T.specularMap,Q=!!T.specularColorMap,tt=!!T.specularIntensityMap,P=Tt&&!!T.transmissionMap,ht=Tt&&!!T.thicknessMap,mt=!!T.gradientMap,St=!!T.alphaMap,Ct=T.alphaTest>0,yt=!!T.alphaHash,Pt=!!T.extensions,Dt=Vi;T.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(Dt=i.toneMapping);let ne={shaderID:at,shaderType:T.type,shaderName:T.name,vertexShader:Zt,fragmentShader:Kt,defines:T.defines,customVertexShaderID:$t,customFragmentShaderID:Mt,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:ut,batchingColor:ut&&k._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&k.instanceColor!==null,instancingMorph:Yt&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:pt===null?i.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:xs,alphaToCoverage:!!T.alphaToCoverage,map:B,matcap:Y,envMap:E,envMapMode:E&&Z.mapping,envMapCubeUVHeight:q,aoMap:W,lightMap:G,bumpMap:ot,normalMap:nt,displacementMap:u&&j,emissiveMap:it,normalMapObjectSpace:nt&&T.normalMapType===fu,normalMapTangentSpace:nt&&T.normalMapType===fc,metalnessMap:ft,roughnessMap:Nt,anisotropy:Lt,anisotropyMap:bt,clearcoat:D,clearcoatMap:Xt,clearcoatNormalMap:zt,clearcoatRoughnessMap:Vt,dispersion:w,iridescence:$,iridescenceMap:kt,iridescenceThicknessMap:Ut,sheen:gt,sheenColorMap:qt,sheenRoughnessMap:se,specularMap:te,specularColorMap:Q,specularIntensityMap:tt,transmission:Tt,transmissionMap:P,thicknessMap:ht,gradientMap:mt,opaque:T.transparent===!1&&T.blending===ms&&T.alphaToCoverage===!1,alphaMap:St,alphaTest:Ct,alphaHash:yt,combine:T.combine,mapUv:B&&y(T.map.channel),aoMapUv:W&&y(T.aoMap.channel),lightMapUv:G&&y(T.lightMap.channel),bumpMapUv:ot&&y(T.bumpMap.channel),normalMapUv:nt&&y(T.normalMap.channel),displacementMapUv:j&&y(T.displacementMap.channel),emissiveMapUv:it&&y(T.emissiveMap.channel),metalnessMapUv:ft&&y(T.metalnessMap.channel),roughnessMapUv:Nt&&y(T.roughnessMap.channel),anisotropyMapUv:bt&&y(T.anisotropyMap.channel),clearcoatMapUv:Xt&&y(T.clearcoatMap.channel),clearcoatNormalMapUv:zt&&y(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Vt&&y(T.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&y(T.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&y(T.iridescenceThicknessMap.channel),sheenColorMapUv:qt&&y(T.sheenColorMap.channel),sheenRoughnessMapUv:se&&y(T.sheenRoughnessMap.channel),specularMapUv:te&&y(T.specularMap.channel),specularColorMapUv:Q&&y(T.specularColorMap.channel),specularIntensityMapUv:tt&&y(T.specularIntensityMap.channel),transmissionMapUv:P&&y(T.transmissionMap.channel),thicknessMapUv:ht&&y(T.thicknessMap.channel),alphaMapUv:St&&y(T.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(nt||Lt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!H.attributes.uv&&(B||St),fog:!!X,useFog:T.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Bt,skinning:k.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:Ht,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Dt,decodeVideoTexture:B&&T.map.isVideoTexture===!0&&Re.getTransfer(T.map.colorSpace)===Ue,decodeVideoTextureEmissive:it&&T.emissiveMap.isVideoTexture===!0&&Re.getTransfer(T.emissiveMap.colorSpace)===Ue,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===ke,flipSided:T.side===ln,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Pt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&T.extensions.multiDraw===!0||ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return ne.vertexUv1s=c.has(1),ne.vertexUv2s=c.has(2),ne.vertexUv3s=c.has(3),c.clear(),ne}function m(T){let M=[];if(T.shaderID?M.push(T.shaderID):(M.push(T.customVertexShaderID),M.push(T.customFragmentShaderID)),T.defines!==void 0)for(let L in T.defines)M.push(L),M.push(T.defines[L]);return T.isRawShaderMaterial===!1&&(C(M,T),x(M,T),M.push(i.outputColorSpace)),M.push(T.customProgramCacheKey),M.join()}function C(T,M){T.push(M.precision),T.push(M.outputColorSpace),T.push(M.envMapMode),T.push(M.envMapCubeUVHeight),T.push(M.mapUv),T.push(M.alphaMapUv),T.push(M.lightMapUv),T.push(M.aoMapUv),T.push(M.bumpMapUv),T.push(M.normalMapUv),T.push(M.displacementMapUv),T.push(M.emissiveMapUv),T.push(M.metalnessMapUv),T.push(M.roughnessMapUv),T.push(M.anisotropyMapUv),T.push(M.clearcoatMapUv),T.push(M.clearcoatNormalMapUv),T.push(M.clearcoatRoughnessMapUv),T.push(M.iridescenceMapUv),T.push(M.iridescenceThicknessMapUv),T.push(M.sheenColorMapUv),T.push(M.sheenRoughnessMapUv),T.push(M.specularMapUv),T.push(M.specularColorMapUv),T.push(M.specularIntensityMapUv),T.push(M.transmissionMapUv),T.push(M.thicknessMapUv),T.push(M.combine),T.push(M.fogExp2),T.push(M.sizeAttenuation),T.push(M.morphTargetsCount),T.push(M.morphAttributeCount),T.push(M.numDirLights),T.push(M.numPointLights),T.push(M.numSpotLights),T.push(M.numSpotLightMaps),T.push(M.numHemiLights),T.push(M.numRectAreaLights),T.push(M.numDirLightShadows),T.push(M.numPointLightShadows),T.push(M.numSpotLightShadows),T.push(M.numSpotLightShadowsWithMaps),T.push(M.numLightProbes),T.push(M.shadowMapType),T.push(M.toneMapping),T.push(M.numClippingPlanes),T.push(M.numClipIntersection),T.push(M.depthPacking)}function x(T,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),T.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),T.push(a.mask)}function b(T){let M=p[T.type],L;if(M){let F=Si[M];L=Su.clone(F.uniforms)}else L=T.uniforms;return L}function R(T,M){let L;for(let F=0,k=h.length;F<k;F++){let X=h[F];if(X.cacheKey===M){L=X,++L.usedTimes;break}}return L===void 0&&(L=new j1(i,M,T,r),h.push(L)),L}function _(T){if(--T.usedTimes===0){let M=h.indexOf(T);h[M]=h[h.length-1],h.pop(),T.destroy()}}function v(T){l.remove(T)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:b,acquireProgram:R,releaseProgram:_,releaseShaderCache:v,programs:h,dispose:I}}function eg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ng(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ju(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $u(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,d,p,y,g){let m=i[t];return m===void 0?(m={id:f.id,object:f,geometry:u,material:d,groupOrder:p,renderOrder:f.renderOrder,z:y,group:g},i[t]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=d,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=y,m.group=g),t++,m}function a(f,u,d,p,y,g){let m=o(f,u,d,p,y,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(f,u,d,p,y,g){let m=o(f,u,d,p,y,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(f,u){e.length>1&&e.sort(f||ng),n.length>1&&n.sort(u||Ju),s.length>1&&s.sort(u||Ju)}function h(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function ig(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new $u,i.set(n,[o])):s>=r.length?(o=new $u,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function sg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new rt,color:new ue};break;case"SpotLight":e={position:new rt,direction:new rt,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new rt,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new rt,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new rt,halfWidth:new rt,halfHeight:new rt};break}return i[t.id]=e,e}}}function rg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var og=0;function ag(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function cg(i){let t=new sg,e=rg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new rt);let s=new rt,r=new Ie,o=new Ie;function a(c){let h=0,f=0,u=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,p=0,y=0,g=0,m=0,C=0,x=0,b=0,R=0,_=0,v=0;c.sort(ag);for(let T=0,M=c.length;T<M;T++){let L=c[T],F=L.color,k=L.intensity,X=L.distance,H=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=F.r*k,f+=F.g*k,u+=F.b*k;else if(L.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(L.sh.coefficients[K],k);v++}else if(L.isDirectionalLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Z=L.shadow,q=e.get(L);q.shadowIntensity=Z.intensity,q.shadowBias=Z.bias,q.shadowNormalBias=Z.normalBias,q.shadowRadius=Z.radius,q.shadowMapSize=Z.mapSize,n.directionalShadow[d]=q,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=L.shadow.matrix,C++}n.directional[d]=K,d++}else if(L.isSpotLight){let K=t.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy(F).multiplyScalar(k),K.distance=X,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,n.spot[y]=K;let Z=L.shadow;if(L.map&&(n.spotLightMap[R]=L.map,R++,Z.updateMatrices(L),L.castShadow&&_++),n.spotLightMatrix[y]=Z.matrix,L.castShadow){let q=e.get(L);q.shadowIntensity=Z.intensity,q.shadowBias=Z.bias,q.shadowNormalBias=Z.normalBias,q.shadowRadius=Z.radius,q.shadowMapSize=Z.mapSize,n.spotShadow[y]=q,n.spotShadowMap[y]=H,b++}y++}else if(L.isRectAreaLight){let K=t.get(L);K.color.copy(F).multiplyScalar(k),K.halfWidth.set(L.width*.5,0,0),K.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=K,g++}else if(L.isPointLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){let Z=L.shadow,q=e.get(L);q.shadowIntensity=Z.intensity,q.shadowBias=Z.bias,q.shadowNormalBias=Z.normalBias,q.shadowRadius=Z.radius,q.shadowMapSize=Z.mapSize,q.shadowCameraNear=Z.camera.near,q.shadowCameraFar=Z.camera.far,n.pointShadow[p]=q,n.pointShadowMap[p]=H,n.pointShadowMatrix[p]=L.shadow.matrix,x++}n.point[p]=K,p++}else if(L.isHemisphereLight){let K=t.get(L);K.skyColor.copy(L.color).multiplyScalar(k),K.groundColor.copy(L.groundColor).multiplyScalar(k),n.hemi[m]=K,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let I=n.hash;(I.directionalLength!==d||I.pointLength!==p||I.spotLength!==y||I.rectAreaLength!==g||I.hemiLength!==m||I.numDirectionalShadows!==C||I.numPointShadows!==x||I.numSpotShadows!==b||I.numSpotMaps!==R||I.numLightProbes!==v)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=C,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=b+R-_,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=v,I.directionalLength=d,I.pointLength=p,I.spotLength=y,I.rectAreaLength=g,I.hemiLength=m,I.numDirectionalShadows=C,I.numPointShadows=x,I.numSpotShadows=b,I.numSpotMaps=R,I.numLightProbes=v,n.version=og++)}function l(c,h){let f=0,u=0,d=0,p=0,y=0,g=h.matrixWorldInverse;for(let m=0,C=c.length;m<C;m++){let x=c[m];if(x.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(x.isSpotLight){let b=n.spot[d];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),d++}else if(x.isRectAreaLight){let b=n.rectArea[p];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),p++}else if(x.isPointLight){let b=n.point[u];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(g),u++}else if(x.isHemisphereLight){let b=n.hemi[y];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(g),y++}}}return{setup:a,setupView:l,state:n}}function Ku(i){let t=new cg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function lg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ku(i),t.set(s,[a])):r>=o.length?(a=new Ku(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var hg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ug=`uniform sampler2D shadow_pass;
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
}`;function fg(i,t,e){let n=new Oi,s=new Jt,r=new Jt,o=new De,a=new oa({depthPacking:uu}),l=new aa,c={},h=e.maxTextureSize,f={[Ni]:ln,[ln]:Ni,[ke]:ke},u=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:hg,fragmentShader:ug}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ce;p.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ne(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xl;let m=this.type;this.render=function(_,v,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;let T=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ki),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=m!==yi&&this.type===yi,X=m===yi&&this.type!==yi;for(let H=0,K=_.length;H<K;H++){let Z=_[H],q=Z.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let at=q.getFrameExtents();if(s.multiply(at),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,q.mapSize.y=r.y)),q.map===null||k===!0||X===!0){let dt=this.type!==yi?{minFilter:Cn,magFilter:Cn}:{};q.map!==null&&q.map.dispose(),q.map=new Jn(s.x,s.y,dt),q.map.texture.name=Z.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();let _t=q.getViewportCount();for(let dt=0;dt<_t;dt++){let Ht=q.getViewport(dt);o.set(r.x*Ht.x,r.y*Ht.y,r.x*Ht.z,r.y*Ht.w),F.viewport(o),q.updateMatrices(Z,dt),n=q.getFrustum(),b(v,I,q.camera,Z,this.type)}q.isPointLightShadow!==!0&&this.type===yi&&C(q,I),q.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(T,M,L)};function C(_,v){let I=t.update(y);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Jn(s.x,s.y)),u.uniforms.shadow_pass.value=_.map.texture,u.uniforms.resolution.value=_.mapSize,u.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(v,null,I,u,y,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(v,null,I,d,y,null)}function x(_,v,I,T){let M=null,L=I.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(L!==void 0)M=L;else if(M=I.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let F=M.uuid,k=v.uuid,X=c[F];X===void 0&&(X={},c[F]=X);let H=X[k];H===void 0&&(H=M.clone(),X[k]=H,v.addEventListener("dispose",R)),M=H}if(M.visible=v.visible,M.wireframe=v.wireframe,T===yi?M.side=v.shadowSide!==null?v.shadowSide:v.side:M.side=v.shadowSide!==null?v.shadowSide:f[v.side],M.alphaMap=v.alphaMap,M.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,M.map=v.map,M.clipShadows=v.clipShadows,M.clippingPlanes=v.clippingPlanes,M.clipIntersection=v.clipIntersection,M.displacementMap=v.displacementMap,M.displacementScale=v.displacementScale,M.displacementBias=v.displacementBias,M.wireframeLinewidth=v.wireframeLinewidth,M.linewidth=v.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=i.properties.get(M);F.light=I}return M}function b(_,v,I,T,M){if(_.visible===!1)return;if(_.layers.test(v.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&M===yi)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,_.matrixWorld);let k=t.update(_),X=_.material;if(Array.isArray(X)){let H=k.groups;for(let K=0,Z=H.length;K<Z;K++){let q=H[K],at=X[q.materialIndex];if(at&&at.visible){let _t=x(_,at,T,M);_.onBeforeShadow(i,_,v,I,k,_t,q),i.renderBufferDirect(I,null,k,_t,_,q),_.onAfterShadow(i,_,v,I,k,_t,q)}}}else if(X.visible){let H=x(_,X,T,M);_.onBeforeShadow(i,_,v,I,k,H,null),i.renderBufferDirect(I,null,k,H,_,null),_.onAfterShadow(i,_,v,I,k,H,null)}}let F=_.children;for(let k=0,X=F.length;k<X;k++)b(F[k],v,I,T,M)}function R(_){_.target.removeEventListener("dispose",R);for(let I in c){let T=c[I],M=_.target.uuid;M in T&&(T[M].dispose(),delete T[M])}}}var dg={[va]:Ma,[ba]:wa,[Sa]:Ea,[gs]:Ta,[Ma]:va,[wa]:ba,[Ea]:Sa,[Ta]:gs};function pg(i,t){function e(){let P=!1,ht=new De,mt=null,St=new De(0,0,0,0);return{setMask:function(Ct){mt!==Ct&&!P&&(i.colorMask(Ct,Ct,Ct,Ct),mt=Ct)},setLocked:function(Ct){P=Ct},setClear:function(Ct,yt,Pt,Dt,ne){ne===!0&&(Ct*=Dt,yt*=Dt,Pt*=Dt),ht.set(Ct,yt,Pt,Dt),St.equals(ht)===!1&&(i.clearColor(Ct,yt,Pt,Dt),St.copy(ht))},reset:function(){P=!1,mt=null,St.set(-1,0,0,0)}}}function n(){let P=!1,ht=!1,mt=null,St=null,Ct=null;return{setReversed:function(yt){if(ht!==yt){let Pt=t.get("EXT_clip_control");yt?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),ht=yt;let Dt=Ct;Ct=null,this.setClear(Dt)}},getReversed:function(){return ht},setTest:function(yt){yt?pt(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(yt){mt!==yt&&!P&&(i.depthMask(yt),mt=yt)},setFunc:function(yt){if(ht&&(yt=dg[yt]),St!==yt){switch(yt){case va:i.depthFunc(i.NEVER);break;case Ma:i.depthFunc(i.ALWAYS);break;case ba:i.depthFunc(i.LESS);break;case gs:i.depthFunc(i.LEQUAL);break;case Sa:i.depthFunc(i.EQUAL);break;case Ta:i.depthFunc(i.GEQUAL);break;case wa:i.depthFunc(i.GREATER);break;case Ea:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=yt}},setLocked:function(yt){P=yt},setClear:function(yt){Ct!==yt&&(ht&&(yt=1-yt),i.clearDepth(yt),Ct=yt)},reset:function(){P=!1,mt=null,St=null,Ct=null,ht=!1}}}function s(){let P=!1,ht=null,mt=null,St=null,Ct=null,yt=null,Pt=null,Dt=null,ne=null;return{setTest:function(fe){P||(fe?pt(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(fe){ht!==fe&&!P&&(i.stencilMask(fe),ht=fe)},setFunc:function(fe,Se,Pe){(mt!==fe||St!==Se||Ct!==Pe)&&(i.stencilFunc(fe,Se,Pe),mt=fe,St=Se,Ct=Pe)},setOp:function(fe,Se,Pe){(yt!==fe||Pt!==Se||Dt!==Pe)&&(i.stencilOp(fe,Se,Pe),yt=fe,Pt=Se,Dt=Pe)},setLocked:function(fe){P=fe},setClear:function(fe){ne!==fe&&(i.clearStencil(fe),ne=fe)},reset:function(){P=!1,ht=null,mt=null,St=null,Ct=null,yt=null,Pt=null,Dt=null,ne=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],p=null,y=!1,g=null,m=null,C=null,x=null,b=null,R=null,_=null,v=new ue(0,0,0),I=0,T=!1,M=null,L=null,F=null,k=null,X=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,Z=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(q)[1]),K=Z>=1):q.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),K=Z>=2);let at=null,_t={},dt=i.getParameter(i.SCISSOR_BOX),Ht=i.getParameter(i.VIEWPORT),Zt=new De().fromArray(dt),Kt=new De().fromArray(Ht);function $t(P,ht,mt,St){let Ct=new Uint8Array(4),yt=i.createTexture();i.bindTexture(P,yt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<mt;Pt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(ht+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return yt}let Mt={};Mt[i.TEXTURE_2D]=$t(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=$t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=$t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=$t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(i.DEPTH_TEST),o.setFunc(gs),ot(!1),nt(gl),pt(i.CULL_FACE),W(ki);function pt(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Bt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Yt(P,ht){return f[P]!==ht?(i.bindFramebuffer(P,ht),f[P]=ht,P===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ht),P===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function ut(P,ht){let mt=d,St=!1;if(P){mt=u.get(ht),mt===void 0&&(mt=[],u.set(ht,mt));let Ct=P.textures;if(mt.length!==Ct.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Pt=Ct.length;yt<Pt;yt++)mt[yt]=i.COLOR_ATTACHMENT0+yt;mt.length=Ct.length,St=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,St=!0);St&&i.drawBuffers(mt)}function B(P){return p!==P?(i.useProgram(P),p=P,!0):!1}let Y={[es]:i.FUNC_ADD,[Oh]:i.FUNC_SUBTRACT,[zh]:i.FUNC_REVERSE_SUBTRACT};Y[kh]=i.MIN,Y[Vh]=i.MAX;let E={[Gh]:i.ZERO,[Hh]:i.ONE,[Wh]:i.SRC_COLOR,[Yo]:i.SRC_ALPHA,[$h]:i.SRC_ALPHA_SATURATE,[Zh]:i.DST_COLOR,[qh]:i.DST_ALPHA,[Xh]:i.ONE_MINUS_SRC_COLOR,[Zo]:i.ONE_MINUS_SRC_ALPHA,[Jh]:i.ONE_MINUS_DST_COLOR,[Yh]:i.ONE_MINUS_DST_ALPHA,[Kh]:i.CONSTANT_COLOR,[jh]:i.ONE_MINUS_CONSTANT_COLOR,[Qh]:i.CONSTANT_ALPHA,[tu]:i.ONE_MINUS_CONSTANT_ALPHA};function W(P,ht,mt,St,Ct,yt,Pt,Dt,ne,fe){if(P===ki){y===!0&&(Bt(i.BLEND),y=!1);return}if(y===!1&&(pt(i.BLEND),y=!0),P!==Bh){if(P!==g||fe!==T){if((m!==es||b!==es)&&(i.blendEquation(i.FUNC_ADD),m=es,b=es),fe)switch(P){case ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _l:i.blendFunc(i.ONE,i.ONE);break;case yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _l:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case yl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}C=null,x=null,R=null,_=null,v.set(0,0,0),I=0,g=P,T=fe}return}Ct=Ct||ht,yt=yt||mt,Pt=Pt||St,(ht!==m||Ct!==b)&&(i.blendEquationSeparate(Y[ht],Y[Ct]),m=ht,b=Ct),(mt!==C||St!==x||yt!==R||Pt!==_)&&(i.blendFuncSeparate(E[mt],E[St],E[yt],E[Pt]),C=mt,x=St,R=yt,_=Pt),(Dt.equals(v)===!1||ne!==I)&&(i.blendColor(Dt.r,Dt.g,Dt.b,ne),v.copy(Dt),I=ne),g=P,T=!1}function G(P,ht){P.side===ke?Bt(i.CULL_FACE):pt(i.CULL_FACE);let mt=P.side===ln;ht&&(mt=!mt),ot(mt),P.blending===ms&&P.transparent===!1?W(ki):W(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let St=P.stencilWrite;a.setTest(St),St&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),it(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(P){M!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),M=P)}function nt(P){P!==Nh?(pt(i.CULL_FACE),P!==L&&(P===gl?i.cullFace(i.BACK):P===Fh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),L=P}function j(P){P!==F&&(K&&i.lineWidth(P),F=P)}function it(P,ht,mt){P?(pt(i.POLYGON_OFFSET_FILL),(k!==ht||X!==mt)&&(i.polygonOffset(ht,mt),k=ht,X=mt)):Bt(i.POLYGON_OFFSET_FILL)}function ft(P){P?pt(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function Nt(P){P===void 0&&(P=i.TEXTURE0+H-1),at!==P&&(i.activeTexture(P),at=P)}function Lt(P,ht,mt){mt===void 0&&(at===null?mt=i.TEXTURE0+H-1:mt=at);let St=_t[mt];St===void 0&&(St={type:void 0,texture:void 0},_t[mt]=St),(St.type!==P||St.texture!==ht)&&(at!==mt&&(i.activeTexture(mt),at=mt),i.bindTexture(P,ht||Mt[P]),St.type=P,St.texture=ht)}function D(){let P=_t[at];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function $(){try{i.compressedTexImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function gt(){try{i.texSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Tt(){try{i.texSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function bt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function zt(){try{i.texStorage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Vt(){try{i.texStorage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function kt(){try{i.texImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ut(){try{i.texImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function qt(P){Zt.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Zt.copy(P))}function se(P){Kt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Kt.copy(P))}function te(P,ht){let mt=c.get(ht);mt===void 0&&(mt=new WeakMap,c.set(ht,mt));let St=mt.get(P);St===void 0&&(St=i.getUniformBlockIndex(ht,P.name),mt.set(P,St))}function Q(P,ht){let St=c.get(ht).get(P);l.get(ht)!==St&&(i.uniformBlockBinding(ht,St,P.__bindingPointIndex),l.set(ht,St))}function tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},at=null,_t={},f={},u=new WeakMap,d=[],p=null,y=!1,g=null,m=null,C=null,x=null,b=null,R=null,_=null,v=new ue(0,0,0),I=0,T=!1,M=null,L=null,F=null,k=null,X=null,Zt.set(0,0,i.canvas.width,i.canvas.height),Kt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:Bt,bindFramebuffer:Yt,drawBuffers:ut,useProgram:B,setBlending:W,setMaterial:G,setFlipSided:ot,setCullFace:nt,setLineWidth:j,setPolygonOffset:it,setScissorTest:ft,activeTexture:Nt,bindTexture:Lt,unbindTexture:D,compressedTexImage2D:w,compressedTexImage3D:$,texImage2D:kt,texImage3D:Ut,updateUBOMapping:te,uniformBlockBinding:Q,texStorage2D:zt,texStorage3D:Vt,texSubImage2D:gt,texSubImage3D:Tt,compressedTexSubImage2D:bt,compressedTexSubImage3D:Xt,scissor:qt,viewport:se,reset:tt}}function mg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(D,w){return d?new OffscreenCanvas(D,w):zr("canvas")}function y(D,w,$){let gt=1,Tt=Lt(D);if((Tt.width>$||Tt.height>$)&&(gt=$/Math.max(Tt.width,Tt.height)),gt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let bt=Math.floor(gt*Tt.width),Xt=Math.floor(gt*Tt.height);f===void 0&&(f=p(bt,Xt));let zt=w?p(bt,Xt):f;return zt.width=bt,zt.height=Xt,zt.getContext("2d").drawImage(D,0,0,bt,Xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Tt.width+"x"+Tt.height+") to ("+bt+"x"+Xt+")."),zt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Tt.width+"x"+Tt.height+")."),D;return D}function g(D){return D.generateMipmaps}function m(D){i.generateMipmap(D)}function C(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(D,w,$,gt,Tt=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let bt=w;if(w===i.RED&&($===i.FLOAT&&(bt=i.R32F),$===i.HALF_FLOAT&&(bt=i.R16F),$===i.UNSIGNED_BYTE&&(bt=i.R8)),w===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(bt=i.R8UI),$===i.UNSIGNED_SHORT&&(bt=i.R16UI),$===i.UNSIGNED_INT&&(bt=i.R32UI),$===i.BYTE&&(bt=i.R8I),$===i.SHORT&&(bt=i.R16I),$===i.INT&&(bt=i.R32I)),w===i.RG&&($===i.FLOAT&&(bt=i.RG32F),$===i.HALF_FLOAT&&(bt=i.RG16F),$===i.UNSIGNED_BYTE&&(bt=i.RG8)),w===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(bt=i.RG8UI),$===i.UNSIGNED_SHORT&&(bt=i.RG16UI),$===i.UNSIGNED_INT&&(bt=i.RG32UI),$===i.BYTE&&(bt=i.RG8I),$===i.SHORT&&(bt=i.RG16I),$===i.INT&&(bt=i.RG32I)),w===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(bt=i.RGB8UI),$===i.UNSIGNED_SHORT&&(bt=i.RGB16UI),$===i.UNSIGNED_INT&&(bt=i.RGB32UI),$===i.BYTE&&(bt=i.RGB8I),$===i.SHORT&&(bt=i.RGB16I),$===i.INT&&(bt=i.RGB32I)),w===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(bt=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(bt=i.RGBA16UI),$===i.UNSIGNED_INT&&(bt=i.RGBA32UI),$===i.BYTE&&(bt=i.RGBA8I),$===i.SHORT&&(bt=i.RGBA16I),$===i.INT&&(bt=i.RGBA32I)),w===i.RGB&&($===i.UNSIGNED_INT_5_9_9_9_REV&&(bt=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(bt=i.R11F_G11F_B10F)),w===i.RGBA){let Xt=Tt?Br:Re.getTransfer(gt);$===i.FLOAT&&(bt=i.RGBA32F),$===i.HALF_FLOAT&&(bt=i.RGBA16F),$===i.UNSIGNED_BYTE&&(bt=Xt===Ue?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(bt=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(bt=i.RGB5_A1)}return(bt===i.R16F||bt===i.R32F||bt===i.RG16F||bt===i.RG32F||bt===i.RGBA16F||bt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),bt}function b(D,w){let $;return D?w===null||w===Mi||w===gr?$=i.DEPTH24_STENCIL8:w===bi?$=i.DEPTH32F_STENCIL8:w===mr&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Mi||w===gr?$=i.DEPTH_COMPONENT24:w===bi?$=i.DEPTH_COMPONENT32F:w===mr&&($=i.DEPTH_COMPONENT16),$}function R(D,w){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==Cn&&D.minFilter!==kn?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function _(D){let w=D.target;w.removeEventListener("dispose",_),I(w),w.isVideoTexture&&h.delete(w)}function v(D){let w=D.target;w.removeEventListener("dispose",v),M(w)}function I(D){let w=n.get(D);if(w.__webglInit===void 0)return;let $=D.source,gt=u.get($);if(gt){let Tt=gt[w.__cacheKey];Tt.usedTimes--,Tt.usedTimes===0&&T(D),Object.keys(gt).length===0&&u.delete($)}n.remove(D)}function T(D){let w=n.get(D);i.deleteTexture(w.__webglTexture);let $=D.source,gt=u.get($);delete gt[w.__cacheKey],o.memory.textures--}function M(D){let w=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(w.__webglFramebuffer[gt]))for(let Tt=0;Tt<w.__webglFramebuffer[gt].length;Tt++)i.deleteFramebuffer(w.__webglFramebuffer[gt][Tt]);else i.deleteFramebuffer(w.__webglFramebuffer[gt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[gt])}else{if(Array.isArray(w.__webglFramebuffer))for(let gt=0;gt<w.__webglFramebuffer.length;gt++)i.deleteFramebuffer(w.__webglFramebuffer[gt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let gt=0;gt<w.__webglColorRenderbuffer.length;gt++)w.__webglColorRenderbuffer[gt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[gt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let $=D.textures;for(let gt=0,Tt=$.length;gt<Tt;gt++){let bt=n.get($[gt]);bt.__webglTexture&&(i.deleteTexture(bt.__webglTexture),o.memory.textures--),n.remove($[gt])}n.remove(D)}let L=0;function F(){L=0}function k(){let D=L;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),L+=1,D}function X(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function H(D,w){let $=n.get(D);if(D.isVideoTexture&&ft(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&$.__version!==D.version){let gt=D.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Mt($,D,w);return}}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+w)}function K(D,w){let $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){Mt($,D,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+w)}function Z(D,w){let $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){Mt($,D,w);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+w)}function q(D,w){let $=n.get(D);if(D.version>0&&$.__version!==D.version){pt($,D,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+w)}let at={[zn]:i.REPEAT,[ts]:i.CLAMP_TO_EDGE,[Jo]:i.MIRRORED_REPEAT},_t={[Cn]:i.NEAREST,[lu]:i.NEAREST_MIPMAP_NEAREST,[lo]:i.NEAREST_MIPMAP_LINEAR,[kn]:i.LINEAR,[Pa]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},dt={[du]:i.NEVER,[yu]:i.ALWAYS,[pu]:i.LESS,[Il]:i.LEQUAL,[mu]:i.EQUAL,[_u]:i.GEQUAL,[gu]:i.GREATER,[xu]:i.NOTEQUAL};function Ht(D,w){if(w.type===bi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===kn||w.magFilter===Pa||w.magFilter===lo||w.magFilter===vi||w.minFilter===kn||w.minFilter===Pa||w.minFilter===lo||w.minFilter===vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,at[w.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,at[w.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,at[w.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,_t[w.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,_t[w.minFilter]),w.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,dt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Cn||w.minFilter!==lo&&w.minFilter!==vi||w.type===bi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Zt(D,w){let $=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",_));let gt=w.source,Tt=u.get(gt);Tt===void 0&&(Tt={},u.set(gt,Tt));let bt=X(w);if(bt!==D.__cacheKey){Tt[bt]===void 0&&(Tt[bt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),Tt[bt].usedTimes++;let Xt=Tt[D.__cacheKey];Xt!==void 0&&(Tt[D.__cacheKey].usedTimes--,Xt.usedTimes===0&&T(w)),D.__cacheKey=bt,D.__webglTexture=Tt[bt].texture}return $}function Kt(D,w,$){return Math.floor(Math.floor(D/$)/w)}function $t(D,w,$,gt){let bt=D.updateRanges;if(bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,$,gt,w.data);else{bt.sort((Ut,qt)=>Ut.start-qt.start);let Xt=0;for(let Ut=1;Ut<bt.length;Ut++){let qt=bt[Xt],se=bt[Ut],te=qt.start+qt.count,Q=Kt(se.start,w.width,4),tt=Kt(qt.start,w.width,4);se.start<=te+1&&Q===tt&&Kt(se.start+se.count-1,w.width,4)===Q?qt.count=Math.max(qt.count,se.start+se.count-qt.start):(++Xt,bt[Xt]=se)}bt.length=Xt+1;let zt=i.getParameter(i.UNPACK_ROW_LENGTH),Vt=i.getParameter(i.UNPACK_SKIP_PIXELS),kt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Ut=0,qt=bt.length;Ut<qt;Ut++){let se=bt[Ut],te=Math.floor(se.start/4),Q=Math.ceil(se.count/4),tt=te%w.width,P=Math.floor(te/w.width),ht=Q,mt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),i.pixelStorei(i.UNPACK_SKIP_ROWS,P),e.texSubImage2D(i.TEXTURE_2D,0,tt,P,ht,mt,$,gt,w.data)}D.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,zt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Vt),i.pixelStorei(i.UNPACK_SKIP_ROWS,kt)}}function Mt(D,w,$){let gt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(gt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(gt=i.TEXTURE_3D);let Tt=Zt(D,w),bt=w.source;e.bindTexture(gt,D.__webglTexture,i.TEXTURE0+$);let Xt=n.get(bt);if(bt.version!==Xt.__version||Tt===!0){e.activeTexture(i.TEXTURE0+$);let zt=Re.getPrimaries(Re.workingColorSpace),Vt=w.colorSpace===Gi?null:Re.getPrimaries(w.colorSpace),kt=w.colorSpace===Gi||zt===Vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let Ut=y(w.image,!1,s.maxTextureSize);Ut=Nt(w,Ut);let qt=r.convert(w.format,w.colorSpace),se=r.convert(w.type),te=x(w.internalFormat,qt,se,w.colorSpace,w.isVideoTexture);Ht(gt,w);let Q,tt=w.mipmaps,P=w.isVideoTexture!==!0,ht=Xt.__version===void 0||Tt===!0,mt=bt.dataReady,St=R(w,Ut);if(w.isDepthTexture)te=b(w.format===xr,w.type),ht&&(P?e.texStorage2D(i.TEXTURE_2D,1,te,Ut.width,Ut.height):e.texImage2D(i.TEXTURE_2D,0,te,Ut.width,Ut.height,0,qt,se,null));else if(w.isDataTexture)if(tt.length>0){P&&ht&&e.texStorage2D(i.TEXTURE_2D,St,te,tt[0].width,tt[0].height);for(let Ct=0,yt=tt.length;Ct<yt;Ct++)Q=tt[Ct],P?mt&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,Q.width,Q.height,qt,se,Q.data):e.texImage2D(i.TEXTURE_2D,Ct,te,Q.width,Q.height,0,qt,se,Q.data);w.generateMipmaps=!1}else P?(ht&&e.texStorage2D(i.TEXTURE_2D,St,te,Ut.width,Ut.height),mt&&$t(w,Ut,qt,se)):e.texImage2D(i.TEXTURE_2D,0,te,Ut.width,Ut.height,0,qt,se,Ut.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){P&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,te,tt[0].width,tt[0].height,Ut.depth);for(let Ct=0,yt=tt.length;Ct<yt;Ct++)if(Q=tt[Ct],w.format!==ti)if(qt!==null)if(P){if(mt)if(w.layerUpdates.size>0){let Pt=Ol(Q.width,Q.height,w.format,w.type);for(let Dt of w.layerUpdates){let ne=Q.data.subarray(Dt*Pt/Q.data.BYTES_PER_ELEMENT,(Dt+1)*Pt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,Dt,Q.width,Q.height,1,qt,ne)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,0,Q.width,Q.height,Ut.depth,qt,Q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ct,te,Q.width,Q.height,Ut.depth,0,Q.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ct,0,0,0,Q.width,Q.height,Ut.depth,qt,se,Q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ct,te,Q.width,Q.height,Ut.depth,0,qt,se,Q.data)}else{P&&ht&&e.texStorage2D(i.TEXTURE_2D,St,te,tt[0].width,tt[0].height);for(let Ct=0,yt=tt.length;Ct<yt;Ct++)Q=tt[Ct],w.format!==ti?qt!==null?P?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ct,0,0,Q.width,Q.height,qt,Q.data):e.compressedTexImage2D(i.TEXTURE_2D,Ct,te,Q.width,Q.height,0,Q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?mt&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,Q.width,Q.height,qt,se,Q.data):e.texImage2D(i.TEXTURE_2D,Ct,te,Q.width,Q.height,0,qt,se,Q.data)}else if(w.isDataArrayTexture)if(P){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,te,Ut.width,Ut.height,Ut.depth),mt)if(w.layerUpdates.size>0){let Ct=Ol(Ut.width,Ut.height,w.format,w.type);for(let yt of w.layerUpdates){let Pt=Ut.data.subarray(yt*Ct/Ut.data.BYTES_PER_ELEMENT,(yt+1)*Ct/Ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,yt,Ut.width,Ut.height,1,qt,se,Pt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ut.width,Ut.height,Ut.depth,qt,se,Ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,te,Ut.width,Ut.height,Ut.depth,0,qt,se,Ut.data);else if(w.isData3DTexture)P?(ht&&e.texStorage3D(i.TEXTURE_3D,St,te,Ut.width,Ut.height,Ut.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ut.width,Ut.height,Ut.depth,qt,se,Ut.data)):e.texImage3D(i.TEXTURE_3D,0,te,Ut.width,Ut.height,Ut.depth,0,qt,se,Ut.data);else if(w.isFramebufferTexture){if(ht)if(P)e.texStorage2D(i.TEXTURE_2D,St,te,Ut.width,Ut.height);else{let Ct=Ut.width,yt=Ut.height;for(let Pt=0;Pt<St;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,te,Ct,yt,0,qt,se,null),Ct>>=1,yt>>=1}}else if(tt.length>0){if(P&&ht){let Ct=Lt(tt[0]);e.texStorage2D(i.TEXTURE_2D,St,te,Ct.width,Ct.height)}for(let Ct=0,yt=tt.length;Ct<yt;Ct++)Q=tt[Ct],P?mt&&e.texSubImage2D(i.TEXTURE_2D,Ct,0,0,qt,se,Q):e.texImage2D(i.TEXTURE_2D,Ct,te,qt,se,Q);w.generateMipmaps=!1}else if(P){if(ht){let Ct=Lt(Ut);e.texStorage2D(i.TEXTURE_2D,St,te,Ct.width,Ct.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,qt,se,Ut)}else e.texImage2D(i.TEXTURE_2D,0,te,qt,se,Ut);g(w)&&m(gt),Xt.__version=bt.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function pt(D,w,$){if(w.image.length!==6)return;let gt=Zt(D,w),Tt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+$);let bt=n.get(Tt);if(Tt.version!==bt.__version||gt===!0){e.activeTexture(i.TEXTURE0+$);let Xt=Re.getPrimaries(Re.workingColorSpace),zt=w.colorSpace===Gi?null:Re.getPrimaries(w.colorSpace),Vt=w.colorSpace===Gi||Xt===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);let kt=w.isCompressedTexture||w.image[0].isCompressedTexture,Ut=w.image[0]&&w.image[0].isDataTexture,qt=[];for(let yt=0;yt<6;yt++)!kt&&!Ut?qt[yt]=y(w.image[yt],!0,s.maxCubemapSize):qt[yt]=Ut?w.image[yt].image:w.image[yt],qt[yt]=Nt(w,qt[yt]);let se=qt[0],te=r.convert(w.format,w.colorSpace),Q=r.convert(w.type),tt=x(w.internalFormat,te,Q,w.colorSpace),P=w.isVideoTexture!==!0,ht=bt.__version===void 0||gt===!0,mt=Tt.dataReady,St=R(w,se);Ht(i.TEXTURE_CUBE_MAP,w);let Ct;if(kt){P&&ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,St,tt,se.width,se.height);for(let yt=0;yt<6;yt++){Ct=qt[yt].mipmaps;for(let Pt=0;Pt<Ct.length;Pt++){let Dt=Ct[Pt];w.format!==ti?te!==null?P?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Pt,0,0,Dt.width,Dt.height,te,Dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Pt,tt,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Pt,0,0,Dt.width,Dt.height,te,Q,Dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Pt,tt,Dt.width,Dt.height,0,te,Q,Dt.data)}}}else{if(Ct=w.mipmaps,P&&ht){Ct.length>0&&St++;let yt=Lt(qt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,St,tt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(Ut){P?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,qt[yt].width,qt[yt].height,te,Q,qt[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,tt,qt[yt].width,qt[yt].height,0,te,Q,qt[yt].data);for(let Pt=0;Pt<Ct.length;Pt++){let ne=Ct[Pt].image[yt].image;P?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Pt+1,0,0,ne.width,ne.height,te,Q,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Pt+1,tt,ne.width,ne.height,0,te,Q,ne.data)}}else{P?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,te,Q,qt[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,tt,te,Q,qt[yt]);for(let Pt=0;Pt<Ct.length;Pt++){let Dt=Ct[Pt];P?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Pt+1,0,0,te,Q,Dt.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Pt+1,tt,te,Q,Dt.image[yt])}}}g(w)&&m(i.TEXTURE_CUBE_MAP),bt.__version=Tt.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function Bt(D,w,$,gt,Tt,bt){let Xt=r.convert($.format,$.colorSpace),zt=r.convert($.type),Vt=x($.internalFormat,Xt,zt,$.colorSpace),kt=n.get(w),Ut=n.get($);if(Ut.__renderTarget=w,!kt.__hasExternalTextures){let qt=Math.max(1,w.width>>bt),se=Math.max(1,w.height>>bt);Tt===i.TEXTURE_3D||Tt===i.TEXTURE_2D_ARRAY?e.texImage3D(Tt,bt,Vt,qt,se,w.depth,0,Xt,zt,null):e.texImage2D(Tt,bt,Vt,qt,se,0,Xt,zt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),it(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,Tt,Ut.__webglTexture,0,j(w)):(Tt===i.TEXTURE_2D||Tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,gt,Tt,Ut.__webglTexture,bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(D,w,$){if(i.bindRenderbuffer(i.RENDERBUFFER,D),w.depthBuffer){let gt=w.depthTexture,Tt=gt&&gt.isDepthTexture?gt.type:null,bt=b(w.stencilBuffer,Tt),Xt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=j(w);it(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt,bt,w.width,w.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,bt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,bt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Xt,i.RENDERBUFFER,D)}else{let gt=w.textures;for(let Tt=0;Tt<gt.length;Tt++){let bt=gt[Tt],Xt=r.convert(bt.format,bt.colorSpace),zt=r.convert(bt.type),Vt=x(bt.internalFormat,Xt,zt,bt.colorSpace),kt=j(w);$&&it(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,Vt,w.width,w.height):it(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt,Vt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Vt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(D,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let gt=n.get(w.depthTexture);gt.__renderTarget=w,(!gt.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),H(w.depthTexture,0);let Tt=gt.__webglTexture,bt=j(w);if(w.depthTexture.format===js)it(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Tt,0,bt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Tt,0);else if(w.depthTexture.format===xr)it(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Tt,0,bt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Tt,0);else throw new Error("Unknown depthTexture format")}function B(D){let w=n.get(D),$=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let gt=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),gt){let Tt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,gt.removeEventListener("dispose",Tt)};gt.addEventListener("dispose",Tt),w.__depthDisposeCallback=Tt}w.__boundDepthTexture=gt}if(D.depthTexture&&!w.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");let gt=D.texture.mipmaps;gt&&gt.length>0?ut(w.__webglFramebuffer[0],D):ut(w.__webglFramebuffer,D)}else if($){w.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[gt]),w.__webglDepthbuffer[gt]===void 0)w.__webglDepthbuffer[gt]=i.createRenderbuffer(),Yt(w.__webglDepthbuffer[gt],D,!1);else{let Tt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=w.__webglDepthbuffer[gt];i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,bt)}}else{let gt=D.texture.mipmaps;if(gt&&gt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Yt(w.__webglDepthbuffer,D,!1);else{let Tt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,bt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(D,w,$){let gt=n.get(D);w!==void 0&&Bt(gt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&B(D)}function E(D){let w=D.texture,$=n.get(D),gt=n.get(w);D.addEventListener("dispose",v);let Tt=D.textures,bt=D.isWebGLCubeRenderTarget===!0,Xt=Tt.length>1;if(Xt||(gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture()),gt.__version=w.version,o.memory.textures++),bt){$.__webglFramebuffer=[];for(let zt=0;zt<6;zt++)if(w.mipmaps&&w.mipmaps.length>0){$.__webglFramebuffer[zt]=[];for(let Vt=0;Vt<w.mipmaps.length;Vt++)$.__webglFramebuffer[zt][Vt]=i.createFramebuffer()}else $.__webglFramebuffer[zt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){$.__webglFramebuffer=[];for(let zt=0;zt<w.mipmaps.length;zt++)$.__webglFramebuffer[zt]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Xt)for(let zt=0,Vt=Tt.length;zt<Vt;zt++){let kt=n.get(Tt[zt]);kt.__webglTexture===void 0&&(kt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&it(D)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let zt=0;zt<Tt.length;zt++){let Vt=Tt[zt];$.__webglColorRenderbuffer[zt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[zt]);let kt=r.convert(Vt.format,Vt.colorSpace),Ut=r.convert(Vt.type),qt=x(Vt.internalFormat,kt,Ut,Vt.colorSpace,D.isXRRenderTarget===!0),se=j(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,qt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,$.__webglColorRenderbuffer[zt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Yt($.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(bt){e.bindTexture(i.TEXTURE_CUBE_MAP,gt.__webglTexture),Ht(i.TEXTURE_CUBE_MAP,w);for(let zt=0;zt<6;zt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Vt=0;Vt<w.mipmaps.length;Vt++)Bt($.__webglFramebuffer[zt][Vt],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,Vt);else Bt($.__webglFramebuffer[zt],D,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0);g(w)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Xt){for(let zt=0,Vt=Tt.length;zt<Vt;zt++){let kt=Tt[zt],Ut=n.get(kt),qt=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(qt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(qt,Ut.__webglTexture),Ht(qt,kt),Bt($.__webglFramebuffer,D,kt,i.COLOR_ATTACHMENT0+zt,qt,0),g(kt)&&m(qt)}e.unbindTexture()}else{let zt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(zt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(zt,gt.__webglTexture),Ht(zt,w),w.mipmaps&&w.mipmaps.length>0)for(let Vt=0;Vt<w.mipmaps.length;Vt++)Bt($.__webglFramebuffer[Vt],D,w,i.COLOR_ATTACHMENT0,zt,Vt);else Bt($.__webglFramebuffer,D,w,i.COLOR_ATTACHMENT0,zt,0);g(w)&&m(zt),e.unbindTexture()}D.depthBuffer&&B(D)}function W(D){let w=D.textures;for(let $=0,gt=w.length;$<gt;$++){let Tt=w[$];if(g(Tt)){let bt=C(D),Xt=n.get(Tt).__webglTexture;e.bindTexture(bt,Xt),m(bt),e.unbindTexture()}}}let G=[],ot=[];function nt(D){if(D.samples>0){if(it(D)===!1){let w=D.textures,$=D.width,gt=D.height,Tt=i.COLOR_BUFFER_BIT,bt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Xt=n.get(D),zt=w.length>1;if(zt)for(let kt=0;kt<w.length;kt++)e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer);let Vt=D.texture.mipmaps;Vt&&Vt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let kt=0;kt<w.length;kt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Tt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Tt|=i.STENCIL_BUFFER_BIT)),zt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Xt.__webglColorRenderbuffer[kt]);let Ut=n.get(w[kt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ut,0)}i.blitFramebuffer(0,0,$,gt,0,0,$,gt,Tt,i.NEAREST),l===!0&&(G.length=0,ot.length=0,G.push(i.COLOR_ATTACHMENT0+kt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(G.push(bt),ot.push(bt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ot)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,G))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),zt)for(let kt=0;kt<w.length;kt++){e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,Xt.__webglColorRenderbuffer[kt]);let Ut=n.get(w[kt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,Ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Xt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let w=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function j(D){return Math.min(s.maxSamples,D.samples)}function it(D){let w=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ft(D){let w=o.render.frame;h.get(D)!==w&&(h.set(D,w),D.update())}function Nt(D,w){let $=D.colorSpace,gt=D.format,Tt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||$!==xs&&$!==Gi&&(Re.getTransfer($)===Ue?(gt!==ti||Tt!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),w}function Lt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=F,this.setTexture2D=H,this.setTexture2DArray=K,this.setTexture3D=Z,this.setTextureCube=q,this.rebindTextures=Y,this.setupRenderTarget=E,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=B,this.setupFrameBufferTexture=Bt,this.useMultisampledRTT=it}function gg(i,t){function e(n,s=Gi){let r,o=Re.getTransfer(s);if(n===di)return i.UNSIGNED_BYTE;if(n===Da)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ua)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bl)return i.BYTE;if(n===Sl)return i.SHORT;if(n===mr)return i.UNSIGNED_SHORT;if(n===La)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===bi)return i.FLOAT;if(n===rs)return i.HALF_FLOAT;if(n===El)return i.ALPHA;if(n===Al)return i.RGB;if(n===ti)return i.RGBA;if(n===js)return i.DEPTH_COMPONENT;if(n===xr)return i.DEPTH_STENCIL;if(n===Cl)return i.RED;if(n===Na)return i.RED_INTEGER;if(n===Rl)return i.RG;if(n===Fa)return i.RG_INTEGER;if(n===Ba)return i.RGBA_INTEGER;if(n===ho||n===uo||n===fo||n===po)if(o===Ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oa||n===za||n===ka||n===Va)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ga||n===Ha||n===Wa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ga||n===Ha)return o===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wa)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===ja||n===Qa||n===tc||n===ec||n===nc||n===ic||n===sc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xa)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qa)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ya)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Za)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ja)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$a)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ka)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ja)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qa)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ec)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ic)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sc)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rc||n===oc||n===ac)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===rc)return o===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cc||n===lc||n===hc||n===uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var xg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_g=`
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

}`,Kl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Yr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new In({vertexShader:xg,fragmentShader:_g,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jl=class extends Fi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,y=typeof XRWebGLBinding<"u",g=new Kl,m={},C=e.getContextAttributes(),x=null,b=null,R=[],_=[],v=new Jt,I=null,T=new pn;T.viewport=new De;let M=new pn;M.viewport=new De;let L=[T,M],F=new _a,k=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Mt){let pt=R[Mt];return pt===void 0&&(pt=new sr,R[Mt]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(Mt){let pt=R[Mt];return pt===void 0&&(pt=new sr,R[Mt]=pt),pt.getGripSpace()},this.getHand=function(Mt){let pt=R[Mt];return pt===void 0&&(pt=new sr,R[Mt]=pt),pt.getHandSpace()};function H(Mt){let pt=_.indexOf(Mt.inputSource);if(pt===-1)return;let Bt=R[pt];Bt!==void 0&&(Bt.update(Mt.inputSource,Mt.frame,c||o),Bt.dispatchEvent({type:Mt.type,data:Mt.inputSource}))}function K(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",Z);for(let Mt=0;Mt<R.length;Mt++){let pt=_[Mt];pt!==null&&(_[Mt]=null,R[Mt].disconnect(pt))}k=null,X=null,g.reset();for(let Mt in m)delete m[Mt];t.setRenderTarget(x),d=null,u=null,f=null,s=null,b=null,$t.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(v.width,v.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Mt){r=Mt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Mt){a=Mt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Mt){c=Mt},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Mt){if(s=Mt,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",K),s.addEventListener("inputsourceschange",Z),C.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Bt=null,Yt=null,ut=null;C.depth&&(ut=C.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Bt=C.stencil?xr:js,Yt=C.stencil?gr:Mi);let B={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(B),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Jn(u.textureWidth,u.textureHeight,{format:ti,type:di,depthTexture:new ys(u.textureWidth,u.textureHeight,Yt,void 0,void 0,void 0,void 0,void 0,void 0,Bt),stencilBuffer:C.stencil,colorSpace:t.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let Bt={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Bt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Jn(d.framebufferWidth,d.framebufferHeight,{format:ti,type:di,colorSpace:t.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$t.setContext(s),$t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(Mt){for(let pt=0;pt<Mt.removed.length;pt++){let Bt=Mt.removed[pt],Yt=_.indexOf(Bt);Yt>=0&&(_[Yt]=null,R[Yt].disconnect(Bt))}for(let pt=0;pt<Mt.added.length;pt++){let Bt=Mt.added[pt],Yt=_.indexOf(Bt);if(Yt===-1){for(let B=0;B<R.length;B++)if(B>=_.length){_.push(Bt),Yt=B;break}else if(_[B]===null){_[B]=Bt,Yt=B;break}if(Yt===-1)break}let ut=R[Yt];ut&&ut.connect(Bt)}}let q=new rt,at=new rt;function _t(Mt,pt,Bt){q.setFromMatrixPosition(pt.matrixWorld),at.setFromMatrixPosition(Bt.matrixWorld);let Yt=q.distanceTo(at),ut=pt.projectionMatrix.elements,B=Bt.projectionMatrix.elements,Y=ut[14]/(ut[10]-1),E=ut[14]/(ut[10]+1),W=(ut[9]+1)/ut[5],G=(ut[9]-1)/ut[5],ot=(ut[8]-1)/ut[0],nt=(B[8]+1)/B[0],j=Y*ot,it=Y*nt,ft=Yt/(-ot+nt),Nt=ft*-ot;if(pt.matrixWorld.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.translateX(Nt),Mt.translateZ(ft),Mt.matrixWorld.compose(Mt.position,Mt.quaternion,Mt.scale),Mt.matrixWorldInverse.copy(Mt.matrixWorld).invert(),ut[10]===-1)Mt.projectionMatrix.copy(pt.projectionMatrix),Mt.projectionMatrixInverse.copy(pt.projectionMatrixInverse);else{let Lt=Y+ft,D=E+ft,w=j-Nt,$=it+(Yt-Nt),gt=W*E/D*Lt,Tt=G*E/D*Lt;Mt.projectionMatrix.makePerspective(w,$,gt,Tt,Lt,D),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert()}}function dt(Mt,pt){pt===null?Mt.matrixWorld.copy(Mt.matrix):Mt.matrixWorld.multiplyMatrices(pt.matrixWorld,Mt.matrix),Mt.matrixWorldInverse.copy(Mt.matrixWorld).invert()}this.updateCamera=function(Mt){if(s===null)return;let pt=Mt.near,Bt=Mt.far;g.texture!==null&&(g.depthNear>0&&(pt=g.depthNear),g.depthFar>0&&(Bt=g.depthFar)),F.near=M.near=T.near=pt,F.far=M.far=T.far=Bt,(k!==F.near||X!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),k=F.near,X=F.far),F.layers.mask=Mt.layers.mask|6,T.layers.mask=F.layers.mask&3,M.layers.mask=F.layers.mask&5;let Yt=Mt.parent,ut=F.cameras;dt(F,Yt);for(let B=0;B<ut.length;B++)dt(ut[B],Yt);ut.length===2?_t(F,T,M):F.projectionMatrix.copy(T.projectionMatrix),Ht(Mt,F,Yt)};function Ht(Mt,pt,Bt){Bt===null?Mt.matrix.copy(pt.matrixWorld):(Mt.matrix.copy(Bt.matrixWorld),Mt.matrix.invert(),Mt.matrix.multiply(pt.matrixWorld)),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.updateMatrixWorld(!0),Mt.projectionMatrix.copy(pt.projectionMatrix),Mt.projectionMatrixInverse.copy(pt.projectionMatrixInverse),Mt.isPerspectiveCamera&&(Mt.fov=Qs*2*Math.atan(1/Mt.projectionMatrix.elements[5]),Mt.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Mt){l=Mt,u!==null&&(u.fixedFoveation=Mt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Mt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(Mt){return m[Mt]};let Zt=null;function Kt(Mt,pt){if(h=pt.getViewerPose(c||o),p=pt,h!==null){let Bt=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let Yt=!1;Bt.length!==F.cameras.length&&(F.cameras.length=0,Yt=!0);for(let E=0;E<Bt.length;E++){let W=Bt[E],G=null;if(d!==null)G=d.getViewport(W);else{let nt=f.getViewSubImage(u,W);G=nt.viewport,E===0&&(t.setRenderTargetTextures(b,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(b))}let ot=L[E];ot===void 0&&(ot=new pn,ot.layers.enable(E),ot.viewport=new De,L[E]=ot),ot.matrix.fromArray(W.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(W.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(G.x,G.y,G.width,G.height),E===0&&(F.matrix.copy(ot.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Yt===!0&&F.cameras.push(ot)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let E=f.getDepthInformation(Bt[0]);E&&E.isValid&&E.texture&&g.init(E,s.renderState)}if(ut&&ut.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let E=0;E<Bt.length;E++){let W=Bt[E].camera;if(W){let G=m[W];G||(G=new Yr,m[W]=G);let ot=f.getCameraImage(W);G.sourceTexture=ot}}}}for(let Bt=0;Bt<R.length;Bt++){let Yt=_[Bt],ut=R[Bt];Yt!==null&&ut!==void 0&&ut.update(Yt,pt,c||o)}Zt&&Zt(Mt,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),p=null}let $t=new ju;$t.setAnimationLoop(Kt),this.setAnimationLoop=function(Mt){Zt=Mt},this.dispose=function(){}}},Ps=new vn,yg=new Ie;function vg(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Ul(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,C,x,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,C,x):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ln&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ln&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let C=t.get(m),x=C.envMap,b=C.envMapRotation;x&&(g.envMap.value=x,Ps.copy(b),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),g.envMapRotation.value.setFromMatrix4(yg.makeRotationFromEuler(Ps)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,C,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*C,g.scale.value=x*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,C){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ln&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=C.texture,g.transmissionSamplerSize.value.set(C.width,C.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let C=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(C.matrixWorld),g.nearDistance.value=C.shadow.camera.near,g.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Mg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(C,x){let b=x.program;n.uniformBlockBinding(C,b)}function c(C,x){let b=s[C.id];b===void 0&&(p(C),b=h(C),s[C.id]=b,C.addEventListener("dispose",g));let R=x.program;n.updateUBOMapping(C,R);let _=t.render.frame;r[C.id]!==_&&(u(C),r[C.id]=_)}function h(C){let x=f();C.__bindingPointIndex=x;let b=i.createBuffer(),R=C.__size,_=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,R,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,b),b}function f(){for(let C=0;C<a;C++)if(o.indexOf(C)===-1)return o.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(C){let x=s[C.id],b=C.uniforms,R=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let _=0,v=b.length;_<v;_++){let I=Array.isArray(b[_])?b[_]:[b[_]];for(let T=0,M=I.length;T<M;T++){let L=I[T];if(d(L,_,T,R)===!0){let F=L.__offset,k=Array.isArray(L.value)?L.value:[L.value],X=0;for(let H=0;H<k.length;H++){let K=k[H],Z=y(K);typeof K=="number"||typeof K=="boolean"?(L.__data[0]=K,i.bufferSubData(i.UNIFORM_BUFFER,F+X,L.__data)):K.isMatrix3?(L.__data[0]=K.elements[0],L.__data[1]=K.elements[1],L.__data[2]=K.elements[2],L.__data[3]=0,L.__data[4]=K.elements[3],L.__data[5]=K.elements[4],L.__data[6]=K.elements[5],L.__data[7]=0,L.__data[8]=K.elements[6],L.__data[9]=K.elements[7],L.__data[10]=K.elements[8],L.__data[11]=0):(K.toArray(L.__data,X),X+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(C,x,b,R){let _=C.value,v=x+"_"+b;if(R[v]===void 0)return typeof _=="number"||typeof _=="boolean"?R[v]=_:R[v]=_.clone(),!0;{let I=R[v];if(typeof _=="number"||typeof _=="boolean"){if(I!==_)return R[v]=_,!0}else if(I.equals(_)===!1)return I.copy(_),!0}return!1}function p(C){let x=C.uniforms,b=0,R=16;for(let v=0,I=x.length;v<I;v++){let T=Array.isArray(x[v])?x[v]:[x[v]];for(let M=0,L=T.length;M<L;M++){let F=T[M],k=Array.isArray(F.value)?F.value:[F.value];for(let X=0,H=k.length;X<H;X++){let K=k[X],Z=y(K),q=b%R,at=q%Z.boundary,_t=q+at;b+=at,_t!==0&&R-_t<Z.storage&&(b+=R-_t),F.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=b,b+=Z.storage}}}let _=b%R;return _>0&&(b+=R-_),C.__size=b,C.__cache={},this}function y(C){let x={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(x.boundary=4,x.storage=4):C.isVector2?(x.boundary=8,x.storage=8):C.isVector3||C.isColor?(x.boundary=16,x.storage=12):C.isVector4?(x.boundary=16,x.storage=16):C.isMatrix3?(x.boundary=48,x.storage=48):C.isMatrix4?(x.boundary=64,x.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),x}function g(C){let x=C.target;x.removeEventListener("dispose",g);let b=o.indexOf(x.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function m(){for(let C in s)i.deleteBuffer(s[C]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var _c=class{constructor(t={}){let{canvas:e=vu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),y=new Int32Array(4),g=null,m=null,C=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,R=!1;this._outputColorSpace=Je;let _=0,v=0,I=null,T=-1,M=null,L=new De,F=new De,k=null,X=new ue(0),H=0,K=e.width,Z=e.height,q=1,at=null,_t=null,dt=new De(0,0,K,Z),Ht=new De(0,0,K,Z),Zt=!1,Kt=new Oi,$t=!1,Mt=!1,pt=new Ie,Bt=new rt,Yt=new De,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},B=!1;function Y(){return I===null?q:1}let E=n;function W(S,U){return e.getContext(S,U)}try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),E===null){let U="webgl2";if(E=W(U,S),E===null)throw W(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let G,ot,nt,j,it,ft,Nt,Lt,D,w,$,gt,Tt,bt,Xt,zt,Vt,kt,Ut,qt,se,te,Q,tt;function P(){G=new zm(E),G.init(),te=new gg(E,G),ot=new Lm(E,G,t,te),nt=new pg(E,G),ot.reversedDepthBuffer&&u&&nt.buffers.depth.setReversed(!0),j=new Gm(E),it=new eg,ft=new mg(E,G,nt,it,ot,te,j),Nt=new Um(b),Lt=new Om(b),D=new Zd(E),Q=new Im(E,D),w=new km(E,D,j,Q),$=new Wm(E,w,D,j),Ut=new Hm(E,ot,ft),zt=new Dm(it),gt=new tg(b,Nt,Lt,G,ot,Q,zt),Tt=new vg(b,it),bt=new ig,Xt=new lg(G),kt=new Rm(b,Nt,Lt,nt,$,d,l),Vt=new fg(b,$,ot),tt=new Mg(E,j,ot,nt),qt=new Pm(E,G,j),se=new Vm(E,G,j),j.programs=gt.programs,b.capabilities=ot,b.extensions=G,b.properties=it,b.renderLists=bt,b.shadowMap=Vt,b.state=nt,b.info=j}P();let ht=new jl(b,E);this.xr=ht,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let S=G.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=G.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(S){S!==void 0&&(q=S,this.setSize(K,Z,!1))},this.getSize=function(S){return S.set(K,Z)},this.setSize=function(S,U,N=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=S,Z=U,e.width=Math.floor(S*q),e.height=Math.floor(U*q),N===!0&&(e.style.width=S+"px",e.style.height=U+"px"),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(K*q,Z*q).floor()},this.setDrawingBufferSize=function(S,U,N){K=S,Z=U,q=N,e.width=Math.floor(S*N),e.height=Math.floor(U*N),this.setViewport(0,0,S,U)},this.getCurrentViewport=function(S){return S.copy(L)},this.getViewport=function(S){return S.copy(dt)},this.setViewport=function(S,U,N,z){S.isVector4?dt.set(S.x,S.y,S.z,S.w):dt.set(S,U,N,z),nt.viewport(L.copy(dt).multiplyScalar(q).round())},this.getScissor=function(S){return S.copy(Ht)},this.setScissor=function(S,U,N,z){S.isVector4?Ht.set(S.x,S.y,S.z,S.w):Ht.set(S,U,N,z),nt.scissor(F.copy(Ht).multiplyScalar(q).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(S){nt.setScissorTest(Zt=S)},this.setOpaqueSort=function(S){at=S},this.setTransparentSort=function(S){_t=S},this.getClearColor=function(S){return S.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,N=!0){let z=0;if(S){let O=!1;if(I!==null){let lt=I.texture.format;O=lt===Ba||lt===Fa||lt===Na}if(O){let lt=I.texture.type,vt=lt===di||lt===Mi||lt===mr||lt===gr||lt===Da||lt===Ua,It=kt.getClearColor(),wt=kt.getClearAlpha(),At=It.r,Ot=It.g,Gt=It.b;vt?(p[0]=At,p[1]=Ot,p[2]=Gt,p[3]=wt,E.clearBufferuiv(E.COLOR,0,p)):(y[0]=At,y[1]=Ot,y[2]=Gt,y[3]=wt,E.clearBufferiv(E.COLOR,0,y))}else z|=E.COLOR_BUFFER_BIT}U&&(z|=E.DEPTH_BUFFER_BIT),N&&(z|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),kt.dispose(),bt.dispose(),Xt.dispose(),it.dispose(),Nt.dispose(),Lt.dispose(),$.dispose(),Q.dispose(),tt.dispose(),gt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Pe),ht.removeEventListener("sessionend",gn),Ye.stop()};function mt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let S=j.autoReset,U=Vt.enabled,N=Vt.autoUpdate,z=Vt.needsUpdate,O=Vt.type;P(),j.autoReset=S,Vt.enabled=U,Vt.autoUpdate=N,Vt.needsUpdate=z,Vt.type=O}function Ct(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function yt(S){let U=S.target;U.removeEventListener("dispose",yt),Pt(U)}function Pt(S){Dt(S),it.remove(S)}function Dt(S){let U=it.get(S).programs;U!==void 0&&(U.forEach(function(N){gt.releaseProgram(N)}),S.isShaderMaterial&&gt.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,N,z,O,lt){U===null&&(U=ut);let vt=O.isMesh&&O.matrixWorld.determinant()<0,It=qi(S,U,N,z,O);nt.setMaterial(z,vt);let wt=N.index,At=1;if(z.wireframe===!0){if(wt=w.getWireframeAttribute(N),wt===void 0)return;At=2}let Ot=N.drawRange,Gt=N.attributes.position,Qt=Ot.start*At,re=(Ot.start+Ot.count)*At;lt!==null&&(Qt=Math.max(Qt,lt.start*At),re=Math.min(re,(lt.start+lt.count)*At)),wt!==null?(Qt=Math.max(Qt,0),re=Math.min(re,wt.count)):Gt!=null&&(Qt=Math.max(Qt,0),re=Math.min(re,Gt.count));let de=re-Qt;if(de<0||de===1/0)return;Q.setup(O,z,It,N,wt);let me,pe=qt;if(wt!==null&&(me=D.get(wt),pe=se,pe.setIndex(me)),O.isMesh)z.wireframe===!0?(nt.setLineWidth(z.wireframeLinewidth*Y()),pe.setMode(E.LINES)):pe.setMode(E.TRIANGLES);else if(O.isLine){let jt=z.linewidth;jt===void 0&&(jt=1),nt.setLineWidth(jt*Y()),O.isLineSegments?pe.setMode(E.LINES):O.isLineLoop?pe.setMode(E.LINE_LOOP):pe.setMode(E.LINE_STRIP)}else O.isPoints?pe.setMode(E.POINTS):O.isSprite&&pe.setMode(E.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)tr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pe.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(G.get("WEBGL_multi_draw"))pe.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let jt=O._multiDrawStarts,he=O._multiDrawCounts,oe=O._multiDrawCount,ye=wt?D.get(wt).bytesPerElement:1,A=it.get(z).currentProgram.getUniforms();for(let V=0;V<oe;V++)A.setValue(E,"_gl_DrawID",V),pe.render(jt[V]/ye,he[V])}else if(O.isInstancedMesh)pe.renderInstances(Qt,de,O.count);else if(N.isInstancedBufferGeometry){let jt=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,he=Math.min(N.instanceCount,jt);pe.renderInstances(Qt,de,he)}else pe.render(Qt,de)};function ne(S,U,N){S.transparent===!0&&S.side===ke&&S.forceSinglePass===!1?(S.side=ln,S.needsUpdate=!0,ri(S,U,N),S.side=Ni,S.needsUpdate=!0,ri(S,U,N),S.side=ke):ri(S,U,N)}this.compile=function(S,U,N=null){N===null&&(N=S),m=Xt.get(N),m.init(U),x.push(m),N.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),S!==N&&S.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),m.setupLights();let z=new Set;return S.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let lt=O.material;if(lt)if(Array.isArray(lt))for(let vt=0;vt<lt.length;vt++){let It=lt[vt];ne(It,N,O),z.add(It)}else ne(lt,N,O),z.add(lt)}),m=x.pop(),z},this.compileAsync=function(S,U,N=null){let z=this.compile(S,U,N);return new Promise(O=>{function lt(){if(z.forEach(function(vt){it.get(vt).currentProgram.isReady()&&z.delete(vt)}),z.size===0){O(S);return}setTimeout(lt,10)}G.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let fe=null;function Se(S){fe&&fe(S)}function Pe(){Ye.stop()}function gn(){Ye.start()}let Ye=new ju;Ye.setAnimationLoop(Se),typeof self<"u"&&Ye.setContext(self),this.setAnimationLoop=function(S){fe=S,ht.setAnimationLoop(S),S===null?Ye.stop():Ye.start()},ht.addEventListener("sessionstart",Pe),ht.addEventListener("sessionend",gn),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(U),U=ht.getCamera()),S.isScene===!0&&S.onBeforeRender(b,S,U,I),m=Xt.get(S,x.length),m.init(U),x.push(m),pt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Kt.setFromProjectionMatrix(pt,hi,U.reversedDepth),Mt=this.localClippingEnabled,$t=zt.init(this.clippingPlanes,Mt),g=bt.get(S,C.length),g.init(),C.push(g),ht.enabled===!0&&ht.isPresenting===!0){let lt=b.xr.getDepthSensingMesh();lt!==null&&dn(lt,U,-1/0,b.sortObjects)}dn(S,U,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(at,_t),B=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,B&&kt.addToRenderList(g,S),this.info.render.frame++,$t===!0&&zt.beginShadows();let N=m.state.shadowsArray;Vt.render(N,S,U),$t===!0&&zt.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=g.opaque,O=g.transmissive;if(m.setupLights(),U.isArrayCamera){let lt=U.cameras;if(O.length>0)for(let vt=0,It=lt.length;vt<It;vt++){let wt=lt[vt];$e(z,O,S,wt)}B&&kt.render(S);for(let vt=0,It=lt.length;vt<It;vt++){let wt=lt[vt];Ci(g,S,wt,wt.viewport)}}else O.length>0&&$e(z,O,S,U),B&&kt.render(S),Ci(g,S,U);I!==null&&v===0&&(ft.updateMultisampleRenderTarget(I),ft.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(b,S,U),Q.resetDefaultState(),T=-1,M=null,x.pop(),x.length>0?(m=x[x.length-1],$t===!0&&zt.setGlobalState(b.clippingPlanes,m.state.camera)):m=null,C.pop(),C.length>0?g=C[C.length-1]:g=null};function dn(S,U,N,z){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)N=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Kt.intersectsSprite(S)){z&&Yt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(pt);let vt=$.update(S),It=S.material;It.visible&&g.push(S,vt,It,N,Yt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Kt.intersectsObject(S))){let vt=$.update(S),It=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Yt.copy(S.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Yt.copy(vt.boundingSphere.center)),Yt.applyMatrix4(S.matrixWorld).applyMatrix4(pt)),Array.isArray(It)){let wt=vt.groups;for(let At=0,Ot=wt.length;At<Ot;At++){let Gt=wt[At],Qt=It[Gt.materialIndex];Qt&&Qt.visible&&g.push(S,vt,Qt,N,Yt.z,Gt)}}else It.visible&&g.push(S,vt,It,N,Yt.z,null)}}let lt=S.children;for(let vt=0,It=lt.length;vt<It;vt++)dn(lt[vt],U,N,z)}function Ci(S,U,N,z){let O=S.opaque,lt=S.transmissive,vt=S.transparent;m.setupLightsView(N),$t===!0&&zt.setGlobalState(b.clippingPlanes,N),z&&nt.viewport(L.copy(z)),O.length>0&&Un(O,U,N),lt.length>0&&Un(lt,U,N),vt.length>0&&Un(vt,U,N),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function $e(S,U,N,z){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[z.id]===void 0&&(m.state.transmissionRenderTarget[z.id]=new Jn(1,1,{generateMipmaps:!0,type:G.has("EXT_color_buffer_half_float")||G.has("EXT_color_buffer_float")?rs:di,minFilter:vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Re.workingColorSpace}));let lt=m.state.transmissionRenderTarget[z.id],vt=z.viewport||L;lt.setSize(vt.z*b.transmissionResolutionScale,vt.w*b.transmissionResolutionScale);let It=b.getRenderTarget(),wt=b.getActiveCubeFace(),At=b.getActiveMipmapLevel();b.setRenderTarget(lt),b.getClearColor(X),H=b.getClearAlpha(),H<1&&b.setClearColor(16777215,.5),b.clear(),B&&kt.render(N);let Ot=b.toneMapping;b.toneMapping=Vi;let Gt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),m.setupLightsView(z),$t===!0&&zt.setGlobalState(b.clippingPlanes,z),Un(S,N,z),ft.updateMultisampleRenderTarget(lt),ft.updateRenderTargetMipmap(lt),G.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let re=0,de=U.length;re<de;re++){let me=U[re],pe=me.object,jt=me.geometry,he=me.material,oe=me.group;if(he.side===ke&&pe.layers.test(z.layers)){let ye=he.side;he.side=ln,he.needsUpdate=!0,si(pe,N,z,jt,he,oe),he.side=ye,he.needsUpdate=!0,Qt=!0}}Qt===!0&&(ft.updateMultisampleRenderTarget(lt),ft.updateRenderTargetMipmap(lt))}b.setRenderTarget(It,wt,At),b.setClearColor(X,H),Gt!==void 0&&(z.viewport=Gt),b.toneMapping=Ot}function Un(S,U,N){let z=U.isScene===!0?U.overrideMaterial:null;for(let O=0,lt=S.length;O<lt;O++){let vt=S[O],It=vt.object,wt=vt.geometry,At=vt.group,Ot=vt.material;Ot.allowOverride===!0&&z!==null&&(Ot=z),It.layers.test(N.layers)&&si(It,U,N,wt,Ot,At)}}function si(S,U,N,z,O,lt){S.onBeforeRender(b,U,N,z,O,lt),S.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),O.onBeforeRender(b,U,N,z,S,lt),O.transparent===!0&&O.side===ke&&O.forceSinglePass===!1?(O.side=ln,O.needsUpdate=!0,b.renderBufferDirect(N,U,z,O,S,lt),O.side=Ni,O.needsUpdate=!0,b.renderBufferDirect(N,U,z,O,S,lt),O.side=ke):b.renderBufferDirect(N,U,z,O,S,lt),S.onAfterRender(b,U,N,z,O,lt)}function ri(S,U,N){U.isScene!==!0&&(U=ut);let z=it.get(S),O=m.state.lights,lt=m.state.shadowsArray,vt=O.state.version,It=gt.getParameters(S,O.state,lt,U,N),wt=gt.getProgramCacheKey(It),At=z.programs;z.environment=S.isMeshStandardMaterial?U.environment:null,z.fog=U.fog,z.envMap=(S.isMeshStandardMaterial?Lt:Nt).get(S.envMap||z.environment),z.envMapRotation=z.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,At===void 0&&(S.addEventListener("dispose",yt),At=new Map,z.programs=At);let Ot=At.get(wt);if(Ot!==void 0){if(z.currentProgram===Ot&&z.lightsStateVersion===vt)return Ns(S,It),Ot}else It.uniforms=gt.getUniforms(S),S.onBeforeCompile(It,b),Ot=gt.acquireProgram(It,wt),At.set(wt,Ot),z.uniforms=It.uniforms;let Gt=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Gt.clippingPlanes=zt.uniform),Ns(S,It),z.needsLights=qn(S),z.lightsStateVersion=vt,z.needsLights&&(Gt.ambientLightColor.value=O.state.ambient,Gt.lightProbe.value=O.state.probe,Gt.directionalLights.value=O.state.directional,Gt.directionalLightShadows.value=O.state.directionalShadow,Gt.spotLights.value=O.state.spot,Gt.spotLightShadows.value=O.state.spotShadow,Gt.rectAreaLights.value=O.state.rectArea,Gt.ltc_1.value=O.state.rectAreaLTC1,Gt.ltc_2.value=O.state.rectAreaLTC2,Gt.pointLights.value=O.state.point,Gt.pointLightShadows.value=O.state.pointShadow,Gt.hemisphereLights.value=O.state.hemi,Gt.directionalShadowMap.value=O.state.directionalShadowMap,Gt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Gt.spotShadowMap.value=O.state.spotShadowMap,Gt.spotLightMatrix.value=O.state.spotLightMatrix,Gt.spotLightMap.value=O.state.spotLightMap,Gt.pointShadowMap.value=O.state.pointShadowMap,Gt.pointShadowMatrix.value=O.state.pointShadowMatrix),z.currentProgram=Ot,z.uniformsList=null,Ot}function je(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=vr.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function Ns(S,U){let N=it.get(S);N.outputColorSpace=U.outputColorSpace,N.batching=U.batching,N.batchingColor=U.batchingColor,N.instancing=U.instancing,N.instancingColor=U.instancingColor,N.instancingMorph=U.instancingMorph,N.skinning=U.skinning,N.morphTargets=U.morphTargets,N.morphNormals=U.morphNormals,N.morphColors=U.morphColors,N.morphTargetsCount=U.morphTargetsCount,N.numClippingPlanes=U.numClippingPlanes,N.numIntersection=U.numClipIntersection,N.vertexAlphas=U.vertexAlphas,N.vertexTangents=U.vertexTangents,N.toneMapping=U.toneMapping}function qi(S,U,N,z,O){U.isScene!==!0&&(U=ut),ft.resetTextureUnits();let lt=U.fog,vt=z.isMeshStandardMaterial?U.environment:null,It=I===null?b.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:xs,wt=(z.isMeshStandardMaterial?Lt:Nt).get(z.envMap||vt),At=z.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,Ot=!!N.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Gt=!!N.morphAttributes.position,Qt=!!N.morphAttributes.normal,re=!!N.morphAttributes.color,de=Vi;z.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(de=b.toneMapping);let me=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,pe=me!==void 0?me.length:0,jt=it.get(z),he=m.state.lights;if($t===!0&&(Mt===!0||S!==M)){let Et=S===M&&z.id===T;zt.setState(z,S,Et)}let oe=!1;z.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==he.state.version||jt.outputColorSpace!==It||O.isBatchedMesh&&jt.batching===!1||!O.isBatchedMesh&&jt.batching===!0||O.isBatchedMesh&&jt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&jt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&jt.instancing===!1||!O.isInstancedMesh&&jt.instancing===!0||O.isSkinnedMesh&&jt.skinning===!1||!O.isSkinnedMesh&&jt.skinning===!0||O.isInstancedMesh&&jt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&jt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&jt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&jt.instancingMorph===!1&&O.morphTexture!==null||jt.envMap!==wt||z.fog===!0&&jt.fog!==lt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==zt.numPlanes||jt.numIntersection!==zt.numIntersection)||jt.vertexAlphas!==At||jt.vertexTangents!==Ot||jt.morphTargets!==Gt||jt.morphNormals!==Qt||jt.morphColors!==re||jt.toneMapping!==de||jt.morphTargetsCount!==pe)&&(oe=!0):(oe=!0,jt.__version=z.version);let ye=jt.currentProgram;oe===!0&&(ye=ri(z,U,O));let A=!1,V=!1,xt=!1,J=ye.getUniforms(),et=jt.uniforms;if(nt.useProgram(ye.program)&&(A=!0,V=!0,xt=!0),z.id!==T&&(T=z.id,V=!0),A||M!==S){nt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),J.setValue(E,"projectionMatrix",S.projectionMatrix),J.setValue(E,"viewMatrix",S.matrixWorldInverse);let Wt=J.map.cameraPosition;Wt!==void 0&&Wt.setValue(E,Bt.setFromMatrixPosition(S.matrixWorld)),ot.logarithmicDepthBuffer&&J.setValue(E,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&J.setValue(E,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,V=!0,xt=!0)}if(O.isSkinnedMesh){J.setOptional(E,O,"bindMatrix"),J.setOptional(E,O,"bindMatrixInverse");let Et=O.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),J.setValue(E,"boneTexture",Et.boneTexture,ft))}O.isBatchedMesh&&(J.setOptional(E,O,"batchingTexture"),J.setValue(E,"batchingTexture",O._matricesTexture,ft),J.setOptional(E,O,"batchingIdTexture"),J.setValue(E,"batchingIdTexture",O._indirectTexture,ft),J.setOptional(E,O,"batchingColorTexture"),O._colorsTexture!==null&&J.setValue(E,"batchingColorTexture",O._colorsTexture,ft));let st=N.morphAttributes;if((st.position!==void 0||st.normal!==void 0||st.color!==void 0)&&Ut.update(O,N,ye),(V||jt.receiveShadow!==O.receiveShadow)&&(jt.receiveShadow=O.receiveShadow,J.setValue(E,"receiveShadow",O.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(et.envMap.value=wt,et.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&U.environment!==null&&(et.envMapIntensity.value=U.environmentIntensity),V&&(J.setValue(E,"toneMappingExposure",b.toneMappingExposure),jt.needsLights&&Fs(et,xt),lt&&z.fog===!0&&Tt.refreshFogUniforms(et,lt),Tt.refreshMaterialUniforms(et,z,q,Z,m.state.transmissionRenderTarget[S.id]),vr.upload(E,je(jt),et,ft)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(vr.upload(E,je(jt),et,ft),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&J.setValue(E,"center",O.center),J.setValue(E,"modelViewMatrix",O.modelViewMatrix),J.setValue(E,"normalMatrix",O.normalMatrix),J.setValue(E,"modelMatrix",O.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let Et=z.uniformsGroups;for(let Wt=0,le=Et.length;Wt<le;Wt++){let ve=Et[Wt];tt.update(ve,ye),tt.bind(ve,ye)}}return ye}function Fs(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function qn(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return v},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,U,N){let z=it.get(S);z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),it.get(S.texture).__webglTexture=U,it.get(S.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:N,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let N=it.get(S);N.__webglFramebuffer=U,N.__useDefaultFramebuffer=U===void 0};let Rt=E.createFramebuffer();this.setRenderTarget=function(S,U=0,N=0){I=S,_=U,v=N;let z=!0,O=null,lt=!1,vt=!1;if(S){let wt=it.get(S);if(wt.__useDefaultFramebuffer!==void 0)nt.bindFramebuffer(E.FRAMEBUFFER,null),z=!1;else if(wt.__webglFramebuffer===void 0)ft.setupRenderTarget(S);else if(wt.__hasExternalTextures)ft.rebindTextures(S,it.get(S.texture).__webglTexture,it.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Gt=S.depthTexture;if(wt.__boundDepthTexture!==Gt){if(Gt!==null&&it.has(Gt)&&(S.width!==Gt.image.width||S.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ft.setupDepthRenderbuffer(S)}}let At=S.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(vt=!0);let Ot=it.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ot[U])?O=Ot[U][N]:O=Ot[U],lt=!0):S.samples>0&&ft.useMultisampledRTT(S)===!1?O=it.get(S).__webglMultisampledFramebuffer:Array.isArray(Ot)?O=Ot[N]:O=Ot,L.copy(S.viewport),F.copy(S.scissor),k=S.scissorTest}else L.copy(dt).multiplyScalar(q).floor(),F.copy(Ht).multiplyScalar(q).floor(),k=Zt;if(N!==0&&(O=Rt),nt.bindFramebuffer(E.FRAMEBUFFER,O)&&z&&nt.drawBuffers(S,O),nt.viewport(L),nt.scissor(F),nt.setScissorTest(k),lt){let wt=it.get(S.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+U,wt.__webglTexture,N)}else if(vt){let wt=U;for(let At=0;At<S.textures.length;At++){let Ot=it.get(S.textures[At]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+At,Ot.__webglTexture,N,wt)}}else if(S!==null&&N!==0){let wt=it.get(S.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,wt.__webglTexture,N)}T=-1},this.readRenderTargetPixels=function(S,U,N,z,O,lt,vt,It=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=it.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&vt!==void 0&&(wt=wt[vt]),wt){nt.bindFramebuffer(E.FRAMEBUFFER,wt);try{let At=S.textures[It],Ot=At.format,Gt=At.type;if(!ot.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-z&&N>=0&&N<=S.height-O&&(S.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+It),E.readPixels(U,N,z,O,te.convert(Ot),te.convert(Gt),lt))}finally{let At=I!==null?it.get(I).__webglFramebuffer:null;nt.bindFramebuffer(E.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(S,U,N,z,O,lt,vt,It=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=it.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&vt!==void 0&&(wt=wt[vt]),wt)if(U>=0&&U<=S.width-z&&N>=0&&N<=S.height-O){nt.bindFramebuffer(E.FRAMEBUFFER,wt);let At=S.textures[It],Ot=At.format,Gt=At.type;if(!ot.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Qt),E.bufferData(E.PIXEL_PACK_BUFFER,lt.byteLength,E.STREAM_READ),S.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+It),E.readPixels(U,N,z,O,te.convert(Ot),te.convert(Gt),0);let re=I!==null?it.get(I).__webglFramebuffer:null;nt.bindFramebuffer(E.FRAMEBUFFER,re);let de=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await Mu(E,de,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Qt),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,lt),E.deleteBuffer(Qt),E.deleteSync(de),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,N=0){let z=Math.pow(2,-N),O=Math.floor(S.image.width*z),lt=Math.floor(S.image.height*z),vt=U!==null?U.x:0,It=U!==null?U.y:0;ft.setTexture2D(S,0),E.copyTexSubImage2D(E.TEXTURE_2D,N,0,0,vt,It,O,lt),nt.unbindTexture()};let Ft=E.createFramebuffer(),ct=E.createFramebuffer();this.copyTextureToTexture=function(S,U,N=null,z=null,O=0,lt=null){lt===null&&(O!==0?(tr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),lt=O,O=0):lt=0);let vt,It,wt,At,Ot,Gt,Qt,re,de,me=S.isCompressedTexture?S.mipmaps[lt]:S.image;if(N!==null)vt=N.max.x-N.min.x,It=N.max.y-N.min.y,wt=N.isBox3?N.max.z-N.min.z:1,At=N.min.x,Ot=N.min.y,Gt=N.isBox3?N.min.z:0;else{let st=Math.pow(2,-O);vt=Math.floor(me.width*st),It=Math.floor(me.height*st),S.isDataArrayTexture?wt=me.depth:S.isData3DTexture?wt=Math.floor(me.depth*st):wt=1,At=0,Ot=0,Gt=0}z!==null?(Qt=z.x,re=z.y,de=z.z):(Qt=0,re=0,de=0);let pe=te.convert(U.format),jt=te.convert(U.type),he;U.isData3DTexture?(ft.setTexture3D(U,0),he=E.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(ft.setTexture2DArray(U,0),he=E.TEXTURE_2D_ARRAY):(ft.setTexture2D(U,0),he=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,U.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,U.unpackAlignment);let oe=E.getParameter(E.UNPACK_ROW_LENGTH),ye=E.getParameter(E.UNPACK_IMAGE_HEIGHT),A=E.getParameter(E.UNPACK_SKIP_PIXELS),V=E.getParameter(E.UNPACK_SKIP_ROWS),xt=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,me.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,me.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,At),E.pixelStorei(E.UNPACK_SKIP_ROWS,Ot),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Gt);let J=S.isDataArrayTexture||S.isData3DTexture,et=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let st=it.get(S),Et=it.get(U),Wt=it.get(st.__renderTarget),le=it.get(Et.__renderTarget);nt.bindFramebuffer(E.READ_FRAMEBUFFER,Wt.__webglFramebuffer),nt.bindFramebuffer(E.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ve=0;ve<wt;ve++)J&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,it.get(S).__webglTexture,O,Gt+ve),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,it.get(U).__webglTexture,lt,de+ve)),E.blitFramebuffer(At,Ot,vt,It,Qt,re,vt,It,E.DEPTH_BUFFER_BIT,E.NEAREST);nt.bindFramebuffer(E.READ_FRAMEBUFFER,null),nt.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(O!==0||S.isRenderTargetTexture||it.has(S)){let st=it.get(S),Et=it.get(U);nt.bindFramebuffer(E.READ_FRAMEBUFFER,Ft),nt.bindFramebuffer(E.DRAW_FRAMEBUFFER,ct);for(let Wt=0;Wt<wt;Wt++)J?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,st.__webglTexture,O,Gt+Wt):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,st.__webglTexture,O),et?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Et.__webglTexture,lt,de+Wt):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,Et.__webglTexture,lt),O!==0?E.blitFramebuffer(At,Ot,vt,It,Qt,re,vt,It,E.COLOR_BUFFER_BIT,E.NEAREST):et?E.copyTexSubImage3D(he,lt,Qt,re,de+Wt,At,Ot,vt,It):E.copyTexSubImage2D(he,lt,Qt,re,At,Ot,vt,It);nt.bindFramebuffer(E.READ_FRAMEBUFFER,null),nt.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else et?S.isDataTexture||S.isData3DTexture?E.texSubImage3D(he,lt,Qt,re,de,vt,It,wt,pe,jt,me.data):U.isCompressedArrayTexture?E.compressedTexSubImage3D(he,lt,Qt,re,de,vt,It,wt,pe,me.data):E.texSubImage3D(he,lt,Qt,re,de,vt,It,wt,pe,jt,me):S.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,lt,Qt,re,vt,It,pe,jt,me.data):S.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,lt,Qt,re,me.width,me.height,pe,me.data):E.texSubImage2D(E.TEXTURE_2D,lt,Qt,re,vt,It,pe,jt,me);E.pixelStorei(E.UNPACK_ROW_LENGTH,oe),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,ye),E.pixelStorei(E.UNPACK_SKIP_PIXELS,A),E.pixelStorei(E.UNPACK_SKIP_ROWS,V),E.pixelStorei(E.UNPACK_SKIP_IMAGES,xt),lt===0&&U.generateMipmaps&&E.generateMipmap(he),nt.unbindTexture()},this.initRenderTarget=function(S){it.get(S).__webglFramebuffer===void 0&&ft.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?ft.setTextureCube(S,0):S.isData3DTexture?ft.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?ft.setTexture2DArray(S,0):ft.setTexture2D(S,0),nt.unbindTexture()},this.resetState=function(){_=0,v=0,I=null,nt.reset(),Q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Re._getDrawingBufferColorSpace(t),e.unpackColorSpace=Re._getUnpackColorSpace()}};var th=new URLSearchParams(location.search),Sg=["cathedral","bridge","cross","steps","sanctuary","dome","angel","shrine","santiago"],vc={"concrete.jpg":"art/concrete.webp","earth.jpg":"art/earth.webp","grass.jpg":"art/grass.webp","iron.jpg":"art/iron.webp","marble.jpg":"art/marble.webp","road.jpg":"art/road.webp","roof.jpg":"art/roof.webp","sky.jpg":"art/sky.webp","stone.jpg":"art/stone.webp","wall.jpg":"art/wall.webp"},Tg=window.valleyPrep?.compact?"art/quiet-mobile.mp3":"art/a-quiet-prayer.mp3";window.valleyPrep?.step(2);var Ee=matchMedia("(pointer:coarse)").matches||innerWidth<=720||(navigator.deviceMemory||8)<=4,ge=(i=0,t=0,e=0)=>new rt(i,t,e),Ve=Math.PI*2,We=(i,t,e)=>Math.min(e,Math.max(t,i)),Fe=(i,t,e)=>{let n=We((e-i)/(t-i),0,1);return n*n*(3-2*n)},Ae=(i,t,e)=>i+(t-i)*e;function Mo(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}var ee=i=>document.getElementById(i),He=new rr,xe=new pn(58,1,.065,1800),qe=new _c({canvas:ee("world"),antialias:!Ee||(navigator.deviceMemory||8)>4,alpha:!1,powerPreference:"high-performance"});qe.shadowMap.enabled=!0;qe.shadowMap.type=ya;qe.shadowMap.autoUpdate=!1;qe.toneMapping=Ca;qe.toneMappingExposure=1.045;var uf=[],bo=i=>uf.push(i),wg=i=>vc[i]||null,wc={},Mc=new Map;function Eg(){let i=window.valleyPrep,t=[],e=Object.keys(vc).map(s=>{let r=s.split(".")[0],o=wc[r]=new mn;o.wrapS=o.wrapT=zn,o.colorSpace=Je,o.anisotropy=Math.min(Ee?/^(concrete|road|roof)$/.test(r)?4:2:8,qe.capabilities.getMaxAnisotropy());let a=async()=>{i?.delayed?.includes(r)&&i.fetchImage(r);let l=i?.images[s];l||(l=new Image,l.src=vc[s]);try{await l.decode()}catch{let f=l.src;l=new Image,l.src=f;try{await l.decode()}catch{throw Object.assign(new Error("Material unavailable: "+s),{network:!0})}}let c=l,h={wall:[.38,1.74],concrete:[.54,1.47],road:[.9,1.63],roof:[.9,2],iron:[.98,1.55],stone:[.86,1],earth:[.93,1.74],grass:[.85,1.06],marble:[.68,1.05]}[r];if(h||Ee&&r==="sky"){let f=document.createElement("canvas"),u=Ee?Math.min(1,(r==="sky"?2048:1024)/Math.max(l.width,l.height)):1;f.width=Math.round(l.width*u),f.height=Math.round(l.height*u);let d=f.getContext("2d");h&&(d.filter="contrast("+h[0]+") brightness("+h[1]+") saturate("+(r==="iron"?.44:r==="earth"?.51:.34)+")"),d.drawImage(l,0,0,f.width,f.height),c=f}o.image=c,o.needsUpdate=!0;for(let f of Mc.values())f.source===o.source&&(f.needsUpdate=!0)};if(i?.delayed?.includes(r))t.push(a);else return a()});t.length&&(yo=function s(){yo=null,Promise.all(t.map(r=>r())).catch(()=>{setTimeout(()=>{yo=s},4e3)})});let n=Promise.all(e);return n.catch(()=>{}),{marble:e[Object.keys(vc).indexOf("marble.jpg")],done:n}}function an(i,t=1,e=1){let n=i+"_"+t+"_"+e;if(!Mc.has(n)){let s=wc[i].clone();s.repeat.set(t,e),Mc.set(n,s)}return Mc.get(n)}var pi=typeof Ee<"u"&&Ee,eh=new Map;function sh(i){let t=new Map;i.updateWorldMatrix(!0,!0);let e=i.matrixWorld.clone().invert();i.traverse(n=>{if(n.userData.independent||!n.isMesh||n.isInstancedMesh||Array.isArray(n.material))return;let s=n.geometry,{position:r,normal:o,uv:a,color:l}=s.attributes,c=n.material,h=null,f="";if(pi&&c.isMeshStandardMaterial&&!c.map&&!c.transparent&&!c.emissive.getHex()&&!c.emissiveMap&&!c.vertexColors&&!c.normalMap&&!c.roughnessMap&&!c.alphaMap&&c.onBeforeCompile===ui.prototype.onBeforeCompile){h=c.color;let p=[c.side,c.metalness>.1,c.roughness<.5].join(":");if(eh.has(p)||eh.set(p,new Pn({vertexColors:!0,side:c.side,metalness:c.metalness>.1?.24:0,roughness:c.roughness<.5?.389:.72})),c=eh.get(p),i===fn.village){let y=n.matrixWorld.elements;f=y[14]>42?"gate":y[12]<-15?"west":y[12]>15?"east":"court"}}let u=c.uuid+f+"|"+n.castShadow+"|"+n.receiveShadow+"|"+n.renderOrder;t.has(u)||t.set(u,{mat:c,els:[],vs:0,is:0,cs:n.castShadow,rs:n.receiveShadow,order:n.renderOrder,colors:!!l||!!h});let d=t.get(u);d.els.push({m:n,g:s,p:r,n:o,uv:a,color:l,flat:h,matrix:new Ie().multiplyMatrices(e,n.matrixWorld)}),d.vs+=r.count,d.is+=s.index?s.index.count:r.count});for(let{mat:n,els:s,vs:r,is:o,cs:a,rs:l,order:c,colors:h}of t.values()){if(s.length<2)continue;let f=new Ce,u=new nn(new Float32Array(r*3),3),d=new nn(new Float32Array(r*3),3),p=new nn(new Float32Array(r*2),2),y=r>=65535?new Uint32Array(o):new Uint16Array(o),g=h?new nn(new Float32Array(r*3),3):null,m=0,C=0,x=ge(),b=new Me;for(let{m:_,g:v,p:I,n:T,uv:M,color:L,flat:F,matrix:k}of s){b.getNormalMatrix(k);for(let K=0;K<I.count;K++)x.fromBufferAttribute(I,K).applyMatrix4(k),u.setXYZ(K+m,x.x,x.y,x.z),T&&(x.fromBufferAttribute(T,K).applyNormalMatrix(b),d.setXYZ(K+m,x.x,x.y,x.z)),M&&p.copyAt(K+m,M,K),g&&F?g.setXYZ(K+m,F.r,F.g,F.b):g&&L&&g.copyAt(K+m,L,K);let X=v.index?v.index.count:I.count,H=k.determinant()<0;for(let K=0;K<X;K++){let Z=H?K+(K%3===1?1:K%3===2?-1:0):K;y[C++]=m+(v.index?v.index.getX(Z):Z)}m+=I.count,_.removeFromParent()}f.setAttribute("position",u),f.setAttribute("normal",d),f.setAttribute("uv",p),f.setIndex(new nn(y,1)),g&&f.setAttribute("color",g);let R=new Ne(f,n);R.castShadow=a,R.receiveShadow=l,R.renderOrder=c,i.add(R)}}var ff=[],xo=new Map;function Ag(i){let t=[];for(let l=-5;l<=5;l++){let c=l*Ve/16,h=new Rn;for(let f of[-1.65,1.65])for(let u of[15.54,16.21])for(let d of[.83,4.22])h.expandByPoint(ge(Math.sin(c)*u+f*Math.cos(c),d,Math.cos(c)*u-f*Math.sin(c)));t.push(h)}let e=new Oi,n=new Ie,s=He.children.filter(l=>l!==i&&l!==fn.church&&!l.isLight&&l.visible),r=[];for(let l of[fn.church,i,fn.village,fn.outskirts,He]){l.updateWorldMatrix(!0,!0);for(let c of l.children)c.isMesh&&c.visible&&!c.userData.independent&&(l!==He||c.name.startsWith("Gardens "))&&(c.geometry.computeBoundingBox(),r.push([c,c.geometry.boundingBox.clone().applyMatrix4(c.matrixWorld),l===He]))}let o=new Rn(ge(-16,.84,-16),ge(16,7.2,16));bo(()=>{if(qe.shadowMap.needsUpdate)return;let{x:l,y:c,z:h}=xe.position,f=Math.hypot(l,h);xe.updateMatrixWorld(),e.setFromProjectionMatrix(n.multiplyMatrices(xe.projectionMatrix,xe.matrixWorldInverse));let u=f>15.26||c>6.92||t.some(d=>e.intersectsBox(d));for(let d of s)d.visible=u;for(let[d,p,y]of r)d.visible=(!y||u)&&e.intersectsBox(p);i.visible=e.intersectsBox(o)&&!(c>7.2&&f<15.65)&&f<90,fn.outskirts&&(fn.outskirts.visible=u&&e.intersectsBox(a))});let a=new Rn().setFromObject(fn.outskirts)}function df(i,t){ff.push(i);for(let e=Math.floor((i.x-t)/8);e<=Math.floor((i.x+t)/8);e++)for(let n=Math.floor((i.z-t)/8);n<=Math.floor((i.z+t)/8);n++){let s=e*65536+n;xo.has(s)||xo.set(s,[]),xo.get(s).push(i)}}function _o(i,t,e){df({x:i,z:t,r:e},e+2)}function Ti(i,t,e,n,s=0){df({x:i,z:t,w:e*.5,d:n*.5,co:Math.cos(s),si:Math.sin(s)},Math.hypot(e,n)*.5+2)}function So(i,t,e=.28){let n=xo.get(Math.floor(i/8)*65536+Math.floor(t/8));if(!n)return!1;for(let s of n){let r=i-s.x,o=t-s.z;if(s.r!==void 0){if(r*r+o*o<(s.r+e)**2)return!0}else if(Math.abs(r*s.co-o*s.si)<s.w+e&&Math.abs(r*s.si+o*s.co)<s.d+e)return!0}return!1}function Cg(i,t,e=.3){return Math.abs(i)<32+e&&t>-19-e&&t<57+e||Math.abs(i)<4.8+e&&t>55&&t<169||t>96&&t<128||i>3&&i<18&&t>76&&t<90||So(i,t,e)}function Ec(i,t){let e=Math.hypot(i,t),n=Math.abs(i),s=Fe(34,76,n),o=-3*Fe(60,94,t);return o+=4.8*Fe(12.5,27,i)*(1-Fe(10,19,Math.abs(t-83))),o+=Math.max(s,Fe(24,87,-t),Fe(167,210,t))*(1.77*Math.sin(i*.062-t*.015)+.8*Math.sin(t*.14+i*.054)+1.6),o+=Math.max(Fe(5,30,n),Fe(167,210,t),Fe(0,20,-t))*Fe(90,340,e)*(14+9*Math.sin(i*.032+t*.004)+8*Math.cos(t*.034)+4*Math.cos(i*.074-t*.067)),Ae(o,-6.6,Fe(97,101,t)*(1-Fe(123,127,t)))}function Dn(i,t){if(t<-105&&Xn){let n=Xn.floor(i,t);if(n!=null)return n}if(Math.abs(i)<3.4&&t>=95&&t<=129)return-3;let e=Math.hypot(i,t);return e<18.95?Math.min(5,Math.ceil((18.95-e)/.36))*.18:Math.max(Ec(i,t),fn.villageFloor?.(i,t)??-1/0)}function Ln(i,t){return(t<-86?!Xn||!Xn.allowed(i,t):Math.abs(i)>83||t>165)||t>97.5&&t<126.5&&Math.abs(i)>2.68?!1:!So(i,t,.26)}var fn={scene:He,ground:Dn,groundRaw:Ec,blocked:Cg,blockCircle:_o,blockBox:Ti,asset:wg,texture:an,animate:bo,random:Mo,batch:sh},sf=new Pn({vertexColors:!0,roughness:.69,side:ke});function nh(i,t){let e=[],n=[],s=[],r=new Map,o=null,a=!1,l=ge(),c=new ue;function h(y,g,m,C,x=1,b=0){if(r.has(y)||r.set(y,new ue(y)),c.copy(r.get(y)),b&&(c.g*=1-b,c.b*=1-.67*b),a){let R=.5+.5*Math.sin((g*7231+m*4353+C*1761)*128.4);x*=.9+.18*R,R<.075&&m<.48&&c.lerp(new ue(14342085),.46)}l.set(g,m,C),o&&l.applyMatrix4(o),e.push(l.x,l.y,l.z),s.push(x*c.r,x*c.g,x*c.b)}function f(y,g,m,C,x=!0){let b=e.length/3,R=x?g:g+1;for(let _=0;_<=m;_++)for(let v=0;v<R;v++){let I=b+_*R+v,T=b+_*R+(v+1)%R;h(y,...C(v/g,_/m,v,_)),v<g&&_<m&&n.push(I,T,I+R,T,T+R,I+R)}}function u(y,g,m,C,x,b,R,_=0,v=t?9:6,I=t?6:4,T=0){t||(v=Math.min(v,5),I=Math.min(I,3));let M=Math.sin(_),L=Math.cos(_),F=Math.sin(T),k=Math.cos(T);f(y,v,I,(X,H)=>{let K=Ve*X,Z=(H-.5)*Math.PI,q=Math.cos(Z),at=x*q*Math.sin(K),_t=b*Math.sin(Z),dt=R*q*Math.cos(K),Ht=_t*k-dt*F;return[g+at*L-Ht*M,m+at*M+Ht*L,C+_t*F+dt*k,.85+.15*H]})}function d(y,g,m=6,C=0,x=0){t||(m=Math.min(4,m));let b=g.map(I=>ge(...I)),R=b.map((I,T)=>b[Math.min(b.length-1,T+1)].clone().sub(b[Math.max(T-1,0)]).normalize()),_=Math.abs(R[0].x)>.94?ge(0,0,1):ge(1,0,0),v=R.map(I=>{let T=ge().crossVectors(_,I).normalize();return _=ge().crossVectors(I,T),[_,T]});f(y,m,g.length-1,(I,T,M,L)=>{let F=Ve*I,k=b[L],[X,H]=v[L],K=g[L][3],Z=Math.sin(F),q=Math.cos(F),at=1+C*Math.sin(F*5+T*2.8),_t=K*Z*at,dt=(g[L][4]||K)*q*at;return[k.x+_t*X.x+dt*H.x,k.y+_t*X.y+dt*H.y-x*K*q*q,k.z+_t*X.z+dt*H.z,(.89+.1*q)*at]})}i({sheet:f,oval:u,strand:d,detail:t,transform:y=>o=y,patina:y=>a=y});let p=new Ce;return p.setAttribute("position",new ce(e,3)),p.setAttribute("color",new ce(s,3)),p.setIndex(n),p.computeVertexNormals(),p.computeBoundingSphere(),p}var Tc=new Set;function pf(){Tc.size&&requestAnimationFrame(()=>{let i=()=>{let t;for(let e of Tc)(!t||e.gap<t.gap)&&(t=e);t&&(t.build(),pf())};window.requestIdleCallback?window.requestIdleCallback(i,{timeout:150}):setTimeout(i,24)})}pi&&bo(()=>{Tr===1&&pf()});function Ac(i,t,e){let n=new en;i.add(n),n.position.set(t.x||0,t.y||0,t.z||0),n.rotation.set(t.pitch||0,t.yaw||0,t.tilt||0,"YXZ"),n.scale.setScalar(t.height||1);let s=pi&&!t.eager?null:nh(e,!0),r=nh(e,!1),o=new Ne(s||r,sf),a=new Ne(r,sf),l=ge();for(let d of[o,a])d.userData.independent=!0,d.castShadow=d.receiveShadow=!0,n.add(d);a.visible=!1;let c=!1,h,f,u;return s?e=null:(u={gap:1/0,build(){o.geometry=nh(e,!0),l.copy(o.geometry.boundingSphere.center).applyMatrix4(n.matrixWorld),Tc.delete(u),u=null,e=null}},Tc.add(u)),bo(()=>{c||(n.updateWorldMatrix(!0,!1),l.copy(o.geometry.boundingSphere.center).applyMatrix4(n.matrixWorld),f=n.matrixWorld.getMaxScaleOnAxis(),h=t.detailRange??We(f*4.75,3.8,13),c=!0);let d=Math.min(22,h*Math.pow(xe.zoom,.8));if(u){if(u.gap=xe.position.distanceTo(l)-d*1.06-f*.5,u.gap>0){o.visible=!1,a.visible=!0;return}u.build()}let p=xe.position.distanceToSquared(l);o.visible=p<d*d*(o.visible?1.12:.92),a.visible=!o.visible}),n}function Cc(i,t){let{sheet:e,oval:n,strand:s,detail:r}=i,o=t.hair??3351328,a=t.skin??14856587,l=t.hairStyle||"short",c=t.beard||"none",h=t.soft||l==="veil",f=l==="bald",u=l==="long"||l==="curly"||l==="veil"||f,d=(_,v)=>new ue(_).multiplyScalar(v).getHex(),p=d(o,1.38),y=d(o,.62),g=t.iris||3679003,m=t.lips||(h?12937063:d(a,.37)),x=[[-.071,.009,.013,.028],[-.066,.022,.026,.019],[-.055,h?.028:.034,.038,.011],[-.041,h?.037:.041,.045,.006],[-.023,.049,.05,.002],[-.013,.051,.052,0],[-.004,.052,.05,0],[.007,.052,.054,0],[.021,.051,.055,-.001],[.042,.049,.053,-.004],[.056,.039,.045,-.005],[.066,.022,.026,-.006],[.069,.001,.001,-.006]],b=(h?1.015:f?.957:1)*(t.faceWidth||1);if(!r&&!t.keepProfile){n(a,0,0,.004,.053*b,.071,.054),l!=="shaved"&&(f||n(o,0,.036,-.006,.059*b,.041,.063),n(o,0,u?-.039:0,-.042,.063*b,u?.093:.061,.039)),c!=="none"&&n(o,0,-.06,.033,.04,c==="short"?.023:.039,.024);for(let _ of[-1,1])n(y,.021*_,-.004,.051,.01,.003,.003);return}let R=(_,v)=>{let I=Math.min(Math.floor(_),x.length-2),T=_-I,M=x[Math.max(0,I-1)][v],L=x[I][v],F=x[I+1][v],k=x[Math.min(I+2,x.length-1)][v];return L+.5*T*(F-M+T*(2*M-5*L+4*F-k+T*(3*(L-F)+k-M)))};e(a,r?48:14,r?32:12,(_,v,I,T)=>{let M=v*(x.length-1),L=R(M,0),F=R(M,1),k=R(M,2),X=R(M,3),H=2*_-1,K=H*(1.08+2.06159265*H*H),Z=Math.sin(K),q=Math.cos(K),at=Math.max(0,q),_t=Math.abs(Z*F),dt=(B,Y)=>Math.exp(-B*B/(Y*Y)),Ht=at*dt(_t-.019,.015)*dt(L+.005,.009),Zt=at*dt(_t-.029,.017)*dt(L+.023,.014),Kt=dt(_t,.0056)*Fe(-.031,-.022,L)*(1-Fe(-.02,.017,L)),$t=dt(_t,.0071)*dt(L+.023,.0052),Mt=dt(_t-.007,.0039)*dt(L+.025,.0036),pt=dt(_t,.0021)*dt(L+.034,.005),Bt=dt(_t,.013)*dt(L+.058,.007),Yt=at*((h?.0087:.011)*Kt+.004*$t+.006*Mt-7e-4*pt+.0027*Bt+.0024*dt(_t,.021)*dt(L+.04,.009)),ut=1.03-.245*Ht-.048*Zt+.09*Kt-.15*at*dt(_t-.008,.004)*dt(L+.017,.014)-.18*(1-Fe(-.067,-.04,L))-.075*(1-at)-.19*dt(_t,.011)*dt(L+.029,.003)+.025*$t-.16*dt(L-.01,.016)*dt(_t-.046,.01);return[Z*F*b,L,X+k*q+.003*Zt-.0023*Ht+Yt,ut,h?Zt*.19:0]});for(let _ of[-1,1])n(a,.05*_,-.015,-.001,.008,.016,.009,-_*.15,6,4);if(r){let _=d(a,.5);for(let v of[-1,1]){n(_,v*.0057,-.0277,.0569,.0017,7e-4,.0014,0,6,4);let I=(F,k,X,H)=>[v*(.008+.023*F)*b,-.0051+k+7e-4*F,X-.0093*F,25e-5+H];if(!t.closed){e(h?14404294:12298647,8,3,(k,X)=>{let H=Math.sin(Math.PI*k);return I(k,(-.0022+.0069*X)*H,.0502+.0026*H+.001*H*Math.sin(Math.PI*X),0).slice(0,3)},!1);let F=.0193*v*b+(t.gaze||0);n(g,F,-.0046,.0492,.0044,.0041,.0017,0,9,5),n(1512209,F,-.0048,.05055,.0027,.0028,.0011,0,7,4),n(16777215,F-.0015,-.0031,.0518,83e-5,79e-5,6e-4,0,4,3)}let T=[],M=[],L=[];for(let F=0;F<=5;F++){let k=F/5,X=Math.sin(Math.PI*k);T.push(I(k,(t.closed?-.002:.0037)*X,.0511+.0032*X,74e-5*X)),L.push(I(k,-.0033*X-6e-4,.0508+.0023*X,36e-5*X)),M.push([v*(.008+.03*k)*b,.0076+.0044*X-.0014*k,.0544-.0135*k+.0027*X,(h?.00109:.00208)*Math.pow(1-k,.51)*(.54+.69*Math.sin(Math.min(1,k*2)*1.57))+25e-5])}s(h?6373950:y,T,5),s(d(a,.72),L,4),s(h?6569782:y,M,6),s(m,[[0,-.041,.054,.00145],[.005*v,-.04,.053,.00196],[.0117*v,-.041,.0499,48e-5]],6)}n(h?14912901:d(a,.65),0,-.044,.0515,.009,.00245,.0035,0,12,5),s(d(m,.65),[[-.012,-.041,.05,3e-4],[0,-.042,.055,61e-5],[.012,-.041,.05,3e-4]],5)}else{for(let _ of[-1,1])n(g,_*.019,-.004,.05,.007,.0036,.003),n(y,_*.021,.008,.05,.013,.002,.003,-.15*_);n(m,0,-.042,.054,.01,.0028,.002)}if(l!=="shaved"){f||n(o,0,.041,-.002,.057,.0355,.059,0,22,9),e(o,r?20:9,r?8:4,(_,v)=>{let I=_*Ve,T=Math.cos(I),M=f?Math.max(0,1.9*(.69-T)):1.48-.48*T-.14*T*T+.076*Math.cos(5*I),L=(1-v)*Math.min(2.57,M),F=Math.sin(L)*(1+.032*Math.sin(13*I+L*1.6));return[.059*b*F*Math.sin(I),.003+.071*Math.cos(L),(f?-.014:-.005)+.066*F*T,.77+.2*Math.sin(I*11+L*3)]}),u&&n(o,0,-.035,-.045,f?.055:.064,f?.066:.081,.035,0,10,6);for(let _ of[-1,1]){if(!f&&r)for(let v=0;v<4;v++){let I=.032+v*.005;if(l==="curly"&&h){let T=.005*v;s(v%2?d(o,1.9):o,[[_*1e-4,.044+T,.05-.004*v,.0045],[_*.01,.038+T,.053-.003*v,.007],[_*.025,.039+T,.049-.002*v,.009],[_*.035,.031+T,.044-.002*v,.009],[_*.045,.025+T,.035-.004*v,.011],[_*.052,.019+T,.02-.003*v,.011],[_*.054,.003,.014-.003*v,.005]],9);continue}s(v%2?o:p,[[0,I+.013,.047-v*.004,.003],[.019*_,I+.007,.055-v*.003,.008],[.04*_,I,.04-v*.005,.01],[.052*_,I-.014,.022-v*.006,.009],[.054*_,.004,-.005,.005]],7)}if(u)for(let v=0;v<(r?5:2);v++){let I=(f?.001:.013)-v*.012,T=(f?.042:.047)+.003*(v%3),M=l==="curly"?.011:.005;if(f&&c==="short"){s(v%2?p:o,[[_*T,.031,I-.01,.006],[_*.05,.005,I,.009],[_*.05,-.023,I-.01,.012],[_*.041,-.052,I-.012,.009],[_*.036,-.077,I-.017,.002]],6);continue}s(v%2?p:o,[[_*T,.036,I-.015,.009],[_*(T+.003),.005,I,.014],[_*T,-.032,I+.003,.014],[_*(T+M),-.064,I-.002,.016],[_*T,-.088,I+.008,.013],[_*(T+M+.003*v),-.116-v*.003,I+.019,.01],[_*(T+.006),-.129,I+.014,.002]],r?7:4)}}}if(c!=="none"){let _=c==="long"?.122:c==="forked"?.105:.083;for(let v of[-1,1]){let I=r?10:3;for(let T=0;T<I;T++){let M=T/(I-1),L=M*1.48,F=.045*Math.sin(L),k=.046*Math.cos(L),X=(c==="forked"?.005:.001)+M*.024;s(T%3===1?p:o,[[v*F,-.053+.041*M*M,k,.003],[v*F,-.061+.023*M,k+.003,.009],[v*F*.86,-.071+.013*M,k+.008,.009],[v*X,-_+.024*M,.047-M*.025,.007],[v*X*.91,-_-.004+.031*M+.005*Math.sin(M*25),.044-M*.02,.001]],r?7:4)}s(o,[[0,-.033,.054,.002],[.008*v,-.034,.055,.0032],[.018*v,-.039,.051,.0037],[.025*v,-.049,.047,.003],[.033*v,-.054,.044,6e-4]],6)}}}function Rg(i,t){return Ac(i,{...t,yaw:(t.yaw||0)+(t.headYaw||0),pitch:t.headPitch,tilt:t.headTilt},e=>Cc(e,t))}function hn(i,t={}){let e=t.robe??16775662,n=t.cloak??e,s=t.drape||"none",r=t.trim??e,o=t.skin??14856587;return Ac(i,t,a=>{let{detail:l,sheet:c,strand:h,oval:f}=a,u=l?44:8,d=t.skirt||.136,p=t.hem||.027,y=t.sway??.011,g=t.width||1;for(let R of[-1,1]){let _=R*.049,v=R*.018;if(f(o,_,.025,v+.021,.029,.023,.067,0,8,4),h(o,[[_,.018,v,.025],[_,.102,v-.008,.03],[R*.037,.421,0,.042]],7),l){for(let I=0;I<5;I++)f(o,_+R*(I-2)*.009,.017,v+.076-I*.002,.005,.009,.015,0,5,3);if(t.sandals){f(6175784,_,.007,v+.018,.032,.008,.078,0,7,4);for(let I of[-1,1])h(8474921,[[_+R*.03,.013,v+.041+I*.019,.005],[_,.047,v+.042,.006],[_-R*.03,.013,v+.041-I*.019,.005]],5);for(let I=0;I<3&&p>.18;I++)h(8869938,[[_-.026,.056+.036*I,v,.005],[_,.073+.036*I,v+.024,.006],[_+.026,.089+.036*I,v,.005]],5)}}}a.patina(t.weathered);let m=[[p+.009,d*.7,.073,.07],[p,d,d*.82,.093],[p+.023,d*.99,d*.804,.094],[Ae(p,.49,.39),d*.84+.011,d*.64+.012,.098],[Ae(p,.49,.72),d*.67+.024,.085,.1],[.5,.095,.076,.089],[.56,.087,.068,.062],[.58,.095,.075,.072],[.596,.092,.067,.093],[.663,.098,.072,.052],[.738,.112,.071,.043],[.785,.115,.064,.055],[.805,.093,.056,.063],[.829,.046,.043,.07],[.826,.021,.021,.064]];function C(R,_){let[v,I,T,M]=m[_],L=R*Ve,F=Math.sin(8*L+v*4+.9*Math.sin(L*3+v*4))+.52*Math.cos(12*L-v*5.2)+.19*Math.sin(16*L+v*9),k=1+(l?M*F:.046*Math.sin(6*L+v)),X=Math.sin(Math.PI*v/.83);return[I*g*k*Math.sin(L)+X*y,v+(v<.09?.007*Math.cos(3*L):0),T*k*Math.cos(L)+.012*X*Math.sin(L*2)+.007*X,.88+(t.gathered&&_>=8?.174:.108)*F]}let x=l?m.map((R,_)=>_):[1,5,7,11,13];if(c(e,u,x.length-1,(R,_,v,I)=>C(v/u,x[I])),a.stitch=(R,_)=>{let v=2;for(;v<m.length-1&&m[v][0]<_;)v++;let I=R*u/Ve,T=Math.floor(I),M=I-T,L=H=>{let K=C(T/u,H),Z=C((T+1)/u,H);return K.map((q,at)=>Ae(q,Z[at],M))},F=L(v-1),k=L(v),X=We((_-F[1])/(k[1]-F[1]),0,1);return[Ae(F[0],k[0],X)+.002*Math.sin(R),_,Ae(F[2],k[2],X)+.002*Math.cos(R)]},t.trim&&l&&(c(r,u,1,(R,_)=>{let v=C(R,1);return[v[0]*1.012,v[1]+.005+_*.009,v[2]*1.012,1]}),c(r,25,1,(R,_)=>[.063*Math.sin(R*Ve),.82-.022*Math.cos(R*Ve)+_*.005,.061*Math.cos(R*Ve),1])),f(o,0,.846,-.003,.032,.055,.033),t.soft&&l&&c(e,32,4,(R,_)=>{let v=R*Ve,I=Math.cos(v),T=.066-.031*_+.0017*Math.sin(v*14);return[T*Math.sin(v),.804+.025*_-.014*I+.0016*Math.sin(v*14),T*I,.89+.103*Math.cos(v*14)]}),s!=="none"){let R=s==="left"?-1:1,_=s==="sash"||s==="left"||s==="right",v=l?27:8,I=l?13:3;c(n,v,I,(M,L)=>{let F=.055+.761*L,k=Fe(.67,.95,L),X=(1-L)**3,H=Math.sin(M*36+L*2.7)+.45*Math.cos(M*69+L*5),K=Ae(s==="back"?1.46:1.04,s==="back"?4.82:5.24,M),Z=.122+X*(d-.091)+.009*H;return[.96*g*Z*Math.sin(K),F+.036*Math.sin(M*4)*X+.013*Math.sin(5*M)*k,Z*.85*Math.cos(K)-.013,.84+.11*H]},!1);let T=(M,L,F)=>{let k=Ae(.035,.791,L),X=Math.sin(19*M+2.5*L)+.45*Math.cos(29*M-3*L),H=.017*Math.sin(M*3.14)*Math.sin(L*3.14),K=Fe(.87,1,L);return[F*Ae(.122+.022*(1-L),.052-.032*(1-L)-K*.015,M)*g,k+K*(.018*M-.016)+.013*Math.sin(M*3.4),.035+.053*Math.sin(M*2.17)+H+.005*X+(.052+Math.max(0,d-.136)*.87)*(1-L)**2-.04*K,.84+.103*X]};if(s==="both")for(let M of[-1,1])c(n,l?16:5,I,(L,F)=>T(L,F,M),!1),t.trim&&l&&c(r,1,I,(L,F)=>{let k=T(.91+L*.09,F,M);return k[2]+=.003,k},!1);if(_){let M=(L,F)=>{let k=Math.sin(Math.PI*F),X=Math.sin(L*17-F*4+.7*Math.sin(6*F))+.5*Math.cos(27*L-F*2),H=R*(Ae(-.103,.084,F)+(L-.5)*(.107+.082*k)-.022*k),K=.097+.019*k-.047*(Math.abs(H)/.15)**3+.007*X,Z=Ae(.293+.25*L,.818-.024*L,F)-.044*k;return[H,Z,K,.85+.123*X]};c(n,l?21:7,I,(L,F)=>M(L,F),!1),c(n,l?18:5,I,(L,F)=>{let k=M(L,0),X=Math.sin(L*17+F*1.3);return[Ae(-R*(.135-.082*L),k[0],F),Ae(.048+.205*L,k[1],F),Ae(.061+.052*L+.009*X,k[2],F),.84+.125*X]},!1),t.trim&&l&&c(r,1,I,(L,F)=>{let k=M(.03+L*.042,F);return k[2]+=.0025,k},!1)}}for(let R=0;R<2;R++){let _=R*2-1,v=ge(...t.elbows?.[R]||[.135*_,.611,.026]),I=ge(...t.hands?.[R]||[_*.063,.64,.153]),T=I.clone().sub(v).normalize(),M=ge(.092*_*g,.77,0),L=I.clone().addScaledVector(T,-.042),F=t.sleeves?.[R]??(s==="both"||s==="left"&&!R||s==="right"&&R||t.weathered?n:e),k=(dt,Ht,Zt)=>[dt.x,dt.y,dt.z,Ht,Zt],X=t.shortSleeves;f(F,M.x,M.y,M.z,.049,.046,.057,_*.14),h(F,[k(M,.049,.054),k(M.clone().lerp(v,.33),.052,.052),k(M.clone().lerp(v,.75),.043,.049),k(v,.046,.05),k(v.clone().addScaledVector(T,.012),.032)],l?15:7,.092,.27),f(F,v.x,v.y,v.z,.046,.046,.046,0,7,4);let H=v.clone().lerp(L,.55),K=L.clone().addScaledVector(T,-.009);l?X?h(o,[k(v,.033),k(H,.029),k(L,.018)],l?9:6):(h(F,[k(v,.043,.048),k(H,.046,.051),k(K,.046,.052),k(L.clone().addScaledVector(T,-.006),.041,.045)],l?16:7,.113,.38),h(t.cuff??(t.trim||e),[k(K.clone().addScaledVector(T,-.014),.045,.053),k(K,.051,.06),k(L,.05,.058),k(L.clone().addScaledVector(T,.003),.047,.052),k(L.clone().addScaledVector(T,-.004),.019)],l?16:7,.074,.38)):h(X?o:F,[k(v,.041),k(L,.04),k(I,.016)],4),a.patina(!1),h(o,[k(L.clone().addScaledVector(T,-.015),.021),k(L,.017),k(I,.018)],l?9:5);let Z=t.fingers?.[R]?ge(...t.fingers[R]).normalize():T.clone(),q=t.grip?.[R];q&&!t.fingers?.[R]&&Z.set(-_*.94,.1,.22).normalize();let at=ge().crossVectors(ge(0,0,1),Z);at.lengthSq()<.1&&at.set(1,0,0),at.normalize(),at.y<0&&at.negate();let _t=(dt,Ht,Zt,Kt)=>{let $t=I.clone().addScaledVector(Z,dt).addScaledVector(at,Ht);return $t.z+=Zt,k($t,Kt)};if(f(o,I.x,I.y,I.z,.019,.021,.016),l){for(let dt=0;dt<4;dt++){let Ht=(dt-1.5)*.009,Zt=.04-(dt===0?.009:dt===3?.004:0);h(o,[_t(.003,Ht,.004,.0063),_t(.021,Ht,.009,.0059),_t(Zt-.008,Ht*1.06,q?0:.009,.0052),_t(Zt,Ht*1.14,q?-.013:.005,.003)],6)}h(o,[_t(-.014,.007,.006,.009),_t(-.003,.021,.012,.0078),_t(.015,.024,.011,.006),_t(.022,.021,.007,.004)],7)}a.patina(t.weathered)}if(a.patina(!1),t.veil){f(t.veil,0,.968,-.014,.076,.055,.063,0,16,8);let R=(_,v)=>{let I=Ae(.786,Ve-.786,_),T=1+.048*Math.sin(_*42+v*3),M=Fe(.939,1,v),L=Ae((t.skirt||.17)+.013,.08,v)*T*(1-M*.88),F=Fe(.68,.88,v);return[L*Math.sin(I),.068+.96*v-.019*(1-v)*Math.cos(I),L*Math.cos(I)+.01*F,.86+.1*Math.sin(_*42+v*3)]};if(c(t.veil,l?34:10,l?24:12,R,!1),l)for(let _ of[0,1])c(r,2,24,(v,I)=>{let T=R(_?1-v*.013:v*.013,I);return T[2]+=.002,T},!1)}t.accessories?.(a);let b=new Ie().makeRotationFromEuler(new vn(t.headPitch||0,t.headYaw||0,t.headTilt||0,"YXZ"));b.setPosition(0,.924,.004),a.transform(b),Cc(a,t)})}function Ig(i){let r=Ac(i,{y:6.158,z:.139,detailRange:9.5,eager:!0},o=>{let{sheet:a,strand:l,oval:c,detail:h}=o,f=[[-.006,.024,.045,-.027],[.008,.095,.101,-.018],[.033,.172,.131,-.014],[.077,.213,.153,-.01],[.158,.268,.164,0],[.247,.295,.166,-.002],[.311,.312,.161,-.002],[.367,.308,.155,-.004],[.423,.272,.136,-.007],[.462,.179,.111,-.003],[.477,.095,.086,.001],[.477,.058,.06,.004]];a(16776172,h?72:30,f.length-1,(p,y,g,m)=>{let[C,x,b,R]=f[m],_=p*Ve,v=Math.cos(_),I=Math.sin(_),T=Math.sin(11*_-7*C+.64*Math.sin(3*_))+.45*Math.cos(18*_+7*C),M=.018*Math.sin(4*C)*(1-.66*y);return[x*I*(1+.024*T),C+M*Math.cos(4*_),R+b*v*(1+.065*T),.83+.139*T]});for(let p of[-1,1]){let y=p*.007,g=[[.158,.345,-.018,.095,.101,0,-.06],[.217,.344,-.005,.115,.125,.12,-.03],[.282,.335,.012,.127,.126,.26,-.06],[.349,.333,.044,.123,.124,.46,-.02],[.391,.339,.089,.126,.125,.78,.075],[.417,.352,.143,.137,.126,.95,.12],[.433,.365,.215,.141,.126,1.01,.14],[.446,.377,.265,.144,.126,1.065,.14],[.452,.384,.297,.149,.131,1.08,.155],[.454,.386,.302,.135,.118,1.08,.155],[.448,.377,.276,.109,.096,1.08,.15],[.438,.364,.219,.063,.058,1.035,.135],[.425,.352,.178,5e-4,5e-4,1.01,.2]],m=(_,v)=>{let[I,T,M,L,F,k,X]=g[v],H=Ve*_,K=Math.cos(7*H-.24*v+p*.34)+.38*Math.sin(11*H+.24*v),Z=L*(1+.098*K)*Math.cos(H),q=F*Math.sin(H)*(1+.094*K),at=Math.sin(X)*Z;return[p*(I-Math.cos(k)*at-Math.sin(k)*q),T+y+Math.cos(X)*Z-.067*(1-Math.cos(H))*.5-.016*Math.sin(H+1.1)*Math.min(1,v/7),M-Math.sin(k)*at+Math.cos(k)*q,(v>9?.34:.81)+.161*K]};a(16776172,h?42:16,12,(_,v,I,T)=>m(_,T)),h&&a(16775400,42,2,(_,v,I,T)=>{let M=m(_,T+6);return M[0]+=.001*p,M[2]+=.002,M});let C=ge(p*(.36+.021*p),-.114-.023*p,.927).normalize(),x=ge().crossVectors(C,ge(-.24*p,-.97,.04)).normalize(),b=ge().crossVectors(x,C).normalize(),R=new Ie().makeBasis(x,C,b);R.setPosition(.512*p,.33+y,.452),o.transform(R),l(13080438,[[.013*p,-.274,.009,.051],[.002*p,-.157,-.001,.043],[0,-.074,.004,.032],[0,-.038,.002,.029],[0,.001,0,.033]],h?12:7),c(13080438,0,.004,0,.044,.056,.021,0,h?16:7,h?10:5),c(13080438,-p*.02,-.003,.011,.018,.032,.014,p*.34,9,6);for(let _=0;_<2;_++){let v=p*(_-1.5)*.021,I=_?.13:.124,T=_?.0107:.0113;l(13080438,[[v,.022,.001,T*1.11],[v,.051,0,T],[v*1.03,.079,-.004+_*.003,T*.94],[v*1.05,I-.017,-.007+.004*_,T*.85],[v*1.05,I-.005,-.004+.005*_,T*.65],[v*1.05,I,-.001+.005*_,T*.21]],9)}if(h){for(let _=0;_<2;_++){let v=p*(.011+_*.02),I=.119-_*.018,T=.0103-.001*_;l(13080438,[[v,.021,0,T*1.13],[v,.048,.002,T],[v*1.03,.069,.007+.005*_,T*.93],[v*1.045,I-.018,.014+.006*_,T*.82],[v*1.035,I-.008,.022+.006*_,T*.72],[v*1.02,I-.003,.028+.006*_,T*.46],[v,I,.031+.006*_,T*.2]],8)}l(13080438,[[-p*.021,-.011,.008,.017],[-p*.041,.008,.019,.016],[-p*.051,.025,.027,.013],[-p*.055,.044,.034,.011],[-p*.055,.056,.034,.008],[-p*.054,.061,.033,.003]],9)}else c(13080438,p*.024,.067,.01,.022,.046,.014,0,6,4),c(13080438,-p*.044,.022,.018,.014,.041,.014,.59*p);o.transform(null)}let u=(p,y)=>{let g=2*y-1,m=g*g,C=Math.sin(14.3*p+2.1*m+.5*g)+.35*Math.cos(22*p-2*y);return[g*(.299-.112*p),Ae(.163+.111*p,.406+.043*p,m)+.004*C,.19+.021*p-.17*m+.014*C,.78+.148*C]};a(15657436,h?28:10,h?40:14,u,!1),h&&a(16775400,2,40,(p,y)=>{let g=u(.062*p,y);return g[2]+=.002,g},!1),a(15657436,h?44:16,h?18:7,(p,y)=>{let g=p*Ve,m=Math.cos(g),C=Math.max(m,0),x=Math.sin(Math.PI*y),b=Math.sin(17*y+3*m)+.37*Math.sin(6*g+7*y),R=Ae(.223,.088,y)+.012*b,_=Ae(.394,.49,y)-C*C*(.148-.092*y)+.0069*b;return[R*Math.sin(g),_,(R*.63+.012*x)*m+.071+.007*b,.77+.16*b]}),c(13080438,0,.484,.008,.073,.11,.072);let d=new Ie().makeRotationX(.308);if(d.scale(ge(2.01,2.08,2.04)),d.setPosition(0,.628,.054),o.transform(d),Cc(o,{skin:13080438,keepProfile:!0,hair:12564646,hairStyle:"long",beard:"long",faceWidth:1.028,iris:4929838,lips:7881524}),h)for(let p of[-1,1])for(let y=0;y<5;y++){let g=y*.007,m=p*(.031+y*.004);l(y%2?13025974:14999503,[[p*.047,.041,.036-g,.002],[p*(.054+g*.24),.022,.033-g,.008],[p*(.061+g*.29),-.003,.017-g,.009],[p*(.057+g*.47),-.041,.023-g,.011],[p*(.068+g*.37),-.066,.016-g,.008],[p*(.059+g*.41),-.092,.027-g,.006],[p*(.075+g*.19),-.108,.029-g,.001]],7),l(y%2?14933710:14078140,[[m,-.018,.031-g*.54,.0012],[m*.86,-.043,.049-g*.66,.0065],[m*.67,-.061,.056-g*.61,.007],[m*.77,-.075,.059-g*.61,.006],[m*.55,-.091,.061-g*.5,.0062],[m*.62,-.113+y*.004,.056-g*.45,.0036],[m*.34,-.139+y*.006,.047-g*.51,8e-4]],7)}o.transform(null)});r.scale.set(.963,.9,.878),r.name="God the Father";for(let o of r.children){let{position:a,color:l}=o.geometry.attributes;for(let c=0;c<a.count;c++){let h=a.getX(c),f=a.getY(c),u=a.getZ(c),p=.95+1.41*Math.exp(-9*h*h-14*(f-.015)**2)*Fe(-.07,.1,u)-.095*Fe(.46,.79,f);l.setXYZ(c,l.getX(c)*p,l.getY(c)*p,l.getZ(c)*(p+.022))}}return r}function Pg(){let i=new Ne(new _i(1470,Ee?48:72,Ee?28:42),new $n({map:wc.sky,side:ln,fog:!1,toneMapped:!1,depthWrite:!1}));i.rotation.y=2.25,i.renderOrder=-100,He.add(i),bo(()=>i.position.copy(xe.position)),He.background=new ue(15002864),He.fog=new Xr(14935519,.00258);let t=new ro(13951999,13549484,1.71);He.add(t);let e=new oo(16773594,2.95);e.target.position.set(0,0,39),e.position.set(69,96,95),e.castShadow=!0;let n=e.shadow,s=103;n.mapSize.setScalar(Ee?2048:4096),Object.assign(n.camera,{left:-s,right:s,top:s,bottom:-s,near:2,far:295}),n.camera.updateProjectionMatrix(),n.normalBias=.036,n.bias=-16e-5,n.radius=2.3,He.add(e,e.target),fn.sun=e;let r=new pr(16774882,20,18,1.56);r.position.set(0,5.86,-2),He.add(r);let o=new pr(16770493,8,9,1.35);o.position.set(0,5,-9.4),He.add(o);let a=(l,c)=>.5*Math.sin(3*l+1.1+c)+.34*Math.cos(7*l-.9+2*c)+.17*Math.sin(12*l+5.9+c)+.098*Math.sin(29*l+.7*c)+.041*Math.cos(63*l+3*c)+.025*Math.sin(125*l+5*c)+.014*Math.sin(256*l+8*c)+.011*Math.sin(349*l+3.1*c);for(let l=0;l<2;l++){let c=Mo(593+l),h=[],f=[],u=[],d=768,p=new ue(l?7438726:4874574),y=new ue(l?8425624:6781288),g=Ee?5:18;for(let x=0;x<=g;x++){let b=x/g;for(let R=0;R<=d;R++){let _=R/d*Ve,v=a(_,l),I=a(_+.12,l+4),T=(l?440:235)+b*(l?440:326)+b*65*I,M=-11+b*((l?112:65)+(l?62:38)*v)+Math.sin(b*3.14159)*(10*I+8*Math.sin(33*_+I*1.4)+13*Math.sin(8*_+.02*b)+4*c());T+=Math.max(0,Math.min(1,(-Math.cos(_)-.32)*4,(Math.sin(_)+.5)*4))*(l?65:244)*(1-b),h.push(T*Math.sin(_),M,T*Math.cos(_));let L=p.clone().lerp(y,b*b).multiplyScalar(.69+.18*I+.21*Math.sin(33*_+I*1.4)+.18*c());if(f.push(L.r,L.g,L.b),R&&x){let F=x*(d+1)+R;u.push(F-d-2,F-d-1,F,F-d-2,F,F-1)}}}let m=new Ce;m.setAttribute("position",new ce(h,3)),m.setAttribute("color",new ce(f,3)),m.setIndex(u);let C=new $n({vertexColors:!0,side:ke,fog:!1,toneMapped:!1});C.onBeforeCompile=x=>{x.uniforms.slope={value:an("grass")},x.vertexShader=`varying vec3 hillside;
`+x.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
hillside=position;`),x.fragmentShader=`varying vec3 hillside; uniform sampler2D slope;
`+x.fragmentShader.replace("#include <opaque_fragment>",`vec2 fuv=vec2(hillside.x+hillside.z,hillside.y+.41*hillside.z);
   vec3 shrub=texture2D(slope,fuv*.023).rgb;
   outgoingLight*=.63+shrub*1.79+texture2D(slope,fuv*.006).r;
   float distant=smoothstep(0.,1200.,length(hillside-cameraPosition));
   outgoingLight=mix(outgoingLight,vec3(.63,.71,.79),.043+.77*distant);
   #include <opaque_fragment>`)},He.add(new Ne(m,C))}}function Lg(){function i(p,y,g,m,C){let x=[],b=[],R=[],_=[],v=p.length;for(let T=0;T<y.length;T++)for(let M=0;M<v;M++){let L=p[M],F=y[T],k=g(L,F);if(x.push(L,k,F),b.push(L/m,-F/m),C){let X=C(L,F,k);_.push(X.r,X.g,X.b)}if(T&&M){let X=T*v+M;R.push(X-v-1,X-1,X,X-v-1,X,X-v)}}let I=new Ce;return I.setAttribute("position",new ce(x,3)),I.setAttribute("uv",new ce(b,2)),C&&I.setAttribute("color",new ce(_,3)),I.setIndex(R),I.computeVertexNormals(),I}let t=(p,y)=>{if(Ee){let m=new Set;for(let C=p-10;C>=-480;C-=C<p-60?16:10)m.add(C);m.add(-480);for(let C=p;C<=y;C+=2)m.add(C);for(let C=y+10;C<=480;C+=C>y+60?16:10)m.add(C);if(m.add(480),y===178){for(let C=63;C<=101;C+=2)m.add(C);for(let C=123;C<=129;C+=2)m.add(C)}else for(let C=11;C<=29;C+=2)m.add(C);return Array.from(m).sort((C,x)=>C-x)}let g=[];for(let m=-480;m<p;m+=5)g.push(m);for(let m=p;m<=y;m++)g.push(m);for(let m=y+5;m<=480;m+=5)g.push(m);return g},e=i(t(-90,90),t(-90,178),(p,y)=>Math.min(Ec(p,y),y<-147&&p>-66&&p<246||y<-101&&p>130&&p<188?12.4:100)-.038-(y<=-100&&y>=-110&&Math.abs(p-14)<=4?.19:0),12,(p,y,g)=>{let m=new ue(8563038),C=new ue(15326137),x=Math.sin(p*.12-y*.05)+Math.sin(y*.146+p*.026)+Math.cos(p*.33-y*.15)+Math.cos(y*.54+p*.28)*.41;return m.lerp(C,We(.29+.18*x+(1-Fe(0,9,Math.abs(p)))*.57,.08,1)).multiplyScalar(.78+.099*x)}),n=new Pn({map:an("earth"),roughness:1,vertexColors:!0});n.onBeforeCompile=p=>{p.uniforms.broken={value:an("grass")},p.fragmentShader=`uniform sampler2D broken;
`+p.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=0.64+1.72*texture2D(broken,mat2(0.37,-.29,.29,.37)*vMapUv).rgb;`)};let s=fn.terrain=new Ne(e,n);s.receiveShadow=!0,He.add(s);let r=Mo(261),o=Ee?1:2,a=(p,y)=>Array.from({length:(y-p)*o+1},(g,m)=>p+m/o),l=i(a(-32,32),a(-20,56),()=>0,7,(p,y)=>{let g=Math.min(32-Math.abs(p),56-y,y+20,Math.max(0,Math.hypot(p,y)-18.95)),m=.62+.34*Fe(0,1.95,g)+.025*Math.cos(p*3.53)+.039*r()+.043*Math.sin(p*.457-y*.145);return new ue(16644334).multiplyScalar(m)}),c=new Pn({map:an("road"),vertexColors:!0,roughness:.87,bumpMap:an("concrete"),bumpScale:.035});c.onBeforeCompile=p=>{p.uniforms.stain={value:an("concrete")},p.fragmentShader=`uniform sampler2D stain;
`+p.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
  vec2 slabs=vMapUv*1.75;vec2 f=abs(fract(slabs-.5)-.5);
  vec2 line=smoothstep(vec2(0.),fwidth(slabs)+.002, f);
  vec3 mask=texture2D(stain,mat2(0.49,-.46,.46,.49)*vMapUv).rgb;
  float randP=fract(sin(dot(floor(slabs),vec2(13.17,71.91)))*4391.82);
  diffuseColor.rgb*=(.94+.09*randP)*(.61+vec3(.81)*mask)*(.86+.14*min(line.x,line.y));`)};let h=new Ne(l,c);h.receiveShadow=!0,He.add(h);let f=document.createElement("canvas");f.width=f.height=1024;let u=f.getContext("2d");u.scale(16,1024/76),u.translate(32,20),u.fillStyle="rgba(43,35,26,.7)",u.filter="blur(8px)";for(let p of ff)Math.abs(p.x)>33||p.z<-21||p.z>57||Math.hypot(p.x,p.z)<17.8||(u.save(),u.translate(p.x,p.z),p.r?(u.beginPath(),u.arc(0,0,p.r+.31,0,Ve),u.fill()):(u.rotate(-Math.atan2(p.si,p.co)),u.fillRect(-p.w-.21,-p.d-.24,2*p.w+.42,2*p.d+.48)),u.restore());let d=new Ne(new sn(64,76),new $n({map:new jn(f),transparent:!0,depthWrite:!1,opacity:.81}));d.rotation.x=-Math.PI/2,d.position.set(0,.004,18),He.add(d)}function Dg(i){let t=new en;i.church=t,t.name="Sacrifice Valley Cathedral",He.add(t);let e=Mo(1725),n=Ve/16,s=15.86,r=Math.tan(n/2)*s,o=(Q,tt=null,P={})=>new Pn({color:Q,map:tt,roughness:.83,...P}),a=(Q,tt,P,ht=0,mt=0,St=0,Ct=!0)=>{let yt=new Ne(tt,P);return yt.position.set(ht,mt,St),yt.castShadow=Ct,yt.receiveShadow=!0,Q.add(yt),yt},l=(Q,tt=0,P=0,ht=0,mt=0)=>{let St=new en;return St.rotation.y=mt,St.position.set(tt,P,ht),Q.add(St),St},c=(Q,tt,P,ht=0)=>l(Q,Math.sin(tt)*P,ht,Math.cos(tt)*P,tt),h=new Map,f=new Map;function u(Q,tt,P,ht,mt,St,Ct,yt){let Pt=!!tt.map&&tt!==X,Dt=[St,Ct,yt,Pt].join(":"),ne=h.get(Dt);if(!ne){if(ne=new Kn(St,Ct,yt),Pt){let fe=ne.attributes.uv;for(let Se=0;Se<24;Se++){let Pe=Se>>3;fe.setXY(Se,fe.getX(Se)*(Pe===0?yt:St)/3,fe.getY(Se)*(Pe===1?yt:Ct)/3)}}h.set(Dt,ne)}return a(Q,ne,tt,P,ht,mt)}function d(Q,tt,P,ht,mt,St,Ct,yt=St,Pt=24,Dt=!1){let ne=[yt,St,Ct,Pt,Dt].join(":"),fe=f.get(ne);return fe||(fe=new Vn(yt,St,Ct,Pt,1,Dt),f.set(ne,fe)),a(Q,fe,tt,P,ht,mt)}function p(Q,tt,P,ht,mt,St=7){let Ct=ge(...P),yt=ge(...ht),Pt=Ct.clone().lerp(yt,.5),Dt=yt.sub(Ct),ne=d(Q,tt,...Pt.toArray(),mt,Dt.length(),mt,St,!0);return ne.quaternion.setFromUnitVectors(ge(0,1,0),Dt.normalize()),ne}let y=o(16776437,an("wall")),g=o(13027006,an("wall")),m=o(3317751,an("wall")),C=o(1201799),x=o(15856626),b=o(16776692),R=o(3488578),_=o(14276295),v=o(12896714,null,{metalness:.38,roughness:.33}),I=o(13342280,null,{metalness:.43,roughness:.42}),T=o(1648941),M=o(1656895,null,{roughness:.24,metalness:.12}),L=o(1598116),F=o(6112568),k=o(13157301,an("concrete")),X=(()=>{let Q=document.createElement("canvas");Q.width=1024,Q.height=192;let tt=Q.getContext("2d");tt.fillStyle="#ecebe0",tt.fillRect(0,0,1024,192),tt.strokeStyle="#546b70",tt.lineWidth=9,tt.strokeRect(8,8,1008,176),tt.textAlign="center",tt.fillStyle="#223338",tt.font="bold 50px Georgia",tt.fillText("CHURCH OF THE",512,77),tt.font="bold 76px Georgia",tt.fillText("MOST HOLY TRINITY",512,157);let P=new jn(Q);return P.colorSpace=Je,P.anisotropy=8,o(16777215,P)})();function H(Q){let tt=document.createElement("canvas");tt.width=tt.height=1024;let P=tt.getContext("2d");P.fillStyle=Q?"#858786":"#5d6466",P.fillRect(0,0,1024,1024);let ht=Q?8:6,mt=1024/ht;for(let Ct=0;Ct<ht;Ct++)for(let yt=0;yt<ht;yt++){let Pt=Ct*mt,Dt=yt*mt,ne=e();P.save(),P.beginPath(),P.rect(Pt+1,Dt+1,mt-2,mt-2),P.clip(),P.translate(Pt+mt*.5,Dt+mt*.5),P.rotate(Math.floor(e()*4)*Math.PI/2),P.filter="saturate(0.2) brightness("+(Q?1.38+ne*.1:.77+ne*.39)+")",P.drawImage(wc.marble.image,Math.floor(e()*710),Math.floor(e()*710),202,202,-mt*.5,-mt*.5,mt,mt),P.filter="none",P.fillStyle=Q?"#cad4dd36":"#7491a132",P.fillRect(-mt*.5,-mt*.5,mt,mt),P.restore()}let St=new jn(tt);return St.wrapS=St.wrapT=zn,St.anisotropy=8,St.colorSpace=Je,St}let K=H(!0),Z=o(16777215,K,{roughness:.56}),q=o(14409699,K),at=o(14937578,H(!1),{roughness:.23});i.sanctuaryFloor=at;function _t(Q,tt,P,ht,mt){let St=new ur(Q,tt,256,1);St.rotateX(-Math.PI/2);let Ct=St.attributes.position,yt=St.attributes.uv;for(let Pt=0;Pt<Ct.count;Pt++)yt.setXY(Pt,Ct.getX(Pt)/mt,Ct.getZ(Pt)/mt);a(t,St,ht,0,P,0,!1)}_t(0,15.97,.9,at,4.1);for(let Q=0;Q<5;Q++){let tt=18.95-Q*.36,P=(Q+1)*.18,ht=new Vn(tt,tt,.182,256,1,!0),mt=ht.attributes.uv;for(let St=0;St<mt.count;St++)mt.setXY(St,Math.round(tt*Ve/3)*mt.getX(St),mt.getY(St)*.125);a(t,ht,q,0,P-.091,0),_t(Q===4?15.967:tt-.361,tt+.014,P,Z,3),d(t,_,0,P-.025,0,tt+.014,.035,tt+.014,256,!0)}let dt=(()=>{let Q=document.createElement("canvas");Q.width=Q.height=128;let tt=Q.getContext("2d");for(let ht of[-128,0,128])tt.lineWidth=12,tt.strokeStyle="#165185",tt.beginPath(),tt.moveTo(ht-10,-10),tt.lineTo(ht+138,138),tt.stroke(),tt.lineWidth=5,tt.strokeStyle="#277ac2",tt.stroke();let P=new jn(Q);return P.repeat.set(10,11),P.wrapS=P.wrapT=zn,P.colorSpace=Je,P.anisotropy=4,o(16777215,P,{alphaTest:.04,transparent:!0,side:ke,depthWrite:!1})})();function Ht(Q,tt=3.01,P=3.18,ht=!1){for(let mt of[-1,1]){let St=l(Q,mt*tt/2,.916,.025,ht?-mt*1.52:0),Ct=tt/2,yt=-mt*Ct/2;for(let Dt of[-1,1])a(St,new sn(Ct,P/2),dt,yt,P*(.5+Dt*.25),0,!1).scale.set(-mt,Dt,1);for(let Dt=0;Dt<3;Dt++)u(St,L,yt,P*Dt/2,0,Ct,.055,.047);for(let Dt=0;Dt<2;Dt++)u(St,L,-mt*Ct*Dt,P/2,0,.052,P,.047);for(let Dt=0;Dt<3;Dt++)u(St,C,-mt*.025,P*(.1+.4*Dt),.04,.06,.135,.064);let Pt=Dt=>-mt*(Ct-Dt);u(St,T,Pt(.066),1.405,0,.087,1.754,.057),u(St,T,Pt(.379),1.682,0,.55,.182,.058);for(let Dt of[1.59,1.774])u(St,b,Pt(.38),Dt,0,.56,.013,.067);for(let[Dt,ne]of[[2.028,.511],[1.057,1.073]])u(St,b,Pt(.106),Dt,0,.013,ne,.067);for(let Dt of[.523,2.284])u(St,b,Pt(.065),Dt,0,.091,.013,.067);u(St,b,Pt(.654),1.682,0,.013,.193,.067);for(let Dt of[1.29,1.47])p(St,v,[Pt(.11),Dt,.03],[Pt(.27),Dt,.075],.009,5);p(St,v,[Pt(.27),1.29,.075],[Pt(.27),1.47,.075],.01,5)}}function Zt(Q,tt,P,ht){let mt=P*.5,St=a(Q,new zi(mt,32,0,Math.PI),M,0,tt,ht);St.scale.y=.74;let Ct=a(Q,new zi(mt,32,0,Math.PI),Kt,0,tt,-.2);Ct.rotation.y=Math.PI,Ct.scale.y=.74;for(let yt of[-1,1]){let Pt=a(Q,new Ge(mt,.055,6,36,Math.PI),yt===1?m:b,0,tt,yt===1?ht+.024:-.227);Pt.scale.y=.74;for(let Dt of[-.76,.76,0])p(Q,yt===1?m:b,[0,tt,yt*.23],[Math.sin(Dt)*mt,tt+.74*mt*Math.cos(Dt),yt*.23],.036)}u(Q,m,0,tt,ht,P+.08,.085,.13)}let Kt=o(13491607,null,{emissive:7636302,emissiveIntensity:.6});for(let Q=-7;Q<=8;Q++){let tt=n*Q,P=c(t,tt,s),ht=Math.abs(Q)<=5,mt=Q===1,St=(yt,Pt,Dt=.39)=>Ti(Math.sin(tt)*s+Math.cos(tt)*yt,Math.cos(tt)*s-Math.sin(tt)*yt,Pt,Dt,tt),Ct=(yt,Pt,Dt,ne)=>u(P,y,yt,Pt,0,Dt,ne,.38);if(ht){let yt=r-1.53;for(let Pt of[-1,1])Ct(Pt*(1.53+yt/2),3.99,yt+.009,6.18),u(P,m,Pt*(1.53+yt/2),1.034,0,yt+.014,.268,.419),u(P,m,Pt*1.556,2.526,0,.112,3.28,.47);if(Ct(0,5.616,3.078,2.932),u(P,m,0,4.121,0,3.22,.112,.47),Ht(P,3.01,3.17,mt),mt)for(let Pt of[-1,1])St(Pt*(1.53+yt/2),yt),Ti(Math.sin(tt)*(s-.69)+Pt*1.5*Math.cos(tt),Math.cos(tt)*(s-.69)-Pt*1.5*Math.sin(tt),.1,1.52,tt);else St(0,2*r+.06);if(Q<0||Q>=2)Zt(P,4.57,3.02,.201);else{u(P,T,0,5.62,.196,1.64,.82,.042);for(let Pt of[5.22,5.645]){u(P,g,0,Pt+.11,.33,1.72,.34,.036).rotation.x=-.79;for(let Dt=-3;Dt<=3;Dt++)u(P,M,Dt*.238,Pt+.11,.36,.219,.298,.016).rotation.x=-.79;u(P,g,0,Pt+.366,.245,1.72,.045,.106)}for(let Pt of[-.85,0,.85])u(P,g,Pt,5.62,.252,.041,.88,.152);Q||(u(P,g,0,4.728,.218,3.23,.646,.128),a(P,new sn(3.19,.602),X,0,4.726,.287))}}else Ct(0,3.99,2*r+.025,6.18),u(P,m,0,1.034,0,2*r+.025,.268,.419),St(0,2*r+.06);u(P,y,r-.01,3.986,.205,.18,6.155,.17),u(P,m,r-.01,1.032,.242,.2,.262,.18),u(P,g,0,6.57,.309,.095,.12,.36),u(P,R,0,6.56,.491,.342,.232,.086).rotation.x=.55,u(P,b,0,6.537,.532,.298,.178,.024).rotation.x=.55;for(let yt of[-2.7,-1.35,0,1.35,2.7])u(P,F,yt,7.05,.73,.078,.148,1.7).rotation.x=.235;Q%3===0&&(p(P,g,[r,1,.44],[r,6.56,.44],.051),p(P,g,[r,6.56,.44],[r,6.87,1.43],.052))}let $t=.222,Mt=16.71,pt=c(t,$t,Mt),Bt=o(8750724,an("stone"));u(pt,Bt,0,1.064,0,.897,.33,.749),u(pt,k,0,1.286,0,.816,.314,.718);for(let Q=0;Q<2;Q++)for(let tt=0;tt<5;tt++){let P=a(pt,new Zr(.121+e()*.03),tt%3?Bt:k,-.36+.176*tt+.02*Q,.981+.144*Q,.329);P.rotation.y=e()*Ve,P.scale.set(.97,.73,.53)}u(pt,g,0,1.339,.36,.255,.129,.022),u(pt,R,0,1.343,.374,.214,.089,.011),u(pt,_,0,1.359,.381,.155,.011,.003);let Yt=hn(pt,{height:2.334,y:1.428,z:-.021,yaw:.04,skin:14143423,hair:12894906,hairStyle:"bald",beard:"short",headYaw:.182,headPitch:.145,headTilt:-.021,robe:16052712,cloak:3622487,drape:"back",sleeves:[16052712,3622487],cuff:15525337,fingers:[null,[-.16,-1,.036]],skirt:.117,hem:.013,faceWidth:1.052,iris:5654852,elbows:[[-.115,.611,.031],[.123,.618,.029]],hands:[[-.024,.651,.129],[.076,.535,.128]],grip:[!0,!1],sandals:!1,accessories:ut});function ut({detail:Q,sheet:tt,strand:P,oval:ht,transform:mt}){let Ct=(Pt,Dt)=>{let ne=3.51*(Pt-.5),fe=Math.sin(ne),Se=Math.cos(ne),Pe=.028+.16*Fe(.35,.91,Pt),gn=.579+.04*fe-.033*Se,Ye=.44*Math.sin(ne*5+Dt*4.7+1.6*Math.sin(Dt*4))+.32*Math.cos(ne*11-Dt*3)+Math.sin(Math.PI*Dt)*Math.sin(Dt*17+5*ne-2.7*Math.sin(ne*1.5+Dt*1.9)),dn=.127+(1-Dt)*.013+.011*Ye-.012*Dt;return[fe*dn+.016*Dt,Pe+(gn-Pe)*Dt-.012*Math.sin(Math.PI*Dt),Se*dn*.91+.013*Dt,.835+.221*Ye]};if(tt(3426400,Q?31:9,Q?19:5,Ct,!1),tt(3426400,Q?31:9,Q?5:2,(Pt,Dt)=>{let[ne,fe,Se,Pe]=Ct(Pt,1);return[ne*(1+.013*Dt),fe+.045*Dt,Se*(1+.051*Math.sin(Dt*Math.PI))+.005*Dt,Pe*(.87+.12*Math.sin(Dt*6))]},!1),tt(3426400,Q?12:5,Q?8:4,(Pt,Dt)=>{let ne=Math.sin(Pt*Math.PI),fe=Math.cos(4*Math.PI*Pt+Dt*3);return[.03+.102*Pt+.035*(1-Dt),.58+.246*Dt-.014*Pt,.031+.053*ne+.029*(1-Dt)+.006*fe,.844+.11*fe]},!1),P(6444106,[[-.058,.818,.009,.005],[-.049,.812,.038,.006],[-.036,.804,.057,.006],[-.027,.802,.061,.007],[.016,.799,.061,.007],[.043,.798,.059,.007],[.048,.816,.043,.006]],Q?9:5),!Q)return;for(let Pt=0;Pt<4;Pt++){let Dt=.013*Pt;P(15657696,[[-.111+Dt*.32,.657,.021+Dt,.004],[-.133+Dt*.51,.609,.022+Dt,.026],[-.117+Dt*.68,.579,.031+Dt,.021],[-.084+Dt*.62,.58,.073+Dt,.016],[-.064+Dt*.53,.622,.095+Dt,.002]],7)}let yt=new Ie().makeRotationFromEuler(new vn(.145,.182,-.021,"YXZ"));yt.setPosition(0,.924,.004),mt(yt);for(let Pt of[-1,1]){for(let Dt=0;Dt<5;Dt++){let ne=Dt*.006;P(Dt%2?13289663:12500148,[[0,.062+ne*.34,.035-ne,.006],[Pt*.019,.058+ne*.25,.041-ne,.007],[Pt*.036,.045+ne*.21,.039-ne,.009],[Pt*.047,.029,.03-ne,.009],[Pt*.053,.008,.015-ne,.007],[Pt*.051,-.011,.005-ne,.002]],7)}P(10591892,[[Pt*.006,.009,.053,.0016],[Pt*.015,.011,.052,.0027],[Pt*.026,.009,.047,.0025],[Pt*.037,.005,.034,5e-4]],6),P(13156274,[[Pt*.009,-.011,.05,5e-4],[Pt*.019,-.013,.047,.001],[Pt*.026,-.013,.042,.001],[Pt*.034,-.009,.036,3e-4]],5),P(12695206,[[Pt*.011,-.027,.049,5e-4],[Pt*.017,-.033,.048,.001],[Pt*.022,-.039,.044,4e-4]],5),ht(13289920,Pt*.023,-.055,.037,.016,.018,.009,-Pt*.21,7,4)}mt(null)}let B=l(Yt,-.008,.651,.129);B.rotation.z=.285;for(let[Q,tt,P]of[[-.008,.082,.003],[.008,.066,-.008]])a(B,new Ge(.012,.0046,5,12),R,Q,tt,P).scale.y=1.25,p(B,R,[Q,tt-.017,P],[Q,tt-.137,P],.0049,6),u(B,R,Q+.007,tt-.129,P,.02,.013,.007),u(B,R,Q+.014,tt-.129,P,.004,.018,.007);let Y=l(Yt,.07,.526,.097,-.22);Y.rotation.z=-.21,u(Y,F,0,0,0,.072,.124,.029),u(Y,_,-.003,0,0,.069,.117,.02),u(Y,I,0,-.042,.014,.064,.003,.003),Ti(Math.sin($t)*Mt,Math.cos($t)*Mt,.934,.812,$t);for(let Q of[-.109,.501]){let tt=c(t,Q,16.245);u(tt,y,0,2.559,0,.376,3.311,.382),u(tt,m,0,1.027,0,.388,.254,.402);for(let[P,ht,mt]of[[4.158,.446,.104],[4.247,.546,.074],[4.356,.607,.154]])u(tt,g,0,P,0,ht,mt,ht*.84);_o(Math.sin(Q)*16.245,Math.cos(Q)*16.245,.217)}let E=l(t,.94,5.907,16.42,.413);p(t,R,[.94,5.907,16.06],[.94,5.907,16.47],.044),E.rotation.x=.199;for(let[Q,tt,P,ht,mt]of[[R,.043,.063,.093,.148],[R,.233,.235,.054,.25],[T,.353,.211,.211,.012],[R,.367,.031,.043,.046]])d(E,Q,0,0,tt,ht,mt,P,16).rotation.x=Math.PI/2;let W=o(16777215,null,{side:ke,vertexColors:!0}),G=new Ce;G.setAttribute("position",new ce([0,0,0,-1,.66,.32,0,.81,.32,1,.66,.32,-.55,.752,.75,0,.87,.75,.55,.752,.75,0,.52,1],3)),G.setAttribute("color",new ce([3494956,4351276,8495178,4808491,6258740,9150536,6781225,4546603].flatMap(Q=>new ue(Q).toArray()),3)),G.setIndex([0,1,2,0,2,3,1,4,2,2,4,5,2,5,3,3,5,6,4,7,5,5,7,6]),G.computeVertexNormals();function ot(Q,tt,P,ht,mt=!1,St=1){let Ct=l(Q,tt,P,ht);Ct.scale.setScalar(St);let yt=mt?m:L;d(Ct,yt,0,.157,0,.134,.312,.191,10,!0),d(Ct,yt,0,.277,0,.195,.052,.202,10,!0),a(Ct,new zi(.186,10),F,0,.313,0,!1).rotation.x=-Math.PI/2;let Pt=mt?4:1;for(let Dt=0;Dt<Pt;Dt++){let ne=Dt*2.37+.34,fe=mt?.044+.118*e():0,Se=mt?.631+.621*e():.309,Pe=fe*Math.sin(ne),gn=fe*Math.cos(ne);mt&&p(Ct,F,[Pe*.42,.29,gn*.51],[Pe,Se,gn],.007,4);for(let Ye=0;Ye<(mt?7:10);Ye++){let dn=a(Ct,G,W,Pe,Se,gn,!1);dn.rotation.order="YXZ",dn.rotation.y=Ye*2.4+ne,dn.rotation.x=mt?.19+e()*.69:-e()*.91,dn.scale.set((mt?.017:.044)*(.72+e()*.62),.093+e()*.164,.123+e()*.183)}}}for(let Q of[-.245,-.147,.141,.168,.543]){let tt=c(t,Q,16.551,.9);ot(tt,0,0,0,!0,Q>0?.984:.906),_o(tt.position.x,tt.position.z,.178)}for(let Q of[-.188,.13,.59,1.35]){let tt=c(t,Q,0);for(let[P,ht]of[[16.926,.91],[17.356,.897],[18.746,.183]])d(tt,v,0,ht+.432,P,.022,.878,.022,8),d(tt,v,0,ht+.019,P,.055,.039,.055,8);for(let P of[1.329,1.779])p(tt,v,[0,P,16.926],[0,P,17.356],.024),p(tt,v,[0,P,17.356],[0,P-.731,18.746],.024);Ti(Math.sin(Q)*17.832,Math.cos(Q)*17.832,.071,1.86,Q)}let nt=new hr([[.108,0],[.064,.103],[.096,.167],[.103,.302],[.061,.353],[.051,.468],[.106,.568]].map(([Q,tt])=>new Jt(Q,tt)),6),j=17.323;for(let Q=0;Q<3;Q++){let tt=-.851-.346*Q,P=j,ht=c(t,tt,P*Math.cos(.173),.898),mt=2*P*Math.sin(.173);u(ht,k,0,.056,0,mt+.033,.112,.293),u(ht,k,0,.731,0,mt+.05,.116,.338),Ti(ht.position.x,ht.position.z,mt+.04,.329,tt);for(let St=0;St<16;St++){let Ct=(St-7.5)*mt/16;a(ht,nt,x,Ct,.108,0),d(ht,L,Ct,.41,0,.107,.022,.1,6,!0)}for(let St=0;St<11;St++)ot(ht,(St-5)*mt/11,.788,0,!1,.73+e()*.35)}let it=-2.103,Nt=c(t,it,20.707);_o(Nt.position.x,Nt.position.z,3.136);let Lt=c(t,it,16.91);Ti(Lt.position.x,Lt.position.z,3.186,2.358,it),u(Lt,y,0,2.083,0,3.156,4.16,2.53),u(Lt,L,0,4.215,0,3.45,.129,2.719);for(let Q of[-1,1])u(Lt,M,1.584*Q,2.428,0,.033,1.352,1.383),u(Lt,m,1.609*Q,1.751,0,.126,.074,1.467);let D=(Q,tt,P,ht,mt=P)=>{d(Nt,Q,0,tt,0,P,ht,mt,8).rotation.y=Math.PI/8};D(Bt,.403,3.24,.82),D(y,2.502,3.134,3.408);for(let[Q,tt,P,ht]of[[g,3.781,3.168,.079],[b,3.862,3.194,.088],[g,3.944,3.247,.086],[b,4.047,3.301,.129],[m,4.206,3.41,.142]])D(Q,tt,P,ht);D(C,4.811,3.395,1.083,.552),D(R,5.376,.644,.101),D(C,6.132,.785,.371,.049),D(R,5.956,.781,.068);for(let Q=0;Q<8;Q++){let tt=Q*Math.PI/4,P=c(Nt,tt,2.9),ht=c(Nt,tt+.125*Math.PI,0);if(p(ht,L,[0,4.27,3.39],[0,5.352,.542],.023,4),d(ht,F,0,5.68,.593,.043,.56,.043,5),d(ht,y,0,2.338,3.08,.159,2.996,.159,10,!0),d(ht,g,0,3.776,3.08,.17,.242,.268,10),d(ht,b,0,3.906,3.08,.278,.061,.278,10),u(ht,R,0,3.172,3.246,.061,.198,.118),d(ht,_,0,3.2,3.366,.051,.17,.085,6),d(ht,v,0,3.319,3.366,.114,.08,.017,6),Q!==4)if(Q===1){u(P,m,0,2.323,.009,1.254,2.541,.064),u(P,R,0,2.323,.057,1.15,2.449,.051);for(let St=0;St<13;St++){let Ct=(St-6)*.078;u(P,St%2===0?g:_,Ct,2.354,.096,.081,2.186,.022).rotation.y=(St%2===0?1:-1)*.34,u(P,St%2===0?m:C,Ct,3.34,.127,.081,.317,.022).rotation.y=(St%2===0?1:-1)*.38}for(let St of[-.54,.54])u(P,v,St,2.323,.149,.049,2.417,.071);for(let St of[1.126,2.274,3.519])u(P,v,0,St,.148,1.121,.06,.071);for(let St=0;St<4;St++){let Ct=.802-.191*St,yt=.813+.36*St;u(P,Bt,0,Ct/2,yt/2,2.468,Ct,yt),u(P,k,0,Ct-.022,yt-.18,2.496,.049,.367)}let mt=it+tt;Ti(Nt.position.x+3.944*Math.sin(mt),Nt.position.z+3.944*Math.cos(mt),2.489,1.925,mt)}else{u(P,M,0,2.387,.016,1.304,1.207,.036),u(P,m,0,1.77,.072,1.44,.146,.18),a(P,new zi(.652,16,0,Math.PI),M,0,2.99,.034),a(P,new Ge(.647,.036,4,16,Math.PI),R,0,2.99,.055);for(let mt of[-.643,-.325,0,.325,.643])u(P,R,mt,2.387,.055,.034,1.207,.04);for(let mt of[2.171,2.58,2.99])u(P,R,0,mt,.055,1.307,.035,.04);for(let mt of[-.789,0,.789])p(P,R,[0,2.99,.061],[.649*Math.sin(mt),2.99+.649*Math.cos(mt),.061],.019,4)}}let w=[15191244,14864586,14865613,16370111].map(Q=>o(Q,an("iron"),{roughness:.74,side:ke}));for(let Q of w)Q.bumpMap=an("roof",1.24,1),Q.bumpScale=.024,Q.onBeforeCompile=tt=>{tt.uniforms.patina={value:an("concrete")},tt.fragmentShader=`uniform sampler2D patina;
`+tt.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
    vec3 scuff=texture2D(patina,vMapUv*.68).rgb;
    float sheet=fract(sin(floor(vMapUv.x*4.0)*12.141+floor(vMapUv.y*1.44)*32.1)*2564.);
    float worn=smoothstep(.33,.78,scuff.r+.13*sheet);
    diffuseColor.rgb=mix(diffuseColor.rgb,scuff*vec3(.54,.58,.61),.34*worn);
    diffuseColor.rgb*=.89+.18*sheet;
    vec2 folds=fract(vMapUv*vec2(4.,1.44));diffuseColor.rgb*=1.-.23*(1.-smoothstep(.0,.017,min(folds.x,folds.y)));`)};let $=o(5716532),gt=o(14933968,an("wall")),Tt=20,bt=7.01,Xt=10.54,zt=Q=>Ae(Xt,bt,(Q-3.42)/(17.46-3.42));for(let Q=0;Q<Tt;Q++){let tt=Ve*Q/Tt,P=c(t,tt,0),ht=Math.PI/Tt,mt=[],St=[],Ct=[];for(let Dt=0;Dt<=12;Dt++){let ne=(Dt/6-1)*ht;for(let Se of[3.42,17.46])mt.push(Math.sin(ne)*Se,zt(Se),Math.cos(ne)*Se),St.push(.46+Math.sin(ne)*Se/2.8,Se*.241+Q*.171);let fe=Dt*2;Dt&&Ct.push(fe-2,fe-1,fe,fe,fe-1,fe+1)}let yt=new Ce;yt.setAttribute("position",new ce(mt,3)),yt.setAttribute("uv",new ce(St,2)),yt.setIndex(Ct),yt.computeVertexNormals(),a(P,yt,w[Q%4]);let Pt=c(t,tt+ht,0);u(Pt,gt,0,8.82,10.44,.19,.072,14.51).rotation.x=.246;for(let Dt of[4.2,7.8,11.4,15,17.2])d(Pt,v,0,zt(Dt)+.101,Dt,.039,.027,.031,6)}d(t,$,0,6.914,0,17.455,.216,17.464,200,!0),d(t,F,0,6.8,0,17.44,.036,17.44,200,!0),d(t,F,0,7.186,0,16.39,.037,16.39,128);let Vt=o(3251702,an("wall",7,1)),kt=o(16711158,an("wall",4,1));d(t,Vt,0,11.953,0,3.58,3.035,3.58,96);for(let[Q,tt,P,ht]of[[10.48,3.8,.155,g],[10.67,3.715,.176,m],[11.08,3.618,.103,C],[13.26,3.676,.14,m],[13.405,3.766,.146,b],[13.52,3.76,.084,g]])d(t,ht,0,Q,0,tt,P,tt,96);for(let Q=0;Q<10;Q++){let tt=c(t,Q*Ve/10,3.588,12.116);u(tt,C,0,0,0,1.745,1.584,.132),u(tt,M,0,0,.074,1.574,1.376,.064);for(let P=0;P<=4;P++)u(tt,b,(P-2)*.409,0,.127,P%2===0?.068:.031,1.49,.079);for(let P of[-.712,.287,.712])u(tt,b,0,P,.127,1.726,.067,.08);u(tt,g,0,-.777,.093,1.86,.085,.243),u(tt,m,0,.811,.026,1.86,.109,.261)}let Ut=a(t,new _i(3.631,80,23,0,Ve,0,Math.PI/2),kt,0,13.553,0);Ut.scale.y=.865;for(let Q=0;Q<16;Q++){let tt=c(t,Q*Ve/16,0,13.546),P=a(tt,new Ge(3.64,.022,4,26,Math.PI/2),Q%4===0?g:x);P.rotation.y=-Math.PI/2,P.scale.y=.866}function qt(Q,tt,P,ht){let mt=P*.059;u(Q,ht,0,tt+P*.5,0,mt,P,mt*.85),u(Q,ht,0,tt+P*.69,0,P*.584,mt,mt*.85),d(Q,g,0,tt+.07,0,mt*1.49,.225,mt*.96,10)}qt(t,16.61,3.47,b);let se=c(t,-2.36,0,13.59);for(let Q=0;Q<14;Q++){let tt=Q*.103;p(se,v,[-.227,3.27*Math.sin(tt),3.76*Math.cos(tt)],[.227,3.27*Math.sin(tt),3.76*Math.cos(tt)],.019);for(let P of[-.227,.227])p(se,v,[P,3.27*Math.sin(tt),3.76*Math.cos(tt)],[P,3.27*Math.sin(tt+.103),3.76*Math.cos(tt+.103)],.022)}te();function te(){let tt=c(t,-.59,17.605);Ti(Math.sin(-.59)*17.605,Math.cos(-.59)*17.605,2.94,2.93,-.59),u(tt,m,0,.66,0,2.99,1.32,2.89);for(let P of[-.629,0,.629])ot(tt,P,1.418,1.205,!1,.98);for(let P=0;P<4;P++){let ht=c(tt,P*Math.PI/2,1.237);u(ht,y,1.215,4.21,0,.462,6.02,.455),P===0&&a(ht,new sn(1.92,3.25),dt,0,2.91,.055,!1),u(ht,g,1.015,4.24,.168,.08,5.928,.13),u(ht,y,0,7.121,0,2.51,.75,.389);for(let St of[1.29,4.57]){u(ht,g,0,St,0,2.6,.122,.58),u(ht,x,0,St+.94,.02,2.16,.106,.238);for(let Ct=-3;Ct<=3;Ct++)d(ht,y,Ct*.256,St+.505,0,.052,.862,.053,7,!0),d(ht,y,Ct*.256,St+.467,0,.085,.332,.058,8)}let mt=a(ht,new Ge(.972,.096,6,20,Math.PI),b,0,6.26,.17);mt.scale.y=.618;for(let St of[-.634,.634])u(ht,y,St,6.683,0,.694,.378,.361);u(ht,g,0,7.515,0,3.054,.147,.639)}for(let P of[-.31,.31])p(tt,R,[P,1.35,.9],[P,8.673,-.32],.041);for(let P=0;P<23;P++)p(tt,R,[-.31,1.48+P*.31,.87-P*.052],[.31,1.48+P*.31,.87-P*.052],.029);d(tt,b,0,7.673,0,1.819,.225,1.819,8);for(let P=0;P<8;P++){let ht=c(tt,(P+.5)*Math.PI/4,1.361);for(let[mt,St]of[[9.11,2.81],[11.66,2.19]]){u(ht,y,.555,mt,0,.33,St,.29),u(ht,y,0,mt+St*.5-.2,0,1.202,.41,.267);let Ct=a(ht,new Ge(.419,.065,7,12,Math.PI),x,0,mt+St*.5-.72,.08);u(ht,g,0,mt-St/2+.578,0,.968,.073,.193);for(let yt of[-.216,0,.216])d(ht,b,yt,mt-St/2+.285,0,.046,.564,.058,7,!0)}}for(let[P,ht,mt,St]of[[10.436,1.598,.22,g],[10.59,1.657,.147,b],[12.732,1.658,.162,x],[12.878,1.748,.135,m],[12.966,1.82,.104,b]])d(tt,St,0,P,0,ht,mt,ht,8);d(tt,I,0,11.661,0,.451,.57,.264,24),d(tt,I,0,11.328,0,.519,.116,.457,24),d(tt,R,0,12.146,0,.054,.555),d(tt,g,0,13.59,0,1.861,1.16,.137,8),qt(tt,14.1,1.453,x)}sh(t)}function Ug(i){let{scene:t,ground:e,groundRaw:n,blockBox:s,blockCircle:r,texture:o,batch:a}=i,l=new en,c=i.random(87304),h=(ut,B,Y)=>new rt(ut,B,Y),f=Math.PI*2,u=h(0,1,0);l.name="Crossing and devotional terrace",t.add(l),i.outskirts=l;let d=(ut,B,Y=.88,E=0)=>new Pn({color:ut,map:B?o(B):null,roughness:Y,metalness:E,side:ke}),p=d(13092028,"concrete"),y=d(15065303,"concrete"),g=d(16579568,"wall"),m=d(14605007,"wall"),C=d(8421228,"concrete"),x=d(13287594,"stone"),b=d(7828069,"stone"),R=d(16379870,"road"),_=d(7630178),v=d(4407100,null,.72,.3),I=d(2237218),T=d(9671052,null,.58,.25),M=d(6648946,null,.28,.16),L=d(16495654),F=d(2828580);function k(ut,B,Y,E=l,W=!0){let G=new Ne(ut,B);return G.position.copy(Y),G.castShadow=W,G.receiveShadow=!0,E.add(G),G}function X(ut,B,Y,E,W,G,ot,nt=l,j=2.7){let it=new Kn(W,G,ot);if(ut.map){let ft=it.attributes.uv;for(let Nt=0;Nt<24;Nt++){let Lt=Nt>>3;ft.setXY(Nt,ft.getX(Nt)*(Lt===0?ot:W)/j,ft.getY(Nt)*(Lt===1?ot:G)/j)}}return k(it,ut,h(B,Y,E),nt)}function H(ut,B,Y,E,W=E,G=l,ot=8,nt=!0){Ee&&(ot=E<.02?3:Math.max(6,Math.round(ot*.75)));let j=Y.clone().sub(B),it=k(new Vn(W,E,j.length(),ot,1,!nt),ut,B.clone().lerp(Y,.5),G,nt);return it.quaternion.setFromUnitVectors(u,j.normalize()),it}function K(ut,B,Y){let E=new Ce;return E.setAttribute("position",new ce(ut,3)),E.setAttribute("uv",new ce(B,2)),E.setIndex(Y),E.computeVertexNormals(),E}function Z(ut,B,Y,E,W,G,ot,nt,j=3,it=0){let ft=[],Nt=[],Lt=[];for(let D=0;D<=ot;D++)for(let w=0;w<=G;w++){let $=B+(Y-B)*w/G,gt=E+(W-E)*D/ot,Tt=D*(G+1)+w;ft.push($,nt($,gt)+it,gt),Nt.push($/j,-gt/j),w<G&&D<ot&&Lt.push(Tt,Tt+G+1,Tt+1,Tt+1,Tt+G+1,Tt+G+2)}return k(K(ft,Nt,Lt),ut,h(0,0,0),l,!1)}let q=(ut,B)=>e(0,B);R.bumpMap=o("concrete"),R.bumpScale=.025;let at=Z(R,-3,3,56,167,18,111,q,4.6,.035),_t=[];for(let ut=0;ut<=111;ut++)for(let B=0;B<=18;B++){let Y=Math.abs(B/3-3),E=ut+56,W=Math.exp(-(((Y-1.02+.08*Math.cos(E*.34))/.29)**2)),G=Math.min(1,Math.max(0,(Y-2.28)*1.52)),ot=1-.073*W-.27*G+.04*Math.cos(.53*E+B*.25)+.047*Math.sin(.21*E-B*.62);_t.push(ot,ot,ot-.057*G)}at.geometry.setAttribute("color",new ce(_t,3)),R.vertexColors=!0,Z(_,-.009,.009,56,167,1,222,q,1,.041);for(let ut=0;ut<25;ut++){let B=56+ut*4.4;if(Z(_,-3,3,B-.011,B+.011,2,1,q,1,.042),ut%3!==1)continue;let Y=(c()>.5?1:-1)*2.985,E=B+.35+c()*3,W=-Math.sign(Y);for(let G=0;G<7;G++){let ot=Y+W*(.035+.28*c()),nt=E+(c()-.46)*.38;H(_,h(Y,q(Y,E)+.036,E),h(ot,q(ot,nt)+.036,nt),.009,.007,l,4,!1),Y=ot,E=nt}}for(let ut of[-1,1])for(let[B,Y]of[[56,100],[124,167]]){let E=ut===-1?-3.22:2.965;Z(p,E,E+.255,B,Y,1,2*(Y-B),q,2.8,.045),Z(p,ut===-1?-3.26:3.22,ut===-1?-3.22:3.26,B,Y,1,2*(Y-B),(W,G)=>q(W,G)+.045-4.3*(Math.abs(W)-3.22))}let dt=q(0,112);X(p,0,dt-.175,112,6.55,.39,24.5);for(let ut of[-1,1]){X(C,ut*2.48,dt-.61,112,.55,.55,24.45),X(m,ut*3.06,dt+.145,112,.4,.245,24.3),X(g,ut*3.06,dt+.827,112,.21,.205,24.35),X(y,ut*3.06,dt+.93,112,.245,.04,24.38),s(ut*3.04,112,.45,24.9);for(let B=0;B<=12;B++){let Y=100+B*2;X(m,ut*3.06,dt+.47,Y,.275,.75,.32),X(p,ut*3.06,dt+.29,Y,.3,.12,.39),B%3===0&&X(L,ut*2.913,dt+.66,Y,.014,.083,.1)}for(let B of[-1,1]){let Y=112+12*B;X(F,ut*3.05,dt+.536,Y+B*.093,.5,1.025,.61);for(let E=0;E<3;E++){let W=X(L,ut*3.05,dt+.207+E*.313,Y+B*.406,.538,.132,.015);W.rotation.z=ut*.455,X(L,ut*3.05-ut*.254,dt+.092+E*.313,Y+B*.093,.014,.126,.6)}X(y,ut*3.05,dt+1.065,Y+B*.095,.547,.073,.644),X(p,ut*4.05,dt-1.63,Y+B*.55,.43,3.27,2.95).rotation.y=ut*B*.82,X(C,ut*4.05,-5.58,Y+B*.55,.455,.48,2.95).rotation.y=ut*B*.82,ut===1&&X(p,0,dt-1.81,Y+B*1.76,6.42,3.65,3.53)}}for(let ut of[100,108,116,124])if(X(p,0,dt-.91,ut,6.17,.41,.82),ut===100||ut===124)X(p,0,dt-2.03,ut,6.55,3.03,.76),X(C,0,-5.56,ut,6.57,.62,.8);else for(let B of[-1,1])H(p,h(B*2.05,-6.75,ut),h(B*2.05,dt-1.08,ut),.47,.37,l,16),H(C,h(B*2.05,-6.03,ut),h(B*2.05,-5.39,ut),.5,.45,l,16);for(let ut of[100,124])X(v,0,dt+.038,ut,5.61,.008,.065);for(let ut=0;ut<7;ut++){let B=-17+ut*1.67;Z(ut%4===2?p:y,B,B+1.655,97.6,102,3,16,n,2.7,.072)}let Ht=[[-7.2,57.5],[-3.54,71],[-3.54,97.6],[-3.54,126.4],[-3.54,147],[-3.54,165]],Zt=null;for(let[ut,[B,Y]]of Ht.entries()){let E=e(B,Y),W=h(B,E+8.55,Y);if(ut){H(p,h(B,E-.35,Y),h(B,E+8.64,Y),.16,.084,l,11),r(B,Y,.165),X(v,B,E+8.35,Y,2.02,.083,.11);for(let G of[-1,1])H(v,h(B,E+7.69,Y),h(B+G*.77,E+8.346,Y),.025);for(let G of[2.7,6.9,7.66,8.25])H(T,h(B,E+G,Y),h(B,E+G+.055,Y),.164-G*.008);for(let G of[-.85,0,.85]){H(M,h(B+G,E+8.36,Y),h(B+G,E+8.56,Y),.04);for(let j=0;j<3;j++)H(M,h(B+G,E+8.41+j*.047,Y),h(B+G,E+8.44+j*.047,Y),.061);let ot=Zt.clone();ot.x+=G;let nt=Ee?7:12;for(let j=1;j<=nt;j++){let it=j/nt,ft=Zt.clone().lerp(W,it);ft.x+=G,ft.y-=.082*(W.z-Zt.z)*it*(1-it),H(I,ot,ft,.013,.013,l,5,!1),ot=ft}}(ut===2||ut===3)&&(H(T,h(B,E+6.89,Y),h(B+1.05,E+7.44,Y),.037),H(T,h(B+1.05,E+7.44,Y),h(B+1.62,E+7.44,Y),.036),X(T,B+1.72,E+7.43,Y,.62,.105,.237),X(g,B+1.74,E+7.371,Y,.53,.033,.185))}Zt=W}Z(y,2.98,11.82,81.77,84.24,18,8,e,2.7,.054),Z(p,7.6,12.28,80.85,85.18,10,10,e,2.65,.059);for(let ut of[4.25,5.52,6.79])Z(_,ut,ut+.015,81.77,84.24,1,5,e,1,.059);for(let[ut,B]of[14.5,18.7,22.55].entries())for(let E=0;E<15;E++){let W=71.9+(E+.5)*1.43,G=e(B,W)+.92;E===0||E===14||ut===2&&(E===1||E>11)||(X(x,B,G-1.06,W,.49,2.12,1.43+.003,l,1.96),X(b,B,G+.008,W,.555,.096,1.43+.003,l,2.04),s(B,W,.5,1.43+.001),E%4===0&&X(x,B-.055,G-.51,W,.535,1.25,.39,l,1.96))}let Kt=new en;Kt.name="Wayside cross",Kt.position.set(10,e(10,83),83),Kt.rotation.y=-1.03,l.add(Kt);function $t(ut,B,Y,E,W,G,ot){return X(ut,B,Y,E,W,G,ot,Kt,2.36)}let Mt=Kt.localToWorld(h(0,0,.415));s(Mt.x,Mt.z,2.65,2.19,Kt.rotation.y),$t(x,0,.012,.415,2.64,.4,2.18),$t(y,0,.233,.415,2.69,.105,2.24),$t(m,0,.349,.426,2.49,.155,2.042),$t(g,0,3.43,0,.487,6.34,.374),$t(g,0,4.766,0,3.882,.49,.369),$t(y,0,6.608,0,.496,.027,.39),$t(y,0,5.016,0,3.904,.022,.386),Bt(),Yt(),pt(),a(l);function pt(){let ut=[],B=[],Y=[],E=[],W=[8427334,6384934,3429663,8557369,8298307,9477443,11837522,12033133,8478773].map(it=>new ue(it)),G=(it,ft)=>W[it+Math.floor(c()*(ft-it))];function ot(it,ft,Nt,Lt,D,w,$,gt){let Tt=ut.length/3,bt=Math.sin(Lt),Xt=Math.cos(Lt),zt=.09*D,Vt=w*(.44+c()*.56);ut.push(it,ft,Nt,it+bt*D*.54+Xt*$,ft+Vt*.84+zt,Nt+Xt*D*.54-bt*$,it+bt*D,ft+Vt*.62+w*.14,Nt+Xt*D,it+bt*D*.54-Xt*$,ft+Vt+zt,Nt+Xt*D*.54+bt*$);for(let kt of[.33,.78,1,.94])E.push(gt.r*kt,gt.g*kt,gt.b*kt);B.push(.5,0,1,.5,.5,1,0,.5),Y.push(Tt,Tt+2,Tt+1,Tt,Tt+3,Tt+2)}for(let it of[13.91,18.06,21.92])for(let ft=0;ft<48;ft++){let Nt=74.5+c()*16.25,Lt=it+(c()-.5)*.45,D=e(Lt,Nt)-.061,w=.48+c();for(let $=0;$<11;$++)ot(Lt,D,Nt,$*2.4+ft,.27*w*c()+.1,(.12+c()*.39)*w,.023*w+.027*c(),G(0,6))}for(let it=0;it<287;it++){let ft=56.5+c()*109.4,Nt=(c()>.5?1:-1)*(3.34+c()**2*1.31);if(!(ft>96&&ft<128||Nt>0&&ft>81.43&&ft<84.53))for(let Lt=0;Lt<7;Lt++){let D=Nt+c()*.14-.07,w=ft+c()*.22-.11;ot(D,e(D,w)-.053,w,Lt*2.4+it,.074+c()*.188,.081+c()*.31,.011+c()*.018,G(0,7))}}for(let it=0;it<251;it++){let ft=57.5+c()*106,Nt=(c()>.5?1:-1)*(2.93-c()**3*1.13);ft>99&&ft<125||ot(Nt,q(Nt,ft)+.043,ft,f*c(),.07+c()*.186,.004,.013+c()*.031,G(6,9))}let nt=K(ut,B,Y);nt.setAttribute("color",new ce(E,3));let j=d(16777215);j.vertexColors=!0,k(nt,j,h(0,0,0),l,!1)}function Bt(){let ut=d(16231993,null,.39,.26),B=d(14190628,null,.46,.27),Y=d(10901526,null,.46,.22),E=d(16764007,null,.37,.26),W=(j,it,ft,Nt,Lt,D,w,$=Kt)=>{let gt=k(new _i(1,Lt<.06?7:13,Lt<.06?5:9),j,h(it,ft,Nt),$);return gt.scale.set(Lt,D,w),gt};function G(j,it,ft=0,Nt=0,Lt=12,D=Kt,w=3){let $=new ns(it.map(([Vt,kt,Ut])=>h(Vt,kt,Ut))),gt=(it.length-1)*w,Tt=[],bt=[],Xt=[],zt=h(0,0,1);for(let Vt=0;Vt<=gt;Vt++){let kt=Vt/gt,Ut=Math.min(it.length-2,Math.floor(Vt/w)),qt=it[Ut],se=it[Ut+1],te=Vt/w-Ut,Q=$.getPoint(kt),tt=$.getTangent(kt);zt.addScaledVector(tt,-zt.dot(tt)),zt.lengthSq()<1e-7&&(zt=h(0,1,0).cross(tt)),zt.normalize();let P=h(0,0,0).crossVectors(tt,zt).normalize(),ht=dc.lerp(qt[3],se[3],te),mt=dc.lerp(qt[4]??qt[3],se[4]??se[3],te);for(let St=0;St<Lt;St++){let Ct=f*St/Lt,yt=Ct*ft+kt*1.34,Pt=1+Nt*(Math.sin(yt)+.35*Math.cos(2*yt+kt*3.1)),Dt=Q.clone().addScaledVector(P,Math.cos(Ct)*ht*Pt).addScaledVector(zt,Math.sin(Ct)*mt*Pt);Tt.push(...Dt.toArray()),bt.push(St/Lt,kt);let ne=Vt*Lt+St,fe=Vt*Lt+(St+1)%Lt;Vt<gt&&Xt.push(ne,ne+Lt,fe,fe,ne+Lt,fe+Lt)}}for(let Vt=1;Vt<Lt-1;Vt++){let kt=Lt*gt;Xt.push(0,Vt,Vt+1,kt,kt+Vt+1,kt+Vt)}k(K(Tt,bt,Xt),j,h(0,0,0),D)}function ot(j,it,ft,Nt,Lt,D,w){let $=new en;Kt.add($),$.position.set(j,it,ft),$.rotation.set(Nt,Lt,D,"ZYX");let gt=48,Tt=32,bt=[],Xt=[],zt=[];function Vt(kt,Ut,qt,se){return Math.exp(-kt*kt/(qt*qt)-Ut*Ut/(se*se))}for(let kt=0;kt<=Tt;kt++)for(let Ut=0;Ut<gt;Ut++){let qt=Ut*f/gt,se=Math.PI*(kt/Tt-.5),te=Math.sin(se),Q=Math.sin(qt)*Math.cos(se),tt=Math.abs(Q),P=Math.cos(qt)*Math.cos(se);P>0&&(P+=.2*Vt(Q,te+.11,.122,.32)+.148*Vt(Q,te+.202,.16,.087)+.078*Vt(tt-.407,te+.203,.213,.166)-.117*Vt(tt-.385,te-.025,.205,.131)+.096*Vt(tt-.343,te-.149,.26,.081)+.069*Vt(Q,te+.394,.312,.084)+.078*Vt(Q,te+.728,.31,.206)),bt.push(.143*Q*(1+Math.min(te,0)*.257),.197*te,.154*P),Xt.push(Ut/gt,kt/Tt);let ht=kt*gt+Ut,mt=kt*gt+(Ut+1)%gt;kt<Tt&&zt.push(ht,mt,ht+gt,mt,mt+gt,ht+gt)}k(K(bt,Xt,zt),ut,h(0,0,0),$);for(let kt of[-1,1])G(Y,[[kt*.023,.004,.15,.001],[kt*.057,-.004,.132,.004],[kt*.086,.013,.118,.001]],0,0,6,$),G(B,[[kt*.016,.036,.156,.002],[kt*.056,.042,.152,.009],[kt*.095,.024,.115,.001]],0,0,6,$),W(ut,kt*.126,-.018,-.016,.027,.043,.029,$);if(G(Y,[[-.036,-.084,.141,.001],[0,-.082,.156,.0035],[.036,-.084,.141,.001]],0,0,6,$),W(w?Y:B,0,.037,-.041,.166,.186,.166,$),w){G(B,[[0,-.102,.072,.105,.051],[0,-.146,.082,.092,.076],[.013,-.218,.076,.031,.043]],7,.067,29,$);for(let kt of[-1,1]){G(B,[[0,-.065,.163,.009],[kt*.054,-.077,.143,.019],[kt*.083,-.142,.111,.019]],0,0,8,$);for(let Ut=0;Ut<4;Ut++)G(Ut===1?Y:B,[[0,.17,.017+.026*Ut,.03],[kt*.13,.107,-.035+.036*Ut,.043],[kt*.155,-.013,-.073+.033*Ut,.037],[kt*.142,-.131,-.102+.035*Ut,.044],[kt*.174,-.217,-.147+.035*Ut,.008]],0,0,7,$,2)}}else{W(B,0,.027,-.069,.203,.219,.195,$);let kt=[[-.2,-.228,.072,.057],[-.173,.002,.083,.043],[-.134,.143,.103,.054],[0,.192,.117,.052],[.134,.143,.103,.054],[.173,.002,.083,.043],[.2,-.228,.072,.057]];G(ut,kt,0,0,12,$),G(E,kt.map(([Ut,qt,se])=>[Ut,qt,se+.047,.009]),0,0,7,$)}}function nt(j,it,ft,Nt,Lt){W(ut,j,it,ft,.067,.074,.038).rotation.z=Nt;for(let D=0;D<4;D++){let w=(D-1.5)*.028,$=.118+(D===0?-.025:D===2?.013:0),gt=(Tt,bt,Xt,zt)=>[j+Math.cos(Nt)*Tt+Math.sin(Nt)*bt,it+Math.sin(Nt)*Tt-Math.cos(Nt)*bt,ft+Xt,zt];G(ut,[gt(w,.032,0,.019),gt(w,.094,.015,.016),gt(w*.87,$+.031,.037,.008)],0,0,6,Kt,2)}G(ut,[[j,it,ft,.03],[j+.055*Lt,it-.019,ft+.034,.023],[j+.072*Lt,it-.048,ft+.045,.011]],0,0,7)}G(B,[[0,.412,.654,.82,.62],[.01,.51,.68,.778,.567],[0,.836,.654,.645,.472],[-.03,1.19,.672,.603,.457],[-.021,1.432,.59,.484,.364],[-.051,1.69,.54,.32,.238],[-.025,1.968,.546,.365,.227],[-.06,2.094,.525,.304,.19],[-.064,2.229,.509,.161,.142]],14,.067,60);for(let j of[-1,1])G(ut,[[.46*j,.42,1.052,.249,.125],[.374*j,.641,1.014,.177,.139],[.322*j,1.063,.967,.203,.183],[.26*j,1.255,.907,.184,.17]],6,.078,24),G(B,[[-.085+.138*j,2.444,.606,.081,.105],[-.065+.245*j,2.177,.526,.111,.186],[-.058+.312*j,2.041,.483,.167,.234],[.412*j,1.823,.417,.167,.224],[.579*j,1.195,.443,.162,.226],[.724*j,.413,.49,.181,.329]],5,.094,22),G(ut,[[-.082+j*.171,2.264,.703,.033],[-.065+j*.248,2.042,.727,.062],[-.02+j*.188,1.87,.758,.057],[j*.068,1.767,.797,.039],[.018*j,1.687,.786,.028]],3,.09,14),G(E,[[-.082+j*.166,2.237,.739,.009],[-.065+j*.216,2.042,.765,.008],[-.02+j*.146,1.87,.786,.008],[j*.056,1.767,.823,.008],[.015*j,1.687,.808,.007]],0,0,6),G(ut,[[j*.693,.418,.959,.053],[j*.607,.707,.843,.049],[j*.561,1.134,.817,.068],[j*.455,1.412,.721,.037],[j*.433,1.65,.549,.008]],0,0,8);G(ut,[[-.052,2.038,.585,.134],[-.065,2.241,.635,.108],[-.089,2.333,.686,.112]]),ot(-.091,2.372,.684,.308,-.341,.157,!1),G(ut,[[-.006,1.812,.782,.017],[.094,1.848,.786,.021],[.192,1.928,.754,.019],[.263,2.046,.693,.009]]),G(ut,[[-.022,1.722,.784,.013],[-.192,1.697,.752,.045],[-.316,1.72,.696,.03],[-.457,1.848,.662,.009]]),G(B,[[-.319,2.063,.506,.124],[-.474,1.924,.629,.152],[-.571,1.659,.71,.174],[-.687,1.513,.857,.129]],6,.08,25),G(ut,[[-.636,1.54,.855,.091],[-.748,1.486,.918,.071],[-.809,1.469,.975,.065]]),nt(-.829,1.475,1.018,-1.775,-1),G(B,[[.21,2.069,.528,.133],[.389,1.974,.572,.158],[.548,1.732,.68,.166],[.604,1.538,.837,.17],[.535,1.512,1.006,.133]],5,.081,23),G(ut,[[.537,1.51,.988,.077],[.472,1.474,1.11,.068],[.408,1.491,1.224,.046]]),nt(.381,1.443,1.235,-.724,1),G(ut,[[-.745,1.54,.98,.102,.135],[-.601,1.513,.977,.143,.213],[-.421,1.467,.984,.169,.206],[-.169,1.353,.965,.13,.165],[.049,1.287,.987,.144,.203],[.175,1.257,.99,.141,.204]],4,.025,21),G(E,[[-.62,1.434,.957,.085,.216],[-.37,1.388,.989,.133,.235],[-.166,1.348,.992,.134,.209],[.037,1.273,1.005,.18,.244],[.318,1.296,.99,.164,.213],[.48,1.285,.98,.136,.196]],6,.066,26),G(E,[[-.16,1.381,1.168,.066,.066],[-.062,1.25,1.2,.143,.077],[.013,.99,1.188,.109,.086],[.119,.83,1.202,.132,.064],[.132,.749,1.224,.055,.043]],5,.161,24),G(E,[[-.436,1.44,1.154,.009],[-.224,1.431,1.178,.024],[.015,1.335,1.239,.031],[.127,1.151,1.215,.023],[.136,.975,1.227,.006]],0,0,9),G(ut,[[-.141,1.369,1.187,.012],[-.029,1.203,1.274,.016],[.018,1.02,1.277,.014],[.127,.867,1.267,.011],[.132,.766,1.261,.006]],0,0,7),ot(-.807,1.624,1.017,-.497,-.215,1.196,!0),G(ut,[[-.552,1.519,1.103,.087],[-.527,1.44,1.203,.089],[-.52,1.157,1.283,.061],[-.596,1.007,1.299,.062],[-.702,.838,1.31,.039]]),nt(-.725,.797,1.306,-.225,1);for(let j of[-1,1]){let it=j*.05,ft=.978+j*.116;G(ut,[[.263,1.273,ft,.109],[.529+it,1.306,ft,.104],[.619+it,1.251,ft,.081],[.715+it,1.103,ft,.084],[.879+it,.816,ft,.052],[.916+it,.76,ft,.05]]),W(ut,.978+it,.714,ft+.017,.125,.053,.06).rotation.z=-.487;for(let Nt=0;Nt<5;Nt++){let Lt=(Nt-2)*.021;W(ut,1.077+it-Nt*.005,.665+Nt*.001,ft+.014+Lt,.031-Nt*.0018,.019-Nt*.0012,.013).rotation.z=-.305}}}function Yt(){let B=new Float32Array(32768),Y=new Uint8Array(16384*4);for(let D=0;D<17;D++){let w=Math.floor(c()*14)-7,$=2+Math.floor(c()*16),gt=f*c(),Tt=1/(w*w+$*$)**.5;for(let bt=0;bt<128;bt++)for(let Xt=0;Xt<128;Xt++){let zt=(bt*128+Xt)*2,Vt=Math.cos(f*(w*Xt+$*bt)/128+gt)*Tt;B[zt]+=Vt*w,B[zt+1]+=Vt*$}}for(let D=0;D<16384;D++)Y[D*4]=Math.max(0,Math.min(255,128+B[D*2]*26)),Y[D*4+1]=Math.max(0,Math.min(255,128+B[D*2+1]*19)),Y[D*4+3]=255;let E=new qr(Y,128,128);E.wrapS=E.wrapT=zn,E.magFilter=kn,E.minFilter=vi,E.generateMipmaps=!0,E.needsUpdate=!0;let W=t.children.find(D=>D.isDirectionalLight),G=W?W.position.clone().sub(W.target.position).normalize():h(.44,.86,.26).normalize(),ot={waveMap:{value:E},time:{value:0},sunDir:{value:G},haze:{value:t.fog?.color||new ue(13293275)}},nt=new In({uniforms:ot,vertexShader:`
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
        }`}),j=new Ne(new sn(1e3,32),nt);j.name="Channel water",j.rotation.x=-Math.PI/2,j.position.set(0,-5.6,112),t.add(j),i.animate(D=>{ot.time.value=D});let it=[6322219,4677409,3426841].map(D=>d(D)),ft=[],Nt=[],Lt=[];for(let D=0;D<47;D++){let $=(c()>.5?1:-1)*(4.9+c()**1.55*38),gt=112+(c()>.5?1:-1)*(6+c()*4.5);for(let Tt=0;Tt<32;Tt++){let bt=c()*f,Xt=c()**.64,zt=$+Math.sin(bt)*Xt*2.15,Vt=gt+Math.cos(bt)*Xt*1.23;if(n(zt,Vt)>-5.53)continue;let kt=.064+c()*.139,Ut=-5.595+c()*.027,qt=f*c(),se=ft.length/3;ft.push(zt,Ut,Vt),Nt.push(.5,.5);let te=Ee?4:6;for(let Q=0;Q<te;Q++){let tt=Q*f/te+qt,P=Math.cos(tt),ht=Math.sin(tt);ft.push(zt+kt*P,Ut+kt*(.24+ht*.21),Vt+kt*ht*.85),Nt.push(.5+.5*P,.5+.5*ht),Lt.push(se,se+1+(Q+1)%te,se+1+Q)}}(D%16===15||D===46)&&(ft.length&&k(K(ft,Nt,Lt),it[Math.floor(D/16)],h(0,0,0),l,!1),ft.length=Nt.length=Lt.length=0)}}}function Ng(i){let{scene:t,ground:e,blockBox:n,blockCircle:s,texture:r,batch:o}=i,a=i.random(799116),l=Rt=>Rt[Math.floor(a()*Rt.length)],c=new en,h=Math.PI,f=h/2;c.name="Church compound and hillside neighborhood",t.add(c),i.village=c;let u=(Rt,Ft,ct,S,U=0)=>{let N=new en;return N.position.set(Ft,ct,S),N.rotation.y=U,Rt.add(N),N},d=(Rt,Ft,ct)=>new rt(Rt,Ft,ct);function p(Rt,Ft,ct,S,U,N){let z=new Ne(Ft,ct);return z.position.set(S,U,N),z.castShadow=z.receiveShadow=!0,Rt.add(z),z}let y=new Kn,g=new Map,m=new sn;function C(Rt,Ft,ct,S,U,N,z){let O=p(Rt,m,Ft,ct,S,U);return O.scale.set(N,z,1),O}function x(Rt,Ft,ct,S,U,N,z,O){let lt=y;if(Ft.map&&Math.max(N,z,O)>2.5){let It=Ft.map===T?5:3.7,wt=[It,N,z,O].join("/");if(!g.has(wt)){let At=y.clone(),Ot=At.attributes.uv;for(let Gt=0;Gt<24;Gt++){let Qt=Gt>>3;Ot.setXY(Gt,Ot.getX(Gt)*(Qt===0?O:N)/(2*It),Ot.getY(Gt)*(Qt===1?O:z)/It)}g.set(wt,At)}lt=g.get(wt)}let vt=p(Rt,lt,Ft,ct,S,U);return vt.scale.set(N,z,O),vt}let b=new Map;function R(Rt,Ft,ct,S,U,N,z,O=8,lt=1){Ee&&O>10&&(O=Math.max(9,Math.round(O*.7)));let vt=O+":"+lt;b.has(vt)||b.set(vt,new Vn(lt,1,1,O));let It=p(Rt,b.get(vt),Ft,ct,S,U);return It.scale.set(N,z,N),It}function _(Rt,Ft,ct,S,U,N=6){let z=S.clone().sub(ct),O="open:"+N;b.has(O)||b.set(O,new Vn(1,1,1,N,1,!0));let lt=p(Rt,b.get(O),Ft,(ct.x+S.x)/2,(ct.y+S.y)/2,(ct.z+S.z)/2);return lt.scale.set(U,z.length(),U),lt.quaternion.setFromUnitVectors(d(0,1,0),z.normalize()),lt}function v(Rt,Ft=null,ct=.87,S=0){return new Pn({color:Rt,roughness:ct,metalness:S,map:Ft})}let I=r("wall",2,1),T=r("roof",2,1),M=r("concrete",2,1),L=v(16052703,I),F=v(3573949,I),k=v(1529981),X=v(15329240),H=v(11841958,M),K=v(9276031,M),Z=v(7510444,M),q=v(3424325,null,.64,.2),at=v(10267566,null,.42,.38),_t=v(2368293),dt=v(1646366),Ht=v(3426380,null,.26,.14),Zt=v(7496018),Kt=v(11905179,T),$t=[L,H,v(10730433,I),v(12901060,I),v(15058323,I),v(15588818,I),v(13163746,I),v(11184530,I)],Mt=[10114625,9193017,11435109,4422022,4682134,9671817,4486498,12105908].map(Rt=>v(Rt,T)),pt=[k,Zt,Z,q,X],Bt=v(7567218,M,.48);function Yt(Rt,Ft,ct,S,U,N,z,O=0){let lt=Math.atan2(U,ct/2),vt=Math.hypot(U,ct/2),It=O?.56:.36;for(let At of[-1,1]){let Ot=u(Rt,0,S+U,0);if(Ot.rotation.x=At*lt,x(Ot,N,0,0,At*(vt+It)/2,Ft+It*1.8,.104,vt+It),O){x(Ot,Zt,0,-.084,At*(vt+It-.06),Ft+It*1.81,.19,.11),x(Ot,at,0,-.057,At*(vt+It+.024),Ft+It*1.82,.09,.068);for(let Gt of[-1,1])x(Ot,N,Gt*(Ft/2+.87*It),-.048,At*(vt+It)/2,.069,.163,vt+It+.05);if(O>1){for(let Gt=-Ft/2-.32;Gt<Ft/2+.45;Gt+=.77)x(Ot,N,Gt,.055,At*(vt+It)/2,.037,.034,vt+It);for(let Gt=0;Gt<Ft/2;Gt++){let Qt=a()*(Ft-.8)-Ft/2,re=a()*(vt+It-.7)+.33;x(Ot,K,Qt,.056,re*At,.43,.007,.44+a()*.4)}}}}O&&(R(Rt,N,0,S+U+.053,0,.113,Ft+It*1.83,8).rotation.z=f);let wt=new Ce;if(wt.setAttribute("position",new ce([0,0,-ct/2,0,U,0,0,0,ct/2],3)),wt.setAttribute("uv",new ce([0,0,.5,.55,1,0],2)),wt.computeVertexNormals(),p(Rt,wt,z,Ft/2,S,0),p(Rt,wt,z,-Ft/2,S,0).rotation.y=h,O)for(let At of[-1,1]){x(Rt,dt,At*(Ft/2+.012),S+U*.355,0,.04,U*.44,ct*.28);for(let Ot=0;Ot<4;Ot++)x(Rt,Zt,At*(Ft/2+.045),S+U*(.187+.11*Ot),0,.055,.052,ct*.297)}}function ut(Rt,Ft,ct,S,U,N,z,O=!0){let lt=Ee?(vt,It,wt,At,Ot,Gt,Qt,re)=>C(vt,It,wt,At,Ot+re*.5,Gt,Qt):x;if(x(Rt,z,Ft,ct,S,U+.19,N+.19,.084),lt(Rt,Ht,Ft,ct,S+.047,U,N,.038),x(Rt,H,Ft,ct-N/2-.092,S+.038,U+.29,.088,.24),lt(Rt,z,Ft,ct,S+.081,.047,N,.031),lt(Rt,z,Ft,ct+N*.29,S+.081,U,.048,.031),O){for(let vt=1;vt<7;vt++)lt(Rt,q,Ft+U*(vt/7-.5),ct,S+.108,.019,N,.024);lt(Rt,q,Ft,ct-.075,S+.108,U,.028,.022)}}function B(){let ct=u(c,-24.58,0,18.7,f);function S(z,O,lt,vt,It,wt,At,Ot){let Gt=new Qn,Qt=wt/2,re=At/2;Gt.moveTo(-Qt,re),Gt.lineTo(Qt,re),Gt.lineTo(Qt,-re+Ot),Gt.quadraticCurveTo(Qt,-re,Qt-Ot,-re),Gt.lineTo(-Qt+Ot,-re),Gt.quadraticCurveTo(-Qt,-re,-Qt,-re+Ot),Gt.lineTo(-Qt,re);let de=new fi(Gt,{depth:It,bevelEnabled:!1,curveSegments:7}),me=de.attributes.uv;for(let pe=0;pe<me.count;pe++)me.setXY(pe,me.getX(pe)/7,me.getY(pe)/3.5);p(ct,de,z,O,vt,lt).rotation.x=-f}S(k,0,.32,-.13,.297,12.64,11.78,1.19),S(L,0,.32,.167,.486,12.64,11.78,1.19),S(L,0,.32,.653,.091,12.76,11.89,1.18),S(F,0,.32,.744,.155,12.78,11.93,1.18),S(H,0,.32,.899,.011,12.59,11.77,1.13),x(ct,L,0,2.797,-3.883,12.41,3.833,3.41),x(ct,F,0,1.04,-3.874,12.454,.298,3.464),x(ct,Zt,-4.58,2.088,-2.145,1.149,2.388,.044),x(ct,Z,-4.58,2.04,-2.106,1.021,2.297,.048),R(ct,at,-4.204,1.877,-2.059,.057,.09,10).rotation.x=f,n(-24.58-3.883,18.7,3.45,12.43),x(ct,Zt,0,4.765,-1.319,12.21,.125,9.89).rotation.x=-.095,x(ct,Mt[0],0,4.893,-1.319,12.27,.151,9.92).rotation.x=-.095;let U=u(ct,0,4.893,-1.319);U.rotation.x=-.095;for(let[z,O,lt,vt]of[[3.4,-2.4,1.44,1.21],[2.55,-.15,1.4,1.9],[-.417,-2.52,1.52,.93],[-4.3,1.17,.75,1.25]])x(U,Kt,z,.083,O,lt,.017,vt);for(let z=-7;z<=7;z++)x(ct,Mt[2],z*.85,4.97,-1.319,.067,.028,9.91).rotation.x=-.095;for(let z=0;z<3;z++)x(ct,L,0,4.433,-1.433+z*2.43,12.606,.233,.227);for(let z=0;z<4;z++)x(ct,L,-5.85+z*3.9,4.394,.976,.224,.274,6.112);S(L,0,.743,4.504,.409,12.893,6.48,.768);let N=[[4.84,.186,F,0],[5.026,.084,k,.037],[5.107,.182,F,.031],[5.289,.537,L,0],[5.826,.703,F,.026]];for(let z=0;z<N.length;z++){let[O,lt,vt,It]=N[z],wt=new Qn,At=6.467+It,Ot=4.011+It,Gt=.997;wt.moveTo(-At,-2.63),wt.lineTo(-At,Ot-Gt),wt.quadraticCurveTo(-At,Ot,-At+Gt,Ot),wt.lineTo(At-Gt,Ot),wt.quadraticCurveTo(At,Ot,At,Ot-Gt),wt.lineTo(At,-2.63),wt.lineTo(At-.222,-2.63),wt.lineTo(At-.222,Ot-Gt),wt.quadraticCurveTo(At-.222,Ot-.222,At-Gt,Ot-.222),wt.lineTo(-At+Gt,Ot-.222),wt.quadraticCurveTo(-At+.222,Ot-.222,-At+.222,Ot-Gt),wt.lineTo(-At+.222,-2.63);let Qt=new fi(wt,{depth:lt,bevelEnabled:!1,curveSegments:7}),re=Qt.attributes.uv;for(let de=0;de<re.count;de++)re.setXY(de,re.getX(de)/8,re.getY(de)/4.5);p(ct,Qt,vt,0,O+lt,0).rotation.x=f}for(let z of[-1,1]){let O=z*5.84,lt=3.206;x(ct,L,O,2.812,lt,.495,3.826,.524),x(ct,F,O,1.072,lt,.521,.344,.548),x(ct,F,O,3.687,lt,.548,.084,.569),x(ct,F,O,3.798,lt,.573,.084,.601),x(ct,F,O,3.939,lt,.673,.189,.707),R(ct,L,O,4.265,lt,.396,.506,4,2.21).rotation.y=h/4,n(-24.58+lt,18.7-O,.529,.51);let vt=new Qn;vt.moveTo(-2.87,0),vt.lineTo(-2.58,0),vt.quadraticCurveTo(-2.51,1.75,-1.22,1.75),vt.lineTo(1.22,1.75),vt.quadraticCurveTo(2.51,1.75,2.58,0),vt.lineTo(2.87,0),vt.lineTo(2.87,2.088),vt.lineTo(-2.87,2.088),vt.closePath();let It=new fi(vt,{depth:.236,bevelEnabled:!1,curveSegments:8});p(ct,It,L,O-.118,2.582,.547).rotation.y=f;let wt=u(ct,z*6.205,0,-3.883,z*f);ut(wt,0,2.455,.021,1.473,1.658,Zt,!0);for(let At=0;At<4;At++)x(ct,H,z*(6.483+At*.355),.091*(4-At),.444,.359,.182*(4-At),4.54);for(let At of[-1,1]){let Ot=.444+At*2.228;_(ct,k,d(z*6.308,1.784,Ot),d(z*7.746,1.08,Ot),.033);for(let Gt=0;Gt<=4;Gt++)x(ct,k,z*(6.308+Gt*.3595),1.306-Gt*.176,Ot,.033,.954,.034);n(-24.58+Ot,18.7-z*7.027,.085,1.44)}n(-24.58+4.514,18.7-z*6.325,3.445,.062)}n(-24.58+6.228,18.7,.071,12.506),i.villageFloor=(z,O)=>{let lt=Math.abs(O-18.7),vt=z- -24.58;return lt<=6.358&&vt>=-5.558&&vt<=6.243?.91:Math.abs(vt-.444)<2.231&&lt>6.358&&lt<7.727?Math.max(0,Math.ceil((7.727-lt)/.355))*.182:-1/0}}B();function Y(Rt,Ft,ct,S,U=!1){let N=Math.hypot(ct-Rt,S-Ft),z=-Math.atan2(S-Ft,ct-Rt),O=u(c,(Rt+ct)/2,0,(Ft+S)/2,z);n((Rt+ct)/2,(Ft+S)/2,N+.25,.32,z);let lt=U?.57:1.48;x(O,L,0,lt/2-.16,0,N,lt+.32,.239),U||x(O,k,0,.098,0,N,.2,.249),x(O,F,0,lt-(U?.028:.079),0,N,U?.056:.161,.271),x(O,U?k:H,0,lt+.027,0,N,.055,.28);let vt=Math.ceil(N/3.65);for(let It=0;It<=vt;It++){let wt=-N/2+N*It/vt;x(O,F,wt,.754,0,.305,1.946,.351),U||(x(O,L,wt,1.737,0,.376,.114,.407),x(O,H,wt,1.815,0,.27,.069,.316))}if(U){let At=function(Qt,re,de,me,pe){let jt=pe*.5/Math.hypot(de-Qt,me-re),he=(re-me)*jt,oe=(de-Qt)*jt;wt.push(Qt+he,re+oe,.002,Qt-he,re-oe,.002,de+he,me+oe,.002,de+he,me+oe,.002,Qt-he,re-oe,.002,de-he,me-oe,.002)},It=N/vt,wt=[];for(let Qt=0;Qt<vt;Qt++){let re=-N/2+It*Qt,de=pe=>1.34+.34*(2*pe-1)**2,me=d(re,de(0),0);for(let pe=1;pe<=20;pe++){let jt=re+It*pe/20,he=de(pe/20);if(Ee?At(me.x,me.y,jt,he,.018):_(O,X,me,d(jt,he,0),.009,4),me=d(jt,he,0),!(pe>=19||pe<=1)){Ee?At(jt,.57,jt,he+.04,.012):x(O,X,jt,(he+.61)*.5,0,.012,he-.53,.016);for(let oe of[-1,1]){let ye=[[0,0],[.055,.066],[.058,.089],[.041,.108],[.019,.109],[0,.091]];for(let A=1;A<ye.length;A++){let[V,xt]=ye[A-1],[J,et]=ye[A];At(jt+V*oe,he+xt+.034,jt+J*oe,he+et+.034,.01)}}if(pe%4===2){let oe=Ee?24:32;for(let ye=0;ye<oe;ye++){let A=V=>{let xt=V/(oe/2)*h,J=.026+.113*Math.abs(Math.cos(xt*2));return[jt+Math.sin(xt)*J,.97+Math.cos(xt)*J]};At(...A(ye),...A(ye+1),.011)}}}}}let Ot=new Ce;Ot.setAttribute("position",new ce(wt,3)),Ot.computeVertexNormals();let Gt=v(16118751);Gt.side=ke,p(O,Ot,Gt,0,0,0).castShadow=!1}}for(let Rt of[-1,1]){Y(Rt*31.8,-18,Rt*31.8,31.55),Y(Rt*31.8,36.45,Rt*31.8,55.8),Y(Rt*31.8,55.8,Rt*5.31,55.8,!0);let Ft=Rt*5.31,ct=55.8;x(c,F,Ft,1.18,ct,.59,2.39,.606),x(c,k,Ft,2.356,ct,.602,.051,.627),x(c,F,Ft,2.397,ct,.603,.044,.632),n(Ft,ct,.605,.64)}function E(Rt){let Ft=5.13*Rt,ct=53.073,S=u(c,Ft,0,ct,f);n(Ft,ct,.087,4.964);for(let U of[.108,.919,1.91])x(S,k,0,U,0,4.967,.052,.049);for(let U=0;U<=28;U++){let N=(U-14)*.176,z=2.138-.21*(U/28);x(S,k,N,.5*z+.026,0,.022,z-.073,.023);for(let O of[-1,1]){let lt=d(N,z-.047,0),vt=d(N+O*.07,z+.054,0),It=d(N+O*.056,z+.096,0);_(S,X,lt,vt,.008,4),_(S,X,vt,It,.008,4),_(S,X,It,d(N+O*.023,z+.1,0),.008,4),_(S,X,d(N+O*.023,z+.1,0),d(N,z+.076,0),.008,4)}}for(let U=-2;U<=2;U++){let N=U*.879;for(let z=0;z<4;z++){let O=z*f+h/4;p(S,new Ge(.063,.009,3,Ee?8:10),X,N+Math.cos(O)*.088,.918+Math.sin(O)*.088,.018)}}}E(-1),E(1);let W=i.random(978441),G=384,ot=272,nt=document.createElement("canvas");nt.width=G*4,nt.height=ot*3;let j=nt.getContext("2d"),it=new jn(nt);it.colorSpace=Je,it.anisotropy=4;let ft=v(16777215,it);function Nt(Rt,Ft,ct,S){let U=Ft%4,N=Math.floor(Ft/4);j.save(),j.translate(G*U,ot*N),j.beginPath(),j.rect(0,0,G,ot),j.clip();let z=j.createLinearGradient(0,0,180,268);z.addColorStop(0,"#c2bfb4"),z.addColorStop(.27,"#dddbd2"),z.addColorStop(.66,"#d5d3c8"),z.addColorStop(1,"#b4b0a7"),j.fillStyle=z,j.fillRect(0,0,G,ot),j.strokeStyle="#797872",j.lineWidth=3,j.strokeRect(2,2,G-4,ot-4);for(let wt=0;wt<4;wt++){j.save(),j.translate(wt%2*G,Math.floor(wt/2)*ot),j.rotate(wt===0?0:wt===1?Math.PI/2:wt===2?-Math.PI/2:Math.PI);let At=30+W()*135,Ot=5+W()*17;j.beginPath(),j.moveTo(At,0),j.lineTo(At+8,Ot),j.lineTo(At+Ot,0),j.fillStyle="#faf9f1",j.fill(),j.stroke(),j.lineWidth=1,j.moveTo(At+8,Ot),j.lineTo(At+3,1.4*Ot),j.lineTo(At+8,2.8*Ot),j.stroke(),j.restore()}j.textAlign="center",j.textBaseline="middle";let O=(wt,At,Ot)=>{j.fillStyle="#fffcf1",j.fillText(wt,194,At+3,347),j.fillStyle=Ot,j.fillText(wt,192,At,347)};if(j.globalAlpha=.55+.39*S,j.font='italic bold 60px "Brush Script MT","Segoe Script",serif',O("Apostol",55,"#286183"),j.font='bold 60px "Arial Narrow",sans-serif',j.globalAlpha=S,ct)ct.split("/").forEach((wt,At)=>O(wt,119+64*At,"#8c3937"));else for(let wt=0;wt<43;wt++)j.fillStyle=W()>.4?"#68403c":"#fffdfa",j.fillRect(65+W()*248,105+W()*12,3+W()*9,12+W()*29);for(let wt=0;wt<2660;wt++)j.globalAlpha=.09+W()*.32,j.fillStyle=W()<.31?"#968f83":"#fffdf8",j.fillRect(W()*G,W()*ot,W()*4,W()*5);j.restore();let lt=new sn(.523,.368),vt=lt.attributes.uv;for(let wt=0;wt<4;wt++)vt.setXY(wt,(U+vt.getX(wt))/4,(2-N+vt.getY(wt))/3);let It=p(Rt,lt,ft,0,.422,.385);It.rotation.x=-.109,It.castShadow=!1}let Lt=v(5748197,I),D=v(15921386,I);function w(Rt,Ft,ct,S,U,N,z){let O=u(c,Rt,0,Ft,ct);n(Rt,Ft,.874,.874,ct),R(O,D,0,.394,0,.605,.79,4,.797).rotation.y=h/4;for(let lt of[f,-f,h]){let vt=u(O,0,.394,0,lt),It=C(vt,Lt,0,0,.387,.616,.776);It.geometry=m.clone();let wt=It.geometry.attributes.position;for(let At=2;At<4;At++)wt.setX(At,wt.getX(At)*1.26);It.rotation.x=-.109,It.castShadow=!1}if(Nt(O,S,U,N),z==="chipped"){x(O,D,0,.747,.342,.672,.093,.058);let lt=new bs(1);for(let vt=0;vt<33;vt++){let It=p(O,lt,vt%5?D:H,(vt-16)*.0199,.748+W()*.023,.37);It.scale.set(.014+W()*.033,.009+W()*.026,.012+W()*.018),It.rotation.x=W()*h}}else z!=="plain"&&(x(O,D,0,.704,.356,.686,.021,.058),x(O,D,0,.748,.364,.682,.056,.065),x(O,D,0,.782,.379,.695,.022,.078));return O}let $=v(11118498,I),gt=v(12499374,I),Tt=v(12171182,null,.66,.07),bt=v(5589570,I),Xt=v(10855325,M);function zt(Rt,Ft,ct,S,U=0,N=.152,z=.112,O=0){let lt=u(Rt,Ft,ct,S,O);lt.rotation.z=U,x(lt,gt,0,0,0,N-.008,z-.008,.028);for(let vt of[-1,1])x(lt,$,0,0,.016*vt,N,z,.005);R(lt,$,-N/2+.004,0,0,.0187,z,9).scale.x=.011;for(let vt of[-1,0,1])x(lt,Xt,N/2-.004,0,vt*.006,.001,z-.011,.001)}function Vt(Rt,Ft,ct,S=.008,U=bt){_(Rt,U,d(...Ft),d(...ct),S,9)}function kt(Rt){Vt(Rt,[.064,.001,.127],[.064,.971,.127],.0074),R(Rt,Tt,.064,.954,.127,.009,.044,10,1.14);let Ft=new Ss(1);p(Rt,Ft,Tt,.064,1.006,.127).scale.set(.031,.059,.008),Vt(Rt,[.064,.967,.135],[.064,1.06,.128],.0017,gt)}function Ut(Rt){let Ft=u(Rt,-.019,.62,.112);Ft.rotation.z=-.32,Ft.rotation.x=-.09,R(Ft,Xt,0,-.137,0,.023,.275,10,.59),R(Ft,Xt,0,-.27,0,.016,.018,10,1.43);let ct=new bs(.005);for(let S=0;S<108;S++){let U=S*2.39996,N=.017+.006*(S/108),z=p(Ft,ct,S%3?Xt:$,N*Math.cos(U),-.06-S*.00193,N*Math.sin(U));z.rotation.set(U,0,.13*S),z.scale.set(1+W(),.91+W()*.5,.82+W())}}function qt(Rt){let Ft=u(Rt,-.056,.702,.138);Ft.rotation.z=.584;let ct=new Ss(1);p(Ft,ct,Tt,0,.072,0).scale.set(.019,.085,.004),Vt(Ft,[0,-.042,.004],[0,.146,0],.0028,gt);for(let U=1;U<=11;U++)for(let N of[-1,1]){let z=U/12;Vt(Ft,[0,z*.124,.003],[N*.017*Math.sin(h*z),z*.124+.013,.003],.0013,X)}let S=u(Rt,.053,.44,.116);S.rotation.z=.214,x(S,gt,0,0,0,.116,.154,.011),R(S,Tt,0,.079,0,.014,.128,10).rotation.z=f;for(let U=0;U<6;U++)x(S,Xt,0,.034-U*.016,.0058,.081*.9**(U%3),.002,.001);R(S,Xt,-.0645,.079,0,.009,.002,10).rotation.z=f}let se=14998472,te=15855591,Q=6776934,tt=v(16777215);tt.vertexColors=!0,tt.side=ke;function P(Rt,Ft){let ct=new ue(Ft?3571614:4560301),S=[],U=[],N=[];for(let O=0;O<=22;O++)for(let lt=0;lt<=7;lt++){let vt=O*8+lt,It=(O-11)/11,wt=lt/7,At=Math.abs(It),Ot=Math.sin(wt*11+It*2),Gt=.828-.035*At*At-wt*(Ft?.028+At*.057:.047+.017*At)+.004*Ot,Qt=.048+.041*Math.sin(Math.PI*wt*.82)+.006*Ot-.023*At*At,re=.94+.104*Ot;N.push(It*.117,Gt,Qt),S.push(re*ct.r,re*ct.g,re*ct.b),O&&lt&&U.push(vt-8,vt-1,vt-9,vt-8,vt,vt-1)}let z=new Ce;z.setAttribute("position",new ce(N,3)),z.setAttribute("color",new ce(S,3)),z.setIndex(U),z.computeVertexNormals(),p(Rt,z,tt,0,0,0),Ft&&(R(Rt,Tt,0,.806,.093,.009,.007,9).rotation.x=f)}function ht(Rt,Ft,ct,S,U,N,z,O,lt){let vt=w(Ft,ct,S,Rt,U,N,z),It=hn(vt,{weathered:!0,y:.792,height:1.776,skin:se,robe:te,hair:Q,beard:"short",sandals:!1,...O});lt&&lt(It)}ht(0,8.1,53.2,h+.07,"MATIAS",.44,"rim",{height:1.79,faceWidth:.944,cloak:3571614,drape:"both",hairStyle:"bald",hair:9012608,headYaw:.17,headPitch:.022,headTilt:.023,elbows:[[-.106,.58,.028],[.129,.583,.04]],hands:[[.049,.686,.131],[.078,.738,.136]],grip:[!0,!0]},Rt=>{kt(Rt),P(Rt,!0)}),ht(1,11.55,53.2,h+.044,"SANTIAGO-1",.72,"chipped",{cloak:4560301,drape:"both",hairStyle:"bald",beard:"forked",headPitch:.086,headTilt:-.051,headYaw:-.035,elbows:[[-.137,.617,.031],[.146,.627,.034]],hands:[[-.04,.606,.127],[.023,.686,.139]],grip:[!0,!1]},Rt=>{zt(Rt,.044,.724,.109,-.121),Ut(Rt),P(Rt,!1)}),ht(2,14.975,53.19,h+.046,null,.16,"rim",{cloak:8566956,drape:"both",hairStyle:"short",headYaw:.12,headPitch:.123,faceWidth:1.031,elbows:[[-.1,.561,.038],[.12,.589,.004]],hands:[[-.033,.739,.101],[.123,.45,.128]],fingers:[[.96,.34,.08],[-.06,-.98,-.04]]},Rt=>zt(Rt,.083,.457,.099,.663,.114,.147,.178)),ht(3,21.89,53.14,h+.048,"JUAN/EVANGELISTA",.96,"rim",{skin:13867120,cloak:8402741,drape:"both",hair:3352614,hairStyle:"long",beard:"none",soft:!0,faceWidth:.937,headPitch:.245,headYaw:-.211,headTilt:.035,elbows:[[-.115,.582,.039],[.121,.572,.042]],hands:[[-.049,.684,.134],[.048,.521,.132]],grip:[!0,!0]},Rt=>{qt(Rt);let Ft=new Ce,ct=new ue(8402741),S=[],U=[],N=[];for(let z=0;z<=20;z++)for(let O=0;O<=6;O++){let lt=z*.1-1,vt=O/6,It=z*7+O,wt=Math.sin(vt*12+lt),At=.91+.084*wt;U.push(.097*lt,.685+.076*lt*lt-.084*vt+.052*lt,.103-.056*lt*lt+.007*wt),S.push(ct.r*At,ct.g*At,ct.b*At),z&&O&&N.push(It-7,It-1,It-8,It-7,It,It-1)}Ft.setAttribute("position",new ce(U,3)),Ft.setAttribute("color",new ce(S,3)),Ft.setIndex(N),Ft.computeVertexNormals(),p(Rt,Ft,tt,0,0,0)}),ht(4,24.66,53.046,h+.056,null,.138,"rim",{cloak:9343377,drape:"right",hairStyle:"long",beard:"long",hair:9999762,faceWidth:.974,headYaw:-.164,headTilt:.017,headPitch:.19,elbows:[[-.11,.574,.058],[.126,.576,.014]],hands:[[-.04,.745,.104],[.031,.485,.13]]},Rt=>zt(Rt,.033,.552,.098,-.647,.129,.16)),ht(5,27.3,53,h+.042,null,.084,"plain",{cloak:8107694,drape:"both",hairStyle:"short",hair:4275516,faceWidth:.952,headYaw:-.19,headPitch:.13,elbows:[[-.125,.577,.057],[.116,.56,.026]],hands:[[-.085,.483,.121],[.008,.722,.099]]}),ht(6,29.9,52.99,h+.122,null,.077,"plain",{cloak:4491171,drape:"both",hairStyle:"short",hair:12762291,beard:"long",faceWidth:1.061,headYaw:.025,headPitch:.073,elbows:[[-.128,.567,.034],[.118,.6,.044]],hands:[[-.061,.677,.129],[-.012,.593,.13]],grip:[!0,!0]},Rt=>Vt(Rt,[-.049,.002,.133],[-.059,.97,.131],.0085,Xt)),ht(7,29.64,46.94,-f-.056,null,.106,"plain",{cloak:7501698,drape:"back",hairStyle:"curly",headYaw:-.072,headPitch:.063,faceWidth:1.051,elbows:[[-.122,.583,.032],[.115,.574,.015]],hands:[[.006,.66,.104],[.076,.675,.147]]},Rt=>zt(Rt,.077,.67,.1,.126,.108,.163,.499)),ht(8,29.64,41.14,-f-.083,null,.127,"rim",{cloak:4558489,drape:"sash",sleeves:[te,te],hairStyle:"bald",hair:13092025,beard:"long",headYaw:.173,headPitch:.117,elbows:[[-.111,.58,.037],[.124,.613,.045]],hands:[[.042,.624,.13],[.082,.759,.125]],grip:[!0,!0]},Rt=>Vt(Rt,[.065,.014,.123],[.09,.923,.132],.01,gt)),ht(9,-8.12,53.03,h-.13,null,.112,"rim",{cloak:3506039,drape:"both",hairStyle:"long",hair:5460308,beard:"forked",headYaw:-.311,headPitch:.192,headTilt:-.02,elbows:[[-.105,.58,.05],[.121,.587,.024]],hands:[[-.065,.748,.115],[-.031,.642,.137]],grip:[!0,!0]},Rt=>Vt(Rt,[-.046,.001,.146],[-.054,1.044,.111],.0094,bt)),ht(10,-12.2,49.44,h-.297,null,.172,"rim",{height:1.824,cloak:3102323,drape:"right",hairStyle:"bald",hair:12236975,beard:"long",faceWidth:.949,headYaw:-.158,headPitch:.16,headTilt:.03,elbows:[[-.109,.576,.023],[.137,.555,.022]],hands:[[-.068,.497,.125],[.064,.441,.127]],fingers:[[.96,-.24,.008],[-.96,-.21,.014]]},Rt=>zt(Rt,.066,.513,.1,.05,.131,.141,.343));function mt(){let ct=u(c,9.88,e(9.88,60.65),60.65),S=v(9975596,null,.71,.13);for(let U of[-1,1]){let N=U*2.1;n(9.88+N,60.65,.24,.14);for(let z of[-1,1])x(ct,S,N+.102*z,1.53,0,.032,3.18,.048);for(let z=0;z<9;z++)for(let O of[-1,1])_(ct,X,d(N+O*.102,z*.34,0),d(N-O*.102,(z+1)*.34,0),.01,4);x(ct,S,0,3.22+U*.157,0,4.72,.042,.049),x(ct,S,U*2.34,3.22,0,.041,.327,.049),_(ct,X,d(N,2.675,0),d(N-.39*U,3.067,0),.016,4),x(ct,H,N,.245,0,.37,.57,.31)}for(let U=0;U<10;U++){let N=-2.34+U*.468;_(ct,X,d(N,U%2?3.069:3.38,0),d(N+.468,U%2?3.38:3.069,0),.012,4),x(ct,X,N,3.22,0,.014,.309,.025)}for(let U=-3;U<=3;U++){let N=U*.388;_(ct,X,d(0,3.38,0),d(1.414*Math.sin(N),3.38+1.414*Math.cos(N),0),.011,4)}p(ct,new Ge(1.12,.012,4,28,h),S,0,3.38,0),p(ct,new Ge(.344,.012,4,20),S,0,3.82,0),R(ct,S,0,3.841,0,.179,.127,4,.038),x(ct,X,0,4.821,0,.041,.784,.045),x(ct,X,0,4.977,0,.502,.039,.045)}mt();function St(){let ct=u(c,18.53,e(18.53,63.4),63.4),S=$t[4],U=v(15067058,I);x(ct,H,0,2.383,2.5,6.42,6.41,5.11),x(ct,U,0,1.164,-.05,6.7,3.02,4.7),n(18.53,63.4+1.33,6.7,7.53);for(let N of[-1,1]){let z=N*3.142;x(ct,U,z,3.973,-2.213,.336,2.777,.366),x(ct,U,z,3.973,.087,.336,2.777,.366),x(ct,U,z,5.379,-1.063,.46,.493,2.83),x(ct,U,z,6.285,-2.213,.29,1.603,.296),x(ct,U,z,6.045,-1.017,.233,.196,2.45),x(ct,S,z,2.83,-2.27,.396,.127,.413),_(ct,U,d(z,4.752,-2.213),d(z-N*.55,5.287,-2.213),.139,4);for(let O=0;O<10;O++)R(ct,U,z,5.819,-2.118+.236*O,.055,.53,6)}x(ct,U,0,2.624,-1.166,6.857,.302,2.646),x(ct,U,0,5.391,-1.126,6.861,.435,2.74),x(ct,U,0,6.16,-2.193,6.661,.164,.3),x(ct,U,0,5.572,-2.182,6.887,.101,.431),x(ct,U,0,6.935,-2.213,1.957,.157,.255);for(let N of[-.88,.88])x(ct,U,N,6.552,-2.213,.197,.798,.255);for(let N=-12;N<=12;N++){let z=N*.231;R(ct,U,z,5.862,-2.193,.058,.544,6),R(ct,U,z,5.79,-2.193,.091,.182,6,.637),x(ct,q,z,3.145,-2.293,.018,.785,.018)}for(let N of[2.843,3.421,3.5])x(ct,q,0,N,-2.293,6.222,.033,.034);x(ct,Mt[3],0,5.827,2.702,7.05,.139,5.753).rotation.x=.084;for(let N=-1;N<=1;N++)ut(u(ct,N*1.989,0,-.066,h),0,3.942,0,1.431,1.641,Zt,!1);x(ct,q,0,1.13,-2.427,4.35,2.354,.07);for(let N=-14;N<=14;N++)x(ct,at,N*.146,1.13,-2.474,.041,2.178,.032);x(ct,at,0,1.184,-2.484,4.345,.066,.049)}St();let Ct=v(16776684,I);Ct.polygonOffset=!0,Ct.polygonOffsetFactor=-2,Ct.polygonOffsetUnits=-2;function yt(Rt,Ft,ct,S,U=0){let N=p(c,new sn(ct,S),Ct,Rt,.018,Ft);N.rotation.order="YXZ",N.rotation.set(-f,U,0),N.castShadow=!1}let Pt=36.4;for(let Rt=-1;Rt<=1;Rt++)yt(0,Pt+6.7*Rt,25.15,.077);for(let Rt of[-12.5,-8.2,0,8.2,12.5])yt(Rt,Pt,.076,13.4);for(let Rt of[-10.33,10.33])for(let Ft=0;Ft<2;Ft++)yt(Rt,Pt-3.34+6.68*Ft,4.31,.071);for(let Rt=0;Rt<48;Rt++){let Ft=Rt*h/24;yt(Math.cos(Ft)*1.87,Pt+Math.sin(Ft)*1.87,.25,.064,f-Ft)}function Dt(Rt,Ft,ct,S,U,N,z,O,lt){let vt=Math.cos(U),It=Math.sin(U),wt=(xt,J)=>e(Rt+xt*vt+J*It,Ft-xt*It+J*vt),At=[e(Rt,Ft),wt(-ct/2,-S/2),wt(-ct/2,S/2),wt(ct/2,-S/2),wt(ct/2,S/2)],Ot=Math.max(...At),Gt=Math.min(...At),Qt=Gt-.56;if(Ot-Gt>(lt?1.65:2.38))return;let re=.35*Ot+.65*At[0]-.12,de=u(c,Rt,re,Ft,U),me=N*3.05+.19,pe=$t[z],jt=Mt[O],he=l(pt);x(de,H,0,(Qt-re+.19)/2,0,ct+.14,re-Qt+.19,S+.14),x(de,K,0,.194,0,ct+.205,.112,S+.21),x(de,pe,0,me/2+.09,0,ct,me-.17,S),n(Rt,Ft,ct+.16,S+.16,U),Yt(de,ct,S,me,Math.min(2,S*(.128+a()*.123)),jt,pe,lt);let oe=u(de,0,0,S/2);if(!lt){for(let xt of[-1,1]){let J=xt>0?oe:u(de,0,0,-S/2,h),et=u(de,xt*ct/2,0,0,f*xt),st=he===q?H:he;x(J,st,0,me-.137,.324,ct+.77,.178,.096),x(J,jt,0,2.631,.529,ct*.64,.104,1.13).rotation.x=.154,x(J,Zt,0,2.489,1.031,ct*.654,.164,.126);for(let Et=0;Et<N;Et++){let Wt=1.611+3.058*Et,le=l([Ht,q,Bt]);for(let ve of[J,et]){let Te=(ve===J?ct:S)*.614;C(ve,st,0,Wt,.041,Te+.16,1.249),C(ve,le,0,Wt,.078,Te,1.061),x(ve,H,0,Wt-.655,.078,Te+.327,.132,.318),C(ve,pe,0,Wt,.131,Te*.21,1.261);for(let tn of[-1,1])C(ve,st,tn*Te*.3,Wt,.112,.089,1.134)}}C(J,Zt,0,1.255,.192,1.105,2.151)}return}let ye=Math.max(3,Math.round(ct/2.45)),A=ct/ye,V=l([k,H,Zt]);for(let xt=0;xt<N;xt++){let J=xt*3.05;x(de,he,0,J+3.07,0,ct+.14,.235,S+.15);for(let st=0;st<ye;st++){let Et=(st-(ye-1)*.5)*A;if(xt!==0||st!==1)ut(oe,Et,J+1.745,0,A*.634,1.265,he,lt>1&&xt===0);else{x(oe,V,Et,1.34,.034,A*.75,2.35,.105),x(oe,dt,Et,1.297,.097,A*.68,2.23,.046);for(let Wt=0;Wt<12;Wt++)x(oe,q,Et,.32+.173*Wt,.125,A*.682,.133,.022)}}for(let st of[-1,1]){let Et=u(de,ct*.5*st,0,0,f*st);for(let Wt of[-1,1])ut(Et,S*.231*Wt,J+1.69,.01,1.34,1.24,he,!1);x(de,he,st*(ct/2-.11),J+1.55,S*.5,.262,3.04,.161)}let et=u(de,0,0,-S/2,h);for(let st=0;st<ye;st++){let Et=(st-(ye-1)*.5)*A,Wt=st===0&&N===2;ut(et,Et,J+1.7,.01,A*(Wt?.46:.618),Wt?.811:1.185,he===q?H:he,st%3===0),(st===ye-1||st===1)&&(x(et,jt,Et,J+2.526,.308,A*.874,.083,.752).rotation.x=.23,x(et,Zt,Et,J+2.396,.669,A*.887,.134,.088))}for(let st of[-1,1])x(et,he,(ct/2-.121)*st,J+1.55,.037,.25,3.036,.111),R(et,Z,(ct/2-.163)*st,J+1.55,.156,.068,3.052)}if(lt===2&&N>1){x(oe,H,0,3.063,.717,ct+.35,.16,1.49),x(oe,he,0,3.167,1.438,ct+.39,.177,.152);for(let xt=0;xt<=ye;xt++)x(oe,pe,xt*A-ct/2,2.115,1.29,.198,4.32,.222);for(let xt=0;xt<ct/.221;xt++)x(oe,q,xt*.221-ct/2,3.729,1.361,.035,1.02,.035);x(oe,q,0,4.24,1.355,ct,.076,.086);for(let xt of[-1,1])x(oe,q,xt*ct*.5,4.24,.68,.08,.076,1.362)}if(x(oe,jt,0,2.858,.866,ct+.331,.102,1.965).rotation.x=.16,x(oe,he,0,2.653,1.827,ct+.35,.223,.085),lt>1){x(oe,H,0,.055,1,ct+.1,.12,2.062);let xt=Math.max(.149,re-wt(0,S/2+1.96)+.061);x(oe,K,0,-xt/2,.968,ct+.105,xt,2.034),x(oe,H,0,-xt*.67,2.153,2.366,xt*.74,.338);for(let J of[-1,1])R(oe,Zt,J*(ct/2-.125),1.344,1.656,.053,2.755),s(Rt+J*(ct/2-.125)*vt+(S/2+1.656)*It,Ft-J*(ct/2-.125)*It+(S/2+1.656)*vt,.105)}}let ne=[[-45.3,64.4,10.2,7.7,f+.133,1,1,4],[-43.4,-21.1,10,8.8,f-.05,2,4,1],[43.4,-19.8,10.22,7.9,-f+.05,2,5,1],[45.1,57.1,10.61,8.06,-f-.057,1,6,7],[-43.6,51.2,10,8.2,f+.05,2,5,3],[-43,37.8,9.83,8.3,f-.11,1,6,5],[-42.6,23,10.36,8.35,f,1,1,0],[-43,9.6,9.66,9.88,f+.084,2,0,4],[-44,-6,12.19,7.94,f-.055,1,5,5],[44,44.2,10.3,8.52,-f,2,6,1],[44,26,9.74,7.92,-f+.05,1,7,6],[45,10,9.6,7.89,-f+.125,1,1,1],[44,-4.5,10,7.7,-f,1,5,0]];for(let Rt=0;Rt<ne.length;Rt++)Dt(...ne[Rt],Rt<6?2:1);for(let Rt=-10;Rt<=10;Rt++)for(let Ft=-10;Ft<=10;Ft++){let ct=Rt*15.5+(a()-.5)*2.4,S=Ft*15.5+(a()-.5)*2.4;Math.abs(ct)<55&&S>-34&&S<90||Math.abs(ct)<55&&S<-30&&S>-54||Math.abs(ct)<25&&S>56||S>87&&S<135||Math.hypot(ct,S)>166||a()<(S<0?.79:.62)||Dt(ct,S,6.5+3.84*a(),6.2+a()*3.22,f*Math.round(a()*3)+(a()-.5)*.318,a()<.37?2:1,Math.floor(a()*$t.length),Math.floor(a()*Mt.length),0)}function fe(Rt){let Ft;for(let[ct,S]of Rt){let U=e(ct,S),N=u(c,ct,U,S);R(N,K,0,4.15,0,.163,8.57,10,.68),x(N,Zt,0,8.24,0,2.19,.125,.145),s(ct,S,.184);let z=d(ct,U+8.55,S);for(let O=-1;O<=1;O++){if(R(N,L,O*.85,8.422,0,.084,.238),R(N,q,O*.85,8.552,0,.068,.051),!Ft)continue;let lt=Ft.clone();lt.x+=O*.85;let vt=.034*z.distanceTo(Ft),It=Ee?5:8;for(let wt=1;wt<=It;wt++){let At=wt/It,Ot=Ft.clone().lerp(z,At);Ot.y-=4*At*(1-At)*vt,Ot.x+=O*.85,_(c,_t,lt,Ot,.014,Ee?3:4),lt=Ot}}Ft=z}}fe([[-7.2,57.5],[-34.3,57.68],[-34.7,34.44],[-34.3,10.05],[-35.13,-16.3],[-42,-38]]),fe([[18,58.16],[35.21,58.16],[35.35,34.82],[35.1,10.88],[35,-12.51]]);let Se=v(16053225,null,.4,.09),Pe=v(9575958,null,.42,.08),gn=v(10593187,null,.47,.17);function Ye(Rt,Ft,ct){let S=[],U=[],N=ct.map(([O,lt,vt,It,wt])=>[[lt-wt,O,vt],[-lt+wt,O,vt],[-lt,O,vt-wt],[-lt,O,It+wt],[-lt+wt,O,It],[lt-wt,O,It],[lt,O,It+wt],[lt,O,vt-wt]]);for(let O=0;O<8;O++){let lt=(O+1)%8;for(let It=1;It<N.length;It++){let wt=N[It-1],At=N[It];S.push(...wt[O],...At[O],...wt[lt],...wt[lt],...At[O],...At[lt]),U.push(0,0,0,1,1,0,1,0,0,1,1,1)}let vt=N.at(-1);S.push(0,vt[0][1],0,...vt[lt],...vt[O]),U.push(.5,.5,1,1,0,1)}let z=new Ce;z.setAttribute("position",new ce(S,3)),z.setAttribute("uv",new ce(U,2)),z.computeVertexNormals(),p(Rt,z,Ft,0,0,0)}function dn(Rt,Ft,ct,S){let U=u(c,Rt,0,Ft,ct);n(Rt,Ft,1.86,4.53,ct),Ye(U,S,[[.255,.788,2.207,-2.16,.13],[.425,.879,2.29,-2.22,.162],[.78,.889,2.209,-2.238,.149],[.95,.845,2.061,-2.22,.155],[1.082,.841,1.39,-2.19,.16]]),Ye(U,Ht,[[1.05,.836,1.397,-2.179,.15],[1.662,.733,.677,-2.021,.117]]),Ye(U,S,[[1.627,.75,.721,-2.061,.139],[1.74,.717,.601,-1.99,.143],[1.774,.591,.44,-1.88,.12]]),x(U,dt,0,.755,2.218,1.033,.303,.053),x(U,dt,0,.44,2.292,1.225,.133,.051),x(U,Se,0,.536,2.319,.41,.149,.025),x(U,_t,0,.361,-2.182,1.593,.176,.135),x(U,_t,0,.768,-2.232,.57,.211,.027),x(U,Se,0,.778,-2.25,.419,.142,.026);for(let N=0;N<3;N++)x(U,at,0,.666+.072*N,2.252,1.038,.024,.022);R(U,at,0,.749,2.27,.08,.042,12).rotation.x=f;for(let N of[-1,1]){x(U,Se,N*.674,.759,2.193,.329,.174,.064).rotation.y=N*.35,x(U,Pe,N*.716,.948,-2.179,.247,.471,.139).rotation.y=-N*.36,x(U,at,N*.684,.914,-2.27,.173,.09,.055),x(U,q,N*.598,1.787,-.692,.044,.057,2.019);for(let z of[-1,1])x(U,_t,N*.602,1.737,-.692+.954*z,.077,.116,.116);x(U,q,N*.875,.314,-.059,.141,.121,2.104),x(U,_t,N*.895,.975,-.43,.014,.033,3.291);for(let z of[-.275,-1.216])x(U,at,N*.877,.944,z,.049,.064,.192),x(U,q,N*.892,.653,z-.151,.012,.571,.011),x(U,_t,N*.792,1.354,z-.152,.061,.617,.117).rotation.z=N*.161;_(U,S,d(N*.786,1.079,1.313),d(N*.678,1.65,.638),.052),_(U,S,d(N*.786,1.079,-2.123),d(N*.685,1.652,-1.976),.106),_(U,_t,d(N*.771,1.102,.911),d(N*.978,1.192,.834),.041),x(U,S,N*.987,1.21,.83,.245,.131,.157),x(U,Ht,N*.987,1.212,.746,.216,.108,.017);for(let z of[-1,1]){let O=u(U,N*.812,.356,z*1.448);R(O,_t,0,0,0,.358,.259,22).rotation.z=f,R(O,at,N*.131,0,0,.232,.031,18).rotation.z=f,R(O,q,N*.152,0,0,.189,.026,16).rotation.z=f;for(let lt=0;lt<4;lt++)x(O,gn,N*.166,0,0,.035,.041,.413).rotation.x=h*lt/4;R(O,gn,N*.173,0,0,.071,.044,10).rotation.z=f}}}dn(-15.75,23.93,h-.099,Se),dn(26.25,19.27,-f+.155,gn),dn(22.5,47.63,h+.053,Se);function Ci(Rt,Ft,ct,S){let U=u(c,Rt,0,Ft,ct);n(Rt,Ft,.69,2.01,ct);let N=new Ge(.265,.052,Ee?5:6,Ee?15:18);for(let z of[-1,1]){let O=z*.644;p(U,N,_t,0,.316,O).rotation.y=f;for(let lt=0;lt<8;lt++)x(U,at,0,.316,O,.023,.016,.505).rotation.x=lt*h/8;R(U,at,0,.316,O,.089,.136,12).rotation.z=f,_(U,at,d(.058*z,.316,.644),d(.058*z,.971,.349),.032),_(U,q,d(.061*z,.316,-.644),d(.061*z,.34,.021),.043),_(U,q,d(.058*z,.316,.644),d(.058*z,.531,.546),.043),_(U,q,d(.257*z,1.02,.363),d(.303*z,1.243,.374),.011),R(U,_t,.32*z,1.25,.382,.071,.038,10).rotation.x=f,x(U,_t,.274*z,1.012,.32,.192,.051,.059)}R(U,q,0,.426,-.056,.153,.279,12).rotation.z=f,x(U,S,0,.611,-.35,.309,.195,.94).rotation.x=.204,x(U,S,0,.729,.304,.314,.532,.2).rotation.x=.277,x(U,dt,0,.763,-.384,.361,.123,.859).rotation.x=.148,x(U,Pe,0,.688,-.843,.215,.089,.071),x(U,Se,0,.536,-.898,.167,.135,.028).rotation.x=-.2,x(U,S,0,.98,.401,.351,.198,.191),x(U,Se,0,.998,.503,.198,.104,.044),x(U,q,0,1.015,.337,.618,.052,.04),R(U,at,.175,.297,-.461,.056,.697).rotation.x=f+.083,x(U,_t,0,.332,.169,.191,.079,.411),_(U,_t,d(-.11,.341,-.296),d(-.195,.013,-.164),.022)}Ci(-16.44,17.05,1.106,Pe),Ci(-16.47,18.25,1.223,q),Ci(18.2,11.3,-.584,k);let $e=v(12812638,M),Un=v(5651240,M),si=v(15068122,I,.65);si.vertexColors=!0,si.side=ke;let ri=i.random(17368);function je(Rt,Ft,ct,S=$e,U=!1){let N=u(c,Rt,0,Ft);N.scale.setScalar(ct),s(Rt,Ft,.347*ct),R(N,S,0,.231,0,.222,.434,18,1.425),R(N,S,0,.433,0,.345,.107,18,1.015),R(N,Un,0,.489,0,.298,.014,18),R(N,S,0,.052,0,.253,.103,18,.92),R(N,S===$e?Zt:Z,0,.361,0,.305,.022,18,1.023);let z=[],O=[],lt=[],vt=[],It=ri,wt=U?18:22;for(let Ot=0;Ot<wt;Ot++){let Gt=(Ot+It()*.55)/wt,Qt=Ot*2.39996+It()*.38,re=.088+Gt*(U?.613:.532),de=(U?1.04:1.23)*(.9+It()*.27)-Gt*.45,me=Gt*Gt*(U?.714:.697),pe=(U?.127:.054)*(.75+It()*.57),jt=(It()-.5)*.735,he=new ue(U?6590024:7574346);he.lerp(new ue(U?3295007:3163691),Gt*.86+It()*.091),!U&&Ot%7===0&&he.lerp(new ue(12102750),.53);let oe=Ee?4:5;for(let ye=0;ye<=oe;ye++){let A=Ee?ye/oe:ye*.2,V=re*(.14+A*.86),xt=Qt+A*jt,J=pe*Math.sin(U?Math.pow(A,1.23)*h:(A*.74+.26)*h),et=.448+de*Math.sin(1.405*A)-me*A*A*A,st=z.length/3;for(let Et=-1;Et<=1;Et++){z.push(Math.sin(xt)*V+Et*Math.cos(xt)*J,et+(Et===0?J*.264:Et*J*Math.sin(A*2+Qt)*.39),Math.cos(xt)*V-Et*Math.sin(xt)*J),O.push(Et*.5+.5,A);let Wt=(.43+A*.71)*(Et===0?1.44:1);lt.push(he.r*Wt,he.g*Wt,he.b*Wt)}if(ye)for(let Et=st;Et<st+2;Et++)vt.push(Et-3,Et-2,Et,Et-2,Et+1,Et)}}let At=new Ce;At.setAttribute("position",new ce(z,3)),At.setAttribute("color",new ce(lt,3)),At.setAttribute("uv",new ce(O,2)),At.setIndex(vt),At.computeVertexNormals(),p(N,At,si,0,0,0)}for(let Rt of[-1,1])je(Rt*6.136,50.483,1.214,H),je(Rt*7.06,50.82,.802,$e,!0),je(Rt*6.324,54.439,.892,$e,!0),je(Rt*15.824,53.632,1.035,H,!0);let Ns=v(13878682,r("grass",5,1)),qi=v(7360823,M);for(let[Rt,Ft,ct]of[[10.91,10.412,54.323],[26.159,10.813,54.288],[-18.759,24.954,54.258]]){let S=p(c,new sn(Ft,2.537),Ns,Rt,.011,ct);S.rotation.x=-f,S.castShadow=!1;let U=Math.ceil(Ft/.73);for(let N=0;N<U;N++)x(c,N%3?K:H,Rt-Ft*.5+(N+.5)*Ft/U,.023,ct-1.28,Ft/U-.007,.073,.098)}let Fs=new bs(1);function qn(Rt,Ft,ct,S){let U=u(c,Rt,0,Ft);U.scale.setScalar(ct);let N=S!==null,z=N?1.208:.24,O=N?.817:.698;if(N){s(Rt,Ft,.12*ct),_(U,qi,d(0,0,0),d(S,z,0),.104,8);for(let At=0;At<9;At++){let Ot=(At+.5)/9;R(U,qi,Ot*S,Ot*z,0,.119,.084,8,.71).rotation.z=-S/z}}let lt=[],vt=[],It=[];for(let At=0;At<12;At++){let Ot=At*h/6,Gt=.331+W()*.047,Qt=p(U,Fs,At%2?H:K,Gt*Math.sin(Ot),.042,Gt*Math.cos(Ot));Qt.scale.set(.08+W()*.046,.048+W()*.044,.061+W()*.024),Qt.rotation.y=Ot}for(let At=0;At<114;At++){let Ot=W()*h*2,Gt=.135+.65*W(),Qt=vt.length/3,re=Gt*Math.sin(Ot),de=Gt*Math.cos(Ot),me=.054+.188*W(),pe=.008+W()*.015,jt=new ue(At%4?8554316:12168035);vt.push(re+pe,.01,de-pe,re-pe,.01,de+pe,re+.064*Math.sin(Ot),me,de+.075*Math.cos(Ot)),lt.push(.58*jt.r,.58*jt.g,.58*jt.b,.54*jt.r,.54*jt.g,.54*jt.b,jt.r*1.26,jt.g*1.26,jt.b*1.26),It.push(Qt,Qt+1,Qt+2)}for(let At=0;At<17;At++){let Ot=At*2.4+W()*.43,Gt=At/17,Qt=Math.sin(Ot),re=Math.cos(Ot),de=N?.2+.398*Gt:2.023-Gt*.658,me=O*(.13+Gt*.94),pe=N?.73*Gt:.142+Gt*Gt*1.116,jt=new ue(N?At%6===0?10580782:6714164:At%3?8755278:14275428),he=Ee?5:7;for(let oe=0;oe<=he;oe++){let ye=oe/he,A=me*ye,V=z+de*Math.sin(ye*f)-pe*ye*ye*ye,xt=Math.sin((.14+.86*ye)*h)*(N?.102:.055),J=vt.length/3;for(let et=-1;et<=1;et++){let st=(et===0?1.28:.768)*(.54+ye*.65);lt.push(jt.r*st,jt.g*st,jt.b*st);let Et=et&&N?.044:0;vt.push((S||0)+Qt*(A+Et)+xt*et*re,V+(et?-.36*xt:.015),re*(A+Et)-xt*et*Qt)}if(oe)for(let et=J;et<J+2;et++)It.push(et-3,et,et-2,et-2,et,et+1)}}let wt=new Ce;wt.setAttribute("position",new ce(vt,3)),wt.setAttribute("color",new ce(lt,3)),wt.setIndex(It),wt.computeVertexNormals(),p(U,wt,si,0,0,0),N||R(U,qi,0,.205,0,.077,.409,7)}qn(10.76,54.44,.935,.042),qn(12.242,54.41,1.015,null),qn(9.45,54.616,.679,null),qn(13.48,54.061,.787,-.11),qn(21.36,54.456,.931,.084),qn(23.667,54.3,1.12,.657),qn(27.712,54.613,.831,-.114),je(-17.77,12.78,1.059,H),je(-18.35,12.037,.686,$e,!0),je(-17.692,24.86,1.101,$e,!0),je(-18.587,25.576,.756,H),je(24.921,4.976,.926,$e),je(25.697,4.619,.614,H,!0),o(c)}function Fg(i){let{scene:t,ground:e,blocked:n,blockCircle:s}=i,r=rt,o=Math.PI*2,a=9181615;function l(){return a=Math.imul(a,1664525)+1013904223>>>0,a/4294967296}let c=(B,Y)=>B+(Y-B)*l(),h=B=>B[B.length*l()|0],f=(B,Y,E)=>new r(Y*Math.cos(B),E,Y*Math.sin(B)),u=new r(0,1,0),d=(B,Y,E)=>"rgb("+[B,Y,E].map(W=>Math.round(W)).join(",")+")";function p(B,Y=B){let E=document.createElement("canvas");return E.width=B,E.height=Y,E.getContext("2d")}function y(B,Y=!1){let E=new jn(B.canvas);return E.colorSpace=Je,E.anisotropy=2,Y&&(E.wrapS=E.wrapT=zn),E}function g(B,Y,E,W,G,ot,nt){B.strokeStyle=nt,B.lineWidth=ot,B.beginPath(),B.moveTo(Y,E),B.lineTo(W,G),B.stroke()}function m(){let B=p(512);B.lineCap="round";for(let Y=0;Y<19;Y++){let E=Y*2.4+c(-.18,.18),W=c(85,189),G=256+W*Math.cos(E),ot=243+W*Math.sin(E),nt=254+(G-254)*.55+c(-24,24),j=323+(ot-323)*.42;g(B,253,334,nt,j,c(1.6,3.4),"#564d40"),g(B,nt,j,G,ot,1.8,"#685f4d");for(let it=0;it<9;it++){let ft=E+it*2.43,Nt=c(21,62),Lt=it<6?1:.52,D=G*Lt+nt*(1-Lt)+Math.cos(ft)*Nt,w=ot*Lt+j*(1-Lt)+Math.sin(ft)*Nt*.85,$=c(.63,1.19)*(1.35-w/782);g(B,G*Lt+nt*(1-Lt),ot*Lt+j*(1-Lt),D,w,1.14,"#64533a");let gt=c(13,44);for(let Tt=0;Tt<38;Tt++){let bt=l()*o,Xt=Math.sqrt(l())*gt,zt=D+Math.sin(bt)*Xt,Vt=w+Math.cos(bt)*Xt*.76,kt=c(2.7,8.3),Ut=ft*.28+c(-1.43,1.43),qt=$*c(.39,1.38),se=c(-7,12);B.beginPath(),B.ellipse(zt,Vt,kt,kt*c(.22,.53),Ut,0,o),B.fillStyle=d((106+se)*qt,119*qt,(79-se*.5)*qt),B.fill(),l()<.24&&g(B,zt,Vt,zt+.83*kt*Math.cos(Ut),Vt+.83*kt*Math.sin(Ut),.93,d(163*qt,172*qt,108*qt))}}}return B}let C=m();function x(){let B=p(512);B.lineCap="round";let Y=c(245,268);g(B,256,522,Y,245,14,"#3e3b2e"),g(B,260,510,Y+3,269,4,"#655d50");for(let E=0;E<15;E++){let W=c(85,432),G=c(162,331);g(B,256,c(305,425),W,G,c(4,9),"#453f2b")}for(let E=0;E<88;E++){let W=(E+.25)/88,G=Math.sin(Math.PI*W)*.57+.47,ot=256+c(-1,1)*171*G,nt=317-218*W+c(-29,29),j=c(44,107);B.drawImage(C.canvas,ot-j,nt-j*.82,2*j,j*1.64),E===41&&(B.globalCompositeOperation="source-atop",B.fillStyle="rgba(9,17,13,0.38)",B.fillRect(0,0,512,512),B.globalCompositeOperation="source-over")}return B}function b(){let B=p(384,256);for(let Y=0;Y<41;Y++){let E=c(47,337),W=c(248,275),G=c(78,202);for(let ot=0;ot<14;ot++){let nt=c(-1,1),j=c(.5,1.25),it=(1-.52*Math.abs(nt))*G*c(.56,1),ft=c(1.1,4.2),Nt=E+c(-13,13),Lt=B.createLinearGradient(0,W-it,0,W);Lt.addColorStop(0,d(j*169,j*173,j*108)),Lt.addColorStop(1,d(j*48,j*51,j*32)),B.fillStyle=Lt,B.beginPath(),B.moveTo(Nt,W),B.quadraticCurveTo(Nt+8*nt,W-it,Nt+49*nt,W-it*.91),B.quadraticCurveTo(Nt+14*nt,W-it*.94,Nt+ft,W),B.fill(),l()<.028&&g(B,Nt,W,Nt+nt*44,W-1.18*it,1.16,d(j*193,j*174,j*113))}}return B}function R(){let B=p(256,1024);for(let Y of[-1,1])for(let E=0;E<92;E++){let W=(E+l())/93,G=127,ot=1014-986*W,nt=c(.54,1.16),j=c(96,122)*Math.pow(Math.sin(.1+W*3),.57),it=c(7,18),ft=Math.max(1,ot-c(83,174)*(.4+W*.62)*(1-W*W*W));B.beginPath(),B.moveTo(G,ot),B.quadraticCurveTo(G+Y*j*.8,ot-50,G+Y*j,ft),B.quadraticCurveTo(G+Y*j*.72,ot-26,G,ot+it),B.fillStyle=d(nt*116,nt*133,nt*81),B.fill(),g(B,G,ot,G+Y*j*.6,ot-31,1,d(nt*178,nt*186,nt*95))}return B.fillStyle="#a99e5d",B.beginPath(),B.moveTo(121,1024),B.lineTo(127,1),B.lineTo(135,1024),B.fill(),B}function _(){let B=p(256,512);B.fillStyle="#766555",B.fillRect(0,0,256,512);for(let Y=0;Y<5700;Y++){let E=c(-5,260),W=c(-55,515),G=c(1,72),ot=c(.25,3.5),nt=c(.38,1.47),j=c(-3,3);B.globalAlpha=c(.13,.57),g(B,E,W,E+j,W+G,ot,d(nt*121,nt*106,nt*92))}for(let Y=0;Y<2500;Y++){let E=l()*256,W=l()*512;B.fillStyle=l()<.4?"#abac90":"#393423",B.fillRect(E,W,c(.5,2.3),c(.5,4))}return B}let v=new Map,I=new fr({map:y(_(),!0),vertexColors:!0});function T(B,Y){let E=new fr({map:y(B),vertexColors:!0,side:ke,alphaTest:Y});return E.onBeforeCompile=W=>{W.fragmentShader=W.fragmentShader.replace("#include <normal_fragment_begin>",be.normal_fragment_begin.replace("normal *= faceDirection;",""))},E}let M=T(C,.25),L=T(b(),.255),F=T(R(),.36),k=T(x(),.38),X={wood:I,canopy:M,meadow:L,coconut:F,horizon:k};i.boughs=X;let H;function K(B){let Y=H+"-"+B;return v.has(Y)||v.set(Y,{type:B,p:[],n:[],c:[],uv:[],ix:[]}),v.get(Y)}function Z(B,Y,E,W,G,ot,nt=1){B.p.push(Y.x,Y.y,Y.z),B.n.push(E.x,E.y,E.z),B.uv.push(G,ot),B.c.push(W.r*nt,W.g*nt,W.b*nt)}function q(B,Y,E,W){Ee&&(E=E>=7?6:3);let G=K("wood"),ot=G.p.length/3,nt=0,j=new r(1,0,0);for(let it=0;it<B.length;it++){let ft=B[it],Nt=Y[it];if(Ee&&E===3&&it===B.length-1&&Nt<.036){let w=G.p.length/3;Z(G,ft,ft.clone().sub(B[it-1]).normalize(),W,.5,nt*.37+ft.distanceTo(B[it-1])*.37);for(let $=0;$<E;$++)G.ix.push(w-4+$,w-3+$,w);break}it&&(nt+=ft.distanceTo(B[it-1]));let Lt=B[Math.min(B.length-1,it+1)].clone().sub(B[Math.max(0,it-1)]).normalize(),D=new r().crossVectors(Lt,j).normalize();j.crossVectors(D,Lt).normalize();for(let w=0;w<=E;w++){let $=w*o/E,gt=j.clone().multiplyScalar(Math.cos($)).addScaledVector(D,Math.sin($));if(Z(G,ft.clone().addScaledVector(gt,Nt),gt,W,w/E,nt*.37,it===0?.59:1),it&&w){let Tt=ot+it*(E+1)+w;G.ix.push(Tt-E-2,Tt-E-1,Tt,Tt-E-2,Tt,Tt-1)}}}}function at(B,Y,E,W,G,ot,nt,j,it=0){Ee&&(it=0);let ft=K(B),Nt=ft.p.length/3,Lt=f(E,W*.5,0),D=f(E+Math.PI*.5,Math.cos(ot)*G*.5,Math.sin(ot)*G*.5);for(let $=0;$<4;$++){let gt=$===0||$===3?-1:1,Tt=$<2?-1:1,bt=j.clone().addScaledVector(Lt,.42*gt/W).addScaledVector(D,.56*Tt/G).normalize();Z(ft,Y.clone().addScaledVector(Lt,gt).addScaledVector(D,Tt),bt,nt,(gt+1)/2,(Tt+1)/2,Tt===1?1:.74)}let w=Nt;if(it){Z(ft,Y.clone().addScaledVector(j,it),j,nt,.5,.5);for(let $=0;$<4;$++)ft.ix.push(w+$,w+($+1)%4,w+4)}else ft.ix.push(w,w+1,w+2,w,w+2,w+3)}let _t=[16709874,15392458,12178138,13490385,15982295,12695978,15784408,14149081,15330779],dt=()=>new ue(h(_t));function Ht(B,Y){let E=new ue(h([14868941,14207156,12564662,16711147])),W=Y*c(.34,.57),G=Y*c(.017,.029),ot=l()*o,nt=B.clone().add(f(ot,G*.47,Y*.14)),j=B.clone().add(f(ot,G*1.65,Y*.33)),it=B.clone().add(f(ot,Y*.095,Y*.64)),ft=it.clone().add(f(ot+.72,Y*.04,Y*.21));q([B,nt,j,it,ft],[G*1.55,G*1.05,G*.93,G*.46,G*.15],8,E);for(let D=0;D<4;D++){let w=D*1.57+l();q([B.clone().add(f(w,G*3.4,.04)),B.clone().add(f(w,G*1.4,.5)),nt],[G*.37,G*.78,G*.6],4,E)}let Nt=dt(),Lt=c(.67,1.14);for(let D=0;D<8;D++){let w=D*2.39996+ot+c(-.3,.3),$=D/8,gt=j.clone().lerp(it,$),Tt=gt.clone().add(f(w,W*(.25-.095*$),Y*c(.085,.18))),bt=Tt.clone().add(f(w+.38,W*(.39-.29*$),Y*c(.055,.14)*Lt)),Xt=bt.clone().add(f(w-.22,W*.16,Y*c(.074,.179)*Lt));Ee?q([gt,Tt,Xt],[G*(.58-.21*$),G*.32,G*.065],5,E):q([gt,Tt,bt,Xt],[G*(.58-.21*$),G*.32,G*.16,G*.065],5,E);let zt=Tt.clone().add(f(w-.77,W*.48,Y*.17));q([Tt,zt],[G*.19,G*.042],4,E);for(let Vt=0;Vt<11;Vt++){let kt=w+Vt*2.39996,Ut=f(kt,c(.42,.91),c(.48,1.35)).normalize(),qt=(Vt<4?zt:Vt<8?Xt:bt).clone().add(f(kt,W*.114,c(-.061,.081)*Y)),se=W*c(.42,.98),te=Nt.clone().multiplyScalar((.74+.5*$)*c(.77,1.29));at("canopy",qt,kt+Math.PI*.5,se,se*c(.64,1.14),c(.23,1.65),te,Ut,se*.158)}}return G}function Zt(B,Y){let E=l()*o,W=Y*c(.08,.21),G=[],ot=[];for(let it=0;it<=10;it++){let ft=it*.1;G.push(B.clone().add(f(E,W*ft*ft,Y*ft))),ot.push(.122+.089*(1-ft)+.12*Math.exp(-22*ft))}q(G,ot,7,new ue(14866619));let nt=G[10],j=K("coconut");for(let it=0;it<18;it++){let ft=it*2.4+E,Nt=it/18,Lt=c(2.8,4.7)*(.65+.38*Math.sin(Math.PI*Nt)),D=(Nt-.5)*4.9,w=new ue(it<3?11833434:h(_t)),$=j.p.length/3,gt=Ee?5:7;for(let Tt=0;Tt<=gt;Tt++){let bt=Tt/gt,Xt=nt.clone().add(f(ft,bt*Lt*.86,bt*D+3.72*bt*(1-bt)));for(let zt=0;zt<3;zt++){let Vt=Xt.clone().add(f(ft+Math.PI*.5,(zt-1)*.79,zt===1?0:-.51)),kt=f(ft,1.45*bt-.78,.86).add(f(ft+Math.PI*.5,(zt-1)*.78,0)).normalize();if(Z(j,Vt,kt,w,zt*.5,bt,.78+.2*bt),Tt&&zt){let Ut=$+Tt*3+zt;j.ix.push(Ut-4,Ut-3,Ut,Ut-4,Ut,Ut-1)}}}}return .23}function Kt(B,Y){let E=l()*o,W=Y*c(.74,1.48),G=dt().multiplyScalar(c(.64,1.11));if(B.z<-144&&B.z>-430&&B.x>-66&&B.x<246||B.z<-89&&Math.abs(B.x-14)<7||B.z<-102&&B.x>133&&B.x<184)return;let ot=B.clone().addScaledVector(u,Y*.5);for(let nt=0;nt<2;nt++)at("horizon",ot,E+Math.PI*.5*nt,W,Y,Math.PI*.5,G,u);at("canopy",ot.clone().addScaledVector(u,.12*Y),E,W*.74,W*.71,.23,G,u,Y*.16)}let $t=new Map,Mt=0;function pt(B,Y,E){return B*B+Y*Y<(21+E)*(21+E)||Math.abs(B)<31+E&&Y>11-E&&Y<56+E||Y>=55&&Y<=165&&Math.abs(B)<4.5+E||Y>99-E&&Y<125+E||Y>77-E&&Y<91+E&&B>0&&B<13+E||Y>55&&Y<61+E&&Math.abs(B)<37+E||Math.abs(B)>32&&Math.abs(B)<38&&Y>30-E&&Y<38+E||Math.abs(B)<190&&Math.abs(Y)<205&&n(B,Y,E)?!1:Number.isFinite(e(B,Y))}function Bt(B,Y,E,W=!1,G=4.2){if(Y>70&&Y<94&&B>12.7&&B<24.5||!pt(B,Y,.78))return!1;let ot=Math.floor(B/10),nt=Math.floor(Y/10);for(let Nt=ot-1;Nt<=ot+1;Nt++)for(let Lt=nt-1;Lt<=nt+1;Lt++){let D=$t.get(Nt*256+Lt);if(D&&D.some(w=>(w.x-B)**2+(w.z-Y)**2<G**2))return!1}let j=new r(B,e(B,Y)-.27,Y),it=Math.abs(B)<88&&Y>-94&&Y<175;H=(it?"local":"belt")+(B<0?"W":"E")+(Y<36?"N":"S"),pi&&it&&(H+=Y<0?"back":Y>72?"approach":"court");let ft=ot*256+nt;if($t.has(ft)||$t.set(ft,[]),$t.get(ft).push(j),Mt++,it){let Nt=W?Zt(j,E):Ht(j,E);s(B,Y,Nt+.04)}else Kt(j,E);return!0}for(let[B,Y,E,W]of[[-27,-3,16],[26,2,14],[21,-17,18],[-17,-19,16],[12,-24,13],[-7,-27,15],[5,-33,17],[-33,13,12],[33,14,14],[34,28,11,1],[-34,42,13],[-8,92,15],[9,93,12],[-11,74,14],[11,71,13],[-6,65,10],[10,130,13],[13,136,12,1],[-10,147,15]])Bt(B,Y,E,W);for(let B of[-1,1]){for(let[Y,E,W,G]of[[9,64,14],[15,67,16],[22,65,12,1],[29,69,15],[25,74,10],[16,73,9,1],[31,80,11],[28,84,14],[36,92,15],[17,96,10,1],[22,95,13]])Bt(Y*B,E,W,G,3.85);for(let Y=0;Y<15;Y++)Bt(B*c(8,57),c(128,151),c(5.1,13),Y%6===2,3.2)}for(let B=0;B<610;B++){let Y=c(-84,84),E=c(-88,170);if(!(E>55&&E<88&&Math.abs(Y)<30&&l()<.72)&&Bt(Y,E,c(5,16),l()<.092,c(3.9,7.8))&&Mt>=194)break}for(let B=0;B<(Ee?7e3:11300);B++){let Y=c(-345,345),E=c(-342,353);if(Math.abs(Y)<88&&E>-94&&E<175||Y*Y+E*E>348*348)continue;let W=Math.sin(Y*.046+E*.013)+Math.cos(E*.077-Y*.047);W+l()<-1.18||Bt(Y,E,c(5,17)+W*1.4,!1,3.25)}let Yt=()=>new ue(h([15326138,13819592,15722673,14272415,15002032]));for(let B=0;B<(Ee?1025:2050);B++){let Y=c(-79,79),E=c(-79,164);if(!pt(Y,E,.72))continue;H="herbs"+(Y<0?"W":"E")+(E<36?"N":"S");let W=l()<.18,G=W?c(.83,2.73):c(.28,.89),ot=W?dt():Yt(),nt=W?8:5;for(let j=0;j<nt;j++){let it=c(0,o),ft=W?G*.63:2.9,Nt=Y+Math.cos(it)*l()*ft,Lt=E+Math.sin(it)*l()*ft;if(!pt(Nt,Lt,.32))continue;let D=G*c(.46,1.12),w=new r(Nt,e(Nt,Lt)+D*.338-.02,Lt),$=ot.clone().multiplyScalar(c(.66,1.15));at(W?"canopy":"meadow",w,it,D*(W?1.21:1.82),D,c(.92,1.89),$,u,W?D*.19:0),at(W?"canopy":"meadow",w,it+1.57,D*(W?.93:1.49),D,c(.93,1.71),$,u)}}let ut=0;for(let[B,Y]of v){let E=new Ce;E.setAttribute("position",new ce(Y.p,3)),E.setAttribute("normal",new ce(Y.n,3)),E.setAttribute("color",new ce(Y.c,3)),E.setAttribute("uv",new ce(Y.uv,2)),E.setIndex(Y.ix),E.computeBoundingSphere();let W=new Ne(E,X[Y.type]);W.name="Gardens "+B,W.castShadow=B.startsWith("local"),W.receiveShadow=!B.startsWith("belt"),t.add(W),ut+=Y.ix.length/3}return{trees:Mt,triangles:ut,draws:v.size}}function Bg(i){let{scene:t,blockCircle:e,blockBox:n,texture:s,batch:r}=i,o=Math.PI,a=2*o,l=.9,c=7.1,h=new en;h.name="Cathedral sanctuary",t.add(h);let f=i.random(830731),u=(A,V,xt)=>new rt(A,V,xt);function d(A,V=null,xt=.65,J=0){return new Pn({color:A,map:V,roughness:xt,metalness:J})}let p=d(16776698,s("wall",1,1),.54),y=d(16184557,null,.28),g=d(5420258,null,.39),m=d(13096925,s("marble",6,2),.39),C=d(12502473,null,.35,.25),x=d(11834460,null,.6,.26),b=d(15906889,null,.31,.29),R=d(7815979,null,.58,.17),_=d(5057052),v=d(2565415),I=d(9707822,null,.41),T=d(6917037),M=d(15325625,null,.56),L=new $n({color:16775649}),F=new Kn,k=new _i(1,10,7),X=new Map;function H(A,V,xt,J,et,st){let Et=new Ne(V,xt);return Et.position.set(J,et,st),A.add(Et),Et.receiveShadow=!0,Et}function K(A,V,xt,J,et=0){let st=new en;return st.position.set(V,xt,J),st.rotation.y=et,A.add(st),st}function Z(A,V,xt,J,et,st,Et,Wt){let le=H(A,F,V,xt,J,et);return le.scale.set(st,Et,Wt),le}function q(A,V,xt,J,et,st,Et,Wt){let le=H(A,k,V,xt,J,et);return le.scale.set(st,Et,Wt),le}function at(A,V,xt,J,et,st,Et,Wt=20,le=1){let ve=Wt+":"+le;X.has(ve)||X.set(ve,new Vn(le,1,1,Wt));let _e=H(A,X.get(ve),V,xt,J,et);return _e.scale.set(st,Et,st),_e}function _t(A,V,xt,J,et,st=6,Et=1){let Wt=J.clone().sub(xt),le=xt.clone().lerp(J,.5),ve=at(A,V,le.x,le.y,le.z,et,Wt.length(),st,Et);return ve.quaternion.setFromUnitVectors(u(0,1,0),Wt.normalize()),ve}function dt(A,V,xt,J,et,st,Et=20){return H(A,new hr(st.map(([Wt,le])=>new Jt(Wt,le)),Et),V,xt,J,et)}function Ht(A,V,xt){let J=document.createElement("canvas");J.width=A,J.height=V,xt(J.getContext("2d"),A,V);let et=new jn(J);return et.colorSpace=Je,et.anisotropy=4,et}let Zt=Ht(128,128,A=>{let V=A.createRadialGradient(64,64,0,64,64,64);V.addColorStop(0,"rgba(0,0,0,.68)"),V.addColorStop(.27,"rgba(0,0,0,.54)"),V.addColorStop(.48,"rgba(0,0,0,.17)"),V.addColorStop(1,"rgba(0,0,0,0)"),A.fillStyle=V,A.fillRect(0,0,128,128)}),Kt=new $n({transparent:!0,map:Zt,depthWrite:!1}),$t=new sn;function Mt(A,V,xt,J=xt,et=l+.009){let st=H(h,$t,Kt,A,et,V);st.scale.set(xt,J,1),st.rotation.x=-o/2,st.renderOrder=1}if(i.sanctuaryFloor){let A=i.sanctuaryFloor,V=A.map.image,xt=Ht(1024,1024,(J,et,st)=>{J.fillStyle="#727a81",J.fillRect(0,0,et,st);for(let Et=-1;Et<12;Et++)for(let Wt=-1;Wt<12;Wt++){let le=(Et+Wt+4)%4;if(le===1||le===3)continue;let ve=le===2,_e=et/12,Te=Et*_e,tn=Wt*_e;J.save(),J.translate(Te,tn),ve&&(J.translate(_e,0),J.rotate(o*.5)),J.beginPath(),J.rect(.51,.51,2*_e-1,_e-1),J.clip();let Be=99+f()*88;J.fillStyle="rgb("+Be+","+(Be+3)+","+(Be+8)+")",J.fillRect(0,0,2*_e,_e),J.globalAlpha=.32,J.drawImage(V,f()*640,f()*822,315,153,0,0,2*_e,_e);for(let An=0;An<27;An++){let Ze=f()*_e*1.5-_e*.3,xn=f()*_e*.6;J.strokeStyle=An%4?"#3c4c57":"#fffefa",J.lineWidth=.35+f()*1.7,J.globalAlpha=.023+f()*.09,J.beginPath(),J.moveTo(Ze,0);for(let wn=1;wn<=16;wn++)J.lineTo(Ze+xn*wn/16+Math.sin(wn*.85)*1.2+f()*3,wn*_e/16);J.stroke()}J.restore()}});xt.wrapS=xt.wrapT=zn,xt.anisotropy=8,A.map=xt,A.color.set(16775922),A.roughness=.32,A.onBeforeCompile=J=>{J.vertexShader=`varying vec3 floorPt;
`+J.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 floorPt=(modelMatrix*vec4(position,1.)).xyz;`),J.fragmentShader=`varying vec3 floorPt;
`+J.fragmentShader.replace("#include <opaque_fragment>",`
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
        #include <opaque_fragment>`)}}let pt=d(16777215,Ht(1024,640,(A,V,xt)=>{A.fillStyle="#aa9b83",A.fillRect(0,0,V,xt);for(let et=0;et<20;et++)for(let st=0;st<32;st++){let Et=162+f()*36,Wt=f()*8;A.fillStyle="rgb("+Et+","+(Et-14-Wt)+","+(Et-40-Wt)+")",A.fillRect(st*32,et*32,31.6,31.6),A.globalAlpha=.16,A.drawImage(s("marble").image,f()*825,f()*820,152,146,st*32,et*32,31.6,31.6),A.globalAlpha=1}let J=A.createRadialGradient(V/2,xt*.48,80,V/2,xt*.48,V*.58);J.addColorStop(0,"rgba(255,217,121,.08)"),J.addColorStop(.86,"rgba(63,35,13,.11)"),J.addColorStop(1,"rgba(39,23,11,.3)"),A.fillStyle=J,A.fillRect(0,0,V,xt);for(let et=0;et<21e3;et++)A.fillStyle=f()<.5?"rgba(255,250,233,.082)":"rgba(60,52,30,.085)",A.fillRect(f()*V,f()*xt,f()*4,f()*3)}),.33),Bt=Ht(512,512,(A,V,xt)=>{let J=A.createLinearGradient(0,0,0,xt);J.addColorStop(0,"#277ab9"),J.addColorStop(.31,"#4fb7e3"),J.addColorStop(.88,"#1e5b86"),J.addColorStop(1,"#124974"),A.fillStyle=J,A.fillRect(0,0,V,xt);let et=document.createElement("canvas");et.width=96,et.height=96;let st=et.getContext("2d"),Et=st.createRadialGradient(48,48,0,48,48,48);Et.addColorStop(0,"rgba(241,253,255,.133)"),Et.addColorStop(.6,"rgba(233,254,255,.057)"),Et.addColorStop(1,"rgba(243,255,255,0)"),st.fillStyle=Et,st.fillRect(0,0,96,96);for(let Wt=0;Wt<48;Wt++){let le=f()*V,ve=f()*xt;for(let _e=0;_e<42;_e++)A.drawImage(et,le+f()*120-80,ve+f()*64-48,f()*48+22,f()*28+21)}}),Yt=d(16777215,Bt);Yt.emissiveMap=Bt,Yt.emissive=new ue(7056082);let ut=Ht(256,256,(A,V,xt)=>{A.fillStyle="#c8c4bc",A.fillRect(0,0,V,xt);for(let J=0;J<4;J++)for(let et=0;et<4;et++){let st=229+12*f();A.fillStyle="rgb("+st+","+st+","+(st-2)+")",A.fillRect(J*64,et*64,63,63)}});ut.wrapS=ut.wrapT=zn,ut.repeat.set(13,13);let B=d(16776954,ut,.57),Y=H(h,new ur(2.27,16.05,96),B,0,7.045,0);Y.rotation.x=o/2;for(let A of[15.65]){let V=H(h,new Ge(A,.063,6,96),A>12?g:y,0,7.01,0);V.rotation.x=o/2}function E(A,V,xt,J){let et=new Qn;et.moveTo(-V,-V),et.lineTo(V,-V),et.lineTo(V,V),et.lineTo(-V,V),et.closePath();let st=new vs;st.absarc(0,0,2.29,0,a,!0),et.holes.push(st);let Et=new fi(et,{depth:J,curveSegments:36,bevelEnabled:!1});H(h,Et,xt,0,A,0).rotation.x=-o/2}E(5.79,4.85,y,.68),E(6.47,4.91,g,.115),E(6.585,4.82,y,.33);for(let A of[-1,1])for(let V=0;V<2;V++)for(let xt of[6.605,6.91])Z(h,v,V?0:A*4.826,xt,V?A*4.826:0,V?9.676:.06,.051,V?.06:9.676);E(6.915,4.91,g,.128),H(h,new Vn(2.276,2.276,1.29,72,1,!0),Yt,0,6.44,0),Yt.side=ke,H(h,new zi(2.289,72),Yt,0,7.065,0).rotation.x=o/2;for(let A of[-1,1]){for(let V of[6.48,6.97])Z(h,y,9.24*A,V,0,.067,.055,16.05);for(let V=0;V<20;V++){let xt=.8*V-8;_t(h,y,u(9.24*A,V%2?6.97:6.48,xt),u(9.24*A,V%2?6.48:6.97,xt+.8),.027)}for(let V of[-5.6,-1.8,2,5.8]){for(let xt of[-.66,.66])at(h,C,9.24*A,6.29,V+xt,.011,.4,5);Z(h,C,9.24*A,6.075,V,.102,.065,1.65),Z(h,L,9.24*A,6.037,V,.069,.028,1.59)}}function W(A,V,xt,J){let et=K(h,A,V,xt,J);Z(et,y,0,-.21,-.135,.09,.41,.115),et.scale.setScalar(1.24);for(let st=0;st<3;st++)at(et,C,0,-.26-.044*st,-.076,.014,.024,7).rotation.x=o/2;at(et,y,0,0,.014,.081,.217,16).rotation.x=o/2;for(let st=0;st<3;st++){let Et=st*a/3;q(et,g,.112*Math.cos(Et),.112*Math.sin(Et),.121,.123,.052,.019).rotation.z=Et+.27}for(let st of[.24,.214,.179,.144,.112])H(et,new Ge(st,.006,4,24),C,0,0,.173);for(let st=0;st<16;st++)_t(et,C,u(0,0,.191),u(.24*Math.cos(st*o/8),.24*Math.sin(st*o/8),.17),.0034,4);q(et,y,0,0,.187,.066,.066,.02)}function G(A,V,xt,J,et=!1){let st=xt-l;if(et||at(h,p,A,l+st/2,V,J,st,24),at(h,g,A,l+.085,V,J+.019,.17,24),et&&(Z(h,g,A,l+.065,V,1.24,.13,1.24),dt(h,y,A,l,V,[[J+.12,.123],[J+.13,.19],[J+.05,.24],[J,.27],[J+.024,st*.52],[J,st-.68],[J+.05,st-.44],[J+.17,st-.16],[J+.2,st-.11],[J+.18,st-.04],[J+.12,st]],28),at(h,g,A,xt-.037,V,J+.15,.073,28)),et){dt(h,y,A,xt-.24,V,[[J+.18,.048],[J+.229,.068],[J+.25,.111],[J+.25,.18],[J+.227,.221]],32),at(h,g,A,xt-.012,V,J+.211,.067,28);for(let Et of[.2,.235])at(h,g,A,l+Et,V,J+.129,.033,28)}else at(h,y,A,xt-.069,V,J+.017,.137,24);Mt(A,V,J*7.5),e(A,V,J+(et?.16:.01))}for(let A of[-1,1]){for(let V of[-4.08,4.08]){let xt=A*4.25;G(xt,V,5.8,.26),W(xt-A*.379,3.96,V,-A*o/2)}for(let V of[-7.55,.4,7.52])G(9.24*A,V,7.12,.24),W(8.891*A,3.97,V,-A*o/2)}for(let A of[-1,1])G(A*3.43,10.42,4.94,.465,!0),W(3.43*A-A*.41,4.06,10.73,-A*.99);Z(h,y,0,5.12,11.4,14.5,.43,4.9);for(let A of[4.92,5.3])Z(h,g,0,A,8.924,14.55,.066,.12);for(let A of[5.37,6.47])Z(h,g,0,A,9.04,14.41,.07,.085);for(let A=0;A<=64;A++)Z(h,g,A*.224-7.17,5.91,9.04,.024,1.09,.026);for(let A of[-1,1])Z(h,y,0,4.816,11.44+A*1.94,13.88,.197,.155),Z(h,g,0,4.722,11.44+A*1.94,13.9,.043,.174),Z(h,g,0,4.892,11.44+A*1.837,13.9,.022,.087),Z(h,y,A*6.86,4.816,11.44,.141,.197,3.91),Z(h,g,A*6.86,4.722,11.44,.164,.043,3.91);for(let A=-3;A<=3;A++)for(let V of[10.07,12.88])at(h,C,A*2,4.889,V,.099,.031,14),at(h,L,A*2,4.872,V,.075,.012,14);let ot=d(16777215,Ht(256,160,(A,V,xt)=>{A.fillStyle="#f9f8ee",A.fillRect(0,0,V,xt),A.fillStyle="#242838",A.textAlign="center",A.font="bold 38px serif",A.fillText("DONATION",128,67),A.fillText("BOX",128,111)}));for(let A of[-1,1]){let V=3.43*A,xt=11.36;for(let J of[-.29,.29])for(let et of[-.173,.173])at(h,C,V+J,1.2,xt+et,.013,.6,5);Z(h,y,V,1.67,xt,.626,.407,.399),Z(h,C,V,1.88,xt,.644,.026,.405),Z(h,v,V,1.896,xt,.193,.007,.024),Z(h,C,V,1.865,xt+.208,.047,.104,.021),Z(h,x,V,1.828,xt+.226,.038,.043,.018);for(let J of[-.29,.29])_t(h,C,u(V+J,1.17,xt+.177),u(V+J*.61,1.47,xt+.177),.01);if(A<0)for(let J=0;J<4;J++){let et=H(h,new Ge(.165,.012,5,23),I,V,1.907+.017*J,xt+.005*J);et.rotation.x=o*.5,et.scale.y=.58}H(h,new sn(.585,.353),ot,V,1.678,xt+.201),Mt(V,xt,1.33,.96),n(V,xt,.66,.42)}let nt=K(h,0,0,-13.19);for(let A=0;A<3;A++){let V=4.97-A*.33;H(nt,new Vn(V,V,.16,54,1,!1,-o/2,o),m,0,.98+.16*A,0)}e(0,-13.19,4.97),n(0,-13.48,9.87,.57),Z(nt,pt,0,4,-.26,9.88,6.17,.37);for(let A of[-1,1]){G(A*4.88,-13.2,7.1,.405);for(let V of[6.62,7])at(nt,g,A*4.88,V,0,.459,.094,24)}{let A=new Qn;A.moveTo(-4.87,6.12),A.lineTo(-3.42,6.12),A.bezierCurveTo(-2.85,7.35,2.85,7.35,3.42,6.12),A.lineTo(4.87,6.12),A.lineTo(4.87,7.06),A.lineTo(-4.87,7.06),A.closePath(),H(nt,new fi(A,{depth:.209,bevelEnabled:!1}),p,0,0,-.069);let V=new cr(u(-3.42,6.12,.14),u(-2.85,7.35,.14),u(2.85,7.35,.14),u(3.42,6.12,.14));H(nt,new io(V,24,.034,6,!1),g,0,0,0);let xt=Ht(512,88,(J,et,st)=>{let Et=J.createLinearGradient(0,0,0,st);Et.addColorStop(0,"#143344"),Et.addColorStop(.6,"#35566a"),Et.addColorStop(1,"#537080"),J.fillStyle=Et,J.fillRect(0,0,et,st),J.translate(et/2,st*.58),J.scale(1,.71);let Wt=J.createRadialGradient(0,0,5,0,0,70);Wt.addColorStop(0,"#030e19df"),Wt.addColorStop(.58,"#030e198f"),Wt.addColorStop(1,"#030e1900"),J.fillStyle=Wt,J.fillRect(-78,-85,156,170)});Z(nt,d(16777215,xt),0,6.571,-.058,6.849,.9,.026)}function j(A,V,xt){let J=new Qn;J.moveTo(0,-1.15),J.bezierCurveTo(-.28,-.8,-1.03,-.07,-1.03,.48),J.bezierCurveTo(-1.03,1.11,-.35,1.23,0,.78),J.bezierCurveTo(.35,1.23,1.03,1.11,1.03,.48),J.bezierCurveTo(1.03,-.07,.28,-.8,0,-1.15);let et=new fi(J,{depth:.055,curveSegments:15,bevelEnabled:!0,bevelSize:.022,bevelThickness:.016,bevelSegments:1}),st=et.getAttribute("uv");for(let Wt=0;Wt<st.count;Wt++)st.setXY(Wt,.5+st.getX(Wt)*.46,.5+st.getY(Wt)*.427);H(nt,et,xt,0,4.53,V).scale.set(A,A,1)}j(1.469,-.017,I),j(1.184,.068,Yt);let it=10445384,ft=d(it,null,.48),Nt=d(8589346,null,.45),Lt=d(16171605,null,.27,.39),D=d(11958826,null,.36,.32),w=d(16768672,null,.28,.21),$=d(4794912),gt=d(3153955,null,.41,.31);function Tt(A,V,xt,J=18,et=0,st=!1){let Et=[],Wt=[];for(let[ve,[_e,Te,tn,Be=0,An=0]]of xt.entries())for(let Ze=0;Ze<J;Ze++){let xn=Ze*a/J,wn=1+et*(Math.sin(10*xn+_e*5)+.33*Math.sin(17*xn-_e*6)),Nn=Te*Math.sin(xn)*wn,Yn=tn*Math.cos(xn)*wn;if(st&&Yn>0){let cs=Math.exp(-(((Math.abs(Nn)-.071)/.062)**2)-((_e-.329)/.063)**2),To=Math.exp(-(((Math.abs(Nn)-.054)/.044)**2)-((_e-.18)/.087)**2);Yn+=Math.pow(Math.cos(xn),.4)*(.019*cs+.0043*Math.cos(115*_e-34*Math.abs(Nn))*To)}Et.push(Be+Nn,_e,An+Yn);let Fn=ve*J+Ze,oi=ve*J+(Ze+1)%J;ve&&Wt.push(Fn-J,oi-J,Fn,Fn,oi-J,oi)}let le=new Ce;return le.setIndex(Wt),le.setAttribute("position",new ce(Et,3)),le.computeVertexNormals(),H(A,le,V,0,0,0)}function bt(A,V,xt,J,et){let st=xt.clone().sub(V);dt(A,ft,V.x,V.y,V.z,et.map(([Wt,le])=>[J*le,st.length()*Wt]),10).quaternion.setFromUnitVectors(u(0,1,0),st.normalize())}function Xt(A,V){let xt=V?.01:0;Tt(A,ft,[[-.169,.098,.064,.001,.148],[-.135,.119,.083,.006,.143],[-.061,.105,.075,.012,.139],[.036,.092,.073,.009,.132],[.115,.099,.08,.006,.133],[.144,.106,.084,.006,.132],[.172,.113,.086,.005,.132],[.197,.124,.088,.004,.132],[.221,.135,.093,.003,.132],[.248,.142,.098,.003,.132],[.275,.149,.098,.003,.132],[.312,.155,.096,.003,.133],[.344,.157,.091,.002,.138],[.394,.163,.086,0,.135],[.43,.14,.07,0,.134],[.46,.069,.048,-.004,.144],[.507,.046,.04,-.011,.154]],30,0,!0);for(let et of[-1,1]){let st=u(et*.133,.398,.13),Et=V?u(et*.183,.115,.154):u(et*.414,.449,.114),Wt=V?u(et*.066,.086+et*.035,.228):u(et*.635,.55,.073),le=V?u(et*.02,.089+et*.039,.231):u(et*.678,.559,.071);q(A,ft,et*.141,.397,.129,.056,.046,.051),bt(A,st,Et,.049,[[0,.94],[.24,1],[.52,.934],[.85,.669],[1,.71]]),q(A,ft,...Et.toArray(),.032,.033,.03),bt(A,Et,Wt,.04,[[0,.76],[.21,1],[.4,.92],[.71,.704],[1,.545]]),q(A,ft,...le.toArray(),.05,.031,.02).rotation.z=et*(V?-.17:.19);for(let Be=0;Be<4;Be++){let An=(Be-1.5)*.0125,Ze=u(le.x+et*(V?-.024:.024),le.y+An,le.z),xn=u(Ze.x+et*(V?-.048:.055)*(1-.11*Math.abs(Be-2)),Ze.y+(V?.009:.018)+.17*An,le.z-.006);_t(A,ft,Ze,xn,.0079,6,.83),q(A,ft,...xn.toArray(),.0065,.0065,.0065)}_t(A,ft,le.clone().add(u(0,.017,0)),le.clone().add(u(et*(V?-.024:.022),.057,.004)),.012,7,.65),V||(at(A,gt,le.x,le.y,le.z+.022,.012,.023,8).rotation.x=o*.5);let ve=u(et*.066,-.173,.143),_e=u(et*.047+.021,-.463,.156+(V?0:.061+et*.017)),Te=V?u(et*.04,-.781,.127):u(-.009+et*.014,-.782,.092+et*.024);bt(A,ve,_e,.071,[[0,1.04],[.32,1.01],[.72,.783],[.958,.608],[1,.613]]),q(A,ft,..._e.toArray(),.045,.048,.047),bt(A,_e,Te,.055,[[0,.8],[.18,.937],[.35,1],[.71,.627],[.93,.455],[1,.478]]);let tn=K(A,...Te.toArray(),et*(V?.17:.083));tn.rotation.x=V?.16:.796,q(tn,ft,0,-.005,.018,.034,.036,.061),q(tn,ft,0,-.021,.083,.04,.024,.055);for(let Be=0;Be<5;Be++)q(tn,ft,et*(-.026+.014*Be),-.024,.133-Be*.004,.0093-Be*83e-5,.011,.019-Be*.001);!V&&et>0&&at(tn,gt,0,-.001,.072,.011,.023,8)}let J=K(A,V?-.013:-.038,.536+xt,V?.141:.198);if(J.rotation.set(V?.12:.48,V?-.24:-.21,V?.034:.34),Rg(J,{x:0,y:0,z:0,height:1.536,skin:it,hair:3152921,hairStyle:"long",beard:"short",closed:!0}),!V){for(let et=0;et<3;et++){let st=H(J,new Ge(.097,.004,5,24),$,0,.041+et*.006,0);st.rotation.set(o/2+.073*et,0,.26*et),st.scale.y=1.12}for(let et=0;et<16;et++){let st=et*a/16;_t(J,$,u(.095*Math.sin(st),.047,.107*Math.cos(st)),u(.109*Math.sin(st-.1),.047+.016*(et%2?1:-1),.123*Math.cos(st-.1)),.0035,4,.01)}}if(V){Tt(A,Nt,[[-.765,.037,.05,0,.13],[-.742,.119,.084,0,.13],[-.524,.139,.108,0,.138],[-.179,.145,.119,0,.139],[-.036,.129,.105,.005,.147],[-.017,.108,.082,.003,.141]],40,.057);for(let et of[-.726,-.701,-.052])Tt(A,x,[[et,.127,et<-.5?.093:.108,0,et<-.5?.13:.145],[et+.011,.126,et<-.5?.093:.108,0,et<-.5?.13:.145]],40,.052);for(let et=0;et<5;et++){let st=K(A,0,-.127-.119*et,.254-et*.005);for(let Et=0;Et<4;Et++)q(st,Lt,.018*Math.sin(Et*o*.5),.021*Math.cos(Et*o*.5),-.007,.011,.018,.014).rotation.z=-Et*o*.5}}else{Tt(A,Nt,[[-.257,.137,.112,0,.15],[-.228,.143,.106,0,.148],[-.153,.135,.115,.003,.142],[-.067,.124,.096,.006,.14],[-.037,.115,.082,.01,.137]],40,.052);for(let et of[-.251,-.057,-.036]){let st=et<-.2;Tt(A,st?D:Lt,[[et,st?.145:.124,st?.114:.099,.005,.15],[et+.012,st?.146:.123,st?.114:.099,.005,.15]],40,.044)}for(let et=-3;et<=3;et++){let st=et*.397,Et=K(A,.143*Math.sin(st),-.132+.025*(et%2),.15+.112*Math.cos(st),st);for(let Wt=0;Wt<4;Wt++){let le=Wt*o*.5;q(Et,D,.014*Math.sin(le),.022*Math.cos(le),0,.008,.017,.005).rotation.z=-le}q(Et,w,0,0,.006,.011,.011,.005)}q(A,Lt,.084,-.043,.227,.039,.026,.014).rotation.z=-.29,_t(A,D,u(.098,-.046,.231),u(.147,-.172,.206),.014,8,.641)}}let zt=K(nt,0,4.54,.208);Z(zt,_,0,-.149,0,.132,1.67,.082),Z(zt,_,0,.564,0,1.61,.121,.086),Tt(zt,$,[[-1.291,.094,.053,0,-.011],[-1.173,.207,.081,-.011,-.002],[-1.002,.353,.092,0,-.003],[-.943,.326,.101,.014,.013],[-.904,.204,.107,.007,.005],[-.882,.063,.114,-.031,.003],[-.873,.003,.003,-.027,.023]],16,.065),Xt(zt,!1),Ig(nt);let Vt=K(nt,0,6.003,.24);Vt.scale.set(.757,.808,.808);let kt=d(16776694,null,.35);kt.emissive.set(6973273);for(let A of[-1,1]){q(Vt,y,A*.18,-.009,-.025,.157,.117,.052).rotation.z=A*.322;for(let V=0;V<9;V++){let xt=(8-V)*.024,J=u(A*(.144+xt),.027-xt*.286,-.026),et=u(A*(.164+1.89*xt),-.15+xt*2.06,.004),st=et.clone().sub(J),Et=et.clone().lerp(J,.55);q(Vt,V%2?kt:y,...Et.toArray(),.035,st.length()*.63,.024).quaternion.setFromUnitVectors(u(0,1,0),st.normalize())}for(let V=0;V<6;V++)q(Vt,kt,A*(.123+.045*V),-.026+.007*V*V,.031,.046,.098,.023).rotation.z=-A*(.21+.121*V)}for(let A=-3;A<=3;A++)q(Vt,kt,A*.031,-.225,-.01,.043,.142,.031).rotation.z=A*.168;q(Vt,kt,0,-.042,.047,.141,.195,.109),q(Vt,kt,0,.086,.125,.091,.092,.097);for(let A of[-1,1])q(Vt,$,A*.054,.101,.202,.009,.009,.008);_t(Vt,w,u(0,.066,.201),u(0,.043,.259),.026,7,.017);let Ut=K(nt,0,2.777,.303);Z(Ut,Lt,0,.182,0,.414,.361,.346),Z(Ut,D,0,.179,.174,.281,.274,.015),q(Ut,Lt,0,.34,0,.203,.149,.17),Z(Ut,x,0,.008,.01,.513,.058,.42),Z(Ut,w,0,.032,.01,.478,.025,.371);for(let A of[-1,1])dt(Ut,Lt,A*.151,0,.183,[[.033,.047],[.033,.073],[.021,.092],[.018,.265],[.031,.297],[.027,.321]],9),Z(Ut,w,0,.192+A*.119,.188,.251,.012,.013);q(Ut,w,0,.201,.193,.041,.041,.008);for(let A=0;A<12;A++){let V=A*o/6;_t(Ut,Lt,u(.047*Math.sin(V),.201+.047*Math.cos(V),.194),u(.091*Math.sin(V),.201+.091*Math.cos(V),.194),.005,4,.18)}let qt=H(Ut,new Ge(.146,.013,6,18,o),w,0,.322,.139);qt.scale.y=.728;function se(A,V,xt,J,et,st,Et,Wt,le){let ve=K(A,V,0,xt);Z(ve,y,0,Et-.024,0,J,.048,et);for(let _e=0;_e<4;_e++){let Te=_e%2?et:J,tn=_e%2?J:et,Be=4*Math.ceil(Te*8),An=K(ve,0,0,0,_e*o*.5),Ze=[],xn=[],wn=[];for(let Yn=0;Yn<6;Yn++){let Fn=[0,.003,.49,.83,.832,1][Yn];for(let oi=0;oi<=Be;oi++){let cs=oi/Be,To=Math.sin(1.57*oi+Fn)*.69+.31*Math.sin(3.85*oi-Fn*1.92),ah=Fn*Fn*le,wf=(Te+2*ah)*(cs-.5),Ef=tn*.5+ah+Math.sin(cs*o)*le*(.17+.83*Fn)*To,Af=Et-(Et-st)*Fn+le*Fn*Fn*(.32*Math.sin(14*cs)+.24*Math.sin(28*cs+1));Ze.push(wf,Af,Ef);let Ic=1-.075*Fn+Math.sin(cs*o)*To*.075,Pc=new ue(Yn>3?Wt:16776440);wn.push(Ic*Pc.r,Ic*Pc.g,Ic*Pc.b);let Bs=Yn*(Be+1)+oi;oi&&Yn&&xn.push(Bs-1,Bs,Bs-1-Be,Bs-1,Bs-1-Be,Bs-2-Be)}}let Nn=new Ce;Nn.setIndex(xn),Nn.setAttribute("position",new ce(Ze,3)),Nn.setAttribute("color",new ce(wn,3)),Nn.computeVertexNormals(),H(An,Nn,te,0,0,0)}}let te=d(16777215,null,.84);te.vertexColors=!0,te.side=ke,Z(nt,p,0,1.908,1.596,3.199,1.045,1.17),se(nt,0,1.596,3.314,1.317,1.415,2.466,15855332,.025);for(let A of[-1,1]){let V=K(nt,A*1.743,1.38,1.781);dt(V,Lt,0,0,0,[[.113,0],[.115,.025],[.078,.047],[.024,.088],[.013,.259],[.023,.278],[.012,.314],[.012,.98],[.045,1.072],[.069,1.1],[.069,1.123]],10);for(let xt=0;xt<3;xt++)H(V,new Ge(.046,.008,4,14),x,A*.048,.37+xt*.203,0);at(V,y,0,1.21,0,.045,.214,12),at(V,Nt,0,1.242,0,.046,.053,12),q(V,L,0,1.353,0,.011,.033,.011)}let Q=K(nt,0,1.38,2.435);dt(Q,$,0,0,0,[[.076,0],[.08,.017],[.045,.034],[.051,.156],[.092,.24],[.081,.284]],12);let tt=d(3688233);for(let A=0;A<23;A++){let V=A*2.4,xt=.206*Math.sin(V)*Math.sqrt(A/23),J=.128*Math.cos(V),et=.592-.147*A/23;_t(Q,tt,u(0,.23,0),u(xt,et,J),.006,4),A%4===3?q(Q,tt,xt*1.19,et-.019,J,.033,.121,.022).rotation.z=-3*xt:(q(Q,A%3?I:D,xt,et,J,.049,.044,.042),q(Q,A%3?D:w,xt,et+.008,J+.036,.019,.018,.012))}Mt(0,-10.74,.46,.33,1.387);let P=K(nt,-3.003,1.38,1.1,.19);Z(P,Lt,0,.055,0,1.03,.11,.823),Z(P,Nt,0,.123,0,1.042,.063,.836);for(let A of[-1,1])for(let V of[-.31,.31])dt(P,Lt,.398*A,.149,V,[[.059,0],[.061,.039],[.036,.072],[.027,.146],[.051,.284],[.034,.346],[.061,.371],[.059,.472],[.042,.488],[.039,.697],[.065,.743]],10),q(P,Lt,.398*A,.891,V,.066,.059,.061);Z(P,Lt,0,.526,0,.855,.083,.657),Z(P,Nt,0,.615,0,.827,.105,.648),Z(P,Lt,0,1.053,-.296,.834,1.042,.13),Z(P,Nt,0,1.037,-.22,.653,.862,.071),q(P,Nt,0,1.415,-.221,.325,.195,.06);for(let A=0;A<13;A++){let V=A*o/12;q(P,Lt,.359*Math.cos(V),1.413+.201*Math.sin(V),-.226,.065,.053,.055)}for(let A of[-1,1]){Z(P,Lt,A*.398,.881,0,.08,.066,.72),q(P,Nt,A*.398,.921,.011,.047,.043,.239),at(P,Lt,A*.409,1.205,-.3,.039,1.042,12);for(let V=0;V<9;V++)q(P,D,A*.408,.826+V*.108,-.296,.058,.029,.058);q(P,Lt,A*.41,1.754,-.297,.058,.083,.058);for(let V=0;V<4;V++)q(P,Lt,A*(.061+.082*V),1.709-V*.029,-.302,.039,.13,.038).rotation.z=-A*(.357+V*.286)}q(P,Lt,0,1.734,-.286,.052,.139,.051);let ht=K(nt,-2.211,1.38,.429);Z(ht,p,0,.637,0,.613,1.256,.55),se(ht,0,0,.694,.606,.034,1.317,16775665,.045),Mt(-3.003,-12.09,1.92,1.73,1.389),Mt(0,-11.61,5.29,2.9,1.388);for(let A of[-1,1])for(let V=0;V<2;V++)Z(nt,g,4.37*A,1.305+V*.185,-.299,.927,.185,2.27-V*.386);{let A=K(h,6.95,l,-12.28,-.49);Z(A,_,0,1.96,-.75,.209,3.92,.146),Z(A,_,0,3.095,-.75,2.196,.213,.149),Z(A,R,0,1.963,-.674,.192,3.896,.011),Z(A,R,0,3.092,-.672,2.175,.197,.014);for(let st of[-1,1]){at(A,M,st*1.27,.747,.124,.029,1.492,9),q(A,M,st*1.27,1.509,.124,.042,.062,.042),Z(A,M,st*1.27,1.474,-.541,.039,.049,1.397);for(let Et=0;Et<7;Et++)at(A,M,st*1.27,.727,.111-Et*.216,.011,1.456,6)}for(let st of[.181,1.205,1.473])Z(A,M,0,st,.124,2.59,.039,.041);for(let st=-4;st<=4;st++)at(A,M,st*.281,.742,.124,.014,1.456,6);for(let st=-4;st<4;st++)for(let Et of[-1,1])for(let Wt of[-1,1]){let le=(st+.5)*.281;_t(A,M,u(le,.685+.516*Et,.13),u(le+Wt*.146,.684,.13),.009,5)}let V=K(A,.556,0,1.005);dt(V,D,0,0,0,[[.259,0],[.269,.052],[.227,.093],[.201,.112],[.171,.194],[.183,.21],[.129,.243]],20),dt(V,y,0,0,0,[[.129,.239],[.142,.305],[.152,.389],[.098,.535],[.119,.587]],24),at(V,Lt,0,.581,0,.138,.062,24),dt(V,y,0,0,0,[[.12,.606],[.23,.678],[.363,.799],[.398,.862],[.357,.896],[.317,.8],[.157,.725],[.022,.713]],30);let xt=H(V,new Ge(.388,.025,7,32),D,0,.873,0);xt.rotation.x=o/2,at(V,T,0,.783,0,.273,.012,30);let J=6.95+.556*Math.cos(.49)-1.005*Math.sin(.49),et=-12.28+1.005*Math.cos(.49)+.556*Math.sin(.49);e(J,et,.391),Mt(J,et,1.58),n(7.19,-12.73,2.62,1.405,-.49),at(A,R,0,5.478,-.019,.016,1.394,7),dt(A,D,0,4.507,-.019,[[.019,0],[.091,.079],[.052,.176],[.077,.249],[.03,.367]],12);for(let st=0;st<5;st++){let Et=K(A,0,4.676,-.019,st*a/5);_t(Et,x,u(0,0,0),u(.192,.114,0),.019),_t(Et,x,u(.192,.114,0),u(.287,.034,0),.019),dt(Et,M,.287,-.101,0,[[.096,0],[.089,.029],[.059,.128],[.031,.149]],10),q(Et,L,.287,-.104,0,.048,.037,.048)}}{let A=K(h,11.4,l,-8.85,-.8),V=new Pn({color:14085616,roughness:.174,transparent:!0,opacity:.119,depthWrite:!1});Z(A,p,0,.449,0,2.379,.873,.872),se(A,0,0,2.482,.981,.034,.923,11674167,.063);for(let J of[.941,1.728])Z(A,C,0,J,0,2.427,.057,.938);for(let J of[-1,1]){for(let et of[-1,1])Z(A,C,J*1.192,1.334,et*.451,.041,.75,.039);Z(A,V,J*1.19,1.334,0,.009,.746,.879),Z(A,V,0,1.334,J*.447,2.34,.746,.008),Z(A,C,J*1.197,1.334,-.037,.037,.75,.04),Z(A,C,J*1.198,1.4,.205,.037,.034,.452)}Z(A,Nt,0,.986,0,2.324,.052,.89),q(A,y,-.755,1.067,0,.316,.086,.297);let xt=K(A,-.106,.994,0);xt.scale.setScalar(1.238),xt.rotation.set(-o/2,o/2,0,"YXZ"),Xt(xt,!0),n(11.4,-8.85,2.601,1.134,-.8),Mt(11.4,-8.85,4.12,3.91)}let mt=16447469,St=13144630,Ct=13947857,yt=3154986,Pt=15909552,Dt=8868397,ne=2365473,fe=10756647,Se=1275794,Pe=d(14215146,null,.19),gn=d(10142646),Ye=d(8068134);Pe.transparent=!0,Pe.opacity=.085,Pe.depthWrite=!1;let dn=new Ss(1),Ci=new _i(1,6,4);function $e(A,V,xt,J,et,st=b){H(A,Ci,st,V,xt,J).scale.setScalar(et)}function Un(A,V,xt,J=x,et=0,st=.004){return H(A,new Ge(xt,st,5,28),J,0,V,et)}function si(A,V=!1){at(A,x,0,1.002,.002,.05,.022,14,1.11);for(let xt=0;xt<8;xt++){let J=xt*a/8,et=.051*Math.sin(J),st=.051*Math.cos(J);H(A,dn,b,et,1.021,st).scale.set(.014,.031,.014),$e(A,et,1.041,st,.005),$e(A,1.075*et,1.01,1.075*st,.006,xt%2?Ye:gn),V||_t(A,x,u(et,1.03,st),u(0,1.068,0),.003,5)}V||($e(A,0,1.065,0,.009),Z(A,b,0,1.085,0,.004,.034,.005),Z(A,b,0,1.089,0,.023,.004,.005))}function ri(A,V,xt=.38,J=y){at(A,J,0,V+.048,0,xt,.096,13,.91);for(let et=0;et<9;et++){let st=et*a/9;H(A,Ci,J,xt*.68*Math.sin(st),V+.103,xt*.62*Math.cos(st)).scale.set(xt*.403,.092+.03*Math.cos(4*st),xt*.39)}}function je(A,V,xt,J=.05,et=.55,st=!1){if(!A.detail)return;let Et=st?5:8;for(let Wt=0;Wt<Et;Wt++){let le=Ae(J,et,(Wt+.5)/Et),ve=Ae(V,.087,le/.56);for(let _e=-4;_e<=4;_e++){let Te=_e*.331+(Wt%2?.161:0),[tn,Be,An]=A.stitch(Te,le),Ze=st?.012:.004;if(A.oval(xt,tn,le,An,Ze,Ze*1.45,Ze*.64,.4,5,3),Math.abs(_e)<4){let xn=[];for(let wn=0;wn<=6;wn++){let Nn=wn*a/6,Yn=Te+.15*Math.cos(Nn);xn.push([...A.stitch(Yn,le+.202*ve*Math.sin(Nn)),st?.0034:.0018])}A.strand(xt,xn,4)}}}}let Ns=hn(nt,{x:2.79,y:1.412,z:1.03,height:1.994,yaw:-.13,skin:14066054,hair:yt,hairStyle:"long",soft:!0,headPitch:.061,headTilt:.024,faceWidth:.97,robe:Ct,skirt:.19,trim:16183519,elbows:[[-.141,.632,.01],[.145,.634,.01]],shortSleeves:!0,hands:[[-.153,.485,.076],[.134,.487,.089]],accessories(A){for(let V of[-1,1])A.oval(14539477,.117*V,.733,0,.063,.085,.073,V*.21,12,8);if(je(A,.19,16774623),A.detail)for(let V=-5;V<=5;V++)A.oval(16709615,.009*V,.774+.001*V*V,.069,.004,.006,.003,0,5,3)}});at(nt,x,2.79,1.398,1.03,.401,.036),si(Ns);function qi(A,V=16117729,xt=!1){let J=A.detail?14:4;for(let et of[-1,1]){for(let st=0;st<J;st++){let Et=st/(J-1),Wt=et*(.186+.092*Et+.039*Math.sin(Et*o)),le=.685+.47*Et-.036*Et*Et,ve=-.092-.065*Et,_e=[et*(.05+.042*Et),.558+.177*Et,-.066,.009],Te=[et*(.098+.087*Et),.619+.236*Et,ve+.035,.031];A.detail?A.strand(V,[_e,Te,[Wt*.893,le-.059,ve+.017,.024],[Wt,le,ve,.015],[Wt+.005*et,le+.016,ve-.002,.001]],7):A.strand(V,[_e,[et*(.098+.087*Et),.619+.236*Et,ve+.035,.05],[Wt,le,ve,.025],[Wt+.008*et,le+.023,ve-.002,.001]],4),A.detail&&A.strand(13154976,[[Te[0],Te[1],Te[2]+.034,.0025],[Wt*.893,le-.059,ve+.041,.002],[Wt,le,ve+.018,7e-4]],4)}if(A.detail)for(let st=0;st<3;st++)for(let Et=0;Et<6;Et++){let Wt=.084+.023*Et-.01*st;A.oval(st===1?14867658:V,et*Wt,.592+.042*Et+.047*st,-.049-.011*Et+.007*st,.023,.058,.018,-et*.46,6,4)}}}let Fs=K(nt,3.72,1.386,.91,-.19);ri(Fs,0,.257,gn);let qn=hn(Fs,{y:.176,height:1.45,skin:14923408,robe:14209989,trim:St,hem:.365,skirt:.126,shortSleeves:!0,hair:6964518,hairStyle:"curly",headPitch:.11,soft:!0,sandals:!0,hands:[[-.12,.55,.118],[.098,.658,.113]],accessories:A=>qi(A,10782033,!0)});at(qn,x,0,1.014,0,.037,.047,10,.91),$e(qn,0,1.044,0,.015);function Rt(A,V){let xt=A*8.49,J=[7.19,.39,-7.11][V],et=-A*[2.07,1.63,1.13][V],st=K(h,xt,l,J,et),Et=V===1,Wt=V===0,le=Wt?16775924:Et?15525335:13149300;at(st,m,0,.043,0,.403,.085,10),ri(st,.048,.364);let ve=hn(st,{height:Wt?1.772:1.733,y:.218,soft:!0,gathered:Wt,gaze:Wt?-9e-4:0,skin:Wt?16768460:14135693,robe:le,trim:Wt?14801875:8938046,hair:Wt?4534583:3680033,hairStyle:"curly",headPitch:Wt?.232:.083,headYaw:A*.046,headTilt:A*.036,faceWidth:Wt?1.042:.97,skirt:.148,hem:V===2?.318:.033,sandals:!0,shortSleeves:V===2,elbows:[[-.137,.596,.019],[.134,.597,.02]],hands:Wt?[[-.09,.581,.157],[.069,.557,.171]]:Et?[[-.021,.704,.138],[.021,.704,.138]]:[[-.14,.759,.13],[.123,.454,.118]],fingers:Wt?[[.58,.66,.1],[-.89,.36,.01]]:Et?[[.02,1,.12],[-.02,1,.13]]:[[0,1,0],[.2,-.97,0]],accessories(_e){if(qi(_e),Wt){_e.sheet(16183527,_e.detail?34:12,7,(Te,tn)=>{let Be=(Te-.5)*.202,An=.601-.039*Math.sin(Te*o),Ze=tn*2.62-.37;return[Be,An+.027*Math.cos(Ze)+.012*Math.cos(Te*29),.137+.026*Math.sin(Ze)+.019*Math.cos(Te*25),.81+.19*Math.cos(Te*25)]},!1);for(let Te=-2;Te<=2;Te++)_e.oval(15657180,.04*Te,.589+.004*Te*Te,.147,.021,.008,.016,.18*Te,8,4)}else V===2&&_e.sheet(8998956,17,1,(Te,tn)=>[.107*Math.sin(a*Te),.566+.04*tn,.08*Math.cos(a*Te)])}});Mt(xt,J,1.9),e(xt,J,.465)}for(let A of[-1,1])for(let V=0;V<3;V++)Rt(A,V);let Ft=K(h,9.25,l,-10.93,-.713);n(9.25,-10.93,2.13,1.24,-.713),Mt(9.25,-10.93,3.42),Z(Ft,m,0,.09,0,2.13,.18,1.23),Z(Ft,y,-.544,.539,0,.833,.719,.809),Z(Ft,m,-.544,.542,.41,.403,.403,.026).rotation.z=o/4,ri(K(Ft,-.544,.898,0),0,.326);let ct=hn(Ft,{x:-.544,y:1.052,height:1.752,skin:14856332,hair:3547418,hairStyle:"long",beard:"short",headPitch:.083,robe:15982516,cloak:9968417,drape:"right",trim:12885073,headTilt:-.022,elbows:[[-.133,.592,.039],[.133,.594,.039]],hands:[[-.124,.741,.142],[.045,.679,.126]],fingers:[[0,1,.13],[-.71,.61,0]]});for(let A of[-1,1])q(ct,Ye,.012*A,.729,.124,.018,.029,.009,-A*.435);for(let A=0;A<14;A++){let V=a*A/14;_t(ct,x,u(.034*Math.cos(V),.727+.034*Math.sin(V),.119),u(.047*Math.cos(V),.727+.047*Math.sin(V),.119),.0016,4)}Z(ct,x,0,.768,.128,.004,.029,.004),Z(ct,x,0,.773,.128,.018,.004,.004);let S=K(Ft,.498,.18,0,.29);for(let[A,V,xt,J]of[[.532,.06,.12,x],[.495,.138,.063,_],[.512,.186,.047,b]])at(S,J,0,V,0,A,xt,12);let U=hn(S,{height:1.674,y:.204,skin:8671545,hair:2103323,hairStyle:"long",beard:"long",headTilt:-.199,headYaw:-.24,headPitch:.226,tilt:.082,robe:6557732,skirt:.246,cloak:4723746,drape:"back",trim:St,elbows:[[-.151,.62,.077],[.145,.556,.042]],hands:[[-.119,.783,.157],[-.042,.663,.155]],grip:[!0,!0],accessories:A=>je(A,.246,15246908,.037,.634,!0)}),N=K(U,-.108,.785,.116);N.rotation.set(.09,.03,.46),Z(N,_,0,.045,0,.046,.973,.042),Z(N,_,0,.263,0,.526,.047,.043);for(let A of[-1,1])Z(N,x,.257*A,.263,0,.014,.05,.047);for(let A=-1;A<=1;A++)_t(U,b,u(A*.034,.975,0),u(.076*A,1.069-.021*A*A,0),.005,6);$e(Ft,.451,.229,.577,.032,L);function z(A,V=15.06,xt=.93,J=.78){let et=V*Math.sin(A*o/8),st=V*Math.cos(A*o/8);return n(et,st,xt,J,A*o/8),Mt(et,st,xt*2),K(h,et,l,st,A*o/8+o)}function O(A,V=_){let xt=z(A);return Z(xt,y,0,.437,0,.899,.874,.73),Z(xt,g,0,.114,0,.909,.228,.738),Z(xt,V,0,.897,0,.947,.062,.761),at(xt,V,0,.957,0,.283,.071,12,.94),K(xt,0,.993,0)}let lt=hn(O(4.5,R),{height:1.706,skin:12747086,robe:1529681,cloak:13932075,drape:"right",sleeves:[1393984,13932075],trim:St,hair:ne,hairStyle:"long",beard:"short",headPitch:.089,headYaw:-.11,hands:[[-.142,.601,.133],[.021,.705,.118]],grip:[!0,!1],fingers:[null,[-1,.16,0]]});Un(lt,.933,.081,x,-.068,.007),_t(lt,R,u(-.118,.01,.117),u(-.16,.974,.148),.006);for(let A=0;A<19;A++){let V=A*o/18;_t(lt,b,u(.078*Math.cos(V),.933+.078*Math.sin(V),-.068),u(.1*Math.cos(V),.933+.1*Math.sin(V),-.068),.0024,4)}let vt=hn(O(3.5),{height:1.666,skin:13471332,robe:4728616,cloak:8924719,drape:"both",trim:12031332,hair:yt,hairStyle:"long",beard:"forked",headPitch:.056,headYaw:-.09,faceWidth:.946,hands:[[-.081,.649,.127],[.041,.679,.134]],grip:[!0,!1]});Z(vt,_,-.082,.476,.125,.019,.975,.019),Z(vt,x,-.082,.87,.125,.148,.015,.021),Un(vt,.924,.074,x,-.056,.003);let It=hn(O(2.5,y),{height:1.798,skin:14921601,robe:1328703,cloak:7360566,drape:"right",hair:ne,hairStyle:"long",beard:"long",headPitch:.136,headTilt:.042,hands:[[-.092,.63,.123],[.034,.697,.114]],grip:[!0,!1]});_t(It,R,u(-.116,0,.139),u(-.08,1,.115),.007),$e(It,-.08,.989,.116,.012);let wt=hn(O(-2.5),{height:1.64,soft:!0,skin:12026467,robe:3481128,veil:3284774,trim:9661748,hairStyle:"veil",skirt:.194,headPitch:.19,headYaw:.174,hands:[[-.031,.697,.115],[.072,.714,.128]],accessories:A=>je(A,.174,9265205)});Un(wt,.971,.096,x,-.08);for(let A=0;A<5;A++)$e(wt,.145+.023*Math.cos(A*1.43),.114+.02*Math.sin(A*1.43),.113,.014,Ye);let Ot={soft:!0,skin:15843481,hair:yt,hairStyle:"veil",robe:mt,skirt:.187,veil:mt,trim:St,headPitch:.115,...{hands:[[-.017,.742,.122],[.017,.742,.122]],fingers:[[.062,1,.138],[-.062,1,.138]]}},Gt=hn(O(-3.5,y),{...Ot,height:1.627,headTilt:.028,accessories:A=>je(A,.179,14132304)});si(Gt,!0),Un(Gt,.987,.107,x,-.084);for(let A=0;A<12;A++)$e(Gt,.106*Math.cos(A*o/6),.987+.106*Math.sin(A*o/6),-.084,.01);function Qt(A,V,xt){let J=z(A,14.84,1.68,1.057),et=.748;for(let st of[-1,1]){for(let Et of[-1,1])Z(J,V?_:y,et*st,.224,.427*Et,.063,.447,.082);Z(J,_,st*et,1.451,0,.086,2.146,.902),Z(J,R,st*et,1.476,.462,.117,2.21,.048),Z(J,x,st*et,1.479,.49,.015,2.18,.014)}if(Z(J,_,0,1.423,-.47,1.574,2.169,.066),Z(J,p,0,1.446,-.431,1.4,2.078,.022),Z(J,_,0,.416,0,1.653,.125,1.04),Z(J,R,0,2.54,0,1.682,.127,1.028),V){let st=H(J,new Ge(.64,.068,6,28,o),_,0,2.267,.452);st.scale.y=.43;for(let Et=0;Et<3;Et++)Z(J,Et===1?R:_,0,2.625+Et*.065,0,1.71+.044*Et,.059,1.047)}else{for(let Et of[-1,1]){let Wt=Z(J,_,.422*Et,2.791,0,1.002,.101,1.092);Wt.rotation.z=-Et*.518}let st=new Qn;st.moveTo(-.87,0),st.lineTo(.87,0),st.lineTo(0,.481),st.closePath(),H(J,new fi(st,{depth:.958,bevelEnabled:!1}),R,0,2.539,-.478);for(let Et of[-1,1])q(J,y,.067*Et,2.805,.509,.083,.033,.014).rotation.z=.622*Et;q(J,y,0,2.736,.513,.038,.077,.018)}return Z(J,Pe,0,1.482,.436,1.436,2.068,.009),K(J,0,.485,0)}let re=z(-4.37,14.852,.693,.71);Z(re,p,0,.414,0,.73,.828,.742),Z(re,v,0,1.385,0,.676,1.119,.616);for(let A of[1.165,1.633])at(re,_,0,A,.318,.204,.024,20).rotation.x=o/2,at(re,v,0,A,.331,.181,.018,20).rotation.x=o/2;let de=Qt(-4.67,!1),me=hn(de,{...Ot,height:1.68,skirt:.203,veil:2195337,robe:3245194,trim:16378577,headPitch:.059,accessories:A=>je(A,.19,14997693)});si(me);for(let A=0;A<14;A++)$e(me,.016*Math.sin(A*.67),.715-A*.016,.131,.0048,C);let pe=Qt(-5.57,!0);ri(pe,0,.312,gn),hn(pe,{...Ot,y:.173,height:1.576,headYaw:.07,robe:15526117,trim:12762820,accessories:A=>je(A,.18,13946570)});let jt=z(-5.02,13.64,.612,.694);Z(jt,y,0,.36,0,.612,.72,.618),hn(jt,{...Ot,y:.72,height:1.053,veil:3704515});let he=z(-6.015,15.19,2.021,.394);Z(he,p,0,1.387,.041,1.715,2.764,.176);for(let A=-10;A<=10;A++)at(he,A%2?y:p,.074*A,1.386,.175,.047,2.61,6);for(let A of[-1,1])Z(he,y,A*.917,1.475,.134,.19,2.95,.26),Z(he,g,A*.919,.106,.128,.224,.212,.284),Z(he,y,.534*A,3.271,.124,1.225,.112,.323).rotation.z=-A*.454,Z(he,g,A*.85,2.648,.286,.293,.224,.049);Z(he,y,0,2.978,.137,2.223,.191,.366),Z(he,T,0,3.14,.051,1.274,.16,.039);let oe=z(-6.51,14.58,1.91,1.01);at(oe,m,0,.115,0,.991,.23,22),at(oe,m,0,.32,0,.803,.187,22);let ye=hn(oe,{...Ot,height:1.944,y:.412,robe:11224913,veil:null,hairStyle:"long",cloak:1527415,drape:"both",headPitch:.143,skin:Pt});Un(ye,.926,.08,x,-.066),$e(ye,0,.719,.144,.023,I);for(let A=-1;A<=1;A++){let V=hn(oe,{...Ot,x:A*.442,y:.424,z:A===0?.482:.279,yaw:-.42*A,height:A===0?.707:.765,veil:null,robe:A===0?5256230:Se,cloak:9383987,drape:"both",hairStyle:"short",headPitch:-.07*A*A});Un(V,.925,.087,x,-.047,.006)}return r(h),h}function Og(){if(Ee)return null;let i=qe.getContext();if(!qe.extensions.has("EXT_color_buffer_float")||!i.getInternalformatParameter(i.RENDERBUFFER,i.RGBA16F,i.SAMPLES).length||matchMedia("(pointer:coarse)").matches||location.search.includes("basic"))return null;let t=new ys(4,4,Mi),e=new Jn(4,4,{type:rs,depthTexture:t,samples:Math.min(4,qe.capabilities.maxSamples)}),n=new ws(-1,1,1,-1,0,1),s=new rr,r={colorTex:{value:e.texture},depthTex:{value:t},px:{value:new Jt},slope:{value:new Jt},limits:{value:new Jt(xe.near,xe.far)}},o=new In({uniforms:r,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 coord;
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
  }`}),a=new Ne(new sn(2,2),o);return a.frustumCulled=!1,s.add(a),{paint(){let{width:l,height:c}=qe.domElement;(l!==e.width||c!==e.height)&&e.setSize(l,c),r.px.value.set(1/l,1/c),r.slope.value.set(1/xe.projectionMatrix.elements[0],1/xe.projectionMatrix.elements[5]),qe.setRenderTarget(e),qe.render(He,xe),qe.setRenderTarget(null),qe.render(s,n)},dispose(){e.dispose(),a.geometry.dispose(),o.dispose()}}}var bc=document.documentElement.dataset.place||"",rf={paths:"scene/paths.js?v=6f279c48e034",basilica:"scene/basilica.js?v=59c6cd9636b4"},yo=null,Xn=null,go,Oe=null,Wi=null,Sc=0;function mf(){if(!go){let i=new URL(rf.paths,location.href);Sc&&i.searchParams.set("retry",Sc),go=import(i.href).then(t=>Xn=t.default({T:{Matrix4:Ie,Euler:vn,Box3:Rn,Frustum:Oi,BoxGeometry:Kn,BufferGeometry:Ce,CanvasTexture:jn,CatmullRomCurve3:ns,Color:ue,CylinderGeometry:Vn,DoubleSide:ke,Float32BufferAttribute:ce,Group:en,Mesh:Ne,MeshBasicMaterial:$n,MeshStandardMaterial:Pn,PlaneGeometry:sn,SphereGeometry:_i,SRGBColorSpace:Je,RepeatWrapping:zn,TorusGeometry:Ge},V:ge,scene:He,texture:an,batch:sh,random:Mo,sculpt:hn,carved:Ac,portrait:Cc,groundRaw:Ec,ctx:fn,blockBox:Ti,blockCircle:_o,player:ie,camera:xe,renderer:qe,light:fn.sun,notify:gi,urls:rf})).catch(t=>{throw go=null,Sc=performance.now()+4700,t})}return go}function zg(){let i=ie.p;if(!go&&(i.z<-12||i.x>19&&i.z<14)&&performance.now()>Sc&&mf().catch(()=>gi("Reconnecting\u2026")),!Xn)return;Oe=Xn.update(i)||null,yo&&!Oe&&i.z>-173&&yo();let t=document.documentElement,e=Oe?.id||"",n=!e&&i.z<-45;if(t.dataset.here!==e||t.hasAttribute("data-trail")!==n){t.toggleAttribute("data-trail",n),t.dataset.here=e,document.querySelector("#identity h1").textContent=Oe?.name||(i.z<-45?"Sacrifice Valley":"Sacrifice Valley Cathedral");let s=ee("pray"),r=Oe?"Pray here":"Pray at the altar";s.setAttribute("aria-label",r),s.title=r,!Ke&&ii&&Wi!==Oe&&(ii=null,ee("scrub").firstElementChild.style.width="0",ni())}}function rh(i){let t=Xi-mi;Sn=Math.min(Xi,Sn+i*t/Wi.duration);let e=(Sn-mi)/t,[n,s]=Wi.sample(e*Wi.duration);ie.p.copy(n),Ei(s),ee("scrub").firstElementChild.style.width=100*e+"%";let r=ie.p.y>Dn(n.x,n.z)+2.15&&e<1;r!==ie.flying&&(ie.flying=r,ni()),Sn>=Xi&&Tn()}var ih=null;document.getElementById("world").setAttribute("aria-label",matchMedia("(pointer:coarse)").matches?"Explore Sacrifice Valley. Move with the left pad and swipe to look around.":"Explore Sacrifice Valley. Move with WASD or arrows. Drag or use IJKL to look around. Press F to walk or fly and ? for controls.");var gf=[["Cathedral",!0,8.2,11.4,47.6,0,7.05,1],["Bridge",!1,0,0,134,0,-.33,102],["Hillside cross",!1,1.3,0,86.6,10,1.12,83],["Courtyard",!1,4,0,38,6.47,5.35,11],["Sanctuary",!1,1.32,0,11.9,0,3.26,-12],["Above the dome",!0,-12,20,24,1,12.94,0],["Aisle angel",!1,6.86,0,6.77,8.49,2.44,7.19],["Side shrine",!1,6.65,0,-8.19,9.23,2.33,-10.93],["Santiago",!1,11.13,0,51.29,11.55,1.94,53.2]],ei=[[0,0,4,152,0,-1.5,121],[5,0,2.5,128,0,-2,108],[10,.04,1.8,105,1,-1.45,90],[13,.7,2.5,94,8,.65,83],[16,3.9,1.64,87.1,10,.78,83],[19,1.13,6.2,80,3.7,1,62],[49,10.54,13.2,49.4,0,7.12,1],[52,4.36,11.25,42.32,.72,6.78,5],[55,3.18,7.3,33,3,4.3,13],[58.8,7.84,2.03,23.55,6.12,2.85,14.75],[60,7.94,1.64,20.65,6.02,2.62,14.46],[61.4,7.26,1.66,17.49,5.38,2.73,13.24],[62.4,6.45,2.54,15.58,4.29,2.78,12.73],[63.2,5.81,2.54,14.04,1.46,2.69,10.6],[64.1,4.66,2.54,12.91,-.52,2.71,8.74],[65.4,2.04,2.54,12.57,-.46,2.84,6.82],[66.6,.39,2.54,10.78,-.05,3.02,2.29],[68.5,.02,2.54,6.11,0,3.65,-8.56],[70,0,2.54,2.1,0,4.04,-12.23],[71,0,2.54,.43,0,4.18,-12.79]],kg=[1,4].map(i=>new ns(ei.map(t=>ge(...t.slice(i,i+3))),!1,"centripetal")),mi=49,Vg=60,Xi=ei.at(-1)[0],of=kg.map(i=>{let t=ei.slice(1).map((e,n)=>Math.sqrt(i.points[n].distanceTo(i.points[n+1]))/(e[0]-ei[n][0]));return(e,n)=>{let s=t[e],r=1-n,o=ei[e][0]===mi?0:2*t[e-1]/(t[e-1]+s),a=e===t.length-1?0:2*t[e+1]/(t[e+1]+s),l=n*n*(3-2*n)+n*r*(o*r-a*n);return i.getPoint((e+l)/(ei.length-1))}}),ie={p:ge(),yaw:0,pitch:0,flying:!0,speed:0,walkTime:0},Wn=new Set,Ke=!1,xf=0,Sn=0,af,os=0,as=0;function Ei(i){let t=i.clone().sub(ie.p);ie.yaw=Math.atan2(-t.x,-t.z),ie.pitch=Math.atan2(t.y,Math.hypot(t.x,t.z))}function gi(i){matchMedia("(pointer:coarse)").matches&&(i=i.replace("Use Q and E","Use + and \u2212").replace("Drag to look around","Swipe to look around")),ee("guide").textContent=i,ee("guide").classList.add("show"),clearTimeout(af),af=setTimeout(()=>ee("guide").classList.remove("show"),3800)}function ni(){let i=ie.flying;ee("mode").querySelector("span").textContent=i?"Walk":"Fly",ee("mode").setAttribute("aria-label",i?"Walk around the valley":"Fly over the valley"),ee("tour").querySelector("use").setAttribute("href",Ke?"#stopIcon":"#playIcon"),ee("mode").querySelector("use").setAttribute("href",i?"#walkIcon":"#droneIcon"),ee("tour").querySelector("span").textContent=Ke?"Stop":vo()?"Resume":"Tour",ee("tour").title=(Ke?"Stop guided tour":vo()?"Resume guided tour":"Guided tour")+" (Space)",ee("tour").setAttribute("aria-label",ee("tour").title),ee("tour").classList.toggle("on",Ke),ee("air").hidden=ee("lift").hidden=!i}function wi(){ee("help").setAttribute("aria-expanded","false"),ee("manual").hidden=!0}var ii=null,Ai=null;function vo(){return!Ke&&ii!==null}function _f(){return{p:ie.p.clone(),yaw:ie.yaw,pitch:ie.pitch,flying:ie.flying,zoom:xe.zoom}}function Tn(){Ke&&(Ke=!1,Sn>=Xi?(ii=null,ee("scrub").firstElementChild.style.width="0"):Ai||(ii=_f()),Ai?.fade&&(ee("world").style.opacity=""),Ai=null,ni())}function Gg(){let i=_f(),t=ii,e=i.p.distanceTo(t.p),n=t.yaw-i.yaw,s=Math.atan2(Math.sin(n),Math.cos(n)),r=Math.hypot(s,t.pitch-i.pitch),o=Math.abs(i.zoom-t.zoom);if(Ke=!0,e<.001&&r<.001&&o<.001&&i.flying===t.flying)ii=null,Rc(0);else{let a=Sr||i.flying!==t.flying||e>1.6||r>1.8;if(!a&&!i.flying&&e>.01){let c=Math.ceil(e/.1);for(let h=1;h<c;h++)if(!Ln(Ae(i.p.x,t.p.x,h/c),Ae(i.p.z,t.p.z,h/c))){a=!0;break}}let l=a?.48:We(.24+r*.34+e*.13+o*.1,.24,.95);Ai={from:i,turn:s,fade:a,duration:l,elapsed:0}}ni()}function Hg(i){let t=Ai,e=t.from,n=ii;t.elapsed+=i;let s=We(t.elapsed/t.duration,0,1),r=t.fade?+(s>=.5):Fe(0,1,s);return t.fade&&(ee("world").style.opacity=s===1?"":String(Fe(.08,.5,Math.abs(s-.5)))),ie.p.lerpVectors(e.p,n.p,r),ie.yaw=e.yaw+t.turn*r,ie.pitch=Ae(e.pitch,n.pitch,r),ie.flying!==n.flying&&r===1&&(ie.flying=n.flying,ni()),e.zoom!==n.zoom&&un(Ae(e.zoom,n.zoom,r)),s<1?0:(Ai=ii=null,t.elapsed-t.duration)}function un(i){Us=performance.now();let t=Le?.baseZoom||1;xe.zoom=We(i,1,Math.max(3.6,t*2.35)),xe.updateProjectionMatrix(),ee("resetZoom").hidden=Math.abs(xe.zoom-t)<.02}function wr(i){if(Le?.reset(),un(1),Tn(),wi(),ee("guide").classList.remove("show"),Oe){let l=["aerial","nino","garden","father",1,6,10,"grotto","inside"][i],c=Oe.marks[l]||0;Ai=ii=null,Wi=Oe,Ke=!0,Sn=mi+(Xi-mi)*(c/Oe.duration),rh(0),Tn(),ni();return}let[,t,e,n,s,r,o,a]=gf[i];if(ie.p.set(e,t?n:Dn(e,s)+1.64,s),i>=6&&xe.aspect<.86){let l=[.152,.115,.161][i-6],c=Ae(e,r,l),h=Ae(s,a,l);Ln(c,h)&&ie.p.set(c,Dn(c,h)+1.64,h)}ie.flying=t,ie.speed=0,Ei(ge(r,o,a)),ni(),i===3&&gi("Open gate on the right \u2192")}function cf(){Le?.reset(),un(1),Tn(),wi();let i=ie.p;if(ie.flying){let t=Ln(i.x,i.z)&&Math.hypot(i.x,i.z)>18.95;if(!t)t:for(let e=.4;e<45;e+=.4)for(let n=0;n<36;n++){let s=i.x+Math.sin(n*Ve/36)*e,r=i.z+Math.cos(n*Ve/36)*e;if(Ln(s,r)&&Math.hypot(s,r)>19.3){i.x=s,i.z=r,t=!0;break t}}if(!t){wr(3);return}ie.flying=!1,i.y=Dn(i.x,i.z)+1.64,ie.pitch=.022,Math.abs(i.x)<25&&i.z>18&&i.z<56?(Ei(ge(6.14,1.64+Math.min(3.22,(i.z-14.8)*.106),14.8)),gi("Open gate on the right \u2192")):gi("Drag to look around")}else ie.flying=!0,i.y=Math.max(i.y+6,yf(i.x,i.z)+3),ie.pitch=-.23,Math.hypot(i.x,i.z)<20&&wr(5),gi("Use Q and E to fly up or down");ni()}function br(){if(Le?.reset(),ee("guide").classList.remove("show"),wi(),Ke){Tn();return}if(vo()){Gg();return}un(1),Wi=Oe,Sn=mi,Ke=!0,ie.flying=!0,Rc(0),ni()}function yf(i,t){let e=Math.hypot(i,t),n=Dn(i,t)+1.24;return e<18.32&&(n=Math.max(n,8.05+Math.max(0,17.65-e)*.246)),e<4.75&&(n=Math.max(n,14.6+3.4*Math.sqrt(Math.max(0,1-e*e/21)))),e<1&&(n=21.1),Math.hypot(i+9.79,t-14.65)<2.39&&(n=16.3),i<-19&&i>-33&&t>7&&t<32&&(n=Math.max(n,8.4)),So(i,t,.45)&&e>19&&(n=Math.max(n,Dn(i,t)+7.3)),n}function Rc(i){if(!Ke||Ai&&(i=Hg(i),Ai))return;if(Wi){rh(i);return}Sn=We(Sn+i,mi,Xi);let t=0;for(;t<ei.length-2&&ei[t+1][0]<=Sn;)t++;let e=(Sn-ei[t][0])/(ei[t+1][0]-ei[t][0]);if(ie.p.copy(of[0](t,e)),Sn>=Vg){ie.flying&&(ie.flying=!1,ni());let n=Math.hypot(ie.p.x,ie.p.z),s=We(n,17.24,19.22),r=(19.13-s)*.5;s>19.04&&(r=(19.22-s)**2/.72),s<17.42&&(r=.9-(s-17.24)**2/.72),ie.p.y=1.64+r}Ei(of[1](t,e)),ee("scrub").firstElementChild.style.width=(Sn-mi)/(Xi-mi)*100+"%",Sn>=Xi&&Tn()}var lf=!1;function vf(i){let{p:t,yaw:e,pitch:n,flying:s}=ie,r=(...g)=>+g.some(m=>Wn.has(m)),o=r("ShiftLeft","ShiftRight");ie.yaw+=(r("KeyJ")-r("KeyL"))*1.26*i,ie.pitch=We(ie.pitch+(r("KeyI")-r("KeyK"))*i,-1.545,1.54);let a=r("KeyD","ArrowRight")-r("KeyA","ArrowLeft")+os,l=r("KeyW","ArrowUp")-r("KeyS","ArrowDown")-as,c=r("KeyE")-r("KeyQ"),h=Math.hypot(a,l),f=o?s?22:6.7:s?8.4:3.05,u=f*i/(Math.max(1,h)*Math.sqrt(xe.zoom)),d=l*u*(s?Math.cos(n):1),p=a*u*Math.cos(e)-d*Math.sin(e),y=-d*Math.cos(e)-a*u*Math.sin(e);if(s)(h||c)&&(t.x=We(t.x+p,-110,Xn&&t.z<-105?206:110),t.z=We(t.z+y,Xn?-387:-86,182),t.y=We(t.y+u*l*Math.sin(n)+i*c*f*.78,yf(t.x,t.z),105));else{let g=Math.max(1,Math.ceil(Math.hypot(p,y)/.1));for(let x=0;x<g;x++)Ln(t.x+p/g,t.z)&&(t.x+=p/g),Ln(t.x,t.z+y/g)&&(t.z+=y/g);let m=t.z>=15.96&&t.z<=19.3&&Math.abs(t.x)<1.75;if(m&&!lf&&gi("Next gate \u2192"),lf=m,vo()&&!h&&t.equals(ii.p))return;let C=Dn(t.x,t.z);ie.walkTime+=Math.hypot(p,y)*3.41,t.y=Ae(t.y,C+1.64+(h&&!Sr?.026*Math.sin(ie.walkTime):0),1-Math.exp(-i*20))}}var Sr=matchMedia("(prefers-reduced-motion: reduce)").matches;function Mf(){zg(),Le?.sync();let{p:i,yaw:t,pitch:e,flying:n}=ie;xe.position.copy(i),xe.rotation.set(e,t,0,"YXZ");let s=Math.hypot(i.x,i.z),r=Oe?Oe.name:i.z<-45?"Pilgrim path":s<16&&i.y<7?"Sanctuary":s<20&&i.y>9?"Cathedral dome":i.z>126?"Approach road":i.z>=98?"Bridge":i.z>=74?"Hillside cross":i.z>56?"Valley road":i.x<-19&&i.x>-33&&i.z>8&&i.z<32?"Side stage":Math.abs(i.x)>34||i.z<-20?"Village":s<20?"Cathedral steps":"Cathedral courtyard",o=n?"Drone \xB7 "+Math.round(i.y-Dn(i.x,i.z))+" m":"On foot";ee("loc").textContent!==r&&(ee("loc").textContent=r),ee("alt").textContent!==o&&(ee("alt").textContent=o),ee("needle").style.transform="rotate("+t+"rad)";for(let a of uf)a(xf,bf);Xn?.prune(),ih?ih.paint():qe.render(He,xe)}var Us=performance.now(),Hi=0,bf=0,hf=Math.min(devicePixelRatio,1.5,Math.max(.73,Math.sqrt(235e4/(innerWidth*innerHeight)))),Tr=0;function Sf(){let i=innerWidth,t=innerHeight;Ee&&(hf=Tf.ratio(i,t)),qe.setPixelRatio(hf),qe.setSize(i,t,!1),xe.aspect=i/t,xe.fov=We(2*Math.atan(Math.tan(51*Math.PI/360)*1.085/xe.aspect)*180/Math.PI,51,93),xe.updateProjectionMatrix()}Object.defineProperty(oh,"name",{value:"frame"});function oh(i){if(requestAnimationFrame(oh),document.hidden||ee("send").open){Hi=0;return}if((Ke||Le.active||Wn.size||os||as)&&(Us=i),Le.isPraying&&!Le.active&&i-Us>240){Hi=0;return}if(pi&&Tr>3&&i-Us>3e3&&!ie.flying&&ie.p.z<58){Hi=0;return}if(i-Us>3e3&&Hi&&i-Hi<90)return;let t=Hi?We((i-Hi)*.001,0,.09):0;Hi=i,bf=t,xf+=t,Ke?Rc(t):Le.advance(t)||vf(t),Ee&&Tf.update(i),Mf(),Tr++,Tr===2&&(window.valleyPrep?.step(1),window.valleyPrep?.release?.(),delete window.valleyPrep,ee("loading").inert=!0,ee("loading").classList.add("done"),document.body.dataset.ready="true")}function Wg(){let i=[],t=new Map,e=new Map,n=new Map,s=ee("world"),r=new ao,o=new Jt,a=ge(),l=ge();He.updateMatrixWorld(!0);let c=new Set;He.traverse(M=>{M.isMesh&&M.userData.independent&&c.add(M.parent)});function h(M,L){return ge(M,Dn(M,L)+1.64,L)}function f(M,L,F,k,X,H,K=3.6){let Z={id:M,title:L,eye:F,aim:k,get zoom(){let q=Math.tan(xe.fov*Math.PI/360),at=F.distanceTo(k);return We(2*q*at*Math.min(.77/H,.78*xe.aspect/X),1,K)}};return i.push(Z),t.set(M,Z),Z}f("altar","Altar",h(0,-3.83),ge(0,4.24,-12.83),4.74,5.82),f("father","God the Father",h(0,-7.57),ge(0,6.31,-12.93),1.34,1.31),f("crucifix","Crucifix",h(0,-6.72),ge(0,4.57,-12.83),1.79,2.35),f("recumbent","Glass shrine",h(9.3,-6.36),ge(11.36,2.11,-8.83),2.38,1.19);let u=[["entrance","Entrance figure",3.67,16.28],["crowned","Crowned figure",2.79,-12.16,2.43,-7.87],["guardian","Guardian angel",3.72,-12.28,3.31,-8.48],["sacred-heart","Sacred Heart",8.84,-11.29,7.02,-9.43],["nazarene","Nazarene",9.63,-10.6,8.16,-8.48],["pilgrim","Pilgrim",14.77,-2.94],["follower","Follower",14.77,2.94],["staff","Staff bearer",12.52,8.37],["dark-veil","Veiled figure",-12.52,8.37],["gold-trim","Gilded figure",-14.77,2.94],["blue-veil","Blue mantle",-14.33,-3.86],["white-veil","White mantle",-12.11,-8.58],["aisle","Aisle figure",-12.56,-5.32],["family","Family shrine",-8.05,-12.15],["child-left","Child at the left",-8.27,-11.68,-7.54,-10.49],["child-center","Child at the center",-7.79,-11.75,-6.92,-10.38],["child-right","Child at the right",-7.53,-12.17,-6.36,-10.64],["matias","Matias",8.1,53.2],["santiago","Santiago",11.55,53.2],["apostle-3","Apostle",14.97,53.19],["juan","Juan",21.89,53.14],["apostle-5","Apostle",24.66,53.05],["apostle-6","Apostle",27.3,53],["apostle-7","Apostle",29.9,52.99],["apostle-8","Apostle",29.64,46.94],["apostle-9","Apostle",29.64,41.14],["apostle-10","Apostle",-8.12,53.03],["apostle-11","Apostle",-12.2,49.44]];for(let M of[1,-1])for(let[L,F]of[7.19,.39,-7.11].entries()){let k=["angel","praying-angel","winged-angel"][L]+(M<0?"-left":"");u.push([k,"Aisle angel",8.49*M,F])}for(let M of c){M.getWorldPosition(a),M.getWorldDirection(l);let L;if(M.name==="God the Father")L=t.get("father");else if(Math.abs(a.x)<.12&&a.y>4.9)L=t.get("crucifix");else if(l.y>.75)L=t.get("recumbent");else{let F=u.find(Zt=>Math.hypot(Zt[2]-a.x,Zt[3]-a.z)<.1);if(!F)continue;let[k,X,,,H,K]=F,Z=M.getWorldScale(ge()).y,q=a.clone().add(ge(0,.53*Z,0)),at;H!==void 0&&Ln(H,K)&&(at=h(H,K));let _t=Math.atan2(l.x,l.z),dt=We(1.33*Z,1.46,3.25);t:for(let Zt of[0,.24,-.24,.52,-.52,.78,-.78])for(let Kt of[0,.28,-.28,.5,-.56,.84]){if(at)break t;let $t=q.x+Math.sin(_t+Zt)*(dt+Kt),Mt=q.z+Math.cos(_t+Zt)*(dt+Kt);if(!(!Ln($t,Mt)||So($t,Mt,.34))){at=h($t,Mt);break t}}if(!at)continue;let Ht=k.includes("angel")||k==="guardian";L=f(k,X,at,q,Z*(Ht?.56:.43),Z*(Ht?1.19:1.09)),e.set(L,[a.clone().add(ge(0,Z*.11,0)),a.clone().add(ge(0,Z*.91,0)),Z*.108])}n.set(M,L)}let d=new WeakMap,p=new Ie,y=new _s,g=ge(),m=ge(),C=ge(),x=ge(),b=ge(),R=288;function _(M,L){let F=M.geometry,k=F.index?.array,X=F.attributes.position;if(!k||k.length<R*2||!F.boundingSphere||Array.isArray(M.material))return L.length=0,r.intersectObject(M,!1,L),!!L.length;if(p.copy(M.matrixWorld).invert(),y.copy(r.ray).applyMatrix4(p),!y.intersectsSphere(F.boundingSphere))return!1;r.ray.at(r.far,b).applyMatrix4(p);let H=y.origin.distanceToSquared(b);if(F.boundingBox&&(!y.intersectsBox(F.boundingBox)||F.boundingBox.distanceToPoint(y.origin)**2>H))return!1;let K=d.get(F);if(!K){K=[];for(let q=0;q<k.length;q+=R){let at=new Rn,_t=Math.min(q+R,k.length);for(let dt=q;dt<_t;dt++)at.expandByPoint(x.fromBufferAttribute(X,k[dt]));K.push(at)}d.set(F,K)}let Z=M.material.side;for(let q=0;q<K.length;q++){let at=K[q];if(!y.intersectsBox(at)||at.distanceToPoint(y.origin)**2>H)continue;let _t=Math.min((q+1)*R,k.length);for(let dt=q*R;dt<_t;dt+=3){g.fromBufferAttribute(X,k[dt]),m.fromBufferAttribute(X,k[dt+1]),C.fromBufferAttribute(X,k[dt+2]);let Ht=Z===ln?y.intersectTriangle(C,m,g,!0,x):y.intersectTriangle(g,m,C,Z!==ke,x);if(Ht&&y.origin.distanceToSquared(Ht)<=H&&x.applyMatrix4(M.matrixWorld).distanceToSquared(r.ray.origin)>=r.near**2)return!0}}return!1}function v(M,L){let F=s.getBoundingClientRect();if(!F.width||!F.height||M<F.left||M>F.right||L<F.top||L>F.bottom)return null;xe.updateMatrixWorld(),o.set((M-F.left)*2/F.width-1,1-(L-F.top)*2/F.height),r.setFromCamera(o,xe),r.near=.055,r.far=34;let k=r.ray,X=k.origin,H=k.direction,K=null,Z=r.far,q=0,at=(Kt,$t,Mt=0)=>{Kt&&$t>.1&&$t<Z&&(K=Kt,Z=$t,q=Mt)},_t=[];for(let[Kt,$t]of n)if(!($t.aim.distanceToSquared(X)>1296))for(let Mt of Kt.children)Mt.visible&&Mt.userData.independent&&(_t.length=0,r.intersectObject(Mt,!1,_t),_t.length&&at($t,_t[0].distance,.13));if(H.z<-.01){let Kt=(-12.955-X.z)/H.z,$t=Math.abs(X.x+Kt*H.x),Mt=X.y+Kt*H.y;$t<.59&&Mt>5.74&&Mt<6.91?at(t.get("father"),Kt,.26):$t<.265&&Mt>3.29&&Mt<5.34||$t<.86&&Mt>4.93&&Mt<5.26?at(t.get("crucifix"),Kt,.44):Mt>2.76&&Mt<6.11&&$t<Math.min(1.49,(Mt-2.64)*.73)&&at(t.get("altar"),Kt,.26);let pt=(-11.02-X.z)/H.z;Math.abs(X.x+pt*H.x)<1.65&&X.y+pt*H.y>1.38&&X.y+pt*H.y<2.51&&at(t.get("altar"),pt,.38)}let dt=ge();if(k.distanceSqToSegment(ge(10.8,2.13,-9.48),ge(12.06,2.07,-8.19),dt)<.25*.25&&at(t.get("recumbent"),dt.distanceTo(X),.18),!K){let Kt=2*Math.tan(xe.fov*Math.PI/360)/(F.height*xe.zoom);for(let[$t,[Mt,pt,Bt]]of e){let Yt=k.distanceSqToSegment(Mt,pt,dt),ut=dt.distanceTo(X);Yt<(Bt+Math.min(.1,ut*Kt*5))**2&&at($t,ut,Bt*.42)}}if(!K)return null;r.far=Z-q-.025;let Zt=!1;return He.traverseVisible(Kt=>{Zt||!Kt.isMesh||Kt.isInstancedMesh||Kt.userData.independent||Kt.material?.transparent||(Zt=_(Kt,_t))}),Zt?null:K}function I(M,L){let F=L.x-M.x,k=L.z-M.z,X=F*F+k*k;if(!Ln(L.x,L.z))return!1;if(X<1e-10)return!0;let H=Math.ceil(Math.sqrt(X)/1.5),K;for(let Z=0;Z<=H;Z++){let q=M.x+F*Z/H,at=M.z+k*Z/H;if(!Ln(q,at))return!1;let _t=xo.get(Math.floor(q/8)*65536+Math.floor(at/8));if(!(!_t||K===_t)){K=_t;for(let dt of _t){let Ht=M.x-dt.x,Zt=M.z-dt.z;if(dt.r!==void 0){let Kt=We(-(Ht*F+Zt*k)/X,0,1);if((Ht+Kt*F)**2+(Zt+Kt*k)**2<(dt.r+.26)**2)return!1}else{let Kt=Ht*dt.co-Zt*dt.si,$t=Ht*dt.si+Zt*dt.co,Mt=F*dt.co-k*dt.si,pt=F*dt.si+k*dt.co,Bt=dt.w+.26,Yt=dt.d+.26;if(Math.abs(2*Kt+Mt)>=2*Bt+Math.abs(Mt)||Math.abs(2*$t+pt)>=2*Yt+Math.abs(pt))continue;if(Math.abs(Kt*pt-$t*Mt)<Bt*Math.abs(pt)+Yt*Math.abs(Mt))return!1}}}}return!0}function T(M){if(!M?.eye)return null;let L={x:ie.p.x,z:ie.p.z},F={x:M.eye.x,z:M.eye.z};if(!Ln(L.x,L.z)||!Ln(F.x,F.z))return null;if(I(L,F))return[F];let k=.4,X=new Map,H=[];function K(at){let _t=H.length;for(;_t&&H[_t-1>>1].rank>at.rank;)H[_t]=H[_t-1>>1],_t=_t-1>>1;H[_t]=at}function Z(){let at=H[0],_t=H.pop();if(H.length){let dt=0;for(;dt*2+1<H.length;){let Ht=dt*2+1;if(Ht+1<H.length&&H[Ht+1].rank<H[Ht].rank&&Ht++,H[Ht].rank>=_t.rank)break;H[dt]=H[Ht],dt=Ht}H[dt]=_t}return at}let q={...L,i:0,j:0,key:0,cost:0,rank:0};for(K(q),X.set(0,q);H.length&&X.size<27e3;){let at=Z();if(X.get(at.key)===at){if(Math.hypot(F.x-at.x,F.z-at.z)<.85&&I(at,F)){let _t=[F];for(let Ht=at;Ht;Ht=Ht.parent)_t.push(Ht);let dt=[];for(let Ht=_t.length-1;Ht>0;){let Zt=0;for(;Zt<Ht-1&&!I(_t[Ht],_t[Zt]);)Zt++;dt.push({x:_t[Zt].x,z:_t[Zt].z}),Ht=Zt}return dt}for(let _t=-1;_t<=1;_t++)for(let dt=-1;dt<=1;dt++){if(!_t&&!dt)continue;let Ht=at.i+_t,Zt=at.j+dt,Kt=Ht*2048+Zt,$t=at.cost+k*(_t&&dt?Math.SQRT2:1);if((X.get(Kt)?.cost??1/0)<=$t+1e-6)continue;let Mt=L.x+Ht*k,pt=L.z+Zt*k;if(!I(at,{x:Mt,z:pt}))continue;let Bt={i:Ht,j:Zt,x:Mt,z:pt,key:Kt,cost:$t,parent:at,rank:$t+1.08*Math.hypot(Mt-F.x,pt-F.z)};X.set(Kt,Bt),K(Bt)}}}return null}return{items:i,pick:v,pathTo:T}}function Xg(i){let t=document.createElement("canvas");t.className="sv-votive",t.setAttribute("aria-hidden","true"),t.hidden=!0,i.append(t);let e=matchMedia("(prefers-reduced-motion: reduce)"),n,s,r,o=!1;function a(d,p){for(let[y,g]of p)d.addColorStop(y,g);return d}function l(d,p,y){d.fillStyle=p,d.fill(new Path2D(y))}function c(d,p,y,g,m,C){d.save(),d.translate(p,y),d.scale(g,m),d.fillStyle=a(d.createRadialGradient(0,0,0,0,0,1),C),d.fillRect(-1,-1,2,2),d.restore()}function h(){let d=devicePixelRatio>1?480:300;s=document.createElement("canvas"),t.width=t.height=s.width=s.height=d,n=t.getContext("2d");let p=s.getContext("2d");n.scale(d/200,d/200),p.scale(d/200,d/200);let y=new Path2D("M67 135 Q68 129 83 128 Q102 124 123 129 Q134 131 134 136 L135 202 H66 Z");p.save(),p.clip(y),p.fillStyle=a(p.createLinearGradient(66,0,135,0),[[0,"#864b25"],[.06,"#b17b47"],[.24,"#e1ae71"],[.46,"#ffe0a2"],[.69,"#ebba79"],[.94,"#ab6e35"],[1,"#774019"]]),p.fillRect(65,124,71,78),c(p,100,128,52,63,[[0,"#ffffee"],[.34,"#ffda77"],[.7,"#ff8b2190"],[1,"#ff7d1800"]]),p.fillStyle=a(p.createLinearGradient(0,150,0,204),[[0,"#41200a00"],[1,"#33150654"]]),p.fillRect(65,150,71,55),l(p,"#fef3c344","M75 138 Q80 140 79 148 C77 158 82 169 78 169 Q75 169 76 161 Z"),l(p,"#fff7c736","M119 140 Q124 135 125 140 Q124 146 124 151 C124 155 121 155 121 150 Z"),p.restore(),l(p,"#ffde83","M67 135 Q67 130 81 128 C92 127 96 124 109 127 Q135 127 134 136 Q130 141 120 141 C99 147 93 141 82 142 Q70 140 67 135Z"),c(p,99,135,31,8,[[0,"#fff5d0"],[.52,"#ffcf59"],[.76,"#d18c2d"],[1,"#ffdf7800"]]),l(p,"#fff6b8","M67 135 Q77 142 95 141 Q123 144 134 135 C128 144 76 148 67 135Z"),l(p,"#3e210f","M98.4 135 Q99 127 96.4 122 L100 121 Q103 130 101 135 Z")}Object.defineProperty(f,"name",{value:"paint"});function f(){let d=e.matches?0:performance.now()/1e3,p=.59*Math.sin(7.1*d)+.25*Math.sin(16.3*d)+.16*Math.sin(23*d),y=2.3*Math.sin(4.4*d)+1.7*Math.sin(8.3*d)+p,g=77+3*p+1.6*Math.cos(11.2*d);n.clearRect(0,0,200,200),n.drawImage(s,0,0,200,200),n.globalAlpha=.85+.13*p,c(n,100,109,88,97,[[0,"#fff69ee0"],[.18,"#ffd56187"],[.44,"#ffac3636"],[.73,"#ff9b2212"],[1,"#ff942400"]]),c(n,100,117,29,48,[[0,"#ffeda5ac"],[.44,"#ffbe4890"],[1,"#ff8c1d00"]]),n.globalAlpha=1;let m=a(n.createLinearGradient(0,g,0,130),[[0,"#f78a23b0"],[.25,"#ffbc35"],[.69,"#fff098"],[.85,"#ffdb74"],[1,"#847aff66"]]),C=101+y;l(n,m,`M99 129 C80 121 ${99+y} 99 ${C} ${g} C${104+y} 98 122 121 99 129Z`),l(n,"#fffde3",`M99 125 C86 119 ${99+y} 99 ${C} ${g+7} C${103+y} 100 114 118 99 125Z`),c(n,100,127,8,10,[[0,"#29213ec4"],[.66,"#6257b573"],[1,"#5356ce00"]]),l(n,"#462116","M98.7 132 Q99.3 125 96 121 L98.6 120 Q102 125 101 132 Z"),c(n,97.6,120.5,2.6,3.1,[[0,"#ffe597"],[.48,"#ff822d"],[1,"#af1a0000"]])}function u(){clearInterval(r),!(!o||document.hidden)&&(f(),e.matches||(r=setInterval(f,50)))}return{start(){o||(s||h(),o=!0,t.hidden=!1,document.addEventListener("visibilitychange",u),e.addEventListener("change",u),u())},stop(){o=!1,t.hidden=!0,clearInterval(r),document.removeEventListener("visibilitychange",u),e.removeEventListener("change",u)}}}var Le;function qg(i){let t=ee("sanctuaryActions"),e=ee("statueNav"),n=ee("approachBar"),s=ee("endPrayer"),r=ee("visitVeil"),o=Xg(s),a,l,c,h=null,f=null,u=null,d=null,p=1,y=0,g=!0,m=0;function C(){return a||(a=Wg(),c=a.items.find(pt=>pt.id==="angel"),l=[c,...a.items.filter(pt=>pt!==c&&pt.id!=="altar")]),a}let x=()=>{Us=performance.now()},b=()=>({p:ie.p.clone(),yaw:ie.yaw,pitch:ie.pitch,zoom:xe.zoom,flying:ie.flying});function R(pt){ie.p.copy(pt.p),ie.yaw=pt.yaw,ie.pitch=pt.pitch,ie.flying=pt.flying,un(pt.zoom),ni(),x()}function _(pt=295){if(!(Sr||!r.animate)){for(let Bt of r.getAnimations())Bt.cancel();r.animate([{opacity:.83},{opacity:0}],{duration:pt,easing:"ease-out"})}}function v(){let pt=!Ke&&!d,Bt=!ie.flying&&Math.hypot(ie.p.x,ie.p.z)<16.05,Yt=pt&&(Bt||!ie.flying&&!!Xn?.prayer(Oe))&&!f&&!h;t.hidden===Yt&&(t.hidden=!Yt),e.hidden===!!(pt&&f&&!h)&&(e.hidden=!(pt&&f&&!h)),n.hidden===!!(pt&&h)&&(n.hidden=!(pt&&h))}function I(){clearTimeout(m),m=0}function T(){let pt=!!f;I(),h=f=u=null,pt&&un(1),v(),x()}function M(){return I(),h?(T(),!0):!1}function L(){Wn.clear(),os=as=0,ee("pad").firstChild.style.transform="",ee("guide").classList.remove("show"),wi()}function F(pt){if(pt===c){let[,Bt,Yt,ut,B,Y,E,W]=gf[6],G=xe.aspect<.86?.152:0,ot=Ae(Yt,Y,G),nt=Ae(B,W,G);ie.p.set(ot,Dn(ot,nt)+1.64,nt),Ei(ge(Y,E,W)),p=1}else ie.p.copy(pt.eye),Ei(pt.aim),p=We(pt.zoom,1,3.6);ie.flying=!1,un(p),ni(),x()}function k(pt,Bt=!1){if(h=null,f=pt.id==="altar"?null:pt,Bt?(p=xe.zoom,un(p),x()):(_(),F(pt)),f){let Yt=l.indexOf(f)+1,ut=ee("statuePosition");ut.textContent=Yt+" / "+l.length,ut.setAttribute("aria-label",(pt.title||"Statue")+", "+Yt+" of "+l.length)}else u=null;v()}function X(){C(),Tn(),L(),I(),u=b(),k(c),i.focus({preventScroll:!0})}function H(pt){if(!f)return;let Bt=l.indexOf(f);k(l[(Bt+pt+l.length)%l.length])}function K(){if(!u)return;let pt=u;T(),_(),R(pt),v(),i.focus({preventScroll:!0})}ee("prevStatue").onclick=()=>H(-1),ee("nextStatue").onclick=()=>H(1),ee("leaveStatues").onclick=K,ee("stopApproach").onclick=()=>{M(),i.focus()};function Z(pt){if(!pt||ie.flying||d||f||h)return;let Bt=C().pathTo(pt);if(!Bt){gi("Move closer for a clear path");return}if(Tn(),L(),u=b(),Sr){k(pt);return}let Yt=[{x:ie.p.x,z:ie.p.z,at:0}],ut=0;for(let Y of Bt){let E=Yt[Yt.length-1],W=Math.hypot(Y.x-E.x,Y.z-E.z);W<1e-5||(ut+=W,Yt.push({x:Y.x,z:Y.z,at:ut}))}let B=Math.max(1.06,ut/3.45+.62);h={points:Yt,length:ut,duration:B,item:pt,elapsed:0,index:1},x(),v()}function q(pt){let Bt=h,Yt=ie.p;Bt.elapsed+=pt;let ut=We(Bt.elapsed/Bt.duration,0,1),B=Math.min(.31,.61/Bt.duration),Y=(ut<B?ut*ut/(2*B):ut>1-B?1-B-(1-ut)**2/(2*B):ut-B/2)/(1-B),E=We(Y,0,1)*Bt.length;if(Bt.points.length>1){for(;Bt.index<Bt.points.length-1&&E>Bt.points[Bt.index].at;)Bt.index++;let Nt=Bt.points[Bt.index-1],Lt=Bt.points[Bt.index],D=We((E-Nt.at)/(Lt.at-Nt.at),0,1),w=Ae(Nt.x,Lt.x,D),$=Ae(Nt.z,Lt.z,D);if(!Ln(w,$)){M(),gi("Move closer for a clear path");return}Yt.set(w,Ae(Yt.y,Dn(w,$)+1.64,1-Math.exp(-pt*18)),$)}let W=Bt.item,G=Fe(0,.73,Bt.elapsed),ot=Fe(0,Math.min(1.32,Bt.duration),Bt.duration-Bt.elapsed),nt=Yt.x-W.aim.x,j=Yt.z-W.aim.z,it=Math.atan2(nt,j)-u.yaw;ie.yaw=u.yaw+Math.atan2(Math.sin(it),Math.cos(it))*G,ie.pitch=Ae(u.pitch,Math.atan2(W.aim.y-Yt.y,Math.hypot(nt,j)),G);let ft=Ae(Ae(1,u.zoom,1-G),W.zoom,1-ot);Math.abs(ft-xe.zoom)>.001&&un(ft),ut===1&&(ie.p.copy(W.eye),Ei(W.aim),un(W.zoom),k(W,!0))}function at(pt,Bt){Oe||ie.flying||d||f||h||Ke||Wn.size||(I(),m=setTimeout(()=>{if(m=0,document.hidden||ee("send").open||!ee("manual").hidden||d||f||h||Ke||ie.flying||Wn.size||os||as)return;let Yt=C().pick(pt,Bt);Yt&&Z(Yt)},390))}function _t(){if(Oe)return Oe.id==="basilica"&&Math.hypot(ie.p.x-Oe.x-Oe.chapel.z,ie.p.z+204+Oe.chapel.x)<15?Math.max(1,Math.min(1.4,xe.aspect<1?1.046:xe.aspect*.857)):1;let pt=xe.fov*Math.PI/360,Bt=Math.tan(pt)/Math.max(.443,.258/xe.aspect);return We(Bt,1,3.6)}function dt(){if(d)return;Tn(),I(),L(),d=b(),y=Sr?2:0,ee("hud").inert=!0,i.inert=!0,document.body.classList.add("praying"),_(650),ie.flying=!1;let pt=Xn?.prayer(Oe);pt?(ie.p.set(...pt.slice(0,3)),Ei(ge(...pt.slice(3)))):(ie.p.set(0,Dn(0,-4.25)+1.64,-4.25),Ei(ge(0,3.67,-13.05))),un(_t()*(Sr?1:.92)),s.hidden=!1,s.classList.toggle("show-tip",g),g=!1,o.start(),v(),s.focus({preventScroll:!0}),x()}function Ht(){if(!d)return;let pt=d;d=null,o.stop(),s.hidden=!0,s.classList.remove("show-tip"),document.body.classList.remove("praying"),ee("hud").inert=!1,i.inert=!1,_(360),R(pt),v(),i.focus({preventScroll:!0})}ee("pray").onclick=dt,s.onclick=Ht;function Zt(pt){return d?(y<1.4&&(y+=pt,un(_t()*(.92+.08*Fe(0,1.4,y)))),!0):h?(q(pt),!0):!1}function Kt(pt){let Bt=pt.code;return d?((Bt==="Escape"||Bt==="KeyP")&&(pt.preventDefault(),Ht()),Bt==="KeyM"&&!pt.repeat&&ee("audio").click(),!0):Bt==="Escape"&&ee("manual").hidden&&(f||h)?(h?M():K(),!0):!Oe&&Bt==="Digit7"&&ee("manual").hidden&&!t.hidden&&!pt.repeat?(X(),!0):Bt==="KeyP"&&ee("manual").hidden&&!t.hidden&&!pt.repeat?(dt(),!0):f&&(Bt==="ArrowLeft"||Bt==="ArrowRight")&&!pt.shiftKey?(pt.preventDefault(),pt.repeat||H(Bt==="ArrowLeft"?-1:1),!0):!1}function $t(){f?F(f):un(1)}function Mt(){d?un(_t()):f&&F(f),x()}return addEventListener("blur",I),{sync:v,reset:T,interrupt:M,advance:Zt,cancelTap:I,single:at,step:H,key:Kt,resizeVisit:Mt,catalogue:C,canSwipe:()=>!!f&&xe.zoom<=p+.04,get baseZoom(){return f?p:1},resetDetail:$t,get active(){return!!h||!!d&&y<1.4},get target(){return h?.item.id||f?.id||null},get isPraying(){return!!d}}}var Tf=(()=>{let i=1.55,t=0,e=0,n=0,s=0,r=0,o=0,a=!1,l=(navigator.deviceMemory||8)<=4;function c(f,u){return Math.min(devicePixelRatio,a?2.5:i,Math.sqrt((a?l?13e5:185e4:l?76e4:96e4)/Math.max(f*u,1)))}function h(f){let u=Ke||Le.active||Wn.size||os||as,d=Math.abs(xe.rotation.y-ie.yaw)+Math.abs(xe.rotation.x-ie.pitch)>2e-4,p=!!(u||d);p&&(o=f+260);let y=f-r;if(r=f,p&&Tr>5&&y>0&&y<200){if(t+=y,e++,t>=1050&&e>=10){let m=t/e;n=m>42?n+1:0,s=m<24?s+1:0,n>=2?(i=Math.max(1.15,i-.2),n=s=0):s>=3&&(i=Math.min(1.75,i+.2),n=s=0),e=t=0}}else p||(e=t=n=s=0);a=!p&&f>=o||Le.isPraying&&!Le.active;let g=c(innerWidth,innerHeight);Math.abs(qe.getPixelRatio()-g)>.001&&qe.setPixelRatio(g)}return{ratio:c,update:h}})();function Yg(){for(let _ of["pointerdown","pointermove","keydown","resize","focus","visibilitychange"])addEventListener(_,()=>{Us=performance.now()},{passive:!0});let i=null;if(window!==window.parent)try{let _=window.parent.cathedralVisit;_&&_.frame.contentWindow===window&&(i=_)}catch{}i?.early?.remove();let t=i?.sound||new Audio;t.loop=!0,i||(t.volume=.7);let e=i?.mute||!1;if(!i)try{e=localStorage.getItem("valley.muted")==="1"}catch{}let n=!e&&!t.paused,s=0,r=ee("audio");function o(){ee("soundOn").style.display=n?"":"none",ee("soundOff").style.display=n?"none":"",ee("audio").setAttribute("aria-pressed",String(n));let _=n?"Mute music":"Enable music";ee("audio").setAttribute("aria-label",_),ee("audio").title=_+" (M)"}function a(){++s,t.pause(),n=!1,o()}async function l(_=!1){if(document.hidden||e)return;let v=++s;t.src||(t.src=Tg);try{if(await t.play(),v!==s||e||document.hidden)return;n=!0,o()}catch{if(v!==s)return;n=!1,o(),_&&gi("Sound could not start in this browser.")}}r.onclick=()=>{e=n||!t.paused,i&&(i.mute=e);try{localStorage.setItem("valley.muted",e?"1":"0")}catch{}e?a():l(!0)};let c=_=>{!e&&!n&&t.paused&&_.code!=="KeyM"&&!r.contains(_.target)&&!_.target.closest("a")&&l()};for(let _ of["pointerdown","touchend","keydown"])addEventListener(_,c,{passive:!0});o(),!bc&&!e&&!n&&l(),document.addEventListener("visibilitychange",()=>{document.hidden?a():l()}),addEventListener("pagehide",a),addEventListener("pageshow",_=>{_.persisted&&l()});let h=ee("world");Le=qg(h),ee("mode").onclick=cf,ee("tour").onclick=br,ee("help").onclick=()=>{let _=ee("manual").hidden;wi(),ee("manual").hidden=!_,ee("help").setAttribute("aria-expanded",String(_))},ee("manual").querySelector("button").onclick=()=>{wi(),ee("help").focus()},ee("full").onclick=()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>gi("Full screen is unavailable in this window."))},document.fullscreenEnabled||(ee("full").hidden=!0);let f=["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyQ","KeyE","KeyI","KeyJ","KeyK","KeyL"];addEventListener("keydown",_=>{if(_.ctrlKey||_.altKey||_.metaKey)return;let v=_.code;if(Le.cancelTap(),!(!ee("send").open&&Le.key(_))&&!(ee("send").open||v==="Space"&&_.target.closest("button,a,input"))){if(f.includes(v)){_.preventDefault(),Tn(),Le.reset(),wi(),Wn.add(v);return}if(v.startsWith("Shift")){Wn.add(v);return}v==="Space"&&_.preventDefault(),!_.repeat&&((v==="Equal"||v==="NumpadAdd")&&un(xe.zoom*1.35),(v==="Minus"||v==="NumpadSubtract")&&un(xe.zoom/1.35),/^Digit[1-9]$/.test(v)&&wr(Number(v.at(-1))-1),v==="KeyR"&&wr(0),v==="KeyM"&&ee("audio").click(),v==="Space"&&br(),v==="KeyF"&&cf(),v==="KeyH"&&(wi(),ee("hud").classList.toggle("quiet")),v==="Slash"&&ee("help").click(),v==="Escape"&&(ee("manual").hidden||ee("help").focus(),Tn(),wi(),ee("hud").classList.remove("quiet")))}}),addEventListener("keyup",_=>Wn.delete(_.code));let u=null,d=0,p=null,y=null,g=new Map,m=()=>{let[_,v]=g.values();return Math.max(8,Math.hypot(v[0]-_[0],v[1]-_[1]))},C=(_,v)=>{if(xe.zoom>Le.baseZoom+.04){Le.resetDetail();return}xe.updateMatrixWorld();let I=h.getBoundingClientRect();Ei(ge((_-I.left)*2/I.width-1,1-(v-I.top)*2/I.height,.2).unproject(xe)),un(Le.baseZoom*2.35)};ee("resetZoom").onclick=()=>{Le.interrupt(),Le.resetDetail(),h.focus()};let x=null;for(let _ of document.querySelectorAll(".visit-bar button,#tour,#mode,#resetZoom")){let v=null;_.addEventListener("touchstart",I=>{v=I.touches.length===1?I.touches[0]:null},{passive:!0}),_.addEventListener("touchcancel",()=>{v=null},{passive:!0}),_.addEventListener("touchend",I=>{let T=v,M=I.changedTouches[0];v=null,!(!T||!M||I.touches.length||!I.cancelable)&&(I.preventDefault(),!(Math.hypot(T.clientX-M.clientX,T.clientY-M.clientY)>12||!_.contains(document.elementFromPoint(M.clientX,M.clientY)))&&_.click())},{passive:!1})}addEventListener("pointerdown",_=>{_.target!==h&&(Le.cancelTap(),y=null)},!0),h.onpointerdown=_=>{wi(),h.focus({preventScroll:!0}),h.setPointerCapture(_.pointerId);let v=Le.interrupt();g.set(_.pointerId,[_.clientX,_.clientY]),g.size===1?(u=[_.clientX,_.clientY,_.pointerId],x=null,p=v?null:[_.clientX,_.clientY,_.timeStamp],v&&(y=null)):(Tn(),p=y=u=x=null,d=m())},h.onpointermove=_=>{if(!g.has(_.pointerId))return;if(g.set(_.pointerId,[_.clientX,_.clientY]),g.size>=2){let M=m();un(xe.zoom*M/d),d=M;return}if(!u||u[2]!==_.pointerId||x)return;let v=_.clientX-u[0],I=_.clientY-u[1];if(p){if(Math.hypot(v,I)<8)return;if(p=y=null,Le.canSwipe()&&Math.abs(v)>Math.abs(I)*1.25){x=u;return}}Tn();let T=(_.pointerType==="touch"?.004:.0033)/xe.zoom;ie.yaw-=v*T,ie.pitch=We(ie.pitch-I*T,-1.545,1.54),u=[_.clientX,_.clientY,_.pointerId]},h.onpointerup=_=>{if(x&&x[2]===_.pointerId){let v=_.clientX-x[0];Math.abs(v)>40&&Le.step(v<0?1:-1)}else p&&_.timeStamp-p[2]<290&&(y&&p[2]-y[2]<390&&Math.hypot(p[0]-y[0],p[1]-y[1])<32?(Tn(),C(p[0],p[1]),y=null):(y=p,Le.single(p[0],p[1])));p=x=null},h.onlostpointercapture=_=>{if(g.delete(_.pointerId),p=u=x=null,g.size===1){let[v,I]=g.entries().next().value;u=[...I,v]}},h.oncontextmenu=_=>_.preventDefault();let b=ee("pad"),R=_=>{let v=b.getBoundingClientRect(),I=_.clientX-v.x-v.width/2,T=_.clientY-v.y-v.height/2,M=Math.max(31,Math.hypot(I,T));os=I/M,as=T/M,b.firstChild.style.transform="translate("+os*30+"px,"+as*30+"px)"};b.onpointerdown=_=>{Tn(),Le.reset(),b.setPointerCapture(_.pointerId),R(_)},b.onpointermove=_=>{b.hasPointerCapture(_.pointerId)&&R(_)},b.onlostpointercapture=()=>{os=as=0,b.firstChild.style.transform=""};for(let _ of ee("lift").children)_.onpointerdown=v=>{Tn(),Le.reset(),_.setPointerCapture(v.pointerId),Wn.add(_.dataset.key)},_.onlostpointercapture=()=>Wn.delete(_.dataset.key);addEventListener("blur",()=>{g.clear(),p=y=u=null,Wn.clear(),b.onlostpointercapture(),Hi=0}),addEventListener("resize",()=>{Sf(),Le.resizeVisit()})}async function Zg(){let i=()=>new Promise(n=>setTimeout(n,0));Sf();let t=Eg();await t.marble,Pg(),Dg(fn),pi&&await i();let e=Bg(fn);if(pi&&await i(),Ng(fn),pi&&await i(),Ug(fn),pi&&await i(),Fg(fn),pi&&await i(),Lg(),pi&&Ag(e),bc)try{Oe=await(await mf()).load(bc)}catch(n){throw Object.assign(n,{network:!0})}if(await t.done,qe.shadowMap.needsUpdate=!0,ih=Og(),window.valleyPrep?.step(2),Yg(),bc){br();let n=()=>{let s=Oe?.marks?.[location.hash.slice(1)];typeof s=="number"&&s>0&&(Ke||br(),Ai=ii=null,Wi=Oe,Sn=mi+(Xi-mi)*s/Oe.duration,rh(0))};n(),addEventListener("hashchange",n)}else{let n=Sg.indexOf(th.get("view"));wr(Math.max(0,n)),th.get("tour")==="1"&&br()}th.has("qa")&&["127.0.0.1","localhost"].includes(location.hostname)&&(window.inspectValley={get routeSeconds(){return Wi?.duration||22},get paths(){return Xn},get place(){return Oe?.id},flyover:br,visitTools:Le,hasPausedTour:vo,player:ie,scene:He,camera:xe,renderer:qe,ground:Dn,canWalk:Ln,occupied:So,move:vf,display:Mf,keys:Wn,jumpTo:wr,route:ei,updateTour:Rc,get frames(){return Tr},get tourTime(){return Sn},get touring(){return Ke}}),requestAnimationFrame(oh)}Zg().catch(i=>{problem(i),console.error(i)});
