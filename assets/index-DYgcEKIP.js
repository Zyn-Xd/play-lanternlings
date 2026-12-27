import{t as e}from"./rolldown-runtime-P3Pd_6ND.js";import"./modulepreload-polyfill-BnyTyFZV.js";import{$ as u,$r as d,$t as A,A as i,An as a,Ar as o,At as s,B as c,Bn as l,Br as t,Bt as n,C as f,Cn as p,Cr as m,Ct as h,D as g,Dn as _,Dt as v,E as y,En as b,Et as x,F as S,Ft as C,G as w,Gr as T,Gt as ee,H as E,Hr as D,Ht as te,I as O,In as k,Ir as r,It as ne,J as j,Jr as re,Jt as ie,K as ae,Kr as oe,Kt as se,L as ce,Lr as le,Lt as ue,M as de,Mn as fe,Mr as pe,Mt as me,N as he,Nn as ge,Nr as M,Nt as _e,O as ve,On as ye,Ot as be,P as xe,Pn as Se,Pr as Ce,Pt as we,Q as Te,Qr as Ee,Qt as et,R as tt,Rr as nt,Rt as rt,S as it,Sn as at,Sr as ot,St as st,T as N,Tn as ct,Tr as lt,Tt as P,U as ut,Ur as F,Ut as dt,V as I,Vn as ft,Vr as pt,Vt as mt,W as ht,Wr as gt,Wt as _t,X as vt,Xr as la,Xt as bt,Y as xt,Z as St,Zr as Ct,Zt as na,_ as Tt,_i as Et,_n as L,_r,_t as tn,a as nn,ai as rn,an,at as on,b as sn,bn as cn,br as ln,c as un,ci as dn,cn as fn,ct as R,d as pn,di as mn,dn as hn,dt as gn,ei as _n,en as vn,et as yn,f as bn,fi as xn,fn as Sn,ft as Cn,g as wn,gi,gn as En,gt as er,h as tr,hi,hn as rr,ii,in as ar,it as or,j as sr,jn as cr,jr as lr,jt as ur,k as dr,kn as fr,kt as pr,l as mr,li,ln as gr,lt as en,m as wi,mi,mn as br,mt as xr,n as Sr,ni,nn as ta,nt as Tr,o as Er,oi,on as ti,ot as Cr,p as yi,pi,pn as ai,pt as ei,q as ir,qt as ci,r as hr,ri,rt as di,s as fi,si,sn as ca,st as nr,t as Tn,ti as z,tn as _i,tt as B,u as vi,ui,un as bi,ut as xi,v as Si,vn as Ci,vr,vt as Ti,w as Ei,wn as ea,wr,wt,x as ra,xn as ia,xt as aa,y as oa,yn as sa,yr,yt,z as ua,zr as da,zt as fa}from"./people-DPp_WoF9.js";import{t as pa}from"./preload-helper-Tajvzt7p.js";var ma=Math.PI,ha=(e,t,n)=>Math.max(t,Math.min(n,e)),ga=e=>Math.atan2(Math.sin(e),Math.cos(e)),_a=class{constructor(e,t){this.yaw=this.toYaw=this.pitch=this.toPitch=0;let n=null,r=0,i=0,a=new Set,o=()=>{n=null,e.classList.remove(`turning`)};e.addEventListener(`contextmenu`,e=>e.preventDefault()),e.addEventListener(`pointerdown`,s=>{if(s.pointerType===`touch`&&(a.add(s.pointerId),a.size>1))return o();if(t()&&n===null){n=s.pointerId,r=s.clientX,i=s.clientY,s.button===1&&s.preventDefault();try{e.setPointerCapture(n)}catch{}e.classList.add(`turning`)}}),e.addEventListener(`pointermove`,e=>{if(e.pointerId!==n)return;if(!t())return o();let a=e.pointerType===`touch`?.0075:.0055;this.turn((r-e.clientX)*a,(e.clientY-i)*a*.7),r=e.clientX,i=e.clientY});for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(t,e=>{t!==`lostpointercapture`&&a.delete(e.pointerId),e.pointerId===n&&o()});addEventListener(`blur`,()=>{a.clear(),o()})}turn(e,t){this.toYaw+=e,this.toPitch=ha(this.toPitch+t,-.5,.55)}reset(){this.yaw=ga(this.yaw),this.toYaw=this.toPitch=0}update(e){let t=Math.min(1,e*16);this.yaw+=(this.toYaw-this.yaw)*t,this.pitch+=(this.toPitch-this.pitch)*t}steer(e,t,n=this.yaw){let r=Math.cos(n),i=Math.sin(n);return{x:e*r+t*i,z:t*r-e*i}}place(e,t,n,r,{ahead:i=1.7,eye:a=.9,side:o=0,blocked:s}={}){let c=Math.hypot(n,r),l=ha(Math.atan2(r,n)+this.pitch,.2,1.4),u=Math.sin(this.yaw),d=Math.cos(this.yaw),f=c;if(s){for(let e=1;e<=c;e+=.4)if(s(t.x+u*Math.cos(l)*e,Math.sin(l)*e,t.z+d*Math.cos(l)*e)){f=Math.max(2.6,e-.7);break}}this.far=f<(this.far??f)?f:(this.far??f)+Math.min(f-(this.far??f),.25),o*=Math.min(1,this.far/c)**2,c=Math.min(c,this.far);let p=Math.cos(l)*c;e.position.set(t.x+u*p+o*d,Math.sin(l)*c,t.z+d*p),e.lookAt(t.x-u*i,a,t.z-d*i),e.updateMatrixWorld()}get indoors(){return{yaw:Math.sin(ha(ga(this.yaw)/1.3,-ma/2,ma/2))*.75,pitch:ha(this.pitch,-.35,.4)}}};function va(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ya(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var ba={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},xa=class extends ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new s(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new tn(5,5,5),i=new M({name:`CubemapFromEquirect`,uniforms:oi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new L(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=gr),new be(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Sa=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new be(1,10,null),this._boxMesh=new L(new tn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ea(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ta(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ea(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ta(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ca(e,t,n){return new xa(e,{minFilter:bi,generateMipmaps:t,type:na,colorSpace:Sn,depthBuffer:n})}function wa(e,t,n){return new M({name:e,uniforms:t,vertexShader:ba.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Ta(e){return wa(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function Ea(e){return wa(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var eo=256,to=256,no=512,ro=class{constructor(e){this._cubeMapGenerator=new Sa(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ui(6/i),16),eo),o=Math.min(2*a,to),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ca(a,!1,!1),n.texture.minFilter=gr);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=wa(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ui(n),to),no);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ca(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},V={common:{diffuse:{value:new P(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new rr},alphaMap:{value:null},alphaMapTransform:{value:new rr},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rr}},envmap:{envMap:{value:null},envMapRotation:{value:new rr},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rr}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rr}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rr},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rr},normalScale:{value:new _n(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rr},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rr}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rr}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rr}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new P(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new P(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rr},alphaTest:{value:0},uvTransform:{value:new rr}},sprite:{diffuse:{value:new P(0xffffff)},opacity:{value:1},center:{value:new _n(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rr},alphaMap:{value:null},alphaMapTransform:{value:new rr},alphaTest:{value:0}}},io={basic:{uniforms:mi([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.fog]),vertexShader:ba.meshbasic_vert,fragmentShader:ba.meshbasic_frag},lambert:{uniforms:mi([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new P(0)},envMapIntensity:{value:1}}]),vertexShader:ba.meshlambert_vert,fragmentShader:ba.meshlambert_frag},phong:{uniforms:mi([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new P(0)},specular:{value:new P(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ba.meshphong_vert,fragmentShader:ba.meshphong_frag},standard:{uniforms:mi([V.common,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.roughnessmap,V.metalnessmap,V.fog,V.lights,{emissive:{value:new P(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ba.meshphysical_vert,fragmentShader:ba.meshphysical_frag},toon:{uniforms:mi([V.common,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.gradientmap,V.fog,V.lights,{emissive:{value:new P(0)}}]),vertexShader:ba.meshtoon_vert,fragmentShader:ba.meshtoon_frag},matcap:{uniforms:mi([V.common,V.bumpmap,V.normalmap,V.displacementmap,V.fog,{matcap:{value:null}}]),vertexShader:ba.meshmatcap_vert,fragmentShader:ba.meshmatcap_frag},points:{uniforms:mi([V.points,V.fog]),vertexShader:ba.points_vert,fragmentShader:ba.points_frag},dashed:{uniforms:mi([V.common,V.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ba.linedashed_vert,fragmentShader:ba.linedashed_frag},depth:{uniforms:mi([V.common,V.displacementmap]),vertexShader:ba.depth_vert,fragmentShader:ba.depth_frag},normal:{uniforms:mi([V.common,V.bumpmap,V.normalmap,V.displacementmap,{opacity:{value:1}}]),vertexShader:ba.meshnormal_vert,fragmentShader:ba.meshnormal_frag},sprite:{uniforms:mi([V.sprite,V.fog]),vertexShader:ba.sprite_vert,fragmentShader:ba.sprite_frag},background:{uniforms:{uvTransform:{value:new rr},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ba.background_vert,fragmentShader:ba.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rr}},vertexShader:ba.backgroundCube_vert,fragmentShader:ba.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ba.cube_vert,fragmentShader:ba.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ba.equirect_vert,fragmentShader:ba.equirect_frag},distance:{uniforms:mi([V.common,V.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ba.distance_vert,fragmentShader:ba.distance_frag},shadow:{uniforms:mi([V.lights,V.fog,{color:{value:new P(0)},opacity:{value:1}}]),vertexShader:ba.shadow_vert,fragmentShader:ba.shadow_frag}};io.physical={uniforms:mi([io.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rr},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rr},clearcoatNormalScale:{value:new _n(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rr},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rr},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rr},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rr},sheen:{value:0},sheenColor:{value:new P(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rr},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rr},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rr},transmissionSamplerSize:{value:new _n},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rr},attenuationDistance:{value:0},attenuationColor:{value:new P(0)},specularColor:{value:new P(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rr},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rr},anisotropyVector:{value:new _n},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rr}}]),vertexShader:ba.meshphysical_vert,fragmentShader:ba.meshphysical_frag};var ao={r:0,b:0,g:0},oo=new En,so=new rr;so.set(-1,0,0,0,1,0,0,0,1);function co(e,t,n,r,i,a){let o=new P(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new ro(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(ao,xn(e)),n.buffers.color.setClear(ao.r,ao.g,ao.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new L(new tn(1,1,1),new M({name:`BackgroundCubeMaterial`,uniforms:oi(io.backgroundCube.uniforms),vertexShader:io.backgroundCube.vertexShader,fragmentShader:io.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(oo.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(so),l.material.toneMapped=x.getTransfer(i.colorSpace)!==lr,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new L(new cr(2,2),new M({name:`BackgroundMaterial`,uniforms:oi(io.background.uniforms),vertexShader:io.background.vertexShader,fragmentShader:io.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=x.getTransfer(i.colorSpace)!==lr,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function lo(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function uo(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function fo(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(gi(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&gi(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&gi(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function po(e){let t=this,n=null,r=0,i=!1,o=!1,s=new a,c=new rr,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(a,s,c){let d=a.clippingPlanes,f=a.clipIntersection,p=a.clipShadows,m=e.get(a);if(!i||d===null||d.length===0||o&&!p)o?u(null):(l.value!==n&&(l.value=n,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=o?0:r,t=e*4,i=m.clippingState||null;l.value=i,i=u(d,s,t,c);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function u(e,n,r,i){let a=e===null?0:e.length,o=null;if(a!==0){if(o=l.value,i!==!0||o===null){let t=r+a*4,i=n.matrixWorldInverse;c.getNormalMatrix(i),(o===null||o.length<t)&&(o=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)s.copy(e[t]).applyMatrix4(i,c),s.normal.toArray(o,n),o[n+3]=s.constant}l.value=o,l.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,o}}var mo=256,ho=3,go=20,_o=256,vo=16,yo=3,bo=new z,xo=new P,So=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Sa(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=bo}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(xo));let h=new be(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(mo,ui(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?mo:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ca(e,!1,!1),n=Math.log2(e)-ho;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ca(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=wa(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_o}u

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
	`),this._integrationMaterial=wa(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vo}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/vo);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-yo)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(_o*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=wa(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${go}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function Co(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new So(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new So(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new xa(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function wo(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Et(`WebGLRenderer: `+e+` extension not supported.`),t}}}function To(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?gt:F)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Eo(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function es(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:li(`WebGLInfo: Unknown draw mode:`,r)}}}}function ts(e,t,n){let r=new WeakMap,i=new ni;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new _e(h,p,m,u);g.type=ee,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new _n(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function ns(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var rs={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function is(e,t,n,r,i,a){let o=new ii(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new yt;u.setAttribute(`position`,new _t([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new _t([0,2,0,0,2,0],2));let d=new yr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new L(u,d),p=new ye(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,S=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ii(t,n,{type:na,depthBuffer:!1,stencilBuffer:!1}),c=new ii(t,n,{type:na,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ue(t,n),a===!0&&(l.format=ne,l.type=re)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-S)/1e3;S=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},x.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=rs[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var as=new t,os=new ue(1,1),ss=new pr(1),cs=new _e,ls=new me,us=new s,ds=[],fs=[],ps=new Float32Array(16),ms=new Float32Array(9),hs=new Float32Array(4);function gs(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ds[i];if(a===void 0&&(a=new Float32Array(i),ds[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function _s(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function vs(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ys(e,t){let n=fs[t];n===void 0&&(n=new Int32Array(t),fs[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function bs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function xs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_s(n,t))return;e.uniform2fv(this.addr,t),vs(n,t)}}function Ss(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(_s(n,t))return;e.uniform3fv(this.addr,t),vs(n,t)}}function Cs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_s(n,t))return;e.uniform4fv(this.addr,t),vs(n,t)}}function ws(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_s(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),vs(n,t)}else{if(_s(n,r))return;hs.set(r),e.uniformMatrix2fv(this.addr,!1,hs),vs(n,r)}}function Ts(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_s(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),vs(n,t)}else{if(_s(n,r))return;ms.set(r),e.uniformMatrix3fv(this.addr,!1,ms),vs(n,r)}}function Es(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_s(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),vs(n,t)}else{if(_s(n,r))return;ps.set(r),e.uniformMatrix4fv(this.addr,!1,ps),vs(n,r)}}function ec(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function tc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_s(n,t))return;e.uniform2iv(this.addr,t),vs(n,t)}}function nc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_s(n,t))return;e.uniform3iv(this.addr,t),vs(n,t)}}function rc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_s(n,t))return;e.uniform4iv(this.addr,t),vs(n,t)}}function ic(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ac(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_s(n,t))return;e.uniform2uiv(this.addr,t),vs(n,t)}}function oc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_s(n,t))return;e.uniform3uiv(this.addr,t),vs(n,t)}}function sc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_s(n,t))return;e.uniform4uiv(this.addr,t),vs(n,t)}}function cc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function lc(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?cc(os):as,n.setTexture2D(t||a,i)}function uc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ls,i)}function dc(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?cc(ss):us,n.setTextureCube(t||a,i)}function fc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||cs,i)}function pc(e,t){e.uniform1fv(this.addr,t)}function mc(e,t){let n=gs(t,this.size,2);e.uniform2fv(this.addr,n)}function hc(e,t){let n=gs(t,this.size,3);e.uniform3fv(this.addr,n)}function gc(e,t){let n=gs(t,this.size,4);e.uniform4fv(this.addr,n)}function _c(e,t){let n=gs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function vc(e,t){let n=gs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function yc(e,t){let n=gs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function bc(e,t){e.uniform1iv(this.addr,t)}function xc(e,t){e.uniform2iv(this.addr,t)}function Sc(e,t){e.uniform3iv(this.addr,t)}function Cc(e,t){e.uniform4iv(this.addr,t)}function wc(e,t){e.uniform1uiv(this.addr,t)}function Tc(e,t){e.uniform2uiv(this.addr,t)}function Ec(e,t){e.uniform3uiv(this.addr,t)}function el(e,t){e.uniform4uiv(this.addr,t)}function tl(e,t,n){let r=this.cache,i=t.length,a=ys(n,i),o;_s(r,a)||(e.uniform1iv(this.addr,a),vs(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?cc(os):as;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function nl(e,t,n){let r=this.cache,i=t.length,a=ys(n,i);_s(r,a)||(e.uniform1iv(this.addr,a),vs(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ls,a[e])}function rl(e,t,n){let r=this.cache,i=t.length,a=ys(n,i),o;_s(r,a)||(e.uniform1iv(this.addr,a),vs(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?cc(ss):us;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function il(e,t,n){let r=this.cache,i=t.length,a=ys(n,i);_s(r,a)||(e.uniform1iv(this.addr,a),vs(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||cs,a[e])}var al=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return bs;case 35664:return xs;case 35665:return Ss;case 35666:return Cs;case 35674:return ws;case 35675:return Ts;case 35676:return Es;case 5124:case 35670:return ec;case 35667:case 35671:return tc;case 35668:case 35672:return nc;case 35669:case 35673:return rc;case 5125:return ic;case 36294:return ac;case 36295:return oc;case 36296:return sc;case 35678:case 36198:case 36298:case 36306:case 35682:return lc;case 35679:case 36299:case 36307:return uc;case 35680:case 36300:case 36308:case 36293:return dc;case 36289:case 36303:case 36311:case 36292:return fc}}(t.type)}},ol=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return pc;case 35664:return mc;case 35665:return hc;case 35666:return gc;case 35674:return _c;case 35675:return vc;case 35676:return yc;case 5124:case 35670:return bc;case 35667:case 35671:return xc;case 35668:case 35672:return Sc;case 35669:case 35673:return Cc;case 5125:return wc;case 36294:return Tc;case 36295:return Ec;case 36296:return el;case 35678:case 36198:case 36298:case 36306:case 35682:return tl;case 35679:case 36299:case 36307:return nl;case 35680:case 36300:case 36308:case 36293:return rl;case 36289:case 36303:case 36311:case 36292:return il}}(t.type)}},sl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},cl=/(\w+)(\])?(\[|\.)?/g;function ll(e,t){e.seq.push(t),e.map[t.id]=t}function ul(e,t,n){let r=e.name,i=r.length;for(cl.lastIndex=0;;){let a=cl.exec(r),o=cl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ll(n,l===void 0?new al(s,e,t):new ol(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new sl(s),ll(n,e)),n=e}}}var dl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ul(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function fl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var pl=37297,ml=0,hl=new rr;function gl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var _l={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},vl=new z;function yl(e){return e!==``}function bl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sl=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cl(e){return e.replace(Sl,wl)}function wl(e,t){let n=ba[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Cl(n)}var Tl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function El(e){return e.replace(Tl,eu)}function eu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function tu(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var nu={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},ru={302:`ENVMAP_MODE_REFRACTION`},iu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function au(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return nu[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:ru[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:iu[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(yl).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(yl).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(yl).join(`
`)).length>0&&(g+=`
`)):(h=[tu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(yl).join(`
`),g=[tu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:ba.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=_l[t];return n===void 0?(gi(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,ba.colorspace_pars_fragment,function(e,t){let n=function(e){x._getMatrix(hl,x.workingColorSpace,e);let t=`mat3( ${hl.elements.map(e=>e.toFixed(4))} )`;switch(x.getTransfer(e)){case ai:return[t,`LinearTransferOETF`];case lr:return[t,`sRGBTransferOETF`];default:return gi(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(x.getLuminanceCoefficients(vl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${vl.x.toFixed(4)}, ${vl.y.toFixed(4)}, ${vl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(yl).join(`
`)),o=Cl(o),o=bl(o,n),o=xl(o,n),s=Cl(s),s=bl(s,n),s=xl(s,n),o=El(o),s=El(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=fl(i,i.VERTEX_SHADER,v),S=fl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,S);else{let e=gl(i,b,`vertex`),n=gl(i,S,`fragment`);li(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):gi(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(S),w=new dl(i,m),T=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let ee=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return ee===!1&&(ee=i.getProgramParameter(m,pl)),ee},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ml++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=S,this}var ou=0,su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new cu(e),t.set(e,n)),n}},cu=class{constructor(e){this.id=ou++,this.code=e,this.usedTimes=0}};function lu(e,t,n,r,i,a){let o=new an,s=new su,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||y,b),C=f[i.type],w=r.precision;i.precision!==null&&(w=r.getMaxPrecision(i.precision))!==i.precision&&gi(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,w,`instead.`);let T=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,ee=T===void 0?0:T.length,E=0,D,te,O,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),C){let e=io[C];D=e.vertexShader,te=e.fragmentShader}else{D=i.vertexShader,te=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,re=m.isBatchedMesh===!0,ie=!!i.map,ae=!!i.matcap,oe=!!S,se=oe&&S.isPMREMTexture===!0,ce=!!i.aoMap,le=!!i.lightMap,ue=!!i.bumpMap&&i.wireframe===!1,de=!!i.normalMap,fe=!!i.displacementMap,pe=!!i.emissiveMap,me=!!i.metalnessMap,he=!!i.roughnessMap,ge=i.anisotropy>0,M=i.clearcoat>0,_e=i.diffuseRoughness>0,ve=i.dispersion>0,ye=i.retroreflectivity>0,be=i.iridescence>0,xe=i.sheen>0,Se=i.transmission>0,Ce=ge&&!!i.anisotropyMap,we=M&&!!i.clearcoatMap,Te=M&&!!i.clearcoatNormalMap,Ee=M&&!!i.clearcoatRoughnessMap,et=_e&&!!i.diffuseRoughnessMap,tt=be&&!!i.iridescenceMap,nt=be&&!!i.iridescenceThicknessMap,rt=xe&&!!i.sheenColorMap,it=xe&&!!i.sheenRoughnessMap,at=!!i.specularMap,ot=!!i.specularColorMap,st=!!i.specularIntensityMap,N=Se&&!!i.transmissionMap,ct=Se&&!!i.thicknessMap,lt=!!i.gradientMap,P=!!i.alphaMap,ut=i.alphaTest>0,F=!!i.alphaHash,dt=!!i.extensions,I=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(I=e.toneMapping);let ft=se?S.isCompressedCubeTexture?S.image[0].mipmaps:S.mipmaps:null,pt={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:te,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:w,batching:re,batchingColor:re&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:x.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ie,matcap:ae,envMap:oe,envMapMode:oe&&S.mapping,envMapPMREM:se,envMapMaxLod:se?ft.length-1:null,envMapSize:se?ft[0].width:null,aoMap:ce,lightMap:le,bumpMap:ue,normalMap:de,displacementMap:fe,emissiveMap:pe,normalMapObjectSpace:de&&i.normalMapType===1,normalMapTangentSpace:de&&i.normalMapType===0,packedNormalMap:de&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:me,roughnessMap:he,anisotropy:ge,anisotropyMap:Ce,clearcoat:M,clearcoatMap:we,clearcoatNormalMap:Te,clearcoatRoughnessMap:Ee,diffuseRoughness:_e,diffuseRoughnessMap:et,dispersion:ve,retroreflection:ye,iridescence:be,iridescenceMap:tt,iridescenceThicknessMap:nt,sheen:xe,sheenColorMap:rt,sheenRoughnessMap:it,specularMap:at,specularColorMap:ot,specularIntensityMap:st,transmission:Se,transmissionMap:N,thicknessMap:ct,gradientMap:lt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:P,alphaTest:ut,alphaHash:F,combine:i.combine,mapUv:ie&&p(i.map.channel),aoMapUv:ce&&p(i.aoMap.channel),lightMapUv:le&&p(i.lightMap.channel),bumpMapUv:ue&&p(i.bumpMap.channel),normalMapUv:de&&p(i.normalMap.channel),displacementMapUv:fe&&p(i.displacementMap.channel),emissiveMapUv:pe&&p(i.emissiveMap.channel),metalnessMapUv:me&&p(i.metalnessMap.channel),roughnessMapUv:he&&p(i.roughnessMap.channel),anisotropyMapUv:Ce&&p(i.anisotropyMap.channel),clearcoatMapUv:we&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Te&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:it&&p(i.sheenRoughnessMap.channel),specularMapUv:at&&p(i.specularMap.channel),specularColorMapUv:ot&&p(i.specularColorMap.channel),specularIntensityMapUv:st&&p(i.specularIntensityMap.channel),transmissionMapUv:N&&p(i.transmissionMap.channel),thicknessMapUv:ct&&p(i.thicknessMap.channel),alphaMapUv:P&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(de||ge),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ie||P),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&de===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:I,decodeVideoTexture:ie&&i.map.isVideoTexture===!0&&x.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:pe&&i.emissiveMap.isVideoTexture===!0&&x.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||re)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=io[t];n=T.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new au(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function uu(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function du(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function fu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function pu(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||du),r.length>1&&r.sort(t||fu),i.length>1&&i.sort(t||fu)}}}function mu(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new pu,e.set(t,[i])):n>=r.length?(i=new pu,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function hu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new P};break;case`SpotLight`:n={position:new z,direction:new z,color:new P,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new P,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new P,groundColor:new P};break;case`RectAreaLight`:n={color:new P,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}var gu=0;function _u(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function vu(e){let t=new hu,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _n};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _n,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new z,a=new En,o=new En;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(_u);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=V.LTC_FLOAT_1,r.rectAreaLTC2=V.LTC_FLOAT_2):(r.rectAreaLTC1=V.LTC_HALF_1,r.rectAreaLTC2=V.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=gu++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function yu(e){let t=new vu(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function bu(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new yu(e),t.set(n,[a])):r>=i.length?(a=new yu(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var xu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Su=`uniform sampler2D shadow_pass;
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
}`,Cu=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],wu=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Tu=new En,Eu=new z,ed=new z;function td(e,t,n){let r=new ci,i=new _n,a=new _n,o=new ni,s=new sa,c=new cn,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new M({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _n},radius:{value:4}},vertexShader:xu,fragmentShader:Su}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new yt;m.setAttribute(`position`,new Ti(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new L(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(gi(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){gi(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){gi(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ii(i.x,i.y,{format:_r,type:na,minFilter:gr,magFilter:gr,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new ue(i.x,i.y,ee),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=C,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ea,d.map.depthTexture.magFilter=ea}else l.isPointLight?(d.map=new xa(i.x),d.map.depthTexture=new pr(i.x,la)):(d.map=new ii(i.x,i.y),d.map.depthTexture=new ue(i.x,i.y,la)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=C,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=gr,d.map.depthTexture.magFilter=gr):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ea,d.map.depthTexture.magFilter=ea);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Eu.setFromMatrixPosition(l.matrixWorld),e.position.copy(Eu),ed.copy(e.position),ed.add(Cu[t]),e.up.copy(wu[t]),e.lookAt(ed),e.updateMatrixWorld(),n.makeTranslation(-Eu.x,-Eu.y,-Eu.z),Tu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Tu,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ii(i.x,i.y,{format:_r,type:na}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function nd(e,t){let n=new function(){let t=!1,n=new ni,r=null,i=new ni(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=wr[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new P(0,0,0),S=0,C=!1,w=null,T=null,ee=null,E=null,D=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,k=0,A=e.getParameter(e.VERSION);A.indexOf(`WebGL`)===-1?A.indexOf(`OpenGL ES`)!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),O=k>=2):(k=parseFloat(/^WebGL (\d)/.exec(A)[1]),O=k>=1);let ne=null,j={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new ni().fromArray(re),oe=new ni().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),le(e.DEPTH_TEST),r.setFunc(3),me(!1),he(1),le(e.CULL_FACE),pe(0);function le(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ue(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ue(e.BLEND),p=!1);else if(p===!1&&(le(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:li(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:li(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:li(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:li(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(de[n],de[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function me(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function he(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ge(t,n,i){t?(le(e.POLYGON_OFFSET_FILL),(E!==n||D!==i)&&(E=n,D=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ue(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:le,disable:ue,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:pe,setMaterial:function(t,a){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let o=t.side===1;a&&(o=!o),me(o),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:me,setCullFace:he,setLineWidth:function(t){t!==ee&&(O&&e.lineWidth(t),ee=t)},setPolygonOffset:ge,setScissorTest:function(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+te-1),ne!==t&&(e.activeTexture(t),ne=t)},bindTexture:function(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+te-1:ne);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){li(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){li(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){li(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){li(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){li(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){li(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){li(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){li(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){li(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){li(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},ne=null,j={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new P(0,0,0),S=0,C=!1,w=null,T=null,ee=null,E=null,D=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function rd(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _n,u=new WeakMap,d=new Set,f,h=new WeakMap,g=new Set,_=new FinalizationRegistry(e=>g.delete(e)),v=!1;try{v=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function y(e,t){return v?new OffscreenCanvas(e,t):dn(`canvas`)}function S(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=y(n,a));let o=t?y(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),gi(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&gi(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function C(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function w(t){e.generateMipmap(t)}function T(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function ee(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];gi(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||gi(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ai:x.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function E(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,gi(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function D(e,t){return C(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,g.add(t),_.register(e,t,t)}function O(e){let t=r.get(e).__ref;t!==void 0&&(g.delete(t),_.unregister(t))}function k(e){j(e.target)}function A(e){re(e.target)}function j(e){e.removeEventListener(`dispose`,k),O(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=h.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ie(e),Object.keys(i).length===0&&h.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function re(t){t.removeEventListener(`dispose`,A),O(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&j(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ie(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=h.get(i);delete a[n.__cacheKey],o.memory.textures--}let ae=0;function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)gi(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)gi(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function se(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=fe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=x.getPrimaries(x.workingColorSpace),r=o.colorSpace===``?null:x.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=S(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=xe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=ee(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,T=l.dataReady,te=D(o,h),O;if(de(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(v=E(o.format===ne,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,te,v,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?y?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?gi(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?T&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,y&&b){O.length>0&&te++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,te,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;y?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<O.length;r++){let i=O[r];y?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}C(o)&&o.mipmapsAutoUpdate===!0&&w(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ce={[m]:e.REPEAT,[wt]:e.CLAMP_TO_EDGE,[p]:e.MIRRORED_REPEAT},le={[ea]:e.NEAREST,[b]:e.NEAREST_MIPMAP_NEAREST,[ct]:e.NEAREST_MIPMAP_LINEAR,[gr]:e.LINEAR,[hn]:e.LINEAR_MIPMAP_NEAREST,[bi]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&Et(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=ea,s=s!==1003&&s!==1006&&a.mipmaps.length>0?b:ea),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,k),te(n));let i=n.source,a=h.get(i);a===void 0&&(a={},h.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ie(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=fe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=x.getPrimaries(x.workingColorSpace),r=o.colorSpace===``?null:x.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=S(o.image,!1,i.maxTextureSize);r=xe(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=ee(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);de(c,o);let g,_=o.mipmaps,v=o.isVideoTexture!==!0,y=f.__version===void 0||l===!0,b=u.dataReady,T=D(o,r);if(o.isDepthTexture)h=E(o.format===ne,o.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,T,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,T,h,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,T,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(v){if(b){if(o.layerUpdates.size>0){let r=mn(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else gi(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,T,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?gi(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,T,h,r.width,r.height,r.depth),b){if(o.layerUpdates.size>0){let t=mn(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,T,h,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,T,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<T;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Se(_[0]);n.texStorage2D(e.TEXTURE_2D,T,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(v){if(y){let t=Se(r);n.texStorage2D(e.TEXTURE_2D,T,h,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);C(o)&&o.mipmapsAutoUpdate===!0&&w(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function he(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=ee(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ye(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=E(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=ee(o.internalFormat,c,l,o.normalized,o.colorSpace);be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function M(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):oe(i.depthTexture,0);let u=c.__webglTexture,d=ye(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)M(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?M(i.__webglFramebuffer[0],t,0):M(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(i.maxSamples,e.samples)}function be(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(x.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&gi(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):li(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ae;return e>=i.maxTextures&&gi(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ae+=1,e},this.resetTextureUnits=function(){ae=0},this.getTextureUnits=function(){return ae},this.setTextureUnits=function(e){ae=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=se,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,A),te(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&be(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=ee(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);C(i)?w(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),de(c,a),he(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),C(a)&&w(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);C(i)?w(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(C(a)&&a.mipmapsAutoUpdate===!0){let t=T(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),w(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=he,this.useMultisampledRTT=be,this.dispose=function(){for(let e of g){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):j(t))}g.clear(),d.clear()}}function id(e,t){return{convert:function(n,r=``){let i,a=x.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var ad=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,od=`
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

}`,sd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new te(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new M({vertexShader:ad,fragmentShader:od,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new L(new cr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cd=class extends mt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,g=new sd,_={},v=t.getContextAttributes(),y=null,b=null,x=[],S=[],w=new _n,T=null,ee=null,E=new fr;E.viewport=new ni;let D=new fr;D.viewport=new ni;let O=[E,D],A=new er,j=null,ie=null;function ae(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function se(){r.removeEventListener(`select`,ae),r.removeEventListener(`selectstart`,ae),r.removeEventListener(`selectend`,ae),r.removeEventListener(`squeeze`,ae),r.removeEventListener(`squeezestart`,ae),r.removeEventListener(`squeezeend`,ae),r.removeEventListener(`end`,se),r.removeEventListener(`inputsourceschange`,ce);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}j=null,ie=null,g.reset();for(let e in _)delete _[e];if(e.setRenderTarget(y),p=null,f=null,d=null,r=null,b=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),ee!==null){let e=ee.camera;e.fov=ee.fov,e.zoom=ee.zoom,e.updateProjectionMatrix(),ee=null}n.dispatchEvent({type:`sessionend`})}function ce(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function le(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new rn,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new rn,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new rn,x[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&gi(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&gi(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&h&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,ae),r.addEventListener(`selectstart`,ae),r.addEventListener(`selectend`,ae),r.addEventListener(`squeeze`,ae),r.addEventListener(`squeezestart`,ae),r.addEventListener(`squeezeend`,ae),r.addEventListener(`end`,se),r.addEventListener(`inputsourceschange`,ce),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?ne:C,a=v.stencil?re:la);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new ii(f.textureWidth,f.textureHeight,{format:l,type:oe,depthTexture:new ue(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new ii(p.framebufferWidth,p.framebufferHeight,{format:l,type:oe,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),fe.setContext(r),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),A.near=D.near=E.near=t,A.far=D.far=E.far=n,(j!==A.near||ie!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),j=A.near,ie=A.far),A.layers.mask=e.layers.mask|6,E.layers.mask=A.layers.mask&-5,D.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;le(A,i);for(let e=0;e<a.length;e++)le(a[e],i);A.projectionMatrix.copy(E.projectionMatrix),A.projectionMatrixInverse.copy(E.projectionMatrixInverse),ee===null&&e.isPerspectiveCamera&&(ee={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=k*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,A,i)},this.getCamera=function(){return A},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)},this.getCameraTexture=function(e){return _[e]};let de=null,fe=new va;fe.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),m=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=O[n];o===void 0&&(o=new fr,o.layers.enable(n),o.viewport=new ni,O[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=_[n];e||(e=new te,_[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}de&&de(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){de=e},this.dispose=function(){}}},ld=new En,ud=new rr;ud.set(-1,0,0,0,1,0,0,0,1);function dd(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ld.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ud),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,xn(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function fd(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?gi(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):gi(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var pd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),md=null,hd=class{constructor(e={}){let{canvas:t=si(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:m=oe}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=n.getContextAttributes().alpha}else h=a;let g=m,_=new Set([ft,vr,ot]),v=new Set([oe,la,d,re,Ct,Ee]),y=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,w=null,T=[],ee=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,te=!1,O=null,k=null,A=null,ne=null;this._outputColorSpace=o;let j=0,ae=0,se=null,ce=-1,le=null,ue=new ni,de=new ni,fe=null,pe=new P(0),me=0,he=t.width,ge=t.height,M=1,_e=null,ve=null,ye=new ni(0,0,he,ge),be=new ni(0,0,he,ge),xe=!1,Se=new ci,Ce=new ie,Te=!1,et=!1,tt=new En,nt=new z,rt=new ni,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function st(){return se===null?M:1}let N=n;function ct(e,n){return t.getContext(e,n)}let lt,ut,F,dt,I,pt,mt,ht,gt,_t,vt,bt,xt,St,Tt,Et,L,tn,nn,rn,an,on,sn;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,un,!1),t.addEventListener(`webglcontextrestored`,dn,!1),t.addEventListener(`webglcontextcreationerror`,fn,!1),N===null){let t=`webgl2`;if((N=ct(t,e))===null)throw ct(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}cn()}catch(e){throw t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),li(`WebGLRenderer: `+e.message),e}function cn(){lt=new wo(N),lt.init(),an=new id(N,lt),ut=new fo(N,lt,e,an),F=new nd(N,lt),ut.reversedDepthBuffer&&p&&F.buffers.depth.setReversed(!0),k=N.createFramebuffer(),A=N.createFramebuffer(),ne=N.createFramebuffer(),dt=new es(N),I=new uu,pt=new rd(N,lt,F,I,ut,an,dt),mt=new Co(D),ht=new ya(N),on=new lo(N,ht),gt=new To(N,ht,dt,on),_t=new ns(N,gt,ht,on,dt),tn=new ts(N,ut,pt),Tt=new po(I),vt=new lu(D,mt,lt,ut,on,Tt),bt=new dd(D,I),xt=new mu,St=new bu(lt),L=new co(D,mt,F,_t,h,c),Et=new td(D,_t,ut),sn=new fd(N,dt,ut,F),nn=new uo(N,lt,dt),rn=new Eo(N,lt,dt),dt.programs=vt.programs,D.capabilities=ut,D.extensions=lt,D.properties=I,D.renderLists=xt,D.shadowMap=Et,D.state=F,D.info=dt}g!==1009&&(E=new is(g,t.width,t.height,s,r,i));let ln=new cd(D,N);function un(e){e.preventDefault(),pi(`WebGLRenderer: Context Lost.`),te=!0}function dn(){pi(`WebGLRenderer: Context Restored.`),te=!1;let e=dt.autoReset,t=Et.enabled,n=Et.autoUpdate,r=Et.needsUpdate,i=Et.type;cn(),dt.autoReset=e,Et.enabled=t,Et.autoUpdate=n,Et.needsUpdate=r,Et.type=i}function fn(e){li(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function R(e){let t=e.target;t.removeEventListener(`dispose`,R),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){vt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&vt.releaseShaderCache(e)})(e),I.remove(e)}(t)}function pn(e,t,n,r){O!==null&&e.isNodeMaterial&&O.setObject(r,e),Te===!0&&Tt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wn(e,t,r),e.side=0,e.needsUpdate=!0,wn(e,t,r),e.side=2):wn(e,t,r)}this.xr=ln,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=lt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=lt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return M},this.setPixelRatio=function(e){e!==void 0&&e!==M&&(M=e,this.setSize(he,ge,!1))},this.getSize=function(e){return e.set(he,ge)},this.setSize=function(e,n,r=!0){ln.isPresenting?gi(`WebGLRenderer: Can't change size while VR device is presenting.`):(he=e,ge=n,t.width=Math.floor(e*M),t.height=Math.floor(n*M),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(he*M,ge*M).floor()},this.setDrawingBufferSize=function(e,n,r){he=e,ge=n,M=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(g===1009)li(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){gi(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}E.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ue)},this.getViewport=function(e){return e.copy(ye)},this.setViewport=function(e,t,n,r){e.isVector4?ye.set(e.x,e.y,e.z,e.w):ye.set(e,t,n,r),F.viewport(ue.copy(ye).multiplyScalar(st()).round())},this.getScissor=function(e){return e.copy(be)},this.setScissor=function(e,t,n,r){e.isVector4?be.set(e.x,e.y,e.z,e.w):be.set(e,t,n,r),F.scissor(de.copy(be).multiplyScalar(st()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(e){F.setScissorTest(xe=e)},this.setOpaqueSort=function(e){_e=e},this.setTransparentSort=function(e){ve=e},this.getClearColor=function(e){return e.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(se!==null){let t=se.texture.format;e=_.has(t)}if(e){let e=se.texture.type,t=v.has(e),n=L.getClearColor(),r=L.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,N.clearBufferuiv(N.COLOR,0,y)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,N.clearBufferiv(N.COLOR,0,b))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),O=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),E!==null&&E.dispose(),L.dispose(),xt.dispose(),St.dispose(),pt.dispose(),I.dispose(),mt.dispose(),_t.dispose(),gt.dispose(),on.dispose(),sn.dispose(),vt.dispose(),ln.dispose(),ln.removeEventListener(`sessionstart`,hn),ln.removeEventListener(`sessionend`,gn),_n.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=it);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=it),pt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=se===null?D.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:x.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=mt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(h=D.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),y=w.state.lights;if(Te===!0&&(et===!0||e!==le)){let t=e===le&&r.id===ce;Tt.setState(r,e,t)}let b=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Tt.numPlanes||v.numIntersection!==Tt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Cn(w.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let T=v.currentProgram;(b===!0||C===!0)&&(T=C===!0?function(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):wn(r,t,i),O&&r.isNodeMaterial&&O.onUpdateProgram(r,T,v));let ee=!1,E=!1,te=!1,k=T.getUniforms(),A=v.uniforms;if(F.useProgram(T.program)&&(te=E=ee=!0),r.id!==ce&&(ce=r.id,E=!0),ee||le!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(N,`projectionMatrix`,e.projectionMatrix),k.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(N,nt.setFromMatrixPosition(e.matrixWorld)),ut.logarithmicDepthBuffer&&k.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),le!==e&&(le=e,te=E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&k.setValue(N,`sunShadowMap`,y.state.sunShadowMap,pt),y.state.directionalShadowMap.length>0&&k.setValue(N,`directionalShadowMap`,y.state.directionalShadowMap,pt),y.state.spotShadowMap.length>0&&k.setValue(N,`spotShadowMap`,y.state.spotShadowMap,pt),y.state.pointShadowMap.length>0&&k.setValue(N,`pointShadowMap`,y.state.pointShadowMap,pt)),i.isSkinnedMesh){k.setOptional(N,i,`bindMatrix`),k.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(N,`boneTexture`,e.boneTexture,pt))}i.isBatchedMesh&&(k.setOptional(N,i,`batchingTexture`),k.setValue(N,`batchingTexture`,i._matricesTexture,pt),k.setOptional(N,i,`batchingIdTexture`),k.setValue(N,`batchingIdTexture`,i._indirectTexture,pt),k.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(N,`batchingColorTexture`,i._colorsTexture,pt));let ne=n.morphAttributes;if((ne.position!==void 0||ne.normal!==void 0||ne.color!==void 0)&&tn.update(i,n,T),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(md===null&&(md=new we(pd,16,16,_r,na),md.name=`DFG_LUT`,md.minFilter=gr,md.magFilter=gr,md.wrapS=wt,md.wrapT=wt,md.generateMipmaps=!1,md.needsUpdate=!0),md)),E){if(k.setValue(N,`toneMappingExposure`,D.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,te),a&&r.fog===!0&&bt.refreshFogUniforms(A,a),bt.refreshMaterialUniforms(A,r,M,ge,w.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=S,t=0;for(let n of w.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}dl.upload(N,er(v),A,pt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(dl.upload(N,er(v),A,pt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(N,`center`,i.center),k.setValue(N,`modelViewMatrix`,i.modelViewMatrix),k.setValue(N,`normalMatrix`,i.normalMatrix),k.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];sn.update(n,T),sn.bind(n,T)}}return T}(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=gt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;on.setup(i,r,s,n,c);let h,g=nn;if(c!==null&&(h=ht.get(c),(g=rn).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*st()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*st()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(lt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ht.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),O!==null&&O.renderStart(e,t,n),w=St.get(n),w.init(t),ee.push(w),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),et=this.localClippingEnabled,(Te=Tt.init(this.clippingPlanes,et))===!0&&Tt.setGlobalState(this.clippingPlanes,t),O!==null&&Et.render(w.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pn(o,n,t,e),r.add(o)}else pn(i,n,t,e),r.add(i)}}),w=ee.pop(),O!==null&&O.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}lt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mn=null;function hn(){_n.stop()}function gn(){_n.start()}let _n=new va;function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)w.pushLight(e),e.castShadow&&w.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&rt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(tt);let i=_t.update(e),a=e.material;a.visible&&C.push(e,i,a,n,rt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ce:Se;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=_t.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),rt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),rt.copy(e.boundingSphere.center)),rt.applyMatrix4(e.matrixWorld).applyMatrix4(tt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&C.push(e,i,c,n,rt.z,s,t)}}else a.visible&&C.push(e,i,a,n,rt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;w.setupLightsView(n),Te===!0&&Tt.setGlobalState(D.clippingPlanes,n),r&&F.viewport(ue.copy(r)),i.length>0&&xn(i,t,n),a.length>0&&xn(a,t,n),o.length>0&&xn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function bn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[r.id]===void 0){let e=lt.has(`EXT_color_buffer_half_float`)||lt.has(`EXT_color_buffer_float`);w.state.transmissionRenderTarget[r.id]=new ii(1,1,{generateMipmaps:!0,type:e?na:oe,minFilter:bi,samples:Math.max(4,ut.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:x.workingColorSpace})}let a=w.state.transmissionRenderTarget[r.id],o=r.viewport||ue;a.setSize(o.z*D.transmissionResolutionScale,o.w*D.transmissionResolutionScale);let s=D.getRenderTarget(),c=D.getActiveCubeFace(),l=D.getActiveMipmapLevel();D.setRenderTarget(a),D.getClearColor(pe),(me=D.getClearAlpha())<1&&D.setClearColor(0xffffff,.5),D.clear(),at&&L.render(n);let u=D.toneMapping;D.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),w.setupLightsView(r),Te===!0&&Tt.setGlobalState(D.clippingPlanes,r),xn(e,n,r),pt.updateMultisampleRenderTarget(a),pt.updateRenderTargetMipmap(a),lt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Sn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(pt.updateMultisampleRenderTarget(a),pt.updateRenderTargetMipmap(a))}D.setRenderTarget(s,c,l),D.setClearColor(pe,me),d!==void 0&&(r.viewport=d),D.toneMapping=u}function xn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Sn(o,t,n,s,l,c)}}function Sn(e,t,n,r,i,a){O!==null&&i.isNodeMaterial&&O.setObject(e,i),e.onBeforeRender(D,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(D,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,D.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,D.renderBufferDirect(n,t,r,i,e,a),i.side=2):D.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(D,t,n,r,i,a)}function Cn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wn(e,t,n){t.isScene!==!0&&(t=it);let r=I.get(e),i=w.state.lights,a=w.state.shadowsArray,o=i.state.version,s=vt.getParameters(e,i.state,a,t,n,w.state.lightProbeGridArray),c=vt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=mt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,R),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return tr(e,s),d}else s.uniforms=vt.getUniforms(e),O!==null&&e.isNodeMaterial&&O.build(e,n,s),e.onBeforeCompile(s,D),d=vt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Tt.uniform),tr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Cn(w.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function er(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=dl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function tr(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function rr(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ut.textureFormatReadable(e.format),t.__typeReadable=ut.textureTypeReadable(e.type)),t}_n.setAnimationLoop(function(e){mn&&mn(e)}),typeof self<`u`&&_n.setContext(self),this.setAnimationLoop=function(e){mn=e,ln.setAnimationLoop(e),e===null?_n.stop():_n.start()},ln.addEventListener(`sessionstart`,hn),ln.addEventListener(`sessionend`,gn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){li(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;O!==null&&O.renderStart(e,t);let n=ln.enabled===!0&&ln.isPresenting===!0,r=E!==null&&(se===null||n)&&E.begin(D,se);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ln.enabled===!0&&ln.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(ln.cameraAutoUpdate===!0&&ln.updateCamera(t),t=ln.getCamera()),e.isScene===!0&&e.onBeforeRender(D,e,t,se),w=St.get(e,ee.length),w.init(t),w.state.textureUnits=pt.getTextureUnits(),ee.push(w),tt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ce.setFromArrayCamera(t):Se.setFromProjectionMatrix(tt,ri,t.reversedDepth),et=this.localClippingEnabled,Te=Tt.init(this.clippingPlanes,et),C=xt.get(e,T.length),C.init(),T.push(C),this.info.render.frame++,ln.enabled===!0&&ln.isPresenting===!0){let e=D.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,D.sortObjects)}vn(e,t,0,D.sortObjects),C.finish(),O!==null&&O.updateLights(w.state.lightsArray),D.sortObjects===!0&&C.sort(_e,ve),(at=ln.enabled===!1||ln.isPresenting===!1||ln.hasDepthSensing()===!1)&&L.addToRenderList(C,e),this.info.autoReset===!0&&this.info.reset(),Te===!0&&Tt.beginShadows();let i=w.state.shadowsArray;if(Et.render(i,e,t),Te===!0&&Tt.endShadows(),(r&&E.hasRenderPass())===!1){let n=C.opaque,r=C.transmissive;if(w.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bn(n,r,e,i[t]);at&&L.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(C,e,n,n.viewport)}}else r.length>0&&bn(n,r,e,t),at&&L.render(e),yn(C,e,t)}se!==null&&ae===0&&(pt.updateMultisampleRenderTarget(se),pt.updateRenderTargetMipmap(se)),r&&E.end(D),e.isScene===!0&&e.onAfterRender(D,e,t),on.resetDefaultState(),ce=-1,le=null,ee.pop(),ee.length>0?(w=ee[ee.length-1],pt.setTextureUnits(w.state.textureUnits),Te===!0&&Tt.setGlobalState(D.clippingPlanes,w.state.camera)):w=null,T.pop(),C=T.length>0?T[T.length-1]:null,O!==null&&O.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){se=e,j=t,ae=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest,F.viewport(ue),F.scissor(de),F.setScissorTest(fe),ce=-1;return}if(o.__webglFramebuffer===void 0)pt.setupRenderTarget(e);else if(o.__hasExternalTextures)pt.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);pt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&pt.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ue.copy(e.viewport),de.copy(e.scissor),fe=e.scissorTest}else ue.copy(ye).multiplyScalar(M).round(),de.copy(be).multiplyScalar(M).round(),fe=xe;if(n!==0&&(r=k),F.bindFramebuffer(N.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(ue),F.scissor(de),F.setScissorTest(fe),i){let r=I.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=I.get(e.textures[r]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=I.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}ce=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){li(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(N.READ_FRAMEBUFFER);F.bindFramebuffer(N.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=rr(o);if(u.__formatReadable===!1){li(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){li(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,an.convert(c),an.convert(l),a)}finally{F.bindFramebuffer(N.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(N.READ_FRAMEBUFFER);F.bindFramebuffer(N.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let f=rr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,an.convert(u),an.convert(d),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(N.READ_FRAMEBUFFER,o);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await hi(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(p),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;pt.setTexture2D(e,0),F.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=an.convert(t.format),_=an.convert(t.type),v;t.isData3DTexture?(pt.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(pt.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(pt.setTexture2D(t,0),v=N.TEXTURE_2D),F.activeTexture(N.TEXTURE0),F.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(N.UNPACK_ROW_LENGTH),b=F.getParameter(N.UNPACK_IMAGE_HEIGHT),x=F.getParameter(N.UNPACK_SKIP_PIXELS),S=F.getParameter(N.UNPACK_SKIP_ROWS),C=F.getParameter(N.UNPACK_SKIP_IMAGES);F.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(N.UNPACK_SKIP_PIXELS,l),F.pixelStorei(N.UNPACK_SKIP_ROWS,u),F.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);F.bindFramebuffer(N.READ_FRAMEBUFFER,null),F.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(N.READ_FRAMEBUFFER,A),F.bindFramebuffer(N.DRAW_FRAMEBUFFER,ne);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);F.bindFramebuffer(N.READ_FRAMEBUFFER,null),F.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(N.UNPACK_ROW_LENGTH,y),F.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(N.UNPACK_SKIP_PIXELS,x),F.pixelStorei(N.UNPACK_SKIP_ROWS,S),F.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&pt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?pt.setTextureCube(e,0):e.isData3DTexture?pt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?pt.setTexture2DArray(e,0):pt.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){j=0,ae=0,se=null,F.reset(),on.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=x._getDrawingBufferColorSpace(e),t.unpackColorSpace=x._getUnpackColorSpace()}},gd=e=>Math.floor(e**3*.8),_d=Date.now(),vd={hp:`HP`,atk:`Attack`,def:`Defence`,spd:`Speed`},yd=[120,240,400,600,900],bd=(e,t)=>{let n=e.up?.[t];return Number.isInteger(n)?Math.max(0,Math.min(5,n)):0},xd=e=>Object.keys(vd).reduce((t,n)=>t+bd(e,n),0),Sd=e=>{let t=Array.isArray(e?.grown)?Object.keys(vd).map((t,n)=>bd({up:{x:e.grown[n]}},`x`)):Object.keys(vd).map(t=>bd(e,t));return t.some(Boolean)?t:null},Cd=(e,t)=>yd[bd(e,t)]??null,wd=(e,t,n)=>{let r=bd(e,t);return r?Math.max(n+r,Math.round(n*(1+.04*r))):n};function Td(e,t,n){let r=Object.hasOwn(vd,n)?Cd(t,n):null;if(r===null||e.coins<r)return!1;let i=Ed(t).hp;return e.coins-=r,t.up={...t.up,[n]:bd(t,n)+1},t.hp>0&&(t.hp+=Ed(t).hp-i),!0}function Ed(e){let[t,n,r,i,a,o]=B[e.sp].base,s=t=>Math.floor((2*t+e.iv)*e.level/100)+5;return{hp:wd(e,`hp`,Math.round((Math.floor((2*t+e.iv)*e.level/100)+e.level+10)*(e.boost||1))),atk:wd(e,`atk`,s(n)),def:wd(e,`def`,s(r)),spd:wd(e,`spd`,s(i)),spa:wd(e,`atk`,s(a)),sdf:wd(e,`def`,s(o))}}var ef=e=>{let t=ce[B[e.sp].type];return t[(e.iv||0)%t.length]},tf=e=>E[e?.form]?e.form:0;function nf(e,t,n=Math.random,r=0){let i=[...new Set(B[e].moves.filter(([e])=>e<=t).map(([,e])=>e))].slice(-4),a={uid:_d++,sp:e,level:t,xp:gd(t),iv:Math.floor(n()*16),status:null,sleep:0,moves:i.map(e=>({id:e,pp:ir[e].pp}))};return r&&(a.form=r),a.hp=Ed(a).hp,a}function rf(e){e.hp=Ed(e).hp,e.status=null,e.sleep=0,e.moves.forEach(e=>e.pp=ir[e.id].pp)}function af(e){let t=gn(e.sp);return[...new Set(t.slice(0,t.indexOf(e.sp)+1).flatMap(t=>B[t].moves.filter(([t])=>t<=e.level).map(([,e])=>e)))]}function of(e){let t=B[e.sp].evo;return t&&e.level>=t[1]?t[0]:null}function sf(e,t){let n=Ed(e).hp;e.sp=t,e.hp=Math.min(Ed(e).hp,e.hp+Ed(e).hp-n)}function cf(e,t){let n=[];if(e.level>=50)return n;for(e.xp+=t;e.level<50&&e.xp>=gd(e.level+1);){let t=Ed(e).hp;e.level++,e.hp>0&&(e.hp+=Ed(e).hp-t),n.push({level:e.level,learn:B[e.sp].moves.filter(([t])=>t===e.level).map(([,e])=>e).filter(t=>!e.moves.some(e=>e.id===t))})}return n}function lf(e,t){let n=w[e],r=Ed(t).hp;return n.kind===`heal`&&t.hp>0&&t.hp<r?(t.hp=Math.min(r,t.hp+n.hp),!0):n.kind===`cure`&&t.hp>0&&t.status?(t.status=null,t.sleep=0,!0):n.kind===`revive`&&t.hp<=0&&(t.hp=Math.ceil(r/2),t.status=null,!0)}function uf(e,t,n,{atk:r=0,dfn:i=0,roll:a=1,crit:o=!1}={}){let s=e=>e>=0?(2+e)/2:2/(2-e),c=yn.has(n.type),l=Ed(e),u=ef(e),d=ef(t),f=l[c?`spa`:`atk`]*s(r)*(e.status===`burn`?.7:1),p=Ed(t)[c?`sdf`:`def`]*s(i),m=(u.low&&n.type===B[e.sp].type&&e.hp*3<=l.hp?1.3:1)*(u.boost?.[0]===n.type?u.boost[1]:1)*(d.guard?.[0]===n.type?d.guard[1]:1),h=B[e.sp].type===n.type?1.4:1,g=xi(n.type,B[t.sp].type);return Math.max(1,Math.floor(((2*e.level/5+2)*n.power*f/p/50+2)*h*g*m*a*(o&&!d.solid?1.5:1)))}function df(e,t){let n=Ed(e).hp,r=e.status===`sleep`?1.8:e.status?1.4:1;return Math.min(1,(3*n-2*e.hp)/(3*n)*B[e.sp].catchRate*t*r/200)}var ff=class{constructor({party:e,foes:t,trainer:n=null,rng:r=Math.random,cheat:i={}}){Object.assign(this,{party:e,foes:t,trainer:n,rng:r,cheat:i,over:null,runs:0,foeIndex:0,fought:new Set}),this.activeIndex=e.findIndex(e=>e.hp>0),this.stage={me:this.fresh(),foe:this.fresh()},this.fought.add(this.me.uid)}get raid(){return this.trainer?.kind===`raid`}fresh(){return{atk:0,def:0,spd:0}}get me(){return this.party[this.activeIndex]}get foe(){return this.foes[this.foeIndex]}get mustSwitch(){return!this.over&&this.me.hp<=0}name(e){let t=B[this[e].sp].name;return e===`me`?t:(this.raid?`Gloom `:this.trainer?`Rival `:`Wild `)+t}act(e){let t=[];if(this.over||this.mustSwitch)return t;if(e.type===`run`){if(this.raid)return this.over=`ran`,[{t:`run`},{t:`msg`,text:`You stepped back to catch your breath.`}];if(this.trainer)return[{t:`msg`,text:`You can’t walk away from a trainer battle!`}];if(this.runs++,this.rng()<.5+(this.speed(`me`)-this.speed(`foe`))/100+this.runs*.2)return this.over=`ran`,[{t:`run`},{t:`msg`,text:`Got away safely.`}];t.push({t:`msg`,text:`Couldn’t get away!`})}else if(e.type===`switch`){let n=this.party[e.i];if(!n||n.hp<=0||e.i===this.activeIndex)return t;this.swap(e.i,t)}else if(e.type===`item`){if(!lf(e.id,this.party[e.i]))return t;t.push({t:`item`,id:e.id,i:e.i},{t:`msg`,text:`Used a ${w[e.id].name} on ${B[this.party[e.i].sp].name}.`}),this.hpEvent(`me`,t)}else if(e.type===`catch`){if(this.trainer)return[{t:`msg`,text:`You can’t catch someone else’s Lanternling!`}];let n=df(this.foe,w[e.id].rate),r=0;for(;r<3&&(this.cheat.sure||this.rng()<Math.cbrt(n));)r++;if(t.push({t:`catch`,id:e.id,shakes:r,ok:r===3}),r===3)return this.over=`caught`,this.reward(t),t.push({t:`msg`,text:`${B[this.foe.sp].name} settled into the lantern!`}),t;t.push({t:`msg`,text:[`It wouldn’t go near the light!`,`It stepped right back out!`,`So close! It almost stayed.`][r]})}else if(e.type===`move`){let n=this.pick(`me`,e.i);if(!n)return t;let r=this.foeMove(),i=this.speed(`me`),a=this.speed(`foe`),o=i===a?this.rng()<.5:i>a;for(let[e,i]of o?[[`me`,n],[`foe`,r]]:[[`foe`,r],[`me`,n]])this.me.hp>0&&this.foe.hp>0&&this.strike(e,i,t);return this.endTurn(t)}return this.me.hp>0&&this.strike(`foe`,this.foeMove(),t),this.endTurn(t)}replace(e){let t=[];return this.mustSwitch&&this.party[e]?.hp>0&&this.swap(e,t),t}swap(e,t){this.activeIndex=e,this.stage.me=this.fresh(),this.fought.add(this.me.uid),t.push(this.swapEvent(`me`),{t:`msg`,text:`Go, ${B[this.me.sp].name}!`})}swapEvent(e){let t=this[e];return{t:`swap`,who:e,sp:t.sp,form:tf(t),grown:Sd(t),level:t.level,hp:t.hp,max:Ed(t).hp,status:t.status}}speed(e){let t=this.stage[e].spd;return Ed(this[e]).spd*(t>=0?(2+t)/2:2/(2-t))}pick(e,t){let n=this[e];return n.moves.every(e=>e.pp<=0)?{id:`flail`,pp:1}:n.moves[t]?.pp>0?n.moves[t]:null}foeMove(){let e=this.foe.moves.filter(e=>e.pp>0);if(!e.length)return{id:`flail`,pp:1};let t=e=>{let t=ir[e.id];if(t.power)return t.power*xi(t.type,B[this.me.sp].type)*(t.type===B[this.foe.sp].type?1.4:1)*t.acc/100;if(t.status)return this.me.status?0:55;let[n,r]=t.stage,i=this.stage[n===`self`?`foe`:`me`][r];return Math.abs(i)>=2?0:35},n=e.map(e=>Math.max(1,t(e))**(this.trainer?2:1)),r=this.rng()*n.reduce((e,t)=>e+t);return e.find((e,t)=>(r-=n[t])<=0)||e[0]}hpEvent(e,t){t.push({t:`hp`,who:e,hp:this[e].hp,max:Ed(this[e]).hp,status:this[e].status})}strike(e,t,n){let r=e===`me`?`foe`:`me`,i=this[e],a=this[r],o=ir[t.id];if(i.status===`sleep`){if(i.sleep-->0){n.push({t:`msg`,text:`${this.name(e)} is fast asleep.`});return}i.status=null,i.sleep=0,this.hpEvent(e,n),n.push({t:`msg`,text:`${this.name(e)} woke up!`})}t.pp--,n.push({t:`msg`,text:`${this.name(e)} used ${o.name}!`,quick:!0});let s=e===`me`&&this.cheat.strong;if(!s&&this.rng()*100>=o.acc){n.push({t:`miss`,who:e},{t:`msg`,text:`It missed!`});return}n.push({t:`attack`,who:e,type:o.type,power:o.power,id:t.id});let c=ef(a);if(o.power&&c.soak===o.type&&!s)a.hp=Math.min(Ed(a).hp,a.hp+Math.ceil(Ed(a).hp/6)),this.hpEvent(r,n),n.push({t:`msg`,text:`${this.name(r)}’s ${c.name} soaked it up!`});else{if(o.power){let t=this.rng()<(o.keen?.2:1/16),l=xi(o.type,B[a.sp].type),u=s?a.hp:e===`foe`&&this.cheat.safe?0:Math.min(a.hp,uf(i,a,o,{atk:this.stage[e].atk,dfn:this.stage[r].def,roll:.86+this.rng()*.14,crit:t}));a.hp-=u,n.push({t:`hit`,who:r,dealt:u,eff:l,crit:t}),this.hpEvent(r,n),t&&!c.solid&&n.push({t:`msg`,text:`A critical hit!`}),l>1&&n.push({t:`msg`,text:`It’s super effective!`}),l<1&&n.push({t:`msg`,text:`It’s not very effective.`}),o.drain&&(i.hp=Math.min(Ed(i).hp,i.hp+Math.ceil(u*o.drain)),this.hpEvent(e,n))}if(c.touch&&o.power&&!yn.has(o.type)&&i.hp>0&&this.rng()<c.touch.chance){let{hurt:t,status:a}=c.touch;if(t){let a=Math.min(i.hp-1,Math.max(1,Math.floor(Ed(i).hp*t)));a>0&&(i.hp-=a,this.hpEvent(e,n),n.push({t:`msg`,text:`${this.name(r)}’s ${c.name} hurt ${this.name(e)}.`}))}else!i.status&&!(a===`sleep`&&ef(i).awake)&&(i.status=a,a===`sleep`&&(i.sleep=1),this.hpEvent(e,n),n.push({t:`msg`,text:`${this.name(r)}’s ${c.name}: ${this.name(e)} ${a===`burn`?`was burned!`:`fell asleep!`}`}))}if(a.hp>0&&o.status===`sleep`&&c.awake?o.power||n.push({t:`msg`,text:`${this.name(r)} can’t be put to sleep.`}):a.hp>0&&o.status&&this.rng()<o.chance&&(a.status?o.power||n.push({t:`msg`,text:`But it had no effect.`}):(a.status=o.status,o.status===`sleep`&&(a.sleep=1+Math.floor(this.rng()*3)),this.hpEvent(r,n),n.push({t:`msg`,text:`${this.name(r)} ${o.status===`burn`?`was burned!`:`fell asleep!`}`}))),o.stage&&a.hp>0&&this.rng()<(o.chance??1)){let[t,i,a]=o.stage,s=t===`self`?e:r,c=this.stage[s][i];this.stage[s][i]=Math.max(-4,Math.min(4,c+a));let l={atk:`attack`,def:`defence`,spd:`speed`}[i];this.stage[s][i]!==c&&n.push({t:`stage`,who:s,stat:i,by:a}),n.push({t:`msg`,text:this.stage[s][i]===c?`${this.name(s)}’s ${l} can’t go any ${a>0?`higher`:`lower`}!`:`${this.name(s)}’s ${l} ${a>0?`rose`:`fell`}!`})}}}endTurn(e){for(let t of[`me`,`foe`]){let n=this[t];n.hp>0&&n.status===`burn`&&this.me.hp>0&&this.foe.hp>0&&!(t===`me`&&this.cheat.safe)&&(n.hp=Math.max(0,n.hp-Math.max(1,Math.floor(Ed(n).hp/14))),e.push({t:`msg`,text:`${this.name(t)} is hurt by its burn.`,quick:!0}),this.hpEvent(t,e))}return this.foe.hp<=0&&(e.push({t:`faint`,who:`foe`},{t:`msg`,text:`${this.name(`foe`)} fainted!`}),this.reward(e),this.foeIndex+1<this.foes.length?(this.foeIndex++,this.stage.foe=this.fresh(),this.fought=new Set([this.me.uid]),e.push(this.swapEvent(`foe`),{t:`msg`,text:`${this.trainer.name} sent out ${B[this.foe.sp].name}!`})):this.over=`win`),this.me.hp<=0&&(e.push({t:`faint`,who:`me`},{t:`msg`,text:`${this.name(`me`)} fainted!`}),!this.over&&this.party.every(e=>e.hp<=0)&&(this.over=`lose`)),e}reward(e){let t=B[this.foe.sp].xp*this.foe.level/6*(this.trainer?1.5:1);for(let n of this.party){if(n.hp<=0)continue;let r=Math.max(1,Math.floor(t*(this.fought.has(n.uid)?1:.5))),i=n.level,a=cf(n,r);e.push({t:`xp`,uid:n.uid,amount:r,from:i,ups:a})}}};function pf(e){return()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296}}function mf(e){if(!Array.isArray(e))return null;let t=e.slice(0,6).filter(e=>e&&Object.hasOwn(B,e.sp)&&Array.isArray(e.moves)).map((e,t)=>{let n=[...new Set(e.moves.map(e=>e?.id))].filter(e=>typeof e==`string`&&e!==`flail`&&Object.hasOwn(ir,e)).slice(0,4);if(!n.length)return null;let r={uid:t,sp:e.sp,level:30,xp:gd(30),iv:Math.max(0,Math.min(15,Math.floor(e.iv)||0)),status:null,sleep:0,moves:n.map(e=>({id:e,pp:ir[e].pp}))};return tf(e)&&(r.form=e.form),Sd(e)&&(r.grown=Sd(e)),r.hp=Ed(r).hp,r}).filter(Boolean);return t.length?t:null}var hf=class extends ff{constructor({host:e,guest:t,names:n,flip:r=!1,rng:i}){super({party:e,foes:t,trainer:{name:n[+!r]},rng:i}),this.names=n,this.flip=r}mine(e){return e===`me`!==this.flip}name(e){return(this.mine(e)?``:`Rival `)+B[this[e].sp].name}team(e){return e===`me`?this.party:this.foes}needs(e){return!this.over&&this[e].hp<=0}out(e){return this.flip?e.map(e=>e.who?{...e,who:e.who===`me`?`foe`:`me`}:e):e}send(e,t,n){let r=this.team(e);if(!(r[t]?.hp>0)||r[t]===this[e]){if(this[e].hp>0)return;t=r.findIndex(e=>e.hp>0)}e===`me`?this.activeIndex=t:this.foeIndex=t,this.stage[e]=this.fresh();let i=B[this[e].sp].name;n.push(this.swapEvent(e),{t:`msg`,text:this.mine(e)?`Go, ${i}!`:`${this.trainer.name} sent out ${i}!`})}turn(e,t){let n=[],r={me:e,foe:t},i=[`me`,`foe`];if(this.over)return n;for(let e of i)if(r[e]?.type===`quit`)return this.over=e===`me`?`lose`:`win`,this.out([{t:`msg`,text:this.mine(e)?`You called it a day.`:`${this.trainer.name} called it a day.`}]);let a=i.filter(e=>this.needs(e));if(a.length){for(let e of a)this.send(e,r[e]?.i,n);return this.out(n)}for(let e of i)r[e]?.type===`switch`&&this.send(e,r[e].i,n);let o=this.rng()<.5,s=this.speed(`me`),c=this.speed(`foe`),l=(s===c?o:s>c)?i:[`foe`,`me`];for(let e of l)r[e]?.type!==`switch`&&this.me.hp>0&&this.foe.hp>0&&this.strike(e,this.pick(e,r[e]?.i)||this[e].moves.find(e=>e.pp>0),n);for(let e of i){let t=this[e];t.hp>0&&t.status===`burn`&&this.me.hp>0&&this.foe.hp>0&&(t.hp=Math.max(0,t.hp-Math.max(1,Math.floor(Ed(t).hp/14))),n.push({t:`msg`,text:`${this.name(e)} is hurt by its burn.`,quick:!0}),this.hpEvent(e,n))}for(let e of i)this[e].hp<=0&&(n.push({t:`faint`,who:e},{t:`msg`,text:`${this.name(e)} fainted!`}),!this.over&&this.team(e).every(e=>e.hp<=0)&&(this.over=e===`me`?`lose`:`win`));return this.out(n)}view(){let e=this,t=e.flip;return{duel:!0,trainer:e.trainer,get stage(){return t?{me:e.stage.foe,foe:e.stage.me}:e.stage},get me(){return t?e.foe:e.me},get foe(){return t?e.me:e.foe},party:t?e.foes:e.party,foes:t?e.party:e.foes,get activeIndex(){return t?e.foeIndex:e.activeIndex},get foeIndex(){return t?e.activeIndex:e.foeIndex},get over(){return!e.over||!t?e.over:e.over===`win`?`lose`:`win`}}}},gf=new ye(-1,1,1,-1,0,1),_f=new class extends yt{constructor(){super(),this.setAttribute(`position`,new _t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new _t([0,2,0,0,2,0],2))}},vf=class{constructor(e){this._mesh=new L(_f,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,gf)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};function yf(e,t=1){let n=e=>{(e.isMeshBasicMaterial||e.isShaderMaterial)&&e.blending!==2&&(e.blending=5,e.blendSrc=204,e.blendDst=205,e.blendSrcAlpha=213,e.blendDstAlpha=201,e.blendAlpha=t,e.needsUpdate=!0)};return e.isMaterial?n(e):e.traverse(e=>{e.isMesh&&[e.material].flat().forEach(n)}),e}var bf={bloom:.9,saturation:1.08,contrast:.1,vignette:.22,tilt:0,haze:0,flare:0,tint:new P(1,1,1),shadow:new P(0,0,0),flareColor:new P(`#ffb35c`)},xf=`varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }`,Sf=(e,t,n)=>new M({vertexShader:xf,fragmentShader:`varying vec2 v; uniform sampler2D a; uniform vec2 px;
`+e,uniforms:{a:{value:null},px:{value:new _n},...t},depthTest:!1,depthWrite:!1,...n}),Cf=`texture2D(a, v + px * vec2(-R, -R)) + texture2D(a, v + px * vec2(R, -R)) + texture2D(a, v + px * vec2(-R, R)) + texture2D(a, v + px * vec2(R, R))`,wf=4,Tf=[[1,4,19,1.5],[1,2,19,1.5],[.8,2,25,4]],Ef=class{constructor(e,{onQuality:t}={}){this.r=e,this.onQuality=t,this.auto=!0,this.slow=0,this.level=0,this.frameMs=16,this.last=0,this.w=this.h=0,this.can=!!(e.extensions.has(`EXT_color_buffer_float`)||e.extensions.has(`EXT_color_buffer_half_float`)),this.quality=this.can?`high`:`low`,this.quad=new vf;let n=(e,t,n)=>`{ vec4 c = texture2D(a, v + px * vec2(${t}., ${n}.)); s += min(c.rgb, vec3(2.)) * clamp(c.a - 1., 0., 1.6); }`;this.mGlow=Sf(`void main(){ vec3 s = vec3(0.); ${n(0,-1,-1)} ${n(1,1,-1)} ${n(2,-1,1)} ${n(3,1,1)} gl_FragColor = vec4(s * .25, 1.); }`),this.mDown=Sf(`#define R 1.
void main(){ gl_FragColor = texture2D(a, v) * .5 + (${Cf}) * .125; }`),this.mUp=Sf(`#define R 1.
void main(){ gl_FragColor = vec4((texture2D(a, v).rgb * .3334 + (${Cf}).rgb * .16667), 1.); }`,{},{blending:2,transparent:!0}),this.mSoft=Sf(`#define R 1.7
void main(){ gl_FragColor = vec4(min(texture2D(a, v).rgb * .2 + (${Cf}).rgb * .2, vec3(4.)), 1.); }`),this.mOut=Sf(`uniform sampler2D b, s; uniform float bloom, saturation, contrast, vignette, tilt, haze, flare, time, aspect; uniform vec3 tint, shadow, flareColor;
      void main(){
        vec2 q = v; float far = smoothstep(.5, 1., v.y);
        if (haze > 0.) q.x += sin(v.y * 95. - time * 3.1 + sin(v.x * 14. + time) * 1.5) * .0011 * haze * far;
        vec3 c = texture2D(a, q).rgb;
        if (tilt > 0.) { float k = max(smoothstep(.66, 1., v.y), smoothstep(.2, 0., v.y) * .7) * tilt; c = mix(c, texture2D(s, q).rgb, k); }
        c += texture2D(b, v).rgb * bloom;
        vec2 e = (v - vec2(0., 1.)) * vec2(aspect, 1.); c += flareColor * flare * exp(-dot(e, e) * 1.3);
        c *= tint;
        // Soft shoulder: bright snow and glow roll off instead of clipping. Hue is kept.
        float m = max(c.r, max(c.g, c.b)); if (m > .88) { float n = .88 + .12 * (1. - exp(-(m - .88) / .2)); c = mix(c * n / m, min(c, vec3(1.)), .55); }
        c = sRGBTransferOETF(vec4(max(c, 0.), 1.)).rgb; // the only place colour is encoded on 'high'
        float l = dot(c, vec3(.3, .59, .11)); c = mix(vec3(l), c, saturation); c = mix(c, c * c * (3. - 2. * c), contrast); c += shadow * (1. - l) * (1. - l);
        vec2 d = (v - .5) * vec2(1., .9); c *= 1. - vignette * smoothstep(.18, .62, dot(d, d) * 1.5);
        c += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 255.;
        gl_FragColor = vec4(c, 1.);
      }`,Object.fromEntries([`b`,`s`,`bloom`,`saturation`,`contrast`,`vignette`,`tilt`,`haze`,`flare`,`time`,`aspect`,`tint`,`shadow`,`flareColor`].map(e=>[e,{value:null}]))),this.resize()}setQuality(e){e=e===`high`&&this.can?`high`:`low`,this.slow=this.level=0,this.frameMs=16,this.w=0,e!==this.quality&&(this.quality=e,e===`low`&&this.free(),this.resize())}resize(){let e=this.r;e.setPixelRatio(Math.min(devicePixelRatio,this.quality===`high`?2:1.5)),e.setSize(innerWidth,innerHeight)}free(){this.scene&&([this.scene,this.soft,...this.mips].forEach(e=>e.dispose()),this.scene=null,this.w=this.h=0)}alloc(e,t){this.free(),this.w=e,this.h=t,[e,t]=[e,t].map(e=>Math.max(2,Math.round(e*Tf[this.level][0])));let n={type:na,depthBuffer:!1},r=n=>[Math.max(2,e>>n),Math.max(2,t>>n)];this.scene=new ii(e,t,{type:na,samples:Math.min(Tf[this.level][1],this.r.getPixelRatio()>1.5?2:4)}),this.soft=new ii(...r(1),n),this.mips=Array.from({length:wf},(e,t)=>new ii(...r(t+2),n))}blit(e,t,n){e.uniforms.a.value=t.texture,e.uniforms.px.value.set(1/t.width,1/t.height),this.quad.material=e,this.r.setRenderTarget(n),this.quad.render(this.r)}render(e,t,n,r){this.watch();let i=this.r;if(this.quality===`low`)return i.setViewport(n.x,n.y,n.w,n.h),i.render(e,t),i.setViewport(0,0,innerWidth,innerHeight);let a=i.getPixelRatio(),o=Math.max(2,Math.floor(n.w*a)),s=Math.max(2,Math.floor(n.h*a));(o!==this.w||s!==this.h)&&this.alloc(o,s);let c=r||bf,l=this.mips,u=this.mOut.uniforms,d=i.autoClear;i.setRenderTarget(this.scene),i.render(e,t),i.autoClear=!1,this.blit(this.mGlow,this.scene,l[0]);for(let e=1;e<wf;e++)this.blit(this.mDown,l[e-1],l[e]);for(let e=3;e>0;e--)this.blit(this.mUp,l[e],l[e-1]);c.tilt>0&&this.blit(this.mSoft,this.scene,this.soft);for(let e of[`bloom`,`saturation`,`contrast`,`vignette`,`tilt`,`haze`,`flare`,`tint`,`shadow`,`flareColor`])u[e].value=c[e]??bf[e];u.b.value=l[0].texture,u.s.value=this.soft.texture,u.time.value=performance.now()/1e3%1e3,u.aspect.value=o/s,i.setRenderTarget(null),i.setViewport(0,0,innerWidth,innerHeight),i.clear(),i.setViewport(n.x,n.y,n.w,n.h),this.blit(this.mOut,this.scene,null),i.setViewport(0,0,innerWidth,innerHeight),i.autoClear=d}watch(){let e=performance.now(),t=e-this.last;if(this.last=e,t>250||this.busy||(this.frameMs+=(t-this.frameMs)*.05,!this.auto||this.quality===`low`))return;let[,,n,r]=Tf[this.level];this.slow=this.frameMs>n?this.slow+t:0,this.slow<r*1e3||(this.slow=0,this.level<Tf.length-1?(this.level++,this.w=0):(this.busy=!0,Promise.resolve(this.before?.()).catch(()=>{}).then(()=>{this.busy=!1,this.auto&&(this.setQuality(`low`),this.onQuality?.(`low`))})))}dispose(){this.free(),this.quad.dispose();for(let e of[this.mGlow,this.mDown,this.mUp,this.mSoft,this.mOut])e.dispose()}},ep=600,tp=.225,np=.865,rp=24,ip=2048,ap=e=>new P(e),op=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),sp=(e,t,n)=>{let r=op((n-e)/(t-e));return r*r*(3-2*r)},cp=[[0,`#22336e`,.88,`#a9c0ff`,1.7,`#7088dc`,1.5,1,0],[.19,`#2a3a78`,.86,`#a9c0ff`,1.6,`#7a8ee0`,1.5,1,0],[.245,`#ffb7a6`,.82,`#ffc0a0`,3.6,`#d2c6ff`,2.1,.35,.5],[.3,`#ffdcb8`,.55,`#ffdcb0`,3.8,`#dcdcff`,1.5,0,.35],[.38,`#ffffff`,0,`#fff0cf`,3.6,`#e2edff`,1.75,0,0],[.66,`#ffffff`,0,`#fff0cf`,3.6,`#e2edff`,1.75,0,0],[.76,`#ffbd78`,.8,`#ffd39a`,4.7,`#cfd0ff`,1.7,0,1],[.82,`#f2949a`,.85,`#ffb495`,4,`#c4b2ff`,2.1,.35,.75],[.87,`#6a5a9e`,.86,`#c39ae0`,1.6,`#9a90e8`,1.9,.8,.1],[.92,`#22336e`,.88,`#a9c0ff`,1.6,`#7088dc`,1.5,1,0],[1,`#22336e`,.88,`#a9c0ff`,1.7,`#7088dc`,1.5,1,0]].map(([e,t,n,r,i,a,o,s,c])=>({t:e,sky:ap(t),mix:n,sun:ap(r),sunI:i,hemi:ap(a),hemiI:o,night:s,gold:c})),lp=[[.2,`Night`],[.29,`Dawn`],[.45,`Morning`],[.55,`Midday`],[.7,`Afternoon`],[.8,`Golden hour`],[.89,`Dusk`],[2,`Night`]],up=[[28,66],[19,54],[28,66],[22,58],[24,60],[30,74]],dp=[`#e2d3a0`,`#c9b88c`,`#f6dcab`,`#ffffff`,`#cbbfe6`,`#f7e8c4`].map(ap),fp=`
  float shape(vec2 p, float r){ // p is -1..1
    #if SHAPE == 1
      float a = uT * (1. + r) + r * 40.; p = mat2(cos(a), -sin(a), sin(a), cos(a)) * p; p.y *= 1.7 + sin(uT * 3. + r * 30.); return smoothstep(1., .75, length(p));
    #elif SHAPE == 2
      vec2 q = abs(p); return clamp(.05 / (q.x * q.y * 9. + .035 + dot(p, p) * .6) - .12, 0., 1.) * smoothstep(1., .3, length(p));
    #elif SHAPE == 3
      return smoothstep(1., .55, length(p));
    #elif SHAPE == 5
      p.y *= 5.; return smoothstep(1., 0., length(p));
    #else
      float d = max(0., 1. - length(p)); return d * d + smoothstep(.75, 1., d);
    #endif
  }`,pp=class{constructor(e,{sun:t,hemi:n}){this.scene=e,this.sun=t,this.hemi=n,this.time=.36,this.speed=1,this.weights=R.map((e,t)=>+!t),this.fires=[],this.first=!0,this.clock=0,this.zone=0,this.night=0,this.rain=0,this.raining=!1,this.weatherIn=70,this.at=new z(1e6,0,0),this.look={bloom:.9,saturation:1.08,contrast:.12,vignette:.2,tilt:.75,haze:0,flare:0,tint:ap(`#fff`),shadow:ap(`#000`),flareColor:ap(`#ffb35c`)},e.fog??=new se(`#fff`,26,62),e.background=e.fog.color.clone(),this.zoneSky=R.map(e=>ap(e.sky)),this.zoneGround=R.map(e=>ap(e.ground)),this.top=ap(`#fff`);let r=e=>({value:e});this.noise=function(){let e=new Uint8Array(65536),t=(e,t)=>{let n=Array.from({length:e*e},(e,n)=>{let r=Math.sin(n*127.1+t*311.7)*43758.5453;return r-Math.floor(r)});return(t,r)=>{let i=Math.floor(t),a=Math.floor(r),o=t-i,s=r-a,c=o*o*(3-2*o),l=s*s*(3-2*s),u=(t,r)=>n[(a+r)%e*e+(i+t)%e];return(u(0,0)*(1-c)+u(1,0)*c)*(1-l)+(u(0,1)*(1-c)+u(1,1)*c)*l}},n=[4,8,16,32].map((e,n)=>[e,t(e,n+1),.5**(n+1)]);for(let t=0;t<128;t++)for(let r=0;r<128;r++){let i=0;for(let[e,a,o]of n)i+=a(r/128*e,t/128*e)*o;let a=(t*128+r)*4;e[a]=e[a+1]=e[a+2]=op(i/.9375)*255,e[a+3]=255}let r=new we(e,128,128);return r.wrapS=r.wrapT=m,r.magFilter=gr,r.minFilter=bi,r.generateMipmaps=!0,r.needsUpdate=!0,r}(),this.u={uT:r(0),uC:r(new z),uScale:r(600),uNight:r(0),uRain:r(0),uSky:r(e.fog.color),uTop:r(this.top),uSun:r(t.color),uDir:r(new z(0,1,0)),uNoise:r(this.noise),uRip:r(Array.from({length:6},()=>new z(0,0,-99)))},t.castShadow=!0,t.shadow.mapSize.set(ip,ip),Object.assign(t.shadow.camera,{left:-24,right:rp,top:rp,bottom:-24,near:1,far:130}),t.shadow.normalBias=.05,t.shadow.camera.updateProjectionMatrix(),this.lamp=new fe(`#ffb45e`,0,10,1.3),this.fireLight=new fe(`#ffa64a`,0,10,1.4),e.add(this.lamp,this.fireLight),this.sky(),this.clouds(),this.flames(),this.life(),this.puffs=this.pool(256,!1),this.sparks=this.pool(256,!0)}add(e){return e.frustumCulled=!1,e.matrixAutoUpdate=!1,this.scene.add(e),e}flames(){let e=new _i,t=this.fireAt=new vn(new Float32Array(48),4);e.setAttribute(`position`,new Ti(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,0,0,1,1,0,-1,1,0]),3)),e.setAttribute(`at`,t),e.instanceCount=0;let n=new M({transparent:!0,depthWrite:!1,side:2,blending:5,blendSrc:204,blendDst:205,blendSrcAlpha:213,blendDstAlpha:201,blendAlpha:.4,uniforms:{...this.u},vertexShader:`attribute vec4 at; varying vec2 v; varying float s; void main(){ v = position.xy; s = at.x + at.z; vec3 r = normalize(vec3(viewMatrix[0][0], 0., viewMatrix[2][0])); vec3 p = at.xyz + (r * position.x * .85 + vec3(0., position.y * 2., 0.)) * at.w; p += normalize(cameraPosition - at.xyz) * .15; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying vec2 v; varying float s; uniform float uT; uniform sampler2D uNoise;
        void main(){ float y = v.y, n = texture2D(uNoise, vec2(v.x * .22 + s * .37, y * .3 - uT * .55)).r - .5, n2 = texture2D(uNoise, vec2(v.x * .5 - s, y * .6 - uT * .9)).r - .5; float x = v.x + (n * 1.05 + n2 * .5) * y;
          float w = .62 * pow(max(1. - y, 0.), .75) * smoothstep(-.12, .22, y) + n2 * .22 * y, d = w - abs(x); vec3 c = mix(vec3(1., .16, .02), vec3(1., .42, .03), smoothstep(.04, .13, d)); c = mix(c, vec3(1., .75, .16), smoothstep(.17, .22, d + (.25 - y) * .16)); c = mix(c, vec3(1., .96, .68), smoothstep(.34, .39, d + (.2 - y) * .3));
          float a = smoothstep(0., .035, d) * smoothstep(0., .05, y); if (a < .01) discard; gl_FragColor = vec4(c, a);
          #include <colorspace_fragment>
        }`});this.flame=this.add(new L(e,n)),this.flame.renderOrder=2}sky(){let e=new M({side:1,depthWrite:!1,fog:!1,uniforms:{...this.u},vertexShader:`varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 d; uniform vec3 uSky, uTop, uSun, uDir; uniform float uT, uNight; uniform sampler2D uNoise;
        void main(){ vec3 n = normalize(d); float y = max(n.y, 0.); vec3 c = mix(uSky, uTop, smoothstep(0., .55, y));
          float s = max(dot(n, uDir), 0.); c += uSun * (pow(s, 24.) * .22 * (1. - uNight * .6) + smoothstep(.9985, .999, s));
          vec2 q = n.xz / (y + .22); float k = texture2D(uNoise, q * .11 + uT * .0025).r; c = mix(c, mix(uSky, vec3(1.), .55 * (1. - uNight * .85)), smoothstep(.5, .72, k) * smoothstep(.02, .2, y) * .75);
          vec2 g = q * 26., f = fract(g) - .5; vec2 id = floor(g); float h = fract(sin(dot(id, vec2(127.1, 311.7))) * 43758.5); c += uNight * step(.93, h) * smoothstep(.16, 0., length(f)) * (.6 + .4 * sin(uT * 2. + h * 400.)) * smoothstep(.03, .2, y);
          gl_FragColor = vec4(c, 1.);
          #include <colorspace_fragment>
        }`}),t=this.add(new L(new le(10,24,14),e));t.renderOrder=5}clouds(){let e=new M({transparent:!0,depthWrite:!1,uniforms:{...this.u,uAmt:{value:.3}},vertexShader:`varying vec2 w, e; uniform vec3 uC; void main(){ e = position.xy / 55.; w = vec2(position.x + uC.x, -position.y + uC.z); gl_Position = projectionMatrix * viewMatrix * vec4(w.x, .02, w.y, 1.); }`,fragmentShader:`varying vec2 w, e; uniform float uT, uAmt; uniform sampler2D uNoise; void main(){ vec2 q = w * .0125 + vec2(uT * .006, uT * .0035);
        float k = texture2D(uNoise, q).r * .75 + texture2D(uNoise, q * 2.3 - uT * .003).r * .25; gl_FragColor = vec4(.01, .03, .07, smoothstep(.53, .68, k) * uAmt * smoothstep(1., .6, length(e)));
        #include <colorspace_fragment>
      }`});this.veils=[.35,.95].map((e,t)=>{let n=this.add(new L(new cr(110,110),new M({transparent:!0,depthWrite:!1,uniforms:{...this.u,uAmt:{value:0},uCol:{value:ap(`#fff`)},uDrift:{value:1}},vertexShader:`varying vec2 w, e; uniform vec3 uC; void main(){ e = position.xy / 55.; w = vec2(position.x + uC.x, -position.y + uC.z); gl_Position = projectionMatrix * viewMatrix * vec4(w.x, ${e.toFixed(2)}, w.y, 1.); }`,fragmentShader:`varying vec2 w, e; uniform float uT, uAmt, uDrift; uniform vec3 uCol; uniform sampler2D uNoise; void main(){ vec2 q = w * vec2(.017, .03) + ${t}.37 - vec2(uT * ${t?`.014`:`.009`} * uDrift, uT * .002);
        float k = texture2D(uNoise, q + texture2D(uNoise, q * .6 + uT * .004).r * .25).r; gl_FragColor = vec4(uCol, smoothstep(.44, .78, k) * uAmt * smoothstep(1., .5, length(e)) * smoothstep(.02, .16, length(e + vec2(0., .09))));
        #include <colorspace_fragment>
      }`})));return n.renderOrder=1+t,n}),this.cloud=this.add(new L(new cr(110,110),e)),this.cloud.renderOrder=-2}field(e){let t=e.n,n=new yt,r=new Float32Array(t*3),i=new Float32Array(t*4);for(let e=0;e<r.length;e++)r[e]=Math.random();for(let e=0;e<i.length;e++)i[e]=Math.random();n.setAttribute(`position`,new Ti(r,3)),n.setAttribute(`r`,new Ti(i,4));let a=(e,t=[0,0,0])=>({value:new z(...e||t)}),o=new M({transparent:!0,depthWrite:!1,blending:e.add?2:1,defines:{SHAPE:e.shape||0},uniforms:{...this.u,uAmt:{value:0},uBox:a(e.box),uVel:a(e.vel),uSway:a(e.sway),uY:{value:e.y||0},uSize:{value:e.size},uBlink:{value:e.blink||0},uA:{value:e.alpha||1},c1:{value:ap(e.c[0])},c2:{value:ap(e.c[1]||e.c[0])}},vertexShader:`attribute vec4 r; uniform vec3 uC, uBox, uVel, uSway, c1, c2; uniform float uT, uScale, uAmt, uY, uSize, uBlink, uA; varying vec4 vc; varying float vr;
        void main(){ vec3 p = position * uBox + uVel * uT * (.6 + .8 * r.x); float a = uT * (.5 + r.y) + r.z * 40.; p += uSway * vec3(sin(a), sin(a * 1.31 + 2.), cos(a * .87));
          p.xz = mod(p.xz - uC.xz + uBox.xz * .5, uBox.xz) - uBox.xz * .5; float e = length(p.xz / uBox.xz); p.xz += uC.xz; p.y = mod(p.y, uBox.y); float h = p.y / uBox.y; p.y += uY;
          vec4 q = viewMatrix * vec4(p, 1.); gl_Position = r.w < uAmt ? projectionMatrix * q : vec4(2., 2., 2., 1.);
          gl_PointSize = max(1.5, uSize * (.6 + .8 * r.z) * uScale / -q.z);
          float b = mix(1., pow(.5 + .5 * sin(uT * (1. + r.x * 1.6) + r.y * 60.), 3.), uBlink);
          vc = vec4(mix(c1, c2, step(.5, r.y)), uA * b * smoothstep(.5, .36, e) * smoothstep(0., .08, h) * smoothstep(1., .85, h) * smoothstep(2., 5., -q.z)); vr = r.x; }`,fragmentShader:`uniform float uT; varying vec4 vc; varying float vr; ${fp} void main(){ float a = shape(gl_PointCoord * 2. - 1., vr) * vc.a; if (a < .004) discard; gl_FragColor = vec4(vc.rgb, a);
        #include <colorspace_fragment>
      }`}),s=this.add(new ge(n,o));return s.renderOrder=3,s.onBeforeRender=this.scaleFn??=(e,t,n)=>{e.getCurrentViewport(vp),this.u.uScale.value=vp.w*n.projectionMatrix.elements[5]*.5},s.visible=!1,s.amt=o.uniforms.uAmt,s}life(){let e=e=>this.field(e),t=[46,6,40];this.f={petals:e({n:70,shape:1,box:t,vel:[.9,-.55,.35],sway:[.7,.2,.5],size:.17,c:[`#ffc4dc`,`#fff4f8`]}),pollen:e({n:90,add:!0,box:[40,4,36],y:.2,vel:[.25,.08,.1],sway:[.6,.4,.6],size:.1,blink:.7,c:[`#ffe9a0`,`#fff6cf`],alpha:.8}),flies:e({n:110,add:!0,box:[44,3.2,40],y:.3,vel:[.1,.02,.05],sway:[1.3,.7,1.3],size:.34,blink:1,c:[`#d8ff6a`,`#ffe36a`]}),dust:e({n:80,shape:5,box:[50,4,42],y:.1,vel:[6,.1,1.2],sway:[.4,.3,.4],size:.55,c:[`#fff0cf`,`#f3cf96`],alpha:.5}),snow:e({n:420,shape:3,box:[46,13,42],vel:[.9,-1.5,.5],sway:[.6,.1,.6],size:.13,c:[`#ffffff`,`#eaf6ff`],alpha:.95}),embers:e({n:90,add:!0,box:[44,8,40],vel:[.3,.6,.1],sway:[.7,.2,.7],size:.24,blink:.6,c:[`#ffb347`,`#ff7f50`]}),stars:e({n:60,add:!0,shape:2,box:[50,7,44],y:1.2,vel:[.05,.03,0],sway:[.2,.2,.2],size:.55,blink:1,c:[`#fff3cf`,`#cfd8ff`]})};let n=new Float32Array(4800),r=new Float32Array(1600);for(let e=0;e<800;e++){for(let t=0;t<3;t++)n[e*6+t]=n[e*6+3+t]=Math.random();r[e*2+1]=1}let i=new yt;i.setAttribute(`position`,new Ti(n,3)),i.setAttribute(`e`,new Ti(r,1)),this.drops=this.add(new fn(i,new M({transparent:!0,depthWrite:!1,uniforms:{...this.u},vertexShader:`attribute float e; uniform vec3 uC; uniform float uT, uRain; varying float a; void main(){ vec3 b = vec3(40., 12., 36.), p = position * b + vec3(-2.2, -17., 0.) * uT; p.xz = mod(p.xz - uC.xz + b.xz * .5, b.xz) - b.xz * .5 + uC.xz; p.y = mod(p.y, b.y); p += vec3(.12, .95, 0.) * e; a = (1. - e * .8) * .85 * uRain; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying float a; void main(){ gl_FragColor = vec4(.78, .9, 1., a);
#include <colorspace_fragment>
}`}))),this.drops.visible=!1,this.drops.renderOrder=3;let a=new _i,o=new Float32Array(72);for(let e=0;e<o.length;e++)o[e]=Math.random();a.setAttribute(`position`,new Ti(new Float32Array([0,0,-.5,1,0,-.9,.8,0,.15,0,0,-.5,.8,0,.15,0,0,.35,0,0,0,.75,0,.2,.5,0,.8,0,0,-.5,-1,0,-.9,-.8,0,.15,0,0,-.5,-.8,0,.15,0,0,.35,0,0,0,-.75,0,.2,-.5,0,.8]),3)),a.setAttribute(`r`,new vn(o,4)),a.instanceCount=18,this.bugs=this.add(new L(a,new M({side:2,uniforms:{...this.u,uAmt:{value:0}},vertexShader:`attribute vec4 r; uniform vec3 uC; uniform float uT, uAmt; varying vec3 c; vec3 at(float t){ return vec3(sin(t * .7 + r.x * 40.) * 2.6 + sin(t * 1.9 + r.y * 9.) * .5, 1. + r.z * .8 + sin(t * 2.3 + r.y * 40.) * .35, cos(t * .53 + r.z * 40.) * 2.6); }
        void main(){ float t = uT * (.8 + r.w * .5); vec3 o = at(t), d = at(t + .1) - o; vec2 b = vec2(38., 32.); o.xz += mod(r.xy * b - uC.xz + b * .5, b) - b * .5 + uC.xz;
          float f = sin(uT * (16. + r.x * 6.) + r.y * 30.) * 1.05 + .25, s = .17 * (.8 + .5 * r.z) * step(r.w, uAmt); vec3 p = position; p = vec3(p.x * cos(f), abs(p.x) * sin(f), p.z) * s;
          float y = atan(-d.x, -d.z); p.xz = mat2(cos(y), -sin(y), sin(y), cos(y)) * p.xz;
          c = (r.x < .3 ? vec3(1., .62, .12) : r.x < .55 ? vec3(.36, .62, 1.) : r.x < .8 ? vec3(1., .95, .55) : vec3(1., .5, .72)) * (1. - .45 * step(.7, abs(position.x))); gl_Position = projectionMatrix * viewMatrix * vec4(o + p, 1.); }`,fragmentShader:`varying vec3 c; void main(){ gl_FragColor = vec4(c, 1.);
#include <colorspace_fragment>
}`})))}pool(e,t){let n=new yt,r=(t,r)=>{let i=new Ti(new Float32Array(e*r),r);return i.setUsage(fa),n.setAttribute(t,i),i},i={n:e,i:0,pos:r(`position`,3),vel:r(`vel`,3),dat:r(`dat`,4),col:r(`col`,4)};for(let t=0;t<e;t++)i.dat.setXYZW(t,-99,.01,0,0);return i.mesh=this.add(new ge(n,new M({transparent:!0,depthWrite:!1,blending:t?2:1,defines:{SHAPE:t?0:3},uniforms:{...this.u},vertexShader:`attribute vec3 vel; attribute vec4 dat, col; uniform float uT, uScale; varying vec4 vc; void main(){ float t = uT - dat.x, k = t / dat.y; if (t < 0. || k > 1.) { gl_Position = vec4(2., 2., 2., 1.); gl_PointSize = 1.; vc = vec4(0.); return; }
        vec3 p = position + vel * (1. - exp(-2. * t)) * .5 + vec3(sin(t * 2.6 + position.x * 9. + dat.x) * .12 * t, dat.w * t * t * .5, 0.); p.y = max(p.y, .04); vec4 q = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * q;
        gl_PointSize = max(1.5, dat.z * ${t?`(1. - k * .7)`:`(.5 + 1.1 * sqrt(k))`} * uScale / -q.z); vc = vec4(col.rgb, col.a * ${t?`(1. - k * k)`:`smoothstep(0., .12, k) * (1. - k)`}); }`,fragmentShader:`uniform float uT; varying vec4 vc; ${fp} void main(){ float a = shape(gl_PointCoord * 2. - 1., 0.) * vc.a; if (a < .004) discard; gl_FragColor = vec4(vc.rgb, a);
        #include <colorspace_fragment>
      }`}))),i.mesh.onBeforeRender=this.scaleFn,i.mesh.renderOrder=4,i}emit(e,t,n,r,i,a,o,s,c,l,u,d){let f=e.i;e.i=(f+1)%e.n,e.pos.setXYZ(f,t,n,r),e.vel.setXYZ(f,i,a,o),e.dat.setXYZW(f,this.clock,s,c,l),e.col.setXYZW(f,u.r,u.g,u.b,d),e.pos.needsUpdate=e.vel.needsUpdate=e.dat.needsUpdate=e.col.needsUpdate=!0}step(e,t=this.zone){let n=Math.random;for(let r=0;r<3;r++)this.emit(this.puffs,e.x+(n()-.5)*.3,.08,e.z+(n()-.5)*.3,(n()-.5)*1.1,.5+n()*.5,(n()-.5)*1.1,.45+n()*.25,.26+n()*.14,0,this.shade(dp[t]),.6)}burst(e,t=`#ffe08a`,n=18){let r=Math.random,i=mp.set(t);for(let t=0;t<n;t++){let a=t/n*6.283+r(),o=1.6+r()*2.4;this.emit(this.sparks,e.x,(e.y||0)+.6,e.z,Math.cos(a)*o,1.5+r()*3.5,Math.sin(a)*o,.6+r()*.5,.2+r()*.2,-5,i,1)}}shade(e){return mp.copy(e).multiplyScalar(1-this.night*.62)}addFire(e,t,n,r){let i={x:e,y:t,z:n,on:!0,power:1,range:10,smoke:!0,flame:.8,wait:0,...r};return this.fires.push(i),i}ripple(e,t){let n=this.u.uRip.value;n[this.rip=((this.rip??-1)+1)%n.length].set(e,t,this.clock)}waterMaterial(e=`water`){let t=e===`ice`,n=new ia({color:`#fff`});return n.onBeforeCompile=e=>{Object.assign(e.uniforms,this.u),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vP, vW; varying float vR;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vP = uv * 2. - 1.; vW = (modelMatrix * vec4(position, 1.)).xz; vR = min(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz));`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        varying vec2 vP, vW; varying float vR; uniform float uT, uNight, uRain; uniform vec3 uSky, uSun, uRip[6]; uniform sampler2D uNoise;
        vec2 h2(vec2 p){ return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
        vec2 cell(vec2 p, float t){ vec2 n = floor(p), f = fract(p); float a = 9., b = 9.; for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 g = vec2(float(x), float(y)), o = h2(n + g); o = .5 + .42 * sin(t + 6.283 * o); float d = length(g + o - f); if (d < a) { b = a; a = d; } else b = min(b, d); } return vec2(a, b - a); }`).replace(`#include <color_fragment>`,`#include <color_fragment>
        float edge = (1. - length(vP)) * vR, wob = texture2D(uNoise, vW * .06 + uT * .012).r, spark = 0., ring = 0.;
        for (int i = 0; i < 6; i++) { float t = uT - uRip[i].z; if (t < 2.6) { float d = length(vW - uRip[i].xy); ring += (smoothstep(.13, 0., abs(d - t * 1.25)) + .6 * smoothstep(.1, 0., abs(d - t * 1.25 + .45))) * (1. - t / 2.6) * step(.45, d + t); } }
        if (uRain > .01) { vec2 q = vW * 1.5; vec2 n = floor(q), h = h2(n); float t = fract(uT * .9 + h.x * 9.); ring += smoothstep(.07, 0., abs(length(fract(q) - .3 - h * .4) - t * .3)) * (1. - t) * uRain * .8; }
        ${t?`
        vec2 c = cell(vW * .55, 0.), c2 = cell(vW * 1.7 + 9., 0.); float crack = smoothstep(.045, 0., c.y) * .8 + smoothstep(.03, 0., c2.y) * .28;
        vec3 col = mix(vec3(.44, .76, .88), vec3(.24, .56, .77), smoothstep(.3, 3.2, edge + wob)); col = mix(col, vec3(.88, .97, 1.), crack * .75);
        col = mix(col, vec3(.95, .98, 1.), smoothstep(1.25, .15, edge + wob * .7 - .25)); col += smoothstep(.06, 0., abs(fract((vW.x + vW.y) * .13 + uT * .03) - .5)) * .12 + ring * .3;
        vec2 g = cell(vW * 3.1, 0.); spark = smoothstep(.09, .02, g.x) * pow(.5 + .5 * sin(uT * 1.3 + dot(floor(vW * 1.3), vec2(3., 7.))), 8.);`:`
        vec2 q = vW + (wob - .5) * 1.2; float a = cell(q * .85 + uT * .08, uT * .8).y, b = cell(q * 1.5 - uT * .06, uT * 1.1).y;
        vec3 col = mix(vec3(.3, .78, .8), vec3(.03, .27, .54), smoothstep(.1, 3., edge + wob * .8)); col = mix(col, vec3(.62, .93, .97), smoothstep(.09, .02, a) * .24 + smoothstep(.08, .01, b) * .12);
        float foam = smoothstep(.09, .0, edge - .02 - wob * .3) + smoothstep(.09, 0., abs(edge - .6 - .2 * sin(uT * .9 + wob * 9.))) * .5 * smoothstep(.35, .6, wob); col = mix(col, vec3(.96, 1., 1.), clamp(foam + ring * .8, 0., 1.));
        vec2 g = cell(vW * 2.4 + uT * .1, uT * .7); spark = smoothstep(.1, .03, g.x) * smoothstep(.55, .72, texture2D(uNoise, vW * .11 - uT * .02).r);`}
        diffuseColor.rgb = col;`).replace(`#include <opaque_fragment>`,`outgoingLight = mix(outgoingLight, uSky, .16) + uSun * spark * .9;
#include <opaque_fragment>
gl_FragColor.a = 1. + spark * .8;`)},n.customProgramCacheKey=()=>`pond-`+e,n.defines={USE_UV:``},n}setQuality(e){this.lite=e===`low`;let t=this.lite?ip/2:ip,n=this.sun.shadow;this.drops.geometry.setDrawRange(0,this.lite?700:1600),n.mapSize.x!==t&&(n.mapSize.set(t,t),n.map?.dispose(),n.map=null)}shared=null;setRain(e,t=30){this.raining=e,this.weatherIn=t}get isNight(){return this.time<.23||this.time>.87}get label(){return this.zone===4?`Twilight`:this.raining?`Light rain`:lp.find(e=>this.time<e[0])[1]}update(e,{pos:t,zone:n,moving:r=!1,running:i=!1,active:a=!0,camera:o}={}){this.clock+=e;let s=this.u;if(s.uT.value=this.clock,this.shared){let e=this.shared();this.time=e.time,this.raining=e.rain}else if(a&&(this.time=(this.time+e/ep*this.speed*(this.isNight?1.5:1))%1,(this.weatherIn-=e)<0)){let e=!this.raining&&n<2&&Math.random()<.4;this.raining=e,this.weatherIn=e?24+Math.random()*12:70+Math.random()*90}let c=this.first||Math.hypot(t.x-this.at.x,t.z-this.at.z)>15;this.first=!1,this.at.copy(t),this.zone=n;let l=this.weights,u=c?1:Math.min(1,e*1.4),d=0;for(let e=0;e<6;e++)l[e]+=((e===n)-l[e])*u,d+=l[e];for(let e=0;e<6;e++)l[e]/=d;this.rain+=((this.raining&&n<2?1:0)-this.rain)*(c?1:Math.min(1,e*.7));let f=this.rain,p=l[4],m=this.time,h=1;for(;cp[h].t<m;)h++;let g=cp[h-1],_=cp[h],v=sp(g.t,_.t,m),y=(e,t)=>e+(t-e)*v,b=y(g.night,_.night),x=y(g.gold,_.gold)*(1-p)*(1-f*.7),S=this.night=b*(1-p)+.55*p;s.uNight.value=S,s.uRain.value=f;let C=this.scene.fog.color.setRGB(0,0,0);for(let e=0;e<6;e++){let t=this.zoneSky[e],n=l[e];C.r+=t.r*n,C.g+=t.g*n,C.b+=t.b*n}C.lerp(mp.lerpColors(g.sky,_.sky,v),y(g.mix,_.mix)*(1-p)),C.lerp(mp.set(`#8fa6b5`).multiplyScalar(1-S*.8),f*.5),this.scene.background.copy(C),this.top.copy(C).multiply(mp.setRGB(.42,.62,.95)).multiplyScalar(1-S*.45);let w=0,T=0;for(let e=0;e<6;e++)w+=up[e][0]*l[e],T+=up[e][1]*l[e];this.scene.fog.near=w-f*5,this.scene.fog.far=T-f*6;let ee=sp(0,.018,Math.abs(m-tp))*sp(0,.018,Math.abs(m-np)),E=(1-l[1]*.12)*(1-f*.45);this.sun.color.lerpColors(g.sun,_.sun,v).lerp(mp.set(`#ffc9d8`),p),this.sun.intensity=y(g.sunI,_.sunI)*ee*E*(1-p)+2.1*p,this.hemi.color.lerpColors(g.hemi,_.hemi,v).lerp(mp.set(`#a99cf0`),p),this.hemi.intensity=(y(g.hemiI,_.hemiI)+(1-ee)*.5)*(1-p)+1.75*p;let D=this.hemi.groundColor.setRGB(0,0,0);for(let e=0;e<6;e++){let t=this.zoneGround[e],n=l[e];D.r+=t.r*n,D.g+=t.g*n,D.b+=t.b*n}D.lerp(this.hemi.color,.35),this.aim(t,m,p),this.lamp.position.set(t.x+.4,1.7,t.z+.5),this.lamp.intensity=S*15*(1+Math.sin(this.clock*7)*.04);let te=null,O=1e9,k=0;for(let n of this.fires){if(!n.on)continue;let r=Math.hypot(n.x-t.x,n.z-t.z);r<O&&(O=r,te=n),r<60&&n.flame&&k<12&&this.fireAt.setXYZW(k++,n.x,n.y,n.z,n.flame),r<40&&this.burn(n,e)}this.flame.geometry.instanceCount=k,this.flame.visible=k>0,this.fireAt.needsUpdate=!0,te?(this.fireLight.position.set(te.x,te.y+1.3,te.z),this.fireLight.distance=te.range,this.fireLight.intensity=te.power*(7+12*S)*(.92+Math.sin(this.clock*11)*.05+Math.sin(this.clock*17.3)*.04)):this.fireLight.intensity=0;let A=s.uC.value.set(t.x+it.value.x*5,0,t.z+it.value.y*5),ne=this.f,j=1-S,re=1-f,ie=(e,t)=>{e.amt.value=t,e.visible=t>.01};o&&(A.x+=(o.position.x+it.value.x*10-t.x)*.3*Math.abs(it.value.y)),ie(ne.petals,l[0]*(.35+.65*j)*(1-f*.5)),ie(ne.pollen,l[0]*re*(.4+.6*x+.3*j)),ie(ne.flies,op(l[1]*(.25+.75*S)+l[0]*sp(.5,1,S)*.45+l[5]*(.35+.65*S))*re),ie(ne.dust,l[2]);for(let e of this.veils){let t=e.material.uniforms,n=l[1]*.34+l[2]*.2+l[3]*.24+p*.24+f*l[0]*.2;t.uAmt.value=n,t.uCol.value.copy(C).lerp(mp.set(`#fff`),.35*j+.06),t.uDrift.value=1+l[2]*4+l[3]*2,e.visible=n>.01&&!(this.lite&&e===this.veils[1])}ie(ne.snow,l[3]),ie(ne.embers,p),ie(ne.stars,p);for(let e of[ne.petals,ne.dust,ne.snow])e.material.uniforms.uA.value=(e.base??=e.material.uniforms.uA.value)*(1-S*.55);this.bugs.material.uniforms.uAmt.value=l[0]*sp(.6,1,j)*re,this.bugs.visible=this.bugs.material.uniforms.uAmt.value>.01,this.drops.visible=f>.01,this.cloud.material.uniforms.uAmt.value=.3*(1-S*.6)*(1-f*.6)*(1-p*.6),r&&a&&i&&(this.puffT=(this.puffT||0)-e)<0&&(this.puffT=.16,this.step(t,n));let ae=this.look;ae.bloom=.75+S*.45,ae.saturation=1.09+x*.06-f*.12-l[2]*.03,ae.contrast=.14+x*.06-S*.05,ae.vignette=.16+S*.12+x*.04,ae.haze=l[2]*j,ae.flare=x*.3+(1-x)*j*re*.05,ae.flareColor.copy(this.sun.color),ae.tint.setRGB(1+x*.04,1,1-x*.05),ae.shadow.setRGB(.012*x+.012*p,.004*S,.022*x+.045*S)}aim(e,t,n){let r=this.u.uDir.value;if(t>tp&&t<np){let e=(t-tp)/.64*Math.PI;r.set(Math.cos(e),.48+Math.sin(e)*.9,.55)}else r.set(-.55,1,.5);n>0&&r.lerp(hp.set(-.75,.85,.5),n),r.normalize();let i=48/this.sun.shadow.mapSize.x,a=gp.set(r.z,0,-r.x).normalize(),o=_p.crossVectors(r,a),s=hp.set(e.x+it.value.x*4,0,e.z+it.value.y*4),c=s.dot(a),l=s.dot(o);s.addScaledVector(a,Math.round(c/i)*i-c).addScaledVector(o,Math.round(l/i)*i-l),this.sun.target.position.copy(s),this.sun.position.copy(s).addScaledVector(r,60),this.sun.target.updateMatrixWorld()}burn(e,t){if(e.wait-=t,e.wait>0)return;e.wait=.13;let n=Math.random,r=e.x+(n()-.5)*.4,i=e.z+(n()-.5)*.4;this.emit(this.sparks,r,e.y+.5,i,(n()-.5)*.9,1+n()*1.2,(n()-.5)*.9,.9+n()*.9,.1+n()*.09,.7,n()<.5?yp:bp,1),e.smoke&&(e.k=!e.k)&&this.emit(this.puffs,r,e.y+1,i,.25+n()*.3,1.3,(n()-.5)*.3,2.4+n(),.55+n()*.3,.25,this.shade(xp),.2)}dispose(){this.noise.dispose(),this.scene.remove(this.lamp,this.fireLight);for(let e of[...this.scene.children])e.material?.uniforms?.uNoise===this.u.uNoise&&(e.removeFromParent(),e.geometry.dispose(),e.material.dispose())}},mp=new P,hp=new z,gp=new z,_p=new z,vp=new ni,yp=ap(`#ffb03a`),bp=ap(`#ff7430`),xp=ap(`#d9d4d6`),Sp={Run:`M13.500 2.500a2.300 2.300 0 1 1 0 4.600 2.300 2.300 0 0 1 0-4.600zM9.500 7.500l4.500.7 2 3.300 3.500.8-.4 2-4.300-.9-1.200-1.700-1 3.200 3 2.600.6 4.500h-2.300l-.6-3.500-3.300-2.700-1.500 3.200-4.800.8-.4-2.100 3.700-.7 2.500-6.200-1.700.7-1 2.500-2-.7 1.400-3.700z`,Team:`M12 11.2c-3 0-6 3.300-6 6.200 0 2 1.500 3 3.200 3 1.100 0 1.800-.5 2.800-.5s1.700.5 2.800.5c1.700 0 3.200-1 3.200-3 0-2.900-3-6.200-6-6.200zM5 8.300c-1.300.3-2 1.800-1.600 3.300.4 1.500 1.700 2.400 3 2.100 1.300-.3 2-1.800 1.600-3.300-.4-1.500-1.700-2.400-3-2.100zm14 0c-1.300-.3-2.600.6-3 2.100-.4 1.500.3 3 1.600 3.300 1.300.3 2.600-.6 3-2.100.4-1.500-.3-3-1.600-3.300zM9.200 3.200C7.800 3.400 7 5 7.200 6.700c.2 1.700 1.400 2.900 2.800 2.700 1.400-.2 2.200-1.800 2-3.500-.2-1.700-1.400-2.900-2.800-2.700zm5.600 0c-1.400-.2-2.600 1-2.800 2.700-.2 1.700.6 3.300 2 3.500 1.400.2 2.600-1 2.800-2.700.2-1.700-.6-3.300-2-3.500z`,Bag:`M8 6a4 4 0 0 1 8 0h1.500A2.500 2.500 0 0 1 20 8.500V19a2.500 2.500 0 0 1-2.500 2.500h-11A2.500 2.500 0 0 1 4 19V8.500A2.500 2.500 0 0 1 6.500 6zm2 0h4a2 2 0 0 0-4 0zm-3 7v5h10v-5h-3.500v1.500h-3V13z`,Guide:`M4 4.500A2.500 2.500 0 0 1 6.500 2H20v15H6.500c-.6 0-1 .4-1 1s.4 1 1 1H20v3H6.500A2.500 2.500 0 0 1 4 19.500zM8 6v2.200h8V6zm0 4v2h5.500v-2z`,Quests:`M12 2l2.900 6.300 6.900.8-5.100 4.700 1.400 6.800L12 17.200l-6.100 3.400 1.400-6.800L2.200 9.100l6.900-.8z`,Online:`M8.500 4a3.500 3.500 0 1 1 0 7 3.500 3.500 0 0 1 0-7zm8 1.500a2.700 2.700 0 1 1 0 5.400 2.700 2.700 0 0 1 0-5.400zM2 19c0-3.600 2.900-6 6.500-6s6.500 2.400 6.500 6v1H2zm14.600 1v-1c0-2-.7-3.800-1.900-5.200.6-.2 1.200-.3 1.800-.3 3 0 5.500 2 5.500 5V20z`,Settings:`M10.200 2h3.600l.5 2.600 1.800.8 2.200-1.500 2.500 2.500-1.500 2.200.8 1.800 2.600.5v3.600l-2.600.5-.8 1.800 1.500 2.200-2.500 2.500-2.200-1.500-1.800.8-.5 2.600h-3.600l-.5-2.600-1.800-.8-2.200 1.500-2.500-2.500 1.500-2.200-.8-1.800L1.300 14v-3.600l2.600-.5.8-1.800-1.500-2.200 2.500-2.500 2.200 1.500 1.800-.8zM12 8.700a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z`,Look:`M8.500 3L3 5.500 1.500 11l3.500 1V21h14v-9l3.500-1L21 5.500 15.500 3a3.500 3.500 0 0 1-7 0z`,Close:`M5.600 3.500L12 9.900l6.400-6.400 2.100 2.100-6.400 6.400 6.400 6.400-2.100 2.100-6.400-6.400-6.400 6.400-2.100-2.100L9.900 12 3.500 5.600z`,Map:`M2.500 5.500l6.200-2.700 6.600 2.500 6.200-2.700v15.900l-6.200 2.700-6.600-2.500-6.200 2.700zM9.700 5.400v11.300l4.600 1.800V7.200z`,Home:`M12 2.500l10 8.700-1.700 1.900-1.300-1.100V21h-5.500v-6h-3v6H5v-9l-1.300 1.100L2 11.200z`,Title:`M3.500 3H13v2.600H6.300v12.800H13V21H3.500zM15.200 6.800l5.800 5.200-5.800 5.200v-3.700H9v-3h6.200z`,Menu:`M3 5h18v3H3zm0 5.500h18v3H3zM3 16h18v3H3z`,Say:`M4.500 3h15A2.500 2.500 0 0 1 22 5.500v9a2.500 2.500 0 0 1-2.500 2.500H12l-5 4.500V17H4.500A2.500 2.500 0 0 1 2 14.500v-9A2.500 2.500 0 0 1 4.500 3z`,Sound:`M3 9h4l5.500-5v16L7 15H3zm12-1.500c2 1 3 2.600 3 4.500s-1 3.500-3 4.500zm0-4.500c4 1.200 6.500 4.700 6.500 9s-2.500 7.800-6.500 9v-2.600c2.500-1.100 4-3.500 4-6.400s-1.500-5.300-4-6.400z`,Mute:`M3 9h4l5.500-5v16L7 15H3zm11.500 1.200l1.700-1.700 2 2 2-2 1.700 1.700-2 2 2 2-1.700 1.700-2-2-2 2-1.700-1.700 2-2z`,Coin:`M12 2.500a9.500 9.500 0 1 1 0 19 9.500 9.500 0 0 1 0-19zm0 4L9 10v4.500A1.500 1.500 0 0 0 10.500 16h3a1.500 1.500 0 0 0 1.500-1.500V10z`,Heart:`M12 21C5 15.500 2 12.200 2 8.300 2 5.300 4.300 3 7.200 3c1.900 0 3.700 1 4.800 2.600C13.100 4 14.900 3 16.800 3 19.700 3 22 5.300 22 8.300c0 3.900-3 7.200-10 12.700z`,Dice:`M5 2h14a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3zm2.500 3.500a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm4.500 4.500a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm4.500 4.500a2 2 0 1 0 0 4 2 2 0 0 0 0-4z`,Undo:`M9 3v4.500h5a6.500 6.500 0 0 1 0 13H6v-3h8a3.500 3.500 0 0 0 0-7H9V15L2.500 9z`,Store:`M4 2.500h16l2 6.500a3 3 0 0 1-2 2.800V20a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 20v-8.200A3 3 0 0 1 2 9zM12 12.700l-1.100 2.400-2.600.3 1.900 1.800-.5 2.600 2.300-1.300 2.300 1.300-.5-2.600 1.900-1.800-2.600-.3z`,Lock:`M7 10V7.500a5 5 0 0 1 10 0V10h1.500A1.500 1.500 0 0 1 20 11.500v8a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 19.500v-8A1.500 1.500 0 0 1 5.500 10zm2.600 0h4.800V7.500a2.400 2.400 0 0 0-4.800 0z`,Ideas:`M12 2a7 7 0 0 1 4 12.700V17H8v-2.300A7 7 0 0 1 12 2zM8.500 18.500h7V20l-1.500 2h-4l-1.500-2z`,Face:`M12 2.500a9.500 9.500 0 1 1 0 19 9.500 9.500 0 0 1 0-19zM8.500 8.500a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3zm7 0a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3zM7 14c1 2.500 2.800 3.700 5 3.700s4-1.200 5-3.700z`,Hair:`M12 2c5 0 8.500 3.500 8.500 8.500 0 3 .5 6 1.500 9-2 .8-3.500.8-5 0 .6-2.600.7-5 .3-7.500-3.300 0-6.300-1.200-8.300-3.500-.8 1.600-1.700 2.700-2.500 3.300-.2 2.600 0 5.100.6 7.700-1.500.8-3 .8-5.100 0 1-3 1.500-6 1.500-9C3.500 5.500 7 2 12 2z`,Hat:`M12 4c4 0 6 2.500 6.500 8.500 2.200.6 3.500 1.500 3.500 2.700 0 2.200-4.500 3.800-10 3.800S2 17.400 2 15.200c0-1.200 1.300-2.100 3.500-2.700C6 6.500 8 4 12 4z`,Extras:`M12 2.500l2.200 2.700h5.300L18 12l-4.200 1.500V21L12 19l-1.800 2v-7.500L6 12 4.500 5.200h5.300z`,Plain:`M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16z`,Leaf:`M20.500 3.500C21 13 17 19 10.500 19c-1.600 0-3-.4-4.200-1.100L4 20.500l-1.500-1.500L5 16.300C2.500 10 8.500 4 20.500 3.500zM8 14.500c2-3.500 5-5.500 8.500-6.500-4 .3-7.500 2.500-9.500 5.500z`,Water:`M12 2c4.500 5.500 7 9 7 12.500a7 7 0 0 1-14 0C5 11 7.500 7.500 12 2z`,Ember:`M13 1.500c.5 4 5.500 6.500 5.500 13A6.500 6.500 0 0 1 12 21.500a6.500 6.500 0 0 1-6.500-7c0-3 1.500-5 3-6.500.2 1.700.8 2.700 2 3.200C10 7.500 11 4 13 1.500z`,Spark:`M14 1.500L4.500 13.500H11L9.500 22.500 19.500 10H13z`,Frost:`M10.700 2h2.600v3.500l2.500-1.800 1.300 2-3.800 2.700v1.400l1.300-.7.500-4.600 2.300.2-.2 3.100 3-1.700 1.300 2.200-3 1.700 2.800 1.400-1 2.100-4.300-1.900-1.200.7 1.200.7 4.300-1.900 1 2.100-2.800 1.400 3 1.700-1.300 2.200-3-1.700.2 3.100-2.300.2-.5-4.600-1.300-.7v1.400l3.800 2.700-1.300 2-2.500-1.800V22h-2.600v-3.500l-2.500 1.800-1.300-2 3.800-2.700v-1.400l-1.300.7-.5 4.600-2.300-.2.2-3.100-3 1.700-1.300-2.200 3-1.700L2.900 12.700l1-2.100 4.300 1.900 1.200-.7-1.200-.7-4.300 1.900-1-2.100L5.700 9.500l-3-1.700L4 5.600l3 1.700-.2-3.100L9.100 4l.5 4.600 1.300.7V7.900L7.100 5.200l1.300-2 2.300 1.800z`,Stone:`M8 4.500l7-1.500 6 7-2 8.500-9 2.500L2.500 16l1-7z`,Light:`M12 6.500a5.500 5.500 0 1 1 0 11 5.500 5.500 0 0 1 0-11zM11 1h2v3.500h-2zM11 19.500h2V23h-2zM1 11h3.500v2H1zM19.500 11H23v2h-3.500zM4.900 3.500l2.500 2.500L6 7.400 3.500 4.900zM18 16.600l2.500 2.500-1.400 1.400-2.500-2.500zM19.100 3.500l1.400 1.400L18 7.400 16.600 6zM6 16.600L7.400 18l-2.500 2.500-1.400-1.400z`,Mystic:`M15.500 2.500A8.500 8.500 0 1 0 21.500 16 7.500 7.500 0 0 1 15.500 2.500zM18 6l.8 1.700 1.700.8-1.700.8L18 11l-.8-1.700-1.700-.8 1.700-.8z`},Cp=(e,t=``)=>{let n=document.createElement(`i`);return n.className=`ic ${t}`,n.ariaHidden=`true`,n.innerHTML=`<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="${Sp[e]}"/></svg>`,n},wp=(e,t)=>1-Math.exp(-e*t),Tp=(e,t)=>new ia({color:e,...t}),Ep=(e,t,n=0,r=0,i=0)=>{let a=new L(e,t);return a.position.set(n,r,i),a.castShadow=a.receiveShadow=!0,a};function em(e){let t=new bt;if(e===`lantern`||e===`bright`){let n=e===`bright`,r=y(n?`#fff0b8`:`#ffc24d`);if(r.scale.setScalar(1.75),r.position.y=.42,n&&r.traverse(e=>{e.isMesh&&e!==r.glass&&(e.material=Tp(`#c98a2b`))}),t.add(r),n)for(let e=0;e<4;e++){let n=e*1.571+.785;t.add(Ep(new ur(.018,.018,.46,6),Tp(`#c98a2b`),Math.sin(n)*.25,.42,Math.cos(n)*.25))}}else if(e===`berry`||e===`bigberry`){let n=e===`berry`?[`#ff8a2b`,`#ffc04d`]:[`#5b6be0`,`#a9b8ff`];for(let[r,i,a,o]of e===`berry`?[[0,.42,0,.36]]:[[-.17,.3,.06,.26],[.2,.32,0,.27],[.02,.62,-.05,.25]])t.add(Ep(new A(o,3),new at({color:n[0],specular:n[1],shininess:34}),r,i,a));for(let n=0;n<5;n++){let r=n*1.257,i=Ep(new le(.16,8,5),Tp(`#4f9a45`),Math.sin(r)*.12,e===`berry`?.77:.86,Math.cos(r)*.12);i.scale.set(.5,.2,1.1),i.rotation.set(.35,r,0),t.add(i)}t.add(Ep(new ur(.025,.035,.17,6),Tp(`#6b4a2f`),0,e===`berry`?.85:.94))}else if(e===`herb`){for(let e=0;e<7;e++){let n=e*.9,r=Ep(new le(.3,10,6),Tp(e%2?`#58b368`:`#8ad27a`));r.scale.set(.34,1.25,.1),r.position.set(Math.sin(n)*.17,.52+e%3*.06,Math.cos(n)*.17),r.rotation.set(Math.cos(n)*.5,n,0),t.add(r)}t.add(Ep(new pt(.11,.035,6,14),Tp(`#e6b35c`),0,.2)),t.children.at(-1).rotation.x=1.571}else{let e=new at({color:`#d8f4ff`,transparent:!0,opacity:.32,shininess:90,specular:`#ffffff`,depthWrite:!1}),n=[[0,0],[.3,.02],[.35,.14],[.35,.46],[.14,.64],[.13,.82],[.17,.84]].map(e=>new _n(...e));t.add(Ep(new ar(n.slice(0,4).map(e=>new _n(e.x*.9,e.y*.86+.03)).concat(new _n(0,.43)),22),new Ci({color:`#ff4f6d`}))),yf(t.children[0],.7),t.add(Ep(new ar(n,22),e)),t.children[1].castShadow=!1,t.add(Ep(new ur(.12,.1,.16,10),Tp(`#b98352`),0,.9))}return t}var tm={full:{y:.98,h:2.45,w:1.5},head:{y:1.4,h:1.35,w:1.3},body:{y:1.04,h:2.05,w:1.5},item:{y:.95,h:1.9,w:1.3}},H=new class{constructor(){this.on=!1,this.t=0,this.spin=this.vel=0,this.want=null,this.hop=1,this.pop=1,this.frame={...tm.full},this.goal=tm.full,this.accent=new P(`#ffc24d`),this.aim=this.accent.clone(),this.sparks=[],this.look={bloom:1.05,saturation:1.1,contrast:.16,vignette:.32,tilt:0}}build(){let e=this.scene=new pe;e.fog=new se(`#10152f`,9,24),this.cam=new fr(30,1,.1,80),this.hemi=new et(`#8fa6e8`,`#3b4a3c`,1.5),this.key=new rt(`#ffe2b0`,3),this.key.position.set(3.2,5.5,5),this.key.castShadow=!0,this.key.shadow.mapSize.set(1024,1024),this.key.shadow.normalBias=.03,this.key.shadow.radius=5,Object.assign(this.key.shadow.camera,{left:-3.4,right:3.4,top:4,bottom:-2,far:16}),this.rim=new fe(`#ffc24d`,30,12,1.7),this.rim.position.set(-2.4,2.8,-2.6),e.add(this.hemi,this.key,this.rim),this.sky=new L(new le(40,32,20),new M({side:1,depthWrite:!1,fog:!1,uniforms:{t:{value:0},c:{value:this.accent}},vertexShader:`varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec3 p; uniform float t; uniform vec3 c; float h(vec2 q){ return fract(sin(dot(q, vec2(41.3, 289.1))) * 45758.5); }
        void main(){ vec2 q = vec2(atan(p.x, -p.z), p.y); vec3 k = mix(vec3(.006, .010, .035), vec3(.022, .035, .105), smoothstep(-.1, .55, 1. - q.y)); k += c * exp(-dot(q - vec2(0., .12), q - vec2(0., .12)) * 5.) * .30;
          for (int l = 0; l < 2; l++) { float s = 5. + float(l) * 4.; vec2 g = q * s + vec2(t * .03 * (1. + float(l)), t * .05), i = floor(g), f = fract(g) - .5; float r = h(i + float(l) * 9.); vec2 o = (vec2(h(i + 3.), h(i + 7.)) - .5) * .5; float d = length(f - o), z = .1 + .16 * r; k += mix(vec3(1., .66, .26), c, .5) * smoothstep(z, z * .82, d) * step(.62, r) * .055 * (.6 + .4 * sin(t * (.4 + r) + r * 20.)); }
          gl_FragColor = vec4(k, 1.);
#include <colorspace_fragment>
 }`})),e.add(this.sky);let t={name:`show`,leaf:`#2c6a5e`,leaf2:`#4a8a62`,ground:`#2f6b52`,rock:`#6a6f8d`,dirt:`#6d5a4c`},n=new ra,r=9,i=()=>(r=r*16807%0x7fffffff)/0x7fffffff,a=Ep(new h(26,48),Tp(`#24513f`));a.rotation.x=-Math.PI/2,a.position.y=-.34,e.add(a);let o=Tp(`#8d86a8`),s=Tp(`#5a5478`);for(let[t,n,r,i]of[[1.62,-.24,.24,s],[1.36,-.06,.12,o]])e.add(Ep(new ur(t,t*1.05,r,40),i,0,n,0));this.halo=new L(new pt(1.47,.028,8,80),new Ci({color:`#ffc24d`})),this.halo.rotation.x=Math.PI/2,this.halo.position.y=-.1,yf(this.halo,1.5),e.add(this.halo);for(let e=0;e<46;e++){let e=i()*6.283,r=1.9+i()*3.4,a=Math.sin(e)*r,o=Math.cos(e)*r;o>2.4||n.add([`grass`,`grass_large`,`flower_purpleA`,`flower_yellowA`,`mushroom_redGroup`,`plant_bush`,`grass`][Math.floor(i()*7)],t,a,o,1.1+i()*.9,i()*6,``,-.34)}for(let e=0;e<34;e++){let r=-1.75+e/33*3.5,a=6+i()*6;n.add([`tree_pineTallA`,`tree_pineRoundA`,`tree_oak`,`tree_fat`][Math.floor(i()*4)],t,Math.sin(r)*a*1.35,-Math.cos(r)*a,2.6+i()*1.8,i()*6,``,-.34)}for(let[e,r,i]of[[-2.7,-1.6,`rock_largeA`],[2.9,-2,`stump_round`],[3.6,-.6,`log`],[-3.7,-.4,`rock_smallA`]])n.add(i,t,e,r,1.5,e,``,-.34);n.build(e),e.traverse(e=>{e.isInstancedMesh&&(e.castShadow=!1)}),this.lamps=[];let c=[];for(let e=0;e<=28;e++){let t=e/28;c.push(new z((t-.5)*13,4-Math.sin(t*Math.PI*3)**2*.55+Math.abs(t-.5)*.8,-3.2-Math.sin(t*3.14)))}e.add(new L(new D(new st(c),60,.018,5),Tp(`#3a2f4e`)));for(let t of[3,7,11,14,18,22,25]){let n=y(t%2?`#ffc24d`:`#ffa43d`),r=c[t],i=new bt;i.position.copy(r),n.position.y=-.52,n.scale.setScalar(1.5),i.add(n),yf(n,1.2),e.add(i),this.lamps.push(i)}let l=new Float32Array(180),u=new Float32Array(60);for(let e=0;e<60;e++)l.set([(i()-.5)*12,i()*3.6,-i()*6+1.5],e*3),u[e]=i()*6.28;let d=new yt;d.setAttribute(`position`,new Ti(l,3)),d.setAttribute(`ph`,new Ti(u,1)),this.flies=new ge(d,new M({transparent:!0,depthWrite:!1,blending:2,uniforms:{t:{value:0},c:{value:this.accent}},vertexShader:`attribute float ph; uniform float t; varying float a; void main(){ vec3 p = position + vec3(sin(t * .5 + ph) * .5, sin(t * .8 + ph * 2.) * .3, cos(t * .4 + ph) * .4); a = pow(.5 + .5 * sin(t * 1.4 + ph * 5.), 3.); vec4 m = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * m; gl_PointSize = 90. / -m.z; }`,fragmentShader:`varying float a; uniform vec3 c; void main(){ float d = length(gl_PointCoord - .5); gl_FragColor = vec4(mix(c, vec3(1., .85, .5), .5) * smoothstep(.5, 0., d) * smoothstep(.5, 0., d) * a, 0.); }`})),this.flies.frustumCulled=!1,e.add(this.flies);let f=e=>{let t=document.createElement(`canvas`);t.width=t.height=64;let n=t.getContext(`2d`);if(n.fillStyle=`#fff`,e)n.translate(32,34),n.beginPath(),n.moveTo(0,20),n.bezierCurveTo(-34,-4,-18,-28,0,-10),n.bezierCurveTo(18,-28,34,-4,0,20),n.fill();else{n.translate(32,32),n.beginPath();for(let e=0;e<8;e++){let t=e%2?8:28,r=e*.785;n.lineTo(Math.sin(r)*t,Math.cos(r)*t)}n.fill()}return new aa(t)};this.tex=[f(0),f(1)],this.root=new bt,e.add(this.root)}open(e){this.scene||this.build(),this.on=!0,e&&this.hold(e)}close(){this.on=!1,this.clear(),this.key_=null,this.slot=null;for(let e of this.sparks)e.removeFromParent();this.sparks=[]}clear(){let e=this.subject;this.subject=null,e&&(e.update&&e.dispose(),(e.root||e).removeFromParent())}hold(e,t){this.slot=e;let n=null,r=0;e.onpointerdown=t=>{n=t.clientX,r=0,this.want=null,e.setPointerCapture(t.pointerId)},e.onpointermove=e=>{if(n===null)return;let t=e.clientX-n;r+=Math.abs(t),n=e.clientX,this.spin+=t*.012,this.vel=t*.45},e.onpointerup=()=>{n!==null&&r<7&&(this.pat(),(t||this.ontap)?.()),n=null},e.onpointercancel=()=>{n=null}}set(e,t,{color:n=`#ffc24d`,frame:r=`full`,yaw:i=.3,quiet:a=!1}={}){if(this.aim.set(n),this.goal=typeof r==`string`?tm[r]:r,this.key_===e)return;let o=!this.subject;this.key_=e,this.clear(),this.subject=t(),this.root.add(this.subject.root||this.subject),a||(this.pop=0,this.spin=i-(o?0:1.1),this.want=i,this.vel=0,o||this.burst(0,8))}creature(e,{shadow:t=!1,form:n=0,up:r=null}={}){if(!N(e)){let i=this.key_=`wait ${e}`;this.clear(),de([e]).then(()=>{this.key_===i&&this.creature(e,{shadow:t,form:n,up:r})}).catch(()=>{});return}this.set(`c${e}${t}${n||``}${r||``}`,()=>{let i=new sn(e,1.75,n,r);return t&&(i.mat.color.setScalar(0),i.mat.emissive.set(`#141a3c`),i.mat.map=null,i.mat.vertexColors=!1),i},{color:t?`#8792c4`:E[n]?.color||Cr[B[e].type].color,frame:`full`,yaw:.35});let i=this.subject.p.width*1.75,a=1+(this.subject.height/1.75-1)*.62;this.goal={y:(this.subject.flies?1.05:.9)*a,h:2.35*a,w:Math.max(1.5,i*1.12)}}person(e,{frame:t=`full`,yaw:n=.3,color:r,emote:i,keep:a=!1,role:o=`hero`}={}){let s=this.key_,c=`p`+e.join()+o;this.set(c,()=>{let t=new Tn(e,o===`hero`,o);return yf(t.root),t},{frame:t,yaw:n,color:r||e[0],quiet:a}),i&&s!==c&&this.subject.emote(i)}item(e){this.set(`i`+e,()=>{let t=em(e);return yf(t),t.scale.setScalar(1.35),t.userData.float=!0,t},{frame:`item`,color:{lantern:`#ffb23d`,bright:`#ffe08a`,berry:`#ff8a2b`,bigberry:`#6f7ff0`,herb:`#58b368`,tonic:`#ff4f6d`}[e]})}turn(e,t){this.want=e,this.vel=0,t&&(this.goal=tm[t])}pat(){this.hop=0,this.subject?.emote&&this.subject.emote(Math.random()<.5?`wave`:`cheer`),this.burst(+!!this.subject?.p,7)}burst(e,t){if(!matchMedia(`(prefers-reduced-motion: reduce)`).matches)for(let n=0;n<t;n++){let t=new nt(new da({map:this.tex[e],color:e?`#ff7d93`:this.aim,transparent:!0,depthWrite:!1})),n=Math.random()*6.28;t.position.set(Math.sin(n)*.6,.8+Math.random()*.7,Math.cos(n)*.4+.5),t.userData={v:new z(Math.sin(n)*1.1,1.1+Math.random(),Math.cos(n)*.4),life:0,max:.9+Math.random()*.5,size:.13+Math.random()*.13},this.scene.add(t),this.sparks.push(t)}}update(e){this.t+=e;let t=this.t,n=innerWidth,r=innerHeight,i=this.cam,a=this.frame,o=wp(e,6);if(Ei.value.set(0,0,-.01),S.value+=e,this.accent.lerp(this.aim,wp(e,4)),this.rim.color.copy(this.accent),this.halo.material.color.copy(this.accent),this.sky.material.uniforms.t.value=this.flies.material.uniforms.t.value=t,this.lamps.forEach((e,n)=>{e.rotation.z=Math.sin(t*1.1+n*1.7)*.09}),this.want!==null){let t=Math.atan2(Math.sin(this.want-this.spin),Math.cos(this.want-this.spin));this.spin+=t*wp(e,5)}else this.spin+=this.vel*e,this.vel*=Math.exp(-e*3);this.root.rotation.y=this.spin,this.pop=Math.min(1,this.pop+e*2.6),this.hop=Math.min(1,this.hop+e*1.9);let s=this.pop,c=1-Math.exp(-6*s)*Math.cos(s*11),l=Math.abs(Math.sin(this.hop*Math.PI*2))*(1-this.hop),u=1+(l-.12*(this.hop<1))*.16;this.root.scale.set(c/Math.sqrt(u),c*u,c/Math.sqrt(u)),this.root.position.y=l*.42;let d=this.subject;d?.update?d.update(e):d?.userData.float&&(d.position.y=.3+Math.sin(t*1.6)*.07,this.want!==null&&Math.abs(this.want-this.spin)<.05&&(this.want+=e*.5));for(let t of this.sparks){let n=t.userData;n.life+=e,n.v.y-=e*1.1,t.position.addScaledVector(n.v,e);let r=n.life/n.max;t.material.opacity=Math.max(0,1-r*r),t.scale.setScalar(n.size*Math.min(1,r*6)),r>=1&&(t.removeFromParent(),t.material.dispose())}this.sparks=this.sparks.filter(e=>e.parent);for(let e of[`y`,`h`,`w`])a[e]+=(this.goal[e]-a[e])*o;let f=this.slot?.isConnected?this.slot.getBoundingClientRect():{left:0,top:0,width:n,height:r},p=2*Math.tan(i.fov*Math.PI/360),m=Math.max(a.h/Math.max(.2,f.height/r),a.w/Math.max(.12,f.width/r))/p;i.aspect=n/r,i.position.set(0,a.y+m*.13,m),i.lookAt(0,a.y,0),i.setViewOffset(n,r,n/2-(f.left+f.width/2),r/2-(f.top+f.height/2),n,r),i.updateMatrixWorld(),this.scene.fog.near=m+2,this.scene.fog.far=m+17}},nm=null,rm=new Map;function im(e,t,n,r=0){if(!nm){let e=new hd({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});e.setSize(176,176);let t=new pe,n=new rt(`#fff3dc`,2.4);n.position.set(2,3,4),t.add(new et(`#ffffff`,`#b8a8c8`,2.1),n),nm={r:e,s:t,cam:new fr(22,1,.1,30)}}let{r:i,s:a,cam:o}=nm;return a.add(e),e.rotation.y=r,o.position.set(0,t+n*.18,n/.389),o.lookAt(0,t,0),i.render(a,o),a.remove(e),i.domElement.toDataURL()}var am=(e,t,n,r,i)=>{let a=rm.get(e);return a||rm.set(e,a=im(t(),n,r,i)),a};function om(e,t,n=null){return N(e)?am(`form-${e}-${t}-${n||``}`,()=>{let r=new sn(e,1,t,n);r.update(.01);let i=Math.max(1,r.p.width*.8);return r.body.scale.setScalar(1/i/(n?r.height**.7:1)),r.root},n?.58:.52,n?1.32:1.2,-.35):xe[e]}var sm=e=>{let t=rm.get(e);return t||rm.set(e,t=im(em(e),.47,1.16,.5)),t};function cm(e,t=`head`,{role:n=`hero`,yaw:r=.35}={}){let i=e.join()+t+n+r,a=rm.get(i);if(a)return a;if(rm.size>400)for(let e of[...rm.keys()].slice(0,200))!w[e]&&!/^(home|form)-/.test(e)&&rm.delete(e);let o=new Tn(e,n===`hero`,n);o.t=1,o.update(.001);let s=t===`body`?{y:.82,h:1.45}:tm[t];return a=im(o.root,s.y,s.h,r),hr(e)&&rm.set(i,a),o.dispose(),a}var lm=Math.random,um=new En,dm=new Se,fm=new n,pm=new z,mm=new z,hm=new P,gm=[`#e8b93c`,`#d9822f`,`#b8602c`],_m=e=>e.startsWith(`tree_`)&&!e.includes(`pine`),vm=class{constructor(e,t,{n=90,near:r=17,floor:i=()=>0,size:a=.36}={}){this.near=r,this.floor=i,this.size=a,this.trees=[],this.close=[],this.look=0,this.due=0,this.on=!0;for(let{name:e,zone:n,at:r}of t.values())if(_m(e)){let t=sr[e].find(e=>e.name.startsWith(`leafs`)).geo.attributes.position,i=e.endsWith(`_fall`);for(let a of r)this.trees.push({x:a.elements[12],z:a.elements[14],m:a,geo:t,round:e.includes(`oak`)||e.includes(`detailed`)?0:1,color:i?n.leaf2:n.leaf,dry:i?.4:.5})}let o=new cr(1,.62,2,2),s=o.attributes.position,c=o.attributes.uv;for(let e=0;e<s.count;e++)s.setZ(e,Math.abs(s.getY(e))*.5-s.getX(e)**2*.5),c.setXY(e,.5+c.getX(e)*.123+.001,.978-c.getY(e)*.078);o.computeVertexNormals(),this.kind=new vn(new Float32Array(n),1),o.setAttribute(`kind`,this.kind);let l=new ia({alphaMap:he.leaves,alphaTest:.22,side:2});l.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float kind;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
vAlphaMapUv.x += kind * .125;`),e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>
diffuseColor.rgb *= texture2D(alphaMap, vAlphaMapUv).r * 1.15;`)},this.mesh=new ta(o,l,n),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,e.add(this.mesh),this.all=Array.from({length:n},()=>({t:-1})),um.makeScale(0,0,0);for(let e=0;e<n;e++)this.mesh.setMatrixAt(e,um),this.mesh.setColorAt(e,hm)}drop(e,t){let n=this.close[Math.floor(lm()*this.close.length)],r=Math.floor(lm()*n.geo.count);return t.p=new z().fromBufferAttribute(n.geo,r).applyMatrix4(n.m),t.floor=this.floor(t.p.x,t.p.z)+.03+lm()*.02,t.p.y<t.floor+.6?!1:(t.t=0,t.down=0,t.rest=5+lm()*6,t.a=lm()*6.3,t.f=1.5+lm()*1.4,t.spin=(lm()-.5)*3,t.yaw=lm()*6.3,t.drop=.55+lm()*.45,t.size=this.size*(.75+lm()*.55),t.wide=.35+lm()*.5,this.kind.setX(e,n.round+(lm()<.5?2:0)),this.kind.needsUpdate=!0,hm.set(n.color),lm()<n.dry&&hm.lerp(ym.set(gm[Math.floor(lm()*3)]),.8),hm.multiplyScalar(.95+lm()*.35),this.mesh.setColorAt(e,hm),this.mesh.instanceColor.needsUpdate=!0,!0)}update(e,t,n=0){e=Math.min(e,.05),(this.look-=e)<0&&(this.look=.5,this.close=this.trees.filter(e=>Math.hypot(e.x-t.x,e.z-t.z)<this.near)),this.due=Math.min(3,this.due+e*Math.min(this.close.length,9)*(2+n*2)),this.all.forEach((t,r)=>{if(t.t<0&&(this.due<1||!this.close.length||(this.due--,!this.drop(r,t))))return;if(t.t+=e,t.p.y<=t.floor)t.down+=e,t.tip*=1-Math.min(1,e*8),t.roll*=1-Math.min(1,e*8),t.down>t.rest&&(t.t=-1);else{let r=t.a+t.t*t.f;t.p.y=Math.max(t.floor,t.p.y-t.drop*e*(1+.55*Math.sin(r*2))),t.p.x+=(Math.cos(r)*t.wide+.35+n*1.3)*e,t.p.z+=(Math.sin(r*.8)*t.wide*.6+.12)*e,t.yaw+=t.spin*e,t.tip=Math.cos(r)*.9,t.roll=Math.sin(r*1.3)*.8}let i=t.t<0?0:t.size*Math.min(1,t.t*5)*Math.min(1,(t.rest-t.down)/.8);um.compose(pm.copy(t.p),dm.setFromEuler(fm.set(-Math.PI/2+t.tip,t.roll,t.yaw,`YXZ`)),mm.setScalar(i)),this.mesh.setMatrixAt(r,um)}),this.mesh.instanceMatrix.needsUpdate=!0}},ym=new P,bm=new Map,xm=new r,Sm=new En,Cm=new ci,wm=e=>e.startsWith(`tree_`)||e===`palm`;function Tm(e,t){if(!t)return e;if(bm.has(e))return bm.get(e);let n=e.clone(),r=e.index.array,i=e.attributes.position,a=n.attributes.position,o=[];for(let e=0;e<r.length;e+=6)if(e/6%2==0){let t=[...new Set(r.slice(e,e+6))],n=[0,1,2].map(e=>t.reduce((t,n)=>t+i.array[n*3+e],0)/t.length);for(let e of t)a.setXYZ(e,...n.map((t,n)=>t+(i.array[e*3+n]-t)*1.28));o.push(...r.slice(e,e+6))}return n.setIndex(o),bm.set(e,n),n}var Em=class{constructor(e,t,n=78){let r=new Map;this.far=n,this.sets=[],this.was=new En;for(let[e,n]of t)if(wm(n.name)){let i=n.name+n.zone.name;r.has(i)||r.set(i,{name:n.name,zone:n.zone,at:[]}),r.get(i).at.push(...n.at),t.delete(e)}this.lists=r;for(let{name:t,zone:n,at:a}of r.values()){let r=sr[t],o=Math.max(...r.map(e=>(e.geo.computeBoundingBox(),e.geo.boundingBox.max.y))),s={trees:a.map(e=>({m:e,x:e.elements[12],z:e.elements[14],y:e.elements[13],r:e.getMaxScaleOnAxis()*o})),near:[],away:[]};for(let t of[!0,!1])for(let o of r){let r=new ta(t?o.geo:Tm(o.geo,o.name.endsWith(`_twig`)),i(o.name,o.color,n,``),a.length);r.count=0,r.visible=!1,r.frustumCulled=!1,r.castShadow=t,r.receiveShadow=!0,r.instanceMatrix.setUsage(fa),e.add(r),s[t?`near`:`away`].push(r)}this.sets.push(s)}}update(e,t,n=24){if(e.updateMatrixWorld(),Sm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),Sm.equals(this.was))return;this.was.copy(Sm),Cm.setFromProjectionMatrix(Sm);let r=this.far**2;for(let e of this.sets){let i=0,a=0;for(let o of e.trees){let s=(o.x-t.x)**2+(o.z-t.z)**2;if(s>r)continue;let c=s<n*n;if(xm.center.set(o.x,o.y+o.r*.5,o.z),xm.radius=c?o.r*1.6:o.r*.8,Cm.intersectsSphere(xm)){if(c){for(let t of e.near)t.setMatrixAt(i,o.m);i++}else{for(let t of e.away)t.setMatrixAt(a,o.m);a++}}}for(let[t,n]of[[e.near,i],[e.away,a]])for(let e of t)e.count=n,e.visible=n>0,n&&(e.instanceMatrix.clearUpdateRanges(),e.instanceMatrix.addUpdateRange(0,n*16),e.instanceMatrix.needsUpdate=!0)}}},eh=10,th=[14500,10500,8e3],nh=4500,rh=(e,t)=>new _n(e,t),ih=class{constructor(e,t,n,r){let i=[],a=[],o=[],s=7,c=()=>(s=s*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<4;e++){let e=[(c()-.5)*.5,(c()-.5)*.4,c()],t=i.length/3;for(let[t,n]of[[-1,0],[1,0],[-.72,.5],[.72,.5],[0,1]])i.push(t,n,0),a.push(...e);o.push(t,t+1,t+2,t+1,t+3,t+2,t+2,t+3,t+4)}let l=this.geo=new _i,u=new Float32Array(th[0]*4).map(c);l.setAttribute(`position`,new _t(i,3)),l.setAttribute(`blade`,new _t(a,3)),l.setAttribute(`seed`,new vn(u,4)),l.setIndex(o),l.instanceCount=th[0],this.push=Array.from({length:eh},()=>new ni(0,0,1,0)),this.at=rh(0,0),this.trail=3,this.last=rh(1e4,0);let d=new ia({color:`#fff`});d.onBeforeCompile=e=>{Object.assign(e.uniforms,{uWind:S,uAhead:it,uAt:{value:this.at},uMask:{value:r},uGround:{value:n},uPush:{value:this.push},uArea:{value:new z(t.W,t.Z0,t.H)}}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        attribute vec4 seed; attribute vec3 blade; uniform float uWind; uniform vec2 uAt, uAhead; uniform vec3 uArea; uniform sampler2D uMask, uGround; uniform vec4 uPush[${eh}]; varying vec3 vTint;`).replace(`#include <beginnormal_vertex>`,`vec3 objectNormal = normalize(vec3(0., 1., .22));`).replace(`#include <begin_vertex>`,`
        const vec2 S = vec2(40., 34.); vec2 c = uAt + uAhead * 6., p = c + mod(seed.xy * S - c + S * .5, S) - S * .5 + blade.xy, e = abs(p - c) / (S * .5), uv0 = vec2(p.x / uArea.x + .5, (uArea.y - p.y) / uArea.z);
        vec4 m = textureLod(uMask, uv0, 0.); float t = position.y, rr = fract(seed.w * 7. + blade.z), h = step(seed.z, m.r) * m.g * (.24 + .36 * rr * rr + .1 * seed.w) * (1. - smoothstep(.82, 1., max(e.x, e.y)));
        vec2 off = vec2(sin(uWind * 1.6 + p.x * .32 + p.y * .22) * .34 + sin(uWind * 3.3 + p.x * 1.4 + rr * 6.) * .13 + .12, sin(uWind * 1.2 + p.x * .2) * .14) + (vec2(rr, fract(rr * 9.)) - .5) * .5;
        if (distance(p, uAt) < 8.) for (int i = 0; i < ${eh}; i++) { vec2 d = p - uPush[i].xy; float l = length(d) + 1e-3; off += d / l * (1. - smoothstep(.12, uPush[i].z, l)) * uPush[i].w * 2.6; }
        float l2 = length(off); off *= min(1., 1.5 / l2); l2 = min(l2, 1.5); vec3 transformed = vec3(p.x + position.x * .036 * (.75 + rr * .6) * step(.001, h), t * h * (1. - .5 * l2 * t * .8), p.y) + vec3(off.x, 0., off.y) * t * t * h * .85;
        vec3 gc = textureLod(uGround, uv0, 1.5).rgb; vTint = gc * mix(.84, 1.4, t * (.6 + .5 * rr)) * mix(vec3(1.), vec3(1.12, 1.03, .7), seed.w * t);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vTint;`).replace(`#include <color_fragment>`,`diffuseColor.rgb = vTint;`)},this.mesh=new L(l,d),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,e.add(this.mesh)}setQuality(e,t=0){this.geo.instanceCount=e===`low`?nh:th[t]}update(e,t){let n=t[0];this.at.set(n.x,n.z);for(let e=0;e<3;e++){let n=t[e],r=this.push[e];n?r.set(n.x,n.z,e?.7:.85,1):r.w=0}for(let t=3;t<eh;t++)this.push[t].w=Math.max(0,this.push[t].w-e*.42);Math.hypot(n.x-this.last.x,n.z-this.last.y)>.6&&(this.last.set(n.x,n.z),this.push[this.trail].set(n.x,n.z,.62,.85),this.trail=this.trail+1<eh?this.trail+1:3)}};function ah(e,{W:t,Z0:n,H:r}){let i=new Uint8Array(65536).map(()=>Math.random()*256),a=new we(i,128,128);a.wrapS=a.wrapT=m,a.magFilter=a.minFilter=gr,a.needsUpdate=!0;let o=e=>e.toFixed(1);e.onBeforeCompile=e=>{e.uniforms.uNoise={value:a},e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D uNoise; vec4 gn(vec2 p) { vec2 i = floor(p), f = p - i; return texture2D(uNoise, (i + f * f * (3. - 2. * f) + .5) / 128.); }`).replace(`#include <map_fragment>`,`vec2 gw = vec2((vMapUv.x - .5) * ${o(t)}, ${o(n)} - vMapUv.y * ${o(r)}); vec4 a = gn(gw * 1.5), b = gn(gw * 6.); float big = gn(gw * .22).z;
        diffuseColor *= texture2D(map, vMapUv + ((a.xy - .5) * .85 + (b.xy - .5) * .3) / vec2(${o(t)}, ${o(r)})); diffuseColor.rgb *= .84 + .14 * a.x + .1 * b.x + .1 * big;
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.1, 1.02, .8), smoothstep(.5, .85, big) * .6); diffuseColor.rgb *= 1. - smoothstep(.8, .9, b.w) * .1;`)}}var oh={x:di(-72),z:or(4),w:5,d:3.8,door:{x:di(-72),z:or(4)+3}},sh=[{x:4,z:0,w:2,d:1},{x:4,z:6,w:2,d:2}],ch=[[-4.05,-3.93,0],[-2.3,-3.93,0],[2.3,-3.93,0],[4.05,-3.93,0],[-4.93,-1.9,1],[-4.93,1.3,1],[4.93,-1.9,-1],[4.93,1.3,-1]],lh=(e,t,n,r,i,a)=>({name:e,on:`floor`,w:t,d:n,price:r,about:i,...a}),uh={bed:lh(`Quilted bed`,2,3,600,`Take a nap here and your whole team wakes up well.`),chair:lh(`Wooden chair`,1,1,80,`Four legs, all nearly the same length.`),table:lh(`Round table`,2,2,220,`Set for tea at all times.`),sofa:lh(`Sofa`,2,1,420,`Soft enough to lose a lantern in.`),armchair:lh(`Armchair`,1,1,260,`It has already picked its favourite person.`),shelf:lh(`Bookshelf`,2,1,340,`Mostly field guides. One is about soup.`),lamp:lh(`Tall lantern`,1,1,180,`Fills a corner with warm light.`,{light:!0}),cushion:lh(`Nap cushion`,1,1,120,`Lanternlings curl up on it when they are tired.`,{soft:!0}),fern:lh(`Potted fern`,1,1,90,`Thrives on being told it looks well.`),palm:lh(`Little palm`,1,1,200,`A bit of the coast, minus the sand.`),glimmer:lh(`Glimmer crystal`,1,1,450,`It glows by itself. Nobody has asked it to stop.`,{light:!0}),stool:lh(`Stump stool`,1,1,60,`Forty-two rings and very sturdy.`),chest:lh(`Old chest`,1,1,240,`Locked. The key is probably inside.`),pond:lh(`Tiny pond`,2,2,700,`Two lilies, no crabs. We checked.`),music:lh(`Music box`,1,1,500,`Turn the handle and it plays.`),statue:lh(`Stone head`,1,1,380,`It watched the canyon for years. Now it watches you.`),rug:{name:`Round rug`,on:`rug`,w:3,d:3,price:150,about:`Woven in rings, like a very flat onion.`},runner:{name:`Long rug`,on:`rug`,w:2,d:4,price:180,about:`Leads the way, whichever way that is.`},leafrug:{name:`Leaf rug`,on:`rug`,w:3,d:2,price:210,about:`One big leaf, no raking.`},window:{name:`Window`,on:`wall`,price:160,about:`Shows the time of day outside.`},portrait:{name:`Portrait`,on:`wall`,price:250,about:`A painting of whoever walks in front of your team.`},clock:{name:`Cuckoo clock`,on:`wall`,price:300,about:`Tells the real time. The cuckoo has retired.`},garland:{name:`Lantern garland`,on:`wall`,price:220,about:`Four small lanterns on a string.`},ledge:{name:`Wall shelf`,on:`wall`,price:140,about:`For plants that like a view.`}},dh=[[`Pine boards`,0,[`#c99a63`,`#b98853`]],[`Cream stripes`,200,[`#f3e3c3`,`#e9d2a5`]],[`Meadow`,260,[`#a9c88e`,`#7ba868`]],[`Night sky`,320,[`#34407c`,`#ffe08a`]],[`Berry dots`,260,[`#e2a3a0`,`#f7dccb`]]],fh=[[`Oak planks`,0,[`#a9703f`,`#8f5b31`]],[`Dark planks`,200,[`#6d4632`,`#573626`]],[`Stone tiles`,280,[`#9aa3ad`,`#868f9b`]],[`Checkerboard`,320,[`#f1e3c8`,`#7d9aa6`]]],ph=e=>e&&typeof e==`object`&&!Array.isArray(e)?e:{},mh=(e,t,n)=>Number.isInteger(e)&&e>=t&&e<=n,hh=e=>{let t=uh[e.id];return e.r%2?[t.d,t.w]:[t.w,t.d]},gh=(e,t,n,r,i)=>e<i.x+i.w&&e+n>i.x&&t<i.z+i.d&&t+r>i.z;function _h(e,t,n=-1){let r=uh[t.id];if(!r)return!1;let i=e.filter((e,t)=>t!==n&&uh[e.id].on===r.on);if(r.on===`wall`)return mh(t.x,0,ch.length-1)&&!i.some(e=>e.x===t.x);let[a,o]=hh(t);return!mh(t.x,0,10-a)||!mh(t.z,0,8-o)||sh.some((e,n)=>(r.on===`floor`||!n)&&gh(t.x,t.z,a,o,e))?!1:!i.some(e=>{let[n,r]=hh(e);return gh(t.x,t.z,a,o,{x:e.x,z:e.z,w:n,d:r})})}function vh(e,t,n=4,r=3){if(uh[t].on===`wall`){let n=ch.findIndex((n,r)=>_h(e,{id:t,x:r,z:0,r:0}));return n<0?null:{id:t,x:n,z:0,r:0}}let i=null,a=1e9;for(let o=0;o<2;o++)for(let s=0;s<8;s++)for(let c=0;c<10;c++){let l={id:t,x:c,z:s,r:o},u=Math.hypot(c-n,s-r)+o*3;u<a&&_h(e,l)&&(i=l,a=u)}return i}var yh=[{id:`bed`,x:0,z:0,r:0},{id:`rug`,x:4,z:2,r:0},{id:`table`,x:7,z:3,r:0},{id:`chair`,x:9,z:4,r:3},{id:`fern`,x:9,z:0,r:0},{id:`cushion`,x:2,z:4,r:0},{id:`window`,x:0,z:0,r:0},{id:`window`,x:3,z:0,r:0}];function bh(e){if(!e.home||typeof e.home!=`object`||Array.isArray(e.home)){let t={};for(let e of yh)t[e.id]=(t[e.id]||0)+1;return e.home={own:t,put:yh.map(e=>({...e})),wall:0,floor:0,walls:[0],floors:[0]},e.home}let t=e.home,n={};for(let[e,r]of Object.entries(ph(t.own)))uh[e]&&mh(r,1,99)&&(n[e]=r);t.own=n;let r=[],i={};for(let e of Array.isArray(t.put)?t.put:[])r.length<40&&e&&uh[e.id]&&mh(e.r,0,3)&&(i[e.id]||0)<(n[e.id]||0)&&_h(r,e)&&(r.push({id:e.id,x:e.x,z:e.z,r:e.r}),i[e.id]=(i[e.id]||0)+1);t.put=r;for(let[e,n]of[[`wall`,dh],[`floor`,fh]]){let r=Array.isArray(t[e+`s`])?t[e+`s`].filter(e=>mh(e,1,n.length-1)):[];t[e+`s`]=[0,...new Set(r)],t[e+`s`].includes(t[e])||(t[e]=0)}return t}var xh=(e,t)=>(e.own[t]||0)-e.put.filter(e=>e.id===t).length;function Sh(e,t,n){let r=bh(e),i=t===`wall`?dh:fh,a=r[t+`s`];if(!i[n])return!1;if(!a.includes(n)){if(e.coins<i[n][1])return!1;e.coins-=i[n][1],a.push(n)}return r[t]=n,!0}var Ch=e=>[...e.party.slice(0,2),...e.box||[]].slice(0,8),wh=new z;function Th(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;wh.copy(t),wh[r]=0,wh.normalize();let l=.5*o/(o+s),u=1-wh.angleTo(e)/c;return Math.sign(wh[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Eh=class e extends tn{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new z,c=new z,l=new z(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new z,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=Th(m,c,`z`,`y`,i,n),f[a+1]=1-Th(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-Th(m,c,`z`,`y`,i,n),f[a+1]=1-Th(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-Th(m,c,`x`,`z`,i,e),f[a+1]=Th(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-Th(m,c,`x`,`z`,i,e),f[a+1]=1-Th(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-Th(m,c,`x`,`y`,i,e),f[a+1]=1-Th(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=Th(m,c,`x`,`y`,i,e),f[a+1]=1-Th(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},eg=Math.PI,tg={name:`home`,leaf:`#5fa35a`,leaf2:`#d98a4a`,ground:`#7dbb63`,rock:`#9aa3ad`,dirt:`#8a6a4a`},ng=new ia({vertexColors:!0}),rg=new ia({vertexColors:!0});rg.onBeforeCompile=e=>{e.uniforms.uFocus=Ei,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uFocus;`).replace(`#include <clipping_planes_fragment>`,`#include <clipping_planes_fragment>
{ vec3 p = -vViewPosition; float k = p.z / uFocus.z; if (k < .93 && k > 0.) { float d = length(p.xy / k - uFocus.xy); if (d < 2.4 && mod(gl_FragCoord.x + gl_FragCoord.y * 2., 4.) + .5 > d * 1.7) discard; } }`)},rg.customProgramCacheKey=()=>`cabin`;var U=(e,t,n,r=.04)=>new Eh(e,t,n,2,Math.min(r,e/2.1,t/2.1,n/2.1)),ig=(e,t,n,r=16)=>new ur(e,t,n,r),ag=e=>new le(e,16,12),og=new En,sg=new Se,cg=new n,lg=class{constructor(){this.parts=[],this.g=new bt}add(e,t,n=0,r=0,i=0,a=0,o=0,s=0,c=1){let l=e.index?e.toNonIndexed():e.clone(),u=l.attributes.position.count,d=new P(t),f=new Float32Array(u*3);for(let e=0;e<u;e++)f.set([d.r,d.g,d.b],e*3);for(let e of Object.keys(l.attributes))e!==`position`&&e!==`normal`&&l.deleteAttribute(e);return l.setAttribute(`color`,new Ti(f,3)),l.applyMatrix4(og.compose(new z(n,r,i),sg.setFromEuler(cg.set(a,o,s)),Array.isArray(c)?new z(...c):new z(c,c,c))),this.parts.push(l),this}kit(e,t,n=0,r=0,i=0,a=0){let o=new ra;return o.add(e,tg,n,i,t,a,``,r),o.build(this.g),this}put(e){return this.g.add(e),e}lit(e,t,n,r,i,a=1){let o=new L(e,new Ci({color:t}));return o.position.set(n,r,i),yf(o,a),this.g.add(o),o}lamp(e,t,n,r=1,i=`#ffc24d`){let a=y(i);return a.position.set(e,t,n),a.scale.setScalar(r),yf(a.glass,1.2),this.g.add(a),a}done(e=ng){if(this.parts.length){let t=new L(O(this.parts),e);t.castShadow=t.receiveShadow=!0,this.g.add(t),this.parts.forEach(e=>e.dispose())}return this.g}},ug=(e,t,n,r,i,a=.05)=>{for(let o of[-1,1])for(let s of[-1,1])e.add(ig(a,a*.8,r,10),i,o*t,r/2,s*n)},dg=`#b07a48`,fg=`#7c4f30`,pg=`#fbeed2`,mg=`#c9563f`,hg=`#4f9a92`,gg=`#ffc24d`,_g=`#6fae5a`,vg=(e,t,n)=>{let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`),e,t);let i=new aa(r);return i.colorSpace=o,i.anisotropy=8,i},yg=(e,t,n,r)=>{let i=new L(new cr(e,t),new ia({map:n,...r}));return i.receiveShadow=!0,i},bg={},xg={rug:(e,t,n)=>{[`#c9563f`,`#fbeed2`,`#e39a4a`,`#c9563f`,`#4f9a92`,`#fbeed2`,`#c9563f`].forEach((r,i)=>{e.fillStyle=r,e.beginPath(),e.arc(t/2,n/2,t/2*(.97-i*.14),0,7),e.fill()})},runner:(e,t,n)=>{e.fillStyle=`#4f6fae`,e.fillRect(0,0,t,n),e.fillStyle=`#fbeed2`,e.fillRect(t*.07,n*.035,t*.86,n*.93),e.fillStyle=`#4f6fae`,e.fillRect(t*.11,n*.055,t*.78,n*.89);for(let r=0;r<6;r++){let i=n*(.13+r*.148);e.fillStyle=r%2?`#ffc24d`:`#e3785a`,e.beginPath(),e.moveTo(t/2,i-n*.06),e.lineTo(t*.82,i),e.lineTo(t/2,i+n*.06),e.lineTo(t*.18,i),e.fill()}},leafrug:(e,t,n)=>{e.fillStyle=`#5b9a4c`,e.beginPath(),e.moveTo(t*.02,n/2),e.bezierCurveTo(t*.25,-n*.14,t*.72,-n*.08,t*.98,n/2),e.bezierCurveTo(t*.72,n*1.08,t*.25,n*1.14,t*.02,n/2),e.fill(),e.strokeStyle=`#a6d383`,e.lineWidth=n*.028,e.lineCap=`round`,e.beginPath(),e.moveTo(t*.05,n/2),e.lineTo(t*.92,n/2);for(let r=0;r<5;r++)for(let i of[-1,1]){let a=t*(.18+r*.14);e.moveTo(a,n/2),e.lineTo(a+t*.12,n*(.5+i*.27))}e.stroke()}},Sg={bed(e){e.add(U(1.8,.34,2.7,.08),dg,0,.3,0).add(U(1.86,1.15,.16,.08),fg,0,.72,-1.34).add(U(1.86,.62,.14,.07),fg,0,.42,1.36).add(U(1.66,.3,2.5,.12),pg,0,.55,0).add(U(1.76,.24,1.66,.11),mg,0,.66,.42).add(U(1.78,.25,.36,.11),pg,0,.67,-.36);for(let t of[-.42,.42])e.add(U(.72,.24,.5,.12),`#ffffff`,t,.77,-.92,-.22);for(let t=0;t<6;t++)e.add(U(.34,.03,.34,.015),[gg,hg,pg][t%3],-.5+t%3*.5,.785,.2+Math.floor(t/3)*.52,0,.785)},chair(e){ug(e,.24,.24,.44,fg,.04),e.add(U(.62,.09,.62),dg,0,.47,0).add(U(.52,.09,.5,.045),hg,0,.54,.02);for(let t of[-.25,.25])e.add(ig(.035,.04,.72,10),fg,t,.83,-.26,-.08);for(let t of[.78,1.02])e.add(U(.56,.13,.06,.03),dg,0,t,-.27,-.08)},table(e){e.add(ig(.88,.86,.1,32),dg,0,.74,0).add(ig(.1,.15,.66,14),fg,0,.38,0).add(ig(.42,.48,.09,20),fg,0,.05,0).add(ig(.52,.52,.02,28),pg,0,.8,0).add(ag(.17),hg,-.08,.95,-.08,0,0,0,[1,.86,1]).add(ig(.025,.04,.2,8),hg,.14,.97,-.08,0,0,-.9).add(ag(.035),gg,-.08,1.11,-.08);for(let[t,n]of[[.38,.28],[-.42,.34]])e.add(ig(.13,.1,.02,16),`#fff`,t,.82,n).add(ig(.075,.055,.1,14),`#fff`,t,.88,n)},sofa(e){e.add(U(1.86,.34,.84,.1),`#3f7f86`,0,.3,0).add(U(1.86,.78,.28,.13),`#3f7f86`,0,.62,-.32);for(let t of[-.84,.84])e.add(U(.24,.6,.86,.11),`#38737a`,t,.42,0);for(let t of[-.37,.37])e.add(U(.72,.2,.62,.09),`#5fa39a`,t,.53,.08);e.add(U(.38,.38,.16,.08),gg,-.5,.79,-.04,-.3,0,.2).add(U(.36,.36,.16,.08),`#e3785a`,.52,.78,-.04,-.3,0,-.15),ug(e,.82,.34,.14,fg)},armchair(e){e.add(U(.88,.32,.82,.1),`#b0563f`,0,.3,0).add(U(.88,.92,.26,.13),`#b0563f`,0,.7,-.3).add(U(.56,.2,.6,.09),`#dd8a5c`,0,.52,.08);for(let t of[-.36,.36])e.add(U(.2,.56,.8,.1),`#9c4a36`,t,.44,.02);ug(e,.34,.32,.14,fg)},shelf(e){e.add(U(1.86,2,.08,.02),fg,0,1,-.3);for(let t of[-.92,.92])e.add(U(.09,2.04,.66,.03),dg,t,1.02,0);for(let t of[.08,.7,1.32,1.98])e.add(U(1.86,.08,.66,.03),dg,0,t,0);let t=[mg,hg,gg,`#4f6fae`,pg,_g,`#8a5fa3`],n=0;for(let r of[.12,.74,1.36])for(let i=-.8;i<.78;){if(++n%9==5){i+=.32;continue}let a=.09+n*7%5*.014,o=.36+n*5%6*.024;e.add(U(a,o,.36,.015),t[n*3%7],i+a/2,r+o/2,.04,0,0,n%11==3?-.14:0),i+=a+.012}e.add(ag(.1),`#7db7d9`,.6,2.14,.05).add(ig(.05,.09,.05),fg,.6,2.04,.05)},lamp(e){e.add(ig(.24,.28,.08,20),fg,0,.04,0).add(ig(.035,.045,1.72,10),fg,0,.9,0).add(U(.44,.06,.06,.03),fg,.18,1.72,0),e.lamp(.34,1.32,0,1.25),e.g.userData.light={x:.34,y:1.35,color:`#ffb861`,power:7}},cushion(e){e.add(ag(.5),`#8a5fa3`,0,.13,0,0,0,0,[.92,.3,.92]).add(ag(.36),`#c9a3dc`,0,.2,0,0,0,0,[.95,.25,.95]).add(ag(.05),gg,0,.28,0)},fern(e){e.add(ig(.27,.19,.38,18),mg,0,.19,0).add(ig(.3,.29,.09,18),`#d96a50`,0,.37,0).add(ig(.24,.24,.02,16),`#4a3424`,0,.41,0);for(let t=0;t<13;t++){let n=t*2.4,r=.35+t%4*.2;for(let i=1;i<6;i++){let a=i/5,o=.46*a;e.add(ag(.085),t%2?`#5b9a4c`:`#7dbb63`,Math.sin(n)*o,.42+Math.sin(a*2.4)*r,Math.cos(n)*o,0,n,0,[.75*(1.2-a*.6),.3,1.3])}}},palm(e){e.add(ig(.3,.22,.4,18),hg,0,.2,0).add(ig(.27,.27,.02,16),`#4a3424`,0,.41,0),e.kit(`palm`,1.55,-.1,.36)},glimmer(e){e.add(ig(.38,.42,.16,8),`#6a6f8d`,0,.08,0),e.kit(`glimmer`,1.5,0,.1),e.g.userData.light={x:0,y:.9,color:`#6fe3d2`,power:5}},stool(e){e.kit(`stump_round`,1.7)},chest(e){e.add(U(.84,.44,.6,.04),dg,0,.24,0).add(ig(.3,.3,.84,20),`#c48a52`,0,.45,0,0,0,eg/2);for(let t of[-.3,.3])e.add(U(.09,.47,.64,.02),gg,t,.25,0).add(ig(.32,.32,.09,20),gg,t,.45,0,0,0,eg/2);e.add(U(.16,.18,.08,.03),gg,0,.42,.32)},pond(e){for(let t=0;t<14;t++){let n=t/14*eg*2;e.add(ag(.19),t%3?`#9aa3ad`:`#7f8896`,Math.sin(n)*.79,.1,Math.cos(n)*.79,0,n,0,[1.05,.8,.85])}let t=e.put(new L(new h(.76,32),new ia({color:`#4fb3d9`,emissive:`#12425a`})));t.rotation.x=-eg/2,t.position.y=.12;for(let[t,n,r]of[[-.25,.2,.2],[.3,-.15,.16]])e.add(ig(r,r,.02,20),_g,t,.14,n);e.add(ag(.07),`#ff9fc0`,.3,.19,-.15)},music(e){ug(e,.26,.2,.34,fg,.035),e.add(U(.74,.42,.56,.05),`#8a4f3a`,0,.54,0).add(U(.78,.06,.6,.03),gg,0,.77,0).add(ig(.02,.02,.2,8),gg,.44,.56,0,0,0,eg/2).add(ag(.05),mg,.54,.64,0).add(U(.03,.18,.03,.01),gg,.54,.58,0).add(ig(.06,.08,.1,12),gg,0,.84,0).add(new ur(.3,.05,.44,20,1,!0),gg,0,1.08,.08,.5).add(new ur(.05,.3,.44,20,1,!0),`#d99a2e`,0,1.08,.08,.5+eg)},statue(e){e.add(ig(.4,.44,.14,8),`#8a94a0`,0,.07,0),e.kit(`statue_head`,1.35,0,.12)},window(e){let t=e.lit(new cr(1.02,1.12),`#bfe6ff`,0,0,.02,.15);e.g.userData.glass=t;for(let t of[-.56,0,.56])e.add(U(t?.12:.05,1.28,.1,.02),pg,t,0,.05);for(let t of[-.62,0,.62])e.add(U(1.24,t?.12:.05,.1,.02),pg,0,t,.05);e.add(U(1.4,.08,.26,.03),dg,0,-.68,.12);for(let t of[-.58,.58])e.add(U(.3,1.36,.08,.04),mg,t,.02,.13);e.add(U(1.5,.2,.12,.05),`#a94733`,0,.68,.14)},portrait(e,t){e.add(U(1.1,1.2,.09,.03),gg,0,0,.04).add(U(.94,1.04,.1,.02),fg,0,0,.045);let n=vg(256,288,(e,t,n)=>{let r=e.createRadialGradient(t/2,n*.45,10,t/2,n/2,t*.8);r.addColorStop(0,`#ffe9b8`),r.addColorStop(1,`#6f9c8c`),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle=`#4d7a5a`,e.beginPath(),e.ellipse(t/2,n*1.02,t*.8,n*.24,0,0,7),e.fill()}),r=e.put(yg(.86,.96,n));if(r.position.z=.102,xe[t]){let e=new Image;e.onload=()=>{n.image.getContext(`2d`).drawImage(e,8,34,240,240),n.needsUpdate=!0},e.src=xe[t]}},clock(e){e.add(U(.72,.72,.22,.03),dg,0,0,.12);for(let t of[-1,1])e.add(U(.66,.09,.36,.02),mg,t*.25,.47,.16,0,0,-t*.7);e.add(ig(.29,.29,.03,28),pg,0,-.02,.24,eg/2);for(let t=0;t<12;t++)e.add(U(.02,t%3?.035:.06,.02,.005),fg,Math.sin(t*eg/6)*.24,-.02+Math.cos(t*eg/6)*.24,.255,0,0,-t*eg/6);for(let t of[-.12,.12])e.add(ig(.01,.01,.5,6),fg,t,-.6,.14).add(ig(.05,.05,.16,10),gg,t,-.86-t,.14);let t=(t,n)=>{let r=new bt,i=new L(U(n,t,.015,.005),new ia({color:`#272140`}));return i.position.y=t/2,r.add(i),r.position.set(0,-.02,.275),e.put(r),r};e.g.userData.hands=[t(.13,.035),t(.21,.022)]},garland(e){let t=e=>[(e/14-.5)*1.6,.55-Math.sin(e/14*eg)*.4,.1];e.add(new D(new st(Array.from({length:15},(e,n)=>new z(...t(n)))),30,.014,5),fg),[2,5.4,8.6,12].forEach((n,r)=>{let[i,a,o]=t(n);e.lamp(i,a-.24,o,.75,[`#ffc24d`,`#ff9a5a`,`#8fe0c0`,`#ffc24d`][r])})},ledge(e){e.add(U(1.3,.08,.36,.03),dg,0,-.1,.18);for(let t of[-.45,.45])e.add(U(.07,.24,.24,.03),fg,t,-.24,.12);e.add(ig(.12,.08,.18,14),hg,-.42,.03,.18).add(U(.09,.4,.28,.02),mg,.05,.14,.16).add(U(.09,.36,.28,.02),gg,.16,.12,.16).add(U(.08,.38,.28,.02),hg,.27,.13,.16,0,0,-.12);for(let t=0;t<9;t++)e.add(ag(.07),t%2?`#5b9a4c`:`#7dbb63`,-.42+Math.sin(t*2.4)*.12,.18+t%3*.07,.18+Math.cos(t*2.4)*.1);e.lamp(.5,.1,.18,.8)}};function Cg(e,t){let n=new lg,r=uh[e];if(r.on===`rug`){let t=yg(r.w-.12,r.d-.12,bg[e]??=vg(r.w*128,r.d*128,xg[e]),{transparent:!0,alphaTest:.4});t.rotation.x=-eg/2,t.position.y=.012,n.g.add(t)}else Sg[e](n,t);return n.done()}function wg(e){e.removeFromParent(),e.traverse(e=>{e.isInstancedMesh?e.dispose():e.isMesh&&(e.geometry.dispose(),e.material!==ng&&!Object.values(bg).includes(e.material.map)&&(e.material.map?.dispose(),e.material.dispose()))})}var Tg=e=>vg(512,512,(t,n,r)=>{let[i,a]=dh[e][2];if(t.fillStyle=i,t.fillRect(0,0,n,r),e===0)for(let e=0;e<8;e++){t.fillStyle=e%2?a:`#c39259`,t.fillRect(0,e*64,n,61),t.fillStyle=`#7d5733`,t.fillRect(0,e*64+61,n,3),t.fillStyle=`#8f643a55`;for(let n=0;n<5;n++)t.fillRect((e*131+n*97)%460,e*64+12+n*9,60+n*12,2)}if(e===1){t.fillStyle=a;for(let e=0;e<n;e+=64)t.fillRect(e,0,32,r)}if(e===2){t.strokeStyle=t.fillStyle=a,t.lineWidth=4;for(let e=0;e<32;e++){let n=e%6*88+Math.floor(e/6)%2*44,r=Math.floor(e/6)*88+30;t.beginPath(),t.moveTo(n,r+40),t.lineTo(n,r),t.stroke();for(let e of[-1,1])t.beginPath(),t.ellipse(n+e*11,r+14,12,5,e*-.6,0,7),t.fill();t.save(),t.fillStyle=e%3?`#fff6dc`:`#ffd27a`;for(let e=0;e<5;e++)t.beginPath(),t.arc(n+Math.sin(e*1.257)*7,r-5+Math.cos(e*1.257)*7,5,0,7),t.fill();t.restore()}}if(e===3){t.fillStyle=a;for(let e=0;e<60;e++){let n=e*197%500+6,r=e*311%500+6,i=e%7?2.5:8;t.beginPath();for(let e=0;e<8;e++){let a=e%2?i*.4:i;t.lineTo(n+Math.sin(e*eg/4)*a,r+Math.cos(e*eg/4)*a)}t.fill()}}if(e===4){t.fillStyle=a;for(let e=0;e<8;e++)for(let n=0;n<8;n++)t.beginPath(),t.arc(n*64+e%2*32+16,e*64+32,9,0,7),t.fill()}});function Eg({w:e,d:t}){let n=new lg,r=e/2,i=t/2,a=[`#a9703f`,`#b67c48`,`#9c6538`];for(let o=0;o<7;o++){let s=.2+o*.32;n.add(ig(.17,.17,e+.5,10),a[o%3],0,s,-i,0,0,eg/2);for(let e of[-1,1])n.add(ig(.17,.17,t+.5,10),a[(o+1)%3],e*r,s+.05,0,eg/2).add(ig(.17,.17,r-.55+.25,10),a[(o+2)%3],e*((r+.55)/2+.12),s,i,0,0,eg/2)}n.add(ig(.17,.17,1.3,10),a[0],0,2.12,i,0,0,eg/2);for(let e of[-i,i]){let t=new Ce([new _n(-r,2.2),new _n(r,2.2),new _n(0,4)]);n.add(new dt(t,{depth:.2,bevelEnabled:!1}),`#c08a55`,0,0,e-.1)}let o=Math.atan2(1.8,r),s=Math.hypot(1.8,r)+.55;for(let e of[-1,1])for(let r=0;r<6;r++){let i=(r+.5)/6*s;n.add(U(s/6+.13,.13,t+1.1,.04),[`#4f6f96`,`#5b7ca4`,`#476489`][r%3],Math.cos(o)*i*e,4.16-Math.sin(o)*i+r%2*.02,0,0,0,-e*(o-.07))}n.add(ig(.13,.13,t+1.2,10),`#3a5578`,0,4.22,0,eg/2);for(let e=0;e<5;e++)n.add(U(.72,.38,.72,.08),[`#9aa3ad`,`#868f9b`,`#a9b1ba`][e%3],1.45,3+e*.36,-.7);n.add(U(.86,.14,.86,.04),`#6f7783`,1.45,4.72,-.7),n.add(U(1.02,1.86,.12,.05),mg,0,.96,i+.05).add(ag(.06),gg,.34,.95,i+.15);for(let e of[-.62,.62])n.add(U(.18,2.1,.24,.04),fg,e,1.05,i+.05);n.add(U(1.5,.2,.3,.05),fg,0,2.06,i+.07).add(U(1.9,.16,.9,.05),`#8f643a`,0,.08,i+.6).add(U(1.1,.03,.5,.01),`#8a9a5a`,0,.17,i+.55);let c=[n.lit(new cr(.8,.72),`#ffd98a`,-1.6,1.28,i+.19,.5)];for(let e of[-2.02,-1.6,-1.18])n.add(U(e===-1.6?.05:.1,.86,.12,.02),pg,e,1.28,i+.2);for(let e of[.88,1.28,1.68])n.add(U(.94,e===1.28?.05:.1,.12,.02),pg,-1.6,e,i+.2);n.add(U(1.04,.24,.3,.05),dg,-1.6,.68,i+.3);for(let e=0;e<6;e++)n.add(ag(.1),[`#ff9fb4`,gg,`#fff4e0`][e%3],-2+e*.16,.88,i+.34);n.lamp(.98,1.6,i+.42,1.2),n.add(U(.06,.06,.4,.02),fg,.98,1.98,i+.28),n.kit(`log_stack`,1.7,r+.55,0,.5,eg/2);let l=n.done(rg);return l.userData.lights=c,l}var e_=41,t_=()=>(e_=e_*16807%0x7fffffff)/0x7fffffff,n_=e=>e[Math.floor(t_()*e.length)],r_=e=>{let t=R.findIndex(t=>e>t.z1);return t<0?R.length-1:t},i_=100*ae,a_=[xt,...on],o_=new P(`#ffd98a`),s_=(e,t,[n,r,i,a],o=0)=>((e-n)/(i+o))**2+((t-r)/(a+o))**2<1,c_=(e,t)=>ht.some(n=>s_(e,t,n)),l_=[{trees:[`tree_default`,`tree_oak`,`tree_fat`,`tree_detailed`,`tree_default_fall`],small:[`flower_purpleA`,`flower_redA`,`flower_yellowA`,`grass`,`grass`,`plant_bush`,`rock_smallA`],big:[`plant_bushLarge`,`rock_largeA`,`log`,`stump_round`],n:60,s:2.7},{trees:[`tree_pineRoundA`,`tree_pineRoundC`,`tree_pineTallB`,`tree_default_fall`,`tree_pineDefaultA`,`tree_pineTallA`],small:[`mushroom_redGroup`,`mushroom_tanTall`,`grass`,`plant_bush`,`grass`],big:[`log`,`stump_round`,`log_stack`,`rock_largeC`],n:105,s:3},{trees:[`cactus_tall`,`rock_tallA`,`rock_tallC`,`cactus_tall`,`tree_thin_fall`,`rock_tallH`],small:[`cactus_short`,`rock_smallA`,`rock_smallD`,`grass`],big:[`rock_largeA`,`rock_largeC`,`statue_column`,`statue_head`],n:52,s:3},{trees:[`tree_pineRoundA`,`tree_pineDefaultA`,`stone_tallB`,`tree_pineTallB`,`stone_tallD`],small:[`stone_smallB`,`stone_smallB`,`plant_bush`],big:[`stone_largeA`,`stone_largeC`,`stump_round`],n:62,s:2.8},{trees:[`stone_tallB`,`stone_tallD`,`tree_thin_fall`],small:[`flower_purpleA`,`stone_smallB`,`grass`],big:[`statue_obelisk`,`statue_column`],n:26,s:2.8},{trees:[`palm`,`palm`,`palm`,`rock_tallC`,`plant_bushLarge`],small:[`glimmer`,`glimmer`,`rock_smallA`,`flower_yellowA`,`grass`,`plant_bush`],big:[`glimmer`,`rock_largeA`,`log`,`rock_largeC`],n:58,s:3}],u_=or(-201),d_=or(-207),f_=class{constructor(e,t=null,n=!1){if(this.scene=e,this.atmos=t,this.solids=[],this.npcs={},this.barriers=[],this.pickups=[],this.fires=[],this.roamers=[],this.merchants=[],!n)for(let e of this.steps());}*steps(){let{scene:e}=this;this.ground(),yield;let t=new ra((e,t)=>`${Math.round(e/48)},${Math.round(t/48)}`);this.lists=t.lists,this.clock=0,this.walls(t),yield,this.places(t),this.camps(t),yield,this.decor(t),yield,this.grass(t),yield,this.ponds(t),this.summit(t),yield,this.woods=new Em(e,t.lists),yield,this.pieces=t.build(e),yield,this.leaves=new vm(e,this.woods.lists,{n:matchMedia(`(pointer: coarse)`).matches?80:200}),this.cabin(),yield,this.sow(t),yield;for(let t of j){let n=new Tn(t.look,!1,t.kind);n.root.position.set(t.x,0,t.z),n.root.scale.setScalar(t.kind===`champion`?1.12:1),n.root.rotation.y=0,e.add(n.root),this.npcs[t.id]={...t,p:n,solid:this.solid(t.x,t.z,.5)},yield}vt.forEach(([t,n,r,i],a)=>{let o=y(`#ffe08a`);o.position.set(t,.5,n),o.scale.setScalar(1.6),e.add(o),this.pickups.push({i:a,x:t,z:n,item:r,n:i,mesh:o})})}cabin(){let{x:e,z:t,w:n,d:r}=oh;this.house=Eg(oh),this.house.position.set(e,0,t),this.scene.add(this.house);for(let i of[-1,-.33,.33,1])for(let a of[-1,0,1])this.solid(e+i*(n/2-.75),t+a*(r/2-.75),.95);this.solid(e+n/2+.6,t+.5,.7)}solid(e,t,n){let r={x:e,z:t,r:n};return this.solids.push(r),r}ground(){let e=i_*2+36,t=or(43),n=or(-330),r=t-n,i=matchMedia(`(pointer: coarse)`).matches?4.5:7,a=document.createElement(`canvas`);a.width=e*i,a.height=r*i;let s=a.getContext(`2d`),c=t=>(t+e/2)*i,l=e=>(e-n)*i,u=s.createLinearGradient(0,0,0,a.height);R.forEach((e,i)=>{let a=i===0?t:e.z0-2.5,o=i===R.length-1?n:e.z1+2.5;u.addColorStop((a-n)/r,e.ground),u.addColorStop((o-n)/r,e.ground)}),s.fillStyle=u,s.fillRect(0,0,a.width,a.height);for(let t=0;t<12e3;t++){let t=t_()*e-e/2,a=n+t_()*r;s.globalAlpha=.05+t_()*.05,s.fillStyle=t_()<.5?`#fff`:`#234`,s.beginPath(),s.ellipse(c(t),l(a),i*(.4+t_()*2.4),i*(.3+t_()*1.5),t_()*3,0,7),s.fill()}for(let e of a_)for(let t=1;t<e.length;t++){let[n,r]=e[t-1],[a,o]=e[t],u=Math.ceil(Math.hypot(a-n,o-r)*1.6);for(let e=0;e<=u;e++){let t=n+(a-n)*e/u,d=r+(o-r)*e/u;s.globalAlpha=.75,s.fillStyle=R[r_(d)].dirt,s.beginPath(),s.arc(c(t+(t_()-.5)*.7),l(d+(t_()-.5)*.7),i*(1.25+t_()*.5),0,7),s.fill()}}for(let e of tt)s.globalAlpha=.6,s.fillStyle=R[r_(e.z)].dirt,s.beginPath(),s.ellipse(c(e.x),l(e.z),i*5,i*3.6,0,0,7),s.fill();for(let[e,t,n,r]of ht)s.globalAlpha=.35,s.fillStyle=R[r_(t)].leaf,s.beginPath(),s.ellipse(c(e),l(t),i*n*1.05,i*r*1.05,0,0,7),s.fill();let d=new aa(a);d.colorSpace=o,d.anisotropy=8,this.map={c:a,t:d,g:s,X:c,Y:l,k:i,W:e,Z0:t,Z1:n,H:r};let f=new ia({map:d});ah(f,this.map);let p=new L(new cr(e,r),f);p.rotation.x=-Math.PI/2,p.position.set(0,0,(t+n)/2),p.receiveShadow=!0,this.scene.add(p)}sow(e){let{g:t,X:n,Y:r,k:i,W:a,Z0:o,Z1:s,H:c}=this.map,l=document.createElement(`canvas`);l.width=a*4,l.height=c*4;let u=l.getContext(`2d`),d=e=>(e+a/2)*4,f=e=>(e-s)*4,p=(e,t)=>`rgb(${e*255|0},${t*255|0},0)`,m=[[1,.9],[.95,.8],[.3,.7],[.16,.5],[.7,.7],[.2,.75]],h=u.createLinearGradient(0,0,0,l.height);R.forEach((e,t)=>{let n=m[t];h.addColorStop(((t?e.z0-2:o)-s)/c,p(...n)),h.addColorStop(((t===R.length-1?s:e.z1+2)-s)/c,p(...n))}),u.fillStyle=h,u.fillRect(0,0,l.width,l.height);for(let[e,t,n,r]of ht)u.fillStyle=p(1,1),u.beginPath(),u.ellipse(d(e),f(t),n*4,r*4,0,0,7),u.fill();u.fillStyle=u.strokeStyle=`#000`,u.lineCap=u.lineJoin=`round`;for(let[e,t]of[[3.9,.35],[3.1,.6],[2.3,1]]){u.globalAlpha=t,u.lineWidth=e*4;for(let e of a_)u.beginPath(),e.forEach((e,t)=>u[t?`lineTo`:`moveTo`](d(e[0]),f(e[1]))),u.stroke();for(let t of tt)u.beginPath(),u.ellipse(d(t.x),f(t.z),4*(3+e*.5),4*(2+e*.4),0,0,7),u.fill()}u.globalAlpha=1;for(let[e,t,n,r]of Te)u.beginPath(),u.ellipse(d(e),f(t),(n+.35)*4,(r+.35)*4,0,0,7),u.fill();for(let e of ut)u.fillRect(0,f(e.z)-6,a*4,12);u.fillRect(d(oh.x-oh.w/2-.2),f(oh.z-oh.d/2-.2),(oh.w+.4)*4,(oh.d+1.7)*4),u.beginPath(),u.ellipse(d(0),f(u_),22,28,0,0,7),u.fill();let g=(e,a,o,s)=>{let c=t.createRadialGradient(n(e),r(a),0,n(e),r(a),o*i);c.addColorStop(0,`rgba(24,20,52,${s})`),c.addColorStop(.45,`rgba(24,20,52,${s*.62})`),c.addColorStop(1,`rgba(24,20,52,0)`),t.globalAlpha=1,t.fillStyle=c,t.fillRect(n(e)-o*i,r(a)-o*i,o*2*i,o*2*i)};for(let{name:t,opt:n,at:r}of[...e.lists.values(),...this.woods.lists.values()])if(!n&&!/lily|canoe|grass|flower|campfire/.test(t))for(let e of r){let n=e.elements,r=Math.hypot(n[0],n[2])*(/^tree|cactus/.test(t)?.62:/cliff/.test(t)?.95:/small|short|mushroom/.test(t)?.36:.6);g(n[12],n[14],r,/^tree/.test(t)?.5:.36)}for(let e of this.solids)u.beginPath(),u.arc(d(e.x),f(e.z),e.r*.62*4,0,7),u.fill();this.map.t.needsUpdate=!0;let _=new aa(l);_.generateMipmaps=!1,_.minFilter=gr,this.turf=new ih(this.scene,this.map,this.map.t,_)}walls(e){ut.forEach((t,n)=>{let r=R[n];for(let n=-i_-10;n<=i_+10;n+=2.6)Math.abs(n-t.x)>3&&e.add(`cliff_block_rock`,r,n,t.z,[2.6,1.9+t_()*.7,2.6]);for(let n of[-1,1])e.add(`cliff_block_rock`,r,t.x+n*3.1,t.z,[2.3,3,2.8]),e.add(`statue_obelisk`,r,t.x+n*2.15,t.z+2,1.9),this.solid(t.x+n*2.15,t.z+2,.35);let i=new M({transparent:!0,depthWrite:!1,side:2,uniforms:{t:S,c:{value:new P([`#7ddb5a`,`#a878ff`,`#ff9a4a`,`#8fe4ff`,`#ffd98a`][n])}},vertexShader:`varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`varying vec2 v; uniform float t; uniform vec3 c; void main(){ float f = sin(v.x*18.+sin(v.y*7.-t*3.)*1.6)*.5+.5; float a = (1.-v.y)*(.35+.5*f)*smoothstep(0.,.12,v.x)*smoothstep(1.,.88,v.x); gl_FragColor = vec4(c+.25*f, a);
#include <colorspace_fragment>
 }`}),a=new L(new cr(4,3),i);a.position.set(t.x,1.5,t.z-.7),this.scene.add(a),this.barriers.push(a)});for(let t=or(34);t>or(-288);t-=2.5)for(let n of[-1,1])for(let r=0;r<3;r++){let i=r_(t),a=l_[i];e.add(n_(a.trees),R[i],n*(i_+2+r*3+t_()*1.6),t+t_()*2,a.s*(1+t_()*.45),t_()*6)}for(let t=-i_-7;t<=i_+7;t+=2.4)for(let n=0;n<2;n++)e.add(n_(l_[0].trees),R[0],t+t_(),or(31.5)+n*3+t_(),3+t_(),t_()*6)}camps(e){tt.forEach((t,n)=>{let r=R[r_(t.z)],i=t.x>5?-1:1;e.add(`campfire_stones`,r,t.x,t.z,2.4),e.add(`campfire_logs`,r,t.x,t.z,2.6),this.solid(t.x,t.z,.75);let a=new bt;for(let[e,t,n]of[[.34,.95,`#ff7a2e`],[.22,.66,`#ffc24d`],[.11,.38,`#fff3c4`]]){let r=new L(new v(e,t,7),new Ci({color:n,transparent:!0,opacity:.9}));r.position.y=t/2,a.add(r)}a.position.set(t.x,.15,t.z),this.scene.add(a),this.fires.push(a),e.add(`tent_detailedOpen`,r,t.x+4.4*i,t.z-2.2,3.4,-.5*i),this.solid(t.x+4.4*i,t.z-2.2,1.5),e.add(`log`,r,t.x-1.2*i,t.z+1.9,2.2,1.3*i),this.solid(t.x-1.2*i,t.z+1.9,.6),e.add(`log_stack`,r,t.x+1.9*i,t.z-3,2.4,.4),this.solid(t.x+1.9*i,t.z-3,.7);let o=new Tn([`#d9a441`,`#7a4a2b`],!1,`merchant`);if(o.root.position.set(t.x+3.2*i,0,t.z+.6),o.root.rotation.y=-.6*i,this.scene.add(o.root),this.solid(o.root.position.x,o.root.position.z,.5),e.add(`pot_large`,r,t.x+4.3*i,t.z+.9,1.5),this.merchants.push({x:o.root.position.x,z:o.root.position.z,p:o,camp:n}),n===0){e.add(`tent_smallOpen`,r,-5,13.5,3.4,.7),this.solid(-5,13.5,1.4),e.add(`sign`,r,2.2,3,2.6,0),this.solid(2.2,3,.35);for(let t=-9;t<=9;t++)Math.abs(t)>1&&e.add(`fence_simple`,r,t*1.5,21.5,[1.5,1.8,1.8])}})}free(e,t,n){return t>17&&Math.abs(e)<13?!1:St.every(r=>Math.hypot(e-r.x,t-r.z)>11+n)&&Cn(e,t)>2.2+n&&!ht.some(r=>s_(e,t,r,n))&&!Te.some(r=>s_(e,t,r,n+.5))&&tt.every(r=>Math.hypot(e-r.x,t-r.z)>6.5+n)&&j.every(r=>Math.hypot(e-r.x,t-r.z)>2.4+n)&&vt.every(r=>Math.hypot(e-r[0],t-r[1])>1.8+n)&&ut.every(e=>Math.abs(t-e.z)>2.6)&&Math.hypot(e,t-u_)>9}decor(e){let t=(e,t)=>Math.abs(e-oh.x)<oh.w/2+3&&t>oh.z-oh.d/2-1.6&&t<oh.z+oh.d/2+11,n={add:(n,r,i,a,...o)=>{t(i,a)||e.add(n,r,i,a,...o)}};R.forEach((e,r)=>{let i=l_[r],a=[],o=(t,n,r,i)=>{for(let o=0,s=0;o<n&&s<n*12;s++){let n=(t_()-.5)*(i_*2-1),s=e.z1+t_()*(e.z0-e.z1);this.free(n,s,r)&&!a.some(e=>{let t=e[2]+r,i=n-e[0],a=s-e[1];return i<t&&i>-t&&i*i+a*a<t*t})&&(a.push([n,s,r]),i(n_(t),n,s),o++)}};o(i.trees,i.n*6.6,1.1,(r,a,o)=>{n.add(r,e,a,o,i.s*(.85+t_()*.4),t_()*6),t(a,o)||this.solid(a,o,/tall|column/i.test(r)&&!/pine/.test(r)?1:.55)}),o(i.big,i.n/4*6.6,1,(r,i,a)=>{n.add(r,e,i,a,2.2,t_()*6),t(i,a)||this.solid(i,a,/statue/.test(r)?.6:.95)}),o(i.small,i.n*2.2*6.6,.1,(t,r,i)=>n.add(t,e,r,i,1.7+t_()*.8,t_()*6))})}grass(e){for(let t of ht){let[n,r,i,a]=t,o=R[r_(r)];for(let t=0,s=i*a*6.5;t<s;t++){let t=t_()*7,s=Math.sqrt(t_());e.add(`grass_large`,o,n+Math.cos(t)*s*i,r+Math.sin(t)*s*a,2.2+t_()*1.1,t_()*6,`tall`,0,r)}}}ponds(e){for(let[t,n,r,i]of Te){let a=r_(n),o=new L(new h(1,r>40?160:40),this.atmos?.waterMaterial(a===3?`ice`:`water`)??new ia({color:a===3?`#a9dcec`:`#4fb3d9`,transparent:!0,opacity:.92}));if(o.rotation.x=-Math.PI/2,o.scale.set(r,i,1),o.position.set(t,.03,n),o.receiveShadow=!0,this.scene.add(o),r>40)for(let o=0;o<110;o++){let s=1.571+(o/109-.5)*1.06;e.add(o%3?`rock_smallA`:`glimmer`,R[a],t+Math.cos(s)*r*.99,n+Math.sin(s)*i*.97,1.6+t_()*1.6,t_()*6)}else{for(let o=0;o<26;o++){let s=o/26*6.283;e.add(a===3?`stone_smallB`:`rock_smallA`,R[a],t+Math.cos(s)*r*1.02,n+Math.sin(s)*i*1.02,1.6+t_()*1.3,t_()*6)}if(a!==3){for(let o=0;o<6;o++)e.add(o%2?`lily_large`:`lily_small`,R[a],t+(t_()-.5)*r*1.2,n+(t_()-.5)*i*1.2,2,t_()*6,``,.02);a||e.add(`canoe`,R[a],t-1,n+1,2,.8,``,.04)}}}}summit(e){let t=R[4];e.add(`statue_ring`,t,0,d_,6),this.solid(0,d_,2);for(let n=0;n<8;n++){let r=n/8*6.283+.39;e.add(`statue_column`,t,Math.sin(r)*7.5,u_+Math.cos(r)*7,2.4),this.solid(Math.sin(r)*7.5,u_+Math.cos(r)*7,.5)}this.great=y(`#5a5380`),this.great.scale.setScalar(6),this.great.position.set(0,2.9,d_),this.scene.add(this.great)}places(e){let t=Object.fromEntries(St.map(e=>[e.id,e])),n=e=>R[r_(e.z)],r=(e,t,n,r,i=0)=>{for(let a=0;a<t;a++){let o=a/t*6.283+i;r(e.x+Math.sin(o)*n,e.z+Math.cos(o)*n,o,a)}},i=(t,r,i,a,o,s=0,c=0)=>{e.add(r,n(t),i,a,o,s),c&&this.solid(i,a,c)},a=t.daisies;for(let[e,t]of[[26,7.4],[18,5.4],[11,3.4]])r(a,e,t,(t,n,r,o)=>i(a,[`flower_yellowA`,`flower_purpleA`,`flower_redA`][(o+e)%3],t,n,2.5,r));i(a,`statue_head`,a.x,a.z,3,.4,1),a=t.mushrooms,r(a,14,6.6,(e,t,n,r)=>i(a,r%2?`mushroom_redGroup`:`mushroom_tanTall`,e,t,4.6,n,.5),.2),r(a,5,2.4,(e,t,n)=>i(a,`mushroom_tanTall`,e,t,3,n)),i(a,`stump_round`,a.x,a.z,3.4,0,.8),a=t.giants,[[-5,-3,.5],[3,-5,1.7],[5,3,2.6],[-3,5,.9]].forEach(([e,t,n])=>{i(a,`log`,a.x+e,a.z+t,6,n);for(let r of[-1.5,0,1.5])this.solid(a.x+e+Math.cos(n)*r,a.z+t-Math.sin(n)*r,1)}),r(a,8,9,(e,t,n)=>i(a,`tree_pineTallB`,e,t,5.4,n,.7),.35),a=t.pillars;for(let e of[-6,-2,2,6])for(let t of[-1,1])i(a,`statue_column`,a.x+e,a.z+t*4,3.3,0,.7);i(a,`statue_obelisk`,a.x-8.4,a.z,3.4,0,.8),i(a,`statue_head`,a.x+8,a.z-6.5,3.2,-.7,1.1),a=t.oasis,r(a,9,10.8*ae,(e,t,n,r)=>{e>a.x-14&&i(a,r%3?`palm`:`cactus_tall`,e,t,3.4,n,.6)},.4),a=t.teeth,r(a,11,7,(e,t,n,r)=>{r&&i(a,r%2?`stone_tallB`:`stone_tallD`,e,t,4.4,n,1.2)},1.571),i(a,`stone_largeA`,a.x,a.z,2.4,0,1),a=t.lake,r(a,13,16.5*ae,(e,t,n,r)=>{e>a.x-17&&i(a,r%2?`tree_pineTallB`:`stone_largeC`,e,t,3.2,n,.8)},.2),a=t.whisper,r(a,9,6.6,(e,t,n)=>i(a,`statue_column`,e,t,2.8,n,.6),.17),r(a,18,4.4,(e,t,n)=>i(a,`flower_purpleA`,e,t,2.6,n)),i(a,`statue_ring`,a.x,a.z,3.4,0,1.1),a=t.needle,i(a,`statue_obelisk`,a.x,a.z,7.5,0,1.7),r(a,6,5.6,(e,t,n)=>i(a,`stone_tallD`,e,t,2.2,n,.6)),r(a,16,3.3,(e,t,n)=>i(a,`flower_purpleA`,e,t,2.2,n)),a=t.bay,r(a,14,12.6*ae,(e,t,n,r)=>{e<a.x+15&&i(a,`palm`,e,t,3.3+r%3*.4,n,.5)},.3),e.add(`canoe`,n(a),a.x+2,a.z+2,2.6,.8,``,.04),a=t.crystals;for(let e=0;e<4;e++)for(let t=0;t<6;t++)i(a,`glimmer`,a.x-6.5+t*2.6,a.z-5+e*3.3,2.6+(e*5+t*3)%4*.5,e+t,.5);a=t.orchard;for(let e=0;e<3;e++)for(let t=0;t<4;t++)i(a,`tree_oak`,a.x-7.5+t*5,a.z-5+e*5,3,e+t,.6);r(a,14,8,(e,t,n)=>i(a,`flower_redA`,e,t,2.2,n)),a=t.hollow,r(a,13,9,(e,t,n,r)=>{r&&i(a,r%2?`tree_pineTallB`:`tree_pineRoundA`,e,t,4.8,n,.8)},0),i(a,`stump_round`,a.x,a.z,4,0,.9),i(a,`log`,a.x-3.6,a.z+2,3,.8,.9),r(a,7,5,(e,t,n)=>i(a,`mushroom_redGroup`,e,t,2.4,n)),a=t.sungate;for(let e of[-3.4,3.4])i(a,`statue_obelisk`,a.x+e,a.z,5,0,1.1),i(a,`statue_column`,a.x+e*2,a.z+3,2.8,0,.6);i(a,`statue_ring`,a.x,a.z-6.5,4,0,1.4),r(a,12,9.5,(e,t,n)=>i(a,`cactus_short`,e,t,2.4,n)),a=t.cairns;for(let e=0;e<15;e++){let t=e*2.4,n=1.6+Math.sqrt(e)*2.2;i(a,e%4?`stone_smallB`:`stone_largeC`,a.x+Math.sin(t)*n,a.z+Math.cos(t)*n,e%4?3.6:2,t,e%4?.5:1)}a=t.shells;for(let e=0;e<34;e++){let t=e*.42,n=1+e*.25;i(a,e%5?`rock_smallA`:`glimmer`,a.x+Math.sin(t)*n,a.z+Math.cos(t)*n,e%5?1.7:1.5,t)}}sync(e){for(let t of Object.values(this.npcs))if(t.kind===`keeper`){let n=e.beaten.includes(t.id);this.barriers[t.gate].visible=!n;let r=t.x+(n?3.6:0),i=t.z+(n?3.2:1.2);t.px=r,t.pz=i,t.p.root.position.set(r,0,i),t.solid.x=r,t.solid.z=i}else t.px=t.x,t.pz=t.z;this.barriers[4].visible=!e.won;for(let t of this.pickups)t.mesh.visible=!e.picked.includes(t.i);this.great.glass.material.color.set(e.won?`#ffd45e`:`#5a5380`)}collide(e,t,n){for(let n of this.solids){let r=e.x-n.x,i=e.z-n.z,a=Math.hypot(r,i),o=n.r+t;a<o&&a>1e-4&&(e.x=n.x+r/a*o,e.z=n.z+i/a*o)}for(let[n,r,i,a]of Te){let o=(e.x-n)/(i+t),s=(e.z-r)/(a+t),c=Math.hypot(o,s);c<1&&c>1e-4&&(e.x=n+o/c*(i+t),e.z=r+s/c*(a+t))}ut.forEach((n,r)=>{let i=1.3+t;Math.abs(e.z-n.z)>=i||(!this.barriers[r].visible&&Math.abs(e.x-n.x)<2.6?e.x=Math.max(n.x-1.9+t,Math.min(n.x+1.9-t,e.x)):e.z=n.z+(e.z>=n.z?i:-i))}),e.x=Math.max(-i_,Math.min(i_,e.x)),e.z=Math.max(or(-294),Math.min(or(29.5),e.z))}update(e,t,n,r){this.woods.update(r,t),S.value+=e,this.atmos&&this.house.userData.lights.forEach(e=>{e.material.color.set(`#9ccbe6`).lerp(o_,Math.min(1,this.atmos.night*1.6))}),this.fires.forEach((t,n)=>{t.children.forEach((t,r)=>{t.scale.set(1,1+Math.sin(S.value*(9+r*3)+n)*.16,1),t.rotation.y+=e*(r+1)})});for(let t of this.pickups)t.mesh.rotation.y+=e,t.mesh.position.y=.6+Math.sin(S.value*2+t.i)*.1;let i=e=>Math.abs(e.root.position.z-t.z)<32&&Math.abs(e.root.position.x-t.x)<40;if((this.clock-=e)<0){this.clock=.25;for(let e of this.pieces){let n=e.boundingSphere;e.visible=Math.hypot(n.center.x-t.x,n.center.z-t.z)<n.radius+84}}for(let n of Object.values(this.npcs))i(n.p)&&(n.p.update(e),this.face(n.p.root,t,e,6));for(let n of this.merchants)i(n.p)&&(n.p.update(e),this.face(n.p.root,t,e,5));this.leaves.update(e,t,this.atmos?.rain||0),this.turf.update(e,[t,...this.walkers||[],...this.roamers.filter(e=>Math.hypot(e.c.root.position.x-t.x,e.c.root.position.z-t.z)<14).map(e=>e.c.root.position)]),n&&this.roam(e,t)}face(e,t,n,r){let i=t.x-e.position.x,a=t.z-e.position.z;if(Math.hypot(i,a)>r)return;let o=Math.atan2(i,a)-e.rotation.y;o=Math.atan2(Math.sin(o),Math.cos(o)),e.rotation.y+=o*Math.min(1,n*7)}roam(e,t){let n=r_(t.z),r=R[n];if(this.roamers=this.roamers.filter(e=>{let r=e.c.root.position;return Math.hypot(r.x-t.x,r.z-t.z)<34&&e.zone===n||(e.c.dispose(),!1)}),r.wild.length&&this.roamers.length<5)for(let e=0;e<6;e++){let e=Math.max(2-i_,Math.min(i_-2,t.x+(Math.random()-.5)*52)),i=t.z+(Math.random()-.5)*46;if(i<r.z1+4||i>r.z0-4||Math.hypot(e-t.x,i-t.z)<13||!this.free(e,i,.3)||this.solids.some(t=>Math.hypot(t.x-e,t.z-i)<t.r+1))continue;let a=p_(n);if(!N(a.sp)){de([a.sp]).catch(()=>{});break}let o=new sn(a.sp,1.05*a.size,a.form);o.root.position.set(e,0,i),this.scene.add(o.root),this.roamers.push({c:o,...a,zone:n,wait:Math.random()*3,dir:Math.random()*6});break}for(let t of this.roamers){let n=t.c.root.position;t.wait-=e,t.wait<-2.5&&(t.wait=1+Math.random()*3,t.dir=Math.random()*6.28);let i=t.wait<0;if(t.c.setWalking(i),i){n.x+=Math.sin(t.dir)*e*1.3,n.z+=Math.cos(t.dir)*e*1.3;let i=n.x,a=n.z;this.collide(n,.5),n.z=Math.max(r.z1+3,Math.min(r.z0-3,n.z)),tt.some(e=>Math.hypot(n.x-e.x,n.z-e.z)<7)?(t.dir+=3.14,n.x+=Math.sin(t.dir)*e*3,n.z+=Math.cos(t.dir)*e*3):Math.hypot(n.x-i,n.z-a)>.005&&(t.dir+=2);let o=t.dir-t.c.root.rotation.y;t.c.root.rotation.y+=Math.atan2(Math.sin(o),Math.cos(o))*Math.min(1,e*6)}t.c.update(e)}}removeRoamer(e){e.c.dispose(),this.roamers=this.roamers.filter(t=>t!==e)}};function p_(e){let t=R[e],n=t.wild.reduce((e,t)=>e+t[1],0),r=Math.random()*n,i=(t.wild.find(e=>(r-=e[1])<=0)||t.wild[0])[0];return{sp:i,level:t.lv[0]+Math.floor(Math.random()*(t.lv[1]-t.lv[0]+1)),size:B[i].size,form:ei()}}var m_=e=>e&&typeof e==`object`&&!Array.isArray(e)?e:{},h_=e=>{let t=0x811c9dc5;for(let n of e)t=Math.imul(t^n.charCodeAt(0),16777619);return t>>>0},g_=e=>()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296},__=[{id:`wild`,on:`won-wild`,need:3,text:`Win 3 wild battles`},{id:`catch`,on:`caught`,need:1,text:`Catch a Lanternling`},{id:`fish`,on:`fished`,need:2,text:`Reel in 2 things`},{id:`dig`,on:`dug`,need:2,text:`Dig up 2 sparkling spots`},{id:`berry`,on:`berry`,need:2,text:`Shake 2 berry bushes`},{id:`pet`,on:`pet`,need:3,text:`Pet your Lanternling 3 times`},{id:`rest`,on:`rest`,need:1,text:`Sit by a campfire`},{id:`raid`,on:`raid`,need:1,text:`Calm a Gloom`},{id:`trial`,on:`trial`,need:3,text:`Clear 3 trial lanterns`}],v_=(e=new Date)=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`,y_=e=>{let[t,n,r]=e.split(`-`).map(Number);return v_(new Date(t,n-1,r-1))};function b_(e){let t=g_(h_(e)),n=[...__];return[0,1,2].map(()=>n.splice(Math.floor(t()*n.length),1)[0])}function x_(e,t=v_()){let n=m_(e.daily);return n.day===t&&Array.isArray(n.n)||(n=e.daily={day:t,n:[0,0,0],full:!1,streak:n.full&&n.day===y_(t)&&Number(n.streak)||0}),n}var S_=e=>100+60*(e.beaten||[]).filter(e=>/^k\d$/.test(e)).length;function C_(e,t,n=v_()){let r=e.tally=m_(e.tally);r[t]=(r[t]||0)+1;let i=x_(e,n),a=[];if(b_(n).forEach((n,r)=>{if(!(n.on!==t||i.n[r]>=n.need)&&++i.n[r]===n.need){let t=S_(e);e.coins+=t,a.push({task:n,coins:t})}}),a.length&&!i.full&&b_(n).every((e,t)=>i.n[t]>=e.need)){i.full=!0,i.streak++,r.streak=Math.max(r.streak||0,i.streak);let t=i.streak%7?{bright:2}:{bright:5,tonic:2};for(let[n,r]of Object.entries(t))e.bag[n]=(e.bag[n]||0)+r;a.push({all:!0,streak:i.streak,bag:t})}return a}var w_=(e,t)=>m_(e.tally)[t]||0,T_=e=>e.beaten.filter(e=>/^k\d$/.test(e)).length,E_=[{id:`c5`,name:`Good Company`,icon:`Team`,text:`Catch 5 kinds of Lanternling`,at:e=>[e.caught.length,5]},{id:`c20`,name:`Crowded Camp`,icon:`Team`,text:`Catch 20 kinds of Lanternling`,at:e=>[e.caught.length,20]},{id:`dex`,name:`Full Pages`,icon:`Guide`,text:`Fill the whole field guide`,at:e=>[e.caught.length,ua.length]},{id:`f1`,name:`First Flame`,icon:`Ember`,text:`Win a flame from a Keeper`,at:e=>[T_(e),1]},{id:`f4`,name:`Four Flames`,icon:`Ember`,text:`Win all four flames`,at:e=>[T_(e),4]},{id:`won`,name:`Lamplighter`,icon:`Ideas`,text:`Light the Great Lantern`,at:e=>[+!!e.won,1]},{id:`tide`,name:`Sea Legs`,icon:`Water`,text:`Beat Tidekeeper Nerissa`,at:e=>[+e.beaten.includes(`tide`),1]},{id:`fish`,name:`Patient Hands`,icon:`Water`,text:`Reel in 15 things`,at:e=>[w_(e,`fished`),15]},{id:`gloom`,name:`Gloombreaker`,icon:`Mystic`,text:`Calm 5 Glooms`,at:e=>[w_(e,`raid`),5]},{id:`t5`,name:`Steady Light`,icon:`Spark`,text:`Clear trial lantern 5`,at:e=>[m_(e.trials).best||0,5]},{id:`t12`,name:`Bright Spark`,icon:`Spark`,text:`Clear trial lantern 12`,at:e=>[m_(e.trials).best||0,12]},{id:`bond`,name:`Best Friends`,icon:`Heart`,text:`Fill all five hearts with one Lanternling`,at:e=>[Math.floor(Math.max(0,...[...e.party,...e.box||[]].map(e=>e.friend||0))),40]},{id:`home`,name:`Home Sweet Home`,icon:`Look`,text:`Have 15 things in your cabin`,at:e=>[(Array.isArray(m_(e.home).put)?e.home.put:[]).length,15]},{id:`up`,name:`Bright and Brighter`,icon:`Ideas`,text:`Give one Lanternling 10 upgrades`,at:e=>[Math.max(0,...[...e.party||[],...e.box||[]].map(xd)),10]},{id:`s3`,name:`Regular`,icon:`Quests`,text:`Finish every daily task 3 days running`,at:e=>[w_(e,`streak`),3]},{id:`s7`,name:`Part of the Valley`,icon:`Quests`,text:`Finish every daily task 7 days running`,at:e=>[w_(e,`streak`),7]}],e1=(e,t)=>{let[n,r]=e.at(t);return n>=r},t1=e=>[...e.beaten||[],...E_.filter(t=>e1(t,e)).map(e=>`b:`+e.id),...Array.isArray(e.closet)?e.closet:[]],n1=e=>{let t=e.map(e=>e.level).sort((e,t)=>t-e).slice(0,3);return Math.round(t.reduce((e,t)=>e+t,0)/Math.max(1,t.length))};function r1(e,t,n=Math.random){let r=e%5==0,i=Math.max(2,Math.min(50,Math.round(t*.86-1+e*.55))),a=new Set(Object.values(B).filter(e=>e.evo).map(e=>e.evo[0])),o=ua.filter(e=>{let t=a.has(e);return i<16?!t:i>26?t||!B[e].evo:!0}),s=()=>o[Math.floor(n()*o.length)];return r?[{sp:s(),level:Math.min(50,i+2),boost:1.7}]:Array.from({length:Math.min(3,1+Math.floor(e/4))},()=>({sp:s(),level:i,boost:1}))}var i1=(e,t)=>Math.round((40+t*6)*(1+e*.25)*(e%5?1:2.5)/10)*10;function a1(e,t){let n=e.trials=m_(e.trials),r=n.best||0;return n.best=Math.max(r,t),t>r}var o1=e=>Object.entries(e).map(([e,t])=>`${t} × ${w[e].name}`).join(` and `),s1=[{id:`pie`,giver:`poppy`,title:`Pie Emergency`,kind:`item`,item:`berry`,need:5,goal:`Bring Sun Berries to Nana Poppy`,where:`Shake berry bushes, or buy some at camp.`,ask:[`I promised everyone pie, and I have crust, a tin and no filling.`,`Could you bring me five Sun Berries? The bushes drop them if you shake nicely.`],wait:`Five Sun Berries, dear. The crust is getting nervous.`,done:[`Perfect! The first slice is yours. The second slice is also yours.`],reward:{coins:200,bag:{bigberry:1}}},{id:`chick`,giver:`tuck`,title:`Where Is Button?`,kind:`count`,on:`chick`,need:1,goal:`Find Button the chick and bring her to Tuck`,where:`She likes the quiet corners of the meadow.`,ask:[`My chick Button ran off! She is small and blue and thinks she is a dragon.`,`She went west, I think. Will you look for her?`],wait:`Button likes quiet corners. West, I think. Or the other west.`,done:[`Button! You are in so much trouble. Come here for a hug.`],reward:{coins:150,bag:{lantern:3}}},{id:`fish`,giver:`wade`,title:`Gone Fishing`,kind:`count`,on:`fished`,need:3,goal:`Reel in 3 things at any pond`,where:`Stand at the edge of a pond.`,ask:[`Stand at the edge, cast, and wait. When the bobber goes under, pull.`,`Reel in three things and I will call you a fisher. Boots count.`],wait:`Watch the bobber, not the water. Then keep the fish in the green.`,done:[`Three! I hereby call you a fisher. There is no certificate.`],reward:{coins:120,bag:{bright:2}}},{id:`boot`,giver:`wade`,after:`fish`,title:`The Other Boot`,kind:`count`,on:`boot`,need:1,goal:`Fish up Wade’s lost boot`,where:`It could be in any pond.`,ask:[`Small favour. I lost a boot in the water some time ago. The left one.`,`If you hook it, I would love to stop walking in circles.`],wait:`Left boot. Brown. Probably damp.`,done:[`My boot! And something is living in it. Two gifts in one.`],reward:{coins:300,bag:{bright:1,berry:3}}},{id:`quiet`,giver:`hazel`,title:`Settle the Pines`,kind:`count`,on:`won-wild`,zone:1,need:4,goal:`Win 4 wild battles in the Whispering Pines`,where:`Tall grass in the pines.`,ask:[`The Lanternlings here are wound up tight. Nobody has slept since Tuesday.`,`Win four friendly battles in the pines. It lets them burn off some steam.`],wait:`Still rustling out there. Four battles should do it.`,done:[`Listen to that. Nothing at all. Lovely.`],reward:{coins:350,bag:{herb:2,tonic:1}}},{id:`night`,giver:`nim`,title:`A Friend for the Dark`,kind:`type`,type:`Mystic`,need:1,goal:`Catch a Mystic Lanternling and show Nim`,where:`Duskit and Wispook live in the pines.`,ask:[`I am not scared of the dark. I would just like to meet someone who lives in it.`,`Can you catch a Mystic Lanternling and show me? Then I will know they are nice.`],wait:`A Mystic one, please. Not too big.`,done:[`It waved at me! I think it waved. I am going to sleep so well.`],reward:{coins:250,bag:{bright:2}}},{id:`notes`,giver:`quill`,title:`Field Notes`,kind:`dex`,need:8,goal:`Catch 8 kinds of Lanternling`,where:`Every zone has different ones.`,ask:[`I am writing the definitive book on valley Lanternlings. So far it is a title page.`,`Catch eight different kinds and let me copy your field guide.`],wait:`Eight kinds, please. I have sharpened all my pencils.`,done:[`Magnificent! I will credit you in the footnotes. In quite a large footnote.`],reward:{coins:600,bag:{bright:3}}},{id:`statues`,giver:`quill`,after:`notes`,title:`The Staring Statues`,kind:`count`,on:`statues`,need:1,goal:`Solve the three canyon statues`,where:`Read the sign beside them.`,ask:[`Three old statues in this canyon can be turned. I have pushed them for months.`,`The sign beside them must mean something. You have a fresh pair of arms.`],wait:`Try reading the sign out loud. I did. It helped nobody, but still.`,done:[`You solved it? In one visit? I need to sit down.`],reward:{coins:500,bag:{tonic:1}}},{id:`stew`,giver:`zola`,title:`Secret Ingredient`,kind:`count`,on:`dug`,need:3,goal:`Dig up 3 sparkling spots`,where:`Look for glitter on the ground.`,ask:[`My canyon stew is missing something. I think it is something buried.`,`Dig up three of those sparkling spots for me. Keep whatever is not soup.`],wait:`Three sparkling spots. Follow the glitter.`,done:[`Sand, a pebble and a very old spoon. The spoon! That is what was missing.`],reward:{coins:450,bag:{bigberry:2}}},{id:`cold`,giver:`birger`,title:`Cold Company`,kind:`type`,type:`Frost`,need:1,goal:`Catch a Frost Lanternling and show Birger`,where:`Waddlets roam Frostfall Ridge.`,ask:[`I have fished here for thirty years, and not one penguin has said hello.`,`Bring a Frost Lanternling by. I would like to be introduced properly.`],wait:`Any Frost Lanternling will do. I am not picky, only lonely.`,done:[`Hello there! Look at that. Thirty years, and it shook my hand.`],reward:{coins:700,bag:{bright:3}}},{id:`star`,giver:`vesper`,title:`Summit by Starlight`,kind:`count`,on:`zone`,zone:4,night:!0,need:1,goal:`Visit Lantern Summit at night`,where:`Any campfire lets you wait until dark.`,ask:[`My telescope is too heavy to carry up, and my knees are too old to be asked.`,`Go to the summit at night and tell me how many stars there are.`],wait:`At night, mind you. In the daytime I can count the stars myself. One.`,done:[`Lots, you say? Marvellous. I will write that down.`],reward:{coins:900,bag:{tonic:2}}},{id:`bond`,giver:`tobb`,title:`Thick as Thieves`,kind:`friend`,need:30,goal:`Reach 30 friendship with one Lanternling`,where:`Walk together, pet your lead Lanternling and sit by campfires.`,ask:[`I can tell a lot from how a Lanternling looks at its person.`,`Get truly close to one of yours and come back. Pet it. Share a fire. It adds up.`],wait:`Nearly there. A bit more fussing over it, I think.`,done:[`Now that is a look. You two will be fine anywhere.`],reward:{coins:1e3,bag:{bigberry:3}}},{id:`glint`,giver:`marlow`,title:`Low Tide Treasure`,kind:`count`,on:`dug`,zone:5,need:3,goal:`Dig up 3 sparkling spots on the coast`,where:`Look for glitter on the sand.`,ask:[`The tide brings in marvellous things and then buries them. Very rude.`,`Dig up three spots along the beach before it changes its mind.`],wait:`Three spots. Quickly. The sea is looking at me.`,done:[`A button, a gear and half a crown! Which half? The good half.`],reward:{coins:1800,bag:{bright:5}}},{id:`deep`,giver:`pearl`,title:`Something Big Down There`,kind:`count`,on:`fished`,zone:5,need:4,goal:`Reel in 4 things on the coast`,where:`Cast from the beach or the lagoon.`,ask:[`I heard a splash last night. A big one. With opinions.`,`Reel in four things and tell me if any of them looked guilty.`],wait:`Four things from the sea. I will be over here, not swimming.`,done:[`None of them confessed? Classic. Thank you for asking them.`],reward:{coins:2200,bag:{bigberry:3,tonic:1}}}],c1=Object.fromEntries(s1.map(e=>[e.id,e])),l1=e=>e&&typeof e==`object`&&!Array.isArray(e)?e:{},u1=e=>Array.isArray(e)?e:[];function d1(e){let t=e.life=l1(e.life);return t.quests=l1(t.quests),t.chests=u1(t.chests),t.bushes=l1(t.bushes),t.digs=l1(t.digs),t.met=u1(t.met),t.statues=u1(t.statues).length===3?t.statues:[2,3,0],t.solved=!!t.solved,t.chick=[`lost`,`following`,`home`].includes(t.chick)?t.chick:`lost`,t.casts=Number(t.casts)||0,t.track=c1[t.track]?t.track:null,t}function f1(e,t){let n=d1(t),r=[...t.party,...t.box||[]],i=e.kind===`item`?t.bag[e.item]||0:e.kind===`type`?r.filter(t=>B[t.sp].type===e.type).length:e.kind===`dex`?t.caught.length:e.kind===`friend`?Math.floor(Math.max(0,...r.map(e=>e.friend||0))):n.quests[e.id]?.n||0;return Math.min(e.need,i)}function p1(e,t){let n=d1(t).quests[e.id];return n?.done?`done`:n?f1(e,t)>=e.need?`ready`:`active`:e.after&&!d1(t).quests[e.after]?.done?`locked`:`new`}function m1(e,t){if(p1(e,t)!==`new`)return!1;let n=d1(t);return n.quests[e.id]={n:e.on===`statues`&&n.solved||e.on===`chick`&&n.chick!==`lost`?1:0},n.track=e.id,!0}function h1(e,t,{zone:n=null,night:r=!1}={}){let i=d1(e),a=[];for(let e of s1){let o=i.quests[e.id];!o||o.done||e.on!==t||o.n>=e.need||e.zone!==void 0&&e.zone!==n||e.night&&!r||(o.n++,a.push(e))}return a}function g1(e,t){if(p1(e,t)!==`ready`)return null;let n=d1(t);return e.kind===`item`&&(t.bag[e.item]-=e.need),e.id===`chick`&&(n.chick=`home`),_1(t,e.reward),n.quests[e.id].done=!0,n.track===e.id&&(n.track=s1.find(e=>[`ready`,`active`].includes(p1(e,t)))?.id||null),e.reward}function _1(e,{coins:t=0,bag:n={}}){e.coins+=t;for(let[t,r]of Object.entries(n))e.bag[t]=(e.bag[t]||0)+r}var v1=({coins:e=0,bag:t={}})=>[e&&`${e} coins`,...Object.entries(t).map(([e,t])=>`${t} × ${w[e].name}`)].filter(Boolean).join(`, `);function y1(e,t){let n=s1.filter(t=>t.giver===e);for(let e of[`ready`,`new`,`active`]){let r=n.find(n=>p1(n,t)===e);if(r)return{q:r,state:e}}return null}function b1(e){let t=c1[d1(e).track],n=t&&p1(t,e);return n===`active`||n===`ready`?t:null}var x1={0:[[`snipsnap`,9,3,5],[`snaggle`,3,3,5],[`droplet`,4,3,5]],1:[[`snipsnap`,6,7,10],[`snaggle`,4,7,10],[`droplet`,5,7,10]],3:[[`waddlet`,5,16,19],[`snipsnap`,3,15,18],[`snaggfin`,1,17,19],[`krakhul`,1,18,20]],5:[[`snaggfin`,6,24,28],[`snaggle`,4,23,27],[`snipsnap`,3,24,27],[`krakhul`,2,26,30]]},S1=(e,t)=>{let n=t()*e.reduce((e,t)=>e+t[1],0);return e.find(e=>(n-=e[1])<0)||e[0]};function C1(e,{first:t=!1,wantBoot:n=!1}={},r=Math.random){let i=t?`creature`:S1([[`creature`,46],[`bag`,26],[`coins`,16],[`boot`,n?60:12]],r)[0];if(i===`creature`){let[t,,n,a]=S1(x1[e]||x1[0],r);return{kind:i,creature:{sp:t,level:n+Math.floor(r()*(a-n+1))}}}return i===`bag`?{kind:i,bag:{[S1([[`berry`,5],[`lantern`,4],[`herb`,2],[`bright`,1+e],[`bigberry`,1]],r)[0]]:1}}:i===`coins`?{kind:i,coins:30+e*25+Math.floor(r()*40)}:{kind:i}}var w1=(e,t=Math.random)=>t()<.5?{coins:40+e*30+Math.floor(t()*50)}:{bag:{[S1([[`berry`,5],[`lantern`,4],[`bright`,1+e],[`bigberry`,1],[`tonic`,.5]],t)[0]]:1}},T1=[{name:`red`,color:`#d4513f`,want:0},{name:`blue`,color:`#4a8fd6`,want:2},{name:`gold`,color:`#f0b429`,want:1}],E1=e=>new Promise(t=>setTimeout(t,e)),e0=(e,t)=>e+Math.random()*(t-e),t0=e=>e[Math.floor(Math.random()*e.length)],n0=(e,t,n,r)=>{let i=Math.atan2(t-e.position.x,n-e.position.z)-e.rotation.y;e.rotation.y+=Math.atan2(Math.sin(i),Math.cos(i))*Math.min(1,r)},r0=24e4,i0=6e5,a0=[[-17,12],[12,8],[-23,15],[25,5],[-24,-13],[18,-41],[-21,-53],[22,-62],[-17,-87],[22,-104],[4,-147],[21,-152],[14,-193],[-22,-224],[23,-246],[11,-266],[-60,14],[40,8],[-36,-48],[54,-62],[-54,-98],[50,-110],[-52,-152],[42,-146],[-50,-188],[50,-190],[-50,-242],[54,-252]],o0=[[`m1`,-26,7,{coins:150,bag:{berry:2}}],[`m2`,26,-14,{bag:{lantern:4,herb:1}}],[`p1`,26,-37,{coins:250,bag:{bright:1}}],[`p2`,-26,-56,{bag:{bigberry:2}}],[`c1`,26,-84,{coins:400,bag:{herb:2}}],[`c2`,-26,-103,{bag:{tonic:1,bright:2}}],[`r1`,-26,-135,{coins:600,bag:{bigberry:1}}],[`r2`,26,-146,{bag:{bright:3}}],[`s1`,-20,-204,{coins:1200,bag:{tonic:2}}],[`g1`,26,-222,{coins:1500,bag:{bright:5}}],[`g2`,-26,-286,{coins:2e3,bag:{tonic:3,bigberry:3}}],[`w1`,78,-14,{coins:200,bag:{bright:1}}],[`w2`,-80,-52,{coins:300,bag:{herb:2}}],[`w3`,80,-62,{bag:{tonic:1,bright:1}}],[`w4`,-82,-112,{coins:500,bag:{bright:2}}],[`w5`,84,-108,{bag:{bigberry:3,herb:1}}],[`w6`,-82,-162,{coins:700,bag:{tonic:1}}],[`w7`,86,-152,{bag:{bright:4}}],[`w8`,-82,-202,{coins:900,bag:{bigberry:2}}],[`w9`,82,-190,{coins:900,bag:{tonic:2}}],[`w10`,-86,-256,{coins:1400,bag:{bright:4}}],[`w11`,82,-268,{coins:1800,bag:{tonic:3,bright:3}}]],s0=[[-20,8],[16,6],[-10,-6],[-8,-40],[23,-50],[-24,-66],[-14,-91],[20,-99],[6,-110],[-12,-134],[24,-156],[-20,-190],[10,-228],[-12,-244],[22,-264],[-13,-281],[12,-286],[-80,20],[76,-20],[-78,-70],[80,-44],[-84,-96],[86,-118],[-82,-150],[84,-168],[-84,-190],[84,-204],[-88,-236],[84,-280]];for(let e of[a0,s0])e.forEach(e=>{e[0]=di(e[0]),e[1]=or(e[1])});o0.forEach(e=>{e[1]=di(e[1]),e[2]=or(e[2])}),nr.forEach(([e,t,,n])=>{n%2&&(n%4==1?a0:s0).push([e,t])});var c0=[[16,9,`Pond rules: no diving, no shouting, no winning staring contests against the crabs.`],[-10,5,`Tall grass ahead. It is ticklish, and so are the things in it.`],[4,-24,`Keeper Fern, straight on. Please wipe your boots.`],[-4,-42,`Whispering Pines. If the trees whisper back, be polite.`],[15,-65,`Lost: one boot. If found, please return to the other boot.`],[-8,-83,`Amber Canyon. Bring water. Or bring something that squirts.`],[4,-118,`Beware of falling rocks. The rocks have been told to beware of you.`],[6,-135,`Frostfall Ridge. The snow is free. Please take some.`],[-13,-145,`Thin ice? No. Very proud ice.`],[4,-192,`Lantern Summit. You are now taller than everyone you know.`],[-8,-219,`Glimmer Coast. The crystals glow all by themselves. We have stopped asking.`],[8,-281,`Please do not feed the sea. It has eaten.`]],l0=[{id:`poppy`,name:`Nana Poppy`,look:[`#c86b8a`,`#e9e4da`],role:`farmer`,at:[-6,7],lines:[[`any`,`Shake a berry bush from the bottom. The top ones are for the birds.`],[`any`,`Berries grow back in a few minutes. I have stood and watched.`],[`night`,`Berries taste better by moonlight. That may just be me being hungry.`],[2,`Two flames already? You will want a bigger lunch.`]]},{id:`tuck`,name:`Tuck`,look:[`#5aa9d6`,`#7a4a24`],role:`kid`,kid:!0,at:[5,5.5],lines:[[`any`,`When I grow up I am going to be a Keeper. Or a duck.`],[`any`,`If you pet your Lanternling enough, it finds things for you. That is science.`],[`night`,`I am allowed up this late. Do not ask anyone about it.`],[4,`You have ALL the flames? Can I hold one? Just one?`]]},{id:`wade`,name:`Wade`,look:[`#4f7f6a`,`#5b4636`],role:`fisher`,at:[12.4,16],lines:[[`day`,`Crabs bite best around now. They also bite toes around now.`],[`night`,`Night fishing. Same water, more mystery.`],[`any`,`When it pulls, do not yank. Ease it along and keep it in the green.`],[3,`They say the ridge pond has something with tentacles. Lovely.`]]},{id:`hazel`,name:`Hazel`,look:[`#a8573a`,`#c98a3f`],role:`villager`,at:[-2,-39.5],lines:[[`any`,`I counted the trees once. Then one moved, so I started over.`],[`night`,`Hear that? That is the good kind of quiet.`],[`day`,`The pines keep you cool all day and slightly nervous all night.`],[2,`You beat Umbra? She let you leave? Impressive.`]]},{id:`nim`,name:`Nim`,look:[`#7d6bc4`,`#2a2233`],role:`kid`,kid:!0,at:[8.5,-41],lines:[[`any`,`I named every mushroom here. They are all called Steve.`],[`night`,`It is dark but I am only a normal amount of worried.`],[`day`,`Do you think Duskits nap upside down so their dreams fall out?`]]},{id:`quill`,name:`Professor Quill`,look:[`#6b5a45`,`#d8d4cc`],role:`scholar`,at:[-10.5,-91],lines:[[`any`,`The canyon is ten thousand years old. I arrived on Monday.`],[`any`,`Water beats stone, stone beats spark, and lunch beats everything.`],[`night`,`I do my best reading at night. I do my worst walking then, too.`],[3,`Three flames! History is happening and I left my good pen at home.`]]},{id:`zola`,name:`Zola`,look:[`#e0a03c`,`#2c1d18`],role:`villager`,at:[-1.5,-91.5],lines:[[`any`,`Stew of the day is brown. It is a very good brown.`],[`day`,`You could fry an egg on these rocks. I have. Gritty.`],[`night`,`The canyon gets cold after dark. Stew does not.`]]},{id:`vesper`,name:`Vesper`,look:[`#3f4f8f`,`#e6d9b8`],role:`scholar`,at:[11,-141],lines:[[`day`,`Astronomy is mostly waiting for it to stop being daytime.`],[`night`,`Look up! No, higher. There. Is it not absurd how many there are?`],[`any`,`I named a star after my cat. The cat was not told.`]]},{id:`birger`,name:`Birger`,look:[`#b34b3f`,`#f1ece2`],role:`fisher`,at:[-12.5,-148],lines:[[`any`,`The trick to ice fishing is patience and two pairs of trousers.`],[`night`,`The big one comes up at night. I have seen its eyes. All of them.`],[`day`,`Nice weather. Only mostly freezing.`]]},{id:`tobb`,name:`Tobb`,look:[`#8f6bb0`,`#8a8a96`],role:`villager`,at:[1.5,-189.5],lines:[[`any`,`I came up here for the view and forgot how to go down.`],[`night`,`From here every campfire in the valley looks like a small star.`],[`any`,`Champion Sol practises speeches at dawn. We all pretend not to hear.`],[`won`,`The Great Lantern! I can finally read in bed.`]]},{id:`marlow`,name:`Marlow`,look:[`#d99a4a`,`#6e4a30`],role:`scholar`,at:[7.5,-228],lines:[[`any`,`Every shell on this beach has been catalogued. By me. Twice.`],[`day`,`The palms lean towards the sea. I think they are listening.`],[`night`,`At night the crystals hum. It is nearly a tune.`]]},{id:`pearl`,name:`Pearl`,look:[`#6fb7c8`,`#e8b7a0`],role:`fisher`,at:[-11,-252],lines:[[`any`,`I do not fish for fish. I fish for company.`],[`night`,`The Great Lantern makes a road on the water. Look, right there.`],[`day`,`Sand in my boots, sand in my hat, sand in my sandwich. Perfect.`]]}],u0={prickle:`Prickle hugs back. You will find the spikes later.`,elderoot:`Thornado leans in very carefully. Mostly carefully.`,snipsnap:`Snipsnap clicks its claws and only pinches a little.`,krakhul:`Jellume wraps one ribbon round your wrist. It is a compliment.`,cindimp:`Cindimp growls, then leans into it.`,pyrewyrm:`Pyrewyrm purrs. Your eyebrows get warm.`,cheeplet:`Cheeplet puffs up until it is a perfect ball.`,fawnix:`Fawnix lowers its antlers so you can reach the best leaf.`,buzzle:`Buzzle hums in a slightly better key.`,sporekin:`Sporekin falls asleep on your hand.`,snortle:`Your hand comes away damp. Pufflo looks thrilled.`,duskit:`Duskit squeaks so high that only you two know about it.`,wispook:`Your hand goes through a bit. Wispook apologises.`,dreadskull:`Gloomflare flickers. It tickles, and it is a little cold.`,monoclod:`Rumblerock rumbles. That is a purr, probably.`,bambash:`Bambash gives you a high five. You will need that hand later.`,zorble:`Your hair stands up. Zapkit’s was already up.`,zorbax:`Voltwyrm folds its wings and hums like a kettle.`,waddlet:`Waddlet does a small happy slide.`,glaciyeti:`Nimbelo snows on you, very gently.`,mosshorn:`Mosshorn tilts its horns so you can admire them.`,foxglow:`Foxglow curls its tail round your hand. Toasty.`,shibble:`Twinklet glows a little brighter.`,grumpurr:`Grumpurr allows it. Three strokes. Not four.`,coozle:`Coozle coos once, in what sounds like approval.`,carrabun:`Fernox swishes its tail. You smell like a forest now.`,ribbolt:`Halobit beeps twice. Twice is good.`,snaggle:`Finlet shakes itself dry, all over you.`,snaggfin:`Snaggfin grins. All of it.`,dinkle:`Dinkle squeaks its fiercest squeak.`,rexalith:`Rexalith tries to pat you back. It cannot reach.`,mischimp:`Sproutling hugs you. Your pockets are now empty. No, wait, it gave it back.`,slitherleaf:`Bloomble’s flower opens all the way.`,stegosprout:`You find a daisy on its shell. Shellsprout offers it to you.`,triboulder:`Crystone chimes, softly and slightly out of tune.`,bullrock:`Boulderoo thumps the ground. It was a happy thump.`,alpuff:`Your whole arm disappears into Woolhorn. It is lovely in there.`,snowl:`Frostkit draws a small snowflake on your sleeve.`,direhowl:`Glaciox leans on you with its full weight.`,moonmane:`Moontail wraps its tail round you. Everything goes quiet.`,flameling:`Flameling’s ears flare up. It is warm, not hot. It is being careful.`,flamepup:`Flamepup rolls over and sets fire to one daisy. It looks sorry.`,infernoflare:`Infernoflare lowers its great head. The mane parts so you will not burn.`,droplet:`Droplet wobbles for a full minute.`,cinderwing:`Cinderwing preens your hair. It smells faintly of toast.`,rillet:`Rillet makes a tiny rainbow, just for you.`,grimhide:`Grimhide shuts all its teeth away and leans in.`,umbrim:`You pet a shadow. The shadow pets you back.`,magmaw:`You pat Magmaw with a stick. It appreciates the thought.`,gourdle:`Gourdle’s smile gets one tooth wider.`,sprigget:`Sprigget gives you a sock. It is not yours.`,nocturn:`Nocturn wraps a wing round your shoulders.`,lantern:`Lantern’s flame leans towards your hand.`},d0=new Set([`fawnix`,`carrabun`,`coozle`,`moonmane`,`cheeplet`,`waddlet`,`wispook`,`duskit`,`sporekin`]),f0=new Set([`buzzle`,`bullrock`,`triboulder`,`mischimp`,`dinkle`,`shibble`,`mosshorn`,`monoclod`,`bambash`,`zorble`,`snortle`,`flameling`,`flamepup`,`sprigget`,`magmaw`]),p0=[`You tell the one about the crab who opened a door. It gets a standing ovation, mostly from the crab.`,`You tell the story of how you all met. Everyone remembers it differently.`,`You tell a ghost story. Nobody is scared, but everyone moves a little closer.`,`You tell a joke about a lantern. It goes down well. It was light material.`],m0=0,h0=e=>new ia({color:e});function g0(e){let t=document.createElement(`canvas`);t.width=t.height=64;let n=t.getContext(`2d`);n.lineJoin=n.lineCap=`round`,e(n);let r=new aa(t);return r.colorSpace=o,r}var _0=(e,t,n)=>g0(r=>{r.beginPath(),r.arc(32,32,27,0,7),r.fillStyle=n,r.fill(),r.lineWidth=4,r.strokeStyle=`#272140`,r.stroke(),r.font=`700 42px Fredoka, "Trebuchet MS", sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillStyle=t,r.fillText(e,32,35)}),v0={heart:e=>{e.beginPath(),e.moveTo(32,54),e.bezierCurveTo(-8,28,14,2,32,20),e.bezierCurveTo(50,2,72,28,32,54),e.fillStyle=`#ff6f86`,e.fill(),e.lineWidth=4,e.strokeStyle=`#fff`,e.stroke()},star:e=>{e.beginPath();for(let t=0;t<8;t++){let n=t*Math.PI/4,r=t%2?7:28;e.lineTo(32+Math.sin(n)*r,32-Math.cos(n)*r)}e.closePath(),e.fillStyle=`#fff3b8`,e.fill(),e.lineWidth=3,e.strokeStyle=`#ffc24d`,e.stroke()},drop:e=>{e.beginPath(),e.moveTo(32,8),e.bezierCurveTo(52,34,48,56,32,56),e.bezierCurveTo(16,56,12,34,32,8),e.fillStyle=`#c9efff`,e.fill()},note:e=>{e.fillStyle=`#fff8e8`,e.strokeStyle=`#272140`,e.lineWidth=5,e.beginPath(),e.ellipse(24,47,10,8,0,0,7),e.moveTo(34,47),e.lineTo(34,12),e.lineTo(50,20),e.stroke(),e.fill()},dirt:e=>{e.beginPath(),e.arc(32,32,20,0,7),e.fillStyle=`#9a7048`,e.fill()}},y0=class{constructor(e,t,n){let{h:r,show:i}=e.ui;this.life=e,this.from=t,this.bob=n,this.phase=`cast`,this.t=0,this.early=0,this.held=!1,this.msg=r(`p`,{role:`status`},`Casting…`),this.zone=r(`i.lf-zone`),this.fish=r(`i.lf-fishy`),this.fill=r(`i`),this.reel=r(`div.lf-reel`,{},r(`div.lf-track`,{},this.zone,this.fish),r(`div.lf-prog`,{},this.fill)),this.reel.hidden=!0,this.btn=r(`div.lf-pull.btn.gold`,{role:`button`},`Pull`),this.stopBtn=r(`button.btn`,{tabIndex:-1},`Stop`),this.el=i(r(n.z>e.pos.z?`div.lf-fish.up`:`div.lf-fish`,{},r(`div.lf-card`,{},this.msg,this.reel,r(`div.lf-acts`,{},this.btn,this.stopBtn)))),this.stopBtn.onpointerdown=e=>{e.stopPropagation(),this.end(`stop`)},this.stopBtn.onclick=()=>this.end(`stop`),this.el.onpointerdown=e=>{e.preventDefault(),this.press(!0)},this.off=new AbortController;let a={capture:!0,signal:this.off.signal};addEventListener(`keydown`,e=>{if(e.key===`Escape`)this.end(`stop`);else if([` `,`Enter`,`e`,`E`].includes(e.key))e.repeat||this.press(!0);else return;e.preventDefault(),e.stopImmediatePropagation()},a),addEventListener(`keyup`,e=>{[` `,`Enter`,`e`,`E`].includes(e.key)&&this.press(!1)},a);for(let e of[`pointerup`,`pointercancel`,`blur`])addEventListener(e,()=>this.press(!1),a);this.done=new Promise(e=>{this.resolve=e})}end(e){this.over||(this.over=!0,this.off.abort(),this.el.remove(),this.resolve(e))}wait(){this.phase=`wait`,this.t=0,this.biteAt=e0(1.6,4.2),this.nibble=this.biteAt>2.6?e0(.9,this.biteAt-.9):99}press(e){if(this.held=e,this.btn.classList.toggle(`on`,e),e&&!this.over){if(this.phase===`wait`&&this.t>.35){if(++this.early>2)return this.end(`away`);this.msg.textContent=`Too soon. Wait for the bobber to go right under.`,this.life.ripple(this.bob.x,this.bob.z),this.wait()}else this.phase===`bite`&&(this.phase=`reel`,this.t=0,this.pos=.3,this.v=0,this.f=.45,this.aim=.5,this.aimT=0,this.prog=.34,this.reel.hidden=!1,this.btn.textContent=`Hold`,this.msg.textContent=`Hold for right, let go for left.`,this.life.sfx(`charge`))}}update(e){if(this.over)return;this.t+=e;let t=this.life,n=t.bobber.position;if(this.phase===`cast`){let e=Math.min(1,this.t/.65);n.lerpVectors(this.from,this.bob,e),n.y=this.from.y*(1-e)+.12+Math.sin(e*Math.PI)*1.6,e===1&&(t.ripple(n.x,n.z),t.sfx(`step`),this.msg.textContent=`Wait for it…`,this.wait())}else if(this.phase===`wait`){let e=this.t-this.nibble;n.copy(this.bob),n.y=.12+Math.sin(this.t*2.4)*.03-(e>0&&e<.3?Math.sin(e/.3*Math.PI)*.09:0),e>0&&!this.nibbled&&(this.nibbled=!0,t.ripple(n.x,n.z)),this.t>this.biteAt&&(this.phase=`bite`,this.t=0,this.nibbled=!1,this.msg.textContent=`Now! Pull!`,this.el.classList.add(`hot`),t.sfx(`alert`),t.float(`alert`,n.x,1.1,n.z,.9,.7,0),t.ripple(n.x,n.z),t.splash(n.x,n.z))}else if(this.phase===`bite`)n.y=-.1+Math.sin(this.t*40)*.03,this.t>1.05&&this.end(`away`);else{this.el.classList.remove(`hot`),this.aimT-=e,this.aimT<0&&(this.aim=e0(.08,.92),this.aimT=e0(.5,1.1)),this.f+=Math.max(-.42*e,Math.min(.42*e,this.aim-this.f)),this.v+=(this.held?2.3:-2.3)*e,this.v*=1-1.6*e,this.pos+=this.v*e,this.pos<0&&(this.pos=0,this.v=Math.abs(this.v)*.25),this.pos>.6799999999999999&&(this.pos=.6799999999999999,this.v=-Math.abs(this.v)*.25);let r=this.f>this.pos-.01&&this.f<this.pos+.32+.01;this.prog+=e*(r?.36:-.2),this.zone.style.left=`${this.pos*100}%`,this.zone.style.width=`32%`,this.zone.classList.toggle(`on`,r),this.fish.style.left=`${this.f*100}%`,this.fill.style.width=`${Math.max(0,Math.min(1,this.prog))*100}%`,n.x=this.bob.x+(this.f-.5)*1.2,n.z=this.bob.z,n.y=Math.sin(this.t*14)*.06,this.rip=(this.rip||0)-e,this.rip<0&&(this.rip=.45,t.ripple(n.x,n.z)),this.prog>=1?this.end(`land`):this.prog<=0&&this.end(`away`)}}},b0=class{constructor(e){this.ctx=e,this.ui=e.ui,this.world=e.world,this.pos=e.pos,this.group=new bt,e.scene.add(this.group),this.sfx=t=>e.sfx?.(t),this.t=0,this.still=0,this.things=[],this.anims=[],this.busy=!1,this.ready=!1,this.pets=new Map,this.team=[],this.trail=new Float32Array(256),this.head=0,this.friends={lead:null,chick:null},this.taken=[[0,18,3],[2.2,3,1.2]];for(let e of j)e.kind===`keeper`&&this.taken.push([e.x+3.6,e.z+3.2,1.6]);for(let e of this.world.merchants)this.taken.push([e.x,e.z,1.8]);this.symbols(),this.build(),this.people(),this.watchRoamers()}get life(){return d1(this.ctx.save())}get night(){let e=this.ctx.atmosphere?.isNight;return typeof e==`function`?!!e.call(this.ctx.atmosphere):!!e}spot(e,t,n=.7,{camp:r=!1,offsets:i=[[0,0]]}={}){let a=this.world,o=(e,t)=>Math.abs(e)<i_-1.5&&t<or(28)&&a.solids.every(r=>Math.hypot(r.x-e,r.z-t)>r.r+n+.35)&&this.taken.every(r=>Math.hypot(r[0]-e,r[1]-t)>r[2]+n)&&(r?!c_(e,t)&&tt.every(n=>Math.hypot(e-n.x,t-n.z)>3.3)&&Te.every(n=>Math.hypot((e-n[0])/(n[2]+1),(t-n[1])/(n[3]+1))>1):a.free(e,t,n*.6));for(let r=0;r<16;r+=.6)for(let a=0,s=r?Math.ceil(r*7):1;a<s;a++){let c=e+Math.sin(a/s*6.283)*r,l=t+Math.cos(a/s*6.283)*r;if(i.every(([e,t])=>o(c+e,l+t))){for(let[e,t]of i)this.taken.push([c+e,l+t,n]);return{x:c,z:l}}}return console.warn(`No clear spot near`,e,t),{x:e,z:t}}prop(e,t,n,r,i=0,a=0){let o=new bt,s=new ra;return s.add(e,R[r_(n)],0,0,r),s.build(o),o.position.set(t,a,n),o.rotation.y=i,this.group.add(o),o}thing(e){return e.id??=`life${m0++}`,e.r??=1.7,this.things.push(e),e}mesh(e,t,n,r,i,a){let o=new L(e,t);return o.position.set(n,r,i),o.castShadow=!0,a.add(o),o}symbols(){let e=this.pics=Object.fromEntries(Object.entries(v0).map(([e,t])=>[e,g0(t)]));e.bang=_0(`!`,`#272140`,`#ffc24d`),e.alert=_0(`!`,`#fff`,`#e0563f`),e.dots=_0(`…`,`#6d6485`,`#fff8e8`),e.tick=_0(`?`,`#fff`,`#4fae54`),e.zed=_0(`z`,`#272140`,`#c4dcee`),this.pool=Array.from({length:36},()=>{let e=new nt(new da({transparent:!0,depthWrite:!1}));return e.visible=!1,e.life=0,e.v=new z,this.group.add(e),e}),this.next=0;let t=new lt(.82,1,28);this.rings=Array.from({length:5},()=>{let e=new L(t,new Ci({color:`#fff`,transparent:!0,depthWrite:!1}));return e.rotation.x=-Math.PI/2,e.visible=!1,e.age=9,this.group.add(e),e}),this.nextRing=0,this.bobber=new bt,this.mesh(new le(.13,12,8,0,7,0,1.6),h0(`#e0483a`),0,0,0,this.bobber),this.mesh(new le(.13,12,8,0,7,1.5,1.7),h0(`#fff8e8`),0,0,0,this.bobber),this.bobber.visible=!1,this.group.add(this.bobber),this.line=new ti(new yt().setAttribute(`position`,new Ti(new Float32Array(33),3)),new ca({color:`#fff8e8`,transparent:!0,opacity:.8})),this.line.frustumCulled=!1,this.line.visible=!1,this.group.add(this.line),this.rod=new bt;let n=this.mesh(new ur(.018,.04,2,6),h0(`#8a5a34`),0,.8,0,this.rod);n.castShadow=!1,this.rod.rotation.x=.85,this.rod.position.set(.36,.75,.3),this.tip=new z,this.eye=new z}float(e,t,n,r,i=1.2,a=.5,o=.9,s=0){let c=this.pool[this.next=(this.next+1)%this.pool.length];return c.material.map=this.pics[e],c.material.needsUpdate=!0,c.position.set(t,n,r),c.v.set(e0(-s,s),o,e0(-s,s)),c.life=c.max=i,c.size=a,c.grav=e===`drop`||e===`dirt`?7:0,c.scale.setScalar(.01),c.visible=!0,c}hearts(e,t,n=5){for(let r=0;r<n;r++)setTimeout(()=>this.float(`heart`,e.x+e0(-.4,.4),t+e0(0,.3),e.z+.2,1.4,e0(.3,.5),.9,.25),r*130)}sparkle(e,t,n,r=8){this.ctx.atmosphere?.burst&&this.ctx.atmosphere.burst(this.tip2=new z(e,t,n),`#ffd45e`,r*2);for(let i=0;i<r;i++)this.float(`star`,e,t,n,e0(.6,1.1),e0(.2,.42),e0(.6,1.8),1.3)}splash(e,t){for(let n=0;n<6;n++)this.float(`drop`,e,.1,t,.6,e0(.14,.24),e0(1.6,2.6),1)}ripple(e,t){if(this.ctx.atmosphere?.ripple)return this.ctx.atmosphere.ripple(e,t);let n=this.rings[this.nextRing=(this.nextRing+1)%this.rings.length];n.position.set(e,.05,t),n.age=0,n.visible=!0}tween(e,t,n){this.anims.push({t:0,dur:e,fn:t,end:n})}build(){let e=[[0,.52,0,.62],[.5,.36,.12,.44],[-.48,.38,.1,.46],[.06,.34,.44,.42],[-.05,.36,-.42,.42]],t=O(e.map(([e,t,n,r])=>new A(r,1).rotateY(e*5).translate(e,t,n))),n={},r=O(Array.from({length:15},(t,n)=>{let[r,i,a,o]=e[n%5],s=Math.atan2(r,a)+Math.sin(n*2.7)*.9,c=.35+n%3*.25,l=Math.sqrt(1-c*c);return new le(.095,8,6).translate(r+Math.sin(s)*l*o,i+c*o,a+Math.cos(s)*l*o)})),i=h0(`#e2433f`),a=h0(`#7f6fe0`);a0.forEach(([e,o],s)=>{let{x:c,z:l}=this.spot(e,o,.9),u=R[r_(l)],d=new bt,f=s%4==3;d.position.set(c,0,l),d.rotation.y=s*1.7,this.group.add(d),this.world.solid(c,l,.75),this.mesh(t,n[u.name]??=new ia({color:new P(u.leaf).multiplyScalar(.88),flatShading:!0}),0,0,0,d).receiveShadow=!0;let p=this.mesh(r,f?a:i,0,0,0,d),m=this.thing({id:`bush`+s,x:c,z:l,r:1.9,g:d,fruit:p,bush:!0,on:()=>p.visible,label:`Shake the berry bush`,run:()=>this.shake(m,f?`bigberry`:`berry`)})}),this.chest=(e,t,n,r,i=!1)=>{let a=new bt,{g:o,top:s}=f(i);a.position.set(t,0,n),a.add(o),this.group.add(a),a.visible=!i;let c=this.thing({id:`chest:`+e,key:e,x:t,z:n,r:1.6,g:a,top:s,loot:r,chest:!0,hidden:i,on:()=>!c.hidden&&!this.life.chests.includes(e),label:`Open the chest`,run:()=>this.open(c)});return i||(c.solid=this.world.solid(t,n,.55)),c};for(let[e,t,n,r]of o0){let{x:i,z:a}=this.spot(t,n,.9);this.chest(e,i,a,r)}let o=new h(.5,14),s=new ia({color:`#8b6844`,transparent:!0,opacity:.8,depthWrite:!1});this.twinkles=[],s0.forEach(([e,t],n)=>{let{x:r,z:i}=this.spot(e,t,.5),a=new bt;a.position.set(r,0,i),this.group.add(a);let c=this.mesh(o,s,0,.025,0,a);c.rotation.x=-Math.PI/2,c.castShadow=!1;for(let e=0;e<3;e++){let t=new nt(new da({map:this.pics.star,transparent:!0,depthWrite:!1}));t.position.set((e-1)*.35,.3+e%2*.35,e%2*.2),t.ph=n+e*2.1,a.add(t),this.twinkles.push(t)}let l=this.thing({id:`dig`+n,x:r,z:i,r:1.4,g:a,dig:!0,on:()=>a.visible&&!l.empty,label:`Dig here`,run:()=>this.dig(l)})}),c0.forEach(([e,t,n],r)=>{let{x:i,z:a}=this.spot(di(e),or(t),.5),o=this.prop(`sign`,i,a,2.6);this.world.solid(i,a,.35),this.sign(`sign`+r,i,a,n,o)}),this.sign(`signcamp`,2.2,3,`North: Keeper Fern, the pines and adventure. South: a fence. We are quite proud of the fence.`);let c=this.spot(di(-20),or(-107),.75,{offsets:[[-2.6,0],[0,-1.4],[2.6,0],[0,3.6],[0,.7]]}),l=new ur(.75,.85,.22,20),u=new v(.2,.42,3);this.statues=T1.map((e,t)=>{let n=c.x+[-2.6,0,2.6][t],r=c.z+[0,-1.4,0][t],i=new bt;i.position.set(n,0,r),this.group.add(i),this.world.solid(n,r,.75);let a=this.prop(`statue_head`,0,r,2.3);a.position.set(0,.2,0),i.add(a),this.mesh(l,h0(e.color),0,.11,0,i);let o=this.mesh(u,h0(`#fff8e8`),0,.24,.62,i);return o.rotation.set(Math.PI/2,0,0),o.scale.set(1,1,.35),this.thing({id:`statue`+t,x:n,z:r,r:1.75,g:i,on:()=>!this.life.solved,label:`Turn the ${e.name} statue`,run:()=>this.turnStatue(t)})}),this.prize=this.chest(`statues`,c.x,c.z+.7,{coins:800,bag:{bright:3,tonic:2,bigberry:1}},!0),this.sign(`signstatue`,c.x,c.z+3.6,[`Red misses the meadow. Blue watches the summit. Gold is waiting for the sunrise.`,`Underneath, in smaller letters: the meadow is south, and the sun has always come up in the east.`],this.prop(`sign`,c.x,c.z+3.6,2.6)),this.world.solid(c.x,c.z+3.6,.35);let d=this.spot(di(-25),or(-6),.6);this.nest=d,this.thing({id:`chick`,x:d.x,z:d.z,r:1.7,on:()=>this.life.chick===`lost`,label:`Call Button the chick`,run:()=>this.findChick()})}sign(e,t,n,r,i){this.thing({id:e,x:t,z:n,r:1.6,g:i,label:`Read the sign`,run:()=>this.cut(async()=>{this.face(t,n),await this.ui.say(null,...[r].flat())})})}people(){let e=this.ctx.Person||Tn;this.folk=l0.map((t,n)=>{let{x:r,z:i}=this.spot(di(t.at[0]),or(t.at[1]),.55,{camp:!0}),a=new e(t.look,!1,t.role);t.kid&&!a.hold&&a.root.scale.setScalar(.74),a.root.position.set(r,0,i),a.root.rotation.y=n,this.group.add(a.root);let o=new nt(new da({map:this.pics.bang,transparent:!0,depthWrite:!1}));o.visible=!1,this.group.add(o);let s={...t,p:a,mark:o,hx:r,hz:i,x:r,z:i,tx:r,tz:i,rest:1+n%4,line:0,solid:this.world.solid(r,i,.42),waveT:0,hello:0};return s.thing=this.thing({id:`folk:`+t.id,x:r,z:i,r:2,label:`Talk to ${t.name}`,run:()=>this.talk(s)}),s})}sync(){if(!this.ctx.save())return;let e=this.life,t=Date.now();this.ready=!0;for(let n of this.things)if(n.bush&&(n.fruit.visible=!(e.bushes[n.id]>t-r0)),n.dig&&this.setDig(n,e.digs[n.id]>t-i0),n.chest){let t=e.chests.includes(n.key);n.top.rotation.x=t?-1.9:0,n===this.prize&&this.showPrize(e.solved)}this.statues.forEach((t,n)=>{t.g.rotation.y=e.statues[n]*Math.PI/2});for(let e of[`lead`,`chick`])this.drop(e);this.fillTrail(),this.known=Object.fromEntries(s1.map(e=>[e.id,`${p1(e,this.ctx.save())}${f1(e,this.ctx.save())}`])),this.follow(0,!0),this.marks()}showPrize(e){this.prize.hidden=!e,this.prize.g.visible=e,e&&!this.prize.solid&&(this.prize.solid=this.world.solid(this.prize.x,this.prize.z,.55)),!e&&this.prize.solid&&(this.world.solids.splice(this.world.solids.indexOf(this.prize.solid),1),this.prize.solid=null)}setDig(e,t){e.empty=t,e.g.children.forEach((e,n)=>{n&&(e.visible=!t)})}event(e,t={}){this.ctx.save()&&(this.ready||this.sync(),e===`zone`&&(this.zone=t.zone),this.ctx.did?.(e,t),h1(this.ctx.save(),e,{zone:e===`zone`?t.zone:r_(this.pos.z),night:this.night}),this.check())}check(){let e=this.ctx.save(),t=null,n=null;for(let r of s1){let i=p1(r,e),a=`${i}${f1(r,e)}`;this.known&&this.known[r.id]!==a&&(i===`ready`?(t=`Ready to hand in: ${r.title}`,n=r):i===`active`&&r.kind!==`friend`&&f1(r,e)>parseInt(this.known[r.id].replace(/\D+/,``))&&(t??=`${r.title}: ${f1(r,e)} of ${r.need}`)),this.known&&(this.known[r.id]=a)}t&&setTimeout(()=>{n&&p1(n,e)!==`ready`||this.ui.toast(t,3e3)},900),this.marks(),this.ctx.changed?.()}marks(){if(this.ready)for(let e of this.folk){let t=y1(e.id,this.ctx.save());e.q=t?.state,e.mark.visible=!!t,t&&(e.mark.material.map=this.pics[{ready:`tick`,new:`bang`,active:`dots`}[t.state]],e.mark.material.needsUpdate=!0)}}goal(){return this.ctx.save()?function(e){let t=b1(e);return t?p1(t,e)===`ready`?`Hand in: ${t.title}`:t.need>1?`${t.goal} (${f1(t,e)}/${t.need})`:t.goal:null}(this.ctx.save()):null}async cut(e){if(!this.busy){this.busy=!0,this.ctx.setMode(`cut`);try{await e()}catch(e){console.error(e)}finally{this.game?.end(`stop`),this.game=null,this.bobber.visible=this.line.visible=!1,this.rod.removeFromParent(),this.ctx.player.hold?.(null),this.sitting=!1,this.clearTeam(),document.querySelectorAll(`.lf-fade, .lf-sit`).forEach(e=>e.remove()),this.busy=!1,this.check(),this.ctx.persist(),this.ctx.setMode(`walk`)}}}face(e,t){let n=this.ctx.player.root,r=n.rotation.y,i=Math.atan2(e-this.pos.x,t-this.pos.z)-r;i=Math.atan2(Math.sin(i),Math.cos(i)),this.tween(.22,e=>{n.rotation.y=r+i*e})}pocket(e){return _1(this.ctx.save(),e),v1(e)}shake(e,t){return this.cut(async()=>{this.face(e.x,e.z),this.ctx.player.emote?.(`pickup`),this.sfx(`step`),this.tween(.7,t=>{e.g.rotation.z=Math.sin(t*28)*.13*(1-t),e.g.scale.set(1+Math.sin(t*20)*.05*(1-t),1,1)}),await E1(330);let n=t===`berry`?1+ +(Math.random()<.45):1;e.fruit.visible=!1,this.life.bushes[e.id]=Date.now(),this.sparkle(e.x,1,e.z,5),this.sfx(`item`),this.pocket({bag:{[t]:n}}),this.event(`berry`),this.ui.toast(`${((e,t)=>`${t} × ${w[e].name}`)(t,n)}. They grow back in a few minutes.`),await E1(380)})}open(e){return this.cut(async()=>{this.face(e.x,e.z),this.ctx.player.emote?.(`pickup`),this.sfx(`shake`),this.tween(.45,t=>{e.top.rotation.x=-1.9*t*(2-t),e.g.position.y=Math.sin(t*Math.PI)*.12}),await E1(420),this.life.chests.push(e.key);let t=this.pocket(e.loot);this.sfx(`caught`),this.sparkle(e.x,.8,e.z,12),await E1(350),await this.ui.say(null,`You found ${t}!`)})}dig(e){return this.cut(async()=>{this.face(e.x,e.z),this.ctx.player.emote?.(`pickup`);for(let t=0;t<3;t++){this.sfx(`step`);for(let t=0;t<4;t++)this.float(`dirt`,e.x,.1,e.z,.6,e0(.14,.26),e0(1.8,3),1);await E1(270)}let t=w1(r_(e.z));this.setDig(e,!0),this.life.digs[e.id]=Date.now(),this.sfx(`item`),this.sparkle(e.x,.5,e.z,6),this.ui.toast(`You dug up ${this.pocket(t)}!`),this.event(`dug`),await E1(300)})}turnStatue(e){return this.cut(async()=>{let t=this.life,n=this.statues[e],r=n.g.rotation.y;if(this.face(n.x,n.z),t.statues[e]=(t.statues[e]+1)%4,this.sfx(`step`),this.tween(.42,e=>{n.g.rotation.y=r+Math.PI/2*(e*e*(3-2*e)),n.g.position.y=Math.sin(e*40)*.015*(1-e)}),await E1(440),this.sfx(`shake`),(e=>T1.every((t,n)=>e[n]===t.want))(t.statues)){t.solved=!0,this.sfx(`caught`);for(let e of this.statues)this.sparkle(e.x,1.8,e.z,5);this.showPrize(!0),Math.hypot(this.pos.x-this.prize.x,this.pos.z-this.prize.z)<1.1&&(this.pos.z=this.prize.z+1.05),this.tween(.9,e=>{this.prize.g.position.y=-1*(1-e)**2}),await E1(900),this.event(`statues`),await this.ui.say(null,`The statues rumble, settle and look very pleased. A chest rises between them.`)}})}findChick(){return this.cut(async()=>{this.face(this.nest.x,this.nest.z);let e=this.friends.chick;this.sfx(`alert`),e&&(this.float(`bang`,this.nest.x,1.1,this.nest.z,.9,.5,.2),e.hop=1),await E1(700),this.life.chick=`following`,this.hearts(this.nest,.7,3),await this.ui.say(null,`Peep! It is Button. She looks you over, decides you are a very tall chicken, and falls in behind you.`),this.event(`chick`)})}pondNear(){for(let e=0;e<Te.length;e++){let[t,n,r,i]=Te[e];if(((this.pos.x-t)/(r+1.5))**2+((this.pos.z-n)/(i+1.5))**2<1)return e}return-1}fish(e){return this.cut(async()=>{let[t,n]=Te[e],r=this.life,i=r_(n),a=this.ctx.player;for(this.face(t,n),a.hold?a.hold(`fish`):a.root.add(this.rod),await E1(260);;){let e=Math.hypot(t-this.pos.x,n-this.pos.z),o=Math.min(3.1,e)/e,s=new z(this.pos.x+(t-this.pos.x)*o,0,this.pos.z+(n-this.pos.z)*o);this.rodTip(),this.sfx(`throw`),this.bobber.position.copy(this.tip),this.bobber.visible=this.line.visible=!0,this.game=new y0(this,this.tip.clone(),s);let c=await this.game.done;if(this.game=null,c===`stop`)return;if(c===`away`){if(this.bobber.visible=this.line.visible=!1,this.splash(s.x,s.z),this.sfx(`weak`),await this.ui.choose(`It got away`,[`Cast again`,`Put the rod away`],t0([`The bobber looks as disappointed as you do.`,`Somewhere down there, a crab is laughing.`,`It left a small, rude bubble.`]))!==0)return;continue}r.casts++,this.splash(s.x,s.z),this.sfx(`item`);let l=r.quests.boot&&!r.quests.boot.done&&!r.quests.boot.n,u=C1(i,{first:r.casts===1,wantBoot:l});if(this.bobber.visible=this.line.visible=!1,this.event(`fished`),u.creature){a.hold?.(null),this.rod.removeFromParent(),await this.ui.say(null,`Something is pulling back. It is a ${B[u.creature.sp].name}!`),this.ctx.persist(),await this.ctx.wild(u.creature);return}if(u.kind===`boot`)this.event(`boot`),await this.ui.say(null,l?`You reel in a left boot. It is brown, damp and exactly what Wade described.`:t0([`You reel in an old boot. It is not your size, so you put it back.`,`An old boot! It has seen things. You let it go.`]));else{let e=this.pocket(u);await this.ui.say(null,`You reel in ${e}. ${u.coins?`Someone made a lot of wishes here.`:`Barely even damp.`}`)}if(this.ctx.persist(),await this.ui.choose(`Cast again?`,[`Cast again`,`Put the rod away`])!==0)return}})}rodTip(){let e=this.ctx.player;if(this.rod.parent)this.rod.updateWorldMatrix(!0,!1),this.tip.set(0,1.8,0).applyMatrix4(this.rod.matrixWorld);else if(e.rodTip)e.rodTip(this.tip);else{let t=e.root.rotation.y;this.tip.set(this.pos.x+Math.sin(t)*1.4,2.1,this.pos.z+Math.cos(t)*1.4)}}drawLine(){this.rodTip();let e=this.line.geometry.attributes.position,t=this.bobber.position,n=this.game?.phase===`reel`||this.game?.phase===`bite`?.05:.45;for(let r=0;r<=10;r++){let i=r/10;e.setXYZ(r,this.tip.x+(t.x-this.tip.x)*i,this.tip.y+(t.y-this.tip.y)*i-Math.sin(i*Math.PI)*n,this.tip.z+(t.z-this.tip.z)*i)}e.needsUpdate=!0}talk(e){return this.cut(async()=>{let t=this.ctx.save(),n=this.life,r=(...t)=>this.ui.say(e.name,...t);e.chat=!0,this.face(e.x,e.z),e.p.emote?.(`interact`);try{n.met.includes(e.id)||n.met.push(e.id);let i=y1(e.id,t);if(i?.state===`ready`){let n=g1(i.q,t);e.p.emote?.(`cheer`),this.hearts(e.p.root.position,e.kid?1.5:2,3),i.q.id===`chick`&&this.drop(`chick`),await r(...i.q.done),this.sfx(`caught`),this.known[i.q.id]=`done`+f1(i.q,t),await this.ui.say(null,`You finished “${i.q.title}” and got ${v1(n)}.`);return}if(i?.state===`new`){await r(...i.q.ask),await this.ui.choose(i.q.title,[`Happy to help`,`Maybe later`],`${i.q.goal}. Reward: ${v1(i.q.reward)}.`)===0?(m1(i.q,t),this.sfx(`item`),this.known[i.q.id]=`active0`,e.p.emote?.(`cheer`),this.ui.toast(`New quest: ${i.q.title}`)):await r(`No rush. I will be right here, being patient.`);return}if(i&&e.line++%2==0)return await r(i.q.wait);let a=j.filter(e=>e.kind===`keeper`&&t.beaten.includes(e.id)).length,o=e=>e===`any`||(e===`night`?this.night:e===`day`?!this.night:e===`won`?t.won:a>=e),s=e.lines.filter(e=>o(e[0]));e.said=((e.said??-1)+1)%s.length,await r(s[e.said][1])}finally{e.chat=!1}})}walkFolk(e){for(let t of this.folk){let n=t.p.root,r=Math.hypot(n.position.x-this.pos.x,n.position.z-this.pos.z)<58;if(n.visible=r,t.mark.visible=r&&!!t.q&&this.ready,!r)continue;let i=Math.hypot(n.position.x-this.pos.x,n.position.z-this.pos.z),a=i<4.2&&this.ready||t.chat;t.waveT=Math.max(0,t.waveT-e),t.hello-=e;let o=0;if(a)n0(n,this.pos.x,this.pos.z,e*7),t.p.lookAt?.(this.eye.set(this.pos.x,1.3,this.pos.z));else{t.p.lookAt?.(null),t.rest-=e;let r=t.tx-t.x,i=t.tz-t.z,a=Math.hypot(r,i);if(t.rest<0&&a>.1){o=t.kid?1.9:1.05;let s=Math.min(a,o*e);t.x+=r/a*s,t.z+=i/a*s,n0(n,t.tx,t.tz,e*8),a-s<.12&&(t.rest=e0(2.5,7))}else if(t.rest<0){let e=Math.random()*6.28,n=e0(.8,2.4),r=t.hx+Math.sin(e)*n,i=t.hz+Math.cos(e)*n,a=!c_(r,i);for(let e=.25;a&&e<=1;e+=.25){let n=t.x+(r-t.x)*e,o=t.z+(i-t.z)*e;a=this.world.solids.every(e=>e===t.solid||Math.hypot(e.x-n,e.z-o)>e.r+.5)&&tt.every(e=>Math.hypot(n-e.x,o-e.z)>2.9)&&Te.every(e=>Math.hypot((n-e[0])/(e[2]+.7),(o-e[1])/(e[3]+.7))>1)}a?(t.tx=r,t.tz=i):t.rest=.6,Math.random()<.3&&(t.rest=e0(2,4),t.kid&&t.p.emote?.(`cheer`))}}if(t.role===`fisher`){let r=!a&&!o&&t.rest>0;if(t.p.hold?.(r?`fish`:null),r){let r=Te.reduce((e,n)=>Math.hypot(e[0]-t.x,e[1]-t.z)<Math.hypot(n[0]-t.x,n[1]-t.z)?e:n);n0(n,r[0],r[1],e*4)}}this.ready&&i<6.5&&t.hello<0&&!t.chat?(t.hello=45,t.waveT=1.5,t.p.emote?.(`wave`)):i>9&&t.hello>6&&(t.hello=6),n.position.x=t.thing.x=t.solid.x=t.x,n.position.z=t.thing.z=t.solid.z=t.z,t.p.speed=o,t.p.update(e),!t.p.emote&&t.waveT>0&&t.p.arms&&(t.p.arms[1].rotation.z=2.5+Math.sin(t.waveT*14)*.35,t.p.arms[1].rotation.x=0),t.mark.position.set(t.x,(t.kid?1.75:2.3)+Math.sin(this.t*2.6+t.hx)*.07,t.z),t.mark.scale.setScalar(t.q===`active`?.42:.62)}}drop(e){let t=this.friends[e];t&&(t.c.dispose(),this.friends[e]=null)}fillTrail(){let e=this.ctx.player?.root.rotation.y||0;this.head=0;for(let t=0;t<128;t++)this.trail[t*2]=this.pos.x-Math.sin(e)*(128-t)%128*.012,this.trail[t*2+1]=this.pos.z-Math.cos(e)*(128-t)%128*.012}want(e){let t=this.ctx.save(),n=t.life;if(e===`chick`)return n?.chick===`following`?`chick`:null;let r=t.party[0];return r&&r.hp>0?r.uid+r.sp+(Sd(r)||``):null}follow(e,t=!1){let n=this.ctx.save(),r=this.pos,i=this.trail,a=this.head,o=i[a*2],s=i[a*2+1],c=Math.hypot(r.x-o,r.z-s);c>9?(this.fillTrail(),t=!0):c>.2&&(this.head=(a+1)%128,i[this.head*2]=r.x,i[this.head*2+1]=r.z,this.steps=(this.steps||0)+c,this.steps>45&&(this.steps=0,this.befriend(n.party[0],1)));let l=0;for(let a of[`lead`,`chick`]){let o=this.want(a),s=this.friends[a];if(a===`chick`&&!o){this.idleChick(e);continue}if(o&&!N(a===`chick`?`cheeplet`:n.party[0].sp)){de([a===`chick`?`cheeplet`:n.party[0].sp]).catch(()=>{});continue}if(s&&s.key!==o&&(this.sparkle(s.c.root.position.x,.6,s.c.root.position.z,4),this.drop(a),s=null),!o)continue;let c=!s;if(c){let e=a===`chick`?`cheeplet`:n.party[0].sp,t=a===`chick`?.5:Math.min(1.35,.95*B[e].size),r=new sn(e,t,a===`chick`?0:n.party[0].form,a===`chick`?null:Sd(n.party[0]));s=this.friends[a]={c:r,key:o,sp:e,size:t,wide:Math.min(.9,r.p.width*t/2),idle:2,hop:0,once:0},this.group.add(r.root)}l+=.85+s.wide*(a===`lead`?1:1.3)+(a===`chick`?.2:0);let u=(this.head-Math.round(l/.2)+256)%128,d=s.c.root.position,f=i[u*2],p=i[u*2+1];if(c||t){if(d.set(a===`chick`&&c&&!t?this.nest.x:f,0,a===`chick`&&c&&!t?this.nest.z:p),Math.hypot(d.x-r.x,d.z-r.z)<.6){let e=this.ctx.player?.root.rotation.y||0;d.x=r.x-Math.sin(e)*l,d.z=r.z-Math.cos(e)*l,this.world.collide(d,.3)}Math.hypot(d.x-r.x,d.z-r.z)>12&&d.set(r.x,0,r.z+l)}if(s.c.root.visible=!this.sitting,this.sitting)continue;let m=f-d.x,h=p-d.z,g=Math.hypot(m,h),_=Math.hypot(d.x-r.x,d.z-r.z),v=.55+s.wide,y=0,b=Math.hypot(this.vx||0,this.vz||0),x=b?this.vx/b:0,S=b?this.vz/b:0,C=(d.x-r.x)*x+(d.z-r.z)*S,w=(d.x-r.x)*S-(d.z-r.z)*x;if(b>.001&&b<1&&C>-.2&&_<2.2){if(Math.abs(w)<v+.1){let t=w<0?-1:1;y=5.5,d.x+=S*t*y*e,d.z-=x*t*y*e,this.world.collide(d,.25)}}else g>.12&&(_>v||g>.8)&&(y=Math.min(g/Math.max(e,.001),Math.max(1.4,g*4.4)),d.x+=m/g*y*e,d.z+=h/g*y*e);let T=d.x-r.x,ee=d.z-r.z,E=Math.hypot(T,ee);if(E<v){let t=E>.01?1/E:0,n=Math.min(v-E,e*6);d.x+=(t?T*t:1)*n,d.z+=ee*t*n,this.world.collide(d,.25)}let D=y>.6&&e>0;D?(n0(s.c.root,f,p,e*10),s.idle=e0(3,6),s.once=0):(n0(s.c.root,r.x,r.z,e*5),s.idle-=e,s.idle<0&&(s.idle=e0(4,9),this.trick(s))),s.c.setWalking(D),this.animate(s,e)}}idleChick(e){let t=this.life,n=this.folk.find(e=>e.id===`tuck`),r=t.chick===`home`,i=r?n.x+.75:this.nest.x,a=r?n.z+.45:this.nest.z,o=r?`home`:`lost`,s=this.friends.chick;s&&s.key!==o&&(this.drop(`chick`),s=null);let c=Math.hypot(i-this.pos.x,a-this.pos.z)<48;if(!s){if(!c)return;if(!N(`cheeplet`)){de([`cheeplet`]).catch(()=>{});return}let e=new sn(`cheeplet`,.5);s=this.friends.chick={c:e,key:o,sp:`cheeplet`,size:.5,wide:.3,idle:1,hop:0,once:0},e.root.position.set(i,0,a),this.group.add(e.root)}if(s.c.root.visible=c,!c)return;let l=s.c.root.position,u=Math.hypot(i-l.x,a-l.z),d=u>.25;d?(l.x+=(i-l.x)/u*Math.min(u,1.9*e),l.z+=(a-l.z)/u*Math.min(u,1.9*e),n0(s.c.root,i,a,e*8)):Math.hypot(l.x-this.pos.x,l.z-this.pos.z)<6&&n0(s.c.root,this.pos.x,this.pos.z,e*5),s.idle-=e,s.idle<0&&(s.idle=e0(1.5,4),s.hop=1),s.c.setWalking(d),this.animate(s,e)}animate(e,t){e.c.update(t),e.once>0&&(e.once-=t,e.once<=0&&!e.c.walking&&e.c.idle()),e.hop>0&&(e.hop=Math.max(0,e.hop-t*1.7),e.c.body.position.y+=Math.abs(Math.sin(e.hop*Math.PI*2))*.3*e.size,e.c.body.rotation.y=e.spin?e.hop*6.283:0,e.hop||(e.spin=!1))}trick(e,t=!1){let n=t0(t?[`Dance`,`Yes`,`Jump`]:[`Jump`,`Yes`,`No`,`Dance`]);e.c.p.clips[n]&&e.c.play(n,!0)?e.once=e.c.p.clips[n].duration:(e.hop=1,e.spin=t)}befriend(e,t){if(!e)return;let n=e.friend||0;e.friend=Math.min(100,n+t);for(let[t,r]of[[30,`really likes you`],[60,`would follow you anywhere`],[100,`is your best friend`]])n<t&&e.friend>=t&&(this.sfx(`level`),this.ui.toast(`${B[e.sp].name} ${r}!`));this.check()}pet(){let e=this.friends.lead,t=this.ctx.save().party[0];if(e&&t)return this.cut(async()=>{let n=e.c.root.position,r=B[t.sp].name,i=this.pets.get(t.uid)||{at:-1e9,find:-1e9},a=performance.now();if(this.pets.set(t.uid,i),this.face(n.x,n.z),this.ctx.player.emote?.(`interact`),await E1(200),this.hearts(n,e.size+.3,5),this.sfx(`heal`),this.trick(e,!0),this.event(`pet`),this.ui.toast(u0[t.sp]||`${r} looks delighted.`,3e3),a-i.at>4e4&&(i.at=a,this.befriend(t,4)),await E1(950),a-i.find>15e4&&Math.random()<.18+(t.friend||0)/200){i.find=a;let e={[(t.friend||0)>60&&Math.random()<.3?`bigberry`:`berry`]:1};this.sfx(`item`),await this.ui.say(null,`${r} found something for you: ${this.pocket({bag:e})}. It is a little bit licked.`)}})}campfire(e){let t=!1;return this.cut(async()=>{let n=this.ctx.save(),r=this.ctx.atmosphere,i=[`Rest and heal`,`Sit with your team`,r&&r.time!==void 0&&!r.shared&&`Wait for a time of day`,this.ctx.homeward?.()&&`Go to your cabin`,`Leave`].filter(Boolean),a=tt[e],o=()=>{[...n.party,...n.box].forEach(this.ctx.heal),n.camp=e,this.sfx(`heal`),this.event(`rest`),this.ctx.persist()},s=i[await this.ui.choose(`Campfire`,i,`The fire crackles. It has no plans either.`)];if(s===`Rest and heal`)o(),this.sparkle(a.x,1,a.z,6),await this.ui.say(null,`Everyone warms up by the fire. Your team is fully healed.`);else if(s===`Go to your cabin`)t=!0;else if(s===`Sit with your team`)o(),await this.sit(a);else if(s===`Wait for a time of day`){let e=[[`Morning`,.29],[`Noon`,.5],[`Evening`,.76],[`Night`,.95]],t=await this.ui.choose(`Wait until…`,[...e.map(e=>e[0]),`Never mind`],`Your team heals while you wait.`);if(t>3)return;let n=this.ui.show(this.ui.h(`div.lf-fade`));n.offsetWidth,n.classList.add(`on`),await E1(650),r.time=e[t][1],o(),await E1(350),n.classList.remove(`on`),await E1(500),n.remove(),await this.ui.say(null,[`Morning already. Everyone stretches, some of them with more legs than others.`,`You doze until noon. Nobody judges you.`,`The sky turns orange. The fire approves.`,`Night falls. Something hoots, and something else hoots back.`][t])}}).then(()=>{t&&this.ctx.home()})}clearTeam(){for(let e of this.team)e.c.dispose();this.team.length=0}async sit(e){let{h:t,show:n}=this.ui,r=this.ctx.save().party,i=e.x>5?-1:1,a=Math.atan2(1.1*i,1.75);this.sitting=!0,this.pos.set(e.x+Math.sin(a)*2.05,0,e.z+Math.cos(a)*2.05),this.fillTrail(),this.ctx.player.root.rotation.y=a+Math.PI,this.ctx.player.hold?.(`sit`),r.forEach((t,n)=>{let o=a+(n+1)/(r.length+1)*6.283,s=Math.min(1.25,.9*B[t.sp].size),c=new sn(t.sp,s,t.form,Sd(t)),l=e.x+Math.sin(o)*2.15,u=e.z+Math.cos(o)*2.15,d=Math.hypot(l-(e.x-1.2*i),u-(e.z+1.9))<.85;c.root.position.set(l,d?.38:0,u),c.root.rotation.y=o+Math.PI,c.pose(`sit`),this.group.add(c.root),this.team.push({c,size:s,idle:e0(.5,3),hop:0,once:0,m:t})});let o=!1,s=(e,t)=>{this.team.forEach((n,r)=>setTimeout(()=>{if(this.team.includes(n)){this.trick(n,!0);for(let r=0;r<t;r++)setTimeout(()=>this.float(e,n.c.root.position.x,n.size+.4,n.c.root.position.z,1.4,.45,.8,.3),r*260)}},r*140)),o||(o=!0,r.forEach(e=>this.befriend(e,3)))};for(;;){let e=await new Promise(e=>{let r=(n,r)=>t(`button.btn`+(r===1?`.gold`:``),{onclick:()=>e(r)},n),i=n(t(`div.lf-sit`,{role:`dialog`},t(`p`,{},`Your team shuffles closer to the fire.`),t(`div.lf-acts`,{},r(`Sing a song`,1),r(`Tell a story`,2),r(`Get up`,0)))),a=t=>{t.key===`Escape`&&(t.preventDefault(),e(0))};addEventListener(`keydown`,a);let o=e;e=e=>{removeEventListener(`keydown`,a),i.remove(),o(e)},i.querySelector(`button`).focus({preventScroll:!0})});if(!e)break;if(e===1){this.ctx.player.emote?.(`cheer`),s(`note`,3);for(let e of[`level`,`heal`,`level`])this.sfx(e),await E1(650);this.ui.toast(`You know most of the words. Your team knows none, loudly.`)}else s(`heart`,2),await this.ui.say(null,t0(p0))}this.ctx.player.hold?.(null)}watchRoamers(){let e=this.world,t=e.roam;e.roam=(n,r)=>{if(t.call(e,n,r),this.ready)for(let t of e.roamers)this.react(t,n,r)}}react(e,t,n){let r=e.c.root.position,i=r.x-n.x,a=r.z-n.z,o=Math.hypot(i,a)||1;if(e.calm=Math.max(0,(e.calm||0)-t),!e.mood){o<6.2&&!e.calm&&(e.mood=`notice`,e.moodT=.65,e.wait=1,this.float(`alert`,r.x,e.c.height+(e.c.flies?.75:.5),r.z,.9,.6,.15));return}if(e.moodT-=t,e.mood===`notice`){e.wait=1,n0(e.c.root,n.x,n.z,t*9),e.moodT<0&&(e.mood=d0.has(e.sp)?`run`:f0.has(e.sp)?`come`:`look`,e.moodT=e.mood===`run`?2.4:3);return}let s=tt.some(e=>Math.hypot(r.x-e.x,r.z-e.z)<8.5);if(e.moodT<0||s||e.mood===`come`&&o>9){e.mood=null,e.calm=e0(5,9),e.wait=s?-.1:1,s&&(e.dir=Math.atan2(i,a));return}if(e.mood===`look`){e.wait=1,n0(e.c.root,n.x,n.z,t*5);return}let c=e.mood===`run`,l=c?1:-1,u=r.x,d=r.z,f=R[e.zone];e.wait=-.5,e.dir=Math.atan2(i*l,a*l)+(e.veer||0);let p=c?2.6:.9;r.x+=Math.sin(e.dir)*p*t,r.z+=Math.cos(e.dir)*p*t,this.world.collide(r,.5),r.z=Math.max(f.z1+3,Math.min(f.z0-3,r.z)),Math.hypot(r.x-u,r.z-d)<p*t*.4?e.veer=(e.veer||(e.level%2?1:-1)*.2)*(1+t*6):e.veer&&(e.veer*=1-t),Math.abs(e.veer)>2&&(e.veer=0)}nearby(){if(this.busy||!this.ready)return null;let e=null,t=9;for(let n of this.things){let r=n.z-this.pos.z;if(r>2.5||r<-2.5)continue;let i=Math.hypot(n.x-this.pos.x,r);i<n.r&&i<t&&(!n.on||n.on())&&(e=n,t=i)}if(e)return e;for(let e=0;e<tt.length;e++)if(Math.hypot(tt[e].x-this.pos.x,tt[e].z-this.pos.z)<2.5)return(this.fires??=tt.map((e,t)=>({id:`fire`+t,label:`Campfire`,run:()=>this.campfire(t)})))[e];let n=this.pondNear();if(n>=0)return(this.casts??=Te.map((e,t)=>({id:`pond`+t,label:`Go fishing`,run:()=>this.fish(t)})))[n];let r=this.friends.lead,i=r&&r.c.root.position;if(r&&this.still>.7&&Math.hypot(i.x-this.pos.x,i.z-this.pos.z)<2.6){let e=`pet`+r.key;return this.petting?.id!==e&&(this.petting={id:e,label:`Pet ${B[r.sp].name}`,run:()=>this.pet()}),this.petting}return null}update(e,t){this.t+=e;let n=this.pos;this.still=this.lastX===n.x&&this.lastZ===n.z?this.still+e:0,this.vx=n.x-(this.lastX??n.x),this.vz=n.z-(this.lastZ??n.z),this.lastX=n.x,this.lastZ=n.z;for(let t=this.anims.length-1;t>=0;t--){let n=this.anims[t];n.t=Math.min(n.dur,n.t+e),n.fn(n.t/n.dur),n.t>=n.dur&&(this.anims.splice(t,1),n.end?.())}for(let t of this.pool)if(t.visible){if(t.life-=e,t.life<=0){t.visible=!1;continue}t.v.y-=t.grav*e,t.position.addScaledVector(t.v,e);let n=1-t.life/t.max;t.scale.setScalar(t.size*Math.min(1,n*7)),t.material.opacity=Math.min(1,t.life/t.max*2.5)}for(let t of this.rings)if(t.visible){t.age+=e;let n=t.age/1.1;n>1?t.visible=!1:(t.scale.setScalar(.2+n*1.2),t.material.opacity=.7*(1-n))}if((this.scan=(this.scan||0)-e)<0){this.scan=.5;let e=Date.now(),t=this.ready?this.life:null,r=this.night;t&&r!==this.dark&&(this.dark=r,this.event(`zone`,{zone:r_(n.z)}));for(let r of this.things)if(r.g){if(r.g.visible=Math.hypot(r.x-n.x,r.z-n.z)<62&&!r.hidden,!t||!r.g.visible)continue;r.bush&&!r.fruit.visible&&!(t.bushes[r.id]>e-r0)&&(r.fruit.visible=!0,this.tween(.6,e=>r.fruit.scale.setScalar(.6+.4*e))),r.dig&&r.empty&&!(t.digs[r.id]>e-i0)&&this.setDig(r,!1)}}for(let e of this.twinkles)e.parent.visible&&e.scale.setScalar(.22+Math.max(0,Math.sin(this.t*2.6+e.ph))*.4);if(this.walkFolk(e),this.ready&&t!==`title`&&this.ctx.save()){this.follow(e);for(let t of this.team)t.idle-=e,t.idle<0&&(t.idle=e0(3,7),this.trick(t)),this.animate(t,e);this.game?.update(e),this.line.visible&&this.drawLine()}}questPanel(e){let{h:t}=this.ui,n=this.ctx.save(),r=e=>s1.filter(t=>e.includes(p1(t,n))),i=e=>l0.find(t=>t.id===e.giver),a=e=>t(`img`,{src:cm(i(e).look,`head`,{role:i(e).role}),alt:``}),o=b1(n),s=r([`ready`,`active`]),c=r([`done`]),l=r([`new`]).filter(e=>i(e)&&this.life.met.includes(e.giver)),u=[...s,...c],d=u.find(e=>e.id===this.reading)||o||u[0],f=d&&p1(d,n)===`ready`,p=d&&c.includes(d),m=e=>R[r_(or(i(e).at[1]))].name,h=t=>({onclick:n=>{n.stopPropagation(),this.sfx(`click`),this.reading=t.id,e()},ariaPressed:String(t===d)});return{who:d&&[i(d).look,{role:i(d).role,emote:`wave`,color:f?`#7fe08a`:`#ffc24d`}],detail:d?[t(`div.title`,{},t(`h2`,{},d.title)),t(`p`,{},p?d.done.join(` `):f?`Done! Go and see ${i(d).name} in ${m(d)}.`:d.goal),!p&&!f&&t(`p.where`,{},d.where),t(`p`,{},`${p?`You got`:`Reward:`} ${v1(d.reward)}`),!p&&t(`div.acts`,{},t(`button.btn${o===d?``:`.gold`}`,{onclick:()=>{this.sfx(`click`),this.life.track=o===d?null:d.id,this.ctx.changed(),e()}},o===d?`Stop following`:`Follow this quest`))]:[t(`div.title`,{},t(`h2`,{},`No quests yet`)),t(`p`,{},`Look for villagers with a yellow mark above their heads.`)],list:[t(`h3`,{},`Today`,t(`small`,{},x_(n).streak?`${x_(n).streak} ${x_(n).streak>1?`days`:`day`} running`:`${S_(n)} coins each`)),t(`div.today`,{},b_(v_()).map((e,r)=>{let i=x_(n).n[r];return t(`div${i>=e.need?`.did`:``}`,{},t(`b`,{},e.text),t(`div.track`,{},t(`i`,{style:`width:${i/e.need*100}%`})),t(`small`,{},i>=e.need?`Done`:`${i} of ${e.need}`))})),t(`h3`,{},`Helping out`,t(`small`,{},`${c.length} of ${s1.length} finished`)),!s.length&&t(`p`,{},c.length===s1.length?`Every quest is finished. The whole valley owes you pie.`:`Nothing to do right now. Villagers with a yellow mark could use a hand.`),...s.map(e=>{let r=f1(e,n);return t(`button.note-card`,h(e),a(e),t(`div`,{},t(`b`,{},e.title),t(`span`,{},r>=e.need?`Ready! See ${i(e).name}`:`${i(e).name}, ${m(e)}${e===o?`, following`:``}`),t(`div.track`,{},t(`i`,{style:`width:${r/e.need*100}%`}))))}),l.length>0&&t(`p`,{},`Still waiting for an answer: ${[...new Set(l.map(e=>i(e).name))].join(`, `)}.`),c.length>0&&t(`h3`,{},`Finished`),...c.map(e=>t(`button.note-card.done`,h(e),a(e),t(`b`,{},e.title))),t(`h3`,{},`Badges`,t(`small`,{},`${E_.filter(e=>e1(e,n)).length} of ${E_.length}`)),t(`div.badges`,{},E_.map(e=>{let[r,i]=e.at(n),a=r>=i;return t(`div${a?`.won`:``}`,{},t(`span.medal`,{},Cp(e.icon)),t(`b`,{},e.name),t(`small`,{},e.text,!a&&i>1?` (${Math.min(r,i)}/${i})`:``))}))]}}},x0=e({ambience:()=>ny,chime:()=>cy,chosen:()=>rv,cry:()=>bv,footstep:()=>wv,move:()=>Sv,muted:()=>nv,play:()=>gy,setMuted:()=>pv,sfx:()=>uy,state:()=>dv,unlock:()=>fv,warm:()=>xv}),W,S0,C0,w0,T0=0,E0=null,ev=`lanternlings-muted`,tv=(()=>{try{return localStorage.getItem(ev)}catch{return null}})(),nv=tv===`1`,rv=tv!==null,iv=.6,av=`./assets/sounds/`,ov=new Map,sv=(e,t)=>e+Math.random()*(t-e),cv=()=>{if(W.state!==`running`){W.resume().catch(()=>{});try{let e=W.createBufferSource();e.buffer=W.createBuffer(1,1,22050),e.connect(W.destination),e.start()}catch{}}},lv=null;function uv(){if(navigator.audioSession)try{navigator.audioSession.type=nv?`ambient`:`playback`}catch{}else if(/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform===`MacIntel`&&navigator.maxTouchPoints>1){if(nv)return lv?.pause();if(!lv){let e=new DataView(new ArrayBuffer(4044)),t=(t,n)=>[...n].forEach((n,r)=>e.setUint8(t+r,n.charCodeAt(0)));t(0,`RIFF`),e.setUint32(4,4036,!0),t(8,`WAVEfmt `),e.setUint32(16,16,!0),e.setUint16(20,1,!0),e.setUint16(22,1,!0),e.setUint32(24,8e3,!0),e.setUint32(28,8e3,!0),e.setUint16(32,1,!0),e.setUint16(34,8,!0),t(36,`data`),e.setUint32(40,4e3,!0);for(let t=0;t<4e3;t++)e.setUint8(44+t,128);lv=new Audio(URL.createObjectURL(new Blob([e],{type:`audio/wav`}))),lv.loop=!0,lv.setAttribute(`playsinline`,``)}lv.paused&&lv.play().catch(()=>{})}}var dv=()=>W?.state||`none`;function fv(){if(W){!document.hidden&&(W.state!==`running`||lv?.paused)&&(uv(),cv());return}W=new(window.AudioContext||window.webkitAudioContext),uv(),cv();let e=W.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=5,e.connect(W.destination),S0=W.createGain(),S0.gain.value=nv?0:iv,S0.connect(e),C0=W.createGain(),C0.gain.value=.3,C0.connect(S0);let t=W.createConvolver();t.buffer=function(){let e=W.sampleRate*1.6,t=W.createBuffer(2,e,W.sampleRate);for(let n=0;n<2;n++){let r=t.getChannelData(n),i=0;for(let t=0;t<e;t++)i+=(Math.random()*2-1-i)*.45,r[t]=i*(1-t/e)**3.2}return t}(),w0=W.createGain(),w0.gain.value=.35,w0.connect(t).connect(S0),C0.connect(w0),setInterval(_y,40),hv.forEach(gv),document.addEventListener(`visibilitychange`,()=>{document.hidden?(lv?.pause(),W.suspend().catch(()=>{})):cv()}),addEventListener(`pageshow`,cv)}function pv(e){nv=e,rv=!0;try{localStorage.setItem(ev,e?`1`:`0`)}catch{}S0&&(S0.gain.value=e?0:iv,uv())}var mv=5,hv=[`click`,`hit1`,`hit2`,`hit3`,`super`,`weak`,`throw`,`shake1`,`shake2`,`break`,`faint`,`item`,...[`grass`,`dirt`,`snow`].flatMap(e=>Array.from({length:mv},(t,n)=>`step-${e}${n+1}`))];function gv(e){let t=ov.get(e);return t||(t={data:null},ov.set(e,t),fetch(`${av}${e}.mp3`).then(e=>{if(!e.ok)throw Error(`${e.status}`);return e.arrayBuffer()}).then(e=>W.decodeAudioData(e)).then(e=>{t.data=e}).catch(t=>{console.warn(`Sound ${e} did not load:`,t.message),setTimeout(()=>ov.delete(e),15e3)}),t)}function _v(e,{vol:t=1,rate:n=1,pan:r=0,at:i=0,far:a=0}={}){let{data:o}=gv(e);if(!o)return!1;let s=W.createBufferSource(),c=W.createGain(),l=W.createStereoPanner();if(s.buffer=o,s.playbackRate.value=n,c.gain.value=t,l.pan.value=Math.max(-1,Math.min(1,r)),s.connect(c).connect(l).connect(S0),a){let e=W.createGain();e.gain.value=a,l.connect(e).connect(w0)}return s.start(W.currentTime+i),!0}var vv=()=>W&&!nv&&W.state===`running`,yv={flameling:[`fox`,1.35],flamepup:[`fox`,1.05],infernoflare:[`wolf`,.75],droplet:[`chirp`,1.2],cinderwing:[`pigeon`,1.4],rillet:[`chirp`,1.5],grimhide:[`growl`,.6],umbrim:[`ghost`,1.3],magmaw:[`rumble`,.7],gourdle:[`ghost`,.9],sprigget:[`dog`,1.4],nocturn:[`bat`,.7],lantern:[`ghost`,1.5],prickle:[`wood`,1.5],elderoot:[`wood`,.6],snipsnap:[`chirp`,.8],krakhul:[`ghost`,1.2],cindimp:[`growl`,1.35],pyrewyrm:[`roar`,1.1],cheeplet:[`hen`,1.15],fawnix:[`horse`,1.4],buzzle:[`bee`,1],sporekin:[`chirp`,.6],snortle:[`alien`,1.7],mosshorn:[`growl`,1],duskit:[`bat`,1],wispook:[`ghost`,1.1],dreadskull:[`ghost`,.6],monoclod:[`growl`,.8],bambash:[`growl`,.9],zorble:[`cat`,1.4],zorbax:[`alien`,.75],waddlet:[`penguin`,1],glaciyeti:[`ghost`,.75],foxglow:[`fox`,1],shibble:[`alien`,1.9],grumpurr:[`cat`,1],coozle:[`pigeon`,1],carrabun:[`fox`,1.25],ribbolt:[`alien`,1.45],snaggle:[`dog`,1.3],snaggfin:[`roar`,1.3],dinkle:[`growl`,1.5],rexalith:[`roar`,.8],mischimp:[`chirp`,1.6],slitherleaf:[`chirp`,1.4],stegosprout:[`rumble`,1.1],triboulder:[`rumble`,.95],bullrock:[`bull`,1],alpuff:[`bull`,1.5],snowl:[`fox`,1.4],direhowl:[`wolf`,.9],moonmane:[`fox`,.8]};function bv(e,{dist:t=0,side:n=0,vol:r=.85,rate:i=1,at:a=0}={}){let o=yv[e];if(!o||!vv())return!1;let s=1/(1+(t/7)**2);return _v(`cry-${o[0]}`,{vol:r*s,rate:o[1]*i*sv(.96,1.05),pan:n*.8,at:a,far:.15+.6*(1-s)})}function xv(...e){if(W)for(let t of e)yv[t]&&gv(`cry-${yv[t][0]}`)}function Sv(e,t=0){vv()&&_v(`mv-${e===`Light`?`mystic`:e.toLowerCase()}`,{vol:t>70?1:t?.8:.45,rate:(t>70?.88:1)*sv(.95,1.05),at:.12,far:.3})}var Cv=-1;function wv(e,t=!1,n=!1){if(!vv())return;let r;do r=Math.floor(Math.random()*mv)+1;while(r===Cv);Cv=r,_v(`step-${e}${r}`,{vol:(t?.55:.36)*(n?1.4:1)*sv(.85,1.1),rate:sv(.92,1.08)*(n?.88:1),pan:r%2?.08:-.08})||sy.step(W.currentTime)}var Tv={},Ev=0,ey=0;function ty(e,t){let n=Tv[e];if(!n){if(t<.01)return;let{data:r}=gv(e);if(!r)return;let i=W.createBufferSource(),a=W.createGain();i.buffer=r,i.loop=!0,i.loopStart=.1,i.loopEnd=r.duration-.1,a.gain.value=0,i.connect(a).connect(S0),i.start(0,.1+Math.random()*(r.duration-.3)),n=Tv[e]={s:i,g:a,vol:-1}}Math.abs(n.vol-t)>.005&&(n.vol=t,n.g.gain.setTargetAtTime(t,W.currentTime,.9))}function ny({zone:e,night:t,rain:n,fire:r,battle:i=!1,indoors:a=!1}){if(!vv()||W.currentTime<Ev)return;Ev=W.currentTime+.25;let o=i||a?.35:1,s=1-n*.8;ty(`amb-birds`,[.75,.6,.12,0,.1,.5][e]*(1-t)*s*o),ty(`amb-night`,[.8,.9,.55,0,.25,.5][e]*t*s*o),ty(`amb-wind`,[.14,.24,.5,.8,.7,.55][e]*o),ty(`amb-rain`,n*.95*o),ty(`amb-fire`,i?0:1.1/(1+(r/3.2)**2.4)*(r<16)),n>.7&&!i&&!a?ey?W.currentTime>ey&&(_v(`thunder`,{vol:sv(.25,.6),rate:sv(.75,1),pan:sv(-.7,.7),far:.8}),ey=W.currentTime+sv(14,32)):ey=W.currentTime+sv(6,14):ey=0}var ry=new Map;function iy(e,t,n,r=0){let i=W.createBufferSource(),a=W.createGain(),o=W.createStereoPanner();i.buffer=function(e){let t=ry.get(e);if(t)return t;let n=W.sampleRate,r=Math.floor(n*1.9),i=Math.max(2,Math.round(n/e-.5)),a=new Float32Array(i);t=W.createBuffer(1,r,n);let o=t.getChannelData(0),s=0,c=0;for(let e=0;e<i;e++)s+=(Math.random()*2-1-s)*.42,a[e]=s;let l=.996**(220/e)*.5;for(let e=0;e<r;e++){let t=e%i,n=a[t];a[t]=(n+c)*l,c=n,o[e]=n*Math.min(1,(r-e)/4e3)}let u=0;for(let e=0;e<r;e++)u=Math.max(u,Math.abs(o[e]));for(let e=0;e<r;e++)o[e]/=u||1;return t.tune=e*(i+.5)/n,ry.set(e,t),t}(e),i.playbackRate.value=i.buffer.tune,a.gain.value=n,o.pan.value=r,i.connect(a).connect(o).connect(C0),i.start(t)}function ay(e,t,n,r=`square`,i=.15,a=S0,o=0){let s=W.createOscillator(),c=W.createGain();s.type=r,s.frequency.setValueAtTime(e,t),o&&s.frequency.exponentialRampToValueAtTime(o,t+n),c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(i,t+.012),c.gain.exponentialRampToValueAtTime(8e-4,t+n),s.connect(c).connect(a),s.start(t),s.stop(t+n+.02)}function oy(e,t,n,r){let i=W.createBuffer(1,W.sampleRate*t,W.sampleRate),a=i.getChannelData(0);for(let e=0;e<a.length;e++)a[e]=(Math.random()*2-1)*(1-e/a.length);let o=W.createBufferSource(),s=W.createBiquadFilter(),c=W.createGain();o.buffer=i,s.type=`lowpass`,s.frequency.value=r,c.gain.value=n,o.connect(s).connect(c).connect(S0),o.start(e)}var sy={click:e=>ay(660,e,.06,`triangle`,.16),step:e=>oy(e,.08,.25,900),throw:e=>ay(300,e,.4,`sine`,.2,S0,900),shake:e=>{ay(520,e,.09,`triangle`,.25),ay(430,e+.1,.09,`triangle`,.25)},break:e=>{oy(e,.25,.4,3e3),ay(400,e,.25,`sawtooth`,.1,S0,120)},hit:e=>{oy(e,.16,.55,1400),ay(180,e,.14,`square`,.13,S0,70)},super:e=>{oy(e,.3,.7,2400),ay(260,e,.28,`sawtooth`,.18,S0,50)},weak:e=>{oy(e,.1,.3,700),ay(140,e,.1,`triangle`,.15)},faint:e=>ay(420,e,.6,`square`,.13,S0,60),alert:e=>{ay(880,e,.09,`square`,.14),ay(1175,e+.1,.2,`square`,.14)},charge:e=>ay(160,e,1.7,`sawtooth`,.08,S0,1300),win:e=>{[[392,0,.13],[523,.13,.13],[659,.26,.13],[784,.39,.3],[659,.72,.13],[784,.86,.95]].forEach(([t,n,r])=>{ay(t,e+n,r+.12,`square`,.075),ay(t/2,e+n,r+.12,`triangle`,.16),ay(t*1.5,e+n,r+.05,`triangle`,.05)}),[523,659,784,1047].forEach(t=>ay(t,e+.86,1.5,`triangle`,.075,w0)),oy(e+.86,.9,.16,6500)},tick:e=>ay(1250,e,.03,`triangle`,.05),pop:e=>{ay(700,e,.28,`sine`,.045,S0,1700),oy(e+.26,.4,.13,2600)},heal:e=>[523,659,784,1047].forEach((t,n)=>ay(t,e+n*.11,.3,`sine`,.22)),level:e=>[587,740,880,1175].forEach((t,n)=>ay(t,e+n*.08,.22,`square`,.1)),caught:e=>[523,659,784,659,784,1047].forEach((t,n)=>ay(t,e+n*.1,.28,`square`,.11)),item:e=>{ay(784,e,.1,`triangle`,.25),ay(1047,e+.09,.22,`triangle`,.25)}};function cy(e){vv()&&iy(440*2**(([0,2,4,7,9][e%5]+12*Math.floor(e/5)-12)/12),W.currentTime,.8,(e-5.5)/9)}var ly={click:[`click`,1,.7],hit:[`hit`,3,1],super:[`super`,0,1.1],weak:[`weak`,0,1],throw:[`throw`,0,1],shake:[`shake`,2,1],break:[`break`,0,1],faint:[`faint`,0,1],item:[`item`,0,1],coins:[`coins`,0,1],chest:[`chest`,0,1],page:[`page`,0,.8],cloth:[`cloth`,0,.8],kindle:[`mv-ember`,0,.55],splash:[`splash`,0,1],step:[`step-dirt`,mv,.9]},uy=e=>{if(!vv())return;let t=ly[e];t&&_v(e===`click`?`click`:t[0]+(t[1]?Math.floor(Math.random()*t[1])+1:``),{vol:t[2],rate:sv(.96,1.05),far:.12})||(sy[e]||sy[{coins:`item`,chest:`shake`,splash:`step`,cloth:`step`,page:`click`,kindle:`throw`}[e]])?.(W.currentTime)},dy=[0,2,4,5,7,9,11],fy=[0,2,3,5,7,8,10],py={title:{s:dy,r:57,bpm:66,ch:[0,5,3,4],me:[[4,null,null,7,null,null,9,null],[7,null,4,null,null,2,null,null],[5,null,null,7,null,10,null,null],[8,null,null,6,null,4,null,null]]},z0:{s:dy,r:60,bpm:104,ch:[0,3,4,0],me:[[4,null,2,4,7,null,6,4],[5,null,3,5,7,5,null,3],[4,6,8,null,6,4,2,null],[2,null,1,2,0,null,null,null]]},z1:{s:fy,r:57,bpm:88,ch:[0,5,3,4],me:[[0,null,2,null,4,null,2,null],[5,null,4,null,2,null,null,null],[3,null,5,null,7,5,null,3],[4,null,null,2,1,null,null,null]]},z2:{s:[0,1,4,5,7,8,10],r:62,bpm:100,ch:[0,1,0,6],me:[[0,1,2,null,4,null,2,1],[1,null,3,5,4,3,null,1],[4,null,5,4,2,1,2,null],[0,null,null,1,0,null,null,null]]},z3:{s:dy,r:65,bpm:80,ch:[0,4,5,3],me:[[7,null,null,4,null,null,2,null],[8,null,null,6,null,4,null,null],[7,null,5,null,9,null,7,null],[5,null,null,null,4,null,null,null]]},z4:{s:fy,r:55,bpm:84,ch:[0,5,2,6],me:[[0,null,4,null,7,null,6,4],[5,null,7,null,9,null,7,null],[4,null,6,null,9,null,8,null],[6,null,8,null,6,null,4,null]]},z5:{s:dy,r:58,bpm:92,ch:[0,4,5,3],me:[[7,null,9,null,11,9,7,null],[6,null,8,null,4,null,null,null],[5,7,9,null,7,null,5,4],[3,null,5,null,7,null,null,null]]},battle:{s:fy,r:57,bpm:148,ch:[0,0,5,6],me:[[0,2,4,2,7,4,2,4],[0,2,4,6,7,null,4,null],[5,7,9,7,5,4,2,4],[6,4,8,6,4,6,8,null]]},boss:{s:fy,r:52,bpm:160,ch:[0,5,3,4],me:[[7,7,null,6,7,null,9,7],[5,7,9,null,11,9,7,5],[3,5,7,5,10,null,8,7],[8,null,6,8,4,6,8,11]]}};function my(e,t){let n=W.createOscillator(),r=W.createGain();n.frequency.setValueAtTime(130,e),n.frequency.exponentialRampToValueAtTime(48,e+.12),r.gain.setValueAtTime(.9*t,e),r.gain.exponentialRampToValueAtTime(.001,e+.34),n.connect(r).connect(C0),n.start(e),n.stop(e+.36)}var hy=0;function gy(e){E0!==e&&(E0=e,hy=T0=0)}function _y(){if(!E0||nv||W.state!==`running`){hy=0;return}let e=py[E0];(!hy||hy<W.currentTime-.3)&&(hy=W.currentTime+.05);let t=t=>440*2**((e.r+e.s[(t%7+7)%7]+12*Math.floor(t/7)-69)/12),n=30/e.bpm;for(;hy<W.currentTime+.15;){let r=Math.floor(T0/8)%4,i=T0%8,a=e.ch[r],o=e.bpm>130,s=e.me[r][i],c=hy+Math.random()*.012;s!==null&&(iy(t(s+7*(Math.floor(T0/32)%2&&!o?1:0)),c,o?.75:.7,.15),o&&ay(t(s),hy,n*1.6,`triangle`,.1,C0)),i%(o?2:4)==0&&iy(t(a)/2,hy,.85,-.1),iy(t(a+[0,2,4,2][i%4]),c,i%4?.26:.34,i%2?-.4:.4),o&&i%2==0&&my(hy,i%8==0?1:.5),T0++,hy+=n}}var vy={price:1e3,odds:{Common:35,Uncommon:30,Rare:22,Epic:10,Legendary:3}},yy={Common:60,Uncommon:90,Rare:150,Epic:400,Legendary:1e3},by=e=>Math.min(50,Math.max(5,...e.map(e=>e.level-2)));function xy(e){return ua.filter(t=>{let n=ua.find(e=>B[e].evo?.[0]===t);return!n||e>=B[n].evo[1]})}function Sy(e,t=Math.random){let n=t()*100,r=Object.keys(vy.odds).find(e=>(n-=vy.odds[e])<0)||Object.keys(vy.odds)[0],i=xy(e).filter(e=>B[e].rarity===r);return i[Math.floor(t()*i.length)]}function Cy(e,t=Math.random){if(e.coins<vy.price)return null;let n=by(e.party),r=Sy(n,t),i=nf(r,n,t),a=!e.caught.includes(r),o=e.party.length<6;e.coins-=vy.price,(o?e.party:e.box).push(i);for(let t of[`seen`,`caught`])e[t].includes(r)||e[t].push(r);return{c:i,fresh:a,team:o}}var wy=e({BattleUI:()=>a4,FLAMES:()=>I,battleBag:()=>n4,choose:()=>h2,creatureCard:()=>e4,editLook:()=>E2,faceOf:()=>i2,faces:()=>f2,form:()=>r2,h:()=>G,icon:()=>Cp,maker:()=>Ey,menu:()=>r4,pickCreature:()=>t4,pickStarter:()=>C2,rarity:()=>n2,say:()=>p2,shop:()=>i4,show:()=>e2,spinStore:()=>w2,toast:()=>m2,typeTag:()=>t2}),Ty=document.getElementById(`ui`);function G(e,t={},...n){let[r,...i]=e.split(`.`),a=document.createElement(r||`div`);i.length&&(a.className=i.join(` `));for(let[e,n]of Object.entries(t))e in a&&e!==`style`?a[e]=n:a.setAttribute(e,n);return a.append(...n.flat().filter(e=>e!=null&&e!==!1)),a}var Ey=()=>G(`span.maker`,{},`Made by `,G(`a`,{href:`https://www.buildwithvortex.live/`,target:`_blank`,rel:`noopener`,title:`See my portfolio`},`Zyn-Xd`)),e2=e=>(Ty.append(e),e),K=e=>t=>{t.stopPropagation(),uy(`click`),e(t)},t2=e=>G(`span.type`,{style:`--c:${Cr[e].color}`},Cp(e),xr(e)),n2=e=>G(`span.rare.is-${e.rarity.toLowerCase()}`,{style:`--c:${u[e.rarity]}`},Cp(`Extras`),e.rarity),r2=e=>E[tf(e)],i2=e=>tf(e)||Sd(e)?om(e.sp,tf(e),Sd(e)):xe[e.sp],a2=e=>`--c:${Cr[B[e].type].color}`,o2=e=>e>.5?`var(--good)`:e>.2?`#e0a21c`:`var(--bad)`,s2=(e,t)=>G(`div.hp`,{},G(`i`,{style:`width:${e/t*100}%;background:${o2(e/t)}`})),c2=e=>e.level>=50?100:Math.max(0,Math.min(100,(e.xp-gd(e.level))/(gd(e.level+1)-gd(e.level))*100)),l2={burn:`Burned`,sleep:`Asleep`},u2=null;addEventListener(`keydown`,e=>{if(u2&&[`Enter`,` `,`e`,`E`].includes(e.key)){e.repeat||u2(),e.preventDefault();return}let t={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key],n=[...Ty.querySelectorAll(`.veil, .mn`)].pop()||Ty.querySelector(`.deck, .o-menu.on`);if(!t||!n||e.target.matches?.(`input`))return;let r=[...n.querySelectorAll(`button:not(:disabled)`)];r.length&&(e.preventDefault(),r[(r.indexOf(document.activeElement)+t+r.length)%r.length].focus())});var d2=e=>e.querySelector(`.body button:not(:disabled), button:not(:disabled)`)?.focus({preventScroll:!0}),f2={};async function p2(e,...t){for(let n of t){let t=f2[e],r=e2(G(`div.talk${t?`.faced`:``}`,{},t&&G(`img`,{src:cm(t[0],`head`,{role:t[1]}),alt:``}),G(`div`,{},e&&G(`b`,{},e),G(`span`,{},n))));await new Promise(e=>{u2=e,r.onclick=e}),u2=null,r.remove(),uy(`click`)}}function m2(e,t=2400){Ty.querySelectorAll(`.toast`).forEach(e=>e.remove());let n=e2(G(`div.toast.pass`,{role:`status`},e));setTimeout(()=>n.remove(),t)}function h2(e,t,n){return new Promise(r=>{let i=e2(G(`div.veil`,{},G(`div.panel.slim`,{role:`dialog`},G(`header`,{},G(`h2`,{},e)),G(`div.body`,{},n&&G(`p.note`,{},n),G(`div.rows`,{},t.map((e,t)=>G(`button.line`,{onclick:K(()=>{i.remove(),r(t)})},typeof e==`string`?G(`span`,{},e):e)))))));d2(i)})}var g2={Team:`Team`,Bag:`Bag`,"Field guide":`Guide`,Quests:`Quests`,Online:`Online`,Settings:`Settings`};function _2(e,t,n){let r=G(`div.mn-stage`,{title:`Drag to spin, tap to pat`}),i=G(`div.mn-detail`),a=G(`div.mn-side`),o=G(`div.mn-top`),s=G(`div.mn-foot`),c=e2(G(`div.mn.${e}`,{role:`dialog`,ariaLabel:t},o,G(`div.mn-main`,{},G(`div.mn-left`,{},r,i),a),s));return H.open(),H.hold(r,n),{v:c,stage:r,detail:i,side:a,bar:o,foot:s,end(){c.remove(),H.close()}}}var v2=e=>G(`span.purse`,{},Cp(`Coin`),String(e)),y2=(e,t)=>{let n=e.querySelector(`.purse`);n&&(n.lastChild.textContent=t,n.classList.remove(`bump`),n.offsetWidth,n.classList.add(`bump`))},b2=(e,t,n)=>G(`div.meter`,{},G(`span`,{},e),G(`i`,{},G(`b`,{style:`width:${Math.min(100,t/n*100)}%`})),G(`em`,{},String(t))),x2=46;function S2(e,t,n=Math.random){let r=e=>e[Math.floor(n()*e.length)],i=[],a=matchMedia(`(prefers-reduced-motion: reduce)`).matches;for(;i.length<51;){let n=i.length,a=n===x2?e:r(t.filter(t=>!i.slice(-4).includes(t)&&!(n>41&&n<51&&t===e)));i.push(a)}let o=G(`div.strip`,{},i.map(e=>G(`div.face`,{style:a2(e)},G(`img`,{src:xe[e],alt:``}),G(`b`,{},B[e].name),n2(B[e])))),s=G(`div.wheel`,{ariaHidden:`true`},o,G(`i.mark`));return{wheel:s,place(){let e=o.children[0];o.style.transform=`translateX(${s.clientWidth/2-e.offsetWidth/2-2*(o.children[1].offsetLeft-e.offsetLeft)}px)`,o.children[2].classList.add(`on`)},run:()=>new Promise(e=>{let t=o.children[1].offsetLeft-o.children[0].offsetLeft,n=s.clientWidth/2,r=o.children[0].offsetWidth/2,c=a?500:6200,l=performance.now(),u=2,d=()=>{if(!s.isConnected)return;let f=Math.min(1,(performance.now()-l)/c),p=2+44*(1-(1-f)**3.4),m=Math.round(p);o.style.transform=`translateX(${(e=>n-r-e*t)(a?x2:p)}px)`,m!==u&&(o.children[u].classList.remove(`on`),o.children[m].classList.add(`on`),u=m,a||(uy(`click`),H.want=null,H.vel=2+(1-f)*9,H.aim.set(Cr[B[i[m]].type].color))),f<1?requestAnimationFrame(d):(o.children[x2].classList.add(`won`),uy(`item`),setTimeout(e,a?300:900))};d()})}}function C2(e=Math.random){let t=Tr[Math.floor(e()*Tr.length)],n=B[t];return xv(t),new Promise(r=>{let{v:i,detail:a,side:o,end:s}=_2(`roll-page`,`Who will walk with you?`);H.item(`lantern`);let{wheel:c,run:l,place:u}=S2(t,Tr,e),d=()=>{uy(`caught`),bv(t,{at:.5}),H.creature(t),H.burst(0,22),o.remove(),i.classList.add(`shown`),a.replaceChildren(G(`div.reveal`,{style:a2(t)},G(`h2`,{},`It’s ${n.name}!`),G(`div.tags`,{},t2(n.type),n2(n)),G(`p`,{},n.about),G(`button.btn.gold`,{onclick:K(()=>{s(),r(t)})},`Walk with ${n.name}`))),a.querySelector(`button`).focus()};a.append(G(`h2`,{},`Who will walk with you?`),G(`p`,{},`${Tr.length} little Lanternlings are hiding in the lanterns. Whoever it stops on is yours.`)),o.append(c,G(`button.btn.gold.roll`,{onclick:K(e=>{let t=e.currentTarget;t.disabled=!0,t.textContent=`Rolling…`,l().then(d)})},`Roll`)),u(),o.querySelector(`.roll`).focus()})}function w2(e,t){return new Promise(n=>{let{v:r,detail:i,side:a,bar:o,end:s}=_2(`roll-page.spin-page`,`Spin store`),c=!1,l=()=>{c||(removeEventListener(`keydown`,d),s(),n())},d=e=>{e.key===`Escape`&&(e.preventDefault(),l())};addEventListener(`keydown`,d);let f=()=>o.replaceChildren(G(`h2`,{},`Spin store`),G(`b.gap`),v2(e.coins),G(`button.round`,{ariaLabel:`Leave`,disabled:c,onclick:K(l)},Cp(`Close`))),p=t=>{c=!1,r.classList.remove(`shown`),H.item(`lantern`),f();let n=xy(by(e.party)),{wheel:s,place:l}=S2(n[Math.floor(Math.random()*n.length)],n);i.replaceChildren(G(`p`,{role:`status`},t||`Spend your coins on a spin. Whoever it stops on is yours.`)),a.replaceChildren(s,G(`div.spin`,{},G(`button.btn.gold`,{disabled:e.coins<vy.price,onclick:K(m)},`Spin`,G(`span.price`,{},Cp(`Coin`),vy.price.toLocaleString(`en`))),G(`small`,{},e.coins<vy.price&&G(`b`,{},`You need ${(vy.price-e.coins).toLocaleString(`en`)} more coins`),Object.entries(vy.odds).map(([e,t])=>G(`span`,{style:`--c:${u[e]}`},G(`i`),`${e} ${t}%`))))),l(),(a.querySelector(`button:not(:disabled)`)||o.querySelector(`button`)).focus({preventScroll:!0})},m=async()=>{if(c)return;let n=xy(by(e.party)),s=Cy(e);if(!s)return;c=!0,t();let{c:l,fresh:u,team:d}=s,m=B[l.sp];xv(l.sp),f(),y2(o,e.coins);let{wheel:h,run:g,place:_}=S2(l.sp,n);if(a.replaceChildren(h,G(`p.wait`,{role:`status`},`Spinning…`)),_(),await g(),!r.isConnected)return;uy(`caught`),bv(l.sp,{at:.5}),H.creature(l.sp),H.burst(0,{Epic:34,Legendary:46}[m.rarity]||22),r.classList.add(`shown`),a.replaceChildren();let v=d?`It joined your team.`:`Your team is full, so it will rest at your cabin.`,y=G(`button.btn.gold`,{onclick:K(()=>p(`${m.name} is yours. ${v}`))},u?`Welcome, ${m.name}!`:`Keep it`);i.replaceChildren(G(`div.reveal`,{style:a2(l.sp)},G(`h2`,{},`It’s ${m.name}!`),G(`div.tags`,{},t2(m.type),n2(m),G(`span.lv`,{},`Lv ${l.level}`)),G(`p`,{},u?`New in your field guide. ${v}`:`You have caught this one before. ${v}`),G(`div.acts`,{},y,!u&&G(`button.btn`,{onclick:K(()=>{let n=function(e,t){for(let n of[`party`,`box`]){let r=e[n].indexOf(t);if(r>=0&&!(n===`party`&&e.party.length<2)){e[n].splice(r,1);let i=yy[B[t.sp].rarity];return e.coins+=i,i}}return 0}(e,l);t(),uy(`item`),p(`You let ${m.name} go and got ${n} coins.`)})},`Let it go`,G(`span.price`,{},Cp(`Coin`),`+${yy[m.rarity]}`))))),y.focus()};p()})}var T2=[[`Ideas`,`Looks`,[],`full`,.3],[`Face`,`Face`,[`skin`,`mood`,`glasses`,`build`],`head`,.25],[`Hair`,`Hair`,[`style`,`curls`,`hair`],`head`,.6],[`Hat`,`Hats`,[`topper`,`hat`,`hatc`],`head`,.35],[`Look`,`Clothes`,[`suit`,`jacket`,`pants`,`body`,`coat`],`full`,.3],[`Extras`,`Extras`,[`neck`,`back`],`body`,.4]];function E2(e,{first:t=!1,change:n,owned:r=()=>[],buy:i,coins:a=()=>0}){return new Promise(o=>{let s=(e,t)=>oa(l)&&(e===`jacket`&&!t?pn[l.suit].main:e===`pants`&&t===3?pn[l.suit].legs:null),c={...e},l={...e},u=[],d=T2[0],f=0,{v:p,side:m,bar:h,foot:g,detail:_,end:v}=_2(`dress`,`Your character`),y=e=>{removeEventListener(`keydown`,b),f=-1,v(),o(e)},b=e=>{e.key===`Escape`&&!t&&(e.preventDefault(),n(c),y(c))};addEventListener(`keydown`,b);let x=e=>Si(wi(e)),S=(e,t=d[4])=>H.person(x(l),{frame:d[3],yaw:t,keep:!0,emote:e,color:nn.coat.of[l.coat].color}),C=(e,t)=>{u.push({...l}),Object.assign(l,e),n(l),S(t),D()},w=async(e,t)=>{for(let[n,r,i,a]of e){if(t!==f)return;if(typeof r==`string`)n.src=r,n.classList.add(`in`);else{if(await Sr(x(r)).catch(()=>{}),t!==f)return;n.src=cm(x(r),i,{yaw:a}),n.classList.add(`in`),await new Promise(e=>requestAnimationFrame(e))}}},T=(e,t,n,i)=>{let a=tr(n,r()),o=G(`img`,{alt:``}),s=e===`back`;return i.push([o,e===`suit`?`assets/people/own/${l.sex?`f-`:``}${n.id}.webp`:{...l,...e===`curls`?{topper:1}:{},[e]:t},{style:`head`,hat:`head`,curls:`head`,topper:`head`,mood:`head`,glasses:`head`,neck:`body`,back:`body`}[e]||`full`,s?2.5:.4]),G(`button.look`,{"data-k":e+t,disabled:a&&e!==`suit`&&!n.cost,ariaPressed:String(t===l[e]),onclick:K(()=>{if(a)return ee(e,n,t);t!==l[e]&&C({[e]:t},null),H.turn(s&&t!==1?2.6:d[4])})},o,G(`span`,{},e===`suit`||n.cost?[n.name,a&&G(`small`,{},Cp(n.cost?`Coin`:`Lock`),n.need[1])]:a?G(`small`,{},Cp(`Lock`),n.need[1]):n.name))},ee=async(e,t,n)=>{let r=e===`suit`?{suit:n,jacket:0,pants:3,curls:0,topper:0}:{[e]:n};H.person(x({...l,...r}),{frame:e===`suit`?`full`:`head`,yaw:.3,keep:!0,emote:e===`suit`?`wave`:void 0,color:t.main});let o=a(),s=t.cost&&i&&o>=t.cost,c=await h2(t.name,s?[`Buy for ${t.cost} coins`,`Not now`]:[`Back`],t.cost?i?s?`You have ${o} coins.`:`This costs ${t.cost} coins. You have ${o}.`:`This costs ${t.cost} coins. You can buy it once your journey has started.`:`To wear this: ${t.need[1]}.`);s&&c===0&&i(t.need[0],t.cost)?(C(r,`cheer`),H.burst(0,14)):S()},E=(e,t)=>{let{label:n,of:r}=nn[e];return G(`section.opt`,{role:`group`,ariaLabel:n},G(`h3`,{},n,r[0].color&&G(`small`,{},s(e,l[e])?`As drawn`:r[l[e]].name)),r[0].color?G(`div.dots`,{},r.map((t,r)=>G(`button`,{"data-k":e+r,style:`--c:${s(e,r)||t.color}`,title:s(e,r)?`As drawn`:t.name,ariaLabel:`${n}: ${s(e,r)?`As drawn`:t.name}`,ariaPressed:String(r===l[e]),onclick:K(()=>r!==l[e]&&C({[e]:r}))}))):G(`div.looks`,{},r.map((n,r)=>T(e,r,n,t))))};function D(){let e=document.activeElement?.dataset?.k,t=m.scrollTop,n=[],r=e=>oa(l)?vi.includes(e):!mr.includes(e);h.replaceChildren(G(`nav.tabs`,{},T2.filter(e=>!e[2].length||e[2].some(r)).map(e=>G(`button`,{"data-k":e[0],ariaSelected:String(e===d),onclick:K(()=>{d=e,H.turn(e[4],e[3]),D(),m.scrollTop=0})},Cp(e[0]),G(`span`,{},e[1]))))),m.replaceChildren(...d[2].length?d[2].filter(r).filter(e=>e!==`hatc`||![`None`,`Goggles`,`Flowers`,`Leaf sprig`,`Earmuffs`,`Frost crown`,`Sun crown`].includes(nn.hat.of[l.hat].name)||[`Ponytail`,`Braids`,`Bun`].includes(nn.style.of[l.style].name)).map(e=>E(e,n)):[G(`section.opt`,{role:`group`,ariaLabel:`Male or female`},G(`h3`,{},`Male or female`),G(`div.looks.pair`,{},nn.sex.of.map((e,t)=>{let r=G(`img`,{alt:``});return n.push([r,t===l.sex?{...l}:bn(l,t),`head`,.35]),G(`button.look`,{"data-k":`sex`+t,ariaPressed:String(t===l.sex),onclick:K(()=>{t!==l.sex&&(C(bn(l,t),`cheer`),H.burst(0,14))})},r,G(`span`,{},e.name))}))),G(`section.opt`,{},G(`h3`,{},`Start from a look you like`),G(`div.looks.big`,{},un.map((e,t)=>{let r=G(`img`,{alt:``}),i=Tt({...l,...e.look});return n.push([r,i,`full`,.35]),G(`button.look`,{"data-k":`idea`+t,ariaPressed:String(Object.keys(e.look).every(e=>l[e]===i[e])),onclick:K(()=>{C(i,`cheer`),H.burst(0,14)})},r,G(`span`,{},e.name))})))]),m.scrollTop=t,e&&p.querySelector(`[data-k="${e}"]`)?.focus({preventScroll:!0}),g.querySelector(`.undo`).disabled=!u.length,w(n,++f)}_.append(G(`h2`,{},t?`Who are you?`:`Your character`)),g.append(G(`button.btn.undo`,{title:`Undo`,onclick:K(()=>{Object.assign(l,u.pop()),n(l),S(),D()})},Cp(`Undo`),G(`span`,{},`Undo`)),G(`button.btn`,{onclick:K(()=>{C(Tt({...wn(Math.random,r()),sex:l.sex}),`cheer`),H.burst(0,14)})},Cp(`Dice`),G(`span`,{},`Surprise me`)),G(`b.gap`),...t?[]:[G(`button.btn`,{onclick:K(()=>{n(c),y(c)})},`Cancel`)],G(`button.btn.gold.done`,{onclick:K(()=>y(l))},t?`That’s me`:`Save`)),S(`wave`),H.pop=0,D(),g.querySelector(`.done`).focus()})}function e4(e,t={}){let n=B[e.sp],r=Ed(e).hp;return G(`button.card${e.hp<=0?`.out`:``}`,{style:a2(e.sp),...t},G(`img`,{src:i2(e),alt:``,draggable:!1}),G(`div`,{},G(`div.n`,{},G(`b`,{},n.name,r2(e)&&G(`i.hue`,{title:r2(e).name,style:`--c:${r2(e).color}`})),G(`span`,{},xd(e)>0&&G(`i.up`,{title:`Upgrades`},`+${xd(e)}`),`Lv ${e.level}`)),s2(e.hp,r),G(`div.foot`,{},G(`small`,{},e.hp<=0?`Fainted`:`${e.hp} / ${r} HP`,e.status&&e.hp>0?`, ${l2[e.status].toLowerCase()}`:``),n2(n))))}function t4(e,t,{canCancel:n=!0,ok:r=()=>!0}={}){return new Promise(i=>{let a=e=>{o.remove(),i(e)},o=e2(G(`div.veil`,{},G(`div.panel`,{role:`dialog`},G(`header`,{},G(`h2`,{},e),n&&G(`button`,{onclick:K(()=>a(-1))},`Back`)),G(`div.body`,{},G(`div.team`,{},t.map((e,t)=>e4(e,{disabled:!r(e,t),onclick:K(()=>a(t))})))))));d2(o)})}function n4(e){return new Promise(t=>{let n=Object.keys(w).filter(t=>w[t].kind!==`catch`&&e.bag[t]>0),r=e2(G(`div.veil`,{},G(`div.panel.slim`,{role:`dialog`},G(`header`,{},G(`h2`,{},`Bag`),G(`button`,{onclick:K(()=>{r.remove(),t(null)})},`Back`)),G(`div.body`,{},n.length?G(`div.rows`,{},n.map(n=>G(`button.line`,{onclick:K(async()=>{r.remove();let i=w[n],a=await t4(`Use ${i.name} on…`,e.party,{ok:e=>i.kind===`revive`?e.hp<=0:i.kind===`cure`?e.hp>0&&!!e.status:e.hp>0&&e.hp<Ed(e).hp});t(a<0?null:{id:n,i:a})})},G(`img`,{src:sm(n),alt:``}),G(`span`,{},`${w[n].name} ×${e.bag[n]}`,G(`small`,{},w[n].about))))):G(`p`,{},`No berries or tonics left. Merchants at any camp sell them.`)))));d2(r)})}function r4(e,t,{tab:n=`Team`,quests:r,graphics:i,controls:a,home:o,online:s,look:c,sound:l}={}){return new Promise(d=>{let f=``,p=e.party[0]?.uid,m=e.caught.at(-1)||null,h=null,g=null,_=!1,v={id:``,n:0},{v:y,detail:b,side:x,bar:S,foot:C,end:T}=_2(`menu`,`Menu`,()=>{let t=n===`Team`?ee().find(e=>e.uid===p)?.sp:n===`Field guide`&&e.caught.includes(m)?m:null;t&&bv(t)}),ee=()=>[...e.party,...e.box],D=e=>{removeEventListener(`keydown`,te),T(),t(),d(e)},te=e=>{Ty.querySelector(`.veil`)||(e.key===`Escape`||e.key===`m`&&!e.target.matches?.(`input`))&&(e.preventDefault(),D())};setTimeout(()=>addEventListener(`keydown`,te));let O=(e=`wave`,t)=>H.person(c(),{emote:e,...t}),k=(t,n)=>{let r=e.party;[r[t],r[n]]=[r[n],r[t]],uy(`item`),j()};y.onpointermove=e=>{if(!g)return;let t=e.clientX-g.x,n=e.clientY-g.y;if(!g.on&&Math.hypot(t,n)<8)return;g.on=!0,g.card.classList.add(`held`),g.card.style.translate=`${t}px ${n}px`;let r=document.elementsFromPoint(e.clientX,e.clientY).map(e=>e.closest?.(`.card[data-i]`)).find(e=>e&&e!==g.card);r!==g.over&&(g.over?.classList.remove(`over`),r?.classList.add(`over`),g.over=r)},y.onpointerup=y.onpointercancel=()=>{let e=g;g=null,e?.on&&(addEventListener(`click`,e=>{e.stopPropagation(),e.preventDefault()},{capture:!0,once:!0}),setTimeout(()=>{e.over?k(e.i,+e.over.dataset.i):j()}))};let A={Team(){let t=ee().find(e=>e.uid===p)||e.party[0],n=e=>e4(e,{ariaPressed:String(e===t),onclick:K(()=>{p=e.uid,_=!1,j()})});if(!t)return[[],[G(`p`,{},`Nobody is walking with you yet.`)]];let r=B[t.sp],i=Ed(t),a=e.party.indexOf(t),o=a<0,s=Math.min(5,Math.floor((t.friend||0)/8)),c=ef(t);return H.creature(t.sp,{form:tf(t),up:Sd(t)}),p=t.uid,[[G(`div.title`,{},G(`h2`,{},r.name),G(`span.lv`,{},`Lv ${t.level}`),t2(r.type),n2(r),r2(t)&&G(`span.rare`,{style:`--c:${r2(t).color}`},r2(t).name)),G(`div.vitals`,{},s2(t.hp,i.hp),G(`small`,{},t.hp<=0?`Fainted`:`${t.hp} / ${i.hp} HP${t.status?`, ${l2[t.status].toLowerCase()}`:``}`),G(`div.xp`,{},G(`i`,{style:`width:${c2(t)}%`})),G(`small`,{},t.level<50?`${Math.max(0,gd(t.level+1)-t.xp)} XP to level ${t.level+1}`:`Top level`)),..._?[]:[G(`div.meters`,{},b2(`Attack`,i.atk,130),b2(`Defence`,i.def,130),b2(`Speed`,i.spd,130),b2(`Sp. attack`,i.spa,130),b2(`Sp. defence`,i.sdf,130),G(`div.bond`,{title:`Friendship grows when you walk together, pet it and share a campfire`},G(`span`,{},`Friendship`),...[0,1,2,3,4].map(e=>Cp(`Heart`,e<s?`on`:``)))),G(`p.gift`,{},G(`b`,{},c.name),` `,c.about),G(`div.moves`,{},t.moves.map(e=>{let t=ir[e.id];return G(`div.move`,{style:`--c:${Cr[t.type].color}`},Cp(t.type),G(`b`,{},t.name),G(`small`,{},`${t.power?`Power ${t.power}`:`Effect`}, ${e.pp}/${t.pp} left`))})),G(`div.acts`,{},G(`button.btn.up-go`,{onclick:K(()=>{_=!0,j(),y.querySelector(`.ups button:not(:disabled), .ups-back`)?.focus({preventScroll:!0})})},Cp(`Ideas`),`Upgrade`),af(t).some(e=>!t.moves.some(t=>t.id===e))&&G(`button.btn`,{onclick:K(async()=>{let e=e=>`${ir[e].name} (${xr(ir[e].type)}${ir[e].power?`, power ${ir[e].power}`:`, effect`})`,n=af(t).filter(e=>!t.moves.some(t=>t.id===e)),i=await h2(`Which move should it use?`,[...n.map(e),`Back`],`${r.name} knows how to do all of these.`);if(i>=n.length)return;let a=t.moves.length<4?t.moves.push({id:n[i],pp:ir[n[i]].pp})&&-1:await h2(`Swap ${ir[n[i]].name} for`,[...t.moves.map(t=>e(t.id)),`Back`]);a>=0&&function(e,t,n){let r=e.moves[t];return!r||e.moves.some(e=>e.id===n)||!af(e).includes(n)?!1:(e.moves[t]={id:n,pp:Math.floor(ir[n].pp*Math.min(1,r.pp/ir[r.id].pp))},!0)}(t,a,n[i]),j()})},`Change moves`),!o&&a>0&&G(`button.btn.gold`,{onclick:K(()=>{e.party.splice(a,1),e.party.unshift(t),H.pat(),j()})},`Walk in front`),!o&&e.party.length>1&&G(`button.btn`,{disabled:!e.party.some(e=>e!==t&&e.hp>0),onclick:K(()=>{e.party.splice(a,1),e.box.push(t),j()})},`Send to cabin`),o&&G(`button.btn.gold`,{disabled:e.party.length>=6,onclick:K(()=>{e.box.splice(e.box.indexOf(t),1),e.party.push(t),H.pat(),j()})},e.party.length>=6?`Team is full`:`Add to team`))]],_?[G(`div.ups`,{role:`group`,ariaLabel:`Upgrade ${r.name}`},G(`div.ups-top`,{},G(`b`,{},`Upgrade with coins`),v2(e.coins)),Object.entries(vd).map(([n,r])=>{let a=bd(t,n),o=Cd(t,n),s=o&&Ed({...t,up:{...t.up,[n]:a+1}})[n];return G(`div.up-row`,{},G(`b`,{},r),G(`small.grows`,{},{hp:`Rounder body and a chest gem`,atk:`Horns and stronger arms`,def:`Plates down its back`,spd:`Side fins and a longer tail`}[n]),G(`span.pips`,{role:`img`,ariaLabel:`${a} of 5 upgrades`},Array.from({length:5},(e,t)=>G(`i${t<a?`.on`:``}`))),G(`span.gain`,{},String(i[n]),o&&G(`em`,{},` → ${s}`)),G(`button.btn`+(o&&e.coins>=o?`.gold`:``),{"data-up":n,disabled:!o||e.coins<o,ariaLabel:o?`Upgrade ${r} for ${o} coins`:`${r} is finished`,onclick:()=>{if(!Td(e,t,n))return;uy(`level`),H.burst(0,14),H.pat(),j();let r=y.querySelector(`[data-up=${n}]`);(r?.disabled?y.querySelector(`.ups-back`):r)?.focus({preventScroll:!0})}},o?[Cp(`Coin`),String(o)]:`Full`))}),G(`p.small`,{},`Every upgrade makes it bigger too. Upgrades last for good, even after it changes form. In battles against other players everyone fights without them.`)),G(`div.acts`,{},G(`button.btn.ups-back`,{onclick:K(()=>{_=!1,j()})},`Back`))]:[G(`h3`,{},`Your team`,G(`small`,{},`${e.party.length} of 6`)),G(`div.team`,{},e.party.map((e,t)=>((e,t)=>(e.dataset.i=t,e.onpointerdown=n=>{n.pointerType!==`touch`&&n.button===0&&(g={i:t,x:n.clientX,y:n.clientY,card:e,on:!1})},e))(n(e),t)),Array.from({length:6-e.party.length},()=>G(`div.free`,{},`Free place`))),e.box.length>0&&G(`h3`,{},`Resting at your cabin`,G(`small`,{},String(e.box.length))),e.box.length>0&&G(`div.team`,{},e.box.map(n))]]},Bag(){let t=Object.keys(w).filter(t=>e.bag[t]>0);if(t.includes(h)||(h=t[0]),!h)return O(null),[[G(`div.title`,{},G(`h2`,{},`Empty pockets`))],[G(`p`,{},`Merchants at any camp can help with that.`)]];let n=w[h];return H.item(h),[[G(`div.title`,{},G(`h2`,{},n.name),G(`span.lv`,{},`×${e.bag[h]}`)),G(`p`,{},n.about),n.kind===`catch`?G(`p`,{},`Throw it in a battle with a wild Lanternling.`):G(`div.acts`,{},G(`button.btn.gold`,{onclick:K(async()=>{let t=await t4(`Use ${n.name} on…`,e.party,{ok:e=>lf(h,structuredClone(e))});t>=0&&lf(h,e.party[t])&&(e.bag[h]--,uy(`heal`),H.burst(0,12)),j()})},`Use`))],[G(`h3`,{},`What you carry`),G(`div.pouch`,{},t.map(t=>G(`button`,{ariaPressed:String(t===h),onclick:K(()=>{h=t,j()})},G(`img`,{src:sm(t),alt:``}),G(`b`,{},w[t].name),G(`em`,{},`×${e.bag[t]}`))))]]},"Field guide"(){let t=B[m],n=t&&e.caught.includes(m);v.id!==m&&(v={id:m,n:0}),t?H.creature(m,{shadow:!n,form:n?v.n:0}):O(null);let r=t&&R.filter(e=>e.wild.some(e=>e[0]===m)).map(e=>e.name);return[[G(`div.title`,{},G(`h2`,{},t?t.name:`Field guide`),t&&t2(t.type),t&&n2(t)),n&&t.title&&G(`p.known`,{},t.title),G(`p`,{},t?n?t.about:`You have only caught a glimpse. Catch one to fill in this page.`:`Lanternlings you meet are drawn in here.`),n&&r.length>0&&G(`p.where`,{},`Lives in ${r.join(` and `)}.`),n&&G(`p.where`,{},`${t.tall} m tall, ${t.kg} kg. Born with one of these: ${ce[t.type].map(e=>e.name).join(`, `)}.`),n&&G(`div.meters`,{},[`HP`,`Attack`,`Defence`,`Speed`,`Sp. attack`,`Sp. defence`].map((e,n)=>b2(e,t.base[n],110))),n&&gn(m).length>1&&G(`div.stages`,{},gn(m).flatMap((t,n,r)=>{let i=e.seen.includes(t)||e.caught.includes(t);return[n>0&&G(`small`,{},`Lv ${B[r[n-1]].evo[1]}`),G(`button${i?``:`.unknown`}`,{disabled:!i,ariaPressed:String(t===m),onclick:K(()=>{m=t,j()})},G(`img`,{src:xe[t],alt:``}),G(`span`,{},i?B[t].name:`???`))]})),n&&G(`div.hues`,{role:`group`,ariaLabel:`Colours`},G(`span`,{},`Colours`),E.map((e,n)=>G(`button`,{title:e?.name||`Usual`,ariaLabel:e?.name||`Usual`,ariaPressed:String(n===v.n),style:`--c:${e?.color||Cr[t.type].color}`,onclick:K(()=>{v={id:m,n},j()})})),G(`small`,{},E[v.n]?`${E[v.n].name}, about 1 in 90 in the wild`:`Usual`))],[G(`h3`,{},`Your stickers`,G(`small`,{},`${e.caught.length} of ${ua.length} caught`)),G(`div.track`,{},G(`i`,{style:`width:${e.caught.length/ua.length*100}%`})),G(`div.tiers`,{role:`group`,ariaLabel:`Show one rarity`},Object.keys(u).map(t=>{let n=ua.filter(e=>B[e].rarity===t);return G(`button`,{style:`--c:${u[t]}`,ariaPressed:String(f===t),onclick:K(()=>{f=f===t?``:t,j()})},G(`b`,{},t),G(`small`,{},`${n.filter(t=>e.caught.includes(t)).length} of ${n.length}`))})),G(`div.dex`,{},ua.filter(e=>!f||B[e].rarity===f).map(t=>{let n=e.caught.includes(t)?`caught`:e.seen.includes(t)?`seen`:`unseen`;return G(`button.${n}`,{style:a2(t),disabled:n===`unseen`,ariaPressed:String(t===m),onclick:K(()=>{m=t,n===`caught`&&bv(t),j()})},G(`img`,{src:xe[t],alt:``}),G(`span`,{},n===`unseen`?`???`:B[t].name),G(`em`,{style:`--c:${u[B[t].rarity]}`},B[t].rarity))}))]]},...r&&{Quests:()=>{let e=r(()=>j());return e.who?H.person(...e.who):O(null),[e.detail,e.list]}},...s&&{Online:()=>{O(`wave`);let e=s(()=>{n===`Online`&&y.isConnected&&j()},()=>D());return[e.detail,e.list]}},Settings(){O(null);let e=(e,t,n)=>G(`div.seg`,{},n.map(([n,r])=>G(`button`,{ariaPressed:String(e()===n),onclick:K(()=>{t(n),j()})},r)));return[[G(`div.title`,{},G(`h2`,{},`Settings`)),G(`p`,{},`Your progress saves by itself.`)],[G(`div.rows`,{},l&&G(`div.line`,{},G(`span`,{},`Sound`),e(l.get,l.set,[[!0,`On`],[!1,`Off`]])),i&&G(`div.line`,{},G(`span`,{},`Graphics`,G(`small`,{},`Auto picks what runs smoothly. Low suits older computers and phones.`)),e(i.get,i.set,[[`auto`,`Auto`],[`high`,`High`],[`low`,`Low`]]))),o&&G(`div.rows`,{},G(`div.line`,{},G(`span`,{},`Home screen`,G(`small`,{},`Open the game like an app, with the whole screen to play in.`)),G(`button.btn`,{onclick:K(o)},`Add`))),a&&G(`h3`,{},`Controls`),a&&a(()=>j()),G(`h3`,{},`How to play`),G(`p`,{},a?`Walk with your thumb. Hold Run to go faster, or tap it to keep running. Drag anywhere else to look around, and pinch to zoom. The A button lights up when there is something to do.`:`Move with WASD or the arrow keys, and hold Shift to run. Press E to talk, rest or shop, drag with the mouse to look around, press R to look straight ahead again, and scroll to zoom. Game controllers work too.`),G(`p`,{},`Lanternlings hide in tall grass and wander in the open. Weaken one, then use a lantern to catch it. Sleep and burns help. The colour of the badge tells you how special it is: Common, Uncommon, Rare, Epic or Legendary. Rarer ones are harder to find and to catch, and pay coins the first time. A few also come in rare colours. Rest at a campfire to heal your team.`),G(`p`,{},`To make one stronger, pick it on the Team page and press Upgrade. Battles give coins to pay for it.`),G(`p`,{},`The gold store button at the top of the screen opens the spin store, where coins win you a surprise Lanternling.`),G(`h3`,{},`What beats what`),G(`div.beats`,{},Object.entries(Cr).filter(([,e])=>e.strong.length).map(([e,t])=>G(`div`,{},t2(e),G(`small`,{},`beats`),...t.strong.map(t2)))),G(`h3`,{},`About`),G(`p`,{},Ey(),`. Tap the name to see more of my work.`),G(`p.small`,{},`Lanternlings and the main character are our own designs. The trees are our own too, made in Blender. Other scenery by Kenney and people by Kay Lousberg, all released under CC0. Many sounds are recordings from Pixabay, Kenney and Wikimedia Commons.`)]]}},ne=null;function j(){let t=y.querySelector(`input:focus`)?.value,r=y.contains(document.activeElement),i=x.scrollTop,a=ne!==n,[o,s]=A[n]();ne=n,S.replaceChildren(G(`nav.tabs`,{role:`tablist`},Object.keys(A).map(e=>G(`button`,{role:`tab`,ariaSelected:String(e===n),onclick:K(()=>{n=e,j()})},Cp(g2[e]),G(`span`,{},e===`Field guide`?`Guide`:e)))),v2(e.coins),c&&G(`button.round`,{ariaLabel:`Character`,title:`Change your look`,onclick:K(()=>D(`character`))},Cp(`Look`)),G(`button.round`,{ariaLabel:`Close`,onclick:K(()=>D())},Cp(`Close`))),b.replaceChildren(...o.filter(Boolean)),x.replaceChildren(...s.filter(Boolean)),x.scrollTop=a?0:i,a&&(x.classList.remove(`in`),b.classList.remove(`in`),x.offsetWidth,x.classList.add(`in`),b.classList.add(`in`)),r&&y.contains(document.activeElement)||(a?S.querySelector(`[aria-selected=true]`):x.querySelector(`[aria-pressed=true]`)||S.querySelector(`[aria-selected=true]`))?.focus({preventScroll:!0});let l=t!==void 0&&y.querySelector(`input`);l&&(l.value=t,l.focus())}j()})}function i4(e,t){return new Promise(n=>{let r=null,{v:i,detail:a,side:o,bar:s,end:c}=_2(`shop`,`Shop`),l=e=>{e.key===`Escape`&&(e.preventDefault(),u())},u=e=>{removeEventListener(`keydown`,l),c(),n(e)};addEventListener(`keydown`,l);let d=()=>{s.replaceChildren(G(`h2`,{},`Camp shop`),G(`b.gap`),G(`button.btn.gold.to-spin`,{onclick:K(()=>u(`spin`))},Cp(`Dice`),`Spin`),v2(e.coins),G(`button.round`,{ariaLabel:`Leave`,onclick:K(()=>u())},Cp(`Close`)));let n=w[r];n?H.item(r):t&&H.person(...t),a.replaceChildren(...n?[G(`div.title`,{},G(`h2`,{},n.name),G(`span.lv`,{},`You have ${e.bag[r]||0}`)),G(`p`,{},n.about),G(`div.acts`,{},[1,5].map(t=>G(`button.btn${t===1?`.gold`:``}.buy${t}`,{disabled:e.coins<n.price*t,onclick:(t=>K(()=>{let n=w[r];e.coins<n.price*t||(e.coins-=n.price*t,e.bag[r]=(e.bag[r]||0)+t,uy(`item`),H.burst(0,6+t),H.hop=0,d(),y2(s,e.coins),a.querySelector(`.buy${t}:not(:disabled)`)?.focus())}))(t)},`Buy ${t}`,G(`span.price`,{},Cp(`Coin`),String(n.price*t)))))]:[G(`div.title`,{},G(`h2`,{},`Welcome in!`)),G(`p`,{},`Have a look around. Everything has been dusted at least once.`)]),o.replaceChildren(G(`div.pouch`,{},Object.entries(w).map(([t,n])=>G(`button`,{ariaPressed:String(t===r),className:e.coins<n.price?`dear`:``,onclick:K(()=>{r=t,d(),o.querySelector(`[aria-pressed=true]`).focus({preventScroll:!0})})},G(`img`,{src:sm(t),alt:``}),G(`b`,{},n.name),G(`span.price`,{},Cp(`Coin`),String(n.price))))))};d(),o.querySelector(`button`).focus()})}var a4=class{constructor(e){this.b=e,this.el={foe:G(`div.hud.foe.pass`),me:G(`div.hud.me.pass`)},this.deck=G(`div.deck`),this.view={},e2(this.el.foe),e2(this.el.me),e2(this.deck),this.el.foe.hidden=this.el.me.hidden=!0,this.deck.append(G(`div.msg`))}set(e,t){let n=this.view[e]={...this.view[e],...t},r=B[n.sp],i=this.el[e];i.hidden=!1,i.style.display=``;let a=this.b[e],o=this.b.trainer&&e===`foe`;i.dataset.key!==n.sp+n.level+n.n&&(i.dataset.key=n.sp+n.level+n.n,i.style.setProperty(`--c`,Cr[r.type].color),i.replaceChildren(G(`div.pic`,{},G(`img`,{src:i2(n),alt:``})),G(`div`,{},G(`div.n`,{},G(`b.nm`,{},r.name,E[n.form]&&G(`i.hue`,{title:E[n.form].name,style:`--c:${E[n.form].color}`})),G(`span`,{},`Lv ${n.level}`)),s2(n.hp,n.max),G(`div.s`,{},G(`span.num`),G(`span.tag`)),e===`me`?G(`div.xp`,{},G(`i`)):o?G(`div.dots`,{},this.b.foes.map(()=>G(`i`))):``)),i.querySelector(`.hp`).prepend(G(`i.lag`)));let s=i.querySelector(`.hp i:last-child`);s.style.width=i.querySelector(`.lag`).style.width=`${Math.min(100,n.hp/n.max*100)}%`,s.style.background=o2(n.hp/n.max),i.classList.toggle(`down`,n.hp<=0),i.querySelector(`.num`).textContent=e===`me`?`${n.hp} / ${n.max} HP`:``,i.querySelector(`.tag`).replaceChildren(n.status&&n.hp>0?G(`span.st.${n.status}`,{},l2[n.status]):t2(r.type)),e===`foe`&&i.querySelector(`.num`).replaceChildren(n2(r)),e===`me`&&(i.querySelector(`.xp i`).style.width=`${c2(a)}%`),o&&i.querySelectorAll(`.dots i`).forEach((e,t)=>e.classList.toggle(`x`,this.b.duel?(t===this.b.foeIndex?n.hp:this.b.foes[t].hp)<=0:t<this.b.foeIndex||t===this.b.foeIndex&&n.hp<=0))}async card({title:e,name:t,color:n,tags:r=[],sec:i=1.9}){this.el.foe.hidden=this.el.me.hidden=!0;let a=e2(G(`div.bars`));this.deck.replaceChildren(G(`div.msg.vs`,{role:`status`,style:`--c:${n}`},G(`small`,{},e),G(`b`,{},t),r.length>0&&G(`div.tags`,{},r))),await this.pause(i*1e3),a.remove(),this.deck.replaceChildren(G(`div.msg`));for(let e of[`foe`,`me`])this.el[e].hidden=!this.view[e]}pause(e){return new Promise(t=>{let n=setTimeout(t,e);u2=()=>{clearTimeout(n),t()},this.deck.onclick=u2}).then(()=>{u2=null,this.deck.onclick=null})}async msg(e,t){let n=G(`div.msg`,{role:`status`},e);this.deck.replaceChildren(n),await this.pause(t?520:780+e.length*17)}wait(e){this.deck.replaceChildren(G(`div.msg`,{role:`status`},e))}ask(e){let t=this.b;return new Promise(n=>{let r=e=>{let t=`1234`.indexOf(e.key);t>=0&&!Ty.querySelector(`.veil`)&&this.deck.querySelectorAll(`.mv`)[t]?.click()},i=e=>{removeEventListener(`keydown`,r),this.el.foe.querySelector(`.bite`)?.remove(),this.deck.replaceChildren(G(`div.msg`)),n(e)};addEventListener(`keydown`,r);let a=t.me.moves.every(e=>e.pp<=0),o=(e.bag.lantern||0)+(e.bag.bright||0),s=B[t.me.sp].name,c=this.view.foe,l=e=>e.status?e.status===`burn`?`may burn`:`brings sleep`:e.drain?`heals you a bit`:e.stage?`${e.stage[0]===`self`?`your`:`its`} ${{atk:`attack`,def:`defence`,spd:`speed`}[e.stage[1]]} ${e.stage[2]>0?`up`:`down`}`:``,u=G(`div.tell`),d=G(`i.bite`),f=this.el.foe.querySelector(`.hp`),p=()=>{d.remove(),u.replaceChildren(G(`b`,{},`What will ${s} do?`))},m=(e,t)=>{if(d.remove(),t){let e=Math.min(t,c.hp)/c.max*100;d.style.left=`${c.hp/c.max*100-e}%`,d.style.width=`${e}%`,f?.prepend(d)}u.replaceChildren(G(`b`,{},e.name),G(`span`,{},[`${xr(e.type)} ${e.power?`attack`:`move`}`,`lands ${e.acc}% of the time`,l(e)].filter(Boolean).join(`, `)))},h=t.me.moves.map((e,n)=>{let r=ir[e.id],o=r.power?xi(r.type,B[t.foe.sp].type):1,[s,u]=r.power?(e=>[.86,.93].map(n=>t.cheat?.strong?c.hp:uf(t.me,t.foe,e,{atk:t.stage.me.atk,dfn:t.stage.foe.def,roll:n})))(r):[0,0],d=r.power&&s>=c.hp,f=Math.max(1,Math.min(99,Math.round(u/c.max*100)));return G(`button.mv${o>1?`.best`:``}`,{style:`--c:${Cr[r.type].color};--n:${n-(t.me.moves.length-1)/2}`,disabled:e.pp<=0&&!a,onclick:K(()=>i({type:`move`,i:n})),onpointerenter:()=>m(r,u),onpointerleave:p,onfocus:()=>m(r,u),onblur:p},Cp(r.type,`bg`),Cp(r.type),G(`b`,{},r.name),G(`span.does`,{},r.power?d?`Knocks it out`:`${f}% damage`:l(r)),G(`small${e.pp<=3?`.few`:``}`,{},`${e.pp} left`),o!==1&&G(`span.eff${o>1?`.up`:``}`,{},o>1?`Strong`:`Weak`))}),g=e=>t.cheat?.catch?100:Math.max(1,Math.round(df(t.foe,w[e].rate)*100)),_=[`lantern`,`bright`].filter(t=>e.bag[t]>0),v=_.length&&!t.trainer?g(_.at(-1)):0;this.deck.replaceChildren(G(`div.pick`,{},u,G(`button.do.gold.throw`,{disabled:!!t.trainer||!o,style:`--p:${v}%`,onclick:K(async()=>{let t=_[0];if(_.length>1){let n=await h2(`Which lantern?`,[..._.map(t=>`${w[t].name} ×${e.bag[t]}, ${g(t)}% chance`),`Back`]);if(n===_.length)return;t=_[n]}i({type:`catch`,id:t})})},G(`span.dial`,{},G(`img`,{src:sm(`lantern`),alt:``})),G(`span`,{},`Catch`,G(`small`,{},t.trainer?`not theirs`:o?`${v}% chance`:`no lanterns`))),G(`div.grid`,{},h),G(`div.low`,{},G(`button.do`,{onclick:K(async()=>{let n=await t4(`Switch to…`,e.party,{ok:(e,n)=>e.hp>0&&n!==t.activeIndex});n>=0&&i({type:`switch`,i:n})})},G(`span.dial`,{},Cp(`Team`)),`Team`),G(`button.do`,{disabled:!!t.duel,onclick:K(async()=>{let t=await n4(e);t&&i({type:`item`,...t})})},G(`span.dial`,{},Cp(`Bag`)),`Bag`),t.duel?G(`button.do`,{onclick:K(async()=>{await h2(`Give up this battle?`,[`Keep going`,`Give up`])===1&&i({type:`quit`})})},G(`span.dial`,{},Cp(`Close`)),`Give up`):G(`button.do`,{disabled:!!t.trainer&&!t.raid,onclick:K(()=>i({type:`run`}))},G(`span.dial`,{},Cp(`Run`)),`Run`)))),p(),this.deck.querySelector(`.mv:not(:disabled)`)?.focus({preventScroll:!0})})}remove(){this.el.foe.remove(),this.el.me.remove(),this.deck.remove()}},o4=class{constructor({api:e,me:t,travel:n,open:r,mode:i}){Object.assign(this,{api:e,me:t,travel:n,open:r,mode:i}),this.list=[],this.around=new Map,this.known=!1,this.board=null,this.boardAt=0,this.redraw=null}start(e){if(this.zone=e,this.room)return this.room.track({zone:e});this.room=this.api().join(`valley`,{me:{id:this.me().id,zone:e},people:e=>{this.around=new Map(e.filter(e=>Number.isInteger(e.zone)&&R[e.zone]).map(e=>[e.id,e.zone])),this.changed()},on:(e,t)=>this.hear(e,t)}),this.refresh()}get count(){return Math.max(0,this.around.size-1)}changed(){this.redraw?.()}friend(e){return this.list.find(t=>t.id===e&&t.state===`friend`)}state(e){return this.list.find(t=>t.id===e)?.state}async refresh(){let e;try{e=await this.api().friends(),this.off=!1}catch{return this.off=!0,this.changed()}let t=new Map(this.list.map(e=>[e.id,e.state]));if(this.list=e,this.known)for(let n of e)n.state===`asks`&&!t.has(n.id)&&(uy(`alert`),m2(`${n.name} wants to be friends. Answer in Menu, Online.`,4e3)),n.state===`friend`&&t.get(n.id)===`asked`&&(uy(`item`),m2(`You and ${n.name} are friends now!`));else{let t=e.filter(e=>e.state===`asks`).length;t&&m2(`${t} friend request${t>1?`s`:``} waiting in Menu, Online.`,4e3)}this.known=!0,this.changed()}ping(e){this.room?.send(`ping`,{id:this.me().id,to:e})}hear(e,t){if(t&&t.to===this.me().id){if(e===`ping`)clearTimeout(this.soon),this.soon=setTimeout(()=>this.refresh(),250);else if(e===`come`){let e=this.friend(t.id),n=t.zone;e&&R[n]&&this.open(n)&&this.mode()===`walk`&&this.invited(e,n)}}}invited(e,t){if(this.card)return;uy(`alert`);let n=()=>{clearTimeout(r),this.card.remove(),this.card=null},r=setTimeout(n,2e4);this.card=e2(G(`div.ask`,{role:`alertdialog`},G(`b`,{},`${e.name} is calling you to ${R[t].name}`),G(`div.acts`,{},G(`button.btn.gold`,{tabIndex:-1,onclick:()=>{n(),this.mode()===`walk`&&this.travel(t)}},`Go there`),G(`button.btn`,{tabIndex:-1,onclick:n},`Not now`))))}async run(e){try{await e()}catch(e){console.warn(e),m2(e.message||`That did not work.`)}await this.refresh()}async add(e){await this.run(async()=>{let t=await this.api().askFriend(e.id);this.ping(e.id),m2(t===`friend`?`You and ${e.name} are friends now!`:`Asked ${e.name} to be friends.`)})}async drop(e){(e.state!==`friend`||await h2(`Stop being friends with ${e.name}?`,[`Keep as a friend`,`Remove`])===1)&&await this.run(async()=>{await this.api().dropFriend(e.id),this.ping(e.id)})}async find(e){(e=e.trim())&&await this.run(async()=>{let t=await this.api().findPlayer(e);if(!t)throw Error(`No player is called ${e}.`);if(t.id===this.me().id)throw Error(`That’s you!`);if(this.state(t.id)===`friend`)throw Error(`You and ${t.name} are already friends.`);await this.add(t)})}async leaders(){if(!(performance.now()-this.boardAt<3e4&&this.board)){this.boardAt=performance.now();try{this.board=await this.api().leaders()}catch{this.board=[]}this.changed()}}panel(e){if(this.off)return[G(`p`,{},`Friends and rankings can’t be reached right now.`)];this.leaders();let t=G(`input`,{placeholder:`Player name`,maxLength:14,autocomplete:`off`,ariaLabel:`Player name`,enterKeyHint:`send`});t.onkeydown=e=>{e.stopPropagation(),e.key===`Enter`&&this.find(t.value)};let n={asks:0,friend:1,asked:2},r=[...this.list].sort((e,t)=>n[e.state]-n[t.state]||this.around.has(t.id)-this.around.has(e.id));return[G(`h3`,{},`Friends`),G(`div.line.find`,{},t,G(`button.btn`,{onclick:()=>this.find(t.value)},`Add`)),r.length?G(`div.rows`,{},r.map(t=>{let n=this.around.get(t.id),r=n!==void 0;return G(`div.line`,{},G(`i`,{className:`lamp${r&&t.state===`friend`?` on`:``}`}),G(`span`,{},t.name,G(`small`,{},t.state===`asks`?`Wants to be friends`:t.state===`asked`?`Hasn’t answered yet`:r?`In ${R[n].name}`:`Not playing right now`)),G(`div.acts`,{},t.state===`asks`&&G(`button.btn.gold`,{onclick:()=>this.add(t)},`Accept`),t.state===`friend`&&r&&n!==this.zone&&G(`button.btn.gold`,{disabled:!this.open(n),title:this.open(n)?``:`Walk to that camp once yourself first`,onclick:()=>{e(),this.travel(n)}},`Go there`),t.state===`friend`&&r&&G(`button.btn`,{onclick:e=>{this.room.send(`come`,{id:this.me().id,to:t.id,zone:this.zone}),e.currentTarget.disabled=!0,m2(`Called ${t.name} over.`)}},`Call over`),G(`button.btn`,{onclick:()=>this.drop(t)},t.state===`friend`?`Remove`:t.state===`asks`?`No thanks`:`Take back`)))})):G(`p`,{},`Add someone by their player name, or walk up to them in the valley.`),G(`h3`,{},`Ranked battles`),this.board?.length?G(`ol.board`,{},this.board.map((e,t)=>G(`li`,{className:e.id===this.me().id?`you`:``},G(`b`,{},t+1),G(`span`,{},e.name),G(`small`,{},`${e.wins} won, ${e.losses} lost`),G(`b`,{},e.rating)))):G(`p`,{},this.board?`Nobody has played a ranked battle yet. Walk up to a player and be the first.`:`Loading…`)]}},s4=`fuck,fuk,shit,bitch,cunt,nigger,nigga,faggot,whore,slut,asshole,arsehole,motherfuck,bullshit,bastard,penis,vagina,porn,wank,dildo,kike,tranny,retard,rapist,nazi,hitler,jerkoff,blowjob`.split(`,`),c4=`fag,fags,dick,dicks,dickhead,cock,cocks,pussy,ass,tit,tits,boobs,cum,rape,raped,sex,sexy,twat,chink,spic,coon,paki,kys,fck,wtf,stfu,nude,nudes,hoe,hoes`.split(`,`),l4=/\b(kill (your ?self|urself)|go die)\b/g,u4={0:`o`,1:`i`,3:`e`,4:`a`,5:`s`,7:`t`,"@":`a`,$:`s`,"!":`i`,"|":`i`},d4=e=>[...e].map(e=>`${e}+`).join(`[^a-z\\s]*`),f4=e=>[...e].join(` `),p4=[RegExp(`(?<![a-z])(?:(?:${s4.map(d4).join(`|`)})[a-z]*|(?:${c4.map(d4).join(`|`)})(?![a-z])|(?:${[...s4,`dick`,`cock`,`pussy`,`kys`].map(f4).join(`|`)})(?![a-z]))`,`g`),l4],m4=e=>[...Array(e.length).keys()].map(t=>{let n=e[t].normalize(`NFD`)[0].toLowerCase();return u4[n]||(n.length===1?n:` `)}).join(``);function h4(e){if(typeof e!=`string`)return``;let t=[...e.slice(0,400).normalize(`NFKC`).replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu,e=>e===`‍`?e:` `).replace(/\p{M}{3,}/gu,``).replace(/\s+/g,` `).trim()].slice(0,80).join(``);t=t.replace(/\S+@\S+\.\S+/g,`•••`).replace(/(https?:\/\/|www\.)\S*|\b[\w-]+\.(com|net|org|gg|io|tv|me|co|xyz|app|dev|link|info|ru|uk|ng)\b\S*/gi,`•••`).replace(/\+?\d(?:[\s().-]*\d){6,}/g,`•••`);for(let e of p4)for(let n of[...m4(t).matchAll(e)])t=t.slice(0,n.index)+t.slice(n.index,n.index+n[0].length).replace(/\S/g,`*`)+t.slice(n.index+n[0].length);return/[\p{L}\p{N}\p{P}\p{S}]/u.test(t)?t.trim():``}var g4=typeof location<`u`&&new URLSearchParams(location.search).has(`test`),_4={safe:!1,strong:!1,sure:!1,quiet:!1,fast:!1},v4={safe:[`Can’t be hurt`,`Your team takes no damage`],strong:[`One-hit wins`,`Your attacks never miss and always finish the job`],sure:[`Always catch`,`Every lantern works first time`],quiet:[`No surprise battles`,`Wild Lanternlings and trainers leave you alone`],fast:[`Super speed`,`Walk and run twice as fast`]},y4=(e,t)=>{e.includes(t)||e.push(t)},b4=(e,t)=>{y4(e.seen,t),y4(e.caught,t)};function x4(e,t=1e4){e.coins+=t}function S4(e){for(let t in w)e.bag[t]=99}function C4(e){[...e.party,...e.box].forEach(rf)}function w4(e,t){for(let n of e.party){let r=Math.min(50,n.level+t);if(!(r<=n.level)){for(let e of cf(n,Math.max(0,gd(r)-n.xp)))for(let t of e.learn)n.moves.length>3&&n.moves.shift(),n.moves.push({id:t,pp:1});for(let t;t=of(n);)sf(n,t),b4(e,t);rf(n)}}}function T4(e){ua.forEach(t=>b4(e,t))}function E4(e){e.closet=Array.isArray(e.closet)?e.closet:[];for(let t of[...pn,...Object.values(nn).flatMap(e=>e.of)])t.need&&y4(e.closet,t.need[0])}function e3(e){j.filter(e=>e.kind===`keeper`||e.id===`champ`).forEach(t=>y4(e.beaten,t.id)),e.won=!0}function t3(e,t,n,r=0){let i=nf(t,n,Math.random,r);return b4(e,t),(e.party.length<6?e.party:e.box).push(i),i}function n3({save:e,ui:t,changed:n,travel:r,time:i,reset:a,leave:o}){let{h:s,show:c,toast:l}=t,u=null;return new Promise(t=>{let d=()=>{y.remove(),removeEventListener(`keydown`,f,!0),t(u)},f=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),d())},p=(t,r,i)=>s(`button.btn`,{onclick:()=>{r(e),n(),l(i)}},t),m=e=>e.map(([e,t])=>s(`option`,{value:e},t)),h=s(`select`,{ariaLabel:`Lanternling`},m(ua.map(e=>[e,B[e].name]))),g=s(`input`,{type:`number`,min:1,max:50,value:20,ariaLabel:`Level`}),_=s(`select`,{ariaLabel:`Colours`},m(E.map((e,t)=>[t,e?e.name:`Usual colours`]))),v=(e,...t)=>s(`section`,{},s(`h3`,{},e),s(`div`,{},...t.flat())),y=c(s(`div.veil`,{},s(`div.panel.cheats`,{role:`dialog`,ariaLabel:`Cheats`},s(`header`,{},s(`h2`,{},`Cheats`),s(`button`,{onclick:d},`Close`)),s(`div.body`,{},s(`p.note`,{},`Test mode has its own save and stays offline, so nothing here touches your real game.`),v(`Always on`,Object.entries(v4).map(([e,[t,n]])=>s(`button.btn.sw`,{ariaPressed:String(_4[e]),title:n,onclick:t=>{_4[e]=!_4[e],t.currentTarget.setAttribute(`aria-pressed`,String(_4[e]))}},s(`b`,{},t),s(`small`,{},n)))),v(`Give me`,p(`10,000 coins`,x4,`You got 10,000 coins.`),p(`99 of every item`,S4,`Your bag is full.`),p(`Every outfit`,E4,`All outfits unlocked.`),p(`Whole field guide`,T4,`Field guide filled in.`)),v(`My team`,p(`Heal everyone`,C4,`Everyone is healthy.`),p(`+5 levels`,e=>w4(e,5),`Your team went up 5 levels.`),p(`Top level`,e=>w4(e,50),`Your team is level 50.`)),v(`Add a Lanternling`,h,g,_,s(`button.btn`,{onclick:()=>{let t=Math.max(1,Math.min(50,Math.floor(+g.value)||1)),r=e.party.length<6;g.value=t,t3(e,h.value,t,+_.value),n(),l(`${B[h.value].name} ${r?`joined your team`:`went to your cabin`}.`)}},`Add`)),v(`Go to`,R.map((e,t)=>s(`button.btn`,{onclick:()=>{u=()=>r(t),d()}},e.name))),v(`World`,p(`Open every gate`,e3,`Every gate is open.`),...[[`Morning`,.29],[`Noon`,.5],[`Night`,.95]].map(([e,t])=>p(e,()=>i(t),`${e} it is.`))),v(`Test mode`,s(`button.btn`,{onclick:a},`Start test game over`),s(`button.btn`,{onclick:o},`Back to my real game`))))));addEventListener(`keydown`,f,!0),y.querySelector(`header button`).focus({preventScroll:!0})})}var r3=[`Hello!`,`Follow me!`,`Nice Lanternling!`,`Good battle!`,`Want to trade?`,`Need a hand?`,`Thank you!`,`Bye!`,`Over here!`,`Let’s fight the Gloom!`,`One more?`,`Wait for me!`,`Well done!`,`❤️`,`😂`,`🎉`],i3=e=>[0,7,8].includes(e)?`wave`:[3,12,13,14,15].includes(e)?`cheer`:`interact`,a3=14,o3=e=>new Promise(t=>setTimeout(t,e)),s3=e=>Number.isFinite(e)?e:0,c3=null,l3=async()=>c3||=await pa(()=>import(`./cloud-CNitPPb8.js`),[],import.meta.url);async function u3(){let e=new Date().toISOString().slice(0,10),t=`lanternlings-counted`;try{if(localStorage.getItem(t)===e)return;await(await l3()).countGuest(),localStorage.setItem(t,e)}catch{}}var d3=()=>{if(g4)return!1;try{return Object.keys(localStorage).some(e=>e.startsWith(`sb-`)&&e.endsWith(`-auth-token`))}catch{return!1}},q={me:null,rev:0,dirty:!1,busy:null,hold:!1,timer:0,stale:!1,state:`saved`};async function f3(){if(!d3())return null;try{return q.me=await(await l3()).session()}catch(e){return console.warn(e),null}}async function p3(e){return await h3(e),q.dirty&&await h2(`Your last steps aren’t saved online`,[`Stay logged in`,`Log out anyway`],`The online service can’t be reached. This browser still has a copy for when you log in here again.`)!==1?!1:(await c3.signOut(),location.reload(),!0)}async function m3(e){if(q.me&&q.me.look!==e){q.me.look=e;try{await c3.setLook(q.me.id,e)}catch(e){console.warn(e)}}}async function h3(e){q.me&&!q.hold&&!q.stale&&q.dirty&&e?.party.length&&(q.busy&&await q.busy,q.dirty&&(clearTimeout(q.timer),q.dirty=!1,q.busy=(async()=>{try{let t=await c3.pushSave(structuredClone(e),q.rev);t===null?(q.stale=!0,q.state=`stale`,g3()):(q.rev=t,q.state=`saved`,y3())}catch{q.dirty=!0,q.state=`offline`}})(),await q.busy,q.busy=null))}async function g3(){await h2(`You played somewhere else`,[`Load the newest game`],`This account has newer progress from another device or tab, so this copy stops here to keep it safe.`);try{localStorage.removeItem(_3())}catch{}location.reload()}var _3=()=>`lanternlings-save-1:${q.me.id}`,v3=()=>`${_3()}:rev`,y3=()=>{try{localStorage.setItem(v3(),String(q.rev))}catch{}};async function b3(e,t){let n=await c3.loadSave(q.me.id),r=t(_3());q.rev=n?.rev||0;let i=0;try{i=Number(localStorage.getItem(v3()))}catch{}return n&&r&&i===n.rev?(q.dirty=JSON.stringify(r)!==JSON.stringify(n.data),r):n?(y3(),n.data):e&&await h2(`Bring your game along?`,[`Yes, use the game on this device`,`Start a new game online`])===0?(q.dirty=!0,structuredClone(e)):null}async function x3(e,{name:t,email:n,password:r,look:i=0}){if(g4)throw Error(`Test mode stays offline.`);let a=await l3(),o=await(e?a.register({name:t.trim(),email:n.trim(),password:r,look:i}):a.signIn({email:n.trim(),password:r}));if(!o)throw Error(`This account has no player yet. Please register again.`);return q.me=o}function S3(e,{size:t=34,bg:n=`#272140d9`,fg:r=`#fff8e8`,high:i=.42}={}){let a=document.createElement(`canvas`),s=a.getContext(`2d`),c=`600 ${t}px Fredoka, "Trebuchet MS", sans-serif`;s.font=c,a.width=Math.ceil(s.measureText(e).width)+36,a.height=t+24,s.font=c,s.fillStyle=n,s.beginPath(),s.roundRect(0,0,a.width,a.height,16),s.fill(),s.fillStyle=r,s.textBaseline=`middle`,s.fillText(e,18,a.height/2+2);let l=new aa(a);l.colorSpace=o;let u=new nt(new da({map:l,transparent:!0,depthWrite:!1,fog:!1}));return u.scale.set(i*a.width/a.height,i,1),u.renderOrder=9,u}function C3(e,t){let n=[``];for(let t of e.split(` `))for(let e of t.match(/.{1,26}/gu)||[]){let t=n[n.length-1];t&&t.length+e.length>25?n.push(e):n[n.length-1]=t?`${t} ${e}`:e}let r=document.createElement(`canvas`),i=r.getContext(`2d`),a=`600 34px Fredoka, "Trebuchet MS", sans-serif`;i.font=a,r.width=Math.ceil(Math.max(...n.map(e=>i.measureText(e).width)))+36,r.height=n.length*40+18,i.font=a,i.fillStyle=`#fff8e8`,i.beginPath(),i.roundRect(0,0,r.width,r.height,16),i.fill(),i.fillStyle=`#272140`,i.textBaseline=`middle`,n.forEach((e,t)=>i.fillText(e,18,31+t*40));let s=new aa(r);s.colorSpace=o;let c=new nt(new da({map:s,transparent:!0,depthWrite:!1,fog:!1})),l=.5/58;return c.scale.set(l*r.width,l*r.height,1),c.center.set(.5,0),c.position.y=t,c.renderOrder=9,c}var w3=e=>4+e.length*.05,T3={get:e=>{try{return JSON.parse(localStorage.getItem(e))}catch{return null}},set:(e,t)=>{try{localStorage.setItem(e,JSON.stringify(t))}catch{}}},E3=`lanternlings-hidden`,e6=`lanternlings-chat`,t6=e=>{e&&(e.removeFromParent(),e.material.map.dispose(),e.material.dispose())},n6=class{constructor(e,t){this.scene=e,this.id=t.id,this.name=t.name,this.root=new bt,e.add(this.root),this.wear(t.style,t.look),this.tag=S3(t.name),this.tag.position.y=2.35,this.root.add(this.tag),this.to=new z,this.turn=0,this.v=0,this.fresh=!0,this.trail=new z,this.lead(t.lead,t.form,t.grown)}wear(e,t=this.coat){let n=Si(e,t),r=n.join();if(this.coat=t,r===this.key)return;this.key=r,this.clothes=n;let i=this.p;this.p=new Tn(n,!0,`hero`),this.root.add(this.p.root),i&&(this.p.speed=i.speed,i.dispose(),i.root.removeFromParent())}place(e,t,n,r){this.to.set(s3(e),0,s3(t)),this.turn=s3(n),this.v=Math.max(0,Math.min(7.4,s3(r))),(this.fresh||this.to.distanceTo(this.root.position)>9)&&(this.root.position.copy(this.to),this.root.rotation.y=this.turn,this.trail.copy(this.to).add(new z(-Math.sin(this.turn),0,-Math.cos(this.turn)).multiplyScalar(1.5)),this.c?.root.position.copy(this.trail),this.fresh=!1)}lead(e,t,n){e=Object.hasOwn(B,e||``)?e:null,t=tf({form:t}),n=Sd({grown:Array.isArray(n)?n:[]});let r=[e,t,n].join();r!==this.kind&&(this.due=r,e&&!N(e)?de([e]).then(()=>{this.due===r&&this.lead(e,t,n)}).catch(()=>{}):(this.kind=r,this.c?.dispose(),this.c=null,this.sp=e,e&&(this.c=new sn(e,Math.min(1.35,.95*B[e].size),t,n),this.c.root.position.copy(this.trail),this.scene.add(this.c.root))))}say(e){t6(this.bubble),this.bubble=C3(e,2.7),this.root.add(this.bubble),this.talk=w3(e)}update(e){let t=this.root,n=this.to.x-t.position.x,r=this.to.z-t.position.z,i=Math.hypot(n,r),a=i>.06?Math.min(9,Math.max(this.v,i*3)):0;if(a){let o=Math.min(1,a*e/i);t.position.x+=n*o,t.position.z+=r*o}let o=(i>.25?Math.atan2(n,r):this.turn)-t.rotation.y;if(t.rotation.y+=Math.atan2(Math.sin(o),Math.cos(o))*Math.min(1,e*10),this.p.speed=Math.min(7.4,a),this.p.update(e),this.c){let n=this.c.root,r=t.position.x-n.position.x,i=t.position.z-n.position.z,a=Math.hypot(r,i),o=a>1.5;if(o){let t=Math.min(a-1.5,Math.max(2,(a-1.5)*5)*e)/a;n.position.x+=r*t,n.position.z+=i*t}let s=Math.atan2(r,i)-n.rotation.y;n.rotation.y+=Math.atan2(Math.sin(s),Math.cos(s))*Math.min(1,e*8),this.c.setWalking(o&&a>1.7),this.c.update(e)}this.talk>0&&(this.talk-=e)<=0&&(t6(this.bubble),this.bubble=null)}dispose(){this.due=null,t6(this.tag),t6(this.bubble),this.c?.dispose(),this.p.dispose(),this.root.removeFromParent()}},r6=class{constructor(e){this.ctx=e,this.others=new Map,this.people=new Map,this.zone=-1,this.clock=0,this.sent=``,this.count=0,this.ask=null,this.waits=new Map,this.muted=new Set([T3.get(E3)].flat().filter(e=>typeof e==`string`)),this.typed=T3.get(e6)!==!1,this.log=[],this.social=new o4({api:()=>c3,me:()=>q.me,travel:t=>e.travel(t),open:t=>e.open(t),mode:()=>e.mode()})}get me(){return q.me?.id}get on(){return!!q.me&&this.live}info(){let{pos:e,save:t}=this.ctx,n=t().party[0];return{name:q.me.name,style:t().look,lead:n?.hp>0?n.sp:null,form:tf(n),grown:Sd(n),x:+e.x.toFixed(2),z:+e.z.toFixed(2)}}retell(){this.on&&this.room.track({id:q.me.id,...this.info()})}start(){q.me&&this.enter(this.want??0)}enter(e){this.want=e,q.me&&this.ctx.save()?.party.length&&e!==this.zone&&(this.leave(),this.zone=e,this.social.start(e),this.room=c3.join(`zone:${e}`,{me:{id:q.me.id,...this.info()},on:(t,n)=>{this.zone===e&&this.hear(t,n)},people:t=>{this.zone===e&&this.meet(t)},state:e=>{this.live=e,this.ctx.changed?.()}}))}leave(){this.room?.leave(),this.room=null,this.live=!1,this.zone=-1;for(let e of this.others.values())e.dispose();this.others.clear(),this.count=0}async meet(e){this.here=e;let t=new Set(e.map(e=>e.id));t.delete(q.me.id),this.count=t.size;let n=!1;for(let[e,n]of this.others)t.has(e)||(n.dispose(),this.others.delete(e));for(let t of e){if(t.id===q.me.id||this.muted.has(t.id))continue;let e=this.others.get(t.id);if(e){e.lead(t.lead,t.form,t.grown),e.wear(t.style);continue}if(this.others.size>=a3)break;let r=this.zone,i=this.people.get(t.id);if(!i){try{i=await c3.profile(t.id)}catch{continue}if(!i)continue;this.people.set(t.id,i)}if(this.zone!==r||this.others.has(t.id))continue;let a=new n6(this.ctx.scene,{...i,lead:t.lead,form:t.form,grown:t.grown,style:t.style});a.place(t.x,t.z,0,0),this.others.set(t.id,a),n=!0}n&&(this.sent=``,this.ctx.raid?.().share()),this.ctx.changed?.()}names(e){let t=[...e].filter(e=>e!==this.me).map(e=>this.people.get(e)?.name).filter(Boolean);return t.length>2?`${t[0]} and ${t.length-1} others`:t.join(` and `)}hear(e,t){if(!t||typeof t!=`object`)return;let n=this.others.get(t.id);if(n){if(e===`m`)n.place(t.x,t.z,t.r,t.v);else if(e===`say`)this.heard(n,t);else if(e===`wave`)n.p.emote(`wave`),n.say(`👋`),t.to===q.me.id&&m2(`${n.name} waves at you!`);else if(e===`raid`)this.ctx.raid?.().hear(t);else if(e===`ask`&&t.to===q.me.id)this.asked(n,t);else if(e===`reply`&&t.to===q.me.id){let e=this.waits.get(t.rid);e&&e(t)}}}send(e,t){this.room?.send(e,{id:q.me.id,...t})}update(e,t){for(let t of this.others.values())t.update(e);if(!this.on)return;let n=this.others.size,r=n?Math.max(.18,(n+1)**2/60):2;if(this.clock+=e,this.clock<r)return;this.clock=0;let{pos:i,player:a}=this.ctx,o={x:+i.x.toFixed(2),z:+i.z.toFixed(2),r:+a.root.rotation.y.toFixed(2),v:t===`walk`?+a.speed.toFixed(1):0},s=JSON.stringify(o);s!==this.sent&&n&&(this.sent=s,this.send(`m`,o));let c=this.info(),l=[c.lead,c.form,c.grown].join();l!==this.shown&&(this.shown=l,this.retell())}heard(e,t){let n=performance.now(),r=r3[t.i],i=r||(this.typed?h4(t.t):``);!i||n-(e.spoke||-1e4)<700||(e.spoke=n,e.say(i),e.p.emote(r?i3(t.i):`interact`),this.wrote(e.name,i,e.id))}wrote(e,t,n){this.log.push({name:e,text:t,id:n}),this.log.length>40&&this.log.shift(),this.fresh?.(),this.feed?.isConnected||(this.feed=e2(G(`div.feed`,{ariaLive:`polite`})));let r=G(`p`,{},G(`b`,{},e),` `,t);for(this.feed.append(r);this.feed.children.length>3;)this.feed.firstChild.remove();setTimeout(()=>r.remove(),9e3)}speak(e,t){let{player:n}=this.ctx;n.emote(t===void 0?`interact`:i3(t)),t6(this.bubble);let r=this.bubble=C3(e,2.35);n.root.add(r),setTimeout(()=>{this.bubble===r&&(t6(r),this.bubble=null)},w3(e)*1e3),this.wrote(`You`,e)}phrase(e){this.send(`say`,{i:e}),this.speak(r3[e],e)}type(e){let t=h4(e);return t?(this.send(`say`,{t}),this.speak(t),!0):!1}hide(e,t){this.muted.add(e),T3.set(E3,[...this.muted].slice(-300));let n=this.others.get(e);n&&(n.dispose(),this.others.delete(e)),this.log=this.log.filter(t=>t.id!==e),m2(`${t} is hidden. You won’t see or hear them.`),this.ctx.changed?.()}unhide(){this.muted.clear(),T3.set(E3,[]),this.here&&this.meet(this.here),m2(`Everyone is back.`)}async talk(){let{setMode:e}=this.ctx;e(`menu`),await new Promise(e=>{let t=()=>{removeEventListener(`keydown`,n),this.fresh=null,c.remove(),e()},n=e=>{e.key===`Escape`&&(e.preventDefault(),t())},r=G(`input`,{placeholder:`Say anything`,maxLength:80,autocomplete:`off`,ariaLabel:`Your message`,enterKeyHint:`send`}),i=G(`div.log`,{role:`log`,tabIndex:0,ariaLabel:`What was said`}),a=G(`div.acts`),o=()=>{let e=performance.now();e-(this.said||-1e4)<1200||(this.type(r.value)?(this.said=e,t()):r.focus())};r.onkeydown=e=>{e.key!==`Escape`&&e.stopPropagation(),e.key===`Enter`&&!e.isComposing&&(e.preventDefault(),o())};let s=this.fresh=()=>{i.replaceChildren(...this.log.length?this.log.map(e=>G(`p`,{},G(`span`,{},G(`b`,{},e.name),` `,e.text),e.id&&G(`button`,{title:`Hide ${e.name}`,onclick:()=>{this.hide(e.id,e.name),s()}},`Hide`))):[G(`p`,{},`Nobody has said anything yet.`)]),i.scrollTop=1e6,a.replaceChildren(...[G(`button.btn`,{ariaPressed:String(this.typed),onclick:()=>{this.typed=!this.typed,T3.set(e6,this.typed),s()}},this.typed?`Typed messages: on`:`Typed messages: off`),this.muted.size&&G(`button.btn`,{onclick:()=>{this.unhide(),s()}},`Show hidden players (${this.muted.size})`)].filter(Boolean))},c=e2(G(`div.veil`,{},G(`div.panel.slim.chat`,{role:`dialog`,ariaLabel:`Chat`},G(`header`,{},G(`h2`,{},`Chat`),G(`button`,{onclick:t},`Close`)),G(`div.body`,{},i,G(`div.line.find`,{},r,G(`button.btn.gold`,{onclick:o},`Send`)),G(`p.tip`,{},`Everyone in this area can read it, so keep your real name, address and passwords to yourself.`),G(`div.says`,{},r3.map((e,n)=>G(`button.btn`,{onclick:()=>{this.phrase(n),t()}},e))),a))));s(),addEventListener(`keydown`,n),r.focus()}),e(`walk`)}nearby(){let{pos:e}=this.ctx,t=null,n=2;for(let r of this.others.values()){let i=Math.hypot(r.root.position.x-e.x,r.root.position.z-e.z);i<n&&(n=i,t=r)}return t&&{id:`p`+t.id,label:`Meet ${t.name}`,run:()=>this.meetUp(t)}}async meetUp(e){let{setMode:t}=this.ctx,n=this.social,r=n.off?`off`:n.state(e.id);t(`menu`);let i=[[`Wave`,()=>{this.send(`wave`,{to:e.id}),this.ctx.player.emote(`wave`)}],[`Friendly battle`,()=>this.challenge(e,!1)],!n.off&&[`Ranked battle`,()=>this.challenge(e,!0)],[`Offer a trade`,()=>this.offer(e)],r===`asks`?[`Accept friend request`,()=>n.add(e)]:!r&&[`Add as a friend`,()=>n.add(e)],[`Hide this player`,()=>this.hide(e.id,e.name)],[`Back`,()=>{}]].filter(Boolean);try{await i[await h2(e.name,i.map(e=>e[0]),`Battles are at level 30 for everyone. Nobody loses coins or gets hurt. Ranked ones move your place in the table.`)][1]()}catch(e){console.warn(e),m2(e.message||`That did not work.`)}finally{t(`walk`)}}request(e,t,n){let r=crypto.randomUUID();return new Promise(i=>{let a=e=>{this.waits.delete(r),clearTimeout(o),s.remove(),i({answer:e,rid:r})},o=setTimeout(()=>a(`late`),25e3),s=e2(G(`div.veil`,{},G(`div.panel.slim`,{role:`dialog`},G(`header`,{},G(`h2`,{},`Waiting for ${e.name}…`)),G(`div.body`,{},G(`button.btn`,{onclick:()=>{this.send(`reply`,{to:e.id,rid:r,answer:`cancel`}),a(`cancel`)}},`Cancel`)))));s.querySelector(`button`).focus(),this.waits.set(r,t=>{t.id===e.id&&a([`yes`,`busy`].includes(t.answer)?t.answer:`no`)}),this.send(`ask`,{to:e.id,rid:r,kind:t,...n})}).then(t=>(t.answer!==`yes`&&t.answer!==`cancel`&&m2({busy:`${e.name} is busy right now.`,late:`${e.name} didn’t answer.`}[t.answer]||`${e.name} said no thanks.`),t))}asked(e,t){let n=n=>this.send(`reply`,{to:e.id,rid:t.rid,answer:n});if(this.ctx.mode()!==`walk`||this.ask)return n(`busy`);if(![`duel`,`trade`].includes(t.kind)||typeof t.rid!=`string`)return;uy(`alert`);let r=()=>{clearTimeout(i),this.waits.delete(t.rid),this.ask?.remove(),this.ask=null},i=setTimeout(r,24e3),a=async()=>{if(this.ctx.mode()===`walk`){r(),this.ctx.setMode(`menu`);try{n(`yes`),t.kind===`duel`?await this.ctx.duel({r:e,host:!1,rid:t.rid,ranked:t.ranked===!0}):await this.answer(e,t.trade,t.rid)}catch(e){console.warn(e),m2(e.message||`That did not work.`)}finally{this.ctx.setMode(`walk`)}}};this.waits.set(t.rid,t=>{t.id===e.id&&t.answer===`cancel`&&r()}),this.ask=e2(G(`div.ask`,{role:`alertdialog`},G(`b`,{},t.kind===`duel`?`${e.name} wants a ${t.ranked===!0?`ranked`:`friendly`} battle`:`${e.name} wants to trade Lanternlings`),G(`div.acts`,{},G(`button.btn.gold`,{tabIndex:-1,onclick:a},`Accept`),G(`button.btn`,{tabIndex:-1,onclick:()=>{n(`no`),r()}},`No thanks`))))}async challenge(e,t){let{answer:n,rid:r}=await this.request(e,`duel`,{ranked:t});n===`yes`&&await this.ctx.duel({r:e,host:!0,rid:r,ranked:t})}async report(e,t,n){let r=q.me.rating;await c3.reportDuel(t,e.id,n);let i=null;for(let e=0;e<24&&!((i=await c3.profile(q.me.id))&&i.rating!==r);e++)await o3(e<6?900:2500);if(!i||i.rating===r)return m2(`This battle didn’t change your rating.`);let a=i.rating-r;Object.assign(q.me,i),this.social.boardAt=0,m2(`Your rating is now ${i.rating} (${a>0?`+`:`−`}${Math.abs(a)}).`,4e3)}line(e,t,n){let r=t?[q.me.id,e.id]:[e.id,q.me.id],i=[],a=[],o=new Map,s=null,c=performance.now(),l=c3.join(`duel:${r[0]}:${r[1]}`,{on:(t,r)=>{r?.id===e.id&&r.rid===n&&(c=performance.now(),t===`act`&&Number.isInteger(r.n)&&r.n>=0&&r.n<2e3?(r.n in a||(a[r.n]=r.a),o.get(r.n)?.()):t===`need`&&r.n in i?l.send(`act`,{id:q.me.id,rid:n,n:r.n,a:i[r.n]}):t===`bye`&&(s=!0,o.forEach(e=>e())))}}),u=e=>l.send(`act`,{id:q.me.id,rid:n,n:e,a:i[e]}),d=setInterval(()=>l.send(`beat`,{id:q.me.id,rid:n}),4e3);return{async swap(e,t,r=9e4){i[e]=t,u(e);let d=performance.now()+r;for(;!(e in a);){if(s||performance.now()>d||performance.now()-c>25e3)return null;await Promise.race([new Promise(t=>o.set(e,t)),o3(1500)]),o.delete(e),e in a||(l.send(`need`,{id:q.me.id,rid:n,n:e}),u(e))}return a[e]},async close(){clearInterval(d),await o3(1200),l.send(`bye`,{id:q.me.id,rid:n}),await o3(200),l.leave()}}}card(e,t){let n=B[t.sp],r=Ed(t);return G(`div.info.swap`,{},G(`img`,{src:i2(t),alt:``}),G(`div`,{},G(`small`,{},e),G(`h3`,{},n.name,` `,t2(n.type)),G(`p`,{},`Level ${t.level}. Attack ${r.atk}, defence ${r.def}, speed ${r.spd}.`)))}agree(e,t,n,r){return new Promise(i=>{let a=e=>{o.remove(),i(e)},o=e2(G(`div.veil`,{},G(`div.panel.slim`,{role:`dialog`},G(`header`,{},G(`h2`,{},e)),G(`div.body`,{},t&&this.card(`You give`,t),n&&this.card(`You get`,n),G(`div.acts`,{},G(`button.btn.gold`,{onclick:()=>a(!0)},r),G(`button.btn`,{onclick:()=>a(!1)},`Cancel`))))));o.querySelector(`button`).focus()})}async mine(){if(await h3(this.ctx.save()),q.dirty||q.stale)throw Error(`Your game isn’t saved online yet, so trading has to wait.`)}watch(e,t,n,r){return new Promise(i=>{let a=!1,o=e=>{a||(a=!0,s.remove(),i(e))},s=e2(G(`div.veil`,{},G(`div.panel.slim`,{role:`dialog`},G(`header`,{},G(`h2`,{},`Waiting for ${t}…`)),G(`div.body`,{},G(`button.btn`,{onclick:()=>o(null)},`Cancel trade`)))));s.querySelector(`button`).focus(),(async()=>{for(let t=0;t<r/1.5&&!a;t++){try{let t=await c3.getTrade(e);if(n.includes(t?.status))return o(t)}catch{}await o3(1500)}o(null)})()})}valid(e){return e&&mf([e])&&Number.isInteger(e.level)&&e.level>0&&e.level<=50&&Number.isFinite(e.xp)&&Number.isFinite(e.hp)}async settle(e,t){if((await c3.getTrade(e))?.status!==`done`)return!1;let n=await c3.loadSave(q.me.id);return q.rev=n.rev,this.ctx.reload(n.data,t.sp),y3(),uy(`caught`),await p2(null,`${B[t.sp].name} joined you! Be good to each other.`),!0}async offer(e){let t=[...this.ctx.save().party,...this.ctx.save().box],n=await t4(`Offer ${e.name}…`,t);if(n<0)return;await this.mine(),q.hold=!0;let r=null,i=!1;try{r=await c3.openTrade(e.id,t[n].uid);let{answer:a}=await this.request(e,`trade`,{trade:r.id});if(a!==`yes`)return;let o=await this.watch(r.id,e.name,[`answered`,`cancelled`],120);if(o?.status!==`answered`||!this.valid(o.to_creature)){m2(`No trade this time.`);return}if(!await this.agree(`Trade with ${e.name}?`,o.from_creature,o.to_creature,`Trade`))return;await c3.confirmTrade(r.id),i=await this.settle(r.id,o.to_creature)}finally{r&&!i&&await c3.cancelTrade(r.id).catch(()=>{}),q.hold=!1}}async answer(e,t){if(typeof t!=`string`)return;await this.mine(),q.hold=!0;let n=!1;try{let r=await c3.getTrade(t);if(r?.from_user!==e.id||r.status!==`open`||!this.valid(r.from_creature))throw Error(`That trade is no longer open.`);if(!await this.agree(`${e.name} offers`,null,r.from_creature,`Choose what to give`))return;let i=[...this.ctx.save().party,...this.ctx.save().box],a=await t4(`Give ${e.name}…`,i);if(a<0||!await this.agree(`Send this offer?`,i[a],r.from_creature,`Offer`))return;await c3.answerTrade(t,i[a].uid),(await this.watch(t,e.name,[`done`,`cancelled`],120))?.status!==`done`&&await c3.cancelTrade(t).catch(()=>{}),(n=await this.settle(t,r.from_creature))||m2(`No trade this time.`)}finally{n||await c3.cancelTrade(t).catch(()=>{}),q.hold=!1}}panel(e,t){if(this.social.redraw=e,!q.me)return{detail:[G(`div.title`,{},G(`h2`,{},`Play together`))],list:[G(`p`,{},`Log in to keep your game safe online, meet other players in the valley, battle them and trade Lanternlings.`),G(`p`,{},`Your game is saved as you play. You can log in from the title screen.`),G(`div.acts`,{},G(`button.btn.gold`,{onclick:()=>{this.ctx.persist(),location.reload()}},`Go to the title screen`))]};let n=this.ctx.save().duels||{won:0,lost:0},r=[...this.others.values()],i=q.me;return{detail:[G(`div.title`,{},G(`h2`,{},i.name),i.rating&&G(`span.lv`,{},`Rating ${i.rating}`)),G(`p`,{},i.rating?`Ranked: ${i.wins} won, ${i.losses} lost. `:``,`Friendly: ${n.won} won, ${n.lost} lost.`),G(`p.small`,{},{saved:`Your game is saved online.`,offline:`Can’t reach the online service. Your game is safe on this device.`,stale:`Newer progress was found elsewhere.`}[q.state]),((e,t)=>G(`div.coats`,{role:`group`,ariaLabel:`Coat colour`},Er.map((n,r)=>G(`button`,{type:`button`,style:`--c:${n}`,ariaLabel:fi[r],ariaPressed:String(r===e),onclick:e=>{uy(`click`),e.currentTarget.parentNode.querySelectorAll(`button`).forEach((e,t)=>e.setAttribute(`aria-pressed`,String(r===t))),t(r)}}))))(yi(this.ctx.save().look,i.look).coat,async t=>{try{await c3.setLook(i.id,t),i.look=t,this.ctx.coat(t),this.retell(),e()}catch(t){m2(t.message),e()}}),G(`div.acts`,{},G(`button.btn`,{onclick:()=>p3(this.ctx.save())},`Log out`))],list:[...this.social.panel(t),G(`h3`,{},this.on?r.length?`Here with you`:this.social.count?`Nobody else is here, but ${this.social.count} ${this.social.count>1?`players are`:`player is`} in the valley`:`Nobody else is here right now`:`Connecting…`),r.length?G(`div.rows`,{},r.map(e=>G(`div.line`,{},e.clothes&&G(`img`,{src:cm(e.clothes,`head`),alt:``}),G(`span`,{},e.name,G(`small`,{},e.sp?`Walking with ${B[e.sp].name}`:`Walking alone`))))):G(`p`,{},`Players in the same area can see each other. Walk up to someone to wave, battle or trade.`)]}}},i6=e=>new P(e),a6=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),o6=(e,t,n)=>{let r=a6((n-e)/(t-e));return r*r*(3-2*r)},s6=97,c6=()=>(s6=s6*16807%0x7fffffff)/0x7fffffff,l6=e=>e[Math.floor(c6()*e.length)],u6=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)};function d6(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a);return(u6(n,r)*(1-o)+u6(n+1,r)*o)*(1-s)+(u6(n,r+1)*(1-o)+u6(n+1,r+1)*o)*s}var f6=-6.75,p6={x:1.2,z:-35},m6={x:-2.9,z:-39.6},h6=i6(`#35608c`),g6=new z(-.27,.125,-.95).normalize(),_6={name:`Opening`,leaf:`#2f6f5c`,leaf2:`#4f8a55`,ground:`#47784c`,rock:`#7d8496`},v6=e=>e>-2?.6:.6+Math.sin((-e-2)/11)*3.1*o6(-2,-12,e)*o6(-37,-27,e);function y6(e,t){let n=Math.abs(e-v6(t)),r=o6(-24,-31,t),i=5+r*8,a=-6*o6(-3,-31,t)+o6(i,i+22,n)*(7.5+d6(e*.09,t*.09)*6)*o6(-61,-39,t);return(a+=(d6(e*.35+9,t*.35)-.5)*.45*o6(2.2,5,n)*(1-r*.7))-o6(-41,-53,t)*2.6}var b6=`
  uniform vec3 uTop, uMid, uLow, uWarm, uMoon; uniform float uT;
  float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float n1(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h1(i), h1(i + vec2(1., 0.)), f.x), mix(h1(i + vec2(0., 1.)), h1(i + 1.), f.x), f.y); }
  vec3 heaven(vec3 n, float soft){
    float y = max(n.y, 0.), m = dot(n, uMoon); vec3 c = mix(uLow, uMid, smoothstep(0., .2, y)); c = mix(c, uTop, smoothstep(.14, .62, y));
    float w = smoothstep(.75, 1., dot(normalize(n.xz), normalize(vec2(.16, -1.)))); c = mix(c, uWarm, w * smoothstep(.17, .0, y) * .62);
    c += vec3(.5, .66, .95) * (pow(max(m, 0.), 90.) * .32 + pow(max(m, 0.), 900.) * .5);
    float k = n1(vec2(atan(n.x, -n.z) * 5. + uT * .006, y * 26.)) * .6 + n1(vec2(atan(n.x, -n.z) * 13. - uT * .009, y * 60.)) * .4; c = mix(c, c * 1.35 + vec3(.012, .02, .034), smoothstep(.52, .8, k) * smoothstep(.02, .1, y) * smoothstep(.5, .16, y) * (1. - soft));
    return c;
  }`;function x6(e,t,n,r,i,a,o){let s=[],c=e=>{let a=e/170*r+i;return t+n*(d6(a,i)*.62+d6(a*2.7,i+5)*.28+d6(a*8,i+9)*.1)};for(let e=0;e<170;e++){let t=(e/170-.5)*640,n=((e+1)/170-.5)*640,r=c(e),i=c(e+1);s.push(t,-7.75,0,n,-7.75,0,n,i,0,t,-7.75,0,n,i,0,t,r,0)}let l=new yt;l.setAttribute(`position`,new _t(s,3));let u=new L(l,new M({side:2,uniforms:{a:{value:i6(a)},b:{value:i6(o)},h:{value:new _n(f6,t+n*.7)}},vertexShader:`varying float y; void main(){ y = position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying float y; uniform vec3 a, b; uniform vec2 h; void main(){ gl_FragColor = vec4(mix(b, a, smoothstep(h.x, h.y, y)), 1.);
#include <colorspace_fragment>
}`}));return u.position.z=e,u}var S6=`tree_pineTallA tree_pineTallB tree_pineRoundA tree_pineRoundC tree_pineDefaultA tree_oak plant_bush plant_bushLarge rock_largeA rock_largeC stump_round log log_stack mushroom_redGroup mushroom_tanTall campfire_stones campfire_logs tent_detailedOpen tent_smallOpen pot_large canoe grass grass_large flower_purpleA flower_redA flower_yellowA`.split(` `),C6=[[.2,-.62],[.36,-.58],[.47,-.42],[.53,-.18],[.545,0],[.53,.18],[.47,.42],[.36,.58],[.2,.62]].map(([e,t])=>new _n(e,t)),w6=`LANTERNLINGS`,T6=(e=0,t=0,n=0)=>new z(e,t,n),E6=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),eb=e=>(e=E6(e))*e*(3-2*e),tb=e=>(e=E6(e))<.5?4*e**3:1-(-2*e+2)**3/2,nb=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n,rb=matchMedia(`(prefers-reduced-motion: reduce)`),ib=`lanternlings-opening`,ab=`"Caprasimo", "Fredoka", serif`,ob=4.4,sb={x:2.5,z:3.4},cb=[T6(-2.3,0,-1.2),T6(2.7,0,1.3)],lb=T6();T6();var ub=T6(),db=new En,fb=new En,pb=new P(`#ffc24d`),mb=new P(`#141a38`),hb=new P,gb=[`foxglow`,`carrabun`,`wispook`,`shibble`,`moonmane`],_b=class{constructor({on:e,coat:t=0,style:n=``}){this.on=e,this.style=n,this.calm=rb.matches,this.state=`dark`,this.t=0,this.jobs=[],this.shot={p:T6(),l:T6()},this.side=0,this.create=!1,this.coat=t,this.lamp=0,this.glowK=0,this.boardK=0,this.mouse=T6(),this.eased=T6(),this.alive=!0,this.guide=[],this.scene=new pe,this.scene.fog=new se(h6.clone(),24,210),this.cam=new fr(42,1,.1,700);let r=this.sun=new rt(`#a9c4ff`,2),i=this.hemi=new et(`#5f86d8`,`#1d2b3c`,1.1);this.scene.add(r,r.target,i),this.air=new pp(this.scene,{sun:r,hemi:i}),this.air.time=.95,this.air.cloud.visible=!1;for(let e of this.scene.children)e.geometry?.type===`SphereGeometry`&&(e.visible=!1);this.look={bloom:1.05,saturation:1.1,contrast:.2,vignette:.34,tilt:0,haze:0,flare:0,tint:new P(1,1,1),shadow:new P(0,.004,.022),flareColor:new P(`#ffb35c`)},this.set=function(e){let t=e=>({value:e}),n={uTop:t(i6(`#0a1538`)),uMid:t(i6(`#1d3f74`)),uLow:t(h6.clone()),uWarm:t(i6(`#e0a184`)),uMoon:t(g6),uT:S},r=t(new ni(m6.x,0,m6.z,0));e.add(function(e){let t=new M({side:1,depthWrite:!1,fog:!1,uniforms:e,vertexShader:`varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_Position = p.xyww; }`,fragmentShader:`varying vec3 d; ${b6}
      void main(){ vec3 n = normalize(d), c = heaven(n, 0.); float m = dot(n, uMoon);
        vec2 g = vec2(atan(n.x, -n.z), asin(n.y)) * 34., f = fract(g) - .5, id = floor(g); float s = h1(id); vec2 o = vec2(h1(id + 3.), h1(id + 7.)) * .6 - .3;
        c += step(.8, s) * smoothstep(.075 + .05 * step(.97, s), 0., length(f - o)) * (.55 + .45 * sin(uT * (.6 + s * 1.7) + s * 400.)) * smoothstep(.03, .22, n.y) * vec3(.85, .92, 1.);
        float disc = smoothstep(.99905, .99925, m), sea = n1(n.xy * 90.) * .5 + n1(n.xy * 210.) * .3; c = mix(c, vec3(.97, .93, .8) * (.78 + .3 * (1. - sea)), disc);
        gl_FragColor = vec4(c, 1. + disc * .22);
        #include <colorspace_fragment>
      }`}),n=new L(new le(10,32,20),t);return n.frustumCulled=!1,n.renderOrder=5,n}(n),function(e,t){let n=new M({uniforms:{...e,uFire:t},vertexShader:`varying vec3 w; void main(){ vec4 p = modelMatrix * vec4(position, 1.); w = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }`,fragmentShader:`varying vec3 w; uniform vec4 uFire; ${b6}
      void main(){ vec3 v = w - cameraPosition; float dist = length(v); v /= dist; vec2 q = w.xz * vec2(.32, 1.05); float t = uT * .55;
        float calm = clamp(26. / dist, .1, 1.); vec2 r = vec2(n1(q + t) - n1(q * 1.7 - t), n1(q.yx * 1.2 - t * .8) - .5) * .11 * calm; vec3 n = normalize(vec3(r.x, 1., r.y)), f = reflect(v, n); f.y = abs(f.y);
        float fres = .3 + .7 * pow(1. - max(dot(-v, n), 0.), 3.); vec3 c = mix(vec3(.008, .03, .055), heaven(normalize(f), 1.), fres * .82);
        float a = abs(atan(v.x, -v.z) - atan(uMoon.x, -uMoon.z)); float g = n1(vec2(w.x * 1.1, w.z * 2.6 + uT * .9)) * n1(vec2(w.x * 2.3 - uT * .5, w.z * 1.4)); c += vec3(.86, .86, .78) * smoothstep(.09, .0, a) * smoothstep(.3, .62, g) * .95;
        float fx = abs(w.x - uFire.x) - .3; c += vec3(1., .42, .1) * uFire.w * smoothstep(2.4, 0., fx + (n1(vec2(w.z * 2., uT)) - .5) * 1.6) * smoothstep(-66., -46., w.z) * smoothstep(.32, .6, g + .22) * .5;
        gl_FragColor = vec4(mix(c, uLow, smoothstep(90., 260., dist) * .5), 1.);
        #include <colorspace_fragment>
      }`}),r=new L(new cr(520,150).rotateX(-Math.PI/2),n);return r.position.set(0,f6,-118),r}(n,r),x6(-262,6,27,9,3.3,`#3a6590`,`#4d7ea6`),function(e,t,n,r){let i=[],a=(e,t)=>{let i=e/40*6.2832,a=t/15,o=r*a**1.16,s=d6(Math.cos(i)*2.4+7,Math.sin(i)*2.4+a*3)-.5,c=Math.abs(d6(Math.cos(i)*5+2,Math.sin(i)*5)-.5)*2;return new z(Math.cos(i)*o*(1+s*.5*Math.min(1,a*3)),n*(1-a)**1.32+(a>0&&a<1?(s*.13+c*.09)*n*Math.sin(a*3.14):0),Math.sin(i)*o*.8)};for(let e=0;e<15;e++)for(let t=0;t<40;t++){let n=a(t,e),r=a(t+1,e),o=a(t,e+1),s=a(t+1,e+1);i.push(n,o,r,r,o,s)}let o=[],s=[],c=new z,l=new z,u=new z(-.72,.5,.35).normalize(),d=i6(`#1d3553`),f=i6(`#a9c4e6`),p=i6(`#3b587f`),m=i6(`#3f6a92`),h=i6(`#fff`);for(let e=0;e<i.length;e+=3){let[t,r,a]=[i[e],i[e+1],i[e+2]],g=c.subVectors(r,t).cross(l.subVectors(a,t)).normalize(),_=a6(g.dot(u)*.75+.32),v=(t.y+r.y+a.y)/3/n,y=o6(.3,.48,v+(d6(t.x*.3,t.z*.3)-.5)*.28)*o6(.1,.45,g.y);h.copy(d).multiplyScalar(.65+_*.9).lerp(p.clone().lerp(f,_),y).lerp(m,o6(.42,0,v)*.92);for(let e of[t,r,a])o.push(e.x,e.y,e.z),s.push(h.r,h.g,h.b)}let g=new yt;g.setAttribute(`position`,new _t(o,3)),g.setAttribute(`color`,new _t(s,3));let _=new L(g,new Ci({vertexColors:!0,fog:!1})),v=new bt;v.add(_);let b=y(`#2b2f55`);return b.traverse(e=>{e.isMesh&&(e.material.fog=!1,e!==b.glass&&(e.material=new Ci({color:`#141d3a`,fog:!1})))}),b.scale.setScalar(15),b.position.y=47.4,v.add(b),v.great=b,v.position.set(e,-7.75,t),v}(30,-205,46,74),x6(-168,-3,17,13,8.1,`#234a6d`,`#457399`),x6(-128,-6,11,17,1.7,`#15334f`,`#386487`),function(){let e=new cr(110,92,120,110).rotateX(-Math.PI/2).translate(0,0,-22),t=e.attributes.position,n=new Float32Array(t.count*3),r=i6(`#4f8551`),i=i6(`#2f6048`),a=i6(`#b39468`),o=i6(`#a8946f`),s=i6(`#fff`);for(let e=0;e<t.count;e++){let c=t.getX(e),l=t.getZ(e),u=Math.abs(c-v6(l)),d=1.35+d6(c*.8,l*.8)*.9;t.setY(e,y6(c,l)),s.copy(r).lerp(i,d6(c*.13,l*.13+4)*.9),s.lerp(a,Math.max((1-o6(d,d+.9,u))*o6(-40,-33,l),.85*(1-o6(4,7.2,Math.hypot(c+.8,(l+36.6)*1.1)+d6(c,l))))).lerp(o,o6(-42,-45.5,l)),n.set([s.r,s.g,s.b],e*3)}e.setAttribute(`color`,new Ti(n,3)),e.computeVertexNormals();let c=new L(e,new ia({vertexColors:!0}));return c.receiveShadow=!0,c}());let i=function(e){let t=new ra,n=(e,n,r,i,a=c6()*6,o=``)=>t.add(e,_6,n,r,i,a,o,y6(n,r)-.03),r=[`tree_pineTallA`,`tree_pineTallB`,`tree_pineRoundA`,`tree_pineRoundC`,`tree_pineDefaultA`];for(let e=0,t=0;t<290&&e<2600;e++){let e=7-c6()*56,i=(c6()-.5)*96,a=Math.abs(i-v6(e));a<(e<-26?11.5:4.4)||e>1&&a<9.5||e<-43&&a<26||(n(l6(r),i,e,(a<9?3.2:4)*(.85+c6()*.7)),t++)}for(let[e,t,r,i,a]of[[`tree_oak`,-9.2,.6,5.4,1],[`tree_oak`,10.4,.2,5.8,2.2],[`tree_pineTallA`,-3.6,-13,5.2,0],[`tree_pineTallB`,7.2,-14.5,5.6,1],[`plant_bushLarge`,-5.6,4.6,2.6,0],[`plant_bushLarge`,6.4,5.2,2.4,1],[`plant_bush`,7.4,6.4,2.2,2],[`rock_largeA`,5.3,2.4,1.9,.6],[`stump_round`,-3.4,2.4,2.1,0],[`log`,-4.4,-4.4,2.6,1.1],[`mushroom_redGroup`,4.6,3.9,2.1,0],[`mushroom_tanTall`,-4.1,5.4,2,1],[`mushroom_redGroup`,-2.8,-15,2.2,0],[`campfire_stones`,m6.x,m6.z,2.4,0],[`campfire_logs`,m6.x,m6.z,2.6,0],[`tent_detailedOpen`,m6.x-4.6,m6.z-.6,3.6,1.05],[`log`,m6.x+.4,m6.z-2.3,2.4,1.5],[`log_stack`,m6.x-2.6,m6.z+3.6,2.2,.8],[`pot_large`,m6.x-2.3,m6.z+.9,1.5,0],[`canoe`,4.6,-45.3,2.5,.5],[`tent_smallOpen`,9.6,-31.5,3.4,-1.9],[`stump_round`,7.2,-33.4,1.9,0],[`rock_largeC`,9,-40,2.3,1]])n(e,t,r,i,a);for(let e=0;e<1500;e++){let e=9.5-c6()*52,t=v6(e)+(c6()<.5?-1:1)*(1.9+c6()**1.5*(e<-28?13:10));if(e<-42||e>2&&e<8&&t>.4&&t<3.9||Math.hypot(t+.8,e+36.6)<6.4)continue;let r=c6();n(r<.8||e>5?`grass_large`:r<.9?`grass`:l6([`flower_purpleA`,`flower_yellowA`,`flower_redA`]),t,e,1.5+c6()*1.1,c6()*6,r<.8?`tall`:``)}return t.build(e),new vm(e,t.lists,{n:50,near:32,floor:y6})}(e),a=function(){let e=[];for(let t=-5,n=0;t>-25;t-=3.7,n++){let r=v6(t)+(n%2?1.95:-1.95);e.push([r,y6(r,t),t])}let t=e.length,n=new ta(new ur(.05,.075,1.5,6).translate(0,.75,0),new ia({color:`#6f4a36`}),t),r=new ta(new v(.25,.18,8).translate(0,1.95,0),new ia({color:`#3b3350`}),t),i=new ur(.17,.14,.34,8).translate(0,1.68,0),a=new Float32Array(t),o=new vn(a,1);i.setAttribute(`lit`,o);let s=new ta(i,new M({vertexShader:`attribute float lit; varying float k; void main(){ k = lit; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }`,fragmentShader:`varying float k; void main(){ gl_FragColor = vec4(mix(vec3(.02, .03, .07), vec3(1., .56, .16), k), 1. + k * .9);
#include <colorspace_fragment>
}`}),t),c=new cr(5.4,5.4).rotateX(-Math.PI/2);c.setAttribute(`lit`,o);let l=new ta(c,new M({transparent:!0,depthWrite:!1,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-40,blending:2,vertexShader:`attribute float lit; varying vec2 v; varying float k; void main(){ v = uv * 2. - 1.; k = lit; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 v; varying float k; void main(){ float a = max(0., 1. - length(v)); gl_FragColor = vec4(1., .44, .12, a * a * .34 * k);
#include <colorspace_fragment>
}`}),t),u=new En;e.forEach(([e,t,i],a)=>{u.makeTranslation(e,t,i),n.setMatrixAt(a,u),r.setMatrixAt(a,u),s.setMatrixAt(a,u);let o=(y6(e,i-1)-y6(e,i+1))/2;u.makeRotationX(Math.atan(o)).setPosition(e,t+.12,i),l.setMatrixAt(a,u)}),n.castShadow=!0;let d=new bt;return d.add(n,r,s,l),d.children.forEach(e=>{e.frustumCulled=!1}),d.at=e,d.set=(e,t)=>{a[e]=t,o.needsUpdate=!0},d}(),o=e.children.find(e=>e.great).great;return e.add(a,function(e){let t=new bt,n=new cr(1,1);return[[-20,-3.4,60,6,.16],[-45.5,-5.2,120,7,.34],[-72,-4.6,200,9,.4],[-124,-2.5,360,15,.6]].forEach(([r,i,a,o,s],c)=>{let l=new L(n,new M({transparent:!0,depthWrite:!1,uniforms:{...e,a:{value:s},s:{value:c*7.3},c:{value:i6(c<2?`#56809f`:`#5f8fb4`)}},vertexShader:`varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 v; uniform float a, s; uniform vec3 c; ${b6} void main(){ float n = n1(vec2(v.x * 9. + uT * .035 + s, v.y * 2.4 - uT * .012)) * .6 + n1(vec2(v.x * 22. - uT * .03, v.y * 5. + s)) * .4; float e = smoothstep(0., .32, v.y) * smoothstep(1., .4, v.y) * smoothstep(0., .16, v.x) * smoothstep(1., .84, v.x); gl_FragColor = vec4(c, e * a * smoothstep(.22, .75, n));
#include <colorspace_fragment>
}`}));l.scale.set(a,o,1),l.position.set(0,i,r),l.renderOrder=10-c,t.add(l)}),t}(n)),{posts:a,fire:r.value,great:o,leaves:i}}(this.scene),this.warm=new fe(`#ff9444`,0,17,1.25),this.scene.add(this.warm),this.fire=this.air.addFire(m6.x,y6(m6.x,m6.z)+.12,m6.z,{flame:.85,power:1.5,range:13}),this.word=function(e){let t=new bt,n=new ar(C6,28,-Math.PI,Math.PI*2),r=new ia({color:`#4a3348`}),i=new ur(.21,.25,.1,12),a=new ur(.012,.012,1,5).translate(0,.5,0),o=new ur(.03,.065,.3,7);return t.list=[...w6].map((s,c)=>{let l=new bt,u=new bt,d={map:{value:function(e,t){let n=document.createElement(`canvas`);n.width=n.height=256;let r=n.getContext(`2d`);r.fillStyle=`#000`,r.fillRect(0,0,256,256),r.fillStyle=`#fff`,r.textAlign=`center`,r.font=`400 236px ${t}`;let i=r.measureText(e),a=i.actualBoundingBoxAscent+i.actualBoundingBoxDescent,o=i.actualBoundingBoxLeft+i.actualBoundingBoxRight,s=Math.min(1.25,190/a,206/o);r.translate(128,128),r.scale(s,s),r.fillText(e,(i.actualBoundingBoxLeft-i.actualBoundingBoxRight)/2,(i.actualBoundingBoxAscent-i.actualBoundingBoxDescent)/2);let c=new aa(n);return c.anisotropy=8,c}(s,e)},lit:{value:0},tone:{value:c*.37%1},uT:S},f=new L(n,new M({uniforms:d,vertexShader:`varying vec2 v; varying vec3 n, e; void main(){ v = uv; vec4 p = modelViewMatrix * vec4(position, 1.); n = normalMatrix * normal; e = -p.xyz; gl_Position = projectionMatrix * p; }`,fragmentShader:`varying vec2 v; varying vec3 n, e; uniform sampler2D map; uniform float lit, tone, uT; void main(){ float f = clamp(dot(normalize(n), normalize(e)), 0., 1.), ink = texture2D(map, vec2((v.x - .5) * 2.95 + .5, (v.y - .5) * 1.12 + .5)).r * step(abs(v.x - .5), .17); ink = smoothstep(.3, .62, ink);
        float rib = smoothstep(.1, .5, abs(fract(v.y * 9.) - .5)) * .13, flick = 1. + .035 * sin(uT * 7. + tone * 40.) * sin(uT * 3.1 + tone * 9.); float core = smoothstep(.95, .1, length(vec2((v.x - .5) * 4.2, (v.y - .4) * 1.7)));
        vec3 hot = mix(vec3(.92, .2, .03), mix(vec3(1., .47, .1), vec3(1., .74, .33), core), f) * (1. - rib) * flick; hot = mix(hot, hot * vec3(1., .86, .82), tone * .5); vec3 cold = vec3(.10, .135, .215) * (.35 + .75 * f) * (1. - rib);
        vec3 c = mix(mix(cold, vec3(.012, .016, .04), ink), mix(hot, vec3(.11, .018, .012), ink * .97), lit); gl_FragColor = vec4(c, 1. + lit * (1. - ink) * .3 * f);
        #include <colorspace_fragment>
      }`})),p=new L(i,r),m=new L(i,r),h=new L(o,new ia({color:`#b8443a`}));p.position.y=.66,m.position.y=-.66,m.rotation.x=Math.PI,h.position.y=-.86,u.add(f,p,m,h),l.add(u);let g=new L(a,r);return l.add(g),t.add(l),{hang:l,hold:u,line:g,lit:d.lit,a:0,v:0,b:0,w:0,drop:.5,tex:d.map.value}}),t.rope=new L(new yt,r),t.add(t.rope),t.fit=(e,n,r,i)=>{let a=n<1.15,o=e*n*2,s=Math.min(1.42,o*(a?.9:.8)/(a?7:12)),c=s/1.17,l=a?[[0,7],[7,5]]:[[0,12]],u=[];l.forEach(([n,l],d)=>{let f=i+e*(a?.8:.94)-d*c*2.02,p=o*.62+2,m=a?.25:.75,h=e=>f-m*(1-(e/p)**2)+(a?0:.2);u.push(new D(new st(Array.from({length:13},(e,t)=>{let n=(t/6-1)*p;return new z(n,h(n),r)})),48,.022,5));for(let e=0;e<l;e++){let i=t.list[n+e],a=(e-(l-1)/2)*s;i.hang.position.set(a,h(a),r),i.drop=c*(.16+(n+e)%3*.07),i.line.scale.y=i.drop,i.line.position.y=-i.drop,i.hold.position.y=-i.drop-c*.7,i.hold.scale.setScalar(c),i.size=c}}),t.rope.geometry.dispose();let d=u.map(e=>e.toNonIndexed()),f=d.reduce((e,t)=>e+t.attributes.position.count,0),p=new yt;for(let e of[`position`,`normal`]){let t=new Float32Array(f*3),n=0;for(let r of d)t.set(r.attributes[e].array,n),n+=r.attributes[e].array.length;p.setAttribute(e,new Ti(t,3))}[...u,...d].forEach(e=>e.dispose()),t.rope.geometry=p},t}(ab),this.scene.add(this.word),this.board=function(){let e=new bt,t=new ia({color:`#8a5c3c`}),n=new ia({color:`#5f3f2e`}),r=new ia({color:`#3d5a63`}),i=new tn(1,1,1),a=(t,n=!0)=>{let r=new L(i,t);return r.castShadow=r.receiveShadow=n,e.add(r),r},o=a(t),s=[a(n),a(n)],c=[a(n),a(n)],l=[a(r),a(r)],u=[1,-1].map(()=>{let t=new L(new cr(1,1),new Ci({color:`#f3dfb4`}));return e.add(t),t}),d=[-1,1].map(()=>{let t=y(`#ffb547`);return e.add(t),t});return e.lamps=d,e.fit=(e,t,n)=>{let r=e+.26,i=t+.26;o.scale.set(r,i,.1),u.forEach((n,r)=>{n.scale.set(e,t,1),n.position.z=(r?-1:1)*.062,n.rotation.y=r?Math.PI:0}),s.forEach((e,t)=>{let a=(t?1:-1)*(r/2+.07);e.scale.set(.16,i/2+.3+n,.18),e.position.set(a,(i/2+.3-n)/2,0)}),c.forEach((e,t)=>{e.scale.set(r+.1,.09,.19),e.position.set(0,(t?-1:1)*i/2,0)}),l.forEach((e,t)=>{e.scale.set(r+.75,.07,.62),e.position.set(0,i/2+.36,(t?-1:1)*.24),e.rotation.x=(t?-1:1)*.56}),d.forEach((e,t)=>{e.scale.setScalar(.95),e.position.set((t?1:-1)*(r/2+.33),i/2-.16,0)})},e}(),this.board.position.set(p6.x,0,p6.z),this.board.lamps.forEach(e=>yf(e)),this.scene.add(this.board),this.hero=null,this.wear(t),this.hero.root.position.set(sb.x,0,sb.z),this.hero.root.rotation.y=-.35,this.beasts={};let a=(e,t,n,r,i,a)=>{let o=new sn(e,t);return o.root.position.set(a?.[0]??n,y6(n,r),a?.[1]??r),o.root.rotation.y=i,this.scene.add(o.root),this.beasts[e]={c:o,id:e,size:t,face:i,goal:T6(n,0,r),hop:0}};a(`foxglow`,.95,3.75,2.5,2.6,[7.8,2]),a(`carrabun`,.62,1.25,1.7,2.4,[-6.5,-1]),a(`wispook`,.9,-4.6,-5.2,.7,[-9.5,-7]),a(`shibble`,.85,m6.x+1.7,m6.z+.9,-.9),a(`moonmane`,1.9,8.2,-45,-2.2),this.dom(),this.resize(),this.aim(`dark`),this.onKey=e=>this.key(e),this.onMove=e=>{this.mouse.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2,0),this.near=e.target===this.el||this.el.contains(e.target)&&!e.target.closest(`button, .sheet`)},addEventListener(`keydown`,this.onKey,!0),addEventListener(`pointermove`,this.onMove),this.el.addEventListener(`pointerdown`,e=>this.press(e))}tween(e,t){return new Promise(n=>this.jobs.push({t:0,sec:e,fn:t,done:n}))}after(e){return this.tween(e,()=>{})}wear(e){this.wardrobe??=new Map;let t=this.hero,n=`${e} ${this.style}`;this.wardrobe.has(n)||this.wardrobe.set(n,new Tn(Si(wi({...yi(this.style),coat:Er[e]?e:0})),!0,`hero`));let r=this.wardrobe.get(n);this.coat=e,r!==t&&(t&&(r.root.position.copy(t.root.position),r.root.rotation.y=t.root.rotation.y,r.speed=t.speed,t.root.removeFromParent()),this.hero=r,this.scene.add(r.root),yf(r.lantern),this.tintLamp())}become(e){let t=yi(this.style,this.coat);t.sex!==e&&((this.looks??={})[t.sex]=this.style,this.style=this.looks[e]??wi(bn(t,e)),this.picked=!0,this.wear(this.coat))}meet(e,t=``){let n=this.wardrobe;this.wardrobe=new Map,this.style=t,this.looks={},this.picked=!1,this.wear(e);for(let e of n.values())e.dispose();this.drawMenu()}tintLamp(){this.hero.lantern.glass.material.color.copy(mb).lerp(pb,this.lamp)}dom(){this.menu=G(`nav.o-menu`,{ariaLabel:`Main menu`}),this.sheet=G(`section.sheet`),this.plane=G(`div.o-plane`,{},this.sheet),this.space=G(`div.o-space`,{inert:!0},this.plane),this.cover=G(`div.o-cover`,{},G(`p`,{},`Waking the Lanternlings…`),G(`div.bar`,{},G(`i`))),this.line=G(`p.o-line`,{role:`status`}),this.sound=G(`button.o-sound`,{onclick:()=>{fv(),pv(!nv),this.drawSound(),nv||uy(`click`)}}),this.credit=G(`p.o-credit`,{},Ey(),G(`span.o-thanks`,{},`Scenery by Kenney, people by Kay Lousberg (CC0)`)),this.el=e2(G(`div.opening`,{},G(`h1.o-name`,{},`Lanternlings`),this.menu,this.credit,this.space,this.line,this.sound,this.cover)),this.drawSound(),this.fitting=new ResizeObserver(()=>this.fitBoard()),this.fitting.observe(this.sheet)}drawSound(){this.sound.textContent=nv?`Sound off`:`Sound on`,this.sound.setAttribute(`aria-pressed`,String(!nv))}drawMenu(){if(this.state!==`title`)return;let e=this.on.menu(),t=e.filter(e=>!e.small),n=e.filter(e=>e.small),r=this.menu.contains(document.activeElement),i=e=>G(`button.o-item${e.main?`.main`:``}${e.small?`.small`:``}`,{onclick:()=>{this.state===`title`&&(fv(),uy(`click`),e.run())}},e.label);this.menu.replaceChildren(...[e.hello&&G(`p`,{},e.hello),...t.map(i),n.length&&G(`div.o-less`,{},n.map(i))].filter(Boolean)),this.menu.classList.add(`on`),this.credit.classList.add(`on`),(r||!document.querySelector(`.veil`))&&this.menu.querySelector(`button`)?.focus({preventScroll:!0,focusVisible:r})}hideMenu(){this.menu.classList.remove(`on`),this.credit.classList.remove(`on`),this.menu.inert=!0}say(e){this.line.textContent=e||this.line.textContent,this.line.classList.toggle(`on`,!!e)}write(e,t={}){this.create=e;let n=(e,t,n)=>G(`label.o-field`,{},G(`span`,{},e),G(`input`,{required:!0,...t}),n&&G(`small`,{},n)),r=e?`Create account`:`Log in`,i=G(`p.o-err`,{role:`alert`}),a=G(`button.o-go`,{type:`submit`},r),o=n(`Password`,{name:`password`,type:`password`,minLength:e?8:1,autocomplete:e?`new-password`:`current-password`},e&&`At least 8 characters.`),s=G(`button.o-eye`,{type:`button`,onclick:()=>{let e=o.querySelector(`input`),t=e.type===`password`;e.type=t?`text`:`password`,s.textContent=t?`Hide`:`Show`,s.ariaLabel=t?`Hide password`:`Show password`},ariaLabel:`Show password`},`Show`),c=yi(this.style),l=oa(c)?pn[c.suit].id:`default`,u=G(`div.o-people`,{role:`group`,ariaLabel:`Your character`},[`Male`,`Female`].map((e,t)=>G(`button`,{type:`button`,ariaPressed:String(t===c.sex),onclick:e=>{uy(`cloth`);for(let t of e.currentTarget.parentNode.children)t.setAttribute(`aria-pressed`,String(t===e.currentTarget));this.become(t),this.hero.emote(`cheer`)}},G(`img`,{src:`assets/people/own/${t?`f-`:``}${l}.webp`,alt:``}),G(`b`,{},e)))),d=G(`form`,{noValidate:!1,onsubmit:async t=>{if(t.preventDefault(),this.state!==`form`)return;let n=Object.fromEntries(new FormData(d));this.state=`busy`,a.disabled=!0,a.classList.add(`busy`),a.textContent=e?`Creating your account…`:`Logging in…`,i.textContent=``;try{await this.on.submit(e,{...n,look:this.coat,style:this.picked?this.style:``})}catch(e){if(!this.alive)return;if(this.state===`busy`&&(this.state=`form`),a.disabled=!1,a.classList.remove(`busy`),a.textContent=r,e.code===`confirm`){await this.flip(!1,{email:n.email,note:e.message});return}i.textContent=e instanceof TypeError?`Could not reach the online service. Check your connection.`:e.message,uy(`weak`),this.calm||this.sheet.animate([{rotate:`0deg`},{rotate:`-1deg`},{rotate:`.8deg`},{rotate:`0deg`}],{duration:320,easing:`ease-out`})}}},G(`h2`,{},e?`Join the valley`:`Welcome back`),G(`p.o-sub`,{},t.note||(e?`Your Lanternlings and flames are saved online, and you can meet other players.`:`Your Lanternlings have kept the fire going.`)),e&&n(`Player name`,{name:`name`,minLength:3,maxLength:14,pattern:`[A-Za-z0-9_]{3,14}`,autocomplete:`nickname`,title:`3 to 14 letters, numbers or underscores`},`Other players see this, so don’t use your real name. 3 to 14 letters, numbers or _`),e&&G(`div.o-field`,{},G(`span`,{},`Your character`),u),n(`Email`,{name:`email`,type:`email`,autocomplete:`email`,value:t.email||``},e&&`Only for logging in. Other players never see it.`),G(`div.o-pass`,{},o,s),i,a),f=G(`p.o-swap`,{},e?`Already have an account?`:`New here?`,G(`button`,{type:`button`,onclick:()=>this.flip(!e,{email:d.email.value})},e?`Log in`:`Register`));this.sheet.replaceChildren(G(`button.o-back`,{type:`button`,onclick:()=>this.back()},`Back`),d,f,...e?[G(`button.o-guest`,{type:`button`,onclick:()=>{this.state===`form`&&(uy(`click`),this.on.guest(this.picked?this.style:``))}},`Play without an account`)]:[]),this.sheet.ariaLabel=e?`Register`:`Log in`,t.note?this.sheet.classList.add(`note`):this.sheet.classList.remove(`note`)}focusForm(){matchMedia(`(pointer: fine)`).matches?[...this.sheet.querySelectorAll(`input`)].find(e=>!e.value)?.focus({preventScroll:!0}):this.sheet.querySelector(`.o-back`).focus({preventScroll:!0,focusVisible:!1})}resize(){let e=innerWidth/innerHeight;this.cam.aspect=e,this.cam.fov=e<1?56:42,this.cam.updateProjectionMatrix(),this.tan=Math.tan(this.cam.fov*Math.PI/360);let t=e<1;this.poses={dark:{p:T6(1.15,1.5,t?7.4:6.6),l:T6(t?2.1:1.75,1.12,sb.z)},title:{p:T6(t?1.7:0,2.5,13.4),l:T6(t?1.7:0,t?1.75:3.05,0)}};let n=this.poses.title,r=n.p.z-1.5;this.word.position.x=n.p.x,this.word.fit(this.tan*r,e,1.5,n.p.y+(n.l.y-n.p.y)*r/n.p.z),this.space.style.perspective=`${innerHeight/2/this.tan}px`,this.fitBoard(),this.state===`title`&&this.aim(`title`)}aim(e){let t=this.poses[e];this.shot.p.copy(t.p),this.shot.l.copy(t.l)}fitBoard(){let e=this.sheet,t=innerWidth,n=innerHeight,r=e.offsetWidth,i=e.offsetHeight;if(!r||!i)return;let a=2*ob*this.tan/n,o=(e.offsetLeft+r/2-t/2)*a,s=(n/2-e.offsetTop-i/2)*a,c=y6(p6.x,p6.z),l=c+Math.max(1.62,ob*this.tan*.95);this.board.position.y=l+s,this.board.fit(r*a,i*a,l+s-c+.2);let u=this.side?1:-1;this.poses.form={p:T6(p6.x+u*o,l,p6.z-u*ob),x:o,y:s},this.poses.form.l=T6(this.poses.form.p.x,l,p6.z+u*6),this.home=this.pageMatrix(this.poses.form,new En).invert(),(this.state===`form`||this.state===`busy`)&&this.aim(`form`)}pageMatrix(e,t){return fb.lookAt(e.p,e.l,_.DEFAULT_UP).setPosition(e.p).invert(),db.makeRotationY(this.side?Math.PI:0).setPosition(this.board.position),t.multiplyMatrices(fb,db)}placePage(){if(!this.home)return;let e=this.pageMatrix(this.shot,this.pm??=new En).multiply(this.home),t=e.elements,n=innerHeight/2/this.tan/ob,r=n*ob,i=0;for(let e=0;e<16;e++)i+=Math.abs(t[e]-(e%5?0:1));i<1e-4?this.plane.style.transform=`none`:(db.makeScale(n,-n,n).setPosition(0,0,r),fb.copy(db).invert(),e.premultiply(db).multiply(fb),this.plane.style.transform=`matrix3d(${e.elements.map(e=>e.toFixed(6)).join()})`)}async begin(){let e=!1;try{e=!!localStorage.getItem(ib)}catch{}xv(...gb),e||this.calm?await this.settle():(this.light=G(`button.o-light`,{onclick:()=>this.ignite()},`Light the lantern`),this.el.append(this.light),this.cover.classList.add(`off`),await new Promise(e=>setTimeout(e,900)),this.state===`dark`&&(this.light.classList.add(`on`),this.light.focus({preventScroll:!0,focusVisible:!1})))}remember(){try{localStorage.setItem(ib,`1`)}catch{}}async settle(){this.state=`reveal`,this.lamp=1,this.tintLamp(),this.hero.root.rotation.y=2.75,this.guide=[...this.set.posts.at.keys()],this.guide.forEach(e=>this.set.posts.set(e,1)),this.boardK=1,this.arrive(!0),this.aim(`title`),this.remember(),this.cover.classList.add(`off`);let e=this.poses.title.p,t=this.calm?0:1.7;this.tween(1.9,n=>{(this.state===`reveal`||this.state===`title`)&&(this.shot.p.z=e.z+t*(1-eb(n))**2)}),this.calm?this.word.list.forEach(e=>{e.lit.value=1}):await this.word.list.reduce((e,t,n)=>(this.kindle(t,.35+n*.055,n,!1),this.after(.95)),null),this.title()}title(){this.state=`title`,this.menu.inert=!1,this.say(``),this.drawMenu()}async ignite(){if(this.state!==`dark`)return;this.state=`reveal`,this.remember(),fv(),this.light.classList.remove(`on`),this.light.inert=!0,this.hurry=1;let e=this.hero;e.emote(`interact`),await this.after(.35),uy(`kindle`);let t=e.lantern.getWorldPosition(T6());this.air.burst(t.setY(t.y-.5),`#ffc46a`,14),this.tween(1.1,e=>{this.lamp=eb(e*1.6)*(1-.35*Math.sin(e*26)*(1-e)),this.tintLamp()}),await this.after(1.05),this.say(`The Great Lantern has gone out.`),this.fly([this.poses.dark,{p:T6(-.6,2.1,9.8),l:T6(1,1.9,1)},this.poses.title],4.6,e=>e<.5?2*e*e:1-(-2*e+2)**2.4/2),this.set.posts.at.forEach((e,t)=>this.after(.9+t*.24).then(()=>{this.tween(.5,e=>this.set.posts.set(t,eb(e)))})),this.tween(1.6,t=>{e.root.rotation.y=-.35+3.1*eb(t)}),this.after(1.2).then(()=>this.arrive()),this.word.list.forEach((e,t)=>this.kindle(e,1.9+t*.13,t)),this.after(2.7).then(()=>this.tween(2,e=>{this.boardK=eb(e)})),await this.after(3.1),this.say(`Someone has to carry a new light.`),this.tween(2.4,e=>{this.peak=Math.max(0,Math.sin(e*3.14))*(.5+.5*Math.sin(e*31))}),await this.after(2.2),this.title()}async kindle(e,t,n,r=!0){await this.after(t),r&&cy(n),e.v+=(n%2?1:-1)*.9,e.w+=.7,await this.tween(.65,t=>{e.lit.value=Math.min(1,eb(t*1.4)*(1+.45*Math.sin(t*9)*(1-t)))}),e.lit.value=1}arrive(e=!1){for(let[t,n]of Object.entries(this.beasts))e&&n.c.root.position.set(n.goal.x,y6(n.goal.x,n.goal.z),n.goal.z),n.out=!0,!e&&t===`foxglow`&&this.after(1.3).then(()=>{n.hop=1,bv(`foxglow`,{vol:.35,side:.5})})}skip(){this.state===`reveal`&&(this.hurry=5)}fly(e,t,n=tb){let r=new st(e.map(e=>e.p.clone()),!1,`centripetal`),i=new st(e.map(e=>e.l.clone()),!1,`centripetal`);return r.arcLengthDivisions=80,this.tween(t,e=>{let t=E6(r.getUtoTmapping(E6(n(e))));r.getPoint(t,this.shot.p),i.getPoint(t,this.shot.l)})}async travel(e){if(this.state!==`title`)return;this.state=`travel`,this.hideMenu(),this.side=0,this.write(e),this.fitBoard(),this.sheet.style.opacity=0;let t=cb[0],n=e=>{let t=v6(e);return T6(t,y6(t,e),e)};if(this.calm)return await this.blink(()=>{this.stand(t),this.aim(`form`),this.placePage(),this.sheet.style.opacity=1}),this.ready();uy(`throw`),this.hero.emote(`wave`),this.run([n(-5),n(-12),n(-20),n(-27),T6(p6.x-2.6,0,p6.z+2),T6(p6.x+t.x,0,p6.z+t.z)],14.5);let r=this.beasts.foxglow;r.trail=[n(-4),n(-11),n(-19),n(-27),T6(p6.x-3.9,0,p6.z-.6)],this.tween(.6,e=>{this.gust=1-e});let i=(e,t,r,i=1.2)=>{let a=n(e),o=n(r);return a.y+=t,o.y+=i,{p:a,l:o}},a=this.poses.form;this.tween(3.7,e=>{this.sheet.style.opacity=eb((e-.5)/.3)}),await this.fly([this.poses.title,{p:T6(.3,2.35,5.2),l:T6(.6,1.9,-8)},i(-5.5,1.95,-17),i(-15,2.5,-27),i(-24,1.85,-36,1.5),{p:T6(a.p.x,a.p.y+.1,a.p.z+2.4),l:a.l},a],3.7,e=>e<.42?.46*(e/.42)**2.1:1-.54*Math.max(0,1-(e-.42)/.58)**2.65),this.ready()}ready(){this.alive&&(this.state=`form`,this.aim(`form`),this.space.inert=!1,this.focusForm())}async flip(e,t){if(this.state!==`form`)return;uy(`page`);let n=this.poses.form,r=this.side;this.state=`travel`,this.space.inert=!0;let i=()=>{this.side=1-r,this.write(e,t),this.fitBoard()},a=cb[1-r];if(this.calm)return await this.blink(()=>{i(),this.stand(a),this.aim(`form`),this.placePage()}),this.ready();let o=!1,s=n,c={...n,p:n.p.clone()};this.run([T6(p6.x-2.4,0,p6.z+(r?-1:1)*.4),T6(p6.x-1.4,0,p6.z+(r?-2.4:2.4)),T6(p6.x+a.x,0,p6.z+a.z)],6.4),await this.tween(1.75,e=>{let t=tb(e);t>=.5&&!o&&(o=!0,i(),s=this.poses.form);let n=(r?Math.PI:0)+(r?-1:1)*t*Math.PI,a=eb(t),l=br.lerp(c.x,s.x,a),u=ob+Math.sin(t*Math.PI)*1.5,d=br.lerp(c.p.y,s.p.y,a)+Math.sin(t*Math.PI)*.35,f=Math.sin(n),p=Math.cos(n);this.shot.p.set(p6.x+f*u-p*l,d,p6.z+p*u+f*l),this.shot.l.set(this.shot.p.x-f*10,br.lerp(d,this.board.position.y,Math.sin(t*Math.PI)*.4),this.shot.p.z-p*10)}),this.ready()}regroup(){this.stand(T6(sb.x-p6.x,0,sb.z-p6.z)),this.hero.root.rotation.y=2.75;let e=this.beasts.foxglow;e.trail=null,e.c.root.position.set(e.goal.x,0,e.goal.z),e.c.root.rotation.y=e.face}async back(){if(this.state!==`form`)return;if(uy(`click`),this.state=`travel`,this.space.inert=!0,this.calm||this.side)return await this.blink(()=>{this.regroup(),this.side=0,this.fitBoard(),this.aim(`title`),this.sheet.style.opacity=0}),this.title();let e=(e,t)=>{let n=v6(e);return T6(n,y6(n,e)+t,e)},t=this.poses.form;this.tween(.45,e=>{this.sheet.style.opacity=1-e});let n=!1,r=this.fly([t,{p:e(-26,2.6),l:e(-38,1.6)},{p:e(-14,3.1),l:e(-27,2)},{p:T6(.4,3.3,3),l:T6(.6,1.6,-9)},this.poses.title],2.7);this.after(.9).then(()=>{n||(n=!0,this.regroup())}),await r,this.title()}async blink(e){this.cover.className=`o-cover ink`,await new Promise(e=>setTimeout(e,260)),e(),this.cover.className=`o-cover ink off`}async leave(e,t){this.state=`leaving`,this.hideMenu(),this.space.inert=!0;let n=this.hero.lantern.getWorldPosition(T6()),r=this.shot.p.clone(),i=this.shot.l.clone(),a=this.cover.querySelector(`i`);this.hero.emote(`cheer`),uy(`caught`),this.cover.className=`o-cover light off`,this.cover.offsetWidth,this.calm||(this.tween(1.25,e=>{let t=tb(e)*.9;this.shot.p.copy(r).lerp(n,t),this.shot.l.copy(i).lerp(n,eb(e*1.7)),this.sheet.style.opacity=1-eb(e*2.4)}),this.tween(1.25,e=>{this.look.bloom=1.05+e*2}),await this.after(.62)),this.cover.className=`o-cover light`,await new Promise(e=>setTimeout(e,this.calm?300:640));let o=setTimeout(()=>this.cover.classList.add(`slow`),500),s=setInterval(()=>{a.style.width=`${t()*100}%`},80);try{await e()}catch(e){throw this.cover.className=`o-cover light off`,this.side=0,this.regroup(),this.fitBoard(),this.aim(`title`),this.sheet.style.opacity=0,this.look.bloom=1.05,this.title(),e}finally{clearTimeout(o),clearInterval(s)}this.dispose(),this.cover.classList.remove(`slow`),await new Promise(e=>setTimeout(e,60)),this.el.classList.add(`gone`),this.cover.classList.add(`off`),setTimeout(()=>this.el.remove(),1e3)}stand(e){this.trail=null;let t=p6.x+e.x,n=p6.z+e.z;this.hero.speed=0,this.hero.root.position.set(t,y6(t,n),n)}run(e,t){this.trail=e,this.pace=t}step(e,t,n,r){if(!t?.length)return!1;let i=n*r,a=e.position;for(;t.length&&i>0;){let n=t[0],o=n.x-a.x,s=n.z-a.z,c=Math.hypot(o,s);c<=i?(a.x=n.x,a.z=n.z,i-=c,t.shift()):(a.x+=o/c*i,a.z+=s/c*i,e.rotation.y=nb(e.rotation.y,Math.atan2(o,s),Math.min(1,r*11)),i=0)}return a.y=y6(a.x,a.z),!0}key(e){[`dark`,`reveal`].includes(this.state)&&!e.repeat&&![`Tab`,`Shift`,`Control`,`Alt`,`Meta`].includes(e.key)&&document.activeElement!==this.sound?(e.preventDefault(),e.stopPropagation(),this.state===`dark`?this.light?.classList.contains(`on`)&&this.ignite():this.skip()):e.key===`Escape`&&!document.querySelector(`.veil`)&&this.back()}press(e){if(e.target.closest(`button, .sheet`))return;if(this.state===`dark`&&this.light?.classList.contains(`on`))return this.ignite();if(this.state===`reveal`)return this.skip();this.mouse.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2,0);let t=this.under();if(t){if(fv(),t.lit){cy(this.word.list.indexOf(t)),t.v+=(this.mouse.x<t.sx?1:-1)*2.2,t.w-=1.6,t.lit.value=.25,this.tween(.8,e=>{t.lit.value=.25+.75*eb(e)});let e=t.hold.getWorldPosition(T6());this.air.burst(e.setY(e.y-.6),`#ffc46a`,8)}else t.hop=1,bv(t.id,{vol:.7,side:this.mouse.x})}}under(){let e=this.cam.aspect,t=(t,n)=>(t.project(this.cam),t.z<1&&Math.hypot((t.x-this.mouse.x)*e,t.y-this.mouse.y)<n);if(this.state===`title`){for(let e of this.word.list)if(t(e.hold.getWorldPosition(lb),e.size*.062))return e}for(let e of Object.values(this.beasts)){lb.copy(e.c.root.position),lb.y+=e.size*.5;let n=lb.distanceTo(this.shot.p);if(n<26&&t(lb,e.size*.75/n/this.tan))return e}return null}update(e){if(!this.alive)return;let t=this.state===`reveal`&&this.hurry||1,n=this.jobs;this.jobs=[];for(let r of n){r.t+=e*t;let n=Math.min(1,r.t/r.sec);r.fn(n),n>=1?r.done():this.jobs.push(r)}this.t+=e,S.value+=e,Ei.value.set(0,0,99);let r=this.t,i=this.hero,a=i.root.position,o=this.state===`title`;if(i.speed=this.step(i.root,this.trail,this.pace,e)?Math.min(8,this.pace):0,i.speed||(this.trail=null),!i.speed&&[`form`,`busy`,`travel`,`leaving`].includes(this.state)&&a.z<-20){let t=this.shot.p;i.root.rotation.y=nb(i.root.rotation.y,Math.atan2(t.x-a.x,t.z-a.z),Math.min(1,e*6)),i.lookAt(lb.copy(t))}else o?i.lookAt(lb.set(a.x+this.eased.x*6+.5,2+this.eased.y*3,a.z-5)):i.lookAt(null);i.update(e),this.animals(e),this.set.leaves.update(e,a);let s=this.swing(e,o);this.eased.lerp(this.mouse,Math.min(1,e*2.6));let c=this.cam,l=this.shot,u=this.calm||!(o||this.state===`dark`||this.state===`reveal`)?0:1;c.position.copy(l.p),u&&(c.position.x+=Math.sin(r*.21)*.16+this.eased.x*.42,c.position.y+=Math.sin(r*.29)*.06+this.eased.y*.16),c.lookAt(l.l),c.updateMatrixWorld(),this.state!==`title`&&this.sheet.style.opacity>0&&this.placePage(),this.air.update(e,{pos:a,zone:0,active:!1,camera:c});let d=this.sun,f=this.scene.fog;d.color.set(`#9fc0ff`),d.intensity=2.1,d.position.copy(d.target.position).add(ub.set(g6.x,.55,g6.z*.8).multiplyScalar(60)),this.hemi.color.set(`#5b86d6`),this.hemi.groundColor.set(`#1f3038`),this.hemi.intensity=1.15,f.color.copy(h6),f.near=24,f.far=210,i.lantern.getWorldPosition(this.air.lamp.position),this.air.lamp.position.y+=.15,this.air.lamp.position.z+=.25,this.air.lamp.intensity=(a.z<-20?6:13)*this.lamp*(1+Math.sin(r*7)*.05+Math.sin(r*12.7)*.03),this.air.fireLight.intensity=26*(.92+Math.sin(r*11)*.05+Math.sin(r*17.3)*.04),this.set.fire.w=.8+Math.sin(r*9)*.08;let p=y6(c.position.x,c.position.z),m=this.air.f;if(m.flies.amt.value=.75,m.flies.visible=!0,m.flies.material.uniforms.uY.value+=(p+.3-m.flies.material.uniforms.uY.value)*Math.min(1,e*3),this.air.u.uC.value.set(c.position.x,0,c.position.z-13),m.pollen.visible=m.petals.visible=this.air.bugs.visible=!1,c.position.z<-22){let e=this.board.position;this.warm.position.set(e.x+(this.side?1:-1)*1.2,e.y+1.5,e.z+(this.side?-1.9:1.9)),this.warm.intensity=9*this.boardK}else this.warm.position.set(0,this.word.list[0].hang.position.y-1.6,3.4),this.warm.intensity=s*1.55;if(this.board.lamps.forEach((e,t)=>{e.glass.material.color.copy(mb).lerp(pb,this.boardK*(.94+.06*Math.sin(r*8+t*4))),e.rotation.z=Math.sin(r*1.3+t*2)*.05}),this.set.great.glass.material.color.set(`#2b3763`).lerp(hb.set(`#ffb860`),(this.peak||0)*.8),this.near&&(this.look2=!this.look2)&&(this.el.style.cursor=(o||this.state===`form`)&&this.under()?`pointer`:``),gy(`title`),ny({zone:1,night:1,rain:0,fire:Math.hypot(c.position.x-m6.x,c.position.z-m6.z)}),i.speed&&!nv){let e=Math.floor(i.phase*2);e!==this.tread&&(this.tread=e,wv(a.z>-30?`grass`:`dirt`,!0))}}swing(e,t){let n=0,r=this.cam.aspect;for(let[i,a]of this.word.list.entries()){if(n+=a.lit.value,this.calm)continue;let o=Math.sin(this.t*.8+i*.55)*.12+Math.sin(this.t*1.7+i*1.3)*.05+(this.gust||0)*3;t&&this.near!==!1&&(a.hold.getWorldPosition(lb).project(this.cam),a.sx=lb.x,Math.hypot((lb.x-this.mouse.x)*r,lb.y-this.mouse.y)<.16&&(a.v+=E6((this.mouse.x-(this.wasX??this.mouse.x))*9,-.5,.5))),a.v+=(-9*a.a-.9*a.v+o)*e,a.a=E6(a.a+a.v*e,-.8,.8),a.w+=(-11*a.b-a.w+(this.gust||0)*-4+Math.sin(this.t*1.1+i)*.08)*e,a.b=E6(a.b+a.w*e,-.8,.8),a.hang.rotation.set(a.b,a.a*.35,a.a)}return this.wasX=this.mouse.x,n}animals(e){for(let[t,n]of Object.entries(this.beasts)){let r=n.c.root,i=r.position,a=!1;if(n.trail?.length)a=this.step(r,n.trail,13.5,e);else if(n.out&&!n.trail){let o=n.goal.x-i.x,s=n.goal.z-i.z,c=Math.hypot(o,s);if(c>.08){a=!0;let n=Math.min(c,(t===`wispook`?1.5:3.1)*e);i.x+=o/c*n,i.z+=s/c*n,i.y=y6(i.x,i.z),r.rotation.y=nb(r.rotation.y,Math.atan2(o,s),Math.min(1,e*8))}else[`foxglow`,`carrabun`].includes(t)&&this.state===`title`?r.rotation.y=nb(r.rotation.y,n.face+this.eased.x*-.5,Math.min(1,e*3)):r.rotation.y=nb(r.rotation.y,n.face,Math.min(1,e*3))}t===`wispook`&&n.out&&!a&&(i.x=n.goal.x+Math.sin(this.t*.4)*.8,i.y=y6(i.x,i.z)+.35+Math.sin(this.t*.9)*.18),t===`moonmane`&&(i.x=n.goal.x,i.z=n.goal.z),i.distanceTo(this.shot.p)>48?r.visible=!1:(r.visible=!0,n.c.setWalking(a),n.c.update(e),n.hop>0&&(n.hop=Math.max(0,n.hop-e*1.7),n.c.body.position.y+=Math.abs(Math.sin(n.hop*6.283))*.34*n.size))}}dispose(){if(this.alive){this.alive=!1,removeEventListener(`keydown`,this.onKey,!0),removeEventListener(`pointermove`,this.onMove),this.fitting.disconnect(),this.el.style.cursor=``;for(let e of Object.values(this.beasts))e.c.dispose();for(let e of this.wardrobe.values())e.dispose();this.word.list.forEach(e=>e.tex.dispose()),this.air.dispose(),this.sun.shadow.map?.dispose(),this.scene.traverse(e=>{e.isInstancedMesh&&e.dispose(),(e.isMesh||e.isPoints)&&!e.isInstancedMesh&&(e.geometry.dispose(),[e.material].flat().forEach(e=>e.dispose()))}),this.scene.clear()}}},vb=384,yb=144,bb=150,xb=e=>{let t=Math.imul(e^0x5bd1e995,739982445);return(((t=Math.imul(t^t>>>15,695872825))^t>>>16)>>>0)/4294967296},Sb={skew:0,now(){return Date.now()+this.skew},async sync(){try{let e=Date.now(),t=await fetch(location.pathname,{method:`HEAD`,cache:`no-store`}),n=Date.now(),r=Date.parse(t.headers.get(`date`))+500+(Number(t.headers.get(`age`))||0)*1e3-(e+n)/2;Math.abs(r)>2500&&(this.skew=r)}catch{}}},Cb=6e5,wb=42e4,Tb=2.8,Eb=[`elderoot`,`krakhul`,`pyrewyrm`,`dreadskull`,`glaciyeti`,`triboulder`,`moonmane`,`zorbax`,`snaggfin`,`bullrock`,`alpuff`,`infernoflare`,`grimhide`,`magmaw`],e8=e=>Math.min(50,Math.max(5,...e.map(e=>e.level))+1),t8=class{constructor(e){this.key=e,this.parts=new Map}add(e,t){if(typeof e!=`string`||e.length>60||!Number.isFinite(t)||t<=0||!this.parts.has(e)&&this.parts.size>=60)return!1;let n=Math.min(1,t);return n<=(this.parts.get(e)||0)?!1:(this.parts.set(e,n),!0)}merge(e){let t=!1;if(Array.isArray(e))for(let n of e.slice(0,60))Array.isArray(n)&&(t=this.add(n[0],n[1])||t);return t}get list(){return[...this.parts].map(([e,t])=>[e,+t.toFixed(4)])}get left(){let e=0;for(let t of this.parts.values())e+=t;return e>.9985?0:1-e}},n8=[[-7,-4],[4,-57],[-9,-104],[7,-156],[-9,-194],[-6,-236]],r8=`me`,i8=class{constructor(e){this.ctx=e,this.spots=R.map((t,n)=>e.life.spot(di(n8[n][0]),or(n8[n][1]),1.7)),this.solid=e.world.solid(999,999,1.5),this.clock=0,this.zone=-1,this.now=null,this.told=``;let t=new M({transparent:!0,depthWrite:!1,side:2,uniforms:{t:{value:0}},vertexShader:`varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 v; uniform float t; void main(){ float s = .6 + .4 * sin(v.x * 37.7 + sin(v.y * 9. - t * 2.) * 1.4); gl_FragColor = vec4(.5, .26, .95, (1. - v.y) * (1. - v.y) * .5 * s);
#include <colorspace_fragment>
 }`});this.beam=new L(new ur(2.1,2.5,11,28,1,!0),t),this.beam.position.y=5.5,this.root=new bt,this.root.add(this.beam),this.root.visible=!1,e.scene.add(this.root)}get id(){return this.ctx.online.me||r8}get mine(){return this.pool?.parts.get(this.id)||0}get won(){return this.ctx.save().raids?.last===this.now?.key}get active(){return!!this.now?.open&&this.pool.left>0&&!this.won}update(e,t){if(this.beam.material.uniforms.t.value+=e,this.c){this.c.update(e);let t=this.ctx.pos,n=this.root.position,r=Math.atan2(t.x-n.x,t.z-n.z)-this.c.root.rotation.y;this.c.root.rotation.y+=Math.atan2(Math.sin(r),Math.cos(r))*Math.min(1,e*2)}if((this.clock-=e)>0&&t===this.zone)return;this.clock=.5,this.zone=t;let n=function(e,t){let n=Math.floor(e/Cb),r=e%Cb;return{key:`${n}:${t}`,sp:Eb[(n*7+t*3)%Eb.length],open:r<wb,left:Math.max(0,wb-r),next:Cb-r}}(Sb.now(),t);n.key!==this.now?.key&&(this.pool=new t8(n.key),this.share()),this.now=n;let r=this.active;r&&!N(n.sp)?de([n.sp]).catch(()=>{}):((r!==this.root.visible||r&&this.shown!==n.key)&&this.appear(r,n),r&&this.label(),this.ctx.mode()===`walk`&&(r&&this.told!==n.key&&(this.told=n.key,this.ctx.ui.toast(`A Gloom is gathering in ${R[t].name}. Look for the violet light.`,4200)),!this.pool.left&&this.mine&&!this.won&&this.prize()))}appear(e,t){this.root.visible=e,this.c?.dispose(),this.c=null,t6(this.tag),this.tag=null,this.text=``;let n=this.spots[this.zone];this.solid.x=e?n.x:999,this.solid.z=e?n.z:999,e&&(this.shown=t.key,this.root.position.set(n.x,0,n.z),this.c=new sn(t.sp,2.7),this.c.mat.color.multiplyScalar(.42).lerp(new P(`#6a3fd0`),.35),this.root.add(this.c.root))}label(){let e=this.pool.parts.size,t=`Gloom ${B[this.now.sp].name}  ${Math.ceil(this.pool.left*100)}%${e>1?`  ${e} fighting`:``}`;t!==this.text&&(this.text=t,t6(this.tag),this.tag=S3(t,{bg:`#3b1f78e6`,high:.62}),this.tag.position.y=4.3,this.root.add(this.tag))}share(){this.pool?.parts.size&&this.ctx.online.send(`raid`,{k:this.pool.key,p:this.pool.list.map(([e,t])=>[e===r8?this.id:e,t])})}hear(e){e.k===this.pool?.key&&this.pool.merge(e.p)&&(this.clock=0)}nearby(){let e=this.root.position;return this.active&&Math.hypot(this.ctx.pos.x-e.x,this.ctx.pos.z-e.z)<3.4?{id:`raid`,label:`Face the Gloom ${B[this.now.sp].name}`,run:()=>this.face()}:null}async face(){let{ui:e,setMode:t,save:n,fight:r,makeCreature:i,online:a}=this.ctx,o=this.now.key,s=this.pool,c=this.now;if(t(`menu`),await e.choose(`Gloom ${B[c.sp].name}`,[`Fight`,`Not yet`],`It is wrapped in shadow and far too tough for one team. Whatever you take off stays off, so come back as often as you like, and everyone in this area fights the same one.`))return t(`walk`);let l=i(c.sp,e8(n().party));l.boost=Tb;let u=Ed(l).hp,d=()=>Math.ceil(u*s.left);l.hp=Math.max(1,d());let f=l.hp,p=await r([l],{id:`gloom`,kind:`raid`,name:`The Gloom`,settle:e=>{let t=(f-e.foe.hp)/u;t>0&&(s.add(this.id,this.partOf(s)+t),a.send(`raid`,{k:o,p:s.list})),f=e.foe.hp},tide:e=>{let t=d();if(e.over||e.foe.hp<=0||t>=e.foe.hp)return[];let n=a.names(s.parts.keys());e.foe.hp=f=t;let r=[{t:`msg`,text:`${n||`Someone`} landed a hit too!`,quick:!0}];return e.hpEvent(`foe`,r),t>0?r:e.endTurn(r)}});p===`win`&&s.left>0&&(s.add(this.id,Math.min(1,this.partOf(s)+s.left)),a.send(`raid`,{k:o,p:s.list})),t(`walk`),this.clock=0,p===`win`&&!this.won&&await this.prize(o,c)}partOf(e){return e.parts.get(this.id)||0}async prize(e=this.now.key,t=this.now){let{save:n,ui:r,setMode:i,sfx:a,makeCreature:o,persist:s,met:c}=this.ctx,l=n(),u=(e=>({coins:150+e*120,bag:{bright:1+(e>2),bigberry:1}}))(this.zone),d=l.raids||={won:0,last:``};if(d.last!==e){d.last=e,d.won++,this.ctx.life.event(`raid`),i(`cut`),_1(l,u),a(`caught`),s();try{if(await r.say(null,`The shadow lifts, and a perfectly ordinary ${B[t.sp].name} blinks at you. You got ${v1(u)}.`),!l.raids.friends?.includes(t.sp)&&await r.choose(`${B[t.sp].name} would like to come along`,[`Yes, welcome!`,`No, let it rest`])===0){(l.raids.friends||=[]).push(t.sp);let e=o(t.sp,Math.max(5,e8(l.party)-3));(l.party.length<6?l.party:l.box).push(e),c(t.sp),await r.say(null,`${B[t.sp].name} joined you!${l.party.includes(e)?``:` Your team is full, so it will rest at your cabin.`}`)}}finally{s(),i(`walk`)}}}},a8=(e,t,n)=>new z(e,t,n),o8=Math.random,s8=Math.PI,c8=e=>1-(1-e)**3,l8=matchMedia(`(prefers-reduced-motion: reduce)`).matches,u8=[`#ffc24d`,`#ff7a5a`,`#5cc4f2`,`#8edb52`,`#f0a0ff`,`#fff6d8`],d8=class{constructor(e,{team:t=[],color:n=`#ffc24d`,big:r=!1}={}){Object.assign(this,{stage:e,big:r,color:n,t:0,boom:.25,hop:0,cast:[],blobs:[]});let i=this.star=e.actors.me,a=this.rig=e.rig.me;a.at.set(0,0,0),a.off.set(0,0,0),a.jolt.set(0,0,0),a.lean=a.roll=0,i.home=0,a.yaw=.15,a.scale=1,i.root.visible=!0,e.actors.foe&&(e.actors.foe.root.visible=!1),e.rig.foe&&(e.rig.foe.shadow.visible=!1);for(let n of t.slice(0,3)){let t=new sn(n.sp,Math.min(1.5,1.15*B[n.sp].size**.6),n.form,n.up);t.t0=o8(),e.scene.add(t.root),this.cast.push(t),this.blobs.push(e.blob(.55))}this.rays=new L(new cr(1,1),new M({transparent:!0,depthWrite:!1,blending:2,fog:!1,uniforms:{uT:{value:0},uA:{value:0},uC:{value:new P(`#ffc24d`)}},vertexShader:`varying vec2 p; void main() { p = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`varying vec2 p; uniform float uT, uA; uniform vec3 uC; void main() { float r = length(p), a = atan(p.y, p.x), k = smoothstep(.42, .7, .5 + .5 * sin(a * 9. + uT * .5)) * .7 + smoothstep(.5, .9, .5 + .5 * sin(a * 14. - uT * .32)) * .3;
    gl_FragColor = vec4(mix(uC, vec3(1., .97, .85), smoothstep(.5, .0, r)), (k * smoothstep(1., .15, r) * smoothstep(0., .16, r) * .34 + smoothstep(.5, 0., r) * .14) * uA);
    #include <colorspace_fragment>
  }`})),this.rays.material.uniforms.uC.value.set(n),this.rays.scale.setScalar(r?17:14),this.rays.position.set(0,1.5,-2.6),this.rays.renderOrder=3,e.scene.add(this.rays),r&&(this.prize=e.lantern(n,1.9),this.prize.glass?.material.color.set(n)),e.pads(!1),this.place(e.tall),i.play(`Jump`,!0)}place(e){this.was=e;let t=this.stage,n=Math.max(.9,(this.star.p?.width||1)*this.star.height*.5),r=t.people.me,i=t.people.foe;r&&(r.p.root.position.set(-n-.75,0,-.45),r.p.root.rotation.set(0,.3,0),r.shadow.position.set(-n-.75,.02,-.45)),i&&(i.p.root.visible=!1,i.shadow.visible=!1),[[n+.75,-.7,-.3],[-n-1.7,-1.2,.4],[n+1.45,-1.85,-.4]].forEach(([e,t,n],r)=>{let i=this.cast[r];i&&(i.root.position.set(e,0,t),i.root.rotation.y=n,this.blobs[r].position.set(e,.021,t))})}update(e,t,n){this.t+=e;let{stage:r,t:i,star:a}=this,o=this.rays.material.uniforms,s=r.fx.P;o.uT.value=i,o.uA.value=Math.min(1,i*1.6)*(.85+Math.sin(i*2)*.08),this.was!==r.tall&&this.place(r.tall),r.dim(.5,.5),this.cast.forEach((t,n)=>{t.update(e);let r=(i*1.15+t.t0)%1.6/.5;t.root.position.y=r<1?Math.sin(r*s8)*.3:0,!n&&r<.04&&o8()<.3&&t.play(`Yes`,!0)}),(this.hop-=e)<0&&(this.hop=2.3,r.act(`me`,`cheer`,1.7),a.play(`Dance`)||a.play(`Yes`,!0));let c=i%1.15/.48;if(this.rig.off.y=c<1?Math.sin(c*s8)*(i<2.4?.55:.2):0,c>=1&&this.up&&(this.rig.sq=.8),this.up=c<1,this.rig.yaw=i<.95?.15+c8(i/.95)*s8*2:.15+Math.sin(i*.8)*.12,this.prize){let t=c8(Math.min(1,i/1.3));this.prize.position.set(0,.6+t*(a.height+.45)+Math.sin(i*1.7)*.06,.1),this.prize.rotation.y=i*.9,o8()<e*14&&s.emit(1,this.prize.position,{tile:[`glow`,`spark`],c:[this.color,`#ffffff`],s:.3,speed:.6,up:.5,life:.9,add:.6})}if(o8()<e*(i<2?34:11)&&s.emit(1,a8((o8()-.5)*7,4.6,o8()*2.4-1.4),{tile:[`petal`,`dot`,`shard`],c:u8,s:.2,e:.9,v:a8(0,-1.5,0),speed:.6,spin:7,life:3.2,add:0}),(this.boom-=e)<0){this.boom=l8?9:i<2.5?.42:1.5+o8();let e=a8((o8()-.5)*11,3.6+o8()*3,-6-o8()*3),t=u8[Math.floor(o8()*5)];s.emit(this.big?46:32,e,{tile:[`spark`,`glow`],c:[t,`#ffffff`],s:.55,e:.1,speed:5,drag:1.7,g:1.6,life:1.25,spin:3,add:.7}),r.fx.light(e,t,4,.4),i<3&&uy(`pop`)}let l=c8(Math.min(1,i/1.25)),u=n>=1,d=a.height,f=(u?6.5:8.6)+d*(u?.75:1.5),p=(1-l)*-.75+Math.sin(i*.22)*.1+.04,m=this.card?c8(Math.min(1,(this.side=(this.side||0)+e)/.8)):0,h=f*Math.tan(t.fov*s8/360);t.position.set(Math.sin(p)*f,.95+(1-l)*2.6,Math.cos(p)*f);let g=a8(0,d*.5+.3,0);if(u){let e=h*n*.46*m;g.x+=Math.cos(p)*e,g.z-=Math.sin(p)*e,t.position.x+=Math.cos(p)*e,t.position.z-=Math.sin(p)*e}else g.y-=h*.46*m,t.position.y-=h*.1*m,t.position.y=Math.max(.5,t.position.y);t.lookAt(g)}end(){this.cast.forEach(e=>e.dispose()),this.blobs.forEach(e=>e.removeFromParent()),this.rays.removeFromParent(),this.rays.geometry.dispose(),this.rays.material.dispose(),this.prize&&this.stage.drop(this.prize)}},f8=(e,t)=>e>=50?1:Math.max(0,Math.min(1,(t-gd(e))/(gd(e+1)-gd(e)))),p8=e=>e.map(e=>({...e,gain:e.c.xp-e.xp,ups:e.c.level-e.level})).filter(e=>e.gain>0);async function m8({title:e=`Victory!`,sub:t,rows:n=[],coins:r=0,prize:i=null,star:a=null,stats:o=[],onCard:s}){let c=G(`div.vic-word`,{ariaHidden:`true`},[...e].map((e,t)=>G(`i`,{style:`--i:${t}`},e===` `?` `:e))),l=e2(G(`div.vic`,{role:`dialog`,ariaLabel:`${e} ${t}`},c));uy(`win`);let u=l8,d=null,f=()=>{if(d)return d();u=!0,p?.()},p=null,m=e=>{[`Enter`,` `,`e`,`E`,`Escape`].includes(e.key)&&!e.repeat&&(e.preventDefault(),e.stopPropagation(),f())};addEventListener(`keydown`,m,!0),l.onclick=f,await(e=>u?Promise.resolve():new Promise(t=>{let n=setTimeout(t,e);p=()=>{clearTimeout(n),t()}}))(1250),s?.(),l.classList.add(`open`);let h=n.map(({c:e,level:t,gain:n,ups:r})=>{let i=G(`i`),a=G(`span.lv`,{},`Lv ${t}`),o=G(`em`,{},`+${n} XP`);return{c:e,el:G(`div.vic-row`,{},G(`img`,{src:i2(e),alt:``}),G(`b`,{},B[e.sp].name),a,G(`div.vic-bar`,{},i),o),bar:i,lv:a,more:o,ups:r}}),g=G(`b`,{},`0`),_=G(`button.btn.gold`,{onclick:e=>{e.stopPropagation(),f()}},`Continue`),v=G(`div.vic-card`,{},G(`h2`,{},e),G(`p`,{},t),i&&G(`div.vic-prize`,{style:`--c:${i.color}`},G(`i`),G(`div`,{},G(`small`,{},`You won`),G(`b`,{},i.name))),a&&G(`div.vic-star`,{},G(`img`,{src:i2(a.c),alt:``}),G(`div`,{},G(`small`,{},`Star of the battle`),G(`b`,{},B[a.c.sp].name),G(`span`,{},`${a.dealt} damage dealt`))),h.length>0&&G(`div.vic-rows`,{},h.map(e=>e.el)),G(`div.vic-foot`,{},r>0&&G(`span.vic-coins`,{},Cp(`Coin`),g),o.map(([e,t])=>G(`span`,{},`${e} `,G(`b`,{},String(t))))),_);l.append(v),_.focus({preventScroll:!0});let y=performance.now(),b=u?0:900+Math.max(0,...n.map(e=>e.ups))*260,x=n.map(()=>0),S=0;await new Promise(e=>{let t=i=>{let a=u||!b?1:Math.min(1,Math.max(0,(i-y-350)/b)),o=a<.5?2*a*a:1-(2-2*a)**2/2;g.textContent=Math.round(r*o),n.forEach((e,t)=>{let n=e.level+f8(e.level,e.xp),r=e.c.level+f8(e.c.level,e.c.xp),i=a===1?r:n+(r-n)*o,s=Math.min(e.c.level,Math.floor(i+1e-6)),c=h[t];c.bar.style.scale=`${e.c.level>=50&&a===1?1:i-s} 1`,s-e.level>x[t]&&(x[t]=s-e.level,c.lv.textContent=`Lv ${s}`,c.el.classList.add(`up`),c.more.textContent=`Level up!`,uy(`level`))}),i-S>90&&a>0&&a<1&&(S=i,r||n.length)&&uy(`tick`),a<1&&l.isConnected?requestAnimationFrame(t):e()};requestAnimationFrame(t)}),await new Promise(e=>{d=e}),removeEventListener(`keydown`,m,!0),uy(`click`),l.classList.add(`out`),setTimeout(()=>l.remove(),220)}var h8=Math.random,J=Math.PI,g8=J*2,_8=new z(0,1,0),v8=new z,Y=(e=0,t=0,n=0)=>new z(e,t,n),X=(e,t)=>e+h8()*(t-e),y8=Y(),b8=Y(),x8=Y(),S8=Y(),C8=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Z={out:e=>1-(1-e)**3,in:e=>e**3,io:e=>e*e*(3-2*e),back:e=>1+2.7*(e-1)**3+1.7*(e-1)**2,hop:e=>Math.sin(e*J)},w8=new Map,T8=e=>(w8.has(e)||w8.set(e,new P(e)),w8.get(e)),E8={glow:0,spark:1,leaf:2,drop:3,flake:4,flame:5,puff:6,bubble:7,shard:8,z:9,up:10,note:11,streak:12,dot:13,plus:14,swirl:15,ghost:16,moon:17,petal:18,burst:19},ex=1400,tx=class{constructor(){let e=this.geo=new _i;e.setAttribute(`position`,new Ti(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),e.setIndex([0,1,2,0,2,3]),this.at=[[`iPos`,3],[`iVel`,4],[`iDat`,4],[`iCol`,4]].map(([t,n])=>{let r=new vn(new Float32Array(ex*n),n).setUsage(fa);return e.setAttribute(t,r),r});let t=new M({uniforms:{map:{value:function(){let e=document.createElement(`canvas`);e.width=512,e.height=640;let t=e.getContext(`2d`),n=(e,n)=>{let r=E8[e];t.save(),t.translate((r%4+.5)*128,((r>>2)+.5)*128),t.beginPath(),t.rect(-64,-64,128,128),t.clip(),t.fillStyle=t.strokeStyle=`#fff`,t.lineCap=t.lineJoin=`round`,t.beginPath(),n(),t.restore()},r=(e,n=!0)=>{t.beginPath(),e.forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),n&&t.closePath()},i=(e,...n)=>{let r=t.createRadialGradient(0,0,0,0,0,e);n.forEach(([e,t])=>r.addColorStop(e,`rgba(255,255,255,${t})`)),t.fillStyle=r,t.fillRect(-e,-e,e*2,e*2)},a=(e,t,n,i=0)=>r(Array.from({length:e*2},(r,a)=>{let o=a%2?n:t,s=a/e*J+i;return[Math.sin(s)*o,-Math.cos(s)*o]}));n(`glow`,()=>i(58,[0,1],[.25,.72],[.55,.22],[1,0])),n(`spark`,()=>{i(40,[0,.8],[1,0]),t.fillStyle=`#fff`,t.moveTo(0,-56);for(let e=1;e<=4;e++){let n=e*J/2;t.quadraticCurveTo(0,0,Math.sin(n)*56,-Math.cos(n)*56)}t.fill()}),n(`leaf`,()=>{t.moveTo(0,-54),t.bezierCurveTo(44,-26,36,30,0,50),t.bezierCurveTo(-36,30,-44,-26,0,-54),t.fill(),t.strokeStyle=`#b4b4b4`,t.lineWidth=6,r([[0,-34],[0,56]],!1),t.stroke(),t.lineWidth=4;for(let e of[-12,8,26])for(let n of[-1,1])r([[0,e],[n*18,e-14]],!1),t.stroke()}),n(`drop`,()=>{t.moveTo(0,-54),t.bezierCurveTo(10,-24,36,-4,36,18),t.arc(0,18,36,0,J),t.bezierCurveTo(-36,-4,-10,-24,0,-54),t.fill(),t.strokeStyle=`#b8b8b8`,t.lineWidth=7,t.beginPath(),t.arc(0,18,23,.3,1.4),t.stroke()}),n(`flake`,()=>{t.lineWidth=8;for(let e=0;e<6;e++)t.save(),t.rotate(e*J/3),r([[0,0],[0,-52]],!1),t.stroke(),r([[-15,-46],[0,-30],[15,-46]],!1),t.stroke(),t.restore()}),n(`flame`,()=>{t.moveTo(4,-56),t.bezierCurveTo(14,-28,40,-10,34,22),t.bezierCurveTo(30,48,12,54,0,54),t.bezierCurveTo(-18,54,-36,42,-34,16),t.bezierCurveTo(-32,-2,-18,-8,-16,-24),t.bezierCurveTo(-8,-18,4,-34,4,-56),t.fill()}),n(`puff`,()=>{for(let[e,n,r]of[[0,4,34],[-24,12,24],[24,12,24],[-13,-17,26],[15,-15,25]])t.beginPath(),t.arc(e,n,r,0,g8),t.fill();t.globalCompositeOperation=`source-atop`,t.fillStyle=`#c9c9c9`,t.beginPath(),t.ellipse(0,46,60,24,0,0,g8),t.fill()}),n(`bubble`,()=>{i(52,[0,.12],[.75,.28],[.97,.6],[1,0]),t.lineWidth=6,t.beginPath(),t.arc(0,0,48,0,g8),t.stroke(),t.lineWidth=9,t.beginPath(),t.arc(0,0,33,3.5,4.5),t.stroke()}),n(`shard`,()=>{r([[0,-56],[20,6],[0,56],[-20,6]]),t.fill(),t.fillStyle=`#c4c4c4`,r([[0,-56],[20,6],[0,56]]),t.fill()}),n(`z`,()=>{t.lineWidth=17,r([[-28,-32],[28,-32],[-28,32],[28,32]],!1),t.stroke()}),n(`up`,()=>{r([[0,-52],[46,2],[20,2],[20,50],[-20,50],[-20,2],[-46,2]]),t.fill()}),n(`note`,()=>{t.ellipse(-14,32,21,16,-.4,0,g8),t.fill(),t.lineWidth=9,r([[4,28],[4,-46]],!1),t.stroke(),t.beginPath(),t.moveTo(4,-48),t.bezierCurveTo(12,-24,40,-24,30,6),t.bezierCurveTo(28,-10,14,-14,4,-18),t.fill()}),n(`streak`,()=>{t.scale(.2,1),i(58,[0,1],[.5,.8],[1,0])}),n(`dot`,()=>{t.arc(0,0,46,0,g8),t.fill()}),n(`plus`,()=>{t.lineWidth=26,r([[0,-34],[0,34]],!1),t.stroke(),r([[-34,0],[34,0]],!1),t.stroke()}),n(`swirl`,()=>{t.lineWidth=10;for(let e=0;e<60;e++){let n=e/60*11,r=4+e*.75;t.lineTo(Math.cos(n)*r,Math.sin(n)*r)}t.stroke()}),n(`ghost`,()=>{t.moveTo(-42,50),t.bezierCurveTo(-46,-20,-36,-54,0,-54),t.bezierCurveTo(36,-54,46,-20,42,50),t.quadraticCurveTo(30,30,20,46),t.quadraticCurveTo(8,60,0,42),t.quadraticCurveTo(-10,60,-20,46),t.quadraticCurveTo(-30,30,-42,50),t.fill(),t.fillStyle=`#2a1440`;for(let e of[-1,1])t.beginPath(),t.ellipse(e*16,-16,9,13,e*.25,0,g8),t.fill();t.beginPath(),t.ellipse(0,14,13,16,0,0,g8),t.fill()}),n(`moon`,()=>{t.arc(0,0,50,.75,g8-.75),t.bezierCurveTo(4,-22,4,22,36.6,34),t.fill()}),n(`petal`,()=>{t.moveTo(0,-44),t.bezierCurveTo(34,-34,30,26,0,46),t.bezierCurveTo(-30,26,-34,-34,0,-44),t.fill()}),n(`burst`,()=>{a(9,58,30),t.fill()});let o=new aa(e);return o.flipY=!1,o.anisotropy=4,o}()}},transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,vertexShader:`attribute vec3 iPos; attribute vec4 iVel, iDat, iCol; varying vec2 vUv; varying vec4 vC; varying float vAdd;
        void main() { vec4 p = viewMatrix * vec4(iPos, 1.); vec2 q = position.xy * iDat.x;
          if (iVel.w > 0.) { vec2 d = (viewMatrix * vec4(iVel.xyz, 0.)).xy; float l = length(d) + 1e-4; d /= l; q.y *= 1. + l * iVel.w; q = d * q.y + vec2(d.y, -d.x) * q.x; }
          else { float c = cos(iDat.y), s = sin(iDat.y); q = vec2(c * q.x - s * q.y, s * q.x + c * q.y); }
          p.xy += q; gl_Position = projectionMatrix * p; vC = iCol; vAdd = iDat.w;
          vec2 t = vec2(position.x + .5, .5 - position.y); vUv = (vec2(mod(iDat.z, 4.), floor(iDat.z / 4.)) + t) / vec2(4., 5.); }`,fragmentShader:`uniform sampler2D map; varying vec2 vUv; varying vec4 vC; varying float vAdd;
        void main() { vec4 t = texture2D(map, vUv); if (t.a < .01) discard; gl_FragColor = vec4(t.rgb / t.a * vC.rgb, t.a * vC.a);
          #include <colorspace_fragment>
          gl_FragColor = vec4(gl_FragColor.rgb * gl_FragColor.a, gl_FragColor.a * (1. - vAdd)); }`});t.uniforms.map.value.premultiplyAlpha=!0,this.mesh=new L(e,t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=12,this.n=0,e.instanceCount=0,this.all=Array.from({length:ex},()=>({p:Y(),v:Y(),a:Y(),b:Y(),c:null,c2:null}))}emit(e,t,n){for(let r=0;r<e&&this.n<ex;r++){let i=this.all[this.n++],a=e=>Array.isArray(e)?e[Math.floor(h8()*e.length)]:e;i.life=(n.life??.6)*(1-(n.vary??.35)*h8()),i.t=-(n.delay||0)-(n.gap||0)*r,i.tile=E8[a(n.tile)]??0,i.s=1.2*(n.s??.3)*(1-(n.sv??.4)*h8()),i.e=n.e??0,i.c=T8(a(n.c??`#ffffff`)),i.c2=n.c2?T8(a(n.c2)):i.c,i.al=n.a??1,i.add=n.add??.25,i.spin=(n.spin||0)*(h8()<.5?-1:1)*X(.5,1),i.rot=n.rot??(n.spin?h8()*g8:0),i.g=n.g||0,i.drag=n.drag||0,i.st=n.stretch||0,i.floor=n.floor,i.p.copy(t),n.spread&&i.p.addScaledVector(S8.randomDirection(),n.spread*Math.cbrt(h8())),n.box&&i.p.add(S8.set(X(-1,1),X(-1,1),X(-1,1)).multiply(n.box));let o=r/e*g8+(n.turn||0)+(n.circle||n.out?X(-.2,.2):0);n.circle&&(i.p.x+=Math.cos(o)*n.circle,i.p.z+=Math.sin(o)*n.circle),i.v.set(0,0,0),n.v&&i.v.copy(n.v).multiplyScalar(X(.7,1.1)),n.speed&&i.v.addScaledVector(S8.randomDirection(),n.speed*X(.35,1)),n.up&&(i.v.y+=n.up*X(.5,1)),n.out&&(i.v.x+=Math.cos(o)*n.out*X(.7,1),i.v.z+=Math.sin(o)*n.out*X(.7,1)),i.mode=0,n.to&&(i.mode=1,i.a.copy(i.p),i.b.copy(n.to),n.land&&i.b.addScaledVector(S8.randomDirection(),n.land),i.arc=(n.arc||0)*X(.6,1.2),i.wob=n.wob||0,i.ph=h8()*g8,i.ez=n.ease||1),n.orbit&&(i.mode=2,i.a.copy(t),i.o=n.orbit,i.ph=(this.seq=(this.seq||0)+1)*2.4+X(-.3,.3),i.arc=h8())}}update(e){let[t,n,r,i]=this.at.map(e=>e.array),a=0;for(;a<this.n;){let o=this.all[a];o.t+=e;let s=o.t/o.life;if(s>=1){this.all[a]=this.all[--this.n],this.all[this.n]=o;continue}let c=s<0;if(c&&(s=0),!c){if(o.mode===1){S8.copy(o.p);let t=s**o.ez;if(o.p.lerpVectors(o.a,o.b,t),o.p.y+=Math.sin(t*J)*o.arc,o.wob){let e=Math.sin(t*J)*o.wob;o.p.x+=Math.sin(o.ph+s*9)*e,o.p.y+=Math.cos(o.ph+s*11)*e,o.p.z+=Math.sin(o.ph*2+s*8)*e}e>0&&o.v.copy(o.p).sub(S8).divideScalar(e)}else if(o.mode===2){let t=o.o,n=o.ph+s*t.w,r=t.r0+(t.r1-t.r0)*s;S8.copy(o.p),o.p.set(o.a.x+Math.cos(n)*r,o.a.y+t.y0+(t.y1-t.y0)*C8(s*.8+o.arc*.2),o.a.z+Math.sin(n)*r),e>0&&o.v.copy(o.p).sub(S8).divideScalar(e)}else o.v.y-=o.g*e,o.drag&&o.v.multiplyScalar(Math.max(0,1-o.drag*e)),o.p.addScaledVector(o.v,e),o.floor&&o.p.y<.04&&(o.p.y=.04,o.v.y*=-.35,o.v.x*=.6,o.v.z*=.6);o.rot+=o.spin*e}let l=a*4,u=c?0:o.al*Math.min(1,s*9+.25)*Math.min(1,(1-s)*2.6);t[a*3]=o.p.x,t[a*3+1]=o.p.y,t[a*3+2]=o.p.z,n[l]=o.v.x,n[l+1]=o.v.y,n[l+2]=o.v.z,n[l+3]=o.st,r[l]=c?0:o.s*(1+(o.e-1)*s),r[l+1]=o.rot,r[l+2]=o.tile,r[l+3]=o.add,i[l]=o.c.r+(o.c2.r-o.c.r)*s,i[l+1]=o.c.g+(o.c2.g-o.c.g)*s,i[l+2]=o.c.b+(o.c2.b-o.c.b)*s,i[l+3]=u,a++}this.geo.instanceCount=this.n;for(let e of this.at)e.clearUpdateRanges(),this.n&&(e.addUpdateRange(0,this.n*e.itemSize),e.needsUpdate=!0)}clear(){this.n=0,this.geo.instanceCount=0}},nx=`float h3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float n3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }`,rx=(e,t=``,n)=>{let r=new M({uniforms:{uC:{value:new P},uC2:{value:new P},uA:{value:1},uK:{value:.5},uT:{value:0},uW:{value:.3},...n?.map?{map:{value:n.map}}:{}},transparent:!0,depthWrite:!1,side:2,vertexShader:`uniform float uK, uT, uW; varying vec2 vUv; varying vec3 vN, vV, vP; void main() { vUv = uv; vec3 p = position; ${t} vP = p; vec4 m = modelViewMatrix * vec4(p, 1.); vN = normalize(normalMatrix * normal); vV = normalize(-m.xyz); gl_Position = projectionMatrix * m; }`,fragmentShader:`uniform vec3 uC, uC2; uniform float uA, uK, uT, uW; uniform sampler2D map; varying vec2 vUv; varying vec3 vN, vV, vP; ${nx} void main() { vec4 o; ${e} if (o.a < .004) discard; gl_FragColor = o;
#include <colorspace_fragment>
}`});return n?.depthTest===!1&&(r.depthTest=!1),r},ix=(e,t)=>{let n=e.attributes.position,r={};for(let e=0;e<n.count;e++){let i=[n.getX(e),n.getY(e),n.getZ(e)].map(e=>e.toFixed(2)).join(),a=r[i]??=X(1-t,1+t);n.setXYZ(e,n.getX(e)*a,n.getY(e)*a,n.getZ(e)*a)}return e.computeVertexNormals(),e},ax=e=>{let t=e.attributes.position;for(let e=0;e<t.count;e++)t.setX(e,t.getX(e)+t.getY(e)**2*.28);return e.computeVertexNormals(),e},ox=`float f = abs(dot(vN, vV)); `,sx,cx={ring:()=>[sx.plane??=new cr(2,2),sx.ringM??=rx(`float r = length(vUv * 2. - 1.), b = smoothstep(uK - uW, uK, r) * (1. - smoothstep(uK, uK + .03, r)); o = vec4(mix(uC, uC2, b * b), b * uA);`)],disc:()=>[sx.plane??=new cr(2,2),sx.discM??=rx(`vec2 q = vUv * 2. - 1.; float r = length(q) + (n3(vec3(q * 5., 1.)) - .5) * .3; float a = 1. - smoothstep(uK - .12, uK, r); o = vec4(mix(uC, uC2, n3(vec3(q * 9., 4.))), a * uA);`)],beam:()=>[sx.tube??=new ur(1,1,1,24,1,!0).translate(0,.5,0),sx.beamM??=rx(`${ox} float n = n3(vec3(vP.x * 3., vUv.y * 9. - uT * 14., vP.z * 3.)); float a = smoothstep(0., .7, f) * (.65 + .5 * n) * smoothstep(0., .04, vUv.y); o = vec4(mix(uC, uC2, smoothstep(.35, .95, f + n * .25)), clamp(a, 0., 1.) * uA);`)],cone:()=>[sx.cone??=new ur(.12,1,1,24,1,!0).translate(0,.5,0),sx.coneM??=rx(`${ox} float n = n3(vec3(vP.x * 4., vUv.y * 5. + uT * 5., vP.z * 4.)); o = vec4(mix(uC, uC2, vUv.y), smoothstep(0., .8, f) * (.3 + .7 * vUv.y) * (.7 + .5 * n) * smoothstep(0., .25, vUv.y) * uA);`)],fire:()=>[sx.flare??=new ur(1.15,.75,1,28,10,!0).translate(0,.5,0),sx.fireM??=rx(`float y = vUv.y; float n = n3(vec3(vP.x * 2.4, y * 3.2 - uT * 5., vP.z * 2.4)) * .65 + n3(vec3(vP.x * 6., y * 7. - uT * 9., vP.z * 6.)) * .35; float h = n + .62 - y * 1.05; float a = smoothstep(.36, .46, h); o = vec4(mix(uC, uC2, smoothstep(.5, .85, h)), a * uA * .95);`,`float tw = uv.y * 3. - uT * 7.; p.x += sin(tw) * .16 * uv.y; p.z += cos(tw) * .16 * uv.y;`)],orb:()=>[sx.ball??=new le(1,28,18),sx.orbM??=rx(`${ox} float n = n3(vP * 3.2 + vec3(0., -uT * 2.4, uT)); float r = pow(1. - f, 1.7); o = vec4(mix(uC, uC2, clamp(r * 1.25 + (n - .5) * uW * 2., 0., 1.)), uA * mix(uK, 1., clamp(r * 1.4, 0., 1.)));`)],dome:()=>[sx.dome??=new le(1,32,14,0,g8,0,J/2),sx.domeM??=rx(`${ox} vec2 q = vec2(vUv.x * 18., vUv.y * 7. + mod(floor(vUv.x * 18.), 2.) * .5); vec2 c = abs(fract(q) - .5); float g = smoothstep(.36, .48, max(c.x, c.y)); float s = smoothstep(.16, 0., abs(vP.y - uK * 1.3)); o = vec4(mix(uC, uC2, max(g * .7, s)), uA * clamp(.14 + pow(1. - f, 2.) * .7 + g * .35 + s * .7, 0., .95));`)],wave:()=>[sx.sheet??=new cr(1,1,36,20),sx.waveM??=rx(`vec3 n = normalize(cross(dFdx(vP), dFdy(vP))); float l = .78 + .3 * abs(n.y); float w = n3(vec3(vUv.x * 26., vUv.y * 4.5 - uT * 3., 1.)) * .7 + n3(vec3(vUv.x * 60., vUv.y * 9. - uT * 4., 3.)) * .3; float foam = max(smoothstep(.62, .7, vUv.y + (w - .5) * .3), smoothstep(.66, .7, w) * .55); foam = max(foam, 1. - smoothstep(0., .07, vUv.y + (w - .5) * .1)); o = vec4(mix(mix(uC, uC2, vUv.y * .75) * l, vec3(.94, 1., 1.), foam), uA * smoothstep(0., .06, vUv.x) * smoothstep(1., .94, vUv.x) * mix(.72, .97, foam));`,`float u = uv.x - .5, v = uv.y, h = (.04 + .96 * pow(max(0., 1. - 4. * u * u), .6)) * (1. + .08 * sin(u * 17. + uT * 8.)) * uK; float z, y, r = h * .34;
     if (v < .6) { float a = v / .6; z = -1.7 * (1. - a); y = h * a * a * (3. - 2. * a); } else { float b = (v - .6) / .4 * 2.6 * uW; z = sin(b) * r * 1.35; y = h - r + cos(b) * r; } p = vec3(u, y, z - 1.4 * u * u);`)],crack:()=>[sx.plane??=new cr(2,2),sx.crackM??=rx(`float r = length(vUv * 2. - 1.); float a = texture2D(map, vUv).a * (1. - smoothstep(uK - .08, uK, r)); o = vec4(mix(uC2, uC, smoothstep(0., uW, r)), a * uA);`,``,{map:function(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`);t.translate(256,256),t.strokeStyle=`#fff`,t.lineCap=`round`;let n=(e,r,i,a,o)=>{for(let s=0;s<o;s++){let c=X(16,30),l=e+Math.cos(i)*c,u=r+Math.sin(i)*c;if(Math.hypot(l,u)>244)return;t.lineWidth=Math.max(1.5,a*(1-s/o)),t.beginPath(),t.moveTo(e,r),t.lineTo(l,u),t.stroke(),e=l,r=u,i+=X(-.6,.6),h8()<.3&&a>5&&n(e,r,i+(h8()<.5?1:-1)*X(.5,1),a*.55,5)}};for(let e=0;e<9;e++)n(0,0,e/9*g8+X(-.2,.2),15,12);let r=new aa(e);return r.anisotropy=4,r}()})],rock:()=>[sx.rocks??=ix(new A(.5,1),.2),sx.rockM??=new ia({color:`#a07850`,flatShading:!0})],spike:()=>[sx.spike??=new v(.27,1.6,5).translate(0,.8,0),sx.spikeM??=new ia({color:`#c9f1ff`,emissive:`#2b86b4`,flatShading:!0,transparent:!0,opacity:.93})],thorn:()=>[sx.thorn??=ax(new v(.17,1.5,6,5).translate(0,.75,0)),sx.thornM??=new ia({color:`#4f9a3e`,emissive:`#12300e`,flatShading:!0})],tooth:()=>[sx.tooth??=new v(.17,.5,4).translate(0,.25,0),sx.toothM??=new ia({color:`#fffdf2`,emissive:`#6b6556`,flatShading:!0})]},lx=[`ring`,`disc`,`crack`],ux=90,dx=(e,t,n,r)=>{let i=[];for(let a=0;a<=r;a++){let o=a/r;i.push(e.clone().lerp(t,o).addScaledVector(y8.randomDirection(),a&&a<r?n*X(.4,1)*(.5+Math.sin(o*J)*.5):0))}return i},fx={Plain:[`#fff3d6`,`#e3c795`,`#a98f63`],Leaf:[`#b8ec6e`,`#5cb846`,`#2f7d3a`],Water:[`#c8f0ff`,`#4aa9ea`,`#1f63b8`],Ember:[`#ffe07a`,`#ff8a2e`,`#e03a1e`],Spark:[`#fffbd0`,`#ffd42e`,`#f09a12`],Frost:[`#f2fdff`,`#8fdcf2`,`#4aa3d0`],Stone:[`#e2c39a`,`#a57c52`,`#6b4a30`],Mystic:[`#f0c8ff`,`#a964ea`,`#5a2a9e`],Light:[`#fffbe0`,`#ffd24a`,`#f09a1a`]},px={Plain:[`bump`,`chomp`,`bodyslam`,`psych`],Leaf:[`leaflet`,`sip`,`thorns`,`spores`],Water:[`squirt`,`bubbles`,`tidal`,`psych`],Ember:[`cinder`,`flare`,`inferno`,`psych`],Spark:[`zap`,`static`,`thunder`,`psych`],Frost:[`nip`,`icicle`,`blizzard`,`psych`],Stone:[`pebble`,`rockfall`,`quake`,`brace`],Mystic:[`spook`,`nightbeam`,`voidpulse`,`lullaby`],Light:[`glimmer`,`lampray`,`daybreak`,`warmglow`]},mx=(e,t)=>(px[e]||px.Plain)[t?t<=50?0:t<=70?1:2:3],hx={async bump(e,t){await t.dash(e,1,.19,.55),t.pow(e,`#fff6dd`,.9),t.back(e)},async flail(e,t){for(let n=0;n<2;n++)await t.dash(e,1,.13,.7,n?.05:.1),t.pow(e,`#fff6dd`,.65);t.back(e)},async chomp(e,t){let n=e.B.clone(),r=e.d.c.height*.62,i=Math.atan2(-e.dir.x,-e.dir.z),a=[-1,1];t.dash(e,.75,.28,.3).then(()=>t.back(e)),await t.props(`tooth`,14,.42,(e,t)=>{e.material.color.set(`#fffdf2`)},(e,t,o)=>{let s=a[o%2],c=(o>>1)-3,l=i+c*.36,u=t<.6?r*Z.out(t/.6):r*(1-Z.in((t-.6)/.4)*.97);e.position.set(n.x+Math.sin(l)*.95,n.y+s*(u+.18),n.z+Math.cos(l)*.95),e.rotation.set(s>0?J:0,l,0),e.scale.setScalar((Math.abs(c)===2?1.7:1.15)*Math.min(1,t*5))}),t.pow(e,`#fffdf2`,1),t.P.emit(8,n,{tile:`streak`,c:`#ffffff`,s:.3,speed:6,stretch:.12,life:.3})},async bodyslam(e,t){let n=e.a.off,r=e.dir.clone().multiplyScalar(e.dist-.5).setY(e.d.c.height+.95);t.P.emit(8,e.Af,{tile:`puff`,c:`#f1e3c4`,s:.55,out:2.4,up:.8,drag:3,life:.5,add:0}),e.a.sq=.7,await t.tw(.14,()=>{e.a.sq=.7}),e.a.sq=1.3,await t.tw(.36,e=>{n.copy(r).multiplyScalar(e),n.y=r.y*Z.out(e)}),await t.tw(.1,()=>{}),await t.tw(.13,t=>{n.y=r.y+(e.d.c.height*.45-r.y)*t*t,e.d.sq=t>.8?.55:1}),e.a.sq=.6,e.d.sq=.5,t.pow(e,`#fff1c4`,1.5),t.ring(e.Bf,{c:`#e3c795`,c2:`#fffaf0`,size:3.6}),t.P.emit(20,e.Bf,{tile:`puff`,c:[`#f1e3c4`,`#d8c397`],s:.9,e:1.3,circle:.8,out:4,up:1,drag:3.5,life:.7,add:0}),t.crack(e.Bf,1.7,`#6b5636`),t.st.kick(.3),t.back(e,.36,1)},async growl(e,t){let n=e.B.clone().sub(e.A).normalize(),r=e.A.clone().addScaledVector(n,.6);e.a.sq=1.18;for(let i=0;i<4;i++)t.tw(.09*i,()=>{}).then(()=>{e.a.sqv+=2.4,t.show(`ring`,.5,e=>{t.tint(e,`#fff0cc`,`#ffffff`),e.quaternion.setFromUnitVectors(y8.set(0,0,1),n),e.material.uniforms.uW.value=.18},(t,i)=>{t.position.copy(r).addScaledVector(n,i*(e.dist-1.2)),t.scale.setScalar(.3+i*1.5),t.material.uniforms.uK.value=.9,t.material.uniforms.uA.value=(1-i)*1.1})});t.P.emit(6,r,{tile:`shard`,c:`#fff3d6`,s:.3,v:n.clone().multiplyScalar(7),speed:2.5,stretch:.06,life:.45}),await t.tw(.5,t=>{e.a.yaw=Math.sin(t*40)*.07,e.d.jolt.x=t>.45?Math.sin(t*70)*.07:0}),t.tw(.25,t=>{e.d.jolt.x=Math.sin(t*40)*.07*(1-t)}),e.a.yaw=0},async brace(e,t){let n=e.a.c.height;e.a.sq=.78,t.P.emit(14,e.Af,{tile:`shard`,c:[`#cfe6ff`,`#ffffff`],s:.24,circle:1.2,up:2.6,life:.6}),t.ring(e.Af,{c:`#7fb2f0`,c2:`#ffffff`,size:2}),t.show(`dome`,.95,n=>{t.tint(n,`#79aef2`,`#f4faff`),n.position.copy(e.Af).setY(.02)},(e,t)=>{e.scale.setScalar((n*.62+.6)*Z.back(Math.min(1,t*4))),e.material.uniforms.uK.value=C8(t*1.6-.3),e.material.uniforms.uA.value=Math.min(1,(1-t)*3),e.rotation.y=t}),await t.tw(.55,()=>{})},async psych(e,t){let[n,r]=e.pal;t.glow(e.a,r),t.show(`fire`,.8,i=>{t.tint(i,r,n),i.position.copy(e.Af),i.scale.set(.95,e.a.c.height*1.5,.95)},(e,t)=>{e.material.uniforms.uA.value=Math.sin(t*J)*.6}),t.P.emit(16,e.Af,{tile:`spark`,c:[n,`#ffffff`],s:.34,circle:.8,up:3.6,life:.7,gap:.02,add:.5});for(let n=0;n<2;n++)await t.tw(.23,t=>{e.a.off.y=Math.sin(t*J)*.42}),e.a.sq=.75,t.P.emit(5,e.Af,{tile:`puff`,c:`#f3e8cf`,s:.4,out:1.8,up:.4,drag:3,life:.4,add:0});e.a.off.y=0},async leaflet(e,t){t.lean(e),t.glow(e.a,`#8fd45a`),t.P.emit(18,e.A,{tile:`leaf`,c:[`#a4ec5a`,`#e4f77a`,`#d2f06a`],c2:`#6cc646`,s:.55,e:.9,to:e.B,land:.5,arc:.9,wob:.65,spin:14,life:.55,vary:.12,gap:.016,spread:.3,add:.05}),await t.flow(.5,14,n=>t.P.emit(1,y8.lerpVectors(e.A,e.B,n/14).setY(y8.y+Math.sin(n/14*J)*.6),{tile:`glow`,c:`#c9f58a`,s:.4,spread:.3,life:.35})),t.boom(e,`leaf`,[`#a4ec5a`,`#e4f77a`,`#5cb846`],18)},async sip(e,t){t.lean(e),t.P.emit(10,e.A,{tile:`leaf`,c:`#6cc648`,s:.4,to:e.B,arc:.7,spin:10,life:.36,vary:.1,gap:.012,add:0}),await t.tw(.4,()=>{}),t.glow(e.d,`#9be85a`),t.P.emit(10,e.Bf,{tile:`swirl`,c:`#a6f06a`,s:.5,orbit:{r0:1.2,r1:.3,y0:.2,y1:e.d.c.height,w:7},spin:6,life:.6}),t.P.emit(26,e.B,{tile:`glow`,c:[`#c8ff7a`,`#7be04a`,`#eaffb0`],s:.55,e:.6,to:e.A,arc:1.3,wob:.5,life:.75,vary:.15,gap:.018,delay:.12,spread:.5,add:.55}),t.P.emit(12,e.B,{tile:`dot`,c:`#f4ffd8`,s:.16,e:.8,to:e.A,arc:1.3,wob:.5,life:.75,vary:.1,gap:.035,delay:.15,spread:.4}),t.tw(.85,()=>{}).then(()=>t.status(e.who,`heal`))},async thorns(e,t){t.st.dim(.35,1),t.lean(e,.4);let n=e.d.c.height;t.P.emit(20,e.A,{tile:`leaf`,c:[`#8edb52`,`#4fa83f`],s:.5,to:e.Bf,land:.8,arc:1.6,wob:.5,spin:12,life:.4,vary:.1,gap:.006,add:0}),t.P.emit(70,e.Bf,{tile:`leaf`,c:[`#a4ec5a`,`#5cb846`,`#e4f77a`,`#2f7d3a`],s:.6,e:.8,orbit:{r0:1.9,r1:.9,y0:-.1,y1:n+1.1,w:13},spin:12,life:.85,vary:.2,gap:.006,delay:.25,add:0}),t.P.emit(16,e.Bf,{tile:`streak`,c:`#e8ffc0`,s:.35,orbit:{r0:1.8,r1:1.2,y0:0,y1:n+.6,w:11},stretch:.08,life:.7,gap:.03,delay:.25,a:.7}),await t.tw(.62,t=>{e.d.yaw=Math.sin(t*30)*.1}),e.d.yaw=0,t.crack(e.Bf,2,`#3a5a26`),t.spikes(e,`thorn`,11,1.05,.75,[`#4f9a3e`,`#6db84c`,`#3a7f38`]),t.boom(e,`leaf`,[`#8edb52`,`#c4ea6a`],12),t.st.kick(.26),await t.tw(.1,()=>{})},async spores(e,t){e.a.sq=.72;let n=[`#d9c6f2`,`#f6e6a8`,`#bfe39a`];await t.tw(.12,()=>{}),e.a.sq=1.25,t.P.emit(26,e.A,{tile:`puff`,c:n,s:.75,e:1.5,to:y8.copy(e.B),land:.9,arc:1.1,wob:.6,life:.9,vary:.2,gap:.012,a:.75,add:.1,rot:0}),t.P.emit(36,e.A,{tile:`dot`,c:[`#fff6b8`,`#e8ffd0`,`#f4d8ff`],s:.12,e:.8,to:e.B,land:1.2,arc:1.4,wob:.8,life:1,gap:.009,add:.4}),await t.tw(.72,()=>{}),t.P.emit(14,e.B,{tile:`puff`,c:n,s:1,e:1.7,spread:.7,speed:.6,up:.3,life:.9,a:.6,add:.1})},async squirt(e,t){t.lean(e);let n=e.A.clone().addScaledVector(e.dir,.5);t.P.emit(70,n,{tile:[`drop`,`glow`,`dot`],c:[`#4aa9ea`,`#8fd3ff`,`#2f86d6`],s:.36,e:1.2,to:e.B,land:.25,arc:.55,life:.32,vary:.05,gap:.0055,spread:.07,stretch:.05,add:.05}),t.P.emit(26,n,{tile:`dot`,c:`#e9fbff`,s:.17,e:1,to:e.B,land:.15,arc:.55,life:.32,vary:.03,gap:.014,stretch:.06}),await t.tw(.3,()=>{}),t.splash(e.B,18,.75),await t.tw(.26,t=>{e.d.jolt.copy(e.dir).multiplyScalar(t*.3)}),t.splash(e.B,26,1),t.puddle(e.Bf,1.1)},async bubbles(e,t){t.lean(e);let n=Array.from({length:16},()=>e.B.clone().add(y8.randomDirection().multiplyScalar(X(.5,1.15))));n.forEach((n,r)=>t.P.emit(1,e.A,{tile:`bubble`,c:[`#a8e4ff`,`#d4f4ff`,`#bcd4ff`],s:X(.55,1.1),sv:0,e:1.25,to:n,arc:X(.4,1.5),wob:.35,life:.9-r*.012,vary:0,delay:r*.012,ease:.7,add:.15})),await t.tw(.84,()=>{});for(let e of n)t.P.emit(5,e,{tile:`drop`,c:[`#8fd3ff`,`#e9fbff`],s:.2,speed:3,g:7,stretch:.05,life:.4}),t.P.emit(1,e,{tile:`burst`,c:`#f2fcff`,s:.55,e:1.6,life:.16,a:.8,spin:1});t.splash(e.B,14,.8),t.puddle(e.Bf,1.2)},async tidal(e,t){t.st.dim(.2,1),t.glow(e.a,`#58b4f0`),t.lean(e,.2,.2);let n=e.Af.clone().addScaledVector(e.dir,1.9),r=e.dist-2;t.show(`wave`,1.02,n=>{t.tint(n,`#1d6fc4`,`#5cc4f2`),n.rotation.y=Math.atan2(e.dir.x,e.dir.z)},(i,a)=>{let o=C8(a/.72),s=i.material.uniforms;i.position.copy(n).addScaledVector(e.dir,r*(o*o*.6+o*.4)+Math.max(0,a-.72)*5),i.scale.set(4.6,1,1),s.uK.value=2.45*Z.out(C8(a*3))*(1-Z.in(C8((a-.72)/.28)))+.02,s.uW.value=.35+o*.75,s.uA.value=Math.min(1,(1-a)*5),a<.75&&t.P.emit(2,x8.copy(i.position).addScaledVector(e.side,X(-1.7,1.7)).setY(X(1.5,2.4)*Math.min(1,a*3)),{tile:[`drop`,`dot`],c:[`#e9fbff`,`#ffffff`,`#9fdcff`],s:.26,v:b8.copy(e.dir).multiplyScalar(4),speed:1.6,up:1.5,g:9,stretch:.03,life:.6,floor:!0})}),await t.tw(.72,t=>{e.a.off.y=Math.sin(Math.min(1,t*2.2)*J)*.7}),t.splash(e.B,50,1.5),t.splash(e.Bf,24,1.3),t.puddle(e.Bf,2.3),t.st.kick(.32),t.ring(e.Bf,{c:`#58b4f0`,c2:`#ffffff`,size:3.6})},async cinder(e,t){t.lean(e);for(let n=0;n<3;n++)t.fireball(e,n*.1,.42,.24+n*.05,[.5,-.4,.15][n]);await t.tw(.62,()=>{}),t.boom(e,`flame`,[`#ffe07a`,`#ff8a2e`,`#ff5a24`],16),t.smoke(e.B,4)},async flare(e,t){let n=e.a.c.height;t.glow(e.a,`#ff8a2e`),e.a.sq=.7,await t.tw(.14,t=>{e.a.off.copy(e.dir).multiplyScalar(-.6*t)}),t.show(`orb`,.52,e=>{t.tint(e,`#ff9a2e`,`#ffe58a`),e.material.uniforms.uK.value=.55,e.material.uniforms.uW.value=1},(t,r)=>{t.position.copy(e.a.c.root.position).setY(e.a.c.root.position.y+n*.5),t.scale.setScalar(n*.62*Math.min(1,r*4)),t.material.uniforms.uA.value=Math.min(.85,(1-r)*4),t.rotation.x+=.4}),await t.flow(.44,46,(r,i)=>{let a=e.a.off;a.copy(e.dir).multiplyScalar(-.6+(e.dist-1+.6)*i*i),a.y=Math.abs(Math.sin(i*J*2))*.35,e.a.roll=i*g8*2,t.P.emit(2,y8.copy(e.Af).add(a).setY(X(.1,n)),{tile:`flame`,c:[`#ffe07a`,`#ff8a2e`],c2:`#e03a1e`,s:.6,up:1.6,speed:.6,spin:2,rot:0,life:.5,add:.35})}),e.a.roll=0,t.boom(e,`flame`,[`#ffe07a`,`#ff8a2e`,`#ff5a24`],26,1.3),t.ring(e.Bf,{c:`#ff7a2a`,c2:`#fff0a8`,size:2.8}),t.smoke(e.B,6),t.st.kick(.18),t.back(e)},async inferno(e,t){t.st.dim(.5,1.3),t.lean(e,.3),t.glow(e.a,`#ff7a2a`),t.light(e.B,`#ff8a3a`,22,1.3);let n=e.d.c.height;t.P.emit(24,e.A,{tile:`flame`,c:[`#ffe07a`,`#ff8a2e`],c2:`#e03a1e`,s:.55,e:1,to:e.Bf,land:.4,arc:.7,wob:.3,life:.36,vary:.1,gap:.008,add:.4}),await t.tw(.3,()=>{}),t.show(`disc`,1.5,n=>{t.tint(n,`#3a2018`,`#6b3018`),n.position.copy(e.Bf).setY(.025),n.scale.setScalar(2)},(e,t)=>{e.material.uniforms.uK.value=Math.min(.85,t*5),e.material.uniforms.uA.value=Math.min(.7,(1-t)*1.6)});for(let[r,i,a,o]of[[1.15,1.5,.95,.9],[.75,1.85,.9,-1.3]])t.show(`fire`,1,n=>{t.tint(n,r>1?`#e2381a`:`#ff7a1e`,r>1?`#ff9a2a`:`#ffdc6a`),n.position.copy(e.Bf)},(e,t)=>{let s=Z.back(C8(t*3));e.scale.set(r*(.4+s*.75),(n+1)*i/1.3*s,r*(.4+s*.75)),e.rotation.y=t*9*o,e.material.uniforms.uA.value=a*Math.min(1,(1-t)*3)});t.P.emit(56,e.Bf,{tile:`flame`,c:[`#ffc24a`,`#ff8a2e`,`#f4581e`],c2:`#c8281a`,s:.7,e:.3,orbit:{r0:1.7,r1:.7,y0:0,y1:n+1.8,w:9},rot:0,life:.9,vary:.25,gap:.009,add:.05}),t.P.emit(34,e.Bf,{tile:`glow`,c:[`#ffd24a`,`#ff8a2e`],s:.18,circle:1,up:5,speed:1,life:1.1,gap:.015,add:.8}),await t.tw(.55,t=>{e.d.jolt.x=Math.sin(t*60)*.05}),e.d.jolt.x=0,t.boom(e,`flame`,[`#ffe07a`,`#ff8a2e`],20,1.4),t.smoke(e.B,9),t.st.kick(.3),t.st.flash(`#ffb45a`,.3,.25)},async zap(e,t){t.st.dim(.35,.6),t.glow(e.a,`#ffe45a`),t.P.emit(12,e.A,{tile:`spark`,c:[`#fffbd0`,`#ffd42e`],s:.4,spread:1,speed:.4,life:.25,spin:6,add:.5}),await t.tw(.16,t=>{e.a.jolt.x=Math.sin(t*60)*.04}),e.a.jolt.x=0,t.lean(e,.35,.2),t.bolt(e.A,e.B,{sec:.3,w:.4,jag:.45,n:8,forks:2}),t.light(e.B,`#ffd24a`,12,.35),await t.tw(.16,()=>{}),t.sparks(e.B,16),await t.tw(.12,()=>{})},async static(e,t){t.st.dim(.35,.9);let n=e.d.c.height;t.lean(e),t.glow(e.a,`#ffe45a`),t.P.emit(9,e.A,{tile:`spark`,c:[`#fffbd0`,`#ffd42e`],s:.75,e:.8,to:e.B,land:.8,arc:.6,wob:.9,spin:16,life:.34,vary:.1,gap:.012,add:.5}),await t.tw(.34,()=>{}),t.light(e.B,`#ffd24a`,11,.6);for(let r=0;r<6;r++)t.tw(r*.055,()=>{}).then(()=>{let i=r*2.4,a=Y(e.Bf.x+Math.cos(i)*1.15,X(.1,n*.5),e.Bf.z+Math.sin(i)*1.15),o=Y(e.Bf.x-Math.cos(i)*1.05,X(n*.5,n+.3),e.Bf.z-Math.sin(i)*1.05);t.bolt(a,o,{sec:.2,w:.27,jag:.5,n:7})});t.P.emit(24,e.Bf,{tile:`spark`,c:[`#ffffff`,`#ffe45a`],s:.32,orbit:{r0:1.3,r1:1,y0:0,y1:n,w:10},spin:9,life:.5,gap:.01,add:.6}),await t.tw(.4,t=>{e.d.jolt.x=Math.sin(t*90)*.06}),e.d.jolt.x=0,t.sparks(e.B,18)},async thunder(e,t){t.st.dim(.75,1.35),t.glow(e.a,`#ffe45a`);let n=e.d.c.height,r=e.Bf.clone().setY(Math.max(3.2,n+1.3));t.P.emit(22,r.clone().setY(r.y+.1),{tile:`puff`,c:[`#5a5672`,`#454060`,`#6f6a88`],s:1.25,e:1.15,box:Y(1.5,.2,.6),speed:.3,life:1.35,vary:.1,add:0}),t.P.emit(14,e.Af,{tile:`spark`,c:`#ffe45a`,s:.35,circle:.9,up:4,life:.45,add:.5}),await t.tw(.18,()=>{}),t.st.flash(`#dfe6ff`,.22,.12),t.bolt(r.clone().add(Y(-1.3,0,0)),r.clone().add(Y(1.2,-.3,.2)),{sec:.16,w:.12,jag:.4,n:8}),await t.tw(.24,t=>{e.a.off.y=Math.sin(t*J)*.3}),e.a.off.y=0,t.st.flash(`#fffbe0`,.85,.32),t.light(e.B,`#ffe48a`,42,.7),t.bolt(r,e.Bf,{sec:.55,w:.58,jag:.75,n:11,forks:5,c:`#ffa800`}),t.bolt(r.clone().add(Y(.5,0,0)),e.Bf.clone().add(Y(.3,0,.3)),{sec:.4,w:.24,jag:1,n:10,forks:2}),t.ring(e.Bf,{c:`#ffd42e`,c2:`#ffffff`,size:4.2,sec:.5}),t.crack(e.Bf,2.2,`#3a2a1c`,`#ffd42e`),t.sparks(e.Bf.clone().setY(.3),34,7),t.P.emit(8,e.B,{tile:`burst`,c:`#fffbd0`,s:2.6,e:1.5,life:.14,sv:.3,a:.7,spin:2}),t.smoke(e.Bf,7),t.st.kick(.42),await t.tw(.12,t=>{e.d.sq=1.25})},async nip(e,t){t.lean(e),t.glow(e.a,`#bdf0ff`),t.P.emit(20,e.A,{tile:[`flake`,`flake`,`shard`],c:[`#ffffff`,`#a8e8fa`,`#d8f6ff`],s:.42,e:.9,to:e.B,land:.4,arc:.4,wob:.45,spin:7,life:.46,vary:.1,gap:.013,add:.3}),t.P.emit(14,e.A,{tile:`puff`,c:`#e8faff`,s:.5,e:1.6,to:e.B,land:.5,wob:.3,life:.5,gap:.016,a:.5,add:.2}),await t.tw(.56,()=>{}),t.spikes(e,`spike`,5,.8,.5,[`#c9f1ff`,`#a6e2f7`]),t.boom(e,`flake`,[`#ffffff`,`#a8e8fa`],14)},async icicle(e,t){t.lean(e,.3,.6);let n=e.B.clone().sub(e.A).normalize(),r=[-.9,0,.9].map((t,n)=>e.A.clone().addScaledVector(e.side,t).add(Y(0,.75+(n===1?.55:0),0)));t.P.emit(18,e.A,{tile:`flake`,c:`#e8faff`,s:.3,spread:1.2,up:.8,spin:4,life:.5}),await t.props(`spike`,3,.72,e=>{e.material.color.set(`#d4f5ff`),e.material.opacity=.95},(i,a,o)=>{let s=C8((a-(.38+o*.09))/.4),c=y8.copy(e.B).addScaledVector(e.side,(o-1)*.3);i.position.lerpVectors(r[o],c,s*s),i.quaternion.setFromUnitVectors(_8,n);let l=Z.back(C8(a*4-o*.3));i.scale.set(l,l*(1+s*.4),l),i.position.addScaledVector(n,-.8*l),s>=1&&i.visible&&(i.visible=!1,t.shatter(c,7)),s>0&&s<1&&t.P.emit(1,i.position,{tile:`flake`,c:`#dff8ff`,s:.26,speed:.4,spin:4,life:.4})}),t.shatter(e.B,16),t.pow(e,`#e2f9ff`,.8),t.st.kick(.14)},async blizzard(e,t){t.st.dim(.3,1.2),t.st.flash(`#eafaff`,.4,1.1,.35),t.lean(e,.3),t.glow(e.a,`#bdf0ff`);let n=Y(e.dir.x*11,-1.6,e.dir.z*11),r=e.A.clone().lerp(e.B,.35).add(Y(0,.8,0));t.P.emit(110,r,{tile:`streak`,c:[`#ffffff`,`#dff6ff`],s:.22,box:Y(3.6,1.7,3),v:n,stretch:.05,life:.6,gap:.006,a:.9}),t.P.emit(60,r,{tile:`flake`,c:[`#ffffff`,`#bfeefc`],s:.4,box:Y(3.4,1.7,3),v:n.clone().multiplyScalar(.65),spin:7,life:.75,gap:.01,add:.2}),t.P.emit(26,r,{tile:`puff`,c:`#f0fbff`,s:1.7,e:1.5,box:Y(3,.9,2.4),v:n.clone().multiplyScalar(.5),life:.8,gap:.02,a:.4,add:.1}),t.show(`disc`,1.7,n=>{t.tint(n,`#cdeffb`,`#ffffff`),n.position.copy(e.Bf).setY(.03),n.scale.setScalar(2.6)},(e,t)=>{e.material.uniforms.uK.value=C8(t*2.2)*.9,e.material.uniforms.uA.value=Math.min(.85,(1-t)*2)}),await t.tw(.72,t=>{e.d.jolt.copy(e.dir).multiplyScalar(t*.3+Math.sin(t*50)*.04)}),t.spikes(e,`spike`,13,1.15,.85,[`#c9f1ff`,`#a6e2f7`,`#e8fbff`]),t.shatter(e.B,20),t.ring(e.Bf,{c:`#8fdcf2`,c2:`#ffffff`,size:3.4}),t.st.kick(.32),await t.tw(.08,()=>{})},async pebble(e,t){t.lean(e),await t.props(`rock`,4,.62,e=>e.material.color.set([`#a98058`,`#8f6a48`,`#bd9468`][Math.floor(h8()*3)]),(n,r,i)=>{let a=C8((r-i*.1)/.68);n.position.lerpVectors(e.A,e.B,a).addScaledVector(e.side,Math.sin(a*J)*(i-1.5)*.3),n.position.y+=Math.sin(a*J)*(.9+i*.12),n.rotation.set(r*14+i,r*9,i),n.scale.setScalar(a>=1||a<=0?.001:.42+i*.07),a>=1&&!n.done&&(n.done=1,t.dust(e.B,3,.4))}),t.boom(e,`shard`,[`#c9a57c`,`#8f6a48`],9,.9),t.debris(e.B,5)},async rockfall(e,t){t.lean(e);let n=Array.from({length:7},(t,n)=>e.Bf.clone().add(Y(X(-.9,.9)*(n<6),0,X(-.8,.8)*(n<6)))),r=e.d.c.height;t.st.dim(.2,1),t.show(`disc`,.85,n=>{t.tint(n,`#2a2018`,`#2a2018`),n.position.copy(e.Bf).setY(.03),n.scale.setScalar(1.9)},(e,t)=>{e.material.uniforms.uK.value=t*.9,e.material.uniforms.uA.value=.32*(1-Z.in(t))}),await t.props(`rock`,7,.82,(e,t)=>{e.material.color.set([`#a98058`,`#8f6a48`,`#96704c`][t%3])},(e,i,a)=>{let o=C8((i-a*.085)/(a<6?.42:.49));e.visible=o>0,e.position.copy(n[a]).setY((a<6?.15:r*.8)+5.4*(1-o*o)),e.rotation.set(i*6+a,a,i*4);let s=a<6?.75+a%3*.18:1.7;e.scale.setScalar(o>=1?Math.max(.001,s*(1-(i-a*.085-.42)*6)):s),o>=1&&!e.done&&(e.done=1,t.dust(n[a],4,.6),t.st.kick(.1))}),t.debris(e.B,14),t.dust(e.Bf,14,.9),t.crack(e.Bf,1.9,`#55402a`),t.pow(e,`#ffe9c4`,1.1),e.d.sq=.6,t.st.kick(.3)},async quake(e,t){t.st.dim(.2,1),e.a.sq=.7,await t.tw(.1,()=>{}),e.a.sq=1.2,await t.tw(.3,t=>{e.a.off.y=Math.sin(t*J)*1.7}),e.a.off.y=0,e.a.sq=.55,t.st.kick(.35),t.dust(e.Af,12,.8),t.ring(e.Af,{c:`#c79a68`,c2:`#fff1d4`,size:3}),t.crack(e.Af,1.9,`#4a3524`),t.props(`rock`,13,1.15,(t,n)=>{t.material.color.set([`#a98058`,`#8f6a48`,`#7a583c`][n%3]),t.s=n<8?X(.55,.95):X(1,1.5),t.a=X(-.5,.5);let r=n/5*g8;t.at=n<8?e.Af.clone().addScaledVector(e.dir,1+n/8*(e.dist-1.6)).addScaledVector(e.side,X(-.35,.35)):e.Bf.clone().add(Y(Math.cos(r)*1.25,0,Math.sin(r)*1.25))},(e,n,r)=>{let i=r<8?r*.032:.27,a=Z.back(C8((n-i)/.12)),o=Z.in(C8((n-.7)/.3));e.visible=n>i,e.position.copy(e.at).setY(-.5*e.s+a*.55*e.s-o*e.s),e.rotation.set(e.a,r*2,e.a*a),e.scale.set(e.s*.8,e.s*1.35,e.s*.8),n>i&&!e.done&&(e.done=1,t.dust(e.at,2,.5))}),await t.tw(.34,t=>{e.d.off.y=t>.5?Math.sin((t-.5)*2*J)*.25:0}),e.d.off.y=0,t.crack(e.Bf,2.8,`#4a3524`,`#ff9a4a`),t.debris(e.Bf,16),t.dust(e.Bf,16,1),t.ring(e.Bf,{c:`#c79a68`,c2:`#fff1d4`,size:4}),t.st.kick(.5)},async spook(e,t){t.lean(e),t.P.emit(18,e.A,{tile:[`glow`,`swirl`],c:[`#a964ea`,`#6a34b8`,`#d49aff`],s:.5,e:.7,to:e.B,land:.7,wob:.8,arc:.3,spin:5,life:.5,gap:.012,add:.25}),await t.tw(.42,()=>{});let n=e.B.clone().add(Y(0,.45,0)).add(y8.copy(t.st.cam.position).sub(e.B).setLength(1.3));t.P.emit(1,n,{tile:`ghost`,c:`#efe0ff`,c2:`#a964ea`,s:1.1,sv:0,e:2.6,life:.55,vary:0,a:.95,up:.7,add:.1}),t.P.emit(14,n,{tile:`glow`,c:`#8a4ad8`,s:.6,circle:.8,out:1.6,up:.6,life:.5}),await t.tw(.2,t=>{e.d.yaw=Math.sin(t*30)*.12}),e.d.yaw=0},async nightbeam(e,t){t.st.dim(.5,1.15),t.glow(e.a,`#a964ea`);let n=e.A.clone().add(Y(0,e.a.c.height*.5+.75,0)),r=e.B;t.P.emit(1,n,{tile:`glow`,c:`#b98aff`,s:2.6,sv:0,e:1,life:1.05,vary:0,a:.6,add:.6}),t.P.emit(1,n,{tile:`moon`,c:`#fff3c4`,s:1,sv:0,e:1.05,life:1.05,vary:0,rot:.5,add:.1}),t.P.emit(18,n,{tile:`spark`,c:[`#fff3c4`,`#d9b0ff`],s:.3,spread:1.3,speed:.2,life:.8,gap:.015,spin:2,add:.5}),await t.tw(.36,()=>{}),t.light(e.B,`#b070ff`,18,.6);let i=n.distanceTo(r),a=r.clone().sub(n).normalize();for(let[e,r,o,s]of[[.42,.5,`#6a2fc0`,`#b478ff`],[.2,1,`#c890ff`,`#fff6ff`]])t.show(`beam`,.6,e=>{t.tint(e,o,s),e.position.copy(n),e.quaternion.setFromUnitVectors(_8,a)},(t,n)=>{let a=e*Math.min(1,n*9)*(1-Z.in(C8(n*1.6-.6)))*(1+Math.sin(n*60)*.08);t.scale.set(a,i*Math.min(1,n*7),a),t.material.uniforms.uA.value=r});await t.flow(.34,18,()=>t.P.emit(1,e.B,{tile:[`spark`,`glow`],c:[`#f0c8ff`,`#a964ea`,`#fff3c4`],s:.45,speed:4,life:.4,spin:5,add:.4})),t.boom(e,`spark`,[`#f0c8ff`,`#a964ea`],14),t.ring(e.B,{c:`#8a4ad8`,c2:`#f6e4ff`,size:1.9,flat:!1}),t.st.kick(.14)},async voidpulse(e,t){t.st.dim(.82,1.4),t.glow(e.a,`#8a4ad8`),t.lean(e,.3);let n=e.B.clone().setY(e.B.y+.25),r=e.d.c.height*.5+.55;t.P.emit(1,e.A,{tile:`glow`,c:`#8a4ad8`,s:.9,sv:0,e:1.4,to:n,arc:.8,life:.2,vary:0}),await t.tw(.18,()=>{});for(let e=0;e<3;e++)t.P.emit(26,n,{tile:[`streak`,`glow`],c:[`#c98aff`,`#7a3ad0`,`#ff9af0`],s:.3,spread:.1,orbit:{r0:3.2-e*.4,r1:.1,y0:X(-.8,1),y1:0,w:5},stretch:.03,life:.55,vary:.1,delay:e*.05,gap:.003,add:.4});t.show(`ring`,.62,e=>{t.tint(e,`#7a3ad0`,`#ffb0f8`),e.position.copy(n),e.material.uniforms.uW.value=.12,t.face(e)},(e,t)=>{e.scale.setScalar(r*(2.3-t*1.5)),e.material.uniforms.uK.value=.9,e.material.uniforms.uA.value=Math.min(1,t*4)}),await t.show(`orb`,.62,e=>{t.tint(e,`#0c0418`,`#b45aff`),e.position.copy(n),e.material.uniforms.uK.value=.95,e.material.uniforms.uW.value=.35},(t,n)=>{let i=n<.75?Z.out(n/.75):1-Z.in((n-.75)/.25)*.93;t.scale.setScalar(r*i*(1+Math.sin(n*50)*.03)),t.rotation.y=n*8,t.material.uniforms.uA.value=.97,e.d.scale=1-(n<.75?.12*n:.12*(1-n)*3),e.d.jolt.y=Math.sin(n*J)*.35}),e.d.scale=1,e.d.jolt.y=0,t.st.flash(`#e2b8ff`,.6,.3),t.light(n,`#c070ff`,36,.5),t.ring(n,{c:`#8a3ae0`,c2:`#e6b8ff`,size:3.4,flat:!1,sec:.42}),t.ring(e.Bf,{c:`#8a3ae0`,c2:`#ffc8ff`,size:4,sec:.5}),t.P.emit(44,n,{tile:[`glow`,`shard`,`spark`],c:[`#f0c8ff`,`#a964ea`,`#ff9af0`,`#5a2a9e`],s:.5,speed:8,drag:2.5,spin:6,life:.65,add:.35}),t.st.kick(.42)},async glimmer(e,t){t.lean(e),t.glow(e.a,`#ffd24a`),t.P.emit(22,e.A,{tile:[`spark`,`glow`],c:[`#fffbe0`,`#ffd24a`,`#ffe9a0`],s:.5,e:.7,to:e.B,land:.5,arc:.6,wob:.5,spin:8,life:.45,gap:.01,add:.5}),await t.tw(.42,()=>{}),t.light(e.B,`#ffd24a`,12,.35),t.boom(e,`spark`,[`#fffbe0`,`#ffd24a`],16)},async lampray(e,t){t.st.dim(.4,.9),t.glow(e.a,`#ffd24a`),t.P.emit(1,e.A,{tile:`glow`,c:`#ffe08a`,s:2,sv:0,e:1.2,life:.8,vary:0,a:.7,add:.6}),await t.tw(.26,()=>{}),t.light(e.B,`#ffcf5a`,18,.5);let n=e.A.distanceTo(e.B),r=e.B.clone().sub(e.A).normalize();for(let[i,a,o,s]of[[.46,.5,`#ff9d2a`,`#ffd76a`],[.2,1,`#ffe48a`,`#ffffff`]])t.show(`beam`,.55,n=>{t.tint(n,o,s),n.position.copy(e.A),n.quaternion.setFromUnitVectors(_8,r)},(e,t)=>{let r=i*Math.min(1,t*9)*(1-Z.in(C8(t*1.6-.6)));e.scale.set(r,n*Math.min(1,t*7),r),e.material.uniforms.uA.value=a});await t.flow(.32,16,()=>t.P.emit(1,e.B,{tile:[`spark`,`glow`],c:[`#fffbe0`,`#ffd24a`],s:.45,speed:4,life:.4,spin:5,add:.5})),t.boom(e,`spark`,[`#fffbe0`,`#ffd24a`],14),t.ring(e.B,{c:`#ffb93d`,c2:`#fffbe0`,size:1.9,flat:!1}),t.st.kick(.14)},async daybreak(e,t){t.st.dim(.6,1.2),t.glow(e.a,`#ffd24a`);let n=e.B.clone().setY(e.B.y+2.4);await t.show(`orb`,.6,e=>{t.tint(e,`#ffb02e`,`#fff6c8`),e.position.copy(n),e.material.uniforms.uK.value=.7,e.material.uniforms.uW.value=.9},(e,r)=>{e.scale.setScalar(.75*Z.out(Math.min(1,r*1.4))),e.position.y=n.y-Z.in(C8(r*2-1))*2.1,e.material.uniforms.uA.value=.95,r<.6&&t.P.emit(1,e.position,{tile:`spark`,c:`#ffe08a`,s:.35,orbit:{r0:1.8,r1:.2,y0:0,y1:0,w:5},life:.4,add:.6})}),t.st.flash(`#fff3c0`,.6,.35),t.light(e.B,`#ffcf5a`,36,.55);for(let[n,r]of[[4,!0],[3,!1]])t.ring(r?e.Bf:e.B,{c:`#ffb02e`,c2:`#fffbe0`,size:n,flat:r,sec:.5});t.P.emit(46,e.B,{tile:[`spark`,`glow`,`streak`],c:[`#fffbe0`,`#ffd24a`,`#ff9d2a`],s:.5,speed:8,drag:2.4,spin:6,life:.65,add:.5}),t.st.kick(.4)},async warmglow(e,t){t.glow(e.a,`#ffd24a`),t.light(e.A,`#ffcf5a`,10,.9),t.ring(e.Af,{c:`#ffb93d`,c2:`#fffbe0`,size:2.2}),t.P.emit(24,e.Af,{tile:[`glow`,`spark`],c:[`#ffe9a0`,`#ffd24a`,`#fffbe0`],s:.4,orbit:{r0:1.2,r1:.7,y0:0,y1:e.a.c.height+.3,w:5},life:.9,gap:.015,add:.5}),await t.tw(.7,t=>{e.a.off.y=Math.sin(t*J)*.22}),e.a.off.y=0},async cartwheel(e,t){e.a.sq=.75,await t.tw(.14,t=>{e.a.off.copy(e.dir).multiplyScalar(-.5*t)});let n=e.dist-1.2;await t.tw(.5,r=>{e.a.off.copy(e.dir).multiplyScalar(-.5+(n+.5)*Z.io(r)).addScaledVector(e.side,Math.sin(r*J)*.7),e.a.off.y=Math.abs(Math.sin(r*g8*1.5))*.45,e.a.roll=r*g8*3,h8()<.6&&t.P.emit(1,y8.copy(e.Af).add(e.a.off),{tile:[`puff`,`streak`],c:`#fff1d0`,s:.35,speed:1,life:.35,add:0})}),e.a.roll=0,t.pow(e,`#ffe2a0`,1.05),t.ring(e.Bf,{c:`#e3c795`,c2:`#fffaf0`,size:2.2}),t.st.kick(.12),t.back(e,.4,1.1)},async blink(e,t){let n=()=>t.P.emit(7,y8.copy(e.Af).add(e.a.off).setY(.5),{tile:`puff`,c:[`#ffffff`,`#efe4c8`],s:.5,e:1.5,spread:.4,speed:1.2,life:.35,a:.8,add:0});for(let r=0;r<3;r++){n();let i=[1.1,-1.1,0][r];e.a.off.copy(e.dir).multiplyScalar(e.dist-1.25).addScaledVector(e.side,i),e.a.off.y=r===2?1.1:0,e.a.sq=1.2,t.slash(e.B,[`#ffd98a`,`#ffe9b8`,`#ffffff`][r],{turn:[.7,-.8,1.6][r],size:1.25+r*.15}),await t.tw(.13,t=>{e.a.off.addScaledVector(e.side,-i*.02),e.d.jolt.x=Math.sin(t*40)*.05})}e.d.jolt.x=0,t.pow(e,`#fff1c4`,1.1),t.st.kick(.16),t.back(e,.36,.7)},async vinelash(e,t){t.lean(e,.4),t.glow(e.a,`#8fd45a`);let n=e.A.clone();for(let r=0;r<2;r++){let i=r?-1:1;t.whip(t=>{let a=[],o=r?1:Z.out(C8(t*2.4));for(let r=0;r<=18;r++){let s=r/18;a.push(Y().lerpVectors(n,e.B,s*o).addScaledVector(e.side,i*Math.sin(s*J)*(1.5-t*2.2)).add(x8.set(0,Math.sin(s*J+t*5)*.7*(1-t),0)))}return a.taper=!0,a},.3,.13,`#2f8a3a`,`#b8f06a`),await t.tw(.19,()=>{}),t.slash(e.B,`#a4ec5a`,{turn:i*.9,size:1.1}),t.P.emit(8,e.B,{tile:`leaf`,c:[`#a4ec5a`,`#5cb846`],s:.4,speed:4,g:4,spin:9,life:.5,add:0}),e.d.lean=i*.12}e.d.lean=0,t.boom(e,`leaf`,[`#a4ec5a`,`#e4f77a`,`#5cb846`],10)},async petals(e,t){t.st.dim(.2,1.1);let n=[`#ffb8d8`,`#ffe0ee`,`#ff8ac0`],r=e.a.c.height;t.glow(e.a,`#ff9ccb`),t.P.emit(44,e.Af,{tile:`petal`,c:n,s:.4,orbit:{r0:.7,r1:1.5,y0:.1,y1:r+.8,w:9},spin:6,life:.7,gap:.008,add:0}),await t.tw(.46,t=>{e.a.yaw=Z.io(t)*g8,e.a.off.y=Math.sin(t*J)*.5}),e.a.yaw=0,e.a.off.y=0,t.P.emit(54,e.A,{tile:`petal`,c:n,s:.46,to:e.B,land:.8,arc:1.1,wob:1,spin:9,life:.5,vary:.15,gap:.006,add:0}),await t.tw(.5,()=>{}),t.P.emit(34,e.Bf,{tile:`petal`,c:n,s:.5,orbit:{r0:.3,r1:2.1,y0:.4,y1:e.d.c.height+.4,w:10},spin:8,life:.7,add:0}),t.ring(e.B,{c:`#ff8ac0`,c2:`#fff0f7`,size:2.3,flat:!1}),t.boom(e,`petal`,n,18,1.1),t.st.kick(.16)},async dive(e,t){let n=e.a.c.height;t.P.emit(20,e.Af,{tile:`drop`,c:[`#8fd3ff`,`#e9fbff`],s:.3,circle:.8,up:5,g:9,stretch:.04,life:.6}),e.a.sq=1.3,t.show(`orb`,.72,e=>{t.tint(e,`#2f86d6`,`#c8f0ff`),e.material.uniforms.uK.value=.4,e.material.uniforms.uW.value=.7},(t,r)=>{t.position.copy(e.a.c.root.position).setY(e.a.c.root.position.y+n*.5),t.scale.setScalar(n*.68*Math.min(1,r*4)),t.material.uniforms.uA.value=.8}),await t.tw(.32,t=>{e.a.off.copy(e.dir).multiplyScalar(t*e.dist*.4),e.a.off.y=Z.out(t)*2.2,e.a.yaw=t*g8}),e.a.yaw=0,await t.tw(.24,r=>{e.a.off.copy(e.dir).multiplyScalar(e.dist*(.4+.6*r)-.9*r),e.a.off.y=2.2*(1-r*r)+.25*r,e.a.roll=r*g8,t.P.emit(2,y8.copy(e.Af).add(e.a.off).setY(e.a.off.y+n*.5),{tile:[`drop`,`glow`],c:[`#4aa9ea`,`#c8f0ff`],s:.35,speed:1,life:.4})}),e.a.roll=0,t.splash(e.B,40,1.35),t.puddle(e.Bf,1.9),t.ring(e.Bf,{c:`#58b4f0`,c2:`#ffffff`,size:3}),t.st.kick(.24),t.back(e,.42,.9)},async geyser(e,t){t.st.dim(.2,1.1),t.lean(e),t.glow(e.a,`#58b4f0`),t.puddle(e.Bf,1.5),t.st.kick(.1),await t.flow(.42,26,()=>t.P.emit(1,e.Bf,{tile:[`bubble`,`drop`],c:[`#a8e4ff`,`#e9fbff`],s:.35,circle:.8,up:2.2,g:4,life:.4}));let n=e.d.c.height+2;for(let[r,i,a,o]of[[.95,.6,`#1d6fc4`,`#8fd9ff`],[.55,.95,`#4ab4ee`,`#ffffff`]])t.show(`beam`,.85,n=>{t.tint(n,a,o),n.position.copy(e.Bf)},(e,t)=>{let a=Z.back(C8(t*4)),o=r*(1-Z.in(C8(t*1.7-.7)))*(1+Math.sin(t*55)*.06);e.scale.set(o,n*a,o),e.material.uniforms.uA.value=i});t.P.emit(60,y8.copy(e.Bf).setY(1.6),{tile:[`drop`,`dot`],c:[`#4aa9ea`,`#c8f0ff`,`#ffffff`],s:.32,speed:2.6,up:4.5,g:11,stretch:.03,life:.8,gap:.006,floor:!0}),await t.tw(.32,t=>{e.d.off.y=Math.sin(t*J/2)*.95,e.d.yaw=t*1.2}),t.splash(e.B,26,1.2),t.st.kick(.3),t.tw(.25,t=>{e.d.off.y=.95*(1-t*t),e.d.yaw=1.2*(1-t)}).then(()=>{e.d.off.y=e.d.yaw=0,t.dust(e.Bf,5)})},async claws(e,t){t.glow(e.a,`#ff8a2e`),await t.dash(e,1,.2,.7);for(let n=0;n<2;n++){let r=n?-1:1;for(let n of[-1,0,1])t.slash(y8.copy(e.B).addScaledVector(e.side,n*.22).clone().add(x8.set(0,n*.24,0)),`#ff6a1e`,{turn:r*.8,size:1.15,core:`#fff0a8`,sec:.3});t.P.emit(12,e.B,{tile:`flame`,c:[`#ffe07a`,`#ff8a2e`],c2:`#e03a1e`,s:.5,speed:3.5,up:1,life:.45,add:.35}),e.d.jolt.copy(e.side).multiplyScalar(r*.15),await t.tw(.15,t=>{e.a.yaw=r*Math.sin(t*J)*.6})}e.a.yaw=0,e.d.jolt.set(0,0,0),t.boom(e,`flame`,[`#ffe07a`,`#ff8a2e`,`#ff5a24`],16),t.smoke(e.B,4),t.st.kick(.16),t.back(e)},async star(e,t){t.st.dim(.6,1.2),t.lean(e),t.glow(e.a,`#ff7a2a`);let n=e.B.clone().addScaledVector(e.dir,-1.2).add(Y(-1.6,5,0)),r=Y();t.light(e.B,`#ff9a4a`,14,.7),await t.show(`orb`,.62,e=>{t.tint(e,`#fff0a0`,`#ff5a1e`),e.material.uniforms.uK.value=1,e.material.uniforms.uW.value=1},(i,a)=>{r.lerpVectors(n,e.B,a*a),i.position.copy(r),i.scale.setScalar(.35+a*.35),i.rotation.x=a*9,t.P.emit(2,r,{tile:[`flame`,`glow`],c:[`#ffe07a`,`#ff8a2e`],c2:`#c8281a`,s:.85,speed:.7,life:.5,add:.35}),t.P.emit(1,r,{tile:`spark`,c:`#fff6d8`,s:.4,speed:1.6,spin:6,life:.6,add:.6})}),t.st.flash(`#ffd08a`,.45,.25),t.crack(e.Bf,2.3,`#3a2018`,`#ff7a2a`),t.boom(e,`flame`,[`#ffe07a`,`#ff8a2e`,`#ff5a24`],34,1.6),t.ring(e.Bf,{c:`#ff7a2a`,c2:`#fff0a8`,size:4}),t.debris(e.Bf,9),t.smoke(e.B,8),t.st.kick(.42)},async livedash(e,t){t.st.dim(.35,.8),t.glow(e.a,`#ffe45a`);let n=[0,.3,.62,1].map((t,n)=>e.dir.clone().multiplyScalar(t*(e.dist-1.15)).addScaledVector(e.side,[0,1.2,-1.2,0][n])),r=Y(0,e.a.c.height*.45,0);t.sparks(e.A,8,3),await t.tw(.12,t=>{e.a.jolt.x=Math.sin(t*70)*.05}),e.a.jolt.x=0;for(let i=1;i<4;i++)t.bolt(e.Af.clone().add(n[i-1]).add(r),e.Af.clone().add(n[i]).add(r),{sec:.35,w:.3,jag:.25,n:6}),await t.tw(.085,t=>{e.a.off.lerpVectors(n[i-1],n[i],t),e.a.sq=1.2}),t.P.emit(5,y8.copy(e.Af).add(e.a.off).add(r),{tile:`spark`,c:[`#ffffff`,`#ffe45a`],s:.4,speed:3,spin:8,life:.3,add:.6});t.light(e.B,`#ffd24a`,14,.35),t.sparks(e.B,24,6),t.pow(e,`#ffe45a`,1),t.st.kick(.16),t.back(e,.34,.8)},async ball(e,t){t.st.dim(.55,1.3),t.glow(e.a,`#ffe45a`),t.lean(e,.3);let n=Y();t.show(`orb`,.95,e=>{t.tint(e,`#fffbd0`,`#ffb01e`),e.material.uniforms.uK.value=.85,e.material.uniforms.uW.value=1},(r,i)=>{let a=Z.io(C8(i/.9));n.lerpVectors(e.A,e.B,a),n.y+=Math.abs(Math.sin(a*J*2.5))*.75,r.position.copy(n),r.scale.setScalar(.25+a*.4+Math.sin(i*60)*.03),r.rotation.y=i*12,h8()<.5&&t.P.emit(1,n,{tile:[`spark`,`glow`],c:[`#fffbd0`,`#ffd42e`],s:.5,speed:2.4,spin:7,life:.3,add:.6})});for(let e=0;e<6;e++)await t.tw(.135,()=>{}),t.bolt(n.clone(),n.clone().add(y8.randomDirection().multiplyScalar(1.1)),{sec:.13,w:.16,jag:.3,n:5});await t.tw(.08,()=>{}),t.st.flash(`#fffbe0`,.5,.22),t.light(e.B,`#ffe48a`,26,.5);for(let n=0;n<5;n++){let r=n/5*g8;t.bolt(e.B,e.Bf.clone().add(Y(Math.cos(r)*1.7,.1,Math.sin(r)*1.7)),{sec:.3,w:.22,jag:.4,n:6})}t.sparks(e.B,30,7),t.ring(e.Bf,{c:`#ffd42e`,c2:`#ffffff`,size:3}),t.st.kick(.26)},async snowroll(e,t){t.lean(e),await t.props(`rock`,1,.72,e=>e.material.color.set(`#eefaff`),(n,r)=>{let i=r*r*.75+r*.25,a=.4+i*1.35;n.position.lerpVectors(e.Af,e.Bf,.12+i*.83).setY(a*.45+Math.abs(Math.sin(r*9))*.12),n.scale.setScalar(a),n.rotation.set(0,Math.atan2(e.dir.x,e.dir.z),0),n.rotateX(r*15),t.P.emit(1,y8.copy(n.position).setY(.15),{tile:[`puff`,`flake`],c:[`#ffffff`,`#d8f3ff`],s:.45,up:.9,speed:.8,life:.45,a:.8,add:0})}),t.P.emit(24,e.B,{tile:`puff`,c:[`#ffffff`,`#dff4ff`],s:.75,e:1.5,speed:3.4,drag:2.6,life:.6,add:0}),t.boom(e,`flake`,[`#ffffff`,`#a8e8fa`],24,1.2),t.ring(e.Bf,{c:`#a8e8fa`,c2:`#ffffff`,size:2.6}),e.d.sq=.65,t.st.kick(.24)},async coldsnap(e,t){t.st.dim(.3,1.2),t.glow(e.a,`#bdf0ff`),t.P.emit(22,e.A,{tile:`flake`,c:`#ffffff`,s:.34,orbit:{r0:1.4,r1:.1,y0:0,y1:0,w:7},life:.3,add:.4}),await t.tw(.26,()=>{});let n=e.A.distanceTo(e.B),r=e.B.clone().sub(e.A).normalize();for(let[i,a,o,s]of[[.34,.6,`#4aa3d0`,`#bdf0ff`],[.15,1,`#c8f4ff`,`#ffffff`]])t.show(`beam`,.5,n=>{t.tint(n,o,s),n.position.copy(e.A),n.quaternion.setFromUnitVectors(_8,r)},(e,t)=>{let r=i*Math.min(1,t*9)*(1-Z.in(C8(t*1.7-.7)));e.scale.set(r,n*Math.min(1,t*7),r),e.material.uniforms.uA.value=a});await t.flow(.3,14,()=>t.P.emit(1,e.B,{tile:[`flake`,`puff`],c:`#e8faff`,s:.5,speed:2,spin:4,life:.45,add:.2}));let i=e.d.c.height;await t.show(`orb`,.46,n=>{t.tint(n,`#8fdcf2`,`#ffffff`),n.position.copy(e.Bf).setY(i*.5),n.material.uniforms.uK.value=.5,n.material.uniforms.uW.value=.4},(t,n)=>{let r=Z.back(C8(n*3));t.scale.set((i*.5+.35)*r,(i*.6+.3)*r,(i*.5+.35)*r),t.material.uniforms.uA.value=.85,e.d.jolt.x=n>.6?Math.sin(n*90)*.05:0}),e.d.jolt.x=0,t.shatter(e.B,40),t.spikes(e,`spike`,6,1,.5,[`#c9f1ff`,`#a6e2f7`]),t.ring(e.B,{c:`#8fdcf2`,c2:`#ffffff`,size:2.4,flat:!1}),t.st.flash(`#eafaff`,.35,.2),t.st.kick(.26)},async boulder(e,t){e.a.sq=.7,t.dust(e.Af,5),await t.tw(.12,()=>{}),t.lean(e,.7),await t.props(`rock`,1,.7,e=>e.material.color.set(`#96704c`),(n,r)=>{let i=.1+.85*r*(.55+.45*r);n.position.lerpVectors(e.Af,e.Bf,i).setY(.62+Math.abs(Math.sin(r*J*2.5))*.65*(1-r)),n.scale.setScalar(1.35*Math.min(1,r*6)),n.rotation.set(0,Math.atan2(e.dir.x,e.dir.z),0),n.rotateX(r*17),Math.sin(r*J*2.5)**2<.04&&(t.dust(y8.copy(n.position).setY(.05),1,.6),t.st.kick(.07))}),t.pow(e,`#ffe9c4`,1.2),t.debris(e.B,14),t.dust(e.Bf,12,.8),t.st.kick(.3),e.d.sq=.7},async crystals(e,t){t.st.dim(.3,1.2),e.a.sq=.65,t.ring(e.Af,{c:`#ff9ae0`,c2:`#ffffff`,size:2}),await t.tw(.12,()=>{});let n=[`#ff9ae0`,`#8ad8ff`,`#c9a6ff`,`#ffe08a`];t.props(`spike`,14,1.05,(t,r)=>{let i=r>8,a=(r-9)/5*g8;t.material.color.set(n[r%4]),t.material.opacity=.95,t.s=i?X(.95,1.4):.45+r*.07,t.at=i?e.Bf.clone().add(Y(Math.cos(a)*.95,0,Math.sin(a)*.95)):e.Af.clone().addScaledVector(e.dir,.9+r/9*(e.dist-1.4)).addScaledVector(e.side,r%2?.28:-.28),t.position.copy(t.at),t.rotation.set(X(-.35,.35),r,X(-.35,.35))},(e,r,i)=>{let a=i<9?i*.036:.35,o=Z.back(C8((r-a)/.1))*(1-Z.in(C8((r-.75)/.25)));e.scale.set(e.s*.9,Math.max(.001,e.s*o),e.s*.9),r>a&&!e.done&&(e.done=1,t.P.emit(4,e.at,{tile:`shard`,c:[n[i%4],`#ffffff`],s:.28,speed:2.6,up:2,g:7,spin:7,life:.5,add:.4}),t.st.kick(.06))}),await t.tw(.42,()=>{}),t.light(e.B,`#ffb0ec`,16,.5),t.P.emit(30,e.B,{tile:[`shard`,`spark`],c:n,s:.42,speed:5.5,g:6,spin:8,life:.6,add:.4}),t.crack(e.Bf,2,`#4a3524`,`#ff9ae0`),t.st.kick(.3),e.d.off.y=0},async shade(e,t){t.st.dim(.55,1.2),t.glow(e.a,`#5a2a9e`);let n=e=>t.show(`disc`,.7,n=>{t.tint(n,`#160a2a`,`#5a2a9e`),n.position.copy(e).setY(.03),n.scale.setScalar(1.3)},(e,t)=>{e.material.uniforms.uK.value=Math.sin(t*J)*.9,e.material.uniforms.uA.value=.9}),r=e=>t.P.emit(14,e,{tile:[`puff`,`glow`],c:[`#3a1d6a`,`#8a4ad8`],s:.6,e:1.5,circle:.6,up:1.5,life:.5,a:.8,add:.1});n(e.Af),r(e.Af),await t.tw(.24,t=>{e.a.scale=1-Z.in(t)*.97,e.a.yaw=t*4}),t.P.emit(18,e.Af,{tile:`glow`,c:`#6a34b8`,s:.5,to:e.Bf,arc:.05,life:.25,gap:.006,add:.2}),await t.tw(.2,()=>{});let i=e.Bf.clone().addScaledVector(e.dir,.2).addScaledVector(e.side,1.35);n(i),r(i),e.a.off.copy(i).sub(e.Af),await t.tw(.16,t=>{e.a.scale=.03+Z.back(t)*.97,e.a.yaw=4+t*(J+.6-4)}),e.a.scale=1,t.slash(e.B,`#a03aff`,{turn:.9,size:1.5,core:`#ffe0ff`}),t.slash(e.B,`#5a1fb0`,{turn:-.7,size:1.4,core:`#e0b0ff`}),await t.tw(.12,()=>{}),t.boom(e,`glow`,[`#d49aff`,`#8a4ad8`],14),t.st.kick(.18),t.tw(.18,()=>{}).then(()=>{r(i),e.a.yaw=0,e.a.off.set(0,0,0),r(e.Af),e.a.sq=.75})},async stars(e,t){t.st.dim(.7,1.4),t.glow(e.a,`#c98aff`),t.lean(e,.25);let n=e.B.clone().add(Y(-.8,3.4,0)),r=[`#fff3a8`,`#ffc8f4`,`#a8e0ff`,`#ffffff`];t.P.emit(34,n,{tile:`spark`,c:r,s:.36,box:Y(2,.4,1.2),speed:.1,spin:2,life:1,gap:.008,add:.6}),await t.tw(.3,t=>{e.a.off.y=Math.sin(t*J)*.5}),e.a.off.y=0;for(let n=0;n<9;n++){let i=e.B.clone().add(Y(X(-.7,.7),X(-.5,.4),X(-.5,.5))),a=i.clone().add(Y(-1.1,3.1,.3));t.P.emit(1,a,{tile:`spark`,c:r[n%4],s:.95,sv:0,e:.8,to:i,life:.24,vary:0,spin:9,add:.5}),t.P.emit(6,a,{tile:`glow`,c:r[n%4],s:.32,to:i,life:.28,gap:.012,add:.5}),t.tw(.24,()=>{}).then(()=>{t.P.emit(6,i,{tile:[`spark`,`dot`],c:r,s:.34,speed:4,spin:6,life:.35,add:.5}),t.st.kick(.05),e.d.sq=.9}),await t.tw(.065,()=>{})}await t.tw(.2,()=>{}),t.light(e.B,`#e0a8ff`,22,.5),t.boom(e,`spark`,[`#fff3a8`,`#c98aff`,`#ffc8f4`],24,1.2),t.ring(e.B,{c:`#a964ea`,c2:`#ffffff`,size:2.4,flat:!1}),t.st.kick(.2)},async sunblade(e,t){t.st.dim(.45,1.1),t.glow(e.a,`#ffd24a`);let n=Y(),r=Y(),i=t.show(`beam`,.72,e=>t.tint(e,`#ffab2a`,`#ffffff`),(i,a)=>{n.copy(e.a.c.root.position).addScaledVector(e.dir,.35).setY(e.a.c.root.position.y+e.a.c.height*.75);let o=a<.55?0:Z.in(C8((a-.55)/.22));r.copy(_8).multiplyScalar(Math.cos(o*1.75-.3)).addScaledVector(e.dir,Math.sin(o*1.75-.3)).normalize(),i.position.copy(n),i.quaternion.setFromUnitVectors(_8,r);let s=.12*(1-Z.in(C8(a*5-4)));i.scale.set(s,2.5*Z.back(C8(a*3.5)),s),i.material.uniforms.uA.value=1,h8()<.6&&t.P.emit(1,y8.copy(n).addScaledVector(r,X(.4,2.5)),{tile:`spark`,c:[`#fffbe0`,`#ffd24a`],s:.35,speed:.6,life:.4,add:.6})});await t.tw(.38,t=>{e.a.off.copy(e.dir).multiplyScalar((e.dist-1.9)*Z.io(t)),e.a.off.y=Math.sin(t*J/2)*.9}),await t.tw(.16,t=>{e.a.off.y=.9*(1-t*t)}),t.slash(e.B,`#ffb93d`,{turn:1.5,size:1.7,core:`#ffffff`,w:.3}),t.light(e.B,`#ffcf5a`,26,.45),t.st.flash(`#fff3c0`,.35,.2),t.boom(e,`spark`,[`#fffbe0`,`#ffd24a`],22,1.2),t.crack(e.Bf,1.8,`#5a3a1c`,`#ffd24a`),t.st.kick(.28),i.then(()=>t.back(e))},async prism(e,t){t.st.dim(.65,1.4),t.glow(e.a,`#ffd24a`);let n=[`#ff5a6a`,`#ffb03a`,`#fff06a`,`#6ae08a`,`#5ab8ff`,`#b07aff`],r=t=>{let n=t/6*g8+.5;return e.B.clone().add(Y(Math.cos(n)*2,1.7,Math.sin(n)*1.5))};t.lean(e,.3);for(let i=0;i<6;i++){let a=r(i),o=e.B.clone().sub(a),s=o.length();o.normalize(),t.P.emit(1,a,{tile:`glow`,c:n[i],s:1,sv:0,life:.9-i*.06,vary:0,add:.6}),t.P.emit(1,a,{tile:`shard`,c:`#ffffff`,s:.5,sv:0,life:.9-i*.06,vary:0,spin:3,add:.4}),t.tw(.12,()=>{}).then(()=>t.show(`beam`,.72-i*.05,e=>{t.tint(e,n[i],n[i]),e.position.copy(a),e.quaternion.setFromUnitVectors(_8,o)},(e,t)=>{let n=.13*Math.min(1,t*8)*(1-Z.in(C8(t*3-2)));e.scale.set(n,s*Math.min(1,t*6),n),e.material.uniforms.uA.value=.95})),await t.tw(.06,()=>{})}await t.flow(.34,18,r=>t.P.emit(1,e.B,{tile:[`spark`,`glow`],c:n[r%6],s:.5,speed:3,spin:6,life:.4,add:.5})),t.st.flash(`#ffffff`,.55,.3),n.forEach((n,r)=>t.tw(r*.035,()=>{}).then(()=>t.ring(e.B,{c:n,c2:`#ffffff`,size:1.5+r*.45,flat:!1,sec:.5,w:.2}))),t.P.emit(46,e.B,{tile:[`spark`,`shard`,`glow`],c:n,s:.48,speed:7.5,drag:2.4,spin:7,life:.7,add:.45}),t.light(e.B,`#ffffff`,30,.5),t.st.kick(.36)},async lullaby(e,t){let n=[`#f0c8ff`,`#ffe08a`,`#a8d8ff`,`#ffb8d8`];t.P.emit(13,e.A,{tile:`note`,c:n,s:.62,sv:.25,e:1,to:e.B,land:.9,arc:.7,wob:.55,life:.95,vary:.08,gap:.045,add:.05,rot:.15}),t.P.emit(26,e.A,{tile:[`glow`,`spark`],c:n,s:.24,to:e.B,land:1,arc:.7,wob:.7,life:1,gap:.02,add:.5}),await t.tw(.92,t=>{e.a.lean=Math.sin(t*g8*1.5)*.14,t>.6&&(e.d.lean=Math.sin(t*g8*1.5)*.1*(t-.6)*2)}),e.a.lean=e.d.lean=0}},gx={atk:[`#ff7a4a`,`#ffc08a`],def:[`#4a9af0`,`#a8dcff`],spd:[`#f0b81e`,`#fff0a0`]},_x=class{constructor(e){this.st=e,this.root=new bt,this.P=new tx,this.root.add(this.P.mesh),this.free={},this.used=new Set,this.t=0,this.warm=0,sx??={},this.veil=new L(new cr(2,2),new M({uniforms:{uC:{value:new P},uA:{value:0}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`void main() { gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`uniform vec3 uC; uniform float uA; void main() { gl_FragColor = vec4(uC, uA);
#include <colorspace_fragment>
}`})),this.veil.frustumCulled=!1,this.veil.renderOrder=30,this.root.add(this.veil),this.lamp=new fe(`#fff`,0,9,1.3),this.root.add(this.lamp)}attach(e){this.reset(),e.add(this.root),this.warm||(this.warm=4,this.warmers=[...Object.keys(cx),`bolt`].map(e=>{let t=this.get(e);return t.scale.setScalar(1e-4),t}))}get(e){let t=this.free[e]?.pop();if(!t){if(e===`bolt`)t=function(){let e=new yt,t=new Float32Array(540),n=new Float32Array(360),r=new Uint16Array(540);for(let e=0;e<ux;e++)n[e*4+2]=1;e.setAttribute(`position`,new Ti(t,3).setUsage(fa)),e.setAttribute(`normal`,new Ti(new Float32Array(540),3)),e.setAttribute(`uv`,new Ti(n,2)),e.setIndex(new Ti(r,1).setUsage(fa));let i=new L(e,(sx.boltM??=rx(`float d = abs(vUv.x * 2. - 1.); float core = 1. - smoothstep(.2, .34, d); o = vec4(mix(uC, uC2, core), uA * max(core, (1. - smoothstep(.45, .6, d)) * .9 + pow(1. - d, 1.5) * .3));`)).clone());return i.frustumCulled=!1,i.renderOrder=11,i.draw=(n,i)=>{let a=0,o=0;for(let{pts:e,w:s}of n)for(let n=0;n<e.length&&a<ux;n++){let c=e[Math.max(0,n-1)],l=e[Math.min(e.length-1,n+1)];y8.copy(l).sub(c),b8.copy(i).sub(e[n]),x8.crossVectors(y8,b8).normalize().multiplyScalar(s*(e.arc?Math.sin((n+.35)/(e.length-.3)*J):e.taper?1-n/e.length*.8:1)),t.set([e[n].x-x8.x,e[n].y-x8.y,e[n].z-x8.z,e[n].x+x8.x,e[n].y+x8.y,e[n].z+x8.z],a*6),n&&r.set([a*2-2,a*2-1,a*2,a*2,a*2-1,a*2+1],o++*6),a++}e.setDrawRange(0,o*6),e.attributes.position.needsUpdate=e.index.needsUpdate=!0},i}();else{let[n,r]=cx[e]();t=new L(n,r.clone()),r.uniforms?.map&&(t.material.uniforms.map.value=r.uniforms.map.value),r.isShaderMaterial?t.renderOrder=lx.includes(e)?3:8:t.castShadow=!0}t.kind=e}return t.position.set(0,0,0),t.rotation.set(lx.includes(e)?-J/2:0,0,0),t.scale.setScalar(1),t.visible=!0,t.done=0,t.material.uniforms?.uA&&(t.material.uniforms.uA.value=1),this.used.add(t),this.root.add(t),t}put(e){this.used.delete(e)&&(e.removeFromParent(),(this.free[e.kind]??=[]).push(e))}reset(){for(let e of[...this.used])this.put(e);this.warmers=null,this.P.clear(),this.lamp.intensity=0,this.veil.material.uniforms.uA.value=0,this.veil.visible=!1}update(e){this.t+=e,this.P.update(e);for(let e of this.used)e.material.uniforms?.uT&&(e.material.uniforms.uT.value=this.t);this.warmers&&--this.warm<=0&&(this.warm=1,this.warmers.forEach(e=>this.put(e)),this.warmers=null)}tw(e,t){return this.st.tween(e,t)}tint(e,t,n){e.material.uniforms.uC.value.copy(T8(t)),e.material.uniforms.uC2.value.copy(T8(n))}face(e){e.quaternion.copy(this.st.cam.quaternion)}async show(e,t,n,r){let i=this.get(e);n(i),r(i,0),await this.tw(t,e=>r(i,e)),this.put(i)}async props(e,t,n,r,i){let a=Array.from({length:t},()=>this.get(e));a.forEach(r),a.forEach((e,t)=>i(e,0,t)),await this.tw(n,e=>a.forEach((t,n)=>i(t,e,n))),a.forEach(e=>this.put(e))}flow(e,t,n){let r=0;return this.tw(e,e=>{for(;r<Math.floor(e*t);)n(r++,e)})}glow(e,t){e.c.flash((this.tone??=new P).copy(T8(t)).multiplyScalar(.28))}light(e,t,n,r){this.lamp.color.set(t),this.lamp.position.copy(e).add(y8.set(-.6,1,1.4));let i=this.lampId=(this.lampId||0)+1;this.tw(r,e=>{i===this.lampId&&(this.lamp.intensity=n*(1-e)*(.85+Math.sin(e*70)*.15))})}ring(e,{c:t=`#fff`,c2:n=`#fff`,size:r=2,sec:i=.45,flat:a=!0,w:o=.45}={}){this.show(`ring`,i,r=>{this.tint(r,t,n),r.position.copy(e),a?r.position.y=e.y+.05:this.face(r),r.material.uniforms.uW.value=o},(e,t)=>{e.scale.setScalar(r),e.material.uniforms.uK.value=.08+Z.out(t)*.88,e.material.uniforms.uA.value=(1-t)*1.3})}crack(e,t,n,r=n){this.show(`crack`,1.6,i=>{this.tint(i,n,r),i.position.copy(e).setY(.035),i.rotation.z=h8()*g8,i.scale.setScalar(t),i.material.uniforms.uW.value=.75},(e,t)=>{e.material.uniforms.uK.value=Math.min(1.1,t*9),e.material.uniforms.uA.value=Math.min(.85,(1-t)*2.2),r!==n&&(e.material.uniforms.uW.value=.75*(1-C8(t*1.7)))})}vary(e){let t;do t=Math.floor(h8()*e);while(t===this.was);return this.was=t}slash(e,t,{turn:n=.7,size:r=1.2,sec:i=.26,core:a=`#ffffff`,w:o=.2}={}){let s=this.st.cam.quaternion,c=Y(1,0,0).applyQuaternion(s),l=Y(0,1,0).applyQuaternion(s),u=e.clone().addScaledVector(Y(0,0,1).applyQuaternion(s),.7),d=Math.cos(n),f=Math.sin(n);return this.whip(e=>{let t=C8(e*2-.8),n=Z.out(C8(e*2)),i=[];for(let e=0;e<=14;e++){let a=(t+(n-t)*e/14)*2-1,o=a*r,s=(.35-a*a*.45)*r;i.push(u.clone().addScaledVector(c,o*d-s*f).addScaledVector(l,o*f+s*d))}return i.arc=!0,i},i,o,t,a)}whip(e,t,n,r,i){let a=this.get(`bolt`),o=this.st.cam.position;return this.tint(a,r,i),a.draw([{pts:e(0),w:n}],o),this.tw(t,t=>{a.draw([{pts:e(t),w:n}],o),a.material.uniforms.uA.value=Math.min(1,(1-t)*4)}).then(()=>this.put(a))}dash(e,t=1,n=.2,r=.5,i=.12){let a=n>.15?this.vary(4):0;a&&(n*=1.45);let o=(e.dist-1.3)*t,s=e.a.off,c=s.dot(e.dir),l=h8()<.5?1:-1;return this.tw(i,t=>{s.copy(e.dir).multiplyScalar(c+(-.45-c)*Z.out(t)),e.a.sq=1-.2*t}).then(()=>(e.a.sq=1.18,this.dust(e.Af,3,.35),this.tw(n,t=>{s.copy(e.dir).multiplyScalar(-.45+(o+.45)*t*t),s.y=Math.sin(t*J)*r*(a===1?2.4:a===2?.5:1),a===1?e.a.roll=Z.io(t)*g8:a===2?s.addScaledVector(e.side,Math.sin(t*g8)*.85*l):a===3&&(e.a.yaw=Z.io(t)*g8*l)}).then(()=>{a&&(e.a.roll=e.a.yaw=0)})))}back(e,t=.3,n=.45){let r=e.a.off,i=r.clone();this.tw(t,e=>{r.lerpVectors(i,v8,Z.io(e)),r.y+=Math.sin(e*J)*n}).then(()=>r.set(0,0,0))}lean(e,t=.5,n=.4){e.a.sq=.84;let r=this.vary(4),i=h8()<.5?1:-1;if(r)return this.tw(n,n=>{e.a.off.copy(e.dir).multiplyScalar(n<.3?-.22*n/.3:-.22+(t+.22)*Math.sin((n-.3)/.7*J)),r===1?e.a.off.y=Math.sin(n*J)*.7:r===2?(e.a.yaw=Z.io(n)*g8*i,e.a.off.y=Math.sin(n*J)*.2):e.a.lean=Math.sin(n*g8)*.24*(e.who===`me`?1:-1)}).then(()=>{e.a.off.set(0,0,0),e.a.lean=0,r===2&&(e.a.yaw=0)});this.tw(n,n=>{e.a.off.copy(e.dir).multiplyScalar(n<.3?-.22*n/.3:-.22+(t+.22)*Math.sin((n-.3)/.7*J))}).then(()=>e.a.off.set(0,0,0))}pow(e,t,n=1){let r=y8.copy(e.B).addScaledVector(e.dir,-.5).clone();this.P.emit(1,r,{tile:`burst`,c:`#ffffff`,c2:t,s:1.7*n,sv:0,e:1.35,life:.2,vary:0,spin:2}),this.P.emit(12,r,{tile:[`spark`,`dot`],c:[t,`#ffffff`,`#ffd675`],s:.3*n,speed:6*n,drag:3,life:.4,spin:5}),this.ring(r,{c:t,c2:`#ffffff`,size:1.5*n,flat:!1,sec:.28})}boom(e,t,n,r,i=1){this.P.emit(1,e.B,{tile:`glow`,c:n[0],s:2.6*i,sv:0,e:1.3,life:.26,vary:0,a:.85,add:.5}),this.P.emit(r,e.B,{tile:t,c:n,s:.46,e:.3,speed:5.2*i,up:1.2,g:5,drag:1.6,spin:t===`flame`?0:9,life:.6}),this.ring(e.B,{c:n[1],c2:n[0],size:1.6*i,flat:!1,sec:.32})}dust(e,t,n=.5){this.P.emit(t,e,{tile:`puff`,c:[`#e9d6b2`,`#cdb48a`],s:n,e:1.6,spread:.3,out:2.2,up:.9,drag:3,life:.6,a:.8,add:0})}smoke(e,t){this.P.emit(t,e,{tile:`puff`,c:[`#5a4a48`,`#7d6a64`],s:.55,e:2.2,spread:.5,up:1.7,speed:.4,life:.9,delay:.08,a:.5,add:0})}sparks(e,t,n=5.5){this.P.emit(t,e,{tile:[`streak`,`spark`],c:[`#ffffff`,`#ffe45a`,`#ffc21e`],s:.3,speed:n,up:1.5,g:8,stretch:.05,life:.45,add:.5}),this.P.emit(1,e,{tile:`glow`,c:`#ffe45a`,s:2.4,sv:0,life:.25,a:.8,add:.6})}splash(e,t,n=1){this.P.emit(t,e,{tile:[`drop`,`drop`,`dot`],c:[`#4aa9ea`,`#9fdcff`,`#e9fbff`],s:.3*n,e:.6,speed:4*n,up:3.4*n,g:12,stretch:.035,life:.65,floor:!0,add:.05}),this.P.emit(5,e,{tile:`puff`,c:`#eafaff`,s:.7*n,e:1.7,speed:1.4,life:.4,a:.65})}puddle(e,t){this.show(`disc`,1.4,n=>{this.tint(n,`#3f9ae0`,`#a4e0ff`),n.position.copy(e).setY(.03),n.scale.setScalar(t)},(e,t)=>{e.material.uniforms.uK.value=Z.out(C8(t*4))*.85,e.material.uniforms.uA.value=Math.min(.55,(1-t)*1.2)})}shatter(e,t){this.P.emit(t,e,{tile:`shard`,c:[`#ffffff`,`#a8e8fa`,`#7fd0ee`],s:.4,e:.5,speed:5,up:1,g:9,spin:9,life:.55,floor:!0})}debris(e,t){let n=Array.from({length:t},()=>({v:Y().randomDirection().multiplyScalar(X(2,4.6)),s:X(.16,.4)}));this.props(`rock`,t,.75,(e,t)=>{e.material.color.set(t%2?`#a98058`:`#7a583c`),n[t].v.y=Math.abs(n[t].v.y)+2},(t,r,i)=>{let a=r*.75;t.position.copy(e).addScaledVector(n[i].v,a),t.position.y=Math.max(.08,t.position.y-8.5*a*a),t.rotation.set(a*11+i,a*8,i),t.scale.setScalar(Math.max(.001,n[i].s*Math.min(1,(1-r)*3)))})}spikes(e,t,n,r,i,a){let o=e.d.c.height;this.props(t,n,i,(i,s)=>{let c=s/n*g8+X(-.15,.15),l=r*X(.8,1.25),u=X(.25,.6);i.material.color.set(a[s%a.length]),t===`spike`&&(i.material.opacity=.93),i.position.set(e.Bf.x+Math.cos(c)*l,0,e.Bf.z+Math.sin(c)*l),i.quaternion.setFromUnitVectors(_8,y8.set(Math.cos(c)*u,1,Math.sin(c)*u).normalize()),t===`thorn`&&i.rotateY(-c+J),i.s=X(.6,1)*(o*.55+.25),i.w=s*.009},(e,t)=>{let n=Z.back(C8((t-e.w)*7))*(1-Z.in(C8((t-.7)/.3)));e.scale.set(e.s*(.5+n*.5),Math.max(.001,e.s*n),e.s*(.5+n*.5))})}fireball(e,t,n,r,i){this.tw(t,()=>{}).then(()=>{let t=Y();this.show(`orb`,n,e=>{this.tint(e,`#fff0a0`,`#ff7a24`),e.material.uniforms.uK.value=1,e.material.uniforms.uW.value=.8},(n,a)=>{t.lerpVectors(e.A,e.B,a).addScaledVector(e.side,Math.sin(a*J)*i),t.y+=Math.sin(a*J)*.7,n.position.copy(t),n.scale.setScalar(r),this.P.emit(1,t,{tile:`flame`,c:[`#ffe07a`,`#ff8a2e`],c2:`#d8301a`,s:r*2.3,up:.8,speed:.4,life:.4,add:.35}),this.P.emit(1,t,{tile:`glow`,c:`#ffb43a`,s:r*1.6,life:.25,add:.5})}).then(()=>this.P.emit(5,e.B,{tile:`flame`,c:`#ffb43a`,c2:`#e03a1e`,s:.4,speed:3,life:.35}))})}bolt(e,t,{sec:n=.3,w:r=.2,jag:i=.5,n:a=9,forks:o=0,c:s=`#ffae00`}={}){let c=0,l=this.get(`bolt`),u=this.st.cam.position;this.tint(l,s,`#ffffff`);let d=()=>{let n=dx(e,t,i,a),s=[{pts:n,w:r}];for(let e=0;e<o;e++){let e=n[1+Math.floor(h8()*(a-2))],t=e.clone().add(y8.randomDirection().multiplyScalar(X(.8,1.7)));t.y=Math.max(.1,t.y-.5);let o=dx(e,t,i*.45,4);o.taper=!0,s.push({pts:o,w:r*.55})}l.draw(s,u)};return d(),this.tw(n,e=>{e>c&&(c=e+.05/n,d()),l.material.uniforms.uA.value=e<.55?1:(1-e)/.45}).then(()=>this.put(l))}play(e,t,n,r){let i=this.st,a=e===`me`?`foe`:`me`,o=i.rig[e],s=i.rig[a];hx[r]||(r=mx(t,n));let c=o.at.clone(),l=s.at.clone(),u=l.clone().sub(c).setY(0),d=u.length();return u.normalize(),hx[r]({who:e,a:o,d:s,Af:c,Bf:l,A:i.mid(e).addScaledVector(u,.6).addScaledVector(_8,o.c.height*.2),B:i.mid(a),dir:u,dist:d,side:Y(-u.z,0,u.x),pal:fx[t]||fx.Plain},this)}status(e,t){let n=this.st.rig[e];if(!n)return Promise.resolve();let r=n.at,i=n.c.height,a=this.st.mid(e),o=Y(.75,i*.3,.6),s=/^(atk|def|spd)?(\+|-|up|down)$/.exec(t);if(s){let e=s[2]===`+`||s[2]===`up`,[t,c]=gx[s[1]]||(e?gx.atk:gx.def);return this.glow(n,t),n.sq=e?1.16:.82,this.ring(r,{c:t,c2:c,size:1.9,sec:.55}),this.show(`beam`,.8,e=>{this.tint(e,t,c),e.position.copy(r),e.scale.set(1,i+.7,1)},(e,t)=>{e.material.uniforms.uA.value=Math.sin(t*J)*.42}),this.P.emit(11,a,{tile:`up`,c:[t,c],s:.46,e:.9,box:o,v:Y(0,e?1.9:-1.6,0),rot:e?0:J,life:.75,gap:.045,add:0}),this.tw(.7,()=>{})}return t===`heal`?(this.glow(n,`#8ff08a`),this.P.emit(12,a,{tile:`plus`,c:[`#8ff08a`,`#d4ffc8`,`#ffffff`],s:.36,e:.8,box:o,up:1.8,life:.85,gap:.03,add:.1}),this.P.emit(14,r,{tile:`glow`,c:`#a8ff9a`,s:.4,circle:.8,up:2.4,life:.8,gap:.02,add:.5}),this.ring(r,{c:`#7be07a`,c2:`#f0ffe8`,size:1.8,sec:.6})):t===`burn`?(this.glow(n,`#ff6a2a`),this.P.emit(26,r,{tile:`flame`,c:[`#ffe07a`,`#ff8a2e`],c2:`#d8301a`,s:.6,circle:.7,up:3.2,life:.6,gap:.012,add:.35}),this.smoke(a,5),this.tw(.4,e=>{n.jolt.x=Math.sin(e*50)*.08*(1-e)})):t===`sleep`?(n.sq=.8,this.P.emit(7,a.clone().setY(i),{tile:`z`,c:[`#ffffff`,`#c9d6ff`],s:.55,e:1.5,spread:.5,v:Y(.5,1.2,0),life:1.1,gap:.09,add:.05}),this.P.emit(8,a,{tile:`bubble`,c:`#c9c4ff`,s:.6,box:o,up:.8,life:.9,gap:.05,a:.7})):(t===`wake`||t===`cure`)&&(n.sq=1.25,this.glow(n,`#fff3c0`),this.P.emit(14,a,{tile:`spark`,c:[`#fff6c8`,`#ffffff`],s:.42,spread:.6,speed:2.6,spin:4,life:.6,add:.4})),this.tw(.6,()=>{})}loop(e,t){if((e.tick=(e.tick||0)-t)>0)return;let n=e.c.height;y8.copy(e.at).setY(n*.95);let r=x8.copy(y8);if(e.status===`sleep`)e.tick=.62,this.P.emit(1,r.add(b8.set(.3,.05,.2)),{tile:`z`,c:`#ffffff`,c2:`#b8c6ff`,s:.34,sv:.1,e:2,v:b8.set(.42,.72,0),life:1.9,vary:0,rot:X(-.3,.1),add:0});else if(e.status===`burn`){e.tick=.055;let t=this.st.cam.position,i=(e.size||2)*.5;this.P.emit(1,r.setY(n*X(.1,.75)),{tile:`flame`,c:[`#ffd24a`,`#ff9a2e`],c2:`#e0401e`,s:.44,circle:i,turn:Math.atan2(t.z-e.at.z,t.x-e.at.x)+X(-1.5,1.5),up:1.3,life:.6,add:.05}),h8()<.12&&this.P.emit(1,r,{tile:`puff`,c:`#6a5a58`,s:.3,e:2.4,up:1.3,life:1,a:.35,add:0})}}};Object.keys(hx).filter(e=>ir[e]);var vx=Math.random,yx=Math.PI,bx=(e=0,t=0,n=0)=>new z(e,t,n),xx=e=>e===`me`?`foe`:`me`,Sx=bx(),Cx=bx(),wx={me:bx(-1.9,0,1.9),foe:bx(2.1,0,-2.1)},Tx={me:[bx(-4.15,0,.85),bx(-2.2,0,-.9)],foe:[bx(4.35,0,-3.1),bx(2.9,0,-4.7)]},Ex=[[`#58aef0`,`#d8f3ff`,`#fff6c4`,.3,`#9fd0c8`,`#79b865`],[`#4f9bb0`,`#cfeadf`,`#fff3cf`,.24,`#7fb3ae`,`#3f7f68`],[`#f09a5a`,`#ffeec4`,`#fff2c0`,.16,`#e6a878`,`#c9794c`],[`#7fb2e0`,`#eef8ff`,`#ffffff`,.22,`#c3d9ea`,`#9dbdd4`],[`#2a2560`,`#a878b8`,`#ffd9a0`,.1,`#6b5f9c`,`#453d78`],[`#5a8fd8`,`#ffd9c4`,`#fff0c0`,.12,`#6fb7c8`,`#3f9fa8`]],e5={sad:[`sad`,`hurt`]},t5=typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches?.25:1;function n5(e,t){let n=document.createElement(`canvas`);n.width=n.height=e,t(n.getContext(`2d`),e);let r=new aa(n);return r.colorSpace=o,r.anisotropy=4,r}var r5,i5=()=>r5??={blob:n5(128,(e,t)=>{let n=e.createRadialGradient(64,64,6,64,64,62);n.addColorStop(0,`#000000c8`),n.addColorStop(.55,`#00000070`),n.addColorStop(1,`#00000000`),e.fillStyle=n,e.fillRect(0,0,t,t)}),ground:(()=>{let e=n5(512,(e,t)=>{e.fillStyle=`#f4f4f4`,e.fillRect(0,0,t,t);for(let n=0;n<260;n++){let r=vx()*t,i=vx()*t,a=8+vx()*38;e.fillStyle=vx()<.5?`#ffffff30`:`#c4c8b820`;for(let o of[-t,0,t])for(let s of[-t,0,t])e.beginPath(),e.ellipse(r+o,i+s,a,a*.6,n,0,7),e.fill()}});return e.wrapS=e.wrapT=m,e.repeat.set(9,9),e})(),pad:n5(512,(e,t)=>{e.translate(t/2,t/2);let n=(t,n)=>{e.beginPath();for(let r=0;r<=90;r++){let i=r/90*yx*2,a=t+Math.sin(i*7)*n+Math.sin(i*13+1)*n*.7;e.lineTo(Math.cos(i)*a,Math.sin(i)*a)}e.closePath()};e.fillStyle=`#ffffff66`,n(246,5),e.fill(),e.fillStyle=`#ffffff`,n(228,4),e.fill(),e.fillStyle=`#00000012`,n(120,6),e.fill(),e.strokeStyle=`#fffdf0`,e.lineWidth=9,e.beginPath(),e.arc(0,0,196,0,7),e.stroke(),e.lineWidth=4,e.strokeStyle=`#0000001e`,e.beginPath(),e.arc(0,0,178,0,7),e.stroke(),e.beginPath(),e.arc(0,0,212,0,7),e.stroke();for(let t=0;t<12;t++)e.save(),e.rotate(t*yx/6),e.translate(0,-150),e.fillStyle=`#00000020`,e.beginPath(),e.moveTo(0,-13),e.lineTo(9,0),e.lineTo(0,13),e.lineTo(-9,0),e.fill(),e.restore()}),glow:n5(128,(e,t)=>{let n=e.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,`#ffffffff`),n.addColorStop(.2,`#ffffff90`),n.addColorStop(.5,`#ffffff28`),n.addColorStop(1,`#ffffff00`),e.fillStyle=n,e.fillRect(0,0,t,t)})},a5=([e,t,n,r])=>new M({side:1,depthWrite:!1,fog:!1,uniforms:{uTop:{value:new P(e)},uLow:{value:new P(t)},uSun:{value:new P(n)},uDir:{value:bx(.28,r,-1).normalize()},uN:{value:0},uStar:{value:0},uDim:{value:0},uT:{value:0}},vertexShader:`varying vec3 vD; void main() { vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`uniform vec3 uTop, uLow, uSun, uDir; uniform float uN, uStar, uDim, uT; varying vec3 vD;
    float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    void main() { vec3 d = normalize(vD); float y = clamp(d.y * 1.9 + .02, 0., 1.); vec3 top = mix(uTop, vec3(.012, .02, .085), uN), low = mix(uLow, vec3(.075, .085, .24), uN); vec3 c = mix(low, top, pow(y, .62));
      float s = max(dot(d, uDir), 0.); vec3 sun = mix(uSun, vec3(.75, .85, 1.), uN); c = mix(c, sun, pow(s, 7.) * .34 * (1. - uN * .6)); c += sun * pow(s, 60.) * .28; c = mix(c, sun, smoothstep(mix(.9968, .9982, uN), mix(.9975, .9986, uN), s));
      vec2 g = vec2(atan(d.x, -d.z) * 34., d.y * 42.), i = floor(g); float r = hash(i); vec2 o = fract(g) - .5 - (vec2(hash(i + 3.), hash(i + 7.)) - .5) * .7; float st = step(.8, r) * smoothstep(.09, .0, length(o)) * (.55 + .45 * sin(uT * 2. + r * 90.)); c += st * max(uStar, uN) * smoothstep(.05, .3, d.y);
      gl_FragColor = vec4(c * (1. - uDim * .72), 1.);
      #include <colorspace_fragment>
    }`}),o5=[{every:.34,o:{tile:[`petal`,`glow`],c:[`#fff6d0`,`#ffd8e6`,`#ffffff`],s:.13,e:.9,v:bx(.5,.12,.15),speed:.25,spin:1.5,life:6,a:.85}},{every:.26,o:{tile:`glow`,c:[`#eaff9a`,`#fff0a0`],s:.2,e:.8,speed:.35,up:.15,life:4.5,add:.7}},{every:.15,o:{tile:[`glow`,`streak`],c:[`#fff0c8`,`#f4cf90`],s:.12,e:1,v:bx(1.6,.1,.3),speed:.2,stretch:.25,life:5,a:.7}},{every:.05,o:{tile:[`dot`,`glow`,`flake`],c:`#ffffff`,s:.12,e:1,v:bx(.35,-.85,.1),speed:.2,spin:1,life:5.5,a:.9,add:.1},y:2.4},{every:.2,o:{tile:`glow`,c:[`#ffd27a`,`#ffb0e0`,`#c9b0ff`],s:.2,e:.4,up:.7,speed:.15,life:5.5,add:.7},y:-.8},{every:.24,o:{tile:`glow`,c:[`#9ff2e4`,`#fff0b8`,`#ffd0c0`],s:.17,e:.7,v:bx(.3,.15,0),speed:.25,up:.25,life:5,add:.6}}],s5=class{constructor(){this.free=[],this.live=[]}show(e,t,n,{size:r=1,fill:i=`#ffffff`,edge:a=`#272140`,star:s=null,sec:c=.95}={}){let l=this.free.pop();if(!l){let e=document.createElement(`canvas`);e.width=384,e.height=256;let t=new aa(e);t.colorSpace=o,l=new nt(new da({map:t,depthTest:!1,depthWrite:!1,fog:!1})),l.g=e.getContext(`2d`),l.renderOrder=25}let u=l.g;if(u.setTransform(1,0,0,1,0,0),u.clearRect(0,0,384,256),u.translate(192,128),u.lineJoin=`round`,u.textAlign=`center`,u.textBaseline=`middle`,s){u.beginPath();for(let e=0;e<24;e++){let t=e/24*yx*2,n=e%2?.7:1;u.lineTo(Math.cos(t)*178*n,Math.sin(t)*118*n)}u.closePath(),u.fillStyle=s,u.strokeStyle=a,u.lineWidth=10,u.stroke(),u.fill()}let d=s?112:128;u.font=`700 ${d}px Fredoka, "Trebuchet MS", sans-serif`;let f=u.measureText(n).width,p=s?230:330;f>p&&(d*=p/f,u.font=`700 ${d}px Fredoka, "Trebuchet MS", sans-serif`),u.strokeStyle=a,u.lineWidth=d*.24,u.strokeText(n,0,d*.07),u.fillStyle=a,u.fillText(n,0,d*.12),u.fillStyle=i,u.fillText(n,0,d*.03),l.material.map.needsUpdate=!0,l.t=0,l.sec=c,l.size=r,l.at=t.clone(),l.dx=(vx()-.5)*.3,l.material.opacity=1,l.position.copy(t),l.scale.setScalar(.001),e.add(l),this.live.push(l)}update(e){for(let t=this.live.length-1;t>=0;t--){let n=this.live[t];n.t+=e;let r=n.t/n.sec;if(r>=1){n.removeFromParent(),this.live.splice(t,1),this.free.push(n);continue}let i=n.t<.22?Z.back(n.t/.22)*(1+Math.sin(n.t/.22*yx)*.35):1;n.scale.set(1.5*n.size*i,n.size*i,1),n.position.set(n.at.x+n.dx*r,n.at.y+Math.abs(Math.sin(Math.min(1,r*2.2)*yx))*.3+Z.out(r)*.55,n.at.z),n.material.opacity=Math.min(1,(1-r)*4)}}clear(){for(let e of this.live)e.removeFromParent(),this.free.push(e);this.live.length=0}},c5=class{constructor(){this.cam=new fr(38,1,.1,160),this.actors={},this.rig={},this.people={},this.tweens=[],this.scenes={},this.t=0,this.shake=0,this.stop=0,this.fx=new _x(this),this.pops=new s5,this.now={orbit:0,lift:0,push:0,dimmed:0},this.goal={orbit:0,lift:0,push:0},this.hold=0,this.look=bx(),this.lookGoal=bx(),this.base={p:bx(-3.7,3.3,8.6),l:bx(.2,.75,-.2),key:``},this.fit=null,this.dimT=0,this.dimTo=0,this.lightGeo=new cr(1,1)}enter(e,{hero:t=null,trainer:n=null,night:r=0}={}){this.reset(),this.zi=e,this.scene=this.scenes[e]??=this.build(e),this.night=C8(Number(r)||0),this.fx.attach(this.scene),this.pads(!0),this.mood(),this.join(`me`,t),this.join(`foe`,n),this.base.key=``,this.fit=null,this.now.orbit=.62*t5,this.now.lift=.9*t5,this.now.push=.12*t5,this.speed=1.5,this.hold=0,this.shake=0,this.stop=0;for(let e=0;e<24;e++)this.mote(vx()*3)}build(e){let t=R[e],n=Ex[e],r=new pe,i=i5(),a=r.userData;r.background=null,r.fog=new se(n[1],18,58),a.haze=new P(n[1]).lerp(new P(n[5]),.42),a.sky=new L(new le(110,32,20),a5(n)),a.sky.renderOrder=-10,a.sky.frustumCulled=!1,a.sky.material.uniforms.uStar.value=e===4?.9:0,r.add(a.sky),a.hemi=new et(`#ffffff`,t.ground,1),a.hemi.userData.base=e===4?1.9:2.2;let o=a.sun=new rt(`#fff0d0`,2.4);o.position.set(-5,9,5),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-8,right:8,top:8,bottom:-8}),o.shadow.normalBias=.04,r.add(a.hemi,o),a.lamp=new fe(`#ffb84d`,0,13,1.2),a.lamp.position.set(.6,2.4,-4.2),r.add(a.lamp);let s=new L(new h(48,48),new ia({color:t.ground,map:i.ground}));s.rotation.x=-yx/2,s.receiveShadow=!0,r.add(s),a.pads=[];for(let e of[`me`,`foe`]){let n=new L(new cr(4.3,4.3),new ia({color:t.dirt,map:i.pad,transparent:!0,depthWrite:!1}));n.rotation.x=-yx/2,n.rotation.z=e===`me`?.3:0,n.position.copy(wx[e]).y=.012,n.receiveShadow=!0,n.renderOrder=1,r.add(n),a.pads.push(n)}let c=new P(n[5]),l=new P(n[4]),u=new P(n[1]),d=e>=2&&e<5;a.hills=[[62,15,5,1.3,0],[50,10,6,4.1,.5],[39,5.5,8,2.2,1]].map(([t,n,i,a,o],s)=>{let f=l.clone().lerp(c,o).lerp(u,[.42,.22,.1][s]),p=new L(function(e,t,n,r,i){let a=[],o=[];for(let s=0;s<=120;s++){let c=-yx*1.12+s/120*yx*1.24,l=(Math.sin(c*n+r)*.5+Math.sin(c*n*2.3+r*2)*.3+Math.sin(c*n*4.1+r*3)*(i?.3:.1)+1)/2,u=t*(.35+.65*(i?Math.abs(l*2-1)*.6+l*.5:l));a.push(Math.cos(c)*e,-1,Math.sin(c)*e,Math.cos(c)*e,u,Math.sin(c)*e),s<120&&o.push(s*2,s*2+2,s*2+1,s*2+1,s*2+2,s*2+3)}let s=new yt;return s.setAttribute(`position`,new _t(a,3)),s.setIndex(o),s}(t,n,i,a+e*1.7,d),(e=>new M({side:2,uniforms:{uC:{value:new P},uLow:{value:new P},uH:{value:e}},vertexShader:`varying float vY; void main() { vY = position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`uniform vec3 uC, uLow; uniform float uH; varying float vY; void main() { gl_FragColor = vec4(mix(uLow, uC * (.94 + .1 * vY / uH), smoothstep(-.2, uH * .55, vY)), 1.);
#include <colorspace_fragment>
}`}))(n));return p.userData.c=f.clone(),p.renderOrder=-8+s,r.add(p),p});let f=new A(1,2),p=a.clouds=new ta(f,new Ci({color:`#ffffff`,fog:!1,transparent:!0,opacity:.9}),35),m=new En;a.clouds.userData.c=new P(`#ffffff`).lerp(u,e===4?.75:e===2?.35:.12);for(let e=0;e<7;e++){let t=-2.75+e*.36+vx()*.16,n=15+vx()*13,r=1.7+vx()*1.7;for(let i=0;i<5;i++){let a=(i-2)*1.05;m.compose(bx(Math.cos(t)*72-Math.sin(t)*a*r,n+vx()*.5,Math.sin(t)*72+Math.cos(t)*a*r),new Se,bx(1,.62,1).multiplyScalar(r*(1.15-Math.abs(i-2)*.27))),p.setMatrixAt(e*5+i,m)}}p.frustumCulled=!1,p.renderOrder=-9,r.add(p),a.lights=[];for(let[e,t]of[[-3.3,-4.7],[5.9,-1.5]]){let n=new bt,o=new ia({color:`#7a5338`}),s=new L(new ur(.07,.1,2.1,7),o),c=new L(new tn(.62,.08,.08),o);s.position.y=1.05,c.position.set(.22,2.02,0),s.castShadow=c.castShadow=!0;let l=y();l.scale.setScalar(1.25),l.position.set(.44,1.6,0);let u=new nt(new da({map:i.glow,color:`#ffb54a`,blending:2,depthWrite:!1,fog:!1}));u.position.copy(l.position),u.renderOrder=6,n.add(s,c,l,u),n.position.set(e,0,t),n.rotation.y=e>0?yx:0,r.add(n),a.lights.push(u)}let g=new ra,_=[[`tree_default`,`tree_oak`,`tree_fat`],[`tree_pineRoundA`,`tree_pineTallB`,`tree_pineDefaultA`],[`rock_tallA`,`cactus_tall`,`rock_tallH`],[`tree_pineRoundA`,`stone_tallB`,`tree_pineDefaultA`],[`stone_tallB`,`statue_column`,`stone_tallD`],[`palm`,`palm`,`rock_tallC`]][e];for(let e=0;e<50;e++){let n=-2.85+vx()*3.05,r=10+vx()*14;g.add(_[e%3],t,Math.cos(n)*r+2,Math.sin(n)*r-1,2.6+vx()*1.8,vx()*6)}for(let n=0;n<90;n++){let r=(vx()-.5)*22,i=3-vx()*14;Math.hypot(r-2.1,i+2.1)<2.5||Math.hypot(r+1.9,i-1.9)<2.6||Object.values(Tx).flat().some(e=>Math.hypot(e.x-r,e.z-i)<.7)||g.add(n%3?`grass`:e===0?[`flower_yellowA`,`flower_redA`,`flower_purpleA`][n%9/3]:e===1?[`mushroom_redGroup`,`plant_bush`,`rock_smallA`][n%9/3]:e===5?`glimmer`:e>=3?`stone_smallB`:`rock_smallA`,t,r,i,1.6+vx(),vx()*6)}return g.build(r),a.leaves=new vm(r,g.lists,{n:34,near:40}),r}mood(){let e=this.scene.userData,t=this.night,n=this.now.dimmed,r=1-n*.8;e.sky.material.uniforms.uN.value=t,e.sky.material.uniforms.uDim.value=n,e.hemi.intensity=e.hemi.userData.base*(1-t*.42)*r,e.hemi.color.set(`#ffffff`).lerp(l5.set(`#93a4ff`),t*.75),e.sun.intensity=2.4*(1-t*.55)*r,e.sun.color.set(`#fff0d0`).lerp(l5.set(`#a9bcff`),t),this.scene.fog.color.copy(e.haze).lerp(l5.set(`#232857`),t*.92).multiplyScalar(1-n*.72),e.hills.forEach((e,r)=>{e.material.uniforms.uLow.value.copy(this.scene.fog.color),e.material.uniforms.uC.value.copy(e.userData.c).lerp(l5.set([`#252b5e`,`#1e2450`,`#171d42`][r]),t*.93).multiplyScalar(1-n*.68)}),e.clouds.material.color.copy(e.clouds.userData.c).lerp(l5.set(`#3a4380`),t*.9).multiplyScalar(1-n*.65);let i=.35+t*.65+(this.zi===4?.35:0);e.lamp.position.set(.6,this.party?2.6:2.4,this.party?3.4:-4.2),e.lamp.intensity=(this.party?9:t*26+(this.zi===4?12:0))*(.94+Math.sin(this.t*9)*.06),e.lights.forEach((e,t)=>{e.scale.setScalar(1.3+i*1.7+Math.sin(this.t*7+t*2)*.06),e.material.opacity=Math.min(1,i)})}mote(e=0){let t=o5[this.zi],n=this.fx.P,r=n.n;n.emit(1,Sx.set((vx()-.5)*15,.6+vx()*3.4+(t.y||0)*.6,3-vx()*10),t.o),n.n>r&&(n.all[r].t=e)}pads(e){for(let t of this.scene.userData.pads)t.visible=e}join(e,t){if(!t?.root)return;let n=t.root;this.people[e]={p:t,keep:{parent:n.parent,pos:n.position.clone(),rot:n.rotation.clone(),scale:n.scale.clone(),vis:n.visible,speed:t.speed},act:null,k:0,shadow:this.blob(.62)},t.speed=0,n.visible=!0,n.scale.setScalar(1.06),this.scene.add(n),this.place()}place(){for(let e in this.people){let{p:t,shadow:n}=this.people[e],r=Tx[e][+!!this.tall],i=wx[xx(e)];t.root.position.copy(r),t.root.rotation.set(0,Math.atan2(i.x-r.x,i.z-r.z)+(e===`me`?.25:-.35),0),n.position.copy(r).y=.02}}act(e,t,n=.9){let r=this.people[e];r&&(r.own=typeof r.p.emote==`function`&&(e5[t]||[t]).some(e=>![!1,0].includes(r.p.emote(e))),r.act=t,r.k=0,r.sec=n)}pose(e,t){let{p:n}=e;if(n.update?.(t),!e.act)return;e.k+=t/e.sec;let r=Math.min(1,e.k),i=Math.sin(r*yx),a=e.own?null:n.arms;if(e.act===`cheer`){if(n.root.position.y=Math.abs(Math.sin(r*yx*3))*.22*!e.own,a)for(let e of[0,1])a[e].rotation.x=-2.7*Math.min(1,i*3),a[e].rotation.z=(e?1:-1)*.35}else if(e.act===`sad`&&a){for(let e of[0,1])a[e].rotation.x=-2.2*i;n.root.rotation.x=.22*i}else e.act===`throw`&&a?a[1].rotation.x=r<.4?-r*2.5*2.9+.6:-2.3+(r-.4)*3.6:e.act===`point`&&a&&(a[1].rotation.x=-1.5*Math.min(1,i*2.5));e.k>=1&&(e.act=null,n.root.position.y=0,n.root.rotation.x=0)}hand(e){let t=this.people[e];return t?t.p.root.position.clone().add(bx(.3,1.35,.2)):e===`me`?bx(-3.6,1.2,4.4):bx(4.6,1.3,-3.6)}blob(e){let t=new L(this.lightGeo,this.blobMat??=new Ci({map:i5().blob,transparent:!0,depthWrite:!1,fog:!1,opacity:.55}));return t.rotation.x=-yx/2,t.scale.setScalar(e*2),t.renderOrder=2,t.position.y=.02,this.scene.add(t),t}put(e,t,n,r){this.actors[e]?.dispose(),this.rig[e]?.shadow.removeFromParent();let i=this.actors[e]=new sn(t,1.6*B[t].size**.8,n,r),a=wx[xx(e)];return i.home=Math.atan2(a.x-wx[e].x,a.z-wx[e].z)+(e===`foe`?-.18:.12),this.rig[e]={c:i,at:wx[e].clone(),off:bx(),jolt:bx(),yaw:0,roll:0,lean:0,scale:1,sq:1,sqv:0,status:null,shadow:this.blob(C8((i.p?.width||1)*i.height*.55,.7,1.5))},this.rigUp(this.rig[e],0),this.scene.add(i.root),this.fit=null,i}rigUp(e,t){let{c:n}=e,r=e.status===`sleep`?.93+Math.sin(this.t*1.8)*.025:1;t&&(e.sqv+=((r-e.sq)*260-e.sqv*15)*t,e.sq=C8(e.sq+e.sqv*t,.45,1.6)),n.root.position.copy(e.at).add(e.off).add(e.jolt),n.root.rotation.set(0,n.home+e.yaw,e.lean),n.root.scale.setScalar(Math.max(.001,e.scale));let i=1/Math.sqrt(e.sq),a=n.height/2;n.body.scale.set(i,e.sq,i),n.body.rotation.x=e.roll,n.body.position.z=-Math.sin(e.roll)*a,e.roll&&(n.body.position.y+=a*(1-Math.cos(e.roll)));let o=C8(1-Math.max(0,n.root.position.y)*.28,.25,1)*Math.min(1,e.scale);e.shadow.position.set(n.root.position.x,.022,n.root.position.z),e.shadow.scale.setScalar((e.size??=e.shadow.scale.x)*o+.001),e.shadow.visible=n.root.visible&&e.at.y>-.3}mid(e){let t=this.rig[e];return t.at.clone().add(t.off).add(Sx.set(0,t.c.height*.55+(t.c.flies?.18:0),0))}tween(e,t){return new Promise(n=>this.tweens.push({t:0,sec:Math.max(e,1e-4),fn:t,done:n}))}wait(e){return this.tween(e,()=>{})}setStatus(e,t){let n=this.rig[e];n&&n.status!==(t||null)&&(n.status=t||null,n.tick=0,n.c.pose(t===`sleep`?`sleep`:``))}status(e,t){return this.fx.status(e,t)}aim(e,t,n=.5,r=0,i=0){this.lookGoal.copy(e),this.goal.push=t*t5,this.goal.orbit=r*t5,this.goal.lift=i*t5,this.hold=n,this.speed=7}kick(e){this.shake=Math.max(this.shake,e*t5)}dim(e,t){this.dimTo=e,this.dimT=t}flash(e,t=.5,n=.25,r=0){let i=this.fx.veil,a=i.material.uniforms;a.uC.value.set(e),i.visible=!0;let o=this.flashId=(this.flashId||0)+1,s=t*(t5<1?.3:.75);this.tween(n,e=>{o===this.flashId&&(a.uA.value=s*(r?Math.sin(e*yx):(1-e)**1.6),e>=1&&(i.visible=!1))})}async appear(e,t,n=0,r=null){let i=this.rig[e],a=this.fx;i&&i.c.root.visible&&i.scale>.1&&await this.recall(e);let o=this.put(e,t,n,r),s=this.rig[e],c=s.at,l=e===`me`||this.people.foe?`#ffd675`:`#ffffff`;if(s.scale=0,o.root.visible=!1,xv(t),this.aim(c.clone().setY(.9),.14,.55),e===`me`||this.people.foe){this.act(e,`throw`,.55);let t=this.lantern(`#ffc24d`,1.25),n=this.hand(e),r=c.clone().setY(o.height*.6+.6);await this.tween(.32,e=>{t.position.lerpVectors(n,r,e),t.position.y+=Math.sin(e*yx)*1.1,t.rotation.set(e*9,e*6,0),a.P.emit(1,t.position,{tile:`spark`,c:`#ffd675`,s:.24,speed:.4,life:.35,spin:4})}),this.drop(t),this.beam(c,`#ffc24d`,`#fff8dc`,.75,o.height+2,.5),a.light(this.mid(e),`#ffc24d`,11,.5)}else a.P.emit(12,c,{tile:`leaf`,c:[R[this.zi].leaf,R[this.zi].leaf2],s:.42,speed:3.4,up:3.6,g:9,spin:9,life:.7,add:0}),a.dust(c,8,.6),s.off.y=1.5,this.tween(.3,e=>{s.off.y=1.5*(1-e*e)}).then(()=>{s.off.y=0,s.sq=.7,a.dust(c,6,.5)});o.root.visible=!0,bv(t,{side:e===`me`?-.4:.4}),(e===`me`||this.people.foe)&&o.flash(`#ffe6a0`),a.ring(c,{c:l,c2:`#ffffff`,size:2.3}),a.P.emit(18,this.mid(e),{tile:`spark`,c:[l,`#ffffff`],s:.36,speed:3.6,up:1,drag:2,spin:5,life:.6,add:.4}),s.sq=1.3,await this.tween(.32,e=>{s.scale=Math.max(.01,Z.back(e))}),s.scale=1,o.play(`Yes`,!0)||o.play(`Jump`,!0),this.wait(.7).then(()=>this.rest(o))}async entrance(e,t=0,n=!1,r=null){let i=B[e].type,a=Cr[i].color,o=this.fx,s=o.P;if(this.people.foe)return await this.appear(`foe`,e,t,r),this.close();let c=this.put(`foe`,e,t,r),l=this.rig.foe,u=l.at,d=u.clone().setY(c.height*.5),f=n?1.5:1;c.root.visible=!1,xv(e),this.aim(u.clone().setY(.8),.2,9,-.1);let p=()=>{l.off.set(0,0,0),l.yaw=l.lean=0,l.scale=1,l.sq=.62,this.kick(.17*f),o.dust(u,10,.6*f),o.ring(u,{c:`#ffffff`,c2:a,size:2.5*f})},m=e=>s.emit(9,e,{tile:`leaf`,c:[R[this.zi].leaf,R[this.zi].leaf2],s:.4,speed:3,up:3.4,g:9,spin:9,life:.7,add:0}),h=(e,t)=>this.tween(e,e=>{l.off.y=e<.55?-c.height+(c.height+t)*Z.out(e/.55):t*(1-((e-.55)/.45)**2)});if(n&&(this.dim(.55,1.4),this.flash(`#5a2a8a`,.5,.6),this.kick(.2),await this.wait(.35)),c.flies){c.root.visible=!0;let e=bx(3.2,4.4,-3.4);l.off.copy(e),await this.tween(.8,t=>{let n=1-Z.out(t);l.off.copy(e).multiplyScalar(n),l.off.x+=Math.sin(t*yx)*-1.3,l.lean=Math.sin(t*yx)*.45})}else if(i===`Stone`){for(let e=0;e<3;e++)this.kick(.08),o.dust(u,5,.4),await this.wait(.13);o.crack(u,1.5,`#5b4630`),c.root.visible=!0,s.emit(22,u,{tile:`shard`,c:[`#a07850`,`#6b5038`,`#d0ac7c`],s:.4,speed:4,up:4,g:10,spin:9,life:.8,floor:!0}),await h(.6,.9)}else if(i===`Water`)o.splash(u,12),this.beam(u,`#3f95d8`,`#dff6ff`,1,c.height+2.4,.6),await this.wait(.12),c.root.visible=!0,o.splash(u,26,1.3),await h(.6,1.1),o.splash(u,14);else if(i===`Leaf`||i===`Plain`){c.root.visible=!0;let e=bx(3.7,0,-1.9);l.yaw=.5;for(let[t,n,r]of[[1,.45,1],[.45,0,1.3]])m(u.clone().addScaledVector(e,t)),await this.tween(.36,i=>{l.off.copy(e).multiplyScalar(t+(n-t)*i),l.off.y=Math.sin(i*yx)*r,l.yaw=.5*(t+(n-t)*i)}),l.sq=.75;m(u)}else if(i===`Spark`)o.sparks(d,10),await this.wait(.22),this.flash(`#fff6c0`,.6,.25),this.beam(u,`#ffe45a`,`#ffffff`,.5,8,.4),o.sparks(d,26,7),c.root.visible=!0,await this.wait(.05);else{let[e,t,n]={Ember:[`flame`,`#ff6a2e`,`#ffe08a`],Frost:[`flake`,`#7fd0ee`,`#ffffff`],Light:[`spark`,`#ffc24d`,`#fffbe0`]}[i]||[`puff`,`#5b3a9a`,`#c9a0ff`],r=i===`Light`;this.beam(u,t,n,1.1,c.height+2.6,.9),o.light(d,t,12,.9),i===`Mystic`&&this.dim(.4,.8),s.emit(26,u,{tile:e,c:[t,n],s:.55,e:.3,circle:.9,up:3.4,speed:.7,spin:e===`flame`?0:4,life:.8,gap:.016,add:.4}),await this.wait(.2),c.root.visible=!0,l.scale=0,await this.tween(.6,e=>{l.scale=Math.max(.01,Z.back(e)),l.yaw=(1-Z.out(e))*5,r&&(l.off.y=2.4*(1-e*e))}),i===`Frost`&&o.shatter(d,18)}p(),bv(e,{side:.4}),s.emit(16,this.mid(`foe`),{tile:`spark`,c:[a,`#ffffff`],s:.36,speed:3.8,up:1,drag:2,spin:5,life:.6,add:.4}),c.play(`Yes`,!0)||c.play(`Jump`,!0),this.wait(1).then(()=>this.rest(c)),this.close()}close(){let e=this.actors.foe;this.aim(wx.foe.clone().setY(e.height*.5+(e.flies?.2:0)),C8(.72-e.height*.11,.4,.62),60,.12,-.25)}meet(){let e=this.people.foe;return e?(this.act(`foe`,`cheer`,1.4),this.aim(e.p.root.position.clone().setY(1.15),.55,60,.1,-.2),!0):!1}free(){this.hold=0}rest(e){(this.actors.me===e||this.actors.foe===e)&&e.idle()}async recall(e){let t=this.rig[e],n=this.mid(e),r=this.hand(e);t.c.flash(`#ffe6a0`),this.fx.P.emit(22,n,{tile:[`glow`,`spark`],c:[`#ffd675`,`#fff6d8`],s:.4,spread:.6,to:r,arc:.8,life:.42,gap:.008,add:.5}),await this.tween(.26,e=>{t.scale=1-Z.in(e),t.sq=1+e*.4}),t.c.root.visible=!1}lantern(e,t){let n=y(e);return n.scale.setScalar(t),this.scene.add(n),(this.props??=new Set).add(n),n}drop(e){e.removeFromParent(),this.props?.delete(e),e.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.dispose())})}beam(e,t,n,r,i,a){return this.fx.show(`beam`,a,r=>{this.fx.tint(r,t,n),r.position.copy(e)},(e,t)=>{e.scale.set(r*(1+t*.5),i,r*(1+t*.5)),e.material.uniforms.uA.value=(1-t)*.85})}async attack(e,t,n,r){let i=this.actors[e];this.last=t,this.lastPower=n,Sv(t,n);let a=n>70||!n&&r;n?i.play(`Bite_Front`,!0):i.play(`Yes`,!0)||i.play(`Dance`,!0),n&&this.aim(this.mid(xx(e)),a?.05:.08,.9,e===`me`?.07:-.07),await this.fx.play(e,t,n,r||mx(t,n)),this.wait(.25).then(()=>this.rest(i))}async hit(e,t,{dealt:n,eff:r=t?2:1,crit:i=!1}={}){let a=this.actors[e],o=this.rig[e],s=e===`foe`?1:-1,c=Sx.copy(wx[e]).sub(wx[xx(e)]).setY(0).normalize().clone(),l=o.at.clone().setY(e===`me`?a.height*.9:a.height+.35),u=r<1;if(a.flash(u?`#5a5250`:t?`#e0503c`:`#b8443a`),a.play(`HitRecieve`,!0),this.kick(t?.3:u?.06:.14),o.sq=t?.7:.82,t&&(this.stop=.075,this.aim(this.mid(e),e===`me`?.07:.22,.42),this.flash(`#fff4e0`,.2,.14),this.fx.ring(this.mid(e),{c:`#ffb54a`,c2:`#ffffff`,size:2.1,flat:!1,sec:.35})),n!=null){let t=i?{size:1.35,fill:`#ffffff`,edge:`#8a1f1a`,star:`#ff5a3c`,sec:1.15}:r>1?{size:1.3,fill:`#ffd23a`,edge:`#a3301c`,sec:1.1}:u?{size:.68,fill:`#d6dbe6`,edge:`#4a5068`,sec:.85}:{size:.95};e===`me`&&(t.size*=.72),this.pops.show(this.scene,l,String(n),t)}await this.tween(.34,e=>{let n=(1-e)**1.4;o.jolt.copy(c).multiplyScalar((t?.5:u?.12:.26)*n).addScaledVector(Cx.set(1,0,0),Math.sin(e*32)*.1*n),o.lean=-s*.16*n*(t?1.5:1)}),o.jolt.set(0,0,0),o.lean=0,this.rest(a)}async miss(e){let t=xx(e),n=this.actors[e],r=this.rig[t],i=this.rig[e],a=wx[t].clone().sub(wx[e]).normalize(),o=bx(-a.z,0,a.x).multiplyScalar(t===`foe`?1:-1);n.play(`Bite_Front`,!0),this.tween(.42,e=>{i.off.copy(a).multiplyScalar(Math.sin(e*yx)*1.5).setY(Math.sin(e*yx)*.35)}).then(()=>{i.off.set(0,0,0),this.rest(n)}),await this.wait(.1),this.fx.dust(r.at,5,.45),this.pops.show(this.scene,r.at.clone().setY(this.actors[t].height+.3),`Miss`,{size:.75,fill:`#eef2ff`,edge:`#4a5a8c`}),r.sq=.8,await this.tween(.4,e=>{let t=Math.sin(e*yx);r.off.copy(o).multiplyScalar(t*.95).setY(t*.3),r.lean=-t*.18}),r.off.set(0,0,0),r.lean=0,this.fx.dust(r.at,3,.35)}async faint(e){let t=this.actors[e],n=this.rig[e],r=this.fx,i=e===`foe`?1:-1;this.setStatus(e,null),this.act(e,`sad`,1.5),this.aim(n.at.clone().setY(.6),.2,1.2,.28*i);let a=t.play(`Death`,!0);t.flash(`#8a8a8a`),await this.tween(.45,e=>{a||(n.lean=Z.in(e)*1.35*i)}),r.dust(n.at,10,.6),this.kick(.08),r.P.emit(26,n.at,{tile:[`glow`,`spark`],c:[`#fff3c8`,`#ffd675`,`#ffffff`],s:.34,circle:.6,spread:.3,up:2.4,life:1.1,gap:.014,add:.5}),this.beam(n.at,`#ffe6a0`,`#ffffff`,.7,3.4,.75),t.flash(`#fff0c4`),t.flashT=9,await this.tween(.5,e=>{n.scale=1-Z.in(e),n.off.y=e*.25}),t.root.visible=!1,n.scale=.001}async victory(e=`me`){let t=this.actors[e],n=this.rig[e],r=this.fx;if(!t||!t.root.visible)return;this.setStatus(e,null),this.act(e,`cheer`,1.7),this.aim(n.at.clone().setY(t.height*.55),e===`me`?.1:.24,1.75,e===`me`?-.24:.3);let i=t.play(`Dance`),a=Math.atan2(this.cam.position.x-n.at.x,this.cam.position.z-n.at.z)-t.home,o=Math.atan2(Math.sin(a),Math.cos(a));r.P.emit(46,n.at.clone().setY(3.6),{tile:[`petal`,`dot`,`shard`],c:[`#ffc24d`,`#ff7a5a`,`#5cc4f2`,`#8edb52`,`#f0a0ff`],s:.22,e:.9,box:bx(2,.6,1.4),v:bx(0,-1,0),speed:.7,spin:7,life:2.4,gap:.02,add:0}),r.ring(n.at,{c:`#ffc24d`,c2:`#fff6d8`,size:2.6,sec:.6});for(let e=0;e<3;e++){let t=e===1;n.sq=.72,await this.tween(.36,e=>{n.off.y=Math.sin(e*yx)*(i?.35:.6),t&&(n.yaw=Z.io(e)*(o+yx*2))}),n.off.y=0,t&&(n.yaw=o),n.sq=.75,r.P.emit(7,n.at,{tile:`spark`,c:[`#ffd675`,`#ffffff`],s:.36,circle:.9,up:2.6,life:.6,spin:4,add:.4})}await this.wait(.4)}async catching(e,t,n,r){let i=this.actors.foe,a=this.rig.foe,o=this.fx,s=e===`bright`?`#fff0b0`:`#ffb93d`,c=this.lantern(s,1.9),l=this.hand(`me`),u=a.at.clone().setY(i.height+1.15),d=a.at.clone().setY(.33),f=a.status;this.setStatus(`foe`,null),this.act(`me`,`throw`,.7),c.visible=!1,await this.wait(this.people.me?.16:.01),c.visible=!0,r(`throw`),this.aim(a.at.clone().setY(1.7),.07,9),await this.tween(.52,e=>{c.position.lerpVectors(l,u,e),c.position.y+=Math.sin(e*yx)*.8,c.rotation.set(e*14,e*8,0),o.P.emit(1,c.position,{tile:[`spark`,`glow`],c:[`#ffd675`,`#fff6d8`],s:.3,speed:.5,life:.4,spin:4,add:.4})}),c.rotation.set(0,0,0),i.flash(`#ffcf66`),i.flashT=9,o.light(this.mid(`foe`),s,16,.9),this.dim(.3,.8);let p=u.y-.2;o.show(`cone`,.72,e=>{o.tint(e,`#ffc24d`,`#fffbe6`),e.position.copy(a.at).setY(.03)},(e,t)=>{let n=(i.height*.5+.55)*Math.min(1,t*6)*(1-Z.in(t));e.scale.set(n,p,n),e.material.uniforms.uA.value=Math.min(1,(1-t)*4)}),o.P.emit(44,a.at,{tile:[`glow`,`spark`,`streak`],c:[`#ffd675`,`#fff6d8`,`#ffb93d`],s:.32,orbit:{r0:1.5,r1:.1,y0:.1,y1:p,w:8},stretch:.03,life:.6,gap:.006,add:.5}),await this.tween(.2,e=>{a.jolt.x=Math.sin(e*40)*.05,c.position.y=u.y+Math.sin(e*yx)*.08}),a.jolt.x=0,await this.tween(.42,e=>{let t=Z.in(e);a.scale=1-t*.97,a.sq=1+e*.5,a.yaw=t*5,a.off.y=t*(p-.15)}),i.root.visible=!1,a.yaw=0,a.off.y=0,c.glass.material.color.set(`#ffffff`),o.ring(u,{c:`#ffc24d`,c2:`#ffffff`,size:1.5,flat:!1}),o.P.emit(16,u,{tile:`spark`,c:`#ffe9a8`,s:.4,speed:3.5,life:.4,spin:5,add:.4}),await this.wait(.1),c.glass.material.color.set(s),await this.tween(.26,e=>{c.position.lerpVectors(u,d,e*e)}),r(`step`),o.dust(a.at,5,.4),await this.tween(.2,e=>{c.position.y=d.y+Math.sin(e*yx)*.35}),this.aim(d,.36,9);let m=Math.min(3,t+ +!n),h=new P(s).multiplyScalar(.55),g=new P(`#fff8dc`);for(let e=0;e<m;e++)await this.tween(.3,e=>c.glass.material.color.set(s).lerp(h,e)),r(`shake`),this.goal.push=.38+e*.05,o.P.emit(4,d,{tile:`spark`,c:`#ffe08a`,s:.24,speed:1.6,up:1,life:.4,add:.4}),await this.tween(.42,e=>{c.rotation.z=Math.sin(e*12.5)*.42*(1-e*.5),c.position.x=d.x-c.rotation.z*.25,c.glass.material.color.copy(h).lerp(g,Math.sin(e*yx))}),c.rotation.z=0,c.position.x=d.x;n?(c.glass.material.color.set(`#fff2b8`),r(`caught`),this.act(`me`,`cheer`,1.4),this.dim(.35,.6),this.beam(a.at,`#ffc24d`,`#fffbe0`,.65,5,.9),o.light(d,`#ffd675`,14,.8),o.ring(a.at,{c:`#ffc24d`,c2:`#ffffff`,size:3,sec:.6}),o.ring(d,{c:`#ffc24d`,c2:`#ffffff`,size:1.7,flat:!1,sec:.4}),o.P.emit(40,d,{tile:[`spark`,`spark`,`glow`],c:[`#ffd675`,`#ffffff`,`#ffb93d`],s:.42,speed:4.5,up:3.5,g:5,drag:.8,spin:5,life:1,add:.35}),this.tween(.5,e=>{c.position.y=d.y+Math.sin(e*yx)*.5,c.rotation.y=Z.io(e)*yx*2}),await this.wait(.85),this.hold=.3,this.held=c):(r(`break`),o.P.emit(24,d,{tile:[`shard`,`spark`],c:[s,`#ffffff`,`#3b3350`],s:.36,speed:5,up:2,g:9,spin:9,life:.6}),o.ring(d,{c:`#ffb93d`,c2:`#ffffff`,size:2,flat:!1}),o.ring(a.at,{c:`#ffb93d`,c2:`#ffffff`,size:2.4}),this.kick(.16),this.drop(c),this.aim(this.mid(`foe`),.1,.3),i.root.visible=!0,a.sq=1.4,await this.tween(.32,e=>{a.scale=Math.max(.01,Z.back(e)),a.off.y=Math.sin(e*yx)*.6}),a.scale=1,a.off.y=0,i.flashT=.01,this.setStatus(`foe`,f))}async evolve(e,t,n,r=0,i=null){this.reset(),this.fx.attach(this.scene),this.solo=!0,this.base.key=``,this.now.orbit=.35*t5,this.now.push=0,this.speed=1.2,this.pads(!1);let a=this.fx,o=bx(),s=bx(0,1,0),c=this.put(`foe`,e,r,i),l=this.rig.foe,u=this.put(`me`,t,r,i),d=this.rig.me;for(let e of[l,d])e.at.set(0,0,0),e.c.home=-.3;u.root.visible=!1,this.dim(.62,5),c.play(`Yes`,!0),await this.wait(.7),n(`charge`);let f=e=>{e.mat?.emissive.set(`#ffe9b0`),e.flashT=99};a.show(`beam`,2.9,e=>{a.tint(e,`#ffb93d`,`#fff6d0`),e.position.set(0,0,0)},(e,t)=>{let n=1.25*Z.out(C8(t*2))*(1-Z.in(C8(t*5-4)));e.scale.set(n,9,n),e.material.uniforms.uA.value=.34+t*.3}),a.show(`disc`,2.9,e=>{a.tint(e,`#ffcf66`,`#fff8dc`),e.position.y=.03,e.scale.setScalar(2.6)},(e,t)=>{e.material.uniforms.uK.value=.8*Z.out(C8(t*3)),e.material.uniforms.uA.value=.55*Math.min(1,(1-t)*5)});let p=0,m=0;await this.tween(2.5,e=>{e>.12&&f(c),f(u);let t=Math.sin(e**2.4*58)<0&&e>.35;c.root.visible=!t,u.root.visible=t,t!==m&&(m=t,l.sq=d.sq=1.12),l.yaw=d.yaw=e*e*7,l.scale=d.scale=1+Math.sin(e*40)*.03*e,l.off.y=d.off.y=Z.io(e)*.45,e*2.5>p*.36&&(p++,((e,t)=>a.show(`ring`,1.1,e=>{a.tint(e,t,`#ffffff`),e.material.uniforms.uW.value=.14,e.material.uniforms.uK.value=.92},(e,t)=>{e.position.set(0,t*3.1,0),e.scale.setScalar(1.9-t*.9),e.material.uniforms.uA.value=Math.sin(t*yx)*1.1}))(0,[`#ffc24d`,`#ff9ad0`,`#8fd3ff`,`#b8ec6e`][p%4])),vx()<.75&&a.P.emit(1,o,{tile:[`glow`,`spark`],c:[`#ffd675`,`#fff6d8`,`#ffb8e0`],s:.34,orbit:{r0:2.6,r1:.3,y0:0,y1:2.6,w:6},life:.9,add:.5}),this.goal.push=e*.2*t5,this.hold=.2,this.lookGoal.copy(s),this.shake=Math.max(this.shake,e>.8?.06*t5:0)}),c.root.visible=!1,this.rig.foe.shadow.removeFromParent(),c.dispose(),delete this.actors.foe,delete this.rig.foe,u.root.visible=!0,d.yaw=0,d.scale=1,d.sq=1.45,u.flash(`#fff3cc`),u.flashT=.35,this.flash(`#fff8e0`,1.1,.7),this.dim(0,.01),this.kick(.25),n(`caught`),this.goal.push=0;for(let[e,t]of[[4.4,!0],[3,!1]])a.ring(t?o:s,{c:`#ffc24d`,c2:`#ffffff`,size:e,flat:t,sec:.7});a.P.emit(60,s,{tile:[`spark`,`glow`,`petal`],c:[`#ffd675`,`#ffffff`,`#ffb8e0`,`#a8e4ff`],s:.42,speed:6.5,up:1.5,g:2.5,drag:1.4,spin:5,life:1.5,add:.3}),u.play(`Dance`),await this.tween(.35,e=>{d.off.y=.45*(1-e*e)}),d.off.y=0,d.sq=.7,a.dust(o,8,.5),await this.wait(.7)}triumph(e){return this.actors.me?(this.setStatus(`me`,null),this.pops.clear(),this.flash(`#fff6d8`,1,.6),this.party=new d8(this,e)):null}reset(){this.party?.end(),this.party=null,this.tweens=[];for(let e in this.actors)this.actors[e].dispose();for(let e in this.rig)this.rig[e].shadow.removeFromParent();this.actors={},this.rig={},this.held=null;for(let e of[...this.props||[]])this.drop(e);this.fx.reset(),this.pops.clear(),this.solo=!1,this.stop=0,this.dimTo=this.dimT=this.now.dimmed=0,this.hold=0;for(let e in this.people){let{p:t,keep:n,shadow:r}=this.people[e],i=t.root;r.removeFromParent(),i.removeFromParent(),n.parent?.add(i),i.position.copy(n.pos),i.rotation.copy(n.rot),i.scale.copy(n.scale),i.visible=n.vis,t.speed=n.speed??0}this.people={}}clear(){this.reset()}frame(e){let t=this.base;if(this.solo){let n=e<1?1.45:1;t.p.set(0,1.9,7.6*n),t.l.set(0,1.15,0);return}let n=typeof innerWidth==`number`?innerWidth:1280,r=n/e,i=(Math.min(300,n*.46)+22)/n*2-1,a=1-104/r*2,o=this.probe??=new fr;o.fov=this.cam.fov,o.aspect=e,o.updateProjectionMatrix();let s=[`me`,`foe`].map(e=>{let t=this.rig[e];return{who:e,at:wx[e],h:(t?t.c.height:1.7)*1.12+(t?.c.flies?.25:0),w:t?C8((t.c.p?.width||1)*t.c.height*.5,.6,1.5):.8,x0:0,x1:0}}),c=this.tall?bx(-5.1,4,10.6):bx(-3.9,2.45,8.8),l=null;for(let e=.86;e<2&&!l;e+=.04)for(let t of[0,.12,.24,.36])for(let n of[.2,0,.4,-.3,.7])for(let r of[.95,.75,1.15,.5,1.4]){if(l)break;o.position.copy(c).applyAxisAngle(u5,t).multiplyScalar(e).add(Sx.set(n,r,-.2)),o.lookAt(n,r,-.2),o.updateMatrixWorld();let u=!0;for(let e of s){let t=9,n=-9,r=9,s=-9;for(let i of[-1,1])for(let a of[0,1])Sx.set(i*e.w,0,0).applyQuaternion(o.quaternion).add(e.at),Sx.y=a*e.h,Sx.project(o),t=Math.min(t,Sx.x),n=Math.max(n,Sx.x),r=Math.min(r,Sx.y),s=Math.max(s,Sx.y);(t<-.96||n>.96||r<-.93||s>.95||(e.who===`foe`?t<i&&s>a:n>-i&&r<-a))&&(u=!1),e.x0=t,e.x1=n}!this.tall&&e<1.3&&s[0].x1>s[1].x0&&(u=!1),u&&(l=[o.position.clone(),bx(n,r,-.2)])}l??=[c.clone().multiplyScalar(1.5).add(bx(.2,.75,-.2)),bx(.2,.75,-.2)],this.fit={p:l[0],l:l[1]}}update(e,t){if(!this.scene)return;let n=e;this.stop>0&&(this.stop-=e,e*=.06),this.t+=e;let r=this.scene.userData;Ei?.value.set(0,0,99);for(let t in this.actors)this.actors[t].update(e);for(let t in this.people)this.pose(this.people[t],e);let i=this.tweens;this.tweens=[];for(let t of i){t.t+=e;let n=Math.min(1,t.t/t.sec);t.fn(n),n<1?this.tweens.push(t):t.done()}for(let t in this.rig){let n=this.rig[t];this.rigUp(n,e),n.status&&n.c.root.visible&&this.fx.loop(n,e)}(this.moteT=(this.moteT||0)-e)<0&&(this.moteT=o5[this.zi].every,this.mote()),this.fx.update(e),this.pops.update(n),r.sky.material.uniforms.uT.value=this.t,r.clouds.rotation.y=Math.sin(this.t*.012)*.25,this.dimT-=e,this.now.dimmed+=((this.dimT>0?this.dimTo:0)-this.now.dimmed)*Math.min(1,e*14),this.mood();let a=t<1;a!==this.tall&&(this.tall=a,this.place());let o=`${t.toFixed(2)}${this.solo?`s`:``}`,s=this.base.key!==o,c=this.now,l=this.goal,u=this.base;if((s||!this.fit&&!this.solo)&&(this.frame(t),u.key=o,this.fit&&s&&(u.p.copy(this.fit.p),u.l.copy(this.fit.l))),this.fit&&!this.solo){let e=Math.min(1,n*3);u.p.lerp(this.fit.p,e),u.l.lerp(this.fit.l,e)}(this.hold-=n)<=0&&(l.push=l.orbit=l.lift=0,this.speed+=(2.6-this.speed)*Math.min(1,n*2));let d=1-Math.exp(-this.speed*n);c.orbit+=(l.orbit-c.orbit)*d,c.lift+=(l.lift-c.lift)*d,c.push+=(l.push-c.push)*d,l.push&&this.look.lerp(this.lookGoal,c.push<.03?1:d);let f=Sx.copy(u.p).sub(u.l),p=c.orbit+Math.sin(this.t*.25)*.028*t5,m=Math.cos(p),h=Math.sin(p);this.cam.position.set(u.l.x+f.x*m+f.z*h,u.l.y+f.y+c.lift+Math.sin(this.t*.4)*.04,u.l.z-f.x*h+f.z*m);let g=Cx.copy(u.l);c.push>.001&&(this.cam.position.lerp(this.look,c.push),g.lerp(this.look,Math.min(.75,c.push*2))),this.cam.lookAt(g),this.shake=Math.max(0,this.shake-n*.8);let _=Math.min(.32,this.shake)*.55;_&&(this.cam.translateX(Math.sin(this.t*71+vx())*_),this.cam.translateY(Math.sin(this.t*83+vx())*_),this.cam.rotateZ(Math.sin(this.t*61)*_*.05)),this.cam.aspect!==t&&(this.cam.aspect=t,this.cam.updateProjectionMatrix()),r.leaves.update(e,r.leaves.mesh.position),this.party?.update(n,this.cam,t),r.sky.position.copy(this.cam.position),this.cam.updateMatrixWorld()}},l5=new P,u5=bx(0,1,0),d5=Math.PI,f5=(e,t)=>1-Math.exp(-e*t),p5=.34,m5={x:0,z:3.5},h5=(e,t,n)=>Math.max(t,Math.min(n,e)),g5=new z,_5=new _n,v5=e=>{if(uh[e.id].on===`wall`)return[ch[e.x][0],ch[e.x][1]];let[t,n]=hh(e);return[e.x+t/2-5,e.z+n/2-4]},y5=e=>{let t=uh[e],n=t.on===`wall`,r={shelf:2.3,lamp:1.9,palm:2.2,statue:1.7,glimmer:1.2,music:1.5,fern:1.35,bed:1.9}[e]||1.1,i=Math.max(t.w||1.3,(t.d||0)*.8),a=t.on===`rug`?2.3:Math.max(r,i)*1.24;return am(`home-`+e,()=>{let n=new bt,r=Cg(e);return t.on===`rug`&&(r.rotation.x=1.15,r.scale.setScalar(2/Math.max(t.w,t.d))),n.add(r),n},n||t.on===`rug`?0:r*.46,a,n||t.on===`rug`?.25:.55)},b5=class{constructor(e){this.ctx=e,this.on=!1,this.items=[],this.pets=[],this.pos=new z,this.look={bloom:.95,saturation:1.1,contrast:.13,vignette:.34,tilt:0},this.t=0,this.shift=0,this.camX=0,this.edit=null}build(){let e=this.scene=new pe;e.background=new P(`#171233`),this.cam=new fr(36,1,.5,80),this.hemi=new et(`#fff1dc`,`#8a6f5c`,1.7),this.sun=new rt(`#ffe8c4`,1.9),this.sun.position.set(5,9,7),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.normalBias=.03,this.sun.shadow.radius=4,Object.assign(this.sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,far:26}),this.hearth=new fe(`#ff9a4a`,14,9,1.6),this.hearth.position.set(0,.9,-2.7),e.add(this.hemi,this.sun,this.hearth),this.lamps=Array.from({length:4},()=>{let t=new fe(`#ffb861`,0,6,1.7);return e.add(t),t}),this.shell=function(){let e=new lg,t=yg(10,8,null),n=[];t.rotation.x=-eg/2,e.put(t);for(let[t,r,i,a]of[[10,0,-4,0],[8,-5,0,eg/2],[8,5,0,-eg/2]]){let o=yg(t,3.3,null),s=o.geometry.attributes.uv;for(let e=0;e<4;e++)s.setXY(e,s.getX(e)*t/3.3,s.getY(e));o.position.set(r,1.65,i),o.rotation.y=a,e.put(o),n.push(o)}e.add(U(10.7,.5,8.7,.1),`#5a3d2a`,0,-.262,0).add(U(10.62,.2,.34,.06),fg,0,3.32,-4.13).add(U(10.6,3.5999999999999996,.24,.02),fg,0,1.45,-4.14).add(U(10,.18,.08,.02),fg,0,.09,-3.97);for(let t of[-1,1])e.add(U(.34,.2,8.3,.06),fg,t*5.13,3.32,0).add(U(.24,3.5999999999999996,8.24,.02),fg,t*5.14,1.45,0).add(U(.08,.18,8,.02),fg,t*4.97,.09,0).add(U(4,.24,.2,.05),dg,t*6/2,.12,4.08).add(ig(.13,.13,.62,12),fg,t*1.02,.31,4.08);e.add(U(1.7,.05,.8,.02),`#8a9a5a`,0,.02,3.55);for(let t of[-.7,0,.7])e.add(U(.1,.052,.8,.02),`#a9b873`,t,.021,3.55);let r=[`#9aa3ad`,`#868f9b`,`#a9b1ba`];for(let t of[-1,1])for(let n=0;n<4;n++)e.add(U(.46,.34,.8,.07),r[(n+ +(t>0))%3],t*.74,.18+n*.33,-3.58);for(let t=0;t<4;t++)e.add(U(.5,.36,.8,.07),r[t%3],-.72+t*.48,1.46,-3.58);e.add(U(1.04,1.3,.1,.01),`#2a2028`,0,.65,-3.92).add(U(2.2,.13,.98,.04),dg,0,1.7,-3.54).add(U(2.1,.08,1.04,.03),`#868f9b`,0,.04,-3.5);for(let[t,n]of[[.3,-.08],[-.35,.1]])e.add(ig(.085,.085,.72,10),fg,n,.17+Math.abs(t)*.2,-3.58,0,t,eg/2);let i=new bt;for(let[e,t,n]of[[.27,.78,`#ff7a2e`],[.18,.55,`#ffc24d`],[.09,.32,`#fff3c4`]]){let r=new L(new v(e,t,8),new Ci({color:n}));r.position.y=t/2,i.add(r)}i.position.set(0,.2,-3.58),yf(i,1.1),e.put(i);let a=[`#7ddb5a`,`#a878ff`,`#ff9a4a`,`#8fe4ff`].map((t,n)=>{let r=y(`#4a4560`);return r.position.set(-.78+n*.52,1.98,-3.54),r.scale.setScalar(1.15),e.put(r),{l:r,c:t}});e.add(U(2.3,.86,.08,.04),fg,0,2.82,-3.95).add(U(2.16,.72,.09,.03),`#d8b27a`,0,2.82,-3.94);let o=Array.from({length:16},(t,n)=>{let r=new L(ig(.092,.092,.04,20),new ia({color:`#b08c5a`}));return r.rotation.x=eg/2,r.position.set(-.91+n%8*.26,2.98-Math.floor(n/8)*.32,-3.88),e.put(r),r});return{g:e.done(),floor:t,walls:n,fire:i,flames:a,medals:o}}(),e.add(this.shell.g),this.mark=new L(new cr(1,1),new Ci({color:`#7fe08a`,transparent:!0,opacity:.45,depthTest:!1})),this.mark.renderOrder=5,this.mark.visible=!1,e.add(this.mark);let t=document.createElement(`canvas`);t.width=t.height=64;let n=t.getContext(`2d`);n.fillStyle=`#ff7d93`,n.translate(32,34),n.beginPath(),n.moveTo(0,20),n.bezierCurveTo(-34,-4,-18,-28,0,-10),n.bezierCurveTo(18,-28,34,-4,0,20),n.fill(),this.heartMap=new aa(t),this.hearts=[]}enter(){this.scene||this.build();let e=this.ctx.save(),t=this.home=bh(e);this.on=!0,this.pos.set(m5.x,0,m5.z-.7),this.camX=0,this.shift=0,this.furnish(),this.papers(t.wall,t.floor),this.shell.flames.forEach(({l:t,c:n},r)=>t.glass.material.color.set(e.beaten.includes(`k${r+1}`)?n:`#4a4560`)),this.shell.medals.forEach((t,n)=>{t.visible=n<E_.length,t.visible&&t.material.color.set(e1(E_[n],e)?`#ffc94f`:`#a98757`)});for(let t of e.box||[])this.ctx.heal(t);this.gather();let n=this.ctx.player();this.scene.add(n.root),n.root.rotation.y=d5,n.root.position.copy(this.pos)}leave(){this.on=!1,this.clearPets(),this.items.forEach(e=>wg(e.g)),this.items=[],this.hearts.forEach(e=>{e.removeFromParent(),e.material.dispose()}),this.hearts=[],this.cam.clearViewOffset()}make(e){let t=Cg(e.id,this.ctx.save().party[0]?.sp);return this.scene.add(t),{p:e,g:t}}set({p:e,g:t},n=0){let[r,i]=v5(e);uh[e.id].on===`wall`?(t.position.set(r,1.98+n*.3,i),t.rotation.y=ch[e.x][2]*d5/2):(t.position.set(r,n,i),t.rotation.y=-e.r*d5/2)}furnish(){this.items.forEach(e=>wg(e.g)),this.items=this.home.put.map(e=>{let t=this.make(e);return this.set(t),t}),this.changed()}papers(e,t){let n=(e,t)=>{e.material.map?.dispose(),e.material.map=t,e.material.needsUpdate=!0};if(this.wall!==e){this.wall=e;for(let t of this.shell.walls){let r=Tg(e);r.wrapS=m,n(t,r)}}this.floor!==t&&(this.floor=t,n(this.shell.floor,(e=>vg(1e3,800,(t,n,r)=>{let[i,a]=fh[e][2];if(t.fillStyle=i,t.fillRect(0,0,n,r),e<2)for(let e=0;e<16;e++)for(let r=-1;r<5;r++){let o=(e*7+r*3+8)%5;t.fillStyle=o<2?a:i,t.globalAlpha=.35+o*.12,t.fillRect(r*260+e%3*90,e*50,257,47),t.globalAlpha=1,t.fillStyle=`#00000038`,t.fillRect(r*260+e%3*90+257,e*50,3,50),t.fillRect(0,e*50+47,n,3)}if(e===2)for(let e=0;e<8;e++)for(let n=0;n<11;n++)t.fillStyle=(n*5+e*3)%4<2?a:i,t.beginPath(),t.roundRect(n*100-e%2*50+3,e*100+3,94,94,14),t.fill();if(e===3)for(let e=0;e<8;e++)for(let n=0;n<10;n++)t.fillStyle=(n+e)%2?i:a,t.fillRect(n*100,e*100,100,100)}))(t)))}changed(){this.solid=[...sh.slice(0,1).map(e=>[e.x-5,e.z-4,e.w,e.d]),...this.home.put.filter(e=>uh[e.id].on===`floor`&&!uh[e.id].soft).map(e=>{let[t,n]=hh(e);return[e.x-5+.06,e.z-4+.06,t-.12,n-.12]})];let e=this.items.filter(e=>e.g.userData.light);this.lamps.forEach((t,n)=>{let r=e[n];if(t.userData.power=r?r.g.userData.light.power:0,r){let e=r.g.userData.light,n=r.g.rotation.y;t.color.set(e.color),t.position.set(r.g.position.x+Math.cos(n)*e.x,e.y+.2,r.g.position.z-Math.sin(n)*e.x+.1)}})}collide(e,t){let n=!1;for(let r=0;r<2;r++)for(let[r,i,a,o]of this.solid){let s=h5(e.x,r,r+a),c=h5(e.z,i,i+o),l=e.x-s,u=e.z-c,d=Math.hypot(l,u);if(!(d>=t)){if(n=!0,d>1e-4)e.x=s+l/d*t,e.z=c+u/d*t;else{let n=[[r-t-e.x,0],[r+a+t-e.x,0],[0,i-t-e.z],[0,i+o+t-e.z]].sort((e,t)=>Math.abs(e[0]+e[1])-Math.abs(t[0]+t[1]))[0];e.x+=n[0],e.z+=n[1]}}}let r=5-t-.05,i=4-t;return(Math.abs(e.x)>r||Math.abs(e.z)>i)&&(n=!0,e.x=h5(e.x,-r,r),e.z=h5(e.z,-i,i)),n}clear(e,t,n=.4){return Math.abs(e)<5-n&&Math.abs(t)<4-n&&!this.solid.some(([r,i,a,o])=>e>r-n&&e<r+a+n&&t>i-n&&t<i+o+n)}spot(){for(let e=0;e<40;e++){let e=(Math.random()-.5)*9,t=(Math.random()-.5)*7;if(this.clear(e,t))return{x:e,z:t}}return{x:m5.x,z:m5.z-.8}}clearPets(){this.pets.forEach(e=>e.c.dispose()),this.pets=[]}gather(){this.clearPets();for(let e of Ch(this.ctx.save())){if(!N(e.sp))continue;let t=Math.min(1.15,.82*B[e.sp].size),n=new sn(e.sp,t,e.form,Sd(e)),r=this.spot(),i=Math.random();n.pose(i<.3?`sleep`:i<.6?`sit`:``),n.root.position.set(r.x,0,r.z),n.root.rotation.y=Math.random()*6,this.scene.add(n.root),this.pets.push({m:e,c:n,h:t,wait:Math.random()*4,to:null,stuck:0,hop:1})}}roam(e,t){let n=e.c.root.position;if(e.wait-=t,e.hop=Math.min(1,e.hop+t*1.8),e.wait>0)e.c.setWalking(!1);else if(e.to){let r=e.to.x-n.x,i=e.to.z-n.z,a=Math.hypot(r,i);if(e.c.setWalking(!0),a<.12||e.stuck>.5)e.wait=e.nap&&a<.12?9+Math.random()*9:1.5+Math.random()*5,a>=.12&&(e.nap=null),e.to=null;else{let o=Math.min(a,t*.95),s=n.x,c=n.z;n.x+=r/a*o,n.z+=i/a*o,this.collide(n,.3),Math.hypot(n.x-s,n.z-c)<o*.4&&(e.stuck+=t),this.face(e.c.root,r,i,t*6)}}else{let t=this.items.filter(t=>t.p.id===`cushion`&&!this.pets.some(n=>n!==e&&n.nap===t));e.nap=t.length&&Math.random()<.3?t[Math.floor(Math.random()*t.length)]:null,e.to=e.nap?{x:e.nap.g.position.x,z:e.nap.g.position.z}:this.spot(),e.stuck=0}for(let r of this.pets)if(r!==e){let e=n.x-r.c.root.position.x,i=n.z-r.c.root.position.z,a=Math.hypot(e,i);a<.7&&a>.001&&(n.x+=e/a*t*.5,n.z+=i/a*t*.5)}let r=e.nap&&!e.to?.2:0;n.y+=(r+Math.abs(Math.sin(e.hop*d5*2))*(1-e.hop)*.4-n.y)*Math.min(1,t*14),e.c.update(e.nap&&!e.to?t*.45:t)}face(e,t,n,r){let i=Math.atan2(t,n)-e.rotation.y;e.rotation.y+=Math.atan2(Math.sin(i),Math.cos(i))*Math.min(1,r)}love(e,t,n,r=5){for(let i=0;i<r;i++){let r=new nt(new da({map:this.heartMap,transparent:!0,depthWrite:!1}));r.position.set(e+(Math.random()-.5)*.6,t,n+.2),r.userData={age:-i*.12,x:(Math.random()-.5)*.5},r.scale.setScalar(0),this.scene.add(r),this.hearts.push(r)}}nearby(){let{x:e,z:t}=this.pos,{sfx:n,toast:r,heal:i,save:a}=this.ctx;if(Math.hypot(e-m5.x,t-m5.z)<.95)return{id:`door`,label:`Go outside`,run:()=>this.ctx.exit()};let o=null,s=1.35;for(let n of this.pets){let r=n.c.root.position,i=Math.hypot(r.x-e,r.z-t);i<s&&(s=i,o=n)}if(o)return{id:`pet`+o.m.uid,label:`Pet ${B[o.m.sp].name}`,run:()=>{let n=o.c.root.position,r=this.ctx.player();this.face(r.root,n.x-e,n.z-t,1),r.emote(`wave`),o.hop=0,o.wait=Math.max(o.wait,2.5),o.nap||(o.to=null),this.face(o.c.root,e-n.x,t-n.z,1),this.love(n.x,o.h+.3,n.z),this.ctx.petted(o.m)}};for(let{p:n,g:r}of this.items){if(n.id!==`bed`&&n.id!==`music`)continue;let[i,a]=hh(n),o=Math.max(0,Math.abs(e-r.position.x)-i/2),s=Math.max(0,Math.abs(t-r.position.z)-a/2);if(!(Math.hypot(o,s)>.75))return n.id===`bed`?{id:`bed`,label:`Go to bed`,run:()=>this.ctx.sleep()}:{id:`music`,label:`Play the music box`,run:()=>{this.ctx.tune(),this.pets.forEach((e,t)=>setTimeout(()=>{e.hop=0},t*160)),this.love(r.position.x,1.4,r.position.z,3)}}}return null}update(e,t){let n=this.t+=e,r=innerWidth,i=innerHeight,a=this.ctx.night(),o=this.ctx.player();S.value+=e,Ei.value.set(0,0,-.01),o.root.parent!==this.scene&&this.scene.add(o.root),o.root.position.copy(this.pos),o.root.visible=!this.edit,o.update(e),this.edit?this.pets.forEach(t=>t.c.update(e)):this.pets.forEach(t=>this.roam(t,e));for(let t of this.hearts){let n=t.userData;n.age+=e;let r=h5(n.age/1.2,0,1);n.age>0&&(t.position.y+=e*.7,t.position.x+=n.x*e),t.scale.setScalar(.24*Math.min(1,r*6)),t.material.opacity=1-r*r,r>=1&&(t.removeFromParent(),t.material.dispose())}this.hearts=this.hearts.filter(e=>e.parent),this.hemi.intensity=1.75-a*.95,this.hemi.color.set(`#fff1dc`).lerp(x5.set(`#9fb0f0`),a*.7),this.sun.intensity=1.9-a*1.45,this.sun.color.set(`#ffe8c4`).lerp(x5.set(`#a9b8ff`),a);let s=1+Math.sin(n*11)*.05+Math.sin(n*17.3)*.04;this.hearth.intensity=(7+a*13)*s;for(let e of this.lamps)e.intensity=(e.userData.power||0)*(.5+a*1.2);this.shell.fire.children.forEach((t,r)=>{t.scale.set(1,1+Math.sin(n*(9+r*3))*.16,1),t.rotation.y+=e*(r+1)});let c=new Date;for(let{g:e}of this.items){let t=e.userData;if(t.glass&&t.glass.material.color.set(`#bfe6ff`).lerp(x5.set(`#1d2456`),a),t.hands){let e=c.getMinutes()/60;t.hands[0].rotation.z=-(c.getHours()%12+e)/12*d5*2,t.hands[1].rotation.z=-e*d5*2}}this.edit&&this.aimEdit(e);let l=this.edit?.dock.getBoundingClientRect(),u=l&&l.width<r*.7,d=u?l.left:r,f=l&&!u?l.top:i,p=2*Math.tan(this.cam.fov*d5/360),m=r<i,h=this.edit?1.02:.82,g=this.edit?9.4:8.9,_=m&&!this.edit?6.6:11.9,v=Math.max(g/(p*f/i),_/(p*d/i))+1.2;this.dist=this.dist&&t!==void 0?this.dist+(v-this.dist)*f5(e,6):v;let y=Math.max(0,5.6-v*p*d/i/2);this.camX+=(h5(this.pos.x,-y,y)*+!this.edit-this.camX)*f5(e,5);let b=this.edit?.9:1.05;this.cam.aspect=r/i;let x=this.spin??={yaw:0,pitch:0},C=this.edit||!this.turn?{yaw:0,pitch:0}:this.turn,w=f5(e,14);x.yaw+=(C.yaw-x.yaw)*w,x.pitch+=(C.pitch-x.pitch)*w;let T=h+x.pitch,ee=Math.cos(T)*this.dist;this.cam.position.set(this.camX+Math.sin(x.yaw)*ee,b+Math.sin(T)*this.dist,-.35+Math.cos(x.yaw)*ee),this.cam.lookAt(this.camX,b,-.35),this.off??=[0,0];let E=(r-d)/2,D=(i-f)/2,te=f5(e,6);this.off[0]+=(E-this.off[0])*te,this.off[1]+=(D-this.off[1])*te,this.cam.setViewOffset(r,i,this.off[0],this.off[1],r,i),this.cam.updateMatrixWorld()}walk(e,t,n,r){let i=this.ctx.player(),a=Math.hypot(t,n);if(a<.15){i.speed=0;return}let o=(r?5.2:3.6)*Math.min(1,a);this.pos.x+=t/a*o*e,this.pos.z+=n/a*o*e,this.collide(this.pos,p5),i.speed=o,this.face(i.root,t,n,e*13)}decorate(e){let{ui:t,sfx:n,save:r,persist:i}=this.ctx,{h:o,icon:s}=t,c=r(),l=this.home,u=`floor`,d,f=new Promise(e=>{d=e}),p=t.show(o(`div.dc`,{role:`dialog`,ariaLabel:`Decorate your cabin`})),m=this.edit={dock:p,sel:null,drag:!1},h=new ln,g=new a(new z(0,1,0),0),_=()=>o(`span.purse`,{},s(`Coin`),String(c.coins)),v=(e,t,n=``,r={})=>o(`button.btn${n}`,{...r,onclick:e=>{e.stopPropagation(),t()}},e),y=e=>o(`span.price`,{},s(`Coin`),String(e)),b=()=>{removeEventListener(`keydown`,ie,!0);for(let[t,n]of Object.entries(re))e.removeEventListener(t,n);e.style.touchAction=``,p.remove(),this.mark.visible=!1,this.edit=null,this.clear(this.pos.x,this.pos.z,p5)||this.pos.set(m5.x,0,m5.z-.4);for(let e of this.pets)if(!this.clear(e.c.root.position.x,e.c.root.position.z,.3)){let t=this.spot();e.c.root.position.set(t.x,0,t.z),e.to=e.nap=null}i(),d()},x=()=>{let e=m.sel;return e&&_h(l.put,e.p,e.at)},S=e=>xh(l,e.id)>0?0:uh[e.id].price,C=(e,t)=>{let n=t<0?this.make(e):this.items[t];n.p=e,m.sel={p:e,at:t,item:n,was:{...e}},this.changed(),A()},w=e=>{n(`click`);let r=vh(l.put,e);if(l.put.length>=40||!r)return t.toast(uh[e].on===`wall`?`The walls are full. Take something down first.`:`There is no room for that. Put something away first.`);C(r,-1)},T=()=>{let e=m.sel;e&&(e.style?this.papers(l.wall,l.floor):e.at<0?wg(e.item.g):(Object.assign(e.p,e.was),l.put[e.at]=e.p,this.set(e.item)),m.sel=null,this.changed(),A())},ee=()=>{let e=m.sel;if(e){if(e.style)return Sh(c,e.style,e.i)?(n(`item`),m.sel=null,A()):void 0;if(x()){if(e.at<0){if(!function(e,t){let n=bh(e),r=xh(n,t.id)>0?0:uh[t.id].price;return n.put.length>=40||e.coins<r||!_h(n.put,t)?!1:(r&&(e.coins-=r,n.own[t.id]=(n.own[t.id]||0)+1),n.put.push({id:t.id,x:t.x,z:t.z,r:t.r}),!0)}(c,e.p))return;let t=e.item.p=l.put.at(-1);this.items.push({p:t,g:e.item.g}),this.set(e.item),this.ctx.placed()}else this.set(e.item);n(`item`),m.sel=null,this.changed(),i(),A()}}},E=()=>{let e=m.sel;l.put.splice(e.at,1),wg(this.items.splice(e.at,1)[0].g),n(`cloth`),m.sel=null,this.changed(),i(),A()},D=()=>{let e=m.sel;if(!e?.p||uh[e.p.id].on===`wall`)return;let[t,r]=hh(e.p);e.p.r=(e.p.r+1)%4;let[i,a]=hh(e.p);e.p.x=h5(e.p.x+Math.round((t-i)/2),0,10-i),e.p.z=h5(e.p.z+Math.round((r-a)/2),0,8-a),n(`click`),A()},te=(e,t)=>{let n=m.sel;if(n?.p){if(uh[n.p.id].on===`wall`)n.p.x=(n.p.x+(e||t)+ch.length)%ch.length;else{let[r,i]=hh(n.p);n.p.x=h5(n.p.x+e,0,10-r),n.p.z=h5(n.p.z+t,0,8-i)}k()}},O=(e,t)=>{if(n(`click`),l[e+`s`].includes(t))return Sh(c,e,t),this.papers(l.wall,l.floor),i(),A();m.sel={style:e,i:t},this.papers(e===`wall`?t:l.wall,e===`floor`?t:l.floor),A()},k=()=>{let e=m.sel,t=p.querySelector(`.keep`);if(!t||!e)return;let n=e.style?(e.style===`wall`?dh:fh)[e.i][1]:e.at<0?S(e.p):0;t.disabled=c.coins<n||!e.style&&!x();let r=p.querySelector(`.dc-note`);r.textContent=c.coins<n?`You need ${n-c.coins} more coins.`:!e.style&&!x()?`It doesn’t fit there.`:e.style?`Just trying it on. Nothing is paid yet.`:uh[e.p.id].on===`wall`?`Drag it to another spot on the wall.`:`Drag it where you want it.`,r.classList.toggle(`no`,t.disabled)},A=()=>{let e=m.sel,t=e=>p.querySelector(e)?.focus({preventScroll:!0});if(e){let n=e.style?{name:(e.style===`wall`?dh:fh)[e.i][0],about:e.style===`wall`?`New walls for the whole room.`:`A new floor for the whole room.`}:uh[e.p.id],r=e.style?(e.style===`wall`?dh:fh)[e.i][1]:e.at<0?S(e.p):0;p.className=`dc holding`,p.replaceChildren(o(`div.dc-top`,{},o(`h2`,{},n.name),_()),o(`p.dc-about`,{},n.about),o(`p.dc-note`,{role:`status`}),o(`div.dc-acts`,{},o(`button.btn.gold.keep`,{onclick:e=>{e.stopPropagation(),ee()}},r?`Buy`:`Put it here`,r?y(r):null),!e.style&&n.on!==`wall`&&v(`Turn`,D),!e.style&&e.at>=0&&v(`Put away`,E),v(`Cancel`,T))),k(),p.querySelector(`.keep`).disabled?t(`.btn:not(:disabled)`):t(`.keep`);return}p.className=`dc`;let r={floor:`Furniture`,rug:`Rugs`,wall:`Walls`,room:`Room`},i=(e,t)=>t.map(([t,n,r],i)=>o(`button`,{ariaPressed:String(l[e]===i),onclick:()=>O(e,i)},o(`i.sw`,{style:`background:repeating-linear-gradient(${e===`wall`?90:0}deg,${r[0]} 0 14px,${r[1]} 14px 28px)`}),o(`b`,{},t),l[e+`s`].includes(i)?o(`small`,{},l[e]===i?`In use`:`Yours`):y(n))),a=u===`room`?[...i(`wall`,dh),...i(`floor`,fh)]:Object.entries(uh).filter(([,e])=>e.on===u).sort((e,t)=>(xh(l,t[0])>0)-(xh(l,e[0])>0)||e[1].price-t[1].price).map(([e,t])=>{let n=xh(l,e);return o(`button`,{className:!n&&c.coins<t.price?`dear`:``,onclick:()=>w(e)},o(`img`,{src:y5(e),alt:``}),o(`b`,{},t.name),n>0?o(`small.have`,{},`${n} in storage`):y(t.price))});p.replaceChildren(o(`div.dc-top`,{},o(`h2`,{},`Decorate`),_(),v(`Done`,b,`.gold`)),o(`div.seg`,{role:`tablist`},Object.entries(r).map(([e,t])=>o(`button`,{role:`tab`,ariaSelected:String(u===e),ariaPressed:String(u===e),onclick:()=>{n(`click`),u=e,A(),p.querySelector(`.dc-list`).scrollTo(0,0)}},t))),o(`div.dc-list`,{},a),o(`p.dc-tip`,{},`Tap anything in the room to move it.`)),t(`.seg [aria-pressed=true]`)},ne=e=>{_5.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),h.setFromCamera(_5,this.cam)},j=e=>{let t=m.sel;if(t?.p){if(uh[t.p.id].on===`wall`){let n=t.p.x,r=1e9;ch.forEach(([t,i],a)=>{g5.set(t,1.98,i).project(this.cam);let o=Math.hypot((g5.x+1)/2*innerWidth-e.clientX,(1-g5.y)/2*innerHeight-e.clientY);o<r&&(r=o,n=a)}),t.p.x=n}else{if(ne(e),!h.ray.intersectPlane(g,g5))return;let[n,r]=hh(t.p);t.p.x=h5(Math.round(g5.x+5-n/2),0,10-n),t.p.z=h5(Math.round(g5.z+4-r/2),0,8-r)}k()}},re={pointerdown:t=>{if(!(t.button>0)&&!m.sel?.style){if(m.sel)j(t);else{ne(t);let e=h.intersectObjects(this.items.map(e=>e.g),!0)[0];if(!e)return;let r=this.items.findIndex(t=>{let n=e.object;for(;n&&n!==t.g;)n=n.parent;return!!n});if(r<0)return;n(`click`),C(l.put[r],r)}m.drag=!0,e.setPointerCapture(t.pointerId)}},pointermove:e=>{m.drag&&j(e)},pointerup:()=>{m.drag=!1},pointercancel:()=>{m.drag=!1}};for(let[t,n]of Object.entries(re))e.addEventListener(t,n);e.style.touchAction=`none`;let ie=e=>{let t={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!t&&![`Escape`,`r`,`R`].includes(e.key))return;if(e.preventDefault(),e.stopPropagation(),e.key===`Escape`)return m.sel?T():b();if(!t)return D();if(m.sel?.p)return te(...t);let n=[...p.querySelectorAll(`button:not(:disabled)`)];n[(n.indexOf(document.activeElement)+(t[0]||t[1])+n.length)%n.length]?.focus()};return addEventListener(`keydown`,ie,!0),A(),f}aimEdit(e){let t=this.edit.sel,n=this.mark;if(n.visible=!!t?.p,!n.visible)return;let r=uh[t.p.id].on===`wall`,i=_h(this.home.put,t.p,t.at),a=t.item.g;t.lift=(t.lift||0)+(.16-(t.lift||0))*f5(e,10);let o=a.position.clone();this.set(t.item,t.lift),t.seen&&!r&&a.position.lerpVectors(o,a.position,f5(e,18)),t.seen=!0,n.material.color.set(i?`#7fe08a`:`#ff6b5a`);let[s,c]=v5(t.p);if(r){let e=ch[t.p.x][2];n.position.set(s+e*.02,1.98,c+(e?0:.02)),n.rotation.set(0,e*d5/2,0),n.scale.set(1.6,1.6,1)}else{let[e,r]=hh(t.p);n.position.set(s,.03,c),n.rotation.set(-d5/2,0,0),n.scale.set(e,r,1)}}},x5=new P,S5=-190,C5=[{id:`cabin`,name:`Your cabin`,x:oh.door.x,z:oh.door.z,near:11},...tt.map((e,t)=>({id:`camp${t}`,name:`${R[t].name} camp`,x:e.x,z:e.z,near:9})),...St.map(e=>({...e,near:13,place:!0}))],w5=(e,t)=>[S5+(e+.5)*30,60-(t+.5)*30];function T5(e,t,n){let r=!1,i=Math.floor((t-S5)/30),a=Math.floor((60-n)/30);for(let o=Math.max(0,a-2);o<=Math.min(19,a+2);o++)for(let a=Math.max(0,i-2);a<=Math.min(12,i+2);a++){let[i,s]=w5(a,o);Math.hypot(i-t,s-n)<37&&!(e.fog[o]>>a&1)&&(e.fog[o]|=1<<a,r=!0)}return r}var E5=(e,t,n)=>{let r=C5.find(r=>!e.found.includes(r.id)&&Math.hypot(t-r.x,n-r.z)<r.near);return r&&e.found.push(r.id),r},{ZONES:e7,CAMPS:t7,PLACES:n7,NPCS:r7,K:i7}=en,a7=-110,o7=38,s7=-302,c7=220,l7=340,u7=matchMedia(`(pointer: coarse)`).matches?6:8,d7=e=>e/i7,f7=e=>(e-10)/i7+10,p7=`#4b3021`,m7=e=>`${(d7(e)-a7)/c7*100}%`,h7=e=>`${(f7(e)-s7)/l7*100}%`,g7=e=>(e-a7)*u7,_7=e=>(e-s7)*u7,v7=[`#a9c66a`,`#6fa277`,`#e2a863`,`#c3dbe4`,`#a79bcb`,`#ecd296`],y7=[`#7fae4b`,`#3f7f5e`,`#c98a3a`,`#9cc3cc`,`#8a7ab8`,`#58a583`],b7=e=>()=>(e=e*16807%0x7fffffff)/0x7fffffff,x7=()=>{let e=document.createElement(`canvas`);return e.width=c7*u7,e.height=l7*u7,[e,e.getContext(`2d`,{willReadFrequently:!0})]},S7=(e,t,n,r=!0)=>{e.beginPath(),n.forEach(([t,n],r)=>e[r?`lineTo`:`moveTo`](t,n)),r&&e.closePath(),t&&(e.fillStyle=t,e.fill()),e.stroke()},C7=(e,t,n,r,i,a=i)=>{e.beginPath(),e.ellipse(n,r,i,a,0,0,7),t&&(e.fillStyle=t,e.fill()),e.stroke()},w7={oak(e,t,n,r,i){S7(e,`#a9794f`,[[t-r*.1,n],[t-r*.08,n-r*.4],[t+r*.08,n-r*.4],[t+r*.1,n]]),e.beginPath(),e.arc(t-r*.24,n-r*.56,r*.24,1.6,4.6),e.arc(t,n-r*.8,r*.27,3.5,6),e.arc(t+r*.25,n-r*.55,r*.24,4.9,1.5),e.closePath(),e.fillStyle=i,e.fill(),e.stroke(),e.beginPath(),e.arc(t+r*.14,n-r*.55,r*.15,0,1.5),e.stroke()},pine(e,t,n,r,i){S7(e,`#8f6646`,[[t-r*.06,n],[t-r*.06,n-r*.2],[t+r*.06,n-r*.2],[t+r*.06,n]]);for(let[a,o,s]of[[.16,.62,.34],[.42,.86,.26],[.66,1.12,.18]])S7(e,i,[[t-r*s,n-r*a],[t,n-r*o],[t+r*s,n-r*a]])},palm(e,t,n,r,i){e.beginPath(),e.moveTo(t,n),e.quadraticCurveTo(t+r*.02,n-r*.5,t+r*.16,n-r*.82),e.lineWidth*=2.4,e.stroke(),e.lineWidth/=2.4;for(let[a,o]of[[-.42,.02],[-.3,-.26],[.28,-.24],[.44,.04]])e.beginPath(),e.moveTo(t+r*.16,n-r*.82),e.quadraticCurveTo(t+r*(.16+a*.5),n-r*(1.02-o*.5),t+r*(.16+a),n-r*(.76-o)),e.quadraticCurveTo(t+r*(.16+a*.45),n-r*.84,t+r*.16,n-r*.82),e.fillStyle=i,e.fill(),e.stroke()},cactus(e,t,n,r){e.lineCap=`round`;for(let[i,a]of[[.24,p7],[.15,`#7fa35c`]])e.strokeStyle=a,e.lineWidth=r*i,e.beginPath(),e.moveTo(t,n),e.lineTo(t,n-r*.8),e.moveTo(t,n-r*.3),e.lineTo(t+r*.28,n-r*.34),e.lineTo(t+r*.28,n-r*.6),e.moveTo(t,n-r*.44),e.lineTo(t-r*.26,n-r*.46),e.lineTo(t-r*.26,n-r*.68),e.stroke();e.strokeStyle=p7,e.lineWidth=2},peak(e,t,n,r,i){S7(e,i,[[t-r*.62,n],[t-r*.2,n-r*.72],[t,n-r],[t+r*.24,n-r*.6],[t+r*.62,n]],!1),S7(e,`#fff9ec`,[[t-r*.2,n-r*.72],[t,n-r],[t+r*.24,n-r*.6],[t+r*.08,n-r*.66],[t-r*.04,n-r*.56]]);for(let i of[.1,.22,.34])e.beginPath(),e.moveTo(t+r*i,n-r*(.52-i)),e.lineTo(t+r*(i+.1),n-r*.06),e.stroke()},stone(e,t,n,r,i){S7(e,i,[[t-r*.26,n],[t-r*.2,n-r*.62],[t+r*.06,n-r*.84],[t+r*.24,n-r*.5],[t+r*.3,n]]),e.beginPath(),e.moveTo(t+r*.06,n-r*.84),e.lineTo(t+r*.04,n-r*.3),e.stroke()},pillar(e,t,n,r){S7(e,`#e8dfcc`,[[t-r*.13,n],[t-r*.1,n-r*.8],[t+r*.1,n-r*.8],[t+r*.13,n]]),S7(e,`#e8dfcc`,[[t-r*.2,n-r*.8],[t-r*.2,n-r*.94],[t+r*.2,n-r*.94],[t+r*.2,n-r*.8]])},crystal(e,t,n,r){S7(e,`#7fdcd0`,[[t-r*.14,n],[t-r*.18,n-r*.6],[t,n-r*.95],[t+r*.16,n-r*.6],[t+r*.12,n]]),S7(e,`#f3a9c0`,[[t+r*.1,n],[t+r*.2,n-r*.4],[t+r*.34,n-r*.3],[t+r*.3,n]])},shroom(e,t,n,r){S7(e,`#fff4dc`,[[t-r*.1,n],[t-r*.08,n-r*.4],[t+r*.08,n-r*.4],[t+r*.1,n]]),e.beginPath(),e.arc(t,n-r*.38,r*.34,3.14,6.29),e.closePath(),e.fillStyle=`#d8604c`,e.fill(),e.stroke()},flower(e,t,n,r,i){for(let a=0;a<5;a++)e.beginPath(),e.arc(t+Math.cos(a*1.257)*r*.2,n+Math.sin(a*1.257)*r*.2,r*.15,0,7),e.fillStyle=i,e.fill();C7(e,`#ffe28a`,t,n,r*.12)},log(e,t,n,r){S7(e,`#a9794f`,[[t-r*.5,n-r*.24],[t+r*.42,n-r*.3],[t+r*.42,n-r*.02],[t-r*.5,n]]),C7(e,`#ecd0a2`,t+r*.43,n-r*.16,r*.08,r*.15)},house(e,t,n,r){S7(e,`#c08a58`,[[t-r*.42,n],[t-r*.42,n-r*.44],[t+r*.42,n-r*.44],[t+r*.42,n]]),S7(e,`#5f83b5`,[[t-r*.58,n-r*.4],[t,n-r*.96],[t+r*.58,n-r*.4]]),S7(e,`#c9503f`,[[t-r*.11,n],[t-r*.11,n-r*.3],[t+r*.11,n-r*.3],[t+r*.11,n]])},tent(e,t,n,r){S7(e,`#d8604c`,[[t-r*.55,n],[t,n-r*.75],[t+r*.55,n]]),S7(e,`#7c3328`,[[t-r*.15,n],[t,n-r*.42],[t+r*.15,n]])},lamp(e,t,n,r){let i=e.createRadialGradient(t,n-r*.5,0,t,n-r*.5,r);i.addColorStop(0,`#ffe08acc`),i.addColorStop(1,`#ffe08a00`),e.fillStyle=i,e.fillRect(t-r,n-r*1.5,r*2,r*2),S7(e,`#ffd45e`,[[t-r*.24,n-r*.12],[t-r*.24,n-r*.62],[t+r*.24,n-r*.62],[t+r*.24,n-r*.12]]),S7(e,`#6d5a96`,[[t-r*.4,n-r*.6],[t,n-r*.96],[t+r*.4,n-r*.6]]),S7(e,`#6d5a96`,[[t-r*.32,n],[t-r*.24,n-r*.12],[t+r*.24,n-r*.12],[t+r*.32,n]])}},T7=null,E7=`lanternlings-controls`,e9={style:`dpad`,side:`left`,size:`medium`,buzz:!0,asked:!1};try{let e=JSON.parse(localStorage.getItem(E7))||{};for(let[t,n]of Object.entries({style:[`dpad`,`stick`],side:[`left`,`right`],size:[`small`,`medium`,`large`],buzz:[!0,!1],asked:[!0,!1]}))n.includes(e[t])&&(e9[t]=e[t])}catch{}function t9(e,t){e9[e]=t;try{localStorage.setItem(E7,JSON.stringify(e9))}catch{}}var n9=matchMedia(`(pointer: coarse)`).matches,r9=()=>document.body.classList.contains(`touch`);n9&&document.body.classList.add(`touch`);var i9=(e=8)=>{e9.buzz&&r9()&&navigator.vibrate?.(e)};addEventListener(`gesturestart`,e=>e.preventDefault()),addEventListener(`contextmenu`,e=>{r9()&&e.preventDefault()});function a9(e,t,n=14){return Math.hypot(e,t)<n?null:(Math.round(Math.atan2(e,-t)/(Math.PI/4))+8)%8}var o9=260,s9=class{constructor(e,t){this.move=e,this.id=null,this.dir=null,this.locked=!1,this.el=G(`div.pad.pass.${e9.style}.${e9.side}.${e9.size}`),this.zone=G(`div.pad-zone`,{ariaHidden:`true`}),this.base=G(`div.pad-base`),e9.style===`dpad`?(this.base.innerHTML=`<i class="arm v"></i><i class="arm w"></i>`+[0,90,180,270].map((e,t)=>`<b class="d${t}">${(e=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6l7 9H5z" transform="rotate(${e} 12 12)"/></svg>`)(e)}</b>`).join(``),this.arms=[...this.base.querySelectorAll(`b`)]):this.base.append(this.knob=G(`i.knob`)),this.zone.append(this.base),this.a=G(`button.pad-a`,{tabIndex:-1,ariaLabel:`Action`},G(`b`,{},`A`)),this.b=G(`button.pad-b`,{tabIndex:-1,ariaLabel:`Run`,ariaPressed:`false`},G(`b`,{},`Run`)),this.el.append(this.zone,G(`div.pad-btns.pass`,{},this.b,this.a)),this.zone.onpointerdown=e=>{this.id===null&&(this.id=e.pointerId,this.zone.setPointerCapture(e.pointerId),e9.style===`stick`&&this.float(e),this.steer(e))},this.zone.onpointermove=e=>{e.pointerId===this.id&&this.steer(e)},this.zone.onpointerup=this.zone.onpointercancel=e=>{e.pointerId===this.id&&this.rest()},this.a.onpointerdown=e=>{e.preventDefault(),i9(12),t()},this.el.addEventListener(`touchstart`,e=>e.preventDefault(),{passive:!1});let n=0;this.b.onpointerdown=e=>{e.preventDefault(),this.b.setPointerCapture(e.pointerId),n=performance.now(),i9(),this.run(!0)},this.b.onpointerup=this.b.onpointercancel=()=>{this.locked=performance.now()-n<o9&&!this.locked,this.run(this.locked)}}run(e){this.move.run=e,this.b.setAttribute(`aria-pressed`,String(e))}float(e){let t=this.zone.getBoundingClientRect(),n=this.base.offsetWidth/2;this.base.style.left=`${Math.max(n,Math.min(t.width-n,e.clientX-t.left))-n}px`,this.base.style.top=`${Math.max(n,Math.min(t.height-n,e.clientY-t.top))-n}px`,this.base.style.bottom=`auto`}steer(e){let t=this.base.getBoundingClientRect(),n=e.clientX-t.left-t.width/2,r=e.clientY-t.top-t.height/2;if(e9.style===`dpad`){let e=a9(n,r);if(e===this.dir)return;this.dir=e,e!==null&&i9(6),this.move.x=e===null?0:Math.sin(e*Math.PI/4),this.move.y=e===null?0:-Math.cos(e*Math.PI/4),this.arms.forEach((t,n)=>t.classList.toggle(`on`,e!==null&&[(n*2+7)%8,n*2,n*2+1].includes(e)))}else{let e=t.width*.36,i=Math.max(1,Math.hypot(n,r)/e);this.move.x=n/e/i,this.move.y=r/e/i,this.knob.style.translate=`${this.move.x*e}px ${this.move.y*e}px`,this.locked||this.run(Math.hypot(n,r)>e*1.25)}}rest(){this.id=this.dir=null,this.move.x=this.move.y=0,this.arms?.forEach(e=>e.classList.remove(`on`)),this.knob&&(this.knob.style.translate=``,this.base.removeAttribute(`style`),this.locked||this.run(!1))}offer(e){this.a.classList.toggle(`on`,e),e&&i9(10)}},c9={dpad:`<svg viewBox="0 0 80 80" aria-hidden="true"><path class="s" d="M29 6h22a5 5 0 0 1 5 5v13h13a5 5 0 0 1 5 5v22a5 5 0 0 1-5 5H56v13a5 5 0 0 1-5 5H29a5 5 0 0 1-5-5V56H11a5 5 0 0 1-5-5V29a5 5 0 0 1 5-5h13V11a5 5 0 0 1 5-5z"/><path class="k" d="M40 12l7 9H33zM40 68l7-9H33zM12 40l9-7v14zM68 40l-9-7v14z"/></svg>`,stick:`<svg viewBox="0 0 80 80" aria-hidden="true"><circle class="s" cx="40" cy="40" r="35"/><path class="r" d="M40 9v5M40 66v5M9 40h5M66 40h5"/><circle class="k" cx="48" cy="33" r="17"/></svg>`},l9=e=>G(`div.move-pick`,{role:`group`,ariaLabel:`How to move`},[[`dpad`,`D-pad`,`Eight directions`],[`stick`,`Round stick`,`Any direction, push further to run`]].map(([t,n,r])=>{let i=G(`button`,{ariaPressed:String(e9.style===t),onclick:()=>{t9(`style`,t),t9(`asked`,!0),i9(12),e()}});return i.innerHTML=c9[t],i.append(G(`b`,{},n),G(`small`,{},r)),i}));function u9(e){return e9.asked||!r9()?Promise.resolve():new Promise(t=>{let n=e2(G(`div.veil`,{},G(`div.panel.slim`,{role:`dialog`,ariaLabel:`How do you want to move?`},G(`header`,{},G(`h2`,{},`How do you want to move?`)),G(`div.body`,{},l9(()=>{n.remove(),e(),t()}),G(`p.note`,{},`You can swap any time in Menu, Settings, Controls.`)))))})}var d9=new Map,f9=0,p9=0,m9=e=>(document.activeElement&&document.activeElement!==document.body?document.activeElement:document.body).dispatchEvent(new KeyboardEvent(`keydown`,{key:e,bubbles:!0,cancelable:!0}));function h9(e,t,n){let r=navigator.getGamepads?.().find(e=>e?.connected);if(!r)return null;let i=e=>!!r.buttons[e]?.pressed,a=(e,t)=>{let n=d9.get(e);return d9.set(e,t),t&&!n},o=e=>Math.abs(e)>.25?e:0;f9=o(r.axes[0]||0)||+!!i(15)-!!i(14),p9=o(r.axes[1]||0)||+!!i(13)-!!i(12);let s=a(`a`,i(0)),c=a(`b`,i(1)),l=a(`start`,i(9)),u=a(`up`,p9<-.5),d=a(`dn`,p9>.5),f=a(`lf`,f9<-.5),p=a(`rt`,f9>.5);if(e)return s?t():l&&n(),{x:f9,y:p9,run:i(1)||i(2)||i(7),cx:o(r.axes[2]||0),cy:o(r.axes[3]||0)};if(u&&m9(`ArrowUp`),d&&m9(`ArrowDown`),f&&m9(`ArrowLeft`),p&&m9(`ArrowRight`),(c||l)&&m9(`Escape`),s){let e=document.querySelector(`#ui > .talk:last-of-type, .deck .msg`),t=document.activeElement;e?e.click():t?.matches(`button`)&&t.click()}return null}var g9=(e,t,n,r)=>e&&!r&&n>t&&t<=600,_9=`lanternlings-upright`,v9=matchMedia(`(orientation: portrait)`),y9=!1,b9=null;try{y9=sessionStorage.getItem(_9)===`1`}catch{}function x9(){b9?.remove(),b9=null}function S9(){y9=!0;try{sessionStorage.setItem(_9,`1`)}catch{}x9()}async function C9(e){try{await document.documentElement.requestFullscreen({navigationUI:`hide`}),await screen.orientation.lock(`landscape`)}catch{document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),e.replaceWith(G(`p`,{},`This phone won’t let the game do that. Please turn it by hand.`))}}function w9(){if(!g9(n9,innerWidth,innerHeight,y9))return x9();if(b9)return;let e=document.fullscreenEnabled&&screen.orientation?.lock;b9=G(`div.tilt`,{role:`dialog`,ariaLabel:`Turn your phone sideways`},G(`div.tilt-phone`,{ariaHidden:`true`},G(`i`)),G(`h2`,{},`Turn your phone sideways`),G(`p`,{},`You’ll see more of the valley, and the buttons sit under your thumbs.`),e&&G(`button.btn.gold`,{onclick:e=>C9(e.currentTarget)},`Turn it for me`),G(`small`,{},`Nothing happening? Switch off rotation lock on your phone.`),G(`button.btn.tilt-stay`,{onclick:S9},`Keep playing upright`)),document.body.append(b9),b9.querySelector(`button`).focus({preventScroll:!0})}function T9(){w9(),v9.addEventListener(`change`,w9),addEventListener(`resize`,w9)}var E9=`lanternlings-home`,eS=6048e5,tS=null,nS=null;function rS(e,t=0,n=``){return{kind:/iP(hone|ad|od)/.test(e)||n===`MacIntel`&&t>1?`ios`:/Android/.test(e)?`android`:`other`,inside:/Instagram|FBAN|FBAV|FB_IAB|TikTok|musical_ly|BytedanceWebview|Snapchat|Line\/|; wv\)/.test(e)}}var iS=({touch:e,kind:t,installed:n,answered:r,now:i})=>e&&t!==`other`&&!n&&r!==`done`&&!(i-Number(r||0)<eS),aS=typeof navigator>`u`?rS(``):rS(navigator.userAgent,navigator.maxTouchPoints,navigator.platform),oS=e=>{try{if(e===void 0)return localStorage.getItem(E9);localStorage.setItem(E9,e)}catch{}return null},sS=()=>navigator.standalone===!0||[`standalone`,`fullscreen`].some(e=>matchMedia(`(display-mode: ${e})`).matches)&&!document.fullscreenElement;typeof window<`u`&&(addEventListener(`beforeinstallprompt`,e=>{n9&&(e.preventDefault(),tS=e,nS?.draw())}),addEventListener(`appinstalled`,()=>{tS=null,oS(`done`),nS?.done()}));var cS=()=>n9&&aS.kind!==`other`&&!sS(),lS=(e,t)=>G(`span.home-pic`,{role:`img`,ariaLabel:t,innerHTML:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`}),uS=()=>lS(`<path d="M12 15V3M8 6.5 12 3l4 3.5M8 10H6v11h12V10h-2"/>`,`Share`),dS=()=>lS(`<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.5v7M8.5 12h7"/>`,`Add`),fS=()=>lS(`<path d="M12 5v.01M12 12v.01M12 19v.01" stroke-width="3.4"/>`,`Menu`),pS=(e,...t)=>G(`li`,{},e,G(`span`,{},...t)),mS=e=>G(`b`,{},e);function hS({asked:e=!1,guest:t=!1}={}){return nS||!(e?cS():iS({touch:n9,kind:aS.kind,installed:sS(),answered:oS(),now:Date.now()}))?Promise.resolve():new Promise(n=>{let r=G(`div.home-body`),i=G(`div.home`,{role:`dialog`,ariaModal:`true`,ariaLabel:`Add Lanternlings to your home screen`},G(`div.home-card`,{},G(`div.home-top`,{},G(`img`,{src:`./icon-192.png`,alt:``,width:76,height:76}),G(`div`,{},G(`h2`,{},`Add to your home screen`),G(`p`,{},`Open Lanternlings like an app, with the whole screen to play in.`))),r)),a=e=>{oS(e),nS=null,i.remove(),n()},o=e=>G(`button.btn.home-later`,{onclick:()=>a(String(Date.now()))},e),s=()=>{r.replaceChildren(...(tS?[G(`div.home-acts`,{},G(`button.btn.gold`,{onclick:async()=>{let e=tS;tS=null,e.prompt();let{outcome:t}=await e.userChoice.catch(()=>({}));t===`accepted`?a(`done`):s()}},`Add to home screen`),o(`Not now`))]:[G(`ol`,{},aS.inside?[pS(fS(),`Open this app’s menu and pick `,mS(aS.kind===`ios`?`Open in browser`:`Open in Chrome`),`. Then you can add it from there.`)]:aS.kind===`ios`?[pS(uS(),`Tap `,mS(`Share`),` in your browser. On newer iPhones it’s behind the ••• button.`),pS(dS(),`Scroll down and pick `,mS(`Add to Home Screen`),`, then `,mS(`Add`),`.`)]:[pS(fS(),`Open your browser’s menu, at the top or bottom of the screen.`),pS(dS(),`Pick `,mS(`Add to Home screen`),` or `,mS(`Install app`),`.`)]),aS.kind===`ios`&&t&&G(`small`,{},`The home screen version keeps its own save. Register first if you want to bring this one along.`),G(`div.home-acts`,{},o(e?`Close`:`Maybe later`))]).filter(Boolean))};nS={draw:s,done:()=>a(`done`)},s(),document.body.append(i),i.querySelector(`button`).focus({preventScroll:!0})})}var{h:gS,show:_S,say:vS,toast:yS}=wy,{sfx:bS}=x0,xS=g4?`lanternlings-test-1`:`lanternlings-save-1`,SS=new hd({canvas:document.getElementById(`view`),antialias:!0});SS.shadowMap.enabled=!0,SS.shadowMap.type=1,SS.toneMapping=0,SS.debug.checkShaderErrors=!1;var CS=new pe;CS.background=new P(R[0].sky),CS.fog=new se(R[0].sky,26,62);var wS=new fr(42,1,.5,140),TS=new et(`#ffffff`,`#b9c48a`,2.2),ES=new rt(`#fff0cf`,2.5);ES.castShadow=!0,ES.shadow.mapSize.set(2048,2048),Object.assign(ES.shadow.camera,{left:-24,right:24,top:24,bottom:-24,far:80}),ES.shadow.normalBias=.05,CS.add(TS,ES,ES.target);var eC=new pp(CS,{sun:ES,hemi:TS}),tC=`lanternlings-graphics`,nC=`auto`;try{nC=localStorage.getItem(tC)||`auto`}catch{}var rC=null,iC=new Ef(SS,{onQuality:e=>{eC.setQuality(e),rC?.air.setQuality(e)}});function aC(e){nC=e,iC.auto=e===`auto`;let t=e===`auto`?`high`:e;iC.setQuality(t),eC.setQuality(t),rC?.air.setQuality(t);try{localStorage.setItem(tC,e)}catch{}}function oC(){iC.resize(),wS.aspect=innerWidth/innerHeight,wS.fov=wS.aspect<1?56:42,wS.updateProjectionMatrix(),rC?.alive&&rC.resize()}aC(nC),addEventListener(`resize`,oC),oC();var sC,cC,lC,Q,uC=`loading`,dC=-1,fC=0,pC=7,mC=0,hC=null,gC,_C=performance.now(),vC=1,yC=1,bC=1,xC=new Set,SC={x:0,y:0,run:!1},CC={pad:null},$=new z(0,0,18),wC=new z(0,0,18),TC=()=>({v:1,lay:2,party:[],box:[],bag:{lantern:8,berry:4},coins:500,beaten:[],picked:[],found:[],seen:[],caught:[],camp:0,x:0,z:18,won:!1,muted:!1}),EC=()=>{Q.x=$.x,Q.time=eC.time,Q.z=$.z,function(e){q.me&&!q.hold&&(q.dirty=!0,clearTimeout(q.timer),q.timer=setTimeout(()=>h3(e()),4e3))}(()=>Q);try{localStorage.setItem(q.me?_3():xS,JSON.stringify(Q))}catch{}},ew=(e=xS)=>{try{let t=JSON.parse(localStorage.getItem(e));return t?.v===1&&t.party.length?t:null}catch{return null}},tw=(e,t)=>{Q[e].includes(t)||Q[e].push(t)};addEventListener(`keydown`,e=>{if(e.ctrlKey||e.metaKey)return;let t=e.key.toLowerCase();xC.add(t),nw()&&!e.repeat&&(t===`e`||t===`enter`?(e.preventDefault(),dT()):t===`escape`?(e.preventDefault(),pw()):t===`m`?(e.preventDefault(),lE()):t===`r`?aw.reset():t===`t`&&uC===`walk`&&q.me?(e.preventDefault(),uw.talk()):g4&&t===`c`?(e.preventDefault(),fE()):t===`b`&&uC===`home`&&(e.preventDefault(),gT()))});var nw=()=>uC===`walk`||uC===`home`,rw=e=>{bC=Math.max(.5,Math.min(1.2,e))},iw=0;SS.domElement.addEventListener(`wheel`,e=>{uC===`walk`&&rw(bC*Math.exp(Math.sign(e.deltaY)*.09))},{passive:!0});for(let e of[`touchstart`,`touchmove`,`touchend`])SS.domElement.addEventListener(e,e=>{let[t,n]=e.targetTouches,r=n?Math.hypot(t.clientX-n.clientX,t.clientY-n.clientY):0;r&&iw&&uC===`walk`&&rw(bC*iw/r),iw=r},{passive:!0});var aw=new _a(SS.domElement,()=>nw()&&!fw?.edit&&!H?.on);addEventListener(`keyup`,e=>xC.delete(e.key.toLowerCase())),addEventListener(`blur`,()=>xC.clear());for(let e of[`pointerdown`,`pointerup`,`touchend`,`click`,`keydown`])addEventListener(e,fv,{capture:!0,passive:!0});addEventListener(`pointerdown`,e=>{e.pointerType===`touch`&&document.body.classList.add(`touch`)});function ow(e){uC=e,nw()||(CC.pad?.rest(),lC&&(lC.speed=0),hC?.el.remove(),hC=null),gC&&(gC.style.display=nw()?``:`none`,gC.className=`pass hud-${fw?.on?`in`:`out`}`)}function sw(){gC?.remove(),hC?.el.remove(),hC=null,SC.x=SC.y=0,SC.run=!1;let e=CC.pad=new s9(SC,dT),t=gS(`button.btn.icon-only`,{onclick:e=>{Q.muted=!Q.muted,pv(Q.muted),n(),e.currentTarget.blur(),EC()}}),n=()=>{t.replaceChildren(Cp(Q.muted?`Mute`:`Sound`)),t.ariaLabel=t.title=Q.muted?`Turn sound on`:`Turn sound off`};n(),gC=_S(gS(`div.pass`,{style:`position:absolute;inset:0`},gS(`div.top`,{},gS(`div.chip`,{},gS(`b.zn`),gS(`span.goal`)),gS(`nav`,{},gS(`button.btn`,{title:`Menu (Esc)`,onclick:()=>nw()&&pw()},Cp(`Menu`),`Menu`),gS(`button.btn.tomap`,{title:`Map (M)`,onclick:e=>{e.currentTarget.blur(),nw()&&lE()}},Cp(`Map`),`Map`),gS(`button.btn.gold.icon-only.store`,{title:`Spin store`,ariaLabel:`Spin store`,onclick:e=>{e.currentTarget.blur(),nw()&&mw()}},Cp(`Store`)),gS(`button.btn.multi`,{title:`Multiplayer`,ariaLabel:`Multiplayer`,onclick:e=>{e.currentTarget.blur(),nw()&&(g4?yS(`Multiplayer is off in test mode. Go back to your real game to play together.`):pw(`Online`))}},Cp(`Online`),`Multiplayer`,gS(`i.lamp`)),gS(`button.btn.deco`,{onclick:e=>{e.currentTarget.blur(),uC===`home`&&gT()}},Cp(`Look`),`Decorate`),g4&&gS(`button.btn.cheat`,{title:`Cheats (C)`,onclick:e=>{e.currentTarget.blur(),nw()&&fE()}},Cp(`Spark`),`Cheats`),q.me&&gS(`button.btn.who`,{onclick:e=>{e.currentTarget.blur(),uC===`walk`&&uw.talk()}},Cp(`Say`),`Chat`),t,gS(`button.btn.icon-only`,{title:`Back to the title screen`,ariaLabel:`Back to the title screen`,onclick:e=>{e.currentTarget.blur(),nw()&&uE()}},Cp(`Title`)))),e.el)),gC.style.display=nw()?``:`none`,gC.classList.add(`hud-${fw?.on?`in`:`out`}`),cw()}function cw(){if(!gC)return;if(gC.querySelector(`.multi .lamp`).classList.toggle(`on`,!!uw?.on),fw?.on){let e=(Q.box||[]).length;gC.querySelector(`.zn`).textContent=`Your cabin`,gC.querySelector(`.goal`).textContent=e?`${e} resting here while you travel`:`Lanternlings you send home rest here`;return}let e=j.filter(e=>e.kind===`keeper`&&Q.beaten.includes(e.id)).length,t=j.find(e=>e.kind===`keeper`&&!Q.beaten.includes(e.id));gC.querySelector(`.zn`).textContent=R[r_($.z)].name+(uw?.count?`, ${uw.count} other${uw.count>1?`s`:``} here`:``),gC.querySelector(`.goal`).textContent=lw?.goal()||(Q.won?Q.beaten.includes(`tide`)?`Great Lantern lit. ${Q.caught.length} of ${ua.length} caught`:r_($.z)===5?`Tidekeeper Nerissa is waiting by the sea`:`The old road north leads down to Glimmer Coast`:t?`${e} of 4 flames. Find ${t.name}, north along the path`:`All four flames. Face Champion Sol`)}var lw=null,uw=null,dw=null,fw=null;async function pw(e=`Team`){let t=uC;ow(`menu`),document.querySelectorAll(`.toast`).forEach(e=>e.remove()),await r4(Q,EC,{look:()=>Si(Q.look,q.me?.look),sound:{get:()=>!nv,set:e=>{Q.muted=!e,pv(!e),sw(),gC.style.display=`none`}},quests:lw&&(e=>lw.questPanel(e)),graphics:{get:()=>nC,set:aC},controls:r9()&&(e=>function(e,t){let n=(n,r,i,a)=>G(`div.line`,{},G(`span`,{},r,i&&G(`small`,{},i)),G(`div.seg`,{},a.map(([r,i])=>G(`button`,{ariaPressed:String(e9[n]===r),onclick:()=>{t9(n,r),i9(12),t(),e()}},i))));return G(`div.rows`,{},l9(()=>{t(),e()}),n(`side`,`Move with your`,null,[[`left`,`Left`],[`right`,`Right`]]),n(`size`,`Button size`,null,[[`small`,`Small`],[`medium`,`Medium`],[`large`,`Large`]]),navigator.vibrate&&n(`buzz`,`Vibration`,null,[[!0,`On`],[!1,`Off`]]),document.fullscreenEnabled&&G(`div.line`,{},G(`span`,{},`Full screen`,G(`small`,{},`Hides the browser bars.`)),G(`button.btn`,{onclick:async()=>{try{await(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen({navigationUI:`hide`}))}catch{}e()}},document.fullscreenElement?`Leave`:`Turn on`)))}(e,sw)),home:cS()&&(()=>hS({asked:!0,guest:!q.me})),tab:e,online:uw&&!g4&&((e,t)=>uw.panel(e,t))})===`character`&&await yT(),(uC===`menu`||uC===`cut`)&&ow(t),fw?.on&&(fw.gather(),cw())}async function mw(){let e=uC;ow(`menu`),document.querySelectorAll(`.toast`).forEach(e=>e.remove()),await w2(Q,EC),EC(),ow(e),fw?.on&&fw.gather(),cw()}function hw(e){return new Promise(t=>{let n=_S(gS(`div.wipe`,{style:`--r:${e?`100vmax`:`0px`}`}));n.offsetWidth,n.classList.add(`go`),n.style.setProperty(`--r`,e?`0px`:`100vmax`),setTimeout(()=>{t(n),e||n.remove()},460)})}async function gw(e){let t=await hw(!0);await e(),t.remove(),await hw(!1)}function _w(e,t,n){let r=e.tally={by:new Map,best:0,late:[],who:e.me};return async i=>{for(let a of i)a.t===`hit`&&a.who===`foe`&&a.dealt?(r.by.set(r.who,(r.by.get(r.who)||0)+a.dealt),r.best=Math.max(r.best,a.dealt)):a.t===`swap`&&a.who===`me`&&(r.who=e.me),a.t===`msg`?await t.msg(a.text,a.quick):a.t===`attack`?await cC.attack(a.who,a.type,a.power,a.id):a.t===`stage`?await cC.status(a.who,a.stat+(a.by>0?`+`:`-`)):a.t===`hit`?(bS(a.eff>1?`super`:a.eff<1?`weak`:`hit`),i9(a.eff>1||a.crit?30:14),cC.hit(a.who,a.eff>1||a.crit,a)):a.t===`hp`?(t.set(a.who,{hp:a.hp,max:a.max,status:a.status}),cC.setStatus(a.who,a.status),await new Promise(e=>setTimeout(e,300))):a.t===`miss`?await cC.miss(a.who):a.t===`item`?bS(`heal`):a.t===`faint`?(bS(`faint`),await cC.faint(a.who)):a.t===`swap`?(a.who===`foe`&&tw(`seen`,a.sp),a.who===`foe`?await vw(e,t,a,1):await cC.appear(a.who,a.sp,a.form,a.grown),t.set(a.who,{...n(e[a.who]),hp:a.hp,max:a.max,status:a.status}),cC.setStatus(a.who,a.status)):a.t===`catch`?await cC.catching(a.id,a.shakes,a.ok,bS):a.t===`xp`&&await Sw(a,e,t,n)}}async function vw(e,t,n,r=1.9,i=e.trainer){let a=B[n.sp],o=!e.raid&&!!cC.people.foe,s=(e,t=``)=>G(`span.lv${t}`,{},e);o&&r>1&&(cC.meet(),await t.card({title:{keeper:`Keeper of the flame`,champion:`The last battle`}[i.kind]||`wants to battle`,name:i.name,color:`#ffc24d`,sec:1.6})),await cC.entrance(n.sp,n.form,e.raid,Sd(n)),i9(20),await t.card({title:e.raid?`Lost to the Gloom`:o?`${i.name} chose`:i?i.name:`A wild Lanternling`,name:a.name,color:Cr[a.type].color,sec:r,tags:[t2(a.type),n2(a),s(`Level ${e.foe.level}`),E[n.form]&&s(E[n.form].name)].filter(Boolean)}),cC.free()}async function yw(e,t=null){ow(`battle`),bS(`alert`),await de([...e.map(e=>e.sp),...eE(Q.party)]).catch(()=>{}),gy(t&&t.kind!==`trainer`?`boss`:`battle`);let n=new ff({party:Q.party,foes:e,trainer:t,cheat:g4?_4:{}}),r=e=>({sp:e.sp,form:e.form,grown:Sd(e),level:e.level,hp:e.hp,max:Ed(e).hp,status:e.status,n:e.uid}),i,a=await hw(!0);uC=`stage`,cC.enter(r_($.z),{hero:lC,trainer:t?sC.npcs[t.id]?.p:null,night:eC.isNight||r_($.z)===4?.8:0}),i=new a4(n),a.remove(),await hw(!1),tw(`seen`,n.foe.sp),await vw(n,i,n.foe),i.set(`foe`,r(n.foe)),await cC.appear(`me`,n.me.sp,n.me.form,Sd(n.me)),i.set(`me`,r(n.me)),await i.msg(`Go, ${B[n.me.sp].name}!`,!0);let o=_w(n,i,r),s=Q.party.map(e=>({c:e,level:e.level,xp:e.xp}));for(;!n.over&&!(n.raid&&!n.mustSwitch&&(await o(t.tide(n)),n.over));){if(n.mustSwitch){let e=await t4(`Who’s next?`,Q.party,{canCancel:!1,ok:e=>e.hp>0});await o(n.replace(e));continue}let e=await i.ask(Q);(e.type===`catch`||e.type===`item`)&&Q.bag[e.id]--;let r=n.act(e);n.tally.turns=(n.tally.turns||0)+1,n.raid&&t.settle(n),await o(r)}if(n.over===`caught`){let e=n.foe,t=!Q.caught.includes(e.sp);tw(`caught`,e.sp),lw.event(`caught`,{sp:e.sp}),e.status=null,e.sleep=0,Q.party.length<6?Q.party.push(e):Q.box.push(e),await i.msg(t?`${B[e.sp].name} was added to your field guide.`:`You now have another ${B[e.sp].name}.`);let r=t?c[B[e.sp].rarity]:0;r&&(Q.coins+=r,bS(`item`),await i.msg(`${B[e.sp].rarity} find! You earned ${r} coins.`)),Q.party.includes(e)||await i.msg(`Your team is full, so it will rest at your cabin.`)}if(i.remove(),n.over===`win`){let e=t?.kind;await bw(n,Q.party,{before:s,coins:t?.prize>0?t.prize:0,big:e===`keeper`||e===`champion`,sub:n.raid?`The Gloom lets go of ${B[n.foe.sp].name}`:t?`You beat ${t.name}`:`You beat a wild ${B[n.foe.sp].name}`,prize:e===`keeper`?{name:`${I[t.gate]} Flame`,color:xw[t.gate]}:e===`champion`?{name:`Keeper of the Summit`,color:`#ffc24d`}:null});for(let[e,t]of n.tally.late)for(let n of t.ups)for(let t of n.learn)await Cw(e,t)}if(n.over!==`lose`)for(let e of Q.party){let t=e.hp>0&&of(e);if(t){let n=e.sp;await vS(null,`${B[n].name} is glowing…`),await cC.evolve(n,t,bS,e.form,Sd(e)),sf(e,t),lw.event(`evolved`,{sp:t}),tw(`seen`,t),tw(`caught`,t),await vS(null,`${B[n].name} changed into ${B[t].name}!`);for(let[n,r]of B[t].moves)n===e.level&&await Cw(e,r)}}if(n.over===`lose`&&n.raid)Q.party.forEach(rf);else if(n.over===`lose`&&t?.trial)Q.party.forEach(rf);else if(n.over===`lose`){Q.coins=Math.floor(Q.coins*.9),Q.party.forEach(rf);let e=tt[Q.camp];$.set(e.x,0,e.z+2.6)}return await gw(async()=>{cC.clear(),uC=`cut`,wC.copy($)}),mC=2.5,dC=-1,n.over===`lose`&&!t?.trial&&await vS(null,n.raid?`The Gloom pushed you back, but it is weaker now. Your team shakes it off, ready for another go.`:`Your team fainted. You carried them back to the campfire, and they feel better already.`),n.over}async function bw(e,t,{sub:n,before:r=[],coins:i=0,prize:a=null,big:o=!1}){let s=e.tally,[c,l]=[...s.by].sort((e,t)=>t[1]-e[1])[0]||[e.me,0],u=cC.triumph({team:t.filter(t=>t!==e.me&&t.hp>0).map(e=>({sp:e.sp,form:e.form,up:Sd(e)})),color:a?.color,big:o});gy(null),i9(40),await m8({sub:n,rows:p8(r),coins:i,prize:a,star:l&&{c,dealt:l},stats:[s.best&&[`Best hit`,s.best],s.turns&&[`Turns`,s.turns]].filter(Boolean),onCard:()=>{u&&(u.card=!0)}})}var xw=[`#8edb52`,`#a98bff`,`#ffa64d`,`#8fe3ff`];async function Sw(e,t,n,r){let i=Q.party.find(t=>t.uid===e.uid),a=B[i.sp].name,o=i===t.me;if(t.over===`win`)t.tally.late.push([i,e]);else if(o&&(await n.msg(`${a} gained ${e.amount} XP.`,!0),i.hp>0&&n.set(`me`,r(i))),e.ups.length){bS(`level`),await n.msg(`${a} grew to level ${e.ups.at(-1).level}!`);for(let t of e.ups)for(let e of t.learn)await Cw(i,e)}}async function Cw(e,t){if(e.moves.some(e=>e.id===t))return;let n=B[e.sp].name,r=ir[t],i={id:t,pp:r.pp},a=e=>`${ir[e].name} (${ir[e].type}${ir[e].power?`, power ${ir[e].power}`:`, effect`})`;if(e.moves.length<4){e.moves.push(i),yS(`${n} learned ${r.name}!`);return}let o=await h2(`${n} can learn ${r.name}`,[...e.moves.map(e=>`Forget ${a(e.id)}`),`Skip ${r.name}`],`${a(t)}. ${n} already knows four moves.`);o<4&&(e.moves[o]=i,yS(`${n} learned ${r.name}!`))}async function ww({r:e,host:t,rid:n,ranked:r=!1}){ow(`battle`);let i=uw.line(e,t,n),a=Math.floor(Math.random()*2**31),o=mf(Q.party),s=null,c=null,l=!1,u=null;try{let n=await i.swap(0,{seed:a,team:o},2e4),d=mf(n?.team);if(!d){yS(`Could not connect to ${e.name}.`);return}await de([...o,...d].map(e=>e.sp)).catch(()=>{});let f=new hf({host:t?o:d,guest:t?d:o,names:t?[q.me.name,e.name]:[e.name,q.me.name],flip:!t,rng:pf(a^n.seed|0)}),p=f.view();c=new Tn(e.clothes,!0,`hero`);let m=e=>({sp:e.sp,form:e.form,grown:Sd(e),level:e.level,hp:e.hp,max:Ed(e).hp,status:e.status,n:e.uid}),h={party:p.party,bag:{}},g=1,_=!1;bS(`alert`),gy(`battle`);let v=await hw(!0);uC=`stage`,l=!0,cC.enter(r_($.z),{hero:lC,trainer:c,night:eC.isNight||r_($.z)===4?.8:0}),s=new a4(p),v.remove(),await hw(!1);let y=_w(p,s,m);for(await vw(p,s,p.foe,1.9,{name:e.name}),s.set(`foe`,m(p.foe)),await cC.appear(`me`,p.me.sp,p.me.form,Sd(p.me)),s.set(`me`,m(p.me)),await s.msg(`Go, ${B[p.me.sp].name}!`,!0);!f.over;){let n=p.me.hp<=0,r=p.foe.hp<=0,a=n?{type:`switch`,i:await t4(`Who’s next?`,p.party,{canCancel:!1,ok:e=>e.hp>0})}:r?{type:`none`}:await s.ask(h);s.wait(`Waiting for ${e.name}…`);let o=await i.swap(g++,a);if(!o&&a.type!==`quit`){_=!0,await s.msg(`${e.name} left the battle.`);break}await y(t?f.turn(a,o):f.turn(o,a))}let b=_||p.over===`win`,x=Q.duels||={won:0,lost:0};_||(r?u=b:x[b?`won`:`lost`]++),b&&!_?(s.remove(),await bw(p,p.party,{sub:`${e.name} put up a good fight`})):await s.msg(_?`The battle doesn’t count.`:`${e.name} won this one. Your team had fun anyway.`)}finally{s?.remove(),i.close(),l&&await gw(async()=>{cC.clear(),uC=`cut`,wC.copy($)}),c?.dispose(),mC=2.5,dC=-1,EC(),cw(),u!==null&&uw.report(e,n,u).catch(e=>yS(e.message))}}async function Tw(e){let t=await yw([nf(e.sp,e.level,Math.random,e.form)]);return t===`win`&&lw.event(`won-wild`,{sp:e.sp}),EC(),ow(`walk`),cw(),t}async function Ew(e){ow(`cut`),await vS(e.name,e.before),await yw(e.team.map(([e,t])=>nf(e,t)),e)===`win`&&(Q.beaten.push(e.id),lw.event(`defeated`,{id:e.id}),Q.coins+=e.prize,bS(`item`),await vS(e.name,e.after),e.kind===`keeper`?(bS(`caught`),await vS(null,`You received the ${I[e.gate]} Flame and ${e.prize} coins. The gate is open!`),sC.sync(Q)):e.kind===`champion`&&await cT()),EC(),ow(`walk`),cw()}var eT=e=>new Promise(t=>setTimeout(t,e)),tT=[],nT=!1;async function rT(e){if(tT.push(e),!nT){for(nT=!0;tT.length;){for(;uC!==`walk`;)await eT(400);bS(`item`),yS(tT.shift(),3200),await eT(3300)}nT=!1}}function iT(e){for(let t of C_(Q,e))rT(t.all?`All three done today! ${t.streak>1?`That’s ${t.streak} days running. `:``}You got ${o1(t.bag)}.`:`${t.task.text}: done! You got ${t.coins} coins.`);let t=function(e){let t=e.badges=Array.isArray(e.badges)?e.badges:[],n=E_.filter(n=>!t.includes(n.id)&&e1(n,e));return t.push(...n.map(e=>e.id)),n}(Q);t.length&&rT(t.length>1?`${t.length} new badges! They’re on the Quests page.`:`New badge: ${t[0].name}`)}async function aT(e){ow(`cut`);let t=Q.trials?.best||0,n=n1(Q.party);if(await h2(`The Lantern Trials`,[`Light the first one`,`Not today`],`Every lantern I light holds something tougher. Between them you pick one kind of help, or walk away with your winnings. Lose, and you keep half.${t?` Your best is lantern ${t}.`:``}`)!==0)return ow(`walk`);Q.party.forEach(rf);let r=0,i=0,a=!1;for(;;){i++;let t=await yw(r1(i,n).map(e=>{let t=nf(e.sp,e.level);return e.boost>1&&(t.boost=e.boost,t.hp=Ed(t).hp),t}),{name:`Lantern ${i}`,kind:i%5?`trainer`:`keeper`,trial:!0});if(ow(`cut`),t!==`win`){r=Math.round(r/2),await vS(e.name,`Lantern ${i} was one too many. Happens to everybody. Here, half of ${r?`it is still yours`:`nothing is nothing, but have a biscuit`}.`);break}r+=i1(i,n),a=a1(Q,i)||a,lw.event(`trial`);let o=Q.party.some(e=>e.hp>0&&e.hp<Ed(e).hp),s=Q.party.some(e=>e.hp<=0),c=[[o&&`Rest a little: everyone awake gets half their HP back`,e=>{e.hp>0&&(e.hp=Math.min(Ed(e).hp,e.hp+Math.ceil(Ed(e).hp/2)),e.status=null,e.sleep=0)}],[`Stretch: every move is ready again`,e=>e.moves.forEach(e=>{e.pp=ir[e.id].pp})],[s&&`Smelling salts: the fainted wake up with half HP`,e=>{e.hp<=0&&(e.hp=Math.ceil(Ed(e).hp/2),e.status=null,e.sleep=0)}]].filter(e=>e[0]),l=await h2(`Lantern ${i} is out!`,[...c.map(e=>e[0]),`Stop here with ${r} coins`],(i+1)%5?`You have ${r} coins so far. Pick one, then lantern ${i+1} is lit.`:`You have ${r} coins so far. Lantern ${i+1} holds something big.`);if(l===c.length)break;Q.party.forEach(c[l][1]),bS(`heal`)}Q.party.forEach(rf),Q.coins+=r,r&&bS(`caught`),await vS(e.name,`${r?`${r} coins, fair and square.`:`Off you go, then.`}${a?` And a new best! I will write it on the pole.`:``}`),iT(`trials`),EC(),ow(`walk`),cw()}var oT=!1;function sT(){Q.won&&!oT&&(oT=!0,yf(sC.great),eC.addFire(0,3,sC.great.position.z+3,{smoke:!1,flame:0,power:2.2,range:24}))}async function cT(){Q.won=!0,sC.sync(Q),sT(),bS(`caught`),await vS(null,`Four flames leap from your lantern, and the Great Lantern catches light. It can be seen from every camp in the valley.`,`You are the new Keeper of the Summit, with ${Q.party.length} good friends beside you. `,`Beyond the summit, a gate that was shut for a hundred years swings open. You can smell the sea.`,`There are ${ua.length} Lanternlings in the field guide and you have caught ${Q.caught.length}. The valley is still yours to explore.`)}async function lT(e){if(!Q.beaten.includes(e.id))return Ew(e);ow(`cut`),await vS(e.name,e.after),ow(`walk`)}async function uT(){ow(`cut`),await vS(`Elder Moss`,Q.won?`I can see the Great Lantern from my tent. I may need thicker curtains.`:[`Lanternlings wander the meadow and hide in the tall grass. Tire one out before you offer it a lantern.`,`Keeper Fern guards the first gate, north along the path. Catch a friend or two before you go.`][Math.random()<.5?0:1]),ow(`walk`)}function dT(){nw()&&hC&&hC.run()}async function fT(){ow(`cut`),await yT(!0),await vS(`Elder Moss`,`There you are! The Great Lantern on the summit has gone out, and the valley’s Lanternlings have grown restless.`,`Four Keepers each hold a flame that can relight it. They won’t hand one over without a battle, so you’ll need company.`,`The old cabin far out west is yours, by the way. Follow the path west. I only ever used it for soup.`,`Some little visitors crept into my spare lanterns last night. I have no idea who is in which. Give them a spin, and see who comes out.`);let e=await C2();Q.party.push(nf(e,5)),tw(`seen`,e),tw(`caught`,e),bS(`caught`),await u9(sw),gC&&(gC.style.display=`none`),await vS(`Elder Moss`,`${B[e].name}! Well, isn’t that a lucky pick. Take these lanterns and berries too.`,r9()?`Walk with the ${e9.style===`stick`?`round stick: it appears wherever you touch on the left`:`D-pad`}`.replace(`left`,e9.side)+`, and tap Run to go faster. The A button talks, rests and shops. Follow the path north to find Keeper Fern.`:`Walk with WASD or the arrow keys, and hold Shift to run. Follow the path north to find Keeper Fern.`),EC(),sw(),ow(`walk`)}async function pT(){ow(`cut`),await de([...Q.party,...Q.box].map(e=>e.sp)).catch(()=>{});let e=!Q.home;bS(`chest`),await gw(async()=>{fw.enter(),wE(.016)}),EC(),e&&await vS(null,`It smells of pine and old books. A note on the table says: “All yours. Moss.”`,`Lanternlings you send home will live here. Press Decorate to move things round, or to buy more.`),ow(`home`),cw()}function mT(){fw.leave(),CS.add(lC.root),wC.copy($)}async function hT(){ow(`cut`),bS(`chest`),await gw(async()=>{mT(),uC=`cut`,wE(.016)}),mC=1.5,EC(),ow(`walk`),cw()}async function gT(){ow(`decorate`),await fw.decorate(SS.domElement),iT(`decorated`),EC(),ow(`home`),cw()}async function _T(){ow(`cut`),await h2(`Go to bed?`,[`Sleep until morning`,`Not yet`],`Your whole team rests too.`)===0&&(await gw(async()=>{eC.shared||(eC.time=.29),[...Q.party,...Q.box].forEach(rf),lC.root.rotation.y=0}),bS(`heal`),EC(),await vS(null,eC.shared&&eC.isNight?`You all slept well. It’s still dark out, because everyone online shares one sky.`:`Morning! Everyone slept well, and somebody has stolen half the blanket.`)),ow(`home`)}function vT(){let e=lC,t=e.root.rotation.y;(lC=new Tn(Si(Q.look,q.me?.look),!0,`hero`)).root.position.copy(e.root.position),lC.root.rotation.y=t,yf(lC.root),CS.add(lC.root),e.dispose(),e.root.removeFromParent(),lw.ctx.player=uw.ctx.player=lC}async function yT(e=!1){uC=`dress`;let t=q.me?.look,n=await E2(yi(Q.look,t),{first:e,owned:()=>t1(Q),coins:()=>Q.coins,buy:e?null:(e,t)=>Q.coins<t?!1:(Q.coins-=t,(Q.closet=Array.isArray(Q.closet)?Q.closet:[]).push(e),bS(`item`),EC(),!0),change:e=>{Q.look=wi(e),bS(`cloth`)}});Q.look=wi(n),vT(),e&&(lC.root.rotation.y=0),lC.emote(`cheer`),uC=`cut`,Q.party.length&&EC(),m3(n.coat),uw.retell()}var bT=0,xT=null,ST=null,CT=!1,wT=()=>[`reveal`,`travel`,`leaving`].includes(rC?.state),TT=e=>new Promise(t=>setTimeout(t,e)),ET=()=>xT||=dr([...R[r_(ew()?.z??18)].wild.map(e=>Array.isArray(e)?e[0]:e.sp||e),...Tr],wT).catch(()=>{xT=null,setTimeout(ET,8e3)}),eE=e=>e.flatMap(e=>[e.sp,B[e.sp]?.evo?.[0]]).filter(Boolean),tE=()=>ST||=(async()=>{let e=async()=>{for(await TT(CT?0:24);!CT&&wT();)await TT(80)};iC.busy=!0,await ve(),await e();let t=new f_(CS,eC,!0),n=t.steps();for(;!n.next().done;)bT=Math.min(.9,bT+.035),await e();cC=new c5,await nE(),sC=t,bT=1})().catch(e=>{throw ST=null,e}).finally(()=>{iC.busy=!1});async function nE(e=CS,t=wS,n=iC.scene){let r=SS.getRenderTarget();SS.setRenderTarget(n||null);let i=SS.compileAsync(e,t);SS.setRenderTarget(r),await Promise.race([i,TT(4e3)]).catch(()=>{})}iC.before=()=>rC?.alive?nE(rC.scene,rC.cam,null):uC===`stage`?nE(cC.scene,cC.cam,null):sC&&nE(CS,wS,null);async function rE(){if(CT=!0,await tE(),!lw){lC=new Tn(Si(``),!0,`hero`),CS.add(lC.root),tt.forEach(e=>eC.addFire(e.x,.15,e.z)),sC.fires.forEach(e=>{e.visible=!1}),sC.barriers.forEach(e=>yf(e,.8)),sC.pickups.forEach(e=>yf(e.mesh)),yf(lC.root);for(let e of j)f2[e.name]=[e.look,e.kind];for(let e of l0)f2[e.name]=[e.look,e.role];lw=new b0({home:()=>pT(),homeward:()=>g4||Q.found.includes(`cabin`),scene:CS,world:sC,pos:$,player:lC,save:()=>Q,ui:wy,sfx:bS,setMode:ow,persist:EC,wild:Tw,makeCreature:nf,heal:rf,atmosphere:eC,Person:Tn,changed:()=>cw(),did:iT}),uw=new r6({scene:CS,pos:$,player:lC,save:()=>Q,mode:()=>uC,setMode:ow,persist:EC,duel:ww,raid:()=>dw,travel:sE,open:oE,coat:e=>{Q.look=wi({...yi(Q.look),coat:e}),vT(),EC()},changed:()=>cw(),reload:(e,t)=>{e.x=$.x,e.z=$.z,function(e){Q=e,sC.sync(Q),lw.sync(),cw()}(e),tw(`seen`,t),tw(`caught`,t),q.hold=!1,EC()}}),dw=new i8({scene:CS,life:lw,world:sC,pos:$,save:()=>Q,mode:()=>uC,fight:yw,ui:wy,sfx:bS,online:uw,setMode:ow,persist:EC,makeCreature:nf,met:e=>{tw(`seen`,e),tw(`caught`,e)}}),fw=new b5({save:()=>Q,player:()=>lC,ui:wy,sfx:bS,toast:yS,heal:rf,persist:EC,night:()=>eC.night,exit:hT,sleep:_T,placed:()=>iT(`placed`),petted:e=>{bS(`heal`),bv(e.sp);let t=Date.now();lw.event(`pet`),iE.get(e.uid)>t-4e4||(iE.set(e.uid,t),lw.befriend(e,4))},tune:()=>[0,2,4,7,4,7,9,7,4,2,0].forEach((e,t)=>setTimeout(()=>cy(e),t*190))}),addEventListener(`visibilitychange`,()=>{document.hidden&&Q&&q.me&&(nw()&&EC(),h3(Q))})}}var iE=new Map,aE=e=>!e||(e>4?Q.won:Q.beaten.includes(j.find(t=>t.kind===`keeper`&&t.gate===e-1).id)),oE=e=>g4||aE(e)&&!!Q?.found.includes(`camp${e}`);async function sE(e){oE(e)&&tt[e]&&await cE(tt[e].x,tt[e].z+2.6)}async function cE(e,t){ow(`cut`),await gw(async()=>{fw.on&&mT(),$.set(e,0,t),wC.copy($),wE(.016)}),mC=2.5,EC(),ow(`walk`),cw()}async function lE(){let e=uC,t=dw.active?dw.root.position:null;ow(`menu`),document.querySelectorAll(`.toast`).forEach(e=>e.remove()),bS(`click`);let n=await function(e){return new Promise(t=>{let{pos:n,save:r,reached:i}=e,a=t=>e.free||i(t),o=e=>{let t=e7.findIndex(t=>e>t.z1);return t<0?e7.length-1:t},s=t=>e.free||r.found.includes(t),c=r7.find(e=>e.kind===`keeper`&&!r.beaten.includes(e.id))||!r.won&&r7.find(e=>e.kind===`champion`),l=Object.fromEntries(n7.map(e=>[e.id,e])),u=[...C5.map(t=>{let n=o(t.z),r=s(t.id);if(!a(n))return null;let i=t.id===`cabin`,c=t.id.startsWith(`camp`),u=i?`home`:c?`camp`:`place`;return r?{kind:u,name:t.name,x:t.x,z:t.z,pic:i?`Home`:c?`Ember`:`Quests`,about:i?`Your own front door, and whoever is resting behind it.`:c?`A warm fire, a shop and a place to rest your team.`:l[t.id].about,act:i?`Go home`:`Go there`,go:i?!e.inside&&{cabin:!0}:{x:t.x,z:t.z+(c?2.6:9.5)}}:{kind:`${u}.locked`,name:t.place?`Not explored yet`:t.name,x:t.x,z:t.z,pic:`Lock`,about:t.place?`Something is out here. Follow the side path to find it.`:i?`Walk the side path west from the first camp. After that you can come back from anywhere.`:`Walk to this camp once. After that you can come back from anywhere.`}}),c&&a(c.gate??4)&&{kind:`goal`,name:c.name,x:c.x,z:c.z,pic:`Light`,about:c.kind===`keeper`?`Your next battle. Win it and the gate opens.`:`The last battle, under the Great Lantern.`},e.gloom&&{kind:`gloom`,name:e.gloom.name,x:e.gloom.x,z:e.gloom.z,text:`!`,about:`A big shadowed creature. Everyone nearby can fight it together.`}].filter(Boolean),d=null,f=e=>{removeEventListener(`keydown`,p,!0),clearInterval(ne),A.remove(),t(e)},p=e=>{(e.key===`Escape`||e.key.toLowerCase()===`m`)&&(e.preventDefault(),e.stopImmediatePropagation(),f(null))},m=G(`div.map-info`,{ariaLive:`polite`}),h=new Map,g=new Map,_=e=>{uy(`click`),d=e;for(let[t,n]of[...g,...h])n.ariaPressed=String(t===e);g.get(e).scrollIntoView({block:`nearest`,inline:`nearest`,behavior:`smooth`}),v()},v=()=>{let e=d;m.replaceChildren(...e?[G(`h3`,{},e.name),G(`p`,{},e.about),e.go?G(`button.btn.gold`,{onclick:()=>{uy(`click`),f({...e.go,name:e.name})}},e.act):``]:[G(`h3`,{},`Where to?`),G(`p`,{},`Pick anywhere you have already been and you’ll be there in a moment. Everywhere else, you have to walk to first.`)])},y=e=>e.pic?Cp(e.pic):e.text;for(let e of u)g.set(e,G(`button.pin.${e.kind}`,{style:`left:${m7(e.x)};top:${h7(e.z)}`,title:e.name,ariaLabel:e.name,onclick:()=>_(e)},y(e))),e.kind!==`place.locked`&&h.set(e,G(`button.map-row`,{onclick:()=>_(e)},G(`span.pin.${e.kind}`,{},y(e)),e.name));let b=G(`div.map-me`,{title:`You`}),x=G(`div`),S=()=>{let t=e.inside?oh:n;b.style.left=m7(t.x),b.style.top=h7(t.z),b.style.rotate=`${180-e.turn()*57.3}deg`,x.replaceChildren(...e.others().map(e=>G(`div.map-other`,{style:`left:${m7(e.x)};top:${h7(e.z)}`},G(`i`),e.name)))},C=e7.map((e,t)=>{let n=t?e.z0:or(o7),r=t===e7.length-1?or(s7):e.z1,i=a(t);return G(`div.map-zone${i?``:`.shut`}`,{style:`top:${h7(r)};height:${(n-r)/i7/l7*100}%`},G(`b`,{},e.name),!i&&G(`span`,{},Cp(`Lock`),`Not open yet`))}),w=G(`div.map-sheet`,{},function(){if(T7)return T7;let e=e=>({...e,x:d7(e.x),z:f7(e.z)}),t=e=>e.map(([e,t])=>[d7(e),f7(t)]),n=R.map(e=>({z0:f7(e.z0),z1:f7(e.z1)})),r=tt.map(e),i=St.map(e),a=ut.map(e),o=Te.map(([e,t,n,r])=>[d7(e),f7(t),n/i7,r/i7]),s=t(xt),c=on.map(t),l=e(oh),[u,d]=x7(),f=b7(77),p=(e,t=1)=>(Math.sin(e*1.7)+Math.sin(e*.63+2)*1.4+Math.sin(e*3.9)*.4)*t;T7=u,d.fillStyle=`#efe0bd`,d.fillRect(0,0,u.width,u.height),d.lineJoin=d.lineCap=`round`,n.forEach((e,t)=>{let r=t?e.z0:o7,i=t===n.length-1?s7:e.z1;for(let[e,n]of[[.5,0],[.3,7]]){d.globalAlpha=e,d.fillStyle=v7[t],d.beginPath();for(let e=0;e<=u.width;e+=12)d.lineTo(e,_7(i)+p(e/60+t,5)+n);for(let e=u.width;e>=0;e-=12)d.lineTo(e,_7(r)+p(e/60+t-1,5)-n);d.fill()}});for(let e=0;e<420;e++){let e=f()*u.width,t=f()*u.height,n=20+f()*90,r=d.createRadialGradient(e,t,0,e,t,n),i=f()<.5?`255,248,226`:`150,104,52`;r.addColorStop(0,`rgba(${i},.09)`),r.addColorStop(1,`rgba(${i},0)`),d.globalAlpha=1,d.fillStyle=r,d.fillRect(e-n,t-n,n*2,n*2)}for(let e=0;e<9e3;e++)d.globalAlpha=.05+f()*.08,d.fillStyle=f()<.5?`#fff`:`#6d4a28`,d.fillRect(f()*u.width,f()*u.height,1+f()*3,1);d.globalAlpha=1,d.strokeStyle=p7,d.lineWidth=2;for(let[e,t,n,r]of o){let i=(i,a,o)=>{d.beginPath();for(let a=0;a<=90;a++){let o=a/90*6.283,s=n>40?0:p(o*2,.02)*Math.sin(o/2);d.lineTo(g7(e+Math.cos(o)*(n*i+n*s)),_7(t+Math.sin(o)*(r*i+r*s)))}d.closePath(),o?(d.strokeStyle=a,d.lineWidth=o,d.stroke()):(d.fillStyle=a,d.fill())};i(1,t<-130&&t>-180?`#dff1f6`:`#83bfcb`),i(n>40?.93:.86,`#ffffffa0`,2.5),i(n>40?.84:.68,`#ffffff70`,2),n>40&&i(.72,`#ffffff50`,2),i(1,p7,2.6)}d.lineWidth=2,d.strokeStyle=`#ffffffb0`;for(let e=0;e<15;e++){let t=60+e*92+f()*30,n=14+f()*26;d.beginPath(),d.arc(t,n,8,3.5,5.9),d.arc(t+14,n,8,3.5,5.9),d.stroke()}for(let[e,t]of[[c,5],[[s],9]])for(let n of e)for(let[e,r,i]of[[`#f7ecd0`,t+6,[]],[`#a5673a`,t*.62,[13,11]]])d.strokeStyle=e,d.lineWidth=r,d.setLineDash(i),d.beginPath(),n.forEach(([e,t],r)=>{if(!r)return d.moveTo(g7(e),_7(t));let[i,a]=n[r-1];d.quadraticCurveTo(g7((i+e)/2)+p(r+e,5),_7((a+t)/2)+p(r*2+t,4),g7(e),_7(t))}),d.stroke();d.setLineDash([]);let m=[],h=(e,t,n)=>m.every(r=>Math.hypot(r.x-e,(r.z-t)*1.3)>(r.r||5)+n)&&[s,...c].every(n=>n.every(([r,i],a)=>{if(!a)return!0;let[o,s]=n[a-1],c=r-o,l=i-s,u=Math.max(0,Math.min(1,((e-o)*c+(t-s)*l)/(c*c+l*l)));return Math.hypot(e-o-c*u,t-s-l*u)>5}))&&o.every(([n,r,i,a])=>((e-n)/(i+4))**2+((t-r)/(a+4))**2>1),g=(e,t,n,r,i=0,a)=>m.push({kind:e,x:t,z:n,s:r,r:i,col:a}),_=(e,t,n)=>{for(let r=0;r<e;r++)n(Math.sin(r/e*6.283)*t,Math.cos(r/e*6.283)*t*.62,r)},v=Object.fromEntries(i.map(e=>[e.id,e])),y=(e,t,n,r,i,a)=>g(t,v[e].x+n,v[e].z+r,i,4,a);g(`house`,l.x,l.z+1,15,11),r.forEach(e=>g(`tent`,e.x,e.z+1,10,9)),g(`lamp`,0,-205,14,9),_(12,6.5,(e,t,n)=>y(`daisies`,`flower`,e,t,4,[`#fff`,`#f3a9c0`,`#c9a5e8`][n%3])),y(`daisies`,`stone`,0,1,7,`#cfc6b4`),_(8,6,(e,t)=>y(`mushrooms`,`shroom`,e,t,6));for(let[e,t]of[[-4,-3],[4,0],[-2,3.5]])y(`giants`,`log`,e,t,11);for(let e of[-6,-2,2,6])y(`pillars`,`pillar`,e,e%4?0:2,9);for(let[e,t]of[[-10,4],[10,2],[8,-6]])y(`oasis`,`palm`,e,t,11,y7[5]);_(7,6,(e,t)=>y(`teeth`,`stone`,e,t,7,`#d5dee2`));for(let[e,t]of[[-12,9],[14,7]])y(`lake`,`pine`,e,t,9,y7[3]);_(7,6,(e,t)=>y(`whisper`,`pillar`,e,t,7)),y(`needle`,`stone`,0,2,17,`#cbbfe0`);for(let[e,t]of[[-13,4],[11,6],[-9,-8]])y(`bay`,`palm`,e,t,11,y7[5]);for(let[e,t]of[[-6,-2],[0,-3],[6,-2],[-3,2],[3,2]])y(`crystals`,`crystal`,e,t,9);for(let e of[-5,0,5])for(let t of[-2,3])y(`orchard`,`oak`,e,t,7,`#a5b84e`);_(7,6,(e,t)=>y(`hollow`,`pine`,e,t,9,y7[1]));for(let e of[-3,3])y(`sungate`,`pillar`,e,1,13);_(6,4.5,(e,t)=>y(`cairns`,`stone`,e,t,5,`#d5dee2`)),_(8,4.5,(e,t,n)=>y(`shells`,n%2?`crystal`:`flower`,e,t,4,`#f3a9c0`)),a.forEach((e,t)=>{for(let n=-107;n<110;n+=8.5){let r=n+f()*3;Math.abs(r-e.x)>8&&g(`peak`,r,e.z+1+f()*3,9+f()*5,6,[`#b9b58a`,`#a7a292`,`#d08e5c`,`#cfd9de`,`#a397bd`][t])}for(let t of[-3.4,3.4])g(`pillar`,e.x+t,e.z+2,8,4)}),n.forEach((e,t)=>{for(let n=0,r=t===4?260:620;n<r;n++){let n=-105+f()*210,r=e.z1+5+f()*((t?e.z0:35)-e.z1-6),i=Math.abs(n)>92||r>29;f()<(i?1:.3)&&h(n,r,i?-1:2.6+f()*5)&&g([`oak`,`pine`,f()<.45?`cactus`:`stone`,`pine`,f()<.6?`stone`:`crystal`,`palm`][t],n,r,7+f()*3,4,t===2?`#d98a55`:t===4?`#b7a8d6`:y7[t])}}),m.sort((e,t)=>e.z-t.z);for(let e of m)d.strokeStyle=p7,d.lineWidth=2,w7[e.kind](d,g7(e.x),_7(e.z),e.s*u7*.9,e.col);{let e=g7(88),t=_7(24);d.fillStyle=`#f7ecd0e8`,C7(d,`#f7ecd0`,e,t,46),C7(d,null,e,t,40);for(let n=0;n<4;n++){let r=n*1.571,i=n%2?.62:.86;S7(d,n?`#e2c48c`:`#d8604c`,[[e+Math.sin(r)*46*i,t-Math.cos(r)*46*i],[e+Math.cos(r)*8,t+Math.sin(r)*8],[e-Math.cos(r)*8,t-Math.sin(r)*8]])}}let b=d.createRadialGradient(u.width/2,u.height/2,u.width*.5,u.width/2,u.height/2,u.height*.62);return b.addColorStop(0,`#7a4a1e00`),b.addColorStop(1,`#7a4a1e55`),d.fillStyle=b,d.fillRect(0,0,u.width,u.height),u}(),!e.free&&function(e){let[t,n]=x7(),r=b7(9),i=document.createElement(`canvas`);i.width=t.width*.25,i.height=t.height*.25;let a=i.getContext(`2d`);n.fillStyle=`#e9d8b2`,n.fillRect(0,0,t.width,t.height),n.lineCap=`round`;for(let e=26;e<t.height;e+=58)for(let i=(e/58|0)%2*62;i<t.width;i+=124){let t=i+r()*34,a=e+r()*20,o=13+r()*9;n.strokeStyle=`#b8935f90`,n.lineWidth=2.5,n.fillStyle=`#f4e8ca`,n.beginPath(),n.arc(t,a,o*.7,2.6,5.2),n.arc(t+o,a-o*.35,o*.85,3.7,6),n.arc(t+o*2,a,o*.65,4.4,.6),n.lineTo(t-o*.6,a+o*.36),n.closePath(),n.fill(),n.stroke()}for(let t=0;t<20;t++)for(let n=0;n<13;n++)if(e[t]>>n&1){let[e,r]=w5(n,t).map((e,t)=>t?f7(e):d7(e)),i=37/i7*.86*u7*.25,o=a.createRadialGradient(g7(e)*.25,_7(r)*.25,i*.5,g7(e)*.25,_7(r)*.25,i);o.addColorStop(0,`#000`),o.addColorStop(1,`#0000`),a.fillStyle=o,a.fillRect(g7(e)*.25-i,_7(r)*.25-i,i*2,i*2)}return n.globalCompositeOperation=`destination-out`,n.drawImage(i,0,0,t.width,t.height),n.drawImage(i,0,0,t.width,t.height),t}(r.fog),C,[...g.values()],x,b),T=G(`div.map-scroll`,{tabIndex:0,ariaLabel:`The map. Drag to look around.`},w),ee=n7.filter(e=>s(e.id)).length,E=1,D=null,te=0,O=(e,t=T.clientWidth/2,n=T.clientHeight/2)=>{let r=E;E=Math.max(1,Math.min(3,e));let i=E/r,a=(T.scrollLeft+t)*i-t,o=(T.scrollTop+n)*i-n;w.style.width=`${E*100}%`,T.scrollLeft=a,T.scrollTop=o},k=(e,t)=>{let n=T.getBoundingClientRect();return[e-n.left,t-n.top]};T.addEventListener(`wheel`,e=>{e.preventDefault(),O(E*Math.exp(-Math.sign(e.deltaY)*.16),...k(e.clientX,e.clientY))},{passive:!1}),T.addEventListener(`pointerdown`,e=>{e.pointerType===`mouse`&&!e.target.closest(`button`)&&(D=[e.clientX,e.clientY],T.setPointerCapture(e.pointerId))}),T.addEventListener(`pointermove`,e=>{D&&=(T.scrollLeft+=D[0]-e.clientX,T.scrollTop+=D[1]-e.clientY,[e.clientX,e.clientY])});for(let e of[`pointerup`,`pointercancel`])T.addEventListener(e,()=>{D=null});T.addEventListener(`touchmove`,e=>{let[t,n]=e.touches;if(!n)return;e.preventDefault();let r=Math.hypot(t.clientX-n.clientX,t.clientY-n.clientY);te&&O(E*r/te,...k((t.clientX+n.clientX)/2,(t.clientY+n.clientY)/2)),te=r},{passive:!1});for(let e of[`touchstart`,`touchend`])T.addEventListener(e,()=>{te=0},{passive:!0});let A=e2(G(`div.map`,{role:`dialog`,ariaLabel:`Map of the valley`},G(`div.map-frame`,{},T,G(`div.map-zoom`,{},G(`button.round`,{ariaLabel:`Closer`,title:`Closer`,onclick:()=>O(E*1.4)},`+`),G(`button.round`,{ariaLabel:`Further away`,title:`Further away`,onclick:()=>O(E/1.4)},`−`))),G(`div.map-side`,{},G(`header`,{},G(`h2`,{},`The valley`),G(`button.round`,{ariaLabel:`Close the map`,title:`Close`,onclick:()=>{uy(`click`),f(null)}},Cp(`Close`))),G(`p.map-count`,{},`${ee} of ${n7.length} hidden places found`),m,G(`div.map-list`,{},[...h.values()]))));addEventListener(`keydown`,p,!0);let ne=setInterval(S,500);S(),v(),T.scrollTop=parseFloat(b.style.top)/100*w.offsetHeight-T.clientHeight/2,A.querySelector(`.round`).focus({preventScroll:!0})})}({free:g4,pos:$,save:Q,turn:()=>fw.on?Math.PI:lC.root.rotation.y,inside:fw.on,reached:aE,gloom:t&&{name:`Gloom ${B[dw.now.sp].name}`,x:t.x,z:t.z},others:()=>[...uw.others.values()].map(e=>({name:e.name,x:e.root.position.x,z:e.root.position.z}))});if(n?.cabin)return $.set(oh.door.x,0,oh.door.z+.6),wC.copy($),pT();if(n)return cE(n.x,n.z);ow(e),cw()}async function uE(){let e=uC;if(ow(`menu`),await h2(`Back to the title screen?`,[`Yes, save and go`,`Keep playing`],`Your game is saved first.`)!==0)return ow(e),cw();ow(`cut`),await hw(!0),EC(),q.me&&(await h3(Q),uw.leave()),location.reload()}var dE=``;async function fE(){let e=uC;ow(`menu`);let t=await n3({save:Q,ui:wy,travel:sE,time:e=>{eC.time=e},changed:()=>{sC.sync(Q),lw.sync(),sT(),EC(),cw(),gC.style.display=`none`},leave:()=>{EC(),location.search=``},reset:async()=>{if(await h2(`Start the test game over?`,[`Yes, start over`,`Keep it`],`Your real game stays as it is.`)===0){try{localStorage.removeItem(xS)}catch{}location.reload()}}});ow(e),fw?.on&&fw.gather(),cw(),t&&await t()}async function pE(e){let t=de((e.party||[]).slice(0,1).map(e=>e.sp));t.catch(()=>{}),CT=!0,tE().catch(()=>{}),await rC.leave(async()=>{await t,Q={...TC(),...e},e.lay!==2&&(Q.lay=2,e.party?.length&&(Q.x=di(Q.x)||0,Q.z=or(Q.z)||18),delete Q.fog),function(e,t){if(Array.isArray(e.found)||(e.found=[]),e.found=e.found.filter(e=>C5.some(t=>t.id===e)),Array.isArray(e.fog)&&e.fog.length===20&&e.fog.every(e=>Number.isInteger(e)&&e>=0&&e<8192))return e;e.fog=Array(20).fill(0);let n=R.map((e,t)=>t).filter(e=>t(e)),r=n.at(-1),i=t=>{e.found.includes(t)||e.found.push(t)};if(e.party.length){for(let t of n)if(t<r||t<=e.camp){i(`camp${t}`);for(let[n,r]of xt)r<=R[t].z0&&r>R[t].z1&&T5(e,n,r);T5(e,tt[t].x,tt[t].z)}e.home&&(i(`cabin`),T5(e,oh.x,oh.z))}return T5(e,e.x,e.z),e}(Q,aE),await rE(),eC.shared=q.me&&!g4?()=>function(e){let t=e/1e3,n=t%528,r=Math.floor(t/bb),i=t%bb,a=10+xb(r*3+1)*60,o=36+xb(r*3+2)*34;return{time:n<vb?.23+n/vb*.64:(.87+(n-vb)/yb*.36)%1,rain:xb(r*3)<.42&&i>a&&i<a+o}}(Sb.now()):null,Sb.sync(),rv?Q.muted=nv:pv(Q.muted),Number.isFinite(e.time)&&(eC.time=e.time),sT(),$.set(Q.x,0,Q.z),wC.copy($),vT(),sC.sync(Q),lw.sync(),dC=-1,vC=1.7,uC=`cut`,await nE(),wE(.016)},()=>bT),!q.me&&!g4&&u3(),rC=null,iC.auto&&iC.level===1&&!n9&&(iC.level=0,iC.w=0),Q.party.length?(sw(),ow(`walk`),q.dirty&&EC(),Q.home||rT(`You have a cabin! Follow the path west from the first camp.`)):fT()}var mE=()=>ew(q.me?_3():xS);async function hE(e){let t=await b3(ew(),ew)||TC();e&&(t.look=e),await pE(t)}var gE=e=>{console.warn(e),yS(e.message||`Could not load your saved game.`)},_E={menu(){let e=ew(),t=q.me,n=!1,r=e=>async()=>{if(!n){n=!0;try{await e()}catch(e){gE(e)}n=!1}};return g4?Object.assign([{label:e?`Continue`:`Play`,main:!0,run:r(()=>pE(e||TC()))},{label:`Leave test mode`,small:!0,run:()=>{location.search=``}}],{hello:`Test mode: cheats are on.`}):t?Object.assign([{label:`Continue`,main:!0,run:r(hE)},{label:`Log out`,small:!0,run:r(()=>p3(null))}],{hello:`Welcome back, ${t.name}.`}):e?[{label:`Continue`,main:!0,run:r(()=>pE(e))},{label:`Log in`,run:()=>rC.travel(!1)},{label:`Register`,small:!0,run:()=>rC.travel(!0)},{label:`New game`,small:!0,run:r(async()=>{await h2(`Start over?`,[`Yes, start a new game`,`Keep my save`],`This replaces your saved game.`)===0&&await pE(TC())})}]:[{label:`Play`,main:!0,run:()=>rC.travel(!0)},{label:`Log in`,run:()=>rC.travel(!1)}]},async submit(e,t){await x3(e,t),await hE(e&&t.style).catch(e=>{if(rC?.state===`busy`)throw e;gE(e)})},guest:e=>pE({...ew()||TC(),...e&&{look:e}}).catch(gE)},vE=(e,t,n)=>t<4.6&&Math.abs(e-oh.x)<oh.w/2+.7&&Math.abs(n-oh.z)<oh.d/2+.7;function yE(){let e=h9(!0,dT,pw);if(!nw())return null;e&&(e.cx||e.cy)&&aw.turn(-e.cx*.045,e.cy*.025);let t=e&&(e.x||e.y)?e:SC,n=(...e)=>e.some(e=>xC.has(e));return{...aw.steer(+!!n(`d`,`arrowright`)-!!n(`a`,`arrowleft`)+t.x,+!!n(`s`,`arrowdown`)-!!n(`w`,`arrowup`)+t.y,fw?.on?aw.indoors.yaw:aw.yaw),run:xC.has(`shift`)||SC.run||!!e?.run}}function bE(e){(e?.id!==hC?.id||e?.label!==hC?.label)&&(hC?.el.remove(),hC=e,e&&(e.el=_S(gS(`button.prompt`,{tabIndex:-1,onclick:dT},gS(`kbd`,{},r9()?`A`:`E`),e.label))),CC.pad?.offer(!!e))}var xE=new z,SE=0;function CE(e){requestAnimationFrame(CE);let t=Math.min(.05,(e-_C)/1e3);_C=e,function(e){nw()||h9(!1),rC?.alive?(rC.update(e),rC.alive&&iC.render(rC.scene,rC.cam,{x:0,y:0,w:innerWidth,h:innerHeight},rC.look)):sC&&wE(e)}(t)}function wE(e){if(uC===`stage`){ny({zone:r_($.z),night:eC.night,rain:0,fire:99,battle:!0});let t=document.querySelector(`.deck`)?.offsetHeight||0,n=innerHeight-t;cC.cam.clearViewOffset(),cC.update(e,innerWidth/n),cC.cam.setViewOffset(innerWidth,n,0,0,innerWidth,innerHeight),iC.render(cC.scene,cC.cam,{x:0,y:0,w:innerWidth,h:innerHeight}),S.value+=e;return}if(fw?.on)return function(e){if(uC===`home`){let t=yE();t&&(fw.walk(e,t.x,t.z,t.run),bE(fw.nearby()))}if(!fw.on)return;let t=r_($.z);if(gy(`title`),ny({zone:t,night:eC.night,rain:eC.rain,fire:2.5+Math.hypot(fw.pos.x,fw.pos.z+3.5)*.5,indoors:!0}),eC.update(e,{pos:$,zone:t,moving:!1,active:uC===`home`,camera:wS}),uw.update(e,uC),H.on)H.update(e),iC.render(H.scene,H.cam,{x:0,y:0,w:innerWidth,h:innerHeight},H.look);else{if(aw.update(e),fw.turn=aw.indoors,fw.update(e,!0),lC.speed>.3){let e=Math.floor(lC.phase*2);e!==SE&&(SE=e,wv(`dirt`,!1))}iC.render(fw.scene,fw.cam,{x:0,y:0,w:innerWidth,h:innerHeight},fw.look)}}(e);uC===`walk`&&r9()&&!e9.asked&&(ow(`menu`),u9(sw).then(()=>ow(`walk`))),uC===`walk`&&function(e){let t=yE();if(!t)return;let{x:n,z:r,run:i}=t,a=Math.hypot(n,r);if(mC=Math.max(0,mC-e),a>.15){let t=(i?7.4:4.7)*(_4.fast?2:1)*Math.min(1,a),o=$.x,s=$.z;$.x+=n/a*t*e,$.z+=r/a*t*e,sC.collide($,.38),lC.speed=t;let c=Math.atan2(n,r)-lC.root.rotation.y;if(lC.root.rotation.y+=Math.atan2(Math.sin(c),Math.cos(c))*Math.min(1,e*13),c_($.x,$.z)&&!mC&&!_4.quiet&&(fC+=Math.hypot($.x-o,$.z-s))>pC)return fC=0,pC=5+Math.random()*11,Tw(p_(r_($.z)))}else lC.speed=0;for(let e of sC.pickups)e.mesh.visible&&Math.hypot($.x-e.x,$.z-e.z)<1.2&&(e.mesh.visible=!1,Q.picked.push(e.i),Q.bag[e.item]=(Q.bag[e.item]||0)+e.n,bS(`item`),yS(`Found ${e.n} × ${w[e.item].name}!`),EC());if(!mC&&!_4.quiet){for(let e of sC.roamers){let t=e.c.root.position;if(Math.hypot(t.x-$.x,t.z-$.z)<1.05)return sC.removeRoamer(e),Tw(e)}for(let e of Object.values(sC.npcs))if(e.kind===`trainer`&&!Q.beaten.includes(e.id)&&Math.hypot(e.x-$.x,e.z-$.z)<3.2)return bS(`alert`),Ew(e)}(function(){let e=`${$.x>>2},${$.z>>2}`;if(e===dE)return;dE=e,T5(Q,$.x,$.z);let t=E5(Q,$.x,$.z);if(t){if(t.place){let e=150+r_($.z)*100;Q.coins+=e,bS(`caught`),yS(`You found ${t.name}! +${e} coins. You can travel here from the map now.`)}else bS(`item`),yS(`${t.name} is unlocked. You can travel here from the map now.`);EC()}})(),bE(function(){let e=(e,t)=>Math.hypot($.x-e,$.z-t);for(let t of Object.values(sC.npcs))if(e(t.px,t.pz)<2.3)return{id:t.id,label:t.kind===`keeper`&&!Q.beaten.includes(t.id)||t.kind===`champion`&&!Q.won?`Challenge ${t.name}`:`Talk to ${t.name}`,run:()=>t.kind===`elder`?uT():t.kind===`host`?aT(t):t.kind===`trainer`||Q.beaten.includes(t.id)?lT(t):Ew(t)};for(let t of sC.merchants)if(e(t.x,t.z)<2)return{id:`m`+t.camp,label:`Shop`,run:async()=>{for(ow(`menu`);await i4(Q,[[`#d9a441`,`#7a4a2b`],{role:`merchant`,emote:`wave`,color:`#e8a33c`}])===`spin`;)await w2(Q,EC);EC(),ow(`walk`)}};return e(oh.door.x,oh.door.z)<1.5?{id:`cabin`,label:`Go inside your cabin`,run:pT}:dw.nearby()||uw.nearby()||lw.nearby()}())}(e);let t=r_($.z),n=R[t];if(uC===`walk`&&t!==dC&&(dC>=0&&yS(n.name),dC=t,uw.enter(t),lw.event(`zone`,{zone:t}),cw()),uC!==`battle`&&gy(`z`+t),ny({zone:t,night:eC.night,rain:eC.rain,fire:Math.min(...tt.map(e=>Math.hypot($.x-e.x,$.z-e.z)))}),lC.root.position.copy($),lC.update(e),sC.turf.setQuality(iC.quality,iC.level),sC.walkers=Object.values(lw.friends).filter(e=>e?.c).map(e=>e.c.root.position),sC.update(e,$,uC===`walk`,wS),lw.update(e,uC),uw.update(e,uC),dw.update(e,t),H.on){eC.update(e,{pos:$,zone:t,moving:!1,active:!1,camera:wS}),H.update(e),iC.render(H.scene,H.cam,{x:0,y:0,w:innerWidth,h:innerHeight},H.look);return}{vC+=(1-vC)*Math.min(1,e*1.6),wC.lerp(xE.copy($),Math.min(1,e*7)),yC+=(bC-yC)*Math.min(1,e*7);let t=vC*yC*(wS.aspect<1?1.12:1);aw.update(e),aw.place(wS,wC,10.6*t,9.6*t*(.5+.5*Math.min(1,yC)),{side:-wC.x*.06*yC*Math.cos(aw.yaw),blocked:vE}),it.value.set(-Math.sin(aw.yaw),-Math.cos(aw.yaw)),Ei.value.copy($).setY(.9).applyMatrix4(wS.matrixWorldInverse)}if(lC.speed>.3){let e=Math.floor(lC.phase*2);e!==SE&&(SE=e,wv([`grass`,`grass`,`dirt`,`snow`,`snow`,`dirt`][t],lC.speed>6,c_($.x,$.z)))}let r=lC.speed>.2;eC.update(e,{pos:$,zone:t,moving:r,running:lC.speed>6,active:uC===`walk`,camera:wS}),iC.render(CS,wS,{x:0,y:0,w:innerWidth,h:innerHeight},eC.look)}var TE=hS({guest:!!ew()}),EE=gS(`i`,{style:`width:0`}),eD=_S(gS(`div.opening`,{},gS(`div.o-cover`,{},gS(`p`,{},`Waking the Lanternlings…`),gS(`div.bar`,{},EE))));try{let e=f3(),t=e=>new Promise(t=>setTimeout(t,e));await Promise.all([g(gb,e=>{EE.style.width=`${e*100}%`},S6),Promise.race([document.fonts.load(`400 100px Caprasimo`,`LANTERNIGS`),t(4e3)]).catch(()=>{}),Promise.race([e,t(1500)])]);let n=()=>yi(mE()?.look,q.me?.look||0).coat;(rC=new _b({on:_E,coat:n(),style:mE()?.look})).air.setQuality(iC.quality),iC.auto&&(iC.level=Math.max(1,iC.level)),eD.remove(),requestAnimationFrame(CE),TE.then(T9),q.me||e.then(e=>{e&&rC?.alive&&rC.state!==`leaving`&&rC.meet(n(),mE()?.look)}),rC.begin(),setTimeout(()=>{ET(),tE().catch(e=>console.warn(e))},900)}catch(e){console.error(e),eD.querySelector(`p`).textContent=`The game could not load its models. Refresh the page to try again.`}