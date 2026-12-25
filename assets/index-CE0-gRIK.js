(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))s(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(u){if(u.ep)return;u.ep=!0;const f=i(u);fetch(u.href,f)}})();var Ad={exports:{}},hl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Uv;function PE(){if(Uv)return hl;Uv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,u,f){var h=null;if(f!==void 0&&(h=""+f),u.key!==void 0&&(h=""+u.key),"key"in u){f={};for(var d in u)d!=="key"&&(f[d]=u[d])}else f=u;return u=f.ref,{$$typeof:o,type:s,key:h,ref:u!==void 0?u:null,props:f}}return hl.Fragment=e,hl.jsx=i,hl.jsxs=i,hl}var Nv;function zE(){return Nv||(Nv=1,Ad.exports=PE()),Ad.exports}var dt=zE(),Rd={exports:{}},le={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lv;function IE(){if(Lv)return le;Lv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),_=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),M=Symbol.iterator;function T(D){return D===null||typeof D!="object"?null:(D=M&&D[M]||D["@@iterator"],typeof D=="function"?D:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,y={};function B(D,q,vt){this.props=D,this.context=q,this.refs=y,this.updater=vt||R}B.prototype.isReactComponent={},B.prototype.setState=function(D,q){if(typeof D!="object"&&typeof D!="function"&&D!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,D,q,"setState")},B.prototype.forceUpdate=function(D){this.updater.enqueueForceUpdate(this,D,"forceUpdate")};function I(){}I.prototype=B.prototype;function U(D,q,vt){this.props=D,this.context=q,this.refs=y,this.updater=vt||R}var z=U.prototype=new I;z.constructor=U,S(z,B.prototype),z.isPureReactComponent=!0;var O=Array.isArray;function N(){}var H={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function b(D,q,vt){var ft=vt.ref;return{$$typeof:o,type:D,key:q,ref:ft!==void 0?ft:null,props:vt}}function F(D,q){return b(D.type,q,D.props)}function it(D){return typeof D=="object"&&D!==null&&D.$$typeof===o}function st(D){var q={"=":"=0",":":"=2"};return"$"+D.replace(/[=:]/g,function(vt){return q[vt]})}var pt=/\/+/g;function ht(D,q){return typeof D=="object"&&D!==null&&D.key!=null?st(""+D.key):q.toString(36)}function k(D){switch(D.status){case"fulfilled":return D.value;case"rejected":throw D.reason;default:switch(typeof D.status=="string"?D.then(N,N):(D.status="pending",D.then(function(q){D.status==="pending"&&(D.status="fulfilled",D.value=q)},function(q){D.status==="pending"&&(D.status="rejected",D.reason=q)})),D.status){case"fulfilled":return D.value;case"rejected":throw D.reason}}throw D}function ot(D,q,vt,ft,Ct){var Nt=typeof D;(Nt==="undefined"||Nt==="boolean")&&(D=null);var Gt=!1;if(D===null)Gt=!0;else switch(Nt){case"bigint":case"string":case"number":Gt=!0;break;case"object":switch(D.$$typeof){case o:case e:Gt=!0;break;case v:return Gt=D._init,ot(Gt(D._payload),q,vt,ft,Ct)}}if(Gt)return Ct=Ct(D),Gt=ft===""?"."+ht(D,0):ft,O(Ct)?(vt="",Gt!=null&&(vt=Gt.replace(pt,"$&/")+"/"),ot(Ct,q,vt,"",function(Re){return Re})):Ct!=null&&(it(Ct)&&(Ct=F(Ct,vt+(Ct.key==null||D&&D.key===Ct.key?"":(""+Ct.key).replace(pt,"$&/")+"/")+Gt)),q.push(Ct)),1;Gt=0;var Rt=ft===""?".":ft+":";if(O(D))for(var wt=0;wt<D.length;wt++)ft=D[wt],Nt=Rt+ht(ft,wt),Gt+=ot(ft,q,vt,Nt,Ct);else if(wt=T(D),typeof wt=="function")for(D=wt.call(D),wt=0;!(ft=D.next()).done;)ft=ft.value,Nt=Rt+ht(ft,wt++),Gt+=ot(ft,q,vt,Nt,Ct);else if(Nt==="object"){if(typeof D.then=="function")return ot(k(D),q,vt,ft,Ct);throw q=String(D),Error("Objects are not valid as a React child (found: "+(q==="[object Object]"?"object with keys {"+Object.keys(D).join(", ")+"}":q)+"). If you meant to render a collection of children, use an array instead.")}return Gt}function J(D,q,vt){if(D==null)return D;var ft=[],Ct=0;return ot(D,ft,"","",function(Nt){return q.call(vt,Nt,Ct++)}),ft}function xt(D){if(D._status===-1){var q=D._result,vt=q();vt.then(function(ft){(D._status===0||D._status===-1)&&(D._status=1,D._result=ft,vt.status===void 0&&(vt.status="fulfilled",vt.value=ft))},function(ft){(D._status===0||D._status===-1)&&(D._status=2,D._result=ft,vt.status===void 0&&(vt.status="rejected",vt.reason=ft))}),D._status===-1&&(D._status=0,D._result=vt)}if(D._status===1)return D._result.default;throw D._result}var St=typeof reportError=="function"?reportError:function(D){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var q=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof D=="object"&&D!==null&&typeof D.message=="string"?String(D.message):String(D),error:D});if(!window.dispatchEvent(q))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",D);return}console.error(D)};function Vt(D){var q=H.T,vt={};vt.types=q!==null?q.types:null,H.T=vt;try{var ft=D(),Ct=H.S;Ct!==null&&Ct(vt,ft),typeof ft=="object"&&ft!==null&&typeof ft.then=="function"&&ft.then(N,St)}catch(Nt){St(Nt)}finally{q!==null&&vt.types!==null&&(q.types=vt.types),H.T=q}}function ae(D){var q=H.T;if(q!==null){var vt=q.types;vt===null?q.types=[D]:vt.indexOf(D)===-1&&vt.push(D)}else Vt(ae.bind(null,D))}var ve={map:J,forEach:function(D,q,vt){J(D,function(){q.apply(this,arguments)},vt)},count:function(D){var q=0;return J(D,function(){q++}),q},toArray:function(D){return J(D,function(q){return q})||[]},only:function(D){if(!it(D))throw Error("React.Children.only expected to receive a single React element child.");return D}};return le.Activity=g,le.Children=ve,le.Component=B,le.Fragment=i,le.Profiler=u,le.PureComponent=U,le.StrictMode=s,le.Suspense=p,le.ViewTransition=x,le.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=H,le.__COMPILER_RUNTIME={__proto__:null,c:function(D){return H.H.useMemoCache(D)}},le.addTransitionType=ae,le.cache=function(D){return function(){return D.apply(null,arguments)}},le.cacheSignal=function(){return null},le.cloneElement=function(D,q,vt){if(D==null)throw Error("The argument must be a React element, but you passed "+D+".");var ft=S({},D.props),Ct=D.key;if(q!=null)for(Nt in q.key!==void 0&&(Ct=""+q.key),q)!w.call(q,Nt)||Nt==="key"||Nt==="__self"||Nt==="__source"||Nt==="ref"&&q.ref===void 0||(ft[Nt]=q[Nt]);var Nt=arguments.length-2;if(Nt===1)ft.children=vt;else if(1<Nt){for(var Gt=Array(Nt),Rt=0;Rt<Nt;Rt++)Gt[Rt]=arguments[Rt+2];ft.children=Gt}return b(D.type,Ct,ft)},le.createContext=function(D){return D={$$typeof:h,_currentValue:D,_currentValue2:D,_threadCount:0,Provider:null,Consumer:null},D.Provider=D,D.Consumer={$$typeof:f,_context:D},D},le.createElement=function(D,q,vt){var ft,Ct={},Nt=null;if(q!=null)for(ft in q.key!==void 0&&(Nt=""+q.key),q)w.call(q,ft)&&ft!=="key"&&ft!=="__self"&&ft!=="__source"&&(Ct[ft]=q[ft]);var Gt=arguments.length-2;if(Gt===1)Ct.children=vt;else if(1<Gt){for(var Rt=Array(Gt),wt=0;wt<Gt;wt++)Rt[wt]=arguments[wt+2];Ct.children=Rt}if(D&&D.defaultProps)for(ft in Gt=D.defaultProps,Gt)Ct[ft]===void 0&&(Ct[ft]=Gt[ft]);return b(D,Nt,Ct)},le.createRef=function(){return{current:null}},le.forwardRef=function(D){return{$$typeof:d,render:D}},le.isValidElement=it,le.lazy=function(D){return{$$typeof:v,_payload:{_status:-1,_result:D},_init:xt}},le.memo=function(D,q){return{$$typeof:_,type:D,compare:q===void 0?null:q}},le.startTransition=Vt,le.unstable_useCacheRefresh=function(){return H.H.useCacheRefresh()},le.use=function(D){return H.H.use(D)},le.useActionState=function(D,q,vt){return H.H.useActionState(D,q,vt)},le.useCallback=function(D,q){return H.H.useCallback(D,q)},le.useContext=function(D){return H.H.useContext(D)},le.useDebugValue=function(){},le.useDeferredValue=function(D,q){return H.H.useDeferredValue(D,q)},le.useEffect=function(D,q){return H.H.useEffect(D,q)},le.useEffectEvent=function(D){return H.H.useEffectEvent(D)},le.useId=function(){return H.H.useId()},le.useImperativeHandle=function(D,q,vt){return H.H.useImperativeHandle(D,q,vt)},le.useInsertionEffect=function(D,q){return H.H.useInsertionEffect(D,q)},le.useLayoutEffect=function(D,q){return H.H.useLayoutEffect(D,q)},le.useMemo=function(D,q){return H.H.useMemo(D,q)},le.useOptimistic=function(D,q){return H.H.useOptimistic(D,q)},le.useReducer=function(D,q,vt){return H.H.useReducer(D,q,vt)},le.useRef=function(D){return H.H.useRef(D)},le.useState=function(D){return H.H.useState(D)},le.useSyncExternalStore=function(D,q,vt){return H.H.useSyncExternalStore(D,q,vt)},le.useTransition=function(){return H.H.useTransition()},le.version="19.3.1",le}var Ov;function lm(){return Ov||(Ov=1,Rd.exports=IE()),Rd.exports}var Be=lm(),Cd={exports:{}},dl={},wd={exports:{}},Dd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Pv;function BE(){return Pv||(Pv=1,(function(o){function e(k,ot){var J=k.length;k.push(ot);t:for(;0<J;){var xt=J-1>>>1,St=k[xt];if(0<u(St,ot))k[xt]=ot,k[J]=St,J=xt;else break t}}function i(k){return k.length===0?null:k[0]}function s(k){if(k.length===0)return null;var ot=k[0],J=k.pop();if(J!==ot){k[0]=J;t:for(var xt=0,St=k.length,Vt=St>>>1;xt<Vt;){var ae=2*(xt+1)-1,ve=k[ae],D=ae+1,q=k[D];if(0>u(ve,J))D<St&&0>u(q,ve)?(k[xt]=q,k[D]=J,xt=D):(k[xt]=ve,k[ae]=J,xt=ae);else if(D<St&&0>u(q,J))k[xt]=q,k[D]=J,xt=D;else break t}}return ot}function u(k,ot){var J=k.sortIndex-ot.sortIndex;return J!==0?J:k.id-ot.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],_=[],v=1,g=null,x=3,M=!1,T=!1,R=!1,S=!1,y=typeof setTimeout=="function"?setTimeout:null,B=typeof clearTimeout=="function"?clearTimeout:null,I=typeof setImmediate<"u"?setImmediate:null;function U(k){for(var ot=i(_);ot!==null;){if(ot.callback===null)s(_);else if(ot.startTime<=k)s(_),ot.sortIndex=ot.expirationTime,e(p,ot);else break;ot=i(_)}}function z(k){if(R=!1,U(k),!T)if(i(p)!==null)T=!0,O||(O=!0,it());else{var ot=i(_);ot!==null&&ht(z,ot.startTime-k)}}var O=!1,N=-1,H=5,w=-1;function b(){return S?!0:!(o.unstable_now()-w<H)}function F(){if(S=!1,O){var k=o.unstable_now();w=k;var ot=!0;try{t:{T=!1,R&&(R=!1,B(N),N=-1),M=!0;var J=x;try{e:{for(U(k),g=i(p);g!==null&&!(g.expirationTime>k&&b());){var xt=g.callback;if(typeof xt=="function"){g.callback=null,x=g.priorityLevel;var St=xt(g.expirationTime<=k);if(k=o.unstable_now(),typeof St=="function"){g.callback=St,U(k),ot=!0;break e}g===i(p)&&s(p),U(k)}else s(p);g=i(p)}if(g!==null)ot=!0;else{var Vt=i(_);Vt!==null&&ht(z,Vt.startTime-k),ot=!1}}break t}finally{g=null,x=J,M=!1}ot=void 0}}finally{ot?it():O=!1}}}var it;if(typeof I=="function")it=function(){I(F)};else if(typeof MessageChannel<"u"){var st=new MessageChannel,pt=st.port2;st.port1.onmessage=F,it=function(){pt.postMessage(null)}}else it=function(){y(F,0)};function ht(k,ot){N=y(function(){k(o.unstable_now())},ot)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(k){k.callback=null},o.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):H=0<k?Math.floor(1e3/k):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(k){switch(x){case 1:case 2:case 3:var ot=3;break;default:ot=x}var J=x;x=ot;try{return k()}finally{x=J}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(k,ot){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var J=x;x=k;try{return ot()}finally{x=J}},o.unstable_scheduleCallback=function(k,ot,J){var xt=o.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?xt+J:xt):J=xt,k){case 1:var St=-1;break;case 2:St=250;break;case 5:St=1073741823;break;case 4:St=1e4;break;default:St=5e3}return St=J+St,k={id:v++,callback:ot,priorityLevel:k,startTime:J,expirationTime:St,sortIndex:-1},J>xt?(k.sortIndex=J,e(_,k),i(p)===null&&k===i(_)&&(R?(B(N),N=-1):R=!0,ht(z,J-xt))):(k.sortIndex=St,e(p,k),T||M||(T=!0,O||(O=!0,it()))),k},o.unstable_shouldYield=b,o.unstable_wrapCallback=function(k){var ot=x;return function(){var J=x;x=ot;try{return k.apply(this,arguments)}finally{x=J}}}})(Dd)),Dd}var zv;function FE(){return zv||(zv=1,wd.exports=BE()),wd.exports}var Ud={exports:{}},Rn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Iv;function HE(){if(Iv)return Rn;Iv=1;var o=lm();function e(v){var g="https://react.dev/errors/"+v;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)g+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+v+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,g,x){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:M==null?null:M===h?h:""+M,children:v,containerInfo:g,implementation:x}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function _(v,g){if(v==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return Rn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Rn.browser=function(v){return{$$typeof:f,_reason:v}},Rn.createPortal=function(v,g){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(e(299));return d(v,g,null,x)},Rn.flushSync=function(v){var g=p.T,x=s.p;try{if(p.T=null,s.p=2,v)return v()}finally{p.T=g,s.p=x,s.d.f()}},Rn.preconnect=function(v,g){typeof v=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(v,g))},Rn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},Rn.preinit=function(v,g){if(typeof v=="string"&&g&&typeof g.as=="string"){var x=g.as,M=_(x,g.crossOrigin),T=typeof g.integrity=="string"?g.integrity:void 0,R=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;x==="style"?s.d.S(v,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:M,integrity:T,fetchPriority:R}):x==="script"&&s.d.X(v,{crossOrigin:M,integrity:T,fetchPriority:R,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},Rn.preinitModule=function(v,g){if(typeof v=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var x=_(g.as,g.crossOrigin);s.d.M(v,{crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(v)},Rn.preload=function(v,g){if(typeof v=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var x=g.as,M=_(x,g.crossOrigin);s.d.L(v,x,{crossOrigin:M,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},Rn.preloadModule=function(v,g){if(typeof v=="string")if(g){var x=_(g.as,g.crossOrigin);s.d.m(v,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(v)},Rn.requestFormReset=function(v){s.d.r(v)},Rn.unstable_batchedUpdates=function(v,g){return v(g)},Rn.useFormState=function(v,g,x){return p.H.useFormState(v,g,x)},Rn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Rn.version="19.3.1",Rn}var Bv;function GE(){if(Bv)return Ud.exports;Bv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Ud.exports=HE(),Ud.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fv;function VE(){if(Fv)return dl;Fv=1;var o=FE(),e=lm(),i=GE();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(f(t)!==t)throw Error(s(188))}function _(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var l=a.return;if(l===null)break;var c=l.alternate;if(c===null){if(r=l.return,r!==null){a=r;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===a)return p(l),t;if(c===r)return p(l),n;c=c.sibling}throw Error(s(188))}if(a.return!==r.return)a=l,r=c;else{for(var m=!1,E=l.child;E;){if(E===a){m=!0,a=l,r=c;break}if(E===r){m=!0,r=l,a=c;break}E=E.sibling}if(!m){for(E=c.child;E;){if(E===a){m=!0,a=c,r=l;break}if(E===r){m=!0,r=c,a=l;break}E=E.sibling}if(!m)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function g(t,n,a,r,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,l,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&g(t.child,n,a,r,l,c))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=x(t);return a===null||R(n,t,a.child,{foundSelf:!1}),n}function R(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&R(t,n,a.child,r))return!0;a=a.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var y=null,B=null;function I(t,n,a){return t===a?!0:t===n?(y=t,!0):!1}function U(t,n,a){return t===a?(B=t,!1):t===n?(B!==null&&(y=t),!0):!1}function z(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function O(t,n,a){for(var r=0,l=t;l;l=a(l))r++;l=0;for(var c=n;c;c=a(c))l++;for(;0<r-l;)t=a(t),r--;for(;0<l-r;)n=a(n),l--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var N=Object.assign,H=Symbol.for("react.element"),w=Symbol.for("react.transitional.element"),b=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),it=Symbol.for("react.strict_mode"),st=Symbol.for("react.profiler"),pt=Symbol.for("react.consumer"),ht=Symbol.for("react.context"),k=Symbol.for("react.forward_ref"),ot=Symbol.for("react.suspense"),J=Symbol.for("react.suspense_list"),xt=Symbol.for("react.memo"),St=Symbol.for("react.lazy"),Vt=Symbol.for("react.activity"),ae=Symbol.for("react.legacy_hidden"),ve=Symbol.for("react.memo_cache_sentinel"),D=Symbol.for("react.view_transition"),q=Symbol.for("react.recoverable"),vt=Symbol.iterator;function ft(t){return t===null||typeof t!="object"?null:(t=vt&&t[vt]||t["@@iterator"],typeof t=="function"?t:null)}var Ct=Symbol.for("react.client.reference");function Nt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Ct?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case F:return"Fragment";case st:return"Profiler";case it:return"StrictMode";case ot:return"Suspense";case J:return"SuspenseList";case Vt:return"Activity";case D:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case b:return"Portal";case ht:return t.displayName||"Context";case pt:return(t._context.displayName||"Context")+".Consumer";case k:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case xt:return n=t.displayName||null,n!==null?n:Nt(t.type)||"Memo";case St:n=t._payload,t=t._init;try{return Nt(t(n))}catch{}}return null}var Gt=Array.isArray,Rt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,wt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Re={pending:!1,data:null,method:null,action:null},Z=[],Qe=-1;function oe(t){return{current:t}}function $t(t){0>Qe||(t.current=Z[Qe],Z[Qe]=null,Qe--)}function Lt(t,n){Qe++,Z[Qe]=t.current,t.current=n}var pe=oe(null),Kt=oe(null),L=oe(null),A=oe(null);function at(t,n){switch(Lt(L,n),Lt(Kt,t),Lt(pe,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?H0(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=H0(n),t=G0(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}$t(pe),Lt(pe,t)}function _t(){$t(pe),$t(Kt),$t(L)}function $(t){var n=t.memoizedState;n!==null&&(Br._currentValue=n.memoizedState,Lt(A,t)),n=pe.current;var a=G0(n,t.type);n!==a&&(Lt(Kt,t),Lt(pe,a))}function nt(t){Kt.current===t&&($t(pe),$t(Kt)),A.current===t&&($t(A),Br._currentValue=Re)}var Dt,Et;function Tt(t){if(Dt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Dt=n&&n[1]||"",Et=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Dt+t+Et}var ee=!1;function Mt(t,n){if(!t||ee)return"";ee=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var gt=function(){throw Error()};if(Object.defineProperty(gt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(gt,[])}catch(Ut){var Y=Ut}Reflect.construct(t,[],gt)}else{try{gt.call()}catch(Ut){Y=Ut}gt=!1;try{var et=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),gt=!0,new t}finally{gt&&(et!==void 0?Object.defineProperty(t.prototype,"props",et):delete t.prototype.props)}}}else{try{throw Error()}catch(Ut){Y=Ut}(gt=t())&&typeof gt.catch=="function"&&gt.catch(function(){})}}catch(Ut){if(Ut&&Y&&typeof Ut.stack=="string")return[Ut.stack,Y.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),m=c[0],E=c[1];if(m&&E){var P=m.split(`
`),W=E.split(`
`);for(l=r=0;r<P.length&&!P[r].includes("DetermineComponentFrameRoot");)r++;for(;l<W.length&&!W[l].includes("DetermineComponentFrameRoot");)l++;if(r===P.length||l===W.length)for(r=P.length-1,l=W.length-1;1<=r&&0<=l&&P[r]!==W[l];)l--;for(;1<=r&&0<=l;r--,l--)if(P[r]!==W[l]){if(r!==1||l!==1)do if(r--,l--,0>l||P[r]!==W[l]){var rt=`
`+P[r].replace(" at new "," at ");return t.displayName&&rt.includes("<anonymous>")&&(rt=rt.replace("<anonymous>",t.displayName)),rt}while(1<=r&&0<=l);break}}}finally{ee=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Tt(a):""}function Ot(t,n){switch(t.tag){case 26:case 27:case 5:return Tt(t.type);case 16:return Tt("Lazy");case 13:return t.child!==n&&n!==null?Tt("Suspense Fallback"):Tt("Suspense");case 19:return Tt("SuspenseList");case 0:case 15:return Mt(t.type,!1);case 11:return Mt(t.type.render,!1);case 1:return Mt(t.type,!0);case 31:return Tt("Activity");case 30:return Tt("ViewTransition");default:return""}}function Xt(t){try{var n="",a=null;do n+=Ot(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var kt=Object.prototype.hasOwnProperty,Pt=o.unstable_scheduleCallback,ie=o.unstable_cancelCallback,se=o.unstable_shouldYield,Te=o.unstable_requestPaint,V=o.unstable_now,bt=o.unstable_getCurrentPriorityLevel,ut=o.unstable_ImmediatePriority,yt=o.unstable_UserBlockingPriority,zt=o.unstable_NormalPriority,Ht=o.unstable_LowPriority,ue=o.unstable_IdlePriority,Ze=o.log,gn=o.unstable_setDisableYieldValue,be=null,je=null;function _n(t){if(typeof Ze=="function"&&gn(t),je&&typeof je.setStrictMode=="function")try{je.setStrictMode(be,t)}catch{}}var Cn=Math.clz32?Math.clz32:So,Nl=Math.log,na=Math.LN2;function So(t){return t>>>=0,t===0?32:31-(Nl(t)/na|0)|0}var _s=256,vs=262144,ia=4194304;function Hi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function aa(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var l=0,c=t.suspendedLanes,m=t.pingedLanes;t=t.warmLanes;var E=r&134217727;return E!==0?(r=E&~c,r!==0?l=Hi(r):(m&=E,m!==0?l=Hi(m):a||(a=E&~t,a!==0&&(l=Hi(a))))):(E=r&~c,E!==0?l=Hi(E):m!==0?l=Hi(m):a||(a=r&~t,a!==0&&(l=Hi(a)))),l===0?0:n!==0&&n!==l&&(n&c)===0&&(c=l&-l,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:l}function Da(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Mo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Cn(a),l=1<<r;n|=t[r],a&=~l}return n}function tf(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ll(){var t=ia;return ia<<=1,(ia&62914560)===0&&(ia=4194304),t}function Eo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function C(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function K(t,n,a,r,l,c){var m=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var E=t.entanglements,P=t.expirationTimes,W=t.hiddenUpdates;for(a=m&~a;0<a;){var rt=31-Cn(a),gt=1<<rt;E[rt]=0,P[rt]=-1;var Y=W[rt];if(Y!==null)for(W[rt]=null,rt=0;rt<Y.length;rt++){var et=Y[rt];et!==null&&(et.lane&=-536870913)}a&=~gt}r!==0&&lt(t,r,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(m&~n))}function lt(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Cn(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function ct(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Cn(a),l=1<<r;l&n|t[r]&n&&(t[r]|=n),a&=~l}}function Q(t,n){var a=n&-n;return a=(a&42)!==0?1:At(a),(a&(t.suspendedLanes|n))!==0?0:a}function At(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Bt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Wt(){var t=wt.p;return t!==0?t:(t=window.event,t===void 0?32:Tv(t.type))}function Zt(t,n){var a=wt.p;try{return wt.p=t,n()}finally{wt.p=a}}var te=Math.random().toString(36).slice(2),Qt="__reactFiber$"+te,Ft="__reactProps$"+te,ge="__reactContainer$"+te,Oe="__reactEvents$"+te,Xe="__reactListeners$"+te,wn="__reactHandles$"+te,we="__reactResources$"+te,jt="__reactMarker$"+te,kn="__reactLoad$"+te;function Ae(t){delete t[Qt],delete t[Ft],delete t[Xe],delete t[wn]}function cn(t){var n;if(n=t[Qt])return n;for(var a=t.parentNode;a;){if(n=a[ge]||a[Qt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=av(t);t!==null;){if(a=t[Qt])return a;t=av(t)}return n}t=a,a=t.parentNode}return null}function ti(t){if(t=t[Qt]||t[ge]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function fn(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function gi(t){var n=t[we];return n||(n=t[we]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function ce(t){t[jt]=!0}function ei(t){t[kn]=void 0}var Ua=new Set,On={};function Dn(t,n){Pn(t,n),Pn(t+"Capture",n)}function Pn(t,n){for(On[t]=n,t=0;t<n.length;t++)Ua.add(n[t])}var Ol=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Tm={},bm={};function tS(t){return kt.call(bm,t)?!0:kt.call(Tm,t)?!1:Ol.test(t)?bm[t]=!0:(Tm[t]=!0,!1)}var Ue=!1;function Am(){var t=Ue;return Ue=!1,t}function Pl(t,n,a){if(tS(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function zl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function sa(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function ni(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Rm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function eS(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,c=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(m){a=""+m,c.call(this,m)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(m){a=""+m},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function ef(t){if(!t._valueTracker){var n=Rm(t)?"checked":"value";t._valueTracker=eS(t,n,""+t[n])}}function Cm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=Rm(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var nS=/[\n"\\]/g;function _i(t){return t.replace(nS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function nf(t,n,a,r,l,c,m,E){t.name="",m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"?t.type=m:t.removeAttribute("type"),n!=null?m==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ni(n)):t.value!==""+ni(n)&&(t.value=""+ni(n)):m!=="submit"&&m!=="reset"||t.removeAttribute("value"),n!=null?m==="number"&&t.value==n?af(t,ni(t.value)):af(t,ni(n)):a!=null?af(t,ni(a)):r!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+ni(E):t.removeAttribute("name")}function wm(t,n,a,r,l,c,m,E){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){ef(t);return}a=a!=null?""+ni(a):"",n=n!=null?""+ni(n):a,E||n===t.value||(t.value=n),t.defaultValue=n}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=E?t.checked:!!r,t.defaultChecked=!!r,m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(t.name=m),ef(t)}function af(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function nr(t,n,a,r){if(t=t.options,n){n={};for(var l=0;l<a.length;l++)n["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=n.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&r&&(t[a].defaultSelected=!0)}else{for(a=""+ni(a),n=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function Dm(t,n,a){if(n!=null&&(n=""+ni(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ni(a):""}function Um(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Gt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ni(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),ef(t)}function ir(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var iS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Nm(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||iS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Lm(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Ue=!0);for(var l in n)r=n[l],n.hasOwnProperty(l)&&a[l]!==r&&(Nm(t,l,r),Ue=!0)}else for(var c in n)n.hasOwnProperty(c)&&Nm(t,c,n[c])}function sf(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var aS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),sS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Il(t){return sS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Gi(){}var rf=null;function of(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ar=null,sr=null;function Om(t){var n=ti(t);if(n&&(t=n.stateNode)){var a=t[Ft]||null;t:switch(t=n.stateNode,n.type){case"input":if(nf(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+_i(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var l=r[Ft]||null;if(!l)throw Error(s(90));nf(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&Cm(r)}break t;case"textarea":Dm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&nr(t,!!a.multiple,n,!1)}}}var lf=!1;function Pm(t,n,a){if(lf)return t(n,a);lf=!0;try{var r=t(n);return r}finally{if(lf=!1,(ar!==null||sr!==null)&&(Iu(),ar&&(n=ar,t=sr,sr=ar=null,Om(n),t)))for(n=0;n<t.length;n++)Om(t[n])}}function To(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Ft]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ra=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),uf=!1;if(ra)try{var bo={};Object.defineProperty(bo,"passive",{get:function(){uf=!0}}),window.addEventListener("test",bo,bo),window.removeEventListener("test",bo,bo)}catch{uf=!1}var Na=null,cf=null,Bl=null;function zm(){if(Bl)return Bl;var t,n=cf,a=n.length,r,l="value"in Na?Na.value:Na.textContent,c=l.length;for(t=0;t<a&&n[t]===l[t];t++);var m=a-t;for(r=1;r<=m&&n[a-r]===l[c-r];r++);return Bl=l.slice(t,1<r?1-r:void 0)}function Fl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Hl(){return!0}function Im(){return!1}function zn(t){function n(a,r,l,c,m){this._reactName=a,this._targetInst=l,this.type=r,this.nativeEvent=c,this.target=m,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(a=t[E],this[E]=a?a(c):c[E]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Hl:Im,this.isPropagationStopped=Im,this}return N(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Hl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Hl)},persist:function(){},isPersistent:Hl}),n}var La={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Gl=zn(La),Ao=N({},La,{view:0,detail:0}),rS=zn(Ao),ff,hf,Ro,Vl=N({},Ao,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:pf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ro&&(Ro&&t.type==="mousemove"?(ff=t.screenX-Ro.screenX,hf=t.screenY-Ro.screenY):hf=ff=0,Ro=t),ff)},movementY:function(t){return"movementY"in t?t.movementY:hf}}),Bm=zn(Vl),oS=N({},Vl,{dataTransfer:0}),lS=zn(oS),uS=N({},Ao,{relatedTarget:0}),df=zn(uS),cS=N({},La,{animationName:0,elapsedTime:0,pseudoElement:0}),fS=zn(cS),hS=N({},La,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),dS=zn(hS),pS=N({},La,{data:0}),Fm=zn(pS),mS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},gS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},_S={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function vS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=_S[t])?!!n[t]:!1}function pf(){return vS}var yS=N({},Ao,{key:function(t){if(t.key){var n=mS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Fl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?gS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:pf,charCode:function(t){return t.type==="keypress"?Fl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Fl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),xS=zn(yS),SS=N({},Vl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Hm=zn(SS),MS=N({},La,{submitter:0}),ES=zn(MS),TS=N({},Ao,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:pf}),bS=zn(TS),AS=N({},La,{propertyName:0,elapsedTime:0,pseudoElement:0}),RS=zn(AS),CS=N({},Vl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),wS=zn(CS),DS=N({},La,{newState:0,oldState:0,source:0}),US=zn(DS),NS=[9,13,27,32],mf=ra&&"CompositionEvent"in window,Co=null;ra&&"documentMode"in document&&(Co=document.documentMode);var LS=ra&&"TextEvent"in window&&!Co,Gm=ra&&(!mf||Co&&8<Co&&11>=Co),Vm=" ",Xm=!1;function km(t,n){switch(t){case"keyup":return NS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ym(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var rr=!1;function OS(t,n){switch(t){case"compositionend":return Ym(n);case"keypress":return n.which!==32?null:(Xm=!0,Vm);case"textInput":return t=n.data,t===Vm&&Xm?null:t;default:return null}}function PS(t,n){if(rr)return t==="compositionend"||!mf&&km(t,n)?(t=zm(),Bl=cf=Na=null,rr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Gm&&n.locale!=="ko"?null:n.data;default:return null}}var zS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function qm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!zS[t.type]:n==="textarea"}function jm(t,n,a,r){ar?sr?sr.push(r):sr=[r]:ar=r,n=Xu(n,"onChange"),0<n.length&&(a=new Gl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var wo=null,Do=null;function IS(t){O0(t,0)}function Xl(t){var n=fn(t);if(Cm(n))return t}function Wm(t,n){if(t==="change")return n}var Zm=!1;if(ra){var gf;if(ra){var _f="oninput"in document;if(!_f){var Km=document.createElement("div");Km.setAttribute("oninput","return;"),_f=typeof Km.oninput=="function"}gf=_f}else gf=!1;Zm=gf&&(!document.documentMode||9<document.documentMode)}function Qm(){wo&&(wo.detachEvent("onpropertychange",Jm),Do=wo=null)}function Jm(t){if(t.propertyName==="value"&&Xl(Do)){var n=[];jm(n,Do,t,of(t)),Pm(IS,n)}}function BS(t,n,a){t==="focusin"?(Qm(),wo=n,Do=a,wo.attachEvent("onpropertychange",Jm)):t==="focusout"&&Qm()}function FS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Xl(Do)}function HS(t,n){if(t==="click")return Xl(n)}function GS(t,n){if(t==="input"||t==="change")return Xl(n)}function VS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ii=typeof Object.is=="function"?Object.is:VS;function Uo(t,n){if(ii(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var l=a[r];if(!kt.call(n,l)||!ii(t[l],n[l]))return!1}return!0}function vf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function $m(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function tg(t,n){var a=$m(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=$m(a)}}function eg(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?eg(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function ng(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=vf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=vf(t.document)}return n}function yf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var XS=ra&&"documentMode"in document&&11>=document.documentMode,or=null,xf=null,No=null,Sf=!1;function ig(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Sf||or==null||or!==vf(r)||(r=or,"selectionStart"in r&&yf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),No&&Uo(No,r)||(No=r,r=Xu(xf,"onSelect"),0<r.length&&(n=new Gl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=or)))}function ys(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var lr={animationend:ys("Animation","AnimationEnd"),animationiteration:ys("Animation","AnimationIteration"),animationstart:ys("Animation","AnimationStart"),transitionrun:ys("Transition","TransitionRun"),transitionstart:ys("Transition","TransitionStart"),transitioncancel:ys("Transition","TransitionCancel"),transitionend:ys("Transition","TransitionEnd")},Mf={},ag={};ra&&(ag=document.createElement("div").style,"AnimationEvent"in window||(delete lr.animationend.animation,delete lr.animationiteration.animation,delete lr.animationstart.animation),"TransitionEvent"in window||delete lr.transitionend.transition);function xs(t){if(Mf[t])return Mf[t];if(!lr[t])return t;var n=lr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in ag)return Mf[t]=n[a];return t}var sg=xs("animationend"),rg=xs("animationiteration"),og=xs("animationstart"),kS=xs("transitionrun"),YS=xs("transitionstart"),qS=xs("transitioncancel"),lg=xs("transitionend"),ug=new Map,Ef="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Ef.push("scrollEnd");function Ci(t,n){ug.set(t,n),Dn(n,[t])}var jS=0;function oa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ni.identifierPrefix;var a=jS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function cg(t){if(t==null||typeof t=="string")return t;var n=null,a=Cr;if(a!==null)for(var r=0;r<a.length;r++){var l=t[a[r]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function la(t,n){return t=cg(t),n=cg(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var kl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},vi=[],ur=0,Tf=0;function Yl(){for(var t=ur,n=Tf=ur=0;n<t;){var a=vi[n];vi[n++]=null;var r=vi[n];vi[n++]=null;var l=vi[n];vi[n++]=null;var c=vi[n];if(vi[n++]=null,r!==null&&l!==null){var m=r.pending;m===null?l.next=l:(l.next=m.next,m.next=l),r.pending=l}c!==0&&fg(a,l,c)}}function ql(t,n,a,r){vi[ur++]=t,vi[ur++]=n,vi[ur++]=a,vi[ur++]=r,Tf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function bf(t,n,a,r){return ql(t,n,a,r),jl(t)}function Ss(t,n){return ql(t,null,null,n),jl(t)}function fg(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var l=!1,c=t.return;c!==null;)c.childLanes|=a,r=c.alternate,r!==null&&(r.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&n!==null&&(l=31-Cn(a),t=c.hiddenUpdates,r=t[l],r===null?t[l]=[n]:r.push(n),n.lane=a|536870912),c):null}function jl(t){if(50<tl)throw tl=0,zu=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var cr={};function WS(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Yn(t,n,a,r){return new WS(t,n,a,r)}function Af(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ua(t,n){var a=t.alternate;return a===null?(a=Yn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function hg(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Wl(t,n,a,r,l,c){var m=0;if(r=t,typeof r=="function")Af(r)&&(m=1);else if(typeof r=="string")m=ME(t,a,pe.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Vt:return t=Yn(31,a,n,l),t.elementType=Vt,t.lanes=c,t;case F:return Ms(a.children,l,c,n);case it:m=8,l|=24;break;case st:return t=Yn(12,a,n,l|2),t.elementType=st,t.lanes=c,t;case ot:return t=Yn(13,a,n,l),t.elementType=ot,t.lanes=c,t;case J:return t=Yn(19,a,n,l),t.elementType=J,t.lanes=c,t;case ae:case D:return t=l|32,t=Yn(30,a,n,t),t.elementType=D,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ht:m=10;break t;case pt:m=9;break t;case k:m=11;break t;case xt:m=14;break t;case St:m=16,r=null;break t}m=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Yn(m,a,n,l),n.elementType=t,n.type=r,n.lanes=c,n}function Ms(t,n,a,r){return t=Yn(7,t,r,n),t.lanes=a,t}function Rf(t,n,a){return t=Yn(6,t,null,n),t.lanes=a,t}function dg(t){var n=Yn(18,null,null,0);return n.stateNode=t,n}function Cf(t,n,a){return n=Yn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var pg=new WeakMap;function yi(t,n){if(typeof t=="object"&&t!==null){var a=pg.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Xt(n)},pg.set(t,n),n)}return{value:t,source:n,stack:Xt(n)}}var fr=[],hr=0,Zl=null,Lo=0,xi=[],Si=0,Oa=null,Vi=1,Xi="";function ca(t,n){fr[hr++]=Lo,fr[hr++]=Zl,Zl=t,Lo=n}function mg(t,n,a){xi[Si++]=Vi,xi[Si++]=Xi,xi[Si++]=Oa,Oa=t;var r=Vi;t=Xi;var l=32-Cn(r)-1;r&=~(1<<l),a+=1;var c=32-Cn(n)+l;if(30<c){var m=l-l%5;c=(r&(1<<m)-1).toString(32),r>>=m,l-=m,Vi=1<<32-Cn(n)+l|a<<l|r,Xi=c+t}else Vi=1<<c|a<<l|r,Xi=t}function Kl(t){t.return!==null&&(ca(t,1),mg(t,1,0))}function wf(t){for(;t===Zl;)Zl=fr[--hr],fr[hr]=null,Lo=fr[--hr],fr[hr]=null;for(;t===Oa;)Oa=xi[--Si],xi[Si]=null,Xi=xi[--Si],xi[Si]=null,Vi=xi[--Si],xi[Si]=null}function gg(t,n){xi[Si++]=Vi,xi[Si++]=Xi,xi[Si++]=Oa,Vi=n.id,Xi=n.overflow,Oa=t}var vn=null,Ye=null,_e=!1,Pa=null,Mi=!1,Df=Error(s(519));function za(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Oo(yi(n,t)),Df}function _g(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Qt]=t,n[Ft]=r,a){case"dialog":Se("cancel",n),Se("close",n);break;case"iframe":case"object":case"embed":Se("load",n);break;case"video":case"audio":for(a=0;a<nl.length;a++)Se(nl[a],n);break;case"source":Se("error",n);break;case"img":case"image":case"link":Se("error",n),Se("load",n);break;case"details":Se("toggle",n);break;case"input":Se("invalid",n),wm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Se("invalid",n);break;case"textarea":Se("invalid",n),Um(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||B0(n.textContent,a)?(r.popover!=null&&(Se("beforetoggle",n),Se("toggle",n)),r.onScroll!=null&&Se("scroll",n),r.onScrollEnd!=null&&Se("scrollend",n),r.onClick!=null&&(n.onclick=Gi),n=!0):n=!1,n||za(t,!0)}function Ql(t){for(vn=t.return;vn;)switch(vn.tag){case 5:case 31:case 13:Mi=!1;return;case 27:case 3:Mi=!0;return;default:vn=vn.return}}function dr(t){if(t!==vn)return!1;if(!_e)return Ql(t),_e=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||rd(t.type,t.memoizedProps)),a=!a),a&&Ye&&za(t),Ql(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ye=iv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ye=iv(t)}else n===27?(n=Ye,Ja(t.type)?(t=md,md=null,Ye=t):Ye=n):Ye=vn?Ti(t.stateNode.nextSibling):null;return!0}function Es(){Ye=vn=null,_e=!1}function Uf(){var t=Pa;return t!==null&&(Wn===null?Wn=t:Wn.push.apply(Wn,t),Pa=null),t}function Oo(t){Pa===null?Pa=[t]:Pa.push(t)}var Nf=oe(null),Ts=null,fa=null;function Ia(t,n,a){Lt(Nf,n._currentValue),n._currentValue=a}function ha(t){t._currentValue=Nf.current,$t(Nf)}function Jl(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function Lf(t,n,a,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var m=l.child;c=c.firstContext;t:for(;c!==null;){var E=c;c=l;for(var P=0;P<n.length;P++)if(E.context===n[P]){c.lanes|=a,E=c.alternate,E!==null&&(E.lanes|=a),Jl(c.return,a,t),r||(m=null);break t}c=E.next}}else if(l.tag===18){if(m=l.return,m===null)throw Error(s(341));m.lanes|=a,c=m.alternate,c!==null&&(c.lanes|=a),Jl(m,a,t),m=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,m=l.alternate,m!==null&&(m.lanes|=a),Jl(l.return,a,t),m=l.child,m=m!==null?m.sibling:null):m=l.child;if(m!==null)m.return=l;else for(m=l;m!==null;){if(m===t){m=null;break}if(l=m.sibling,l!==null){l.return=m.return,m=l;break}m=m.return}l=m}}function bs(t,n,a,r){t=null;for(var l=n,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var m=l.alternate;if(m===null)throw Error(s(387));if(m=m.memoizedProps,m!==null){var E=l.type;ii(l.pendingProps.value,m.value)||(t!==null?t.push(E):t=[E])}}else if(l===A.current){if(m=l.alternate,m===null)throw Error(s(387));m.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Br):t=[Br])}l=l.return}return t!==null&&Lf(n,t,a,r),n.flags|=262144,t!==null}function $l(t){for(t=t.firstContext;t!==null;){if(!ii(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function As(t){Ts=t,fa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Mn(t){return vg(Ts,t)}function tu(t,n){return Ts===null&&As(t),vg(t,n)}function vg(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},fa===null){if(t===null)throw Error(s(308));fa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else fa=fa.next=n;return a}var ZS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},KS=o.unstable_scheduleCallback,QS=o.unstable_NormalPriority,an={$$typeof:ht,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Of(){return{controller:new ZS,data:new Map,refCount:0}}function Po(t){t.refCount--,t.refCount===0&&KS(QS,function(){t.controller.abort()})}function yg(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var zo=null;function JS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Io=null,Pf=0,Rs=0,pr=null;function $S(t,n){if(Io===null){var a=Io=[];Pf=0,Rs=Qh(),pr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Pf++,n.then(xg,xg),n}function xg(){if(--Pf===0&&(zo=null,Io!==null)){pr!==null&&(pr.status="fulfilled");var t=Io;Io=null,Rs=0,pr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function tM(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var l=0;l<a.length;l++)(0,a[l])(n)},function(l){for(r.status="rejected",r.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),r}var Sg=Rt.S;Rt.S=function(t,n){if(d0=V(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&$S(t,n),zo!==null)for(var a=Nr;a!==null;)yg(a,zo),a=a.next;if(a=t.types,a!==null){for(var r=Nr;r!==null;)yg(r,a),r=r.next;if(Rs!==0){r=zo,r===null&&(r=zo=[]);for(var l=0;l<a.length;l++){var c=a[l];r.indexOf(c)===-1&&r.push(c)}}}Sg!==null&&Sg(t,n)};var Cs=oe(null);function zf(){var t=Cs.current;return t!==null?t:ke.pooledCache}function eu(t,n){n===null?Lt(Cs,Cs.current):Lt(Cs,n.pool)}function Mg(){var t=zf();return t===null?null:{parent:an._currentValue,pool:t}}var mr=Error(s(460)),If=Error(s(474)),nu=Error(s(542)),iu={then:function(){}};function Eg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Tg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Gi,Gi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Ag(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Gi,Gi);else{if(t=ke,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=r}},function(r){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Ag(t),t}throw Ds=n,mr}}function ws(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ds=a,mr):a}}var Ds=null;function bg(){if(Ds===null)throw Error(s(459));var t=Ds;return Ds=null,t}function Ag(t){if(t===mr||t===nu)throw Error(s(483))}var gr=null,Bo=0;function au(t){var n=Bo;return Bo+=1,gr===null&&(gr=[]),Tg(gr,t,n)}function Ba(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function su(t,n){throw n.$$typeof===H?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Rg(t){function n(j,G){if(t){var tt=j.deletions;tt===null?(j.deletions=[G],j.flags|=16):tt.push(G)}}function a(j,G){if(!t)return null;for(;G!==null;)n(j,G),G=G.sibling;return null}function r(j){for(var G=new Map;j!==null;)j.key===null?G.set(j.index,j):G.set(j.key,j),j=j.sibling;return G}function l(j,G){return j=ua(j,G),j.index=0,j.sibling=null,j}function c(j,G,tt){return j.index=tt,t?(tt=j.alternate,tt!==null?(tt=tt.index,tt<G?(j.flags|=2,G):tt):(j.flags|=134217730,G)):(j.flags|=1048576,G)}function m(j){return t&&j.alternate===null&&(j.flags|=134217730),j}function E(j,G,tt,mt){return G===null||G.tag!==6?(G=Rf(tt,j.mode,mt),G.return=j,G):(G=l(G,tt),G.return=j,G)}function P(j,G,tt,mt){var Yt=tt.type;return Yt===F?(j=rt(j,G,tt.props.children,mt,tt.key),Ba(j,tt),j):G!==null&&(G.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===St&&ws(Yt)===G.type)?(G=l(G,tt.props),Ba(G,tt),G.return=j,G):(G=Wl(tt.type,tt.key,tt.props,null,j.mode,mt),Ba(G,tt),G.return=j,G)}function W(j,G,tt,mt){return G===null||G.tag!==4||G.stateNode.containerInfo!==tt.containerInfo||G.stateNode.implementation!==tt.implementation?(G=Cf(tt,j.mode,mt),G.return=j,G):(G=l(G,tt.children||[]),G.return=j,G)}function rt(j,G,tt,mt,Yt){return G===null||G.tag!==7?(G=Ms(tt,j.mode,mt,Yt),G.return=j,G):(G=l(G,tt),G.return=j,G)}function gt(j,G,tt){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=Rf(""+G,j.mode,tt),G.return=j,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case w:return tt=Wl(G.type,G.key,G.props,null,j.mode,tt),Ba(tt,G),tt.return=j,tt;case b:return G=Cf(G,j.mode,tt),G.return=j,G;case St:return G=ws(G),gt(j,G,tt)}if(Gt(G)||ft(G))return G=Ms(G,j.mode,tt,null),G.return=j,G;if(typeof G.then=="function")return gt(j,au(G),tt);if(G.$$typeof===ht)return gt(j,tu(j,G),tt);su(j,G)}return null}function Y(j,G,tt,mt){var Yt=G!==null?G.key:null;if(typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint")return Yt!==null?null:E(j,G,""+tt,mt);if(typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case w:return tt.key===Yt?P(j,G,tt,mt):null;case b:return tt.key===Yt?W(j,G,tt,mt):null;case St:return tt=ws(tt),Y(j,G,tt,mt)}if(Gt(tt)||ft(tt))return Yt!==null?null:rt(j,G,tt,mt,null);if(typeof tt.then=="function")return Y(j,G,au(tt),mt);if(tt.$$typeof===ht)return Y(j,G,tu(j,tt),mt);su(j,tt)}return null}function et(j,G,tt,mt,Yt){if(typeof mt=="string"&&mt!==""||typeof mt=="number"||typeof mt=="bigint")return j=j.get(tt)||null,E(G,j,""+mt,Yt);if(typeof mt=="object"&&mt!==null){switch(mt.$$typeof){case w:return j=j.get(mt.key===null?tt:mt.key)||null,P(G,j,mt,Yt);case b:return j=j.get(mt.key===null?tt:mt.key)||null,W(G,j,mt,Yt);case St:return mt=ws(mt),et(j,G,tt,mt,Yt)}if(Gt(mt)||ft(mt))return j=j.get(tt)||null,rt(G,j,mt,Yt,null);if(typeof mt.then=="function")return et(j,G,tt,au(mt),Yt);if(mt.$$typeof===ht)return et(j,G,tt,tu(G,mt),Yt);su(G,mt)}return null}function Ut(j,G,tt,mt){for(var Yt=null,Ee=null,Jt=G,re=G=0,on=null;Jt!==null&&re<tt.length;re++){Jt.index>re?(on=Jt,Jt=null):on=Jt.sibling;var Ce=Y(j,Jt,tt[re],mt);if(Ce===null){Jt===null&&(Jt=on);break}t&&Jt&&Ce.alternate===null&&n(j,Jt),G=c(Ce,G,re),Ee===null?Yt=Ce:Ee.sibling=Ce,Ee=Ce,Jt=on}if(re===tt.length)return a(j,Jt),_e&&ca(j,re),Yt;if(Jt===null){for(;re<tt.length;re++)Jt=gt(j,tt[re],mt),Jt!==null&&(G=c(Jt,G,re),Ee===null?Yt=Jt:Ee.sibling=Jt,Ee=Jt);return _e&&ca(j,re),Yt}for(Jt=r(Jt);re<tt.length;re++)on=et(Jt,j,re,tt[re],mt),on!==null&&(t&&(Ce=on.alternate,Ce!==null&&Jt.delete(Ce.key===null?re:Ce.key)),G=c(on,G,re),Ee===null?Yt=on:Ee.sibling=on,Ee=on);return t&&Jt.forEach(function(is){return n(j,is)}),_e&&ca(j,re),Yt}function qt(j,G,tt,mt){if(tt==null)throw Error(s(151));for(var Yt=null,Ee=null,Jt=G,re=G=0,on=null,Ce=tt.next();Jt!==null&&!Ce.done;re++,Ce=tt.next()){Jt.index>re?(on=Jt,Jt=null):on=Jt.sibling;var is=Y(j,Jt,Ce.value,mt);if(is===null){Jt===null&&(Jt=on);break}t&&Jt&&is.alternate===null&&n(j,Jt),G=c(is,G,re),Ee===null?Yt=is:Ee.sibling=is,Ee=is,Jt=on}if(Ce.done)return a(j,Jt),_e&&ca(j,re),Yt;if(Jt===null){for(;!Ce.done;re++,Ce=tt.next())Ce=gt(j,Ce.value,mt),Ce!==null&&(G=c(Ce,G,re),Ee===null?Yt=Ce:Ee.sibling=Ce,Ee=Ce);return _e&&ca(j,re),Yt}for(Jt=r(Jt);!Ce.done;re++,Ce=tt.next())Ce=et(Jt,j,re,Ce.value,mt),Ce!==null&&(t&&(on=Ce.alternate,on!==null&&Jt.delete(on.key===null?re:on.key)),G=c(Ce,G,re),Ee===null?Yt=Ce:Ee.sibling=Ce,Ee=Ce);return t&&Jt.forEach(function(OE){return n(j,OE)}),_e&&ca(j,re),Yt}function he(j,G,tt,mt){if(typeof tt=="object"&&tt!==null&&tt.type===F&&tt.key===null&&tt.props.ref===void 0&&(tt=tt.props.children),typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case w:t:{for(var Yt=tt.key;G!==null;){if(G.key===Yt){if(Yt=tt.type,Yt===F){if(G.tag===7){a(j,G.sibling),mt=l(G,tt.props.children),Ba(mt,tt),mt.return=j,j=mt;break t}}else if(G.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===St&&ws(Yt)===G.type){a(j,G.sibling),mt=l(G,tt.props),Ba(mt,tt),mt.return=j,j=mt;break t}a(j,G);break}else n(j,G);G=G.sibling}tt.type===F?(mt=Ms(tt.props.children,j.mode,mt,tt.key),Ba(mt,tt),mt.return=j,j=mt):(mt=Wl(tt.type,tt.key,tt.props,null,j.mode,mt),Ba(mt,tt),mt.return=j,j=mt)}return m(j);case b:t:{for(Yt=tt.key;G!==null;){if(G.key===Yt)if(G.tag===4&&G.stateNode.containerInfo===tt.containerInfo&&G.stateNode.implementation===tt.implementation){a(j,G.sibling),mt=l(G,tt.children||[]),mt.return=j,j=mt;break t}else{a(j,G);break}else n(j,G);G=G.sibling}mt=Cf(tt,j.mode,mt),mt.return=j,j=mt}return m(j);case St:return tt=ws(tt),he(j,G,tt,mt)}if(Gt(tt))return Ut(j,G,tt,mt);if(ft(tt)){if(Yt=ft(tt),typeof Yt!="function")throw Error(s(150));return tt=Yt.call(tt),qt(j,G,tt,mt)}if(typeof tt.then=="function")return he(j,G,au(tt),mt);if(tt.$$typeof===ht)return he(j,G,tu(j,tt),mt);su(j,tt)}return typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint"?(tt=""+tt,G!==null&&G.tag===6?(a(j,G.sibling),mt=l(G,tt),mt.return=j,j=mt):(a(j,G),mt=Rf(tt,j.mode,mt),mt.return=j,j=mt),m(j)):a(j,G)}return function(j,G,tt,mt){try{Bo=0;var Yt=he(j,G,tt,mt);return gr=null,Yt}catch(Jt){if(Jt===mr||Jt===nu)throw Jt;var Ee=Yn(29,Jt,null,j.mode);return Ee.lanes=mt,Ee.return=j,Ee}finally{}}}var Us=Rg(!0),Cg=Rg(!1),Fa=!1;function Bf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ff(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ha(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ga(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ne&2)!==0){var l=r.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),r.pending=n,n=jl(t),fg(t,null,a),n}return ql(t,r,n,a),jl(t)}function Fo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,ct(t,a)}}function Hf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var l=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var m={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?l=c=m:c=c.next=m,a=a.next}while(a!==null);c===null?l=c=n:c=c.next=n}else l=c=n;a={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Gf=!1;function Ho(){if(Gf){var t=pr;if(t!==null)throw t}}function Go(t,n,a,r){Gf=!1;var l=t.updateQueue;Fa=!1;var c=l.firstBaseUpdate,m=l.lastBaseUpdate,E=l.shared.pending;if(E!==null){l.shared.pending=null;var P=E,W=P.next;P.next=null,m===null?c=W:m.next=W,m=P;var rt=t.alternate;rt!==null&&(rt=rt.updateQueue,E=rt.lastBaseUpdate,E!==m&&(E===null?rt.firstBaseUpdate=W:E.next=W,rt.lastBaseUpdate=P))}if(c!==null){var gt=l.baseState;m=0,rt=W=P=null,E=c;do{var Y=E.lane&-536870913,et=Y!==E.lane;if(et?(Me&Y)===Y:(r&Y)===Y){Y!==0&&Y===Rs&&(Gf=!0),rt!==null&&(rt=rt.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Ut=t,qt=E;Y=n;var he=a;switch(qt.tag){case 1:if(Ut=qt.payload,typeof Ut=="function"){gt=Ut.call(he,gt,Y);break t}gt=Ut;break t;case 3:Ut.flags=Ut.flags&-65537|128;case 0:if(Ut=qt.payload,Y=typeof Ut=="function"?Ut.call(he,gt,Y):Ut,Y==null)break t;gt=N({},gt,Y);break t;case 2:Fa=!0}}Y=E.callback,Y!==null&&(t.flags|=64,et&&(t.flags|=8192),et=l.callbacks,et===null?l.callbacks=[Y]:et.push(Y))}else et={lane:Y,tag:E.tag,payload:E.payload,callback:E.callback,next:null},rt===null?(W=rt=et,P=gt):rt=rt.next=et,m|=Y;if(E=E.next,E===null){if(E=l.shared.pending,E===null)break;et=E,E=et.next,et.next=null,l.lastBaseUpdate=et,l.shared.pending=null}}while(!0);rt===null&&(P=gt),l.baseState=P,l.firstBaseUpdate=W,l.lastBaseUpdate=rt,c===null&&(l.shared.lanes=0),Wa|=m,t.lanes=m,t.memoizedState=gt}}function wg(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function Dg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)wg(a[t],n)}var Va=oe(null),ru=oe(0);function Ug(t,n){t=_a,Lt(ru,t),Lt(Va,n),_a=t|n.baseLanes}function Vf(){Lt(ru,_a),Lt(Va,Va.current)}function Xf(){_a=ru.current,$t(Va),$t(ru)}var En=oe(null),Un=null;function Xa(t){var n=t.alternate;Lt(Tn,Tn.current&1),Lt(En,t),Un===null&&(n===null||Va.current!==null||n.memoizedState!==null)&&(Un=t)}function kf(t){Lt(Tn,Tn.current),Lt(En,t),Un===null&&(Un=t)}function Ng(t){t.tag===22?(Lt(Tn,Tn.current),Lt(En,t),Un===null&&(Un=t)):ka()}function ka(){Lt(Tn,Tn.current),Lt(En,En.current)}function ai(t){$t(En),Un===t&&(Un=null),$t(Tn)}var Tn=oe(0);function Vo(t,n){Lt(En,En.current),Lt(Tn,n)}function Yf(t){$t(Tn),$t(En),Un===t&&(Un=null)}function ou(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||dd(a)||pd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var da=0,fe=null,Fe=null,sn=null,lu=!1,_r=!1,Ns=!1,uu=0,Xo=0,vr=null,eM=0;function $e(){throw Error(s(321))}function qf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ii(t[a],n[a]))return!1;return!0}function jf(t,n,a,r,l,c){return da=c,fe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Rt.H=t===null||t.memoizedState===null?m_:g_,Ns=!1,c=a(r,l),Ns=!1,_r&&(c=Og(n,a,r,l)),Lg(t),c}function Lg(t){Rt.H=gu;var n=Fe!==null&&Fe.next!==null;if(da=0,sn=Fe=fe=null,lu=!1,Xo=0,vr=null,n)throw Error(s(300));t===null||rn||(t=t.dependencies,t!==null&&$l(t)&&(rn=!0))}function Og(t,n,a,r){fe=t;var l=0;do{if(_r&&(vr=null),Xo=0,_r=!1,25<=l)throw Error(s(301));if(l+=1,sn=Fe=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Rt.H=uM,c=n(a,r)}while(_r);return c}function nM(){var t=Rt.H,n=t.useState()[0];return n=typeof n.then=="function"?ko(n):n,t=t.useState()[0],(Fe!==null?Fe.memoizedState:null)!==t&&(fe.flags|=1024),n}function Wf(){var t=uu!==0;return uu=0,t}function Zf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Kf(t){if(lu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}lu=!1}da=0,sn=Fe=fe=null,_r=!1,Xo=uu=0,vr=null}function In(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?fe.memoizedState=sn=t:sn=sn.next=t,sn}function nn(){if(Fe===null){var t=fe.alternate;t=t!==null?t.memoizedState:null}else t=Fe.next;var n=sn===null?fe.memoizedState:sn.next;if(n!==null)sn=n,Fe=t;else{if(t===null)throw fe.alternate===null?Error(s(467)):Error(s(310));Fe=t,t={memoizedState:Fe.memoizedState,baseState:Fe.baseState,baseQueue:Fe.baseQueue,queue:Fe.queue,next:null},sn===null?fe.memoizedState=sn=t:sn=sn.next=t}return sn}function cu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ko(t){var n=Xo;return Xo+=1,vr===null&&(vr=[]),t=Tg(vr,t,n),n=fe,(sn===null?n.memoizedState:sn.next)===null&&(n=n.alternate,Rt.H=n===null||n.memoizedState===null?m_:g_),t}function fu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return ko(t);if(t.$$typeof===q)return;if(t.$$typeof===ht)return Mn(t)}throw Error(s(438,String(t)))}function Qf(t){var n=null,a=fe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=fe.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=cu(),fe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=ve;return n.index++,a}function pa(t,n){return typeof n=="function"?n(t):n}function hu(t){var n=nn();return Jf(n,Fe,t)}function Jf(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var l=t.baseQueue,c=r.pending;if(c!==null){if(l!==null){var m=l.next;l.next=c.next,c.next=m}n.baseQueue=l=c,r.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{n=l.next;var E=m=null,P=null,W=n,rt=!1;do{var gt=W.lane&-536870913;if(gt!==W.lane?(Me&gt)===gt:(da&gt)===gt){var Y=W.revertLane;if(Y===0)P!==null&&(P=P.next={lane:0,revertLane:0,gesture:null,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null}),gt===Rs&&(rt=!0);else if((da&Y)===Y){W=W.next,Y===Rs&&(rt=!0);continue}else gt={lane:0,revertLane:W.revertLane,gesture:null,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},P===null?(E=P=gt,m=c):P=P.next=gt,fe.lanes|=Y,Wa|=Y;gt=W.action,Ns&&a(c,gt),c=W.hasEagerState?W.eagerState:a(c,gt)}else Y={lane:gt,revertLane:W.revertLane,gesture:W.gesture,action:W.action,hasEagerState:W.hasEagerState,eagerState:W.eagerState,next:null},P===null?(E=P=Y,m=c):P=P.next=Y,fe.lanes|=gt,Wa|=gt;W=W.next}while(W!==null&&W!==n);if(P===null?m=c:P.next=E,!ii(c,t.memoizedState)&&(rn=!0,rt&&(a=pr,a!==null)))throw a;t.memoizedState=c,t.baseState=m,t.baseQueue=P,r.lastRenderedState=c}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function $f(t){var n=nn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,l=a.pending,c=n.memoizedState;if(l!==null){a.pending=null;var m=l=l.next;do c=t(c,m.action),m=m.next;while(m!==l);ii(c,n.memoizedState)||(rn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,r]}function Pg(t,n,a){var r=fe,l=nn(),c=_e;if(c){if(a===void 0)throw Error(s(407));a=a()}else a=n();var m=!ii((Fe||l).memoizedState,a);if(m&&(l.memoizedState=a,rn=!0),l=l.queue,nh(Bg.bind(null,r,l,t),[t]),t=l.getSnapshot!==n||m||sn!==null&&(sn.memoizedState.tag&1)!==0,yr(t?9:8,{destroy:void 0},Ig.bind(null,r,l,a,n),null),t){if(r.flags|=2048,ke===null)throw Error(s(349));c||(da&127)!==0||zg(r,n,a)}return a}function zg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=fe.updateQueue,n===null?(n=cu(),fe.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Ig(t,n,a,r){n.value=a,n.getSnapshot=r,Fg(n)&&Hg(t)}function Bg(t,n,a){return a(function(){Fg(n)&&Hg(t)})}function Fg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ii(t,a)}catch{return!0}}function Hg(t){var n=Ss(t,2);n!==null&&Zn(n,t,2)}function th(t){var n=In();if(typeof t=="function"){var a=t;if(t=a(),Ns){_n(!0);try{a()}finally{_n(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:t},n}function Gg(t,n,a,r){return t.baseState=a,Jf(t,Fe,typeof r=="function"?r:pa)}function iM(t,n,a,r,l){if(mu(t))throw Error(s(485));if(t=n.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(m){c.listeners.push(m)}};Rt.T!==null?a(!0):c.isTransition=!1,r(c),a=n.pending,a===null?(c.next=n.pending=c,Vg(n,c)):(c.next=a.next,n.pending=a.next=c)}}function Vg(t,n){var a=n.action,r=n.payload,l=t.state;if(n.isTransition){var c=Rt.T,m={};m.types=c!==null?c.types:null,Rt.T=m;try{var E=a(l,r),P=Rt.S;P!==null&&P(m,E),Xg(t,n,E)}catch(W){eh(t,n,W)}finally{c!==null&&m.types!==null&&(c.types=m.types),Rt.T=c}}else try{c=a(l,r),Xg(t,n,c)}catch(W){eh(t,n,W)}}function Xg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){kg(t,n,r)},function(r){return eh(t,n,r)}):kg(t,n,a)}function kg(t,n,a){n.status="fulfilled",n.value=a,Yg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Vg(t,a)))}function eh(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,Yg(n),n=n.next;while(n!==r)}t.action=null}function Yg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function qg(t,n){return n}function jg(t,n){if(_e){var a=ke.formState;if(a!==null){t:{var r=fe;if(_e){if(Ye){e:{for(var l=Ye,c=Mi;l.nodeType!==8;){if(!c){l=null;break e}if(l=Ti(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){Ye=Ti(l.nextSibling),r=l.data==="F!";break t}}za(r)}r=!1}r&&(n=a[0])}}return a=In(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:qg,lastRenderedState:n},a.queue=r,a=h_.bind(null,fe,r),r.dispatch=a,r=th(!1),c=oh.bind(null,fe,!1,r.queue),r=In(),l={state:n,dispatch:null,action:t,pending:null},r.queue=l,a=iM.bind(null,fe,l,c,a),l.dispatch=a,r.memoizedState=t,[n,a,!1]}function Wg(t){var n=nn();return Zg(n,Fe,t)}function Zg(t,n,a){if(n=Jf(t,n,qg)[0],t=hu(pa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=ko(n)}catch(m){throw m===mr?nu:m}else r=n;n=nn();var l=n.queue,c=l.dispatch;return a!==n.memoizedState&&(fe.flags|=2048,yr(9,{destroy:void 0},aM.bind(null,l,a),null)),[r,c,t]}function aM(t,n){t.action=n}function Kg(t){var n=nn(),a=Fe;if(a!==null)return Zg(n,a,t);nn(),n=n.memoizedState,a=nn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function yr(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=fe.updateQueue,n===null&&(n=cu(),fe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function Qg(){return nn().memoizedState}function du(t,n,a,r){var l=In();fe.flags|=t,l.memoizedState=yr(1|n,{destroy:void 0},a,r===void 0?null:r)}function pu(t,n,a,r){var l=nn();r=r===void 0?null:r;var c=l.memoizedState.inst;Fe!==null&&r!==null&&qf(r,Fe.memoizedState.deps)?l.memoizedState=yr(n,c,a,r):(fe.flags|=t,l.memoizedState=yr(1|n,c,a,r))}function Jg(t,n){du(8390656,8,t,n)}function nh(t,n){pu(2048,8,t,n)}function sM(t){fe.flags|=4;var n=fe.updateQueue;if(n===null)n=cu(),fe.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function $g(t){var n=nn().memoizedState;return sM({ref:n,nextImpl:t}),function(){if((Ne&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function t_(t,n){return pu(4,2,t,n)}function e_(t,n){return pu(4,4,t,n)}function n_(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function i_(t,n,a){a=a!=null?a.concat([t]):null,pu(4,4,n_.bind(null,n,t),a)}function ih(){}function a_(t,n){var a=nn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&qf(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function s_(t,n){var a=nn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&qf(n,r[1]))return r[0];if(r=t(),Ns){_n(!0);try{t()}finally{_n(!1)}}return a.memoizedState=[r,n],r}function ah(t,n,a){return a===void 0||(da&1073741824)!==0&&(Me&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=m0(),fe.lanes|=t,Wa|=t,a)}function r_(t,n,a,r){return ii(a,n)?a:Va.current!==null?(t=ah(t,a,r),ii(t,n)||(rn=!0),t):(da&106)===0||(da&1073741824)!==0&&(Me&261930)===0?(rn=!0,t.memoizedState=a):(t=m0(),fe.lanes|=t,Wa|=t,n)}function o_(t,n,a,r,l){var c=wt.p;wt.p=c!==0&&8>c?c:8;var m=Rt.T,E={};E.types=m!==null?m.types:null,Rt.T=E,oh(t,!1,n,a);try{var P=l(),W=Rt.S;if(W!==null&&W(E,P),P!==null&&typeof P=="object"&&typeof P.then=="function"){var rt=tM(P,r);Yo(t,n,rt,li(t))}else Yo(t,n,r,li(t))}catch(gt){Yo(t,n,{then:function(){},status:"rejected",reason:gt},li())}finally{wt.p=c,m!==null&&E.types!==null&&(m.types=E.types),Rt.T=m}}function rM(){}function sh(t,n,a,r){if(t.tag!==5)throw Error(s(476));var l=l_(t).queue;o_(t,l,n,Re,a===null?rM:function(){return u_(t),a(r)})}function l_(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:Re,baseState:Re,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:Re},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function u_(t){var n=l_(t);n.next===null&&(n=t.alternate.memoizedState),Yo(t,n.next.queue,{},li())}function rh(){return Mn(Br)}function c_(){return nn().memoizedState}function f_(){return nn().memoizedState}function oM(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=li();t=Ha(a);var r=Ga(n,t,a);r!==null&&(Zn(r,n,a),Fo(r,n,a)),n={cache:Of()},t.payload=n;return}n=n.return}}function lM(t,n,a){var r=li();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},mu(t)?d_(n,a):(a=bf(t,n,a,r),a!==null&&(Zn(a,t,r),p_(a,n,r)))}function h_(t,n,a){var r=li();Yo(t,n,a,r)}function Yo(t,n,a,r){var l={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(mu(t))d_(n,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var m=n.lastRenderedState,E=c(m,a);if(l.hasEagerState=!0,l.eagerState=E,ii(E,m))return ql(t,n,l,0),ke===null&&Yl(),!1}catch{}finally{}if(a=bf(t,n,l,r),a!==null)return Zn(a,t,r),p_(a,n,r),!0}return!1}function oh(t,n,a,r){if(r={lane:2,revertLane:Qh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},mu(t)){if(n)throw Error(s(479))}else n=bf(t,a,r,2),n!==null&&Zn(n,t,2)}function mu(t){var n=t.alternate;return t===fe||n!==null&&n===fe}function d_(t,n){_r=lu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function p_(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,ct(t,a)}}var gu={readContext:Mn,use:fu,useCallback:$e,useContext:$e,useEffect:$e,useImperativeHandle:$e,useLayoutEffect:$e,useInsertionEffect:$e,useMemo:$e,useReducer:$e,useRef:$e,useState:$e,useDebugValue:$e,useDeferredValue:$e,useTransition:$e,useSyncExternalStore:$e,useId:$e,useHostTransitionStatus:$e,useFormState:$e,useActionState:$e,useOptimistic:$e,useMemoCache:$e,useCacheRefresh:$e,useEffectEvent:$e},m_={readContext:Mn,use:fu,useCallback:function(t,n){return In().memoizedState=[t,n===void 0?null:n],t},useContext:Mn,useEffect:Jg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,du(4194308,4,n_.bind(null,n,t),a)},useLayoutEffect:function(t,n){return du(4194308,4,t,n)},useInsertionEffect:function(t,n){du(4,2,t,n)},useMemo:function(t,n){var a=In();n=n===void 0?null:n;var r=t();if(Ns){_n(!0);try{t()}finally{_n(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=In();if(a!==void 0){var l=a(n);if(Ns){_n(!0);try{a(n)}finally{_n(!1)}}}else l=n;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=lM.bind(null,fe,t),[r.memoizedState,t]},useRef:function(t){var n=In();return t={current:t},n.memoizedState=t},useState:function(t){t=th(t);var n=t.queue,a=h_.bind(null,fe,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:ih,useDeferredValue:function(t,n){var a=In();return ah(a,t,n)},useTransition:function(){var t=th(!1);return t=o_.bind(null,fe,t.queue,!0,!1),In().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=fe,l=In();if(_e){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),ke===null)throw Error(s(349));(Me&127)!==0||zg(r,n,a)}l.memoizedState=a;var c={value:a,getSnapshot:n};return l.queue=c,Jg(Bg.bind(null,r,c,t),[t]),r.flags|=2048,yr(9,{destroy:void 0},Ig.bind(null,r,c,a,n),null),a},useId:function(){var t=In(),n=ke.identifierPrefix;if(_e){var a=Xi,r=Vi;a=(r&~(1<<32-Cn(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=uu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=eM++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:rh,useFormState:jg,useActionState:jg,useOptimistic:function(t){var n=In();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=oh.bind(null,fe,!0,a),a.dispatch=n,[t,n]},useMemoCache:Qf,useCacheRefresh:function(){return In().memoizedState=oM.bind(null,fe)},useEffectEvent:function(t){var n=In(),a={impl:t};return n.memoizedState=a,function(){if((Ne&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},g_={readContext:Mn,use:fu,useCallback:a_,useContext:Mn,useEffect:nh,useImperativeHandle:i_,useInsertionEffect:t_,useLayoutEffect:e_,useMemo:s_,useReducer:hu,useRef:Qg,useState:function(){return hu(pa)},useDebugValue:ih,useDeferredValue:function(t,n){var a=nn();return r_(a,Fe.memoizedState,t,n)},useTransition:function(){var t=hu(pa)[0],n=nn().memoizedState;return[typeof t=="boolean"?t:ko(t),n]},useSyncExternalStore:Pg,useId:c_,useHostTransitionStatus:rh,useFormState:Wg,useActionState:Wg,useOptimistic:function(t,n){var a=nn();return Gg(a,Fe,t,n)},useMemoCache:Qf,useCacheRefresh:f_,useEffectEvent:$g},uM={readContext:Mn,use:fu,useCallback:a_,useContext:Mn,useEffect:nh,useImperativeHandle:i_,useInsertionEffect:t_,useLayoutEffect:e_,useMemo:s_,useReducer:$f,useRef:Qg,useState:function(){return $f(pa)},useDebugValue:ih,useDeferredValue:function(t,n){var a=nn();return Fe===null?ah(a,t,n):r_(a,Fe.memoizedState,t,n)},useTransition:function(){var t=$f(pa)[0],n=nn().memoizedState;return[typeof t=="boolean"?t:ko(t),n]},useSyncExternalStore:Pg,useId:c_,useHostTransitionStatus:rh,useFormState:Kg,useActionState:Kg,useOptimistic:function(t,n){var a=nn();return Fe!==null?Gg(a,Fe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Qf,useCacheRefresh:f_,useEffectEvent:$g};function lh(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:N({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var uh={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=li(),l=Ha(r);l.payload=n,a!=null&&(l.callback=a),n=Ga(t,l,r),n!==null&&(Zn(n,t,r),Fo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=li(),l=Ha(r);l.tag=1,l.payload=n,a!=null&&(l.callback=a),n=Ga(t,l,r),n!==null&&(Zn(n,t,r),Fo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=li(),r=Ha(a);r.tag=2,n!=null&&(r.callback=n),n=Ga(t,r,a),n!==null&&(Zn(n,t,a),Fo(n,t,a))}};function __(t,n,a,r,l,c,m){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,m):n.prototype&&n.prototype.isPureReactComponent?!Uo(a,r)||!Uo(l,c):!0}function v_(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&uh.enqueueReplaceState(n,n.state,null)}function Ls(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=N({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function y_(t){kl(t)}function x_(t){console.error(t)}function S_(t){kl(t)}function _u(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function M_(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function ch(t,n,a){return a=Ha(a),a.tag=3,a.payload={element:null},a.callback=function(){_u(t,n)},a}function E_(t){return t=Ha(t),t.tag=3,t}function T_(t,n,a,r){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var c=r.value;t.payload=function(){return l(c)},t.callback=function(){M_(n,a,r)}}var m=a.stateNode;m!==null&&typeof m.componentDidCatch=="function"&&(t.callback=function(){M_(n,a,r),typeof l!="function"&&(Za===null?Za=new Set([this]):Za.add(this));var E=r.stack;this.componentDidCatch(r.value,{componentStack:E!==null?E:""})})}function cM(t,n,a,r,l){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&bs(n,a,l,!0),a=En.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Un===null?Bu():a.alternate===null&&tn===0&&(tn=3),a.flags&=-257,a.flags|=65536,a.lanes=l,r===iu?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Wh(t,r,l)),!1;case 22:return a.flags|=65536,r===iu?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Wh(t,r,l)),!1}throw Error(s(435,a.tag))}return Wh(t,r,l),Bu(),!1}if(_e)return n=En.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,r!==Df&&(t=Error(s(422),{cause:r}),Oo(yi(t,a)))):(r!==Df&&(n=Error(s(423),{cause:r}),Oo(yi(n,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=yi(r,a),l=ch(t.stateNode,r,l),Hf(t,l),tn!==4&&(tn=2)),!1;var c=Error(s(520),{cause:r});if(c=yi(c,a),$o===null?$o=[c]:$o.push(c),tn!==4&&(tn=2),n===null)return!0;r=yi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=ch(a.stateNode,r,t),Hf(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(Za===null||!Za.has(c))))return a.flags|=65536,l&=-l,a.lanes|=l,l=E_(l),T_(l,t,a,r),Hf(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var fh=Error(s(461)),rn=!1;function hn(t,n,a,r){n.child=t===null?Cg(n,null,a,r):Us(n,t.child,a,r)}function b_(t,n,a,r,l){a=a.render;var c=n.ref;if("ref"in r){var m={};for(var E in r)E!=="ref"&&(m[E]=r[E])}else m=r;return As(n),r=jf(t,n,a,m,c,l),E=Wf(),t!==null&&!rn?(Zf(t,n,l),ma(t,n,l)):(_e&&E&&Kl(n),n.flags|=1,hn(t,n,r,l),n.child)}function A_(t,n,a,r,l){if(t===null){var c=a.type;return typeof c=="function"&&!Af(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,R_(t,n,c,r,l)):(t=Wl(a.type,null,r,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!yh(t,l)){var m=c.memoizedProps;if(a=a.compare,a=a!==null?a:Uo,a(m,r)&&t.ref===n.ref)return ma(t,n,l)}return n.flags|=1,t=ua(c,r),t.ref=n.ref,t.return=n,n.child=t}function R_(t,n,a,r,l){if(t!==null){var c=t.memoizedProps;if(Uo(c,r)&&t.ref===n.ref)if(rn=!1,n.pendingProps=r=c,yh(t,l))(t.flags&131072)!==0&&(rn=!0);else return n.lanes=t.lanes,ma(t,n,l)}return hh(t,n,a,r,l)}function C_(t,n,a,r){var l=r.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(r=n.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~c}else r=0,n.child=null;return w_(t,n,c,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&eu(n,c!==null?c.cachePool:null),c!==null?Ug(n,c):Vf(),Ng(n);else return r=n.lanes=536870912,w_(t,n,c!==null?c.baseLanes|a:a,a,r)}else c!==null?(eu(n,c.cachePool),Ug(n,c),ka(),n.memoizedState=null):(t!==null&&eu(n,null),Vf(),ka());return hn(t,n,l,a),n.child}function qo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function w_(t,n,a,r,l){var c=zf();return c=c===null?null:{parent:an._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&eu(n,null),Vf(),Ng(n),t!==null&&bs(t,n,r,!0),n.childLanes=l,null}function vu(t,n){return n=yu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function D_(t,n,a){return Us(n,t.child,null,a),t=vu(n,n.pendingProps),t.flags|=2,ai(n),n.memoizedState=null,t}function fM(t,n,a){var r=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(_e){if(r.mode==="hidden")return t=vu(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},qo(null,t);if(kf(n),(t=Ye)?(t=nv(t,Mi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Oa!==null?{id:Vi,overflow:Xi}:null,retryLane:536870912,hydrationErrors:null},a=dg(t),a.return=n,n.child=a,vn=n,Ye=null)):t=null,t===null)throw za(n);return n.lanes=536870912,null}return vu(n,r)}var c=t.memoizedState;if(c!==null){var m=c.dehydrated;if(kf(n),l)if(n.flags&256)n.flags&=-257,n=D_(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(rn||bs(t,n,a,!1),l=(a&t.childLanes)!==0,rn||l){if(Va.current===null){if(r=ke,r!==null&&(m=Q(r,a),m!==0&&m!==c.retryLane))throw c.retryLane=m,Ss(t,m),Zn(r,t,m),fh;Bu()}n=D_(t,n,a)}else t=c.treeContext,Ye=Ti(m.nextSibling),vn=n,_e=!0,Pa=null,Mi=!1,t!==null&&gg(n,t),n=vu(n,r),n.flags|=134221824;return n}return t=ua(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function xr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function hh(t,n,a,r,l){return As(n),a=jf(t,n,a,r,void 0,l),r=Wf(),t!==null&&!rn?(Zf(t,n,l),ma(t,n,l)):(_e&&r&&Kl(n),n.flags|=1,hn(t,n,a,l),n.child)}function U_(t,n,a,r,l,c){return As(n),n.updateQueue=null,a=Og(n,r,a,l),Lg(t),r=Wf(),t!==null&&!rn?(Zf(t,n,c),ma(t,n,c)):(_e&&r&&Kl(n),n.flags|=1,hn(t,n,a,c),n.child)}function N_(t,n,a,r,l){if(As(n),n.stateNode===null){var c=cr,m=a.contextType;typeof m=="object"&&m!==null&&(c=Mn(m)),c=new a(r,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=uh,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=r,c.state=n.memoizedState,c.refs={},Bf(n),m=a.contextType,c.context=typeof m=="object"&&m!==null?Mn(m):cr,c.state=n.memoizedState,m=a.getDerivedStateFromProps,typeof m=="function"&&(lh(n,a,m,r),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(m=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),m!==c.state&&uh.enqueueReplaceState(c,c.state,null),Go(n,r,c,l),Ho(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){c=n.stateNode;var E=n.memoizedProps,P=Ls(a,E);c.props=P;var W=c.context,rt=a.contextType;m=cr,typeof rt=="object"&&rt!==null&&(m=Mn(rt));var gt=a.getDerivedStateFromProps;rt=typeof gt=="function"||typeof c.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,rt||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(E||W!==m)&&v_(n,c,r,m),Fa=!1;var Y=n.memoizedState;c.state=Y,Go(n,r,c,l),Ho(),W=n.memoizedState,E||Y!==W||Fa?(typeof gt=="function"&&(lh(n,a,gt,r),W=n.memoizedState),(P=Fa||__(n,a,P,r,Y,W,m))?(rt||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=W),c.props=r,c.state=W,c.context=m,r=P):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{c=n.stateNode,Ff(t,n),m=n.memoizedProps,rt=Ls(a,m),c.props=rt,gt=n.pendingProps,Y=c.context,W=a.contextType,P=cr,typeof W=="object"&&W!==null&&(P=Mn(W)),E=a.getDerivedStateFromProps,(W=typeof E=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(m!==gt||Y!==P)&&v_(n,c,r,P),Fa=!1,Y=n.memoizedState,c.state=Y,Go(n,r,c,l),Ho();var et=n.memoizedState;m!==gt||Y!==et||Fa||t!==null&&t.dependencies!==null&&$l(t.dependencies)?(typeof E=="function"&&(lh(n,a,E,r),et=n.memoizedState),(rt=Fa||__(n,a,rt,r,Y,et,P)||t!==null&&t.dependencies!==null&&$l(t.dependencies))?(W||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,et,P),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,et,P)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||m===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=et),c.props=r,c.state=et,c.context=P,r=rt):(typeof c.componentDidUpdate!="function"||m===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),r=!1)}return c=r,xr(t,n),r=(n.flags&128)!==0,c||r?(c=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&r?(n.child=Us(n,t.child,null,l),n.child=Us(n,null,a,l)):hn(t,n,a,l),n.memoizedState=c.state,t=n.child):t=ma(t,n,l),t}function L_(t,n,a,r){return Es(),n.flags|=256,hn(t,n,a,r),n.child}var dh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ph(t){return{baseLanes:t,cachePool:Mg()}}function mh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=oi),t}function O_(t,n,a){var r=n.pendingProps,l=!1,c=(n.flags&128)!==0,m;if((m=c)||(m=t!==null&&t.memoizedState===null?!1:(Tn.current&2)!==0),m&&(l=!0,n.flags&=-129),m=(n.flags&32)!==0,n.flags&=-33,t===null){if(_e){if(l?Xa(n):ka(),(t=Ye)?(t=nv(t,Mi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Oa!==null?{id:Vi,overflow:Xi}:null,retryLane:536870912,hydrationErrors:null},a=dg(t),a.return=n,n.child=a,vn=n,Ye=null)):t=null,t===null)throw za(n);return pd(t)?n.lanes=32:n.lanes=536870912,null}return c=r.children,r=r.fallback,l?(ka(),l=n.mode,c=yu({mode:"hidden",children:c},l),r=Ms(r,l,a,null),c.return=n,r.return=n,c.sibling=r,n.child=c,r=n.child,r.memoizedState=ph(a),r.childLanes=mh(t,m,a),n.memoizedState=dh,qo(null,r)):(Xa(n),gh(n,c))}var E=t.memoizedState;if(E!==null){var P=E.dehydrated;if(P!==null)return hM(t,n,c,m,r,P,E,a)}return l?(ka(),l=r.fallback,c=n.mode,E=t.child,P=E.sibling,r=ua(E,{mode:"hidden",children:r.children}),r.subtreeFlags=E.subtreeFlags&1206910976,P!==null?l=ua(P,l):(l=Ms(l,c,a,null),l.flags|=2),l.return=n,r.return=n,r.sibling=l,n.child=r,qo(null,r),r=n.child,l=t.child.memoizedState,l===null?l=ph(a):(c=l.cachePool,c!==null?(E=an._currentValue,c=c.parent!==E?{parent:E,pool:E}:c):c=Mg(),l={baseLanes:l.baseLanes|a,cachePool:c}),r.memoizedState=l,r.childLanes=mh(t,m,a),n.memoizedState=dh,qo(t.child,r)):(Xa(n),a=t.child,t=a.sibling,a=ua(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(m=n.deletions,m===null?(n.deletions=[t],n.flags|=16):m.push(t)),n.child=a,n.memoizedState=null,a)}function gh(t,n){return n=yu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function yu(t,n){return t=Yn(22,t,null,n),t.lanes=0,t}function xu(t,n,a){return Us(n,t.child,null,a),t=gh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function hM(t,n,a,r,l,c,m,E){if(a)return n.flags&256?(Xa(n),n.flags&=-257,xu(t,n,E)):n.memoizedState!==null?(ka(),n.child=t.child,n.flags|=128,null):(ka(),c=l.fallback,m=n.mode,l=yu({mode:"visible",children:l.children},m),c=Ms(c,m,E,null),c.flags|=2,l.return=n,c.return=n,l.sibling=c,n.child=l,Us(n,t.child,null,E),l=n.child,l.memoizedState=ph(E),l.childLanes=mh(t,r,E),n.memoizedState=dh,qo(null,l));if(Xa(n),pd(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var P=r.dgst;return r=P,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,Oo({value:l,source:null,stack:null})),xu(t,n,E)}if(rn||bs(t,n,E,!1),r=(E&t.childLanes)!==0,rn||r){if(Va.current!==null)return xu(t,n,E);if(r=ke,r!==null&&(l=Q(r,E),l!==0&&l!==m.retryLane))throw m.retryLane=l,Ss(t,l),Zn(r,t,l),fh;return dd(c)||Bu(),xu(t,n,E)}return dd(c)?(n.flags|=192,n.child=t.child,null):(t=m.treeContext,Ye=Ti(c.nextSibling),vn=n,_e=!0,Pa=null,Mi=!1,t!==null&&gg(n,t),n=gh(n,l.children),n.flags|=134221824,n)}function P_(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),Jl(t.return,n,a)}function z_(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&ou(a)===null&&(n=t),t=t.sibling}return n}function Su(t,n,a,r,l,c){var m=t.memoizedState;m===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:l,treeForkCount:c}:(m.isBackwards=n,m.rendering=null,m.renderingStartTime=0,m.last=r,m.tail=a,m.tailMode=l,m.treeForkCount=c)}function _h(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function vh(t,n,a){var r=n.pendingProps,l=r.revealOrder,c=r.tail;r=r.children;var m=Tn.current;if(n.flags&128)return Vo(n,m),null;var E=(m&2)!==0;if(E?(m=m&1|2,n.flags|=128):m&=1,Vo(n,m),l==="backwards"&&t!==null?(_h(t),hn(t,n,r,a),_h(t)):hn(t,n,r,a),r=_e?Lo:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&P_(t,a,n);else if(t.tag===19)P_(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":a=z_(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null,_h(n)),Su(n,!0,l,null,c,r);break;case"unstable_legacy-backwards":for(a=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&ou(t)===null){n.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}Su(n,!0,a,null,c,r);break;case"together":Su(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=z_(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null),Su(n,!1,l,a,c,r)}return n.child}function I_(t,n,a){var r=n.pendingProps;return Ia(n,n.type,r.value),hn(t,n,r.children,a),n.child}function ma(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Wa|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(bs(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=ua(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ua(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function yh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&$l(t)))}function dM(t,n,a){switch(n.tag){case 3:at(n,n.stateNode.containerInfo),Ia(n,an,t.memoizedState.cache),Es();break;case 27:case 5:$(n);break;case 4:at(n,n.stateNode.containerInfo);break;case 10:Ia(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,kf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Xa(n),n.flags|=128,null;r=bs(t,n,a,!1);var l=n.child.childLanes;return r||(a&l)!==0?O_(t,n,a):(Xa(n),t=ma(t,n,a),t!==null?t.sibling:null)}Xa(n);break;case 19:if(n.flags&128)return vh(t,n,a);if(l=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(bs(t,n,a,!1),r=(a&n.childLanes)!==0),l){if(r)return vh(t,n,a);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Vo(n,Tn.current),r)break;return null;case 22:return n.lanes=0,C_(t,n,a,n.pendingProps);case 24:Ia(n,an,t.memoizedState.cache)}return ma(t,n,a)}function B_(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)rn=!0;else{if(!yh(t,a)&&(n.flags&128)===0)return rn=!1,dM(t,n,a);rn=(t.flags&131072)!==0}else rn=!1,_e&&(n.flags&1048576)!==0&&mg(n,Lo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=ws(n.elementType),n.type=t,typeof t=="function")Af(t)?(r=Ls(t,r),n.tag=1,n=N_(null,n,t,r,a)):(n.tag=0,n=hh(null,n,t,r,a));else{if(t!=null){var l=t.$$typeof;if(l===k){n.tag=11,n=b_(null,n,t,r,a);break t}else if(l===xt){n.tag=14,n=A_(null,n,t,r,a);break t}else if(l===ht){n.tag=10,n.type=t,n=I_(null,n,a);break t}}throw n=Nt(t)||t,Error(s(306,n,""))}}return n;case 0:return hh(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,l=Ls(r,n.pendingProps),N_(t,n,r,l,a);case 3:t:{if(at(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var c=n.memoizedState;l=c.element,Ff(t,n),Go(n,r,null,a);var m=n.memoizedState;if(r=m.cache,Ia(n,an,r),r!==c.cache&&Lf(n,[an],a,!0),Ho(),r=m.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:m.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=L_(t,n,r,a);break t}else if(r!==l){l=yi(Error(s(424)),n),Oo(l),n=L_(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Ye=Ti(t.firstChild),vn=n,_e=!0,Pa=null,Mi=!0,a=Cg(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Es(),r===l){n=ma(t,n,a);break t}hn(t,n,r,a)}n=n.child}return n;case 26:return xr(t,n),t===null?(a=uv(n.type,null,n.pendingProps,null))?n.memoizedState=a:_e||(n.stateNode=V0(n.type,n.pendingProps,L.current,n)):n.memoizedState=uv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return $(n),t===null&&_e&&(r=n.stateNode=sv(n.type,n.pendingProps,L.current),vn=n,Mi=!0,l=Ye,Ja(n.type)?(md=l,Ye=Ti(r.firstChild)):Ye=l),hn(t,n,n.pendingProps.children,a),xr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&_e&&((l=r=Ye)&&(r=oE(r,n.type,n.pendingProps,Mi),r!==null?(n.stateNode=r,vn=n,Ye=Ti(r.firstChild),Mi=!1,l=!0):l=!1),l||za(n)),$(n),l=n.type,c=n.pendingProps,m=t!==null?t.memoizedProps:null,r=c.children,rd(l,c)?r=null:m!==null&&rd(l,m)&&(n.flags|=32),n.memoizedState!==null&&(l=jf(t,n,nM,null,null,a),Br._currentValue=l),xr(t,n),hn(t,n,r,a),n.child;case 6:return t===null&&_e&&((t=a=Ye)&&(a=lE(a,n.pendingProps,Mi),a!==null?(n.stateNode=a,vn=n,Ye=null,t=!0):t=!1),t||za(n)),null;case 13:return O_(t,n,a);case 4:return at(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Us(n,null,r,a):hn(t,n,r,a),n.child;case 11:return b_(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,xr(t,n),hn(t,n,r,a),n.child;case 8:return hn(t,n,n.pendingProps.children,a),n.child;case 12:return hn(t,n,n.pendingProps.children,a),n.child;case 10:return I_(t,n,a);case 9:return l=n.type._context,r=n.pendingProps.children,As(n),l=Mn(l),r=r(l),n.flags|=1,hn(t,n,r,a),n.child;case 14:return A_(t,n,n.type,n.pendingProps,a);case 15:return R_(t,n,n.type,n.pendingProps,a);case 19:return vh(t,n,a);case 31:return fM(t,n,a);case 22:return C_(t,n,a,n.pendingProps);case 24:return As(n),r=Mn(an),t===null?(l=zf(),l===null&&(l=ke,c=Of(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=a),l=c),n.memoizedState={parent:r,cache:l},Bf(n),Ia(n,an,l)):((t.lanes&a)!==0&&(Ff(t,n),Go(n,null,null,a),Ho()),l=t.memoizedState,c=n.memoizedState,l.parent!==r?(l={parent:r,cache:r},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),Ia(n,an,r)):(r=c.cache,Ia(n,an,r),r!==l.cache&&Lf(n,[an],a,!0))),hn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:_e&&Kl(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:xr(t,n),hn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function ga(t){t.flags|=4}function xh(t,n,a,r,l){var c;if((c=(t.mode&32)!==0)&&(c=a===null?dv(n,r):dv(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(y0())t.flags|=8192;else throw Ds=iu,If}else t.flags&=-16777217}function F_(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!pv(n))if(y0())t.flags|=8192;else throw Ds=iu,If}function Mu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ll():536870912,t.lanes|=n,br|=n)}function jo(t,n){if(!_e)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function qe(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function pM(t,n,a){var r=n.pendingProps;switch(wf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return qe(n),null;case 1:return qe(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ha(an),_t(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(dr(n)?ga(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Uf())),qe(n),null;case 26:var l=n.type,c=n.memoizedState;return t===null?(ga(n),c!==null?(qe(n),F_(n,c)):(qe(n),xh(n,l,null,r,a))):c?c!==t.memoizedState?(ga(n),qe(n),F_(n,c)):(qe(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&ga(n),qe(n),xh(n,l,t,r,a)),null;case 27:if(nt(n),a=L.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&ga(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return qe(n),n.subtreeFlags&=-33554433,null}t=pe.current,dr(n)?_g(n):(t=sv(l,r,a),n.stateNode=t,ga(n))}return qe(n),n.subtreeFlags&=-33554433,null;case 5:if(nt(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&ga(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return qe(n),n.subtreeFlags&=-33554433,null}if(c=pe.current,dr(n))_g(n);else{var m=al(L.current);switch(c){case 1:c=m.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=m.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=m.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?m.createElement("select",{is:r.is}):m.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?m.createElement(l,{is:r.is}):m.createElement(l)}}c[Qt]=n,c[Ft]=r;t:for(m=n.child;m!==null;){if(m.tag===5||m.tag===6)c.appendChild(m.stateNode);else if(m.tag!==4&&m.tag!==27&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===n)break t;for(;m.sibling===null;){if(m.return===null||m.return===n)break t;m=m.return}m.sibling.return=m.return,m=m.sibling}n.stateNode=c;t:switch(An(c,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&ga(n)}}return qe(n),n.subtreeFlags&=-33554433,xh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&ga(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=L.current,dr(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,l=vn,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[Qt]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||B0(t.nodeValue,a)),t||za(n,!0)}else t=al(t).createTextNode(r),t[Qt]=n,n.stateNode=t}return qe(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=dr(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Qt]=n}else Es(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;qe(n),t=!1}else a=Uf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ai(n),n):(ai(n),null);if((n.flags&128)!==0)throw Error(s(558))}return qe(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=dr(n),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Qt]=n}else Es(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;qe(n),l=!1}else l=Uf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(ai(n),n):(ai(n),null)}return ai(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==l&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Mu(n,n.updateQueue),qe(n),null);case 4:return _t(),t===null&&ed(n.stateNode.containerInfo),n.flags|=67108864,qe(n),null;case 10:return ha(n.type),qe(n),null;case 19:if(Yf(n),r=n.memoizedState,r===null)return qe(n),null;if(l=(n.flags&128)!==0,c=r.rendering,c===null)if(l)jo(r,!1);else{if(tn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=ou(t),c!==null){for(n.flags|=128,jo(r,!1),t=c.updateQueue,n.updateQueue=t,Mu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)hg(a,t),a=a.sibling;return Vo(n,Tn.current&1|2),_e&&ca(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&V()>Ou&&(n.flags|=128,l=!0,jo(r,!1),n.lanes=4194304)}else{if(!l)if(t=ou(c),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,Mu(n,t),jo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!_e)return qe(n),null}else 2*V()-r.renderingStartTime>Ou&&a!==536870912&&(n.flags|=128,l=!0,jo(r,!1),n.lanes=4194304);r.isBackwards?(c.sibling=n.child,n.child=c):(t=r.last,t!==null?t.sibling=c:n.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=V(),t.sibling=null,c=Tn.current,c=l?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||_e?Vo(n,c):(a=c,Lt(En,n),Lt(Tn,a),Un===null&&(Un=n)),_e&&ca(n,r.treeForkCount),t}return qe(n),null;case 22:case 23:return ai(n),Xf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(qe(n),n.subtreeFlags&6&&(n.flags|=8192)):qe(n),a=n.updateQueue,a!==null&&Mu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&$t(Cs),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ha(an),qe(n),null;case 25:return null;case 30:return n.flags|=33554432,qe(n),null}throw Error(s(156,n.tag))}function mM(t,n){switch(wf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ha(an),_t(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return nt(n),null;case 31:if(n.memoizedState!==null){if(ai(n),n.alternate===null)throw Error(s(340));Es()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ai(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Es()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Yf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return _t(),null;case 10:return ha(n.type),null;case 22:case 23:return ai(n),Xf(),t!==null&&$t(Cs),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ha(an),null;case 25:return null;default:return null}}function H_(t,n){switch(wf(n),n.tag){case 3:ha(an),_t();break;case 26:case 27:case 5:nt(n);break;case 4:_t();break;case 31:n.memoizedState!==null&&ai(n);break;case 13:ai(n);break;case 19:Yf(n);break;case 10:ha(n.type);break;case 22:case 23:ai(n),Xf(),t!==null&&$t(Cs);break;case 24:ha(an)}}function Wo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var l=r.next;a=l;do{if((a.tag&t)===t){r=void 0;var c=a.create,m=a.inst;r=c(),m.destroy=r}a=a.next}while(a!==l)}}catch(E){ze(n,n.return,E)}}function Ya(t,n,a){try{var r=n.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var c=l.next;r=c;do{if((r.tag&t)===t){var m=r.inst,E=m.destroy;if(E!==void 0){m.destroy=void 0,l=n;var P=a,W=E;try{W()}catch(rt){ze(l,P,rt)}}}r=r.next}while(r!==c)}}catch(rt){ze(n,n.return,rt)}}function G_(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Dg(n,a)}catch(r){ze(t,t.return,r)}}}function V_(t,n,a){a.props=Ls(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){ze(t,n,r)}}function ki(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,c=oa(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=Z0(c)),r=l.ref;break;case 7:if(t.stateNode===null){var m=new ui(t);g(t.child,!1,sE,m,void 0,void 0),t.stateNode=m}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(E){ze(t,n,E)}}function bn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(l){ze(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){ze(t,n,l)}else a.current=null}function Eu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)ev(t.stateNode,n[a])}function X_(t){for(var n=t.return;n!==null&&(Mh(n)&&ev(t.stateNode,n.stateNode),!Sh(n));)n=n.return}function Zo(t){for(var n=t.return;n!==null&&(Mh(n)&&rE(t.stateNode,n.stateNode),!Sh(n));)n=n.return}function Sh(t){return t.tag===5||t.tag===3||t.tag===27}function Mh(t){return t&&t.tag===7&&t.stateNode!==null}function Eh(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(l){ze(t,t.return,l)}}function Th(t,n,a){try{var r=t.stateNode;GM(r,t.type,a,n),r[Ft]=n}catch(l){ze(t,t.return,l)}}function k_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ja(t.type)||t.tag===4}function bh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||k_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ja(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Ah(t,n,a,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(l),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Gi)),Eu(t,r),Ue=!0;else if(l!==4&&(l===27&&(Eu(t,r),r=null,Ja(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Ah(t,n,a,r),t=t.sibling;t!==null;)Ah(t,n,a,r),t=t.sibling}function Tu(t,n,a,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?a.insertBefore(l,n):a.appendChild(l),Eu(t,r),Ue=!0;else if(l!==4&&(l===27&&(Eu(t,r),r=null,Ja(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Tu(t,n,a,r),t=t.sibling;t!==null;)Tu(t,n,a,r),t=t.sibling}function Y_(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);An(n,r,a),n[Qt]=t,n[Ft]=a}catch(c){ze(t,t.return,c)}}var bu=!1,si=null;function q_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(bu=!0)}var Yi=null;function j_(){var t=Yi;return Yi=null,t}var qn=0;function Sr(t,n,a,r,l){return qn=0,W_(t.child,n,a,r,l)}function W_(t,n,a,r,l){for(var c=!1;t!==null;){if(t.tag===5){var m=t.stateNode;if(r!==null){var E=ud(m);r.push(E),E.view&&(c=!0)}else c||ud(m).view&&(c=!0);bu=!0,j0(m,qn===0?n:n+"_"+qn,a),qn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||W_(t.child,n,a,r,l)&&(c=!0));t=t.sibling}return c}function qi(t,n){for(;t!==null;)t.tag===5?W0(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||qi(t.child,n)),t=t.sibling}function Au(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Au(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=la(n.default,n.share),n!=="none"&&(Sr(t,a,n,null,!1)||qi(t.child,!1))}t=t.sibling}}function Rh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,l=oa(r,a),c=la(r.default,a.paired?r.share:r.enter);c!=="none"?Sr(t,l,c,null,!1)?(Au(t),a.paired||n||wr(t,r.onEnter)):qi(t.child,!1):Au(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Rh(t,n),t=t.sibling;else Au(t)}function Ch(t){if(si!==null&&si.size!==0){var n=si;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var l=n.get(r);if(l!==void 0){var c=la(a.default,a.share);if(c!=="none"&&(Sr(t,r,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,wr(t,a.onShare)):qi(t.child,!1)),n.delete(r),n.size===0)break}}}Ch(t)}t=t.sibling}}}function wh(t){if(t.tag===30){var n=t.memoizedProps,a=oa(n,t.stateNode),r=si!==null?si.get(a):void 0,l=la(n.default,r!==void 0?n.share:n.exit);l!=="none"&&(Sr(t,a,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,si.delete(a),wr(t,n.onShare)):wr(t,n.onExit):qi(t.child,!1)),si!==null&&Ch(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)wh(t),t=t.sibling;else si!==null&&Ch(t)}function Z_(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=oa(n,t.stateNode);n=la(n.default,n.update),t.flags&=-5,n!=="none"&&Sr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Z_(t);t=t.sibling}}function Dh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,qi(t.child,!1))}Dh(t)}t=t.sibling}}function Ru(t){if(t.tag===30)t.stateNode.paired=null,qi(t.child,!1),Dh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ru(t),t=t.sibling;else Dh(t)}function K_(t){for(t=t.child;t!==null;)t.tag===30?qi(t.child,!1):(t.subtreeFlags&33554432)!==0&&K_(t),t=t.sibling}function Uh(t,n,a,r,l,c,m){for(var E=!1;n!==null;){if(n.tag===5){var P=n.stateNode;if(c!==null&&qn<c.length){var W=c[qn],rt=ud(P);(W.view||rt.view)&&(E=!0);var gt;if(gt=(t.flags&4)===0)if(rt.clip)gt=!0;else{gt=W.rect;var Y=rt.rect;gt=gt.y!==Y.y||gt.x!==Y.x||gt.height!==Y.height||gt.width!==Y.width}gt&&(t.flags|=4),rt.abs?rt=!W.abs:(W=W.rect,rt=rt.rect,rt=W.height!==rt.height||W.width!==rt.width),rt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&j0(P,qn===0?a:a+"_"+qn,l),E&&(t.flags&4)!==0||(Yi===null&&(Yi=[]),Yi.push(P,qn===0?r:r+"_"+qn,n.memoizedProps)),qn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&m?t.flags|=n.flags&32:Uh(t,n.child,a,r,l,c,m)&&(E=!0));n=n.sibling}return E}function Q_(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,l=oa(a,r),c=la(a.default,a.update),m;m=t.memoizedState,t.memoizedState=null,r=t;var E=t.child;qn=0,l=Uh(r,E,l,l,c,m,!1),(t.flags&4)!==0&&l&&wr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Q_(t);t=t.sibling}}var yn=!1,Le=!1,ji=!1,Nh=!1,J_=typeof WeakSet=="function"?WeakSet:Set,xn=null,Wi=!1,Ko=!1,Cu=!1,Lh=!1;function gM(t,n,a){if(t=t.containerInfo,ad=Fr,t=ng(t),yf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var c=l.anchorOffset,m=l.focusNode;l=l.focusOffset;try{r.nodeType,m.nodeType}catch{r=null;break t}var E=0,P=-1,W=-1,rt=0,gt=0,Y=t,et=null;e:for(;;){for(var Ut;Y!==r||c!==0&&Y.nodeType!==3||(P=E+c),Y!==m||l!==0&&Y.nodeType!==3||(W=E+l),Y.nodeType===3&&(E+=Y.nodeValue.length),(Ut=Y.firstChild)!==null;)et=Y,Y=Ut;for(;;){if(Y===t)break e;if(et===r&&++rt===c&&(P=E),et===m&&++gt===l&&(W=E),(Ut=Y.nextSibling)!==null)break;Y=et,et=Y.parentNode}Y=Ut}r=P===-1||W===-1?null:{start:P,end:W}}else r=null}r=r||{start:0,end:0}}else r=null;for(sd={focusedElem:t,selectionRange:r},Fr=!1,a=(a&335544064)===a,xn=n,n=a?9270:1024;xn!==null;){if(t=xn,a&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)a&&wh(r[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&q_(t),wu(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&wh(r),wu(a);continue}else if(r!==null&&r.memoizedState!==null){a&&q_(t),wu(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,xn=r):(a&&Z_(t),wu(a))}}si=null}function wu(t){for(;xn!==null;){var n=xn,a=t,r=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){a=void 0,l=r.memoizedProps,r=r.memoizedState;var c=n.stateNode;try{var m=Ls(n.type,l);a=c.getSnapshotBeforeUpdate(m,r),c.__reactInternalSnapshotBeforeUpdate=a}catch(E){ze(n,n.return,E)}}break;case 3:if((l&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)hd(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":hd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=oa(r.memoizedProps,r.stateNode),l=n.memoizedProps,l=la(l.default,l.update),l!=="none"&&Sr(r,a,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,xn=r;break}xn=n.return}}function $_(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:Zi(t,a),r&4&&Wo(5,a);break;case 1:if(Zi(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(m){ze(a,a.return,m)}else{var l=Ls(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(m){ze(a,a.return,m)}}r&64&&G_(a),r&512&&ki(a,a.return);break;case 3:if(Zi(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Dg(t,n)}catch(m){ze(a,a.return,m)}}break;case 27:n===null&&r&4&&Y_(a);case 26:case 5:Zi(t,a),n===null&&r&4&&Eh(a),r&512&&ki(a,a.return);break;case 12:Zi(t,a);break;case 31:Zi(t,a),r&4&&i0(t,a);break;case 13:Zi(t,a),r&4&&a0(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=CM.bind(null,a),uE(t,a))));break;case 22:if(r=a.memoizedState!==null||yn,!r){var c=n!==null&&n.memoizedState!==null||Le;n=yn,l=Le,yn=r,(Le=c)&&!l?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Ui(t,a,r)):Zi(t,a),yn=n,Le=l}break;case 30:Zi(t,a),r&512&&ki(a,a.return);break;case 7:r&512&&ki(a,a.return);default:Zi(t,a)}}function Oh(t,n){for(t=t.child;t!==null;)t0(t,n),t=t.sibling}function t0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,m=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=m==null||typeof m=="boolean"?"":(""+m).trim()}}catch(P){ze(t,t.return,P)}Ph(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ue=!0}catch(P){ze(t,t.return,P)}break;case 18:try{var E=t.stateNode;n?q0(E,!0):q0(t.stateNode,!1)}catch(P){ze(t,t.return,P)}break;case 22:case 23:t.memoizedState===null&&Oh(t,n);break;default:Oh(t,n)}}function Ph(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:t0(a,r);break t;case 22:a.memoizedState===null&&Ph(a,r);break t;default:Ph(a,r)}}t=t.sibling}}function e0(t){var n=t.alternate;n!==null&&(t.alternate=null,e0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ae(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Ke=null,jn=!1;function wi(t,n,a){for(a=a.child;a!==null;)n0(t,n,a),a=a.sibling}function n0(t,n,a){if(je&&typeof je.onCommitFiberUnmount=="function")try{je.onCommitFiberUnmount(be,a)}catch{}switch(a.tag){case 26:Le||bn(a,n),wi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Le&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Le||bn(a,n),Zo(a);var r=Ke,l=jn;Ja(a.type)&&(Ke=a.stateNode,jn=!1),wi(t,n,a),rv(a.stateNode,a.type,a.memoizedProps),Ke=r,jn=l;break;case 5:Le||bn(a,n),Zo(a);case 6:if(a.tag===6&&Zo(a),r=Ke,l=jn,Ke=null,wi(t,n,a),Ke=r,jn=l,Ke!==null)if(jn)try{(Ke.nodeType===9?Ke.body:Ke.nodeName==="HTML"?Ke.ownerDocument.body:Ke).removeChild(a.stateNode),Ue=!0}catch(c){ze(a,n,c)}else try{Ke.removeChild(a.stateNode),Ue=!0}catch(c){ze(a,n,c)}break;case 18:Ke!==null&&(jn?(t=Ke,Y0(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Hr(t)):Y0(Ke,a.stateNode));break;case 4:r=Ke,l=jn,Ke=a.stateNode.containerInfo,jn=!0,wi(t,n,a),Ke=r,jn=l;break;case 0:case 11:case 14:case 15:Ya(2,a,n),Le||Ya(4,a,n),wi(t,n,a);break;case 1:Le||(bn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&V_(a,n,r)),wi(t,n,a);break;case 21:wi(t,n,a);break;case 22:Le=(r=Le)||a.memoizedState!==null,wi(t,n,a),Le=r;break;case 30:bn(a,n),wi(t,n,a);break;case 7:Le||bn(a,n),wi(t,n,a);break;default:wi(t,n,a)}}function i0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Hr(t)}catch(a){ze(n,n.return,a)}}}function a0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Hr(t)}catch(a){ze(n,n.return,a)}}function _M(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new J_),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new J_),n;default:throw Error(s(435,t.tag))}}function Du(t,n){var a=_M(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var l=wM.bind(null,t,r);r.then(l,l)}})}function Bn(t,n,a){var r=n.deletions;if(r!==null)for(var l=0;l<r.length;l++){var c=r[l],m=t,E=n,P=E;t:for(;P!==null;){switch(P.tag){case 27:if(Ja(P.type)){Ke=P.stateNode,jn=!1;break t}break;case 5:Ke=P.stateNode,jn=!1;break t;case 3:case 4:Ke=P.stateNode.containerInfo,jn=!0;break t}P=P.return}if(Ke===null)throw Error(s(160));n0(m,E,c),Ke=null,jn=!1,m=c.alternate,m!==null&&(m.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)s0(n,t,a),n=n.sibling}var Di=null;function s0(t,n,a){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var m=r[c];m.ref.impl=m.nextImpl}Bn(n,t,a),Fn(t),l&4&&(Ya(3,t,t.return),Wo(3,t),Ya(5,t,t.return));break;case 1:Bn(n,t,a),Fn(t),l&512&&(Le||r===null||bn(r,r.return)),l&64&&yn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=Di,Bn(n,t,a),Fn(t),l&512&&(Le||r===null||bn(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(yn)t.stateNode=V0(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,l=c.ownerDocument||c;e:switch(n){case"title":r=l.getElementsByTagName("title")[0],(!r||r[jt]||r[Qt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(n),l.head.insertBefore(r,l.querySelector("head > title"))),An(r,n,a),r[Qt]=t,ce(r),n=r;break t;case"link":if(c=hv("link","href",l).get(n+(a.href||""))){for(m=0;m<c.length;m++)if(r=c[m],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(m,1);break e}}r=l.createElement(n),An(r,n,a),l.head.appendChild(r);break;case"meta":if(c=hv("meta","content",l).get(n+(a.content||""))){for(m=0;m<c.length;m++)if(r=c[m],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(m,1);break e}}r=l.createElement(n),An(r,n,a),l.head.appendChild(r);break;default:throw Error(s(468,n))}r[Qt]=t,ce(r),n=r}t.stateNode=n}else yn||yd(c,t.type,t.stateNode);else t.stateNode=fv(c,a,t.memoizedProps);else l!==a?(l===null?(n=r.stateNode,n===null||Le||n.parentNode.removeChild(n)):l.count--,a===null?yn||yd(c,t.type,t.stateNode):fv(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Th(t,t.memoizedProps,r.memoizedProps);break;case 27:Bn(n,t,a),Fn(t),l&512&&(Le||r===null||bn(r,r.return)),r!==null&&l&4&&Th(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=ji,ji=!1,Bn(n,t,a),ji=c,Fn(t),l&512&&(Le||r===null||bn(r,r.return)),t.flags&32){n=t.stateNode;try{ir(n,""),Ue=!0}catch(rt){ze(t,t.return,rt)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,Th(t,n,r!==null?r.memoizedProps:n)),l&1024&&(Nh=!0);break;case 6:if(Bn(n,t,a),Fn(t),l&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Ue=!0}catch(rt){ze(t,t.return,rt)}}break;case 3:if(Ue=!1,Yu=null,c=Di,Di=sl(n.containerInfo),Bn(n,t,a),Di=c,Fn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{Hr(n.containerInfo)}catch(rt){ze(t,t.return,rt)}Nh&&(Nh=!1,r0(t)),Ue=!1;break;case 4:l=ji,ji=yn,r=Am(),c=Di,Di=sl(t.stateNode.containerInfo),Bn(n,t,a),Fn(t),Di=c,Ue&&Ko&&(Cu=!0),Ue=r,ji=l;break;case 12:Bn(n,t,a),Fn(t);break;case 31:Bn(n,t,a),Fn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Du(t,n)));break;case 13:Bn(n,t,a),Fn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Lu=V()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Du(t,n)));break;case 22:c=t.memoizedState!==null,m=r!==null&&r.memoizedState!==null;var E=yn,P=Le,W=ji;yn=E||c,ji=W||c,Le=P||m,Bn(n,t,a),Le=P,ji=W,yn=E,Fn(t),l&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||r===null||m||yn||Le||(n=m||Le,a=yn,r=Le,yn=c||yn,Le=n,qa(t,2),yn=a,Le=r),!c&&ji||Oh(t,c)),l&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Du(t,a))));break;case 19:Bn(n,t,a),Fn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Du(t,n)));break;case 30:l&512&&(Le||r===null||bn(r,r.return)),l=Am(),c=Ko,m=(a&335544064)===a,E=t.memoizedProps,Ko=m&&la(E.default,E.update)!=="none",Bn(n,t,a),Fn(t),m&&r!==null&&Ue&&(t.flags|=4),Ko=c,Ue=l;break;case 21:break;case 7:l&512&&(Le||r===null||bn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Bn(n,t,a),Fn(t)}}function Fn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(k_(r)){a=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(Mh(l)){var c=l.stateNode;r===null?r=[c]:r.push(c)}if(Sh(l))break;l=l.return}var m=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var E=a.stateNode,P=bh(t);Tu(t,P,E,m);break;case 5:var W=a.stateNode;a.flags&32&&(ir(W,""),a.flags&=-33);var rt=bh(t);Tu(t,rt,W,m);break;case 3:case 4:var gt=a.stateNode.containerInfo,Y=bh(t);Ah(t,Y,gt,m);break;default:throw Error(s(161))}}catch(et){ze(t,t.return,et)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function r0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;r0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Fr=!0,n.reset(),Fr=!1),t=t.sibling}}function Mr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)o0(n,t),n=n.sibling;else Q_(n)}function o0(t,n){var a=t.alternate;if(a===null)Rh(t,!1);else switch(t.tag){case 3:if(Lh=Wi=!1,j_(),Mr(n,t),!Wi&&!Cu){if(t=Yi,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var l=t[r+1];W0(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Lh=!0}Yi=null;break;case 5:Mr(n,t);break;case 4:r=Wi,Wi=!1,Mr(n,t),Wi&&(Cu=!0),Wi=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Rh(t,!1):Mr(n,t));break;case 30:r=Wi,l=j_(),Wi=!1,Mr(n,t),Wi&&(t.flags|=4);var c=t.memoizedProps,m=t.stateNode;n=oa(c,m),m=oa(a.memoizedProps,m);var E=la(c.default,c.update);E==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,qn=0,n=Uh(t,a,n,m,E,c,!0),qn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(wr(t,t.memoizedProps.onUpdate),Yi=l):l!==null&&(l.push.apply(l,Yi),Yi=l),Wi=(t.flags&32)!==0?!0:r;break;default:Mr(n,t)}}function Zi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)$_(t,n.alternate,n),n=n.sibling}function qa(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:Ya(4,a,a.return),qa(a,r);break;case 1:bn(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&V_(a,a.return,l),qa(a,r);break;case 27:(r&2)!==0&&rv(a.stateNode,a.type,a.memoizedProps);case 5:bn(a,a.return),a.tag!==5&&a.tag!==27||Zo(a),qa(a,r);break;case 6:Zo(a);break;case 26:bn(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||Le||l.parentNode.removeChild(l),qa(a,r);break;case 22:a.memoizedState===null&&qa(a,r);break;case 30:bn(a,a.return),qa(a,r);break;case 7:bn(a,a.return);default:qa(a,r)}t=t.sibling}}function Ui(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,l=t,c=n,m=c.flags,E=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Ui(l,c,a),Wo(4,c);break;case 1:if(Ui(l,c,a),r=c,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(rt){ze(r,r.return,rt)}if(r=c,l=r.updateQueue,l!==null){var P=r.stateNode;try{var W=l.shared.hiddenCallbacks;if(W!==null)for(l.shared.hiddenCallbacks=null,l=0;l<W.length;l++)wg(W[l],P)}catch(rt){ze(r,r.return,rt)}}E&&m&64&&G_(c),ki(c,c.return);break;case 27:(a&2)!==0&&Y_(c);case 5:c.tag!==5&&c.tag!==27||X_(c),Ui(l,c,a),E&&r===null&&m&4&&Eh(c),ki(c,c.return);break;case 6:X_(c);break;case 26:P=c.stateNode,c.memoizedState!==null||P===null||yn||yd(sl(P.ownerDocument),c.type,P),Ui(l,c,a),E&&r===null&&m&4&&Eh(c),ki(c,c.return);break;case 12:Ui(l,c,a);break;case 31:Ui(l,c,a),E&&m&4&&i0(l,c);break;case 13:Ui(l,c,a),E&&m&4&&a0(l,c);break;case 22:c.memoizedState===null&&Ui(l,c,a),ki(c,c.return);break;case 30:Ui(l,c,a),ki(c,c.return);break;case 7:ki(c,c.return);default:Ui(l,c,a)}n=n.sibling}}function zh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Po(a))}function Ih(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Po(t))}function Ei(t,n,a,r){var l=(a&335544064)===a;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)l0(t,n,a,r),n=n.sibling;else l&&K_(n)}function l0(t,n,a,r){var l=(a&335544064)===a;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Ru(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:Ei(t,n,a,r),c&2048&&Wo(9,n);break;case 1:Ei(t,n,a,r);break;case 3:Ei(t,n,a,r),l&&Lh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Po(c)));break;case 12:if(c&2048){Ei(t,n,a,r),c=n.stateNode;try{var m=n.memoizedProps,E=m.id,P=m.onPostCommit;typeof P=="function"&&P(E,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(W){ze(n,n.return,W)}}else Ei(t,n,a,r);break;case 31:Ei(t,n,a,r);break;case 13:Ei(t,n,a,r);break;case 23:break;case 22:m=n.stateNode,E=n.alternate,n.memoizedState!==null?(l&&E!==null&&E.memoizedState===null&&Ru(E),m._visibility&2?Ei(t,n,a,r):Qo(t,n)):(l&&E!==null&&E.memoizedState!==null&&Ru(n),m._visibility&2?Ei(t,n,a,r):(m._visibility|=2,Er(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),c&2048&&zh(E,n);break;case 24:Ei(t,n,a,r),c&2048&&Ih(n.alternate,n);break;case 30:l&&(c=n.alternate,c!==null&&(qi(c.child,!0),qi(n.child,!0))),Ei(t,n,a,r);break;default:Ei(t,n,a,r)}}function Er(t,n,a,r,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,m=n,E=a,P=r,W=m.flags;switch(m.tag){case 0:case 11:case 15:Er(c,m,E,P,l),Wo(8,m);break;case 23:break;case 22:var rt=m.stateNode;m.memoizedState!==null?rt._visibility&2?Er(c,m,E,P,l):Qo(c,m):(rt._visibility|=2,Er(c,m,E,P,l)),l&&W&2048&&zh(m.alternate,m);break;case 24:Er(c,m,E,P,l),l&&W&2048&&Ih(m.alternate,m);break;default:Er(c,m,E,P,l)}n=n.sibling}}function Qo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,l=r.flags;switch(r.tag){case 22:Qo(a,r),l&2048&&zh(r.alternate,r);break;case 24:Qo(a,r),l&2048&&Ih(r.alternate,r);break;default:Qo(a,r)}n=n.sibling}}var Os=8192;function Ps(t,n,a){if(t.subtreeFlags&Os)for(t=t.child;t!==null;)u0(t,n,a),t=t.sibling}function u0(t,n,a){switch(t.tag){case 26:Ps(t,n,a),t.flags&Os&&(t.memoizedState!==null?EE(a,Di,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&gv(a,t)));break;case 5:Ps(t,n,a),t.flags&Os&&(t=t.stateNode,(n&335544128)===n&&gv(a,t));break;case 3:case 4:var r=Di;Di=sl(t.stateNode.containerInfo),Ps(t,n,a),Di=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Os,Os=16777216,Ps(t,n,a),Os=r):Ps(t,n,a));break;case 30:if((t.flags&Os)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,si===null&&(si=new Map),si.set(r,l)}Ps(t,n,a);break;default:Ps(t,n,a)}}function c0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Jo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];xn=r,h0(r,t)}c0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)f0(t),t=t.sibling}function f0(t){switch(t.tag){case 0:case 11:case 15:Jo(t),t.flags&2048&&Ya(9,t,t.return);break;case 3:Jo(t);break;case 12:Jo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Uu(t)):Jo(t);break;default:Jo(t)}}function Uu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];xn=r,h0(r,t)}c0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Ya(8,n,n.return),Uu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Uu(n));break;default:Uu(n)}t=t.sibling}}function h0(t,n){for(;xn!==null;){var a=xn;switch(a.tag){case 0:case 11:case 15:Ya(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Po(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,xn=r;else t:for(a=t;xn!==null;){r=xn;var l=r.sibling,c=r.return;if(e0(r),r===a){xn=null;break t}if(l!==null){l.return=c,xn=l;break t}xn=c}}}var vM={getCacheForType:function(t){var n=Mn(an),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Mn(an).controller.signal}},yM=typeof WeakMap=="function"?WeakMap:Map,Ne=0,ke=null,xe=null,Me=0,Pe=0,ri=null,ja=!1,Tr=!1,Bh=!1,_a=0,tn=0,Wa=0,zs=0,Nu=0,oi=0,br=0,$o=null,Wn=null,Fh=!1,Lu=0,d0=0,Ou=1/0,Pu=null,Za=null,Je=0,Ni=null,Is=null,Ki=0,Hh=0,Gh=null,p0=null,Ar=null,Rr=null,Cr=null,tl=0,zu=null;function li(){return(Ne&2)!==0&&Me!==0?Me&-Me:Rt.T!==null?Qh():Wt()}function m0(){if(oi===0)if((Me&536870912)===0||_e){var t=vs;vs<<=1,(vs&3932160)===0&&(vs=262144),oi=t}else oi=536870912;return t=En.current,t!==null&&(t.flags|=32),oi}function wr(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=Z0(oa(t.memoizedProps,a))),Rr===null&&(Rr=[]),Rr.push(n.bind(null,r))}}function Zn(t,n,a){(t===ke&&(Pe===2||Pe===9)||t.cancelPendingCommit!==null)&&(Dr(t,0),Ka(t,Me,oi,!1)),C(t,a),((Ne&2)===0||t!==ke)&&(t===ke&&((Ne&2)===0&&(zs|=a),tn===4&&Ka(t,Me,oi,!1)),Qi(t))}function g0(t,n,a){if((Ne&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Da(t,n),l=r?MM(t,n):Xh(t,n,!0),c=r;do{if(l===0){Tr&&!r&&Ka(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!xM(a)){l=Xh(t,n,!1),c=!1;continue}if(l===2){if(c=n,t.errorRecoveryDisabledLanes&c)var m=0;else m=t.pendingLanes&-536870913,m=m!==0?m:m&536870912?536870912:0;if(m!==0){n=m;t:{var E=t;l=$o;var P=E.current.memoizedState.isDehydrated;if(P&&(Dr(E,m).flags|=256),m=Xh(E,m,!1),m!==2&&m!==6){if(Bh&&!P){E.errorRecoveryDisabledLanes|=c,zs|=c,l=4;break t}c=Wn,Wn=l,c!==null&&(Wn===null?Wn=c:Wn.push.apply(Wn,c))}l=m}if(c=!1,l!==2)continue}}if(l===1){Dr(t,0),Ka(t,n,0,!0);break}t:{switch(r=t,c=l,c){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Ka(r,n,oi,!ja);break t;case 2:Wn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(l=Lu+300-V(),10<l)){if(Ka(r,n,oi,!ja),aa(r,0,!0)!==0)break t;Ki=n,r.timeoutHandle=ld(_0.bind(null,r,a,Wn,Pu,Fh,n,oi,zs,br,ja,c,"Throttled",-0,0),l);break t}_0(r,a,Wn,Pu,Fh,n,oi,zs,br,ja,c,null,-0,0)}}break}while(!0);Qi(t)}function _0(t,n,a,r,l,c,m,E,P,W,rt,gt,Y,et){t.timeoutHandle=-1;var Ut=n.subtreeFlags,qt=(c&335544064)===c;if(gt=null,(qt||Ut&8192||(Ut&16785408)===16785408)&&(gt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Gi},si=null,u0(n,c,gt),qt&&(Ut=gt,qt=t.containerInfo,qt=(qt.nodeType===9?qt:qt.ownerDocument).__reactViewTransition,qt!=null&&(Ut.count++,Ut.waitingForViewTransition=!0,Ut=ll.bind(Ut),qt.finished.then(Ut,Ut))),Ut=(c&62914560)===c?Lu-V():(c&4194048)===c?d0-V():0,Ut=TE(gt,Ut),Ut!==null)){Ki=c,t.cancelPendingCommit=Ut(b0.bind(null,t,n,c,a,r,l,m,E,P,W,rt,gt,null,Y,et)),Ka(t,c,m,!W);return}b0(t,n,c,a,r,l,m,E,P,W,rt,gt)}function xM(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var l=a[r],c=l.getSnapshot;l=l.value;try{if(!ii(c(),l))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ka(t,n,a,r){n=Mo(t,n),n&=~Nu,n&=~zs,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var l=n;0<l;){var c=31-Cn(l),m=1<<c;r[c]=-1,l&=~m}a!==0&&lt(t,a,n)}function Iu(){return(Ne&6)===0?(el(0),!1):!0}function Vh(){if(xe!==null){if(Pe===0)var t=xe.return;else t=xe,fa=Ts=null,Kf(t),gr=null,Bo=0,t=xe;for(;t!==null;)H_(t.alternate,t),t=t.return;xe=null}}function Dr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,kM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Ki=0,Vh(),ke=t,xe=a=ua(t.current,null),Me=n,Pe=0,ri=null,ja=!1,Tr=Da(t,n),Bh=!1,br=oi=Nu=zs=Wa=tn=0,Wn=$o=null,Fh=!1,_a=Mo(t,n),Yl(),a}function v0(t,n){fe=null,Rt.H=gu,n===mr||n===nu?(n=bg(),Pe=3):n===If?(n=bg(),Pe=4):Pe=n===fh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ri=n,xe===null&&(tn=1,_u(t,yi(n,t.current)))}function y0(){var t=En.current;return t===null?!0:(Me&4194048)===Me?Un===null:(Me&62914560)===Me||(Me&536870912)!==0?t===Un:!1}function x0(){var t=Rt.H;return Rt.H=gu,t===null?gu:t}function S0(){var t=Rt.A;return Rt.A=vM,t}function Bu(){tn=4,ja||(Me&4194048)!==Me&&En.current!==null||(Tr=!0),(Wa&134217727)===0&&(zs&134217727)===0||ke===null||Ka(ke,Me,oi,!1)}function Xh(t,n,a){var r=Ne;Ne|=2;var l=x0(),c=S0();(ke!==t||Me!==n)&&(Pu=null,Dr(t,n)),n=!1;var m=tn;t:do try{if(Pe!==0&&xe!==null){var E=xe,P=ri;switch(Pe){case 8:Vh(),m=6;break t;case 3:case 2:case 9:case 6:En.current===null&&(n=!0);var W=Pe;if(Pe=0,ri=null,Ur(t,E,P,W),a&&Tr){m=0;break t}break;default:W=Pe,Pe=0,ri=null,Ur(t,E,P,W)}}SM(),m=tn;break}catch(rt){v0(t,rt)}while(!0);return n&&t.shellSuspendCounter++,fa=Ts=null,Ne=r,Rt.H=l,Rt.A=c,xe===null&&(ke=null,Me=0,Yl()),m}function SM(){for(;xe!==null;)M0(xe)}function MM(t,n){var a=Ne;Ne|=2;var r=x0(),l=S0();ke!==t||Me!==n?(Pu=null,Ou=V()+500,Dr(t,n)):Tr=Da(t,n);t:do try{if(Pe!==0&&xe!==null){n=xe;var c=ri;e:switch(Pe){case 1:Pe=0,ri=null,Ur(t,n,c,1);break;case 2:case 9:if(Eg(c)){Pe=0,ri=null,E0(n);break}n=function(){Pe!==2&&Pe!==9||ke!==t||(Pe=7),Qi(t)},c.then(n,n);break t;case 3:Pe=7;break t;case 4:Pe=5;break t;case 7:Eg(c)?(Pe=0,ri=null,E0(n)):(Pe=0,ri=null,Ur(t,n,c,7));break;case 5:var m=null;switch(xe.tag){case 26:m=xe.memoizedState;case 5:case 27:var E=xe;if(m?pv(m):E.stateNode.complete){Pe=0,ri=null;var P=E.sibling;if(P!==null)xe=P;else{var W=E.return;W!==null?(xe=W,Fu(W)):xe=null}break e}}Pe=0,ri=null,Ur(t,n,c,5);break;case 6:Pe=0,ri=null,Ur(t,n,c,6);break;case 8:Vh(),tn=6;break t;default:throw Error(s(462))}}EM();break}catch(rt){v0(t,rt)}while(!0);return fa=Ts=null,Rt.H=r,Rt.A=l,Ne=a,xe!==null?0:(ke=null,Me=0,Yl(),tn)}function EM(){for(;xe!==null&&!se();)M0(xe)}function M0(t){var n=B_(t.alternate,t,_a);t.memoizedProps=t.pendingProps,n===null?Fu(t):xe=n}function E0(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=U_(a,n,n.pendingProps,n.type,void 0,Me);break;case 11:n=U_(a,n,n.pendingProps,n.type.render,n.ref,Me);break;case 5:Kf(n);var r=n;r===vn&&(_e?(Ql(r),r.tag===5&&r.stateNode!=null&&(Ye=r.stateNode)):(Ql(r),_e=!0));default:H_(a,n),n=xe=hg(n,_a),n=B_(a,n,_a)}t.memoizedProps=t.pendingProps,n===null?Fu(t):xe=n}function Ur(t,n,a,r){fa=Ts=null,Kf(n),gr=null,Bo=0;var l=n.return;try{if(cM(t,l,n,a,Me)){tn=1,_u(t,yi(a,t.current)),xe=null;return}}catch(c){if(l!==null)throw xe=l,c;tn=1,_u(t,yi(a,t.current)),xe=null;return}n.flags&32768?(_e||r===1?t=!0:Tr||(Me&536870912)!==0?t=!1:(ja=t=!0,(r===2||r===9||r===3||r===6)&&(r=En.current,r!==null&&r.tag===13&&(r.flags|=16384))),T0(n,t)):Fu(n)}function Fu(t){var n=t;do{if((n.flags&32768)!==0){T0(n,ja);return}t=n.return;var a=pM(n.alternate,n,_a);if(a!==null){xe=a;return}if(n=n.sibling,n!==null){xe=n;return}xe=n=t}while(n!==null);tn===0&&(tn=5)}function T0(t,n){do{var a=mM(t.alternate,t);if(a!==null){a.flags&=32767,xe=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){xe=t;return}xe=t=a}while(t!==null);tn=6,xe=null}function b0(t,n,a,r,l,c,m,E,P,W,rt,gt){t.cancelPendingCommit=null;do Hu();while(Je!==0);if((Ne&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===ke&&(xe=ke=null,Me=0),Is=n,Ni=t,Ki=a,Gh=l,p0=r,TM(t,n,a,m,E,P,gt)}}function TM(t,n,a,r,l,c,m){var E=n.lanes|n.childLanes;if(Hh=E,E|=Tf,K(t,a,E,r,l,c),Rr=null,(a&335544064)===a?(Cr=JS(t),r=10262):(Cr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,DM(zt,function(){return jh(),null})):(t.callbackNode=null,t.callbackPriority=0),bu=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Rt.T,Rt.T=null,l=wt.p,wt.p=2,c=Ne,Ne|=4;try{gM(t,n,a)}finally{Ne=c,wt.p=l,Rt.T=r}}Je=1,bu?Ar=KM(m,t.containerInfo,Cr,kh,Yh,AM,qh,jh,bM):(kh(),Yh(),qh())}function bM(t){if(Je!==0){var n=Ni.onRecoverableError;n(t,{componentStack:null})}}function AM(){Je===3&&(Je=0,o0(Is,Ni),Je=4)}function kh(){if(Je===1){Je=0;var t=Ni,n=Is,a=Ki,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Rt.T,Rt.T=null;var l=wt.p;wt.p=2;var c=Ne;Ne|=4;try{Ko=Cu=!1,s0(n,t,a),a=sd;var m=ng(t.containerInfo),E=a.focusedElem,P=a.selectionRange;if(m!==E&&E&&E.ownerDocument&&eg(E.ownerDocument.documentElement,E)){if(P!==null&&yf(E)){var W=P.start,rt=P.end;if(rt===void 0&&(rt=W),"selectionStart"in E)E.selectionStart=W,E.selectionEnd=Math.min(rt,E.value.length);else{var gt=E.ownerDocument||document,Y=gt&&gt.defaultView||window;if(Y.getSelection){var et=Y.getSelection(),Ut=E.textContent.length,qt=Math.min(P.start,Ut),he=P.end===void 0?qt:Math.min(P.end,Ut);!et.extend&&qt>he&&(m=he,he=qt,qt=m);var j=tg(E,qt),G=tg(E,he);if(j&&G&&(et.rangeCount!==1||et.anchorNode!==j.node||et.anchorOffset!==j.offset||et.focusNode!==G.node||et.focusOffset!==G.offset)){var tt=gt.createRange();tt.setStart(j.node,j.offset),et.removeAllRanges(),qt>he?(et.addRange(tt),et.extend(G.node,G.offset)):(tt.setEnd(G.node,G.offset),et.addRange(tt))}}}}for(gt=[],et=E;et=et.parentNode;)et.nodeType===1&&gt.push({element:et,left:et.scrollLeft,top:et.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<gt.length;E++){var mt=gt[E];mt.element.scrollLeft=mt.left,mt.element.scrollTop=mt.top}}Fr=!!ad,sd=ad=null}finally{Ne=c,wt.p=l,Rt.T=r}}t.current=n,Je=2}}function Yh(){if(Je===2){Je=0;var t=Ni,n=Is,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Rt.T,Rt.T=null;var r=wt.p;wt.p=2;var l=Ne;Ne|=4;try{$_(t,n.alternate,n)}finally{Ne=l,wt.p=r,Rt.T=a}}Je=3}}function qh(){if(Je===4||Je===3){Je=0;var t=Ar;Ar=null,Te();var n=Ni,a=Is,r=Ki,l=p0,c=(r&335544064)===r?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?Je=5:(Je=0,Is=Ni=null,A0(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(Za=null),Bt(r),a=a.stateNode,je&&typeof je.onCommitFiberRoot=="function")try{je.onCommitFiberRoot(be,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=Rt.T,c=wt.p,wt.p=2,Rt.T=null;try{for(var m=n.onRecoverableError,E=0;E<l.length;E++){var P=l[E];m(P.value,{componentStack:P.stack})}}finally{Rt.T=a,wt.p=c}}if(l=Rr,m=Cr,Cr=null,l!==null&&(Rr=null,m===null&&(m=[]),t!==null))for(P=0;P<l.length;P++)a=(0,l[P])(m),a!==void 0&&t.finished.finally(a);(Ki&3)!==0&&Hu(),Qi(n),c=n.pendingLanes,(r&261930)!==0&&(c&42)!==0?n===zu?tl++:(tl=0,zu=n):(tl=0,zu=null),el(0)}}function A0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Po(n)))}function Hu(){return Ar!==null&&(Ar.skipTransition(),Ar=null),kh(),Yh(),qh(),jh()}function jh(){if(Je!==5)return!1;var t=Ni,n=Hh;Hh=0;var a=Bt(Ki),r=Rt.T,l=wt.p;try{wt.p=32>a?32:a,Rt.T=null,a=Gh,Gh=null;var c=Ni,m=Ki;if(Je=0,Is=Ni=null,Ki=0,(Ne&6)!==0)throw Error(s(331));var E=Ne;if(Ne|=4,f0(c.current),l0(c,c.current,m,a),Ne=E,el(0,!1),je&&typeof je.onPostCommitFiberRoot=="function")try{je.onPostCommitFiberRoot(be,c)}catch{}return!0}finally{wt.p=l,Rt.T=r,A0(t,n)}}function R0(t,n,a){n=yi(a,n),n=ch(t.stateNode,n,2),t=Ga(t,n,2),t!==null&&(C(t,2),Qi(t))}function ze(t,n,a){if(t.tag===3)R0(t,t,a);else for(;n!==null;){if(n.tag===3){R0(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Za===null||!Za.has(r))){t=yi(a,t),a=E_(2),r=Ga(n,a,2),r!==null&&(T_(a,r,n,t),C(r,2),Qi(r));break}}n=n.return}}function Wh(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new yM;var l=new Set;r.set(n,l)}else l=r.get(n),l===void 0&&(l=new Set,r.set(n,l));l.has(a)||(Bh=!0,l.add(a),t=RM.bind(null,t,n,a),n.then(t,t))}function RM(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,ke===t&&(Me&a)===a&&((tn===4||tn===3&&(Me&62914560)===Me&&300>V()-Lu)&&(Ne&2)===0?Dr(t,0):Nu|=a,br===Me&&(br=0)),Qi(t)}function C0(t,n){n===0&&(n=Ll()),t=Ss(t,n),t!==null&&(C(t,n),Qi(t))}function CM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),C0(t,a)}function wM(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),C0(t,a)}function DM(t,n){return Pt(t,n)}var Nr=null,Lr=null,Zh=!1,Gu=!1,Kh=!1,Qa=0;function Qi(t){t!==Lr&&t.next===null&&(Lr===null?Nr=Lr=t:Lr=Lr.next=t),Gu=!0,Zh||(Zh=!0,NM())}function el(t,n){if(!Kh&&Gu){Kh=!0;do for(var a=!1,r=Nr;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var c=0;else{var m=r.suspendedLanes,E=r.pingedLanes;c=(1<<31-Cn(42|t)+1)-1,c&=l&~(m&~E),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,N0(r,c))}else c=Me,c=aa(r,r===ke?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||Da(r,c)||(a=!0,N0(r,c));r=r.next}while(a);Kh=!1}}function UM(){w0()}function w0(){Gu=Zh=!1;var t=0;Qa!==0&&XM()&&(t=Qa);for(var n=V(),a=null,r=Nr;r!==null;){var l=r.next,c=D0(r,n);c===0?(r.next=null,a===null?Nr=l:a.next=l,l===null&&(Lr=a)):(a=r,(t!==0||(c&3)!==0)&&(Gu=!0)),r=l}Je!==0&&Je!==5||el(t),Qa!==0&&(Qa=0)}function D0(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var m=31-Cn(c),E=1<<m,P=l[m];P===-1?((E&a)===0||(E&r)!==0)&&(l[m]=tf(E,n)):P<=n&&(t.expiredLanes|=E),c&=~E}if(n=ke,a=Me,a=aa(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Pe===2||Pe===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&ie(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Da(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&ie(r),Bt(a)){case 2:case 8:a=yt;break;case 32:a=zt;break;case 268435456:a=ue;break;default:a=zt}return r=U0.bind(null,t),a=Pt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&ie(r),t.callbackPriority=2,t.callbackNode=null,2}function U0(t,n){if(Je!==0&&Je!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Hu()&&t.callbackNode!==a)return null;var r=Me;return r=aa(t,t===ke?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(g0(t,r,n),D0(t,V()),t.callbackNode!=null&&t.callbackNode===a?U0.bind(null,t):null)}function N0(t,n){if(Hu())return null;g0(t,n,!0)}function NM(){YM(function(){(Ne&6)!==0?Pt(ut,UM):w0()})}function Qh(){if(Qa===0){var t=Rs;t===0&&(t=_s,_s<<=1,(_s&261888)===0&&(_s=256)),Qa=t}return Qa}function L0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Il(t)}function LM(t,n,a,r,l){if(n==="submit"&&a&&a.stateNode===l){var c=L0((l[Ft]||null).action),m=r.submitter;m&&(n=(n=m[Ft]||null)?L0(n.formAction):m.getAttribute("formAction"),n!==null&&(c=n,m=null));var E=new Gl("action","action",null,r,l);t.push({event:E,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Qa!==0){var P=new FormData(l,m);sh(a,{pending:!0,data:P,method:l.method,action:c},null,P)}}else typeof c=="function"&&(E.preventDefault(),P=new FormData(l,m),sh(a,{pending:!0,data:P,method:l.method,action:c},c,P))},currentTarget:l}]})}}for(var Jh=0;Jh<Ef.length;Jh++){var $h=Ef[Jh],OM=$h.toLowerCase(),PM=$h[0].toUpperCase()+$h.slice(1);Ci(OM,"on"+PM)}Ci(sg,"onAnimationEnd"),Ci(rg,"onAnimationIteration"),Ci(og,"onAnimationStart"),Ci("dblclick","onDoubleClick"),Ci("focusin","onFocus"),Ci("focusout","onBlur"),Ci(kS,"onTransitionRun"),Ci(YS,"onTransitionStart"),Ci(qS,"onTransitionCancel"),Ci(lg,"onTransitionEnd"),Pn("onMouseEnter",["mouseout","mouseover"]),Pn("onMouseLeave",["mouseout","mouseover"]),Pn("onPointerEnter",["pointerout","pointerover"]),Pn("onPointerLeave",["pointerout","pointerover"]),Dn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Dn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Dn("onBeforeInput",["compositionend","keypress","textInput","paste"]),Dn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Dn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Dn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var nl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),zM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(nl));function O0(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],l=r.event;r=r.listeners;t:{var c=void 0;if(n)for(var m=r.length-1;0<=m;m--){var E=r[m],P=E.instance,W=E.currentTarget;if(E=E.listener,P!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=W;try{c(l)}catch(rt){kl(rt)}l.currentTarget=null,c=P}else for(m=0;m<r.length;m++){if(E=r[m],P=E.instance,W=E.currentTarget,E=E.listener,P!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=W;try{c(l)}catch(rt){kl(rt)}l.currentTarget=null,c=P}}}}function Se(t,n){var a=n[Oe];a===void 0&&(a=n[Oe]=new Set);var r=t+"__bubble";a.has(r)||(P0(n,t,2,!1),a.add(r))}function td(t,n,a){var r=0;n&&(r|=4),P0(a,t,r,n)}var Vu="_reactListening"+Math.random().toString(36).slice(2);function ed(t){if(!t[Vu]){t[Vu]=!0,Ua.forEach(function(a){a!=="selectionchange"&&(zM.has(a)||td(a,!1,t),td(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Vu]||(n[Vu]=!0,td("selectionchange",!1,n))}}function P0(t,n,a,r){switch(Tv(n)){case 2:var l=CE;break;case 8:l=wE;break;default:l=Sd}a=l.bind(null,n,a,t),l=void 0,!uf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(n,a,{capture:!0,passive:l}):t.addEventListener(n,a,!0):l!==void 0?t.addEventListener(n,a,{passive:l}):t.addEventListener(n,a,!1)}function nd(t,n,a,r,l){var c=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var m=r.tag;if(m===3||m===4){var E=r.stateNode.containerInfo;if(E===l)break;if(m===4)for(m=r.return;m!==null;){var P=m.tag;if((P===3||P===4)&&m.stateNode.containerInfo===l)return;m=m.return}for(;E!==null;){if(m=cn(E),m===null)return;if(P=m.tag,P===5||P===6||P===26||P===27){r=c=m;continue t}E=E.parentNode}}r=r.return}Pm(function(){var W=c,rt=of(a),gt=[];t:{var Y=ug.get(t);if(Y!==void 0){var et=Gl,Ut=t;switch(t){case"keypress":if(Fl(a)===0)break t;case"keydown":case"keyup":et=xS;break;case"focusin":Ut="focus",et=df;break;case"focusout":Ut="blur",et=df;break;case"beforeblur":case"afterblur":et=df;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":et=Bm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":et=lS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":et=bS;break;case sg:case rg:case og:et=fS;break;case lg:et=RS;break;case"scroll":case"scrollend":et=rS;break;case"wheel":et=wS;break;case"copy":case"cut":case"paste":et=dS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":et=Hm;break;case"submit":et=ES;break;case"toggle":case"beforetoggle":et=US}var qt=(n&4)!==0,he=!qt&&(t==="scroll"||t==="scrollend"),j=qt?Y!==null?Y+"Capture":null:Y;qt=[];for(var G=W,tt;G!==null;){var mt=G;if(tt=mt.stateNode,mt=mt.tag,mt!==5&&mt!==26&&mt!==27||tt===null||j===null||(mt=To(G,j),mt!=null&&qt.push(il(G,mt,tt))),he)break;G=G.return}0<qt.length&&(Y=new et(Y,Ut,null,a,rt),gt.push({event:Y,listeners:qt}))}}if((n&7)===0){t:{if(et=t==="mouseover"||t==="pointerover",Y=t==="mouseout"||t==="pointerout",et&&a!==rf&&(Ut=a.relatedTarget||a.fromElement)&&(cn(Ut)||Ut[ge]))break t;(Y||et)&&(Ut=rt.window===rt?rt:(et=rt.ownerDocument)?et.defaultView||et.parentWindow:window,Y?(et=a.relatedTarget||a.toElement,Y=W,et=et?cn(et):null,et!==null&&(he=f(et),qt=et.tag,et!==he||qt!==5&&qt!==27&&qt!==6)&&(et=null)):(Y=null,et=W),Y!==et&&(qt=Bm,mt="onMouseLeave",j="onMouseEnter",G="mouse",(t==="pointerout"||t==="pointerover")&&(qt=Hm,mt="onPointerLeave",j="onPointerEnter",G="pointer"),he=Y==null?Ut:fn(Y),tt=et==null?Ut:fn(et),Ut=new qt(mt,G+"leave",Y,a,rt),Ut.target=he,Ut.relatedTarget=tt,mt=null,cn(rt)===W&&(qt=new qt(j,G+"enter",et,a,rt),qt.target=tt,qt.relatedTarget=he,mt=qt),he=mt,qt=Y&&et?O(Y,et,IM):null,Y!==null&&z0(gt,Ut,Y,qt,!1),et!==null&&he!==null&&z0(gt,he,et,qt,!0)))}t:{if(Y=W?fn(W):window,et=Y.nodeName&&Y.nodeName.toLowerCase(),et==="select"||et==="input"&&Y.type==="file")var Yt=Wm;else if(qm(Y))if(Zm)Yt=GS;else{Yt=FS;var Ee=BS}else et=Y.nodeName,!et||et.toLowerCase()!=="input"||Y.type!=="checkbox"&&Y.type!=="radio"?W&&sf(W.elementType)&&(Yt=Wm):Yt=HS;if(Yt&&(Yt=Yt(t,W))){jm(gt,Yt,a,rt);break t}Ee&&Ee(t,Y,W)}switch(Ee=W?fn(W):window,t){case"focusin":(qm(Ee)||Ee.contentEditable==="true")&&(or=Ee,xf=W,No=null);break;case"focusout":No=xf=or=null;break;case"mousedown":Sf=!0;break;case"contextmenu":case"mouseup":case"dragend":Sf=!1,ig(gt,a,rt);break;case"selectionchange":if(XS)break;case"keydown":case"keyup":ig(gt,a,rt)}var Jt;if(mf)t:{switch(t){case"compositionstart":var re="onCompositionStart";break t;case"compositionend":re="onCompositionEnd";break t;case"compositionupdate":re="onCompositionUpdate";break t}re=void 0}else rr?km(t,a)&&(re="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(re="onCompositionStart");re&&(Gm&&a.locale!=="ko"&&(rr||re!=="onCompositionStart"?re==="onCompositionEnd"&&rr&&(Jt=zm()):(Na=rt,cf="value"in Na?Na.value:Na.textContent,rr=!0)),Ee=Xu(W,re),0<Ee.length&&(re=new Fm(re,t,null,a,rt),gt.push({event:re,listeners:Ee}),Jt?re.data=Jt:(Jt=Ym(a),Jt!==null&&(re.data=Jt)))),(Jt=LS?OS(t,a):PS(t,a))&&(re=Xu(W,"onBeforeInput"),0<re.length&&(Ee=new Fm("onBeforeInput","beforeinput",null,a,rt),gt.push({event:Ee,listeners:re}),Ee.data=Jt)),LM(gt,t,W,a,rt)}O0(gt,n)})}function il(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Xu(t,n){for(var a=n+"Capture",r=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=To(t,a),l!=null&&r.unshift(il(t,l,c)),l=To(t,n),l!=null&&r.push(il(t,l,c))),t.tag===3)return r;t=t.return}return[]}function IM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function z0(t,n,a,r,l){for(var c=n._reactName,m=[];a!==null&&a!==r;){var E=a,P=E.alternate,W=E.stateNode;if(E=E.tag,P!==null&&P===r)break;E!==5&&E!==26&&E!==27||W===null||(P=W,l?(W=To(a,c),W!=null&&m.unshift(il(a,W,P))):l||(W=To(a,c),W!=null&&m.push(il(a,W,P)))),a=a.return}m.length!==0&&t.push({event:n,listeners:m})}var BM=/\r\n?/g,FM=/\u0000|\uFFFD/g;function I0(t){return(typeof t=="string"?t:""+t).replace(BM,`
`).replace(FM,"")}function B0(t,n){return n=I0(n),I0(t)===n}function Ie(t,n,a,r,l,c){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||ir(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&ir(t,""+r);else return;break;case"className":zl(t,"class",r);break;case"tabIndex":zl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":zl(t,a,r);break;case"style":Lm(t,r,c);return;case"data":if(n!=="object"){zl(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Il(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&Ie(t,n,"name",l.name,l,null),Ie(t,n,"formEncType",l.formEncType,l,null),Ie(t,n,"formMethod",l.formMethod,l,null),Ie(t,n,"formTarget",l.formTarget,l,null)):(Ie(t,n,"encType",l.encType,l,null),Ie(t,n,"method",l.method,l,null),Ie(t,n,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Il(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Gi);return;case"onScroll":r!=null&&Se("scroll",t);return;case"onScrollEnd":r!=null&&Se("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Il(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Se("beforetoggle",t),Se("toggle",t),Pl(t,"popover",r);break;case"xlinkActuate":sa(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":sa(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":sa(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":sa(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":sa(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":sa(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":sa(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":sa(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":sa(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Pl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=aS.get(a)||a,Pl(t,a,r);else return}Ue=!0}function id(t,n,a,r,l,c){switch(a){case"style":Lm(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")ir(t,r);else if(typeof r=="number"||typeof r=="bigint")ir(t,""+r);else return;break;case"onScroll":r!=null&&Se("scroll",t);return;case"onScrollEnd":r!=null&&Se("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Gi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!On.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),c=a.slice(2,l?a.length-7:void 0),n=t[Ft]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,l),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,r,l);break t}Ue=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Pl(t,a,r)}return}Ue=!0}function An(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Se("error",t),Se("load",t);var r=!1,l=!1,c;for(c in a)if(a.hasOwnProperty(c)){var m=a[c];if(m!=null)switch(c){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ie(t,n,c,m,a,null)}}l&&Ie(t,n,"srcSet",a.srcSet,a,null),r&&Ie(t,n,"src",a.src,a,null);return;case"input":Se("invalid",t);var E=c=m=l=null,P=null,W=null;for(r in a)if(a.hasOwnProperty(r)){var rt=a[r];if(rt!=null)switch(r){case"name":l=rt;break;case"type":m=rt;break;case"checked":P=rt;break;case"defaultChecked":W=rt;break;case"value":c=rt;break;case"defaultValue":E=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(s(137,n));break;default:Ie(t,n,r,rt,a,null)}}wm(t,c,E,P,W,m,l,!1);return;case"select":Se("invalid",t),r=m=c=null;for(l in a)if(a.hasOwnProperty(l)&&(E=a[l],E!=null))switch(l){case"value":c=E;break;case"defaultValue":m=E;break;case"multiple":r=E;default:Ie(t,n,l,E,a,null)}n=c,a=m,t.multiple=!!r,n!=null?nr(t,!!r,n,!1):a!=null&&nr(t,!!r,a,!0);return;case"textarea":Se("invalid",t),c=l=r=null;for(m in a)if(a.hasOwnProperty(m)&&(E=a[m],E!=null))switch(m){case"value":r=E;break;case"defaultValue":l=E;break;case"children":c=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(s(91));break;default:Ie(t,n,m,E,a,null)}Um(t,r,l,c);return;case"option":for(P in a)if(a.hasOwnProperty(P)&&(r=a[P],r!=null))switch(P){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Ie(t,n,P,r,a,null)}return;case"dialog":Se("beforetoggle",t),Se("toggle",t),Se("cancel",t),Se("close",t);break;case"iframe":case"object":Se("load",t);break;case"video":case"audio":for(r=0;r<nl.length;r++)Se(nl[r],t);break;case"image":Se("error",t),Se("load",t);break;case"details":Se("toggle",t);break;case"embed":case"source":case"link":Se("error",t),Se("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(W in a)if(a.hasOwnProperty(W)&&(r=a[W],r!=null))switch(W){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ie(t,n,W,r,a,null)}return;default:if(sf(n)){for(rt in a)a.hasOwnProperty(rt)&&(r=a[rt],r!==void 0&&id(t,n,rt,r,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(r=a[E],r!=null&&Ie(t,n,E,r,a,null))}var HM={};function GM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,m=null,E=null,P=null,W=null,rt=null;for(et in a){var gt=a[et];if(a.hasOwnProperty(et)&&gt!=null)switch(et){case"checked":break;case"value":break;case"defaultValue":P=gt;default:r.hasOwnProperty(et)||Ie(t,n,et,null,r,gt)}}for(var Y in r){var et=r[Y];if(gt=a[Y],r.hasOwnProperty(Y)&&(et!=null||gt!=null))switch(Y){case"type":et!==gt&&(Ue=!0),c=et;break;case"name":et!==gt&&(Ue=!0),l=et;break;case"checked":et!==gt&&(Ue=!0),W=et;break;case"defaultChecked":et!==gt&&(Ue=!0),rt=et;break;case"value":et!==gt&&(Ue=!0),m=et;break;case"defaultValue":et!==gt&&(Ue=!0),E=et;break;case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(s(137,n));break;default:et!==gt&&Ie(t,n,Y,et,r,gt)}}nf(t,m,E,P,W,rt,c,l);return;case"select":et=m=E=Y=null;for(c in a)if(P=a[c],a.hasOwnProperty(c)&&P!=null)switch(c){case"value":break;case"multiple":et=P;default:r.hasOwnProperty(c)||Ie(t,n,c,null,r,P)}for(l in r)if(c=r[l],P=a[l],r.hasOwnProperty(l)&&(c!=null||P!=null))switch(l){case"value":c!==P&&(Ue=!0),Y=c;break;case"defaultValue":c!==P&&(Ue=!0),E=c;break;case"multiple":c!==P&&(Ue=!0),m=c;default:c!==P&&Ie(t,n,l,c,r,P)}n=E,a=m,r=et,Y!=null?nr(t,!!a,Y,!1):!!r!=!!a&&(n!=null?nr(t,!!a,n,!0):nr(t,!!a,a?[]:"",!1));return;case"textarea":et=Y=null;for(E in a)if(l=a[E],a.hasOwnProperty(E)&&l!=null&&!r.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Ie(t,n,E,null,r,l)}for(m in r)if(l=r[m],c=a[m],r.hasOwnProperty(m)&&(l!=null||c!=null))switch(m){case"value":l!==c&&(Ue=!0),Y=l;break;case"defaultValue":l!==c&&(Ue=!0),et=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==c&&Ie(t,n,m,l,r,c)}Dm(t,Y,et);return;case"option":for(var Ut in a)if(Y=a[Ut],a.hasOwnProperty(Ut)&&Y!=null&&!r.hasOwnProperty(Ut))switch(Ut){case"selected":t.selected=!1;break;default:Ie(t,n,Ut,null,r,Y)}for(P in r)if(Y=r[P],et=a[P],r.hasOwnProperty(P)&&Y!==et&&(Y!=null||et!=null))switch(P){case"selected":Y!==et&&(Ue=!0),t.selected=Y&&typeof Y!="function"&&typeof Y!="symbol";break;default:Ie(t,n,P,Y,r,et)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var qt in a)Y=a[qt],a.hasOwnProperty(qt)&&Y!=null&&!r.hasOwnProperty(qt)&&Ie(t,n,qt,null,r,Y);for(W in r)if(Y=r[W],et=a[W],r.hasOwnProperty(W)&&Y!==et&&(Y!=null||et!=null))switch(W){case"children":case"dangerouslySetInnerHTML":if(Y!=null)throw Error(s(137,n));break;default:Ie(t,n,W,Y,r,et)}return;default:if(sf(n)){for(var he in a)Y=a[he],a.hasOwnProperty(he)&&Y!==void 0&&!r.hasOwnProperty(he)&&id(t,n,he,void 0,r,Y);for(rt in r)Y=r[rt],et=a[rt],!r.hasOwnProperty(rt)||Y===et||Y===void 0&&et===void 0||id(t,n,rt,Y,r,et);return}}for(var j in a)Y=a[j],a.hasOwnProperty(j)&&Y!=null&&!r.hasOwnProperty(j)&&Ie(t,n,j,null,r,Y);for(gt in r)Y=r[gt],et=a[gt],!r.hasOwnProperty(gt)||Y===et||Y==null&&et==null||Ie(t,n,gt,Y,r,et)}function F0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function VM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var l=a[r],c=l.transferSize,m=l.initiatorType,E=l.duration;if(c&&E&&F0(m)){for(m=0,E=l.responseEnd,r+=1;r<a.length;r++){var P=a[r],W=P.startTime;if(W>E)break;var rt=P.transferSize,gt=P.initiatorType;rt&&F0(gt)&&(P=P.responseEnd,m+=rt*(P<E?1:(E-W)/(P-W)))}if(--r,n+=8*(c+m)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var ad=null,sd=null;function al(t){return t.nodeType===9?t:t.ownerDocument}function H0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function G0(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function V0(t,n,a,r){return a=al(a).createElement(t),a[Qt]=r,a[Ft]=n,An(a,t,n),ce(a),a}function rd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var od=null;function XM(){var t=window.event;return t&&t.type==="popstate"?t===od?!1:(od=t,!0):(od=null,!1)}var ld=typeof setTimeout=="function"?setTimeout:void 0,kM=typeof clearTimeout=="function"?clearTimeout:void 0,X0=typeof Promise=="function"?Promise:void 0,k0=typeof requestAnimationFrame=="function"?requestAnimationFrame:ld,YM=typeof queueMicrotask=="function"?queueMicrotask:typeof X0<"u"?function(t){return X0.resolve(null).then(t).catch(qM)}:ld;function qM(t){setTimeout(function(){throw t})}function Ja(t){return t==="head"}function Y0(t,n){var a=n,r=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(l),Hr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")gd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,gd(a);for(var c=a.firstChild;c;){var m=c.nextSibling,E=c.nodeName;c[jt]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=m}}else a==="body"&&gd(t.ownerDocument.body);a=l}while(a);Hr(n)}function q0(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function j0(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var l=r=0;l<n.length;l++){var c=n[l];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function W0(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function jM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function ud(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return jM(n,a,t)}function WM(t){return t.documentElement.clientHeight}function ZM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function KM(t,n,a,r,l,c,m,E,P){var W=n.nodeType===9?n:n.ownerDocument;try{var rt=W.startViewTransition({update:function(){var Y=W.defaultView,et=Y.navigation&&Y.navigation.transition,Ut=W.fonts.status;r();var qt=[];if(Ut==="loaded"&&(WM(W),W.fonts.status==="loading"&&qt.push(W.fonts.ready)),Ut=qt.length,t!==null)for(var he=t.suspenseyImages,j=0,G=0;G<he.length;G++){var tt=he[G];if(!tt.complete){var mt=tt.getBoundingClientRect();if(0<mt.bottom&&0<mt.right&&mt.top<Y.innerHeight&&mt.left<Y.innerWidth){if(j+=mv(tt),j>qu){qt.length=Ut;break}tt=new Promise(ZM.bind(tt)),qt.push(tt)}}}if(0<qt.length)return Y=Promise.race([Promise.all(qt),new Promise(function(Yt){return setTimeout(Yt,500)})]).then(l,l),(et?Promise.allSettled([et.finished,Y]):Y).then(c,c);if(l(),et)return et.finished.then(c,c);c()},types:a});W.__reactViewTransition=rt;var gt=[];return rt.ready.then(function(){for(var Y=W.documentElement.getAnimations({subtree:!0}),et=0;et<Y.length;et++){var Ut=Y[et],qt=Ut.effect,he=qt.pseudoElement;if(he!=null&&he.startsWith("::view-transition")){gt.push(Ut),Ut=qt.getKeyframes();for(var j=he=void 0,G=!0,tt=0;tt<Ut.length;tt++){var mt=Ut[tt],Yt=mt.width;if(he===void 0)he=Yt;else if(he!==Yt){G=!1;break}if(Yt=mt.height,j===void 0)j=Yt;else if(j!==Yt){G=!1;break}delete mt.width,delete mt.height,mt.transform==="none"&&delete mt.transform}G&&he!==void 0&&j!==void 0&&(qt.setKeyframes(Ut),G=getComputedStyle(qt.target,qt.pseudoElement),G.width!==he||G.height!==j)&&(G=Ut[0],G.width=he,G.height=j,G=Ut[Ut.length-1],G.width=he,G.height=j,qt.setKeyframes(Ut))}}m()},function(Y){W.__reactViewTransition===rt&&(W.__reactViewTransition=null);try{if(typeof Y=="object"&&Y!==null)switch(Y.name){case"InvalidStateError":(Y.message==="View transition was skipped because document visibility state is hidden."||Y.message==="Skipping view transition because document visibility state has become hidden."||Y.message==="Skipping view transition because viewport size changed."||Y.message==="Transition was aborted because of invalid state")&&(Y=null)}Y!==null&&P(Y)}finally{r(),l(),m()}}),rt.finished.finally(function(){for(var Y=0;Y<gt.length;Y++)gt[Y].cancel();W.__reactViewTransition===rt&&(W.__reactViewTransition=null),E()}),rt}catch{return r(),l(),m(),null}}function Bs(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Bs.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:N({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Bs.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],l=0;l<a.length;l++){var c=a[l].effect;c!==null&&c.target===t&&c.pseudoElement===n&&r.push(a[l])}return r},Bs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Z0(t){return{name:t,group:new Bs("group",t),imagePair:new Bs("image-pair",t),old:new Bs("old",t),new:new Bs("new",t)}}function ui(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ui.prototype.addEventListener=function(t,n,a){var r=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(Q0(c,t,n,a)===-1){var m=this,E=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(E=function(P){m.removeEventListener(t,n,a),typeof n=="function"?n.call(this,P):n.handleEvent(P)}),r!==null&&(l=m.removeEventListener.bind(m,t,n,a),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=Or(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:E,cleanup:l}),g(this._fragmentFiber.child,!1,QM,t,E,r)}this._eventListeners=c}};function QM(t,n,a,r){return S(t).addEventListener(n,a,r),!1}ui.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=Q0(r,t,n,a),n!==-1)){var l=r[n];a=l.attachedListener;var c=l.cleanup;l=Or(l.optionsOrUseCapture),g(this._fragmentFiber.child,!1,JM,t,a,l),r.splice(n,1),c!==null&&c()}};function JM(t,n,a,r){return S(t).removeEventListener(n,a,r),!1}function Or(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function K0(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Q0(t,n,a,r){if(t.length===0)return-1;r=K0(r);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===n&&c.listener===a&&K0(c.optionsOrUseCapture)===r)return l}return-1}ui.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var c=a[l];r.addEventListener(c.type,c.attachedListener,Or(c.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(l=0;l<a.length;l++)c=a[l],r.removeEventListener(c.type,c.attachedListener,Or(c.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},ui.prototype.focus=function(t){g(this._fragmentFiber.child,!0,J0,t,void 0,void 0)};function J0(t,n){return t.tag===6?!1:(t=S(t),cE(t,n))}ui.prototype.focusLast=function(t){var n=[];g(this._fragmentFiber.child,!0,cd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!J0(n[a],t);a--);};function cd(t,n){return n.push(t),!1}ui.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=S(t),t=al(t).activeElement,t!==null&&g(this._fragmentFiber.child,!1,$M,t,void 0,void 0))};function $M(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ui.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),g(this._fragmentFiber.child,!1,tE,t,void 0,void 0)};function tE(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}ui.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),g(this._fragmentFiber.child,!1,eE,t,void 0,void 0);for(var a=n=0;a<Li.length;a++){var r=Li[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Li[n++]=r}Li.length=n}};function eE(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var Li=[],fd=!1;function nE(t,n,a){Li.push({fragmentInstance:t,observer:n,instance:a}),fd||(fd=!0,fE(function(){fd=!1;var r=Li;Li=[];for(var l=0;l<r.length;l++){var c=r[l];c.observer.unobserve(c.instance)}}))}ui.prototype.getClientRects=function(){var t=[];return g(this._fragmentFiber.child,!1,iE,t,void 0,void 0),t};function iE(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}ui.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},ui.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,cd,a,void 0,void 0);var r=S(n);if(a.length===0){if(a=r,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var l=r=a.compareDocumentPosition(t);return a===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=S(a).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),l=S(a[a.length-1]);var c=M(this._fragmentFiber)?n.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var m=n.compareDocumentPosition(t),E=l.compareDocumentPosition(t),P=m&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=r&&c&&m&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||c&&l===t||P||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:m,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||aE(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function aE(t,n,a,r,l){var c=cn(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=n,n=x(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=O(a,c,z),n===null?n=!1:(g(n,!0,I,c,a),c=y,y=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===r)&&(n=O(r,c,z),n===null?n=!1:(g(n,!0,U,c,r),c=y,B=y=null,n=c!==null)),n):!1}function $0(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ui.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,cd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=T(this._fragmentFiber);if(r=a?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=S(r),$0(t,a);return}if(r=S(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var l=n[r];l.tag===6?(l=S(l),$0(l,a)):S(l).scrollIntoView(t),r+=a?-1:1}};function sE(t,n){return t=S(t),tv(t,n),!1}function tv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function ev(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var l=a[r];t.addEventListener(l.type,l.attachedListener,Or(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var m=0,E=0;E<Li.length;E++){var P=Li[E];(P.fragmentInstance!==n||P.observer!==c||P.instance!==t)&&(Li[m++]=P)}Li.length=m,c.observe(t)}),tv(t,n))}function rE(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var l=a[r];t.removeEventListener(l.type,l.attachedListener,Or(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?nE(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function hd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":hd(a),Ae(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function oE(t,n,a,r){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[jt])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Ti(t.nextSibling),t===null)break}return null}function lE(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ti(t.nextSibling),t===null))return null;return t}function nv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ti(t.nextSibling),t===null))return null;return t}function dd(t){return t.data==="$?"||t.data==="$~"}function pd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function uE(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Ti(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var md=null;function iv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Ti(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function av(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function cE(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function fE(t){k0(function(){k0(function(n){return t(n)})})}function sv(t,n,a){switch(n=al(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function rv(t,n,a){for(var r in a){var l=a[r];a.hasOwnProperty(r)&&l!=null&&Ie(t,n,r,null,HM,l)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Gi&&(t.onclick=null),Ae(t)}function gd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ae(t)}var bi=new Map,ov=new Set;function sl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var va=wt.d;wt.d={f:hE,r:dE,D:pE,C:mE,L:gE,m:_E,X:yE,S:vE,M:xE};function hE(){var t=va.f(),n=Iu();return t||n}function dE(t){var n=ti(t);n!==null&&n.tag===5&&n.type==="form"?u_(n):va.r(t)}var Pr=typeof document>"u"?null:document;function lv(t,n,a){var r=Pr;if(r&&typeof n=="string"&&n){var l=_i(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),ov.has(l)||(ov.add(l),t={rel:t,crossOrigin:a,href:n},r.querySelector(l)===null&&(n=r.createElement("link"),An(n,"link",t),ce(n),r.head.appendChild(n)))}}function pE(t){va.D(t),lv("dns-prefetch",t,null)}function mE(t,n){va.C(t,n),lv("preconnect",t,n)}function gE(t,n,a){va.L(t,n,a);var r=Pr;if(r&&t&&n){var l='link[rel="preload"][as="'+_i(n)+'"]';n==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+_i(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+_i(a.imageSizes)+'"]')):l+='[href="'+_i(t)+'"]';var c=l;switch(n){case"style":c=zr(t);break;case"script":c=Ir(t)}if(!(bi.has(c)||(t=N({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),bi.set(c,t),r.querySelector(l)!==null||n==="style"&&r.querySelector(rl(c))||n==="script"&&r.querySelector(ol(c))))){var m=r.createElement("link");An(m,"link",t),n==="style"&&(m[kn]=!0,m.onload=m.onerror=function(){ei(m)}),ce(m),r.head.appendChild(m)}}}function _E(t,n){va.m(t,n);var a=Pr;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+_i(r)+'"][href="'+_i(t)+'"]',c=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Ir(t)}if(!bi.has(c)&&(t=N({rel:"modulepreload",href:t},n),bi.set(c,t),a.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(ol(c)))return}r=a.createElement("link"),An(r,"link",t),ce(r),a.head.appendChild(r)}}}function vE(t,n,a){va.S(t,n,a);var r=Pr;if(r&&t){var l=gi(r).hoistableStyles,c=zr(t);n=n||"default";var m=l.get(c);if(!m){var E={loading:0,preload:null};if(m=r.querySelector(rl(c)))E.loading=5;else{t=N({rel:"stylesheet",href:t,"data-precedence":n},a),(a=bi.get(c))&&_d(t,a);var P=m=r.createElement("link");ce(P),An(P,"link",t),P._p=new Promise(function(W,rt){P.onload=W,P.onerror=rt}),P.addEventListener("load",function(){E.loading|=1}),P.addEventListener("error",function(){E.loading|=2}),E.loading|=4,ku(m,n,r)}m={type:"stylesheet",instance:m,count:1,state:E},l.set(c,m)}}}function yE(t,n){va.X(t,n);var a=Pr;if(a&&t){var r=gi(a).hoistableScripts,l=Ir(t),c=r.get(l);c||(c=a.querySelector(ol(l)),c||(t=N({src:t,async:!0},n),(n=bi.get(l))&&vd(t,n),c=a.createElement("script"),ce(c),An(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function xE(t,n){va.M(t,n);var a=Pr;if(a&&t){var r=gi(a).hoistableScripts,l=Ir(t),c=r.get(l);c||(c=a.querySelector(ol(l)),c||(t=N({src:t,async:!0,type:"module"},n),(n=bi.get(l))&&vd(t,n),c=a.createElement("script"),ce(c),An(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function uv(t,n,a,r){var l=(l=L.current)?sl(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=zr(a.href),n=gi(l).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=zr(a.href);var c=gi(l).hoistableStyles,m=c.get(t);if(m||(l=l.ownerDocument||l,m={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,m),(c=l.querySelector(rl(t)))?c._p||(m.instance=c,m.state.loading=5):(c=bi.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},bi.set(t,c)),SE(l,t,c,m.state))),n&&r===null)throw Error(s(528,""));return m}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Ir(a),n=gi(l).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function zr(t){return'href="'+_i(t)+'"'}function rl(t){return'link[rel="stylesheet"]['+t+"]"}function cv(t){return N({},t,{"data-precedence":t.precedence,precedence:null})}function SE(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[kn]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[kn]=!0,n.onload=n.onerror=ei.bind(null,n),An(n,"link",a),ce(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Ir(t){return'[src="'+_i(t)+'"]'}function ol(t){return"script[async]"+t}function fv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+_i(a.href)+'"]');if(r)return n.instance=r,ce(r),r;var l=N({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),ce(r),An(r,"style",l),ku(r,a.precedence,t),n.instance=r;case"stylesheet":l=zr(a.href);var c=t.querySelector(rl(l));if(c)return n.state.loading|=4,n.instance=c,ce(c),c;r=cv(a),(l=bi.get(l))&&_d(r,l),c=(t.ownerDocument||t).createElement("link"),ce(c);var m=c;return m._p=new Promise(function(E,P){m.onload=E,m.onerror=P}),An(c,"link",r),n.state.loading|=4,ku(c,a.precedence,t),n.instance=c;case"script":return c=Ir(a.src),(l=t.querySelector(ol(c)))?(n.instance=l,ce(l),l):(r=a,(l=bi.get(c))&&(r=N({},a),vd(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),ce(l),An(l,"link",r),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,ku(r,a.precedence,t));return n.instance}function ku(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,c=l,m=0;m<r.length;m++){var E=r[m];if(E.dataset.precedence===n)c=E;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function _d(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function vd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Yu=null;function hv(t,n,a){if(Yu===null){var r=new Map,l=Yu=new Map;l.set(a,r)}else l=Yu,r=l.get(a),r||(r=new Map,l.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var c=a[l];if(!(c[jt]||c[Qt]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var m=c.getAttribute(n)||"";m=t+m;var E=r.get(m);E?E.push(c):r.set(m,[c])}}return r}function yd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function ME(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function dv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function pv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function mv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function gv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=mv(n),t.suspenseyImages.push(n)),t=bE.bind(t),n.decode().then(t,t))}function EE(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=zr(r.href),c=n.querySelector(rl(l));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=ll.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,ce(c);return}c=n.ownerDocument||n,r=cv(r),(l=bi.get(l))&&_d(r,l),c=c.createElement("link"),ce(c);var m=c;m._p=new Promise(function(E,P){m.onload=E,m.onerror=P}),An(c,"link",r),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=ll.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var qu=0;function TE(t,n){return t.stylesheets&&t.count===0&&Wu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&Wu(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&qu===0&&(qu=62500*VM());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Wu(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>qu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function _v(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Wu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function ll(){this.count--,_v(this)}function bE(){this.imgCount--,_v(this)}var ju=null;function Wu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,ju=new Map,n.forEach(AE,t),ju=null,ll.call(t))}function AE(t,n){if(!(n.state.loading&4)){var a=ju.get(t);if(a)var r=a.get(null);else{a=new Map,ju.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var m=l[c];(m.nodeName==="LINK"||m.getAttribute("media")!=="not all")&&(a.set(m.dataset.precedence,m),r=m)}r&&a.set(null,r)}l=n.instance,m=l.getAttribute("data-precedence"),c=a.get(m)||r,c===r&&a.set(null,l),a.set(m,l),this.count++,r=ll.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Br={$$typeof:ht,Provider:null,Consumer:null,_currentValue:Re,_currentValue2:Re,_threadCount:0};function RE(t,n,a,r,l,c,m,E,P){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Eo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Eo(0),this.hiddenUpdates=Eo(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=m,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=P,this.transitionTypes=null,this.incompleteTransitions=new Map}function vv(t,n,a,r,l,c,m,E,P,W,rt,gt){return t=new RE(t,n,a,m,P,W,rt,gt,E),n=1,c===!0&&(n|=24),c=Yn(3,null,null,n),t.current=c,c.stateNode=t,n=Of(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:r,isDehydrated:a,cache:n},Bf(c),t}function yv(t){return t?(t=cr,t):cr}function xv(t,n,a,r,l,c){l=yv(l),r.context===null?r.context=l:r.pendingContext=l,r=Ha(n),r.payload={element:a},c=c===void 0?null:c,c!==null&&(r.callback=c),a=Ga(t,r,n),a!==null&&(Zn(a,t,n),Fo(a,t,n))}function Sv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function xd(t,n){Sv(t,n),(t=t.alternate)&&Sv(t,n)}function Mv(t){if(t.tag===13||t.tag===31){var n=Ss(t,67108864);n!==null&&Zn(n,t,67108864),xd(t,67108864)}}function Ev(t){if(t.tag===13||t.tag===31){var n=li();n=At(n);var a=Ss(t,n);a!==null&&Zn(a,t,n),xd(t,n)}}var Fr=!0;function CE(t,n,a,r){var l=Rt.T;Rt.T=null;var c=wt.p;try{wt.p=2,Sd(t,n,a,r)}finally{wt.p=c,Rt.T=l}}function wE(t,n,a,r){var l=Rt.T;Rt.T=null;var c=wt.p;try{wt.p=8,Sd(t,n,a,r)}finally{wt.p=c,Rt.T=l}}function Sd(t,n,a,r){if(Fr){var l=Md(r);if(l===null)nd(t,n,r,Zu,a),bv(t,r);else if(UE(l,t,n,a,r))r.stopPropagation();else if(bv(t,r),n&4&&-1<DE.indexOf(t)){for(;l!==null;){var c=ti(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var m=Hi(c.pendingLanes);if(m!==0){var E=c;for(E.pendingLanes|=2,E.entangledLanes|=2;m;){var P=1<<31-Cn(m);E.entanglements[1]|=P,m&=~P}Qi(c),(Ne&6)===0&&(Ou=V()+500,el(0))}}break;case 31:case 13:E=Ss(c,2),E!==null&&Zn(E,c,2),Iu(),xd(c,2)}if(c=Md(r),c===null&&nd(t,n,r,Zu,a),c===l)break;l=c}l!==null&&r.stopPropagation()}else nd(t,n,r,null,a)}}function Md(t){return t=of(t),Ed(t)}var Zu=null;function Ed(t){if(Zu=null,t=cn(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Zu=t,null}function Tv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(bt()){case ut:return 2;case yt:return 8;case zt:case Ht:return 32;case ue:return 268435456;default:return 32}default:return 32}}var Td=!1,$a=null,ts=null,es=null,ul=new Map,cl=new Map,ns=[],DE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function bv(t,n){switch(t){case"focusin":case"focusout":$a=null;break;case"dragenter":case"dragleave":ts=null;break;case"mouseover":case"mouseout":es=null;break;case"pointerover":case"pointerout":ul.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":cl.delete(n.pointerId)}}function fl(t,n,a,r,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:c,targetContainers:[l]},n!==null&&(n=ti(n),n!==null&&Mv(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function UE(t,n,a,r,l){switch(n){case"focusin":return $a=fl($a,t,n,a,r,l),!0;case"dragenter":return ts=fl(ts,t,n,a,r,l),!0;case"mouseover":return es=fl(es,t,n,a,r,l),!0;case"pointerover":var c=l.pointerId;return ul.set(c,fl(ul.get(c)||null,t,n,a,r,l)),!0;case"gotpointercapture":return c=l.pointerId,cl.set(c,fl(cl.get(c)||null,t,n,a,r,l)),!0}return!1}function Av(t){var n=cn(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Zt(t.priority,function(){Ev(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Zt(t.priority,function(){Ev(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Ku(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Md(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);rf=r,a.target.dispatchEvent(r),rf=null}else return n=ti(a),n!==null&&Mv(n),t.blockedOn=a,!1;n.shift()}return!0}function Rv(t,n,a){Ku(t)&&a.delete(n)}function NE(){Td=!1,$a!==null&&Ku($a)&&($a=null),ts!==null&&Ku(ts)&&(ts=null),es!==null&&Ku(es)&&(es=null),ul.forEach(Rv),cl.forEach(Rv)}function Qu(t,n){t.blockedOn===n&&(t.blockedOn=null,Td||(Td=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,NE)))}var Ju=null;function Cv(t){Ju!==t&&(Ju=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Ju===t&&(Ju=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],l=t[n+2];if(typeof r!="function"){if(Ed(r||a)===null)continue;break}var c=ti(a);c!==null&&(t.splice(n,3),n-=3,sh(c,{pending:!0,data:l,method:a.method,action:r},r,l))}}))}function Hr(t){function n(P){return Qu(P,t)}$a!==null&&Qu($a,t),ts!==null&&Qu(ts,t),es!==null&&Qu(es,t),ul.forEach(n),cl.forEach(n);for(var a=0;a<ns.length;a++){var r=ns[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<ns.length&&(a=ns[0],a.blockedOn===null);)Av(a),a.blockedOn===null&&ns.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var l=a[r],c=a[r+1],m=l[Ft]||null;if(typeof c=="function")m||Cv(a);else if(m){var E=null;if(c&&c.hasAttribute("formAction")){if(l=c,m=c[Ft]||null)E=m.formAction;else if(Ed(l)!==null)continue}else E=m.action;typeof E=="function"?a[r+1]=E:(a.splice(r,3),r-=3),Cv(a)}}}function wv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(m){return l=m})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function bd(t){this._internalRoot=t}$u.prototype.render=bd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=li();xv(a,r,t,n,null,null)},$u.prototype.unmount=bd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;xv(t.current,2,null,t,null,null),Iu(),n[ge]=null}};function $u(t){this._internalRoot=t}$u.prototype.unstable_scheduleHydration=function(t){if(t){var n=Wt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<ns.length&&n!==0&&n<ns[a].priority;a++);ns.splice(a,0,t),a===0&&Av(t)}};var Dv=e.version;if(Dv!=="19.3.1")throw Error(s(527,Dv,"19.3.1"));wt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=_(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var LE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Rt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var tc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!tc.isDisabled&&tc.supportsFiber)try{be=tc.inject(LE),je=tc}catch{}}return dl.createRoot=function(t,n){if(!u(t))throw Error(s(299));var a=!1,r="",l=y_,c=x_,m=S_;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(m=n.onRecoverableError)),n=vv(t,1,!1,null,null,a,r,null,l,c,m,wv),t[ge]=n.current,ed(t),new bd(n)},dl.hydrateRoot=function(t,n,a){if(!u(t))throw Error(s(299));var r=!1,l="",c=y_,m=x_,E=S_,P=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(m=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.formState!==void 0&&(P=a.formState)),n=vv(t,1,!0,n,a??null,r,l,P,c,m,E,wv),n.context=yv(null),a=n.current,r=li(),r=At(r),l=Ha(r),l.callback=null,Ga(a,l,r),a=r,n.current.lanes=a,C(n,a),Qi(n),t[ge]=n.current,ed(t),new $u(n)},dl.version="19.3.1",dl}var Hv;function XE(){if(Hv)return Cd.exports;Hv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Cd.exports=VE(),Cd.exports}var kE=XE();function jc(){return Date.now().toString(36)+Math.random().toString(36).slice(2,8)}function um(o,e,i){return`${o}|${e}|${i}`}function Oc(o,e){return o.name||`X${e+1}`}function Pc(o,e){return o.name||`Y${e+1}`}function Ys(o,e){return o.name||`Z${e+1}`}function Nd(o,e,i){return Object.keys(o.cells).some(s=>s.split("|")[e]===i)}function cm(o,e,i){return Object.fromEntries(Object.entries(o).filter(([s])=>s.split("|")[e]!==i))}function cx(o){return{...o,rows:[...o.rows,{id:jc()}]}}function fx(o){return{...o,columns:[...o.columns,{id:jc(),name:""}]}}function Tl(o){return{...o,layers:[...o.layers,{id:jc(),name:""}]}}function YE(o,e){return{...o,rows:o.rows.filter(i=>i.id!==e),cells:cm(o.cells,0,e)}}function qE(o,e){return{...o,columns:o.columns.filter(i=>i.id!==e),cells:cm(o.cells,1,e)}}function jE(o,e){return{...o,layers:o.layers.filter(i=>i.id!==e),cells:cm(o.cells,2,e)}}function Gv(o,e,i){return{...o,columns:o.columns.map(s=>s.id===e?{...s,name:i}:s)}}function WE(o,e,i){return{...o,axisNames:{...o.axisNames,[e]:i}}}function Vv(o,e,i){return{...o,rows:o.rows.map(s=>s.id===e?{...s,name:i}:s)}}function ZE(o,e,i){return{...o,layers:o.layers.map(s=>s.id===e?{...s,name:i}:s)}}function hx(o,e,i){const{[e]:s,...u}=o.cells;return i!==""&&(u[e]=i),{...o,cells:u}}function Xv(){let o={columns:[],rows:[],layers:[],cells:{}};for(let e=0;e<3;e++)o=Tl(cx(fx(o)));return o}const dx="cubrix",Rl="tables",px="cube",KE="main";let kv;const _p=new BroadcastChannel(dx);function QE(o){return _p.addEventListener("message",o),()=>_p.removeEventListener("message",o)}function mx(){return kv??(kv=new Promise((o,e)=>{const i=indexedDB.open(dx,1);i.onupgradeneeded=()=>i.result.createObjectStore(Rl),i.onsuccess=()=>o(i.result),i.onerror=()=>e(i.error)})),kv}async function Yv(o){const e=await mx();return new Promise((i,s)=>{const u=e.transaction(Rl).objectStore(Rl).get(o);u.onsuccess=()=>i(u.result),u.onerror=()=>s(u.error)})}function JE(o){var s;let e={columns:o.columns,rows:o.rows.map(({id:u})=>({id:u})),layers:[],cells:{}};e=Tl(Tl(Tl(e)));const i=((s=e.layers[0])==null?void 0:s.id)??jc();for(const u of o.rows)for(const[f,h]of Object.entries(u.cells))h!==""&&(e.cells[um(u.id,f,i)]=h);return e}async function qv(){const o=await Yv(px);if(o)return o;const e=await Yv(KE);return e&&JE(e)}async function $E(o){const e=await mx();return new Promise((i,s)=>{const u=e.transaction(Rl,"readwrite");u.objectStore(Rl).put(o,px),u.oncomplete=()=>{_p.postMessage("saved"),i()},u.onabort=()=>s(u.error)})}const tT=[{axis:"x",title:"X축 →",hint:"예: 제품"},{axis:"y",title:"Y축 ↓",hint:"예: 지역"},{axis:"z",title:"Z축 ↗",hint:"예: 월"}];function gx({table:o,onChange:e}){return dt.jsx("div",{className:"axis-names",children:tT.map(({axis:i,title:s,hint:u})=>{var f;return dt.jsxs("label",{className:`axis-${i}`,children:[dt.jsx("b",{children:s}),dt.jsx("input",{value:((f=o.axisNames)==null?void 0:f[i])??"",placeholder:u,onChange:h=>e(WE(o,i,h.target.value))})]},i)})})}const eT=60,nT=350,jv=1.25,iT=200,aT=16;function sT(o,e){const i=Be.useRef(e);i.current=e,Be.useEffect(()=>{const s=o.current;if(!s)return;let u=0,f=0,h=0,d=0;function p(x){if(!x.ctrlKey)return;x.preventDefault();const M=performance.now();M-h>iT&&(u=0),h=M,!(M<f)&&(u+=x.deltaY*(x.deltaMode===WheelEvent.DOM_DELTA_PIXEL?1:aT),!(Math.abs(u)<eT)&&(i.current(u<0?1:-1),u=0,f=performance.now()+nT))}function _(x){const[M,T]=[x.touches[0],x.touches[1]];return Math.hypot(M.clientX-T.clientX,M.clientY-T.clientY)}function v(x){d=x.touches.length===2?_(x):0}function g(x){if(x.touches.length!==2||(x.preventDefault(),!d))return;const M=_(x)/d;M<jv&&M>1/jv||(i.current(M>1?1:-1),d=0)}return s.addEventListener("wheel",p,{passive:!1}),s.addEventListener("touchstart",v,{passive:!0}),s.addEventListener("touchmove",g,{passive:!1}),()=>{s.removeEventListener("wheel",p),s.removeEventListener("touchstart",v),s.removeEventListener("touchmove",g)}},[o])}const Ld=-1,Od=-1,Wv=6;function rT({table:o,onChange:e}){var U;const i=Be.useRef(null),s=Be.useRef(""),[u,f]=Be.useState(""),h=Math.max(0,o.layers.findIndex(z=>z.id===u)),d=o.layers[h],p=o.layers.length,_=Array.from({length:Math.min(p-1-h,Wv)},(z,O)=>h+O+1),v=Be.useRef(null),g=Be.useRef(null),x=Be.useRef(void 0),[M,T]=Be.useState();function R(z){var H,w;const O=o.layers[h+z];if(!O)return;const N=document.activeElement;N instanceof HTMLElement&&((H=i.current)!=null&&H.contains(N))&&((w=g.current)!=null&&w.contains(N)&&(x.current=N.dataset.cell),N instanceof HTMLInputElement&&N.blur()),z===1&&S(),T(z===1?"in":"out"),f(O.id)}sT(v,R);function S(){const z=g.current;if(!z||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const O=z.cloneNode(!0);O.className="front ghost",O.inert=!0,O.setAttribute("aria-hidden","true"),O.querySelectorAll("[data-cell]").forEach(N=>N.removeAttribute("data-cell")),O.style.top=`${z.offsetTop}px`,O.style.left=`${z.offsetLeft}px`,z.parentElement.appendChild(O),O.animate([{transform:"scale(1)",opacity:1},{transform:"scale(1.35)",opacity:0}],{duration:300,easing:"ease-in"}).finished.finally(()=>O.remove())}Be.useEffect(()=>{var O,N;const z=x.current;z&&(x.current=void 0,(N=(O=i.current)==null?void 0:O.querySelector(`[data-cell="${z}"]`))==null||N.focus())},[d.id]);function y(z,O){var H;const N=(H=i.current)==null?void 0:H.querySelector(`[data-cell="${z}:${O}"]`);return N?(N.focus(),N.select(),!0):!1}function B(z,O,N,H){if(z.nativeEvent.isComposing||z.keyCode===229||z.altKey||z.ctrlKey||z.metaKey)return;if(z.key==="PageDown"||z.key==="PageUp"){z.preventDefault(),R(z.key==="PageDown"?1:-1);return}const w=z.currentTarget;let b=!1;if(z.key==="Escape")H(s.current);else if(z.key==="Tab")!z.shiftKey&&O!==Ld&&N===o.columns.length-1&&(b=y(O+1,Od));else{if(z.shiftKey&&z.key!=="Enter")return;if(z.key==="Enter")b=y(O+(z.shiftKey?-1:1),N);else if(z.key==="ArrowUp")b=y(O-1,N);else if(z.key==="ArrowDown")b=y(O+1,N);else if(z.key==="ArrowLeft"||z.key==="ArrowRight"){const F=z.key==="ArrowLeft",{selectionStart:it,selectionEnd:st,value:pt}=w,ht=it===0&&st===pt.length,k=it===st&&it===(F?0:pt.length);(ht||k)&&(b=y(O,N+(F?-1:1)))}}b&&z.preventDefault()}function I(z,O){return!z||window.confirm(`${O}의 내용이 삭제됩니다. 삭제할까요?`)}return dt.jsxs("div",{ref:i,children:[dt.jsx(gx,{table:o,onChange:e}),dt.jsxs("div",{className:"layer-bar",children:[dt.jsxs("div",{className:"layer-list",role:"group","aria-label":"Z 선택",children:[o.layers.map((z,O)=>dt.jsx("button",{type:"button",className:"chip","aria-pressed":z.id===d.id,onClick:()=>f(z.id),children:Ys(z,O)},z.id)),dt.jsx("button",{type:"button",className:"chip",onClick:()=>{const z=Tl(o);e(z),f(z.layers[z.layers.length-1].id)},children:"+ Z"})]}),dt.jsxs("div",{className:"layer-tools",children:[dt.jsx("input",{"aria-label":"현재 Z 이름",placeholder:`Z${h+1} 이름`,value:d.name,onChange:z=>e(ZE(o,d.id,z.target.value))}),dt.jsx("button",{type:"button",disabled:p===1,onClick:()=>{const z=Ys(d,h);I(d.name!==""||Nd(o,2,d.id),z)&&e(jE(o,d.id))},children:"Z 삭제"})]})]}),dt.jsxs("div",{className:"depth-bar",children:[dt.jsx("button",{type:"button",disabled:h===0,onClick:()=>R(-1),children:"− 이전"}),dt.jsxs("p",{"aria-live":"polite",children:[dt.jsx("span",{children:((U=o.axisNames)==null?void 0:U.z)||"Z"}),dt.jsx("strong",{children:Ys(d,h)}),dt.jsxs("span",{children:[h+1," / ",p]})]}),dt.jsx("button",{type:"button",disabled:h===p-1,onClick:()=>R(1),children:"다음 +"}),dt.jsx("small",{children:"표 위에서 Ctrl+휠 또는 두 손가락으로 확대하면 다음 층으로 들어감"})]}),dt.jsx("div",{className:"table-scroll",ref:v,children:dt.jsxs("div",{className:"cube",style:{"--depth":Math.min(p-1,Wv)},children:[_.map((z,O)=>({layer:o.layers[z],layerIndex:z,depth:O+1})).reverse().map(({layer:z,layerIndex:O,depth:N})=>dt.jsx("button",{type:"button",className:"sheet",style:{"--level":N},"aria-label":`${Ys(z,O)}을 앞으로`,tabIndex:-1,onClick:()=>f(z.id),children:dt.jsx("span",{children:Ys(z,O)})},z.id)),dt.jsx("div",{ref:g,className:M?`front arrive-${M}`:"front",children:dt.jsxs("table",{children:[dt.jsx("thead",{children:dt.jsxs("tr",{children:[dt.jsx("th",{className:"row-head",scope:"col","aria-label":"Y 이름"}),o.columns.map((z,O)=>dt.jsx("th",{scope:"col",children:dt.jsxs("div",{className:"column-head",children:[dt.jsx("input",{"data-cell":`${Ld}:${O}`,"aria-label":`X${O+1} 이름`,placeholder:`X${O+1}`,value:z.name,onFocus:()=>s.current=z.name,onChange:N=>e(Gv(o,z.id,N.target.value)),onKeyDown:N=>B(N,Ld,O,H=>e(Gv(o,z.id,H)))}),dt.jsx("button",{type:"button",className:"remove","aria-label":`${Oc(z,O)} 삭제`,title:"X 삭제",disabled:o.columns.length===1,onClick:()=>{const N=z.name!==""||Nd(o,1,z.id);I(N,Oc(z,O))&&e(qE(o,z.id))},children:"×"})]})},z.id)),dt.jsx("th",{className:"add-column",children:dt.jsx("button",{type:"button","aria-label":"X 추가",title:"X 추가",onClick:()=>e(fx(o)),children:"+X"})})]})}),dt.jsx("tbody",{children:o.rows.map((z,O)=>dt.jsxs("tr",{children:[dt.jsx("th",{className:"row-head",scope:"row",children:dt.jsxs("div",{className:"column-head",children:[dt.jsx("input",{"data-cell":`${O}:${Od}`,"aria-label":`Y${O+1} 이름`,placeholder:`Y${O+1}`,value:z.name??"",onFocus:()=>s.current=z.name??"",onChange:N=>e(Vv(o,z.id,N.target.value)),onKeyDown:N=>B(N,O,Od,H=>e(Vv(o,z.id,H)))}),dt.jsx("button",{type:"button",className:"remove","aria-label":`${Pc(z,O)} 삭제`,title:"Y 삭제",disabled:o.rows.length===1,onClick:()=>{const N=!!z.name||Nd(o,0,z.id);I(N,Pc(z,O))&&e(YE(o,z.id))},children:"×"})]})}),o.columns.map((N,H)=>{const w=um(z.id,N.id,d.id),b=o.cells[w]??"",F=it=>e(hx(o,w,it));return dt.jsx("td",{children:dt.jsx("input",{"data-cell":`${O}:${H}`,"aria-label":`${Ys(d,h)} ${Pc(z,O)} ${Oc(N,H)}`,value:b,onFocus:()=>s.current=b,onChange:it=>F(it.target.value),onKeyDown:it=>B(it,O,H,F)})},`${d.id}:${N.id}`)}),dt.jsx("td",{className:"add-column"})]},z.id))})]})},d.id)]})}),dt.jsx("button",{type:"button",className:"add-row",onClick:()=>e(cx(o)),children:"+ Y"})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const fm="170",oo={ROTATE:0,DOLLY:1,PAN:2},so={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},oT=0,Zv=1,lT=2,_x=1,uT=2,Ta=3,ms=0,Jn=1,ba=2,hs=0,lo=1,Kv=2,Qv=3,Jv=4,cT=5,js=100,fT=101,hT=102,dT=103,pT=104,mT=200,gT=201,_T=202,vT=203,vp=204,yp=205,yT=206,xT=207,ST=208,MT=209,ET=210,TT=211,bT=212,AT=213,RT=214,xp=0,Sp=1,Mp=2,fo=3,Ep=4,Tp=5,bp=6,Ap=7,vx=0,CT=1,wT=2,ds=0,DT=1,UT=2,NT=3,LT=4,OT=5,PT=6,zT=7,yx=300,ho=301,po=302,Rp=303,Cp=304,Wc=306,wp=1e3,Zs=1001,Dp=1002,Bi=1003,IT=1004,ec=1005,ta=1006,Pd=1007,Ks=1008,wa=1009,xx=1010,Sx=1011,Cl=1012,hm=1013,Qs=1014,Aa=1015,wl=1016,dm=1017,pm=1018,mo=1020,Mx=35902,Ex=1021,Tx=1022,Ii=1023,bx=1024,Ax=1025,uo=1026,go=1027,Rx=1028,mm=1029,Cx=1030,gm=1031,_m=1033,zc=33776,Ic=33777,Bc=33778,Fc=33779,Up=35840,Np=35841,Lp=35842,Op=35843,Pp=36196,zp=37492,Ip=37496,Bp=37808,Fp=37809,Hp=37810,Gp=37811,Vp=37812,Xp=37813,kp=37814,Yp=37815,qp=37816,jp=37817,Wp=37818,Zp=37819,Kp=37820,Qp=37821,Hc=36492,Jp=36494,$p=36495,wx=36283,tm=36284,em=36285,nm=36286,BT=3200,FT=3201,Dx=0,HT=1,fs="",Qn="srgb",vo="srgb-linear",Zc="linear",He="srgb",Gr=7680,$v=519,GT=512,VT=513,XT=514,Ux=515,kT=516,YT=517,qT=518,jT=519,im=35044,ty="300 es",Ra=2e3,Vc=2001;class tr{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){if(this._listeners===void 0)return;const u=this._listeners[e];if(u!==void 0){const f=u.indexOf(i);f!==-1&&u.splice(f,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const u=s.slice(0);for(let f=0,h=u.length;f<h;f++)u[f].call(this,e);e.target=null}}}const Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bl=Math.PI/180,am=180/Math.PI;function ps(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Nn[o&255]+Nn[o>>8&255]+Nn[o>>16&255]+Nn[o>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[i&63|128]+Nn[i>>8&255]+"-"+Nn[i>>16&255]+Nn[i>>24&255]+Nn[s&255]+Nn[s>>8&255]+Nn[s>>16&255]+Nn[s>>24&255]).toLowerCase()}function Vn(o,e,i){return Math.max(e,Math.min(i,o))}function WT(o,e){return(o%e+e)%e}function zd(o,e,i){return(1-i)*o+i*e}function $i(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Ge(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const ZT={DEG2RAD:bl};class ne{constructor(e=0,i=0){ne.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,u=e.elements;return this.x=u[0]*i+u[3]*s+u[6],this.y=u[1]*i+u[4]*s+u[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Vn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),u=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*s-h*u+e.x,this.y=f*u+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class de{constructor(e,i,s,u,f,h,d,p,_){de.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,u,f,h,d,p,_)}set(e,i,s,u,f,h,d,p,_){const v=this.elements;return v[0]=e,v[1]=u,v[2]=d,v[3]=i,v[4]=f,v[5]=p,v[6]=s,v[7]=h,v[8]=_,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,u=i.elements,f=this.elements,h=s[0],d=s[3],p=s[6],_=s[1],v=s[4],g=s[7],x=s[2],M=s[5],T=s[8],R=u[0],S=u[3],y=u[6],B=u[1],I=u[4],U=u[7],z=u[2],O=u[5],N=u[8];return f[0]=h*R+d*B+p*z,f[3]=h*S+d*I+p*O,f[6]=h*y+d*U+p*N,f[1]=_*R+v*B+g*z,f[4]=_*S+v*I+g*O,f[7]=_*y+v*U+g*N,f[2]=x*R+M*B+T*z,f[5]=x*S+M*I+T*O,f[8]=x*y+M*U+T*N,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],u=e[2],f=e[3],h=e[4],d=e[5],p=e[6],_=e[7],v=e[8];return i*h*v-i*d*_-s*f*v+s*d*p+u*f*_-u*h*p}invert(){const e=this.elements,i=e[0],s=e[1],u=e[2],f=e[3],h=e[4],d=e[5],p=e[6],_=e[7],v=e[8],g=v*h-d*_,x=d*p-v*f,M=_*f-h*p,T=i*g+s*x+u*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/T;return e[0]=g*R,e[1]=(u*_-v*s)*R,e[2]=(d*s-u*h)*R,e[3]=x*R,e[4]=(v*i-u*p)*R,e[5]=(u*f-d*i)*R,e[6]=M*R,e[7]=(s*p-_*i)*R,e[8]=(h*i-s*f)*R,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,u,f,h,d){const p=Math.cos(f),_=Math.sin(f);return this.set(s*p,s*_,-s*(p*h+_*d)+h+e,-u*_,u*p,-u*(-_*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Id.makeScale(e,i)),this}rotate(e){return this.premultiply(Id.makeRotation(-e)),this}translate(e,i){return this.premultiply(Id.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let u=0;u<9;u++)if(i[u]!==s[u])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Id=new de;function Nx(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Xc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function KT(){const o=Xc("canvas");return o.style.display="block",o}const ey={};function Ml(o){o in ey||(ey[o]=!0,console.warn(o))}function QT(o,e,i){return new Promise(function(s,u){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}function JT(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function $T(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const De={enabled:!0,workingColorSpace:vo,spaces:{},convert:function(o,e,i){return this.enabled===!1||e===i||!e||!i||(this.spaces[e].transfer===He&&(o.r=Ca(o.r),o.g=Ca(o.g),o.b=Ca(o.b)),this.spaces[e].primaries!==this.spaces[i].primaries&&(o.applyMatrix3(this.spaces[e].toXYZ),o.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===He&&(o.r=co(o.r),o.g=co(o.g),o.b=co(o.b))),o},fromWorkingColorSpace:function(o,e){return this.convert(o,this.workingColorSpace,e)},toWorkingColorSpace:function(o,e){return this.convert(o,e,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===fs?Zc:this.spaces[o].transfer},getLuminanceCoefficients:function(o,e=this.workingColorSpace){return o.fromArray(this.spaces[e].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,e,i){return o.copy(this.spaces[e].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}};function Ca(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function co(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}const ny=[.64,.33,.3,.6,.15,.06],iy=[.2126,.7152,.0722],ay=[.3127,.329],sy=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ry=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);De.define({[vo]:{primaries:ny,whitePoint:ay,transfer:Zc,toXYZ:sy,fromXYZ:ry,luminanceCoefficients:iy,workingColorSpaceConfig:{unpackColorSpace:Qn},outputColorSpaceConfig:{drawingBufferColorSpace:Qn}},[Qn]:{primaries:ny,whitePoint:ay,transfer:He,toXYZ:sy,fromXYZ:ry,luminanceCoefficients:iy,outputColorSpaceConfig:{drawingBufferColorSpace:Qn}}});let Vr;class tb{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Vr===void 0&&(Vr=Xc("canvas")),Vr.width=e.width,Vr.height=e.height;const s=Vr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Vr}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Xc("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const u=s.getImageData(0,0,e.width,e.height),f=u.data;for(let h=0;h<f.length;h++)f[h]=Ca(f[h]/255)*255;return s.putImageData(u,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Ca(i[s]/255)*255):i[s]=Ca(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let eb=0;class Lx{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:eb++}),this.uuid=ps(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let h=0,d=u.length;h<d;h++)u[h].isDataTexture?f.push(Bd(u[h].image)):f.push(Bd(u[h]))}else f=Bd(u);s.url=f}return i||(e.images[this.uuid]=s),s}}function Bd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?tb.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let nb=0;class Xn extends tr{constructor(e=Xn.DEFAULT_IMAGE,i=Xn.DEFAULT_MAPPING,s=Zs,u=Zs,f=ta,h=Ks,d=Ii,p=wa,_=Xn.DEFAULT_ANISOTROPY,v=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nb++}),this.uuid=ps(),this.name="",this.source=new Lx(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=u,this.magFilter=f,this.minFilter=h,this.anisotropy=_,this.format=d,this.internalFormat=null,this.type=p,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wp:e.x=e.x-Math.floor(e.x);break;case Zs:e.x=e.x<0?0:1;break;case Dp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wp:e.y=e.y-Math.floor(e.y);break;case Zs:e.y=e.y<0?0:1;break;case Dp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=yx;Xn.DEFAULT_ANISOTROPY=1;class en{constructor(e=0,i=0,s=0,u=1){en.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=u}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,u){return this.x=e,this.y=i,this.z=s,this.w=u,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,u=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*u+h[12]*f,this.y=h[1]*i+h[5]*s+h[9]*u+h[13]*f,this.z=h[2]*i+h[6]*s+h[10]*u+h[14]*f,this.w=h[3]*i+h[7]*s+h[11]*u+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,u,f;const p=e.elements,_=p[0],v=p[4],g=p[8],x=p[1],M=p[5],T=p[9],R=p[2],S=p[6],y=p[10];if(Math.abs(v-x)<.01&&Math.abs(g-R)<.01&&Math.abs(T-S)<.01){if(Math.abs(v+x)<.1&&Math.abs(g+R)<.1&&Math.abs(T+S)<.1&&Math.abs(_+M+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const I=(_+1)/2,U=(M+1)/2,z=(y+1)/2,O=(v+x)/4,N=(g+R)/4,H=(T+S)/4;return I>U&&I>z?I<.01?(s=0,u=.707106781,f=.707106781):(s=Math.sqrt(I),u=O/s,f=N/s):U>z?U<.01?(s=.707106781,u=0,f=.707106781):(u=Math.sqrt(U),s=O/u,f=H/u):z<.01?(s=.707106781,u=.707106781,f=0):(f=Math.sqrt(z),s=N/f,u=H/f),this.set(s,u,f,i),this}let B=Math.sqrt((S-T)*(S-T)+(g-R)*(g-R)+(x-v)*(x-v));return Math.abs(B)<.001&&(B=1),this.x=(S-T)/B,this.y=(g-R)/B,this.z=(x-v)/B,this.w=Math.acos((_+M+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this.w=Math.max(e.w,Math.min(i.w,this.w)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this.w=Math.max(e,Math.min(i,this.w)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ib extends tr{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new en(0,0,e,i),this.scissorTest=!1,this.viewport=new en(0,0,e,i);const u={width:e,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ta,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const f=new Xn(u,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);f.flipY=!1,f.generateMipmaps=s.generateMipmaps,f.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=e,this.textures[u].image.height=i,this.textures[u].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,u=e.textures.length;s<u;s++)this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const i=Object.assign({},e.texture.image);return this.texture.source=new Lx(i),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Js extends ib{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class Ox extends Xn{constructor(e=null,i=1,s=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:u},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=Zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ab extends Xn{constructor(e=null,i=1,s=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:u},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=Zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $s{constructor(e=0,i=0,s=0,u=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=u}static slerpFlat(e,i,s,u,f,h,d){let p=s[u+0],_=s[u+1],v=s[u+2],g=s[u+3];const x=f[h+0],M=f[h+1],T=f[h+2],R=f[h+3];if(d===0){e[i+0]=p,e[i+1]=_,e[i+2]=v,e[i+3]=g;return}if(d===1){e[i+0]=x,e[i+1]=M,e[i+2]=T,e[i+3]=R;return}if(g!==R||p!==x||_!==M||v!==T){let S=1-d;const y=p*x+_*M+v*T+g*R,B=y>=0?1:-1,I=1-y*y;if(I>Number.EPSILON){const z=Math.sqrt(I),O=Math.atan2(z,y*B);S=Math.sin(S*O)/z,d=Math.sin(d*O)/z}const U=d*B;if(p=p*S+x*U,_=_*S+M*U,v=v*S+T*U,g=g*S+R*U,S===1-d){const z=1/Math.sqrt(p*p+_*_+v*v+g*g);p*=z,_*=z,v*=z,g*=z}}e[i]=p,e[i+1]=_,e[i+2]=v,e[i+3]=g}static multiplyQuaternionsFlat(e,i,s,u,f,h){const d=s[u],p=s[u+1],_=s[u+2],v=s[u+3],g=f[h],x=f[h+1],M=f[h+2],T=f[h+3];return e[i]=d*T+v*g+p*M-_*x,e[i+1]=p*T+v*x+_*g-d*M,e[i+2]=_*T+v*M+d*x-p*g,e[i+3]=v*T-d*g-p*x-_*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,u){return this._x=e,this._y=i,this._z=s,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,u=e._y,f=e._z,h=e._order,d=Math.cos,p=Math.sin,_=d(s/2),v=d(u/2),g=d(f/2),x=p(s/2),M=p(u/2),T=p(f/2);switch(h){case"XYZ":this._x=x*v*g+_*M*T,this._y=_*M*g-x*v*T,this._z=_*v*T+x*M*g,this._w=_*v*g-x*M*T;break;case"YXZ":this._x=x*v*g+_*M*T,this._y=_*M*g-x*v*T,this._z=_*v*T-x*M*g,this._w=_*v*g+x*M*T;break;case"ZXY":this._x=x*v*g-_*M*T,this._y=_*M*g+x*v*T,this._z=_*v*T+x*M*g,this._w=_*v*g-x*M*T;break;case"ZYX":this._x=x*v*g-_*M*T,this._y=_*M*g+x*v*T,this._z=_*v*T-x*M*g,this._w=_*v*g+x*M*T;break;case"YZX":this._x=x*v*g+_*M*T,this._y=_*M*g+x*v*T,this._z=_*v*T-x*M*g,this._w=_*v*g-x*M*T;break;case"XZY":this._x=x*v*g-_*M*T,this._y=_*M*g-x*v*T,this._z=_*v*T+x*M*g,this._w=_*v*g+x*M*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,u=Math.sin(s);return this._x=e.x*u,this._y=e.y*u,this._z=e.z*u,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],u=i[4],f=i[8],h=i[1],d=i[5],p=i[9],_=i[2],v=i[6],g=i[10],x=s+d+g;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(v-p)*M,this._y=(f-_)*M,this._z=(h-u)*M}else if(s>d&&s>g){const M=2*Math.sqrt(1+s-d-g);this._w=(v-p)/M,this._x=.25*M,this._y=(u+h)/M,this._z=(f+_)/M}else if(d>g){const M=2*Math.sqrt(1+d-s-g);this._w=(f-_)/M,this._x=(u+h)/M,this._y=.25*M,this._z=(p+v)/M}else{const M=2*Math.sqrt(1+g-s-d);this._w=(h-u)/M,this._x=(f+_)/M,this._y=(p+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vn(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const u=Math.min(1,i/s);return this.slerp(e,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,u=e._y,f=e._z,h=e._w,d=i._x,p=i._y,_=i._z,v=i._w;return this._x=s*v+h*d+u*_-f*p,this._y=u*v+h*p+f*d-s*_,this._z=f*v+h*_+s*p-u*d,this._w=h*v-s*d-u*p-f*_,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,u=this._y,f=this._z,h=this._w;let d=h*e._w+s*e._x+u*e._y+f*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=u,this._z=f,this;const p=1-d*d;if(p<=Number.EPSILON){const M=1-i;return this._w=M*h+i*this._w,this._x=M*s+i*this._x,this._y=M*u+i*this._y,this._z=M*f+i*this._z,this.normalize(),this}const _=Math.sqrt(p),v=Math.atan2(_,d),g=Math.sin((1-i)*v)/_,x=Math.sin(i*v)/_;return this._w=h*g+this._w*x,this._x=s*g+this._x*x,this._y=u*g+this._y*x,this._z=f*g+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),u=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(u*Math.sin(e),u*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{constructor(e=0,i=0,s=0){X.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(oy.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(oy.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[3]*s+f[6]*u,this.y=f[1]*i+f[4]*s+f[7]*u,this.z=f[2]*i+f[5]*s+f[8]*u,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,u=this.z,f=e.elements,h=1/(f[3]*i+f[7]*s+f[11]*u+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*u+f[12])*h,this.y=(f[1]*i+f[5]*s+f[9]*u+f[13])*h,this.z=(f[2]*i+f[6]*s+f[10]*u+f[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,u=this.z,f=e.x,h=e.y,d=e.z,p=e.w,_=2*(h*u-d*s),v=2*(d*i-f*u),g=2*(f*s-h*i);return this.x=i+p*_+h*g-d*v,this.y=s+p*v+d*_-f*g,this.z=u+p*g+f*v-h*_,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*u,this.y=f[1]*i+f[5]*s+f[9]*u,this.z=f[2]*i+f[6]*s+f[10]*u,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,u=e.y,f=e.z,h=i.x,d=i.y,p=i.z;return this.x=u*p-f*d,this.y=f*h-s*p,this.z=s*d-u*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Fd.copy(this).projectOnVector(e),this.sub(Fd)}reflect(e){return this.sub(Fd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Vn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,u=this.z-e.z;return i*i+s*s+u*u}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const u=Math.sin(i)*e;return this.x=u*Math.sin(s),this.y=Math.cos(i)*e,this.z=u*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),u=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=u,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fd=new X,oy=new $s;class Dl{constructor(e=new X(1/0,1/0,1/0),i=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Oi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Oi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Oi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Oi):Oi.fromBufferAttribute(f,h),Oi.applyMatrix4(e.matrixWorld),this.expandByPoint(Oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),nc.copy(s.boundingBox)),nc.applyMatrix4(e.matrixWorld),this.union(nc)}const u=e.children;for(let f=0,h=u.length;f<h;f++)this.expandByObject(u[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Oi),Oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pl),ic.subVectors(this.max,pl),Xr.subVectors(e.a,pl),kr.subVectors(e.b,pl),Yr.subVectors(e.c,pl),as.subVectors(kr,Xr),ss.subVectors(Yr,kr),Fs.subVectors(Xr,Yr);let i=[0,-as.z,as.y,0,-ss.z,ss.y,0,-Fs.z,Fs.y,as.z,0,-as.x,ss.z,0,-ss.x,Fs.z,0,-Fs.x,-as.y,as.x,0,-ss.y,ss.x,0,-Fs.y,Fs.x,0];return!Hd(i,Xr,kr,Yr,ic)||(i=[1,0,0,0,1,0,0,0,1],!Hd(i,Xr,kr,Yr,ic))?!1:(ac.crossVectors(as,ss),i=[ac.x,ac.y,ac.z],Hd(i,Xr,kr,Yr,ic))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ya[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ya[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ya[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ya[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ya[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ya[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ya[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ya[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ya),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ya=[new X,new X,new X,new X,new X,new X,new X,new X],Oi=new X,nc=new Dl,Xr=new X,kr=new X,Yr=new X,as=new X,ss=new X,Fs=new X,pl=new X,ic=new X,ac=new X,Hs=new X;function Hd(o,e,i,s,u){for(let f=0,h=o.length-3;f<=h;f+=3){Hs.fromArray(o,f);const d=u.x*Math.abs(Hs.x)+u.y*Math.abs(Hs.y)+u.z*Math.abs(Hs.z),p=e.dot(Hs),_=i.dot(Hs),v=s.dot(Hs);if(Math.max(-Math.max(p,_,v),Math.min(p,_,v))>d)return!1}return!0}const sb=new Dl,ml=new X,Gd=new X;class Kc{constructor(e=new X,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):sb.setFromPoints(e).getCenter(s);let u=0;for(let f=0,h=e.length;f<h;f++)u=Math.max(u,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(u),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ml.subVectors(e,this.center);const i=ml.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),u=(s-this.radius)*.5;this.center.addScaledVector(ml,u/s),this.radius+=u}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ml.copy(e.center).add(Gd)),this.expandByPoint(ml.copy(e.center).sub(Gd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const xa=new X,Vd=new X,sc=new X,rs=new X,Xd=new X,rc=new X,kd=new X;class Qc{constructor(e=new X,i=new X(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=xa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(xa.copy(this.origin).addScaledVector(this.direction,i),xa.distanceToSquared(e))}distanceSqToSegment(e,i,s,u){Vd.copy(e).add(i).multiplyScalar(.5),sc.copy(i).sub(e).normalize(),rs.copy(this.origin).sub(Vd);const f=e.distanceTo(i)*.5,h=-this.direction.dot(sc),d=rs.dot(this.direction),p=-rs.dot(sc),_=rs.lengthSq(),v=Math.abs(1-h*h);let g,x,M,T;if(v>0)if(g=h*p-d,x=h*d-p,T=f*v,g>=0)if(x>=-T)if(x<=T){const R=1/v;g*=R,x*=R,M=g*(g+h*x+2*d)+x*(h*g+x+2*p)+_}else x=f,g=Math.max(0,-(h*x+d)),M=-g*g+x*(x+2*p)+_;else x=-f,g=Math.max(0,-(h*x+d)),M=-g*g+x*(x+2*p)+_;else x<=-T?(g=Math.max(0,-(-h*f+d)),x=g>0?-f:Math.min(Math.max(-f,-p),f),M=-g*g+x*(x+2*p)+_):x<=T?(g=0,x=Math.min(Math.max(-f,-p),f),M=x*(x+2*p)+_):(g=Math.max(0,-(h*f+d)),x=g>0?f:Math.min(Math.max(-f,-p),f),M=-g*g+x*(x+2*p)+_);else x=h>0?-f:f,g=Math.max(0,-(h*x+d)),M=-g*g+x*(x+2*p)+_;return s&&s.copy(this.origin).addScaledVector(this.direction,g),u&&u.copy(Vd).addScaledVector(sc,x),M}intersectSphere(e,i){xa.subVectors(e.center,this.origin);const s=xa.dot(this.direction),u=xa.dot(xa)-s*s,f=e.radius*e.radius;if(u>f)return null;const h=Math.sqrt(f-u),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,u,f,h,d,p;const _=1/this.direction.x,v=1/this.direction.y,g=1/this.direction.z,x=this.origin;return _>=0?(s=(e.min.x-x.x)*_,u=(e.max.x-x.x)*_):(s=(e.max.x-x.x)*_,u=(e.min.x-x.x)*_),v>=0?(f=(e.min.y-x.y)*v,h=(e.max.y-x.y)*v):(f=(e.max.y-x.y)*v,h=(e.min.y-x.y)*v),s>h||f>u||((f>s||isNaN(s))&&(s=f),(h<u||isNaN(u))&&(u=h),g>=0?(d=(e.min.z-x.z)*g,p=(e.max.z-x.z)*g):(d=(e.max.z-x.z)*g,p=(e.min.z-x.z)*g),s>p||d>u)||((d>s||s!==s)&&(s=d),(p<u||u!==u)&&(u=p),u<0)?null:this.at(s>=0?s:u,i)}intersectsBox(e){return this.intersectBox(e,xa)!==null}intersectTriangle(e,i,s,u,f){Xd.subVectors(i,e),rc.subVectors(s,e),kd.crossVectors(Xd,rc);let h=this.direction.dot(kd),d;if(h>0){if(u)return null;d=1}else if(h<0)d=-1,h=-h;else return null;rs.subVectors(this.origin,e);const p=d*this.direction.dot(rc.crossVectors(rs,rc));if(p<0)return null;const _=d*this.direction.dot(Xd.cross(rs));if(_<0||p+_>h)return null;const v=-d*rs.dot(kd);return v<0?null:this.at(v/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class We{constructor(e,i,s,u,f,h,d,p,_,v,g,x,M,T,R,S){We.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,u,f,h,d,p,_,v,g,x,M,T,R,S)}set(e,i,s,u,f,h,d,p,_,v,g,x,M,T,R,S){const y=this.elements;return y[0]=e,y[4]=i,y[8]=s,y[12]=u,y[1]=f,y[5]=h,y[9]=d,y[13]=p,y[2]=_,y[6]=v,y[10]=g,y[14]=x,y[3]=M,y[7]=T,y[11]=R,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new We().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,u=1/qr.setFromMatrixColumn(e,0).length(),f=1/qr.setFromMatrixColumn(e,1).length(),h=1/qr.setFromMatrixColumn(e,2).length();return i[0]=s[0]*u,i[1]=s[1]*u,i[2]=s[2]*u,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,u=e.y,f=e.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(u),_=Math.sin(u),v=Math.cos(f),g=Math.sin(f);if(e.order==="XYZ"){const x=h*v,M=h*g,T=d*v,R=d*g;i[0]=p*v,i[4]=-p*g,i[8]=_,i[1]=M+T*_,i[5]=x-R*_,i[9]=-d*p,i[2]=R-x*_,i[6]=T+M*_,i[10]=h*p}else if(e.order==="YXZ"){const x=p*v,M=p*g,T=_*v,R=_*g;i[0]=x+R*d,i[4]=T*d-M,i[8]=h*_,i[1]=h*g,i[5]=h*v,i[9]=-d,i[2]=M*d-T,i[6]=R+x*d,i[10]=h*p}else if(e.order==="ZXY"){const x=p*v,M=p*g,T=_*v,R=_*g;i[0]=x-R*d,i[4]=-h*g,i[8]=T+M*d,i[1]=M+T*d,i[5]=h*v,i[9]=R-x*d,i[2]=-h*_,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const x=h*v,M=h*g,T=d*v,R=d*g;i[0]=p*v,i[4]=T*_-M,i[8]=x*_+R,i[1]=p*g,i[5]=R*_+x,i[9]=M*_-T,i[2]=-_,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const x=h*p,M=h*_,T=d*p,R=d*_;i[0]=p*v,i[4]=R-x*g,i[8]=T*g+M,i[1]=g,i[5]=h*v,i[9]=-d*v,i[2]=-_*v,i[6]=M*g+T,i[10]=x-R*g}else if(e.order==="XZY"){const x=h*p,M=h*_,T=d*p,R=d*_;i[0]=p*v,i[4]=-g,i[8]=_*v,i[1]=x*g+R,i[5]=h*v,i[9]=M*g-T,i[2]=T*g-M,i[6]=d*v,i[10]=R*g+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rb,e,ob)}lookAt(e,i,s){const u=this.elements;return ci.subVectors(e,i),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),os.crossVectors(s,ci),os.lengthSq()===0&&(Math.abs(s.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),os.crossVectors(s,ci)),os.normalize(),oc.crossVectors(ci,os),u[0]=os.x,u[4]=oc.x,u[8]=ci.x,u[1]=os.y,u[5]=oc.y,u[9]=ci.y,u[2]=os.z,u[6]=oc.z,u[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,u=i.elements,f=this.elements,h=s[0],d=s[4],p=s[8],_=s[12],v=s[1],g=s[5],x=s[9],M=s[13],T=s[2],R=s[6],S=s[10],y=s[14],B=s[3],I=s[7],U=s[11],z=s[15],O=u[0],N=u[4],H=u[8],w=u[12],b=u[1],F=u[5],it=u[9],st=u[13],pt=u[2],ht=u[6],k=u[10],ot=u[14],J=u[3],xt=u[7],St=u[11],Vt=u[15];return f[0]=h*O+d*b+p*pt+_*J,f[4]=h*N+d*F+p*ht+_*xt,f[8]=h*H+d*it+p*k+_*St,f[12]=h*w+d*st+p*ot+_*Vt,f[1]=v*O+g*b+x*pt+M*J,f[5]=v*N+g*F+x*ht+M*xt,f[9]=v*H+g*it+x*k+M*St,f[13]=v*w+g*st+x*ot+M*Vt,f[2]=T*O+R*b+S*pt+y*J,f[6]=T*N+R*F+S*ht+y*xt,f[10]=T*H+R*it+S*k+y*St,f[14]=T*w+R*st+S*ot+y*Vt,f[3]=B*O+I*b+U*pt+z*J,f[7]=B*N+I*F+U*ht+z*xt,f[11]=B*H+I*it+U*k+z*St,f[15]=B*w+I*st+U*ot+z*Vt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],u=e[8],f=e[12],h=e[1],d=e[5],p=e[9],_=e[13],v=e[2],g=e[6],x=e[10],M=e[14],T=e[3],R=e[7],S=e[11],y=e[15];return T*(+f*p*g-u*_*g-f*d*x+s*_*x+u*d*M-s*p*M)+R*(+i*p*M-i*_*x+f*h*x-u*h*M+u*_*v-f*p*v)+S*(+i*_*g-i*d*M-f*h*g+s*h*M+f*d*v-s*_*v)+y*(-u*d*v-i*p*g+i*d*x+u*h*g-s*h*x+s*p*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const u=this.elements;return e.isVector3?(u[12]=e.x,u[13]=e.y,u[14]=e.z):(u[12]=e,u[13]=i,u[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],u=e[2],f=e[3],h=e[4],d=e[5],p=e[6],_=e[7],v=e[8],g=e[9],x=e[10],M=e[11],T=e[12],R=e[13],S=e[14],y=e[15],B=g*S*_-R*x*_+R*p*M-d*S*M-g*p*y+d*x*y,I=T*x*_-v*S*_-T*p*M+h*S*M+v*p*y-h*x*y,U=v*R*_-T*g*_+T*d*M-h*R*M-v*d*y+h*g*y,z=T*g*p-v*R*p-T*d*x+h*R*x+v*d*S-h*g*S,O=i*B+s*I+u*U+f*z;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/O;return e[0]=B*N,e[1]=(R*x*f-g*S*f-R*u*M+s*S*M+g*u*y-s*x*y)*N,e[2]=(d*S*f-R*p*f+R*u*_-s*S*_-d*u*y+s*p*y)*N,e[3]=(g*p*f-d*x*f-g*u*_+s*x*_+d*u*M-s*p*M)*N,e[4]=I*N,e[5]=(v*S*f-T*x*f+T*u*M-i*S*M-v*u*y+i*x*y)*N,e[6]=(T*p*f-h*S*f-T*u*_+i*S*_+h*u*y-i*p*y)*N,e[7]=(h*x*f-v*p*f+v*u*_-i*x*_-h*u*M+i*p*M)*N,e[8]=U*N,e[9]=(T*g*f-v*R*f-T*s*M+i*R*M+v*s*y-i*g*y)*N,e[10]=(h*R*f-T*d*f+T*s*_-i*R*_-h*s*y+i*d*y)*N,e[11]=(v*d*f-h*g*f-v*s*_+i*g*_+h*s*M-i*d*M)*N,e[12]=z*N,e[13]=(v*R*u-T*g*u+T*s*x-i*R*x-v*s*S+i*g*S)*N,e[14]=(T*d*u-h*R*u-T*s*p+i*R*p+h*s*S-i*d*S)*N,e[15]=(h*g*u-v*d*u+v*s*p-i*g*p-h*s*x+i*d*x)*N,this}scale(e){const i=this.elements,s=e.x,u=e.y,f=e.z;return i[0]*=s,i[4]*=u,i[8]*=f,i[1]*=s,i[5]*=u,i[9]*=f,i[2]*=s,i[6]*=u,i[10]*=f,i[3]*=s,i[7]*=u,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],u=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,u))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),u=Math.sin(i),f=1-s,h=e.x,d=e.y,p=e.z,_=f*h,v=f*d;return this.set(_*h+s,_*d-u*p,_*p+u*d,0,_*d+u*p,v*d+s,v*p-u*h,0,_*p-u*d,v*p+u*h,f*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,u,f,h){return this.set(1,s,f,0,e,1,h,0,i,u,1,0,0,0,0,1),this}compose(e,i,s){const u=this.elements,f=i._x,h=i._y,d=i._z,p=i._w,_=f+f,v=h+h,g=d+d,x=f*_,M=f*v,T=f*g,R=h*v,S=h*g,y=d*g,B=p*_,I=p*v,U=p*g,z=s.x,O=s.y,N=s.z;return u[0]=(1-(R+y))*z,u[1]=(M+U)*z,u[2]=(T-I)*z,u[3]=0,u[4]=(M-U)*O,u[5]=(1-(x+y))*O,u[6]=(S+B)*O,u[7]=0,u[8]=(T+I)*N,u[9]=(S-B)*N,u[10]=(1-(x+R))*N,u[11]=0,u[12]=e.x,u[13]=e.y,u[14]=e.z,u[15]=1,this}decompose(e,i,s){const u=this.elements;let f=qr.set(u[0],u[1],u[2]).length();const h=qr.set(u[4],u[5],u[6]).length(),d=qr.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),e.x=u[12],e.y=u[13],e.z=u[14],Pi.copy(this);const _=1/f,v=1/h,g=1/d;return Pi.elements[0]*=_,Pi.elements[1]*=_,Pi.elements[2]*=_,Pi.elements[4]*=v,Pi.elements[5]*=v,Pi.elements[6]*=v,Pi.elements[8]*=g,Pi.elements[9]*=g,Pi.elements[10]*=g,i.setFromRotationMatrix(Pi),s.x=f,s.y=h,s.z=d,this}makePerspective(e,i,s,u,f,h,d=Ra){const p=this.elements,_=2*f/(i-e),v=2*f/(s-u),g=(i+e)/(i-e),x=(s+u)/(s-u);let M,T;if(d===Ra)M=-(h+f)/(h-f),T=-2*h*f/(h-f);else if(d===Vc)M=-h/(h-f),T=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=_,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=v,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=T,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,u,f,h,d=Ra){const p=this.elements,_=1/(i-e),v=1/(s-u),g=1/(h-f),x=(i+e)*_,M=(s+u)*v;let T,R;if(d===Ra)T=(h+f)*g,R=-2*g;else if(d===Vc)T=f*g,R=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*_,p[4]=0,p[8]=0,p[12]=-x,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=R,p[14]=-T,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let u=0;u<16;u++)if(i[u]!==s[u])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const qr=new X,Pi=new We,rb=new X(0,0,0),ob=new X(1,1,1),os=new X,oc=new X,ci=new X,ly=new We,uy=new $s;class ea{constructor(e=0,i=0,s=0,u=ea.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=u}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,u=this._order){return this._x=e,this._y=i,this._z=s,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const u=e.elements,f=u[0],h=u[4],d=u[8],p=u[1],_=u[5],v=u[9],g=u[2],x=u[6],M=u[10];switch(i){case"XYZ":this._y=Math.asin(Vn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(x,_),this._z=0);break;case"YXZ":this._x=Math.asin(-Vn(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(p,_)):(this._y=Math.atan2(-g,f),this._z=0);break;case"ZXY":this._x=Math.asin(Vn(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-g,M),this._z=Math.atan2(-h,_)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-Vn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-h,_));break;case"YZX":this._z=Math.asin(Vn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,_),this._y=Math.atan2(-g,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Vn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,_),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return ly.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ly,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return uy.setFromEuler(this),this.setFromQuaternion(uy,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ea.DEFAULT_ORDER="XYZ";class vm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let lb=0;const cy=new X,jr=new $s,Sa=new We,lc=new X,gl=new X,ub=new X,cb=new $s,fy=new X(1,0,0),hy=new X(0,1,0),dy=new X(0,0,1),py={type:"added"},fb={type:"removed"},Wr={type:"childadded",child:null},Yd={type:"childremoved",child:null};class un extends tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lb++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=un.DEFAULT_UP.clone();const e=new X,i=new ea,s=new $s,u=new X(1,1,1);function f(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new We},normalMatrix:{value:new de}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=un.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return jr.setFromAxisAngle(e,i),this.quaternion.multiply(jr),this}rotateOnWorldAxis(e,i){return jr.setFromAxisAngle(e,i),this.quaternion.premultiply(jr),this}rotateX(e){return this.rotateOnAxis(fy,e)}rotateY(e){return this.rotateOnAxis(hy,e)}rotateZ(e){return this.rotateOnAxis(dy,e)}translateOnAxis(e,i){return cy.copy(e).applyQuaternion(this.quaternion),this.position.add(cy.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(fy,e)}translateY(e){return this.translateOnAxis(hy,e)}translateZ(e){return this.translateOnAxis(dy,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sa.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?lc.copy(e):lc.set(e,i,s);const u=this.parent;this.updateWorldMatrix(!0,!1),gl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sa.lookAt(gl,lc,this.up):Sa.lookAt(lc,gl,this.up),this.quaternion.setFromRotationMatrix(Sa),u&&(Sa.extractRotation(u.matrixWorld),jr.setFromRotationMatrix(Sa),this.quaternion.premultiply(jr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(py),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(fb),Yd.child=e,this.dispatchEvent(Yd),Yd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sa.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(py),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,u=this.children.length;s<u;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,e,ub),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,cb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,u=i.length;s<u;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,u=i.length;s<u;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,u=i.length;s<u;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.visibility=this._visibility,u.active=this._active,u.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.geometryCount=this._geometryCount,u.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(u.boundingSphere={center:u.boundingSphere.center.toArray(),radius:u.boundingSphere.radius}),this.boundingBox!==null&&(u.boundingBox={min:u.boundingBox.min.toArray(),max:u.boundingBox.max.toArray()}));function f(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let _=0,v=p.length;_<v;_++){const g=p[_];f(e.shapes,g)}else f(e.shapes,p)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,_=this.material.length;p<_;p++)d.push(f(e.materials,this.material[p]));u.material=d}else u.material=f(e.materials,this.material);if(this.children.length>0){u.children=[];for(let d=0;d<this.children.length;d++)u.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){u.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];u.animations.push(f(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),_=h(e.textures),v=h(e.images),g=h(e.shapes),x=h(e.skeletons),M=h(e.animations),T=h(e.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),_.length>0&&(s.textures=_),v.length>0&&(s.images=v),g.length>0&&(s.shapes=g),x.length>0&&(s.skeletons=x),M.length>0&&(s.animations=M),T.length>0&&(s.nodes=T)}return s.object=u,s;function h(d){const p=[];for(const _ in d){const v=d[_];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const u=e.children[s];this.add(u.clone())}return this}}un.DEFAULT_UP=new X(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const zi=new X,Ma=new X,qd=new X,Ea=new X,Zr=new X,Kr=new X,my=new X,jd=new X,Wd=new X,Zd=new X,Kd=new en,Qd=new en,Jd=new en;class pi{constructor(e=new X,i=new X,s=new X){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,u){u.subVectors(s,i),zi.subVectors(e,i),u.cross(zi);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(e,i,s,u,f){zi.subVectors(u,i),Ma.subVectors(s,i),qd.subVectors(e,i);const h=zi.dot(zi),d=zi.dot(Ma),p=zi.dot(qd),_=Ma.dot(Ma),v=Ma.dot(qd),g=h*_-d*d;if(g===0)return f.set(0,0,0),null;const x=1/g,M=(_*p-d*v)*x,T=(h*v-d*p)*x;return f.set(1-M-T,T,M)}static containsPoint(e,i,s,u){return this.getBarycoord(e,i,s,u,Ea)===null?!1:Ea.x>=0&&Ea.y>=0&&Ea.x+Ea.y<=1}static getInterpolation(e,i,s,u,f,h,d,p){return this.getBarycoord(e,i,s,u,Ea)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,Ea.x),p.addScaledVector(h,Ea.y),p.addScaledVector(d,Ea.z),p)}static getInterpolatedAttribute(e,i,s,u,f,h){return Kd.setScalar(0),Qd.setScalar(0),Jd.setScalar(0),Kd.fromBufferAttribute(e,i),Qd.fromBufferAttribute(e,s),Jd.fromBufferAttribute(e,u),h.setScalar(0),h.addScaledVector(Kd,f.x),h.addScaledVector(Qd,f.y),h.addScaledVector(Jd,f.z),h}static isFrontFacing(e,i,s,u){return zi.subVectors(s,i),Ma.subVectors(e,i),zi.cross(Ma).dot(u)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,u){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[u]),this}setFromAttributeAndIndices(e,i,s,u){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,u),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zi.subVectors(this.c,this.b),Ma.subVectors(this.a,this.b),zi.cross(Ma).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return pi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,u,f){return pi.getInterpolation(e,this.a,this.b,this.c,i,s,u,f)}containsPoint(e){return pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,u=this.b,f=this.c;let h,d;Zr.subVectors(u,s),Kr.subVectors(f,s),jd.subVectors(e,s);const p=Zr.dot(jd),_=Kr.dot(jd);if(p<=0&&_<=0)return i.copy(s);Wd.subVectors(e,u);const v=Zr.dot(Wd),g=Kr.dot(Wd);if(v>=0&&g<=v)return i.copy(u);const x=p*g-v*_;if(x<=0&&p>=0&&v<=0)return h=p/(p-v),i.copy(s).addScaledVector(Zr,h);Zd.subVectors(e,f);const M=Zr.dot(Zd),T=Kr.dot(Zd);if(T>=0&&M<=T)return i.copy(f);const R=M*_-p*T;if(R<=0&&_>=0&&T<=0)return d=_/(_-T),i.copy(s).addScaledVector(Kr,d);const S=v*T-M*g;if(S<=0&&g-v>=0&&M-T>=0)return my.subVectors(f,u),d=(g-v)/(g-v+(M-T)),i.copy(u).addScaledVector(my,d);const y=1/(S+R+x);return h=R*y,d=x*y,i.copy(s).addScaledVector(Zr,h).addScaledVector(Kr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Px={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},uc={h:0,s:0,l:0};function $d(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class ye{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const u=e;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Qn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,De.toWorkingColorSpace(this,i),this}setRGB(e,i,s,u=De.workingColorSpace){return this.r=e,this.g=i,this.b=s,De.toWorkingColorSpace(this,u),this}setHSL(e,i,s,u=De.workingColorSpace){if(e=WT(e,1),i=Vn(i,0,1),s=Vn(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,h=2*s-f;this.r=$d(h,f,e+1/3),this.g=$d(h,f,e),this.b=$d(h,f,e-1/3)}return De.toWorkingColorSpace(this,u),this}setStyle(e,i=Qn){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=u[1],d=u[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=u[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Qn){const s=Px[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ca(e.r),this.g=Ca(e.g),this.b=Ca(e.b),this}copyLinearToSRGB(e){return this.r=co(e.r),this.g=co(e.g),this.b=co(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qn){return De.fromWorkingColorSpace(Ln.copy(this),e),Math.round(Vn(Ln.r*255,0,255))*65536+Math.round(Vn(Ln.g*255,0,255))*256+Math.round(Vn(Ln.b*255,0,255))}getHexString(e=Qn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=De.workingColorSpace){De.fromWorkingColorSpace(Ln.copy(this),i);const s=Ln.r,u=Ln.g,f=Ln.b,h=Math.max(s,u,f),d=Math.min(s,u,f);let p,_;const v=(d+h)/2;if(d===h)p=0,_=0;else{const g=h-d;switch(_=v<=.5?g/(h+d):g/(2-h-d),h){case s:p=(u-f)/g+(u<f?6:0);break;case u:p=(f-s)/g+2;break;case f:p=(s-u)/g+4;break}p/=6}return e.h=p,e.s=_,e.l=v,e}getRGB(e,i=De.workingColorSpace){return De.fromWorkingColorSpace(Ln.copy(this),i),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=Qn){De.fromWorkingColorSpace(Ln.copy(this),e);const i=Ln.r,s=Ln.g,u=Ln.b;return e!==Qn?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(u*255)})`}offsetHSL(e,i,s){return this.getHSL(ls),this.setHSL(ls.h+e,ls.s+i,ls.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(ls),e.getHSL(uc);const s=zd(ls.h,uc.h,i),u=zd(ls.s,uc.s,i),f=zd(ls.l,uc.l,i);return this.setHSL(s,u,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,u=this.b,f=e.elements;return this.r=f[0]*i+f[3]*s+f[6]*u,this.g=f[1]*i+f[4]*s+f[7]*u,this.b=f[2]*i+f[5]*s+f[8]*u,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ln=new ye;ye.NAMES=Px;let hb=0;class er extends tr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hb++}),this.uuid=ps(),this.name="",this.blending=lo,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vp,this.blendDst=yp,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$v,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gr,this.stencilZFail=Gr,this.stencilZPass=Gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(s):u&&u.isVector3&&s&&s.isVector3?u.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==lo&&(s.blending=this.blending),this.side!==ms&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==vp&&(s.blendSrc=this.blendSrc),this.blendDst!==yp&&(s.blendDst=this.blendDst),this.blendEquation!==js&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==fo&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$v&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Gr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Gr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function u(f){const h=[];for(const d in f){const p=f[d];delete p.metadata,h.push(p)}return h}if(i){const f=u(e.textures),h=u(e.images);f.length>0&&(s.textures=f),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const u=i.length;s=new Array(u);for(let f=0;f!==u;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Jc extends er{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ea,this.combine=vx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ln=new X,cc=new ne;class Fi{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=im,this.updateRanges=[],this.gpuType=Aa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[e+u]=i.array[s+u];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)cc.fromBufferAttribute(this,i),cc.applyMatrix3(e),this.setXY(i,cc.x,cc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)ln.fromBufferAttribute(this,i),ln.applyMatrix3(e),this.setXYZ(i,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)ln.fromBufferAttribute(this,i),ln.applyMatrix4(e),this.setXYZ(i,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)ln.fromBufferAttribute(this,i),ln.applyNormalMatrix(e),this.setXYZ(i,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)ln.fromBufferAttribute(this,i),ln.transformDirection(e),this.setXYZ(i,ln.x,ln.y,ln.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=$i(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Ge(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=$i(i,this.array)),i}setX(e,i){return this.normalized&&(i=Ge(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=$i(i,this.array)),i}setY(e,i){return this.normalized&&(i=Ge(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=$i(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Ge(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=$i(i,this.array)),i}setW(e,i){return this.normalized&&(i=Ge(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Ge(i,this.array),s=Ge(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,u){return e*=this.itemSize,this.normalized&&(i=Ge(i,this.array),s=Ge(s,this.array),u=Ge(u,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=u,this}setXYZW(e,i,s,u,f){return e*=this.itemSize,this.normalized&&(i=Ge(i,this.array),s=Ge(s,this.array),u=Ge(u,this.array),f=Ge(f,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=u,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==im&&(e.usage=this.usage),e}}class zx extends Fi{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class Ix extends Fi{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class $n extends Fi{constructor(e,i,s){super(new Float32Array(e),i,s)}}let db=0;const Ai=new We,tp=new un,Qr=new X,fi=new Dl,_l=new Dl,Sn=new X;class Ri extends tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:db++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nx(e)?Ix:zx)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new de().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(e),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,i,s){return Ai.makeTranslation(e,i,s),this.applyMatrix4(Ai),this}scale(e,i,s){return Ai.makeScale(e,i,s),this.applyMatrix4(Ai),this}lookAt(e){return tp.lookAt(e),tp.updateMatrix(),this.applyMatrix4(tp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let u=0,f=e.length;u<f;u++){const h=e[u];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new $n(s,3))}else{for(let s=0,u=i.count;s<u;s++){const f=e[s];i.setXYZ(s,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,u=i.length;s<u;s++){const f=i[s];fi.setFromBufferAttribute(f),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kc);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const s=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];_l.setFromBufferAttribute(d),this.morphTargetsRelative?(Sn.addVectors(fi.min,_l.min),fi.expandByPoint(Sn),Sn.addVectors(fi.max,_l.max),fi.expandByPoint(Sn)):(fi.expandByPoint(_l.min),fi.expandByPoint(_l.max))}fi.getCenter(s);let u=0;for(let f=0,h=e.count;f<h;f++)Sn.fromBufferAttribute(e,f),u=Math.max(u,s.distanceToSquared(Sn));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],p=this.morphTargetsRelative;for(let _=0,v=d.count;_<v;_++)Sn.fromBufferAttribute(d,_),p&&(Qr.fromBufferAttribute(e,_),Sn.add(Qr)),u=Math.max(u,s.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,u=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fi(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let H=0;H<s.count;H++)d[H]=new X,p[H]=new X;const _=new X,v=new X,g=new X,x=new ne,M=new ne,T=new ne,R=new X,S=new X;function y(H,w,b){_.fromBufferAttribute(s,H),v.fromBufferAttribute(s,w),g.fromBufferAttribute(s,b),x.fromBufferAttribute(f,H),M.fromBufferAttribute(f,w),T.fromBufferAttribute(f,b),v.sub(_),g.sub(_),M.sub(x),T.sub(x);const F=1/(M.x*T.y-T.x*M.y);isFinite(F)&&(R.copy(v).multiplyScalar(T.y).addScaledVector(g,-M.y).multiplyScalar(F),S.copy(g).multiplyScalar(M.x).addScaledVector(v,-T.x).multiplyScalar(F),d[H].add(R),d[w].add(R),d[b].add(R),p[H].add(S),p[w].add(S),p[b].add(S))}let B=this.groups;B.length===0&&(B=[{start:0,count:e.count}]);for(let H=0,w=B.length;H<w;++H){const b=B[H],F=b.start,it=b.count;for(let st=F,pt=F+it;st<pt;st+=3)y(e.getX(st+0),e.getX(st+1),e.getX(st+2))}const I=new X,U=new X,z=new X,O=new X;function N(H){z.fromBufferAttribute(u,H),O.copy(z);const w=d[H];I.copy(w),I.sub(z.multiplyScalar(z.dot(w))).normalize(),U.crossVectors(O,w);const F=U.dot(p[H])<0?-1:1;h.setXYZW(H,I.x,I.y,I.z,F)}for(let H=0,w=B.length;H<w;++H){const b=B[H],F=b.start,it=b.count;for(let st=F,pt=F+it;st<pt;st+=3)N(e.getX(st+0)),N(e.getX(st+1)),N(e.getX(st+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Fi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let x=0,M=s.count;x<M;x++)s.setXYZ(x,0,0,0);const u=new X,f=new X,h=new X,d=new X,p=new X,_=new X,v=new X,g=new X;if(e)for(let x=0,M=e.count;x<M;x+=3){const T=e.getX(x+0),R=e.getX(x+1),S=e.getX(x+2);u.fromBufferAttribute(i,T),f.fromBufferAttribute(i,R),h.fromBufferAttribute(i,S),v.subVectors(h,f),g.subVectors(u,f),v.cross(g),d.fromBufferAttribute(s,T),p.fromBufferAttribute(s,R),_.fromBufferAttribute(s,S),d.add(v),p.add(v),_.add(v),s.setXYZ(T,d.x,d.y,d.z),s.setXYZ(R,p.x,p.y,p.z),s.setXYZ(S,_.x,_.y,_.z)}else for(let x=0,M=i.count;x<M;x+=3)u.fromBufferAttribute(i,x+0),f.fromBufferAttribute(i,x+1),h.fromBufferAttribute(i,x+2),v.subVectors(h,f),g.subVectors(u,f),v.cross(g),s.setXYZ(x+0,v.x,v.y,v.z),s.setXYZ(x+1,v.x,v.y,v.z),s.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Sn.fromBufferAttribute(e,i),Sn.normalize(),e.setXYZ(i,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(d,p){const _=d.array,v=d.itemSize,g=d.normalized,x=new _.constructor(p.length*v);let M=0,T=0;for(let R=0,S=p.length;R<S;R++){d.isInterleavedBufferAttribute?M=p[R]*d.data.stride+d.offset:M=p[R]*v;for(let y=0;y<v;y++)x[T++]=_[M++]}return new Fi(x,v,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Ri,s=this.index.array,u=this.attributes;for(const d in u){const p=u[d],_=e(p,s);i.setAttribute(d,_)}const f=this.morphAttributes;for(const d in f){const p=[],_=f[d];for(let v=0,g=_.length;v<g;v++){const x=_[v],M=e(x,s);p.push(M)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const _=h[d];i.addGroup(_.start,_.count,_.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const _ in p)p[_]!==void 0&&(e[_]=p[_]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const _=s[p];e.data.attributes[p]=_.toJSON(e.data)}const u={};let f=!1;for(const p in this.morphAttributes){const _=this.morphAttributes[p],v=[];for(let g=0,x=_.length;g<x;g++){const M=_[g];v.push(M.toJSON(e.data))}v.length>0&&(u[p]=v,f=!0)}f&&(e.data.morphAttributes=u,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(i));const u=e.attributes;for(const _ in u){const v=u[_];this.setAttribute(_,v.clone(i))}const f=e.morphAttributes;for(const _ in f){const v=[],g=f[_];for(let x=0,M=g.length;x<M;x++)v.push(g[x].clone(i));this.morphAttributes[_]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let _=0,v=h.length;_<v;_++){const g=h[_];this.addGroup(g.start,g.count,g.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gy=new We,Gs=new Qc,fc=new Kc,_y=new X,hc=new X,dc=new X,pc=new X,ep=new X,mc=new X,vy=new X,gc=new X;class mi extends un{constructor(e=new Ri,i=new Jc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const u=i[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const s=this.geometry,u=s.attributes.position,f=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(u,e);const d=this.morphTargetInfluences;if(f&&d){mc.set(0,0,0);for(let p=0,_=f.length;p<_;p++){const v=d[p],g=f[p];v!==0&&(ep.fromBufferAttribute(g,e),h?mc.addScaledVector(ep,v):mc.addScaledVector(ep.sub(i),v))}i.add(mc)}return i}raycast(e,i){const s=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),fc.copy(s.boundingSphere),fc.applyMatrix4(f),Gs.copy(e.ray).recast(e.near),!(fc.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(fc,_y)===null||Gs.origin.distanceToSquared(_y)>(e.far-e.near)**2))&&(gy.copy(f).invert(),Gs.copy(e.ray).applyMatrix4(gy),!(s.boundingBox!==null&&Gs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Gs)))}_computeIntersections(e,i,s){let u;const f=this.geometry,h=this.material,d=f.index,p=f.attributes.position,_=f.attributes.uv,v=f.attributes.uv1,g=f.attributes.normal,x=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,R=x.length;T<R;T++){const S=x[T],y=h[S.materialIndex],B=Math.max(S.start,M.start),I=Math.min(d.count,Math.min(S.start+S.count,M.start+M.count));for(let U=B,z=I;U<z;U+=3){const O=d.getX(U),N=d.getX(U+1),H=d.getX(U+2);u=_c(this,y,e,s,_,v,g,O,N,H),u&&(u.faceIndex=Math.floor(U/3),u.face.materialIndex=S.materialIndex,i.push(u))}}else{const T=Math.max(0,M.start),R=Math.min(d.count,M.start+M.count);for(let S=T,y=R;S<y;S+=3){const B=d.getX(S),I=d.getX(S+1),U=d.getX(S+2);u=_c(this,h,e,s,_,v,g,B,I,U),u&&(u.faceIndex=Math.floor(S/3),i.push(u))}}else if(p!==void 0)if(Array.isArray(h))for(let T=0,R=x.length;T<R;T++){const S=x[T],y=h[S.materialIndex],B=Math.max(S.start,M.start),I=Math.min(p.count,Math.min(S.start+S.count,M.start+M.count));for(let U=B,z=I;U<z;U+=3){const O=U,N=U+1,H=U+2;u=_c(this,y,e,s,_,v,g,O,N,H),u&&(u.faceIndex=Math.floor(U/3),u.face.materialIndex=S.materialIndex,i.push(u))}}else{const T=Math.max(0,M.start),R=Math.min(p.count,M.start+M.count);for(let S=T,y=R;S<y;S+=3){const B=S,I=S+1,U=S+2;u=_c(this,h,e,s,_,v,g,B,I,U),u&&(u.faceIndex=Math.floor(S/3),i.push(u))}}}}function pb(o,e,i,s,u,f,h,d){let p;if(e.side===Jn?p=s.intersectTriangle(h,f,u,!0,d):p=s.intersectTriangle(u,f,h,e.side===ms,d),p===null)return null;gc.copy(d),gc.applyMatrix4(o.matrixWorld);const _=i.ray.origin.distanceTo(gc);return _<i.near||_>i.far?null:{distance:_,point:gc.clone(),object:o}}function _c(o,e,i,s,u,f,h,d,p,_){o.getVertexPosition(d,hc),o.getVertexPosition(p,dc),o.getVertexPosition(_,pc);const v=pb(o,e,i,s,hc,dc,pc,vy);if(v){const g=new X;pi.getBarycoord(vy,hc,dc,pc,g),u&&(v.uv=pi.getInterpolatedAttribute(u,d,p,_,g,new ne)),f&&(v.uv1=pi.getInterpolatedAttribute(f,d,p,_,g,new ne)),h&&(v.normal=pi.getInterpolatedAttribute(h,d,p,_,g,new X),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const x={a:d,b:p,c:_,normal:new X,materialIndex:0};pi.getNormal(hc,dc,pc,x.normal),v.face=x,v.barycoord=g}return v}class yo extends Ri{constructor(e=1,i=1,s=1,u=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:u,heightSegments:f,depthSegments:h};const d=this;u=Math.floor(u),f=Math.floor(f),h=Math.floor(h);const p=[],_=[],v=[],g=[];let x=0,M=0;T("z","y","x",-1,-1,s,i,e,h,f,0),T("z","y","x",1,-1,s,i,-e,h,f,1),T("x","z","y",1,1,e,s,i,u,h,2),T("x","z","y",1,-1,e,s,-i,u,h,3),T("x","y","z",1,-1,e,i,s,u,f,4),T("x","y","z",-1,-1,e,i,-s,u,f,5),this.setIndex(p),this.setAttribute("position",new $n(_,3)),this.setAttribute("normal",new $n(v,3)),this.setAttribute("uv",new $n(g,2));function T(R,S,y,B,I,U,z,O,N,H,w){const b=U/N,F=z/H,it=U/2,st=z/2,pt=O/2,ht=N+1,k=H+1;let ot=0,J=0;const xt=new X;for(let St=0;St<k;St++){const Vt=St*F-st;for(let ae=0;ae<ht;ae++){const ve=ae*b-it;xt[R]=ve*B,xt[S]=Vt*I,xt[y]=pt,_.push(xt.x,xt.y,xt.z),xt[R]=0,xt[S]=0,xt[y]=O>0?1:-1,v.push(xt.x,xt.y,xt.z),g.push(ae/N),g.push(1-St/H),ot+=1}}for(let St=0;St<H;St++)for(let Vt=0;Vt<N;Vt++){const ae=x+Vt+ht*St,ve=x+Vt+ht*(St+1),D=x+(Vt+1)+ht*(St+1),q=x+(Vt+1)+ht*St;p.push(ae,ve,q),p.push(ve,D,q),J+=6}d.addGroup(M,J,w),M+=J,x+=ot}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function _o(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const u=o[i][s];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=u.clone():Array.isArray(u)?e[i][s]=u.slice():e[i][s]=u}}return e}function Gn(o){const e={};for(let i=0;i<o.length;i++){const s=_o(o[i]);for(const u in s)e[u]=s[u]}return e}function mb(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Bx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:De.workingColorSpace}const gb={clone:_o,merge:Gn};var _b=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gs extends er{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_b,this.fragmentShader=vb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_o(e.uniforms),this.uniformsGroups=mb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const u in this.uniforms){const h=this.uniforms[u].value;h&&h.isTexture?i.uniforms[u]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[u]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[u]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[u]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[u]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[u]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[u]={type:"m4",value:h.toArray()}:i.uniforms[u]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const u in this.extensions)this.extensions[u]===!0&&(s[u]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class Fx extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Ra}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const us=new X,yy=new ne,xy=new ne;class di extends Fx{constructor(e=50,i=1,s=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=u,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=am*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(bl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return am*2*Math.atan(Math.tan(bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,i){return this.getViewBounds(e,yy,xy),i.subVectors(xy,yy)}setViewOffset(e,i,s,u,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(bl*.5*this.fov)/this.zoom,s=2*i,u=this.aspect*s,f=-.5*u;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,_=h.fullHeight;f+=h.offsetX*u/p,i-=h.offsetY*s/_,u*=h.width/p,s*=h.height/_}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Jr=-90,$r=1;class yb extends un{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new di(Jr,$r,e,i);u.layers=this.layers,this.add(u);const f=new di(Jr,$r,e,i);f.layers=this.layers,this.add(f);const h=new di(Jr,$r,e,i);h.layers=this.layers,this.add(h);const d=new di(Jr,$r,e,i);d.layers=this.layers,this.add(d);const p=new di(Jr,$r,e,i);p.layers=this.layers,this.add(p);const _=new di(Jr,$r,e,i);_.layers=this.layers,this.add(_)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,u,f,h,d,p]=i;for(const _ of i)this.remove(_);if(e===Ra)s.up.set(0,1,0),s.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Vc)s.up.set(0,-1,0),s.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const _ of i)this.add(_),_.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:u}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,p,_,v]=this.children,g=e.getRenderTarget(),x=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const R=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,u),e.render(i,f),e.setRenderTarget(s,1,u),e.render(i,h),e.setRenderTarget(s,2,u),e.render(i,d),e.setRenderTarget(s,3,u),e.render(i,p),e.setRenderTarget(s,4,u),e.render(i,_),s.texture.generateMipmaps=R,e.setRenderTarget(s,5,u),e.render(i,v),e.setRenderTarget(g,x,M),e.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class Hx extends Xn{constructor(e,i,s,u,f,h,d,p,_,v){e=e!==void 0?e:[],i=i!==void 0?i:ho,super(e,i,s,u,f,h,d,p,_,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class xb extends Js{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},u=[s,s,s,s,s,s];this.texture=new Hx(u,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:ta}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new yo(5,5,5),f=new gs({name:"CubemapFromEquirect",uniforms:_o(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Jn,blending:hs});f.uniforms.tEquirect.value=i;const h=new mi(u,f),d=i.minFilter;return i.minFilter===Ks&&(i.minFilter=ta),new yb(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i,s,u){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,u);e.setRenderTarget(f)}}const np=new X,Sb=new X,Mb=new de;class cs{constructor(e=new X(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,u){return this.normal.set(e,i,s),this.constant=u,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const u=np.subVectors(s,i).cross(Sb.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(u,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(np),u=this.normal.dot(s);if(u===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:i.copy(e.start).addScaledVector(s,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||Mb.getNormalMatrix(e),u=this.coplanarPoint(np).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-u.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Vs=new Kc,vc=new X;class ym{constructor(e=new cs,i=new cs,s=new cs,u=new cs,f=new cs,h=new cs){this.planes=[e,i,s,u,f,h]}set(e,i,s,u,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(u),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Ra){const s=this.planes,u=e.elements,f=u[0],h=u[1],d=u[2],p=u[3],_=u[4],v=u[5],g=u[6],x=u[7],M=u[8],T=u[9],R=u[10],S=u[11],y=u[12],B=u[13],I=u[14],U=u[15];if(s[0].setComponents(p-f,x-_,S-M,U-y).normalize(),s[1].setComponents(p+f,x+_,S+M,U+y).normalize(),s[2].setComponents(p+h,x+v,S+T,U+B).normalize(),s[3].setComponents(p-h,x-v,S-T,U-B).normalize(),s[4].setComponents(p-d,x-g,S-R,U-I).normalize(),i===Ra)s[5].setComponents(p+d,x+g,S+R,U+I).normalize();else if(i===Vc)s[5].setComponents(d,g,R,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Vs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(e){return Vs.center.set(0,0,0),Vs.radius=.7071067811865476,Vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(e){const i=this.planes,s=e.center,u=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<u)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const u=i[s];if(vc.x=u.normal.x>0?e.max.x:e.min.x,vc.y=u.normal.y>0?e.max.y:e.min.y,vc.z=u.normal.z>0?e.max.z:e.min.z,u.distanceToPoint(vc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Gx(){let o=null,e=!1,i=null,s=null;function u(f,h){i(f,h),s=o.requestAnimationFrame(u)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(u),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function Eb(o){const e=new WeakMap;function i(d,p){const _=d.array,v=d.usage,g=_.byteLength,x=o.createBuffer();o.bindBuffer(p,x),o.bufferData(p,_,v),d.onUploadCallback();let M;if(_ instanceof Float32Array)M=o.FLOAT;else if(_ instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(_ instanceof Int16Array)M=o.SHORT;else if(_ instanceof Uint32Array)M=o.UNSIGNED_INT;else if(_ instanceof Int32Array)M=o.INT;else if(_ instanceof Int8Array)M=o.BYTE;else if(_ instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(_ instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+_);return{buffer:x,type:M,bytesPerElement:_.BYTES_PER_ELEMENT,version:d.version,size:g}}function s(d,p,_){const v=p.array,g=p.updateRanges;if(o.bindBuffer(_,d),g.length===0)o.bufferSubData(_,0,v);else{g.sort((M,T)=>M.start-T.start);let x=0;for(let M=1;M<g.length;M++){const T=g[x],R=g[M];R.start<=T.start+T.count+1?T.count=Math.max(T.count,R.start+R.count-T.start):(++x,g[x]=R)}g.length=x+1;for(let M=0,T=g.length;M<T;M++){const R=g[M];o.bufferSubData(_,R.start*v.BYTES_PER_ELEMENT,v,R.start,R.count)}p.clearUpdateRanges()}p.onUploadCallback()}function u(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const _=e.get(d);if(_===void 0)e.set(d,i(d,p));else if(_.version<d.version){if(_.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(_.buffer,d,p),_.version=d.version}}return{get:u,remove:f,update:h}}class Ul extends Ri{constructor(e=1,i=1,s=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:u};const f=e/2,h=i/2,d=Math.floor(s),p=Math.floor(u),_=d+1,v=p+1,g=e/d,x=i/p,M=[],T=[],R=[],S=[];for(let y=0;y<v;y++){const B=y*x-h;for(let I=0;I<_;I++){const U=I*g-f;T.push(U,-B,0),R.push(0,0,1),S.push(I/d),S.push(1-y/p)}}for(let y=0;y<p;y++)for(let B=0;B<d;B++){const I=B+_*y,U=B+_*(y+1),z=B+1+_*(y+1),O=B+1+_*y;M.push(I,U,O),M.push(U,z,O)}this.setIndex(M),this.setAttribute("position",new $n(T,3)),this.setAttribute("normal",new $n(R,3)),this.setAttribute("uv",new $n(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ul(e.width,e.height,e.widthSegments,e.heightSegments)}}var Tb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bb=`#ifdef USE_ALPHAHASH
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
#endif`,Ab=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Db=`#ifdef USE_AOMAP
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
#endif`,Ub=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nb=`#ifdef USE_BATCHING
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
#endif`,Lb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ob=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ib=`#ifdef USE_IRIDESCENCE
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
#endif`,Bb=`#ifdef USE_BUMPMAP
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
#endif`,Fb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jb=`#define PI 3.141592653589793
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
} // validated`,Wb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zb=`vec3 transformedNormal = objectNormal;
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
#endif`,Kb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$b=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t1="gl_FragColor = linearToOutputTexel( gl_FragColor );",e1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n1=`#ifdef USE_ENVMAP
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
#endif`,i1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,a1=`#ifdef USE_ENVMAP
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
#endif`,s1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r1=`#ifdef USE_ENVMAP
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
#endif`,o1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f1=`#ifdef USE_GRADIENTMAP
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
}`,h1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m1=`uniform bool receiveShadow;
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
#endif`,g1=`#ifdef USE_ENVMAP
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
#endif`,_1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S1=`PhysicalMaterial material;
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
#endif`,M1=`struct PhysicalMaterial {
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
}`,E1=`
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
#endif`,T1=`#if defined( RE_IndirectDiffuse )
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
#endif`,b1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,A1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,U1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,L1=`#if defined( USE_POINTS_UV )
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
#endif`,O1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,B1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F1=`#ifdef USE_MORPHTARGETS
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
#endif`,H1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,X1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,q1=`#ifdef USE_NORMALMAP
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
#endif`,j1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,W1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,K1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,aA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,rA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lA=`float getShadowMask() {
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
}`,uA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cA=`#ifdef USE_SKINNING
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
#endif`,fA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hA=`#ifdef USE_SKINNING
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
#endif`,dA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_A=`#ifdef USE_TRANSMISSION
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
#endif`,vA=`#ifdef USE_TRANSMISSION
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
#endif`,yA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const EA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,TA=`uniform sampler2D t2D;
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
}`,bA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,RA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wA=`#include <common>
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
}`,DA=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,UA=`#define DISTANCE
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
}`,NA=`#define DISTANCE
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
}`,LA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,OA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PA=`uniform float scale;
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
}`,zA=`uniform vec3 diffuse;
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
}`,IA=`#include <common>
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
}`,BA=`uniform vec3 diffuse;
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
}`,FA=`#define LAMBERT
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
}`,HA=`#define LAMBERT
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
}`,GA=`#define MATCAP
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
}`,VA=`#define MATCAP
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
}`,XA=`#define NORMAL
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
}`,kA=`#define NORMAL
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
}`,YA=`#define PHONG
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
}`,qA=`#define PHONG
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
}`,jA=`#define STANDARD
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
}`,WA=`#define STANDARD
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
}`,ZA=`#define TOON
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
}`,KA=`#define TOON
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
}`,QA=`uniform float size;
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
}`,JA=`uniform vec3 diffuse;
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
}`,$A=`#include <common>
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
}`,tR=`uniform vec3 color;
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
}`,eR=`uniform float rotation;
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
}`,nR=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:Tb,alphahash_pars_fragment:bb,alphamap_fragment:Ab,alphamap_pars_fragment:Rb,alphatest_fragment:Cb,alphatest_pars_fragment:wb,aomap_fragment:Db,aomap_pars_fragment:Ub,batching_pars_vertex:Nb,batching_vertex:Lb,begin_vertex:Ob,beginnormal_vertex:Pb,bsdfs:zb,iridescence_fragment:Ib,bumpmap_pars_fragment:Bb,clipping_planes_fragment:Fb,clipping_planes_pars_fragment:Hb,clipping_planes_pars_vertex:Gb,clipping_planes_vertex:Vb,color_fragment:Xb,color_pars_fragment:kb,color_pars_vertex:Yb,color_vertex:qb,common:jb,cube_uv_reflection_fragment:Wb,defaultnormal_vertex:Zb,displacementmap_pars_vertex:Kb,displacementmap_vertex:Qb,emissivemap_fragment:Jb,emissivemap_pars_fragment:$b,colorspace_fragment:t1,colorspace_pars_fragment:e1,envmap_fragment:n1,envmap_common_pars_fragment:i1,envmap_pars_fragment:a1,envmap_pars_vertex:s1,envmap_physical_pars_fragment:g1,envmap_vertex:r1,fog_vertex:o1,fog_pars_vertex:l1,fog_fragment:u1,fog_pars_fragment:c1,gradientmap_pars_fragment:f1,lightmap_pars_fragment:h1,lights_lambert_fragment:d1,lights_lambert_pars_fragment:p1,lights_pars_begin:m1,lights_toon_fragment:_1,lights_toon_pars_fragment:v1,lights_phong_fragment:y1,lights_phong_pars_fragment:x1,lights_physical_fragment:S1,lights_physical_pars_fragment:M1,lights_fragment_begin:E1,lights_fragment_maps:T1,lights_fragment_end:b1,logdepthbuf_fragment:A1,logdepthbuf_pars_fragment:R1,logdepthbuf_pars_vertex:C1,logdepthbuf_vertex:w1,map_fragment:D1,map_pars_fragment:U1,map_particle_fragment:N1,map_particle_pars_fragment:L1,metalnessmap_fragment:O1,metalnessmap_pars_fragment:P1,morphinstance_vertex:z1,morphcolor_vertex:I1,morphnormal_vertex:B1,morphtarget_pars_vertex:F1,morphtarget_vertex:H1,normal_fragment_begin:G1,normal_fragment_maps:V1,normal_pars_fragment:X1,normal_pars_vertex:k1,normal_vertex:Y1,normalmap_pars_fragment:q1,clearcoat_normal_fragment_begin:j1,clearcoat_normal_fragment_maps:W1,clearcoat_pars_fragment:Z1,iridescence_pars_fragment:K1,opaque_fragment:Q1,packing:J1,premultiplied_alpha_fragment:$1,project_vertex:tA,dithering_fragment:eA,dithering_pars_fragment:nA,roughnessmap_fragment:iA,roughnessmap_pars_fragment:aA,shadowmap_pars_fragment:sA,shadowmap_pars_vertex:rA,shadowmap_vertex:oA,shadowmask_pars_fragment:lA,skinbase_vertex:uA,skinning_pars_vertex:cA,skinning_vertex:fA,skinnormal_vertex:hA,specularmap_fragment:dA,specularmap_pars_fragment:pA,tonemapping_fragment:mA,tonemapping_pars_fragment:gA,transmission_fragment:_A,transmission_pars_fragment:vA,uv_pars_fragment:yA,uv_pars_vertex:xA,uv_vertex:SA,worldpos_vertex:MA,background_vert:EA,background_frag:TA,backgroundCube_vert:bA,backgroundCube_frag:AA,cube_vert:RA,cube_frag:CA,depth_vert:wA,depth_frag:DA,distanceRGBA_vert:UA,distanceRGBA_frag:NA,equirect_vert:LA,equirect_frag:OA,linedashed_vert:PA,linedashed_frag:zA,meshbasic_vert:IA,meshbasic_frag:BA,meshlambert_vert:FA,meshlambert_frag:HA,meshmatcap_vert:GA,meshmatcap_frag:VA,meshnormal_vert:XA,meshnormal_frag:kA,meshphong_vert:YA,meshphong_frag:qA,meshphysical_vert:jA,meshphysical_frag:WA,meshtoon_vert:ZA,meshtoon_frag:KA,points_vert:QA,points_frag:JA,shadow_vert:$A,shadow_frag:tR,sprite_vert:eR,sprite_frag:nR},It={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Ji={basic:{uniforms:Gn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:Gn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new ye(0)}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:Gn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:Gn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:Gn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new ye(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:Gn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:Gn([It.points,It.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:Gn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:Gn([It.common,It.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:Gn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:Gn([It.sprite,It.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distanceRGBA:{uniforms:Gn([It.common,It.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distanceRGBA_vert,fragmentShader:me.distanceRGBA_frag},shadow:{uniforms:Gn([It.lights,It.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Ji.physical={uniforms:Gn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};const yc={r:0,b:0,g:0},Xs=new ea,iR=new We;function aR(o,e,i,s,u,f,h){const d=new ye(0);let p=f===!0?0:1,_,v,g=null,x=0,M=null;function T(B){let I=B.isScene===!0?B.background:null;return I&&I.isTexture&&(I=(B.backgroundBlurriness>0?i:e).get(I)),I}function R(B){let I=!1;const U=T(B);U===null?y(d,p):U&&U.isColor&&(y(U,1),I=!0);const z=o.xr.getEnvironmentBlendMode();z==="additive"?s.buffers.color.setClear(0,0,0,1,h):z==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||I)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(B,I){const U=T(I);U&&(U.isCubeTexture||U.mapping===Wc)?(v===void 0&&(v=new mi(new yo(1,1,1),new gs({name:"BackgroundCubeMaterial",uniforms:_o(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(z,O,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(v)),Xs.copy(I.backgroundRotation),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),v.material.uniforms.envMap.value=U,v.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(iR.makeRotationFromEuler(Xs)),v.material.toneMapped=De.getTransfer(U.colorSpace)!==He,(g!==U||x!==U.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,g=U,x=U.version,M=o.toneMapping),v.layers.enableAll(),B.unshift(v,v.geometry,v.material,0,0,null)):U&&U.isTexture&&(_===void 0&&(_=new mi(new Ul(2,2),new gs({name:"BackgroundMaterial",uniforms:_o(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1})),_.geometry.deleteAttribute("normal"),Object.defineProperty(_.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(_)),_.material.uniforms.t2D.value=U,_.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,_.material.toneMapped=De.getTransfer(U.colorSpace)!==He,U.matrixAutoUpdate===!0&&U.updateMatrix(),_.material.uniforms.uvTransform.value.copy(U.matrix),(g!==U||x!==U.version||M!==o.toneMapping)&&(_.material.needsUpdate=!0,g=U,x=U.version,M=o.toneMapping),_.layers.enableAll(),B.unshift(_,_.geometry,_.material,0,0,null))}function y(B,I){B.getRGB(yc,Bx(o)),s.buffers.color.setClear(yc.r,yc.g,yc.b,I,h)}return{getClearColor:function(){return d},setClearColor:function(B,I=1){d.set(B),p=I,y(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(B){p=B,y(d,p)},render:R,addToRenderList:S}}function sR(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},u=x(null);let f=u,h=!1;function d(b,F,it,st,pt){let ht=!1;const k=g(st,it,F);f!==k&&(f=k,_(f.object)),ht=M(b,st,it,pt),ht&&T(b,st,it,pt),pt!==null&&e.update(pt,o.ELEMENT_ARRAY_BUFFER),(ht||h)&&(h=!1,U(b,F,it,st),pt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(pt).buffer))}function p(){return o.createVertexArray()}function _(b){return o.bindVertexArray(b)}function v(b){return o.deleteVertexArray(b)}function g(b,F,it){const st=it.wireframe===!0;let pt=s[b.id];pt===void 0&&(pt={},s[b.id]=pt);let ht=pt[F.id];ht===void 0&&(ht={},pt[F.id]=ht);let k=ht[st];return k===void 0&&(k=x(p()),ht[st]=k),k}function x(b){const F=[],it=[],st=[];for(let pt=0;pt<i;pt++)F[pt]=0,it[pt]=0,st[pt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:it,attributeDivisors:st,object:b,attributes:{},index:null}}function M(b,F,it,st){const pt=f.attributes,ht=F.attributes;let k=0;const ot=it.getAttributes();for(const J in ot)if(ot[J].location>=0){const St=pt[J];let Vt=ht[J];if(Vt===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(Vt=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(Vt=b.instanceColor)),St===void 0||St.attribute!==Vt||Vt&&St.data!==Vt.data)return!0;k++}return f.attributesNum!==k||f.index!==st}function T(b,F,it,st){const pt={},ht=F.attributes;let k=0;const ot=it.getAttributes();for(const J in ot)if(ot[J].location>=0){let St=ht[J];St===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(St=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(St=b.instanceColor));const Vt={};Vt.attribute=St,St&&St.data&&(Vt.data=St.data),pt[J]=Vt,k++}f.attributes=pt,f.attributesNum=k,f.index=st}function R(){const b=f.newAttributes;for(let F=0,it=b.length;F<it;F++)b[F]=0}function S(b){y(b,0)}function y(b,F){const it=f.newAttributes,st=f.enabledAttributes,pt=f.attributeDivisors;it[b]=1,st[b]===0&&(o.enableVertexAttribArray(b),st[b]=1),pt[b]!==F&&(o.vertexAttribDivisor(b,F),pt[b]=F)}function B(){const b=f.newAttributes,F=f.enabledAttributes;for(let it=0,st=F.length;it<st;it++)F[it]!==b[it]&&(o.disableVertexAttribArray(it),F[it]=0)}function I(b,F,it,st,pt,ht,k){k===!0?o.vertexAttribIPointer(b,F,it,pt,ht):o.vertexAttribPointer(b,F,it,st,pt,ht)}function U(b,F,it,st){R();const pt=st.attributes,ht=it.getAttributes(),k=F.defaultAttributeValues;for(const ot in ht){const J=ht[ot];if(J.location>=0){let xt=pt[ot];if(xt===void 0&&(ot==="instanceMatrix"&&b.instanceMatrix&&(xt=b.instanceMatrix),ot==="instanceColor"&&b.instanceColor&&(xt=b.instanceColor)),xt!==void 0){const St=xt.normalized,Vt=xt.itemSize,ae=e.get(xt);if(ae===void 0)continue;const ve=ae.buffer,D=ae.type,q=ae.bytesPerElement,vt=D===o.INT||D===o.UNSIGNED_INT||xt.gpuType===hm;if(xt.isInterleavedBufferAttribute){const ft=xt.data,Ct=ft.stride,Nt=xt.offset;if(ft.isInstancedInterleavedBuffer){for(let Gt=0;Gt<J.locationSize;Gt++)y(J.location+Gt,ft.meshPerAttribute);b.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Gt=0;Gt<J.locationSize;Gt++)S(J.location+Gt);o.bindBuffer(o.ARRAY_BUFFER,ve);for(let Gt=0;Gt<J.locationSize;Gt++)I(J.location+Gt,Vt/J.locationSize,D,St,Ct*q,(Nt+Vt/J.locationSize*Gt)*q,vt)}else{if(xt.isInstancedBufferAttribute){for(let ft=0;ft<J.locationSize;ft++)y(J.location+ft,xt.meshPerAttribute);b.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let ft=0;ft<J.locationSize;ft++)S(J.location+ft);o.bindBuffer(o.ARRAY_BUFFER,ve);for(let ft=0;ft<J.locationSize;ft++)I(J.location+ft,Vt/J.locationSize,D,St,Vt*q,Vt/J.locationSize*ft*q,vt)}}else if(k!==void 0){const St=k[ot];if(St!==void 0)switch(St.length){case 2:o.vertexAttrib2fv(J.location,St);break;case 3:o.vertexAttrib3fv(J.location,St);break;case 4:o.vertexAttrib4fv(J.location,St);break;default:o.vertexAttrib1fv(J.location,St)}}}}B()}function z(){H();for(const b in s){const F=s[b];for(const it in F){const st=F[it];for(const pt in st)v(st[pt].object),delete st[pt];delete F[it]}delete s[b]}}function O(b){if(s[b.id]===void 0)return;const F=s[b.id];for(const it in F){const st=F[it];for(const pt in st)v(st[pt].object),delete st[pt];delete F[it]}delete s[b.id]}function N(b){for(const F in s){const it=s[F];if(it[b.id]===void 0)continue;const st=it[b.id];for(const pt in st)v(st[pt].object),delete st[pt];delete it[b.id]}}function H(){w(),h=!0,f!==u&&(f=u,_(f.object))}function w(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:d,reset:H,resetDefaultState:w,dispose:z,releaseStatesOfGeometry:O,releaseStatesOfProgram:N,initAttributes:R,enableAttribute:S,disableUnusedAttributes:B}}function rR(o,e,i){let s;function u(_){s=_}function f(_,v){o.drawArrays(s,_,v),i.update(v,s,1)}function h(_,v,g){g!==0&&(o.drawArraysInstanced(s,_,v,g),i.update(v,s,g))}function d(_,v,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,_,0,v,0,g);let M=0;for(let T=0;T<g;T++)M+=v[T];i.update(M,s,1)}function p(_,v,g,x){if(g===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let T=0;T<_.length;T++)h(_[T],v[T],x[T]);else{M.multiDrawArraysInstancedWEBGL(s,_,0,v,0,x,0,g);let T=0;for(let R=0;R<g;R++)T+=v[R]*x[R];i.update(T,s,1)}}this.setMode=u,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function oR(o,e,i,s){let u;function f(){if(u!==void 0)return u;if(e.has("EXT_texture_filter_anisotropic")===!0){const N=e.get("EXT_texture_filter_anisotropic");u=o.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function h(N){return!(N!==Ii&&s.convert(N)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(N){const H=N===wl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==wa&&s.convert(N)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==Aa&&!H)}function p(N){if(N==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let _=i.precision!==void 0?i.precision:"highp";const v=p(_);v!==_&&(console.warn("THREE.WebGLRenderer:",_,"not supported, using",v,"instead."),_=v);const g=i.logarithmicDepthBuffer===!0,x=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),B=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),I=o.getParameter(o.MAX_VARYING_VECTORS),U=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),z=T>0,O=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:_,logarithmicDepthBuffer:g,reverseDepthBuffer:x,maxTextures:M,maxVertexTextures:T,maxTextureSize:R,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:B,maxVaryings:I,maxFragmentUniforms:U,vertexTextures:z,maxSamples:O}}function lR(o){const e=this;let i=null,s=0,u=!1,f=!1;const h=new cs,d=new de,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,x){const M=g.length!==0||x||s!==0||u;return u=x,s=g.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(g,x){i=v(g,x,0)},this.setState=function(g,x,M){const T=g.clippingPlanes,R=g.clipIntersection,S=g.clipShadows,y=o.get(g);if(!u||T===null||T.length===0||f&&!S)f?v(null):_();else{const B=f?0:s,I=B*4;let U=y.clippingState||null;p.value=U,U=v(T,x,I,M);for(let z=0;z!==I;++z)U[z]=i[z];y.clippingState=U,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=B}};function _(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(g,x,M,T){const R=g!==null?g.length:0;let S=null;if(R!==0){if(S=p.value,T!==!0||S===null){const y=M+R*4,B=x.matrixWorldInverse;d.getNormalMatrix(B),(S===null||S.length<y)&&(S=new Float32Array(y));for(let I=0,U=M;I!==R;++I,U+=4)h.copy(g[I]).applyMatrix4(B,d),h.normal.toArray(S,U),S[U+3]=h.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,S}}function uR(o){let e=new WeakMap;function i(h,d){return d===Rp?h.mapping=ho:d===Cp&&(h.mapping=po),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===Rp||d===Cp)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const _=new xb(p.height);return _.fromEquirectangularTexture(o,h),e.set(h,_),h.addEventListener("dispose",u),i(_.texture,h.mapping)}else return null}}return h}function u(h){const d=h.target;d.removeEventListener("dispose",u);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){e=new WeakMap}return{get:s,dispose:f}}class Al extends Fx{constructor(e=-1,i=1,s=1,u=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=u,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,u,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=s-e,h=s+e,d=u+i,p=u-i;if(this.view!==null&&this.view.enabled){const _=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=_*this.view.offsetX,h=f+_*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const ro=4,Sy=[.125,.215,.35,.446,.526,.582],Ws=20,ip=new Al,My=new ye;let ap=null,sp=0,rp=0,op=!1;const qs=(1+Math.sqrt(5))/2,to=1/qs,Ey=[new X(-qs,to,0),new X(qs,to,0),new X(-to,0,qs),new X(to,0,qs),new X(0,qs,-to),new X(0,qs,to),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)];class Ty{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,u=100){ap=this._renderer.getRenderTarget(),sp=this._renderer.getActiveCubeFace(),rp=this._renderer.getActiveMipmapLevel(),op=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(e,s,u,f),i>0&&this._blur(f,0,0,i),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ry(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ay(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ap,sp,rp),this._renderer.xr.enabled=op,e.scissorTest=!1,xc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===ho||e.mapping===po?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ap=this._renderer.getRenderTarget(),sp=this._renderer.getActiveCubeFace(),rp=this._renderer.getActiveMipmapLevel(),op=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:ta,minFilter:ta,generateMipmaps:!1,type:wl,format:Ii,colorSpace:vo,depthBuffer:!1},u=by(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=by(e,i,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cR(f)),this._blurMaterial=fR(f,e,i)}return u}_compileMaterial(e){const i=new mi(this._lodPlanes[0],e);this._renderer.compile(i,ip)}_sceneToCubeUV(e,i,s,u){const d=new di(90,1,i,s),p=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],v=this._renderer,g=v.autoClear,x=v.toneMapping;v.getClearColor(My),v.toneMapping=ds,v.autoClear=!1;const M=new Jc({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1}),T=new mi(new yo,M);let R=!1;const S=e.background;S?S.isColor&&(M.color.copy(S),e.background=null,R=!0):(M.color.copy(My),R=!0);for(let y=0;y<6;y++){const B=y%3;B===0?(d.up.set(0,p[y],0),d.lookAt(_[y],0,0)):B===1?(d.up.set(0,0,p[y]),d.lookAt(0,_[y],0)):(d.up.set(0,p[y],0),d.lookAt(0,0,_[y]));const I=this._cubeSize;xc(u,B*I,y>2?I:0,I,I),v.setRenderTarget(u),R&&v.render(T,d),v.render(e,d)}T.geometry.dispose(),T.material.dispose(),v.toneMapping=x,v.autoClear=g,e.background=S}_textureToCubeUV(e,i){const s=this._renderer,u=e.mapping===ho||e.mapping===po;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ry()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ay());const f=u?this._cubemapMaterial:this._equirectMaterial,h=new mi(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=e;const p=this._cubeSize;xc(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(h,ip)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const u=this._lodPlanes.length;for(let f=1;f<u;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=Ey[(u-f-1)%Ey.length];this._blur(e,f-1,f,h,d)}i.autoClear=s}_blur(e,i,s,u,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,u,"latitudinal",f),this._halfBlur(h,e,s,s,u,"longitudinal",f)}_halfBlur(e,i,s,u,f,h,d){const p=this._renderer,_=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,g=new mi(this._lodPlanes[u],_),x=_.uniforms,M=this._sizeLods[s]-1,T=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Ws-1),R=f/T,S=isFinite(f)?1+Math.floor(v*R):Ws;S>Ws&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Ws}`);const y=[];let B=0;for(let N=0;N<Ws;++N){const H=N/R,w=Math.exp(-H*H/2);y.push(w),N===0?B+=w:N<S&&(B+=2*w)}for(let N=0;N<y.length;N++)y[N]=y[N]/B;x.envMap.value=e.texture,x.samples.value=S,x.weights.value=y,x.latitudinal.value=h==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:I}=this;x.dTheta.value=T,x.mipInt.value=I-s;const U=this._sizeLods[u],z=3*U*(u>I-ro?u-I+ro:0),O=4*(this._cubeSize-U);xc(i,z,O,3*U,2*U),p.setRenderTarget(i),p.render(g,ip)}}function cR(o){const e=[],i=[],s=[];let u=o;const f=o-ro+1+Sy.length;for(let h=0;h<f;h++){const d=Math.pow(2,u);i.push(d);let p=1/d;h>o-ro?p=Sy[h-o+ro-1]:h===0&&(p=0),s.push(p);const _=1/(d-2),v=-_,g=1+_,x=[v,v,g,v,g,g,v,v,g,g,v,g],M=6,T=6,R=3,S=2,y=1,B=new Float32Array(R*T*M),I=new Float32Array(S*T*M),U=new Float32Array(y*T*M);for(let O=0;O<M;O++){const N=O%3*2/3-1,H=O>2?0:-1,w=[N,H,0,N+2/3,H,0,N+2/3,H+1,0,N,H,0,N+2/3,H+1,0,N,H+1,0];B.set(w,R*T*O),I.set(x,S*T*O);const b=[O,O,O,O,O,O];U.set(b,y*T*O)}const z=new Ri;z.setAttribute("position",new Fi(B,R)),z.setAttribute("uv",new Fi(I,S)),z.setAttribute("faceIndex",new Fi(U,y)),e.push(z),u>ro&&u--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function by(o,e,i){const s=new Js(o,e,i);return s.texture.mapping=Wc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function xc(o,e,i,s,u){o.viewport.set(e,i,s,u),o.scissor.set(e,i,s,u)}function fR(o,e,i){const s=new Float32Array(Ws),u=new X(0,1,0);return new gs({name:"SphericalGaussianBlur",defines:{n:Ws,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:xm(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Ay(){return new gs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xm(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Ry(){return new gs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function xm(){return`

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
	`}function hR(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const p=d.mapping,_=p===Rp||p===Cp,v=p===ho||p===po;if(_||v){let g=e.get(d);const x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new Ty(o)),g=_?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const M=d.image;return _&&M&&M.height>0||v&&M&&u(M)?(i===null&&(i=new Ty(o)),g=_?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",f),g.texture):null}}}return d}function u(d){let p=0;const _=6;for(let v=0;v<_;v++)d[v]!==void 0&&p++;return p===_}function f(d){const p=d.target;p.removeEventListener("dispose",f);const _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function dR(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let u;switch(s){case"WEBGL_depth_texture":u=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":u=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":u=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":u=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:u=o.getExtension(s)}return e[s]=u,u}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const u=i(s);return u===null&&Ml("THREE.WebGLRenderer: "+s+" extension not supported."),u}}}function pR(o,e,i,s){const u={},f=new WeakMap;function h(g){const x=g.target;x.index!==null&&e.remove(x.index);for(const T in x.attributes)e.remove(x.attributes[T]);for(const T in x.morphAttributes){const R=x.morphAttributes[T];for(let S=0,y=R.length;S<y;S++)e.remove(R[S])}x.removeEventListener("dispose",h),delete u[x.id];const M=f.get(x);M&&(e.remove(M),f.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function d(g,x){return u[x.id]===!0||(x.addEventListener("dispose",h),u[x.id]=!0,i.memory.geometries++),x}function p(g){const x=g.attributes;for(const T in x)e.update(x[T],o.ARRAY_BUFFER);const M=g.morphAttributes;for(const T in M){const R=M[T];for(let S=0,y=R.length;S<y;S++)e.update(R[S],o.ARRAY_BUFFER)}}function _(g){const x=[],M=g.index,T=g.attributes.position;let R=0;if(M!==null){const B=M.array;R=M.version;for(let I=0,U=B.length;I<U;I+=3){const z=B[I+0],O=B[I+1],N=B[I+2];x.push(z,O,O,N,N,z)}}else if(T!==void 0){const B=T.array;R=T.version;for(let I=0,U=B.length/3-1;I<U;I+=3){const z=I+0,O=I+1,N=I+2;x.push(z,O,O,N,N,z)}}else return;const S=new(Nx(x)?Ix:zx)(x,1);S.version=R;const y=f.get(g);y&&e.remove(y),f.set(g,S)}function v(g){const x=f.get(g);if(x){const M=g.index;M!==null&&x.version<M.version&&_(g)}else _(g);return f.get(g)}return{get:d,update:p,getWireframeAttribute:v}}function mR(o,e,i){let s;function u(x){s=x}let f,h;function d(x){f=x.type,h=x.bytesPerElement}function p(x,M){o.drawElements(s,M,f,x*h),i.update(M,s,1)}function _(x,M,T){T!==0&&(o.drawElementsInstanced(s,M,f,x*h,T),i.update(M,s,T))}function v(x,M,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,x,0,T);let S=0;for(let y=0;y<T;y++)S+=M[y];i.update(S,s,1)}function g(x,M,T,R){if(T===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let y=0;y<x.length;y++)_(x[y]/h,M[y],R[y]);else{S.multiDrawElementsInstancedWEBGL(s,M,0,f,x,0,R,0,T);let y=0;for(let B=0;B<T;B++)y+=M[B]*R[B];i.update(y,s,1)}}this.setMode=u,this.setIndex=d,this.render=p,this.renderInstances=_,this.renderMultiDraw=v,this.renderMultiDrawInstances=g}function gR(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function u(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:u,update:s}}function _R(o,e,i){const s=new WeakMap,u=new en;function f(h,d,p){const _=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=v!==void 0?v.length:0;let x=s.get(d);if(x===void 0||x.count!==g){let b=function(){H.dispose(),s.delete(d),d.removeEventListener("dispose",b)};var M=b;x!==void 0&&x.texture.dispose();const T=d.morphAttributes.position!==void 0,R=d.morphAttributes.normal!==void 0,S=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],B=d.morphAttributes.normal||[],I=d.morphAttributes.color||[];let U=0;T===!0&&(U=1),R===!0&&(U=2),S===!0&&(U=3);let z=d.attributes.position.count*U,O=1;z>e.maxTextureSize&&(O=Math.ceil(z/e.maxTextureSize),z=e.maxTextureSize);const N=new Float32Array(z*O*4*g),H=new Ox(N,z,O,g);H.type=Aa,H.needsUpdate=!0;const w=U*4;for(let F=0;F<g;F++){const it=y[F],st=B[F],pt=I[F],ht=z*O*4*F;for(let k=0;k<it.count;k++){const ot=k*w;T===!0&&(u.fromBufferAttribute(it,k),N[ht+ot+0]=u.x,N[ht+ot+1]=u.y,N[ht+ot+2]=u.z,N[ht+ot+3]=0),R===!0&&(u.fromBufferAttribute(st,k),N[ht+ot+4]=u.x,N[ht+ot+5]=u.y,N[ht+ot+6]=u.z,N[ht+ot+7]=0),S===!0&&(u.fromBufferAttribute(pt,k),N[ht+ot+8]=u.x,N[ht+ot+9]=u.y,N[ht+ot+10]=u.z,N[ht+ot+11]=pt.itemSize===4?u.w:1)}}x={count:g,texture:H,size:new ne(z,O)},s.set(d,x),d.addEventListener("dispose",b)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let T=0;for(let S=0;S<_.length;S++)T+=_[S];const R=d.morphTargetsRelative?1:1-T;p.getUniforms().setValue(o,"morphTargetBaseInfluence",R),p.getUniforms().setValue(o,"morphTargetInfluences",_)}p.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:f}}function vR(o,e,i,s){let u=new WeakMap;function f(p){const _=s.render.frame,v=p.geometry,g=e.get(p,v);if(u.get(g)!==_&&(e.update(g),u.set(g,_)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),u.get(p)!==_&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),u.set(p,_))),p.isSkinnedMesh){const x=p.skeleton;u.get(x)!==_&&(x.update(),u.set(x,_))}return g}function h(){u=new WeakMap}function d(p){const _=p.target;_.removeEventListener("dispose",d),i.remove(_.instanceMatrix),_.instanceColor!==null&&i.remove(_.instanceColor)}return{update:f,dispose:h}}class Vx extends Xn{constructor(e,i,s,u,f,h,d,p,_,v=uo){if(v!==uo&&v!==go)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&v===uo&&(s=Qs),s===void 0&&v===go&&(s=mo),super(null,u,f,h,d,p,v,s,_),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=d!==void 0?d:Bi,this.minFilter=p!==void 0?p:Bi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const Xx=new Xn,Cy=new Vx(1,1),kx=new Ox,Yx=new ab,qx=new Hx,wy=[],Dy=[],Uy=new Float32Array(16),Ny=new Float32Array(9),Ly=new Float32Array(4);function xo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const u=e*i;let f=wy[u];if(f===void 0&&(f=new Float32Array(u),wy[u]=f),e!==0){s.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function pn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function mn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function $c(o,e){let i=Dy[e];i===void 0&&(i=new Int32Array(e),Dy[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function yR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function xR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(pn(i,e))return;o.uniform2fv(this.addr,e),mn(i,e)}}function SR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(pn(i,e))return;o.uniform3fv(this.addr,e),mn(i,e)}}function MR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(pn(i,e))return;o.uniform4fv(this.addr,e),mn(i,e)}}function ER(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(pn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),mn(i,e)}else{if(pn(i,s))return;Ly.set(s),o.uniformMatrix2fv(this.addr,!1,Ly),mn(i,s)}}function TR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(pn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),mn(i,e)}else{if(pn(i,s))return;Ny.set(s),o.uniformMatrix3fv(this.addr,!1,Ny),mn(i,s)}}function bR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(pn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),mn(i,e)}else{if(pn(i,s))return;Uy.set(s),o.uniformMatrix4fv(this.addr,!1,Uy),mn(i,s)}}function AR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function RR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(pn(i,e))return;o.uniform2iv(this.addr,e),mn(i,e)}}function CR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(pn(i,e))return;o.uniform3iv(this.addr,e),mn(i,e)}}function wR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(pn(i,e))return;o.uniform4iv(this.addr,e),mn(i,e)}}function DR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function UR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(pn(i,e))return;o.uniform2uiv(this.addr,e),mn(i,e)}}function NR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(pn(i,e))return;o.uniform3uiv(this.addr,e),mn(i,e)}}function LR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(pn(i,e))return;o.uniform4uiv(this.addr,e),mn(i,e)}}function OR(o,e,i){const s=this.cache,u=i.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(Cy.compareFunction=Ux,f=Cy):f=Xx,i.setTexture2D(e||f,u)}function PR(o,e,i){const s=this.cache,u=i.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),i.setTexture3D(e||Yx,u)}function zR(o,e,i){const s=this.cache,u=i.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),i.setTextureCube(e||qx,u)}function IR(o,e,i){const s=this.cache,u=i.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),i.setTexture2DArray(e||kx,u)}function BR(o){switch(o){case 5126:return yR;case 35664:return xR;case 35665:return SR;case 35666:return MR;case 35674:return ER;case 35675:return TR;case 35676:return bR;case 5124:case 35670:return AR;case 35667:case 35671:return RR;case 35668:case 35672:return CR;case 35669:case 35673:return wR;case 5125:return DR;case 36294:return UR;case 36295:return NR;case 36296:return LR;case 35678:case 36198:case 36298:case 36306:case 35682:return OR;case 35679:case 36299:case 36307:return PR;case 35680:case 36300:case 36308:case 36293:return zR;case 36289:case 36303:case 36311:case 36292:return IR}}function FR(o,e){o.uniform1fv(this.addr,e)}function HR(o,e){const i=xo(e,this.size,2);o.uniform2fv(this.addr,i)}function GR(o,e){const i=xo(e,this.size,3);o.uniform3fv(this.addr,i)}function VR(o,e){const i=xo(e,this.size,4);o.uniform4fv(this.addr,i)}function XR(o,e){const i=xo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function kR(o,e){const i=xo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function YR(o,e){const i=xo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function qR(o,e){o.uniform1iv(this.addr,e)}function jR(o,e){o.uniform2iv(this.addr,e)}function WR(o,e){o.uniform3iv(this.addr,e)}function ZR(o,e){o.uniform4iv(this.addr,e)}function KR(o,e){o.uniform1uiv(this.addr,e)}function QR(o,e){o.uniform2uiv(this.addr,e)}function JR(o,e){o.uniform3uiv(this.addr,e)}function $R(o,e){o.uniform4uiv(this.addr,e)}function tC(o,e,i){const s=this.cache,u=e.length,f=$c(i,u);pn(s,f)||(o.uniform1iv(this.addr,f),mn(s,f));for(let h=0;h!==u;++h)i.setTexture2D(e[h]||Xx,f[h])}function eC(o,e,i){const s=this.cache,u=e.length,f=$c(i,u);pn(s,f)||(o.uniform1iv(this.addr,f),mn(s,f));for(let h=0;h!==u;++h)i.setTexture3D(e[h]||Yx,f[h])}function nC(o,e,i){const s=this.cache,u=e.length,f=$c(i,u);pn(s,f)||(o.uniform1iv(this.addr,f),mn(s,f));for(let h=0;h!==u;++h)i.setTextureCube(e[h]||qx,f[h])}function iC(o,e,i){const s=this.cache,u=e.length,f=$c(i,u);pn(s,f)||(o.uniform1iv(this.addr,f),mn(s,f));for(let h=0;h!==u;++h)i.setTexture2DArray(e[h]||kx,f[h])}function aC(o){switch(o){case 5126:return FR;case 35664:return HR;case 35665:return GR;case 35666:return VR;case 35674:return XR;case 35675:return kR;case 35676:return YR;case 5124:case 35670:return qR;case 35667:case 35671:return jR;case 35668:case 35672:return WR;case 35669:case 35673:return ZR;case 5125:return KR;case 36294:return QR;case 36295:return JR;case 36296:return $R;case 35678:case 36198:case 36298:case 36306:case 35682:return tC;case 35679:case 36299:case 36307:return eC;case 35680:case 36300:case 36308:case 36293:return nC;case 36289:case 36303:case 36311:case 36292:return iC}}class sC{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=BR(i.type)}}class rC{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=aC(i.type)}}class oC{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const u=this.seq;for(let f=0,h=u.length;f!==h;++f){const d=u[f];d.setValue(e,i[d.id],s)}}}const lp=/(\w+)(\])?(\[|\.)?/g;function Oy(o,e){o.seq.push(e),o.map[e.id]=e}function lC(o,e,i){const s=o.name,u=s.length;for(lp.lastIndex=0;;){const f=lp.exec(s),h=lp.lastIndex;let d=f[1];const p=f[2]==="]",_=f[3];if(p&&(d=d|0),_===void 0||_==="["&&h+2===u){Oy(i,_===void 0?new sC(d,o,e):new rC(d,o,e));break}else{let g=i.map[d];g===void 0&&(g=new oC(d),Oy(i,g)),i=g}}}class Gc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let u=0;u<s;++u){const f=e.getActiveUniform(i,u),h=e.getUniformLocation(i,f.name);lC(f,h,this)}}setValue(e,i,s,u){const f=this.map[i];f!==void 0&&f.setValue(e,s,u)}setOptional(e,i,s){const u=i[s];u!==void 0&&this.setValue(e,s,u)}static upload(e,i,s,u){for(let f=0,h=i.length;f!==h;++f){const d=i[f],p=s[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,u)}}static seqWithValue(e,i){const s=[];for(let u=0,f=e.length;u!==f;++u){const h=e[u];h.id in i&&s.push(h)}return s}}function Py(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const uC=37297;let cC=0;function fC(o,e){const i=o.split(`
`),s=[],u=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=u;h<f;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const zy=new de;function hC(o){De._getMatrix(zy,De.workingColorSpace,o);const e=`mat3( ${zy.elements.map(i=>i.toFixed(4))} )`;switch(De.getTransfer(o)){case Zc:return[e,"LinearTransferOETF"];case He:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Iy(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),u=o.getShaderInfoLog(e).trim();if(s&&u==="")return"";const f=/ERROR: 0:(\d+)/.exec(u);if(f){const h=parseInt(f[1]);return i.toUpperCase()+`

`+u+`

`+fC(o.getShaderSource(e),h)}else return u}function dC(o,e){const i=hC(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function pC(o,e){let i;switch(e){case DT:i="Linear";break;case UT:i="Reinhard";break;case NT:i="Cineon";break;case LT:i="ACESFilmic";break;case PT:i="AgX";break;case zT:i="Neutral";break;case OT:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Sc=new X;function mC(){De.getLuminanceCoefficients(Sc);const o=Sc.x.toFixed(4),e=Sc.y.toFixed(4),i=Sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gC(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(El).join(`
`)}function _C(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function vC(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let u=0;u<s;u++){const f=o.getActiveAttrib(e,u),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function El(o){return o!==""}function By(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fy(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const yC=/^[ \t]*#include +<([\w\d./]+)>/gm;function sm(o){return o.replace(yC,SC)}const xC=new Map;function SC(o,e){let i=me[e];if(i===void 0){const s=xC.get(e);if(s!==void 0)i=me[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return sm(i)}const MC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hy(o){return o.replace(MC,EC)}function EC(o,e,i,s){let u="";for(let f=parseInt(e);f<parseInt(i);f++)u+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function Gy(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function TC(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===_x?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===uT?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ta&&(e="SHADOWMAP_TYPE_VSM"),e}function bC(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case ho:case po:e="ENVMAP_TYPE_CUBE";break;case Wc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function AC(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case po:e="ENVMAP_MODE_REFRACTION";break}return e}function RC(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case vx:e="ENVMAP_BLENDING_MULTIPLY";break;case CT:e="ENVMAP_BLENDING_MIX";break;case wT:e="ENVMAP_BLENDING_ADD";break}return e}function CC(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function wC(o,e,i,s){const u=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=TC(i),_=bC(i),v=AC(i),g=RC(i),x=CC(i),M=gC(i),T=_C(f),R=u.createProgram();let S,y,B=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(El).join(`
`),S.length>0&&(S+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(El).join(`
`),y.length>0&&(y+=`
`)):(S=[Gy(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(El).join(`
`),y=[Gy(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.envMap?"#define "+v:"",i.envMap?"#define "+g:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ds?"#define TONE_MAPPING":"",i.toneMapping!==ds?me.tonemapping_pars_fragment:"",i.toneMapping!==ds?pC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,dC("linearToOutputTexel",i.outputColorSpace),mC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(El).join(`
`)),h=sm(h),h=By(h,i),h=Fy(h,i),d=sm(d),d=By(d,i),d=Fy(d,i),h=Hy(h),d=Hy(d),i.isRawShaderMaterial!==!0&&(B=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,y=["#define varying in",i.glslVersion===ty?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===ty?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const I=B+S+h,U=B+y+d,z=Py(u,u.VERTEX_SHADER,I),O=Py(u,u.FRAGMENT_SHADER,U);u.attachShader(R,z),u.attachShader(R,O),i.index0AttributeName!==void 0?u.bindAttribLocation(R,0,i.index0AttributeName):i.morphTargets===!0&&u.bindAttribLocation(R,0,"position"),u.linkProgram(R);function N(F){if(o.debug.checkShaderErrors){const it=u.getProgramInfoLog(R).trim(),st=u.getShaderInfoLog(z).trim(),pt=u.getShaderInfoLog(O).trim();let ht=!0,k=!0;if(u.getProgramParameter(R,u.LINK_STATUS)===!1)if(ht=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,R,z,O);else{const ot=Iy(u,z,"vertex"),J=Iy(u,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(R,u.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+it+`
`+ot+`
`+J)}else it!==""?console.warn("THREE.WebGLProgram: Program Info Log:",it):(st===""||pt==="")&&(k=!1);k&&(F.diagnostics={runnable:ht,programLog:it,vertexShader:{log:st,prefix:S},fragmentShader:{log:pt,prefix:y}})}u.deleteShader(z),u.deleteShader(O),H=new Gc(u,R),w=vC(u,R)}let H;this.getUniforms=function(){return H===void 0&&N(this),H};let w;this.getAttributes=function(){return w===void 0&&N(this),w};let b=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=u.getProgramParameter(R,uC)),b},this.destroy=function(){s.releaseStatesOfProgram(this),u.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=cC++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=z,this.fragmentShader=O,this}let DC=0;class UC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,u=this._getShaderStage(i),f=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(u)===!1&&(h.add(u),u.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new NC(e),i.set(e,s)),s}}class NC{constructor(e){this.id=DC++,this.code=e,this.usedTimes=0}}function LC(o,e,i,s,u,f,h){const d=new vm,p=new UC,_=new Set,v=[],g=u.logarithmicDepthBuffer,x=u.vertexTextures;let M=u.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(w){return _.add(w),w===0?"uv":`uv${w}`}function S(w,b,F,it,st){const pt=it.fog,ht=st.geometry,k=w.isMeshStandardMaterial?it.environment:null,ot=(w.isMeshStandardMaterial?i:e).get(w.envMap||k),J=ot&&ot.mapping===Wc?ot.image.height:null,xt=T[w.type];w.precision!==null&&(M=u.getMaxPrecision(w.precision),M!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",M,"instead."));const St=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,Vt=St!==void 0?St.length:0;let ae=0;ht.morphAttributes.position!==void 0&&(ae=1),ht.morphAttributes.normal!==void 0&&(ae=2),ht.morphAttributes.color!==void 0&&(ae=3);let ve,D,q,vt;if(xt){const be=Ji[xt];ve=be.vertexShader,D=be.fragmentShader}else ve=w.vertexShader,D=w.fragmentShader,p.update(w),q=p.getVertexShaderID(w),vt=p.getFragmentShaderID(w);const ft=o.getRenderTarget(),Ct=o.state.buffers.depth.getReversed(),Nt=st.isInstancedMesh===!0,Gt=st.isBatchedMesh===!0,Rt=!!w.map,wt=!!w.matcap,Re=!!ot,Z=!!w.aoMap,Qe=!!w.lightMap,oe=!!w.bumpMap,$t=!!w.normalMap,Lt=!!w.displacementMap,pe=!!w.emissiveMap,Kt=!!w.metalnessMap,L=!!w.roughnessMap,A=w.anisotropy>0,at=w.clearcoat>0,_t=w.dispersion>0,$=w.iridescence>0,nt=w.sheen>0,Dt=w.transmission>0,Et=A&&!!w.anisotropyMap,Tt=at&&!!w.clearcoatMap,ee=at&&!!w.clearcoatNormalMap,Mt=at&&!!w.clearcoatRoughnessMap,Ot=$&&!!w.iridescenceMap,Xt=$&&!!w.iridescenceThicknessMap,kt=nt&&!!w.sheenColorMap,Pt=nt&&!!w.sheenRoughnessMap,ie=!!w.specularMap,se=!!w.specularColorMap,Te=!!w.specularIntensityMap,V=Dt&&!!w.transmissionMap,bt=Dt&&!!w.thicknessMap,ut=!!w.gradientMap,yt=!!w.alphaMap,zt=w.alphaTest>0,Ht=!!w.alphaHash,ue=!!w.extensions;let Ze=ds;w.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(Ze=o.toneMapping);const gn={shaderID:xt,shaderType:w.type,shaderName:w.name,vertexShader:ve,fragmentShader:D,defines:w.defines,customVertexShaderID:q,customFragmentShaderID:vt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:M,batching:Gt,batchingColor:Gt&&st._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&st.instanceColor!==null,instancingMorph:Nt&&st.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:ft===null?o.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:vo,alphaToCoverage:!!w.alphaToCoverage,map:Rt,matcap:wt,envMap:Re,envMapMode:Re&&ot.mapping,envMapCubeUVHeight:J,aoMap:Z,lightMap:Qe,bumpMap:oe,normalMap:$t,displacementMap:x&&Lt,emissiveMap:pe,normalMapObjectSpace:$t&&w.normalMapType===HT,normalMapTangentSpace:$t&&w.normalMapType===Dx,metalnessMap:Kt,roughnessMap:L,anisotropy:A,anisotropyMap:Et,clearcoat:at,clearcoatMap:Tt,clearcoatNormalMap:ee,clearcoatRoughnessMap:Mt,dispersion:_t,iridescence:$,iridescenceMap:Ot,iridescenceThicknessMap:Xt,sheen:nt,sheenColorMap:kt,sheenRoughnessMap:Pt,specularMap:ie,specularColorMap:se,specularIntensityMap:Te,transmission:Dt,transmissionMap:V,thicknessMap:bt,gradientMap:ut,opaque:w.transparent===!1&&w.blending===lo&&w.alphaToCoverage===!1,alphaMap:yt,alphaTest:zt,alphaHash:Ht,combine:w.combine,mapUv:Rt&&R(w.map.channel),aoMapUv:Z&&R(w.aoMap.channel),lightMapUv:Qe&&R(w.lightMap.channel),bumpMapUv:oe&&R(w.bumpMap.channel),normalMapUv:$t&&R(w.normalMap.channel),displacementMapUv:Lt&&R(w.displacementMap.channel),emissiveMapUv:pe&&R(w.emissiveMap.channel),metalnessMapUv:Kt&&R(w.metalnessMap.channel),roughnessMapUv:L&&R(w.roughnessMap.channel),anisotropyMapUv:Et&&R(w.anisotropyMap.channel),clearcoatMapUv:Tt&&R(w.clearcoatMap.channel),clearcoatNormalMapUv:ee&&R(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&R(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&R(w.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&R(w.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&R(w.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&R(w.sheenRoughnessMap.channel),specularMapUv:ie&&R(w.specularMap.channel),specularColorMapUv:se&&R(w.specularColorMap.channel),specularIntensityMapUv:Te&&R(w.specularIntensityMap.channel),transmissionMapUv:V&&R(w.transmissionMap.channel),thicknessMapUv:bt&&R(w.thicknessMap.channel),alphaMapUv:yt&&R(w.alphaMap.channel),vertexTangents:!!ht.attributes.tangent&&($t||A),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,pointsUvs:st.isPoints===!0&&!!ht.attributes.uv&&(Rt||yt),fog:!!pt,useFog:w.fog===!0,fogExp2:!!pt&&pt.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:Ct,skinning:st.isSkinnedMesh===!0,morphTargets:ht.morphAttributes.position!==void 0,morphNormals:ht.morphAttributes.normal!==void 0,morphColors:ht.morphAttributes.color!==void 0,morphTargetsCount:Vt,morphTextureStride:ae,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&F.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ze,decodeVideoTexture:Rt&&w.map.isVideoTexture===!0&&De.getTransfer(w.map.colorSpace)===He,decodeVideoTextureEmissive:pe&&w.emissiveMap.isVideoTexture===!0&&De.getTransfer(w.emissiveMap.colorSpace)===He,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ba,flipSided:w.side===Jn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ue&&w.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&w.extensions.multiDraw===!0||Gt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return gn.vertexUv1s=_.has(1),gn.vertexUv2s=_.has(2),gn.vertexUv3s=_.has(3),_.clear(),gn}function y(w){const b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(const F in w.defines)b.push(F),b.push(w.defines[F]);return w.isRawShaderMaterial===!1&&(B(b,w),I(b,w),b.push(o.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function B(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function I(w,b){d.disableAll(),b.supportsVertexTextures&&d.enable(0),b.instancing&&d.enable(1),b.instancingColor&&d.enable(2),b.instancingMorph&&d.enable(3),b.matcap&&d.enable(4),b.envMap&&d.enable(5),b.normalMapObjectSpace&&d.enable(6),b.normalMapTangentSpace&&d.enable(7),b.clearcoat&&d.enable(8),b.iridescence&&d.enable(9),b.alphaTest&&d.enable(10),b.vertexColors&&d.enable(11),b.vertexAlphas&&d.enable(12),b.vertexUv1s&&d.enable(13),b.vertexUv2s&&d.enable(14),b.vertexUv3s&&d.enable(15),b.vertexTangents&&d.enable(16),b.anisotropy&&d.enable(17),b.alphaHash&&d.enable(18),b.batching&&d.enable(19),b.dispersion&&d.enable(20),b.batchingColor&&d.enable(21),w.push(d.mask),d.disableAll(),b.fog&&d.enable(0),b.useFog&&d.enable(1),b.flatShading&&d.enable(2),b.logarithmicDepthBuffer&&d.enable(3),b.reverseDepthBuffer&&d.enable(4),b.skinning&&d.enable(5),b.morphTargets&&d.enable(6),b.morphNormals&&d.enable(7),b.morphColors&&d.enable(8),b.premultipliedAlpha&&d.enable(9),b.shadowMapEnabled&&d.enable(10),b.doubleSided&&d.enable(11),b.flipSided&&d.enable(12),b.useDepthPacking&&d.enable(13),b.dithering&&d.enable(14),b.transmission&&d.enable(15),b.sheen&&d.enable(16),b.opaque&&d.enable(17),b.pointsUvs&&d.enable(18),b.decodeVideoTexture&&d.enable(19),b.decodeVideoTextureEmissive&&d.enable(20),b.alphaToCoverage&&d.enable(21),w.push(d.mask)}function U(w){const b=T[w.type];let F;if(b){const it=Ji[b];F=gb.clone(it.uniforms)}else F=w.uniforms;return F}function z(w,b){let F;for(let it=0,st=v.length;it<st;it++){const pt=v[it];if(pt.cacheKey===b){F=pt,++F.usedTimes;break}}return F===void 0&&(F=new wC(o,b,w,f),v.push(F)),F}function O(w){if(--w.usedTimes===0){const b=v.indexOf(w);v[b]=v[v.length-1],v.pop(),w.destroy()}}function N(w){p.remove(w)}function H(){p.dispose()}return{getParameters:S,getProgramCacheKey:y,getUniforms:U,acquireProgram:z,releaseProgram:O,releaseShaderCache:N,programs:v,dispose:H}}function OC(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function u(h,d,p){o.get(h)[d]=p}function f(){o=new WeakMap}return{has:e,get:i,remove:s,update:u,dispose:f}}function PC(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Vy(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Xy(){const o=[];let e=0;const i=[],s=[],u=[];function f(){e=0,i.length=0,s.length=0,u.length=0}function h(g,x,M,T,R,S){let y=o[e];return y===void 0?(y={id:g.id,object:g,geometry:x,material:M,groupOrder:T,renderOrder:g.renderOrder,z:R,group:S},o[e]=y):(y.id=g.id,y.object=g,y.geometry=x,y.material=M,y.groupOrder=T,y.renderOrder=g.renderOrder,y.z=R,y.group=S),e++,y}function d(g,x,M,T,R,S){const y=h(g,x,M,T,R,S);M.transmission>0?s.push(y):M.transparent===!0?u.push(y):i.push(y)}function p(g,x,M,T,R,S){const y=h(g,x,M,T,R,S);M.transmission>0?s.unshift(y):M.transparent===!0?u.unshift(y):i.unshift(y)}function _(g,x){i.length>1&&i.sort(g||PC),s.length>1&&s.sort(x||Vy),u.length>1&&u.sort(x||Vy)}function v(){for(let g=e,x=o.length;g<x;g++){const M=o[g];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:s,transparent:u,init:f,push:d,unshift:p,finish:v,sort:_}}function zC(){let o=new WeakMap;function e(s,u){const f=o.get(s);let h;return f===void 0?(h=new Xy,o.set(s,[h])):u>=f.length?(h=new Xy,f.push(h)):h=f[u],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function IC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new X,color:new ye};break;case"SpotLight":i={position:new X,direction:new X,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new X,color:new ye,distance:0,decay:0};break;case"HemisphereLight":i={direction:new X,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":i={color:new ye,position:new X,halfWidth:new X,halfHeight:new X};break}return o[e.id]=i,i}}}function BC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let FC=0;function HC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function GC(o){const e=new IC,i=BC(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let _=0;_<9;_++)s.probe.push(new X);const u=new X,f=new We,h=new We;function d(_){let v=0,g=0,x=0;for(let w=0;w<9;w++)s.probe[w].set(0,0,0);let M=0,T=0,R=0,S=0,y=0,B=0,I=0,U=0,z=0,O=0,N=0;_.sort(HC);for(let w=0,b=_.length;w<b;w++){const F=_[w],it=F.color,st=F.intensity,pt=F.distance,ht=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)v+=it.r*st,g+=it.g*st,x+=it.b*st;else if(F.isLightProbe){for(let k=0;k<9;k++)s.probe[k].addScaledVector(F.sh.coefficients[k],st);N++}else if(F.isDirectionalLight){const k=e.get(F);if(k.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const ot=F.shadow,J=i.get(F);J.shadowIntensity=ot.intensity,J.shadowBias=ot.bias,J.shadowNormalBias=ot.normalBias,J.shadowRadius=ot.radius,J.shadowMapSize=ot.mapSize,s.directionalShadow[M]=J,s.directionalShadowMap[M]=ht,s.directionalShadowMatrix[M]=F.shadow.matrix,B++}s.directional[M]=k,M++}else if(F.isSpotLight){const k=e.get(F);k.position.setFromMatrixPosition(F.matrixWorld),k.color.copy(it).multiplyScalar(st),k.distance=pt,k.coneCos=Math.cos(F.angle),k.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),k.decay=F.decay,s.spot[R]=k;const ot=F.shadow;if(F.map&&(s.spotLightMap[z]=F.map,z++,ot.updateMatrices(F),F.castShadow&&O++),s.spotLightMatrix[R]=ot.matrix,F.castShadow){const J=i.get(F);J.shadowIntensity=ot.intensity,J.shadowBias=ot.bias,J.shadowNormalBias=ot.normalBias,J.shadowRadius=ot.radius,J.shadowMapSize=ot.mapSize,s.spotShadow[R]=J,s.spotShadowMap[R]=ht,U++}R++}else if(F.isRectAreaLight){const k=e.get(F);k.color.copy(it).multiplyScalar(st),k.halfWidth.set(F.width*.5,0,0),k.halfHeight.set(0,F.height*.5,0),s.rectArea[S]=k,S++}else if(F.isPointLight){const k=e.get(F);if(k.color.copy(F.color).multiplyScalar(F.intensity),k.distance=F.distance,k.decay=F.decay,F.castShadow){const ot=F.shadow,J=i.get(F);J.shadowIntensity=ot.intensity,J.shadowBias=ot.bias,J.shadowNormalBias=ot.normalBias,J.shadowRadius=ot.radius,J.shadowMapSize=ot.mapSize,J.shadowCameraNear=ot.camera.near,J.shadowCameraFar=ot.camera.far,s.pointShadow[T]=J,s.pointShadowMap[T]=ht,s.pointShadowMatrix[T]=F.shadow.matrix,I++}s.point[T]=k,T++}else if(F.isHemisphereLight){const k=e.get(F);k.skyColor.copy(F.color).multiplyScalar(st),k.groundColor.copy(F.groundColor).multiplyScalar(st),s.hemi[y]=k,y++}}S>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=It.LTC_FLOAT_1,s.rectAreaLTC2=It.LTC_FLOAT_2):(s.rectAreaLTC1=It.LTC_HALF_1,s.rectAreaLTC2=It.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=g,s.ambient[2]=x;const H=s.hash;(H.directionalLength!==M||H.pointLength!==T||H.spotLength!==R||H.rectAreaLength!==S||H.hemiLength!==y||H.numDirectionalShadows!==B||H.numPointShadows!==I||H.numSpotShadows!==U||H.numSpotMaps!==z||H.numLightProbes!==N)&&(s.directional.length=M,s.spot.length=R,s.rectArea.length=S,s.point.length=T,s.hemi.length=y,s.directionalShadow.length=B,s.directionalShadowMap.length=B,s.pointShadow.length=I,s.pointShadowMap.length=I,s.spotShadow.length=U,s.spotShadowMap.length=U,s.directionalShadowMatrix.length=B,s.pointShadowMatrix.length=I,s.spotLightMatrix.length=U+z-O,s.spotLightMap.length=z,s.numSpotLightShadowsWithMaps=O,s.numLightProbes=N,H.directionalLength=M,H.pointLength=T,H.spotLength=R,H.rectAreaLength=S,H.hemiLength=y,H.numDirectionalShadows=B,H.numPointShadows=I,H.numSpotShadows=U,H.numSpotMaps=z,H.numLightProbes=N,s.version=FC++)}function p(_,v){let g=0,x=0,M=0,T=0,R=0;const S=v.matrixWorldInverse;for(let y=0,B=_.length;y<B;y++){const I=_[y];if(I.isDirectionalLight){const U=s.directional[g];U.direction.setFromMatrixPosition(I.matrixWorld),u.setFromMatrixPosition(I.target.matrixWorld),U.direction.sub(u),U.direction.transformDirection(S),g++}else if(I.isSpotLight){const U=s.spot[M];U.position.setFromMatrixPosition(I.matrixWorld),U.position.applyMatrix4(S),U.direction.setFromMatrixPosition(I.matrixWorld),u.setFromMatrixPosition(I.target.matrixWorld),U.direction.sub(u),U.direction.transformDirection(S),M++}else if(I.isRectAreaLight){const U=s.rectArea[T];U.position.setFromMatrixPosition(I.matrixWorld),U.position.applyMatrix4(S),h.identity(),f.copy(I.matrixWorld),f.premultiply(S),h.extractRotation(f),U.halfWidth.set(I.width*.5,0,0),U.halfHeight.set(0,I.height*.5,0),U.halfWidth.applyMatrix4(h),U.halfHeight.applyMatrix4(h),T++}else if(I.isPointLight){const U=s.point[x];U.position.setFromMatrixPosition(I.matrixWorld),U.position.applyMatrix4(S),x++}else if(I.isHemisphereLight){const U=s.hemi[R];U.direction.setFromMatrixPosition(I.matrixWorld),U.direction.transformDirection(S),R++}}}return{setup:d,setupView:p,state:s}}function ky(o){const e=new GC(o),i=[],s=[];function u(v){_.camera=v,i.length=0,s.length=0}function f(v){i.push(v)}function h(v){s.push(v)}function d(){e.setup(i)}function p(v){e.setupView(i,v)}const _={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:u,state:_,setupLights:d,setupLightsView:p,pushLight:f,pushShadow:h}}function VC(o){let e=new WeakMap;function i(u,f=0){const h=e.get(u);let d;return h===void 0?(d=new ky(o),e.set(u,[d])):f>=h.length?(d=new ky(o),h.push(d)):d=h[f],d}function s(){e=new WeakMap}return{get:i,dispose:s}}class XC extends er{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=BT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class kC extends er{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const YC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qC=`uniform sampler2D shadow_pass;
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
}`;function jC(o,e,i){let s=new ym;const u=new ne,f=new ne,h=new en,d=new XC({depthPacking:FT}),p=new kC,_={},v=i.maxTextureSize,g={[ms]:Jn,[Jn]:ms,[ba]:ba},x=new gs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:YC,fragmentShader:qC}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const T=new Ri;T.setAttribute("position",new Fi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new mi(T,x),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_x;let y=this.type;this.render=function(O,N,H){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||O.length===0)return;const w=o.getRenderTarget(),b=o.getActiveCubeFace(),F=o.getActiveMipmapLevel(),it=o.state;it.setBlending(hs),it.buffers.color.setClear(1,1,1,1),it.buffers.depth.setTest(!0),it.setScissorTest(!1);const st=y!==Ta&&this.type===Ta,pt=y===Ta&&this.type!==Ta;for(let ht=0,k=O.length;ht<k;ht++){const ot=O[ht],J=ot.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;u.copy(J.mapSize);const xt=J.getFrameExtents();if(u.multiply(xt),f.copy(J.mapSize),(u.x>v||u.y>v)&&(u.x>v&&(f.x=Math.floor(v/xt.x),u.x=f.x*xt.x,J.mapSize.x=f.x),u.y>v&&(f.y=Math.floor(v/xt.y),u.y=f.y*xt.y,J.mapSize.y=f.y)),J.map===null||st===!0||pt===!0){const Vt=this.type!==Ta?{minFilter:Bi,magFilter:Bi}:{};J.map!==null&&J.map.dispose(),J.map=new Js(u.x,u.y,Vt),J.map.texture.name=ot.name+".shadowMap",J.camera.updateProjectionMatrix()}o.setRenderTarget(J.map),o.clear();const St=J.getViewportCount();for(let Vt=0;Vt<St;Vt++){const ae=J.getViewport(Vt);h.set(f.x*ae.x,f.y*ae.y,f.x*ae.z,f.y*ae.w),it.viewport(h),J.updateMatrices(ot,Vt),s=J.getFrustum(),U(N,H,J.camera,ot,this.type)}J.isPointLightShadow!==!0&&this.type===Ta&&B(J,H),J.needsUpdate=!1}y=this.type,S.needsUpdate=!1,o.setRenderTarget(w,b,F)};function B(O,N){const H=e.update(R);x.defines.VSM_SAMPLES!==O.blurSamples&&(x.defines.VSM_SAMPLES=O.blurSamples,M.defines.VSM_SAMPLES=O.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new Js(u.x,u.y)),x.uniforms.shadow_pass.value=O.map.texture,x.uniforms.resolution.value=O.mapSize,x.uniforms.radius.value=O.radius,o.setRenderTarget(O.mapPass),o.clear(),o.renderBufferDirect(N,null,H,x,R,null),M.uniforms.shadow_pass.value=O.mapPass.texture,M.uniforms.resolution.value=O.mapSize,M.uniforms.radius.value=O.radius,o.setRenderTarget(O.map),o.clear(),o.renderBufferDirect(N,null,H,M,R,null)}function I(O,N,H,w){let b=null;const F=H.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(F!==void 0)b=F;else if(b=H.isPointLight===!0?p:d,o.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){const it=b.uuid,st=N.uuid;let pt=_[it];pt===void 0&&(pt={},_[it]=pt);let ht=pt[st];ht===void 0&&(ht=b.clone(),pt[st]=ht,N.addEventListener("dispose",z)),b=ht}if(b.visible=N.visible,b.wireframe=N.wireframe,w===Ta?b.side=N.shadowSide!==null?N.shadowSide:N.side:b.side=N.shadowSide!==null?N.shadowSide:g[N.side],b.alphaMap=N.alphaMap,b.alphaTest=N.alphaTest,b.map=N.map,b.clipShadows=N.clipShadows,b.clippingPlanes=N.clippingPlanes,b.clipIntersection=N.clipIntersection,b.displacementMap=N.displacementMap,b.displacementScale=N.displacementScale,b.displacementBias=N.displacementBias,b.wireframeLinewidth=N.wireframeLinewidth,b.linewidth=N.linewidth,H.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const it=o.properties.get(b);it.light=H}return b}function U(O,N,H,w,b){if(O.visible===!1)return;if(O.layers.test(N.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&b===Ta)&&(!O.frustumCulled||s.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,O.matrixWorld);const st=e.update(O),pt=O.material;if(Array.isArray(pt)){const ht=st.groups;for(let k=0,ot=ht.length;k<ot;k++){const J=ht[k],xt=pt[J.materialIndex];if(xt&&xt.visible){const St=I(O,xt,w,b);O.onBeforeShadow(o,O,N,H,st,St,J),o.renderBufferDirect(H,null,st,St,O,J),O.onAfterShadow(o,O,N,H,st,St,J)}}}else if(pt.visible){const ht=I(O,pt,w,b);O.onBeforeShadow(o,O,N,H,st,ht,null),o.renderBufferDirect(H,null,st,ht,O,null),O.onAfterShadow(o,O,N,H,st,ht,null)}}const it=O.children;for(let st=0,pt=it.length;st<pt;st++)U(it[st],N,H,w,b)}function z(O){O.target.removeEventListener("dispose",z);for(const H in _){const w=_[H],b=O.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}const WC={[xp]:Sp,[Mp]:bp,[Ep]:Ap,[fo]:Tp,[Sp]:xp,[bp]:Mp,[Ap]:Ep,[Tp]:fo};function ZC(o,e){function i(){let V=!1;const bt=new en;let ut=null;const yt=new en(0,0,0,0);return{setMask:function(zt){ut!==zt&&!V&&(o.colorMask(zt,zt,zt,zt),ut=zt)},setLocked:function(zt){V=zt},setClear:function(zt,Ht,ue,Ze,gn){gn===!0&&(zt*=Ze,Ht*=Ze,ue*=Ze),bt.set(zt,Ht,ue,Ze),yt.equals(bt)===!1&&(o.clearColor(zt,Ht,ue,Ze),yt.copy(bt))},reset:function(){V=!1,ut=null,yt.set(-1,0,0,0)}}}function s(){let V=!1,bt=!1,ut=null,yt=null,zt=null;return{setReversed:function(Ht){if(bt!==Ht){const ue=e.get("EXT_clip_control");bt?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT);const Ze=zt;zt=null,this.setClear(Ze)}bt=Ht},getReversed:function(){return bt},setTest:function(Ht){Ht?ft(o.DEPTH_TEST):Ct(o.DEPTH_TEST)},setMask:function(Ht){ut!==Ht&&!V&&(o.depthMask(Ht),ut=Ht)},setFunc:function(Ht){if(bt&&(Ht=WC[Ht]),yt!==Ht){switch(Ht){case xp:o.depthFunc(o.NEVER);break;case Sp:o.depthFunc(o.ALWAYS);break;case Mp:o.depthFunc(o.LESS);break;case fo:o.depthFunc(o.LEQUAL);break;case Ep:o.depthFunc(o.EQUAL);break;case Tp:o.depthFunc(o.GEQUAL);break;case bp:o.depthFunc(o.GREATER);break;case Ap:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}yt=Ht}},setLocked:function(Ht){V=Ht},setClear:function(Ht){zt!==Ht&&(bt&&(Ht=1-Ht),o.clearDepth(Ht),zt=Ht)},reset:function(){V=!1,ut=null,yt=null,zt=null,bt=!1}}}function u(){let V=!1,bt=null,ut=null,yt=null,zt=null,Ht=null,ue=null,Ze=null,gn=null;return{setTest:function(be){V||(be?ft(o.STENCIL_TEST):Ct(o.STENCIL_TEST))},setMask:function(be){bt!==be&&!V&&(o.stencilMask(be),bt=be)},setFunc:function(be,je,_n){(ut!==be||yt!==je||zt!==_n)&&(o.stencilFunc(be,je,_n),ut=be,yt=je,zt=_n)},setOp:function(be,je,_n){(Ht!==be||ue!==je||Ze!==_n)&&(o.stencilOp(be,je,_n),Ht=be,ue=je,Ze=_n)},setLocked:function(be){V=be},setClear:function(be){gn!==be&&(o.clearStencil(be),gn=be)},reset:function(){V=!1,bt=null,ut=null,yt=null,zt=null,Ht=null,ue=null,Ze=null,gn=null}}}const f=new i,h=new s,d=new u,p=new WeakMap,_=new WeakMap;let v={},g={},x=new WeakMap,M=[],T=null,R=!1,S=null,y=null,B=null,I=null,U=null,z=null,O=null,N=new ye(0,0,0),H=0,w=!1,b=null,F=null,it=null,st=null,pt=null;const ht=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,ot=0;const J=o.getParameter(o.VERSION);J.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(J)[1]),k=ot>=1):J.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),k=ot>=2);let xt=null,St={};const Vt=o.getParameter(o.SCISSOR_BOX),ae=o.getParameter(o.VIEWPORT),ve=new en().fromArray(Vt),D=new en().fromArray(ae);function q(V,bt,ut,yt){const zt=new Uint8Array(4),Ht=o.createTexture();o.bindTexture(V,Ht),o.texParameteri(V,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(V,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let ue=0;ue<ut;ue++)V===o.TEXTURE_3D||V===o.TEXTURE_2D_ARRAY?o.texImage3D(bt,0,o.RGBA,1,1,yt,0,o.RGBA,o.UNSIGNED_BYTE,zt):o.texImage2D(bt+ue,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,zt);return Ht}const vt={};vt[o.TEXTURE_2D]=q(o.TEXTURE_2D,o.TEXTURE_2D,1),vt[o.TEXTURE_CUBE_MAP]=q(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[o.TEXTURE_2D_ARRAY]=q(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),vt[o.TEXTURE_3D]=q(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ft(o.DEPTH_TEST),h.setFunc(fo),oe(!1),$t(Zv),ft(o.CULL_FACE),Z(hs);function ft(V){v[V]!==!0&&(o.enable(V),v[V]=!0)}function Ct(V){v[V]!==!1&&(o.disable(V),v[V]=!1)}function Nt(V,bt){return g[V]!==bt?(o.bindFramebuffer(V,bt),g[V]=bt,V===o.DRAW_FRAMEBUFFER&&(g[o.FRAMEBUFFER]=bt),V===o.FRAMEBUFFER&&(g[o.DRAW_FRAMEBUFFER]=bt),!0):!1}function Gt(V,bt){let ut=M,yt=!1;if(V){ut=x.get(bt),ut===void 0&&(ut=[],x.set(bt,ut));const zt=V.textures;if(ut.length!==zt.length||ut[0]!==o.COLOR_ATTACHMENT0){for(let Ht=0,ue=zt.length;Ht<ue;Ht++)ut[Ht]=o.COLOR_ATTACHMENT0+Ht;ut.length=zt.length,yt=!0}}else ut[0]!==o.BACK&&(ut[0]=o.BACK,yt=!0);yt&&o.drawBuffers(ut)}function Rt(V){return T!==V?(o.useProgram(V),T=V,!0):!1}const wt={[js]:o.FUNC_ADD,[fT]:o.FUNC_SUBTRACT,[hT]:o.FUNC_REVERSE_SUBTRACT};wt[dT]=o.MIN,wt[pT]=o.MAX;const Re={[mT]:o.ZERO,[gT]:o.ONE,[_T]:o.SRC_COLOR,[vp]:o.SRC_ALPHA,[ET]:o.SRC_ALPHA_SATURATE,[ST]:o.DST_COLOR,[yT]:o.DST_ALPHA,[vT]:o.ONE_MINUS_SRC_COLOR,[yp]:o.ONE_MINUS_SRC_ALPHA,[MT]:o.ONE_MINUS_DST_COLOR,[xT]:o.ONE_MINUS_DST_ALPHA,[TT]:o.CONSTANT_COLOR,[bT]:o.ONE_MINUS_CONSTANT_COLOR,[AT]:o.CONSTANT_ALPHA,[RT]:o.ONE_MINUS_CONSTANT_ALPHA};function Z(V,bt,ut,yt,zt,Ht,ue,Ze,gn,be){if(V===hs){R===!0&&(Ct(o.BLEND),R=!1);return}if(R===!1&&(ft(o.BLEND),R=!0),V!==cT){if(V!==S||be!==w){if((y!==js||U!==js)&&(o.blendEquation(o.FUNC_ADD),y=js,U=js),be)switch(V){case lo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Kv:o.blendFunc(o.ONE,o.ONE);break;case Qv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Jv:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case lo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Kv:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Qv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Jv:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}B=null,I=null,z=null,O=null,N.set(0,0,0),H=0,S=V,w=be}return}zt=zt||bt,Ht=Ht||ut,ue=ue||yt,(bt!==y||zt!==U)&&(o.blendEquationSeparate(wt[bt],wt[zt]),y=bt,U=zt),(ut!==B||yt!==I||Ht!==z||ue!==O)&&(o.blendFuncSeparate(Re[ut],Re[yt],Re[Ht],Re[ue]),B=ut,I=yt,z=Ht,O=ue),(Ze.equals(N)===!1||gn!==H)&&(o.blendColor(Ze.r,Ze.g,Ze.b,gn),N.copy(Ze),H=gn),S=V,w=!1}function Qe(V,bt){V.side===ba?Ct(o.CULL_FACE):ft(o.CULL_FACE);let ut=V.side===Jn;bt&&(ut=!ut),oe(ut),V.blending===lo&&V.transparent===!1?Z(hs):Z(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),h.setFunc(V.depthFunc),h.setTest(V.depthTest),h.setMask(V.depthWrite),f.setMask(V.colorWrite);const yt=V.stencilWrite;d.setTest(yt),yt&&(d.setMask(V.stencilWriteMask),d.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),d.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),pe(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ft(o.SAMPLE_ALPHA_TO_COVERAGE):Ct(o.SAMPLE_ALPHA_TO_COVERAGE)}function oe(V){b!==V&&(V?o.frontFace(o.CW):o.frontFace(o.CCW),b=V)}function $t(V){V!==oT?(ft(o.CULL_FACE),V!==F&&(V===Zv?o.cullFace(o.BACK):V===lT?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Ct(o.CULL_FACE),F=V}function Lt(V){V!==it&&(k&&o.lineWidth(V),it=V)}function pe(V,bt,ut){V?(ft(o.POLYGON_OFFSET_FILL),(st!==bt||pt!==ut)&&(o.polygonOffset(bt,ut),st=bt,pt=ut)):Ct(o.POLYGON_OFFSET_FILL)}function Kt(V){V?ft(o.SCISSOR_TEST):Ct(o.SCISSOR_TEST)}function L(V){V===void 0&&(V=o.TEXTURE0+ht-1),xt!==V&&(o.activeTexture(V),xt=V)}function A(V,bt,ut){ut===void 0&&(xt===null?ut=o.TEXTURE0+ht-1:ut=xt);let yt=St[ut];yt===void 0&&(yt={type:void 0,texture:void 0},St[ut]=yt),(yt.type!==V||yt.texture!==bt)&&(xt!==ut&&(o.activeTexture(ut),xt=ut),o.bindTexture(V,bt||vt[V]),yt.type=V,yt.texture=bt)}function at(){const V=St[xt];V!==void 0&&V.type!==void 0&&(o.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function _t(){try{o.compressedTexImage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $(){try{o.compressedTexImage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function nt(){try{o.texSubImage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Dt(){try{o.texSubImage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Et(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Tt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ee(){try{o.texStorage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Mt(){try{o.texStorage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ot(){try{o.texImage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Xt(){try{o.texImage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function kt(V){ve.equals(V)===!1&&(o.scissor(V.x,V.y,V.z,V.w),ve.copy(V))}function Pt(V){D.equals(V)===!1&&(o.viewport(V.x,V.y,V.z,V.w),D.copy(V))}function ie(V,bt){let ut=_.get(bt);ut===void 0&&(ut=new WeakMap,_.set(bt,ut));let yt=ut.get(V);yt===void 0&&(yt=o.getUniformBlockIndex(bt,V.name),ut.set(V,yt))}function se(V,bt){const yt=_.get(bt).get(V);p.get(bt)!==yt&&(o.uniformBlockBinding(bt,yt,V.__bindingPointIndex),p.set(bt,yt))}function Te(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},xt=null,St={},g={},x=new WeakMap,M=[],T=null,R=!1,S=null,y=null,B=null,I=null,U=null,z=null,O=null,N=new ye(0,0,0),H=0,w=!1,b=null,F=null,it=null,st=null,pt=null,ve.set(0,0,o.canvas.width,o.canvas.height),D.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:ft,disable:Ct,bindFramebuffer:Nt,drawBuffers:Gt,useProgram:Rt,setBlending:Z,setMaterial:Qe,setFlipSided:oe,setCullFace:$t,setLineWidth:Lt,setPolygonOffset:pe,setScissorTest:Kt,activeTexture:L,bindTexture:A,unbindTexture:at,compressedTexImage2D:_t,compressedTexImage3D:$,texImage2D:Ot,texImage3D:Xt,updateUBOMapping:ie,uniformBlockBinding:se,texStorage2D:ee,texStorage3D:Mt,texSubImage2D:nt,texSubImage3D:Dt,compressedTexSubImage2D:Et,compressedTexSubImage3D:Tt,scissor:kt,viewport:Pt,reset:Te}}function Yy(o,e,i,s){const u=KC(s);switch(i){case Ex:return o*e;case bx:return o*e;case Ax:return o*e*2;case Rx:return o*e/u.components*u.byteLength;case mm:return o*e/u.components*u.byteLength;case Cx:return o*e*2/u.components*u.byteLength;case gm:return o*e*2/u.components*u.byteLength;case Tx:return o*e*3/u.components*u.byteLength;case Ii:return o*e*4/u.components*u.byteLength;case _m:return o*e*4/u.components*u.byteLength;case zc:case Ic:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Bc:case Fc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Np:case Op:return Math.max(o,16)*Math.max(e,8)/4;case Up:case Lp:return Math.max(o,8)*Math.max(e,8)/2;case Pp:case zp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Ip:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Bp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Fp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Hp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Gp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Vp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Xp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case kp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Yp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case qp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case jp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Wp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Zp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Kp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Qp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Hc:case Jp:case $p:return Math.ceil(o/4)*Math.ceil(e/4)*16;case wx:case tm:return Math.ceil(o/4)*Math.ceil(e/4)*8;case em:case nm:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function KC(o){switch(o){case wa:case xx:return{byteLength:1,components:1};case Cl:case Sx:case wl:return{byteLength:2,components:1};case dm:case pm:return{byteLength:2,components:4};case Qs:case hm:case Aa:return{byteLength:4,components:1};case Mx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}function QC(o,e,i,s,u,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),_=new ne,v=new WeakMap;let g;const x=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(L,A){return M?new OffscreenCanvas(L,A):Xc("canvas")}function R(L,A,at){let _t=1;const $=Kt(L);if(($.width>at||$.height>at)&&(_t=at/Math.max($.width,$.height)),_t<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const nt=Math.floor(_t*$.width),Dt=Math.floor(_t*$.height);g===void 0&&(g=T(nt,Dt));const Et=A?T(nt,Dt):g;return Et.width=nt,Et.height=Dt,Et.getContext("2d").drawImage(L,0,0,nt,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+nt+"x"+Dt+")."),Et}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),L;return L}function S(L){return L.generateMipmaps}function y(L){o.generateMipmap(L)}function B(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function I(L,A,at,_t,$=!1){if(L!==null){if(o[L]!==void 0)return o[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let nt=A;if(A===o.RED&&(at===o.FLOAT&&(nt=o.R32F),at===o.HALF_FLOAT&&(nt=o.R16F),at===o.UNSIGNED_BYTE&&(nt=o.R8)),A===o.RED_INTEGER&&(at===o.UNSIGNED_BYTE&&(nt=o.R8UI),at===o.UNSIGNED_SHORT&&(nt=o.R16UI),at===o.UNSIGNED_INT&&(nt=o.R32UI),at===o.BYTE&&(nt=o.R8I),at===o.SHORT&&(nt=o.R16I),at===o.INT&&(nt=o.R32I)),A===o.RG&&(at===o.FLOAT&&(nt=o.RG32F),at===o.HALF_FLOAT&&(nt=o.RG16F),at===o.UNSIGNED_BYTE&&(nt=o.RG8)),A===o.RG_INTEGER&&(at===o.UNSIGNED_BYTE&&(nt=o.RG8UI),at===o.UNSIGNED_SHORT&&(nt=o.RG16UI),at===o.UNSIGNED_INT&&(nt=o.RG32UI),at===o.BYTE&&(nt=o.RG8I),at===o.SHORT&&(nt=o.RG16I),at===o.INT&&(nt=o.RG32I)),A===o.RGB_INTEGER&&(at===o.UNSIGNED_BYTE&&(nt=o.RGB8UI),at===o.UNSIGNED_SHORT&&(nt=o.RGB16UI),at===o.UNSIGNED_INT&&(nt=o.RGB32UI),at===o.BYTE&&(nt=o.RGB8I),at===o.SHORT&&(nt=o.RGB16I),at===o.INT&&(nt=o.RGB32I)),A===o.RGBA_INTEGER&&(at===o.UNSIGNED_BYTE&&(nt=o.RGBA8UI),at===o.UNSIGNED_SHORT&&(nt=o.RGBA16UI),at===o.UNSIGNED_INT&&(nt=o.RGBA32UI),at===o.BYTE&&(nt=o.RGBA8I),at===o.SHORT&&(nt=o.RGBA16I),at===o.INT&&(nt=o.RGBA32I)),A===o.RGB&&at===o.UNSIGNED_INT_5_9_9_9_REV&&(nt=o.RGB9_E5),A===o.RGBA){const Dt=$?Zc:De.getTransfer(_t);at===o.FLOAT&&(nt=o.RGBA32F),at===o.HALF_FLOAT&&(nt=o.RGBA16F),at===o.UNSIGNED_BYTE&&(nt=Dt===He?o.SRGB8_ALPHA8:o.RGBA8),at===o.UNSIGNED_SHORT_4_4_4_4&&(nt=o.RGBA4),at===o.UNSIGNED_SHORT_5_5_5_1&&(nt=o.RGB5_A1)}return(nt===o.R16F||nt===o.R32F||nt===o.RG16F||nt===o.RG32F||nt===o.RGBA16F||nt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),nt}function U(L,A){let at;return L?A===null||A===Qs||A===mo?at=o.DEPTH24_STENCIL8:A===Aa?at=o.DEPTH32F_STENCIL8:A===Cl&&(at=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Qs||A===mo?at=o.DEPTH_COMPONENT24:A===Aa?at=o.DEPTH_COMPONENT32F:A===Cl&&(at=o.DEPTH_COMPONENT16),at}function z(L,A){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==Bi&&L.minFilter!==ta?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function O(L){const A=L.target;A.removeEventListener("dispose",O),H(A),A.isVideoTexture&&v.delete(A)}function N(L){const A=L.target;A.removeEventListener("dispose",N),b(A)}function H(L){const A=s.get(L);if(A.__webglInit===void 0)return;const at=L.source,_t=x.get(at);if(_t){const $=_t[A.__cacheKey];$.usedTimes--,$.usedTimes===0&&w(L),Object.keys(_t).length===0&&x.delete(at)}s.remove(L)}function w(L){const A=s.get(L);o.deleteTexture(A.__webglTexture);const at=L.source,_t=x.get(at);delete _t[A.__cacheKey],h.memory.textures--}function b(L){const A=s.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),s.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(A.__webglFramebuffer[_t]))for(let $=0;$<A.__webglFramebuffer[_t].length;$++)o.deleteFramebuffer(A.__webglFramebuffer[_t][$]);else o.deleteFramebuffer(A.__webglFramebuffer[_t]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[_t])}else{if(Array.isArray(A.__webglFramebuffer))for(let _t=0;_t<A.__webglFramebuffer.length;_t++)o.deleteFramebuffer(A.__webglFramebuffer[_t]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let _t=0;_t<A.__webglColorRenderbuffer.length;_t++)A.__webglColorRenderbuffer[_t]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[_t]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const at=L.textures;for(let _t=0,$=at.length;_t<$;_t++){const nt=s.get(at[_t]);nt.__webglTexture&&(o.deleteTexture(nt.__webglTexture),h.memory.textures--),s.remove(at[_t])}s.remove(L)}let F=0;function it(){F=0}function st(){const L=F;return L>=u.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+u.maxTextures),F+=1,L}function pt(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function ht(L,A){const at=s.get(L);if(L.isVideoTexture&&Lt(L),L.isRenderTargetTexture===!1&&L.version>0&&at.__version!==L.version){const _t=L.image;if(_t===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{D(at,L,A);return}}i.bindTexture(o.TEXTURE_2D,at.__webglTexture,o.TEXTURE0+A)}function k(L,A){const at=s.get(L);if(L.version>0&&at.__version!==L.version){D(at,L,A);return}i.bindTexture(o.TEXTURE_2D_ARRAY,at.__webglTexture,o.TEXTURE0+A)}function ot(L,A){const at=s.get(L);if(L.version>0&&at.__version!==L.version){D(at,L,A);return}i.bindTexture(o.TEXTURE_3D,at.__webglTexture,o.TEXTURE0+A)}function J(L,A){const at=s.get(L);if(L.version>0&&at.__version!==L.version){q(at,L,A);return}i.bindTexture(o.TEXTURE_CUBE_MAP,at.__webglTexture,o.TEXTURE0+A)}const xt={[wp]:o.REPEAT,[Zs]:o.CLAMP_TO_EDGE,[Dp]:o.MIRRORED_REPEAT},St={[Bi]:o.NEAREST,[IT]:o.NEAREST_MIPMAP_NEAREST,[ec]:o.NEAREST_MIPMAP_LINEAR,[ta]:o.LINEAR,[Pd]:o.LINEAR_MIPMAP_NEAREST,[Ks]:o.LINEAR_MIPMAP_LINEAR},Vt={[GT]:o.NEVER,[jT]:o.ALWAYS,[VT]:o.LESS,[Ux]:o.LEQUAL,[XT]:o.EQUAL,[qT]:o.GEQUAL,[kT]:o.GREATER,[YT]:o.NOTEQUAL};function ae(L,A){if(A.type===Aa&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===ta||A.magFilter===Pd||A.magFilter===ec||A.magFilter===Ks||A.minFilter===ta||A.minFilter===Pd||A.minFilter===ec||A.minFilter===Ks)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,xt[A.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,xt[A.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,xt[A.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,St[A.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,St[A.minFilter]),A.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,Vt[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Bi||A.minFilter!==ec&&A.minFilter!==Ks||A.type===Aa&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||s.get(A).__currentAnisotropy){const at=e.get("EXT_texture_filter_anisotropic");o.texParameterf(L,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,u.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy}}}function ve(L,A){let at=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",O));const _t=A.source;let $=x.get(_t);$===void 0&&($={},x.set(_t,$));const nt=pt(A);if(nt!==L.__cacheKey){$[nt]===void 0&&($[nt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,at=!0),$[nt].usedTimes++;const Dt=$[L.__cacheKey];Dt!==void 0&&($[L.__cacheKey].usedTimes--,Dt.usedTimes===0&&w(A)),L.__cacheKey=nt,L.__webglTexture=$[nt].texture}return at}function D(L,A,at){let _t=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(_t=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(_t=o.TEXTURE_3D);const $=ve(L,A),nt=A.source;i.bindTexture(_t,L.__webglTexture,o.TEXTURE0+at);const Dt=s.get(nt);if(nt.version!==Dt.__version||$===!0){i.activeTexture(o.TEXTURE0+at);const Et=De.getPrimaries(De.workingColorSpace),Tt=A.colorSpace===fs?null:De.getPrimaries(A.colorSpace),ee=A.colorSpace===fs||Et===Tt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let Mt=R(A.image,!1,u.maxTextureSize);Mt=pe(A,Mt);const Ot=f.convert(A.format,A.colorSpace),Xt=f.convert(A.type);let kt=I(A.internalFormat,Ot,Xt,A.colorSpace,A.isVideoTexture);ae(_t,A);let Pt;const ie=A.mipmaps,se=A.isVideoTexture!==!0,Te=Dt.__version===void 0||$===!0,V=nt.dataReady,bt=z(A,Mt);if(A.isDepthTexture)kt=U(A.format===go,A.type),Te&&(se?i.texStorage2D(o.TEXTURE_2D,1,kt,Mt.width,Mt.height):i.texImage2D(o.TEXTURE_2D,0,kt,Mt.width,Mt.height,0,Ot,Xt,null));else if(A.isDataTexture)if(ie.length>0){se&&Te&&i.texStorage2D(o.TEXTURE_2D,bt,kt,ie[0].width,ie[0].height);for(let ut=0,yt=ie.length;ut<yt;ut++)Pt=ie[ut],se?V&&i.texSubImage2D(o.TEXTURE_2D,ut,0,0,Pt.width,Pt.height,Ot,Xt,Pt.data):i.texImage2D(o.TEXTURE_2D,ut,kt,Pt.width,Pt.height,0,Ot,Xt,Pt.data);A.generateMipmaps=!1}else se?(Te&&i.texStorage2D(o.TEXTURE_2D,bt,kt,Mt.width,Mt.height),V&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Mt.width,Mt.height,Ot,Xt,Mt.data)):i.texImage2D(o.TEXTURE_2D,0,kt,Mt.width,Mt.height,0,Ot,Xt,Mt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){se&&Te&&i.texStorage3D(o.TEXTURE_2D_ARRAY,bt,kt,ie[0].width,ie[0].height,Mt.depth);for(let ut=0,yt=ie.length;ut<yt;ut++)if(Pt=ie[ut],A.format!==Ii)if(Ot!==null)if(se){if(V)if(A.layerUpdates.size>0){const zt=Yy(Pt.width,Pt.height,A.format,A.type);for(const Ht of A.layerUpdates){const ue=Pt.data.subarray(Ht*zt/Pt.data.BYTES_PER_ELEMENT,(Ht+1)*zt/Pt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ut,0,0,Ht,Pt.width,Pt.height,1,Ot,ue)}A.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ut,0,0,0,Pt.width,Pt.height,Mt.depth,Ot,Pt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ut,kt,Pt.width,Pt.height,Mt.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?V&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ut,0,0,0,Pt.width,Pt.height,Mt.depth,Ot,Xt,Pt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ut,kt,Pt.width,Pt.height,Mt.depth,0,Ot,Xt,Pt.data)}else{se&&Te&&i.texStorage2D(o.TEXTURE_2D,bt,kt,ie[0].width,ie[0].height);for(let ut=0,yt=ie.length;ut<yt;ut++)Pt=ie[ut],A.format!==Ii?Ot!==null?se?V&&i.compressedTexSubImage2D(o.TEXTURE_2D,ut,0,0,Pt.width,Pt.height,Ot,Pt.data):i.compressedTexImage2D(o.TEXTURE_2D,ut,kt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?V&&i.texSubImage2D(o.TEXTURE_2D,ut,0,0,Pt.width,Pt.height,Ot,Xt,Pt.data):i.texImage2D(o.TEXTURE_2D,ut,kt,Pt.width,Pt.height,0,Ot,Xt,Pt.data)}else if(A.isDataArrayTexture)if(se){if(Te&&i.texStorage3D(o.TEXTURE_2D_ARRAY,bt,kt,Mt.width,Mt.height,Mt.depth),V)if(A.layerUpdates.size>0){const ut=Yy(Mt.width,Mt.height,A.format,A.type);for(const yt of A.layerUpdates){const zt=Mt.data.subarray(yt*ut/Mt.data.BYTES_PER_ELEMENT,(yt+1)*ut/Mt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,yt,Mt.width,Mt.height,1,Ot,Xt,zt)}A.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Ot,Xt,Mt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,kt,Mt.width,Mt.height,Mt.depth,0,Ot,Xt,Mt.data);else if(A.isData3DTexture)se?(Te&&i.texStorage3D(o.TEXTURE_3D,bt,kt,Mt.width,Mt.height,Mt.depth),V&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Ot,Xt,Mt.data)):i.texImage3D(o.TEXTURE_3D,0,kt,Mt.width,Mt.height,Mt.depth,0,Ot,Xt,Mt.data);else if(A.isFramebufferTexture){if(Te)if(se)i.texStorage2D(o.TEXTURE_2D,bt,kt,Mt.width,Mt.height);else{let ut=Mt.width,yt=Mt.height;for(let zt=0;zt<bt;zt++)i.texImage2D(o.TEXTURE_2D,zt,kt,ut,yt,0,Ot,Xt,null),ut>>=1,yt>>=1}}else if(ie.length>0){if(se&&Te){const ut=Kt(ie[0]);i.texStorage2D(o.TEXTURE_2D,bt,kt,ut.width,ut.height)}for(let ut=0,yt=ie.length;ut<yt;ut++)Pt=ie[ut],se?V&&i.texSubImage2D(o.TEXTURE_2D,ut,0,0,Ot,Xt,Pt):i.texImage2D(o.TEXTURE_2D,ut,kt,Ot,Xt,Pt);A.generateMipmaps=!1}else if(se){if(Te){const ut=Kt(Mt);i.texStorage2D(o.TEXTURE_2D,bt,kt,ut.width,ut.height)}V&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Ot,Xt,Mt)}else i.texImage2D(o.TEXTURE_2D,0,kt,Ot,Xt,Mt);S(A)&&y(_t),Dt.__version=nt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function q(L,A,at){if(A.image.length!==6)return;const _t=ve(L,A),$=A.source;i.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+at);const nt=s.get($);if($.version!==nt.__version||_t===!0){i.activeTexture(o.TEXTURE0+at);const Dt=De.getPrimaries(De.workingColorSpace),Et=A.colorSpace===fs?null:De.getPrimaries(A.colorSpace),Tt=A.colorSpace===fs||Dt===Et?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);const ee=A.isCompressedTexture||A.image[0].isCompressedTexture,Mt=A.image[0]&&A.image[0].isDataTexture,Ot=[];for(let yt=0;yt<6;yt++)!ee&&!Mt?Ot[yt]=R(A.image[yt],!0,u.maxCubemapSize):Ot[yt]=Mt?A.image[yt].image:A.image[yt],Ot[yt]=pe(A,Ot[yt]);const Xt=Ot[0],kt=f.convert(A.format,A.colorSpace),Pt=f.convert(A.type),ie=I(A.internalFormat,kt,Pt,A.colorSpace),se=A.isVideoTexture!==!0,Te=nt.__version===void 0||_t===!0,V=$.dataReady;let bt=z(A,Xt);ae(o.TEXTURE_CUBE_MAP,A);let ut;if(ee){se&&Te&&i.texStorage2D(o.TEXTURE_CUBE_MAP,bt,ie,Xt.width,Xt.height);for(let yt=0;yt<6;yt++){ut=Ot[yt].mipmaps;for(let zt=0;zt<ut.length;zt++){const Ht=ut[zt];A.format!==Ii?kt!==null?se?V&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt,0,0,Ht.width,Ht.height,kt,Ht.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt,ie,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):se?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt,0,0,Ht.width,Ht.height,kt,Pt,Ht.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt,ie,Ht.width,Ht.height,0,kt,Pt,Ht.data)}}}else{if(ut=A.mipmaps,se&&Te){ut.length>0&&bt++;const yt=Kt(Ot[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,bt,ie,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(Mt){se?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Ot[yt].width,Ot[yt].height,kt,Pt,Ot[yt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ie,Ot[yt].width,Ot[yt].height,0,kt,Pt,Ot[yt].data);for(let zt=0;zt<ut.length;zt++){const ue=ut[zt].image[yt].image;se?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt+1,0,0,ue.width,ue.height,kt,Pt,ue.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt+1,ie,ue.width,ue.height,0,kt,Pt,ue.data)}}else{se?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,kt,Pt,Ot[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ie,kt,Pt,Ot[yt]);for(let zt=0;zt<ut.length;zt++){const Ht=ut[zt];se?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt+1,0,0,kt,Pt,Ht.image[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt+1,ie,kt,Pt,Ht.image[yt])}}}S(A)&&y(o.TEXTURE_CUBE_MAP),nt.__version=$.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function vt(L,A,at,_t,$,nt){const Dt=f.convert(at.format,at.colorSpace),Et=f.convert(at.type),Tt=I(at.internalFormat,Dt,Et,at.colorSpace),ee=s.get(A),Mt=s.get(at);if(Mt.__renderTarget=A,!ee.__hasExternalTextures){const Ot=Math.max(1,A.width>>nt),Xt=Math.max(1,A.height>>nt);$===o.TEXTURE_3D||$===o.TEXTURE_2D_ARRAY?i.texImage3D($,nt,Tt,Ot,Xt,A.depth,0,Dt,Et,null):i.texImage2D($,nt,Tt,Ot,Xt,0,Dt,Et,null)}i.bindFramebuffer(o.FRAMEBUFFER,L),$t(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,_t,$,Mt.__webglTexture,0,oe(A)):($===o.TEXTURE_2D||$>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,_t,$,Mt.__webglTexture,nt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function ft(L,A,at){if(o.bindRenderbuffer(o.RENDERBUFFER,L),A.depthBuffer){const _t=A.depthTexture,$=_t&&_t.isDepthTexture?_t.type:null,nt=U(A.stencilBuffer,$),Dt=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Et=oe(A);$t(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Et,nt,A.width,A.height):at?o.renderbufferStorageMultisample(o.RENDERBUFFER,Et,nt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,nt,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Dt,o.RENDERBUFFER,L)}else{const _t=A.textures;for(let $=0;$<_t.length;$++){const nt=_t[$],Dt=f.convert(nt.format,nt.colorSpace),Et=f.convert(nt.type),Tt=I(nt.internalFormat,Dt,Et,nt.colorSpace),ee=oe(A);at&&$t(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ee,Tt,A.width,A.height):$t(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ee,Tt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,Tt,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ct(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const _t=s.get(A.depthTexture);_t.__renderTarget=A,(!_t.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ht(A.depthTexture,0);const $=_t.__webglTexture,nt=oe(A);if(A.depthTexture.format===uo)$t(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,$,0,nt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,$,0);else if(A.depthTexture.format===go)$t(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,$,0,nt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Nt(L){const A=s.get(L),at=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const _t=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),_t){const $=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,_t.removeEventListener("dispose",$)};_t.addEventListener("dispose",$),A.__depthDisposeCallback=$}A.__boundDepthTexture=_t}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(at)throw new Error("target.depthTexture not supported in Cube render targets");Ct(A.__webglFramebuffer,L)}else if(at){A.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[_t]),A.__webglDepthbuffer[_t]===void 0)A.__webglDepthbuffer[_t]=o.createRenderbuffer(),ft(A.__webglDepthbuffer[_t],L,!1);else{const $=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,nt=A.__webglDepthbuffer[_t];o.bindRenderbuffer(o.RENDERBUFFER,nt),o.framebufferRenderbuffer(o.FRAMEBUFFER,$,o.RENDERBUFFER,nt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),ft(A.__webglDepthbuffer,L,!1);else{const _t=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,$=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,$),o.framebufferRenderbuffer(o.FRAMEBUFFER,_t,o.RENDERBUFFER,$)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Gt(L,A,at){const _t=s.get(L);A!==void 0&&vt(_t.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),at!==void 0&&Nt(L)}function Rt(L){const A=L.texture,at=s.get(L),_t=s.get(A);L.addEventListener("dispose",N);const $=L.textures,nt=L.isWebGLCubeRenderTarget===!0,Dt=$.length>1;if(Dt||(_t.__webglTexture===void 0&&(_t.__webglTexture=o.createTexture()),_t.__version=A.version,h.memory.textures++),nt){at.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(A.mipmaps&&A.mipmaps.length>0){at.__webglFramebuffer[Et]=[];for(let Tt=0;Tt<A.mipmaps.length;Tt++)at.__webglFramebuffer[Et][Tt]=o.createFramebuffer()}else at.__webglFramebuffer[Et]=o.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){at.__webglFramebuffer=[];for(let Et=0;Et<A.mipmaps.length;Et++)at.__webglFramebuffer[Et]=o.createFramebuffer()}else at.__webglFramebuffer=o.createFramebuffer();if(Dt)for(let Et=0,Tt=$.length;Et<Tt;Et++){const ee=s.get($[Et]);ee.__webglTexture===void 0&&(ee.__webglTexture=o.createTexture(),h.memory.textures++)}if(L.samples>0&&$t(L)===!1){at.__webglMultisampledFramebuffer=o.createFramebuffer(),at.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let Et=0;Et<$.length;Et++){const Tt=$[Et];at.__webglColorRenderbuffer[Et]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,at.__webglColorRenderbuffer[Et]);const ee=f.convert(Tt.format,Tt.colorSpace),Mt=f.convert(Tt.type),Ot=I(Tt.internalFormat,ee,Mt,Tt.colorSpace,L.isXRRenderTarget===!0),Xt=oe(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,Xt,Ot,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Et,o.RENDERBUFFER,at.__webglColorRenderbuffer[Et])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(at.__webglDepthRenderbuffer=o.createRenderbuffer(),ft(at.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(nt){i.bindTexture(o.TEXTURE_CUBE_MAP,_t.__webglTexture),ae(o.TEXTURE_CUBE_MAP,A);for(let Et=0;Et<6;Et++)if(A.mipmaps&&A.mipmaps.length>0)for(let Tt=0;Tt<A.mipmaps.length;Tt++)vt(at.__webglFramebuffer[Et][Tt],L,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Tt);else vt(at.__webglFramebuffer[Et],L,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);S(A)&&y(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Dt){for(let Et=0,Tt=$.length;Et<Tt;Et++){const ee=$[Et],Mt=s.get(ee);i.bindTexture(o.TEXTURE_2D,Mt.__webglTexture),ae(o.TEXTURE_2D,ee),vt(at.__webglFramebuffer,L,ee,o.COLOR_ATTACHMENT0+Et,o.TEXTURE_2D,0),S(ee)&&y(o.TEXTURE_2D)}i.unbindTexture()}else{let Et=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Et=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Et,_t.__webglTexture),ae(Et,A),A.mipmaps&&A.mipmaps.length>0)for(let Tt=0;Tt<A.mipmaps.length;Tt++)vt(at.__webglFramebuffer[Tt],L,A,o.COLOR_ATTACHMENT0,Et,Tt);else vt(at.__webglFramebuffer,L,A,o.COLOR_ATTACHMENT0,Et,0);S(A)&&y(Et),i.unbindTexture()}L.depthBuffer&&Nt(L)}function wt(L){const A=L.textures;for(let at=0,_t=A.length;at<_t;at++){const $=A[at];if(S($)){const nt=B(L),Dt=s.get($).__webglTexture;i.bindTexture(nt,Dt),y(nt),i.unbindTexture()}}}const Re=[],Z=[];function Qe(L){if(L.samples>0){if($t(L)===!1){const A=L.textures,at=L.width,_t=L.height;let $=o.COLOR_BUFFER_BIT;const nt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Dt=s.get(L),Et=A.length>1;if(Et)for(let Tt=0;Tt<A.length;Tt++)i.bindFramebuffer(o.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Tt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Dt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Tt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Tt=0;Tt<A.length;Tt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&($|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&($|=o.STENCIL_BUFFER_BIT)),Et){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Dt.__webglColorRenderbuffer[Tt]);const ee=s.get(A[Tt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,ee,0)}o.blitFramebuffer(0,0,at,_t,0,0,at,_t,$,o.NEAREST),p===!0&&(Re.length=0,Z.length=0,Re.push(o.COLOR_ATTACHMENT0+Tt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Re.push(nt),Z.push(nt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Z)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Re))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Et)for(let Tt=0;Tt<A.length;Tt++){i.bindFramebuffer(o.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Tt,o.RENDERBUFFER,Dt.__webglColorRenderbuffer[Tt]);const ee=s.get(A[Tt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Dt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Tt,o.TEXTURE_2D,ee,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&p){const A=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function oe(L){return Math.min(u.maxSamples,L.samples)}function $t(L){const A=s.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Lt(L){const A=h.render.frame;v.get(L)!==A&&(v.set(L,A),L.update())}function pe(L,A){const at=L.colorSpace,_t=L.format,$=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||at!==vo&&at!==fs&&(De.getTransfer(at)===He?(_t!==Ii||$!==wa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",at)),A}function Kt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(_.width=L.naturalWidth||L.width,_.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(_.width=L.displayWidth,_.height=L.displayHeight):(_.width=L.width,_.height=L.height),_}this.allocateTextureUnit=st,this.resetTextureUnits=it,this.setTexture2D=ht,this.setTexture2DArray=k,this.setTexture3D=ot,this.setTextureCube=J,this.rebindTextures=Gt,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=$t}function JC(o,e){function i(s,u=fs){let f;const h=De.getTransfer(u);if(s===wa)return o.UNSIGNED_BYTE;if(s===dm)return o.UNSIGNED_SHORT_4_4_4_4;if(s===pm)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Mx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===xx)return o.BYTE;if(s===Sx)return o.SHORT;if(s===Cl)return o.UNSIGNED_SHORT;if(s===hm)return o.INT;if(s===Qs)return o.UNSIGNED_INT;if(s===Aa)return o.FLOAT;if(s===wl)return o.HALF_FLOAT;if(s===Ex)return o.ALPHA;if(s===Tx)return o.RGB;if(s===Ii)return o.RGBA;if(s===bx)return o.LUMINANCE;if(s===Ax)return o.LUMINANCE_ALPHA;if(s===uo)return o.DEPTH_COMPONENT;if(s===go)return o.DEPTH_STENCIL;if(s===Rx)return o.RED;if(s===mm)return o.RED_INTEGER;if(s===Cx)return o.RG;if(s===gm)return o.RG_INTEGER;if(s===_m)return o.RGBA_INTEGER;if(s===zc||s===Ic||s===Bc||s===Fc)if(h===He)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===zc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Ic)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Bc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Fc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===zc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Ic)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Bc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Fc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Up||s===Np||s===Lp||s===Op)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===Up)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Np)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Lp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Op)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Pp||s===zp||s===Ip)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===Pp||s===zp)return h===He?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===Ip)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Bp||s===Fp||s===Hp||s===Gp||s===Vp||s===Xp||s===kp||s===Yp||s===qp||s===jp||s===Wp||s===Zp||s===Kp||s===Qp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===Bp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Fp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Hp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Gp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Vp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Xp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===kp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Yp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===qp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===jp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Wp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Zp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Kp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Qp)return h===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Hc||s===Jp||s===$p)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===Hc)return h===He?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Jp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===$p)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===wx||s===tm||s===em||s===nm)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===Hc)return f.COMPRESSED_RED_RGTC1_EXT;if(s===tm)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===em)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===nm)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===mo?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}class $C extends di{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Mc extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tw={type:"move"};class up{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let u=null,f=null,h=null;const d=this._targetRay,p=this._grip,_=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(_&&e.hand){h=!0;for(const R of e.hand.values()){const S=i.getJointPose(R,s),y=this._getHandJoint(_,R);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const v=_.joints["index-finger-tip"],g=_.joints["thumb-tip"],x=v.position.distanceTo(g.position),M=.02,T=.005;_.inputState.pinching&&x>M+T?(_.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!_.inputState.pinching&&x<=M-T&&(_.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,s),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(u=i.getPose(e.targetRaySpace,s),u===null&&f!==null&&(u=f),u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,u.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(u.linearVelocity)):d.hasLinearVelocity=!1,u.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(u.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(tw)))}return d!==null&&(d.visible=u!==null),p!==null&&(p.visible=f!==null),_!==null&&(_.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new Mc;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const ew=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nw=`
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

}`;class iw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const u=new Xn,f=e.properties.get(u);f.__webglTexture=i.texture,(i.depthNear!=s.depthNear||i.depthFar!=s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=u}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new gs({vertexShader:ew,fragmentShader:nw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new mi(new Ul(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class aw extends tr{constructor(e,i){super();const s=this;let u=null,f=1,h=null,d="local-floor",p=1,_=null,v=null,g=null,x=null,M=null,T=null;const R=new iw,S=i.getContextAttributes();let y=null,B=null;const I=[],U=[],z=new ne;let O=null;const N=new di;N.viewport=new en;const H=new di;H.viewport=new en;const w=[N,H],b=new $C;let F=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let q=I[D];return q===void 0&&(q=new up,I[D]=q),q.getTargetRaySpace()},this.getControllerGrip=function(D){let q=I[D];return q===void 0&&(q=new up,I[D]=q),q.getGripSpace()},this.getHand=function(D){let q=I[D];return q===void 0&&(q=new up,I[D]=q),q.getHandSpace()};function st(D){const q=U.indexOf(D.inputSource);if(q===-1)return;const vt=I[q];vt!==void 0&&(vt.update(D.inputSource,D.frame,_||h),vt.dispatchEvent({type:D.type,data:D.inputSource}))}function pt(){u.removeEventListener("select",st),u.removeEventListener("selectstart",st),u.removeEventListener("selectend",st),u.removeEventListener("squeeze",st),u.removeEventListener("squeezestart",st),u.removeEventListener("squeezeend",st),u.removeEventListener("end",pt),u.removeEventListener("inputsourceschange",ht);for(let D=0;D<I.length;D++){const q=U[D];q!==null&&(U[D]=null,I[D].disconnect(q))}F=null,it=null,R.reset(),e.setRenderTarget(y),M=null,x=null,g=null,u=null,B=null,ve.stop(),s.isPresenting=!1,e.setPixelRatio(O),e.setSize(z.width,z.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){f=D,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){d=D,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return _||h},this.setReferenceSpace=function(D){_=D},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return g},this.getFrame=function(){return T},this.getSession=function(){return u},this.setSession=async function(D){if(u=D,u!==null){if(y=e.getRenderTarget(),u.addEventListener("select",st),u.addEventListener("selectstart",st),u.addEventListener("selectend",st),u.addEventListener("squeeze",st),u.addEventListener("squeezestart",st),u.addEventListener("squeezeend",st),u.addEventListener("end",pt),u.addEventListener("inputsourceschange",ht),S.xrCompatible!==!0&&await i.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(z),u.renderState.layers===void 0){const q={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(u,i,q),u.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),B=new Js(M.framebufferWidth,M.framebufferHeight,{format:Ii,type:wa,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let q=null,vt=null,ft=null;S.depth&&(ft=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,q=S.stencil?go:uo,vt=S.stencil?mo:Qs);const Ct={colorFormat:i.RGBA8,depthFormat:ft,scaleFactor:f};g=new XRWebGLBinding(u,i),x=g.createProjectionLayer(Ct),u.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),B=new Js(x.textureWidth,x.textureHeight,{format:Ii,type:wa,depthTexture:new Vx(x.textureWidth,x.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}B.isXRRenderTarget=!0,this.setFoveation(p),_=null,h=await u.requestReferenceSpace(d),ve.setContext(u),ve.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function ht(D){for(let q=0;q<D.removed.length;q++){const vt=D.removed[q],ft=U.indexOf(vt);ft>=0&&(U[ft]=null,I[ft].disconnect(vt))}for(let q=0;q<D.added.length;q++){const vt=D.added[q];let ft=U.indexOf(vt);if(ft===-1){for(let Nt=0;Nt<I.length;Nt++)if(Nt>=U.length){U.push(vt),ft=Nt;break}else if(U[Nt]===null){U[Nt]=vt,ft=Nt;break}if(ft===-1)break}const Ct=I[ft];Ct&&Ct.connect(vt)}}const k=new X,ot=new X;function J(D,q,vt){k.setFromMatrixPosition(q.matrixWorld),ot.setFromMatrixPosition(vt.matrixWorld);const ft=k.distanceTo(ot),Ct=q.projectionMatrix.elements,Nt=vt.projectionMatrix.elements,Gt=Ct[14]/(Ct[10]-1),Rt=Ct[14]/(Ct[10]+1),wt=(Ct[9]+1)/Ct[5],Re=(Ct[9]-1)/Ct[5],Z=(Ct[8]-1)/Ct[0],Qe=(Nt[8]+1)/Nt[0],oe=Gt*Z,$t=Gt*Qe,Lt=ft/(-Z+Qe),pe=Lt*-Z;if(q.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(pe),D.translateZ(Lt),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),Ct[10]===-1)D.projectionMatrix.copy(q.projectionMatrix),D.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{const Kt=Gt+Lt,L=Rt+Lt,A=oe-pe,at=$t+(ft-pe),_t=wt*Rt/L*Kt,$=Re*Rt/L*Kt;D.projectionMatrix.makePerspective(A,at,_t,$,Kt,L),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function xt(D,q){q===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(q.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(u===null)return;let q=D.near,vt=D.far;R.texture!==null&&(R.depthNear>0&&(q=R.depthNear),R.depthFar>0&&(vt=R.depthFar)),b.near=H.near=N.near=q,b.far=H.far=N.far=vt,(F!==b.near||it!==b.far)&&(u.updateRenderState({depthNear:b.near,depthFar:b.far}),F=b.near,it=b.far),N.layers.mask=D.layers.mask|2,H.layers.mask=D.layers.mask|4,b.layers.mask=N.layers.mask|H.layers.mask;const ft=D.parent,Ct=b.cameras;xt(b,ft);for(let Nt=0;Nt<Ct.length;Nt++)xt(Ct[Nt],ft);Ct.length===2?J(b,N,H):b.projectionMatrix.copy(N.projectionMatrix),St(D,b,ft)};function St(D,q,vt){vt===null?D.matrix.copy(q.matrixWorld):(D.matrix.copy(vt.matrixWorld),D.matrix.invert(),D.matrix.multiply(q.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(q.projectionMatrix),D.projectionMatrixInverse.copy(q.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=am*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(x===null&&M===null))return p},this.setFoveation=function(D){p=D,x!==null&&(x.fixedFoveation=D),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=D)},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(b)};let Vt=null;function ae(D,q){if(v=q.getViewerPose(_||h),T=q,v!==null){const vt=v.views;M!==null&&(e.setRenderTargetFramebuffer(B,M.framebuffer),e.setRenderTarget(B));let ft=!1;vt.length!==b.cameras.length&&(b.cameras.length=0,ft=!0);for(let Nt=0;Nt<vt.length;Nt++){const Gt=vt[Nt];let Rt=null;if(M!==null)Rt=M.getViewport(Gt);else{const Re=g.getViewSubImage(x,Gt);Rt=Re.viewport,Nt===0&&(e.setRenderTargetTextures(B,Re.colorTexture,x.ignoreDepthValues?void 0:Re.depthStencilTexture),e.setRenderTarget(B))}let wt=w[Nt];wt===void 0&&(wt=new di,wt.layers.enable(Nt),wt.viewport=new en,w[Nt]=wt),wt.matrix.fromArray(Gt.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(Gt.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),Nt===0&&(b.matrix.copy(wt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ft===!0&&b.cameras.push(wt)}const Ct=u.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){const Nt=g.getDepthInformation(vt[0]);Nt&&Nt.isValid&&Nt.texture&&R.init(e,Nt,u.renderState)}}for(let vt=0;vt<I.length;vt++){const ft=U[vt],Ct=I[vt];ft!==null&&Ct!==void 0&&Ct.update(ft,q,_||h)}Vt&&Vt(D,q),q.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:q}),T=null}const ve=new Gx;ve.setAnimationLoop(ae),this.setAnimationLoop=function(D){Vt=D},this.dispose=function(){}}}const ks=new ea,sw=new We;function rw(o,e){function i(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function s(S,y){y.color.getRGB(S.fogColor.value,Bx(o)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function u(S,y,B,I,U){y.isMeshBasicMaterial||y.isMeshLambertMaterial?f(S,y):y.isMeshToonMaterial?(f(S,y),g(S,y)):y.isMeshPhongMaterial?(f(S,y),v(S,y)):y.isMeshStandardMaterial?(f(S,y),x(S,y),y.isMeshPhysicalMaterial&&M(S,y,U)):y.isMeshMatcapMaterial?(f(S,y),T(S,y)):y.isMeshDepthMaterial?f(S,y):y.isMeshDistanceMaterial?(f(S,y),R(S,y)):y.isMeshNormalMaterial?f(S,y):y.isLineBasicMaterial?(h(S,y),y.isLineDashedMaterial&&d(S,y)):y.isPointsMaterial?p(S,y,B,I):y.isSpriteMaterial?_(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function f(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,i(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,i(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===Jn&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,i(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===Jn&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,i(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,i(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const B=e.get(y),I=B.envMap,U=B.envMapRotation;I&&(S.envMap.value=I,ks.copy(U),ks.x*=-1,ks.y*=-1,ks.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),S.envMapRotation.value.setFromMatrix4(sw.makeRotationFromEuler(ks)),S.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,S.aoMapTransform))}function h(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,i(y.map,S.mapTransform))}function d(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function p(S,y,B,I){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*B,S.scale.value=I*.5,y.map&&(S.map.value=y.map,i(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function _(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,i(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function v(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function g(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function x(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function M(S,y,B){S.ior.value=y.ior,y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Jn&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=B.texture,S.transmissionSamplerSize.value.set(B.width,B.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,S.specularIntensityMapTransform))}function T(S,y){y.matcap&&(S.matcap.value=y.matcap)}function R(S,y){const B=e.get(y).light;S.referencePosition.value.setFromMatrixPosition(B.matrixWorld),S.nearDistance.value=B.shadow.camera.near,S.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:u}}function ow(o,e,i,s){let u={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(B,I){const U=I.program;s.uniformBlockBinding(B,U)}function _(B,I){let U=u[B.id];U===void 0&&(T(B),U=v(B),u[B.id]=U,B.addEventListener("dispose",S));const z=I.program;s.updateUBOMapping(B,z);const O=e.render.frame;f[B.id]!==O&&(x(B),f[B.id]=O)}function v(B){const I=g();B.__bindingPointIndex=I;const U=o.createBuffer(),z=B.__size,O=B.usage;return o.bindBuffer(o.UNIFORM_BUFFER,U),o.bufferData(o.UNIFORM_BUFFER,z,O),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,I,U),U}function g(){for(let B=0;B<d;B++)if(h.indexOf(B)===-1)return h.push(B),B;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(B){const I=u[B.id],U=B.uniforms,z=B.__cache;o.bindBuffer(o.UNIFORM_BUFFER,I);for(let O=0,N=U.length;O<N;O++){const H=Array.isArray(U[O])?U[O]:[U[O]];for(let w=0,b=H.length;w<b;w++){const F=H[w];if(M(F,O,w,z)===!0){const it=F.__offset,st=Array.isArray(F.value)?F.value:[F.value];let pt=0;for(let ht=0;ht<st.length;ht++){const k=st[ht],ot=R(k);typeof k=="number"||typeof k=="boolean"?(F.__data[0]=k,o.bufferSubData(o.UNIFORM_BUFFER,it+pt,F.__data)):k.isMatrix3?(F.__data[0]=k.elements[0],F.__data[1]=k.elements[1],F.__data[2]=k.elements[2],F.__data[3]=0,F.__data[4]=k.elements[3],F.__data[5]=k.elements[4],F.__data[6]=k.elements[5],F.__data[7]=0,F.__data[8]=k.elements[6],F.__data[9]=k.elements[7],F.__data[10]=k.elements[8],F.__data[11]=0):(k.toArray(F.__data,pt),pt+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,it,F.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(B,I,U,z){const O=B.value,N=I+"_"+U;if(z[N]===void 0)return typeof O=="number"||typeof O=="boolean"?z[N]=O:z[N]=O.clone(),!0;{const H=z[N];if(typeof O=="number"||typeof O=="boolean"){if(H!==O)return z[N]=O,!0}else if(H.equals(O)===!1)return H.copy(O),!0}return!1}function T(B){const I=B.uniforms;let U=0;const z=16;for(let N=0,H=I.length;N<H;N++){const w=Array.isArray(I[N])?I[N]:[I[N]];for(let b=0,F=w.length;b<F;b++){const it=w[b],st=Array.isArray(it.value)?it.value:[it.value];for(let pt=0,ht=st.length;pt<ht;pt++){const k=st[pt],ot=R(k),J=U%z,xt=J%ot.boundary,St=J+xt;U+=xt,St!==0&&z-St<ot.storage&&(U+=z-St),it.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),it.__offset=U,U+=ot.storage}}}const O=U%z;return O>0&&(U+=z-O),B.__size=U,B.__cache={},this}function R(B){const I={boundary:0,storage:0};return typeof B=="number"||typeof B=="boolean"?(I.boundary=4,I.storage=4):B.isVector2?(I.boundary=8,I.storage=8):B.isVector3||B.isColor?(I.boundary=16,I.storage=12):B.isVector4?(I.boundary=16,I.storage=16):B.isMatrix3?(I.boundary=48,I.storage=48):B.isMatrix4?(I.boundary=64,I.storage=64):B.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",B),I}function S(B){const I=B.target;I.removeEventListener("dispose",S);const U=h.indexOf(I.__bindingPointIndex);h.splice(U,1),o.deleteBuffer(u[I.id]),delete u[I.id],delete f[I.id]}function y(){for(const B in u)o.deleteBuffer(u[B]);h=[],u={},f={}}return{bind:p,update:_,dispose:y}}class lw{constructor(e={}){const{canvas:i=KT(),context:s=null,depth:u=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:_=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=h;const T=new Uint32Array(4),R=new Int32Array(4);let S=null,y=null;const B=[],I=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qn,this.toneMapping=ds,this.toneMappingExposure=1;const U=this;let z=!1,O=0,N=0,H=null,w=-1,b=null;const F=new en,it=new en;let st=null;const pt=new ye(0);let ht=0,k=i.width,ot=i.height,J=1,xt=null,St=null;const Vt=new en(0,0,k,ot),ae=new en(0,0,k,ot);let ve=!1;const D=new ym;let q=!1,vt=!1;const ft=new We,Ct=new We,Nt=new X,Gt=new en,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let wt=!1;function Re(){return H===null?J:1}let Z=s;function Qe(C,K){return i.getContext(C,K)}try{const C={alpha:!0,depth:u,stencil:f,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:_,powerPreference:v,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${fm}`),i.addEventListener("webglcontextlost",yt,!1),i.addEventListener("webglcontextrestored",zt,!1),i.addEventListener("webglcontextcreationerror",Ht,!1),Z===null){const K="webgl2";if(Z=Qe(K,C),Z===null)throw Qe(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let oe,$t,Lt,pe,Kt,L,A,at,_t,$,nt,Dt,Et,Tt,ee,Mt,Ot,Xt,kt,Pt,ie,se,Te,V;function bt(){oe=new dR(Z),oe.init(),se=new JC(Z,oe),$t=new oR(Z,oe,e,se),Lt=new ZC(Z,oe),$t.reverseDepthBuffer&&x&&Lt.buffers.depth.setReversed(!0),pe=new gR(Z),Kt=new OC,L=new QC(Z,oe,Lt,Kt,$t,se,pe),A=new uR(U),at=new hR(U),_t=new Eb(Z),Te=new sR(Z,_t),$=new pR(Z,_t,pe,Te),nt=new vR(Z,$,_t,pe),kt=new _R(Z,$t,L),Mt=new lR(Kt),Dt=new LC(U,A,at,oe,$t,Te,Mt),Et=new rw(U,Kt),Tt=new zC,ee=new VC(oe),Xt=new aR(U,A,at,Lt,nt,M,p),Ot=new jC(U,nt,$t),V=new ow(Z,pe,$t,Lt),Pt=new rR(Z,oe,pe),ie=new mR(Z,oe,pe),pe.programs=Dt.programs,U.capabilities=$t,U.extensions=oe,U.properties=Kt,U.renderLists=Tt,U.shadowMap=Ot,U.state=Lt,U.info=pe}bt();const ut=new aw(U,Z);this.xr=ut,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){const C=oe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=oe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(C){C!==void 0&&(J=C,this.setSize(k,ot,!1))},this.getSize=function(C){return C.set(k,ot)},this.setSize=function(C,K,lt=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=C,ot=K,i.width=Math.floor(C*J),i.height=Math.floor(K*J),lt===!0&&(i.style.width=C+"px",i.style.height=K+"px"),this.setViewport(0,0,C,K)},this.getDrawingBufferSize=function(C){return C.set(k*J,ot*J).floor()},this.setDrawingBufferSize=function(C,K,lt){k=C,ot=K,J=lt,i.width=Math.floor(C*lt),i.height=Math.floor(K*lt),this.setViewport(0,0,C,K)},this.getCurrentViewport=function(C){return C.copy(F)},this.getViewport=function(C){return C.copy(Vt)},this.setViewport=function(C,K,lt,ct){C.isVector4?Vt.set(C.x,C.y,C.z,C.w):Vt.set(C,K,lt,ct),Lt.viewport(F.copy(Vt).multiplyScalar(J).round())},this.getScissor=function(C){return C.copy(ae)},this.setScissor=function(C,K,lt,ct){C.isVector4?ae.set(C.x,C.y,C.z,C.w):ae.set(C,K,lt,ct),Lt.scissor(it.copy(ae).multiplyScalar(J).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(C){Lt.setScissorTest(ve=C)},this.setOpaqueSort=function(C){xt=C},this.setTransparentSort=function(C){St=C},this.getClearColor=function(C){return C.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor.apply(Xt,arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha.apply(Xt,arguments)},this.clear=function(C=!0,K=!0,lt=!0){let ct=0;if(C){let Q=!1;if(H!==null){const At=H.texture.format;Q=At===_m||At===gm||At===mm}if(Q){const At=H.texture.type,Bt=At===wa||At===Qs||At===Cl||At===mo||At===dm||At===pm,Wt=Xt.getClearColor(),Zt=Xt.getClearAlpha(),te=Wt.r,Qt=Wt.g,Ft=Wt.b;Bt?(T[0]=te,T[1]=Qt,T[2]=Ft,T[3]=Zt,Z.clearBufferuiv(Z.COLOR,0,T)):(R[0]=te,R[1]=Qt,R[2]=Ft,R[3]=Zt,Z.clearBufferiv(Z.COLOR,0,R))}else ct|=Z.COLOR_BUFFER_BIT}K&&(ct|=Z.DEPTH_BUFFER_BIT),lt&&(ct|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",yt,!1),i.removeEventListener("webglcontextrestored",zt,!1),i.removeEventListener("webglcontextcreationerror",Ht,!1),Tt.dispose(),ee.dispose(),Kt.dispose(),A.dispose(),at.dispose(),nt.dispose(),Te.dispose(),V.dispose(),Dt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Cn),ut.removeEventListener("sessionend",Nl),na.stop()};function yt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;const C=pe.autoReset,K=Ot.enabled,lt=Ot.autoUpdate,ct=Ot.needsUpdate,Q=Ot.type;bt(),pe.autoReset=C,Ot.enabled=K,Ot.autoUpdate=lt,Ot.needsUpdate=ct,Ot.type=Q}function Ht(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ue(C){const K=C.target;K.removeEventListener("dispose",ue),Ze(K)}function Ze(C){gn(C),Kt.remove(C)}function gn(C){const K=Kt.get(C).programs;K!==void 0&&(K.forEach(function(lt){Dt.releaseProgram(lt)}),C.isShaderMaterial&&Dt.releaseShaderCache(C))}this.renderBufferDirect=function(C,K,lt,ct,Q,At){K===null&&(K=Rt);const Bt=Q.isMesh&&Q.matrixWorld.determinant()<0,Wt=tf(C,K,lt,ct,Q);Lt.setMaterial(ct,Bt);let Zt=lt.index,te=1;if(ct.wireframe===!0){if(Zt=$.getWireframeAttribute(lt),Zt===void 0)return;te=2}const Qt=lt.drawRange,Ft=lt.attributes.position;let ge=Qt.start*te,Oe=(Qt.start+Qt.count)*te;At!==null&&(ge=Math.max(ge,At.start*te),Oe=Math.min(Oe,(At.start+At.count)*te)),Zt!==null?(ge=Math.max(ge,0),Oe=Math.min(Oe,Zt.count)):Ft!=null&&(ge=Math.max(ge,0),Oe=Math.min(Oe,Ft.count));const Xe=Oe-ge;if(Xe<0||Xe===1/0)return;Te.setup(Q,ct,Wt,lt,Zt);let wn,we=Pt;if(Zt!==null&&(wn=_t.get(Zt),we=ie,we.setIndex(wn)),Q.isMesh)ct.wireframe===!0?(Lt.setLineWidth(ct.wireframeLinewidth*Re()),we.setMode(Z.LINES)):we.setMode(Z.TRIANGLES);else if(Q.isLine){let jt=ct.linewidth;jt===void 0&&(jt=1),Lt.setLineWidth(jt*Re()),Q.isLineSegments?we.setMode(Z.LINES):Q.isLineLoop?we.setMode(Z.LINE_LOOP):we.setMode(Z.LINE_STRIP)}else Q.isPoints?we.setMode(Z.POINTS):Q.isSprite&&we.setMode(Z.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)we.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))we.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const jt=Q._multiDrawStarts,kn=Q._multiDrawCounts,Ae=Q._multiDrawCount,cn=Zt?_t.get(Zt).bytesPerElement:1,ti=Kt.get(ct).currentProgram.getUniforms();for(let fn=0;fn<Ae;fn++)ti.setValue(Z,"_gl_DrawID",fn),we.render(jt[fn]/cn,kn[fn])}else if(Q.isInstancedMesh)we.renderInstances(ge,Xe,Q.count);else if(lt.isInstancedBufferGeometry){const jt=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,kn=Math.min(lt.instanceCount,jt);we.renderInstances(ge,Xe,kn)}else we.render(ge,Xe)};function be(C,K,lt){C.transparent===!0&&C.side===ba&&C.forceSinglePass===!1?(C.side=Jn,C.needsUpdate=!0,aa(C,K,lt),C.side=ms,C.needsUpdate=!0,aa(C,K,lt),C.side=ba):aa(C,K,lt)}this.compile=function(C,K,lt=null){lt===null&&(lt=C),y=ee.get(lt),y.init(K),I.push(y),lt.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(y.pushLight(Q),Q.castShadow&&y.pushShadow(Q))}),C!==lt&&C.traverseVisible(function(Q){Q.isLight&&Q.layers.test(K.layers)&&(y.pushLight(Q),Q.castShadow&&y.pushShadow(Q))}),y.setupLights();const ct=new Set;return C.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const At=Q.material;if(At)if(Array.isArray(At))for(let Bt=0;Bt<At.length;Bt++){const Wt=At[Bt];be(Wt,lt,Q),ct.add(Wt)}else be(At,lt,Q),ct.add(At)}),I.pop(),y=null,ct},this.compileAsync=function(C,K,lt=null){const ct=this.compile(C,K,lt);return new Promise(Q=>{function At(){if(ct.forEach(function(Bt){Kt.get(Bt).currentProgram.isReady()&&ct.delete(Bt)}),ct.size===0){Q(C);return}setTimeout(At,10)}oe.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let je=null;function _n(C){je&&je(C)}function Cn(){na.stop()}function Nl(){na.start()}const na=new Gx;na.setAnimationLoop(_n),typeof self<"u"&&na.setContext(self),this.setAnimationLoop=function(C){je=C,ut.setAnimationLoop(C),C===null?na.stop():na.start()},ut.addEventListener("sessionstart",Cn),ut.addEventListener("sessionend",Nl),this.render=function(C,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(K),K=ut.getCamera()),C.isScene===!0&&C.onBeforeRender(U,C,K,H),y=ee.get(C,I.length),y.init(K),I.push(y),Ct.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),D.setFromProjectionMatrix(Ct),vt=this.localClippingEnabled,q=Mt.init(this.clippingPlanes,vt),S=Tt.get(C,B.length),S.init(),B.push(S),ut.enabled===!0&&ut.isPresenting===!0){const At=U.xr.getDepthSensingMesh();At!==null&&So(At,K,-1/0,U.sortObjects)}So(C,K,0,U.sortObjects),S.finish(),U.sortObjects===!0&&S.sort(xt,St),wt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,wt&&Xt.addToRenderList(S,C),this.info.render.frame++,q===!0&&Mt.beginShadows();const lt=y.state.shadowsArray;Ot.render(lt,C,K),q===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ct=S.opaque,Q=S.transmissive;if(y.setupLights(),K.isArrayCamera){const At=K.cameras;if(Q.length>0)for(let Bt=0,Wt=At.length;Bt<Wt;Bt++){const Zt=At[Bt];vs(ct,Q,C,Zt)}wt&&Xt.render(C);for(let Bt=0,Wt=At.length;Bt<Wt;Bt++){const Zt=At[Bt];_s(S,C,Zt,Zt.viewport)}}else Q.length>0&&vs(ct,Q,C,K),wt&&Xt.render(C),_s(S,C,K);H!==null&&(L.updateMultisampleRenderTarget(H),L.updateRenderTargetMipmap(H)),C.isScene===!0&&C.onAfterRender(U,C,K),Te.resetDefaultState(),w=-1,b=null,I.pop(),I.length>0?(y=I[I.length-1],q===!0&&Mt.setGlobalState(U.clippingPlanes,y.state.camera)):y=null,B.pop(),B.length>0?S=B[B.length-1]:S=null};function So(C,K,lt,ct){if(C.visible===!1)return;if(C.layers.test(K.layers)){if(C.isGroup)lt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(K);else if(C.isLight)y.pushLight(C),C.castShadow&&y.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||D.intersectsSprite(C)){ct&&Gt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ct);const Bt=nt.update(C),Wt=C.material;Wt.visible&&S.push(C,Bt,Wt,lt,Gt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||D.intersectsObject(C))){const Bt=nt.update(C),Wt=C.material;if(ct&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Gt.copy(C.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),Gt.copy(Bt.boundingSphere.center)),Gt.applyMatrix4(C.matrixWorld).applyMatrix4(Ct)),Array.isArray(Wt)){const Zt=Bt.groups;for(let te=0,Qt=Zt.length;te<Qt;te++){const Ft=Zt[te],ge=Wt[Ft.materialIndex];ge&&ge.visible&&S.push(C,Bt,ge,lt,Gt.z,Ft)}}else Wt.visible&&S.push(C,Bt,Wt,lt,Gt.z,null)}}const At=C.children;for(let Bt=0,Wt=At.length;Bt<Wt;Bt++)So(At[Bt],K,lt,ct)}function _s(C,K,lt,ct){const Q=C.opaque,At=C.transmissive,Bt=C.transparent;y.setupLightsView(lt),q===!0&&Mt.setGlobalState(U.clippingPlanes,lt),ct&&Lt.viewport(F.copy(ct)),Q.length>0&&ia(Q,K,lt),At.length>0&&ia(At,K,lt),Bt.length>0&&ia(Bt,K,lt),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function vs(C,K,lt,ct){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ct.id]===void 0&&(y.state.transmissionRenderTarget[ct.id]=new Js(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?wl:wa,minFilter:Ks,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:De.workingColorSpace}));const At=y.state.transmissionRenderTarget[ct.id],Bt=ct.viewport||F;At.setSize(Bt.z,Bt.w);const Wt=U.getRenderTarget();U.setRenderTarget(At),U.getClearColor(pt),ht=U.getClearAlpha(),ht<1&&U.setClearColor(16777215,.5),U.clear(),wt&&Xt.render(lt);const Zt=U.toneMapping;U.toneMapping=ds;const te=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),y.setupLightsView(ct),q===!0&&Mt.setGlobalState(U.clippingPlanes,ct),ia(C,lt,ct),L.updateMultisampleRenderTarget(At),L.updateRenderTargetMipmap(At),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Ft=0,ge=K.length;Ft<ge;Ft++){const Oe=K[Ft],Xe=Oe.object,wn=Oe.geometry,we=Oe.material,jt=Oe.group;if(we.side===ba&&Xe.layers.test(ct.layers)){const kn=we.side;we.side=Jn,we.needsUpdate=!0,Hi(Xe,lt,ct,wn,we,jt),we.side=kn,we.needsUpdate=!0,Qt=!0}}Qt===!0&&(L.updateMultisampleRenderTarget(At),L.updateRenderTargetMipmap(At))}U.setRenderTarget(Wt),U.setClearColor(pt,ht),te!==void 0&&(ct.viewport=te),U.toneMapping=Zt}function ia(C,K,lt){const ct=K.isScene===!0?K.overrideMaterial:null;for(let Q=0,At=C.length;Q<At;Q++){const Bt=C[Q],Wt=Bt.object,Zt=Bt.geometry,te=ct===null?Bt.material:ct,Qt=Bt.group;Wt.layers.test(lt.layers)&&Hi(Wt,K,lt,Zt,te,Qt)}}function Hi(C,K,lt,ct,Q,At){C.onBeforeRender(U,K,lt,ct,Q,At),C.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Q.onBeforeRender(U,K,lt,ct,C,At),Q.transparent===!0&&Q.side===ba&&Q.forceSinglePass===!1?(Q.side=Jn,Q.needsUpdate=!0,U.renderBufferDirect(lt,K,ct,Q,C,At),Q.side=ms,Q.needsUpdate=!0,U.renderBufferDirect(lt,K,ct,Q,C,At),Q.side=ba):U.renderBufferDirect(lt,K,ct,Q,C,At),C.onAfterRender(U,K,lt,ct,Q,At)}function aa(C,K,lt){K.isScene!==!0&&(K=Rt);const ct=Kt.get(C),Q=y.state.lights,At=y.state.shadowsArray,Bt=Q.state.version,Wt=Dt.getParameters(C,Q.state,At,K,lt),Zt=Dt.getProgramCacheKey(Wt);let te=ct.programs;ct.environment=C.isMeshStandardMaterial?K.environment:null,ct.fog=K.fog,ct.envMap=(C.isMeshStandardMaterial?at:A).get(C.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&C.envMap===null?K.environmentRotation:C.envMapRotation,te===void 0&&(C.addEventListener("dispose",ue),te=new Map,ct.programs=te);let Qt=te.get(Zt);if(Qt!==void 0){if(ct.currentProgram===Qt&&ct.lightsStateVersion===Bt)return Mo(C,Wt),Qt}else Wt.uniforms=Dt.getUniforms(C),C.onBeforeCompile(Wt,U),Qt=Dt.acquireProgram(Wt,Zt),te.set(Zt,Qt),ct.uniforms=Wt.uniforms;const Ft=ct.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ft.clippingPlanes=Mt.uniform),Mo(C,Wt),ct.needsLights=Eo(C),ct.lightsStateVersion=Bt,ct.needsLights&&(Ft.ambientLightColor.value=Q.state.ambient,Ft.lightProbe.value=Q.state.probe,Ft.directionalLights.value=Q.state.directional,Ft.directionalLightShadows.value=Q.state.directionalShadow,Ft.spotLights.value=Q.state.spot,Ft.spotLightShadows.value=Q.state.spotShadow,Ft.rectAreaLights.value=Q.state.rectArea,Ft.ltc_1.value=Q.state.rectAreaLTC1,Ft.ltc_2.value=Q.state.rectAreaLTC2,Ft.pointLights.value=Q.state.point,Ft.pointLightShadows.value=Q.state.pointShadow,Ft.hemisphereLights.value=Q.state.hemi,Ft.directionalShadowMap.value=Q.state.directionalShadowMap,Ft.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ft.spotShadowMap.value=Q.state.spotShadowMap,Ft.spotLightMatrix.value=Q.state.spotLightMatrix,Ft.spotLightMap.value=Q.state.spotLightMap,Ft.pointShadowMap.value=Q.state.pointShadowMap,Ft.pointShadowMatrix.value=Q.state.pointShadowMatrix),ct.currentProgram=Qt,ct.uniformsList=null,Qt}function Da(C){if(C.uniformsList===null){const K=C.currentProgram.getUniforms();C.uniformsList=Gc.seqWithValue(K.seq,C.uniforms)}return C.uniformsList}function Mo(C,K){const lt=Kt.get(C);lt.outputColorSpace=K.outputColorSpace,lt.batching=K.batching,lt.batchingColor=K.batchingColor,lt.instancing=K.instancing,lt.instancingColor=K.instancingColor,lt.instancingMorph=K.instancingMorph,lt.skinning=K.skinning,lt.morphTargets=K.morphTargets,lt.morphNormals=K.morphNormals,lt.morphColors=K.morphColors,lt.morphTargetsCount=K.morphTargetsCount,lt.numClippingPlanes=K.numClippingPlanes,lt.numIntersection=K.numClipIntersection,lt.vertexAlphas=K.vertexAlphas,lt.vertexTangents=K.vertexTangents,lt.toneMapping=K.toneMapping}function tf(C,K,lt,ct,Q){K.isScene!==!0&&(K=Rt),L.resetTextureUnits();const At=K.fog,Bt=ct.isMeshStandardMaterial?K.environment:null,Wt=H===null?U.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:vo,Zt=(ct.isMeshStandardMaterial?at:A).get(ct.envMap||Bt),te=ct.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,Qt=!!lt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Ft=!!lt.morphAttributes.position,ge=!!lt.morphAttributes.normal,Oe=!!lt.morphAttributes.color;let Xe=ds;ct.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Xe=U.toneMapping);const wn=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,we=wn!==void 0?wn.length:0,jt=Kt.get(ct),kn=y.state.lights;if(q===!0&&(vt===!0||C!==b)){const On=C===b&&ct.id===w;Mt.setState(ct,C,On)}let Ae=!1;ct.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==kn.state.version||jt.outputColorSpace!==Wt||Q.isBatchedMesh&&jt.batching===!1||!Q.isBatchedMesh&&jt.batching===!0||Q.isBatchedMesh&&jt.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&jt.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&jt.instancing===!1||!Q.isInstancedMesh&&jt.instancing===!0||Q.isSkinnedMesh&&jt.skinning===!1||!Q.isSkinnedMesh&&jt.skinning===!0||Q.isInstancedMesh&&jt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&jt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&jt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&jt.instancingMorph===!1&&Q.morphTexture!==null||jt.envMap!==Zt||ct.fog===!0&&jt.fog!==At||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==Mt.numPlanes||jt.numIntersection!==Mt.numIntersection)||jt.vertexAlphas!==te||jt.vertexTangents!==Qt||jt.morphTargets!==Ft||jt.morphNormals!==ge||jt.morphColors!==Oe||jt.toneMapping!==Xe||jt.morphTargetsCount!==we)&&(Ae=!0):(Ae=!0,jt.__version=ct.version);let cn=jt.currentProgram;Ae===!0&&(cn=aa(ct,K,Q));let ti=!1,fn=!1,gi=!1;const ce=cn.getUniforms(),ei=jt.uniforms;if(Lt.useProgram(cn.program)&&(ti=!0,fn=!0,gi=!0),ct.id!==w&&(w=ct.id,fn=!0),ti||b!==C){Lt.buffers.depth.getReversed()?(ft.copy(C.projectionMatrix),JT(ft),$T(ft),ce.setValue(Z,"projectionMatrix",ft)):ce.setValue(Z,"projectionMatrix",C.projectionMatrix),ce.setValue(Z,"viewMatrix",C.matrixWorldInverse);const Dn=ce.map.cameraPosition;Dn!==void 0&&Dn.setValue(Z,Nt.setFromMatrixPosition(C.matrixWorld)),$t.logarithmicDepthBuffer&&ce.setValue(Z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&ce.setValue(Z,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,fn=!0,gi=!0)}if(Q.isSkinnedMesh){ce.setOptional(Z,Q,"bindMatrix"),ce.setOptional(Z,Q,"bindMatrixInverse");const On=Q.skeleton;On&&(On.boneTexture===null&&On.computeBoneTexture(),ce.setValue(Z,"boneTexture",On.boneTexture,L))}Q.isBatchedMesh&&(ce.setOptional(Z,Q,"batchingTexture"),ce.setValue(Z,"batchingTexture",Q._matricesTexture,L),ce.setOptional(Z,Q,"batchingIdTexture"),ce.setValue(Z,"batchingIdTexture",Q._indirectTexture,L),ce.setOptional(Z,Q,"batchingColorTexture"),Q._colorsTexture!==null&&ce.setValue(Z,"batchingColorTexture",Q._colorsTexture,L));const Ua=lt.morphAttributes;if((Ua.position!==void 0||Ua.normal!==void 0||Ua.color!==void 0)&&kt.update(Q,lt,cn),(fn||jt.receiveShadow!==Q.receiveShadow)&&(jt.receiveShadow=Q.receiveShadow,ce.setValue(Z,"receiveShadow",Q.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(ei.envMap.value=Zt,ei.flipEnvMap.value=Zt.isCubeTexture&&Zt.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&K.environment!==null&&(ei.envMapIntensity.value=K.environmentIntensity),fn&&(ce.setValue(Z,"toneMappingExposure",U.toneMappingExposure),jt.needsLights&&Ll(ei,gi),At&&ct.fog===!0&&Et.refreshFogUniforms(ei,At),Et.refreshMaterialUniforms(ei,ct,J,ot,y.state.transmissionRenderTarget[C.id]),Gc.upload(Z,Da(jt),ei,L)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(Gc.upload(Z,Da(jt),ei,L),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&ce.setValue(Z,"center",Q.center),ce.setValue(Z,"modelViewMatrix",Q.modelViewMatrix),ce.setValue(Z,"normalMatrix",Q.normalMatrix),ce.setValue(Z,"modelMatrix",Q.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){const On=ct.uniformsGroups;for(let Dn=0,Pn=On.length;Dn<Pn;Dn++){const Ol=On[Dn];V.update(Ol,cn),V.bind(Ol,cn)}}return cn}function Ll(C,K){C.ambientLightColor.needsUpdate=K,C.lightProbe.needsUpdate=K,C.directionalLights.needsUpdate=K,C.directionalLightShadows.needsUpdate=K,C.pointLights.needsUpdate=K,C.pointLightShadows.needsUpdate=K,C.spotLights.needsUpdate=K,C.spotLightShadows.needsUpdate=K,C.rectAreaLights.needsUpdate=K,C.hemisphereLights.needsUpdate=K}function Eo(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(C,K,lt){Kt.get(C.texture).__webglTexture=K,Kt.get(C.depthTexture).__webglTexture=lt;const ct=Kt.get(C);ct.__hasExternalTextures=!0,ct.__autoAllocateDepthBuffer=lt===void 0,ct.__autoAllocateDepthBuffer||oe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ct.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,K){const lt=Kt.get(C);lt.__webglFramebuffer=K,lt.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(C,K=0,lt=0){H=C,O=K,N=lt;let ct=!0,Q=null,At=!1,Bt=!1;if(C){const Zt=Kt.get(C);if(Zt.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(Z.FRAMEBUFFER,null),ct=!1;else if(Zt.__webglFramebuffer===void 0)L.setupRenderTarget(C);else if(Zt.__hasExternalTextures)L.rebindTextures(C,Kt.get(C.texture).__webglTexture,Kt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ft=C.depthTexture;if(Zt.__boundDepthTexture!==Ft){if(Ft!==null&&Kt.has(Ft)&&(C.width!==Ft.image.width||C.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(C)}}const te=C.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Bt=!0);const Qt=Kt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Qt[K])?Q=Qt[K][lt]:Q=Qt[K],At=!0):C.samples>0&&L.useMultisampledRTT(C)===!1?Q=Kt.get(C).__webglMultisampledFramebuffer:Array.isArray(Qt)?Q=Qt[lt]:Q=Qt,F.copy(C.viewport),it.copy(C.scissor),st=C.scissorTest}else F.copy(Vt).multiplyScalar(J).floor(),it.copy(ae).multiplyScalar(J).floor(),st=ve;if(Lt.bindFramebuffer(Z.FRAMEBUFFER,Q)&&ct&&Lt.drawBuffers(C,Q),Lt.viewport(F),Lt.scissor(it),Lt.setScissorTest(st),At){const Zt=Kt.get(C.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+K,Zt.__webglTexture,lt)}else if(Bt){const Zt=Kt.get(C.texture),te=K||0;Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Zt.__webglTexture,lt||0,te)}w=-1},this.readRenderTargetPixels=function(C,K,lt,ct,Q,At,Bt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=Kt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Bt!==void 0&&(Wt=Wt[Bt]),Wt){Lt.bindFramebuffer(Z.FRAMEBUFFER,Wt);try{const Zt=C.texture,te=Zt.format,Qt=Zt.type;if(!$t.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=C.width-ct&&lt>=0&&lt<=C.height-Q&&Z.readPixels(K,lt,ct,Q,se.convert(te),se.convert(Qt),At)}finally{const Zt=H!==null?Kt.get(H).__webglFramebuffer:null;Lt.bindFramebuffer(Z.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(C,K,lt,ct,Q,At,Bt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=Kt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Bt!==void 0&&(Wt=Wt[Bt]),Wt){const Zt=C.texture,te=Zt.format,Qt=Zt.type;if(!$t.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=C.width-ct&&lt>=0&&lt<=C.height-Q){Lt.bindFramebuffer(Z.FRAMEBUFFER,Wt);const Ft=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Ft),Z.bufferData(Z.PIXEL_PACK_BUFFER,At.byteLength,Z.STREAM_READ),Z.readPixels(K,lt,ct,Q,se.convert(te),se.convert(Qt),0);const ge=H!==null?Kt.get(H).__webglFramebuffer:null;Lt.bindFramebuffer(Z.FRAMEBUFFER,ge);const Oe=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await QT(Z,Oe,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Ft),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,At),Z.deleteBuffer(Ft),Z.deleteSync(Oe),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,K=null,lt=0){C.isTexture!==!0&&(Ml("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,C=arguments[1]);const ct=Math.pow(2,-lt),Q=Math.floor(C.image.width*ct),At=Math.floor(C.image.height*ct),Bt=K!==null?K.x:0,Wt=K!==null?K.y:0;L.setTexture2D(C,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,lt,0,0,Bt,Wt,Q,At),Lt.unbindTexture()},this.copyTextureToTexture=function(C,K,lt=null,ct=null,Q=0){C.isTexture!==!0&&(Ml("WebGLRenderer: copyTextureToTexture function signature has changed."),ct=arguments[0]||null,C=arguments[1],K=arguments[2],Q=arguments[3]||0,lt=null);let At,Bt,Wt,Zt,te,Qt,Ft,ge,Oe;const Xe=C.isCompressedTexture?C.mipmaps[Q]:C.image;lt!==null?(At=lt.max.x-lt.min.x,Bt=lt.max.y-lt.min.y,Wt=lt.isBox3?lt.max.z-lt.min.z:1,Zt=lt.min.x,te=lt.min.y,Qt=lt.isBox3?lt.min.z:0):(At=Xe.width,Bt=Xe.height,Wt=Xe.depth||1,Zt=0,te=0,Qt=0),ct!==null?(Ft=ct.x,ge=ct.y,Oe=ct.z):(Ft=0,ge=0,Oe=0);const wn=se.convert(K.format),we=se.convert(K.type);let jt;K.isData3DTexture?(L.setTexture3D(K,0),jt=Z.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(L.setTexture2DArray(K,0),jt=Z.TEXTURE_2D_ARRAY):(L.setTexture2D(K,0),jt=Z.TEXTURE_2D),Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,K.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,K.unpackAlignment);const kn=Z.getParameter(Z.UNPACK_ROW_LENGTH),Ae=Z.getParameter(Z.UNPACK_IMAGE_HEIGHT),cn=Z.getParameter(Z.UNPACK_SKIP_PIXELS),ti=Z.getParameter(Z.UNPACK_SKIP_ROWS),fn=Z.getParameter(Z.UNPACK_SKIP_IMAGES);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,Xe.width),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Xe.height),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,Zt),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,te),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,Qt);const gi=C.isDataArrayTexture||C.isData3DTexture,ce=K.isDataArrayTexture||K.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const ei=Kt.get(C),Ua=Kt.get(K),On=Kt.get(ei.__renderTarget),Dn=Kt.get(Ua.__renderTarget);Lt.bindFramebuffer(Z.READ_FRAMEBUFFER,On.__webglFramebuffer),Lt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Dn.__webglFramebuffer);for(let Pn=0;Pn<Wt;Pn++)gi&&Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Kt.get(C).__webglTexture,Q,Qt+Pn),C.isDepthTexture?(ce&&Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Kt.get(K).__webglTexture,Q,Oe+Pn),Z.blitFramebuffer(Zt,te,At,Bt,Ft,ge,At,Bt,Z.DEPTH_BUFFER_BIT,Z.NEAREST)):ce?Z.copyTexSubImage3D(jt,Q,Ft,ge,Oe+Pn,Zt,te,At,Bt):Z.copyTexSubImage2D(jt,Q,Ft,ge,Oe+Pn,Zt,te,At,Bt);Lt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else ce?C.isDataTexture||C.isData3DTexture?Z.texSubImage3D(jt,Q,Ft,ge,Oe,At,Bt,Wt,wn,we,Xe.data):K.isCompressedArrayTexture?Z.compressedTexSubImage3D(jt,Q,Ft,ge,Oe,At,Bt,Wt,wn,Xe.data):Z.texSubImage3D(jt,Q,Ft,ge,Oe,At,Bt,Wt,wn,we,Xe):C.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Q,Ft,ge,At,Bt,wn,we,Xe.data):C.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Q,Ft,ge,Xe.width,Xe.height,wn,Xe.data):Z.texSubImage2D(Z.TEXTURE_2D,Q,Ft,ge,At,Bt,wn,we,Xe);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,kn),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ae),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,cn),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,ti),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,fn),Q===0&&K.generateMipmaps&&Z.generateMipmap(jt),Lt.unbindTexture()},this.copyTextureToTexture3D=function(C,K,lt=null,ct=null,Q=0){return C.isTexture!==!0&&(Ml("WebGLRenderer: copyTextureToTexture3D function signature has changed."),lt=arguments[0]||null,ct=arguments[1]||null,C=arguments[2],K=arguments[3],Q=arguments[4]||0),Ml('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,K,lt,ct,Q)},this.initRenderTarget=function(C){Kt.get(C).__webglFramebuffer===void 0&&L.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),Lt.unbindTexture()},this.resetState=function(){O=0,N=0,H=null,Lt.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ra}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=De._getDrawingBufferColorSpace(e),i.unpackColorSpace=De._getUnpackColorSpace()}}class uw extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ea,this.environmentIntensity=1,this.environmentRotation=new ea,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class cw{constructor(e,i){this.isInterleavedBuffer=!0,this.array=e,this.stride=i,this.count=e!==void 0?e.length/i:0,this.usage=im,this.updateRanges=[],this.version=0,this.uuid=ps()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,i,s){e*=this.stride,s*=i.stride;for(let u=0,f=this.stride;u<f;u++)this.array[e+u]=i.array[s+u];return this}set(e,i=0){return this.array.set(e,i),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ps()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ps()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Hn=new X;class kc{constructor(e,i,s,u=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=i,this.offset=s,this.normalized=u}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let i=0,s=this.data.count;i<s;i++)Hn.fromBufferAttribute(this,i),Hn.applyMatrix4(e),this.setXYZ(i,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)Hn.fromBufferAttribute(this,i),Hn.applyNormalMatrix(e),this.setXYZ(i,Hn.x,Hn.y,Hn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)Hn.fromBufferAttribute(this,i),Hn.transformDirection(e),this.setXYZ(i,Hn.x,Hn.y,Hn.z);return this}getComponent(e,i){let s=this.array[e*this.data.stride+this.offset+i];return this.normalized&&(s=$i(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Ge(s,this.array)),this.data.array[e*this.data.stride+this.offset+i]=s,this}setX(e,i){return this.normalized&&(i=Ge(i,this.array)),this.data.array[e*this.data.stride+this.offset]=i,this}setY(e,i){return this.normalized&&(i=Ge(i,this.array)),this.data.array[e*this.data.stride+this.offset+1]=i,this}setZ(e,i){return this.normalized&&(i=Ge(i,this.array)),this.data.array[e*this.data.stride+this.offset+2]=i,this}setW(e,i){return this.normalized&&(i=Ge(i,this.array)),this.data.array[e*this.data.stride+this.offset+3]=i,this}getX(e){let i=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(i=$i(i,this.array)),i}getY(e){let i=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(i=$i(i,this.array)),i}getZ(e){let i=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(i=$i(i,this.array)),i}getW(e){let i=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(i=$i(i,this.array)),i}setXY(e,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(i=Ge(i,this.array),s=Ge(s,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=s,this}setXYZ(e,i,s,u){return e=e*this.data.stride+this.offset,this.normalized&&(i=Ge(i,this.array),s=Ge(s,this.array),u=Ge(u,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=s,this.data.array[e+2]=u,this}setXYZW(e,i,s,u,f){return e=e*this.data.stride+this.offset,this.normalized&&(i=Ge(i,this.array),s=Ge(s,this.array),u=Ge(u,this.array),f=Ge(f,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=s,this.data.array[e+2]=u,this.data.array[e+3]=f,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const u=s*this.data.stride+this.offset;for(let f=0;f<this.itemSize;f++)i.push(this.data.array[u+f])}return new Fi(new this.array.constructor(i),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new kc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const u=s*this.data.stride+this.offset;for(let f=0;f<this.itemSize;f++)i.push(this.data.array[u+f])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class jx extends er{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let eo;const vl=new X,no=new X,io=new X,ao=new ne,yl=new ne,Wx=new We,Ec=new X,xl=new X,Tc=new X,qy=new ne,cp=new ne,jy=new ne;class fw extends un{constructor(e=new jx){if(super(),this.isSprite=!0,this.type="Sprite",eo===void 0){eo=new Ri;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),s=new cw(i,5);eo.setIndex([0,1,2,0,2,3]),eo.setAttribute("position",new kc(s,3,0,!1)),eo.setAttribute("uv",new kc(s,2,3,!1))}this.geometry=eo,this.material=e,this.center=new ne(.5,.5)}raycast(e,i){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),no.setFromMatrixScale(this.matrixWorld),Wx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),io.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&no.multiplyScalar(-io.z);const s=this.material.rotation;let u,f;s!==0&&(f=Math.cos(s),u=Math.sin(s));const h=this.center;bc(Ec.set(-.5,-.5,0),io,h,no,u,f),bc(xl.set(.5,-.5,0),io,h,no,u,f),bc(Tc.set(.5,.5,0),io,h,no,u,f),qy.set(0,0),cp.set(1,0),jy.set(1,1);let d=e.ray.intersectTriangle(Ec,xl,Tc,!1,vl);if(d===null&&(bc(xl.set(-.5,.5,0),io,h,no,u,f),cp.set(0,1),d=e.ray.intersectTriangle(Ec,Tc,xl,!1,vl),d===null))return;const p=e.ray.origin.distanceTo(vl);p<e.near||p>e.far||i.push({distance:p,point:vl.clone(),uv:pi.getInterpolation(vl,Ec,xl,Tc,qy,cp,jy,new ne),face:null,object:this})}copy(e,i){return super.copy(e,i),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function bc(o,e,i,s,u,f){ao.subVectors(o,i).addScalar(.5).multiply(s),u!==void 0?(yl.x=f*ao.x-u*ao.y,yl.y=u*ao.x+f*ao.y):yl.copy(ao),o.copy(e),o.x+=yl.x,o.y+=yl.y,o.applyMatrix4(Wx)}class Sm extends er{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Yc=new X,qc=new X,Wy=new We,Sl=new Qc,Ac=new Kc,fp=new X,Zy=new X;class Zx extends un{constructor(e=new Ri,i=new Sm){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[0];for(let u=1,f=i.count;u<f;u++)Yc.fromBufferAttribute(i,u-1),qc.fromBufferAttribute(i,u),s[u]=s[u-1],s[u]+=Yc.distanceTo(qc);e.setAttribute("lineDistance",new $n(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const s=this.geometry,u=this.matrixWorld,f=e.params.Line.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Ac.copy(s.boundingSphere),Ac.applyMatrix4(u),Ac.radius+=f,e.ray.intersectsSphere(Ac)===!1)return;Wy.copy(u).invert(),Sl.copy(e.ray).applyMatrix4(Wy);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,_=this.isLineSegments?2:1,v=s.index,x=s.attributes.position;if(v!==null){const M=Math.max(0,h.start),T=Math.min(v.count,h.start+h.count);for(let R=M,S=T-1;R<S;R+=_){const y=v.getX(R),B=v.getX(R+1),I=Rc(this,e,Sl,p,y,B);I&&i.push(I)}if(this.isLineLoop){const R=v.getX(T-1),S=v.getX(M),y=Rc(this,e,Sl,p,R,S);y&&i.push(y)}}else{const M=Math.max(0,h.start),T=Math.min(x.count,h.start+h.count);for(let R=M,S=T-1;R<S;R+=_){const y=Rc(this,e,Sl,p,R,R+1);y&&i.push(y)}if(this.isLineLoop){const R=Rc(this,e,Sl,p,T-1,M);R&&i.push(R)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const u=i[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function Rc(o,e,i,s,u,f){const h=o.geometry.attributes.position;if(Yc.fromBufferAttribute(h,u),qc.fromBufferAttribute(h,f),i.distanceSqToSegment(Yc,qc,fp,Zy)>s)return;fp.applyMatrix4(o.matrixWorld);const p=e.ray.origin.distanceTo(fp);if(!(p<e.near||p>e.far))return{distance:p,point:Zy.clone().applyMatrix4(o.matrixWorld),index:u,face:null,faceIndex:null,barycoord:null,object:o}}const Ky=new X,Qy=new X;class hw extends Zx{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[];for(let u=0,f=i.count;u<f;u+=2)Ky.fromBufferAttribute(i,u),Qy.fromBufferAttribute(i,u+1),s[u]=u===0?0:s[u-1],s[u+1]=s[u]+Ky.distanceTo(Qy);e.setAttribute("lineDistance",new $n(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Kx extends Xn{constructor(e,i,s,u,f,h,d,p,_){super(e,i,s,u,f,h,d,p,_),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Mm extends Ri{constructor(e=1,i=1,s=1,u=32,f=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:u,heightSegments:f,openEnded:h,thetaStart:d,thetaLength:p};const _=this;u=Math.floor(u),f=Math.floor(f);const v=[],g=[],x=[],M=[];let T=0;const R=[],S=s/2;let y=0;B(),h===!1&&(e>0&&I(!0),i>0&&I(!1)),this.setIndex(v),this.setAttribute("position",new $n(g,3)),this.setAttribute("normal",new $n(x,3)),this.setAttribute("uv",new $n(M,2));function B(){const U=new X,z=new X;let O=0;const N=(i-e)/s;for(let H=0;H<=f;H++){const w=[],b=H/f,F=b*(i-e)+e;for(let it=0;it<=u;it++){const st=it/u,pt=st*p+d,ht=Math.sin(pt),k=Math.cos(pt);z.x=F*ht,z.y=-b*s+S,z.z=F*k,g.push(z.x,z.y,z.z),U.set(ht,N,k).normalize(),x.push(U.x,U.y,U.z),M.push(st,1-b),w.push(T++)}R.push(w)}for(let H=0;H<u;H++)for(let w=0;w<f;w++){const b=R[w][H],F=R[w+1][H],it=R[w+1][H+1],st=R[w][H+1];(e>0||w!==0)&&(v.push(b,F,st),O+=3),(i>0||w!==f-1)&&(v.push(F,it,st),O+=3)}_.addGroup(y,O,0),y+=O}function I(U){const z=T,O=new ne,N=new X;let H=0;const w=U===!0?e:i,b=U===!0?1:-1;for(let it=1;it<=u;it++)g.push(0,S*b,0),x.push(0,b,0),M.push(.5,.5),T++;const F=T;for(let it=0;it<=u;it++){const pt=it/u*p+d,ht=Math.cos(pt),k=Math.sin(pt);N.x=w*k,N.y=S*b,N.z=w*ht,g.push(N.x,N.y,N.z),x.push(0,b,0),O.x=ht*.5+.5,O.y=k*.5*b+.5,M.push(O.x,O.y),T++}for(let it=0;it<u;it++){const st=z+it,pt=F+it;U===!0?v.push(pt,pt+1,st):v.push(pt+1,pt,st),H+=3}_.addGroup(y,H,U===!0?1:2),y+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mm(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const Cc=new X,wc=new X,hp=new X,Dc=new pi;class dw extends Ri{constructor(e=null,i=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:i},e!==null){const u=Math.pow(10,4),f=Math.cos(bl*i),h=e.getIndex(),d=e.getAttribute("position"),p=h?h.count:d.count,_=[0,0,0],v=["a","b","c"],g=new Array(3),x={},M=[];for(let T=0;T<p;T+=3){h?(_[0]=h.getX(T),_[1]=h.getX(T+1),_[2]=h.getX(T+2)):(_[0]=T,_[1]=T+1,_[2]=T+2);const{a:R,b:S,c:y}=Dc;if(R.fromBufferAttribute(d,_[0]),S.fromBufferAttribute(d,_[1]),y.fromBufferAttribute(d,_[2]),Dc.getNormal(hp),g[0]=`${Math.round(R.x*u)},${Math.round(R.y*u)},${Math.round(R.z*u)}`,g[1]=`${Math.round(S.x*u)},${Math.round(S.y*u)},${Math.round(S.z*u)}`,g[2]=`${Math.round(y.x*u)},${Math.round(y.y*u)},${Math.round(y.z*u)}`,!(g[0]===g[1]||g[1]===g[2]||g[2]===g[0]))for(let B=0;B<3;B++){const I=(B+1)%3,U=g[B],z=g[I],O=Dc[v[B]],N=Dc[v[I]],H=`${U}_${z}`,w=`${z}_${U}`;w in x&&x[w]?(hp.dot(x[w].normal)<=f&&(M.push(O.x,O.y,O.z),M.push(N.x,N.y,N.z)),x[w]=null):H in x||(x[H]={index0:_[B],index1:_[I],normal:hp.clone()})}}for(const T in x)if(x[T]){const{index0:R,index1:S}=x[T];Cc.fromBufferAttribute(d,R),wc.fromBufferAttribute(d,S),M.push(Cc.x,Cc.y,Cc.z),M.push(wc.x,wc.y,wc.z)}this.setAttribute("position",new $n(M,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class pw extends er{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dx,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ea,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Qx extends un{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class mw extends Qx{constructor(e,i,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const dp=new We,Jy=new X,$y=new X;class gw{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ym,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;Jy.setFromMatrixPosition(e.matrixWorld),i.position.copy(Jy),$y.setFromMatrixPosition(e.target.matrixWorld),i.lookAt($y),i.updateMatrixWorld(),dp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dp),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(dp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class _w extends gw{constructor(){super(new Al(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class vw extends Qx{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new _w}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const tx=new We;class ex{constructor(e,i,s=0,u=1/0){this.ray=new Qc(e,i),this.near=s,this.far=u,this.camera=null,this.layers=new vm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return tx.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tx),this}intersectObject(e,i=!0,s=[]){return rm(e,this,s,i),s.sort(nx),s}intersectObjects(e,i=!0,s=[]){for(let u=0,f=e.length;u<f;u++)rm(e[u],this,s,i);return s.sort(nx),s}}function nx(o,e){return o.distance-e.distance}function rm(o,e,i,s){let u=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(u=!1),u===!0&&s===!0){const f=o.children;for(let h=0,d=f.length;h<d;h++)rm(f[h],e,i,!0)}}class ix{constructor(e=1,i=0,s=0){return this.radius=e,this.phi=i,this.theta=s,this}set(e,i,s){return this.radius=e,this.phi=i,this.theta=s,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,s){return this.radius=Math.sqrt(e*e+i*i+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,s),this.phi=Math.acos(Vn(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const ax=new X;let Uc,pp;class yw extends un{constructor(e=new X(0,0,1),i=new X(0,0,0),s=1,u=16776960,f=s*.2,h=f*.2){super(),this.type="ArrowHelper",Uc===void 0&&(Uc=new Ri,Uc.setAttribute("position",new $n([0,0,0,0,1,0],3)),pp=new Mm(0,.5,1,5,1),pp.translate(0,-.5,0)),this.position.copy(i),this.line=new Zx(Uc,new Sm({color:u,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new mi(pp,new Jc({color:u,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(s,f,h)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{ax.set(e.z,0,-e.x).normalize();const i=Math.acos(e.y);this.quaternion.setFromAxisAngle(ax,i)}}setLength(e,i=e*.2,s=i*.2){this.line.scale.set(1,Math.max(1e-4,e-i),1),this.line.updateMatrix(),this.cone.scale.set(s,i,s),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class xw extends tr{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fm}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fm);const sx={type:"change"},Em={type:"start"},Jx={type:"end"},Nc=new Qc,rx=new cs,Sw=Math.cos(70*ZT.DEG2RAD),dn=new X,Kn=2*Math.PI,Ve={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},mp=1e-6;class Mw extends xw{constructor(e,i=null){super(e,i),this.state=Ve.NONE,this.enabled=!0,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:oo.ROTATE,MIDDLE:oo.DOLLY,RIGHT:oo.PAN},this.touches={ONE:so.ROTATE,TWO:so.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new X,this._lastQuaternion=new $s,this._lastTargetPosition=new X,this._quat=new $s().setFromUnitVectors(e.up,new X(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ix,this._sphericalDelta=new ix,this._scale=1,this._panOffset=new X,this._rotateStart=new ne,this._rotateEnd=new ne,this._rotateDelta=new ne,this._panStart=new ne,this._panEnd=new ne,this._panDelta=new ne,this._dollyStart=new ne,this._dollyEnd=new ne,this._dollyDelta=new ne,this._dollyDirection=new X,this._mouse=new ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Tw.bind(this),this._onPointerDown=Ew.bind(this),this._onPointerUp=bw.bind(this),this._onContextMenu=Nw.bind(this),this._onMouseWheel=Cw.bind(this),this._onKeyDown=ww.bind(this),this._onTouchStart=Dw.bind(this),this._onTouchMove=Uw.bind(this),this._onMouseDown=Aw.bind(this),this._onMouseMove=Rw.bind(this),this._interceptControlDown=Lw.bind(this),this._interceptControlUp=Ow.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(sx),this.update(),this.state=Ve.NONE}update(e=null){const i=this.object.position;dn.copy(i).sub(this.target),dn.applyQuaternion(this._quat),this._spherical.setFromVector3(dn),this.autoRotate&&this.state===Ve.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,u=this.maxAzimuthAngle;isFinite(s)&&isFinite(u)&&(s<-Math.PI?s+=Kn:s>Math.PI&&(s-=Kn),u<-Math.PI?u+=Kn:u>Math.PI&&(u-=Kn),s<=u?this._spherical.theta=Math.max(s,Math.min(u,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+u)/2?Math.max(s,this._spherical.theta):Math.min(u,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=h!=this._spherical.radius}if(dn.setFromSpherical(this._spherical),dn.applyQuaternion(this._quatInverse),i.copy(this.target).add(dn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=dn.length();h=this._clampDistance(d*this._scale);const p=d-h;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),f=!!p}else if(this.object.isOrthographicCamera){const d=new X(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=p!==this.object.zoom;const _=new X(this._mouse.x,this._mouse.y,0);_.unproject(this.object),this.object.position.sub(_).add(d),this.object.updateMatrixWorld(),h=dn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(Nc.origin.copy(this.object.position),Nc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Nc.direction))<Sw?this.object.lookAt(this.target):(rx.setFromNormalAndCoplanarPoint(this.object.up,this.target),Nc.intersectPlane(rx,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>mp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>mp||this._lastTargetPosition.distanceToSquared(this.target)>mp?(this.dispatchEvent(sx),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Kn/60*this.autoRotateSpeed*e:Kn/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){dn.setFromMatrixColumn(i,0),dn.multiplyScalar(-e),this._panOffset.add(dn)}_panUp(e,i){this.screenSpacePanning===!0?dn.setFromMatrixColumn(i,1):(dn.setFromMatrixColumn(i,0),dn.crossVectors(this.object.up,dn)),dn.multiplyScalar(e),this._panOffset.add(dn)}_pan(e,i){const s=this.domElement;if(this.object.isPerspectiveCamera){const u=this.object.position;dn.copy(u).sub(this.target);let f=dn.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/s.clientHeight,this.object.matrix),this._panUp(2*i*f/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),u=e-s.left,f=i-s.top,h=s.width,d=s.height;this._mouse.x=u/h*2-1,this._mouse.y=-(f/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Kn*this._rotateDelta.x/i.clientHeight),this._rotateUp(Kn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Kn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Kn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Kn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Kn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),u=.5*(e.pageY+i.y);this._rotateStart.set(s,u)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),u=.5*(e.pageY+i.y);this._panStart.set(s,u)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,u=e.pageY-i.y,f=Math.sqrt(s*s+u*u);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),u=.5*(e.pageX+s.x),f=.5*(e.pageY+s.y);this._rotateEnd.set(u,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Kn*this._rotateDelta.x/i.clientHeight),this._rotateUp(Kn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),u=.5*(e.pageY+i.y);this._panEnd.set(s,u)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,u=e.pageY-i.y,f=Math.sqrt(s*s+u*u);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new ne,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function Ew(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function Tw(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function bw(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Jx),this.state=Ve.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function Aw(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case oo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Ve.DOLLY;break;case oo.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ve.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ve.ROTATE}break;case oo.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ve.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ve.PAN}break;default:this.state=Ve.NONE}this.state!==Ve.NONE&&this.dispatchEvent(Em)}function Rw(o){switch(this.state){case Ve.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Ve.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Ve.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function Cw(o){this.enabled===!1||this.enableZoom===!1||this.state!==Ve.NONE||(o.preventDefault(),this.dispatchEvent(Em),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(Jx))}function ww(o){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(o)}function Dw(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case so.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=Ve.TOUCH_ROTATE;break;case so.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=Ve.TOUCH_PAN;break;default:this.state=Ve.NONE}break;case 2:switch(this.touches.TWO){case so.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Ve.TOUCH_DOLLY_PAN;break;case so.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Ve.TOUCH_DOLLY_ROTATE;break;default:this.state=Ve.NONE}break;default:this.state=Ve.NONE}this.state!==Ve.NONE&&this.dispatchEvent(Em)}function Uw(o){switch(this._trackPointer(o),this.state){case Ve.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Ve.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Ve.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Ve.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Ve.NONE}}function Nw(o){this.enabled!==!1&&o.preventDefault()}function Lw(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ow(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const ox={perspective:!1,gap:.08,layerGap:0,opacity:1,labels:"face",highlight:!1,heatmap:!1,isolate:!1,axis:"z",layer:0,view:"iso",sample:!0},om=.5,Pw=3,$x=.7,gp=.5,lx=.6,hi=["x","y","z"],zw="#eef5fc",Lc=128;function Iw(o){const e=document.createElement("canvas"),i=e.getContext("2d"),s="600 64px system-ui, sans-serif",u=Pw*$x/om*Lc;i.font=s;const f=Array.from(o);let h=o;for(;f.length>1&&i.measureText(h).width>u-16;)f.pop(),h=f.join("")+"…";e.width=Math.ceil(Math.min(u,i.measureText(h).width+16)),e.height=Lc,i.font=s,i.fillStyle="#172b46",i.textAlign="center",i.textBaseline="middle",i.fillText(h,e.width/2,Lc/2);const d=new Kx(e);return d.colorSpace=Qn,{texture:d,width:e.width/Lc*om}}const ux={x:"#c62828",y:"#2e7d32",z:"#1565c0"};function Bw(o,e){const i=document.createElement("canvas"),s=i.getContext("2d"),u="700 64px system-ui, sans-serif";s.font=u,i.width=Math.ceil(Math.min(640,s.measureText(o).width+32)),i.height=96,s.font=u,s.fillStyle=e,s.textAlign="center",s.textBaseline="middle",s.fillText(o,i.width/2,48,i.width-16);const f=new Kx(i);f.colorSpace=Qn;const h=new jx({map:f,depthTest:!1}),d=new fw(h);return d.scale.set(i.width/96*lx,lx,1),d.renderOrder=2,{sprite:d,material:h,texture:f}}function Fw(o,e){return o.layers.flatMap((i,s)=>o.rows.flatMap((u,f)=>o.columns.map((h,d)=>{const p=um(u.id,h.id,i.id);return{key:p,x:d,y:f,z:s,value:e?String(12+(d*17+f*29+s*11)%89):o.cells[p]??"",label:[Oc(h,d),Pc(u,f),Ys(i,s)].join(" / ")}})))}function Hw(o,e,i,s){const u=Number(o);if(!e||!o.trim()||!Number.isFinite(u))return new ye(zw);const f=s===i?.5:(u-i)/(s-i);return new ye("#53a8e7").lerp(new ye("#ef9861"),f)}function Gw({cells:o,size:e,axisNames:i,options:s,selected:u,onSelect:f,viewRequest:h,focusRequest:d}){const p=Be.useRef(null),_=Be.useRef(void 0),v=Be.useRef(-1),g=Be.useRef(0),[x,M]=Be.useState("");return Be.useEffect(()=>{const T=p.current;if(!T)return;let R;try{R=new lw({antialias:!0})}catch{M("이 환경에서는 WebGL을 시작할 수 없습니다.");return}R.setPixelRatio(Math.min(window.devicePixelRatio,2)),R.setClearColor("#f3f6fa"),T.appendChild(R.domElement);const S=new uw,y=[],B=new Map;if(s.labels!=="off")for(const{value:$}of o){if(!$||B.has($))continue;const nt=Iw($);B.set($,nt),y.push(nt.texture)}const I=Array.from(B.values()).reduce(($,nt)=>Math.max($,nt.width/$x),1),U=new X(I,1,I),z=U.clone().addScalar(s.gap),O=e.map(($,nt)=>$*z.getComponent(nt)+(hi[nt]===s.axis?($-1)*s.layerGap:0)),N=Object.fromEntries(hi.map($=>{const nt=i==null?void 0:i[$];return[$,Bw(nt?`${$.toUpperCase()} · ${nt}`:$.toUpperCase(),ux[$])]})),H=Math.max(...hi.map($=>N[$].sprite.scale.x)),w=Math.max(1,Math.hypot(...O)/2+gp+H),b=s.perspective?new di(38,1,.01,w*100):new Al(-w,w,w,-w,.01,w*100),F=new Mw(b,R.domElement);F.enableDamping=!0,F.minDistance=.5,F.maxDistance=w*30,F.minZoom=.15,F.maxZoom=16;const it=$=>new X(($.x-(e[0]-1)/2)*(z.x+(s.axis==="x"?s.layerGap:0)),-($.y-(e[1]-1)/2)*(z.y+(s.axis==="y"?s.layerGap:0)),($.z-(e[2]-1)/2)*(z.z+(s.axis==="z"?s.layerGap:0))),st=s.view==="iso"?new X(1,.8,1.2).normalize():s.view==="x"?new X(1,0,0):s.view==="y"?new X(0,1,.001).normalize():new X(0,0,1),pt=v.current!==h,ht=g.current!==d;v.current=h,g.current=d,ht&&u?(F.target.copy(it(u)),b.position.copy(F.target).addScaledVector(st,3),b.zoom=b instanceof Al?Math.max(1,w/1.4):1):!pt&&_.current?(F.target.copy(_.current.target),b.position.copy(F.target).addScaledVector(_.current.direction,_.current.distance),b.zoom=_.current.zoom):b.position.copy(st.multiplyScalar(w*3.6)),b.updateProjectionMatrix(),F.update(),S.add(new mw("#ffffff","#71839b",2.3));const k=new vw("#ffffff",2);k.position.set(6,9,4),S.add(k);const ot=new yo(U.x,U.y,U.z),J=new dw(ot),xt=[],St=[],Vt=[],ae=[],ve=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],D=o.filter($=>$.value.trim()&&Number.isFinite(Number($.value))).map($=>Number($.value)),q=D.reduce(($,nt)=>Math.min($,nt),1/0),vt=D.reduce(($,nt)=>Math.max($,nt),-1/0);for(const $ of o){if(s.isolate&&$[s.axis]!==Math.min(s.layer,e[hi.indexOf(s.axis)]-1))continue;const nt=it($),Dt=$.key===(u==null?void 0:u.key),Et=!u||hi.some(bt=>hi.filter(ut=>ut!==bt).every(ut=>$[ut]===u[ut])),Tt=s.highlight&&!Et,ee=Dt?1:s.opacity*(Tt?.18:1),Mt=Dt?new ye("#a3d9ff"):Hw($.value,s.heatmap,q,vt),Ot=new pw({color:Mt,transparent:ee<1,opacity:ee,depthWrite:ee>=1,roughness:.7});St.push(Ot);const Xt=new mi(ot,Ot);Xt.position.copy(nt),Xt.userData.key=$.key,S.add(Xt),Vt.push(Xt);const kt=new Sm({color:Dt?"#1285dd":"#829bb3",transparent:ee<1,opacity:ee});St.push(kt);const Pt=new hw(J,kt);Pt.position.copy(nt),S.add(Pt);const ie=B.get($.value);if(!ie)continue;const se=s.labels==="face",Te=new Jc({map:ie.texture,transparent:!0,opacity:Tt?.18:1,depthWrite:!1,depthTest:!se,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});St.push(Te);const V=new Ul(ie.width,om);if(xt.push(V),se){const bt=new mi(V,Te);bt.renderOrder=1,S.add(bt),ae.push({mesh:bt,owner:Xt,width:ie.width})}else for(const bt of ve){const ut=new mi(V,Te),yt=Math.abs(bt.dot(U))/2;ut.position.copy(nt).addScaledVector(bt,yt+.002),ut.quaternion.setFromUnitVectors(new X(0,0,1),bt),bt.y!==0&&(ut.rotation.z=bt.y>0?0:Math.PI),S.add(ut)}}const ft=new X(...O).multiplyScalar(.5),Ct={x:new X(1,0,0),y:new X(0,-1,0),z:new X(0,0,1)},Nt={};for(const $ of hi){const nt=O[hi.indexOf($)],Dt=new yw(Ct[$],new X,nt,ux[$],.35,.22);S.add(Dt),Nt[$]=Dt;const Et=N[$];S.add(Et.sprite),St.push(Et.material),y.push(Et.texture)}function Gt(){b.updateMatrixWorld();const $=b.position.clone().sub(F.target).normalize(),nt=new X().setFromMatrixColumn(b.matrixWorld,0),Dt=new X().setFromMatrixColumn(b.matrixWorld,1);hi.forEach((Et,Tt)=>{const ee=Ct[Et],[Mt,Ot]=[0,1,2].filter(V=>V!==Tt);let Xt;for(const V of[-1,1])for(const bt of[-1,1]){if(V*$.getComponent(Mt)>1e-6==bt*$.getComponent(Ot)>1e-6)continue;const ut=new X().setComponent(Mt,V*ft.getComponent(Mt)).setComponent(Ot,bt*ft.getComponent(Ot)),yt=new X().setComponent(Mt,V*gp).setComponent(Ot,bt*gp),zt=ut.dot($)-.01*ut.dot(Dt)-.005*ut.dot(nt);(!Xt||zt>Xt.score)&&(Xt={offset:yt,middle:ut,score:zt})}const kt=Xt!==void 0&&Math.abs(ee.dot($))<.97,Pt=Nt[Et],{sprite:ie}=N[Et];if(Pt.visible=ie.visible=kt,!Xt||!kt)return;const se=Xt.middle.clone().add(Xt.offset);Pt.position.copy(se).addScaledVector(ee,-O[Tt]/2);const Te=new ne(Xt.offset.dot(nt),Xt.offset.dot(Dt)).normalize();ie.position.copy(se).addScaledVector(nt,Te.x*(ie.scale.x/2+.15)).addScaledVector(Dt,Te.y*(ie.scale.y/2+.15))})}function Rt(){const $=T.clientWidth,nt=Math.max(1,T.clientHeight),Dt=Math.max(.01,$/nt);if(R.setSize($,nt),b instanceof di)b.aspect=Dt;else{const Et=w*1.15*Math.max(1,1/Dt);b.left=-Et*Dt,b.right=Et*Dt,b.top=Et,b.bottom=-Et}b.updateProjectionMatrix()}const wt=new ResizeObserver(Rt);wt.observe(T),Rt();const Re=new ne,Z=new ex;let Qe={x:0,y:0};function oe($){Qe={x:$.clientX,y:$.clientY}}function $t($){if(Math.hypot($.clientX-Qe.x,$.clientY-Qe.y)>5)return;const nt=R.domElement.getBoundingClientRect();Re.set(($.clientX-nt.left)/nt.width*2-1,-($.clientY-nt.top)/nt.height*2+1),Z.setFromCamera(Re,b);const Dt=Z.intersectObjects(Vt)[0];Dt&&f(Dt.object.userData.key)}R.domElement.addEventListener("pointerdown",oe),R.domElement.addEventListener("pointerup",$t);let Lt=0;const pe=new ex,Kt=new X,L=new ne;let A="";function at(){const $=[...b.position.toArray(),...b.quaternion.toArray(),b.zoom,b.projectionMatrix.elements[0]].map(Tt=>Tt.toFixed(4)).join();if($===A)return;A=$,b.updateMatrixWorld(),S.updateMatrixWorld();const nt=Vt.filter(Tt=>Tt.material.opacity>=1),Dt=new X().setFromMatrixColumn(b.matrixWorld,0);function Et(Tt,ee){Kt.copy(Tt).project(b),pe.setFromCamera(L.set(Kt.x,Kt.y),b);const Mt=pe.ray.origin.distanceTo(Tt);return pe.intersectObjects(nt,!1).some(Ot=>Ot.object!==ee&&Ot.distance<Mt-.01)}for(const{mesh:Tt,owner:ee,width:Mt}of ae){Tt.quaternion.copy(b.quaternion);const Ot=b instanceof Al?b.position.clone().sub(F.target).normalize():b.position.clone().sub(ee.position).normalize(),Xt=ve.map(kt=>({normal:kt,facing:kt.dot(Ot)})).filter(kt=>kt.facing>.05).map(kt=>({...kt,area:kt.facing*U.x*U.y*U.z/Math.abs(kt.normal.dot(U))})).sort((kt,Pt)=>Pt.area-kt.area);Tt.visible=Xt.some(({normal:kt})=>{const Pt=ee.position.clone().addScaledVector(kt,Math.abs(kt.dot(U))/2),ie=[-.45,0,.45].some(se=>Et(Pt.clone().addScaledVector(Dt,Mt*se),ee));return ie||Tt.position.copy(Pt),!ie})}}function _t(){F.update(),Gt(),at(),R.render(S,b),Lt=requestAnimationFrame(_t)}return _t(),()=>{const $=b.position.clone().sub(F.target);_.current={direction:$.clone().normalize(),distance:$.length(),target:F.target.clone(),zoom:b.zoom},cancelAnimationFrame(Lt),wt.disconnect(),F.dispose(),R.domElement.removeEventListener("pointerdown",oe),R.domElement.removeEventListener("pointerup",$t),hi.forEach(nt=>Nt[nt].dispose()),ot.dispose(),J.dispose(),xt.forEach(nt=>nt.dispose()),St.forEach(nt=>nt.dispose()),y.forEach(nt=>nt.dispose()),R.dispose(),R.domElement.remove()}},[o,e,i,s,u,f,h,d]),dt.jsx("div",{className:"lab-viewport",ref:p,children:x&&dt.jsx("p",{role:"alert",children:x})})}function Vw({table:o,onChange:e}){const[i,s]=Be.useState(ox),[u,f]=Be.useState(""),[h,d]=Be.useState(0),[p,_]=Be.useState(0),v=Fw(o,i.sample),g=[o.columns.length,o.rows.length,o.layers.length],x=v.find(S=>S.key===u),M=g[hi.indexOf(i.axis)];function T(S,y){s(B=>({...B,[S]:y}))}function R(S){T("view",S),d(y=>y+1)}return dt.jsxs("section",{className:"cube-lab",children:[dt.jsxs("div",{className:"lab-heading",children:[dt.jsxs("div",{children:[dt.jsx("h1",{children:"큐브 보기 실험실"}),dt.jsx("p",{children:"회전하고 개별 셀을 선택하여 표시 방법을 비교하세요."})]}),dt.jsx("button",{onClick:()=>{s(ox),f(""),d(S=>S+1)},children:"초기화"})]}),dt.jsx(gx,{table:o,onChange:e}),dt.jsxs("div",{className:"lab-layout",children:[dt.jsxs("div",{className:"lab-stage",children:[dt.jsxs("div",{className:"lab-toolbar",children:[dt.jsx("div",{className:"lab-button-group","aria-label":"카메라 방향",children:["iso",...hi].map(S=>dt.jsx("button",{onClick:()=>R(S),children:S==="iso"?"입체":S.toUpperCase()+" 정면"},S))}),dt.jsxs("span",{children:[g.join(" × ")," 셀"]})]}),dt.jsx(Gw,{cells:v,size:g,axisNames:o.axisNames,options:i,selected:x,onSelect:f,viewRequest:h,focusRequest:p}),dt.jsxs("div",{className:"lab-selection",children:[dt.jsxs("div",{children:[dt.jsx("small",{children:"선택 셀"}),dt.jsx("strong",{children:(x==null?void 0:x.label)??"큐브를 클릭하세요"})]}),x&&dt.jsxs(dt.Fragment,{children:[dt.jsxs("div",{className:"lab-value",children:[dt.jsx("small",{children:"값"}),i.sample?dt.jsx("b",{children:x.value}):dt.jsx("input",{"aria-label":"선택 셀 값",value:x.value,onChange:S=>e(hx(o,x.key,S.target.value))})]}),dt.jsx("button",{onClick:()=>_(S=>S+1),children:"선택 셀 확대"})]})]})]}),dt.jsxs("aside",{className:"lab-controls",children:[dt.jsx("h2",{children:"보기 설정"}),dt.jsxs("label",{children:["데이터",dt.jsxs("select",{value:i.sample?"sample":"actual",onChange:S=>T("sample",S.target.value==="sample"),children:[dt.jsx("option",{value:"sample",children:"비교용 샘플"}),dt.jsx("option",{value:"actual",children:"내 표 데이터"})]})]}),dt.jsxs("label",{children:["투영",dt.jsxs("select",{value:i.perspective?"perspective":"ortho",onChange:S=>T("perspective",S.target.value==="perspective"),children:[dt.jsx("option",{value:"ortho",children:"직교 투영"}),dt.jsx("option",{value:"perspective",children:"원근 투영"})]})]}),dt.jsxs("label",{children:["텍스트 표시",dt.jsxs("select",{value:i.labels,onChange:S=>T("labels",S.target.value),children:[dt.jsx("option",{value:"face",children:"카메라 방향"}),dt.jsx("option",{value:"surface",children:"큐브 6면"}),dt.jsx("option",{value:"off",children:"숨기기"})]})]}),dt.jsxs("label",{children:["셀 간격 ",dt.jsx("output",{children:i.gap.toFixed(2)}),dt.jsx("input",{type:"range",min:"0.02",max:"0.9",step:"0.02",value:i.gap,onChange:S=>T("gap",Number(S.target.value))})]}),dt.jsxs("label",{children:["층 간격 ",dt.jsx("output",{children:i.layerGap.toFixed(1)}),dt.jsx("input",{type:"range",min:"0",max:"2",step:"0.1",value:i.layerGap,onChange:S=>T("layerGap",Number(S.target.value))})]}),dt.jsxs("label",{children:["셀 투명도 ",dt.jsxs("output",{children:[Math.round(i.opacity*100),"%"]}),dt.jsx("input",{type:"range",min:"0.1",max:"1",step:"0.05",value:i.opacity,onChange:S=>T("opacity",Number(S.target.value))})]}),dt.jsxs("label",{children:["층 축",dt.jsx("select",{value:i.axis,onChange:S=>s(y=>({...y,axis:S.target.value,layer:0})),children:hi.map(S=>dt.jsx("option",{value:S,children:S.toUpperCase()},S))})]}),dt.jsxs("label",{className:"lab-check",children:[dt.jsx("input",{type:"checkbox",checked:i.isolate,onChange:S=>T("isolate",S.target.checked)}),"특정 층만 표시"]}),dt.jsxs("label",{children:["층 번호 ",dt.jsx("output",{children:Math.min(i.layer+1,M)}),dt.jsx("input",{type:"range",min:"0",max:Math.max(0,M-1),value:Math.min(i.layer,M-1),onChange:S=>T("layer",Number(S.target.value))})]}),dt.jsxs("label",{className:"lab-check",children:[dt.jsx("input",{type:"checkbox",checked:i.highlight,onChange:S=>T("highlight",S.target.checked)}),"선택 셀 및 축 강조"]}),dt.jsxs("label",{className:"lab-check",children:[dt.jsx("input",{type:"checkbox",checked:i.heatmap,onChange:S=>T("heatmap",S.target.checked)}),"데이터 색상 표시"]}),i.heatmap&&dt.jsxs("div",{className:"lab-legend",children:[dt.jsx("span",{children:"낮음"}),dt.jsx("i",{}),dt.jsx("span",{children:"높음"})]})]})]})]})}function Xw(){const[o,e]=Be.useState(),[i,s]=Be.useState(!1),[u,f]=Be.useState(!0),[h,d]=Be.useState(""),p=Be.useRef(0);Be.useEffect(()=>{qv().then(v=>e(v??Xv())).catch(()=>{f(!1),d("저장된 표를 불러오지 못했습니다. 지금 입력한 내용은 저장되지 않습니다."),e(Xv())})},[]),Be.useEffect(()=>QE(()=>{qv().then(v=>v&&e(v)).catch(()=>d("다른 탭의 변경을 불러오지 못했습니다. 새로고침해 주세요."))}),[]),Be.useEffect(()=>{const v=g=>{p.current>0&&g.preventDefault()};return window.addEventListener("beforeunload",v),()=>window.removeEventListener("beforeunload",v)},[]);function _(v){e(v),u&&(p.current+=1,$E(v).then(()=>d("")).catch(()=>d("저장에 실패했습니다. 새로고침하면 최근 변경이 사라질 수 있습니다.")).finally(()=>p.current-=1))}return dt.jsxs(dt.Fragment,{children:[dt.jsxs("header",{className:"app-header",children:[dt.jsx("strong",{children:"Cubrix"}),dt.jsx("b",{children:"3차원 표"}),dt.jsx("span",{children:"입력하면 이 브라우저에 자동 저장됩니다"}),dt.jsxs("nav",{className:"app-view-switch","aria-label":"보기 전환",children:[dt.jsx("button",{"aria-pressed":!i,onClick:()=>s(!1),children:"표 편집"}),dt.jsx("button",{"aria-pressed":i,onClick:()=>s(!0),children:"큐브 실험"})]})]}),dt.jsxs("main",{children:[h&&dt.jsx("p",{className:"error",role:"alert",children:h}),o&&(i?dt.jsx(Vw,{table:o,onChange:_}):dt.jsx(rT,{table:o,onChange:_}))]})]})}kE.createRoot(document.getElementById("root")).render(dt.jsx(Be.StrictMode,{children:dt.jsx(Xw,{})}));
