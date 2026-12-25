(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Eu=0,Vc=1,Au=2;var Hc=1,Cu=2,Wn=3,li=0,Qe=1,Xn=2,fi=0,Ki=1,eo=2,Gc=3,Wc=4,Ru=5,Ei=100,Iu=101,Pu=102,Lu=103,Du=104,Uu=200,Nu=201,Fu=202,Ou=203,Qo=204,ta=205,Bu=206,ku=207,zu=208,Vu=209,Hu=210,Gu=211,Wu=212,Xu=213,qu=214,Ia=0,Pa=1,La=2,$i=3,Da=4,Ua=5,Na=6,Fa=7,Oa=0,Yu=1,Zu=2,di=0,Ju=1,Ku=2,$u=3,ju=4,Qu=5,tf=6,ef=7;var Xc=300,rs=301,os=302,Ba=303,ka=304,no=306,ea=1e3,Ti=1001,na=1002,bn=1003,nf=1004;var io=1005;var Nn=1006,za=1007;var Di=1008;var On=1009,qc=1010,Yc=1011,Ks=1012,Va=1013,Ui=1014,qn=1015,$s=1016,Ha=1017,Ga=1018,js=1020,Zc=35902,Jc=35899,Kc=1021,$c=1022,Sn=1023,ks=1026,Qs=1027,jc=1028,Wa=1029,Qc=1030,Xa=1031;var qa=1033,so=33776,ro=33777,oo=33778,ao=33779,Ya=35840,Za=35841,Ja=35842,Ka=35843,$a=36196,ja=37492,Qa=37496,tl=37808,el=37809,nl=37810,il=37811,sl=37812,rl=37813,ol=37814,al=37815,ll=37816,cl=37817,hl=37818,ul=37819,fl=37820,dl=37821,pl=36492,ml=36494,gl=36495,xl=36283,_l=36284,yl=36285,vl=36286;var Sr=2300,ia=2301,jo=2302,Pc=2400,Lc=2401,Dc=2402;var sf=3200,rf=3201;var th=0,of=1,pi="",Xe="srgb",ji="srgb-linear",wr="linear",fe="srgb";var Zi=7680;var Uc=519,af=512,lf=513,cf=514,eh=515,hf=516,uf=517,ff=518,df=519,sa=35044;var nh="300 es",Un=2e3,Tr=2001;var ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ic=Math.PI/180,ra=180/Math.PI;function oi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[s&255]+Ge[s>>8&255]+Ge[s>>16&255]+Ge[s>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function Qt(s,t,e){return Math.max(t,Math.min(e,s))}function Fd(s,t){return(s%t+t)%t}function sc(s,t,e){return(1-e)*s+e*t}function Vn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function xe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ht=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hi=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==p||h!==g){let m=1-a,f=l*d+c*p+h*g+u*x,S=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let E=Math.sqrt(v),A=Math.atan2(E,f*S);m=Math.sin(m*A)/E,a=Math.sin(a*A)/E}let _=a*S;if(l=l*m+d*_,c=c*m+p*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*p-c*d,t[e+1]=l*g+h*d+c*u-a*p,t[e+2]=c*g+h*p+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),p=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rc.copy(this).projectOnVector(t),this.sub(rc)}reflect(t){return this.sub(rc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rc=new P,eu=new hi,qt=class s{constructor(t,e,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],x=i[0],m=i[3],f=i[6],S=i[1],v=i[4],_=i[7],E=i[2],A=i[5],C=i[8];return r[0]=o*x+a*S+l*E,r[3]=o*m+a*v+l*A,r[6]=o*f+a*_+l*C,r[1]=c*x+h*S+u*E,r[4]=c*m+h*v+u*A,r[7]=c*f+h*_+u*C,r[2]=d*x+p*S+g*E,r[5]=d*m+p*v+g*A,r[8]=d*f+p*_+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,g=e*u+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(oc.makeScale(t,e)),this}rotate(t){return this.premultiply(oc.makeRotation(-t)),this}translate(t,e){return this.premultiply(oc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},oc=new qt;function ih(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Er(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function pf(){let s=Er("canvas");return s.style.display="block",s}var nu={};function zs(s){s in nu||(nu[s]=!0,console.warn(s))}function mf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var iu=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),su=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Od(){let s={enabled:!0,workingColorSpace:ji,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fe&&(i.r=ai(i.r),i.g=ai(i.g),i.b=ai(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fe&&(i.r=Bs(i.r),i.g=Bs(i.g),i.b=Bs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===pi?wr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return zs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return zs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ji]:{primaries:t,whitePoint:n,transfer:wr,toXYZ:iu,fromXYZ:su,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:iu,fromXYZ:su,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),s}var ae=Od();function ai(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Bs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var bs,oa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{bs===void 0&&(bs=Er("canvas")),bs.width=t.width,bs.height=t.height;let i=bs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=bs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Er("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ai(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bd=0,Vs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ac(i[o].image)):r.push(ac(i[o]))}else r=ac(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function ac(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?oa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var kd=0,lc=new P,on=class s extends ci{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Ti,i=Ti,r=Nn,o=Di,a=Sn,l=On,c=s.DEFAULT_ANISOTROPY,h=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=oi(),this.name="",this.source=new Vs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(lc).x}get height(){return this.source.getSize(lc).y}get depth(){return this.source.getSize(lc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ea:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case na:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ea:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case na:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Xc;on.DEFAULT_ANISOTROPY=1;var Re=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(p+1)/2,E=(f+1)/2,A=(h+d)/4,C=(u+x)/4,L=(g+m)/4;return v>_&&v>E?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=A/n,r=C/n):_>E?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=A/i,r=L/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=C/r,i=L/r),this.set(n,i,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-x)/S,this.z=(d-h)/S,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},aa=class extends ci{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);let i={width:t,height:e,depth:n.depth},r=new on(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Vs(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends aa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ar=class extends on{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=bn,this.minFilter=bn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var la=class extends on{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=bn,this.minFilter=bn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ai=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Pn):Pn.fromBufferAttribute(r,o),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Co.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Co.copy(n.boundingBox)),Co.applyMatrix4(t.matrixWorld),this.union(Co)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(dr),Ro.subVectors(this.max,dr),Ss.subVectors(t.a,dr),ws.subVectors(t.b,dr),Ts.subVectors(t.c,dr),yi.subVectors(ws,Ss),vi.subVectors(Ts,ws),Wi.subVectors(Ss,Ts);let e=[0,-yi.z,yi.y,0,-vi.z,vi.y,0,-Wi.z,Wi.y,yi.z,0,-yi.x,vi.z,0,-vi.x,Wi.z,0,-Wi.x,-yi.y,yi.x,0,-vi.y,vi.x,0,-Wi.y,Wi.x,0];return!cc(e,Ss,ws,Ts,Ro)||(e=[1,0,0,0,1,0,0,0,1],!cc(e,Ss,ws,Ts,Ro))?!1:(Io.crossVectors(yi,vi),e=[Io.x,Io.y,Io.z],cc(e,Ss,ws,Ts,Ro))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qn=[new P,new P,new P,new P,new P,new P,new P,new P],Pn=new P,Co=new Ai,Ss=new P,ws=new P,Ts=new P,yi=new P,vi=new P,Wi=new P,dr=new P,Ro=new P,Io=new P,Xi=new P;function cc(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Xi.fromArray(s,r);let a=i.x*Math.abs(Xi.x)+i.y*Math.abs(Xi.y)+i.z*Math.abs(Xi.z),l=t.dot(Xi),c=e.dot(Xi),h=n.dot(Xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var zd=new Ai,pr=new P,hc=new P,Hs=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):zd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pr.subVectors(t,this.center);let e=pr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(pr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pr.copy(t.center).add(hc)),this.expandByPoint(pr.copy(t.center).sub(hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ti=new P,uc=new P,Po=new P,Mi=new P,fc=new P,Lo=new P,dc=new P,ca=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ti.copy(this.origin).addScaledVector(this.direction,e),ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){uc.copy(t).add(e).multiplyScalar(.5),Po.copy(e).sub(t).normalize(),Mi.copy(this.origin).sub(uc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Po),a=Mi.dot(this.direction),l=-Mi.dot(Po),c=Mi.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(uc).addScaledVector(Po,d),p}intersectSphere(t,e){ti.subVectors(t.center,this.origin);let n=ti.dot(this.direction),i=ti.dot(ti)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ti)!==null}intersectTriangle(t,e,n,i,r){fc.subVectors(e,t),Lo.subVectors(n,t),dc.crossVectors(fc,Lo);let o=this.direction.dot(dc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mi.subVectors(this.origin,t);let l=a*this.direction.dot(Lo.crossVectors(Mi,Lo));if(l<0)return null;let c=a*this.direction.dot(fc.cross(Mi));if(c<0||l+c>o)return null;let h=-a*Mi.dot(dc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Te=class s{constructor(t,e,n,i,r,o,a,l,c,h,u,d,p,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,d,p,g,x,m)}set(t,e,n,i,r,o,a,l,c,h,u,d,p,g,x,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Es.setFromMatrixColumn(t,0).length(),r=1/Es.setFromMatrixColumn(t,1).length(),o=1/Es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,p=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vd,t,Hd)}lookAt(t,e,n){let i=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),bi.crossVectors(n,fn),bi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),bi.crossVectors(n,fn)),bi.normalize(),Do.crossVectors(fn,bi),i[0]=bi.x,i[4]=Do.x,i[8]=fn.x,i[1]=bi.y,i[5]=Do.y,i[9]=fn.y,i[2]=bi.z,i[6]=Do.z,i[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],S=n[3],v=n[7],_=n[11],E=n[15],A=i[0],C=i[4],L=i[8],w=i[12],b=i[1],I=i[5],O=i[9],z=i[13],B=i[2],W=i[6],G=i[10],Z=i[14],k=i[3],ut=i[7],gt=i[11],bt=i[15];return r[0]=o*A+a*b+l*B+c*k,r[4]=o*C+a*I+l*W+c*ut,r[8]=o*L+a*O+l*G+c*gt,r[12]=o*w+a*z+l*Z+c*bt,r[1]=h*A+u*b+d*B+p*k,r[5]=h*C+u*I+d*W+p*ut,r[9]=h*L+u*O+d*G+p*gt,r[13]=h*w+u*z+d*Z+p*bt,r[2]=g*A+x*b+m*B+f*k,r[6]=g*C+x*I+m*W+f*ut,r[10]=g*L+x*O+m*G+f*gt,r[14]=g*w+x*z+m*Z+f*bt,r[3]=S*A+v*b+_*B+E*k,r[7]=S*C+v*I+_*W+E*ut,r[11]=S*L+v*O+_*G+E*gt,r[15]=S*w+v*z+_*Z+E*bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],x=t[7],m=t[11],f=t[15];return g*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*p-n*l*p)+x*(+e*l*p-e*c*d+r*o*d-i*o*p+i*c*h-r*l*h)+m*(+e*c*u-e*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+f*(-i*a*h-e*l*u+e*a*d+i*o*u-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],x=t[13],m=t[14],f=t[15],S=u*m*c-x*d*c+x*l*p-a*m*p-u*l*f+a*d*f,v=g*d*c-h*m*c-g*l*p+o*m*p+h*l*f-o*d*f,_=h*x*c-g*u*c+g*a*p-o*x*p-h*a*f+o*u*f,E=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,A=e*S+n*v+i*_+r*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return t[0]=S*C,t[1]=(x*d*r-u*m*r-x*i*p+n*m*p+u*i*f-n*d*f)*C,t[2]=(a*m*r-x*l*r+x*i*c-n*m*c-a*i*f+n*l*f)*C,t[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*p-n*l*p)*C,t[4]=v*C,t[5]=(h*m*r-g*d*r+g*i*p-e*m*p-h*i*f+e*d*f)*C,t[6]=(g*l*r-o*m*r-g*i*c+e*m*c+o*i*f-e*l*f)*C,t[7]=(o*d*r-h*l*r+h*i*c-e*d*c-o*i*p+e*l*p)*C,t[8]=_*C,t[9]=(g*u*r-h*x*r-g*n*p+e*x*p+h*n*f-e*u*f)*C,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*f+e*a*f)*C,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*p-e*a*p)*C,t[12]=E*C,t[13]=(h*x*i-g*u*i+g*n*d-e*x*d-h*n*m+e*u*m)*C,t[14]=(g*a*i-o*x*i-g*n*l+e*x*l+o*n*m-e*a*m)*C,t[15]=(o*u*i-h*a*i+h*n*l-e*u*l-o*n*d+e*a*d)*C,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,g=r*u,x=o*h,m=o*u,f=a*u,S=l*c,v=l*h,_=l*u,E=n.x,A=n.y,C=n.z;return i[0]=(1-(x+f))*E,i[1]=(p+_)*E,i[2]=(g-v)*E,i[3]=0,i[4]=(p-_)*A,i[5]=(1-(d+f))*A,i[6]=(m+S)*A,i[7]=0,i[8]=(g+v)*C,i[9]=(m-S)*C,i[10]=(1-(d+x))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Es.set(i[0],i[1],i[2]).length(),o=Es.set(i[4],i[5],i[6]).length(),a=Es.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Ln.copy(this);let c=1/r,h=1/o,u=1/a;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,e.setFromRotationMatrix(Ln),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Un,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),p=(n+i)/(n-i),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Un)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Tr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Un,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),p=-(n+i)/(n-i),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Un)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Tr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Es=new P,Ln=new Te,Vd=new P(0,0,0),Hd=new P(1,1,1),bi=new P,Do=new P,fn=new P,ru=new Te,ou=new hi,Fn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ru.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ru,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ou.setFromEuler(this),this.setFromQuaternion(ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gd=0,au=new P,As=new hi,ei=new Te,Uo=new P,mr=new P,Wd=new P,Xd=new hi,lu=new P(1,0,0),cu=new P(0,1,0),hu=new P(0,0,1),uu={type:"added"},qd={type:"removed"},Cs={type:"childadded",child:null},pc={type:"childremoved",child:null},Ve=class s extends ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new P,e=new Fn,n=new hi,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Te},normalMatrix:{value:new qt}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(lu,t)}rotateY(t){return this.rotateOnAxis(cu,t)}rotateZ(t){return this.rotateOnAxis(hu,t)}translateOnAxis(t,e){return au.copy(t).applyQuaternion(this.quaternion),this.position.add(au.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lu,t)}translateY(t){return this.translateOnAxis(cu,t)}translateZ(t){return this.translateOnAxis(hu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Uo.copy(t):Uo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(mr,Uo,this.up):ei.lookAt(Uo,mr,this.up),this.quaternion.setFromRotationMatrix(ei),i&&(ei.extractRotation(i.matrixWorld),As.setFromRotationMatrix(ei),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uu),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qd),pc.child=t,this.dispatchEvent(pc),pc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uu),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,t,Wd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,Xd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Ve.DEFAULT_UP=new P(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=new P,ni=new P,mc=new P,ii=new P,Rs=new P,Is=new P,fu=new P,gc=new P,xc=new P,_c=new P,yc=new Re,vc=new Re,Mc=new Re,si=class s{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Dn.subVectors(t,e),i.cross(Dn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Dn.subVectors(i,e),ni.subVectors(n,e),mc.subVectors(t,e);let o=Dn.dot(Dn),a=Dn.dot(ni),l=Dn.dot(mc),c=ni.dot(ni),h=ni.dot(mc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(o,ii.y),l.addScaledVector(a,ii.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return yc.setScalar(0),vc.setScalar(0),Mc.setScalar(0),yc.fromBufferAttribute(t,e),vc.fromBufferAttribute(t,n),Mc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(yc,r.x),o.addScaledVector(vc,r.y),o.addScaledVector(Mc,r.z),o}static isFrontFacing(t,e,n,i){return Dn.subVectors(n,e),ni.subVectors(t,e),Dn.cross(ni).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Dn.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Rs.subVectors(i,n),Is.subVectors(r,n),gc.subVectors(t,n);let l=Rs.dot(gc),c=Is.dot(gc);if(l<=0&&c<=0)return e.copy(n);xc.subVectors(t,i);let h=Rs.dot(xc),u=Is.dot(xc);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Rs,o);_c.subVectors(t,r);let p=Rs.dot(_c),g=Is.dot(_c);if(g>=0&&p<=g)return e.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Is,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return fu.subVectors(r,i),a=(u-h)/(u-h+(p-g)),e.copy(i).addScaledVector(fu,a);let f=1/(m+x+d);return o=x*f,a=d*f,e.copy(n).addScaledVector(Rs,o).addScaledVector(Is,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},No={h:0,s:0,l:0};function bc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ae.workingColorSpace){if(t=Fd(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=bc(o,r,t+1/3),this.g=bc(o,r,t),this.b=bc(o,r,t-1/3)}return ae.colorSpaceToWorking(this,i),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let n=gf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return ae.workingToColorSpace(We.copy(this),t),Math.round(Qt(We.r*255,0,255))*65536+Math.round(Qt(We.g*255,0,255))*256+Math.round(Qt(We.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(We.copy(this),e);let n=We.r,i=We.g,r=We.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=Xe){ae.workingToColorSpace(We.copy(this),t);let e=We.r,n=We.g,i=We.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL(No);let n=sc(Si.h,No.h,e),i=sc(Si.s,No.s,e),r=sc(Si.l,No.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new Wt;Wt.NAMES=gf;var Yd=0,ui=class extends ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=oi(),this.name="",this.type="Material",this.blending=Ki,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qo,this.blendDst=ta,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(n.blending=this.blending),this.side!==li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qo&&(n.blendSrc=this.blendSrc),this.blendDst!==ta&&(n.blendDst=this.blendDst),this.blendEquation!==Ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ci=class extends ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Oa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Fe=new P,Fo=new ht,Zd=0,rn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sa,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fo.fromBufferAttribute(this,e),Fo.applyMatrix3(t),this.setXY(e,Fo.x,Fo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Vn(e,this.array)),e}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Vn(e,this.array)),e}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Vn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Vn(e,this.array)),e}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),i=xe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),i=xe(i,this.array),r=xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==sa&&(t.usage=this.usage),t}};var Rr=class extends rn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ir=class extends rn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends rn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Jd=0,Mn=new Te,Sc=new Ve,Ps=new P,dn=new Ai,gr=new Ai,ze=new P,Ie=class s extends ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ih(t)?Ir:Rr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return Sc.lookAt(t),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];gr.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(dn.min,gr.min),dn.expandByPoint(ze),ze.addVectors(dn.max,gr.max),dn.expandByPoint(ze)):(dn.expandByPoint(gr.min),dn.expandByPoint(gr.max))}dn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)ze.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ze));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ze.fromBufferAttribute(a,c),l&&(Ps.fromBufferAttribute(t,c),ze.add(Ps)),i=Math.max(i,n.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new P,l[L]=new P;let c=new P,h=new P,u=new P,d=new ht,p=new ht,g=new ht,x=new P,m=new P;function f(L,w,b){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),a[L].add(x),a[w].add(x),a[b].add(x),l[L].add(m),l[w].add(m),l[b].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let L=0,w=S.length;L<w;++L){let b=S[L],I=b.start,O=b.count;for(let z=I,B=I+O;z<B;z+=3)f(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let v=new P,_=new P,E=new P,A=new P;function C(L){E.fromBufferAttribute(i,L),A.copy(E);let w=a[L];v.copy(w),v.sub(E.multiplyScalar(E.dot(w))).normalize(),_.crossVectors(A,w);let I=_.dot(l[L])<0?-1:1;o.setXYZW(L,v.x,v.y,v.z,I)}for(let L=0,w=S.length;L<w;++L){let b=S[L],I=b.start,O=b.count;for(let z=I,B=I+O;z<B;z+=3)C(t.getX(z+0)),C(t.getX(z+1)),C(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new rn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},du=new Te,qi=new ca,Oo=new Hs,pu=new P,Bo=new P,ko=new P,zo=new P,wc=new P,Vo=new P,mu=new P,Ho=new P,Ye=class extends Ve{constructor(t=new Ie,e=new Ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Vo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(wc.fromBufferAttribute(u,t),o?Vo.addScaledVector(wc,h):Vo.addScaledVector(wc.sub(e),h))}e.add(Vo)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(r),qi.copy(t.ray).recast(t.near),!(Oo.containsPoint(qi.origin)===!1&&(qi.intersectSphere(Oo,pu)===null||qi.origin.distanceToSquared(pu)>(t.far-t.near)**2))&&(du.copy(r).invert(),qi.copy(t.ray).applyMatrix4(du),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qi)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],S=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=S,E=v;_<E;_+=3){let A=a.getX(_),C=a.getX(_+1),L=a.getX(_+2);i=Go(this,f,t,n,c,h,u,A,C,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let S=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);i=Go(this,o,t,n,c,h,u,S,v,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],S=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=S,E=v;_<E;_+=3){let A=_,C=_+1,L=_+2;i=Go(this,f,t,n,c,h,u,A,C,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let S=m,v=m+1,_=m+2;i=Go(this,o,t,n,c,h,u,S,v,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Kd(s,t,e,n,i,r,o,a){let l;if(t.side===Qe?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===li,a),l===null)return null;Ho.copy(a),Ho.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ho);return c<e.near||c>e.far?null:{distance:c,point:Ho.clone(),object:s}}function Go(s,t,e,n,i,r,o,a,l,c){s.getVertexPosition(a,Bo),s.getVertexPosition(l,ko),s.getVertexPosition(c,zo);let h=Kd(s,t,e,n,Bo,ko,zo,mu);if(h){let u=new P;si.getBarycoord(mu,Bo,ko,zo,u),i&&(h.uv=si.getInterpolatedAttribute(i,a,l,c,u,new ht)),r&&(h.uv1=si.getInterpolatedAttribute(r,a,l,c,u,new ht)),o&&(h.normal=si.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new P,materialIndex:0};si.getNormal(Bo,ko,zo,d.normal),h.face=d,h.barycoord=u}return h}var Gn=class s extends Ie{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function g(x,m,f,S,v,_,E,A,C,L,w){let b=_/C,I=E/L,O=_/2,z=E/2,B=A/2,W=C+1,G=L+1,Z=0,k=0,ut=new P;for(let gt=0;gt<G;gt++){let bt=gt*I-z;for(let Xt=0;Xt<W;Xt++){let re=Xt*b-O;ut[x]=re*S,ut[m]=bt*v,ut[f]=B,c.push(ut.x,ut.y,ut.z),ut[x]=0,ut[m]=0,ut[f]=A>0?1:-1,h.push(ut.x,ut.y,ut.z),u.push(Xt/C),u.push(1-gt/L),Z+=1}}for(let gt=0;gt<L;gt++)for(let bt=0;bt<C;bt++){let Xt=d+bt+W*gt,re=d+bt+W*(gt+1),ue=d+(bt+1)+W*(gt+1),oe=d+(bt+1)+W*gt;l.push(Xt,re,oe),l.push(re,ue,oe),k+=6}a.addGroup(p,k,w),p+=k,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function as(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ze(s){let t={};for(let e=0;e<s.length;e++){let n=as(s[e]);for(let i in n)t[i]=n[i]}return t}function $d(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function sh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var xf={clone:as,merge:Ze},jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jd,this.fragmentShader=Qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=as(t.uniforms),this.uniformsGroups=$d(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Pr=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wi=new P,gu=new ht,xu=new ht,qe=class extends Pr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ra*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ic*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ra*2*Math.atan(Math.tan(ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,gu,xu),e.subVectors(xu,gu)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ic*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ls=-90,Ds=1,ha=class extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new qe(Ls,Ds,t,e);i.layers=this.layers,this.add(i);let r=new qe(Ls,Ds,t,e);r.layers=this.layers,this.add(r);let o=new qe(Ls,Ds,t,e);o.layers=this.layers,this.add(o);let a=new qe(Ls,Ds,t,e);a.layers=this.layers,this.add(a);let l=new qe(Ls,Ds,t,e);l.layers=this.layers,this.add(l);let c=new qe(Ls,Ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Lr=class extends on{constructor(t=[],e=rs,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ua=class extends Hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Lr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Gn(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qe,blending:fi});r.uniforms.tEquirect.value=e;let o=new Ye(i,r),a=e.minFilter;return e.minFilter===Di&&(e.minFilter=Nn),new ha(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},ri=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},tp={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ri;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Dr=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Wt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ur=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},fa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=sa,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},je=new P,Nr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Vn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Vn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Vn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Vn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Vn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),i=xe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),i=xe(i,this.array),r=xe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new rn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ws=class extends ui{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Us,xr=new P,Ns=new P,Fs=new P,Os=new ht,_r=new ht,_f=new Te,Wo=new P,yr=new P,Xo=new P,_u=new ht,Tc=new ht,yu=new ht,Fr=class extends Ve{constructor(t=new Ws){if(super(),this.isSprite=!0,this.type="Sprite",Us===void 0){Us=new Ie;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new fa(e,5);Us.setIndex([0,1,2,0,2,3]),Us.setAttribute("position",new Nr(n,3,0,!1)),Us.setAttribute("uv",new Nr(n,2,3,!1))}this.geometry=Us,this.material=t,this.center=new ht(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ns.setFromMatrixScale(this.matrixWorld),_f.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Fs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ns.multiplyScalar(-Fs.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;qo(Wo.set(-.5,-.5,0),Fs,o,Ns,i,r),qo(yr.set(.5,-.5,0),Fs,o,Ns,i,r),qo(Xo.set(.5,.5,0),Fs,o,Ns,i,r),_u.set(0,0),Tc.set(1,0),yu.set(1,1);let a=t.ray.intersectTriangle(Wo,yr,Xo,!1,xr);if(a===null&&(qo(yr.set(-.5,.5,0),Fs,o,Ns,i,r),Tc.set(0,1),a=t.ray.intersectTriangle(Wo,Xo,yr,!1,xr),a===null))return;let l=t.ray.origin.distanceTo(xr);l<t.near||l>t.far||e.push({distance:l,point:xr.clone(),uv:si.getInterpolation(xr,Wo,yr,Xo,_u,Tc,yu,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function qo(s,t,e,n,i,r){Os.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(_r.x=r*Os.x-i*Os.y,_r.y=i*Os.x+r*Os.y):_r.copy(Os),s.copy(t),s.x+=_r.x,s.y+=_r.y,s.applyMatrix4(_f)}var Ec=new P,ep=new P,np=new qt,zn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ec.subVectors(n,e).cross(ep.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ec),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||np.getNormalMatrix(t),i=this.coplanarPoint(Ec).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yi=new Hs,ip=new ht(.5,.5),Yo=new P,Xs=class{constructor(t=new zn,e=new zn,n=new zn,i=new zn,r=new zn,o=new zn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],x=r[9],m=r[10],f=r[11],S=r[12],v=r[13],_=r[14],E=r[15];if(i[0].setComponents(c-o,p-h,f-g,E-S).normalize(),i[1].setComponents(c+o,p+h,f+g,E+S).normalize(),i[2].setComponents(c+a,p+u,f+x,E+v).normalize(),i[3].setComponents(c-a,p-u,f-x,E-v).normalize(),n)i[4].setComponents(l,d,m,_).normalize(),i[5].setComponents(c-l,p-d,f-m,E-_).normalize();else if(i[4].setComponents(c-l,p-d,f-m,E-_).normalize(),e===Un)i[5].setComponents(c+l,p+d,f+m,E+_).normalize();else if(e===Tr)i[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(t){Yi.center.set(0,0,0);let e=ip.distanceTo(t.center);return Yi.radius=.7071067811865476+e,Yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Yo.x=i.normal.x>0?t.max.x:t.min.x,Yo.y=i.normal.y>0?t.max.y:t.min.y,Yo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Yo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Or=class extends on{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Br=class extends on{constructor(t,e,n=Ui,i,r,o,a=bn,l=bn,c,h=ks,u=1){if(h!==ks&&h!==Qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},kr=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var zr=class s extends Ie{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,x=[],m=n/2,f=0;S(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(p,2));function S(){let _=new P,E=new P,A=0,C=(e-t)/n;for(let L=0;L<=r;L++){let w=[],b=L/r,I=b*(e-t)+t;for(let O=0;O<=i;O++){let z=O/i,B=z*l+a,W=Math.sin(B),G=Math.cos(B);E.x=I*W,E.y=-b*n+m,E.z=I*G,u.push(E.x,E.y,E.z),_.set(W,C,G).normalize(),d.push(_.x,_.y,_.z),p.push(z,1-b),w.push(g++)}x.push(w)}for(let L=0;L<i;L++)for(let w=0;w<r;w++){let b=x[w][L],I=x[w+1][L],O=x[w+1][L+1],z=x[w][L+1];(t>0||w!==0)&&(h.push(b,I,z),A+=3),(e>0||w!==r-1)&&(h.push(I,O,z),A+=3)}c.addGroup(f,A,0),f+=A}function v(_){let E=g,A=new ht,C=new P,L=0,w=_===!0?t:e,b=_===!0?1:-1;for(let O=1;O<=i;O++)u.push(0,m*b,0),d.push(0,b,0),p.push(.5,.5),g++;let I=g;for(let O=0;O<=i;O++){let B=O/i*l+a,W=Math.cos(B),G=Math.sin(B);C.x=w*G,C.y=m*b,C.z=w*W,u.push(C.x,C.y,C.z),d.push(0,b,0),A.x=W*.5+.5,A.y=G*.5*b+.5,p.push(A.x,A.y),g++}for(let O=0;O<i;O++){let z=E+O,B=I+O;_===!0?h.push(B,B+1,z):h.push(B+1,B,z),L+=3}c.addGroup(f,L,_===!0?1:2),f+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],d=n[i+1]-h,p=(o-h)/d;return(i+p)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new ht:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,i=[],r=[],o=[],a=new P,l=new Te;for(let p=0;p<=t;p++){let g=p/t;i[p]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Qt(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(i[p],r[p])}if(e===!0){let p=Math.acos(Qt(r[0].dot(r[t]),-1,1));p/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],p*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},qs=class extends mn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ht){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},da=class extends qs{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function rh(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,i(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Zo=new P,Ac=new rh,Cc=new rh,Rc=new rh,Ri=class extends mn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Zo.subVectors(i[0],i[1]).add(i[0]),c=Zo);let u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Zo.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Zo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ac.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),Cc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),Rc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Ac.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Cc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Rc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ac.calc(l),Cc.calc(l),Rc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function vu(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function sp(s,t){let e=1-s;return e*e*t}function rp(s,t){return 2*(1-s)*s*t}function op(s,t){return s*s*t}function Mr(s,t,e,n){return sp(s,t)+rp(s,e)+op(s,n)}function ap(s,t){let e=1-s;return e*e*e*t}function lp(s,t){let e=1-s;return 3*e*e*s*t}function cp(s,t){return 3*(1-s)*s*s*t}function hp(s,t){return s*s*s*t}function br(s,t,e,n,i){return ap(s,t)+lp(s,e)+cp(s,n)+hp(s,i)}var Vr=class extends mn{constructor(t=new ht,e=new ht,n=new ht,i=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ht){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(br(t,i.x,r.x,o.x,a.x),br(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pa=class extends mn{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(br(t,i.x,r.x,o.x,a.x),br(t,i.y,r.y,o.y,a.y),br(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Hr=class extends mn{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends mn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gr=class extends mn{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Mr(t,i.x,r.x,o.x),Mr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wr=class extends mn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Mr(t,i.x,r.x,o.x),Mr(t,i.y,r.y,o.y),Mr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xr=class extends mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(vu(a,l.x,c.x,h.x,u.x),vu(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ht().fromArray(i))}return this}},ga=Object.freeze({__proto__:null,ArcCurve:da,CatmullRomCurve3:Ri,CubicBezierCurve:Vr,CubicBezierCurve3:pa,EllipseCurve:qs,LineCurve:Hr,LineCurve3:ma,QuadraticBezierCurve:Gr,QuadraticBezierCurve3:Wr,SplineCurve:Xr}),xa=class extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ga[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new ga[i.type]().fromJSON(i))}return this}},qr=class extends xa{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Hr(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Gr(this.currentPoint.clone(),new ht(t,e),new ht(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Vr(this.currentPoint.clone(),new ht(t,e),new ht(n,i),new ht(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Xr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new qs(t,e,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ys=class extends qr{constructor(t){super(t),this.uuid=oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new qr().fromJSON(i))}return this}};function up(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=yf(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=gp(s,t,r,e)),s.length>80*e){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<i;d+=e){let p=s[d],g=s[d+1];p<a&&(a=p),g<l&&(l=g),p>h&&(h=p),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Yr(r,o,e,a,l,c,0),o}function yf(s,t,e,n,i){let r;if(i===Ap(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Mu(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Mu(o/n|0,s[o],s[o+1],r);return r&&Zs(r,r.next)&&(Jr(r),r=r.next),r}function Qi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Zs(e,e.next)||Ce(e.prev,e,e.next)===0)){if(Jr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Yr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Mp(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?dp(s,n,i,r):fp(s)){t.push(l.i,s.i,c.i),Jr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=pp(Qi(s),t),Yr(s,t,e,n,i,r,2)):o===2&&mp(s,t,e,n,i,r):Yr(Qi(s),t,e,n,i,r,1);break}}}function fp(s){let t=s.prev,e=s,n=s.next;if(Ce(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),d=Math.max(i,r,o),p=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&vr(i,a,r,l,o,c,g.x,g.y)&&Ce(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function dp(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Ce(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,d=o.y,p=Math.min(a,l,c),g=Math.min(h,u,d),x=Math.max(a,l,c),m=Math.max(h,u,d),f=Nc(p,g,t,e,n),S=Nc(x,m,t,e,n),v=s.prevZ,_=s.nextZ;for(;v&&v.z>=f&&_&&_.z<=S;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&vr(a,h,l,u,c,d,v.x,v.y)&&Ce(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&vr(a,h,l,u,c,d,_.x,_.y)&&Ce(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=f;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&vr(a,h,l,u,c,d,v.x,v.y)&&Ce(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=S;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&vr(a,h,l,u,c,d,_.x,_.y)&&Ce(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function pp(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Zs(n,i)&&Mf(n,e,e.next,i)&&Zr(n,i)&&Zr(i,n)&&(t.push(n.i,e.i,i.i),Jr(e),Jr(e.next),e=s=i),e=e.next}while(e!==s);return Qi(e)}function mp(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&wp(o,a)){let l=bf(o,a);o=Qi(o,o.next),l=Qi(l,l.next),Yr(o,t,e,n,i,r,0),Yr(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function gp(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=yf(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Sp(c))}i.sort(xp);for(let r=0;r<i.length;r++)e=_p(i[r],e);return e}function xp(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function _p(s,t){let e=yp(s,t);if(!e)return t;let n=bf(e,s);return Qi(n,n.next),Qi(e,e.next)}function yp(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(Zs(s,e))return e;do{if(Zs(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&vf(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);Zr(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&vp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function vp(s,t){return Ce(s.prev,s,t.prev)<0&&Ce(t.next,s,s.next)<0}function Mp(s,t,e,n){let i=s;do i.z===0&&(i.z=Nc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,bp(i)}function bp(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Nc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Sp(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function vf(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function vr(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&vf(s,t,e,n,i,r,o,a)}function wp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Tp(s,t)&&(Zr(s,t)&&Zr(t,s)&&Ep(s,t)&&(Ce(s.prev,s,t.prev)||Ce(s,t.prev,t))||Zs(s,t)&&Ce(s.prev,s,s.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Zs(s,t){return s.x===t.x&&s.y===t.y}function Mf(s,t,e,n){let i=Ko(Ce(s,t,e)),r=Ko(Ce(s,t,n)),o=Ko(Ce(e,n,s)),a=Ko(Ce(e,n,t));return!!(i!==r&&o!==a||i===0&&Jo(s,e,t)||r===0&&Jo(s,n,t)||o===0&&Jo(e,s,n)||a===0&&Jo(e,t,n))}function Jo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ko(s){return s>0?1:s<0?-1:0}function Tp(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Mf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Zr(s,t){return Ce(s.prev,s,s.next)<0?Ce(s,t,s.next)>=0&&Ce(s,s.prev,t)>=0:Ce(s,t,s.prev)<0||Ce(s,s.next,t)<0}function Ep(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function bf(s,t){let e=Fc(s.i,s.x,s.y),n=Fc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Mu(s,t,e,n){let i=Fc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Jr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Fc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ap(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Oc=class{static triangulate(t,e,n=2){return up(t,e,n)}},Ji=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];bu(t),Su(n,t);let o=t.length;e.forEach(bu);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Su(n,e[l]);let a=Oc.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function bu(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Su(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Kr=class s extends Ie{constructor(t=new Ys([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ne(i,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:Cp,v,_=!1,E,A,C,L;f&&(v=f.getSpacedPoints(h),_=!0,d=!1,E=f.computeFrenetFrames(h,!1),A=new P,C=new P,L=new P),d||(m=0,p=0,g=0,x=0);let w=a.extractPoints(c),b=w.shape,I=w.holes;if(!Ji.isClockWise(b)){b=b.reverse();for(let et=0,j=I.length;et<j;et++){let $=I[et];Ji.isClockWise($)&&(I[et]=$.reverse())}}function z(et){let $=10000000000000001e-36,K=et[0];for(let ft=1;ft<=et.length;ft++){let st=ft%et.length,dt=et[st],Zt=dt.x-K.x,Gt=dt.y-K.y,T=Zt*Zt+Gt*Gt,y=Math.max(Math.abs(dt.x),Math.abs(dt.y),Math.abs(K.x),Math.abs(K.y)),F=$*y*y;if(T<=F){et.splice(st,1),ft--;continue}K=dt}}z(b),I.forEach(z);let B=I.length,W=b;for(let et=0;et<B;et++){let j=I[et];b=b.concat(j)}function G(et,j,$){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(j,$)}let Z=b.length;function k(et,j,$){let K,ft,st,dt=et.x-j.x,Zt=et.y-j.y,Gt=$.x-et.x,T=$.y-et.y,y=dt*dt+Zt*Zt,F=dt*T-Zt*Gt;if(Math.abs(F)>Number.EPSILON){let X=Math.sqrt(y),tt=Math.sqrt(Gt*Gt+T*T),Y=j.x-Zt/X,Lt=j.y+dt/X,ct=$.x-T/tt,Rt=$.y+Gt/tt,It=((ct-Y)*T-(Rt-Lt)*Gt)/(dt*T-Zt*Gt);K=Y+dt*It-et.x,ft=Lt+Zt*It-et.y;let rt=K*K+ft*ft;if(rt<=2)return new ht(K,ft);st=Math.sqrt(rt/2)}else{let X=!1;dt>Number.EPSILON?Gt>Number.EPSILON&&(X=!0):dt<-Number.EPSILON?Gt<-Number.EPSILON&&(X=!0):Math.sign(Zt)===Math.sign(T)&&(X=!0),X?(K=-Zt,ft=dt,st=Math.sqrt(y)):(K=dt,ft=Zt,st=Math.sqrt(y/2))}return new ht(K/st,ft/st)}let ut=[];for(let et=0,j=W.length,$=j-1,K=et+1;et<j;et++,$++,K++)$===j&&($=0),K===j&&(K=0),ut[et]=k(W[et],W[$],W[K]);let gt=[],bt,Xt=ut.concat();for(let et=0,j=B;et<j;et++){let $=I[et];bt=[];for(let K=0,ft=$.length,st=ft-1,dt=K+1;K<ft;K++,st++,dt++)st===ft&&(st=0),dt===ft&&(dt=0),bt[K]=k($[K],$[st],$[dt]);gt.push(bt),Xt=Xt.concat(bt)}let re;if(m===0)re=Ji.triangulateShape(W,I);else{let et=[],j=[];for(let $=0;$<m;$++){let K=$/m,ft=p*Math.cos(K*Math.PI/2),st=g*Math.sin(K*Math.PI/2)+x;for(let dt=0,Zt=W.length;dt<Zt;dt++){let Gt=G(W[dt],ut[dt],st);Nt(Gt.x,Gt.y,-ft),K===0&&et.push(Gt)}for(let dt=0,Zt=B;dt<Zt;dt++){let Gt=I[dt];bt=gt[dt];let T=[];for(let y=0,F=Gt.length;y<F;y++){let X=G(Gt[y],bt[y],st);Nt(X.x,X.y,-ft),K===0&&T.push(X)}K===0&&j.push(T)}}re=Ji.triangulateShape(et,j)}let ue=re.length,oe=g+x;for(let et=0;et<Z;et++){let j=d?G(b[et],Xt[et],oe):b[et];_?(C.copy(E.normals[0]).multiplyScalar(j.x),A.copy(E.binormals[0]).multiplyScalar(j.y),L.copy(v[0]).add(C).add(A),Nt(L.x,L.y,L.z)):Nt(j.x,j.y,0)}for(let et=1;et<=h;et++)for(let j=0;j<Z;j++){let $=d?G(b[j],Xt[j],oe):b[j];_?(C.copy(E.normals[et]).multiplyScalar($.x),A.copy(E.binormals[et]).multiplyScalar($.y),L.copy(v[et]).add(C).add(A),Nt(L.x,L.y,L.z)):Nt($.x,$.y,u/h*et)}for(let et=m-1;et>=0;et--){let j=et/m,$=p*Math.cos(j*Math.PI/2),K=g*Math.sin(j*Math.PI/2)+x;for(let ft=0,st=W.length;ft<st;ft++){let dt=G(W[ft],ut[ft],K);Nt(dt.x,dt.y,u+$)}for(let ft=0,st=I.length;ft<st;ft++){let dt=I[ft];bt=gt[ft];for(let Zt=0,Gt=dt.length;Zt<Gt;Zt++){let T=G(dt[Zt],bt[Zt],K);_?Nt(T.x,T.y+v[h-1].y,v[h-1].x+$):Nt(T.x,T.y,u+$)}}}J(),nt();function J(){let et=i.length/3;if(d){let j=0,$=Z*j;for(let K=0;K<ue;K++){let ft=re[K];Ct(ft[2]+$,ft[1]+$,ft[0]+$)}j=h+m*2,$=Z*j;for(let K=0;K<ue;K++){let ft=re[K];Ct(ft[0]+$,ft[1]+$,ft[2]+$)}}else{for(let j=0;j<ue;j++){let $=re[j];Ct($[2],$[1],$[0])}for(let j=0;j<ue;j++){let $=re[j];Ct($[0]+Z*h,$[1]+Z*h,$[2]+Z*h)}}n.addGroup(et,i.length/3-et,0)}function nt(){let et=i.length/3,j=0;St(W,j),j+=W.length;for(let $=0,K=I.length;$<K;$++){let ft=I[$];St(ft,j),j+=ft.length}n.addGroup(et,i.length/3-et,1)}function St(et,j){let $=et.length;for(;--$>=0;){let K=$,ft=$-1;ft<0&&(ft=et.length-1);for(let st=0,dt=h+m*2;st<dt;st++){let Zt=Z*st,Gt=Z*(st+1),T=j+K+Zt,y=j+ft+Zt,F=j+ft+Gt,X=j+K+Gt;te(T,y,F,X)}}}function Nt(et,j,$){l.push(et),l.push(j),l.push($)}function Ct(et,j,$){ve(et),ve(j),ve($);let K=i.length/3,ft=S.generateTopUV(n,i,K-3,K-2,K-1);R(ft[0]),R(ft[1]),R(ft[2])}function te(et,j,$,K){ve(et),ve(j),ve(K),ve(j),ve($),ve(K);let ft=i.length/3,st=S.generateSideWallUV(n,i,ft-6,ft-3,ft-2,ft-1);R(st[0]),R(st[1]),R(st[3]),R(st[1]),R(st[2]),R(st[3])}function ve(et){i.push(l[et*3+0]),i.push(l[et*3+1]),i.push(l[et*3+2])}function R(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Rp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ga[i.type]().fromJSON(i)),new s(n,t.options)}},Cp={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ht(r,o),new ht(a,l),new ht(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],p=t[i*3+1],g=t[i*3+2],x=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ht(o,1-l),new ht(c,1-u),new ht(d,1-g),new ht(x,1-f)]:[new ht(a,1-l),new ht(h,1-u),new ht(p,1-g),new ht(m,1-f)]}};function Rp(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ts=class s extends Ie{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let S=f*d-o;for(let v=0;v<c;v++){let _=v*u-r;g.push(_,-S,0),x.push(0,0,1),m.push(v/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let S=0;S<a;S++){let v=S+c*f,_=S+c*(f+1),E=S+1+c*(f+1),A=S+1+c*f;p.push(v,_,A),p.push(_,E,A)}this.setIndex(p),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ii=class s extends Ie{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,d=new P,p=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){let S=[],v=f/n,_=0;f===0&&o===0?_=.5/e:f===n&&l===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let A=E/e;u.x=-t*Math.cos(i+A*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(i+A*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(A+_,1-v),S.push(c++)}h.push(S)}for(let f=0;f<n;f++)for(let S=0;S<e;S++){let v=h[f][S+1],_=h[f][S],E=h[f+1][S],A=h[f+1][S+1];(f!==0||o>0)&&p.push(v,_,A),(f!==n-1||l<Math.PI)&&p.push(_,E,A)}this.setIndex(p),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $r=class s extends Ie{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],h=new P,u=new P,d=new P;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){let x=g/i*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){let x=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,f=(i+1)*(p-1)+g,S=(i+1)*p+g;o.push(x,m,S),o.push(m,f,S)}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var es=class s extends Ie{constructor(t=new Wr(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new ht,h=new P,u=[],d=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(p,2));function x(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),S(),f()}function m(v){h=t.getPointAt(v/e,h);let _=o.normals[v],E=o.binormals[v];for(let A=0;A<=i;A++){let C=A/i*Math.PI*2,L=Math.sin(C),w=-Math.cos(C);l.x=w*_.x+L*E.x,l.y=w*_.y+L*E.y,l.z=w*_.z+L*E.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function f(){for(let v=1;v<=e;v++)for(let _=1;_<=i;_++){let E=(i+1)*(v-1)+(_-1),A=(i+1)*v+(_-1),C=(i+1)*v+_,L=(i+1)*(v-1)+_;g.push(E,A,L),g.push(A,C,L)}}function S(){for(let v=0;v<=e;v++)for(let _=0;_<=i;_++)c.x=v/e,c.y=_/i,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new ga[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ns=class extends ui{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Wt(16777215),this.specular=new Wt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=th,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Oa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var _a=class extends ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ya=class extends ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $o(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ip(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var is=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},va=class extends is{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pc,endingEnd:Pc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Lc:r=t,a=2*e-n;break;case Dc:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lc:o=t,l=2*n-e;break;case Dc:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(i-e),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,S=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-p)*m+(1.5+p)*x+.5*g,_=p*m-p*x;for(let E=0;E!==a;++E)r[E]=f*o[h+E]+S*o[c+E]+v*o[l+E]+_*o[u+E];return r}},Ma=class extends is{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},ba=class extends is{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},gn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$o(e,this.TimeBufferType),this.values=$o(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$o(t.times,Array),values:$o(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new va(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Sr:e=this.InterpolantFactoryMethodDiscrete;break;case ia:e=this.InterpolantFactoryMethodLinear;break;case jo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return ia;case this.InterpolantFactoryMethodSmooth:return jo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Ip(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===jo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=ia;var Pi=class extends gn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Sr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends gn{constructor(t,e,n,i){super(t,e,n,i)}};Sa.prototype.ValueTypeName="color";var wa=class extends gn{constructor(t,e,n,i){super(t,e,n,i)}};wa.prototype.ValueTypeName="number";var Ta=class extends is{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)hi.slerpFlat(r,0,o,c-a,o,c,l);return r}},jr=class extends gn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ta(this.times,this.values,this.getValueSize(),t)}};jr.prototype.ValueTypeName="quaternion";jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends gn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Sr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Ea=class extends gn{constructor(t,e,n,i){super(t,e,n,i)}};Ea.prototype.ValueTypeName="vector";var Aa=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Sf=new Aa,Ca=class{constructor(t){this.manager=t!==void 0?t:Sf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ca.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qr=class extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},to=class extends Qr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ic=new Te,wu=new P,Tu=new P,Bc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xs,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;wu.setFromMatrixPosition(t.matrixWorld),e.position.copy(wu),Tu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tu),e.updateMatrixWorld(),Ic.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ic,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ic)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ss=class extends Pr{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},kc=class extends Bc{constructor(){super(new ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Js=class extends Qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new kc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ra=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var oh="\\[\\]\\.:\\/",Pp=new RegExp("["+oh+"]","g"),ah="[^"+oh+"]",Lp="[^"+oh.replace("\\.","")+"]",Dp=/((?:WC+[\/:])*)/.source.replace("WC",ah),Up=/(WCOD+)?/.source.replace("WCOD",Lp),Np=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ah),Fp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ah),Op=new RegExp("^"+Dp+Up+Np+Fp+"$"),Bp=["material","materials","bones","map"],zc=class{constructor(t,e,n){let i=n||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},we=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Pp,"")}static parseTrackName(t){let e=Op.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Bp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=zc;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hy=new Float32Array(1);function lh(s,t,e,n){let i=kp(n);switch(e){case Kc:return s*t;case jc:return s*t/i.components*i.byteLength;case Wa:return s*t/i.components*i.byteLength;case Qc:return s*t*2/i.components*i.byteLength;case Xa:return s*t*2/i.components*i.byteLength;case $c:return s*t*3/i.components*i.byteLength;case Sn:return s*t*4/i.components*i.byteLength;case qa:return s*t*4/i.components*i.byteLength;case so:case ro:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case oo:case ao:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Za:case Ka:return Math.max(s,16)*Math.max(t,8)/4;case Ya:case Ja:return Math.max(s,8)*Math.max(t,8)/2;case $a:case ja:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Qa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case tl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case nl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case il:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case sl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case rl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ol:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case al:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ll:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case cl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case hl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ul:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case fl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case dl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case pl:case ml:case gl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case xl:case _l:return Math.ceil(s/4)*Math.ceil(t/4)*8;case yl:case vl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kp(s){switch(s){case On:case qc:return{byteLength:1,components:1};case Ks:case Yc:case $s:return{byteLength:2,components:1};case Ha:case Ga:return{byteLength:2,components:4};case Ui:case Va:case qn:return{byteLength:4,components:1};case Zc:case Jc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Yf(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Vp(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Hp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gp=`#ifdef USE_ALPHAHASH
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
#endif`,Wp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zp=`#ifdef USE_AOMAP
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
#endif`,Jp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kp=`#ifdef USE_BATCHING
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
#endif`,$p=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,em=`#ifdef USE_IRIDESCENCE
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
#endif`,nm=`#ifdef USE_BUMPMAP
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,um=`#define PI 3.141592653589793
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
} // validated`,fm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dm=`vec3 transformedNormal = objectNormal;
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
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_m="gl_FragColor = linearToOutputTexel( gl_FragColor );",ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vm=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rm=`#ifdef USE_GRADIENTMAP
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
}`,Im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dm=`uniform bool receiveShadow;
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
#endif`,Um=`#ifdef USE_ENVMAP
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
#endif`,Nm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Om=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,km=`PhysicalMaterial material;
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
#endif`,zm=`struct PhysicalMaterial {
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
}`,Vm=`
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
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Km=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$m=`#if defined( USE_POINTS_UV )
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
#endif`,jm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,n0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i0=`#ifdef USE_MORPHTARGETS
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
#endif`,s0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,o0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,h0=`#ifdef USE_NORMALMAP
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
#endif`,u0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,y0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,E0=`float getShadowMask() {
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
}`,A0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C0=`#ifdef USE_SKINNING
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
#endif`,R0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I0=`#ifdef USE_SKINNING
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
#endif`,P0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N0=`#ifdef USE_TRANSMISSION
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
#endif`,F0=`#ifdef USE_TRANSMISSION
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,V0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H0=`uniform sampler2D t2D;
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`#include <common>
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
}`,Z0=`#if DEPTH_PACKING == 3200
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
}`,J0=`#define DISTANCE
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
}`,K0=`#define DISTANCE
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q0=`uniform float scale;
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#include <common>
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#define LAMBERT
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
}`,sg=`#define LAMBERT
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
}`,rg=`#define MATCAP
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
}`,og=`#define MATCAP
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
}`,ag=`#define NORMAL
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
}`,lg=`#define NORMAL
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
}`,cg=`#define PHONG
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
}`,hg=`#define PHONG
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
}`,ug=`#define STANDARD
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
}`,fg=`#define STANDARD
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
}`,dg=`#define TOON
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
}`,pg=`#define TOON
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
}`,mg=`uniform float size;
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
}`,gg=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,_g=`uniform vec3 color;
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
}`,yg=`uniform float rotation;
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
}`,vg=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Hp,alphahash_pars_fragment:Gp,alphamap_fragment:Wp,alphamap_pars_fragment:Xp,alphatest_fragment:qp,alphatest_pars_fragment:Yp,aomap_fragment:Zp,aomap_pars_fragment:Jp,batching_pars_vertex:Kp,batching_vertex:$p,begin_vertex:jp,beginnormal_vertex:Qp,bsdfs:tm,iridescence_fragment:em,bumpmap_pars_fragment:nm,clipping_planes_fragment:im,clipping_planes_pars_fragment:sm,clipping_planes_pars_vertex:rm,clipping_planes_vertex:om,color_fragment:am,color_pars_fragment:lm,color_pars_vertex:cm,color_vertex:hm,common:um,cube_uv_reflection_fragment:fm,defaultnormal_vertex:dm,displacementmap_pars_vertex:pm,displacementmap_vertex:mm,emissivemap_fragment:gm,emissivemap_pars_fragment:xm,colorspace_fragment:_m,colorspace_pars_fragment:ym,envmap_fragment:vm,envmap_common_pars_fragment:Mm,envmap_pars_fragment:bm,envmap_pars_vertex:Sm,envmap_physical_pars_fragment:Um,envmap_vertex:wm,fog_vertex:Tm,fog_pars_vertex:Em,fog_fragment:Am,fog_pars_fragment:Cm,gradientmap_pars_fragment:Rm,lightmap_pars_fragment:Im,lights_lambert_fragment:Pm,lights_lambert_pars_fragment:Lm,lights_pars_begin:Dm,lights_toon_fragment:Nm,lights_toon_pars_fragment:Fm,lights_phong_fragment:Om,lights_phong_pars_fragment:Bm,lights_physical_fragment:km,lights_physical_pars_fragment:zm,lights_fragment_begin:Vm,lights_fragment_maps:Hm,lights_fragment_end:Gm,logdepthbuf_fragment:Wm,logdepthbuf_pars_fragment:Xm,logdepthbuf_pars_vertex:qm,logdepthbuf_vertex:Ym,map_fragment:Zm,map_pars_fragment:Jm,map_particle_fragment:Km,map_particle_pars_fragment:$m,metalnessmap_fragment:jm,metalnessmap_pars_fragment:Qm,morphinstance_vertex:t0,morphcolor_vertex:e0,morphnormal_vertex:n0,morphtarget_pars_vertex:i0,morphtarget_vertex:s0,normal_fragment_begin:r0,normal_fragment_maps:o0,normal_pars_fragment:a0,normal_pars_vertex:l0,normal_vertex:c0,normalmap_pars_fragment:h0,clearcoat_normal_fragment_begin:u0,clearcoat_normal_fragment_maps:f0,clearcoat_pars_fragment:d0,iridescence_pars_fragment:p0,opaque_fragment:m0,packing:g0,premultiplied_alpha_fragment:x0,project_vertex:_0,dithering_fragment:y0,dithering_pars_fragment:v0,roughnessmap_fragment:M0,roughnessmap_pars_fragment:b0,shadowmap_pars_fragment:S0,shadowmap_pars_vertex:w0,shadowmap_vertex:T0,shadowmask_pars_fragment:E0,skinbase_vertex:A0,skinning_pars_vertex:C0,skinning_vertex:R0,skinnormal_vertex:I0,specularmap_fragment:P0,specularmap_pars_fragment:L0,tonemapping_fragment:D0,tonemapping_pars_fragment:U0,transmission_fragment:N0,transmission_pars_fragment:F0,uv_pars_fragment:O0,uv_pars_vertex:B0,uv_vertex:k0,worldpos_vertex:z0,background_vert:V0,background_frag:H0,backgroundCube_vert:G0,backgroundCube_frag:W0,cube_vert:X0,cube_frag:q0,depth_vert:Y0,depth_frag:Z0,distanceRGBA_vert:J0,distanceRGBA_frag:K0,equirect_vert:$0,equirect_frag:j0,linedashed_vert:Q0,linedashed_frag:tg,meshbasic_vert:eg,meshbasic_frag:ng,meshlambert_vert:ig,meshlambert_frag:sg,meshmatcap_vert:rg,meshmatcap_frag:og,meshnormal_vert:ag,meshnormal_frag:lg,meshphong_vert:cg,meshphong_frag:hg,meshphysical_vert:ug,meshphysical_frag:fg,meshtoon_vert:dg,meshtoon_frag:pg,points_vert:mg,points_frag:gg,shadow_vert:xg,shadow_frag:_g,sprite_vert:yg,sprite_frag:vg},mt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Yn={basic:{uniforms:Ze([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Ze([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Ze([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Ze([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Ze([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Ze([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Ze([mt.points,mt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Ze([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Ze([mt.common,mt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Ze([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Ze([mt.sprite,mt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Ze([mt.common,mt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Ze([mt.lights,mt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Yn.physical={uniforms:Ze([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Ml={r:0,b:0,g:0},ls=new Fn,Mg=new Te;function bg(s,t,e,n,i,r,o){let a=new Wt(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1,E=g(v);E===null?f(a,l):E&&E.isColor&&(f(E,1),_=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(v,_){let E=g(_);E&&(E.isCubeTexture||E.mapping===no)?(h===void 0&&(h=new Ye(new Gn(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:as(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ls.copy(_.backgroundRotation),ls.x*=-1,ls.y*=-1,ls.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Mg.makeRotationFromEuler(ls)),h.material.toneMapped=ae.getTransfer(E.colorSpace)!==fe,(u!==E||d!==E.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,p=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Ye(new ts(2,2),new pn({name:"BackgroundMaterial",uniforms:as(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ae.getTransfer(E.colorSpace)!==fe,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,u=E,d=E.version,p=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function f(v,_){v.getRGB(Ml,sh(s)),n.buffers.color.setClear(Ml.r,Ml.g,Ml.b,_,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,f(a,l)},render:x,addToRenderList:m,dispose:S}}function Sg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(b,I,O,z,B){let W=!1,G=u(z,O,I);r!==G&&(r=G,c(r.object)),W=p(b,z,O,B),W&&g(b,z,O,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,_(b,I,O,z),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,I,O){let z=O.wireframe===!0,B=n[b.id];B===void 0&&(B={},n[b.id]=B);let W=B[I.id];W===void 0&&(W={},B[I.id]=W);let G=W[z];return G===void 0&&(G=d(l()),W[z]=G),G}function d(b){let I=[],O=[],z=[];for(let B=0;B<e;B++)I[B]=0,O[B]=0,z[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:z,object:b,attributes:{},index:null}}function p(b,I,O,z){let B=r.attributes,W=I.attributes,G=0,Z=O.getAttributes();for(let k in Z)if(Z[k].location>=0){let gt=B[k],bt=W[k];if(bt===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(bt=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(bt=b.instanceColor)),gt===void 0||gt.attribute!==bt||bt&&gt.data!==bt.data)return!0;G++}return r.attributesNum!==G||r.index!==z}function g(b,I,O,z){let B={},W=I.attributes,G=0,Z=O.getAttributes();for(let k in Z)if(Z[k].location>=0){let gt=W[k];gt===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(gt=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(gt=b.instanceColor));let bt={};bt.attribute=gt,gt&&gt.data&&(bt.data=gt.data),B[k]=bt,G++}r.attributes=B,r.attributesNum=G,r.index=z}function x(){let b=r.newAttributes;for(let I=0,O=b.length;I<O;I++)b[I]=0}function m(b){f(b,0)}function f(b,I){let O=r.newAttributes,z=r.enabledAttributes,B=r.attributeDivisors;O[b]=1,z[b]===0&&(s.enableVertexAttribArray(b),z[b]=1),B[b]!==I&&(s.vertexAttribDivisor(b,I),B[b]=I)}function S(){let b=r.newAttributes,I=r.enabledAttributes;for(let O=0,z=I.length;O<z;O++)I[O]!==b[O]&&(s.disableVertexAttribArray(O),I[O]=0)}function v(b,I,O,z,B,W,G){G===!0?s.vertexAttribIPointer(b,I,O,B,W):s.vertexAttribPointer(b,I,O,z,B,W)}function _(b,I,O,z){x();let B=z.attributes,W=O.getAttributes(),G=I.defaultAttributeValues;for(let Z in W){let k=W[Z];if(k.location>=0){let ut=B[Z];if(ut===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(ut=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(ut=b.instanceColor)),ut!==void 0){let gt=ut.normalized,bt=ut.itemSize,Xt=t.get(ut);if(Xt===void 0)continue;let re=Xt.buffer,ue=Xt.type,oe=Xt.bytesPerElement,J=ue===s.INT||ue===s.UNSIGNED_INT||ut.gpuType===Va;if(ut.isInterleavedBufferAttribute){let nt=ut.data,St=nt.stride,Nt=ut.offset;if(nt.isInstancedInterleavedBuffer){for(let Ct=0;Ct<k.locationSize;Ct++)f(k.location+Ct,nt.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Ct=0;Ct<k.locationSize;Ct++)m(k.location+Ct);s.bindBuffer(s.ARRAY_BUFFER,re);for(let Ct=0;Ct<k.locationSize;Ct++)v(k.location+Ct,bt/k.locationSize,ue,gt,St*oe,(Nt+bt/k.locationSize*Ct)*oe,J)}else{if(ut.isInstancedBufferAttribute){for(let nt=0;nt<k.locationSize;nt++)f(k.location+nt,ut.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let nt=0;nt<k.locationSize;nt++)m(k.location+nt);s.bindBuffer(s.ARRAY_BUFFER,re);for(let nt=0;nt<k.locationSize;nt++)v(k.location+nt,bt/k.locationSize,ue,gt,bt*oe,bt/k.locationSize*nt*oe,J)}}else if(G!==void 0){let gt=G[Z];if(gt!==void 0)switch(gt.length){case 2:s.vertexAttrib2fv(k.location,gt);break;case 3:s.vertexAttrib3fv(k.location,gt);break;case 4:s.vertexAttrib4fv(k.location,gt);break;default:s.vertexAttrib1fv(k.location,gt)}}}}S()}function E(){L();for(let b in n){let I=n[b];for(let O in I){let z=I[O];for(let B in z)h(z[B].object),delete z[B];delete I[O]}delete n[b]}}function A(b){if(n[b.id]===void 0)return;let I=n[b.id];for(let O in I){let z=I[O];for(let B in z)h(z[B].object),delete z[B];delete I[O]}delete n[b.id]}function C(b){for(let I in n){let O=n[I];if(O[b.id]===void 0)continue;let z=O[b.id];for(let B in z)h(z[B].object),delete z[B];delete O[b.id]}}function L(){w(),o=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function wg(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Tg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==Sn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let L=C===$s&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==On&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==qn&&!L)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:S,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:E,maxSamples:A}}function Eg(s){let t=this,e=null,n=0,i=!1,r=!1,o=new zn,a=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let S=r?0:n,v=S*4,_=f.clippingState||null;l.value=_,_=h(g,d,v,p);for(let E=0;E!==v;++E)_[E]=e[E];f.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=p+x*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,_=p;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(S,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Ag(s){let t=new WeakMap;function e(o,a){return a===Ba?o.mapping=rs:a===ka&&(o.mapping=os),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ba||a===ka)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ua(l.height);return c.fromEquirectangularTexture(s,o),t.set(o,c),o.addEventListener("dispose",i),e(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var er=4,wf=[.125,.215,.35,.446,.526,.582],us=20,ch=new ss,Tf=new Wt,hh=null,uh=0,fh=0,dh=!1,hs=(1+Math.sqrt(5))/2,tr=1/hs,Ef=[new P(-hs,tr,0),new P(hs,tr,0),new P(-tr,0,hs),new P(tr,0,hs),new P(0,hs,-tr),new P(0,hs,tr),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Cg=new P,wl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=Cg}=r;hh=this._renderer.getRenderTarget(),uh=this._renderer.getActiveCubeFace(),fh=this._renderer.getActiveMipmapLevel(),dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(hh,uh,fh),this._renderer.xr.enabled=dh,t.scissorTest=!1,bl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rs||t.mapping===os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),hh=this._renderer.getRenderTarget(),uh=this._renderer.getActiveCubeFace(),fh=this._renderer.getActiveMipmapLevel(),dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:$s,format:Sn,colorSpace:ji,depthBuffer:!1},i=Af(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Af(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rg(r)),this._blurMaterial=Ig(r,t,e)}return i}_compileMaterial(t){let e=new Ye(this._lodPlanes[0],t);this._renderer.compile(e,ch)}_sceneToCubeUV(t,e,n,i,r){let l=new qe(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Tf),u.toneMapping=di,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new Ci({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1}),m=new Ye(new Gn,x),f=!1,S=t.background;S?S.isColor&&(x.color.copy(S),t.background=null,f=!0):(x.color.copy(Tf),f=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):_===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let E=this._cubeSize;bl(i,_*E,v>2?E:0,E,E),u.setRenderTarget(i),f&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=S}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===rs||t.mapping===os;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cf());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Ye(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;bl(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ch)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ef[(i-r-1)%Ef.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ye(this._lodPlanes[i],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*us-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):us;m>us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${us}`);let f=[],S=0;for(let C=0;C<us;++C){let L=C/x,w=Math.exp(-L*L/2);f.push(w),C===0?S+=w:C<m&&(S+=2*w)}for(let C=0;C<f.length;C++)f[C]=f[C]/S;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let _=this._sizeLods[i],E=3*_*(i>v-er?i-v+er:0),A=4*(this._cubeSize-_);bl(e,E,A,3*_,2*_),l.setRenderTarget(e),l.render(u,ch)}};function Rg(s){let t=[],e=[],n=[],i=s,r=s-er+1+wf.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let l=1/a;o>s-er?l=wf[o-s+er-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,f=1,S=new Float32Array(x*g*p),v=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let A=0;A<p;A++){let C=A%3*2/3-1,L=A>2?0:-1,w=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];S.set(w,x*g*A),v.set(d,m*g*A);let b=[A,A,A,A,A,A];_.set(b,f*g*A)}let E=new Ie;E.setAttribute("position",new rn(S,x)),E.setAttribute("uv",new rn(v,m)),E.setAttribute("faceIndex",new rn(_,f)),t.push(E),i>er&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Af(s,t,e){let n=new Hn(s,t,e);return n.texture.mapping=no,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bl(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Ig(s,t,e){let n=new Float32Array(us),i=new P(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Sh(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Cf(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sh(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Rf(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function Sh(){return`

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
	`}function Pg(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ba||l===ka,h=l===rs||l===os;if(c||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new wl(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&i(p)?(e===null&&(e=new wl(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Lg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&zs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Dg(s,t,e,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)t.update(d[p],s.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let S=p.array;x=p.version;for(let v=0,_=S.length;v<_;v+=3){let E=S[v+0],A=S[v+1],C=S[v+2];d.push(E,A,A,C,C,E)}}else if(g!==void 0){let S=g.array;x=g.version;for(let v=0,_=S.length/3-1;v<_;v+=3){let E=v+0,A=v+1,C=v+2;d.push(E,A,A,C,C,E)}}else return;let m=new(ih(d)?Ir:Rr)(d,1);m.version=x;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Ug(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){s.drawElements(n,p,r,d*o),e.update(p,n,1)}function c(d,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,d*o,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,x,0,g);let f=0;for(let S=0;S<g;S++)f+=p[S]*x[S];e.update(f,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ng(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Fg(s,t,e){let n=new WeakMap,i=new Re;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let w=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let A=new Float32Array(_*E*4*u),C=new Ar(A,_,E,u);C.type=qn,C.needsUpdate=!0;let L=v*4;for(let b=0;b<u;b++){let I=m[b],O=f[b],z=S[b],B=_*E*4*b;for(let W=0;W<I.count;W++){let G=W*L;p===!0&&(i.fromBufferAttribute(I,W),A[B+G+0]=i.x,A[B+G+1]=i.y,A[B+G+2]=i.z,A[B+G+3]=0),g===!0&&(i.fromBufferAttribute(O,W),A[B+G+4]=i.x,A[B+G+5]=i.y,A[B+G+6]=i.z,A[B+G+7]=0),x===!0&&(i.fromBufferAttribute(z,W),A[B+G+8]=i.x,A[B+G+9]=i.y,A[B+G+10]=i.z,A[B+G+11]=z.itemSize===4?i.w:1)}}d={count:u,texture:C,size:new ht(_,E)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Og(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Zf=new on,If=new Br(1,1),Jf=new Ar,Kf=new la,$f=new Lr,Pf=[],Lf=[],Df=new Float32Array(16),Uf=new Float32Array(9),Nf=new Float32Array(4);function ir(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Pf[i];if(r===void 0&&(r=new Float32Array(i),Pf[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Oe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Be(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function El(s,t){let e=Lf[t];e===void 0&&(e=new Int32Array(t),Lf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Bg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function kg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2fv(this.addr,t),Be(e,t)}}function zg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;s.uniform3fv(this.addr,t),Be(e,t)}}function Vg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4fv(this.addr,t),Be(e,t)}}function Hg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Nf.set(n),s.uniformMatrix2fv(this.addr,!1,Nf),Be(e,n)}}function Gg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Uf.set(n),s.uniformMatrix3fv(this.addr,!1,Uf),Be(e,n)}}function Wg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;Df.set(n),s.uniformMatrix4fv(this.addr,!1,Df),Be(e,n)}}function Xg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function qg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2iv(this.addr,t),Be(e,t)}}function Yg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;s.uniform3iv(this.addr,t),Be(e,t)}}function Zg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4iv(this.addr,t),Be(e,t)}}function Jg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Kg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2uiv(this.addr,t),Be(e,t)}}function $g(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;s.uniform3uiv(this.addr,t),Be(e,t)}}function jg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4uiv(this.addr,t),Be(e,t)}}function Qg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(If.compareFunction=eh,r=If):r=Zf,e.setTexture2D(t||r,i)}function tx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Kf,i)}function ex(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||$f,i)}function nx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Jf,i)}function ix(s){switch(s){case 5126:return Bg;case 35664:return kg;case 35665:return zg;case 35666:return Vg;case 35674:return Hg;case 35675:return Gg;case 35676:return Wg;case 5124:case 35670:return Xg;case 35667:case 35671:return qg;case 35668:case 35672:return Yg;case 35669:case 35673:return Zg;case 5125:return Jg;case 36294:return Kg;case 36295:return $g;case 36296:return jg;case 35678:case 36198:case 36298:case 36306:case 35682:return Qg;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return ex;case 36289:case 36303:case 36311:case 36292:return nx}}function sx(s,t){s.uniform1fv(this.addr,t)}function rx(s,t){let e=ir(t,this.size,2);s.uniform2fv(this.addr,e)}function ox(s,t){let e=ir(t,this.size,3);s.uniform3fv(this.addr,e)}function ax(s,t){let e=ir(t,this.size,4);s.uniform4fv(this.addr,e)}function lx(s,t){let e=ir(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function cx(s,t){let e=ir(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function hx(s,t){let e=ir(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function ux(s,t){s.uniform1iv(this.addr,t)}function fx(s,t){s.uniform2iv(this.addr,t)}function dx(s,t){s.uniform3iv(this.addr,t)}function px(s,t){s.uniform4iv(this.addr,t)}function mx(s,t){s.uniform1uiv(this.addr,t)}function gx(s,t){s.uniform2uiv(this.addr,t)}function xx(s,t){s.uniform3uiv(this.addr,t)}function _x(s,t){s.uniform4uiv(this.addr,t)}function yx(s,t,e){let n=this.cache,i=t.length,r=El(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Zf,r[o])}function vx(s,t,e){let n=this.cache,i=t.length,r=El(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Kf,r[o])}function Mx(s,t,e){let n=this.cache,i=t.length,r=El(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||$f,r[o])}function bx(s,t,e){let n=this.cache,i=t.length,r=El(e,i);Oe(n,r)||(s.uniform1iv(this.addr,r),Be(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Jf,r[o])}function Sx(s){switch(s){case 5126:return sx;case 35664:return rx;case 35665:return ox;case 35666:return ax;case 35674:return lx;case 35675:return cx;case 35676:return hx;case 5124:case 35670:return ux;case 35667:case 35671:return fx;case 35668:case 35672:return dx;case 35669:case 35673:return px;case 5125:return mx;case 36294:return gx;case 36295:return xx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return bx}}var mh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ix(e.type)}},gh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sx(e.type)}},xh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},ph=/(\w+)(\])?(\[|\.)?/g;function Ff(s,t){s.seq.push(t),s.map[t.id]=t}function wx(s,t,e){let n=s.name,i=n.length;for(ph.lastIndex=0;;){let r=ph.exec(n),o=ph.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Ff(e,c===void 0?new mh(a,s,t):new gh(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new xh(a),Ff(e,u)),e=u}}}var nr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);wx(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Of(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Tx=37297,Ex=0;function Ax(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Bf=new qt;function Cx(s){ae._getMatrix(Bf,ae.workingColorSpace,s);let t=`mat3( ${Bf.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(s)){case wr:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function kf(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ax(s.getShaderSource(t),a)}else return r}function Rx(s,t){let e=Cx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ix(s,t){let e;switch(t){case Ju:e="Linear";break;case Ku:e="Reinhard";break;case $u:e="Cineon";break;case ju:e="ACESFilmic";break;case tf:e="AgX";break;case ef:e="Neutral";break;case Qu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Sl=new P;function Px(){ae.getLuminanceCoefficients(Sl);let s=Sl.x.toFixed(4),t=Sl.y.toFixed(4),e=Sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function Dx(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ux(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function lo(s){return s!==""}function zf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function _h(s){return s.replace(Nx,Ox)}var Fx=new Map;function Ox(s,t){let e=$t[t];if(e===void 0){let n=Fx.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return _h(e)}var Bx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hf(s){return s.replace(Bx,kx)}function kx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Gf(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function zx(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Hc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Cu?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Wn&&(t="SHADOWMAP_TYPE_VSM"),t}function Vx(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case rs:case os:t="ENVMAP_TYPE_CUBE";break;case no:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Hx(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case os:t="ENVMAP_MODE_REFRACTION";break}return t}function Gx(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Oa:t="ENVMAP_BLENDING_MULTIPLY";break;case Yu:t="ENVMAP_BLENDING_MIX";break;case Zu:t="ENVMAP_BLENDING_ADD";break}return t}function Wx(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Xx(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=zx(e),c=Vx(e),h=Hx(e),u=Gx(e),d=Wx(e),p=Lx(e),g=Dx(r),x=i.createProgram(),m,f,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(lo).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(lo).join(`
`),f.length>0&&(f+=`
`)):(m=[Gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),f=[Gf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?$t.tonemapping_pars_fragment:"",e.toneMapping!==di?Ix("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,Rx("linearToOutputTexel",e.outputColorSpace),Px(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lo).join(`
`)),o=_h(o),o=zf(o,e),o=Vf(o,e),a=_h(a),a=zf(a,e),a=Vf(a,e),o=Hf(o),a=Hf(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=S+m+o,_=S+f+a,E=Of(i,i.VERTEX_SHADER,v),A=Of(i,i.FRAGMENT_SHADER,_);i.attachShader(x,E),i.attachShader(x,A),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function C(I){if(s.debug.checkShaderErrors){let O=i.getProgramInfoLog(x)||"",z=i.getShaderInfoLog(E)||"",B=i.getShaderInfoLog(A)||"",W=O.trim(),G=z.trim(),Z=B.trim(),k=!0,ut=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,E,A);else{let gt=kf(i,E,"vertex"),bt=kf(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+W+`
`+gt+`
`+bt)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(G===""||Z==="")&&(ut=!1);ut&&(I.diagnostics={runnable:k,programLog:W,vertexShader:{log:G,prefix:m},fragmentShader:{log:Z,prefix:f}})}i.deleteShader(E),i.deleteShader(A),L=new nr(i,x),w=Ux(i,x)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,Tx)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ex++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=A,this}var qx=0,yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new vh(t),e.set(t,n)),n}},vh=class{constructor(t){this.id=qx++,this.code=t,this.usedTimes=0}};function Yx(s,t,e,n,i,r,o){let a=new Cr,l=new yh,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,b,I,O,z){let B=O.fog,W=z.geometry,G=w.isMeshStandardMaterial?O.environment:null,Z=(w.isMeshStandardMaterial?e:t).get(w.envMap||G),k=Z&&Z.mapping===no?Z.image.height:null,ut=g[w.type];w.precision!==null&&(p=i.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let gt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,bt=gt!==void 0?gt.length:0,Xt=0;W.morphAttributes.position!==void 0&&(Xt=1),W.morphAttributes.normal!==void 0&&(Xt=2),W.morphAttributes.color!==void 0&&(Xt=3);let re,ue,oe,J;if(ut){let he=Yn[ut];re=he.vertexShader,ue=he.fragmentShader}else re=w.vertexShader,ue=w.fragmentShader,l.update(w),oe=l.getVertexShaderID(w),J=l.getFragmentShaderID(w);let nt=s.getRenderTarget(),St=s.state.buffers.depth.getReversed(),Nt=z.isInstancedMesh===!0,Ct=z.isBatchedMesh===!0,te=!!w.map,ve=!!w.matcap,R=!!Z,et=!!w.aoMap,j=!!w.lightMap,$=!!w.bumpMap,K=!!w.normalMap,ft=!!w.displacementMap,st=!!w.emissiveMap,dt=!!w.metalnessMap,Zt=!!w.roughnessMap,Gt=w.anisotropy>0,T=w.clearcoat>0,y=w.dispersion>0,F=w.iridescence>0,X=w.sheen>0,tt=w.transmission>0,Y=Gt&&!!w.anisotropyMap,Lt=T&&!!w.clearcoatMap,ct=T&&!!w.clearcoatNormalMap,Rt=T&&!!w.clearcoatRoughnessMap,It=F&&!!w.iridescenceMap,rt=F&&!!w.iridescenceThicknessMap,yt=X&&!!w.sheenColorMap,zt=X&&!!w.sheenRoughnessMap,Dt=!!w.specularMap,xt=!!w.specularColorMap,Kt=!!w.specularIntensityMap,D=tt&&!!w.transmissionMap,lt=tt&&!!w.thicknessMap,pt=!!w.gradientMap,Et=!!w.alphaMap,ot=w.alphaTest>0,Q=!!w.alphaHash,Pt=!!w.extensions,Jt=di;w.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Jt=s.toneMapping);let Me={shaderID:ut,shaderType:w.type,shaderName:w.name,vertexShader:re,fragmentShader:ue,defines:w.defines,customVertexShaderID:oe,customFragmentShaderID:J,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Ct,batchingColor:Ct&&z._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&z.instanceColor!==null,instancingMorph:Nt&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:nt===null?s.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ji,alphaToCoverage:!!w.alphaToCoverage,map:te,matcap:ve,envMap:R,envMapMode:R&&Z.mapping,envMapCubeUVHeight:k,aoMap:et,lightMap:j,bumpMap:$,normalMap:K,displacementMap:d&&ft,emissiveMap:st,normalMapObjectSpace:K&&w.normalMapType===of,normalMapTangentSpace:K&&w.normalMapType===th,metalnessMap:dt,roughnessMap:Zt,anisotropy:Gt,anisotropyMap:Y,clearcoat:T,clearcoatMap:Lt,clearcoatNormalMap:ct,clearcoatRoughnessMap:Rt,dispersion:y,iridescence:F,iridescenceMap:It,iridescenceThicknessMap:rt,sheen:X,sheenColorMap:yt,sheenRoughnessMap:zt,specularMap:Dt,specularColorMap:xt,specularIntensityMap:Kt,transmission:tt,transmissionMap:D,thicknessMap:lt,gradientMap:pt,opaque:w.transparent===!1&&w.blending===Ki&&w.alphaToCoverage===!1,alphaMap:Et,alphaTest:ot,alphaHash:Q,combine:w.combine,mapUv:te&&x(w.map.channel),aoMapUv:et&&x(w.aoMap.channel),lightMapUv:j&&x(w.lightMap.channel),bumpMapUv:$&&x(w.bumpMap.channel),normalMapUv:K&&x(w.normalMap.channel),displacementMapUv:ft&&x(w.displacementMap.channel),emissiveMapUv:st&&x(w.emissiveMap.channel),metalnessMapUv:dt&&x(w.metalnessMap.channel),roughnessMapUv:Zt&&x(w.roughnessMap.channel),anisotropyMapUv:Y&&x(w.anisotropyMap.channel),clearcoatMapUv:Lt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:ct&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:zt&&x(w.sheenRoughnessMap.channel),specularMapUv:Dt&&x(w.specularMap.channel),specularColorMapUv:xt&&x(w.specularColorMap.channel),specularIntensityMapUv:Kt&&x(w.specularIntensityMap.channel),transmissionMapUv:D&&x(w.transmissionMap.channel),thicknessMapUv:lt&&x(w.thicknessMap.channel),alphaMapUv:Et&&x(w.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(K||Gt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!W.attributes.uv&&(te||Et),fog:!!B,useFog:w.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:St,skinning:z.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:Xt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:Jt,decodeVideoTexture:te&&w.map.isVideoTexture===!0&&ae.getTransfer(w.map.colorSpace)===fe,decodeVideoTextureEmissive:st&&w.emissiveMap.isVideoTexture===!0&&ae.getTransfer(w.emissiveMap.colorSpace)===fe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Xn,flipSided:w.side===Qe,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Pt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&w.extensions.multiDraw===!0||Ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function f(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)b.push(I),b.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(S(b,w),v(b,w),b.push(s.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function S(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function v(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){let b=g[w.type],I;if(b){let O=Yn[b];I=xf.clone(O.uniforms)}else I=w.uniforms;return I}function E(w,b){let I;for(let O=0,z=h.length;O<z;O++){let B=h[O];if(B.cacheKey===b){I=B,++I.usedTimes;break}}return I===void 0&&(I=new Xx(s,b,w,r),h.push(I)),I}function A(w){if(--w.usedTimes===0){let b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function C(w){l.remove(w)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:E,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:L}}function Zx(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Jx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Wf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Xf(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,d,p,g,x,m){let f=s[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),t++,f}function a(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):e.push(f)}function l(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||Jx),n.length>1&&n.sort(d||Wf),i.length>1&&i.sort(d||Wf)}function h(){for(let u=t,d=s.length;u<d;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Kx(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Xf,s.set(n,[o])):i>=r.length?(o=new Xf,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function $x(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Wt};break;case"SpotLight":e={position:new P,direction:new P,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function jx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Qx=0;function t_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function e_(s){let t=new $x,e=jx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let i=new P,r=new Te,o=new Te;function a(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,S=0,v=0,_=0,E=0,A=0,C=0;c.sort(t_);for(let w=0,b=c.length;w<b;w++){let I=c[w],O=I.color,z=I.intensity,B=I.distance,W=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=O.r*z,u+=O.g*z,d+=O.b*z;else if(I.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(I.sh.coefficients[G],z);C++}else if(I.isDirectionalLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,k=e.get(I);k.shadowIntensity=Z.intensity,k.shadowBias=Z.bias,k.shadowNormalBias=Z.normalBias,k.shadowRadius=Z.radius,k.shadowMapSize=Z.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=I.shadow.matrix,S++}n.directional[p]=G,p++}else if(I.isSpotLight){let G=t.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(O).multiplyScalar(z),G.distance=B,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[x]=G;let Z=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,Z.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[x]=Z.matrix,I.castShadow){let k=e.get(I);k.shadowIntensity=Z.intensity,k.shadowBias=Z.bias,k.shadowNormalBias=Z.normalBias,k.shadowRadius=Z.radius,k.shadowMapSize=Z.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=W,_++}x++}else if(I.isRectAreaLight){let G=t.get(I);G.color.copy(O).multiplyScalar(z),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=G,m++}else if(I.isPointLight){let G=t.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let Z=I.shadow,k=e.get(I);k.shadowIntensity=Z.intensity,k.shadowBias=Z.bias,k.shadowNormalBias=Z.normalBias,k.shadowRadius=Z.radius,k.shadowMapSize=Z.mapSize,k.shadowCameraNear=Z.camera.near,k.shadowCameraFar=Z.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=I.shadow.matrix,v++}n.point[g]=G,g++}else if(I.isHemisphereLight){let G=t.get(I);G.skyColor.copy(I.color).multiplyScalar(z),G.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[f]=G,f++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let L=n.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==f||L.numDirectionalShadows!==S||L.numPointShadows!==v||L.numSpotShadows!==_||L.numSpotMaps!==E||L.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+E-A,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,L.directionalLength=p,L.pointLength=g,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=f,L.numDirectionalShadows=S,L.numPointShadows=v,L.numSpotShadows=_,L.numSpotMaps=E,L.numLightProbes=C,n.version=Qx++)}function l(c,h){let u=0,d=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,S=c.length;f<S;f++){let v=c[f];if(v.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(v.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function qf(s){let t=new e_(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function n_(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new qf(s),t.set(i,[a])):r>=o.length?(a=new qf(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var i_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s_=`uniform sampler2D shadow_pass;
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
}`;function r_(s,t,e){let n=new Xs,i=new ht,r=new ht,o=new Re,a=new _a({depthPacking:rf}),l=new ya,c={},h=e.maxTextureSize,u={[li]:Qe,[Qe]:li,[Xn]:Xn},d=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:i_,fragmentShader:s_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ie;g.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ye(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hc;let f=this.type;this.render=function(A,C,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let w=s.getRenderTarget(),b=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),O=s.state;O.setBlending(fi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let z=f!==Wn&&this.type===Wn,B=f===Wn&&this.type!==Wn;for(let W=0,G=A.length;W<G;W++){let Z=A[W],k=Z.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let ut=k.getFrameExtents();if(i.multiply(ut),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ut.x),i.x=r.x*ut.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ut.y),i.y=r.y*ut.y,k.mapSize.y=r.y)),k.map===null||z===!0||B===!0){let bt=this.type!==Wn?{minFilter:bn,magFilter:bn}:{};k.map!==null&&k.map.dispose(),k.map=new Hn(i.x,i.y,bt),k.map.texture.name=Z.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();let gt=k.getViewportCount();for(let bt=0;bt<gt;bt++){let Xt=k.getViewport(bt);o.set(r.x*Xt.x,r.y*Xt.y,r.x*Xt.z,r.y*Xt.w),O.viewport(o),k.updateMatrices(Z,bt),n=k.getFrustum(),_(C,L,k.camera,Z,this.type)}k.isPointLightShadow!==!0&&this.type===Wn&&S(k,L),k.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(w,b,I)};function S(A,C){let L=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Hn(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(C,null,L,d,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(C,null,L,p,x,null)}function v(A,C,L,w){let b=null,I=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)b=I;else if(b=L.isPointLight===!0?l:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let O=b.uuid,z=C.uuid,B=c[O];B===void 0&&(B={},c[O]=B);let W=B[z];W===void 0&&(W=b.clone(),B[z]=W,C.addEventListener("dispose",E)),b=W}if(b.visible=C.visible,b.wireframe=C.wireframe,w===Wn?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:u[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let O=s.properties.get(b);O.light=L}return b}function _(A,C,L,w,b){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===Wn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);let z=t.update(A),B=A.material;if(Array.isArray(B)){let W=z.groups;for(let G=0,Z=W.length;G<Z;G++){let k=W[G],ut=B[k.materialIndex];if(ut&&ut.visible){let gt=v(A,ut,w,b);A.onBeforeShadow(s,A,C,L,z,gt,k),s.renderBufferDirect(L,null,z,gt,A,k),A.onAfterShadow(s,A,C,L,z,gt,k)}}}else if(B.visible){let W=v(A,B,w,b);A.onBeforeShadow(s,A,C,L,z,W,null),s.renderBufferDirect(L,null,z,W,A,null),A.onAfterShadow(s,A,C,L,z,W,null)}}let O=A.children;for(let z=0,B=O.length;z<B;z++)_(O[z],C,L,w,b)}function E(A){A.target.removeEventListener("dispose",E);for(let L in c){let w=c[L],b=A.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var o_={[Ia]:Pa,[La]:Na,[Da]:Fa,[$i]:Ua,[Pa]:Ia,[Na]:La,[Fa]:Da,[Ua]:$i};function a_(s,t){function e(){let D=!1,lt=new Re,pt=null,Et=new Re(0,0,0,0);return{setMask:function(ot){pt!==ot&&!D&&(s.colorMask(ot,ot,ot,ot),pt=ot)},setLocked:function(ot){D=ot},setClear:function(ot,Q,Pt,Jt,Me){Me===!0&&(ot*=Jt,Q*=Jt,Pt*=Jt),lt.set(ot,Q,Pt,Jt),Et.equals(lt)===!1&&(s.clearColor(ot,Q,Pt,Jt),Et.copy(lt))},reset:function(){D=!1,pt=null,Et.set(-1,0,0,0)}}}function n(){let D=!1,lt=!1,pt=null,Et=null,ot=null;return{setReversed:function(Q){if(lt!==Q){let Pt=t.get("EXT_clip_control");Q?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),lt=Q;let Jt=ot;ot=null,this.setClear(Jt)}},getReversed:function(){return lt},setTest:function(Q){Q?nt(s.DEPTH_TEST):St(s.DEPTH_TEST)},setMask:function(Q){pt!==Q&&!D&&(s.depthMask(Q),pt=Q)},setFunc:function(Q){if(lt&&(Q=o_[Q]),Et!==Q){switch(Q){case Ia:s.depthFunc(s.NEVER);break;case Pa:s.depthFunc(s.ALWAYS);break;case La:s.depthFunc(s.LESS);break;case $i:s.depthFunc(s.LEQUAL);break;case Da:s.depthFunc(s.EQUAL);break;case Ua:s.depthFunc(s.GEQUAL);break;case Na:s.depthFunc(s.GREATER);break;case Fa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Et=Q}},setLocked:function(Q){D=Q},setClear:function(Q){ot!==Q&&(lt&&(Q=1-Q),s.clearDepth(Q),ot=Q)},reset:function(){D=!1,pt=null,Et=null,ot=null,lt=!1}}}function i(){let D=!1,lt=null,pt=null,Et=null,ot=null,Q=null,Pt=null,Jt=null,Me=null;return{setTest:function(he){D||(he?nt(s.STENCIL_TEST):St(s.STENCIL_TEST))},setMask:function(he){lt!==he&&!D&&(s.stencilMask(he),lt=he)},setFunc:function(he,jn,kn){(pt!==he||Et!==jn||ot!==kn)&&(s.stencilFunc(he,jn,kn),pt=he,Et=jn,ot=kn)},setOp:function(he,jn,kn){(Q!==he||Pt!==jn||Jt!==kn)&&(s.stencilOp(he,jn,kn),Q=he,Pt=jn,Jt=kn)},setLocked:function(he){D=he},setClear:function(he){Me!==he&&(s.clearStencil(he),Me=he)},reset:function(){D=!1,lt=null,pt=null,Et=null,ot=null,Q=null,Pt=null,Jt=null,Me=null}}}let r=new e,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,S=null,v=null,_=null,E=null,A=null,C=new Wt(0,0,0),L=0,w=!1,b=null,I=null,O=null,z=null,B=null,W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Z=0,k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(k)[1]),G=Z>=1):k.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),G=Z>=2);let ut=null,gt={},bt=s.getParameter(s.SCISSOR_BOX),Xt=s.getParameter(s.VIEWPORT),re=new Re().fromArray(bt),ue=new Re().fromArray(Xt);function oe(D,lt,pt,Et){let ot=new Uint8Array(4),Q=s.createTexture();s.bindTexture(D,Q),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Pt=0;Pt<pt;Pt++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(lt,0,s.RGBA,1,1,Et,0,s.RGBA,s.UNSIGNED_BYTE,ot):s.texImage2D(lt+Pt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ot);return Q}let J={};J[s.TEXTURE_2D]=oe(s.TEXTURE_2D,s.TEXTURE_2D,1),J[s.TEXTURE_CUBE_MAP]=oe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[s.TEXTURE_2D_ARRAY]=oe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),J[s.TEXTURE_3D]=oe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(s.DEPTH_TEST),o.setFunc($i),$(!1),K(Vc),nt(s.CULL_FACE),et(fi);function nt(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function St(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Nt(D,lt){return u[D]!==lt?(s.bindFramebuffer(D,lt),u[D]=lt,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=lt),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=lt),!0):!1}function Ct(D,lt){let pt=p,Et=!1;if(D){pt=d.get(lt),pt===void 0&&(pt=[],d.set(lt,pt));let ot=D.textures;if(pt.length!==ot.length||pt[0]!==s.COLOR_ATTACHMENT0){for(let Q=0,Pt=ot.length;Q<Pt;Q++)pt[Q]=s.COLOR_ATTACHMENT0+Q;pt.length=ot.length,Et=!0}}else pt[0]!==s.BACK&&(pt[0]=s.BACK,Et=!0);Et&&s.drawBuffers(pt)}function te(D){return g!==D?(s.useProgram(D),g=D,!0):!1}let ve={[Ei]:s.FUNC_ADD,[Iu]:s.FUNC_SUBTRACT,[Pu]:s.FUNC_REVERSE_SUBTRACT};ve[Lu]=s.MIN,ve[Du]=s.MAX;let R={[Uu]:s.ZERO,[Nu]:s.ONE,[Fu]:s.SRC_COLOR,[Qo]:s.SRC_ALPHA,[Hu]:s.SRC_ALPHA_SATURATE,[zu]:s.DST_COLOR,[Bu]:s.DST_ALPHA,[Ou]:s.ONE_MINUS_SRC_COLOR,[ta]:s.ONE_MINUS_SRC_ALPHA,[Vu]:s.ONE_MINUS_DST_COLOR,[ku]:s.ONE_MINUS_DST_ALPHA,[Gu]:s.CONSTANT_COLOR,[Wu]:s.ONE_MINUS_CONSTANT_COLOR,[Xu]:s.CONSTANT_ALPHA,[qu]:s.ONE_MINUS_CONSTANT_ALPHA};function et(D,lt,pt,Et,ot,Q,Pt,Jt,Me,he){if(D===fi){x===!0&&(St(s.BLEND),x=!1);return}if(x===!1&&(nt(s.BLEND),x=!0),D!==Ru){if(D!==m||he!==w){if((f!==Ei||_!==Ei)&&(s.blendEquation(s.FUNC_ADD),f=Ei,_=Ei),he)switch(D){case Ki:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case eo:s.blendFunc(s.ONE,s.ONE);break;case Gc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Wc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ki:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case eo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Gc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}S=null,v=null,E=null,A=null,C.set(0,0,0),L=0,m=D,w=he}return}ot=ot||lt,Q=Q||pt,Pt=Pt||Et,(lt!==f||ot!==_)&&(s.blendEquationSeparate(ve[lt],ve[ot]),f=lt,_=ot),(pt!==S||Et!==v||Q!==E||Pt!==A)&&(s.blendFuncSeparate(R[pt],R[Et],R[Q],R[Pt]),S=pt,v=Et,E=Q,A=Pt),(Jt.equals(C)===!1||Me!==L)&&(s.blendColor(Jt.r,Jt.g,Jt.b,Me),C.copy(Jt),L=Me),m=D,w=!1}function j(D,lt){D.side===Xn?St(s.CULL_FACE):nt(s.CULL_FACE);let pt=D.side===Qe;lt&&(pt=!pt),$(pt),D.blending===Ki&&D.transparent===!1?et(fi):et(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let Et=D.stencilWrite;a.setTest(Et),Et&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),st(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?nt(s.SAMPLE_ALPHA_TO_COVERAGE):St(s.SAMPLE_ALPHA_TO_COVERAGE)}function $(D){b!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),b=D)}function K(D){D!==Eu?(nt(s.CULL_FACE),D!==I&&(D===Vc?s.cullFace(s.BACK):D===Au?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):St(s.CULL_FACE),I=D}function ft(D){D!==O&&(G&&s.lineWidth(D),O=D)}function st(D,lt,pt){D?(nt(s.POLYGON_OFFSET_FILL),(z!==lt||B!==pt)&&(s.polygonOffset(lt,pt),z=lt,B=pt)):St(s.POLYGON_OFFSET_FILL)}function dt(D){D?nt(s.SCISSOR_TEST):St(s.SCISSOR_TEST)}function Zt(D){D===void 0&&(D=s.TEXTURE0+W-1),ut!==D&&(s.activeTexture(D),ut=D)}function Gt(D,lt,pt){pt===void 0&&(ut===null?pt=s.TEXTURE0+W-1:pt=ut);let Et=gt[pt];Et===void 0&&(Et={type:void 0,texture:void 0},gt[pt]=Et),(Et.type!==D||Et.texture!==lt)&&(ut!==pt&&(s.activeTexture(pt),ut=pt),s.bindTexture(D,lt||J[D]),Et.type=D,Et.texture=lt)}function T(){let D=gt[ut];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function y(){try{s.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function F(){try{s.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function X(){try{s.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function tt(){try{s.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{s.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Lt(){try{s.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ct(){try{s.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Rt(){try{s.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function It(){try{s.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function rt(){try{s.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function yt(D){re.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),re.copy(D))}function zt(D){ue.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),ue.copy(D))}function Dt(D,lt){let pt=c.get(lt);pt===void 0&&(pt=new WeakMap,c.set(lt,pt));let Et=pt.get(D);Et===void 0&&(Et=s.getUniformBlockIndex(lt,D.name),pt.set(D,Et))}function xt(D,lt){let Et=c.get(lt).get(D);l.get(lt)!==Et&&(s.uniformBlockBinding(lt,Et,D.__bindingPointIndex),l.set(lt,Et))}function Kt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ut=null,gt={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,S=null,v=null,_=null,E=null,A=null,C=new Wt(0,0,0),L=0,w=!1,b=null,I=null,O=null,z=null,B=null,re.set(0,0,s.canvas.width,s.canvas.height),ue.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:St,bindFramebuffer:Nt,drawBuffers:Ct,useProgram:te,setBlending:et,setMaterial:j,setFlipSided:$,setCullFace:K,setLineWidth:ft,setPolygonOffset:st,setScissorTest:dt,activeTexture:Zt,bindTexture:Gt,unbindTexture:T,compressedTexImage2D:y,compressedTexImage3D:F,texImage2D:It,texImage3D:rt,updateUBOMapping:Dt,uniformBlockBinding:xt,texStorage2D:ct,texStorage3D:Rt,texSubImage2D:X,texSubImage3D:tt,compressedTexSubImage2D:Y,compressedTexSubImage3D:Lt,scissor:yt,viewport:zt,reset:Kt}}function l_(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,y){return p?new OffscreenCanvas(T,y):Er("canvas")}function x(T,y,F){let X=1,tt=Gt(T);if((tt.width>F||tt.height>F)&&(X=F/Math.max(tt.width,tt.height)),X<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let Y=Math.floor(X*tt.width),Lt=Math.floor(X*tt.height);u===void 0&&(u=g(Y,Lt));let ct=y?g(Y,Lt):u;return ct.width=Y,ct.height=Lt,ct.getContext("2d").drawImage(T,0,0,Y,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Y+"x"+Lt+")."),ct}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),T;return T}function m(T){return T.generateMipmaps}function f(T){s.generateMipmap(T)}function S(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(T,y,F,X,tt=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Y=y;if(y===s.RED&&(F===s.FLOAT&&(Y=s.R32F),F===s.HALF_FLOAT&&(Y=s.R16F),F===s.UNSIGNED_BYTE&&(Y=s.R8)),y===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(Y=s.R8UI),F===s.UNSIGNED_SHORT&&(Y=s.R16UI),F===s.UNSIGNED_INT&&(Y=s.R32UI),F===s.BYTE&&(Y=s.R8I),F===s.SHORT&&(Y=s.R16I),F===s.INT&&(Y=s.R32I)),y===s.RG&&(F===s.FLOAT&&(Y=s.RG32F),F===s.HALF_FLOAT&&(Y=s.RG16F),F===s.UNSIGNED_BYTE&&(Y=s.RG8)),y===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(Y=s.RG8UI),F===s.UNSIGNED_SHORT&&(Y=s.RG16UI),F===s.UNSIGNED_INT&&(Y=s.RG32UI),F===s.BYTE&&(Y=s.RG8I),F===s.SHORT&&(Y=s.RG16I),F===s.INT&&(Y=s.RG32I)),y===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),F===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),F===s.UNSIGNED_INT&&(Y=s.RGB32UI),F===s.BYTE&&(Y=s.RGB8I),F===s.SHORT&&(Y=s.RGB16I),F===s.INT&&(Y=s.RGB32I)),y===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),F===s.UNSIGNED_INT&&(Y=s.RGBA32UI),F===s.BYTE&&(Y=s.RGBA8I),F===s.SHORT&&(Y=s.RGBA16I),F===s.INT&&(Y=s.RGBA32I)),y===s.RGB&&(F===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),F===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),y===s.RGBA){let Lt=tt?wr:ae.getTransfer(X);F===s.FLOAT&&(Y=s.RGBA32F),F===s.HALF_FLOAT&&(Y=s.RGBA16F),F===s.UNSIGNED_BYTE&&(Y=Lt===fe?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(T,y){let F;return T?y===null||y===Ui||y===js?F=s.DEPTH24_STENCIL8:y===qn?F=s.DEPTH32F_STENCIL8:y===Ks&&(F=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ui||y===js?F=s.DEPTH_COMPONENT24:y===qn?F=s.DEPTH_COMPONENT32F:y===Ks&&(F=s.DEPTH_COMPONENT16),F}function E(T,y){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==bn&&T.minFilter!==Nn?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function A(T){let y=T.target;y.removeEventListener("dispose",A),L(y),y.isVideoTexture&&h.delete(y)}function C(T){let y=T.target;y.removeEventListener("dispose",C),b(y)}function L(T){let y=n.get(T);if(y.__webglInit===void 0)return;let F=T.source,X=d.get(F);if(X){let tt=X[y.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&w(T),Object.keys(X).length===0&&d.delete(F)}n.remove(T)}function w(T){let y=n.get(T);s.deleteTexture(y.__webglTexture);let F=T.source,X=d.get(F);delete X[y.__cacheKey],o.memory.textures--}function b(T){let y=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(y.__webglFramebuffer[X]))for(let tt=0;tt<y.__webglFramebuffer[X].length;tt++)s.deleteFramebuffer(y.__webglFramebuffer[X][tt]);else s.deleteFramebuffer(y.__webglFramebuffer[X]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[X])}else{if(Array.isArray(y.__webglFramebuffer))for(let X=0;X<y.__webglFramebuffer.length;X++)s.deleteFramebuffer(y.__webglFramebuffer[X]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let X=0;X<y.__webglColorRenderbuffer.length;X++)y.__webglColorRenderbuffer[X]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[X]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let F=T.textures;for(let X=0,tt=F.length;X<tt;X++){let Y=n.get(F[X]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(F[X])}n.remove(T)}let I=0;function O(){I=0}function z(){let T=I;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),I+=1,T}function B(T){let y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function W(T,y){let F=n.get(T);if(T.isVideoTexture&&dt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&F.__version!==T.version){let X=T.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(F,T,y);return}}else T.isExternalTexture&&(F.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+y)}function G(T,y){let F=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){J(F,T,y);return}e.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+y)}function Z(T,y){let F=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){J(F,T,y);return}e.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+y)}function k(T,y){let F=n.get(T);if(T.version>0&&F.__version!==T.version){nt(F,T,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+y)}let ut={[ea]:s.REPEAT,[Ti]:s.CLAMP_TO_EDGE,[na]:s.MIRRORED_REPEAT},gt={[bn]:s.NEAREST,[nf]:s.NEAREST_MIPMAP_NEAREST,[io]:s.NEAREST_MIPMAP_LINEAR,[Nn]:s.LINEAR,[za]:s.LINEAR_MIPMAP_NEAREST,[Di]:s.LINEAR_MIPMAP_LINEAR},bt={[af]:s.NEVER,[df]:s.ALWAYS,[lf]:s.LESS,[eh]:s.LEQUAL,[cf]:s.EQUAL,[ff]:s.GEQUAL,[hf]:s.GREATER,[uf]:s.NOTEQUAL};function Xt(T,y){if(y.type===qn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Nn||y.magFilter===za||y.magFilter===io||y.magFilter===Di||y.minFilter===Nn||y.minFilter===za||y.minFilter===io||y.minFilter===Di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,ut[y.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,ut[y.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,ut[y.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,gt[y.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,gt[y.minFilter]),y.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,bt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===bn||y.minFilter!==io&&y.minFilter!==Di||y.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");s.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function re(T,y){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",A));let X=y.source,tt=d.get(X);tt===void 0&&(tt={},d.set(X,tt));let Y=B(y);if(Y!==T.__cacheKey){tt[Y]===void 0&&(tt[Y]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,F=!0),tt[Y].usedTimes++;let Lt=tt[T.__cacheKey];Lt!==void 0&&(tt[T.__cacheKey].usedTimes--,Lt.usedTimes===0&&w(y)),T.__cacheKey=Y,T.__webglTexture=tt[Y].texture}return F}function ue(T,y,F){return Math.floor(Math.floor(T/F)/y)}function oe(T,y,F,X){let Y=T.updateRanges;if(Y.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,F,X,y.data);else{Y.sort((rt,yt)=>rt.start-yt.start);let Lt=0;for(let rt=1;rt<Y.length;rt++){let yt=Y[Lt],zt=Y[rt],Dt=yt.start+yt.count,xt=ue(zt.start,y.width,4),Kt=ue(yt.start,y.width,4);zt.start<=Dt+1&&xt===Kt&&ue(zt.start+zt.count-1,y.width,4)===xt?yt.count=Math.max(yt.count,zt.start+zt.count-yt.start):(++Lt,Y[Lt]=zt)}Y.length=Lt+1;let ct=s.getParameter(s.UNPACK_ROW_LENGTH),Rt=s.getParameter(s.UNPACK_SKIP_PIXELS),It=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let rt=0,yt=Y.length;rt<yt;rt++){let zt=Y[rt],Dt=Math.floor(zt.start/4),xt=Math.ceil(zt.count/4),Kt=Dt%y.width,D=Math.floor(Dt/y.width),lt=xt,pt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Kt),s.pixelStorei(s.UNPACK_SKIP_ROWS,D),e.texSubImage2D(s.TEXTURE_2D,0,Kt,D,lt,pt,F,X,y.data)}T.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ct),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Rt),s.pixelStorei(s.UNPACK_SKIP_ROWS,It)}}function J(T,y,F){let X=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(X=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(X=s.TEXTURE_3D);let tt=re(T,y),Y=y.source;e.bindTexture(X,T.__webglTexture,s.TEXTURE0+F);let Lt=n.get(Y);if(Y.version!==Lt.__version||tt===!0){e.activeTexture(s.TEXTURE0+F);let ct=ae.getPrimaries(ae.workingColorSpace),Rt=y.colorSpace===pi?null:ae.getPrimaries(y.colorSpace),It=y.colorSpace===pi||ct===Rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let rt=x(y.image,!1,i.maxTextureSize);rt=Zt(y,rt);let yt=r.convert(y.format,y.colorSpace),zt=r.convert(y.type),Dt=v(y.internalFormat,yt,zt,y.colorSpace,y.isVideoTexture);Xt(X,y);let xt,Kt=y.mipmaps,D=y.isVideoTexture!==!0,lt=Lt.__version===void 0||tt===!0,pt=Y.dataReady,Et=E(y,rt);if(y.isDepthTexture)Dt=_(y.format===Qs,y.type),lt&&(D?e.texStorage2D(s.TEXTURE_2D,1,Dt,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,Dt,rt.width,rt.height,0,yt,zt,null));else if(y.isDataTexture)if(Kt.length>0){D&&lt&&e.texStorage2D(s.TEXTURE_2D,Et,Dt,Kt[0].width,Kt[0].height);for(let ot=0,Q=Kt.length;ot<Q;ot++)xt=Kt[ot],D?pt&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,xt.width,xt.height,yt,zt,xt.data):e.texImage2D(s.TEXTURE_2D,ot,Dt,xt.width,xt.height,0,yt,zt,xt.data);y.generateMipmaps=!1}else D?(lt&&e.texStorage2D(s.TEXTURE_2D,Et,Dt,rt.width,rt.height),pt&&oe(y,rt,yt,zt)):e.texImage2D(s.TEXTURE_2D,0,Dt,rt.width,rt.height,0,yt,zt,rt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){D&&lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Et,Dt,Kt[0].width,Kt[0].height,rt.depth);for(let ot=0,Q=Kt.length;ot<Q;ot++)if(xt=Kt[ot],y.format!==Sn)if(yt!==null)if(D){if(pt)if(y.layerUpdates.size>0){let Pt=lh(xt.width,xt.height,y.format,y.type);for(let Jt of y.layerUpdates){let Me=xt.data.subarray(Jt*Pt/xt.data.BYTES_PER_ELEMENT,(Jt+1)*Pt/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,Jt,xt.width,xt.height,1,yt,Me)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,xt.width,xt.height,rt.depth,yt,xt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ot,Dt,xt.width,xt.height,rt.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?pt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,xt.width,xt.height,rt.depth,yt,zt,xt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ot,Dt,xt.width,xt.height,rt.depth,0,yt,zt,xt.data)}else{D&&lt&&e.texStorage2D(s.TEXTURE_2D,Et,Dt,Kt[0].width,Kt[0].height);for(let ot=0,Q=Kt.length;ot<Q;ot++)xt=Kt[ot],y.format!==Sn?yt!==null?D?pt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ot,0,0,xt.width,xt.height,yt,xt.data):e.compressedTexImage2D(s.TEXTURE_2D,ot,Dt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?pt&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,xt.width,xt.height,yt,zt,xt.data):e.texImage2D(s.TEXTURE_2D,ot,Dt,xt.width,xt.height,0,yt,zt,xt.data)}else if(y.isDataArrayTexture)if(D){if(lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Et,Dt,rt.width,rt.height,rt.depth),pt)if(y.layerUpdates.size>0){let ot=lh(rt.width,rt.height,y.format,y.type);for(let Q of y.layerUpdates){let Pt=rt.data.subarray(Q*ot/rt.data.BYTES_PER_ELEMENT,(Q+1)*ot/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,rt.width,rt.height,1,yt,zt,Pt)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,yt,zt,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Dt,rt.width,rt.height,rt.depth,0,yt,zt,rt.data);else if(y.isData3DTexture)D?(lt&&e.texStorage3D(s.TEXTURE_3D,Et,Dt,rt.width,rt.height,rt.depth),pt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,yt,zt,rt.data)):e.texImage3D(s.TEXTURE_3D,0,Dt,rt.width,rt.height,rt.depth,0,yt,zt,rt.data);else if(y.isFramebufferTexture){if(lt)if(D)e.texStorage2D(s.TEXTURE_2D,Et,Dt,rt.width,rt.height);else{let ot=rt.width,Q=rt.height;for(let Pt=0;Pt<Et;Pt++)e.texImage2D(s.TEXTURE_2D,Pt,Dt,ot,Q,0,yt,zt,null),ot>>=1,Q>>=1}}else if(Kt.length>0){if(D&&lt){let ot=Gt(Kt[0]);e.texStorage2D(s.TEXTURE_2D,Et,Dt,ot.width,ot.height)}for(let ot=0,Q=Kt.length;ot<Q;ot++)xt=Kt[ot],D?pt&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,yt,zt,xt):e.texImage2D(s.TEXTURE_2D,ot,Dt,yt,zt,xt);y.generateMipmaps=!1}else if(D){if(lt){let ot=Gt(rt);e.texStorage2D(s.TEXTURE_2D,Et,Dt,ot.width,ot.height)}pt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,yt,zt,rt)}else e.texImage2D(s.TEXTURE_2D,0,Dt,yt,zt,rt);m(y)&&f(X),Lt.__version=Y.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function nt(T,y,F){if(y.image.length!==6)return;let X=re(T,y),tt=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+F);let Y=n.get(tt);if(tt.version!==Y.__version||X===!0){e.activeTexture(s.TEXTURE0+F);let Lt=ae.getPrimaries(ae.workingColorSpace),ct=y.colorSpace===pi?null:ae.getPrimaries(y.colorSpace),Rt=y.colorSpace===pi||Lt===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let It=y.isCompressedTexture||y.image[0].isCompressedTexture,rt=y.image[0]&&y.image[0].isDataTexture,yt=[];for(let Q=0;Q<6;Q++)!It&&!rt?yt[Q]=x(y.image[Q],!0,i.maxCubemapSize):yt[Q]=rt?y.image[Q].image:y.image[Q],yt[Q]=Zt(y,yt[Q]);let zt=yt[0],Dt=r.convert(y.format,y.colorSpace),xt=r.convert(y.type),Kt=v(y.internalFormat,Dt,xt,y.colorSpace),D=y.isVideoTexture!==!0,lt=Y.__version===void 0||X===!0,pt=tt.dataReady,Et=E(y,zt);Xt(s.TEXTURE_CUBE_MAP,y);let ot;if(It){D&&lt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Et,Kt,zt.width,zt.height);for(let Q=0;Q<6;Q++){ot=yt[Q].mipmaps;for(let Pt=0;Pt<ot.length;Pt++){let Jt=ot[Pt];y.format!==Sn?Dt!==null?D?pt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt,0,0,Jt.width,Jt.height,Dt,Jt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt,Kt,Jt.width,Jt.height,0,Jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt,0,0,Jt.width,Jt.height,Dt,xt,Jt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt,Kt,Jt.width,Jt.height,0,Dt,xt,Jt.data)}}}else{if(ot=y.mipmaps,D&&lt){ot.length>0&&Et++;let Q=Gt(yt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Et,Kt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(rt){D?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,yt[Q].width,yt[Q].height,Dt,xt,yt[Q].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Kt,yt[Q].width,yt[Q].height,0,Dt,xt,yt[Q].data);for(let Pt=0;Pt<ot.length;Pt++){let Me=ot[Pt].image[Q].image;D?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt+1,0,0,Me.width,Me.height,Dt,xt,Me.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt+1,Kt,Me.width,Me.height,0,Dt,xt,Me.data)}}else{D?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Dt,xt,yt[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Kt,Dt,xt,yt[Q]);for(let Pt=0;Pt<ot.length;Pt++){let Jt=ot[Pt];D?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt+1,0,0,Dt,xt,Jt.image[Q]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt+1,Kt,Dt,xt,Jt.image[Q])}}}m(y)&&f(s.TEXTURE_CUBE_MAP),Y.__version=tt.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function St(T,y,F,X,tt,Y){let Lt=r.convert(F.format,F.colorSpace),ct=r.convert(F.type),Rt=v(F.internalFormat,Lt,ct,F.colorSpace),It=n.get(y),rt=n.get(F);if(rt.__renderTarget=y,!It.__hasExternalTextures){let yt=Math.max(1,y.width>>Y),zt=Math.max(1,y.height>>Y);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,Y,Rt,yt,zt,y.depth,0,Lt,ct,null):e.texImage2D(tt,Y,Rt,yt,zt,0,Lt,ct,null)}e.bindFramebuffer(s.FRAMEBUFFER,T),st(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,X,tt,rt.__webglTexture,0,ft(y)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,X,tt,rt.__webglTexture,Y),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Nt(T,y,F){if(s.bindRenderbuffer(s.RENDERBUFFER,T),y.depthBuffer){let X=y.depthTexture,tt=X&&X.isDepthTexture?X.type:null,Y=_(y.stencilBuffer,tt),Lt=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=ft(y);st(y)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct,Y,y.width,y.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct,Y,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Y,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Lt,s.RENDERBUFFER,T)}else{let X=y.textures;for(let tt=0;tt<X.length;tt++){let Y=X[tt],Lt=r.convert(Y.format,Y.colorSpace),ct=r.convert(Y.type),Rt=v(Y.internalFormat,Lt,ct,Y.colorSpace),It=ft(y);F&&st(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,It,Rt,y.width,y.height):st(y)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,It,Rt,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Rt,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ct(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(y.depthTexture);X.__renderTarget=y,(!X.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),W(y.depthTexture,0);let tt=X.__webglTexture,Y=ft(y);if(y.depthTexture.format===ks)st(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0);else if(y.depthTexture.format===Qs)st(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function te(T){let y=n.get(T),F=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){let X=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),X){let tt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,X.removeEventListener("dispose",tt)};X.addEventListener("dispose",tt),y.__depthDisposeCallback=tt}y.__boundDepthTexture=X}if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let X=T.texture.mipmaps;X&&X.length>0?Ct(y.__webglFramebuffer[0],T):Ct(y.__webglFramebuffer,T)}else if(F){y.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[X]),y.__webglDepthbuffer[X]===void 0)y.__webglDepthbuffer[X]=s.createRenderbuffer(),Nt(y.__webglDepthbuffer[X],T,!1);else{let tt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer[X];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,Y)}}else{let X=T.texture.mipmaps;if(X&&X.length>0?e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),Nt(y.__webglDepthbuffer,T,!1);else{let tt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,Y)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ve(T,y,F){let X=n.get(T);y!==void 0&&St(X.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&te(T)}function R(T){let y=T.texture,F=n.get(T),X=n.get(y);T.addEventListener("dispose",C);let tt=T.textures,Y=T.isWebGLCubeRenderTarget===!0,Lt=tt.length>1;if(Lt||(X.__webglTexture===void 0&&(X.__webglTexture=s.createTexture()),X.__version=y.version,o.memory.textures++),Y){F.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer[ct]=[];for(let Rt=0;Rt<y.mipmaps.length;Rt++)F.__webglFramebuffer[ct][Rt]=s.createFramebuffer()}else F.__webglFramebuffer[ct]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer=[];for(let ct=0;ct<y.mipmaps.length;ct++)F.__webglFramebuffer[ct]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(Lt)for(let ct=0,Rt=tt.length;ct<Rt;ct++){let It=n.get(tt[ct]);It.__webglTexture===void 0&&(It.__webglTexture=s.createTexture(),o.memory.textures++)}if(T.samples>0&&st(T)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ct=0;ct<tt.length;ct++){let Rt=tt[ct];F.__webglColorRenderbuffer[ct]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[ct]);let It=r.convert(Rt.format,Rt.colorSpace),rt=r.convert(Rt.type),yt=v(Rt.internalFormat,It,rt,Rt.colorSpace,T.isXRRenderTarget===!0),zt=ft(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,zt,yt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,F.__webglColorRenderbuffer[ct])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),Nt(F.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture),Xt(s.TEXTURE_CUBE_MAP,y);for(let ct=0;ct<6;ct++)if(y.mipmaps&&y.mipmaps.length>0)for(let Rt=0;Rt<y.mipmaps.length;Rt++)St(F.__webglFramebuffer[ct][Rt],T,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Rt);else St(F.__webglFramebuffer[ct],T,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(y)&&f(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let ct=0,Rt=tt.length;ct<Rt;ct++){let It=tt[ct],rt=n.get(It),yt=s.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(yt=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(yt,rt.__webglTexture),Xt(yt,It),St(F.__webglFramebuffer,T,It,s.COLOR_ATTACHMENT0+ct,yt,0),m(It)&&f(yt)}e.unbindTexture()}else{let ct=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ct=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ct,X.__webglTexture),Xt(ct,y),y.mipmaps&&y.mipmaps.length>0)for(let Rt=0;Rt<y.mipmaps.length;Rt++)St(F.__webglFramebuffer[Rt],T,y,s.COLOR_ATTACHMENT0,ct,Rt);else St(F.__webglFramebuffer,T,y,s.COLOR_ATTACHMENT0,ct,0);m(y)&&f(ct),e.unbindTexture()}T.depthBuffer&&te(T)}function et(T){let y=T.textures;for(let F=0,X=y.length;F<X;F++){let tt=y[F];if(m(tt)){let Y=S(T),Lt=n.get(tt).__webglTexture;e.bindTexture(Y,Lt),f(Y),e.unbindTexture()}}}let j=[],$=[];function K(T){if(T.samples>0){if(st(T)===!1){let y=T.textures,F=T.width,X=T.height,tt=s.COLOR_BUFFER_BIT,Y=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Lt=n.get(T),ct=y.length>1;if(ct)for(let It=0;It<y.length;It++)e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+It,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+It,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer);let Rt=T.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let It=0;It<y.length;It++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),ct){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Lt.__webglColorRenderbuffer[It]);let rt=n.get(y[It]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,rt,0)}s.blitFramebuffer(0,0,F,X,0,0,F,X,tt,s.NEAREST),l===!0&&(j.length=0,$.length=0,j.push(s.COLOR_ATTACHMENT0+It),T.depthBuffer&&T.resolveDepthBuffer===!1&&(j.push(Y),$.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,$)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,j))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ct)for(let It=0;It<y.length;It++){e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+It,s.RENDERBUFFER,Lt.__webglColorRenderbuffer[It]);let rt=n.get(y[It]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+It,s.TEXTURE_2D,rt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let y=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function ft(T){return Math.min(i.maxSamples,T.samples)}function st(T){let y=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function dt(T){let y=o.render.frame;h.get(T)!==y&&(h.set(T,y),T.update())}function Zt(T,y){let F=T.colorSpace,X=T.format,tt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==ji&&F!==pi&&(ae.getTransfer(F)===fe?(X!==Sn||tt!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),y}function Gt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=O,this.setTexture2D=W,this.setTexture2DArray=G,this.setTexture3D=Z,this.setTextureCube=k,this.rebindTextures=ve,this.setupRenderTarget=R,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=St,this.useMultisampledRTT=st}function c_(s,t){function e(n,i=pi){let r,o=ae.getTransfer(i);if(n===On)return s.UNSIGNED_BYTE;if(n===Ha)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ga)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Zc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Jc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===qc)return s.BYTE;if(n===Yc)return s.SHORT;if(n===Ks)return s.UNSIGNED_SHORT;if(n===Va)return s.INT;if(n===Ui)return s.UNSIGNED_INT;if(n===qn)return s.FLOAT;if(n===$s)return s.HALF_FLOAT;if(n===Kc)return s.ALPHA;if(n===$c)return s.RGB;if(n===Sn)return s.RGBA;if(n===ks)return s.DEPTH_COMPONENT;if(n===Qs)return s.DEPTH_STENCIL;if(n===jc)return s.RED;if(n===Wa)return s.RED_INTEGER;if(n===Qc)return s.RG;if(n===Xa)return s.RG_INTEGER;if(n===qa)return s.RGBA_INTEGER;if(n===so||n===ro||n===oo||n===ao)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===so)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===so)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ya||n===Za||n===Ja||n===Ka)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$a||n===ja||n===Qa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$a||n===ja)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qa)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===el)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===il)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ol)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===al)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ll)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ul)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dl)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pl||n===ml||n===gl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===pl)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xl||n===_l||n===yl||n===vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var h_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u_=`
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

}`,Mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new pn({vertexShader:h_,fragmentShader:u_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ye(new ts(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bh=class extends ci{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Mh,f={},S=e.getContextAttributes(),v=null,_=null,E=[],A=[],C=new ht,L=null,w=new qe;w.viewport=new Re;let b=new qe;b.viewport=new Re;let I=[w,b],O=new Ra,z=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let nt=E[J];return nt===void 0&&(nt=new Gs,E[J]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(J){let nt=E[J];return nt===void 0&&(nt=new Gs,E[J]=nt),nt.getGripSpace()},this.getHand=function(J){let nt=E[J];return nt===void 0&&(nt=new Gs,E[J]=nt),nt.getHandSpace()};function W(J){let nt=A.indexOf(J.inputSource);if(nt===-1)return;let St=E[nt];St!==void 0&&(St.update(J.inputSource,J.frame,c||o),St.dispatchEvent({type:J.type,data:J.inputSource}))}function G(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",Z);for(let J=0;J<E.length;J++){let nt=A[J];nt!==null&&(A[J]=null,E[J].disconnect(nt))}z=null,B=null,m.reset();for(let J in f)delete f[J];t.setRenderTarget(v),p=null,d=null,u=null,i=null,_=null,oe.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(v=t.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",G),i.addEventListener("inputsourceschange",Z),S.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Nt=null,Ct=null;S.depth&&(Ct=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=S.stencil?Qs:ks,Nt=S.stencil?js:Ui);let te={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(te),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Hn(d.textureWidth,d.textureHeight,{format:Sn,type:On,depthTexture:new Br(d.textureWidth,d.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let St={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,St),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Hn(p.framebufferWidth,p.framebufferHeight,{format:Sn,type:On,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),oe.setContext(i),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(J){for(let nt=0;nt<J.removed.length;nt++){let St=J.removed[nt],Nt=A.indexOf(St);Nt>=0&&(A[Nt]=null,E[Nt].disconnect(St))}for(let nt=0;nt<J.added.length;nt++){let St=J.added[nt],Nt=A.indexOf(St);if(Nt===-1){for(let te=0;te<E.length;te++)if(te>=A.length){A.push(St),Nt=te;break}else if(A[te]===null){A[te]=St,Nt=te;break}if(Nt===-1)break}let Ct=E[Nt];Ct&&Ct.connect(St)}}let k=new P,ut=new P;function gt(J,nt,St){k.setFromMatrixPosition(nt.matrixWorld),ut.setFromMatrixPosition(St.matrixWorld);let Nt=k.distanceTo(ut),Ct=nt.projectionMatrix.elements,te=St.projectionMatrix.elements,ve=Ct[14]/(Ct[10]-1),R=Ct[14]/(Ct[10]+1),et=(Ct[9]+1)/Ct[5],j=(Ct[9]-1)/Ct[5],$=(Ct[8]-1)/Ct[0],K=(te[8]+1)/te[0],ft=ve*$,st=ve*K,dt=Nt/(-$+K),Zt=dt*-$;if(nt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Zt),J.translateZ(dt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ct[10]===-1)J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let Gt=ve+dt,T=R+dt,y=ft-Zt,F=st+(Nt-Zt),X=et*R/T*Gt,tt=j*R/T*Gt;J.projectionMatrix.makePerspective(y,F,X,tt,Gt,T),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function bt(J,nt){nt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(nt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let nt=J.near,St=J.far;m.texture!==null&&(m.depthNear>0&&(nt=m.depthNear),m.depthFar>0&&(St=m.depthFar)),O.near=b.near=w.near=nt,O.far=b.far=w.far=St,(z!==O.near||B!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),z=O.near,B=O.far),O.layers.mask=J.layers.mask|6,w.layers.mask=O.layers.mask&3,b.layers.mask=O.layers.mask&5;let Nt=J.parent,Ct=O.cameras;bt(O,Nt);for(let te=0;te<Ct.length;te++)bt(Ct[te],Nt);Ct.length===2?gt(O,w,b):O.projectionMatrix.copy(w.projectionMatrix),Xt(J,O,Nt)};function Xt(J,nt,St){St===null?J.matrix.copy(nt.matrixWorld):(J.matrix.copy(St.matrixWorld),J.matrix.invert(),J.matrix.multiply(nt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(nt.projectionMatrix),J.projectionMatrixInverse.copy(nt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ra*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(J){return f[J]};let re=null;function ue(J,nt){if(h=nt.getViewerPose(c||o),g=nt,h!==null){let St=h.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let Nt=!1;St.length!==O.cameras.length&&(O.cameras.length=0,Nt=!0);for(let R=0;R<St.length;R++){let et=St[R],j=null;if(p!==null)j=p.getViewport(et);else{let K=u.getViewSubImage(d,et);j=K.viewport,R===0&&(t.setRenderTargetTextures(_,K.colorTexture,K.depthStencilTexture),t.setRenderTarget(_))}let $=I[R];$===void 0&&($=new qe,$.layers.enable(R),$.viewport=new Re,I[R]=$),$.matrix.fromArray(et.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(et.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(j.x,j.y,j.width,j.height),R===0&&(O.matrix.copy($.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Nt===!0&&O.cameras.push($)}let Ct=i.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let R=u.getDepthInformation(St[0]);R&&R.isValid&&R.texture&&m.init(R,i.renderState)}if(Ct&&Ct.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let R=0;R<St.length;R++){let et=St[R].camera;if(et){let j=f[et];j||(j=new kr,f[et]=j);let $=u.getCameraImage(et);j.sourceTexture=$}}}}for(let St=0;St<E.length;St++){let Nt=A[St],Ct=E[St];Nt!==null&&Ct!==void 0&&Ct.update(Nt,nt,c||o)}re&&re(J,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}let oe=new Yf;oe.setAnimationLoop(ue),this.setAnimationLoop=function(J){re=J},this.dispose=function(){}}},cs=new Fn,f_=new Te;function d_(s,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,sh(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,S,v,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,S,v):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Qe&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Qe&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let S=t.get(f),v=S.envMap,_=S.envMapRotation;v&&(m.envMap.value=v,cs.copy(_),cs.x*=-1,cs.y*=-1,cs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),m.envMapRotation.value.setFromMatrix4(f_.makeRotationFromEuler(cs)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,S,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*S,m.scale.value=v*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,S){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Qe&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let S=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function p_(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,v){let _=v.program;n.uniformBlockBinding(S,_)}function c(S,v){let _=i[S.id];_===void 0&&(g(S),_=h(S),i[S.id]=_,S.addEventListener("dispose",m));let E=v.program;n.updateUBOMapping(S,E);let A=t.render.frame;r[S.id]!==A&&(d(S),r[S.id]=A)}function h(S){let v=u();S.__bindingPointIndex=v;let _=s.createBuffer(),E=S.__size,A=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,E,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,_),_}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let v=i[S.id],_=S.uniforms,E=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let A=0,C=_.length;A<C;A++){let L=Array.isArray(_[A])?_[A]:[_[A]];for(let w=0,b=L.length;w<b;w++){let I=L[w];if(p(I,A,w,E)===!0){let O=I.__offset,z=Array.isArray(I.value)?I.value:[I.value],B=0;for(let W=0;W<z.length;W++){let G=z[W],Z=x(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,O+B,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,B),B+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(S,v,_,E){let A=S.value,C=v+"_"+_;if(E[C]===void 0)return typeof A=="number"||typeof A=="boolean"?E[C]=A:E[C]=A.clone(),!0;{let L=E[C];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return E[C]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(S){let v=S.uniforms,_=0,E=16;for(let C=0,L=v.length;C<L;C++){let w=Array.isArray(v[C])?v[C]:[v[C]];for(let b=0,I=w.length;b<I;b++){let O=w[b],z=Array.isArray(O.value)?O.value:[O.value];for(let B=0,W=z.length;B<W;B++){let G=z[B],Z=x(G),k=_%E,ut=k%Z.boundary,gt=k+ut;_+=ut,gt!==0&&E-gt<Z.storage&&(_+=E-gt),O.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=Z.storage}}}let A=_%E;return A>0&&(_+=E-A),S.__size=_,S.__cache={},this}function x(S){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function m(S){let v=S.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function f(){for(let S in i)s.deleteBuffer(i[S]);o=[],i={},r={}}return{bind:l,update:c,dispose:f}}var Tl=class{constructor(t={}){let{canvas:e=pf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,S=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,E=!1;this._outputColorSpace=Xe;let A=0,C=0,L=null,w=-1,b=null,I=new Re,O=new Re,z=null,B=new Wt(0),W=0,G=e.width,Z=e.height,k=1,ut=null,gt=null,bt=new Re(0,0,G,Z),Xt=new Re(0,0,G,Z),re=!1,ue=new Xs,oe=!1,J=!1,nt=new Te,St=new P,Nt=new Re,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function ve(){return L===null?k:1}let R=n;function et(M,U){return e.getContext(M,U)}try{let M={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",ot,!1),R===null){let U="webgl2";if(R=et(U,M),R===null)throw et(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let j,$,K,ft,st,dt,Zt,Gt,T,y,F,X,tt,Y,Lt,ct,Rt,It,rt,yt,zt,Dt,xt,Kt;function D(){j=new Lg(R),j.init(),Dt=new c_(R,j),$=new Tg(R,j,t,Dt),K=new a_(R,j),$.reversedDepthBuffer&&d&&K.buffers.depth.setReversed(!0),ft=new Ng(R),st=new Zx,dt=new l_(R,j,K,st,$,Dt,ft),Zt=new Ag(_),Gt=new Pg(_),T=new Vp(R),xt=new Sg(R,T),y=new Dg(R,T,ft,xt),F=new Og(R,y,T,ft),rt=new Fg(R,$,dt),ct=new Eg(st),X=new Yx(_,Zt,Gt,j,$,xt,ct),tt=new d_(_,st),Y=new Kx,Lt=new n_(j),It=new bg(_,Zt,Gt,K,F,p,l),Rt=new r_(_,F,$),Kt=new p_(R,ft,$,K),yt=new wg(R,j,ft),zt=new Ug(R,j,ft),ft.programs=X.programs,_.capabilities=$,_.extensions=j,_.properties=st,_.renderLists=Y,_.shadowMap=Rt,_.state=K,_.info=ft}D();let lt=new bh(_,R);this.xr=lt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let M=j.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=j.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(M){M!==void 0&&(k=M,this.setSize(G,Z,!1))},this.getSize=function(M){return M.set(G,Z)},this.setSize=function(M,U,V=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=M,Z=U,e.width=Math.floor(M*k),e.height=Math.floor(U*k),V===!0&&(e.style.width=M+"px",e.style.height=U+"px"),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(G*k,Z*k).floor()},this.setDrawingBufferSize=function(M,U,V){G=M,Z=U,k=V,e.width=Math.floor(M*V),e.height=Math.floor(U*V),this.setViewport(0,0,M,U)},this.getCurrentViewport=function(M){return M.copy(I)},this.getViewport=function(M){return M.copy(bt)},this.setViewport=function(M,U,V,H){M.isVector4?bt.set(M.x,M.y,M.z,M.w):bt.set(M,U,V,H),K.viewport(I.copy(bt).multiplyScalar(k).round())},this.getScissor=function(M){return M.copy(Xt)},this.setScissor=function(M,U,V,H){M.isVector4?Xt.set(M.x,M.y,M.z,M.w):Xt.set(M,U,V,H),K.scissor(O.copy(Xt).multiplyScalar(k).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(M){K.setScissorTest(re=M)},this.setOpaqueSort=function(M){ut=M},this.setTransparentSort=function(M){gt=M},this.getClearColor=function(M){return M.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,V=!0){let H=0;if(M){let N=!1;if(L!==null){let at=L.texture.format;N=at===qa||at===Xa||at===Wa}if(N){let at=L.texture.type,_t=at===On||at===Ui||at===Ks||at===js||at===Ha||at===Ga,At=It.getClearColor(),Mt=It.getClearAlpha(),kt=At.r,Vt=At.g,Ot=At.b;_t?(g[0]=kt,g[1]=Vt,g[2]=Ot,g[3]=Mt,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=kt,x[1]=Vt,x[2]=Ot,x[3]=Mt,R.clearBufferiv(R.COLOR,0,x))}else H|=R.COLOR_BUFFER_BIT}U&&(H|=R.DEPTH_BUFFER_BIT),V&&(H|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),It.dispose(),Y.dispose(),Lt.dispose(),st.dispose(),Zt.dispose(),Gt.dispose(),F.dispose(),xt.dispose(),Kt.dispose(),X.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",kn),lt.removeEventListener("sessionend",Jh),Hi.stop()};function pt(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let M=ft.autoReset,U=Rt.enabled,V=Rt.autoUpdate,H=Rt.needsUpdate,N=Rt.type;D(),ft.autoReset=M,Rt.enabled=U,Rt.autoUpdate=V,Rt.needsUpdate=H,Rt.type=N}function ot(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Q(M){let U=M.target;U.removeEventListener("dispose",Q),Pt(U)}function Pt(M){Jt(M),st.remove(M)}function Jt(M){let U=st.get(M).programs;U!==void 0&&(U.forEach(function(V){X.releaseProgram(V)}),M.isShaderMaterial&&X.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,V,H,N,at){U===null&&(U=Ct);let _t=N.isMesh&&N.matrixWorld.determinant()<0,At=Id(M,U,V,H,N);K.setMaterial(H,_t);let Mt=V.index,kt=1;if(H.wireframe===!0){if(Mt=y.getWireframeAttribute(V),Mt===void 0)return;kt=2}let Vt=V.drawRange,Ot=V.attributes.position,ee=Vt.start*kt,ge=(Vt.start+Vt.count)*kt;at!==null&&(ee=Math.max(ee,at.start*kt),ge=Math.min(ge,(at.start+at.count)*kt)),Mt!==null?(ee=Math.max(ee,0),ge=Math.min(ge,Mt.count)):Ot!=null&&(ee=Math.max(ee,0),ge=Math.min(ge,Ot.count));let Pe=ge-ee;if(Pe<0||Pe===1/0)return;xt.setup(N,H,At,V,Mt);let Se,ye=yt;if(Mt!==null&&(Se=T.get(Mt),ye=zt,ye.setIndex(Se)),N.isMesh)H.wireframe===!0?(K.setLineWidth(H.wireframeLinewidth*ve()),ye.setMode(R.LINES)):ye.setMode(R.TRIANGLES);else if(N.isLine){let Bt=H.linewidth;Bt===void 0&&(Bt=1),K.setLineWidth(Bt*ve()),N.isLineSegments?ye.setMode(R.LINES):N.isLineLoop?ye.setMode(R.LINE_LOOP):ye.setMode(R.LINE_STRIP)}else N.isPoints?ye.setMode(R.POINTS):N.isSprite&&ye.setMode(R.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)zs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))ye.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Bt=N._multiDrawStarts,Ee=N._multiDrawCounts,le=N._multiDrawCount,hn=Mt?T.get(Mt).bytesPerElement:1,Ms=st.get(H).currentProgram.getUniforms();for(let un=0;un<le;un++)Ms.setValue(R,"_gl_DrawID",un),ye.render(Bt[un]/hn,Ee[un])}else if(N.isInstancedMesh)ye.renderInstances(ee,Pe,N.count);else if(V.isInstancedBufferGeometry){let Bt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ee=Math.min(V.instanceCount,Bt);ye.renderInstances(ee,Pe,Ee)}else ye.render(ee,Pe)};function Me(M,U,V){M.transparent===!0&&M.side===Xn&&M.forceSinglePass===!1?(M.side=Qe,M.needsUpdate=!0,Ao(M,U,V),M.side=li,M.needsUpdate=!0,Ao(M,U,V),M.side=Xn):Ao(M,U,V)}this.compile=function(M,U,V=null){V===null&&(V=M),f=Lt.get(V),f.init(U),v.push(f),V.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),M!==V&&M.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();let H=new Set;return M.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let at=N.material;if(at)if(Array.isArray(at))for(let _t=0;_t<at.length;_t++){let At=at[_t];Me(At,V,N),H.add(At)}else Me(at,V,N),H.add(at)}),f=v.pop(),H},this.compileAsync=function(M,U,V=null){let H=this.compile(M,U,V);return new Promise(N=>{function at(){if(H.forEach(function(_t){st.get(_t).currentProgram.isReady()&&H.delete(_t)}),H.size===0){N(M);return}setTimeout(at,10)}j.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let he=null;function jn(M){he&&he(M)}function kn(){Hi.stop()}function Jh(){Hi.start()}let Hi=new Yf;Hi.setAnimationLoop(jn),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(M){he=M,lt.setAnimationLoop(M),M===null?Hi.stop():Hi.start()},lt.addEventListener("sessionstart",kn),lt.addEventListener("sessionend",Jh),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(U),U=lt.getCamera()),M.isScene===!0&&M.onBeforeRender(_,M,U,L),f=Lt.get(M,v.length),f.init(U),v.push(f),nt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),ue.setFromProjectionMatrix(nt,Un,U.reversedDepth),J=this.localClippingEnabled,oe=ct.init(this.clippingPlanes,J),m=Y.get(M,S.length),m.init(),S.push(m),lt.enabled===!0&&lt.isPresenting===!0){let at=_.xr.getDepthSensingMesh();at!==null&&ec(at,U,-1/0,_.sortObjects)}ec(M,U,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ut,gt),te=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,te&&It.addToRenderList(m,M),this.info.render.frame++,oe===!0&&ct.beginShadows();let V=f.state.shadowsArray;Rt.render(V,M,U),oe===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,N=m.transmissive;if(f.setupLights(),U.isArrayCamera){let at=U.cameras;if(N.length>0)for(let _t=0,At=at.length;_t<At;_t++){let Mt=at[_t];$h(H,N,M,Mt)}te&&It.render(M);for(let _t=0,At=at.length;_t<At;_t++){let Mt=at[_t];Kh(m,M,Mt,Mt.viewport)}}else N.length>0&&$h(H,N,M,U),te&&It.render(M),Kh(m,M,U);L!==null&&C===0&&(dt.updateMultisampleRenderTarget(L),dt.updateRenderTargetMipmap(L)),M.isScene===!0&&M.onAfterRender(_,M,U),xt.resetDefaultState(),w=-1,b=null,v.pop(),v.length>0?(f=v[v.length-1],oe===!0&&ct.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function ec(M,U,V,H){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)V=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)f.pushLight(M),M.castShadow&&f.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||ue.intersectsSprite(M)){H&&Nt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(nt);let _t=F.update(M),At=M.material;At.visible&&m.push(M,_t,At,V,Nt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||ue.intersectsObject(M))){let _t=F.update(M),At=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Nt.copy(M.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Nt.copy(_t.boundingSphere.center)),Nt.applyMatrix4(M.matrixWorld).applyMatrix4(nt)),Array.isArray(At)){let Mt=_t.groups;for(let kt=0,Vt=Mt.length;kt<Vt;kt++){let Ot=Mt[kt],ee=At[Ot.materialIndex];ee&&ee.visible&&m.push(M,_t,ee,V,Nt.z,Ot)}}else At.visible&&m.push(M,_t,At,V,Nt.z,null)}}let at=M.children;for(let _t=0,At=at.length;_t<At;_t++)ec(at[_t],U,V,H)}function Kh(M,U,V,H){let N=M.opaque,at=M.transmissive,_t=M.transparent;f.setupLightsView(V),oe===!0&&ct.setGlobalState(_.clippingPlanes,V),H&&K.viewport(I.copy(H)),N.length>0&&Eo(N,U,V),at.length>0&&Eo(at,U,V),_t.length>0&&Eo(_t,U,V),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function $h(M,U,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[H.id]===void 0&&(f.state.transmissionRenderTarget[H.id]=new Hn(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?$s:On,minFilter:Di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let at=f.state.transmissionRenderTarget[H.id],_t=H.viewport||I;at.setSize(_t.z*_.transmissionResolutionScale,_t.w*_.transmissionResolutionScale);let At=_.getRenderTarget(),Mt=_.getActiveCubeFace(),kt=_.getActiveMipmapLevel();_.setRenderTarget(at),_.getClearColor(B),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),te&&It.render(V);let Vt=_.toneMapping;_.toneMapping=di;let Ot=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),f.setupLightsView(H),oe===!0&&ct.setGlobalState(_.clippingPlanes,H),Eo(M,V,H),dt.updateMultisampleRenderTarget(at),dt.updateRenderTargetMipmap(at),j.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let ge=0,Pe=U.length;ge<Pe;ge++){let Se=U[ge],ye=Se.object,Bt=Se.geometry,Ee=Se.material,le=Se.group;if(Ee.side===Xn&&ye.layers.test(H.layers)){let hn=Ee.side;Ee.side=Qe,Ee.needsUpdate=!0,jh(ye,V,H,Bt,Ee,le),Ee.side=hn,Ee.needsUpdate=!0,ee=!0}}ee===!0&&(dt.updateMultisampleRenderTarget(at),dt.updateRenderTargetMipmap(at))}_.setRenderTarget(At,Mt,kt),_.setClearColor(B,W),Ot!==void 0&&(H.viewport=Ot),_.toneMapping=Vt}function Eo(M,U,V){let H=U.isScene===!0?U.overrideMaterial:null;for(let N=0,at=M.length;N<at;N++){let _t=M[N],At=_t.object,Mt=_t.geometry,kt=_t.group,Vt=_t.material;Vt.allowOverride===!0&&H!==null&&(Vt=H),At.layers.test(V.layers)&&jh(At,U,V,Mt,Vt,kt)}}function jh(M,U,V,H,N,at){M.onBeforeRender(_,U,V,H,N,at),M.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),N.onBeforeRender(_,U,V,H,M,at),N.transparent===!0&&N.side===Xn&&N.forceSinglePass===!1?(N.side=Qe,N.needsUpdate=!0,_.renderBufferDirect(V,U,H,N,M,at),N.side=li,N.needsUpdate=!0,_.renderBufferDirect(V,U,H,N,M,at),N.side=Xn):_.renderBufferDirect(V,U,H,N,M,at),M.onAfterRender(_,U,V,H,N,at)}function Ao(M,U,V){U.isScene!==!0&&(U=Ct);let H=st.get(M),N=f.state.lights,at=f.state.shadowsArray,_t=N.state.version,At=X.getParameters(M,N.state,at,U,V),Mt=X.getProgramCacheKey(At),kt=H.programs;H.environment=M.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(M.isMeshStandardMaterial?Gt:Zt).get(M.envMap||H.environment),H.envMapRotation=H.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,kt===void 0&&(M.addEventListener("dispose",Q),kt=new Map,H.programs=kt);let Vt=kt.get(Mt);if(Vt!==void 0){if(H.currentProgram===Vt&&H.lightsStateVersion===_t)return tu(M,At),Vt}else At.uniforms=X.getUniforms(M),M.onBeforeCompile(At,_),Vt=X.acquireProgram(At,Mt),kt.set(Mt,Vt),H.uniforms=At.uniforms;let Ot=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ot.clippingPlanes=ct.uniform),tu(M,At),H.needsLights=Ld(M),H.lightsStateVersion=_t,H.needsLights&&(Ot.ambientLightColor.value=N.state.ambient,Ot.lightProbe.value=N.state.probe,Ot.directionalLights.value=N.state.directional,Ot.directionalLightShadows.value=N.state.directionalShadow,Ot.spotLights.value=N.state.spot,Ot.spotLightShadows.value=N.state.spotShadow,Ot.rectAreaLights.value=N.state.rectArea,Ot.ltc_1.value=N.state.rectAreaLTC1,Ot.ltc_2.value=N.state.rectAreaLTC2,Ot.pointLights.value=N.state.point,Ot.pointLightShadows.value=N.state.pointShadow,Ot.hemisphereLights.value=N.state.hemi,Ot.directionalShadowMap.value=N.state.directionalShadowMap,Ot.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ot.spotShadowMap.value=N.state.spotShadowMap,Ot.spotLightMatrix.value=N.state.spotLightMatrix,Ot.spotLightMap.value=N.state.spotLightMap,Ot.pointShadowMap.value=N.state.pointShadowMap,Ot.pointShadowMatrix.value=N.state.pointShadowMatrix),H.currentProgram=Vt,H.uniformsList=null,Vt}function Qh(M){if(M.uniformsList===null){let U=M.currentProgram.getUniforms();M.uniformsList=nr.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function tu(M,U){let V=st.get(M);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function Id(M,U,V,H,N){U.isScene!==!0&&(U=Ct),dt.resetTextureUnits();let at=U.fog,_t=H.isMeshStandardMaterial?U.environment:null,At=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ji,Mt=(H.isMeshStandardMaterial?Gt:Zt).get(H.envMap||_t),kt=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Vt=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ot=!!V.morphAttributes.position,ee=!!V.morphAttributes.normal,ge=!!V.morphAttributes.color,Pe=di;H.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Pe=_.toneMapping);let Se=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ye=Se!==void 0?Se.length:0,Bt=st.get(H),Ee=f.state.lights;if(oe===!0&&(J===!0||M!==b)){let $e=M===b&&H.id===w;ct.setState(H,M,$e)}let le=!1;H.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Ee.state.version||Bt.outputColorSpace!==At||N.isBatchedMesh&&Bt.batching===!1||!N.isBatchedMesh&&Bt.batching===!0||N.isBatchedMesh&&Bt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Bt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Bt.instancing===!1||!N.isInstancedMesh&&Bt.instancing===!0||N.isSkinnedMesh&&Bt.skinning===!1||!N.isSkinnedMesh&&Bt.skinning===!0||N.isInstancedMesh&&Bt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Bt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Bt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Bt.instancingMorph===!1&&N.morphTexture!==null||Bt.envMap!==Mt||H.fog===!0&&Bt.fog!==at||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==ct.numPlanes||Bt.numIntersection!==ct.numIntersection)||Bt.vertexAlphas!==kt||Bt.vertexTangents!==Vt||Bt.morphTargets!==Ot||Bt.morphNormals!==ee||Bt.morphColors!==ge||Bt.toneMapping!==Pe||Bt.morphTargetsCount!==ye)&&(le=!0):(le=!0,Bt.__version=H.version);let hn=Bt.currentProgram;le===!0&&(hn=Ao(H,U,N));let Ms=!1,un=!1,fr=!1,Ae=hn.getUniforms(),yn=Bt.uniforms;if(K.useProgram(hn.program)&&(Ms=!0,un=!0,fr=!0),H.id!==w&&(w=H.id,un=!0),Ms||b!==M){K.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Ae.setValue(R,"projectionMatrix",M.projectionMatrix),Ae.setValue(R,"viewMatrix",M.matrixWorldInverse);let sn=Ae.map.cameraPosition;sn!==void 0&&sn.setValue(R,St.setFromMatrixPosition(M.matrixWorld)),$.logarithmicDepthBuffer&&Ae.setValue(R,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Ae.setValue(R,"isOrthographic",M.isOrthographicCamera===!0),b!==M&&(b=M,un=!0,fr=!0)}if(N.isSkinnedMesh){Ae.setOptional(R,N,"bindMatrix"),Ae.setOptional(R,N,"bindMatrixInverse");let $e=N.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),Ae.setValue(R,"boneTexture",$e.boneTexture,dt))}N.isBatchedMesh&&(Ae.setOptional(R,N,"batchingTexture"),Ae.setValue(R,"batchingTexture",N._matricesTexture,dt),Ae.setOptional(R,N,"batchingIdTexture"),Ae.setValue(R,"batchingIdTexture",N._indirectTexture,dt),Ae.setOptional(R,N,"batchingColorTexture"),N._colorsTexture!==null&&Ae.setValue(R,"batchingColorTexture",N._colorsTexture,dt));let vn=V.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&rt.update(N,V,hn),(un||Bt.receiveShadow!==N.receiveShadow)&&(Bt.receiveShadow=N.receiveShadow,Ae.setValue(R,"receiveShadow",N.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(yn.envMap.value=Mt,yn.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&(yn.envMapIntensity.value=U.environmentIntensity),un&&(Ae.setValue(R,"toneMappingExposure",_.toneMappingExposure),Bt.needsLights&&Pd(yn,fr),at&&H.fog===!0&&tt.refreshFogUniforms(yn,at),tt.refreshMaterialUniforms(yn,H,k,Z,f.state.transmissionRenderTarget[M.id]),nr.upload(R,Qh(Bt),yn,dt)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(nr.upload(R,Qh(Bt),yn,dt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Ae.setValue(R,"center",N.center),Ae.setValue(R,"modelViewMatrix",N.modelViewMatrix),Ae.setValue(R,"normalMatrix",N.normalMatrix),Ae.setValue(R,"modelMatrix",N.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let $e=H.uniformsGroups;for(let sn=0,nc=$e.length;sn<nc;sn++){let Gi=$e[sn];Kt.update(Gi,hn),Kt.bind(Gi,hn)}}return hn}function Pd(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function Ld(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(M,U,V){let H=st.get(M);H.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),st.get(M.texture).__webglTexture=U,st.get(M.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:V,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,U){let V=st.get(M);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0};let Dd=R.createFramebuffer();this.setRenderTarget=function(M,U=0,V=0){L=M,A=U,C=V;let H=!0,N=null,at=!1,_t=!1;if(M){let Mt=st.get(M);if(Mt.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(R.FRAMEBUFFER,null),H=!1;else if(Mt.__webglFramebuffer===void 0)dt.setupRenderTarget(M);else if(Mt.__hasExternalTextures)dt.rebindTextures(M,st.get(M.texture).__webglTexture,st.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ot=M.depthTexture;if(Mt.__boundDepthTexture!==Ot){if(Ot!==null&&st.has(Ot)&&(M.width!==Ot.image.width||M.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(M)}}let kt=M.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(_t=!0);let Vt=st.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Vt[U])?N=Vt[U][V]:N=Vt[U],at=!0):M.samples>0&&dt.useMultisampledRTT(M)===!1?N=st.get(M).__webglMultisampledFramebuffer:Array.isArray(Vt)?N=Vt[V]:N=Vt,I.copy(M.viewport),O.copy(M.scissor),z=M.scissorTest}else I.copy(bt).multiplyScalar(k).floor(),O.copy(Xt).multiplyScalar(k).floor(),z=re;if(V!==0&&(N=Dd),K.bindFramebuffer(R.FRAMEBUFFER,N)&&H&&K.drawBuffers(M,N),K.viewport(I),K.scissor(O),K.setScissorTest(z),at){let Mt=st.get(M.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+U,Mt.__webglTexture,V)}else if(_t){let Mt=U;for(let kt=0;kt<M.textures.length;kt++){let Vt=st.get(M.textures[kt]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+kt,Vt.__webglTexture,V,Mt)}}else if(M!==null&&V!==0){let Mt=st.get(M.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Mt.__webglTexture,V)}w=-1},this.readRenderTargetPixels=function(M,U,V,H,N,at,_t,At=0){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=st.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&_t!==void 0&&(Mt=Mt[_t]),Mt){K.bindFramebuffer(R.FRAMEBUFFER,Mt);try{let kt=M.textures[At],Vt=kt.format,Ot=kt.type;if(!$.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-H&&V>=0&&V<=M.height-N&&(M.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+At),R.readPixels(U,V,H,N,Dt.convert(Vt),Dt.convert(Ot),at))}finally{let kt=L!==null?st.get(L).__webglFramebuffer:null;K.bindFramebuffer(R.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(M,U,V,H,N,at,_t,At=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=st.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&_t!==void 0&&(Mt=Mt[_t]),Mt)if(U>=0&&U<=M.width-H&&V>=0&&V<=M.height-N){K.bindFramebuffer(R.FRAMEBUFFER,Mt);let kt=M.textures[At],Vt=kt.format,Ot=kt.type;if(!$.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ee=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ee),R.bufferData(R.PIXEL_PACK_BUFFER,at.byteLength,R.STREAM_READ),M.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+At),R.readPixels(U,V,H,N,Dt.convert(Vt),Dt.convert(Ot),0);let ge=L!==null?st.get(L).__webglFramebuffer:null;K.bindFramebuffer(R.FRAMEBUFFER,ge);let Pe=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await mf(R,Pe,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ee),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,at),R.deleteBuffer(ee),R.deleteSync(Pe),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,U=null,V=0){let H=Math.pow(2,-V),N=Math.floor(M.image.width*H),at=Math.floor(M.image.height*H),_t=U!==null?U.x:0,At=U!==null?U.y:0;dt.setTexture2D(M,0),R.copyTexSubImage2D(R.TEXTURE_2D,V,0,0,_t,At,N,at),K.unbindTexture()};let Ud=R.createFramebuffer(),Nd=R.createFramebuffer();this.copyTextureToTexture=function(M,U,V=null,H=null,N=0,at=null){at===null&&(N!==0?(zs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),at=N,N=0):at=0);let _t,At,Mt,kt,Vt,Ot,ee,ge,Pe,Se=M.isCompressedTexture?M.mipmaps[at]:M.image;if(V!==null)_t=V.max.x-V.min.x,At=V.max.y-V.min.y,Mt=V.isBox3?V.max.z-V.min.z:1,kt=V.min.x,Vt=V.min.y,Ot=V.isBox3?V.min.z:0;else{let vn=Math.pow(2,-N);_t=Math.floor(Se.width*vn),At=Math.floor(Se.height*vn),M.isDataArrayTexture?Mt=Se.depth:M.isData3DTexture?Mt=Math.floor(Se.depth*vn):Mt=1,kt=0,Vt=0,Ot=0}H!==null?(ee=H.x,ge=H.y,Pe=H.z):(ee=0,ge=0,Pe=0);let ye=Dt.convert(U.format),Bt=Dt.convert(U.type),Ee;U.isData3DTexture?(dt.setTexture3D(U,0),Ee=R.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(dt.setTexture2DArray(U,0),Ee=R.TEXTURE_2D_ARRAY):(dt.setTexture2D(U,0),Ee=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,U.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,U.unpackAlignment);let le=R.getParameter(R.UNPACK_ROW_LENGTH),hn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Ms=R.getParameter(R.UNPACK_SKIP_PIXELS),un=R.getParameter(R.UNPACK_SKIP_ROWS),fr=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Se.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Se.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,kt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Vt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ot);let Ae=M.isDataArrayTexture||M.isData3DTexture,yn=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){let vn=st.get(M),$e=st.get(U),sn=st.get(vn.__renderTarget),nc=st.get($e.__renderTarget);K.bindFramebuffer(R.READ_FRAMEBUFFER,sn.__webglFramebuffer),K.bindFramebuffer(R.DRAW_FRAMEBUFFER,nc.__webglFramebuffer);for(let Gi=0;Gi<Mt;Gi++)Ae&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,st.get(M).__webglTexture,N,Ot+Gi),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,st.get(U).__webglTexture,at,Pe+Gi)),R.blitFramebuffer(kt,Vt,_t,At,ee,ge,_t,At,R.DEPTH_BUFFER_BIT,R.NEAREST);K.bindFramebuffer(R.READ_FRAMEBUFFER,null),K.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(N!==0||M.isRenderTargetTexture||st.has(M)){let vn=st.get(M),$e=st.get(U);K.bindFramebuffer(R.READ_FRAMEBUFFER,Ud),K.bindFramebuffer(R.DRAW_FRAMEBUFFER,Nd);for(let sn=0;sn<Mt;sn++)Ae?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,vn.__webglTexture,N,Ot+sn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,vn.__webglTexture,N),yn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,$e.__webglTexture,at,Pe+sn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,$e.__webglTexture,at),N!==0?R.blitFramebuffer(kt,Vt,_t,At,ee,ge,_t,At,R.COLOR_BUFFER_BIT,R.NEAREST):yn?R.copyTexSubImage3D(Ee,at,ee,ge,Pe+sn,kt,Vt,_t,At):R.copyTexSubImage2D(Ee,at,ee,ge,kt,Vt,_t,At);K.bindFramebuffer(R.READ_FRAMEBUFFER,null),K.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else yn?M.isDataTexture||M.isData3DTexture?R.texSubImage3D(Ee,at,ee,ge,Pe,_t,At,Mt,ye,Bt,Se.data):U.isCompressedArrayTexture?R.compressedTexSubImage3D(Ee,at,ee,ge,Pe,_t,At,Mt,ye,Se.data):R.texSubImage3D(Ee,at,ee,ge,Pe,_t,At,Mt,ye,Bt,Se):M.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,at,ee,ge,_t,At,ye,Bt,Se.data):M.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,at,ee,ge,Se.width,Se.height,ye,Se.data):R.texSubImage2D(R.TEXTURE_2D,at,ee,ge,_t,At,ye,Bt,Se);R.pixelStorei(R.UNPACK_ROW_LENGTH,le),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,hn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ms),R.pixelStorei(R.UNPACK_SKIP_ROWS,un),R.pixelStorei(R.UNPACK_SKIP_IMAGES,fr),at===0&&U.generateMipmaps&&R.generateMipmap(Ee),K.unbindTexture()},this.initRenderTarget=function(M){st.get(M).__webglFramebuffer===void 0&&dt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?dt.setTextureCube(M,0):M.isData3DTexture?dt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?dt.setTexture2DArray(M,0):dt.setTexture2D(M,0),K.unbindTexture()},this.resetState=function(){A=0,C=0,L=null,K.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var wh={ride0:[0,0,580,440,.0073306,-2.107538,-2.23639],ride1:[584,0,597,440,.0073306,-2.202835,-2.23639],ride2:[1185,0,610,438,.0073306,-2.217497,-2.221729],dino0:[0,444,422,251,.0108318,-2.247604,-1.854935],dino1:[426,444,422,253,.0108318,-2.280099,-1.94159],dino2:[852,444,418,261,.0108318,-2.236772,-1.952421],dino3:[1274,444,423,253,.0108318,-2.280099,-1.865767],rideRear:[0,709,436,318,.0102317,-2.230502,-2.219382],bow:[440,709,309,154,.0080191,-1.23895,-.735346],present:[753,709,298,244,.0076555,-1.14067,-.933971],wand0:[1055,709,285,237,.010709,-1.269022,-2.172641],wand1:[1344,709,286,236,.010709,-1.890147,-2.161932],baker0:[1634,709,176,279,.0107438,-1.240909,-2.633554],baker1:[1814,709,170,279,.0107438,-.725207,-2.633554],dive0:[0,1031,205,256,.0105,-1.2705,-2.281],dive1:[209,1031,196,255,.0105,-.882,-2.2705],happy0:[409,1031,200,241,.0104651,-1.255814,-2.161628],happy1:[613,1031,193,240,.0104651,-.868605,-2.151163],winter0:[810,1031,114,231,.0112209,-.639593,-2.223081],winter1:[928,1031,118,230,.0112209,-.673256,-2.21186],basket0:[1050,1031,233,182,.009434,-1.103774,-1.252075],basket1:[1287,1031,233,182,.009434,-1.103774,-1.252075],basket2:[1524,1031,233,182,.009434,-1.103774,-1.252075],garden00:[1761,1031,173,227,.0114286,-1.262857,-2.23],garden01:[0,1291,166,228,.0114286,-1.251429,-2.23],garden10:[170,1291,161,228,.0114286,-.714286,-2.23],garden11:[335,1291,160,227,.0114286,-.714286,-2.23],friend0:[499,1291,187,213,.0105085,-.982542,-2.150678],friend1:[690,1291,187,214,.0105085,-.982542,-2.161186],friend2:[881,1291,187,214,.0105085,-.982542,-2.161186],friend3:[1072,1291,187,207,.0105085,-.982542,-2.087627],friend4:[1263,1291,187,210,.0105085,-.982542,-2.119153],friend5:[1454,1291,187,212,.0105085,-.982542,-2.140169],castle:[1645,1291,134,198,.0174216,-1.175958,-2.066028],town:[1783,1291,149,164,.0156794,-1.168118,-1.182927],cloud:[0,1523,234,131,.010453,-1.165505,-.674216],balloon:[238,1523,131,200,.0097561,-.639024,-1.502439],face0:[373,1523,206,230,.0068116,-.701594,-.783333],card:[583,1523,206,230,.0068116,-.701594,-.783333],face2:[793,1523,206,230,.0068116,-.701594,-.783333],face1:[1003,1523,206,230,.0068116,-.701594,-.783333],face5:[1213,1523,206,230,.0068116,-.701594,-.783333],face6:[1423,1523,206,230,.0068116,-.701594,-.783333],face4:[1633,1523,206,230,.0068116,-.701594,-.783333],face3:[0,1757,206,230,.0068116,-.701594,-.783333],starBall:[210,1757,211,211,.009551,-1.007633,-1.007633],fish0:[425,1757,132,100,.0097107,-.757438,-.485537],fish1:[561,1757,112,106,.0097107,-.543802,-.582645],fish2:[677,1757,144,88,.0097107,-.689463,-.417562],fish3:[825,1757,132,100,.0097107,-.757438,-.485537],fruit0:[961,1757,140,162,.0122768,-.859375,-1.124911],fruit1:[1105,1757,140,162,.0122768,-.859375,-1.124911],star:[1249,1757,176,168,.0110092,-.968807,-1.034862],mascot:[1429,1757,114,100,.013,-.741,-.741],pine:[1547,1757,69,110,.0227979,-.786528,-2.49171],fungus:[1620,1757,43,48,.0204403,-.439465,-.919906],plant:[1667,1757,68,40,.0204403,-.705189,-.674623],petals:[1739,1757,73,74,.0182895,-.640132,-.676711]};var sr=[{name:"\uBB34\uC9C0\uAC1C \uD558\uB298",target:18,item:"\uBCC4",action:"\uBCC4\uC744 \uD5A5\uD574 \uC6C0\uC9C1\uC5EC \uBD10!",keyboard:"\u2190 \u2192",caption:"\uAD6C\uB984\uACE0\uB798\uC640 \uCCAB \uBE44\uD589",bg:"sky",music:"flight"},{name:"\uB538\uAE30 \uC815\uC6D0",target:12,item:"\uB538\uAE30",action:"\uBC14\uAD6C\uB2C8\uB85C \uB538\uAE30\uB97C \uBC1B\uC544 \uBD10!",keyboard:"\u2190 \u2192",caption:"\uC0C8\uCF64\uB2EC\uCF64 \uB538\uAE30 \uC18C\uD48D",bg:"garden",music:"picnic"},{name:"\uC0B0\uD638 \uBC14\uB2E4",target:16,item:"\uCE5C\uAD6C",action:"\uBE44\uB217\uBC29\uC6B8\uC744 \uD1A1\uD1A1 \uD130\uB728\uB824 \uBD10!",keyboard:"\uBC29\uD5A5\uD0A4 + \uC2A4\uD398\uC774\uC2A4",caption:"\uBC14\uB2F7\uC18D \uCE5C\uAD6C\uB97C \uAD6C\uD588\uC5B4!",bg:"ocean",music:"dream"},{name:"\uACF5\uB8E1 \uC232",target:12,item:"\uBCC4",action:"\uD654\uBA74\uC744 \uB20C\uB7EC \uD3F4\uC9DD \uB6F0\uC5B4 \uBD10!",keyboard:"\uC2A4\uD398\uC774\uC2A4",caption:"\uAF2C\uB9C8 \uACF5\uB8E1\uACFC \uD3F4\uC9DD!",bg:"jungle",music:"picnic"},{name:"\uACFC\uC790 \uB9C8\uC744",target:7,item:"\uC9DD",action:"\uAC19\uC740 \uADF8\uB9BC \uB450 \uC7A5\uC744 \uCC3E\uC544 \uBD10!",keyboard:"\uBC29\uD5A5\uD0A4 + \uC2A4\uD398\uC774\uC2A4",caption:"\uC6B0\uB9AC \uB458\uC740 \uAF2C\uB9C8 \uC694\uB9AC\uC0AC",bg:"candy",music:"picnic"},{name:"\uB208\uAF43 \uC5B8\uB355",target:12,item:"\uB208\uC0AC\uB78C",action:"\uB208\uC0AC\uB78C\uC744 \uB20C\uB7EC \uB208\uBB49\uCE58\uB97C \uB358\uC838 \uBD10!",keyboard:"\uBC29\uD5A5\uD0A4 + \uC2A4\uD398\uC774\uC2A4",caption:"\uB208\uC0AC\uB78C\uC774 \uC6C3\uC5C8\uC5B4!",bg:"snow",music:"flight"},{name:"\uB2EC\uBE5B \uAD81\uC804",target:3,item:"\uBCC4\uC790\uB9AC",action:"\uBE5B\uB098\uB294 \uBCC4\uC744 \uC774\uC5B4 \uBD10!",keyboard:"\uC2A4\uD398\uC774\uC2A4",caption:"\uC6B0\uB9AC\uAC00 \uADF8\uB9B0 \uBC24\uD558\uB298",bg:"night",music:"dream"}],td={name:"\uBCC4\uACF5 \uB180\uC774",target:14,item:"\uBCC4\uACF5",action:"\uBC18\uC9DD\uC774\uB294 \uCABD\uC744 \uB20C\uB7EC \uBD10!",keyboard:"A  /  L",caption:"\uC6B0\uB9AC\uB294 \uD658\uC0C1\uC758 \uC9DD\uAFCD!",bg:"sunset",music:"picnic"},co=[...sr,td],Ni=[...sr,{name:"\uBCC4\uBE5B \uD3B8\uC9C0"},td],rr=s=>s===8?"pair":"memory"+(s+1),ds=s=>s<7?"isle"+(s+1):"bean",ps=["\uC0AC\uB791\uD558\uB294 \uAC74\uD638\uC640 \uB2E4\uC2AC\uC774\uC5D0\uAC8C","\uC791\uC740 \uAC00\uC9C0 \uD558\uB098\uB85C \uC2DC\uC791\uD55C \uBAA8\uD5D8, \uC7AC\uBBF8\uC788\uC5C8\uC5B4?","\uB108\uD76C \uB458\uC774 \uD568\uAED8 \uC6C3\uC744 \uB54C,","\uD558\uB298\uC5D0 \uBCC4\uC774 \uD558\uB098 \uB354 \uC0DD\uAE34\uB300.","\uC624\uB298\uB3C4, \uB0B4\uC77C\uB3C4, \uB9C8\uC74C\uAECF \uC6C3\uACE0 \uAFC8\uAFB8\uB834."],Qf=new URLSearchParams(globalThis.location?.search||"").get("pass"),Bn=Qf==="1"?1:Qf==="2"?2:0,Al=["\uD568\uAED8","\uAC74\uD638","\uB2E4\uC2AC"];function fs(s=Bn){return"starwhale.keonho-daseul.1"+(s?".ticket"+s:"")}function ed(s){if([0,1,2].includes(s)){Bn=s;try{let t=new URL(location.href);s?t.searchParams.set("pass",String(s)):t.searchParams.delete("pass"),history.replaceState(null,"",t)}catch{}}}var Th=new Map;function ho(s=Bn){let t=fs(s),e=Th.get(t);if(!e)try{e=JSON.parse(localStorage.getItem(t))}catch{}let n=sr.map((i,r)=>e?.won?.[r]===!0);return{won:n,team:e?.team===!0,read:n.every(Boolean)&&e?.read===!0,muted:e?.muted===!0,intro:e?.intro===!0}}function uo(s){let t=ho();for(let e=0;e<sr.length;e++)s.won[e]||=t.won[e];s.team||=t.team,s.intro||=t.intro,s.read||=t.read;try{return localStorage.setItem(fs(),JSON.stringify(s)),Th.delete(fs()),!0}catch{return Th.set(fs(),s),!1}}var wt=(s,t,e)=>Math.max(t,Math.min(e,s)),Tt=(s,t)=>s+Math.random()*(t-s),wn=(s,t,e)=>s+(t-s)*e,an=(s,t,e,n)=>wn(s,t,1-Math.exp(-e*n)),He=s=>(s=wt(s,0,1),s*s*(3-2*s)),ln=s=>s[Math.floor(Math.random()*s.length)];function mi(s){let t=[...s];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}var Eh=Math.PI*2,Cl=["#ffce34","#ff5b97","#33eab6","#36c3ff","#bc81ff","#ff873c"],nd=["\uB178\uB791","\uBD84\uD64D","\uBBFC\uD2B8","\uD558\uB298","\uBCF4\uB77C","\uC8FC\uD669","\uBB34\uC9C0\uAC1C"];function Fi(s,t){return s<Cl.length?Cl[s]:"hsl("+(t*324+341)%360+", 98%, 64%)"}function Ah(s){let t=(i,r)=>Array.from({length:i+1},(o,a)=>r(a/i*Eh)),e=(i,r)=>({i,p:r}),n=(i,r,o)=>t(44,a=>[i+o*Math.sin(a),r+o*Math.cos(a)]);switch(s%4){case 0:return[e(1,t(88,i=>[.5+.355*Math.sin(i)**3,.462-.0214*(13*Math.cos(i)-5*Math.cos(2*i)-2*Math.cos(3*i)-Math.cos(4*i))]))];case 1:return[e(0,t(10,i=>{let r=Math.round(10*i/Eh)%2?.19:.383;return[.5+r*Math.sin(i),.52-r*Math.cos(i)]}))];case 2:return[e(6,n(.5,.5,.357)),e(3,[[.36,.39],[.36,.456]]),e(3,[[.64,.39],[.64,.456]]),e(1,t(20,i=>[.5-.17*Math.cos(i/2),.58+.1*Math.sin(i/2)]))];default:return[e(2,[[.5,.55],[.472,.664],[.51,.754],[.5,.88]]),e(2,[[.489,.732],[.66,.657],[.743,.659],[.634,.76],[.501,.78]]),e(1,t(88,i=>{let r=.237+.058*Math.cos(5*i);return[.5+r*Math.sin(i),.397-r*Math.cos(i)]})),e(0,n(.5,.397,.076))]}}function id(s){let t=[],e=[],n=[],i=[],r=new Wt,o=new Ii(1,11,7),a=1,l=1,c=0,h=0;for(let{p:C}of s)for(let[L,w]of C)a=Math.min(L,a),l=Math.min(w,l),c=Math.max(L,c),h=Math.max(w,h);let u=c-a,d=h-l,p=(a+c)*.5,g=(l+h)*.5,x=Math.max(u,d,.195),m=wt(.013/x,.014,.042),f=(C,L,w,b,I,O,z)=>{let B=C.attributes.position,W=C.attributes.normal,G=t.length/3;for(let Z=0;Z<B.count;Z++){t.push(B.getX(Z)*L+w.x,B.getY(Z)*L+w.y,B.getZ(Z)*L+w.z),e.push(W.getX(Z),W.getY(Z),W.getZ(Z));let k=O+(z?Math.floor(Z/11)/z:0);r.set(Fi(b,k+I*.21)),n.push(r.r,r.g,r.b)}for(let Z=0;Z<C.index.count;Z++)i.push(G+C.index.getX(Z))},S=new P,v=[];for(let[C,{p:L,i:w}]of s.entries()){let b=L.map(([B,W],G)=>{let Z=(B-p)/x,k=(g-W)/x;return new P(Z,k,.071*Math.sin(Z*5.8+k*4.5+C*.88)+.029*Math.sin(G/L.length*Eh)+.021*Math.cos(C*.45))});if(f(o,b.length===1?m*1.52:m,b[0],w,C,0),b.length===1){v.push(b);continue}let I=new Ri(b,!1,"centripetal"),O=wt(Math.ceil(I.getLength()*85),8,460),z=new es(I,O,m,10,!1);f(z,1,S,w,C,0,O),f(o,m,b.at(-1),w,C,1),v.push(I.getSpacedPoints(Math.min(O,160))),z.dispose()}o.dispose();let _=new Ie;_.setIndex(i);for(let[C,L]of[["position",t],["normal",e],["color",n]])_.setAttribute(C,new ne(L,3));let E=new ns({vertexColors:!0,shininess:71,specular:16774124});E.onBeforeCompile=C=>{C.fragmentShader=C.fragmentShader.replace("#include <opaque_fragment>",`
    float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.3);
    outgoingLight+=diffuseColor.rgb*(.33+rim*2.3)+vec3(.31,.31,.42)*rim;
    #include <opaque_fragment>
   `)};let A=new Ye(_,E);return A.rotation.order="YXZ",{mesh:A,paths:v,dispose(){A.removeFromParent(),_.dispose(),E.dispose()}}}var sd=Math.PI*2,Ch=["#ff4a65","#ff9334","#fff041","#5ded8c","#47eff9","#428aff","#cd71f9"],Rl=class{constructor(t){this.domElement=t,this.c=t.getContext("2d"),this.software=!0,this.atlas=new Image,this.atlas.src=ASSETS.cast,this.info={render:{calls:0}}}setPixelRatio(t){this.dpi=t}setSize(t,e){this.W=this.domElement.width=Math.round(t*this.dpi),this.H=this.domElement.height=Math.round(e*this.dpi),this.c.imageSmoothingQuality="high"}clear(){this.c.clearRect(0,0,this.W,this.H)}project(t,e=1){let n=t.clone().applyMatrix4(this.cam.matrixWorldInverse),i=this.cam.isPerspectiveCamera?-n.z:1;return n.applyMatrix4(this.cam.projectionMatrix),{x:(.5+n.x*.5)*this.W,y:(.5-n.y*.5)*this.H,k:e*this.scale/i}}point(t){let e=new P().setFromMatrixPosition(t.matrixWorld);return this.project(e,new P().setFromMatrixScale(t.matrixWorld).x)}draw(t,e,{a:n=e.rotation.z,mirror:i=!1,width:r=1,opacity:o=1,shine:a=0}={}){if(!e.visible||!wh[t])return;let{x:l,y:c,k:h}=this.point(e);if(!(h>.05)||Math.abs(l)>this.W+4*h||Math.abs(c)>this.H+4*h)return;let[u,d,p,g,x,m,f]=wh[t],S=this.c;S.save(),S.translate(l,c),S.rotate(-n),S.scale((i?-1:1)*r,1),S.globalAlpha=o,a&&(S.shadowColor="#ffcb39",S.shadowBlur=Math.max(4,a*h)),S.drawImage(this.atlas,u,d,p,g,h*m,h*f,h*x*p,h*x*g),S.restore(),this.info.render.calls++}oval(t,e,n,i,r="",o=.05){if(!(t.k>0))return;let a=this.c;a.beginPath(),a.ellipse(t.x,t.y,t.k*e,t.k*n,0,0,sd),i&&(a.fillStyle=i,a.fill()),r&&(a.strokeStyle=r,a.lineWidth=t.k*o,a.stroke())}ring(t,e=1.12){this.oval(t,e,e,"","#ffeb66",.065)}kids(t,e){t.players.forEach((n,i)=>this.draw(e+i,n.root))}flight(t){let{c:e}=this;t.skyline.map((i,r)=>({o:i.o,i:r})).sort((i,r)=>i.o.position.z-r.o.position.z).forEach(({o:i,i:r})=>{if(!i.visible||i.position.z>3.6)return;let o=Math.min(.97,.47+(i.position.z+61)*.01);this.draw(r>=43?"balloon":r>=11?"cloud":r%3===1?"town":"castle",i,{opacity:o})});for(let i of[t.startArch,t.arch]){if(!i.visible)continue;let{x:r,y:o,k:a}=this.point(i);if(!(a<1))for(let l=0;l<7;l++)e.beginPath(),e.arc(r,o,a*(1-.045*l),Math.PI,sd),e.strokeStyle=Ch[l],e.lineWidth=a*.049,e.stroke()}if(t.trail.mesh.visible){let i=t.trail.mesh.geometry.attributes.position,r=Array.from({length:i.count},(o,a)=>this.project(new P().fromBufferAttribute(i,a)));e.save(),e.globalAlpha=.85;for(let o=0;o<6;o++){e.beginPath();for(let a=o;a<r.length;a+=7)e.lineTo(r[a].x,r[a].y);for(let a=r.length-6+o;a>0;a-=7)e.lineTo(r[a].x,r[a].y);e.fillStyle=Ch[o],e.fill()}e.restore()}for(let i of t.pickups)if(i.root.visible){if(i.ring.visible){let r=this.point(i.ring);for(let o=0;o<3;o++)this.oval(r,1.43-o*.08,1.43-o*.08,"",Ch[2*o],.084)}this.draw("star",i.root,{a:i.body.rotation.z,shine:.29})}let n=Math.cos(t.crew.root.rotation.y)>0;this.draw(n?"ride"+Math.floor(t.t*3)%3:"rideRear",t.crew.root)}garden(t){for(let{f:i}of t.flowers)this.draw("petals",i);this.draw("mascot",t.bean.root);let e=this.point(t.shade);this.oval(e,.47,.048,"#51253738");let n=Math.abs(t.v)>.04?Math.floor(t.s.t*6)%2:0;for(let[i,r]of t.children.entries())this.draw(t.joy>.15?"happy"+i:"garden"+i+n,r.root,{a:t.v*-.076});this.draw("basket"+(t.s.score>0?t.s.score>6?2:1:0),t.bag.g);for(let i of t.fruits)this.draw("fruit"+Number(i.bonus),i.g,{shine:i.bonus?.59:0})}reef(t){let{c:e}=this;this.kids(t,"dive");for(let n of t.floaters){if(!n.g.visible)continue;let i=n.models.indexOf(n.animal);if(this.draw("fish"+i,n.animal,{mirror:(i===0||i===3)&&Math.cos(n.animal.rotation.y)<0}),!n.pop){let r=this.point(n.g),{x:o,y:a,k:l}=r;if(l<=0)continue;let c=e.createRadialGradient(o,a,l*.61,o,a,l);c.addColorStop(0,"#b6e6ff13"),c.addColorStop(.68,"#55eee542"),c.addColorStop(1,"#f6acff97"),this.oval(r,1,1,c,"#f8feffdf",.028),this.oval({x:o-l*.52,y:a-l*.62,k:l},.197,.103,"#ffffffe2"),this.oval({x:o-l*.307,y:a-l*.778,k:l},.057,.057,"white")}}t.cursor.visible&&this.ring(this.point(t.cursor),1)}jungle(t){for(let[n,{o:i}]of t.bg.entries())this.draw(n%4===1?"fungus":n%3?"plant":"petals",i);let e=this.point(t.shadow);this.oval(e,.49,.054,"#52325a39"),this.draw("dino"+(t.jump>=0?3:Math.floor(t.walk*7)%3),t.ride.root),this.draw("mascot",t.mascot.root);for(let n of t.all)for(let i of n.stars)this.draw("star",i.root,{shine:.18})}memory(t){this.kids(t,"baker");for(let e of t.cards){let n=this.point(e.obj);(e.backLight.visible||e.i===t.chosen)&&this.oval(n,1,1.07,"#ffdd4888",e.i===t.chosen?"#fff58a":""),this.draw(e.front.visible?"face"+e.type:"card",e.obj,{width:Math.abs(Math.cos(e.flip.rotation.y))})}}snow(t){for(let e of t.trees)this.draw("pine",e);for(let[e,n]of t.pals.entries()){let i=this.point(n.parent);this.oval({...i,y:i.y+i.k*.107},1.14,.182,"#503d7b40"),this.oval(i,1.1,.143,"#fff"),this.draw("friend"+e,n.friend)}this.kids(t,"winter");for(let e of t.flying)e.o.visible&&this.oval(this.point(e.o),.227,.227,"white","#cff8ff");t.cursor.visible&&this.ring(this.point(t.cursor),1)}night(t){this.kids(t,"wand"),this.draw("mascot",t.mascot.root);for(let e of t.stars){if(!e.anchor.visible)continue;let n=this.point(e.anchor);e.ring.visible&&this.ring(n,1.37),e.pick.visible?this.draw("star",e.pick,{shine:.52}):this.draw("star",e.dot,{opacity:.42})}}gift(t){t.kids.forEach((e,n)=>this.draw("happy"+n,e.root)),t.stars.forEach(e=>this.draw("star",e,{shine:.65})),this.draw("present",t.box.base),this.draw("bow",t.box.lid),this.draw("mascot",t.friend.root)}team(t){for(let e of t.balloons)this.draw("balloon",e);for(let e of t.clouds)this.draw("cloud",e);for(let[e,n]of t.players.entries())this.draw(t.bounce[e]>.25||t.s.ending?"happy"+e:"garden"+e+0,n.root);if(t.target.visible){let e=this.point(t.target);this.oval(e,1,1,"#fff8ae44","#ed7613",.17),this.oval(e,1,1,"","#fff689",.084)}for(let{g:e}of t.medals)this.draw("star",e);for(let e of t.trail)this.draw("star",e);this.draw("starBall",t.ball,{shine:.36}),this.draw("mascot",t.ref.root)}sketch(t){if(this.kids(t,"wand"),this.draw("mascot",t.mascot.root),!t.toy)return;let{mesh:e,paths:n}=t.toy,i=this.c,r=this.point(e),o=t.lines.length?t.lines:t.guide;i.save(),i.lineCap=i.lineJoin="round";for(let[a,l]of n.entries()){let c=l.map(d=>this.project(d.clone().applyMatrix4(e.matrixWorld))),h=o[a].i,u=Fi(h,0);if(c.length===1){this.oval({...c[0],k:r.k},.03,.03,u);continue}i.beginPath();for(let d of c)i.lineTo(d.x,d.y);if(h===6){let d=i.createLinearGradient(r.x-r.k/2,r.y-r.k/2,r.x+r.k/2,r.y+r.k/2);for(let p=0;p<=10;p++)d.addColorStop(p*.1,Fi(6,p*.1));i.strokeStyle=d}else i.strokeStyle=u;i.lineWidth=r.k*.034,i.shadowBlur=8,i.shadowColor=u,i.stroke(),i.shadowBlur=0,i.lineWidth=r.k*.007,i.strokeStyle="#fff9",i.stroke()}i.restore()}frame(t){!this.atlas.naturalWidth||!t.playback||(this.cam=t.camera,this.cam.updateMatrixWorld(),t.scene.updateMatrixWorld(),this.scale=this.cam.projectionMatrix.elements[5]*.5*this.H,this.info.render.calls=0,this.clear(),this[t.playback](t.actor))}};var fo=new P;function Tn(s,t,e,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;fo.copy(t),fo[n]=0,fo.normalize();let c=.5*o/(o+a),h=1-fo.angleTo(s)/l;return Math.sign(fo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Il=class s extends Gn{constructor(t=1,e=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new P,c=new P,h=new P(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,g=u.length/6,x=new P,m=.5/o;for(let f=0,S=0;f<u.length;f+=3,S+=2)switch(l.fromArray(u,f),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[f+0]=h.x*Math.sign(l.x)+c.x*r,u[f+1]=h.y*Math.sign(l.y)+c.y*r,u[f+2]=h.z*Math.sign(l.z)+c.z*r,d[f+0]=c.x,d[f+1]=c.y,d[f+2]=c.z,Math.floor(f/g)){case 0:x.set(1,0,0),p[S+0]=Tn(x,c,"z","y",r,n),p[S+1]=1-Tn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),p[S+0]=1-Tn(x,c,"z","y",r,n),p[S+1]=1-Tn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),p[S+0]=1-Tn(x,c,"x","z",r,t),p[S+1]=Tn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),p[S+0]=1-Tn(x,c,"x","z",r,t),p[S+1]=1-Tn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),p[S+0]=1-Tn(x,c,"x","y",r,t),p[S+1]=1-Tn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),p[S+0]=Tn(x,c,"x","y",r,t),p[S+1]=1-Tn(x,c,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var Ut=Math.PI,Yt=2*Ut,tn=(...s)=>new P(...s);function De(s,t,e=0,n=0,i=0,r=1){return s&&s.add(t),t.position.set(e,n,i),t.scale.setScalar(r),t}function it(s,t,e,n,i){return De(s,new ri,t,e,n,i)}function vt(s,t=0,e=0,n=0){return s.rotation.set(t,e,n),s}var cn=null,Pl=new Map,ms=new Map,Ll=new Map,Rh=new Set;function En(s){return Rh.add(s),s}function Je(s,t){return Ll.has(s)||Ll.set(s,t()),Ll.get(s).clone()}function or(s,t){return Pl.has(s)||Pl.set(s,En(t())),Pl.get(s)}function rd(s,t="soft"){if(s?.isMaterial)return s;let e=String(s)+"-"+t;if(ms.has(e))return ms.get(e);let n={color:s},i=t==="candy"?60:t==="eye"?48:t==="gold"?32:12,r=t==="candy"?6838856:t==="gold"?9531700:t==="eye"?11184842:t==="matte"?197379:1578529,o=t==="flat"?new Ci(n):Ih(new ns({...n,shininess:i,specular:r}));return t==="gold"&&o.emissive.set(6497792),ms.set(e,En(o)),o}function Ih(s){return s.isMeshPhongMaterial&&(s.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
      float rim = pow(1.0-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6);
      float wrap = smoothstep(-.52,.83,normal.y-.42*normal.x);
      outgoingLight += mix(vec3(.036,.079,.19),vec3(.56,.515,.37),wrap)*rim;
      outgoingLight += vec3(.11,.095,.062) * pow(max(0.,dot(normal, normalize(vec3(-.47,.75,.62)))),16.);
      #include <opaque_fragment>
    `)}),s}function Ph(s,t){let e=s.geometry.attributes.position,n=new Wt,i=[];for(let r=0;r<e.count;r++)t(n,e.getX(r),e.getY(r),e.getZ(r)),i.push(n.r,n.g,n.b);return s.geometry.setAttribute("color",new ne(i,3)),s.material=En(Ih(s.material.clone())),s.material.color.set(16777215),s.material.vertexColors=!0,s}function Zn(s,t,e,n,i,r,o){let a=new Ye(t,rd(e,o));return De(s,a,n,i,r)}function q(s,t,e=0,n=0,i=0,r=1,o=r,a=r,l="soft",c=16){let h=Zn(s,or("ball"+c,()=>new Ii(1,c,Math.max(7,Math.round(c*.69)))),t,e,n,i,l);return h.scale.set(r,o,a),h}function ie(s,t,e,n,i,r,o,a,l="soft",c=20){return Zn(s,or(["cy",r,o,a,c].join("/"),()=>new zr(r,o,a,c)),t,e,n,i,l)}function be(s,t,e,n,i,r,o,a,l=0,c="soft"){return Zn(s,or(["box",r,o,a,l].join("/"),()=>l>0?new Il(r,o,a,2,l):new Gn(r,o,a)),t,e,n,i,c)}function de(s,t,e,n,i,r,o,a="soft",l=40,c=0,h=Yt){let u=or(["ring",r,o,l,h].join("/"),()=>new $r(r,o,9,l,h)),d=Zn(s,u,t,e,n,i,a);return d.rotation.z=c,d}function An(s,t,e,n,i="soft",r=12,o=!0){let a=new Ri(e.map(c=>tn(...c))),l=Zn(s,En(new es(a,r,n,7,!1)),t,0,0,0,i);if(o)for(let c of[e[0],e[e.length-1]])q(s,t,...c,n,n,n,i,8);return l}function Jn(s,t,e,n,i,r,o,a,l,c="soft",h=24){let u=En(new Ii(1,h,Math.max(10,h*2/3|0))),d=u.attributes.position;for(let p=0;p<d.count;p++){let[g,x,m]=l(d.getX(p),d.getY(p),d.getZ(p));d.setXYZ(p,g*r,x*o,m*a)}return u.computeVertexNormals(),Zn(s,u,t,e,n,i,c)}function jt(s,t=0,e=0,n=0,i=1,r=16761370,o="gold"){let a=or("star-shape",()=>{let c=new Ys,h=Array.from({length:10},(d,p)=>{let g=Ut*.5+p*Ut/5,x=p%2?.54:.97;return new ht(Math.cos(g)*x,Math.sin(g)*x)});for(let d=0;d<10;d++){let p=h[(d+9)%10],g=h[d],x=h[(d+1)%10],m=d%2?.14:.21,f=g.clone().lerp(p,m),S=g.clone().lerp(x,m);d===0?c.moveTo(f.x,f.y):c.lineTo(f.x,f.y),c.quadraticCurveTo(g.x,g.y,S.x,S.y)}c.closePath();let u=new Kr(c,{depth:.19,curveSegments:3,bevelEnabled:!0,bevelThickness:.116,bevelSize:.091,bevelSegments:4});return u.translate(0,.035,-.095),u}),l=Zn(s,a,r,t,e,n,o);return l.scale.setScalar(i),l}function Ht(s){s.updateWorldMatrix(!0,!0);let t=s.matrixWorld.clone().invert(),e=new Map;s.traverse(n=>{if(!n.isMesh||n===s)return;let i=n.material;if(i.map||i.transparent||i.isShaderMaterial)return;let r=i.isMeshBasicMaterial?"flat":i.shininess===60?"candy":i.shininess===48?"eye":i.shininess===32?"gold":"soft";e.has(r)||e.set(r,{pos:[],norm:[],cols:[],index:[]});let{pos:o,norm:a,cols:l,index:c}=e.get(r),h=new Te().multiplyMatrices(t,n.matrixWorld),u=new qt().getNormalMatrix(h),d=n.geometry,p=d.attributes.position,g=d.attributes.normal,x=d.attributes.color,m=i.color,f=tn(),S=o.length/3;for(let _=0;_<p.count;_++){f.fromBufferAttribute(p,_).applyMatrix4(h),o.push(f.x,f.y,f.z),f.fromBufferAttribute(g,_).applyMatrix3(u).normalize(),a.push(f.x,f.y,f.z);let E=x?1:.94+.06*f.y;l.push(m.r*(x?x.getX(_):E),m.g*(x?x.getY(_):E),m.b*(x?x.getZ(_):E))}let v=d.index;for(let _=0,E=v?v.count:p.count;_<E;_++)c.push(S+(v?v.getX(_):_))}),s.clear();for(let[n,{pos:i,norm:r,cols:o,index:a}]of e){let l=En(new Ie);for(let[h,u]of[["position",i],["normal",r],["color",o]])l.setAttribute(h,new ne(u,3));l.setIndex(a);let c="baked-"+n;if(!ms.has(c)){let h=En(Ih(rd(16777215,n).clone()));h.vertexColors=!0,ms.set(c,h)}Zn(s,l,ms.get(c),0,0,0)}return s}var Dl=new Map;function g_(s,t){if(!Dl.has(s)){let e=document.createElement("canvas");e.width=e.height=128,t(e.getContext("2d"));let n=new Or(e);n.colorSpace=Xe,Dl.set(s,En(n))}return Dl.get(s)}function od(){return g_("radial",s=>{let t=s.createRadialGradient(64,64,0,64,64,63);t.addColorStop(0,"white"),t.addColorStop(.25,"rgba(255,255,255,.77)"),t.addColorStop(.65,"rgba(255,255,255,.23)"),t.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=t,s.fillRect(0,0,128,128)})}function Ue(s,t,e,n,i=1,r=16772472,o=.7){let a=En(new Ws({map:od(),color:r,blending:eo,opacity:o,transparent:!0,depthWrite:!1}));return De(s,new Fr(a),t,e,n,i)}function Bi(s,t,e,n,i,r,o=.28,a=!1){let l=En(new Ci({map:od(),color:3874371,opacity:o,transparent:!0,depthWrite:!1})),c=Zn(s,or("shadow",()=>new ts(1,1)),l,t,e,n);return c.scale.set(i*2,r*2,1),a&&(c.rotation.x=-Ut/2),c}var Oi=class{constructor(t,e=!1,n={}){if(!cn){let r={alpha:!0,antialias:!0,powerPreference:"high-performance",stencil:!1,preserveDrawingBuffer:!1},o;try{o=t.getContext("webgl2",r)}catch{}o?(cn=new Tl({canvas:t,context:o,...r}),cn.setClearColor(0,0),cn.outputColorSpace=Xe,cn.autoClear=!0):cn=new Rl(t)}this.renderer=cn,this.scene=new Ur,this.perspective=e,this.camera=e?new qe(51,1,.12,130):new ss(-8,8,5,-5,.1,100),this.camera.position.set(0,0,18),this.scene.add(new to(n.sky??16775935,n.bounce??14867194,n.fill??1.74)),this.sun=new Js(n.sun??16774623,n.bright??1.99),this.sun.position.set(-3.4,5.6,4.2),this.scene.add(this.sun);let i=new Js(n.rim??16775131,2.42);i.position.set(3.3,4,-4.5),this.scene.add(i),this.warm=n,this.resize()}resize(){this.ratio=innerWidth/innerHeight,this.w=wt(this.ratio*10,6.85,22.5),this.h=this.w/this.ratio,this.px=innerWidth/this.w;let t=this.camera;this.perspective?t.aspect=this.ratio:(t.left=-this.w/2,t.right=this.w/2,t.top=this.h/2,t.bottom=-this.h/2),t.updateProjectionMatrix();let e=Math.min(2,Math.sqrt(278e4/(innerWidth*innerHeight)));cn.setPixelRatio(Math.min(devicePixelRatio||1,e)),cn.setSize(innerWidth,innerHeight,!1)}xy(t,e){return[(t-.5)*this.w,(.5-e)*this.h]}project(t){let e=t.clone().project(this.camera);return{x:e.x*.5+.5,y:.5-e.y*.5,px:(e.x*.5+.5)*innerWidth,py:(.5-e.y*.5)*innerHeight}}point(t,e=tn()){return this.project(t.localToWorld(e))}setCast(t,e){this.playback=t,this.actor=e}render(){cn.software?cn.frame(this):cn.render(this.scene,this.camera)}dispose(){cn.clear(),cn.renderLists?.dispose();for(let t of Rh)t.dispose?.();for(let t of[Rh,Ll,Pl,ms,Dl])t.clear();this.scene.clear()}};function ad(s,t=13299199,e=14,n=64){s.fog=new Dr(t,e,n)}function ld(s,t,e){return En(new pn({uniforms:e,vertexShader:s,fragmentShader:t,transparent:!0,depthWrite:!1}))}function po(s,t,e,n,i,r,o){return Zn(s,En(t),e,n,i,r,o)}var go=16762007,x_=16746108,mo=2366246,__=2626856,cd=16774360,y_=16776178,Cn=[-1,1];function gi(s,t,e,n,i,r=1,o=0){let a=it(s,t,e,n,i);return a.rotation.y=o,q(a,2495786,0,0,0,1,r,.55,"eye",18),q(a,6570040,0,-r*.32,.32,.72,r*.58,.27),q(a,1510948,0,r*.11,.33,.77,r*.73,.38),q(a,16777215,-.26,r*.38,.72,.24,.24,.095,"flat",10),q(a,16775413,.34,-r*.33,.65,.112,.112,.05,"flat",8),a}function ar(s,t,e,n,i,r=0,o=__){let a=it(s,t,e,n,i);return a.rotation.y=r,An(a,o,[[-.95,-.13,-.11],[-.49,.28,-.03],[.02,.37,0],[.53,.26,-.025],[.94,-.1,-.085]],.214,"matte"),a}function Lh(s,t,e,n,i,r,o,a,l){let c=[],h=[];for(let d=0;d<=20;d++){let p=d/10-1,g=e+p*r;for(let x=0;x<=5;x++){let m=x/5,f=n+o(p)*(1-m)+a(p)*m;if(c.push(g,f,i(g,f)+l),d&&x){let S=d*6+x;h.push(S-7,S-6,S,S-7,S,S-1)}}}let u=new Ie;u.setAttribute("position",new ne(c,3)),u.setIndex(h),u.computeVertexNormals(),po(s,u,t,0,0,0,"matte")}function xi(s,t,e,n,i=!0){let r=o=>1-o*o;Lh(s,6627122,0,e,t,n,o=>-.12*n*r(o),o=>-.83*n*r(o)**.84,.009),i&&Lh(s,16776432,0,e,t,n*.91,o=>-n*(.113+.009*o*o),o=>-n*(.14+.203*r(o)),.015),Lh(s,16738418,0,e,t,n*.603,o=>-n*(.486+.117*o*o),o=>-n*(.809-.206*o*o),.017)}function v_(s,t){let e=it(s),n=t?.193:.171,i=[],r=[],o=72,a=22;for(let c=0;c<=o;c++){let h=c/o*Yt-Math.PI,u=Math.abs(h),p=u<.91?n+.018*Math.cos(6*h)-.018*Math.cos(34*h):t?-.505:.008-wt((u-.91)*.58,0,.27);for(let g=0;g<=a;g++){let x=g/a,m=x*(p>0?Math.acos((p-.015)/.675):Ut*.5),f=p<=0?-.02+p*Math.pow(x,7):0,S=(1+.006*Math.sin(h*23))*Math.sin(m)*(1+(u>.88&&t?.047:0)),v=Math.cos(m)*.67+.015+f;i.push(.641*Math.sin(h)*S,v,.58*Math.cos(h)*S-.028);let _=i.length/3-1;c>0&&g>0&&r.push(_-a-2,_-a-1,_,_-a-2,_,_-1)}}let l=new Ie;l.setAttribute("position",new ne(i,3)),l.setIndex(r),l.computeVertexNormals(),po(e,l,mo,0,0,0);for(let c=-6;c<=6;c++){let h=c/6,u=h*.445,d=.34-.027*Math.abs(h),p=Math.sqrt(Math.max(.03,1-((d-.015)/.67)**2-(u/.64)**2))*.57-.016,g=q(e,c%3?mo:2760746,u,d,p,t?.066:.087,.185+(t?.032*Math.sin(c*3):.005),.064,"soft",12);g.rotation.order="YXZ",g.rotation.y=h*.79,g.rotation.x=-.53,g.rotation.z=t?-.12+.135*h:.035*h}for(let c of Cn)t?(vt(q(e,mo,c*.536,-.093,.2,.142,.458,.248),.03,-c*.24,-c*.039),vt(q(e,2957867,c*.51,-.133,.338,.062,.407,.086),-.012,0,-c*.034)):vt(q(e,mo,c*.536,.114,.024,.092,.212,.246),.1,0,-c*.33);if(t){vt(jt(e,.376,.073,-.512,.118,16765754),0,2.58,.16);let c=jt(e,.468,.253,.377,.145,16764464);vt(c,-.21,.54,-.13)}return e}function M_(s,t){let e=it(s,0,1.47,0),n=it(e),i=[],r=t?.558:.586,o=.569,a=.53,l=(c,h)=>Math.sqrt(Math.max(.02,1-(c/r)**2-(h/o)**2))*a;q(n,go,0,0,0,r,o,a,"soft",38),v_(n,t);for(let c of Cn){t||q(n,go,c*.55,-.054,-.032,.113,.132,.102),t||q(n,16491393,c*.596,-.052,.034,.059,.072,.032);let h=c*.221,u=-.042;if(t){let d=gi(e,h,u,l(h,u)+.008,.075,1.18,c*.31);i.push(d),vt(q(n,mo,c*.281,-.008,l(c*.281,-.008)+.02,.052,.014,.018),0,c*.35,c*.44)}else ar(n,h,-.043,l(h,u)+.012,.096,c*.39);An(n,6502698,[[c*.146,.084,l(.146,.084)+.008],[c*.21,.109,l(.21,.109)+.008],[c*.288,.093,l(.288,.093)+.008]],.014,"soft",7),vt(q(n,x_,c*.328,-.162,l(.328,-.162),.101,.047,.018),.27,c*.67,0),vt(q(n,16757396,c*.35,-.147,l(.35,-.147)+.023,.024,.01,.005),.27,c*.67,0)}return q(n,16757383,0,-.118,.517,.054,.037,.035),xi(n,l,-.192,t?.145:.185),Ht(n),{g:e,eyes:i}}function pe(s,t=!1,e=!1){let n=it(s),i=it(n),r=t?16734066:16754704,o=t?16756638:16768353,a=t?2547395:15804214,l=t?16773591:3302579,c=9519644,h=11754283,u=it(i);q(u,r,0,.61,0,.36,.405,.27),q(u,o,0,.375,0,.335,.092,.25),q(u,l,0,.283,0,.315,.131,.235),be(u,o,0,.665,.268,.03,.55,.014,.008),be(u,c,0,.65,-.25,.594,.68,.36,.113),be(u,13266221,0,.592,-.444,.466,.334,.14,.07),be(u,10634273,0,.541,-.52,.367,.074,.03,.012);let d=ie(u,15314022,0,.922,-.356,.098,.098,.709);d.rotation.z=Ut/2;for(let E of Cn)An(u,c,[[E*.165,.386,.205],[E*.217,.64,.218],[E*.214,.91,.149],[E*.21,.94,-.18]],.042),be(u,16763724,E*.217,.691,.24,.1,.083,.04,.012,"gold"),vt(ie(u,c,E*.229,.922,-.356,.104,.104,.06),0,0,Ut/2);jt(u,0,.61,-.533,.119),jt(u,0,.663,.299,.108),q(u,o,0,.937,-.09,.454,.199,.355),q(u,a,0,.956,.069,.418,.144,.356);let p=t?1:-1;q(u,a,p*.32,.977,-.04,.122,.128,.16),Ht(u);let g=it(i,p*.32,.966,-.15),x=it(g,p*.36,.047,-.38);vt(q(g,a,p*.169,.022,-.197,.113,.07,.338),.062,-p*.69,.15),vt(q(x,a,p*.135,.014,-.149,.109,.065,.31),.1,-p*.602,-.05);let{g:m,eyes:f}=M_(i,t),S=[],v=[];for(let E of Cn){let A=it(i,E*.314,.82,0);S.push(A),q(A,r,0,-.189,0,.133,.253,.135),ie(A,o,0,-.39,0,.12,.113,.094),q(A,go,0,-.5,.016,.113,.124,.109),q(A,go,-E*.079,-.476,.078,.056,.064,.06),Ht(A);let C=it(n,E*.179,.27,.01);v.push(C),q(C,l,0,-.128,0,.151,.206,.137),ie(C,go,0,-.288,0,.119,.108,.156),ie(C,cd,0,-.389,0,.114,.118,.11),q(C,h,0,-.509,.046,.144,.124,.209),be(C,6699570,0,-.589,.044,.29,.073,.417,.036);for(let L of[-1,1])be(C,cd,0,-.448,.171+.035*L,.179,.034,.028,.012);Ht(C)}function _(E,A={}){let{wave:C=0,joy:L=0,run:w=0,reach:b=0,tilt:I=0,swim:O=0,look:z=0}=A,B=E+(t?2.15:.21),W=Math.cos(E*10+(t?.32:0)),G=Math.sin(B*4);i.position.y=Math.sin(B*3.6)*.016+Math.abs(W)*.061*w,i.rotation.z=I*.23,m.rotation.z=Math.sin(B*1.55)*.049+I*.29+p*L*.187,m.rotation.y=z+Math.sin(B*1.07)*.075,m.rotation.x=-.042+G*.028-.14*L;for(let Z of f)Z.scale.y=Z.scale.x*(1-.925*Math.max(0,(Math.cos(E*1.93+1)-.982)/.018));g.rotation.x=.15+G*.245,g.rotation.y=.18*Math.sin(B*3.2),x.rotation.x=Math.sin(B*4.01-1)*.45;for(let Z=0;Z<2;Z++){let k=Cn[Z],ut=S[Z],gt=v[Z],Xt=Math.max(k===p?C:0,L);ut.rotation.x=-.23-b*1.15+(e?-.53:0)-w*W*k*.57,ut.rotation.y=k*(e?.28:0),ut.rotation.z=k*(.28+Math.sin(B*3.2+Z)*.064+Xt*(1.87+Math.cos(B*8)*.31)+O*(.99+.35*Math.sin(B*3.2))),gt.rotation.x=(e?-1.24:0)+k*(w*.69*W+O*.52*G)+(e?.105*Math.cos(B*3.3+Z*2):0),gt.rotation.z=k*(e?.5:.066),gt.rotation.y=k*(e?.41:.065)}}return _(0),{root:n,body:i,head:m,arms:S,legs:v,pose:_,girl:t}}function b_(s){let t=it(s),e=it(t),n=2726381,i=16381417,r=1.228,o=.92,a=1.7,l=Jn(e,n,0,0,0,r,o,a,(f,S,v)=>[f*(1+.18*v),S*(1+.12*v),v],"soft",96),c=new Wt(11986943),h=new Wt(6867455);Ph(l,(f,S,v,_)=>{let E=-.348-.08*_/a-.02*Math.cos(S*8);f.set(2330347).lerp(h,wt(.27+.24*_+.48*v,0,1)).lerp(c,wt(-v+.032,0,.5));let A=.94+.06*Math.cos(S*18);v<E&&f.set(16775148).multiplyScalar(A);let C=Math.exp(-((S*S*.86+(_-.09)**2)*2.46));v>.4&&f.multiplyScalar(1-C*.52)});function u(f,S){let v=.93;for(let _=0;_<7;_++)v=Math.sqrt(Math.max(.002,1-(f/(r*(1+.18*v)))**2-(S/(o*(1+.12*v)))**2));return a*v}for(let f of Cn){gi(e,f*.533,.073,u(.533,.073)+.003,.122,1.13,f*.5),vt(q(e,16749480,f*.691,-.09,u(.691,-.09),.156,.065,.024),.14,f*.61);for(let S=0;S<4;S++){let v=.495+.225*S,_=.44+.073*Math.sin(1.7*S),E=Math.sin(_),A=Math.cos(_),C=A*Math.cos(v),L=f*r*A*Math.sin(v)*(1+.18*C),w=E*o*(1+.12*C),b=jt(e,L,w,C*a,.055+S%2*.019,16776170,"soft");b.rotation.order="YXZ",vt(b,-_*1.44,f*v*1.18,.42*S)}}xi(e,u,-.022,.319,!1);let d=jt(e,0,.39,u(0,.39)+.016,.249);vt(d,-.602,0,.12),Ht(e);let p=Cn.map(f=>{let S=it(t,.996*f,-.104,.131),v=it(S),_=Jn(v,4500218,f*.525,0,-.02,.836,.178,.415,(E,A,C)=>[E,A*(1.08-.27*E*f),C*(1-.24*E*f)-.29*E*f],"soft",36);return vt(_,0,.082*f,f*.12),Ph(_,(E,A,C,L)=>{E.set(3713791).lerp(c,wt(-C*3.5,0,1)),C<-.059&&E.set(16774894)}),Ht(S)}),g=it(t,0,.025,-1.13);vt(q(g,n,0,.111,-.395,.47,.305,.797),.23,0,0);let x=it(g,0,.227,-.94);for(let f of Cn)vt(q(x,2989047,f*.388,.014,-.124,.555,.115,.33),0,.526*f,f*.17),vt(q(x,10214655,f*.394,-.014,-.091,.518,.119,.319),0,.57*f,f*.17),vt(jt(x,f*.42,.147,-.152,.115,y_,"matte"),-Ut/2,.03,f*.41);Ht(x);function m(f,S=0){p.forEach((v,_)=>{v.rotation.z=Cn[_]*(.05+.302*Math.cos(f*3.1)+S*.32),v.rotation.x=.35*Math.sin(f*2.8)}),g.rotation.x=.07+.215*Math.sin(f*3.11),x.rotation.x=Math.cos(f*3.11)*.38}return{root:t,pose:m}}function en(s){let t=it(s),e=it(t);Jn(e,8600778,0,0,0,.443,.55,.384,(r,o,a)=>[r*(1-.245*o)+o*.104,o,a*(1-.138*o)],"candy");for(let r=0;r<6;r++){let o=r*Ut/3,a=it(e,.052,.512,0);a.rotation.y=o,vt(q(a,r%2?8440090:10215464,0,-.04,.156,.123,.055,.218),.51,0,.06)}An(e,6665236,[[.045,.472,0],[.033,.656,0],[-.051,.69,.019]],.051);for(let r of Cn)gi(e,.012+r*.172,.058,.348,.05,1.24,r*.28),q(e,16747185,r*.264,-.044,.307,.071,.044,.02).rotation.y=r*.45;xi(e,(r,o)=>Math.sqrt(Math.max(.06,1-(r/.44)**2-(o/.55)**2))*.396,-.016,.111,!1),Ht(e);let n=Cn.map(r=>{let o=it(t,r*.386,-.063,-.022);for(let a=0;a<3;a++)vt(q(o,16775924,r*(.16-.021*a),.079-.077*a,0,.234-.028*a,.071,.076),0,0,r*(.614-.19*a));return Ht(o)});function i(r){n.forEach((o,a)=>{o.rotation.z=Cn[a]*.44*Math.cos(r*15)}),t.rotation.z=Math.sin(r*3)*.106,t.rotation.y=Math.sin(r*2.7)*.184}return{root:t,pose:i}}function hd(s){let t=it(s),e=b_(t),n=pe(t,!1,!0),i=pe(t,!0,!0);De(t,n.root,-.493,.695,.27,.728),De(t,i.root,.483,.683,.017,.742);let r=en(t);De(t,r.root,1.66,1.01,.073,.576);function o(a,l=0,c=0,h=0){e.pose(a,l),n.pose(a,{joy:l,wave:h,tilt:c,look:-c*.33}),i.pose(a,{joy:l,wave:h,tilt:c,look:-c*.31}),r.pose(a),r.root.position.y=1+.172*Math.sin(a*4.2),r.root.position.z=.16+.147*Math.cos(a*2.9),r.root.position.x=1.57+.097*Math.cos(a*2.1)}return o(0),{root:t,pose:o,mount:e,boy:n,girl:i,bean:r}}var Dh=class{constructor(){this.enabled=!0,this.cache=new Map,this.vo=0,this.musicRequest=0,this.gains={tap:.36,flip:.32,bell:.53,pop:.42,swoop:.24,toss:.38,twinkle:.48,boing:.28}}unlock(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t;let e=this.output=this.ctx.createGain();e.gain.value=this.enabled?.91:0,e.connect(this.ctx.destination);for(let n of["tap","bell","twinkle","greeting","hint1"])this.load(n)}catch{this.ctx=null;return}}this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{}),this.wanted&&!this.current&&this.music(this.wanted)}load(t){if(!this.ctx||!ASSETS[t])return Promise.resolve(null);if(!this.cache.has(t)){let e=ASSETS[t],n=e.startsWith("data:")?Promise.resolve(Uint8Array.from(atob(e.split(",")[1]),i=>i.charCodeAt(0)).buffer):fetch(e).then(i=>i.arrayBuffer());this.cache.set(t,n.then(i=>this.ctx.decodeAudioData(i)).catch(()=>null))}return this.cache.get(t)}level(t,e,n=.1){if(!t)return;let i=this.ctx.currentTime,r=t.vol.gain;r.cancelScheduledValues(i),r.setTargetAtTime(e,i,n/3)}start(t,e,n=!1){let i=this.ctx.createBufferSource(),r=this.ctx.createGain();return i.buffer=t,i.loop=n,r.gain.value=e,i.connect(r).connect(this.output),i.onended=()=>{i.disconnect(),r.disconnect()},i.start(),{src:i,vol:r}}effect(t="tap",e=1){if(!this.ctx||!this.enabled)return;let n=performance.now();t===this.last&&n-this.lastTime<55||(this.lastTime=n,this.last=t,this.load(t).then(i=>{i&&this.enabled&&performance.now()-n<750&&this.start(i,(this.gains[t]??.4)*e)}))}mix(){this.level(this.current,this.paused?.072:this.talking?.087:.28,.35)}music(t){if(this.wanted=t,!this.ctx||t===this.playing)return;let e=++this.musicRequest,n=this.current;n&&(this.level(n,0,.45),n.src.stop(this.ctx.currentTime+.75)),this.current=null,this.playing=t,t&&this.load(t).then(i=>{!i||e!==this.musicRequest||(this.current=this.start(i,0,!0),this.mix())})}silence(){this.vo++,this.voice&&(this.level(this.voice,0,.06),this.voice.src.stop(this.ctx.currentTime+.09),this.voice=null),this.talking=!1,this.mix()}say(t,e=0){if(this.silence(),!this.ctx||!this.enabled)return;let n=this.vo;setTimeout(async()=>{let i=await this.load(t);if(n!==this.vo||!this.enabled||!i)return;this.talking=!0,this.mix();let r=this.voice=this.start(i,.96),o=r.src.onended;r.src.onended=()=>{o(),n===this.vo&&(this.talking=!1,this.voice=null,this.mix())}},e)}set(t){this.enabled=t,t||this.silence(),this.ctx&&this.output.gain.setTargetAtTime(t?.91:0,this.ctx.currentTime,.025)}muteWhilePaused(t){this.paused=t,t&&this.silence(),this.mix()}hidden(t){this.ctx&&(t?this.ctx.suspend():this.ctx.resume()).catch(()=>{})}},Ft=new Dh;var Ne=matchMedia("(prefers-reduced-motion: reduce)").matches,ki=Math.PI*2,Uh=["#ff4c76","#ffcd20","#47e3f9","#79ef96","#a790ff","#ff9943","#fefbff"],S_=["#ffdd44","#fffdf7","#fffec8"],Nh=new Path2D;for(let s=0;s<10;s++){let t=ki*s/10-Math.PI/2,e=s%2?.51:1;Nh.lineTo(Math.cos(t)*e,Math.sin(t)*e)}Nh.closePath();var ud=new Path2D("M 0 -1 Q .1 -.13 .8 0 Q .1 .13 0 1 Q -.1 .13 -.8 0 Q -.1 -.13 0 -1 Z"),xo=class{constructor(t){this.canvas=t,this.c=t.getContext("2d"),this.resize(),this.list=[],this.clouds=[],this.t=0,this.still=!1,this.motes=Array.from({length:52},()=>({x:Math.random(),y:Math.random(),p:Tt(0,ki),r:Tt(2,10),v:Tt(.65,1.5)}))}resize(){let t=Math.min(devicePixelRatio||1,1.6),e=this.w=innerWidth,n=this.h=innerHeight;this.unit=wt(Math.min(e,n)/740,.56,1.35),this.canvas.width=Math.round(e*t),this.canvas.height=Math.round(n*t),this.c.setTransform(t,0,0,t,0,0),this.still=!1}reset(){this.list.length=0,this.clouds.length=0,this.still=!1,this.world=null,this.ambient=""}burst(t,e,n=14,i="gold"){let r=Ne?Math.ceil(n*.32):n;for(let o=0;o<r;o++){let a=Tt(0,ki),l=Tt(60,300)*this.unit,c=i==="bubble"?3:o%3===0?1:2;this.list.push({x:t,y:e,kind:c,life:Tt(.34,.87),age:0,angle:a,vx:Math.cos(a)*l,vy:Math.sin(a)*l-52*this.unit,gravity:i==="bubble"?-160:420*this.unit,color:ln(i==="rainbow"?Uh:i==="bubble"?["#affdff","#fff","#ddfeff"]:S_),spin:Tt(-5,5),r:Tt(3,13)*this.unit})}}display(t,e,n){this.list.push({x:t,y:e,kind:5,life:.92,age:0,angle:0,vx:0,vy:-90*this.unit,gravity:36*this.unit,color:"#fff",spin:0,r:36*this.unit,label:n})}party(){if(Ne){this.burst(this.w*.5,this.h*.3,32,"rainbow");return}for(let t of[-1,1])for(let e=0;e<70;e++){let n=Tt(.11,.51);this.list.push({x:t<0?this.w:0,y:this.h*.74,kind:e%6?0:1,life:Tt(1.4,2.8),age:0,angle:Tt(0,ki),vx:this.w*n*t,vy:-this.h*Tt(.68,1.68),gravity:this.h*1.47,color:ln(Uh),spin:Tt(-9,9),r:Tt(4,11)*this.unit})}}firework(t,e){let n=ln(Uh),i=Ne?12:60;for(let r=0;r<i;r++){let o=ki*r/i,a=(r%3===0?Tt(65,110):Tt(155,180))*this.unit;this.list.push({x:t,y:e,kind:4,life:Tt(.85,1.8),age:0,angle:0,vx:Math.cos(o)*a*2.1,vy:Math.sin(o)*a*2.1,gravity:88*this.unit,color:r%4===0?"#fff8bf":n,spin:0,r:Tt(2,6)*this.unit})}}ring(t,e,n=46,i="#fff"){this.list.push({x:t,y:e,r:n*this.unit,color:i,age:0,life:.53,kind:6,angle:0,vx:0,vy:0,gravity:0,spin:0})}step(t){let{w:e,h:n,c:i,unit:r}=this,o=this.t+=t;if(!this.list.length&&!this.ambient&&!this.world&&this.still)return;if(this.still=!this.list.length&&!this.ambient&&!this.world,i.clearRect(0,0,e,n),this.ambient&&!Ne){let l=this.ambient==="snow",c=this.ambient==="night",h=this.ambient==="home";i.save();for(let u of this.motes){let d=(u.x*e+Math.cos(u.p+o*.38)*12+e)%e,p=(u.y+(l?1:-1)*o*(l?.095:.012)*u.v+1e3)%1*n;if(h&&d>e*.46&&d<e*.91&&p<n*.61)continue;let g=Math.max(0,Math.sin(u.p+o*u.v*2.3)),x=r*u.r*(l?.47:c?.78:1.12);i.globalAlpha=l?.74:Math.pow(g,3)*.86,!(i.globalAlpha<.01)&&(i.save(),i.translate(d,p),i.fillStyle=c&&u.r>5?"#fffac7":"white",l||u.r<4?(i.beginPath(),i.arc(0,0,x*.8,0,ki),i.fill()):(i.scale(x*1.1,x*1.4),i.fill(ud)),i.restore())}i.restore()}this.world?.(i,o),this.list.length>430&&this.list.splice(0,this.list.length-430);let a=[];for(let l of this.list){let c=(l.age+=t)/l.life;if(c>=1)continue;a.push(l);let h=l.x,u=l.y;l.x+=l.vx*t,l.y+=l.vy*t,l.kind===4&&(l.vx*=Math.exp(-2.5*t),l.vy*=Math.exp(-2.5*t)),l.vy+=l.gravity*t,l.angle+=l.spin*t,i.save(),i.globalAlpha=Math.min(1,(1-c)*2),i.fillStyle=i.strokeStyle=l.color;let d=l.r*(1-c*.38);l.kind===4&&(i.beginPath(),i.moveTo(h-l.vx*.055,u-l.vy*.055),i.lineTo(l.x,l.y),i.lineWidth=d*.57,i.stroke()),i.translate(l.x,l.y),i.rotate(l.angle),l.kind===0?i.fillRect(-d/2,-d,d*.84,d*2*Math.cos(c*11)):l.kind<=2?(i.scale(d,d),i.fill(l.kind===1?Nh:ud)):l.kind<=4?(i.beginPath(),i.arc(0,0,d,0,ki),l.kind===3?(i.lineWidth=r*2,i.stroke()):i.fill()):l.kind===5?(i.font=d+"px Adventure, sans-serif",i.lineWidth=d*.21,i.lineJoin="round",i.textAlign="center",i.strokeStyle="#1259a1",i.strokeText(l.label,0,0),i.fillText(l.label,0,0)):l.kind===6&&(i.globalAlpha=(1-c)*.86,i.lineWidth=(1-c)*4*r,i.beginPath(),i.arc(0,0,d*(.55+c*1.5),0,ki),i.stroke()),i.restore()}this.list=a}};var w_=15675719;function T_(s){let t=it(s),e=it(t),n=it(t,0,.894,0),i=16764450;be(e,w_,0,0,0,1.987,1.606,1.922,.131),be(e,i,0,0,0,.351,1.659,1.95,.059,"gold"),be(e,i,0,0,0,2.025,1.66,.344,.053,"gold");for(let r of[-1,1])for(let o=0;o<3;o++){let a=jt(e,(.575+.084*Math.cos(o*3))*r,-.489+o*.379,.979,.087+.035*Math.cos(o*3),16773551,"soft");a.rotation.z=r*(o-.58)*.47}be(n,16728661,0,-.122,0,2.144,.478,2.084,.09),be(n,16761880,0,-.119,0,.367,.505,2.108,.048,"gold"),be(n,16761880,0,-.119,0,2.16,.51,.358,.041,"gold");for(let r of[-1,1])vt(de(n,i,r*.369,.378,.006,.376,.092,"gold"),0,-r*.088,r*.397).scale.set(1.164,.64,1.28),An(n,16755990,[[r*.05,.249,.073],[r*.142,.36,.45],[r*.38,.218,.761],[r*.608,.13,.899]],.073,"gold");return q(n,16760076,0,.26,.143,.205,.191,.211,"gold"),jt(n,0,.249,.358,.176,16774563),Ht(n),Ht(e),{root:t,base:e,lid:n}}var Ul=class{constructor({stage:t,fx:e,party:n,next:i}){this.fx=e,this.party=n,this.next=i,this.world=new Oi(t,!1,{sky:16777204,bounce:16756951,rim:16761208,fill:2.07}),this.world.setCast("gift",this),this.t=0,this.timer=0,this.opened=!1;let r=this.world.scene;this.box=T_(r),this.light=Ue(r,0,0,-1.88,7,16752169,.68),this.friend=en(r),this.kids=[pe(r),pe(r,!0)],this.stars=Array.from({length:7},()=>{let o=it(r);return jt(o,0,0,0,1,16760865),Ue(o,0,0,-.25,4.276,16768599,.78),o}),this.resize(),this.step(0)}resize(){let{w:t,h:e,ratio:n}=this.world,i=n<.94;this.scale=Math.min(t/5.2,e*.178),this.kids.forEach((r,o)=>{let a=o?1:-1;r.root.scale.setScalar(Math.min(t*.118,e*.155)),r.root.position.set(a*t*(i?.359:.289),-e*(i?.204:.155),1.513),r.root.rotation.y=-a*.4})}down(t){this.opened||(this.opened=!0,Ft.effect("swoop"),this.fx.burst(t.px,t.py,19,"gold"),this.timer=0,document.querySelector(".gift-open")?.classList.add("vanish"))}key(t){(t==="Enter"||t==="Space")&&this.down({px:innerWidth*.5,py:innerHeight*.5})}move(){}up(){}step(t){let e=this.t+=t,{w:n,h:i}=this.world;this.opened&&(this.timer+=t);let r=this.timer,o=He((r-.2)/.81),a=this.scale,{root:l,base:c,lid:h}=this.box;l.scale.setScalar(a*(1+.027*Math.cos(e*4))),l.position.set(0,-.071*i+.081*Math.cos(e*2.23)-o*i*.08,0),l.rotation.x=.169,l.rotation.y=.25*Math.sin(e*1.57),l.rotation.z=.061*Math.cos(e*3.385)+Math.sin(r*39)*.105*(1-o),h.position.set(2.67*o,.91+o*4,0),h.scale.setScalar(1-.832*o),h.rotation.z=-o*2.22,this.light.scale.setScalar(a*(5.23+o*5+.311*Math.sin(e*3.22))),this.light.material.opacity=.632+o*.327,this.friend.pose(e),this.friend.root.position.set(.093*Math.cos(e*3),i*(-.015+o*.171),.066+o*1.91),this.friend.root.scale.setScalar(a*o*1.31),this.kids.forEach((u,d)=>{u.pose(e,{joy:o,look:d?-.26:.26,wave:1}),u.root.rotation.z=.068*Math.sin(4*e+d)}),this.stars.forEach((u,d)=>{let p=d-3,g=p*.324;u.position.set(Math.min(n*.468,i*.702)*Math.sin(g)*(1+.025*Math.cos(e*3))*(1+o*.6),i*(.078+.224*Math.cos(g))+.073*Math.sin(2.6*e+d)+o*2,0),u.rotation.z=.14*Math.sin(e*2.48+d),u.rotation.y=.41*Math.cos(e*2.5+d*.38),u.scale.setScalar(wt(Math.min(n,i)*.047,.265,.475)*(1-.84*o))}),r>.469&&!this.rewarded&&(Ft.effect("twinkle"),this.party.party(),this.rewarded=!0),this.world.render(),r>1.68&&this.next()}dispose(){this.world.dispose()}},Nl=async s=>{let t=new Image;return t.src=ASSETS[s],await t.decode(),t};function lr(s,t,e,n,i,r,o){s.beginPath(),s.moveTo(t+r,e),s.arcTo(t+n,e,t+n,e+i,r),s.arcTo(t+n,e+i,t,e+i,r),s.arcTo(t,e+i,t,e,r),s.arcTo(t,e,t+n,e,r),s.closePath(),o&&(s.fillStyle=o,s.fill())}function zi(s,t,e,n,i="#ffba26"){s.save(),s.translate(t,e),s.beginPath();for(let r=0;r<10;r++){let o=r%2?.51*n:n;s.lineTo(o*Math.sin(r*Ut/5),-o*Math.cos(r*Ut/5))}s.closePath(),s.lineJoin="round",s.lineWidth=.15*n,s.strokeStyle=i,s.fillStyle=i,s.fill(),s.stroke(),s.restore()}async function E_(s){let t=s===7,[e,n]=await Promise.all([Nl(rr(s)),Nl(ds(s)),document.fonts.ready]),i=document.createElement("canvas"),r=i.width=1728,o=i.height=t?1984:1320,a=i.getContext("2d"),l=a.createLinearGradient(0,0,r,o);l.addColorStop(0,t?"#483c97":"#1c9eef"),l.addColorStop(1,t?"#0d397e":"#2066c9"),a.fillStyle=l,a.fillRect(0,0,r,o);for(let h=0;h<100;h++)zi(a,h*.87453%1*r,h*.4771%1*o,h%4*5+2,"#ffffff80");if(lr(a,40,40,r-80,o-80,54,"#fffdf5"),a.save(),lr(a,76,76,r-152,(r-152)*2/3,37),a.clip(),a.drawImage(e,76,76,r-152,(r-152)*2/3),a.restore(),a.textAlign="center",a.textBaseline="middle",a.fillStyle="#1d4280",t){for(let h=0;h<7;h++)zi(a,r/2+(h-3)*75,1195,25);a.font="88px Adventure, sans-serif",a.fillText(ps[0],r/2,1313),a.fillStyle="#374f7c",a.font="59px Adventure,sans-serif";for(let h=1;h<ps.length;h++)a.fillText(ps[h],r/2,1367+h*92);a.drawImage(n,r/2-74,1770,148,148)}else a.drawImage(n,93,1133,138,138),a.textAlign="left",a.font="65px Adventure,sans-serif",a.fillText(Ni[s].caption,248,1203),a.textAlign="right",a.font="42px Adventure,sans-serif",a.fillStyle="#3d71a9",a.fillText("\uAC74\uD638\uC640 \uB2E4\uC2AC\uC774\uC758 \uBCC4\uBE5B \uB300\uBAA8\uD5D8",r-103,1203);let c=await new Promise(h=>i.toBlob(h,"image/jpeg",.963));if(!c)throw Error("no image");return c}async function fd(s){let t=await E_(s);Fh(t,s===7?"\uAC74\uD638\uC640 \uB2E4\uC2AC\uC774\uC5D0\uAC8C.jpg":"\uAC74\uD638\uC640 \uB2E4\uC2AC\uC774 - "+(s===8?"":s+1+" ")+Ni[s].name+".jpg")}function Fh(s,t){let e=document.createElement("a");e.href=URL.createObjectURL(s),e.download=t,document.body.appendChild(e),e.click(),e.remove(),setTimeout(()=>URL.revokeObjectURL(e.href),45e3)}var A_={friends:'<circle cx="7.6" cy="8" r="3.4" fill="currentColor"/><circle cx="17.4" cy="8.4" r="2.8" fill="currentColor"/><path d="M2 20v-1a5.7 5.6 0 0 1 11.4 0v1zm14 0q.2-3.8-1.7-5.6c4.5-1.8 7.7 1.3 7.7 4.8v.8z" fill="currentColor" stroke-width="1.6"/>',smile:'<circle cx="12" cy="12" r="9.6"/><path d="M9 9v1m6-1v1M8 14a4.3 4.3 0 0 0 8 0" stroke-width="2"/>',flower:'<circle cx="12" cy="12" r="3"/><path d="M8.3 7C.2 4 0 16 6.8 14.6 3 22 14 24 12 17c3 8 12 1 5-3 9 0 5-12-2-7 5-7-8-7-6.7 0Z" stroke-width="2.1"/>',wand:'<path fill="currentColor" d="m16 2 2 3 4 .9-2.8 3.2.5 3.8-3.7-1.5-3.8 1.5.5-3.8L10 6l4-.7Z" stroke-width="1.35"/><path d="m12 12-9 9M5 3v4M3 5h4M19 17v4m-2-2h4" stroke-width="2.2"/>',pencil:'<path d="M3 21 4 15 16 3c2-2 7 3 5 5L9 20zM14 5l5 5M4 15l5 5" stroke-width="2.3"/>',undo:'<path d="M9 4 3 10l6 6M4 10h8q9 0 9 10" stroke-width="3"/>',clear:'<path d="M3.5 6h17M9 6V3h6v3m-9.5 0 .9 13q.1 2 2 2h7.2q1.9 0 2-2l.9-13M10 10v7m4-7v7" stroke-width="2.1"/>',story:'<path d="M5 20a2 2 0 0 0 2 2h12V2H7a2 2 0 0 0-2 2v16zm0 0c0-2 1-3 3-3h11" stroke-width="2.25"/><path d="M10.5 6.7 15 9.5 10.5 12.4Z" fill="currentColor" stroke-width="1.7"/>',play:'<path fill="currentColor" stroke-width="1.5" d="M7 4.4a1.8 1.8 0 0 1 2.7-1.5l11.5 7.6a1.8 1.8 0 0 1 0 3L9.7 21A1.8 1.8 0 0 1 7 19.5Z"/>',pause:'<rect x="5" y="3.4" width="5.3" height="17.2" rx="2" stroke="none" fill="currentColor"/><rect x="14" y="3.4" width="5.3" height="17.2" rx="2" stroke="none" fill="currentColor"/>',volume:'<path fill="currentColor" stroke-width="1.7" d="M3 8.6H6L11.4 4Q13 3 13 5V19Q13 21 11.4 20L6 15.4H3Q2 15.4 2 14.4V9.6Q2 8.6 3 8.6Z"/><path d="M16.2 8.5q3.3 3.5 0 7m3.2-10.1q6 6.6 0 13.2"/>',muted:'<path fill="currentColor" stroke-width="1.7" d="M3 8.6H6L11.4 4Q13 3 13 5V19Q13 21 11.4 20L6 15.4H3Q2 15.4 2 14.4V9.6Q2 8.6 3 8.6Z"/><path d="m17 9.5 5 5m0-5-5 5"/>',full:'<path d="M3.5 9V5a1.5 1.5 0 0 1 1.5-1.5H9m6 0h4A1.5 1.5 0 0 1 20.5 5v4m0 6v4a1.5 1.5 0 0 1-1.5 1.5h-4m-6 0H5A1.5 1.5 0 0 1 3.5 19v-4"/>',small:'<path d="M4 9h5V4m6 0v5h5m0 6h-5v5m-6 0v-5H4"/>',home:'<path fill="currentColor" d="M2 11 11 3q1-1 2 0l9 8h-2.5v8q0 2-2 2H15v-6.1q0-1-1-1h-4q-1 0-1 1V21H6.5q-2 0-2-2v-8Z"/>',x:'<path stroke-width="3.5" d="m5.4 5.4 13.2 13.2m0-13.2L5.4 18.6"/>',arrow:'<path d="M3 12h17M13 5l7 7-7 7" stroke-width="3.2"/>',back:'<path d="M21 12H4M11 5l-7 7 7 7" stroke-width="3.2"/>',retry:'<path d="M3.5 10.5a8.8 8.8 0 1 1 1 6.3M3 4.5v6.4h6.3"/>',gift:'<path d="M4 12v8q0 1 1 1h14q1 0 1-1v-8M12 8v13M2 8h20v4H2zM12 8Q5 8 5 5a2.6 2.6 0 1 1 5-1L12 8l2-4a2.6 2.6 0 1 1 5 1q0 3-7 3Z" stroke-width="2.25"/>',download:'<path d="M12 3v12m-5-5 5 5 5-5M3.5 15.5V19A1.5 1.5 0 0 0 5 20.5h14a1.5 1.5 0 0 0 1.5-1.5v-3.5"/>',book:'<path d="M12 6Q8 2 2 4.5V19q5-2 10 1 5-3 10-1V4.5Q16 2 12 6v14"/>',help:'<path d="M6.6 7.9C6.6 1.8 17.5 1 17.5 7.3c0 4.3-5.5 3.4-5.5 7.4" stroke-width="3.3"/><circle cx="12" cy="20" r="1.9" fill="currentColor" stroke="none"/>',map:'<path d="m2.5 5.3 6-2.2 7 2.2 6-2.2v15.6l-6 2.2-7-2.2-6 2.2zM8.5 3.1v15.6m7-13.4v15.6" stroke-width="2.35"/>',heart:'<path d="M12 21 3.5 12a5.3 5.3 0 0 1 8.5-7 5.3 5.3 0 0 1 8.5 7Z" fill="currentColor" stroke-width="1"/>',star:'<path fill="currentColor" stroke-width="1" d="M10.55 2.75q1.45-2.8 2.9 0l2.3 4.6 5.05.72q3.1.52.89 2.7l-3.7 3.62.87 5.08q.47 3.03-2.38 1.6L12 18.7 7.5 21.1q-2.82 1.4-2.4-1.65l.9-5.07-3.7-3.63q-2.2-2.14.9-2.68l5.05-.72Z"/>',check:'<path d="m3.5 12.3 5.4 5.5L21 5.7" stroke-width="3.8"/>',hand:'<path d="M8 13V4a2.2 2.2 0 0 1 4.4 0v6l.9-.6q1.2-.8 2.6.6 2.6-.2 3.4 1.6 2.8-.4 2.3 3.6-.3 4-3.3 6.8h-8L3 14.7q-2.2-3 1.6-3.5z" stroke-width="1.6" fill="#fff"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2.8" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'};function Le(s){return'<svg class="ico '+s+'" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round">'+A_[s]+"</svg>"}function xn(s,t="",e=""){return'<img draggable="false" alt="'+e+'" class="'+t+'" src="'+(ASSETS[s]||ASSETS.sky)+'"/>'}function _e(s,t,e="",n=""){return'<button class="btn '+n+'" data-action="'+s+'">'+(e?Le(e):"")+"<span>"+t+"</span></button>"}function me(s,t,e,n=""){return'<button class="orb '+n+'" aria-label="'+t+'" title="'+t+'" data-action="'+s+'">'+Le(e)+"</button>"}var Fl=new Map,pd=84,Bh=5600;function C_(){let s=fs()+".paper";if(Fl.has(s))return Fl.get(s);try{let t=JSON.parse(localStorage.getItem(s));if(Array.isArray(t)&&t.length<=pd&&t.every(e=>Number.isInteger(e.i)&&e.i>=0&&e.i<7&&Array.isArray(e.p)&&e.p.length>0&&e.p.every(n=>Array.isArray(n)&&n.length===2&&n.every(i=>Number.isFinite(i)&&Math.abs(i-.5)<=.5)))&&t.reduce((e,n)=>e+n.p.length,0)<=Bh)return t}catch{}return[]}function Oh(s){let t=fs()+".paper";try{s.length?localStorage.setItem(t,JSON.stringify(s)):localStorage.removeItem(t),Fl.delete(t)}catch{Fl.set(t,s)}}function dd(s,{p:t,i:e},n=!1){if(s.save(),s.lineWidth=n?.009:.028,s.lineJoin=s.lineCap="round",n&&(s.setLineDash([.007,.028]),s.globalAlpha=.65),s.strokeStyle=s.fillStyle=n?"#cbecff":Fi(e,0),t.length===1)s.beginPath(),s.arc(t[0][0],t[0][1],.017,0,Yt),s.fill();else{if(!n&&e===6){let i=s.createLinearGradient(.06,.17,.93,.8);for(let r=0;r<=12;r++)i.addColorStop(r/12,Fi(6,r/12));s.strokeStyle=i}s.beginPath(),s.moveTo(...t[0]);for(let i=1;i<t.length-1;i++){let[r,o]=t[i],[a,l]=t[i+1];s.quadraticCurveTo(r,o,(r+a)*.5,(o+l)*.5)}s.lineTo(...t[t.length-1]),s.stroke(),n||(s.translate(0,-.005),s.lineWidth=.006,s.strokeStyle="#ffffff77",s.stroke())}s.restore()}var R_=["\uD558\uD2B8","\uBCC4","\uC6C3\uB294 \uC5BC\uAD74","\uAF43"],I_=nd.map((s,t)=>'<button data-action="ink-'+t+'" aria-label="'+s+' \uD06C\uB808\uC6A9" class="swatch" style="--ink-color:'+(t<6?Cl[t]:"conic-gradient(#ff477c,#ffc22a,#40f38d,#28a3ff,#b771ff,#ff477c)")+'">'+Le("check")+"</button>").join(""),_o=s=>document.getElementById(s),Ol=class{constructor({stage:t,fx:e,party:n,pressed:i,ui:r,topRight:o,notice:a}){this.fx=e,this.party=n,this.keys=i,this.notice=a,this.w=this.world=new Oi(t,!1,{sky:16775679,bounce:11250165,rim:13032703,fill:1.99}),this.world.setCast("sketch",this);let l=this.w.scene;this.players=[pe(l),pe(l,!0)],this.players.forEach((c,h)=>{let u=it(c.arms[1-h],0,-.5,.073);ie(u,16755992,0,-.39,0,.047,.038,.736,"gold"),jt(u,0,-.815,0,.228),Ue(u,0,-.79,-.04,1.33,16761642,.75)}),this.mascot=en(l),this.halo=Ue(l,0,0,-2,8,10055162,.62),this.t=0,this.mode="edit",this.pulse=0,this.choice=6,this.template=0,this.turn=0,this.lift=0,this.catch=0,this.ax=.5,this.ay=.5,this.lines=C_(),this.total=this.lines.reduce((c,h)=>c+h.p.length,0),this.redo=null,this.active=new Map,this.renderCache=document.createElement("canvas"),this.guide=Ah(0),r.innerHTML='<div class="corner tl">'+me("map","\uBAA8\uD5D8 \uC9C0\uB3C4","map")+"</div>"+o()+'<h2 class="page-title">\uADF8\uB9BC \uB9C8\uBC95</h2><div class="drawing-tools" id="pen-kit"><div class="crayons">'+I_+'</div><div class="drawing-actions">'+me("undo","\uD55C \uD68D \uB418\uB3CC\uB9AC\uAE30","undo")+me("clear","\uC0C8 \uC885\uC774","clear")+me("sample","\uB2E4\uC74C \uBAA8\uC591","heart","sample")+_e("magic","\uB9C8\uBC95!","wand","primary")+'</div></div><div id="toy-kit" class="drawing-tools toy-kit" hidden>'+_e("edit","\uB2E4\uC2DC \uADF8\uB9AC\uAE30","pencil","side")+_e("print-toy","\uADF8\uB9BC \uC800\uC7A5","download","gold side")+"</div>",this.updateTools(),this.resize(),this.fx.world=c=>this.paintOverlay(c),Ft.say("sketch",340)}updateTools(){let t=this.mode==="edit";_o("pen-kit").hidden=!t,_o("toy-kit").hidden=t,document.body.dataset.sketch=t?"paper":"toy";let e=_o("pen-kit");e.querySelectorAll(".swatch").forEach((i,r)=>i.setAttribute("aria-pressed",r===this.choice)),e.querySelector("[data-action=undo]").disabled=!this.lines.length&&!this.redo,e.querySelector("[data-action=clear]").disabled=!this.lines.length;let n=e.querySelector("[data-action=sample]");n.setAttribute("aria-label","\uB2E4\uC74C \uBAA8\uC591 \uBCF4\uAE30. \uC9C0\uAE08\uC740 "+R_[this.template]),n.innerHTML=Le(["heart","star","smile","flower"][this.template]),this.dirty=!0}resize(){this.w.resize();let t=innerWidth,e=innerHeight,n=this.port=t/e<.92,i=(this.mode==="edit"?_o("pen-kit"):_o("toy-kit")).getBoundingClientRect(),r=document.querySelector(".page-title").getBoundingClientRect().bottom,o=i.top-e*.019,a=r+Math.max(11,e*.038),l=o-a;this.side=Math.min(t*(n?.88:.592),l*(n&&this.mode==="edit"?.762:.932)),this.cx=t*.5,this.cy=(a+o)*.5-(n?(this.mode==="edit"?.124:.067)*l:0),this.left=this.cx-this.side*.5,this.top=this.cy-this.side*.5,this.baseline=o,this.dirty=!0,this.layout(this.w.w,this.w.h,this.w.px,this.cy,this.side,n,o)}layout(t,e,n,i,r,o,a){let l=e*.5-i/n;this.meshScale=r/n*.885,this.mid=l,this.players.forEach((c,h)=>{let u=o?Math.min(t*.095,(a-i)/n*.129):Math.min(t*.087,e*.137);c.root.position.set((h?1:-1)*t*(o?.335:.39),o?e*.5-a/n+1.13*u:l-1.03*u,.24),c.root.rotation.y=(h?-1:1)*.365,c.root.scale.setScalar(u)}),this.mascot.root.scale.setScalar(o?t*.074:Math.min(t*.047,.75)),this.beanX=o?0:t*.373,this.beanY=o?e*.5-a/n+t*.126:l+e*.19,this.halo.position.y=l,this.halo.scale.setScalar(this.meshScale*1.48)}get xAxis(){return Number(this.keys.has("ArrowRight")||this.keys.has("KeyD"))-Number(this.keys.has("ArrowLeft")||this.keys.has("KeyA"))}get yAxis(){return Number(this.keys.has("ArrowDown")||this.keys.has("KeyS"))-Number(this.keys.has("ArrowUp")||this.keys.has("KeyW"))}point(t){return[wt((t.px-this.left)/this.side,0,1),wt((t.py-this.top)/this.side,0,1)].map(e=>Math.round(4096*e)/4096)}keyPoint(){return{px:this.left+this.ax*this.side,py:this.top+this.ay*this.side,id:-1}}key(t,e){if(!e){if(t==="Enter"){this.command(this.mode==="edit"?"magic":"edit");return}if(t==="Space"){if(this.mode==="toy"){this.turn+=Yt,this.catch=1;return}this.active.has(-1)?this.up(this.keyPoint()):this.down(this.keyPoint()),this.keyboard=!0}}}down(t){if(this.mode==="toy"){this.active.set(t.id,t),this.velocity=0,this.catch=0,this.fx.burst(t.px,t.py,9,"gold");return}if(Math.abs(t.px-this.cx)>this.side*.54||Math.abs(t.py-this.cy)>this.side*.54){this.fx.burst(t.px,t.py,9,"rainbow");return}if(this.total>=Bh||this.lines.length>=pd){this.notice("\uC885\uC774\uAC00 \uAC00\uB4DD \uCC3C\uC5B4. \uB9C8\uBC95\uC744 \uBD80\uB824 \uBCFC\uAE4C?");return}t.id!==-1&&(this.keyboard=!1);let e={i:this.active.size?(this.choice+this.active.size)%7:this.choice,p:[this.point(t)]};this.lines.push(e),this.total++,this.active.set(t.id,e),this.fx.burst(t.px,t.py,9,"rainbow"),this.updateTools(),Ft.effect("flip",.76)}move(t){let e=this.active.get(t.id);if(!e)return;if(this.mode==="toy"){let r=(t.px-e.px)/this.side,o=(t.py-e.py)/this.side;this.velocity=wt(r*128,-4,4),this.turn+=r*5.7,this.lift=wt(this.lift+o*4.8,-1.27,1.27),this.active.set(t.id,t);return}let n=this.point(t),i=e.p[e.p.length-1];Math.hypot(n[0]-i[0],n[1]-i[1])<.006||this.total>=Bh||(e.p.push(n),this.total++,this.dirty=!0,!Ne&&this.total%7===0&&this.fx.burst(t.px,t.py,2,"gold"))}up(t){this.active.has(t.id)&&(this.active.delete(t.id),this.mode==="edit"&&Oh(this.lines))}release(){this.mode==="edit"&&this.active.size&&Oh(this.lines),this.active.clear()}command(t){if(t.startsWith("ink-")&&(this.choice=Number(t.slice(4))),["undo","clear","sample","magic","edit"].includes(t)&&this.release(),t==="undo"&&(this.lines.length?this.lines.pop():this.redo&&(this.lines=this.redo,this.redo=null)),(t==="clear"||t==="sample")&&(this.lines.length&&(this.redo=this.lines,this.lines=[]),t==="sample"&&(this.template=(this.template+1)%4,this.guide=Ah(this.template)),Ft.effect("flip")),t==="magic"&&this.mode==="edit"&&(this.toy=id(this.lines.length?this.lines:this.guide),this.w.scene.add(this.toy.mesh),this.mode="toy",this.velocity=this.turn=this.angle=this.lift=this.tilt=this.age=0,this.pulse=1,this.keyboard=!1,Ft.effect("twinkle"),Ft.say("spin",950),this.party.party(),this.fx.burst(this.cx,this.cy,44,"gold")),t==="edit"&&(this.mode="edit",this.toy?.dispose(),this.toy=null,Ft.silence(),Ft.effect("flip")),t==="print-toy"&&this.mode==="toy"){this.print().catch(()=>this.notice("\uB2E4\uC2DC \uD55C \uBC88 \uB20C\uB7EC \uC904\uB798?"));return}this.total=this.lines.reduce((e,n)=>e+n.p.length,0),Oh(this.lines),this.updateTools(),this.resize()}repaint(){this.dirty=!1;let t=this.renderCache,e=wt(Math.round(this.side*(devicePixelRatio||1)),512,1540);t.width=t.height=e;let n=t.getContext("2d");n.scale(e,e);let i=n.createLinearGradient(0,0,.8,1);i.addColorStop(0,"#3362c378"),i.addColorStop(.49,"#14217c70"),i.addColorStop(1,"#562cbb8a"),lr(n,.007,.007,.986,.986,.068,i),n.strokeStyle="#b2e8ffcc",n.lineWidth=.005,n.stroke(),lr(n,.018,.018,.964,.964,.056),n.lineWidth=.002,n.strokeStyle="#cbe4ff66",n.stroke(),n.fillStyle="#ecffff41";for(let r=1;r<12;r++)for(let o=1;o<12;o++)n.beginPath(),n.arc(r/12,o/12,.0035,0,Yt),n.fill();for(let[r,o]of[[.056,.05],[.944,.05],[.056,.95],[.944,.95]])zi(n,r,o,.021,"#fff3bf");if(!this.lines.length)for(let r of this.guide)dd(n,r,!0);for(let r of this.lines)dd(n,r)}paintOverlay(t){let{side:e,cx:n,cy:i,top:r,left:o,t:a}=this;if(this.mode==="edit"){if(this.dirty&&this.repaint(),t.drawImage(this.renderCache,o,r,e,e),this.keyboard){let{px:l,py:c}=this.keyPoint();t.beginPath(),t.arc(l,c,e*.03,0,Yt),t.fillStyle=Fi(this.choice,a*.1),t.fill(),t.strokeStyle="#fff",t.lineWidth=3,t.stroke()}else if(!this.lines.length){let l=this.guide[0].p,c=(Ne?0:a*.22%1)*(l.length-1),h=l[Math.floor(c)],u=l[Math.ceil(c)],d=c%1;zi(t,o+e*(h[0]*(1-d)+u[0]*d),r+e*(h[1]*(1-d)+u[1]*d),e*.038),t.font=e*.062+"px Adventure,sans-serif",t.textAlign="center",t.lineJoin="round",t.lineWidth=e*.016,t.fillStyle="#fff",t.strokeStyle="#1b3d89";let p="\uC5EC\uAE30\uC5D0 \uADF8\uB824 \uBD10!";t.strokeText(p,n,i+e*.45),t.fillText(p,n,i+e*.45)}}else{let{mesh:l,paths:c}=this.toy;if(!Ne)for(let h=0;h<8;h++){let u=c[h%c.length],d=Math.floor((a*.13+h*.413)%1*u.length),p=this.w.point(l,u[d].clone());zi(t,p.px,p.py,e*(.011+.006*Math.sin(h+4*a)),h%3?"#fffedf":"#fff1ad")}}}pose(t,e){this.players.forEach((n,i)=>{n.pose(t,{joy:this.pulse,look:i?-.23:.23,wave:this.pulse});let r=n.arms[1-i];r.rotation.x=-.298,r.rotation.z=(i?-1:1)*(2.23+Math.cos(t*2.4+i)*.116+this.pulse*.31),n.root.rotation.z=Math.cos(t*2.19+i)*.048}),this.mascot.pose(t),this.mascot.root.position.set(this.beanX+.143*Math.sin(t*1.3),this.beanY+.101*Math.cos(t*1.88),.34),this.halo.material.opacity=e?.694:.11}step(t){let e=this.t+=t,n=this.mode==="toy";if(this.pulse=Math.max(0,this.pulse-t*.43),n){this.age+=t;let i=this.toy.mesh;this.active.size||(this.turn+=this.velocity*t,this.velocity*=Math.exp(-3.2*t)),this.turn+=this.xAxis*t*2.82,this.lift=wt(this.lift+this.yAxis*t*2.32,-1.27,1.27),this.angle=an(this.angle,this.turn,13,t),this.tilt=an(this.tilt,this.lift,16,t);let r=this.active.size||Ne?0:1,o=Ne?1:He(this.age/1.22);i.scale.setScalar(this.meshScale*(Ne?1:.29+.71*He(this.age/.85)+.11*Math.sin(o*Ut))),i.rotation.set(this.tilt+.121*r*Math.cos(e*1.27),this.angle+Yt*(o-1)+.32*r*Math.sin(e*1.08),.041*r*Math.sin(e*.92),"YXZ"),i.position.set(0,this.mid+this.meshScale*.031*r*Math.cos(e*1.9),0),this.age>6.2&&!this.praised&&(this.praised=!0,Ft.say("created"),Ne||this.fx.firework(innerWidth*.17,innerHeight*.299))}else(this.xAxis||this.yAxis)&&(this.keyboard=!0,this.ax=wt(this.ax+this.xAxis*t*.55,0,1),this.ay=wt(this.ay+this.yAxis*t*.55,0,1),this.move(this.keyPoint()));this.pose(e,n),this.w.render()}async print(){let[t]=await Promise.all([Nl("night"),document.fonts.ready]);if(this.mode!=="toy"||!this.toy)return;let e=document.createElement("canvas"),n=e.getContext("2d"),i=e.width=1800,r=e.height=1380;n.fillStyle="#fffbe8",n.fillRect(0,0,i,r),n.save(),lr(n,36,36,i-72,1152,64),n.clip();let o=Math.max((i-72)/t.width,1152/t.height);n.drawImage(t,(i-t.width*o)*.5,612-t.height*o*.5,t.width*o,t.height*o);for(let h=1;h<=98;h++)zi(n,.68441*h%1*i,.47913*h%1*1152+36,3+h%8,h%2?"#ffe68a85":"#ffffff96");let{renderer:a,camera:l}=this.w;try{a.setPixelRatio(1),a.setSize(1728,1152,!1),Object.assign(l,{left:-7.5,right:7.5,top:5,bottom:-5}),l.updateProjectionMatrix(),this.layout(15,10,115.2,567,901,!1,1121),this.pose(.42,!0);let h=this.toy.mesh;h.position.set(0,.11,0),h.rotation.set(-.117,.136,0,"YXZ"),h.scale.setScalar(7.66),this.w.render(),n.drawImage(a.domElement,36,36,1728,1152)}finally{this.resize(),this.step(0)}n.restore(),n.fillStyle="#1d4690",n.font="76px Adventure,sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("\uAC74\uD638\uC640 \uB2E4\uC2AC\uC774\uC758 \uBCC4\uBE5B \uADF8\uB9BC",i*.5,1289);for(let h of[323,i-323])zi(n,h,1280,39);let c=await new Promise(h=>e.toBlob(h,"image/jpeg",.965));if(!c)throw Error("Could not save the picture");Fh(c,"\uAC74\uD638\uC640 \uB2E4\uC2AC\uC774\uC758 \uBCC4\uBE5B \uADF8\uB9BC.jpg")}dispose(){this.release(),this.toy?.dispose(),this.toy=null,this.w.dispose(),delete document.body.dataset.sketch}};var P_=[[[0,.88],[.92,.16],[.51,-.86],[-.51,-.86],[-.92,.16]],Array.from({length:10},(s,t)=>{let e=t*Yt/10,n=t%2?.491:1.015;return[Math.sin(e)*n,Math.cos(e)*n-.05]}),[[0,-.968],[-.427,-.575],[-.875,-.159],[-1,.303],[-.802,.704],[-.377,.751],[0,.478],[.377,.751],[.802,.704],[1,.303],[.875,-.159],[.427,-.575]]],Bl=class{constructor(t){this.s=t,this.w=t.world;let e=this.w.scene;this.players=[pe(e),pe(e,!0)],this.mascot=en(e),this.stars=Array.from({length:12},()=>{let n=it(e),i=jt(n,0,0,0,1,16765762),r=jt(n,0,0,0,.565,13691133,"flat"),o=Ue(n,0,0,-.32,4.42,16764486,.827),a=de(n,16773804,0,0,-.56,1.29,.078,"flat");return{anchor:n,pick:i,dot:r,aura:o,ring:a}}),this.poses=this.players.map((n,i)=>{let r=n.arms[1-i],o=it(r,0,-.545,.061);return ie(o,16751650,0,-.31,.019,.039,.034,.72,"gold"),jt(o,0,-.737,0,.215),Ue(o,0,-.77,-.01,1.2,16751395,.81),o}),this.trails=Array.from({length:7},()=>({t:Tt(0,11),u:Math.random(),v:Math.random()})),this.pulse=0,this.joy=0,this.advance=0,this.index=0,this.cursor=null,t.fx.world=(n,i)=>this.draw(n,i),this.round(0),this.step(0)}round(t){this.pattern=P_[t],this.n=t,this.handle=0,this.cursor=null,this.index=0,this.stars.forEach((e,n)=>{e.anchor.visible=n<this.pattern.length}),this.resize()}resize(){let{w:t}=this,e=t.ratio<.98,n=this.size=Math.min(t.w*.36,t.h*.297),i=(e?.064:.006)*t.h;this.r=wt(n*.108,.221,.377),this.pathPoints=this.pattern.map(([r,o],a)=>{let l=this.stars[a],c=l.anchor.position;return c.set(r*n,i+o*n,0),l.anchor.scale.setScalar(this.r),{px:innerWidth*.5+c.x*t.px,py:innerHeight*.5-c.y*t.px}}),this.players.forEach((r,o)=>{let a=o?1:-1;r.root.position.set(t.w*a*(e?.295:.373),t.h*(e?-.333:-.286),1),r.root.scale.setScalar(e?Math.min(.681,t.h*.057):Math.min(1.128,t.w*.065)),r.root.rotation.y=-a*.376}),this.mascot.root.scale.setScalar(Math.min(t.w*.071,.756))}get hint(){return this.advance>0?null:this.pathPoints[this.index]}get hit(){return wt(this.w.px*this.r*1.94,35,86)}touch(t,e,n=!1){if(this.advance>0||this.s.ending)return;let i=this.pathPoints[this.index];if(i&&!(!n&&Math.hypot(t-i.px,e-i.py)>this.hit)&&(this.index>0&&(this.pulse=1),this.s.idle=0,this.s.hideHelp(),Ft.effect("bell"),this.s.fx.burst(i.px,i.py,12),this.index++,this.index===this.pathPoints.length)){this.advance=1.61,this.joy=1,this.n<2&&this.s.cheer(["\uC624\uAC01\uD615 \uC644\uC131!","\uBC18\uC9DD\uBC18\uC9DD \uC791\uC740 \uBCC4!"][this.n]);for(let r of this.pathPoints)this.s.fx.burst(r.px,r.py,6,"rainbow");this.s.collect({px:innerWidth*.5,py:innerHeight*.47},"twinkle")}}down(t){this.advance>0||this.s.ending||(this.cursor=t,this.touch(t.px,t.py))}move(t){if(!t.down||!this.cursor||this.advance>0||this.s.ending)return;let e=this.cursor,n=Math.hypot(e.px-t.px,e.py-t.py),i=Math.ceil(n/15);for(let r=1;r<=i;r++)this.touch(e.px+(t.px-e.px)*r/i,e.py+(t.py-e.py)*r/i);this.cursor=t}up(){this.cursor=null}release(){this.cursor=null}key(t,e){!e&&(t==="Space"||t==="Enter")&&this.touch(0,0,!0)}draw(t,e){let{pathPoints:n,index:i,hit:r}=this;if(t.save(),t.lineCap="round",t.lineJoin="round",!Ne)for(let o of this.trails){let a=(e+o.t)%7;if(a>.87)continue;let l=innerWidth*o.u-a*214,c=innerHeight*(.1+o.v*.39)+a*106,h=t.createLinearGradient(l,c,l+119,c-59);h.addColorStop(0,"white"),h.addColorStop(1,"#b1caff00"),t.strokeStyle=h,t.globalAlpha=Math.sin(Ut*a/.87)*.67,t.lineWidth=2,t.beginPath(),t.moveTo(l,c),t.lineTo(l+119,c-59),t.stroke()}t.globalAlpha=1;for(let o=0;o<n.length;o++){let a=n[o],l=n[(o+1)%n.length],c=o+1<i||i===n.length,h=o===i-1&&i<n.length,u=Math.atan2(l.py-a.py,l.px-a.px),d=Math.hypot(l.px-a.px,l.py-a.py),p=Math.min(this.w.px*this.r*(c?.69:.59),d*.21);t.save(),t.translate(a.px,a.py),t.rotate(u),t.beginPath(),t.moveTo(p,0),c?(t.lineTo(d-p,0),t.shadowColor="#ffaf05",t.shadowBlur=r*.265,t.lineWidth=wt(r*.1,3,10),t.strokeStyle="#ffb006",t.stroke(),t.lineWidth=wt(r*.056,2,6),t.strokeStyle="#fffedc",t.stroke()):(t.setLineDash([2,Math.max(6,r*.14)]),t.lineDashOffset=-e*18,t.lineWidth=h?3.5:2.1,t.strokeStyle=h?"#fff8ab":"#ccedff6b",t.lineTo(d-p,0),t.stroke()),t.restore()}i&&this.cursor&&i<n.length&&(t.lineWidth=3.5,t.strokeStyle="#fff6aaae",t.beginPath(),t.moveTo(n[i-1].px,n[i-1].py),t.lineTo(this.cursor.px,this.cursor.py),t.stroke()),t.restore()}step(t){let{s:e,w:n}=this,i=e.t;this.pulse=Math.max(0,this.pulse-t*3.5),this.joy=Math.max(0,this.joy-t*.799),!e.ending&&this.advance>0&&(this.advance-=t)<=0&&this.round(this.n+1),this.players.forEach((r,o)=>{r.pose(i,{joy:this.joy,look:o?-.28:.28});let a=r.arms[1-o];a.rotation.x=-.261,a.rotation.z=(o?-1:1)*(2.221+Math.cos(i*2.4+o)*.152+this.pulse*.28),this.poses[o].rotation.x=.07,this.poses[o].rotation.z=-a.rotation.z*.1}),this.stars.forEach((r,o)=>{let a=o===this.index,l=o<this.index,c=1+Math.sin(i*4)*.144;r.ring.visible=a,r.ring.scale.setScalar(c),r.pick.visible=l||a,r.pick.rotation.z=a?.24*Math.cos(i*2.2):.061*Math.sin(i*3.72),r.pick.scale.setScalar(a?c:l?.816+.05*Math.cos(i*4.2):.71),r.aura.visible=l||a,r.aura.material.opacity=a?.954:l?.58:.1,r.dot.visible=!l&&!a}),this.mascot.pose(i),this.mascot.root.position.set(Math.cos(i*.83)*this.size*.51,n.h*-.363+.082*Math.cos(i*2),0)}};function L_(s,t){let e=it(s),n=it(e);q(n,15922943,0,.504,0,.657,.586,.631,"soft",22);for(let o=0;o<3;o++){let a=-.49+o*.428;q(n,4663353,0,.516+.557*Math.sin(a),.636*Math.cos(a),.061)}for(let o of[-1,1])An(n,7485481,[[o*.425,.752,0],[o*.721,.842,0],[o*.919,1.083,0]],.046),An(n,7354135,[[o*.784,.927,0],[o*.943,.948,0]],.041);vt(q(n,t,.277,.693,.555,.127,.332,.066),.333,0,.251),q(n,t,0,.947,0,.562,.115,.555),vt(de(n,t,0,.962,0,.466,.117),Ut/2),Ht(n);let i=it(e,0,1.297,0);q(i,16776189,0,0,0,.533,.485,.509,"soft",28);for(let o of[-1,1])ar(i,o*.206,.014,.468,.071,o*.36),vt(q(i,16748960,o*.301,-.088,.413,.087,.049,.026),0,o*.53);xi(i,(o,a)=>.513-1.042*(o*o+a*a),-.103,.131,!1),vt(ie(i,16741149,-.042,-.038,.626,.017,.087,.269,"soft",16),Ut*.511,0,.26);let r=it(i,0,.346,0);vt(r,-.045,0,-.149),vt(q(r,t,.044,.077,-.035,.429,.329,.41),0,0,-.21),vt(de(r,t,0,-.021,0,.396,.091),Ut/2);for(let o=0;o<16;o++){let a=Yt*o/16;q(r,16776433,.404*Math.sin(a),-.059,.397*Math.cos(a),.101,.082,.083,"matte",10)}return q(r,15988479,.211,.377,-.052,.148),vt(jt(r,-.045,.124,.422,.102),-.13,0,-.115),Ht(i),{friend:e,head:i}}function D_(s,t){let e=Je("tree",()=>{let n=it();ie(n,7551282,0,.305,0,.132,.153,.62);for(let i=0;i<3;i++){let r=i*.478+.869,o=.757-i*.171;ie(n,552028,0,r,0,0,o,1.081,"soft",15),ie(n,14940671,0,r+.162,0,.014,o*.971,1.024,"soft",15);for(let a=0;a<10;a++){let l=Ut*a/5;q(n,16120575,Math.cos(l)*o*.806,r-.284,Math.sin(l)*o*.801,.169,.103,.176,"soft",8)}}return Ht(n)});return De(s,e,0,0,0,t)}var kl=class{constructor(t){this.s=t,this.w=t.world;let e=this.w.scene;this.players=[pe(e),pe(e,!0)],this.players.forEach(n=>{let i=it(n.head);de(i,n.girl?16737414:16764205,0,.027,0,.666,.039,"soft",24,0,Ut);for(let r of[-1,1])q(i,n.girl?16741780:16761389,r*.672,-.035,0,.113,.195,.196);Ht(i)}),this.trees=Array.from({length:4},(n,i)=>D_(e,1)),this.pals=mi([14230079,2650602,1414787,8933087,15882139,14435599]).map((n,i)=>{let r=it(e),{friend:o,head:a}=L_(r,n),l=it(r,0,0,1);return q(l,12703743,0,-.057,0,1.14,.118,.631),q(l,16120063,.052,-.047,.054,1.12,.168,.618),Bi(r,-.13,-.12,-.58,1.67,.313,.49),{i,parent:r,friend:o,head:a,wait:i%3===1?1.06:0,up:i%3===1?0:1,marked:!1,wiggle:Tt(0,6)}}),this.flying=Array.from({length:8},()=>{let n=it(e);q(n,15990015,0,0,0,.221);let i=Ue(n,0,0,-.14,1.31,13107199,.78);return n.visible=!1,{o:n,t:0,target:null}}),this.cursor=de(e,16760094,0,0,0,.87,.056,"flat"),this.chosen=0,this.kbd=!1,this.tosses=[0,0],this.last=0,this.pending=0,this.resize(),this.step(0)}resize(){let{w:t}=this,e=t.ratio<1,n=e?[[.254,.445],[.718,.411],[.293,.614],[.734,.59],[.242,.784],[.698,.759]]:[[.208,.516],[.5,.483],[.792,.516],[.314,.794],[.5,.767],[.686,.794]];this.pals.forEach((i,r)=>{let o=e?Math.min(t.w*.137,t.h*.068):Math.min(t.w*.069,t.h*.109),a=e?r/2|0:r/3|0;i.k=o*(.873+.16*a);let[l,c]=n[r];i.parent.position.set((l-.5)*t.w,(.5-c)*t.h,a-.742),i.parent.scale.setScalar(i.k),i.base=i.parent.position.clone()}),this.players.forEach((i,r)=>{let o=e?Math.min(.78,t.h*.05):Math.min(t.w*.105,t.h*.153);i.root.position.set((r?1:-1)*t.w*(e?.354:.374),(e?-.429:-.408)*t.h,3.32),i.root.rotation.y=(r?-1:1)*2.25,i.root.scale.setScalar(o)}),this.trees.forEach((i,r)=>{let o=e?.403:Tt(.519,1.035);i.visible=t.ratio>1.35,i.scale.setScalar(o),i.position.set(t.w*(r%2?-.46:.452)+o*Math.sin(r*2),t.h*(-.015-.04*r),-2.751)})}live(){return this.pals.filter(t=>t.up>.43&&!t.marked)}get selected(){return this.live().find(t=>t.i===this.chosen)||this.live()[0]}get hint(){let t=this.selected;return t&&this.w.point(t.friend,tn(0,.962,0))}throwAt(t,e){let n=this.flying.find(o=>!o.o.visible);if(!n||this.s.score+this.pending>=this.s.target||t?.marked)return;t&&(t.marked=!0,this.pending++);let i=this.last++%2;this.tosses[i]=1;let r=this.players[i];n.who=i,n.target=t,n.o.visible=!0,n.t=0,n.from=r.root.localToWorld(tn(i?.414:-.414,.841,.238)),n.to=t?t.friend.localToWorld(tn(0,1.18,.61)):tn(e[0],e[1],1.09),n.o.position.copy(n.from),Ft.effect("toss",.74)}down(t){this.kbd=!1;let[e,n]=this.w.xy(t.x,t.y),i=this.live().map(r=>{let o=r.friend.localToWorld(tn(0,.849,0));return{pal:r,d:Math.hypot((o.x-e)*1.17,o.y-n)/r.k}}).sort((r,o)=>r.d-o.d)[0];this.throwAt(i&&i.d<1.457?i.pal:null,[e,n])}key(t,e){if(this.kbd=!0,!e)if(t==="Space"||t==="Enter")this.selected&&this.throwAt(this.selected);else{let n=this.live(),i=t==="ArrowLeft"||t==="ArrowUp"||t==="KeyA"||t==="KeyW"?-1:1;n.length&&(this.chosen=n[(n.indexOf(this.selected)+i+n.length)%n.length].i)}}step(t){let{w:e,s:n}=this,i=n.t;this.players.forEach((r,o)=>{this.tosses[o]=Math.max(0,this.tosses[o]-t*2.38);let a=this.tosses[o];r.pose(i,{reach:a,joy:n.ending?1:0,tilt:(o?1:-1)*a*1.03});let l=r.arms[o===0?0:1];a>.02&&(l.rotation.x=-1.3-a*2.07),n.ending&&(r.root.rotation.y=(o?-1:1)*2.25*(1-He(n.finishTime)))});for(let r of this.pals){r.wait>0&&(r.wait-=t);let o=r.wait>.1&&!n.ending?0:1;r.up=an(r.up,o,o?5:8,t),r.friend.visible=r.up>.03,r.friend.scale.setScalar(Math.max(.001,r.up)),r.friend.position.x=Math.sin(r.wiggle+i*1.54)*.151,r.friend.position.y=.026+.068*Math.sin(i*3+r.wiggle),r.friend.rotation.z=.115*Math.sin(i*3.08+r.wiggle),r.head.rotation.z=Math.cos(i*3.18+r.wiggle)*.157,r.head.rotation.y=Math.sin(i*1.6+r.wiggle)*.292}for(let r of this.flying){if(!r.o.visible)continue;let o=wt(r.t+=t/.368,0,1);if(r.o.position.copy(r.from).lerp(r.to,o),r.o.position.z=Math.max(2.46,r.o.position.z),r.o.position.y+=Math.sin(o*Ut)*e.h*.144,r.o.scale.setScalar((1.54-o*.66)*Math.min(e.w/11,1.27)),o>=1){r.o.visible=!1;let a=e.project(r.to);if(n.fx.burst(a.px,a.py,25,"bubble"),r.target){let l=r.target;l.wait=Tt(1.204,2.115),l.marked=!1,l.up=.409,this.pending--,n.collect(a,"pop")}}}if(this.cursor.visible=this.kbd&&!!this.selected,this.cursor.visible){let r=this.selected;this.cursor.position.copy(r.friend.localToWorld(tn(0,1.125,1.1))),this.cursor.scale.setScalar(r.k*1.19)}}};var U_=[16731237,16751933,16770887,6483073,4711931,4230143,13072639];function gs(s,t,e,n,i){let r=Je("cloud",()=>{let o=it();for(let[a,l,c,h]of[[0,.05,.02,.79],[-.61,-.19,.16,.53],[.64,-.16,0,.56],[-.27,-.27,.33,.45],[.39,-.29,.38,.46],[-.82,-.38,-.14,.34],[1,-.29,0,.3]])q(o,16317951,a,l,c,h,h*.8,h*.85,"matte",14);return Ht(o)});return De(s,r,t,e,n,i)}function N_(s,t,e,n,i){let r=it(s,t,e,n,i);for(let[o,a,l,c]of[[0,-.29,2.2,12152033],[-.66,-.02,1.35,4495085],[.65,-.16,1.5,4495085],[-.26,.48,1.6,16741018],[.42,.55,1.21,16741018]]){let h=it(r,o,0,a);ie(h,16773846,0,l/2,0,.298,.36,l),ie(h,16759906,0,l-.05,0,.346,.334,.142),ie(h,c,0,l+.42,0,.012,.416,.86),q(h,16764707,0,l+.83,0,.085);for(let u=0;u<7;u++){let d=u*Yt/7;vt(q(h,5991617,Math.sin(d)*.3,l-.44,Math.cos(d)*.3,.071,.18,.039,"soft",8),0,d)}l>1.4&&(ie(h,16768887,0,l+1,0,.021,.025,.43),vt(ie(h,16729710,.178,l+1.14,0,.003,.133,.36,"matte",4),0,.4,-Ut/2))}}function F_(s){return Je("sky-isle"+s,()=>{let t=it();ie(t,9729147,0,-.61,0,.959,.16,1.26,"soft",9);for(let e=0;e<11;e++){let n=e*2.4,i=.25+.2*Math.sin(e*1.22),r=.62+.14*Math.cos(e);vt(q(t,ln([11045760,8546683,12096119]),Math.cos(n)*r,-.255,Math.sin(n)*r,.244+i*.3,.385+i,.333,"matte",9),Math.cos(n)*.3,n,-.24)}q(t,8965696,0,.096,0,1.16,.322,1.07,"soft",18);for(let e=0;e<15;e++){let n=Yt*e/15,i=Math.cos(n),r=Math.sin(n);if(q(t,e%2?5420868:9033264,i*.893,.161,r*.842,.291,.168,.272,"matte",9),e%4===0||s===1&&e%3===0){let o=.49+.21*Math.cos(e);ie(t,8407345,.82*i,.38,.79*r,.039,.055,.247),q(t,e%3?1744476:3978564,.82*i,.342+o*.5,.79*r,.157,o*.6,.15,"soft",10)}}if(s===0||s===2)N_(t,.04,.357,-.083,s===0?.49:.387);else for(let e=0;e<5;e++){let n=.56*Math.sin(e*Yt/5),i=.45*Math.cos(e*Yt/5);be(t,16772547,n,.509,i,.296,.339,.316),vt(ie(t,e%2?16733031:4887015,n,.745,i,.025,.321,.309,"soft",4),0,Ut/4),q(t,9196356,n,.48,i+.16,.065,.114,.036)}for(let e=0;e<20;e++){let n=6.28*e/20;q(t,e%3?16773531:16744306,.86*Math.cos(n),.342,.86*Math.sin(n),.04,.04,.04,"flat",6)}if(s!==2){for(let e=-2;e<=2;e++){let n=1.26+e%2*.11;q(t,e%2?9823743:4442622,-.36+e*.045,.356,.83,.046,.041,.259),ie(t,e%2?12843519:5756921,-.36+e*.045,.315-n/2,1.057,.039,.021,n)}gs(t,-.39,-1,1.054,.335)}return Ht(t)})}function vo(s){let t=it();Jn(t,s,0,.75,0,.627,.758,.636,(e,n,i)=>[e*(1+.18*n),n,i*(1+.18*n)]);for(let e=0;e<6;e++){let n=e*Yt/6;vt(q(t,16774092,.562*Math.cos(n),.867,.562*Math.sin(n),.13,.552,.079),0,Ut/2-n,0)}ie(t,12614717,0,-.303,0,.213,.142,.248),ie(t,16370795,0,-.19,0,.225,.232,.044);for(let e of[-1,1])vt(ie(t,8738349,e*.15,.005,0,.015,.015,.51),0,0,.139*e);return Ht(t)}function md(s,t,e,n,i){let r=it(s,t,e,n,i);U_.forEach((o,a)=>de(r,o,0,0,0,1.024-.047*a,.025,"flat",36,0,Ut));for(let o of[-1,1])gs(r,o*.87,0,0,.25);return Ht(r)}function zh(s,t=1){let e=it(s),n=Je("gold-star",()=>{let r=it();return jt(r,0,0,0,1,16754706),jt(r,0,0,.089,.823,16768041),q(r,16775870,-.153,.565,.267,.046,.113,.023,"flat",10).rotation.z=-.4,q(r,16776144,-.25,.399,.277,.05,.05,.017,"flat",8),Ht(r)});e.add(n);let i=Ue(e,0,0,-.35,3.2,16764176,.83);return e.scale.setScalar(t),{root:e,body:n,shine:i}}var kh=class{constructor(t){this.n=25,this.history=Array.from({length:this.n},()=>tn());let e=[],n=[],i=[],r=[1,.15,.25,1,.47,.045,1,.94,.07,.23,.94,.31,.03,.76,1,.19,.32,1,.85,.25,1];for(let l=0;l<this.n;l++)for(let c=0;c<7;c++){e.push(0,0,0),n.push(...r.slice(c*3,c*3+3));let h=7*l+c;l&&c&&i.push(h-8,h-7,h,h-8,h,h-1)}let o=new Ie;o.setIndex(i),o.setAttribute("position",new ne(e,3)),o.setAttribute("color",new ne(n,3)),this.mesh=po(t,o,16777215,0,0,0,"flat"),this.mesh.frustumCulled=!1,this.mesh.material=this.mesh.material.clone();let a=this.mesh.material;a.vertexColors=!0,a.transparent=!0,a.depthWrite=!1,a.opacity=.82,a.side=2,this.t=0}update(t,e,n,i){let r=t.localToWorld(tn(0,.051,-1.65));this.history[0].copy(r),this.t+=n;let o=this.mesh.geometry.attributes.position;for(let a=0;a<this.n;a++){let l=this.history[a];if(a){let c=this.history[a-1];l.x=an(l.x,c.x,22,n),l.y=an(l.y,c.y,18,n),l.z=r.z+a*.24}for(let c=0;c<7;c++){let h=(c-3)/3;o.setXYZ(7*a+c,l.x+h*e*(.38+a*.025+i*.23),l.y-.22*e-a*.039+.051*Math.sin(this.t*3-a*.42)-.036*h**2,l.z)}}o.needsUpdate=!0}dispose(){this.mesh.material.dispose()}},yo=class{constructor(t){this.s=t;let{world:e}=t;this.w=e,this.t=0,this.distance=0,this.progress=t.story?0:2,this.bank=0,this.x=0,this.aim=0,this.speed=0,this.joy=0,this.missed=0,this.boost=0,ad(e.scene,10214910,15,93),this.crew=hd(e.scene),this.sky=it(e.scene),this.trail=new kh(e.scene),this.skyline=[];let n=(i,r,o,a,l=1,c=!1)=>{De(this.sky,i,r,o,a,l),this.skyline.push({o:i,x:r,y:o,z:a,drifts:c,offset:Tt(0,Yt)})};for(let i=0;i<11;i++){let r=i%2?1:-1,o=-7-i*5.53;n(F_(i%3),r*Tt(9.4,13.5),Tt(-4.89,2.32),o,i%3?Tt(1.51,2.64):2.57)}for(let i=0;i<26;i++){let r=i%2?1:-1;n(gs(null),r*Tt(5.9,21.6),i%4&&i%5?Tt(-5.92,-3.59):Tt(5.97,10.92),-i*2.55,Tt(1.27,3.57))}for(let i=0;i<6;i++)n(gs(null),Tt(-5.2,5.2),Tt(-7.8,-6.4),-i*10.5,Tt(1.7,2.82));for(let i=0;i<5;i++)n(vo([16729702,16756500,10060287,1362124,16742550][i]),(i%2?1:-1)*Tt(5.2,10.1),Tt(2.5,5.23),-i*12.5-4.8,Tt(.68,1.63),!0);this.arch=md(this.sky,0,-2.52,-31,12),this.startArch=md(e.scene,0,-1.06,-5,5.35),this.pickups=[],this.lanes=ln([[0,-.65,-.65,.04,.7,.69,.26,-.7,-.62,.25,.73,.38,-.41,-.85,-.18,.51,.82,0],[0,.72,.49,-.52,-.69,0,.71,.55,-.33,-.62,.26,.82,.2,-.42,-.86,-.18,.66,0]]),this.next=0,this.spawn=-9,this.bonus=0;for(let i=0;i<7;i++){let r=zh(e.scene),o=it(e.scene);for(let l=0;l<3;l++)de(o,[16740471,16772154,6552811][l],0,0,0,1.44-l*.085,.051,"flat",36);Ht(o);let a={...r,ring:o};this.recycle(a),this.pickups.push(a)}this.wind=Array.from({length:52},()=>({x:Tt(-1,1),y:Tt(-.8,.8),z:Math.random(),size:Tt(.5,2.6)})),this.s.fx.world=i=>this.paint(i),this.resize(),this.step(0)}resize(){let t=this.w.ratio;this.unit=wt(t*.86,.46,1),this.span=wt(t*3.7,1.32,6.03),this.camZ=t<.78?9.15:9.8}recycle(t){let e=this.next++;t.z=this.spawn,t.lane=this.lanes[e%this.lanes.length],t.special=e%6===4,t.id=e,t.used=!1,this.spawn-=t.special?11.6:8.9}steer(t){this.progress<1&&(this.progress=1);let e=null,n=1/0;for(let i of this.pickups){if(i.used||i.z<-37||i.z>.85)continue;let r=this.w.point(i.root),o=Math.hypot((r.x-t.x)*innerWidth,(r.y-t.y)*innerHeight);o<n&&o<Math.max(46,Math.min(innerWidth,innerHeight)*.125)&&(e=i,n=o)}this.aim=e?e.lane:wt((t.x-.5)*2.65,-1,1),e&&this.s.fx.ring(t.px,t.py,37,"#fff7b4")}down(t){this.steer(t)}move(t){t.down&&this.steer(t)}key(t){if(t==="Space"||t==="Enter"){let e=this.nearest();e&&(this.aim=e.lane)}}nearest(){return this.pickups.filter(t=>!t.used&&t.z<.3).sort((t,e)=>e.z-t.z)[0]}get hint(){let t=this.nearest();return t?this.w.point(t.root):null}step(t){let{w:e,s:n,crew:i,unit:r}=this,o=this.t+=t,a=n.ending;n.story||(this.progress+=t);let l=He((this.progress-.02)/1.65),c=He(n.finishTime/1.35),h=n.started&&!a?t:0;n.keyX&&(this.aim=wt(this.aim+n.keyX*1.63*h,-1,1)),this.x=an(this.x,this.aim,6.4,t),this.joy=Math.max(0,this.joy-t*1.73),this.boost=Math.max(0,this.boost-t*.28),this.speed=an(this.speed,h?6.2+this.boost*4+Math.min(1.6,n.score*.12):1.51,3,t),this.bank=an(this.bank,wt((this.aim-this.x)*-1.6,-1,1),6,t),this.distance+=this.speed*t;let u=this.speed*h,d=this.x*this.span,p=l*(1-c),g=wn(Math.min(1.48,e.ratio*1.37),.79*r,p),x=i.root;x.position.set(d*p,Math.sin(o*2.27)*.108-.29*(1-p)+this.joy*.16,0),x.scale.setScalar(g),x.rotation.order="YXZ",x.rotation.y=wn(-.39+.155*Math.sin(.9*o),-Ut+.31*this.bank,l)-c*(Ut+.47),x.rotation.z=this.bank*.29*p+.04*Math.cos(o*2),x.rotation.x=.045*Math.cos(o*3)-this.boost*.05,i.pose(o,a?c:this.joy,.7*this.bank,1-l);let m=e.camera;m.position.set(d*.23*p,wn(1.92,5.24,p),wn(8.22,this.camZ,p)),m.lookAt(d*.16*p,wn((n.story?.18:1.08)*g,1.72,p),-4*p),m.updateMatrixWorld(),this.startArch.visible=l<.85,this.startArch.position.z=-5-l*28,this.trail.mesh.visible=p>.89,this.trail.update(x,r,t,this.boost),this.arch.position.z=-38+((this.distance+33)%63-31),this.arch.visible=p>.7;for(let f of this.skyline){let S=f.z+this.distance;S=((S-6)%67+67)%67-61,!f.drifts&&Math.abs(f.x)>7.1&&(f.o.rotation.y=.016*o+f.offset);let v=f.drifts?.69:.118;f.o.position.set(f.x*(.53+r*.47),f.y+v*Math.sin(o*.75+f.offset),S),f.o.visible=!(p<.5&&S>-4)}this.spawn+=u;for(let f of this.pickups){f.z+=u,f.z>4.49&&this.recycle(f);let S=.521*wt(r*1.3,.73,1)*wt(1+(-f.z-3)*.031,.84,2.14),v=Math.abs(this.x-f.lane)<.275,_=f.root.visible=p>.78&&!f.used&&!a&&f.z>-47;if(f.ring.visible=_&&f.special,!_)continue;f.root.scale.setScalar(S),f.root.position.set(this.span*f.lane,.61+.143*Math.sin(f.id+o*3.39),f.z),f.body.rotation.y=Math.sin(o*3.3+f.id)*.58,f.body.rotation.z=Math.sin(f.id+o*2)*.15,f.shine.material.opacity=.52+(v?.38:0),f.special&&(f.ring.position.copy(f.root.position),f.ring.scale.setScalar(wt(r*1.21,.65,1.29)));let E=Math.abs(this.x-f.lane);h&&f.z>=-1.72&&f.z<1.36&&(E<.26+Math.min(.36,this.missed*.095)||this.boost>.18)?(f.used=!0,f.root.visible=f.ring.visible=!1,this.joy=.875,this.missed=0,f.special&&(this.boost=1,Ft.effect("swoop"),n.cheer("\uBB34\uC9C0\uAC1C \uC29D!")),n.collect(e.point(f.root),f.special?"twinkle":"bell")):f.z>1.38&&!f.failed&&(f.failed=!0,this.missed++,this.missed>=2&&n.prompt()),f.z<0&&(f.failed=!1)}}paint(t){if(this.s.story||this.s.ending)return;let e=innerWidth,n=innerHeight;if(this.s.started&&!Ne){t.save(),t.strokeStyle="white";for(let i of this.wind){let r=(i.z+this.distance*.029)%1,o=i.x*(.15+r*r)*e,a=i.y*(.2+r*r)*n;Math.abs(o)<e*.22&&Math.abs(a)<n*.24||(t.globalAlpha=(.48+.3*this.boost)*r,t.lineWidth=i.size,t.beginPath(),t.moveTo(e*.5+o,n*.36+a),t.lineTo(e*.5+o*(1+r*.061),n*.36+a*(1+r*.061)),t.stroke())}t.restore()}}dispose(){this.trail.dispose()}};function O_(s){let t=it(s),e=it(t);q(e,16775116,0,0,0,1,1,1,"candy",38);for(let n=0;n<2;n++){let i=de(e,16745e3,0,0,0,.996,.046,"gold");i.rotation.x=.62,i.rotation.y=(n?1:-1)*1.06}return jt(e,0,0,.979,.69,16755988),jt(e,0,0,1.039,.543,16766760),Ht(e),Ue(t,0,0,-.56,4.6,16761432,.94),t}var gd=[16533858,16747310,16768547,5959060,4053758,4553454,11888637],zl=s=>document.getElementById("hand"+s),Vl=class{constructor(t){this.w=t.world;let e=this.w.scene;this.s=t,this.players=[pe(e),pe(e,!0)],this.clouds=[gs(e),gs(e)],this.ball=O_(e),this.ref=en(e),this.balloons=[vo(16758569),vo(16731245),vo(5095423)],this.balloons.forEach(n=>e.add(n)),this.target=it(e),de(this.target,16754201,0,0,0,1.03,.087,"gold"),de(this.target,16777164,0,0,.047,1.02,.038,"flat");for(let n=0;n<8;n++){let i=n*Yt/8;jt(this.target,Math.sin(i),Math.cos(i),.083,.161,16765733)}this.targetGlow=Ue(this.target,0,0,-.15,2.63,16769157,.74),this.trail=Array.from({length:14},(n,i)=>jt(e,0,0,0,.2,gd[i%7],"flat")),this.medals=gd.map(n=>{let i=it(e),r=jt(i,0,0,0,1,n),o=Ue(i,0,0,-.2,3.11,16762166,.694);return{g:i,b:r,halo:o}}),this.owner=0,this.flying=!1,this.queued=!1,this.wait=0,this.bounce=[0,0],this.ct=0,this.ringPulse=0,this.resize(),this.step(0)}resize(){let{w:t,h:e,ratio:n}=this.w;this.port=n<.92,this.x=t*(this.port?.275:.29),this.scale=Math.min(t*.14,e*.121),this.r=Math.min(t*.068,e*.059),this.py=-e*(this.port?.16:.212),this.baseline=this.py+this.scale*1.55,this.width=this.x-this.scale*1.08,this.players.forEach((i,r)=>{i.root.scale.setScalar(this.scale),i.root.rotation.y=r?-.42:.42}),this.clouds.forEach(i=>i.scale.setScalar(Math.min(t*.166,e*.201))),this.ref.root.scale.setScalar(Math.min(t*.1,e*.096))}get hint(){if(this.flying)return null;let t=zl(this.owner)?.getBoundingClientRect();return{px:t?t.x+t.width*.52:innerWidth*(this.owner?.79:.21),py:t?t.top+6:innerHeight*.89}}indicate(){for(let t=0;t<2;t++){let e=zl(t);if(!e)continue;let n=(this.flying?1-this.owner:this.owner)===t;e.classList.toggle("active",n&&!this.s.ending),e.classList.toggle("queued",n&&this.queued),e.setAttribute("aria-pressed",String(n))}}key(t,e){if(e)return;let n=t==="Enter"||t==="Space"?this.flying?1-this.owner:this.owner:Number(["ArrowRight","ArrowDown","KeyD","KeyL"].includes(t));this.tap(n)}down(t){this.tap(t.x<.5?0:1)}tap(t){if(!this.s.ending){if(this.bounce[t]=.722,this.flying){t!==this.owner&&!this.queued&&this.ct>.13&&(this.queued=!0,this.indicate(),Ft.effect("tap",.64));return}t===this.owner?this.send():(this.s.fx.ring(...this.buttonPos(this.owner),60,"#fffbd8"),this.s.prompt(),Ft.effect("tap",.37))}}buttonPos(t){let e=zl(t).getBoundingClientRect();return[e.x+e.width*.5,e.y+e.height*.5]}send(){this.flying=!0,this.queued=!1,this.bounce[this.owner]=1,this.wait=0,this.ct=0,this.struck=!1,this.duration=1.385-this.s.score*.035,this.s.hideHelp(),Ft.effect("boing"),this.indicate();let t=this.w.point(this.ball);this.s.fx.burst(t.px,t.py,12,"gold")}get high(){return this.w.h*[.226,.28,.16,.207,.245,.122,.253][Math.floor(this.s.score/2)%7]}arc(t,e){let n=this.owner===0?-1:1;e.position.set(n*this.width*(1-2*t),wn(this.baseline,this.high,4*t*(1-t)),.65+.92*Math.sin(t*Ut))}step(t){let{s:e,w:n,scale:i}=this,r=e.t;!this.ready&&zl(0)&&(this.ready=!0,this.indicate());let o=e.ending,a=He(e.finishTime/1.14);if(this.ringPulse=Math.max(0,this.ringPulse-t*2.12),this.balloons.forEach((c,h)=>{c.visible=!this.port||h===1,c.position.set(([-.433,.432,.356][h]+.013*Math.sin(r*.42+h))*n.w,[.147,.216,.106][h]*n.h+.26*Math.cos(r*.64+h),-3.42),c.scale.setScalar(Math.min(n.w,n.h)*(h===2?.037:.065)),c.rotation.z=.117*Math.sin(.467*r+h)}),this.flying){if(this.ct+=t/this.duration,this.ct>=.5&&!this.struck){this.struck=!0,this.ringPulse=1;let c=n.point(this.target);e.fx.ring(c.px,c.py,78,"#fff4ae"),e.fx.burst(c.px,c.py,15,"rainbow"),Ft.effect("bell",.69)}this.ct>=1&&(this.flying=!1,this.owner=1-this.owner,this.bounce[this.owner]=.79,this.wait=0,e.collect(n.point(this.ball),"pop"),this.queued&&!e.ending&&this.send(),this.indicate())}!this.flying&&!e.ending&&(this.wait+=t,this.wait>6.1&&this.wait-t<=6.1&&(e.prompt(),Ft.say("waitball",75))),this.players.forEach((c,h)=>{let u=h?1:-1,d=this.bounce[h]=Math.max(0,this.bounce[h]-t*1.57),p=.085*Math.cos(2.6*r+h),g=Math.sin(Ut*d),x=!this.flying&&this.owner===h,m=wn(this.x,i*.668,a),f=i*(.44*g+a+Math.sin(a*Ut)*1.23);c.root.position.set(u*m,this.py+f+p,0),c.root.rotation.y=-u*(.46+.13*Math.cos(r)+.353*a),c.pose(r,{joy:a,tilt:-u*g*.55,wave:this.queued&&this.owner!==h?1:0,look:-u*.237});let S=c.arms[1-h];S.rotation.z=-u*(1.133+.26*Number(x)+g*1.14+1.185*a),S.rotation.x=-.25,c.head.rotation.x=-.14-(this.flying?Math.sin(this.ct*Ut)*.32:0);let v=this.clouds[h];v.position.set(u*this.x,this.py-.49*i+p-i*.24,-.76),v.rotation.z=.029*Math.cos(2*r+h)});let l=this.ball;e.ending?l.position.set(wn(this.width,0,a),wn(this.baseline,n.h*.245,a),1.48):(this.arc(this.flying?this.ct:0,l),this.flying||(l.position.y+=.081*Math.sin(r*3.6)+i*.225*this.bounce[this.owner])),l.rotation.x=.125*Math.cos(3*r),l.rotation.z=this.flying?this.ct*Yt*(this.owner?1:-1):.14*Math.sin(r*3.1),l.scale.setScalar(this.r*(1+this.ringPulse*.217+a*.21)),this.target.visible=!e.ending,this.target.position.set(0,this.high,-.718),this.target.scale.setScalar(this.r*(1.67+this.ringPulse*.31+.059*Math.sin(r*2))),this.target.rotation.z=r*.48,this.targetGlow.material.opacity=.44+this.ringPulse*.552,this.ref.root.position.set(Math.sin(.814*r)*i*1.122,-n.h*.185+.104*Math.cos(r*3.2)+this.ringPulse*.313,1.16),this.ref.root.visible=!e.ending||a<.5,this.ref.pose(r),this.medals.forEach(({g:c,b:h,halo:u},d)=>{let p=e.score>=2*(d+1);c.visible=p&&!o;let g=Math.min(n.w*.057,n.h*.086);c.position.set(g*(d-3),-n.h*.289+Math.cos(r*3+d)*.036,-.491),c.scale.setScalar(g*.407),c.rotation.z=.132*Math.sin(r*2+d)});for(let[c,h]of this.trail.entries()){let u=this.ct-(c+1)*.024;h.visible=!Ne&&this.flying&&u>0&&u<=1,h.visible&&(this.arc(u,h),h.scale.setScalar(this.r*(.395-.017*c)),h.position.z-=.235,h.rotation.z=r*2+c)}}};function cr(s,t,e,n,i,r=!1){let o=Je(r?"fruit-bonus":"fruit",()=>{let a=it();Jn(a,r?16760086:16063289,0,0,0,.792,.858,.744,(l,c,h)=>[l*(1+c*.416),c,h*(1+c*.416)],"candy",30);for(let l=0;l<5;l++){let c=Yt*l/5+.42,h=it(a,0,.835,0);h.rotation.y=c,vt(q(h,l%2?3913790:7460662,0,-.067,.271,.194,.085,.384,"soft",12),.329,0,0)}vt(ie(a,2332458,.072,.94,0,.062,.069,.349,"soft",8),0,0,-.509);for(let l=0;l<4;l++){let c=.503-l*.34,h=Math.sqrt(1-c*c)*(1+.416*c),u=12-l;for(let d=0;d<u;d++){let p=d*Yt/u+l*.29,g=q(a,16772248,.793*h*Math.sin(p),c*.858,.747*h*Math.cos(p),.031,.059,.031,"soft",7);g.rotation.order="YXZ",vt(g,.34-c,p,.02*Math.cos(p))}}return r&&jt(a,0,.021,.78,.41,16773515,"flat"),Ht(a)});return De(s,o,t,e,n,i)}function B_(s){let t=it(s),e=it(t);ie(e,9125146,0,0,0,.897,.626,.729),ie(e,4397109,0,.37,0,.865,.879,.025);for(let r=0;r<6;r++){let o=de(e,r%2?14185763:12080664,0,-.313+r*.127,0,.661+r*.047,.064,"soft",32);o.rotation.x=Ut/2}for(let r=0;r<23;r++){let o=Yt*r/23,a=it(e);a.rotation.y=o,vt(q(a,15569203,0,-.013,.801,.042,.403,.046,"soft",10),.339)}vt(de(e,16762731,0,.348,0,.907,.091),Ut/2),vt(de(e,14975272,0,-.334,0,.668,.068),Ut/2),vt(de(e,10834471,0,.314,-.177,.866,.066,"soft",28,0,Ut),0,.08);for(let r=0;r<25;r++){let o=Yt*r/25;vt(be(e,r%2?16774106:15610180,Math.sin(o)*.906,.338,Math.cos(o)*.906,.238,.173,.19,.023),.12,o)}let n=it(e,0,-.014,.853);q(n,10173977,0,0,0,.302,.302,.055),jt(n,0,0,.07,.27),Ht(e),e.scale.set(1.09,1,.702);let i=[];for(let r=0;r<7;r++){let o=Yt*r/7,a=cr(t,.672*Math.cos(o),.4,.285*Math.sin(o),.218);a.rotation.z=-Math.cos(o)*.49,i.push(a)}return{g:t,berries:i}}function Vh(s,t,e,n,i,r=16776177){let o=Je("flower"+r,()=>{let a=it();q(a,16756504,0,0,0,.303,.292,.219,"soft",10);for(let l=0;l<7;l++){let c=Yt*l/7;vt(q(a,r,.385*Math.cos(c),.385*Math.sin(c),-.045,.312,.154,.15,"soft",8),0,0,c)}return Ht(a)});return De(s,o,t,e,n,i)}var Hl=class{constructor(t){this.s=t,this.world=t.world;let e=this.world.scene;this.heroes=it(e),this.children=[pe(this.heroes),pe(this.heroes,!0)],this.children.forEach((n,i)=>{n.root.position.set((i?1:-1)*1.38,-.121,-.37),n.root.rotation.y=i?-.32:.32}),this.bag=B_(this.heroes),this.bag.g.position.set(0,-.164,.142),this.bag.g.rotation.x=.166,this.shade=Bi(e,0,0,-1,2.37,.279,.4),this.bean=en(e),this.fruits=Array.from({length:5},(n,i)=>{let r=it(e),o=cr(r,0,0,0,1),a=cr(r,0,0,0,1,!0),l=Ue(r,0,0,-.65,3.77,16770385,.83);return{g:r,berry:o,gold:a,aura:l}}),this.flowers=[];for(let n=0;n<14;n++){let i=Vh(e,0,0,-2,Tt(.18,.44),ln([16746670,16777215,16770887]));this.flowers.push({f:i,x:Tt(-.52,.52),y:Tt(-.39,-.21)})}this.petal=Array.from({length:19},()=>({x:Math.random(),y:Math.random(),v:Tt(.031,.072),p:Tt(0,Yt)})),t.fx.world=(n,i)=>this.petals(n,i),this.count=0,this.miss=0,this.x=0,this.target=0,this.v=0,this.joy=0,this.order=mi([-.75,-.5,.28,.85,.03,-.7,.76]),this.resize(),this.fruits.forEach((n,i)=>this.spawn(n,[.609,.287,.06,-.29,-.61][i])),this.update(0)}resize(){let t=this.world;this.base=wt(t.w/12.56,.61,1.12),this.span=Math.max(1.6,t.w*.5-1.8*this.base),this.y0=-.307*t.h,this.catchLine=this.y0+.312*this.base,this.heroes.scale.setScalar(this.base),this.shade.scale.set(4.27*this.base,.494*this.base,1),this.flowers.forEach(({f:e,x:n,y:i})=>{e.position.set(t.w*n,t.h*i,-2.8)}),this.r=wt(Math.min(t.w,t.h)*.057,.479,.75)}spawn(t,e){let n=this.count++;t.g.visible=!0,t.caught=!1,t.pos=e,t.lane=n===0?-.31:n===1?.65:this.order[n%this.order.length],t.v=Tt(.245,.284),t.offset=Tt(0,Yt),t.bonus=n%6===5,t.berry.visible=!t.bonus,t.aura.visible=t.gold.visible=t.bonus,t.g.scale.setScalar(this.r)}get next(){return this.fruits.filter(t=>!t.caught&&t.pos<=1.06).sort((t,e)=>e.pos-t.pos)[0]}get hint(){let t=this.next;return t?this.world.point(t.g):null}down(t){let[e,n]=this.world.xy(t.x,t.y);this.target=wt(e/this.span,-1,1);for(let i of this.fruits)if(!(i.pos>1||i.caught)&&Math.hypot(i.g.position.x-e,i.g.position.y-n)<this.r*1.68){this.target=i.lane,this.s.fx.ring(t.px,t.py,38);break}}move(t){t.down&&(this.target=wt((t.x-.5)*this.world.w/this.span,-1,1))}key(t){(t==="Space"||t==="Enter")&&(this.target=this.next?.lane??this.x)}petals(t,e){for(let n of this.petal){let i=(n.y+e*n.v)%1*innerHeight,r=(n.x+.09*Math.sin(n.p+e*.77))*innerWidth;t.save(),t.translate(r,i),t.rotate(e+n.p),t.globalAlpha=.72,t.fillStyle=n.p<2?"#ffafc5":"#fffdfa",t.beginPath(),t.ellipse(0,0,6.5,2.23+Math.cos(e+n.p)*1.3,0,0,Yt),t.fill(),t.restore()}}step(t){this.update(t)}update(t){let{s:e,world:n}=this,i=e.t,r=e.dtLive?t:0;this.joy=Math.max(0,this.joy-2.4*t),e.keyX&&(this.target=wt(this.target+e.keyX*r*1.81,-1,1)),e.ending&&(this.target=0);let o=this.x;this.x=an(this.x,this.target,9.8,t),this.v=an(this.v,(this.x-o)/(t||1),8,t);let a=wt(Math.abs(this.v)*2,0,1);this.heroes.position.set(this.x*this.span,this.y0+.025*Math.sin(i*4.2),0),this.shade.position.set(this.heroes.position.x,this.y0-.741*this.base,-1);for(let l of this.children)l.pose(i,{run:a,reach:.39,look:wt(this.v*.25,-.7,.7),tilt:-this.v*.27,joy:e.ending?1:this.joy*.79});this.bag.g.rotation.z=wt(-this.v*.051,-.2,.2),this.bag.g.position.y=-.164+.096*this.joy,this.bag.berries.forEach((l,c)=>{l.visible=c<Math.ceil(e.score/e.target*7)}),this.bean.root.scale.setScalar(.826*this.base),this.bean.root.position.set(Math.sin(i*.65)*n.w*.26,.325*n.h+.136*Math.cos(i*1.67),-1.94),this.bean.pose(i);for(let l of this.fruits){if(l.pos+=r*l.v,l.pos>1.23){let d=Math.min(...this.fruits.map(p=>p.pos));this.spawn(l,Math.min(-.031,d-Tt(.225,.375)))}if(l.caught||l.pos<-.25||e.ending){l.g.visible=!1;continue}l.g.visible=!0;let c=l.lane*this.span+.206*Math.sin(l.offset+i*1.54),h=.604*n.h-(.604*n.h-this.catchLine)*l.pos;l.g.position.set(c,h,1.36),l.g.scale.setScalar(this.r*(l.bonus?1.126:1)),l.g.rotation.y=.42*Math.cos(l.offset+i*2),l.g.rotation.z=.287*Math.sin(l.offset+i*3);let u=Math.abs(this.heroes.position.x-c)<1.054*this.base+this.r*.83+Math.min(1.09,this.miss*.3);if(!(!r||l.pos<.94)){if(l.pos<1.075&&u)l.caught=!0,l.g.visible=!1,this.joy=1,this.miss=0,l.bonus&&e.cheer("\uD669\uAE08 \uB538\uAE30! +2"),e.collect(n.point(l.g),l.bonus?"twinkle":"pop",l.bonus?2:1);else if(l.pos>1.081){l.caught=!0,this.miss++;let d=n.point(l.g);e.fx.burst(d.px,d.py,9,"bubble"),this.miss>1&&e.prompt()}}}}};var k_=()=>ld(`
 varying vec3 v;
 void main(){ v=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,`varying vec3 v;
 void main(){
   vec3 n=normalize(v);
   float ndv=abs(n.z);
   float rim=pow(1.-ndv,1.42);
   float glow=pow(max(0.,dot(n,normalize(vec3(-.54,.68,.55)))),155.);
   float streak=pow(max(0.,dot(n,normalize(vec3(.56,-.74,.41)))),70.);
   vec3 prism=.56+.39*cos(5.*n.x+6.*n.y+ndv*11.+vec3(.4,2.15,4.55));
   vec3 base=mix(vec3(.63,.92,1.),prism,.36+.19*rim);
   vec3 outColor=mix(base,vec3(1.),glow+.6*streak+smoothstep(.7,1.,rim));
   gl_FragColor=vec4(outColor,.049+rim*.94+.41*glow+.39*streak);
 }`,{});function xd(s,t,e=!1){let n=it(s,0,0,0,t);q(n,k_(),0,0,0,1,1,1,"soft",36);let i=it(n);return de(i,e?10808063:12516095,0,0,0,.995,.011,"flat",52),de(i,16777215,0,0,.409,.903,.026,"flat",18,1.92,.51),de(i,16776144,0,0,.439,.891,.013,"flat",16,5.09,.72),vt(q(i,16777215,-.59,.474,.676,.131,.058,.035,"flat",14),-.37,-.81,.77),q(i,16777215,-.687,.306,.682,.055,.054,.015,"flat",9),q(i,16777215,.682,-.469,.561,.037,.035,.013,"flat",9),Ht(i),n}function Mo(s,t=0){let e=Je("sea-"+t,()=>{let n=it(),i=[16745514,16737692,2673819,16570401][t];if(t===1){q(n,i,0,.106,0,.507,.452,.505,"candy",22);for(let r=0;r<8;r++){let o=r*Yt/8;vt(q(n,i,Math.cos(o)*.346,-.264,Math.sin(o)*.346,.208,.176,.157),0,-o,.41)}vt(jt(n,.29,.432,.271,.145),0,.42,-.23)}else if(t===2){q(n,1278828,-.178,-.021,-.104,.504,.412,.472,"candy"),q(n,16773002,-.083,-.16,-.064,.444,.231,.396);for(let r of[-1,1])vt(q(n,i,r*.413,-.211,.211,.278,.119,.13),0,-.1,r*.224),q(n,i,r*.28,-.211,-.43,.187,.105,.15);q(n,i,.1,.097,.381,.371,.322,.282);for(let r=0;r<4;r++)q(n,9694606,-.319+r*.14,.355-Math.abs(r-1.8)*.029,-.069,.11,.038,.158)}else{let r=it(n),o=t===0;if(q(r,i,0,0,0,.526,.393,.369,"candy",22),o)q(r,16774890,-.19,0,.001,.115,.387,.365),q(r,16774890,.17,0,0,.118,.393,.361);else for(let a of[-1,1])q(r,2395639,a*.192,0,0,.067,.382,.367);for(let a of[-1,1])vt(q(r,i,-.527,.111*a,0,.25,.131,.101),0,0,-a*.54),vt(q(r,o?16739357:3511290,-.056,.336*a,0,.183,.145,.088),0,0,.25),vt(q(r,o?16737306:2325742,-.105,-.086,.358*a,.165,.105,.058),0,-.2*a,.25);gi(r,.272,.047,.3,.089,1.11,.27),gi(r,.272,.047,-.3,.089,1.11,Math.PI-.27),q(r,16755845,.283,-.102,.296,.07,.039,.033);for(let a of[-1,1])An(r,5841717,[[.364,-.045,.248*a],[.416,-.083,.215*a],[.47,-.042,.177*a]],.019);r.rotation.y=-.157}if(t===1||t===2){let r=t===1,o=r?0:.1,a=r?.065:.085,l=r?.488:.64;for(let c of[-1,1]){let h=o+c*(r?.21:.138);gi(n,h,a,l,r?.072:.05,1.09,c*.22),q(n,r?16337507:16752021,o+c*(r?.288:.195),a-.092,l-.044,.067,.036,.022)}xi(n,(c,h)=>l+.032-(c-o)**2,a-.035,r?.096:.073,!1)}return Ht(n)});return(t===0||t===3)&&(e.rotation.y=Math.random()<.5?Ut-.29:.12),s&&s.add(e),e}var Gl=class{constructor(t){this.s=t,this.w=t.world;let e=this.w.scene;this.players=[pe(e),pe(e,!0)],this.players.forEach(n=>{let i=xd(n.head,.784,!0);i.position.y=.008;let r=de(n.head,16368460,0,-.528,.04,.565,.048,"gold");r.rotation.x=Ut/2}),this.floaters=[],this.joy=0,this.selected=0,this.kbd=!1,this.pool=mi(Array.from({length:16},(n,i)=>i%4)),this.size=0,this.cursor=de(e,16770912,0,0,1,.99,.041,"flat");for(let n=0;n<5;n++){let i=it(e),r={i:n,g:i,bubble:xd(i,1),models:[0,1,2,3].map(o=>Mo(i,o)),phase:0};r.models[0].rotation.y=n%2?0:Ut,this.spawn(r,n===4?.85:0),this.floaters.push(r)}this.dust=Array.from({length:70},()=>({x:Math.random(),y:Math.random(),z:Tt(.04,.12),r:Tt(1.1,7.5)})),this.s.fx.world=(n,i)=>this.paint(n,i),this.resize(),this.step(0)}spawn(t,e=0){t.flee=0,t.pop=!1,t.wait=e;let n=this.pool[this.size++%this.pool.length];for(let i=0;i<4;i++)t.models[i].visible=i===n;t.animal=t.models[n],t.animal.position.set(0,0,0),t.animal.rotation.y=n===0||n===3?t.i%2===0?.07:Math.PI-.07:0,t.animal.scale.setScalar(1.084),t.bubble.visible=!0,t.phase=Tt(0,Yt),t.g.visible=!e,t.tt=Tt(0,2),t.tau=Tt(.8,1.1),t.scale=e?0:1}resize(){let t=this.w,e=t.ratio<.98;this.r=wt(Math.min(t.w,t.h)*.108,.655,1.11),this.r=Math.min(this.r,t.h*.114),this.hScale=e?.57:.93,this.slots=e?[[.27,.225],[.73,.314],[.26,.508],[.746,.584],[.43,.717]]:[[.186,.393],[.362,.596],[.5,.313],[.665,.537],[.819,.307]],this.players.forEach((n,i)=>{let r=i?1:-1;n.root.scale.setScalar(this.hScale),n.root.rotation.z=-r*.43,n.root.rotation.y=-r*.42})}get focus(){let t=this.floaters.filter(e=>!e.pop&&e.g.visible&&e.scale>.48);return t.find(e=>e.i===this.selected)||t[0]}get hint(){return this.focus?this.w.point(this.focus.g):null}burst(t){if(!t||t.pop||!t.g.visible)return;t.pop=!0,t.bubble.visible=!1,t.flee=0,this.joy=1;let e=this.w.point(t.g);this.s.fx.burst(e.px,e.py,12,"rainbow"),this.s.collect(e,"pop")}down(t){this.kbd=!1;let[e,n]=this.w.xy(t.x,t.y),i=this.floaters.filter(r=>r.g.visible&&!r.pop).map(r=>({o:r,d:Math.hypot(r.g.position.x-e,r.g.position.y-n)})).sort((r,o)=>r.d-o.d)[0];i&&i.d<this.r*1.22?this.burst(i.o):this.s.fx.ring(t.px,t.py,36,"#94ffff")}move(t){t.down&&this.down(t)}key(t){if(this.kbd=!0,t==="Space"||t==="Enter")this.burst(this.focus);else{let e=this.floaters.filter(i=>i.g.visible&&!i.pop),n=t==="ArrowLeft"||t==="ArrowUp"||t==="KeyA"||t==="KeyW"?-1:1;e.length&&(this.selected=e[(e.indexOf(this.focus)+e.length+n)%e.length].i)}}paint(t,e){t.save();for(let n of this.dust){let i=(n.x+Math.sin(e+n.y*23)*.016)*innerWidth,r=(1-(n.y+e*n.z)%1)*innerHeight;t.strokeStyle="#ffffff63",t.fillStyle="#d9ffff41",t.beginPath(),t.arc(i,r,n.r,0,Yt),t.fill(),t.stroke()}t.restore()}step(t){let{s:e,w:n}=this,i=e.t;this.joy=Math.max(0,this.joy-t*1.48),this.players.forEach((o,a)=>{let l=a?1:-1;o.root.position.set(l*(n.w*(n.ratio<.98?.325:.388)+.08*Math.sin(i*1.31+a)),-.326*n.h+Math.sin(i*2.008+a)*.128,1),o.pose(i,{swim:1,look:-l*.26,joy:e.ending?.61:this.joy*.36})});for(let o of this.floaters){let[a,l]=this.slots[o.i];if(o.wait>0){o.wait-=t;continue}o.g.visible=!0,o.scale=Math.min(1,o.scale+t*3.4),o.g.scale.setScalar(this.r*He(o.scale)),o.tt+=t*o.tau;let c=Math.sin(o.tt*1.03+o.phase);if(o.g.position.set((a-.5)*n.w+c*this.r*.49,(.5-l)*n.h+this.r*.35*Math.cos(o.tt*1.324+o.phase),0),o.g.rotation.z=.122*c,o.animal.rotation.z=.14*Math.sin(3*i+o.phase),o.pop){o.flee+=t;let h=He(o.flee/1.15),u=a>.5?1:-1;o.animal.position.set(u*h*n.w*.79/this.r,h*(n.h*.55/this.r)+Math.sin(o.flee*7)*.45,1.4),o.animal.rotation.y=o.animal===o.models[0]||o.animal===o.models[3]?u>0?.4:Ut-.25:.4*u,o.animal.scale.setScalar(1.17+.332*Math.sin(o.flee*4)),o.flee>1.19&&!e.ending&&this.spawn(o,.27)}}let r=this.focus;this.cursor.visible=!!r&&this.kbd&&!e.ending,this.cursor.visible&&(this.cursor.position.copy(r.g.position),this.cursor.scale.setScalar(this.r*1.1))}};function z_(s){let t=it(s.head,0,.621,0,.88);ie(t,16775920,0,0,0,.533,.518,.256);for(let e=0;e<6;e++){let n=e*Yt/6;q(t,16777215,.361*Math.cos(n),.18,.331*Math.sin(n),.33,.321,.35)}q(t,16777215,0,.21,0,.504,.392,.463),Ht(t)}function V_(s){let t=it(s);ie(t,8926752,0,-.293,0,.538,.366,.586,"soft",16);for(let e=0;e<16;e++){let n=e*Yt/16;vt(q(t,e%2?16744622:16755650,.426*Math.cos(n),-.301,.426*Math.sin(n),.102,.322,.113),.234*Math.sin(n),0,-.234*Math.cos(n))}for(let e=0;e<3;e++)q(t,e%2?16767466:16774135,0,.035+.175*e,0,.568-.109*e,.217,.568-.109*e);return cr(t,0,.688,0,.259),Ht(t)}function H_(s,t){let e;if(t===0)e=cr(s,0,0,0,.571);else if(t===1){e=it(s),jt(e,0,0,0,.614,16759830),ar(e,-.128,.05,.132,.077),ar(e,.128,.05,.132,.077);let n=de(e,9973787,0,-.034,.141,.064,.015,"matte",12,Ut,Ut);Ht(e)}else t===2?(e=en(s).root,e.scale.setScalar(.762)):t===3?(e=Mo(s,1),e.scale.setScalar(.914)):t===4?(e=V_(s),e.scale.setScalar(.691),e.rotation.x=.182):t===5?(e=Mo(s,0),e.scale.setScalar(.764),e.rotation.y=0):(e=Mo(s,2),e.scale.setScalar(.909),e.rotation.y=.293);return e}function G_(){return Je("card-tile",()=>{let s=it();be(s,12081702,0,0,0,1.4,1.56,.193,.094),be(s,16756043,0,0,.041,1.36,1.516,.182,.091),be(s,16774863,0,0,.075,1.251,1.41,.158,.072),be(s,15888734,0,0,.104,1.177,1.33,.142,.067);for(let t of[-1,1])for(let e of[-1,1])q(s,16777174,.459*t,.519*e,.198,.043,.043,.026,"soft",9);return jt(s,0,-.005,.209,.46,16768087),be(s,16764791,0,0,-.04,1.351,1.513,.201,.095),be(s,16775649,0,0,-.092,1.214,1.376,.146,.061),Ht(s)})}var Wl=class{constructor(t){this.s=t,this.w=t.world;let e=this.w.scene;this.rack=it(e),this.stage=0,this.players=[pe(e),pe(e,!0)];for(let n of this.players)z_(n);this.errors=0,this.joy=0,this.pile=mi([0,1,2,3,4,5,6]),this.chosen=-1,this.cursor=it(e);for(let n of[-1,1])for(let i of[-1,1]){let r=jt(this.cursor,n*.66,i*.738,0,.129,1288427,"candy");r.rotation.z=n*i*.337}Ht(this.cursor),this.turn(0),this.step(0)}turn(t){this.rack.clear(),this.stage=t,this.matched=0,this.previous=null,this.pair=null,this.peek=0,this.wait=0,this.advance=0,this.switchTime=0,this.reveal=t===0?1.8:2.25;let e=this.pile.slice(t===0?0:3,t===0?3:7),n=mi([...e,...e]);n.every((i,r)=>r%2===1||i===n[r+1])&&([n[0],n[2]]=[n[2],n[0]]),this.cards=n.map((i,r)=>{let o=it(this.rack),a=it(o);De(a,G_());let l=it(a,0,0,-.211);l.rotation.y=Ut;let c=H_(l,i),h=Bi(o,0,-.133,-.684,1.032,1.071,.32),u=Ue(o,0,0,-.49,3.734,16769073,.98);return{type:i,i:r,obj:o,flip:a,toy:c,front:l,backLight:u,turn:1,match:!1,phase:0,open:!1,wrong:0}}),this.chosen=-1,this.resize()}resize(){let{w:t}=this,e=t.ratio<1;this.cols=e?2:this.cards.length/2,this.rows=this.cards.length/this.cols;let n=e?.932:t.ratio<1.3?.743:.66;this.k=Math.min(t.w*n/(this.cols*1.652),t.h*(e?.54:.63)/(this.rows*1.773)),this.cards.forEach((i,r)=>{let o=(r%this.cols-(this.cols-1)/2)*1.652*this.k,a=((this.rows-1)*.5-Math.floor(r/this.cols))*1.776*this.k;i.obj.position.set(o,a+(e?.06*t.h:.094),0)}),this.players.forEach((i,r)=>{let o=r?1:-1,a=e?Math.min(.574,t.h*.042):wt(t.w*.066,.62,1.25);i.root.scale.setScalar(a),i.root.position.set(o*(e?t.w*.366:t.w*.406),t.h*(e?-.38:-.173),-.92),this.players[r].root.rotation.y=-o*.27})}get suggestion(){let t=this.previous;return this.cards.find(e=>!e.open&&!e.match&&(!t||t.type===e.type))}get hint(){return!this.reveal&&this.suggestion&&!this.wait?this.w.point(this.suggestion.obj):null}select(t){!t||this.advance||this.wait||t.open||t.match||this.s.ending||(this.reveal=0,this.s.hideHelp(),t.open=!0,Ft.effect("flip"),this.previous?(this.pair=t,this.wait=this.previous.type===t.type?.471:.977):this.previous=t)}down(t){let[e,n]=this.w.xy(t.x,t.y);this.chosen=-1;let i=this.cards.find(r=>Math.abs(r.obj.position.x-e)<.825*this.k&&Math.abs(r.obj.position.y-n)<.908*this.k);this.select(i)}key(t,e){if(!e)if(this.chosen<0&&(this.chosen=this.cards.findIndex(n=>!n.match)),t==="Space"||t==="Enter")this.select(this.cards[this.chosen]);else{let n=t==="ArrowLeft"||t==="KeyA"?-1:t==="ArrowRight"||t==="KeyD"?1:t==="ArrowUp"||t==="KeyW"?-this.cols:this.cols;this.chosen=(this.cards.length+this.chosen+n)%this.cards.length}}check(){let{previous:t,pair:e,s:n}=this;if(t.type===e.type){t.match=e.match=!0,this.matched++,this.joy=1,this.errors=0;let i=this.w.point(t.obj);n.fx.burst(i.px,i.py,19,"rainbow"),n.collect(this.w.point(e.obj)),this.matched===3&&this.stage===0&&(this.advance=1.14,n.cheer("\uC774\uBC88\uC5D0\uB294 \uB124 \uC30D!"))}else t.open=e.open=!1,t.wrong=e.wrong=.5,this.errors++,this.errors>=3&&(this.reveal=2.15,this.errors=0);this.previous=this.pair=null}step(t){let{s:e}=this,n=e.t;this.reveal=Math.max(0,this.reveal-t),this.wait>0&&(this.wait-=t)<=0&&(this.wait=0,this.check()),this.advance>0&&(this.advance-=t)<=0&&this.turn(1),this.joy=Math.max(0,this.joy-t*1.36),this.players.forEach((r,o)=>{r.pose(n,{wave:e.started?0:.79,joy:e.ending?1:this.joy,look:o?-.32:.32})});for(let r of this.cards){let o=r.open||r.match||this.reveal>0;r.turn=wt(r.turn+(o?1:-1)*4.3*t,0,1),r.flip.rotation.y=He(r.turn)*Ut,r.flip.position.z=Math.sin(r.turn*Ut)*.41,r.front.visible=r.turn>.505,r.wrong=Math.max(0,r.wrong-t),r.obj.rotation.z=.115*Math.sin(r.wrong*28)*r.wrong,r.match&&(r.phase=Math.min(1,r.phase+t*2.7));let a=Math.sin(r.phase*Ut);r.toy.rotation.z=Math.cos(n*2+r.i)*.068,r.obj.scale.setScalar(this.k*(1+.076*a-.071*r.phase)),r.backLight.visible=!!r.match||this.errors>=2&&r===this.suggestion}let i=this.cards[this.chosen];this.cursor.visible=!!i,i&&(this.cursor.position.copy(i.obj.position),this.cursor.position.z=1.6,this.cursor.scale.setScalar(this.k))}};var bo=3788436,Xl=16772254,ql=16571203;function W_(s){let t=it(s),e=it(t),n=it(e),i=it(e,.91,.56,.046),r=it(e,-.868,-.013,0);q(n,bo,0,0,0,1.142,.644,.657,"soft",28),q(n,Xl,.098,-.131,0,1.056,.548,.615,"soft",26),vt(q(n,bo,.968,.434,-.04,.481,.886,.398),0,0,-.65),vt(q(n,Xl,1.19,.533,.087,.314,.793,.29),0,0,-.61);for(let c=0;c<7;c++)for(let h of[-1,1]){let u=(c-3)*.224,d=c%2?.214:.065,p=.658*Math.sqrt(1-(u/1.142)**2-(d/.648)**2);vt(q(n,ql,u,d,h*p,.089,.084,.017,"soft",10),-.16*h,.67*u*h)}for(let c=0;c<3;c++){let h=.76+c*.146;q(n,ql,h,.428+c*.142,.324,.057,.058,.035)}Ht(n);let o=it(i,.571,.599,.008);o.rotation.y=-.216,q(o,bo,0,0,0,.671,.56,.548,"soft",32),q(o,Xl,.292,-.21,.031,.594,.364,.478,"soft",28),q(o,5103006,.406,.005,.06,.539,.311,.507,"soft",30);for(let c of[-1,1]){let h=c===1?-.09:Ut-.09;gi(o,-.114,.071,.53*c,.139,1.07,h),vt(q(o,16750224,-.294,-.099,.474*c,.119,.06,.034),.119,-.36*c),vt(q(o,1410416,.787,.15,.06+c*.284,.058,.058,.04),-.546,.824*c),q(o,ql,-.448,.225,c*.311,.076,.071,.044);let u=it(o,.533,-.116,.066+.425*c);u.rotation.y=c===1?.296:Ut-.296,xi(u,(d,p)=>.015-.62*d*d-.15*p*p,0,.207,!1)}for(let c=0;c<4;c++){let h=.39+.323*c;q(o,16760114,-.648*Math.cos(h),.551*Math.sin(h),-.047,.139,.154,.132)}Ht(o),Jn(r,bo,-.494,0,0,.941,.381,.424,(c,h,u)=>[c,h*(.78+.548*c)+.873*c**2,u*(.78+.53*c)]);for(let c=0;c<4;c++)q(r,c%2?16757803:ql,-.204-.293*c,.331+.015*Math.sin(c*2),0,.185-c*.024,.195-c*.019,.13);Ht(r);let a=[];for(let c=0;c<4;c++){let h=c%2?-1:1,u=it(t,c<2?-.676:.62,-.193,h*.43);q(u,bo,0,-.196,0,.274,.429,.234),q(u,4250267,.081,-.467,0,.357,.221,.253);for(let d=0;d<3;d++)q(u,Xl,.363-.042*Math.abs(d-1),-.482,(d-1)*.116,.09,.081,.083,"soft",10);a.push(Ht(u))}function l(c,h=0,u=1){let d=c*9.1,p=Math.sin(d);e.position.y=.079*Math.abs(p)*u,i.rotation.z=.054*Math.sin(c*4.55)+h*.035,r.rotation.z=.13*Math.sin(c*7)+h*.283,a.forEach((g,x)=>{let m=x===1||x===2?1:-1;g.rotation.z=m*p*u*.6+(x<2?-.61:.61)*h,g.position.y=-.167+.147*u*Math.max(0,m*Math.cos(d))})}return{root:t,head:o,body:e,pose:l}}function X_(s,t,e,n,i,r){let o=Je("shroom"+r,()=>{let a=it();q(a,16774354,0,.317,0,.186,.386,.188,"soft",12),q(a,r,0,.623,0,.442,.281,.44,"soft",16),q(a,16772310,0,.538,0,.44,.107,.438,"soft",12);for(let l=0;l<9;l++){let c=l*Yt/9;vt(q(a,16776175,Math.sin(c)*.365,.756,Math.cos(c)*.365,.07,.052,.053,"soft",9),-.54,c)}return q(a,16775649,0,.884,0,.117,.027,.121),Ht(a)});return De(s,o,t,e,n,i)}function q_(s,t,e,n,i){let r=Je("fern",()=>{let o=it();for(let a=0;a<7;a++){let l=a*Yt/7,c=it(o);c.rotation.y=l,vt(q(c,a%2?4435767:6865732,.308,.264,0,.54,.13,.139,"soft",10),0,0,.57+.283*Math.cos(a*2))}return Ht(o)});return De(s,r,t,e,n,i)}var Yl=class{constructor(t){this.s=t,this.w=t.world;let e=this.w.scene;this.ride=W_(e),this.players=[pe(this.ride.body,!1,!0),pe(this.ride.body,!0,!0)],this.players.forEach((n,i)=>{De(this.ride.body,n.root,i?.347:-.471,i?.435:.377,.069,.651),n.root.rotation.y=i?.778:.96}),this.mascot=en(e),this.shadow=Bi(e,0,0,-.72,2,.27,.36),this.jump=-1,this.queued=0,this.walk=0,this.decel=0,this.joy=0,this.missed=0,this.bg=Array.from({length:26},(n,i)=>{let r=i%4===0,o=r?2.2:-3.25,a=Tt(.37,1.139);return{o:i%4===1?X_(e,0,0,o,a,ln([16728647,16750419,14895477])):i%3?q_(e,0,0,o,a):Vh(e,0,0,o,a*.482,ln([16762919,16776175,16214156])),u:i/26+Tt(0,.023),front:r,y:r?Tt(.453,.49):Tt(.336,.386)}}),this.packs=0,this.all=[];for(let n=0;n<3;n++){let i={u:0,stars:[],i:n};for(let r=0;r<3;r++)i.stars.push(zh(e));this.all.push(i),this.spawn(i,.368+n*.56)}this.resize(),this.step(0)}resize(){let{w:t}=this;this.scale=Math.min(t.w*(t.ratio<.8?.102:.084),t.h*.119),this.base=wt(this.scale,.489,1.19),this.ground=-t.h*.357,this.jumpH=Math.min(this.w.h*.366,this.base*6.98),this.stepSize=Math.min(.112,1.38/t.w),this.start=t.ratio<.85?.244:.229}spawn(t,e){t.u=e,t.seen=!1,t.hit=!1,t.h=[.86,.96,.72,1.005,.88][this.packs++%5],t.stars.forEach(n=>{n.got=!1})}leap(){this.jump<0?(this.jump=0,this.queued=0,Ft.effect("boing")):this.jump>.58&&(this.queued=.39)}key(t,e){e||this.leap()}down(){this.leap()}get hint(){let t=this.all.filter(n=>!n.hit&&n.u>-.14).sort((n,i)=>n.u-i.u)[0],e=t?wt(.5+t.u*.38,.33,.725):.54;return{px:innerWidth*e,py:innerHeight*.619}}step(t){let{s:e,w:n,ride:i,base:r}=this,o=e.t,a=e.dtLive?t:0,l=this.missed>=2?.83:1,c=.282*l,h=Math.min(...this.all.filter(m=>m.u>-.23).map(m=>m.u));if(this.jump<0&&e.dtLive&&(e.keys.has("Space")||e.keys.has("ArrowUp")||e.pointers.size>0)&&h<.234&&h>-.042&&this.leap(),this.queued=Math.max(0,this.queued-a),this.jump>=0&&(this.jump+=t/1.216,this.jump>=1&&(this.jump=-1,!e.ending))){let m=n.project(tn(i.root.position.x,this.ground,0));e.fx.burst(m.px,m.py,8,"bubble"),this.queued>0&&this.leap()}this.joy=Math.max(0,this.joy-t*1.92);let u=this.jump<0?0:4*this.jump*(1-this.jump);this.walk+=a*l;let d=n.w*(this.start-.5)+Math.min(n.w*.238,e.finishTime*4),p=this.ground+u*this.jumpH;this.shadow.position.set(d,this.ground,-.75),this.shadow.scale.set(r*(4.28-u*1.5),r*.55,1),this.shadow.material.opacity=.37-.25*u,i.root.scale.setScalar(r),i.root.position.set(d,p+.844*r,0),i.root.rotation.z=this.jump>=0?Math.sin(this.jump*Yt)*.14:0,i.root.rotation.y=-.194-.45*wt(e.finishTime,0,1),i.pose(this.walk+o*.12,u,e.dtLive?1-u:.127),this.players.forEach(m=>{m.pose(o,{joy:e.ending?1:this.joy*.75,wave:u,tilt:u*.24,look:-.45})});let g=this.mascot;g.root.position.set(d-r*(1.76+.138*Math.cos(o*4)),this.ground+r*2.294+.14*Math.cos(o*3)+u*this.jumpH*.454,.105),g.root.scale.setScalar(.609*r),g.pose(o);for(let m of this.bg)m.u-=a*c*(m.front?1.2:.669),m.u<-.105&&(m.u+=1.21),m.o.position.x=(m.u-.5)*n.w,m.o.position.y=-m.y*n.h,m.o.visible=n.ratio>=1||this.bg.indexOf(m)%3===0;let x=wt(r*.41,.334,.475);for(let m of this.all){m.u-=a*c,m.u<-.446&&this.spawn(m,Math.max(...this.all.map(f=>f.u))+.554+Tt(-.028,.056)),m.u<-.19&&!m.seen&&(m.seen=!0,this.missed=m.hit?0:this.missed+1,this.missed>=1&&e.prompt());for(let f=0;f<3;f++){let S=m.stars[f],v=m.u+(f-1)*this.stepSize;if(S.root.visible=!S.got&&v+this.start<1.28&&!e.ending,!S.root.visible)continue;let _=this.jumpH*(m.h-.141*Math.abs(f-1))+1.012*r;S.root.position.set(n.w*(this.start-.5+v),this.ground+_+.09*Math.cos(o*2+f),.5),S.body.rotation.y=.61*Math.cos(o*3.12+f*.27),S.root.scale.setScalar(x);let E=v*n.w,A=E<1.558*r+.2&&E>-.954*r-.214;!a||!A||u<.031||_-p+this.ground<2.03*r+.383+Math.min(this.missed*.47,1.5)&&(S.got=m.hit=!0,S.root.visible=!1,this.joy=1,e.collect(n.point(S.root)))}}}};var Y_=[yo,Hl,Gl,Yl,Wl,kl,Bl,Vl],Rn=s=>document.getElementById(s),Z_=["\uAC74\uD638\uC57C, \uB2E4\uC2AC\uC544!","\uAC00\uC9C0\uCF69\uC774 \uC77C\uACF1 \uAC1C\uC758 \uBCC4\uC744 \uC783\uC5B4\uBC84\uB838\uB300.","\uAD6C\uB984\uACE0\uB798\uB97C \uD0C0\uACE0 \uAC19\uC774 \uCC3E\uC73C\uB7EC \uAC08\uAE4C?"],Zl=class{constructor({level:t,stage:e,ui:n,fx:i,party:r,pressed:o,story:a,win:l,finish:c,onStart:h}){this.level=t,this.stage=e,this.fx=i,this.party=r,this.ui=n,this.story=a,this.onStart=h,this.win=l,this.finish=c,this.started=!1,this.keys=o,this.ending=!1,this.t=0,this.time=0,this.finishTime=0,this.score=0,this.idle=0,this.hintTime=0,this.lastMessage=0,this.pointers=new Set,this.config=co[t],this.target=this.config.target,this.world=new Oi(e,t===0,t===2?{sky:14548991,bounce:13032447,fill:2.08}:t===6?{sky:16772863,bounce:8952570,rim:10074879}:void 0),this.scene=new(Y_[t]||yo)(this),this.world.setCast(["flight","garden","reef","jungle","memory","snow","night","team"][t],this.scene),a?(this.ui.innerHTML='<div class="corner tl">'+me("home","\uCC98\uC74C\uC73C\uB85C","home")+'</div><div class="story-words"><p id="story-line"></p>'+_e("skip","\uCD9C\uBC1C!","play","primary side")+"</div>",Ft.say("greeting",200)):this.play()}play(){this.onStart(),this.story=!1,this.idle=0,this.lastMessage=0;let{level:t,config:e}=this;this.ui.innerHTML='<div class="hud-wrap"><div class="corner tl"><div class="chip meter" id="meter">'+xn(ds(t),"goal-picture")+'<div class="progress"><div class="progress-row"><span id="goal-name">'+e.item+'</span><span><strong id="p-num">0</strong> / '+this.target+'</span></div><div class="track"><div id="fill"></div></div></div></div></div><div class="corner tr">'+me("hint","\uB180\uC774 \uBC29\uBC95","help")+me("pause","\uC7A0\uAE50 \uC26C\uAE30","pause")+'</div><div class="hud-title"><span>'+(t===7?Le("friends"):t+1)+"</span>"+e.name+"</div>"+(t===7?'<div class="pair-pads"><button id="hand0" data-action="pass-0">'+Le("star")+'\uAC74\uD638<kbd>A</kbd></button><button id="hand1" data-action="pass-1">'+Le("star")+"\uB2E4\uC2AC<kbd>L</kbd></button></div>":"")+'</div><div class="help-bubble" id="help">'+xn("bean","guide-bean")+"<span>"+e.action+'</span><span class="keys">'+e.keyboard+'</span></div><div class="cursor" id="cursor">'+Le("hand")+'</div><div id="cheer"></div>',document.body.dataset.screen="play",this.prompt(!0)}get keyX(){return Number(this.keys.has("ArrowRight")||this.keys.has("KeyD"))-Number(this.keys.has("ArrowLeft")||this.keys.has("KeyA"))}get keyY(){return Number(this.keys.has("ArrowDown")||this.keys.has("KeyS"))-Number(this.keys.has("ArrowUp")||this.keys.has("KeyW"))}get dtLive(){return this.started&&!this.ending}prompt(t=!1){this.ending||this.story||(this.hintTime=this.started?4.4:1e3,Rn("help").classList.add("show"),t&&Ft.say("hint"+(this.level+1),this.started?35:420))}hideHelp(){this.hintTime=0,Rn("help")?.classList.remove("show"),Rn("cursor")?.classList.remove("show")}cheer(t){if(this.story||this.ending||!t)return;let e=Rn("cheer");e.textContent=t,this.lastMessage=this.time,e.getAnimations().forEach(n=>n.cancel()),e.animate([{opacity:0,scale:.78},{opacity:1,scale:1.08,offset:.16},{opacity:1,scale:1,offset:.72},{opacity:0,transform:"translate(-50%,-.45em)"}],{duration:1450,easing:"ease-out"})}collect(t,e="bell",n=1){if(this.ending||this.story)return;this.idle=0,this.score=Math.min(this.score+n,this.target),this.hideHelp();let i=t?.px??innerWidth/2,r=t?.py??innerHeight/2;this.fx.burst(i,r,16,this.level===2?"bubble":"gold"),this.fx.ring(i,r,55),Rn("p-num").textContent=this.score,Rn("fill").style.width=100*this.score/this.target+"%",Rn("meter").animate([{scale:1},{scale:1.08,offset:.35},{scale:1}],250),e&&Ft.effect(e),this.score>=this.target?(this.ending=!0,this.release(),this.finishTime=0,this.win(),Ft.silence(),Ft.effect("twinkle"),this.party.party(),this.ui.querySelector(".hud-wrap").classList.add("won"),Rn("cheer").textContent="\uD574\uB0C8\uC5B4!",Rn("cheer").getAnimations().forEach(o=>o.cancel()),Rn("cheer").classList.add("victory")):this.score%5===0&&this.time-this.lastMessage>4&&this.cheer(ln(["\uC815\uB9D0 \uBA4B\uC838!","\uCD5C\uACE0\uC57C!","\uC798\uD588\uC5B4!"]))}act(){return this.ending||this.story?!1:(this.idle=0,this.started=!0,this.hideHelp(),!0)}down(t){if(this.story){this.play();return}this.act()&&(this.pointers.add(t.id),this.scene.down?.(t))}move(t){this.story||this.ending||(t.down=this.pointers.has(t.id),this.scene.move?.(t))}up(t){this.pointers.delete(t.id),this.scene.up?.(t)}key(t,e){if(this.story){e||this.play();return}this.act()&&this.scene.key?.(t,e)}release(){this.pointers.clear(),this.keys.clear(),this.scene.release?.()}resize(){this.world.resize(),this.scene.resize?.()}step(t){if(this.t+=t,this.story){let e=Z_[this.t>=6.72?2:this.t>=2.72?1:0],n=Rn("story-line");n.textContent!==e&&(n.textContent=e,n.animate([{opacity:.16,transform:"translateY(.25em)"},{opacity:1,transform:"none"}],230)),this.t>10.9&&this.play()}else if(this.ending){if(this.finishTime+=t,this.finishTime>1.88){this.finish();return}}else if(this.idle+=t,this.started&&(this.time+=t),this.idle>7.2&&this.hintTime<=0&&(this.prompt(),this.idle=0),this.hintTime>0){this.hintTime-=t,this.hintTime<=0&&this.hideHelp();let e=Rn("cursor"),n=this.scene.hint;e.classList.toggle("show",!!n&&this.idle>.25&&this.hintTime>0),n&&(e.style.left=wt(n.px,22,innerWidth-36)+"px",e.style.top=wt(n.py,56,innerHeight-60)+"px")}this.scene.step(t),this.world.render()}dispose(){this.release(),this.scene.dispose?.(),this.world.dispose()}};var _n=s=>document.getElementById(s),nn=_n("ui"),_i=_n("modal"),_s=_n("stage"),Md=_n("back"),Kn=new xo(_n("glitter")),$n=new xo(_n("celebrate")),se=ho(),So=()=>se.won.filter(Boolean).length,In=()=>So()===7,Jl=s=>s===8?se.team:s===7?se.read:se.won[s];Ft.set(!se.muted);var J_=()=>innerWidth<=innerHeight,bd=!!(document.fullscreenEnabled||document.webkitFullscreenEnabled),wo=()=>!!(document.fullscreenElement||document.webkitFullscreenElement),ys=(s="")=>'<nav class="corner tr '+s+'">'+me("sound",se.muted?"\uC18C\uB9AC \uCF1C\uAE30":"\uC18C\uB9AC \uB044\uAE30",se.muted?"muted":"volume")+(bd?me("full",wo()?"\uC791\uC740 \uD654\uBA74":"\uC804\uCCB4 \uD654\uBA74",wo()?"small":"full"):"")+"</nav>",Ke="",ce=null,ke="",To=0,Kl=0,Wh=null,jl=null,$l=performance.now(),_d,Hh=0,vs=new Set,Ql=s=>{let t=_n("notice");t.textContent=s,t.style.opacity=1,clearTimeout(_d),_d=setTimeout(()=>{t.style.opacity=0},2400)};function Sd(s){Md.style.backgroundImage='url("'+(ASSETS[s]||ASSETS.sky)+'")'}function Xh(){_i.innerHTML="",nn.removeAttribute("inert"),ke="",Ft.muteWhilePaused(!1)}function Vi(s,t,e,n){ce?.dispose?.(),ce=null,Wh=jl=null,vs.clear(),Xh(),Ft.silence(),Ft.music(n),Ke=s,Kl=0,_n("notice").style.opacity=0,Hh=performance.now(),nn.innerHTML="",Kn.reset(),$n.reset(),Kn.ambient=e,document.body.dataset.screen=Ke,Sd(t);let i=_n("shade");!Ne&&Hh>500&&i.animate([{opacity:.72},{opacity:0}],{duration:340,easing:"ease-out"})}function yd(){let s=innerWidth/innerHeight;return s>1.96?"wide":s>1.49?"cover":s>1?"tablet":s>.626?"tabletTall":"portrait"}function wd(s){return'<span class="pass-face face-'+s+'" aria-hidden="true"></span>'}function K_(){ke="tickets",nn.setAttribute("inert","");let s=Al.map((t,e)=>{let n=(e===Bn?se:ho(e)).won.filter(Boolean).length,i=e===Bn;return'<button data-action="ticket-'+e+'" class="pass-card pass-'+e+'" aria-pressed="'+i+'" aria-label="'+t+" \uD0D1\uC2B9\uAD8C, \uBCC4 "+n+'\uAC1C">'+wd(e)+'<span class="pass-owner">'+t+'</span><span class="pass-score">'+Le("star")+n+" / 7</span>"+(i?"<i>"+Le("check")+"</i>":"")+"</button>"});_i.innerHTML='<section class="panel ticket-panel" role="dialog" aria-modal="true" aria-label="\uAD6C\uB984\uACE0\uB798 \uD0D1\uC2B9\uAD8C">'+me("close","\uB2EB\uAE30","x")+'<h2>\uD0D1\uC2B9\uAD8C\uC744 \uACE8\uB77C \uBD10!</h2><div class="all-passes">'+s.join("")+"</div><p>\uD0D1\uC2B9\uAD8C\uB9C8\uB2E4 \uBCC4\uACFC \uADF8\uB9BC\uC774 \uB530\uB85C \uC800\uC7A5\uB3FC.</p></section>",_i.querySelector("[aria-pressed=true]").focus({preventScroll:!0,focusVisible:!1})}function $_(s){if(!(ke!=="tickets"||![0,1,2].includes(s))){if(Bn===s)return Zh();ed(s),Object.assign(se,ho()),Ft.set(!se.muted),ur()}}function ur(){Vi("home",yd(),"home","flight"),jl=()=>Sd(yd()),document.title=(Bn?Al[Bn]+" \uD0D1\uC2B9\uAD8C \xB7 ":"")+"\uAC74\uD638\uC640 \uB2E4\uC2AC\uC774\uC758 \uBCC4\uBE5B \uB300\uBAA8\uD5D8";let s=In()?_e("gift","\uBCC4\uBE5B \uC120\uBB3C","gift","side"):_e("map","\uBAA8\uD5D8 \uC9C0\uB3C4","map","side");nn.innerHTML='<div class="cover-wrap"><div class="cover-lockup"><h1>'+xn("logo","title-art","\uAC74\uD638\uC640 \uB2E4\uC2AC\uC774\uC758 \uBCC4\uBE5B \uB300\uBAA8\uD5D8")+"</h1>"+_e("start",So()?"\uBAA8\uD5D8 \uACC4\uC18D":"\uBAA8\uD5D8 \uC2DC\uC791","play","primary start")+'<div class="cover-more">'+s+_e("album","\uC0AC\uC9C4\uCCA9","book","side")+'</div></div><i class="glint a"></i><i class="glint b"></i><i class="glint c"></i><button class="cover-hit bean" aria-label="\uAC00\uC9C0\uCF69\uACFC \uC778\uC0AC\uD558\uAE30" data-action="bean"></button><button class="cover-hit whale" aria-label="\uAD6C\uB984\uACE0\uB798\uC640 \uC778\uC0AC\uD558\uAE30" data-action="whale"></button></div>'+ys("cover-actions")+'<div class="corner tl pass-control"><button class="orb" data-action="tickets" title="\uD0D1\uC2B9\uAD8C \uACE0\uB974\uAE30" aria-label="\uD0D1\uC2B9\uAD8C \uACE0\uB974\uAE30, \uC9C0\uAE08\uC740 '+Al[Bn]+'">'+wd(Bn)+"<i>"+Le("arrow")+"</i></button></div>"}function tc(){for(let s of document.querySelectorAll("[data-action=sound],[data-action=full]")){let t=s.dataset.action==="sound",e=t?se.muted?"\uC18C\uB9AC \uCF1C\uAE30":"\uC18C\uB9AC \uB044\uAE30":wo()?"\uC791\uC740 \uD654\uBA74":"\uC804\uCCB4 \uD654\uBA74";s.ariaLabel=s.title=e,s.innerHTML=Le(t?se.muted?"muted":"volume":wo()?"small":"full")}}function j_(){Ft.set(se.muted),se.muted=!se.muted,uo(se),se.muted||Ft.effect(),tc()}async function Q_(){try{let s=document.documentElement;wo()?await(document.exitFullscreen||document.webkitExitFullscreen).call(document):await(s.requestFullscreen||s.webkitRequestFullscreen).call(s)}catch{Ql("\uC774 \uCC3D\uC5D0\uC11C\uB294 \uC804\uCCB4 \uD654\uBA74\uC744 \uC4F8 \uC218 \uC5C6\uC5B4\uC694")}}var qh=s=>({x:s.clientX/innerWidth,y:s.clientY/innerHeight,px:s.clientX,py:s.clientY,id:s.pointerId,type:s.pointerType});function ty(s){Ft.unlock();let t=s.target.closest("[data-action]");if(!t||t.disabled)return;let e=t.dataset.action;if((e==="hint"||Ke==="draw"||e.startsWith("pass-"))&&t.blur(),!["sound","bean","whale"].includes(e)&&!e.startsWith("pass-")&&Ft.effect("tap"),e==="sound")return j_();if(e==="full")return Q_();if(e==="home")return ur();if(e==="bean"||e==="whale"){let n=t.getBoundingClientRect(),i=n.left+n.width/2,r=n.top+n.height/2;Ft.effect(e==="bean"?"boing":"pop"),$n.burst(i,r,23,"rainbow"),$n.display(i,r,e==="bean"?"\uAC00\uC9C0\uCF69!":"\uBFCC\uC6B0~");return}Gh(e)}function ey(){Kn.resize(),$n.resize(),jl?.(),ce?.resize?.(),ke==="pause"&&ce?.step(0)}document.addEventListener("fullscreenchange",tc);document.addEventListener("webkitfullscreenchange",tc);document.addEventListener("pointerdown",()=>{Ft.unlock()},{capture:!0});document.addEventListener("click",ty);Md.addEventListener("pointerdown",s=>{Ke==="letter"&&!ke&&(Kn.firework(s.clientX,s.clientY),Ft.effect("twinkle",.49))});window.addEventListener("resize",ey);window.addEventListener("blur",()=>{vs.clear(),ce?.release?.()});document.addEventListener("visibilitychange",()=>{$l=performance.now(),document.hidden&&(vs.clear(),Ke==="play"&&!ke&&!ce?.ending&&Yh()),Ft.hidden(document.hidden)});function Td(s){requestAnimationFrame(Td);let t=wt((s-$l)/1e3,0,.055);$l=s,!document.hidden&&(ke||(Kl+=t,Wh?.(t),ce?.step?.(t),Kn.step(t)),$n.step(t))}function Gh(s){if(s==="back")return Ad==="map"?hr():ur();if(s==="tickets"&&Ke==="home")return K_();if(s.startsWith("ticket-"))return $_(Number(s.slice(7)));if(s==="open")return ce?.down({px:innerWidth/2,py:innerHeight/2});if(s==="locked")return Ql("\uC77C\uACF1 \uC12C\uC5D0\uC11C \uBCC4\uC744 \uBAA8\uC73C\uBA74 \uC120\uBB3C\uC774 \uC5F4\uB824!");if(s==="start")return So()?hr():xs(0,!se.intro);if(s==="map")return hr();if(s==="team")return xs(7);if(s.startsWith("pass-")&&ce?.level===7&&ce.act())return ce.scene.tap(Number(s.slice(5)));if(s.startsWith("level-"))return xs(Number(s.slice(6)));if(s==="skip")return ce?.story&&ce.play();if(s==="hint")return ce?.prompt(!0);if(s==="pause")return Yh();if(s==="resume")return Ed();if(s==="restart")return xs(To);if(s==="story")return xs(0,!0);if(s==="next"){for(let t=1;t<=7;t++){let e=(To+t)%7;if(!se.won[e])return xs(e)}return hr()}if(s==="album")return ry();if(s==="gift")return ay();if(s==="draw")return ly();if(Ke==="draw")return ce?.command(s);if(s==="close")return Zh();if(s.startsWith("photo-"))return oy(Number(s.slice(6)));if(s.startsWith("save-"))return iy(Number(s.slice(5)))}function xs(s,t=!1){let e=co[s];To=s,Vi(t?"story":"play",e.bg,s===5?"snow":s===6?"night":s===2?"":"sky",e.music),ce=new Zl({level:s,stage:_s,ui:nn,fx:Kn,party:$n,pressed:vs,story:t,onStart:()=>{Ke="play",t&&(se.intro=!0,uo(se))},win:()=>{s===7?se.team=!0:se.won[s]=!0,uo(se)},finish:()=>sy(s)})}function Yh(){ke||!ce||ce.ending||ce.story||(ce.release(),Ft.muteWhilePaused(!0),ke="pause",nn.setAttribute("inert",""),_i.innerHTML='<section role="dialog" aria-modal="true" aria-label="\uC7A0\uAE50 \uC26C\uAE30" class="panel pause-panel">'+xn("bean","panel-bean")+'<h2>\uC7A0\uAE50 \uC274\uAE4C?</h2><div class="options">'+me("sound","\uC18C\uB9AC","volume")+(bd?me("full","\uC804\uCCB4 \uD654\uBA74","full"):"")+me("home","\uCC98\uC74C\uC73C\uB85C","home")+"</div>"+_e("resume","\uACC4\uC18D\uD558\uAE30","play","primary")+'<div class="pause-actions">'+_e("restart","\uB2E4\uC2DC \uD558\uAE30","retry","side")+_e("map","\uBAA8\uD5D8 \uC9C0\uB3C4","map","side")+"</div></section>",tc(),_i.querySelector("[data-action=resume]").focus({preventScroll:!0,focusVisible:!1}))}function Ed(){Xh(),$l=performance.now(),ce&&!ce.started&&ce.prompt(!0)}function Zh(){let s=ke==="tickets";ke==="pause"?Ed():Xh(),s&&nn.querySelector("[data-action=tickets]")?.focus({preventScroll:!0,focusVisible:!1})}var ny=s=>me("save-"+s,"\uC0AC\uC9C4 \uC800\uC7A5","download","save-pic");async function iy(s){if(Jl(s))try{await fd(s)}catch{Ql("\uADF8\uB9BC\uC744 \uB9CC\uB4DC\uB294 \uB370 \uC2E4\uD328\uD588\uC5B4\uC694. \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694.")}}function sy(s){let t=s===7,e=co[s],n=t?8:s,i=t?"\uD658\uC0C1\uC758 \uC9DD\uAFCD!":In()?"\uC77C\uACF1 \uBCC4\uC744 \uB2E4 \uCC3E\uC558\uC5B4!":"\uBCC4\uC744 \uCC3E\uC558\uC5B4!",r=t?_e("restart","\uD55C \uBC88 \uB354","retry","primary next"):In()?_e("gift","\uC120\uBB3C \uC5F4\uAE30","gift","gold"):_e("next","\uB2E4\uC74C \uC12C","arrow","primary next");To=s,Vi("result",e.bg,"night",e.music),nn.innerHTML='<div class="dimmer"></div><div class="corner tl">'+me("home","\uCC98\uC74C\uC73C\uB85C","home")+"</div>"+ys()+'<div class="souvenir"><h2 class="prize-title">'+Le("star")+i+Le("star")+'</h2><div class="snapshot"><button class="open-photo" data-action="photo-'+n+'" aria-label="\uC0AC\uC9C4 \uD06C\uAC8C \uBCF4\uAE30">'+xn(rr(n),"",e.caption)+'</button><div class="snapshot-label">'+xn(ds(n))+e.caption+ny(n)+'</div></div><div class="reward-actions">'+_e("map","\uBAA8\uD5D8 \uC9C0\uB3C4","map","side")+(t?me("album","\uC0AC\uC9C4\uCCA9","book"):me("restart","\uC774 \uC12C \uB2E4\uC2DC \uD558\uAE30","retry"))+r+"</div></div>",$n.party(),Ft.say(t?"partners":In()?"allstars":"win"+(1+s%5),380)}var Ad="home";function ry(){Ad=Ke==="map"?"map":"home",Vi("album","sky","sky","dream");let t=(se.team?[0,1,2,3,4,5,6,8,7]:[0,1,2,3,4,5,6,7]).map(e=>{let n=e===7,i=Jl(e),r=Ni[e].name,o=i?rr(e):n?"album":ds(e),a=i?"photo-"+e:n?In()?"gift":"locked":"level-"+e,l=i?r+" \uD06C\uAC8C \uBCF4\uAE30":n?"\uC77C\uACF1 \uBCC4\uC758 \uC120\uBB3C":r+" \uB180\uB7EC \uAC00\uAE30";return'<button class="mini-photo '+(n?"letter-mini ":"")+(i?"earned":"pending")+'" data-action="'+a+'" aria-label="'+l+'"><div class="mini-img">'+xn(o)+(i?"":'<div class="photo-seal">'+Le(n&&!In()?"lock":"play")+"</div>")+'</div><div class="mini-name">'+(i?Le("star"):"")+r+"</div></button>"}).join("");nn.innerHTML='<div class="corner tl">'+me("back","\uB3CC\uC544\uAC00\uAE30","back")+"</div>"+ys()+'<h2 class="page-title">\uC6B0\uB9AC \uC0AC\uC9C4\uCCA9</h2><div class="album-grid'+(se.team?" nine":"")+'">'+t+'</div><div class="corner bl">'+Rd()+'</div><div class="corner br">'+_e("map","\uBAA8\uD5D8 \uC9C0\uB3C4","map","side")+'</div><p class="album-tip">'+(In()?"\uC0AC\uC9C4\uC744 \uB204\uB974\uBA74 \uD06C\uAC8C \uBCFC \uC218 \uC788\uC5B4!":"\uC12C\uC5D0\uC11C \uBCC4\uC744 \uCC3E\uC73C\uBA74 \uC0AC\uC9C4\uC774 \uC0DD\uACA8!")+"</p>"}function oy(s){if(s===7){Cd();return}if(!Jl(s))return;ke="photo",nn.setAttribute("inert","");let t=[0,1,2,3,4,5,6,8].filter(Jl),e=t.indexOf(s),n=t.length,i=t[(e+n-1)%n],r=t[(e+1)%n];_i.innerHTML='<div class="viewer" role="dialog" aria-modal="true" aria-label="'+Ni[s].caption+'"><div class="corner tl">'+me("close","\uC0AC\uC9C4 \uB2EB\uAE30","x")+'</div><div class="corner tr">'+_e("save-"+s,"\uC0AC\uC9C4 \uC800\uC7A5","download","side")+'</div><div class="big-photo">'+xn(rr(s),"",Ni[s].caption)+'</div><div class="photo-nav">'+(n>1?me("photo-"+i,"\uC774\uC804 \uC0AC\uC9C4","back"):"")+"<span>"+Ni[s].caption+"</span>"+(n>1?me("photo-"+r,"\uB2E4\uC74C \uC0AC\uC9C4","arrow"):"")+"</div></div>",_i.querySelector("[data-action=close]").focus({preventScroll:!0,focusVisible:!1})}function ay(){if(!In()){hr();return}Vi("gift","night","night","dream"),nn.innerHTML='<div class="corner tl">'+me("map","\uBAA8\uD5D8 \uC9C0\uB3C4","map")+"</div>"+ys()+'<h2 class="page-title gift-title">\uB458\uB9CC\uC758 \uC120\uBB3C</h2><div class="gift-open">'+_e("open","\uC5F4\uC5B4 \uBCFC\uAE4C?","gift","primary")+"</div>",ce=new Ul({stage:_s,fx:Kn,party:$n,next:Cd}),Ft.effect("twinkle")}function Cd(){if(!In())return;se.read=!0,uo(se),Vi("letter","night","night","dream"),nn.innerHTML='<div class="corner tl">'+me("home","\uCC98\uC74C\uC73C\uB85C","home")+me("album","\uC0AC\uC9C4\uCCA9","book")+"</div>"+ys()+'<div class="letter-stage"><article class="letter-card"><div class="letter-picture">'+xn("memory8","","\uAC74\uD638\uC640 \uB2E4\uC2AC\uC774\uC640 \uAC00\uC9C0\uCF69")+'</div><div class="lines"><div class="seven">'+Le("star").repeat(7)+"</div><h2>"+ps[0]+"</h2><p>"+ps.slice(1).join("<br>")+'</p><div class="signature">'+xn("bean")+'</div></div></article><div class="letter-menu">'+_e("map","\uBAA8\uD5D8 \uC9C0\uB3C4","map","side")+_e("save-7","\uD3B8\uC9C0 \uC800\uC7A5","download","side")+_e("draw","\uADF8\uB9BC \uB9C8\uBC95","wand","side gold")+"</div></div>",Ft.say("letter",550),$n.party();let s=0;Wh=()=>{!Ne&&Kl>s&&(s=Kl+1.8+Math.random()*1.17,Kn.firework(innerWidth*(Math.random()>.5?.135:.866),innerHeight*(.11+Math.random()*.48)))}}function ly(){if(!se.read)return hr();Vi("draw","night","night","dream"),ce=new Ol({stage:_s,fx:Kn,party:$n,pressed:vs,ui:nn,topRight:ys,notice:Ql})}_s.addEventListener("pointerdown",s=>{if(Ke==="letter"&&!ke){Kn.firework(s.clientX,s.clientY),Ft.effect("twinkle",.5);return}ke||!ce||s.button>0||performance.now()-Hh<135||(s.preventDefault(),document.activeElement?.blur?.(),_s.setPointerCapture?.(s.pointerId),ce.down(qh(s)))});_s.addEventListener("pointermove",s=>{ke||ce?.move(qh(s))});for(let s of["pointerup","pointercancel","lostpointercapture"])_s.addEventListener(s,t=>ce?.up(qh(t)));var cy=new Set(["Space","ArrowRight","ArrowLeft","ArrowUp","ArrowDown","KeyW","KeyA","KeyS","KeyD","Enter"]);window.addEventListener("keydown",s=>{if(s.ctrlKey||s.metaKey||s.altKey)return;let t=s.code;if(t==="Escape"||t==="KeyP"){s.repeat||(ke?Zh():Ke==="play"?Yh():(Ke==="story"||t==="Escape"&&Ke!=="home")&&ur());return}if(ke==="tickets"&&["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(t)){s.preventDefault();let e=Array.from(_i.querySelectorAll(".pass-card")),n=e.indexOf(document.activeElement);e[(n+(["ArrowLeft","ArrowUp"].includes(t)?2:1))%3].focus();return}if(ke==="photo"&&(t==="ArrowLeft"||t==="ArrowRight")){_i.querySelector("[aria-label="+JSON.stringify(t==="ArrowLeft"?"\uC774\uC804 \uC0AC\uC9C4":"\uB2E4\uC74C \uC0AC\uC9C4")+"]")?.click();return}!cy.has(t)&&!(t==="KeyL"&&ce?.level===7)||s.target.closest("button")&&(t==="Enter"||t==="Space")||ke||(s.preventDefault(),Ft.unlock(),ce?(document.activeElement?.tagName==="BUTTON"&&document.activeElement.blur(),vs.add(t),ce.key(t,s.repeat)):!s.repeat&&(t==="Space"||t==="Enter")&&(Ke==="home"?Gh("start"):Ke==="map"?xs(Math.max(0,se.won.indexOf(!1))):Ke==="result"&&Gh(To===7?"restart":In()?"gift":"next")))});window.addEventListener("keyup",s=>vs.delete(s.code));function hr(){Vi("map","sky","sky","flight");let s=sr.map(({name:e},n)=>'<button class="isle i'+n+(se.won[n]?" solved":"")+'" data-action="level-'+n+'" aria-label="'+(n+1)+" "+e+(se.won[n]?" \uC644\uB8CC":"")+'"><div class="isle-core">'+xn("isle"+(n+1))+'<div class="isle-tag"><b>'+(se.won[n]?Le("star"):n+1)+"</b>"+e+"</div></div></button>").join("");nn.innerHTML='<div class="corner tl">'+me("home","\uCC98\uC74C\uC73C\uB85C","home")+me("story","\uCC98\uC74C \uC774\uC57C\uAE30 \uB2E4\uC2DC \uBCF4\uAE30","story")+"</div>"+ys()+'<h2 class="page-title">\uBAA8\uD5D8 \uC9C0\uB3C4</h2><div class="map-field" id="map-field"><svg id="trail" preserveAspectRatio="none" aria-hidden="true"></svg>'+s+'</div><div class="corner bl">'+Rd()+'</div><div class="corner br map-actions'+(In()?" extra":"")+'">'+_e("team","\uB458\uC774 \uB180\uAE30","friends","side blue")+(se.read?_e("draw","\uADF8\uB9BC \uB9C8\uBC95","wand","side gold"):In()?_e("gift","\uBCC4\uBE5B \uC120\uBB3C","gift","side gold"):"")+_e("album","\uC0AC\uC9C4\uCCA9","book","side")+"</div>";let t=se.won.indexOf(!1);t>=0&&nn.querySelector(".i"+t).classList.add("guide"),jl=vd,vd(),Ft.say("choose",300)}function Rd(){return'<div class="chip star-count" aria-label="\uCC3E\uC740 \uBCC4 '+So()+'\uAC1C">'+Le("star")+"<span>"+So()+" <small>/ 7</small></span></div>"}function vd(){let t=[..._n("map-field").querySelectorAll(".isle")].map(i=>[i.offsetLeft,i.offsetTop]),e=_n("trail"),n="M "+t[0].join(" ");for(let i=1;i<t.length;i++){let[r,o]=t[i-1],[a,l]=t[i],c=(r+a)/2,h=(o+l)/2;J_()?n+=" C "+r+" "+h+", "+a+" "+h+", "+a+" "+l:n+=" C "+c+" "+o+", "+c+" "+l+", "+a+" "+l}e.innerHTML='<path d="'+n+'" class="shadow-trail"/><path d="'+n+'"/>'}_n("game").style.setProperty("--pass-together",'url("'+ASSETS.portrait+'")');_n("game").style.setProperty("--pass-hero",'url("'+ASSETS.cover+'")');ur();requestAnimationFrame(Td);})();
