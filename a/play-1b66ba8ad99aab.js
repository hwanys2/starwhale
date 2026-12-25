(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Gu=0,$l=1,Wu=2;var jl=1,Xu=2,jn=3,mi=0,cn=1,bn=2,yi=0,is=1,ao=2,Ql=3,th=4,qu=5,Ui=100,Yu=101,Zu=102,Ju=103,Ku=104,$u=200,ju=201,Qu=202,tf=203,oa=204,aa=205,ef=206,nf=207,sf=208,rf=209,of=210,af=211,cf=212,lf=213,hf=214,Oa=0,Ba=1,ka=2,ss=3,za=4,Va=5,Ha=6,Ga=7,Wa=0,uf=1,ff=2,vi=0,df=1,pf=2,mf=3,gf=4,xf=5,_f=6,yf=7;var eh=300,fs=301,ds=302,Xa=303,qa=304,co=306,ca=1e3,Di=1001,la=1002,Cn=1003,vf=1004;var lo=1005;var Vn=1006,Ya=1007;var zi=1008;var Gn=1009,nh=1010,ih=1011,nr=1012,Za=1013,Vi=1014,Qn=1015,ir=1016,Ja=1017,Ka=1018,sr=1020,sh=35902,rh=35899,oh=1021,ah=1022,In=1023,Xs=1026,rr=1027,ch=1028,$a=1029,lh=1030,ja=1031;var Qa=1033,ho=33776,uo=33777,fo=33778,po=33779,tc=35840,ec=35841,nc=35842,ic=35843,sc=36196,rc=37492,oc=37496,ac=37808,cc=37809,lc=37810,hc=37811,uc=37812,fc=37813,dc=37814,pc=37815,mc=37816,gc=37817,xc=37818,_c=37819,yc=37820,vc=37821,Mc=36492,bc=36494,Sc=36495,wc=36283,Tc=36284,Ec=36285,Ac=36286;var Rr=2300,ha=2301,ra=2302,Vl=2400,Hl=2401,Gl=2402;var Mf=3200,bf=3201;var hh=0,Sf=1,Mi="",qe="srgb",rs="srgb-linear",Ir="linear",ye="srgb";var es=7680;var Wl=519,wf=512,Tf=513,Ef=514,uh=515,Af=516,Cf=517,Rf=518,If=519,ua=35044;var fh="300 es",zn=2e3,Pr=2001;var gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var dl=Math.PI/180,fa=180/Math.PI;function di(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[s&255]+je[s>>8&255]+je[s>>16&255]+je[s>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function oe(s,t,e){return Math.max(t,Math.min(e,s))}function ip(s,t){return(s%t+t)%t}function pl(s,t,e){return(1-e)*s+e*t}function Jn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Se(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ut=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xi=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,b=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let E=Math.sqrt(M),C=Math.atan2(E,p*b);m=Math.sin(m*C)/E,a=Math.sin(a*C)/E}let _=a*b;if(c=c*m+f*_,l=l*m+d*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),f=c(n/2),d=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_u.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_u.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ml.copy(this).projectOnVector(t),this.sub(ml)}reflect(t){return this.sub(ml.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ml=new L,_u=new xi,jt=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=i[0],m=i[3],p=i[6],b=i[1],M=i[4],_=i[7],E=i[2],C=i[5],R=i[8];return r[0]=o*x+a*b+c*E,r[3]=o*m+a*M+c*C,r[6]=o*p+a*_+c*R,r[1]=l*x+h*b+u*E,r[4]=l*m+h*M+u*C,r[7]=l*p+h*_+u*R,r[2]=f*x+d*b+g*E,r[5]=f*m+d*M+g*C,r[8]=f*p+d*_+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(i*l-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=f*x,t[4]=(h*e-i*c)*x,t[5]=(i*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(gl.makeScale(t,e)),this}rotate(t){return this.premultiply(gl.makeRotation(-t)),this}translate(t,e){return this.premultiply(gl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gl=new jt;function dh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Lr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Pf(){let s=Lr("canvas");return s.style.display="block",s}var yu={};function qs(s){s in yu||(yu[s]=!0,console.warn(s))}function Lf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var vu=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mu=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sp(){let s={enabled:!0,workingColorSpace:rs,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ye&&(i.r=pi(i.r),i.g=pi(i.g),i.b=pi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(i.r=Ws(i.r),i.g=Ws(i.g),i.b=Ws(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Mi?Ir:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return qs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return qs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[rs]:{primaries:t,whitePoint:n,transfer:Ir,toXYZ:vu,fromXYZ:Mu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:vu,fromXYZ:Mu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),s}var fe=sp();function pi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ws(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Cs,da=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Cs===void 0&&(Cs=Lr("canvas")),Cs.width=t.width,Cs.height=t.height;let i=Cs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Cs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Lr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=pi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pi(e[n]/255)*255):e[n]=pi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rp=0,Ys=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=di(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(xl(i[o].image)):r.push(xl(i[o]))}else r=xl(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function xl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?da.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var op=0,_l=new L,en=class s extends gi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Di,i=Di,r=Vn,o=zi,a=In,c=Gn,l=s.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=di(),this.name="",this.source=new Ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_l).x}get height(){return this.source.getSize(_l).y}get depth(){return this.source.getSize(_l).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ca:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case la:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ca:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case la:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=eh;en.DEFAULT_ANISOTROPY=1;var Ne=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,_=(d+1)/2,E=(p+1)/2,C=(h+f)/4,R=(u+x)/4,P=(g+m)/4;return M>_&&M>E?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=C/n,r=R/n):_>E?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=C/i,r=P/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=R/r,i=P/r),this.set(n,i,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-x)/b,this.z=(f-h)/b,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pa=class extends gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e);let i={width:t,height:e,depth:n.depth},r=new en(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ys(i)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends pa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Dr=class extends en{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ma=class extends en{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ni=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,On):On.fromBufferAttribute(r,o),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),No.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),No.copy(n.boundingBox)),No.applyMatrix4(t.matrixWorld),this.union(No)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yr),Fo.subVectors(this.max,yr),Rs.subVectors(t.a,yr),Is.subVectors(t.b,yr),Ps.subVectors(t.c,yr),Ai.subVectors(Is,Rs),Ci.subVectors(Ps,Is),$i.subVectors(Rs,Ps);let e=[0,-Ai.z,Ai.y,0,-Ci.z,Ci.y,0,-$i.z,$i.y,Ai.z,0,-Ai.x,Ci.z,0,-Ci.x,$i.z,0,-$i.x,-Ai.y,Ai.x,0,-Ci.y,Ci.x,0,-$i.y,$i.x,0];return!yl(e,Rs,Is,Ps,Fo)||(e=[1,0,0,0,1,0,0,0,1],!yl(e,Rs,Is,Ps,Fo))?!1:(Oo.crossVectors(Ai,Ci),e=[Oo.x,Oo.y,Oo.z],yl(e,Rs,Is,Ps,Fo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},oi=[new L,new L,new L,new L,new L,new L,new L,new L],On=new L,No=new Ni,Rs=new L,Is=new L,Ps=new L,Ai=new L,Ci=new L,$i=new L,yr=new L,Fo=new L,Oo=new L,ji=new L;function yl(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ji.fromArray(s,r);let a=i.x*Math.abs(ji.x)+i.y*Math.abs(ji.y)+i.z*Math.abs(ji.z),c=t.dot(ji),l=e.dot(ji),h=n.dot(ji);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var ap=new Ni,vr=new L,vl=new L,Zs=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ap.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vr.subVectors(t,this.center);let e=vr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(vr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vr.copy(t.center).add(vl)),this.expandByPoint(vr.copy(t.center).sub(vl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ai=new L,Ml=new L,Bo=new L,Ri=new L,bl=new L,ko=new L,Sl=new L,ga=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ml.copy(t).add(e).multiplyScalar(.5),Bo.copy(e).sub(t).normalize(),Ri.copy(this.origin).sub(Ml);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Bo),a=Ri.dot(this.direction),c=-Ri.dot(Bo),l=Ri.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ml).addScaledVector(Bo,f),d}intersectSphere(t,e){ai.subVectors(t.center,this.origin);let n=ai.dot(this.direction),i=ai.dot(ai)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,n,i,r){bl.subVectors(e,t),ko.subVectors(n,t),Sl.crossVectors(bl,ko);let o=this.direction.dot(Sl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ri.subVectors(this.origin,t);let c=a*this.direction.dot(ko.crossVectors(Ri,ko));if(c<0)return null;let l=a*this.direction.dot(bl.cross(Ri));if(l<0||c+l>o)return null;let h=-a*Ri.dot(Sl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class s{constructor(t,e,n,i,r,o,a,c,l,h,u,f,d,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,u,f,d,g,x,m)}set(t,e,n,i,r,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ls.setFromMatrixColumn(t,0).length(),r=1/Ls.setFromMatrixColumn(t,1).length(),o=1/Ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cp,t,lp)}lookAt(t,e,n){let i=this.elements;return xn.subVectors(t,e),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Ii.crossVectors(n,xn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Ii.crossVectors(n,xn)),Ii.normalize(),zo.crossVectors(xn,Ii),i[0]=Ii.x,i[4]=zo.x,i[8]=xn.x,i[1]=Ii.y,i[5]=zo.y,i[9]=xn.y,i[2]=Ii.z,i[6]=zo.z,i[10]=xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],b=n[3],M=n[7],_=n[11],E=n[15],C=i[0],R=i[4],P=i[8],y=i[12],S=i[1],A=i[5],D=i[9],N=i[13],k=i[2],z=i[6],V=i[10],K=i[14],G=i[3],ft=i[7],lt=i[11],bt=i[15];return r[0]=o*C+a*S+c*k+l*G,r[4]=o*R+a*A+c*z+l*ft,r[8]=o*P+a*D+c*V+l*lt,r[12]=o*y+a*N+c*K+l*bt,r[1]=h*C+u*S+f*k+d*G,r[5]=h*R+u*A+f*z+d*ft,r[9]=h*P+u*D+f*V+d*lt,r[13]=h*y+u*N+f*K+d*bt,r[2]=g*C+x*S+m*k+p*G,r[6]=g*R+x*A+m*z+p*ft,r[10]=g*P+x*D+m*V+p*lt,r[14]=g*y+x*N+m*K+p*bt,r[3]=b*C+M*S+_*k+E*G,r[7]=b*R+M*A+_*z+E*ft,r[11]=b*P+M*D+_*V+E*lt,r[15]=b*y+M*N+_*K+E*bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*u-i*l*u-r*a*f+n*l*f+i*a*d-n*c*d)+x*(+e*c*d-e*l*f+r*o*f-i*o*d+i*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-i*a*h-e*c*u+e*a*f+i*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],b=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,M=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,_=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,E=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,C=e*b+n*M+i*_+r*E;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return t[0]=b*R,t[1]=(x*f*r-u*m*r-x*i*d+n*m*d+u*i*p-n*f*p)*R,t[2]=(a*m*r-x*c*r+x*i*l-n*m*l-a*i*p+n*c*p)*R,t[3]=(u*c*r-a*f*r-u*i*l+n*f*l+a*i*d-n*c*d)*R,t[4]=M*R,t[5]=(h*m*r-g*f*r+g*i*d-e*m*d-h*i*p+e*f*p)*R,t[6]=(g*c*r-o*m*r-g*i*l+e*m*l+o*i*p-e*c*p)*R,t[7]=(o*f*r-h*c*r+h*i*l-e*f*l-o*i*d+e*c*d)*R,t[8]=_*R,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*p-e*u*p)*R,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*p+e*a*p)*R,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*R,t[12]=E*R,t[13]=(h*x*i-g*u*i+g*n*f-e*x*f-h*n*m+e*u*m)*R,t[14]=(g*a*i-o*x*i-g*n*c+e*x*c+o*n*m-e*a*m)*R,t[15]=(o*u*i-h*a*i+h*n*c-e*u*c-o*n*f+e*a*f)*R,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,b=c*l,M=c*h,_=c*u,E=n.x,C=n.y,R=n.z;return i[0]=(1-(x+p))*E,i[1]=(d+_)*E,i[2]=(g-M)*E,i[3]=0,i[4]=(d-_)*C,i[5]=(1-(f+p))*C,i[6]=(m+b)*C,i[7]=0,i[8]=(g+M)*R,i[9]=(m-b)*R,i[10]=(1-(f+x))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Ls.set(i[0],i[1],i[2]).length(),o=Ls.set(i[4],i[5],i[6]).length(),a=Ls.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Bn.copy(this);let l=1/r,h=1/o,u=1/a;return Bn.elements[0]*=l,Bn.elements[1]*=l,Bn.elements[2]*=l,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=u,Bn.elements[9]*=u,Bn.elements[10]*=u,e.setFromRotationMatrix(Bn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=zn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===zn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Pr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=zn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),d=-(n+i)/(n-i),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===zn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Pr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ls=new L,Bn=new Ie,cp=new L(0,0,0),lp=new L(1,1,1),Ii=new L,zo=new L,xn=new L,bu=new Ie,Su=new xi,Hn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(oe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Su.setFromEuler(this),this.setFromQuaternion(Su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var Ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hp=0,wu=new L,Ds=new xi,ci=new Ie,Vo=new L,Mr=new L,up=new L,fp=new xi,Tu=new L(1,0,0),Eu=new L(0,1,0),Au=new L(0,0,1),Cu={type:"added"},dp={type:"removed"},Us={type:"childadded",child:null},wl={type:"childremoved",child:null},Ze=class s extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new Hn,n=new xi,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ie},normalMatrix:{value:new jt}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(t,e){return Ds.setFromAxisAngle(t,e),this.quaternion.premultiply(Ds),this}rotateX(t){return this.rotateOnAxis(Tu,t)}rotateY(t){return this.rotateOnAxis(Eu,t)}rotateZ(t){return this.rotateOnAxis(Au,t)}translateOnAxis(t,e){return wu.copy(t).applyQuaternion(this.quaternion),this.position.add(wu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tu,t)}translateY(t){return this.translateOnAxis(Eu,t)}translateZ(t){return this.translateOnAxis(Au,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vo.copy(t):Vo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Mr,Vo,this.up):ci.lookAt(Vo,Mr,this.up),this.quaternion.setFromRotationMatrix(ci),i&&(ci.extractRotation(i.matrixWorld),Ds.setFromRotationMatrix(ci),this.quaternion.premultiply(Ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cu),Us.child=t,this.dispatchEvent(Us),Us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dp),wl.child=t,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cu),Us.child=t,this.dispatchEvent(Us),Us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,up),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,fp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Ze.DEFAULT_UP=new L(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new L,li=new L,Tl=new L,hi=new L,Ns=new L,Fs=new L,Ru=new L,El=new L,Al=new L,Cl=new L,Rl=new Ne,Il=new Ne,Pl=new Ne,ui=class s{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),kn.subVectors(t,e),i.cross(kn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){kn.subVectors(i,e),li.subVectors(n,e),Tl.subVectors(t,e);let o=kn.dot(kn),a=kn.dot(li),c=kn.dot(Tl),l=li.dot(li),h=li.dot(Tl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,hi.x),c.addScaledVector(o,hi.y),c.addScaledVector(a,hi.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return Rl.setScalar(0),Il.setScalar(0),Pl.setScalar(0),Rl.fromBufferAttribute(t,e),Il.fromBufferAttribute(t,n),Pl.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Rl,r.x),o.addScaledVector(Il,r.y),o.addScaledVector(Pl,r.z),o}static isFrontFacing(t,e,n,i){return kn.subVectors(n,e),li.subVectors(t,e),kn.cross(li).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),kn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Ns.subVectors(i,n),Fs.subVectors(r,n),El.subVectors(t,n);let c=Ns.dot(El),l=Fs.dot(El);if(c<=0&&l<=0)return e.copy(n);Al.subVectors(t,i);let h=Ns.dot(Al),u=Fs.dot(Al);if(h>=0&&u<=h)return e.copy(i);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ns,o);Cl.subVectors(t,r);let d=Ns.dot(Cl),g=Fs.dot(Cl);if(g>=0&&d<=g)return e.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Fs,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Ru.subVectors(r,i),a=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(Ru,a);let p=1/(m+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(Ns,o).addScaledVector(Fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Ho={h:0,s:0,l:0};function Ll(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=fe.workingColorSpace){if(t=ip(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ll(o,r,t+1/3),this.g=Ll(o,r,t),this.b=Ll(o,r,t-1/3)}return fe.colorSpaceToWorking(this,i),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=Df[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return fe.workingToColorSpace(Qe.copy(this),t),Math.round(oe(Qe.r*255,0,255))*65536+Math.round(oe(Qe.g*255,0,255))*256+Math.round(oe(Qe.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(Qe.copy(this),e);let n=Qe.r,i=Qe.g,r=Qe.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=qe){fe.workingToColorSpace(Qe.copy(this),t);let e=Qe.r,n=Qe.g,i=Qe.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(Ho);let n=pl(Pi.h,Ho.h,e),i=pl(Pi.s,Ho.s,e),r=pl(Pi.l,Ho.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new Bt;Bt.NAMES=Df;var pp=0,_i=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=di(),this.name="",this.type="Material",this.blending=is,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oa,this.blendDst=aa,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oa&&(n.blendSrc=this.blendSrc),this.blendDst!==aa&&(n.blendDst=this.blendDst),this.blendEquation!==Ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Rn=class extends _i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ze=new L,Go=new ut,mp=0,un=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ua,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Go.fromBufferAttribute(this,e),Go.applyMatrix3(t),this.setXY(e,Go.x,Go.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Se(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Jn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Jn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Jn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Jn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array),i=Se(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array),i=Se(i,this.array),r=Se(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ua&&(t.usage=this.usage),t}};var Nr=class extends un{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fr=class extends un{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var se=class extends un{constructor(t,e,n){super(new Float32Array(t),e,n)}},gp=0,An=new Ie,Dl=new Ze,Os=new L,_n=new Ni,br=new Ni,Xe=new L,Ee=class s extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dh(t)?Fr:Nr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return Dl.lookAt(t),Dl.updateMatrix(),this.applyMatrix4(Dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];br.setFromBufferAttribute(a),this.morphTargetsRelative?(Xe.addVectors(_n.min,br.min),_n.expandByPoint(Xe),Xe.addVectors(_n.max,br.max),_n.expandByPoint(Xe)):(_n.expandByPoint(br.min),_n.expandByPoint(br.max))}_n.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Xe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Xe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Xe.fromBufferAttribute(a,l),c&&(Os.fromBufferAttribute(t,l),Xe.add(Os)),i=Math.max(i,n.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new L,c[P]=new L;let l=new L,h=new L,u=new L,f=new ut,d=new ut,g=new ut,x=new L,m=new L;function p(P,y,S){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,S),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,y),g.fromBufferAttribute(r,S),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let A=1/(d.x*g.y-g.x*d.y);isFinite(A)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(A),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(A),a[P].add(x),a[y].add(x),a[S].add(x),c[P].add(m),c[y].add(m),c[S].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,y=b.length;P<y;++P){let S=b[P],A=S.start,D=S.count;for(let N=A,k=A+D;N<k;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let M=new L,_=new L,E=new L,C=new L;function R(P){E.fromBufferAttribute(i,P),C.copy(E);let y=a[P];M.copy(y),M.sub(E.multiplyScalar(E.dot(y))).normalize(),_.crossVectors(C,y);let A=_.dot(c[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,A)}for(let P=0,y=b.length;P<y;++P){let S=b[P],A=S.start,D=S.count;for(let N=A,k=A+D;N<k;N+=3)R(t.getX(N+0)),R(t.getX(N+1)),R(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new un(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Iu=new Ie,Qi=new ga,Wo=new Zs,Pu=new L,Xo=new L,qo=new L,Yo=new L,Ul=new L,Zo=new L,Lu=new L,Jo=new L,ke=class extends Ze{constructor(t=new Ee,e=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){Zo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Ul.fromBufferAttribute(u,t),o?Zo.addScaledVector(Ul,h):Zo.addScaledVector(Ul.sub(e),h))}e.add(Zo)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(r),Qi.copy(t.ray).recast(t.near),!(Wo.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(Wo,Pu)===null||Qi.origin.distanceToSquared(Pu)>(t.far-t.near)**2))&&(Iu.copy(r).invert(),Qi.copy(t.ray).applyMatrix4(Iu),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qi)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=b,E=M;_<E;_+=3){let C=a.getX(_),R=a.getX(_+1),P=a.getX(_+2);i=Ko(this,p,t,n,l,h,u,C,R,P),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let b=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);i=Ko(this,o,t,n,l,h,u,b,M,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=b,E=M;_<E;_+=3){let C=_,R=_+1,P=_+2;i=Ko(this,p,t,n,l,h,u,C,R,P),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let b=m,M=m+1,_=m+2;i=Ko(this,o,t,n,l,h,u,b,M,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function xp(s,t,e,n,i,r,o,a){let c;if(t.side===cn?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===mi,a),c===null)return null;Jo.copy(a),Jo.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Jo);return l<e.near||l>e.far?null:{distance:l,point:Jo.clone(),object:s}}function Ko(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Xo),s.getVertexPosition(c,qo),s.getVertexPosition(l,Yo);let h=xp(s,t,e,n,Xo,qo,Yo,Lu);if(h){let u=new L;ui.getBarycoord(Lu,Xo,qo,Yo,u),i&&(h.uv=ui.getInterpolatedAttribute(i,a,c,l,u,new ut)),r&&(h.uv1=ui.getInterpolatedAttribute(r,a,c,l,u,new ut)),o&&(h.normal=ui.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new L,materialIndex:0};ui.getNormal(Xo,qo,Yo,f.normal),h.face=f,h.barycoord=u}return h}var $n=class s extends Ee{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(u,2));function g(x,m,p,b,M,_,E,C,R,P,y){let S=_/R,A=E/P,D=_/2,N=E/2,k=C/2,z=R+1,V=P+1,K=0,G=0,ft=new L;for(let lt=0;lt<V;lt++){let bt=lt*A-N;for(let Wt=0;Wt<z;Wt++){let Jt=Wt*S-D;ft[x]=Jt*b,ft[m]=bt*M,ft[p]=k,l.push(ft.x,ft.y,ft.z),ft[x]=0,ft[m]=0,ft[p]=C>0?1:-1,h.push(ft.x,ft.y,ft.z),u.push(Wt/R),u.push(1-lt/P),K+=1}}for(let lt=0;lt<P;lt++)for(let bt=0;bt<R;bt++){let Wt=f+bt+z*lt,Jt=f+bt+z*(lt+1),$t=f+(bt+1)+z*(lt+1),Zt=f+(bt+1)+z*lt;c.push(Wt,Jt,Zt),c.push(Jt,$t,Zt),G+=6}a.addGroup(d,G,y),d+=G,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ps(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function nn(s){let t={};for(let e=0;e<s.length;e++){let n=ps(s[e]);for(let i in n)t[i]=n[i]}return t}function _p(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ph(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var Uf={clone:ps,merge:nn},yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yn=class extends _i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yp,this.fragmentShader=vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ps(t.uniforms),this.uniformsGroups=_p(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Or=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Li=new L,Du=new ut,Uu=new ut,tn=class extends Or{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(dl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fa*2*Math.atan(Math.tan(dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,Du,Uu),e.subVectors(Uu,Du)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(dl*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Bs=-90,ks=1,xa=class extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new tn(Bs,ks,t,e);i.layers=this.layers,this.add(i);let r=new tn(Bs,ks,t,e);r.layers=this.layers,this.add(r);let o=new tn(Bs,ks,t,e);o.layers=this.layers,this.add(o);let a=new tn(Bs,ks,t,e);a.layers=this.layers,this.add(a);let c=new tn(Bs,ks,t,e);c.layers=this.layers,this.add(c);let l=new tn(Bs,ks,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Br=class extends en{constructor(t=[],e=fs,n,i,r,o,a,c,l,h){super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_a=class extends Kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Br(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new $n(5,5,5),r=new yn({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:yi});r.uniforms.tEquirect.value=e;let o=new ke(i,r),a=e.minFilter;return e.minFilter===zi&&(e.minFilter=Vn),new xa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},fi=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mp={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mp)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new fi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var kr=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},zr=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},ya=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ua,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},an=new L,Vr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Se(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Se(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Jn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Jn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Jn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Jn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array),i=Se(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Se(e,this.array),n=Se(n,this.array),i=Se(i,this.array),r=Se(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ks=class extends _i{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},zs,Sr=new L,Vs=new L,Hs=new L,Gs=new ut,wr=new ut,Nf=new Ie,$o=new L,Tr=new L,jo=new L,Nu=new ut,Nl=new ut,Fu=new ut,Hr=class extends Ze{constructor(t=new Ks){if(super(),this.isSprite=!0,this.type="Sprite",zs===void 0){zs=new Ee;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ya(e,5);zs.setIndex([0,1,2,0,2,3]),zs.setAttribute("position",new Vr(n,3,0,!1)),zs.setAttribute("uv",new Vr(n,2,3,!1))}this.geometry=zs,this.material=t,this.center=new ut(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vs.setFromMatrixScale(this.matrixWorld),Nf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Hs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vs.multiplyScalar(-Hs.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Qo($o.set(-.5,-.5,0),Hs,o,Vs,i,r),Qo(Tr.set(.5,-.5,0),Hs,o,Vs,i,r),Qo(jo.set(.5,.5,0),Hs,o,Vs,i,r),Nu.set(0,0),Nl.set(1,0),Fu.set(1,1);let a=t.ray.intersectTriangle($o,Tr,jo,!1,Sr);if(a===null&&(Qo(Tr.set(-.5,.5,0),Hs,o,Vs,i,r),Nl.set(0,1),a=t.ray.intersectTriangle($o,jo,Tr,!1,Sr),a===null))return;let c=t.ray.origin.distanceTo(Sr);c<t.near||c>t.far||e.push({distance:c,point:Sr.clone(),uv:ui.getInterpolation(Sr,$o,Tr,jo,Nu,Nl,Fu,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Qo(s,t,e,n,i,r){Gs.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(wr.x=r*Gs.x-i*Gs.y,wr.y=i*Gs.x+r*Gs.y):wr.copy(Gs),s.copy(t),s.x+=wr.x,s.y+=wr.y,s.applyMatrix4(Nf)}var Fl=new L,bp=new L,Sp=new jt,Zn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Fl.subVectors(n,e).cross(bp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Fl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Sp.getNormalMatrix(t),i=this.coplanarPoint(Fl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ts=new Zs,wp=new ut(.5,.5),ta=new L,$s=class{constructor(t=new Zn,e=new Zn,n=new Zn,i=new Zn,r=new Zn,o=new Zn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],b=r[12],M=r[13],_=r[14],E=r[15];if(i[0].setComponents(l-o,d-h,p-g,E-b).normalize(),i[1].setComponents(l+o,d+h,p+g,E+b).normalize(),i[2].setComponents(l+a,d+u,p+x,E+M).normalize(),i[3].setComponents(l-a,d-u,p-x,E-M).normalize(),n)i[4].setComponents(c,f,m,_).normalize(),i[5].setComponents(l-c,d-f,p-m,E-_).normalize();else if(i[4].setComponents(l-c,d-f,p-m,E-_).normalize(),e===zn)i[5].setComponents(l+c,d+f,p+m,E+_).normalize();else if(e===Pr)i[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){ts.center.set(0,0,0);let e=wp.distanceTo(t.center);return ts.radius=.7071067811865476+e,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ta.x=i.normal.x>0?t.max.x:t.min.x,ta.y=i.normal.y>0?t.max.y:t.min.y,ta.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ta)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Gr=class extends en{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wr=class extends en{constructor(t,e,n=Vi,i,r,o,a=Cn,c=Cn,l,h=Xs,u=1){if(h!==Xs&&h!==rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Xr=class extends en{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var qr=class s extends Ee{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;b(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(d,2));function b(){let _=new L,E=new L,C=0,R=(e-t)/n;for(let P=0;P<=r;P++){let y=[],S=P/r,A=S*(e-t)+t;for(let D=0;D<=i;D++){let N=D/i,k=N*c+a,z=Math.sin(k),V=Math.cos(k);E.x=A*z,E.y=-S*n+m,E.z=A*V,u.push(E.x,E.y,E.z),_.set(z,R,V).normalize(),f.push(_.x,_.y,_.z),d.push(N,1-S),y.push(g++)}x.push(y)}for(let P=0;P<i;P++)for(let y=0;y<r;y++){let S=x[y][P],A=x[y+1][P],D=x[y+1][P+1],N=x[y][P+1];(t>0||y!==0)&&(h.push(S,A,N),C+=3),(e>0||y!==r-1)&&(h.push(A,D,N),C+=3)}l.addGroup(p,C,0),p+=C}function M(_){let E=g,C=new ut,R=new L,P=0,y=_===!0?t:e,S=_===!0?1:-1;for(let D=1;D<=i;D++)u.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),g++;let A=g;for(let D=0;D<=i;D++){let k=D/i*c+a,z=Math.cos(k),V=Math.sin(k);R.x=y*V,R.y=m*S,R.z=y*z,u.push(R.x,R.y,R.z),f.push(0,S,0),C.x=z*.5+.5,C.y=V*.5*S+.5,d.push(C.x,C.y),g++}for(let D=0;D<i;D++){let N=E+D,k=A+D;_===!0?h.push(k,k+1,N):h.push(k+1,k,N),P+=3}l.addGroup(p,P,_===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(o-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new ut:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,i=[],r=[],o=[],a=new L,c=new Ie;for(let d=0;d<=t;d++){let g=d/t;i[d]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(oe(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(oe(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},js=class extends vn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ut){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},va=class extends js{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function mh(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var ea=new L,Ol=new mh,Bl=new mh,kl=new mh,Fi=class extends vn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(ea.subVectors(i[0],i[1]).add(i[0]),l=ea);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(ea.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ea),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ol.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),Bl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),kl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Ol.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Bl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),kl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Ol.calc(c),Bl.calc(c),kl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ou(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function Tp(s,t){let e=1-s;return e*e*t}function Ep(s,t){return 2*(1-s)*s*t}function Ap(s,t){return s*s*t}function Ar(s,t,e,n){return Tp(s,t)+Ep(s,e)+Ap(s,n)}function Cp(s,t){let e=1-s;return e*e*e*t}function Rp(s,t){let e=1-s;return 3*e*e*s*t}function Ip(s,t){return 3*(1-s)*s*s*t}function Pp(s,t){return s*s*s*t}function Cr(s,t,e,n,i){return Cp(s,t)+Rp(s,e)+Ip(s,n)+Pp(s,i)}var Yr=class extends vn{constructor(t=new ut,e=new ut,n=new ut,i=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ut){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Cr(t,i.x,r.x,o.x,a.x),Cr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ma=class extends vn{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Cr(t,i.x,r.x,o.x,a.x),Cr(t,i.y,r.y,o.y,a.y),Cr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zr=class extends vn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends vn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jr=class extends vn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Ar(t,i.x,r.x,o.x),Ar(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kr=class extends vn{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Ar(t,i.x,r.x,o.x),Ar(t,i.y,r.y,o.y),Ar(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$r=class extends vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Ou(a,c.x,l.x,h.x,u.x),Ou(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ut().fromArray(i))}return this}},Sa=Object.freeze({__proto__:null,ArcCurve:va,CatmullRomCurve3:Fi,CubicBezierCurve:Yr,CubicBezierCurve3:Ma,EllipseCurve:js,LineCurve:Zr,LineCurve3:ba,QuadraticBezierCurve:Jr,QuadraticBezierCurve3:Kr,SplineCurve:$r}),wa=class extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Sa[i.type]().fromJSON(i))}return this}},jr=class extends wa{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Zr(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Jr(this.currentPoint.clone(),new ut(t,e),new ut(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Yr(this.currentPoint.clone(),new ut(t,e),new ut(n,i),new ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new $r(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){let l=new js(t,e,n,i,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Qs=class extends jr{constructor(t){super(t),this.uuid=di(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new jr().fromJSON(i))}return this}};function Lp(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Ff(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Op(s,t,r,e)),s.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<i;f+=e){let d=s[f],g=s[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Qr(r,o,e,a,c,l,0),o}function Ff(s,t,e,n,i){let r;if(i===Zp(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Bu(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Bu(o/n|0,s[o],s[o+1],r);return r&&tr(r,r.next)&&(eo(r),r=r.next),r}function os(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(tr(e,e.next)||Ue(e.prev,e,e.next)===0)){if(eo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Qr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Hp(s,n,i,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?Up(s,n,i,r):Dp(s)){t.push(c.i,s.i,l.i),eo(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Np(os(s),t),Qr(s,t,e,n,i,r,2)):o===2&&Fp(s,t,e,n,i,r):Qr(os(s),t,e,n,i,r,1);break}}}function Dp(s){let t=s.prev,e=s,n=s.next;if(Ue(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(i,r,o),u=Math.min(a,c,l),f=Math.max(i,r,o),d=Math.max(a,c,l),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&Er(i,a,r,c,o,l,g.x,g.y)&&Ue(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Up(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Ue(i,r,o)>=0)return!1;let a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),x=Math.max(a,c,l),m=Math.max(h,u,f),p=Xl(d,g,t,e,n),b=Xl(x,m,t,e,n),M=s.prevZ,_=s.nextZ;for(;M&&M.z>=p&&_&&_.z<=b;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==i&&M!==o&&Er(a,h,c,u,l,f,M.x,M.y)&&Ue(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Er(a,h,c,u,l,f,_.x,_.y)&&Ue(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=x&&M.y>=g&&M.y<=m&&M!==i&&M!==o&&Er(a,h,c,u,l,f,M.x,M.y)&&Ue(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=b;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Er(a,h,c,u,l,f,_.x,_.y)&&Ue(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Np(s,t){let e=s;do{let n=e.prev,i=e.next.next;!tr(n,i)&&Bf(n,e,e.next,i)&&to(n,i)&&to(i,n)&&(t.push(n.i,e.i,i.i),eo(e),eo(e.next),e=s=i),e=e.next}while(e!==s);return os(e)}function Fp(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Xp(o,a)){let c=kf(o,a);o=os(o,o.next),c=os(c,c.next),Qr(o,t,e,n,i,r,0),Qr(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Op(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=Ff(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(Wp(l))}i.sort(Bp);for(let r=0;r<i.length;r++)e=kp(i[r],e);return e}function Bp(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function kp(s,t){let e=zp(s,t);if(!e)return t;let n=kf(e,s);return os(n,n.next),os(e,e.next)}function zp(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(tr(s,e))return e;do{if(tr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Of(i<l?n:r,i,c,l,i<l?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);to(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Vp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Vp(s,t){return Ue(s.prev,s,t.prev)<0&&Ue(t.next,s,s.next)<0}function Hp(s,t,e,n){let i=s;do i.z===0&&(i.z=Xl(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Gp(i)}function Gp(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Xl(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Wp(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Of(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Er(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Of(s,t,e,n,i,r,o,a)}function Xp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!qp(s,t)&&(to(s,t)&&to(t,s)&&Yp(s,t)&&(Ue(s.prev,s,t.prev)||Ue(s,t.prev,t))||tr(s,t)&&Ue(s.prev,s,s.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function tr(s,t){return s.x===t.x&&s.y===t.y}function Bf(s,t,e,n){let i=ia(Ue(s,t,e)),r=ia(Ue(s,t,n)),o=ia(Ue(e,n,s)),a=ia(Ue(e,n,t));return!!(i!==r&&o!==a||i===0&&na(s,e,t)||r===0&&na(s,n,t)||o===0&&na(e,s,n)||a===0&&na(e,t,n))}function na(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ia(s){return s>0?1:s<0?-1:0}function qp(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Bf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function to(s,t){return Ue(s.prev,s,s.next)<0?Ue(s,t,s.next)>=0&&Ue(s,s.prev,t)>=0:Ue(s,t,s.prev)<0||Ue(s,s.next,t)<0}function Yp(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function kf(s,t){let e=ql(s.i,s.x,s.y),n=ql(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Bu(s,t,e,n){let i=ql(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function eo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ql(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zp(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Yl=class{static triangulate(t,e,n=2){return Lp(t,e,n)}},ns=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];ku(t),zu(n,t);let o=t.length;e.forEach(ku);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,zu(n,e[c]);let a=Yl.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function ku(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function zu(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var no=class s extends Ee{constructor(t=new Qs([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new se(i,3)),this.setAttribute("uv",new se(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Jp,M,_=!1,E,C,R,P;p&&(M=p.getSpacedPoints(h),_=!0,f=!1,E=p.computeFrenetFrames(h,!1),C=new L,R=new L,P=new L),f||(m=0,d=0,g=0,x=0);let y=a.extractPoints(l),S=y.shape,A=y.holes;if(!ns.isClockWise(S)){S=S.reverse();for(let nt=0,Q=A.length;nt<Q;nt++){let J=A[nt];ns.isClockWise(J)&&(A[nt]=J.reverse())}}function N(nt){let J=10000000000000001e-36,$=nt[0];for(let pt=1;pt<=nt.length;pt++){let st=pt%nt.length,mt=nt[st],Qt=mt.x-$.x,Kt=mt.y-$.y,T=Qt*Qt+Kt*Kt,v=Math.max(Math.abs(mt.x),Math.abs(mt.y),Math.abs($.x),Math.abs($.y)),B=J*v*v;if(T<=B){nt.splice(st,1),pt--;continue}$=mt}}N(S),A.forEach(N);let k=A.length,z=S;for(let nt=0;nt<k;nt++){let Q=A[nt];S=S.concat(Q)}function V(nt,Q,J){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(Q,J)}let K=S.length;function G(nt,Q,J){let $,pt,st,mt=nt.x-Q.x,Qt=nt.y-Q.y,Kt=J.x-nt.x,T=J.y-nt.y,v=mt*mt+Qt*Qt,B=mt*T-Qt*Kt;if(Math.abs(B)>Number.EPSILON){let q=Math.sqrt(v),it=Math.sqrt(Kt*Kt+T*T),Y=Q.x-Qt/q,Ut=Q.y+mt/q,ht=J.x-T/it,Pt=J.y+Kt/it,Lt=((ht-Y)*T-(Pt-Ut)*Kt)/(mt*T-Qt*Kt);$=Y+mt*Lt-nt.x,pt=Ut+Qt*Lt-nt.y;let rt=$*$+pt*pt;if(rt<=2)return new ut($,pt);st=Math.sqrt(rt/2)}else{let q=!1;mt>Number.EPSILON?Kt>Number.EPSILON&&(q=!0):mt<-Number.EPSILON?Kt<-Number.EPSILON&&(q=!0):Math.sign(Qt)===Math.sign(T)&&(q=!0),q?($=-Qt,pt=mt,st=Math.sqrt(v)):($=mt,pt=Qt,st=Math.sqrt(v/2))}return new ut($/st,pt/st)}let ft=[];for(let nt=0,Q=z.length,J=Q-1,$=nt+1;nt<Q;nt++,J++,$++)J===Q&&(J=0),$===Q&&($=0),ft[nt]=G(z[nt],z[J],z[$]);let lt=[],bt,Wt=ft.concat();for(let nt=0,Q=k;nt<Q;nt++){let J=A[nt];bt=[];for(let $=0,pt=J.length,st=pt-1,mt=$+1;$<pt;$++,st++,mt++)st===pt&&(st=0),mt===pt&&(mt=0),bt[$]=G(J[$],J[st],J[mt]);lt.push(bt),Wt=Wt.concat(bt)}let Jt;if(m===0)Jt=ns.triangulateShape(z,A);else{let nt=[],Q=[];for(let J=0;J<m;J++){let $=J/m,pt=d*Math.cos($*Math.PI/2),st=g*Math.sin($*Math.PI/2)+x;for(let mt=0,Qt=z.length;mt<Qt;mt++){let Kt=V(z[mt],ft[mt],st);Et(Kt.x,Kt.y,-pt),$===0&&nt.push(Kt)}for(let mt=0,Qt=k;mt<Qt;mt++){let Kt=A[mt];bt=lt[mt];let T=[];for(let v=0,B=Kt.length;v<B;v++){let q=V(Kt[v],bt[v],st);Et(q.x,q.y,-pt),$===0&&T.push(q)}$===0&&Q.push(T)}}Jt=ns.triangulateShape(nt,Q)}let $t=Jt.length,Zt=g+x;for(let nt=0;nt<K;nt++){let Q=f?V(S[nt],Wt[nt],Zt):S[nt];_?(R.copy(E.normals[0]).multiplyScalar(Q.x),C.copy(E.binormals[0]).multiplyScalar(Q.y),P.copy(M[0]).add(R).add(C),Et(P.x,P.y,P.z)):Et(Q.x,Q.y,0)}for(let nt=1;nt<=h;nt++)for(let Q=0;Q<K;Q++){let J=f?V(S[Q],Wt[Q],Zt):S[Q];_?(R.copy(E.normals[nt]).multiplyScalar(J.x),C.copy(E.binormals[nt]).multiplyScalar(J.y),P.copy(M[nt]).add(R).add(C),Et(P.x,P.y,P.z)):Et(J.x,J.y,u/h*nt)}for(let nt=m-1;nt>=0;nt--){let Q=nt/m,J=d*Math.cos(Q*Math.PI/2),$=g*Math.sin(Q*Math.PI/2)+x;for(let pt=0,st=z.length;pt<st;pt++){let mt=V(z[pt],ft[pt],$);Et(mt.x,mt.y,u+J)}for(let pt=0,st=A.length;pt<st;pt++){let mt=A[pt];bt=lt[pt];for(let Qt=0,Kt=mt.length;Qt<Kt;Qt++){let T=V(mt[Qt],bt[Qt],$);_?Et(T.x,T.y+M[h-1].y,M[h-1].x+J):Et(T.x,T.y,u+J)}}}Z(),et();function Z(){let nt=i.length/3;if(f){let Q=0,J=K*Q;for(let $=0;$<$t;$++){let pt=Jt[$];St(pt[2]+J,pt[1]+J,pt[0]+J)}Q=h+m*2,J=K*Q;for(let $=0;$<$t;$++){let pt=Jt[$];St(pt[0]+J,pt[1]+J,pt[2]+J)}}else{for(let Q=0;Q<$t;Q++){let J=Jt[Q];St(J[2],J[1],J[0])}for(let Q=0;Q<$t;Q++){let J=Jt[Q];St(J[0]+K*h,J[1]+K*h,J[2]+K*h)}}n.addGroup(nt,i.length/3-nt,0)}function et(){let nt=i.length/3,Q=0;vt(z,Q),Q+=z.length;for(let J=0,$=A.length;J<$;J++){let pt=A[J];vt(pt,Q),Q+=pt.length}n.addGroup(nt,i.length/3-nt,1)}function vt(nt,Q){let J=nt.length;for(;--J>=0;){let $=J,pt=J-1;pt<0&&(pt=nt.length-1);for(let st=0,mt=h+m*2;st<mt;st++){let Qt=K*st,Kt=K*(st+1),T=Q+$+Qt,v=Q+pt+Qt,B=Q+pt+Kt,q=Q+$+Kt;ne(T,v,B,q)}}}function Et(nt,Q,J){c.push(nt),c.push(Q),c.push(J)}function St(nt,Q,J){ue(nt),ue(Q),ue(J);let $=i.length/3,pt=b.generateTopUV(n,i,$-3,$-2,$-1);I(pt[0]),I(pt[1]),I(pt[2])}function ne(nt,Q,J,$){ue(nt),ue(Q),ue($),ue(Q),ue(J),ue($);let pt=i.length/3,st=b.generateSideWallUV(n,i,pt-6,pt-3,pt-2,pt-1);I(st[0]),I(st[1]),I(st[3]),I(st[1]),I(st[2]),I(st[3])}function ue(nt){i.push(c[nt*3+0]),i.push(c[nt*3+1]),i.push(c[nt*3+2])}function I(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Kp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Sa[i.type]().fromJSON(i)),new s(n,t.options)}},Jp={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new ut(r,o),new ut(a,c),new ut(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],g=t[i*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ut(o,1-c),new ut(l,1-u),new ut(f,1-g),new ut(x,1-p)]:[new ut(a,1-c),new ut(h,1-u),new ut(d,1-g),new ut(m,1-p)]}};function Kp(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var as=class s extends Ee{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let b=p*f-o;for(let M=0;M<l;M++){let _=M*u-r;g.push(_,-b,0),x.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let M=b+l*p,_=b+l*(p+1),E=b+1+l*(p+1),C=b+1+l*p;d.push(M,_,C),d.push(_,E,C)}this.setIndex(d),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Oi=class s extends Ee{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new L,f=new L,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let b=[],M=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let C=E/e;u.x=-t*Math.cos(i+C*r)*Math.sin(o+M*a),u.y=t*Math.cos(o+M*a),u.z=t*Math.sin(i+C*r)*Math.sin(o+M*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(C+_,1-M),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let M=h[p][b+1],_=h[p][b],E=h[p+1][b],C=h[p+1][b+1];(p!==0||o>0)&&d.push(M,_,C),(p!==n-1||c<Math.PI)&&d.push(_,E,C)}this.setIndex(d),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(x,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var io=class s extends Ee{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new L,u=new L,f=new L;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){let x=g/i*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/i),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){let x=(i+1)*d+g-1,m=(i+1)*(d-1)+g-1,p=(i+1)*(d-1)+g,b=(i+1)*d+g;o.push(x,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var cs=class s extends Ee{constructor(t=new Kr(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new ut,h=new L,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new se(u,3)),this.setAttribute("normal",new se(f,3)),this.setAttribute("uv",new se(d,2));function x(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),b(),p()}function m(M){h=t.getPointAt(M/e,h);let _=o.normals[M],E=o.binormals[M];for(let C=0;C<=i;C++){let R=C/i*Math.PI*2,P=Math.sin(R),y=-Math.cos(R);c.x=y*_.x+P*E.x,c.y=y*_.y+P*E.y,c.z=y*_.z+P*E.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let _=1;_<=i;_++){let E=(i+1)*(M-1)+(_-1),C=(i+1)*M+(_-1),R=(i+1)*M+_,P=(i+1)*(M-1)+_;g.push(E,C,P),g.push(C,R,P)}}function b(){for(let M=0;M<=e;M++)for(let _=0;_<=i;_++)l.x=M/e,l.y=_/i,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Sa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ls=class extends _i{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Bt(16777215),this.specular=new Bt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hh,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ta=class extends _i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ea=class extends _i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function sa(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function $p(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var hs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Aa=class extends hs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vl,endingEnd:Vl}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hl:r=t,a=2*e-n;break;case Gl:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Hl:o=t,c=2*n-e;break;case Gl:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,b=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,M=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+b*o[l+E]+M*o[c+E]+_*o[u+E];return r}},Ca=class extends hs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Ra=class extends hs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Mn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=sa(e,this.TimeBufferType),this.values=sa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:sa(t.times,Array),values:sa(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Aa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Rr:e=this.InterpolantFactoryMethodDiscrete;break;case ha:e=this.InterpolantFactoryMethodLinear;break;case ra:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return ha;case this.InterpolantFactoryMethodSmooth:return ra}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&$p(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ra,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=ha;var Bi=class extends Mn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Rr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends Mn{constructor(t,e,n,i){super(t,e,n,i)}};Ia.prototype.ValueTypeName="color";var Pa=class extends Mn{constructor(t,e,n,i){super(t,e,n,i)}};Pa.prototype.ValueTypeName="number";var La=class extends hs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)xi.slerpFlat(r,0,o,l-a,o,l,c);return r}},so=class extends Mn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new La(this.times,this.values,this.getValueSize(),t)}};so.prototype.ValueTypeName="quaternion";so.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends Mn{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Rr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends Mn{constructor(t,e,n,i){super(t,e,n,i)}};Da.prototype.ValueTypeName="vector";var Ua=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},zf=new Ua,Na=class{constructor(t){this.manager=t!==void 0?t:zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Na.DEFAULT_MATERIAL_NAME="__DEFAULT";var ro=class extends Ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},oo=class extends ro{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},zl=new Ie,Vu=new L,Hu=new L,Zl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Vu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vu),Hu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Hu),e.updateMatrixWorld(),zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var us=class extends Or{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Jl=class extends Zl{constructor(){super(new us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},er=class extends ro{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new Jl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Fa=class extends tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var gh="\\[\\]\\.:\\/",jp=new RegExp("["+gh+"]","g"),xh="[^"+gh+"]",Qp="[^"+gh.replace("\\.","")+"]",t0=/((?:WC+[\/:])*)/.source.replace("WC",xh),e0=/(WCOD+)?/.source.replace("WCOD",Qp),n0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),i0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),s0=new RegExp("^"+t0+e0+n0+i0+"$"),r0=["material","materials","bones","map"],Kl=class{constructor(t,e,n){let i=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jp,"")}static parseTrackName(t){let e=s0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);r0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=Kl;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var G_=new Float32Array(1);function _h(s,t,e,n){let i=o0(n);switch(e){case oh:return s*t;case ch:return s*t/i.components*i.byteLength;case $a:return s*t/i.components*i.byteLength;case lh:return s*t*2/i.components*i.byteLength;case ja:return s*t*2/i.components*i.byteLength;case ah:return s*t*3/i.components*i.byteLength;case In:return s*t*4/i.components*i.byteLength;case Qa:return s*t*4/i.components*i.byteLength;case ho:case uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case fo:case po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ec:case ic:return Math.max(s,16)*Math.max(t,8)/4;case tc:case nc:return Math.max(s,8)*Math.max(t,8)/2;case sc:case rc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case oc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ac:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case cc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case lc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case hc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case uc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case fc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case dc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case pc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case mc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case gc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case xc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case _c:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case yc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case vc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Mc:case bc:case Sc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case wc:case Tc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ec:case Ac:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function o0(s){switch(s){case Gn:case nh:return{byteLength:1,components:1};case nr:case ih:case ir:return{byteLength:2,components:1};case Ja:case Ka:return{byteLength:2,components:4};case Vi:case Za:case Qn:return{byteLength:4,components:1};case sh:case rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function hd(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function c0(s){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var l0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h0=`#ifdef USE_ALPHAHASH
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
#endif`,u0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m0=`#ifdef USE_AOMAP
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
#endif`,g0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x0=`#ifdef USE_BATCHING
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
#endif`,_0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,v0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,b0=`#ifdef USE_IRIDESCENCE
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
#endif`,S0=`#ifdef USE_BUMPMAP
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,L0=`#define PI 3.141592653589793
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
} // validated`,D0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,U0=`vec3 transformedNormal = objectNormal;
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
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k0="gl_FragColor = linearToOutputTexel( gl_FragColor );",z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,K0=`#ifdef USE_GRADIENTMAP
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
}`,$0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tm=`uniform bool receiveShadow;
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
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,om=`PhysicalMaterial material;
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
#endif`,am=`struct PhysicalMaterial {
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
}`,cm=`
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
#endif`,lm=`#if defined( RE_IndirectDiffuse )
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
#endif`,hm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_m=`#if defined( USE_POINTS_UV )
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
#endif`,ym=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wm=`#ifdef USE_MORPHTARGETS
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
#endif`,Tm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Am=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pm=`#ifdef USE_NORMALMAP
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
#endif`,Lm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Um=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Om=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,km=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ym=`float getShadowMask() {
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
}`,Zm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jm=`#ifdef USE_SKINNING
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
#endif`,Km=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$m=`#ifdef USE_SKINNING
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
#endif`,jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ng=`#ifdef USE_TRANSMISSION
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
#endif`,ig=`#ifdef USE_TRANSMISSION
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lg=`uniform sampler2D t2D;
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ug=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`#include <common>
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
}`,mg=`#if DEPTH_PACKING == 3200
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
}`,gg=`#define DISTANCE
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
}`,xg=`#define DISTANCE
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`uniform float scale;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,bg=`#include <common>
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
}`,Sg=`uniform vec3 diffuse;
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
}`,wg=`#define LAMBERT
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
}`,Tg=`#define LAMBERT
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
}`,Eg=`#define MATCAP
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
}`,Ag=`#define MATCAP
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
}`,Cg=`#define NORMAL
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
}`,Rg=`#define NORMAL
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
}`,Ig=`#define PHONG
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
}`,Pg=`#define PHONG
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
}`,Lg=`#define STANDARD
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
}`,Dg=`#define STANDARD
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
}`,Ug=`#define TOON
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
}`,Ng=`#define TOON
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
}`,Fg=`uniform float size;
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
}`,Og=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,kg=`uniform vec3 color;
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
}`,zg=`uniform float rotation;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:l0,alphahash_pars_fragment:h0,alphamap_fragment:u0,alphamap_pars_fragment:f0,alphatest_fragment:d0,alphatest_pars_fragment:p0,aomap_fragment:m0,aomap_pars_fragment:g0,batching_pars_vertex:x0,batching_vertex:_0,begin_vertex:y0,beginnormal_vertex:v0,bsdfs:M0,iridescence_fragment:b0,bumpmap_pars_fragment:S0,clipping_planes_fragment:w0,clipping_planes_pars_fragment:T0,clipping_planes_pars_vertex:E0,clipping_planes_vertex:A0,color_fragment:C0,color_pars_fragment:R0,color_pars_vertex:I0,color_vertex:P0,common:L0,cube_uv_reflection_fragment:D0,defaultnormal_vertex:U0,displacementmap_pars_vertex:N0,displacementmap_vertex:F0,emissivemap_fragment:O0,emissivemap_pars_fragment:B0,colorspace_fragment:k0,colorspace_pars_fragment:z0,envmap_fragment:V0,envmap_common_pars_fragment:H0,envmap_pars_fragment:G0,envmap_pars_vertex:W0,envmap_physical_pars_fragment:em,envmap_vertex:X0,fog_vertex:q0,fog_pars_vertex:Y0,fog_fragment:Z0,fog_pars_fragment:J0,gradientmap_pars_fragment:K0,lightmap_pars_fragment:$0,lights_lambert_fragment:j0,lights_lambert_pars_fragment:Q0,lights_pars_begin:tm,lights_toon_fragment:nm,lights_toon_pars_fragment:im,lights_phong_fragment:sm,lights_phong_pars_fragment:rm,lights_physical_fragment:om,lights_physical_pars_fragment:am,lights_fragment_begin:cm,lights_fragment_maps:lm,lights_fragment_end:hm,logdepthbuf_fragment:um,logdepthbuf_pars_fragment:fm,logdepthbuf_pars_vertex:dm,logdepthbuf_vertex:pm,map_fragment:mm,map_pars_fragment:gm,map_particle_fragment:xm,map_particle_pars_fragment:_m,metalnessmap_fragment:ym,metalnessmap_pars_fragment:vm,morphinstance_vertex:Mm,morphcolor_vertex:bm,morphnormal_vertex:Sm,morphtarget_pars_vertex:wm,morphtarget_vertex:Tm,normal_fragment_begin:Em,normal_fragment_maps:Am,normal_pars_fragment:Cm,normal_pars_vertex:Rm,normal_vertex:Im,normalmap_pars_fragment:Pm,clearcoat_normal_fragment_begin:Lm,clearcoat_normal_fragment_maps:Dm,clearcoat_pars_fragment:Um,iridescence_pars_fragment:Nm,opaque_fragment:Fm,packing:Om,premultiplied_alpha_fragment:Bm,project_vertex:km,dithering_fragment:zm,dithering_pars_fragment:Vm,roughnessmap_fragment:Hm,roughnessmap_pars_fragment:Gm,shadowmap_pars_fragment:Wm,shadowmap_pars_vertex:Xm,shadowmap_vertex:qm,shadowmask_pars_fragment:Ym,skinbase_vertex:Zm,skinning_pars_vertex:Jm,skinning_vertex:Km,skinnormal_vertex:$m,specularmap_fragment:jm,specularmap_pars_fragment:Qm,tonemapping_fragment:tg,tonemapping_pars_fragment:eg,transmission_fragment:ng,transmission_pars_fragment:ig,uv_pars_fragment:sg,uv_pars_vertex:rg,uv_vertex:og,worldpos_vertex:ag,background_vert:cg,background_frag:lg,backgroundCube_vert:hg,backgroundCube_frag:ug,cube_vert:fg,cube_frag:dg,depth_vert:pg,depth_frag:mg,distanceRGBA_vert:gg,distanceRGBA_frag:xg,equirect_vert:_g,equirect_frag:yg,linedashed_vert:vg,linedashed_frag:Mg,meshbasic_vert:bg,meshbasic_frag:Sg,meshlambert_vert:wg,meshlambert_frag:Tg,meshmatcap_vert:Eg,meshmatcap_frag:Ag,meshnormal_vert:Cg,meshnormal_frag:Rg,meshphong_vert:Ig,meshphong_frag:Pg,meshphysical_vert:Lg,meshphysical_frag:Dg,meshtoon_vert:Ug,meshtoon_frag:Ng,points_vert:Fg,points_frag:Og,shadow_vert:Bg,shadow_frag:kg,sprite_vert:zg,sprite_frag:Vg},xt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},ti={basic:{uniforms:nn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:nn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:nn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:nn([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:nn([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:nn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:nn([xt.points,xt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:nn([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:nn([xt.common,xt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:nn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:nn([xt.sprite,xt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:nn([xt.common,xt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:nn([xt.lights,xt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};ti.physical={uniforms:nn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Cc={r:0,b:0,g:0},ms=new Hn,Hg=new Ie;function Gg(s,t,e,n,i,r,o){let a=new Bt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function x(M){let _=!1,E=g(M);E===null?p(a,c):E&&E.isColor&&(p(E,1),_=!0);let C=s.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(M,_){let E=g(_);E&&(E.isCubeTexture||E.mapping===co)?(h===void 0&&(h=new ke(new $n(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:ps(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),ms.copy(_.backgroundRotation),ms.x*=-1,ms.y*=-1,ms.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(ms)),h.material.toneMapped=fe.getTransfer(E.colorSpace)!==ye,(u!==E||f!==E.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=E,f=E.version,d=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new ke(new as(2,2),new yn({name:"BackgroundMaterial",uniforms:ps(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=fe.getTransfer(E.colorSpace)!==ye,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||f!==E.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=E,f=E.version,d=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,_){M.getRGB(Cc,ph(s)),n.buffers.color.setClear(Cc.r,Cc.g,Cc.b,_,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:x,addToRenderList:m,dispose:b}}function Wg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(S,A,D,N,k){let z=!1,V=u(N,D,A);r!==V&&(r=V,l(r.object)),z=d(S,N,D,k),z&&g(S,N,D,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,_(S,A,D,N),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function u(S,A,D){let N=D.wireframe===!0,k=n[S.id];k===void 0&&(k={},n[S.id]=k);let z=k[A.id];z===void 0&&(z={},k[A.id]=z);let V=z[N];return V===void 0&&(V=f(c()),z[N]=V),V}function f(S){let A=[],D=[],N=[];for(let k=0;k<e;k++)A[k]=0,D[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:D,attributeDivisors:N,object:S,attributes:{},index:null}}function d(S,A,D,N){let k=r.attributes,z=A.attributes,V=0,K=D.getAttributes();for(let G in K)if(K[G].location>=0){let lt=k[G],bt=z[G];if(bt===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(bt=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(bt=S.instanceColor)),lt===void 0||lt.attribute!==bt||bt&&lt.data!==bt.data)return!0;V++}return r.attributesNum!==V||r.index!==N}function g(S,A,D,N){let k={},z=A.attributes,V=0,K=D.getAttributes();for(let G in K)if(K[G].location>=0){let lt=z[G];lt===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(lt=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(lt=S.instanceColor));let bt={};bt.attribute=lt,lt&&lt.data&&(bt.data=lt.data),k[G]=bt,V++}r.attributes=k,r.attributesNum=V,r.index=N}function x(){let S=r.newAttributes;for(let A=0,D=S.length;A<D;A++)S[A]=0}function m(S){p(S,0)}function p(S,A){let D=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;D[S]=1,N[S]===0&&(s.enableVertexAttribArray(S),N[S]=1),k[S]!==A&&(s.vertexAttribDivisor(S,A),k[S]=A)}function b(){let S=r.newAttributes,A=r.enabledAttributes;for(let D=0,N=A.length;D<N;D++)A[D]!==S[D]&&(s.disableVertexAttribArray(D),A[D]=0)}function M(S,A,D,N,k,z,V){V===!0?s.vertexAttribIPointer(S,A,D,k,z):s.vertexAttribPointer(S,A,D,N,k,z)}function _(S,A,D,N){x();let k=N.attributes,z=D.getAttributes(),V=A.defaultAttributeValues;for(let K in z){let G=z[K];if(G.location>=0){let ft=k[K];if(ft===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(ft=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(ft=S.instanceColor)),ft!==void 0){let lt=ft.normalized,bt=ft.itemSize,Wt=t.get(ft);if(Wt===void 0)continue;let Jt=Wt.buffer,$t=Wt.type,Zt=Wt.bytesPerElement,Z=$t===s.INT||$t===s.UNSIGNED_INT||ft.gpuType===Za;if(ft.isInterleavedBufferAttribute){let et=ft.data,vt=et.stride,Et=ft.offset;if(et.isInstancedInterleavedBuffer){for(let St=0;St<G.locationSize;St++)p(G.location+St,et.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let St=0;St<G.locationSize;St++)m(G.location+St);s.bindBuffer(s.ARRAY_BUFFER,Jt);for(let St=0;St<G.locationSize;St++)M(G.location+St,bt/G.locationSize,$t,lt,vt*Zt,(Et+bt/G.locationSize*St)*Zt,Z)}else{if(ft.isInstancedBufferAttribute){for(let et=0;et<G.locationSize;et++)p(G.location+et,ft.meshPerAttribute);S.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let et=0;et<G.locationSize;et++)m(G.location+et);s.bindBuffer(s.ARRAY_BUFFER,Jt);for(let et=0;et<G.locationSize;et++)M(G.location+et,bt/G.locationSize,$t,lt,bt*Zt,bt/G.locationSize*et*Zt,Z)}}else if(V!==void 0){let lt=V[K];if(lt!==void 0)switch(lt.length){case 2:s.vertexAttrib2fv(G.location,lt);break;case 3:s.vertexAttrib3fv(G.location,lt);break;case 4:s.vertexAttrib4fv(G.location,lt);break;default:s.vertexAttrib1fv(G.location,lt)}}}}b()}function E(){P();for(let S in n){let A=n[S];for(let D in A){let N=A[D];for(let k in N)h(N[k].object),delete N[k];delete A[D]}delete n[S]}}function C(S){if(n[S.id]===void 0)return;let A=n[S.id];for(let D in A){let N=A[D];for(let k in N)h(N[k].object),delete N[k];delete A[D]}delete n[S.id]}function R(S){for(let A in n){let D=n[A];if(D[S.id]===void 0)continue;let N=D[S.id];for(let k in N)h(N[k].object),delete N[k];delete D[S.id]}}function P(){y(),o=!0,r!==i&&(r=i,l(r.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function Xg(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function qg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(R){return!(R!==In&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===ir&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Gn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Qn&&!P)}function c(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,C=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:E,maxSamples:C}}function Yg(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Zn,a=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{let b=r?0:n,M=b*4,_=p.clippingState||null;c.value=_,_=h(g,f,M,d);for(let E=0;E!==M;++E)_[E]=e[E];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=d;M!==x;++M,_+=4)o.copy(u[M]).applyMatrix4(b,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Zg(s){let t=new WeakMap;function e(o,a){return a===Xa?o.mapping=fs:a===qa&&(o.mapping=ds),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Xa||a===qa)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new _a(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ar=4,Vf=[.125,.215,.35,.446,.526,.582],_s=20,yh=new us,Hf=new Bt,vh=null,Mh=0,bh=0,Sh=!1,xs=(1+Math.sqrt(5))/2,or=1/xs,Gf=[new L(-xs,or,0),new L(xs,or,0),new L(-or,0,xs),new L(or,0,xs),new L(0,xs,-or),new L(0,xs,or),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Jg=new L,Pc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=Jg}=r;vh=this._renderer.getRenderTarget(),Mh=this._renderer.getActiveCubeFace(),bh=this._renderer.getActiveMipmapLevel(),Sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,i,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(vh,Mh,bh),this._renderer.xr.enabled=Sh,t.scissorTest=!1,Rc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fs||t.mapping===ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vh=this._renderer.getRenderTarget(),Mh=this._renderer.getActiveCubeFace(),bh=this._renderer.getActiveMipmapLevel(),Sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:ir,format:In,colorSpace:rs,depthBuffer:!1},i=Wf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kg(r)),this._blurMaterial=$g(r,t,e)}return i}_compileMaterial(t){let e=new ke(this._lodPlanes[0],t);this._renderer.compile(e,yh)}_sceneToCubeUV(t,e,n,i,r){let c=new tn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Hf),u.toneMapping=vi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new Rn({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),m=new ke(new $n,x),p=!1,b=t.background;b?b.isColor&&(x.color.copy(b),t.background=null,p=!0):(x.color.copy(Hf),p=!0);for(let M=0;M<6;M++){let _=M%3;_===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[M],r.y,r.z)):_===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[M]));let E=this._cubeSize;Rc(i,_*E,M>2?E:0,E,E),u.setRenderTarget(i),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=b}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===fs||t.mapping===ds;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=qf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xf());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new ke(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Rc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,yh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Gf[(i-r-1)%Gf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ke(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*_s-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):_s;m>_s&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_s}`);let p=[],b=0;for(let R=0;R<_s;++R){let P=R/x,y=Math.exp(-P*P/2);p.push(y),R===0?b+=y:R<m&&(b+=2*y)}for(let R=0;R<p.length;R++)p[R]=p[R]/b;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;let _=this._sizeLods[i],E=3*_*(i>M-ar?i-M+ar:0),C=4*(this._cubeSize-_);Rc(e,E,C,3*_,2*_),c.setRenderTarget(e),c.render(u,yh)}};function Kg(s){let t=[],e=[],n=[],i=s,r=s-ar+1+Vf.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-ar?c=Vf[o-s+ar-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,b=new Float32Array(x*g*d),M=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let C=0;C<d;C++){let R=C%3*2/3-1,P=C>2?0:-1,y=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];b.set(y,x*g*C),M.set(f,m*g*C);let S=[C,C,C,C,C,C];_.set(S,p*g*C)}let E=new Ee;E.setAttribute("position",new un(b,x)),E.setAttribute("uv",new un(M,m)),E.setAttribute("faceIndex",new un(_,p)),t.push(E),i>ar&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Wf(s,t,e){let n=new Kn(s,t,e);return n.texture.mapping=co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Rc(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function $g(s,t,e){let n=new Float32Array(_s),i=new L(0,1,0);return new yn({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Dh(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Xf(){return new yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dh(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function qf(){return new yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Dh(){return`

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
	`}function jg(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Xa||c===qa,h=c===fs||c===ds;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Pc(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new Pc(s)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Qg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&qs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function t1(s,t,e,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)t.update(f[d],s.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let b=d.array;x=d.version;for(let M=0,_=b.length;M<_;M+=3){let E=b[M+0],C=b[M+1],R=b[M+2];f.push(E,C,C,R,R,E)}}else if(g!==void 0){let b=g.array;x=g.version;for(let M=0,_=b.length/3-1;M<_;M+=3){let E=M+0,C=M+1,R=M+2;f.push(E,C,C,R,R,E)}}else return;let m=new(dh(f)?Fr:Nr)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function e1(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*x[b];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function n1(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function i1(s,t,e){let n=new WeakMap,i=new Ne;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let y=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let _=a.attributes.position.count*M,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let C=new Float32Array(_*E*4*u),R=new Dr(C,_,E,u);R.type=Qn,R.needsUpdate=!0;let P=M*4;for(let S=0;S<u;S++){let A=m[S],D=p[S],N=b[S],k=_*E*4*S;for(let z=0;z<A.count;z++){let V=z*P;d===!0&&(i.fromBufferAttribute(A,z),C[k+V+0]=i.x,C[k+V+1]=i.y,C[k+V+2]=i.z,C[k+V+3]=0),g===!0&&(i.fromBufferAttribute(D,z),C[k+V+4]=i.x,C[k+V+5]=i.y,C[k+V+6]=i.z,C[k+V+7]=0),x===!0&&(i.fromBufferAttribute(N,z),C[k+V+8]=i.x,C[k+V+9]=i.y,C[k+V+10]=i.z,C[k+V+11]=N.itemSize===4?i.w:1)}}f={count:u,texture:R,size:new ut(_,E)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function s1(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return u}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var ud=new en,Yf=new Wr(1,1),fd=new Dr,dd=new ma,pd=new Br,Zf=[],Jf=[],Kf=new Float32Array(16),$f=new Float32Array(9),jf=new Float32Array(4);function lr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Zf[i];if(r===void 0&&(r=new Float32Array(i),Zf[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function He(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ge(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Dc(s,t){let e=Jf[t];e===void 0&&(e=new Int32Array(t),Jf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function r1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function o1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;s.uniform2fv(this.addr,t),Ge(e,t)}}function a1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;s.uniform3fv(this.addr,t),Ge(e,t)}}function c1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;s.uniform4fv(this.addr,t),Ge(e,t)}}function l1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;jf.set(n),s.uniformMatrix2fv(this.addr,!1,jf),Ge(e,n)}}function h1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;$f.set(n),s.uniformMatrix3fv(this.addr,!1,$f),Ge(e,n)}}function u1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(He(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(He(e,n))return;Kf.set(n),s.uniformMatrix4fv(this.addr,!1,Kf),Ge(e,n)}}function f1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function d1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;s.uniform2iv(this.addr,t),Ge(e,t)}}function p1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;s.uniform3iv(this.addr,t),Ge(e,t)}}function m1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;s.uniform4iv(this.addr,t),Ge(e,t)}}function g1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function x1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;s.uniform2uiv(this.addr,t),Ge(e,t)}}function _1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;s.uniform3uiv(this.addr,t),Ge(e,t)}}function y1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;s.uniform4uiv(this.addr,t),Ge(e,t)}}function v1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Yf.compareFunction=uh,r=Yf):r=ud,e.setTexture2D(t||r,i)}function M1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||dd,i)}function b1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||pd,i)}function S1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||fd,i)}function w1(s){switch(s){case 5126:return r1;case 35664:return o1;case 35665:return a1;case 35666:return c1;case 35674:return l1;case 35675:return h1;case 35676:return u1;case 5124:case 35670:return f1;case 35667:case 35671:return d1;case 35668:case 35672:return p1;case 35669:case 35673:return m1;case 5125:return g1;case 36294:return x1;case 36295:return _1;case 36296:return y1;case 35678:case 36198:case 36298:case 36306:case 35682:return v1;case 35679:case 36299:case 36307:return M1;case 35680:case 36300:case 36308:case 36293:return b1;case 36289:case 36303:case 36311:case 36292:return S1}}function T1(s,t){s.uniform1fv(this.addr,t)}function E1(s,t){let e=lr(t,this.size,2);s.uniform2fv(this.addr,e)}function A1(s,t){let e=lr(t,this.size,3);s.uniform3fv(this.addr,e)}function C1(s,t){let e=lr(t,this.size,4);s.uniform4fv(this.addr,e)}function R1(s,t){let e=lr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function I1(s,t){let e=lr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function P1(s,t){let e=lr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function L1(s,t){s.uniform1iv(this.addr,t)}function D1(s,t){s.uniform2iv(this.addr,t)}function U1(s,t){s.uniform3iv(this.addr,t)}function N1(s,t){s.uniform4iv(this.addr,t)}function F1(s,t){s.uniform1uiv(this.addr,t)}function O1(s,t){s.uniform2uiv(this.addr,t)}function B1(s,t){s.uniform3uiv(this.addr,t)}function k1(s,t){s.uniform4uiv(this.addr,t)}function z1(s,t,e){let n=this.cache,i=t.length,r=Dc(e,i);He(n,r)||(s.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||ud,r[o])}function V1(s,t,e){let n=this.cache,i=t.length,r=Dc(e,i);He(n,r)||(s.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||dd,r[o])}function H1(s,t,e){let n=this.cache,i=t.length,r=Dc(e,i);He(n,r)||(s.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||pd,r[o])}function G1(s,t,e){let n=this.cache,i=t.length,r=Dc(e,i);He(n,r)||(s.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||fd,r[o])}function W1(s){switch(s){case 5126:return T1;case 35664:return E1;case 35665:return A1;case 35666:return C1;case 35674:return R1;case 35675:return I1;case 35676:return P1;case 5124:case 35670:return L1;case 35667:case 35671:return D1;case 35668:case 35672:return U1;case 35669:case 35673:return N1;case 5125:return F1;case 36294:return O1;case 36295:return B1;case 36296:return k1;case 35678:case 36198:case 36298:case 36306:case 35682:return z1;case 35679:case 36299:case 36307:return V1;case 35680:case 36300:case 36308:case 36293:return H1;case 36289:case 36303:case 36311:case 36292:return G1}}var Th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=w1(e.type)}},Eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=W1(e.type)}},Ah=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},wh=/(\w+)(\])?(\[|\.)?/g;function Qf(s,t){s.seq.push(t),s.map[t.id]=t}function X1(s,t,e){let n=s.name,i=n.length;for(wh.lastIndex=0;;){let r=wh.exec(n),o=wh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Qf(e,l===void 0?new Th(a,s,t):new Eh(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Ah(a),Qf(e,u)),e=u}}}var cr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);X1(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function td(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var q1=37297,Y1=0;function Z1(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var ed=new jt;function J1(s){fe._getMatrix(ed,fe.workingColorSpace,s);let t=`mat3( ${ed.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(s)){case Ir:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function nd(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Z1(s.getShaderSource(t),a)}else return r}function K1(s,t){let e=J1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function $1(s,t){let e;switch(t){case df:e="Linear";break;case pf:e="Reinhard";break;case mf:e="Cineon";break;case gf:e="ACESFilmic";break;case _f:e="AgX";break;case yf:e="Neutral";break;case xf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ic=new L;function j1(){fe.getLuminanceCoefficients(Ic);let s=Ic.x.toFixed(4),t=Ic.y.toFixed(4),e=Ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mo).join(`
`)}function tx(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ex(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function mo(s){return s!==""}function id(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ch(s){return s.replace(nx,sx)}var ix=new Map;function sx(s,t){let e=ie[t];if(e===void 0){let n=ix.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ch(e)}var rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rd(s){return s.replace(rx,ox)}function ox(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function od(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function ax(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===jl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Xu?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===jn&&(t="SHADOWMAP_TYPE_VSM"),t}function cx(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case fs:case ds:t="ENVMAP_TYPE_CUBE";break;case co:t="ENVMAP_TYPE_CUBE_UV";break}return t}function lx(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ds:t="ENVMAP_MODE_REFRACTION";break}return t}function hx(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Wa:t="ENVMAP_BLENDING_MULTIPLY";break;case uf:t="ENVMAP_BLENDING_MIX";break;case ff:t="ENVMAP_BLENDING_ADD";break}return t}function ux(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function fx(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=ax(e),l=cx(e),h=lx(e),u=hx(e),f=ux(e),d=Q1(e),g=tx(r),x=i.createProgram(),m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(mo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(mo).join(`
`),p.length>0&&(p+=`
`)):(m=[od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mo).join(`
`),p=[od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?ie.tonemapping_pars_fragment:"",e.toneMapping!==vi?$1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,K1("linearToOutputTexel",e.outputColorSpace),j1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mo).join(`
`)),o=Ch(o),o=id(o,e),o=sd(o,e),a=Ch(a),a=id(a,e),a=sd(a,e),o=rd(o),a=rd(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=b+m+o,_=b+p+a,E=td(i,i.VERTEX_SHADER,M),C=td(i,i.FRAGMENT_SHADER,_);i.attachShader(x,E),i.attachShader(x,C),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function R(A){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(x)||"",N=i.getShaderInfoLog(E)||"",k=i.getShaderInfoLog(C)||"",z=D.trim(),V=N.trim(),K=k.trim(),G=!0,ft=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,E,C);else{let lt=nd(i,E,"vertex"),bt=nd(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+lt+`
`+bt)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(V===""||K==="")&&(ft=!1);ft&&(A.diagnostics={runnable:G,programLog:z,vertexShader:{log:V,prefix:m},fragmentShader:{log:K,prefix:p}})}i.deleteShader(E),i.deleteShader(C),P=new cr(i,x),y=ex(i,x)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let y;this.getAttributes=function(){return y===void 0&&R(this),y};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(x,q1)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Y1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=C,this}var dx=0,Rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ih(t),e.set(t,n)),n}},Ih=class{constructor(t){this.id=dx++,this.code=t,this.usedTimes=0}};function px(s,t,e,n,i,r,o){let a=new Ur,c=new Rh,l=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,S,A,D,N){let k=D.fog,z=N.geometry,V=y.isMeshStandardMaterial?D.environment:null,K=(y.isMeshStandardMaterial?e:t).get(y.envMap||V),G=K&&K.mapping===co?K.image.height:null,ft=g[y.type];y.precision!==null&&(d=i.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let lt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,bt=lt!==void 0?lt.length:0,Wt=0;z.morphAttributes.position!==void 0&&(Wt=1),z.morphAttributes.normal!==void 0&&(Wt=2),z.morphAttributes.color!==void 0&&(Wt=3);let Jt,$t,Zt,Z;if(ft){let _e=ti[ft];Jt=_e.vertexShader,$t=_e.fragmentShader}else Jt=y.vertexShader,$t=y.fragmentShader,c.update(y),Zt=c.getVertexShaderID(y),Z=c.getFragmentShaderID(y);let et=s.getRenderTarget(),vt=s.state.buffers.depth.getReversed(),Et=N.isInstancedMesh===!0,St=N.isBatchedMesh===!0,ne=!!y.map,ue=!!y.matcap,I=!!K,nt=!!y.aoMap,Q=!!y.lightMap,J=!!y.bumpMap,$=!!y.normalMap,pt=!!y.displacementMap,st=!!y.emissiveMap,mt=!!y.metalnessMap,Qt=!!y.roughnessMap,Kt=y.anisotropy>0,T=y.clearcoat>0,v=y.dispersion>0,B=y.iridescence>0,q=y.sheen>0,it=y.transmission>0,Y=Kt&&!!y.anisotropyMap,Ut=T&&!!y.clearcoatMap,ht=T&&!!y.clearcoatNormalMap,Pt=T&&!!y.clearcoatRoughnessMap,Lt=B&&!!y.iridescenceMap,rt=B&&!!y.iridescenceThicknessMap,Mt=q&&!!y.sheenColorMap,Xt=q&&!!y.sheenRoughnessMap,Ft=!!y.specularMap,_t=!!y.specularColorMap,ee=!!y.specularIntensityMap,U=it&&!!y.transmissionMap,ct=it&&!!y.thicknessMap,gt=!!y.gradientMap,Rt=!!y.alphaMap,ot=y.alphaTest>0,tt=!!y.alphaHash,Dt=!!y.extensions,te=vi;y.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(te=s.toneMapping);let Te={shaderID:ft,shaderType:y.type,shaderName:y.name,vertexShader:Jt,fragmentShader:$t,defines:y.defines,customVertexShaderID:Zt,customFragmentShaderID:Z,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:St,batchingColor:St&&N._colorsTexture!==null,instancing:Et,instancingColor:Et&&N.instanceColor!==null,instancingMorph:Et&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:et===null?s.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:rs,alphaToCoverage:!!y.alphaToCoverage,map:ne,matcap:ue,envMap:I,envMapMode:I&&K.mapping,envMapCubeUVHeight:G,aoMap:nt,lightMap:Q,bumpMap:J,normalMap:$,displacementMap:f&&pt,emissiveMap:st,normalMapObjectSpace:$&&y.normalMapType===Sf,normalMapTangentSpace:$&&y.normalMapType===hh,metalnessMap:mt,roughnessMap:Qt,anisotropy:Kt,anisotropyMap:Y,clearcoat:T,clearcoatMap:Ut,clearcoatNormalMap:ht,clearcoatRoughnessMap:Pt,dispersion:v,iridescence:B,iridescenceMap:Lt,iridescenceThicknessMap:rt,sheen:q,sheenColorMap:Mt,sheenRoughnessMap:Xt,specularMap:Ft,specularColorMap:_t,specularIntensityMap:ee,transmission:it,transmissionMap:U,thicknessMap:ct,gradientMap:gt,opaque:y.transparent===!1&&y.blending===is&&y.alphaToCoverage===!1,alphaMap:Rt,alphaTest:ot,alphaHash:tt,combine:y.combine,mapUv:ne&&x(y.map.channel),aoMapUv:nt&&x(y.aoMap.channel),lightMapUv:Q&&x(y.lightMap.channel),bumpMapUv:J&&x(y.bumpMap.channel),normalMapUv:$&&x(y.normalMap.channel),displacementMapUv:pt&&x(y.displacementMap.channel),emissiveMapUv:st&&x(y.emissiveMap.channel),metalnessMapUv:mt&&x(y.metalnessMap.channel),roughnessMapUv:Qt&&x(y.roughnessMap.channel),anisotropyMapUv:Y&&x(y.anisotropyMap.channel),clearcoatMapUv:Ut&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:ht&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Lt&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&x(y.sheenRoughnessMap.channel),specularMapUv:Ft&&x(y.specularMap.channel),specularColorMapUv:_t&&x(y.specularColorMap.channel),specularIntensityMapUv:ee&&x(y.specularIntensityMap.channel),transmissionMapUv:U&&x(y.transmissionMap.channel),thicknessMapUv:ct&&x(y.thicknessMap.channel),alphaMapUv:Rt&&x(y.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&($||Kt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(ne||Rt),fog:!!k,useFog:y.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:N.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:Wt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:te,decodeVideoTexture:ne&&y.map.isVideoTexture===!0&&fe.getTransfer(y.map.colorSpace)===ye,decodeVideoTextureEmissive:st&&y.emissiveMap.isVideoTexture===!0&&fe.getTransfer(y.emissiveMap.colorSpace)===ye,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===bn,flipSided:y.side===cn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Dt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&y.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function p(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)S.push(A),S.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(b(S,y),M(S,y),S.push(s.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function b(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function M(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function _(y){let S=g[y.type],A;if(S){let D=ti[S];A=Uf.clone(D.uniforms)}else A=y.uniforms;return A}function E(y,S){let A;for(let D=0,N=h.length;D<N;D++){let k=h[D];if(k.cacheKey===S){A=k,++A.usedTimes;break}}return A===void 0&&(A=new fx(s,S,y,r),h.push(A)),A}function C(y){if(--y.usedTimes===0){let S=h.indexOf(y);h[S]=h[h.length-1],h.pop(),y.destroy()}}function R(y){c.remove(y)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:C,releaseShaderCache:R,programs:h,dispose:P}}function mx(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function gx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function ad(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function cd(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u,f,d,g,x,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||gx),n.length>1&&n.sort(f||ad),i.length>1&&i.sort(f||ad)}function h(){for(let u=t,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function xx(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new cd,s.set(n,[o])):i>=r.length?(o=new cd,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function _x(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Bt};break;case"SpotLight":e={position:new L,direction:new L,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function yx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var vx=0;function Mx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function bx(s){let t=new _x,e=yx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let i=new L,r=new Ie,o=new Ie;function a(l){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,b=0,M=0,_=0,E=0,C=0,R=0;l.sort(Mx);for(let y=0,S=l.length;y<S;y++){let A=l[y],D=A.color,N=A.intensity,k=A.distance,z=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=D.r*N,u+=D.g*N,f+=D.b*N;else if(A.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(A.sh.coefficients[V],N);R++}else if(A.isDirectionalLight){let V=t.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let K=A.shadow,G=e.get(A);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=A.shadow.matrix,b++}n.directional[d]=V,d++}else if(A.isSpotLight){let V=t.get(A);V.position.setFromMatrixPosition(A.matrixWorld),V.color.copy(D).multiplyScalar(N),V.distance=k,V.coneCos=Math.cos(A.angle),V.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),V.decay=A.decay,n.spot[x]=V;let K=A.shadow;if(A.map&&(n.spotLightMap[E]=A.map,E++,K.updateMatrices(A),A.castShadow&&C++),n.spotLightMatrix[x]=K.matrix,A.castShadow){let G=e.get(A);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=z,_++}x++}else if(A.isRectAreaLight){let V=t.get(A);V.color.copy(D).multiplyScalar(N),V.halfWidth.set(A.width*.5,0,0),V.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=V,m++}else if(A.isPointLight){let V=t.get(A);if(V.color.copy(A.color).multiplyScalar(A.intensity),V.distance=A.distance,V.decay=A.decay,A.castShadow){let K=A.shadow,G=e.get(A);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,G.shadowCameraNear=K.camera.near,G.shadowCameraFar=K.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=A.shadow.matrix,M++}n.point[g]=V,g++}else if(A.isHemisphereLight){let V=t.get(A);V.skyColor.copy(A.color).multiplyScalar(N),V.groundColor.copy(A.groundColor).multiplyScalar(N),n.hemi[p]=V,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==b||P.numPointShadows!==M||P.numSpotShadows!==_||P.numSpotMaps!==E||P.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+E-C,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,P.directionalLength=d,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=b,P.numPointShadows=M,P.numSpotShadows=_,P.numSpotMaps=E,P.numLightProbes=R,n.version=vx++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let M=l[p];if(M.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),u++}else if(M.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function ld(s){let t=new bx(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Sx(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new ld(s),t.set(i,[a])):r>=o.length?(a=new ld(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tx=`uniform sampler2D shadow_pass;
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
}`;function Ex(s,t,e){let n=new $s,i=new ut,r=new ut,o=new Ne,a=new Ta({depthPacking:bf}),c=new Ea,l={},h=e.maxTextureSize,u={[mi]:cn,[cn]:mi,[bn]:bn},f=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:wx,fragmentShader:Tx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ee;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ke(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jl;let p=this.type;this.render=function(C,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let y=s.getRenderTarget(),S=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),D=s.state;D.setBlending(yi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=p!==jn&&this.type===jn,k=p===jn&&this.type!==jn;for(let z=0,V=C.length;z<V;z++){let K=C[z],G=K.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let ft=G.getFrameExtents();if(i.multiply(ft),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ft.x),i.x=r.x*ft.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ft.y),i.y=r.y*ft.y,G.mapSize.y=r.y)),G.map===null||N===!0||k===!0){let bt=this.type!==jn?{minFilter:Cn,magFilter:Cn}:{};G.map!==null&&G.map.dispose(),G.map=new Kn(i.x,i.y,bt),G.map.texture.name=K.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();let lt=G.getViewportCount();for(let bt=0;bt<lt;bt++){let Wt=G.getViewport(bt);o.set(r.x*Wt.x,r.y*Wt.y,r.x*Wt.z,r.y*Wt.w),D.viewport(o),G.updateMatrices(K,bt),n=G.getFrustum(),_(R,P,G.camera,K,this.type)}G.isPointLightShadow!==!0&&this.type===jn&&b(G,P),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(y,S,A)};function b(C,R){let P=t.update(x);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Kn(i.x,i.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(R,null,P,f,x,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(R,null,P,d,x,null)}function M(C,R,P,y){let S=null,A=P.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(A!==void 0)S=A;else if(S=P.isPointLight===!0?c:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let D=S.uuid,N=R.uuid,k=l[D];k===void 0&&(k={},l[D]=k);let z=k[N];z===void 0&&(z=S.clone(),k[N]=z,R.addEventListener("dispose",E)),S=z}if(S.visible=R.visible,S.wireframe=R.wireframe,y===jn?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:u[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let D=s.properties.get(S);D.light=P}return S}function _(C,R,P,y,S){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&S===jn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,C.matrixWorld);let N=t.update(C),k=C.material;if(Array.isArray(k)){let z=N.groups;for(let V=0,K=z.length;V<K;V++){let G=z[V],ft=k[G.materialIndex];if(ft&&ft.visible){let lt=M(C,ft,y,S);C.onBeforeShadow(s,C,R,P,N,lt,G),s.renderBufferDirect(P,null,N,lt,C,G),C.onAfterShadow(s,C,R,P,N,lt,G)}}}else if(k.visible){let z=M(C,k,y,S);C.onBeforeShadow(s,C,R,P,N,z,null),s.renderBufferDirect(P,null,N,z,C,null),C.onAfterShadow(s,C,R,P,N,z,null)}}let D=C.children;for(let N=0,k=D.length;N<k;N++)_(D[N],R,P,y,S)}function E(C){C.target.removeEventListener("dispose",E);for(let P in l){let y=l[P],S=C.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}var Ax={[Oa]:Ba,[ka]:Ha,[za]:Ga,[ss]:Va,[Ba]:Oa,[Ha]:ka,[Ga]:za,[Va]:ss};function Cx(s,t){function e(){let U=!1,ct=new Ne,gt=null,Rt=new Ne(0,0,0,0);return{setMask:function(ot){gt!==ot&&!U&&(s.colorMask(ot,ot,ot,ot),gt=ot)},setLocked:function(ot){U=ot},setClear:function(ot,tt,Dt,te,Te){Te===!0&&(ot*=te,tt*=te,Dt*=te),ct.set(ot,tt,Dt,te),Rt.equals(ct)===!1&&(s.clearColor(ot,tt,Dt,te),Rt.copy(ct))},reset:function(){U=!1,gt=null,Rt.set(-1,0,0,0)}}}function n(){let U=!1,ct=!1,gt=null,Rt=null,ot=null;return{setReversed:function(tt){if(ct!==tt){let Dt=t.get("EXT_clip_control");tt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),ct=tt;let te=ot;ot=null,this.setClear(te)}},getReversed:function(){return ct},setTest:function(tt){tt?et(s.DEPTH_TEST):vt(s.DEPTH_TEST)},setMask:function(tt){gt!==tt&&!U&&(s.depthMask(tt),gt=tt)},setFunc:function(tt){if(ct&&(tt=Ax[tt]),Rt!==tt){switch(tt){case Oa:s.depthFunc(s.NEVER);break;case Ba:s.depthFunc(s.ALWAYS);break;case ka:s.depthFunc(s.LESS);break;case ss:s.depthFunc(s.LEQUAL);break;case za:s.depthFunc(s.EQUAL);break;case Va:s.depthFunc(s.GEQUAL);break;case Ha:s.depthFunc(s.GREATER);break;case Ga:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Rt=tt}},setLocked:function(tt){U=tt},setClear:function(tt){ot!==tt&&(ct&&(tt=1-tt),s.clearDepth(tt),ot=tt)},reset:function(){U=!1,gt=null,Rt=null,ot=null,ct=!1}}}function i(){let U=!1,ct=null,gt=null,Rt=null,ot=null,tt=null,Dt=null,te=null,Te=null;return{setTest:function(_e){U||(_e?et(s.STENCIL_TEST):vt(s.STENCIL_TEST))},setMask:function(_e){ct!==_e&&!U&&(s.stencilMask(_e),ct=_e)},setFunc:function(_e,ri,Yn){(gt!==_e||Rt!==ri||ot!==Yn)&&(s.stencilFunc(_e,ri,Yn),gt=_e,Rt=ri,ot=Yn)},setOp:function(_e,ri,Yn){(tt!==_e||Dt!==ri||te!==Yn)&&(s.stencilOp(_e,ri,Yn),tt=_e,Dt=ri,te=Yn)},setLocked:function(_e){U=_e},setClear:function(_e){Te!==_e&&(s.clearStencil(_e),Te=_e)},reset:function(){U=!1,ct=null,gt=null,Rt=null,ot=null,tt=null,Dt=null,te=null,Te=null}}}let r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,b=null,M=null,_=null,E=null,C=null,R=new Bt(0,0,0),P=0,y=!1,S=null,A=null,D=null,N=null,k=null,z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,K=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=K>=1):G.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=K>=2);let ft=null,lt={},bt=s.getParameter(s.SCISSOR_BOX),Wt=s.getParameter(s.VIEWPORT),Jt=new Ne().fromArray(bt),$t=new Ne().fromArray(Wt);function Zt(U,ct,gt,Rt){let ot=new Uint8Array(4),tt=s.createTexture();s.bindTexture(U,tt),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Dt=0;Dt<gt;Dt++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(ct,0,s.RGBA,1,1,Rt,0,s.RGBA,s.UNSIGNED_BYTE,ot):s.texImage2D(ct+Dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ot);return tt}let Z={};Z[s.TEXTURE_2D]=Zt(s.TEXTURE_2D,s.TEXTURE_2D,1),Z[s.TEXTURE_CUBE_MAP]=Zt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[s.TEXTURE_2D_ARRAY]=Zt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Z[s.TEXTURE_3D]=Zt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(s.DEPTH_TEST),o.setFunc(ss),J(!1),$($l),et(s.CULL_FACE),nt(yi);function et(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function vt(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function Et(U,ct){return u[U]!==ct?(s.bindFramebuffer(U,ct),u[U]=ct,U===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ct),U===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ct),!0):!1}function St(U,ct){let gt=d,Rt=!1;if(U){gt=f.get(ct),gt===void 0&&(gt=[],f.set(ct,gt));let ot=U.textures;if(gt.length!==ot.length||gt[0]!==s.COLOR_ATTACHMENT0){for(let tt=0,Dt=ot.length;tt<Dt;tt++)gt[tt]=s.COLOR_ATTACHMENT0+tt;gt.length=ot.length,Rt=!0}}else gt[0]!==s.BACK&&(gt[0]=s.BACK,Rt=!0);Rt&&s.drawBuffers(gt)}function ne(U){return g!==U?(s.useProgram(U),g=U,!0):!1}let ue={[Ui]:s.FUNC_ADD,[Yu]:s.FUNC_SUBTRACT,[Zu]:s.FUNC_REVERSE_SUBTRACT};ue[Ju]=s.MIN,ue[Ku]=s.MAX;let I={[$u]:s.ZERO,[ju]:s.ONE,[Qu]:s.SRC_COLOR,[oa]:s.SRC_ALPHA,[of]:s.SRC_ALPHA_SATURATE,[sf]:s.DST_COLOR,[ef]:s.DST_ALPHA,[tf]:s.ONE_MINUS_SRC_COLOR,[aa]:s.ONE_MINUS_SRC_ALPHA,[rf]:s.ONE_MINUS_DST_COLOR,[nf]:s.ONE_MINUS_DST_ALPHA,[af]:s.CONSTANT_COLOR,[cf]:s.ONE_MINUS_CONSTANT_COLOR,[lf]:s.CONSTANT_ALPHA,[hf]:s.ONE_MINUS_CONSTANT_ALPHA};function nt(U,ct,gt,Rt,ot,tt,Dt,te,Te,_e){if(U===yi){x===!0&&(vt(s.BLEND),x=!1);return}if(x===!1&&(et(s.BLEND),x=!0),U!==qu){if(U!==m||_e!==y){if((p!==Ui||_!==Ui)&&(s.blendEquation(s.FUNC_ADD),p=Ui,_=Ui),_e)switch(U){case is:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ao:s.blendFunc(s.ONE,s.ONE);break;case Ql:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case th:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case is:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ao:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ql:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case th:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,M=null,E=null,C=null,R.set(0,0,0),P=0,m=U,y=_e}return}ot=ot||ct,tt=tt||gt,Dt=Dt||Rt,(ct!==p||ot!==_)&&(s.blendEquationSeparate(ue[ct],ue[ot]),p=ct,_=ot),(gt!==b||Rt!==M||tt!==E||Dt!==C)&&(s.blendFuncSeparate(I[gt],I[Rt],I[tt],I[Dt]),b=gt,M=Rt,E=tt,C=Dt),(te.equals(R)===!1||Te!==P)&&(s.blendColor(te.r,te.g,te.b,Te),R.copy(te),P=Te),m=U,y=!1}function Q(U,ct){U.side===bn?vt(s.CULL_FACE):et(s.CULL_FACE);let gt=U.side===cn;ct&&(gt=!gt),J(gt),U.blending===is&&U.transparent===!1?nt(yi):nt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Rt=U.stencilWrite;a.setTest(Rt),Rt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),st(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?et(s.SAMPLE_ALPHA_TO_COVERAGE):vt(s.SAMPLE_ALPHA_TO_COVERAGE)}function J(U){S!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),S=U)}function $(U){U!==Gu?(et(s.CULL_FACE),U!==A&&(U===$l?s.cullFace(s.BACK):U===Wu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):vt(s.CULL_FACE),A=U}function pt(U){U!==D&&(V&&s.lineWidth(U),D=U)}function st(U,ct,gt){U?(et(s.POLYGON_OFFSET_FILL),(N!==ct||k!==gt)&&(s.polygonOffset(ct,gt),N=ct,k=gt)):vt(s.POLYGON_OFFSET_FILL)}function mt(U){U?et(s.SCISSOR_TEST):vt(s.SCISSOR_TEST)}function Qt(U){U===void 0&&(U=s.TEXTURE0+z-1),ft!==U&&(s.activeTexture(U),ft=U)}function Kt(U,ct,gt){gt===void 0&&(ft===null?gt=s.TEXTURE0+z-1:gt=ft);let Rt=lt[gt];Rt===void 0&&(Rt={type:void 0,texture:void 0},lt[gt]=Rt),(Rt.type!==U||Rt.texture!==ct)&&(ft!==gt&&(s.activeTexture(gt),ft=gt),s.bindTexture(U,ct||Z[U]),Rt.type=U,Rt.texture=ct)}function T(){let U=lt[ft];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function v(){try{s.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function B(){try{s.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{s.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{s.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{s.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ut(){try{s.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(){try{s.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{s.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{s.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{s.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(U){Jt.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),Jt.copy(U))}function Xt(U){$t.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),$t.copy(U))}function Ft(U,ct){let gt=l.get(ct);gt===void 0&&(gt=new WeakMap,l.set(ct,gt));let Rt=gt.get(U);Rt===void 0&&(Rt=s.getUniformBlockIndex(ct,U.name),gt.set(U,Rt))}function _t(U,ct){let Rt=l.get(ct).get(U);c.get(ct)!==Rt&&(s.uniformBlockBinding(ct,Rt,U.__bindingPointIndex),c.set(ct,Rt))}function ee(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ft=null,lt={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,b=null,M=null,_=null,E=null,C=null,R=new Bt(0,0,0),P=0,y=!1,S=null,A=null,D=null,N=null,k=null,Jt.set(0,0,s.canvas.width,s.canvas.height),$t.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:et,disable:vt,bindFramebuffer:Et,drawBuffers:St,useProgram:ne,setBlending:nt,setMaterial:Q,setFlipSided:J,setCullFace:$,setLineWidth:pt,setPolygonOffset:st,setScissorTest:mt,activeTexture:Qt,bindTexture:Kt,unbindTexture:T,compressedTexImage2D:v,compressedTexImage3D:B,texImage2D:Lt,texImage3D:rt,updateUBOMapping:Ft,uniformBlockBinding:_t,texStorage2D:ht,texStorage3D:Pt,texSubImage2D:q,texSubImage3D:it,compressedTexSubImage2D:Y,compressedTexSubImage3D:Ut,scissor:Mt,viewport:Xt,reset:ee}}function Rx(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ut,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,v){return d?new OffscreenCanvas(T,v):Lr("canvas")}function x(T,v,B){let q=1,it=Kt(T);if((it.width>B||it.height>B)&&(q=B/Math.max(it.width,it.height)),q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let Y=Math.floor(q*it.width),Ut=Math.floor(q*it.height);u===void 0&&(u=g(Y,Ut));let ht=v?g(Y,Ut):u;return ht.width=Y,ht.height=Ut,ht.getContext("2d").drawImage(T,0,0,Y,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Y+"x"+Ut+")."),ht}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){s.generateMipmap(T)}function b(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(T,v,B,q,it=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Y=v;if(v===s.RED&&(B===s.FLOAT&&(Y=s.R32F),B===s.HALF_FLOAT&&(Y=s.R16F),B===s.UNSIGNED_BYTE&&(Y=s.R8)),v===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(Y=s.R8UI),B===s.UNSIGNED_SHORT&&(Y=s.R16UI),B===s.UNSIGNED_INT&&(Y=s.R32UI),B===s.BYTE&&(Y=s.R8I),B===s.SHORT&&(Y=s.R16I),B===s.INT&&(Y=s.R32I)),v===s.RG&&(B===s.FLOAT&&(Y=s.RG32F),B===s.HALF_FLOAT&&(Y=s.RG16F),B===s.UNSIGNED_BYTE&&(Y=s.RG8)),v===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(Y=s.RG8UI),B===s.UNSIGNED_SHORT&&(Y=s.RG16UI),B===s.UNSIGNED_INT&&(Y=s.RG32UI),B===s.BYTE&&(Y=s.RG8I),B===s.SHORT&&(Y=s.RG16I),B===s.INT&&(Y=s.RG32I)),v===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),B===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),B===s.UNSIGNED_INT&&(Y=s.RGB32UI),B===s.BYTE&&(Y=s.RGB8I),B===s.SHORT&&(Y=s.RGB16I),B===s.INT&&(Y=s.RGB32I)),v===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),B===s.UNSIGNED_INT&&(Y=s.RGBA32UI),B===s.BYTE&&(Y=s.RGBA8I),B===s.SHORT&&(Y=s.RGBA16I),B===s.INT&&(Y=s.RGBA32I)),v===s.RGB&&(B===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),B===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),v===s.RGBA){let Ut=it?Ir:fe.getTransfer(q);B===s.FLOAT&&(Y=s.RGBA32F),B===s.HALF_FLOAT&&(Y=s.RGBA16F),B===s.UNSIGNED_BYTE&&(Y=Ut===ye?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(T,v){let B;return T?v===null||v===Vi||v===sr?B=s.DEPTH24_STENCIL8:v===Qn?B=s.DEPTH32F_STENCIL8:v===nr&&(B=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Vi||v===sr?B=s.DEPTH_COMPONENT24:v===Qn?B=s.DEPTH_COMPONENT32F:v===nr&&(B=s.DEPTH_COMPONENT16),B}function E(T,v){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Cn&&T.minFilter!==Vn?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function C(T){let v=T.target;v.removeEventListener("dispose",C),P(v),v.isVideoTexture&&h.delete(v)}function R(T){let v=T.target;v.removeEventListener("dispose",R),S(v)}function P(T){let v=n.get(T);if(v.__webglInit===void 0)return;let B=T.source,q=f.get(B);if(q){let it=q[v.__cacheKey];it.usedTimes--,it.usedTimes===0&&y(T),Object.keys(q).length===0&&f.delete(B)}n.remove(T)}function y(T){let v=n.get(T);s.deleteTexture(v.__webglTexture);let B=T.source,q=f.get(B);delete q[v.__cacheKey],o.memory.textures--}function S(T){let v=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(v.__webglFramebuffer[q]))for(let it=0;it<v.__webglFramebuffer[q].length;it++)s.deleteFramebuffer(v.__webglFramebuffer[q][it]);else s.deleteFramebuffer(v.__webglFramebuffer[q]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[q])}else{if(Array.isArray(v.__webglFramebuffer))for(let q=0;q<v.__webglFramebuffer.length;q++)s.deleteFramebuffer(v.__webglFramebuffer[q]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let q=0;q<v.__webglColorRenderbuffer.length;q++)v.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[q]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let B=T.textures;for(let q=0,it=B.length;q<it;q++){let Y=n.get(B[q]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(B[q])}n.remove(T)}let A=0;function D(){A=0}function N(){let T=A;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),A+=1,T}function k(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function z(T,v){let B=n.get(T);if(T.isVideoTexture&&mt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&B.__version!==T.version){let q=T.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(B,T,v);return}}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+v)}function V(T,v){let B=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){Z(B,T,v);return}e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+v)}function K(T,v){let B=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){Z(B,T,v);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+v)}function G(T,v){let B=n.get(T);if(T.version>0&&B.__version!==T.version){et(B,T,v);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+v)}let ft={[ca]:s.REPEAT,[Di]:s.CLAMP_TO_EDGE,[la]:s.MIRRORED_REPEAT},lt={[Cn]:s.NEAREST,[vf]:s.NEAREST_MIPMAP_NEAREST,[lo]:s.NEAREST_MIPMAP_LINEAR,[Vn]:s.LINEAR,[Ya]:s.LINEAR_MIPMAP_NEAREST,[zi]:s.LINEAR_MIPMAP_LINEAR},bt={[wf]:s.NEVER,[If]:s.ALWAYS,[Tf]:s.LESS,[uh]:s.LEQUAL,[Ef]:s.EQUAL,[Rf]:s.GEQUAL,[Af]:s.GREATER,[Cf]:s.NOTEQUAL};function Wt(T,v){if(v.type===Qn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Vn||v.magFilter===Ya||v.magFilter===lo||v.magFilter===zi||v.minFilter===Vn||v.minFilter===Ya||v.minFilter===lo||v.minFilter===zi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,ft[v.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,ft[v.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,ft[v.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,lt[v.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,lt[v.minFilter]),v.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,bt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Cn||v.minFilter!==lo&&v.minFilter!==zi||v.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");s.texParameterf(T,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Jt(T,v){let B=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",C));let q=v.source,it=f.get(q);it===void 0&&(it={},f.set(q,it));let Y=k(v);if(Y!==T.__cacheKey){it[Y]===void 0&&(it[Y]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,B=!0),it[Y].usedTimes++;let Ut=it[T.__cacheKey];Ut!==void 0&&(it[T.__cacheKey].usedTimes--,Ut.usedTimes===0&&y(v)),T.__cacheKey=Y,T.__webglTexture=it[Y].texture}return B}function $t(T,v,B){return Math.floor(Math.floor(T/B)/v)}function Zt(T,v,B,q){let Y=T.updateRanges;if(Y.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,v.width,v.height,B,q,v.data);else{Y.sort((rt,Mt)=>rt.start-Mt.start);let Ut=0;for(let rt=1;rt<Y.length;rt++){let Mt=Y[Ut],Xt=Y[rt],Ft=Mt.start+Mt.count,_t=$t(Xt.start,v.width,4),ee=$t(Mt.start,v.width,4);Xt.start<=Ft+1&&_t===ee&&$t(Xt.start+Xt.count-1,v.width,4)===_t?Mt.count=Math.max(Mt.count,Xt.start+Xt.count-Mt.start):(++Ut,Y[Ut]=Xt)}Y.length=Ut+1;let ht=s.getParameter(s.UNPACK_ROW_LENGTH),Pt=s.getParameter(s.UNPACK_SKIP_PIXELS),Lt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,v.width);for(let rt=0,Mt=Y.length;rt<Mt;rt++){let Xt=Y[rt],Ft=Math.floor(Xt.start/4),_t=Math.ceil(Xt.count/4),ee=Ft%v.width,U=Math.floor(Ft/v.width),ct=_t,gt=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,ee),s.pixelStorei(s.UNPACK_SKIP_ROWS,U),e.texSubImage2D(s.TEXTURE_2D,0,ee,U,ct,gt,B,q,v.data)}T.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ht),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Pt),s.pixelStorei(s.UNPACK_SKIP_ROWS,Lt)}}function Z(T,v,B){let q=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(q=s.TEXTURE_3D);let it=Jt(T,v),Y=v.source;e.bindTexture(q,T.__webglTexture,s.TEXTURE0+B);let Ut=n.get(Y);if(Y.version!==Ut.__version||it===!0){e.activeTexture(s.TEXTURE0+B);let ht=fe.getPrimaries(fe.workingColorSpace),Pt=v.colorSpace===Mi?null:fe.getPrimaries(v.colorSpace),Lt=v.colorSpace===Mi||ht===Pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let rt=x(v.image,!1,i.maxTextureSize);rt=Qt(v,rt);let Mt=r.convert(v.format,v.colorSpace),Xt=r.convert(v.type),Ft=M(v.internalFormat,Mt,Xt,v.colorSpace,v.isVideoTexture);Wt(q,v);let _t,ee=v.mipmaps,U=v.isVideoTexture!==!0,ct=Ut.__version===void 0||it===!0,gt=Y.dataReady,Rt=E(v,rt);if(v.isDepthTexture)Ft=_(v.format===rr,v.type),ct&&(U?e.texStorage2D(s.TEXTURE_2D,1,Ft,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,Ft,rt.width,rt.height,0,Mt,Xt,null));else if(v.isDataTexture)if(ee.length>0){U&&ct&&e.texStorage2D(s.TEXTURE_2D,Rt,Ft,ee[0].width,ee[0].height);for(let ot=0,tt=ee.length;ot<tt;ot++)_t=ee[ot],U?gt&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,_t.width,_t.height,Mt,Xt,_t.data):e.texImage2D(s.TEXTURE_2D,ot,Ft,_t.width,_t.height,0,Mt,Xt,_t.data);v.generateMipmaps=!1}else U?(ct&&e.texStorage2D(s.TEXTURE_2D,Rt,Ft,rt.width,rt.height),gt&&Zt(v,rt,Mt,Xt)):e.texImage2D(s.TEXTURE_2D,0,Ft,rt.width,rt.height,0,Mt,Xt,rt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){U&&ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Rt,Ft,ee[0].width,ee[0].height,rt.depth);for(let ot=0,tt=ee.length;ot<tt;ot++)if(_t=ee[ot],v.format!==In)if(Mt!==null)if(U){if(gt)if(v.layerUpdates.size>0){let Dt=_h(_t.width,_t.height,v.format,v.type);for(let te of v.layerUpdates){let Te=_t.data.subarray(te*Dt/_t.data.BYTES_PER_ELEMENT,(te+1)*Dt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,te,_t.width,_t.height,1,Mt,Te)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,_t.width,_t.height,rt.depth,Mt,_t.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ot,Ft,_t.width,_t.height,rt.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?gt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,_t.width,_t.height,rt.depth,Mt,Xt,_t.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ot,Ft,_t.width,_t.height,rt.depth,0,Mt,Xt,_t.data)}else{U&&ct&&e.texStorage2D(s.TEXTURE_2D,Rt,Ft,ee[0].width,ee[0].height);for(let ot=0,tt=ee.length;ot<tt;ot++)_t=ee[ot],v.format!==In?Mt!==null?U?gt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ot,0,0,_t.width,_t.height,Mt,_t.data):e.compressedTexImage2D(s.TEXTURE_2D,ot,Ft,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?gt&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,_t.width,_t.height,Mt,Xt,_t.data):e.texImage2D(s.TEXTURE_2D,ot,Ft,_t.width,_t.height,0,Mt,Xt,_t.data)}else if(v.isDataArrayTexture)if(U){if(ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Rt,Ft,rt.width,rt.height,rt.depth),gt)if(v.layerUpdates.size>0){let ot=_h(rt.width,rt.height,v.format,v.type);for(let tt of v.layerUpdates){let Dt=rt.data.subarray(tt*ot/rt.data.BYTES_PER_ELEMENT,(tt+1)*ot/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,tt,rt.width,rt.height,1,Mt,Xt,Dt)}v.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,Mt,Xt,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ft,rt.width,rt.height,rt.depth,0,Mt,Xt,rt.data);else if(v.isData3DTexture)U?(ct&&e.texStorage3D(s.TEXTURE_3D,Rt,Ft,rt.width,rt.height,rt.depth),gt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,Mt,Xt,rt.data)):e.texImage3D(s.TEXTURE_3D,0,Ft,rt.width,rt.height,rt.depth,0,Mt,Xt,rt.data);else if(v.isFramebufferTexture){if(ct)if(U)e.texStorage2D(s.TEXTURE_2D,Rt,Ft,rt.width,rt.height);else{let ot=rt.width,tt=rt.height;for(let Dt=0;Dt<Rt;Dt++)e.texImage2D(s.TEXTURE_2D,Dt,Ft,ot,tt,0,Mt,Xt,null),ot>>=1,tt>>=1}}else if(ee.length>0){if(U&&ct){let ot=Kt(ee[0]);e.texStorage2D(s.TEXTURE_2D,Rt,Ft,ot.width,ot.height)}for(let ot=0,tt=ee.length;ot<tt;ot++)_t=ee[ot],U?gt&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,Mt,Xt,_t):e.texImage2D(s.TEXTURE_2D,ot,Ft,Mt,Xt,_t);v.generateMipmaps=!1}else if(U){if(ct){let ot=Kt(rt);e.texStorage2D(s.TEXTURE_2D,Rt,Ft,ot.width,ot.height)}gt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Mt,Xt,rt)}else e.texImage2D(s.TEXTURE_2D,0,Ft,Mt,Xt,rt);m(v)&&p(q),Ut.__version=Y.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function et(T,v,B){if(v.image.length!==6)return;let q=Jt(T,v),it=v.source;e.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+B);let Y=n.get(it);if(it.version!==Y.__version||q===!0){e.activeTexture(s.TEXTURE0+B);let Ut=fe.getPrimaries(fe.workingColorSpace),ht=v.colorSpace===Mi?null:fe.getPrimaries(v.colorSpace),Pt=v.colorSpace===Mi||Ut===ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let Lt=v.isCompressedTexture||v.image[0].isCompressedTexture,rt=v.image[0]&&v.image[0].isDataTexture,Mt=[];for(let tt=0;tt<6;tt++)!Lt&&!rt?Mt[tt]=x(v.image[tt],!0,i.maxCubemapSize):Mt[tt]=rt?v.image[tt].image:v.image[tt],Mt[tt]=Qt(v,Mt[tt]);let Xt=Mt[0],Ft=r.convert(v.format,v.colorSpace),_t=r.convert(v.type),ee=M(v.internalFormat,Ft,_t,v.colorSpace),U=v.isVideoTexture!==!0,ct=Y.__version===void 0||q===!0,gt=it.dataReady,Rt=E(v,Xt);Wt(s.TEXTURE_CUBE_MAP,v);let ot;if(Lt){U&&ct&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Rt,ee,Xt.width,Xt.height);for(let tt=0;tt<6;tt++){ot=Mt[tt].mipmaps;for(let Dt=0;Dt<ot.length;Dt++){let te=ot[Dt];v.format!==In?Ft!==null?U?gt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Dt,0,0,te.width,te.height,Ft,te.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Dt,ee,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Dt,0,0,te.width,te.height,Ft,_t,te.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Dt,ee,te.width,te.height,0,Ft,_t,te.data)}}}else{if(ot=v.mipmaps,U&&ct){ot.length>0&&Rt++;let tt=Kt(Mt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Rt,ee,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(rt){U?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Mt[tt].width,Mt[tt].height,Ft,_t,Mt[tt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ee,Mt[tt].width,Mt[tt].height,0,Ft,_t,Mt[tt].data);for(let Dt=0;Dt<ot.length;Dt++){let Te=ot[Dt].image[tt].image;U?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Dt+1,0,0,Te.width,Te.height,Ft,_t,Te.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Dt+1,ee,Te.width,Te.height,0,Ft,_t,Te.data)}}else{U?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ft,_t,Mt[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ee,Ft,_t,Mt[tt]);for(let Dt=0;Dt<ot.length;Dt++){let te=ot[Dt];U?gt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Dt+1,0,0,Ft,_t,te.image[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Dt+1,ee,Ft,_t,te.image[tt])}}}m(v)&&p(s.TEXTURE_CUBE_MAP),Y.__version=it.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function vt(T,v,B,q,it,Y){let Ut=r.convert(B.format,B.colorSpace),ht=r.convert(B.type),Pt=M(B.internalFormat,Ut,ht,B.colorSpace),Lt=n.get(v),rt=n.get(B);if(rt.__renderTarget=v,!Lt.__hasExternalTextures){let Mt=Math.max(1,v.width>>Y),Xt=Math.max(1,v.height>>Y);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,Y,Pt,Mt,Xt,v.depth,0,Ut,ht,null):e.texImage2D(it,Y,Pt,Mt,Xt,0,Ut,ht,null)}e.bindFramebuffer(s.FRAMEBUFFER,T),st(v)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,it,rt.__webglTexture,0,pt(v)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,it,rt.__webglTexture,Y),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Et(T,v,B){if(s.bindRenderbuffer(s.RENDERBUFFER,T),v.depthBuffer){let q=v.depthTexture,it=q&&q.isDepthTexture?q.type:null,Y=_(v.stencilBuffer,it),Ut=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=pt(v);st(v)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ht,Y,v.width,v.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,Y,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,Y,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ut,s.RENDERBUFFER,T)}else{let q=v.textures;for(let it=0;it<q.length;it++){let Y=q[it],Ut=r.convert(Y.format,Y.colorSpace),ht=r.convert(Y.type),Pt=M(Y.internalFormat,Ut,ht,Y.colorSpace),Lt=pt(v);B&&st(v)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Lt,Pt,v.width,v.height):st(v)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Lt,Pt,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,Pt,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function St(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(v.depthTexture);q.__renderTarget=v,(!q.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),z(v.depthTexture,0);let it=q.__webglTexture,Y=pt(v);if(v.depthTexture.format===Xs)st(v)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,it,0);else if(v.depthTexture.format===rr)st(v)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function ne(T){let v=n.get(T),B=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let q=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),q){let it=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,q.removeEventListener("dispose",it)};q.addEventListener("dispose",it),v.__depthDisposeCallback=it}v.__boundDepthTexture=q}if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let q=T.texture.mipmaps;q&&q.length>0?St(v.__webglFramebuffer[0],T):St(v.__webglFramebuffer,T)}else if(B){v.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[q]),v.__webglDepthbuffer[q]===void 0)v.__webglDepthbuffer[q]=s.createRenderbuffer(),Et(v.__webglDepthbuffer[q],T,!1);else{let it=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,Y)}}else{let q=T.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),Et(v.__webglDepthbuffer,T,!1);else{let it=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,Y)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ue(T,v,B){let q=n.get(T);v!==void 0&&vt(q.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&ne(T)}function I(T){let v=T.texture,B=n.get(T),q=n.get(v);T.addEventListener("dispose",R);let it=T.textures,Y=T.isWebGLCubeRenderTarget===!0,Ut=it.length>1;if(Ut||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=v.version,o.memory.textures++),Y){B.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer[ht]=[];for(let Pt=0;Pt<v.mipmaps.length;Pt++)B.__webglFramebuffer[ht][Pt]=s.createFramebuffer()}else B.__webglFramebuffer[ht]=s.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer=[];for(let ht=0;ht<v.mipmaps.length;ht++)B.__webglFramebuffer[ht]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(Ut)for(let ht=0,Pt=it.length;ht<Pt;ht++){let Lt=n.get(it[ht]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=s.createTexture(),o.memory.textures++)}if(T.samples>0&&st(T)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ht=0;ht<it.length;ht++){let Pt=it[ht];B.__webglColorRenderbuffer[ht]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[ht]);let Lt=r.convert(Pt.format,Pt.colorSpace),rt=r.convert(Pt.type),Mt=M(Pt.internalFormat,Lt,rt,Pt.colorSpace,T.isXRRenderTarget===!0),Xt=pt(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Xt,Mt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,B.__webglColorRenderbuffer[ht])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),Et(B.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),Wt(s.TEXTURE_CUBE_MAP,v);for(let ht=0;ht<6;ht++)if(v.mipmaps&&v.mipmaps.length>0)for(let Pt=0;Pt<v.mipmaps.length;Pt++)vt(B.__webglFramebuffer[ht][Pt],T,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Pt);else vt(B.__webglFramebuffer[ht],T,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(v)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let ht=0,Pt=it.length;ht<Pt;ht++){let Lt=it[ht],rt=n.get(Lt),Mt=s.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Mt=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Mt,rt.__webglTexture),Wt(Mt,Lt),vt(B.__webglFramebuffer,T,Lt,s.COLOR_ATTACHMENT0+ht,Mt,0),m(Lt)&&p(Mt)}e.unbindTexture()}else{let ht=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ht=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ht,q.__webglTexture),Wt(ht,v),v.mipmaps&&v.mipmaps.length>0)for(let Pt=0;Pt<v.mipmaps.length;Pt++)vt(B.__webglFramebuffer[Pt],T,v,s.COLOR_ATTACHMENT0,ht,Pt);else vt(B.__webglFramebuffer,T,v,s.COLOR_ATTACHMENT0,ht,0);m(v)&&p(ht),e.unbindTexture()}T.depthBuffer&&ne(T)}function nt(T){let v=T.textures;for(let B=0,q=v.length;B<q;B++){let it=v[B];if(m(it)){let Y=b(T),Ut=n.get(it).__webglTexture;e.bindTexture(Y,Ut),p(Y),e.unbindTexture()}}}let Q=[],J=[];function $(T){if(T.samples>0){if(st(T)===!1){let v=T.textures,B=T.width,q=T.height,it=s.COLOR_BUFFER_BIT,Y=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ut=n.get(T),ht=v.length>1;if(ht)for(let Lt=0;Lt<v.length;Lt++)e.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer);let Pt=T.texture.mipmaps;Pt&&Pt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Lt=0;Lt<v.length;Lt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),ht){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ut.__webglColorRenderbuffer[Lt]);let rt=n.get(v[Lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,rt,0)}s.blitFramebuffer(0,0,B,q,0,0,B,q,it,s.NEAREST),c===!0&&(Q.length=0,J.length=0,Q.push(s.COLOR_ATTACHMENT0+Lt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Q.push(Y),J.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,J)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ht)for(let Lt=0;Lt<v.length;Lt++){e.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.RENDERBUFFER,Ut.__webglColorRenderbuffer[Lt]);let rt=n.get(v[Lt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Lt,s.TEXTURE_2D,rt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let v=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function pt(T){return Math.min(i.maxSamples,T.samples)}function st(T){let v=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function mt(T){let v=o.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function Qt(T,v){let B=T.colorSpace,q=T.format,it=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||B!==rs&&B!==Mi&&(fe.getTransfer(B)===ye?(q!==In||it!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),v}function Kt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=D,this.setTexture2D=z,this.setTexture2DArray=V,this.setTexture3D=K,this.setTextureCube=G,this.rebindTextures=ue,this.setupRenderTarget=I,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=st}function Ix(s,t){function e(n,i=Mi){let r,o=fe.getTransfer(i);if(n===Gn)return s.UNSIGNED_BYTE;if(n===Ja)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ka)return s.UNSIGNED_SHORT_5_5_5_1;if(n===sh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===rh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===nh)return s.BYTE;if(n===ih)return s.SHORT;if(n===nr)return s.UNSIGNED_SHORT;if(n===Za)return s.INT;if(n===Vi)return s.UNSIGNED_INT;if(n===Qn)return s.FLOAT;if(n===ir)return s.HALF_FLOAT;if(n===oh)return s.ALPHA;if(n===ah)return s.RGB;if(n===In)return s.RGBA;if(n===Xs)return s.DEPTH_COMPONENT;if(n===rr)return s.DEPTH_STENCIL;if(n===ch)return s.RED;if(n===$a)return s.RED_INTEGER;if(n===lh)return s.RG;if(n===ja)return s.RG_INTEGER;if(n===Qa)return s.RGBA_INTEGER;if(n===ho||n===uo||n===fo||n===po)if(o===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===tc||n===ec||n===nc||n===ic)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===tc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sc||n===rc||n===oc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sc||n===rc)return o===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ac||n===cc||n===lc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===_c||n===yc||n===vc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ac)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_c)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mc||n===bc||n===Sc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Mc)return o===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wc||n===Tc||n===Ec||n===Ac)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ec)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Px=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lx=`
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

}`,Ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Xr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new yn({vertexShader:Px,fragmentShader:Lx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ke(new as(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lh=class extends gi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Ph,p={},b=e.getContextAttributes(),M=null,_=null,E=[],C=[],R=new ut,P=null,y=new tn;y.viewport=new Ne;let S=new tn;S.viewport=new Ne;let A=[y,S],D=new Fa,N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let et=E[Z];return et===void 0&&(et=new Js,E[Z]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Z){let et=E[Z];return et===void 0&&(et=new Js,E[Z]=et),et.getGripSpace()},this.getHand=function(Z){let et=E[Z];return et===void 0&&(et=new Js,E[Z]=et),et.getHandSpace()};function z(Z){let et=C.indexOf(Z.inputSource);if(et===-1)return;let vt=E[et];vt!==void 0&&(vt.update(Z.inputSource,Z.frame,l||o),vt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",K);for(let Z=0;Z<E.length;Z++){let et=C[Z];et!==null&&(C[Z]=null,E[Z].disconnect(et))}N=null,k=null,m.reset();for(let Z in p)delete p[Z];t.setRenderTarget(M),d=null,f=null,u=null,i=null,_=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",V),i.addEventListener("inputsourceschange",K),b.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Et=null,St=null;b.depth&&(St=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=b.stencil?rr:Xs,Et=b.stencil?sr:Vi);let ne={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ne),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Kn(f.textureWidth,f.textureHeight,{format:In,type:Gn,depthTexture:new Wr(f.textureWidth,f.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let vt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,vt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Kn(d.framebufferWidth,d.framebufferHeight,{format:In,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Zt.setContext(i),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(Z){for(let et=0;et<Z.removed.length;et++){let vt=Z.removed[et],Et=C.indexOf(vt);Et>=0&&(C[Et]=null,E[Et].disconnect(vt))}for(let et=0;et<Z.added.length;et++){let vt=Z.added[et],Et=C.indexOf(vt);if(Et===-1){for(let ne=0;ne<E.length;ne++)if(ne>=C.length){C.push(vt),Et=ne;break}else if(C[ne]===null){C[ne]=vt,Et=ne;break}if(Et===-1)break}let St=E[Et];St&&St.connect(vt)}}let G=new L,ft=new L;function lt(Z,et,vt){G.setFromMatrixPosition(et.matrixWorld),ft.setFromMatrixPosition(vt.matrixWorld);let Et=G.distanceTo(ft),St=et.projectionMatrix.elements,ne=vt.projectionMatrix.elements,ue=St[14]/(St[10]-1),I=St[14]/(St[10]+1),nt=(St[9]+1)/St[5],Q=(St[9]-1)/St[5],J=(St[8]-1)/St[0],$=(ne[8]+1)/ne[0],pt=ue*J,st=ue*$,mt=Et/(-J+$),Qt=mt*-J;if(et.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Qt),Z.translateZ(mt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),St[10]===-1)Z.projectionMatrix.copy(et.projectionMatrix),Z.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let Kt=ue+mt,T=I+mt,v=pt-Qt,B=st+(Et-Qt),q=nt*I/T*Kt,it=Q*I/T*Kt;Z.projectionMatrix.makePerspective(v,B,q,it,Kt,T),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function bt(Z,et){et===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(et.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let et=Z.near,vt=Z.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),D.near=S.near=y.near=et,D.far=S.far=y.far=vt,(N!==D.near||k!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),N=D.near,k=D.far),D.layers.mask=Z.layers.mask|6,y.layers.mask=D.layers.mask&3,S.layers.mask=D.layers.mask&5;let Et=Z.parent,St=D.cameras;bt(D,Et);for(let ne=0;ne<St.length;ne++)bt(St[ne],Et);St.length===2?lt(D,y,S):D.projectionMatrix.copy(y.projectionMatrix),Wt(Z,D,Et)};function Wt(Z,et,vt){vt===null?Z.matrix.copy(et.matrixWorld):(Z.matrix.copy(vt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(et.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(et.projectionMatrix),Z.projectionMatrixInverse.copy(et.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=fa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Z){return p[Z]};let Jt=null;function $t(Z,et){if(h=et.getViewerPose(l||o),g=et,h!==null){let vt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Et=!1;vt.length!==D.cameras.length&&(D.cameras.length=0,Et=!0);for(let I=0;I<vt.length;I++){let nt=vt[I],Q=null;if(d!==null)Q=d.getViewport(nt);else{let $=u.getViewSubImage(f,nt);Q=$.viewport,I===0&&(t.setRenderTargetTextures(_,$.colorTexture,$.depthStencilTexture),t.setRenderTarget(_))}let J=A[I];J===void 0&&(J=new tn,J.layers.enable(I),J.viewport=new Ne,A[I]=J),J.matrix.fromArray(nt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(nt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Q.x,Q.y,Q.width,Q.height),I===0&&(D.matrix.copy(J.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Et===!0&&D.cameras.push(J)}let St=i.enabledFeatures;if(St&&St.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let I=u.getDepthInformation(vt[0]);I&&I.isValid&&I.texture&&m.init(I,i.renderState)}if(St&&St.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let I=0;I<vt.length;I++){let nt=vt[I].camera;if(nt){let Q=p[nt];Q||(Q=new Xr,p[nt]=Q);let J=u.getCameraImage(nt);Q.sourceTexture=J}}}}for(let vt=0;vt<E.length;vt++){let Et=C[vt],St=E[vt];Et!==null&&St!==void 0&&St.update(Et,et,l||o)}Jt&&Jt(Z,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}let Zt=new hd;Zt.setAnimationLoop($t),this.setAnimationLoop=function(Z){Jt=Z},this.dispose=function(){}}},gs=new Hn,Dx=new Ie;function Ux(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ph(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,b,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,b,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),M=b.envMap,_=b.envMapRotation;M&&(m.envMap.value=M,gs.copy(_),gs.x*=-1,gs.y*=-1,gs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),m.envMapRotation.value.setFromMatrix4(Dx.makeRotationFromEuler(gs)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Nx(s,t,e,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,M){let _=M.program;n.uniformBlockBinding(b,_)}function l(b,M){let _=i[b.id];_===void 0&&(g(b),_=h(b),i[b.id]=_,b.addEventListener("dispose",m));let E=M.program;n.updateUBOMapping(b,E);let C=t.render.frame;r[b.id]!==C&&(f(b),r[b.id]=C)}function h(b){let M=u();b.__bindingPointIndex=M;let _=s.createBuffer(),E=b.__size,C=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,E,C),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,_),_}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let M=i[b.id],_=b.uniforms,E=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let C=0,R=_.length;C<R;C++){let P=Array.isArray(_[C])?_[C]:[_[C]];for(let y=0,S=P.length;y<S;y++){let A=P[y];if(d(A,C,y,E)===!0){let D=A.__offset,N=Array.isArray(A.value)?A.value:[A.value],k=0;for(let z=0;z<N.length;z++){let V=N[z],K=x(V);typeof V=="number"||typeof V=="boolean"?(A.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,D+k,A.__data)):V.isMatrix3?(A.__data[0]=V.elements[0],A.__data[1]=V.elements[1],A.__data[2]=V.elements[2],A.__data[3]=0,A.__data[4]=V.elements[3],A.__data[5]=V.elements[4],A.__data[6]=V.elements[5],A.__data[7]=0,A.__data[8]=V.elements[6],A.__data[9]=V.elements[7],A.__data[10]=V.elements[8],A.__data[11]=0):(V.toArray(A.__data,k),k+=K.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,A.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(b,M,_,E){let C=b.value,R=M+"_"+_;if(E[R]===void 0)return typeof C=="number"||typeof C=="boolean"?E[R]=C:E[R]=C.clone(),!0;{let P=E[R];if(typeof C=="number"||typeof C=="boolean"){if(P!==C)return E[R]=C,!0}else if(P.equals(C)===!1)return P.copy(C),!0}return!1}function g(b){let M=b.uniforms,_=0,E=16;for(let R=0,P=M.length;R<P;R++){let y=Array.isArray(M[R])?M[R]:[M[R]];for(let S=0,A=y.length;S<A;S++){let D=y[S],N=Array.isArray(D.value)?D.value:[D.value];for(let k=0,z=N.length;k<z;k++){let V=N[k],K=x(V),G=_%E,ft=G%K.boundary,lt=G+ft;_+=ft,lt!==0&&E-lt<K.storage&&(_+=E-lt),D.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=K.storage}}}let C=_%E;return C>0&&(_+=E-C),b.__size=_,b.__cache={},this}function x(b){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function m(b){let M=b.target;M.removeEventListener("dispose",m);let _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function p(){for(let b in i)s.deleteBuffer(i[b]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Lc=class{constructor(t={}){let{canvas:e=Pf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,E=!1;this._outputColorSpace=qe;let C=0,R=0,P=null,y=-1,S=null,A=new Ne,D=new Ne,N=null,k=new Bt(0),z=0,V=e.width,K=e.height,G=1,ft=null,lt=null,bt=new Ne(0,0,V,K),Wt=new Ne(0,0,V,K),Jt=!1,$t=new $s,Zt=!1,Z=!1,et=new Ie,vt=new L,Et=new Ne,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function ue(){return P===null?G:1}let I=n;function nt(w,F){return e.getContext(w,F)}try{let w={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",ot,!1),I===null){let F="webgl2";if(I=nt(F,w),I===null)throw nt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Q,J,$,pt,st,mt,Qt,Kt,T,v,B,q,it,Y,Ut,ht,Pt,Lt,rt,Mt,Xt,Ft,_t,ee;function U(){Q=new Qg(I),Q.init(),Ft=new Ix(I,Q),J=new qg(I,Q,t,Ft),$=new Cx(I,Q),J.reversedDepthBuffer&&f&&$.buffers.depth.setReversed(!0),pt=new n1(I),st=new mx,mt=new Rx(I,Q,$,st,J,Ft,pt),Qt=new Zg(_),Kt=new jg(_),T=new c0(I),_t=new Wg(I,T),v=new t1(I,T,pt,_t),B=new s1(I,v,T,pt),rt=new i1(I,J,mt),ht=new Yg(st),q=new px(_,Qt,Kt,Q,J,_t,ht),it=new Ux(_,st),Y=new xx,Ut=new Sx(Q),Lt=new Gg(_,Qt,Kt,$,B,d,c),Pt=new Ex(_,B,J),ee=new Nx(I,pt,J,$),Mt=new Xg(I,Q,pt),Xt=new e1(I,Q,pt),pt.programs=q.programs,_.capabilities=J,_.extensions=Q,_.properties=st,_.renderLists=Y,_.shadowMap=Pt,_.state=$,_.info=pt}U();let ct=new Lh(_,I);this.xr=ct,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let w=Q.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Q.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize(V,K,!1))},this.getSize=function(w){return w.set(V,K)},this.setSize=function(w,F,H=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=w,K=F,e.width=Math.floor(w*G),e.height=Math.floor(F*G),H===!0&&(e.style.width=w+"px",e.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(V*G,K*G).floor()},this.setDrawingBufferSize=function(w,F,H){V=w,K=F,G=H,e.width=Math.floor(w*H),e.height=Math.floor(F*H),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(A)},this.getViewport=function(w){return w.copy(bt)},this.setViewport=function(w,F,H,X){w.isVector4?bt.set(w.x,w.y,w.z,w.w):bt.set(w,F,H,X),$.viewport(A.copy(bt).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(Wt)},this.setScissor=function(w,F,H,X){w.isVector4?Wt.set(w.x,w.y,w.z,w.w):Wt.set(w,F,H,X),$.scissor(D.copy(Wt).multiplyScalar(G).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(w){$.setScissorTest(Jt=w)},this.setOpaqueSort=function(w){ft=w},this.setTransparentSort=function(w){lt=w},this.getClearColor=function(w){return w.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,H=!0){let X=0;if(w){let O=!1;if(P!==null){let at=P.texture.format;O=at===Qa||at===ja||at===$a}if(O){let at=P.texture.type,yt=at===Gn||at===Vi||at===nr||at===sr||at===Ja||at===Ka,It=Lt.getClearColor(),At=Lt.getClearAlpha(),Ht=It.r,qt=It.g,Ot=It.b;yt?(g[0]=Ht,g[1]=qt,g[2]=Ot,g[3]=At,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=Ht,x[1]=qt,x[2]=Ot,x[3]=At,I.clearBufferiv(I.COLOR,0,x))}else X|=I.COLOR_BUFFER_BIT}F&&(X|=I.DEPTH_BUFFER_BIT),H&&(X|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),Lt.dispose(),Y.dispose(),Ut.dispose(),st.dispose(),Qt.dispose(),Kt.dispose(),B.dispose(),_t.dispose(),ee.dispose(),q.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Yn),ct.removeEventListener("sessionend",fu),Ji.stop()};function gt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Rt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let w=pt.autoReset,F=Pt.enabled,H=Pt.autoUpdate,X=Pt.needsUpdate,O=Pt.type;U(),pt.autoReset=w,Pt.enabled=F,Pt.autoUpdate=H,Pt.needsUpdate=X,Pt.type=O}function ot(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function tt(w){let F=w.target;F.removeEventListener("dispose",tt),Dt(F)}function Dt(w){te(w),st.remove(w)}function te(w){let F=st.get(w).programs;F!==void 0&&(F.forEach(function(H){q.releaseProgram(H)}),w.isShaderMaterial&&q.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,H,X,O,at){F===null&&(F=St);let yt=O.isMesh&&O.matrixWorld.determinant()<0,It=$d(w,F,H,X,O);$.setMaterial(X,yt);let At=H.index,Ht=1;if(X.wireframe===!0){if(At=v.getWireframeAttribute(H),At===void 0)return;Ht=2}let qt=H.drawRange,Ot=H.attributes.position,ae=qt.start*Ht,be=(qt.start+qt.count)*Ht;at!==null&&(ae=Math.max(ae,at.start*Ht),be=Math.min(be,(at.start+at.count)*Ht)),At!==null?(ae=Math.max(ae,0),be=Math.min(be,At.count)):Ot!=null&&(ae=Math.max(ae,0),be=Math.min(be,Ot.count));let Be=be-ae;if(Be<0||Be===1/0)return;_t.setup(O,X,It,H,At);let Ce,we=Mt;if(At!==null&&(Ce=T.get(At),we=Xt,we.setIndex(Ce)),O.isMesh)X.wireframe===!0?($.setLineWidth(X.wireframeLinewidth*ue()),we.setMode(I.LINES)):we.setMode(I.TRIANGLES);else if(O.isLine){let kt=X.linewidth;kt===void 0&&(kt=1),$.setLineWidth(kt*ue()),O.isLineSegments?we.setMode(I.LINES):O.isLineLoop?we.setMode(I.LINE_LOOP):we.setMode(I.LINE_STRIP)}else O.isPoints?we.setMode(I.POINTS):O.isSprite&&we.setMode(I.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)qs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),we.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))we.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let kt=O._multiDrawStarts,Le=O._multiDrawCounts,de=O._multiDrawCount,mn=At?T.get(At).bytesPerElement:1,As=st.get(X).currentProgram.getUniforms();for(let gn=0;gn<de;gn++)As.setValue(I,"_gl_DrawID",gn),we.render(kt[gn]/mn,Le[gn])}else if(O.isInstancedMesh)we.renderInstances(ae,Be,O.count);else if(H.isInstancedBufferGeometry){let kt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Le=Math.min(H.instanceCount,kt);we.renderInstances(ae,Be,Le)}else we.render(ae,Be)};function Te(w,F,H){w.transparent===!0&&w.side===bn&&w.forceSinglePass===!1?(w.side=cn,w.needsUpdate=!0,Uo(w,F,H),w.side=mi,w.needsUpdate=!0,Uo(w,F,H),w.side=bn):Uo(w,F,H)}this.compile=function(w,F,H=null){H===null&&(H=w),p=Ut.get(H),p.init(F),M.push(p),H.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),w!==H&&w.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let X=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let at=O.material;if(at)if(Array.isArray(at))for(let yt=0;yt<at.length;yt++){let It=at[yt];Te(It,H,O),X.add(It)}else Te(at,H,O),X.add(at)}),p=M.pop(),X},this.compileAsync=function(w,F,H=null){let X=this.compile(w,F,H);return new Promise(O=>{function at(){if(X.forEach(function(yt){st.get(yt).currentProgram.isReady()&&X.delete(yt)}),X.size===0){O(w);return}setTimeout(at,10)}Q.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let _e=null;function ri(w){_e&&_e(w)}function Yn(){Ji.stop()}function fu(){Ji.start()}let Ji=new hd;Ji.setAnimationLoop(ri),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(w){_e=w,ct.setAnimationLoop(w),w===null?Ji.stop():Ji.start()},ct.addEventListener("sessionstart",Yn),ct.addEventListener("sessionend",fu),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(F),F=ct.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,F,P),p=Ut.get(w,M.length),p.init(F),M.push(p),et.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),$t.setFromProjectionMatrix(et,zn,F.reversedDepth),Z=this.localClippingEnabled,Zt=ht.init(this.clippingPlanes,Z),m=Y.get(w,b.length),m.init(),b.push(m),ct.enabled===!0&&ct.isPresenting===!0){let at=_.xr.getDepthSensingMesh();at!==null&&ul(at,F,-1/0,_.sortObjects)}ul(w,F,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ft,lt),ne=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,ne&&Lt.addToRenderList(m,w),this.info.render.frame++,Zt===!0&&ht.beginShadows();let H=p.state.shadowsArray;Pt.render(H,w,F),Zt===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){let at=F.cameras;if(O.length>0)for(let yt=0,It=at.length;yt<It;yt++){let At=at[yt];pu(X,O,w,At)}ne&&Lt.render(w);for(let yt=0,It=at.length;yt<It;yt++){let At=at[yt];du(m,w,At,At.viewport)}}else O.length>0&&pu(X,O,w,F),ne&&Lt.render(w),du(m,w,F);P!==null&&R===0&&(mt.updateMultisampleRenderTarget(P),mt.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(_,w,F),_t.resetDefaultState(),y=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],Zt===!0&&ht.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function ul(w,F,H,X){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||$t.intersectsSprite(w)){X&&Et.setFromMatrixPosition(w.matrixWorld).applyMatrix4(et);let yt=B.update(w),It=w.material;It.visible&&m.push(w,yt,It,H,Et.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||$t.intersectsObject(w))){let yt=B.update(w),It=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Et.copy(w.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Et.copy(yt.boundingSphere.center)),Et.applyMatrix4(w.matrixWorld).applyMatrix4(et)),Array.isArray(It)){let At=yt.groups;for(let Ht=0,qt=At.length;Ht<qt;Ht++){let Ot=At[Ht],ae=It[Ot.materialIndex];ae&&ae.visible&&m.push(w,yt,ae,H,Et.z,Ot)}}else It.visible&&m.push(w,yt,It,H,Et.z,null)}}let at=w.children;for(let yt=0,It=at.length;yt<It;yt++)ul(at[yt],F,H,X)}function du(w,F,H,X){let O=w.opaque,at=w.transmissive,yt=w.transparent;p.setupLightsView(H),Zt===!0&&ht.setGlobalState(_.clippingPlanes,H),X&&$.viewport(A.copy(X)),O.length>0&&Do(O,F,H),at.length>0&&Do(at,F,H),yt.length>0&&Do(yt,F,H),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function pu(w,F,H,X){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Kn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?ir:Gn,minFilter:zi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));let at=p.state.transmissionRenderTarget[X.id],yt=X.viewport||A;at.setSize(yt.z*_.transmissionResolutionScale,yt.w*_.transmissionResolutionScale);let It=_.getRenderTarget(),At=_.getActiveCubeFace(),Ht=_.getActiveMipmapLevel();_.setRenderTarget(at),_.getClearColor(k),z=_.getClearAlpha(),z<1&&_.setClearColor(16777215,.5),_.clear(),ne&&Lt.render(H);let qt=_.toneMapping;_.toneMapping=vi;let Ot=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),Zt===!0&&ht.setGlobalState(_.clippingPlanes,X),Do(w,H,X),mt.updateMultisampleRenderTarget(at),mt.updateRenderTargetMipmap(at),Q.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let be=0,Be=F.length;be<Be;be++){let Ce=F[be],we=Ce.object,kt=Ce.geometry,Le=Ce.material,de=Ce.group;if(Le.side===bn&&we.layers.test(X.layers)){let mn=Le.side;Le.side=cn,Le.needsUpdate=!0,mu(we,H,X,kt,Le,de),Le.side=mn,Le.needsUpdate=!0,ae=!0}}ae===!0&&(mt.updateMultisampleRenderTarget(at),mt.updateRenderTargetMipmap(at))}_.setRenderTarget(It,At,Ht),_.setClearColor(k,z),Ot!==void 0&&(X.viewport=Ot),_.toneMapping=qt}function Do(w,F,H){let X=F.isScene===!0?F.overrideMaterial:null;for(let O=0,at=w.length;O<at;O++){let yt=w[O],It=yt.object,At=yt.geometry,Ht=yt.group,qt=yt.material;qt.allowOverride===!0&&X!==null&&(qt=X),It.layers.test(H.layers)&&mu(It,F,H,At,qt,Ht)}}function mu(w,F,H,X,O,at){w.onBeforeRender(_,F,H,X,O,at),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(_,F,H,X,w,at),O.transparent===!0&&O.side===bn&&O.forceSinglePass===!1?(O.side=cn,O.needsUpdate=!0,_.renderBufferDirect(H,F,X,O,w,at),O.side=mi,O.needsUpdate=!0,_.renderBufferDirect(H,F,X,O,w,at),O.side=bn):_.renderBufferDirect(H,F,X,O,w,at),w.onAfterRender(_,F,H,X,O,at)}function Uo(w,F,H){F.isScene!==!0&&(F=St);let X=st.get(w),O=p.state.lights,at=p.state.shadowsArray,yt=O.state.version,It=q.getParameters(w,O.state,at,F,H),At=q.getProgramCacheKey(It),Ht=X.programs;X.environment=w.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(w.isMeshStandardMaterial?Kt:Qt).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Ht===void 0&&(w.addEventListener("dispose",tt),Ht=new Map,X.programs=Ht);let qt=Ht.get(At);if(qt!==void 0){if(X.currentProgram===qt&&X.lightsStateVersion===yt)return xu(w,It),qt}else It.uniforms=q.getUniforms(w),w.onBeforeCompile(It,_),qt=q.acquireProgram(It,At),Ht.set(At,qt),X.uniforms=It.uniforms;let Ot=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ot.clippingPlanes=ht.uniform),xu(w,It),X.needsLights=Qd(w),X.lightsStateVersion=yt,X.needsLights&&(Ot.ambientLightColor.value=O.state.ambient,Ot.lightProbe.value=O.state.probe,Ot.directionalLights.value=O.state.directional,Ot.directionalLightShadows.value=O.state.directionalShadow,Ot.spotLights.value=O.state.spot,Ot.spotLightShadows.value=O.state.spotShadow,Ot.rectAreaLights.value=O.state.rectArea,Ot.ltc_1.value=O.state.rectAreaLTC1,Ot.ltc_2.value=O.state.rectAreaLTC2,Ot.pointLights.value=O.state.point,Ot.pointLightShadows.value=O.state.pointShadow,Ot.hemisphereLights.value=O.state.hemi,Ot.directionalShadowMap.value=O.state.directionalShadowMap,Ot.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ot.spotShadowMap.value=O.state.spotShadowMap,Ot.spotLightMatrix.value=O.state.spotLightMatrix,Ot.spotLightMap.value=O.state.spotLightMap,Ot.pointShadowMap.value=O.state.pointShadowMap,Ot.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=qt,X.uniformsList=null,qt}function gu(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=cr.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function xu(w,F){let H=st.get(w);H.outputColorSpace=F.outputColorSpace,H.batching=F.batching,H.batchingColor=F.batchingColor,H.instancing=F.instancing,H.instancingColor=F.instancingColor,H.instancingMorph=F.instancingMorph,H.skinning=F.skinning,H.morphTargets=F.morphTargets,H.morphNormals=F.morphNormals,H.morphColors=F.morphColors,H.morphTargetsCount=F.morphTargetsCount,H.numClippingPlanes=F.numClippingPlanes,H.numIntersection=F.numClipIntersection,H.vertexAlphas=F.vertexAlphas,H.vertexTangents=F.vertexTangents,H.toneMapping=F.toneMapping}function $d(w,F,H,X,O){F.isScene!==!0&&(F=St),mt.resetTextureUnits();let at=F.fog,yt=X.isMeshStandardMaterial?F.environment:null,It=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:rs,At=(X.isMeshStandardMaterial?Kt:Qt).get(X.envMap||yt),Ht=X.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,qt=!!H.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ot=!!H.morphAttributes.position,ae=!!H.morphAttributes.normal,be=!!H.morphAttributes.color,Be=vi;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Be=_.toneMapping);let Ce=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,we=Ce!==void 0?Ce.length:0,kt=st.get(X),Le=p.state.lights;if(Zt===!0&&(Z===!0||w!==S)){let on=w===S&&X.id===y;ht.setState(X,w,on)}let de=!1;X.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Le.state.version||kt.outputColorSpace!==It||O.isBatchedMesh&&kt.batching===!1||!O.isBatchedMesh&&kt.batching===!0||O.isBatchedMesh&&kt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&kt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&kt.instancing===!1||!O.isInstancedMesh&&kt.instancing===!0||O.isSkinnedMesh&&kt.skinning===!1||!O.isSkinnedMesh&&kt.skinning===!0||O.isInstancedMesh&&kt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&kt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&kt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&kt.instancingMorph===!1&&O.morphTexture!==null||kt.envMap!==At||X.fog===!0&&kt.fog!==at||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ht.numPlanes||kt.numIntersection!==ht.numIntersection)||kt.vertexAlphas!==Ht||kt.vertexTangents!==qt||kt.morphTargets!==Ot||kt.morphNormals!==ae||kt.morphColors!==be||kt.toneMapping!==Be||kt.morphTargetsCount!==we)&&(de=!0):(de=!0,kt.__version=X.version);let mn=kt.currentProgram;de===!0&&(mn=Uo(X,F,O));let As=!1,gn=!1,_r=!1,De=mn.getUniforms(),Tn=kt.uniforms;if($.useProgram(mn.program)&&(As=!0,gn=!0,_r=!0),X.id!==y&&(y=X.id,gn=!0),As||S!==w){$.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),De.setValue(I,"projectionMatrix",w.projectionMatrix),De.setValue(I,"viewMatrix",w.matrixWorldInverse);let hn=De.map.cameraPosition;hn!==void 0&&hn.setValue(I,vt.setFromMatrixPosition(w.matrixWorld)),J.logarithmicDepthBuffer&&De.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&De.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,gn=!0,_r=!0)}if(O.isSkinnedMesh){De.setOptional(I,O,"bindMatrix"),De.setOptional(I,O,"bindMatrixInverse");let on=O.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),De.setValue(I,"boneTexture",on.boneTexture,mt))}O.isBatchedMesh&&(De.setOptional(I,O,"batchingTexture"),De.setValue(I,"batchingTexture",O._matricesTexture,mt),De.setOptional(I,O,"batchingIdTexture"),De.setValue(I,"batchingIdTexture",O._indirectTexture,mt),De.setOptional(I,O,"batchingColorTexture"),O._colorsTexture!==null&&De.setValue(I,"batchingColorTexture",O._colorsTexture,mt));let En=H.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&rt.update(O,H,mn),(gn||kt.receiveShadow!==O.receiveShadow)&&(kt.receiveShadow=O.receiveShadow,De.setValue(I,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Tn.envMap.value=At,Tn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(Tn.envMapIntensity.value=F.environmentIntensity),gn&&(De.setValue(I,"toneMappingExposure",_.toneMappingExposure),kt.needsLights&&jd(Tn,_r),at&&X.fog===!0&&it.refreshFogUniforms(Tn,at),it.refreshMaterialUniforms(Tn,X,G,K,p.state.transmissionRenderTarget[w.id]),cr.upload(I,gu(kt),Tn,mt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(cr.upload(I,gu(kt),Tn,mt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&De.setValue(I,"center",O.center),De.setValue(I,"modelViewMatrix",O.modelViewMatrix),De.setValue(I,"normalMatrix",O.normalMatrix),De.setValue(I,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let on=X.uniformsGroups;for(let hn=0,fl=on.length;hn<fl;hn++){let Ki=on[hn];ee.update(Ki,mn),ee.bind(Ki,mn)}}return mn}function jd(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function Qd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,F,H){let X=st.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),st.get(w.texture).__webglTexture=F,st.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:H,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let H=st.get(w);H.__webglFramebuffer=F,H.__useDefaultFramebuffer=F===void 0};let tp=I.createFramebuffer();this.setRenderTarget=function(w,F=0,H=0){P=w,C=F,R=H;let X=!0,O=null,at=!1,yt=!1;if(w){let At=st.get(w);if(At.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(I.FRAMEBUFFER,null),X=!1;else if(At.__webglFramebuffer===void 0)mt.setupRenderTarget(w);else if(At.__hasExternalTextures)mt.rebindTextures(w,st.get(w.texture).__webglTexture,st.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ot=w.depthTexture;if(At.__boundDepthTexture!==Ot){if(Ot!==null&&st.has(Ot)&&(w.width!==Ot.image.width||w.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(w)}}let Ht=w.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(yt=!0);let qt=st.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(qt[F])?O=qt[F][H]:O=qt[F],at=!0):w.samples>0&&mt.useMultisampledRTT(w)===!1?O=st.get(w).__webglMultisampledFramebuffer:Array.isArray(qt)?O=qt[H]:O=qt,A.copy(w.viewport),D.copy(w.scissor),N=w.scissorTest}else A.copy(bt).multiplyScalar(G).floor(),D.copy(Wt).multiplyScalar(G).floor(),N=Jt;if(H!==0&&(O=tp),$.bindFramebuffer(I.FRAMEBUFFER,O)&&X&&$.drawBuffers(w,O),$.viewport(A),$.scissor(D),$.setScissorTest(N),at){let At=st.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,At.__webglTexture,H)}else if(yt){let At=F;for(let Ht=0;Ht<w.textures.length;Ht++){let qt=st.get(w.textures[Ht]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ht,qt.__webglTexture,H,At)}}else if(w!==null&&H!==0){let At=st.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,At.__webglTexture,H)}y=-1},this.readRenderTargetPixels=function(w,F,H,X,O,at,yt,It=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=st.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&yt!==void 0&&(At=At[yt]),At){$.bindFramebuffer(I.FRAMEBUFFER,At);try{let Ht=w.textures[It],qt=Ht.format,Ot=Ht.type;if(!J.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-X&&H>=0&&H<=w.height-O&&(w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+It),I.readPixels(F,H,X,O,Ft.convert(qt),Ft.convert(Ot),at))}finally{let Ht=P!==null?st.get(P).__webglFramebuffer:null;$.bindFramebuffer(I.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(w,F,H,X,O,at,yt,It=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=st.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&yt!==void 0&&(At=At[yt]),At)if(F>=0&&F<=w.width-X&&H>=0&&H<=w.height-O){$.bindFramebuffer(I.FRAMEBUFFER,At);let Ht=w.textures[It],qt=Ht.format,Ot=Ht.type;if(!J.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ae),I.bufferData(I.PIXEL_PACK_BUFFER,at.byteLength,I.STREAM_READ),w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+It),I.readPixels(F,H,X,O,Ft.convert(qt),Ft.convert(Ot),0);let be=P!==null?st.get(P).__webglFramebuffer:null;$.bindFramebuffer(I.FRAMEBUFFER,be);let Be=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Lf(I,Be,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ae),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,at),I.deleteBuffer(ae),I.deleteSync(Be),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,H=0){let X=Math.pow(2,-H),O=Math.floor(w.image.width*X),at=Math.floor(w.image.height*X),yt=F!==null?F.x:0,It=F!==null?F.y:0;mt.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,H,0,0,yt,It,O,at),$.unbindTexture()};let ep=I.createFramebuffer(),np=I.createFramebuffer();this.copyTextureToTexture=function(w,F,H=null,X=null,O=0,at=null){at===null&&(O!==0?(qs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),at=O,O=0):at=0);let yt,It,At,Ht,qt,Ot,ae,be,Be,Ce=w.isCompressedTexture?w.mipmaps[at]:w.image;if(H!==null)yt=H.max.x-H.min.x,It=H.max.y-H.min.y,At=H.isBox3?H.max.z-H.min.z:1,Ht=H.min.x,qt=H.min.y,Ot=H.isBox3?H.min.z:0;else{let En=Math.pow(2,-O);yt=Math.floor(Ce.width*En),It=Math.floor(Ce.height*En),w.isDataArrayTexture?At=Ce.depth:w.isData3DTexture?At=Math.floor(Ce.depth*En):At=1,Ht=0,qt=0,Ot=0}X!==null?(ae=X.x,be=X.y,Be=X.z):(ae=0,be=0,Be=0);let we=Ft.convert(F.format),kt=Ft.convert(F.type),Le;F.isData3DTexture?(mt.setTexture3D(F,0),Le=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(mt.setTexture2DArray(F,0),Le=I.TEXTURE_2D_ARRAY):(mt.setTexture2D(F,0),Le=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);let de=I.getParameter(I.UNPACK_ROW_LENGTH),mn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),As=I.getParameter(I.UNPACK_SKIP_PIXELS),gn=I.getParameter(I.UNPACK_SKIP_ROWS),_r=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ce.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ce.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ht),I.pixelStorei(I.UNPACK_SKIP_ROWS,qt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ot);let De=w.isDataArrayTexture||w.isData3DTexture,Tn=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let En=st.get(w),on=st.get(F),hn=st.get(En.__renderTarget),fl=st.get(on.__renderTarget);$.bindFramebuffer(I.READ_FRAMEBUFFER,hn.__webglFramebuffer),$.bindFramebuffer(I.DRAW_FRAMEBUFFER,fl.__webglFramebuffer);for(let Ki=0;Ki<At;Ki++)De&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,st.get(w).__webglTexture,O,Ot+Ki),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,st.get(F).__webglTexture,at,Be+Ki)),I.blitFramebuffer(Ht,qt,yt,It,ae,be,yt,It,I.DEPTH_BUFFER_BIT,I.NEAREST);$.bindFramebuffer(I.READ_FRAMEBUFFER,null),$.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(O!==0||w.isRenderTargetTexture||st.has(w)){let En=st.get(w),on=st.get(F);$.bindFramebuffer(I.READ_FRAMEBUFFER,ep),$.bindFramebuffer(I.DRAW_FRAMEBUFFER,np);for(let hn=0;hn<At;hn++)De?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,En.__webglTexture,O,Ot+hn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,En.__webglTexture,O),Tn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,on.__webglTexture,at,Be+hn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,on.__webglTexture,at),O!==0?I.blitFramebuffer(Ht,qt,yt,It,ae,be,yt,It,I.COLOR_BUFFER_BIT,I.NEAREST):Tn?I.copyTexSubImage3D(Le,at,ae,be,Be+hn,Ht,qt,yt,It):I.copyTexSubImage2D(Le,at,ae,be,Ht,qt,yt,It);$.bindFramebuffer(I.READ_FRAMEBUFFER,null),$.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Tn?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(Le,at,ae,be,Be,yt,It,At,we,kt,Ce.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(Le,at,ae,be,Be,yt,It,At,we,Ce.data):I.texSubImage3D(Le,at,ae,be,Be,yt,It,At,we,kt,Ce):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,at,ae,be,yt,It,we,kt,Ce.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,at,ae,be,Ce.width,Ce.height,we,Ce.data):I.texSubImage2D(I.TEXTURE_2D,at,ae,be,yt,It,we,kt,Ce);I.pixelStorei(I.UNPACK_ROW_LENGTH,de),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,mn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,As),I.pixelStorei(I.UNPACK_SKIP_ROWS,gn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,_r),at===0&&F.generateMipmaps&&I.generateMipmap(Le),$.unbindTexture()},this.initRenderTarget=function(w){st.get(w).__webglFramebuffer===void 0&&mt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?mt.setTextureCube(w,0):w.isData3DTexture?mt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?mt.setTexture2DArray(w,0):mt.setTexture2D(w,0),$.unbindTexture()},this.resetState=function(){C=0,R=0,P=null,$.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var Uh={ride0:[0,0,580,483,.0073306,-2.107538,-2.551604],ride1:[584,0,597,482,.0073306,-2.202835,-2.544274],ride2:[1185,0,610,480,.0073306,-2.217497,-2.529613],dino0:[1799,0,422,267,.0108318,-2.247604,-2.028244],dino1:[2225,0,422,267,.0108318,-2.280099,-2.093235],dino2:[2651,0,418,275,.0108318,-2.236772,-2.104067],dino3:[0,487,423,269,.0108318,-2.280099,-2.039076],rideRear:[427,487,436,346,.0102317,-2.230502,-2.505869],look0:[867,487,448,339,.0103682,-2.322481,-2.479225],look1:[1319,487,448,339,.0103682,-2.322481,-2.479225],studio000:[1771,487,232,340,.0076842,-1.194895,-2.251105],studio001:[2007,487,252,338,.0076842,-1.194895,-2.243421],studio002:[2263,487,277,337,.0076842,-1.294789,-2.228053],studio003:[2544,487,274,340,.0076842,-1.194895,-2.251105],studio100:[0,837,260,352,.0076842,-1.194895,-2.335632],studio101:[264,837,260,351,.0076842,-1.194895,-2.335632],studio102:[528,837,277,351,.0076842,-1.294789,-2.327947],studio103:[809,837,274,352,.0076842,-1.194895,-2.335632],studio200:[1087,837,232,394,.0076842,-1.194895,-2.666053],studio201:[1323,837,252,393,.0076842,-1.194895,-2.666053],studio202:[1579,837,277,390,.0076842,-1.294789,-2.635316],studio203:[1860,837,274,393,.0076842,-1.194895,-2.658368],studio300:[2138,837,253,343,.0076842,-1.194895,-2.274158],studio301:[2395,837,253,341,.0076842,-1.194895,-2.266474],studio302:[2652,837,277,342,.0076842,-1.294789,-2.266474],studio303:[0,1235,274,343,.0076842,-1.194895,-2.274158],studio400:[278,1235,246,340,.0076842,-1.194895,-2.251105],studio401:[528,1235,283,338,.0076842,-1.194895,-2.243421],studio402:[815,1235,320,337,.0076842,-1.294789,-2.228053],studio403:[1139,1235,316,340,.0076842,-1.194895,-2.251105],studio010:[1459,1235,222,338,.0076842,-.649316,-2.235737],studio011:[1685,1235,253,337,.0076842,-.887526,-2.235737],studio012:[1942,1235,256,334,.0076842,-.833737,-2.205],studio013:[2202,1235,256,338,.0076842,-.910579,-2.235737],studio110:[2462,1235,242,352,.0076842,-.803,-2.320263],studio111:[2708,1235,242,351,.0076842,-.803,-2.320263],studio112:[0,1591,256,351,.0076842,-.833737,-2.312579],studio113:[260,1591,256,352,.0076842,-.910579,-2.327947],studio210:[520,1591,222,392,.0076842,-.649316,-2.650684],studio211:[746,1591,253,391,.0076842,-.887526,-2.650684],studio212:[1003,1591,256,389,.0076842,-.833737,-2.627632],studio213:[1263,1591,256,392,.0076842,-.910579,-2.650684],studio310:[1523,1591,235,341,.0076842,-.749211,-2.258789],studio311:[1762,1591,253,339,.0076842,-.887526,-2.251105],studio312:[2019,1591,256,340,.0076842,-.833737,-2.251105],studio313:[2279,1591,256,341,.0076842,-.910579,-2.258789],studio410:[2539,1591,235,338,.0076842,-.749211,-2.235737],studio411:[0,1987,295,337,.0076842,-1.210263,-2.235737],studio412:[299,1987,299,334,.0076842,-1.164158,-2.205],studio413:[602,1987,298,338,.0076842,-1.233316,-2.235737],bow:[904,1987,309,154,.0080191,-1.23895,-.735346],present:[1217,1987,298,244,.0076555,-1.14067,-.933971],wand0:[1519,1987,285,245,.010709,-1.269022,-2.258313],wand1:[1808,1987,286,244,.010709,-1.890147,-2.247604],cheer10:[2098,1987,224,289,.009284,-1.155852,-2.321556],cheer20:[2326,1987,224,325,.009284,-1.155852,-2.655778],cheer30:[2554,1987,224,282,.009284,-1.155852,-2.256568],cheer40:[2782,1987,224,280,.009284,-1.155852,-2.238],cheer11:[0,2329,220,288,.009284,-.923753,-2.312272],cheer21:[224,2329,220,324,.009284,-.923753,-2.646494],cheer31:[448,2329,220,281,.009284,-.923753,-2.247284],cheer41:[672,2329,220,279,.009284,-.923753,-2.228716],baker0:[896,2329,171,283,.0107438,-1.240909,-2.676529],baker1:[1071,2329,163,282,.0107438,-.65,-2.665785],dive0:[1238,2329,205,262,.0105,-1.2705,-2.344],dive1:[1447,2329,196,261,.0105,-.882,-2.3335],side00:[1647,2329,152,239,.0109117,-1.052977,-2.239359],side10:[1803,2329,170,248,.0109117,-1.052977,-2.326652],side20:[1977,2329,152,277,.0109117,-1.052977,-2.654003],side30:[2133,2329,152,241,.0109117,-1.052977,-2.261182],side40:[2289,2329,152,239,.0109117,-1.052977,-2.239359],side01:[2445,2329,125,238,.0109117,-.769274,-2.228447],side11:[2574,2329,147,248,.0109117,-.802009,-2.315741],side21:[2725,2329,125,276,.0109117,-.769274,-2.643091],side31:[2854,2329,125,240,.0109117,-.769274,-2.250271],side41:[0,2657,125,238,.0109117,-.769274,-2.228447],winter0:[129,2657,182,239,.0110602,-1.27745,-2.27745],winter1:[315,2657,179,239,.0110602,-.746562,-2.27745],happy0:[498,2657,200,249,.0104651,-1.255814,-2.245349],happy1:[702,2657,193,248,.0104651,-.868605,-2.234884],rear00:[899,2657,147,232,.0112317,-.600894,-2.238783],rear10:[1050,2657,165,241,.0112317,-.803065,-2.328636],rear20:[1219,2657,147,269,.0112317,-.600894,-2.654355],rear30:[1370,2657,161,234,.0112317,-.758138,-2.261246],rear40:[1535,2657,152,232,.0112317,-.657053,-2.238783],rear01:[1691,2657,145,231,.0112317,-.97154,-2.227551],rear11:[1840,2657,158,241,.0112317,-.97154,-2.317405],rear21:[2002,2657,145,268,.0112317,-.97154,-2.643123],rear31:[2151,2657,154,233,.0112317,-.97154,-2.250015],rear41:[2309,2657,149,231,.0112317,-.97154,-2.227551],throw0:[2462,2657,122,230,.0113529,-.669824,-2.248824],throw1:[2588,2657,127,230,.0113529,-.703882,-2.248824],basket0:[2719,2657,233,182,.009434,-1.103774,-1.252075],basket1:[0,2930,233,182,.009434,-1.103774,-1.252075],basket2:[237,2930,233,182,.009434,-1.103774,-1.252075],garden00:[474,2930,173,235,.0114286,-1.262857,-2.321429],garden01:[651,2930,161,236,.0114286,-1.251429,-2.321429],garden10:[816,2930,153,236,.0114286,-.622857,-2.321429],garden11:[973,2930,160,235,.0114286,-.714286,-2.321429],friend0:[1137,2930,187,214,.0105085,-.982542,-2.161186],friend1:[1328,2930,187,214,.0105085,-.982542,-2.161186],friend2:[1519,2930,187,208,.0105085,-.982542,-2.098136],friend3:[1710,2930,187,214,.0105085,-.982542,-2.161186],friend4:[1901,2930,187,207,.0105085,-.982542,-2.087627],friend5:[2092,2930,187,211,.0105085,-.982542,-2.129661],castle:[2283,2930,134,198,.0174216,-1.175958,-2.066028],town:[2421,2930,149,164,.0156794,-1.168118,-1.182927],cloud:[2574,2930,234,131,.010453,-1.165505,-.674216],balloon:[2812,2930,131,200,.0097561,-.639024,-1.502439],face2:[0,3170,206,230,.0068116,-.701594,-.783333],face1:[210,3170,206,230,.0068116,-.701594,-.783333],face0:[420,3170,206,230,.0068116,-.701594,-.783333],card:[630,3170,206,230,.0068116,-.701594,-.783333],face3:[840,3170,206,230,.0068116,-.701594,-.783333],face6:[1050,3170,206,230,.0068116,-.701594,-.783333],face5:[1260,3170,206,230,.0068116,-.701594,-.783333],face4:[1470,3170,206,230,.0068116,-.701594,-.783333],starBall:[1680,3170,211,211,.009551,-1.007633,-1.007633],fish0:[1895,3170,132,100,.0097107,-.757438,-.485537],fish1:[2031,3170,112,106,.0097107,-.543802,-.582645],fish2:[2147,3170,144,88,.0097107,-.689463,-.417562],fish3:[2295,3170,132,100,.0097107,-.757438,-.485537],fruit0:[2431,3170,140,162,.0122768,-.859375,-1.124911],fruit1:[2575,3170,140,162,.0122768,-.859375,-1.124911],star:[2719,3170,176,168,.0110092,-.968807,-1.034862],mascot:[2899,3170,114,100,.013,-.741,-.741],pine:[0,3404,69,110,.0227979,-.786528,-2.49171],fungus:[73,3404,43,48,.0204403,-.439465,-.919906],plant:[120,3404,68,40,.0204403,-.705189,-.674623],petals:[192,3404,73,74,.0182895,-.640132,-.676711]};var ei=[{name:"\uBB34\uC9C0\uAC1C \uD558\uB298",target:18,item:"\uBCC4",action:"\uBCC4\uC744 \uD5A5\uD574 \uC6C0\uC9C1\uC5EC \uBD10!",keyboard:"\u2190 \u2192",caption:"\uAD6C\uB984\uACE0\uB798\uC640 \uCCAB \uBE44\uD589",bg:"sky",music:"flight"},{name:"\uB538\uAE30 \uC815\uC6D0",target:12,item:"\uB538\uAE30",action:"\uBC14\uAD6C\uB2C8\uB85C \uB538\uAE30\uB97C \uBC1B\uC544 \uBD10!",keyboard:"\u2190 \u2192",caption:"\uC0C8\uCF64\uB2EC\uCF64 \uB538\uAE30 \uC18C\uD48D",bg:"garden",music:"picnic"},{name:"\uC0B0\uD638 \uBC14\uB2E4",target:16,item:"\uCE5C\uAD6C",action:"\uBE44\uB217\uBC29\uC6B8\uC744 \uD1A1\uD1A1 \uD130\uB728\uB824 \uBD10!",keyboard:"\uBC29\uD5A5\uD0A4 + \uC2A4\uD398\uC774\uC2A4",caption:"\uBC14\uB2F7\uC18D \uCE5C\uAD6C\uB97C \uAD6C\uD588\uC5B4!",bg:"ocean",music:"dream"},{name:"\uACF5\uB8E1 \uC232",target:12,item:"\uBCC4",action:"\uD654\uBA74\uC744 \uB20C\uB7EC \uD3F4\uC9DD \uB6F0\uC5B4 \uBD10!",keyboard:"\uC2A4\uD398\uC774\uC2A4",caption:"\uAF2C\uB9C8 \uACF5\uB8E1\uACFC \uD3F4\uC9DD!",bg:"jungle",music:"picnic"},{name:"\uACFC\uC790 \uB9C8\uC744",target:7,item:"\uC9DD",action:"\uAC19\uC740 \uADF8\uB9BC \uB450 \uC7A5\uC744 \uCC3E\uC544 \uBD10!",keyboard:"\uBC29\uD5A5\uD0A4 + \uC2A4\uD398\uC774\uC2A4",caption:"\uC6B0\uB9AC \uB458\uC740 \uAF2C\uB9C8 \uC694\uB9AC\uC0AC",bg:"candy",music:"picnic"},{name:"\uB208\uAF43 \uC5B8\uB355",target:12,item:"\uB208\uC0AC\uB78C",action:"\uB208\uC0AC\uB78C\uC744 \uB20C\uB7EC \uB208\uBB49\uCE58\uB97C \uB358\uC838 \uBD10!",keyboard:"\uBC29\uD5A5\uD0A4 + \uC2A4\uD398\uC774\uC2A4",caption:"\uB208\uC0AC\uB78C\uC774 \uC6C3\uC5C8\uC5B4!",bg:"snow",music:"flight"},{name:"\uB2EC\uBE5B \uAD81\uC804",target:3,item:"\uBCC4\uC790\uB9AC",action:"\uBE5B\uB098\uB294 \uBCC4\uC744 \uC774\uC5B4 \uBD10!",keyboard:"\uC2A4\uD398\uC774\uC2A4",caption:"\uC6B0\uB9AC\uAC00 \uADF8\uB9B0 \uBC24\uD558\uB298",bg:"night",music:"dream"}],xd={name:"\uBCC4\uACF5 \uB180\uC774",target:14,item:"\uBCC4\uACF5",action:"\uBC18\uC9DD\uC774\uB294 \uCABD\uC744 \uB20C\uB7EC \uBD10!",keyboard:"A  /  L",caption:"\uC6B0\uB9AC\uB294 \uD658\uC0C1\uC758 \uC9DD\uAFCD!",bg:"sunset",music:"picnic"},go=[...ei,xd],Hi=[...ei,{name:"\uBCC4\uBE5B \uD3B8\uC9C0"},xd],hr=s=>s===8?"pair":"memory"+(s+1),vs=s=>s<7?"isle"+(s+1):"bean",Ms=["\uC0AC\uB791\uD558\uB294 \uAC74\uD638\uC640 \uB2E4\uC2AC\uC774\uC5D0\uAC8C","\uC791\uC740 \uAC00\uC9C0 \uD558\uB098\uB85C \uC2DC\uC791\uD55C \uBAA8\uD5D8, \uC7AC\uBBF8\uC788\uC5C8\uC5B4?","\uB108\uD76C \uB458\uC774 \uD568\uAED8 \uC6C3\uC744 \uB54C,","\uD558\uB298\uC5D0 \uBCC4\uC774 \uD558\uB098 \uB354 \uC0DD\uAE34\uB300.","\uC624\uB298\uB3C4, \uB0B4\uC77C\uB3C4, \uB9C8\uC74C\uAECF \uC6C3\uACE0 \uAFC8\uAFB8\uB834."],gd=new URLSearchParams(globalThis.location?.search||"").get("pass"),Wn=gd==="1"?1:gd==="2"?2:0,Uc=["\uD568\uAED8","\uAC74\uD638","\uB2E4\uC2AC"];function ys(s=Wn){return"starwhale.keonho-daseul.1"+(s?".ticket"+s:"")}function _d(s){if([0,1,2].includes(s)){Wn=s;try{let t=new URL(location.href);s?t.searchParams.set("pass",String(s)):t.searchParams.delete("pass"),history.replaceState(null,"",t)}catch{}}}var Nh=new Map;function xo(s=Wn){let t=ys(s),e=Nh.get(t);if(!e)try{e=JSON.parse(localStorage.getItem(t))}catch{}let n=ei.map((i,r)=>e?.won?.[r]===!0);return{won:n,team:e?.team===!0,read:n.every(Boolean)&&e?.read===!0,muted:e?.muted===!0,intro:e?.intro===!0}}function _o(s){let t=xo();for(let e=0;e<ei.length;e++)s.won[e]||=t.won[e];s.team||=t.team,s.intro||=t.intro,s.read||=t.read;try{return localStorage.setItem(ys(),JSON.stringify(s)),Nh.delete(ys()),!0}catch{return Nh.set(ys(),s),!1}}var wt=(s,t,e)=>Math.max(t,Math.min(e,s)),Ct=(s,t)=>s+Math.random()*(t-s),pe=(s,t,e)=>s+(t-s)*e,Je=(s,t,e,n)=>pe(s,t,1-Math.exp(-e*n)),ve=s=>(s=wt(s,0,1),s*s*(3-2*s)),fn=s=>s[Math.floor(Math.random()*s.length)];function bi(s){let t=[...s];for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}var Fh=Math.PI*2,Nc=["#ffce34","#ff5b97","#33eab6","#36c3ff","#bc81ff","#ff873c"],yd=["\uB178\uB791","\uBD84\uD64D","\uBBFC\uD2B8","\uD558\uB298","\uBCF4\uB77C","\uC8FC\uD669","\uBB34\uC9C0\uAC1C"];function Gi(s,t){return s<Nc.length?Nc[s]:"hsl("+(t*324+341)%360+", 98%, 64%)"}function Oh(s){let t=(i,r)=>Array.from({length:i+1},(o,a)=>r(a/i*Fh)),e=(i,r)=>({i,p:r}),n=(i,r,o)=>t(44,a=>[i+o*Math.sin(a),r+o*Math.cos(a)]);switch(s%4){case 0:return[e(1,t(88,i=>[.5+.355*Math.sin(i)**3,.462-.0214*(13*Math.cos(i)-5*Math.cos(2*i)-2*Math.cos(3*i)-Math.cos(4*i))]))];case 1:return[e(0,t(10,i=>{let r=Math.round(10*i/Fh)%2?.19:.383;return[.5+r*Math.sin(i),.52-r*Math.cos(i)]}))];case 2:return[e(6,n(.5,.5,.357)),e(3,[[.36,.39],[.36,.456]]),e(3,[[.64,.39],[.64,.456]]),e(1,t(20,i=>[.5-.17*Math.cos(i/2),.58+.1*Math.sin(i/2)]))];default:return[e(2,[[.5,.55],[.472,.664],[.51,.754],[.5,.88]]),e(2,[[.489,.732],[.66,.657],[.743,.659],[.634,.76],[.501,.78]]),e(1,t(88,i=>{let r=.237+.058*Math.cos(5*i);return[.5+r*Math.sin(i),.397-r*Math.cos(i)]})),e(0,n(.5,.397,.076))]}}function vd(s){let t=[],e=[],n=[],i=[],r=new Bt,o=new Oi(1,11,7),a=1,c=1,l=0,h=0;for(let{p:R}of s)for(let[P,y]of R)a=Math.min(P,a),c=Math.min(y,c),l=Math.max(P,l),h=Math.max(y,h);let u=l-a,f=h-c,d=(a+l)*.5,g=(c+h)*.5,x=Math.max(u,f,.195),m=wt(.013/x,.014,.042),p=(R,P,y,S,A,D,N)=>{let k=R.attributes.position,z=R.attributes.normal,V=t.length/3;for(let K=0;K<k.count;K++){t.push(k.getX(K)*P+y.x,k.getY(K)*P+y.y,k.getZ(K)*P+y.z),e.push(z.getX(K),z.getY(K),z.getZ(K));let G=D+(N?Math.floor(K/11)/N:0);r.set(Gi(S,G+A*.21)),n.push(r.r,r.g,r.b)}for(let K=0;K<R.index.count;K++)i.push(V+R.index.getX(K))},b=new L,M=[];for(let[R,{p:P,i:y}]of s.entries()){let S=P.map(([k,z],V)=>{let K=(k-d)/x,G=(g-z)/x;return new L(K,G,.071*Math.sin(K*5.8+G*4.5+R*.88)+.029*Math.sin(V/P.length*Fh)+.021*Math.cos(R*.45))});if(p(o,S.length===1?m*1.52:m,S[0],y,R,0),S.length===1){M.push(S);continue}let A=new Fi(S,!1,"centripetal"),D=wt(Math.ceil(A.getLength()*85),8,460),N=new cs(A,D,m,10,!1);p(N,1,b,y,R,0,D),p(o,m,S.at(-1),y,R,1),M.push(A.getSpacedPoints(Math.min(D,160))),N.dispose()}o.dispose();let _=new Ee;_.setIndex(i);for(let[R,P]of[["position",t],["normal",e],["color",n]])_.setAttribute(R,new se(P,3));let E=new ls({vertexColors:!0,shininess:71,specular:16774124});E.onBeforeCompile=R=>{R.fragmentShader=R.fragmentShader.replace("#include <opaque_fragment>",`
    float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.3);
    outgoingLight+=diffuseColor.rgb*(.33+rim*2.3)+vec3(.31,.31,.42)*rim;
    #include <opaque_fragment>
   `)};let C=new ke(_,E);return C.rotation.order="YXZ",{mesh:C,paths:M,dispose(){C.removeFromParent(),_.dispose(),E.dispose()}}}var Md=Math.PI*2,Bh=["#ff4a65","#ff9334","#fff041","#5ded8c","#47eff9","#428aff","#cd71f9"],Fc=class{constructor(t){this.domElement=t,this.c=t.getContext("2d"),this.software=!0,this.atlas=new Image,this.atlas.src=ASSETS.cast,this.info={render:{calls:0}}}setPixelRatio(t){this.dpi=t}setSize(t,e){this.W=this.domElement.width=Math.round(t*this.dpi),this.H=this.domElement.height=Math.round(e*this.dpi),this.c.imageSmoothingQuality="high"}clear(){this.c.clearRect(0,0,this.W,this.H)}project(t,e=1){let n=t.clone().applyMatrix4(this.cam.matrixWorldInverse),i=this.cam.isPerspectiveCamera?-n.z:1;return n.applyMatrix4(this.cam.projectionMatrix),{x:(.5+n.x*.5)*this.W,y:(.5-n.y*.5)*this.H,k:e*this.scale/i}}point(t){let e=new L().setFromMatrixPosition(t.matrixWorld);return this.project(e,new L().setFromMatrixScale(t.matrixWorld).x)}draw(t,e,{a:n=e.rotation.z,mirror:i=!1,width:r=1,opacity:o=1,shine:a=0}={}){if(!e.visible||!Uh[t])return;let{x:c,y:l,k:h}=this.point(e);if(!(h>.05)||Math.abs(c)>this.W+4*h||Math.abs(l)>this.H+4*h)return;let[u,f,d,g,x,m,p]=Uh[t],b=this.c;b.save(),b.translate(c,l),b.rotate(-n),b.scale((i?-1:1)*r,1),b.globalAlpha=o,a&&(b.shadowColor="#ffcb39",b.shadowBlur=Math.max(4,a*h)),b.drawImage(this.atlas,u,f,d,g,h*m,h*p,h*x*d,h*x*g),b.restore(),this.info.render.calls++}oval(t,e,n,i,r="",o=.05){if(!(t.k>0))return;let a=this.c;a.beginPath(),a.ellipse(t.x,t.y,t.k*e,t.k*n,0,0,Md),i&&(a.fillStyle=i,a.fill()),r&&(a.strokeStyle=r,a.lineWidth=t.k*o,a.stroke())}ring(t,e=1.12){this.oval(t,e,e,"","#ffeb66",.065)}kids(t,e){t.players.forEach((n,i)=>this.draw(e+i,n.root))}flight(t){let{c:e}=this;t.skyline.map((r,o)=>({o:r.o,i:o})).sort((r,o)=>r.o.position.z-o.o.position.z).forEach(({o:r,i:o})=>{if(!r.visible||r.position.z>3.6)return;let a=Math.min(.97,.47+(r.position.z+61)*.01);this.draw(o>=43?"balloon":o>=11?"cloud":o%3===1?"town":"castle",r,{opacity:a})});for(let r of[t.startArch,t.arch]){if(!r.visible)continue;let{x:o,y:a,k:c}=this.point(r);if(!(c<1))for(let l=0;l<7;l++)e.beginPath(),e.arc(o,a,c*(1-.045*l),Math.PI,Md),e.strokeStyle=Bh[l],e.lineWidth=c*.049,e.stroke()}if(t.trail.mesh.visible){let r=t.trail.mesh.geometry.attributes.position,o=Array.from({length:r.count},(a,c)=>this.project(new L().fromBufferAttribute(r,c)));e.save(),e.globalAlpha=.85;for(let a=0;a<6;a++){e.beginPath();for(let c=a;c<o.length;c+=7)e.lineTo(o[c].x,o[c].y);for(let c=o.length-6+a;c>0;c-=7)e.lineTo(o[c].x,o[c].y);e.fillStyle=Bh[a],e.fill()}e.restore()}for(let r of t.pickups)if(r.root.visible){if(r.ring.visible){let o=this.point(r.ring);for(let a=0;a<3;a++)this.oval(o,1.43-a*.08,1.43-a*.08,"",Bh[2*a],.084)}this.draw("star",r.root,{a:r.body.rotation.z,shine:.29})}let n=Math.cos(t.crew.root.rotation.y)>0,i=t.glance[t.rider]>.67?"look"+t.rider:"rideRear";this.draw(n?"ride"+Math.floor(t.t*3)%3:i,t.crew.root)}garden(t){for(let{f:i}of t.flowers)this.draw("petals",i);this.draw("mascot",t.bean.root);let e=this.point(t.shade);this.oval(e,.47,.048,"#51253738");let n=Math.abs(t.v)>.04?Math.floor(t.s.t*6)%2:0;for(let[i,r]of t.children.entries())this.draw(t.s.ending?"studio0"+i+"0":t.joy>.15?"happy"+i:"garden"+i+n,r.root,{a:t.v*-.076});this.draw("basket"+(t.s.score>0?t.s.score>6?2:1:0),t.bag.g);for(let i of t.fruits)this.draw("fruit"+Number(i.bonus),i.g,{shine:i.bonus?.59:0})}reef(t){let{c:e}=this;this.kids(t,"dive");for(let n of t.floaters){if(!n.g.visible)continue;let i=n.models.indexOf(n.animal);if(this.draw("fish"+i,n.animal,{mirror:(i===0||i===3)&&Math.cos(n.animal.rotation.y)<0}),!n.pop){let r=this.point(n.g),{x:o,y:a,k:c}=r;if(c<=0)continue;let l=e.createRadialGradient(o,a,c*.61,o,a,c);l.addColorStop(0,"#b6e6ff13"),l.addColorStop(.68,"#55eee542"),l.addColorStop(1,"#f6acff97"),this.oval(r,1,1,l,"#f8feffdf",.028),this.oval({x:o-c*.52,y:a-c*.62,k:c},.197,.103,"#ffffffe2"),this.oval({x:o-c*.307,y:a-c*.778,k:c},.057,.057,"white")}}t.cursor.visible&&this.ring(this.point(t.cursor),1)}jungle(t){for(let[n,{o:i}]of t.bg.entries())this.draw(n%4===1?"fungus":n%3?"plant":"petals",i);let e=this.point(t.shadow);this.oval(e,.49,.054,"#52325a39"),this.draw("dino"+(t.jump>=0?3:Math.floor(t.walk*7)%3),t.ride.root),this.draw("mascot",t.mascot.root);for(let n of t.all)for(let i of n.stars)this.draw("star",i.root,{shine:.18})}memory(t){this.kids(t,"baker");for(let e of t.cards){let n=this.point(e.obj);(e.backLight.visible||e.i===t.chosen)&&this.oval(n,1,1.07,"#ffdd4888",e.i===t.chosen?"#fff58a":""),this.draw(e.front.visible?"face"+e.type:"card",e.obj,{width:Math.abs(Math.cos(e.flip.rotation.y))})}}snow(t){for(let e of t.trees)this.draw("pine",e);for(let[e,n]of t.pals.entries()){let i=this.point(n.parent);this.oval({...i,y:i.y+i.k*.107},1.14,.182,"#503d7b40"),this.oval(i,1.1,.143,"#fff"),this.draw("friend"+e,n.friend)}t.players.forEach((e,n)=>this.draw((t.turns[n]>.54?"throw":"winter")+n,e.root));for(let e of t.flying)e.o.visible&&this.oval(this.point(e.o),.227,.227,"white","#cff8ff");t.cursor.visible&&this.ring(this.point(t.cursor),1)}night(t){this.kids(t,"wand"),this.draw("mascot",t.mascot.root);for(let e of t.stars){if(!e.anchor.visible)continue;let n=this.point(e.anchor);e.ring.visible&&this.ring(n,1.37),e.pick.visible?this.draw("star",e.pick,{shine:.52}):this.draw("star",e.dot,{opacity:.42})}}gift(t){t.kids.forEach((e,n)=>this.draw("happy"+n,e.root)),t.stars.forEach(e=>this.draw("star",e,{shine:.65})),this.draw("present",t.box.base),this.draw("bow",t.box.lid),this.draw("mascot",t.friend.root)}team(t){for(let e of t.balloons)this.draw("balloon",e);for(let e of t.clouds)this.draw("cloud",e);for(let[e,n]of t.players.entries())this.draw(t.bounce[e]>.25||t.s.ending?"happy"+e:"garden"+e+0,n.root);if(t.target.visible){let e=this.point(t.target);this.oval(e,1,1,"#fff8ae44","#ed7613",.17),this.oval(e,1,1,"","#fff689",.084)}for(let{g:e}of t.medals)this.draw("star",e);for(let e of t.trail)this.draw("star",e);this.draw("starBall",t.ball,{shine:.36}),this.draw("mascot",t.ref.root)}studio(t){for(let e of t.stars)this.draw("star",e);for(let[e,n]of t.actors.entries()){n.pad.visible&&this.oval(this.point(n.pad),.326,.047,"#64324544");let i=Math.cos(n.yaw);i>.51?this.draw("studio"+t.theme+e+n.pose,n.h.root):i<-.74?this.draw("rear"+t.theme+e,n.h.root):this.draw("side"+t.theme+e,n.h.root,{mirror:Math.sin(n.yaw)<0})}this.draw("mascot",t.bean.root)}sketch(t){if(this.kids(t,"wand"),this.draw("mascot",t.mascot.root),!t.toy)return;let{mesh:e,paths:n}=t.toy,i=this.c,r=this.point(e),o=t.lines.length?t.lines:t.guide;i.save(),i.lineCap=i.lineJoin="round";for(let[a,c]of n.entries()){let l=c.map(f=>this.project(f.clone().applyMatrix4(e.matrixWorld))),h=o[a].i,u=Gi(h,0);if(l.length===1){this.oval({...l[0],k:r.k},.03,.03,u);continue}i.beginPath();for(let f of l)i.lineTo(f.x,f.y);if(h===6){let f=i.createLinearGradient(r.x-r.k/2,r.y-r.k/2,r.x+r.k/2,r.y+r.k/2);for(let d=0;d<=10;d++)f.addColorStop(d*.1,Gi(6,d*.1));i.strokeStyle=f}else i.strokeStyle=u;i.lineWidth=r.k*.034,i.shadowBlur=8,i.shadowColor=u,i.stroke(),i.shadowBlur=0,i.lineWidth=r.k*.007,i.strokeStyle="#fff9",i.stroke()}i.restore()}frame(t){if(!this.atlas.naturalWidth||!t.playback)return;this.cam=t.camera,this.cam.updateMatrixWorld(),t.scene.updateMatrixWorld(),this.scale=this.cam.projectionMatrix.elements[5]*.5*this.H,this.info.render.calls=0,this.clear();let e=t.actor;if(e.prize&&e.s.finishTime>.59){let n={2:1,4:2,5:3,6:4}[e.s.level];e.players.forEach((i,r)=>this.draw("cheer"+n+r,i.root))}else this[t.playback](e);e.prize?.visible&&this.draw("star",e.prize,{shine:.4})}};var yo=new L;function Pn(s,t,e,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;yo.copy(t),yo[n]=0,yo.normalize();let l=.5*o/(o+a),h=1-yo.angleTo(s)/c;return Math.sign(yo[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Oc=class s extends $n{constructor(t=1,e=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new L,l=new L,h=new L(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,x=new L,m=.5/o;for(let p=0,b=0;p<u.length;p+=3,b+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[b+0]=Pn(x,l,"z","y",r,n),d[b+1]=1-Pn(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),d[b+0]=1-Pn(x,l,"z","y",r,n),d[b+1]=1-Pn(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),d[b+0]=1-Pn(x,l,"x","z",r,t),d[b+1]=Pn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[b+0]=1-Pn(x,l,"x","z",r,t),d[b+1]=1-Pn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[b+0]=1-Pn(x,l,"x","y",r,t),d[b+1]=1-Pn(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),d[b+0]=Pn(x,l,"x","y",r,t),d[b+1]=1-Pn(x,l,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var Tt=Math.PI,zt=2*Tt,ln=(...s)=>new L(...s);function Fe(s,t,e=0,n=0,i=0,r=1){return s&&s.add(t),t.position.set(e,n,i),t.scale.setScalar(r),t}function j(s,t,e,n,i){return Fe(s,new fi,t,e,n,i)}function dt(s,t=0,e=0,n=0){return s.rotation.set(t,e,n),s}var dn=null,Bc=new Map,bs=new Map,kc=new Map,kh=new Set;function Ln(s){return kh.add(s),s}function sn(s,t){return kc.has(s)||kc.set(s,t()),kc.get(s).clone()}function ur(s,t){return Bc.has(s)||Bc.set(s,Ln(t())),Bc.get(s)}function bd(s,t="soft"){if(s?.isMaterial)return s;let e=String(s)+"-"+t;if(bs.has(e))return bs.get(e);let n={color:s},i=t==="candy"?60:t==="eye"?48:t==="gold"?32:12,r=t==="candy"?6838856:t==="gold"?9531700:t==="eye"?11184842:t==="matte"?197379:1578529,o=t==="flat"?new Rn(n):zh(new ls({...n,shininess:i,specular:r}));return t==="gold"&&o.emissive.set(6497792),bs.set(e,Ln(o)),o}function zh(s){return s.isMeshPhongMaterial&&(s.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
      float rim = pow(1.0-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.6);
      float wrap = smoothstep(-.52,.83,normal.y-.42*normal.x);
      outgoingLight += mix(vec3(.036,.079,.19),vec3(.56,.515,.37),wrap)*rim;
      outgoingLight += vec3(.11,.095,.062) * pow(max(0.,dot(normal, normalize(vec3(-.47,.75,.62)))),16.);
      #include <opaque_fragment>
    `)}),s}function Vc(s,t){let e=s.geometry.attributes.position,n=new Bt,i=[];for(let r=0;r<e.count;r++)t(n,e.getX(r),e.getY(r),e.getZ(r)),i.push(n.r,n.g,n.b);return s.geometry.setAttribute("color",new se(i,3)),s.material=Ln(zh(s.material.clone())),s.material.color.set(16777215),s.material.vertexColors=!0,s}function ii(s,t,e,n,i,r,o){let a=new ke(t,bd(e,o));return Fe(s,a,n,i,r)}function W(s,t,e=0,n=0,i=0,r=1,o=r,a=r,c="soft",l=16){let h=ii(s,ur("ball"+l,()=>new Oi(1,l,Math.max(7,Math.round(l*.69)))),t,e,n,i,c);return h.scale.set(r,o,a),h}function ce(s,t,e,n,i,r,o,a,c="soft",l=20){return ii(s,ur(["cy",r,o,a,l].join("/"),()=>new qr(r,o,a,l)),t,e,n,i,c)}function Me(s,t,e,n,i,r,o,a,c=0,l="soft"){return ii(s,ur(["box",r,o,a,c].join("/"),()=>c>0?new Oc(r,o,a,2,c):new $n(r,o,a)),t,e,n,i,l)}function ge(s,t,e,n,i,r,o,a="soft",c=40,l=0,h=zt){let u=ur(["ring",r,o,c,h].join("/"),()=>new io(r,o,9,c,h)),f=ii(s,u,t,e,n,i,a);return f.rotation.z=l,f}function Ye(s,t,e,n,i="soft",r=12,o=!0){let a=new Fi(e.map(l=>ln(...l))),c=ii(s,Ln(new cs(a,r,n,7,!1)),t,0,0,0,i);if(o)for(let l of[e[0],e[e.length-1]])W(s,t,...l,n,n,n,i,8);return c}function Xn(s,t,e,n,i,r,o,a,c,l="soft",h=24){let u=Ln(new Oi(1,h,Math.max(10,h*2/3|0))),f=u.attributes.position;for(let d=0;d<f.count;d++){let[g,x,m]=c(f.getX(d),f.getY(d),f.getZ(d));f.setXYZ(d,g*r,x*o,m*a)}return u.computeVertexNormals(),ii(s,u,t,e,n,i,l)}function Gt(s,t=0,e=0,n=0,i=1,r=16761370,o="gold"){let a=ur("star-shape",()=>{let l=new Qs,h=Array.from({length:10},(f,d)=>{let g=Tt*.5+d*Tt/5,x=d%2?.54:.97;return new ut(Math.cos(g)*x,Math.sin(g)*x)});for(let f=0;f<10;f++){let d=h[(f+9)%10],g=h[f],x=h[(f+1)%10],m=f%2?.14:.21,p=g.clone().lerp(d,m),b=g.clone().lerp(x,m);f===0?l.moveTo(p.x,p.y):l.lineTo(p.x,p.y),l.quadraticCurveTo(g.x,g.y,b.x,b.y)}l.closePath();let u=new no(l,{depth:.19,curveSegments:3,bevelEnabled:!0,bevelThickness:.116,bevelSize:.091,bevelSegments:4});return u.translate(0,.035,-.095),u}),c=ii(s,a,r,t,e,n,o);return c.scale.setScalar(i),c}function Vt(s){s.updateWorldMatrix(!0,!0);let t=s.matrixWorld.clone().invert(),e=new Map;s.traverse(n=>{if(!n.isMesh||n===s)return;let i=n.material;if(i.map||i.transparent||i.isShaderMaterial)return;let r=i.isMeshBasicMaterial?"flat":i.shininess===60?"candy":i.shininess===48?"eye":i.shininess===32?"gold":"soft";e.has(r)||e.set(r,{pos:[],norm:[],cols:[],index:[]});let{pos:o,norm:a,cols:c,index:l}=e.get(r),h=new Ie().multiplyMatrices(t,n.matrixWorld),u=new jt().getNormalMatrix(h),f=n.geometry,d=f.attributes.position,g=f.attributes.normal,x=f.attributes.color,m=i.color,p=ln(),b=o.length/3;for(let _=0;_<d.count;_++){p.fromBufferAttribute(d,_).applyMatrix4(h),o.push(p.x,p.y,p.z),p.fromBufferAttribute(g,_).applyMatrix3(u).normalize(),a.push(p.x,p.y,p.z);let E=x?1:.94+.06*p.y;c.push(m.r*(x?x.getX(_):E),m.g*(x?x.getY(_):E),m.b*(x?x.getZ(_):E))}let M=f.index;for(let _=0,E=M?M.count:d.count;_<E;_++)l.push(b+(M?M.getX(_):_))}),s.clear();for(let[n,{pos:i,norm:r,cols:o,index:a}]of e){let c=Ln(new Ee);for(let[h,u]of[["position",i],["normal",r],["color",o]])c.setAttribute(h,new se(u,3));c.setIndex(a);let l="baked-"+n;if(!bs.has(l)){let h=Ln(zh(bd(16777215,n).clone()));h.vertexColors=!0,bs.set(l,h)}ii(s,c,bs.get(l),0,0,0)}return s}var zc=new Map;function Ox(s,t){if(!zc.has(s)){let e=document.createElement("canvas");e.width=e.height=128,t(e.getContext("2d"));let n=new Gr(e);n.colorSpace=qe,zc.set(s,Ln(n))}return zc.get(s)}function Sd(){return Ox("radial",s=>{let t=s.createRadialGradient(64,64,0,64,64,63);t.addColorStop(0,"white"),t.addColorStop(.25,"rgba(255,255,255,.77)"),t.addColorStop(.65,"rgba(255,255,255,.23)"),t.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=t,s.fillRect(0,0,128,128)})}function Oe(s,t,e,n,i=1,r=16772472,o=.7){let a=Ln(new Ks({map:Sd(),color:r,blending:ao,opacity:o,transparent:!0,depthWrite:!1}));return Fe(s,new Hr(a),t,e,n,i)}function si(s,t,e,n,i,r,o=.28,a=!1){let c=Ln(new Rn({map:Sd(),color:3874371,opacity:o,transparent:!0,depthWrite:!1})),l=ii(s,ur("shadow",()=>new as(1,1)),c,t,e,n);return l.scale.set(i*2,r*2,1),a&&(l.rotation.x=-Tt/2),l}var ni=class{constructor(t,e=!1,n={}){if(!dn){let r={alpha:!0,antialias:!0,powerPreference:"high-performance",stencil:!1,preserveDrawingBuffer:!1},o;try{o=t.getContext("webgl2",r)}catch{}o?(dn=new Lc({canvas:t,context:o,...r}),dn.setClearColor(0,0),dn.outputColorSpace=qe,dn.autoClear=!0):dn=new Fc(t)}this.renderer=dn,this.scene=new zr,this.perspective=e,this.camera=e?new tn(51,1,.12,130):new us(-8,8,5,-5,.1,100),this.camera.position.set(0,0,18),this.scene.add(new oo(n.sky??16775935,n.bounce??14867194,n.fill??1.74)),this.sun=new er(n.sun??16774623,n.bright??1.99),this.sun.position.set(-3.4,5.6,4.2),this.scene.add(this.sun);let i=new er(n.rim??16775131,2.42);i.position.set(3.3,4,-4.5),this.scene.add(i),this.warm=n,this.resize()}resize(){this.ratio=innerWidth/innerHeight,this.w=wt(this.ratio*10,6.85,22.5),this.h=this.w/this.ratio,this.px=innerWidth/this.w;let t=this.camera;this.perspective?t.aspect=this.ratio:(t.left=-this.w/2,t.right=this.w/2,t.top=this.h/2,t.bottom=-this.h/2),t.updateProjectionMatrix();let e=Math.min(2,Math.sqrt(278e4/(innerWidth*innerHeight)));dn.setPixelRatio(Math.min(devicePixelRatio||1,e)),dn.setSize(innerWidth,innerHeight,!1)}xy(t,e){return[(t-.5)*this.w,(.5-e)*this.h]}project(t){let e=t.clone().project(this.camera);return{x:e.x*.5+.5,y:.5-e.y*.5,px:(e.x*.5+.5)*innerWidth,py:(.5-e.y*.5)*innerHeight}}point(t,e=ln()){return this.project(t.localToWorld(e))}setCast(t,e){this.playback=t,this.actor=e}render(){dn.software?dn.frame(this):dn.render(this.scene,this.camera)}dispose(){dn.clear(),dn.renderLists?.dispose();for(let t of kh)t.dispose?.();for(let t of[kh,kc,Bc,bs,zc])t.clear();this.scene.clear()}};function wd(s,t=13299199,e=14,n=64){s.fog=new kr(t,e,n)}function Td(s,t,e){return Ln(new yn({uniforms:e,vertexShader:s,fragmentShader:t,transparent:!0,depthWrite:!1}))}function vo(s,t,e,n,i,r,o){return ii(s,Ln(t),e,n,i,r,o)}var Bx=[{name:"expressions",x:512,side:548},{name:"expressions",x:1536,side:552}],Hc,Ed=[];function Wc(){if(Hc)return Hc;let s=new Map;return Hc=Promise.all(Bx.map(async(t,e)=>{try{if(typeof ASSETS>"u"||!ASSETS[t.name])return;if(!s.has(t.name)){let a=new Image;a.src=ASSETS[t.name],s.set(t.name,a.decode().then(()=>{let c=new en(a);return c.colorSpace=qe,c.anisotropy=4,c.needsUpdate=!0,c}))}let n=await s.get(t.name),i=e===1,r=Wx(n),o=[new ke(zx(i,t),r),new ke(Vx(i,t),Xx(n))];if(!i)for(let a of[-1,1])o.push(new ke(Hx(a,t),r));i&&o.push(Gx(n)),Ed[e]=o}catch{}})),Hc}var Gc=s=>Math.min(1,Math.max(0,s));function Yt(s,t,e){let n=Gc((e-s)/(t-s));return n*n*(3-2*n)}var Ke=(s,t,e)=>s+(t-s)*e,Dn=(s,t)=>Math.exp(-s*s-t*t),Ad=[[0,.001,-.065,.001,1,110],[.045,.287,-.064,.27,124,134],[.12,.437,-.052,.419,196,193],[.22,.543,-.042,.523,255,267],[.32,.576,-.033,.55,276,344],[.41,.565,-.019,.543,252,408],[.5,.546,-.007,.523,244,471],[.55,.541,.005,.512,242,508],[.615,.55,.023,.491,239,553],[.68,.542,.039,.47,234,597],[.755,.507,.073,.411,218,650],[.82,.455,.098,.37,193,695],[.88,.376,.131,.309,151,735],[.947,.264,.177,.219,105,775],[.983,.15,.215,.137,62,794],[1,.001,.24,.001,1,800]],Vh=[[0,.001,-.07,.001,1,121],[.045,.27,-.07,.253,127,151],[.12,.42,-.061,.401,194,209],[.22,.515,-.044,.491,237,273],[.32,.56,-.035,.535,255,345],[.42,.556,-.026,.532,229,410],[.52,.536,-.012,.52,230,475],[.58,.532,.001,.507,228,517],[.64,.527,.02,.49,224,559],[.7,.501,.041,.46,219,600],[.76,.473,.064,.416,209,640],[.821,.423,.083,.366,188,682],[.89,.345,.119,.293,151,729],[.94,.247,.158,.221,105,765],[.983,.129,.196,.12,61,787],[1,.001,.22,.001,1,796]];function Hh(s,t){let e=0;for(;e<s.length-2&&t>s[e+1][0];)e++;let n=s[e],i=s[e+1],r=s[Math.max(0,e-1)],o=s[Math.min(s.length-1,e+2)],a=i[0]-n[0],c=Gc((t-n[0])/a);return n.map((l,h)=>{let u=a*(i[h]-r[h])/(i[0]-r[0]),f=a*(o[h]-l)/(o[0]-n[0]);return l+(u+(3*(i[h]-l)-2*u-f+(2*(l-i[h])+u+f)*c)*c)*c})}function kx(s,t,e){let n=Math.abs(t),i=s?.031:.056,r=s?-.149:-.105,o=s?-.303:-.27,a=.026*Dn((n-.218)/.143,(e-i-.078)/.056),c=-.025*Dn((n-.224)/.126,(e-i)/.058),l=.056*Dn((n-.296)/.162,(e-r+.038)/.134),h=.04*Dn(t/.065,(e-i+.081)/.149),u=.075*Dn(t/.078,(e-r)/.056)+.03*Dn((n-.074)/.036,(e-r+.017)/.027),f=.037*Dn(t/.227,(e-o)/.115)-.023*Dn((n-.178)/.044,(e-o-.04)/.041)+.013*Dn(t/.124,(e-o+.064)/.023),d=.047*Dn(t/.17,(e+.464)/.065);return a+c+l+h+u+f+d}function Gh(s,t,e){let n=[],i=[],r=[],o=[],a=[],c=[];for(let h=0;h<=t;h++)for(let u=0;u<=s;u++){let[f,d,g,x,m,p,b,M,_,E]=e(u/s,h/t);if(n.push(f,d,g),i.push(x,m),r.push(p.r,p.g,p.b),a.push(b),c.push(M,_,E),u&&h){let C=h*(s+1)+u;o.push(C-s-2,C-1,C-s-1,C-s-1,C-1,C)}}let l=new Ee;for(let[h,u,f]of[["position",n,3],["uv",i,2],["ink",r,3],["coverage",a,1],["profileUV",c,3]])l.setAttribute(h,new se(u,f));return l.setIndex(o),l.computeVertexNormals(),l}function Wh(s,t,e,n,i,r,o){let a=Yt(.128,.376,s),c=Math.sqrt(Math.max(0,1-(s/.716)**2)),l=e*Ke(n,.623*c,a),h=Ke(r+i*t+Yt(.08,.83,t)*(kx(o,l,s)+.04*e*e),-.033+.609*c*t,a);return[l,h]}function zx(s,t){let i=Array.from({length:75},(c,l)=>Hh(s?Vh:Ad,l/74)),r=new Bt(2169123),o=new Bt(16761238),a=new Bt(15767411);return Gh(104,74,(c,l)=>{let h=(c-.5)*zt,u=Math.cos(h),f=Math.sin(h),[,d,g,x,m,p]=i[Math.round(l*74)],b=.677-1.23*l,[M,_]=Wh(b,u,f,d,x,g,s),E=(t.x+m*f)/2048,C=1-p/2048,R=s?404:439,P=t.side-516*_>R?R+37*(1-Math.exp((R-t.side+516*_)/37)):t.side-516*_,y=p-7-38*Yt(.41,.99,l),S=Yt(.623,.219,u)*Yt(.018,.23,l)*Yt(.92,.76,l)*Yt(-.45,.19,u),A=(t.x-512+P)/2048,D=1-(1024+y)/2048,N=1-Yt(.31,.43,l),k=Yt(.625,.865,l),z=Yt(.02,.135,l)*Yt(.983,.96,l)*Yt(.237+.07*N+.154*k,.438+.2*N+.18*k,u),V=o.clone().lerp(a,.48*Dn((l-.65)/.19,0)).lerp(r,N);return V.multiplyScalar(.89+.09*u+.09*b),[M,b,_,E,C,V,z,A,D,S]})}function Vx(s,t){let e=new Bt(1840929),n=new Bt(5124919);return Gh(168,38,(i,r)=>{let o=(i-.5)*zt,a=Math.abs(o),c=Yt(.32,1.1,a),l=Yt(1.25,2.62,a),h=s?.444-.1*c-.863*Yt(.71,1.1,a)+.058*l:.439-.093*c-.285*Yt(.75,1.26,a)-.363*l,u=o+.036*Math.cos(o*2)*r+.033*Math.sin(o*3-.6)*r*r,f=.35*Math.sin(51*u)+.31*Math.sin(77*u+.52)+.34*Math.cos(25*u-.38),d=h+(.008+.023*c)*f,g=Yt(1.28,.8,a),x=Gc(r/(.91+.09*g)),m=Yt(.91,1,r),p=Math.acos(Math.max(0,d)/.716)*x,b=Math.cos(p)*.716+Math.min(d,0)*Math.pow(x,4)+m*.017*Yt(.46,.286,d),M=Math.cos(o),_=Math.sin(o),E=Gc((.677-b)/1.23),[,C,R,P,y,S]=Hh(s?Vh:Ad,E),A=1-.09*Yt(-.122,-.54,b),D=s?Yt(.38,.04,b)*Yt(.69,1.12,a):0,N=Math.sin(p),k=.009*N*f,z=Yt(.45,.255,b),V=(.045+.151*D)*m*z+.07*D*Yt(-.28,-.545,b),K=Math.max(N*(s?.635:.642)*A,C+.044*N)+k+D*.068-V,G=Math.max(N*.628*A,P+.047*N)+k+D*.032-V,[ft,lt]=Wh(b,M,_,C,P,R,s),bt=g*Yt(.648,.965,r),Wt=Ke(_*K-.012*N*(1-r)*Math.sin(4*r),ft,bt),Jt=Ke(Ke(-.061,-.023,N)+G*M+D*.045*M-.046*Yt(.87,.39,b)*Yt(-.36,-.9,M),lt-.003*m,bt),$t=e.clone().lerp(n,.164+.191*f+.094*Math.sin(8*u));$t.multiplyScalar((.61+.72*Yt(-.39,.61,b))*(1-m*.41));let Zt=Yt(1.91,2.48,a),Z=s?Yt(.298,.452,E):0,et=Ke(_*y,Math.sign(_)*(239+49*Yt(.77,1.49,a)),Z),vt=Ke(S,Math.min(S,714),Z),Et=Yt(.012,.136,E)*Yt(.173,.67,M)*Yt(.401,.312,E);if(Et+=Z*.74*Yt(.062,.52,M)*Yt(.394,.344,E),a>1.86){let J=1-Math.cos(1.5*r);et=_*(34+167*Math.sqrt(J)),vt=135+(152+14*_)*J,Et=.81*Zt}if(s&&a>.838&&a<1.96&&E>.382){let J=Math.sign(_)*(63+110*Math.cos(2.43*a));et=Ke(et,J,Yt(.382,.51,E)),vt=Ke(vt,143+140*E,Yt(.382,.51,E)),Et*=.58*Yt(.506,.58,E)*Yt(1.96,1.72,a)}let St=(t.x+et)/2048,ne=1-vt/2048,ue=Yt(.66,2.82,a),I=s?Ke(665,783,ue):Ke(456,763,ue),nt=s?Math.min(720,S+23):Math.min(412,S-41),Q=Yt(.84,.335,M)*Yt(.112,.238,E)*(1-.987*Zt)*(s?.396:.72);return[Wt,b,Jt,St,ne,$t,Math.min(1,Et),(t.x-512+I)/2048,1-(1024+nt)/2048,Q]})}function Hx(s,t){let e=new Bt(16097663);return Gh(38,17,(n,i)=>{let r=Math.PI*i,o=Math.cos(r),a=Math.sin(r),c=(n-.5)*zt,l=Math.cos(c)*a,h=s*Math.sin(c)*a,u=.13*Dn((l-.22)/.4,(o-.17)/.42)*Math.max(0,h),f=s*(.537+(.107*h+.036*l)*(1+.103*o)-.094*u+.018*o),d=-.07+.146*o,g=-.067+.128*l-.045*h-.031*o,x=(t.x+s*(250+h*25+l*6+o*7))/2048,m=1-(550-67*o)/2048,p=(576-47*l+10*h+14*o)/2048,b=1-(1567-67*o)/2048;return[f,d,g,x,m,e,.99,p,b,Yt(.16,.9,h)]})}function Gx(s){let t=[],e=[],n=[],i=[],r=[],o=(u,f,d)=>{let g=.52+(f-475)*.00146,[,x,m,p,b]=Hh(Vh,g),M=u/b,[_,E]=Wh(.677-g*1.23,Math.sqrt(1-M*M),M,x,p,m,!0);return[_,.677-g*1.23,E+d]};for(let u of[-1,1])for(let f of[!1,!0])for(let d=0;d<=9;d++)for(let g=0;g<=32;g++){let x=(g/32-.5)*2,m=d/9,p=(111+63*x)*u,b=1-x*x,M=f?441+32*x*x-6*x:501-11*x*x-6*x,_=482+9*x*x-4*x,E=(f?.0042:.0026)*b;t.push(...o(p,M,E)),e.push(...o(p,Ke(M,_+(f?3:-1),m),E+.007*m*b));let C=f?Ke(M,453+21*x*x-6*x,m):Ke(M,499-7*x*x-6*x,m);i.push((1536+p)/2048,1-C/2048);let R=f?1+.018*m:1-.094*m,P=f?Yt(.79,.961,m)*Yt(0,.526,b):0;n.push(Ke(R,.096,P),Ke(R,.036,P),Ke(R,.068,P));let y=t.length/3-1;g&&d&&r.push(y-32-2,y-1,y-32-1,y-1,y,y-32-1)}let l=new Ee;for(let[u,f,d]of[["position",t,3],["color",n,3],["uv",i,2]])l.setAttribute(u,new se(f,d));l.morphAttributes.position=[new se(e,3)],l.setIndex(r);let h=new ke(l,new Rn({map:s,vertexColors:!0,side:bn}));return h.name="Lids",h.visible=!1,h}function Cd(s,t){return s.onBeforeCompile=e=>{e.vertexShader=`attribute vec3 profileUV; attribute vec3 ink; attribute float coverage; varying vec3 vInk, vNormalEye, vEye, vSide; varying float vCoverage;
`+e.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vInk = ink; vSide = profileUV;
      vNormalEye = normalMatrix * normal;
      vEye = -(modelViewMatrix * vec4(position,1.)).xyz;
      vCoverage = coverage;
    `),e.fragmentShader=`varying vec3 vInk, vNormalEye, vEye, vSide; varying float vCoverage;
`+e.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 n=normalize(vNormalEye), eye=normalize(vEye);
      float rim=pow(max(0.,1.-abs(dot(n,eye))),3.);
      vec3 key=normalize(vec3(-.43,.64,.7));
      float lit=dot(n,key);
      vec3 turn = texture2D(map,vSide.xy).rgb;
      float sideMask = vSide.z*smoothstep(-.01,.035,turn.r-turn.b);
      float gleam=clamp(dot(n,normalize(vec3(.15,.67,.81))),0.,1.);
      ${t?`
        vec3 hair = mix(vInk*(.93+.45*lit),outgoingLight*(.91+.18*lit),vCoverage);
        outgoingLight = mix(hair,turn*(.91+.17*lit),vSide.z*(1.-smoothstep(.12,.235,turn.r)));
        outgoingLight += vec3(.029,.033,.048)*pow(gleam,10.);

        outgoingLight+=mix(vec3(.028,.043,.089),vec3(.295,.22,.154),smoothstep(-.12,.79,n.y-n.x*.31))*rim;
      `:`
        outgoingLight=mix(mix(vInk,outgoingLight,vCoverage*smoothstep(-.095,-.026,outgoingLight.r-outgoingLight.b)),turn,sideMask)*(.89+.182*lit);
        outgoingLight+=mix(vec3(.021,.034,.08),vec3(.36,.281,.197),smoothstep(-.12,.75,n.y-.34*n.x))*rim;
      `}
      #include <opaque_fragment>
    `)},s.customProgramCacheKey=()=>t?"comb":"likeness",s}function Wx(s){return Cd(new Rn({map:s}),!1)}function Xx(s){return Cd(new Rn({map:s,side:bn}),!0)}function Xh(s,t){let e=Ed[+t];if(!e)return!1;s.scale.set(t?.894:.936,1.02,.966),s.add(...e.map(r=>r.clone()));let n=j(s);t&&(dt(Gt(n,.486,.252,.368,.133,16764212),-.23,.68,-.163),dt(Gt(n,.348,.02,-.673,.144,16764212),0,2.56,.2)),Vt(n);let i=s.getObjectByName("Lids");return r=>{if(!i)return;let o=r%12.63,a=Math.min(Math.abs(o-2.43),Math.abs(o-6.19),Math.abs(o-10.45));i.visible=a<.091,i.visible&&(i.morphTargetInfluences[0]=Yt(.091,.012,a))}}var Ss=16762007,qx=16746108,Mo=2366246,Yx=2626856,Rd=16774360,Zx=16776178,pn=[-1,1];function Si(s,t,e,n,i,r=1,o=0){let a=j(s,t,e,n,i);return a.rotation.y=o,W(a,2495786,0,0,0,1,r,.55,"eye",18),W(a,6570040,0,-r*.32,.32,.72,r*.58,.27),W(a,1510948,0,r*.11,.33,.77,r*.73,.38),W(a,16777215,-.26,r*.38,.72,.24,.24,.095,"flat",10),W(a,16775413,.34,-r*.33,.65,.112,.112,.05,"flat",8),a}function fr(s,t,e,n,i,r=0,o=Yx){let a=j(s,t,e,n,i);return a.rotation.y=r,Ye(a,o,[[-.95,-.13,-.11],[-.49,.28,-.03],[.02,.37,0],[.53,.26,-.025],[.94,-.1,-.085]],.214,"matte"),a}function qh(s,t,e,n,i,r,o,a,c){let l=[],h=[];for(let f=0;f<=20;f++){let d=f/10-1,g=e+d*r;for(let x=0;x<=5;x++){let m=x/5,p=n+o(d)*(1-m)+a(d)*m;if(l.push(g,p,i(g,p)+c),f&&x){let b=f*6+x;h.push(b-7,b-6,b,b-7,b,b-1)}}}let u=new Ee;u.setAttribute("position",new se(l,3)),u.setIndex(h),u.computeVertexNormals(),vo(s,u,t,0,0,0,"matte")}function wi(s,t,e,n,i=!0){let r=o=>1-o*o;qh(s,6627122,0,e,t,n,o=>-.12*n*r(o),o=>-.83*n*r(o)**.84,.009),i&&qh(s,16776432,0,e,t,n*.91,o=>-n*(.113+.009*o*o),o=>-n*(.14+.203*r(o)),.015),qh(s,16738418,0,e,t,n*.603,o=>-n*(.486+.117*o*o),o=>-n*(.809-.206*o*o),.017)}function Jx(s,t){let e=j(s),n=t?.193:.171,i=[],r=[],o=72,a=22;for(let l=0;l<=o;l++){let h=l/o*zt-Math.PI,u=Math.abs(h),d=u<.91?n+.018*Math.cos(6*h)-.018*Math.cos(34*h):t?-.505:.008-wt((u-.91)*.58,0,.27);for(let g=0;g<=a;g++){let x=g/a,m=x*(d>0?Math.acos((d-.015)/.675):Tt*.5),p=d<=0?-.02+d*Math.pow(x,7):0,b=(1+.006*Math.sin(h*23))*Math.sin(m)*(1+(u>.88&&t?.047:0)),M=Math.cos(m)*.67+.015+p;i.push(.641*Math.sin(h)*b,M,.58*Math.cos(h)*b-.028);let _=i.length/3-1;l>0&&g>0&&r.push(_-a-2,_-a-1,_,_-a-2,_,_-1)}}let c=new Ee;c.setAttribute("position",new se(i,3)),c.setIndex(r),c.computeVertexNormals(),vo(e,c,Mo,0,0,0);for(let l=-6;l<=6;l++){let h=l/6,u=h*.445,f=.34-.027*Math.abs(h),d=Math.sqrt(Math.max(.03,1-((f-.015)/.67)**2-(u/.64)**2))*.57-.016,g=W(e,l%3?Mo:2760746,u,f,d,t?.066:.087,.185+(t?.032*Math.sin(l*3):.005),.064,"soft",12);g.rotation.order="YXZ",g.rotation.y=h*.79,g.rotation.x=-.53,g.rotation.z=t?-.12+.135*h:.035*h}for(let l of pn)t?(dt(W(e,Mo,l*.536,-.093,.2,.142,.458,.248),.03,-l*.24,-l*.039),dt(W(e,2957867,l*.51,-.133,.338,.062,.407,.086),-.012,0,-l*.034)):dt(W(e,Mo,l*.536,.114,.024,.092,.212,.246),.1,0,-l*.33);if(t){dt(Gt(e,.376,.073,-.512,.118,16765754),0,2.58,.16);let l=Gt(e,.468,.253,.377,.145,16764464);dt(l,-.21,.54,-.13)}return e}function Kx(s,t){let e=j(s),n=[],i=t?.558:.586,r=.569,o=.53,a=(c,l)=>Math.sqrt(Math.max(.02,1-(c/i)**2-(l/r)**2))*o;W(e,Ss,0,0,0,i,r,o,"soft",38),Jx(e,t);for(let c of pn){t||W(e,Ss,c*.55,-.054,-.032,.113,.132,.102),t||W(e,16491393,c*.596,-.052,.034,.059,.072,.032);let l=c*.221,h=-.042;if(t){let u=Si(s,l,h,a(l,h)+.008,.075,1.18,c*.31);n.push(u),dt(W(e,Mo,c*.281,-.008,a(c*.281,-.008)+.02,.052,.014,.018),0,c*.35,c*.44)}else fr(e,l,-.043,a(l,h)+.012,.096,c*.39);Ye(e,6502698,[[c*.146,.084,a(.146,.084)+.008],[c*.21,.109,a(.21,.109)+.008],[c*.288,.093,a(.288,.093)+.008]],.014,"soft",7),dt(W(e,qx,c*.328,-.162,a(.328,-.162),.101,.047,.018),.27,c*.67,0),dt(W(e,16757396,c*.35,-.147,a(.35,-.147)+.023,.024,.01,.005),.27,c*.67,0)}return W(e,16757383,0,-.118,.517,.054,.037,.035),wi(e,a,-.192,t?.145:.185),Vt(e),n}function $x(s,t){let e=j(s,0,1.47,0),n=j(e),i=null,r=[],o=Xh(n,t);return o||(i=j(n),r=Kx(i,t)),{g:e,animate(a){if(o)return o(a);if(o=Xh(n,t),o){n.remove(i),i=null,r=[];return}for(let c of r)c.scale.y=c.scale.x*(1-.925*Math.max(0,(Math.cos(a*1.93+1)-.982)/.018))}}}function xe(s,t=!1,e=!1){let n=j(s),i=j(n),r=t?16740994:16753679,o=t?16756638:16768353,a=t?2410156:15147054,c=t?16773591:3302579,l=8404e3,h=11754283,u=j(i),f=t?8845530:16736865,d=t?16763573:16768881,g=Xn(u,r,0,.61,0,.367,.412,.282,(A,D,N)=>[A*(1-.098*D),D,N*(1-.047*D)]),x=new Bt(r);Vc(g,(A,D,N,k)=>A.copy(x).multiplyScalar((.93+.07*Math.cos(58*D))*(1-.43*wt((N-.105)*6,0,1))));for(let A of pn){dt(Me(u,d,A*.127,.478,.242,.102,.026,.024,.008),0,A*.31,A*.227),Ye(u,l,[[A*.19,.384,.199],[A*.209,.625,.228],[A*.228,.91,.146]],.052,"soft",7);let D=j(u,A*.22,.641,.26);dt(D,-.135,A*.459,-A*.078),Me(D,16760628,0,0,0,.124,.096,.041,.015,"gold"),Me(D,7092005,0,0,.013,.091,.059,.023,.008),Me(D,16768374,0,.014,.031,.02,.047,.018,.007,"gold");for(let N of[0,1,2])W(u,16759922,A*(.194+N*.008),.48+N*.039,.254,.008,.009,.009,"soft",8)}W(u,o,0,.375,0,.335,.092,.25),W(u,c,0,.283,0,.315,.131,.235),Me(u,o,0,.665,.268,.03,.55,.014,.008),Me(u,l,0,.65,-.25,.594,.68,.36,.113),Me(u,13266221,0,.592,-.444,.466,.334,.14,.07),Me(u,10634273,0,.541,-.52,.367,.074,.03,.012);let m=ce(u,15314022,0,.922,-.356,.098,.098,.709);m.rotation.z=Tt/2;for(let A of pn)Ye(u,l,[[A*.165,.386,.205],[A*.217,.64,.218],[A*.214,.91,.149],[A*.21,.94,-.18]],.042),dt(ce(u,l,A*.229,.922,-.356,.104,.104,.06),0,0,Tt/2);Gt(u,0,.61,-.533,.119);let p=j(u,.074,.654,.296);dt(p,-.083,.18,.052),Ye(p,8671525,[[0,.12,-.023],[.002,.094,.002],[0,.072,.019]],.012),W(p,6500896,0,0,0,.103,.103,.043),ge(p,16762192,0,0,.038,.086,.015,"gold",25),W(p,16773582,0,0,.041,.084,.084,.013),t?Gt(p,0,0,.062,.066,16755768):(dt(W(p,14426919,.012,.03,.061,.016,.039,.01,"soft",10),0,0,-.393),dt(W(p,3173556,-.012,-.03,.061,.016,.039,.01,"soft",10),0,0,-.393),W(p,15114299,0,0,.072,.013,.013,.013,"gold",8)),W(u,o,0,.937,-.09,.454,.199,.355),dt(W(u,a,0,.947,.058,.423,.127,.371),.052,-.14,.013);for(let A of[-1,0,1]){let D=Array.from({length:11},(N,k)=>{let z=(k-5)*.304,V=Math.sin(z);return[.385*V,.858+.096*V*V+.031*V+.047*A,.052+(.357+.01*A)*Math.cos(z)]});Ye(u,a,D,.042,"soft",20),A===-1&&Ye(u,f,D.map(([N,k,z])=>[N,k-.031,z+.021]),.013,"soft",18)}let b=t?1:-1;W(u,a,b*.32,.977,-.04,.122,.128,.16),Vt(u);let M=j(i,b*.32,.966,-.15),_=j(M,b*.36,.047,-.38);dt(W(M,a,b*.169,.022,-.197,.113,.07,.338),.062,-b*.69,.15),dt(W(_,a,b*.135,.014,-.149,.109,.065,.31),.1,-b*.602,-.05);let{g:E,animate:C}=$x(i,t);E.position.y=1.515;let R=[],P=[],y=[];for(let A of pn){let D=j(i,A*.314,.82,0);P.push(D),W(D,r,0,-.189,0,.147,.257,.143),dt(W(D,r,0,-.304,0,.137,.076,.139),.03,0,A*.123),dt(W(D,d,.016*A,-.194,.136,.078,.078,.018),.11,A*.087,.109),dt(Gt(D,.016*A,-.194,.153,.056,16761128),.11,A*.087,.109);for(let z=0;z<3;z++)ce(D,z!==1?o:d,0,-.35-z*.033,0,.128-z*.004,.126-z*.004,.026);ce(D,o,0,-.39,0,.12,.113,.094),W(D,Ss,0,-.5,.016,.113,.124,.109),W(D,Ss,-A*.079,-.476,.078,.056,.064,.06),Vt(D);let N=j(D,0,-.496,.021);if(R.push(N),A===b){if(t)for(let z of pn)Ye(N,Ss,[[z*.024,-.026,.006],[z*.059,-.158,.018],[z*.113,-.281,.024]],.039,"soft",8),dt(W(N,16768192,z*.11,-.278,.058,.021,.027,.006,"soft",9),0,0,z*.347);else Ye(N,Ss,[[-.021,-.035,.012],[-.019,-.171,.032],[-.016,-.317,.049]],.048,"soft",9),W(N,16768192,-.016,-.293,.091,.022,.033,.007,"soft",9);Vt(N)}let k=j(n,A*.179,.27,.01);y.push(k),W(k,c,0,-.128,0,.151,.206,.137),ce(k,Ss,0,-.288,0,.119,.108,.156),ce(k,Rd,0,-.389,0,.114,.118,.11),W(k,h,0,-.509,.046,.144,.124,.209),Me(k,6699570,0,-.589,.044,.29,.073,.417,.036);for(let z of[-1,1])Me(k,Rd,0,-.448,.171+.035*z,.179,.034,.028,.012);Vt(k)}function S(A,D={}){let{wave:N=0,joy:k=0,run:z=0,reach:V=0,tilt:K=0,swim:G=0,look:ft=0}=D,lt=A+(t?2.15:.21),bt=Math.cos(A*10+(t?.32:0)),Wt=Math.sin(lt*4);i.position.y=Math.sin(lt*3.6)*.016+Math.abs(bt)*.061*z,i.rotation.z=K*.23,E.rotation.z=Math.sin(lt*1.55)*.049+K*.25-b*(.045+k*.109+N*.071),E.rotation.y=ft+Math.sin(lt*1.07)*.063,E.rotation.x=-.022+Wt*.031-.115*k-.052*N,C(A),M.rotation.x=.15+Wt*.245,M.rotation.y=.18*Math.sin(lt*3.2),_.rotation.x=Math.sin(lt*4.01-1)*.45;for(let Jt=0;Jt<2;Jt++){let $t=pn[Jt],Zt=P[Jt],Z=y[Jt],et=$t===b?N:0,vt=Math.max(et,k);Zt.rotation.x=-.23-V*1.15+(e?-.53:0)-z*bt*$t*.57,Zt.rotation.y=$t*(e?.28:0),Zt.rotation.z=$t*(.28+Math.sin(lt*3.2+Jt)*.064+vt*(1.87+Math.cos(lt*8)*.31)+G*(.99+.35*Math.sin(lt*3.2)));let Et=$t===b?Math.max(et,k):0;if(Et){let ne=(t?2.21:1.91)+Math.cos(lt*5.3)*(t?.126:.078),ue=Math.min(1,Et*1.2);Zt.rotation.z+=($t*ne-Zt.rotation.z)*ue,Zt.rotation.x+=(-.32-Zt.rotation.x)*ue,Zt.rotation.y+=(-$t*.334-Zt.rotation.y)*ue}let St=R[Jt];St.visible=Et>.16,St.scale.setScalar(wt((Et-.16)*1.46,.001,1)),St.rotation.z=t?.84+.099*Math.sin(lt*6.31):-.087,St.rotation.y=-$t*.055,Z.rotation.x=(e?-1.24:0)+$t*(z*.69*bt+G*.52*Wt)+(e?.105*Math.cos(lt*3.3+Jt*2):0),Z.rotation.z=$t*(e?.5:.066),Z.rotation.y=$t*(e?.41:.065)}}return S(0),{root:n,body:i,head:E,arms:P,legs:y,pose:S,girl:t}}function jx(s){let t=j(s),e=j(t),n=2726381,i=16381417,r=1.228,o=.92,a=1.7,c=Xn(e,n,0,0,0,r,o,a,(p,b,M)=>[p*(1+.18*M),b*(1+.12*M),M],"soft",96),l=new Bt(11986943),h=new Bt(6867455);Vc(c,(p,b,M,_)=>{let E=-.348-.08*_/a-.02*Math.cos(b*8);p.set(2330347).lerp(h,wt(.27+.24*_+.48*M,0,1)).lerp(l,wt(-M+.032,0,.5));let C=.94+.06*Math.cos(b*18);M<E&&p.set(16775148).multiplyScalar(C);let R=Math.exp(-((b*b*.86+(_-.09)**2)*2.46));M>.4&&p.multiplyScalar(1-R*.52)});function u(p,b){let M=.93;for(let _=0;_<7;_++)M=Math.sqrt(Math.max(.002,1-(p/(r*(1+.18*M)))**2-(b/(o*(1+.12*M)))**2));return a*M}for(let p of pn){Si(e,p*.533,.073,u(.533,.073)+.003,.122,1.13,p*.5),dt(W(e,16749480,p*.691,-.09,u(.691,-.09),.156,.065,.024),.14,p*.61);for(let b=0;b<4;b++){let M=.495+.225*b,_=.44+.073*Math.sin(1.7*b),E=Math.sin(_),C=Math.cos(_),R=C*Math.cos(M),P=p*r*C*Math.sin(M)*(1+.18*R),y=E*o*(1+.12*R),S=Gt(e,P,y,R*a,.055+b%2*.019,16776170,"soft");S.rotation.order="YXZ",dt(S,-_*1.44,p*M*1.18,.42*b)}}wi(e,u,-.022,.319,!1);let f=Gt(e,0,.39,u(0,.39)+.016,.249);dt(f,-.602,0,.12),Vt(e);let d=pn.map(p=>{let b=j(t,.996*p,-.104,.131),M=j(b),_=Xn(M,4500218,p*.525,0,-.02,.836,.178,.415,(E,C,R)=>[E,C*(1.08-.27*E*p),R*(1-.24*E*p)-.29*E*p],"soft",36);return dt(_,0,.082*p,p*.12),Vc(_,(E,C,R,P)=>{E.set(3713791).lerp(l,wt(-R*3.5,0,1)),R<-.059&&E.set(16774894)}),Vt(b)}),g=j(t,0,.025,-1.13);dt(W(g,n,0,.111,-.395,.47,.305,.797),.23,0,0);let x=j(g,0,.227,-.94);for(let p of pn)dt(W(x,2989047,p*.388,.014,-.124,.555,.115,.33),0,.526*p,p*.17),dt(W(x,10214655,p*.394,-.014,-.091,.518,.119,.319),0,.57*p,p*.17),dt(Gt(x,p*.42,.147,-.152,.115,Zx,"matte"),-Tt/2,.03,p*.41);Vt(x);function m(p,b=0){d.forEach((M,_)=>{M.rotation.z=pn[_]*(.05+.302*Math.cos(p*3.1)+b*.32),M.rotation.x=.35*Math.sin(p*2.8)}),g.rotation.x=.07+.215*Math.sin(p*3.11),x.rotation.x=Math.cos(p*3.11)*.38}return{root:t,pose:m}}function $e(s){let t=j(s),e=j(t);Xn(e,8600778,0,0,0,.443,.55,.384,(r,o,a)=>[r*(1-.245*o)+o*.104,o,a*(1-.138*o)],"candy");for(let r=0;r<6;r++){let o=r*Tt/3,a=j(e,.052,.512,0);a.rotation.y=o,dt(W(a,r%2?8440090:10215464,0,-.04,.156,.123,.055,.218),.51,0,.06)}Ye(e,6665236,[[.045,.472,0],[.033,.656,0],[-.051,.69,.019]],.051);for(let r of pn)Si(e,.012+r*.172,.058,.348,.05,1.24,r*.28),W(e,16747185,r*.264,-.044,.307,.071,.044,.02).rotation.y=r*.45;wi(e,(r,o)=>Math.sqrt(Math.max(.06,1-(r/.44)**2-(o/.55)**2))*.396,-.016,.111,!1),Vt(e);let n=pn.map(r=>{let o=j(t,r*.386,-.063,-.022);for(let a=0;a<3;a++)dt(W(o,16775924,r*(.16-.021*a),.079-.077*a,0,.234-.028*a,.071,.076),0,0,r*(.614-.19*a));return Vt(o)});function i(r){n.forEach((o,a)=>{o.rotation.z=pn[a]*.44*Math.cos(r*15)}),t.rotation.z=Math.sin(r*3)*.106,t.rotation.y=Math.sin(r*2.7)*.184}return{root:t,pose:i}}function Id(s){let t=j(s),e=jx(t),n=xe(t,!1,!0),i=xe(t,!0,!0);Fe(t,n.root,-.539,.771,.349,.791),Fe(t,i.root,.54,.789,.119,.812);let r=$e(t);Fe(t,r.root,1.66,1.01,.073,.576);function o(a,c=0,l=0,h=0,u=[0,0]){e.pose(a,c);for(let f=0;f<2;f++){let d=f?i:n,g=f?1:-1,x=u[f];d.pose(a,{joy:c,wave:Math.max(h,x),tilt:l,look:-l*.3+h*(.232-g*.078)+g*1.096*x}),d.root.rotation.y=g*(.096+.62*x),d.body.rotation.y=g*(.95*x),d.head.rotation.x-=.19*x,d.body.position.x=g*.073*x;let m=d.legs[1-f];m.rotation.x=-1.697+.049*Math.cos(a*3.5+1.9*f),m.rotation.z=-g*.312,m.rotation.y=-g*.29,d.legs[f].rotation.x-=.063}r.pose(a),r.root.position.y=1+.172*Math.sin(a*4.2),r.root.position.z=.16+.147*Math.cos(a*2.9),r.root.position.x=1.57+.097*Math.cos(a*2.1)}return o(0),{root:t,pose:o,mount:e,boy:n,girl:i,bean:r}}var Yh=class{constructor(){this.enabled=!0,this.cache=new Map,this.vo=0,this.musicRequest=0,this.gains={tap:.36,flip:.32,bell:.53,pop:.42,swoop:.24,toss:.38,twinkle:.48,boing:.28}}unlock(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t;let e=this.output=this.ctx.createGain();e.gain.value=this.enabled?.91:0,e.connect(this.ctx.destination);for(let n of["tap","bell","twinkle","greeting","hint1"])this.load(n)}catch{this.ctx=null;return}}this.ctx.state!=="running"&&this.ctx.resume().catch(()=>{}),this.wanted&&!this.current&&this.music(this.wanted)}load(t){if(!this.ctx||!ASSETS[t])return Promise.resolve(null);if(!this.cache.has(t)){let e=ASSETS[t],n=e.startsWith("data:")?Promise.resolve(Uint8Array.from(atob(e.split(",")[1]),i=>i.charCodeAt(0)).buffer):fetch(e).then(i=>i.arrayBuffer());this.cache.set(t,n.then(i=>this.ctx.decodeAudioData(i)).catch(()=>null))}return this.cache.get(t)}level(t,e,n=.1){if(!t)return;let i=this.ctx.currentTime,r=t.vol.gain;r.cancelScheduledValues(i),r.setTargetAtTime(e,i,n/3)}start(t,e,n=!1){let i=this.ctx.createBufferSource(),r=this.ctx.createGain();return i.buffer=t,i.loop=n,r.gain.value=e,i.connect(r).connect(this.output),i.onended=()=>{i.disconnect(),r.disconnect()},i.start(),{src:i,vol:r}}effect(t="tap",e=1){if(!this.ctx||!this.enabled)return;let n=performance.now();t===this.last&&n-this.lastTime<55||(this.lastTime=n,this.last=t,this.load(t).then(i=>{i&&this.enabled&&performance.now()-n<750&&this.start(i,(this.gains[t]??.4)*e)}))}mix(){this.level(this.current,this.paused?.072:this.talking?.087:.28,.35)}music(t){if(this.wanted=t,!this.ctx||t===this.playing)return;let e=++this.musicRequest,n=this.current;n&&(this.level(n,0,.45),n.src.stop(this.ctx.currentTime+.75)),this.current=null,this.playing=t,t&&this.load(t).then(i=>{!i||e!==this.musicRequest||(this.current=this.start(i,0,!0),this.mix())})}silence(){this.vo++,this.voice&&(this.level(this.voice,0,.06),this.voice.src.stop(this.ctx.currentTime+.09),this.voice=null),this.talking=!1,this.mix()}say(t,e=0){if(this.silence(),!this.ctx||!this.enabled)return;let n=this.vo;setTimeout(async()=>{let i=await this.load(t);if(n!==this.vo||!this.enabled||!i)return;this.talking=!0,this.mix();let r=this.voice=this.start(i,.96),o=r.src.onended;r.src.onended=()=>{o(),n===this.vo&&(this.talking=!1,this.voice=null,this.mix())}},e)}set(t){this.enabled=t,t||this.silence(),this.ctx&&this.output.gain.setTargetAtTime(t?.91:0,this.ctx.currentTime,.025)}muteWhilePaused(t){this.paused=t,t&&this.silence(),this.mix()}hidden(t){this.ctx&&(t?this.ctx.suspend():this.ctx.resume()).catch(()=>{})}},Nt=new Yh;function dr(s,t,e,n,i,r=!1){let o=sn(r?"fruit-bonus":"fruit",()=>{let a=j();Xn(a,r?16760086:16063289,0,0,0,.792,.858,.744,(c,l,h)=>[c*(1+l*.416),l,h*(1+l*.416)],"candy",30);for(let c=0;c<5;c++){let l=zt*c/5+.42,h=j(a,0,.835,0);h.rotation.y=l,dt(W(h,c%2?3913790:7460662,0,-.067,.271,.194,.085,.384,"soft",12),.329,0,0)}dt(ce(a,2332458,.072,.94,0,.062,.069,.349,"soft",8),0,0,-.509);for(let c=0;c<4;c++){let l=.503-c*.34,h=Math.sqrt(1-l*l)*(1+.416*l),u=12-c;for(let f=0;f<u;f++){let d=f*zt/u+c*.29,g=W(a,16772248,.793*h*Math.sin(d),l*.858,.747*h*Math.cos(d),.031,.059,.031,"soft",7);g.rotation.order="YXZ",dt(g,.34-l,d,.02*Math.cos(d))}}return r&&Gt(a,0,.021,.78,.41,16773515,"flat"),Vt(a)});return Fe(s,o,t,e,n,i)}function Qx(s){let t=j(s),e=j(t);ce(e,9125146,0,0,0,.897,.626,.729),ce(e,4397109,0,.37,0,.865,.879,.025);for(let r=0;r<6;r++){let o=ge(e,r%2?14185763:12080664,0,-.313+r*.127,0,.661+r*.047,.064,"soft",32);o.rotation.x=Tt/2}for(let r=0;r<23;r++){let o=zt*r/23,a=j(e);a.rotation.y=o,dt(W(a,15569203,0,-.013,.801,.042,.403,.046,"soft",10),.339)}dt(ge(e,16762731,0,.348,0,.907,.091),Tt/2),dt(ge(e,14975272,0,-.334,0,.668,.068),Tt/2),dt(ge(e,10834471,0,.314,-.177,.866,.066,"soft",28,0,Tt),0,.08);for(let r=0;r<25;r++){let o=zt*r/25;dt(Me(e,r%2?16774106:15610180,Math.sin(o)*.906,.338,Math.cos(o)*.906,.238,.173,.19,.023),.12,o)}let n=j(e,0,-.014,.853);W(n,10173977,0,0,0,.302,.302,.055),Gt(n,0,0,.07,.27),Vt(e),e.scale.set(1.09,1,.702);let i=[];for(let r=0;r<7;r++){let o=zt*r/7,a=dr(t,.672*Math.cos(o),.4,.285*Math.sin(o),.218);a.rotation.z=-Math.cos(o)*.49,i.push(a)}return{g:t,berries:i}}function Zh(s,t,e,n,i,r=16776177){let o=sn("flower"+r,()=>{let a=j();W(a,16756504,0,0,0,.303,.292,.219,"soft",10);for(let c=0;c<7;c++){let l=zt*c/7;dt(W(a,r,.385*Math.cos(l),.385*Math.sin(l),-.045,.312,.154,.15,"soft",8),0,0,l)}return Vt(a)});return Fe(s,o,t,e,n,i)}var Xc=class{constructor(t){this.s=t,this.world=t.world;let e=this.world.scene;this.heroes=j(e),this.children=[xe(this.heroes),xe(this.heroes,!0)],this.children.forEach((n,i)=>{n.root.position.set((i?1:-1)*1.38,-.121,-.37),n.root.rotation.y=i?-.236:.236,n.root.scale.setScalar(1.11)}),this.bag=Qx(this.heroes),this.bag.g.position.set(0,-.164,.142),this.bag.g.rotation.x=.166,this.shade=si(e,0,0,-1,2.37,.279,.4),this.bean=$e(e),this.fruits=Array.from({length:5},(n,i)=>{let r=j(e),o=dr(r,0,0,0,1),a=dr(r,0,0,0,1,!0),c=Oe(r,0,0,-.65,3.77,16770385,.83);return{g:r,berry:o,gold:a,aura:c}}),this.flowers=[];for(let n=0;n<14;n++){let i=Zh(e,0,0,-2,Ct(.18,.44),fn([16746670,16777215,16770887]));this.flowers.push({f:i,x:Ct(-.52,.52),y:Ct(-.39,-.21)})}this.petal=Array.from({length:19},()=>({x:Math.random(),y:Math.random(),v:Ct(.031,.072),p:Ct(0,zt)})),t.fx.world=(n,i)=>this.petals(n,i),this.count=0,this.miss=0,this.x=0,this.target=0,this.v=0,this.joy=0,this.order=bi([-.75,-.5,.28,.85,.03,-.7,.76]),this.resize(),this.fruits.forEach((n,i)=>this.spawn(n,[.609,.287,.06,-.29,-.61][i])),this.update(0)}resize(){let t=this.world;this.base=wt(t.w/12.56,.61,1.12),this.span=Math.max(1.6,t.w*.5-1.8*this.base),this.y0=-.307*t.h,this.catchLine=this.y0+.312*this.base,this.heroes.scale.setScalar(this.base),this.shade.scale.set(4.27*this.base,.494*this.base,1),this.flowers.forEach(({f:e,x:n,y:i})=>{e.position.set(t.w*n,t.h*i,-2.8)}),this.r=wt(Math.min(t.w,t.h)*.057,.479,.75)}spawn(t,e){let n=this.count++;t.g.visible=!0,t.caught=!1,t.pos=e,t.lane=n===0?-.31:n===1?.65:this.order[n%this.order.length],t.v=Ct(.245,.284),t.offset=Ct(0,zt),t.bonus=n%6===5,t.berry.visible=!t.bonus,t.aura.visible=t.gold.visible=t.bonus,t.g.scale.setScalar(this.r)}get next(){return this.fruits.filter(t=>!t.caught&&t.pos<=1.06).sort((t,e)=>e.pos-t.pos)[0]}get hint(){let t=this.next;return t?this.world.point(t.g):null}down(t){let[e,n]=this.world.xy(t.x,t.y);this.target=wt(e/this.span,-1,1);for(let i of this.fruits)if(!(i.pos>1||i.caught)&&Math.hypot(i.g.position.x-e,i.g.position.y-n)<this.r*1.68){this.target=i.lane,this.s.fx.ring(t.px,t.py,38);break}}move(t){t.down&&(this.target=wt((t.x-.5)*this.world.w/this.span,-1,1))}key(t){(t==="Space"||t==="Enter")&&(this.target=this.next?.lane??this.x)}petals(t,e){for(let n of this.petal){let i=(n.y+e*n.v)%1*innerHeight,r=(n.x+.09*Math.sin(n.p+e*.77))*innerWidth;t.save(),t.translate(r,i),t.rotate(e+n.p),t.globalAlpha=.72,t.fillStyle=n.p<2?"#ffafc5":"#fffdfa",t.beginPath(),t.ellipse(0,0,6.5,2.23+Math.cos(e+n.p)*1.3,0,0,zt),t.fill(),t.restore()}}step(t){this.update(t)}update(t){let{s:e,world:n}=this,i=e.t,r=e.dtLive?t:0;this.joy=Math.max(0,this.joy-2.4*t),e.keyX&&(this.target=wt(this.target+e.keyX*r*1.81,-1,1)),e.ending&&(this.target=0);let o=this.x;this.x=Je(this.x,this.target,9.8,t),this.v=Je(this.v,(this.x-o)/(t||1),8,t);let a=wt(Math.abs(this.v)*2,0,1);this.heroes.position.set(this.x*this.span,this.y0+.025*Math.sin(i*4.2),0),this.shade.position.set(this.heroes.position.x,this.y0-.741*this.base,-1);for(let c of this.children)c.pose(i,{run:a,reach:.39,look:wt(this.v*.158,-.35,.35),tilt:-this.v*.27,joy:e.ending?1:this.joy*.79});this.bag.g.rotation.z=wt(-this.v*.051,-.2,.2),this.bag.g.position.y=-.164+.096*this.joy,this.bag.berries.forEach((c,l)=>{c.visible=l<Math.ceil(e.score/e.target*7)}),this.bean.root.scale.setScalar(.826*this.base),this.bean.root.position.set(Math.sin(i*.65)*n.w*.26,.325*n.h+.136*Math.cos(i*1.67),-1.94),this.bean.pose(i);for(let c of this.fruits){if(c.pos+=r*c.v,c.pos>1.23){let f=Math.min(...this.fruits.map(d=>d.pos));this.spawn(c,Math.min(-.031,f-Ct(.225,.375)))}if(c.caught||c.pos<-.25||e.ending){c.g.visible=!1;continue}c.g.visible=!0;let l=c.lane*this.span+.206*Math.sin(c.offset+i*1.54),h=.604*n.h-(.604*n.h-this.catchLine)*c.pos;c.g.position.set(l,h,1.36),c.g.scale.setScalar(this.r*(c.bonus?1.126:1)),c.g.rotation.y=.42*Math.cos(c.offset+i*2),c.g.rotation.z=.287*Math.sin(c.offset+i*3);let u=Math.abs(this.heroes.position.x-l)<1.054*this.base+this.r*.83+Math.min(1.09,this.miss*.3);if(!(!r||c.pos<.94)){if(c.pos<1.075&&u)c.caught=!0,c.g.visible=!1,this.joy=1,this.miss=0,c.bonus&&e.cheer("\uD669\uAE08 \uB538\uAE30! +2"),e.collect(n.point(c.g),c.bonus?"twinkle":"pop",c.bonus?2:1);else if(c.pos>1.081){c.caught=!0,this.miss++;let f=n.point(c.g);e.fx.burst(f.px,f.py,9,"bubble"),this.miss>1&&e.prompt()}}}}};var t_=()=>Td(`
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
 }`,{});function Pd(s,t,e=!1){let n=j(s,0,0,0,t);W(n,t_(),0,0,0,1,1,1,"soft",36);let i=j(n);return ge(i,e?10808063:12516095,0,0,0,.995,.011,"flat",52),ge(i,16777215,0,0,.409,.903,.026,"flat",18,1.92,.51),ge(i,16776144,0,0,.439,.891,.013,"flat",16,5.09,.72),dt(W(i,16777215,-.59,.474,.676,.131,.058,.035,"flat",14),-.37,-.81,.77),W(i,16777215,-.687,.306,.682,.055,.054,.015,"flat",9),W(i,16777215,.682,-.469,.561,.037,.035,.013,"flat",9),Vt(i),n}function bo(s,t=0){let e=sn("sea-"+t,()=>{let n=j(),i=[16745514,16737692,2673819,16570401][t];if(t===1){W(n,i,0,.106,0,.507,.452,.505,"candy",22);for(let r=0;r<8;r++){let o=r*zt/8;dt(W(n,i,Math.cos(o)*.346,-.264,Math.sin(o)*.346,.208,.176,.157),0,-o,.41)}dt(Gt(n,.29,.432,.271,.145),0,.42,-.23)}else if(t===2){W(n,1278828,-.178,-.021,-.104,.504,.412,.472,"candy"),W(n,16773002,-.083,-.16,-.064,.444,.231,.396);for(let r of[-1,1])dt(W(n,i,r*.413,-.211,.211,.278,.119,.13),0,-.1,r*.224),W(n,i,r*.28,-.211,-.43,.187,.105,.15);W(n,i,.1,.097,.381,.371,.322,.282);for(let r=0;r<4;r++)W(n,9694606,-.319+r*.14,.355-Math.abs(r-1.8)*.029,-.069,.11,.038,.158)}else{let r=j(n),o=t===0;if(W(r,i,0,0,0,.526,.393,.369,"candy",22),o)W(r,16774890,-.19,0,.001,.115,.387,.365),W(r,16774890,.17,0,0,.118,.393,.361);else for(let a of[-1,1])W(r,2395639,a*.192,0,0,.067,.382,.367);for(let a of[-1,1])dt(W(r,i,-.527,.111*a,0,.25,.131,.101),0,0,-a*.54),dt(W(r,o?16739357:3511290,-.056,.336*a,0,.183,.145,.088),0,0,.25),dt(W(r,o?16737306:2325742,-.105,-.086,.358*a,.165,.105,.058),0,-.2*a,.25);Si(r,.272,.047,.3,.089,1.11,.27),Si(r,.272,.047,-.3,.089,1.11,Math.PI-.27),W(r,16755845,.283,-.102,.296,.07,.039,.033);for(let a of[-1,1])Ye(r,5841717,[[.364,-.045,.248*a],[.416,-.083,.215*a],[.47,-.042,.177*a]],.019);r.rotation.y=-.157}if(t===1||t===2){let r=t===1,o=r?0:.1,a=r?.065:.085,c=r?.488:.64;for(let l of[-1,1]){let h=o+l*(r?.21:.138);Si(n,h,a,c,r?.072:.05,1.09,l*.22),W(n,r?16337507:16752021,o+l*(r?.288:.195),a-.092,c-.044,.067,.036,.022)}wi(n,(l,h)=>c+.032-(l-o)**2,a-.035,r?.096:.073,!1)}return Vt(n)});return(t===0||t===3)&&(e.rotation.y=Math.random()<.5?Tt-.29:.12),s&&s.add(e),e}function Jh(s){let t=j(s.head),e=Pd(t,.799,!0);e.position.y=.008;let n=ge(t,16368460,0,-.528,.04,.565,.048,"gold");return n.rotation.x=Tt/2,t}var qc=class{constructor(t){this.s=t,this.w=t.world;let e=this.w.scene;this.players=[xe(e),xe(e,!0)],this.players.forEach(Jh),this.floaters=[],this.joy=0,this.selected=0,this.kbd=!1,this.pool=bi(Array.from({length:16},(n,i)=>i%4)),this.size=0,this.cursor=ge(e,16770912,0,0,1,.99,.041,"flat");for(let n=0;n<5;n++){let i=j(e),r={i:n,g:i,bubble:Pd(i,1),models:[0,1,2,3].map(o=>bo(i,o)),phase:0};r.models[0].rotation.y=n%2?0:Tt,this.spawn(r,n===4?.85:0),this.floaters.push(r)}this.dust=Array.from({length:70},()=>({x:Math.random(),y:Math.random(),z:Ct(.04,.12),r:Ct(1.1,7.5)})),this.s.fx.world=(n,i)=>this.paint(n,i),this.resize(),this.step(0)}spawn(t,e=0){t.flee=0,t.pop=!1,t.wait=e;let n=this.pool[this.size++%this.pool.length];for(let i=0;i<4;i++)t.models[i].visible=i===n;t.animal=t.models[n],t.animal.position.set(0,0,0),t.animal.rotation.y=n===0||n===3?t.i%2===0?.07:Math.PI-.07:0,t.animal.scale.setScalar(1.084),t.bubble.visible=!0,t.phase=Ct(0,zt),t.g.visible=!e,t.tt=Ct(0,2),t.tau=Ct(.8,1.1),t.scale=e?0:1}resize(){let t=this.w,e=t.ratio<.98;this.r=wt(Math.min(t.w,t.h)*.108,.655,1.11),this.r=Math.min(this.r,t.h*.114),this.hScale=e?Math.min(.74,t.h*.051):.99,this.slots=e?[[.27,.225],[.73,.314],[.26,.508],[.746,.584],[.43,.717]]:[[.186,.393],[.362,.596],[.5,.313],[.665,.537],[.819,.307]],this.players.forEach((n,i)=>{let r=i?1:-1;n.root.scale.setScalar(this.hScale),n.root.rotation.z=-r*.43,n.root.rotation.y=-r*.244})}get focus(){let t=this.floaters.filter(e=>!e.pop&&e.g.visible&&e.scale>.48);return t.find(e=>e.i===this.selected)||t[0]}get hint(){return this.focus?this.w.point(this.focus.g):null}burst(t){if(!t||t.pop||!t.g.visible)return;t.pop=!0,t.bubble.visible=!1,t.flee=0,this.joy=1;let e=this.w.point(t.g);this.s.fx.burst(e.px,e.py,12,"rainbow"),this.s.collect(e,"pop")}down(t){this.kbd=!1;let[e,n]=this.w.xy(t.x,t.y),i=this.floaters.filter(r=>r.g.visible&&!r.pop).map(r=>({o:r,d:Math.hypot(r.g.position.x-e,r.g.position.y-n)})).sort((r,o)=>r.d-o.d)[0];i&&i.d<this.r*1.22?this.burst(i.o):this.s.fx.ring(t.px,t.py,36,"#94ffff")}move(t){t.down&&this.down(t)}key(t){if(this.kbd=!0,t==="Space"||t==="Enter")this.burst(this.focus);else{let e=this.floaters.filter(i=>i.g.visible&&!i.pop),n=t==="ArrowLeft"||t==="ArrowUp"||t==="KeyA"||t==="KeyW"?-1:1;e.length&&(this.selected=e[(e.indexOf(this.focus)+e.length+n)%e.length].i)}}paint(t,e){t.save();for(let n of this.dust){let i=(n.x+Math.sin(e+n.y*23)*.016)*innerWidth,r=(1-(n.y+e*n.z)%1)*innerHeight;t.strokeStyle="#ffffff63",t.fillStyle="#d9ffff41",t.beginPath(),t.arc(i,r,n.r,0,zt),t.fill(),t.stroke()}t.restore()}step(t){let{s:e,w:n}=this,i=e.t;this.joy=Math.max(0,this.joy-t*1.48),this.players.forEach((o,a)=>{let c=a?1:-1;o.root.position.set(c*(n.w*(n.ratio<.98?.325:.388)+.08*Math.sin(i*1.31+a)),-.326*n.h+Math.sin(i*2.008+a)*.128,1),o.pose(i,{swim:1,look:-c*.085,joy:e.ending?.61:this.joy*.36})});for(let o of this.floaters){let[a,c]=this.slots[o.i];if(o.wait>0){o.wait-=t;continue}o.g.visible=!0,o.scale=Math.min(1,o.scale+t*3.4),o.g.scale.setScalar(this.r*ve(o.scale)),o.tt+=t*o.tau;let l=Math.sin(o.tt*1.03+o.phase);if(o.g.position.set((a-.5)*n.w+l*this.r*.49,(.5-c)*n.h+this.r*.35*Math.cos(o.tt*1.324+o.phase),0),o.g.rotation.z=.122*l,o.animal.rotation.z=.14*Math.sin(3*i+o.phase),o.pop){o.flee+=t;let h=ve(o.flee/1.15),u=a>.5?1:-1;o.animal.position.set(u*h*n.w*.79/this.r,h*(n.h*.55/this.r)+Math.sin(o.flee*7)*.45,1.4),o.animal.rotation.y=o.animal===o.models[0]||o.animal===o.models[3]?u>0?.4:Tt-.25:.4*u,o.animal.scale.setScalar(1.17+.332*Math.sin(o.flee*4)),o.flee>1.19&&!e.ending&&this.spawn(o,.27)}}let r=this.focus;this.cursor.visible=!!r&&this.kbd&&!e.ending,this.cursor.visible&&(this.cursor.position.copy(r.g.position),this.cursor.scale.setScalar(this.r*1.1))}};function Kh(s){let t=j(s.head,0,.621,0,.88);ce(t,16775920,0,0,0,.533,.518,.256);for(let e=0;e<6;e++){let n=e*zt/6;W(t,16777215,.361*Math.cos(n),.18,.331*Math.sin(n),.33,.321,.35)}return W(t,16777215,0,.21,0,.504,.392,.463),Vt(t)}function e_(s){let t=j(s);ce(t,8926752,0,-.293,0,.538,.366,.586,"soft",16);for(let e=0;e<16;e++){let n=e*zt/16;dt(W(t,e%2?16744622:16755650,.426*Math.cos(n),-.301,.426*Math.sin(n),.102,.322,.113),.234*Math.sin(n),0,-.234*Math.cos(n))}for(let e=0;e<3;e++)W(t,e%2?16767466:16774135,0,.035+.175*e,0,.568-.109*e,.217,.568-.109*e);return dr(t,0,.688,0,.259),Vt(t)}function n_(s,t){let e;if(t===0)e=dr(s,0,0,0,.571);else if(t===1){e=j(s),Gt(e,0,0,0,.614,16759830),fr(e,-.128,.05,.132,.077),fr(e,.128,.05,.132,.077);let n=ge(e,9973787,0,-.034,.141,.064,.015,"matte",12,Tt,Tt);Vt(e)}else t===2?(e=$e(s).root,e.scale.setScalar(.762)):t===3?(e=bo(s,1),e.scale.setScalar(.914)):t===4?(e=e_(s),e.scale.setScalar(.691),e.rotation.x=.182):t===5?(e=bo(s,0),e.scale.setScalar(.764),e.rotation.y=0):(e=bo(s,2),e.scale.setScalar(.909),e.rotation.y=.293);return e}function i_(){return sn("card-tile",()=>{let s=j();Me(s,12081702,0,0,0,1.4,1.56,.193,.094),Me(s,16756043,0,0,.041,1.36,1.516,.182,.091),Me(s,16774863,0,0,.075,1.251,1.41,.158,.072),Me(s,15888734,0,0,.104,1.177,1.33,.142,.067);for(let t of[-1,1])for(let e of[-1,1])W(s,16777174,.459*t,.519*e,.198,.043,.043,.026,"soft",9);return Gt(s,0,-.005,.209,.46,16768087),Me(s,16764791,0,0,-.04,1.351,1.513,.201,.095),Me(s,16775649,0,0,-.092,1.214,1.376,.146,.061),Vt(s)})}var Yc=class{constructor(t){this.s=t,this.w=t.world;let e=this.w.scene;this.rack=j(e),this.stage=0,this.players=[xe(e),xe(e,!0)];for(let n of this.players)Kh(n);this.errors=0,this.joy=0,this.pile=bi([0,1,2,3,4,5,6]),this.chosen=-1,this.cursor=j(e);for(let n of[-1,1])for(let i of[-1,1]){let r=Gt(this.cursor,n*.66,i*.738,0,.129,1288427,"candy");r.rotation.z=n*i*.337}Vt(this.cursor),this.turn(0),this.step(0)}turn(t){this.rack.clear(),this.stage=t,this.matched=0,this.previous=null,this.pair=null,this.peek=0,this.wait=0,this.advance=0,this.switchTime=0,this.reveal=t===0?1.8:2.25;let e=this.pile.slice(t===0?0:3,t===0?3:7),n=bi([...e,...e]);n.every((i,r)=>r%2===1||i===n[r+1])&&([n[0],n[2]]=[n[2],n[0]]),this.cards=n.map((i,r)=>{let o=j(this.rack),a=j(o);Fe(a,i_());let c=j(a,0,0,-.211);c.rotation.y=Tt;let l=n_(c,i),h=si(o,0,-.133,-.684,1.032,1.071,.32),u=Oe(o,0,0,-.49,3.734,16769073,.98);return{type:i,i:r,obj:o,flip:a,toy:l,front:c,backLight:u,turn:1,match:!1,phase:0,open:!1,wrong:0}}),this.chosen=-1,this.resize()}resize(){let{w:t}=this,e=t.ratio<1;this.cols=e?2:this.cards.length/2,this.rows=this.cards.length/this.cols;let n=e?.932:t.ratio<1.3?.743:.66;this.k=Math.min(t.w*n/(this.cols*1.652),t.h*(e?.54:.63)/(this.rows*1.773)),this.cards.forEach((i,r)=>{let o=(r%this.cols-(this.cols-1)/2)*1.652*this.k,a=((this.rows-1)*.5-Math.floor(r/this.cols))*1.776*this.k;i.obj.position.set(o,a+(e?.06*t.h:.094),0)}),this.players.forEach((i,r)=>{let o=r?1:-1,a=e?Math.min(.708,t.h*.045):wt(t.w*.066,.62,1.25);i.root.scale.setScalar(a),i.root.position.set(o*(e?t.w*.366:t.w*.406),t.h*(e?-.38:-.173),-.92),this.players[r].root.rotation.y=-o*.27})}get suggestion(){let t=this.previous;return this.cards.find(e=>!e.open&&!e.match&&(!t||t.type===e.type))}get hint(){return!this.reveal&&this.suggestion&&!this.wait?this.w.point(this.suggestion.obj):null}select(t){!t||this.advance||this.wait||t.open||t.match||this.s.ending||(this.reveal=0,this.s.hideHelp(),t.open=!0,Nt.effect("flip"),this.previous?(this.pair=t,this.wait=this.previous.type===t.type?.471:.977):this.previous=t)}down(t){let[e,n]=this.w.xy(t.x,t.y);this.chosen=-1;let i=this.cards.find(r=>Math.abs(r.obj.position.x-e)<.825*this.k&&Math.abs(r.obj.position.y-n)<.908*this.k);this.select(i)}key(t,e){if(!e)if(this.chosen<0&&(this.chosen=this.cards.findIndex(n=>!n.match)),t==="Space"||t==="Enter")this.select(this.cards[this.chosen]);else{let n=t==="ArrowLeft"||t==="KeyA"?-1:t==="ArrowRight"||t==="KeyD"?1:t==="ArrowUp"||t==="KeyW"?-this.cols:this.cols;this.chosen=(this.cards.length+this.chosen+n)%this.cards.length}}check(){let{previous:t,pair:e,s:n}=this;if(t.type===e.type){t.match=e.match=!0,this.matched++,this.joy=1,this.errors=0;let i=this.w.point(t.obj);n.fx.burst(i.px,i.py,19,"rainbow"),n.collect(this.w.point(e.obj)),this.matched===3&&this.stage===0&&(this.advance=1.14,n.cheer("\uC774\uBC88\uC5D0\uB294 \uB124 \uC30D!"))}else t.open=e.open=!1,t.wrong=e.wrong=.5,this.errors++,this.errors>=3&&(this.reveal=2.15,this.errors=0);this.previous=this.pair=null}step(t){let{s:e}=this,n=e.t;this.reveal=Math.max(0,this.reveal-t),this.wait>0&&(this.wait-=t)<=0&&(this.wait=0,this.check()),this.advance>0&&(this.advance-=t)<=0&&this.turn(1),this.joy=Math.max(0,this.joy-t*1.36),this.players.forEach((r,o)=>{r.pose(n,{wave:e.started?0:.79,joy:e.ending?1:this.joy,look:o?-.048:.048})});for(let r of this.cards){let o=r.open||r.match||this.reveal>0;r.turn=wt(r.turn+(o?1:-1)*4.3*t,0,1),r.flip.rotation.y=ve(r.turn)*Tt,r.flip.position.z=Math.sin(r.turn*Tt)*.41,r.front.visible=r.turn>.505,r.wrong=Math.max(0,r.wrong-t),r.obj.rotation.z=.115*Math.sin(r.wrong*28)*r.wrong,r.match&&(r.phase=Math.min(1,r.phase+t*2.7));let a=Math.sin(r.phase*Tt);r.toy.rotation.z=Math.cos(n*2+r.i)*.068,r.obj.scale.setScalar(this.k*(1+.076*a-.071*r.phase)),r.backLight.visible=!!r.match||this.errors>=2&&r===this.suggestion}let i=this.cards[this.chosen];this.cursor.visible=!!i,i&&(this.cursor.position.copy(i.obj.position),this.cursor.position.z=1.6,this.cursor.scale.setScalar(this.k))}};function s_(s,t){let e=j(s),n=j(e);W(n,15922943,0,.504,0,.657,.586,.631,"soft",22);for(let o=0;o<3;o++){let a=-.49+o*.428;W(n,4663353,0,.516+.557*Math.sin(a),.636*Math.cos(a),.061)}for(let o of[-1,1])Ye(n,7485481,[[o*.425,.752,0],[o*.721,.842,0],[o*.919,1.083,0]],.046),Ye(n,7354135,[[o*.784,.927,0],[o*.943,.948,0]],.041);dt(W(n,t,.277,.693,.555,.127,.332,.066),.333,0,.251),W(n,t,0,.947,0,.562,.115,.555),dt(ge(n,t,0,.962,0,.466,.117),Tt/2),Vt(n);let i=j(e,0,1.297,0);W(i,16776189,0,0,0,.533,.485,.509,"soft",28);for(let o of[-1,1])fr(i,o*.206,.014,.468,.071,o*.36),dt(W(i,16748960,o*.301,-.088,.413,.087,.049,.026),0,o*.53);wi(i,(o,a)=>.513-1.042*(o*o+a*a),-.103,.131,!1),dt(ce(i,16741149,-.042,-.038,.626,.017,.087,.269,"soft",16),Tt*.511,0,.26);let r=j(i,0,.346,0);dt(r,-.045,0,-.149),dt(W(r,t,.044,.077,-.035,.429,.329,.41),0,0,-.21),dt(ge(r,t,0,-.021,0,.396,.091),Tt/2);for(let o=0;o<16;o++){let a=zt*o/16;W(r,16776433,.404*Math.sin(a),-.059,.397*Math.cos(a),.101,.082,.083,"matte",10)}return W(r,15988479,.211,.377,-.052,.148),dt(Gt(r,-.045,.124,.422,.102),-.13,0,-.115),Vt(i),{friend:e,head:i}}function r_(s,t){let e=sn("tree",()=>{let n=j();ce(n,7551282,0,.305,0,.132,.153,.62);for(let i=0;i<3;i++){let r=i*.478+.869,o=.757-i*.171;ce(n,552028,0,r,0,0,o,1.081,"soft",15),ce(n,14940671,0,r+.162,0,.014,o*.971,1.024,"soft",15);for(let a=0;a<10;a++){let c=Tt*a/5;W(n,16120575,Math.cos(c)*o*.806,r-.284,Math.sin(c)*o*.801,.169,.103,.176,"soft",8)}}return Vt(n)});return Fe(s,e,0,0,0,t)}function $h(s){let t=j(s.head),e=j(t);ge(e,s.girl?16737414:16764205,0,.047,0,.659,.044,"soft",24,0,Tt);for(let n of[-1,1])W(e,s.girl?16741780:16761389,n*.641,-.035,0,.113,.195,.196);return Vt(e),t}var Zc=class{constructor(t){this.s=t,this.w=t.world;let e=this.w.scene;this.players=[xe(e),xe(e,!0)],this.players.forEach($h),this.trees=Array.from({length:4},(n,i)=>r_(e,1)),this.pals=bi([14230079,2650602,1414787,8933087,15882139,14435599]).map((n,i)=>{let r=j(e),{friend:o,head:a}=s_(r,n),c=j(r,0,0,1);return W(c,12703743,0,-.057,0,1.14,.118,.631),W(c,16120063,.052,-.047,.054,1.12,.168,.618),si(r,-.13,-.12,-.58,1.67,.313,.49),{i,parent:r,friend:o,head:a,wait:i%3===1?1.06:0,up:i%3===1?0:1,marked:!1,wiggle:Ct(0,6)}}),this.flying=Array.from({length:8},()=>{let n=j(e);W(n,15990015,0,0,0,.221);let i=Oe(n,0,0,-.14,1.31,13107199,.78);return n.visible=!1,{o:n,t:0,target:null}}),this.cursor=ge(e,16760094,0,0,0,.87,.056,"flat"),this.chosen=0,this.kbd=!1,this.tosses=[0,0],this.turns=[0,0],this.last=0,this.pending=0,this.resize(),this.step(0)}resize(){let{w:t}=this,e=t.ratio<1,n=e?[[.254,.445],[.718,.411],[.293,.614],[.734,.59],[.242,.784],[.698,.759]]:[[.208,.516],[.5,.483],[.792,.516],[.314,.794],[.5,.767],[.686,.794]];this.pals.forEach((i,r)=>{let o=e?Math.min(t.w*.137,t.h*.068):Math.min(t.w*.069,t.h*.109),a=e?r/2|0:r/3|0;i.k=o*(.873+.16*a);let[c,l]=n[r];i.parent.position.set((c-.5)*t.w,(.5-l)*t.h,a-.742),i.parent.scale.setScalar(i.k),i.base=i.parent.position.clone()}),this.players.forEach((i,r)=>{let o=e?Math.min(.78,t.h*.05):Math.min(t.w*.105,t.h*.153);i.root.position.set((r?1:-1)*t.w*(e?.354:.374),(e?-.429:-.408)*t.h,3.32),i.root.rotation.y=(r?-1:1)*.539,i.root.scale.setScalar(o)}),this.trees.forEach((i,r)=>{let o=e?.403:Ct(.519,1.035);i.visible=t.ratio>1.35,i.scale.setScalar(o),i.position.set(t.w*(r%2?-.46:.452)+o*Math.sin(r*2),t.h*(-.015-.04*r),-2.751)})}live(){return this.pals.filter(t=>t.up>.43&&!t.marked)}get selected(){return this.live().find(t=>t.i===this.chosen)||this.live()[0]}get hint(){let t=this.selected;return t&&this.w.point(t.friend,ln(0,.962,0))}throwAt(t,e){let n=this.flying.find(o=>!o.o.visible);if(!n||this.s.score+this.pending>=this.s.target||t?.marked)return;t&&(t.marked=!0,this.pending++);let i=this.last++%2;this.tosses[i]=1;let r=this.players[i];n.who=i,n.target=t,n.o.visible=!0,n.t=0,n.from=r.root.localToWorld(ln(i?.414:-.414,.841,.238)),n.to=t?t.friend.localToWorld(ln(0,1.18,.61)):ln(e[0],e[1],1.09),n.o.position.copy(n.from),Nt.effect("toss",.74)}down(t){this.kbd=!1;let[e,n]=this.w.xy(t.x,t.y),i=this.live().map(r=>{let o=r.friend.localToWorld(ln(0,.849,0));return{pal:r,d:Math.hypot((o.x-e)*1.17,o.y-n)/r.k}}).sort((r,o)=>r.d-o.d)[0];this.throwAt(i&&i.d<1.457?i.pal:null,[e,n])}key(t,e){if(this.kbd=!0,!e)if(t==="Space"||t==="Enter")this.selected&&this.throwAt(this.selected);else{let n=this.live(),i=t==="ArrowLeft"||t==="ArrowUp"||t==="KeyA"||t==="KeyW"?-1:1;n.length&&(this.chosen=n[(n.indexOf(this.selected)+i+n.length)%n.length].i)}}step(t){let{w:e,s:n}=this,i=n.t;this.players.forEach((r,o)=>{this.tosses[o]=Math.max(0,this.tosses[o]-t*2.38);let a=this.tosses[o],c=o?-1:1,l=this.turns[o]=Je(this.turns[o],a>.24?1:0,a>.24?14:5.8,t);r.root.rotation.y=c*(.539+1.39*l)*(1-ve(n.finishTime)),r.pose(i,{reach:a,joy:n.ending?1:0,look:c*(-.213+.28*l),tilt:-c*a*.61});let h=r.arms[o===0?0:1];a>.02&&(h.rotation.x=-1.3-a*2.07)});for(let r of this.pals){r.wait>0&&(r.wait-=t);let o=r.wait>.1&&!n.ending?0:1;r.up=Je(r.up,o,o?5:8,t),r.friend.visible=r.up>.03,r.friend.scale.setScalar(Math.max(.001,r.up)),r.friend.position.x=Math.sin(r.wiggle+i*1.54)*.151,r.friend.position.y=.026+.068*Math.sin(i*3+r.wiggle),r.friend.rotation.z=.115*Math.sin(i*3.08+r.wiggle),r.head.rotation.z=Math.cos(i*3.18+r.wiggle)*.157,r.head.rotation.y=Math.sin(i*1.6+r.wiggle)*.292}for(let r of this.flying){if(!r.o.visible)continue;let o=wt(r.t+=t/.368,0,1);if(r.o.position.copy(r.from).lerp(r.to,o),r.o.position.z=Math.max(2.46,r.o.position.z),r.o.position.y+=Math.sin(o*Tt)*e.h*.144,r.o.scale.setScalar((1.54-o*.66)*Math.min(e.w/11,1.27)),o>=1){r.o.visible=!1;let a=e.project(r.to);if(n.fx.burst(a.px,a.py,25,"bubble"),r.target){let c=r.target;c.wait=Ct(1.204,2.115),c.marked=!1,c.up=.409,this.pending--,n.collect(a,"pop")}}}if(this.cursor.visible=this.kbd&&!!this.selected,this.cursor.visible){let r=this.selected;this.cursor.position.copy(r.friend.localToWorld(ln(0,1.125,1.1))),this.cursor.scale.setScalar(r.k*1.19)}}};var Ae=matchMedia("(prefers-reduced-motion: reduce)").matches,Wi=Math.PI*2,jh=["#ff4c76","#ffcd20","#47e3f9","#79ef96","#a790ff","#ff9943","#fefbff"],o_=["#ffdd44","#fffdf7","#fffec8"],Qh=new Path2D;for(let s=0;s<10;s++){let t=Wi*s/10-Math.PI/2,e=s%2?.51:1;Qh.lineTo(Math.cos(t)*e,Math.sin(t)*e)}Qh.closePath();var Ld=new Path2D("M 0 -1 Q .1 -.13 .8 0 Q .1 .13 0 1 Q -.1 .13 -.8 0 Q -.1 -.13 0 -1 Z"),So=class{constructor(t){this.canvas=t,this.c=t.getContext("2d"),this.resize(),this.list=[],this.clouds=[],this.t=0,this.still=!1,this.motes=Array.from({length:52},()=>({x:Math.random(),y:Math.random(),p:Ct(0,Wi),r:Ct(2,10),v:Ct(.65,1.5)}))}resize(){let t=Math.min(devicePixelRatio||1,1.6),e=this.w=innerWidth,n=this.h=innerHeight;this.unit=wt(Math.min(e,n)/740,.56,1.35),this.canvas.width=Math.round(e*t),this.canvas.height=Math.round(n*t),this.c.setTransform(t,0,0,t,0,0),this.still=!1}reset(){this.list.length=0,this.clouds.length=0,this.still=!1,this.world=null,this.ambient=""}burst(t,e,n=14,i="gold"){let r=Ae?Math.ceil(n*.32):n;for(let o=0;o<r;o++){let a=Ct(0,Wi),c=Ct(60,300)*this.unit,l=i==="bubble"?3:o%3===0?1:2;this.list.push({x:t,y:e,kind:l,life:Ct(.34,.87),age:0,angle:a,vx:Math.cos(a)*c,vy:Math.sin(a)*c-52*this.unit,gravity:i==="bubble"?-160:420*this.unit,color:fn(i==="rainbow"?jh:i==="bubble"?["#affdff","#fff","#ddfeff"]:o_),spin:Ct(-5,5),r:Ct(3,13)*this.unit})}}display(t,e,n){this.list.push({x:t,y:e,kind:5,life:.92,age:0,angle:0,vx:0,vy:-90*this.unit,gravity:36*this.unit,color:"#fff",spin:0,r:36*this.unit,label:n})}party(){if(Ae){this.burst(this.w*.5,this.h*.3,32,"rainbow");return}for(let t of[-1,1])for(let e=0;e<70;e++){let n=Ct(.11,.51);this.list.push({x:t<0?this.w:0,y:this.h*.74,kind:e%6?0:1,life:Ct(1.4,2.8),age:0,angle:Ct(0,Wi),vx:this.w*n*t,vy:-this.h*Ct(.68,1.68),gravity:this.h*1.47,color:fn(jh),spin:Ct(-9,9),r:Ct(4,11)*this.unit})}}firework(t,e){let n=fn(jh),i=Ae?12:60;for(let r=0;r<i;r++){let o=Wi*r/i,a=(r%3===0?Ct(65,110):Ct(155,180))*this.unit;this.list.push({x:t,y:e,kind:4,life:Ct(.85,1.8),age:0,angle:0,vx:Math.cos(o)*a*2.1,vy:Math.sin(o)*a*2.1,gravity:88*this.unit,color:r%4===0?"#fff8bf":n,spin:0,r:Ct(2,6)*this.unit})}}ring(t,e,n=46,i="#fff"){this.list.push({x:t,y:e,r:n*this.unit,color:i,age:0,life:.53,kind:6,angle:0,vx:0,vy:0,gravity:0,spin:0})}step(t){let{w:e,h:n,c:i,unit:r}=this,o=this.t+=t;if(!this.list.length&&!this.ambient&&!this.world&&this.still)return;if(this.still=!this.list.length&&!this.ambient&&!this.world,i.clearRect(0,0,e,n),this.ambient&&!Ae){let c=this.ambient==="snow",l=this.ambient==="night",h=this.ambient==="home";i.save();for(let u of this.motes){let f=(u.x*e+Math.cos(u.p+o*.38)*12+e)%e,d=(u.y+(c?1:-1)*o*(c?.095:.012)*u.v+1e3)%1*n;if(h&&f>e*.46&&f<e*.91&&d<n*.61)continue;let g=Math.max(0,Math.sin(u.p+o*u.v*2.3)),x=r*u.r*(c?.47:l?.78:1.12);i.globalAlpha=c?.74:Math.pow(g,3)*.86,!(i.globalAlpha<.01)&&(i.save(),i.translate(f,d),i.fillStyle=l&&u.r>5?"#fffac7":"white",c||u.r<4?(i.beginPath(),i.arc(0,0,x*.8,0,Wi),i.fill()):(i.scale(x*1.1,x*1.4),i.fill(Ld)),i.restore())}i.restore()}this.world?.(i,o),this.list.length>430&&this.list.splice(0,this.list.length-430);let a=[];for(let c of this.list){let l=(c.age+=t)/c.life;if(l>=1)continue;a.push(c);let h=c.x,u=c.y;c.x+=c.vx*t,c.y+=c.vy*t,c.kind===4&&(c.vx*=Math.exp(-2.5*t),c.vy*=Math.exp(-2.5*t)),c.vy+=c.gravity*t,c.angle+=c.spin*t,i.save(),i.globalAlpha=Math.min(1,(1-l)*2),i.fillStyle=i.strokeStyle=c.color;let f=c.r*(1-l*.38);c.kind===4&&(i.beginPath(),i.moveTo(h-c.vx*.055,u-c.vy*.055),i.lineTo(c.x,c.y),i.lineWidth=f*.57,i.stroke()),i.translate(c.x,c.y),i.rotate(c.angle),c.kind===0?i.fillRect(-f/2,-f,f*.84,f*2*Math.cos(l*11)):c.kind<=2?(i.scale(f,f),i.fill(c.kind===1?Qh:Ld)):c.kind<=4?(i.beginPath(),i.arc(0,0,f,0,Wi),c.kind===3?(i.lineWidth=r*2,i.stroke()):i.fill()):c.kind===5?(i.font=f+"px Adventure, sans-serif",i.lineWidth=f*.21,i.lineJoin="round",i.textAlign="center",i.strokeStyle="#1259a1",i.strokeText(c.label,0,0),i.fillText(c.label,0,0)):c.kind===6&&(i.globalAlpha=(1-l)*.86,i.lineWidth=(1-l)*4*r,i.beginPath(),i.arc(0,0,f*(.55+l*1.5),0,Wi),i.stroke()),i.restore()}this.list=a}};var a_=15675719;function c_(s){let t=j(s),e=j(t),n=j(t,0,.894,0),i=16764450;Me(e,a_,0,0,0,1.987,1.606,1.922,.131),Me(e,i,0,0,0,.351,1.659,1.95,.059,"gold"),Me(e,i,0,0,0,2.025,1.66,.344,.053,"gold");for(let r of[-1,1])for(let o=0;o<3;o++){let a=Gt(e,(.575+.084*Math.cos(o*3))*r,-.489+o*.379,.979,.087+.035*Math.cos(o*3),16773551,"soft");a.rotation.z=r*(o-.58)*.47}Me(n,16728661,0,-.122,0,2.144,.478,2.084,.09),Me(n,16761880,0,-.119,0,.367,.505,2.108,.048,"gold"),Me(n,16761880,0,-.119,0,2.16,.51,.358,.041,"gold");for(let r of[-1,1])dt(ge(n,i,r*.369,.378,.006,.376,.092,"gold"),0,-r*.088,r*.397).scale.set(1.164,.64,1.28),Ye(n,16755990,[[r*.05,.249,.073],[r*.142,.36,.45],[r*.38,.218,.761],[r*.608,.13,.899]],.073,"gold");return W(n,16760076,0,.26,.143,.205,.191,.211,"gold"),Gt(n,0,.249,.358,.176,16774563),Vt(n),Vt(e),{root:t,base:e,lid:n}}var Jc=class{constructor({stage:t,fx:e,party:n,next:i}){this.fx=e,this.party=n,this.next=i,this.world=new ni(t,!1,{sky:16777204,bounce:16756951,rim:16761208,fill:2.07}),this.world.setCast("gift",this),this.t=0,this.timer=0,this.opened=!1;let r=this.world.scene;this.box=c_(r),this.light=Oe(r,0,0,-1.88,7,16752169,.68),this.friend=$e(r),this.kids=[xe(r),xe(r,!0)],this.stars=Array.from({length:7},()=>{let o=j(r);return Gt(o,0,0,0,1,16760865),Oe(o,0,0,-.25,4.276,16768599,.78),o}),this.resize(),this.step(0)}resize(){let{w:t,h:e,ratio:n}=this.world,i=n<.94;this.scale=Math.min(t/5.2,e*.178),this.kids.forEach((r,o)=>{let a=o?1:-1;r.root.scale.setScalar(Math.min(t*.118,e*.155)),r.root.position.set(a*t*(i?.359:.289),-e*(i?.204:.155),1.513),r.root.rotation.y=-a*.4})}down(t){this.opened||(this.opened=!0,Nt.effect("swoop"),this.fx.burst(t.px,t.py,19,"gold"),this.timer=0,document.querySelector(".gift-open")?.classList.add("vanish"))}key(t){(t==="Enter"||t==="Space")&&this.down({px:innerWidth*.5,py:innerHeight*.5})}move(){}up(){}step(t){let e=this.t+=t,{w:n,h:i}=this.world;this.opened&&(this.timer+=t);let r=this.timer,o=ve((r-.2)/.81),a=this.scale,{root:c,base:l,lid:h}=this.box;c.scale.setScalar(a*(1+.027*Math.cos(e*4))),c.position.set(0,-.071*i+.081*Math.cos(e*2.23)-o*i*.08,0),c.rotation.x=.169,c.rotation.y=.25*Math.sin(e*1.57),c.rotation.z=.061*Math.cos(e*3.385)+Math.sin(r*39)*.105*(1-o),h.position.set(2.67*o,.91+o*4,0),h.scale.setScalar(1-.832*o),h.rotation.z=-o*2.22,this.light.scale.setScalar(a*(5.23+o*5+.311*Math.sin(e*3.22))),this.light.material.opacity=.632+o*.327,this.friend.pose(e),this.friend.root.position.set(.093*Math.cos(e*3),i*(-.015+o*.171),.066+o*1.91),this.friend.root.scale.setScalar(a*o*1.31),this.kids.forEach((u,f)=>{u.pose(e,{joy:o,look:f?-.26:.26,wave:1}),u.root.rotation.z=.068*Math.sin(4*e+f)}),this.stars.forEach((u,f)=>{let d=f-3,g=d*.324;u.position.set(Math.min(n*.468,i*.702)*Math.sin(g)*(1+.025*Math.cos(e*3))*(1+o*.6),i*(.078+.224*Math.cos(g))+.073*Math.sin(2.6*e+f)+o*2,0),u.rotation.z=.14*Math.sin(e*2.48+f),u.rotation.y=.41*Math.cos(e*2.5+f*.38),u.scale.setScalar(wt(Math.min(n,i)*.047,.265,.475)*(1-.84*o))}),r>.469&&!this.rewarded&&(Nt.effect("twinkle"),this.party.party(),this.rewarded=!0),this.world.render(),r>1.68&&this.next()}dispose(){this.world.dispose()}},pr=async s=>{let t=new Image;return t.src=ASSETS[s],await t.decode(),t};function Xi(s,t,e,n,i,r,o){s.beginPath(),s.moveTo(t+r,e),s.arcTo(t+n,e,t+n,e+i,r),s.arcTo(t+n,e+i,t,e+i,r),s.arcTo(t,e+i,t,e,r),s.arcTo(t,e,t+n,e,r),s.closePath(),o&&(s.fillStyle=o,s.fill())}function qi(s,t,e,n,i="#ffba26"){s.save(),s.translate(t,e),s.beginPath();for(let r=0;r<10;r++){let o=r%2?.51*n:n;s.lineTo(o*Math.sin(r*Tt/5),-o*Math.cos(r*Tt/5))}s.closePath(),s.lineJoin="round",s.lineWidth=.15*n,s.strokeStyle=i,s.fillStyle=i,s.fill(),s.stroke(),s.restore()}async function l_(s){let t=s===7,[e,n]=await Promise.all([pr(hr(s)),pr(vs(s)),document.fonts.ready]),i=document.createElement("canvas"),r=i.width=1728,o=i.height=t?1984:1320,a=i.getContext("2d"),c=a.createLinearGradient(0,0,r,o);c.addColorStop(0,t?"#483c97":"#1c9eef"),c.addColorStop(1,t?"#0d397e":"#2066c9"),a.fillStyle=c,a.fillRect(0,0,r,o);for(let h=0;h<100;h++)qi(a,h*.87453%1*r,h*.4771%1*o,h%4*5+2,"#ffffff80");if(Xi(a,40,40,r-80,o-80,54,"#fffdf5"),a.save(),Xi(a,76,76,r-152,(r-152)*2/3,37),a.clip(),a.drawImage(e,76,76,r-152,(r-152)*2/3),a.restore(),a.textAlign="center",a.textBaseline="middle",a.fillStyle="#1d4280",t){for(let h=0;h<7;h++)qi(a,r/2+(h-3)*75,1195,25);a.font="88px Adventure, sans-serif",a.fillText(Ms[0],r/2,1313),a.fillStyle="#374f7c",a.font="59px Adventure,sans-serif";for(let h=1;h<Ms.length;h++)a.fillText(Ms[h],r/2,1367+h*92);a.drawImage(n,r/2-74,1770,148,148)}else a.drawImage(n,93,1133,138,138),a.textAlign="left",a.font="65px Adventure,sans-serif",a.fillText(Hi[s].caption,248,1203),a.textAlign="right",a.font="42px Adventure,sans-serif",a.fillStyle="#3d71a9",a.fillText("\uAC74\uD638\uC640 \uB2E4\uC2AC\uC774\uC758 \uBCC4\uBE5B \uB300\uBAA8\uD5D8",r-103,1203);let l=await new Promise(h=>i.toBlob(h,"image/jpeg",.963));if(!l)throw Error("no image");return l}async function Dd(s){let t=await l_(s);wo(t,s===7?"\uAC74\uD638\uC640 \uB2E4\uC2AC\uC774\uC5D0\uAC8C.jpg":"\uAC74\uD638\uC640 \uB2E4\uC2AC\uC774 - "+(s===8?"":s+1+" ")+Hi[s].name+".jpg")}function wo(s,t){let e=document.createElement("a");e.href=URL.createObjectURL(s),e.download=t,document.body.appendChild(e),e.click(),e.remove(),setTimeout(()=>URL.revokeObjectURL(e.href),45e3)}var h_={camera:'<path d="M4 6.8h3L9 4h6l2 2.8h3A2 2 0 0 1 22 9v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2.2Z" stroke-width="2.3"/><circle cx="12" cy="13" r="4" stroke-width="2.15"/><circle cx="18.6" cy="9.8" r=".75" stroke="none" fill="currentColor"/>',friends:'<circle cx="7.6" cy="8" r="3.4" fill="currentColor"/><circle cx="17.4" cy="8.4" r="2.8" fill="currentColor"/><path d="M2 20v-1a5.7 5.6 0 0 1 11.4 0v1zm14 0q.2-3.8-1.7-5.6c4.5-1.8 7.7 1.3 7.7 4.8v.8z" fill="currentColor" stroke-width="1.6"/>',smile:'<circle cx="12" cy="12" r="9.6"/><path d="M9 9v1m6-1v1M8 14a4.3 4.3 0 0 0 8 0" stroke-width="2"/>',flower:'<circle cx="12" cy="12" r="3"/><path d="M8.3 7C.2 4 0 16 6.8 14.6 3 22 14 24 12 17c3 8 12 1 5-3 9 0 5-12-2-7 5-7-8-7-6.7 0Z" stroke-width="2.1"/>',wand:'<path fill="currentColor" d="m16 2 2 3 4 .9-2.8 3.2.5 3.8-3.7-1.5-3.8 1.5.5-3.8L10 6l4-.7Z" stroke-width="1.35"/><path d="m12 12-9 9M5 3v4M3 5h4M19 17v4m-2-2h4" stroke-width="2.2"/>',pencil:'<path d="M3 21 4 15 16 3c2-2 7 3 5 5L9 20zM14 5l5 5M4 15l5 5" stroke-width="2.3"/>',undo:'<path d="M9 4 3 10l6 6M4 10h8q9 0 9 10" stroke-width="3"/>',clear:'<path d="M3.5 6h17M9 6V3h6v3m-9.5 0 .9 13q.1 2 2 2h7.2q1.9 0 2-2l.9-13M10 10v7m4-7v7" stroke-width="2.1"/>',story:'<path d="M5 20a2 2 0 0 0 2 2h12V2H7a2 2 0 0 0-2 2v16zm0 0c0-2 1-3 3-3h11" stroke-width="2.25"/><path d="M10.5 6.7 15 9.5 10.5 12.4Z" fill="currentColor" stroke-width="1.7"/>',play:'<path fill="currentColor" stroke-width="1.5" d="M7 4.4a1.8 1.8 0 0 1 2.7-1.5l11.5 7.6a1.8 1.8 0 0 1 0 3L9.7 21A1.8 1.8 0 0 1 7 19.5Z"/>',pause:'<rect x="5" y="3.4" width="5.3" height="17.2" rx="2" stroke="none" fill="currentColor"/><rect x="14" y="3.4" width="5.3" height="17.2" rx="2" stroke="none" fill="currentColor"/>',volume:'<path fill="currentColor" stroke-width="1.7" d="M3 8.6H6L11.4 4Q13 3 13 5V19Q13 21 11.4 20L6 15.4H3Q2 15.4 2 14.4V9.6Q2 8.6 3 8.6Z"/><path d="M16.2 8.5q3.3 3.5 0 7m3.2-10.1q6 6.6 0 13.2"/>',muted:'<path fill="currentColor" stroke-width="1.7" d="M3 8.6H6L11.4 4Q13 3 13 5V19Q13 21 11.4 20L6 15.4H3Q2 15.4 2 14.4V9.6Q2 8.6 3 8.6Z"/><path d="m17 9.5 5 5m0-5-5 5"/>',full:'<path d="M3.5 9V5a1.5 1.5 0 0 1 1.5-1.5H9m6 0h4A1.5 1.5 0 0 1 20.5 5v4m0 6v4a1.5 1.5 0 0 1-1.5 1.5h-4m-6 0H5A1.5 1.5 0 0 1 3.5 19v-4"/>',small:'<path d="M4 9h5V4m6 0v5h5m0 6h-5v5m-6 0v-5H4"/>',home:'<path fill="currentColor" d="M2 11 11 3q1-1 2 0l9 8h-2.5v8q0 2-2 2H15v-6.1q0-1-1-1h-4q-1 0-1 1V21H6.5q-2 0-2-2v-8Z"/>',x:'<path stroke-width="3.5" d="m5.4 5.4 13.2 13.2m0-13.2L5.4 18.6"/>',arrow:'<path d="M3 12h17M13 5l7 7-7 7" stroke-width="3.2"/>',back:'<path d="M21 12H4M11 5l-7 7 7 7" stroke-width="3.2"/>',retry:'<path d="M3.5 10.5a8.8 8.8 0 1 1 1 6.3M3 4.5v6.4h6.3"/>',gift:'<path d="M4 12v8q0 1 1 1h14q1 0 1-1v-8M12 8v13M2 8h20v4H2zM12 8Q5 8 5 5a2.6 2.6 0 1 1 5-1L12 8l2-4a2.6 2.6 0 1 1 5 1q0 3-7 3Z" stroke-width="2.25"/>',download:'<path d="M12 3v12m-5-5 5 5 5-5M3.5 15.5V19A1.5 1.5 0 0 0 5 20.5h14a1.5 1.5 0 0 0 1.5-1.5v-3.5"/>',book:'<path d="M12 6Q8 2 2 4.5V19q5-2 10 1 5-3 10-1V4.5Q16 2 12 6v14"/>',help:'<path d="M6.6 7.9C6.6 1.8 17.5 1 17.5 7.3c0 4.3-5.5 3.4-5.5 7.4" stroke-width="3.3"/><circle cx="12" cy="20" r="1.9" fill="currentColor" stroke="none"/>',map:'<path d="m2.5 5.3 6-2.2 7 2.2 6-2.2v15.6l-6 2.2-7-2.2-6 2.2zM8.5 3.1v15.6m7-13.4v15.6" stroke-width="2.35"/>',heart:'<path d="M12 21 3.5 12a5.3 5.3 0 0 1 8.5-7 5.3 5.3 0 0 1 8.5 7Z" fill="currentColor" stroke-width="1"/>',star:'<path fill="currentColor" stroke-width="1" d="M10.55 2.75q1.45-2.8 2.9 0l2.3 4.6 5.05.72q3.1.52.89 2.7l-3.7 3.62.87 5.08q.47 3.03-2.38 1.6L12 18.7 7.5 21.1q-2.82 1.4-2.4-1.65l.9-5.07-3.7-3.63q-2.2-2.14.9-2.68l5.05-.72Z"/>',check:'<path d="m3.5 12.3 5.4 5.5L21 5.7" stroke-width="3.8"/>',hand:'<path d="M8 13V4a2.2 2.2 0 0 1 4.4 0v6l.9-.6q1.2-.8 2.6.6 2.6-.2 3.4 1.6 2.8-.4 2.3 3.6-.3 4-3.3 6.8h-8L3 14.7q-2.2-3 1.6-3.5z" stroke-width="1.6" fill="#fff"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2.8" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'};function Pe(s){return'<svg class="ico '+s+'" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round">'+h_[s]+"</svg>"}function Sn(s,t="",e=""){return'<img draggable="false" alt="'+e+'" class="'+t+'" src="'+(ASSETS[s]||ASSETS.sky)+'"/>'}function me(s,t,e="",n=""){return'<button class="btn '+n+'" data-action="'+s+'">'+(e?Pe(e):"")+"<span>"+t+"</span></button>"}function le(s,t,e,n=""){return'<button class="orb '+n+'" aria-label="'+t+'" title="'+t+'" data-action="'+s+'">'+Pe(e)+"</button>"}var mr=[1,2,4,5,6],u_=[null,Jh,Kh,$h,null],f_=["\uAC74\uD638","\uB2E4\uC2AC"],Eb=mr.length;function d_(s){let t=u_.map(n=>n?.(s)),e=t[4]=j(s.arms[s.girl?0:1],0,-.534,.028);Gt(e,0,-.272,0,.169,16771919);for(let n=0;n<4;n++)Gt(e,0,-.058*n,0,.042,16757296);return t}function p_(s,t,e,n=0,i=!1){let r=s.girl?1:-1,o=t===0||t===2,a=t===1;s.pose(e,{wave:o?1:0,joy:a?1:0,swim:i?.28:0,tilt:t===2?-r*.37:0}),t===2&&(s.legs[s.girl?1:0].rotation.z=r*.605,s.legs[s.girl?1:0].rotation.x=.31,s.arms[s.girl?0:1].rotation.z=-r*1.135,s.head.rotation.z-=r*.089),a&&(s.head.rotation.z+=r*.162,s.legs[0].rotation.z=-.374,s.legs[1].rotation.z=.374),t===3&&(s.arms[0].rotation.z=-1.24,s.arms[1].rotation.z=1.24,s.head.rotation.z=r*.214,s.legs[s.girl?0:1].rotation.x=.832),s.body.rotation.z+=r*n*.213}var Kc=class{constructor({stage:t,ui:e,fx:n,party:i,change:r,topRight:o,notice:a}){Object.assign(this,{stage:t,ui:e,party:i,fx:n,change:r,notice:a});let c=this.world=new ni(t);c.setCast("studio",this),this.t=0,this.theme=0,document.title="\uBCC4\uBE5B \uC0AC\uC9C4\uAD00 \xB7 \uAC74\uD638\uC640 \uB2E4\uC2AC\uC774\uC758 \uBCC4\uBE5B \uB300\uBAA8\uD5D8",this.drag=null,this.actors=f_.map((l,h)=>{let u=xe(c.scene,!!h),f=d_(u);return{h:u,props:f,pose:0,since:8,yaw:0,target:0,pad:si(c.scene,0,0,-1,1,.13,.38)}}),this.bean=$e(c.scene),this.stars=Array.from({length:6},(l,h)=>Gt(c.scene,0,0,-2,.09,h%3?16765258:16772596)),e.innerHTML='<div class="corner tl">'+le("home","\uCC98\uC74C\uC73C\uB85C","home")+le("album","\uC0AC\uC9C4\uCCA9","book")+"</div>"+o()+'<h2 class="page-title">\uBCC4\uBE5B \uC0AC\uC9C4\uAD00</h2><div class="photo-frame"><i></i><i></i><i></i><i></i></div><div class="studio-help">'+Pe("hand")+' \uC5BC\uAD74\uC744 \uD1A1! \uD3EC\uC988\uAC00 \uBC14\uB00C\uC5B4!</div><div class="studio-controls"><div class="studio-place" aria-live="polite"></div><div>'+le("setting-prev","\uC774\uC804 \uBC30\uACBD","back")+me("snap","\uCC30\uCE75!","camera","primary")+le("setting-next","\uB2E4\uC74C \uBC30\uACBD","arrow")+'</div></div><div class="studio-print" hidden></div>',this.print=e.querySelector(".studio-print"),this.choose(0),this.resize(),this.step(0)}choose(t){let e=this.theme=(t+mr.length)%mr.length,n=ei[mr[e]];this.change(n.bg,e===3?"snow":e===4?"night":e===1?"":"sky"),this.ui.querySelector(".studio-place").textContent=n.name;for(let i of this.actors)i.props.forEach((r,o)=>{r&&(r.visible=o===e)}),i.yaw=i.target=0;this.drag=null}resize(){let t=this.world;t.resize();let e=this.scale=Math.min(.232*t.w,.187*t.h);this.middle=.02*t.h;let n=this.ui.querySelector(".photo-frame");n.style.width=4.15*e*t.px+"px",n.style.height=3.19*e*t.px+"px",this.step(0)}act(t){let e=this.actors[t];e.pose=(e.pose+1)%4,this.ui.querySelector(".studio-help").hidden=!0,e.since=0,e.target=0;let n=this.world.point(e.h.head);Nt.effect(e.pose===1?"boing":"twinkle",.72),this.party.burst(n.px,n.py,13,"rainbow")}down(t){if(this.busy||this.printing||this.drag)return;let e=t.x>.5?1:0,n=this.actors[e],i=this.world.point(n.h.head);Math.abs(t.px-i.px)>this.scale*this.world.px*1.22||Math.abs(t.py-i.py)>this.scale*this.world.px*2.12||(this.drag={i:e,id:t.id,x:t.px,yaw:n.yaw,moved:!1})}move(t){let e=this.drag;if(!e||t.id!==e.id)return;let n=t.px-e.x;e.moved||=Math.abs(n)>7,e.moved&&(this.actors[e.i].target=e.yaw+n*2.78/(this.scale*this.world.px))}up(t){let e=this.drag;if(!(!e||t.id!==e.id))if(this.drag=null,!e.moved)this.act(e.i);else{let n=this.actors[e.i],i=Math.round(n.target/zt)*zt;n.yaw-=i,n.target-=i,n.returnAt=this.t+1.08}}release(){this.drag=null;for(let t of this.actors)t.target=0}key(t,e){if(!e){if(t==="Space"||t==="Enter")return this.command(this.printing?"retake":"snap");(t==="ArrowLeft"||t==="ArrowRight")&&this.command(t==="ArrowLeft"?"setting-prev":"setting-next"),!this.busy&&!this.printing&&(t==="KeyA"||t==="KeyD")&&this.act(t==="KeyA"?0:1)}}command(t){if(!this.busy){if(this.printing){t==="retake"&&(this.closePreview(),this.ui.querySelector("[data-action=snap]").focus({preventScroll:!0})),t==="keep"&&(wo(this.file,"\uAC74\uD638\uC640 \uB2E4\uC2AC\uC774 - "+ei[mr[this.theme]].name+"\uC5D0\uC11C.jpg"),this.party.burst(innerWidth*.5,innerHeight*.68,12,"gold"));return}(t==="setting-prev"||t==="setting-next")&&this.choose(this.theme+(t==="setting-prev"?-1:1)),t==="snap"&&this.snapshot()}}step(t){if(this.printing)return;let e=this.scale,n=this.t+=t,i=this.middle,r=this.theme===1;for(let[a,c]of this.actors.entries()){let l=c.h,h=a?1:-1;c.since+=t,this.drag?.i!==a&&n>(c.returnAt||0)&&(c.target=0),c.yaw=Je(c.yaw,c.target,11,t);let u=Ae?0:Math.sin(Tt*ve(c.since/.536)),f=r?.094*Math.cos(2.61*n+1.9*a):0,d=i-e*(this.theme===2?.928:.829),g=h*e*(r?.874:.79),x=d+e*(u*.126+f);l.root.position.set(g,x,0),l.root.scale.setScalar(e*(this.theme===2?.873:1)),l.root.rotation.y=-h*.172+c.yaw,l.root.rotation.z=r?-h*.122:0,p_(l,c.pose,n,u,r),c.pad.visible=!r,c.pad.position.set(g,d-.348*e,-.6*e),c.pad.scale.set(e*(1.56-.36*u),.207*e,1)}let o=this.bean;Fe(null,o.root,.054*e*Math.cos(n*2.08),i+e*(-.722+.063*Math.sin(n*3.21)),.99*e,e*.474),o.pose(n),this.stars.forEach((a,c)=>{let l=[.035,.697,2.411,3.104,3.771,5.64][c];a.position.set(e*1.917*Math.cos(l),i+e*(.214+1.605*Math.sin(l)+.051*Math.cos(2.1*n+c)),-e),a.rotation.z=.3*Math.cos(n*1.52+c),a.rotation.y=.42*Math.sin(n*1.99+c),a.scale.setScalar(e*(.104+.018*Math.sin(n*3+c*.65)))}),this.world.render()}async snapshot(){this.busy=!0;try{let t=ei[mr[this.theme]],[e]=await Promise.all([pr(t.bg),Wc(),document.fonts.ready]);if(this.closed)return;let n=this.world,i=n.camera,r=n.renderer;if(r.software&&(await r.atlas.decode(),this.closed))return;this.step(0);for(let{h:x}of this.actors){let m=x.head.getObjectByName("Lids");m&&(m.visible=!1)}let o=this.scale,a=this.middle,c=document.createElement("canvas");c.width=1744,c.height=1560;let l=c.getContext("2d"),h=1660,u=1276;l.fillStyle="#fff9e9",l.fillRect(0,0,c.width,c.height),l.save(),l.translate(42,42),Xi(l,0,0,h,u,38),l.clip();let f=Math.max(h/e.naturalWidth,u/e.naturalHeight),d=e.naturalWidth*f,g=e.naturalHeight*f;l.drawImage(e,(h-d)/2,(u-g)/2,d,g);try{r.setPixelRatio(1),r.setSize(h,u,!1),i.left=-o*2.075,i.right=o*2.075,i.top=a+o*1.595,i.bottom=a-o*1.595,i.updateProjectionMatrix(),n.render(),l.drawImage(this.stage,0,0,h,u)}finally{n.resize(),n.render()}l.restore(),l.textAlign="center",l.textBaseline="middle",l.fillStyle="#174e88",l.font="87px Adventure, sans-serif",l.fillText("\uAC74\uD638\uC640 \uB2E4\uC2AC\uC774",872,1411),l.fillStyle="#4582b3",l.font="48px Adventure, sans-serif",l.fillText(t.name+"\uC5D0\uC11C \uD568\uAED8!",872,1501);for(let x of[-1,1]){l.save(),l.translate(872+x*316,1403),l.rotate(.15*x),l.fillStyle="#ffb91f",l.beginPath();for(let m=0;m<10;m++){let p=m*Math.PI/5-Tt/2,b=m%2?21:42;l.lineTo(b*Math.cos(p),b*Math.sin(p))}l.fill(),l.restore()}if(this.file=await new Promise(x=>c.toBlob(x,"image/jpeg",.965)),this.closed)return;if(!this.file)throw Error("Print failed");this.preview=URL.createObjectURL(this.file),this.printing=!0;for(let x of this.ui.children)x!==this.print&&(x.inert=!0);this.print.hidden=!1,this.print.innerHTML='<section role="dialog" aria-modal="true" aria-label="\uC6B0\uB9AC \uC0AC\uC9C4"><img alt="\uAC74\uD638\uC640 \uB2E4\uC2AC\uC774\uC758 \uAE30\uB150\uC0AC\uC9C4"><div>'+me("retake","\uB2E4\uC2DC \uCC0D\uAE30","camera","side")+me("keep","\uC0AC\uC9C4 \uC800\uC7A5","download","primary side")+"</div></section>",this.print.querySelector("img").src=this.preview,this.print.querySelector("[data-action=keep]").focus({preventScroll:!0,focusVisible:!1}),Nt.effect("bell")}catch{this.closed||this.notice("\uC0AC\uC9C4\uC744 \uB9CC\uB4E4\uC9C0 \uBABB\uD588\uC5B4. \uB2E4\uC2DC \uB20C\uB7EC \uBD10!")}finally{this.busy=!1}}closePreview(){this.preview&&URL.revokeObjectURL(this.preview),this.file=this.preview=null,this.print.hidden=!0,this.print.replaceChildren(),this.printing=!1;for(let t of this.ui.children)t.inert=!1}dispose(){this.closed=!0,document.title="\uAC74\uD638\uC640 \uB2E4\uC2AC\uC774\uC758 \uBCC4\uBE5B \uB300\uBAA8\uD5D8";try{let t=new URL(location.href);t.searchParams.has("studio")&&(t.searchParams.delete("studio"),history.replaceState(null,"",t))}catch{}this.closePreview(),this.world.dispose()}};var $c=new Map,Nd=84,eu=5600;function m_(){let s=ys()+".paper";if($c.has(s))return $c.get(s);try{let t=JSON.parse(localStorage.getItem(s));if(Array.isArray(t)&&t.length<=Nd&&t.every(e=>Number.isInteger(e.i)&&e.i>=0&&e.i<7&&Array.isArray(e.p)&&e.p.length>0&&e.p.every(n=>Array.isArray(n)&&n.length===2&&n.every(i=>Number.isFinite(i)&&Math.abs(i-.5)<=.5)))&&t.reduce((e,n)=>e+n.p.length,0)<=eu)return t}catch{}return[]}function tu(s){let t=ys()+".paper";try{s.length?localStorage.setItem(t,JSON.stringify(s)):localStorage.removeItem(t),$c.delete(t)}catch{$c.set(t,s)}}function Ud(s,{p:t,i:e},n=!1){if(s.save(),s.lineWidth=n?.009:.028,s.lineJoin=s.lineCap="round",n&&(s.setLineDash([.007,.028]),s.globalAlpha=.65),s.strokeStyle=s.fillStyle=n?"#cbecff":Gi(e,0),t.length===1)s.beginPath(),s.arc(t[0][0],t[0][1],.017,0,zt),s.fill();else{if(!n&&e===6){let i=s.createLinearGradient(.06,.17,.93,.8);for(let r=0;r<=12;r++)i.addColorStop(r/12,Gi(6,r/12));s.strokeStyle=i}s.beginPath(),s.moveTo(...t[0]);for(let i=1;i<t.length-1;i++){let[r,o]=t[i],[a,c]=t[i+1];s.quadraticCurveTo(r,o,(r+a)*.5,(o+c)*.5)}s.lineTo(...t[t.length-1]),s.stroke(),n||(s.translate(0,-.005),s.lineWidth=.006,s.strokeStyle="#ffffff77",s.stroke())}s.restore()}var g_=["\uD558\uD2B8","\uBCC4","\uC6C3\uB294 \uC5BC\uAD74","\uAF43"],x_=yd.map((s,t)=>'<button data-action="ink-'+t+'" aria-label="'+s+' \uD06C\uB808\uC6A9" class="swatch" style="--ink-color:'+(t<6?Nc[t]:"conic-gradient(#ff477c,#ffc22a,#40f38d,#28a3ff,#b771ff,#ff477c)")+'">'+Pe("check")+"</button>").join(""),To=s=>document.getElementById(s),jc=class{constructor({stage:t,fx:e,party:n,pressed:i,ui:r,topRight:o,notice:a}){this.fx=e,this.party=n,this.keys=i,this.notice=a,this.w=this.world=new ni(t,!1,{sky:16775679,bounce:11250165,rim:13032703,fill:1.99}),this.world.setCast("sketch",this);let c=this.w.scene;this.players=[xe(c),xe(c,!0)],this.players.forEach((l,h)=>{let u=j(l.arms[1-h],0,-.5,.073);ce(u,16755992,0,-.39,0,.047,.038,.736,"gold"),Gt(u,0,-.815,0,.228),Oe(u,0,-.79,-.04,1.33,16761642,.75)}),this.mascot=$e(c),this.halo=Oe(c,0,0,-2,8,10055162,.62),this.t=0,this.mode="edit",this.pulse=0,this.choice=6,this.template=0,this.turn=0,this.lift=0,this.catch=0,this.ax=.5,this.ay=.5,this.lines=m_(),this.total=this.lines.reduce((l,h)=>l+h.p.length,0),this.redo=null,this.active=new Map,this.renderCache=document.createElement("canvas"),this.guide=Oh(0),r.innerHTML='<div class="corner tl">'+le("map","\uBAA8\uD5D8 \uC9C0\uB3C4","map")+"</div>"+o()+'<h2 class="page-title">\uADF8\uB9BC \uB9C8\uBC95</h2><div class="drawing-tools" id="pen-kit"><div class="crayons">'+x_+'</div><div class="drawing-actions">'+le("undo","\uD55C \uD68D \uB418\uB3CC\uB9AC\uAE30","undo")+le("clear","\uC0C8 \uC885\uC774","clear")+le("sample","\uB2E4\uC74C \uBAA8\uC591","heart","sample")+me("magic","\uB9C8\uBC95!","wand","primary")+'</div></div><div id="toy-kit" class="drawing-tools toy-kit" hidden>'+me("edit","\uB2E4\uC2DC \uADF8\uB9AC\uAE30","pencil","side")+me("print-toy","\uADF8\uB9BC \uC800\uC7A5","download","gold side")+"</div>",this.updateTools(),this.resize(),this.fx.world=l=>this.paintOverlay(l),Nt.say("sketch",340)}updateTools(){let t=this.mode==="edit";To("pen-kit").hidden=!t,To("toy-kit").hidden=t,document.body.dataset.sketch=t?"paper":"toy";let e=To("pen-kit");e.querySelectorAll(".swatch").forEach((i,r)=>i.setAttribute("aria-pressed",r===this.choice)),e.querySelector("[data-action=undo]").disabled=!this.lines.length&&!this.redo,e.querySelector("[data-action=clear]").disabled=!this.lines.length;let n=e.querySelector("[data-action=sample]");n.setAttribute("aria-label","\uB2E4\uC74C \uBAA8\uC591 \uBCF4\uAE30. \uC9C0\uAE08\uC740 "+g_[this.template]),n.innerHTML=Pe(["heart","star","smile","flower"][this.template]),this.dirty=!0}resize(){this.w.resize();let t=innerWidth,e=innerHeight,n=this.port=t/e<.92,i=(this.mode==="edit"?To("pen-kit"):To("toy-kit")).getBoundingClientRect(),r=document.querySelector(".page-title").getBoundingClientRect().bottom,o=i.top-e*.019,a=r+Math.max(11,e*.038),c=o-a;this.side=Math.min(t*(n?.88:.592),c*(n&&this.mode==="edit"?.762:.932)),this.cx=t*.5,this.cy=(a+o)*.5-(n?(this.mode==="edit"?.124:.067)*c:0),this.left=this.cx-this.side*.5,this.top=this.cy-this.side*.5,this.baseline=o,this.dirty=!0,this.layout(this.w.w,this.w.h,this.w.px,this.cy,this.side,n,o)}layout(t,e,n,i,r,o,a){let c=e*.5-i/n;this.meshScale=r/n*.885,this.mid=c,this.players.forEach((l,h)=>{let u=o?Math.min(t*.095,(a-i)/n*.129):Math.min(t*.087,e*.137);l.root.position.set((h?1:-1)*t*(o?.335:.39),o?e*.5-a/n+1.13*u:c-1.03*u,.24),l.root.rotation.y=(h?-1:1)*.365,l.root.scale.setScalar(u)}),this.mascot.root.scale.setScalar(o?t*.074:Math.min(t*.047,.75)),this.beanX=o?0:t*.373,this.beanY=o?e*.5-a/n+t*.126:c+e*.19,this.halo.position.y=c,this.halo.scale.setScalar(this.meshScale*1.48)}get xAxis(){return Number(this.keys.has("ArrowRight")||this.keys.has("KeyD"))-Number(this.keys.has("ArrowLeft")||this.keys.has("KeyA"))}get yAxis(){return Number(this.keys.has("ArrowDown")||this.keys.has("KeyS"))-Number(this.keys.has("ArrowUp")||this.keys.has("KeyW"))}point(t){return[wt((t.px-this.left)/this.side,0,1),wt((t.py-this.top)/this.side,0,1)].map(e=>Math.round(4096*e)/4096)}keyPoint(){return{px:this.left+this.ax*this.side,py:this.top+this.ay*this.side,id:-1}}key(t,e){if(!e){if(t==="Enter"){this.command(this.mode==="edit"?"magic":"edit");return}if(t==="Space"){if(this.mode==="toy"){this.turn+=zt,this.catch=1;return}this.active.has(-1)?this.up(this.keyPoint()):this.down(this.keyPoint()),this.keyboard=!0}}}down(t){if(this.mode==="toy"){this.active.set(t.id,t),this.velocity=0,this.catch=0,this.fx.burst(t.px,t.py,9,"gold");return}if(Math.abs(t.px-this.cx)>this.side*.54||Math.abs(t.py-this.cy)>this.side*.54){this.fx.burst(t.px,t.py,9,"rainbow");return}if(this.total>=eu||this.lines.length>=Nd){this.notice("\uC885\uC774\uAC00 \uAC00\uB4DD \uCC3C\uC5B4. \uB9C8\uBC95\uC744 \uBD80\uB824 \uBCFC\uAE4C?");return}t.id!==-1&&(this.keyboard=!1);let e={i:this.active.size?(this.choice+this.active.size)%7:this.choice,p:[this.point(t)]};this.lines.push(e),this.total++,this.active.set(t.id,e),this.fx.burst(t.px,t.py,9,"rainbow"),this.updateTools(),Nt.effect("flip",.76)}move(t){let e=this.active.get(t.id);if(!e)return;if(this.mode==="toy"){let r=(t.px-e.px)/this.side,o=(t.py-e.py)/this.side;this.velocity=wt(r*128,-4,4),this.turn+=r*5.7,this.lift=wt(this.lift+o*4.8,-1.27,1.27),this.active.set(t.id,t);return}let n=this.point(t),i=e.p[e.p.length-1];Math.hypot(n[0]-i[0],n[1]-i[1])<.006||this.total>=eu||(e.p.push(n),this.total++,this.dirty=!0,!Ae&&this.total%7===0&&this.fx.burst(t.px,t.py,2,"gold"))}up(t){this.active.has(t.id)&&(this.active.delete(t.id),this.mode==="edit"&&tu(this.lines))}release(){this.mode==="edit"&&this.active.size&&tu(this.lines),this.active.clear()}command(t){if(t.startsWith("ink-")&&(this.choice=Number(t.slice(4))),["undo","clear","sample","magic","edit"].includes(t)&&this.release(),t==="undo"&&(this.lines.length?this.lines.pop():this.redo&&(this.lines=this.redo,this.redo=null)),(t==="clear"||t==="sample")&&(this.lines.length&&(this.redo=this.lines,this.lines=[]),t==="sample"&&(this.template=(this.template+1)%4,this.guide=Oh(this.template)),Nt.effect("flip")),t==="magic"&&this.mode==="edit"&&(this.toy=vd(this.lines.length?this.lines:this.guide),this.w.scene.add(this.toy.mesh),this.mode="toy",this.velocity=this.turn=this.angle=this.lift=this.tilt=this.age=0,this.pulse=1,this.keyboard=!1,Nt.effect("twinkle"),Nt.say("spin",950),this.party.party(),this.fx.burst(this.cx,this.cy,44,"gold")),t==="edit"&&(this.mode="edit",this.toy?.dispose(),this.toy=null,Nt.silence(),Nt.effect("flip")),t==="print-toy"&&this.mode==="toy"){this.print().catch(()=>this.notice("\uB2E4\uC2DC \uD55C \uBC88 \uB20C\uB7EC \uC904\uB798?"));return}this.total=this.lines.reduce((e,n)=>e+n.p.length,0),tu(this.lines),this.updateTools(),this.resize()}repaint(){this.dirty=!1;let t=this.renderCache,e=wt(Math.round(this.side*(devicePixelRatio||1)),512,1540);t.width=t.height=e;let n=t.getContext("2d");n.scale(e,e);let i=n.createLinearGradient(0,0,.8,1);i.addColorStop(0,"#3362c378"),i.addColorStop(.49,"#14217c70"),i.addColorStop(1,"#562cbb8a"),Xi(n,.007,.007,.986,.986,.068,i),n.strokeStyle="#b2e8ffcc",n.lineWidth=.005,n.stroke(),Xi(n,.018,.018,.964,.964,.056),n.lineWidth=.002,n.strokeStyle="#cbe4ff66",n.stroke(),n.fillStyle="#ecffff41";for(let r=1;r<12;r++)for(let o=1;o<12;o++)n.beginPath(),n.arc(r/12,o/12,.0035,0,zt),n.fill();for(let[r,o]of[[.056,.05],[.944,.05],[.056,.95],[.944,.95]])qi(n,r,o,.021,"#fff3bf");if(!this.lines.length)for(let r of this.guide)Ud(n,r,!0);for(let r of this.lines)Ud(n,r)}paintOverlay(t){let{side:e,cx:n,cy:i,top:r,left:o,t:a}=this;if(this.mode==="edit"){if(this.dirty&&this.repaint(),t.drawImage(this.renderCache,o,r,e,e),this.keyboard){let{px:c,py:l}=this.keyPoint();t.beginPath(),t.arc(c,l,e*.03,0,zt),t.fillStyle=Gi(this.choice,a*.1),t.fill(),t.strokeStyle="#fff",t.lineWidth=3,t.stroke()}else if(!this.lines.length){let c=this.guide[0].p,l=(Ae?0:a*.22%1)*(c.length-1),h=c[Math.floor(l)],u=c[Math.ceil(l)],f=l%1;qi(t,o+e*(h[0]*(1-f)+u[0]*f),r+e*(h[1]*(1-f)+u[1]*f),e*.038),t.font=e*.062+"px Adventure,sans-serif",t.textAlign="center",t.lineJoin="round",t.lineWidth=e*.016,t.fillStyle="#fff",t.strokeStyle="#1b3d89";let d="\uC5EC\uAE30\uC5D0 \uADF8\uB824 \uBD10!";t.strokeText(d,n,i+e*.45),t.fillText(d,n,i+e*.45)}}else{let{mesh:c,paths:l}=this.toy;if(!Ae)for(let h=0;h<8;h++){let u=l[h%l.length],f=Math.floor((a*.13+h*.413)%1*u.length),d=this.w.point(c,u[f].clone());qi(t,d.px,d.py,e*(.011+.006*Math.sin(h+4*a)),h%3?"#fffedf":"#fff1ad")}}}pose(t,e){this.players.forEach((n,i)=>{n.pose(t,{joy:this.pulse,look:i?-.23:.23,wave:this.pulse});let r=n.arms[1-i];r.rotation.x=-.298,r.rotation.z=(i?-1:1)*(2.23+Math.cos(t*2.4+i)*.116+this.pulse*.31),n.root.rotation.z=Math.cos(t*2.19+i)*.048}),this.mascot.pose(t),this.mascot.root.position.set(this.beanX+.143*Math.sin(t*1.3),this.beanY+.101*Math.cos(t*1.88),.34),this.halo.material.opacity=e?.694:.11}step(t){let e=this.t+=t,n=this.mode==="toy";if(this.pulse=Math.max(0,this.pulse-t*.43),n){this.age+=t;let i=this.toy.mesh;this.active.size||(this.turn+=this.velocity*t,this.velocity*=Math.exp(-3.2*t)),this.turn+=this.xAxis*t*2.82,this.lift=wt(this.lift+this.yAxis*t*2.32,-1.27,1.27),this.angle=Je(this.angle,this.turn,13,t),this.tilt=Je(this.tilt,this.lift,16,t);let r=this.active.size||Ae?0:1,o=Ae?1:ve(this.age/1.22);i.scale.setScalar(this.meshScale*(Ae?1:.29+.71*ve(this.age/.85)+.11*Math.sin(o*Tt))),i.rotation.set(this.tilt+.121*r*Math.cos(e*1.27),this.angle+zt*(o-1)+.32*r*Math.sin(e*1.08),.041*r*Math.sin(e*.92),"YXZ"),i.position.set(0,this.mid+this.meshScale*.031*r*Math.cos(e*1.9),0),this.age>6.2&&!this.praised&&(this.praised=!0,Nt.say("created"),Ae||this.fx.firework(innerWidth*.17,innerHeight*.299))}else(this.xAxis||this.yAxis)&&(this.keyboard=!0,this.ax=wt(this.ax+this.xAxis*t*.55,0,1),this.ay=wt(this.ay+this.yAxis*t*.55,0,1),this.move(this.keyPoint()));this.pose(e,n),this.w.render()}async print(){let[t]=await Promise.all([pr("night"),document.fonts.ready]);if(this.mode!=="toy"||!this.toy)return;let e=document.createElement("canvas"),n=e.getContext("2d"),i=e.width=1800,r=e.height=1380;n.fillStyle="#fffbe8",n.fillRect(0,0,i,r),n.save(),Xi(n,36,36,i-72,1152,64),n.clip();let o=Math.max((i-72)/t.width,1152/t.height);n.drawImage(t,(i-t.width*o)*.5,612-t.height*o*.5,t.width*o,t.height*o);for(let h=1;h<=98;h++)qi(n,.68441*h%1*i,.47913*h%1*1152+36,3+h%8,h%2?"#ffe68a85":"#ffffff96");let{renderer:a,camera:c}=this.w;try{a.setPixelRatio(1),a.setSize(1728,1152,!1),Object.assign(c,{left:-7.5,right:7.5,top:5,bottom:-5}),c.updateProjectionMatrix(),this.layout(15,10,115.2,567,901,!1,1121),this.pose(.42,!0);let h=this.toy.mesh;h.position.set(0,.11,0),h.rotation.set(-.117,.136,0,"YXZ"),h.scale.setScalar(7.66),this.w.render(),n.drawImage(a.domElement,36,36,1728,1152)}finally{this.resize(),this.step(0)}n.restore(),n.fillStyle="#1d4690",n.font="76px Adventure,sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("\uAC74\uD638\uC640 \uB2E4\uC2AC\uC774\uC758 \uBCC4\uBE5B \uADF8\uB9BC",i*.5,1289);for(let h of[323,i-323])qi(n,h,1280,39);let l=await new Promise(h=>e.toBlob(h,"image/jpeg",.965));if(!l)throw Error("Could not save the picture");wo(l,"\uAC74\uD638\uC640 \uB2E4\uC2AC\uC774\uC758 \uBCC4\uBE5B \uADF8\uB9BC.jpg")}dispose(){this.release(),this.toy?.dispose(),this.toy=null,this.w.dispose(),delete document.body.dataset.sketch}};function Fd(s){let{level:t,scene:e,world:n,finishTime:i,t:r}=s;if(t===0||t===7||Ae)return;let o=ve(i/.966),a=Math.sin(o*Tt);if(t===1){let g=pe(e.base,Math.min(n.w*.181,n.h*.192),o),x=pe(e.y0,-Math.min(n.h*.248,1.47*g),o);e.heroes.scale.setScalar(g),e.heroes.position.y=x+a*.315*g,e.shade.position.y=x-.823*g,e.shade.scale.set(4.19*g,.502*g,1),e.bean.root.position.x=pe(e.bean.root.position.x,0,o),e.bean.root.position.y=pe(e.bean.root.position.y,e.heroes.position.y+1.63*g,o),e.bean.root.scale.setScalar(.781*g);return}if(t===3){let g=pe(e.base,Math.min(n.w*.198,n.h*.166),o),x=e.ride.root;x.scale.setScalar(g),x.position.x*=1-o,x.position.y=pe(x.position.y,-.178*n.h,o)+a*.281*g,x.rotation.y=pe(x.rotation.y,-.21,o),e.shadow.scale.set(g*4.26,g*.5,1),e.shadow.position.x=x.position.x,e.shadow.position.y=pe(e.ground,x.position.y-.842*g,o),e.mascot.root.position.x=pe(e.mascot.root.position.x,-g*1.68,o),e.mascot.root.position.y=pe(e.mascot.root.position.y,x.position.y+1.61*g,o),e.mascot.root.scale.setScalar(g*.65);return}if(!e.prize){let g=j(n.scene);Oe(g,0,0,-.24,3.92,16763431,.82),Gt(g,0,0,0,1,16760100),Gt(g,0,0,.218,.77,16768829),e.prize=g,e.approach=e.players.map(({root:x})=>({pos:x.position.clone(),yaw:x.rotation.y,tilt:x.rotation.z,scale:x.scale.x}))}let c=t===4?.168:.188,l=Math.min(n.w*.22,n.h*c),h=(t===2?.854:.792)*l,u=-(t===4?1.05:.88)*l-.021*n.h;e.players.forEach((g,x)=>{let m=e.approach[x],p=x?1:-1,b=Math.sin(Tt*ve(i/(x?.826:.774)));g.root.position.set(pe(m.pos.x,p*h,o),pe(m.pos.y,u,o)+b*l*.435,pe(m.pos.z,4,o)),g.root.scale.setScalar(pe(m.scale,l,o)),g.root.rotation.y=pe(m.yaw,-p*.16,o),g.root.rotation.z=pe(m.tilt,0,o),g.pose(r,{wave:1,tilt:-p*b*.54});let M=g.arms[1-x];M.rotation.z=-p*(1.71+b*.42),M.rotation.x=-.314,g.legs[x].rotation.z=p*(.07+.38*b)});let f=ve((i-.524)/.406);if(e.prize.position.set(0,u+l*(1.033+.035*Math.cos(4*r)),5.3),e.prize.scale.setScalar(l*.334*f*(1+.192*Math.sin(Tt*f))),e.prize.rotation.y=.349*Math.cos(r*4.817),e.prize.rotation.z=(1-f)*Tt*.721+.061*Math.sin(r*3),e.prize.visible=f>.01,!e.clapped&&f>.87){e.clapped=!0;let g=n.point(e.prize);s.fx.burst(g.px,g.py,17,"gold"),s.fx.ring(g.px,g.py,40,"#fff5be")}let d=1-ve(i/.606);if(e.cursor?.isObject3D&&(e.cursor.visible=!1),t===2)for(let g of e.floaters)g.g.scale.multiplyScalar(d);if(t===4)for(let g of e.cards)g.obj.scale.multiplyScalar(d),g.obj.visible=d>.01,g.backLight.visible=!1;if(t===5)for(let g of e.pals)g.parent.scale.setScalar(g.k*d);if(t===6){for(let g of e.poses)g.scale.setScalar(d);e.mascot.root.visible=d>.5;for(let g of e.stars)g.anchor.visible=d>.563}}var __=[[[0,.88],[.92,.16],[.51,-.86],[-.51,-.86],[-.92,.16]],Array.from({length:10},(s,t)=>{let e=t*zt/10,n=t%2?.491:1.015;return[Math.sin(e)*n,Math.cos(e)*n-.05]}),[[0,-.968],[-.427,-.575],[-.875,-.159],[-1,.303],[-.802,.704],[-.377,.751],[0,.478],[.377,.751],[.802,.704],[1,.303],[.875,-.159],[.427,-.575]]],Qc=class{constructor(t){this.s=t,this.w=t.world;let e=this.w.scene;this.players=[xe(e),xe(e,!0)],this.mascot=$e(e),this.stars=Array.from({length:12},()=>{let n=j(e),i=Gt(n,0,0,0,1,16765762),r=Gt(n,0,0,0,.565,13691133,"flat"),o=Oe(n,0,0,-.32,4.42,16764486,.827),a=ge(n,16773804,0,0,-.56,1.29,.078,"flat");return{anchor:n,pick:i,dot:r,aura:o,ring:a}}),this.poses=this.players.map((n,i)=>{let r=n.arms[1-i],o=j(r,0,-.545,.061);return ce(o,16751650,0,-.31,.019,.039,.034,.72,"gold"),Gt(o,0,-.737,0,.215),Oe(o,0,-.77,-.01,1.2,16751395,.81),o}),this.trails=Array.from({length:7},()=>({t:Ct(0,11),u:Math.random(),v:Math.random()})),this.pulse=0,this.joy=0,this.advance=0,this.index=0,this.cursor=null,t.fx.world=(n,i)=>this.draw(n,i),this.round(0),this.step(0)}round(t){this.pattern=__[t],this.n=t,this.handle=0,this.cursor=null,this.index=0,this.stars.forEach((e,n)=>{e.anchor.visible=n<this.pattern.length}),this.resize()}resize(){let{w:t}=this,e=t.ratio<.98,n=this.size=Math.min(t.w*.36,t.h*.297),i=(e?.064:.006)*t.h;this.r=wt(n*.108,.221,.377),this.pathPoints=this.pattern.map(([r,o],a)=>{let c=this.stars[a],l=c.anchor.position;return l.set(r*n,i+o*n,0),c.anchor.scale.setScalar(this.r),{px:innerWidth*.5+l.x*t.px,py:innerHeight*.5-l.y*t.px}}),this.players.forEach((r,o)=>{let a=o?1:-1;r.root.position.set(t.w*a*(e?.295:.373),t.h*(e?-.333:-.286),1),r.root.scale.setScalar(e?Math.min(.802,t.h*.062):Math.min(1.128,t.w*.065)),r.root.rotation.y=-a*.376}),this.mascot.root.scale.setScalar(Math.min(t.w*.071,.756))}get hint(){return this.advance>0?null:this.pathPoints[this.index]}get hit(){return wt(this.w.px*this.r*1.94,35,86)}touch(t,e,n=!1){if(this.advance>0||this.s.ending)return;let i=this.pathPoints[this.index];if(i&&!(!n&&Math.hypot(t-i.px,e-i.py)>this.hit)&&(this.index>0&&(this.pulse=1),this.s.idle=0,this.s.hideHelp(),Nt.effect("bell"),this.s.fx.burst(i.px,i.py,12),this.index++,this.index===this.pathPoints.length)){this.advance=1.61,this.joy=1,this.n<2&&this.s.cheer(["\uC624\uAC01\uD615 \uC644\uC131!","\uBC18\uC9DD\uBC18\uC9DD \uC791\uC740 \uBCC4!"][this.n]);for(let r of this.pathPoints)this.s.fx.burst(r.px,r.py,6,"rainbow");this.s.collect({px:innerWidth*.5,py:innerHeight*.47},"twinkle")}}down(t){this.advance>0||this.s.ending||(this.cursor=t,this.touch(t.px,t.py))}move(t){if(!t.down||!this.cursor||this.advance>0||this.s.ending)return;let e=this.cursor,n=Math.hypot(e.px-t.px,e.py-t.py),i=Math.ceil(n/15);for(let r=1;r<=i;r++)this.touch(e.px+(t.px-e.px)*r/i,e.py+(t.py-e.py)*r/i);this.cursor=t}up(){this.cursor=null}release(){this.cursor=null}key(t,e){!e&&(t==="Space"||t==="Enter")&&this.touch(0,0,!0)}draw(t,e){let{pathPoints:n,index:i,hit:r}=this;if(t.save(),t.lineCap="round",t.lineJoin="round",!Ae)for(let o of this.trails){let a=(e+o.t)%7;if(a>.87)continue;let c=innerWidth*o.u-a*214,l=innerHeight*(.1+o.v*.39)+a*106,h=t.createLinearGradient(c,l,c+119,l-59);h.addColorStop(0,"white"),h.addColorStop(1,"#b1caff00"),t.strokeStyle=h,t.globalAlpha=Math.sin(Tt*a/.87)*.67,t.lineWidth=2,t.beginPath(),t.moveTo(c,l),t.lineTo(c+119,l-59),t.stroke()}t.globalAlpha=this.s.ending?wt(1-this.s.finishTime*2,0,1):1;for(let o=0;o<n.length;o++){let a=n[o],c=n[(o+1)%n.length],l=o+1<i||i===n.length,h=o===i-1&&i<n.length,u=Math.atan2(c.py-a.py,c.px-a.px),f=Math.hypot(c.px-a.px,c.py-a.py),d=Math.min(this.w.px*this.r*(l?.69:.59),f*.21);t.save(),t.translate(a.px,a.py),t.rotate(u),t.beginPath(),t.moveTo(d,0),l?(t.lineTo(f-d,0),t.shadowColor="#ffaf05",t.shadowBlur=r*.265,t.lineWidth=wt(r*.1,3,10),t.strokeStyle="#ffb006",t.stroke(),t.lineWidth=wt(r*.056,2,6),t.strokeStyle="#fffedc",t.stroke()):(t.setLineDash([2,Math.max(6,r*.14)]),t.lineDashOffset=-e*18,t.lineWidth=h?3.5:2.1,t.strokeStyle=h?"#fff8ab":"#ccedff6b",t.lineTo(f-d,0),t.stroke()),t.restore()}i&&this.cursor&&i<n.length&&(t.lineWidth=3.5,t.strokeStyle="#fff6aaae",t.beginPath(),t.moveTo(n[i-1].px,n[i-1].py),t.lineTo(this.cursor.px,this.cursor.py),t.stroke()),t.restore()}step(t){let{s:e,w:n}=this,i=e.t;this.pulse=Math.max(0,this.pulse-t*3.5),this.joy=Math.max(0,this.joy-t*.799),!e.ending&&this.advance>0&&(this.advance-=t)<=0&&this.round(this.n+1),this.players.forEach((r,o)=>{r.pose(i,{joy:this.joy,look:o?.077:-.077});let a=r.arms[1-o];a.rotation.x=-.261,a.rotation.z=(o?-1:1)*(2.221+Math.cos(i*2.4+o)*.152+this.pulse*.28),this.poses[o].rotation.x=.07,this.poses[o].rotation.z=-a.rotation.z*.1}),this.stars.forEach((r,o)=>{let a=o===this.index,c=o<this.index,l=1+Math.sin(i*4)*.144;r.ring.visible=a,r.ring.scale.setScalar(l),r.pick.visible=c||a,r.pick.rotation.z=a?.24*Math.cos(i*2.2):.061*Math.sin(i*3.72),r.pick.scale.setScalar(a?l:c?.816+.05*Math.cos(i*4.2):.71),r.aura.visible=c||a,r.aura.material.opacity=a?.954:c?.58:.1,r.dot.visible=!c&&!a}),this.mascot.pose(i),this.mascot.root.position.set(Math.cos(i*.83)*this.size*.51,n.h*-.363+.082*Math.cos(i*2),0)}};var y_=[16731237,16751933,16770887,6483073,4711931,4230143,13072639];function ws(s,t,e,n,i){let r=sn("cloud",()=>{let o=j();for(let[a,c,l,h]of[[0,.05,.02,.79],[-.61,-.19,.16,.53],[.64,-.16,0,.56],[-.27,-.27,.33,.45],[.39,-.29,.38,.46],[-.82,-.38,-.14,.34],[1,-.29,0,.3]])W(o,16317951,a,c,l,h,h*.8,h*.85,"matte",14);return Vt(o)});return Fe(s,r,t,e,n,i)}function v_(s,t,e,n,i){let r=j(s,t,e,n,i);for(let[o,a,c,l]of[[0,-.29,2.2,12152033],[-.66,-.02,1.35,4495085],[.65,-.16,1.5,4495085],[-.26,.48,1.6,16741018],[.42,.55,1.21,16741018]]){let h=j(r,o,0,a);ce(h,16773846,0,c/2,0,.298,.36,c),ce(h,16759906,0,c-.05,0,.346,.334,.142),ce(h,l,0,c+.42,0,.012,.416,.86),W(h,16764707,0,c+.83,0,.085);for(let u=0;u<7;u++){let f=u*zt/7;dt(W(h,5991617,Math.sin(f)*.3,c-.44,Math.cos(f)*.3,.071,.18,.039,"soft",8),0,f)}c>1.4&&(ce(h,16768887,0,c+1,0,.021,.025,.43),dt(ce(h,16729710,.178,c+1.14,0,.003,.133,.36,"matte",4),0,.4,-Tt/2))}}function M_(s){return sn("sky-isle"+s,()=>{let t=j();ce(t,9729147,0,-.61,0,.959,.16,1.26,"soft",9);for(let e=0;e<11;e++){let n=e*2.4,i=.25+.2*Math.sin(e*1.22),r=.62+.14*Math.cos(e);dt(W(t,fn([11045760,8546683,12096119]),Math.cos(n)*r,-.255,Math.sin(n)*r,.244+i*.3,.385+i,.333,"matte",9),Math.cos(n)*.3,n,-.24)}W(t,8965696,0,.096,0,1.16,.322,1.07,"soft",18);for(let e=0;e<15;e++){let n=zt*e/15,i=Math.cos(n),r=Math.sin(n);if(W(t,e%2?5420868:9033264,i*.893,.161,r*.842,.291,.168,.272,"matte",9),e%4===0||s===1&&e%3===0){let o=.49+.21*Math.cos(e);ce(t,8407345,.82*i,.38,.79*r,.039,.055,.247),W(t,e%3?1744476:3978564,.82*i,.342+o*.5,.79*r,.157,o*.6,.15,"soft",10)}}if(s===0||s===2)v_(t,.04,.357,-.083,s===0?.49:.387);else for(let e=0;e<5;e++){let n=.56*Math.sin(e*zt/5),i=.45*Math.cos(e*zt/5);Me(t,16772547,n,.509,i,.296,.339,.316),dt(ce(t,e%2?16733031:4887015,n,.745,i,.025,.321,.309,"soft",4),0,Tt/4),W(t,9196356,n,.48,i+.16,.065,.114,.036)}for(let e=0;e<20;e++){let n=6.28*e/20;W(t,e%3?16773531:16744306,.86*Math.cos(n),.342,.86*Math.sin(n),.04,.04,.04,"flat",6)}if(s!==2){for(let e=-2;e<=2;e++){let n=1.26+e%2*.11;W(t,e%2?9823743:4442622,-.36+e*.045,.356,.83,.046,.041,.259),ce(t,e%2?12843519:5756921,-.36+e*.045,.315-n/2,1.057,.039,.021,n)}ws(t,-.39,-1,1.054,.335)}return Vt(t)})}function Ao(s){let t=j();Xn(t,s,0,.75,0,.627,.758,.636,(e,n,i)=>[e*(1+.18*n),n,i*(1+.18*n)]);for(let e=0;e<6;e++){let n=e*zt/6;dt(W(t,16774092,.562*Math.cos(n),.867,.562*Math.sin(n),.13,.552,.079),0,Tt/2-n,0)}ce(t,12614717,0,-.303,0,.213,.142,.248),ce(t,16370795,0,-.19,0,.225,.232,.044);for(let e of[-1,1])dt(ce(t,8738349,e*.15,.005,0,.015,.015,.51),0,0,.139*e);return Vt(t)}function Od(s,t,e,n,i){let r=j(s,t,e,n,i);y_.forEach((o,a)=>ge(r,o,0,0,0,1.024-.047*a,.025,"flat",36,0,Tt));for(let o of[-1,1])ws(r,o*.87,0,0,.25);return Vt(r)}function iu(s,t=1){let e=j(s),n=sn("gold-star",()=>{let r=j();return Gt(r,0,0,0,1,16754706),Gt(r,0,0,.089,.823,16768041),W(r,16775870,-.153,.565,.267,.046,.113,.023,"flat",10).rotation.z=-.4,W(r,16776144,-.25,.399,.277,.05,.05,.017,"flat",8),Vt(r)});e.add(n);let i=Oe(e,0,0,-.35,3.2,16764176,.83);return e.scale.setScalar(t),{root:e,body:n,shine:i}}var nu=class{constructor(t){this.n=25,this.history=Array.from({length:this.n},()=>ln());let e=[],n=[],i=[],r=[1,.15,.25,1,.47,.045,1,.94,.07,.23,.94,.31,.03,.76,1,.19,.32,1,.85,.25,1];for(let c=0;c<this.n;c++)for(let l=0;l<7;l++){e.push(0,0,0),n.push(...r.slice(l*3,l*3+3));let h=7*c+l;c&&l&&i.push(h-8,h-7,h,h-8,h,h-1)}let o=new Ee;o.setIndex(i),o.setAttribute("position",new se(e,3)),o.setAttribute("color",new se(n,3)),this.mesh=vo(t,o,16777215,0,0,0,"flat"),this.mesh.frustumCulled=!1,this.mesh.material=this.mesh.material.clone();let a=this.mesh.material;a.vertexColors=!0,a.transparent=!0,a.depthWrite=!1,a.opacity=.82,a.side=2,this.t=0}update(t,e,n,i){let r=t.localToWorld(ln(0,.051,-1.65));this.history[0].copy(r),this.t+=n;let o=this.mesh.geometry.attributes.position;for(let a=0;a<this.n;a++){let c=this.history[a];if(a){let l=this.history[a-1];c.x=Je(c.x,l.x,22,n),c.y=Je(c.y,l.y,18,n),c.z=r.z+a*.24}for(let l=0;l<7;l++){let h=(l-3)/3;o.setXYZ(7*a+l,c.x+h*e*(.38+a*.025+i*.23),c.y-.22*e-a*.039+.051*Math.sin(this.t*3-a*.42)-.036*h**2,c.z)}}o.needsUpdate=!0}dispose(){this.mesh.material.dispose()}},Eo=class{constructor(t){this.s=t;let{world:e}=t;this.w=e,this.t=0,this.distance=0,this.progress=t.story?0:2,this.bank=0,this.x=0,this.aim=0,this.speed=0,this.joy=0,this.missed=0,this.boost=0,this.turnAt=-10,this.rider=1,this.glance=[0,0],wd(e.scene,10214910,15,93),this.crew=Id(e.scene),this.sky=j(e.scene),this.trail=new nu(e.scene),this.skyline=[];let n=(i,r,o,a,c=1,l=!1)=>{Fe(this.sky,i,r,o,a,c),this.skyline.push({o:i,x:r,y:o,z:a,drifts:l,offset:Ct(0,zt)})};for(let i=0;i<11;i++){let r=i%2?1:-1,o=-7-i*5.53;n(M_(i%3),r*Ct(9.4,13.5),Ct(-4.89,2.32),o,i%3?Ct(1.51,2.64):2.57)}for(let i=0;i<26;i++){let r=i%2?1:-1;n(ws(null),r*Ct(5.9,21.6),i%4&&i%5?Ct(-5.92,-3.59):Ct(5.97,10.92),-i*2.55,Ct(1.27,3.57))}for(let i=0;i<6;i++)n(ws(null),Ct(-5.2,5.2),Ct(-7.8,-6.4),-i*10.5,Ct(1.7,2.82));for(let i=0;i<5;i++)n(Ao([16729702,16756500,10060287,1362124,16742550][i]),(i%2?1:-1)*Ct(5.2,10.1),Ct(2.5,5.23),-i*12.5-4.8,Ct(.68,1.63),!0);this.arch=Od(this.sky,0,-2.52,-31,12),this.startArch=Od(e.scene,0,-1.06,-5,5.35),this.pickups=[],this.lanes=fn([[0,-.65,-.65,.04,.7,.69,.26,-.7,-.62,.25,.73,.38,-.41,-.85,-.18,.51,.82,0],[0,.72,.49,-.52,-.69,0,.71,.55,-.33,-.62,.26,.82,.2,-.42,-.86,-.18,.66,0]]),this.next=0,this.spawn=-9,this.bonus=0;for(let i=0;i<7;i++){let r=iu(e.scene),o=j(e.scene);for(let c=0;c<3;c++)ge(o,[16740471,16772154,6552811][c],0,0,0,1.44-c*.085,.051,"flat",36);Vt(o);let a={...r,ring:o};this.recycle(a),this.pickups.push(a)}this.wind=Array.from({length:52},()=>({x:Ct(-1,1),y:Ct(-.8,.8),z:Math.random(),size:Ct(.5,2.6)})),this.s.fx.world=i=>this.paint(i),this.resize(),this.step(0)}resize(){let t=this.w.ratio;this.unit=wt(t*.86,.46,1),this.span=wt(t*3.7,1.32,6.03),this.camZ=t<.78?9.15:9.8}recycle(t){let e=this.next++;t.z=this.spawn,t.lane=this.lanes[e%this.lanes.length],t.special=e%6===4,t.id=e,t.used=!1,this.spawn-=t.special?11.6:8.9}steer(t){this.progress<1&&(this.progress=1);let e=null,n=1/0;for(let i of this.pickups){if(i.used||i.z<-37||i.z>.85)continue;let r=this.w.point(i.root),o=Math.hypot((r.x-t.x)*innerWidth,(r.y-t.y)*innerHeight);o<n&&o<Math.max(46,Math.min(innerWidth,innerHeight)*.125)&&(e=i,n=o)}this.aim=e?e.lane:wt((t.x-.5)*2.65,-1,1),e&&this.s.fx.ring(t.px,t.py,37,"#fff7b4")}down(t){this.steer(t)}move(t){t.down&&this.steer(t)}key(t){if(t==="Space"||t==="Enter"){let e=this.nearest();e&&(this.aim=e.lane)}}nearest(){return this.pickups.filter(t=>!t.used&&t.z<.3).sort((t,e)=>e.z-t.z)[0]}get hint(){let t=this.nearest();return t?this.w.point(t.root):null}step(t){let{w:e,s:n,crew:i,unit:r}=this,o=this.t+=t,a=n.ending;n.story||(this.progress+=t);let c=ve((this.progress-.02)/1.65),l=ve(n.finishTime/1.35),h=n.started&&!a?t:0;n.keyX&&(this.aim=wt(this.aim+n.keyX*1.63*h,-1,1)),this.x=Je(this.x,this.aim,6.4,t),this.joy=Math.max(0,this.joy-t*1.73),this.boost=Math.max(0,this.boost-t*.28),this.speed=Je(this.speed,h?6.2+this.boost*4+Math.min(1.6,n.score*.12):1.51,3,t),this.bank=Je(this.bank,wt((this.aim-this.x)*-1.6,-1,1),6,t),this.distance+=this.speed*t;let u=this.speed*h,f=this.x*this.span,d=c*(1-l),g=Ae?0:(1-ve((o-1.55)/3.48))*(1-l),x=Math.min(1.251,e.ratio*1.825),m=Math.min(2.113,e.ratio*2.358),p=pe(pe(x,m,g),.815*r,d),b=i.root;b.position.set(f*d,Math.sin(o*2.27)*.108-.29*(1-d)+this.joy*.16,0),b.scale.setScalar(p),b.rotation.order="YXZ",b.rotation.y=pe(-.263+.091*Math.sin(.9*o),-Tt+.31*this.bank,c)-l*(Tt+.315),b.rotation.z=this.bank*.29*d+.04*Math.cos(o*2),b.rotation.x=.045*Math.cos(o*3)-this.boost*.05;let M=o-this.turnAt,_=ve(M/.587)*(1-ve((M-1.48)/.713))*d;this.glance[0]=this.rider===0?_:0,this.glance[1]=this.rider===1?_:0,i.pose(o,a?l:this.joy,.7*this.bank,1-c,this.glance);let E=g*(1-ve((e.ratio-.57)/.38))*(1-d);i.bean.root.position.x-=.46*E,i.bean.root.position.y-=.49*E;let C=e.camera,P=(pe(.224+.046*g,.327+.759*g,ve((e.ratio-.47)/.52))+l*.232)*p;C.position.set(f*.23*d,pe(P+1.48+.214*g,5.24,d),pe(8.22,this.camZ,d)),C.lookAt(f*.16*d,pe(P,1.72,d),-4*d),C.updateMatrixWorld(),this.startArch.visible=c<.85,this.startArch.position.z=-5-c*28,this.trail.mesh.visible=d>.89,this.trail.update(b,r,t,this.boost),this.arch.position.z=-38+((this.distance+33)%63-31),this.arch.visible=d>.7;for(let y of this.skyline){let S=y.z+this.distance;S=((S-6)%67+67)%67-61,!y.drifts&&Math.abs(y.x)>7.1&&(y.o.rotation.y=.016*o+y.offset);let A=y.drifts?.69:.118;y.o.position.set(y.x*(.53+r*.47),y.y+A*Math.sin(o*.75+y.offset),S),y.o.visible=!(d<.5&&S>-4)}this.spawn+=u;for(let y of this.pickups){y.z+=u,y.z>4.49&&this.recycle(y);let S=.521*wt(r*1.3,.73,1)*wt(1+(-y.z-3)*.031,.84,2.14),A=Math.abs(this.x-y.lane)<.275,D=y.root.visible=d>.78&&!y.used&&!a&&y.z>-47;if(y.ring.visible=D&&y.special,!D)continue;y.root.scale.setScalar(S),y.root.position.set(this.span*y.lane,.61+.143*Math.sin(y.id+o*3.39),y.z),y.body.rotation.y=Math.sin(o*3.3+y.id)*.58,y.body.rotation.z=Math.sin(y.id+o*2)*.15,y.shine.material.opacity=.52+(A?.38:0),y.special&&(y.ring.position.copy(y.root.position),y.ring.scale.setScalar(wt(r*1.21,.65,1.29)));let N=Math.abs(this.x-y.lane);h&&y.z>=-1.72&&y.z<1.36&&(N<.26+Math.min(.36,this.missed*.095)||this.boost>.18)?(y.used=!0,y.root.visible=y.ring.visible=!1,this.joy=.875,n.score%3===0&&o-this.turnAt>2.24&&(this.rider=1-this.rider,this.turnAt=o),this.missed=0,y.special&&(this.boost=1,Nt.effect("swoop"),n.cheer("\uBB34\uC9C0\uAC1C \uC29D!")),n.collect(e.point(y.root),y.special?"twinkle":"bell")):y.z>1.38&&!y.failed&&(y.failed=!0,this.missed++,this.missed>=2&&n.prompt()),y.z<0&&(y.failed=!1)}}paint(t){if(this.s.story||this.s.ending)return;let e=innerWidth,n=innerHeight;if(this.s.started&&!Ae){t.save(),t.strokeStyle="white";for(let i of this.wind){let r=(i.z+this.distance*.029)%1,o=i.x*(.15+r*r)*e,a=i.y*(.2+r*r)*n;Math.abs(o)<e*.22&&Math.abs(a)<n*.24||(t.globalAlpha=(.48+.3*this.boost)*r,t.lineWidth=i.size,t.beginPath(),t.moveTo(e*.5+o,n*.36+a),t.lineTo(e*.5+o*(1+r*.061),n*.36+a*(1+r*.061)),t.stroke())}t.restore()}}dispose(){this.trail.dispose()}};function b_(s){let t=j(s),e=j(t);W(e,16775116,0,0,0,1,1,1,"candy",38);for(let n=0;n<2;n++){let i=ge(e,16745e3,0,0,0,.996,.046,"gold");i.rotation.x=.62,i.rotation.y=(n?1:-1)*1.06}return Gt(e,0,0,.979,.69,16755988),Gt(e,0,0,1.039,.543,16766760),Vt(e),Oe(t,0,0,-.56,4.6,16761432,.94),t}var Bd=[16533858,16747310,16768547,5959060,4053758,4553454,11888637],tl=s=>document.getElementById("hand"+s),el=class{constructor(t){this.w=t.world;let e=this.w.scene;this.s=t,this.players=[xe(e),xe(e,!0)],this.clouds=[ws(e),ws(e)],this.ball=b_(e),this.ref=$e(e),this.balloons=[Ao(16758569),Ao(16731245),Ao(5095423)],this.balloons.forEach(n=>e.add(n)),this.target=j(e),ge(this.target,16754201,0,0,0,1.03,.087,"gold"),ge(this.target,16777164,0,0,.047,1.02,.038,"flat");for(let n=0;n<8;n++){let i=n*zt/8;Gt(this.target,Math.sin(i),Math.cos(i),.083,.161,16765733)}this.targetGlow=Oe(this.target,0,0,-.15,2.63,16769157,.74),this.trail=Array.from({length:14},(n,i)=>Gt(e,0,0,0,.2,Bd[i%7],"flat")),this.medals=Bd.map(n=>{let i=j(e),r=Gt(i,0,0,0,1,n),o=Oe(i,0,0,-.2,3.11,16762166,.694);return{g:i,b:r,halo:o}}),this.owner=0,this.flying=!1,this.queued=!1,this.wait=0,this.bounce=[0,0],this.ct=0,this.ringPulse=0,this.resize(),this.step(0)}resize(){let{w:t,h:e,ratio:n}=this.w;this.port=n<.92,this.x=t*(this.port?.275:.29),this.scale=Math.min(t*.17,e*.144),this.r=Math.min(t*.068,e*.059),this.py=-e*(this.port?.16:.171),this.baseline=this.py+this.scale*1.41,this.width=this.x-this.scale*1.037,this.players.forEach((i,r)=>{i.root.scale.setScalar(this.scale),i.root.rotation.y=r?-.42:.42}),this.clouds.forEach(i=>i.scale.setScalar(Math.min(t*.166,e*.201))),this.ref.root.scale.setScalar(Math.min(t*.1,e*.096))}get hint(){if(this.flying)return null;let t=tl(this.owner)?.getBoundingClientRect();return{px:t?t.x+t.width*.52:innerWidth*(this.owner?.79:.21),py:t?t.top+6:innerHeight*.89}}indicate(){for(let t=0;t<2;t++){let e=tl(t);if(!e)continue;let n=(this.flying?1-this.owner:this.owner)===t;e.classList.toggle("active",n&&!this.s.ending),e.classList.toggle("queued",n&&this.queued),e.setAttribute("aria-pressed",String(n))}}key(t,e){if(e)return;let n=t==="Enter"||t==="Space"?this.flying?1-this.owner:this.owner:Number(["ArrowRight","ArrowDown","KeyD","KeyL"].includes(t));this.tap(n)}down(t){this.tap(t.x<.5?0:1)}tap(t){if(!this.s.ending){if(this.bounce[t]=.722,this.flying){t!==this.owner&&!this.queued&&this.ct>.13&&(this.queued=!0,this.indicate(),Nt.effect("tap",.64));return}t===this.owner?this.send():(this.s.fx.ring(...this.buttonPos(this.owner),60,"#fffbd8"),this.s.prompt(),Nt.effect("tap",.37))}}buttonPos(t){let e=tl(t).getBoundingClientRect();return[e.x+e.width*.5,e.y+e.height*.5]}send(){this.flying=!0,this.queued=!1,this.bounce[this.owner]=1,this.wait=0,this.ct=0,this.struck=!1,this.duration=1.385-this.s.score*.035,this.s.hideHelp(),Nt.effect("boing"),this.indicate();let t=this.w.point(this.ball);this.s.fx.burst(t.px,t.py,12,"gold")}get high(){return this.w.h*[.226,.28,.16,.207,.245,.122,.253][Math.floor(this.s.score/2)%7]}arc(t,e){let n=this.owner===0?-1:1;e.position.set(n*this.width*(1-2*t),pe(this.baseline,this.high,4*t*(1-t)),.65+.92*Math.sin(t*Tt))}step(t){let{s:e,w:n,scale:i}=this,r=e.t;!this.ready&&tl(0)&&(this.ready=!0,this.indicate());let o=e.ending,a=ve(e.finishTime/1.14);if(this.ringPulse=Math.max(0,this.ringPulse-t*2.12),this.balloons.forEach((l,h)=>{l.visible=!this.port||h===1,l.position.set(([-.433,.432,.356][h]+.013*Math.sin(r*.42+h))*n.w,[.147,.216,.106][h]*n.h+.26*Math.cos(r*.64+h),-3.42),l.scale.setScalar(Math.min(n.w,n.h)*(h===2?.037:.065)),l.rotation.z=.117*Math.sin(.467*r+h)}),this.flying){if(this.ct+=t/this.duration,this.ct>=.5&&!this.struck){this.struck=!0,this.ringPulse=1;let l=n.point(this.target);e.fx.ring(l.px,l.py,78,"#fff4ae"),e.fx.burst(l.px,l.py,15,"rainbow"),Nt.effect("bell",.69)}this.ct>=1&&(this.flying=!1,this.owner=1-this.owner,this.bounce[this.owner]=.79,this.wait=0,e.collect(n.point(this.ball),"pop"),this.queued&&!e.ending&&this.send(),this.indicate())}!this.flying&&!e.ending&&(this.wait+=t,this.wait>6.1&&this.wait-t<=6.1&&(e.prompt(),Nt.say("waitball",75))),this.players.forEach((l,h)=>{let u=h?1:-1,f=this.bounce[h]=Math.max(0,this.bounce[h]-t*1.57),d=.085*Math.cos(2.6*r+h),g=Math.sin(Tt*f),x=!this.flying&&this.owner===h,m=pe(this.x,i*.81,a),p=i*(.44*g+a*.102+Math.sin(a*Tt)*.73);l.root.position.set(u*m,this.py+p+d,0),l.root.rotation.y=-u*(.285+.052*Math.cos(r)-.096*a),l.pose(r,{joy:a,tilt:-u*g*.55,wave:this.queued&&this.owner!==h?1:0,look:-u*(.046+(this.flying?.202*Math.sin(this.ct*Tt):0))});let b=l.arms[1-h];b.rotation.z=-u*pe(1.133+.26*Number(x)+g*1.14,1.71,a),b.rotation.x=-.25,l.head.rotation.x=-.021-(this.flying?Math.sin(this.ct*Tt)*.255:0);let M=this.clouds[h];M.position.set(u*m,this.py-.348*i+d-M.scale.y*.531,-M.scale.y*.711),M.rotation.z=.029*Math.cos(2*r+h)});let c=this.ball;e.ending?c.position.set(pe(this.owner?this.width:-this.width,0,a),pe(this.baseline,this.py+i*1.044,a)+i*.763*Math.sin(Tt*a),1.96):(this.arc(this.flying?this.ct:0,c),this.flying||(c.position.y+=.081*Math.sin(r*3.6)+i*.225*this.bounce[this.owner])),c.rotation.x=.125*Math.cos(3*r),c.rotation.z=this.flying?this.ct*zt*(this.owner?1:-1):.14*Math.sin(r*3.1),c.scale.setScalar(this.r*(1+this.ringPulse*.217+a*.07)),this.target.visible=!e.ending,this.target.position.set(0,this.high,-.718),this.target.scale.setScalar(this.r*(1.67+this.ringPulse*.31+.059*Math.sin(r*2))),this.target.rotation.z=r*.48,this.targetGlow.material.opacity=.44+this.ringPulse*.552,this.ref.root.position.set(Math.sin(.814*r)*i*1.122,-n.h*.185+.104*Math.cos(r*3.2)+this.ringPulse*.313,1.16),this.ref.root.visible=!e.ending||a<.5,this.ref.pose(r),this.medals.forEach(({g:l,b:h,halo:u},f)=>{let d=e.score>=2*(f+1);l.visible=d&&!o;let g=Math.min(n.w*.057,n.h*.086);l.position.set(g*(f-3),-n.h*.289+Math.cos(r*3+f)*.036,-.491),l.scale.setScalar(g*.407),l.rotation.z=.132*Math.sin(r*2+f)});for(let[l,h]of this.trail.entries()){let u=this.ct-(l+1)*.024;h.visible=!Ae&&this.flying&&u>0&&u<=1,h.visible&&(this.arc(u,h),h.scale.setScalar(this.r*(.395-.017*l)),h.position.z-=.235,h.rotation.z=r*2+l)}}};var Co=3788436,nl=16772254,il=16571203;function S_(s){let t=j(s),e=j(t),n=j(e),i=j(e,.91,.56,.046),r=j(e,-.868,-.013,0);W(n,Co,0,0,0,1.142,.644,.657,"soft",28),W(n,nl,.098,-.131,0,1.056,.548,.615,"soft",26),dt(W(n,Co,.968,.434,-.04,.481,.886,.398),0,0,-.65),dt(W(n,nl,1.19,.533,.087,.314,.793,.29),0,0,-.61);for(let l=0;l<7;l++)for(let h of[-1,1]){let u=(l-3)*.224,f=l%2?.214:.065,d=.658*Math.sqrt(1-(u/1.142)**2-(f/.648)**2);dt(W(n,il,u,f,h*d,.089,.084,.017,"soft",10),-.16*h,.67*u*h)}for(let l=0;l<3;l++){let h=.76+l*.146;W(n,il,h,.428+l*.142,.324,.057,.058,.035)}Vt(n);let o=j(i,.571,.599,.008);o.rotation.y=-.216,W(o,Co,0,0,0,.671,.56,.548,"soft",32),W(o,nl,.292,-.21,.031,.594,.364,.478,"soft",28),W(o,5103006,.406,.005,.06,.539,.311,.507,"soft",30);for(let l of[-1,1]){let h=l===1?-.09:Tt-.09;Si(o,-.114,.071,.53*l,.139,1.07,h),dt(W(o,16750224,-.294,-.099,.474*l,.119,.06,.034),.119,-.36*l),dt(W(o,1410416,.787,.15,.06+l*.284,.058,.058,.04),-.546,.824*l),W(o,il,-.448,.225,l*.311,.076,.071,.044);let u=j(o,.533,-.116,.066+.425*l);u.rotation.y=l===1?.296:Tt-.296,wi(u,(f,d)=>.015-.62*f*f-.15*d*d,0,.207,!1)}for(let l=0;l<4;l++){let h=.39+.323*l;W(o,16760114,-.648*Math.cos(h),.551*Math.sin(h),-.047,.139,.154,.132)}Vt(o),Xn(r,Co,-.494,0,0,.941,.381,.424,(l,h,u)=>[l,h*(.78+.548*l)+.873*l**2,u*(.78+.53*l)]);for(let l=0;l<4;l++)W(r,l%2?16757803:il,-.204-.293*l,.331+.015*Math.sin(l*2),0,.185-l*.024,.195-l*.019,.13);Vt(r);let a=[];for(let l=0;l<4;l++){let h=l%2?-1:1,u=j(t,l<2?-.676:.62,-.193,h*.43);W(u,Co,0,-.196,0,.274,.429,.234),W(u,4250267,.081,-.467,0,.357,.221,.253);for(let f=0;f<3;f++)W(u,nl,.363-.042*Math.abs(f-1),-.482,(f-1)*.116,.09,.081,.083,"soft",10);a.push(Vt(u))}function c(l,h=0,u=1){let f=l*9.1,d=Math.sin(f);e.position.y=.079*Math.abs(d)*u,i.rotation.z=.054*Math.sin(l*4.55)+h*.035,r.rotation.z=.13*Math.sin(l*7)+h*.283,a.forEach((g,x)=>{let m=x===1||x===2?1:-1;g.rotation.z=m*d*u*.6+(x<2?-.61:.61)*h,g.position.y=-.167+.147*u*Math.max(0,m*Math.cos(f))})}return{root:t,head:o,body:e,pose:c}}function w_(s,t,e,n,i,r){let o=sn("shroom"+r,()=>{let a=j();W(a,16774354,0,.317,0,.186,.386,.188,"soft",12),W(a,r,0,.623,0,.442,.281,.44,"soft",16),W(a,16772310,0,.538,0,.44,.107,.438,"soft",12);for(let c=0;c<9;c++){let l=c*zt/9;dt(W(a,16776175,Math.sin(l)*.365,.756,Math.cos(l)*.365,.07,.052,.053,"soft",9),-.54,l)}return W(a,16775649,0,.884,0,.117,.027,.121),Vt(a)});return Fe(s,o,t,e,n,i)}function T_(s,t,e,n,i){let r=sn("fern",()=>{let o=j();for(let a=0;a<7;a++){let c=a*zt/7,l=j(o);l.rotation.y=c,dt(W(l,a%2?4435767:6865732,.308,.264,0,.54,.13,.139,"soft",10),0,0,.57+.283*Math.cos(a*2))}return Vt(o)});return Fe(s,r,t,e,n,i)}var sl=class{constructor(t){this.s=t,this.w=t.world;let e=this.w.scene;this.ride=S_(e),this.players=[xe(this.ride.body,!1,!0),xe(this.ride.body,!0,!0)],this.players.forEach((n,i)=>{Fe(this.ride.body,n.root,i?.39:-.526,i?.449:.39,.109,.702),n.root.rotation.y=i?.778:.96}),this.mascot=$e(e),this.shadow=si(e,0,0,-.72,2,.27,.36),this.jump=-1,this.queued=0,this.walk=0,this.decel=0,this.joy=0,this.missed=0,this.bg=Array.from({length:26},(n,i)=>{let r=i%4===0,o=r?2.2:-3.25,a=Ct(.37,1.139);return{o:i%4===1?w_(e,0,0,o,a,fn([16728647,16750419,14895477])):i%3?T_(e,0,0,o,a):Zh(e,0,0,o,a*.482,fn([16762919,16776175,16214156])),u:i/26+Ct(0,.023),front:r,y:r?Ct(.453,.49):Ct(.336,.386)}}),this.packs=0,this.all=[];for(let n=0;n<3;n++){let i={u:0,stars:[],i:n};for(let r=0;r<3;r++)i.stars.push(iu(e));this.all.push(i),this.spawn(i,.368+n*.56)}this.resize(),this.step(0)}resize(){let{w:t}=this;this.scale=Math.min(t.w*(t.ratio<.8?.112:.086),t.h*.119),this.base=wt(this.scale,.489,1.19),this.ground=-t.h*.357,this.jumpH=Math.min(this.w.h*.366,this.base*6.98),this.stepSize=Math.min(.112,1.38/t.w),this.start=t.ratio<.85?.263:.229}spawn(t,e){t.u=e,t.seen=!1,t.hit=!1,t.h=[.86,.96,.72,1.005,.88][this.packs++%5],t.stars.forEach(n=>{n.got=!1})}leap(){this.jump<0?(this.jump=0,this.queued=0,Nt.effect("boing")):this.jump>.58&&(this.queued=.39)}key(t,e){e||this.leap()}down(){this.leap()}get hint(){let t=this.all.filter(n=>!n.hit&&n.u>-.14).sort((n,i)=>n.u-i.u)[0],e=t?wt(.5+t.u*.38,.33,.725):.54;return{px:innerWidth*e,py:innerHeight*.619}}step(t){let{s:e,w:n,ride:i,base:r}=this,o=e.t,a=e.dtLive?t:0,c=this.missed>=2?.83:1,l=.282*c,h=Math.min(...this.all.filter(m=>m.u>-.23).map(m=>m.u));if(this.jump<0&&e.dtLive&&(e.keys.has("Space")||e.keys.has("ArrowUp")||e.pointers.size>0)&&h<.234&&h>-.042&&this.leap(),this.queued=Math.max(0,this.queued-a),this.jump>=0&&(this.jump+=t/1.216,this.jump>=1&&(this.jump=-1,!e.ending))){let m=n.project(ln(i.root.position.x,this.ground,0));e.fx.burst(m.px,m.py,8,"bubble"),this.queued>0&&this.leap()}this.joy=Math.max(0,this.joy-t*1.92);let u=this.jump<0?0:4*this.jump*(1-this.jump);this.walk+=a*c;let f=n.w*(this.start-.5)+Math.min(n.w*.238,e.finishTime*4),d=this.ground+u*this.jumpH;this.shadow.position.set(f,this.ground,-.75),this.shadow.scale.set(r*(4.28-u*1.5),r*.55,1),this.shadow.material.opacity=.37-.25*u,i.root.scale.setScalar(r),i.root.position.set(f,d+.844*r,0),i.root.rotation.z=this.jump>=0?Math.sin(this.jump*zt)*.14:0,i.root.rotation.y=-.194-.45*wt(e.finishTime,0,1),i.pose(this.walk+o*.12,u,e.dtLive?1-u:.127),this.players.forEach(m=>{m.pose(o,{joy:e.ending?1:this.joy*.75,wave:u,tilt:u*.24,look:-.45})});let g=this.mascot;g.root.position.set(f-r*(1.76+.138*Math.cos(o*4)),this.ground+r*2.294+.14*Math.cos(o*3)+u*this.jumpH*.454,.105),g.root.scale.setScalar(.609*r),g.pose(o);for(let m of this.bg)m.u-=a*l*(m.front?1.2:.669),m.u<-.105&&(m.u+=1.21),m.o.position.x=(m.u-.5)*n.w,m.o.position.y=-m.y*n.h,m.o.visible=n.ratio>=1||this.bg.indexOf(m)%3===0;let x=wt(r*.41,.334,.475);for(let m of this.all){m.u-=a*l,m.u<-.446&&this.spawn(m,Math.max(...this.all.map(p=>p.u))+.554+Ct(-.028,.056)),m.u<-.19&&!m.seen&&(m.seen=!0,this.missed=m.hit?0:this.missed+1,this.missed>=1&&e.prompt());for(let p=0;p<3;p++){let b=m.stars[p],M=m.u+(p-1)*this.stepSize;if(b.root.visible=!b.got&&M+this.start<1.28&&!e.ending,!b.root.visible)continue;let _=this.jumpH*(m.h-.141*Math.abs(p-1))+1.012*r;b.root.position.set(n.w*(this.start-.5+M),this.ground+_+.09*Math.cos(o*2+p),.5),b.body.rotation.y=.61*Math.cos(o*3.12+p*.27),b.root.scale.setScalar(x);let E=M*n.w,C=E<1.558*r+.2&&E>-.954*r-.214;!a||!C||u<.031||_-d+this.ground<2.03*r+.383+Math.min(this.missed*.47,1.5)&&(b.got=m.hit=!0,b.root.visible=!1,this.joy=1,e.collect(n.point(b.root)))}}}};var E_=[Eo,Xc,qc,sl,Yc,Zc,Qc,el],Un=s=>document.getElementById(s),A_=["\uAC74\uD638\uC57C, \uB2E4\uC2AC\uC544!","\uAC00\uC9C0\uCF69\uC774 \uC77C\uACF1 \uAC1C\uC758 \uBCC4\uC744 \uC783\uC5B4\uBC84\uB838\uB300.","\uAD6C\uB984\uACE0\uB798\uB97C \uD0C0\uACE0 \uAC19\uC774 \uCC3E\uC73C\uB7EC \uAC08\uAE4C?"],rl=class{constructor({level:t,stage:e,ui:n,fx:i,party:r,pressed:o,story:a,win:c,finish:l,onStart:h}){this.level=t,this.stage=e,this.fx=i,this.party=r,this.ui=n,this.story=a,this.onStart=h,this.win=c,this.finish=l,this.started=!1,this.keys=o,this.ending=!1,this.t=0,this.time=0,this.finishTime=0,this.score=0,this.idle=0,this.hintTime=0,this.lastMessage=0,this.pointers=new Set,this.config=go[t],this.target=this.config.target,this.world=new ni(e,t===0,t===2?{sky:14548991,bounce:13032447,fill:2.08}:t===6?{sky:16772863,bounce:8952570,rim:10074879}:void 0),this.scene=new(E_[t]||Eo)(this),this.world.setCast(["flight","garden","reef","jungle","memory","snow","night","team"][t],this.scene),a?(this.ui.innerHTML='<div class="corner tl">'+le("home","\uCC98\uC74C\uC73C\uB85C","home")+'</div><div class="story-words"><p id="story-line"></p>'+me("skip","\uCD9C\uBC1C!","play","primary side")+"</div>",Nt.say("greeting",200)):this.play()}play(){this.onStart(),this.story=!1,this.idle=0,this.lastMessage=0;let{level:t,config:e}=this;this.ui.innerHTML='<div class="hud-wrap"><div class="corner tl"><div class="chip meter" id="meter">'+Sn(vs(t),"goal-picture")+'<div class="progress"><div class="progress-row"><span id="goal-name">'+e.item+'</span><span><strong id="p-num">0</strong> / '+this.target+'</span></div><div class="track"><div id="fill"></div></div></div></div></div><div class="corner tr">'+le("hint","\uB180\uC774 \uBC29\uBC95","help")+le("pause","\uC7A0\uAE50 \uC26C\uAE30","pause")+'</div><div class="hud-title"><span>'+(t===7?Pe("friends"):t+1)+"</span>"+e.name+"</div>"+(t===7?'<div class="pair-pads"><button id="hand0" data-action="pass-0">'+Pe("star")+'\uAC74\uD638<kbd>A</kbd></button><button id="hand1" data-action="pass-1">'+Pe("star")+"\uB2E4\uC2AC<kbd>L</kbd></button></div>":"")+'</div><div class="help-bubble" id="help">'+Sn("bean","guide-bean")+"<span>"+e.action+'</span><span class="keys">'+e.keyboard+'</span></div><div class="cursor" id="cursor">'+Pe("hand")+'</div><div id="cheer"></div>',document.body.dataset.screen="play",this.prompt(!0)}get keyX(){return Number(this.keys.has("ArrowRight")||this.keys.has("KeyD"))-Number(this.keys.has("ArrowLeft")||this.keys.has("KeyA"))}get keyY(){return Number(this.keys.has("ArrowDown")||this.keys.has("KeyS"))-Number(this.keys.has("ArrowUp")||this.keys.has("KeyW"))}get dtLive(){return this.started&&!this.ending}prompt(t=!1){this.ending||this.story||(this.hintTime=this.started?4.4:1e3,Un("help").classList.add("show"),t&&Nt.say("hint"+(this.level+1),this.started?35:420))}hideHelp(){this.hintTime=0,Un("help")?.classList.remove("show"),Un("cursor")?.classList.remove("show")}cheer(t){if(this.story||this.ending||!t)return;let e=Un("cheer");e.textContent=t,this.lastMessage=this.time,e.getAnimations().forEach(n=>n.cancel()),e.animate([{opacity:0,scale:.78},{opacity:1,scale:1.08,offset:.16},{opacity:1,scale:1,offset:.72},{opacity:0,transform:"translate(-50%,-.45em)"}],{duration:1450,easing:"ease-out"})}collect(t,e="bell",n=1){if(this.ending||this.story)return;this.idle=0,this.score=Math.min(this.score+n,this.target),this.hideHelp();let i=t?.px??innerWidth/2,r=t?.py??innerHeight/2;this.fx.burst(i,r,16,this.level===2?"bubble":"gold"),this.fx.ring(i,r,55),Un("p-num").textContent=this.score,Un("fill").style.width=100*this.score/this.target+"%",Un("meter").animate([{scale:1},{scale:1.08,offset:.35},{scale:1}],250),e&&Nt.effect(e),this.score>=this.target?(this.ending=!0,this.release(),this.finishTime=0,this.win(),Nt.silence(),Nt.effect("twinkle"),this.party.party(),this.ui.querySelector(".hud-wrap").classList.add("won"),Un("cheer").textContent="\uD574\uB0C8\uC5B4!",Un("cheer").getAnimations().forEach(o=>o.cancel()),Un("cheer").classList.add("victory")):this.score%5===0&&this.time-this.lastMessage>4&&this.cheer(fn(["\uC815\uB9D0 \uBA4B\uC838!","\uCD5C\uACE0\uC57C!","\uC798\uD588\uC5B4!"]))}act(){return this.ending||this.story?!1:(this.idle=0,this.started=!0,this.hideHelp(),!0)}down(t){if(this.story){this.play();return}this.act()&&(this.pointers.add(t.id),this.scene.down?.(t))}move(t){this.story||this.ending||(t.down=this.pointers.has(t.id),this.scene.move?.(t))}up(t){this.pointers.delete(t.id),this.scene.up?.(t)}key(t,e){if(this.story){e||this.play();return}this.act()&&this.scene.key?.(t,e)}release(){this.pointers.clear(),this.keys.clear(),this.scene.release?.()}resize(){this.world.resize(),this.scene.resize?.()}step(t){if(this.t+=t,this.story){let e=A_[this.t>=6.72?2:this.t>=2.72?1:0],n=Un("story-line");n.textContent!==e&&(n.textContent=e,n.animate([{opacity:.16,transform:"translateY(.25em)"},{opacity:1,transform:"none"}],230)),this.t>10.9&&this.play()}else if(this.ending){if(this.finishTime+=t,this.finishTime>1.88){this.finish();return}}else if(this.idle+=t,this.started&&(this.time+=t),this.idle>7.2&&this.hintTime<=0&&(this.prompt(),this.idle=0),this.hintTime>0){this.hintTime-=t,this.hintTime<=0&&this.hideHelp();let e=Un("cursor"),n=this.scene.hint;e.classList.toggle("show",!!n&&this.idle>.25&&this.hintTime>0),n&&(e.style.left=wt(n.px,22,innerWidth-36)+"px",e.style.top=wt(n.py,56,innerHeight-60)+"px")}this.scene.step(t),this.ending&&Fd(this),this.world.render()}dispose(){this.release(),this.scene.dispose?.(),this.world.dispose()}};var wn=s=>document.getElementById(s),rn=wn("ui"),Ti=wn("modal"),Yi=wn("stage"),Hd=wn("back"),Fn=new So(wn("glitter")),qn=new So(wn("celebrate")),he=xo(),Ro=()=>he.won.filter(Boolean).length,Nn=()=>Ro()===7,ol=s=>s===8?he.team:s===7?he.read:he.won[s];Wc();Nt.set(!he.muted);var C_=()=>innerWidth<=innerHeight,Gd=!!(document.fullscreenEnabled||document.webkitFullscreenEnabled),Io=()=>!!(document.fullscreenElement||document.webkitFullscreenElement),Zi=(s="")=>'<nav class="corner tr '+s+'">'+le("sound",he.muted?"\uC18C\uB9AC \uCF1C\uAE30":"\uC18C\uB9AC \uB044\uAE30",he.muted?"muted":"volume")+(Gd?le("full",Io()?"\uC791\uC740 \uD654\uBA74":"\uC804\uCCB4 \uD654\uBA74",Io()?"small":"full"):"")+"</nav>",Ve="",re=null,We="",Po=0,al=0,ou=null,ll=null,cl=performance.now(),kd,su=0,Es=new Set,Lo=s=>{let t=wn("notice");t.textContent=s,t.style.opacity=1,clearTimeout(kd),kd=setTimeout(()=>{t.style.opacity=0},2400)};function au(s){Hd.style.backgroundImage='url("'+(ASSETS[s]||ASSETS.sky)+'")'}function cu(){Ti.innerHTML="",rn.removeAttribute("inert"),We="",Nt.muteWhilePaused(!1)}function Ei(s,t,e,n){re?.dispose?.(),re=null,ou=ll=null,Es.clear(),cu(),Nt.silence(),Nt.music(n),Ve=s,al=0,wn("notice").style.opacity=0,su=performance.now(),rn.innerHTML="",Fn.reset(),qn.reset(),Fn.ambient=e,document.body.dataset.screen=Ve,au(t);let i=wn("shade");!Ae&&su>500&&i.animate([{opacity:.72},{opacity:0}],{duration:340,easing:"ease-out"})}function zd(){let s=innerWidth/innerHeight;return s>1.96?"wide":s>1.49?"cover":s>1?"tablet":s>.626?"tabletTall":"portrait"}function Wd(s){return'<span class="pass-face face-'+s+'" aria-hidden="true"></span>'}function R_(){We="tickets",rn.setAttribute("inert","");let s=Uc.map((t,e)=>{let n=(e===Wn?he:xo(e)).won.filter(Boolean).length,i=e===Wn;return'<button data-action="ticket-'+e+'" class="pass-card pass-'+e+'" aria-pressed="'+i+'" aria-label="'+t+" \uD0D1\uC2B9\uAD8C, \uBCC4 "+n+'\uAC1C">'+Wd(e)+'<span class="pass-owner">'+t+'</span><span class="pass-score">'+Pe("star")+n+" / 7</span>"+(i?"<i>"+Pe("check")+"</i>":"")+"</button>"});Ti.innerHTML='<section class="panel ticket-panel" role="dialog" aria-modal="true" aria-label="\uAD6C\uB984\uACE0\uB798 \uD0D1\uC2B9\uAD8C">'+le("close","\uB2EB\uAE30","x")+'<h2>\uD0D1\uC2B9\uAD8C\uC744 \uACE8\uB77C \uBD10!</h2><div class="all-passes">'+s.join("")+"</div><p>\uD0D1\uC2B9\uAD8C\uB9C8\uB2E4 \uBCC4\uACFC \uADF8\uB9BC\uC774 \uB530\uB85C \uC800\uC7A5\uB3FC.</p></section>",Ti.querySelector("[aria-pressed=true]").focus({preventScroll:!0,focusVisible:!1})}function I_(s){if(!(We!=="tickets"||![0,1,2].includes(s))){if(Wn===s)return uu();_d(s),Object.assign(he,xo()),Nt.set(!he.muted),xr()}}function xr(){Ei("home",zd(),"home","flight"),ll=()=>au(zd()),document.title=(Wn?Uc[Wn]+" \uD0D1\uC2B9\uAD8C \xB7 ":"")+"\uAC74\uD638\uC640 \uB2E4\uC2AC\uC774\uC758 \uBCC4\uBE5B \uB300\uBAA8\uD5D8";let s=Nn()?me("gift","\uBCC4\uBE5B \uC120\uBB3C","gift","side"):me("map","\uBAA8\uD5D8 \uC9C0\uB3C4","map","side");rn.innerHTML='<div class="cover-wrap"><div class="cover-lockup"><h1>'+Sn("logo","title-art","\uAC74\uD638\uC640 \uB2E4\uC2AC\uC774\uC758 \uBCC4\uBE5B \uB300\uBAA8\uD5D8")+"</h1>"+me("start",Ro()?"\uBAA8\uD5D8 \uACC4\uC18D":"\uBAA8\uD5D8 \uC2DC\uC791","play","primary start")+'<div class="cover-more">'+s+me("album","\uC0AC\uC9C4\uCCA9","book","side")+'</div></div><i class="glint a"></i><i class="glint b"></i><i class="glint c"></i><button class="cover-hit bean" aria-label="\uAC00\uC9C0\uCF69\uACFC \uC778\uC0AC\uD558\uAE30" data-action="bean"></button><button class="cover-hit whale" aria-label="\uAD6C\uB984\uACE0\uB798\uC640 \uC778\uC0AC\uD558\uAE30" data-action="whale"></button></div>'+Zi("cover-actions")+'<div class="corner tl pass-control"><button class="orb" data-action="tickets" title="\uD0D1\uC2B9\uAD8C \uACE0\uB974\uAE30" aria-label="\uD0D1\uC2B9\uAD8C \uACE0\uB974\uAE30, \uC9C0\uAE08\uC740 '+Uc[Wn]+'">'+Wd(Wn)+"<i>"+Pe("arrow")+"</i></button>"+le("studio","\uBCC4\uBE5B \uC0AC\uC9C4\uAD00","camera","camera-link")+"</div>"}function hl(){for(let s of document.querySelectorAll("[data-action=sound],[data-action=full]")){let t=s.dataset.action==="sound",e=t?he.muted?"\uC18C\uB9AC \uCF1C\uAE30":"\uC18C\uB9AC \uB044\uAE30":Io()?"\uC791\uC740 \uD654\uBA74":"\uC804\uCCB4 \uD654\uBA74";s.ariaLabel=s.title=e,s.innerHTML=Pe(t?he.muted?"muted":"volume":Io()?"small":"full")}}function P_(){Nt.set(he.muted),he.muted=!he.muted,_o(he),he.muted||Nt.effect(),hl()}async function L_(){try{let s=document.documentElement;Io()?await(document.exitFullscreen||document.webkitExitFullscreen).call(document):await(s.requestFullscreen||s.webkitRequestFullscreen).call(s)}catch{Lo("\uC774 \uCC3D\uC5D0\uC11C\uB294 \uC804\uCCB4 \uD654\uBA74\uC744 \uC4F8 \uC218 \uC5C6\uC5B4\uC694")}}var lu=s=>({x:s.clientX/innerWidth,y:s.clientY/innerHeight,px:s.clientX,py:s.clientY,id:s.pointerId,type:s.pointerType});function D_(s){Nt.unlock();let t=s.target.closest("[data-action]");if(!t||t.disabled)return;let e=t.dataset.action;if((e==="hint"||Ve==="studio"||Ve==="draw"||e.startsWith("pass-"))&&t.blur(),!["sound","bean","whale"].includes(e)&&!e.startsWith("pass-")&&Nt.effect("tap"),e==="sound")return P_();if(e==="full")return L_();if(e==="home")return xr();if(e==="bean"||e==="whale"){let n=t.getBoundingClientRect(),i=n.left+n.width/2,r=n.top+n.height/2;Nt.effect(e==="bean"?"boing":"pop"),qn.burst(i,r,23,"rainbow"),qn.display(i,r,e==="bean"?"\uAC00\uC9C0\uCF69!":"\uBFCC\uC6B0~");return}ru(e)}function U_(){Fn.resize(),qn.resize(),ll?.(),re?.resize?.(),We==="pause"&&re?.step(0)}document.addEventListener("fullscreenchange",hl);document.addEventListener("webkitfullscreenchange",hl);document.addEventListener("pointerdown",()=>{Nt.unlock()},{capture:!0});document.addEventListener("click",D_);Hd.addEventListener("pointerdown",s=>{Ve==="letter"&&!We&&(Fn.firework(s.clientX,s.clientY),Nt.effect("twinkle",.49))});window.addEventListener("resize",U_);window.addEventListener("blur",()=>{Es.clear(),re?.release?.()});document.addEventListener("visibilitychange",()=>{cl=performance.now(),document.hidden&&(Es.clear(),Ve==="play"&&!We&&!re?.ending&&hu()),Nt.hidden(document.hidden)});function Xd(s){requestAnimationFrame(Xd);let t=wt((s-cl)/1e3,0,.055);cl=s,!document.hidden&&(We||(al+=t,ou?.(t),re?.step?.(t),Fn.step(t)),qn.step(t))}function ru(s){if(s==="back")return Yd==="map"?gr():xr();if(s==="tickets"&&Ve==="home")return R_();if(s.startsWith("ticket-"))return I_(Number(s.slice(7)));if(s==="open")return re?.down({px:innerWidth/2,py:innerHeight/2});if(s==="locked")return Lo("\uC77C\uACF1 \uC12C\uC5D0\uC11C \uBCC4\uC744 \uBAA8\uC73C\uBA74 \uC120\uBB3C\uC774 \uC5F4\uB824!");if(s==="start")return Ro()?gr():Ts(0,!he.intro);if(s==="map")return gr();if(s==="team")return Ts(7);if(s.startsWith("pass-")&&re?.level===7&&re.act())return re.scene.tap(Number(s.slice(5)));if(s.startsWith("level-"))return Ts(Number(s.slice(6)));if(s==="skip")return re?.story&&re.play();if(s==="hint")return re?.prompt(!0);if(s==="pause")return hu();if(s==="resume")return qd();if(s==="restart")return Ts(Po);if(s==="story")return Ts(0,!0);if(s==="next"){for(let t=1;t<=7;t++){let e=(Po+t)%7;if(!he.won[e])return Ts(e)}return gr()}if(s==="album")return B_();if(s==="studio")return Jd();if(Ve==="studio")return re?.command(s);if(s==="gift")return z_();if(s==="draw")return V_();if(Ve==="draw")return re?.command(s);if(s==="close")return uu();if(s.startsWith("photo-"))return k_(Number(s.slice(6)));if(s.startsWith("save-"))return F_(Number(s.slice(5)))}function Ts(s,t=!1){let e=go[s];Po=s,Ei(t?"story":"play",e.bg,s===5?"snow":s===6?"night":s===2?"":"sky",e.music),re=new rl({level:s,stage:Yi,ui:rn,fx:Fn,party:qn,pressed:Es,story:t,onStart:()=>{Ve="play",t&&(he.intro=!0,_o(he))},win:()=>{s===7?he.team=!0:he.won[s]=!0,_o(he)},finish:()=>O_(s)})}function hu(){We||!re||re.ending||re.story||(re.release(),Nt.muteWhilePaused(!0),We="pause",rn.setAttribute("inert",""),Ti.innerHTML='<section role="dialog" aria-modal="true" aria-label="\uC7A0\uAE50 \uC26C\uAE30" class="panel pause-panel">'+Sn("bean","panel-bean")+'<h2>\uC7A0\uAE50 \uC274\uAE4C?</h2><div class="options">'+le("sound","\uC18C\uB9AC","volume")+(Gd?le("full","\uC804\uCCB4 \uD654\uBA74","full"):"")+le("home","\uCC98\uC74C\uC73C\uB85C","home")+"</div>"+me("resume","\uACC4\uC18D\uD558\uAE30","play","primary")+'<div class="pause-actions">'+me("restart","\uB2E4\uC2DC \uD558\uAE30","retry","side")+me("map","\uBAA8\uD5D8 \uC9C0\uB3C4","map","side")+"</div></section>",hl(),Ti.querySelector("[data-action=resume]").focus({preventScroll:!0,focusVisible:!1}))}function qd(){cu(),cl=performance.now(),re&&!re.started&&re.prompt(!0)}function uu(){let s=We==="tickets";We==="pause"?qd():cu(),s&&rn.querySelector("[data-action=tickets]")?.focus({preventScroll:!0,focusVisible:!1})}var N_=s=>le("save-"+s,"\uC0AC\uC9C4 \uC800\uC7A5","download","save-pic");async function F_(s){if(ol(s))try{await Dd(s)}catch{Lo("\uADF8\uB9BC\uC744 \uB9CC\uB4DC\uB294 \uB370 \uC2E4\uD328\uD588\uC5B4\uC694. \uB2E4\uC2DC \uB20C\uB7EC \uC8FC\uC138\uC694.")}}function O_(s){let t=s===7,e=go[s],n=t?8:s,i=t?"\uD658\uC0C1\uC758 \uC9DD\uAFCD!":Nn()?"\uC77C\uACF1 \uBCC4\uC744 \uB2E4 \uCC3E\uC558\uC5B4!":"\uBCC4\uC744 \uCC3E\uC558\uC5B4!",r=t?me("restart","\uD55C \uBC88 \uB354","retry","primary next"):Nn()?me("gift","\uC120\uBB3C \uC5F4\uAE30","gift","gold"):me("next","\uB2E4\uC74C \uC12C","arrow","primary next");Po=s,Ei("result",e.bg,"night",e.music),rn.innerHTML='<div class="dimmer"></div><div class="corner tl">'+le("home","\uCC98\uC74C\uC73C\uB85C","home")+"</div>"+Zi()+'<div class="souvenir"><h2 class="prize-title">'+Pe("star")+i+Pe("star")+'</h2><div class="snapshot"><button class="open-photo" data-action="photo-'+n+'" aria-label="\uC0AC\uC9C4 \uD06C\uAC8C \uBCF4\uAE30">'+Sn(hr(n),"",e.caption)+'</button><div class="snapshot-label">'+Sn(vs(n))+e.caption+N_(n)+'</div></div><div class="reward-actions">'+me("map","\uBAA8\uD5D8 \uC9C0\uB3C4","map","side")+(t?le("album","\uC0AC\uC9C4\uCCA9","book"):le("restart","\uC774 \uC12C \uB2E4\uC2DC \uD558\uAE30","retry"))+r+"</div></div>",qn.party(),Nt.say(t?"partners":Nn()?"allstars":"win"+(1+s%5),380)}var Yd="home";function B_(){Yd=Ve==="map"?"map":"home",Ei("album","sky","sky","dream");let t=(he.team?[0,1,2,3,4,5,6,8,7]:[0,1,2,3,4,5,6,7]).map(e=>{let n=e===7,i=ol(e),r=Hi[e].name,o=i?hr(e):n?"album":vs(e),a=i?"photo-"+e:n?Nn()?"gift":"locked":"level-"+e,c=i?r+" \uD06C\uAC8C \uBCF4\uAE30":n?"\uC77C\uACF1 \uBCC4\uC758 \uC120\uBB3C":r+" \uB180\uB7EC \uAC00\uAE30";return'<button class="mini-photo '+(n?"letter-mini ":"")+(i?"earned":"pending")+'" data-action="'+a+'" aria-label="'+c+'"><div class="mini-img">'+Sn(o)+(i?"":'<div class="photo-seal">'+Pe(n&&!Nn()?"lock":"play")+"</div>")+'</div><div class="mini-name">'+(i?Pe("star"):"")+r+"</div></button>"}).join("");rn.innerHTML='<div class="corner tl">'+le("back","\uB3CC\uC544\uAC00\uAE30","back")+le("studio","\uBCC4\uBE5B \uC0AC\uC9C4\uAD00","camera","camera-link")+"</div>"+Zi()+'<h2 class="page-title">\uC6B0\uB9AC \uC0AC\uC9C4\uCCA9</h2><div class="album-grid'+(he.team?" nine":"")+'">'+t+'</div><div class="corner bl">'+Kd()+'</div><div class="corner br">'+me("map","\uBAA8\uD5D8 \uC9C0\uB3C4","map","side")+'</div><p class="album-tip">'+(Nn()?"\uC0AC\uC9C4\uC744 \uB204\uB974\uBA74 \uD06C\uAC8C \uBCFC \uC218 \uC788\uC5B4!":"\uC12C\uC5D0\uC11C \uBCC4\uC744 \uCC3E\uC73C\uBA74 \uC0AC\uC9C4\uC774 \uC0DD\uACA8!")+"</p>"}function k_(s){if(s===7){Zd();return}if(!ol(s))return;We="photo",rn.setAttribute("inert","");let t=[0,1,2,3,4,5,6,8].filter(ol),e=t.indexOf(s),n=t.length,i=t[(e+n-1)%n],r=t[(e+1)%n];Ti.innerHTML='<div class="viewer" role="dialog" aria-modal="true" aria-label="'+Hi[s].caption+'"><div class="corner tl">'+le("close","\uC0AC\uC9C4 \uB2EB\uAE30","x")+'</div><div class="corner tr">'+me("save-"+s,"\uC0AC\uC9C4 \uC800\uC7A5","download","side")+'</div><div class="big-photo">'+Sn(hr(s),"",Hi[s].caption)+'</div><div class="photo-nav">'+(n>1?le("photo-"+i,"\uC774\uC804 \uC0AC\uC9C4","back"):"")+"<span>"+Hi[s].caption+"</span>"+(n>1?le("photo-"+r,"\uB2E4\uC74C \uC0AC\uC9C4","arrow"):"")+"</div></div>",Ti.querySelector("[data-action=close]").focus({preventScroll:!0,focusVisible:!1})}function z_(){if(!Nn()){gr();return}Ei("gift","night","night","dream"),rn.innerHTML='<div class="corner tl">'+le("map","\uBAA8\uD5D8 \uC9C0\uB3C4","map")+"</div>"+Zi()+'<h2 class="page-title gift-title">\uB458\uB9CC\uC758 \uC120\uBB3C</h2><div class="gift-open">'+me("open","\uC5F4\uC5B4 \uBCFC\uAE4C?","gift","primary")+"</div>",re=new Jc({stage:Yi,fx:Fn,party:qn,next:Zd}),Nt.effect("twinkle")}function Zd(){if(!Nn())return;he.read=!0,_o(he),Ei("letter","night","night","dream"),rn.innerHTML='<div class="corner tl">'+le("home","\uCC98\uC74C\uC73C\uB85C","home")+le("album","\uC0AC\uC9C4\uCCA9","book")+"</div>"+Zi()+'<div class="letter-stage"><article class="letter-card"><div class="letter-picture">'+Sn("memory8","","\uAC74\uD638\uC640 \uB2E4\uC2AC\uC774\uC640 \uAC00\uC9C0\uCF69")+'</div><div class="lines"><div class="seven">'+Pe("star").repeat(7)+"</div><h2>"+Ms[0]+"</h2><p>"+Ms.slice(1).join("<br>")+'</p><div class="signature">'+Sn("bean")+'</div></div></article><div class="letter-menu">'+me("map","\uBAA8\uD5D8 \uC9C0\uB3C4","map","side")+me("save-7","\uD3B8\uC9C0 \uC800\uC7A5","download","side")+me("draw","\uADF8\uB9BC \uB9C8\uBC95","wand","side gold")+"</div></div>",Nt.say("letter",550),qn.party();let s=0;ou=()=>{!Ae&&al>s&&(s=al+1.8+Math.random()*1.17,Fn.firework(innerWidth*(Math.random()>.5?.135:.866),innerHeight*(.11+Math.random()*.48)))}}function Jd(){Ei("studio","garden","sky","picnic"),re=new Kc({stage:Yi,ui:rn,fx:Fn,party:qn,change:(s,t)=>{au(s),Fn.ambient=t},topRight:Zi,notice:Lo})}function V_(){if(!he.read)return gr();Ei("draw","night","night","dream"),re=new jc({stage:Yi,fx:Fn,party:qn,pressed:Es,ui:rn,topRight:Zi,notice:Lo})}Yi.addEventListener("pointerdown",s=>{if(Ve==="letter"&&!We){Fn.firework(s.clientX,s.clientY),Nt.effect("twinkle",.5);return}We||!re||s.button>0||performance.now()-su<135||(s.preventDefault(),document.activeElement?.blur?.(),Yi.setPointerCapture?.(s.pointerId),re.down(lu(s)))});Yi.addEventListener("pointermove",s=>{We||re?.move(lu(s))});for(let s of["pointerup","pointercancel","lostpointercapture"])Yi.addEventListener(s,t=>{if(Ve==="studio"&&s!=="pointerup"){re?.drag?.id===t.pointerId&&re.release();return}re?.up(lu(t))});var H_=new Set(["Space","ArrowRight","ArrowLeft","ArrowUp","ArrowDown","KeyW","KeyA","KeyS","KeyD","Enter"]);window.addEventListener("keydown",s=>{if(s.ctrlKey||s.metaKey||s.altKey)return;let t=s.code;if(t==="Escape"||t==="KeyP"){s.repeat||(We?uu():Ve==="studio"&&re?.printing?re.command("retake"):Ve==="play"?hu():(Ve==="story"||t==="Escape"&&Ve!=="home")&&xr());return}if(We==="tickets"&&["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(t)){s.preventDefault();let e=Array.from(Ti.querySelectorAll(".pass-card")),n=e.indexOf(document.activeElement);e[(n+(["ArrowLeft","ArrowUp"].includes(t)?2:1))%3].focus();return}if(We==="photo"&&(t==="ArrowLeft"||t==="ArrowRight")){Ti.querySelector("[aria-label="+JSON.stringify(t==="ArrowLeft"?"\uC774\uC804 \uC0AC\uC9C4":"\uB2E4\uC74C \uC0AC\uC9C4")+"]")?.click();return}!H_.has(t)&&!(t==="KeyL"&&re?.level===7)||s.target.closest("button")&&(t==="Enter"||t==="Space")||We||(s.preventDefault(),Nt.unlock(),re?(document.activeElement?.tagName==="BUTTON"&&document.activeElement.blur(),Es.add(t),re.key(t,s.repeat)):!s.repeat&&(t==="Space"||t==="Enter")&&(Ve==="home"?ru("start"):Ve==="map"?Ts(Math.max(0,he.won.indexOf(!1))):Ve==="result"&&ru(Po===7?"restart":Nn()?"gift":"next")))});window.addEventListener("keyup",s=>Es.delete(s.code));function gr(){Ei("map","sky","sky","flight");let s=ei.map(({name:e},n)=>'<button class="isle i'+n+(he.won[n]?" solved":"")+'" data-action="level-'+n+'" aria-label="'+(n+1)+" "+e+(he.won[n]?" \uC644\uB8CC":"")+'"><div class="isle-core">'+Sn("isle"+(n+1))+'<div class="isle-tag"><b>'+(he.won[n]?Pe("star"):n+1)+"</b>"+e+"</div></div></button>").join("");rn.innerHTML='<div class="corner tl">'+le("home","\uCC98\uC74C\uC73C\uB85C","home")+le("story","\uCC98\uC74C \uC774\uC57C\uAE30 \uB2E4\uC2DC \uBCF4\uAE30","story")+"</div>"+Zi()+'<h2 class="page-title">\uBAA8\uD5D8 \uC9C0\uB3C4</h2><div class="map-field" id="map-field"><svg id="trail" preserveAspectRatio="none" aria-hidden="true"></svg>'+s+'</div><div class="corner bl">'+Kd()+'</div><div class="corner br map-actions'+(Nn()?" extra":"")+'">'+me("team","\uB458\uC774 \uB180\uAE30","friends","side blue")+(he.read?me("draw","\uADF8\uB9BC \uB9C8\uBC95","wand","side gold"):Nn()?me("gift","\uBCC4\uBE5B \uC120\uBB3C","gift","side gold"):"")+me("album","\uC0AC\uC9C4\uCCA9","book","side")+"</div>";let t=he.won.indexOf(!1);t>=0&&rn.querySelector(".i"+t).classList.add("guide"),ll=Vd,Vd(),Nt.say("choose",300)}function Kd(){return'<div class="chip star-count" aria-label="\uCC3E\uC740 \uBCC4 '+Ro()+'\uAC1C">'+Pe("star")+"<span>"+Ro()+" <small>/ 7</small></span></div>"}function Vd(){let t=[...wn("map-field").querySelectorAll(".isle")].map(i=>[i.offsetLeft,i.offsetTop]),e=wn("trail"),n="M "+t[0].join(" ");for(let i=1;i<t.length;i++){let[r,o]=t[i-1],[a,c]=t[i],l=(r+a)/2,h=(o+c)/2;C_()?n+=" C "+r+" "+h+", "+a+" "+h+", "+a+" "+c:n+=" C "+l+" "+o+", "+l+" "+c+", "+a+" "+c}e.innerHTML='<path d="'+n+'" class="shadow-trail"/><path d="'+n+'"/>'}wn("game").style.setProperty("--pass-together",'url("'+ASSETS.portrait+'")');wn("game").style.setProperty("--pass-hero",'url("'+ASSETS.cover+'")');new URLSearchParams(location.search).get("studio")==="1"?Jd():xr();requestAnimationFrame(Xd);})();
