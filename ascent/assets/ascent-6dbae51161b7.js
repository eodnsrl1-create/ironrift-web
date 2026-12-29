(()=>{var zd=0,cu=1,kd=2;var hr=1,Gd=2,oa=3,Ki=0,Mn=1,Sn=2,ur=0,Bs=1,tn=2,hu=3,uu=4,Vd=5;var fr=100,Hd=101,Wd=102,Xd=103,qd=104,Yd=200,Kd=201,Zd=202,Jd=203,fu=204,du=205,jd=206,$d=207,Qd=208,ep=209,tp=210,np=211,ip=212,sp=213,rp=214,Fl=0,Ol=1,Bl=2,Xr=3,zl=4,kl=5,Gl=6,Vl=7,dc=0,ap=1,op=2,Zi=0,pu=1,mu=2,gu=3,Eo=4,xu=5,_u=6,yu=7,qh="attached",lp="detached",vu=300,dr=301,la=302,pc=303,mc=304,hi=1e3,li=1001,qr=1002,on=1003,gc=1004;var pr=1005;var en=1006,ca=1007;var di=1008;var Kn=1009,Mu=1010,Su=1011,ha=1012,xc=1013,Ii=1014,ti=1015,Pi=1016,_c=1017,yc=1018,mr=1020,bu=35902,wu=35899,Tu=1021,Au=1022,pi=1023,hs=1026,vs=1027,vc=1028,Mc=1029,zs=1030,Sc=1031;var bc=1033,Ro=33776,Co=33777,Io=33778,Po=33779,wc=35840,Tc=35841,Ac=35842,Ec=35843,Rc=36196,Cc=37492,Ic=37496,Pc=37488,Lc=37489,Lo=37490,Nc=37491,Dc=37808,Uc=37809,Fc=37810,Oc=37811,Bc=37812,zc=37813,kc=37814,Gc=37815,Vc=37816,Hc=37817,Wc=37818,Xc=37819,qc=37820,Yc=37821,Kc=36492,Zc=36494,Jc=36495,jc=36283,$c=36284,No=36285,Qc=36286;var Qs=2300,er=2301,Dl=2302,Yh=2303,Kh=2400,Zh=2401,Jh=2402,cp=2500;var Eu=0,Do=1,ua=2,hp=3200;var Uo=0,up=1,Ms="",an="srgb",Gn="srgb-linear",Ka="linear",Ot="srgb";var Ul=7680;var fp=519,dp=512,pp=513,mp=514,Ru=515,gp=516,xp=517,Cu=518,Iu=519,Pu=35044,Ss=35048;var Lu="300 es",ci=2e3,Yr=2001;function l0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function c0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _p(){let i=Kr("canvas");return i.style.display="block",i}var Hf={},Zr=null;function Za(...i){let e="THREE."+i.shift();Zr?Zr("log",e,...i):console.log(e,...i)}function yp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function et(...i){i=yp(i);let e="THREE."+i.shift();if(Zr)Zr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ot(...i){i=yp(i);let e="THREE."+i.shift();if(Zr)Zr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function $s(...i){let e=i.join(" ");e in Hf||(Hf[e]=!0,et(...i))}function vp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Mp={[Fl]:Fl,[Bl]:Gl,[zl]:zl,[Xr]:kl,[Ol]:Ol,[Gl]:Bl,[Vl]:Vl,[kl]:Xr},Gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wf=1234567,Wa=Math.PI/180,tr=180/Math.PI;function Li(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]).toLowerCase()}function vt(i,e,t){return Math.max(e,Math.min(t,i))}function Nu(i,e){return(i%e+e)%e}function h0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function u0(i,e,t){return i!==e?(t-i)/(e-i):0}function Xa(i,e,t){return(1-t)*i+t*e}function f0(i,e,t,n){return Xa(i,e,1-Math.exp(-t*n))}function d0(i,e=1){return e-Math.abs(Nu(i,e*2)-e)}function p0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function m0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function g0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function x0(i,e){return i+Math.random()*(e-i)}function _0(i){return i*(.5-Math.random())}function y0(i){i!==void 0&&(Wf=i);let e=Wf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function v0(i){return i*Wa}function M0(i){return i*tr}function S0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function b0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Du(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function w0(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*d,c*u,o*l);break;case"YZY":i.set(c*u,o*h,c*d,o*l);break;case"ZXZ":i.set(c*d,c*u,o*h,o*l);break;case"XZX":i.set(o*h,c*p,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*p,o*l);break;case"ZYZ":i.set(c*p,c*f,o*h,o*l);break;default:et("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function eh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uu(i,e){if(e.constructor===Float32Array)return i;let t=eh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Fu(i,e){if(e.constructor===Float32Array)return i;let t=eh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var fa={DEG2RAD:Wa,RAD2DEG:tr,generateUUID:Li,clamp:vt,euclideanModulo:Nu,mapLinear:h0,inverseLerp:u0,lerp:Xa,damp:f0,pingpong:d0,smoothstep:p0,smootherstep:m0,randInt:g0,randFloat:x0,randFloatSpread:_0,seededRandom:y0,degToRad:v0,radToDeg:M0,isPowerOfTwo:S0,ceilPowerOfTwo:b0,floorPowerOfTwo:Du,setQuaternionFromProperEuler:w0,normalize:Fu,denormalize:Uu},De=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(d!==_||c!==u||l!==f||h!==p){let m=c*u+l*f+h*p+d*_;m<0&&(u=-u,f=-f,p=-p,_=-_,m=-m);let x=1-o;if(m<.9995){let v=Math.acos(m),b=Math.sin(v);x=Math.sin(x*v)/b,o=Math.sin(o*v)/b,c=c*x+u*o,l=l*x+f*o,h=h*x+p*o,d=d*x+_*o}else{c=c*x+u*o,l=l*x+f*o,h=h*x+p*o,d=d*x+_*o;let v=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=v,l*=v,h*=v,d*=v}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*d+c*f-l*u,e[t+1]=c*p+h*u+l*d-o*f,e[t+2]=l*p+h*f+o*u-c*d,e[t+3]=h*p-o*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),f=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"YZX":this._x=u*h*d+l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d-u*f*p;break;case"XZY":this._x=u*h*d-l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d+u*f*p;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _h.copy(this).projectOnVector(e),this.sub(_h)}reflect(e){return this.sub(_h.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_h=new V,Xf=new Kt,ct=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],p=n[8],_=s[0],m=s[3],x=s[6],v=s[1],b=s[4],S=s[7],E=s[2],M=s[5],y=s[8];return r[0]=a*_+o*v+c*E,r[3]=a*m+o*b+c*M,r[6]=a*x+o*S+c*y,r[1]=l*_+h*v+d*E,r[4]=l*m+h*b+d*M,r[7]=l*x+h*S+d*y,r[2]=u*_+f*v+p*E,r[5]=u*m+f*b+p*M,r[8]=u*x+f*S+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,p=t*d+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=d*_,e[1]=(s*l-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=u*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return $s("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yh.makeScale(e,t)),this}rotate(e){return $s("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yh.makeRotation(-e)),this}translate(e,t){return $s("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yh=new ct,qf=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yf=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function T0(){let i={enabled:!0,workingColorSpace:Gn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ot&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ot&&(s.r=Wr(s.r),s.g=Wr(s.g),s.b=Wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ms?Ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gn]:{primaries:e,whitePoint:n,transfer:Ka,toXYZ:qf,fromXYZ:Yf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:e,whitePoint:n,transfer:Ot,toXYZ:qf,fromXYZ:Yf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}var yt=T0();function cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ar,Hl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ar===void 0&&(Ar=Kr("canvas")),Ar.width=e.width,Ar.height=e.height;let s=Ar.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ar}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Kr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=cs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(cs(t[n]/255)*255):t[n]=cs(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},A0=0,Jr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=Li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(vh(s[a].image)):r.push(vh(s[a]))}else r=vh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function vh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var E0=0,Mh=new V,yn=class i extends Gi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=li,s=li,r=en,a=di,o=pi,c=Kn,l=i.DEFAULT_ANISOTROPY,h=Ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=Li(),this.name="",this.source=new Jr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mh).x}get height(){return this.source.getSize(Mh).y}get depth(){return this.source.getSize(Mh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hi:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case qr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hi:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case qr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=vu;yn.DEFAULT_ANISOTROPY=1;var zt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],p=c[9],_=c[2],m=c[6],x=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,S=(f+1)/2,E=(x+1)/2,M=(h+u)/4,y=(d+_)/4,g=(p+m)/4;return b>S&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=M/n,r=y/n):S>E?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=M/s,r=g/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=y/r,s=g/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-_)/v,this.z=(u-h)/v,this.w=Math.acos((l+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wl=class extends Gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new yn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Jr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends Wl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ja=class extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xl=class extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var lt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,h,d,u,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,d,u,f,p,_,m)}set(e,t,n,s,r,a,o,c,l,h,d,u,f,p,_,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=o,x[13]=c,x[2]=l,x[6]=h,x[10]=d,x[14]=u,x[3]=f,x[7]=p,x[11]=_,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Er.setFromMatrixColumn(e,0).length(),r=1/Er.setFromMatrixColumn(e,1).length(),a=1/Er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,p=o*h,_=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+p*l,t[5]=u-_*l,t[9]=-o*c,t[2]=_-u*l,t[6]=p+f*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,f=c*d,p=l*h,_=l*d;t[0]=u+_*o,t[4]=p*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=_+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,f=c*d,p=l*h,_=l*d;t[0]=u-_*o,t[4]=-a*d,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,f=a*d,p=o*h,_=o*d;t[0]=c*h,t[4]=p*l-f,t[8]=u*l+_,t[1]=c*d,t[5]=_*l+u,t[9]=f*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,f=a*l,p=o*c,_=o*l;t[0]=c*h,t[4]=_-u*d,t[8]=p*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*d+p,t[10]=u-_*d}else if(e.order==="XZY"){let u=a*c,f=a*l,p=o*c,_=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+_,t[5]=a*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=o*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(R0,e,C0)}lookAt(e,t,n){let s=this.elements;return Jn.subVectors(e,t),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),Es.crossVectors(n,Jn),Es.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),Es.crossVectors(n,Jn)),Es.normalize(),sl.crossVectors(Jn,Es),s[0]=Es.x,s[4]=sl.x,s[8]=Jn.x,s[1]=Es.y,s[5]=sl.y,s[9]=Jn.y,s[2]=Es.z,s[6]=sl.z,s[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],p=n[2],_=n[6],m=n[10],x=n[14],v=n[3],b=n[7],S=n[11],E=n[15],M=s[0],y=s[4],g=s[8],T=s[12],P=s[1],L=s[5],F=s[9],B=s[13],I=s[2],N=s[6],H=s[10],z=s[14],re=s[3],Y=s[7],X=s[11],te=s[15];return r[0]=a*M+o*P+c*I+l*re,r[4]=a*y+o*L+c*N+l*Y,r[8]=a*g+o*F+c*H+l*X,r[12]=a*T+o*B+c*z+l*te,r[1]=h*M+d*P+u*I+f*re,r[5]=h*y+d*L+u*N+f*Y,r[9]=h*g+d*F+u*H+f*X,r[13]=h*T+d*B+u*z+f*te,r[2]=p*M+_*P+m*I+x*re,r[6]=p*y+_*L+m*N+x*Y,r[10]=p*g+_*F+m*H+x*X,r[14]=p*T+_*B+m*z+x*te,r[3]=v*M+b*P+S*I+E*re,r[7]=v*y+b*L+S*N+E*Y,r[11]=v*g+b*F+S*H+E*X,r[15]=v*T+b*B+S*z+E*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],_=e[7],m=e[11],x=e[15],v=c*f-l*u,b=o*f-l*d,S=o*u-c*d,E=a*f-l*h,M=a*u-c*h,y=a*d-o*h;return t*(_*v-m*b+x*S)-n*(p*v-m*E+x*M)+s*(p*b-_*E+x*y)-r*(p*S-_*M+m*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],_=e[13],m=e[14],x=e[15],v=t*o-n*a,b=t*c-s*a,S=t*l-r*a,E=n*c-s*o,M=n*l-r*o,y=s*l-r*c,g=h*_-d*p,T=h*m-u*p,P=h*x-f*p,L=d*m-u*_,F=d*x-f*_,B=u*x-f*m,I=v*B-b*F+S*L+E*P-M*T+y*g;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/I;return e[0]=(o*B-c*F+l*L)*N,e[1]=(s*F-n*B-r*L)*N,e[2]=(_*y-m*M+x*E)*N,e[3]=(u*M-d*y-f*E)*N,e[4]=(c*P-a*B-l*T)*N,e[5]=(t*B-s*P+r*T)*N,e[6]=(m*S-p*y-x*b)*N,e[7]=(h*y-u*S+f*b)*N,e[8]=(a*F-o*P+l*g)*N,e[9]=(n*P-t*F-r*g)*N,e[10]=(p*M-_*S+x*v)*N,e[11]=(d*S-h*M-f*v)*N,e[12]=(o*T-a*L-c*g)*N,e[13]=(t*L-n*T+s*g)*N,e[14]=(_*b-p*E-m*v)*N,e[15]=(h*E-d*b+u*v)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,p=r*d,_=a*h,m=a*d,x=o*d,v=c*l,b=c*h,S=c*d,E=n.x,M=n.y,y=n.z;return s[0]=(1-(_+x))*E,s[1]=(f+S)*E,s[2]=(p-b)*E,s[3]=0,s[4]=(f-S)*M,s[5]=(1-(u+x))*M,s[6]=(m+v)*M,s[7]=0,s[8]=(p+b)*y,s[9]=(m-v)*y,s[10]=(1-(u+_))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Er.set(s[0],s[1],s[2]).length(),o=Er.set(s[4],s[5],s[6]).length(),c=Er.set(s[8],s[9],s[10]).length();r<0&&(a=-a),wi.copy(this);let l=1/a,h=1/o,d=1/c;return wi.elements[0]*=l,wi.elements[1]*=l,wi.elements[2]*=l,wi.elements[4]*=h,wi.elements[5]*=h,wi.elements[6]*=h,wi.elements[8]*=d,wi.elements[9]*=d,wi.elements[10]*=d,t.setFromRotationMatrix(wi),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=ci,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),p,_;if(c)p=r/(a-r),_=a*r/(a-r);else if(o===ci)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Yr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ci,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),p,_;if(c)p=1/(a-r),_=a/(a-r);else if(o===ci)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===Yr)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Er=new V,wi=new lt,R0=new V(0,0,0),C0=new V(1,1,1),Es=new V,sl=new V,Jn=new V,Kf=new lt,Zf=new Kt,ui=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-vt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zf.setFromEuler(this),this.setFromQuaternion(Zf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},I0=0,Jf=new V,Rr=new Kt,ns=new lt,rl=new V,Pa=new V,P0=new V,L0=new Kt,jf=new V(1,0,0),$f=new V(0,1,0),Qf=new V(0,0,1),ed={type:"added"},N0={type:"removed"},Cr={type:"childadded",child:null},Sh={type:"childremoved",child:null},gt=class i extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new ui,n=new Kt,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new ct}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.premultiply(Rr),this}rotateX(e){return this.rotateOnAxis(jf,e)}rotateY(e){return this.rotateOnAxis($f,e)}rotateZ(e){return this.rotateOnAxis(Qf,e)}translateOnAxis(e,t){return Jf.copy(e).applyQuaternion(this.quaternion),this.position.add(Jf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jf,e)}translateY(e){return this.translateOnAxis($f,e)}translateZ(e){return this.translateOnAxis(Qf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?rl.copy(e):rl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(Pa,rl,this.up):ns.lookAt(rl,Pa,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),Rr.setFromRotationMatrix(ns),this.quaternion.premultiply(Rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ed),Cr.child=e,this.dispatchEvent(Cr),Cr.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(N0),Sh.child=e,this.dispatchEvent(Sh),Sh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ns.multiply(e.parent.matrixWorld)),e.applyMatrix4(ns),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ed),Cr.child=e,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,e,P0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,L0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};gt.DEFAULT_UP=new V(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bt=class extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},D0={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),x=this._getHandJoint(l,_);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;l.inputState.pinching&&u>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(D0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Sp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rs={h:0,s:0,l:0},al={h:0,s:0,l:0};function bh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=yt.workingColorSpace){if(e=Nu(e,1),t=vt(t,0,1),n=vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=bh(a,r,e+1/3),this.g=bh(a,r,e),this.b=bh(a,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=an){function n(r){r!==void 0&&parseFloat(r)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){let n=Sp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}copyLinearToSRGB(e){return this.r=Wr(e.r),this.g=Wr(e.g),this.b=Wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return yt.workingToColorSpace(Nn.copy(this),e),Math.round(vt(Nn.r*255,0,255))*65536+Math.round(vt(Nn.g*255,0,255))*256+Math.round(vt(Nn.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(Nn.copy(this),t);let n=Nn.r,s=Nn.g,r=Nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=an){yt.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,n=Nn.g,s=Nn.b;return e!==an?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Rs),this.setHSL(Rs.h+e,Rs.s+t,Rs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Rs),e.getHSL(al);let n=Xa(Rs.h,al.h,t),s=Xa(Rs.s,al.s,t),r=Xa(Rs.l,al.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new qe;qe.NAMES=Sp;var ja=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var nr=class extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ti=new V,is=new V,wh=new V,ss=new V,Ir=new V,Pr=new V,td=new V,Th=new V,Ah=new V,Eh=new V,Rh=new zt,Ch=new zt,Ih=new zt,ls=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ti.subVectors(e,t),s.cross(Ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ti.subVectors(s,t),is.subVectors(n,t),wh.subVectors(e,t);let a=Ti.dot(Ti),o=Ti.dot(is),c=Ti.dot(wh),l=is.dot(is),h=is.dot(wh),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-o*h)*u,p=(a*h-o*c)*u;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ss)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ss.x),c.addScaledVector(a,ss.y),c.addScaledVector(o,ss.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Rh.setScalar(0),Ch.setScalar(0),Ih.setScalar(0),Rh.fromBufferAttribute(e,t),Ch.fromBufferAttribute(e,n),Ih.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Rh,r.x),a.addScaledVector(Ch,r.y),a.addScaledVector(Ih,r.z),a}static isFrontFacing(e,t,n,s){return Ti.subVectors(n,t),is.subVectors(e,t),Ti.cross(is).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),is.subVectors(this.a,this.b),Ti.cross(is).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ir.subVectors(s,n),Pr.subVectors(r,n),Th.subVectors(e,n);let c=Ir.dot(Th),l=Pr.dot(Th);if(c<=0&&l<=0)return t.copy(n);Ah.subVectors(e,s);let h=Ir.dot(Ah),d=Pr.dot(Ah);if(h>=0&&d<=h)return t.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Ir,a);Eh.subVectors(e,r);let f=Ir.dot(Eh),p=Pr.dot(Eh);if(p>=0&&f<=p)return t.copy(r);let _=f*l-c*p;if(_<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(Pr,o);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return td.subVectors(r,s),o=(d-h)/(d-h+(f-p)),t.copy(s).addScaledVector(td,o);let x=1/(m+_+u);return a=_*x,o=u*x,t.copy(n).addScaledVector(Ir,a).addScaledVector(Pr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ai):Ai.fromBufferAttribute(r,a),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ol.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ol.copy(n.boundingBox)),ol.applyMatrix4(e.matrixWorld),this.union(ol)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(La),ll.subVectors(this.max,La),Lr.subVectors(e.a,La),Nr.subVectors(e.b,La),Dr.subVectors(e.c,La),Cs.subVectors(Nr,Lr),Is.subVectors(Dr,Nr),Ys.subVectors(Lr,Dr);let t=[0,-Cs.z,Cs.y,0,-Is.z,Is.y,0,-Ys.z,Ys.y,Cs.z,0,-Cs.x,Is.z,0,-Is.x,Ys.z,0,-Ys.x,-Cs.y,Cs.x,0,-Is.y,Is.x,0,-Ys.y,Ys.x,0];return!Ph(t,Lr,Nr,Dr,ll)||(t=[1,0,0,0,1,0,0,0,1],!Ph(t,Lr,Nr,Dr,ll))?!1:(cl.crossVectors(Cs,Is),t=[cl.x,cl.y,cl.z],Ph(t,Lr,Nr,Dr,ll))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rs=[new V,new V,new V,new V,new V,new V,new V,new V],Ai=new V,ol=new Qn,Lr=new V,Nr=new V,Dr=new V,Cs=new V,Is=new V,Ys=new V,La=new V,ll=new V,cl=new V,Ks=new V;function Ph(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ks.fromArray(i,r);let o=s.x*Math.abs(Ks.x)+s.y*Math.abs(Ks.y)+s.z*Math.abs(Ks.z),c=e.dot(Ks),l=t.dot(Ks),h=n.dot(Ks);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var fn=new V,hl=new De,U0=0,Pt=class extends Gi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:U0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Pu,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=e!==void 0?eh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)hl.fromBufferAttribute(this,t),hl.applyMatrix3(e),this.setXY(t,hl.x,hl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Uu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fu(e,this.array)}};var $a=class extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Qa=class extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Dt=class extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},F0=new Qn,Na=new V,Lh=new V,qn=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):F0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Na.subVectors(e,this.center);let t=Na.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Na,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Na.copy(e.center).add(Lh)),this.expandByPoint(Na.copy(e.center).sub(Lh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},O0=0,oi=new lt,Nh=new gt,Ur=new V,jn=new Qn,Da=new Qn,En=new V,Gt=class i extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(l0(e)?Qa:$a)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ct().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,n){return oi.makeTranslation(e,t,n),this.applyMatrix4(oi),this}scale(e,t,n){return oi.makeScale(e,t,n),this.applyMatrix4(oi),this}lookAt(e){return Nh.lookAt(e),Nh.updateMatrix(),this.applyMatrix4(Nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ur).negate(),this.translate(Ur.x,Ur.y,Ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Dt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Da.setFromBufferAttribute(o),this.morphTargetsRelative?(En.addVectors(jn.min,Da.min),jn.expandByPoint(En),En.addVectors(jn.max,Da.max),jn.expandByPoint(En)):(jn.expandByPoint(Da.min),jn.expandByPoint(Da.max))}jn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)En.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(En));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)En.fromBufferAttribute(o,l),c&&(Ur.fromBufferAttribute(e,l),En.add(Ur)),s=Math.max(s,n.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let T=0;T<n.count;T++)o[T]=new V,c[T]=new V;let h=new V,d=new V,u=new V,f=new De,p=new De,_=new De,m=new V,x=new V;function v(T,P,L){l[T]=l[P]=l[L]=1,h.fromBufferAttribute(n,T),d.fromBufferAttribute(n,P),u.fromBufferAttribute(n,L),f.fromBufferAttribute(r,T),p.fromBufferAttribute(r,P),_.fromBufferAttribute(r,L),d.sub(h),u.sub(h),p.sub(f),_.sub(f);let F=1/(p.x*_.y-_.x*p.y);isFinite(F)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(F),x.copy(u).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(F),o[T].add(m),o[P].add(m),o[L].add(m),c[T].add(x),c[P].add(x),c[L].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let T=0,P=b.length;T<P;++T){let L=b[T],F=L.start,B=L.count;for(let I=F,N=F+B;I<N;I+=3)v(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let S=new V,E=new V,M=new V,y=new V;function g(T){M.fromBufferAttribute(s,T),y.copy(M);let P=o[T];S.copy(P),S.sub(M.multiplyScalar(M.dot(P))).normalize(),E.crossVectors(y,P);let F=E.dot(c[T])<0?-1:1;a.setXYZW(T,S.x,S.y,S.z,F)}for(let T=0,P=n.count;T<P;++T)l[T]&&g(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new V,r=new V,a=new V,o=new V,c=new V,l=new V,h=new V,d=new V;if(e)for(let u=0,f=e.count;u<f;u+=3){let p=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)En.fromBufferAttribute(e,t),En.normalize(),e.setXYZ(t,En.x,En.y,En.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),f=0,p=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let x=0;x<h;x++)u[p++]=l[f++]}return new Pt(u,h,d)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ir=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Pu,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=nd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=nd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function nd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Li()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var kn=new V,Ns=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?eh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.applyMatrix4(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.applyNormalMatrix(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.transformDirection(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Za("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Za("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Uu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fu(e,this.data.array)}},Dh=new V,B0=new V,z0=new ct,Ei=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Dh.subVectors(n,t).cross(B0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Dh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||z0.getNormalMatrix(e),s=this.coplanarPoint(Dh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},k0=0,Dn=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=Bs,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fu,this.blendDst=du,this.blendEquation=fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ul,this.stencilZFail=Ul,this.stencilZPass=Ul,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ei().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new De().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},fi=class extends Dn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fr,Ua=new V,Or=new V,Br=new V,zr=new De,Fa=new De,bp=new lt,ul=new V,Oa=new V,fl=new V,id=new De,Uh=new De,sd=new De,Ri=class extends gt{constructor(e=new fi){if(super(),this.isSprite=!0,this.type="Sprite",Fr===void 0){Fr=new Gt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ir(t,5);Fr.setIndex([0,1,2,0,2,3]),Fr.setAttribute("position",new Ns(n,3,0,!1)),Fr.setAttribute("uv",new Ns(n,2,3,!1))}this.geometry=Fr,this.material=e,this.center=new De(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ot('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Or.setFromMatrixScale(this.matrixWorld),bp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Br.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Or.multiplyScalar(-Br.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;dl(ul.set(-.5,-.5,0),Br,a,Or,s,r),dl(Oa.set(.5,-.5,0),Br,a,Or,s,r),dl(fl.set(.5,.5,0),Br,a,Or,s,r),id.set(0,0),Uh.set(1,0),sd.set(1,1);let o=e.ray.intersectTriangle(ul,Oa,fl,!1,Ua);if(o===null&&(dl(Oa.set(-.5,.5,0),Br,a,Or,s,r),Uh.set(0,1),o=e.ray.intersectTriangle(ul,fl,Oa,!1,Ua),o===null))return;let c=e.ray.origin.distanceTo(Ua);c<e.near||c>e.far||t.push({distance:c,point:Ua.clone(),uv:ls.getInterpolation(Ua,ul,Oa,fl,id,Uh,sd,new De),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function dl(i,e,t,n,s,r){zr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Fa.x=r*zr.x-s*zr.y,Fa.y=s*zr.x+r*zr.y):Fa.copy(zr),i.copy(e),i.x+=Fa.x,i.y+=Fa.y,i.applyMatrix4(bp)}var as=new V,Fh=new V,pl=new V,ml=new V,Ds=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,as)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=as.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(as.copy(this.origin).addScaledVector(this.direction,t),as.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Fh.copy(e).add(t).multiplyScalar(.5),pl.copy(t).sub(e).normalize(),ml.copy(this.origin).sub(Fh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(pl),o=ml.dot(this.direction),c=-ml.dot(pl),l=ml.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*c-o,u=a*o-c,p=r*h,d>=0)if(u>=-p)if(u<=p){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=p?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Fh).addScaledVector(pl,u),f}intersectSphere(e,t){if(e.radius<0)return null;as.subVectors(e.center,this.origin);let n=as.dot(this.direction),s=as.dot(as)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,as)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,p=t.x-a.x,_=t.y-a.y,m=t.z-a.z,x=n.x-a.x,v=n.y-a.y,b=n.z-a.z,S=Math.abs(c),E=Math.abs(l),M=Math.abs(h),y,g,T,P,L,F,B,I,N,H,z,re;if(S>=E&&S>=M?(T=c,F=d,N=p,re=x,c>=0?(y=l,g=h,P=u,L=f,B=_,I=m,H=v,z=b):(y=h,g=l,P=f,L=u,B=m,I=_,H=b,z=v)):E>=M?(T=l,F=u,N=_,re=v,l>=0?(y=h,g=c,P=f,L=d,B=m,I=p,H=b,z=x):(y=c,g=h,P=d,L=f,B=p,I=m,H=x,z=b)):(T=h,F=f,N=m,re=b,h>=0?(y=c,g=l,P=d,L=u,B=p,I=_,H=x,z=v):(y=l,g=c,P=u,L=d,B=_,I=p,H=v,z=x)),T===0)return null;let Y=y/T,X=g/T,te=1/T,fe=P-Y*F,be=L-X*F,Q=B-Y*N,D=I-X*N,A=H-Y*re,k=z-X*re,O=A*D-k*Q,W=fe*k-be*A,$=Q*be-D*fe;if(s){if(O<0||W<0||$<0)return null}else if((O<0||W<0||$<0)&&(O>0||W>0||$>0))return null;let ee=O+W+$;if(ee===0)return null;let J=te*(O*F+W*N+$*re);return(ee>0?J<0:J>0)?null:this.at(J/ee,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Lt=class extends Dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rd=new lt,Zs=new Ds,gl=new qn,ad=new V,xl=new V,_l=new V,yl=new V,Oh=new V,vl=new V,od=new V,Ml=new V,ft=class extends gt{constructor(e=new Gt,t=new Lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){vl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(Oh.fromBufferAttribute(d,e),a?vl.addScaledVector(Oh,h):vl.addScaledVector(Oh.sub(t),h))}t.add(vl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gl.copy(n.boundingSphere),gl.applyMatrix4(r),Zs.copy(e.ray).recast(e.near),!(gl.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(gl,ad)===null||Zs.origin.distanceToSquared(ad)>(e.far-e.near)**2))&&(rd.copy(r).invert(),Zs.copy(e.ray).applyMatrix4(rd),!(n.boundingBox!==null&&Zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],x=a[m.materialIndex],v=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=v,E=b;S<E;S+=3){let M=o.getX(S),y=o.getX(S+1),g=o.getX(S+2);s=Sl(this,x,e,n,l,h,d,M,y,g),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=p,x=_;m<x;m+=3){let v=o.getX(m),b=o.getX(m+1),S=o.getX(m+2);s=Sl(this,a,e,n,l,h,d,v,b,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],x=a[m.materialIndex],v=Math.max(m.start,f.start),b=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let S=v,E=b;S<E;S+=3){let M=S,y=S+1,g=S+2;s=Sl(this,x,e,n,l,h,d,M,y,g),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=p,x=_;m<x;m+=3){let v=m,b=m+1,S=m+2;s=Sl(this,a,e,n,l,h,d,v,b,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function G0(i,e,t,n,s,r,a,o){let c;if(e.side===Mn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Ki,o),c===null)return null;Ml.copy(o),Ml.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ml);return l<t.near||l>t.far?null:{distance:l,point:Ml.clone(),object:i}}function Sl(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,xl),i.getVertexPosition(c,_l),i.getVertexPosition(l,yl);let h=G0(i,e,t,n,xl,_l,yl,od);if(h){let d=new V;ls.getBarycoord(od,xl,_l,yl,d),s&&(h.uv=ls.getInterpolatedAttribute(s,o,c,l,d,new De)),r&&(h.uv1=ls.getInterpolatedAttribute(r,o,c,l,d,new De)),a&&(h.normal=ls.getInterpolatedAttribute(a,o,c,l,d,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new V,materialIndex:0};ls.getNormal(xl,_l,yl,u.normal),h.face=u,h.barycoord=d}return h}var Ba=new zt,ld=new zt,cd=new zt,V0=new zt,hd=new lt,bl=new V,Bh=new qn,ud=new lt,zh=new Ds,eo=class extends ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=qh,this.bindMatrix=new lt,this.bindMatrixInverse=new lt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,bl),this.boundingBox.expandByPoint(bl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,bl),this.boundingSphere.expandByPoint(bl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bh.copy(this.boundingSphere),Bh.applyMatrix4(s),e.ray.intersectsSphere(Bh)!==!1&&(ud.copy(s).invert(),zh.copy(e.ray).applyMatrix4(ud),!(this.boundingBox!==null&&zh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,zh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new zt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===qh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===lp?this.bindMatrixInverse.copy(this.bindMatrix).invert():et("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;ld.fromBufferAttribute(s.attributes.skinIndex,e),cd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ba.copy(t),t.set(0,0,0,0)):(Ba.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ba.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=cd.getComponent(r);if(a!==0){let o=ld.getComponent(r);hd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(V0.copy(Ba).applyMatrix4(hd),a)}}return t.isVector4&&(t.w=Ba.w),t.applyMatrix4(this.bindMatrixInverse)}},Qr=class extends gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Vi=class extends yn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=on,h=on,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fd=new lt,H0=new lt,to=class i{constructor(e=[],t=[]){this.uuid=Li(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){et("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new lt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new lt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:H0;fd.multiplyMatrices(o,t[r]),fd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Vi(t,e,e,pi,ti);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(et("Skeleton: No bone found with UUID:",r),a=new Qr),this.bones.push(a),this.boneInverses.push(new lt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},us=class extends Pt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},kr=new lt,dd=new lt,wl=[],pd=new Qn,W0=new lt,za=new ft,ka=new qn,vn=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new us(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,W0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,kr),pd.copy(e.boundingBox).applyMatrix4(kr),this.boundingBox.union(pd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,kr),ka.copy(e.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(ka)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(za.geometry=this.geometry,za.material=this.material,za.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ka.copy(this.boundingSphere),ka.applyMatrix4(n),e.ray.intersectsSphere(ka)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,kr),dd.multiplyMatrices(n,kr),za.matrixWorld=dd,za.raycast(e,wl);for(let a=0,o=wl.length;a<o;a++){let c=wl[a];c.instanceId=r,c.object=this,t.push(c)}wl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vi(new Float32Array(s*this.count),s,this.count,vc,ti));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Js=new qn,X0=new De(.5,.5),Tl=new V,Us=class{constructor(e=new Ei,t=new Ei,n=new Ei,s=new Ei,r=new Ei,a=new Ei){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ci,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],_=r[9],m=r[10],x=r[11],v=r[12],b=r[13],S=r[14],E=r[15];if(s[0].setComponents(l-a,f-h,x-p,E-v).normalize(),s[1].setComponents(l+a,f+h,x+p,E+v).normalize(),s[2].setComponents(l+o,f+d,x+_,E+b).normalize(),s[3].setComponents(l-o,f-d,x-_,E-b).normalize(),n)s[4].setComponents(c,u,m,S).normalize(),s[5].setComponents(l-c,f-u,x-m,E-S).normalize();else if(s[4].setComponents(l-c,f-u,x-m,E-S).normalize(),t===ci)s[5].setComponents(l+c,f+u,x+m,E+S).normalize();else if(t===Yr)s[5].setComponents(c,u,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(e){Js.center.set(0,0,0);let t=X0.distanceTo(e.center);return Js.radius=.7071067811865476+t,Js.applyMatrix4(e.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Tl.x=s.normal.x>0?e.max.x:e.min.x,Tl.y=s.normal.y>0?e.max.y:e.min.y,Tl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Tl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},md=new lt,ql=class i{constructor(){this.coordinateSystem=ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];md.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Us),n[s].setFromProjectionMatrix(md,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Us),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ea=class extends Dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Yl=new V,Kl=new V,gd=new lt,Ga=new Ds,Al=new qn,kh=new V,xd=new V,sr=class extends gt{constructor(e=new Gt,t=new ea){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Yl.fromBufferAttribute(t,s-1),Kl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Yl.distanceTo(Kl);e.setAttribute("lineDistance",new Dt(n,1))}else et("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Al.copy(n.boundingSphere),Al.applyMatrix4(s),Al.radius+=r,e.ray.intersectsSphere(Al)===!1)return;gd.copy(s).invert(),Ga.copy(e.ray).applyMatrix4(gd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=f,m=p-1;_<m;_+=l){let x=h.getX(_),v=h.getX(_+1),b=El(this,e,Ga,c,x,v,_);b&&t.push(b)}if(this.isLineLoop){let _=h.getX(p-1),m=h.getX(f),x=El(this,e,Ga,c,_,m,p-1);x&&t.push(x)}}else{let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let _=f,m=p-1;_<m;_+=l){let x=El(this,e,Ga,c,_,_+1,_);x&&t.push(x)}if(this.isLineLoop){let _=El(this,e,Ga,c,p-1,f,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function El(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Yl.fromBufferAttribute(o,s),Kl.fromBufferAttribute(o,r),t.distanceSqToSegment(Yl,Kl,kh,xd)>n)return;kh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(kh);if(!(l<e.near||l>e.far))return{distance:l,point:xd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var _d=new V,yd=new V,no=class extends sr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)_d.fromBufferAttribute(t,s),yd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+_d.distanceTo(yd);e.setAttribute("lineDistance",new Dt(n,1))}else et("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},io=class extends sr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Hi=class extends Dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vd=new lt,jh=new Ds,Rl=new qn,Cl=new V,fs=class extends gt{constructor(e=new Gt,t=new Hi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rl.copy(n.boundingSphere),Rl.applyMatrix4(s),Rl.radius+=r,e.ray.intersectsSphere(Rl)===!1)return;vd.copy(s).invert(),jh.copy(e.ray).applyMatrix4(vd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let p=u,_=f;p<_;p++){let m=l.getX(p);Cl.fromBufferAttribute(d,m),Md(Cl,m,c,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,_=f;p<_;p++)Cl.fromBufferAttribute(d,p),Md(Cl,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Md(i,e,t,n,s,r,a){let o=jh.distanceSqToPoint(i);if(o<t){let c=new V;jh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var so=class extends yn{constructor(e=[],t=dr,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wi=class extends yn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ds=class extends yn{constructor(e,t,n=Ii,s,r,a,o=on,c=on,l,h=hs,d=1){if(h!==hs&&h!==vs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Jr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ro=class extends ds{constructor(e,t=Ii,n=dr,s,r,a=on,o=on,c,l=hs){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ao=class extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ut=class i extends Gt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(d,2));function p(_,m,x,v,b,S,E,M,y,g,T){let P=S/y,L=E/g,F=S/2,B=E/2,I=M/2,N=y+1,H=g+1,z=0,re=0,Y=new V;for(let X=0;X<H;X++){let te=X*L-B;for(let fe=0;fe<N;fe++){let be=fe*P-F;Y[_]=be*v,Y[m]=te*b,Y[x]=I,l.push(Y.x,Y.y,Y.z),Y[_]=0,Y[m]=0,Y[x]=M>0?1:-1,h.push(Y.x,Y.y,Y.z),d.push(fe/y),d.push(1-X/g),z+=1}}for(let X=0;X<g;X++)for(let te=0;te<y;te++){let fe=u+te+N*X,be=u+te+N*(X+1),Q=u+(te+1)+N*(X+1),D=u+(te+1)+N*X;c.push(fe,be,D),c.push(be,Q,D),re+=6}o.addGroup(f,re,T),f+=re,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var dn=class i extends Gt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,_=[],m=n/2,x=0;v(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Dt(d,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(f,2));function v(){let S=new V,E=new V,M=0,y=(t-e)/n;for(let g=0;g<=r;g++){let T=[],P=g/r,L=P*(t-e)+e;for(let F=0;F<=s;F++){let B=F/s,I=B*c+o,N=Math.sin(I),H=Math.cos(I);E.x=L*N,E.y=-P*n+m,E.z=L*H,d.push(E.x,E.y,E.z),S.set(N,y,H).normalize(),u.push(S.x,S.y,S.z),f.push(B,1-P),T.push(p++)}_.push(T)}for(let g=0;g<s;g++)for(let T=0;T<r;T++){let P=_[T][g],L=_[T+1][g],F=_[T+1][g+1],B=_[T][g+1];(e>0||T!==0)&&(h.push(P,L,B),M+=3),(t>0||T!==r-1)&&(h.push(L,F,B),M+=3)}l.addGroup(x,M,0),x+=M}function b(S){let E=p,M=new De,y=new V,g=0,T=S===!0?e:t,P=S===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,m*P,0),u.push(0,P,0),f.push(.5,.5),p++;let L=p;for(let F=0;F<=s;F++){let I=F/s*c+o,N=Math.cos(I),H=Math.sin(I);y.x=T*H,y.y=m*P,y.z=T*N,d.push(y.x,y.y,y.z),u.push(0,P,0),M.x=N*.5+.5,M.y=H*.5*P+.5,f.push(M.x,M.y),p++}for(let F=0;F<s;F++){let B=E+F,I=L+F;S===!0?h.push(I,I+1,B):h.push(I+1,I,B),g+=3}l.addGroup(x,g,S===!0?1:2),x+=g}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fs=class i extends dn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Zl=class i extends Gt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Dt(r,3)),this.setAttribute("normal",new Dt(r.slice(),3)),this.setAttribute("uv",new Dt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let b=new V,S=new V,E=new V;for(let M=0;M<t.length;M+=3)f(t[M+0],b),f(t[M+1],S),f(t[M+2],E),c(b,S,E,v)}function c(v,b,S,E){let M=E+1,y=[];for(let g=0;g<=M;g++){y[g]=[];let T=v.clone().lerp(S,g/M),P=b.clone().lerp(S,g/M),L=M-g;for(let F=0;F<=L;F++)F===0&&g===M?y[g][F]=T:y[g][F]=T.clone().lerp(P,F/L)}for(let g=0;g<M;g++)for(let T=0;T<2*(M-g)-1;T++){let P=Math.floor(T/2);T%2===0?(u(y[g][P+1]),u(y[g+1][P]),u(y[g][P])):(u(y[g][P+1]),u(y[g+1][P+1]),u(y[g+1][P]))}}function l(v){let b=new V;for(let S=0;S<r.length;S+=3)b.x=r[S+0],b.y=r[S+1],b.z=r[S+2],b.normalize().multiplyScalar(v),r[S+0]=b.x,r[S+1]=b.y,r[S+2]=b.z}function h(){let v=new V;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let S=m(v)/2/Math.PI+.5,E=x(v)/Math.PI+.5;a.push(S,1-E)}p(),d()}function d(){for(let v=0;v<a.length;v+=6){let b=a[v+0],S=a[v+2],E=a[v+4],M=Math.max(b,S,E),y=Math.min(b,S,E);M>.9&&y<.1&&(b<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,b){let S=v*3;b.x=e[S+0],b.y=e[S+1],b.z=e[S+2]}function p(){let v=new V,b=new V,S=new V,E=new V,M=new De,y=new De,g=new De;for(let T=0,P=0;T<r.length;T+=9,P+=6){v.set(r[T+0],r[T+1],r[T+2]),b.set(r[T+3],r[T+4],r[T+5]),S.set(r[T+6],r[T+7],r[T+8]),M.set(a[P+0],a[P+1]),y.set(a[P+2],a[P+3]),g.set(a[P+4],a[P+5]),E.copy(v).add(b).add(S).divideScalar(3);let L=m(E);_(M,P+0,v,L),_(y,P+2,b,L),_(g,P+4,S,L)}}function _(v,b,S,E){E<0&&v.x===1&&(a[b]=v.x-1),S.x===0&&S.z===0&&(a[b]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},oo=class i extends Zl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new De:new V);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],a=[],o=new V,c=new lt;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new V)}r[0]=new V,a[0]=new V;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(vt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(vt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ta=class extends ei{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new De){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jl=class extends ta{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ou(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Sd=new V,bd=new V,Gh=new Ou,Vh=new Ou,Hh=new Ou,jl=class extends ei{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(bd.subVectors(s[0],s[1]).add(s[0]),l=bd);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Sd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Sd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Gh.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,p,_,m),Vh.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,p,_,m),Hh.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(Gh.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Vh.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Hh.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(Gh.calc(c),Vh.calc(c),Hh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wd(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function q0(i,e){let t=1-i;return t*t*e}function Y0(i,e){return 2*(1-i)*i*e}function K0(i,e){return i*i*e}function qa(i,e,t,n){return q0(i,e)+Y0(i,t)+K0(i,n)}function Z0(i,e){let t=1-i;return t*t*t*e}function J0(i,e){let t=1-i;return 3*t*t*i*e}function j0(i,e){return 3*(1-i)*i*i*e}function $0(i,e){return i*i*i*e}function Ya(i,e,t,n,s){return Z0(i,e)+J0(i,t)+j0(i,n)+$0(i,s)}var lo=class extends ei{constructor(e=new De,t=new De,n=new De,s=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ya(e,s.x,r.x,a.x,o.x),Ya(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$l=class extends ei{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ya(e,s.x,r.x,a.x,o.x),Ya(e,s.y,r.y,a.y,o.y),Ya(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},co=class extends ei{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ql=class extends ei{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ho=class extends ei{constructor(e=new De,t=new De,n=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(qa(e,s.x,r.x,a.x),qa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ec=class extends ei{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(qa(e,s.x,r.x,a.x),qa(e,s.y,r.y,a.y),qa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(wd(o,c.x,l.x,h.x,d.x),wd(o,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new De().fromArray(s))}return this}},$h=Object.freeze({__proto__:null,ArcCurve:Jl,CatmullRomCurve3:jl,CubicBezierCurve:lo,CubicBezierCurve3:$l,EllipseCurve:ta,LineCurve:co,LineCurve3:Ql,QuadraticBezierCurve:ho,QuadraticBezierCurve3:ec,SplineCurve:uo}),tc=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $h[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new $h[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},fo=class extends tc{constructor(e){super(),this.type="Path",this.currentPoint=new De,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new co(this.currentPoint.clone(),new De(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ho(this.currentPoint.clone(),new De(e,t),new De(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new lo(this.currentPoint.clone(),new De(e,t),new De(n,s),new De(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new uo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new ta(e,t,n,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xi=class extends fo{constructor(e){super(e),this.uuid=Li(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new fo().fromJSON(s))}return this}};function Q0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=wp(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=sg(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,d=c;for(let u=t;u<s;u+=t){let f=i[u],p=i[u+1];f<o&&(o=f),p<c&&(c=p),f>h&&(h=f),p>d&&(d=p)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return po(r,a,t,o,c,l,0),a}function wp(i,e,t,n,s){let r;if(s===mg(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Td(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Td(a/n|0,i[a],i[a+1],r);return r&&na(r,r.next)&&(go(r),r=r.next),r}function rr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(na(t,t.next)||Qt(t.prev,t,t.next)===0)){if(go(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function po(i,e,t,n,s,r,a){if(!i)return;!a&&r&&cg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?tg(i,n,s,r):eg(i)){e.push(c.i,i.i,l.i),go(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=ng(rr(i),e),po(i,e,t,n,s,r,2)):a===2&&ig(i,e,t,n,s,r):po(rr(i),e,t,n,s,r,1);break}}}function eg(i){let e=i.prev,t=i,n=i.next;if(Qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),d=Math.min(o,c,l),u=Math.max(s,r,a),f=Math.max(o,c,l),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Va(s,o,r,c,a,l,p.x,p.y)&&Qt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function tg(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Qt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,c,l),p=Math.min(h,d,u),_=Math.max(o,c,l),m=Math.max(h,d,u),x=Qh(f,p,e,t,n),v=Qh(_,m,e,t,n),b=i.prevZ,S=i.nextZ;for(;b&&b.z>=x&&S&&S.z<=v;){if(b.x>=f&&b.x<=_&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&Va(o,h,c,d,l,u,b.x,b.y)&&Qt(b.prev,b,b.next)>=0||(b=b.prevZ,S.x>=f&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&Va(o,h,c,d,l,u,S.x,S.y)&&Qt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;b&&b.z>=x;){if(b.x>=f&&b.x<=_&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&Va(o,h,c,d,l,u,b.x,b.y)&&Qt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;S&&S.z<=v;){if(S.x>=f&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&Va(o,h,c,d,l,u,S.x,S.y)&&Qt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function ng(i,e){let t=i;do{let n=t.prev,s=t.next.next;!na(n,s)&&Ap(n,t,t.next,s)&&mo(n,s)&&mo(s,n)&&(e.push(n.i,t.i,s.i),go(t),go(t.next),t=i=s),t=t.next}while(t!==i);return rr(t)}function ig(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&fg(a,o)){let c=Ep(a,o);a=rr(a,a.next),c=rr(c,c.next),po(a,e,t,n,s,r,0),po(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function sg(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=wp(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(ug(l))}s.sort(rg);for(let r=0;r<s.length;r++)t=ag(s[r],t);return t}function rg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function ag(i,e){let t=og(i,e);if(!t)return e;let n=Ep(t,i);return rr(n,n.next),rr(t,t.next)}function og(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(na(i,t))return t;do{if(na(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Tp(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);mo(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&lg(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function lg(i,e){return Qt(i.prev,i,e.prev)<0&&Qt(e.next,i,i.next)<0}function cg(i,e,t,n){let s=i;do s.z===0&&(s.z=Qh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,hg(s)}function hg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Qh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ug(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Tp(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Va(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Tp(i,e,t,n,s,r,a,o)}function fg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!dg(i,e)&&(mo(i,e)&&mo(e,i)&&pg(i,e)&&(Qt(i.prev,i,e.prev)||Qt(i,e.prev,e))||na(i,e)&&Qt(i.prev,i,i.next)>0&&Qt(e.prev,e,e.next)>0)}function Qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function na(i,e){return i.x===e.x&&i.y===e.y}function Ap(i,e,t,n){let s=Pl(Qt(i,e,t)),r=Pl(Qt(i,e,n)),a=Pl(Qt(t,n,i)),o=Pl(Qt(t,n,e));return!!(s!==r&&a!==o||s===0&&Il(i,t,e)||r===0&&Il(i,n,e)||a===0&&Il(t,i,n)||o===0&&Il(t,e,n))}function Il(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Pl(i){return i>0?1:i<0?-1:0}function dg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ap(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function mo(i,e){return Qt(i.prev,i,i.next)<0?Qt(i,e,i.next)>=0&&Qt(i,i.prev,e)>=0:Qt(i,e,i.prev)<0||Qt(i,i.next,e)<0}function pg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ep(i,e){let t=eu(i.i,i.x,i.y),n=eu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Td(i,e,t,n){let s=eu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function go(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function eu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mg(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var tu=class{static triangulate(e,t,n=2){return Q0(e,t,n)}},js=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Ad(e),Ed(n,e);let a=e.length;t.forEach(Ad);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Ed(n,t[c]);let o=tu.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Ad(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ed(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ps=class i extends Gt{constructor(e=new Xi([new De(.5,.5),new De(-.5,.5),new De(-.5,-.5),new De(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Dt(s,3)),this.setAttribute("uv",new Dt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:gg,b,S=!1,E,M,y,g;if(x){b=x.getSpacedPoints(h),S=!0,u=!1;let ie=x.isCatmullRomCurve3?x.closed:!1;E=x.computeFrenetFrames(h,ie),M=new V,y=new V,g=new V}u||(m=0,f=0,p=0,_=0);let T=o.extractPoints(l),P=T.shape,L=T.holes;if(!js.isClockWise(P)){P=P.reverse();for(let ie=0,ne=L.length;ie<ne;ie++){let se=L[ie];js.isClockWise(se)&&(L[ie]=se.reverse())}}function B(ie){let se=10000000000000001e-36,ve=ie[0];for(let ue=1;ue<=ie.length;ue++){let q=ue%ie.length,le=ie[q],oe=le.x-ve.x,we=le.y-ve.y,Ie=oe*oe+we*we,U=Math.max(Math.abs(le.x),Math.abs(le.y),Math.abs(ve.x),Math.abs(ve.y)),Ge=se*U*U;if(Ie<=Ge){ie.splice(q,1),ue--;continue}ve=le}}B(P),L.forEach(B);let I=L.length,N=P;for(let ie=0;ie<I;ie++){let ne=L[ie];P=P.concat(ne)}function H(ie,ne,se){return ne||ot("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(ne,se)}let z=P.length;function re(ie,ne,se){let ve,ue,q,le=ie.x-ne.x,oe=ie.y-ne.y,we=se.x-ie.x,Ie=se.y-ie.y,U=le*le+oe*oe,Ge=le*Ie-oe*we;if(Math.abs(Ge)>Number.EPSILON){let Ve=Math.sqrt(U),nt=Math.sqrt(we*we+Ie*Ie),Re=ne.x-oe/Ve,at=ne.y+le/Ve,Xe=se.x-Ie/nt,Le=se.y+we/nt,C=((Xe-Re)*Ie-(Le-at)*we)/(le*Ie-oe*we);ve=Re+le*C-ie.x,ue=at+oe*C-ie.y;let w=ve*ve+ue*ue;if(w<=2)return new De(ve,ue);q=Math.sqrt(w/2)}else{let Ve=!1;le>Number.EPSILON?we>Number.EPSILON&&(Ve=!0):le<-Number.EPSILON?we<-Number.EPSILON&&(Ve=!0):Math.sign(oe)===Math.sign(Ie)&&(Ve=!0),Ve?(ve=-oe,ue=le,q=Math.sqrt(U)):(ve=le,ue=oe,q=Math.sqrt(U/2))}return new De(ve/q,ue/q)}let Y=[];for(let ie=0,ne=N.length,se=ne-1,ve=ie+1;ie<ne;ie++,se++,ve++)se===ne&&(se=0),ve===ne&&(ve=0),Y[ie]=re(N[ie],N[se],N[ve]);let X=[],te,fe=Y.concat();for(let ie=0,ne=I;ie<ne;ie++){let se=L[ie];te=[];for(let ve=0,ue=se.length,q=ue-1,le=ve+1;ve<ue;ve++,q++,le++)q===ue&&(q=0),le===ue&&(le=0),te[ve]=re(se[ve],se[q],se[le]);X.push(te),fe=fe.concat(te)}let be;if(m===0)be=js.triangulateShape(N,L);else{let ie=[],ne=[];for(let se=0;se<m;se++){let ve=se/m,ue=f*Math.cos(ve*Math.PI/2),q=p*Math.sin(ve*Math.PI/2)+_;for(let le=0,oe=N.length;le<oe;le++){let we=H(N[le],Y[le],q);W(we.x,we.y,-ue),ve===0&&ie.push(we)}for(let le=0,oe=I;le<oe;le++){let we=L[le];te=X[le];let Ie=[];for(let U=0,Ge=we.length;U<Ge;U++){let Ve=H(we[U],te[U],q);W(Ve.x,Ve.y,-ue),ve===0&&Ie.push(Ve)}ve===0&&ne.push(Ie)}}be=js.triangulateShape(ie,ne)}let Q=be.length,D=p+_;for(let ie=0;ie<z;ie++){let ne=u?H(P[ie],fe[ie],D):P[ie];S?(y.copy(E.normals[0]).multiplyScalar(ne.x),M.copy(E.binormals[0]).multiplyScalar(ne.y),g.copy(b[0]).add(y).add(M),W(g.x,g.y,g.z)):W(ne.x,ne.y,0)}for(let ie=1;ie<=h;ie++)for(let ne=0;ne<z;ne++){let se=u?H(P[ne],fe[ne],D):P[ne];S?(y.copy(E.normals[ie]).multiplyScalar(se.x),M.copy(E.binormals[ie]).multiplyScalar(se.y),g.copy(b[ie]).add(y).add(M),W(g.x,g.y,g.z)):W(se.x,se.y,d/h*ie)}for(let ie=m-1;ie>=0;ie--){let ne=ie/m,se=f*Math.cos(ne*Math.PI/2),ve=p*Math.sin(ne*Math.PI/2)+_;for(let ue=0,q=N.length;ue<q;ue++){let le=H(N[ue],Y[ue],ve);W(le.x,le.y,d+se)}for(let ue=0,q=L.length;ue<q;ue++){let le=L[ue];te=X[ue];for(let oe=0,we=le.length;oe<we;oe++){let Ie=H(le[oe],te[oe],ve);S?W(Ie.x,Ie.y+b[h-1].y,b[h-1].x+se):W(Ie.x,Ie.y,d+se)}}}A(),k();function A(){let ie=s.length/3;if(u){let ne=0,se=z*ne;for(let ve=0;ve<Q;ve++){let ue=be[ve];$(ue[2]+se,ue[1]+se,ue[0]+se)}ne=h+m*2,se=z*ne;for(let ve=0;ve<Q;ve++){let ue=be[ve];$(ue[0]+se,ue[1]+se,ue[2]+se)}}else{for(let ne=0;ne<Q;ne++){let se=be[ne];$(se[2],se[1],se[0])}for(let ne=0;ne<Q;ne++){let se=be[ne];$(se[0]+z*h,se[1]+z*h,se[2]+z*h)}}n.addGroup(ie,s.length/3-ie,0)}function k(){let ie=s.length/3,ne=0;O(N,ne),ne+=N.length;for(let se=0,ve=L.length;se<ve;se++){let ue=L[se];O(ue,ne),ne+=ue.length}n.addGroup(ie,s.length/3-ie,1)}function O(ie,ne){let se=ie.length;for(;--se>=0;){let ve=se,ue=se-1;ue<0&&(ue=ie.length-1);for(let q=0,le=h+m*2;q<le;q++){let oe=z*q,we=z*(q+1),Ie=ne+ve+oe,U=ne+ue+oe,Ge=ne+ue+we,Ve=ne+ve+we;ee(Ie,U,Ge,Ve)}}}function W(ie,ne,se){c.push(ie),c.push(ne),c.push(se)}function $(ie,ne,se){J(ie),J(ne),J(se);let ve=s.length/3,ue=v.generateTopUV(n,s,ve-3,ve-2,ve-1);Me(ue[0]),Me(ue[1]),Me(ue[2])}function ee(ie,ne,se,ve){J(ie),J(ne),J(ve),J(ne),J(se),J(ve);let ue=s.length/3,q=v.generateSideWallUV(n,s,ue-6,ue-3,ue-2,ue-1);Me(q[0]),Me(q[1]),Me(q[3]),Me(q[1]),Me(q[2]),Me(q[3])}function J(ie){s.push(c[ie*3+0]),s.push(c[ie*3+1]),s.push(c[ie*3+2])}function Me(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return xg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new $h[s.type]().fromJSON(s)),new i(n,e.options)}},gg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new De(r,a),new De(o,c),new De(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],f=e[s*3+1],p=e[s*3+2],_=e[r*3],m=e[r*3+1],x=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new De(a,1-c),new De(l,1-d),new De(u,1-p),new De(_,1-x)]:[new De(o,1-c),new De(h,1-d),new De(f,1-p),new De(m,1-x)]}};function xg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ln=class i extends Gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=e/o,u=t/c,f=[],p=[],_=[],m=[];for(let x=0;x<h;x++){let v=x*u-a;for(let b=0;b<l;b++){let S=b*d-r;p.push(S,-v,0),_.push(0,0,1),m.push(b/o),m.push(1-x/c)}}for(let x=0;x<c;x++)for(let v=0;v<o;v++){let b=v+l*x,S=v+l*(x+1),E=v+1+l*(x+1),M=v+1+l*x;f.push(b,S,M),f.push(S,E,M)}this.setIndex(f),this.setAttribute("position",new Dt(p,3)),this.setAttribute("normal",new Dt(_,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ar=class i extends Gt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],d=e,u=(t-e)/s,f=new V,p=new De;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let x=r+m/n*a;f.x=d*Math.cos(x),f.y=d*Math.sin(x),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}d+=u}for(let _=0;_<s;_++){let m=_*(n+1);for(let x=0;x<n;x++){let v=x+m,b=v,S=v+n+1,E=v+n+2,M=v+1;o.push(b,S,M),o.push(S,E,M)}}this.setIndex(o),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(l,3)),this.setAttribute("uv",new Dt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var xo=class i extends Gt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new V,u=new V,f=[],p=[],_=[],m=[];for(let x=0;x<=n;x++){let v=[],b=x/n,S=a+b*o,E=e*Math.cos(S),M=Math.sqrt(e*e-E*E),y=0;x===0&&a===0?y=.5/t:x===n&&c===Math.PI&&(y=-.5/t);for(let g=0;g<=t;g++){let T=g/t,P=s+T*r;d.x=-M*Math.cos(P),d.y=E,d.z=M*Math.sin(P),p.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(T+y,1-b),v.push(l++)}h.push(v)}for(let x=0;x<n;x++)for(let v=0;v<t;v++){let b=h[x][v+1],S=h[x][v],E=h[x+1][v],M=h[x+1][v+1];(x!==0||a>0)&&f.push(b,S,M),(x!==n-1||c<Math.PI)&&f.push(S,E,M)}this.setIndex(f),this.setAttribute("position",new Dt(p,3)),this.setAttribute("normal",new Dt(_,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ia=class i extends Gt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],d=[],u=new V,f=new V,p=new V;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let x=0;x<=s;x++){let v=x/s*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(x/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let x=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,b=(s+1)*(_-1)+m,S=(s+1)*_+m;c.push(x,v,S),c.push(v,b,S)}this.setIndex(c),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function gr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Rd(s))s.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Rd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Fn(i){let e={};for(let t=0;t<i.length;t++){let n=gr(i[t]);for(let s in n)e[s]=n[s]}return e}function Rd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _g(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var Rp={clone:gr,merge:Fn},yg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Un=class extends Dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yg,this.fragmentShader=vg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gr(e.uniforms),this.uniformsGroups=_g(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new De().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new zt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m4":this.uniforms[n].value=new lt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},nc=class extends Un{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ft=class extends Dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uo,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Vn=class extends Ft{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return $s('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){$s('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var _o=class extends Dn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uo,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=dc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ic=class extends Dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sc=class extends Dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ls(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ha(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Mg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Cd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Sg(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var qi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rc=class extends qi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kh,endingEnd:Kh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zh:r=e,o=2*t-n;break;case Jh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Zh:a=e,c=2*n-t;break;case Jh:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),_=p*p,m=_*p,x=-u*m+2*u*_-u*p,v=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*p+1,b=(-1-f)*m+(1.5+f)*_+.5*p,S=f*m-f*_;for(let E=0;E!==o;++E)r[E]=x*a[h+E]+v*a[l+E]+b*a[c+E]+S*a[d+E];return r}},ac=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},oc=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},lc=class extends qi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-t)/(s-t),_=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*_+a[c+m]*p;return r}let u=o*2,f=e-1;for(let p=0;p!==o;++p){let _=a[l+p],m=a[c+p],x=f*u+p*2,v=d[x],b=d[x+1],S=e*u+p*2,E=h[S],M=h[S+1],y=wg(n,t,v,E,s);r[p]=Cp(y,_,b,M,m)}return r}};function Cp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function bg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function wg(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Cp(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=bg(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ls(t,this.TimeBufferType),this.values=Ls(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ls(e.times,Array),values:Ls(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ha(e.settings)&&(n.settings={inTangents:Ls(e.settings.inTangents,Array),outTangents:Ls(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new lc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Qs:t=this.InterpolantFactoryMethodDiscrete;break;case er:t=this.InterpolantFactoryMethodLinear;break;case Dl:t=this.InterpolantFactoryMethodSmooth;break;case Yh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return er;case this.InterpolantFactoryMethodSmooth:return Dl;case this.InterpolantFactoryMethodBezier:return Yh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ha(this.settings)&&(Id(this.settings.inTangents,e),Id(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ha(this.settings)&&(Pd(this.settings.inTangents,e),Pd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ot("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ot("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){ot("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){ot("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&c0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){ot("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Dl,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*n,u=d-n,f=d+n;for(let p=0;p!==n;++p){let _=t[d+p];if(_!==t[u+p]||_!==t[f+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ha(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Id(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Pd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=er;var ms=class extends Yn{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Qs;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};yo.prototype.ValueTypeName="color";var gs=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};gs.prototype.ValueTypeName="number";var cc=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Kt.slerpFlat(r,0,a,l-o,a,l,c);return r}},xs=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new cc(this.times,this.values,this.getValueSize(),e)}};xs.prototype.ValueTypeName="quaternion";xs.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Yn{constructor(e,t,n){super(e,t,n)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Qs;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends Yn{constructor(e,t,n,s){super(e,t,n,s)}};Os.prototype.ValueTypeName="vector";var vo=class{constructor(e="",t=-1,n=[],s=cp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Li(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Ag(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Yn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=Mg(c);c=Cd(c,1,h),l=Cd(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new gs(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let d=h[1],u=s[d];u||(s[d]=u=[]),u.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Tg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return gs;case"vector":case"vector2":case"vector3":case"vector4":return Os;case"color":return yo;case"quaternion":return xs;case"bool":case"boolean":return ms;case"string":return _s}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Ag(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Tg(i.type);if(i.times===void 0){let n=[],s=[];Sg(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Ha(i.settings)&&(t.settings={inTangents:Ls(i.settings.inTangents,Float32Array),outTangents:Ls(i.settings.outTangents,Float32Array)}),t}var ki={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ld(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ld(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ld(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var hc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],p=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ip=new hc,Yi=class{constructor(e){this.manager=e!==void 0?e:Ip,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Yi.DEFAULT_MATERIAL_NAME="__DEFAULT";var os={},nu=class extends Error{constructor(e,t){super(e),this.response=t}},sa=class extends Yi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ki.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(os[e]!==void 0){os[e].push({onLoad:t,onProgress:n,onError:s});return}os[e]=[],os[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&et("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=os[e],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,p=f!==0,_=0,m=new ReadableStream({start(x){v();function v(){d.read().then(({done:b,value:S})=>{if(b)x.close();else{_+=S.byteLength;let E=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:f});for(let M=0,y=h.length;M<y;M++){let g=h[M];g.onProgress&&g.onProgress(E)}x.enqueue(S),v()}},b=>{x.error(b)})}}});return new Response(m)}else throw new nu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{ki.add(`file:${e}`,l);let h=os[e];delete os[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=os[e];if(h===void 0)throw this.manager.itemError(e),l;delete os[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Gr=new WeakMap,uc=class extends Yi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ki.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Gr.get(a);d===void 0&&(d=[],Gr.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Kr("img");function c(){h(),t&&t(this);let d=Gr.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Gr.delete(this),r.manager.itemEnd(e)}function l(d){h(),s&&s(d),ki.remove(`image:${e}`);let u=Gr.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onError&&p.onError(d)}Gr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ki.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Mo=class extends Yi{constructor(e){super(e)}load(e,t,n,s){let r=new yn,a=new uc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},or=class extends gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},So=class extends or{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Wh=new lt,Nd=new V,Dd=new V,ra=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=Kn,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Us,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Nd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nd),Dd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Dd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Wh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Wh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Yr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Wh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ll=new V,Nl=new Kt,zi=new V,bo=class extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ll,Nl,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ll,Nl,zi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ll,Nl,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ll,Nl,zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ps=new V,Ud=new De,Fd=new De,_n=class extends bo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(Wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z)}getViewSize(e,t){return this.getViewBounds(e,Ud,Fd),t.subVectors(Fd,Ud)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},iu=class extends ra{constructor(){super(new _n(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=tr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},wo=class extends or{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new iu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},su=class extends ra{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0}},Ci=class extends or{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new su}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},lr=class extends bo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ru=class extends ra{constructor(){super(new lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cr=class extends or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new ru}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ys=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Xh=new WeakMap,To=class extends Yi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&et("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&et("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ki.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Xh.has(a)===!0?(s&&s(Xh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ki.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Xh.set(c,l),ki.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ki.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Vr=-90,Hr=1,aa=class extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(Vr,Hr,e,t);s.layers=this.layers,this.add(s);let r=new _n(Vr,Hr,e,t);r.layers=this.layers,this.add(r);let a=new _n(Vr,Hr,e,t);a.layers=this.layers,this.add(a);let o=new _n(Vr,Hr,e,t);o.layers=this.layers,this.add(o);let c=new _n(Vr,Hr,e,t);c.layers=this.layers,this.add(c);let l=new _n(Vr,Hr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},fc=class extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var zu="\\[\\]\\.:\\/",Eg=new RegExp("["+zu+"]","g"),ku="[^"+zu+"]",Rg="[^"+zu.replace("\\.","")+"]",Cg=/((?:WC+[\/:])*)/.source.replace("WC",ku),Ig=/(WCOD+)?/.source.replace("WCOD",Rg),Pg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ku),Lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ku),Ng=new RegExp("^"+Cg+Ig+Pg+Lg+"$"),Dg=["material","materials","bones","map"],au=class{constructor(e,t,n){let s=n||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Eg,"")}static parseTrackName(e){let t=Ng.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Dg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;ot("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=au;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hM=new Float32Array(1);var Od=new lt,Ao=class{constructor(e,t,n=0,s=1/0){this.ray=new Ds(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new jr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ot("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Od.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Od),this}intersectObject(e,t=!0,n=[]){return ou(e,this,n,t),n.sort(Bd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)ou(e[s],this,n,t);return n.sort(Bd),n}};function Bd(i,e){return i.distance-e.distance}function ou(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)ou(r[a],e,t,!0)}}var lu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Gu(i,e,t,n){let s=Ug(n);switch(t){case Tu:return i*e;case vc:return i*e/s.components*s.byteLength;case Mc:return i*e/s.components*s.byteLength;case zs:return i*e*2/s.components*s.byteLength;case Sc:return i*e*2/s.components*s.byteLength;case Au:return i*e*3/s.components*s.byteLength;case pi:return i*e*4/s.components*s.byteLength;case bc:return i*e*4/s.components*s.byteLength;case Ro:case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Io:case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tc:case Ec:return Math.max(i,16)*Math.max(e,8)/4;case wc:case Ac:return Math.max(i,8)*Math.max(e,8)/2;case Rc:case Cc:case Pc:case Lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ic:case Lo:case Nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case zc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case kc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case qc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Kc:case Zc:case Jc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case jc:case $c:return Math.ceil(i/4)*Math.ceil(e/4)*8;case No:case Qc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ug(i){switch(i){case Kn:case Mu:return{byteLength:1,components:1};case ha:case Su:case Pi:return{byteLength:2,components:1};case _c:case yc:return{byteLength:2,components:4};case Ii:case xc:case ti:return{byteLength:4,components:1};case bu:case wu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function $p(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Og(i){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],_=d[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let _=d[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Bg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zg=`#ifdef USE_ALPHAHASH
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
#endif`,kg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wg=`#ifdef USE_AOMAP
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
#endif`,Xg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qg=`#ifdef USE_BATCHING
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
#endif`,Yg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jg=`#ifdef USE_IRIDESCENCE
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
#endif`,$g=`#ifdef USE_BUMPMAP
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
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ox=`#define PI 3.141592653589793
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
} // validated`,lx=`vec3 transformedNormal = objectNormal;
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
#endif`,cx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ux=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dx="gl_FragColor = linearToOutputTexel( gl_FragColor );",px=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mx=`#ifdef USE_ENVMAP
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
#endif`,gx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xx=`#ifdef USE_ENVMAP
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
#endif`,_x=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yx=`#ifdef USE_ENVMAP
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
#endif`,vx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wx=`#ifdef USE_GRADIENTMAP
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
}`,Tx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ax=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rx=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,Cx=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ix=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dx=`PhysicalMaterial material;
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
#endif`,Ux=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Fx=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ox=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Bx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zx=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yx=`#if defined( USE_POINTS_UV )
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
#endif`,Kx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jx=`#if defined( USE_MORPHCOLORS )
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
#endif`,$x=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qx=`#ifdef USE_MORPHTARGETS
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
#endif`,e_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,n_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,i_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,a_=`#ifdef USE_NORMALMAP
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
#endif`,o_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,l_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,h_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,p_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,m_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,x_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,__=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,v_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S_=`float getShadowMask() {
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
}`,b_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,w_=`#ifdef USE_SKINNING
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
#endif`,T_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A_=`#ifdef USE_SKINNING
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
#endif`,E_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,R_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P_=`#ifdef USE_TRANSMISSION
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
#endif`,L_=`#ifdef USE_TRANSMISSION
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
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,O_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B_=`uniform sampler2D t2D;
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
}`,z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H_=`#include <common>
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
}`,W_=`#if DEPTH_PACKING == 3200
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
}`,X_=`#define DISTANCE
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
}`,q_=`#define DISTANCE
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
}`,Y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z_=`uniform float scale;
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
}`,J_=`uniform vec3 diffuse;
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
}`,j_=`#include <common>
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
}`,$_=`uniform vec3 diffuse;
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
}`,Q_=`#define LAMBERT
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
}`,e1=`#define LAMBERT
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
}`,t1=`#define MATCAP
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
}`,n1=`#define MATCAP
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
}`,i1=`#define NORMAL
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
}`,s1=`#define NORMAL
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
}`,r1=`#define PHONG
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
}`,a1=`#define PHONG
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
}`,o1=`#define STANDARD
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
}`,l1=`#define STANDARD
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
}`,c1=`#define TOON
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
}`,h1=`#define TOON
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
}`,u1=`uniform float size;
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
}`,f1=`uniform vec3 diffuse;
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
}`,d1=`#include <common>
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
}`,p1=`uniform vec3 color;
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
}`,m1=`uniform float rotation;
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
}`,g1=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:Bg,alphahash_pars_fragment:zg,alphamap_fragment:kg,alphamap_pars_fragment:Gg,alphatest_fragment:Vg,alphatest_pars_fragment:Hg,aomap_fragment:Wg,aomap_pars_fragment:Xg,batching_pars_vertex:qg,batching_vertex:Yg,begin_vertex:Kg,beginnormal_vertex:Zg,bsdfs:Jg,iridescence_fragment:jg,bumpmap_pars_fragment:$g,clipping_planes_fragment:Qg,clipping_planes_pars_fragment:ex,clipping_planes_pars_vertex:tx,clipping_planes_vertex:nx,color_fragment:ix,color_pars_fragment:sx,color_pars_vertex:rx,color_vertex:ax,common:ox,defaultnormal_vertex:lx,displacementmap_pars_vertex:cx,displacementmap_vertex:hx,emissivemap_fragment:ux,emissivemap_pars_fragment:fx,colorspace_fragment:dx,colorspace_pars_fragment:px,envmap_fragment:mx,envmap_common_pars_fragment:gx,envmap_pars_fragment:xx,envmap_pars_vertex:_x,envmap_physical_pars_fragment:Cx,envmap_vertex:yx,fog_vertex:vx,fog_pars_vertex:Mx,fog_fragment:Sx,fog_pars_fragment:bx,gradientmap_pars_fragment:wx,lightmap_pars_fragment:Tx,lights_lambert_fragment:Ax,lights_lambert_pars_fragment:Ex,lights_pars_begin:Rx,lights_toon_fragment:Ix,lights_toon_pars_fragment:Px,lights_phong_fragment:Lx,lights_phong_pars_fragment:Nx,lights_physical_fragment:Dx,lights_physical_pars_fragment:Ux,lights_fragment_begin:Fx,lights_fragment_maps:Ox,lights_fragment_end:Bx,lightprobes_pars_fragment:zx,logdepthbuf_fragment:kx,logdepthbuf_pars_fragment:Gx,logdepthbuf_pars_vertex:Vx,logdepthbuf_vertex:Hx,map_fragment:Wx,map_pars_fragment:Xx,map_particle_fragment:qx,map_particle_pars_fragment:Yx,metalnessmap_fragment:Kx,metalnessmap_pars_fragment:Zx,morphinstance_vertex:Jx,morphcolor_vertex:jx,morphnormal_vertex:$x,morphtarget_pars_vertex:Qx,morphtarget_vertex:e_,normal_fragment_begin:t_,normal_fragment_maps:n_,normal_pars_fragment:i_,normal_pars_vertex:s_,normal_vertex:r_,normalmap_pars_fragment:a_,clearcoat_normal_fragment_begin:o_,clearcoat_normal_fragment_maps:l_,clearcoat_pars_fragment:c_,iridescence_pars_fragment:h_,opaque_fragment:u_,packing:f_,premultiplied_alpha_fragment:d_,project_vertex:p_,dithering_fragment:m_,dithering_pars_fragment:g_,roughnessmap_fragment:x_,roughnessmap_pars_fragment:__,shadowmap_pars_fragment:y_,shadowmap_pars_vertex:v_,shadowmap_vertex:M_,shadowmask_pars_fragment:S_,skinbase_vertex:b_,skinning_pars_vertex:w_,skinning_vertex:T_,skinnormal_vertex:A_,specularmap_fragment:E_,specularmap_pars_fragment:R_,tonemapping_fragment:C_,tonemapping_pars_fragment:I_,transmission_fragment:P_,transmission_pars_fragment:L_,uv_pars_fragment:N_,uv_pars_vertex:D_,uv_vertex:U_,worldpos_vertex:F_,background_vert:O_,background_frag:B_,backgroundCube_vert:z_,backgroundCube_frag:k_,cube_vert:G_,cube_frag:V_,depth_vert:H_,depth_frag:W_,distance_vert:X_,distance_frag:q_,equirect_vert:Y_,equirect_frag:K_,linedashed_vert:Z_,linedashed_frag:J_,meshbasic_vert:j_,meshbasic_frag:$_,meshlambert_vert:Q_,meshlambert_frag:e1,meshmatcap_vert:t1,meshmatcap_frag:n1,meshnormal_vert:i1,meshnormal_frag:s1,meshphong_vert:r1,meshphong_frag:a1,meshphysical_vert:o1,meshphysical_frag:l1,meshtoon_vert:c1,meshtoon_frag:h1,points_vert:u1,points_frag:f1,shadow_vert:d1,shadow_frag:p1,sprite_vert:m1,sprite_frag:g1},We={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},ji={basic:{uniforms:Fn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Fn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Fn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Fn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Fn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new qe(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Fn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Fn([We.points,We.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Fn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Fn([We.common,We.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Fn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Fn([We.sprite,We.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:Fn([We.common,We.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:Fn([We.lights,We.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};ji.physical={uniforms:Fn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var th={r:0,b:0,g:0},x1=new lt,Qp=new ct;Qp.set(-1,0,0,0,1,0,0,0,1);function _1(i,e,t,n,s,r){let a=new qe(0),o=s===!0?0:1,c,l,h=null,d=0,u=null;function f(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let S=v.backgroundBlurriness>0;b=e.get(b,S)}return b}function p(v){let b=!1,S=f(v);S===null?m(a,o):S&&S.isColor&&(m(S,1),b=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,b){let S=f(b);S&&S.isCubeTexture?(l===void 0&&(l=new ft(new Ut(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:gr(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,M,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(x1.makeRotationFromEuler(b.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Qp),l.material.toneMapped=yt.getTransfer(S.colorSpace)!==Ot,(h!==S||d!==S.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,d=S.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new ft(new ln(2,2),new Un({name:"BackgroundMaterial",uniforms:gr(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=yt.getTransfer(S.colorSpace)!==Ot,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,d=S.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,b){v.getRGB(th,Bu(i)),t.buffers.color.setClear(th.r,th.g,th.b,b,r)}function x(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:p,addToRenderList:_,dispose:x}}function y1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,F,B,I,N){let H=!1,z=d(L,I,B,F);r!==z&&(r=z,l(r.object)),H=f(L,I,B,N),H&&p(L,I,B,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,S(L,F,B,I),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function d(L,F,B,I){let N=I.wireframe===!0,H=n[F.id];H===void 0&&(H={},n[F.id]=H);let z=L.isInstancedMesh===!0?L.id:0,re=H[z];re===void 0&&(re={},H[z]=re);let Y=re[B.id];Y===void 0&&(Y={},re[B.id]=Y);let X=Y[N];return X===void 0&&(X=u(c()),Y[N]=X),X}function u(L){let F=[],B=[],I=[];for(let N=0;N<t;N++)F[N]=0,B[N]=0,I[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:B,attributeDivisors:I,object:L,attributes:{},index:null}}function f(L,F,B,I){let N=r.attributes,H=F.attributes,z=0,re=B.getAttributes();for(let Y in re)if(re[Y].location>=0){let te=N[Y],fe=H[Y];if(fe===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(fe=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(fe=L.instanceColor)),te===void 0||te.attribute!==fe||fe&&te.data!==fe.data)return!0;z++}return r.attributesNum!==z||r.index!==I}function p(L,F,B,I){let N={},H=F.attributes,z=0,re=B.getAttributes();for(let Y in re)if(re[Y].location>=0){let te=H[Y];te===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(te=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(te=L.instanceColor));let fe={};fe.attribute=te,te&&te.data&&(fe.data=te.data),N[Y]=fe,z++}r.attributes=N,r.attributesNum=z,r.index=I}function _(){let L=r.newAttributes;for(let F=0,B=L.length;F<B;F++)L[F]=0}function m(L){x(L,0)}function x(L,F){let B=r.newAttributes,I=r.enabledAttributes,N=r.attributeDivisors;B[L]=1,I[L]===0&&(i.enableVertexAttribArray(L),I[L]=1),N[L]!==F&&(i.vertexAttribDivisor(L,F),N[L]=F)}function v(){let L=r.newAttributes,F=r.enabledAttributes;for(let B=0,I=F.length;B<I;B++)F[B]!==L[B]&&(i.disableVertexAttribArray(B),F[B]=0)}function b(L,F,B,I,N,H,z){z===!0?i.vertexAttribIPointer(L,F,B,N,H):i.vertexAttribPointer(L,F,B,I,N,H)}function S(L,F,B,I){_();let N=I.attributes,H=B.getAttributes(),z=F.defaultAttributeValues;for(let re in H){let Y=H[re];if(Y.location>=0){let X=N[re];if(X===void 0&&(re==="instanceMatrix"&&L.instanceMatrix&&(X=L.instanceMatrix),re==="instanceColor"&&L.instanceColor&&(X=L.instanceColor)),X!==void 0){let te=X.normalized,fe=X.itemSize,be=e.get(X);if(be===void 0)continue;let Q=be.buffer,D=be.type,A=be.bytesPerElement,k=D===i.INT||D===i.UNSIGNED_INT||X.gpuType===xc;if(X.isInterleavedBufferAttribute){let O=X.data,W=O.isInterleavedBuffer===!0?O.stride:O.itemSize,$=X.offset;if(O.isInstancedInterleavedBuffer||O.isInstancedBufferAttribute){for(let ee=0;ee<Y.locationSize;ee++)x(Y.location+ee,O.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ee=0;ee<Y.locationSize;ee++)m(Y.location+ee);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let ee=0;ee<Y.locationSize;ee++)b(Y.location+ee,fe/Y.locationSize,D,te,W*A,($+fe/Y.locationSize*ee)*A,k)}else{if(X.isInstancedBufferAttribute){for(let O=0;O<Y.locationSize;O++)x(Y.location+O,X.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let O=0;O<Y.locationSize;O++)m(Y.location+O);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let O=0;O<Y.locationSize;O++)b(Y.location+O,fe/Y.locationSize,D,te,fe*A,fe/Y.locationSize*O*A,k)}}else if(z!==void 0){let te=z[re];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(Y.location,te);break;case 3:i.vertexAttrib3fv(Y.location,te);break;case 4:i.vertexAttrib4fv(Y.location,te);break;default:i.vertexAttrib1fv(Y.location,te)}}}}v()}function E(){T();for(let L in n){let F=n[L];for(let B in F){let I=F[B];for(let N in I){let H=I[N];for(let z in H)h(H[z].object),delete H[z];delete I[N]}}delete n[L]}}function M(L){if(n[L.id]===void 0)return;let F=n[L.id];for(let B in F){let I=F[B];for(let N in I){let H=I[N];for(let z in H)h(H[z].object),delete H[z];delete I[N]}}delete n[L.id]}function y(L){for(let F in n){let B=n[F];for(let I in B){let N=B[I];if(N[L.id]===void 0)continue;let H=N[L.id];for(let z in H)h(H[z].object),delete H[z];delete N[L.id]}}}function g(L){for(let F in n){let B=n[F],I=L.isInstancedMesh===!0?L.id:0,N=B[I];if(N!==void 0){for(let H in N){let z=N[H];for(let re in z)h(z[re].object),delete z[re];delete N[H]}delete B[I],Object.keys(B).length===0&&delete n[F]}}}function T(){P(),a=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:P,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:g,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function v1(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function M1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==pi&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let g=y===Pi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Kn&&y!==ti&&!g&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(et("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:S,maxSamples:E,samples:M}}function S1(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Ei,o=new ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,x=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,b=v*4,S=x.clippingState||null;c.value=S,S=h(p,u,b,f);for(let E=0;E!==b;++E)S[E]=t[E];x.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,p){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=c.value,p!==!0||m===null){let x=f+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<x)&&(m=new Float32Array(x));for(let b=0,S=f;b!==_;++b,S+=4)a.copy(d[b]).applyMatrix4(v,o),a.normal.toArray(m,S),m[S+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Bo=class extends $n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new so(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ut(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:ur});r.uniforms.tEquirect.value=t;let a=new ft(s,r),o=t.minFilter;return t.minFilter===di&&(t.minFilter=en),new aa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Pp=256,b1=3,w1=20,em=256,tm=16,T1=3,A1=new V,E1=new qe,pa=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new aa(1,10,null),this._boxMesh=new ft(new Ut(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=A1}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(E1));let m=new aa(n,s,h);return m.position.copy(o),m.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Np(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Pp,Du(e))}_fromTexture(e,t){e.mapping===dr||e.mapping===la?this._setSize(e.image.length===0?Pp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Lp(e,!1,!1),n=Math.log2(e)-b1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Lp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===dr||e.mapping===la?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Np()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=R1(),this._integrationMaterial=C1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/tm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-T1)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(em*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=I1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Lp(i,e,t){return new Bo(i,{minFilter:di,generateMipmaps:e,type:Pi,colorSpace:Gn,depthBuffer:t})}function zo(i,e,t){return new Un({name:i,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:Mn,blending:ur,depthTest:!1,depthWrite:!1})}function R1(){return zo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${em}u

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
	`)}function C1(){return zo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tm}},`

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
	`)}function I1(){return zo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w1}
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
	`)}function Np(){return zo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Dp(){return zo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function P1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===pc||f===mc)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new Bo(p.height);return _.fromEquirectangularTexture(i,u),e.set(u,_),u.addEventListener("dispose",l),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===pc||f===mc,_=f===dr||f===la;if(p||_){let m=t.get(u),x=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new pa(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return p&&v&&v.height>0||_&&v&&c(v)?(n===null&&(n=new pa(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===pc?u.mapping=dr:f===mc&&(u.mapping=la),u}function c(u){let f=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&f++;return f===p}function l(u){let f=u.target;f.removeEventListener("dispose",l);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function L1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&$s("WebGLRenderer: "+n+" extension not supported."),s}}}function N1(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function d(p){let _=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let v=_!==null?_.array.length:m.array.length/3-1,b=m.count>=65535?Qa:$a,S=new b(Math.ceil(v/3)*6,1),E=S.array;if(_!==null){let y=_.array;x=_.version;for(let g=0,T=0;g<v;g+=3){let P=y[g+0],L=y[g+1],F=y[g+2];E[T++]=P,E[T++]=L,E[T++]=L,E[T++]=F,E[T++]=F,E[T++]=P}}else{x=m.version;for(let y=0,g=0;y<v;y+=3){let T=y+0,P=y+1,L=y+2;E[g++]=T,E[g++]=P,E[g++]=P,E[g++]=L,E[g++]=L,E[g++]=T}}S.version=x;let M=r.get(p);M&&e.remove(M),r.set(p,S)}function u(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function D1(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function l(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=u[m];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function U1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function F1(i,e,t){let n=new WeakMap,s=new zt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let T=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let S=o.attributes.position.count*b,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let M=new Float32Array(S*E*4*d),y=new Ja(M,S,E,d);y.type=ti,y.needsUpdate=!0;let g=b*4;for(let P=0;P<d;P++){let L=m[P],F=x[P],B=v[P],I=S*E*4*P;for(let N=0;N<L.count;N++){let H=N*g;f===!0&&(s.fromBufferAttribute(L,N),M[I+H+0]=s.x,M[I+H+1]=s.y,M[I+H+2]=s.z,M[I+H+3]=0),p===!0&&(s.fromBufferAttribute(F,N),M[I+H+4]=s.x,M[I+H+5]=s.y,M[I+H+6]=s.z,M[I+H+7]=0),_===!0&&(s.fromBufferAttribute(B,N),M[I+H+8]=s.x,M[I+H+9]=s.y,M[I+H+10]=s.z,M[I+H+11]=B.itemSize===4?s.w:1)}}u={count:d,texture:y,size:new De(S,E)},n.set(o,u),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function O1(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var B1={[pu]:"LINEAR_TONE_MAPPING",[mu]:"REINHARD_TONE_MAPPING",[gu]:"CINEON_TONE_MAPPING",[Eo]:"ACES_FILMIC_TONE_MAPPING",[_u]:"AGX_TONE_MAPPING",[yu]:"NEUTRAL_TONE_MAPPING",[xu]:"CUSTOM_TONE_MAPPING"};function z1(i,e,t,n,s,r){let a=new $n(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Gt;h.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Dt([0,2,0,0,2,0],2));let d=new nc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ft(h,d),f=new lr(-1,1,1,-1,0,1),p=null,_=null,m=!1,x,v=null,b=[],S=!1;this.setSize=function(E,M){a.setSize(E,M),o!==null&&o.setSize(E,M),c!==null&&c.setSize(E,M);for(let y=0;y<b.length;y++){let g=b[y];g.setSize&&g.setSize(E,M)}},this.setEffects=function(E){b=E,S=b.length>0&&b[0].isRenderPass===!0;let M=a.width,y=a.height;b.length>0&&o===null&&(o=new $n(M,y,{type:Pi,depthBuffer:!1,stencilBuffer:!1}),c=new $n(M,y,{type:Pi,depthBuffer:!1,stencilBuffer:!1}));let g=s===!0&&b.some(T=>T.needsDepthTexture===!0);g!==(a.depthTexture!==null)&&(g===!0&&l===null&&(l=new ds(M,y),r===!0&&(l.format=vs,l.type=mr)),a.dispose(),a.depthTexture=g?l:null,a.resolveDepthBuffer=g,a.storeMultisampledDepthBuffer=g);for(let T=0;T<b.length;T++){let P=b[T];P.setSize&&P.setSize(M,y),g&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(E,M){if(m||E.toneMapping===Zi&&b.length===0)return!1;if(v=M,M!==null){let y=M.width,g=M.height;(a.width!==y||a.height!==g)&&this.setSize(y,g)}return S===!1&&E.setRenderTarget(a),x=E.toneMapping,E.toneMapping=Zi,!0},this.hasRenderPass=function(){return S},this.end=function(E,M){E.toneMapping=x,m=!0;let y=a,g=o;for(let T=0;T<b.length;T++){let P=b[T];P.enabled!==!1&&(P.render(E,g,y,M),P.needsSwap!==!1&&(y=g,g=g===o?c:o))}if(p!==E.outputColorSpace||_!==E.toneMapping){p=E.outputColorSpace,_=E.toneMapping,d.defines={},yt.getTransfer(p)===Ot&&(d.defines.SRGB_TRANSFER="");let T=B1[_];T&&(d.defines[T]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,E.setRenderTarget(v),E.render(u,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var nm=new yn,im=new ds(1,1),sm=new ro(1),rm=new Ja,am=new Xl,om=new so,Up=[],Fp=[],Op=new Float32Array(16),Bp=new Float32Array(9),zp=new Float32Array(4);function ma(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Up[s];if(r===void 0&&(r=new Float32Array(s),Up[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function bn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function wn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function sh(i,e){let t=Fp[e];t===void 0&&(t=new Int32Array(e),Fp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function k1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function G1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2fv(this.addr,e),wn(t,e)}}function V1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;i.uniform3fv(this.addr,e),wn(t,e)}}function H1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4fv(this.addr,e),wn(t,e)}}function W1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),wn(t,e)}else{if(bn(t,n))return;zp.set(n),i.uniformMatrix2fv(this.addr,!1,zp),wn(t,n)}}function X1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),wn(t,e)}else{if(bn(t,n))return;Bp.set(n),i.uniformMatrix3fv(this.addr,!1,Bp),wn(t,n)}}function q1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),wn(t,e)}else{if(bn(t,n))return;Op.set(n),i.uniformMatrix4fv(this.addr,!1,Op),wn(t,n)}}function Y1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function K1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2iv(this.addr,e),wn(t,e)}}function Z1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;i.uniform3iv(this.addr,e),wn(t,e)}}function J1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4iv(this.addr,e),wn(t,e)}}function j1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2uiv(this.addr,e),wn(t,e)}}function Q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;i.uniform3uiv(this.addr,e),wn(t,e)}}function ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4uiv(this.addr,e),wn(t,e)}}function rh(i){return i.version===0&&(i.compareFunction=Iu,i.needsUpdate=!0),i}function ty(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=rh(im):r=nm,t.setTexture2D(e||r,s)}function ny(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||am,s)}function iy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=rh(sm):r=om,t.setTextureCube(e||r,s)}function sy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||rm,s)}function ry(i){switch(i){case 5126:return k1;case 35664:return G1;case 35665:return V1;case 35666:return H1;case 35674:return W1;case 35675:return X1;case 35676:return q1;case 5124:case 35670:return Y1;case 35667:case 35671:return K1;case 35668:case 35672:return Z1;case 35669:case 35673:return J1;case 5125:return j1;case 36294:return $1;case 36295:return Q1;case 36296:return ey;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return iy;case 36289:case 36303:case 36311:case 36292:return sy}}function ay(i,e){i.uniform1fv(this.addr,e)}function oy(i,e){let t=ma(e,this.size,2);i.uniform2fv(this.addr,t)}function ly(i,e){let t=ma(e,this.size,3);i.uniform3fv(this.addr,t)}function cy(i,e){let t=ma(e,this.size,4);i.uniform4fv(this.addr,t)}function hy(i,e){let t=ma(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function uy(i,e){let t=ma(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function fy(i,e){let t=ma(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function dy(i,e){i.uniform1iv(this.addr,e)}function py(i,e){i.uniform2iv(this.addr,e)}function my(i,e){i.uniform3iv(this.addr,e)}function gy(i,e){i.uniform4iv(this.addr,e)}function xy(i,e){i.uniform1uiv(this.addr,e)}function _y(i,e){i.uniform2uiv(this.addr,e)}function yy(i,e){i.uniform3uiv(this.addr,e)}function vy(i,e){i.uniform4uiv(this.addr,e)}function My(i,e,t){let n=this.cache,s=e.length,r=sh(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=rh(im):a=nm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Sy(i,e,t){let n=this.cache,s=e.length,r=sh(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||am,r[a])}function by(i,e,t){let n=this.cache,s=e.length,r=sh(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=rh(sm):a=om;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function wy(i,e,t){let n=this.cache,s=e.length,r=sh(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||rm,r[a])}function Ty(i){switch(i){case 5126:return ay;case 35664:return oy;case 35665:return ly;case 35666:return cy;case 35674:return hy;case 35675:return uy;case 35676:return fy;case 5124:case 35670:return dy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return xy;case 36294:return _y;case 36295:return yy;case 36296:return vy;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return Sy;case 35680:case 36300:case 36308:case 36293:return by;case 36289:case 36303:case 36311:case 36292:return wy}}var Wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ry(t.type)}},Xu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ty(t.type)}},qu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Vu=/(\w+)(\])?(\[|\.)?/g;function kp(i,e){i.seq.push(e),i.map[e.id]=e}function Ay(i,e,t){let n=i.name,s=n.length;for(Vu.lastIndex=0;;){let r=Vu.exec(n),a=Vu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){kp(t,l===void 0?new Wu(o,i,e):new Xu(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new qu(o),kp(t,d)),t=d}}}var da=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Ay(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Gp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ey=37297,Ry=0;function Cy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Vp=new ct;function Iy(i){yt._getMatrix(Vp,yt.workingColorSpace,i);let e=`mat3( ${Vp.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(i)){case Ka:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Cy(i.getShaderSource(e),o)}else return r}function Py(i,e){let t=Iy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ly={[pu]:"Linear",[mu]:"Reinhard",[gu]:"Cineon",[Eo]:"ACESFilmic",[_u]:"AgX",[yu]:"Neutral",[xu]:"Custom"};function Ny(i,e){let t=Ly[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nh=new V;function Dy(){yt.getLuminanceCoefficients(nh);let i=nh.x.toFixed(4),e=nh.y.toFixed(4),t=nh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oo).join(`
`)}function Fy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Oy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Oo(i){return i!==""}function Wp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Xp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var By=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yu(i){return i.replace(By,zy)}function zy(i,e){let t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yu(t)}var ky=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qp(i){return i.replace(ky,Gy)}function Gy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yp(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Vy={[hr]:"SHADOWMAP_TYPE_PCF",[oa]:"SHADOWMAP_TYPE_VSM"};function Hy(i){return Vy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wy={[la]:"ENVMAP_MODE_REFRACTION"};function Xy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Wy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qy={[dc]:"ENVMAP_BLENDING_MULTIPLY",[ap]:"ENVMAP_BLENDING_MIX",[op]:"ENVMAP_BLENDING_ADD"};function Yy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":qy[i.combine]||"ENVMAP_BLENDING_NONE"}function Ky(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Hy(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Xy(t),d=Yy(t),u=Uy(t),f=Fy(r),p=s.createProgram(),_,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Oo).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Oo).join(`
`),m.length>0&&(m+=`
`)):(_=[Yp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oo).join(`
`),m=[Yp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?xt.tonemapping_pars_fragment:"",t.toneMapping!==Zi?Ny("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,Py("linearToOutputTexel",t.outputColorSpace),Dy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oo).join(`
`)),a=Yu(a),a=Wp(a,t),a=Xp(a,t),o=Yu(o),o=Wp(o,t),o=Xp(o,t),a=qp(a),o=qp(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=x+_+a,b=x+m+o,S=Gp(s,s.VERTEX_SHADER,v),E=Gp(s,s.FRAGMENT_SHADER,b);s.attachShader(p,S),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(P){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",F=s.getShaderInfoLog(S)||"",B=s.getShaderInfoLog(E)||"",I=L.trim(),N=F.trim(),H=B.trim(),z=!0,re=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,E);else{let Y=Hp(s,S,"vertex"),X=Hp(s,E,"fragment");ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+I+`
`+Y+`
`+X)}else I!==""?et("WebGLProgram: Program Info Log:",I):(N===""||H==="")&&(re=!1);re&&(P.diagnostics={runnable:z,programLog:I,vertexShader:{log:N,prefix:_},fragmentShader:{log:H,prefix:m}})}s.deleteShader(S),s.deleteShader(E),y=new da(s,p),g=Oy(s,p)}let y;this.getUniforms=function(){return y===void 0&&M(this),y};let g;this.getAttributes=function(){return g===void 0&&M(this),g};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(p,Ey)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ry++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=E,this}var Zy=0,Ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Zu(e),t.set(e,n)),n}},Zu=class{constructor(e){this.id=Zy++,this.code=e,this.usedTimes=0}};function Jy(i){return i===zs||i===Lo||i===No}function jy(i,e,t,n,s,r){let a=new jr,o=new Ku,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,g,T,P,L,F){let B=P.fog,I=L.geometry,N=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,H=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,z=e.get(y.envMap||N,H),re=u[y.type],Y=n.precision;y.precision!==null&&(Y=n.getMaxPrecision(y.precision),Y!==y.precision&&et("WebGLProgram.getParameters:",y.precision,"not supported, using",Y,"instead."));let X=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,te=X!==void 0?X.length:0,fe=0;I.morphAttributes.position!==void 0&&(fe=1),I.morphAttributes.normal!==void 0&&(fe=2),I.morphAttributes.color!==void 0&&(fe=3);let be,Q,D,A;if(re){let ae=ji[re];be=ae.vertexShader,Q=ae.fragmentShader}else{be=y.vertexShader,Q=y.fragmentShader;let ae=o.getVertexShaderStage(y),Oe=o.getFragmentShaderStage(y);o.update(y,ae,Oe),D=ae.id,A=Oe.id}let k=i.getRenderTarget(),O=i.state.buffers.depth.getReversed(),W=L.isInstancedMesh===!0,$=L.isBatchedMesh===!0,ee=!!y.map,J=!!y.matcap,Me=!!z,ie=Me&&z.isPMREMTexture===!0,ne=!!y.aoMap,se=!!y.lightMap,ve=!!y.bumpMap&&y.wireframe===!1,ue=!!y.normalMap,q=!!y.displacementMap,le=!!y.emissiveMap,oe=!!y.metalnessMap,we=!!y.roughnessMap,Ie=y.anisotropy>0,U=y.clearcoat>0,Ge=y.diffuseRoughness>0,Ve=y.dispersion>0,nt=y.retroreflectivity>0,Re=y.iridescence>0,at=y.sheen>0,Xe=y.transmission>0,Le=Ie&&!!y.anisotropyMap,C=U&&!!y.clearcoatMap,w=U&&!!y.clearcoatNormalMap,j=U&&!!y.clearcoatRoughnessMap,Se=Ge&&!!y.diffuseRoughnessMap,_e=Re&&!!y.iridescenceMap,Te=Re&&!!y.iridescenceThicknessMap,Ee=at&&!!y.sheenColorMap,pe=at&&!!y.sheenRoughnessMap,ye=!!y.specularMap,Ne=!!y.specularColorMap,G=!!y.specularIntensityMap,xe=Xe&&!!y.transmissionMap,me=Xe&&!!y.thicknessMap,Fe=!!y.gradientMap,Pe=!!y.alphaMap,Ue=y.alphaTest>0,ke=!!y.alphaHash,tt=!!y.extensions,Z=Zi;y.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Z=i.toneMapping);let ge=ie?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ce={shaderID:re,shaderType:y.type,shaderName:y.name,vertexShader:be,fragmentShader:Q,defines:y.defines,customVertexShaderID:D,customFragmentShaderID:A,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:Y,batching:$,batchingColor:$&&L._colorsTexture!==null,instancing:W,instancingColor:W&&L.instanceColor!==null,instancingMorph:W&&L.morphTexture!==null,outputColorSpace:k===null?i.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ee,matcap:J,envMap:Me,envMapMode:Me&&z.mapping,envMapPMREM:ie,envMapMaxLod:ie?ge.length-1:null,envMapSize:ie?ge[0].width:null,aoMap:ne,lightMap:se,bumpMap:ve,normalMap:ue,displacementMap:q,emissiveMap:le,normalMapObjectSpace:ue&&y.normalMapType===up,normalMapTangentSpace:ue&&y.normalMapType===Uo,packedNormalMap:ue&&y.normalMapType===Uo&&Jy(y.normalMap.format),metalnessMap:oe,roughnessMap:we,anisotropy:Ie,anisotropyMap:Le,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:j,diffuseRoughness:Ge,diffuseRoughnessMap:Se,dispersion:Ve,retroreflection:nt,iridescence:Re,iridescenceMap:_e,iridescenceThicknessMap:Te,sheen:at,sheenColorMap:Ee,sheenRoughnessMap:pe,specularMap:ye,specularColorMap:Ne,specularIntensityMap:G,transmission:Xe,transmissionMap:xe,thicknessMap:me,gradientMap:Fe,opaque:y.transparent===!1&&y.blending===Bs&&y.alphaToCoverage===!1,alphaMap:Pe,alphaTest:Ue,alphaHash:ke,combine:y.combine,mapUv:ee&&f(y.map.channel),aoMapUv:ne&&f(y.aoMap.channel),lightMapUv:se&&f(y.lightMap.channel),bumpMapUv:ve&&f(y.bumpMap.channel),normalMapUv:ue&&f(y.normalMap.channel),displacementMapUv:q&&f(y.displacementMap.channel),emissiveMapUv:le&&f(y.emissiveMap.channel),metalnessMapUv:oe&&f(y.metalnessMap.channel),roughnessMapUv:we&&f(y.roughnessMap.channel),anisotropyMapUv:Le&&f(y.anisotropyMap.channel),clearcoatMapUv:C&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:pe&&f(y.sheenRoughnessMap.channel),specularMapUv:ye&&f(y.specularMap.channel),specularColorMapUv:Ne&&f(y.specularColorMap.channel),specularIntensityMapUv:G&&f(y.specularIntensityMap.channel),transmissionMapUv:xe&&f(y.transmissionMap.channel),thicknessMapUv:me&&f(y.thicknessMap.channel),alphaMapUv:Pe&&f(y.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ue||Ie),vertexNormals:!!I.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(ee||Pe),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||I.attributes.normal===void 0&&ue===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:O,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:fe,numSunLights:g.sun.length,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numSunLightShadows:g.sunShadowMap.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numLightProbeGrids:F.filter(ae=>ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Z,decodeVideoTexture:ee&&y.map.isVideoTexture===!0&&yt.getTransfer(y.map.colorSpace)===Ot,decodeVideoTextureEmissive:le&&y.emissiveMap.isVideoTexture===!0&&yt.getTransfer(y.emissiveMap.colorSpace)===Ot,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Sn,flipSided:y.side===Mn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:tt&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&y.extensions.multiDraw===!0||$)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function _(y){let g=[];if(y.shaderID?g.push(y.shaderID):(g.push(y.customVertexShaderID),g.push(y.customFragmentShaderID)),y.defines!==void 0)for(let T in y.defines)g.push(T),g.push(y.defines[T]);return y.isRawShaderMaterial===!1&&(m(g,y),x(g,y),g.push(i.outputColorSpace)),g.push(y.customProgramCacheKey),g.join()}function m(y,g){y.push(g.precision),y.push(g.outputColorSpace),y.push(g.envMapMode),y.push(g.envMapPMREM),y.push(g.envMapMaxLod),y.push(g.envMapSize),y.push(g.mapUv),y.push(g.alphaMapUv),y.push(g.lightMapUv),y.push(g.aoMapUv),y.push(g.bumpMapUv),y.push(g.normalMapUv),y.push(g.displacementMapUv),y.push(g.emissiveMapUv),y.push(g.metalnessMapUv),y.push(g.roughnessMapUv),y.push(g.anisotropyMapUv),y.push(g.clearcoatMapUv),y.push(g.clearcoatNormalMapUv),y.push(g.clearcoatRoughnessMapUv),y.push(g.diffuseRoughnessMapUv),y.push(g.iridescenceMapUv),y.push(g.iridescenceThicknessMapUv),y.push(g.sheenColorMapUv),y.push(g.sheenRoughnessMapUv),y.push(g.specularMapUv),y.push(g.specularColorMapUv),y.push(g.specularIntensityMapUv),y.push(g.transmissionMapUv),y.push(g.thicknessMapUv),y.push(g.combine),y.push(g.fogExp2),y.push(g.sizeAttenuation),y.push(g.morphTargetsCount),y.push(g.numSunLights),y.push(g.numDirLights),y.push(g.numPointLights),y.push(g.numSpotLights),y.push(g.numSpotLightMaps),y.push(g.numHemiLights),y.push(g.numRectAreaLights),y.push(g.numSunLightShadows),y.push(g.numDirLightShadows),y.push(g.numPointLightShadows),y.push(g.numSpotLightShadows),y.push(g.numSpotLightShadowsWithMaps),y.push(g.numLightProbes),y.push(g.numLightProbeGrids),y.push(g.shadowMapType),y.push(g.toneMapping),y.push(g.numClippingPlanes),y.push(g.numClipIntersection),y.push(g.depthPacking)}function x(y,g){a.disableAll(),g.instancing&&a.enable(0),g.instancingColor&&a.enable(1),g.instancingMorph&&a.enable(2),g.matcap&&a.enable(3),g.envMap&&a.enable(4),g.normalMapObjectSpace&&a.enable(5),g.normalMapTangentSpace&&a.enable(6),g.clearcoat&&a.enable(7),g.iridescence&&a.enable(8),g.alphaTest&&a.enable(9),g.vertexColors&&a.enable(10),g.vertexAlphas&&a.enable(11),g.vertexUv1s&&a.enable(12),g.vertexUv2s&&a.enable(13),g.vertexUv3s&&a.enable(14),g.vertexTangents&&a.enable(15),g.anisotropy&&a.enable(16),g.alphaHash&&a.enable(17),g.batching&&a.enable(18),g.dispersion&&a.enable(19),g.retroreflection&&a.enable(24),g.diffuseRoughness&&a.enable(25),g.batchingColor&&a.enable(20),g.gradientMap&&a.enable(21),g.packedNormalMap&&a.enable(22),g.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),g.fog&&a.enable(0),g.useFog&&a.enable(1),g.flatShading&&a.enable(2),g.logarithmicDepthBuffer&&a.enable(3),g.reversedDepthBuffer&&a.enable(4),g.skinning&&a.enable(5),g.morphTargets&&a.enable(6),g.morphNormals&&a.enable(7),g.morphColors&&a.enable(8),g.premultipliedAlpha&&a.enable(9),g.shadowMapEnabled&&a.enable(10),g.doubleSided&&a.enable(11),g.flipSided&&a.enable(12),g.useDepthPacking&&a.enable(13),g.dithering&&a.enable(14),g.transmission&&a.enable(15),g.sheen&&a.enable(16),g.opaque&&a.enable(17),g.pointsUvs&&a.enable(18),g.decodeVideoTexture&&a.enable(19),g.decodeVideoTextureEmissive&&a.enable(20),g.alphaToCoverage&&a.enable(21),g.numLightProbeGrids>0&&a.enable(22),g.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let g=u[y.type],T;if(g){let P=ji[g];T=Rp.clone(P.uniforms)}else T=y.uniforms;return T}function b(y,g){let T=h.get(g);return T!==void 0?++T.usedTimes:(T=new Ky(i,g,y,s),l.push(T),h.set(g,T)),T}function S(y){if(--y.usedTimes===0){let g=l.indexOf(y);l[g]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function E(y){o.remove(y)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:b,releaseProgram:S,releaseShaderCache:E,programs:l,dispose:M}}function $y(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Qy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Kp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Zp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,_,m,x){let v=i[e];return v===void 0?(v={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:x},i[e]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=p,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=m,v.group=x),e++,v}function c(u,f,p,_,m,x,v){v.reversedDepth===!0&&(m=-m);let b=o(u,f,p,_,m,x);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):t.push(b)}function l(u,f,p,_,m,x){let v=o(u,f,p,_,m,x);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function h(u,f){t.length>1&&t.sort(u||Qy),n.length>1&&n.sort(f||Kp),s.length>1&&s.sort(f||Kp)}function d(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function ev(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Zp,i.set(n,[a])):s>=r.length?(a=new Zp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function tv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new qe};break;case"SpotLight":t={position:new V,direction:new V,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function nv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var iv=0;function sv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function rv(i){let e=new tv,t=nv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);let s=new V,r=new lt,a=new lt;function o(l){let h=0,d=0,u=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let f=0,p=0,_=0,m=0,x=0,v=0,b=0,S=0,E=0,M=0,y=0,g=0,T=0,P=0;l.sort(sv);for(let F=0,B=l.length;F<B;F++){let I=l[F],N=I.color,H=I.intensity,z=I.distance,re=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===zs?re=I.shadow.map.texture:re=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=N.r*H,d+=N.g*H,u+=N.b*H;else if(I.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(I.sh.coefficients[Y],H);P++}else if(I.isSunLight){let Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,te=t.get(I);te.shadowIntensity=X.intensity,te.shadowBias=X.bias,te.shadowNormalBias=X.normalBias,te.shadowRadius=X.radius,te.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=te,n.sunShadowMap[p]=re;let fe=X.getViewportCount();for(let be=0;be<fe;be++)n.sunShadowMatrix[_+be]=X.getMatrix(be),n.sunShadowCascade[_+be]=X._cascadeData[be];_+=fe,p++}n.sun[f]=Y,f++}else if(I.isDirectionalLight){let Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,te=t.get(I);te.shadowIntensity=X.intensity,te.shadowBias=X.bias,te.shadowNormalBias=X.normalBias,te.shadowRadius=X.radius,te.shadowMapSize=X.mapSize,n.directionalShadow[m]=te,n.directionalShadowMap[m]=re,n.directionalShadowMatrix[m]=I.shadow.matrix,E++}n.directional[m]=Y,m++}else if(I.isSpotLight){let Y=e.get(I);Y.position.setFromMatrixPosition(I.matrixWorld),Y.color.copy(N).multiplyScalar(H),Y.distance=z,Y.coneCos=Math.cos(I.angle),Y.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Y.decay=I.decay,n.spot[v]=Y;let X=I.shadow;if(I.map&&(n.spotLightMap[g]=I.map,g++,X.updateMatrices(I),I.castShadow&&T++),n.spotLightMatrix[v]=X.matrix,I.castShadow){let te=t.get(I);te.shadowIntensity=X.intensity,te.shadowBias=X.bias,te.shadowNormalBias=X.normalBias,te.shadowRadius=X.radius,te.shadowMapSize=X.mapSize,n.spotShadow[v]=te,n.spotShadowMap[v]=re,y++}v++}else if(I.isRectAreaLight){let Y=e.get(I);Y.color.copy(N).multiplyScalar(H),Y.halfWidth.set(I.width*.5,0,0),Y.halfHeight.set(0,I.height*.5,0),n.rectArea[b]=Y,b++}else if(I.isPointLight){let Y=e.get(I);if(Y.color.copy(I.color).multiplyScalar(I.intensity),Y.distance=I.distance,Y.decay=I.decay,I.castShadow){let X=I.shadow,te=t.get(I);te.shadowIntensity=X.intensity,te.shadowBias=X.bias,te.shadowNormalBias=X.normalBias,te.shadowRadius=X.radius,te.shadowMapSize=X.mapSize,te.shadowCameraNear=X.camera.near,te.shadowCameraFar=X.camera.far,n.pointShadow[x]=te,n.pointShadowMap[x]=re,n.pointShadowMatrix[x]=I.shadow.matrix,M++}n.point[x]=Y,x++}else if(I.isHemisphereLight){let Y=e.get(I);Y.skyColor.copy(I.color).multiplyScalar(H),Y.groundColor.copy(I.groundColor).multiplyScalar(H),n.hemi[S]=Y,S++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let L=n.hash;(L.sunLength!==f||L.directionalLength!==m||L.pointLength!==x||L.spotLength!==v||L.rectAreaLength!==b||L.hemiLength!==S||L.numSunShadows!==p||L.numDirectionalShadows!==E||L.numPointShadows!==M||L.numSpotShadows!==y||L.numSpotMaps!==g||L.numLightProbes!==P)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=b,n.point.length=x,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+g-T,n.spotLightMap.length=g,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=P,L.sunLength=f,L.directionalLength=m,L.pointLength=x,L.spotLength=v,L.rectAreaLength=b,L.hemiLength=S,L.numSunShadows=p,L.numDirectionalShadows=E,L.numPointShadows=M,L.numSpotShadows=y,L.numSpotMaps=g,L.numLightProbes=P,n.version=iv++)}function c(l,h){let d=0,u=0,f=0,p=0,_=0,m=0,x=h.matrixWorldInverse;for(let v=0,b=l.length;v<b;v++){let S=l[v];if(S.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(x),d++}else if(S.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),u++}else if(S.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),p++}else if(S.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(x),a.identity(),r.copy(S.matrixWorld),r.premultiply(x),a.extractRotation(r),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(x),f++}else if(S.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(x),m++}}}return{setup:o,setupView:c,state:n}}function Jp(i){let e=new rv(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function av(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Jp(i),e.set(s,[o])):r>=a.length?(o=new Jp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,cv=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],hv=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],jp=new lt,Fo=new V,Hu=new V;function uv(i,e,t){let n=new Us,s=new De,r=new De,a=new zt,o=new ic,c=new sc,l={},h=t.maxTextureSize,d={[Ki]:Mn,[Mn]:Ki,[Sn]:Sn},u=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:ov,fragmentShader:lv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new Gt;p.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ft(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hr;let x=this.type;this.render=function(M,y,g){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Gd&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hr);let T=i.getRenderTarget(),P=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ur),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let B=x!==this.type;B&&y.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(N=>N.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,N=M.length;I<N;I++){let H=M[I],z=H.shadow;if(z===void 0){et("WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let re=z.getFrameExtents();s.multiply(re),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/re.x),s.x=r.x*re.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/re.y),s.y=r.y*re.y,z.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=Y,z.map===null||B===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===oa){if(H.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new $n(s.x,s.y,{format:zs,type:Pi,minFilter:en,magFilter:en,generateMipmaps:!1}),z.map.texture.name=H.name+".shadowMap",z.map.depthTexture=new ds(s.x,s.y,ti),z.map.depthTexture.name=H.name+".shadowMapDepth",z.map.depthTexture.format=hs,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=on,z.map.depthTexture.magFilter=on}else H.isPointLight?(z.map=new Bo(s.x),z.map.depthTexture=new ro(s.x,Ii)):(z.map=new $n(s.x,s.y),z.map.depthTexture=new ds(s.x,s.y,Ii)),z.map.depthTexture.name=H.name+".shadowMap",z.map.depthTexture.format=hs,this.type===hr?(z.map.depthTexture.compareFunction=Y?Cu:Ru,z.map.depthTexture.minFilter=en,z.map.depthTexture.magFilter=en):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=on,z.map.depthTexture.magFilter=on);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let X=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();H.isPointLight!==!0&&z.updateMatrices(H,g);let te=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:g.layers;for(let fe=0;fe<X;fe++){let be=z.getCamera(fe);if(H.isPointLight){let Q=z.camera,D=z.matrix,A=H.distance||Q.far;A!==Q.far&&(Q.far=A,Q.updateProjectionMatrix()),Fo.setFromMatrixPosition(H.matrixWorld),Q.position.copy(Fo),Hu.copy(Q.position),Hu.add(cv[fe]),Q.up.copy(hv[fe]),Q.lookAt(Hu),Q.updateMatrixWorld(),D.makeTranslation(-Fo.x,-Fo.y,-Fo.z),jp.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),z._frustum.setFromProjectionMatrix(jp,Q.coordinateSystem,Q.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,fe),i.clear();else{fe===0&&(i.setRenderTarget(z.map),i.clear());let Q=z.getViewport(fe);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),F.viewport(a)}n=z.getFrustum(fe),S(y,g,be,H,te,this.type)}z.isPointLightShadow!==!0&&this.type===oa&&v(z,g),z.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(T,P,L)};function v(M,y){let g=e.update(_);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new $n(s.x,s.y,{format:zs,type:Pi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(y,null,g,u,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(y,null,g,f,_,null)}function b(M,y,g,T){let P=null,L=g.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)P=L;else if(P=g.isPointLight===!0?c:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let F=P.uuid,B=y.uuid,I=l[F];I===void 0&&(I={},l[F]=I);let N=I[B];N===void 0&&(N=P.clone(),I[B]=N,y.addEventListener("dispose",E)),P=N}if(P.visible=y.visible,P.wireframe=y.wireframe,T===oa?P.side=y.shadowSide!==null?y.shadowSide:y.side:P.side=y.shadowSide!==null?y.shadowSide:d[y.side],P.alphaMap=y.alphaMap,P.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,P.map=y.map,P.clipShadows=y.clipShadows,P.clippingPlanes=y.clippingPlanes,P.clipIntersection=y.clipIntersection,P.displacementMap=y.displacementMap,P.displacementScale=y.displacementScale,P.displacementBias=y.displacementBias,P.wireframeLinewidth=y.wireframeLinewidth,P.linewidth=y.linewidth,g.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let F=i.properties.get(P);F.light=g}return P}function S(M,y,g,T,P,L){if(M.visible===!1)return;if(M.layers.test(P)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===oa)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,M.matrixWorld);let I=e.update(M),N=M.material;if(Array.isArray(N)){let H=I.groups;for(let z=0,re=H.length;z<re;z++){let Y=H[z],X=N[Y.materialIndex];if(X&&X.visible){let te=b(M,X,T,L);M.onBeforeShadow(i,M,y,g,I,te,Y),i.renderBufferDirect(g,null,I,te,M,Y),M.onAfterShadow(i,M,y,g,I,te,Y)}}}else if(N.visible){let H=b(M,N,T,L);M.onBeforeShadow(i,M,y,g,I,H,null),i.renderBufferDirect(g,null,I,H,M,null),M.onAfterShadow(i,M,y,g,I,H,null)}}let B=M.children;for(let I=0,N=B.length;I<N;I++)S(B[I],y,g,T,P,L)}function E(M){M.target.removeEventListener("dispose",E);for(let g in l){let T=l[g],P=M.target.uuid;P in T&&(T[P].dispose(),delete T[P])}}}function fv(i,e){function t(){let G=!1,xe=new zt,me=null,Fe=new zt(0,0,0,0);return{setMask:function(Pe){me!==Pe&&!G&&(i.colorMask(Pe,Pe,Pe,Pe),me=Pe)},setLocked:function(Pe){G=Pe},setClear:function(Pe,Ue,ke,tt,Z){Z===!0&&(Pe*=tt,Ue*=tt,ke*=tt),xe.set(Pe,Ue,ke,tt),Fe.equals(xe)===!1&&(i.clearColor(Pe,Ue,ke,tt),Fe.copy(xe))},reset:function(){G=!1,me=null,Fe.set(-1,0,0,0)}}}function n(){let G=!1,xe=!1,me=null,Fe=null,Pe=null;return{setReversed:function(Ue){if(xe!==Ue){let ke=e.get("EXT_clip_control");Ue?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),xe=Ue;let tt=Pe;Pe=null,this.setClear(tt)}},getReversed:function(){return xe},setTest:function(Ue){Ue?O(i.DEPTH_TEST):W(i.DEPTH_TEST)},setMask:function(Ue){me!==Ue&&!G&&(i.depthMask(Ue),me=Ue)},setFunc:function(Ue){if(xe&&(Ue=Mp[Ue]),Fe!==Ue){switch(Ue){case Fl:i.depthFunc(i.NEVER);break;case Ol:i.depthFunc(i.ALWAYS);break;case Bl:i.depthFunc(i.LESS);break;case Xr:i.depthFunc(i.LEQUAL);break;case zl:i.depthFunc(i.EQUAL);break;case kl:i.depthFunc(i.GEQUAL);break;case Gl:i.depthFunc(i.GREATER);break;case Vl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Fe=Ue}},setLocked:function(Ue){G=Ue},setClear:function(Ue){Pe!==Ue&&(Pe=Ue,xe&&(Ue=1-Ue),i.clearDepth(Ue))},reset:function(){G=!1,me=null,Fe=null,Pe=null,xe=!1}}}function s(){let G=!1,xe=null,me=null,Fe=null,Pe=null,Ue=null,ke=null,tt=null,Z=null;return{setTest:function(ge){G||(ge?O(i.STENCIL_TEST):W(i.STENCIL_TEST))},setMask:function(ge){xe!==ge&&!G&&(i.stencilMask(ge),xe=ge)},setFunc:function(ge,Ce,ae){(me!==ge||Fe!==Ce||Pe!==ae)&&(i.stencilFunc(ge,Ce,ae),me=ge,Fe=Ce,Pe=ae)},setOp:function(ge,Ce,ae){(Ue!==ge||ke!==Ce||tt!==ae)&&(i.stencilOp(ge,Ce,ae),Ue=ge,ke=Ce,tt=ae)},setLocked:function(ge){G=ge},setClear:function(ge){Z!==ge&&(i.clearStencil(ge),Z=ge)},reset:function(){G=!1,xe=null,me=null,Fe=null,Pe=null,Ue=null,ke=null,tt=null,Z=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],_=null,m=!1,x=null,v=null,b=null,S=null,E=null,M=null,y=null,g=new qe(0,0,0),T=0,P=!1,L=null,F=null,B=null,I=null,N=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,re=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(Y)[1]),z=re>=1):Y.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),z=re>=2);let X=null,te={},fe=i.getParameter(i.SCISSOR_BOX),be=i.getParameter(i.VIEWPORT),Q=new zt().fromArray(fe),D=new zt().fromArray(be);function A(G,xe,me,Fe){let Pe=new Uint8Array(4),Ue=i.createTexture();i.bindTexture(G,Ue),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<me;ke++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,Fe,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(xe+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return Ue}let k={};k[i.TEXTURE_2D]=A(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=A(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=A(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=A(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),O(i.DEPTH_TEST),a.setFunc(Xr),ve(!1),ue(cu),O(i.CULL_FACE),ne(ur);function O(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function W(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function $(G,xe){return u[G]!==xe?(i.bindFramebuffer(G,xe),u[G]=xe,G===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=xe),G===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function ee(G,xe){let me=p,Fe=!1;if(G){me=f.get(xe),me===void 0&&(me=[],f.set(xe,me));let Pe=G.textures;if(me.length!==Pe.length||me[0]!==i.COLOR_ATTACHMENT0){for(let Ue=0,ke=Pe.length;Ue<ke;Ue++)me[Ue]=i.COLOR_ATTACHMENT0+Ue;me.length=Pe.length,Fe=!0}}else me[0]!==i.BACK&&(me[0]=i.BACK,Fe=!0);Fe&&i.drawBuffers(me)}function J(G){return _!==G?(i.useProgram(G),_=G,!0):!1}let Me={[fr]:i.FUNC_ADD,[Hd]:i.FUNC_SUBTRACT,[Wd]:i.FUNC_REVERSE_SUBTRACT};Me[Xd]=i.MIN,Me[qd]=i.MAX;let ie={[Yd]:i.ZERO,[Kd]:i.ONE,[Zd]:i.SRC_COLOR,[fu]:i.SRC_ALPHA,[tp]:i.SRC_ALPHA_SATURATE,[Qd]:i.DST_COLOR,[jd]:i.DST_ALPHA,[Jd]:i.ONE_MINUS_SRC_COLOR,[du]:i.ONE_MINUS_SRC_ALPHA,[ep]:i.ONE_MINUS_DST_COLOR,[$d]:i.ONE_MINUS_DST_ALPHA,[np]:i.CONSTANT_COLOR,[ip]:i.ONE_MINUS_CONSTANT_COLOR,[sp]:i.CONSTANT_ALPHA,[rp]:i.ONE_MINUS_CONSTANT_ALPHA};function ne(G,xe,me,Fe,Pe,Ue,ke,tt,Z,ge){if(G===ur){m===!0&&(W(i.BLEND),m=!1);return}if(m===!1&&(O(i.BLEND),m=!0),G!==Vd){if(G!==x||ge!==P){if((v!==fr||E!==fr)&&(i.blendEquation(i.FUNC_ADD),v=fr,E=fr),ge)switch(G){case Bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tn:i.blendFunc(i.ONE,i.ONE);break;case hu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ot("WebGLState: Invalid blending: ",G);break}else switch(G){case Bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case tn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hu:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uu:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",G);break}b=null,S=null,M=null,y=null,g.set(0,0,0),T=0,x=G,P=ge}return}Pe=Pe||xe,Ue=Ue||me,ke=ke||Fe,(xe!==v||Pe!==E)&&(i.blendEquationSeparate(Me[xe],Me[Pe]),v=xe,E=Pe),(me!==b||Fe!==S||Ue!==M||ke!==y)&&(i.blendFuncSeparate(ie[me],ie[Fe],ie[Ue],ie[ke]),b=me,S=Fe,M=Ue,y=ke),(tt.equals(g)===!1||Z!==T)&&(i.blendColor(tt.r,tt.g,tt.b,Z),g.copy(tt),T=Z),x=G,P=!1}function se(G,xe){G.side===Sn?W(i.CULL_FACE):O(i.CULL_FACE);let me=G.side===Mn;xe&&(me=!me),ve(me),G.blending===Bs&&G.transparent===!1?ne(ur):ne(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let Fe=G.stencilWrite;o.setTest(Fe),Fe&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),le(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?O(i.SAMPLE_ALPHA_TO_COVERAGE):W(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(G){L!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),L=G)}function ue(G){G!==zd?(O(i.CULL_FACE),G!==F&&(G===cu?i.cullFace(i.BACK):G===kd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):W(i.CULL_FACE),F=G}function q(G){G!==B&&(z&&i.lineWidth(G),B=G)}function le(G,xe,me){G?(O(i.POLYGON_OFFSET_FILL),(I!==xe||N!==me)&&(I=xe,N=me,a.getReversed()&&(xe=-xe,me=-me),i.polygonOffset(xe,me))):W(i.POLYGON_OFFSET_FILL)}function oe(G){G?O(i.SCISSOR_TEST):W(i.SCISSOR_TEST)}function we(G){G===void 0&&(G=i.TEXTURE0+H-1),X!==G&&(i.activeTexture(G),X=G)}function Ie(G,xe,me){me===void 0&&(X===null?me=i.TEXTURE0+H-1:me=X);let Fe=te[me];Fe===void 0&&(Fe={type:void 0,texture:void 0},te[me]=Fe),(Fe.type!==G||Fe.texture!==xe)&&(X!==me&&(i.activeTexture(me),X=me),i.bindTexture(G,xe||k[G]),Fe.type=G,Fe.texture=xe)}function U(){let G=te[X];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Ge(){try{i.compressedTexImage2D(...arguments)}catch(G){ot("WebGLState:",G)}}function Ve(){try{i.compressedTexImage3D(...arguments)}catch(G){ot("WebGLState:",G)}}function nt(){try{i.texSubImage2D(...arguments)}catch(G){ot("WebGLState:",G)}}function Re(){try{i.texSubImage3D(...arguments)}catch(G){ot("WebGLState:",G)}}function at(){try{i.compressedTexSubImage2D(...arguments)}catch(G){ot("WebGLState:",G)}}function Xe(){try{i.compressedTexSubImage3D(...arguments)}catch(G){ot("WebGLState:",G)}}function Le(){try{i.texStorage2D(...arguments)}catch(G){ot("WebGLState:",G)}}function C(){try{i.texStorage3D(...arguments)}catch(G){ot("WebGLState:",G)}}function w(){try{i.texImage2D(...arguments)}catch(G){ot("WebGLState:",G)}}function j(){try{i.texImage3D(...arguments)}catch(G){ot("WebGLState:",G)}}function Se(G){return d[G]!==void 0?d[G]:i.getParameter(G)}function _e(G,xe){d[G]!==xe&&(i.pixelStorei(G,xe),d[G]=xe)}function Te(G){Q.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),Q.copy(G))}function Ee(G){D.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),D.copy(G))}function pe(G,xe){let me=l.get(xe);me===void 0&&(me=new WeakMap,l.set(xe,me));let Fe=me.get(G);Fe===void 0&&(Fe=i.getUniformBlockIndex(xe,G.name),i.uniformBlockBinding(xe,Fe,Fe),me.set(G,Fe))}function ye(G,xe,me){let Pe=l.get(xe).get(G);c[Pe]!==me&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pe,me),c[Pe]=me)}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},X=null,te={},u={},c={},f=new WeakMap,p=[],_=null,m=!1,x=null,v=null,b=null,S=null,E=null,M=null,y=null,g=new qe(0,0,0),T=0,P=!1,L=null,F=null,B=null,I=null,N=null,Q.set(0,0,i.canvas.width,i.canvas.height),D.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:O,disable:W,bindFramebuffer:$,drawBuffers:ee,useProgram:J,setBlending:ne,setMaterial:se,setFlipSided:ve,setCullFace:ue,setLineWidth:q,setPolygonOffset:le,setScissorTest:oe,activeTexture:we,bindTexture:Ie,unbindTexture:U,compressedTexImage2D:Ge,compressedTexImage3D:Ve,texImage2D:w,texImage3D:j,pixelStorei:_e,getParameter:Se,updateUBOMapping:pe,uniformBlockBinding:ye,texStorage2D:Le,texStorage3D:C,texSubImage2D:nt,texSubImage3D:Re,compressedTexSubImage2D:at,compressedTexSubImage3D:Xe,scissor:Te,viewport:Ee,reset:Ne}}function dv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new De,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,w){return m?new OffscreenCanvas(C,w):Kr("canvas")}function v(C,w,j){let Se=1,_e=Le(C);if((_e.width>j||_e.height>j)&&(Se=j/Math.max(_e.width,_e.height)),Se<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Te=Math.floor(Se*_e.width),Ee=Math.floor(Se*_e.height);u===void 0&&(u=x(Te,Ee));let pe=w?x(Te,Ee):u;return pe.width=Te,pe.height=Ee,pe.getContext("2d").drawImage(C,0,0,Te,Ee),et("WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+Te+"x"+Ee+")."),pe}else return"data"in C&&et("WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),C;return C}function b(C){return C.generateMipmaps}function S(C){i.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,w,j,Se,_e,Te=!1){if(C!==null){if(i[C]!==void 0)return i[C];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Ee;Se&&(Ee=e.get("EXT_texture_norm16"),Ee||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pe=w;if(w===i.RED&&(j===i.FLOAT&&(pe=i.R32F),j===i.HALF_FLOAT&&(pe=i.R16F),j===i.UNSIGNED_BYTE&&(pe=i.R8),j===i.UNSIGNED_SHORT&&Ee&&(pe=Ee.R16_EXT),j===i.SHORT&&Ee&&(pe=Ee.R16_SNORM_EXT)),w===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(pe=i.R8UI),j===i.UNSIGNED_SHORT&&(pe=i.R16UI),j===i.UNSIGNED_INT&&(pe=i.R32UI),j===i.BYTE&&(pe=i.R8I),j===i.SHORT&&(pe=i.R16I),j===i.INT&&(pe=i.R32I)),w===i.RG&&(j===i.FLOAT&&(pe=i.RG32F),j===i.HALF_FLOAT&&(pe=i.RG16F),j===i.UNSIGNED_BYTE&&(pe=i.RG8),j===i.UNSIGNED_SHORT&&Ee&&(pe=Ee.RG16_EXT),j===i.SHORT&&Ee&&(pe=Ee.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(pe=i.RG8UI),j===i.UNSIGNED_SHORT&&(pe=i.RG16UI),j===i.UNSIGNED_INT&&(pe=i.RG32UI),j===i.BYTE&&(pe=i.RG8I),j===i.SHORT&&(pe=i.RG16I),j===i.INT&&(pe=i.RG32I)),w===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(pe=i.RGB8UI),j===i.UNSIGNED_SHORT&&(pe=i.RGB16UI),j===i.UNSIGNED_INT&&(pe=i.RGB32UI),j===i.BYTE&&(pe=i.RGB8I),j===i.SHORT&&(pe=i.RGB16I),j===i.INT&&(pe=i.RGB32I)),w===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(pe=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(pe=i.RGBA16UI),j===i.UNSIGNED_INT&&(pe=i.RGBA32UI),j===i.BYTE&&(pe=i.RGBA8I),j===i.SHORT&&(pe=i.RGBA16I),j===i.INT&&(pe=i.RGBA32I)),w===i.RGB&&(j===i.UNSIGNED_SHORT&&Ee&&(pe=Ee.RGB16_EXT),j===i.SHORT&&Ee&&(pe=Ee.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(pe=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(pe=i.R11F_G11F_B10F)),w===i.RGBA){let ye=Te?Ka:yt.getTransfer(_e);j===i.FLOAT&&(pe=i.RGBA32F),j===i.HALF_FLOAT&&(pe=i.RGBA16F),j===i.UNSIGNED_BYTE&&(pe=ye===Ot?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&Ee&&(pe=Ee.RGBA16_EXT),j===i.SHORT&&Ee&&(pe=Ee.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(pe=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(pe=i.RGB5_A1)}return(pe===i.R16F||pe===i.R32F||pe===i.RG16F||pe===i.RG32F||pe===i.RGBA16F||pe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function y(C,w){let j;return C?w===null||w===Ii||w===mr?j=i.DEPTH24_STENCIL8:w===ti?j=i.DEPTH32F_STENCIL8:w===ha&&(j=i.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ii||w===mr?j=i.DEPTH_COMPONENT24:w===ti?j=i.DEPTH_COMPONENT32F:w===ha&&(j=i.DEPTH_COMPONENT16),j}function g(C,w){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==on&&C.minFilter!==en?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function T(C){let w=new WeakRef(C);n.get(C).__ref=w,p.add(w),_.register(C,w,w)}function P(C){let w=n.get(C).__ref;w!==void 0&&(p.delete(w),_.unregister(w))}function L(C){B(C.target)}function F(C){I(C.target)}function B(C){C.removeEventListener("dispose",L),P(C),H(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&d.delete(C)}function I(C){C.removeEventListener("dispose",F),P(C),re(C)}function N(){for(let C of p){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?I(w):B(w))}p.clear(),d.clear()}function H(C){let w=n.get(C);if(w.__webglInit===void 0)return;let j=C.source,Se=f.get(j);if(Se){let _e=Se[w.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&z(C),Object.keys(Se).length===0&&f.delete(j)}n.remove(C)}function z(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let j=C.source,Se=f.get(j);delete Se[w.__cacheKey],a.memory.textures--}function re(C){let w=n.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let j=C.depthTexture;if(j&&j.renderTarget===C&&B(j),C.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(w.__webglFramebuffer[_e]))for(let Te=0;Te<w.__webglFramebuffer[_e].length;Te++)i.deleteFramebuffer(w.__webglFramebuffer[_e][Te]);else i.deleteFramebuffer(w.__webglFramebuffer[_e]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[_e])}else{if(Array.isArray(w.__webglFramebuffer))for(let _e=0;_e<w.__webglFramebuffer.length;_e++)i.deleteFramebuffer(w.__webglFramebuffer[_e]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let _e=0;_e<w.__webglColorRenderbuffer.length;_e++)w.__webglColorRenderbuffer[_e]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[_e]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Se=C.textures;for(let _e=0,Te=Se.length;_e<Te;_e++){let Ee=n.get(Se[_e]);Ee.__webglTexture&&(i.deleteTexture(Ee.__webglTexture),a.memory.textures--),n.remove(Se[_e])}n.remove(C)}let Y=0;function X(){Y=0}function te(){return Y}function fe(C){Y=C}function be(){let C=Y;return C>=s.maxTextures&&et("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,C}function Q(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function D(C,w){let j=n.get(C);if(C.isVideoTexture&&at(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&j.__version!==C.version){let Se=C.image;if(Se===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{se(j,C,w);return}}else C.isExternalTexture&&(j.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+w)}function A(C,w){let j=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&j.__version!==C.version){se(j,C,w);return}else C.isExternalTexture&&(j.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+w)}function k(C,w){let j=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&j.__version!==C.version){se(j,C,w);return}t.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+w)}function O(C,w){let j=n.get(C);if(C.version>0&&j.__version!==C.version){ve(j,C,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+w)}let W={[hi]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[qr]:i.MIRRORED_REPEAT},$={[on]:i.NEAREST,[gc]:i.NEAREST_MIPMAP_NEAREST,[pr]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[ca]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},ee={[dp]:i.NEVER,[Iu]:i.ALWAYS,[pp]:i.LESS,[Ru]:i.LEQUAL,[mp]:i.EQUAL,[Cu]:i.GEQUAL,[gp]:i.GREATER,[xp]:i.NOTEQUAL};function J(C,w){if(w.type===ti&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===en||w.magFilter===ca||w.magFilter===pr||w.magFilter===di||w.minFilter===en||w.minFilter===ca||w.minFilter===pr||w.minFilter===di)&&et("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,W[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,W[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,W[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,$[w.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,$[w.minFilter]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ee[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===on||w.minFilter!==pr&&w.minFilter!==di||w.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Me(C,w){let j=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",L),T(w));let Se=w.source,_e=f.get(Se);_e===void 0&&(_e={},f.set(Se,_e));let Te=Q(w);if(Te!==C.__cacheKey){_e[Te]===void 0&&(_e[Te]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),_e[Te].usedTimes++;let Ee=_e[C.__cacheKey];Ee!==void 0&&(_e[C.__cacheKey].usedTimes--,Ee.usedTimes===0&&z(w)),C.__cacheKey=Te,C.__webglTexture=_e[Te].texture}return j}function ie(C,w,j){return Math.floor(Math.floor(C/j)/w)}function ne(C,w,j,Se){let Te=C.updateRanges;if(Te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,j,Se,w.data);else{Te.sort((G,xe)=>G.start-xe.start);let Ee=0;for(let G=1;G<Te.length;G++){let xe=Te[Ee],me=Te[G],Fe=xe.start+xe.count,Pe=ie(me.start,w.width,4),Ue=ie(xe.start,w.width,4);me.start<=Fe+1&&Pe===Ue&&ie(me.start+me.count-1,w.width,4)===Pe?xe.count=Math.max(xe.count,me.start+me.count-xe.start):(++Ee,Te[Ee]=me)}Te.length=Ee+1;let pe=t.getParameter(i.UNPACK_ROW_LENGTH),ye=t.getParameter(i.UNPACK_SKIP_PIXELS),Ne=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let G=0,xe=Te.length;G<xe;G++){let me=Te[G],Fe=Math.floor(me.start/4),Pe=Math.ceil(me.count/4),Ue=Fe%w.width,ke=Math.floor(Fe/w.width),tt=Pe,Z=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,ke),t.texSubImage2D(i.TEXTURE_2D,0,Ue,ke,tt,Z,j,Se,w.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,pe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function se(C,w,j){let Se=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Se=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Se=i.TEXTURE_3D);let _e=Me(C,w),Te=w.source;t.bindTexture(Se,C.__webglTexture,i.TEXTURE0+j);let Ee=n.get(Te);if(Te.version!==Ee.__version||_e===!0){if(t.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Z=yt.getPrimaries(yt.workingColorSpace),ge=w.colorSpace===Ms?null:yt.getPrimaries(w.colorSpace),Ce=w.colorSpace===Ms||Z===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let ye=v(w.image,!1,s.maxTextureSize);ye=Xe(w,ye);let Ne=r.convert(w.format,w.colorSpace),G=r.convert(w.type),xe=M(w.internalFormat,Ne,G,w.normalized,w.colorSpace,w.isVideoTexture);J(Se,w);let me,Fe=w.mipmaps,Pe=w.isVideoTexture!==!0,Ue=Ee.__version===void 0||_e===!0,ke=Te.dataReady,tt=g(w,ye);if(w.isDepthTexture)xe=y(w.format===vs,w.type),Ue&&(Pe?t.texStorage2D(i.TEXTURE_2D,1,xe,ye.width,ye.height):t.texImage2D(i.TEXTURE_2D,0,xe,ye.width,ye.height,0,Ne,G,null));else if(w.isDataTexture)if(Fe.length>0){Pe&&Ue&&t.texStorage2D(i.TEXTURE_2D,tt,xe,Fe[0].width,Fe[0].height);for(let Z=0,ge=Fe.length;Z<ge;Z++)me=Fe[Z],Pe?ke&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,me.width,me.height,Ne,G,me.data):t.texImage2D(i.TEXTURE_2D,Z,xe,me.width,me.height,0,Ne,G,me.data);w.generateMipmaps=!1}else Pe?(Ue&&t.texStorage2D(i.TEXTURE_2D,tt,xe,ye.width,ye.height),ke&&ne(w,ye,Ne,G)):t.texImage2D(i.TEXTURE_2D,0,xe,ye.width,ye.height,0,Ne,G,ye.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Pe&&Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,xe,Fe[0].width,Fe[0].height,ye.depth);for(let Z=0,ge=Fe.length;Z<ge;Z++)if(me=Fe[Z],w.format!==pi)if(Ne!==null)if(Pe){if(ke)if(w.layerUpdates.size>0){let Ce=Gu(me.width,me.height,w.format,w.type);for(let ae of w.layerUpdates){let Oe=me.data.subarray(ae*Ce/me.data.BYTES_PER_ELEMENT,(ae+1)*Ce/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,ae,me.width,me.height,1,Ne,Oe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,me.width,me.height,ye.depth,Ne,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,xe,me.width,me.height,ye.depth,0,me.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?ke&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,me.width,me.height,ye.depth,Ne,G,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Z,xe,me.width,me.height,ye.depth,0,Ne,G,me.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Pe&&Ue&&t.texStorage2D(i.TEXTURE_2D,tt,xe,Fe[0].width,Fe[0].height);for(let Z=0,ge=Fe.length;Z<ge;Z++)me=Fe[Z],w.format!==pi?Ne!==null?Pe?ke&&t.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,me.width,me.height,Ne,me.data):t.compressedTexImage2D(i.TEXTURE_2D,Z,xe,me.width,me.height,0,me.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?ke&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,me.width,me.height,Ne,G,me.data):t.texImage2D(i.TEXTURE_2D,Z,xe,me.width,me.height,0,Ne,G,me.data)}else if(w.isDataArrayTexture)if(Pe){if(Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,xe,ye.width,ye.height,ye.depth),ke)if(w.layerUpdates.size>0){let Z=Gu(ye.width,ye.height,w.format,w.type);for(let ge of w.layerUpdates){let Ce=ye.data.subarray(ge*Z/ye.data.BYTES_PER_ELEMENT,(ge+1)*Z/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,ye.width,ye.height,1,Ne,G,Ce)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Ne,G,ye.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,xe,ye.width,ye.height,ye.depth,0,Ne,G,ye.data);else if(w.isData3DTexture)Pe?(Ue&&t.texStorage3D(i.TEXTURE_3D,tt,xe,ye.width,ye.height,ye.depth),ke&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Ne,G,ye.data)):t.texImage3D(i.TEXTURE_3D,0,xe,ye.width,ye.height,ye.depth,0,Ne,G,ye.data);else if(w.isFramebufferTexture){if(Ue)if(Pe)t.texStorage2D(i.TEXTURE_2D,tt,xe,ye.width,ye.height);else{let Z=ye.width,ge=ye.height;for(let Ce=0;Ce<tt;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,xe,Z,ge,0,Ne,G,null),Z>>=1,ge>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let Z=i.canvas;if(Z.hasAttribute("layoutsubtree")||Z.setAttribute("layoutsubtree","true"),ye.parentNode!==Z){Z.appendChild(ye),d.add(w),Z.onpaint=ge=>{let Ce=ge.changedElements;for(let ae of d)Ce.includes(ae.image)&&(ae.needsUpdate=!0)},Z.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ye);else{let Ce=i.RGBA,ae=i.RGBA,Oe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ce,ae,Oe,ye)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Fe.length>0){if(Pe&&Ue){let Z=Le(Fe[0]);t.texStorage2D(i.TEXTURE_2D,tt,xe,Z.width,Z.height)}for(let Z=0,ge=Fe.length;Z<ge;Z++)me=Fe[Z],Pe?ke&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,Ne,G,me):t.texImage2D(i.TEXTURE_2D,Z,xe,Ne,G,me);w.generateMipmaps=!1}else if(Pe){if(Ue){let Z=Le(ye);t.texStorage2D(i.TEXTURE_2D,tt,xe,Z.width,Z.height)}ke&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,G,ye)}else t.texImage2D(i.TEXTURE_2D,0,xe,Ne,G,ye);b(w)&&w.mipmapsAutoUpdate===!0&&S(Se),Ee.__version=Te.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function ve(C,w,j){if(w.image.length!==6)return;let Se=Me(C,w),_e=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+j);let Te=n.get(_e);if(_e.version!==Te.__version||Se===!0){t.activeTexture(i.TEXTURE0+j);let Ee=yt.getPrimaries(yt.workingColorSpace),pe=w.colorSpace===Ms?null:yt.getPrimaries(w.colorSpace),ye=w.colorSpace===Ms||Ee===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Ne=w.isCompressedTexture||w.image[0].isCompressedTexture,G=w.image[0]&&w.image[0].isDataTexture,xe=[];for(let ae=0;ae<6;ae++)!Ne&&!G?xe[ae]=v(w.image[ae],!0,s.maxCubemapSize):xe[ae]=G?w.image[ae].image:w.image[ae],xe[ae]=Xe(w,xe[ae]);let me=xe[0],Fe=r.convert(w.format,w.colorSpace),Pe=r.convert(w.type),Ue=M(w.internalFormat,Fe,Pe,w.normalized,w.colorSpace),ke=w.isVideoTexture!==!0,tt=Te.__version===void 0||Se===!0,Z=_e.dataReady,ge=g(w,me);J(i.TEXTURE_CUBE_MAP,w);let Ce;if(w.isDepthTexture){if(Ue=y(w.format===vs,w.type),tt)if(ke)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ue,me.width,me.height);else for(let ae=0;ae<6;ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Ue,me.width,me.height,0,Fe,Pe,null)}else if(Ne){ke&&tt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,Ue,me.width,me.height);for(let ae=0;ae<6;ae++){Ce=xe[ae].mipmaps;for(let Oe=0;Oe<Ce.length;Oe++){let $e=Ce[Oe];w.format!==pi?Fe!==null?ke?Z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Oe,0,0,$e.width,$e.height,Fe,$e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Oe,Ue,$e.width,$e.height,0,$e.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Oe,0,0,$e.width,$e.height,Fe,Pe,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Oe,Ue,$e.width,$e.height,0,Fe,Pe,$e.data)}}}else{if(Ce=w.mipmaps,ke&&tt){Ce.length>0&&ge++;let ae=Le(xe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,Ue,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(G){ke?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,xe[ae].width,xe[ae].height,Fe,Pe,xe[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Ue,xe[ae].width,xe[ae].height,0,Fe,Pe,xe[ae].data);for(let Oe=0;Oe<Ce.length;Oe++){let ht=Ce[Oe].image[ae].image;ke?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Oe+1,0,0,ht.width,ht.height,Fe,Pe,ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Oe+1,Ue,ht.width,ht.height,0,Fe,Pe,ht.data)}}else{ke?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Fe,Pe,xe[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Ue,Fe,Pe,xe[ae]);for(let Oe=0;Oe<Ce.length;Oe++){let $e=Ce[Oe];ke?Z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Oe+1,0,0,Fe,Pe,$e.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Oe+1,Ue,Fe,Pe,$e.image[ae])}}}b(w)&&w.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Te.__version=_e.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function ue(C,w,j,Se,_e,Te){let Ee=r.convert(j.format,j.colorSpace),pe=r.convert(j.type),ye=M(j.internalFormat,Ee,pe,j.normalized,j.colorSpace),Ne=n.get(w),G=n.get(j);if(G.__renderTarget=w,!Ne.__hasExternalTextures){let xe=Math.max(1,w.width>>Te),me=Math.max(1,w.height>>Te);_e===i.TEXTURE_3D||_e===i.TEXTURE_2D_ARRAY?t.texImage3D(_e,Te,ye,xe,me,w.depth,0,Ee,pe,null):t.texImage2D(_e,Te,ye,xe,me,0,Ee,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Re(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,_e,G.__webglTexture,0,nt(w)):(_e===i.TEXTURE_2D||_e>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Se,_e,G.__webglTexture,Te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function q(C,w,j){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){let Se=w.depthTexture,_e=Se&&Se.isDepthTexture?Se.type:null,Te=y(w.stencilBuffer,_e),Ee=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Re(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt(w),Te,w.width,w.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt(w),Te,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Te,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,C)}else{let Se=w.textures;for(let _e=0;_e<Se.length;_e++){let Te=Se[_e],Ee=r.convert(Te.format,Te.colorSpace),pe=r.convert(Te.type),ye=M(Te.internalFormat,Ee,pe,Te.normalized,Te.colorSpace);Re(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt(w),ye,w.width,w.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt(w),ye,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ye,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function le(C,w,j){let Se=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let _e=n.get(w.depthTexture);_e.__renderTarget=w;let Te=Se?w.depthTexture.image[0]:w.depthTexture.image;(!_e.__webglTexture||Te.width!==w.width||Te.height!==w.height)&&(Te.width=w.width,Te.height=w.height,w.depthTexture.needsUpdate=!0),Se?O(w.depthTexture,0):D(w.depthTexture,0);let Ee=_e.__webglTexture,pe=nt(w),ye=Se?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,Ne=w.depthTexture.format===vs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===hs)Re(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,ye,Ee,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,ye,Ee,0);else if(w.depthTexture.format===vs)Re(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,ye,Ee,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,ye,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oe(C){let w=n.get(C),j=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let Se=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Se){let _e=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Se.removeEventListener("dispose",_e)};Se.addEventListener("dispose",_e),w.__depthDisposeCallback=_e}w.__boundDepthTexture=Se}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(j)for(let Se=0;Se<6;Se++)le(w.__webglFramebuffer[Se],C,Se);else C.texture.mipmaps.length>0?le(w.__webglFramebuffer[0],C,0):le(w.__webglFramebuffer,C,0);else if(j){w.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Se]),w.__webglDepthbuffer[Se]===void 0)w.__webglDepthbuffer[Se]=i.createRenderbuffer(),q(w.__webglDepthbuffer[Se],C,!1);else{let _e=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=w.__webglDepthbuffer[Se];i.bindRenderbuffer(i.RENDERBUFFER,Te),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,Te)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),q(w.__webglDepthbuffer,C,!1);else{let _e=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Te),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,Te)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(C,w,j){let Se=n.get(C);w!==void 0&&ue(Se.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&oe(C)}function Ie(C){let w=C.texture,j=n.get(C),Se=n.get(w);C.addEventListener("dispose",F),T(C);let _e=C.textures,Te=C.isWebGLCubeRenderTarget===!0,Ee=_e.length>1;if(Ee||(Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture()),Se.__version=w.version,a.memory.textures++),Te){j.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(w.mipmaps.length>0){j.__webglFramebuffer[pe]=[];for(let ye=0;ye<w.mipmaps.length;ye++)j.__webglFramebuffer[pe][ye]=i.createFramebuffer()}else j.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(w.mipmaps.length>0){j.__webglFramebuffer=[];for(let pe=0;pe<w.mipmaps.length;pe++)j.__webglFramebuffer[pe]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let pe=0,ye=_e.length;pe<ye;pe++){let Ne=n.get(_e[pe]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Re(C)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let pe=0;pe<_e.length;pe++){let ye=_e[pe];j.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[pe]);let Ne=r.convert(ye.format,ye.colorSpace),G=r.convert(ye.type),xe=M(ye.internalFormat,Ne,G,ye.normalized,ye.colorSpace,C.isXRRenderTarget===!0),me=nt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,me,xe,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,j.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),q(j.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Te){t.bindTexture(i.TEXTURE_CUBE_MAP,Se.__webglTexture),J(i.TEXTURE_CUBE_MAP,w);for(let pe=0;pe<6;pe++)if(w.mipmaps.length>0)for(let ye=0;ye<w.mipmaps.length;ye++)ue(j.__webglFramebuffer[pe][ye],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ye);else ue(j.__webglFramebuffer[pe],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);b(w)?S(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let pe=0,ye=_e.length;pe<ye;pe++){let Ne=_e[pe],G=n.get(Ne),xe=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(xe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,G.__webglTexture),J(xe,Ne),ue(j.__webglFramebuffer,C,Ne,i.COLOR_ATTACHMENT0+pe,xe,0),b(Ne)&&S(xe)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,Se.__webglTexture),J(pe,w),w.mipmaps.length>0)for(let ye=0;ye<w.mipmaps.length;ye++)ue(j.__webglFramebuffer[ye],C,w,i.COLOR_ATTACHMENT0,pe,ye);else ue(j.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,pe,0);b(w)?S(pe):w.mipmaps.length>0&&i.texParameteri(pe,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&oe(C)}function U(C){let w=C.textures;for(let j=0,Se=w.length;j<Se;j++){let _e=w[j];if(b(_e)&&_e.mipmapsAutoUpdate===!0){let Te=E(C),Ee=n.get(_e).__webglTexture;t.bindTexture(Te,Ee),S(Te),t.unbindTexture()}}}let Ge=[];function Ve(C){if(C.samples>0){if(Re(C)===!1){let w=C.textures,j=C.width,Se=C.height,_e=i.COLOR_BUFFER_BIT,Te=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(C),pe=w.length>1;if(pe)for(let Ne=0;Ne<w.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Ne=0;Ne<w.length;Ne++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(_e|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(_e|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ne]);let G=n.get(w[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,j,Se,0,0,j,Se,_e,i.NEAREST),c===!0&&(Ge.length=0,Ge.push(i.COLOR_ATTACHMENT0+Ne),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ge.push(Te),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let Ne=0;Ne<w.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ne]);let G=n.get(w[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,G,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function nt(C){return Math.min(s.maxSamples,C.samples)}function Re(C){let w=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function at(C){let w=a.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function Xe(C,w){let j=C.colorSpace,Se=C.format,_e=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||j!==Gn&&j!==Ms&&(yt.getTransfer(j)===Ot?(Se!==pi||_e!==Kn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",j)),w}function Le(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=be,this.resetTextureUnits=X,this.getTextureUnits=te,this.setTextureUnits=fe,this.setTexture2D=D,this.setTexture2DArray=A,this.setTexture3D=k,this.setTextureCube=O,this.rebindTextures=we,this.setupRenderTarget=Ie,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=Re,this.dispose=N}function pv(i,e){function t(n,s=Ms){let r,a=yt.getTransfer(s);if(n===Kn)return i.UNSIGNED_BYTE;if(n===_c)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mu)return i.BYTE;if(n===Su)return i.SHORT;if(n===ha)return i.UNSIGNED_SHORT;if(n===xc)return i.INT;if(n===Ii)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===Pi)return i.HALF_FLOAT;if(n===Tu)return i.ALPHA;if(n===Au)return i.RGB;if(n===pi)return i.RGBA;if(n===hs)return i.DEPTH_COMPONENT;if(n===vs)return i.DEPTH_STENCIL;if(n===vc)return i.RED;if(n===Mc)return i.RED_INTEGER;if(n===zs)return i.RG;if(n===Sc)return i.RG_INTEGER;if(n===bc)return i.RGBA_INTEGER;if(n===Ro||n===Co||n===Io||n===Po)if(a===Ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wc||n===Tc||n===Ac||n===Ec)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ac)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rc||n===Cc||n===Ic||n===Pc||n===Lc||n===Lo||n===Nc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rc||n===Cc)return a===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ic)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pc)return r.COMPRESSED_R11_EAC;if(n===Lc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Lo)return r.COMPRESSED_RG11_EAC;if(n===Nc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Dc||n===Uc||n===Fc||n===Oc||n===Bc||n===zc||n===kc||n===Gc||n===Vc||n===Hc||n===Wc||n===Xc||n===qc||n===Yc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===kc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yc)return a===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kc||n===Zc||n===Jc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Kc)return a===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jc||n===$c||n===No||n===Qc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===jc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===No)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gv=`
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

}`,Ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ao(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Un({vertexShader:mv,fragmentShader:gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ju=class extends Gi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new Ju,x={},v=t.getContextAttributes(),b=null,S=null,E=[],M=[],y=new De,g=null,T=null,P=new _n;P.viewport=new zt;let L=new _n;L.viewport=new zt;let F=[P,L],B=new fc,I=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let D=E[Q];return D===void 0&&(D=new $r,E[Q]=D),D.getTargetRaySpace()},this.getControllerGrip=function(Q){let D=E[Q];return D===void 0&&(D=new $r,E[Q]=D),D.getGripSpace()},this.getHand=function(Q){let D=E[Q];return D===void 0&&(D=new $r,E[Q]=D),D.getHandSpace()};function H(Q){let D=M.indexOf(Q.inputSource);if(D===-1)return;let A=E[D];A!==void 0&&(A.update(Q.inputSource,Q.frame,l||a),A.dispatchEvent({type:Q.type,data:Q.inputSource}))}function z(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",re);for(let Q=0;Q<E.length;Q++){let D=M[Q];D!==null&&(M[Q]=null,E[Q].disconnect(D))}I=null,N=null,m.reset();for(let Q in x)delete x[Q];if(e.setRenderTarget(b),f=null,u=null,d=null,s=null,S=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(g),e.setSize(y.width,y.height,!1),T!==null){let Q=T.camera;Q.fov=T.fov,Q.zoom=T.zoom,Q.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",z),s.addEventListener("inputsourceschange",re),v.xrCompatible!==!0&&await t.makeXRCompatible(),g=e.getPixelRatio(),e.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let A=null,k=null,O=null;v.depth&&(O=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,A=v.stencil?vs:hs,k=v.stencil?mr:Ii);let W={colorFormat:t.RGBA8,depthFormat:O,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(W),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),S=new $n(u.textureWidth,u.textureHeight,{format:pi,type:Kn,depthTexture:new ds(u.textureWidth,u.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,A),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let A={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,A),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new $n(f.framebufferWidth,f.framebufferHeight,{format:pi,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),be.setContext(s),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function re(Q){for(let D=0;D<Q.removed.length;D++){let A=Q.removed[D],k=M.indexOf(A);k>=0&&(M[k]=null,E[k].disconnect(A))}for(let D=0;D<Q.added.length;D++){let A=Q.added[D],k=M.indexOf(A);if(k===-1){for(let W=0;W<E.length;W++)if(W>=M.length){M.push(A),k=W;break}else if(M[W]===null){M[W]=A,k=W;break}if(k===-1)break}let O=E[k];O&&O.connect(A)}}function Y(Q,D){D===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(D.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let D=Q.near,A=Q.far;m.texture!==null&&(m.depthNear>0&&(D=m.depthNear),m.depthFar>0&&(A=m.depthFar)),B.near=L.near=P.near=D,B.far=L.far=P.far=A,(I!==B.near||N!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),I=B.near,N=B.far),B.layers.mask=Q.layers.mask|6,P.layers.mask=B.layers.mask&-5,L.layers.mask=B.layers.mask&-3;let k=Q.parent,O=B.cameras;Y(B,k);for(let W=0;W<O.length;W++)Y(O[W],k);B.projectionMatrix.copy(P.projectionMatrix),B.projectionMatrixInverse.copy(P.projectionMatrixInverse),T===null&&Q.isPerspectiveCamera&&(T={camera:Q,fov:Q.fov,zoom:Q.zoom}),X(Q,B,k)};function X(Q,D,A){A===null?Q.matrix.copy(D.matrixWorld):(Q.matrix.copy(A.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(D.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(D.projectionMatrix),Q.projectionMatrixInverse.copy(D.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=tr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(Q){c=Q,u!==null&&(u.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(Q){return x[Q]};let te=null;function fe(Q,D){if(h=D.getViewerPose(l||a),p=D,h!==null){let A=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let k=!1;A.length!==B.cameras.length&&(B.cameras.length=0,k=!0);for(let ee=0;ee<A.length;ee++){let J=A[ee],Me=null;if(f!==null)Me=f.getViewport(J);else{let ne=d.getViewSubImage(u,J);Me=ne.viewport,ee===0&&(e.setRenderTargetTextures(S,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(S))}let ie=F[ee];ie===void 0&&(ie=new _n,ie.layers.enable(ee),ie.viewport=new zt,F[ee]=ie),ie.matrix.fromArray(J.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(J.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Me.x,Me.y,Me.width,Me.height),ee===0&&(B.matrix.copy(ie.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),k===!0&&B.cameras.push(ie)}let O=s.enabledFeatures;if(O&&O.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let ee=d.getDepthInformation(A[0]);ee&&ee.isValid&&ee.texture&&m.init(ee,s.renderState)}if(O&&O.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let ee=0;ee<A.length;ee++){let J=A[ee].camera;if(J){let Me=x[J];Me||(Me=new ao,x[J]=Me);let ie=d.getCameraImage(J);Me.sourceTexture=ie}}}}for(let A=0;A<E.length;A++){let k=M[A],O=E[A];k!==null&&O!==void 0&&O.update(k,D,l||a)}te&&te(Q,D),D.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:D}),p=null}let be=new $p;be.setAnimationLoop(fe),this.setAnimationLoop=function(Q){te=Q},this.dispose=function(){}}},xv=new lt,lm=new ct;lm.set(-1,0,0,0,1,0,0,0,1);function _v(i,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Bu(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,v,b,S){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),d(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),u(m,x),x.isMeshPhysicalMaterial&&f(m,x,S)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),_(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&o(m,x)):x.isPointsMaterial?c(m,x,v,b):x.isSpriteMaterial?l(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Mn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Mn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let v=e.get(x),b=v.envMap,S=v.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(xv.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(lm),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function o(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function c(m,x,v,b){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*v,m.scale.value=b*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function l(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function d(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function u(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function f(m,x,v){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Mn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function _(m,x){let v=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function yv(i,e,t,n){let s={},r={};function a(v,b){let S=b.program;n.uniformBlockBinding(v,S,s[v.id])}function o(v,b){let S=s[v.id];S===void 0&&(p(v),S=c(v),s[v.id]=S,v.addEventListener("dispose",m));let E=b.program;n.updateUBOMapping(v,E);let M=e.render.frame;r[v.id]!==M&&(l(v),r[v.id]=M)}function c(v){let b=i.createBuffer(),S=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,S,E),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function l(v){let b=s[v.id],S=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let M=0,y=S.length;M<y;M++){let g=S[M];if(Array.isArray(g))for(let T=0,P=g.length;T<P;T++)h(g[T],M,T,E);else h(g,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,b,S,E){if(u(v,b,S,E)===!0){let M=v.__offset,y=v.value;if(Array.isArray(y)){let g=0;for(let T=0;T<y.length;T++){let P=y[T],L=_(P,!0);d(P,v.__data,g),g+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,v.__data)}}function d(v,b,S){typeof v=="number"||typeof v=="boolean"?b[S]=v:v.isMatrix3?(b[S]=v.elements[0],b[S+1]=v.elements[1],b[S+2]=v.elements[2],b[S+3]=0,b[S+4]=v.elements[3],b[S+5]=v.elements[4],b[S+6]=v.elements[5],b[S+7]=0,b[S+8]=v.elements[6],b[S+9]=v.elements[7],b[S+10]=v.elements[8],b[S+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-S),S):v.toArray(b,S)}function u(v,b,S,E){let M=v.value,y=b+"_"+S;if(Array.isArray(M)){E[y]===void 0&&(E[y]=[]);let g=E[y],T=!1;for(let P=0;P<M.length;P++)f(M[P],g,P)===!0&&(T=!0);return T}return f(M,E,y)}function f(v,b,S){if(b[S]===void 0)return typeof v=="number"||typeof v=="boolean"?b[S]=v:ArrayBuffer.isView(v)?b[S]=v.slice():b[S]=v.clone(),!0;{let E=b[S];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return b[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let b=v.uniforms,S=0,E=16;for(let y=0,g=b.length;y<g;y++){let T=Array.isArray(b[y])?b[y]:[b[y]];for(let P=0,L=T.length;P<L;P++){let F=T[P],B=Array.isArray(F.value)?F.value:[F.value],I=Array.isArray(b[y])||Array.isArray(F.value),N=S;for(let z=0,re=B.length;z<re;z++){let Y=B[z],X=_(Y,I),te=S%E,fe=te%X.boundary,be=te+fe;S+=fe,be!==0&&E-be<X.storage&&(S+=E-be),z===0&&(N=S),S+=X.storage}let H=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new H((S-N)/Float32Array.BYTES_PER_ELEMENT),F.__offset=N}}let M=S%E;return M>0&&(S+=E-M),v.__size=S,v.__cache={},this}function _(v,b){let S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):et("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(v){let b=v.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function x(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:x}}var vv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ji=null;function Mv(){return Ji===null&&(Ji=new Vi(vv,16,16,zs,Pi),Ji.name="DFG_LUT",Ji.minFilter=en,Ji.magFilter=en,Ji.wrapS=li,Ji.wrapT=li,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}var ih=class{constructor(e={}){let{canvas:t=_p(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Kn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=f,m=new Set([bc,Sc,Mc]),x=new Set([Kn,Ii,ha,mr,_c,yc]),v=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},E=null,M=null,y=[],g=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,L=!1,F=null,B=null,I=null,N=null;this._outputColorSpace=an;let H=0,z=0,re=null,Y=-1,X=null,te=new zt,fe=new zt,be=null,Q=new qe(0),D=0,A=t.width,k=t.height,O=1,W=null,$=null,ee=new zt(0,0,A,k),J=new zt(0,0,A,k),Me=!1,ie=new Us,ne=new ql,se=!1,ve=!1,ue=new lt,q=new V,le=new zt,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Ie(){return re===null?O:1}let U=n;function Ge(R,K){return t.getContext(R,K)}let Ve,nt,Re,at,Xe,Le,C,w,j,Se,_e,Te,Ee,pe,ye,Ne,G,xe,me,Fe,Pe,Ue,ke;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",ae,!1),U===null){let K="webgl2";if(U=Ge(K,R),U===null)throw Ge(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(R){throw t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),ot("WebGLRenderer: "+R.message),R}function tt(){Ve=new L1(U),Ve.init(),Pe=new pv(U,Ve),nt=new M1(U,Ve,e,Pe),Re=new fv(U,Ve),nt.reversedDepthBuffer&&u&&Re.buffers.depth.setReversed(!0),B=U.createFramebuffer(),I=U.createFramebuffer(),N=U.createFramebuffer(),at=new U1(U),Xe=new $y,Le=new dv(U,Ve,Re,Xe,nt,Pe,at),C=new P1(P),w=new Og(U),Ue=new y1(U,w),j=new N1(U,w,at,Ue),Se=new O1(U,j,w,Ue,at),xe=new F1(U,nt,Le),ye=new S1(Xe),_e=new jy(P,C,Ve,nt,Ue,ye),Te=new _v(P,Xe),Ee=new ev,pe=new av(Ve),G=new _1(P,C,Re,Se,p,c),Ne=new uv(P,Se,nt),ke=new yv(U,at,nt,Re),me=new v1(U,Ve,at),Fe=new D1(U,Ve,at),at.programs=_e.programs,P.capabilities=nt,P.extensions=Ve,P.properties=Xe,P.renderLists=Ee,P.shadowMap=Ne,P.state=Re,P.info=at}_!==Kn&&(T=new z1(_,t.width,t.height,o,s,r));let Z=new ju(P,U);this.xr=Z,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let R=Ve.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ve.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(R){R!==void 0&&(O=R,this.setSize(A,k,!1))},this.getSize=function(R){return R.set(A,k)},this.setSize=function(R,K,de=!0){if(Z.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}A=R,k=K,t.width=Math.floor(R*O),t.height=Math.floor(K*O),de===!0&&(t.style.width=R+"px",t.style.height=K+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,R,K)},this.getDrawingBufferSize=function(R){return R.set(A*O,k*O).floor()},this.setDrawingBufferSize=function(R,K,de){A=R,k=K,O=de,t.width=Math.floor(R*de),t.height=Math.floor(K*de),this.setViewport(0,0,R,K)},this.setEffects=function(R){if(_===Kn){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let K=0;K<R.length;K++)if(R[K].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(te)},this.getViewport=function(R){return R.copy(ee)},this.setViewport=function(R,K,de,ce){R.isVector4?ee.set(R.x,R.y,R.z,R.w):ee.set(R,K,de,ce),Re.viewport(te.copy(ee).multiplyScalar(Ie()).round())},this.getScissor=function(R){return R.copy(J)},this.setScissor=function(R,K,de,ce){R.isVector4?J.set(R.x,R.y,R.z,R.w):J.set(R,K,de,ce),Re.scissor(fe.copy(J).multiplyScalar(Ie()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(R){Re.setScissorTest(Me=R)},this.setOpaqueSort=function(R){W=R},this.setTransparentSort=function(R){$=R},this.getClearColor=function(R){return R.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(R=!0,K=!0,de=!0){let ce=0;if(R){let he=!1;if(re!==null){let Be=re.texture.format;he=m.has(Be)}if(he){let Be=re.texture.type,Je=x.has(Be),ze=G.getClearColor(),He=G.getClearAlpha(),Ze=ze.r,it=ze.g,bt=ze.b;Je?(v[0]=Ze,v[1]=it,v[2]=bt,v[3]=He,U.clearBufferuiv(U.COLOR,0,v)):(b[0]=Ze,b[1]=it,b[2]=bt,b[3]=He,U.clearBufferiv(U.COLOR,0,b))}else ce|=U.COLOR_BUFFER_BIT}K&&(ce|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),de&&(ce|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ce!==0&&U.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),F=R},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),G.dispose(),Ee.dispose(),pe.dispose(),Le.dispose(),Xe.dispose(),C.dispose(),Se.dispose(),j.dispose(),Ue.dispose(),ke.dispose(),_e.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",St),Z.removeEventListener("sessionend",Et),Nt.stop()};function ge(R){R.preventDefault(),Za("WebGLRenderer: Context Lost."),L=!0}function Ce(){Za("WebGLRenderer: Context Restored."),L=!1;let R=at.autoReset,K=Ne.enabled,de=Ne.autoUpdate,ce=Ne.needsUpdate,he=Ne.type;tt(),at.autoReset=R,Ne.enabled=K,Ne.autoUpdate=de,Ne.needsUpdate=ce,Ne.type=he}function ae(R){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Oe(R){let K=R.target;K.removeEventListener("dispose",Oe),$e(K)}function $e(R){ht(R),Xe.remove(R)}function ht(R){let K=Xe.get(R).programs;K!==void 0&&(K.forEach(function(de){_e.releaseProgram(de)}),R.isShaderMaterial&&_e.releaseShaderCache(R))}this.renderBufferDirect=function(R,K,de,ce,he,Be){K===null&&(K=oe);let Je=he.isMesh&&he.matrixWorld.determinantAffine()<0,ze=Xs(R,K,de,ce,he);Re.setMaterial(ce,Je);let He=de.index,Ze=1;if(ce.wireframe===!0){if(He=j.getWireframeAttribute(de),He===void 0)return;Ze=2}let it=de.drawRange,bt=de.attributes.position,je=it.start*Ze,wt=(it.start+it.count)*Ze;Be!==null&&(je=Math.max(je,Be.start*Ze),wt=Math.min(wt,(Be.start+Be.count)*Ze)),He!==null?(je=Math.max(je,0),wt=Math.min(wt,He.count)):bt!=null&&(je=Math.max(je,0),wt=Math.min(wt,bt.count));let Tt=wt-je;if(Tt<0||Tt===1/0)return;Ue.setup(he,ce,ze,de,He);let Ct,_t=me;if(He!==null&&(Ct=w.get(He),_t=Fe,_t.setIndex(Ct)),he.isMesh)ce.wireframe===!0?(Re.setLineWidth(ce.wireframeLinewidth*Ie()),_t.setMode(U.LINES)):_t.setMode(U.TRIANGLES);else if(he.isLine){let $t=ce.linewidth;$t===void 0&&($t=1),Re.setLineWidth($t*Ie()),he.isLineSegments?_t.setMode(U.LINES):he.isLineLoop?_t.setMode(U.LINE_LOOP):_t.setMode(U.LINE_STRIP)}else he.isPoints?_t.setMode(U.POINTS):he.isSprite&&_t.setMode(U.TRIANGLES);if(he.isBatchedMesh)if(Ve.get("WEBGL_multi_draw"))_t.renderMultiDraw(he._multiDrawStarts,he._multiDrawCounts,he._multiDrawCount);else{let $t=he._multiDrawStarts,Ye=he._multiDrawCounts,Rn=he._multiDrawCount,It=He?w.get(He).bytesPerElement:1,Oi=Xe.get(ce).currentProgram.getUniforms();for(let xn=0;xn<Rn;xn++)Oi.setValue(U,"_gl_DrawID",xn),_t.render($t[xn]/It,Ye[xn])}else if(he.isInstancedMesh)_t.renderInstances(je,Tt,he.count);else if(de.isInstancedBufferGeometry){let $t=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,Ye=Math.min(de.instanceCount,$t);_t.renderInstances(je,Tt,Ye)}else _t.render(je,Tt)};function sn(R,K,de,ce){F!==null&&R.isNodeMaterial&&F.setObject(ce,R),se===!0&&ye.setState(R,de,!1),R.transparent===!0&&R.side===Sn&&R.forceSinglePass===!1?(R.side=Mn,R.needsUpdate=!0,Zt(R,K,ce),R.side=Ki,R.needsUpdate=!0,Zt(R,K,ce),R.side=Sn):Zt(R,K,ce)}this.compile=function(R,K,de=null){de===null&&(de=R),F!==null&&F.renderStart(R,K,de),M=pe.get(de),M.init(K),g.push(M),de.traverseVisible(function(he){he.isLight&&he.layers.test(K.layers)&&(M.pushLight(he),he.castShadow&&M.pushShadow(he))}),R!==de&&R.traverseVisible(function(he){he.isLight&&he.layers.test(K.layers)&&(M.pushLight(he),he.castShadow&&M.pushShadow(he))}),M.setupLights(),F!==null&&F.updateLights(M.state.lightsArray),ve=this.localClippingEnabled,se=ye.init(this.clippingPlanes,ve),se===!0&&ye.setGlobalState(this.clippingPlanes,K),F!==null&&Ne.render(M.state.shadowsArray,de,K);let ce=new Set;return R.traverse(function(he){if(!(he.isMesh||he.isPoints||he.isLine||he.isSprite))return;let Be=he.material;if(Be)if(Array.isArray(Be))for(let Je=0;Je<Be.length;Je++){let ze=Be[Je];sn(ze,de,K,he),ce.add(ze)}else sn(Be,de,K,he),ce.add(Be)}),M=g.pop(),F!==null&&F.renderEnd(),ce},this.compileAsync=function(R,K,de=null){let ce=this.compile(R,K,de);return new Promise(he=>{function Be(){if(ce.forEach(function(Je){let He=Xe.get(Je).currentProgram;(He===void 0||He.isReady())&&ce.delete(Je)}),ce.size===0){he(R);return}setTimeout(Be,10)}Ve.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let Ht=null;function Xt(R){Ht&&Ht(R)}function St(){Nt.stop()}function Et(){Nt.start()}let Nt=new $p;Nt.setAnimationLoop(Xt),typeof self<"u"&&Nt.setContext(self),this.setAnimationLoop=function(R){Ht=R,Z.setAnimationLoop(R),R===null?Nt.stop():Nt.start()},Z.addEventListener("sessionstart",St),Z.addEventListener("sessionend",Et),this.render=function(R,K){if(K!==void 0&&K.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(R,K);let de=Z.enabled===!0&&Z.isPresenting===!0,ce=T!==null&&(re===null||de)&&T.begin(P,re);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(K),K=Z.getCamera()),R.isScene===!0&&R.onBeforeRender(P,R,K,re),M=pe.get(R,g.length),M.init(K),M.state.textureUnits=Le.getTextureUnits(),g.push(M),ue.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?ne.setFromArrayCamera(K):ie.setFromProjectionMatrix(ue,ci,K.reversedDepth),ve=this.localClippingEnabled,se=ye.init(this.clippingPlanes,ve),E=Ee.get(R,y.length),E.init(),y.push(E),this.info.render.frame++,Z.enabled===!0&&Z.isPresenting===!0){let Je=P.xr.getDepthSensingMesh();Je!==null&&qt(Je,K,-1/0,P.sortObjects)}qt(R,K,0,P.sortObjects),E.finish(),F!==null&&F.updateLights(M.state.lightsArray),P.sortObjects===!0&&E.sort(W,$),we=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,we&&G.addToRenderList(E,R),this.info.autoReset===!0&&this.info.reset(),se===!0&&ye.beginShadows();let he=M.state.shadowsArray;if(Ne.render(he,R,K),se===!0&&ye.endShadows(),(ce&&T.hasRenderPass())===!1){let Je=E.opaque,ze=E.transmissive;if(M.setupLights(),K.isArrayCamera){let He=K.cameras;if(ze.length>0)for(let Ze=0,it=He.length;Ze<it;Ze++){let bt=He[Ze];Ke(Je,ze,R,bt)}we&&G.render(R);for(let Ze=0,it=He.length;Ze<it;Ze++){let bt=He[Ze];Ae(E,R,bt,bt.viewport)}}else ze.length>0&&Ke(Je,ze,R,K),we&&G.render(R),Ae(E,R,K)}re!==null&&z===0&&(Le.updateMultisampleRenderTarget(re),Le.updateRenderTargetMipmap(re)),ce&&T.end(P),R.isScene===!0&&R.onAfterRender(P,R,K),Ue.resetDefaultState(),Y=-1,X=null,g.pop(),g.length>0?(M=g[g.length-1],Le.setTextureUnits(M.state.textureUnits),se===!0&&ye.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,F!==null&&F.renderEnd()};function qt(R,K,de,ce){if(R.visible===!1)return;if(R.layers.test(K.layers)){if(R.isGroup)de=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(K);else if(R.isLight)M.pushLight(R),R.castShadow&&M.pushShadow(R);else if(R.isSprite){let Je=K.isArrayCamera?ne:ie;if(!R.frustumCulled||R.intersectsFrustum(Je)){ce&&le.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ue);let ze=Se.update(R),He=R.material;He.visible&&E.push(R,ze,He,de,le.z,null,K)}}else if(R.isMesh||R.isLine||R.isPoints){let Je=K.isArrayCamera?ne:ie;if(!R.frustumCulled||R.intersectsFrustum(Je)){let ze=Se.update(R),He=R.material;if(ce&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),le.copy(R.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),le.copy(ze.boundingSphere.center)),le.applyMatrix4(R.matrixWorld).applyMatrix4(ue)),Array.isArray(He)){let Ze=ze.groups;for(let it=0,bt=Ze.length;it<bt;it++){let je=Ze[it],wt=He[je.materialIndex];wt&&wt.visible&&E.push(R,ze,wt,de,le.z,je,K)}}else He.visible&&E.push(R,ze,He,de,le.z,null,K)}}}let Be=R.children;for(let Je=0,ze=Be.length;Je<ze;Je++)qt(Be[Je],K,de,ce)}function Ae(R,K,de,ce){let{opaque:he,transmissive:Be,transparent:Je}=R;M.setupLightsView(de),se===!0&&ye.setGlobalState(P.clippingPlanes,de),ce&&Re.viewport(te.copy(ce)),he.length>0&&pt(he,K,de),Be.length>0&&pt(Be,K,de),Je.length>0&&pt(Je,K,de),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function Ke(R,K,de,ce){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ce.id]===void 0){let je=Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ce.id]=new $n(1,1,{generateMipmaps:!0,type:je?Pi:Kn,minFilter:di,samples:Math.max(4,nt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let Be=M.state.transmissionRenderTarget[ce.id],Je=ce.viewport||te;Be.setSize(Je.z*P.transmissionResolutionScale,Je.w*P.transmissionResolutionScale);let ze=P.getRenderTarget(),He=P.getActiveCubeFace(),Ze=P.getActiveMipmapLevel();P.setRenderTarget(Be),P.getClearColor(Q),D=P.getClearAlpha(),D<1&&P.setClearColor(16777215,.5),P.clear(),we&&G.render(de);let it=P.toneMapping;P.toneMapping=Zi;let bt=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),M.setupLightsView(ce),se===!0&&ye.setGlobalState(P.clippingPlanes,ce),pt(R,de,ce),Le.updateMultisampleRenderTarget(Be),Le.updateRenderTargetMipmap(Be),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let wt=0,Tt=K.length;wt<Tt;wt++){let Ct=K[wt],{object:_t,geometry:$t,material:Ye,group:Rn}=Ct;if(Ye.side===Sn&&_t.layers.test(ce.layers)){let It=Ye.side;Ye.side=Mn,Ye.needsUpdate=!0,ut(_t,de,ce,$t,Ye,Rn),Ye.side=It,Ye.needsUpdate=!0,je=!0}}je===!0&&(Le.updateMultisampleRenderTarget(Be),Le.updateRenderTargetMipmap(Be))}P.setRenderTarget(ze,He,Ze),P.setClearColor(Q,D),bt!==void 0&&(ce.viewport=bt),P.toneMapping=it}function pt(R,K,de){let ce=K.isScene===!0?K.overrideMaterial:null;for(let he=0,Be=R.length;he<Be;he++){let Je=R[he],{object:ze,geometry:He,group:Ze}=Je,it=Je.material;it.allowOverride===!0&&ce!==null&&(it=ce),ze.layers.test(de.layers)&&ut(ze,K,de,He,it,Ze)}}function ut(R,K,de,ce,he,Be){F!==null&&he.isNodeMaterial&&F.setObject(R,he),R.onBeforeRender(P,K,de,ce,he,Be),R.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),he.onBeforeRender(P,K,de,ce,R,Be),he.transparent===!0&&he.side===Sn&&he.forceSinglePass===!1?(he.side=Mn,he.needsUpdate=!0,P.renderBufferDirect(de,K,ce,he,R,Be),he.side=Ki,he.needsUpdate=!0,P.renderBufferDirect(de,K,ce,he,R,Be),he.side=Sn):P.renderBufferDirect(de,K,ce,he,R,Be),R.onAfterRender(P,K,de,ce,he,Be)}function mt(R){let K=0;for(let de of R)de.texture!==null&&K++;return K}function Zt(R,K,de){K.isScene!==!0&&(K=oe);let ce=Xe.get(R),he=M.state.lights,Be=M.state.shadowsArray,Je=he.state.version,ze=_e.getParameters(R,he.state,Be,K,de,M.state.lightProbeGridArray),He=_e.getProgramCacheKey(ze),Ze=ce.programs;ce.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?K.environment:null,ce.fog=K.fog;let it=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ce.envMap=C.get(R.envMap||ce.environment,it),ce.envMapRotation=ce.environment!==null&&R.envMap===null?K.environmentRotation:R.envMapRotation,Ze===void 0&&(R.addEventListener("dispose",Oe),Ze=new Map,ce.programs=Ze,ce.programVariants=new Map);let bt=Ze.get(He);if(bt!==void 0){if(ce.currentProgram===bt&&ce.lightsStateVersion===Je)return wr(R,ze),bt}else ze.uniforms=_e.getUniforms(R),F!==null&&R.isNodeMaterial&&F.build(R,de,ze),R.onBeforeCompile(ze,P),bt=_e.acquireProgram(ze,He),Ze.set(He,bt),ce.uniforms=ze.uniforms;let je=ce.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(je.clippingPlanes=ye.uniform),wr(R,ze),ce.needsLights=ts(R),ce.lightsStateVersion=Je,ce.needsLights&&(je.ambientLightColor.value=he.state.ambient,je.lightProbe.value=he.state.probe,je.sunLights.value=he.state.sun,je.sunLightShadows.value=he.state.sunShadow,je.directionalLights.value=he.state.directional,je.directionalLightShadows.value=he.state.directionalShadow,je.spotLights.value=he.state.spot,je.spotLightShadows.value=he.state.spotShadow,je.rectAreaLights.value=he.state.rectArea,je.ltc_1.value=he.state.rectAreaLTC1,je.ltc_2.value=he.state.rectAreaLTC2,je.pointLights.value=he.state.point,je.pointLightShadows.value=he.state.pointShadow,je.hemisphereLights.value=he.state.hemi,je.sunShadowMatrix.value=he.state.sunShadowMatrix,je.sunShadowCascade.value=he.state.sunShadowCascade,je.directionalShadowMatrix.value=he.state.directionalShadowMatrix,je.spotLightMatrix.value=he.state.spotLightMatrix,je.spotLightMap.value=he.state.spotLightMap,je.pointShadowMatrix.value=he.state.pointShadowMatrix),ce.numLightProbeGrids=mt(M.state.lightProbeGridArray),ce.currentProgram=bt,ce.uniformsList=null,bt}function Xn(R,K,de,ce,he){let Be=Xe.get(R),Je=Be.currentProgram.id+","+ce+","+he,ze=Be.programVariants.get(Je);return ze===void 0?(ze=Zt(R,K,de),Be.programVariants.set(Je,ze)):(Be.currentProgram=ze,Be.uniformsList=null,Be.outputColorSpace=ce,Be.toneMapping=he),ze}function Bn(R){if(R.uniformsList===null){let K=R.currentProgram.getUniforms();R.uniformsList=da.seqWithValue(K.seq,R.uniforms)}return R.uniformsList}function wr(R,K){let de=Xe.get(R);de.outputColorSpace=K.outputColorSpace,de.batching=K.batching,de.batchingColor=K.batchingColor,de.instancing=K.instancing,de.instancingColor=K.instancingColor,de.instancingMorph=K.instancingMorph,de.skinning=K.skinning,de.morphTargets=K.morphTargets,de.morphNormals=K.morphNormals,de.morphColors=K.morphColors,de.morphTargetsCount=K.morphTargetsCount,de.numClippingPlanes=K.numClippingPlanes,de.numIntersection=K.numClipIntersection,de.vertexAlphas=K.vertexAlphas,de.vertexTangents=K.vertexTangents,de.toneMapping=K.toneMapping}function Xs(R,K,de,ce,he){K.isScene!==!0&&(K=oe),Le.resetTextureUnits();let Be=K.fog,Je=ce.isMeshStandardMaterial||ce.isMeshLambertMaterial||ce.isMeshPhongMaterial?K.environment:null,ze=re===null?P.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:yt.workingColorSpace,He=ce.isMeshStandardMaterial||ce.isMeshLambertMaterial&&!ce.envMap||ce.isMeshPhongMaterial&&!ce.envMap,Ze=C.get(ce.envMap||Je,He),it=ce.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,bt=!!de.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),je=!!de.morphAttributes.position,wt=!!de.morphAttributes.normal,Tt=!!de.morphAttributes.color,Ct=Zi;ce.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Ct=P.toneMapping);let _t=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,$t=_t!==void 0?_t.length:0,Ye=Xe.get(ce),Rn=M.state.lights;if(se===!0&&(ve===!0||R!==X)){let Yt=R===X&&ce.id===Y;ye.setState(ce,R,Yt)}let It=!1,Oi=!1;ce.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==Rn.state.version||he.isBatchedMesh&&Ye.batching===!1||!he.isBatchedMesh&&Ye.batching===!0||he.isBatchedMesh&&Ye.batchingColor===!0&&he._colorsTexture===null||he.isBatchedMesh&&Ye.batchingColor===!1&&he._colorsTexture!==null||he.isInstancedMesh&&Ye.instancing===!1||!he.isInstancedMesh&&Ye.instancing===!0||he.isSkinnedMesh&&Ye.skinning===!1||!he.isSkinnedMesh&&Ye.skinning===!0||he.isInstancedMesh&&Ye.instancingColor===!0&&he.instanceColor===null||he.isInstancedMesh&&Ye.instancingColor===!1&&he.instanceColor!==null||he.isInstancedMesh&&Ye.instancingMorph===!0&&he.morphTexture===null||he.isInstancedMesh&&Ye.instancingMorph===!1&&he.morphTexture!==null||Ye.envMap!==Ze||ce.fog===!0&&Ye.fog!==Be||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==ye.numPlanes||Ye.numIntersection!==ye.numIntersection)||Ye.vertexAlphas!==it||Ye.vertexTangents!==bt||Ye.morphTargets!==je||Ye.morphNormals!==wt||Ye.morphColors!==Tt||Ye.morphTargetsCount!==$t||Ye.numLightProbeGrids!==mt(M.state.lightProbeGridArray)?It=!0:(Ye.outputColorSpace!==ze||Ye.toneMapping!==Ct)&&(Oi=!0):(It=!0,Ye.__version=ce.version);let xn=Ye.currentProgram;(It===!0||Oi===!0)&&(xn=Oi===!0?Xn(ce,K,he,ze,Ct):Zt(ce,K,he),F&&ce.isNodeMaterial&&F.onUpdateProgram(ce,xn,Ye));let qs=!1,ri=!1,Bi=!1,Rt=xn.getUniforms(),hn=Ye.uniforms;if(Re.useProgram(xn.program)&&(qs=!0,ri=!0,Bi=!0),ce.id!==Y&&(Y=ce.id,ri=!0),qs||X!==R){Re.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Rt.setValue(U,"projectionMatrix",R.projectionMatrix),Rt.setValue(U,"viewMatrix",R.matrixWorldInverse);let un=Rt.map.cameraPosition;un!==void 0&&un.setValue(U,q.setFromMatrixPosition(R.matrixWorld)),nt.logarithmicDepthBuffer&&Rt.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&Rt.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),X!==R&&(X=R,ri=!0,Bi=!0)}if(Ye.needsLights&&(Rn.state.sunShadowMap.length>0&&Rt.setValue(U,"sunShadowMap",Rn.state.sunShadowMap,Le),Rn.state.directionalShadowMap.length>0&&Rt.setValue(U,"directionalShadowMap",Rn.state.directionalShadowMap,Le),Rn.state.spotShadowMap.length>0&&Rt.setValue(U,"spotShadowMap",Rn.state.spotShadowMap,Le),Rn.state.pointShadowMap.length>0&&Rt.setValue(U,"pointShadowMap",Rn.state.pointShadowMap,Le)),he.isSkinnedMesh){Rt.setOptional(U,he,"bindMatrix"),Rt.setOptional(U,he,"bindMatrixInverse");let Yt=he.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Rt.setValue(U,"boneTexture",Yt.boneTexture,Le))}he.isBatchedMesh&&(Rt.setOptional(U,he,"batchingTexture"),Rt.setValue(U,"batchingTexture",he._matricesTexture,Le),Rt.setOptional(U,he,"batchingIdTexture"),Rt.setValue(U,"batchingIdTexture",he._indirectTexture,Le),Rt.setOptional(U,he,"batchingColorTexture"),he._colorsTexture!==null&&Rt.setValue(U,"batchingColorTexture",he._colorsTexture,Le));let An=de.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&xe.update(he,de,xn),(ri||Ye.receiveShadow!==he.receiveShadow)&&(Ye.receiveShadow=he.receiveShadow,Rt.setValue(U,"receiveShadow",he.receiveShadow)),(ce.isMeshStandardMaterial||ce.isMeshLambertMaterial||ce.isMeshPhongMaterial)&&ce.envMap===null&&K.environment!==null&&(hn.envMapIntensity.value=K.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=Mv()),ri){if(Rt.setValue(U,"toneMappingExposure",P.toneMappingExposure),Ye.needsLights&&As(hn,Bi),Be&&ce.fog===!0&&Te.refreshFogUniforms(hn,Be),Te.refreshMaterialUniforms(hn,ce,O,k,M.state.transmissionRenderTarget[R.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let Yt=S,un=0;for(let bi of M.state.lightProbeGridArray)bi.texture!==null&&(Yt.textures[un]=bi.texture,Yt.min[un]=bi.boundingBox.min,Yt.max[un]=bi.boundingBox.max,Yt.resolution[un]=bi.resolution,un++);for(let bi in Yt)Yt[bi].length=un;hn.probesSH.value=Yt.textures,hn.probesMin.value=Yt.min,hn.probesMax.value=Yt.max,hn.probesResolution.value=Yt.resolution}da.upload(U,Bn(Ye),hn,Le)}if(ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(da.upload(U,Bn(Ye),hn,Le),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&Rt.setValue(U,"center",he.center),Rt.setValue(U,"modelViewMatrix",he.modelViewMatrix),Rt.setValue(U,"normalMatrix",he.normalMatrix),Rt.setValue(U,"modelMatrix",he.matrixWorld),ce.uniformsGroups!==void 0){let Yt=ce.uniformsGroups;for(let un=0,bi=Yt.length;un<bi;un++){let tl=Yt[un];ke.update(tl,xn),ke.bind(tl,xn)}}return xn}function As(R,K){R.ambientLightColor.needsUpdate=K,R.lightProbe.needsUpdate=K,R.sunLights.needsUpdate=K,R.sunLightShadows.needsUpdate=K,R.directionalLights.needsUpdate=K,R.directionalLightShadows.needsUpdate=K,R.pointLights.needsUpdate=K,R.pointLightShadows.needsUpdate=K,R.spotLights.needsUpdate=K,R.spotLightShadows.needsUpdate=K,R.rectAreaLights.needsUpdate=K,R.hemisphereLights.needsUpdate=K}function ts(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(R,K,de){let ce=Xe.get(R);ce.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ce.__autoAllocateDepthBuffer===!1&&(ce.__useRenderToTexture=!1),Xe.get(R.texture).__webglTexture=K,Xe.get(R.depthTexture).__webglTexture=ce.__autoAllocateDepthBuffer?void 0:de,ce.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,K){let de=Xe.get(R);de.__webglFramebuffer=K,de.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(R,K=0,de=0){re=R,H=K,z=de;let ce=null,he=!1,Be=!1;if(R){let ze=Xe.get(R);if(ze.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(U.FRAMEBUFFER,ze.__webglFramebuffer),te.copy(R.viewport),fe.copy(R.scissor),be=R.scissorTest,Re.viewport(te),Re.scissor(fe),Re.setScissorTest(be),Y=-1;return}else if(ze.__webglFramebuffer===void 0)Le.setupRenderTarget(R);else if(ze.__hasExternalTextures)Le.rebindTextures(R,Xe.get(R.texture).__webglTexture,Xe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let it=R.depthTexture;if(ze.__boundDepthTexture!==it){if(it!==null&&Xe.has(it)&&(R.width!==it.image.width||R.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(R)}}let He=R.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Be=!0);let Ze=Xe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ze[K])?ce=Ze[K][de]:ce=Ze[K],he=!0):R.samples>0&&Le.useMultisampledRTT(R)===!1?ce=Xe.get(R).__webglMultisampledFramebuffer:Array.isArray(Ze)?ce=Ze[de]:ce=Ze,te.copy(R.viewport),fe.copy(R.scissor),be=R.scissorTest}else te.copy(ee).multiplyScalar(O).floor(),fe.copy(J).multiplyScalar(O).floor(),be=Me;if(de!==0&&(ce=B),Re.bindFramebuffer(U.FRAMEBUFFER,ce)&&Re.drawBuffers(R,ce),Re.viewport(te),Re.scissor(fe),Re.setScissorTest(be),he){let ze=Xe.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+K,ze.__webglTexture,de)}else if(Be){let ze=K;for(let He=0;He<R.textures.length;He++){let Ze=Xe.get(R.textures[He]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+He,Ze.__webglTexture,de,ze)}}else if(R!==null&&de!==0){let ze=Xe.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ze.__webglTexture,de)}Y=-1};function Ca(R){let K=Xe.get(R);return(K.__readFormat!==R.format||K.__readType!==R.type)&&(K.__readFormat=R.format,K.__readType=R.type,K.__formatReadable=nt.textureFormatReadable(R.format),K.__typeReadable=nt.textureTypeReadable(R.type)),K}this.readRenderTargetPixels=function(R,K,de,ce,he,Be,Je,ze=0){if(!(R&&R.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=Xe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Je!==void 0&&(He=He[Je],Array.isArray(He)&&(He=He[0])),He){Re.bindFramebuffer(U.FRAMEBUFFER,He);try{let Ze=R.textures[ze],it=Ze.format,bt=Ze.type;R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ze);let je=Ca(Ze);if(je.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=R.width-ce&&de>=0&&de<=R.height-he&&U.readPixels(K,de,ce,he,Pe.convert(it),Pe.convert(bt),Be)}finally{let Ze=re!==null?Xe.get(re).__webglFramebuffer:null;Re.bindFramebuffer(U.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(R,K,de,ce,he,Be,Je,ze=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=Xe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Je!==void 0&&(He=He[Je],Array.isArray(He)&&(He=He[0])),He)if(K>=0&&K<=R.width-ce&&de>=0&&de<=R.height-he){Re.bindFramebuffer(U.FRAMEBUFFER,He);let Ze=R.textures[ze],it=Ze.format,bt=Ze.type;R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ze);let je=Ca(Ze);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,wt),U.bufferData(U.PIXEL_PACK_BUFFER,Be.byteLength,U.STREAM_READ),U.readPixels(K,de,ce,he,Pe.convert(it),Pe.convert(bt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Tt=re!==null?Xe.get(re).__webglFramebuffer:null;Re.bindFramebuffer(U.FRAMEBUFFER,Tt);let Ct=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await vp(U,Ct,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,wt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Be),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(wt),U.deleteSync(Ct),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,K=null,de=0){let ce=Math.pow(2,-de),he=Math.floor(R.image.width*ce),Be=Math.floor(R.image.height*ce),Je=K!==null?K.x:0,ze=K!==null?K.y:0;Le.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,de,0,0,Je,ze,he,Be),Re.unbindTexture()},this.copyTextureToTexture=function(R,K,de=null,ce=null,he=0,Be=0){let Je,ze,He,Ze,it,bt,je,wt,Tt,Ct=R.isCompressedTexture?R.mipmaps[Be]:R.image;if(de!==null)Je=de.max.x-de.min.x,ze=de.max.y-de.min.y,He=de.isBox3?de.max.z-de.min.z:1,Ze=de.min.x,it=de.min.y,bt=de.isBox3?de.min.z:0;else{let Rt=Math.pow(2,-he);Je=Math.floor(Ct.width*Rt),ze=Math.floor(Ct.height*Rt),R.isDataArrayTexture?He=Ct.depth:R.isData3DTexture?He=Math.floor(Ct.depth*Rt):He=1,Ze=0,it=0,bt=0}ce!==null?(je=ce.x,wt=ce.y,Tt=ce.z):(je=0,wt=0,Tt=0);let _t=Pe.convert(K.format),$t=Pe.convert(K.type),Ye;K.isData3DTexture?(Le.setTexture3D(K,0),Ye=U.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Le.setTexture2DArray(K,0),Ye=U.TEXTURE_2D_ARRAY):(Le.setTexture2D(K,0),Ye=U.TEXTURE_2D),Re.activeTexture(U.TEXTURE0),Re.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,K.flipY),Re.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),Re.pixelStorei(U.UNPACK_ALIGNMENT,K.unpackAlignment);let Rn=Re.getParameter(U.UNPACK_ROW_LENGTH),It=Re.getParameter(U.UNPACK_IMAGE_HEIGHT),Oi=Re.getParameter(U.UNPACK_SKIP_PIXELS),xn=Re.getParameter(U.UNPACK_SKIP_ROWS),qs=Re.getParameter(U.UNPACK_SKIP_IMAGES);Re.pixelStorei(U.UNPACK_ROW_LENGTH,Ct.width),Re.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ct.height),Re.pixelStorei(U.UNPACK_SKIP_PIXELS,Ze),Re.pixelStorei(U.UNPACK_SKIP_ROWS,it),Re.pixelStorei(U.UNPACK_SKIP_IMAGES,bt);let ri=R.isDataArrayTexture||R.isData3DTexture,Bi=K.isDataArrayTexture||K.isData3DTexture;if(R.isDepthTexture){let Rt=Xe.get(R),hn=Xe.get(K),An=Xe.get(Rt.__renderTarget),Yt=Xe.get(hn.__renderTarget);Re.bindFramebuffer(U.READ_FRAMEBUFFER,An.__webglFramebuffer),Re.bindFramebuffer(U.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let un=0;un<He;un++)ri&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xe.get(R).__webglTexture,he,bt+un),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Xe.get(K).__webglTexture,Be,Tt+un)),U.blitFramebuffer(Ze,it,Ze+Je,it+ze,je,wt,je+Je,wt+ze,U.DEPTH_BUFFER_BIT,U.NEAREST);Re.bindFramebuffer(U.READ_FRAMEBUFFER,null),Re.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(he!==0||R.isRenderTargetTexture||Xe.has(R)){let Rt=Xe.get(R),hn=Xe.get(K);Re.bindFramebuffer(U.READ_FRAMEBUFFER,I),Re.bindFramebuffer(U.DRAW_FRAMEBUFFER,N);for(let An=0;An<He;An++)ri?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Rt.__webglTexture,he,bt+An):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Rt.__webglTexture,he),Bi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,hn.__webglTexture,Be,Tt+An):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,hn.__webglTexture,Be),he!==0?U.blitFramebuffer(Ze,it,Ze+Je,it+ze,je,wt,je+Je,wt+ze,U.COLOR_BUFFER_BIT,U.NEAREST):Bi?U.copyTexSubImage3D(Ye,Be,je,wt,Tt+An,Ze,it,Je,ze):U.copyTexSubImage2D(Ye,Be,je,wt,Ze,it,Je,ze);Re.bindFramebuffer(U.READ_FRAMEBUFFER,null),Re.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Bi?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(Ye,Be,je,wt,Tt,Je,ze,He,_t,$t,Ct.data):K.isCompressedArrayTexture?U.compressedTexSubImage3D(Ye,Be,je,wt,Tt,Je,ze,He,_t,Ct.data):U.texSubImage3D(Ye,Be,je,wt,Tt,Je,ze,He,_t,$t,Ct):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Be,je,wt,Je,ze,_t,$t,Ct.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Be,je,wt,Ct.width,Ct.height,_t,Ct.data):U.texSubImage2D(U.TEXTURE_2D,Be,je,wt,Je,ze,_t,$t,Ct);Re.pixelStorei(U.UNPACK_ROW_LENGTH,Rn),Re.pixelStorei(U.UNPACK_IMAGE_HEIGHT,It),Re.pixelStorei(U.UNPACK_SKIP_PIXELS,Oi),Re.pixelStorei(U.UNPACK_SKIP_ROWS,xn),Re.pixelStorei(U.UNPACK_SKIP_IMAGES,qs),Be===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&U.generateMipmap(Ye),Re.unbindTexture()},this.initRenderTarget=function(R){Xe.get(R).__webglFramebuffer===void 0&&Le.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Le.setTextureCube(R,0):R.isData3DTexture?Le.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Le.setTexture2DArray(R,0):Le.setTexture2D(R,0),Re.unbindTexture()},this.resetState=function(){H=0,z=0,re=null,Re.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};function $i(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Gt;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,d=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=i[u].attributes.position.count}c.setIndex(d)}for(let h in r){let d=cm(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][u]);let p=cm(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}}return c}function cm(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Pt(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let d=c/t;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<t;p++){let _=h.getComponent(u,p);o.setComponent(u+d,p,_)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function $u(i,e){if(e===Eu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ua||e===Do){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ua)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function hm(i){let e=new Map,t=new Map,n=i.clone();return um(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function um(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)um(i.children[n],e.children[n],t)}var ah=class extends Yi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new af(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new pf(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new oh(t,Mt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new oh(t,Mt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new vf(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=ys.extractUrlBase(e);a=ys.resolveURL(l,this.path)}else a=ys.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new sa(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===gm){try{a[Mt.KHR_BINARY_GLTF]=new Mf(e)}catch(d){s&&s(d);return}r=JSON.parse(a[Mt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Rf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let d=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(d){case Mt.KHR_MATERIALS_UNLIT:a[d]=new sf;break;case Mt.KHR_DRACO_MESH_COMPRESSION:a[d]=new Sf(r,this.dracoLoader);break;case Mt.KHR_TEXTURE_TRANSFORM:a[d]=new bf;break;case Mt.KHR_MESH_QUANTIZATION:a[d]=new wf;break;default:u.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Sv(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function nn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},nf=class{constructor(e){this.parser=e,this.name=Mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new qe(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Gn);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new cr(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ci(h),l.distance=d;break;case"spot":l=new wo(h),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Qi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},sf=class{constructor(){this.name=Mt.KHR_MATERIALS_UNLIT}getMaterialType(){return Lt}extendParams(e,t,n){let s=[];e.color=new qe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Gn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,an))}return Promise.all(s)}},rf=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},af=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new De(r,r)}return Promise.all(s)}},of=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},lf=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},cf=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},hf=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SHEEN}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new qe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Gn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,an)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},uf=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},ff=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_VOLUME}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new qe().setRGB(r[0],r[1],r[2],Gn),Promise.all(s)}},df=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IOR}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},pf=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new qe().setRGB(r[0],r[1],r[2],Gn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,an)),Promise.all(s)}},mf=class{constructor(e){this.parser=e,this.name=Mt.EXT_MATERIALS_BUMP}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},gf=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return nn(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){let n=nn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},xf=class{constructor(e){this.parser=e,this.name=Mt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},_f=class{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},yf=class{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},oh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,d=s.byteStride,u=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,u,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(f),h,d,u,s.mode,s.filter),f})})}else return null}},vf=class{constructor(e){this.name=Mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==gi.TRIANGLES&&l.mode!==gi.TRIANGLE_STRIP&&l.mode!==gi.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),d=h.isGroup?h.children:[h],u=l[0].count,f=[];for(let p of d){let _=new lt,m=new V,x=new Kt,v=new V(1,1,1),b=new vn(p.geometry,p.material,u);for(let E=0;E<u;E++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,E),c.ROTATION&&x.fromBufferAttribute(c.ROTATION,E),c.SCALE&&v.fromBufferAttribute(c.SCALE,E),b.setMatrixAt(E,_.compose(m,x,v));let S=null;for(let E in c)if(E==="_COLOR_0"){let M=c[E];b.instanceColor=new us(M.array,M.itemSize,M.normalized)}else if(E!=="TRANSLATION"&&E!=="ROTATION"&&E!=="SCALE"){if(S===null){let y=b.geometry;S=new Gt,S.name=y.name;for(let g in y.attributes)S.setAttribute(g,y.attributes[g]);for(let g in y.morphAttributes)S.morphAttributes[g]=y.morphAttributes[g];y.index!==null&&S.setIndex(y.index),S.morphTargetsRelative=y.morphTargetsRelative;for(let g of y.groups)S.addGroup(g.start,g.count,g.materialIndex);y.boundingBox!==null&&(S.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(S.boundingSphere=y.boundingSphere.clone()),S.drawRange.start=y.drawRange.start,S.drawRange.count=y.drawRange.count,S.userData=Object.assign({},y.userData),b.geometry=S}let M=c[E];S.setAttribute(E,new us(M.array,M.itemSize,M.normalized))}gt.prototype.copy.call(b,p),this.parser.assignFinalMaterial(b),f.push(b)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},gm="glTF",ko=12,fm={JSON:1313821514,BIN:5130562},Mf=class{constructor(e){this.name=Mt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ko),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==gm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ko,r=new DataView(e,ko),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===fm.JSON){let l=new Uint8Array(e,ko+a,o);this.content=n.decode(l)}else if(c===fm.BIN){let l=ko+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Sf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let d=Af[h]||h.toLowerCase();o[d]=a[h]}for(let h in e.attributes){let d=Af[h]||h.toLowerCase();if(a[h]!==void 0){let u=n.accessors[e.attributes[h]],f=ga[u.componentType];l[d]=f.name,c[d]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,u){s.decodeDracoFile(h,function(f){for(let p in f.attributes){let _=f.attributes[p],m=c[p];m!==void 0&&(_.normalized=m)}d(f)},o,l,Gn,u)})})}},bf=class{constructor(){this.name=Mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},wf=class{constructor(){this.name=Mt.KHR_MESH_QUANTIZATION}},lh=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,d=(n-t)/h,u=d*d,f=u*d,p=e*l,_=p-l,m=-2*f+3*u,x=f-u,v=1-m,b=x-u+d;for(let S=0;S!==o;S++){let E=a[_+S+o],M=a[_+S+c]*h,y=a[p+S+o],g=a[p+S]*h;r[S]=v*E+b*M+m*y+x*g}return r}},bv=new Kt,Tf=class extends lh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return bv.fromArray(r).normalize().toArray(r),r}},gi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ga={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},dm={9728:on,9729:en,9984:gc,9985:ca,9986:pr,9987:di},pm={33071:li,33648:qr,10497:hi},Qu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Af={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ks={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},wv={CUBICSPLINE:void 0,LINEAR:er,STEP:Qs},ef={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Tv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ft({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ki})),i.DefaultMaterial}function xr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Qi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Av(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let d=e[l];if(n){let u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(u)}if(s){let u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(u)}if(r){let u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],d=l[1],u=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function Ev(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Rv(i){let e,t=i.extensions&&i.extensions[Mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+tf(t.attributes):e=i.indices+":"+tf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+tf(i.targets[n]);return e}function tf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Ef(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Cv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Iv=new lt,Rf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Sv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Mo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new To(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new sa(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return xr(r,o,s),Qi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Mt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(ys.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Qu[s.type],o=ga[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Pt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Qu[s.type],l=ga[s.componentType],h=l.BYTES_PER_ELEMENT,d=h*c,u=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,_,m;if(f&&f!==d){let x=Math.floor(u/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+x+":"+s.count,b=t.cache.get(v);b||(_=new l(o,x*f,s.count*f/h),b=new ir(_,f/h),t.cache.add(v,b)),m=new Ns(b,c,u%f/h,p)}else o===null?_=new l(s.count*c):_=new l(o,u,s.count*c),m=new Pt(_,c,p);if(s.sparse!==void 0){let x=Qu.SCALAR,v=ga[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,S=s.sparse.values.byteOffset||0,E=new v(a[1],b,s.sparse.count*x),M=new l(a[2],S,s.sparse.count*c);o!==null&&(m=new Pt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let y=0,g=E.length;y<g;y++){let T=E[y];if(m.setX(T,M[y*c]),c>=2&&m.setY(T,M[y*c+1]),c>=3&&m.setZ(T,M[y*c+2]),c>=4&&m.setW(T,M[y*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(r.samplers||{})[a.sampler]||{};return h.magFilter=dm[u.magFilter]||en,h.minFilter=dm[u.minFilter]||di,h.wrapS=pm[u.wrapS]||hi,h.wrapT=pm[u.wrapT]||hi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==on&&h.minFilter!==en,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(u){return new Promise(function(f,p){t.parse(u,f,p)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(u){return new Promise(function(f,p){let _=f;t.isImageBitmapLoader===!0&&(_=function(m){let x=new yn(m);x.needsUpdate=!0,f(x)}),t.load(ys.resolveURL(u,r.path),_,void 0,p)})})}let d=h.then(function(u){return l===!0&&o.revokeObjectURL(c),Qi(u,a),u.userData.mimeType=a.mimeType||Cv(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Mt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Mt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Mt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Hi,Dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new ea,Dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ft}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[Mt.KHR_MATERIALS_UNLIT]){let d=s[Mt.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(o,r,t))}else{let d=r.pbrMetallicRoughness||{};if(o.color=new qe(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let u=d.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],Gn),o.opacity=u[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",d.baseColorTexture,an)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Sn);let h=r.alphaMode||ef.OPAQUE;if(h===ef.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===ef.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Lt&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new De(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==Lt&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Lt){let d=r.emissiveFactor;o.emissive=new qe().setRGB(d[0],d[1],d[2],Gn)}return r.emissiveTexture!==void 0&&a!==Lt&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,an)),Promise.all(l).then(function(){let d=new a(o);return r.name&&(d.name=r.name),Qi(d,r),t.associations.set(d,{materials:e}),r.extensions&&xr(s,d,r),d})}createUniqueName(e){let t=Vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return mm(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=Rv(l),d=s[h];if(d)a.push(d.promise);else{let u;l.extensions&&l.extensions[Mt.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=mm(new Gt,l,t),l.mode===gi.TRIANGLE_STRIP?u=u.then(f=>$u(f,Do)):l.mode===gi.TRIANGLE_FAN&&(u=u.then(f=>$u(f,ua))),s[h]={primitive:l,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?Tv(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let f=0,p=h.length;f<p;f++){let _=h[f],m=a[f],x,v=l[f];if(m.mode===gi.TRIANGLES||m.mode===gi.TRIANGLE_STRIP||m.mode===gi.TRIANGLE_FAN||m.mode===void 0){let b=r.isSkinnedMesh===!0,S=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");b&&S===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=b&&S?new eo(_,v):new ft(_,v),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(m.mode===gi.LINES)x=new no(_,v);else if(m.mode===gi.LINE_STRIP)x=new sr(_,v);else if(m.mode===gi.LINE_LOOP)x=new io(_,v);else if(m.mode===gi.POINTS)x=new fs(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(x.geometry.morphAttributes).length>0&&Ev(x,r),x.name=t.createUniqueName(r.name||"mesh_"+e),Qi(x,r),m.extensions&&xr(s,x,m),t.assignFinalMaterial(x),d.push(x)}for(let f=0,p=d.length;f<p;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&xr(s,d[0],r),d[0];let u=new Bt;r.extensions&&xr(s,u,r),t.associations.set(u,{meshes:e});for(let f=0,p=d.length;f<p;f++)u.add(d[f]);return u})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new _n(fa.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new lr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Qi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let d=a[l];if(d){o.push(d);let u=new lt;r!==null&&u.fromArray(r.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new to(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let d=0,u=s.channels.length;d<u;d++){let f=s.channels[d],p=s.samplers[f.sampler],_=f.target,m=_.node,x=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",x)),c.push(this.getDependency("accessor",v)),l.push(p),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(d){let u=d[0],f=d[1],p=d[2],_=d[3],m=d[4],x=[];for(let b=0,S=u.length;b<S;b++){let E=u[b],M=f[b],y=p[b],g=_[b],T=m[b];if(E===void 0)continue;E.updateMatrix&&E.updateMatrix();let P=n._createAnimationTracks(E,M,y,g,T);if(P)for(let L=0;L<P.length;L++)x.push(P[L])}let v=new vo(r,void 0,x);return Qi(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],d=l[1],u=l[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,Iv)});for(let f=0,p=d.length;f<p;f++)h.add(d[f]);if(h.userData.pivot!==void 0&&d.length>0){let f=h.userData.pivot,p=d[0];h.pivot=new V().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Qr:l.length>1?h=new Bt:l.length===1?h=l[0]:h=new gt,h!==l[0])for(let d=0,u=l.length;d<u;d++)h.add(l[d]);if(r.name&&(h.userData.name=r.name,h.name=a),Qi(h,r),r.extensions&&xr(n,h,r),r.matrix!==void 0){let d=new lt;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(h);s.associations.set(h,{...d})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Bt;n.name&&(r.name=s.createUniqueName(n.name)),Qi(r,n),n.extensions&&xr(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,d=c.length;h<d;h++){let u=c[h];u.parent!==null?r.add(hm(u)):r.add(u)}let l=h=>{let d=new Map;for(let[u,f]of s.associations)(u instanceof Dn||u instanceof yn)&&d.set(u,f);return h.traverse(u=>{let f=s.associations.get(u);f!=null&&d.set(u,f)}),d};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}ks[r.path]===ks.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(ks[r.path]){case ks.weights:h=gs;break;case ks.rotation:h=xs;break;case ks.translation:case ks.scale:h=Os;break;default:n.itemSize===1?h=gs:h=Os;break}let d=s.interpolation!==void 0?wv[s.interpolation]:er,u=this._getArrayFromAccessor(n);for(let f=0,p=c.length;f<p;f++){let _=new h(c[f]+"."+ks[r.path],t.array,u,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ef(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof xs?Tf:lh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Pv(i,e,t){let n=e.attributes,s=new Qn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new V(c[0],c[1],c[2]),new V(l[0],l[1],l[2])),o.normalized){let h=Ef(ga[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new V,c=new V;for(let l=0,h=r.length;l<h;l++){let d=r[l];if(d.POSITION!==void 0){let u=t.json.accessors[d.POSITION],f=u.min,p=u.max;if(f!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),u.normalized){let _=Ef(ga[u.componentType]);c.multiplyScalar(_)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new qn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function mm(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Af[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return yt.workingColorSpace!==Gn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${yt.workingColorSpace}" not supported.`),Qi(i,e),Pv(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Av(i,e.targets,t):i})}var ch=class extends nr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Ut;e.deleteAttribute("uv");let t=new Ft({side:Mn}),n=new Ft,s=new Ci(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ft(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new vn(e,n,6),o=new gt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new ft(e,xa(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new ft(e,xa(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new ft(e,xa(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new ft(e,xa(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new ft(e,xa(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new ft(e,xa(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function xa(i){return new _o({color:0,emissive:16777215,emissiveIntensity:i})}var xm=[[[0,"jjjjj"],[3.8,"jjjj"]],[[0,"jwjwbj"],[4.7,"jbjwjw"]],[[0,"bjjwjjbj"],[3.9,"jjwbbjwj"]]],Lv=["","\uC120\uBC1C\uB300 \uB3CC\uD30C","\uC8FC\uC870\uB85C \uACFC\uC5F4","\uCD5C\uD6C4 \uBC29\uC5B4\uC120"],_a=(i,e,t)=>Math.min(t,Math.max(e,i)),bs=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),Go=i=>i.y+(i.kind==="buster"?2.7:i.kind==="wasp"?1.4:2);function Cf(i,e){i.wave=e,i.waveTime=0,i.phase="pack",i.spawn=0,i.rest=0,i.title=Lv[e],i.titleTime=2.2,i.waveTotal=i.remaining=xm[e-1].reduce((t,n)=>t+n[1].length,0),i.heatWarning=i.fire=0,i.heated=!1,_m(i)}function _m(i){let{p:e}=i,t=xm[i.wave-1];for(;i.spawn<t.length&&t[i.spawn][0]<=i.waveTime;){let n=t[i.spawn++][1],s=n.length,r=e.z>5?-1:1,a=e.z+r*49;for(let o=0;o<s;o++){let c=n[o],l=++i.serial,h=(o-(s-1)/2)*(s>=8?7.9:9),d=_a(h+(i.spawn===2?-4:2)+e.x*.15,-32,32),u=_a(a+r*(o%3*4+Math.abs(h)*.22-5),-43,56),f=c==="j"?"jackal":c==="b"?"buster":"wasp",p=c==="j"?60:c==="b"?90:49,_=i.wave===1&&i.spawn===1?0:12+l%5*1.2;i.mobs.push({x:d,y:(c==="w"?14:0)+_,entry:_,z:u,id:l,yaw:Math.atan2(e.x-d,e.z-u),age:0,kind:f,hp:p,maxHp:p,hit:0,wind:0,speed:0,cool:1.12+l%4*.28,rx:0,rz:0})}}}function ya(i){if(i.phase==="boss"){i.target=i.b,i.aimY=7.17+i.b.y-.82*i.b.wind-1.04*i.b.stun,i.locks=i.b.hp>0&&i.b.phase!=="entry"?1:0;return}if(i.phase==="salvage"){i.target=i.beacon,i.aimY=3,i.locks=0;return}let e=1/0,t=null,n=i.p;i.locks=0;for(let s of i.mobs){if(s.hp<=0)continue;let r=bs(n,s);r<91&&(i.locks=Math.min(10,i.locks+1));let a=Math.atan2(s.x-n.x,s.z-n.z),o=r+5*(1-Math.cos(a-n.yaw))+(s.kind==="wasp"&&n.y<7?11:0)-(i.target===s?8:0)-s.wind*4;o<e&&(e=o,t=s)}i.target=t||{x:n.x+Math.sin(n.yaw)*33,y:0,z:n.z+Math.cos(n.yaw)*33},i.aimY=t?Go(t):4}function _r(i,e,t,n=!1){if(e.hp<=0||i.lost)return;e.hp=Math.max(0,e.hp-t),e.hit=.15;let{x:s,z:r}=e,a=Go(e),o=e.kind==="buster";if(e.hp>0){i.events.push({kind:"wound",x:s,y:a,z:r});return}if(i.remaining--,i.stats.kills++,i.events.push({kind:o?"rupture":"scrap",x:s,y:a,z:r,power:o?1.1:.54}),!!o){n&&Math.hypot(bs(e,i.p),i.p.y)<8.3&&hh(i,92);for(let c of i.mobs)c.hp>0&&Math.hypot(bs(e,c),Go(c)-a)<11&&_r(i,c,72)}}function hh(i,e){let t=i.p;t.grace>0||i.lost||i.win||(t.hp=Math.max(0,t.hp-e),t.grace=.34,t.hit=.21,i.shake=Math.max(i.shake,.36),i.events.push({kind:"hurt",power:.53}),t.hp||(i.lost=!0))}function ym(i,e){let{p:t}=i;i.waveTime+=e,_m(i),i.wave>1&&!i.heated&&i.waveTime>=2.2&&(i.heated=!0,i.heatWarning=3.6,i.events.push({kind:"warn",power:.72})),i.fire=Math.max(0,i.fire-e),i.heatWarning>0&&(i.heatWarning=Math.max(0,i.heatWarning-e),i.heatWarning||(i.fire=.82,i.events.push({kind:"flare"}),i.shake=.36,t.y<8?(t.grace=0,hh(i,140),i.banner="\uC5F4\uD48D \uD53C\uACA9  \u2212140"):(i.stats.evades++,i.banner="\uC5F4\uD48D \uD68C\uD53C",t.energy=Math.min(1,t.energy+.22),i.events.push({kind:"evade"})),i.labelAge=1.3));for(let n of i.mobs){if(n.hp<=0||i.lost)continue;let s=n.kind==="buster",r=n.kind==="wasp",a=bs(t,n);n.age+=e,n.hit=Math.max(0,n.hit-e),n.cool=Math.max(0,n.cool-e),n.wind||(n.yaw=Math.atan2(t.x-n.x,t.z-n.z));let o=Math.sin(n.yaw),c=Math.cos(n.yaw),l=n.id%2?1:-1,h=r?11:s?8:10+n.id%4,d=r?_a((a-25)*1.3,-6,h):_a((a-5.5)*2.7,0,h),u=r?l*5*Math.sin(n.age*.83+n.id):l*(a>17?2.5:.72),f=Math.max(0,n.entry-29*n.age*n.age);if(!r&&n.y>0&&!f&&i.events.push({kind:"touchdown",x:n.x,z:n.z}),n.y=f+(r?13+Math.sin(n.age*1.4+n.id)*1.9+n.id%3*1.5:0),!n.wind&&!n.cool&&a<(r?53:s?7.4:9.2)&&(r||t.y<5.2)&&(n.wind=.001,n.rx=t.x,n.rz=t.z,n.ry=t.y+6),n.wind&&(n.wind=Math.min(1,n.wind+e/(r?1.04:s?1.18:.54)),d=!s&&!r&&n.wind>.68?14:0,u=0,r&&n.wind<.67&&(n.rx=t.x,n.rz=t.z,n.ry=t.y+6),n.wind>=1)){if(r)i.events.push({kind:"sting",x:n.x,y:Go(n),z:n.z,tx:n.rx,ty:n.ry,tz:n.rz,power:.5}),Math.hypot(n.rx-t.x,n.rz-t.z,n.ry-t.y-6)<4.2&&hh(i,31);else if(s){_r(i,n,999,!0);continue}else a<8.2&&t.y<4.3&&t.dash<=.04&&Math.cos(Math.atan2(t.x-n.x,t.z-n.z)-n.yaw)>.38&&hh(i,42);n.cool=r?2.82:1.4+n.id%4*.17,n.wind=0}let p=o*d+c*u,_=c*d-o*u;for(let m of i.mobs){if(m===n||m.hp<=0||Math.abs(m.y-n.y)>6)continue;let x=bs(m,n);if(x>0&&x<5.4){let v=(5.4-x)*3.3/x;p+=(n.x-m.x)*v,_+=(n.z-m.z)*v}}a<5.25&&Math.abs(n.y-t.y)<9&&(p-=o*(5.25-a)*10,_-=c*(5.25-a)*10),n.speed=Math.hypot(p,_),n.x=_a(n.x+p*e,-36,36),n.z=_a(n.z+_*e,-47,60)}}function vm(i,e,t,n){let{p:s}=i;if(i.missileCd=Math.max(0,i.missileCd-t),e.missile&&i.missileCd<=0&&i.locks&&!i.lost){let r=i.phase==="boss"?[i.b]:i.mobs.filter(a=>a.hp>0&&bs(s,a)<91).sort((a,o)=>bs(s,a)-bs(s,o)).slice(0,10);r.length&&(i.missileCd=10,i.stats.missiles+=r.length,i.events.push({kind:"salvo"}),r.forEach((a,o)=>{let c=o%2?1:-1,l=s.x+c*3.4*Math.cos(s.yaw),h=s.y+10,d=s.z-c*3.4*Math.sin(s.yaw);i.rockets.push({x:l,y:h,z:d,ox:l,oy:h,oz:d,vx:0,vy:25,vz:0,t:0,target:a,side:c,arc:9+o*.83,duration:.58+bs(s,a)*.007+o*.022})}))}for(let r of i.rockets){let a=r.target;r.t+=t;let o=Math.min(1,r.t/r.duration),c=o*o*(2-o),l=4*o*(1-o),h=r.ox+(a.x-r.ox)*c+l*r.side*(r.arc-5),d=r.oy+((a===i.b?8+a.y:Go(a))-r.oy)*c+r.arc*l,u=r.oz+(a.z-r.oz)*c;r.vx=(h-r.x)/t,r.vy=(d-r.y)/t,r.vz=(u-r.z)/t,r.x=h,r.y=d,r.z=u,o===1&&(i.events.push({kind:"blast",x:h,y:d,z:u,power:.68}),a===i.b?n(85):_r(i,a,54))}i.rockets=i.rockets.filter(r=>r.t<r.duration)}var pn=1/60,va=2.65,Vo=1040,rt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),xi=(i,e,t)=>i+(e-i)*t,mn=i=>rt(i)**2*(3-2*rt(i));function rn(i,e,t,n){return xi(i,e,1-Math.exp(-t*n))}var Ni=(i,e)=>Math.atan2(Math.sin(e-i),Math.cos(e-i));var jt=(i,e)=>Math.hypot(e.x-i.x,e.z-i.z),Hn=(i,e)=>Math.atan2(e.x-i.x,e.z-i.z),uh=(i,e,t,n,s)=>{i.x+=(Math.sin(e)*t+Math.cos(e)*n)*s,i.z+=(Math.cos(e)*t-Math.sin(e)*n)*s},yr=(i,e,t)=>{i[e]=Math.max(0,i[e]-t)},fh=(i,e=34)=>{i.x=rt(i.x,-e,e),i.z=rt(i.z,-44,57)},dh=1,Mm=2;function Ma(i=0){let e=Fv(i);return Object.assign(e.p,{y:0,vy:0,land:0,lift:0,dive:!1,grace:0,apex:0,lockLift:!1}),Object.assign(e.b,{y:0}),Object.assign(e,{serial:0,mobs:[],rockets:[],missileCd:0,drop:null,retire:0}),Object.assign(e.stats,{kills:0,dives:0,peak:0,missiles:0,airTime:0}),Cf(e,1),ya(e),e}function Nv(i){let{p:e,b:t}=i;i.phase="boss",i.title="\uD30C\uC1C4\uC790 \uAC15\uD558",i.titleTime=2.2,t.x=-e.x*.54,t.z=e.z>5?-39:53,t.y=47,t.yaw=Hn(t,e),t.phase="entry",i.events.push({kind:"warn"}),i.missileCd=0,e.hp=Math.min(e.maxHp,e.hp+220)}function Dv(i){let{p:e,b:t}=i;t.phase="dead",i.phase="salvage",i.titleTime=1.58,i.title="\uD30C\uC1C4\uC790 \uACA9\uD30C",t.speed=t.charge=t.wind=0;let n=-1/0;for(let s=0;s<16;s++){let r=s*Math.PI/8,a={x:t.x+Math.sin(r)*17,y:0,z:t.z+Math.cos(r)*17};if(Math.abs(a.x)>31||a.z<-41||a.z>54)continue;let o=jt(e,a)-.36*Math.abs(a.x);o>n&&(n=o,i.beacon=a)}i.rockets.length=0,i.events.push({kind:"kill"}),i.shake=.99,i.freeze=8,i.slow=.26,ya(i)}function Sm(i){let{p:e,phase:t,b:n}=i,s=jt(e,i.target);if(i.t<0||i.win||i.lost)return{};if(t==="salvage")return{f:s>7?1:0,boost:s>29&&Math.abs(Ni(e.yaw,Hn(e,i.target)))<.24};if(t==="boss"){let l=Ov(i);return n.phase==="entry"?{}:(l.missile=i.missileCd===0,l.gun=l.gun||n.phase==="stall"||n.phase==="track",l)}let r=i.waveTime,a=i.heatWarning>0,o=i.wave===1&&r>1.85&&r<3.35||a&&i.heatWarning<1.7,c={f:i.locks&&s>12?1:0,gun:!0,lift:o,missile:i.locks>=2&&i.missileCd===0&&r>1.42};return i.wave===1&&(c.gun=r<.75||r>4.15,c.missile=!1),e.y>6&&!o&&!e.dive&&!i.heatWarning&&(c.blade=!0),!o&&!a&&e.y===0&&s<15&&i.target.kind!=="wasp"&&e.slash<0&&e.delay===0&&(c.blade=!0),s>35&&e.energy>.68&&r>6.5&&e.cd===0&&(c.boost=!0),c}function Uv(i,e,t){let{p:n}=i,s=80/i.mass,r=30+(80-i.mass)*.42,a=e.lift&&!n.lockLift&&n.energy>0&&n.hit<.23&&!n.dive;if(e.lift||(n.lockLift=!1),e.lift&&!n.y&&(n.lockLift||n.energy<=.21)&&(i.banner=n.lockLift?"\uC0C1\uC2B9\uC744 \uB5BC\uACE0 \uB2E4\uC2DC \uB204\uB974\uAE30":"\uCD94\uC9C4 \uC5D0\uB108\uC9C0 \uCDA9\uC804 \uC911",i.labelAge=.56),n.land=rn(n.land,0,6.6,t),!n.y&&a&&n.energy>.21&&(n.energy-=.11,n.vy=9,n.slash=-1,n.load=n.queue=0,n.apex=0,i.events.push({kind:"lift"}),i.shake=.25),!n.vy&&!n.y){n.lift=0;return}i.stats.airTime+=t;let o=n.y===0;n.queue>0&&n.y>=3&&!n.dive&&(n.dive=!0,n.dash=n.queue=n.jet=0,n.vy=Math.min(n.vy,-12),n.lockLift=!0,i.events.push({kind:"plunge",power:1.3})),n.queue=0;let c=a&&!n.dive;c?(n.energy=rt(n.energy-.224/s*t),n.energy||(n.lockLift=!0),n.vy=rn(n.vy,Math.min(27*s,(r-n.y)*3),6.2,t)):n.vy=Math.max(n.dive?-64:-38,n.vy-(n.dive?132:34)*t),n.lift=rn(n.lift,c?1:0,12,t),n.y=rt(n.y+n.vy*t,0,r),n.y>=r&&(n.vy=Math.min(0,n.vy)),n.apex=Math.max(n.apex,n.y),i.stats.peak=Math.max(i.stats.peak,n.y);let l=10+Math.min(n.apex,36)*.31;if(!n.dive){let d=jt(n,i.target),u=Hn(n,i.target),f=Math.min(d,i.locks?Math.min(18,n.y*.43+6):0);i.drop={x:rt(n.x+Math.sin(u)*f,-34,34),z:rt(n.z+Math.cos(u)*f,-44,57),r:l}}if(n.dive&&i.drop){let d=rt(t*55/Math.max(.01,jt(n,i.drop)));n.x=xi(n.x,i.drop.x,d),n.z=xi(n.z,i.drop.z,d),n.ux=n.uz=0}if(n.y>0||o)return;let h=rt(-n.vy/33,.48,2);if(n.land=1,n.lift=0,n.dive){i.stats.dives++;let d=Math.round((66+.056*n.vy**2)*(i.mass/80)*(i.mask&dh?1.18:1));i.slam={dmg:d,r:l},i.events.push({kind:"slam",power:h}),i.freeze=6,i.slow=.2,i.shake=1,n.delay=.33}else i.events.push({kind:"land",power:h}),i.shake=.22*h;n.dive=!1,n.vy=0,i.drop=null}function Fv(i=0){i=i&3;let e=66+(i&dh?5:0)+(i&Mm?9:0),t=1100+(i&Mm?420:0),n={x:-3,z:48,hp:t,maxHp:t,yaw:0,ux:0,uz:0,dash:0,cd:0,brake:0,boost:0,hit:0,shot:0,burst:0,slash:-1,delay:0,seq:0,energy:1,heat:0,over:!1,ax:0,az:0,hold:0,load:0,heavy:!1,queue:0,jet:0,drive:0},s={x:3,z:-18,hp:Vo,yaw:0,phase:"track",age:0,n:0,hit:0,speed:0,wind:0,stun:0,charge:0,dead:0,ram:0,contact:!1,kx:0,kz:0,armor:1,recoil:0,stagger:0,expose:0,windTime:1.91,lockAt:.83};return n.yaw=Hn(n,s),s.yaw=Hn(s,n),{p:n,b:s,mask:i,mass:e,t:0,w:0,events:[],slow:0,shake:0,win:!1,lost:!1,ending:0,freeze:0,evade:0,labelAge:0,stats:{evades:0,hits:0,heavy:0,breaks:0,counters:0},elapsed:0}}function Ov(i){let{p:e,b:t,t:n}=i,s=jt(e,t),r=t.n%2===1?1:-1,a={f:0,l:0};return n<0||i.win||i.lost||(i.mask&dh&&(t.phase==="wind"||t.phase==="charge")?a.blade=!0:t.phase==="track"?t.n===0?(a.f=s>39?1:0,a.gun=n>1.8):(a.f=s<32?-1:0,a.l=t.age<1.1?-r*.62:0,a.gun=t.age>.45&&t.age<2.67):t.phase==="wind"?(t.age<1.18&&(a.gun=!0),t.age>=t.windTime-.28&&t.age<t.windTime-.09&&(a.l=r,a.boost=!0)):t.phase==="charge"?t.age>.5&&(a.gun=!0):t.phase==="stall"&&(t.age<.52&&(a.gun=!0),t.age>.34&&s>13.2&&t.age<3&&(a.f=1),t.age>.41&&t.age<.68&&s>16.2&&(a.boost=!0),s<=18&&t.age>.63&&t.age<3.45&&(a.blade=e.slash<0?e.dash<=.07&&e.delay<=0:e.seq%2===1&&e.hold<.92),t.age>3.04&&(a.f=-1))),a}function bm(i,e){let{p:t,b:n}=i,s=!!(i.mask&dh),r=66/i.mass;i.events.length=0;let a=(I,N=1)=>i.events.push({kind:I,power:N}),o=I=>{n.phase=I,n.age=0},c=I=>i.shake=Math.max(I,i.shake);if(i.w+=pn,i.t=i.w-va,i.t<0)return pn;if(i.win||i.lost?(i.ending+=pn,e={}):i.elapsed+=pn,(e.blade&&!t.down||e.tap)&&(t.queue=.235),(e.boost&&!t.thrust||e.kick)&&(t.jet=.18),t.down=!!e.blade,t.thrust=!!e.boost,i.freeze>0)return i.freeze--,0;let l=(I,N=.85)=>{i.banner=I,i.labelAge=N},h=t.ux,d=t.uz;yr(i,"labelAge",pn),yr(i,"evade",pn);let u=pn*(i.slow>0?.42:1);yr(i,"slow",pn),i.shake*=Math.exp(-11*u),(i.win||i.lost)&&(e={});for(let I of["dash","cd","shot","delay","hit","burst","queue","jet"])yr(t,I,u);for(let I of["hit","ram","expose"])yr(n,I,u);if(n.recoil*=Math.exp(-6.8*u),t.brake*=Math.exp(-4.6*u),t.heat=rt(t.heat-u*(t.over?.47:t.burst>0?.073:.3)),t.heat<.22&&(t.over=!1),i.lost||i.win)return u;yr(t,"grace",u),yr(i,"titleTime",u);function f(I){i.phase!=="boss"||n.phase==="entry"||i.lost||i.win||(n.hp=Math.max(0,n.hp-I),n.hit=.14,n.hp===0&&Dv(i))}function p(I){i.phase!=="boss"||n.phase==="entry"||(n.armor-=I,n.armor<=0&&(n.armor=1,n.expose=3.3,i.stats.breaks++,a("break"),l(i.stats.breaks<=3?"\uC7A5\uAC11 \uD30C\uC1C4  \xB7  \uB3CC\uC9C4 \uAC10\uC18D":"\uC7A5\uAC11 \uD30C\uC1C4",1.15),n.phase!=="charge"&&n.phase!=="stall"&&(o("stall"),n.speed=0)))}if(i.phase==="pack"&&(i.rest>0?(i.rest-=u,i.rest<=0&&(i.wave===3?Nv(i):(Cf(i,i.wave+1),a("start",.65),t.hp=Math.min(t.hp+90,t.maxHp)),t.energy=1)):ym(i,u),i.lost))return u;if(ya(i),Uv(i,e,u),i.slam){let{dmg:I,r:N}=i.slam;if(i.phase==="pack"){let H=i.stats.kills;for(let z of i.mobs)jt(t,z)<N&&z.y<9&&_r(i,z,I);H!==i.stats.kills&&l("\uAE09\uAC15\uD558  \xB7  "+(i.stats.kills-H)+"\uAE30 \uACA9\uD30C",1.1)}else i.phase==="boss"&&jt(t,n)<N+3&&n.phase!=="entry"&&(p(1),n.recoil=1.7,o("stall"),n.speed=0,f(I),l("\uAE09\uAC15\uD558  \xB7  "+I,1.04),i.stats.hits++,i.lastDmg=I);i.slam=null}if(n.phase!=="entry"&&vm(i,e,u,f),i.phase==="salvage"&&(i.retire+=u,n.dead=mn(i.retire/1.83),n.dead===1&&jt(t,i.beacon)<12&&!t.y))return i.win=!0,a("ready"),i.title="\uD68C\uC218 \uC9C0\uC810 \uB3C4\uCC29",i.titleTime=1.6,u;ya(i);let _=jt(t,n),m=Hn(t,i.target),x=Math.max(0,t.ux*Math.sin(m)+t.uz*Math.cos(m));t.drive=Math.max(0,t.drive-27*u,t.dash>0?x:0);let v=(I,N)=>Math.round((I+.05*rt(N,0,38)**2)*(s?1.55:1)/r),b=e.l||0,S=e.f||0,E=Math.max(1,Math.hypot(S,b));if(!t.dive&&t.jet>0&&t.cd<=0&&t.energy>=.34&&(t.slash<0||t.slash>.8)&&t.hit<.24&&!i.win&&!i.lost&&(t.dash=.54,t.cd=1.12,t.jet=0,t.energy-=.34,t.slash=-1,t.load=0,!b&&!S&&(b=t.x>0?1:-1),t.dx=(Math.sin(t.yaw)*S+Math.cos(t.yaw)*b)/E,t.dz=(Math.cos(t.yaw)*S-Math.sin(t.yaw)*b)/E,a("boost"),c(.16)),t.dash<=0&&!t.y&&(t.energy=rt(t.energy+.148*r*u)),i.phase==="boss"){if(n.age+=u,n.phase==="entry")n.y=Math.max(0,47-30*n.age*n.age),n.y||(o("track"),a("stop",1.3),a("arrival"),c(.85));else if(n.phase==="track")n.yaw+=Ni(n.yaw,Hn(n,t))*Math.min(1,4.1*u),n.speed=rn(n.speed,_>52?5.8:_>31?2.7:_<18?-2.3:0,4,u),uh(n,n.yaw,n.speed,0,u),n.age>(n.n===0?3.44:n.hp<=Vo/2?1.65:2.69)&&(n.n++,o("wind"),a("warn"),n.length=rt(_-7,13,76),n.speed=0,n.angry=n.hp<=Vo/2,n.windTime=n.angry?1.51:1.91,n.lockAt=n.angry?.65:.83);else if(n.phase==="wind")n.age<n.lockAt&&(n.length=rt(_-7,13,76)),n.age<n.lockAt&&(n.yaw+=Ni(n.yaw,Hn(n,t))*Math.min(1,6*u)),n.age>n.windTime&&(o("charge"),n.contact=!1,a("rush"),c(.22));else if(n.phase==="charge"){let I=rt(n.length/36,.87,1.64)*(n.angry?.87:1)/(1-.1*Math.min(3,i.stats.breaks)),N=rt(n.age/I);n.speed=n.length*(Math.PI/2)*Math.sin(N*Math.PI)/I,uh(n,n.yaw,n.speed,0,u);let H=t.x-n.x,z=t.z-n.z,re=H*Math.sin(n.yaw)+z*Math.cos(n.yaw),Y=H*Math.cos(n.yaw)-z*Math.sin(n.yaw);if(!n.contact&&t.y>=18&&re<14&&re>-5&&Math.abs(Y)<9&&(n.contact=!0,i.stats.evades++,l("\uACF5\uC911 \uD68C\uD53C"),a("evade"),i.slow=.16),!n.contact&&re<13.1&&re>-4&&!i.lost&&(t.dash>0&&Math.abs(t.dx*Math.cos(n.yaw)-t.dz*Math.sin(n.yaw))>.52&&Math.abs(Y)<12||Math.abs(Y)>=8.3&&Math.abs(Y)<19&&t.cd>.14)&&(n.contact=!0,i.evade=1.8,i.stats.evades++,t.energy=rt(t.energy+.31),t.cd=0,a("evade"),l("\uC815\uBC00 \uD68C\uD53C"),i.slow=.17),!n.contact&&t.y<18&&re<12.8&&re>-4&&Math.abs(Y)<8.3&&!i.lost)if(n.contact=!0,s&&e.blade&&!t.released&&t.slash>=0&&t.slash<=.25&&t.heavy&&t.load>=1&&re>0&&Math.abs(Ni(t.yaw,Hn(t,n)))<.92){let te=v(125,n.speed*.42);o("stall"),n.speed=0,n.recoil=1.9,n.kx=-Math.sin(n.yaw)*27,n.kz=-Math.cos(n.yaw)*27,t.slash=.5,t.released=!0,t.load=t.queue=t.ux=t.uz=t.drive=0,i.stats.counters++,i.stats.hits++,i.stats.heavy++,i.lastDmg=te,a("counter"),a("cut",1.9),a("strike",1.9),i.freeze=9,i.slow=.21,c(1),p(1),l("\uD53C\uC2A4\uD1A4 \uBC18\uACA9",1.45),f(te)}else t.hit=.52,t.hp=Math.max(0,t.hp-340),t.ux+=Math.sin(n.yaw)*20,t.uz+=Math.cos(n.yaw)*20,t.slash=-1,t.load=t.queue=t.dash=t.jet=t.drive=0,c(.93),a("hurt"),i.freeze=5,i.slow=.12,t.hp||(i.lost=!0);N>=1&&n.phase==="charge"&&(o("stall"),n.speed=0,a("stop"),c(.26))}else n.phase==="stall"&&(n.age>3.3&&(n.yaw+=Ni(n.yaw,Hn(n,t))*Math.min(1,1.7*u)),n.age>4.37&&o("track"));n.wind=rn(n.wind,n.phase==="wind"?mn(n.age/.72):0,10,u),n.charge=rn(n.charge,n.phase==="charge"?1:0,11,u),n.stun=rn(n.stun,n.phase==="stall"?1-mn((n.age-3.38)/.88):0,9,u),n.x+=n.kx*u,n.z+=n.kz*u,n.kx*=Math.exp(-5*u),n.kz*=Math.exp(-5*u),n.stagger=rn(n.stagger,n.expose>0?1:0,8,u),fh(n,30)}let M=i.target,y=Hn(t,M);if(jt(t,M)>2&&!t.dive&&(t.yaw+=rt(Ni(t.yaw,y)*Math.min(1,u*(t.dash>0?3:t.slash>=0?9:6.5)),-u*3.85,u*3.85)),!t.y&&i.phase!=="salvage"&&t.queue>0&&t.slash<0&&t.delay<=0&&t.dash<=.085&&t.hit<.24&&!i.win&&!i.lost&&(t.slash=0,t.queue=t.load=t.hold=0,t.seq++,t.heavy=t.released=!1,a("draw")),t.slash>=0){let I=t.slash;(!e.blade||i.win||i.lost)&&(t.released=!0),!t.released&&I<.26?(t.hold+=u,t.slash=Math.min(.25,t.hold*1.3),t.hold>=.2&&(t.load||a("load"),t.load=rt((t.hold-.199)/.65),t.load>=1&&!t.heavy&&(t.heavy=!0,a("ready")),t.hold>2.35&&!(s&&(n.phase==="wind"||n.phase==="charge"))&&(t.released=!0))):(t.slash+=u/(t.heavy?1.03:.84),t.slash>.5&&(t.load=Math.max(0,t.load-5*u)));let N=t.heavy?1.65:1;if(I<.31&&t.slash>=.31&&a("cut",N),I<.5&&t.slash>=.5&&i.phase==="pack"){let H=i.mobs.filter(z=>z.hp>0&&z.y<7&&jt(t,z)<(t.heavy?18:16)&&Math.cos(Ni(t.yaw,Hn(t,z)))>(t.heavy?-.59:-.28));if(H.length){let z=v(t.heavy?126:64,Math.max(x,t.drive));for(let re of H)_r(i,re,z);t.drive=0,i.lastDmg=z,i.stats.hits+=H.length,t.heavy&&i.stats.heavy++,a("cleave",N),c(t.heavy?.68:.43),i.freeze=t.heavy?5:3,i.slow=.09,l(H.length>1?"\uC77C\uC12C  \xB7  "+H.length+"\uAE30 \uD0C0\uACA9":t.heavy?"\uAC15\uACA9":"\uAC80\uACA9")}}if(I<.5&&t.slash>=.5&&i.phase==="boss"&&n.phase!=="entry"&&jt(t,n)<(t.heavy?15.15:14.65)&&Math.abs(Ni(t.yaw,y))<.92&&!i.win&&!i.lost){let H=n.phase==="stall"||n.expose>0,z=(t.heavy?H?144:86:H?64:37)+(i.evade>0?16:0),re=v(z,Math.max(x,t.drive));t.drive=0,i.stats.hits++,t.heavy&&i.stats.heavy++,i.lastDmg=re,a("strike",N),c(.57*N),i.freeze=t.heavy?7:4,i.slow=t.heavy?.13:.064,l(t.heavy?"\uAC15\uACA9":H?"\uC57D\uC810 \uD0C0\uACA9":"\uAC80\uACA9"),n.recoil=N,n.phase!=="charge"&&(n.kx=Math.sin(y)*6.3*N,n.kz=Math.cos(y)*6.3*N),p(t.heavy?.74:.32),f(re)}t.slash>=1&&(t.slash=-1,t.delay=.06,t.load=0)}let g=(t.y>0?15.4:8.6)/E*(t.load>0?.37:1),T=(Math.sin(t.yaw)*S+Math.cos(t.yaw)*b)*g,P=(Math.cos(t.yaw)*S-Math.sin(t.yaw)*b)*g,L=t.y>0?32:S||b?21:25;if(t.slash>=0&&t.slash<.7){let I=rt((jt(t,M)-(i.phase==="boss"?12.5:6))*6,0,t.slash<.26?6:t.heavy?23:19);T=I*Math.sin(t.yaw),P=I*Math.cos(t.yaw),L=t.slash<.26?34:93}if(t.dash>0){let I=1-t.dash/.54,N=(.78+.35*mn(I/.18)-.44*mn((I-.58)/.42))*31.2;T=N*t.dx,P=N*t.dz,L=270,t.dash<=u&&(t.brake=1,a("brake"),c(.17))}else t.brake>.18&&(L=113);(t.hit>.24||t.dive)&&(T=P=0,L=39);let F=Math.hypot(T-t.ux,P-t.uz),B=Math.min(1,L*r*u/Math.max(.001,F));if(t.ux=xi(t.ux,T,B),t.uz=xi(t.uz,P,B),t.boost=rn(t.boost,t.dash>0?1:0,13,u),t.x+=u*t.ux,t.z+=u*t.uz,fh(t),i.phase==="boss"&&n.phase!=="entry"&&t.y<18&&!t.dive){let I=jt(t,n);if(I<12.76){let H=Hn(t,n),z=Math.max(0,t.ux*Math.sin(H)+t.uz*Math.cos(H));uh(t,H,I-12.76,0,1),t.ux-=z*Math.sin(H),t.uz-=z*Math.cos(H)}fh(t);let N=12.76-jt(t,n);N>0&&(uh(n,Hn(t,n),N,0,1),fh(n,32))}if(Math.abs(t.x)>=34&&t.x*t.ux>0&&(t.ux=0),(t.z>=57||t.z<=-44)&&t.z*t.uz>0&&(t.uz=0),t.ax=(t.ux-h)/u,t.az=(t.uz-d)/u,!t.y&&Math.hypot(t.ux,t.uz)>5&&!t.braced&&t.slash<0&&(t.braced=!0),!t.y&&t.braced&&Math.hypot(t.ux,t.uz)<1.1&&(t.braced=!1,t.brake<.19&&t.slash<0&&t.dash<=0&&(t.brake=.47,a("plant"),c(.082))),!i.win&&!i.lost&&!t.dive&&i.locks&&e.gun&&t.slash<0&&t.dash<.08&&t.hit<.33&&!t.over&&(t.burst=.151,t.shot<=0)){t.shot=.089,t.heat=rt(t.heat+.033),t.heat>=1&&(t.over=!0);let I=Math.hypot(jt(t,M),i.aimY-t.y-7)<92&&Math.abs(Ni(t.yaw,Hn(t,M)))<.55;if(a(I?"gun":"miss"),i.trace={x:M.x,y:i.aimY,z:M.z},c(.052),I&&i.phase==="pack")_r(i,M,9);else if(I&&i.phase==="boss"){let N=(n.phase==="wind"||n.phase==="charge")&&n.expose<=0;N?a("block",.48):n.armor=Math.max(.015,n.armor-.008),f(N?.7:n.phase==="stall"||n.expose>0?3.5:2.35)}}return i.mobs=i.mobs.filter(I=>I.hp>0),i.phase==="pack"&&i.remaining===0&&i.rest===0&&!i.heatWarning&&!i.fire&&(i.rest=2.25,i.title="\uAD6C\uC5ED \uD655\uBCF4",i.titleTime=1.6,a("ready")),ya(i),u}var{sin:Ho,cos:vr,exp:Sa}=Math;function If(i,e){let t=e.p.yaw,n=.48,s=1,r=0,a=0,o=0,c=0,l=0,h=0,d=0,u=0,f=jt(e.p,e.target||e.b),p=e.p.y||0,_=e.aimY??7,m=0,x=0,v=0,b=.19,S=new V(e.p.x,0,e.p.z),E=new V,M=new V,y=new V;return(g,T,P,L,F)=>{let{w:B,p:I,b:N,ending:H}=g,z=P<1,re=1-mn((P-.66)/.75),Y=L?0:mn(F?(g.t+1.27)/1.31:(B-.23)/(va-.21));for(let{kind:ve,power:ue,side:q}of g.events){if(ve==="step"&&(l-=2.7*ue,h+=.004*q*ue),(ve==="brake"||ve==="stop"||ve==="plant")&&(l-=ve==="brake"?5:2.3),ve==="gun"&&(a+=.32,h+=.003),ve==="boost"&&(l+=3.6),ve==="lift"&&(l-=5,a=2.1),ve==="slam"||ve==="land"){let le=ve==="slam"?2:1;l-=6*le,o=1.24*le,a=2.2*le,h=-.024*le}ve==="hurt"&&(o=-1,a=2.1,l-=6,h=-.032),ve==="strike"&&(a=ue*1.5,o=ue,l-=ue*3.9,h=.026*(I.seq%2===0?-1:1)*ue),ve==="kill"&&(a=2.4)}l+=(-193*c-16*l)*pn,c+=l*pn;let X=jt(I,g.target||N),te=I.ux*vr(I.yaw)-I.uz*Ho(I.yaw);f=rn(f,X,7,T),_=rn(_,g.aimY??7.3,7,T),p=rn(p,I.y||0,I.dive?26:16,T),m=rn(m,mn((I.y||0)/14),11,T),x=rn(x,I.dive?1:0,9,T),v=rn(v,g.phase==="pack"?1:0,5,T),r=rn(r,1-mn((X-10)/29),6.3,T),s=rn(s,g.leftView?-1:1,6,T),t+=rt(Ni(t,I.yaw)*(1-Sa(-T*(11+r*2))),-4.8*T,4.8*T);let fe=m*(1-mn((f-7)/26)),be=mn((_-p-15)/22);n=rn(n,.505+r*.67+.13*m+.23*fe,6.7,T),u=rn(u,I.burst>0?1:0,6,T);let Q=t+xi(Math.PI*2-2.67,s*n*(1-re*(.54+.05*r-.18*fe)),Y)+H*.075,D=xi(F||L?z?20.9:18.25:19.1,23.9+4.35*r+I.boost*1.5+4.2*v+14*re+5.6*m+2*x+4.8*be,Y)+.84*H+a*.27;S.lerp(E.set(I.x,0,I.z),1-Sa(-T*(13+10*I.boost)));let A=g.shake*.24*Sa(-.18*g.freeze),k=p+6.5,O=Math.atan2(k-_,Math.max(f,8)),W=xi(rt(.202+.11*r+.135*v+.14*re-.04*I.boost+O*(O>0?.74:.55)+.188*m,.064,1.06),.575+.035*re,fe);b=rn(b,W,x>.4?16:9,T);let $=xi(-.151,b,Y),ee=D*vr($),J=rt(S.x-Ho(Q)*ee,-46.6,46.6),Me=rt(S.z-vr(Q)*ee,-66,87),ie=Math.max(0,ee**2-(J-S.x)**2-(Me-S.z)**2),ne=D*Ho($),se=k+(ne<0?ne:Math.sqrt(ne*ne+ie*.83))-H*.83;if(i.position.set(J+A*Ho(B*105),se+c+A*.8*vr(B*174),Me+A*vr(B*96)),E.set(S.x,k+.42*I.load,S.z),M.set(S.x+Ho(t)*f,_,S.z+vr(t)*f),y.copy(E).sub(i.position).normalize(),M.sub(i.position).normalize(),y.lerp(M,Y*(.44+.067*m-.04*r)).normalize(),y.y+=.036*Y-.085*m-.07*x-.029*be+.54*c/D,i.lookAt(y.multiplyScalar(D).add(i.position)),d=rn(d,-rt(te/24,-1,1)*.039,5,T),i.rotation.z+=d+h+A*.022*vr(B*84),i.fov=xi(L&&z?62:43,45+2*r+4.35*I.boost-1.4*u-2.1*I.load+10*re+3.8*v+6.2*m+4*x+10*be,Y)-o*1.57+a*.52,L||F&&Y<1||re>0){let ve=z?0:.19*(1-Y),ue=z?xi(.132,.012,Y):0;i.setViewOffset(1e3*P,1e3,-ve*P*1e3,ue*1e3,1e3*P,1e3)}else i.clearViewOffset(),i.aspect=P;i.updateProjectionMatrix(),i.updateMatrixWorld(!0),o*=Sa(-pn*8),a*=Sa(-pn*12),h*=Sa(-pn*12)}}var Wo=new V;function _i(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Wo.copy(e),Wo[n]=0,Wo.normalize();let l=.5*a/(a+o),h=1-Wo.angleTo(i)/c;return Math.sign(Wo[t])===1?h*l:o/(a+o)+l+l*(1-h)}var ba=class i extends Ut{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new V,l=new V,h=new V(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=d.length/6,_=new V,m=.5/a;for(let x=0,v=0;x<d.length;x+=3,v+=2)switch(c.fromArray(d,x),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),d[x+0]=h.x*Math.sign(c.x)+l.x*r,d[x+1]=h.y*Math.sign(c.y)+l.y*r,d[x+2]=h.z*Math.sign(c.z)+l.z*r,u[x+0]=l.x,u[x+1]=l.y,u[x+2]=l.z,Math.floor(x/p)){case 0:_.set(1,0,0),f[v+0]=_i(_,l,"z","y",r,n),f[v+1]=1-_i(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),f[v+0]=1-_i(_,l,"z","y",r,n),f[v+1]=1-_i(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),f[v+0]=1-_i(_,l,"x","z",r,e),f[v+1]=_i(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),f[v+0]=1-_i(_,l,"x","z",r,e),f[v+1]=1-_i(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),f[v+0]=1-_i(_,l,"x","y",r,e),f[v+1]=1-_i(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),f[v+0]=_i(_,l,"x","y",r,e),f[v+1]=1-_i(_,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function wm(i,e){let t=e.getObjectByName("Heat exchanger"),n=e.getObjectByName("Breakwater"),s=new Ft({vertexColors:!0,roughness:.35,metalness:.54}),r=new Ft({color:16746028,emissive:16731148,emissiveIntensity:3.9}),a=[];for(let l of[1,-1,0]){let p=function(m,x,v,b,S,E,M,y=0,g=0){let T=y?new ba(S,E,M,1,y):new Ut(S,E,M);T.index&&(T=T.toNonIndexed());let P=new qe(m),L=new Float32Array(T.attributes.position.count*3);for(let F=0;F<L.length;F+=3)P.toArray(L,F);T.setAttribute("color",new Pt(L,3)),f.push(T.rotateZ(g).translate(x,v,b))},h=l?t:n,d=l?new V(l*4.28,6.93,3.86):new V(0,1.74,.37),u=new Bt,f=[];if(l){p(1448741,0,-.1,0,3.77,3.18,.8,.23,-l*.23),p(10505250,0,.32,.39,3.54,2.2,.28,.11,-l*.23),p(15242275,0,.58,.53,3.28,1.45,.23,.09,-l*.23),p(2501428,0,.04,.69,3.58,.61,.19,.05,-l*.23);for(let m=-3;m<=3;m++)p(11777199,.39*m,.037-l*m*.09,.81,.115,.42,.08,.015,l*.29);for(let m of[-1,1])p(8751253,1.55*m,-.92-.34*l*m,.39,.27,.37,.1,.03);p(6515063,0,-1.31,.31,2.98,.23,.32,.06,-l*.23);for(let m=-1;m<=1;m++){let x=new ft(new Ut(1.88,.129,.12),r);x.position.set(4.98*l,7+m*.24,3.64),h.add(x)}}else{p(2370097,0,0,0,5.54,1.88,.47,.14),p(6645353,0,.67,.21,5.23,.29,.29,.058),p(3487804,0,-.18,.21,5.1,1.22,.2,.06);for(let m=-4;m<=4;m++)p(16163109,m*.5,-.17,.35,.26,.82,.084,.016,-.37)}let _=new ft($i(f),s);_.castShadow=_.receiveShadow=!0,u.add(_),h.add(u),u.position.copy(d),a.push({panel:u,origin:d,mount:h,side:l,v:new V,age:0})}let o,c=new V;return(l,h,d)=>{if(o!==l){o=l;for(let u of a)u.mount.add(u.panel),u.panel.position.copy(u.origin),u.panel.rotation.set(0,0,0),u.panel.visible=!0,u.age=0}if(!d)for(let u=0;u<Math.min(l.stats.breaks,a.length);u++){let f=a[u],{panel:p,side:_,v:m}=f;if(p.parent!==i&&(i.attach(p),m.set((_||-1)*14,11+u*2,6.3).applyQuaternion(e.quaternion),l.events.push({kind:"wound",x:p.position.x,y:p.position.y,z:p.position.z})),!h||f.age>=3.2)continue;f.age+=h,m.y-=31*h,p.position.addScaledVector(m,h);let x=f.age>1.24?.28:1;p.rotateX(h*x*4.2),p.rotateZ(h*x*(_||1)*4.7),p.position.y<1.32&&(p.position.y=1.32,m.y=Math.abs(m.y)*.28,m.x*=.76,m.z*=.76,m.y<1&&(p.rotation.set(-Math.PI/2,0,(_||1)*u*.34),p.position.y=.52,f.age=4))}}}var Di=Math.PI,Tm=2*Di,{sin:Gs,cos:Pf}=Math,ni=(...i)=>new V(...i),yi=1448485,Wn=3752018,Cn=7503504,mh=2435636,Nf=12306127,wa=11351586,Lf=15087652,ph=16288544,Df=12347697,vi=[-1,1],Am=ni(0,1,0);function Mr(i){let e=[];function t(o,c,l,h,d,u=0,f=0,p=0){o.index&&(o=o.toNonIndexed()),o.deleteAttribute("uv"),o.rotateX(u),o.rotateY(f),o.rotateZ(p),o.translate(l,h,d);let _=new qe(c),m=new Float32Array(o.attributes.position.count*3);for(let x=0;x<m.length;x+=3)_.toArray(m,x);o.setAttribute("color",new Pt(m,3)),e.push(o)}let n=(o,c,l,h,d,u,f,...p)=>t(new Ut(d,u,f),o,c,l,h,...p),s=(o,c,l,h,d,u,f="x",p=d,_=8)=>t(new dn(p,d,u,_),o,c,l,h,f==="z"?Di/2:0,0,f==="x"?Di/2:0);function r(o,c,l,h){let d=new Xi(h.map(([f,p])=>new De(-f,p))),u=new ps(d,{depth:l,bevelEnabled:!1});t(u,o,c-l/2,0,0,0,Di/2)}i(n,s,r,t);let a=$i(e,!1);for(let o of e)o.dispose();return a}function Bv(i,e,t){t(mh,0,1.5,[[-2.24,-.31],[-1.7,.57],[.86,.84],[1.84,.36],[1.25,-.71],[-1.49,-.55]]),t(Cn,0,1.25,[[.11,.8],[.8,1.15],[1.64,.66],[1.89,.28],[.91,.45]]),t(Wn,0,1.48,[[1.31,.5],[1.97,.84],[2.96,.04],[2.76,-.42],[1.62,-.56]]),t(yi,0,1.29,[[1.51,.42],[2.06,.71],[3.14,-.05],[2.91,-.29],[1.62,-.35]]),i(Cn,0,-.45,2.62,1.03,.17,.92,.13),i(Wn,0,.72,-1.17,1.22,.35,1.59,-.08);for(let n=0;n<4;n++)i(yi,0,.9-n*.025,-.6-n*.33,.92,.106,.18,-.3);for(let n of vi){let s=n*.84;t(wa,s,.43,[[.1,.2],[.81,1.07],[1.68,.47],[1.51,-.32],[.46,-.48]]),t(Cn,s,.27,[[-2.45,.64],[-1.43,.7],[-.66,.13],[-1.22,-.52],[-2.08,-.32]]),t(Wn,n*.61,.23,[[1.05,1.68],[1.59,.47],[2.05,.51]]),t(Nf,n*.58,.14,[[2.38,-.31],[2.88,-.17],[2.85,-1.08]]),i(wa,n*.57,.36,2.4,.62,.18,1.2,.64,0,-n*.22),i(Df,n*.85,.19,-.44,.24,.81,.2,-.43);for(let r of vi)e(yi,n*.96,-.06,1.29*r,.56,.65),e(Cn,n*1.29,-.06,1.29*r,.36,.09),e(Wn,n*1.35,-.06,1.29*r,.22,.09);t(Cn,n*.28,.19,[[-3.18,1.28],[-1.58,.58],[-1.97,.11]])}}function zv(i,e,t){t(yi,0,3.27,[[-2.1,.68],[-1.2,1.24],[1.35,1.02],[2.26,-.36],[1.64,-.97],[-1.65,-.88]]),i(Wn,0,.9,-.35,2.48,1.19,2.95),e(mh,0,.11,1.94,1.07,.95,"z",.84,12),e(ph,0,.11,2.41,.89,.28,"z",.74,12),e(yi,0,.11,2.58,.63,.12,"z",.63,12),i(Cn,0,-.89,1.68,3.72,.26,1.6,-.21);for(let n of vi){let s=n*1.19;e(ph,s,1.29,-.55,.81,2.9,"z",.77,10),e(Df,s,1.29,1,.77,.39,"z",.41,10),e(Wn,s,1.29,1.25,.32,.28,"z");for(let r of[-1.8,-.52,.69])e(Wn,s,1.29,r,.84,.17,"z",.84,10);t(wa,n*1.63,.79,[[.36,.21],[.99,.87],[1.62,.68],[2.41,-.42],[2.01,-.71],[.86,-.62]]),i(ph,n*1.45,-.37,2.17,.96,.86,.34,.63);for(let r=-1;r<=1;r++)i(yi,n*(1.4+r*.29),-.34,2.41,.128,.86,.06,.63,0,-n*.28);for(let r of vi)e(Wn,n*1.62,-.18,r*1.32,.63,1.15);e(Wn,n*.44,1.53,-1.52,.29,1.58,"y"),e(Cn,n*.44,2.28,-1.52,.33,.18,"y"),e(yi,n*.44,2.39,-1.52,.25,.06,"y")}}function kv(i,e,t,n){t(Wn,0,1.59,[[-2.5,.02],[-.43,.88],[.95,.7],[2.34,.03],[1.18,-.54],[-1.38,-.52]]),t(yi,0,1.22,[[.32,.65],[1.05,.67],[2.59,.12],[2.03,-.34],[1.05,-.47]]),i(Cn,0,.71,.04,.75,.31,1.52,.06),i(mh,0,-.6,.97,.77,.46,1.13),e(yi,0,-.74,1.73,.35,1.31,"z"),e(Cn,0,-.74,2.39,.38,.21,"z");for(let s of vi){let r=2.39*s;t(Lf,s*.77,.21,[[-2.42,1.41],[-.78,.51],[-.61,-.13],[-2.03,-.13]]),i(wa,s*.76,.32,1.12,.33,.51,1.67,.29),i(Cn,s*1.25,.14,-.08,1.36,.26,1.49,0,.25*s),i(Wn,s*1.63,.06,-.17,1.82,.39,.82),n(new ia(1.34,.2,6,16),Wn,r,.2,-.2,Di/2),n(new ia(1.35,.11,4,16),Lf,r,.06,-.2,Di/2),e(yi,r,.02,-.2,.51,1.2,"y",.39),e(Cn,r,.56,-.2,.43,.38,"y",.21),e(wa,r,-.64,-.2,.5,.33,"y",.38),i(Nf,r,.21,1.12,.78,.46,.33),i(Cn,r+s*1.33,.18,-.23,.31,.49,1.16),i(Lf,r+s*1.33,.18,-.23,.34,.52,.39)}}var Gv={jackal(i){for(let e of vi)i(16725800,.41*e,.088,2.88,.66,.155,.135,.45,0,e*.21),i(16730403,.665*e,.37,2.42,.23,.157,.96,.65),i(16728610,e*.89,.83,.84,.44,.105,.48,.54)},buster(i,e){e(16733989,0,.11,2.65,.54,.16,"z"),e(16763489,0,.11,2.76,.29,.12,"z");for(let t of vi)e(16741949,t*1.19,1.29,1.42,.23,.06,"z"),i(16736800,t*1.2,2.08,.06,.32,.065,.76),e(16733217,t*.44,2.43,-1.52,.22,.06,"y")},wasp(i,e){i(16721489,0,.17,2.47,1.11,.18,.19),e(16729644,0,-.74,2.53,.243,.08,"z");for(let t of vi)e(16724815,t*2.39,-.87,-.2,.36,.26,"y",.29),i(16724320,t*2.39,.26,1.3,.47,.16,.08)}};function Vv(i,e){i(Wn,0,.49,0,.68,.94,.73),i(wa,0,.42,.24,.76,.62,.41,.13),i(Cn,0,.36,.461,.55,.12,.037),e(yi,0,.94,0,.32,.83),e(Cn,0,.94,0,.201,.88)}function Hv(i,e){i(mh,0,.43,0,.42,.9,.46),i(Cn,0,.32,.19,.46,.49,.31,-.11),e(Df,0,.48,-.26,.12,.74,"y",.101,6),e(Wn,0,.94,0,.16,.58)}function Wv(i){i(yi,0,0,0,.68,.31,.76);for(let e of[-.18,.18])i(Cn,e,-.006,.37,.26,.195,.61,.2)}function Xv(i){for(let e=0;e<3;e++)i(Cn,0,0,0,.187,.055,2.36,.13,Di*e/3)}function qv(i,e){e(Nf,0,0,0,.16,1.48,"y",.174),e(ph,0,.92,0,.17,.39,"y",.02);for(let t of vi)i(Wn,0,-.49,0,.79,.35,.072,0,t*Di/4)}function Yv(){let i=new Uint8Array(4096);for(let t=0;t<1024;t++){let n=Math.hypot((t%32-15.5)/16,((t>>5)-15.5)/16);i.set([255,255,255,255*Math.max(0,1-n*n)**3],4*t)}let e=new Vi(i,32,32);return e.magFilter=en,e.needsUpdate=!0,e}function Em(i){let e=new Bt,t=[];e.name="Foundry interceptors",i.add(e);let n=new Ft({vertexColors:!0,metalness:.55,roughness:.41}),s=new Lt({vertexColors:!0}),r={transparent:!0,blending:tn,depthWrite:!1,toneMapped:!1},a=new Lt(r),o=Yv(),c=new Lt({...r,map:o});c.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace("#include <project_vertex>",["vec4 mvPosition = modelViewMatrix * vec4(instanceMatrix[3].xyz,1.);","mvPosition.xy += position.xy * vec2(instanceMatrix[0].x,instanceMatrix[1].y);","gl_Position = projectionMatrix * mvPosition;"].join(`
`))};function l(q,le,oe,we=n,Ie=!0){let U=new vn(le,we,oe);return U.name=q,U.count=0,U.frustumCulled=!1,U.castShadow=U.receiveShadow=Ie&&we===n,U.instanceMatrix.setUsage(Ss),U.setColorAt(0,new qe),U.instanceColor.setUsage(Ss),e.add(U),t.push(U),U}let h={},d={};for(let[q,le]of Object.entries({jackal:Bv,buster:zv,wasp:kv}))h[q]=l(q,Mr(le),18),d[q]=l(q+" optics",Mr(Gv[q]),18,s);let u=l("upper strut",Mr(Vv),72),f=l("linear actuator",Mr(Hv),72),p=l("grippers",Mr(Wv),72),_=l("turbine",Mr(Xv),36,n,!1),m=l("warhead",Mr(qv),10,n,!1),x=l("tracers",new Ut,700,a,!1),v=l("fragments",new Ut,132,new Ft({metalness:.6,roughness:.42}),!1),b=l("heat",new ln,185,c,!1),S=new ln().rotateX(-Di/2),E=l("footprint",S,18,new Lt({map:o,color:525841,transparent:!0,opacity:.88,depthWrite:!1})),M=l("proximity warning",new ar(.96,1,48).rotateX(-Di/2),60,a),y=l("blast zone",S,18,new Lt({...r,map:o})),g=new qe,T=new qe,P=new qe,L=new gt,F=new gt,B=new gt,I=ni(),N=ni(),H=ni(),z=ni(),re=ni(),Y=ni(),X=ni(),te=ni();function fe(q,le,oe=g){q.count>=q.instanceMatrix.count||(q.setMatrixAt(q.count,le),q.setColorAt(q.count++,oe))}function be(q,le,oe,we,Ie,U,Ge=0){L.position.copy(le),L.rotation.set(0,Ge,0),L.scale.set(oe,we,Ie),L.updateMatrix(),fe(q,L.matrix,U)}function Q(q,le,oe,we){be(b,q,le,le,1,P.setHex(oe).multiplyScalar(we))}function D(q,le,oe,we,Ie,U=!0){N.subVectors(oe,le);let Ge=N.length();Ge<.001||(L.position.copy(le),U&&L.position.addScaledVector(N,.5),L.quaternion.setFromUnitVectors(Am,N.multiplyScalar(1/Ge)),L.scale.set(we,Ge,we),L.updateMatrix(),fe(q,L.matrix,Ie))}let A=Array.from({length:640},()=>({p:ni(),v:ni(),q:ni(),t:0})),k=0,O=0,W=null,$=127,ee=new Map,J=new Map;function Me(){return $=Math.imul(1664525,$)+1013904223|0,($>>>0)/4294967296}function ie(q,le,oe,we,Ie,U){let Ge=A[k++%A.length];return Ge.p.set(le,oe,we),Ge.t=Ge.life=Ie,Ge.kind=q,Ge.size=U,Ge.turn=Me()*Tm,Ge.v.set(0,0,0),Ge}function ne(q){let{x:le,y:oe,z:we,kind:Ie}=q;if(!Number.isFinite(le+oe+we))return;if(Ie==="sting"){if(!Number.isFinite(q.tx+q.ty+q.tz))return;ie("beam",le,oe,we,.19,.18).q.set(q.tx,q.ty,q.tz),ie("flash",q.tx,q.ty,q.tz,.16,4);return}let U=Ie==="scrap"||Ie==="rupture",Ge=Ie==="rupture",Ve=Ge?1.85:Ie==="wound"?.265:Ie==="blast"?.72:1;ie("flash",le,oe,we,Ge?.48:.235,11*Ve),(U||Ie==="blast")&&ie("shock",le,Math.max(.13,oe*.34),we,.44,Ge?8:4.8);for(let nt=0;nt<Math.round(25*Ve);nt++){let Re=U&&nt%4===0,at=ie(Re?"chunk":"ember",le,oe,we,Re?1.5+Me():.13+Me()*.55,Re?.48+Me()*.76:.027+Me()*.07),Xe=(.22+Me())*(Re?10:19)*Math.sqrt(Ve);at.v.set(Gs(at.turn)*Xe,1+Me()*(Re?14:18)*Math.sqrt(Ve),Pf(at.turn)*Xe)}}function se(q,le){for(let oe of A){if(oe.t<=0)continue;oe.t=Math.max(0,oe.t-q);let we=oe.t/oe.life;if(oe.kind==="chunk"||oe.kind==="ember"){let Ie=oe.kind==="chunk",U=Ie?.09:.04;if(oe.q.copy(oe.p),oe.p.addScaledVector(oe.v,q),oe.v.y-=q*29,oe.p.y<U?(oe.p.y=U,oe.v.y=Math.abs(oe.v.y)*.26,oe.v.x*=.59,oe.v.z*=.59):oe.turn+=q*9,!le)continue;if(Ie){let Ge=Math.min(1,we*4)*oe.size;L.position.copy(oe.p),L.rotation.set(oe.turn*1.14,oe.turn,oe.turn*.71),L.scale.set(.47*Ge,.21*Ge,Ge),L.updateMatrix(),fe(v,L.matrix,P.setRGB(.12+we**6,.145+.14*we,.2))}else oe.q.copy(oe.p).addScaledVector(oe.v,-.053),D(x,oe.p,oe.q,oe.size,P.setRGB(2*we,.46*we,we**5*.21))}else if(le)if(oe.kind==="flash")Q(oe.p,oe.size*(1.46-we*.63),16733460,2.3*we),Q(oe.p,oe.size*we*.73,16770738,4*we);else if(oe.kind==="shock"){let Ie=oe.size*(1-we**3);be(M,oe.p,Ie,1,Ie,P.setRGB(we,.33*we,.06*we))}else oe.kind==="beam"&&(D(x,oe.p,oe.q,oe.size*we,P.setRGB(2*we,.14*we,.34*we)),D(x,oe.p,oe.q,oe.size*we*.44,P.setRGB(1,we,we)))}}function ve(q,le){let oe=q.kind==="buster",we=q.kind==="wasp",Ie=oe?1.23:1,U=q.wind||0,Ge=Math.min(1,(q.hit||0)/.15),Ve=Math.min(1,Math.abs(q.speed||0)*.27),nt=q.yaw,Re=Ve*Gs(le),at=we?.09*Gs(le):Ve*Math.cos(2*le)*.087,Xe=we?1.51:oe?2.61:2.27;F.position.set(q.x,q.y+Xe+at-(we?0:.34*U),q.z),F.rotation.set((we?.12*Ve:Re*.055+.15*U)-Ge*.17,nt,(we?.12:.037)*Gs(le)+.045*Ge,"YXZ"),F.updateMatrix(),T.setRGB(1+Ge*9+U*.6,1+Ge*1.9,1+Ge*.98),fe(h[q.kind],F.matrix,T);let Le=2+U*(3+2*Gs(O*31));if(fe(d[q.kind],F.matrix,P.setScalar(Le)),re.set(0,we?.11:.1,we?2.6:oe?2.94:3.17).applyMatrix4(F.matrix),Q(re,(oe?4.36:2.9)+U*2,we?16718160:16726285,.44+U*.76),we||be(E,z.set(q.x,.069,q.z),7*Ie,1,9*Ie,g,nt),we){for(let j of vi)B.rotation.set(0,j*O*27,0),B.position.set(j*2.39,.22,-.2),B.updateMatrix(),B.matrix.premultiply(F.matrix),fe(_,B.matrix,T),re.set(j*2.39,-1,-.2).applyMatrix4(F.matrix),Q(re,2.4,16722001,.71);U>0&&Number.isFinite(q.rx+q.ry+q.rz)&&(z.set(0,-.74,2.53).applyMatrix4(F.matrix),re.set(q.rx,q.ry,q.rz),D(x,z,re,U<.67?.052:.083,P.setRGB(.37+U*.45,.023,U<.67?.39:.08)),Q(z,2+U,16720708,U*1.35));return}if(oe&&U>0){let j=.56+.26*Gs(O*22)+.53*U;z.set(q.x,.107,q.z),be(y,z,16,1,16,P.setRGB(.48*j,.054*j,.008)),be(M,z,8.3,1,8.3,P.setRGB(j,.15*j,.04*j));let Se=1+7.3*U;be(M,z,Se,1,Se,P.setRGB(.9,.06,.01))}let C=Gs(nt),w=Pf(nt);for(let j of vi)for(let Se of vi){let _e=le+(j*Se===1?Di:0),Te=Gs(_e),Ee=Math.max(0,Te)*Ve;Y.set(j*(oe?1.85:1.24),-.11,1.29*Se).applyMatrix4(F.matrix);let pe=j*(oe?2.34:1.64),ye=1.75*Se+.81*Pf(_e)*Ve;te.set(q.x+w*pe+C*ye,q.y+.166*Ie+Ee*.67,q.z-C*pe+w*ye),be(p,te,Ie,Ie,Ie,T,nt),I.subVectors(te,Y);let Ne=I.length();I.normalize(),H.set(.62*j*w-Se*C,0,-.62*j*C-Se*w),H.addScaledVector(I,-I.dot(H)).normalize();let G=oe?1.74:1.48;X.lerpVectors(Y,te,.5).addScaledVector(H,Math.sqrt(Math.max(.07,G*G-.25*Ne*Ne))),D(u,Y,X,Ie,T,!1),D(f,X,te,Ie,T,!1)}}function ue(q,le){for(let oe of J.keys())q.includes(oe)||J.delete(oe);for(let oe of q){J.has(oe)||J.set(oe,[]);let we=J.get(oe);if((!we.length||we[0].distanceToSquared(oe)>.04)&&we.unshift((we.length>=16?we.pop():ni()).copy(oe)),!!le){I.set(oe.vx,oe.vy,oe.vz).normalize(),(!Number.isFinite(I.x)||!I.lengthSq())&&I.copy(Am),z.copy(oe).addScaledVector(I,-.91),re.copy(oe).addScaledVector(I,.91),D(m,z,re,1,g),Q(z,3.25,4452351,1.4),H.copy(z).addScaledVector(I,-3),D(x,z,H,.13,P.setRGB(1,.96,.61));for(let Ie=1;Ie<we.length;Ie++){let U=(1-Ie/17)**2;D(x,we[Ie-1],we[Ie],.035+.205*U,P.setRGB(.06*U,.75*U,U))}}}}return function(le,oe,we,Ie){if(W!==le){for(let U of A)U.t=0;W=le,ee.clear(),J.clear(),O=k=0,$=127}if(e.visible=!Ie,!Ie){if(we)for(let U of t)U.count=0;O+=oe;for(let U of le.mobs){if(U.hp<=0)continue;let Ge=(ee.get(U.id)??(U.age||0)*5)+oe*(U.kind==="wasp"?4.1:Math.min(17,Math.abs(U.speed||0)*1.56));ee.set(U.id,Ge%Tm),we&&ve(U,Ge)}for(let U of le.events)(U.kind==="scrap"||U.kind==="rupture"||U.kind==="sting"||U.kind==="wound"||U.kind==="blast")&&ne(U);if(se(oe,we),ue(le.rockets,we),!!we)for(let U of t)U.visible=U.count>0,U.visible&&(U.instanceMatrix.needsUpdate=U.instanceColor.needsUpdate=!0)}}}var{sin:Uf,cos:Ff,PI:gh,exp:hw,min:Of,max:Rm}=Math,Ta=(...i)=>new V(...i),Kv=`
 varying vec2 uv0;
 void main(){
   uv0=uv;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,Bf=`
 varying vec2 uv0;
 uniform float t, power;
 float band(float r,float ref,float w){
   return 1.-smoothstep(w,w+max(.003,fwidth(r)),abs(r-ref));
 }
 float noise(vec2 p){
   return fract(sin(dot(p,vec2(43.271,5.698)))*15977.242);
 }`;function Cm(i,e,t){let n=new Bt;i.add(n);function s(F,B,I=n){let N=new Un({uniforms:{t:{value:0},power:{value:0}},vertexShader:Kv,fragmentShader:B,transparent:!0,depthWrite:!1,toneMapped:!1,side:Sn,blending:tn});N.forceSinglePass=!0;let H=new ft(F,N);return H.visible=!1,I.add(H),H}function r(F,B,I){F.visible=I>.003,F.material.uniforms.t.value=B,F.material.uniforms.power.value=I}let a=new ln(2,2),o=s(a,Bf+`
   void main(){
     vec2 p=uv0*2.-1.;
     float r=length(p), a=atan(p.y,p.x);
     float s=abs(fract(a*(12./3.141593)+.5)-.5);
     float sector=smoothstep(.05,.12,abs(sin(2.*a)));
     float fine=band(r,.908,.002)*sector;
     float ticks=band(r,.876,.025)*(1.-smoothstep(.012,.077,s));
     float pointers=band(r+abs(sin(2.*a))*.48,.928,.014)*(1.-smoothstep(.09,.13,abs(sin(2.*a))));
     float inner=band(r,.165,.006)*(.6+.31*cos(6.*a+3.*t));
     float glow=(1.-smoothstep(.82,.9,r))*.056+.18*exp(-abs(r-.9)*28.);
     float scan=band(r,.82*fract(t*.76),.002)*(1.-r);
     float alpha=.63*fine+.81*ticks+pointers+inner+.46*scan+glow;
     vec3 c=mix(vec3(.148,.86,1.),vec3(1.,.46,.12),power);
     gl_FragColor=vec4(c,alpha*(.74+.36*power));
   }`);o.rotation.x=-gh/2;let c=s(a,Bf+`
   void main(){
     vec2 p=uv0*2.-1.;
     float r=length(p),a=atan(p.y,p.x);
     float dist=1.-pow(max(0.,1.-t),2.7);
     float rays=noise(vec2(floor(39.*a),.27))*.074;
     float crest=(.885+rays)*dist;
     float wall=band(r,crest,.019*(1.-t));
     float haze=exp(-max(0.,crest-r)*8.)*(1.-smoothstep(crest,crest+.037,r));
     float wake=band(r,crest*.63,.004)*.46;
     float core=exp(-7.*r)*max(0.,1.-t*3.);
     float scars=pow(abs(sin(a*46.+cos(a*7.)*6.)),24.)*.26;
     vec3 c=mix(vec3(1.,.215,.039),vec3(1.,.87,.43),wall*.76+core);
     gl_FragColor=vec4(c,(wall+wake+core+.52*haze+scars*haze)*(1.-t)*(1.-t)*power);
   }`);c.rotation.x=-gh/2;let l=new dn(.52,.085,1,20,1,!0);l.translate(0,-.5,0).rotateX(-gh/2);let h=e.jets.map(F=>s(l,Bf+`
   void main(){
     float along=1.-uv0.y;
     float a=uv0.x*6.283185;
     float flare=pow(max(.0,sin(along*29.-t*2.+.43*sin(a*3.+t*5.))),2.);
     float rim=.53+.22*sin(a*4.+t*48.+along*27.)+.24*sin(a*7.-t*23.-along*76.);
     float flicker=noise(vec2(floor(uv0.x*57.),floor((along-t*4.)*17.)));
     vec3 c=mix(vec3(1.,.18,.015),vec3(1.,.96,.68),pow(1.-along,3.)+.23*flare);
     gl_FragColor=vec4(c,(.26+.51*rim+.51*flare+.19*flicker)*pow(1.-along,.75)*power);
   }`,F)),d=new vn(new Ut(1,1,1),new Lt({transparent:!0,depthWrite:!1,blending:tn,toneMapped:!1}),184);d.instanceMatrix.setUsage(Ss),d.frustumCulled=!1,d.count=0,n.add(d);let u=Array.from({length:184},()=>({v:Ta(),p:Ta(),life:0,age:0,size:0})),f=new gt,p=new qe,_=Ta(0,0,1),m=Ta(),x=Ta(),v=Ta(),b=0,S=0,E=2,M=0,y=null,g=7321,T=15,P=()=>(g=Math.imul(1664525,g)+1013904223>>>0)/4294967296;function L(F,B,I,N){let H=u[S];S=(S+1)%u.length,H.p.copy(F),H.v.copy(B),H.life=I,H.age=0,H.size=N}return function(B,I,N,H){if(B!==y){y=B,b=0,E=2,S=0;for(let te of u)te.life=0;d.count=0,c.visible=!1}if(n.visible=!H,H){for(let te of h)te.visible=!1;return}let{p:z,drop:re}=B;b+=I,E+=I;let Y=z.dive?0:Math.min(1,(z.lift||0)+.07*Of(1,(z.y||0)*.5));for(let[te,fe]of h.entries()){if(r(fe,b,Y),!fe.visible)continue;let be=1+.078*Uf(b*51+te*2.7)+.043*Ff(b*97-te);if(fe.scale.set(1.02,1.02,(.5+7.35*Y)*be),I>0&&Y>.21){e.jets[te].getWorldPosition(m),e.jets[te].getWorldDirection(x);for(let Q=0;Q<3;Q++)v.set(7*P()-3.5,-3*P(),7*P()-3.5).addScaledVector(x,Y*(32+34*P())),L(m,v,.076+P()*.186,.024+P()*.035)}}o.visible=!!re&&z.y>.95,o.visible&&(T=re.r,r(o,b,z.dive?1:.04),o.position.set(re.x,.133,re.z),o.scale.setScalar(re.r*1.1));for(let te of B.events){if(te.kind!=="lift"&&te.kind!=="land"&&te.kind!=="slam")continue;let fe=te.kind==="slam";M=fe?1.75:te.kind==="lift"?.78:1.05,M*=Of(1.4,Rm(.5,te.power||1)),c.position.set(t.position.x,.113,t.position.z),c.scale.setScalar(fe?T*1.11:8+M*3),E=0;let be=fe?132:52;for(let Q=0;Q<be;Q++){let D=Q*(2*gh/be),A=1.63+P()*2.46,k=(8+24*P())*(fe?1.46:.82);m.set(t.position.x+A*Uf(D),.15,t.position.z+A*Ff(D)),v.set(k*Uf(D),2+P()*10*Of(M,1.5),k*Ff(D)),L(m,v,.17+P()*.54,.028+P()*.065)}}r(c,E/.81,E<.81?M:0);let X=0;for(let te of u){if(te.age>=te.life)continue;te.age+=I;let{p:fe,v:be}=te;if(be.y-=I*36,fe.addScaledVector(be,I),fe.y<.085&&(fe.y=.085,be.y=Math.abs(be.y)*.32,be.x*=.74,be.z*=.74),!N)continue;let Q=Rm(0,1-te.age/te.life),D=te.size*Q;f.position.copy(fe),f.quaternion.setFromUnitVectors(_,x.copy(be).normalize()),f.scale.set(D,D,be.length()*.037*Q),f.updateMatrix(),d.setMatrixAt(X,f.matrix),d.setColorAt(X++,p.setRGB(1.6*Q,.11*Q+.92*Q**2,.29*Q**4))}N&&(d.count=X,X&&(d.instanceMatrix.needsUpdate=!0,d.instanceColor.needsUpdate=!0))}}function Im(i){let e=new Bt,t=new Bt,n=new Bt,s=new Bt;i.add(e),e.add(t,s),t.add(n);let r=new Ft({color:4413292,roughness:.47,metalness:.71}),a=new Ft({color:1384232,roughness:.49,metalness:.65}),o=new Lt({color:6750188,toneMapped:!1}),c=(M,y)=>new Lt({color:M,opacity:y,transparent:!0,depthWrite:!1,blending:tn,toneMapped:!1,side:Sn}),l=(M,y,g,T=0,P=0,L=0)=>{let F=new ft(y,g);return M.add(F),F.position.set(T,P,L),F},h=(M,y,g,T=0)=>{let P=l(t,new ar(M-y,M,96),g,0,T,0);return P.rotation.x=-Math.PI/2,P};for(let M=0;M<3;M++)l(n,new dn(1.26,1.26,.6,10),r,0,M*.94+.6),l(n,new dn(1.1,1.1,.45,10),o,0,M*.94+.19);for(let M=0;M<4;M++){let y=M*Math.PI*.5,g=l(n,new Ut(.86,3.27,.42),a,Math.sin(y)*1.21,1.5,Math.cos(y)*1.21);g.rotation.y=y;let T=l(t,new Fs(.43,1,4),o,Math.sin(y)*10,.24,Math.cos(y)*10);T.rotation.x=-Math.PI/2,T.rotation.z=-y}let d=l(t,new dn(.24,.7,60,18,1,!0),c(2293711,.59),0,30);l(t,new dn(1.26,2.1,56,18,1,!0),c(2489821,.095),0,28),h(12,.23,c(4587500,.7),.121),h(11.58,.06,o,.125);let u=h(12,.28,c(5373930,.75),.14),f=new Un({uniforms:{pulse:{value:0},burn:{value:0},time:{value:0}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;
   uniform float pulse,burn,time;
   void main(){
      vec2 q=abs(fract(p/vec2(11.,13.))-.5);
      float d=min(q.x,q.y);
      float ridge=1.-smoothstep(.01,.26,d);
      float cuts=1.-smoothstep(.008,.024,d);
      float wave=pow(fract(p.y*.035+time*.83),6.);
      float stripe=step(.54,fract((p.x+p.y)*.38))*ridge;
      float k=pulse*(.14+cuts*.73+stripe*.42+wave*.44)+burn*(.63+ridge+wave*.72);
      gl_FragColor=vec4(1.,.12+burn*.33+cuts*.13,.028,k);
   }`,transparent:!0,toneMapped:!1,blending:tn,depthWrite:!1}),p=l(s,new ln(78,111),f,0,.122,5);p.rotation.x=-Math.PI/2;let _=230,m=new Float32Array(_*3),x=new Gt;x.setAttribute("position",new Pt(m,3));let v=new fs(x,new Hi({size:.39,color:16758087,depthWrite:!1,transparent:!0,blending:tn,toneMapped:!1}));v.frustumCulled=!1,s.add(v);let b=new vn(new Fs(1,1,7,1,!0),c(16734738,.36),84),S=new gt;b.frustumCulled=!1,s.add(b);let E=new Ci(16730134,0,47);return i.add(E),(M,y,g,T)=>{if(!g)return;let P=M.w;if(e.visible=!T,t.visible=M.phase==="salvage",s.visible=M.heatWarning>0||M.fire>0,E.intensity=0,!T){if(t.visible){let L=rt(M.retire/.97);t.position.set(M.beacon.x,0,M.beacon.z),n.rotation.y=1.6*P,n.position.set((M.b.x-M.beacon.x)*(1-L),.93+.25*Math.sin(P*3)+(1-L)*(6+28*L),(M.b.z-M.beacon.z)*(1-L)),u.scale.setScalar(.26+.74*(P%1)),u.material.opacity=.83*(1-P%1),d.material.opacity=.54+.2*Math.sin(P*6)}if(s.visible){let L=rt(M.fire*1.42),F=M.heatWarning?(.48+.2*Math.sin(P*13))*(1-.14*M.heatWarning):0;if(f.uniforms.pulse.value=F,f.uniforms.time.value=P,f.uniforms.burn.value=L,E.position.set(M.p.x,1.6,M.p.z),E.intensity=290*L+96*F,b.visible=L>0,b.visible){for(let B=0;B<84;B++){let I=L*(5+3*Math.sin(29.2*P+7.1*B));S.position.set((B%7-3)*11,I/2,.8+(Math.floor(B/7)-5)*9.2),S.scale.set(1.5,I,1.5),S.rotation.z=.18*Math.sin(P*7+B),S.updateMatrix(),b.setMatrixAt(B,S.matrix)}b.material.opacity=.43*L,b.instanceMatrix.needsUpdate=!0}for(let B=0;B<_;B++){let I=(P*(1+B%7*.1)+B*.291)%1;m[B*3]=Math.sin(B*451.4)*35+I*1.4,m[B*3+1]=I*(2+L*11),m[B*3+2]=5+Math.cos(B*35.1)*51}x.attributes.position.needsUpdate=!0}}}}var kt=i=>document.getElementById(i);function Pm({launch:i,suspend:e,sound:t,garage:n}){let s="home",r=!1,a=matchMedia("(pointer:coarse)").matches,o={f:0,l:0},c=null,l=new Set,h=new Map,d=new Set;function u(){c=null,o={l:0,f:0},kt("nub").style.transform="",l.clear(),d.clear(),h.clear();for(let g of document.querySelectorAll(".held"))g.classList.remove("held")}function f(g){s=g,u(),document.body.dataset.mode=g,document.body.classList.toggle("playing",g!=="home"&&g!=="help"),document.body.classList.toggle("paused",g==="pause"||g==="end"||g==="cargo"),kt("home").hidden=g!=="home",kt("touch").hidden=!a||g!=="play",kt("pause").hidden=g!=="play",kt("overlay").hidden=g==="home"||g==="play",kt("tools").hidden=!1,document.activeElement?.blur()}function p(g,T,P,L,F,B,I){kt("kicker").textContent=g,kt("caption").textContent=T,kt("detail").innerHTML=P,kt("primary").textContent=L,kt("secondary").textContent=B,kt("primary").onclick=F,kt("secondary").onclick=I}let _=()=>{f("play"),i(r)},m=()=>{e(!0),f("home"),i(r,!0)},x=()=>{f("play"),e(!1,r)};function v(g){g||e(!0),f(g?"help":"pause");let T=a?"\uBD80\uC2A4\uD2B8":"Space",P=a?"\uAC80\uACA9":"\uC6B0\uD074\uB9AD \uB610\uB294 E",L=a?"\uC0C1\uC2B9":"X\uB85C \uC0C1\uC2B9",F=n.mask&1?"\uB3CC\uC9C4 \uACBD\uBCF4\uAC00 \uB728\uBA74 \uC9C0\uC0C1\uC5D0\uC11C <em>"+P+"\uB97C \uAFB9 \uB20C\uB7EC</em> \uC815\uBA74 \uBC18\uACA9":"\uB3CC\uC9C4 \uACBD\uB85C\uAC00 \uACE0\uC815\uB418\uBA74 \uC606\uC73C\uB85C "+T+"\uD574 \uD68C\uD53C",B=(I,N)=>'<span class="maneuver"><strong>'+I+"</strong><span>"+N+"</span></span>";p("SECTOR 07    /    \uD669\uD63C \uC81C\uCCA0\uC18C",g?"\uC81C\uB828 \uAD6C\uC5ED \uD0C8\uD658":"\uC77C\uC2DC \uC815\uC9C0",'<span class="route">\uC138 \uCC28\uB840 \uACF5\uC138 \uBC29\uC5B4\u3000\u2192\u3000\uD30C\uC1C4\uC790 \uACA9\uD30C\u3000\u2192\u3000\uBD80\uD488 \uD68C\uC218</span>'+B("\uAE30\uB3D9",(a?"\uC67C\uCABD \uD328\uB4DC":"WASD")+"\uB85C \uC774\uB3D9\u3000\xB7\u3000"+T+"\uB85C \uAC00\uC18D")+B("\uACF5\uC911","<em>"+L+" \uC720\uC9C0</em>\u3000\xB7\u3000\uB5BC\uBA74 \uD558\uAC15\u3000\xB7\u3000"+(a?"\uAC15\uD558":"\uC6B0\uD074\uB9AD")+"\uB85C \uB0B4\uB824\uCC0D\uAE30")+B("\uC0AC\uACA9",(a?"\uBC8C\uCEE8":"\uC88C\uD074\uB9AD \uB610\uB294 Q")+"\uC73C\uB85C \uC5F0\uC0AC\u3000\xB7\u3000<em>"+(a?"":"F\uB85C ")+"\uBBF8\uC0AC\uC77C \uC77C\uC81C \uBC1C\uC0AC</em>")+B("\uB300\uAC80",P+"\uB85C \uBCA0\uAE30\u3000\xB7\u3000\uAE38\uAC8C \uBAA8\uC558\uB2E4 \uB193\uC73C\uBA74 \uAC15\uACA9")+B("\uD30C\uC1C4\uC790",F)+B("\uD68C\uC218","\uCCAD\uB85D\uC0C9 \uD45C\uC9C0\uC5D0\uC11C 12m \uC548\uC5D0 \uCC29\uC9C0 \uD6C4 \uBD80\uD488 \uD68C\uC218")+(a?"":'<small class="aux">V \uC2DC\uC810\u3000 P \uC815\uC9C0\u3000 R \uC7AC\uCD9C\uACA9\u3000 M \uC74C\uC18C\uAC70\u3000 F11 \uC804\uCCB4 \uD654\uBA74</small>'),g?"\uCD9C\uACA9\uD558\uAE30":"\uACC4\uC18D\uD558\uAE30",g?_:x,g?"\uB3CC\uC544\uAC00\uAE30":"\uACA9\uB0A9\uACE0",g?()=>f("home"):m)}let b=()=>{s==="play"?v(!1):s==="pause"&&x()};function S(g){if(s!=="play")return;f("end");let T=g.stats,P='<span class="report">'+[["\uC791\uC804 \uC2DC\uAC04",Math.floor(g.elapsed/60)+"\uBD84 "+Math.floor(g.elapsed%60)+"\uCD08"],["\uAD70\uC9D1 \uCC98\uCE58",T.kills+"\uAE30"],["\uCD5C\uACE0 \uACE0\uB3C4",Math.round(T.peak)+" m"],["\uAE09\uAC15\uD558",T.dives+"\uD68C"],["\uBC18\uACA9",T.counters+"\uD68C"],["\uC794\uC5EC \uB0B4\uAD6C\uB3C4",Math.ceil(g.p.hp)]].map(([B,I])=>"<span>"+B+"<b>"+I+"</b></span>").join("")+"</span>",L=g.phase==="pack"?"\uBC14\uB2E5\uC774 \uB2EC\uC544\uC624\uB974\uBA74 "+(a?"\uC0C1\uC2B9 \uBC84\uD2BC":"X")+"\uC744 \uAFB9 \uB204\uB974\uC138\uC694. 8m \uC704\uB85C \uC62C\uB77C\uAC00\uBA74 \uC548\uC804\uD569\uB2C8\uB2E4.":n.mask&1?"\uB3CC\uC9C4 \uACBD\uBCF4\uAC00 \uB728\uBA74 "+(a?"\uAC80\uACA9 \uBC84\uD2BC":"\uC6B0\uD074\uB9AD")+"\uC744 \uCDA9\uB3CC\uD560 \uB54C\uAE4C\uC9C0 \uB204\uB974\uC138\uC694.":"\uB3CC\uC9C4\uC744 \uC606\uC73C\uB85C \uD53C\uD55C \uB4A4 \uC804\uC9C4 \uBD80\uC2A4\uD2B8\uC640 \uAC15\uACA9\uC744 \uC5F0\uACB0\uD558\uC138\uC694.",F=()=>{f("cargo");let B=n.status().owned===3;p("SALVAGE    /    02","\uBD80\uD488 \uC801\uC7AC \uC644\uB8CC","<em>\uD30C\uC1C4 \uD53C\uC2A4\uD1A4</em>\u3000\uC624\uB978\uD314 \xB7 \uC815\uBA74 \uBC18\uACA9 \xB7 \uAC80\uACA9 \xD71.55<br><em>\uBCF5\uD569 \uC7A5\uAC11</em>\u3000\uC591\uCABD \uB2E4\uB9AC \xB7 \uB0B4\uAD6C\uB3C4 +420<br><br>"+(B?"\uB450 \uBD80\uD488\uC740 \uC774\uBBF8 \uBCF4\uC720 \uC911\uC785\uB2C8\uB2E4. \uC911\uBCF5 \uC7A5\uCC29\uB418\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.":"\uADC0\uD658\uD558\uBA74 \uC2DC\uD5D8 \uC7A5\uBE44\uAC00 \uBCF4\uC720 \uC7A5\uBE44\uB85C \uBC14\uB01D\uB2C8\uB2E4.<br>\uC124\uACC4\uB3C4 A\uC640 B\uC5D0 \uBD80\uD488\uACFC \uB3C4\uC0C9\uC744 \uB530\uB85C \uC800\uC7A5\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4."),"\uACA9\uB0A9\uACE0 \uADC0\uD658",()=>{n.dock(),m()},"\uC804\uD22C \uACB0\uACFC",()=>{f("play"),S(g)})};p(g.win?"MISSION COMPLETE":"SYSTEM OFFLINE",g.win?"\uC81C\uB828 \uAD6C\uC5ED \uD0C8\uD658":"\uAE30\uCCB4 \uB300\uD30C",P+(g.win?"\uD30C\uC1C4\uC790\uC758 \uC624\uB978\uD314 \uD53C\uC2A4\uD1A4\uACFC \uBCF5\uD569 \uC7A5\uAC11\uC744 \uD655\uBCF4\uD558\uC138\uC694.":L),g.win?"\uBD80\uD488 \uD68C\uC218":"\uB2E4\uC2DC \uCD9C\uACA9",g.win?F:_,g.win?"\uC7AC\uCD9C\uACA9":"\uACA9\uB0A9\uACE0",g.win?_:m)}kt("launch").onclick=_,kt("pause").onclick=b,kt("help").onclick=()=>v(!0),kt("mute").onclick=()=>{r=!r,kt("mute").setAttribute("aria-pressed",String(r)),t(r||s!=="play")},document.fullscreenEnabled||(kt("full").hidden=!0),kt("full").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{}};let E=g=>{l.has(g)||d.add(g),l.add(g)};addEventListener("keydown",g=>{if(g.altKey||g.metaKey||g.ctrlKey||g.repeat)return;let T=g.code;if(!((T==="Enter"||T==="Space")&&g.target.closest?.("button"))){if(T==="KeyM")return kt("mute").click();if(T==="F11"&&document.fullscreenEnabled)return g.preventDefault(),kt("full").click();if(s==="cargo"||s==="end"){T==="Enter"&&kt("primary").click(),T==="Escape"&&s==="cargo"&&kt("secondary").click(),T==="KeyR"&&s==="end"&&_();return}if(T==="KeyR")return _();if(T==="KeyP"||T==="Escape"){s==="help"?f("home"):b();return}if(T==="Enter"&&s!=="play"){s==="pause"?x():_();return}s==="play"&&(T==="Space"&&g.preventDefault(),E(T))}}),addEventListener("keyup",g=>l.delete(g.code)),addEventListener("blur",()=>{s==="play"?b():u()}),document.addEventListener("visibilitychange",()=>{document.hidden&&s==="play"&&b()}),addEventListener("contextmenu",g=>g.preventDefault()),kt("play").addEventListener("mousedown",g=>{s==="play"&&!g.sourceCapabilities?.firesTouchEvents&&E("Mouse"+g.button)}),addEventListener("mouseup",g=>l.delete("Mouse"+g.button));function M(g){if(g.pointerId!==c)return;let T=kt("stick").getBoundingClientRect(),P=g.clientX-T.left-T.width/2,L=g.clientY-T.top-T.height/2,F=T.width*.33,B=Math.max(F,Math.hypot(P,L));o.l=-P/B,o.f=-L/B,kt("nub").style.transform="translate("+P/B*F+"px,"+L/B*F+"px)"}addEventListener("pointerdown",g=>{if(g.pointerType==="touch"&&!a&&(a=!0,s==="play"&&(kt("touch").hidden=!1)),s!=="play")return;let T=g.target.closest("#touch button,#stick");if(!T)return;if(g.preventDefault(),T.setPointerCapture(g.pointerId),T.id==="stick"){c=g.pointerId,M(g);return}let P={blade:"KeyE",boost:"Space",gun:"KeyQ",lift:"KeyX",missile:"KeyF"}[T.id];T.classList.add("held"),E(P),h.set(g.pointerId,[P,T])}),addEventListener("pointermove",M);for(let g of["pointerup","pointercancel","lostpointercapture"])addEventListener(g,T=>{c===T.pointerId&&(o={f:0,l:0},c=null,kt("nub").style.transform="");let P=h.get(T.pointerId);P&&(l.delete(P[0]),P[1].classList.remove("held"),h.delete(T.pointerId))});function y(){let g=L=>l.has(L),T=L=>d.has(L),P={f:g("KeyW")-g("KeyS")+o.f,l:g("KeyA")-g("KeyD")+o.l,view:T("KeyV"),boost:g("Space"),kick:T("Space"),tap:T("KeyE")||T("Mouse2"),blade:g("KeyE")||g("Mouse2"),lift:g("KeyX")||T("KeyX"),missile:T("KeyF"),gun:g("KeyQ")||g("Mouse0")||T("Mouse0")||T("KeyQ")};return d.clear(),P}return f("home"),{read:y,finish:S,get muted(){return r},get touch(){return a},get mode(){return s}}}var Zv=(...i)=>new V(...i);function Lm(i){let e=new Map;i.traverse(t=>{if(!t.isMesh||t.isSkinnedMesh||t.children.length||Array.isArray(t.material)||t.morphTargetInfluences)return;let n=t.parent.uuid+"|"+t.material.uuid+"|"+Object.keys(t.geometry.attributes).sort().join(",")+"|"+!!t.geometry.index;e.has(n)||e.set(n,[]),e.get(n).push(t)});for(let t of e.values()){if(t.length<3)continue;let{parent:n,material:s}=t[0],r=t.map(c=>(c.updateMatrix(),c.geometry.clone().applyMatrix4(c.matrix))),a=$i(r);if(!a)continue;let o=new ft(a,s);o.name=n.name+" / "+s.name,n.remove(...t),n.add(o);for(let c of r)c.dispose()}}function Nm(i){let t=document.createElement("canvas");t.width=t.height=128;let n=t.getContext("2d"),s=n.createRadialGradient(64,64,0,64,64,64);for(let[c,l]of[[0,.92],[.2,.57],[.48,.2],[1,0]])s.addColorStop(c,"rgba(255,255,255,"+l+")");n.fillStyle=s,n.fillRect(0,0,128,128);let r=new Wi(t),a=[];function o(c,l,h,d,u,f,p,_){let m=i.getObjectByName(c);if(!m)return;let x=new fi({map:r,color:p,opacity:_,transparent:!0,blending:tn,depthWrite:!1,toneMapped:!1}),v=new Ri(x);v.position.copy(m.worldToLocal(Zv(l,h,d))),v.scale.set(u,f,1),m.add(v),a.push(v)}o("Waist",0,9.44,1.94,2.85,2.85,1821183,.5),o("Waist",0,8.33,-2.43,1.5,.98,1821183,.38),o("Head",0,11.73,1.13,1.48,.5,16741131,.64);for(let c=0;c<16;c++){let l=c/15;o("ElbowR",-3.86-1.74*l,4.88-3.46*l,1.61+1.58*l,1.54,1.43,16734983,.22)}o("ElbowL",4,4.94,2.67,1.33,1.28,16738576,.52);for(let[c,l]of[["JetL",1],["JetR",-1]])o(c,2.4*l,12.62,-1.67,2.4,2.4,16741909,.46);return a}function Dm(i){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d"),n=7491,s=()=>(n=Math.imul(16807,n)>>>0)/4294967296,r=t.createImageData(512,512);for(let o=0;o<r.data.length;o+=4){let c=156+(s()-.5)*110;r.data.set([c,c,c,255],o)}t.putImageData(r,0,0);for(let o=0;o<1700;o++){let c=s()*512,l=s()*512,h=s()*Math.PI*2,d=o<140?s()*45:s()*5;t.strokeStyle=s()>.43?"#100d0a9b":"#ffffff9a",t.lineWidth=1+s(),t.beginPath(),t.moveTo(c,l),t.lineTo(c+Math.cos(h)*d,l+Math.sin(h)*d),t.stroke()}let a=new Wi(e);a.wrapS=a.wrapT=hi;for(let o of i)!o.isMeshStandardMaterial||o.map||(/amber/.test(o.name)&&(o.emissive.setRGB(1,.129,.003),o.emissiveIntensity=2.6,o.color.setRGB(.45,.038,.003)),/cyan/.test(o.name)&&(o.emissive.setRGB(.007,.68,1),o.emissiveIntensity=1.65,o.color.setRGB(.003,.27,.42)),/orange|ice|ember|ash|paint/.test(o.name)&&(o.roughness=Math.max(.37,o.roughness)),o.onBeforeCompile=c=>{c.uniforms.finish={value:a},c.vertexShader=`varying vec3 rigidPosition;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
rigidPosition=position;`),c.fragmentShader=`varying vec3 rigidPosition; uniform sampler2D finish;
`+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          vec2 uvw=vec2(rigidPosition.x+.571*rigidPosition.z,rigidPosition.y+.71*rigidPosition.z);
          float grain=texture2D(finish,uvw*.28).r-.61;
          float patina=texture2D(finish,uvw*.057).r-.61;
          float wear=grain*.55+patina*.32;
          diffuseColor.rgb *= clamp(.96+wear,.34,1.3);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
          roughnessFactor=clamp(roughnessFactor+.29*wear,.12,.98);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          totalEmissiveRadiance*=max(.22,1.+grain*2.5+patina*1.8);`)})}var Bm=(...i)=>new V(...i),Jv=Bm(0,-1,0),{PI:Sr,sin:Um,cos:Fm}=Math,Vs=2108474,br=923426,Hs=6452100,zf=12176604,Aa=15904309,jv=16737305,Om=15987177;function Xo(i,e,t){let n=[];function s(l,h,d,u,f,p=0,_=0,m=0){let x=l.index?l.toNonIndexed():l;x!==l&&l.dispose(),x.deleteAttribute("uv"),x.rotateZ(m).rotateX(p).rotateY(_).translate(d,u,f);let v=new qe(h),b=x.attributes.position.count,S=new Pt(new Float32Array(b*3),3);for(let E=0;E<b;E++)S.setXYZ(E,v.r,v.g,v.b);x.setAttribute("color",S),n.push(x)}function r(l,h,d,u,f,p,_,m,x=0){let v=f*.5,b=p*.5,S=Math.min(m,v*.97,b*.97),E=new Xi;E.moveTo(-v+S,-b);for(let[y,g]of[[v-S,-b],[v,-b+S],[v,b-S],[v-S,b],[-v+S,b],[-v,b-S],[-v,-b+S]])E.lineTo(y,g);E.closePath();let M=new ps(E,{depth:_,bevelEnabled:!0,bevelSize:.022,bevelThickness:.018,bevelSegments:1});s(M.translate(0,0,-_*.5),l,h,d,u,0,x)}function a(l,h,d,u,f,p,_,m=0,x=0,v=0){s(new Ut(f,p,_),l,h,d,u,m,x,v)}function o(l,h,d,u,f,p,_=16,m=0,x=0){s(new dn(f,f,p,_),l,h,d,u,m,0,x)}function c(){let l=new ft($i(n),t);l.name=e,l.castShadow=l.receiveShadow=!t.isMeshBasicMaterial,i.add(l);for(let h of n)h.dispose();return l}return{box:a,plate:r,shaft:o,finishPart:c}}function zm(i,e,t){let n=new Bt;return n.name=t,n.quaternion.setFromUnitVectors(Jv,e.clone().normalize()),i.add(n),n}function $v(i,e,t){let n=zm(i,Bm(-.38,-1.75,.92),"CR-7 / Breaker"),s=Xo(n,"Hydraulic cylinder",e),r=Xo(n,"Pressure indicators",t),a=Xo(n,"Impact carriage",e),o=-1.11,c=.07;for(let l of[-.53,-1.47])s.plate(Vs,-.73,l,c,1.13,.49,.71,.095),s.plate(Hs,-.83,l,c,1.01,.25,.84,.08);s.shaft(br,o,-.59,c,.474,1.98,12),s.shaft(jv,o,-.48,c,.513,1.21,12),s.shaft(Hs,o,-1.25,c,.505,.51);for(let l of[.28,.05,-1.05,-1.5])s.shaft(Aa,o,l,c,.551,.12,12);s.shaft(Vs,o,.435,c,.397,.192),s.shaft(zf,o,.55,c,.275,.09),s.shaft(br,o,.609,c,.18,.049,8);for(let l=0;l<8;l++){let h=l*Sr/4;s.box(Vs,o+.504*Um(h),-.503,c+.504*Fm(h),.191,.946,.101,0,h),r.box(16777215,o+.56*Um(h),-.5,c+.56*Fm(h),.079,.674,.027,0,h)}for(let l of[-1.22,-1.35])r.shaft(16777215,o,l,c,.518,.054);s.shaft(br,o,-1.638,c,.442,.149),a.shaft(zf,o,-1.71,c,.304,1.23),a.shaft(Vs,o,-2.279,c,.411,.301,12),a.shaft(Aa,o,-2.186,c,.445,.116,12),a.shaft(br,o,-2.47,c,.47,.137,12),a.shaft(Hs,o,-2.57,c,.359,.105,8);for(let l of[-1,1])s.shaft(Hs,o,-1.86,c+.367*l,.069,.614,8),s.shaft(Aa,o,-1.742,c+.367*l,.115,.312,8);return s.finishPart(),r.finishPart(),{sleeve:n,carriage:a.finishPart()}}function Qv(i,e,t,n,s){let r=zm(i,e.position,"CR-7 / Layered greave"),a=Xo(r,"Composite shield",n),o=Xo(r,"Brake lamp",s),c=.119*t;a.plate(br,c,-1.131,.734,1.835,1.515,.419,.313),a.plate(Hs,c,-1.169,.935,1.752,1.373,.206,.283),a.plate(Vs,c,-1.169,1.06,1.639,1.266,.125,.21);for(let l=0;l<3;l++){let h=-.787-l*.367,d=1.42-.1*l;a.plate(l===0?Aa:Om,c,h,1.15,d,.27,.14,.08);for(let u of[-1,1])a.shaft(Vs,c+u*(d*.5-.135),h,1.232,.05,.052,6,Sr/2)}a.plate(Vs,t*.967,-1.017,-.04,1.742,1.84,.423,.25,t*Sr/2),a.plate(Hs,t*1.197,-1.041,-.016,1.636,1.68,.12,.24,t*Sr/2),a.plate(Om,t*1.292,-.955,-.015,1.496,1.39,.125,.206,t*Sr/2),a.plate(br,t*1.376,-1.002,-.084,1.03,.754,.075,.11,t*Sr/2);for(let l=0;l<3;l++)a.box(Aa,t*1.431,-1,-.345+l*.262,.054,.56,.13,-.41);a.plate(Vs,c,-1.042,-.887,1.766,1.406,.41,.24),a.plate(Hs,c,-1.039,-1.079,1.627,1.293,.165,.2),a.plate(Aa,c,-1.026,-1.182,1.547,1.135,.117,.187),a.plate(br,c,-1.043,-1.261,1.295,.776,.063,.106);for(let l of[-.889,-1.162])a.box(Hs,c,l-.045,-1.299,1.102,.154,.115,.15),o.box(16777215,c,l+.034,-1.351,.99,.068,.035);for(let l of[-1,1])a.shaft(zf,c+.693*l,-1.016,-1.234,.059,.088,6,Sr/2);return a.finishPart(),o.finishPart(),r}function km(i){let e=f=>i.getObjectByName(f),t=new Ft({vertexColors:!0,metalness:.57,roughness:.315}),n=new Lt({vertexColors:!0,color:6748671,toneMapped:!1}),s=n.clone(),{sleeve:r,carriage:a}=$v(e("ElbowR"),t,n),o=[],c=new Map;for(let[f,p]of[["R",-1],["L",1]])o.push(Qv(e("Knee"+f),e("Ankle"+f),p,t,s)),e("Pauldron"+f).traverse(_=>{if(!_.isMesh||!/orange|ember|paint/.test(_.material.name))return;let m=_.material;if(!c.has(m)){let x=m.clone();x.onBeforeCompile=m.onBeforeCompile,c.set(m,x)}_.material=c.get(m)});let l=[null,247493,15003124,15606838],h=0;function d(f,p){r.visible=!!(f&1);for(let _ of o)_.visible=!!(f&2);for(let[_,m]of c)m.color.copy(_.color),/paint/.test(_.name)?p===2&&m.color.setHex(1583158):l[p]&&(m.color.setHex(l[p]),/ember/.test(_.name)&&m.color.multiplyScalar(.46));h=a.position.y=0}function u(f,p){let _=f.p.load||0;if(r.visible){h*=Math.exp(-13*p);for(let m of f.events)m.kind==="counter"&&(h=1),m.kind==="strike"&&(h=Math.max(h,.53));a.position.y=.336*_-.386*h,n.color.setRGB(.073+.927*Math.max(_,h),.927-.35*_,1-.92*_)}if(o[0].visible){let m=Math.min(1,f.p.brake||0);s.color.setRGB(.036+.964*m,.935-.56*m,1-.948*m)}}return d(0,0),{apply:d,tick:u}}var cn=i=>document.getElementById(i),Vm="vanguard.foundry.refit.v1",Gm=i=>Number.isInteger(i)&&i>=0&&i<=3,eM=()=>({owned:0,index:0,plans:[{mask:3,paint:0},{mask:0,paint:2}]});function Hm(){if(cn("saveWarning"))return;let i=document.createElement("aside");i.id="saveWarning",i.setAttribute("role","alert"),i.textContent="\uBE0C\uB77C\uC6B0\uC800 \uC800\uC7A5\uC774 \uC81C\uD55C\uB418\uC5B4 \uC774\uBC88 \uCC3D\uC5D0\uC11C\uB9CC \uC720\uC9C0\uB429\uB2C8\uB2E4.",document.body.appendChild(i)}function tM(){try{let i=JSON.parse(localStorage.getItem(Vm));if(i&&[0,3].includes(i.owned)&&[0,1].includes(i.index)&&(i.owned||!i.index)&&Array.isArray(i.plans)&&i.plans.length===2&&i.plans.every(e=>e&&Gm(e.mask)&&Gm(e.paint)))return i}catch(i){i.name!=="SyntaxError"&&Hm()}return eM()}function Wm(i,e){let t=tM(),n=()=>t.plans[t.index],s=0,r=0,a=null,o=matchMedia("(pointer:coarse)").matches;function c(l=!0){let{mask:h,paint:d}=n(),u=Ma(h);if(l)try{localStorage.setItem(Vm,JSON.stringify(t))}catch{Hm()}cn("mass").textContent=u.mass,cn("health").textContent=u.p.maxHp.toLocaleString("en-US"),cn("output").textContent=h&1?155:100,cn("stock").hidden=!!t.owned,cn("stock").textContent=h?"\uC2DC\uD5D8 \uC7A5\uBE44":"\uAE30\uBCF8 \uAE30\uCCB4",cn("prints").hidden=!t.owned,cn("launchText").textContent=h?"\uAC1C\uC870 \uAE30\uCCB4 \uCD9C\uACA9":"\uAE30\uBCF8\uD615 \uCD9C\uACA9",cn("preset").textContent=h===3?"\uAE30\uBCF8\uD615\uC73C\uB85C \uC804\uD658":"\uBAA8\uB450 \uC7A5\uCC29";for(let[f,p]of[["piston",1],["armor",2]]){let _=cn(f),m=!!(h&p);_.setAttribute("aria-pressed",m),_.querySelector(".switch").textContent=m?"\uC7A5\uCC29":"\uD574\uC81C"}for(let f=0;f<4;f++)cn("paint"+f).setAttribute("aria-pressed",f===d);for(let f=0;f<2;f++)cn("slot"+f).setAttribute("aria-pressed",f===t.index);cn("tip").textContent=o?"\uC0C1\uC2B9\uC744 \uAFB9 \uB204\uB978 \uB4A4 \uACF5\uC911\uC5D0\uC11C \uAC80\uACA9\uC73C\uB85C \uB0B4\uB824\uCC0D\uC73C\uC138\uC694. \uBBF8\uC0AC\uC77C\uB85C \uC5EC\uB7EC \uC801\uC744 \uB3D9\uC2DC\uC5D0 \uB178\uB9B4 \uC218 \uC788\uC5B4\uC694.":"X\uB97C \uAFB9 \uB20C\uB7EC \uC0C1\uC2B9\uD558\uACE0 \uC6B0\uD074\uB9AD\uC73C\uB85C \uB0B4\uB824\uCC0D\uC73C\uC138\uC694. F\uB85C \uBBF8\uC0AC\uC77C\uC744 \uC77C\uC81C \uBC1C\uC0AC\uD569\uB2C8\uB2E4.",i(h,d,l)}cn("piston").onclick=()=>{n().mask^=1,c()},cn("armor").onclick=()=>{n().mask^=2,c()},cn("preset").onclick=()=>{n().mask=n().mask===3?0:3,c()};for(let l=0;l<4;l++)cn("paint"+l).onclick=()=>{n().paint=l,c()};for(let l=0;l<2;l++)cn("slot"+l).onclick=()=>{t.owned&&(t.index=l,c())};return cn("turnLeft").onclick=()=>s-=Math.PI/4,cn("turnRight").onclick=()=>s+=Math.PI/4,cn("front").onclick=()=>s=0,e.addEventListener("pointerdown",l=>{document.body.dataset.mode!=="home"||a!==null||(r=l.clientX,a=l.pointerId,e.setPointerCapture(a))}),e.addEventListener("pointermove",l=>{l.pointerId===a&&(s+=(l.clientX-r)*.009,r=l.clientX)}),e.addEventListener("lostpointercapture",()=>a=null),c(!1),{get mask(){return n().mask},get angle(){return s},status(){return{paint:n().paint,owned:t.owned,slot:t.index}},dock(){t.owned===0&&(t.owned=3,t.index=0,t.plans[1]={mask:n().mask===0?3:0,paint:2}),s=0,c()}}}var ii="#eaf5ff",gn="#7cebec",On="#ffb46c",es="#ff7851",si="#fff",nM={jackal:"\uC7AC\uCE7C",buster:"\uBC84\uC2A4\uD130",wasp:"\uC640\uC2A4\uD504"},xh=i=>String(i).padStart(2,"0"),iM=i=>xh(Math.floor(i/60))+" : "+xh(Math.floor(i%60));function Xm(i,e){let t=i.getContext("2d"),n=document.getElementById("volley"),s=document.getElementById("missile"),r=document.getElementById("bladeAction");function a(u,f,p,_,m=ii,x="left",v=700,b=0,S=2048){t.font=v+" "+_+'px "Segoe UI","Malgun Gothic",sans-serif',t.textAlign=x,t.fillStyle=m,t.letterSpacing=b+"px",t.fillText(u,f,p,S),t.letterSpacing="0px"}function o(u,f,p,_,m,x){t.strokeStyle=x,t.lineWidth=m,t.beginPath(),t.moveTo(u,f),t.lineTo(p,_),t.stroke()}function c(u,f,p,_,m){t.fillStyle=m,t.fillRect(u,f,p,_)}function l(u,f,p,_,m,x,v=1){c(u-1,f-1,p+2,_+2,"#090f17bf");let b=p/v,S=v>1?1.5:0;for(let E=0;E<v;E++)c(u+E*b,f,b-S,_,"#68778d66"),c(u+E*b,f,(b-S)*rt(m*v-E),_,x)}function h(u,f,p,_,m="#07121ddb"){let x=t.createLinearGradient(u-p/2,0,u+p/2,0);x.addColorStop(0,"#080e1500"),x.addColorStop(.22,m),x.addColorStop(.78,m),x.addColorStop(1,"#080e1500"),c(u-p/2,f,p,_,x)}function d(u,f){let p=u.missileCd>0||!u.locks,_=u.missileCd>0?Math.ceil(u.missileCd)+"s":"\xD7"+u.locks,m=f?"\uAC15\uD558":"\uAC80\uACA9";r.textContent!==m&&(r.textContent=m),n.textContent!==_&&(n.textContent=_),s.dataset.busy!==String(+p)&&(s.dataset.busy=String(+p))}return function(f,p,_,m=!1){let{b:x,p:v,w:b,t:S,ending:E,win:M,lost:y,target:g}=f,T=f.phase==="pack",P=f.phase==="boss",L=f.phase==="salvage",F=900,B=i.width/i.height*F,I=i.height/F,N=B/2,H=B<=1120,z=B<=900,re=m||H,Y=m&&!H,X=z?15:Y?26:20,te=v.y>=3||v.dive,fe=g?jt(v,g):0;m&&d(f,te),t.setTransform(I,0,0,I,0,0),t.clearRect(0,0,B,F);let be=t.createLinearGradient(0,0,0,900);if(be.addColorStop(0,"#040a17a6"),be.addColorStop(.22,"#04081000"),be.addColorStop(.72,"#04081000"),be.addColorStop(1,"#02060ede"),c(0,0,B,F,be),v.hit>.01&&c(0,0,B,F,"rgba(230,44,9,"+v.hit*.42+")"),S<.42){t.save(),t.globalAlpha=mn(b/.36)*(1-mn((S+.46)/.87));let D=e?235:706;h(N,D-81,Math.min(B,656),117),a("SECTOR 07    /    ASCENSION",N,D-43,X*.81,On,"center",800,2.5),a("\uD669\uD63C \uC81C\uCCA0\uC18C",N,D+9,X*1.88,si,"center",900,2),t.restore()}let Q=mn((S+.15)/.5);if(Q>0){if(t.save(),t.globalAlpha=Q,t.shadowColor="#020614",t.shadowBlur=5,!H){a("07",48,64,28,On,"left",900),o(93,40,84,65,2,"#c2d0d895"),a("\uD669\uD63C \uC81C\uCCA0\uC18C",109,63,23,si,"left",750),a(M?"\uC791\uC804 \uC644\uB8CC":T?"\uC81C\uB828 \uAD6C\uC5ED \uBC29\uC5B4":L?"\uBD80\uD488 \uD68C\uC218":"\uD30C\uC1C4\uC790 \uACA9\uD30C",49,95,Y?23:17,M?gn:ii,"left",600,1);let $=B-(e?Y?168:111:46);a(iM(f.elapsed),$,62,X+2,si,"right",700,2),a("\uACA9\uD30C   "+xh(f.stats.kills),$,92,Y?22:16,On,"right",800,1)}t.save(),t.globalAlpha*=1-mn(E/.63);let D=z?Math.min(B*.57,328):Math.min(410,B*.33),A=($,ee,J=X,Me=si,ie=1.5,ne=B*.85)=>a($,N,ee,J,Me,"center",800,ie,ne);if(T?(A("\uACF5\uC138  "+xh(f.wave)+"  /  03     \xB7     \uC794\uC5EC  "+f.remaining+"\uAE30",55,X,si,1,B*.63),l(N-D/2,71,D,6,f.remaining/f.waveTotal,On,f.waveTotal)):P?(A(x.angry?"\uD30C\uC1C4\uC790  /  \uACFC\uC5F4":"\uD30C\uC1C4\uC790",55,X+1,si,3),l(N-D/2,70,D,7,x.hp/Vo,x.stun>.5?On:es,8),l(N-D/2,81,D,3,x.expose?x.expose/3.3:x.armor,x.expose?On:"#ccd7eb",4)):L&&(A("\uBD80\uD488 \uD68C\uC218    /    "+Math.ceil(fe)+" m",54,X,gn,2,B*.62),l(N-D/2,71,D,5,1-rt((fe-12)/55),gn)),f.heatWarning>0){let $=v.y>=8,ee=$?gn:"#ffbb85",J=133,Me=Math.min(B*.84,X*22);h(N,J-X*1.3,Me*1.4,X*2,$?"#03252ceb":"#501508eb"),A("\uBC14\uB2E5 \uACFC\uC5F4   \xB7   "+($?"8m \uC774\uC0C1 \uC720\uC9C0":(m?"\uC0C1\uC2B9 \uAFB9":"X \uAFB9")+"   8m \uC774\uC0C1")+"   "+f.heatWarning.toFixed(1)+"\uCD08",J,X,ee,.4,Me),l(N-Me/2,J+X*.6,Me,3,f.heatWarning/3.6,ee)}else if(P&&x.phase==="wind"){let $=Math.sin(S*14)*.12+.88;t.save(),t.globalAlpha*=$;let ee=v.heavy&&v.slash>=0&&v.load>=1,J=v.y>=18?"\uACE0\uB3C4 \uC720\uC9C0":te?"\uC0C1\uC2B9 \uC720\uC9C0":f.mask&1?ee?"\uBC18\uACA9 \uC900\uBE44":m?"\uAC80\uACA9 \uAFB9":"\uC6B0\uD074\uB9AD \uAFB9":"\uCE21\uBA74 \uD68C\uD53C",Me=X*12.4;c(N-Me/2,101,Me,1.98*X,"#441406e6"),A("\uB3CC\uC9C4   /   "+J,101+1.32*X,X,x.age<x.lockAt?"#ffbb80":si,1.2),l(N-Me/2,101+1.98*X,Me,3,x.age/x.windTime,es),t.restore()}else if(f.titleTime>0&&f.title){t.save(),t.globalAlpha*=mn(f.titleTime*3.5);let $=144-Math.max(0,.43-f.titleTime)*23;h(N,$-1.43*X,Math.min(694,B),X*2.12),A(f.title,$,X*1.27,L?gn:si,2.1,B*.76),t.restore()}else L?A(fe<=12?"\uC0C1\uC2B9\uC744 \uBA48\uCD94\uACE0 \uCC29\uC9C0\uD558\uC138\uC694":"\uCCAD\uB85D\uC0C9 \uD45C\uC9C0 12m \uC548\uC73C\uB85C \uC774\uB3D9",116,X*.93,gn,1):P&&(x.stun>.35||x.expose>0)?A(x.expose>0?"\uC57D\uC810 \uB178\uCD9C":fe>19?"\uC811\uADFC \uD6C4 \uAC80\uACA9":"\uC7A5\uAC11 \uAC1C\uBC29",119,X*.94,On,2):T&&f.locks>=4&&f.missileCd<=0&&e&&A(f.locks+"\uAE30 \uD3EC\uCC29    "+(m?"\uBBF8\uC0AC\uC77C":"[ F ] \uBBF8\uC0AC\uC77C")+" \uBC1C\uC0AC",115,X*.92,gn,1);if(f.labelAge>0&&f.banner){t.save();let $=/회피|상승|회수/.test(f.banner)?gn:On;t.globalAlpha*=mn(f.labelAge*4);let ee=(z?180:209)-Math.max(0,.65-f.labelAge)*17,J=f.lastDmg>0&&["\uAC15\uACA9","\uAC80\uACA9","\uD53C\uC2A4\uD1A4 \uBC18\uACA9","\uC57D\uC810 \uD0C0\uACA9","\uAE09\uAC15\uD558"].includes(f.banner),Me=f.banner+(J?"   "+Math.round(f.lastDmg):"");h(N,ee-X*1.18,Math.min(B,X*22),X*1.66),A(Me,ee,X*1.04,$,.9),t.restore()}if(g&&(!T||g.kind)&&p&&Number.isFinite(p.x+p.y)){let $=(p.x*.5+.5)*B,ee=(.5-p.y*.5)*900,J=g.hit||0,Me=T&&g.wind>.5,ie=L?gn:J>.075?On:Me?es:ii,ne=L?"\uD68C\uC218":T?nM[g.kind]:"",se=L?fe:Math.hypot(fe,f.aimY-v.y-7),ve=Math.round(se)+" m";if(p.z<1&&$>36&&$<B-36&&ee>106&&ee<(re&&H?536:740)){let ue=14+J*42;for(let le of[-1,1]){o($+ue*le,ee-8,$+ue*le,ee+8,1.8,ie);for(let oe of[-1,1])o($+ue*le,ee+8*oe,$+(ue-5)*le,ee+13*oe,1.8,ie)}if(J>.05)for(let le of[-1,1])for(let oe of[-1,1])o($+le*4,ee+oe*4,$+le*11,ee+oe*11,2,On);else c($-1.5,ee-1.5,3,3,ie);T&&g.maxHp>0&&l($-23,ee-26,46,3,g.hp/g.maxHp,Me?es:On);let q=(ne?ne+"   ":"")+ve;a(q,rt($,X*2.8,B-X*2.8),ee+21+X*.8,X*.81,Me?"#ffb586":L?gn:si,"center",700)}else{let ue=p.z>1?-1:1,q=($-N)*ue,le=(ee-450)*ue,oe=Math.atan2(le,q),we=Math.min((N-38)/Math.max(.01,Math.abs(q)),(H?166:212)/Math.max(.01,Math.abs(le))),Ie=N+q*we,U=450+le*we;t.save(),t.translate(Ie,U),t.rotate(oe),o(-5,-8,4,0,3,ie),o(4,0,-5,8,3,ie),t.restore(),a(ve,rt(Ie,42,B-42),U-17,X*.81,ie,"center",750)}}if(te||f.heatWarning>0){let $=B-(z?13:43),ee=z?391:403,J=z?4.1:5.4,Me=v.y<8&&f.heatWarning>0?On:gn,ie=ee+(18-rt(v.y,0,36))*J;for(let se=0;se<=36;se+=2){let ve=ee+(18-se)*J;o($-(se%10===0?15:7),ve,$,ve,1.5,se===8&&f.heatWarning>0?On:"#deebf891")}let ne=X*3.9;c($-ne,ie-X*.93,ne,X*1.53,"#06131ed4"),c($-2,ie-X*.93,2,X*1.53,Me),a(Math.floor(v.y)+" m",$-7,ie+X*.2,X*.96,Me,"right",800),a("\uACE0\uB3C4",$,ee-J*18-12,X*.7,ii,"right")}let k=v.load>0&&v.slash>=0&&v.slash<.5,O=z?561:H?533:Y?674:688;if(k){let $=v.heavy?"#ffdb93":"#ff9756",ee=z?147:226;l(N-ee/2,O,ee,7,v.load,$);let J=P&&f.mask&1&&(x.phase==="wind"||x.phase==="charge");A(v.heavy?J?"\uBC18\uACA9 \uB300\uAE30  \xB7  \uACC4\uC18D \uB204\uB974\uAE30":"\uAC15\uACA9 \uC900\uBE44  \xB7  \uB193\uAE30":"\uAC15\uACA9 \uCDA9\uC804",O-13,X,$,1)}else if(te&&e&&f.heatWarning<=0&&!L){let $=v.dive?"\uAE09\uAC15\uD558":m?"\uAC15\uD558\uB85C \uB0B4\uB824\uCC0D\uAE30":"\uC6B0\uD074\uB9AD   \xB7   \uB0B4\uB824\uCC0D\uAE30";h(N,O-X*1.2,Math.min(X*18,B),X*1.65),A($,O,X*.92,v.dive?On:gn,1.3)}t.restore();let W=v.hp/v.maxHp<.3?es:si;if(re){let $=z?609:H?589:825,ee=z?Math.min(160,B*.38):H?215:Math.min(274,(B-805)*.44),J=z?12:21,Me=z?14:H?18:24;a("HP   "+Math.ceil(v.hp),N-J-ee,$-13,Me,W);let ie=Math.round(Math.hypot(v.ux,v.uz,v.vy)*3.6);a(v.over?"\uBC8C\uCEE8 \uACFC\uC5F4":ie+" KM/H",N+J+ee,$-13,Me,v.over?es:ii,"right"),l(N-J-ee,$,ee,z?5:8,v.hp/v.maxHp,W,5),l(N-J-ee,$+13,ee,5,v.energy,gn,3),l(N+J,$,ee,z?5:8,1-v.heat,v.over?es:On,5),l(N+J,$+13,ee,5,1-v.cd/1.12,gn),!m&&e&&A("X \uC0C1\uC2B9\u3000\uC6B0\uD074\uB9AD \uAC15\uD558\u3000F \uBBF8\uC0AC\uC77C\u3000P \uC815\uC9C0",847,X*.88,ii,0)}else{a("VANGUARD",51,792,21,ii,"left",900,1.7),a("02",205,792,21,On,"left",800),a(String(Math.ceil(v.hp)),347,793,22,W,"right",800),t.shadowBlur=0,l(51,807,298,9,v.hp/v.maxHp,W,10),l(51,825,218,5,v.energy,gn,3),a("BOOST",281,833,12,v.cd>0?"#adc0cd":gn,"left",700,1);let J=Math.round(Math.hypot(v.ux,v.uz,v.vy)*3.6);a(("00"+J).slice(-3),B-49,756,37,J>65?gn:ii,"right",750),a("KM/H",B-128,754,13,ii,"right",750,1);let Me=f.missileCd>0;a(Me?"\uC7AC\uC7A5\uC804  "+f.missileCd.toFixed(1)+" s":"\uBBF8\uC0AC\uC77C  \xD7"+f.locks,B-222,793,18,Me?"#bdcada":gn,"right"),l(B-347,807,125,5,Me?1-f.missileCd/10:f.locks/10,Me?ii:gn,10),a(v.over?"\uACFC\uC5F4 \uACBD\uACE0":"\uBC8C\uCEE8 \uCE90\uB17C",B-49,793,18,v.over?es:ii,"right"),l(B-179,807,130,5,1-v.heat,v.heat<.72?ii:es,10),e?a("WASD \uC774\uB3D9\u3000 SPACE \uBD80\uC2A4\uD2B8\u3000 X \uC0C1\uC2B9\u3000 \uC88C\uD074\uB9AD \uBC8C\uCEE8\u3000 \uC6B0\uD074\uB9AD \uAC80\uACA9 / \uAE09\uAC15\uD558\u3000 F \uBBF8\uC0AC\uC77C\u3000 P \uC815\uC9C0",N,866,16,"#e4edf4","center",600):a("VG\u201302    /    ASCENSION",B-48,838,12,"#c0d0d9","right",600,2.2)}t.restore()}if((M||y)&&E>.66&&(!e||E<1.95)){t.save(),t.globalAlpha=mn((E-.66)/.51);let D=219;h(N,D-68,Math.min(980,B),124),a(M?"MISSION  COMPLETE":"SYSTEM  OFFLINE",N,D-25,15,M?gn:es,"center",750,4),a(M?"\uC81C\uB828 \uAD6C\uC5ED \uD0C8\uD658":"\uAE30\uCCB4 \uB300\uD30C",N,D+26,z?26:36,si,"center",850,3),e&&!re&&a(M?"\uD68C\uC218 \uBD80\uD488 \uD655\uC778 \uC911":"R   \uB2E4\uC2DC \uCD9C\uACA9",N,D+92,18,si,"center",750),t.restore()}_&&(c(0,0,B,F,"#020714ae"),a("\uC77C\uC2DC \uC815\uC9C0",N,439,41,si,"center"),a("P   \uACC4\uC18D",N,493,20,ii,"center"))}}var At=(...i)=>new V(...i);function qm(i,e,t,n){let s=(Z,ge,Ce=i)=>{let ae=new ft(Z,ge);return Ce.add(ae),ae},r=document.createElement("canvas");r.width=r.height=128;let a=r.getContext("2d"),o=a.createRadialGradient(64,64,0,64,64,64);for(let[Z,ge]of[[0,1],[.12,.88],[.34,.32],[.57,.1],[1,0]])o.addColorStop(Z,"rgba(255,255,255,"+ge+")");a.fillStyle=o,a.fillRect(0,0,128,128);let c=new Wi(r),l=(Z,ge={})=>new Lt({color:Z,transparent:!0,blending:tn,toneMapped:!1,depthWrite:!1,...ge});function h(Z,ge){let Ce=new Ri(new fi({map:c,color:ge,transparent:!0,toneMapped:!1,depthWrite:!1,blending:tn}));return Ce.renderOrder=4,Z.add(Ce),Ce}function d(Z,ge){let Ce=new Ci(Z,0,ge,2);return i.add(Ce),Ce}let u=16734731,f=16757568,p=e.jets.map(Z=>{let ge=h(Z,u),Ce=h(Z,16764528);ge.position.z=.24,Ce.position.z=.18;let ae=[0,1].map(Oe=>{let $e=new Fs(.55-Oe*.18,1,20,1,!0);return $e.rotateX(Math.PI*.5),$e.translate(0,0,.5),s($e,l(Oe?16773051:u,{side:Sn}),Z)});return{a:ge,b:Ce,trails:ae}}),_=h(e.muzzle,f),m=d(u,12),x=d(u,8),v=d(u,19),b=d(u,42),S=Array.from({length:8},()=>h(i,u)),E=h(i,f),M=At(.9,0,.45),y=0,g=0,T=0,P=!1;function L(Z,ge,Ce,ae){let Oe=rt(Z.dive?1:Z.load||0),$e=Z.heavy&&Z.slash>=0?1-rt((Z.slash-.48)*4):0;g=Math.max(Oe,$e,g*Math.exp(-ae*12)),Oe>=.995&&!P&&(P=!0,T=1),Oe<.12&&(P=!1),T*=Math.exp(-ae*8);let ht=g>.024,sn=.9+Math.sin(y*20)*.086;if(x.intensity=18+30*(Z.slash>0?1:0)+g*sn*137+T*96,x.color.setRGB(1,.102+.24*g,.006+g*.021),x.position.copy(Ce).lerp(ge,.35),E.visible=ht,!ht){for(let St of S)St.visible=!1;return}let Ht=M.clone().applyQuaternion(e.tip.parent.getWorldQuaternion(new Kt)),Xt=At();for(let St=0;St<S.length;St++){let Et=S[St],Nt=.16+.8*St/(S.length-1),qt=rt((g-Nt*.62)*2.65);if(Et.visible=qt>0,!Et.visible)continue;let Ae=Math.exp(-25*(y*2.81%1-Nt)**2);Et.position.copy(ge).lerp(Ce,Nt).addScaledVector(Ht,.43*(1-Nt)),Et.scale.setScalar(1.09+qt*(1.14+sn*.54+Ae*.39)+T*1.9),Et.material.color.setRGB(1,.094+.2*g+.1*Ae,.009),Et.material.opacity=(.42+.21*Ae)*qt}if(E.position.copy(Ce),E.scale.setScalar(3.2*sn+2.9*T),E.material.opacity=1.14*rt((g-.62)*2.63),ae>0&&J()<.86*g){let St=.18+J()*.79;Xt.copy(ge).lerp(Ce,St);let Et=At(J()-.5,J()-.5,J()-.5).normalize().multiplyScalar(1.15+J()*1.41);Me(Xt.clone().add(Et),Et.multiplyScalar(-7.7),.127,.046,.021,0,1.9)}}let F=[],B=14,I=new Gt,N=new Float32Array(B*6),H=new Float32Array(B*6),z=[];for(let Z=0;Z<B-1;Z++)z.push(Z*2,Z*2+1,Z*2+2,Z*2+1,Z*2+3,Z*2+2);I.setAttribute("position",new Pt(N,3)),I.setAttribute("color",new Pt(H,3)),I.setIndex(z);let re=s(I,l(16777215,{vertexColors:!0,side:Sn}));re.frustumCulled=!1,re.renderOrder=3;let Y=[...e.feet,t].map((Z,ge)=>{let Ce=s(new ln(1,1),new Lt({color:132107,transparent:!0,opacity:ge===2?.7:.95,map:c,depthWrite:!1}));return Ce.rotation.x=-Math.PI/2,Ce.scale.set(ge===2?14:5.4,ge===2?11:6,1),Ce}),X=1550,te=[],fe=new vn(new Ut(1,1,1),l(16777215),X);fe.frustumCulled=!1,fe.instanceMatrix.setUsage(Ss),i.add(fe);let be=new gt,Q=At(0,0,1),D=new qe,A=0,k=1268,O=0,W=0,$=0,ee=0,J=()=>(k=Math.imul(1664525,k)+1013904223>>>0)/4294967296;function Me(Z,ge,Ce,ae,Oe,$e=0,ht=1){te[A]={p:Z.clone(),v:ge,age:0,lifetime:Ce,radius:ae,tail:Oe,gravity:$e,heat:ht},A=(A+1)%X}function ie(Z,ge,Ce=1,ae=At(),Oe=1){for(let $e=0;$e<ge;$e++){let ht=At((J()-.5)*31,1+J()*18,(J()-.5)*31).multiplyScalar(Ce*(.27+J()*.82)).add(ae);Me(Z,ht,(.16+J()*.55)*Math.min(1.3,Ce+.35),.018+J()*.064,.026+J()*.043,22,Oe*(.75+J()*.48))}}let ne=Array.from({length:70},()=>{let Z=h(i,u);return Z.visible=!1,{spr:Z,t:0,life:0}});function se(Z,ge,Ce,ae=!1,Oe=At(0,3,0)){let $e=ne[ee++%ne.length],ht=$e.spr.material;$e.spr.position.copy(Z),$e.t=0,$e.life=Ce,$e.hot=ae,$e.size=ge,$e.v=Oe,ht.blending=ae?tn:Bs,ht.color.set(ae?16733959:8552312)}let ve=null,ue=(Z,ge,Ce)=>{let ae=s(new ln(Ce,Ce),new Lt({map:c,color:657676,transparent:!0,opacity:.94,depthWrite:!1}));ve=ae,ae.rotation.x=-Math.PI/2,ae.position.set(Z,.053,ge)},q=200,le=86,oe=[],we=[],Ie=[null,null],U=new vn(new ln(1,1),new Lt({color:16777215,transparent:!0,opacity:.72,depthWrite:!1}),q),Ge=new vn(new oo(.5,0),new Ft({color:16777215,metalness:.78,roughness:.39}),le),Ve=new gt;for(let Z of[U,Ge])Z.count=0,Z.frustumCulled=!1,Z.instanceMatrix.setUsage(Ss),i.add(Z);U.renderOrder=1;let nt=0,Re=0;function at(Z,ge,Ce){let ae=ge.x-Z.x,Oe=ge.z-Z.z,$e=Math.hypot(ae,Oe);if($e<.075||$e>2.75)return;let ht=Math.atan2(ae,Oe);for(let sn of[-.32,.32]){Ve.position.set((Z.x+ge.x)*.5+sn*Oe/$e,.051,(Z.z+ge.z)*.5-sn*ae/$e),Ve.rotation.set(-Math.PI/2,ht,0,"YXZ"),Ve.scale.set((.104+.15*Ce)*(.87+J()*.26),$e+.09,1),Ve.updateMatrix();let Ht=nt++%q;oe[Ht]=0,U.setMatrixAt(Ht,Ve.matrix)}U.count=oe.length,U.instanceMatrix.needsUpdate=!0}function Xe(Z,ge,Ce){let ae=Re++%le;we[ae]={pos:Z.clone(),vel:ge,age:0,hue:J(),life:1+J()*.65,spin:At(5+J()*14,3+J()*10,9+J()*23),size:At(Ce*(.5+J()),Ce*(.29+J()*.18),Ce*(1.44+J()*.93))}}function Le(Z,ge){for(let ae=0;ae<oe.length;ae++){let Oe=oe[ae]+=Z;if(ge){let $e=Math.exp(-Oe*9);U.setColorAt(ae,D.setRGB(.012+1.53*$e,.011+.18*$e,.017+.003*$e))}}ge&&oe.length&&(U.instanceColor.needsUpdate=!0);let Ce=0;for(let ae of we){if(ae.age>=ae.life||(ae.age+=Z,ae.vel.y-=28.4*Z,ae.pos.addScaledVector(ae.vel,Z),ae.pos.y<ae.size.y*.67&&(ae.vel.y<-6.5&&Me(ae.pos,At(ae.vel.x*.67,1.8,ae.vel.z*.67),.14,.041,.052,20,1.1),ae.pos.y=ae.size.y*.67,ae.vel.y=Math.abs(ae.vel.y)*.29,ae.vel.x*=.68,ae.vel.z*=.68,ae.spin.multiplyScalar(.51)),!ge))continue;let Oe=rt((ae.life-ae.age)*4),$e=Math.exp(-ae.age*7);Ve.position.copy(ae.pos),Ve.rotation.set(ae.spin.x*ae.age,ae.spin.y*ae.age,ae.spin.z*ae.age),Ve.scale.copy(ae.size).multiplyScalar(Oe),Ve.updateMatrix(),Ge.setMatrixAt(Ce,Ve.matrix);let ht=.11+ae.hue*.29;Ge.setColorAt(Ce++,D.setRGB(ht+2.3*$e,ht+.33*$e,ht*1.12))}ge&&(Ge.count=Ce,Ge.instanceMatrix.needsUpdate=!0,Ce&&(Ge.instanceColor.needsUpdate=!0))}let C=[],w=new Ao,j=new ct;n.traverse(Z=>{Z.isMesh&&Z.material?.isMeshStandardMaterial&&C.push(Z)});let Se=h(i,16762204),_e=h(i,16774879);Se.visible=_e.visible=!1;let Te=10,Ee=1,pe=null;function ye(Z,ge,Ce){let ae=Ce.clone().normalize(),Oe=(ht,sn,Ht)=>{let Xt=sn.clone().sub(ht),St=Xt.length();if(St<1e-4)return;w.set(ht,Xt.divideScalar(St)),w.far=St+Ht;let Et=w.intersectObjects(C,!1)[0];if(!Et)return;let Nt=Et.face.normal.clone().applyNormalMatrix(j.getNormalMatrix(Et.object.matrixWorld));return Nt.dot(ae)>.25&&Nt.negate(),{point:Et.point,normal:Nt}},$e=Oe(Z,ge,.07);if($e)return $e;if(pe)for(let ht of[.92,.64,.36,1,.14]){let sn=Oe(pe[0].clone().lerp(pe[1],ht),Z.clone().lerp(ge,ht),.07);if(sn)return sn}return Oe(Z,ge,1.8)||Oe(ge,Z,.42)||Oe(ge.clone().addScaledVector(ae,-2),n.localToWorld(At(0,5,0)),0)||{point:ge.clone().lerp(Z,.11),normal:ae.negate()}}function Ne(Z,ge,Ce,ae){let Oe=At(Math.sin(Z.yaw),0,Math.cos(Z.yaw)),{point:$e,normal:ht}=ye(Ce,ge,Oe),sn=Z.seq%2===0?-1:1,Ht=pe?ge.clone().sub(pe[1]):At();Ht.lengthSq()<.001&&Ht.set(Math.cos(Z.yaw)*sn,-.23,-Math.sin(Z.yaw)*sn),Ht.normalize();let Xt=ht.clone().multiplyScalar(.57).addScaledVector(Oe,-.68).normalize(),St=$e.addScaledVector(Xt,.26),Et=1+.54*(ae-1);b.position.copy(St).addScaledVector(ht,.73),O=1.2*Et,Te=0,Ee=Et,Se.position.copy(St),_e.position.copy(St).addScaledVector(ht,.12);for(let Nt=0;Nt<Math.round(111*Et);Nt++){let qt=(.33+J()*.85)*Et,Ae=Ht.clone().multiplyScalar((Nt%5?1:-.65)*(13+J()*14)).addScaledVector(Xt,8+J()*16).add(At((J()-.5)*19,J()*21-6,(J()-.5)*19)).multiplyScalar(qt);Ae.addScaledVector(Xt,Math.max(0,5-Ae.dot(Xt))),Me(St,Ae,.12+J()*.39,.022+J()*.046,.025+J()*.046,24,1.15+J()*.71)}for(let Nt=0;Nt<Math.round(13*ae);Nt++){let qt=Xt.clone().multiplyScalar(4+J()*7).addScaledVector(Ht,(J()-.25)*16).add(At((J()-.5)*8,2.7+J()*9,(J()-.5)*8)).multiplyScalar(Et);Xe(St,qt,(.081+J()**2*.276)*Et)}if(ie(St,40,1.04,Xt.clone().multiplyScalar(5)),se(St,6.9*Et,.164,!0,ht.clone().multiplyScalar(3)),se(St,6.6*ae,.72,!1,ht.clone().multiplyScalar(2.8).add(At(0,1.8,0))),ae>1.22){let Nt=At(St.x,.15,St.z);for(let qt=0;qt<8;qt++){let Ae=qt*Math.PI*.25;se(Nt,4.3,.45,!1,At(11*Math.cos(Ae),1.03,11*Math.sin(Ae)))}}}let G=new Bt;i.add(G);let xe=s(new ln(1,1),l(16725776),G);xe.rotation.x=-Math.PI/2;let me=[];for(let Z of[-1,1]){let ge=s(new Ut(.125,.015,1),l(16732709),G);ge.position.x=Z*6.55,me.push(ge)}let Fe=[];for(let Z=0;Z<7;Z++)for(let ge of[-1,1]){let Ce=s(new Ut(2.62,.015,.2),l(16738096),G);Ce.rotation.y=ge*.38,Ce.position.x=ge*1.16,Fe.push(Ce)}let Pe=(Z,ge,Ce,ae)=>Z.localToWorld(At(ge,Ce,ae)),Ue=[],ke=Z=>Z.getWorldPosition(At());function tt(Z,ge,Ce){let{p:ae,b:Oe,t:$e}=Z;y+=ge;let ht=Ae=>Z.events.some(Ke=>Ke.kind===Ae);(ht("gun")||ht("miss"))&&(W=1);let sn=ke(e.muzzle),Ht=ke(e.tip),Xt=ke(e.hilt),St=ke(e.jets[0]).lerp(ke(e.jets[1]),.5);if(v.position.copy(St),v.intensity=14+ae.boost*110,_.scale.setScalar(W*8),_.position.z=.77,m.position.copy(sn),m.intensity=W*157,L(ae,Xt,Ht,ge),ht("gun")||ht("miss")){let Ae=sn.clone(),Ke=Z.trace&&Z.phase!=="boss"?At(Z.trace.x,Z.trace.y,Z.trace.z):Pe(n,(J()-.5)*4.15,6.85-Oe.wind-.99*Oe.stun+(J()-.5)*2.7,4.05);ht("miss")&&Ke.copy(Ae).addScaledVector(e.muzzle.getWorldDirection(At()),85);let pt=Ke.clone().sub(Ae),ut=pt.length();pt.normalize();for(let mt=0;mt<2;mt++){let Zt=Ae.clone().add(At(0,mt*.16,0)).addScaledVector(pt,mt*1.65);Me(Zt,pt.clone().multiplyScalar(191),ut/191,mt?.042:.104,mt?.014:.027,0,2.3)}Ue.push({life:ut/191,target:Ke,ok:!ht("miss")}),se(Ae,2.95,.12,!0,pt.clone().multiplyScalar(7)),ie(Ae,6,.55,pt.clone().multiplyScalar(9))}W*=Math.exp(-35*ge);for(let Ae=Ue.length-1;Ae>=0;Ae--){let Ke=Ue[Ae];Ke.life-=ge,Ke.life<=0&&(Ke.ok&&(ie(Ke.target,23,1),se(Ke.target,7,.115,!0)),Ue.splice(Ae,1))}for(let[Ae,Ke]of p.entries()){let pt=ae.boost*(1+.13*Math.sin(y*93+Ae*1.52));Ke.a.scale.setScalar(2.7+pt*5.2),Ke.b.scale.setScalar(1.55+pt*3),Ke.b.material.opacity=.52+.47*pt;for(let ut=0;ut<2;ut++)Ke.trails[ut].scale.z=.3+pt*(ut?3.9:7.8),Ke.trails[ut].material.opacity=.06+pt*(ut?.9:.53);if(ge>0&&ae.boost>.16){let ut=e.jets[Ae],mt=ut.getWorldDirection(At());for(let Zt=0;Zt<6;Zt++)Me(ke(ut),mt.clone().multiplyScalar(27+J()*29).add(At(J()*5-2.5,J()*5-2.5,J()*5-2.5)),.035+J()*.17,.03+J()*.04,.025,0,1.8)}}let Et=e.feet.map(ke);for(let[Ae,Ke]of[...Et,t.position].entries()){let pt=Y[Ae];if(pt.position.set(Ke.x,.038+Ae*.002,Ke.z),Ae===2){pt.material.opacity=.7/(1+ae.y*.32);break}pt.material.opacity=.97/(1+Math.max(0,Ke.y)*2.4);let ut=Z.events.find(mt=>mt.kind==="step"&&mt.side===(Ae?1:-1));if(ut){let mt=rt(ut.power??1,.15,1.55),Zt=At(Ke.x,.092,Ke.z);for(let Xn=0;Xn<5;Xn++){let Bn=Xn*1.257+ae.yaw;se(Zt,3.05*mt+.8,.35+.13*mt,!1,At(Math.sin(Bn)*4.65*mt,.81,Math.cos(Bn)*4.65*mt))}for(let Xn=0;Xn<Math.round(10*mt);Xn++){let Bn=J()*6.283;Me(Zt,At(Math.sin(Bn)*7,.64+J()*2.11,Math.cos(Bn)*7).multiplyScalar(mt),.086+J()*.132,.036,.031,19,.57)}}if(ge>0&&(ae.boost>.25||ae.brake>.18)&&Ke.y<.78){let mt=At(Ke.x,.098,Ke.z),Zt=rt(ae.brake);Ie[Ae]&&at(Ie[Ae],mt,.32+Zt*.62),Ie[Ae]=mt;for(let Xn=0;Xn<3+Zt*7;Xn++){let Bn=.24+J()*.65;Me(mt,At(-ae.ux*Bn+(J()-.5)*9,J()*(3+Zt*4),-ae.uz*Bn+(J()-.5)*9),.105+J()*.235,.026+J()*.025,.045,28,1.2)}J()<.24+Zt*.49&&se(mt,4.2+Zt*2,.56,!1,At(-ae.ux*.13,1.6,-ae.uz*.13))}else ge>0&&(Ie[Ae]=null)}if(ge>0&&ae.slash>=.3&&ae.slash<.76?(F.unshift([Xt,Ht]),F.length>B&&F.pop()):ge>0&&F.length&&F.pop(),re.visible=F.length>1,re.visible){re.material.opacity=.51+.15*g;for(let Ae=0;Ae<B;Ae++){let Ke=Math.min(F.length-1,Ae),pt=F[Ke],ut=Math.pow(1-Ke/(F.length-1),2.3)*rt((.83-ae.slash)*6);pt[0].toArray(N,6*Ae),pt[1].toArray(N,6*Ae+3);let mt=g*ut;H.set([ut*.038+mt*.056,ut*.005+mt*.012,0,ut*1.72+mt,ut*.347+mt*.37,ut*.022+mt*.092],6*Ae)}I.attributes.position.needsUpdate=!0,I.attributes.color.needsUpdate=!0}if(G.visible=Oe.phase==="wind"||Oe.phase==="charge",G.visible){let Ae=(Oe.length||32)+6;G.position.set(Oe.x,.085,Oe.z),G.rotation.y=Oe.yaw;let Ke=Oe.phase==="wind"?rt(Oe.age*6)*(.68+.31*Math.sin($e*15)):.16*(1-rt(Oe.age*6));xe.position.z=Ae/2+4,xe.scale.set(13.1,Ae,1),xe.material.opacity=.165*Ke,me.forEach(pt=>{pt.scale.z=Ae,pt.position.z=Ae/2+4,pt.material.opacity=Ke}),Fe.forEach((pt,ut)=>{pt.position.z=5+Ae*((Math.floor(ut/2)/7+$e*.39)%1),pt.material.opacity=.78*Ke})}if(ge>0&&(Oe.charge>.25||Oe.wind>.62))for(let Ae of[-4,4]){let Ke=Pe(n,Ae,.29,Oe.phase==="charge"?8.06:6.71);ie(Ke,Oe.charge>.2?10:3,.77,At(-Math.sin(Oe.yaw)*4,0,-Math.cos(Oe.yaw)*4)),J()<.55&&se(Ke,6,.67)}let Nt=Z.events.find(Ae=>Ae.kind==="strike");if(Nt&&Ne(ae,Ht,Xt,Nt.power??(ae.heavy?1.65:1)),ge>0&&(pe=[Xt,Ht]),Se.visible=_e.visible=Te<.175,Se.visible&&(Se.scale.setScalar((7.81+Te*20)*Ee),_e.scale.setScalar((3.84+Te*11)*Ee),Se.material.opacity=1.24*Math.exp(-Te*22),_e.material.opacity=1.31*Math.exp(-Te*49),Te+=ge),ht("hurt")){let Ae=Pe(t,0,4,1.9);b.position.copy(Ae),O=1,ie(Ae,110,1.47),se(Ae,10,.24,!0),se(Ae,8,.83)}for(let Ae of Z.events){if(Ae.kind==="touchdown"){let Ke=At(Ae.x,.25,Ae.z);se(Ke,6.5,.55,!1,At(0,1.1,0)),ie(Ke,15,.62)}if(Ae.kind==="arrival")for(let Ke=0;Ke<14;Ke++){let pt=At(Math.sin(Ke*.449),0,Math.cos(Ke*.449)),ut=At(Oe.x,.33,Oe.z).addScaledVector(pt,5.6);se(ut,9,.86,!1,pt.clone().multiplyScalar(10.5)),ie(ut,13,.86,pt.multiplyScalar(8))}}if(ht("kill")&&($=.015,ue(Oe.x,Oe.z,31)),$>0&&ge>0){if($+=ge,$<1.88&&J()<.53){let Ae=Pe(n,(J()-.5)*13,2+J()*5,(J()-.5)*9);$<1.14&&(se(Ae,9+J()*15,.37+J()*.53,!0,At(0,5,0)),ie(Ae,22,1.86),b.position.copy(Ae),O=.92),se(Ae,14+J()*10,2.75,!1,At(0,6,0))}$>1.14&&J()<.44&&se(Pe(n,(J()-.5)*7,4,(J()-.5)*3),7,.75,!0)}Le(ge,Ce),b.intensity=O*890,O*=Math.exp(-ge*16);for(let Ae of ne){if(Ae.t+=ge,Ae.spr.visible=Ae.t<Ae.life,!Ae.spr.visible)continue;let Ke=Ae.t/Ae.life;Ae.spr.position.addScaledVector(Ae.v,ge),Ae.spr.scale.setScalar(Ae.size*(.23+Math.sqrt(Ke))),Ae.spr.material.opacity=(1-Ke)*(Ae.hot?1.5:.42)}let qt=0;for(let Ae of te){if(!Ae||Ae.age>=Ae.lifetime||(Ae.age+=ge,Ae.v.y-=Ae.gravity*ge,Ae.p.addScaledVector(Ae.v,ge),Ae.p.y<.04&&(Ae.p.y=.04,Ae.v.y=Math.abs(Ae.v.y)*.37),!Ce))continue;let Ke=rt(1-Ae.age/Ae.lifetime),pt=Ae.v.length();be.position.copy(Ae.p),be.scale.set(Ae.radius*Ke,Ae.radius*Ke,pt*Ae.tail*Ke),be.quaternion.setFromUnitVectors(Q,Ae.v.clone().normalize()),be.updateMatrix(),fe.setMatrixAt(qt,be.matrix),fe.setColorAt(qt,D.setRGB(1.98,.09+.74*Ke*Ke,.016+Ke**3*.19).multiplyScalar(Ke*Ae.heat)),qt++}Ce&&(fe.count=qt,fe.instanceMatrix.needsUpdate=!0,qt&&(fe.instanceColor.needsUpdate=!0))}return tt.reset=()=>{ve&&(ve.removeFromParent(),ve.material.dispose(),ve.geometry.dispose(),ve=null),W=$=O=A=nt=Re=y=T=g=0,Te=10,pe=null,P=!1,te.length=oe.length=we.length=F.length=Ue.length=U.count=0,Ie.fill(null);for(let Z of ne)Z.life=0},tt}var Mi=(...i)=>new V(...i),sM=Math.PI*2,Ea=i=>new qe(i);function qo(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e,t(s.getContext("2d"),i,e);let r=new Wi(s);return r.wrapS=r.wrapT=hi,n&&(r.colorSpace=an),r}function rM(i,e){let t=new Un({side:Mn,depthWrite:!1,depthTest:!0,uniforms:{clouds:{value:qo(512,512,(s,r,a)=>{for(let o=4;o<=512;o*=2){let c=document.createElement("canvas");c.width=o,c.height=o;let l=c.getContext("2d"),h=l.createImageData(o,o);for(let d=0;d<o*o;d++)h.data[d*4]=e()*255,h.data[d*4+3]=255;l.putImageData(h,0,0),s.globalAlpha=o===4?1:Math.min(.38,2.5/Math.pow(o,.7)),s.drawImage(c,0,0,r,a)}},!1)},clock:{value:0}},vertexShader:`varying vec3 d;
      void main(){d=position;gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;}`,fragmentShader:`varying vec3 d; uniform sampler2D clouds; uniform float clock;
      void main(){
       vec3 p=normalize(d);float h=max(0.,p.y);
       float k=smoothstep(.0,.32,h);
       vec3 zenith=mix(vec3(.105,.202,.449),vec3(.018,.045,.14),smoothstep(.15,.8,h));
       vec3 c=mix(vec3(.79,.32,.25),zenith,k);
       vec2 uv=p.xz/(.21+h)*.24+vec2(.49+clock*.0006,.03);
       float n=texture2D(clouds,uv).r*.67+texture2D(clouds,uv*2.64+vec2(.27)).r*.33;
       vec3 cloud=mix(vec3(1.3,.61,.4),vec3(.11,.123,.237),smoothstep(.02,.26,h+n*.64-.29));
       c=mix(c,cloud,smoothstep(.46,.655,n)*.85);
       c+=vec3(1.,.4,.13)*pow(max(0.,dot(p,normalize(vec3(.40,.14,-1.)))),25.)*.28;
       gl_FragColor=vec4(c,1.);
       #include <tonemapping_fragment>
       #include <colorspace_fragment>
      }`}),n=new ft(new xo(1,24,12),t);return n.frustumCulled=!1,n.renderOrder=-20,i.add(n),t.uniforms.clock}function aM(i,e){let t=qo(1024,1024,(o,c,l)=>{let h=(f,p,_,m,x)=>{o.fillStyle=x,o.fillRect(f,p,_,m)};h(0,0,c,l,"#3e474e");for(let f=0;f<16;f++){let p=f%4*256,_=(f>>2)*256,m=e()*14;h(p,_,256,256,`rgb(${67+m},${76+m},${89+m})`),h(p,_,256,2,"#1d232a"),h(p,_+2,256,1,"#7c8890"),h(p,_,2,256,"#20262c"),h(p+2,_,1,256,"#7d8a91");for(let x of[8,247])for(let v of[8,247])h(p+x,_+v,3,4,"#8e9699"),h(p+x,_+v,3,3,"#232831")}for(let f of[0,512]){h(f,0,8,1024,"#252930"),h(f+4,0,1,1024,"#7f8184");for(let p=30;p<1024;p+=256){h(f+13,p,28,189,"#65676a"),h(f+14,p+1,26,187,"#171f26");for(let _=0;_<24;_++)h(f+14,p+3+_*7.7,26,2,"#515861")}}for(let f=0;f<9500;f++){let p=e()*c,_=e()*l,m=e()<.55?"#121418":"#cfc8ba";o.globalAlpha=e()*.069,h(p,_,.5+e()*4,e()*82,m)}o.globalAlpha=1;let d=o.getImageData(0,0,c,l),u=d.data;for(let f=0;f<u.length;f+=4){let p=(e()-.5)*18;for(let _=0;_<=2;_++)u[f+_]+=p}o.putImageData(d,0,0)});t.repeat.set(14,14),t.anisotropy=8;let n=qo(512,512,(o,c,l)=>{for(let h=0;h<7;h++){let d=document.createElement("canvas");d.width=Math.min(512,8<<h),d.height=Math.min(512,5<<h);let u=d.getContext("2d"),f=u.createImageData(d.width,d.height);for(let p=0;p<f.data.length;p+=4){let _=e()*255;f.data.set([_,_,_,255],p)}u.putImageData(f,0,0),o.globalAlpha=h==0?1:.32,o.drawImage(d,0,0,c,l)}},!1);n.repeat.set(17,17),n.anisotropy=4;let s=new Ft({map:t,color:12960968,roughness:.72,metalness:.64,bumpMap:n,bumpScale:.06,roughnessMap:n}),r={value:0};s.onBeforeCompile=o=>{o.uniforms.millTime=r,o.vertexShader=`varying vec3 positionOnDeck;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
positionOnDeck=(modelMatrix*vec4(position,1.)).xyz;`),o.fragmentShader=`varying vec3 positionOnDeck;
   uniform float millTime;

   float pool(vec3 p,vec3 v,vec3 lightPos,float size,float blur){
      vec3 toLight=lightPos-p;
      float l=length(toLight.xz);
      float h=distance(normalize(toLight.xz),normalize(v.xz));
      float g=abs(normalize(toLight).y-v.y);
      return exp(-g*g*blur-h*h*size)/(1.+l*.036);
   }
   `+o.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 P=positionOnDeck;
    vec3 R=reflect(normalize(P-cameraPosition),vec3(0.,1.,0.));
    float r=texture2D(bumpMap,vBumpMapUv).r-.5;
    float m=texture2D(bumpMap,vBumpMapUv*vec2(.17,.36)).r-.5;
    R.xz+=vec2(m*.11+r*.17,m*.12);R.y+=r*.42;
    float energy=pool(P,R,vec3(-24.,10.,-75.),155.,9.)*.95
      +pool(P,R,vec3(46.,11.,-57.),95.,8.)*1.14
      +pool(P,R,vec3(-54.,7.,-13.),97.,14.)*.73
      +pool(P,R,vec3(50.,5.,26.),90.,12.)*.66
      +pool(P,R,vec3(-34.,7.,89.),85.,6.)*.70;
    float wet=clamp(1.+r*3.+m*4.,.11,1.55);
    outgoingLight*=vec3(.31,.32,.41)*(.50+diffuseColor.r*12.0);
    outgoingLight+=vec3(1.,.212,.025)*energy*wet*(1.54+.13*sin(millTime*6.3));
    outgoingLight+=vec3(.09,.16,.35)*(.53+.35*cos(P.x*.53+r))*pow(1.-clamp(R.y,0.,1.),3.)*wet;
    #include <opaque_fragment>
   `)};let a=new ft(new ln(336,336),s);return a.rotation.x=-Math.PI/2,a.receiveShadow=!0,i.add(a),r}function Ym(i){let e=20281017;function t(){return e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296}let n=rM(i,t),s=aM(i,t);i.fog=new ja(6842758,.0048);let r=4147029,a=2369843,o=5920864,c=7501188,l=8798514,h=12020263,d=12879927,u=Ea(16736779).multiplyScalar(6),f=Ea(16756564).multiplyScalar(4),p=Ea(11198463).multiplyScalar(2.7),_=new Ft({metalness:.56,roughness:.54,color:11253193,envMapIntensity:.33}),m=new Lt,x=qo(256,256,(D,A,k)=>{D.fillStyle="#7b7b7b",D.fillRect(0,0,A,k);for(let O=0;O<9500;O++)D.fillStyle=t()<.55?"white":"black",D.globalAlpha=.36*t(),D.fillRect(t()*A,t()*k,1+t()*3,1+t()*42)},!1);_.onBeforeCompile=D=>{D.uniforms.grime={value:x},D.vertexShader=`varying vec3 millPos;
`+D.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
millPos=(instanceMatrix * vec4(position,1.)).xyz;`),D.fragmentShader=`varying vec3 millPos;uniform sampler2D grime;
`+D.fragmentShader.replace("#include <opaque_fragment>",`
     vec2 millUV=vec2((millPos.x+millPos.z),millPos.y)*.13;
     float dirtA=texture2D(grime,millUV).r;
     float dirtB=texture2D(grime,millUV*.25).r;
     float variation=.28+dirtA*.58+dirtB*.40;
     outgoingLight*=variation;
     vec3 lit=vec3(1.,.19,.019);
     float hotArea=exp(-.068*distance(vec3(-22.,10.,-74.),millPos))*1.7
         +exp(-.095*distance(vec3(-51.,5.,-14.),millPos))
         +exp(-.067*distance(vec3(50.,6.,-65.),millPos))
         +exp(-.077*distance(vec3(52.,5.,32.),millPos));
     outgoingLight+=lit*hotArea*pow(variation,3.)*max(.08,diffuseColor.r*5.);
     #include <opaque_fragment>
   `)};let v=new Ut,b=new dn(1,1,1,20),S=new Map;function E(D,A,k,O,W=new Kt){let $=A.isColor,ee=D.uuid+($?"L":"S");S.has(ee)||S.set(ee,{geo:D,mat:$?m:_,items:[]}),S.get(ee).items.push([new lt().compose(k,W,O),$?A:Ea(A)])}function M(D,A,k,O,W,$,ee,J=0){E(v,ee,Mi(D,A,k),Mi(O,W,$),new Kt().setFromAxisAngle(Mi(0,0,1),J))}function y(D,A,k,O,W,$,ee=0){E(b,$,Mi(D,A,k),Mi(O,W,O),new Kt().setFromAxisAngle(Mi(0,0,1),ee))}function g(D,A,k,O,W,$,ee,J,Me=!1){let ie=Mi(D,A,k),ne=Mi(O,W,$),se=ne.clone().sub(ie);E(Me?b:v,J,ie.lerp(ne,.5),Mi(ee,se.length(),ee),new Kt().setFromUnitVectors(Mi(0,1,0),se.normalize()))}let T=qo(128,128,D=>{let A=D.createRadialGradient(64,64,0,64,64,64);for(let[k,O]of[[0,1],[.1,.75],[.35,.31],[.7,.093],[1,0]])A.addColorStop(k,"rgba(255,255,255,"+O+")");D.fillStyle=A,D.fillRect(0,0,128,128)}),P=[];function L(D,A,k,O,W,$=.8,ee=16735241){let J=new Ri(new fi({map:T,color:ee,transparent:!0,blending:tn,opacity:$,depthWrite:!1,fog:!1}));J.scale.set(O,W,1),J.position.set(D,A,k),i.add(J),P.push([J,$,t()*6])}function F(D,A,k,O,W,$,ee=r){let J=Math.hypot(k-D,O-A),Me=Math.max(2,Math.round(J/7)),ie=(k-D)/Me,ne=(O-A)/Me,se=-(O-A)/J*1.35,ve=(k-D)/J*1.35;for(let ue of[-1,1]){let q=D+se*ue,le=A+ve*ue;for(let oe of[W,W+$])g(q,oe,le,k+se*ue,oe,O+ve*ue,.5,ee);for(let oe=0;oe<Me;oe++){let we=q+oe*ie,Ie=le+oe*ne,U=oe%2?W:W+$,Ge=oe%2?W+$:W;g(we,U,Ie,we+ie,Ge,Ie+ne,.3,ee),M(we,W+.5*$,Ie,.29,$,.29,ee)}g(q,W+$+1.4,le,k+se*ue,W+$+1.4,O+ve*ue,.093,d);for(let oe=0;oe<Me*2;oe++)M(q+oe*ie*.5,W+$+.77,le+oe*ne*.5,.09,1.4,.09,d)}for(let ue=0;ue<Me;ue++){let q=D+ue*ie,le=A+ue*ne;g(q-se,W+$,le-ve,q+se,W+$,le+ve,.23,a),ue%3===1&&g(q,W-.24,le,q+ie*.56,W-.24,le+ne*.56,.18,f)}}function B(D,A,k){M(D,k*.5,A,2.75,k,2.7,a);for(let O of[-1,1])for(let W of[-1,1])M(D+O*1.33,k*.5,A+W*1.31,.48,k,.53,r);for(let O=3;O<k;O+=9)M(D,O,A,3.34,.83,3.28,o),M(D,O+.37,A,3.38,.11,3.36,h),M(D,O+1.3,A,2.95,.33,2.99,f)}function I(D,A,k,O,W=!1){y(D,O*.5,A,k,O,r);for(let $=0;$<16;$++){let ee=$*sM/16;M(D+Math.cos(ee)*k,O*.5,A+Math.sin(ee)*k,.42,O,.42,$%3?a:o)}for(let $=1;$<O;$+=6)y(D,$,A,k+.26,.71,a),y(D,$+.32,A,k+.36,.145,o);y(D,O-.43,A,k+.31,.43,a),y(D,O-.21,A,k+.36,.25,l),W?(y(D,O+.017,A,k*.939,.058,u),L(D,O+1,A+1,3.9*k,3.6*k,.91),L(D,O-.17,A+k,3*k,.78*k,.69)):(y(D,O+.37,A,k*.72,.85,o),y(D,O+.96,A,k*.51,.46,a))}function N(D,A,k,O){y(D,k*.5,A,O,k,r),y(D,k*.24,A,O*1.2,k*.5,a);for(let W=0;W<4;W++)y(D,k-W*k*.11,A,O+.1,W%2?.28:k*.048,W%2?o:l);y(D,k+.66,A,O+.2,.46,a);for(let W of[-1,1])M(D+W*O,k+1,A,.32,.33,.32,u)}function H(D,A,k,O,W){M(D,O*.5,A,k,O,W,r);for(let $=0;$<k;$+=5)M(D+$-k*.5,O*.5,A,.47,O+1,W+.42,a),t()<.52&&M(D+$-k*.5,O+.55,A,3,t()*3+1,W*.66,o);for(let $=4;$<O;$+=6){M(D,$,A,k+.38,.4,W+.59,a);for(let ee=1.5;ee<k-2;ee+=3.5)t()<.52&&M(D+ee-k*.5,$-1.63,A,2.46,1.1,W+.107,t()<.25?f:3225667)}}for(let D of[-1,1]){for(let A=0;A<14;A++){let k=A*20-125,O=D*(128+t()*30),W=9+t()**2*31;H(k,O,19+t()*7,W,19),A%2&&N(k-4,O,W+8+t()*19,1+t()*2)}for(let A=-100;A<=119;A+=25){let k=23+t()*42;H(D*(85+t()*17),A,28,k,25),N(D*74,A,25+t()*40,2.2+t())}for(let A=0;A<4;A++){let k=A*46-61;B(53*D,k,48),g(53*D,13,k,53*D,26,k+13,.86,r),g(53*D,13,k,53*D,26,k-13,.86,r),I(69*D,k+5,6,15+A*3,A===0||A===2);for(let O=0;O<3;O++){let W=(57+2*O)*D;g(W,19+O*.9,k,W,19+O*.9,k+46,.45,O===0?l:r,!0),g(W,19+O*.9,k,W,.36,k,.45,O===0?l:r,!0)}}F(D*53,-86,D*53,98,25,5),F(D*62,-85,D*62,101,11,2.2);for(let A=-77;A<=86;A+=6)M(D*48,.704,A,1.28,1.37,5.9,a),M(D*48,1.42,A,1.28,.11,5.79,o),M(D*47.34,.88,A,.13,.16,1.6,A%3?u:p),A%2===1&&M(D*48,1.92,A,.24,.9,.24,h)}for(let D of[-77,99]){for(let A of[-51,-8,36,69])B(A,D,40+(A===-51?15:0));F(-103,D,85,D,35,5),F(-13,D+(D<0?-20:0),69,D+(D<0?-20:0),21,3.4);for(let A=0;A<6;A++){let k=A*14-40;M(k,1.03,D,13.65,2,2.6,a);for(let O=0;O<3;O++)M(k+O*4-4,1.41,D,.67,.16,2.76,O===0?p:u)}}for(let D=0;D<4;D++){let A=-7+D*10;I(A,-104,4.2,10+D*1.65,D===3),g(A,18,-106,A,2,-106,.73,r,!0),g(A,18,-106,A+8,18,-106,.73,r,!0),D<3&&(N(A+2,-113,25+D*2,1.05),N(A-1,-113,25+D*2,.82))}F(-11,-87,38,-87,8.1,1.88),F(-96,-74,-40,-74,15,2.4);function z(D,A,k){M(D,8.8,A,k,18,k,a);for(let O of[1,11,15.6,18])M(D,O,A,k+1.4,.91,k+1.5,r);for(let O=-2;O<=2;O++)for(let W=0;W<2;W++){let $=O*k*.195,ee=D+(W?0:$),J=A+(W?$:0);M(ee,6,J,W?k+.03:k*.119,8.5,W?k*.121:k+.03,l),M(ee,6,J,W?k+.11:k*.046,6.98,W?k*.046:k+.11,u),M(ee,13.4,J,W?k+.12:k*.1,1.2,W?k*.1:k+.12,o)}for(let O of[4.1,4.5,7.5,10.4])M(D,O,A,k+.39,.32,k+.39,r);for(let O of[-1,1])N(D+k*.23*O,A,25+t()*14,1.62);L(D,5,A+k*.54,k*1.63,21,.59),L(D-Math.sign(D)*k*.54,5,A,k*1.6,21,.61),L(D,19,A,k*1.35,8,.54)}z(49,-81,28),z(-62,-14,22),z(64,32,22),z(-26,107,22),I(-23,-75,7.75,5.2,!0),I(-45,-88,9,14,!0),B(-49,-73,38),M(-39,30,-74,25,2.4,2.16,h),M(-39,29.17,-74,25,.25,2.43,a),M(-39,30.86,-74,25,.21,2.43,r),g(-48,22,-74,-39,29,-74,.9,r),g(-48,36,-74,-27,30,-74,.72,a);for(let D=0;D<12;D++)M(-48+D*1.63,30,-74,.92,1.44,2.22,r);for(let D of[-1,1]){let A=-74+D*4.3;M(-31,29.77,A,4,3.37,1.41,h),M(-31,29.36,A,3.58,.62,1.47,a),g(-31,29.68,-74,-31,29.68,A,.67,o);for(let k of[-1,1])g(-31+k*.58,28,A,-31+k*2.23,21.2,A,.36,a);g(-31,20.8,-74,-31,20.8,A+D*.39,.98,h,!0)}let re=-1.045;function Y(D,A,k,O){y(-31-Math.sin(re)*D,20.8+Math.cos(re)*D,-74,A,k,O,re)}Y(0,4.38,7.9,o);for(let D=0;D<6;D++)Y(-3.9+D*1.52,4.5,.275,D===3?h:a);Y(3.97,4.54,.43,a),Y(4.19,4.12,.18,l),Y(4.285,3.84,.07,u),L(-26.32,21,-72,17,11,.72);let X=D=>Mi(-27.85+6.3*D,20.72-16*D*D,-73),te=[];for(let D=0;D<24;D++){let A=X(D/24),k=X((D+1)/24);g(...A.toArray(),...k.toArray(),.64*(1.3-D/50),u,!0);let O=k.clone().sub(A),W=new Kt().setFromUnitVectors(Mi(0,1,0),O.clone().normalize()),$=new ft(new dn(.37,.37,O.length()+.074,10),new Lt({color:Ea(16763732).multiplyScalar(8)}));$.position.copy(A.lerp(k,.5)),$.position.z+=.425,$.quaternion.copy(W),i.add($),te.push($),D%4===1&&L($.position.x,$.position.y,-71.97,7,5,.49)}L(-21.55,5.92,-72,16,7,.91);let fe=new Gt,be=Array.from({length:480},(D,A)=>[A%2?1:-1,t(),t(),t(),t(),t()]);fe.setAttribute("position",new Pt(new Float32Array(be.length*3),3));let Q=new fs(fe,new Hi({color:Ea(16742922).multiplyScalar(8),size:.36,transparent:!0,opacity:.92,blending:tn,depthWrite:!1}));Q.frustumCulled=!1,i.add(Q);for(let D of[-1,1]){for(let A=-63;A<86;A+=7)M(D*13,.005,A,.134,.009,6.93,d),M(D*13.31,.0045,A,.063,.008,6.9,r),M(D*28,.005,A,.33,.009,4.41,h),M(D*28.4,.005,A,.106,.009,6.93,o),M(D*31,.021,A,1.495,.047,.66,a),M(D*31,.049,A,1.1,.018,.13,p),M(D*12.43,.013,A,.82,.018,.115,r),M(D*13.76,.013,A,.61,.018,.115,h);for(let A of[-49,-13,22,55]){for(let k=0;k<14;k++){let O=D*(15+k*.77);g(O,-.028,A,O+.67*D,-.028,A-.94,.105,k%2===0?d:a)}M(D*20,.012,A+1,11,.02,.17,r),M(D*20,.012,A-2,11,.02,.17,d)}}for(let D=-65;D<86;D+=15)M(0,.0085,D,.18,.015,2.74,c);for(let{items:D,geo:A,mat:k}of S.values()){let O=new vn(A,k,D.length);for(let W=0;W<D.length;W++)O.setMatrixAt(W,D[W][0]),O.setColorAt(W,D[W][1]);O.computeBoundingSphere(),i.add(O)}return function(A,k){n.value=A,s.value=A;for(let W=0;W<te.length;W++){let $=.92+.16*Math.sin(W*.75-A*14.1);te[W].scale.set($,1,$)}for(let[W,$,ee]of P)W.material.opacity=$*(.94+.09*Math.sin(A*7.2+ee)+.048*Math.cos(A*14.5+ee));let O=fe.attributes.position;for(let W=0;W<be.length;W++){let[$,ee,J,Me,ie,ne]=be[W],se=(ee+A*(.56+ne*.43))%1,ve=W%6===1,ue=W%5===0,q=ve?-45:ue?49:-21.55,le=ve?14:ue?18:5.6,oe=ve?-88:ue?-81:-73;O.setXYZ(W,q+$*(J*8*se+Me),le+se*(15*Me+7)-16*se*se,oe+(ie-.5)*9*se)}O.needsUpdate=!0}}function Km(){let i=(...A)=>new V(...A),e=Math.PI*2,t=new Bt;t.name="Crusher";let n=(A,k=t)=>{let O=new Bt;return O.name=A,k.add(O),O},s=n("Heat exchanger"),r=n("Breakwater"),a=n("Ram"),o=new Ft({vertexColors:!0,roughness:.43,metalness:.65}),c=new Ft({vertexColors:!0,roughness:.21,metalness:.81}),l=new Ft({vertexColors:!0,emissive:16733444,emissiveIntensity:4.6}),h=new Ft({vertexColors:!0,emissive:16755251,emissiveIntensity:6.2}),d=1447708,u=3159103,f=5265252,p=9015453,_=9982244,m=12877874,x=15372828,v=16736258;o.onBeforeCompile=A=>{A.vertexShader=`varying vec3 vMill;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vMill=position;`),A.fragmentShader=`varying vec3 vMill;
      float fleck(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    `+A.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 millUV=vMill.xy+vMill.z*vec2(.56,.43);
      float sand=fleck(floor(millUV*18.0));
      float scratch=fleck(floor(millUV*vec2(2.3,48.)));
      diffuseColor.rgb*=.77+sand*.34+.25*step(.93,scratch);
    `)};let b=s,S=new Map,E=(A,k,O,W,$=o)=>{A.index&&(A=A.toNonIndexed()),A.deleteAttribute("uv");let ee=A.attributes.position.count,J=new Float32Array(ee*3),Me=new qe(k);for(let ne=0;ne<ee;ne++)Me.toArray(J,ne*3);A.setAttribute("color",new Pt(J,3)),W&&A.applyQuaternion(W.isQuaternion?W:new Kt().setFromEuler(new ui(...W))),A.translate(...O),S.has(b)||S.set(b,new Map);let ie=S.get(b);ie.has($)||ie.set($,[]),ie.get($).push(A)},M=(A,k,O,W,$,ee,J,Me=0,ie=null,ne=o)=>E(Me?new ba($,ee,J,1,Me):new Ut($,ee,J),A,[k,O,W],ie,ne),y=(A,k,O,W,$=.07,ee=o)=>{let J=new Xi(k.map(ie=>new De(...ie))),Me=new ps(J,{depth:W,steps:1,bevelEnabled:$>0,bevelSize:$,bevelThickness:$,bevelSegments:1});E(Me,A,[0,0,O],null,ee)},g=(A,k,O,W,$,ee,J="z",Me=16,ie=o,ne=$)=>{let se=J==="z"?[Math.PI/2,0,0]:J==="x"?[0,0,-Math.PI/2]:null;E(new dn(ne,$,ee,Me),A,[k,O,W],se,ie)};function T(A,k,O,W,$,ee,J=1){for(let Me=0;Me<W;Me++){let ie=A+(Me-(W-1)*.5)*$,ne=.31*$,se=ee*.32*J;y(Me%3===0?m:x,[[ie-ne-se,k-ee*.5],[ie+ne-se,k-ee*.5],[ie+ne+se,k+ee*.5],[ie-ne+se,k+ee*.5]],O,.026,0)}}y(u,[[-3.15,3.26],[-5.29,5.44],[-5.29,7.28],[-3.7,8.83],[3.7,8.83],[5.29,7.28],[5.29,5.44],[3.15,3.26]],-4.4,7.15,.21),M(d,0,4.05,-.42,6.65,2.1,7.4,.36),M(f,0,8.79,-1.02,7.65,.55,5.96,.14),M(u,0,9.48,-.92,4.25,1.24,5.22,.19),M(d,0,10.12,-1.46,3.3,.41,3.8,.09);for(let A=-3;A<=3;A++)M(f,A*.4,10.33,-1.53,.22,.21,3.4);y(f,[[-2.48,6.24],[-1.73,9.21],[-1.21,9.94],[1.21,9.94],[1.73,9.21],[2.48,6.24]],1.4,1.83,.14),y(d,[[-2.08,6.19],[-1.38,9.05],[1.38,9.05],[2.08,6.19]],3.18,.27,.06);for(let A=-2;A<=2;A++){let k=.92*A;if(M(u,k,7.51,3.63,.35,2.96,.74,.095,[-.14,0,A*.11]),M(p,k,8.69,3.48,.36,.22,.74,.012,[-.14,0,A*.11]),A===2)continue;let O=(A+.5)*.92;M(v,O,7.43,3.53,.56,2.24-Math.abs(O)*.46,.27,.05,[-.15,0,(A+.5)*.108],l),M(x,O,7.012,3.714,.256,1.36-Math.abs(O)*.29,.14,.035,[-.15,0,(A+.5)*.108],h)}M(v,0,6.36,3.93,3.91,.23,.25,.042,null,h),M(4802122,0,6.126,3.93,4.38,.26,.51,.072),M(d,0,9.45,3.45,1.59,.44,.32,.09);for(let A=-1;A<=1;A++)M(v,.409*A,9.44,3.628,.22,.1,.054,0,null,l);M(d,0,7.56,-4.52,6.55,2.13,.42,.12);for(let A=-7;A<=7;A++)M(A%2?_:f,.427*A,7.56,-4.75,.144,1.97,.31),A%2===0&&M(v,.427*A+.18,7.55,-4.74,.104,1.62,.12,0,null,l);for(let A of[-1,1]){let k=O=>O.map(([W,$])=>[W*A,$]);y(u,k([[1.96,6.39],[2.78,8.87],[5.84,8.18],[6.54,7.58],[6.33,5.78],[4.36,5.18],[2.74,5.46]]),-4.52,7.49,.13),y(f,k([[1.68,6.18],[2.49,9.13],[3.29,8.97],[4.26,6.28],[3.83,4.2],[2.66,3.74]]),-3.83,7.22,.132),y(u,k([[2.47,8.58],[3.14,8.53],[3.81,6.98],[2.09,6.98]]),3.5,.148,.05),M(m,2.85*A,7.94,3.69,.49,.37,.056),M(d,2.88*A,5.29,3.55,1.23,1.6,.34,.072);for(let O=0;O<5;O++)M(f,2.88*A,4.73+O*.276,3.74,1.14,.096,.24,0,[-.21,0,0]);M(d,4.99*A,7,3.16,2.29,1.28,.49,.09),M(u,4.99*A,7,3.46,2.16,.85,.16,.05),T(4.99*A,7,3.567,5,.365,.523,A);for(let O of[-3.46,-.76,1.94]){M(d,6.47*A,6.83,O,.39,1.46,2.39,.09),M(f,6.68*A,6.83,O,.17,1.17,2.16,.04);for(let W=-1;W<=1;W++)M(u,6.795*A,6.83,O+.56*W,.105,.75,.24,0,[-.31,0,0]);M(v,6.806*A,7.65,O,.135,.093,1.54,0,null,l)}for(let[O,W]of[[2.54,8.75],[3.21,8.53],[3.63,6.58],[3.61,4.59],[2.37,6.46]])g(d,O*A,W,3.55,.109,.12,"z",8),g(p,O*A,W,3.616,.064,.07,"z",6);M(d,4.41*A,8.59,-1.37,1.22,.58,4.56,.078);for(let O=0;O<9;O++)M(u,4.44*A,8.91,-3.34+O*.48,1.15,.21,.235,0,[.28,0,0]);for(let O=0;O<2;O++){let W=A*(2.05+O*1.07);g(u,W,9.065,-3.64,.447,2.04,"y",12),g(p,W,9.88,-3.64,.516,.18,"y",12),g(d,W,10.1,-3.64,.36,.09,"y",12),g(v,W,10.15,-3.64,.24,.021,"y",12,l)}}M(d,0,4.76,3.11,4.28,2.82,1.61,.29),M(_,0,4.88,3.87,3.81,2.04,.95,.24),M(u,0,4.88,4.2,3.32,1.64,.84,.19),g(d,0,4.56,4.41,1.04,.71,"z",12),g(p,0,4.56,4.81,.893,.17,"z",12),T(0,5.71,4.34,6,.45,.262),b=a,g(p,0,.5,0,.679,1,"y",24,c);for(let A of[-1,1])g(u,A*.95,.5,0,.137,.88,"y"),g(d,A*.95,.17,0,.196,.38,"y");g(u,0,.91,0,.85,.233,"y",12),g(m,0,.843,0,.89,.042,"y",12),b=r,M(u,0,1.58,-.72,8.97,2.65,1.25,.22),M(p,0,2.82,-.38,9.36,.32,.93,.087);for(let A=-4;A<=4;A++){let k=A*1;M(A%2?6379607:5525845,k,1.796,-.048,.98,1.85,.274,.067,[.064,0,0]),M(5459018,k,.723,.207,.98,.831,.53,.046,[-.41,0,0]),M(p,k,.265,.52,.966,.383,.93,.06,[-.15,0,0]),M(d,k,.27,.921,.738,.147,.22);for(let O=-1;O<=1;O+=2)g(u,k+.327*O,2.391,.11,.089,.134,"z",6);g(u,k,1.459,.111,.085,.096,"z",6),T(k,.72,.622,1,.786,.573,1)}for(let A of[-1,1])M(u,A*4.62,1.538,-.322,.346,2.85,1.562,.097),M(m,A*4.62,2.65,-.333,.41,.327,1.65,.062),g(d,A*4.787,1.656,-.32,.56,.201,"x"),g(p,A*4.91,1.656,-.32,.338,.103,"x",10);let P=[];for(let A of[-1,1])for(let k of[-1,1]){let O=n("Drive arm"),W=n("Slide shoe"),$=n("Track foot");b=O,g(d,0,1.388,0,.64,3.1,"y",12),M(u,0,1.61,0,1.35,2.54,1.55,.12);for(let ee of[-1,1])g(p,ee*.57,1.89,-.671,.16,2.64,"y",10),g(_,ee*.57,1.43,-.671,.225,1.47,"y",10);g(u,0,0,0,.93,1.75,"z"),g(d,0,0,0,.727,1.949,"z"),g(m,0,0,0,.431,2.008,"z",10),b=W,M(d,0,1.96,0,2.08,4.25,1.81,.27),M(f,0,2.08,0,2.28,2.94,2.065,.172),M(u,0,1.84,0,2.42,2.22,2.111,.095);for(let ee of[-1,1]){M(d,0,1.94,1.073*ee,1.686,1.64,.106,.03);for(let J=-1;J<=1;J++)M(f,0,1.92+.433*J,1.133*ee,1.51,.167,.18);M(m,0,3.206,1.122*ee,1.61,.321,.124)}for(let ee of[0,4])g(u,0,ee,0,1.031,2.31,"z",16),g(d,0,ee,0,.802,2.451,"z",16),g(p,0,ee,0,.609,2.514,"z",12),g(u,0,ee,0,.475,2.682,"z",12),g(m,0,ee,0,.284,2.819,"z",8);b=$,M(d,0,.27,0,2.97,.516,3.61,.119),M(u,0,.686,0,2.52,.654,3.401,.167);for(let ee=-1;ee<=1;ee++)M(f,.932*ee,.57,1.313,.826,.885,1.453,.143,[-.21,0,0]),M(u,.932*ee,.197,1.93,.836,.367,.642,.049),M(m,.932*ee,.619,2.016,.38,.12,.077);P.push({s:A,f:k,thigh:O,shin:W,foot:$})}for(let[A,k]of S)for(let[O,W]of k){let $=new ft($i(W,!1),O);$.castShadow=$.receiveShadow=O===o||O===c,A.add($);for(let ee of W)ee.dispose()}S.clear();let L=new Uint8Array(4096*4);for(let A=0;A<64;A++)for(let k=0;k<64;k++){let O=Math.max(0,1-Math.hypot(k-31.5,A-31.5)/32);L.set([255,255,255,255*O**2.45],4*(64*A+k))}let F=new Vi(L,64,64);F.needsUpdate=!0,F.magFilter=en;let B=new Ri(new fi({map:F,color:16732165,blending:tn,depthWrite:!1,transparent:!0,toneMapped:!1}));B.position.set(0,7.1,4.13),B.scale.set(11,8.5,1),s.add(B);let I=new Lt({map:F,color:328459,transparent:!0,opacity:.93,depthWrite:!1});function N(A,k,O){let W=new ft(new ln(k,O),I);W.rotation.x=-Math.PI/2,W.position.y=.064,A.add(W)}N(t,31,22);for(let{foot:A}of P)N(A,8.6,8.7);let H=i(0,1,0);function z(A,k,O,W){let $=O.clone().sub(k);A.position.copy(k),A.scale.y=$.length()/W,A.quaternion.setFromUnitVectors(H,$.normalize())}let re=0,Y=0,X=0,te=0,fe=0,be=1,Q=0;function D({t:A=0,speed:k=0,wind:O=0,charge:W=0,stun:$=0,hit:ee=0,dead:J=0,recoil:Me=0,stagger:ie=0,reverse:ne=!1}={}){let se=Math.min(.1,Math.max(0,A-re));if(re=A,Me>X+.22&&(be=ne?-1:1,Q=0,te=.82*Me,fe=7.2*Me),X=Me,se>0){let Ge=Math.ceil(se*140),Ve=se/Ge;for(let nt=0;nt<Ge;nt++)fe+=(-203*te-12.8*fe)*Ve,te+=fe*Ve;Q+=(ie-Q)*(1-Math.exp(-se*(ie>Q?15:5.7)))}Y=(Y+se*Math.min(8,k)*.87)%e;let ve=Math.min(1,k*.38)*(1-J)*(1-$)*(1-W)*(1-Q),ue=J*J*(3-2*J),q=te*(1-ue),le=Q*(1-ue),oe=(.78*O+.59*W+1.03*$)*(1-ue)+.69*le+2.12*ue,we=(.018+O*.079+ee*.1)*(1-J);s.position.set(we*Math.sin(A*58)+be*(.265*q+.14*le),-oe+.105*q+(.078*Math.sin(3*A)+.18*Math.cos(Y*2)*ve)*(1-J),-.44*O+.32*W-ee*.18-.51*q-.14*le),s.rotation.set((.057*O+.05*W+.084*$)*(1-ue)+.135*ue-.062*q+.027*le,be*(.069*q+.042*le),.024*ve*Math.sin(Y)-.106*$*(1-ue)-.081*ue-be*(.057*q+.031*le)),s.updateMatrix(),r.position.set(.108*be*q,.53*(1-O)*(1-W)*(1-$)*(1-le)*(1-ue)+.043+.151*Math.abs(q),6.46-.58*O+1.2*W-.66*ue-.14*q-.29*le),r.rotation.set(.038*O+.096*W-.057*q,-be*.032*q,0),z(a,i(0,4.56,4.45).applyMatrix4(s.matrix),i(0,1.71,-.629).applyQuaternion(r.quaternion).add(r.position),1);for(let{s:Ge,f:Ve,thigh:nt,shin:Re,foot:at}of P){let Xe=Y+(Ge*Ve>0?0:Math.PI),Le=Math.max(0,Math.sin(Xe))*ve;at.position.set(Ge*(8.7+.47*ue),.91*Le,Ve*3.96+1.147*Math.cos(Xe)*ve);let C=i(4.07*Ge,4.55,Ve*2.66-.45).applyMatrix4(s.matrix),w=i(Ge*(6.42+.46*O+.61*ue+.41*le)+be*.13*q,4.19-.62*oe+.46*Le-.21*Ge*be*le+.091*Ve*q,Ve*3.67+.45*Math.cos(Xe)*ve-.114*q);z(nt,C,w,3.13),z(Re,w,at.position.clone().add(i(0,1.31,0)),4)}let Ie=(1-ue)*(.93+.09*Math.sin(23*A)+O*1.54+W*1.15+$*.82+1.25*Math.max(q,0)+.37*le*Math.sin(A*32));l.emissiveIntensity=4.16*Ie,h.emissiveIntensity=6.61*Ie,B.material.opacity=Math.min(.96,.46*Ie);let U=.61*ee+.074*Math.max(0,q);o.emissive.setRGB(.77*U,.22*U,.08*U),o.color.setScalar(1-.61*ue)}return D(),{root:t,update:D}}var Ui=(i=0,e=0,t=0)=>new V(i,e,t),Yo=()=>new Kt,oM=Ui(0,1,0),Zm=Ui(0,0,1),{sin:ws,cos:Ko,sqrt:Zo,abs:Ra,max:Wt,min:Jo,PI:jo}=Math,lM=jo*2,{lerp:Si,damp:Tn,clamp:In,smoothstep:Zn}=fa;function Jm(i){let e={};i.traverse(Le=>{Le.isMesh||(e[Le.name.replace(/[._\s-]/g,"")]=Le)});let t=e.Root,n=e.Waist,s=e.Head;if(!t||!n||!s)throw new Error("Missing VG-01 chassis");function r(Le,C,w,j,Se,_e=Zm){let Te=new gt;Te.name=C,Te.position.set(w,j,Se);for(let Ee=Le;Ee&&Ee!==i;Ee=Ee.parent)Te.position.sub(Ee.position);return Te.quaternion.setFromUnitVectors(Zm,_e.clone().normalize()),Le.add(Te),Te}let a=Ui(.16,-1.13,1.45).normalize(),o=r(e.ElbowL,"Vulcan exit",3.98,4.99,2.57,a),c=r(e.ElbowR,"Blade point",-6.01,1.2,3.08),l=r(e.ElbowR,"Blade guard",-4.01,5.4,1.3),h=[["R",-1],["L",1]],d=h.map(([Le,C])=>r(e["Jet"+Le],"Nozzle "+Le,2.42*C,12.86,-1.69,Ui(.25*C,2.5,-.53))),u=h.map(([Le,C])=>r(e["Ankle"+Le],"Sole "+Le,2.07*C,0,-.08)),f=h.map(([Le,C])=>{let w=e["Shoulder"+Le],j=e["Elbow"+Le];return{shoulder:w,elbow:j,upper:j.position.clone().normalize(),lower:C<0?c.position.clone().normalize():a}}),p=h.map(([Le,C])=>{let w=e["Hip"+Le],j=e["Knee"+Le],Se=e["Ankle"+Le],_e=j.position,Te=Se.position,Ee=_e.length(),pe=Te.length(),ye=_e.clone().add(Te),Ne=ye.clone(),G=Ui(),xe=Ui(),me=Ui(),Fe=Ui(),Pe=Yo(),Ue=Yo(),ke=Yo(),tt=_e.clone().normalize(),Z=Te.clone().normalize();function ge(Ce,ae){let Oe=G.copy(Ne).sub(t.position).length();G.multiplyScalar(1/Oe),xe.set(C*.13,0,1),xe.addScaledVector(G,-G.dot(xe)).normalize();let $e=(Ee*Ee-pe*pe+Oe*Oe)/(2*Oe);me.copy(G).multiplyScalar($e),me.addScaledVector(xe,Zo(Wt(0,Ee*Ee-$e*$e))),Fe.copy(G).multiplyScalar(Oe).sub(me).normalize(),w.quaternion.setFromUnitVectors(tt,me.normalize()),Pe.copy(w.quaternion).invert(),Ue.setFromUnitVectors(Z,Fe),j.quaternion.copy(Pe).multiply(Ue),ke.setFromAxisAngle(oM,ae),Se.quaternion.copy(Ue).invert().multiply(ke),Se.rotateX(Ce)}return{s:C,rest:ye,foot:Ne,reach:Ee+pe-.031,solve:ge,pitch:0,yaw:0}}),_=Ui(),m=Ui(),x=Ui(),v=Yo(),b=Yo();function S(Le,C,w,j,Se,_e,Te,Ee){let{upper:pe,lower:ye,shoulder:Ne,elbow:G}=Le;if(_.set(C,w,j).normalize(),Ne.quaternion.setFromUnitVectors(pe,_),m.set(Se,_e,Te).normalize(),Ee&&m.applyQuaternion(v.identity().slerp(b,Ee)),Le===f[0]){x.copy(_).multiplyScalar(G.position.length()).add(Ne.position),x.applyQuaternion(n.quaternion).add(n.position).add(t.position),m.applyQuaternion(n.quaternion);let xe=(.58-x.y)/c.position.length();if(m.y<xe){let me=Zo(Wt(0,1-xe*xe))/Wt(1e-5,Math.hypot(m.x,m.z));m.set(m.x*me,xe,m.z*me)}m.applyQuaternion(b)}m.applyQuaternion(v.copy(Ne.quaternion).invert()),G.quaternion.setFromUnitVectors(ye,m)}let E=p.map(({s:Le})=>({s:Le,x:0,z:0,yaw:0,lift:0,pitch:0})),M=-1,y=0,g=0,T=0,P=0,L=0,F=null,B=0,I=0,N=!1,H=0,z=0,re=0,Y=0,X=0,te=1,fe=0,be=0,Q=0,D=0,A=0,k=0,O=0,W=0,$=0,ee=0,J=0,Me=0,ie=0,ne=0,se=0,ve=0,ue=0,q=0,le=0,oe=0,we=0,Ie=0,U=0,Ge=10,Ve=0,nt=Le=>Math.atan2(ws(Le),Ko(Le)),Re=(Le,C)=>Le<0?0:Le*C*Math.exp(1-Le*C),at=(Le,C,w,j)=>Zn(Le,C,w)*(1-Zn(Le,w,j));function Xe({t:Le=0,dt:C=1/60,speed:w=0,vx:j=0,vz:Se=0,boost:_e=0,brake:Te=0,slash:Ee=-1,fire:pe=0,hit:ye=0,lean:Ne=0,alt:G=0,vy:xe=0,lift:me=0,dive:Fe=!1,land:Pe=0,aimPitch:Ue=0,x:ke,z:tt,yaw:Z=0,ax:ge=0,az:Ce=0,reverse:ae=!1,heavy:Oe=!1,stagger:$e=0,load:ht=0,aim:sn=0}={}){let Ht=M<0||Le<M;C=In(C,0,.08);let Xt={land:0,side:0};if(C===0&&!Ht)return Xt;let St=Ko(Z),Et=ws(Z),Nt=j*St+Se*Et,qt=Se*St-j*Et;Number.isFinite(ke)||(ke=Ht?0:y+Nt*C),Number.isFinite(tt)||(tt=Ht?0:g+qt*C);function Ae(Qe,st,dt,Jt,zn=0){let Pn=Ko(Jt),ai=ws(Jt);Qe.x=ke+st*Pn+dt*ai+Nt*zn,Qe.z=tt+dt*Pn-st*ai+qt*zn,Qe.yaw=Jt}if(Ht||Math.hypot(ke-y,tt-g)>3.5){Y=X=fe=be=Q=D=A=k=O=0,te=1,z=re=I=H=0,W=$=ee=J=P=Me=ie=ne=se=ue=0,ve=-.19,q=0,le=oe=we=Ie=U=Ve=0,Ge=10,y=ke,g=tt,T=Z,B=10,N=!1,F=null,L=0;for(let Qe of E)Ae(Qe,Qe.s*2.07,-.08,Z),Qe.pitch=Qe.lift=0}if(M=Le,G<=0&&le>.012){Ge=0,Ve=Ie,N=!1,F=null,I=.09,re=0;for(let Qe of E)Ae(Qe,Qe.s*2.24,-.08+Qe.s*.52,Z),Qe.pitch=Qe.lift=0}Ge+=C,le=G>0?Tn(le,1,11,C):0,oe=Tn(oe,me,13,C),we=Tn(we,Fe?1:0,Fe?24:9,C),Ie=Tn(Ie,Fe?1:0,Fe?21:6,C),U=Tn(U,In(Ue,-1.3,.95),13,C);let Ke=le*Zn(G,0,xe>0?3.5:8),pt=Wt(Re(Ge,15),Pe),ut=Ie*Zn(G,0,17),mt=Ie*(1-Zn(G,0,17)),Zt=Math.hypot(j,Se);w=Wt(0,w),Zt>.1&&(X=Tn(X,j/Zt,16,C),te=Tn(te,Se/Zt,16,C));let Xn=C>0?Math.hypot(ke-y,tt-g)/C:0;P=Tn(P,In(nt(Z-T)/Wt(.001,C),-5,5),11,C),T=Z,y=ke,g=tt;let Bn=In(Wt(_e,Zn(w,10.2,17)),0,1);fe=Tn(fe,Bn,Bn>fe?20:11,C),be=Tn(be,Te,Te>be?32:7,C),Q=Wt(Q*Math.exp(-C*1.57),In(pe*3.1,0,1),In(sn,0,1)),D=Wt(D*Math.exp(-C*14),pe),q=Tn(q,D,26,C);let wr=Wt(fe,be),Xs=In(w/7.9,0,1);Y=Tn(Y,Zo(Xs),10,C);let As=Y*(1-wr)*(1-le),ts=In(Wt(ye,$e),0,1);ts>ne+.14&&(Me=Wt(Me,ts)),Te>se+.13&&(J=Wt(J,Te)),se=Te,ne=ts,Me*=Math.exp(-C*7.2),ie=Tn(ie,Me,12,C),J*=Math.exp(-C*5.3),W=Tn(W,In(ge/37,-1,1),6.1,C),$=Tn($,In(Ce/39,-1,1),6.3,C),ee=Tn(ee,In(Ne,-1,1),10.2,C),B+=C,I=Wt(0,I-C);let Ca=Si(.478,.277,Ra(X))+(1-Xs)*.07,R=Bn>.22||w>10.8||Xn>12||N&&(w>6.7||fe>.21||Te>.47),K=(Qe,st)=>{z=Qe.s,B=0,re=In(st,.2,1.5),Xt.land=re,Xt.side=Qe.s,Qe.pitch=Qe.lift=0};if(G>0){F=null,N=!0;for(let Qe of E){let st=Qe.s===1?1:0,dt=In(Se/21,-1,1),Jt=Si(-.08+Qe.s*.52,-1.75+st*2.2-dt*.58+.13*ws(4*Le+Qe.s)+ut*.55,Ke);Ae(Qe,Qe.s*(2.24+.13*Ke)-ee*Ke*.32,Jt,Z),Qe.lift=Ke*(.39+st*.72+.18*oe+.15*ut),Qe.pitch=Ke*(.56-.33*st+.18*dt-.24*ut),Qe.yaw+=Ke*Qe.s*.135}}else if(R){N||(H=0),N=!0,H+=C,F=null;for(let Qe of E){let st=Qe.x,dt=Qe.z,Jt=Qe.yaw,zn=2.07+.53*fe+.31*be;Ae(Qe,Qe.s*zn,-.08+Qe.s*(.98*fe+1.14*be),Z),Qe.x=Si(st,Qe.x,1-Math.exp(-C*39)),Qe.z=Si(dt,Qe.z,1-Math.exp(-C*39)),Qe.yaw=Jt+nt(Z+Qe.s*.112*wr-Jt)*(1-Math.exp(-C*22)),Qe.pitch*=Math.exp(-C*28),Qe.lift*=Math.exp(-C*22)}}else if(N){N=!1;let Qe=E[j>1?1:0];K(Qe,.8+Jo(.64,H)),L=Qe.s<0?1:0,I=.024}let de=0;if(!N){let Qe=E.map(st=>{let dt=(st.x-ke)*St-(st.z-tt)*Et-st.s*2.07,Jt=(st.z-tt)*St+(st.x-ke)*Et+.08;return Math.hypot(dt,Jt,nt(st.yaw-Z)*1.1)});if(!F&&!I&&!Xt.land){let st=Wt(...Qe),dt=Xn>.6||Ra(P)>.38;if(dt&&st>.13||st>.49){Qe[1-L]>Qe[L]+.34&&(L=1-L),Ra(j)>2.6&&st<.24&&(L=j>0?1:0);let Jt=E[L],zn=E[1-L],Pn=2.29-.78*Ra(X),ai=((zn.x-ke)*Nt+(zn.z-tt)*qt)/Wt(1,w)-zn.s*2.07*X,Tr=dt?Jo(Ca-.031,(Pn+Wt(-.84,ai))/Wt(2.7,w),.497):.275;F={e:Jt,support:zn,a:0,duration:Wt(.156,Tr),x:Jt.x,z:Jt.z,yaw:Jt.yaw,goal:{},height:dt?.52+.36*Xs:.34,intensity:dt?.55+.66*Xs:.42}}}if(F){let st=F,dt=st.e,Jt=Qe[1-L],zn=1+1.8*Zn(Jt,1.99,2.68);st.a=Jo(1,st.a+C*zn/st.duration);let Pn=st.a;if(Pn<.84||st.goal.x===void 0){let Vf=st.duration*(1-Pn)+.46*Ca,a0=In(P*Vf,-.42,.42),o0=Si(1,.31,Zn(-(ge*j+Ce*Se)/Wt(1,Zt),4,35));Ae(st.goal,dt.s*2.07,-.08,Z+a0,Vf*o0)}let ai=Zn(Pn,.065,.936);dt.x=Si(st.x,st.goal.x,ai),dt.z=Si(st.z,st.goal.z,ai);let Tr=dt.x-st.support.x,nl=dt.z-st.support.z,i0=(Tr*St-nl*Et)*dt.s,s0=Tr*Et+nl*St,Gf=Wt(0,Zo(Wt(0,1.98**2-s0**2))-i0);dt.x+=Gf*St*dt.s,dt.z-=Gf*Et*dt.s,dt.yaw=st.yaw+ai*nt(st.goal.yaw-st.yaw);let il=In((Pn-.04)/.96,0,1),r0=ws(jo*il);dt.pitch=.217*ws(lM*il)*Si(.61,1,Xs),dt.lift=r0*st.height*(1.19-.42*il),de=Math.sin(jo*il)*st.support.s,Pn>=1&&(K(dt,st.intensity),L=1-L,F=null,I=.037)}}let ce=re*Re(B,15),he=re*Re(B-.052,8),Be=re*Re(B-.134,9),Je=F?F.a:0,ze=F?F.support.s:z,He=F?(1-Zn(Je,0,.29))*.35:0;A=Tn(A,de+ze*He,9.4,C),k=Tn(k,F?F.e.s*Ko(jo*Je)*As:0,9,C),O=Tn(O,ce,11,C);let Ze=Oe?1:0,it=In(ht,0,1),bt=Zn(Ee,0,.255),je=Zn(Ee,.32+.041*Ze,.68-.041*Ze),wt=Zn(Ee,.688+.024*Ze,1),Tt=bt*(1-wt),Ct=(ae?1-je:je)*Tt,_t=ws(jo*je)*Tt,$t=Ze*at(Ee,.061,.296,.502),Ye=Ze*at(Ee,.484,.65,.932),Rn=(Ze*.22+.17)*at(Ee,.466,.548,.744),It=ws(Le*2.03)*.032,Oi=A*.294+.115*ee-.118*W+.101*Tt-.09*it+.104*z*ce,xn=-.08*As-.296*fe-.44*be-.21*ts+.326*_t-.21*it-.073*$+.148*Ye,qs=-.19+It-.242*As-.276*ce+.084*Be-.51*Wt(fe,be)-.11*be-.16*J-(.78+.42*Ve)*pt+.17*Ke-.214*_t-.218*ts-.251*it-.25*Ye-.112*Ra($)-.096*Ra(W)-.132*Rn,ri=22,Bi=Math.exp(-ri*C),Rt=ve-qs,hn=ue+ri*Rt,An=qs+(Rt+C*hn)*Bi;ue=(ue-ri*C*hn)*Bi;let Yt=An;for(let[Qe,st]of p.entries()){let dt=E[Qe],{foot:Jt,rest:zn,reach:Pn}=st;st.pitch=dt.pitch,st.yaw=nt(dt.yaw-Z);let ai=(dt.x-ke)*St-(dt.z-tt)*Et,Tr=(dt.z-tt)*St+(dt.x-ke)*Et;Jt.set(ai-st.s*1.085,zn.y+dt.lift+Wt(1.74*dt.pitch,-1.07*dt.pitch),Tr);let nl=Pn*Pn-(Jt.x-Oi)**2-(Jt.z-xn)**2;An=Jo(An,Jt.y+Zo(Wt(0,nl)))}An<Yt&&(ue=Jo(0,ue)),ve=An,t.position.set(Oi,An,xn);for(let Qe of p)Qe.solve(Qe.pitch,Qe.yaw);let un=.134*k*te-.103*Q-.56*Tt+1.11*Ct+.333*_t-(ae?-1:1)*(.101*it-.185*Ye)-.094*In(P,-1.3,1.3)+.129*ie,bi=.052+.133*As+.279*fe-.17*be-.113*J+.136*_t-.141*ts+.079*$+.106*O-.042*Be-.23*Me+.161*ie-.105*it+.184*Ye+It*.23,tl=-.186*ee-.077*A+.126*Tt-.224*Ct+.133*ts-.101*W-.069*z*he+.094*Me-.048*P,kf=bi+.09*Ke+.24*ut+.25*pt+.12*mt;n.rotation.set(kf,un-.28*ut+.27*mt,tl-.08*Ke*ee+.12*ut,"YXZ"),b.copy(n.quaternion).invert(),s.quaternion.identity().slerp(b,.77),s.rotateY(-.085*Tt+.095*Ct+.092*X*As+.112*P),s.rotateX(.035+D*.022+.065*O-.059*Me+.044*Ye+.22*Ke+.17*ut-U*Q*.34);for(let[Qe,st]of h){let dt=e["Jet"+Qe],Jt=e["Pauldron"+Qe],zn=.975+fe*.59+.173*As-.24*be+.037*st*A+.13*it,Pn=Wt(oe,le*.63)*(1-.6*Ie),ai=Si(zn,2.56-.61*fe,Pn);dt.rotation.set(-ai-kf,-ee*.2,st*(.035+.079*fe-.097*Pn),"YXZ"),Jt.rotation.set(-.09*st*k-.14*_t+.101*he,0,st*(.05+.084*wr+(st<0?.24*Tt+.173*$t+.37*ut:.051*Q)))}S(f[0],-.25-.23*fe-.39*Tt+.71*Ct+.14*$t-.51*ut,-.99+.76*Tt+.19*_t+.409*$t-.137*Ye+1.38*ut+.46*mt,.01-.31*k*te-.28*fe-.24*Tt+1.17*Ct+.39*_t+.145*$t-.21*Me+.53*ut+.78*mt,-.391-.132*fe-.609*Tt+1.83*Ct+.104*_t+.193*$t+.34*we+.21*mt,-.813+.234*fe+.91*Tt-.284*Ct-.28*_t+1.036*$t-.19*Ye-.083*Ze*_t+.079*ie+1.92*ut+.54*mt,.419-.232*k*te+.16*be-.368*Tt+.47*Ct+.659*_t+.163*it+.48*mt,0);let Ia=Zn(Q,.05,.79);return S(f[1],.287+.128*fe+.215*Tt,-1,-.036+.286*k*te+.302*Ia-.252*q-.31*Tt-.18*it-.146*Me,Si(.081+.18*Tt,-.078,Ia),Si(-.321+.14*k-.25*Tt,ws(U)-.053,Ia)+.052*D,Si(1,Ko(U),Ia),Ia),Xt}return{pose:Xe,muzzle:o,tip:c,hilt:l,jets:d,feet:u}}function jm(i,e=1){let t=i,n=t.sampleRate,s=74163,r=-1,a=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,o=t.createGain(),c=t.createGain(),l=t.createWaveShaper();c.gain.value=Math.max(0,Math.min(1,e)),o.gain.value=.57,l.curve=Float32Array.from({length:4097},(f,p)=>.796*Math.tanh((p/2048-1)*2.75)),o.connect(l).connect(c).connect(t.destination);for(let[f,p,_]of[[.057,-.79,.151],[.096,.71,.115],[.184,.16,.056]]){let m=t.createDelay(.25),x=t.createBiquadFilter(),v=t.createGain(),b=t.createStereoPanner();m.delayTime.value=f,x.type="lowpass",x.frequency.value=2200,v.gain.value=_,b.pan.value=p,o.connect(m).connect(x).connect(v).connect(b).connect(l)}let h=t.createBuffer(1,Math.floor(n*2.83),n),d=h.getChannelData(0);for(let f=0;f<d.length;f++)d[f]=a()*2-1;let u=(f,p,_,m,x,v)=>{let b=Math.max(4e-4,Math.min(x,_*.9));f.setValueAtTime(0,p),f.linearRampToValueAtTime(m,p+b),v>0&&f.linearRampToValueAtTime(m*.88,p+b+v),f.exponentialRampToValueAtTime(2e-5,p+_)};return function(p,_=t.currentTime,m=1){if(m<=0||e<=0)return;let x=Math.max(0,_),v=.953+.094*a(),b=m>1.25,E=p==="step"?Math.min(1.5,m)**.72:p==="strike"||p==="draw"||p==="cut"?Math.min(1.65,m)**.53:Math.min(1.4,m),M=p==="step"?(r*=-1)*.26:p==="gun"||p==="miss"?-.24:0;function y(N,H,z,re,Y,X,te){let fe=t.createGain();if(u(fe.gain,H,z,Math.max(3e-5,E*re),Y,X),N.connect(fe),te!==0){let be=t.createStereoPanner();be.pan.value=te,fe.connect(be).connect(o)}else fe.connect(o)}function g(N,H,z,re,Y,X,te=.003,fe=0,be=M){let Q=x+N,D=t.createBufferSource(),A=t.createBiquadFilter(),k=t.createBiquadFilter();A.type="highpass",A.frequency.value=z,A.Q.value=.64,k.type="lowpass",k.Q.value=.92,k.frequency.setValueAtTime(re*v,Q),k.frequency.exponentialRampToValueAtTime(Y*v,Q+H*.79),D.buffer=h,D.loop=!0,D.connect(A).connect(k),y(k,Q,H,X,te,fe,be),D.start(Q,a()*2.7),D.stop(Q+H+.005)}function T(N,H,z,re,Y,X=.0015,te=0,fe="sine",be=M){let Q=x+N,D=t.createOscillator();D.type=fe,D.frequency.setValueAtTime(z*v,Q),D.frequency.exponentialRampToValueAtTime(re*v,Q+H*.54),y(D,Q,H,Y,X,te,be),D.start(Q),D.stop(Q+H+.003)}function P(N,H,z=1){T(N,.115*z,171,59,.295*H),T(N+.009,.58*z,86,28,.394*H,.006),g(N,.24*z,132,3120,285,.458*H),g(N+.011,.65*z,36,540,118,.87*H,.005)}function L(N,H,z=1,re=1){g(N,.082*re,1160,8700,1700,.25*H,6e-4);for(let[Y,X,te]of[[326,.097,.31],[737,.051,.42],[1418,.038,.26],[3011,.018,.23]])T(N,te*re,Y*z,Y*z*.984,H*X,9e-4)}function F(N,H,z,re,Y=M){let X=(te,fe,be)=>{let Q=te*z*(.978+.044*a());T(N,fe*re,Q*1.042,Q,H*be,.0017,.004,"sine",Y)};X(166,.44,.139),X(289,.55,.094),X(488,.38,.067),X(1102,.32,.043),X(1726,.224,.029),g(N,.091*re,540,6260,673,.191*H,7e-4,.005,Y)}function B(N,H){let z=H?1.22:1,re=.96+M*.22,Y=.067+a()*.018;g(0,.074,86,3690,527,.38*N,.001,.004),T(0,.115,246,110,.19*N,.001,.005,"triangle"),F(.006,N*.83,re*.85,z),g(.012,.509*z,48,711,107,.794*N,.009,.031),T(.014,.31*z,117,62,.192*N,.009,.013),T(.026,.65*z,69,37,.239*N,.012,.056,"sine",M*.27),T(.041,.41*z,175,101,.119*N,.018,.048,"triangle"),L(Y,.49*N,re*1.31,.59),g(Y,.201,97,1712,455,.365*N,.002,.009),g(Y+.033,.46*z,811,4697,690,.12*N,.024,.061,-M),H?(F(.155,.45*N,.72,.89,-M),g(.117,.69,160,2209,311,.217*N,.012,.041,-M),T(.16,.38,120,52,.104*N,.005,.012,"triangle",0)):(T(.117,.33,189,458,.032*N,.069,.046,"triangle",-M),g(.172,.266,431,789,2396,.125*N,.073,.048,-M))}function I(N,H,z){for(let re=0;re<H;re++){let Y=N+a()**1.27*.87,X=(.4+a()*.6)*z,te=a()*1.8-.9,fe=620+a()*2820;g(Y,.054+a()*.1,1680,6900,1990,X*.21,7e-4,0,te),T(Y,.063+a()*.14,fe,fe*.84,X*.048,6e-4,0,"sine",te)}}switch(p){case"amb":g(0,24.7,34,225,386,.174,.72,22.4,-.38),g(0,24.7,64,360,188,.153,.77,22.3,.41),g(0,24.7,415,1320,2040,.034,.89,22.03,.13);for(let N=0;N<7;N++)g(N*3.06,5.31,162,541,1447,.149,1.51,.53,N%2?.78:-.78);break;case"start":F(0,.92,.78,1.28,-.38),L(.218,.7,1.2),g(.009,.27,73,424,105,.96,.013,.08),T(.026,.55,78,41,.237,.011,.023),g(.025,.96,263,5510,433,.304,.016,.089),T(.11,1.92,35,111,.23,.39,.21,"triangle"),T(.23,1.66,94,631,.043,.43,.087,"triangle",-.38),g(.32,1.51,63,125,2013,.44,.67,.08,.34),P(1.19,1.08,1.51),F(1.215,1.17,.65,1.6),L(1.36,.76,1.09,.74),g(1.25,1.7,134,4260,306,.25,.015,.23);break;case"step":B(1.29,!1);break;case"plant":M=-r*.17,B(1.12,!0);break;case"block":{let N=.18+a()*.58,H=1390+a()*990;g(.041,.079,1070,8250,1978,.314,.001,.003,N),T(.043,.118,H*1.23,H*.49,.083,8e-4,.003,"sine",N),T(.045,.164,H*.42,H*.39,.075,6e-4,.002,"triangle",N*.76),g(.047,.102,283,1635,469,.22,.002,.004,N),a()<.27&&T(.074,.166,3404,962,.047,.002,.011,"sine",N*.53);break}case"gun":case"miss":T(0,.094,211,54,.272),T(.003,.134,89,36,.177),g(0,.081,265,5680,609,.43,8e-4,.007),g(.003,.112,99,1488,448,.55,.001,.013),T(.017,.061,728,354,.062,8e-4,0,"triangle"),p==="gun"&&g(.046,.07,1558,8304,1456,.139,.001,0,.21+a()*.17);break;case"draw":L(0,.67,1.67,.85),b&&F(.017,.65,1.1,.76,.42),g(.02,.347,570,1480,5513,.21,.133,.037,.53),T(0,.361,115,504,.091,.132,.018,"triangle",.46);break;case"cut":b&&(g(.044,.51,84,330,1277,.59,.085,.048,.12),T(.035,.282,98,47,.15,.067,.026,"triangle",.21)),g(0,.316,57,403,1936,.71,.109,.024,.55),g(.064,.355,223,5612,494,.42,.098,.032,-.25),T(.011,.352,331,57,.129,.117,.018,"triangle",.23);break;case"strike":P(0,1.04,1.23),L(.001,1.33,1.76,1.82),F(.017,1.35,.89,1.81),L(.052,.76,.62,1.6),g(.016,.47,345,7020,1214,.29,.001,.022),T(.047,.638,101,40,.159,.012,.024,"triangle"),b&&(g(.041,.66,84,960,187,.65,.013,.035),F(.102,.71,.54,1.84,-.25),L(.145,.58,1.55,1.66)),I(.084,b?13:8,.77);break;case"load":L(0,.94,.85,.74),g(.022,.648,218,611,2589,.305,.405,.086,.33),T(.018,.637,78,199,.137,.353,.078,"triangle",.28),T(.077,.562,274,971,.049,.319,.045,"triangle",.45);for(let N of[.128,.277,.401,.493,.552])g(N,.078,441,5110,673,.143,.002,.004,.41);break;case"ready":F(0,1.28,1.79,.92,.34),L(.046,1.07,2.13,1.56),g(.003,.314,479,5562,704,.266,.006,.027),T(.024,.21,193,83,.142,.006,.012,"triangle");break;case"break":g(.071,.167,357,7718,1209,.36,.001,.018,.23),F(.096,1.25,1.39,1.19,.47),L(.153,1.17,1.81,1.39),F(.221,1.15,.69,1.38,-.31),g(.243,.638,192,2661,481,.258,.01,.084,-.36),I(.155,18,.86);break;case"evade":g(0,.25,431,7690,1211,.355,.019,.041,.74),T(.008,.363,1396,168,.087,.023,.023,"triangle",.45),g(.041,.47,243,2618,373,.51,.072,.021,-.68),T(.083,.36,437,61,.124,.017,.017,"triangle",-.58),L(.103,1.04,2.22,1.73);break;case"boost":P(0,.82,.81);for(let N of[-1,1])g(.012,.785,57,1130,471,.66,.033,.368,.39*N),g(.023,.727,603,8954,1330,.187,.053,.201,.47*N),T(.03,.72,137+9*N,715,.031,.091,.185,"triangle",N*.51);break;case"brake":P(0,.55),F(.012,.93,.68,1.28),g(0,.627,411,8046,742,.281,.008,.094),g(.041,.394,119,1780,289,.309,.009,.077),T(0,.462,974,245,.064,.027,.054,"triangle"),T(.075,.405,293,85,.092,.023,.027,"triangle",-.22),L(.17,.58,.64,.82),I(.035,7,.56);break;case"warn":for(let N of[0,.57]){for(let H of[284,297])T(N,.503,H,H*1.18,.097,.05,.18,"sawtooth"),T(N+.23,.235,H*1.18,H*.63,.088,.011,.046,"triangle");g(N,.391,137,843,337,.22,.075,.079)}break;case"rush":P(0,.83),g(.015,1.52,36,168,1530,.854,.481,.319),g(.031,1.328,242,876,4217,.218,.557,.153);for(let N=0;N<6;N++)L(.085+N*.155,.34+a()*.24,.54+a()*.22,.84);break;case"stop":case"hurt":P(0,1.24,1.37),L(.03,1.18,.58,1.87),g(.042,.816,134,2288,316,.49,.016,.081),I(.041,6,.54);break;case"kill":P(.065,1.21,1.9),P(.283,.95,1.7),P(.555,.87,1.91),g(.092,2.14,31,1397,104,.756,.046,.41),g(.154,1.78,135,6373,237,.355,.015,.204),g(.39,2.06,286,2708,653,.22,.09,.181),T(.106,1.83,62,28,.243,.076,.036),L(.72,.93,.41,1.95),I(.183,26,1),I(.886,11,.71);break}}}var t0=new URLSearchParams(location.search),Fi=t0.has("replay"),$m=(...i)=>new V(...i),{sin:$o,cos:Qo,hypot:Qm}=Math,e0=document.getElementById("play"),Ts=Math.min(1920,Math.max(1024,Math.floor(innerWidth*devicePixelRatio))),Ws=Math.round(Ts*9/16),el=1,n0=document.getElementById("loading");async function cM(){let i=new ih({antialias:!matchMedia("(pointer:coarse)").matches,alpha:!1,powerPreference:"high-performance"});i.toneMapping=Eo,i.toneMappingExposure=1.015,i.shadowMap.enabled=!0,i.shadowMap.type=hr,i.setSize(Ts,Ws,!1);let e=document.createElement("canvas");e.width=Ts,e.height=Ws,e0.append(i.domElement,e);let t=Xm(e,!Fi),n=matchMedia("(pointer:coarse)").matches;function s(){let ne=Math.min(devicePixelRatio,(n?1152:1824)/Math.max(innerWidth,innerHeight));Ts=Math.max(1,Math.round(innerWidth*ne)),Ws=Math.max(1,Math.round(innerHeight*ne)),(Ts!==e.width||Ws!==e.height)&&(e.width=Ts,e.height=Ws),i.setSize(Math.round(Ts*el),Math.round(Ws*el),!1)}s(),addEventListener("resize",s);let r=new nr,a=new _n(42,16/9,.18,360),o=new pa(i),c=new ch;r.environment=o.fromScene(c,.043).texture,r.environmentIntensity=.4,r.environmentRotation.y=1.3,o.dispose(),c.dispose();let l=Ym(r),h=(ne,se,ve,ue,q)=>{let le=new cr(ue,q);return le.position.set(ne,se,ve),r.add(le,le.target),le},d=h(-30,47,26,16770767,2.42);d.castShadow=!0,d.shadow.mapSize.set(n?1024:2048,n?1024:2048),d.shadow.intensity=.83,Object.assign(d.shadow.camera,{left:-46,right:46,top:46,bottom:-46,near:.5,far:206}),d.shadow.normalBias=.026,d.shadow.bias=-19e-5,d.shadow.radius=1.85,d.shadow.camera.updateProjectionMatrix(),h(31,17,-42,9685759,2.05),h(-46,13,-34,16750411,1.75),r.add(new So(11847916,8870722,.53));let u=document.getElementById("asset"),f;if(u.dataset.url){let ne=await fetch(u.dataset.url);if(!ne.ok)throw Error("model "+ne.status);let se=new Uint8Array(await ne.arrayBuffer());f=se[0]===31?await new Response(new Blob([se]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():se.buffer}else{let ne=u.textContent.trim();f=(Uint8Array.fromBase64?Uint8Array.fromBase64(ne):Uint8Array.from(atob(ne),se=>se.charCodeAt(0))).buffer}u.remove();let p=(await new ah().parseAsync(f,"")).scene;Lm(p);let _=new Set;p.traverse(ne=>{ne.isMesh&&(ne.castShadow=!0,ne.receiveShadow=!0,_.add(ne.material))}),r.add(p),p.updateMatrixWorld(!0),Dm(_),Nm(p);let m=Jm(p),x=km(p),v=Km();r.add(v.root);let b=qm(r,m,p,v.root),S=Em(r),E=Cm(r,m,p),M=Im(r),y=wm(r,v.root),g=Ma(3),T=0,P=Fi,L=!1,F=null,B=null,I=!1,N,H=If(a,g),z=!Fi,re={counter:"stop",cleave:"strike",scrap:"break",rupture:"stop",blast:"block",sting:"gun",lift:"boost",plunge:"cut",slam:"stop",land:"plant",salvo:"rush",flare:"rush"},Y={},X=(ne,se=1)=>{if(!B||I)return;let ve=re[ne]||ne,ue=F.currentTime;if(["scrap","wound","blast","sting","rupture"].includes(ne)){if(ue-(Y[ne]??-1)<.084)return;Y[ne]=ue}ne!=="wound"&&(ne==="slam"&&B("strike",ue+.05,1.55),ne==="salvo"&&B("boost",ue+.08,.63),B(ve,ue+.006,se))};function te(ne){I=ne,ne?F?.suspend():!F&&window.AudioContext?(F=new AudioContext,B=jm(F),X("amb"),F.resume()):F?.resume()}let fe=0,Q=Fi?null:Wm((ne,se,ve)=>{x.apply(ne,se),g=Ma(ne),ve&&!N?.muted&&(te(!1),X("plant",.48))},e0);Fi&&x.apply(3,0);let D=$m(),A={},k=()=>({frame:Math.round(g.w*60),time:+g.w.toFixed(3),phase:g.phase,bossPhase:g.b.phase,player:g.p.hp,boss:g.b.hp,distance:jt(g.p,g.target),wave:g.wave,hazard:g.heatWarning,remaining:g.remaining,foes:g.mobs.length,alt:g.p.y,dive:g.p.dive,stats:{...g.stats},cooldown:g.missileCd,locks:g.locks,energy:g.p.energy,aim:g.target.kind||g.phase,angle:g.p.yaw,lost:g.lost,end:g.ending,win:g.win,draws:i.info.render.calls,tris:i.info.render.triangles});function O(ne=!0,se=!1){let ve=se?{}:Fi?Sm(g):N.read();ve.view&&(g.leftView=!g.leftView);let ue=se?pn:bm(g,ve),{p:q,b:le,w:oe,t:we}=g;!se&&ue&&g.t>0&&Math.floor(g.t/23)!==Math.floor((g.t-pn)/23)&&g.t>22&&X("amb"),T+=ue,p.position.set(q.x,q.y,q.z),p.rotation.y=q.yaw,v.root.position.set(le.x,le.y,le.z),v.root.rotation.y=le.yaw;let Ie=q.ux*Qo(q.yaw)-q.uz*$o(q.yaw),U=q.ux*$o(q.yaw)+q.uz*Qo(q.yaw),Ge=q.ax*Qo(q.yaw)-q.az*$o(q.yaw),Ve=q.ax*$o(q.yaw)+q.az*Qo(q.yaw),nt=q.seq%2===0,Re=m.pose({t:T,dt:ue,speed:Qm(Ie,U),vx:Ie,vz:U,ax:Ge,az:Ve,lean:rt(Ie/18,-1,1),boost:q.boost,brake:q.brake,hit:q.hit/.52,slash:q.slash,fire:q.shot/.089,alt:q.y,vy:q.vy,lift:q.lift,dive:q.dive,land:q.land,aimPitch:Math.atan2(g.aimY-q.y-7,Math.max(3,jt(q,g.target))),aim:ve.gun&&q.slash<0?1:0,reverse:nt,heavy:q.heavy,load:q.load,stagger:g.lost?1:q.hit/.52,x:q.x,z:q.z,yaw:q.yaw});!se&&!q.y&&q.land<.2&&Re.land&&we>=0&&g.events.push({kind:"step",power:Re.land,side:Re.side}),v.update({t:T,speed:le.speed,wind:le.wind,charge:le.charge,stun:le.stun,hit:.23*(le.hit/.14)**2,dead:le.dead,reverse:nt,recoil:le.recoil,stagger:le.stagger}),x.tick(g,ue),v.root.visible=!se&&g.phase!=="pack",p.updateMatrixWorld(!0),v.root.updateMatrixWorld(!0),y(g,ue,se),b(g,ue,ne),S(g,ue,ne,se),E(g,ue,ne,se),M(g,ue,ne,se);for(let at of g.events)at.kind!=="touchdown"&&at.kind!=="arrival"&&X(at.kind,at.power),A[at.kind]=(A[at.kind]||0)+1;if(H(g,ue,Ts/Ws,se,!Fi),!!ne){if(se){let at=Ts/Ws,Xe=at<=1;fe+=(Q.angle-fe)*.32;let Le=q.yaw-.51+fe,C=Xe?22:19.7,w=Xe?document.getElementById("bench").getBoundingClientRect().top/innerHeight:1,j=Xe?rt(Math.min(w-.082,at*.85),.25,.52):rt(.65*at,.6,.759),Se=Xe?.5-(w+.06)/2:.024,_e=Xe?0:innerHeight<=545?.217:.188;a.position.set(q.x+$o(Le)*C,5.3,q.z+Qo(Le)*C),a.lookAt(q.x,6.55,q.z),a.fov=2*Math.atan(13.1/(C*2*j))*180/Math.PI,a.setViewOffset(1e3*at,1e3,-_e*at*1e3,Se*1e3,1e3*at,1e3),a.updateProjectionMatrix(),a.updateMatrixWorld(!0)}l(T,p.position),d.target.position.set(q.x,3+q.y*.32,q.z),d.position.copy(d.target.position).add($m(-48,76,43)),i.render(r,a),D.set(g.target.x,g.aimY,g.target.z).project(a),se?e.getContext("2d").clearRect(0,0,e.width,e.height):t(g,D,!1,N?.touch)}}let W=performance.now(),$=0,ee=0,J=0,Me=(ne=!1,se=!1)=>{g=Ma(Q.mask),g.w=se?0:va-1.27,g.t=g.w-va,H=If(a,g),b.reset(),T=0,L=!1,P=!se,z=se;for(let ve in A)delete A[ve];te(ne||se),se||X("start"),$=ee=J=0,W=performance.now()};if(Fi){let ne=document.createElement("button");ne.textContent="\uC9C1\uC811 \uCD9C\uACA9\u3000\u2192",ne.style.cssText="position:absolute;right:2%;top:20%;font-weight:bold;font-size:clamp(11px,1.1vw,17px);color:white;background:#101725ce;padding:8px 14px;border:1px solid #ffffff66",ne.onclick=()=>location.replace(location.pathname),document.body.append(ne),addEventListener("pointerdown",()=>te(!1),{once:!0})}Fi||(N=Pm({launch:Me,sound:te,garage:Q,suspend(ne,se=!1){L=ne,te(ne||se),W=performance.now()}})),z&&O(!0,!0),n0.remove(),t0.has("test")&&(window.vgStatus=()=>({...k(),mode:N?.mode,mask:g.mask,mass:g.mass,maxHp:g.p.maxHp,counters:g.stats.counters,...Q?.status(),events:{...A},hp:g.p.hp,load:g.p.load,boost:g.p.boost,x:g.p.x,z:g.p.z,h:g.b.hp,speed:Qm(g.p.ux,g.p.uz),width:i.domElement.width,height:i.domElement.height})),W=performance.now();function ie(ne){let se=Math.max(0,Math.min(.14,(ne-W)/1e3));if(W=ne,z&&(!ee||ne-ee>50))O(!0,!0),ee=ne;else if(P&&!L&&g.ending<4.3){for($+=se;$+1e-8>=pn;)$-=pn,O($+1e-8<pn);if(!Fi&&g.ending>1.96&&(N.finish(g),P=!1),ee||(ee=ne),++J>=26){let ve=J*1e3/Math.max(1,ne-ee);ee=ne,J=0,ve<41&&el>.56&&(el=Math.max(.56,el*.84),s())}}Fi&&g.ending>3.6||requestAnimationFrame(ie)}requestAnimationFrame(ie)}cM().catch(i=>{console.error(i),n0.textContent="\uAE30\uCCB4\uB97C \uC900\uBE44\uD558\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. WebGL 2 \uC9C0\uC6D0 \uD658\uACBD\uC744 \uD655\uC778\uD574 \uC8FC\uC138\uC694."});})();
