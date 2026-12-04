var Ns="188dev";var bc=0,_l=1,Tc=2;var Yn=1,Ac=2,cr=3,Bi=0,Lt=1,Ai=2,bn=0,Zn=1,kr=2,vl=3,yl=4,wc=5;var Jn=100,Ec=101,Rc=102,Cc=103,Ic=104,Pc=200,Lc=201,Dc=202,Nc=203,$o=204,Qo=205,Fc=206,Uc=207,Oc=208,Bc=209,zc=210,Gc=211,kc=212,Vc=213,Hc=214,Fs=0,Us=1,Os=2,Kn=3,Bs=4,zs=5,Gs=6,ks=7,hr=0,Wc=1,Xc=2,Wi=0,jo=1,ea=2,ta=3,Vr=4,ia=5,na=6,ra=7;var sa=300,tn=301,Ln=302,Vs=303,Hs=304,Dn=1000,yi=1001,Hr=1002,Nt=1003,Ml=1004;var Wr=1005;var Ot=1006,Ws=1007;var Pi=1008;var Zt=1009,oa=1010,aa=1011,Nn=1012,Xr=1013,ii=1014,Jt=1015,mi=1016,qr=1017,Yr=1018,fn=1020,la=35902,ca=35899,ha=1021,ua=1022,gi=1023,zi=1026,Xi=1027,Zr=1028,ur=1029,qi=1030,Jr=1031;var Kr=1033,$r=33776,Qr=33777,jr=33778,es=33779,Xs=35840,qs=35841,Ys=35842,Zs=35843,Js=36196,Ks=37492,$s=37496,Qs=37488,js=37489,fr=37490,eo=37491,to=37808,io=37809,no=37810,ro=37811,so=37812,oo=37813,ao=37814,lo=37815,co=37816,ho=37817,uo=37818,fo=37819,po=37820,mo=37821,go=36492,xo=36494,_o=36495,vo=36283,yo=36284,dr=36285,Mo=36286;var pr=2300,fa=2301,da=2302,Sl=2303,pa=2400,ma=2401,ga=2402;var qc=3200;var dn=0,Yc=1,nn="",xi="srgb",mr="srgb-linear",gr="linear",xt="srgb";var xa=7680;var Zc=519,Jc=512,Kc=513,$c=514,_a=515,Qc=516,jc=517,va=518,ya=519,Ma=35044;var bl="300 es",_i=2000,Tn=2001;function th(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Gp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Gp.Float16Array=Float16Array;function Tl(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function xr(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Al(){let e=xr("canvas");return e.style.display="block",e}var eh={},ts=null;function So(...e){let t="THREE."+e.shift();if(ts)ts("log",t,...e);else console.log(t,...e)}function ih(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let i=e[1];if(i&&i.isStackTrace)e[0]+=" "+i.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Se(...e){e=ih(e);let t="THREE."+e.shift();if(ts)ts("warn",t,...e);else{let i=e[0];if(i&&i.isStackTrace)console.warn(i.getError(t));else console.warn(t,...e)}}function Oe(...e){e=ih(e);let t="THREE."+e.shift();if(ts)ts("error",t,...e);else{let i=e[0];if(i&&i.isStackTrace)console.error(i.getError(t));else console.error(t,...e)}}function Gi(...e){let t=e.join(" ");if(t in eh)return;eh[t]=!0,Se(...e)}function nh(e,t,i){return new Promise(function(n,r){function s(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:r();break;case e.TIMEOUT_EXPIRED:setTimeout(s,i);break;default:n()}}setTimeout(s,i)})}var rh={[Fs]:Fs,[Os]:Gs,[Bs]:Bs,[Kn]:zs,[Us]:Us,[Gs]:Os,[ks]:ks,[zs]:Kn};class ni{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let i=this._listeners;if(i[e]===void 0)i[e]=[];if(i[e].indexOf(t)===-1)i[e].push(t)}hasEventListener(e,t){let i=this._listeners;if(i===void 0)return!1;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let r=n.indexOf(t);if(r!==-1)n.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let r=0,s=n.length;r<s;r++)n[r].call(this,e);e.target=null}}}var wi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var is=Math.PI/180,_r=180/Math.PI;function Li(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wi[e&255]+wi[e>>8&255]+wi[e>>16&255]+wi[e>>24&255]+"-"+wi[t&255]+wi[t>>8&255]+"-"+wi[t>>16&15|64]+wi[t>>24&255]+"-"+wi[i&63|128]+wi[i>>8&255]+"-"+wi[i>>16&255]+wi[i>>24&255]+wi[n&255]+wi[n>>8&255]+wi[n>>16&255]+wi[n>>24&255]).toLowerCase()}function tt(e,t,i){return Math.max(t,Math.min(i,e))}function sh(e,t){return(e%t+t)%t}function Sa(e,t,i){return(1-i)*e+i*t}function oh(e){return Math.pow(2,Math.floor(Math.log2(e)))}function bo(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wl(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=bo(t);if(i===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function El(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=bo(t);if(i===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}class me{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*i-s*n+e.x,this.y=r*n+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Kt{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,s,o){let a=i[n+0],l=i[n+1],c=i[n+2],f=i[n+3],p=r[s+0],h=r[s+1],g=r[s+2],v=r[s+3];if(f!==v||a!==p||l!==h||c!==g){let S=a*p+l*h+c*g+f*v;if(S<0)p=-p,h=-h,g=-g,v=-v,S=-S;let u=1-o;if(S<0.9995){let d=Math.acos(S),b=Math.sin(d);u=Math.sin(u*d)/b,o=Math.sin(o*d)/b,a=a*u+p*o,l=l*u+h*o,c=c*u+g*o,f=f*u+v*o}else{a=a*u+p*o,l=l*u+h*o,c=c*u+g*o,f=f*u+v*o;let d=1/Math.sqrt(a*a+l*l+c*c+f*f);a*=d,l*=d,c*=d,f*=d}}e[t]=a,e[t+1]=l,e[t+2]=c,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,n,r,s){let o=i[n],a=i[n+1],l=i[n+2],c=i[n+3],f=r[s],p=r[s+1],h=r[s+2],g=r[s+3];return e[t]=o*g+c*f+a*h-l*p,e[t+1]=a*g+c*p+l*f-o*h,e[t+2]=l*g+c*h+o*p-a*f,e[t+3]=c*g-o*f-a*p-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:i,_y:n,_z:r,_order:s}=e,{cos:o,sin:a}=Math,l=o(i/2),c=o(n/2),f=o(r/2),p=a(i/2),h=a(n/2),g=a(r/2);switch(s){case"XYZ":this._x=p*c*f+l*h*g,this._y=l*h*f-p*c*g,this._z=l*c*g+p*h*f,this._w=l*c*f-p*h*g;break;case"YXZ":this._x=p*c*f+l*h*g,this._y=l*h*f-p*c*g,this._z=l*c*g-p*h*f,this._w=l*c*f+p*h*g;break;case"ZXY":this._x=p*c*f-l*h*g,this._y=l*h*f+p*c*g,this._z=l*c*g+p*h*f,this._w=l*c*f-p*h*g;break;case"ZYX":this._x=p*c*f-l*h*g,this._y=l*h*f+p*c*g,this._z=l*c*g-p*h*f,this._w=l*c*f+p*h*g;break;case"YZX":this._x=p*c*f+l*h*g,this._y=l*h*f+p*c*g,this._z=l*c*g-p*h*f,this._w=l*c*f-p*h*g;break;case"XZY":this._x=p*c*f-l*h*g,this._y=l*h*f-p*c*g,this._z=l*c*g+p*h*f,this._w=l*c*f+p*h*g;break;default:Se("Quaternion: .setFromEuler() encountered an unknown order: "+s)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],f=t[10],p=i+o+f;if(p>0){let h=0.5/Math.sqrt(p+1);this._w=0.25/h,this._x=(c-a)*h,this._y=(r-l)*h,this._z=(s-n)*h}else if(i>o&&i>f){let h=2*Math.sqrt(1+i-o-f);this._w=(c-a)/h,this._x=0.25*h,this._y=(n+s)/h,this._z=(r+l)/h}else if(o>f){let h=2*Math.sqrt(1+o-i-f);this._w=(r-l)/h,this._x=(n+s)/h,this._y=0.25*h,this._z=(a+c)/h}else{let h=2*Math.sqrt(1+f-i-o);this._w=(s-n)/h,this._x=(r+l)/h,this._y=(a+c)/h,this._z=0.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;if(i<0.00000001)if(i=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=i;else this._x=0,this._y=-e.z,this._z=e.y,this._w=i;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:i,_y:n,_z:r,_w:s}=e,{_x:o,_y:a,_z:l,_w:c}=t;return this._x=i*c+s*o+n*l-r*a,this._y=n*c+s*a+r*o-i*l,this._z=r*c+s*l+i*a-n*o,this._w=s*c-i*o-n*a-r*l,this._onChangeCallback(),this}slerp(e,t){let{_x:i,_y:n,_z:r,_w:s}=e,o=this.dot(e);if(o<0)i=-i,n=-n,r=-r,s=-s,o=-o;let a=1-t;if(o<0.9995){let l=Math.acos(o),c=Math.sin(l);a=Math.sin(a*l)/c,t=Math.sin(t*l)/c,this._x=this._x*a+i*t,this._y=this._y*a+n*t,this._z=this._z*a+r*t,this._w=this._w*a+s*t,this._onChangeCallback()}else this._x=this._x*a+i*t,this._y=this._y*a+n*t,this._z=this._z*a+r*t,this._w=this._w*a+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){if(i===void 0)i=this.z;return this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ah.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ah.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,s=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*s,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*s,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,{x:r,y:s,z:o,w:a}=e,l=2*(s*n-o*i),c=2*(o*t-r*n),f=2*(r*i-s*t);return this.x=t+a*l+s*f-o*c,this.y=i+a*c+o*l-r*f,this.z=n+a*f+r*c-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:i,y:n,z:r}=e,{x:s,y:o,z:a}=t;return this.x=n*a-r*o,this.y=r*s-i*a,this.z=i*o-n*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Rl.copy(this).projectOnVector(e),this.sub(Rl)}reflect(e){return this.sub(Rl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Rl=new C,ah=new Kt;class qe{static{this.prototype.isMatrix3=!0}constructor(e,t,i,n,r,s,o,a,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,i,n,r,s,o,a,l)}set(e,t,i,n,r,s,o,a,l){let c=this.elements;return c[0]=e,c[1]=n,c[2]=o,c[3]=t,c[4]=r,c[5]=a,c[6]=i,c[7]=s,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,s=i[0],o=i[3],a=i[6],l=i[1],c=i[4],f=i[7],p=i[2],h=i[5],g=i[8],v=n[0],S=n[3],u=n[6],d=n[1],b=n[4],w=n[7],A=n[2],E=n[5],P=n[8];return r[0]=s*v+o*d+a*A,r[3]=s*S+o*b+a*E,r[6]=s*u+o*w+a*P,r[1]=l*v+c*d+f*A,r[4]=l*S+c*b+f*E,r[7]=l*u+c*w+f*P,r[2]=p*v+h*d+g*A,r[5]=p*S+h*b+g*E,r[8]=p*u+h*w+g*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],s=e[4],o=e[5],a=e[6],l=e[7],c=e[8];return t*s*c-t*o*l-i*r*c+i*o*a+n*r*l-n*s*a}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],s=e[4],o=e[5],a=e[6],l=e[7],c=e[8],f=c*s-o*l,p=o*a-c*r,h=l*r-s*a,g=t*f+i*p+n*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=f*v,e[1]=(n*l-c*i)*v,e[2]=(o*i-n*s)*v,e[3]=p*v,e[4]=(c*t-n*a)*v,e[5]=(n*r-o*t)*v,e[6]=h*v,e[7]=(i*a-l*t)*v,e[8]=(s*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,s,o){let a=Math.cos(r),l=Math.sin(r);return this.set(i*a,i*l,-i*(a*s+l*o)+s+e,-n*l,n*a,-n*(-l*s+a*o)+o+t,0,0,1),this}scale(e,t){return Gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cl.makeScale(e,t)),this}rotate(e){return Gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cl.makeRotation(-e)),this}translate(e,t){return Gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cl.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Cl=new qe;var lh=new qe().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),ch=new qe().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function kp(){let e={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(r,s,o){if(this.enabled===!1||s===o||!s||!o)return r;if(this.spaces[s].transfer===xt)r.r=pn(r.r),r.g=pn(r.g),r.b=pn(r.b);if(this.spaces[s].primaries!==this.spaces[o].primaries)r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ);if(this.spaces[o].transfer===xt)r.r=vr(r.r),r.g=vr(r.g),r.b=vr(r.b);return r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){if(r===nn)return gr;return this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],i=[0.2126,0.7152,0.0722],n=[0.3127,0.329];return e.define({[mr]:{primaries:t,whitePoint:n,transfer:gr,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:xi},outputColorSpaceConfig:{drawingBufferColorSpace:xi}},[xi]:{primaries:t,whitePoint:n,transfer:xt,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:xi}}}),e}var at=kp();function pn(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function vr(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var ns;class ba{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{if(ns===void 0)ns=xr("canvas");ns.width=e.width,ns.height=e.height;let n=ns.getContext("2d");if(e instanceof ImageData)n.putImageData(e,0,0);else n.drawImage(e,0,0,e.width,e.height);i=ns}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let s=0;s<r.length;s++)r[s]=pn(r[s]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[i]=Math.floor(pn(t[i]/255)*255);else t[i]=pn(t[i]);return{data:t,width:e.width,height:e.height}}else return Se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Vp=0;class An{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let s=0,o=n.length;s<o;s++)if(n[s].isDataTexture)r.push(Il(n[s].image));else r.push(Il(n[s]))}else r=Il(n);i.url=r}if(!t)e.images[this.uuid]=i;return i}}function Il(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return ba.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return Se("Texture: Unable to serialize Texture."),{}}var Hp=0,Pl=new C;class Tt extends ni{constructor(e=Tt.DEFAULT_IMAGE,t=Tt.DEFAULT_MAPPING,i=yi,n=yi,r=Ot,s=Pi,o=gi,a=Zt,l=Tt.DEFAULT_ANISOTROPY,c=nn){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Li(),this.name="",this.source=new An(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pl).x}get height(){return this.source.getSize(Pl).y}get depth(){return this.source.getSize(Pl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Se(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Se(`Texture.setValues(): property '${t}' does not exist.`);continue}if(n&&i&&(n.isVector2&&i.isVector2))n.copy(i);else if(n&&i&&(n.isVector3&&i.isVector3))n.copy(i);else if(n&&i&&(n.isMatrix3&&i.isMatrix3))n.copy(i);else this[t]=i}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)i.userData=this.userData;if(!t)e.textures[this.uuid]=i;return i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sa)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Dn:e.x=e.x-Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case Hr:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Dn:e.y=e.y-Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case Hr:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Tt.DEFAULT_IMAGE=null;Tt.DEFAULT_MAPPING=sa;Tt.DEFAULT_ANISOTROPY=1;class Mt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n+s[12]*r,this.y=s[1]*t+s[5]*i+s[9]*n+s[13]*r,this.z=s[2]*t+s[6]*i+s[10]*n+s[14]*r,this.w=s[3]*t+s[7]*i+s[11]*n+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=tt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);if(i<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/i,this.y=e.y/i,this.z=e.z/i;return this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,s=0.01,o=0.1,a=e.elements,l=a[0],c=a[4],f=a[8],p=a[1],h=a[5],g=a[9],v=a[2],S=a[6],u=a[10];if(Math.abs(c-p)<0.01&&Math.abs(f-v)<0.01&&Math.abs(g-S)<0.01){if(Math.abs(c+p)<0.1&&Math.abs(f+v)<0.1&&Math.abs(g+S)<0.1&&Math.abs(l+h+u-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,w=(h+1)/2,A=(u+1)/2,E=(c+p)/4,P=(f+v)/4,m=(g+S)/4;if(b>w&&b>A)if(b<0.01)i=0,n=0.707106781,r=0.707106781;else i=Math.sqrt(b),n=E/i,r=P/i;else if(w>A)if(w<0.01)i=0.707106781,n=0,r=0.707106781;else n=Math.sqrt(w),i=E/n,r=m/n;else if(A<0.01)i=0.707106781,n=0.707106781,r=0;else r=Math.sqrt(A),i=P/r,n=m/r;return this.set(i,n,r,t),this}let d=Math.sqrt((S-g)*(S-g)+(f-v)*(f-v)+(p-c)*(p-c));if(Math.abs(d)<0.001)d=1;return this.x=(S-g)/d,this.y=(f-v)/d,this.z=(p-c)/d,this.w=Math.acos((l+h+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class To extends ni{constructor(e=1,t=1,i={}){super();i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ot,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Tt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ot,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++){let s=this.textures[n],o=s.images?s.images[0]:s.image;if(o.width=e,o.height=t,o.depth=i,s.isData3DTexture!==!0)s.isArrayTexture=o.depth>1}this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new An(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ri extends To{constructor(e=1,t=1,i={}){super(e,t,i);this.isWebGLRenderTarget=!0}}class yr extends Tt{constructor(e=null,t=1,i=1,n=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class rs extends Tt{constructor(e=null,t=1,i=1,n=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class $e{static{this.prototype.isMatrix4=!0}constructor(e,t,i,n,r,s,o,a,l,c,f,p,h,g,v,S){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,i,n,r,s,o,a,l,c,f,p,h,g,v,S)}set(e,t,i,n,r,s,o,a,l,c,f,p,h,g,v,S){let u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=n,u[1]=r,u[5]=s,u[9]=o,u[13]=a,u[2]=l,u[6]=c,u[10]=f,u[14]=p,u[3]=h,u[7]=g,u[11]=v,u[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $e().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/ss.setFromMatrixColumn(e,0).length(),r=1/ss.setFromMatrixColumn(e,1).length(),s=1/ss.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:i,y:n,z:r}=e,s=Math.cos(i),o=Math.sin(i),a=Math.cos(n),l=Math.sin(n),c=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let p=s*c,h=s*f,g=o*c,v=o*f;t[0]=a*c,t[4]=-a*f,t[8]=l,t[1]=h+g*l,t[5]=p-v*l,t[9]=-o*a,t[2]=v-p*l,t[6]=g+h*l,t[10]=s*a}else if(e.order==="YXZ"){let p=a*c,h=a*f,g=l*c,v=l*f;t[0]=p+v*o,t[4]=g*o-h,t[8]=s*l,t[1]=s*f,t[5]=s*c,t[9]=-o,t[2]=h*o-g,t[6]=v+p*o,t[10]=s*a}else if(e.order==="ZXY"){let p=a*c,h=a*f,g=l*c,v=l*f;t[0]=p-v*o,t[4]=-s*f,t[8]=g+h*o,t[1]=h+g*o,t[5]=s*c,t[9]=v-p*o,t[2]=-s*l,t[6]=o,t[10]=s*a}else if(e.order==="ZYX"){let p=s*c,h=s*f,g=o*c,v=o*f;t[0]=a*c,t[4]=g*l-h,t[8]=p*l+v,t[1]=a*f,t[5]=v*l+p,t[9]=h*l-g,t[2]=-l,t[6]=o*a,t[10]=s*a}else if(e.order==="YZX"){let p=s*a,h=s*l,g=o*a,v=o*l;t[0]=a*c,t[4]=v-p*f,t[8]=g*f+h,t[1]=f,t[5]=s*c,t[9]=-o*c,t[2]=-l*c,t[6]=h*f+g,t[10]=p-v*f}else if(e.order==="XZY"){let p=s*a,h=s*l,g=o*a,v=o*l;t[0]=a*c,t[4]=-f,t[8]=l*c,t[1]=p*f+v,t[5]=s*c,t[9]=h*f-g,t[2]=g*f-h,t[6]=o*c,t[10]=v*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wp,e,Xp)}lookAt(e,t,i){let n=this.elements;if(Yi.subVectors(e,t),Yi.lengthSq()===0)Yi.z=1;if(Yi.normalize(),$n.crossVectors(i,Yi),$n.lengthSq()===0){if(Math.abs(i.z)===1)Yi.x+=0.0001;else Yi.z+=0.0001;Yi.normalize(),$n.crossVectors(i,Yi)}return $n.normalize(),Ta.crossVectors(Yi,$n),n[0]=$n.x,n[4]=Ta.x,n[8]=Yi.x,n[1]=$n.y,n[5]=Ta.y,n[9]=Yi.y,n[2]=$n.z,n[6]=Ta.z,n[10]=Yi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,s=i[0],o=i[4],a=i[8],l=i[12],c=i[1],f=i[5],p=i[9],h=i[13],g=i[2],v=i[6],S=i[10],u=i[14],d=i[3],b=i[7],w=i[11],A=i[15],E=n[0],P=n[4],m=n[8],y=n[12],U=n[1],W=n[5],G=n[9],J=n[13],V=n[2],L=n[6],Y=n[10],re=n[14],H=n[3],ae=n[7],K=n[11],oe=n[15];return r[0]=s*E+o*U+a*V+l*H,r[4]=s*P+o*W+a*L+l*ae,r[8]=s*m+o*G+a*Y+l*K,r[12]=s*y+o*J+a*re+l*oe,r[1]=c*E+f*U+p*V+h*H,r[5]=c*P+f*W+p*L+h*ae,r[9]=c*m+f*G+p*Y+h*K,r[13]=c*y+f*J+p*re+h*oe,r[2]=g*E+v*U+S*V+u*H,r[6]=g*P+v*W+S*L+u*ae,r[10]=g*m+v*G+S*Y+u*K,r[14]=g*y+v*J+S*re+u*oe,r[3]=d*E+b*U+w*V+A*H,r[7]=d*P+b*W+w*L+A*ae,r[11]=d*m+b*G+w*Y+A*K,r[15]=d*y+b*J+w*re+A*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],s=e[1],o=e[5],a=e[9],l=e[13],c=e[2],f=e[6],p=e[10],h=e[14],g=e[3],v=e[7],S=e[11],u=e[15],d=a*h-l*p,b=o*h-l*f,w=o*p-a*f,A=s*h-l*c,E=s*p-a*c,P=s*f-o*c;return t*(v*d-S*b+u*w)-i*(g*d-S*A+u*E)+n*(g*b-v*A+u*P)-r*(g*w-v*E+S*P)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[1],s=e[5],o=e[9],a=e[2],l=e[6],c=e[10];return t*(s*c-o*l)-i*(r*c-o*a)+n*(r*l-s*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;if(e.isVector3)n[12]=e.x,n[13]=e.y,n[14]=e.z;else n[12]=e,n[13]=t,n[14]=i;return this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],s=e[4],o=e[5],a=e[6],l=e[7],c=e[8],f=e[9],p=e[10],h=e[11],g=e[12],v=e[13],S=e[14],u=e[15],d=t*o-i*s,b=t*a-n*s,w=t*l-r*s,A=i*a-n*o,E=i*l-r*o,P=n*l-r*a,m=c*v-f*g,y=c*S-p*g,U=c*u-h*g,W=f*S-p*v,G=f*u-h*v,J=p*u-h*S,V=d*J-b*G+w*W+A*U-E*y+P*m;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/V;return e[0]=(o*J-a*G+l*W)*L,e[1]=(n*G-i*J-r*W)*L,e[2]=(v*P-S*E+u*A)*L,e[3]=(p*E-f*P-h*A)*L,e[4]=(a*U-s*J-l*y)*L,e[5]=(t*J-n*U+r*y)*L,e[6]=(S*w-g*P-u*b)*L,e[7]=(c*P-p*w+h*b)*L,e[8]=(s*G-o*U+l*m)*L,e[9]=(i*U-t*G-r*m)*L,e[10]=(g*E-v*w+u*d)*L,e[11]=(f*w-c*E-h*d)*L,e[12]=(o*y-s*W-a*m)*L,e[13]=(t*W-i*y+n*m)*L,e[14]=(v*b-g*A-S*d)*L,e[15]=(c*A-f*b+p*d)*L,this}scale(e){let t=this.elements,{x:i,y:n,z:r}=e;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),r=1-i,{x:s,y:o,z:a}=e,l=r*s,c=r*o;return this.set(l*s+i,l*o-n*a,l*a+n*o,0,l*o+n*a,c*o+i,c*a-n*s,0,l*a-n*o,c*a+n*s,r*a*a+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,s){return this.set(1,i,r,0,e,1,s,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,{_x:r,_y:s,_z:o,_w:a}=t,l=r+r,c=s+s,f=o+o,p=r*l,h=r*c,g=r*f,v=s*c,S=s*f,u=o*f,d=a*l,b=a*c,w=a*f,{x:A,y:E,z:P}=i;return n[0]=(1-(v+u))*A,n[1]=(h+w)*A,n[2]=(g-b)*A,n[3]=0,n[4]=(h-w)*E,n[5]=(1-(p+u))*E,n[6]=(S+d)*E,n[7]=0,n[8]=(g+b)*P,n[9]=(S-d)*P,n[10]=(1-(p+v))*P,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let s=ss.set(n[0],n[1],n[2]).length(),o=ss.set(n[4],n[5],n[6]).length(),a=ss.set(n[8],n[9],n[10]).length();if(r<0)s=-s;mn.copy(this);let l=1/s,c=1/o,f=1/a;return mn.elements[0]*=l,mn.elements[1]*=l,mn.elements[2]*=l,mn.elements[4]*=c,mn.elements[5]*=c,mn.elements[6]*=c,mn.elements[8]*=f,mn.elements[9]*=f,mn.elements[10]*=f,t.setFromRotationMatrix(mn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,n,r,s,o=_i,a=!1){let l=this.elements,c=2*r/(t-e),f=2*r/(i-n),p=(t+e)/(t-e),h=(i+n)/(i-n),g,v;if(a)g=r/(s-r),v=s*r/(s-r);else if(o===_i)g=-(s+r)/(s-r),v=-2*s*r/(s-r);else if(o===Tn)g=-s/(s-r),v=-s*r/(s-r);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,r,s,o=_i,a=!1){let l=this.elements,c=2/(t-e),f=2/(i-n),p=-(t+e)/(t-e),h=-(i+n)/(i-n),g,v;if(a)g=1/(s-r),v=s/(s-r);else if(o===_i)g=-2/(s-r),v=-(s+r)/(s-r);else if(o===Tn)g=-1/(s-r),v=-r/(s-r);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}var ss=new C,mn=new $e,Wp=new C(0,0,0),Xp=new C(1,1,1),$n=new C,Ta=new C,Yi=new C;var hh=new $e,uh=new Kt;class si{constructor(e=0,t=0,i=0,n=si.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,r=n[0],s=n[4],o=n[8],a=n[1],l=n[5],c=n[9],f=n[2],p=n[6],h=n[10];switch(t){case"XYZ":if(this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,h),this._z=Math.atan2(-s,r);else this._x=Math.atan2(p,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-tt(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(o,h),this._z=Math.atan2(a,l);else this._y=Math.atan2(-f,r),this._z=0;break;case"ZXY":if(this._x=Math.asin(tt(p,-1,1)),Math.abs(p)<0.9999999)this._y=Math.atan2(-f,h),this._z=Math.atan2(-s,l);else this._y=0,this._z=Math.atan2(a,r);break;case"ZYX":if(this._y=Math.asin(-tt(f,-1,1)),Math.abs(f)<0.9999999)this._x=Math.atan2(p,h),this._z=Math.atan2(a,r);else this._x=0,this._z=Math.atan2(-s,l);break;case"YZX":if(this._z=Math.asin(tt(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-f,r);else this._x=0,this._y=Math.atan2(o,h);break;case"XZY":if(this._z=Math.asin(-tt(s,-1,1)),Math.abs(s)<0.9999999)this._x=Math.atan2(p,l),this._y=Math.atan2(o,r);else this._x=Math.atan2(-c,h),this._y=0;break;default:Se("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,i===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,i){return hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uh.setFromEuler(this),this.setFromQuaternion(uh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}si.DEFAULT_ORDER="XYZ";class Mr{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var qp=0,fh=new C,os=new Kt,Fn=new $e,Aa=new C,Ao=new C,Yp=new C,Zp=new Kt,dh=new C(1,0,0),ph=new C(0,1,0),mh=new C(0,0,1),gh={type:"added"},Jp={type:"removed"},as={type:"childadded",child:null},Ll={type:"childremoved",child:null};class st extends ni{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=st.DEFAULT_UP.clone();let e=new C,t=new si,i=new Kt,n=new C(1,1,1);function r(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new $e},normalMatrix:{value:new qe}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=st.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=st.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.multiply(os),this}rotateOnWorldAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.premultiply(os),this}rotateX(e){return this.rotateOnAxis(dh,e)}rotateY(e){return this.rotateOnAxis(ph,e)}rotateZ(e){return this.rotateOnAxis(mh,e)}translateOnAxis(e,t){return fh.copy(e).applyQuaternion(this.quaternion),this.position.add(fh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dh,e)}translateY(e){return this.translateOnAxis(ph,e)}translateZ(e){return this.translateOnAxis(mh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(e,t,i){if(e.isVector3)Aa.copy(e);else Aa.set(e,t,i);let n=this.parent;if(this.updateWorldMatrix(!0,!1),Ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Fn.lookAt(Ao,Aa,this.up);else Fn.lookAt(Aa,Ao,this.up);if(this.quaternion.setFromRotationMatrix(Fn),n)Fn.extractRotation(n.matrixWorld),os.setFromRotationMatrix(Fn),this.quaternion.premultiply(os.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return Oe("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gh),as.child=e,this.dispatchEvent(as),as.child=null;else Oe("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jp),Ll.child=e,this.dispatchEvent(Ll),Ll.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Fn.multiply(e.parent.matrixWorld);return e.applyMatrix4(Fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gh),as.child=e,this.dispatchEvent(as),as.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}return}getObjectsByProperty(e,t,i=[]){if(this[e]===t)i.push(this);let n=this.children;for(let r=0,s=n.length;r<s;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,e,Yp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,Zp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:i,z:n}=e,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*n,r[13]+=i-r[1]*t-r[5]*i-r[9]*n,r[14]+=n-r[2]*t-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null){if(n.updateWorldMatrix(!0,!1)===!0)i=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||i){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,i=!0}if(t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e==="string",i={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let n={};if(n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)n.userData=this.userData;if(n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null)n.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)n.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)n.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)n.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map((o)=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map((o)=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)n.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)n.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)n.boundingBox=this.boundingBox.toJSON()}function r(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(e);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)n.background=this.background.toJSON();else if(this.background.isTexture)n.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)n.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let f=a[l];r(e.shapes,f)}else r(e.shapes,a)}}if(this.isSkinnedMesh){if(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(r(e.materials,this.material[a]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];n.animations.push(r(e.animations,a))}}if(t){let o=s(e.geometries),a=s(e.materials),l=s(e.textures),c=s(e.images),f=s(e.shapes),p=s(e.skeletons),h=s(e.animations),g=s(e.nodes);if(o.length>0)i.geometries=o;if(a.length>0)i.materials=a;if(l.length>0)i.textures=l;if(c.length>0)i.images=c;if(f.length>0)i.shapes=f;if(p.length>0)i.skeletons=p;if(h.length>0)i.animations=h;if(g.length>0)i.nodes=g}return i.object=n,i;function s(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}st.DEFAULT_UP=new C(0,1,0);st.DEFAULT_MATRIX_AUTO_UPDATE=!0;st.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Di extends st{constructor(){super();this.isGroup=!0,this.type="Group"}}var Kp={type:"move"};class ls{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,i){let n=null,r=null,s=null,o=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(let v of e.hand.values()){let S=t.getJointPose(v,i),u=this._getHandJoint(l,v);if(S!==null)u.matrix.fromArray(S.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=S.radius;u.visible=S!==null}let c=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=c.position.distanceTo(f.position),h=0.02,g=0.005;if(l.inputState.pinching&&p>h+g)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&p<=h-g)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(a!==null&&e.gripSpace){if(r=t.getPose(e.gripSpace,i),r!==null){if(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity);else a.hasLinearVelocity=!1;if(r.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity);else a.hasAngularVelocity=!1;if(a.eventsEnabled)a.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(o!==null){if(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null)n=r;if(n!==null){if(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity);else o.hasLinearVelocity=!1;if(n.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(Kp)}}}if(o!==null)o.visible=n!==null;if(a!==null)a.visible=r!==null;if(l!==null)l.visible=s!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Di;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}var xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gn={h:0,s:0,l:0},Sr={h:0,s:0,l:0};function Dl(e,t,i){if(i<0)i+=1;if(i>1)i-=1;if(i<0.16666666666666666)return e+(t-e)*6*i;if(i<0.5)return t;if(i<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-i);return e}class ye{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;if(n&&n.isColor)this.copy(n);else if(typeof n==="number")this.setHex(n);else if(typeof n==="string")this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=at.workingColorSpace){if(e=sh(e,1),t=tt(t,0,1),i=tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=0.5?i*(1+t):i+t-i*t,s=2*i-r;this.r=Dl(s,r,e+0.3333333333333333),this.g=Dl(s,r,e),this.b=Dl(s,r,e-0.3333333333333333)}return at.colorSpaceToWorking(this,n),this}setStyle(e,t=xi){function i(r){if(r===void 0)return;if(parseFloat(r)<1)Se("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,s=n[1],o=n[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Se("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);else if(s===6)return this.setHex(parseInt(r,16),t);else Se("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xi){let i=xh[e.toLowerCase()];if(i!==void 0)this.setHex(i,t);else Se("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pn(e.r),this.g=pn(e.g),this.b=pn(e.b),this}copyLinearToSRGB(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xi){return at.workingToColorSpace(Ei.copy(this),e),Math.round(tt(Ei.r*255,0,255))*65536+Math.round(tt(Ei.g*255,0,255))*256+Math.round(tt(Ei.b*255,0,255))}getHexString(e=xi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Ei.copy(this),t);let{r:i,g:n,b:r}=Ei,s=Math.max(i,n,r),o=Math.min(i,n,r),a,l,c=(o+s)/2;if(o===s)a=0,l=0;else{let f=s-o;switch(l=c<=0.5?f/(s+o):f/(2-s-o),s){case i:a=(n-r)/f+(n<r?6:0);break;case n:a=(r-i)/f+2;break;case r:a=(i-n)/f+4;break}a/=6}return e.h=a,e.s=l,e.l=c,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Ei.copy(this),t),e.r=Ei.r,e.g=Ei.g,e.b=Ei.b,e}getStyle(e=xi){at.workingToColorSpace(Ei.copy(this),e);let{r:t,g:i,b:n}=Ei;if(e!==xi)return`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(gn),this.setHSL(gn.h+e,gn.s+t,gn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){if(this.getHSL(gn),e.getHSL(Sr),gn.s===0)gn.h=Sr.h;if(Sr.s===0)Sr.h=gn.h;let i=Sa(gn.h,Sr.h,t),n=Sa(gn.s,Sr.s,t),r=Sa(gn.l,Sr.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Ei=new ye;ye.NAMES=xh;class cs{constructor(e,t=1,i=1000){this.isFog=!0,this.name="",this.color=new ye(e),this.near=t,this.far=i}clone(){return new cs(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class br extends st{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var xn=new C,Un=new C,Nl=new C,On=new C,hs=new C,us=new C,_h=new C,Fl=new C,Ul=new C,Ol=new C,Bl=new Mt,zl=new Mt,Gl=new Mt;class Ni{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),xn.subVectors(e,t),n.cross(xn);let r=n.lengthSq();if(r>0)return n.multiplyScalar(1/Math.sqrt(r));return n.set(0,0,0)}static getBarycoord(e,t,i,n,r){xn.subVectors(n,t),Un.subVectors(i,t),Nl.subVectors(e,t);let s=xn.dot(xn),o=xn.dot(Un),a=xn.dot(Nl),l=Un.dot(Un),c=Un.dot(Nl),f=s*l-o*o;if(f===0)return r.set(0,0,0),null;let p=1/f,h=(l*a-o*c)*p,g=(s*c-o*a)*p;return r.set(1-h-g,g,h)}static containsPoint(e,t,i,n){if(this.getBarycoord(e,t,i,n,On)===null)return!1;return On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(e,t,i,n,r,s,o,a){if(this.getBarycoord(e,t,i,n,On)===null){if(a.x=0,a.y=0,"z"in a)a.z=0;if("w"in a)a.w=0;return null}return a.setScalar(0),a.addScaledVector(r,On.x),a.addScaledVector(s,On.y),a.addScaledVector(o,On.z),a}static getInterpolatedAttribute(e,t,i,n,r,s){return Bl.setScalar(0),zl.setScalar(0),Gl.setScalar(0),Bl.fromBufferAttribute(e,t),zl.fromBufferAttribute(e,i),Gl.fromBufferAttribute(e,n),s.setScalar(0),s.addScaledVector(Bl,r.x),s.addScaledVector(zl,r.y),s.addScaledVector(Gl,r.z),s}static isFrontFacing(e,t,i,n){return xn.subVectors(i,t),Un.subVectors(e,t),xn.cross(Un).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),xn.cross(Un).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return Ni.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ni.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return Ni.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return Ni.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ni.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,r=this.c,s,o;hs.subVectors(n,i),us.subVectors(r,i),Fl.subVectors(e,i);let a=hs.dot(Fl),l=us.dot(Fl);if(a<=0&&l<=0)return t.copy(i);Ul.subVectors(e,n);let c=hs.dot(Ul),f=us.dot(Ul);if(c>=0&&f<=c)return t.copy(n);let p=a*f-c*l;if(p<=0&&a>=0&&c<=0&&a-c>0)return s=a/(a-c),t.copy(i).addScaledVector(hs,s);Ol.subVectors(e,r);let h=hs.dot(Ol),g=us.dot(Ol);if(g>=0&&h<=g)return t.copy(r);let v=h*l-a*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(us,o);let S=c*g-h*f;if(S<=0&&f-c>=0&&h-g>=0)return _h.subVectors(r,n),o=(f-c)/(f-c+(h-g)),t.copy(n).addScaledVector(_h,o);let u=1/(S+v+p);return s=v*u,o=p*u,t.copy(i).addScaledVector(hs,s).addScaledVector(us,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ri{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=_n.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=r.count;s<o;s++){if(e.isMesh===!0)e.getVertexPosition(s,_n);else _n.fromBufferAttribute(r,s);_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();wa.copy(e.boundingBox)}else{if(i.boundingBox===null)i.computeBoundingBox();wa.copy(i.boundingBox)}wa.applyMatrix4(e.matrixWorld),this.union(wa)}}let n=e.children;for(let r=0,s=n.length;r<s;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;if(e.normal.x>0)t=e.normal.x*this.min.x,i=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,i=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z;return t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wo),Ea.subVectors(this.max,wo),fs.subVectors(e.a,wo),ds.subVectors(e.b,wo),ps.subVectors(e.c,wo),Qn.subVectors(ds,fs),jn.subVectors(ps,ds),Tr.subVectors(fs,ps);let t=[0,-Qn.z,Qn.y,0,-jn.z,jn.y,0,-Tr.z,Tr.y,Qn.z,0,-Qn.x,jn.z,0,-jn.x,Tr.z,0,-Tr.x,-Qn.y,Qn.x,0,-jn.y,jn.x,0,-Tr.y,Tr.x,0];if(!kl(t,fs,ds,ps,Ea))return!1;if(t=[1,0,0,0,1,0,0,0,1],!kl(t,fs,ds,ps,Ea))return!1;return Ra.crossVectors(Qn,jn),t=[Ra.x,Ra.y,Ra.z],kl(t,fs,ds,ps,Ea)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(_n).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bn),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Bn=[new C,new C,new C,new C,new C,new C,new C,new C],_n=new C,wa=new Ri,fs=new C,ds=new C,ps=new C,Qn=new C,jn=new C,Tr=new C,wo=new C,Ea=new C,Ra=new C,Ar=new C;function kl(e,t,i,n,r){for(let s=0,o=e.length-3;s<=o;s+=3){Ar.fromArray(e,s);let a=r.x*Math.abs(Ar.x)+r.y*Math.abs(Ar.y)+r.z*Math.abs(Ar.z),l=t.dot(Ar),c=i.dot(Ar),f=n.dot(Ar);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var ei=new C,Ca=new me,$p=0;class Rt extends ni{constructor(e,t,i=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$p++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ma,this.updateRanges=[],this.gpuType=Jt,this.version=0,this._normalizationScale=e!==void 0?bo(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXY(t,Ca.x,Ca.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix3(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix4(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.applyNormalMatrix(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ei.fromBufferAttribute(this,t),ei.transformDirection(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];if(this.normalized)i=this._denormalize(i);return i}setComponent(e,t,i){if(this.normalized)i=this._normalize(i);return this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),i=this._normalize(i),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){if(e*=this.itemSize,this.normalized)t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r);return this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wl(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):El(e,this.array)}}class Eo extends Rt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Ro extends Rt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class lt extends Rt{constructor(e,t,i){super(new Float32Array(e),t,i)}}var Qp=new Ri,Co=new C,Vl=new C;class vi{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;if(t!==void 0)i.copy(t);else Qp.setFromPoints(e).getCenter(i);let n=0;for(let r=0,s=e.length;r<s;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);if(t.copy(e),i>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Co.subVectors(e,this.center);let t=Co.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*0.5;this.center.addScaledVector(Co,n/i),this.radius+=n}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Co.copy(e.center).add(Vl)),this.expandByPoint(Co.copy(e.center).sub(Vl));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var jp=0,rn=new $e,Hl=new st,ms=new C,Zi=new Ri,Io=new Ri,wn=new C,Ia=new C,Pa=new C;class Qe extends ni{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((th(e))?Ro:Eo)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let i=this.attributes.normal;if(i!==void 0){let r=new qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;if(n!==void 0)n.transformDirection(e),n.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return rn.makeRotationFromQuaternion(e),this.applyMatrix4(rn),this}rotateX(e){return rn.makeRotationX(e),this.applyMatrix4(rn),this}rotateY(e){return rn.makeRotationY(e),this.applyMatrix4(rn),this}rotateZ(e){return rn.makeRotationZ(e),this.applyMatrix4(rn),this}translate(e,t,i){return rn.makeTranslation(e,t,i),this.applyMatrix4(rn),this}scale(e,t,i){return rn.makeScale(e,t,i),this.applyMatrix4(rn),this}lookAt(e){return Hl.lookAt(e),Hl.updateMatrix(),this.applyMatrix4(Hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,r=e.length;n<r;n++){let s=e[n];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new lt(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}if(e.length>t.count)Se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Ri;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let r=t[i];if(Zi.setFromBufferAttribute(r),this.morphTargetsRelative)Ia.addVectors(this.boundingBox.min,Zi.min),Pa.addVectors(this.boundingBox.max,Zi.max),this.boundingBox.expandByPoint(Ia),this.boundingBox.expandByPoint(Pa);else this.boundingBox.expandByPoint(Zi.min),this.boundingBox.expandByPoint(Zi.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new vi;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(Zi.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){let o=t[r];if(Io.setFromBufferAttribute(o),this.morphTargetsRelative)Ia.addVectors(Zi.min,Io.min),Pa.addVectors(Zi.max,Io.max),Zi.expandByPoint(Ia),Zi.expandByPoint(Pa);else Zi.expandByPoint(Io.min),Zi.expandByPoint(Io.max)}Zi.getCenter(i);let n=0;for(let r=0,s=e.count;r<s;r++)wn.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(wn));if(t)for(let r=0,s=t.length;r<s;r++){let o=t[r],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++){if(wn.fromBufferAttribute(o,l),a)ms.fromBufferAttribute(e,l),wn.add(ms);n=Math.max(n,i.distanceToSquared(wn))}}if(this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius))Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:i,normal:n,uv:r}=t,s=this.getAttribute("tangent");if(s===void 0||s.count!==i.count)s=new Rt(new Float32Array(4*i.count),4),this.setAttribute("tangent",s);let o=[],a=[],l=new Uint8Array(i.count);for(let y=0;y<i.count;y++)o[y]=new C,a[y]=new C;let c=new C,f=new C,p=new C,h=new me,g=new me,v=new me,S=new C,u=new C;function d(y,U,W){l[y]=l[U]=l[W]=1,c.fromBufferAttribute(i,y),f.fromBufferAttribute(i,U),p.fromBufferAttribute(i,W),h.fromBufferAttribute(r,y),g.fromBufferAttribute(r,U),v.fromBufferAttribute(r,W),f.sub(c),p.sub(c),g.sub(h),v.sub(h);let G=1/(g.x*v.y-v.x*g.y);if(!isFinite(G))return;S.copy(f).multiplyScalar(v.y).addScaledVector(p,-g.y).multiplyScalar(G),u.copy(p).multiplyScalar(g.x).addScaledVector(f,-v.x).multiplyScalar(G),o[y].add(S),o[U].add(S),o[W].add(S),a[y].add(u),a[U].add(u),a[W].add(u)}let b=this.groups;if(b.length===0)b=[{start:0,count:e.count}];for(let y=0,U=b.length;y<U;++y){let W=b[y],{start:G,count:J}=W;for(let V=G,L=Math.min(e.count,G+J);V<L;V+=3)d(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let w=new C,A=new C,E=new C,P=new C;function m(y){E.fromBufferAttribute(n,y),P.copy(E);let U=o[y];if(w.copy(U),w.sub(E.multiplyScalar(E.dot(U))).normalize(),w.lengthSq()===0){if(Math.abs(P.x)<0.9)w.set(1,0,0);else w.set(0,1,0);w.crossVectors(P,w).normalize()}A.crossVectors(P,U);let G=A.dot(a[y])<0?-1:1;s.setXYZW(y,w.x,w.y,w.z,G)}for(let y=0,U=i.count;y<U;++y)if(l[y])m(y);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,h=i.count;p<h;p++)i.setXYZ(p,0,0,0);let n=new C,r=new C,s=new C,o=new C,a=new C,l=new C,c=new C,f=new C;if(e)for(let p=0,h=e.count;p<h;p+=3){let g=e.getX(p+0),v=e.getX(p+1),S=e.getX(p+2);n.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,S),c.subVectors(s,r),f.subVectors(n,r),c.cross(f),o.fromBufferAttribute(i,g),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,S),o.add(c),a.add(c),l.add(c),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(S,l.x,l.y,l.z)}else for(let p=0,h=t.count;p<h;p+=3)n.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),s.fromBufferAttribute(t,p+2),c.subVectors(s,r),f.subVectors(n,r),c.cross(f),i.setXYZ(p+0,c.x,c.y,c.z),i.setXYZ(p+1,c.x,c.y,c.z),i.setXYZ(p+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)wn.fromBufferAttribute(e,t),wn.normalize(),e.setXYZ(t,wn.x,wn.y,wn.z)}toNonIndexed(){function e(o,a){let{array:l,itemSize:c,normalized:f}=o,p=new l.constructor(a.length*c),h=0,g=0;for(let v=0,S=a.length;v<S;v++){if(o.isInterleavedBufferAttribute)h=a[v]*o.data.stride+o.offset;else h=a[v]*c;for(let u=0;u<c;u++)p[g++]=l[h++]}return new Rt(p,c,f)}if(this.index===null)return Se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Qe,i=this.index.array,n=this.attributes;for(let o in n){let a=n[o],l=e(a,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let a=[],l=r[o];for(let c=0,f=l.length;c<f;c++){let p=l[c],h=e(p,i);a.push(h)}t.morphAttributes[o]=a}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,a=s.length;o<a;o++){let l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)if(a[l]!==void 0)e[l]=a[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let i=this.attributes;for(let a in i){let l=i[a];e.data.attributes[a]=l.toJSON(e.data)}let n={},r=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let f=0,p=l.length;f<p;f++){let h=l[f];c.push(h.toJSON(e.data))}if(c.length>0)n[a]=c,r=!0}if(r)e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;if(s.length>0)e.data.groups=JSON.parse(JSON.stringify(s));let o=this.boundingSphere;if(o!==null)e.data.boundingSphere=o.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;if(i!==null)this.setIndex(i.clone());let n=e.attributes;for(let l in n){let c=n[l];this.setAttribute(l,c.clone(t))}let r=e.morphAttributes;for(let l in r){let c=[],f=r[l];for(let p=0,h=f.length;p<h;p++)c.push(f[p].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let l=0,c=s.length;l<c;l++){let f=s[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=e.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Wl=new C,em=new C,tm=new qe;class Ji{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=Wl.subVectors(i,t).cross(em.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(Wl),r=this.normal.dot(n);if(r===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let s=-(e.start.dot(this.normal)+this.constant)/r;if(i===!0&&(s<0||s>1))return null;return t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||tm.getNormalMatrix(e),n=this.coplanarPoint(Wl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var im=0;class Bt extends ni{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=Zn,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$o,this.blendDst=Qo,this.blendEquation=Jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=Kn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xa,this.stencilZFail=xa,this.stencilZPass=xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let i=e[t];if(i===void 0){Se(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Se(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(n&&n.isColor)n.set(i);else if(n&&n.isVector2&&(i&&i.isVector2)||n&&n.isEuler&&(i&&i.isEuler)||n&&n.isVector3&&(i&&i.isVector3))n.copy(i);else this[t]=i}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor)i.color=this.color.getHex();if(this.roughness!==void 0)i.roughness=this.roughness;if(this.metalness!==void 0)i.metalness=this.metalness;if(this.sheen!==void 0)i.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)i.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)i.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)i.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)i.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)i.specular=this.specular.getHex();if(this.specularIntensity!==void 0)i.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)i.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)i.shininess=this.shininess;if(this.clearcoat!==void 0)i.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)i.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)i.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)i.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)i.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)i.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)i.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)i.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)i.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)i.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)i.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)i.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)i.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)i.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)i.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)i.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)i.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)i.combine=this.combine}if(this.envMapRotation!==void 0)i.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)i.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)i.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)i.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)i.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)i.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)i.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)i.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)i.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)i.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)i.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)i.size=this.size;if(this.sizeAttenuation!==void 0)i.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)i.clippingPlanes=this.clippingPlanes.map((r)=>r.toJSON());if(this.rotation!==void 0)i.rotation=this.rotation;if(this.depthPacking!==void 0)i.depthPacking=this.depthPacking;if(this.linewidth!==void 0)i.linewidth=this.linewidth;if(this.linecap!==void 0)i.linecap=this.linecap;if(this.linejoin!==void 0)i.linejoin=this.linejoin;if(this.dashSize!==void 0)i.dashSize=this.dashSize;if(this.gapSize!==void 0)i.gapSize=this.gapSize;if(this.scale!==void 0)i.scale=this.scale;if(this.wireframe!==void 0)i.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)i.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)i.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)i.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)i.flatShading=this.flatShading;if(this.fog!==void 0)i.fog=this.fog;if(Object.keys(this.userData).length>0)i.userData=this.userData;function n(r){let s=[];for(let o in r){let a=r[o];delete a.metadata,s.push(a)}return s}if(t){let r=n(e.textures),s=n(e.images);if(r.length>0)i.textures=r;if(s.length>0)i.images=s}return i}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new ye().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((i)=>new Ji().fromJSON(i));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let i=e.normalScale;if(Array.isArray(i)===!1)i=[i,i];this.normalScale=new me().fromArray(i)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}var zn=new C,ql=new C,La=new C,Da=new C;class Gn{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);if(i<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zn.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return zn.copy(this.origin).addScaledVector(this.direction,t),zn.distanceToSquared(e)}distanceSqToSegment(e,t,i,n){ql.copy(e).add(t).multiplyScalar(0.5),La.copy(t).sub(e).normalize(),Da.copy(this.origin).sub(ql);let r=e.distanceTo(t)*0.5,s=-this.direction.dot(La),o=Da.dot(this.direction),a=-Da.dot(La),l=Da.lengthSq(),c=Math.abs(1-s*s),f,p,h,g;if(c>0)if(f=s*a-o,p=s*o-a,g=r*c,f>=0)if(p>=-g)if(p<=g){let v=1/c;f*=v,p*=v,h=f*(f+s*p+2*o)+p*(s*f+p+2*a)+l}else p=r,f=Math.max(0,-(s*p+o)),h=-f*f+p*(p+2*a)+l;else p=-r,f=Math.max(0,-(s*p+o)),h=-f*f+p*(p+2*a)+l;else if(p<=-g)f=Math.max(0,-(-s*r+o)),p=f>0?-r:Math.min(Math.max(-r,-a),r),h=-f*f+p*(p+2*a)+l;else if(p<=g)f=0,p=Math.min(Math.max(-r,-a),r),h=p*(p+2*a)+l;else f=Math.max(0,-(s*r+o)),p=f>0?r:Math.min(Math.max(-r,-a),r),h=-f*f+p*(p+2*a)+l;else p=s>0?-r:r,f=Math.max(0,-(s*p+o)),h=-f*f+p*(p+2*a)+l;if(i)i.copy(this.origin).addScaledVector(this.direction,f);if(n)n.copy(ql).addScaledVector(La,p);return h}intersectSphere(e,t){if(e.radius<0)return null;zn.subVectors(e.center,this.origin);let i=zn.dot(this.direction),n=zn.dot(zn)-i*i,r=e.radius*e.radius;if(n>r)return null;let s=Math.sqrt(r-n),o=i-s,a=i+s;if(a<0)return null;if(o<0)return this.at(a,t);return this.at(o,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);if(i===null)return null;return this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let i,n,r,s,o,a,l=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,p=this.origin;if(l>=0)i=(e.min.x-p.x)*l,n=(e.max.x-p.x)*l;else i=(e.max.x-p.x)*l,n=(e.min.x-p.x)*l;if(c>=0)r=(e.min.y-p.y)*c,s=(e.max.y-p.y)*c;else r=(e.max.y-p.y)*c,s=(e.min.y-p.y)*c;if(i>s||r>n)return null;if(r>i||isNaN(i))i=r;if(s<n||isNaN(n))n=s;if(f>=0)o=(e.min.z-p.z)*f,a=(e.max.z-p.z)*f;else o=(e.max.z-p.z)*f,a=(e.min.z-p.z)*f;if(i>a||o>n)return null;if(o>i||i!==i)i=o;if(a<n||n!==n)n=a;if(n<0)return null;return this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,zn)!==null}intersectTriangle(e,t,i,n,r){let s=this.origin,o=this.direction,{x:a,y:l,z:c}=o,f=e.x-s.x,p=e.y-s.y,h=e.z-s.z,g=t.x-s.x,v=t.y-s.y,S=t.z-s.z,u=i.x-s.x,d=i.y-s.y,b=i.z-s.z,w=Math.abs(a),A=Math.abs(l),E=Math.abs(c),P,m,y,U,W,G,J,V,L,Y,re,H;if(w>=A&&w>=E)if(y=a,G=f,L=g,H=u,a>=0)P=l,m=c,U=p,W=h,J=v,V=S,Y=d,re=b;else P=c,m=l,U=h,W=p,J=S,V=v,Y=b,re=d;else if(A>=E)if(y=l,G=p,L=v,H=d,l>=0)P=c,m=a,U=h,W=f,J=S,V=g,Y=b,re=u;else P=a,m=c,U=f,W=h,J=g,V=S,Y=u,re=b;else if(y=c,G=h,L=S,H=b,c>=0)P=a,m=l,U=f,W=p,J=g,V=v,Y=u,re=d;else P=l,m=a,U=p,W=f,J=v,V=g,Y=d,re=u;if(y===0)return null;let ae=P/y,K=m/y,oe=1/y,Fe=U-ae*G,De=W-K*G,se=J-ae*L,fe=V-K*L,ke=Y-ae*H,Ze=re-K*H,Je=ke*fe-Ze*se,ge=Fe*Ze-De*ke,ft=se*De-fe*Fe;if(n){if(Je<0||ge<0||ft<0)return null}else if((Je<0||ge<0||ft<0)&&(Je>0||ge>0||ft>0))return null;let ct=Je+ge+ft;if(ct===0)return null;let ot=oe*(Je*G+ge*L+ft*H);if(ct>0?ot<0:ot>0)return null;return this.at(ot/ct,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class kn extends Bt{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=hr,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Mh=new $e,wr=new Gn,Na=new vi,Sh=new C,Fa=new C,Ua=new C,Oa=new C,Yl=new C,Ba=new C,bh=new C,za=new C;class it extends st{constructor(e=new Qe,t=new kn){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(r&&o){Ba.set(0,0,0);for(let a=0,l=r.length;a<l;a++){let c=o[a],f=r[a];if(c===0)continue;if(Yl.fromBufferAttribute(f,e),s)Ba.addScaledVector(Yl,c);else Ba.addScaledVector(Yl.sub(t),c)}t.add(Ba)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;if(n===void 0)return;if(i.boundingSphere===null)i.computeBoundingSphere();if(Na.copy(i.boundingSphere),Na.applyMatrix4(r),wr.copy(e.ray).recast(e.near),Na.containsPoint(wr.origin)===!1){if(wr.intersectSphere(Na,Sh)===null)return;if(wr.origin.distanceToSquared(Sh)>(e.far-e.near)**2)return}if(Mh.copy(r).invert(),wr.copy(e.ray).applyMatrix4(Mh),i.boundingBox!==null){if(wr.intersectsBox(i.boundingBox)===!1)return}this._computeIntersections(e,t,wr)}_computeIntersections(e,t,i){let n,r=this.geometry,s=this.material,o=r.index,a=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,f=r.attributes.normal,{groups:p,drawRange:h}=r;if(o!==null)if(Array.isArray(s))for(let g=0,v=p.length;g<v;g++){let S=p[g],u=s[S.materialIndex],d=Math.max(S.start,h.start),b=Math.min(o.count,Math.min(S.start+S.count,h.start+h.count));for(let w=d,A=b;w<A;w+=3){let E=o.getX(w),P=o.getX(w+1),m=o.getX(w+2);if(n=Ga(this,u,e,i,l,c,f,E,P,m),n)n.faceIndex=Math.floor(w/3),n.face.materialIndex=S.materialIndex,t.push(n)}}else{let g=Math.max(0,h.start),v=Math.min(o.count,h.start+h.count);for(let S=g,u=v;S<u;S+=3){let d=o.getX(S),b=o.getX(S+1),w=o.getX(S+2);if(n=Ga(this,s,e,i,l,c,f,d,b,w),n)n.faceIndex=Math.floor(S/3),t.push(n)}}else if(a!==void 0)if(Array.isArray(s))for(let g=0,v=p.length;g<v;g++){let S=p[g],u=s[S.materialIndex],d=Math.max(S.start,h.start),b=Math.min(a.count,Math.min(S.start+S.count,h.start+h.count));for(let w=d,A=b;w<A;w+=3){let E=w,P=w+1,m=w+2;if(n=Ga(this,u,e,i,l,c,f,E,P,m),n)n.faceIndex=Math.floor(w/3),n.face.materialIndex=S.materialIndex,t.push(n)}}else{let g=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let S=g,u=v;S<u;S+=3){let d=S,b=S+1,w=S+2;if(n=Ga(this,s,e,i,l,c,f,d,b,w),n)n.faceIndex=Math.floor(S/3),t.push(n)}}}}function nm(e,t,i,n,r,s,o,a){let l;if(t.side===Lt)l=n.intersectTriangle(o,s,r,!0,a);else l=n.intersectTriangle(r,s,o,t.side===Bi,a);if(l===null)return null;za.copy(a),za.applyMatrix4(e.matrixWorld);let c=i.ray.origin.distanceTo(za);if(c<i.near||c>i.far)return null;return{distance:c,point:za.clone(),object:e}}function Ga(e,t,i,n,r,s,o,a,l,c){e.getVertexPosition(a,Fa),e.getVertexPosition(l,Ua),e.getVertexPosition(c,Oa);let f=nm(e,t,i,n,Fa,Ua,Oa,bh);if(f){let p=new C;if(Ni.getBarycoord(bh,Fa,Ua,Oa,p),r)f.uv=Ni.getInterpolatedAttribute(r,a,l,c,p,new me);if(s)f.uv1=Ni.getInterpolatedAttribute(s,a,l,c,p,new me);if(o){if(f.normal=Ni.getInterpolatedAttribute(o,a,l,c,p,new C),f.normal.dot(n.direction)>0)f.normal.multiplyScalar(-1)}let h={a,b:l,c,normal:new C,materialIndex:0};Ni.getNormal(Fa,Ua,Oa,h.normal),f.face=h,f.barycoord=p}return f}class En extends Tt{constructor(e=null,t=1,i=1,n,r,s,o,a,l=Nt,c=Nt,f,p){super(null,s,o,a,l,c,n,r,f,p);this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Er extends Rt{constructor(e,t,i,n=1){super(e,t,i);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var gs=new $e,Ah=new $e,ka=[],wh=new Ri,rm=new $e,Po=new it,Lo=new vi;class Rr extends it{constructor(e,t,i){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new Er(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,rm)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new Ri;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,gs),wh.copy(e.boundingBox).applyMatrix4(gs),this.boundingBox.union(wh)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new vi;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,gs),Lo.copy(e.boundingSphere).applyMatrix4(gs),this.boundingSphere.union(Lo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,s=e*r+1;for(let o=0;o<i.length;o++)i[o]=n[s+o]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(Po.geometry=this.geometry,Po.material=this.material,Po.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Lo.copy(this.boundingSphere),Lo.applyMatrix4(i),e.ray.intersectsSphere(Lo)===!1)return;for(let r=0;r<n;r++){this.getMatrixAt(r,gs),Ah.multiplyMatrices(i,gs),Po.matrixWorld=Ah,Po.raycast(e,ka);for(let s=0,o=ka.length;s<o;s++){let a=ka[s];a.instanceId=r,a.object=this,t.push(a)}ka.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new Er(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;if(this.morphTexture===null)this.morphTexture=new En(new Float32Array(n*this.count),n,this.count,Zr,Jt);let r=this.morphTexture.source.data.data,s=0;for(let l=0;l<i.length;l++)s+=i[l];let o=this.geometry.morphTargetsRelative?1:1-s,a=n*e;return r[a]=o,r.set(i,a+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Cr=new vi,sm=new me(0.5,0.5),Va=new C;class sn{constructor(e=new Ji,t=new Ji,i=new Ji,n=new Ji,r=new Ji,s=new Ji){this.planes=[e,t,i,n,r,s]}set(e,t,i,n,r,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=_i,i=!1){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],f=r[5],p=r[6],h=r[7],g=r[8],v=r[9],S=r[10],u=r[11],d=r[12],b=r[13],w=r[14],A=r[15];if(n[0].setComponents(l-s,h-c,u-g,A-d).normalize(),n[1].setComponents(l+s,h+c,u+g,A+d).normalize(),n[2].setComponents(l+o,h+f,u+v,A+b).normalize(),n[3].setComponents(l-o,h-f,u-v,A-b).normalize(),i)n[4].setComponents(a,p,S,w).normalize(),n[5].setComponents(l-a,h-p,u-S,A-w).normalize();else if(n[4].setComponents(l-a,h-p,u-S,A-w).normalize(),t===_i)n[5].setComponents(l+a,h+p,u+S,A+w).normalize();else if(t===Tn)n[5].setComponents(a,p,S,w).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();Cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();Cr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cr)}intersectsSprite(e){Cr.center.set(0,0,0);let t=sm.distanceTo(e.center);return Cr.radius=0.7071067811865476+t,Cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cr)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Va.x=n.normal.x>0?e.max.x:e.min.x,Va.y=n.normal.y>0?e.max.y:e.min.y,Va.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Va)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Eh=new $e;class xs{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){let r=t[n];if(Eh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0)i[n]=new sn;i[n].setFromProjectionMatrix(Eh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++){if(t[n]===void 0)t[n]=new sn;t[n].copy(i[n])}return this._count=e._count,this}clone(){return new xs().copy(this)}}class Do extends Bt{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Rh=new $e,Zl=new Gn,Ha=new vi,Wa=new C;class er extends st{constructor(e=new Qe,t=new Do){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,s=i.drawRange;if(i.boundingSphere===null)i.computeBoundingSphere();if(Ha.copy(i.boundingSphere),Ha.applyMatrix4(n),Ha.radius+=r,e.ray.intersectsSphere(Ha)===!1)return;Rh.copy(n).invert(),Zl.copy(e.ray).applyMatrix4(Rh);let o=r/n.getMaxScaleOnAxis(),a=o*o,l=i.index,f=i.attributes.position;if(l!==null){let p=Math.max(0,s.start),h=Math.min(l.count,s.start+s.count);for(let g=p,v=h;g<v;g++){let S=l.getX(g);Wa.fromBufferAttribute(f,S),Ch(Wa,S,a,n,e,t,this)}}else{let p=Math.max(0,s.start),h=Math.min(f.count,s.start+s.count);for(let g=p,v=h;g<v;g++)Wa.fromBufferAttribute(f,g),Ch(Wa,g,a,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=n.length;r<s;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ch(e,t,i,n,r,s,o){let a=Zl.distanceSqToPoint(e);if(a<i){let l=new C;Zl.closestPointToPoint(e,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class tr extends Tt{constructor(e=[],t=tn,i,n,r,s,o,a,l,c){super(e,t,i,n,r,s,o,a,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Xa extends Tt{constructor(e,t,i,n,r,s,o,a,l){super(e,t,i,n,r,s,o,a,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ki extends Tt{constructor(e,t,i=ii,n,r,s,o=Nt,a=Nt,l,c=zi,f=1){if(c!==zi&&c!==Xi)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:f};super(p,n,r,s,o,a,c,i,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new An(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class vs extends Ki{constructor(e,t=ii,i=tn,n,r,s=Nt,o=Nt,a,l=zi){let c={width:e,height:e,depth:1},f=[c,c,c,c,c,c];super(e,e,t,i,n,r,s,o,a,l);this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ys extends Tt{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Mi extends Qe{constructor(e=1,t=1,i=1,n=1,r=1,s=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:s};let o=this;n=Math.floor(n),r=Math.floor(r),s=Math.floor(s);let a=[],l=[],c=[],f=[],p=0,h=0;g("z","y","x",-1,-1,i,t,e,s,r,0),g("z","y","x",1,-1,i,t,-e,s,r,1),g("x","z","y",1,1,e,i,t,n,s,2),g("x","z","y",1,-1,e,i,-t,n,s,3),g("x","y","z",1,-1,e,t,i,n,r,4),g("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(a),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(c,3)),this.setAttribute("uv",new lt(f,2));function g(v,S,u,d,b,w,A,E,P,m,y){let U=w/P,W=A/m,G=w/2,J=A/2,V=E/2,L=P+1,Y=m+1,re=0,H=0,ae=new C;for(let K=0;K<Y;K++){let oe=K*W-J;for(let Fe=0;Fe<L;Fe++){let De=Fe*U-G;ae[v]=De*d,ae[S]=oe*b,ae[u]=V,l.push(ae.x,ae.y,ae.z),ae[v]=0,ae[S]=0,ae[u]=E>0?1:-1,c.push(ae.x,ae.y,ae.z),f.push(Fe/P),f.push(1-K/m),re+=1}}for(let K=0;K<m;K++)for(let oe=0;oe<P;oe++){let Fe=p+oe+L*K,De=p+oe+L*(K+1),se=p+(oe+1)+L*(K+1),fe=p+(oe+1)+L*K;a.push(Fe,De,fe),a.push(De,se,fe),H+=6}o.addGroup(h,H,y),h+=H,p+=re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ya extends Qe{constructor(e=[new me(0,-0.5),new me(0.5,0),new me(0,0.5)],t=12,i=0,n=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=tt(n,0,Math.PI*2);let r=[],s=[],o=[],a=[],l=[],c=1/t,f=new C,p=new me,h=new C,g=new C,v=new C,S=0,u=0;for(let d=0;d<=e.length-1;d++)switch(d){case 0:S=e[d+1].x-e[d].x,u=e[d+1].y-e[d].y,h.x=u*1,h.y=-S,h.z=u*0,v.copy(h),h.normalize(),a.push(h.x,h.y,h.z);break;case e.length-1:v.normalize(),a.push(v.x,v.y,v.z);break;default:S=e[d+1].x-e[d].x,u=e[d+1].y-e[d].y,h.x=u*1,h.y=-S,h.z=u*0,g.copy(h),h.x+=v.x,h.y+=v.y,h.z+=v.z,h.normalize(),a.push(h.x,h.y,h.z),v.copy(g)}for(let d=0;d<=t;d++){let b=i+d*c*n,w=Math.sin(b),A=Math.cos(b);for(let E=0;E<=e.length-1;E++){f.x=e[E].x*w,f.y=e[E].y,f.z=e[E].x*A,s.push(f.x,f.y,f.z),p.x=d/t,p.y=E/(e.length-1),o.push(p.x,p.y);let P=a[3*E+0]*w,m=a[3*E+1],y=a[3*E+0]*A;l.push(P,m,y)}}for(let d=0;d<t;d++)for(let b=0;b<e.length-1;b++){let w=b+d*e.length,A=w,E=w+e.length,P=w+e.length+1,m=w+1;r.push(A,E,m),r.push(P,m,E)}this.setIndex(r),this.setAttribute("position",new lt(s,3)),this.setAttribute("uv",new lt(o,2)),this.setAttribute("normal",new lt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ya(e.points,e.segments,e.phiStart,e.phiLength)}}class on extends Qe{constructor(e=1,t=1,i=1,n=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let r=e/2,s=t/2,o=Math.floor(i),a=Math.floor(n),l=o+1,c=a+1,f=e/o,p=t/a,h=[],g=[],v=[],S=[];for(let u=0;u<c;u++){let d=u*p-s;for(let b=0;b<l;b++){let w=b*f-r;g.push(w,-d,0),v.push(0,0,1),S.push(b/o),S.push(1-u/a)}}for(let u=0;u<a;u++)for(let d=0;d<o;d++){let b=d+l*u,w=d+l*(u+1),A=d+1+l*(u+1),E=d+1+l*u;h.push(b,w,E),h.push(w,A,E)}this.setIndex(h),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(v,3)),this.setAttribute("uv",new lt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new on(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ms extends Qe{constructor(e=1,t=32,i=16,n=0,r=Math.PI*2,s=0,o=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let a=Math.min(s+o,Math.PI),l=0,c=[],f=new C,p=new C,h=[],g=[],v=[],S=[];for(let u=0;u<=i;u++){let d=[],b=u/i,w=s+b*o,A=e*Math.cos(w),E=Math.sqrt(e*e-A*A),P=0;if(u===0&&s===0)P=0.5/t;else if(u===i&&a===Math.PI)P=-0.5/t;for(let m=0;m<=t;m++){let y=m/t,U=n+y*r;f.x=-E*Math.cos(U),f.y=A,f.z=E*Math.sin(U),g.push(f.x,f.y,f.z),p.copy(f).normalize(),v.push(p.x,p.y,p.z),S.push(y+P,1-b),d.push(l++)}c.push(d)}for(let u=0;u<i;u++)for(let d=0;d<t;d++){let b=c[u][d+1],w=c[u][d],A=c[u+1][d],E=c[u+1][d+1];if(u!==0||s>0)h.push(b,w,E);if(u!==i-1||a<Math.PI)h.push(w,A,E)}this.setIndex(h),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(v,3)),this.setAttribute("uv",new lt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ms(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Vn(e){let t={};for(let i in e){t[i]={};for(let n in e[i]){let r=e[i][n];if(Lh(r))if(r.isRenderTargetTexture)Se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][n]=null;else t[i][n]=r.clone();else if(Array.isArray(r))if(Lh(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();t[i][n]=s}else t[i][n]=r.slice();else t[i][n]=r}}return t}function Ci(e){let t={};for(let i=0;i<e.length;i++){let n=Vn(e[i]);for(let r in n)t[r]=n[r]}return t}function Lh(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Dh(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function Za(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return at.workingColorSpace}var jl={clone:Vn,merge:Ci};var Nh=`
void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;var Fh=`
void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}
`;class oi extends Bt{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nh,this.fragmentShader=Fh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vn(e.uniforms),this.uniformsGroups=Dh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let s=this.uniforms[n].value;if(s&&s.isTexture)t.uniforms[n]={type:"t",value:s.toJSON(e).uuid};else if(s&&s.isColor)t.uniforms[n]={type:"c",value:s.getHex()};else if(s&&s.isVector2)t.uniforms[n]={type:"v2",value:s.toArray()};else if(s&&s.isVector3)t.uniforms[n]={type:"v3",value:s.toArray()};else if(s&&s.isVector4)t.uniforms[n]={type:"v4",value:s.toArray()};else if(s&&s.isMatrix3)t.uniforms[n]={type:"m3",value:s.toArray()};else if(s&&s.isMatrix4)t.uniforms[n]={type:"m4",value:s.toArray()};else t.uniforms[n]={value:s}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)if(this.extensions[n]===!0)i[n]=!0;if(Object.keys(i).length>0)t.extensions=i;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new ye().setHex(n.value);break;case"v2":this.uniforms[i].value=new me().fromArray(n.value);break;case"v3":this.uniforms[i].value=new C().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Mt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new qe().fromArray(n.value);break;case"m4":this.uniforms[i].value=new $e().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class No extends oi{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ii extends Bt{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dn,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class vn extends Ii{constructor(e){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+0.4*t)/(1-0.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){if(this._anisotropy>0!==e>0)this.version++;this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){if(this._clearcoat>0!==e>0)this.version++;this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){if(this._diffuseRoughness>0!==e>0)this.version++;this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){if(this._iridescence>0!==e>0)this.version++;this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){if(this._dispersion>0!==e>0)this.version++;this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){if(this._retroreflectivity>0!==e>0)this.version++;this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){if(this._sheen>0!==e>0)this.version++;this._sheen=e}get transmission(){return this._transmission}set transmission(e){if(this._transmission>0!==e>0)this.version++;this._transmission=e}get iridescenceThicknessRange(){return Gi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Gi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Fo extends Bt{constructor(e){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dn,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=hr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Uo extends Bt{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Oo extends Bt{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ir(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Ss(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class an{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];i:{e:{let s;t:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=t[++i],e<n)break e}s=t.length;break t}if(!(e>=r)){let o=t[1];if(e<o)i=2,r=o;for(let a=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===a)break;if(n=r,r=t[--i-1],e>=r)break e}s=i,i=0;break t}break i}while(i<s){let o=i+s>>>1;if(e<t[o])s=o;else i=o+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let s=0;s!==n;++s)t[s]=i[r+s];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Ja extends an{constructor(e,t,i,n){super(e,t,i,n);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pa,endingEnd:pa}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,s=e+1,o=n[r],a=n[s];if(o===void 0)switch(this.getSettings_().endingStart){case ma:r=e,o=2*t-i;break;case ga:r=n.length-2,o=t+n[r]-n[r+1];break;default:r=e,o=i}if(a===void 0)switch(this.getSettings_().endingEnd){case ma:s=e,a=2*i-t;break;case ga:s=1,a=i+n[1]-n[0];break;default:s=e-1,a=t}let l=(i-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(a-i),this._offsetPrev=r*c,this._offsetNext=s*c}interpolate_(e,t,i,n){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,h=this._weightNext,g=(i-t)/(n-t),v=g*g,S=v*g,u=-p*S+2*p*v-p*g,d=(1+p)*S+(-1.5-2*p)*v+(-0.5+p)*g+1,b=(-1-h)*S+(1.5+h)*v+0.5*g,w=h*S-h*v;for(let A=0;A!==o;++A)r[A]=u*s[c+A]+d*s[l+A]+b*s[a+A]+w*s[f+A];return r}}class Bo extends an{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=(i-t)/(n-t),f=1-c;for(let p=0;p!==o;++p)r[p]=s[l+p]*f+s[a+p]*c;return r}}class Ka extends an{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}}class $a extends an{interpolate_(e,t,i,n){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=e*o,l=a-o,c=this.inTangents,f=this.outTangents;if(!c||!f){let g=(i-t)/(n-t),v=1-g;for(let S=0;S!==o;++S)r[S]=s[l+S]*v+s[a+S]*g;return r}let p=o*2,h=e-1;for(let g=0;g!==o;++g){let v=s[l+g],S=s[a+g],u=h*p+g*2,d=f[u],b=f[u+1],w=e*p+g*2,A=c[w],E=c[w+1],P=Am(i,t,d,A,n);r[g]=Oh(P,v,b,E,S)}return r}}function Oh(e,t,i,n,r){let s=1-e;return s*s*s*t+3*s*s*e*i+3*s*e*e*n+e*e*e*r}function Tm(e,t,i,n,r){let s=1-e;return 3*s*s*(i-t)+6*s*e*(n-i)+3*e*e*(r-n)}function Am(e,t,i,n,r){let s=(e-t)/(r-t);for(let o=0;o<8;o++){let a=Oh(s,t,i,n,r)-e;if(Math.abs(a)<0.0000000001)break;let l=Tm(s,t,i,n,r);if(Math.abs(l)<0.0000000001)break;s=Math.max(0,Math.min(1,s-a/l))}return s}class ai{constructor(e,t,i,n){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ir(t,this.TimeBufferType),this.values=ir(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ir(e.times,Array),values:ir(e.values,Array)};let n=e.getInterpolation();if(n!==e.DefaultInterpolation)i.interpolation=n;if(Ss(e.settings))i.settings={inTangents:ir(e.settings.inTangents,Array),outTangents:ir(e.settings.outTangents,Array)}}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new $a(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case pr:t=this.InterpolantFactoryMethodDiscrete;break;case fa:t=this.InterpolantFactoryMethodLinear;break;case da:t=this.InterpolantFactoryMethodSmooth;break;case Sl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(i);return Se("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return fa;case this.InterpolantFactoryMethodSmooth:return da;case this.InterpolantFactoryMethodBezier:return Sl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;if(Ss(this.settings))Bh(this.settings.inTangents,e),Bh(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;if(Ss(this.settings))zh(this.settings.inTangents,e),zh(this.settings.outTangents,e)}return this}trim(e,t){let i=this.times,n=i.length,r=0,s=n-1;while(r!==n&&i[r]<e)++r;while(s!==-1&&i[s]>t)--s;if(++s,r!==0||s!==n){if(r>=s)s=Math.max(s,1),r=s-1;let o=this.getValueSize();this.times=i.slice(r,s),this.values=this.values.slice(r*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)Oe("KeyframeTrack: Invalid value size in track.",this),e=!1;let i=this.times,n=this.values,r=i.length;if(r===0)Oe("KeyframeTrack: Track is empty.",this),e=!1;let s=null;for(let o=0;o!==r;o++){let a=i[o];if(typeof a==="number"&&isNaN(a)){Oe("KeyframeTrack: Time is not a valid number.",this,o,a),e=!1;break}if(s!==null&&s>a){Oe("KeyframeTrack: Out of order keys.",this,o,a,s),e=!1;break}s=a}if(n!==void 0){if(Tl(n))for(let o=0,a=n.length;o!==a;++o){let l=n[o];if(isNaN(l)){Oe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===da,r=e.length-1,s=1;for(let o=1;o<r;++o){let a=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(!n){let f=o*i,p=f-i,h=f+i;for(let g=0;g!==i;++g){let v=t[f+g];if(v!==t[p+g]||v!==t[h+g]){a=!0;break}}}else a=!0;if(a){if(o!==s){e[s]=e[o];let f=o*i,p=s*i;for(let h=0;h!==i;++h)t[p+h]=t[f+h]}++s}}if(r>0){e[s]=e[r];for(let o=r*i,a=s*i,l=0;l!==i;++l)t[a+l]=t[o+l];++s}if(s!==e.length)this.times=e.slice(0,s),this.values=t.slice(0,s*i);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);if(n.createInterpolant=this.createInterpolant,Ss(this.settings))n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return n}}function Bh(e,t){for(let i=0,n=e.length;i!==n;i+=2)e[i]+=t}function zh(e,t){for(let i=0,n=e.length;i!==n;i+=2)e[i]*=t}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=fa;class nr extends ai{constructor(e,t,i){super(e,t,i)}}nr.prototype.ValueTypeName="bool";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=pr;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;class Qa extends ai{constructor(e,t,i,n){super(e,t,i,n)}}Qa.prototype.ValueTypeName="color";class ja extends ai{constructor(e,t,i,n){super(e,t,i,n)}}ja.prototype.ValueTypeName="number";class el extends an{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,a=(i-t)/(n-t),l=e*o;for(let c=l+o;l!==c;l+=4)Kt.slerpFlat(r,0,s,l-o,s,l,a);return r}}class zo extends ai{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new el(this.times,this.values,this.getValueSize(),e)}}zo.prototype.ValueTypeName="quaternion";zo.prototype.InterpolantFactoryMethodSmooth=void 0;class rr extends ai{constructor(e,t,i){super(e,t,i)}}rr.prototype.ValueTypeName="string";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=pr;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;class tl extends ai{constructor(e,t,i,n){super(e,t,i,n)}}tl.prototype.ValueTypeName="vector";class il{constructor(e,t,i){let n=this,r=!1,s=0,o=0,a=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(c){if(o++,r===!1){if(n.onStart!==void 0)n.onStart(c,s,o)}r=!0},this.itemEnd=function(c){if(s++,n.onProgress!==void 0)n.onProgress(c,s,o);if(s===o){if(r=!1,n.onLoad!==void 0)n.onLoad()}},this.itemError=function(c){if(n.onError!==void 0)n.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),a)return a(c);return c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,f){return l.push(c,f),this},this.removeHandler=function(c){let f=l.indexOf(c);if(f!==-1)l.splice(f,2);return this},this.getHandler=function(c){for(let f=0,p=l.length;f<p;f+=2){let h=l[f],g=l[f+1];if(h.global)h.lastIndex=0;if(h.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var ec=new il;class Fi{constructor(e){if(this.manager=e!==void 0?e:ec,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,r){i.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Fi.DEFAULT_MATERIAL_NAME="__DEFAULT";class $i extends st{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Go extends $i{constructor(e,t,i){super(e,i);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(st.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}var rc=new $e,kh=new C,Vh=new C;class sr{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=Zt,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sn,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;kh.setFromMatrixPosition(e.matrixWorld),t.position.copy(kh),Vh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){rc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(rc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,s=n?n.z/r.x:1,o=n?n.w/r.y:1,a=n?n.x/r.x:0,l=n?n.y/r.y:0;if(e.coordinateSystem===Tn||e.reversedDepth)t.set(0.5*s,0,0,0.5*s+a,0,0.5*o,0,0.5*o+l,0,0,1,0,0,0,0,1);else t.set(0.5*s,0,0,0.5*s+a,0,0.5*o,0,0.5*o+l,0,0,0.5,0.5,0,0,0,1);t.multiply(rc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var nl=new C,rl=new Kt,Cn=new C;class Pr extends st{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(nl,rl,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(nl,rl,Cn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let n=super.updateWorldMatrix(e,t,i);if(this.matrixWorld.decompose(nl,rl,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(nl,rl,Cn.set(1,1,1)).invert();return n}clone(){return new this.constructor().copy(this)}}var or=new C,Hh=new me,Wh=new me;class Ht extends Pr{constructor(e=50,t=1,i=0.1,n=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=_r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(is*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(is*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){or.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(or.x,or.y).multiplyScalar(-e/or.z),or.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),i.set(or.x,or.y).multiplyScalar(-e/or.z)}getViewSize(e,t){return this.getViewBounds(e,Hh,Wh),t.subVectors(Wh,Hh)}setViewOffset(e,t,i,n,r,s){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(is*0.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-0.5*n,s=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:a,fullHeight:l}=s;r+=s.offsetX*n/a,t-=s.offsetY*i/l,n*=s.width/a,i*=s.height/l}let o=this.filmOffset;if(o!==0)r+=e*o/this.getFilmWidth();this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class sc extends sr{constructor(){super(new Ht(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=_r*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;if(i!==t.fov||n!==t.aspect||r!==t.far)t.fov=i,t.aspect=n,t.far=r,t.updateProjectionMatrix();super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class ko extends $i{constructor(e,t,i=0,n=Math.PI/3,r=0,s=2){super(e,t);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(st.DEFAULT_UP),this.updateMatrix(),this.target=new st,this.distance=i,this.angle=n,this.penumbra=r,this.decay=s,this.map=null,this.shadow=new sc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);if(t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture)t.object.map=this.map.toJSON(e).uuid;return t.object.shadow=this.shadow.toJSON(),t}}class oc extends sr{constructor(){super(new Ht(90,1,0.5,500));this.isPointLightShadow=!0}}class Lr extends $i{constructor(e,t,i=0,n=2){super(e,t);this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new oc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Dr extends Pr{constructor(e=-1,t=1,i=1,n=-1,r=0.1,s=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,s){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-e,s=i+e,o=n+t,a=n-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,s=r+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,s,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class ac extends sr{constructor(){super(new Dr(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Vo extends $i{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(st.DEFAULT_UP),this.updateMatrix(),this.target=new st,this.shadow=new ac}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}var bs=-90,Ts=1;class Nr extends st{constructor(e,t,i){super();this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ht(bs,Ts,e,t);n.layers=this.layers,this.add(n);let r=new Ht(bs,Ts,e,t);r.layers=this.layers,this.add(r);let s=new Ht(bs,Ts,e,t);s.layers=this.layers,this.add(s);let o=new Ht(bs,Ts,e,t);o.layers=this.layers,this.add(o);let a=new Ht(bs,Ts,e,t);a.layers=this.layers,this.add(a);let l=new Ht(bs,Ts,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,r,s,o,a]=t;for(let l of t)this.remove(l);if(e===_i)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Tn)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[r,s,o,a,l,c]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let S=!1;if(e.isWebGLRenderer===!0)S=e.state.buffers.depth.getReversed();else S=e.reversedDepthBuffer;if(e.setRenderTarget(i,0,n),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(i,1,n),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(i,2,n),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(i,3,n),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(i,4,n),S&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,n),S&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(f,p,h),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class sl extends Ht{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var lc="\\[\\]\\.:\\/",Wm=new RegExp("["+lc+"]","g"),cc="[^"+lc+"]",Xm="[^"+lc.replace("\\.","")+"]",qm=/((?:WC+[\/:])*)/.source.replace("WC",cc),Ym=/(WCOD+)?/.source.replace("WCOD",Xm),Zm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cc),Jm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cc),Km=new RegExp("^"+qm+Ym+Zm+Jm+"$"),$m=["material","materials","bones","map"];class Yh{constructor(e,t,i){let n=i||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];if(n!==void 0)n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}}class At{constructor(e,t,i){this.path=t,this.parsedPath=i||At.parseTrackName(t),this.node=At.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){if(!(e&&e.isAnimationObjectGroup))return new At(e,t,i);else return new At.Composite(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wm,"")}static parseTrackName(e){let t=Km.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);if($m.indexOf(r)!==-1)i.nodeName=i.nodeName.substring(0,n),i.objectName=r}if(i.propertyName===null||i.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let s=0;s<r.length;s++){let o=r[s];if(o.name===t||o.uuid===t)return o;let a=i(o.children);if(a)return a}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:i,propertyName:n,propertyIndex:r}=t;if(!e)e=At.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Se("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let s=e[n];if(s===void 0){let l=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",e);return}let o=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)o=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[r]!==void 0)r=e.morphTargetDictionary[r]}a=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else if(s.fromArray!==void 0&&s.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=s;else if(Array.isArray(s))a=this.BindingType.EntireArray,this.resolvedProperty=s;else this.propertyName=n;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}At.Composite=Yh;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var E2=new Float32Array(1);class Zh{static{this.prototype.isMatrix2=!0}constructor(e,t,i,n){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=n,this}}function hc(e,t,i,n){let r=tg(n);switch(i){case ha:return e*t;case Zr:return e*t/r.components*r.byteLength;case ur:return e*t/r.components*r.byteLength;case qi:return e*t*2/r.components*r.byteLength;case Jr:return e*t*2/r.components*r.byteLength;case ua:return e*t*3/r.components*r.byteLength;case gi:return e*t*4/r.components*r.byteLength;case Kr:return e*t*4/r.components*r.byteLength;case $r:case Qr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case jr:case es:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case qs:case Zs:return Math.max(e,16)*Math.max(t,8)/4;case Xs:case Ys:return Math.max(e,8)*Math.max(t,8)/2;case Js:case Ks:case Qs:case js:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case $s:case fr:case eo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case to:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case io:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case no:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ro:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case so:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case oo:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ao:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case lo:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case co:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ho:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case uo:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case fo:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case po:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case mo:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case go:case xo:case _o:return Math.ceil(e/4)*Math.ceil(t/4)*16;case vo:case yo:return Math.ceil(e/4)*Math.ceil(t/4)*8;case dr:case Mo:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${i} format.`)}function tg(e){switch(e){case Zt:case oa:return{byteLength:1,components:1};case Nn:case aa:case mi:return{byteLength:2,components:1};case qr:case Yr:return{byteLength:2,components:4};case ii:case Xr:case Jt:return{byteLength:4,components:1};case la:case ca:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ns}}));if(typeof window<"u")if(window.__THREE__)Se("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__=Ns;function ol(){let e=null,t=!1,i=null,n=null;function r(s,o){n=e.requestAnimationFrame(r),i(s,o)}return{start:function(){if(t===!0)return;if(i===null)return;if(e===null)return;n=e.requestAnimationFrame(r),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(n);t=!1},setAnimationLoop:function(s){i=s},setContext:function(s){e=s}}}function Jh(e){let t=new WeakMap;function i(a,l){let{array:c,usage:f}=a,p=c.byteLength,h=e.createBuffer();e.bindBuffer(l,h),e.bufferData(l,c,f),a.onUploadCallback();let g;if(c instanceof Float32Array)g=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=e.HALF_FLOAT;else if(c instanceof Uint16Array)g=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=e.SHORT;else if(c instanceof Uint32Array)g=e.UNSIGNED_INT;else if(c instanceof Int32Array)g=e.INT;else if(c instanceof Int8Array)g=e.BYTE;else if(c instanceof Uint8Array)g=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:p}}function n(a,l,c){let{array:f,updateRanges:p}=l;if(e.bindBuffer(c,a),p.length===0)e.bufferSubData(c,0,f);else{p.sort((g,v)=>g.start-v.start);let h=0;for(let g=1;g<p.length;g++){let v=p[h],S=p[g];if(S.start<=v.start+v.count+1)v.count=Math.max(v.count,S.start+S.count-v.start);else++h,p[h]=S}p.length=h+1;for(let g=0,v=p.length;g<v;g++){let S=p[g];e.bufferSubData(c,S.start*f.BYTES_PER_ELEMENT,f,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){if(a.isInterleavedBufferAttribute)a=a.data;return t.get(a)}function s(a){if(a.isInterleavedBufferAttribute)a=a.data;let l=t.get(a);if(l)e.deleteBuffer(l.buffer),t.delete(a)}function o(a,l){if(a.isInterleavedBufferAttribute)a=a.data;if(a.isGLBufferAttribute){let f=t.get(a);if(!f||f.version<a.version)t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,i(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Kh=`
#ifdef USE_ALPHAHASH

	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;

#endif
`;var $h=`
#ifdef USE_ALPHAHASH

	/**
	 * See: https://casual-effects.com/research/Wyman2017Hashed/index.html
	 */

	const float ALPHA_HASH_SCALE = 0.05; // Derived from trials only, and may be changed.

	float hash2D( vec2 value ) {

		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );

	}

	float hash3D( vec3 value ) {

		return hash2D( vec2( hash2D( value.xy ), value.z ) );

	}

	float getAlphaHashThreshold( vec3 position ) {

		// Find the discretized derivatives of our coordinates
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );

		// Find two nearest log-discretized noise scales
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);

		// Compute alpha thresholds at our two noise scales
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);

		// Factor to interpolate lerp with
		float lerpFactor = fract( log2( pixScale ) );

		// Interpolate alpha threshold from noise at two scales
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;

		// Pass into CDF to compute uniformly distrib threshold
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);

		// Find our final, uniformly distributed alpha threshold (ατ)
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;

		// Avoids ατ == 0. Could also do ατ =1-ατ
		return clamp( threshold , 1.0e-6, 1.0 );

	}

#endif
`;var Qh=`
#ifdef USE_ALPHAMAP

	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;

#endif
`;var jh=`
#ifdef USE_ALPHAMAP

	uniform sampler2D alphaMap;

#endif
`;var eu=`
#ifdef USE_ALPHATEST

	#ifdef ALPHA_TO_COVERAGE

	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;

	#else

	if ( diffuseColor.a < alphaTest ) discard;

	#endif

#endif
`;var tu=`
#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif
`;var iu=`
#ifdef USE_AOMAP

	// reads channel R, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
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

#endif
`;var nu=`
#ifdef USE_AOMAP

	uniform sampler2D aoMap;
	uniform float aoMapIntensity;

#endif
`;var ru=`
#ifdef USE_BATCHING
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

#endif
`;var su=`
#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif
`;var ou=`
vec3 transformed = vec3( position );

#ifdef USE_ALPHAHASH

	vPosition = vec3( position );

#endif
`;var au=`
vec3 objectNormal = vec3( normal );

#ifdef USE_TANGENT

	vec3 objectTangent = vec3( tangent.xyz );

#endif
`;var lu=`

float G_BlinnPhong_Implicit( /* const in float dotNL, const in float dotNV */ ) {

	// geometry term is (n dot l)(n dot v) / 4(n dot l)(n dot v)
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

	float G = G_BlinnPhong_Implicit( /* dotNL, dotNV */ );

	float D = D_BlinnPhong( shininess, dotNH );

	return F * ( G * D );

} // validated

`;var cu=`

#ifdef USE_IRIDESCENCE

	// XYZ to linear-sRGB color space
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);

	// Assume air interface for top
	// Note: We don't handle the case fresnel0 == 1
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {

		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );

	}

	// Conversion FO/IOR
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {

		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );

	}

	// ior is a value between 1.0 and 3.0. 1.0 is air interface
	float IorToFresnel0( float transmittedIor, float incidentIor ) {

		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));

	}

	// Fresnel equations for dielectric/dielectric interfaces.
	// Ref: https://belcour.github.io/blog/research/publication/2017/05/01/brdf-thin-film.html
	// Evaluation XYZ sensitivity curves in Fourier space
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

		// Force iridescenceIOR -> outsideIOR when thinFilmThickness -> 0.0
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		// Evaluate the cosTheta on the base layer (Snell law)
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );

		// Handle TIR:
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {

			return vec3( 1.0 );

		}

		float cosTheta2 = sqrt( cosTheta2Sq );

		// First interface
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;

		// Second interface
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) ); // guard against 1.0
		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;

		// Phase shift
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;

		// Compound terms
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );

		// Reflectance term for m = 0 (DC term amplitude)
		vec3 C0 = R12 + Rs;
		I = C0;

		// Reflectance term for m > 0 (pairs of diracs)
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {

			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;

		}

		// Since out of gamut colors might be produced, negative color values are clamped to 0.
		return max( I, vec3( 0.0 ) );

	}

#endif

`;var hu=`
#ifdef USE_BUMPMAP

	uniform sampler2D bumpMap;
	uniform float bumpScale;

	// Bump Mapping Unparametrized Surfaces on the GPU by Morten S. Mikkelsen
	// https://mmikk.github.io/papers3d/mm_sfgrad_bump.pdf

	// Evaluate the derivative of the height w.r.t. screen-space using forward differencing (listing 2)

	vec2 dHdxy_fwd() {

		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );

		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;

		return vec2( dBx, dBy );

	}

	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {

		// normalize is done to ensure that the bump map looks the same regardless of the texture's scale
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm; // normalized

		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );

		float fDet = dot( vSigmaX, R1 ) * faceDirection;

		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );

	}

#endif
`;var uu=`
#if NUM_CLIPPING_PLANES > 0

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

#endif
`;var fu=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];

#endif
`;var du=`
#if NUM_CLIPPING_PLANES > 0

	varying vec3 vClipPosition;

#endif
`;var pu=`
#if NUM_CLIPPING_PLANES > 0

	vClipPosition = - mvPosition.xyz;

#endif
`;var mu=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )

	diffuseColor *= vColor;

#endif
`;var gu=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )

	varying vec4 vColor;

#endif
`;var xu=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

	varying vec4 vColor;

#endif
`;var _u=`
#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )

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

#endif
`;var vu=`
#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6

#ifndef saturate
// <tonemapping_pars_fragment> may have defined saturate() already
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )

float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }

// expects values in the range of [0,1]x[0,1], returns values in the [0,1] range.
// do not collapse into a single function per: http://byteblacksmith.com/improvements-to-the-canonical-one-liner-glsl-rand-for-opengl-es-2-0/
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

#define inverseTransformDirection transformDirectionByInverseViewMatrix // @deprecated r185

vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {

	// upper-left 3x3 of view matrix is assumed to be orthogonal

	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );

}

vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {

	// upper-left 3x3 of view matrix is assumed to be orthogonal

	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );

}

bool isPerspectiveMatrix( mat4 m ) {

	return m[ 2 ][ 3 ] == - 1.0;

}

vec2 equirectUv( in vec3 dir ) {

	// dir is assumed to be unit length

	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;

	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;

	return vec2( u, v );

}

vec3 BRDF_Lambert( const in vec3 diffuseColor ) {

	return RECIPROCAL_PI * diffuseColor;

} // validated

vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {

	// Original approximation by Christophe Schlick '94
	// float fresnel = pow( 1.0 - dotVH, 5.0 );

	// Optimized variant (presented by Epic at SIGGRAPH '13)
	// https://cdn2.unrealengine.com/Resources/files/2013SiggraphPresentationsNotes-26915738.pdf
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );

	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );

} // validated

float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {

	// Original approximation by Christophe Schlick '94
	// float fresnel = pow( 1.0 - dotVH, 5.0 );

	// Optimized variant (presented by Epic at SIGGRAPH '13)
	// https://cdn2.unrealengine.com/Resources/files/2013SiggraphPresentationsNotes-26915738.pdf
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );

	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );

} // validated
`;var yu=`

vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT

	vec3 transformedTangent = objectTangent;

#endif

#ifdef USE_BATCHING

	// this is in lieu of a per-instance normal-matrix
	// non-uniform scaling in the instance matrix is supported
	// shear transforms are not supported

	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;

	#ifdef USE_TANGENT

		transformedTangent = bm * transformedTangent;

	#endif

#endif

#ifdef USE_INSTANCING

	// this is in lieu of a per-instance normal-matrix
	// non-uniform scaling in the instance matrix is supported
	// shear transforms are not supported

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

#endif
`;var Mu=`
#ifdef USE_DISPLACEMENTMAP

	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;

#endif
`;var Su=`
#ifdef USE_DISPLACEMENTMAP

	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );

#endif
`;var bu=`
#ifdef USE_EMISSIVEMAP

	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );

	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		emissiveColor = sRGBTransferEOTF( emissiveColor );

	#endif

	totalEmissiveRadiance *= emissiveColor.rgb;

#endif
`;var Tu=`
#ifdef USE_EMISSIVEMAP

	uniform sampler2D emissiveMap;

#endif
`;var Au=`
gl_FragColor = linearToOutputTexel( gl_FragColor );
`;var wu=`

vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}

vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}

vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}

`;var Eu=`
#ifdef USE_ENVMAP

	#ifdef ENV_WORLDPOS

		vec3 cameraToFrag;

		if ( isOrthographic ) {

			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );

		} else {

			cameraToFrag = normalize( vWorldPosition - cameraPosition );

		}

		// Transforming Normal Vectors with the Inverse Transformation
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

#endif
`;var Ru=`
#ifdef USE_ENVMAP

	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;

	#ifdef ENVMAP_TYPE_PMREM

		// Invert PMREMGenerator.lodToRoughness(). Matches Filament's perceptualRoughnessToLod().
		// https://github.com/google/filament/blob/main/shaders/src/surface_light_indirect.fs
		float roughnessToMip( const in float roughness ) {

			float r = clamp( roughness, 0.0, 1.0 );

			return ENVMAP_MAX_LOD * r * ( 2.0 - r );

		}

	#endif

#endif
`;var Cu=`
#ifdef USE_ENVMAP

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

#endif
`;var Iu=`
#ifdef USE_ENVMAP

	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )

		#define ENV_WORLDPOS

	#endif

	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;

	#else

		varying vec3 vReflect;
		uniform float refractionRatio;

	#endif

#endif
`;var Pu=`
#ifdef USE_ENVMAP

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

#endif
`;var Lu=`
#ifdef USE_FOG

	vFogDepth = - mvPosition.z;

#endif
`;var Du=`
#ifdef USE_FOG

	varying float vFogDepth;

#endif
`;var Nu=`
#ifdef USE_FOG

	#ifdef FOG_EXP2

		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );

	#else

		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );

	#endif

	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );

#endif
`;var Fu=`
#ifdef USE_FOG

	uniform vec3 fogColor;
	varying float vFogDepth;

	#ifdef FOG_EXP2

		uniform float fogDensity;

	#else

		uniform float fogNear;
		uniform float fogFar;

	#endif

#endif
`;var Uu=`

#ifdef USE_GRADIENTMAP

	uniform sampler2D gradientMap;

#endif

vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {

	// dotNL will be from -1.0 to 1.0
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );

	#ifdef USE_GRADIENTMAP

		return vec3( textureLod( gradientMap, coord, 0.0 ).r );

	#else

		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );

	#endif

}
`;var Ou=`
#ifdef USE_LIGHTMAP

	uniform sampler2D lightMap;
	uniform float lightMapIntensity;

#endif
`;var Bu=`
LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;
`;var zu=`
varying vec3 vViewPosition;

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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert
`;var Gu=`
uniform bool receiveShadow;
uniform vec3 ambientLightColor;

vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {

	vec3 irradiance = ambientLightColor;

	return irradiance;

}

float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {

	// based upon Frostbite 3 Moving to Physically-based Rendering
	// page 32, equation 26: E[window1]
	// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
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

	// light is an out parameter as having it as a return value caused compiler errors on some devices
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

	// light is an out parameter as having it as a return value caused compiler errors on some devices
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

	// Pre-computed values of LinearTransformedCosine approximation of BRDF
	// BRDF approximation Texture is 64x64
	uniform sampler2D ltc_1; // RGBA Float
	uniform sampler2D ltc_2; // RGBA Float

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

// Ambient and hemisphere lights stand in for a distant environment, so they reflect their irradiance / PI
vec3 getIndirectLightRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {

	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );

	#if ( NUM_HEMI_LIGHTS > 0 )

		// Mixing the reflection with the normal is more accurate for rough objects, see getIBLRadiance()
		vec3 reflectVec = normalize( mix( reflect( - viewDir, normal ), normal, pow4( roughness ) ) );

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {

			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], reflectVec );

		}
		#pragma unroll_loop_end

	#endif

	return irradiance * RECIPROCAL_PI;

}

#include <lightprobes_pars_fragment>
`;var ku=`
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

			// Mixing the reflection with the normal is more accurate and keeps rough objects from gathering light from behind their tangent plane.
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

				// The retroreflective lobe returns light toward its source, so the environment is sampled along the view direction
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

			  // https://google.github.io/filament/Filament.md.html#lighting/imagebasedlights/anisotropy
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

				  // https://google.github.io/filament/Filament.md.html#lighting/imagebasedlights/anisotropy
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

#endif
`;var Vu=`
ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;
`;var Hu=`
varying vec3 vViewPosition;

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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon
`;var Wu=`
BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;
`;var Xu=`
varying vec3 vViewPosition;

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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong
`;var qu=`
PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;

vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );

// Minimum roughness, so even a perfect mirror samples a prefiltered level of the environment map.
// Matches Filament's desktop MIN_PERCEPTUAL_ROUGHNESS: https://github.com/google/filament/blob/main/shaders/src/surface_material.fs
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

	material.clearcoat = saturate( material.clearcoat ); // Burley clearcoat model
	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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

	// Roughness along the anisotropy bitangent is the material roughness, while the tangent roughness increases with anisotropy.
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );

	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;

#endif
`;var Yu=`

uniform sampler2D dfgLUT;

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

// temporary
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

	// Portsmouth et al. 2025, "EON: A Practical Energy-Preserving Rough Diffuse BRDF"
	// https://jcgt.org/published/0014/01/06/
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

// Moving Frostbite to Physically Based Rendering 3.0 - page 12, listing 2
// https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {

	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );

	return 0.5 / max( gv + gl, EPSILON );

}

// Microfacet Models for Refraction through Rough Surfaces - equation (33)
// http://graphicrants.blogspot.com/2013/08/specular-brdf-reference.html
// alpha is "roughness squared" in Disney’s reparameterization
float D_GGX( const in float alpha, const in float dotNH ) {

	float a2 = pow2( alpha );

	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0; // avoid alpha = 0 with dotNH = 1

	return RECIPROCAL_PI * a2 / pow2( denom );

}

// https://google.github.io/filament/Filament.md.html#materialsystem/anisotropicmodel/anisotropicspecularbrdf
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

	// GGX Distribution, Schlick Fresnel, GGX_SmithCorrelated Visibility
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {

		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 ); // punctual lights need a minimum roughness to show a highlight

		float alpha = pow2( roughness ); // UE4's roughness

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
	float roughness = max( material.roughness, 0.045 ); // punctual lights need a minimum roughness to show a highlight

	float alpha = pow2( roughness ); // UE4's roughness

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

// Rect Area Light

// Real-Time Polygonal-Light Shading with Linearly Transformed Cosines
// by Eric Heitz, Jonathan Dupuy, Stephen Hill and David Neubelt
// code: https://github.com/selfshadow/ltc_code/

vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {

	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;

	float dotNV = saturate( dot( N, V ) );

	// texture parameterized by sqrt( GGX alpha ) and sqrt( 1 - cos( theta ) )
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );

	uv = uv * LUT_SCALE + LUT_BIAS;

	return uv;

}

float LTC_ClippedSphereFormFactor( const in vec3 f ) {

	// Real-Time Area Lighting: a Journey from Research to Production (p.102)
	// An approximation of the form factor of a horizon-clipped rectangle.

	float l = length( f );

	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );

}

vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {

	float x = dot( v1, v2 );

	float y = abs( x );

	// rational polynomial approximation to theta / sin( theta ) / 2PI
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;

	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;

	return cross( v1, v2 ) * theta_sintheta;

}

vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {

	// bail if point is on back side of plane of light
	// assumes ccw winding order of light vertices
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );

	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );

	// construct orthonormal basis around N
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 ); // negated from paper; possibly due to a different handedness of world coordinate system

	// compute transform
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );

	// transform rect
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );

	// project rect onto sphere
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );

	// calculate vector form factor
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );

	// adjust for horizon clipping
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );

/*
	// alternate method of adjusting for horizon clipping (see reference)
	// refactoring required
	float len = length( vectorFormFactor );
	float z = vectorFormFactor.z / len;

	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;

	// tabulated horizon-clipped sphere, apparently...
	vec2 uv = vec2( z * 0.5 + 0.5, len );
	uv = uv * LUT_SCALE + LUT_BIAS;

	float scale = texture2D( ltc_2, uv ).w;

	float result = len * scale;
*/

	return vec3( result );

}

// End Rect Area Light

#if defined( USE_SHEEN )

// https://github.com/google/filament/blob/main/shaders/src/surface_brdf.fs
float D_Charlie( float roughness, float dotNH ) {

	float alpha = pow2( roughness );

	// Estevez and Kulla 2017, "Production Friendly Microfacet Sheen BRDF"
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 ); // 2^(-14/2), so sin2h^2 > 0 in fp16

	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );

}

// https://github.com/google/filament/blob/main/shaders/src/surface_brdf.fs
float V_Neubelt( float dotNV, float dotNL ) {

	// Neubelt and Pettineo 2013, "Crafting a Next-gen Material Pipeline for The Order: 1886"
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

// This is a curve-fit approximation to the "Charlie sheen" BRDF integrated over the hemisphere from
// Estevez and Kulla 2017, "Production Friendly Microfacet Sheen BRDF".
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

// Fdez-Agüera's "Multiple-Scattering Microfacet Model for Real-Time Image Based Lighting"
// Approximates multiscattering in order to preserve energy.
// http://www.jcgt.org/published/0008/01/03/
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

	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619; // 1/21
	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );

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
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight; // counterclockwise; light shines in local neg z direction
		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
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

		// LTC Fresnel Approximation by Stephen Hill
		// http://blog.selfshadow.com/publications/s2016-advances/s2016_ltc_fresnel.pdf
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

			// LTC Fresnel Approximation for clearcoat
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

		// Minimal Retroreflective Microfacet Model:
		// https://jcgt.org/published/0015/01/04/
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );

		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );

	#endif

	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;

	// Light reflected by the specular interface is not available to the diffuse layer ( glTF fresnel_mix )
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

	// Energy reflected by the specular lobe is not available to the diffuse layer
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );

	#ifdef USE_IRIDESCENCE

		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );

	#else

		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );

	#endif

	#ifdef USE_DIFFUSE_ROUGHNESS

		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		// Irradiance has already integrated the cosine term, so use the directional
		// albedo to approximate EON under locally uniform incident radiance.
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

	// Compute multiscattering separately for dielectric and metallic, then mix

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

	// Mix based on metalness
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );

	// The multiple scattering lobe has the shape of the single scattering lobe, so it scales the radiance, see
	// Turquin, "Practical multiple scattering compensation for microfacet models"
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

// ref: https://seblagarde.files.wordpress.com/2015/07/course_notes_moving_frostbite_to_pbr_v32.pdf
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {

	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );

}

// Jimenez et al. 2016, "Practical Realtime Strategies for Accurate Indirect Occlusion"
// Light surfaces bounce light back into their crevices, so they darken less
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {

	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;

	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );

}
`;var Zu=`
/**
 * This is a template that can be used to light a material, it uses pluggable
 * RenderEquations (RE)for specific lighting scenarios.
 *
 * Instructions for use:
 * - Ensure that both RE_Direct, RE_IndirectDiffuse and RE_IndirectSpecular are defined
 * - Create a material parameter that is to be passed as the third parameter to your lighting functions.
 *
 * TODO:
 * - Add area light support.
 * - Add sphere light support.
 * - Add diffuse light probe (irradiance cubemap) support.
 */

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

		// Iridescence F0 approximation
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );

	}

#endif

#ifdef STANDARD

	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );

	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;

	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )

		// Multi-scattering energy compensation for direct lighting
		// Based on "Practical Multiple Scattering Compensation for Microfacet Models"
		// https://blog.selfshadow.com/publications/turquin/ms_comp_final.pdf

		// Energy of the single-scattering lobe in a white furnace ( F0 = F90 = 1 )
		float EssMs = material.dfg.x + material.dfg.y;

		// Compensate for the energy lost to multiple scattering, tinting the added term by F0 ( equation 16 )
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

		// spot lights are ordered [shadows with maps, shadows without maps, maps without shadows, none]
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

		// Sample the last grid whose cells contain the fragment.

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

	vec3 radiance = getIndirectLightRadiance( geometryViewDir, geometryNormal, material.roughness );
	vec3 clearcoatRadiance = vec3( 0.0 );

	#ifdef USE_CLEARCOAT

		clearcoatRadiance += getIndirectLightRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );

	#endif

#endif
`;var Ju=`
#if defined( RE_IndirectDiffuse )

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

#endif
`;var Ku=`
#if defined( RE_IndirectDiffuse )

	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif

#if defined( RE_IndirectSpecular )

	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

#endif
`;var $u=`
#if NUM_LIGHT_PROBE_GRIDS > 0

// Single atlas 3D texture that stores all 7 SH sub-volumes stacked along Z.
// Atlas depth = 7 * ( nz + 2 ) where nz = probesResolution.z.
// Each sub-volume occupies ( nz + 2 ) slices: 1 padding + nz data + 1 padding.
// Padding is a copy of the first / last data slice and prevents color bleeding
// when the hardware linear filter reads across a sub-volume boundary.
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];

uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];

bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {

	vec3 spacing = ( probesMax - probesMin ) / probesResolution;

	// An axis with a single probe isn't offset along the normal, since that offset would span the whole grid.

	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );

	// Grow the bounds by 1% of a cell, so fragments on the bounds aren't left out by
	// precision errors or samples outside of the triangle.

	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );

}

vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {

	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;

	// Offset sample position along normal by half a probe spacing
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;

	// The bounds hold one cell per probe, so they map directly to the probe grid.
	// Clamp to the texel centers of the outermost probes (XY and Z).
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );

	// Atlas UV mapping along Z:
	//   paddedSlices = nz + 2  (1 padding texel at each end of every sub-volume)
	//   atlasDepth   = 7 * paddedSlices
	//   For sub-volume t the first DATA texel sits at atlas slice t*paddedSlices + 1.
	//   Given probe-grid texel-centre UVZ = ( iz + 0.5 ) / nz the atlas UV is:
	//     atlasUvZ = ( uvw.z * nz + t * paddedSlices + 1 ) / atlasDepth
	//
	// uvZBase encodes the nz-scaled Z plus the intra-volume offset (+ 1 for padding),
	// so adding t*paddedSlices steps to each successive sub-volume.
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

	// Unpack 9 vec3 SH L2 coefficients
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;

	// Evaluate L2 irradiance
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

#endif
`;var Qu=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	// Doing a strict comparison with == 1.0 can cause noise artifacts
	// on some platforms. See issue #17623.
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;

#endif
`;var ju=`
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )

	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var ef=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	varying float vFragDepth;
	varying float vIsPerspective;

#endif
`;var tf=`
#ifdef USE_LOGARITHMIC_DEPTH_BUFFER

	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );

#endif
`;var nf=`
#ifdef USE_MAP

	vec4 sampledDiffuseColor = texture2D( map, vMapUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures (#26516)

		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );

	#endif

	diffuseColor *= sampledDiffuseColor;

#endif
`;var rf=`
#ifdef USE_MAP

	uniform sampler2D map;

#endif
`;var sf=`
#if defined( USE_MAP ) || defined( USE_ALPHAMAP )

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

#endif
`;var of=`
#if defined( USE_POINTS_UV )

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

#endif
`;var af=`
float metalnessFactor = metalness;

#ifdef USE_METALNESSMAP

	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );

	// reads channel B, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	metalnessFactor *= texelMetalness.b;

#endif
`;var lf=`
#ifdef USE_METALNESSMAP

	uniform sampler2D metalnessMap;

#endif
`;var cf=`
#ifdef USE_INSTANCING_MORPH

	float morphTargetInfluences[ MORPHTARGETS_COUNT ];

	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;

	}
#endif
`;var hf=`
#if defined( USE_MORPHCOLORS )

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting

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

#endif
`;var uf=`
#ifdef USE_MORPHNORMALS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in normal = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	objectNormal *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var ff=`
#ifdef USE_MORPHTARGETS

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

#endif
`;var df=`
#ifdef USE_MORPHTARGETS

	// morphTargetBaseInfluence is set based on BufferGeometry.morphTargetsRelative value:
	// When morphTargetsRelative is false, this is set to 1 - sum(influences); this results in position = sum((target - base) * influence)
	// When morphTargetsRelative is true, this is set to 1; as a result, all morph targets are simply added to the base after weighting
	transformed *= morphTargetBaseInfluence;

	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {

		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];

	}

#endif
`;var pf=`
float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;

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

// non perturbed normal for clearcoat among others

vec3 nonPerturbedNormal = normal;

`;var mf=`

#ifdef USE_NORMALMAP_OBJECTSPACE

	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0; // overrides both flatShading and attribute normals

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

#endif
`;var gf=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var xf=`
#ifndef FLAT_SHADED

	varying vec3 vNormal;

	#ifdef USE_TANGENT

		varying vec3 vTangent;
		varying vec3 vBitangent;

	#endif

#endif
`;var _f=`
#ifndef FLAT_SHADED // normal is computed with derivatives when FLAT_SHADED

	vNormal = normalize( transformedNormal );

	#ifdef USE_TANGENT

		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );

		#ifdef FLIP_SIDED

			vBitangent = - vBitangent;

		#endif

	#endif

#endif
`;var vf=`
#ifdef USE_NORMALMAP

	uniform sampler2D normalMap;
	uniform vec2 normalScale;

#endif

#ifdef USE_NORMALMAP_OBJECTSPACE

	uniform mat3 normalMatrix;

#endif

#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )

	// Normal Mapping Without Precomputed Tangents
	// http://www.thetenthplanet.de/archives/1180

	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {

		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );

		vec3 N = surf_norm; // normalized

		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );

		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;

		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );

		return mat3( T * scale, B * scale, N );

	}

#endif
`;var yf=`
#ifdef USE_CLEARCOAT

	vec3 clearcoatNormal = nonPerturbedNormal;

#endif
`;var Mf=`
#ifdef USE_CLEARCOAT_NORMALMAP

	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;

	clearcoatNormal = normalize( tbn2 * clearcoatMapN );

#endif
`;var Sf=`

#ifdef USE_CLEARCOATMAP

	uniform sampler2D clearcoatMap;

#endif

#ifdef USE_CLEARCOAT_NORMALMAP

	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;

#endif

#ifdef USE_CLEARCOAT_ROUGHNESSMAP

	uniform sampler2D clearcoatRoughnessMap;

#endif
`;var bf=`

#ifdef USE_IRIDESCENCEMAP

	uniform sampler2D iridescenceMap;

#endif

#ifdef USE_IRIDESCENCE_THICKNESSMAP

	uniform sampler2D iridescenceThicknessMap;

#endif
`;var Tf=`
#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif

#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif

gl_FragColor = vec4( outgoingLight, diffuseColor.a );
`;var Af=`
vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}

vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}

const float PackUpscale = 256. / 255.; // fraction -> 0..1 (including 1)
const float UnpackDownscale = 255. / 256.; // 0..1 -> fraction (excluding 1)
const float ShiftRight8 = 1. / 256.;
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
	// the 0.9999 tweak is unimportant, very tiny empirical improvement
	// return vec3( vuf * Inv255, gf * PackUpscale, bf * 0.9999 );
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

// NOTE: viewZ, the z-coordinate in camera space, is negative for points in front of the camera

float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	// -near maps to 0; -far maps to 1
	return ( viewZ + near ) / ( near - far );
}

float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {

	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;

	#else

		return depth * ( near - far ) - near;

	#endif
}

// NOTE: https://twitter.com/gonnavis/status/1377183786949959682

float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	// -near maps to 0; -far maps to 1
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}

float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER

		return ( near * far ) / ( ( near - far ) * depth - near );

	#else

		return ( near * far ) / ( ( far - near ) * depth - far );

	#endif
}
`;var wf=`
#ifdef PREMULTIPLIED_ALPHA

	gl_FragColor.rgb *= gl_FragColor.a;

#endif
`;var Ef=`
vec4 mvPosition = vec4( transformed, 1.0 );

#ifdef USE_BATCHING

	mvPosition = batchingMatrix * mvPosition;

#endif

#ifdef USE_INSTANCING

	mvPosition = instanceMatrix * mvPosition;

#endif

mvPosition = modelViewMatrix * mvPosition;

gl_Position = projectionMatrix * mvPosition;
`;var Rf=`
#ifdef DITHERING

	gl_FragColor.rgb = dithering( gl_FragColor.rgb );

#endif
`;var Cf=`
#ifdef DITHERING

	// based on https://www.shadertoy.com/view/MslGR8
	vec3 dithering( vec3 color ) {
		//Calculate grid position
		float grid_position = rand( gl_FragCoord.xy );

		//Shift the individual colors differently, thus making it even harder to see the dithering pattern
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );

		//modify shift according to grid position.
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );

		//shift the color by dither_shift
		return color + dither_shift_RGB;
	}

#endif
`;var If=`
float roughnessFactor = roughness;

#ifdef USE_ROUGHNESSMAP

	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );

	// reads channel G, compatible with a combined OcclusionRoughnessMetallic (RGB) texture
	roughnessFactor *= texelRoughness.g;

#endif
`;var Pf=`
#ifdef USE_ROUGHNESSMAP

	uniform sampler2D roughnessMap;

#endif
`;var Lf=`
#if NUM_SPOT_LIGHT_COORDS > 0

	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];

#endif

#if NUM_SPOT_LIGHT_MAPS > 0

	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];

#endif

#ifdef USE_SHADOWMAP

	#if NUM_SUN_LIGHT_SHADOWS > 0

		// must match the cascade count in SunLightShadow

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

		// Interleaved Gradient Noise for randomizing sampling patterns
		float interleavedGradientNoise( vec2 position ) {

			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );

		}

		// Vogel disk sampling for uniform circular distribution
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

				// Hardware PCF with LinearFilter gives us 4-tap filtering per sample
				// 5 samples using Vogel disk + IGN = effectively 20 filtered taps with better distribution
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;

				// Use IGN to rotate sampling pattern per pixel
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
				
				// Early return if fully lit
				if ( hard_shadow == 1.0 ) {

					shadow = 1.0;

				} else {

					// Variance must be non-zero to avoid division by zero
					variance = max( variance, 0.0000001 );

					// Distance from mean
					float d = shadowCoord.z - mean;

					// Chebyshev's inequality for upper bound on probability
					float p_max = variance / ( variance + d * d );

					// Reduce light bleeding by remapping [amount, 1] to [0, 1]
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );

					shadow = max( hard_shadow, p_max );

				}

			}

			return mix( 1.0, shadow, shadowIntensity );

		}

	#else // SHADOWMAP_TYPE_BASIC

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

			// walk the cascades back to front so each fade band can blend with the shadow behind it

			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {

				// ( begin, end, fade start ) view depths of the cascade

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

		// for point lights, the uniform @vShadowCoord is re-purposed to hold
		// the vector from the light to the world-space position of the fragment.
		vec3 lightToPosition = shadowCoord.xyz;

		// Direction from light to fragment
		vec3 bd3D = normalize( lightToPosition );

		// For cube shadow maps, depth is stored as distance along each face's view axis, not radial distance
		// The view-space depth is the maximum component of the direction vector (which face is sampled)
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );

		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {

			// Each sample is compared against the depth of the point next to the fragment in its direction,
			// on whichever face of the cube it falls, so the comparison is the same on every face. A face
			// stores the depth along its own axis, which for the point at direction * lightDistance is
			// lightDistance * max( |x|, |y|, |z| ) of the direction, and perspective depth is a + b / z.
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;

			#ifdef USE_REVERSED_DEPTH_BUFFER

				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );

			#else

				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );

			#endif

			// Hardware PCF with LinearFilter gives us 4-tap filtering per sample
			// Use Vogel disk + IGN sampling for better quality
			float texelSize = shadowRadius / shadowMapSize.x;

			// Build a tangent-space coordinate system for applying offsets
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );

			// Use IGN to rotate sampling pattern per pixel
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

		// for point lights, the uniform @vShadowCoord is re-purposed to hold
		// the vector from the light to the world-space position of the fragment.
		vec3 lightToPosition = shadowCoord.xyz;

		// For cube shadow maps, depth is stored as distance along each face's view axis, not radial distance
		// The view-space depth is the maximum component of the direction vector (which face is sampled)
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );

		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {

			// viewZ to perspective depth

			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;

			// Direction from light to fragment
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

#endif
`;var Df=`

#if NUM_SPOT_LIGHT_COORDS > 0

	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];

#endif

#ifdef USE_SHADOWMAP

	#if NUM_SUN_LIGHT_SHADOWS > 0

		// cascade selection and shadow coordinates are computed per fragment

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

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): uniforms for area light shadows

	#endif
	*/

#endif
`;var Nf=`

#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )

	#ifdef HAS_NORMAL

		// Offsetting the position used for querying occlusion along the world normal can be used to reduce shadow acne.

		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );

	#else

		vec3 shadowWorldNormal = vec3( 0.0 ); // fallback, see #21483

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

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): update vAreaShadowCoord with area light info

	#endif
	*/

#endif

// spot lights can be evaluated without active shadow mapping (when SpotLight.map is used)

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

#endif


`;var Ff=`
float getShadowMask() {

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

	/*
	#if NUM_RECT_AREA_LIGHTS > 0

		// TODO (abelnation): update shadow for Area light

	#endif
	*/

	#endif

	return shadow;

}
`;var Uf=`
#ifdef USE_SKINNING

	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );

#endif
`;var Of=`
#ifdef USE_SKINNING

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

#endif
`;var Bf=`
#ifdef USE_SKINNING

	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );

	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;

	transformed = ( bindMatrixInverse * skinned ).xyz;

#endif
`;var zf=`
#ifdef USE_SKINNING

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

#endif
`;var Gf=`
float specularStrength;

#ifdef USE_SPECULARMAP

	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;

#else

	specularStrength = 1.0;

#endif
`;var kf=`
#ifdef USE_SPECULARMAP

	uniform sampler2D specularMap;

#endif
`;var Vf=`
#if defined( TONE_MAPPING )

	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );

#endif
`;var Hf=`
#ifndef saturate
// <common> may have defined saturate() already
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif

uniform float toneMappingExposure;

// exposure only
vec3 LinearToneMapping( vec3 color ) {

	return saturate( toneMappingExposure * color );

}

// source: https://www.cs.utah.edu/docs/techreports/2002/pdf/UUCS-02-001.pdf
vec3 ReinhardToneMapping( vec3 color ) {

	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );

}

// source: http://filmicworlds.com/blog/filmic-tonemapping-operators/
vec3 CineonToneMapping( vec3 color ) {

	// filmic operator by Jim Hejl and Richard Burgess-Dawson
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );

}

// source: https://github.com/selfshadow/ltc_code/blob/master/webgl/shaders/ltc/ltc_blit.fs
vec3 RRTAndODTFit( vec3 v ) {

	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;

}

// this implementation of ACES is modified to accommodate a brighter viewing environment.
// the scale factor of 1/0.6 is subjective. see discussion in #19621.

vec3 ACESFilmicToneMapping( vec3 color ) {

	// sRGB => XYZ => D65_2_D60 => AP1 => RRT_SAT
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ), // transposed from source
		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);

	// ODT_SAT => XYZ => D60_2_D65 => sRGB
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ), // transposed from source
		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);

	color *= toneMappingExposure / 0.6;

	color = ACESInputMat * color;

	// Apply RRT and ODT
	color = RRTAndODTFit( color );

	color = ACESOutputMat * color;

	// Clamp to [0, 1]
	return saturate( color );

}

// Matrices for rec 2020 <> rec 709 color space conversion
// matrix provided in row-major order so it has been transposed
// https://www.itu.int/pub/R-REP-BT.2407-2017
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

// https://iolite-engine.com/blog_posts/minimal_agx_implementation
// Mean error^2: 3.6705141e-06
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

// AgX Tone Mapping implementation based on Filament, which in turn is based
// on Blender's implementation using rec 2020 primaries
// https://github.com/google/filament/pull/7236
// Inputs and outputs are encoded as Linear-sRGB.

vec3 AgXToneMapping( vec3 color ) {

	// AgX constants
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);

	// explicit AgXOutsetMatrix generated from Filaments AgXOutsetMatrixInv
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);

	// LOG2_MIN      = -10.0
	// LOG2_MAX      =  +6.5
	// MIDDLE_GRAY   =  0.18
	const float AgxMinEv = - 12.47393;  // log2( pow( 2, LOG2_MIN ) * MIDDLE_GRAY )
	const float AgxMaxEv = 4.026069;    // log2( pow( 2, LOG2_MAX ) * MIDDLE_GRAY )

	color *= toneMappingExposure;

	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;

	color = AgXInsetMatrix * color;

	// Log2 encoding
	color = max( color, 1e-10 ); // avoid 0 or negative numbers for log2
	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );

	color = clamp( color, 0.0, 1.0 );

	// Apply sigmoid
	color = agxDefaultContrastApprox( color );

	// Apply AgX look
	// v = agxLook(v, look);

	color = AgXOutsetMatrix * color;

	// Linearize
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );

	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;

	// Gamut mapping. Simple clamp for now.
	color = clamp( color, 0.0, 1.0 );

	return color;

}

// https://modelviewer.dev/examples/tone-mapping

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

vec3 CustomToneMapping( vec3 color ) { return color; }
`;var Wf=`
#ifdef USE_TRANSMISSION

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

#endif
`;var Xf=`
#ifdef USE_TRANSMISSION

	// Transmission code is based on glTF-Sampler-Viewer
	// https://github.com/KhronosGroup/glTF-Sample-Viewer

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

	// Mipped Bicubic Texture Filtering by N8
	// https://www.shadertoy.com/view/Dl2SDW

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

	// g0 and g1 are the two amplitude functions
	float g0( float a ) {

		return w0( a ) + w1( a );

	}

	float g1( float a ) {

		return w2( a ) + w3( a );

	}

	// h0 and h1 are the two offset functions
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

		// Direction of refracted light.
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );

		// Compute rotation-independent scaling of the model matrix.
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );

		// The thickness is specified in local space.
		return normalize( refractionVector ) * thickness * modelScale;

	}

	float applyIorToRoughness( const in float roughness, const in float ior ) {

		// Scale roughness with IOR so that an IOR of 1.0 results in no microfacet refraction and
		// an IOR of 1.5 results in the default amount of microfacet refraction.
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );

	}

	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {

		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );

	}

	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {

		if ( isinf( attenuationDistance ) ) {

			// Attenuation distance is +∞, i.e. the transmitted color is not attenuated at all.
			return vec3( 1.0 );

		} else {

			// Compute light attenuation using Beer's law.
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance ); // Beer's law
			return transmittance;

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

				// Project refracted vector on the framebuffer, while mapping to normalized device coordinates.
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;

				// Sample framebuffer to get pixel the refracted ray hits.
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;

				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];

			}

			transmittedLight.a /= 3.0;

		#else

			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;

			// Project refracted vector on the framebuffer, while mapping to normalized device coordinates.
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;

			// Sample framebuffer to get pixel the refracted ray hits.
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );

		#endif

		vec3 attenuatedColor = transmittance * transmittedLight.rgb;

		// Get the specular component.
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );

		// As less light is transmitted, the opacity should be increased. This simple approximation does a decent job
		// of modulating a CSS background, and has no effect when the buffer is opaque, due to a solid object or clear color.
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;

		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );

	}
#endif
`;var qf=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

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

#endif
`;var Yf=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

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

#endif
`;var Zf=`
#if defined( USE_UV ) || defined( USE_ANISOTROPY )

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

#endif
`;var Jf=`
#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0

	vec4 worldPosition = vec4( transformed, 1.0 );

	#ifdef USE_BATCHING

		worldPosition = batchingMatrix * worldPosition;

	#endif

	#ifdef USE_INSTANCING

		worldPosition = instanceMatrix * worldPosition;

	#endif

	worldPosition = modelMatrix * worldPosition;

#endif
`;var Kf=`
varying vec2 vUv;
uniform mat3 uvTransform;

void main() {

	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;

	gl_Position = vec4( position.xy, 1.0, 1.0 );

}
`,$f=`
uniform sampler2D t2D;
uniform float backgroundIntensity;

varying vec2 vUv;

void main() {

	vec4 texColor = texture2D( t2D, vUv );

	#ifdef DECODE_VIDEO_TEXTURE

		// use inline sRGB decode until browsers properly support SRGB8_ALPHA8 with video textures

		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );

	#endif

	texColor.rgb *= backgroundIntensity;

	gl_FragColor = texColor;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var Qf=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,jf=`

uniform float backgroundBlurriness;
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

}
`;var ed=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

	gl_Position.z = gl_Position.w; // set z to camera.far

}
`,td=`
uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;

varying vec3 vWorldDirection;

void main() {

	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );

	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var id=`
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>

// This is used for computing an equivalent of gl_FragCoord.z that is as high precision as possible.
// Some platforms compute gl_FragCoord at a lower precision which makes the manually computed value better for
// depth-based postprocessing effects. Reproduced on iPad with A10 processor / iPadOS 13.3.1.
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

}
`,nd=`
#if DEPTH_PACKING == 3200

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

	// Higher precision equivalent of gl_FragCoord.z

	#ifdef USE_REVERSED_DEPTH_BUFFER

		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];

	#else

		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;

	#endif

	#if DEPTH_PACKING == 3200

		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );

	#elif DEPTH_PACKING == 3201

		// TODO Deprecate
		gl_FragColor = packDepthToRGBA( fragCoordZ );

	#elif DEPTH_PACKING == 3202

		// TODO Deprecate
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );

	#elif DEPTH_PACKING == 3203

		// TODO Deprecate
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );

	#endif

}
`;var rd=`
#define DISTANCE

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

}
`,sd=`
#define DISTANCE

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
	dist = saturate( dist ); // clamp to [ 0, 1 ]

	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );

}
`;var od=`
varying vec3 vWorldDirection;

#include <common>

void main() {

	vWorldDirection = transformDirection( position, modelMatrix );

	#include <begin_vertex>
	#include <project_vertex>

}
`,ad=`
uniform sampler2D tEquirect;

varying vec3 vWorldDirection;

#include <common>

void main() {

	vec3 direction = normalize( vWorldDirection );

	vec2 sampleUV = equirectUv( direction );

	gl_FragColor = texture2D( tEquirect, sampleUV );

	#include <tonemapping_fragment>
	#include <colorspace_fragment>

}
`;var ld=`
uniform float scale;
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

}
`,cd=`
uniform vec3 diffuse;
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

	outgoingLight = diffuseColor.rgb; // simple shader

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>

}
`;var hd=`
#include <common>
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

}
`,ud=`
uniform vec3 diffuse;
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

	// accumulation (baked indirect lighting only)
	#ifdef USE_LIGHTMAP

		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;

	#else

		reflectedLight.indirectDiffuse += vec3( 1.0 );

	#endif

	// modulation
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

}
`;var fd=`
#define LAMBERT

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

}
`,dd=`
#define LAMBERT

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

	// accumulation
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;

	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var pd=`
#define MATCAP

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

}
`,md=`
#define MATCAP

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
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5; // 0.495 to remove artifacts caused by undersized matcap disks

	#ifdef USE_MATCAP

		vec4 matcapColor = texture2D( matcap, uv );

	#else

		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 ); // default if matcap is missing

	#endif

	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var gd=`
#define NORMAL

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

}
`,xd=`
#define NORMAL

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

}
`;var _d=`
#define PHONG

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

}
`,vd=`
#define PHONG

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

	// accumulation
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;

	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var yd=`
#define STANDARD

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
}
`,Md=`
#define STANDARD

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

	// accumulation
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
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

}
`;var Sd=`
#define TOON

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

}
`,bd=`
#define TOON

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

	// accumulation
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>

	// modulation
	#include <aomap_fragment>

	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;

	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>

}
`;var Td=`
uniform float size;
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

}
`,Ad=`
uniform vec3 diffuse;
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

}
`;var wd=`
#include <common>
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

}
`,Ed=`
uniform vec3 color;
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

}
`;var Rd=`
uniform float rotation;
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

}
`,Cd=`
uniform vec3 diffuse;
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

}
`;var ut={alphahash_fragment:Kh,alphahash_pars_fragment:$h,alphamap_fragment:Qh,alphamap_pars_fragment:jh,alphatest_fragment:eu,alphatest_pars_fragment:tu,aomap_fragment:iu,aomap_pars_fragment:nu,batching_pars_vertex:ru,batching_vertex:su,begin_vertex:ou,beginnormal_vertex:au,bsdfs:lu,iridescence_fragment:cu,bumpmap_pars_fragment:hu,clipping_planes_fragment:uu,clipping_planes_pars_fragment:fu,clipping_planes_pars_vertex:du,clipping_planes_vertex:pu,color_fragment:mu,color_pars_fragment:gu,color_pars_vertex:xu,color_vertex:_u,common:vu,defaultnormal_vertex:yu,displacementmap_pars_vertex:Mu,displacementmap_vertex:Su,emissivemap_fragment:bu,emissivemap_pars_fragment:Tu,colorspace_fragment:Au,colorspace_pars_fragment:wu,envmap_fragment:Eu,envmap_common_pars_fragment:Ru,envmap_pars_fragment:Cu,envmap_pars_vertex:Iu,envmap_physical_pars_fragment:ku,envmap_vertex:Pu,fog_vertex:Lu,fog_pars_vertex:Du,fog_fragment:Nu,fog_pars_fragment:Fu,gradientmap_pars_fragment:Uu,lightmap_pars_fragment:Ou,lights_lambert_fragment:Bu,lights_lambert_pars_fragment:zu,lights_pars_begin:Gu,lights_toon_fragment:Vu,lights_toon_pars_fragment:Hu,lights_phong_fragment:Wu,lights_phong_pars_fragment:Xu,lights_physical_fragment:qu,lights_physical_pars_fragment:Yu,lights_fragment_begin:Zu,lights_fragment_maps:Ju,lights_fragment_end:Ku,lightprobes_pars_fragment:$u,logdepthbuf_fragment:Qu,logdepthbuf_pars_fragment:ju,logdepthbuf_pars_vertex:ef,logdepthbuf_vertex:tf,map_fragment:nf,map_pars_fragment:rf,map_particle_fragment:sf,map_particle_pars_fragment:of,metalnessmap_fragment:af,metalnessmap_pars_fragment:lf,morphinstance_vertex:cf,morphcolor_vertex:hf,morphnormal_vertex:uf,morphtarget_pars_vertex:ff,morphtarget_vertex:df,normal_fragment_begin:pf,normal_fragment_maps:mf,normal_pars_fragment:gf,normal_pars_vertex:xf,normal_vertex:_f,normalmap_pars_fragment:vf,clearcoat_normal_fragment_begin:yf,clearcoat_normal_fragment_maps:Mf,clearcoat_pars_fragment:Sf,iridescence_pars_fragment:bf,opaque_fragment:Tf,packing:Af,premultiplied_alpha_fragment:wf,project_vertex:Ef,dithering_fragment:Rf,dithering_pars_fragment:Cf,roughnessmap_fragment:If,roughnessmap_pars_fragment:Pf,shadowmap_pars_fragment:Lf,shadowmap_pars_vertex:Df,shadowmap_vertex:Nf,shadowmask_pars_fragment:Ff,skinbase_vertex:Uf,skinning_pars_vertex:Of,skinning_vertex:Bf,skinnormal_vertex:zf,specularmap_fragment:Gf,specularmap_pars_fragment:kf,tonemapping_fragment:Vf,tonemapping_pars_fragment:Hf,transmission_fragment:Wf,transmission_pars_fragment:Xf,uv_pars_fragment:qf,uv_pars_vertex:Yf,uv_vertex:Zf,worldpos_vertex:Jf,background_vert:Kf,background_frag:$f,backgroundCube_vert:Qf,backgroundCube_frag:jf,cube_vert:ed,cube_frag:td,depth_vert:id,depth_frag:nd,distance_vert:rd,distance_frag:sd,equirect_vert:od,equirect_frag:ad,linedashed_vert:ld,linedashed_frag:cd,meshbasic_vert:hd,meshbasic_frag:ud,meshlambert_vert:fd,meshlambert_frag:dd,meshmatcap_vert:pd,meshmatcap_frag:md,meshnormal_vert:gd,meshnormal_frag:xd,meshphong_vert:_d,meshphong_frag:vd,meshphysical_vert:yd,meshphysical_frag:Md,meshtoon_vert:Sd,meshtoon_frag:bd,points_vert:Td,points_frag:Ad,shadow_vert:wd,shadow_frag:Ed,sprite_vert:Rd,sprite_frag:Cd};var we={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new me(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}};var Qi={basic:{uniforms:Ci([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:Ci([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ye(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:Ci([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:Ci([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:Ci([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new ye(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:Ci([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:Ci([we.points,we.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:Ci([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:Ci([we.common,we.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:Ci([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:Ci([we.sprite,we.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:Ci([we.common,we.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:Ci([we.lights,we.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Qi.physical={uniforms:Ci([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var al={r:0,b:0,g:0},vg=new $e,Id=new qe;Id.set(-1,0,0,0,1,0,0,0,1);function Pd(e,t,i,n,r,s){let o=new ye(0),a=r===!0?0:1,l,c,f=null,p=0,h=null;function g(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){let A=b.backgroundBlurriness>0;w=t.get(w,A)}return w}function v(b){let w=!1,A=g(b);if(A===null)u(o,a);else if(A&&A.isColor)u(A,1),w=!0;let E=e.xr.getEnvironmentBlendMode();if(E==="additive")i.buffers.color.setClear(0,0,0,1,s);else if(E==="alpha-blend")i.buffers.color.setClear(0,0,0,0,s);if(e.autoClear||w)i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function S(b,w){let A=g(w);if(A&&A.isCubeTexture){if(c===void 0)c=new it(new Mi(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:Vn(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:Lt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,P,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c);if(c.material.uniforms.envMap.value=A,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(vg.makeRotationFromEuler(w.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Id);if(c.material.toneMapped=at.getTransfer(A.colorSpace)!==xt,f!==A||p!==A.version||h!==e.toneMapping)c.material.needsUpdate=!0,f=A,p=A.version,h=e.toneMapping;c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)}else if(A&&A.isTexture){if(l===void 0)l=new it(new on(2,2),new oi({name:"BackgroundMaterial",uniforms:Vn(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l);if(l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=at.getTransfer(A.colorSpace)!==xt,A.matrixAutoUpdate===!0)A.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(A.matrix),f!==A||p!==A.version||h!==e.toneMapping)l.material.needsUpdate=!0,f=A,p=A.version,h=e.toneMapping;l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)}}function u(b,w){b.getRGB(al,Za(e)),i.buffers.color.setClear(al.r,al.g,al.b,w,s)}function d(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0}return{getClearColor:function(){return o},setClearColor:function(b,w=1){o.set(b),a=w,u(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,u(o,a)},render:v,addToRenderList:S,dispose:d}}function Ld(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,o=!1;function a(G,J,V,L,Y){let re=!1,H=p(G,L,V,J);if(s!==H)s=H,c(s.object);if(re=g(G,L,V,Y),re)v(G,L,V,Y);if(Y!==null)t.update(Y,e.ELEMENT_ARRAY_BUFFER);if(re||o){if(o=!1,A(G,J,V,L),Y!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer)}}function l(){return e.createVertexArray()}function c(G){return e.bindVertexArray(G)}function f(G){return e.deleteVertexArray(G)}function p(G,J,V,L){let Y=L.wireframe===!0,re=n[J.id];if(re===void 0)re={},n[J.id]=re;let H=G.isInstancedMesh===!0?G.id:0,ae=re[H];if(ae===void 0)ae={},re[H]=ae;let K=ae[V.id];if(K===void 0)K={},ae[V.id]=K;let oe=K[Y];if(oe===void 0)oe=h(l()),K[Y]=oe;return oe}function h(G){let J=[],V=[],L=[];for(let Y=0;Y<i;Y++)J[Y]=0,V[Y]=0,L[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:V,attributeDivisors:L,object:G,attributes:{},index:null}}function g(G,J,V,L){let Y=s.attributes,re=J.attributes,H=0,ae=V.getAttributes();for(let K in ae)if(ae[K].location>=0){let Fe=Y[K],De=re[K];if(De===void 0){if(K==="instanceMatrix"&&G.instanceMatrix)De=G.instanceMatrix;if(K==="instanceColor"&&G.instanceColor)De=G.instanceColor}if(Fe===void 0)return!0;if(Fe.attribute!==De)return!0;if(De&&Fe.data!==De.data)return!0;H++}if(s.attributesNum!==H)return!0;if(s.index!==L)return!0;return!1}function v(G,J,V,L){let Y={},re=J.attributes,H=0,ae=V.getAttributes();for(let K in ae)if(ae[K].location>=0){let Fe=re[K];if(Fe===void 0){if(K==="instanceMatrix"&&G.instanceMatrix)Fe=G.instanceMatrix;if(K==="instanceColor"&&G.instanceColor)Fe=G.instanceColor}let De={};if(De.attribute=Fe,Fe&&Fe.data)De.data=Fe.data;Y[K]=De,H++}s.attributes=Y,s.attributesNum=H,s.index=L}function S(){let G=s.newAttributes;for(let J=0,V=G.length;J<V;J++)G[J]=0}function u(G){d(G,0)}function d(G,J){let V=s.newAttributes,L=s.enabledAttributes,Y=s.attributeDivisors;if(V[G]=1,L[G]===0)e.enableVertexAttribArray(G),L[G]=1;if(Y[G]!==J)e.vertexAttribDivisor(G,J),Y[G]=J}function b(){let G=s.newAttributes,J=s.enabledAttributes;for(let V=0,L=J.length;V<L;V++)if(J[V]!==G[V])e.disableVertexAttribArray(V),J[V]=0}function w(G,J,V,L,Y,re,H){if(H===!0)e.vertexAttribIPointer(G,J,V,Y,re);else e.vertexAttribPointer(G,J,V,L,Y,re)}function A(G,J,V,L){S();let Y=L.attributes,re=V.getAttributes(),H=J.defaultAttributeValues;for(let ae in re){let K=re[ae];if(K.location>=0){let oe=Y[ae];if(oe===void 0){if(ae==="instanceMatrix"&&G.instanceMatrix)oe=G.instanceMatrix;if(ae==="instanceColor"&&G.instanceColor)oe=G.instanceColor}if(oe!==void 0){let Fe=oe.normalized,De=oe.itemSize,se=t.get(oe);if(se===void 0)continue;let{buffer:fe,type:ke,bytesPerElement:Ze}=se,Je=ke===e.INT||ke===e.UNSIGNED_INT||oe.gpuType===Xr;if(oe.isInterleavedBufferAttribute){let ge=oe.data,ft=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,ct=oe.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let ot=0;ot<K.locationSize;ot++)d(K.location+ot,ge.meshPerAttribute);if(G.isInstancedMesh!==!0&&L._maxInstanceCount===void 0)L._maxInstanceCount=ge.meshPerAttribute*ge.count}else for(let ot=0;ot<K.locationSize;ot++)u(K.location+ot);e.bindBuffer(e.ARRAY_BUFFER,fe);for(let ot=0;ot<K.locationSize;ot++)w(K.location+ot,De/K.locationSize,ke,Fe,ft*Ze,(ct+De/K.locationSize*ot)*Ze,Je)}else{if(oe.isInstancedBufferAttribute){for(let ge=0;ge<K.locationSize;ge++)d(K.location+ge,oe.meshPerAttribute);if(G.isInstancedMesh!==!0&&L._maxInstanceCount===void 0)L._maxInstanceCount=oe.meshPerAttribute*oe.count}else for(let ge=0;ge<K.locationSize;ge++)u(K.location+ge);e.bindBuffer(e.ARRAY_BUFFER,fe);for(let ge=0;ge<K.locationSize;ge++)w(K.location+ge,De/K.locationSize,ke,Fe,De*Ze,De/K.locationSize*ge*Ze,Je)}}else if(H!==void 0){let Fe=H[ae];if(Fe!==void 0)switch(Fe.length){case 2:e.vertexAttrib2fv(K.location,Fe);break;case 3:e.vertexAttrib3fv(K.location,Fe);break;case 4:e.vertexAttrib4fv(K.location,Fe);break;default:e.vertexAttrib1fv(K.location,Fe)}}}}b()}function E(){U();for(let G in n){let J=n[G];for(let V in J){let L=J[V];for(let Y in L){let re=L[Y];for(let H in re)f(re[H].object),delete re[H];delete L[Y]}}delete n[G]}}function P(G){if(n[G.id]===void 0)return;let J=n[G.id];for(let V in J){let L=J[V];for(let Y in L){let re=L[Y];for(let H in re)f(re[H].object),delete re[H];delete L[Y]}}delete n[G.id]}function m(G){for(let J in n){let V=n[J];for(let L in V){let Y=V[L];if(Y[G.id]===void 0)continue;let re=Y[G.id];for(let H in re)f(re[H].object),delete re[H];delete Y[G.id]}}}function y(G){for(let J in n){let V=n[J],L=G.isInstancedMesh===!0?G.id:0,Y=V[L];if(Y===void 0)continue;for(let re in Y){let H=Y[re];for(let ae in H)f(H[ae].object),delete H[ae];delete Y[re]}if(delete V[L],Object.keys(V).length===0)delete n[J]}}function U(){if(W(),o=!0,s===r)return;s=r,c(s.object)}function W(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:U,resetDefaultState:W,dispose:E,releaseStatesOfGeometry:P,releaseStatesOfObject:y,releaseStatesOfProgram:m,initAttributes:S,enableAttribute:u,disableUnusedAttributes:b}}function Dd(e,t,i){let n;function r(l){n=l}function s(l,c){e.drawArrays(n,l,c),i.update(c,n,1)}function o(l,c,f){if(f===0)return;e.drawArraysInstanced(n,l,c,f),i.update(c,n,f)}function a(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let g=0;g<f;g++)h+=c[g];i.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function Nd(e,t,i,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(m){if(m!==gi&&n.convert(m)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function a(m){let y=m===mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(m!==Zt&&m!==Jt&&!y&&n.convert(m)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(m){if(m==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";m="mediump"}if(m==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=i.precision!==void 0?i.precision:"highp",f=l(c);if(f!==c)Se("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f;let p=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=i.logarithmicDepthBuffer===!0&&p===!1;if(i.reversedDepthBuffer===!0&&p===!1)Se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(i.logarithmicDepthBuffer===!0&&p===!0)Se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),u=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),b=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),w=e.getParameter(e.MAX_VARYING_VECTORS),A=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),P=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:v,maxTextureSize:S,maxCubemapSize:u,maxAttributes:d,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:A,maxSamples:E,samples:P}}function Fd(e){let t=this,i=null,n=0,r=!1,s=!1,o=new Ji,a=new qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let g=p.length!==0||h||n!==0||r;return r=h,n=p.length,g},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,h){i=f(p,h,0)},this.setState=function(p,h,g){let{clippingPlanes:v,clipIntersection:S,clipShadows:u}=p,d=e.get(p);if(!r||v===null||v.length===0||s&&!u)if(s)f(null);else c();else{let b=s?0:n,w=b*4,A=d.clippingState||null;l.value=A,A=f(v,h,w,g);for(let E=0;E!==w;++E)A[E]=i[E];d.clippingState=A,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=b}};function c(){if(l.value!==i)l.value=i,l.needsUpdate=n>0;t.numPlanes=n,t.numIntersection=0}function f(p,h,g,v){let S=p!==null?p.length:0,u=null;if(S!==0){if(u=l.value,v!==!0||u===null){let d=g+S*4,b=h.matrixWorldInverse;if(a.getNormalMatrix(b),u===null||u.length<d)u=new Float32Array(d);for(let w=0,A=g;w!==S;++w,A+=4)o.copy(p[w]).applyMatrix4(b,a),o.normal.toArray(u,A),u[A+3]=o.constant}l.value=u,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,u}}class ar extends ri{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new tr(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Mi(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:Vn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Lt,blending:bn});r.uniforms.tEquirect.value=t;let s=new it(n,r),o=t.minFilter;if(t.minFilter===Pi)t.minFilter=Ot;return new Nr(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,n);e.setRenderTarget(r)}}var Ud=256,yg=3,Mg=20,Gd=256,kd=16,Sg=3,bg=new C,Tg=new ye;class lr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Nr(1,10,null),this._boxMesh=new it(new Mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=0.1,n=100,r={}){let{size:s=256,position:o=bg}=r,a=this._renderer;this._setSize(s);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:f,autoClearColor:p,autoClearDepth:h,autoClearStencil:g}=a,v=e.background;if(a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,v===null)e.background=a.getClearColor(Tg);let S=new Nr(i,n,c);if(S.position.copy(o),S.update(a,e),a.autoClear=f,a.autoClearColor=p,a.autoClearDepth=h,a.autoClearStencil=g,e.background=v,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=zd(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Bd(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ud,oh(e))}_fromTexture(e,t){if(e.mapping===tn||e.mapping===Ln)this._setSize(e.image.length===0?Ud:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Od(e,!1,!1),i=Math.log2(e)-yg;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;if(i===null||i.width!==t||e&&i.depthBuffer===!1){if(i!==null)i.dispose();this._sourceTarget=Od(t,!0,e)}return this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),r.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;if(e.mapping===tn||e.mapping===Ln){if(this._cubemapMaterial===null)this._cubemapMaterial=zd();t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Bd();t=this._equirectMaterial}t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=Ag(),this._integrationMaterial=wg();let t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/kd);for(let s=0;s<=i;s++){let o=lr.lodToRoughness(s,i);if(s>i-Sg)r.roughness.value=o,this._renderCube(e,s,this._integrationMaterial);else{let a=o>0?Math.log2(t)+0.5*Math.log2(6/(Gd*Math.pow(o,4)))+0.5:0;n.roughness.value=o,n.lodBias.value=a,this._renderCube(e,s,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=Eg();let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(e,0,i),n.envMap.value=e.texture,this._renderCube(r,0,i)}}function Od(e,t,i){return new ar(e,{minFilter:Pi,generateMipmaps:t,type:mi,colorSpace:mr,depthBuffer:i})}function Ho(e,t,i){return new oi({name:e,uniforms:t,vertexShader:ut.cube_vert,fragmentShader:i,side:Lt,blending:bn,depthTest:!1,depthWrite:!1})}function Ag(){return Ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gd}u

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
	`)}function wg(){return Ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kd}},`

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
	`)}function Eg(){return Ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Mg}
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
	`)}function Bd(){return Ho("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zd(){return Ho("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Vd(e){let t=new WeakMap,i=new WeakMap,n=null;function r(h,g=!1){if(h===null||h===void 0)return null;if(g)return o(h);return s(h)}function s(h){if(h&&h.isTexture){let g=h.mapping;if(g===Vs||g===Hs)if(t.has(h)){let v=t.get(h).texture;return a(v,h.mapping)}else{let v=h.image;if(v&&v.height>0){let S=new ar(v.height);return S.fromEquirectangularTexture(e,h),t.set(h,S),h.addEventListener("dispose",c),a(S.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let g=h.mapping,v=g===Vs||g===Hs,S=g===tn||g===Ln;if(v||S){let u=i.get(h),d=u!==void 0?u.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d){if(n===null)n=new lr(e);return u=v?n.fromEquirectangular(h,u):n.fromCubemap(h,u),u.texture.pmremVersion=h.pmremVersion,i.set(h,u),u.texture}else if(u!==void 0)return u.texture;else{let b=h.image;if(v&&b&&b.height>0||S&&b&&l(b)){if(n===null)n=new lr(e);return u=v?n.fromEquirectangular(h):n.fromCubemap(h),u.texture.pmremVersion=h.pmremVersion,i.set(h,u),h.addEventListener("dispose",f),u.texture}else return null}}}return h}function a(h,g){if(g===Vs)h.mapping=tn;else if(g===Hs)h.mapping=Ln;return h}function l(h){let g=0,v=6;for(let S=0;S<v;S++)if(h[S]!==void 0)g++;return g===v}function c(h){let g=h.target;g.removeEventListener("dispose",c);let v=t.get(g);if(v!==void 0)t.delete(g),v.dispose()}function f(h){let g=h.target;g.removeEventListener("dispose",f);let v=i.get(g);if(v!==void 0)i.delete(g),v.dispose()}function p(){if(t=new WeakMap,i=new WeakMap,n!==null)n.dispose(),n=null}return{get:r,dispose:p}}function Hd(e){let t={};function i(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(n){return i(n)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(n){let r=i(n);if(r===null)Gi("WebGLRenderer: "+n+" extension not supported.");return r}}}function Wd(e,t,i,n){let r={},s=new WeakMap,o=new FinalizationRegistry((v)=>delete r[v]);function a(v){l(v.target)}function l(v){if(v.index!==null)t.remove(v.index);for(let u in v.attributes)t.remove(v.attributes[u]);v.removeEventListener("dispose",a),delete r[v.id],o.unregister(v);let S=s.get(v);if(S)t.remove(S),s.delete(v);if(n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0)delete v._maxInstanceCount;i.memory.geometries--}function c(v,S){if(r[S.id]!==void 0)return S;return S.addEventListener("dispose",a),r[S.id]=new WeakRef(S),o.register(S,S.id,S),i.memory.geometries++,S}function f(v){let S=v.attributes;for(let u in S)t.update(S[u],e.ARRAY_BUFFER)}function p(v){let S=v.index,u=v.attributes.position,d=0;if(u===void 0)return;let b=S!==null?S.count:u.count-1,A=new(u.count>=65535?Ro:Eo)(Math.ceil(b/3)*6,1),E=A.array;if(S!==null){let m=S.array;d=S.version;for(let y=0,U=0;y<b;y+=3){let W=m[y+0],G=m[y+1],J=m[y+2];E[U++]=W,E[U++]=G,E[U++]=G,E[U++]=J,E[U++]=J,E[U++]=W}}else{d=u.version;for(let m=0,y=0;m<b;m+=3){let U=m+0,W=m+1,G=m+2;E[y++]=U,E[y++]=W,E[y++]=W,E[y++]=G,E[y++]=G,E[y++]=U}}A.version=d;let P=s.get(v);if(P)t.remove(P);s.set(v,A)}function h(v){let S=s.get(v);if(S){let u=v.index;if(u!==null){if(S.version<u.version)p(v)}}else p(v);return s.get(v)}function g(){for(let v in r){let S=r[v].deref();if(S!==void 0)l(S)}}return{get:c,update:f,getWireframeAttribute:h,dispose:g}}function Xd(e,t,i){let n;function r(p){n=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function l(p,h){e.drawElements(n,h,s,p*o),i.update(h,n,1)}function c(p,h,g){if(g===0)return;e.drawElementsInstanced(n,h,s,p*o,g),i.update(h,n,g)}function f(p,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,p,0,g);let S=0;for(let u=0;u<g;u++)S+=h[u];i.update(S,n,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function qd(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(i.calls++,o){case e.TRIANGLES:i.triangles+=a*(s/3);break;case e.LINES:i.lines+=a*(s/2);break;case e.LINE_STRIP:i.lines+=a*(s-1);break;case e.LINE_LOOP:i.lines+=a*s;break;case e.POINTS:i.points+=a*s;break;default:Oe("WebGLInfo: Unknown draw mode:",o);break}}function r(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:r,update:n}}function Yd(e,t,i){let n=new WeakMap,r=new Mt;function s(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=f!==void 0?f.length:0,h=n.get(a);if(h===void 0||h.count!==p){let U=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",U)};if(h!==void 0)h.texture.dispose();let g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],w=0;if(g===!0)w=1;if(v===!0)w=2;if(S===!0)w=3;let A=a.attributes.position.count*w,E=1;if(A>t.maxTextureSize)E=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize;let P=new Float32Array(A*E*4*p),m=new yr(P,A,E,p);m.type=Jt,m.needsUpdate=!0;let y=w*4;for(let W=0;W<p;W++){let G=u[W],J=d[W],V=b[W],L=A*E*4*W;for(let Y=0;Y<G.count;Y++){let re=Y*y;if(g===!0)r.fromBufferAttribute(G,Y),P[L+re+0]=r.x,P[L+re+1]=r.y,P[L+re+2]=r.z,P[L+re+3]=0;if(v===!0)r.fromBufferAttribute(J,Y),P[L+re+4]=r.x,P[L+re+5]=r.y,P[L+re+6]=r.z,P[L+re+7]=0;if(S===!0)r.fromBufferAttribute(V,Y),P[L+re+8]=r.x,P[L+re+9]=r.y,P[L+re+10]=r.z,P[L+re+11]=V.itemSize===4?r.w:1}}h={count:p,texture:m,size:new me(A,E)},n.set(a,h),a.addEventListener("dispose",U)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,i);else{let g=0;for(let S=0;S<c.length;S++)g+=c[S];let v=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",h.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:s}}function Zd(e,t,i,n,r){let s=new WeakMap;function o(c){let f=r.render.frame,p=c.geometry,h=t.get(c,p);if(s.get(h)!==f)t.update(h),s.set(h,f);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(s.get(c)!==f){if(i.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)i.update(c.instanceColor,e.ARRAY_BUFFER);s.set(c,f)}}if(c.isSkinnedMesh){let g=c.skeleton;if(s.get(g)!==f)g.update(),s.set(g,f)}return h}function a(){s=new WeakMap}function l(c){let f=c.target;if(f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),i.remove(f.instanceMatrix),f.instanceColor!==null)i.remove(f.instanceColor)}return{update:o,dispose:a}}var Rg={[jo]:"LINEAR_TONE_MAPPING",[ea]:"REINHARD_TONE_MAPPING",[ta]:"CINEON_TONE_MAPPING",[Vr]:"ACES_FILMIC_TONE_MAPPING",[na]:"AGX_TONE_MAPPING",[ra]:"NEUTRAL_TONE_MAPPING",[ia]:"CUSTOM_TONE_MAPPING"};function Jd(e,t,i,n,r,s){let o=new ri(t,i,{type:e,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,f=new Qe;f.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new lt([0,2,0,0,2,0],2));let p=new No({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new it(f,p),g=new Dr(-1,1,1,-1,0,1),v=null,S=null,u=!1,d,b=null,w=[],A=!1;this.setSize=function(E,P){if(o.setSize(E,P),a!==null)a.setSize(E,P);if(l!==null)l.setSize(E,P);for(let m=0;m<w.length;m++){let y=w[m];if(y.setSize)y.setSize(E,P)}},this.setEffects=function(E){w=E,A=w.length>0&&w[0].isRenderPass===!0;let{width:P,height:m}=o;if(w.length>0&&a===null)a=new ri(P,m,{type:mi,depthBuffer:!1,stencilBuffer:!1}),l=new ri(P,m,{type:mi,depthBuffer:!1,stencilBuffer:!1});let y=r===!0&&w.some((U)=>U.needsDepthTexture===!0);if(y!==(o.depthTexture!==null)){if(y===!0&&c===null){if(c=new Ki(P,m),s===!0)c.format=Xi,c.type=fn}o.dispose(),o.depthTexture=y?c:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y}for(let U=0;U<w.length;U++){let W=w[U];if(W.setSize)W.setSize(P,m);if(y&&W.needsDepthTexture===!0&&W.setDepthTexture)W.setDepthTexture(c)}},this.begin=function(E,P){if(u)return!1;if(E.toneMapping===Wi&&w.length===0)return!1;if(b=P,P!==null){let{width:m,height:y}=P;if(o.width!==m||o.height!==y)this.setSize(m,y)}if(A===!1)E.setRenderTarget(o);return d=E.toneMapping,E.toneMapping=Wi,!0},this.hasRenderPass=function(){return A},this.end=function(E,P){E.toneMapping=d,u=!0;let m=o,y=a;for(let U=0;U<w.length;U++){let W=w[U];if(W.enabled===!1)continue;if(W.render(E,y,m,P),W.needsSwap!==!1)m=y,y=y===a?l:a}if(v!==E.outputColorSpace||S!==E.toneMapping){if(v=E.outputColorSpace,S=E.toneMapping,p.defines={},at.getTransfer(v)===xt)p.defines.SRGB_TRANSFER="";let U=Rg[S];if(U)p.defines[U]="";p.needsUpdate=!0}p.uniforms.tDiffuse.value=m.texture,E.setRenderTarget(b),E.render(h,g),b=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){if(o.dispose(),a!==null)a.dispose();if(l!==null)l.dispose();f.dispose(),p.dispose()}}var ip=new Tt,np=new Ki(1,1),rp=new vs(1),sp=new yr,op=new rs,ap=new tr,Kd=[],$d=[],Qd=new Float32Array(16),jd=new Float32Array(9),ep=new Float32Array(4);function As(e,t,i){let n=e[0];if(n<=0||n>0)return e;let r=t*i,s=Kd[r];if(s===void 0)s=new Float32Array(r),Kd[r]=s;if(t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=i,e[o].toArray(s,a)}return s}function li(e,t){if(e.length!==t.length)return!1;for(let i=0,n=e.length;i<n;i++)if(e[i]!==t[i])return!1;return!0}function ci(e,t){for(let i=0,n=t.length;i<n;i++)e[i]=t[i]}function ll(e,t){let i=$d[t];if(i===void 0)i=new Int32Array(t),$d[t]=i;for(let n=0;n!==t;++n)i[n]=e.allocateTextureUnit();return i}function Cg(e,t){let i=this.cache;if(i[0]===t)return;e.uniform1f(this.addr,t),i[0]=t}function Ig(e,t){let i=this.cache;if(t.x!==void 0){if(i[0]!==t.x||i[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y}else{if(li(i,t))return;e.uniform2fv(this.addr,t),ci(i,t)}}function Pg(e,t){let i=this.cache;if(t.x!==void 0){if(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z}else if(t.r!==void 0){if(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b}else{if(li(i,t))return;e.uniform3fv(this.addr,t),ci(i,t)}}function Lg(e,t){let i=this.cache;if(t.x!==void 0){if(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w}else{if(li(i,t))return;e.uniform4fv(this.addr,t),ci(i,t)}}function Dg(e,t){let i=this.cache,n=t.elements;if(n===void 0){if(li(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),ci(i,t)}else{if(li(i,n))return;ep.set(n),e.uniformMatrix2fv(this.addr,!1,ep),ci(i,n)}}function Ng(e,t){let i=this.cache,n=t.elements;if(n===void 0){if(li(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),ci(i,t)}else{if(li(i,n))return;jd.set(n),e.uniformMatrix3fv(this.addr,!1,jd),ci(i,n)}}function Fg(e,t){let i=this.cache,n=t.elements;if(n===void 0){if(li(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),ci(i,t)}else{if(li(i,n))return;Qd.set(n),e.uniformMatrix4fv(this.addr,!1,Qd),ci(i,n)}}function Ug(e,t){let i=this.cache;if(i[0]===t)return;e.uniform1i(this.addr,t),i[0]=t}function Og(e,t){let i=this.cache;if(t.x!==void 0){if(i[0]!==t.x||i[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y}else{if(li(i,t))return;e.uniform2iv(this.addr,t),ci(i,t)}}function Bg(e,t){let i=this.cache;if(t.x!==void 0){if(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z}else{if(li(i,t))return;e.uniform3iv(this.addr,t),ci(i,t)}}function zg(e,t){let i=this.cache;if(t.x!==void 0){if(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w}else{if(li(i,t))return;e.uniform4iv(this.addr,t),ci(i,t)}}function Gg(e,t){let i=this.cache;if(i[0]===t)return;e.uniform1ui(this.addr,t),i[0]=t}function kg(e,t){let i=this.cache;if(t.x!==void 0){if(i[0]!==t.x||i[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y}else{if(li(i,t))return;e.uniform2uiv(this.addr,t),ci(i,t)}}function Vg(e,t){let i=this.cache;if(t.x!==void 0){if(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z}else{if(li(i,t))return;e.uniform3uiv(this.addr,t),ci(i,t)}}function Hg(e,t){let i=this.cache;if(t.x!==void 0){if(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w}else{if(li(i,t))return;e.uniform4uiv(this.addr,t),ci(i,t)}}function cl(e){if(e.version===0)e.compareFunction=ya,e.needsUpdate=!0;return e}function Wg(e,t,i){let n=this.cache,r=i.allocateTextureUnit();if(n[0]!==r)e.uniform1i(this.addr,r),n[0]=r;let s;if(this.type===e.SAMPLER_2D_SHADOW)s=cl(np);else s=ip;i.setTexture2D(t||s,r)}function Xg(e,t,i){let n=this.cache,r=i.allocateTextureUnit();if(n[0]!==r)e.uniform1i(this.addr,r),n[0]=r;i.setTexture3D(t||op,r)}function qg(e,t,i){let n=this.cache,r=i.allocateTextureUnit();if(n[0]!==r)e.uniform1i(this.addr,r),n[0]=r;let s;if(this.type===e.SAMPLER_CUBE_SHADOW)s=cl(rp);else s=ap;i.setTextureCube(t||s,r)}function Yg(e,t,i){let n=this.cache,r=i.allocateTextureUnit();if(n[0]!==r)e.uniform1i(this.addr,r),n[0]=r;i.setTexture2DArray(t||sp,r)}function Zg(e){switch(e){case 5126:return Cg;case 35664:return Ig;case 35665:return Pg;case 35666:return Lg;case 35674:return Dg;case 35675:return Ng;case 35676:return Fg;case 5124:case 35670:return Ug;case 35667:case 35671:return Og;case 35668:case 35672:return Bg;case 35669:case 35673:return zg;case 5125:return Gg;case 36294:return kg;case 36295:return Vg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Xg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return Yg}}function Jg(e,t){e.uniform1fv(this.addr,t)}function Kg(e,t){let i=As(t,this.size,2);e.uniform2fv(this.addr,i)}function $g(e,t){let i=As(t,this.size,3);e.uniform3fv(this.addr,i)}function Qg(e,t){let i=As(t,this.size,4);e.uniform4fv(this.addr,i)}function jg(e,t){let i=As(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function e0(e,t){let i=As(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function t0(e,t){let i=As(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function i0(e,t){e.uniform1iv(this.addr,t)}function n0(e,t){e.uniform2iv(this.addr,t)}function r0(e,t){e.uniform3iv(this.addr,t)}function s0(e,t){e.uniform4iv(this.addr,t)}function o0(e,t){e.uniform1uiv(this.addr,t)}function a0(e,t){e.uniform2uiv(this.addr,t)}function l0(e,t){e.uniform3uiv(this.addr,t)}function c0(e,t){e.uniform4uiv(this.addr,t)}function h0(e,t,i){let n=this.cache,r=t.length,s=ll(i,r);if(!li(n,s))e.uniform1iv(this.addr,s),ci(n,s);let o;if(this.type===e.SAMPLER_2D_SHADOW)o=cl(np);else o=ip;for(let a=0;a!==r;++a)i.setTexture2D(t[a]||o,s[a])}function u0(e,t,i){let n=this.cache,r=t.length,s=ll(i,r);if(!li(n,s))e.uniform1iv(this.addr,s),ci(n,s);for(let o=0;o!==r;++o)i.setTexture3D(t[o]||op,s[o])}function f0(e,t,i){let n=this.cache,r=t.length,s=ll(i,r);if(!li(n,s))e.uniform1iv(this.addr,s),ci(n,s);let o;if(this.type===e.SAMPLER_CUBE_SHADOW)o=cl(rp);else o=ap;for(let a=0;a!==r;++a)i.setTextureCube(t[a]||o,s[a])}function d0(e,t,i){let n=this.cache,r=t.length,s=ll(i,r);if(!li(n,s))e.uniform1iv(this.addr,s),ci(n,s);for(let o=0;o!==r;++o)i.setTexture2DArray(t[o]||sp,s[o])}function p0(e){switch(e){case 5126:return Jg;case 35664:return Kg;case 35665:return $g;case 35666:return Qg;case 35674:return jg;case 35675:return e0;case 35676:return t0;case 5124:case 35670:return i0;case 35667:case 35671:return n0;case 35668:case 35672:return r0;case 35669:case 35673:return s0;case 5125:return o0;case 36294:return a0;case 36295:return l0;case 36296:return c0;case 35678:case 36198:case 36298:case 36306:case 35682:return h0;case 35679:case 36299:case 36307:return u0;case 35680:case 36300:case 36308:case 36293:return f0;case 36289:case 36303:case 36311:case 36292:return d0}}class lp{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Zg(t.type)}}class cp{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=p0(t.type)}}class hp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let r=0,s=n.length;r!==s;++r){let o=n[r];o.setValue(e,t[o.id],i)}}}var uc=/(\w+)(\])?(\[|\.)?/g;function tp(e,t){e.seq.push(t),e.map[t.id]=t}function m0(e,t,i){let n=e.name,r=n.length;uc.lastIndex=0;while(!0){let s=uc.exec(n),o=uc.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l)a=a|0;if(c===void 0||c==="["&&o+2===r){tp(i,c===void 0?new lp(a,e,t):new cp(a,e,t));break}else{let p=i.map[a];if(p===void 0)p=new hp(a),tp(i,p);i=p}}}class Fr{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=e.getActiveUniform(t,s),a=e.getUniformLocation(t,o.name);m0(o,a,this)}let n=[],r=[];for(let s of this.seq)if(s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW)n.push(s);else r.push(s);if(n.length>0)this.seq=n.concat(r)}setValue(e,t,i,n){let r=this.map[t];if(r!==void 0)r.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];if(n!==void 0)this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,s=t.length;r!==s;++r){let o=t[r],a=i[o.id];if(a.needsUpdate!==!1)o.setValue(e,a.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,r=e.length;n!==r;++n){let s=e[n];if(s.id in t)i.push(s)}return i}}function fc(e,t,i){let n=e.createShader(t);return e.shaderSource(n,i),e.compileShader(n),n}var g0=37297,x0=0;function _0(e,t){let i=e.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,i.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${i[o]}`)}return n.join(`
`)}var up=new qe;function v0(e){at._getMatrix(up,at.workingColorSpace,e);let t=`mat3( ${up.elements.map((i)=>i.toFixed(4))} )`;switch(at.getTransfer(e)){case gr:return[t,"LinearTransferOETF"];case xt:return[t,"sRGBTransferOETF"];default:return Se("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function fp(e,t,i){let n=e.getShaderParameter(t,e.COMPILE_STATUS),s=(e.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return i.toUpperCase()+`

`+s+`

`+_0(e.getShaderSource(t),a)}else return s}function y0(e,t){let i=v0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var M0={[jo]:"Linear",[ea]:"Reinhard",[ta]:"Cineon",[Vr]:"ACESFilmic",[na]:"AgX",[ra]:"Neutral",[ia]:"Custom"};function S0(e,t){let i=M0[t];if(i===void 0)return Se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var hl=new C;function b0(){at.getLuminanceCoefficients(hl);let e=hl.x.toFixed(4),t=hl.y.toFixed(4),i=hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function T0(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function A0(e){let t=[];for(let i in e){let n=e[i];if(n===!1)continue;t.push("#define "+i+" "+n)}return t.join(`
`)}function w0(e,t){let i={},n=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=e.getActiveAttrib(t,r),o=s.name,a=1;if(s.type===e.FLOAT_MAT2)a=2;if(s.type===e.FLOAT_MAT3)a=3;if(s.type===e.FLOAT_MAT4)a=4;i[o]={type:s.type,location:e.getAttribLocation(t,o),locationSize:a}}return i}function Wo(e){return e!==""}function dp(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pp(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var E0=/^[ \t]*#include +<([\w\d./]+)>/gm;function dc(e){return e.replace(E0,R0)}function R0(e,t){let i=ut[t];if(i===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return dc(i)}var C0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mp(e){return e.replace(C0,I0)}function I0(e,t,i,n){let r="";for(let s=parseInt(t);s<parseInt(i);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function gp(e){let t=`precision ${e.precision} float;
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
	`;if(e.precision==="highp")t+=`
#define HIGH_PRECISION`;else if(e.precision==="mediump")t+=`
#define MEDIUM_PRECISION`;else if(e.precision==="lowp")t+=`
#define LOW_PRECISION`;return t}var P0={[Yn]:"SHADOWMAP_TYPE_PCF",[cr]:"SHADOWMAP_TYPE_VSM"};function L0(e){return P0[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var D0={[Ln]:"ENVMAP_MODE_REFRACTION"};function N0(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return D0[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var F0={[hr]:"ENVMAP_BLENDING_MULTIPLY",[Wc]:"ENVMAP_BLENDING_MIX",[Xc]:"ENVMAP_BLENDING_ADD"};function U0(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return F0[e.combine]||"ENVMAP_BLENDING_NONE"}function xp(e,t,i,n){let r=e.getContext(),{defines:s,vertexShader:o,fragmentShader:a}=i,l=L0(i),c=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=N0(i),p=U0(i),h=T0(i),g=A0(s),v=r.createProgram(),S,u,d=i.glslVersion?"#version "+i.glslVersion+`
`:"";if(i.isRawShaderMaterial){if(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(Wo).join(`
`),S.length>0)S+=`
`;if(u=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(Wo).join(`
`),u.length>0)u+=`
`}else S=[gp(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+f:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),u=[gp(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.envMap?"#define "+f:"",i.envMap?"#define "+p:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Wi?"#define TONE_MAPPING":"",i.toneMapping!==Wi?ut.tonemapping_pars_fragment:"",i.toneMapping!==Wi?S0("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,y0("linearToOutputTexel",i.outputColorSpace),b0(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Wo).join(`
`);if(o=dc(o),o=dp(o,i),o=pp(o,i),a=dc(a),a=dp(a,i),a=pp(a,i),o=mp(o),a=mp(a),i.isRawShaderMaterial!==!0)d=`#version 300 es
`,S=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,u=["#define varying in",i.glslVersion===bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u;let b=d+S+o,w=d+u+a,A=fc(r,r.VERTEX_SHADER,b),E=fc(r,r.FRAGMENT_SHADER,w);if(r.attachShader(v,A),r.attachShader(v,E),i.index0AttributeName!==void 0)r.bindAttribLocation(v,0,i.index0AttributeName);else if(i.hasPositionAttribute===!0)r.bindAttribLocation(v,0,"position");r.linkProgram(v);function P(W){if(e.debug.checkShaderErrors){let G=r.getProgramInfoLog(v)||"",J=r.getShaderInfoLog(A)||"",V=r.getShaderInfoLog(E)||"",L=G.trim(),Y=J.trim(),re=V.trim(),H=!0,ae=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(r,v,A,E);else{let K=fp(r,A,"vertex"),oe=fp(r,E,"fragment");Oe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+W.name+`
Material Type: `+W.type+`

Program Info Log: `+L+`
`+K+`
`+oe)}else if(L!=="")Se("WebGLProgram: Program Info Log:",L);else if(Y===""||re==="")ae=!1;if(ae)W.diagnostics={runnable:H,programLog:L,vertexShader:{log:Y,prefix:S},fragmentShader:{log:re,prefix:u}}}r.deleteShader(A),r.deleteShader(E),m=new Fr(r,v),y=w0(r,v)}let m;this.getUniforms=function(){if(m===void 0)P(this);return m};let y;this.getAttributes=function(){if(y===void 0)P(this);return y};let U=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(U===!1)U=r.getProgramParameter(v,g0);return U},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=x0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=E,this}var O0=0;class pc{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);if(n.has(t)===!1)n.add(t),t.usedTimes++;if(n.has(i)===!1)n.add(i),i.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let i of t)if(i.usedTimes--,i.usedTimes===0)this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);if(i===void 0)i=new Set,t.set(e,i);return i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);if(i===void 0)i=new _p(e),t.set(e,i);return i}}class _p{constructor(e){this.id=O0++,this.code=e,this.usedTimes=0}}function B0(e){return e===qi||e===fr||e===dr}function vp(e,t,i,n,r,s){let o=new Mr,a=new pc,l=new Set,c=[],f=new Map,p=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){if(l.add(m),m===0)return"uv";return`uv${m}`}function v(m,y,U,W,G,J){let V=W.fog,L=G.geometry,Y=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?W.environment:null,re=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,H=t.get(m.envMap||Y,re),ae=h[m.type],K=n.precision;if(m.precision!==null){if(K=n.getMaxPrecision(m.precision),K!==m.precision)Se("WebGLProgram.getParameters:",m.precision,"not supported, using",K,"instead.")}let oe=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Fe=oe!==void 0?oe.length:0,De=0;if(L.morphAttributes.position!==void 0)De=1;if(L.morphAttributes.normal!==void 0)De=2;if(L.morphAttributes.color!==void 0)De=3;let se,fe,ke,Ze;if(ae){let Ae=Qi[ae];se=Ae.vertexShader,fe=Ae.fragmentShader}else{se=m.vertexShader,fe=m.fragmentShader;let Ae=a.getVertexShaderStage(m),ht=a.getFragmentShaderStage(m);a.update(m,Ae,ht),ke=Ae.id,Ze=ht.id}let Je=e.getRenderTarget(),ge=e.state.buffers.depth.getReversed(),ft=G.isInstancedMesh===!0,ct=G.isBatchedMesh===!0,ot=!!m.map,St=!!m.matcap,_t=!!H,Ft=_t&&H.isPMREMTexture===!0,zt=!!m.aoMap,Pt=!!m.lightMap,Si=!!m.bumpMap&&m.wireframe===!1,Gt=!!m.normalMap,$t=!!m.displacementMap,ui=!!m.emissiveMap,kt=!!m.metalnessMap,Ui=!!m.roughnessMap,F=m.anisotropy>0,Oi=m.clearcoat>0,gt=m.diffuseRoughness>0,Dt=m.dispersion>0,be=m.retroreflectivity>0,wt=m.iridescence>0,je=m.sheen>0,rt=m.transmission>0,fi=F&&!!m.anisotropyMap,T=Oi&&!!m.clearcoatMap,x=Oi&&!!m.clearcoatNormalMap,k=Oi&&!!m.clearcoatRoughnessMap,ce=gt&&!!m.diffuseRoughnessMap,ie=wt&&!!m.iridescenceMap,pe=wt&&!!m.iridescenceThicknessMap,_e=je&&!!m.sheenColorMap,Z=je&&!!m.sheenRoughnessMap,ee=!!m.specularMap,ue=!!m.specularColorMap,He=!!m.specularIntensityMap,R=rt&&!!m.transmissionMap,Q=rt&&!!m.thicknessMap,te=!!m.gradientMap,le=!!m.alphaMap,Ee=m.alphaTest>0,Re=!!m.alphaHash,Pe=!!m.extensions,xe=Wi;if(m.toneMapped){if(Je===null||Je.isXRRenderTarget===!0)xe=e.toneMapping}let et=Ft?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,We={shaderID:ae,shaderType:m.type,shaderName:m.name,vertexShader:se,fragmentShader:fe,defines:m.defines,customVertexShaderID:ke,customFragmentShaderID:Ze,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:K,batching:ct,batchingColor:ct&&G._colorsTexture!==null,instancing:ft,instancingColor:ft&&G.instanceColor!==null,instancingMorph:ft&&G.morphTexture!==null,outputColorSpace:Je===null?e.outputColorSpace:Je.isXRRenderTarget===!0?Je.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:ot,matcap:St,envMap:_t,envMapMode:_t&&H.mapping,envMapPMREM:Ft,envMapMaxLod:Ft?et.length-1:null,envMapSize:Ft?et[0].width:null,aoMap:zt,lightMap:Pt,bumpMap:Si,normalMap:Gt,displacementMap:$t,emissiveMap:ui,normalMapObjectSpace:Gt&&m.normalMapType===Yc,normalMapTangentSpace:Gt&&m.normalMapType===dn,packedNormalMap:Gt&&m.normalMapType===dn&&B0(m.normalMap.format),metalnessMap:kt,roughnessMap:Ui,anisotropy:F,anisotropyMap:fi,clearcoat:Oi,clearcoatMap:T,clearcoatNormalMap:x,clearcoatRoughnessMap:k,diffuseRoughness:gt,diffuseRoughnessMap:ce,dispersion:Dt,retroreflection:be,iridescence:wt,iridescenceMap:ie,iridescenceThicknessMap:pe,sheen:je,sheenColorMap:_e,sheenRoughnessMap:Z,specularMap:ee,specularColorMap:ue,specularIntensityMap:He,transmission:rt,transmissionMap:R,thicknessMap:Q,gradientMap:te,opaque:m.transparent===!1&&m.blending===Zn&&m.alphaToCoverage===!1,alphaMap:le,alphaTest:Ee,alphaHash:Re,combine:m.combine,mapUv:ot&&g(m.map.channel),aoMapUv:zt&&g(m.aoMap.channel),lightMapUv:Pt&&g(m.lightMap.channel),bumpMapUv:Si&&g(m.bumpMap.channel),normalMapUv:Gt&&g(m.normalMap.channel),displacementMapUv:$t&&g(m.displacementMap.channel),emissiveMapUv:ui&&g(m.emissiveMap.channel),metalnessMapUv:kt&&g(m.metalnessMap.channel),roughnessMapUv:Ui&&g(m.roughnessMap.channel),anisotropyMapUv:fi&&g(m.anisotropyMap.channel),clearcoatMapUv:T&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:x&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&g(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&g(m.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:Z&&g(m.sheenRoughnessMap.channel),specularMapUv:ee&&g(m.specularMap.channel),specularColorMapUv:ue&&g(m.specularColorMap.channel),specularIntensityMapUv:He&&g(m.specularIntensityMap.channel),transmissionMapUv:R&&g(m.transmissionMap.channel),thicknessMapUv:Q&&g(m.thicknessMap.channel),alphaMapUv:le&&g(m.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Gt||F),vertexNormals:!!L.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!L.attributes.uv&&(ot||le),fog:!!V,useFog:m.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||L.attributes.normal===void 0&&Gt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ge,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Fe,morphTextureStride:De,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:J.filter((Ae)=>Ae.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:e.shadowMap.enabled&&U.length>0,shadowMapType:e.shadowMap.type,toneMapping:xe,decodeVideoTexture:ot&&m.map.isVideoTexture===!0&&at.getTransfer(m.map.colorSpace)===xt,decodeVideoTextureEmissive:ui&&m.emissiveMap.isVideoTexture===!0&&at.getTransfer(m.emissiveMap.colorSpace)===xt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ai,flipSided:m.side===Lt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Pe&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&m.extensions.multiDraw===!0||ct)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function S(m){let y=[];if(m.shaderID)y.push(m.shaderID);else y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID);if(m.defines!==void 0)for(let U in m.defines)y.push(U),y.push(m.defines[U]);if(m.isRawShaderMaterial===!1)u(y,m),d(y,m),y.push(e.outputColorSpace);return y.push(m.customProgramCacheKey),y.join()}function u(m,y){m.push(y.precision),m.push(y.outputColorSpace),m.push(y.envMapMode),m.push(y.envMapPMREM),m.push(y.envMapMaxLod),m.push(y.envMapSize),m.push(y.mapUv),m.push(y.alphaMapUv),m.push(y.lightMapUv),m.push(y.aoMapUv),m.push(y.bumpMapUv),m.push(y.normalMapUv),m.push(y.displacementMapUv),m.push(y.emissiveMapUv),m.push(y.metalnessMapUv),m.push(y.roughnessMapUv),m.push(y.anisotropyMapUv),m.push(y.clearcoatMapUv),m.push(y.clearcoatNormalMapUv),m.push(y.clearcoatRoughnessMapUv),m.push(y.diffuseRoughnessMapUv),m.push(y.iridescenceMapUv),m.push(y.iridescenceThicknessMapUv),m.push(y.sheenColorMapUv),m.push(y.sheenRoughnessMapUv),m.push(y.specularMapUv),m.push(y.specularColorMapUv),m.push(y.specularIntensityMapUv),m.push(y.transmissionMapUv),m.push(y.thicknessMapUv),m.push(y.combine),m.push(y.fogExp2),m.push(y.sizeAttenuation),m.push(y.morphTargetsCount),m.push(y.numSunLights),m.push(y.numDirLights),m.push(y.numPointLights),m.push(y.numSpotLights),m.push(y.numSpotLightMaps),m.push(y.numHemiLights),m.push(y.numRectAreaLights),m.push(y.numSunLightShadows),m.push(y.numDirLightShadows),m.push(y.numPointLightShadows),m.push(y.numSpotLightShadows),m.push(y.numSpotLightShadowsWithMaps),m.push(y.numLightProbeGrids),m.push(y.shadowMapType),m.push(y.toneMapping),m.push(y.numClippingPlanes),m.push(y.numClipIntersection),m.push(y.depthPacking)}function d(m,y){if(o.disableAll(),y.instancing)o.enable(0);if(y.instancingColor)o.enable(1);if(y.instancingMorph)o.enable(2);if(y.matcap)o.enable(3);if(y.envMap)o.enable(4);if(y.normalMapObjectSpace)o.enable(5);if(y.normalMapTangentSpace)o.enable(6);if(y.clearcoat)o.enable(7);if(y.iridescence)o.enable(8);if(y.alphaTest)o.enable(9);if(y.vertexColors)o.enable(10);if(y.vertexAlphas)o.enable(11);if(y.vertexUv1s)o.enable(12);if(y.vertexUv2s)o.enable(13);if(y.vertexUv3s)o.enable(14);if(y.vertexTangents)o.enable(15);if(y.anisotropy)o.enable(16);if(y.alphaHash)o.enable(17);if(y.batching)o.enable(18);if(y.dispersion)o.enable(19);if(y.retroreflection)o.enable(24);if(y.diffuseRoughness)o.enable(25);if(y.batchingColor)o.enable(20);if(y.gradientMap)o.enable(21);if(y.packedNormalMap)o.enable(22);if(y.vertexNormals)o.enable(23);if(m.push(o.mask),o.disableAll(),y.fog)o.enable(0);if(y.useFog)o.enable(1);if(y.flatShading)o.enable(2);if(y.logarithmicDepthBuffer)o.enable(3);if(y.reversedDepthBuffer)o.enable(4);if(y.skinning)o.enable(5);if(y.morphTargets)o.enable(6);if(y.morphNormals)o.enable(7);if(y.morphColors)o.enable(8);if(y.premultipliedAlpha)o.enable(9);if(y.shadowMapEnabled)o.enable(10);if(y.doubleSided)o.enable(11);if(y.flipSided)o.enable(12);if(y.useDepthPacking)o.enable(13);if(y.dithering)o.enable(14);if(y.transmission)o.enable(15);if(y.sheen)o.enable(16);if(y.opaque)o.enable(17);if(y.pointsUvs)o.enable(18);if(y.decodeVideoTexture)o.enable(19);if(y.decodeVideoTextureEmissive)o.enable(20);if(y.alphaToCoverage)o.enable(21);if(y.numLightProbeGrids>0)o.enable(22);if(y.hasPositionAttribute)o.enable(23);m.push(o.mask)}function b(m){let y=h[m.type],U;if(y){let W=Qi[y];U=jl.clone(W.uniforms)}else U=m.uniforms;return U}function w(m,y){let U=f.get(y);if(U!==void 0)++U.usedTimes;else U=new xp(e,y,m,r),c.push(U),f.set(y,U);return U}function A(m){if(--m.usedTimes===0){let y=c.indexOf(m);c[y]=c[c.length-1],c.pop(),f.delete(m.cacheKey),m.destroy()}}function E(m){a.remove(m)}function P(){a.dispose()}return{getParameters:v,getProgramCacheKey:S,getUniforms:b,acquireProgram:w,releaseProgram:A,releaseShaderCache:E,programs:c,dispose:P}}function yp(){let e=new WeakMap;function t(o){return e.has(o)}function i(o){let a=e.get(o);if(a===void 0)a={},e.set(o,a);return a}function n(o){e.delete(o)}function r(o,a,l){e.get(o)[a]=l}function s(){e=new WeakMap}return{has:t,get:i,remove:n,update:r,dispose:s}}function z0(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Mp(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function Sp(){let e=[],t=0,i=[],n=[],r=[];function s(){t=0,i.length=0,n.length=0,r.length=0}function o(h){let g=0;if(h.isInstancedMesh)g+=2;if(h.isSkinnedMesh)g+=1;return g}function a(h,g,v,S,u,d){let b=e[t];if(b===void 0)b={id:h.id,object:h,geometry:g,material:v,materialVariant:o(h),groupOrder:S,renderOrder:h.renderOrder,z:u,group:d},e[t]=b;else b.id=h.id,b.object=h,b.geometry=g,b.material=v,b.materialVariant=o(h),b.groupOrder=S,b.renderOrder=h.renderOrder,b.z=u,b.group=d;return t++,b}function l(h,g,v,S,u,d,b){if(b.reversedDepth===!0)u=-u;let w=a(h,g,v,S,u,d);if(v.transmission>0)n.push(w);else if(v.transparent===!0)r.push(w);else i.push(w)}function c(h,g,v,S,u,d){let b=a(h,g,v,S,u,d);if(v.transmission>0)n.unshift(b);else if(v.transparent===!0)r.unshift(b);else i.unshift(b)}function f(h,g){if(i.length>1)i.sort(h||z0);if(n.length>1)n.sort(g||Mp);if(r.length>1)r.sort(g||Mp)}function p(){for(let h=t,g=e.length;h<g;h++){let v=e[h];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:i,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:p,sort:f}}function bp(){let e=new WeakMap;function t(n,r){let s=e.get(n),o;if(s===void 0)o=new Sp,e.set(n,[o]);else if(r>=s.length)o=new Sp,s.push(o);else o=s[r];return o}function i(){e=new WeakMap}return{get:t,dispose:i}}function G0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new C,color:new ye};break;case"SpotLight":i={position:new C,direction:new C,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new C,color:new ye,distance:0,decay:0};break;case"HemisphereLight":i={direction:new C,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":i={color:new ye,position:new C,halfWidth:new C,halfHeight:new C};break}return e[t.id]=i,i}}}function k0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=i,i}}}var V0=0;function H0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Tp(e){let t=new G0,i=k0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new C,s=new $e,o=new $e;function a(c){let f=0,p=0,h=0,g=0,v=0,S=0,u=0,d=0,b=0,w=0,A=0,E=0,P=0,m=0,y=0,U=0;c.sort(H0);for(let G=0,J=c.length;G<J;G++){let V=c[G],{color:L,intensity:Y,distance:re}=V,H=null;if(V.shadow&&V.shadow.map)if(V.shadow.map.texture.format===qi)H=V.shadow.map.texture;else H=V.shadow.map.depthTexture||V.shadow.map.texture;if(V.isAmbientLight)f+=L.r*Y,p+=L.g*Y,h+=L.b*Y;else if(V.isSunLight){let ae=t.get(V);if(ae.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let K=V.shadow,oe=i.get(V);oe.shadowIntensity=K.intensity,oe.shadowBias=K.bias,oe.shadowNormalBias=K.normalBias,oe.shadowRadius=K.radius,oe.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[v]=oe,n.sunShadowMap[v]=H;let Fe=K.getViewportCount();for(let De=0;De<Fe;De++)n.sunShadowMatrix[S+De]=K.getMatrix(De),n.sunShadowCascade[S+De]=K._cascadeData[De];S+=Fe,v++}n.sun[g]=ae,g++}else if(V.isDirectionalLight){let ae=t.get(V);if(ae.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let K=V.shadow,oe=i.get(V);oe.shadowIntensity=K.intensity,oe.shadowBias=K.bias,oe.shadowNormalBias=K.normalBias,oe.shadowRadius=K.radius,oe.shadowMapSize=K.mapSize,n.directionalShadow[u]=oe,n.directionalShadowMap[u]=H,n.directionalShadowMatrix[u]=V.shadow.matrix,E++}n.directional[u]=ae,u++}else if(V.isSpotLight){let ae=t.get(V);ae.position.setFromMatrixPosition(V.matrixWorld),ae.color.copy(L).multiplyScalar(Y),ae.distance=re,ae.coneCos=Math.cos(V.angle),ae.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),ae.decay=V.decay,n.spot[b]=ae;let K=V.shadow;if(V.map){if(n.spotLightMap[y]=V.map,y++,K.updateMatrices(V),V.castShadow)U++}if(n.spotLightMatrix[b]=K.matrix,V.castShadow){let oe=i.get(V);oe.shadowIntensity=K.intensity,oe.shadowBias=K.bias,oe.shadowNormalBias=K.normalBias,oe.shadowRadius=K.radius,oe.shadowMapSize=K.mapSize,n.spotShadow[b]=oe,n.spotShadowMap[b]=H,m++}b++}else if(V.isRectAreaLight){let ae=t.get(V);ae.color.copy(L).multiplyScalar(Y),ae.halfWidth.set(V.width*0.5,0,0),ae.halfHeight.set(0,V.height*0.5,0),n.rectArea[w]=ae,w++}else if(V.isPointLight){let ae=t.get(V);if(ae.color.copy(V.color).multiplyScalar(V.intensity),ae.distance=V.distance,ae.decay=V.decay,V.castShadow){let K=V.shadow,oe=i.get(V);oe.shadowIntensity=K.intensity,oe.shadowBias=K.bias,oe.shadowNormalBias=K.normalBias,oe.shadowRadius=K.radius,oe.shadowMapSize=K.mapSize,oe.shadowCameraNear=K.camera.near,oe.shadowCameraFar=K.camera.far,n.pointShadow[d]=oe,n.pointShadowMap[d]=H,n.pointShadowMatrix[d]=V.shadow.matrix,P++}n.point[d]=ae,d++}else if(V.isHemisphereLight){let ae=t.get(V);ae.skyColor.copy(V.color).multiplyScalar(Y),ae.groundColor.copy(V.groundColor).multiplyScalar(Y),n.hemi[A]=ae,A++}}if(w>0)if(e.has("OES_texture_float_linear")===!0)n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2;else n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2;n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=h;let W=n.hash;if(W.sunLength!==g||W.directionalLength!==u||W.pointLength!==d||W.spotLength!==b||W.rectAreaLength!==w||W.hemiLength!==A||W.numSunShadows!==v||W.numDirectionalShadows!==E||W.numPointShadows!==P||W.numSpotShadows!==m||W.numSpotMaps!==y)n.sun.length=g,n.directional.length=u,n.spot.length=b,n.rectArea.length=w,n.point.length=d,n.hemi.length=A,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=P,n.pointShadowMap.length=P,n.pointShadowMatrix.length=P,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+y-U,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=U,W.sunLength=g,W.directionalLength=u,W.pointLength=d,W.spotLength=b,W.rectAreaLength=w,W.hemiLength=A,W.numSunShadows=v,W.numDirectionalShadows=E,W.numPointShadows=P,W.numSpotShadows=m,W.numSpotMaps=y,n.version=V0++}function l(c,f){let p=0,h=0,g=0,v=0,S=0,u=0,d=f.matrixWorldInverse;for(let b=0,w=c.length;b<w;b++){let A=c[b];if(A.isSunLight){let E=n.sun[p];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(d),p++}else if(A.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),h++}else if(A.isSpotLight){let E=n.spot[v];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(d),v++}else if(A.isRectAreaLight){let E=n.rectArea[S];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(d),o.identity(),s.copy(A.matrixWorld),s.premultiply(d),o.extractRotation(s),E.halfWidth.set(A.width*0.5,0,0),E.halfHeight.set(0,A.height*0.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),S++}else if(A.isPointLight){let E=n.point[g];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(d),g++}else if(A.isHemisphereLight){let E=n.hemi[u];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(d),u++}}}return{setup:a,setupView:l,state:n}}function Ap(e){let t=new Tp(e),i=[],n=[],r=[];function s(p){f.camera=p,i.length=0,n.length=0,r.length=0}function o(p){if(p.isLightProbeGrid)r.push(p);else i.push(p)}function a(p){n.push(p)}function l(){t.setup(i),r.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function c(p){t.setupView(i,p)}let f={lightsArray:i,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function wp(e){let t=new WeakMap;function i(r,s=0){let o=t.get(r),a;if(o===void 0)a=new Ap(e),t.set(r,[a]);else if(s>=o.length)a=new Ap(e),o.push(a);else a=o[s];return a}function n(){t=new WeakMap}return{get:i,dispose:n}}var Ep=`
void main() {

	gl_Position = vec4( position, 1.0 );

}
`,Rp=`
uniform sampler2D shadow_pass;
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

}
`;var X0=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],q0=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Cp=new $e,Xo=new C,mc=new C;function Ip(e,t,i){let n=new sn,r=new me,s=new me,o=new Mt,a=new Uo,l=new Oo,c={},f=i.maxTextureSize,p={[Bi]:Lt,[Lt]:Bi,[Ai]:Ai},h=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:Ep,fragmentShader:Rp}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let v=new Qe;v.setAttribute("position",new Rt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let S=new it(v,h),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yn;let d=this.type;this.render=function(P,m,y){if(u.enabled===!1)return;if(u.autoUpdate===!1&&u.needsUpdate===!1)return;if(P.length===0)return;if(this.type===Ac)Se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yn;let U=e.getRenderTarget(),W=e.getActiveCubeFace(),G=e.getActiveMipmapLevel(),J=e.state;if(J.setBlending(bn),J.buffers.depth.getReversed()===!0)J.buffers.color.setClear(0,0,0,0);else J.buffers.color.setClear(1,1,1,1);J.buffers.depth.setTest(!0),J.setScissorTest(!1);let V=d!==this.type;if(V)m.traverse(function(L){if(L.material)if(Array.isArray(L.material))L.material.forEach((Y)=>Y.needsUpdate=!0);else L.material.needsUpdate=!0});for(let L=0,Y=P.length;L<Y;L++){let re=P[L],H=re.shadow;if(H===void 0){Se("WebGLShadowMap:",re,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let ae=H.getFrameExtents();if(r.multiply(ae),s.copy(H.mapSize),r.x>f||r.y>f){if(r.x>f)s.x=Math.floor(f/ae.x),r.x=s.x*ae.x,H.mapSize.x=s.x;if(r.y>f)s.y=Math.floor(f/ae.y),r.y=s.y*ae.y,H.mapSize.y=s.y}let K=e.state.buffers.depth.getReversed();if(H.camera._reversedDepth=K,H.map===null||V===!0){if(H.map!==null){if(H.map.depthTexture!==null)H.map.depthTexture.dispose(),H.map.depthTexture=null;H.map.dispose()}if(this.type===cr){if(re.isPointLight){Se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new ri(r.x,r.y,{format:qi,type:mi,minFilter:Ot,magFilter:Ot,generateMipmaps:!1}),H.map.texture.name=re.name+".shadowMap",H.map.depthTexture=new Ki(r.x,r.y,Jt),H.map.depthTexture.name=re.name+".shadowMapDepth",H.map.depthTexture.format=zi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Nt,H.map.depthTexture.magFilter=Nt}else{if(re.isPointLight)H.map=new ar(r.x),H.map.depthTexture=new vs(r.x,ii);else H.map=new ri(r.x,r.y),H.map.depthTexture=new Ki(r.x,r.y,ii);if(H.map.depthTexture.name=re.name+".shadowMap",H.map.depthTexture.format=zi,this.type===Yn)H.map.depthTexture.compareFunction=K?va:_a,H.map.depthTexture.minFilter=Ot,H.map.depthTexture.magFilter=Ot;else H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Nt,H.map.depthTexture.magFilter=Nt}H.camera.updateProjectionMatrix()}if(H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y))H.map.setSize(r.x,r.y);let oe=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();if(re.isPointLight!==!0)H.updateMatrices(re,y);let Fe=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:y.layers;for(let De=0;De<oe;De++){let se=H.getCamera(De);if(re.isPointLight){let{camera:fe,matrix:ke}=H,Ze=re.distance||fe.far;if(Ze!==fe.far)fe.far=Ze,fe.updateProjectionMatrix();Xo.setFromMatrixPosition(re.matrixWorld),fe.position.copy(Xo),mc.copy(fe.position),mc.add(X0[De]),fe.up.copy(q0[De]),fe.lookAt(mc),fe.updateMatrixWorld(),ke.makeTranslation(-Xo.x,-Xo.y,-Xo.z),Cp.multiplyMatrices(fe.projectionMatrix,fe.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Cp,fe.coordinateSystem,fe.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)e.setRenderTarget(H.map,De),e.clear();else{if(De===0)e.setRenderTarget(H.map),e.clear();let fe=H.getViewport(De);o.set(s.x*fe.x,s.y*fe.y,s.x*fe.z,s.y*fe.w),J.viewport(o)}n=H.getFrustum(De),A(m,y,se,re,Fe,this.type)}if(H.isPointLightShadow!==!0&&this.type===cr)b(H,y);H.needsUpdate=!1}d=this.type,u.needsUpdate=!1,e.setRenderTarget(U,W,G)};function b(P,m){let y=t.update(S);if(h.defines.VSM_SAMPLES!==P.blurSamples)h.defines.VSM_SAMPLES=P.blurSamples,g.defines.VSM_SAMPLES=P.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0;if(P.mapPass===null)P.mapPass=new ri(r.x,r.y,{format:qi,type:mi});else if(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)P.mapPass.setSize(P.map.width,P.map.height);h.uniforms.shadow_pass.value=P.map.depthTexture,h.uniforms.resolution.value.set(P.map.width,P.map.height),h.uniforms.radius.value=P.radius,e.setRenderTarget(P.mapPass),e.clear(),e.renderBufferDirect(m,null,y,h,S,null),g.uniforms.shadow_pass.value=P.mapPass.texture,g.uniforms.resolution.value.set(P.map.width,P.map.height),g.uniforms.radius.value=P.radius,e.setRenderTarget(P.map),e.clear(),e.renderBufferDirect(m,null,y,g,S,null)}function w(P,m,y,U){let W=null,G=y.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(G!==void 0)W=G;else if(W=y.isPointLight===!0?l:a,e.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let J=W.uuid,V=m.uuid,L=c[J];if(L===void 0)L={},c[J]=L;let Y=L[V];if(Y===void 0)Y=W.clone(),L[V]=Y,m.addEventListener("dispose",E);W=Y}if(W.visible=m.visible,W.wireframe=m.wireframe,U===cr)W.side=m.shadowSide!==null?m.shadowSide:m.side;else W.side=m.shadowSide!==null?m.shadowSide:p[m.side];if(W.alphaMap=m.alphaMap,W.alphaTest=m.alphaToCoverage===!0?0.5:m.alphaTest,W.map=m.map,W.clipShadows=m.clipShadows,W.clippingPlanes=m.clippingPlanes,W.clipIntersection=m.clipIntersection,W.displacementMap=m.displacementMap,W.displacementScale=m.displacementScale,W.displacementBias=m.displacementBias,W.wireframeLinewidth=m.wireframeLinewidth,W.linewidth=m.linewidth,y.isPointLight===!0&&W.isMeshDistanceMaterial===!0){let J=e.properties.get(W);J.light=y}return W}function A(P,m,y,U,W,G){if(P.visible===!1)return;if(P.layers.test(W)&&(P.isMesh||P.isLine||P.isPoints)){if((P.castShadow||P.receiveShadow&&G===cr)&&(!P.frustumCulled||P.intersectsFrustum(n))){P.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,P.matrixWorld);let L=t.update(P),Y=P.material;if(Array.isArray(Y)){let re=L.groups;for(let H=0,ae=re.length;H<ae;H++){let K=re[H],oe=Y[K.materialIndex];if(oe&&oe.visible){let Fe=w(P,oe,U,G);P.onBeforeShadow(e,P,m,y,L,Fe,K),e.renderBufferDirect(y,null,L,Fe,P,K),P.onAfterShadow(e,P,m,y,L,Fe,K)}}}else if(Y.visible){let re=w(P,Y,U,G);P.onBeforeShadow(e,P,m,y,L,re,null),e.renderBufferDirect(y,null,L,re,P,null),P.onAfterShadow(e,P,m,y,L,re,null)}}}let V=P.children;for(let L=0,Y=V.length;L<Y;L++)A(V[L],m,y,U,W,G)}function E(P){P.target.removeEventListener("dispose",E);for(let y in c){let U=c[y],W=P.target.uuid;if(W in U)U[W].dispose(),delete U[W]}}}function Pp(e,t){function i(){let R=!1,Q=new Mt,te=null,le=new Mt(0,0,0,0);return{setMask:function(Ee){if(te!==Ee&&!R)e.colorMask(Ee,Ee,Ee,Ee),te=Ee},setLocked:function(Ee){R=Ee},setClear:function(Ee,Re,Pe,xe,et){if(et===!0)Ee*=xe,Re*=xe,Pe*=xe;if(Q.set(Ee,Re,Pe,xe),le.equals(Q)===!1)e.clearColor(Ee,Re,Pe,xe),le.copy(Q)},reset:function(){R=!1,te=null,le.set(-1,0,0,0)}}}function n(){let R=!1,Q=!1,te=null,le=null,Ee=null;return{setReversed:function(Re){if(Q!==Re){let Pe=t.get("EXT_clip_control");if(Re)Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT);else Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT);Q=Re;let xe=Ee;Ee=null,this.setClear(xe)}},getReversed:function(){return Q},setTest:function(Re){if(Re)ge(e.DEPTH_TEST);else ft(e.DEPTH_TEST)},setMask:function(Re){if(te!==Re&&!R)e.depthMask(Re),te=Re},setFunc:function(Re){if(Q)Re=rh[Re];if(le!==Re){switch(Re){case Fs:e.depthFunc(e.NEVER);break;case Us:e.depthFunc(e.ALWAYS);break;case Os:e.depthFunc(e.LESS);break;case Kn:e.depthFunc(e.LEQUAL);break;case Bs:e.depthFunc(e.EQUAL);break;case zs:e.depthFunc(e.GEQUAL);break;case Gs:e.depthFunc(e.GREATER);break;case ks:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}le=Re}},setLocked:function(Re){R=Re},setClear:function(Re){if(Ee!==Re){if(Ee=Re,Q)Re=1-Re;e.clearDepth(Re)}},reset:function(){R=!1,te=null,le=null,Ee=null,Q=!1}}}function r(){let R=!1,Q=null,te=null,le=null,Ee=null,Re=null,Pe=null,xe=null,et=null;return{setTest:function(We){if(!R)if(We)ge(e.STENCIL_TEST);else ft(e.STENCIL_TEST)},setMask:function(We){if(Q!==We&&!R)e.stencilMask(We),Q=We},setFunc:function(We,Ae,ht){if(te!==We||le!==Ae||Ee!==ht)e.stencilFunc(We,Ae,ht),te=We,le=Ae,Ee=ht},setOp:function(We,Ae,ht){if(Re!==We||Pe!==Ae||xe!==ht)e.stencilOp(We,Ae,ht),Re=We,Pe=Ae,xe=ht},setLocked:function(We){R=We},setClear:function(We){if(et!==We)e.clearStencil(We),et=We},reset:function(){R=!1,Q=null,te=null,le=null,Ee=null,Re=null,Pe=null,xe=null,et=null}}}let s=new i,o=new n,a=new r,l={},c=new WeakMap,f={},p={},h={},g=new WeakMap,v=[],S=null,u=!1,d=null,b=null,w=null,A=null,E=null,P=null,m=null,y=new ye(0,0,0),U=0,W=!1,G=null,J=null,V=null,L=null,Y=null,re=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ae=0,K=e.getParameter(e.VERSION);if(K.indexOf("WebGL")!==-1)ae=parseFloat(/^WebGL (\d)/.exec(K)[1]),H=ae>=1;else if(K.indexOf("OpenGL ES")!==-1)ae=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),H=ae>=2;let oe=null,Fe={},De=e.getParameter(e.SCISSOR_BOX),se=e.getParameter(e.VIEWPORT),fe=new Mt().fromArray(De),ke=new Mt().fromArray(se);function Ze(R,Q,te,le){let Ee=new Uint8Array(4),Re=e.createTexture();e.bindTexture(R,Re),e.texParameteri(R,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(R,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Pe=0;Pe<te;Pe++)if(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)e.texImage3D(Q,0,e.RGBA,1,1,le,0,e.RGBA,e.UNSIGNED_BYTE,Ee);else e.texImage2D(Q+Pe,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Ee);return Re}let Je={};Je[e.TEXTURE_2D]=Ze(e.TEXTURE_2D,e.TEXTURE_2D,1),Je[e.TEXTURE_CUBE_MAP]=Ze(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Je[e.TEXTURE_2D_ARRAY]=Ze(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Je[e.TEXTURE_3D]=Ze(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ge(e.DEPTH_TEST),o.setFunc(Kn),Gt(!1),$t(_l),ge(e.CULL_FACE),Pt(bn);function ge(R){if(f[R]!==!0)e.enable(R),f[R]=!0}function ft(R){if(f[R]!==!1)e.disable(R),f[R]=!1}function ct(R,Q){if(R===e.FRAMEBUFFER){if(h[e.DRAW_FRAMEBUFFER]===Q&&h[e.READ_FRAMEBUFFER]===Q)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,Q),h[e.DRAW_FRAMEBUFFER]=Q,h[e.READ_FRAMEBUFFER]=Q,!0}if(h[R]===Q)return!1;return e.bindFramebuffer(R,Q),h[R]=Q,!0}function ot(R){if(R===e.FRAMEBUFFER)R=e.DRAW_FRAMEBUFFER;return h[R]||null}function St(R,Q){let te=v,le=!1;if(R){if(te=g.get(Q),te===void 0)te=[],g.set(Q,te);let Ee=R.textures;if(te.length!==Ee.length||te[0]!==e.COLOR_ATTACHMENT0){for(let Re=0,Pe=Ee.length;Re<Pe;Re++)te[Re]=e.COLOR_ATTACHMENT0+Re;te.length=Ee.length,le=!0}}else if(te[0]!==e.BACK)te[0]=e.BACK,le=!0;if(le)e.drawBuffers(te)}function _t(R){if(S!==R)return e.useProgram(R),S=R,!0;return!1}let Ft={[Jn]:e.FUNC_ADD,[Ec]:e.FUNC_SUBTRACT,[Rc]:e.FUNC_REVERSE_SUBTRACT};Ft[Cc]=e.MIN,Ft[Ic]=e.MAX;let zt={[Pc]:e.ZERO,[Lc]:e.ONE,[Dc]:e.SRC_COLOR,[$o]:e.SRC_ALPHA,[zc]:e.SRC_ALPHA_SATURATE,[Oc]:e.DST_COLOR,[Fc]:e.DST_ALPHA,[Nc]:e.ONE_MINUS_SRC_COLOR,[Qo]:e.ONE_MINUS_SRC_ALPHA,[Bc]:e.ONE_MINUS_DST_COLOR,[Uc]:e.ONE_MINUS_DST_ALPHA,[Gc]:e.CONSTANT_COLOR,[kc]:e.ONE_MINUS_CONSTANT_COLOR,[Vc]:e.CONSTANT_ALPHA,[Hc]:e.ONE_MINUS_CONSTANT_ALPHA};function Pt(R,Q,te,le,Ee,Re,Pe,xe,et,We){if(R===bn){if(u===!0)ft(e.BLEND),u=!1;return}if(u===!1)ge(e.BLEND),u=!0;if(R!==wc){if(R!==d||We!==W){if(b!==Jn||E!==Jn)e.blendEquation(e.FUNC_ADD),b=Jn,E=Jn;if(We)switch(R){case Zn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case kr:e.blendFunc(e.ONE,e.ONE);break;case vl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case yl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Oe("WebGLState: Invalid blending: ",R);break}else switch(R){case Zn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case kr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case vl:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yl:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",R);break}w=null,A=null,P=null,m=null,y.set(0,0,0),U=0,d=R,W=We}return}if(Ee=Ee||Q,Re=Re||te,Pe=Pe||le,Q!==b||Ee!==E)e.blendEquationSeparate(Ft[Q],Ft[Ee]),b=Q,E=Ee;if(te!==w||le!==A||Re!==P||Pe!==m)e.blendFuncSeparate(zt[te],zt[le],zt[Re],zt[Pe]),w=te,A=le,P=Re,m=Pe;if(xe.equals(y)===!1||et!==U)e.blendColor(xe.r,xe.g,xe.b,et),y.copy(xe),U=et;d=R,W=!1}function Si(R,Q){R.side===Ai?ft(e.CULL_FACE):ge(e.CULL_FACE);let te=R.side===Lt;if(Q)te=!te;Gt(te),R.blending===Zn&&R.transparent===!1?Pt(bn):Pt(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),s.setMask(R.colorWrite);let le=R.stencilWrite;if(a.setTest(le),le)a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass);kt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ge(e.SAMPLE_ALPHA_TO_COVERAGE):ft(e.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(R){if(G!==R){if(R)e.frontFace(e.CW);else e.frontFace(e.CCW);G=R}}function $t(R){if(R!==bc){if(ge(e.CULL_FACE),R!==J)if(R===_l)e.cullFace(e.BACK);else if(R===Tc)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else ft(e.CULL_FACE);J=R}function ui(R){if(R!==V){if(H)e.lineWidth(R);V=R}}function kt(R,Q,te){if(R){if(ge(e.POLYGON_OFFSET_FILL),L!==Q||Y!==te){if(L=Q,Y=te,o.getReversed())Q=-Q,te=-te;e.polygonOffset(Q,te)}}else ft(e.POLYGON_OFFSET_FILL)}function Ui(R){if(R)ge(e.SCISSOR_TEST);else ft(e.SCISSOR_TEST)}function F(R){if(R===void 0)R=e.TEXTURE0+re-1;if(oe!==R)e.activeTexture(R),oe=R}function Oi(R,Q,te){if(te===void 0)if(oe===null)te=e.TEXTURE0+re-1;else te=oe;let le=Fe[te];if(le===void 0)le={type:void 0,texture:void 0},Fe[te]=le;if(le.type!==R||le.texture!==Q){if(oe!==te)e.activeTexture(te),oe=te;e.bindTexture(R,Q||Je[R]),le.type=R,le.texture=Q}}function gt(){let R=Fe[oe];if(R!==void 0&&R.type!==void 0)e.bindTexture(R.type,null),R.type=void 0,R.texture=void 0}function Dt(){try{e.compressedTexImage2D(...arguments)}catch(R){Oe("WebGLState:",R)}}function be(){try{e.compressedTexImage3D(...arguments)}catch(R){Oe("WebGLState:",R)}}function wt(){try{e.texSubImage2D(...arguments)}catch(R){Oe("WebGLState:",R)}}function je(){try{e.texSubImage3D(...arguments)}catch(R){Oe("WebGLState:",R)}}function rt(){try{e.compressedTexSubImage2D(...arguments)}catch(R){Oe("WebGLState:",R)}}function fi(){try{e.compressedTexSubImage3D(...arguments)}catch(R){Oe("WebGLState:",R)}}function T(){try{e.texStorage2D(...arguments)}catch(R){Oe("WebGLState:",R)}}function x(){try{e.texStorage3D(...arguments)}catch(R){Oe("WebGLState:",R)}}function k(){try{e.texImage2D(...arguments)}catch(R){Oe("WebGLState:",R)}}function ce(){try{e.texImage3D(...arguments)}catch(R){Oe("WebGLState:",R)}}function ie(R){if(p[R]!==void 0)return p[R];else return e.getParameter(R)}function pe(R,Q){if(p[R]!==Q)e.pixelStorei(R,Q),p[R]=Q}function _e(R){if(fe.equals(R)===!1)e.scissor(R.x,R.y,R.z,R.w),fe.copy(R)}function Z(R){if(ke.equals(R)===!1)e.viewport(R.x,R.y,R.z,R.w),ke.copy(R)}function ee(R,Q){let te=c.get(Q);if(te===void 0)te=new WeakMap,c.set(Q,te);let le=te.get(R);if(le===void 0)le=e.getUniformBlockIndex(Q,R.name),e.uniformBlockBinding(Q,le,le),te.set(R,le)}function ue(R,Q,te){let Ee=c.get(Q).get(R);if(l[Ee]!==te)e.bindBufferBase(e.UNIFORM_BUFFER,Ee,te),l[Ee]=te}function He(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),f={},p={},oe=null,Fe={},h={},l={},g=new WeakMap,v=[],S=null,u=!1,d=null,b=null,w=null,A=null,E=null,P=null,m=null,y=new ye(0,0,0),U=0,W=!1,G=null,J=null,V=null,L=null,Y=null,fe.set(0,0,e.canvas.width,e.canvas.height),ke.set(0,0,e.canvas.width,e.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ge,disable:ft,bindFramebuffer:ct,getBoundFramebuffer:ot,drawBuffers:St,useProgram:_t,setBlending:Pt,setMaterial:Si,setFlipSided:Gt,setCullFace:$t,setLineWidth:ui,setPolygonOffset:kt,setScissorTest:Ui,activeTexture:F,bindTexture:Oi,unbindTexture:gt,compressedTexImage2D:Dt,compressedTexImage3D:be,texImage2D:k,texImage3D:ce,pixelStorei:pe,getParameter:ie,updateUBOMapping:ee,uniformBlockBinding:ue,texStorage2D:T,texStorage3D:x,texSubImage2D:wt,texSubImage3D:je,compressedTexSubImage2D:rt,compressedTexSubImage3D:fi,scissor:_e,viewport:Z,reset:He}}function Lp(e,t,i,n,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,f=new WeakMap,p=new Set,h,g=new WeakMap,v=new Set,S=new FinalizationRegistry((T)=>v.delete(T)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function d(T,x){return u?new OffscreenCanvas(T,x):xr("canvas")}function b(T,x,k){let ce=1,ie=fi(T);if(ie.width>k||ie.height>k)ce=k/Math.max(ie.width,ie.height);if(ce<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let pe=Math.floor(ce*ie.width),_e=Math.floor(ce*ie.height);if(h===void 0)h=d(pe,_e);let Z=x?d(pe,_e):h;return Z.width=pe,Z.height=_e,Z.getContext("2d").drawImage(T,0,0,pe,_e),Se("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+pe+"x"+_e+")."),Z}else{if("data"in T)Se("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+").");return T}return T}function w(T){return T.generateMipmaps}function A(T){e.generateMipmap(T)}function E(T){if(T.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(T.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function P(T,x,k,ce,ie,pe=!1){if(T!==null){if(e[T]!==void 0)return e[T];Se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let _e;if(ce){if(_e=t.get("EXT_texture_norm16"),!_e)Se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Z=x;if(x===e.RED){if(k===e.FLOAT)Z=e.R32F;if(k===e.HALF_FLOAT)Z=e.R16F;if(k===e.UNSIGNED_BYTE)Z=e.R8;if(k===e.UNSIGNED_SHORT&&_e)Z=_e.R16_EXT;if(k===e.SHORT&&_e)Z=_e.R16_SNORM_EXT}if(x===e.RED_INTEGER){if(k===e.UNSIGNED_BYTE)Z=e.R8UI;if(k===e.UNSIGNED_SHORT)Z=e.R16UI;if(k===e.UNSIGNED_INT)Z=e.R32UI;if(k===e.BYTE)Z=e.R8I;if(k===e.SHORT)Z=e.R16I;if(k===e.INT)Z=e.R32I}if(x===e.RG){if(k===e.FLOAT)Z=e.RG32F;if(k===e.HALF_FLOAT)Z=e.RG16F;if(k===e.UNSIGNED_BYTE)Z=e.RG8;if(k===e.UNSIGNED_SHORT&&_e)Z=_e.RG16_EXT;if(k===e.SHORT&&_e)Z=_e.RG16_SNORM_EXT}if(x===e.RG_INTEGER){if(k===e.UNSIGNED_BYTE)Z=e.RG8UI;if(k===e.UNSIGNED_SHORT)Z=e.RG16UI;if(k===e.UNSIGNED_INT)Z=e.RG32UI;if(k===e.BYTE)Z=e.RG8I;if(k===e.SHORT)Z=e.RG16I;if(k===e.INT)Z=e.RG32I}if(x===e.RGB_INTEGER){if(k===e.UNSIGNED_BYTE)Z=e.RGB8UI;if(k===e.UNSIGNED_SHORT)Z=e.RGB16UI;if(k===e.UNSIGNED_INT)Z=e.RGB32UI;if(k===e.BYTE)Z=e.RGB8I;if(k===e.SHORT)Z=e.RGB16I;if(k===e.INT)Z=e.RGB32I}if(x===e.RGBA_INTEGER){if(k===e.UNSIGNED_BYTE)Z=e.RGBA8UI;if(k===e.UNSIGNED_SHORT)Z=e.RGBA16UI;if(k===e.UNSIGNED_INT)Z=e.RGBA32UI;if(k===e.BYTE)Z=e.RGBA8I;if(k===e.SHORT)Z=e.RGBA16I;if(k===e.INT)Z=e.RGBA32I}if(x===e.RGB){if(k===e.UNSIGNED_SHORT&&_e)Z=_e.RGB16_EXT;if(k===e.SHORT&&_e)Z=_e.RGB16_SNORM_EXT;if(k===e.UNSIGNED_INT_5_9_9_9_REV)Z=e.RGB9_E5;if(k===e.UNSIGNED_INT_10F_11F_11F_REV)Z=e.R11F_G11F_B10F}if(x===e.RGBA){let ee=pe?gr:at.getTransfer(ie);if(k===e.FLOAT)Z=e.RGBA32F;if(k===e.HALF_FLOAT)Z=e.RGBA16F;if(k===e.UNSIGNED_BYTE)Z=ee===xt?e.SRGB8_ALPHA8:e.RGBA8;if(k===e.UNSIGNED_SHORT&&_e)Z=_e.RGBA16_EXT;if(k===e.SHORT&&_e)Z=_e.RGBA16_SNORM_EXT;if(k===e.UNSIGNED_SHORT_4_4_4_4)Z=e.RGBA4;if(k===e.UNSIGNED_SHORT_5_5_5_1)Z=e.RGB5_A1}if(Z===e.R16F||Z===e.R32F||Z===e.RG16F||Z===e.RG32F||Z===e.RGBA16F||Z===e.RGBA32F)t.get("EXT_color_buffer_float");return Z}function m(T,x){let k;if(T){if(x===null||x===ii||x===fn)k=e.DEPTH24_STENCIL8;else if(x===Jt)k=e.DEPTH32F_STENCIL8;else if(x===Nn)k=e.DEPTH24_STENCIL8,Se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(x===null||x===ii||x===fn)k=e.DEPTH_COMPONENT24;else if(x===Jt)k=e.DEPTH_COMPONENT32F;else if(x===Nn)k=e.DEPTH_COMPONENT16;return k}function y(T,x){if(w(T)===!0||T.isFramebufferTexture&&T.minFilter!==Nt&&T.minFilter!==Ot)return Math.log2(Math.max(x.width,x.height))+1;else if(T.mipmaps.length>0)return T.mipmaps.length;else if(T.isCompressedTexture&&Array.isArray(T.image))return x.mipmaps.length;else return 1}function U(T){let x=new WeakRef(T);n.get(T).__ref=x,v.add(x),S.register(T,x,x)}function W(T){let x=n.get(T).__ref;if(x===void 0)return;v.delete(x),S.unregister(x)}function G(T){V(T.target)}function J(T){L(T.target)}function V(T){if(T.removeEventListener("dispose",G),W(T),re(T),T.isVideoTexture)f.delete(T);if(T.isHTMLTexture)p.delete(T)}function L(T){T.removeEventListener("dispose",J),W(T),ae(T)}function Y(){for(let T of v){let x=T.deref();if(x===void 0)continue;if(x.isRenderTarget===!0)L(x);else V(x)}v.clear(),p.clear()}function re(T){let x=n.get(T);if(x.__webglInit===void 0)return;let k=T.source,ce=g.get(k);if(ce){let ie=ce[x.__cacheKey];if(ie.usedTimes--,ie.usedTimes===0)H(T);if(Object.keys(ce).length===0)g.delete(k)}n.remove(T)}function H(T){let x=n.get(T);e.deleteTexture(x.__webglTexture);let k=T.source,ce=g.get(k);delete ce[x.__cacheKey],o.memory.textures--}function ae(T){let x=n.get(T);if(x.__depthDisposeCallback)x.__depthDisposeCallback();let k=T.depthTexture;if(k&&k.renderTarget===T)V(k);if(T.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(x.__webglFramebuffer[ie]))for(let pe=0;pe<x.__webglFramebuffer[ie].length;pe++)e.deleteFramebuffer(x.__webglFramebuffer[ie][pe]);else e.deleteFramebuffer(x.__webglFramebuffer[ie]);if(x.__webglDepthbuffer)e.deleteRenderbuffer(x.__webglDepthbuffer[ie])}else{if(Array.isArray(x.__webglFramebuffer))for(let ie=0;ie<x.__webglFramebuffer.length;ie++)e.deleteFramebuffer(x.__webglFramebuffer[ie]);else e.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer)e.deleteRenderbuffer(x.__webglDepthbuffer);if(x.__webglMultisampledFramebuffer)e.deleteFramebuffer(x.__webglMultisampledFramebuffer);if(x.__webglColorRenderbuffer){for(let ie=0;ie<x.__webglColorRenderbuffer.length;ie++)if(x.__webglColorRenderbuffer[ie])e.deleteRenderbuffer(x.__webglColorRenderbuffer[ie])}if(x.__webglDepthRenderbuffer)e.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let ce=T.textures;for(let ie=0,pe=ce.length;ie<pe;ie++){let _e=n.get(ce[ie]);if(_e.__webglTexture)e.deleteTexture(_e.__webglTexture),o.memory.textures--;n.remove(ce[ie])}n.remove(T)}let K=0;function oe(){K=0}function Fe(){return K}function De(T){K=T}function se(){let T=K;if(T>=r.maxTextures)Se("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+r.maxTextures);return K+=1,T}function fe(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.mipmapsAutoUpdate),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function ke(T,x){let k=n.get(T);if(T.isVideoTexture)je(T);if(T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&k.__version!==T.version){let ce=T.image;if(ce===null)Se("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Se("WebGLRenderer: Texture marked for update but image is incomplete");else{Pt(k,T,x);return}}else if(T.isExternalTexture)k.__webglTexture=T.sourceTexture?T.sourceTexture:null;i.bindTexture(e.TEXTURE_2D,k.__webglTexture,e.TEXTURE0+x)}function Ze(T,x){let k=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){Pt(k,T,x);return}else if(T.isExternalTexture)k.__webglTexture=T.sourceTexture?T.sourceTexture:null;i.bindTexture(e.TEXTURE_2D_ARRAY,k.__webglTexture,e.TEXTURE0+x)}function Je(T,x){let k=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){Pt(k,T,x);return}i.bindTexture(e.TEXTURE_3D,k.__webglTexture,e.TEXTURE0+x)}function ge(T,x){let k=n.get(T);if(T.version>0&&k.__version!==T.version){Si(k,T,x);return}i.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture,e.TEXTURE0+x)}let ft={[Dn]:e.REPEAT,[yi]:e.CLAMP_TO_EDGE,[Hr]:e.MIRRORED_REPEAT},ct={[Nt]:e.NEAREST,[Ml]:e.NEAREST_MIPMAP_NEAREST,[Wr]:e.NEAREST_MIPMAP_LINEAR,[Ot]:e.LINEAR,[Ws]:e.LINEAR_MIPMAP_NEAREST,[Pi]:e.LINEAR_MIPMAP_LINEAR},ot={[Jc]:e.NEVER,[ya]:e.ALWAYS,[Kc]:e.LESS,[_a]:e.LEQUAL,[$c]:e.EQUAL,[va]:e.GEQUAL,[Qc]:e.GREATER,[jc]:e.NOTEQUAL};function St(T,x){if(x.type===Jt&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Ot||x.magFilter===Ws||x.magFilter===Wr||x.magFilter===Pi||x.minFilter===Ot||x.minFilter===Ws||x.minFilter===Wr||x.minFilter===Pi))Se("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(T,e.TEXTURE_WRAP_S,ft[x.wrapS]),e.texParameteri(T,e.TEXTURE_WRAP_T,ft[x.wrapT]),T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY)e.texParameteri(T,e.TEXTURE_WRAP_R,ft[x.wrapR]);if(e.texParameteri(T,e.TEXTURE_MAG_FILTER,ct[x.magFilter]),e.texParameteri(T,e.TEXTURE_MIN_FILTER,ct[x.minFilter]),x.compareFunction)e.texParameteri(T,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(T,e.TEXTURE_COMPARE_FUNC,ot[x.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Nt)return;if(x.minFilter!==Wr&&x.minFilter!==Pi)return;if(x.type===Jt&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");e.texParameterf(T,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function _t(T,x){let k=!1;if(T.__webglInit===void 0)T.__webglInit=!0,x.addEventListener("dispose",G),U(x);let ce=x.source,ie=g.get(ce);if(ie===void 0)ie={},g.set(ce,ie);let pe=fe(x);if(pe!==T.__cacheKey){if(ie[pe]===void 0)ie[pe]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,k=!0;ie[pe].usedTimes++;let _e=ie[T.__cacheKey];if(_e!==void 0){if(ie[T.__cacheKey].usedTimes--,_e.usedTimes===0)H(x)}T.__cacheKey=pe,T.__webglTexture=ie[pe].texture}return k}function Ft(T,x,k){return Math.floor(Math.floor(T/k)/x)}function zt(T,x,k,ce){let pe=T.updateRanges;if(pe.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,x.width,x.height,k,ce,x.data);else{pe.sort((He,R)=>He.start-R.start);let _e=0;for(let He=1;He<pe.length;He++){let R=pe[_e],Q=pe[He],te=R.start+R.count,le=Ft(Q.start,x.width,4),Ee=Ft(R.start,x.width,4);if(Q.start<=te+1&&le===Ee&&Ft(Q.start+Q.count-1,x.width,4)===le)R.count=Math.max(R.count,Q.start+Q.count-R.start);else++_e,pe[_e]=Q}pe.length=_e+1;let Z=i.getParameter(e.UNPACK_ROW_LENGTH),ee=i.getParameter(e.UNPACK_SKIP_PIXELS),ue=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,x.width);for(let He=0,R=pe.length;He<R;He++){let Q=pe[He],te=Math.floor(Q.start/4),le=Math.ceil(Q.count/4),Ee=te%x.width,Re=Math.floor(te/x.width),Pe=le,xe=1;i.pixelStorei(e.UNPACK_SKIP_PIXELS,Ee),i.pixelStorei(e.UNPACK_SKIP_ROWS,Re),i.texSubImage2D(e.TEXTURE_2D,0,Ee,Re,Pe,1,k,ce,x.data)}T.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,Z),i.pixelStorei(e.UNPACK_SKIP_PIXELS,ee),i.pixelStorei(e.UNPACK_SKIP_ROWS,ue)}}function Pt(T,x,k){let ce=e.TEXTURE_2D;if(x.isDataArrayTexture||x.isCompressedArrayTexture)ce=e.TEXTURE_2D_ARRAY;if(x.isData3DTexture)ce=e.TEXTURE_3D;let ie=_t(T,x),pe=x.source;i.bindTexture(ce,T.__webglTexture,e.TEXTURE0+k);let _e=n.get(pe);if(pe.version!==_e.__version||ie===!0){if(i.activeTexture(e.TEXTURE0+k),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let xe=at.getPrimaries(at.workingColorSpace),et=x.colorSpace===nn?null:at.getPrimaries(x.colorSpace),We=x.colorSpace===nn||xe===et?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}i.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment);let ee=b(x.image,!1,r.maxTextureSize);ee=rt(x,ee);let ue=s.convert(x.format,x.colorSpace),He=s.convert(x.type),R=P(x.internalFormat,ue,He,x.normalized,x.colorSpace,x.isVideoTexture);St(ce,x);let Q,te=x.mipmaps,le=x.isVideoTexture!==!0,Ee=_e.__version===void 0||ie===!0,Re=pe.dataReady,Pe=y(x,ee);if(x.isDepthTexture){if(R=m(x.format===Xi,x.type),Ee)if(le)i.texStorage2D(e.TEXTURE_2D,1,R,ee.width,ee.height);else i.texImage2D(e.TEXTURE_2D,0,R,ee.width,ee.height,0,ue,He,null)}else if(x.isDataTexture)if(te.length>0){if(le&&Ee)i.texStorage2D(e.TEXTURE_2D,Pe,R,te[0].width,te[0].height);for(let xe=0,et=te.length;xe<et;xe++)if(Q=te[xe],le){if(Re)i.texSubImage2D(e.TEXTURE_2D,xe,0,0,Q.width,Q.height,ue,He,Q.data)}else i.texImage2D(e.TEXTURE_2D,xe,R,Q.width,Q.height,0,ue,He,Q.data);x.generateMipmaps=!1}else if(le){if(Ee)i.texStorage2D(e.TEXTURE_2D,Pe,R,ee.width,ee.height);if(Re)zt(x,ee,ue,He)}else i.texImage2D(e.TEXTURE_2D,0,R,ee.width,ee.height,0,ue,He,ee.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){if(le&&Ee)i.texStorage3D(e.TEXTURE_2D_ARRAY,Pe,R,te[0].width,te[0].height,ee.depth);for(let xe=0,et=te.length;xe<et;xe++)if(Q=te[xe],x.format!==gi)if(ue!==null)if(le){if(Re)if(x.layerUpdates.size>0){let We=hc(Q.width,Q.height,x.format,x.type);for(let Ae of x.layerUpdates){let ht=Q.data.subarray(Ae*We/Q.data.BYTES_PER_ELEMENT,(Ae+1)*We/Q.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,xe,0,0,Ae,Q.width,Q.height,1,ue,ht)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,xe,0,0,0,Q.width,Q.height,ee.depth,ue,Q.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,xe,R,Q.width,Q.height,ee.depth,0,Q.data,0,0);else Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(le){if(Re)i.texSubImage3D(e.TEXTURE_2D_ARRAY,xe,0,0,0,Q.width,Q.height,ee.depth,ue,He,Q.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,xe,R,Q.width,Q.height,ee.depth,0,ue,He,Q.data);if(x.layerUpdates.size>0)x.clearLayerUpdates()}else{if(le&&Ee)i.texStorage2D(e.TEXTURE_2D,Pe,R,te[0].width,te[0].height);for(let xe=0,et=te.length;xe<et;xe++)if(Q=te[xe],x.format!==gi)if(ue!==null)if(le){if(Re)i.compressedTexSubImage2D(e.TEXTURE_2D,xe,0,0,Q.width,Q.height,ue,Q.data)}else i.compressedTexImage2D(e.TEXTURE_2D,xe,R,Q.width,Q.height,0,Q.data);else Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(le){if(Re)i.texSubImage2D(e.TEXTURE_2D,xe,0,0,Q.width,Q.height,ue,He,Q.data)}else i.texImage2D(e.TEXTURE_2D,xe,R,Q.width,Q.height,0,ue,He,Q.data)}else if(x.isDataArrayTexture)if(le){if(Ee)i.texStorage3D(e.TEXTURE_2D_ARRAY,Pe,R,ee.width,ee.height,ee.depth);if(Re)if(x.layerUpdates.size>0){let xe=hc(ee.width,ee.height,x.format,x.type);for(let et of x.layerUpdates){let We=ee.data.subarray(et*xe/ee.data.BYTES_PER_ELEMENT,(et+1)*xe/ee.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,et,ee.width,ee.height,1,ue,He,We)}x.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ue,He,ee.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,R,ee.width,ee.height,ee.depth,0,ue,He,ee.data);else if(x.isData3DTexture)if(le){if(Ee)i.texStorage3D(e.TEXTURE_3D,Pe,R,ee.width,ee.height,ee.depth);if(Re)i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ue,He,ee.data)}else i.texImage3D(e.TEXTURE_3D,0,R,ee.width,ee.height,ee.depth,0,ue,He,ee.data);else if(x.isFramebufferTexture){if(Ee)if(le)i.texStorage2D(e.TEXTURE_2D,Pe,R,ee.width,ee.height);else{let xe=ee.width,et=ee.height;for(let We=0;We<Pe;We++)i.texImage2D(e.TEXTURE_2D,We,R,xe,et,0,ue,He,null),xe>>=1,et>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in e){let xe=e.canvas;if(!xe.hasAttribute("layoutsubtree"))xe.setAttribute("layoutsubtree","true");if(ee.parentNode!==xe){xe.appendChild(ee),p.add(x),xe.onpaint=(et)=>{let We=et.changedElements;for(let Ae of p)if(We.includes(Ae.image))Ae.needsUpdate=!0},xe.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,ee);else{let{RGBA:We,RGBA:Ae,UNSIGNED_BYTE:ht}=e;e.texElementImage2D(e.TEXTURE_2D,0,We,Ae,ht,ee)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(te.length>0){if(le&&Ee){let xe=fi(te[0]);i.texStorage2D(e.TEXTURE_2D,Pe,R,xe.width,xe.height)}for(let xe=0,et=te.length;xe<et;xe++)if(Q=te[xe],le){if(Re)i.texSubImage2D(e.TEXTURE_2D,xe,0,0,ue,He,Q)}else i.texImage2D(e.TEXTURE_2D,xe,R,ue,He,Q);x.generateMipmaps=!1}else if(le){if(Ee){let xe=fi(ee);i.texStorage2D(e.TEXTURE_2D,Pe,R,xe.width,xe.height)}if(Re)i.texSubImage2D(e.TEXTURE_2D,0,0,0,ue,He,ee)}else i.texImage2D(e.TEXTURE_2D,0,R,ue,He,ee);if(w(x)&&x.mipmapsAutoUpdate===!0)A(ce);if(_e.__version=pe.version,x.onUpdate)x.onUpdate(x)}T.__version=x.version}function Si(T,x,k){if(x.image.length!==6)return;let ce=_t(T,x),ie=x.source;i.bindTexture(e.TEXTURE_CUBE_MAP,T.__webglTexture,e.TEXTURE0+k);let pe=n.get(ie);if(ie.version!==pe.__version||ce===!0){i.activeTexture(e.TEXTURE0+k);let _e=at.getPrimaries(at.workingColorSpace),Z=x.colorSpace===nn?null:at.getPrimaries(x.colorSpace),ee=x.colorSpace===nn||_e===Z?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ue=x.isCompressedTexture||x.image[0].isCompressedTexture,He=x.image[0]&&x.image[0].isDataTexture,R=[];for(let Ae=0;Ae<6;Ae++){if(!ue&&!He)R[Ae]=b(x.image[Ae],!0,r.maxCubemapSize);else R[Ae]=He?x.image[Ae].image:x.image[Ae];R[Ae]=rt(x,R[Ae])}let Q=R[0],te=s.convert(x.format,x.colorSpace),le=s.convert(x.type),Ee=P(x.internalFormat,te,le,x.normalized,x.colorSpace),Re=x.isVideoTexture!==!0,Pe=pe.__version===void 0||ce===!0,xe=ie.dataReady,et=y(x,Q);St(e.TEXTURE_CUBE_MAP,x);let We;if(x.isDepthTexture){if(Ee=m(x.format===Xi,x.type),Pe)if(Re)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,Ee,Q.width,Q.height);else for(let Ae=0;Ae<6;Ae++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Ee,Q.width,Q.height,0,te,le,null)}else if(ue){if(Re&&Pe)i.texStorage2D(e.TEXTURE_CUBE_MAP,et,Ee,Q.width,Q.height);for(let Ae=0;Ae<6;Ae++){We=R[Ae].mipmaps;for(let ht=0;ht<We.length;ht++){let Qt=We[ht];if(x.format!==gi)if(te!==null)if(Re){if(xe)i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht,0,0,Qt.width,Qt.height,te,Qt.data)}else i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht,Ee,Qt.width,Qt.height,0,Qt.data);else Se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Re){if(xe)i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht,0,0,Qt.width,Qt.height,te,le,Qt.data)}else i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht,Ee,Qt.width,Qt.height,0,te,le,Qt.data)}}}else{if(We=x.mipmaps,Re&&Pe){if(We.length>0)et++;let Ae=fi(R[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,et,Ee,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(He){if(Re){if(xe)i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,R[Ae].width,R[Ae].height,te,le,R[Ae].data)}else i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Ee,R[Ae].width,R[Ae].height,0,te,le,R[Ae].data);for(let ht=0;ht<We.length;ht++){let ln=We[ht].image[Ae].image;if(Re){if(xe)i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht+1,0,0,ln.width,ln.height,te,le,ln.data)}else i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht+1,Ee,ln.width,ln.height,0,te,le,ln.data)}}else{if(Re){if(xe)i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,te,le,R[Ae])}else i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Ee,te,le,R[Ae]);for(let ht=0;ht<We.length;ht++){let Qt=We[ht];if(Re){if(xe)i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht+1,0,0,te,le,Qt.image[Ae])}else i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ht+1,Ee,te,le,Qt.image[Ae])}}}if(w(x)&&x.mipmapsAutoUpdate===!0)A(e.TEXTURE_CUBE_MAP);if(pe.__version=ie.version,x.onUpdate)x.onUpdate(x)}T.__version=x.version}function Gt(T,x,k,ce,ie,pe){let _e=s.convert(k.format,k.colorSpace),Z=s.convert(k.type),ee=P(k.internalFormat,_e,Z,k.normalized,k.colorSpace),ue=n.get(x),He=n.get(k);if(He.__renderTarget=x,!ue.__hasExternalTextures){let R=Math.max(1,x.width>>pe),Q=Math.max(1,x.height>>pe);if(ie===e.TEXTURE_3D||ie===e.TEXTURE_2D_ARRAY)i.texImage3D(ie,pe,ee,R,Q,x.depth,0,_e,Z,null);else i.texImage2D(ie,pe,ee,R,Q,0,_e,Z,null)}if(i.bindFramebuffer(e.FRAMEBUFFER,T),wt(x))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ce,ie,He.__webglTexture,0,be(x));else if(ie===e.TEXTURE_2D||ie>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,ce,ie,He.__webglTexture,pe);i.bindFramebuffer(e.FRAMEBUFFER,null)}function $t(T,x,k){if(e.bindRenderbuffer(e.RENDERBUFFER,T),x.depthBuffer){let ce=x.depthTexture,ie=ce&&ce.isDepthTexture?ce.type:null,pe=m(x.stencilBuffer,ie),_e=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(wt(x))a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(x),pe,x.width,x.height);else if(k)e.renderbufferStorageMultisample(e.RENDERBUFFER,be(x),pe,x.width,x.height);else e.renderbufferStorage(e.RENDERBUFFER,pe,x.width,x.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,_e,e.RENDERBUFFER,T)}else{let ce=x.textures;for(let ie=0;ie<ce.length;ie++){let pe=ce[ie],_e=s.convert(pe.format,pe.colorSpace),Z=s.convert(pe.type),ee=P(pe.internalFormat,_e,Z,pe.normalized,pe.colorSpace);if(wt(x))a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(x),ee,x.width,x.height);else if(k)e.renderbufferStorageMultisample(e.RENDERBUFFER,be(x),ee,x.width,x.height);else e.renderbufferStorage(e.RENDERBUFFER,ee,x.width,x.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ui(T,x,k){let ce=x.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(x.depthTexture);ie.__renderTarget=x;let pe=ce?x.depthTexture.image[0]:x.depthTexture.image;if(!ie.__webglTexture||pe.width!==x.width||pe.height!==x.height)pe.width=x.width,pe.height=x.height,x.depthTexture.needsUpdate=!0;if(ce)ge(x.depthTexture,0);else ke(x.depthTexture,0);let _e=ie.__webglTexture,Z=be(x),ee=ce?e.TEXTURE_CUBE_MAP_POSITIVE_X+k:e.TEXTURE_2D,ue=x.depthTexture.format===Xi?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(x.depthTexture.format===zi)if(wt(x))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ue,ee,_e,0,Z);else e.framebufferTexture2D(e.FRAMEBUFFER,ue,ee,_e,0);else if(x.depthTexture.format===Xi)if(wt(x))a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ue,ee,_e,0,Z);else e.framebufferTexture2D(e.FRAMEBUFFER,ue,ee,_e,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function kt(T){let x=n.get(T),k=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let ce=T.depthTexture;if(x.__depthDisposeCallback)x.__depthDisposeCallback();if(ce){let ie=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ce.removeEventListener("dispose",ie)};ce.addEventListener("dispose",ie),x.__depthDisposeCallback=ie}x.__boundDepthTexture=ce}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(k)for(let ce=0;ce<6;ce++)ui(x.__webglFramebuffer[ce],T,ce);else if(T.texture.mipmaps.length>0)ui(x.__webglFramebuffer[0],T,0);else ui(x.__webglFramebuffer,T,0);else if(k){x.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(i.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[ce]),x.__webglDepthbuffer[ce]===void 0)x.__webglDepthbuffer[ce]=e.createRenderbuffer(),$t(x.__webglDepthbuffer[ce],T,!1);else{let ie=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=x.__webglDepthbuffer[ce];e.bindRenderbuffer(e.RENDERBUFFER,pe),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,pe)}}else{if(T.texture.mipmaps.length>0)i.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[0]);else i.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer);if(x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=e.createRenderbuffer(),$t(x.__webglDepthbuffer,T,!1);else{let ie=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=x.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,pe),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,pe)}}i.bindFramebuffer(e.FRAMEBUFFER,null)}function Ui(T,x,k){let ce=n.get(T);if(x!==void 0)Gt(ce.__webglFramebuffer,T,T.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(k!==void 0)kt(T)}function F(T){let x=T.texture,k=n.get(T),ce=n.get(x);T.addEventListener("dispose",J),U(T);let ie=T.textures,pe=T.isWebGLCubeRenderTarget===!0,_e=ie.length>1;if(!_e){if(ce.__webglTexture===void 0)ce.__webglTexture=e.createTexture();ce.__version=x.version,o.memory.textures++}if(pe){k.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0){k.__webglFramebuffer[Z]=[];for(let ee=0;ee<x.mipmaps.length;ee++)k.__webglFramebuffer[Z][ee]=e.createFramebuffer()}else k.__webglFramebuffer[Z]=e.createFramebuffer()}else{if(x.mipmaps.length>0){k.__webglFramebuffer=[];for(let Z=0;Z<x.mipmaps.length;Z++)k.__webglFramebuffer[Z]=e.createFramebuffer()}else k.__webglFramebuffer=e.createFramebuffer();if(_e)for(let Z=0,ee=ie.length;Z<ee;Z++){let ue=n.get(ie[Z]);if(ue.__webglTexture===void 0)ue.__webglTexture=e.createTexture(),o.memory.textures++}if(T.samples>0&&wt(T)===!1){k.__webglMultisampledFramebuffer=e.createFramebuffer(),k.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Z=0;Z<ie.length;Z++){let ee=ie[Z];k.__webglColorRenderbuffer[Z]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,k.__webglColorRenderbuffer[Z]);let ue=s.convert(ee.format,ee.colorSpace),He=s.convert(ee.type),R=P(ee.internalFormat,ue,He,ee.normalized,ee.colorSpace,T.isXRRenderTarget===!0),Q=be(T);e.renderbufferStorageMultisample(e.RENDERBUFFER,Q,R,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Z,e.RENDERBUFFER,k.__webglColorRenderbuffer[Z])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),T.depthBuffer)k.__webglDepthRenderbuffer=e.createRenderbuffer(),$t(k.__webglDepthRenderbuffer,T,!0);i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(pe){i.bindTexture(e.TEXTURE_CUBE_MAP,ce.__webglTexture),St(e.TEXTURE_CUBE_MAP,x);for(let Z=0;Z<6;Z++)if(x.mipmaps.length>0)for(let ee=0;ee<x.mipmaps.length;ee++)Gt(k.__webglFramebuffer[Z][ee],T,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ee);else Gt(k.__webglFramebuffer[Z],T,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);if(w(x))A(e.TEXTURE_CUBE_MAP);else if(x.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,x.mipmaps.length-1);i.unbindTexture()}else if(_e){for(let Z=0,ee=ie.length;Z<ee;Z++){let ue=ie[Z],He=n.get(ue),R=e.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)R=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(i.bindTexture(R,He.__webglTexture),St(R,ue),Gt(k.__webglFramebuffer,T,ue,e.COLOR_ATTACHMENT0+Z,R,0),w(ue))A(R)}i.unbindTexture()}else{let Z=e.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)Z=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(i.bindTexture(Z,ce.__webglTexture),St(Z,x),x.mipmaps.length>0)for(let ee=0;ee<x.mipmaps.length;ee++)Gt(k.__webglFramebuffer[ee],T,x,e.COLOR_ATTACHMENT0,Z,ee);else Gt(k.__webglFramebuffer,T,x,e.COLOR_ATTACHMENT0,Z,0);if(w(x))A(Z);else if(x.mipmaps.length>0)e.texParameteri(Z,e.TEXTURE_MAX_LEVEL,x.mipmaps.length-1);i.unbindTexture()}if(T.depthBuffer)kt(T)}function Oi(T){let x=T.textures;for(let k=0,ce=x.length;k<ce;k++){let ie=x[k];if(w(ie)&&ie.mipmapsAutoUpdate===!0){let pe=E(T),_e=n.get(ie).__webglTexture;i.bindTexture(pe,_e),A(pe),i.unbindTexture()}}}let gt=[];function Dt(T){if(T.samples>0){if(wt(T)===!1){let{textures:x,width:k,height:ce}=T,ie=e.COLOR_BUFFER_BIT,pe=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,_e=n.get(T),Z=x.length>1;if(Z)for(let ue=0;ue<x.length;ue++)i.bindFramebuffer(e.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,_e.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.TEXTURE_2D,null,0);if(i.bindFramebuffer(e.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0)i.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]);else i.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ue=0;ue<x.length;ue++){if(T.resolveDepthBuffer){if(T.depthBuffer)ie|=e.DEPTH_BUFFER_BIT;if(T.stencilBuffer&&T.resolveStencilBuffer)ie|=e.STENCIL_BUFFER_BIT}if(Z){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,_e.__webglColorRenderbuffer[ue]);let He=n.get(x[ue]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,He,0)}if(e.blitFramebuffer(0,0,k,ce,0,0,k,ce,ie,e.NEAREST),l===!0){if(gt.length=0,gt.push(e.COLOR_ATTACHMENT0+ue),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1)gt.push(pe);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,gt)}}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Z)for(let ue=0;ue<x.length;ue++){i.bindFramebuffer(e.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.RENDERBUFFER,_e.__webglColorRenderbuffer[ue]);let He=n.get(x[ue]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,_e.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.TEXTURE_2D,He,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let x=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[x])}}}function be(T){return Math.min(r.maxSamples,T.samples)}function wt(T){let x=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function je(T){let x=o.render.frame;if(f.get(T)!==x)f.set(T,x),T.update()}function rt(T,x){let{colorSpace:k,format:ce,type:ie}=T;if(T.isCompressedTexture===!0||T.isVideoTexture===!0)return x;if(k!==mr&&k!==nn)if(at.getTransfer(k)===xt){if(ce!==gi||ie!==Zt)Se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Oe("WebGLTextures: Unsupported texture color space:",k);return x}function fi(T){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement)c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height;else if(typeof VideoFrame<"u"&&T instanceof VideoFrame)c.width=T.displayWidth,c.height=T.displayHeight;else c.width=T.width,c.height=T.height;return c}this.allocateTextureUnit=se,this.resetTextureUnits=oe,this.getTextureUnits=Fe,this.setTextureUnits=De,this.setTexture2D=ke,this.setTexture2DArray=Ze,this.setTexture3D=Je,this.setTextureCube=ge,this.rebindTextures=Ui,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Oi,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=Gt,this.useMultisampledRTT=wt,this.dispose=Y}function gc(e,t){function i(n,r=nn){let s,o=at.getTransfer(r);if(n===Zt)return e.UNSIGNED_BYTE;if(n===qr)return e.UNSIGNED_SHORT_4_4_4_4;if(n===Yr)return e.UNSIGNED_SHORT_5_5_5_1;if(n===la)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===ca)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===oa)return e.BYTE;if(n===aa)return e.SHORT;if(n===Nn)return e.UNSIGNED_SHORT;if(n===Xr)return e.INT;if(n===ii)return e.UNSIGNED_INT;if(n===Jt)return e.FLOAT;if(n===mi)return e.HALF_FLOAT;if(n===ha)return e.ALPHA;if(n===ua)return e.RGB;if(n===gi)return e.RGBA;if(n===zi)return e.DEPTH_COMPONENT;if(n===Xi)return e.DEPTH_STENCIL;if(n===Zr)return e.RED;if(n===ur)return e.RED_INTEGER;if(n===qi)return e.RG;if(n===Jr)return e.RG_INTEGER;if(n===Kr)return e.RGBA_INTEGER;if(n===$r||n===Qr||n===jr||n===es)if(o===xt)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===$r)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===es)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===$r)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===es)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xs||n===qs||n===Ys||n===Zs)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Xs)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qs)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ys)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zs)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Js||n===Ks||n===$s||n===Qs||n===js||n===fr||n===eo)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Js||n===Ks)return o===xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===$s)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Qs)return s.COMPRESSED_R11_EAC;if(n===js)return s.COMPRESSED_SIGNED_R11_EAC;if(n===fr)return s.COMPRESSED_RG11_EAC;if(n===eo)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===to||n===io||n===no||n===ro||n===so||n===oo||n===ao||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===to)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===io)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===no)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ro)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===so)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oo)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ao)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lo)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===co)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ho)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uo)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fo)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===po)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mo)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===go||n===xo||n===_o)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===go)return o===xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_o)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vo||n===yo||n===dr||n===Mo)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===vo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===yo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dr)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(n===fn)return e.UNSIGNED_INT_24_8;return e[n]!==void 0?e[n]:null}return{convert:i}}var Y0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z0=`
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

}`;class xc{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ys(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=i}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,i=new oi({vertexShader:Y0,fragmentShader:Z0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new on(20,20),i)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _c extends ni{constructor(e,t){super();let i=this,n=null,r=1,s=null,o="local-floor",a=1,l=null,c=null,f=null,p=null,h=null,g=null,v=typeof XRWebGLBinding<"u",S=new xc,u={},d=t.getContextAttributes(),b=null,w=null,A=[],E=[],P=new me,m=null,y=null,U=new Ht;U.viewport=new Mt;let W=new Ht;W.viewport=new Mt;let G=[U,W],J=new sl,V=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let fe=A[se];if(fe===void 0)fe=new ls,A[se]=fe;return fe.getTargetRaySpace()},this.getControllerGrip=function(se){let fe=A[se];if(fe===void 0)fe=new ls,A[se]=fe;return fe.getGripSpace()},this.getHand=function(se){let fe=A[se];if(fe===void 0)fe=new ls,A[se]=fe;return fe.getHandSpace()};function Y(se){let fe=E.indexOf(se.inputSource);if(fe===-1)return;let ke=A[fe];if(ke!==void 0)ke.update(se.inputSource,se.frame,l||s),ke.dispatchEvent({type:se.type,data:se.inputSource})}function re(){n.removeEventListener("select",Y),n.removeEventListener("selectstart",Y),n.removeEventListener("selectend",Y),n.removeEventListener("squeeze",Y),n.removeEventListener("squeezestart",Y),n.removeEventListener("squeezeend",Y),n.removeEventListener("end",re),n.removeEventListener("inputsourceschange",H);for(let se=0;se<A.length;se++){let fe=E[se];if(fe===null)continue;E[se]=null,A[se].disconnect(fe)}V=null,L=null,S.reset();for(let se in u)delete u[se];if(e.setRenderTarget(b),h=null,p=null,f=null,n=null,w=null,De.stop(),i.isPresenting=!1,e.setPixelRatio(m),e.setSize(P.width,P.height,!1),y!==null){let se=y.camera;se.fov=y.fov,se.zoom=y.zoom,se.updateProjectionMatrix(),y=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(se){if(r=se,i.isPresenting===!0)Se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){if(o=se,i.isPresenting===!0)Se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(se){l=se},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){if(f===null&&v)f=new XRWebGLBinding(n,t);return f},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(se){if(n=se,n!==null){if(b=e.getRenderTarget(),n.addEventListener("select",Y),n.addEventListener("selectstart",Y),n.addEventListener("selectend",Y),n.addEventListener("squeeze",Y),n.addEventListener("squeezestart",Y),n.addEventListener("squeezeend",Y),n.addEventListener("end",re),n.addEventListener("inputsourceschange",H),d.xrCompatible!==!0)await t.makeXRCompatible();if(m=e.getPixelRatio(),e.getSize(P),!(v&&("createProjectionLayer"in XRWebGLBinding.prototype))){let ke={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(n,t,ke),n.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),w=new ri(h.framebufferWidth,h.framebufferHeight,{format:gi,type:Zt,colorSpace:e.outputColorSpace,stencilBuffer:d.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ke=null,Ze=null,Je=null;if(d.depth)Je=d.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ke=d.stencil?Xi:zi,Ze=d.stencil?fn:ii;let ge={colorFormat:t.RGBA8,depthFormat:Je,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(ge),n.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),w=new ri(p.textureWidth,p.textureHeight,{format:gi,type:Zt,depthTexture:new Ki(p.textureWidth,p.textureHeight,Ze,void 0,void 0,void 0,void 0,void 0,void 0,ke),stencilBuffer:d.stencil,colorSpace:e.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(a),l=null,s=await n.requestReferenceSpace(o),De.setContext(n),De.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function H(se){for(let fe=0;fe<se.removed.length;fe++){let ke=se.removed[fe],Ze=E.indexOf(ke);if(Ze>=0)E[Ze]=null,A[Ze].disconnect(ke)}for(let fe=0;fe<se.added.length;fe++){let ke=se.added[fe],Ze=E.indexOf(ke);if(Ze===-1){for(let ge=0;ge<A.length;ge++)if(ge>=E.length){E.push(ke),Ze=ge;break}else if(E[ge]===null){E[ge]=ke,Ze=ge;break}if(Ze===-1)break}let Je=A[Ze];if(Je)Je.connect(ke)}}function ae(se,fe){if(fe===null)se.matrixWorld.copy(se.matrix);else se.matrixWorld.multiplyMatrices(fe.matrixWorld,se.matrix);se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(n===null)return;let{near:fe,far:ke}=se;if(S.texture!==null){if(S.depthNear>0)fe=S.depthNear;if(S.depthFar>0)ke=S.depthFar}if(J.near=W.near=U.near=fe,J.far=W.far=U.far=ke,V!==J.near||L!==J.far)n.updateRenderState({depthNear:J.near,depthFar:J.far}),V=J.near,L=J.far;J.layers.mask=se.layers.mask|6,U.layers.mask=J.layers.mask&-5,W.layers.mask=J.layers.mask&-3;let Ze=se.parent,Je=J.cameras;ae(J,Ze);for(let ge=0;ge<Je.length;ge++)ae(Je[ge],Ze);if(J.projectionMatrix.copy(U.projectionMatrix),J.projectionMatrixInverse.copy(U.projectionMatrixInverse),y===null&&se.isPerspectiveCamera)y={camera:se,fov:se.fov,zoom:se.zoom};K(se,J,Ze)};function K(se,fe,ke){if(ke===null)se.matrix.copy(fe.matrixWorld);else se.matrix.copy(ke.matrixWorld),se.matrix.invert(),se.matrix.multiply(fe.matrixWorld);if(se.matrix.decompose(se.position,se.quaternion,se.scale),se.updateMatrixWorld(!0),se.projectionMatrix.copy(fe.projectionMatrix),se.projectionMatrixInverse.copy(fe.projectionMatrixInverse),se.isPerspectiveCamera)se.fov=_r*2*Math.atan(1/se.projectionMatrix.elements[5]),se.zoom=1}this.getCamera=function(){return J},this.getFoveation=function(){if(p===null&&h===null)return;return a},this.setFoveation=function(se){if(a=se,p!==null)p.fixedFoveation=se;if(h!==null&&h.fixedFoveation!==void 0)h.fixedFoveation=se},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(J)},this.getCameraTexture=function(se){return u[se]};let oe=null;function Fe(se,fe){if(c=fe.getViewerPose(l||s),g=fe,c!==null){let ke=c.views;if(h!==null)e.setRenderTargetFramebuffer(w,h.framebuffer),e.setRenderTarget(w);let Ze=!1;if(ke.length!==J.cameras.length)J.cameras.length=0,Ze=!0;for(let ct=0;ct<ke.length;ct++){let ot=ke[ct],St=null;if(h!==null)St=h.getViewport(ot);else{let Ft=f.getViewSubImage(p,ot);if(St=Ft.viewport,ct===0)e.setRenderTargetTextures(w,Ft.colorTexture,Ft.depthStencilTexture),e.setRenderTarget(w)}let _t=G[ct];if(_t===void 0)_t=new Ht,_t.layers.enable(ct),_t.viewport=new Mt,G[ct]=_t;if(_t.matrix.fromArray(ot.transform.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.projectionMatrix.fromArray(ot.projectionMatrix),_t.projectionMatrixInverse.copy(_t.projectionMatrix).invert(),_t.viewport.set(St.x,St.y,St.width,St.height),ct===0)J.matrix.copy(_t.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale);if(Ze===!0)J.cameras.push(_t)}let Je=n.enabledFeatures;if(Je&&Je.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let ct=f.getDepthInformation(ke[0]);if(ct&&ct.isValid&&ct.texture)S.init(ct,n.renderState)}if(Je&&Je.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let ct=0;ct<ke.length;ct++){let ot=ke[ct].camera;if(ot){let St=u[ot];if(!St)St=new ys,u[ot]=St;let _t=f.getCameraImage(ot);St.sourceTexture=_t}}}}for(let ke=0;ke<A.length;ke++){let Ze=E[ke],Je=A[ke];if(Ze!==null&&Je!==void 0)Je.update(Ze,fe,l||s)}if(oe)oe(se,fe);if(fe.detectedPlanes)i.dispatchEvent({type:"planesdetected",data:fe});g=null}let De=new ol;De.setAnimationLoop(Fe),this.setAnimationLoop=function(se){oe=se},this.dispose=function(){}}}var J0=new $e,Dp=new qe;Dp.set(-1,0,0,0,1,0,0,0,1);function Np(e,t){function i(u,d){if(u.matrixAutoUpdate===!0)u.updateMatrix();d.value.copy(u.matrix)}function n(u,d){if(d.color.getRGB(u.fogColor.value,Za(e)),d.isFog)u.fogNear.value=d.near,u.fogFar.value=d.far;else if(d.isFogExp2)u.fogDensity.value=d.density}function r(u,d,b,w,A){if(d.isNodeMaterial)d.uniformsNeedUpdate=!1;else if(d.isMeshBasicMaterial)s(u,d);else if(d.isMeshLambertMaterial){if(s(u,d),d.envMap)u.envMapIntensity.value=d.envMapIntensity}else if(d.isMeshToonMaterial)s(u,d),p(u,d);else if(d.isMeshPhongMaterial){if(s(u,d),f(u,d),d.envMap)u.envMapIntensity.value=d.envMapIntensity}else if(d.isMeshStandardMaterial){if(s(u,d),h(u,d),d.isMeshPhysicalMaterial)g(u,d,A)}else if(d.isMeshMatcapMaterial)s(u,d),v(u,d);else if(d.isMeshDepthMaterial)s(u,d);else if(d.isMeshDistanceMaterial)s(u,d),S(u,d);else if(d.isMeshNormalMaterial)s(u,d);else if(d.isLineBasicMaterial){if(o(u,d),d.isLineDashedMaterial)a(u,d)}else if(d.isPointsMaterial)l(u,d,b,w);else if(d.isSpriteMaterial)c(u,d);else if(d.isShadowMaterial)u.color.value.copy(d.color),u.opacity.value=d.opacity;else if(d.isShaderMaterial)d.uniformsNeedUpdate=!1}function s(u,d){if(u.opacity.value=d.opacity,d.color)u.diffuse.value.copy(d.color);if(d.emissive)u.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity);if(d.map)u.map.value=d.map,i(d.map,u.mapTransform);if(d.alphaMap)u.alphaMap.value=d.alphaMap,i(d.alphaMap,u.alphaMapTransform);if(d.bumpMap){if(u.bumpMap.value=d.bumpMap,i(d.bumpMap,u.bumpMapTransform),u.bumpScale.value=d.bumpScale,d.side===Lt)u.bumpScale.value*=-1}if(d.normalMap){if(u.normalMap.value=d.normalMap,i(d.normalMap,u.normalMapTransform),u.normalScale.value.copy(d.normalScale),d.side===Lt)u.normalScale.value.negate()}if(d.displacementMap)u.displacementMap.value=d.displacementMap,i(d.displacementMap,u.displacementMapTransform),u.displacementScale.value=d.displacementScale,u.displacementBias.value=d.displacementBias;if(d.emissiveMap)u.emissiveMap.value=d.emissiveMap,i(d.emissiveMap,u.emissiveMapTransform);if(d.specularMap)u.specularMap.value=d.specularMap,i(d.specularMap,u.specularMapTransform);if(d.alphaTest>0)u.alphaTest.value=d.alphaTest;let b=t.get(d),{envMap:w,envMapRotation:A}=b;if(w){if(u.envMap.value=w,u.envMapRotation.value.setFromMatrix4(J0.makeRotationFromEuler(A)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1)u.envMapRotation.value.premultiply(Dp);u.reflectivity.value=d.reflectivity,u.ior.value=d.ior,u.refractionRatio.value=d.refractionRatio}if(d.lightMap)u.lightMap.value=d.lightMap,u.lightMapIntensity.value=d.lightMapIntensity,i(d.lightMap,u.lightMapTransform);if(d.aoMap)u.aoMap.value=d.aoMap,u.aoMapIntensity.value=d.aoMapIntensity,i(d.aoMap,u.aoMapTransform)}function o(u,d){if(u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,d.map)u.map.value=d.map,i(d.map,u.mapTransform)}function a(u,d){u.dashSize.value=d.dashSize,u.totalSize.value=d.dashSize+d.gapSize,u.scale.value=d.scale}function l(u,d,b,w){if(u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.size.value=d.size*b,u.scale.value=w*0.5,d.map)u.map.value=d.map,i(d.map,u.uvTransform);if(d.alphaMap)u.alphaMap.value=d.alphaMap,i(d.alphaMap,u.alphaMapTransform);if(d.alphaTest>0)u.alphaTest.value=d.alphaTest}function c(u,d){if(u.diffuse.value.copy(d.color),u.opacity.value=d.opacity,u.rotation.value=d.rotation,d.map)u.map.value=d.map,i(d.map,u.mapTransform);if(d.alphaMap)u.alphaMap.value=d.alphaMap,i(d.alphaMap,u.alphaMapTransform);if(d.alphaTest>0)u.alphaTest.value=d.alphaTest}function f(u,d){u.specular.value.copy(d.specular),u.shininess.value=Math.max(d.shininess,0.0001)}function p(u,d){if(d.gradientMap)u.gradientMap.value=d.gradientMap}function h(u,d){if(u.metalness.value=d.metalness,d.metalnessMap)u.metalnessMap.value=d.metalnessMap,i(d.metalnessMap,u.metalnessMapTransform);if(u.roughness.value=d.roughness,d.roughnessMap)u.roughnessMap.value=d.roughnessMap,i(d.roughnessMap,u.roughnessMapTransform);if(d.envMap)u.envMapIntensity.value=d.envMapIntensity}function g(u,d,b){if(u.ior.value=d.ior,d.diffuseRoughness>0){if(u.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap)u.diffuseRoughnessMap.value=d.diffuseRoughnessMap,i(d.diffuseRoughnessMap,u.diffuseRoughnessMapTransform)}if(d.sheen>0){if(u.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),u.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap)u.sheenColorMap.value=d.sheenColorMap,i(d.sheenColorMap,u.sheenColorMapTransform);if(d.sheenRoughnessMap)u.sheenRoughnessMap.value=d.sheenRoughnessMap,i(d.sheenRoughnessMap,u.sheenRoughnessMapTransform)}if(d.clearcoat>0){if(u.clearcoat.value=d.clearcoat,u.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap)u.clearcoatMap.value=d.clearcoatMap,i(d.clearcoatMap,u.clearcoatMapTransform);if(d.clearcoatRoughnessMap)u.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,i(d.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform);if(d.clearcoatNormalMap){if(u.clearcoatNormalMap.value=d.clearcoatNormalMap,i(d.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Lt)u.clearcoatNormalScale.value.negate()}}if(d.dispersion>0)u.dispersion.value=d.dispersion;if(d.retroreflectivity>0)u.retroreflectivity.value=d.retroreflectivity;if(d.iridescence>0){if(u.iridescence.value=d.iridescence,u.iridescenceIOR.value=d.iridescenceIOR,u.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap)u.iridescenceMap.value=d.iridescenceMap,i(d.iridescenceMap,u.iridescenceMapTransform);if(d.iridescenceThicknessMap)u.iridescenceThicknessMap.value=d.iridescenceThicknessMap,i(d.iridescenceThicknessMap,u.iridescenceThicknessMapTransform)}if(d.transmission>0){if(u.transmission.value=d.transmission,u.transmissionSamplerMap.value=b.texture,u.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap)u.transmissionMap.value=d.transmissionMap,i(d.transmissionMap,u.transmissionMapTransform);if(u.thickness.value=d.thickness,d.thicknessMap)u.thicknessMap.value=d.thicknessMap,i(d.thicknessMap,u.thicknessMapTransform);u.attenuationDistance.value=d.attenuationDistance,u.attenuationColor.value.copy(d.attenuationColor)}if(d.anisotropy>0){if(u.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap)u.anisotropyMap.value=d.anisotropyMap,i(d.anisotropyMap,u.anisotropyMapTransform)}if(u.specularIntensity.value=d.specularIntensity,u.specularColor.value.copy(d.specularColor),d.specularColorMap)u.specularColorMap.value=d.specularColorMap,i(d.specularColorMap,u.specularColorMapTransform);if(d.specularIntensityMap)u.specularIntensityMap.value=d.specularIntensityMap,i(d.specularIntensityMap,u.specularIntensityMapTransform)}function v(u,d){if(d.matcap)u.matcap.value=d.matcap}function S(u,d){let b=t.get(d).light;u.referencePosition.value.setFromMatrixPosition(b.matrixWorld),u.nearDistance.value=b.shadow.camera.near,u.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Fp(e,t,i,n){let r={},s={};function o(b,w){let A=w.program;n.uniformBlockBinding(b,A,r[b.id])}function a(b,w){let A=r[b.id];if(A===void 0)v(b),A=l(b),r[b.id]=A,b.addEventListener("dispose",u);let E=w.program;n.updateUBOMapping(b,E);let P=t.render.frame;if(s[b.id]!==P)c(b),s[b.id]=P}function l(b){let w=e.createBuffer(),{__size:A,usage:E}=b;return e.bindBuffer(e.UNIFORM_BUFFER,w),e.bufferData(e.UNIFORM_BUFFER,A,E),e.bindBuffer(e.UNIFORM_BUFFER,null),w}function c(b){let w=r[b.id],{uniforms:A,__cache:E}=b;e.bindBuffer(e.UNIFORM_BUFFER,w);for(let P=0,m=A.length;P<m;P++){let y=A[P];if(Array.isArray(y))for(let U=0,W=y.length;U<W;U++)f(y[U],P,U,E);else f(y,P,0,E)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(b,w,A,E){if(h(b,w,A,E)===!0){let{__offset:P,value:m}=b;if(Array.isArray(m)){let y=0;for(let U=0;U<m.length;U++){let W=m[U],G=S(W,!0);p(W,b.__data,y),y+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else p(m,b.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,P,b.__data)}}function p(b,w,A){if(typeof b==="number"||typeof b==="boolean")w[A]=b;else if(b.isMatrix3)w[A]=b.elements[0],w[A+1]=b.elements[1],w[A+2]=b.elements[2],w[A+3]=0,w[A+4]=b.elements[3],w[A+5]=b.elements[4],w[A+6]=b.elements[5],w[A+7]=0,w[A+8]=b.elements[6],w[A+9]=b.elements[7],w[A+10]=b.elements[8],w[A+11]=0;else if(ArrayBuffer.isView(b))w.set(b.subarray(0,w.length-A),A);else b.toArray(w,A)}function h(b,w,A,E){let P=b.value,m=w+"_"+A;if(Array.isArray(P)){if(E[m]===void 0)E[m]=[];let y=E[m],U=!1;for(let W=0;W<P.length;W++)if(g(P[W],y,W)===!0)U=!0;return U}return g(P,E,m)}function g(b,w,A){if(w[A]===void 0){if(typeof b==="number"||typeof b==="boolean")w[A]=b;else if(ArrayBuffer.isView(b))w[A]=b.slice();else w[A]=b.clone();return!0}else{let E=w[A];if(typeof b==="number"||typeof b==="boolean"){if(E!==b)return w[A]=b,!0}else if(ArrayBuffer.isView(b))return!0;else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function v(b){let w=b.uniforms,A=0,E=16;for(let m=0,y=w.length;m<y;m++){let U=Array.isArray(w[m])?w[m]:[w[m]];for(let W=0,G=U.length;W<G;W++){let J=U[W],V=Array.isArray(J.value)?J.value:[J.value],L=Array.isArray(w[m])||Array.isArray(J.value),Y=A;for(let H=0,ae=V.length;H<ae;H++){let K=V[H],oe=S(K,L),Fe=A%E,De=Fe%oe.boundary,se=Fe+De;if(A+=De,se!==0&&E-se<oe.storage)A+=E-se;if(H===0)Y=A;A+=oe.storage}let re=J.type==="int"?Int32Array:J.type==="uint"?Uint32Array:Float32Array;J.__data=new re((A-Y)/Float32Array.BYTES_PER_ELEMENT),J.__offset=Y}}let P=A%E;if(P>0)A+=E-P;return b.__size=A,b.__cache={},this}function S(b,w){let A={boundary:0,storage:0};if(typeof b==="number"||typeof b==="boolean")A.boundary=4,A.storage=4;else if(b.isVector2)A.boundary=8,A.storage=8;else if(b.isVector3||b.isColor)A.boundary=16,A.storage=12;else if(b.isVector4)A.boundary=16,A.storage=16;else if(b.isMatrix3)A.boundary=16,A.storage=48;else if(b.isMatrix4)A.boundary=16,A.storage=64;else if(b.isTexture)Se("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(b))A.boundary=16,A.storage=b.byteLength;else Se("WebGLRenderer: Unsupported uniform value type.",b);if(w===!0)A.boundary=16,A.storage=Math.ceil(A.storage/16)*16;return A}function u(b){let w=b.target;w.removeEventListener("dispose",u),e.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function d(){for(let b in r)e.deleteBuffer(r[b]);r={},s={}}return{bind:o,update:a,dispose:d}}var K0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),In=null;function Up(){if(In===null)In=new En(K0,16,16,qi,mi),In.name="DFG_LUT",In.minFilter=Ot,In.magFilter=Ot,In.wrapS=yi,In.wrapT=yi,In.generateMipmaps=!1,In.needsUpdate=!0;return In}class ul{constructor(e={}){let{canvas:t=Al(),context:i=null,depth:n=!0,stencil:r=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:h=Zt}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=s;let v=h,S=new Set([Kr,Jr,ur]),u=new Set([Zt,ii,Nn,fn,qr,Yr]),d=new Uint32Array(4),b=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,E=null,P=[],m=[],y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,W=!1,G=null,J=null,V=null,L=null;this._outputColorSpace=xi;let Y=0,re=0,H=null,ae=-1,K=null,oe=new Mt,Fe=new Mt,De=null,se=new ye(0),fe=0,{width:ke,height:Ze}=t,Je=1,ge=null,ft=null,ct=new Mt(0,0,ke,Ze),ot=new Mt(0,0,ke,Ze),St=!1,_t=new sn,Ft=new xs,zt=!1,Pt=!1,Si=new $e,Gt=new C,$t=new Mt,ui={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function Ui(){return H===null?Je:1}let F=i;function Oi(_,D){return t.getContext(_,D)}let gt,Dt,be,wt,je,rt,fi,T,x,k,ce,ie,pe,_e,Z,ee,ue,He,R,Q,te,le,Ee;try{let _={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Ns}`);if(t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",We,!1),F===null){if(F=Oi("webgl2",_),F===null)if(Oi("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Re()}catch(_){throw t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",We,!1),Oe("WebGLRenderer: "+_.message),_}function Re(){if(gt=new Hd(F),gt.init(),te=new gc(F,gt),Dt=new Nd(F,gt,e,te),be=new Pp(F,gt),Dt.reversedDepthBuffer&&p)be.buffers.depth.setReversed(!0);J=F.createFramebuffer(),V=F.createFramebuffer(),L=F.createFramebuffer(),wt=new qd(F),je=new yp,rt=new Lp(F,gt,be,je,Dt,te,wt),fi=new Vd(U),T=new Jh(F),le=new Ld(F,T),x=new Wd(F,T,wt,le),k=new Zd(F,x,T,le,wt),He=new Yd(F,Dt,rt),Z=new Fd(je),ce=new vp(U,fi,gt,Dt,le,Z),ie=new Np(U,je),pe=new bp,_e=new wp(gt),ue=new Pd(U,fi,be,k,g,a),ee=new Ip(U,k,Dt),Ee=new Fp(F,wt,Dt,be),R=new Dd(F,gt,wt),Q=new Xd(F,gt,wt),wt.programs=ce.programs,U.capabilities=Dt,U.extensions=gt,U.properties=je,U.renderLists=pe,U.shadowMap=ee,U.state=be,U.info=wt}if(v!==Zt)y=new Jd(v,t.width,t.height,o,n,r);let Pe=new _c(U,F);this.xr=Pe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let _=gt.get("WEBGL_lose_context");if(_)_.loseContext()},this.forceContextRestore=function(){let _=gt.get("WEBGL_lose_context");if(_)_.restoreContext()},this.getPixelRatio=function(){return Je},this.setPixelRatio=function(_){if(_===void 0)return;Je=_,this.setSize(ke,Ze,!1)},this.getSize=function(_){return _.set(ke,Ze)},this.setSize=function(_,D,q=!0){if(Pe.isPresenting){Se("WebGLRenderer: Can't change size while VR device is presenting.");return}if(ke=_,Ze=D,t.width=Math.floor(_*Je),t.height=Math.floor(D*Je),q===!0)t.style.width=_+"px",t.style.height=D+"px";if(y!==null)y.setSize(t.width,t.height);this.setViewport(0,0,_,D)},this.getDrawingBufferSize=function(_){return _.set(ke*Je,Ze*Je).floor()},this.setDrawingBufferSize=function(_,D,q){ke=_,Ze=D,Je=q,t.width=Math.floor(_*q),t.height=Math.floor(D*q),this.setViewport(0,0,_,D)},this.setEffects=function(_){if(v===Zt){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let D=0;D<_.length;D++)if(_[D].isOutputPass===!0){Se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(oe)},this.getViewport=function(_){return _.copy(ct)},this.setViewport=function(_,D,q,z){if(_.isVector4)ct.set(_.x,_.y,_.z,_.w);else ct.set(_,D,q,z);be.viewport(oe.copy(ct).multiplyScalar(Ui()).round())},this.getScissor=function(_){return _.copy(ot)},this.setScissor=function(_,D,q,z){if(_.isVector4)ot.set(_.x,_.y,_.z,_.w);else ot.set(_,D,q,z);be.scissor(Fe.copy(ot).multiplyScalar(Ui()).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(_){be.setScissorTest(St=_)},this.setOpaqueSort=function(_){ge=_},this.setTransparentSort=function(_){ft=_},this.getClearColor=function(_){return _.copy(ue.getClearColor())},this.setClearColor=function(){ue.setClearColor(...arguments)},this.getClearAlpha=function(){return ue.getClearAlpha()},this.setClearAlpha=function(){ue.setClearAlpha(...arguments)},this.clear=function(_=!0,D=!0,q=!0){let z=0;if(_){let N=!1;if(H!==null){let ve=H.texture.format;N=S.has(ve)}if(N){let ve=H.texture.type,Be=u.has(ve),de=ue.getClearColor(),Ie=ue.getClearAlpha(),{r:Xe,g:Ye,b:dt}=de;if(Be)d[0]=Xe,d[1]=Ye,d[2]=dt,d[3]=Ie,F.clearBufferuiv(F.COLOR,0,d);else b[0]=Xe,b[1]=Ye,b[2]=dt,b[3]=Ie,F.clearBufferiv(F.COLOR,0,b)}else z|=F.COLOR_BUFFER_BIT}if(D)z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(q)z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(z!==0)F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),G=_},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",We,!1),ue.dispose(),pe.dispose(),_e.dispose(),rt.dispose(),je.dispose(),fi.dispose(),k.dispose(),x.dispose(),le.dispose(),Ee.dispose(),ce.dispose(),Pe.dispose(),Pe.removeEventListener("sessionstart",Rs),Pe.removeEventListener("sessionend",Yo),Pn.stop()};function xe(_){_.preventDefault(),So("WebGLRenderer: Context Lost."),W=!0}function et(){So("WebGLRenderer: Context Restored."),W=!1;let _=wt.autoReset,D=ee.enabled,q=ee.autoUpdate,z=ee.needsUpdate,N=ee.type;Re(),wt.autoReset=_,ee.enabled=D,ee.autoUpdate=q,ee.needsUpdate=z,ee.type=N}function We(_){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Ae(_){let D=_.target;D.removeEventListener("dispose",Ae),ht(D)}function ht(_){Qt(_),je.remove(_)}function Qt(_){let D=je.get(_).programs;if(D!==void 0){if(D.forEach(function(q){ce.releaseProgram(q)}),_.isShaderMaterial)ce.releaseShaderCache(_)}}this.renderBufferDirect=function(_,D,q,z,N,ve){if(D===null)D=ui;let Be=N.isMesh&&N.matrixWorld.determinantAffine()<0,de=cn(_,D,q,z,N);be.setMaterial(z,Be);let Ie=q.index,Xe=1;if(z.wireframe===!0){if(Ie=x.getWireframeAttribute(q),Ie===void 0)return;Xe=2}let Ye=q.drawRange,dt=q.attributes.position,ze=Ye.start*Xe,pt=(Ye.start+Ye.count)*Xe;if(ve!==null)ze=Math.max(ze,ve.start*Xe),pt=Math.min(pt,(ve.start+ve.count)*Xe);if(Ie!==null)ze=Math.max(ze,0),pt=Math.min(pt,Ie.count);else if(dt!==void 0&&dt!==null)ze=Math.max(ze,0),pt=Math.min(pt,dt.count);let Ut=pt-ze;if(Ut<0||Ut===1/0)return;le.setup(N,z,de,q,Ie);let Ct,Et=R;if(Ie!==null)Ct=T.get(Ie),Et=Q,Et.setIndex(Ct);if(N.isMesh)if(z.wireframe===!0)be.setLineWidth(z.wireframeLinewidth*Ui()),Et.setMode(F.LINES);else Et.setMode(F.TRIANGLES);else if(N.isLine){let di=z.linewidth;if(di===void 0)di=1;if(be.setLineWidth(di*Ui()),N.isLineSegments)Et.setMode(F.LINES);else if(N.isLineLoop)Et.setMode(F.LINE_LOOP);else Et.setMode(F.LINE_STRIP)}else if(N.isPoints)Et.setMode(F.POINTS);else if(N.isSprite)Et.setMode(F.TRIANGLES);if(N.isBatchedMesh)if(!gt.get("WEBGL_multi_draw")){let{_multiDrawStarts:di,_multiDrawCounts:Ge,_multiDrawCount:pi}=N,vt=Ie?T.get(Ie).bytesPerElement:1,hn=je.get(z).currentProgram.getUniforms();for(let jt=0;jt<pi;jt++)hn.setValue(F,"_gl_DrawID",jt),Et.render(di[jt]/vt,Ge[jt])}else Et.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else if(N.isInstancedMesh)Et.renderInstances(ze,Ut,N.count);else if(q.isInstancedBufferGeometry){let di=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ge=Math.min(q.instanceCount,di);Et.renderInstances(ze,Ut,Ge)}else Et.render(ze,Ut)};function ln(_,D,q,z){if(G!==null&&_.isNodeMaterial)G.setObject(z,_);if(zt===!0)Z.setState(_,q,!1);if(_.transparent===!0&&_.side===Ai&&_.forceSinglePass===!1)_.side=Lt,_.needsUpdate=!0,Xn(_,D,z),_.side=Bi,_.needsUpdate=!0,Xn(_,D,z),_.side=Ai;else Xn(_,D,z)}this.compile=function(_,D,q=null){if(q===null)q=_;if(G!==null)G.renderStart(_,D,q);if(E=_e.get(q),E.init(D),m.push(E),q.traverseVisible(function(N){if(N.isLight&&N.layers.test(D.layers)){if(E.pushLight(N),N.castShadow)E.pushShadow(N)}}),_!==q)_.traverseVisible(function(N){if(N.isLight&&N.layers.test(D.layers)){if(E.pushLight(N),N.castShadow)E.pushShadow(N)}});if(E.setupLights(),G!==null)G.updateLights(E.state.lightsArray);if(Pt=this.localClippingEnabled,zt=Z.init(this.clippingPlanes,Pt),zt===!0)Z.setGlobalState(this.clippingPlanes,D);if(G!==null)ee.render(E.state.shadowsArray,q,D);let z=new Set;if(_.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ve=N.material;if(ve)if(Array.isArray(ve))for(let Be=0;Be<ve.length;Be++){let de=ve[Be];ln(de,q,D,N),z.add(de)}else ln(ve,q,D,N),z.add(ve)}),E=m.pop(),G!==null)G.renderEnd();return z},this.compileAsync=function(_,D,q=null){let z=this.compile(_,D,q);return new Promise((N)=>{function ve(){if(z.forEach(function(Be){let Ie=je.get(Be).currentProgram;if(Ie===void 0||Ie.isReady())z.delete(Be)}),z.size===0){N(_);return}setTimeout(ve,10)}if(gt.get("KHR_parallel_shader_compile")!==null)ve();else setTimeout(ve,10)})};let Es=null;function qo(_){if(Es)Es(_)}function Rs(){Pn.stop()}function Yo(){Pn.start()}let Pn=new ol;if(Pn.setAnimationLoop(qo),typeof self<"u")Pn.setContext(self);this.setAnimationLoop=function(_){Es=_,Pe.setAnimationLoop(_),_===null?Pn.stop():Pn.start()},Pe.addEventListener("sessionstart",Rs),Pe.addEventListener("sessionend",Yo),this.render=function(_,D){if(D!==void 0&&D.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;if(G!==null)G.renderStart(_,D);let q=Pe.enabled===!0&&Pe.isPresenting===!0,z=y!==null&&(H===null||q)&&y.begin(U,H);if(_.matrixWorldAutoUpdate===!0)_.updateMatrixWorld();if(D.parent===null&&D.matrixWorldAutoUpdate===!0)D.updateMatrixWorld();if(Pe.enabled===!0&&Pe.isPresenting===!0&&(y===null||y.isCompositing()===!1)){if(Pe.cameraAutoUpdate===!0)Pe.updateCamera(D);D=Pe.getCamera()}if(_.isScene===!0)_.onBeforeRender(U,_,D,H);if(E=_e.get(_,m.length),E.init(D),E.state.textureUnits=rt.getTextureUnits(),m.push(E),Si.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera)Ft.setFromArrayCamera(D);else _t.setFromProjectionMatrix(Si,_i,D.reversedDepth);if(Pt=this.localClippingEnabled,zt=Z.init(this.clippingPlanes,Pt),A=pe.get(_,P.length),A.init(),P.push(A),this.info.render.frame++,Pe.enabled===!0&&Pe.isPresenting===!0){let Be=U.xr.getDepthSensingMesh();if(Be!==null)Ur(Be,D,-1/0,U.sortObjects)}if(Ur(_,D,0,U.sortObjects),A.finish(),G!==null)G.updateLights(E.state.lightsArray);if(U.sortObjects===!0)A.sort(ge,ft);if(kt=Pe.enabled===!1||Pe.isPresenting===!1||Pe.hasDepthSensing()===!1,kt)ue.addToRenderList(A,_);if(this.info.autoReset===!0)this.info.reset();if(zt===!0)Z.beginShadows();let N=E.state.shadowsArray;if(ee.render(N,_,D),zt===!0)Z.endShadows();if((z&&y.hasRenderPass())===!1){let Be=A.opaque,de=A.transmissive;if(E.setupLights(),D.isArrayCamera){let Ie=D.cameras;if(de.length>0)for(let Xe=0,Ye=Ie.length;Xe<Ye;Xe++){let dt=Ie[Xe];Cs(Be,de,_,dt)}if(kt)ue.render(_);for(let Xe=0,Ye=Ie.length;Xe<Ye;Xe++){let dt=Ie[Xe];bi(A,_,dt,dt.viewport)}}else{if(de.length>0)Cs(Be,de,_,D);if(kt)ue.render(_);bi(A,_,D)}}if(H!==null&&re===0)rt.updateMultisampleRenderTarget(H),rt.updateRenderTargetMipmap(H);if(z)y.end(U);if(_.isScene===!0)_.onAfterRender(U,_,D);if(le.resetDefaultState(),ae=-1,K=null,m.pop(),m.length>0){if(E=m[m.length-1],rt.setTextureUnits(E.state.textureUnits),zt===!0)Z.setGlobalState(U.clippingPlanes,E.state.camera)}else E=null;if(P.pop(),P.length>0)A=P[P.length-1];else A=null;if(G!==null)G.renderEnd()};function Ur(_,D,q,z){if(_.visible===!1)return;if(_.layers.test(D.layers)){if(_.isGroup)q=_.renderOrder;else if(_.isLOD){if(_.autoUpdate===!0)_.update(D)}else if(_.isLight){if(E.pushLight(_),_.castShadow)E.pushShadow(_)}else if(_.isSprite){let Be=D.isArrayCamera?Ft:_t;if(!_.frustumCulled||_.intersectsFrustum(Be)){if(z)$t.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Si);let de=k.update(_),Ie=_.material;if(Ie.visible)A.push(_,de,Ie,q,$t.z,null,D)}}else if(_.isMesh||_.isLine||_.isPoints){let Be=D.isArrayCamera?Ft:_t;if(!_.frustumCulled||_.intersectsFrustum(Be)){let de=k.update(_),Ie=_.material;if(z){if(_.boundingSphere!==void 0){if(_.boundingSphere===null)_.computeBoundingSphere();$t.copy(_.boundingSphere.center)}else{if(de.boundingSphere===null)de.computeBoundingSphere();$t.copy(de.boundingSphere.center)}$t.applyMatrix4(_.matrixWorld).applyMatrix4(Si)}if(Array.isArray(Ie)){let Xe=de.groups;for(let Ye=0,dt=Xe.length;Ye<dt;Ye++){let ze=Xe[Ye],pt=Ie[ze.materialIndex];if(pt&&pt.visible)A.push(_,de,pt,q,$t.z,ze,D)}}else if(Ie.visible)A.push(_,de,Ie,q,$t.z,null,D)}}}let ve=_.children;for(let Be=0,de=ve.length;Be<de;Be++)Ur(ve[Be],D,q,z)}function bi(_,D,q,z){let{opaque:N,transmissive:ve,transparent:Be}=_;if(E.setupLightsView(q),zt===!0)Z.setGlobalState(U.clippingPlanes,q);if(z)be.viewport(oe.copy(z));if(N.length>0)Wn(N,D,q);if(ve.length>0)Wn(ve,D,q);if(Be.length>0)Wn(Be,D,q);be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Cs(_,D,q,z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[z.id]===void 0){let ze=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[z.id]=new ri(1,1,{generateMipmaps:!0,type:ze?mi:Zt,minFilter:Pi,samples:Math.max(4,Dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let ve=E.state.transmissionRenderTarget[z.id],Be=z.viewport||oe;ve.setSize(Be.z*U.transmissionResolutionScale,Be.w*U.transmissionResolutionScale);let de=U.getRenderTarget(),Ie=U.getActiveCubeFace(),Xe=U.getActiveMipmapLevel();if(U.setRenderTarget(ve),U.getClearColor(se),fe=U.getClearAlpha(),fe<1)U.setClearColor(16777215,0.5);if(U.clear(),kt)ue.render(q);let Ye=U.toneMapping;U.toneMapping=Wi;let dt=z.viewport;if(z.viewport!==void 0)z.viewport=void 0;if(E.setupLightsView(z),zt===!0)Z.setGlobalState(U.clippingPlanes,z);if(Wn(_,q,z),rt.updateMultisampleRenderTarget(ve),rt.updateRenderTargetMipmap(ve),gt.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let pt=0,Ut=D.length;pt<Ut;pt++){let Ct=D[pt],{object:Et,geometry:di,material:Ge,group:pi}=Ct;if(Ge.side===Ai&&Et.layers.test(z.layers)){let vt=Ge.side;Ge.side=Lt,Ge.needsUpdate=!0,Or(Et,q,z,di,Ge,pi),Ge.side=vt,Ge.needsUpdate=!0,ze=!0}}if(ze===!0)rt.updateMultisampleRenderTarget(ve),rt.updateRenderTargetMipmap(ve)}if(U.setRenderTarget(de,Ie,Xe),U.setClearColor(se,fe),dt!==void 0)z.viewport=dt;U.toneMapping=Ye}function Wn(_,D,q){let z=D.isScene===!0?D.overrideMaterial:null;for(let N=0,ve=_.length;N<ve;N++){let Be=_[N],{object:de,geometry:Ie,group:Xe}=Be,Ye=Be.material;if(Ye.allowOverride===!0&&z!==null)Ye=z;if(de.layers.test(q.layers))Or(de,D,q,Ie,Ye,Xe)}}function Or(_,D,q,z,N,ve){if(G!==null&&N.isNodeMaterial)G.setObject(_,N);if(_.onBeforeRender(U,D,q,z,N,ve),_.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),N.onBeforeRender(U,D,q,z,_,ve),N.transparent===!0&&N.side===Ai&&N.forceSinglePass===!1)N.side=Lt,N.needsUpdate=!0,U.renderBufferDirect(q,D,z,N,_,ve),N.side=Bi,N.needsUpdate=!0,U.renderBufferDirect(q,D,z,N,_,ve),N.side=Ai;else U.renderBufferDirect(q,D,z,N,_,ve);_.onAfterRender(U,D,q,z,N,ve)}function Br(_){let D=0;for(let q of _)if(q.texture!==null)D++;return D}function Xn(_,D,q){if(D.isScene!==!0)D=ui;let z=je.get(_),N=E.state.lights,ve=E.state.shadowsArray,Be=N.state.version,de=ce.getParameters(_,N.state,ve,D,q,E.state.lightProbeGridArray),Ie=ce.getProgramCacheKey(de),Xe=z.programs;z.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?D.environment:null,z.fog=D.fog;let Ye=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;if(z.envMap=fi.get(_.envMap||z.environment,Ye),z.envMapRotation=z.environment!==null&&_.envMap===null?D.environmentRotation:_.envMapRotation,Xe===void 0)_.addEventListener("dispose",Ae),Xe=new Map,z.programs=Xe,z.programVariants=new Map;let dt=Xe.get(Ie);if(dt!==void 0){if(z.currentProgram===dt&&z.lightsStateVersion===Be)return Gr(_,de),dt}else{if(de.uniforms=ce.getUniforms(_),G!==null&&_.isNodeMaterial)G.build(_,q,de);_.onBeforeCompile(de,U),dt=ce.acquireProgram(de,Ie),Xe.set(Ie,dt),z.uniforms=de.uniforms}let ze=z.uniforms;if(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)ze.clippingPlanes=Z.uniform;if(Gr(_,de),z.needsLights=ml(_),z.lightsStateVersion=Be,z.needsLights)ze.ambientLightColor.value=N.state.ambient,ze.sunLights.value=N.state.sun,ze.sunLightShadows.value=N.state.sunShadow,ze.directionalLights.value=N.state.directional,ze.directionalLightShadows.value=N.state.directionalShadow,ze.spotLights.value=N.state.spot,ze.spotLightShadows.value=N.state.spotShadow,ze.rectAreaLights.value=N.state.rectArea,ze.ltc_1.value=N.state.rectAreaLTC1,ze.ltc_2.value=N.state.rectAreaLTC2,ze.pointLights.value=N.state.point,ze.pointLightShadows.value=N.state.pointShadow,ze.hemisphereLights.value=N.state.hemi,ze.sunShadowMatrix.value=N.state.sunShadowMatrix,ze.sunShadowCascade.value=N.state.sunShadowCascade,ze.directionalShadowMatrix.value=N.state.directionalShadowMatrix,ze.spotLightMatrix.value=N.state.spotLightMatrix,ze.spotLightMap.value=N.state.spotLightMap,ze.pointShadowMatrix.value=N.state.pointShadowMatrix;return z.numLightProbeGrids=Br(E.state.lightProbeGridArray),z.currentProgram=dt,z.uniformsList=null,dt}function Zo(_,D,q,z,N){let ve=je.get(_),Be=ve.currentProgram.id+","+z+","+N,de=ve.programVariants.get(Be);if(de===void 0)de=Xn(_,D,q),ve.programVariants.set(Be,de);else ve.currentProgram=de,ve.uniformsList=null,ve.outputColorSpace=z,ve.toneMapping=N;return de}function zr(_){if(_.uniformsList===null){let D=_.currentProgram.getUniforms();_.uniformsList=Fr.seqWithValue(D.seq,_.uniforms)}return _.uniformsList}function Gr(_,D){let q=je.get(_);q.outputColorSpace=D.outputColorSpace,q.batching=D.batching,q.batchingColor=D.batchingColor,q.instancing=D.instancing,q.instancingColor=D.instancingColor,q.instancingMorph=D.instancingMorph,q.skinning=D.skinning,q.morphTargets=D.morphTargets,q.morphNormals=D.morphNormals,q.morphColors=D.morphColors,q.morphTargetsCount=D.morphTargetsCount,q.numClippingPlanes=D.numClippingPlanes,q.numIntersection=D.numClipIntersection,q.vertexAlphas=D.vertexAlphas,q.vertexTangents=D.vertexTangents,q.toneMapping=D.toneMapping}function cn(_,D,q,z,N){if(D.isScene!==!0)D=ui;rt.resetTextureUnits();let ve=D.fog,Be=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?D.environment:null,de=H===null?U.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:at.workingColorSpace,Ie=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Xe=fi.get(z.envMap||Be,Ie),Ye=z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,dt=!!q.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),ze=!!q.morphAttributes.position,pt=!!q.morphAttributes.normal,Ut=!!q.morphAttributes.color,Ct=Wi;if(z.toneMapped){if(H===null||H.isXRRenderTarget===!0)Ct=U.toneMapping}let Et=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,di=Et!==void 0?Et.length:0,Ge=je.get(z),pi=E.state.lights;if(zt===!0){if(Pt===!0||_!==K){let It=_===K&&z.id===ae;Z.setState(z,_,It)}}let vt=!1,hn=!1;if(z.version===Ge.__version){if(Ge.needsLights&&Ge.lightsStateVersion!==pi.state.version)vt=!0;else if(N.isBatchedMesh&&Ge.batching===!1)vt=!0;else if(!N.isBatchedMesh&&Ge.batching===!0)vt=!0;else if(N.isBatchedMesh&&Ge.batchingColor===!0&&N._colorsTexture===null)vt=!0;else if(N.isBatchedMesh&&Ge.batchingColor===!1&&N._colorsTexture!==null)vt=!0;else if(N.isInstancedMesh&&Ge.instancing===!1)vt=!0;else if(!N.isInstancedMesh&&Ge.instancing===!0)vt=!0;else if(N.isSkinnedMesh&&Ge.skinning===!1)vt=!0;else if(!N.isSkinnedMesh&&Ge.skinning===!0)vt=!0;else if(N.isInstancedMesh&&Ge.instancingColor===!0&&N.instanceColor===null)vt=!0;else if(N.isInstancedMesh&&Ge.instancingColor===!1&&N.instanceColor!==null)vt=!0;else if(N.isInstancedMesh&&Ge.instancingMorph===!0&&N.morphTexture===null)vt=!0;else if(N.isInstancedMesh&&Ge.instancingMorph===!1&&N.morphTexture!==null)vt=!0;else if(Ge.envMap!==Xe)vt=!0;else if(z.fog===!0&&Ge.fog!==ve)vt=!0;else if(Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==Z.numPlanes||Ge.numIntersection!==Z.numIntersection))vt=!0;else if(Ge.vertexAlphas!==Ye)vt=!0;else if(Ge.vertexTangents!==dt)vt=!0;else if(Ge.morphTargets!==ze)vt=!0;else if(Ge.morphNormals!==pt)vt=!0;else if(Ge.morphColors!==Ut)vt=!0;else if(Ge.morphTargetsCount!==di)vt=!0;else if(Ge.numLightProbeGrids!==Br(E.state.lightProbeGridArray))vt=!0;else if(Ge.outputColorSpace!==de||Ge.toneMapping!==Ct)hn=!0}else vt=!0,Ge.__version=z.version;let jt=Ge.currentProgram;if(vt===!0||hn===!0){if(jt=hn===!0?Zo(z,D,N,de,Ct):Xn(z,D,N),G&&z.isNodeMaterial)G.onUpdateProgram(z,jt,Ge)}let qn=!1,un=!1,Vi=!1,yt=jt.getUniforms(),qt=Ge.uniforms;if(be.useProgram(jt.program))qn=!0,un=!0,Vi=!0;if(z.id!==ae)ae=z.id,un=!0;if(qn||K!==_){if(be.buffers.depth.getReversed()&&_.reversedDepth!==!0)_._reversedDepth=!0,_.updateProjectionMatrix();yt.setValue(F,"projectionMatrix",_.projectionMatrix),yt.setValue(F,"viewMatrix",_.matrixWorldInverse);let Yt=yt.map.cameraPosition;if(Yt!==void 0)Yt.setValue(F,Gt.setFromMatrixPosition(_.matrixWorld));if(Dt.logarithmicDepthBuffer)yt.setValue(F,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2));if(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)yt.setValue(F,"isOrthographic",_.isOrthographicCamera===!0);if(K!==_)K=_,un=!0,Vi=!0}if(Ge.needsLights){if(pi.state.sunShadowMap.length>0)yt.setValue(F,"sunShadowMap",pi.state.sunShadowMap,rt);if(pi.state.directionalShadowMap.length>0)yt.setValue(F,"directionalShadowMap",pi.state.directionalShadowMap,rt);if(pi.state.spotShadowMap.length>0)yt.setValue(F,"spotShadowMap",pi.state.spotShadowMap,rt);if(pi.state.pointShadowMap.length>0)yt.setValue(F,"pointShadowMap",pi.state.pointShadowMap,rt)}if(N.isSkinnedMesh){yt.setOptional(F,N,"bindMatrix"),yt.setOptional(F,N,"bindMatrixInverse");let It=N.skeleton;if(It){if(It.boneTexture===null)It.computeBoneTexture();yt.setValue(F,"boneTexture",It.boneTexture,rt)}}if(N.isBatchedMesh){if(yt.setOptional(F,N,"batchingTexture"),yt.setValue(F,"batchingTexture",N._matricesTexture,rt),yt.setOptional(F,N,"batchingIdTexture"),yt.setValue(F,"batchingIdTexture",N._indirectTexture,rt),yt.setOptional(F,N,"batchingColorTexture"),N._colorsTexture!==null)yt.setValue(F,"batchingColorTexture",N._colorsTexture,rt)}let Hi=q.morphAttributes;if(Hi.position!==void 0||Hi.normal!==void 0||Hi.color!==void 0)He.update(N,q,jt);if(un||Ge.receiveShadow!==N.receiveShadow)Ge.receiveShadow=N.receiveShadow,yt.setValue(F,"receiveShadow",N.receiveShadow);if((z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&D.environment!==null)qt.envMapIntensity.value=D.environmentIntensity;if(qt.dfgLUT!==void 0)qt.dfgLUT.value=Up();if(un){if(yt.setValue(F,"toneMappingExposure",U.toneMappingExposure),Ge.needsLights)pl(qt,Vi);if(ve&&z.fog===!0)ie.refreshFogUniforms(qt,ve);if(ie.refreshMaterialUniforms(qt,z,Je,Ze,E.state.transmissionRenderTarget[_.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let It=w,Yt=0;for(let M of E.state.lightProbeGridArray){if(M.texture===null)continue;It.textures[Yt]=M.texture,It.min[Yt]=M.boundingBox.min,It.max[Yt]=M.boundingBox.max,It.resolution[Yt]=M.resolution,It.intensity[Yt]=M.intensity,Yt++}for(let M in It)It[M].length=Yt;qt.probesSH.value=It.textures,qt.probesMin.value=It.min,qt.probesMax.value=It.max,qt.probesResolution.value=It.resolution,qt.probesIntensity.value=It.intensity}Fr.upload(F,zr(Ge),qt,rt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0)Fr.upload(F,zr(Ge),qt,rt),z.uniformsNeedUpdate=!1;if(z.isSpriteMaterial)yt.setValue(F,"center",N.center);if(yt.setValue(F,"modelViewMatrix",N.modelViewMatrix),yt.setValue(F,"normalMatrix",N.normalMatrix),yt.setValue(F,"modelMatrix",N.matrixWorld),z.uniformsGroups!==void 0){let It=z.uniformsGroups;for(let Yt=0,M=It.length;Yt<M;Yt++){let I=It[Yt];Ee.update(I,jt),Ee.bind(I,jt)}}return jt}function pl(_,D){_.ambientLightColor.needsUpdate=D,_.sunLights.needsUpdate=D,_.sunLightShadows.needsUpdate=D,_.directionalLights.needsUpdate=D,_.directionalLightShadows.needsUpdate=D,_.pointLights.needsUpdate=D,_.pointLightShadows.needsUpdate=D,_.spotLights.needsUpdate=D,_.spotLightShadows.needsUpdate=D,_.rectAreaLights.needsUpdate=D,_.hemisphereLights.needsUpdate=D}function ml(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return re},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(_,D,q){let z=je.get(_);if(z.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1)z.__useRenderToTexture=!1;je.get(_.texture).__webglTexture=D,je.get(_.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:q,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,D){let q=je.get(_);q.__webglFramebuffer=D,q.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(_,D=0,q=0){H=_,Y=D,re=q;let z=null,N=!1,ve=!1;if(_){let de=je.get(_);if(de.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(F.FRAMEBUFFER,de.__webglFramebuffer),oe.copy(_.viewport),Fe.copy(_.scissor),De=_.scissorTest,be.viewport(oe),be.scissor(Fe),be.setScissorTest(De),ae=-1;return}else if(de.__webglFramebuffer===void 0)rt.setupRenderTarget(_);else if(de.__hasExternalTextures)rt.rebindTextures(_,je.get(_.texture).__webglTexture,je.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Ye=_.depthTexture;if(de.__boundDepthTexture!==Ye){if(Ye!==null&&je.has(Ye)&&(_.width!==Ye.image.width||_.height!==Ye.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(_)}}let Ie=_.texture;if(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)ve=!0;let Xe=je.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget){if(Array.isArray(Xe[D]))z=Xe[D][q];else z=Xe[D];N=!0}else if(_.samples>0&&rt.useMultisampledRTT(_)===!1)z=je.get(_).__webglMultisampledFramebuffer;else if(Array.isArray(Xe))z=Xe[q];else z=Xe;oe.copy(_.viewport),Fe.copy(_.scissor),De=_.scissorTest}else oe.copy(ct).multiplyScalar(Je).floor(),Fe.copy(ot).multiplyScalar(Je).floor(),De=St;if(q!==0)z=J;if(be.bindFramebuffer(F.FRAMEBUFFER,z))be.drawBuffers(_,z);if(be.viewport(oe),be.scissor(Fe),be.setScissorTest(De),N){let de=je.get(_.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,de.__webglTexture,q)}else if(ve){let de=D;for(let Ie=0;Ie<_.textures.length;Ie++){let Xe=je.get(_.textures[Ie]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ie,Xe.__webglTexture,q,de)}}else if(_!==null&&q!==0){let de=je.get(_.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,de.__webglTexture,q)}ae=-1};function Is(_){let D=je.get(_);if(D.__readFormat!==_.format||D.__readType!==_.type)D.__readFormat=_.format,D.__readType=_.type,D.__formatReadable=Dt.textureFormatReadable(_.format),D.__typeReadable=Dt.textureTypeReadable(_.type);return D}if(this.readRenderTargetPixels=function(_,D,q,z,N,ve,Be,de=0){if(!(_&&_.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=je.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Be!==void 0)Ie=Ie[Be];if(Array.isArray(Ie))Ie=Ie[0];if(Ie){let Xe=be.getBoundFramebuffer(F.READ_FRAMEBUFFER);be.bindFramebuffer(F.READ_FRAMEBUFFER,Ie);try{let Ye=_.textures[de],{format:dt,type:ze}=Ye;if(_.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+de);let pt=Is(Ye);if(pt.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pt.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(D>=0&&D<=_.width-z&&(q>=0&&q<=_.height-N))F.readPixels(D,q,z,N,te.convert(dt),te.convert(ze),ve)}finally{be.bindFramebuffer(F.READ_FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(_,D,q,z,N,ve,Be,de=0){if(!(_&&_.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=je.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Be!==void 0)Ie=Ie[Be];if(Array.isArray(Ie))Ie=Ie[0];if(Ie)if(D>=0&&D<=_.width-z&&(q>=0&&q<=_.height-N)){let Xe=be.getBoundFramebuffer(F.READ_FRAMEBUFFER);be.bindFramebuffer(F.READ_FRAMEBUFFER,Ie);let Ye=_.textures[de],{format:dt,type:ze}=Ye;if(_.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+de);let pt=Is(Ye);if(pt.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pt.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ut=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ut),F.bufferData(F.PIXEL_PACK_BUFFER,ve.byteLength,F.STREAM_READ),F.readPixels(D,q,z,N,te.convert(dt),te.convert(ze),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),be.bindFramebuffer(F.READ_FRAMEBUFFER,Xe);let Ct=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await nh(F,Ct,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ut),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ve),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Ut),F.deleteSync(Ct),ve}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,D=null,q=0){let z=Math.pow(2,-q),N=Math.floor(_.image.width*z),ve=Math.floor(_.image.height*z),Be=D!==null?D.x:0,de=D!==null?D.y:0;rt.setTexture2D(_,0),be.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,Be,de,N,ve),be.unbindTexture()},this.copyTextureToTexture=function(_,D,q=null,z=null,N=0,ve=0){let Be,de,Ie,Xe,Ye,dt,ze,pt,Ut,Ct=_.isCompressedTexture?_.mipmaps[ve]:_.image;if(q!==null)Be=q.max.x-q.min.x,de=q.max.y-q.min.y,Ie=q.isBox3?q.max.z-q.min.z:1,Xe=q.min.x,Ye=q.min.y,dt=q.isBox3?q.min.z:0;else{let yt=Math.pow(2,-N);if(Be=Math.floor(_.width*yt),de=Math.floor(_.height*yt),_.isDataArrayTexture)Ie=Ct.depth;else if(_.isData3DTexture)Ie=Math.floor(Ct.depth*yt);else Ie=1;Xe=0,Ye=0,dt=0}if(z!==null)ze=z.x,pt=z.y,Ut=z.z;else ze=0,pt=0,Ut=0;let Et=te.convert(D.format),di=te.convert(D.type),Ge;if(D.isData3DTexture)rt.setTexture3D(D,0),Ge=F.TEXTURE_3D;else if(D.isDataArrayTexture||D.isCompressedArrayTexture)rt.setTexture2DArray(D,0),Ge=F.TEXTURE_2D_ARRAY;else rt.setTexture2D(D,0),Ge=F.TEXTURE_2D;be.activeTexture(F.TEXTURE0),be.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),be.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),be.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);let pi=be.getParameter(F.UNPACK_ROW_LENGTH),vt=be.getParameter(F.UNPACK_IMAGE_HEIGHT),hn=be.getParameter(F.UNPACK_SKIP_PIXELS),jt=be.getParameter(F.UNPACK_SKIP_ROWS),qn=be.getParameter(F.UNPACK_SKIP_IMAGES);be.pixelStorei(F.UNPACK_ROW_LENGTH,Ct.width),be.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ct.height),be.pixelStorei(F.UNPACK_SKIP_PIXELS,Xe),be.pixelStorei(F.UNPACK_SKIP_ROWS,Ye),be.pixelStorei(F.UNPACK_SKIP_IMAGES,dt);let un=_.isDataArrayTexture||_.isData3DTexture,Vi=D.isDataArrayTexture||D.isData3DTexture;if(_.isDepthTexture){let yt=je.get(_),qt=je.get(D),Hi=je.get(yt.__renderTarget),It=je.get(qt.__renderTarget);be.bindFramebuffer(F.READ_FRAMEBUFFER,Hi.__webglFramebuffer),be.bindFramebuffer(F.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Yt=0;Yt<Ie;Yt++){if(un)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,je.get(_).__webglTexture,N,dt+Yt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,je.get(D).__webglTexture,ve,Ut+Yt);F.blitFramebuffer(Xe,Ye,Xe+Be,Ye+de,ze,pt,ze+Be,pt+de,F.DEPTH_BUFFER_BIT,F.NEAREST)}be.bindFramebuffer(F.READ_FRAMEBUFFER,null),be.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(N!==0||_.isRenderTargetTexture||je.has(_)){let yt=je.get(_),qt=je.get(D);be.bindFramebuffer(F.READ_FRAMEBUFFER,V),be.bindFramebuffer(F.DRAW_FRAMEBUFFER,L);for(let Hi=0;Hi<Ie;Hi++){if(un)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,yt.__webglTexture,N,dt+Hi);else F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,yt.__webglTexture,N);if(Vi)F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qt.__webglTexture,ve,Ut+Hi);else F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,qt.__webglTexture,ve);if(N!==0)F.blitFramebuffer(Xe,Ye,Xe+Be,Ye+de,ze,pt,ze+Be,pt+de,F.COLOR_BUFFER_BIT,F.NEAREST);else if(Vi)F.copyTexSubImage3D(Ge,ve,ze,pt,Ut+Hi,Xe,Ye,Be,de);else F.copyTexSubImage2D(Ge,ve,ze,pt,Xe,Ye,Be,de)}be.bindFramebuffer(F.READ_FRAMEBUFFER,null),be.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Vi)if(_.isDataTexture||_.isData3DTexture)F.texSubImage3D(Ge,ve,ze,pt,Ut,Be,de,Ie,Et,di,Ct.data);else if(D.isCompressedArrayTexture)F.compressedTexSubImage3D(Ge,ve,ze,pt,Ut,Ct.width,Ct.height,Ie,Et,Ct.data);else F.texSubImage3D(Ge,ve,ze,pt,Ut,Be,de,Ie,Et,di,Ct);else if(_.isDataTexture)F.texSubImage2D(F.TEXTURE_2D,ve,ze,pt,Be,de,Et,di,Ct.data);else if(_.isCompressedTexture)F.compressedTexSubImage2D(F.TEXTURE_2D,ve,ze,pt,Ct.width,Ct.height,Et,Ct.data);else F.texSubImage2D(F.TEXTURE_2D,ve,ze,pt,Be,de,Et,di,Ct);if(be.pixelStorei(F.UNPACK_ROW_LENGTH,pi),be.pixelStorei(F.UNPACK_IMAGE_HEIGHT,vt),be.pixelStorei(F.UNPACK_SKIP_PIXELS,hn),be.pixelStorei(F.UNPACK_SKIP_ROWS,jt),be.pixelStorei(F.UNPACK_SKIP_IMAGES,qn),ve===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0)F.generateMipmap(Ge);be.unbindTexture()},this.initRenderTarget=function(_){if(je.get(_).__webglFramebuffer===void 0)rt.setupRenderTarget(_)},this.initTexture=function(_){if(_.isCubeTexture)rt.setTextureCube(_,0);else if(_.isData3DTexture)rt.setTexture3D(_,0);else if(_.isDataArrayTexture||_.isCompressedArrayTexture)rt.setTexture2DArray(_,0);else rt.setTexture2D(_,0);be.unbindTexture()},this.resetState=function(){Y=0,re=0,H=null,be.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}class vc extends br{constructor(){super();this.name="RoomEnvironment",this.position.y=-3.5;let e=new Mi;e.deleteAttribute("uv");let t=new Ii({side:Lt}),i=new Ii,n=new Lr(16777215,900,28,2);n.position.set(0.418,16.199,0.3),this.add(n);let r=new it(e,t);r.position.set(-0.757,13.219,0.717),r.scale.set(31.713,28.305,28.591),this.add(r);let s=new Rr(e,i,6),o=new st;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-0.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),s.setMatrixAt(0,o.matrix),o.position.set(-5.607,-0.754,-0.758),o.rotation.set(0,0.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),s.setMatrixAt(1,o.matrix),o.position.set(6.167,0.857,7.803),o.rotation.set(0,0.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),s.setMatrixAt(2,o.matrix),o.position.set(-2.017,0.018,6.124),o.rotation.set(0,0.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),s.setMatrixAt(3,o.matrix),o.position.set(2.291,-0.756,-2.621),o.rotation.set(0,-0.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),s.setMatrixAt(4,o.matrix),o.position.set(-2.193,-0.369,-5.547),o.rotation.set(0,0.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),s.setMatrixAt(5,o.matrix),this.add(s);let a=new it(e,ws(50));a.position.set(-16.116,14.37,8.208),a.scale.set(0.1,2.428,2.739),this.add(a);let l=new it(e,ws(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(0.1,2.425,2.751),this.add(l);let c=new it(e,ws(17));c.position.set(14.904,12.198,-1.832),c.scale.set(0.15,4.265,6.331),this.add(c);let f=new it(e,ws(43));f.position.set(-0.462,8.89,14.52),f.scale.set(4.38,5.441,0.088),this.add(f);let p=new it(e,ws(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,0.1),this.add(p);let h=new it(e,ws(100));h.position.set(0,20,0),h.scale.set(1,0.1,1),this.add(h)}dispose(){super.dispose();let e=new Set;this.traverse((t)=>{if(t.isMesh)e.add(t.geometry),e.add(t.material)});for(let t of e)t.dispose()}}function ws(e){return new Fo({color:0,emissive:16777215,emissiveIntensity:e})}var Sc=(e,t=0,i=1)=>Math.min(i,Math.max(t,e)),Xt=(e,t,i)=>Sc((e-t)/(i-t)),yc=(e)=>e<0.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2,ji=(e)=>e<0.5?2*e*e:1-Math.pow(-2*e+2,2)/2,Op=(e)=>1-Math.pow(1-e,3),ti=(e,t,i)=>e+(t-e)*i,mt=(e,t)=>e+Math.random()*(t-e);var hi=(e,t)=>{let i=document.createElement("canvas");return i.width=e,i.height=t,i},Bp='"Marck Script","Caveat","Segoe Print","Bradley Hand",cursive',Mc='"Caveat","Segoe Print","Bradley Hand",cursive',fl='"Playfair Display","Cormorant Garamond",Georgia,"Times New Roman",serif',dl='"Plus Jakarta Sans",system-ui,-apple-system,"Segoe UI",sans-serif';async function MV(e,t={}){let i=t.lang||"az";try{await Promise.race([Promise.all(['400 64px "Marck Script"','700 64px "Playfair Display"','italic 500 32px "Playfair Display"',"700 32px Caveat",'600 20px "Plus Jakarta Sans"'].map((I)=>document.fonts.load(I,"AZ PREP приветствует вас salamlayır ə Ü 0123"))),new Promise((I)=>setTimeout(I,2500))])}catch(M){}let n=1,r=1.4,s=0.02,o=0.034,a=Math.min(innerWidth,innerHeight)<620||/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent),l=(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=3,c={dpr:Math.min(devicePixelRatio||1,a?1.75:2)*(l?0.75:1),shadow:a||l?1024:2048,K:a?6:10,sx:a?18:28,sy:a?4:6,parts:l?3500:a?7000:16000,frags:l?90:a?150:320,page:a?1024:1536,leaf:a?384:512,ghosts:l?0:3},f=c.K,p=0.0013,h=0.06,g=s+h+f*p,v=g-s,S=new ul({antialias:!0,powerPreference:"high-performance"});S.setPixelRatio(c.dpr),S.setSize(innerWidth,innerHeight),S.toneMapping=Vr,S.toneMappingExposure=1.05,S.shadowMap.enabled=!0,S.shadowMap.type=Yn;let u=S.domElement;u.className="i3-canvas",e.appendChild(u);let d=S.capabilities.getMaxAnisotropy(),b=new br,w=new ye("#0b0806");b.background=w,b.fog=new cs(w,4.2,10);let E=new lr(S).fromScene(new vc,0.04).texture;b.environment=E,b.environmentIntensity=0.32;let P=new Ht(32,innerWidth/innerHeight,0.05,40),m=(M,I={})=>{let B=new Xa(M);if(I.srgb!==!1)B.colorSpace=xi;if(B.anisotropy=Math.min(8,d),I.rep)B.wrapS=B.wrapT=Dn,B.repeat.set(I.rep[0],I.rep[1]);return B},y=(M,I,B,O,X,ne)=>{let j=hi(O,O),Ve=j.getContext("2d"),Le=Ve.createImageData(O,O);for(let he=0;he<Le.data.length;he+=4){let Ce=Math.random()*255;Le.data[he]=Le.data[he+1]=Le.data[he+2]=Ce,Le.data[he+3]=255}Ve.putImageData(Le,0,0),M.save(),M.globalAlpha=X,M.globalCompositeOperation=ne||"overlay",M.imageSmoothingEnabled=!0,M.drawImage(j,0,0,I,B),M.restore()},U=(M,I)=>{let{width:B,height:O}=M,X=M.getContext("2d").getImageData(0,0,B,O).data,ne=hi(B,O),j=ne.getContext("2d"),Ve=j.createImageData(B,O),Le=Ve.data,he=(Ce,Te)=>X[((Te+O)%O*B+(Ce+B)%B)*4];for(let Ce=0;Ce<O;Ce++)for(let Te=0;Te<B;Te++){let Ne=-(he(Te+1,Ce)-he(Te-1,Ce))/255*I,Ue=(he(Te,Ce+1)-he(Te,Ce-1))/255*I,nt=Math.hypot(Ne,Ue,1),Ke=(Ce*B+Te)*4;Le[Ke]=(Ne/nt*0.5+0.5)*255,Le[Ke+1]=(Ue/nt*0.5+0.5)*255,Le[Ke+2]=(1/nt*0.5+0.5)*255,Le[Ke+3]=255}return j.putImageData(Ve,0,0),ne},W=a?256:512,G=(M,I=W,B=W)=>{let O=hi(I,B),X=O.getContext("2d");X.fillStyle=M,X.fillRect(0,0,I,B),y(X,I,B,5,0.16),y(X,I,B,22,0.08),y(X,I,B,Math.round(I/3),0.1);let ne=hi(I,B),j=ne.getContext("2d");j.fillStyle="#808080",j.fillRect(0,0,I,B),y(j,I,B,16,0.3,"source-over");for(let he=0;he<I*B/22;he++){let Ce=Math.random()*I,Te=Math.random()*B,Ne=mt(1.2,3.2)*W/512,Ue=j.createRadialGradient(Ce,Te,0,Ce,Te,Ne);Ue.addColorStop(0,"rgba(255,255,255,.35)"),Ue.addColorStop(1,"rgba(0,0,0,0)"),j.fillStyle=Ue,j.fillRect(Ce-Ne,Te-Ne,Ne*2,Ne*2)}for(let he=0;he<40*I*B/(W*W);he++){j.strokeStyle="rgba(0,0,0,.14)",j.lineWidth=mt(0.5,1.2),j.beginPath();let Ce=Math.random()*I,Te=Math.random()*B;j.moveTo(Ce,Te);for(let Ne=0;Ne<6;Ne++)Ce+=mt(-14,14),Te+=mt(-14,14),j.lineTo(Ce,Te);j.stroke()}let Ve=hi(I,B),Le=Ve.getContext("2d");return Le.fillStyle="rgb(0,150,0)",Le.fillRect(0,0,I,B),y(Le,I,B,20,0.3,"source-over"),Le.globalCompositeOperation="multiply",Le.fillStyle="rgb(255,255,0)",Le.fillRect(0,0,I,B),{c:O,n:U(ne,a?2.2:3),r:Ve,hc:ne}},J=G("#0f2649"),V=(M=[2,2])=>new vn({map:m(J.c,{rep:M}),normalMap:m(J.n,{srgb:!1,rep:M}),normalScale:new me(0.6,0.6),roughnessMap:m(J.r,{srgb:!1,rep:M}),roughness:1,metalness:0,sheen:0.25,sheenColor:new ye("#3b5d96"),sheenRoughness:0.6,clearcoat:0.15,clearcoatRoughness:0.55}),L=a?768:1024,Y=Math.round(L*(r+2*o)/(n+o)),re=(()=>{let M=hi(L,Y),I=M.getContext("2d"),B=hi(L,Y),O=B.getContext("2d"),X=hi(L,Y),ne=X.getContext("2d"),j=G("#0f2649",L,Y);I.drawImage(j.c,0,0),O.drawImage(j.hc,0,0);let Ve=I.createRadialGradient(L*0.35,Y*0.3,0,L*0.5,Y*0.5,Y*0.8);Ve.addColorStop(0,"rgba(255,255,255,.06)"),Ve.addColorStop(1,"rgba(0,0,0,.28)"),I.fillStyle=Ve,I.fillRect(0,0,L,Y),I.fillStyle="rgba(0,0,0,.35)",I.fillRect(L*0.055,0,L*0.008,Y),O.fillStyle="rgba(0,0,0,.6)",O.fillRect(L*0.055,0,L*0.008,Y),ne.drawImage(j.r,0,0);let Le=(Me)=>{let bt=Me.createLinearGradient(0,Y*0.25,L,Y*0.75);return bt.addColorStop(0,"#8a6a2a"),bt.addColorStop(0.35,"#e8cc84"),bt.addColorStop(0.5,"#b8913f"),bt.addColorStop(0.7,"#f3dc9a"),bt.addColorStop(1,"#9c7a33"),bt},he=(Me)=>{I.save(),I.fillStyle=I.strokeStyle=Le(I),Me(I),I.restore(),O.save(),O.filter=`blur(${L/700}px)`,O.fillStyle=O.strokeStyle="#fff",Me(O),O.restore(),ne.save(),ne.fillStyle=ne.strokeStyle="rgb(0,70,255)",Me(ne),ne.restore()},Ce=L*0.085,Te=Y*0.06;he((Me)=>{Me.lineWidth=L*0.004,Me.strokeRect(Ce,Te,L-Ce*1.7,Y-Te*2),Me.lineWidth=L*0.0015,Me.strokeRect(Ce+L*0.018,Te+L*0.018,L-Ce*1.7-L*0.036,Y-Te*2-L*0.036)}),he((Me)=>{let bt=L*0.028;for(let[Vt,yn]of[[Ce+L*0.018,Te+L*0.018],[L-Ce*0.7-L*0.018,Te+L*0.018],[Ce+L*0.018,Y-Te-L*0.018],[L-Ce*0.7-L*0.018,Y-Te-L*0.018]])Me.save(),Me.translate(Vt,yn),Me.rotate(Math.PI/4),Me.fillRect(-bt/2,-bt/2,bt,bt),Me.restore()});let Ne=L*0.53;he((Me)=>{if(Me.textAlign="center",Me.textBaseline="alphabetic",Me.font=`700 ${L*0.15}px ${fl}`,"letterSpacing"in Me)Me.letterSpacing=`${L*0.012}px`;Me.fillText("AZ PREP",Ne,Y*0.47)}),he((Me)=>{Me.fillRect(Ne-L*0.16,Y*0.505,L*0.32,L*0.003),Me.save(),Me.translate(Ne,Y*0.507),Me.rotate(Math.PI/4),Me.fillRect(-L*0.009,-L*0.009,L*0.018,L*0.018),Me.restore()}),he((Me)=>{if(Me.textAlign="center",Me.font=`600 ${L*0.028}px ${dl}`,"letterSpacing"in Me)Me.letterSpacing=`${L*0.012}px`;Me.fillText("ACADEMIC STUDY COMPANION",Ne,Y*0.565)});let Ue=L*0.085,nt=Y*0.27;I.save(),I.beginPath(),I.arc(Ne,nt,Ue,0,7),I.clip(),I.fillStyle="#0a8fb5",I.fillRect(Ne-Ue,nt-Ue,Ue*2,Ue*0.67),I.fillStyle="#c62a36",I.fillRect(Ne-Ue,nt-Ue*0.33,Ue*2,Ue*0.67),I.fillStyle="#3f7f2a",I.fillRect(Ne-Ue,nt+Ue*0.34,Ue*2,Ue*0.7),I.fillStyle="#f4ead2",I.beginPath(),I.arc(Ne-Ue*0.06,nt,Ue*0.22,0,7),I.fill(),I.fillStyle="#c62a36",I.beginPath(),I.arc(Ne+Ue*0.02,nt,Ue*0.18,0,7),I.fill(),I.fillStyle="#f4ead2",I.save(),I.translate(Ne+Ue*0.22,nt);for(let Me=0;Me<2;Me++)I.rotate(Math.PI/4),I.fillRect(-Ue*0.07,-Ue*0.07,Ue*0.14,Ue*0.14);I.restore(),I.restore(),O.save(),O.fillStyle="rgba(255,255,255,.45)",O.beginPath(),O.arc(Ne,nt,Ue,0,7),O.fill(),O.restore(),ne.save(),ne.fillStyle="rgb(0,60,0)",ne.beginPath(),ne.arc(Ne,nt,Ue,0,7),ne.fill(),ne.restore(),he((Me)=>{Me.lineWidth=L*0.007,Me.beginPath(),Me.arc(Ne,nt,Ue+L*0.006,0,7),Me.stroke(),Me.lineWidth=L*0.0015,Me.beginPath(),Me.arc(Ne,nt,Ue+L*0.02,0,7),Me.stroke()}),he((Me)=>{if(Me.textAlign="center",Me.font=`500 ${L*0.022}px ${dl}`,"letterSpacing"in Me)Me.letterSpacing=`${L*0.01}px`;Me.fillText("EST. 2026  ·  BAKU",Ne,Y*0.9)});let Ke=I.createLinearGradient(0,0,L,0);return Ke.addColorStop(0,"rgba(0,0,0,0)"),Ke.addColorStop(0.97,"rgba(0,0,0,0)"),Ke.addColorStop(1,"rgba(160,180,220,.18)"),I.fillStyle=Ke,I.fillRect(0,0,L,Y),{map:m(M),n:m(U(B,a?3:4.5),{srgb:!1}),orm:m(X,{srgb:!1})}})(),H=new vn({map:re.map,normalMap:re.n,normalScale:new me(0.9,0.9),roughnessMap:re.orm,metalnessMap:re.orm,roughness:1,metalness:1,sheen:0.25,sheenColor:new ye("#3b5d96"),sheenRoughness:0.6,clearcoat:0.12,clearcoatRoughness:0.5}),ae=(()=>{let M=hi(8,512),I=M.getContext("2d");for(let B=0;B<512;B++){let O=236-Math.random()*38-(B%3===0?14:0);I.fillStyle=`rgb(${O},${O-6},${O-22})`,I.fillRect(0,B,8,1)}return M})(),K=new Ii({map:m(ae),roughness:0.95,color:"#f2ead8"}),oe=(()=>{let I=hi(256,256),B=I.getContext("2d");B.fillStyle="#808080",B.fillRect(0,0,256,256),y(B,256,256,128,0.5,"source-over"),y(B,256,256,32,0.25,"source-over");for(let O=0;O<300;O++){B.strokeStyle=`rgba(${Math.random()<0.5?255:0},0,0,.08)`,B.lineWidth=0.6,B.beginPath();let X=Math.random()*256,ne=Math.random()*256,j=Math.random()*7;B.moveTo(X,ne),B.lineTo(X+Math.cos(j)*9,ne+Math.sin(j)*9),B.stroke()}return m(U(I,1.4),{srgb:!1,rep:[3,4]})})(),Fe=(M,I,B,O,X=!0)=>{let ne=M.createLinearGradient(0,0,I,B);if(ne.addColorStop(0,"#fbf6ea"),ne.addColorStop(1,"#f1e8d3"),M.fillStyle=ne,M.fillRect(0,0,I,B),y(M,I,B,64,0.05),y(M,I,B,12,0.05),X){let Ve=B*0.0345;M.fillStyle="rgba(90,140,200,.30)";for(let he=B*0.145;he<B*0.955;he+=Ve)M.fillRect(I*0.04,he,I*0.92,Math.max(1,I/700));M.fillStyle="rgba(215,70,80,.45)";let Le=O==="l"?I*0.86:I*0.14;M.fillRect(Le,0,Math.max(1,I/520),B)}let j=O==="l"?M.createLinearGradient(I,0,I*0.82,0):M.createLinearGradient(0,0,I*0.18,0);j.addColorStop(0,"rgba(70,50,20,.22)"),j.addColorStop(0.25,"rgba(70,50,20,.07)"),j.addColorStop(1,"rgba(70,50,20,0)"),M.fillStyle=j,M.fillRect(0,0,I,B)},De=[["Calculus",["f′(x) = lim Δy/Δx","(x²)′ = 2x","∫ x dx = x²/2 + C"],0,"star"],["Химия",["H₂O, NaCl, CO₂","pH < 7 → кислота","n = m / M"],1,"cube"],["Physics",["F = m · a","E = mc²","v = s / t"],1,"arrow"],["Tarix",["1918 — Xalq Cümhuriyyəti","28 May — Müstəqillik","M. Ə. Rəsulzadə"],0,"check"],["Biology",["cell → tissue → organ","DNA → RNA → protein","mitosis vs meiosis"],2,"heart"],["Ədəbiyyat",["Nizami — «Xəmsə»","Füzuli — «Leyli və Məcnun»"],-1,"star"],["Coğrafiya",["Xəzər dənizi","Şahdağ — 4243 m","Kür və Araz"],1,"arrow"],["English",["Present Perfect","I have studied","She has finished"],0,"check"],["Информатика",["for i in range(10):","    print(i)","O(n log n)"],-1,"cube"],["IELTS",["Writing Task 2","skim → scan","Band 7.5"],2,"heart"],["Economics",["GDP = C + I + G + NX","Supply ↑ → Price ↓"],0,"cube"],["Физика",["I = U / R","P = U · I"],0,"star"],["Hüquq",["Konstitusiya — 1995","Maddə 1"],-1,"arrow"],["Medicine",["Heart — 4 chambers","Systemic + pulmonary"],1,"heart"],["Мат. анализ",["lim (1 + 1/n)ⁿ = e","sin²x + cos²x = 1"],0,"star"],["Plan",["20 kart təkrar","1 sınaq testi","25 dəq fokus"],2,"check"],["Kimya",["Na — 11, Cl — 17","Mendeleyev cədvəli"],-1,"check"],["Statistics",["μ = Σx / n","σ² = Σ(x − μ)² / n"],1,"arrow"],["Philosophy",["cogito, ergo sum","a priori / a posteriori"],0,"star"],["Tibb",["Ürək — 4 kamera","Qan dövranı: 2 dairə"],1,"heart"]],se=(M,I,B,O,X)=>{if(M.save(),M.translate(B,O),M.lineWidth=X*0.05,M.lineJoin=M.lineCap="round",I==="star"){M.strokeStyle="rgba(90,90,90,.7)",M.beginPath();for(let ne=0;ne<10;ne++){let j=ne%2?X*0.2:X*0.48,Ve=-Math.PI/2+ne*Math.PI/5;M.lineTo(Math.cos(Ve)*j,Math.sin(Ve)*j)}M.closePath(),M.stroke()}else if(I==="heart")M.strokeStyle="rgba(190,50,50,.75)",M.beginPath(),M.moveTo(0,X*0.38),M.bezierCurveTo(-X*0.6,0,-X*0.4,-X*0.45,0,-X*0.15),M.bezierCurveTo(X*0.4,-X*0.45,X*0.6,0,0,X*0.38),M.stroke();else if(I==="arrow")M.strokeStyle="rgba(30,60,140,.75)",M.beginPath(),M.moveTo(-X*0.45,X*0.3),M.quadraticCurveTo(-X*0.1,-X*0.35,X*0.45,-X*0.2),M.moveTo(X*0.25,-X*0.38),M.lineTo(X*0.45,-X*0.2),M.lineTo(X*0.28,-X*0.02),M.stroke();else if(I==="check")M.strokeStyle="rgba(40,110,40,.8)",M.beginPath(),M.arc(0,0,X*0.4,0,7),M.moveTo(-X*0.18,0),M.lineTo(-X*0.03,X*0.15),M.lineTo(X*0.22,-X*0.16),M.stroke();else M.strokeStyle="rgba(70,70,70,.7)",M.beginPath(),M.moveTo(-X*0.35,-X*0.15),M.lineTo(0,-X*0.35),M.lineTo(X*0.35,-X*0.15),M.lineTo(X*0.35,X*0.25),M.lineTo(0,X*0.45),M.lineTo(-X*0.35,X*0.25),M.closePath(),M.moveTo(-X*0.35,-X*0.15),M.lineTo(0,X*0.05),M.lineTo(X*0.35,-X*0.15),M.moveTo(0,X*0.05),M.lineTo(0,X*0.45),M.stroke();M.restore()},fe=(M,I,B,O)=>{let X=Math.round(O*1.4),ne=hi(O,X),j=ne.getContext("2d");Fe(j,O,X,I);let Ve=X*0.0345,Le=I==="l"?O*0.08:O*0.18;j.save(),j.translate(Le,X*0.135),j.rotate(-0.02),j.fillStyle="#a82130",j.font=`700 ${Ve*1.35}px ${Mc}`,j.fillText(M[0],0,0);let he=j.measureText(M[0]).width;if(j.fillRect(0,Ve*0.22,he*1.05,Math.max(1.5,O/400)),j.restore(),M[2]>=0)j.fillStyle="rgba(255,226,60,.42)",j.save(),j.translate(Le-O*0.01,X*0.145+Ve*(M[2]+1.25)),j.rotate(-0.01),j.fillRect(0,0,O*mt(0.36,0.6),Ve*0.7),j.restore();return j.fillStyle="#1b3a8c",j.font=`700 ${Ve*0.95}px ${Mc}`,M[1].forEach((Ce,Te)=>{j.save(),j.translate(Le,X*0.145+Ve*(Te+2)-Ve*0.15),j.rotate(mt(-0.012,0.008)),j.globalAlpha=0.9,j.fillText(Ce,0,0),j.restore()}),se(j,M[3],I==="l"?O*0.22:O*0.8,X*0.8,O*0.16),j.fillStyle="#9a8c70",j.font=`600 ${O*0.03}px ${dl}`,j.textAlign=I==="l"?"left":"right",j.fillText(String(B),I==="l"?O*0.06:O*0.94,X*0.965),ne},ke=(M)=>{let I=Math.round(M*1.4),B=hi(M,I),O=B.getContext("2d");Fe(O,M,I,"l",!1),O.textAlign="center";let X=M*0.46,ne=O.createLinearGradient(X-M*0.1,0,X+M*0.1,0);if(ne.addColorStop(0,"#8a6a2a"),ne.addColorStop(0.5,"#d9b866"),ne.addColorStop(1,"#8a6a2a"),O.strokeStyle=ne,O.lineWidth=M*0.003,O.strokeRect(M*0.1,I*0.1,M*0.72,I*0.8),O.fillStyle="#0d2448",O.font=`700 ${M*0.11}px ${fl}`,"letterSpacing"in O)O.letterSpacing=`${M*0.008}px`;if(O.fillText("AZ PREP",X,I*0.44),O.fillStyle=ne,O.fillRect(X-M*0.13,I*0.47,M*0.26,M*0.004),"letterSpacing"in O)O.letterSpacing=`${M*0.006}px`;if(O.fillStyle="#5a6b85",O.font=`600 ${M*0.026}px ${dl}`,O.fillText("OXU · УЧЁБА · STUDY",X,I*0.52),O.font=`italic 500 ${M*0.036}px ${fl}`,"letterSpacing"in O)O.letterSpacing="0px";return O.fillStyle="#7a6a50",O.fillText("Volume I",X,I*0.79),B},Ze=(M)=>{let I=Math.round(M*1.4),B=hi(M,I),O=B.getContext("2d");return Fe(O,M,I,"l",!1),O.textAlign="center",O.fillStyle="#0d2448",O.font=`italic 600 ${M*0.05}px ${fl}`,O.fillText({az:"Bu kitabın sahibi",ru:"Эта книга принадлежит",en:"This book belongs to"}[i]||"Bu kitabın sahibi",M*0.46,I*0.42),O.fillStyle="rgba(13,36,72,.35)",O.fillRect(M*0.2,I*0.5,M*0.52,Math.max(1,M/500)),B},Je=(M)=>{let I=Math.round(M*1.4),B=hi(M,I),O=B.getContext("2d");Fe(O,M,I,"r");let X=new Date;return O.fillStyle="#7d6e52",O.font=`700 ${I*0.03}px ${Mc}`,O.textAlign="right",O.fillText(String(X.getDate()).padStart(2,"0")+"."+String(X.getMonth()+1).padStart(2,"0")+"."+X.getFullYear(),M*0.93,I*0.105),B},ge=new Di;b.add(ge);let ft=(M)=>(M.castShadow=M.receiveShadow=!0,M),ct=V([1.2,1.6]),ot=(M,I)=>{let B=m(M);if(I){if(B.wrapS=B.wrapT=Dn,I.u)B.repeat.x=-1,B.offset.x=1;if(I.v)B.repeat.y=-1,B.offset.y=1}return new Ii({map:B,roughness:0.92,metalness:0,normalMap:oe,normalScale:new me(0.18,0.18),envMapIntensity:0.6})},St=new Ii({color:"#f3ecdb",roughness:0.95}),_t=ft(new it(new Mi(n+o,s,r+2*o),ct));_t.position.set((n+o)/2,s/2,0),ge.add(_t);let Ft=ft(new it(new Mi(n-0.006,h,r),[K,St,St,St,K,K]));Ft.position.set(n/2-0.003+0.006,s+h/2,0),ge.add(Ft);let zt=c.page,Pt=zt,Si=Math.round(zt*1.4),Gt=Je(Pt),$t=ft(new it(new on(n-0.006,r).rotateX(-Math.PI/2),ot(Gt)));$t.position.set(n/2+0.003,s+h+0.0004,0),ge.add($t);let ui=new Di;ui.position.set(0,g,0),ge.add(ui);let kt=new Di;ui.add(kt);let Ui=ft(new it(new Mi(n-0.006,v,r),[K,St,St,St,K,K]));Ui.position.set(n/2+0.003,v/2,0),kt.add(Ui);let F=ft(new it(new on(n-0.006,r).rotateX(Math.PI/2),ot(Ze(c.leaf*2),{u:1,v:1})));F.position.set(n/2+0.003,-0.0004,0),kt.add(F);let Oi=ft(new it(new Mi(n+o,s,r+2*o),[ct,ct,H,ct,ct,ct]));Oi.position.set((n+o)/2,v+s/2,0),kt.add(Oi);let gt=20,Dt=new Qe,be=new Float32Array(gt*2*3),wt=new Float32Array(gt*2*2),je=[];for(let M=0;M<gt;M++)if(wt.set([M/(gt-1)*2,0,M/(gt-1)*2,1.6],M*4),M<gt-1){let I=M*2;je.push(I,I+1,I+2,I+1,I+3,I+2)}Dt.setAttribute("position",new Rt(be,3)),Dt.setAttribute("uv",new Rt(wt,2)),Dt.setIndex(je);let rt=V([1,1]);rt.side=Ai;let fi=ft(new it(Dt,rt));ge.add(fi);let T=r/2+o;function x(M){let B=s/2,O=v+s/2,X=-O*Math.sin(M),ne=g+O*Math.cos(M),j=(-0.001+X)/2,Ve=(B+ne)/2,Le=X- -0.001,he=ne-B,Ce=Math.hypot(Le,he),Te=Ce*0.42+0.004,Ne=j+-he/(Ce||1)*Te,Ue=Ve+Le/(Ce||1)*Te;for(let nt=0;nt<gt;nt++){let Ke=nt/(gt-1),Me=1-Ke,bt=Me*Me*-0.001+2*Me*Ke*Ne+Ke*Ke*X,Vt=Me*Me*B+2*Me*Ke*Ue+Ke*Ke*ne;be.set([bt,Vt,-T,bt,Vt,T],nt*6)}Dt.attributes.position.needsUpdate=!0,Dt.computeVertexNormals(),Dt.computeBoundingSphere()}let k=[];for(let M=0;M<f;M++){let{sx:I,sy:B}=c,O=new Qe,X=new Float32Array((I+1)*(B+1)*3),ne=new Float32Array((I+1)*(B+1)*2),j=[];for(let nt=0;nt<=B;nt++)for(let Ke=0;Ke<=I;Ke++){let Me=nt*(I+1)+Ke;ne[Me*2]=Ke/I,ne[Me*2+1]=1-nt/B}for(let nt=0;nt<B;nt++)for(let Ke=0;Ke<I;Ke++){let Me=nt*(I+1)+Ke,bt=Me+1,Vt=Me+I+1,yn=Vt+1;j.push(Me,Vt,bt,bt,Vt,yn)}O.setAttribute("position",new Rt(X,3)),O.setAttribute("uv",new Rt(ne,2)),O.setIndex(j);let Ve=fe(De[M*2%De.length],"r",2*M+3,c.leaf),Le=M===f-1?ke(c.leaf*2):fe(De[(M*2+1)%De.length],"l",2*M+4,c.leaf),he=ot(Ve);he.side=Bi;let Ce=ot(Le,{u:1});Ce.side=Lt;let Te=ft(new it(O,he)),Ne=ft(new it(O,Ce));ui.add(Te,Ne);let Ue={g:O,pos:X,nx:I,ny:B,d:(M+0.5)*p,p:0,dirty:!0,a:Te,b:Ne};k.push(Ue),ce(Ue,0,0,0,1)}function ce(M,I,B,O,X){let{nx:ne,ny:j,pos:Ve,d:Le}=M,he=(n-0.006)/ne;for(let Ce=0;Ce<=j;Ce++){let Te=Ce/j,Ne=(Te-0.5)*r,Ue=Le*Math.sin(I),nt=-Le*Math.cos(I);for(let Ke=0;Ke<=ne;Ke++){let Me=Ke/ne,bt=(Ce*(ne+1)+Ke)*3;Ve[bt]=Ue,Ve[bt+1]=nt,Ve[bt+2]=Ne;let Vt=I+(B-I)*Math.pow(Me,1.6)+X*O*Me*Me*Te;Ue+=he*Math.cos(Vt),nt+=he*Math.sin(Vt)}}M.g.attributes.position.needsUpdate=!0,M.g.computeVertexNormals(),M.g.computeBoundingSphere()}function ie(M,I,B){let O=yc(I),X=B>0?O:1-O,ne=0.2*Math.sin(2*Math.PI*I),j=Sc(X+B*ne);ce(M,Math.PI*X,Math.PI*j,0.55*Math.sin(Math.PI*I),B)}let pe=["AZ PREP welcomes you","AZ PREP приветствует вас","AZ PREP sizi salamlayır!"],_e=0.16,Z=0.78,ee=(M)=>0.27+M*0.145,ue=pe.map((M,I)=>{let B=Math.round(Pt*Z),O=Math.round(Pt*0.14),X=Pt*0.085,ne=hi(8,8).getContext("2d"),j=()=>(ne.font=`400 ${X}px ${Bp}`,ne.measureText(M).width);while(j()>B*0.94&&X>20)X*=0.95;let Ve=hi(B,O),Le=Ve.getContext("2d"),he=O*0.66,Ce=(Wt)=>{let Sn=B*0.01;Le.font=`400 ${X}px ${Bp}`;for(let Ls of M){let Ti=Le.measureText(Ls).width;Le.save(),Le.translate(Sn,he+mt(-X*0.015,X*0.015)),Le.rotate(mt(-0.012,0.012));let en=mt(0.97,1.03);if(Le.scale(en,en),Le.globalAlpha=Wt?0.22:mt(0.86,1),Le.fillStyle=Le.strokeStyle=Wt?"#2a3d78":"#0e1d4a",Wt)Le.filter=`blur(${Math.max(1,X*0.025)}px)`;if(Le.fillText(Ls,0,0),!Wt)Le.lineWidth=X*mt(0.006,0.022),Le.strokeText(Ls,0,0);Le.restore(),Sn+=Ti*mt(0.99,1.02)}};Ce(!0),Ce(!1);let Te=hi(B,O),Ne=Te.getContext("2d"),Ue=m(Te),nt=Le.getImageData(0,0,B,O).data,Ke=new Float32Array(B),Me=new Float32Array(B),bt=0;for(let Wt=0;Wt<B;Wt++){Ke[Wt]=-1;for(let Sn=0;Sn<O;Sn++)if(nt[(Sn*B+Wt)*4+3]>90){if(Ke[Wt]<0)Ke[Wt]=Sn;Me[Wt]=Sn}if(Ke[Wt]>=0)bt=Wt}let Vt=new Float32Array(B+1);for(let Wt=0;Wt<B;Wt++)Vt[Wt+1]=Vt[Wt]+(Ke[Wt]>=0?1:0.28);let yn=new Ii({map:Ue,transparent:!0,depthWrite:!1,roughness:0.55,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Jo=(n-0.006)*B/Pt,gl=r*O/Si,Mn=new it(new on(Jo,gl).rotateX(-Math.PI/2),yn);Mn.receiveShadow=!0;let Ps=Pt*_e,Ko=Si*ee(I);return Mn.position.set(0.003+(Ps+B/2)/Pt*(n-0.006),s+h+0.0009,-r/2+(Ko+O/2)/Si*r),ge.add(Mn),{full:Ve,vx:Ne,t:Ue,lw:B,lh:O,top:Ke,bot:Me,last:bt+3,cum:Vt,x0:Ps,y0:Ko,shown:0,base:he}}),He=(M,I)=>new C(0.003+M/Pt*(n-0.006),s+h+0.001,-r/2+I/Si*r);function R(M,I){if(I=Math.min(M.last,Math.round(I)),I<=M.shown)return;M.vx.drawImage(M.full,M.shown,0,I-M.shown,M.lh,M.shown,0,I-M.shown,M.lh),M.shown=I,M.t.needsUpdate=!0}function Q(M,I){let B=M.cum[M.last]*I,O=0,X=M.last;while(O<X){let ne=O+X>>1;if(M.cum[ne]<B)O=ne+1;else X=ne}return O}let te=new Di,le=new Di;te.add(le),b.add(te);let Ee=new vn({color:"#0c2350",metalness:0.25,roughness:0.28,clearcoat:1,clearcoatRoughness:0.06,envMapIntensity:1.6}),Re=new vn({color:"#0b0b10",metalness:0.1,roughness:0.35,clearcoat:1,clearcoatRoughness:0.1,envMapIntensity:1.2}),Pe=new vn({color:"#e2bd62",metalness:1,roughness:0.22,envMapIntensity:2.2}),xe=new vn({color:"#d8d2c4",metalness:1,roughness:0.18,envMapIntensity:2.2}),et=(M,I,B=40)=>ft(new it(new Ya(M.map((O)=>new me(O[0],O[1])),B),I)),We=0.82;{let M=et([[0,0],[0.0025,0.004],[0.009,0.02],[0.016,0.045],[0.02,0.075],[0.021,0.092],[0,0.092]],Pe,32);M.scale.set(1,1,0.42),le.add(M);let I=et([[0,0.012],[0.004,0.02],[0.008,0.036],[0,0.036]],xe,24);I.scale.set(1,1,0.46),I.position.z=0.001,le.add(I);let B=new it(new Mi(0.0009,0.045,0.012),new Ii({color:"#1b140a",roughness:0.6}));B.position.set(0,0.024,0),le.add(B);let O=new it(new Ms(0.0028,12,8),new Ii({color:"#1b140a"}));O.scale.set(1,1,2.6),O.position.set(0,0.047,0),le.add(O);let X=et([[0,0.03],[0.006,0.05],[0.012,0.092],[0,0.092]],Re,20);X.scale.set(1,1,0.5),X.position.z=-0.005,le.add(X),le.add(et([[0,0.088],[0.019,0.09],[0.021,0.1],[0.022,0.17],[0.0255,0.2],[0,0.2]],Re)),le.add(et([[0,0.2],[0.0275,0.2],[0.0285,0.205],[0.0285,0.214],[0.0275,0.218],[0,0.218]],Pe)),le.add(et([[0,0.218],[0.029,0.218],[0.031,0.26],[0.0315,0.5],[0.0305,0.56],[0,0.56]],Ee,48)),le.add(et([[0,0.53],[0.0335,0.53],[0.0345,0.55],[0.0345,0.565],[0.0335,0.57],[0,0.57]],Pe)),le.add(et([[0,0.57],[0.0335,0.57],[0.034,0.7],[0.0325,0.78],[0.026,0.81],[0.014,0.822],[0,0.826]],Ee,48)),le.add(et([[0,0.806],[0.016,0.806],[0.017,0.814],[0.011,0.823],[0,0.826]],Pe));let ne=ft(new it(new Mi(0.008,0.2,0.004),Pe));ne.position.set(0,0.69,0.036),le.add(ne);let j=ft(new it(new Ms(0.0065,16,12),Pe));j.position.set(0,0.595,0.037),le.add(j)}te.visible=!1;let Ae=[];for(let M=0;M<c.ghosts;M++){let I=le.clone();I.traverse((O)=>{if(O.isMesh)O.material=O.material.clone(),O.material.transparent=!0,O.material.opacity=0.14,O.material.depthWrite=!1,O.castShadow=!1});let B=new Di;B.add(I),B.visible=!1,b.add(B),Ae.push(B)}let ht=[],Qt=new C(0,1,0),ln=new C(0.4,0.82,0.42).normalize(),Es=new Kt().setFromUnitVectors(Qt,ln),qo=new Kt,Rs=new si;function Yo(M,I=0,B=0,O=0){te.position.copy(M),Rs.set(O+I*0.6,B,I),qo.setFromEuler(Rs),te.quaternion.copy(Es).premultiply(qo)}let Pn=(()=>{let M=a?512:1024,I=hi(M,M),B=I.getContext("2d");B.fillStyle="#24160d",B.fillRect(0,0,M,M);let O=hi(3,160),X=O.getContext("2d");for(let ne=0;ne<160;ne++){let j=Math.random();X.fillStyle=`rgba(${j<0.5?0:120},${j<0.5?0:70},${j<0.5?0:35},${Math.abs(j-0.5)*0.5})`,X.fillRect(0,ne,3,1)}B.imageSmoothingEnabled=!0,B.drawImage(O,0,0,M,M),y(B,M,M,8,0.25),B.globalAlpha=0.4;for(let ne=0;ne<26;ne++){B.strokeStyle="rgba(10,5,2,.5)",B.lineWidth=mt(0.5,2),B.beginPath();let j=Math.random()*M;B.moveTo(0,j),B.bezierCurveTo(M*0.3,j+mt(-20,20),M*0.7,j+mt(-20,20),M,j+mt(-8,8)),B.stroke()}return m(I,{rep:[3,3]})})(),Ur=new it(new on(16,16).rotateX(-Math.PI/2).rotateY(Math.PI/2),new vn({map:Pn,color:"#8a6a55",roughness:0.62,clearcoat:0.35,clearcoatRoughness:0.3,envMapIntensity:0.25}));Ur.receiveShadow=!0,b.add(Ur);let bi=new ko("#ffdcae",0,0,0.62,0.75,1.4);bi.position.set(-1.5,3.4,2),bi.castShadow=!0,bi.shadow.mapSize.set(c.shadow,c.shadow),bi.shadow.bias=-0.0002,bi.shadow.normalBias=0.012,bi.shadow.radius=5,bi.shadow.camera.near=1.2,bi.shadow.camera.far=7,b.add(bi,bi.target);let Cs=new Go("#b9cdf5","#2a1a10",0);b.add(Cs);let Wn=new Vo("#a7c6ff",0);Wn.position.set(2.2,1.6,-2.6),b.add(Wn);let Or=new Lr("#ffb870",0,4,2);b.add(Or);let Br=a?140:260,Xn=new Float32Array(Br*3),Zo=new Float32Array(Br);for(let M=0;M<Br;M++)Xn.set([mt(-1.6,1.6),mt(0.1,2.2),mt(-1.4,1.2)],M*3),Zo[M]=Math.random();let zr=new Qe;zr.setAttribute("position",new Rt(Xn,3)),zr.setAttribute("aSeed",new Rt(Zo,1));let Gr=new oi({transparent:!0,depthWrite:!1,blending:kr,uniforms:{uT:{value:0},uPR:{value:S.getPixelRatio()},uA:{value:0}},vertexShader:`attribute float aSeed;uniform float uT,uPR;varying float vA;void main(){vec3 p=position;p.x+=sin(uT*.13+aSeed*40.)*.15;p.y+=sin(uT*.09+aSeed*17.)*.12;p.z+=cos(uT*.11+aSeed*23.)*.15;
      vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=(1.5+aSeed*2.5)*uPR*(2.2/-mv.z);vA=.35+.65*sin(uT*.7+aSeed*30.)*.5+.5;}`,fragmentShader:"uniform float uA;varying float vA;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,0.,d);gl_FragColor=vec4(vec3(1.,.86,.66)*a*vA*uA*.55,1.);}"});b.add(new er(zr,Gr));let cn=null;function pl(){ge.updateMatrixWorld(!0);let M=c.parts,I=new Float32Array(M*3),B=new Float32Array(M*3),O=new Float32Array(M),X=new Float32Array(M*3),ne=new C,j=new C,Ve=kt.rotation.z<0.5,Le=Ve?n+o:2*(n+o),he=Ve?0:-(n+o),Ce=Ve?g+v+s:g+0.02,Te=ge.localToWorld(new C(he+Le/2,Ce/2,0)),Ne=[[1,0.8,0.45],[1,0.9,0.72],[1,0.72,0.35],[1,0.95,0.85],[0.35,0.78,1],[1,0.42,0.42],[0.5,0.88,0.5]],Ue=[30,30,18,14,3,2.5,2.5],nt=Ue.reduce((Ti,en)=>Ti+en);for(let Ti=0;Ti<M;Ti++){ne.set(he+Math.random()*Le,Math.random()*Ce,(Math.random()-0.5)*(r+2*o)),ge.localToWorld(ne),I.set([ne.x,ne.y,ne.z],Ti*3),j.copy(ne).sub(Te),j.y+=mt(0.02,0.12),j.normalize();let en=Math.random()<0.35,Ds=en?mt(0.15,0.6):mt(0.6,2.4);B.set([j.x*Ds+mt(-0.25,0.25),j.y*Ds+mt(0.1,0.6),j.z*Ds+mt(-0.25,0.25)],Ti*3),O[Ti]=Math.random();let zp=Math.random()*nt,xl=0;while((zp-=Ue[xl])>0)xl++;X.set(Ne[xl],Ti*3)}let Ke=new Qe;Ke.setAttribute("position",new Rt(I,3)),Ke.setAttribute("aV",new Rt(B,3)),Ke.setAttribute("aSeed",new Rt(O,1)),Ke.setAttribute("aCol",new Rt(X,3));let Me=(Ti,en)=>new oi({transparent:!0,depthWrite:!1,blending:kr,uniforms:{uT:{value:0},uPR:{value:S.getPixelRatio()},uLag:{value:Ti},uA:{value:en},uH:{value:innerHeight}},vertexShader:`attribute vec3 aV,aCol;attribute float aSeed;uniform float uT,uPR,uLag,uH;varying vec3 vC;varying float vA;
        void main(){float t=max(uT-uLag,0.);float life=clamp(t/(1.4+aSeed*1.6),0.,1.);float k=1.6;vec3 p=position+aV*(1.-exp(-k*t))/k;
        p.y-=.05*t*t;p.x+=sin(t*1.7+aSeed*31.)*.06*t;p.z+=cos(t*1.3+aSeed*17.)*.06*t;p.y+=sin(t*2.1+aSeed*9.)*.03*t;
        vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;float sz=(.6+aSeed*1.6)*(1.+2.*exp(-t*3.));
        gl_PointSize=sz*uPR*uH*.0042/-mv.z;vC=aCol;vA=pow(1.-life,1.4)*smoothstep(0.,.04,t);}`,fragmentShader:`uniform float uA;varying vec3 vC;varying float vA;void main(){float d=length(gl_PointCoord-.5);float core=exp(-d*d*40.);float halo=exp(-d*d*9.)*.35;
        gl_FragColor=vec4(vC*(core+halo)*vA*uA,1.);}`}),bt=new er(Ke,Me(0,1)),Vt=new er(Ke,Me(0.045,0.4)),yn=new er(Ke,Me(0.09,0.18));bt.frustumCulled=Vt.frustumCulled=yn.frustumCulled=!1,b.add(bt,Vt,yn);let Jo=c.frags,gl=new Ii({map:m(fe(De[0],"r",1,256)),side:Ai,roughness:0.9}),Mn=new Rr(new on(1,1),gl,Jo);Mn.castShadow=!0,Mn.frustumCulled=!1;let Ps=[],Ko=new st,Wt=new ye("#24427a"),Sn=new ye("#ffffff"),Ls=new ye("#efe4cc");for(let Ti=0;Ti<Jo;Ti++){ne.set(he+Math.random()*Le,Math.random()*Ce,(Math.random()-0.5)*r),ge.localToWorld(ne),j.copy(ne).sub(Te),j.y+=0.1,j.normalize();let en=mt(0.9,2.6),Ds=Math.random()<0.12;Ps.push({p:ne.clone(),v:new C(j.x*en+mt(-0.3,0.3),j.y*en+mt(0.2,0.9),j.z*en+mt(-0.3,0.3)),r:new si(mt(0,6),mt(0,6),mt(0,6)),w:new C(mt(-6,6),mt(-6,6),mt(-6,6)),sx:mt(0.02,0.075),sy:mt(0.015,0.055),ph:mt(0,6)}),Mn.setColorAt(Ti,Ds?Wt:Math.random()<0.5?Sn:Ls)}b.add(Mn),cn={t0:null,mats:[bt.material,Vt.material,yn.material],im:Mn,fr:Ps,ob:Ko,center:Te,objs:[bt,Vt,yn,Mn]}}function ml(M,I){for(let ne of cn.mats)ne.uniforms.uT.value=M;let{fr:B,ob:O,im:X}=cn;for(let ne=0;ne<B.length;ne++){let j=B[ne];j.v.multiplyScalar(Math.exp(-1.5*I)),j.v.y-=0.6*I,j.v.x+=Math.sin(M*3+j.ph)*0.4*I,j.p.addScaledVector(j.v,I),j.r.x+=j.w.x*I,j.r.y+=j.w.y*I,j.r.z+=j.w.z*I;let Ve=Sc(1-(M-1.2)/1.2);O.position.copy(j.p),O.rotation.copy(j.r),O.scale.set(j.sx*Ve+0.0001,j.sy*Ve+0.0001,1),O.updateMatrix(),X.setMatrixAt(ne,O.matrix)}X.instanceMatrix.needsUpdate=!0}let Is=new C,_=new C,D=(M,I)=>{let B=P.fov*Math.PI/180,O=P.aspect;return Math.max(I/2/Math.tan(B/2),M/2/(Math.tan(B/2)*O))};function q(M,I,B,O,X,ne){Is.set(O,X,ne),_.set(O+B*Math.cos(I)*Math.sin(M),X+B*Math.sin(I),ne+B*Math.cos(I)*Math.cos(M)),P.position.copy(_),P.lookAt(Is)}let z=innerWidth/innerHeight<0.9,N={open:2,openE:3.6,leaf0:2.85,write0:5.45,back0:9.75,close0:0,boom:0},ve=f>6?0.13:0.2,Be=0.78,de=[];{let M=N.write0;for(let I=0;I<3;I++){let B=Math.min(1.25,Math.max(0.85,ue[I].cum[ue[I].last]/Pt*1.25));de.push({a:M,b:M+B}),M+=B+0.42}N.penOut=M-0.42+0.12}N.back0=Math.max(N.back0,N.penOut+0.5);let Ie=f>6?0.1:0.16,Xe=0.72;N.close0=N.back0+(f-1)*Ie+Xe-0.05,N.boom=N.close0+1.05,N.reveal=N.boom+0.85,N.end=N.boom+2.6;let Ye=null,dt=!1,ze=!1,pt,Ut=new Promise((M)=>pt=M);function Ct(M){let I=Math.sin(M*1.1)*0.006;ge.position.y=0.055+I+(1-Op(Xt(M,0,1.8)))*0.12,ge.rotation.y=ti(-0.18,0,ji(Xt(M,0,N.openE)))+ti(0,0.06,ji(Xt(M,N.close0,N.boom)));let B=0;if(M<N.close0){let X=Xt(M,N.open,N.openE);if(B=Math.PI*yc(X),X>=1)B=Math.PI-Math.sin(Xt(M,N.openE,N.openE+0.35)*Math.PI)*0.025}else{let X=Xt(M,N.close0,N.boom-0.05);B=Math.PI*(1-yc(X))}kt.rotation.z=B,x(B);let O=Math.sin(B/2)**2;return ge.position.x=ti(-n/2,0,O),k.forEach((X,ne)=>{let j=N.leaf0+ne*ve,Ve=N.back0+(f-1-ne)*Ie,Le,he;if(M<Ve)Le=Xt(M,j,j+Be-ne*0.012),he=1;else Le=Xt(M,Ve,Ve+Xe),he=-1;let Ce=he+":"+Le.toFixed(4);if(Ce===X.k)return;if(X.k=Ce,Le<=0&&he>0||Le>=1&&he<0){if(X.p!==0)ce(X,0,0,0,1),X.p=0;return}if(Le>=1&&he>0){if(X.p!==1)ce(X,Math.PI,Math.PI,0,1),X.p=1;return}X.p=0.5,ie(X,Le,he)}),B}function Et(M){let I=de[0],B=de[2];if(M<I.a-0.62||M>N.penOut+0.65||Ye!==null){te.visible=!1,Ae.forEach((he)=>he.visible=!1);return}te.visible=!0,ge.updateMatrixWorld(!0);let O=(he)=>{let Ce=ue[he],Te=0;while(Te<Ce.lw&&Ce.top[Te]<0)Te++;return ge.localToWorld(He(Ce.x0+Te,Ce.y0+(Ce.top[Te]+Ce.bot[Te])/2))},X,ne=0,j=0,Ve=0;if(M<I.a){let he=ji(Xt(M,I.a-0.62,I.a)),Ce=O(0),Te=Ce.clone().add(new C(1.9,1.5,1.1)),Ne=Ce.clone().add(new C(0.9,0.9,-0.2));X=new C().copy(Te).multiplyScalar((1-he)**2).addScaledVector(Ne,2*he*(1-he)).addScaledVector(Ce,he*he).add(new C(0,0.004*(1-he),0)),j=(1-he)*1.4,Ve=(1-he)*-0.5}else if(M>N.penOut){ue.forEach((nt)=>R(nt,nt.last));let he=ue[2],Ce=Xt(M,N.penOut,N.penOut+0.65),Te=ji(Xt(Ce,0,0.3)),Ne=ji(Xt(Ce,0.2,1));X=ge.localToWorld(He(he.x0+he.last,he.y0+he.lh*0.5)).clone().add(new C(0,Te*0.06,0)).add(new C(2.2,1.6,0.5).multiplyScalar(Ne*Ne)),j=-Ne*1.2,Ve=Ne*0.4}else{let he=de.findIndex((Ne)=>M<Ne.b);if(he<0)he=2;for(let Ne=0;Ne<he;Ne++)R(ue[Ne],ue[Ne].last);let Ce=de[he],Te=ue[he];if(M<Ce.a){let Ne=de[he-1],Ue=Xt(M,Ne.b,Ce.a),nt=ge.localToWorld(He(ue[he-1].x0+ue[he-1].last,ue[he-1].y0+ue[he-1].lh*0.5)),Ke=O(he);X=nt.clone().lerp(Ke,ji(Ue)),X.y+=Math.sin(Math.PI*Ue)*0.05,ne=Math.sin(Ue*Math.PI)*0.05}else{let Ne=Xt(M,Ce.a,Ce.b),Ue=Q(Te,ji(Ne)*0.96+Ne*0.04);R(Te,Ue);let nt=Math.min(Ue,Te.lw-1),Ke=Te.top[nt],Me=Te.bot[nt];if(Ke<0)Ke=Te.base-8,Me=Te.base;let bt=Ue*0.32,Vt=Ke+(Me-Ke)*(0.5+0.5*Math.sin(bt));if(Te.py=Te.py===void 0?Vt:ti(Te.py,Vt,0.45),X=ge.localToWorld(He(Te.x0+Ue,Te.y0+Te.py)),ne=Math.sin(bt)*0.035,Ne>=1)R(Te,Te.last)}}if(Yo(X,ne,j,Ve),ht.unshift(te.position.clone(),te.quaternion.clone()),ht.length>12)ht.length=12;let Le=ht.length>2?ht[0].distanceTo(ht[2]):0;Ae.forEach((he,Ce)=>{let Te=ht[(Ce+1)*2],Ne=ht[(Ce+1)*2+1];if(!Te||Le<0.012){he.visible=!1;return}he.visible=!0,he.position.copy(Te),he.quaternion.copy(Ne),he.children[0].traverse((Ue)=>{if(Ue.isMesh)Ue.material.opacity=Math.min(0.18,Le*2.2)*(1-Ce/c.ghosts)})})}function di(M,I){let B=Math.sin(I/2)**2,O=D((n+o)*1.45,(r+2*o)*1.05),X=D(2*(n+o)*1.12,r*1),ne=z?D((n+o)*1.18,r*0.9):X*0.86,j=ti(0.62,0.3,ji(Xt(M,0,2))),Ve=ti(0.5,0.78,ji(Xt(M,0,2))),Le=ti(O*1.75,O,ji(Xt(M,0,2.2))),he=0,Ce=0.08,Te=0.04,Ne=ji(Xt(M,N.open,N.write0));j=ti(j,-0.03,Ne)+Math.sin(Xt(M,N.open,N.write0)*Math.PI)*-0.22,Ve=ti(Ve,z?1.18:1.08,Ne),Le=ti(Le,ne,Ne),he=ti(he,z?n*0.5:n*0.14,Ne),Te=ti(Te,-0.02,Ne);let Ue=ji(Xt(M,N.penOut,N.boom));if(j=ti(j,0.28,Ue),Ve=ti(Ve,0.72,Ue),Le=ti(Le,ti(X,O,0.5)*1.05,Ue),he=ti(he,0,Ue),Te=ti(Te,0.03,Ue),M>N.boom){let nt=ji(Xt(M,N.boom+0.1,N.boom+1.9));Le*=1-0.72*nt,Ve=ti(Ve,0.55,nt),P.fov=ti(32,52,nt),P.updateProjectionMatrix()}j+=Math.sin(M*0.35)*0.015,Ve+=Math.sin(M*0.27)*0.008,q(j,Ve,Le,he,Ce+ge.position.y-0.055,Te)}function Ge(M){let I=Op(Xt(M,0,1.6));bi.intensity=38*I,Cs.intensity=0.45*I,Wn.intensity=1.4*I,Gr.uniforms.uA.value=I,b.environmentIntensity=0.32*I,bi.target.position.set(ge.position.x*0.3+0.2,0,0)}function pi(){if(Ye!==null||ze)return;let M=Hi();if(M>=N.boom)return;Ye=M}e.querySelector(".i3-skip")?.addEventListener("click",(M)=>{M.stopPropagation(),pi()});let vt=(M)=>{if(M.key==="Escape"||M.key==="Enter"||M.key===" ")pi()};addEventListener("keydown",vt);let hn=()=>{if(P.aspect=innerWidth/innerHeight,P.updateProjectionMatrix(),S.setSize(innerWidth,innerHeight),cn)cn.mats.forEach((M)=>M.uniforms.uH.value=innerHeight)};addEventListener("resize",hn);let jt=null,qn=0,un=0,Vi=0,yt=1,qt=null,Hi=()=>qn;function It(M){if(ze)return;if(requestAnimationFrame(It),M=t.now?t.now():performance.now(),jt===null)jt=M;let I=(M-jt)/1000,B=Math.min(0.05,Math.max(0,I-qn));if(qn=I,un++>20&&un<120){if(B>0.034)Vi++;if(Vi>25&&S.getPixelRatio()>1)S.setPixelRatio(1),Vi=0;else if(Vi>25)bi.shadow.mapSize.set(1024,1024),Vi=-999}let O=I;if(Ye!==null){if(qt===null)qt=I,N.boom=I+0.05,N.reveal=N.boom+0.55,N.end=N.boom+1.9}let X=Ye!==null&&!cn?kt.rotation.z:Ct(O);if(Ye===null)Et(O);else te.visible=!1,Ae.forEach((ne)=>ne.visible=!1);if(O>=N.boom&&!cn)pl(),ge.visible=!1,e.classList.add("i3-flash");if(cn){let ne=O-N.boom;ml(ne,B),Or.position.copy(cn.center),Or.intensity=60*Math.exp(-ne*5)*(ne>0?1:0)+6*Math.exp(-ne*1.2)}if(di(O,X),Ge(O),Gr.uniforms.uT.value=O,O>=N.reveal&&!dt)dt=!0,e.classList.add("i3-out"),t.onReveal&&t.onReveal();if(S.render(b,P),O>=N.end)Yt()}function Yt(){if(ze)return;if(ze=!0,removeEventListener("keydown",vt),removeEventListener("resize",hn),!dt)dt=!0,t.onReveal&&t.onReveal();setTimeout(()=>{try{S.dispose(),S.forceContextLoss()}catch(M){}e.remove(),pt()},350)}return x(0),hn(),requestAnimationFrame(It),Ut}export{MV as run};
