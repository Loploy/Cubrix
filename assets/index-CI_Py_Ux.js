(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))s(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(u){if(u.ep)return;u.ep=!0;const f=i(u);fetch(u.href,f)}})();var Ad={exports:{}},hl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Uv;function LE(){if(Uv)return hl;Uv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,u,f){var h=null;if(f!==void 0&&(h=""+f),u.key!==void 0&&(h=""+u.key),"key"in u){f={};for(var d in u)d!=="key"&&(f[d]=u[d])}else f=u;return u=f.ref,{$$typeof:o,type:s,key:h,ref:u!==void 0?u:null,props:f}}return hl.Fragment=e,hl.jsx=i,hl.jsxs=i,hl}var Nv;function OE(){return Nv||(Nv=1,Ad.exports=LE()),Ad.exports}var gt=OE(),Rd={exports:{}},le={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lv;function PE(){if(Lv)return le;Lv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),_=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),S=Symbol.for("react.view_transition"),M=Symbol.iterator;function E(w){return w===null||typeof w!="object"?null:(w=M&&w[M]||w["@@iterator"],typeof w=="function"?w:null)}var b={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,x={};function O(w,Y,vt){this.props=w,this.context=Y,this.refs=x,this.updater=vt||b}O.prototype.isReactComponent={},O.prototype.setState=function(w,Y){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,Y,"setState")},O.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function z(){}z.prototype=O.prototype;function U(w,Y,vt){this.props=w,this.context=Y,this.refs=x,this.updater=vt||b}var et=U.prototype=new z;et.constructor=U,y(et,O.prototype),et.isPureReactComponent=!0;var F=Array.isArray;function P(){}var H={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function A(w,Y,vt){var ft=vt.ref;return{$$typeof:o,type:w,key:Y,ref:ft!==void 0?ft:null,props:vt}}function I(w,Y){return A(w.type,Y,w.props)}function ot(w){return typeof w=="object"&&w!==null&&w.$$typeof===o}function st(w){var Y={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(vt){return Y[vt]})}var mt=/\/+/g;function ht(w,Y){return typeof w=="object"&&w!==null&&w.key!=null?st(""+w.key):Y.toString(36)}function X(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then(P,P):(w.status="pending",w.then(function(Y){w.status==="pending"&&(w.status="fulfilled",w.value=Y)},function(Y){w.status==="pending"&&(w.status="rejected",w.reason=Y)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function rt(w,Y,vt,ft,Ct){var Nt=typeof w;(Nt==="undefined"||Nt==="boolean")&&(w=null);var Gt=!1;if(w===null)Gt=!0;else switch(Nt){case"bigint":case"string":case"number":Gt=!0;break;case"object":switch(w.$$typeof){case o:case e:Gt=!0;break;case v:return Gt=w._init,rt(Gt(w._payload),Y,vt,ft,Ct)}}if(Gt)return Ct=Ct(w),Gt=ft===""?"."+ht(w,0):ft,F(Ct)?(vt="",Gt!=null&&(vt=Gt.replace(mt,"$&/")+"/"),rt(Ct,Y,vt,"",function(Re){return Re})):Ct!=null&&(ot(Ct)&&(Ct=I(Ct,vt+(Ct.key==null||w&&w.key===Ct.key?"":(""+Ct.key).replace(mt,"$&/")+"/")+Gt)),Y.push(Ct)),1;Gt=0;var Rt=ft===""?".":ft+":";if(F(w))for(var wt=0;wt<w.length;wt++)ft=w[wt],Nt=Rt+ht(ft,wt),Gt+=rt(ft,Y,vt,Nt,Ct);else if(wt=E(w),typeof wt=="function")for(w=wt.call(w),wt=0;!(ft=w.next()).done;)ft=ft.value,Nt=Rt+ht(ft,wt++),Gt+=rt(ft,Y,vt,Nt,Ct);else if(Nt==="object"){if(typeof w.then=="function")return rt(X(w),Y,vt,ft,Ct);throw Y=String(w),Error("Objects are not valid as a React child (found: "+(Y==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":Y)+"). If you meant to render a collection of children, use an array instead.")}return Gt}function Q(w,Y,vt){if(w==null)return w;var ft=[],Ct=0;return rt(w,ft,"","",function(Nt){return Y.call(vt,Nt,Ct++)}),ft}function xt(w){if(w._status===-1){var Y=w._result,vt=Y();vt.then(function(ft){(w._status===0||w._status===-1)&&(w._status=1,w._result=ft,vt.status===void 0&&(vt.status="fulfilled",vt.value=ft))},function(ft){(w._status===0||w._status===-1)&&(w._status=2,w._result=ft,vt.status===void 0&&(vt.status="rejected",vt.reason=ft))}),w._status===-1&&(w._status=0,w._result=vt)}if(w._status===1)return w._result.default;throw w._result}var St=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Y=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent(Y))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)};function Vt(w){var Y=H.T,vt={};vt.types=Y!==null?Y.types:null,H.T=vt;try{var ft=w(),Ct=H.S;Ct!==null&&Ct(vt,ft),typeof ft=="object"&&ft!==null&&typeof ft.then=="function"&&ft.then(P,St)}catch(Nt){St(Nt)}finally{Y!==null&&vt.types!==null&&(Y.types=vt.types),H.T=Y}}function ae(w){var Y=H.T;if(Y!==null){var vt=Y.types;vt===null?Y.types=[w]:vt.indexOf(w)===-1&&vt.push(w)}else Vt(ae.bind(null,w))}var ve={map:Q,forEach:function(w,Y,vt){Q(w,function(){Y.apply(this,arguments)},vt)},count:function(w){var Y=0;return Q(w,function(){Y++}),Y},toArray:function(w){return Q(w,function(Y){return Y})||[]},only:function(w){if(!ot(w))throw Error("React.Children.only expected to receive a single React element child.");return w}};return le.Activity=g,le.Children=ve,le.Component=O,le.Fragment=i,le.Profiler=u,le.PureComponent=U,le.StrictMode=s,le.Suspense=p,le.ViewTransition=S,le.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=H,le.__COMPILER_RUNTIME={__proto__:null,c:function(w){return H.H.useMemoCache(w)}},le.addTransitionType=ae,le.cache=function(w){return function(){return w.apply(null,arguments)}},le.cacheSignal=function(){return null},le.cloneElement=function(w,Y,vt){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var ft=y({},w.props),Ct=w.key;if(Y!=null)for(Nt in Y.key!==void 0&&(Ct=""+Y.key),Y)!D.call(Y,Nt)||Nt==="key"||Nt==="__self"||Nt==="__source"||Nt==="ref"&&Y.ref===void 0||(ft[Nt]=Y[Nt]);var Nt=arguments.length-2;if(Nt===1)ft.children=vt;else if(1<Nt){for(var Gt=Array(Nt),Rt=0;Rt<Nt;Rt++)Gt[Rt]=arguments[Rt+2];ft.children=Gt}return A(w.type,Ct,ft)},le.createContext=function(w){return w={$$typeof:h,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:f,_context:w},w},le.createElement=function(w,Y,vt){var ft,Ct={},Nt=null;if(Y!=null)for(ft in Y.key!==void 0&&(Nt=""+Y.key),Y)D.call(Y,ft)&&ft!=="key"&&ft!=="__self"&&ft!=="__source"&&(Ct[ft]=Y[ft]);var Gt=arguments.length-2;if(Gt===1)Ct.children=vt;else if(1<Gt){for(var Rt=Array(Gt),wt=0;wt<Gt;wt++)Rt[wt]=arguments[wt+2];Ct.children=Rt}if(w&&w.defaultProps)for(ft in Gt=w.defaultProps,Gt)Ct[ft]===void 0&&(Ct[ft]=Gt[ft]);return A(w,Nt,Ct)},le.createRef=function(){return{current:null}},le.forwardRef=function(w){return{$$typeof:d,render:w}},le.isValidElement=ot,le.lazy=function(w){return{$$typeof:v,_payload:{_status:-1,_result:w},_init:xt}},le.memo=function(w,Y){return{$$typeof:_,type:w,compare:Y===void 0?null:Y}},le.startTransition=Vt,le.unstable_useCacheRefresh=function(){return H.H.useCacheRefresh()},le.use=function(w){return H.H.use(w)},le.useActionState=function(w,Y,vt){return H.H.useActionState(w,Y,vt)},le.useCallback=function(w,Y){return H.H.useCallback(w,Y)},le.useContext=function(w){return H.H.useContext(w)},le.useDebugValue=function(){},le.useDeferredValue=function(w,Y){return H.H.useDeferredValue(w,Y)},le.useEffect=function(w,Y){return H.H.useEffect(w,Y)},le.useEffectEvent=function(w){return H.H.useEffectEvent(w)},le.useId=function(){return H.H.useId()},le.useImperativeHandle=function(w,Y,vt){return H.H.useImperativeHandle(w,Y,vt)},le.useInsertionEffect=function(w,Y){return H.H.useInsertionEffect(w,Y)},le.useLayoutEffect=function(w,Y){return H.H.useLayoutEffect(w,Y)},le.useMemo=function(w,Y){return H.H.useMemo(w,Y)},le.useOptimistic=function(w,Y){return H.H.useOptimistic(w,Y)},le.useReducer=function(w,Y,vt){return H.H.useReducer(w,Y,vt)},le.useRef=function(w){return H.H.useRef(w)},le.useState=function(w){return H.H.useState(w)},le.useSyncExternalStore=function(w,Y,vt){return H.H.useSyncExternalStore(w,Y,vt)},le.useTransition=function(){return H.H.useTransition()},le.version="19.3.1",le}var Ov;function lm(){return Ov||(Ov=1,Rd.exports=PE()),Rd.exports}var tn=lm(),Cd={exports:{}},dl={},wd={exports:{}},Dd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Pv;function zE(){return Pv||(Pv=1,(function(o){function e(X,rt){var Q=X.length;X.push(rt);t:for(;0<Q;){var xt=Q-1>>>1,St=X[xt];if(0<u(St,rt))X[xt]=rt,X[Q]=St,Q=xt;else break t}}function i(X){return X.length===0?null:X[0]}function s(X){if(X.length===0)return null;var rt=X[0],Q=X.pop();if(Q!==rt){X[0]=Q;t:for(var xt=0,St=X.length,Vt=St>>>1;xt<Vt;){var ae=2*(xt+1)-1,ve=X[ae],w=ae+1,Y=X[w];if(0>u(ve,Q))w<St&&0>u(Y,ve)?(X[xt]=Y,X[w]=Q,xt=w):(X[xt]=ve,X[ae]=Q,xt=ae);else if(w<St&&0>u(Y,Q))X[xt]=Y,X[w]=Q,xt=w;else break t}}return rt}function u(X,rt){var Q=X.sortIndex-rt.sortIndex;return Q!==0?Q:X.id-rt.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],_=[],v=1,g=null,S=3,M=!1,E=!1,b=!1,y=!1,x=typeof setTimeout=="function"?setTimeout:null,O=typeof clearTimeout=="function"?clearTimeout:null,z=typeof setImmediate<"u"?setImmediate:null;function U(X){for(var rt=i(_);rt!==null;){if(rt.callback===null)s(_);else if(rt.startTime<=X)s(_),rt.sortIndex=rt.expirationTime,e(p,rt);else break;rt=i(_)}}function et(X){if(b=!1,U(X),!E)if(i(p)!==null)E=!0,F||(F=!0,ot());else{var rt=i(_);rt!==null&&ht(et,rt.startTime-X)}}var F=!1,P=-1,H=5,D=-1;function A(){return y?!0:!(o.unstable_now()-D<H)}function I(){if(y=!1,F){var X=o.unstable_now();D=X;var rt=!0;try{t:{E=!1,b&&(b=!1,O(P),P=-1),M=!0;var Q=S;try{e:{for(U(X),g=i(p);g!==null&&!(g.expirationTime>X&&A());){var xt=g.callback;if(typeof xt=="function"){g.callback=null,S=g.priorityLevel;var St=xt(g.expirationTime<=X);if(X=o.unstable_now(),typeof St=="function"){g.callback=St,U(X),rt=!0;break e}g===i(p)&&s(p),U(X)}else s(p);g=i(p)}if(g!==null)rt=!0;else{var Vt=i(_);Vt!==null&&ht(et,Vt.startTime-X),rt=!1}}break t}finally{g=null,S=Q,M=!1}rt=void 0}}finally{rt?ot():F=!1}}}var ot;if(typeof z=="function")ot=function(){z(I)};else if(typeof MessageChannel<"u"){var st=new MessageChannel,mt=st.port2;st.port1.onmessage=I,ot=function(){mt.postMessage(null)}}else ot=function(){x(I,0)};function ht(X,rt){P=x(function(){X(o.unstable_now())},rt)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(X){X.callback=null},o.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):H=0<X?Math.floor(1e3/X):5},o.unstable_getCurrentPriorityLevel=function(){return S},o.unstable_next=function(X){switch(S){case 1:case 2:case 3:var rt=3;break;default:rt=S}var Q=S;S=rt;try{return X()}finally{S=Q}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(X,rt){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var Q=S;S=X;try{return rt()}finally{S=Q}},o.unstable_scheduleCallback=function(X,rt,Q){var xt=o.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?xt+Q:xt):Q=xt,X){case 1:var St=-1;break;case 2:St=250;break;case 5:St=1073741823;break;case 4:St=1e4;break;default:St=5e3}return St=Q+St,X={id:v++,callback:rt,priorityLevel:X,startTime:Q,expirationTime:St,sortIndex:-1},Q>xt?(X.sortIndex=Q,e(_,X),i(p)===null&&X===i(_)&&(b?(O(P),P=-1):b=!0,ht(et,Q-xt))):(X.sortIndex=St,e(p,X),E||M||(E=!0,F||(F=!0,ot()))),X},o.unstable_shouldYield=A,o.unstable_wrapCallback=function(X){var rt=S;return function(){var Q=S;S=rt;try{return X.apply(this,arguments)}finally{S=Q}}}})(Dd)),Dd}var zv;function IE(){return zv||(zv=1,wd.exports=zE()),wd.exports}var Ud={exports:{}},Rn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Iv;function BE(){if(Iv)return Rn;Iv=1;var o=lm();function e(v){var g="https://react.dev/errors/"+v;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var S=2;S<arguments.length;S++)g+="&args[]="+encodeURIComponent(arguments[S])}return"Minified React error #"+v+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,g,S){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:M==null?null:M===h?h:""+M,children:v,containerInfo:g,implementation:S}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function _(v,g){if(v==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return Rn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Rn.browser=function(v){return{$$typeof:f,_reason:v}},Rn.createPortal=function(v,g){var S=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(e(299));return d(v,g,null,S)},Rn.flushSync=function(v){var g=p.T,S=s.p;try{if(p.T=null,s.p=2,v)return v()}finally{p.T=g,s.p=S,s.d.f()}},Rn.preconnect=function(v,g){typeof v=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(v,g))},Rn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},Rn.preinit=function(v,g){if(typeof v=="string"&&g&&typeof g.as=="string"){var S=g.as,M=_(S,g.crossOrigin),E=typeof g.integrity=="string"?g.integrity:void 0,b=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;S==="style"?s.d.S(v,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:M,integrity:E,fetchPriority:b}):S==="script"&&s.d.X(v,{crossOrigin:M,integrity:E,fetchPriority:b,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},Rn.preinitModule=function(v,g){if(typeof v=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var S=_(g.as,g.crossOrigin);s.d.M(v,{crossOrigin:S,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(v)},Rn.preload=function(v,g){if(typeof v=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var S=g.as,M=_(S,g.crossOrigin);s.d.L(v,S,{crossOrigin:M,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},Rn.preloadModule=function(v,g){if(typeof v=="string")if(g){var S=_(g.as,g.crossOrigin);s.d.m(v,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:S,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(v)},Rn.requestFormReset=function(v){s.d.r(v)},Rn.unstable_batchedUpdates=function(v,g){return v(g)},Rn.useFormState=function(v,g,S){return p.H.useFormState(v,g,S)},Rn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Rn.version="19.3.1",Rn}var Bv;function FE(){if(Bv)return Ud.exports;Bv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Ud.exports=BE(),Ud.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fv;function HE(){if(Fv)return dl;Fv=1;var o=IE(),e=lm(),i=FE();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(f(t)!==t)throw Error(s(188))}function _(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var l=a.return;if(l===null)break;var c=l.alternate;if(c===null){if(r=l.return,r!==null){a=r;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===a)return p(l),t;if(c===r)return p(l),n;c=c.sibling}throw Error(s(188))}if(a.return!==r.return)a=l,r=c;else{for(var m=!1,T=l.child;T;){if(T===a){m=!0,a=l,r=c;break}if(T===r){m=!0,r=l,a=c;break}T=T.sibling}if(!m){for(T=c.child;T;){if(T===a){m=!0,a=c,r=l;break}if(T===r){m=!0,r=c,a=l;break}T=T.sibling}if(!m)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function g(t,n,a,r,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,l,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&g(t.child,n,a,r,l,c))return!0;t=t.sibling}return!1}function S(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=S(t);return a===null||b(n,t,a.child,{foundSelf:!1}),n}function b(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&b(t,n,a.child,r))return!0;a=a.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var x=null,O=null;function z(t,n,a){return t===a?!0:t===n?(x=t,!0):!1}function U(t,n,a){return t===a?(O=t,!1):t===n?(O!==null&&(x=t),!0):!1}function et(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function F(t,n,a){for(var r=0,l=t;l;l=a(l))r++;l=0;for(var c=n;c;c=a(c))l++;for(;0<r-l;)t=a(t),r--;for(;0<l-r;)n=a(n),l--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var P=Object.assign,H=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),A=Symbol.for("react.portal"),I=Symbol.for("react.fragment"),ot=Symbol.for("react.strict_mode"),st=Symbol.for("react.profiler"),mt=Symbol.for("react.consumer"),ht=Symbol.for("react.context"),X=Symbol.for("react.forward_ref"),rt=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),xt=Symbol.for("react.memo"),St=Symbol.for("react.lazy"),Vt=Symbol.for("react.activity"),ae=Symbol.for("react.legacy_hidden"),ve=Symbol.for("react.memo_cache_sentinel"),w=Symbol.for("react.view_transition"),Y=Symbol.for("react.recoverable"),vt=Symbol.iterator;function ft(t){return t===null||typeof t!="object"?null:(t=vt&&t[vt]||t["@@iterator"],typeof t=="function"?t:null)}var Ct=Symbol.for("react.client.reference");function Nt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Ct?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case I:return"Fragment";case st:return"Profiler";case ot:return"StrictMode";case rt:return"Suspense";case Q:return"SuspenseList";case Vt:return"Activity";case w:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case A:return"Portal";case ht:return t.displayName||"Context";case mt:return(t._context.displayName||"Context")+".Consumer";case X:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case xt:return n=t.displayName||null,n!==null?n:Nt(t.type)||"Memo";case St:n=t._payload,t=t._init;try{return Nt(t(n))}catch{}}return null}var Gt=Array.isArray,Rt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,wt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Re={pending:!1,data:null,method:null,action:null},W=[],Ke=-1;function oe(t){return{current:t}}function $t(t){0>Ke||(t.current=W[Ke],W[Ke]=null,Ke--)}function Lt(t,n){Ke++,W[Ke]=t.current,t.current=n}var pe=oe(null),Kt=oe(null),N=oe(null),R=oe(null);function it(t,n){switch(Lt(N,n),Lt(Kt,t),Lt(pe,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?H0(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=H0(n),t=G0(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}$t(pe),Lt(pe,t)}function _t(){$t(pe),$t(Kt),$t(N)}function J(t){var n=t.memoizedState;n!==null&&(Ir._currentValue=n.memoizedState,Lt(R,t)),n=pe.current;var a=G0(n,t.type);n!==a&&(Lt(Kt,t),Lt(pe,a))}function nt(t){Kt.current===t&&($t(pe),$t(Kt)),R.current===t&&($t(R),Ir._currentValue=Re)}var Dt,Et;function Tt(t){if(Dt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Dt=n&&n[1]||"",Et=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Dt+t+Et}var ee=!1;function Mt(t,n){if(!t||ee)return"";ee=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var pt=function(){throw Error()};if(Object.defineProperty(pt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(pt,[])}catch(Ut){var k=Ut}Reflect.construct(t,[],pt)}else{try{pt.call()}catch(Ut){k=Ut}pt=!1;try{var tt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),pt=!0,new t}finally{pt&&(tt!==void 0?Object.defineProperty(t.prototype,"props",tt):delete t.prototype.props)}}}else{try{throw Error()}catch(Ut){k=Ut}(pt=t())&&typeof pt.catch=="function"&&pt.catch(function(){})}}catch(Ut){if(Ut&&k&&typeof Ut.stack=="string")return[Ut.stack,k.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),m=c[0],T=c[1];if(m&&T){var L=m.split(`
`),j=T.split(`
`);for(l=r=0;r<L.length&&!L[r].includes("DetermineComponentFrameRoot");)r++;for(;l<j.length&&!j[l].includes("DetermineComponentFrameRoot");)l++;if(r===L.length||l===j.length)for(r=L.length-1,l=j.length-1;1<=r&&0<=l&&L[r]!==j[l];)l--;for(;1<=r&&0<=l;r--,l--)if(L[r]!==j[l]){if(r!==1||l!==1)do if(r--,l--,0>l||L[r]!==j[l]){var at=`
`+L[r].replace(" at new "," at ");return t.displayName&&at.includes("<anonymous>")&&(at=at.replace("<anonymous>",t.displayName)),at}while(1<=r&&0<=l);break}}}finally{ee=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Tt(a):""}function Ot(t,n){switch(t.tag){case 26:case 27:case 5:return Tt(t.type);case 16:return Tt("Lazy");case 13:return t.child!==n&&n!==null?Tt("Suspense Fallback"):Tt("Suspense");case 19:return Tt("SuspenseList");case 0:case 15:return Mt(t.type,!1);case 11:return Mt(t.type.render,!1);case 1:return Mt(t.type,!0);case 31:return Tt("Activity");case 30:return Tt("ViewTransition");default:return""}}function Xt(t){try{var n="",a=null;do n+=Ot(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var kt=Object.prototype.hasOwnProperty,Pt=o.unstable_scheduleCallback,ie=o.unstable_cancelCallback,se=o.unstable_shouldYield,Te=o.unstable_requestPaint,G=o.unstable_now,bt=o.unstable_getCurrentPriorityLevel,ut=o.unstable_ImmediatePriority,yt=o.unstable_UserBlockingPriority,zt=o.unstable_NormalPriority,Ht=o.unstable_LowPriority,ue=o.unstable_IdlePriority,We=o.log,gn=o.unstable_setDisableYieldValue,be=null,qe=null;function _n(t){if(typeof We=="function"&&gn(t),qe&&typeof qe.setStrictMode=="function")try{qe.setStrictMode(be,t)}catch{}}var Cn=Math.clz32?Math.clz32:So,Nl=Math.log,na=Math.LN2;function So(t){return t>>>=0,t===0?32:31-(Nl(t)/na|0)|0}var _s=256,vs=262144,ia=4194304;function Hi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function aa(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var l=0,c=t.suspendedLanes,m=t.pingedLanes;t=t.warmLanes;var T=r&134217727;return T!==0?(r=T&~c,r!==0?l=Hi(r):(m&=T,m!==0?l=Hi(m):a||(a=T&~t,a!==0&&(l=Hi(a))))):(T=r&~c,T!==0?l=Hi(T):m!==0?l=Hi(m):a||(a=r&~t,a!==0&&(l=Hi(a)))),l===0?0:n!==0&&n!==l&&(n&c)===0&&(c=l&-l,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:l}function Da(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Mo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Cn(a),l=1<<r;n|=t[r],a&=~l}return n}function tf(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ll(){var t=ia;return ia<<=1,(ia&62914560)===0&&(ia=4194304),t}function Eo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function C(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Z(t,n,a,r,l,c){var m=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var T=t.entanglements,L=t.expirationTimes,j=t.hiddenUpdates;for(a=m&~a;0<a;){var at=31-Cn(a),pt=1<<at;T[at]=0,L[at]=-1;var k=j[at];if(k!==null)for(j[at]=null,at=0;at<k.length;at++){var tt=k[at];tt!==null&&(tt.lane&=-536870913)}a&=~pt}r!==0&&lt(t,r,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(m&~n))}function lt(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Cn(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function ct(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Cn(a),l=1<<r;l&n|t[r]&n&&(t[r]|=n),a&=~l}}function K(t,n){var a=n&-n;return a=(a&42)!==0?1:At(a),(a&(t.suspendedLanes|n))!==0?0:a}function At(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Bt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Wt(){var t=wt.p;return t!==0?t:(t=window.event,t===void 0?32:Tv(t.type))}function Zt(t,n){var a=wt.p;try{return wt.p=t,n()}finally{wt.p=a}}var te=Math.random().toString(36).slice(2),Qt="__reactFiber$"+te,Ft="__reactProps$"+te,ge="__reactContainer$"+te,Oe="__reactEvents$"+te,Ve="__reactListeners$"+te,wn="__reactHandles$"+te,we="__reactResources$"+te,jt="__reactMarker$"+te,kn="__reactLoad$"+te;function Ae(t){delete t[Qt],delete t[Ft],delete t[Ve],delete t[wn]}function cn(t){var n;if(n=t[Qt])return n;for(var a=t.parentNode;a;){if(n=a[ge]||a[Qt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=av(t);t!==null;){if(a=t[Qt])return a;t=av(t)}return n}t=a,a=t.parentNode}return null}function ti(t){if(t=t[Qt]||t[ge]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function fn(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function gi(t){var n=t[we];return n||(n=t[we]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function ce(t){t[jt]=!0}function ei(t){t[kn]=void 0}var Ua=new Set,On={};function Dn(t,n){Pn(t,n),Pn(t+"Capture",n)}function Pn(t,n){for(On[t]=n,t=0;t<n.length;t++)Ua.add(n[t])}var Ol=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Tm={},bm={};function Jx(t){return kt.call(bm,t)?!0:kt.call(Tm,t)?!1:Ol.test(t)?bm[t]=!0:(Tm[t]=!0,!1)}var Ue=!1;function Am(){var t=Ue;return Ue=!1,t}function Pl(t,n,a){if(Jx(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function zl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function sa(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function ni(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Rm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function $x(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,c=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(m){a=""+m,c.call(this,m)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(m){a=""+m},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function ef(t){if(!t._valueTracker){var n=Rm(t)?"checked":"value";t._valueTracker=$x(t,n,""+t[n])}}function Cm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=Rm(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var tS=/[\n"\\]/g;function _i(t){return t.replace(tS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function nf(t,n,a,r,l,c,m,T){t.name="",m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"?t.type=m:t.removeAttribute("type"),n!=null?m==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ni(n)):t.value!==""+ni(n)&&(t.value=""+ni(n)):m!=="submit"&&m!=="reset"||t.removeAttribute("value"),n!=null?m==="number"&&t.value==n?af(t,ni(t.value)):af(t,ni(n)):a!=null?af(t,ni(a)):r!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?t.name=""+ni(T):t.removeAttribute("name")}function wm(t,n,a,r,l,c,m,T){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){ef(t);return}a=a!=null?""+ni(a):"",n=n!=null?""+ni(n):a,T||n===t.value||(t.value=n),t.defaultValue=n}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=T?t.checked:!!r,t.defaultChecked=!!r,m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(t.name=m),ef(t)}function af(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function er(t,n,a,r){if(t=t.options,n){n={};for(var l=0;l<a.length;l++)n["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=n.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&r&&(t[a].defaultSelected=!0)}else{for(a=""+ni(a),n=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function Dm(t,n,a){if(n!=null&&(n=""+ni(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ni(a):""}function Um(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Gt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ni(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),ef(t)}function nr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var eS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Nm(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||eS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Lm(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Ue=!0);for(var l in n)r=n[l],n.hasOwnProperty(l)&&a[l]!==r&&(Nm(t,l,r),Ue=!0)}else for(var c in n)n.hasOwnProperty(c)&&Nm(t,c,n[c])}function sf(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var nS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),iS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Il(t){return iS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Gi(){}var rf=null;function of(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ir=null,ar=null;function Om(t){var n=ti(t);if(n&&(t=n.stateNode)){var a=t[Ft]||null;t:switch(t=n.stateNode,n.type){case"input":if(nf(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+_i(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var l=r[Ft]||null;if(!l)throw Error(s(90));nf(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&Cm(r)}break t;case"textarea":Dm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&er(t,!!a.multiple,n,!1)}}}var lf=!1;function Pm(t,n,a){if(lf)return t(n,a);lf=!0;try{var r=t(n);return r}finally{if(lf=!1,(ir!==null||ar!==null)&&(Iu(),ir&&(n=ir,t=ar,ar=ir=null,Om(n),t)))for(n=0;n<t.length;n++)Om(t[n])}}function To(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Ft]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ra=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),uf=!1;if(ra)try{var bo={};Object.defineProperty(bo,"passive",{get:function(){uf=!0}}),window.addEventListener("test",bo,bo),window.removeEventListener("test",bo,bo)}catch{uf=!1}var Na=null,cf=null,Bl=null;function zm(){if(Bl)return Bl;var t,n=cf,a=n.length,r,l="value"in Na?Na.value:Na.textContent,c=l.length;for(t=0;t<a&&n[t]===l[t];t++);var m=a-t;for(r=1;r<=m&&n[a-r]===l[c-r];r++);return Bl=l.slice(t,1<r?1-r:void 0)}function Fl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Hl(){return!0}function Im(){return!1}function zn(t){function n(a,r,l,c,m){this._reactName=a,this._targetInst=l,this.type=r,this.nativeEvent=c,this.target=m,this.currentTarget=null;for(var T in t)t.hasOwnProperty(T)&&(a=t[T],this[T]=a?a(c):c[T]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Hl:Im,this.isPropagationStopped=Im,this}return P(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Hl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Hl)},persist:function(){},isPersistent:Hl}),n}var La={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Gl=zn(La),Ao=P({},La,{view:0,detail:0}),aS=zn(Ao),ff,hf,Ro,Vl=P({},Ao,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:pf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ro&&(Ro&&t.type==="mousemove"?(ff=t.screenX-Ro.screenX,hf=t.screenY-Ro.screenY):hf=ff=0,Ro=t),ff)},movementY:function(t){return"movementY"in t?t.movementY:hf}}),Bm=zn(Vl),sS=P({},Vl,{dataTransfer:0}),rS=zn(sS),oS=P({},Ao,{relatedTarget:0}),df=zn(oS),lS=P({},La,{animationName:0,elapsedTime:0,pseudoElement:0}),uS=zn(lS),cS=P({},La,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),fS=zn(cS),hS=P({},La,{data:0}),Fm=zn(hS),dS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},pS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},mS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function gS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=mS[t])?!!n[t]:!1}function pf(){return gS}var _S=P({},Ao,{key:function(t){if(t.key){var n=dS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Fl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?pS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:pf,charCode:function(t){return t.type==="keypress"?Fl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Fl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),vS=zn(_S),yS=P({},Vl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Hm=zn(yS),xS=P({},La,{submitter:0}),SS=zn(xS),MS=P({},Ao,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:pf}),ES=zn(MS),TS=P({},La,{propertyName:0,elapsedTime:0,pseudoElement:0}),bS=zn(TS),AS=P({},Vl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),RS=zn(AS),CS=P({},La,{newState:0,oldState:0,source:0}),wS=zn(CS),DS=[9,13,27,32],mf=ra&&"CompositionEvent"in window,Co=null;ra&&"documentMode"in document&&(Co=document.documentMode);var US=ra&&"TextEvent"in window&&!Co,Gm=ra&&(!mf||Co&&8<Co&&11>=Co),Vm=" ",Xm=!1;function km(t,n){switch(t){case"keyup":return DS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ym(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var sr=!1;function NS(t,n){switch(t){case"compositionend":return Ym(n);case"keypress":return n.which!==32?null:(Xm=!0,Vm);case"textInput":return t=n.data,t===Vm&&Xm?null:t;default:return null}}function LS(t,n){if(sr)return t==="compositionend"||!mf&&km(t,n)?(t=zm(),Bl=cf=Na=null,sr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Gm&&n.locale!=="ko"?null:n.data;default:return null}}var OS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function qm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!OS[t.type]:n==="textarea"}function jm(t,n,a,r){ir?ar?ar.push(r):ar=[r]:ir=r,n=Xu(n,"onChange"),0<n.length&&(a=new Gl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var wo=null,Do=null;function PS(t){O0(t,0)}function Xl(t){var n=fn(t);if(Cm(n))return t}function Wm(t,n){if(t==="change")return n}var Zm=!1;if(ra){var gf;if(ra){var _f="oninput"in document;if(!_f){var Km=document.createElement("div");Km.setAttribute("oninput","return;"),_f=typeof Km.oninput=="function"}gf=_f}else gf=!1;Zm=gf&&(!document.documentMode||9<document.documentMode)}function Qm(){wo&&(wo.detachEvent("onpropertychange",Jm),Do=wo=null)}function Jm(t){if(t.propertyName==="value"&&Xl(Do)){var n=[];jm(n,Do,t,of(t)),Pm(PS,n)}}function zS(t,n,a){t==="focusin"?(Qm(),wo=n,Do=a,wo.attachEvent("onpropertychange",Jm)):t==="focusout"&&Qm()}function IS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Xl(Do)}function BS(t,n){if(t==="click")return Xl(n)}function FS(t,n){if(t==="input"||t==="change")return Xl(n)}function HS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ii=typeof Object.is=="function"?Object.is:HS;function Uo(t,n){if(ii(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var l=a[r];if(!kt.call(n,l)||!ii(t[l],n[l]))return!1}return!0}function vf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function $m(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function tg(t,n){var a=$m(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=$m(a)}}function eg(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?eg(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function ng(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=vf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=vf(t.document)}return n}function yf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var GS=ra&&"documentMode"in document&&11>=document.documentMode,rr=null,xf=null,No=null,Sf=!1;function ig(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Sf||rr==null||rr!==vf(r)||(r=rr,"selectionStart"in r&&yf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),No&&Uo(No,r)||(No=r,r=Xu(xf,"onSelect"),0<r.length&&(n=new Gl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=rr)))}function ys(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var or={animationend:ys("Animation","AnimationEnd"),animationiteration:ys("Animation","AnimationIteration"),animationstart:ys("Animation","AnimationStart"),transitionrun:ys("Transition","TransitionRun"),transitionstart:ys("Transition","TransitionStart"),transitioncancel:ys("Transition","TransitionCancel"),transitionend:ys("Transition","TransitionEnd")},Mf={},ag={};ra&&(ag=document.createElement("div").style,"AnimationEvent"in window||(delete or.animationend.animation,delete or.animationiteration.animation,delete or.animationstart.animation),"TransitionEvent"in window||delete or.transitionend.transition);function xs(t){if(Mf[t])return Mf[t];if(!or[t])return t;var n=or[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in ag)return Mf[t]=n[a];return t}var sg=xs("animationend"),rg=xs("animationiteration"),og=xs("animationstart"),VS=xs("transitionrun"),XS=xs("transitionstart"),kS=xs("transitioncancel"),lg=xs("transitionend"),ug=new Map,Ef="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Ef.push("scrollEnd");function Ci(t,n){ug.set(t,n),Dn(n,[t])}var YS=0;function oa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ni.identifierPrefix;var a=YS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function cg(t){if(t==null||typeof t=="string")return t;var n=null,a=Rr;if(a!==null)for(var r=0;r<a.length;r++){var l=t[a[r]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function la(t,n){return t=cg(t),n=cg(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var kl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},vi=[],lr=0,Tf=0;function Yl(){for(var t=lr,n=Tf=lr=0;n<t;){var a=vi[n];vi[n++]=null;var r=vi[n];vi[n++]=null;var l=vi[n];vi[n++]=null;var c=vi[n];if(vi[n++]=null,r!==null&&l!==null){var m=r.pending;m===null?l.next=l:(l.next=m.next,m.next=l),r.pending=l}c!==0&&fg(a,l,c)}}function ql(t,n,a,r){vi[lr++]=t,vi[lr++]=n,vi[lr++]=a,vi[lr++]=r,Tf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function bf(t,n,a,r){return ql(t,n,a,r),jl(t)}function Ss(t,n){return ql(t,null,null,n),jl(t)}function fg(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var l=!1,c=t.return;c!==null;)c.childLanes|=a,r=c.alternate,r!==null&&(r.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&n!==null&&(l=31-Cn(a),t=c.hiddenUpdates,r=t[l],r===null?t[l]=[n]:r.push(n),n.lane=a|536870912),c):null}function jl(t){if(50<tl)throw tl=0,zu=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var ur={};function qS(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Yn(t,n,a,r){return new qS(t,n,a,r)}function Af(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ua(t,n){var a=t.alternate;return a===null?(a=Yn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function hg(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Wl(t,n,a,r,l,c){var m=0;if(r=t,typeof r=="function")Af(r)&&(m=1);else if(typeof r=="string")m=xE(t,a,pe.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Vt:return t=Yn(31,a,n,l),t.elementType=Vt,t.lanes=c,t;case I:return Ms(a.children,l,c,n);case ot:m=8,l|=24;break;case st:return t=Yn(12,a,n,l|2),t.elementType=st,t.lanes=c,t;case rt:return t=Yn(13,a,n,l),t.elementType=rt,t.lanes=c,t;case Q:return t=Yn(19,a,n,l),t.elementType=Q,t.lanes=c,t;case ae:case w:return t=l|32,t=Yn(30,a,n,t),t.elementType=w,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ht:m=10;break t;case mt:m=9;break t;case X:m=11;break t;case xt:m=14;break t;case St:m=16,r=null;break t}m=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Yn(m,a,n,l),n.elementType=t,n.type=r,n.lanes=c,n}function Ms(t,n,a,r){return t=Yn(7,t,r,n),t.lanes=a,t}function Rf(t,n,a){return t=Yn(6,t,null,n),t.lanes=a,t}function dg(t){var n=Yn(18,null,null,0);return n.stateNode=t,n}function Cf(t,n,a){return n=Yn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var pg=new WeakMap;function yi(t,n){if(typeof t=="object"&&t!==null){var a=pg.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Xt(n)},pg.set(t,n),n)}return{value:t,source:n,stack:Xt(n)}}var cr=[],fr=0,Zl=null,Lo=0,xi=[],Si=0,Oa=null,Vi=1,Xi="";function ca(t,n){cr[fr++]=Lo,cr[fr++]=Zl,Zl=t,Lo=n}function mg(t,n,a){xi[Si++]=Vi,xi[Si++]=Xi,xi[Si++]=Oa,Oa=t;var r=Vi;t=Xi;var l=32-Cn(r)-1;r&=~(1<<l),a+=1;var c=32-Cn(n)+l;if(30<c){var m=l-l%5;c=(r&(1<<m)-1).toString(32),r>>=m,l-=m,Vi=1<<32-Cn(n)+l|a<<l|r,Xi=c+t}else Vi=1<<c|a<<l|r,Xi=t}function Kl(t){t.return!==null&&(ca(t,1),mg(t,1,0))}function wf(t){for(;t===Zl;)Zl=cr[--fr],cr[fr]=null,Lo=cr[--fr],cr[fr]=null;for(;t===Oa;)Oa=xi[--Si],xi[Si]=null,Xi=xi[--Si],xi[Si]=null,Vi=xi[--Si],xi[Si]=null}function gg(t,n){xi[Si++]=Vi,xi[Si++]=Xi,xi[Si++]=Oa,Vi=n.id,Xi=n.overflow,Oa=t}var vn=null,ke=null,_e=!1,Pa=null,Mi=!1,Df=Error(s(519));function za(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Oo(yi(n,t)),Df}function _g(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Qt]=t,n[Ft]=r,a){case"dialog":Se("cancel",n),Se("close",n);break;case"iframe":case"object":case"embed":Se("load",n);break;case"video":case"audio":for(a=0;a<nl.length;a++)Se(nl[a],n);break;case"source":Se("error",n);break;case"img":case"image":case"link":Se("error",n),Se("load",n);break;case"details":Se("toggle",n);break;case"input":Se("invalid",n),wm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Se("invalid",n);break;case"textarea":Se("invalid",n),Um(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||B0(n.textContent,a)?(r.popover!=null&&(Se("beforetoggle",n),Se("toggle",n)),r.onScroll!=null&&Se("scroll",n),r.onScrollEnd!=null&&Se("scrollend",n),r.onClick!=null&&(n.onclick=Gi),n=!0):n=!1,n||za(t,!0)}function Ql(t){for(vn=t.return;vn;)switch(vn.tag){case 5:case 31:case 13:Mi=!1;return;case 27:case 3:Mi=!0;return;default:vn=vn.return}}function hr(t){if(t!==vn)return!1;if(!_e)return Ql(t),_e=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||rd(t.type,t.memoizedProps)),a=!a),a&&ke&&za(t),Ql(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));ke=iv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));ke=iv(t)}else n===27?(n=ke,Ja(t.type)?(t=md,md=null,ke=t):ke=n):ke=vn?Ti(t.stateNode.nextSibling):null;return!0}function Es(){ke=vn=null,_e=!1}function Uf(){var t=Pa;return t!==null&&(Wn===null?Wn=t:Wn.push.apply(Wn,t),Pa=null),t}function Oo(t){Pa===null?Pa=[t]:Pa.push(t)}var Nf=oe(null),Ts=null,fa=null;function Ia(t,n,a){Lt(Nf,n._currentValue),n._currentValue=a}function ha(t){t._currentValue=Nf.current,$t(Nf)}function Jl(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function Lf(t,n,a,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var m=l.child;c=c.firstContext;t:for(;c!==null;){var T=c;c=l;for(var L=0;L<n.length;L++)if(T.context===n[L]){c.lanes|=a,T=c.alternate,T!==null&&(T.lanes|=a),Jl(c.return,a,t),r||(m=null);break t}c=T.next}}else if(l.tag===18){if(m=l.return,m===null)throw Error(s(341));m.lanes|=a,c=m.alternate,c!==null&&(c.lanes|=a),Jl(m,a,t),m=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,m=l.alternate,m!==null&&(m.lanes|=a),Jl(l.return,a,t),m=l.child,m=m!==null?m.sibling:null):m=l.child;if(m!==null)m.return=l;else for(m=l;m!==null;){if(m===t){m=null;break}if(l=m.sibling,l!==null){l.return=m.return,m=l;break}m=m.return}l=m}}function bs(t,n,a,r){t=null;for(var l=n,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var m=l.alternate;if(m===null)throw Error(s(387));if(m=m.memoizedProps,m!==null){var T=l.type;ii(l.pendingProps.value,m.value)||(t!==null?t.push(T):t=[T])}}else if(l===R.current){if(m=l.alternate,m===null)throw Error(s(387));m.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Ir):t=[Ir])}l=l.return}return t!==null&&Lf(n,t,a,r),n.flags|=262144,t!==null}function $l(t){for(t=t.firstContext;t!==null;){if(!ii(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function As(t){Ts=t,fa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Mn(t){return vg(Ts,t)}function tu(t,n){return Ts===null&&As(t),vg(t,n)}function vg(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},fa===null){if(t===null)throw Error(s(308));fa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else fa=fa.next=n;return a}var jS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},WS=o.unstable_scheduleCallback,ZS=o.unstable_NormalPriority,an={$$typeof:ht,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Of(){return{controller:new jS,data:new Map,refCount:0}}function Po(t){t.refCount--,t.refCount===0&&WS(ZS,function(){t.controller.abort()})}function yg(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var zo=null;function KS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Io=null,Pf=0,Rs=0,dr=null;function QS(t,n){if(Io===null){var a=Io=[];Pf=0,Rs=Qh(),dr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Pf++,n.then(xg,xg),n}function xg(){if(--Pf===0&&(zo=null,Io!==null)){dr!==null&&(dr.status="fulfilled");var t=Io;Io=null,Rs=0,dr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function JS(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var l=0;l<a.length;l++)(0,a[l])(n)},function(l){for(r.status="rejected",r.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),r}var Sg=Rt.S;Rt.S=function(t,n){if(d0=G(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&QS(t,n),zo!==null)for(var a=Ur;a!==null;)yg(a,zo),a=a.next;if(a=t.types,a!==null){for(var r=Ur;r!==null;)yg(r,a),r=r.next;if(Rs!==0){r=zo,r===null&&(r=zo=[]);for(var l=0;l<a.length;l++){var c=a[l];r.indexOf(c)===-1&&r.push(c)}}}Sg!==null&&Sg(t,n)};var Cs=oe(null);function zf(){var t=Cs.current;return t!==null?t:Xe.pooledCache}function eu(t,n){n===null?Lt(Cs,Cs.current):Lt(Cs,n.pool)}function Mg(){var t=zf();return t===null?null:{parent:an._currentValue,pool:t}}var pr=Error(s(460)),If=Error(s(474)),nu=Error(s(542)),iu={then:function(){}};function Eg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Tg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Gi,Gi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Ag(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Gi,Gi);else{if(t=Xe,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=r}},function(r){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Ag(t),t}throw Ds=n,pr}}function ws(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ds=a,pr):a}}var Ds=null;function bg(){if(Ds===null)throw Error(s(459));var t=Ds;return Ds=null,t}function Ag(t){if(t===pr||t===nu)throw Error(s(483))}var mr=null,Bo=0;function au(t){var n=Bo;return Bo+=1,mr===null&&(mr=[]),Tg(mr,t,n)}function Ba(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function su(t,n){throw n.$$typeof===H?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Rg(t){function n(q,B){if(t){var $=q.deletions;$===null?(q.deletions=[B],q.flags|=16):$.push(B)}}function a(q,B){if(!t)return null;for(;B!==null;)n(q,B),B=B.sibling;return null}function r(q){for(var B=new Map;q!==null;)q.key===null?B.set(q.index,q):B.set(q.key,q),q=q.sibling;return B}function l(q,B){return q=ua(q,B),q.index=0,q.sibling=null,q}function c(q,B,$){return q.index=$,t?($=q.alternate,$!==null?($=$.index,$<B?(q.flags|=2,B):$):(q.flags|=134217730,B)):(q.flags|=1048576,B)}function m(q){return t&&q.alternate===null&&(q.flags|=134217730),q}function T(q,B,$,dt){return B===null||B.tag!==6?(B=Rf($,q.mode,dt),B.return=q,B):(B=l(B,$),B.return=q,B)}function L(q,B,$,dt){var Yt=$.type;return Yt===I?(q=at(q,B,$.props.children,dt,$.key),Ba(q,$),q):B!==null&&(B.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===St&&ws(Yt)===B.type)?(B=l(B,$.props),Ba(B,$),B.return=q,B):(B=Wl($.type,$.key,$.props,null,q.mode,dt),Ba(B,$),B.return=q,B)}function j(q,B,$,dt){return B===null||B.tag!==4||B.stateNode.containerInfo!==$.containerInfo||B.stateNode.implementation!==$.implementation?(B=Cf($,q.mode,dt),B.return=q,B):(B=l(B,$.children||[]),B.return=q,B)}function at(q,B,$,dt,Yt){return B===null||B.tag!==7?(B=Ms($,q.mode,dt,Yt),B.return=q,B):(B=l(B,$),B.return=q,B)}function pt(q,B,$){if(typeof B=="string"&&B!==""||typeof B=="number"||typeof B=="bigint")return B=Rf(""+B,q.mode,$),B.return=q,B;if(typeof B=="object"&&B!==null){switch(B.$$typeof){case D:return $=Wl(B.type,B.key,B.props,null,q.mode,$),Ba($,B),$.return=q,$;case A:return B=Cf(B,q.mode,$),B.return=q,B;case St:return B=ws(B),pt(q,B,$)}if(Gt(B)||ft(B))return B=Ms(B,q.mode,$,null),B.return=q,B;if(typeof B.then=="function")return pt(q,au(B),$);if(B.$$typeof===ht)return pt(q,tu(q,B),$);su(q,B)}return null}function k(q,B,$,dt){var Yt=B!==null?B.key:null;if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return Yt!==null?null:T(q,B,""+$,dt);if(typeof $=="object"&&$!==null){switch($.$$typeof){case D:return $.key===Yt?L(q,B,$,dt):null;case A:return $.key===Yt?j(q,B,$,dt):null;case St:return $=ws($),k(q,B,$,dt)}if(Gt($)||ft($))return Yt!==null?null:at(q,B,$,dt,null);if(typeof $.then=="function")return k(q,B,au($),dt);if($.$$typeof===ht)return k(q,B,tu(q,$),dt);su(q,$)}return null}function tt(q,B,$,dt,Yt){if(typeof dt=="string"&&dt!==""||typeof dt=="number"||typeof dt=="bigint")return q=q.get($)||null,T(B,q,""+dt,Yt);if(typeof dt=="object"&&dt!==null){switch(dt.$$typeof){case D:return q=q.get(dt.key===null?$:dt.key)||null,L(B,q,dt,Yt);case A:return q=q.get(dt.key===null?$:dt.key)||null,j(B,q,dt,Yt);case St:return dt=ws(dt),tt(q,B,$,dt,Yt)}if(Gt(dt)||ft(dt))return q=q.get($)||null,at(B,q,dt,Yt,null);if(typeof dt.then=="function")return tt(q,B,$,au(dt),Yt);if(dt.$$typeof===ht)return tt(q,B,$,tu(B,dt),Yt);su(B,dt)}return null}function Ut(q,B,$,dt){for(var Yt=null,Ee=null,Jt=B,re=B=0,on=null;Jt!==null&&re<$.length;re++){Jt.index>re?(on=Jt,Jt=null):on=Jt.sibling;var Ce=k(q,Jt,$[re],dt);if(Ce===null){Jt===null&&(Jt=on);break}t&&Jt&&Ce.alternate===null&&n(q,Jt),B=c(Ce,B,re),Ee===null?Yt=Ce:Ee.sibling=Ce,Ee=Ce,Jt=on}if(re===$.length)return a(q,Jt),_e&&ca(q,re),Yt;if(Jt===null){for(;re<$.length;re++)Jt=pt(q,$[re],dt),Jt!==null&&(B=c(Jt,B,re),Ee===null?Yt=Jt:Ee.sibling=Jt,Ee=Jt);return _e&&ca(q,re),Yt}for(Jt=r(Jt);re<$.length;re++)on=tt(Jt,q,re,$[re],dt),on!==null&&(t&&(Ce=on.alternate,Ce!==null&&Jt.delete(Ce.key===null?re:Ce.key)),B=c(on,B,re),Ee===null?Yt=on:Ee.sibling=on,Ee=on);return t&&Jt.forEach(function(is){return n(q,is)}),_e&&ca(q,re),Yt}function qt(q,B,$,dt){if($==null)throw Error(s(151));for(var Yt=null,Ee=null,Jt=B,re=B=0,on=null,Ce=$.next();Jt!==null&&!Ce.done;re++,Ce=$.next()){Jt.index>re?(on=Jt,Jt=null):on=Jt.sibling;var is=k(q,Jt,Ce.value,dt);if(is===null){Jt===null&&(Jt=on);break}t&&Jt&&is.alternate===null&&n(q,Jt),B=c(is,B,re),Ee===null?Yt=is:Ee.sibling=is,Ee=is,Jt=on}if(Ce.done)return a(q,Jt),_e&&ca(q,re),Yt;if(Jt===null){for(;!Ce.done;re++,Ce=$.next())Ce=pt(q,Ce.value,dt),Ce!==null&&(B=c(Ce,B,re),Ee===null?Yt=Ce:Ee.sibling=Ce,Ee=Ce);return _e&&ca(q,re),Yt}for(Jt=r(Jt);!Ce.done;re++,Ce=$.next())Ce=tt(Jt,q,re,Ce.value,dt),Ce!==null&&(t&&(on=Ce.alternate,on!==null&&Jt.delete(on.key===null?re:on.key)),B=c(Ce,B,re),Ee===null?Yt=Ce:Ee.sibling=Ce,Ee=Ce);return t&&Jt.forEach(function(NE){return n(q,NE)}),_e&&ca(q,re),Yt}function he(q,B,$,dt){if(typeof $=="object"&&$!==null&&$.type===I&&$.key===null&&$.props.ref===void 0&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case D:t:{for(var Yt=$.key;B!==null;){if(B.key===Yt){if(Yt=$.type,Yt===I){if(B.tag===7){a(q,B.sibling),dt=l(B,$.props.children),Ba(dt,$),dt.return=q,q=dt;break t}}else if(B.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===St&&ws(Yt)===B.type){a(q,B.sibling),dt=l(B,$.props),Ba(dt,$),dt.return=q,q=dt;break t}a(q,B);break}else n(q,B);B=B.sibling}$.type===I?(dt=Ms($.props.children,q.mode,dt,$.key),Ba(dt,$),dt.return=q,q=dt):(dt=Wl($.type,$.key,$.props,null,q.mode,dt),Ba(dt,$),dt.return=q,q=dt)}return m(q);case A:t:{for(Yt=$.key;B!==null;){if(B.key===Yt)if(B.tag===4&&B.stateNode.containerInfo===$.containerInfo&&B.stateNode.implementation===$.implementation){a(q,B.sibling),dt=l(B,$.children||[]),dt.return=q,q=dt;break t}else{a(q,B);break}else n(q,B);B=B.sibling}dt=Cf($,q.mode,dt),dt.return=q,q=dt}return m(q);case St:return $=ws($),he(q,B,$,dt)}if(Gt($))return Ut(q,B,$,dt);if(ft($)){if(Yt=ft($),typeof Yt!="function")throw Error(s(150));return $=Yt.call($),qt(q,B,$,dt)}if(typeof $.then=="function")return he(q,B,au($),dt);if($.$$typeof===ht)return he(q,B,tu(q,$),dt);su(q,$)}return typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint"?($=""+$,B!==null&&B.tag===6?(a(q,B.sibling),dt=l(B,$),dt.return=q,q=dt):(a(q,B),dt=Rf($,q.mode,dt),dt.return=q,q=dt),m(q)):a(q,B)}return function(q,B,$,dt){try{Bo=0;var Yt=he(q,B,$,dt);return mr=null,Yt}catch(Jt){if(Jt===pr||Jt===nu)throw Jt;var Ee=Yn(29,Jt,null,q.mode);return Ee.lanes=dt,Ee.return=q,Ee}finally{}}}var Us=Rg(!0),Cg=Rg(!1),Fa=!1;function Bf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ff(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ha(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ga(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ne&2)!==0){var l=r.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),r.pending=n,n=jl(t),fg(t,null,a),n}return ql(t,r,n,a),jl(t)}function Fo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,ct(t,a)}}function Hf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var l=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var m={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?l=c=m:c=c.next=m,a=a.next}while(a!==null);c===null?l=c=n:c=c.next=n}else l=c=n;a={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Gf=!1;function Ho(){if(Gf){var t=dr;if(t!==null)throw t}}function Go(t,n,a,r){Gf=!1;var l=t.updateQueue;Fa=!1;var c=l.firstBaseUpdate,m=l.lastBaseUpdate,T=l.shared.pending;if(T!==null){l.shared.pending=null;var L=T,j=L.next;L.next=null,m===null?c=j:m.next=j,m=L;var at=t.alternate;at!==null&&(at=at.updateQueue,T=at.lastBaseUpdate,T!==m&&(T===null?at.firstBaseUpdate=j:T.next=j,at.lastBaseUpdate=L))}if(c!==null){var pt=l.baseState;m=0,at=j=L=null,T=c;do{var k=T.lane&-536870913,tt=k!==T.lane;if(tt?(Me&k)===k:(r&k)===k){k!==0&&k===Rs&&(Gf=!0),at!==null&&(at=at.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});t:{var Ut=t,qt=T;k=n;var he=a;switch(qt.tag){case 1:if(Ut=qt.payload,typeof Ut=="function"){pt=Ut.call(he,pt,k);break t}pt=Ut;break t;case 3:Ut.flags=Ut.flags&-65537|128;case 0:if(Ut=qt.payload,k=typeof Ut=="function"?Ut.call(he,pt,k):Ut,k==null)break t;pt=P({},pt,k);break t;case 2:Fa=!0}}k=T.callback,k!==null&&(t.flags|=64,tt&&(t.flags|=8192),tt=l.callbacks,tt===null?l.callbacks=[k]:tt.push(k))}else tt={lane:k,tag:T.tag,payload:T.payload,callback:T.callback,next:null},at===null?(j=at=tt,L=pt):at=at.next=tt,m|=k;if(T=T.next,T===null){if(T=l.shared.pending,T===null)break;tt=T,T=tt.next,tt.next=null,l.lastBaseUpdate=tt,l.shared.pending=null}}while(!0);at===null&&(L=pt),l.baseState=L,l.firstBaseUpdate=j,l.lastBaseUpdate=at,c===null&&(l.shared.lanes=0),Wa|=m,t.lanes=m,t.memoizedState=pt}}function wg(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function Dg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)wg(a[t],n)}var Va=oe(null),ru=oe(0);function Ug(t,n){t=_a,Lt(ru,t),Lt(Va,n),_a=t|n.baseLanes}function Vf(){Lt(ru,_a),Lt(Va,Va.current)}function Xf(){_a=ru.current,$t(Va),$t(ru)}var En=oe(null),Un=null;function Xa(t){var n=t.alternate;Lt(Tn,Tn.current&1),Lt(En,t),Un===null&&(n===null||Va.current!==null||n.memoizedState!==null)&&(Un=t)}function kf(t){Lt(Tn,Tn.current),Lt(En,t),Un===null&&(Un=t)}function Ng(t){t.tag===22?(Lt(Tn,Tn.current),Lt(En,t),Un===null&&(Un=t)):ka()}function ka(){Lt(Tn,Tn.current),Lt(En,En.current)}function ai(t){$t(En),Un===t&&(Un=null),$t(Tn)}var Tn=oe(0);function Vo(t,n){Lt(En,En.current),Lt(Tn,n)}function Yf(t){$t(Tn),$t(En),Un===t&&(Un=null)}function ou(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||dd(a)||pd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var da=0,fe=null,Be=null,sn=null,lu=!1,gr=!1,Ns=!1,uu=0,Xo=0,_r=null,$S=0;function Je(){throw Error(s(321))}function qf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ii(t[a],n[a]))return!1;return!0}function jf(t,n,a,r,l,c){return da=c,fe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Rt.H=t===null||t.memoizedState===null?m_:g_,Ns=!1,c=a(r,l),Ns=!1,gr&&(c=Og(n,a,r,l)),Lg(t),c}function Lg(t){Rt.H=gu;var n=Be!==null&&Be.next!==null;if(da=0,sn=Be=fe=null,lu=!1,Xo=0,_r=null,n)throw Error(s(300));t===null||rn||(t=t.dependencies,t!==null&&$l(t)&&(rn=!0))}function Og(t,n,a,r){fe=t;var l=0;do{if(gr&&(_r=null),Xo=0,gr=!1,25<=l)throw Error(s(301));if(l+=1,sn=Be=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Rt.H=oM,c=n(a,r)}while(gr);return c}function tM(){var t=Rt.H,n=t.useState()[0];return n=typeof n.then=="function"?ko(n):n,t=t.useState()[0],(Be!==null?Be.memoizedState:null)!==t&&(fe.flags|=1024),n}function Wf(){var t=uu!==0;return uu=0,t}function Zf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Kf(t){if(lu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}lu=!1}da=0,sn=Be=fe=null,gr=!1,Xo=uu=0,_r=null}function In(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?fe.memoizedState=sn=t:sn=sn.next=t,sn}function nn(){if(Be===null){var t=fe.alternate;t=t!==null?t.memoizedState:null}else t=Be.next;var n=sn===null?fe.memoizedState:sn.next;if(n!==null)sn=n,Be=t;else{if(t===null)throw fe.alternate===null?Error(s(467)):Error(s(310));Be=t,t={memoizedState:Be.memoizedState,baseState:Be.baseState,baseQueue:Be.baseQueue,queue:Be.queue,next:null},sn===null?fe.memoizedState=sn=t:sn=sn.next=t}return sn}function cu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ko(t){var n=Xo;return Xo+=1,_r===null&&(_r=[]),t=Tg(_r,t,n),n=fe,(sn===null?n.memoizedState:sn.next)===null&&(n=n.alternate,Rt.H=n===null||n.memoizedState===null?m_:g_),t}function fu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return ko(t);if(t.$$typeof===Y)return;if(t.$$typeof===ht)return Mn(t)}throw Error(s(438,String(t)))}function Qf(t){var n=null,a=fe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=fe.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=cu(),fe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=ve;return n.index++,a}function pa(t,n){return typeof n=="function"?n(t):n}function hu(t){var n=nn();return Jf(n,Be,t)}function Jf(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var l=t.baseQueue,c=r.pending;if(c!==null){if(l!==null){var m=l.next;l.next=c.next,c.next=m}n.baseQueue=l=c,r.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{n=l.next;var T=m=null,L=null,j=n,at=!1;do{var pt=j.lane&-536870913;if(pt!==j.lane?(Me&pt)===pt:(da&pt)===pt){var k=j.revertLane;if(k===0)L!==null&&(L=L.next={lane:0,revertLane:0,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null}),pt===Rs&&(at=!0);else if((da&k)===k){j=j.next,k===Rs&&(at=!0);continue}else pt={lane:0,revertLane:j.revertLane,gesture:null,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},L===null?(T=L=pt,m=c):L=L.next=pt,fe.lanes|=k,Wa|=k;pt=j.action,Ns&&a(c,pt),c=j.hasEagerState?j.eagerState:a(c,pt)}else k={lane:pt,revertLane:j.revertLane,gesture:j.gesture,action:j.action,hasEagerState:j.hasEagerState,eagerState:j.eagerState,next:null},L===null?(T=L=k,m=c):L=L.next=k,fe.lanes|=pt,Wa|=pt;j=j.next}while(j!==null&&j!==n);if(L===null?m=c:L.next=T,!ii(c,t.memoizedState)&&(rn=!0,at&&(a=dr,a!==null)))throw a;t.memoizedState=c,t.baseState=m,t.baseQueue=L,r.lastRenderedState=c}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function $f(t){var n=nn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,l=a.pending,c=n.memoizedState;if(l!==null){a.pending=null;var m=l=l.next;do c=t(c,m.action),m=m.next;while(m!==l);ii(c,n.memoizedState)||(rn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,r]}function Pg(t,n,a){var r=fe,l=nn(),c=_e;if(c){if(a===void 0)throw Error(s(407));a=a()}else a=n();var m=!ii((Be||l).memoizedState,a);if(m&&(l.memoizedState=a,rn=!0),l=l.queue,nh(Bg.bind(null,r,l,t),[t]),t=l.getSnapshot!==n||m||sn!==null&&(sn.memoizedState.tag&1)!==0,vr(t?9:8,{destroy:void 0},Ig.bind(null,r,l,a,n),null),t){if(r.flags|=2048,Xe===null)throw Error(s(349));c||(da&127)!==0||zg(r,n,a)}return a}function zg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=fe.updateQueue,n===null?(n=cu(),fe.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Ig(t,n,a,r){n.value=a,n.getSnapshot=r,Fg(n)&&Hg(t)}function Bg(t,n,a){return a(function(){Fg(n)&&Hg(t)})}function Fg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ii(t,a)}catch{return!0}}function Hg(t){var n=Ss(t,2);n!==null&&Zn(n,t,2)}function th(t){var n=In();if(typeof t=="function"){var a=t;if(t=a(),Ns){_n(!0);try{a()}finally{_n(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:t},n}function Gg(t,n,a,r){return t.baseState=a,Jf(t,Be,typeof r=="function"?r:pa)}function eM(t,n,a,r,l){if(mu(t))throw Error(s(485));if(t=n.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(m){c.listeners.push(m)}};Rt.T!==null?a(!0):c.isTransition=!1,r(c),a=n.pending,a===null?(c.next=n.pending=c,Vg(n,c)):(c.next=a.next,n.pending=a.next=c)}}function Vg(t,n){var a=n.action,r=n.payload,l=t.state;if(n.isTransition){var c=Rt.T,m={};m.types=c!==null?c.types:null,Rt.T=m;try{var T=a(l,r),L=Rt.S;L!==null&&L(m,T),Xg(t,n,T)}catch(j){eh(t,n,j)}finally{c!==null&&m.types!==null&&(c.types=m.types),Rt.T=c}}else try{c=a(l,r),Xg(t,n,c)}catch(j){eh(t,n,j)}}function Xg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){kg(t,n,r)},function(r){return eh(t,n,r)}):kg(t,n,a)}function kg(t,n,a){n.status="fulfilled",n.value=a,Yg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Vg(t,a)))}function eh(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,Yg(n),n=n.next;while(n!==r)}t.action=null}function Yg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function qg(t,n){return n}function jg(t,n){if(_e){var a=Xe.formState;if(a!==null){t:{var r=fe;if(_e){if(ke){e:{for(var l=ke,c=Mi;l.nodeType!==8;){if(!c){l=null;break e}if(l=Ti(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){ke=Ti(l.nextSibling),r=l.data==="F!";break t}}za(r)}r=!1}r&&(n=a[0])}}return a=In(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:qg,lastRenderedState:n},a.queue=r,a=h_.bind(null,fe,r),r.dispatch=a,r=th(!1),c=oh.bind(null,fe,!1,r.queue),r=In(),l={state:n,dispatch:null,action:t,pending:null},r.queue=l,a=eM.bind(null,fe,l,c,a),l.dispatch=a,r.memoizedState=t,[n,a,!1]}function Wg(t){var n=nn();return Zg(n,Be,t)}function Zg(t,n,a){if(n=Jf(t,n,qg)[0],t=hu(pa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=ko(n)}catch(m){throw m===pr?nu:m}else r=n;n=nn();var l=n.queue,c=l.dispatch;return a!==n.memoizedState&&(fe.flags|=2048,vr(9,{destroy:void 0},nM.bind(null,l,a),null)),[r,c,t]}function nM(t,n){t.action=n}function Kg(t){var n=nn(),a=Be;if(a!==null)return Zg(n,a,t);nn(),n=n.memoizedState,a=nn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function vr(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=fe.updateQueue,n===null&&(n=cu(),fe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function Qg(){return nn().memoizedState}function du(t,n,a,r){var l=In();fe.flags|=t,l.memoizedState=vr(1|n,{destroy:void 0},a,r===void 0?null:r)}function pu(t,n,a,r){var l=nn();r=r===void 0?null:r;var c=l.memoizedState.inst;Be!==null&&r!==null&&qf(r,Be.memoizedState.deps)?l.memoizedState=vr(n,c,a,r):(fe.flags|=t,l.memoizedState=vr(1|n,c,a,r))}function Jg(t,n){du(8390656,8,t,n)}function nh(t,n){pu(2048,8,t,n)}function iM(t){fe.flags|=4;var n=fe.updateQueue;if(n===null)n=cu(),fe.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function $g(t){var n=nn().memoizedState;return iM({ref:n,nextImpl:t}),function(){if((Ne&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function t_(t,n){return pu(4,2,t,n)}function e_(t,n){return pu(4,4,t,n)}function n_(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function i_(t,n,a){a=a!=null?a.concat([t]):null,pu(4,4,n_.bind(null,n,t),a)}function ih(){}function a_(t,n){var a=nn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&qf(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function s_(t,n){var a=nn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&qf(n,r[1]))return r[0];if(r=t(),Ns){_n(!0);try{t()}finally{_n(!1)}}return a.memoizedState=[r,n],r}function ah(t,n,a){return a===void 0||(da&1073741824)!==0&&(Me&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=m0(),fe.lanes|=t,Wa|=t,a)}function r_(t,n,a,r){return ii(a,n)?a:Va.current!==null?(t=ah(t,a,r),ii(t,n)||(rn=!0),t):(da&106)===0||(da&1073741824)!==0&&(Me&261930)===0?(rn=!0,t.memoizedState=a):(t=m0(),fe.lanes|=t,Wa|=t,n)}function o_(t,n,a,r,l){var c=wt.p;wt.p=c!==0&&8>c?c:8;var m=Rt.T,T={};T.types=m!==null?m.types:null,Rt.T=T,oh(t,!1,n,a);try{var L=l(),j=Rt.S;if(j!==null&&j(T,L),L!==null&&typeof L=="object"&&typeof L.then=="function"){var at=JS(L,r);Yo(t,n,at,li(t))}else Yo(t,n,r,li(t))}catch(pt){Yo(t,n,{then:function(){},status:"rejected",reason:pt},li())}finally{wt.p=c,m!==null&&T.types!==null&&(m.types=T.types),Rt.T=m}}function aM(){}function sh(t,n,a,r){if(t.tag!==5)throw Error(s(476));var l=l_(t).queue;o_(t,l,n,Re,a===null?aM:function(){return u_(t),a(r)})}function l_(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:Re,baseState:Re,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:Re},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function u_(t){var n=l_(t);n.next===null&&(n=t.alternate.memoizedState),Yo(t,n.next.queue,{},li())}function rh(){return Mn(Ir)}function c_(){return nn().memoizedState}function f_(){return nn().memoizedState}function sM(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=li();t=Ha(a);var r=Ga(n,t,a);r!==null&&(Zn(r,n,a),Fo(r,n,a)),n={cache:Of()},t.payload=n;return}n=n.return}}function rM(t,n,a){var r=li();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},mu(t)?d_(n,a):(a=bf(t,n,a,r),a!==null&&(Zn(a,t,r),p_(a,n,r)))}function h_(t,n,a){var r=li();Yo(t,n,a,r)}function Yo(t,n,a,r){var l={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(mu(t))d_(n,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var m=n.lastRenderedState,T=c(m,a);if(l.hasEagerState=!0,l.eagerState=T,ii(T,m))return ql(t,n,l,0),Xe===null&&Yl(),!1}catch{}finally{}if(a=bf(t,n,l,r),a!==null)return Zn(a,t,r),p_(a,n,r),!0}return!1}function oh(t,n,a,r){if(r={lane:2,revertLane:Qh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},mu(t)){if(n)throw Error(s(479))}else n=bf(t,a,r,2),n!==null&&Zn(n,t,2)}function mu(t){var n=t.alternate;return t===fe||n!==null&&n===fe}function d_(t,n){gr=lu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function p_(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,ct(t,a)}}var gu={readContext:Mn,use:fu,useCallback:Je,useContext:Je,useEffect:Je,useImperativeHandle:Je,useLayoutEffect:Je,useInsertionEffect:Je,useMemo:Je,useReducer:Je,useRef:Je,useState:Je,useDebugValue:Je,useDeferredValue:Je,useTransition:Je,useSyncExternalStore:Je,useId:Je,useHostTransitionStatus:Je,useFormState:Je,useActionState:Je,useOptimistic:Je,useMemoCache:Je,useCacheRefresh:Je,useEffectEvent:Je},m_={readContext:Mn,use:fu,useCallback:function(t,n){return In().memoizedState=[t,n===void 0?null:n],t},useContext:Mn,useEffect:Jg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,du(4194308,4,n_.bind(null,n,t),a)},useLayoutEffect:function(t,n){return du(4194308,4,t,n)},useInsertionEffect:function(t,n){du(4,2,t,n)},useMemo:function(t,n){var a=In();n=n===void 0?null:n;var r=t();if(Ns){_n(!0);try{t()}finally{_n(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=In();if(a!==void 0){var l=a(n);if(Ns){_n(!0);try{a(n)}finally{_n(!1)}}}else l=n;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=rM.bind(null,fe,t),[r.memoizedState,t]},useRef:function(t){var n=In();return t={current:t},n.memoizedState=t},useState:function(t){t=th(t);var n=t.queue,a=h_.bind(null,fe,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:ih,useDeferredValue:function(t,n){var a=In();return ah(a,t,n)},useTransition:function(){var t=th(!1);return t=o_.bind(null,fe,t.queue,!0,!1),In().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=fe,l=In();if(_e){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Xe===null)throw Error(s(349));(Me&127)!==0||zg(r,n,a)}l.memoizedState=a;var c={value:a,getSnapshot:n};return l.queue=c,Jg(Bg.bind(null,r,c,t),[t]),r.flags|=2048,vr(9,{destroy:void 0},Ig.bind(null,r,c,a,n),null),a},useId:function(){var t=In(),n=Xe.identifierPrefix;if(_e){var a=Xi,r=Vi;a=(r&~(1<<32-Cn(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=uu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=$S++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:rh,useFormState:jg,useActionState:jg,useOptimistic:function(t){var n=In();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=oh.bind(null,fe,!0,a),a.dispatch=n,[t,n]},useMemoCache:Qf,useCacheRefresh:function(){return In().memoizedState=sM.bind(null,fe)},useEffectEvent:function(t){var n=In(),a={impl:t};return n.memoizedState=a,function(){if((Ne&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},g_={readContext:Mn,use:fu,useCallback:a_,useContext:Mn,useEffect:nh,useImperativeHandle:i_,useInsertionEffect:t_,useLayoutEffect:e_,useMemo:s_,useReducer:hu,useRef:Qg,useState:function(){return hu(pa)},useDebugValue:ih,useDeferredValue:function(t,n){var a=nn();return r_(a,Be.memoizedState,t,n)},useTransition:function(){var t=hu(pa)[0],n=nn().memoizedState;return[typeof t=="boolean"?t:ko(t),n]},useSyncExternalStore:Pg,useId:c_,useHostTransitionStatus:rh,useFormState:Wg,useActionState:Wg,useOptimistic:function(t,n){var a=nn();return Gg(a,Be,t,n)},useMemoCache:Qf,useCacheRefresh:f_,useEffectEvent:$g},oM={readContext:Mn,use:fu,useCallback:a_,useContext:Mn,useEffect:nh,useImperativeHandle:i_,useInsertionEffect:t_,useLayoutEffect:e_,useMemo:s_,useReducer:$f,useRef:Qg,useState:function(){return $f(pa)},useDebugValue:ih,useDeferredValue:function(t,n){var a=nn();return Be===null?ah(a,t,n):r_(a,Be.memoizedState,t,n)},useTransition:function(){var t=$f(pa)[0],n=nn().memoizedState;return[typeof t=="boolean"?t:ko(t),n]},useSyncExternalStore:Pg,useId:c_,useHostTransitionStatus:rh,useFormState:Kg,useActionState:Kg,useOptimistic:function(t,n){var a=nn();return Be!==null?Gg(a,Be,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Qf,useCacheRefresh:f_,useEffectEvent:$g};function lh(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:P({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var uh={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=li(),l=Ha(r);l.payload=n,a!=null&&(l.callback=a),n=Ga(t,l,r),n!==null&&(Zn(n,t,r),Fo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=li(),l=Ha(r);l.tag=1,l.payload=n,a!=null&&(l.callback=a),n=Ga(t,l,r),n!==null&&(Zn(n,t,r),Fo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=li(),r=Ha(a);r.tag=2,n!=null&&(r.callback=n),n=Ga(t,r,a),n!==null&&(Zn(n,t,a),Fo(n,t,a))}};function __(t,n,a,r,l,c,m){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,m):n.prototype&&n.prototype.isPureReactComponent?!Uo(a,r)||!Uo(l,c):!0}function v_(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&uh.enqueueReplaceState(n,n.state,null)}function Ls(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=P({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function y_(t){kl(t)}function x_(t){console.error(t)}function S_(t){kl(t)}function _u(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function M_(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function ch(t,n,a){return a=Ha(a),a.tag=3,a.payload={element:null},a.callback=function(){_u(t,n)},a}function E_(t){return t=Ha(t),t.tag=3,t}function T_(t,n,a,r){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var c=r.value;t.payload=function(){return l(c)},t.callback=function(){M_(n,a,r)}}var m=a.stateNode;m!==null&&typeof m.componentDidCatch=="function"&&(t.callback=function(){M_(n,a,r),typeof l!="function"&&(Za===null?Za=new Set([this]):Za.add(this));var T=r.stack;this.componentDidCatch(r.value,{componentStack:T!==null?T:""})})}function lM(t,n,a,r,l){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&bs(n,a,l,!0),a=En.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Un===null?Bu():a.alternate===null&&$e===0&&($e=3),a.flags&=-257,a.flags|=65536,a.lanes=l,r===iu?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Wh(t,r,l)),!1;case 22:return a.flags|=65536,r===iu?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Wh(t,r,l)),!1}throw Error(s(435,a.tag))}return Wh(t,r,l),Bu(),!1}if(_e)return n=En.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,r!==Df&&(t=Error(s(422),{cause:r}),Oo(yi(t,a)))):(r!==Df&&(n=Error(s(423),{cause:r}),Oo(yi(n,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=yi(r,a),l=ch(t.stateNode,r,l),Hf(t,l),$e!==4&&($e=2)),!1;var c=Error(s(520),{cause:r});if(c=yi(c,a),$o===null?$o=[c]:$o.push(c),$e!==4&&($e=2),n===null)return!0;r=yi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=ch(a.stateNode,r,t),Hf(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(Za===null||!Za.has(c))))return a.flags|=65536,l&=-l,a.lanes|=l,l=E_(l),T_(l,t,a,r),Hf(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var fh=Error(s(461)),rn=!1;function hn(t,n,a,r){n.child=t===null?Cg(n,null,a,r):Us(n,t.child,a,r)}function b_(t,n,a,r,l){a=a.render;var c=n.ref;if("ref"in r){var m={};for(var T in r)T!=="ref"&&(m[T]=r[T])}else m=r;return As(n),r=jf(t,n,a,m,c,l),T=Wf(),t!==null&&!rn?(Zf(t,n,l),ma(t,n,l)):(_e&&T&&Kl(n),n.flags|=1,hn(t,n,r,l),n.child)}function A_(t,n,a,r,l){if(t===null){var c=a.type;return typeof c=="function"&&!Af(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,R_(t,n,c,r,l)):(t=Wl(a.type,null,r,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!yh(t,l)){var m=c.memoizedProps;if(a=a.compare,a=a!==null?a:Uo,a(m,r)&&t.ref===n.ref)return ma(t,n,l)}return n.flags|=1,t=ua(c,r),t.ref=n.ref,t.return=n,n.child=t}function R_(t,n,a,r,l){if(t!==null){var c=t.memoizedProps;if(Uo(c,r)&&t.ref===n.ref)if(rn=!1,n.pendingProps=r=c,yh(t,l))(t.flags&131072)!==0&&(rn=!0);else return n.lanes=t.lanes,ma(t,n,l)}return hh(t,n,a,r,l)}function C_(t,n,a,r){var l=r.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(r=n.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~c}else r=0,n.child=null;return w_(t,n,c,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&eu(n,c!==null?c.cachePool:null),c!==null?Ug(n,c):Vf(),Ng(n);else return r=n.lanes=536870912,w_(t,n,c!==null?c.baseLanes|a:a,a,r)}else c!==null?(eu(n,c.cachePool),Ug(n,c),ka(),n.memoizedState=null):(t!==null&&eu(n,null),Vf(),ka());return hn(t,n,l,a),n.child}function qo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function w_(t,n,a,r,l){var c=zf();return c=c===null?null:{parent:an._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&eu(n,null),Vf(),Ng(n),t!==null&&bs(t,n,r,!0),n.childLanes=l,null}function vu(t,n){return n=yu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function D_(t,n,a){return Us(n,t.child,null,a),t=vu(n,n.pendingProps),t.flags|=2,ai(n),n.memoizedState=null,t}function uM(t,n,a){var r=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(_e){if(r.mode==="hidden")return t=vu(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},qo(null,t);if(kf(n),(t=ke)?(t=nv(t,Mi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Oa!==null?{id:Vi,overflow:Xi}:null,retryLane:536870912,hydrationErrors:null},a=dg(t),a.return=n,n.child=a,vn=n,ke=null)):t=null,t===null)throw za(n);return n.lanes=536870912,null}return vu(n,r)}var c=t.memoizedState;if(c!==null){var m=c.dehydrated;if(kf(n),l)if(n.flags&256)n.flags&=-257,n=D_(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(rn||bs(t,n,a,!1),l=(a&t.childLanes)!==0,rn||l){if(Va.current===null){if(r=Xe,r!==null&&(m=K(r,a),m!==0&&m!==c.retryLane))throw c.retryLane=m,Ss(t,m),Zn(r,t,m),fh;Bu()}n=D_(t,n,a)}else t=c.treeContext,ke=Ti(m.nextSibling),vn=n,_e=!0,Pa=null,Mi=!1,t!==null&&gg(n,t),n=vu(n,r),n.flags|=134221824;return n}return t=ua(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function yr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function hh(t,n,a,r,l){return As(n),a=jf(t,n,a,r,void 0,l),r=Wf(),t!==null&&!rn?(Zf(t,n,l),ma(t,n,l)):(_e&&r&&Kl(n),n.flags|=1,hn(t,n,a,l),n.child)}function U_(t,n,a,r,l,c){return As(n),n.updateQueue=null,a=Og(n,r,a,l),Lg(t),r=Wf(),t!==null&&!rn?(Zf(t,n,c),ma(t,n,c)):(_e&&r&&Kl(n),n.flags|=1,hn(t,n,a,c),n.child)}function N_(t,n,a,r,l){if(As(n),n.stateNode===null){var c=ur,m=a.contextType;typeof m=="object"&&m!==null&&(c=Mn(m)),c=new a(r,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=uh,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=r,c.state=n.memoizedState,c.refs={},Bf(n),m=a.contextType,c.context=typeof m=="object"&&m!==null?Mn(m):ur,c.state=n.memoizedState,m=a.getDerivedStateFromProps,typeof m=="function"&&(lh(n,a,m,r),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(m=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),m!==c.state&&uh.enqueueReplaceState(c,c.state,null),Go(n,r,c,l),Ho(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){c=n.stateNode;var T=n.memoizedProps,L=Ls(a,T);c.props=L;var j=c.context,at=a.contextType;m=ur,typeof at=="object"&&at!==null&&(m=Mn(at));var pt=a.getDerivedStateFromProps;at=typeof pt=="function"||typeof c.getSnapshotBeforeUpdate=="function",T=n.pendingProps!==T,at||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(T||j!==m)&&v_(n,c,r,m),Fa=!1;var k=n.memoizedState;c.state=k,Go(n,r,c,l),Ho(),j=n.memoizedState,T||k!==j||Fa?(typeof pt=="function"&&(lh(n,a,pt,r),j=n.memoizedState),(L=Fa||__(n,a,L,r,k,j,m))?(at||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=j),c.props=r,c.state=j,c.context=m,r=L):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{c=n.stateNode,Ff(t,n),m=n.memoizedProps,at=Ls(a,m),c.props=at,pt=n.pendingProps,k=c.context,j=a.contextType,L=ur,typeof j=="object"&&j!==null&&(L=Mn(j)),T=a.getDerivedStateFromProps,(j=typeof T=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(m!==pt||k!==L)&&v_(n,c,r,L),Fa=!1,k=n.memoizedState,c.state=k,Go(n,r,c,l),Ho();var tt=n.memoizedState;m!==pt||k!==tt||Fa||t!==null&&t.dependencies!==null&&$l(t.dependencies)?(typeof T=="function"&&(lh(n,a,T,r),tt=n.memoizedState),(at=Fa||__(n,a,at,r,k,tt,L)||t!==null&&t.dependencies!==null&&$l(t.dependencies))?(j||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,tt,L),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,tt,L)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||m===t.memoizedProps&&k===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&k===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=tt),c.props=r,c.state=tt,c.context=L,r=at):(typeof c.componentDidUpdate!="function"||m===t.memoizedProps&&k===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&k===t.memoizedState||(n.flags|=1024),r=!1)}return c=r,yr(t,n),r=(n.flags&128)!==0,c||r?(c=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&r?(n.child=Us(n,t.child,null,l),n.child=Us(n,null,a,l)):hn(t,n,a,l),n.memoizedState=c.state,t=n.child):t=ma(t,n,l),t}function L_(t,n,a,r){return Es(),n.flags|=256,hn(t,n,a,r),n.child}var dh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ph(t){return{baseLanes:t,cachePool:Mg()}}function mh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=oi),t}function O_(t,n,a){var r=n.pendingProps,l=!1,c=(n.flags&128)!==0,m;if((m=c)||(m=t!==null&&t.memoizedState===null?!1:(Tn.current&2)!==0),m&&(l=!0,n.flags&=-129),m=(n.flags&32)!==0,n.flags&=-33,t===null){if(_e){if(l?Xa(n):ka(),(t=ke)?(t=nv(t,Mi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Oa!==null?{id:Vi,overflow:Xi}:null,retryLane:536870912,hydrationErrors:null},a=dg(t),a.return=n,n.child=a,vn=n,ke=null)):t=null,t===null)throw za(n);return pd(t)?n.lanes=32:n.lanes=536870912,null}return c=r.children,r=r.fallback,l?(ka(),l=n.mode,c=yu({mode:"hidden",children:c},l),r=Ms(r,l,a,null),c.return=n,r.return=n,c.sibling=r,n.child=c,r=n.child,r.memoizedState=ph(a),r.childLanes=mh(t,m,a),n.memoizedState=dh,qo(null,r)):(Xa(n),gh(n,c))}var T=t.memoizedState;if(T!==null){var L=T.dehydrated;if(L!==null)return cM(t,n,c,m,r,L,T,a)}return l?(ka(),l=r.fallback,c=n.mode,T=t.child,L=T.sibling,r=ua(T,{mode:"hidden",children:r.children}),r.subtreeFlags=T.subtreeFlags&1206910976,L!==null?l=ua(L,l):(l=Ms(l,c,a,null),l.flags|=2),l.return=n,r.return=n,r.sibling=l,n.child=r,qo(null,r),r=n.child,l=t.child.memoizedState,l===null?l=ph(a):(c=l.cachePool,c!==null?(T=an._currentValue,c=c.parent!==T?{parent:T,pool:T}:c):c=Mg(),l={baseLanes:l.baseLanes|a,cachePool:c}),r.memoizedState=l,r.childLanes=mh(t,m,a),n.memoizedState=dh,qo(t.child,r)):(Xa(n),a=t.child,t=a.sibling,a=ua(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(m=n.deletions,m===null?(n.deletions=[t],n.flags|=16):m.push(t)),n.child=a,n.memoizedState=null,a)}function gh(t,n){return n=yu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function yu(t,n){return t=Yn(22,t,null,n),t.lanes=0,t}function xu(t,n,a){return Us(n,t.child,null,a),t=gh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function cM(t,n,a,r,l,c,m,T){if(a)return n.flags&256?(Xa(n),n.flags&=-257,xu(t,n,T)):n.memoizedState!==null?(ka(),n.child=t.child,n.flags|=128,null):(ka(),c=l.fallback,m=n.mode,l=yu({mode:"visible",children:l.children},m),c=Ms(c,m,T,null),c.flags|=2,l.return=n,c.return=n,l.sibling=c,n.child=l,Us(n,t.child,null,T),l=n.child,l.memoizedState=ph(T),l.childLanes=mh(t,r,T),n.memoizedState=dh,qo(null,l));if(Xa(n),pd(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var L=r.dgst;return r=L,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,Oo({value:l,source:null,stack:null})),xu(t,n,T)}if(rn||bs(t,n,T,!1),r=(T&t.childLanes)!==0,rn||r){if(Va.current!==null)return xu(t,n,T);if(r=Xe,r!==null&&(l=K(r,T),l!==0&&l!==m.retryLane))throw m.retryLane=l,Ss(t,l),Zn(r,t,l),fh;return dd(c)||Bu(),xu(t,n,T)}return dd(c)?(n.flags|=192,n.child=t.child,null):(t=m.treeContext,ke=Ti(c.nextSibling),vn=n,_e=!0,Pa=null,Mi=!1,t!==null&&gg(n,t),n=gh(n,l.children),n.flags|=134221824,n)}function P_(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),Jl(t.return,n,a)}function z_(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&ou(a)===null&&(n=t),t=t.sibling}return n}function Su(t,n,a,r,l,c){var m=t.memoizedState;m===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:l,treeForkCount:c}:(m.isBackwards=n,m.rendering=null,m.renderingStartTime=0,m.last=r,m.tail=a,m.tailMode=l,m.treeForkCount=c)}function _h(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function vh(t,n,a){var r=n.pendingProps,l=r.revealOrder,c=r.tail;r=r.children;var m=Tn.current;if(n.flags&128)return Vo(n,m),null;var T=(m&2)!==0;if(T?(m=m&1|2,n.flags|=128):m&=1,Vo(n,m),l==="backwards"&&t!==null?(_h(t),hn(t,n,r,a),_h(t)):hn(t,n,r,a),r=_e?Lo:0,!T&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&P_(t,a,n);else if(t.tag===19)P_(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":a=z_(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null,_h(n)),Su(n,!0,l,null,c,r);break;case"unstable_legacy-backwards":for(a=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&ou(t)===null){n.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}Su(n,!0,a,null,c,r);break;case"together":Su(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=z_(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null),Su(n,!1,l,a,c,r)}return n.child}function I_(t,n,a){var r=n.pendingProps;return Ia(n,n.type,r.value),hn(t,n,r.children,a),n.child}function ma(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Wa|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(bs(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=ua(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ua(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function yh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&$l(t)))}function fM(t,n,a){switch(n.tag){case 3:it(n,n.stateNode.containerInfo),Ia(n,an,t.memoizedState.cache),Es();break;case 27:case 5:J(n);break;case 4:it(n,n.stateNode.containerInfo);break;case 10:Ia(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,kf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Xa(n),n.flags|=128,null;r=bs(t,n,a,!1);var l=n.child.childLanes;return r||(a&l)!==0?O_(t,n,a):(Xa(n),t=ma(t,n,a),t!==null?t.sibling:null)}Xa(n);break;case 19:if(n.flags&128)return vh(t,n,a);if(l=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(bs(t,n,a,!1),r=(a&n.childLanes)!==0),l){if(r)return vh(t,n,a);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Vo(n,Tn.current),r)break;return null;case 22:return n.lanes=0,C_(t,n,a,n.pendingProps);case 24:Ia(n,an,t.memoizedState.cache)}return ma(t,n,a)}function B_(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)rn=!0;else{if(!yh(t,a)&&(n.flags&128)===0)return rn=!1,fM(t,n,a);rn=(t.flags&131072)!==0}else rn=!1,_e&&(n.flags&1048576)!==0&&mg(n,Lo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=ws(n.elementType),n.type=t,typeof t=="function")Af(t)?(r=Ls(t,r),n.tag=1,n=N_(null,n,t,r,a)):(n.tag=0,n=hh(null,n,t,r,a));else{if(t!=null){var l=t.$$typeof;if(l===X){n.tag=11,n=b_(null,n,t,r,a);break t}else if(l===xt){n.tag=14,n=A_(null,n,t,r,a);break t}else if(l===ht){n.tag=10,n.type=t,n=I_(null,n,a);break t}}throw n=Nt(t)||t,Error(s(306,n,""))}}return n;case 0:return hh(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,l=Ls(r,n.pendingProps),N_(t,n,r,l,a);case 3:t:{if(it(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var c=n.memoizedState;l=c.element,Ff(t,n),Go(n,r,null,a);var m=n.memoizedState;if(r=m.cache,Ia(n,an,r),r!==c.cache&&Lf(n,[an],a,!0),Ho(),r=m.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:m.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=L_(t,n,r,a);break t}else if(r!==l){l=yi(Error(s(424)),n),Oo(l),n=L_(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(ke=Ti(t.firstChild),vn=n,_e=!0,Pa=null,Mi=!0,a=Cg(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Es(),r===l){n=ma(t,n,a);break t}hn(t,n,r,a)}n=n.child}return n;case 26:return yr(t,n),t===null?(a=uv(n.type,null,n.pendingProps,null))?n.memoizedState=a:_e||(n.stateNode=V0(n.type,n.pendingProps,N.current,n)):n.memoizedState=uv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return J(n),t===null&&_e&&(r=n.stateNode=sv(n.type,n.pendingProps,N.current),vn=n,Mi=!0,l=ke,Ja(n.type)?(md=l,ke=Ti(r.firstChild)):ke=l),hn(t,n,n.pendingProps.children,a),yr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&_e&&((l=r=ke)&&(r=sE(r,n.type,n.pendingProps,Mi),r!==null?(n.stateNode=r,vn=n,ke=Ti(r.firstChild),Mi=!1,l=!0):l=!1),l||za(n)),J(n),l=n.type,c=n.pendingProps,m=t!==null?t.memoizedProps:null,r=c.children,rd(l,c)?r=null:m!==null&&rd(l,m)&&(n.flags|=32),n.memoizedState!==null&&(l=jf(t,n,tM,null,null,a),Ir._currentValue=l),yr(t,n),hn(t,n,r,a),n.child;case 6:return t===null&&_e&&((t=a=ke)&&(a=rE(a,n.pendingProps,Mi),a!==null?(n.stateNode=a,vn=n,ke=null,t=!0):t=!1),t||za(n)),null;case 13:return O_(t,n,a);case 4:return it(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Us(n,null,r,a):hn(t,n,r,a),n.child;case 11:return b_(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,yr(t,n),hn(t,n,r,a),n.child;case 8:return hn(t,n,n.pendingProps.children,a),n.child;case 12:return hn(t,n,n.pendingProps.children,a),n.child;case 10:return I_(t,n,a);case 9:return l=n.type._context,r=n.pendingProps.children,As(n),l=Mn(l),r=r(l),n.flags|=1,hn(t,n,r,a),n.child;case 14:return A_(t,n,n.type,n.pendingProps,a);case 15:return R_(t,n,n.type,n.pendingProps,a);case 19:return vh(t,n,a);case 31:return uM(t,n,a);case 22:return C_(t,n,a,n.pendingProps);case 24:return As(n),r=Mn(an),t===null?(l=zf(),l===null&&(l=Xe,c=Of(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=a),l=c),n.memoizedState={parent:r,cache:l},Bf(n),Ia(n,an,l)):((t.lanes&a)!==0&&(Ff(t,n),Go(n,null,null,a),Ho()),l=t.memoizedState,c=n.memoizedState,l.parent!==r?(l={parent:r,cache:r},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),Ia(n,an,r)):(r=c.cache,Ia(n,an,r),r!==l.cache&&Lf(n,[an],a,!0))),hn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:_e&&Kl(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:yr(t,n),hn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function ga(t){t.flags|=4}function xh(t,n,a,r,l){var c;if((c=(t.mode&32)!==0)&&(c=a===null?dv(n,r):dv(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(y0())t.flags|=8192;else throw Ds=iu,If}else t.flags&=-16777217}function F_(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!pv(n))if(y0())t.flags|=8192;else throw Ds=iu,If}function Mu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ll():536870912,t.lanes|=n,Tr|=n)}function jo(t,n){if(!_e)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Ye(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function hM(t,n,a){var r=n.pendingProps;switch(wf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ye(n),null;case 1:return Ye(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ha(an),_t(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(hr(n)?ga(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Uf())),Ye(n),null;case 26:var l=n.type,c=n.memoizedState;return t===null?(ga(n),c!==null?(Ye(n),F_(n,c)):(Ye(n),xh(n,l,null,r,a))):c?c!==t.memoizedState?(ga(n),Ye(n),F_(n,c)):(Ye(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&ga(n),Ye(n),xh(n,l,t,r,a)),null;case 27:if(nt(n),a=N.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&ga(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Ye(n),n.subtreeFlags&=-33554433,null}t=pe.current,hr(n)?_g(n):(t=sv(l,r,a),n.stateNode=t,ga(n))}return Ye(n),n.subtreeFlags&=-33554433,null;case 5:if(nt(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&ga(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Ye(n),n.subtreeFlags&=-33554433,null}if(c=pe.current,hr(n))_g(n);else{var m=al(N.current);switch(c){case 1:c=m.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=m.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=m.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?m.createElement("select",{is:r.is}):m.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?m.createElement(l,{is:r.is}):m.createElement(l)}}c[Qt]=n,c[Ft]=r;t:for(m=n.child;m!==null;){if(m.tag===5||m.tag===6)c.appendChild(m.stateNode);else if(m.tag!==4&&m.tag!==27&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===n)break t;for(;m.sibling===null;){if(m.return===null||m.return===n)break t;m=m.return}m.sibling.return=m.return,m=m.sibling}n.stateNode=c;t:switch(An(c,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&ga(n)}}return Ye(n),n.subtreeFlags&=-33554433,xh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&ga(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=N.current,hr(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,l=vn,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[Qt]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||B0(t.nodeValue,a)),t||za(n,!0)}else t=al(t).createTextNode(r),t[Qt]=n,n.stateNode=t}return Ye(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=hr(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Qt]=n}else Es(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ye(n),t=!1}else a=Uf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ai(n),n):(ai(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Ye(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=hr(n),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Qt]=n}else Es(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ye(n),l=!1}else l=Uf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(ai(n),n):(ai(n),null)}return ai(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==l&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Mu(n,n.updateQueue),Ye(n),null);case 4:return _t(),t===null&&ed(n.stateNode.containerInfo),n.flags|=67108864,Ye(n),null;case 10:return ha(n.type),Ye(n),null;case 19:if(Yf(n),r=n.memoizedState,r===null)return Ye(n),null;if(l=(n.flags&128)!==0,c=r.rendering,c===null)if(l)jo(r,!1);else{if($e!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=ou(t),c!==null){for(n.flags|=128,jo(r,!1),t=c.updateQueue,n.updateQueue=t,Mu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)hg(a,t),a=a.sibling;return Vo(n,Tn.current&1|2),_e&&ca(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&G()>Ou&&(n.flags|=128,l=!0,jo(r,!1),n.lanes=4194304)}else{if(!l)if(t=ou(c),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,Mu(n,t),jo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!_e)return Ye(n),null}else 2*G()-r.renderingStartTime>Ou&&a!==536870912&&(n.flags|=128,l=!0,jo(r,!1),n.lanes=4194304);r.isBackwards?(c.sibling=n.child,n.child=c):(t=r.last,t!==null?t.sibling=c:n.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=G(),t.sibling=null,c=Tn.current,c=l?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||_e?Vo(n,c):(a=c,Lt(En,n),Lt(Tn,a),Un===null&&(Un=n)),_e&&ca(n,r.treeForkCount),t}return Ye(n),null;case 22:case 23:return ai(n),Xf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Ye(n),n.subtreeFlags&6&&(n.flags|=8192)):Ye(n),a=n.updateQueue,a!==null&&Mu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&$t(Cs),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ha(an),Ye(n),null;case 25:return null;case 30:return n.flags|=33554432,Ye(n),null}throw Error(s(156,n.tag))}function dM(t,n){switch(wf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ha(an),_t(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return nt(n),null;case 31:if(n.memoizedState!==null){if(ai(n),n.alternate===null)throw Error(s(340));Es()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ai(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Es()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Yf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return _t(),null;case 10:return ha(n.type),null;case 22:case 23:return ai(n),Xf(),t!==null&&$t(Cs),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ha(an),null;case 25:return null;default:return null}}function H_(t,n){switch(wf(n),n.tag){case 3:ha(an),_t();break;case 26:case 27:case 5:nt(n);break;case 4:_t();break;case 31:n.memoizedState!==null&&ai(n);break;case 13:ai(n);break;case 19:Yf(n);break;case 10:ha(n.type);break;case 22:case 23:ai(n),Xf(),t!==null&&$t(Cs);break;case 24:ha(an)}}function Wo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var l=r.next;a=l;do{if((a.tag&t)===t){r=void 0;var c=a.create,m=a.inst;r=c(),m.destroy=r}a=a.next}while(a!==l)}}catch(T){ze(n,n.return,T)}}function Ya(t,n,a){try{var r=n.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var c=l.next;r=c;do{if((r.tag&t)===t){var m=r.inst,T=m.destroy;if(T!==void 0){m.destroy=void 0,l=n;var L=a,j=T;try{j()}catch(at){ze(l,L,at)}}}r=r.next}while(r!==c)}}catch(at){ze(n,n.return,at)}}function G_(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Dg(n,a)}catch(r){ze(t,t.return,r)}}}function V_(t,n,a){a.props=Ls(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){ze(t,n,r)}}function ki(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,c=oa(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=Z0(c)),r=l.ref;break;case 7:if(t.stateNode===null){var m=new ui(t);g(t.child,!1,iE,m,void 0,void 0),t.stateNode=m}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(T){ze(t,n,T)}}function bn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(l){ze(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){ze(t,n,l)}else a.current=null}function Eu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)ev(t.stateNode,n[a])}function X_(t){for(var n=t.return;n!==null&&(Mh(n)&&ev(t.stateNode,n.stateNode),!Sh(n));)n=n.return}function Zo(t){for(var n=t.return;n!==null&&(Mh(n)&&aE(t.stateNode,n.stateNode),!Sh(n));)n=n.return}function Sh(t){return t.tag===5||t.tag===3||t.tag===27}function Mh(t){return t&&t.tag===7&&t.stateNode!==null}function Eh(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(l){ze(t,t.return,l)}}function Th(t,n,a){try{var r=t.stateNode;FM(r,t.type,a,n),r[Ft]=n}catch(l){ze(t,t.return,l)}}function k_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ja(t.type)||t.tag===4}function bh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||k_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ja(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Ah(t,n,a,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(l),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Gi)),Eu(t,r),Ue=!0;else if(l!==4&&(l===27&&(Eu(t,r),r=null,Ja(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Ah(t,n,a,r),t=t.sibling;t!==null;)Ah(t,n,a,r),t=t.sibling}function Tu(t,n,a,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?a.insertBefore(l,n):a.appendChild(l),Eu(t,r),Ue=!0;else if(l!==4&&(l===27&&(Eu(t,r),r=null,Ja(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Tu(t,n,a,r),t=t.sibling;t!==null;)Tu(t,n,a,r),t=t.sibling}function Y_(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);An(n,r,a),n[Qt]=t,n[Ft]=a}catch(c){ze(t,t.return,c)}}var bu=!1,si=null;function q_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(bu=!0)}var Yi=null;function j_(){var t=Yi;return Yi=null,t}var qn=0;function xr(t,n,a,r,l){return qn=0,W_(t.child,n,a,r,l)}function W_(t,n,a,r,l){for(var c=!1;t!==null;){if(t.tag===5){var m=t.stateNode;if(r!==null){var T=ud(m);r.push(T),T.view&&(c=!0)}else c||ud(m).view&&(c=!0);bu=!0,j0(m,qn===0?n:n+"_"+qn,a),qn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||W_(t.child,n,a,r,l)&&(c=!0));t=t.sibling}return c}function qi(t,n){for(;t!==null;)t.tag===5?W0(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||qi(t.child,n)),t=t.sibling}function Au(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Au(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=la(n.default,n.share),n!=="none"&&(xr(t,a,n,null,!1)||qi(t.child,!1))}t=t.sibling}}function Rh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,l=oa(r,a),c=la(r.default,a.paired?r.share:r.enter);c!=="none"?xr(t,l,c,null,!1)?(Au(t),a.paired||n||Cr(t,r.onEnter)):qi(t.child,!1):Au(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Rh(t,n),t=t.sibling;else Au(t)}function Ch(t){if(si!==null&&si.size!==0){var n=si;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var l=n.get(r);if(l!==void 0){var c=la(a.default,a.share);if(c!=="none"&&(xr(t,r,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,Cr(t,a.onShare)):qi(t.child,!1)),n.delete(r),n.size===0)break}}}Ch(t)}t=t.sibling}}}function wh(t){if(t.tag===30){var n=t.memoizedProps,a=oa(n,t.stateNode),r=si!==null?si.get(a):void 0,l=la(n.default,r!==void 0?n.share:n.exit);l!=="none"&&(xr(t,a,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,si.delete(a),Cr(t,n.onShare)):Cr(t,n.onExit):qi(t.child,!1)),si!==null&&Ch(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)wh(t),t=t.sibling;else si!==null&&Ch(t)}function Z_(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=oa(n,t.stateNode);n=la(n.default,n.update),t.flags&=-5,n!=="none"&&xr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Z_(t);t=t.sibling}}function Dh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,qi(t.child,!1))}Dh(t)}t=t.sibling}}function Ru(t){if(t.tag===30)t.stateNode.paired=null,qi(t.child,!1),Dh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ru(t),t=t.sibling;else Dh(t)}function K_(t){for(t=t.child;t!==null;)t.tag===30?qi(t.child,!1):(t.subtreeFlags&33554432)!==0&&K_(t),t=t.sibling}function Uh(t,n,a,r,l,c,m){for(var T=!1;n!==null;){if(n.tag===5){var L=n.stateNode;if(c!==null&&qn<c.length){var j=c[qn],at=ud(L);(j.view||at.view)&&(T=!0);var pt;if(pt=(t.flags&4)===0)if(at.clip)pt=!0;else{pt=j.rect;var k=at.rect;pt=pt.y!==k.y||pt.x!==k.x||pt.height!==k.height||pt.width!==k.width}pt&&(t.flags|=4),at.abs?at=!j.abs:(j=j.rect,at=at.rect,at=j.height!==at.height||j.width!==at.width),at&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&j0(L,qn===0?a:a+"_"+qn,l),T&&(t.flags&4)!==0||(Yi===null&&(Yi=[]),Yi.push(L,qn===0?r:r+"_"+qn,n.memoizedProps)),qn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&m?t.flags|=n.flags&32:Uh(t,n.child,a,r,l,c,m)&&(T=!0));n=n.sibling}return T}function Q_(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,l=oa(a,r),c=la(a.default,a.update),m;m=t.memoizedState,t.memoizedState=null,r=t;var T=t.child;qn=0,l=Uh(r,T,l,l,c,m,!1),(t.flags&4)!==0&&l&&Cr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Q_(t);t=t.sibling}}var yn=!1,Le=!1,ji=!1,Nh=!1,J_=typeof WeakSet=="function"?WeakSet:Set,xn=null,Wi=!1,Ko=!1,Cu=!1,Lh=!1;function pM(t,n,a){if(t=t.containerInfo,ad=Br,t=ng(t),yf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var c=l.anchorOffset,m=l.focusNode;l=l.focusOffset;try{r.nodeType,m.nodeType}catch{r=null;break t}var T=0,L=-1,j=-1,at=0,pt=0,k=t,tt=null;e:for(;;){for(var Ut;k!==r||c!==0&&k.nodeType!==3||(L=T+c),k!==m||l!==0&&k.nodeType!==3||(j=T+l),k.nodeType===3&&(T+=k.nodeValue.length),(Ut=k.firstChild)!==null;)tt=k,k=Ut;for(;;){if(k===t)break e;if(tt===r&&++at===c&&(L=T),tt===m&&++pt===l&&(j=T),(Ut=k.nextSibling)!==null)break;k=tt,tt=k.parentNode}k=Ut}r=L===-1||j===-1?null:{start:L,end:j}}else r=null}r=r||{start:0,end:0}}else r=null;for(sd={focusedElem:t,selectionRange:r},Br=!1,a=(a&335544064)===a,xn=n,n=a?9270:1024;xn!==null;){if(t=xn,a&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)a&&wh(r[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&q_(t),wu(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&wh(r),wu(a);continue}else if(r!==null&&r.memoizedState!==null){a&&q_(t),wu(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,xn=r):(a&&Z_(t),wu(a))}}si=null}function wu(t){for(;xn!==null;){var n=xn,a=t,r=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){a=void 0,l=r.memoizedProps,r=r.memoizedState;var c=n.stateNode;try{var m=Ls(n.type,l);a=c.getSnapshotBeforeUpdate(m,r),c.__reactInternalSnapshotBeforeUpdate=a}catch(T){ze(n,n.return,T)}}break;case 3:if((l&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)hd(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":hd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=oa(r.memoizedProps,r.stateNode),l=n.memoizedProps,l=la(l.default,l.update),l!=="none"&&xr(r,a,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,xn=r;break}xn=n.return}}function $_(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:Zi(t,a),r&4&&Wo(5,a);break;case 1:if(Zi(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(m){ze(a,a.return,m)}else{var l=Ls(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(m){ze(a,a.return,m)}}r&64&&G_(a),r&512&&ki(a,a.return);break;case 3:if(Zi(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Dg(t,n)}catch(m){ze(a,a.return,m)}}break;case 27:n===null&&r&4&&Y_(a);case 26:case 5:Zi(t,a),n===null&&r&4&&Eh(a),r&512&&ki(a,a.return);break;case 12:Zi(t,a);break;case 31:Zi(t,a),r&4&&i0(t,a);break;case 13:Zi(t,a),r&4&&a0(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=AM.bind(null,a),oE(t,a))));break;case 22:if(r=a.memoizedState!==null||yn,!r){var c=n!==null&&n.memoizedState!==null||Le;n=yn,l=Le,yn=r,(Le=c)&&!l?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Ui(t,a,r)):Zi(t,a),yn=n,Le=l}break;case 30:Zi(t,a),r&512&&ki(a,a.return);break;case 7:r&512&&ki(a,a.return);default:Zi(t,a)}}function Oh(t,n){for(t=t.child;t!==null;)t0(t,n),t=t.sibling}function t0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,m=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=m==null||typeof m=="boolean"?"":(""+m).trim()}}catch(L){ze(t,t.return,L)}Ph(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ue=!0}catch(L){ze(t,t.return,L)}break;case 18:try{var T=t.stateNode;n?q0(T,!0):q0(t.stateNode,!1)}catch(L){ze(t,t.return,L)}break;case 22:case 23:t.memoizedState===null&&Oh(t,n);break;default:Oh(t,n)}}function Ph(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:t0(a,r);break t;case 22:a.memoizedState===null&&Ph(a,r);break t;default:Ph(a,r)}}t=t.sibling}}function e0(t){var n=t.alternate;n!==null&&(t.alternate=null,e0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ae(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Ze=null,jn=!1;function wi(t,n,a){for(a=a.child;a!==null;)n0(t,n,a),a=a.sibling}function n0(t,n,a){if(qe&&typeof qe.onCommitFiberUnmount=="function")try{qe.onCommitFiberUnmount(be,a)}catch{}switch(a.tag){case 26:Le||bn(a,n),wi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Le&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Le||bn(a,n),Zo(a);var r=Ze,l=jn;Ja(a.type)&&(Ze=a.stateNode,jn=!1),wi(t,n,a),rv(a.stateNode,a.type,a.memoizedProps),Ze=r,jn=l;break;case 5:Le||bn(a,n),Zo(a);case 6:if(a.tag===6&&Zo(a),r=Ze,l=jn,Ze=null,wi(t,n,a),Ze=r,jn=l,Ze!==null)if(jn)try{(Ze.nodeType===9?Ze.body:Ze.nodeName==="HTML"?Ze.ownerDocument.body:Ze).removeChild(a.stateNode),Ue=!0}catch(c){ze(a,n,c)}else try{Ze.removeChild(a.stateNode),Ue=!0}catch(c){ze(a,n,c)}break;case 18:Ze!==null&&(jn?(t=Ze,Y0(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Fr(t)):Y0(Ze,a.stateNode));break;case 4:r=Ze,l=jn,Ze=a.stateNode.containerInfo,jn=!0,wi(t,n,a),Ze=r,jn=l;break;case 0:case 11:case 14:case 15:Ya(2,a,n),Le||Ya(4,a,n),wi(t,n,a);break;case 1:Le||(bn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&V_(a,n,r)),wi(t,n,a);break;case 21:wi(t,n,a);break;case 22:Le=(r=Le)||a.memoizedState!==null,wi(t,n,a),Le=r;break;case 30:bn(a,n),wi(t,n,a);break;case 7:Le||bn(a,n),wi(t,n,a);break;default:wi(t,n,a)}}function i0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Fr(t)}catch(a){ze(n,n.return,a)}}}function a0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Fr(t)}catch(a){ze(n,n.return,a)}}function mM(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new J_),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new J_),n;default:throw Error(s(435,t.tag))}}function Du(t,n){var a=mM(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var l=RM.bind(null,t,r);r.then(l,l)}})}function Bn(t,n,a){var r=n.deletions;if(r!==null)for(var l=0;l<r.length;l++){var c=r[l],m=t,T=n,L=T;t:for(;L!==null;){switch(L.tag){case 27:if(Ja(L.type)){Ze=L.stateNode,jn=!1;break t}break;case 5:Ze=L.stateNode,jn=!1;break t;case 3:case 4:Ze=L.stateNode.containerInfo,jn=!0;break t}L=L.return}if(Ze===null)throw Error(s(160));n0(m,T,c),Ze=null,jn=!1,m=c.alternate,m!==null&&(m.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)s0(n,t,a),n=n.sibling}var Di=null;function s0(t,n,a){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var m=r[c];m.ref.impl=m.nextImpl}Bn(n,t,a),Fn(t),l&4&&(Ya(3,t,t.return),Wo(3,t),Ya(5,t,t.return));break;case 1:Bn(n,t,a),Fn(t),l&512&&(Le||r===null||bn(r,r.return)),l&64&&yn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=Di,Bn(n,t,a),Fn(t),l&512&&(Le||r===null||bn(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(yn)t.stateNode=V0(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,l=c.ownerDocument||c;e:switch(n){case"title":r=l.getElementsByTagName("title")[0],(!r||r[jt]||r[Qt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(n),l.head.insertBefore(r,l.querySelector("head > title"))),An(r,n,a),r[Qt]=t,ce(r),n=r;break t;case"link":if(c=hv("link","href",l).get(n+(a.href||""))){for(m=0;m<c.length;m++)if(r=c[m],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(m,1);break e}}r=l.createElement(n),An(r,n,a),l.head.appendChild(r);break;case"meta":if(c=hv("meta","content",l).get(n+(a.content||""))){for(m=0;m<c.length;m++)if(r=c[m],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(m,1);break e}}r=l.createElement(n),An(r,n,a),l.head.appendChild(r);break;default:throw Error(s(468,n))}r[Qt]=t,ce(r),n=r}t.stateNode=n}else yn||yd(c,t.type,t.stateNode);else t.stateNode=fv(c,a,t.memoizedProps);else l!==a?(l===null?(n=r.stateNode,n===null||Le||n.parentNode.removeChild(n)):l.count--,a===null?yn||yd(c,t.type,t.stateNode):fv(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Th(t,t.memoizedProps,r.memoizedProps);break;case 27:Bn(n,t,a),Fn(t),l&512&&(Le||r===null||bn(r,r.return)),r!==null&&l&4&&Th(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=ji,ji=!1,Bn(n,t,a),ji=c,Fn(t),l&512&&(Le||r===null||bn(r,r.return)),t.flags&32){n=t.stateNode;try{nr(n,""),Ue=!0}catch(at){ze(t,t.return,at)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,Th(t,n,r!==null?r.memoizedProps:n)),l&1024&&(Nh=!0);break;case 6:if(Bn(n,t,a),Fn(t),l&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Ue=!0}catch(at){ze(t,t.return,at)}}break;case 3:if(Ue=!1,Yu=null,c=Di,Di=sl(n.containerInfo),Bn(n,t,a),Di=c,Fn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{Fr(n.containerInfo)}catch(at){ze(t,t.return,at)}Nh&&(Nh=!1,r0(t)),Ue=!1;break;case 4:l=ji,ji=yn,r=Am(),c=Di,Di=sl(t.stateNode.containerInfo),Bn(n,t,a),Fn(t),Di=c,Ue&&Ko&&(Cu=!0),Ue=r,ji=l;break;case 12:Bn(n,t,a),Fn(t);break;case 31:Bn(n,t,a),Fn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Du(t,n)));break;case 13:Bn(n,t,a),Fn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Lu=G()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Du(t,n)));break;case 22:c=t.memoizedState!==null,m=r!==null&&r.memoizedState!==null;var T=yn,L=Le,j=ji;yn=T||c,ji=j||c,Le=L||m,Bn(n,t,a),Le=L,ji=j,yn=T,Fn(t),l&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||r===null||m||yn||Le||(n=m||Le,a=yn,r=Le,yn=c||yn,Le=n,qa(t,2),yn=a,Le=r),!c&&ji||Oh(t,c)),l&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Du(t,a))));break;case 19:Bn(n,t,a),Fn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Du(t,n)));break;case 30:l&512&&(Le||r===null||bn(r,r.return)),l=Am(),c=Ko,m=(a&335544064)===a,T=t.memoizedProps,Ko=m&&la(T.default,T.update)!=="none",Bn(n,t,a),Fn(t),m&&r!==null&&Ue&&(t.flags|=4),Ko=c,Ue=l;break;case 21:break;case 7:l&512&&(Le||r===null||bn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Bn(n,t,a),Fn(t)}}function Fn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(k_(r)){a=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(Mh(l)){var c=l.stateNode;r===null?r=[c]:r.push(c)}if(Sh(l))break;l=l.return}var m=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var T=a.stateNode,L=bh(t);Tu(t,L,T,m);break;case 5:var j=a.stateNode;a.flags&32&&(nr(j,""),a.flags&=-33);var at=bh(t);Tu(t,at,j,m);break;case 3:case 4:var pt=a.stateNode.containerInfo,k=bh(t);Ah(t,k,pt,m);break;default:throw Error(s(161))}}catch(tt){ze(t,t.return,tt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function r0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;r0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Br=!0,n.reset(),Br=!1),t=t.sibling}}function Sr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)o0(n,t),n=n.sibling;else Q_(n)}function o0(t,n){var a=t.alternate;if(a===null)Rh(t,!1);else switch(t.tag){case 3:if(Lh=Wi=!1,j_(),Sr(n,t),!Wi&&!Cu){if(t=Yi,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var l=t[r+1];W0(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Lh=!0}Yi=null;break;case 5:Sr(n,t);break;case 4:r=Wi,Wi=!1,Sr(n,t),Wi&&(Cu=!0),Wi=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Rh(t,!1):Sr(n,t));break;case 30:r=Wi,l=j_(),Wi=!1,Sr(n,t),Wi&&(t.flags|=4);var c=t.memoizedProps,m=t.stateNode;n=oa(c,m),m=oa(a.memoizedProps,m);var T=la(c.default,c.update);T==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,qn=0,n=Uh(t,a,n,m,T,c,!0),qn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Cr(t,t.memoizedProps.onUpdate),Yi=l):l!==null&&(l.push.apply(l,Yi),Yi=l),Wi=(t.flags&32)!==0?!0:r;break;default:Sr(n,t)}}function Zi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)$_(t,n.alternate,n),n=n.sibling}function qa(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:Ya(4,a,a.return),qa(a,r);break;case 1:bn(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&V_(a,a.return,l),qa(a,r);break;case 27:(r&2)!==0&&rv(a.stateNode,a.type,a.memoizedProps);case 5:bn(a,a.return),a.tag!==5&&a.tag!==27||Zo(a),qa(a,r);break;case 6:Zo(a);break;case 26:bn(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||Le||l.parentNode.removeChild(l),qa(a,r);break;case 22:a.memoizedState===null&&qa(a,r);break;case 30:bn(a,a.return),qa(a,r);break;case 7:bn(a,a.return);default:qa(a,r)}t=t.sibling}}function Ui(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,l=t,c=n,m=c.flags,T=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Ui(l,c,a),Wo(4,c);break;case 1:if(Ui(l,c,a),r=c,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(at){ze(r,r.return,at)}if(r=c,l=r.updateQueue,l!==null){var L=r.stateNode;try{var j=l.shared.hiddenCallbacks;if(j!==null)for(l.shared.hiddenCallbacks=null,l=0;l<j.length;l++)wg(j[l],L)}catch(at){ze(r,r.return,at)}}T&&m&64&&G_(c),ki(c,c.return);break;case 27:(a&2)!==0&&Y_(c);case 5:c.tag!==5&&c.tag!==27||X_(c),Ui(l,c,a),T&&r===null&&m&4&&Eh(c),ki(c,c.return);break;case 6:X_(c);break;case 26:L=c.stateNode,c.memoizedState!==null||L===null||yn||yd(sl(L.ownerDocument),c.type,L),Ui(l,c,a),T&&r===null&&m&4&&Eh(c),ki(c,c.return);break;case 12:Ui(l,c,a);break;case 31:Ui(l,c,a),T&&m&4&&i0(l,c);break;case 13:Ui(l,c,a),T&&m&4&&a0(l,c);break;case 22:c.memoizedState===null&&Ui(l,c,a),ki(c,c.return);break;case 30:Ui(l,c,a),ki(c,c.return);break;case 7:ki(c,c.return);default:Ui(l,c,a)}n=n.sibling}}function zh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Po(a))}function Ih(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Po(t))}function Ei(t,n,a,r){var l=(a&335544064)===a;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)l0(t,n,a,r),n=n.sibling;else l&&K_(n)}function l0(t,n,a,r){var l=(a&335544064)===a;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Ru(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:Ei(t,n,a,r),c&2048&&Wo(9,n);break;case 1:Ei(t,n,a,r);break;case 3:Ei(t,n,a,r),l&&Lh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Po(c)));break;case 12:if(c&2048){Ei(t,n,a,r),c=n.stateNode;try{var m=n.memoizedProps,T=m.id,L=m.onPostCommit;typeof L=="function"&&L(T,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(j){ze(n,n.return,j)}}else Ei(t,n,a,r);break;case 31:Ei(t,n,a,r);break;case 13:Ei(t,n,a,r);break;case 23:break;case 22:m=n.stateNode,T=n.alternate,n.memoizedState!==null?(l&&T!==null&&T.memoizedState===null&&Ru(T),m._visibility&2?Ei(t,n,a,r):Qo(t,n)):(l&&T!==null&&T.memoizedState!==null&&Ru(n),m._visibility&2?Ei(t,n,a,r):(m._visibility|=2,Mr(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),c&2048&&zh(T,n);break;case 24:Ei(t,n,a,r),c&2048&&Ih(n.alternate,n);break;case 30:l&&(c=n.alternate,c!==null&&(qi(c.child,!0),qi(n.child,!0))),Ei(t,n,a,r);break;default:Ei(t,n,a,r)}}function Mr(t,n,a,r,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,m=n,T=a,L=r,j=m.flags;switch(m.tag){case 0:case 11:case 15:Mr(c,m,T,L,l),Wo(8,m);break;case 23:break;case 22:var at=m.stateNode;m.memoizedState!==null?at._visibility&2?Mr(c,m,T,L,l):Qo(c,m):(at._visibility|=2,Mr(c,m,T,L,l)),l&&j&2048&&zh(m.alternate,m);break;case 24:Mr(c,m,T,L,l),l&&j&2048&&Ih(m.alternate,m);break;default:Mr(c,m,T,L,l)}n=n.sibling}}function Qo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,l=r.flags;switch(r.tag){case 22:Qo(a,r),l&2048&&zh(r.alternate,r);break;case 24:Qo(a,r),l&2048&&Ih(r.alternate,r);break;default:Qo(a,r)}n=n.sibling}}var Os=8192;function Ps(t,n,a){if(t.subtreeFlags&Os)for(t=t.child;t!==null;)u0(t,n,a),t=t.sibling}function u0(t,n,a){switch(t.tag){case 26:Ps(t,n,a),t.flags&Os&&(t.memoizedState!==null?SE(a,Di,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&gv(a,t)));break;case 5:Ps(t,n,a),t.flags&Os&&(t=t.stateNode,(n&335544128)===n&&gv(a,t));break;case 3:case 4:var r=Di;Di=sl(t.stateNode.containerInfo),Ps(t,n,a),Di=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Os,Os=16777216,Ps(t,n,a),Os=r):Ps(t,n,a));break;case 30:if((t.flags&Os)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,si===null&&(si=new Map),si.set(r,l)}Ps(t,n,a);break;default:Ps(t,n,a)}}function c0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Jo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];xn=r,h0(r,t)}c0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)f0(t),t=t.sibling}function f0(t){switch(t.tag){case 0:case 11:case 15:Jo(t),t.flags&2048&&Ya(9,t,t.return);break;case 3:Jo(t);break;case 12:Jo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Uu(t)):Jo(t);break;default:Jo(t)}}function Uu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];xn=r,h0(r,t)}c0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Ya(8,n,n.return),Uu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Uu(n));break;default:Uu(n)}t=t.sibling}}function h0(t,n){for(;xn!==null;){var a=xn;switch(a.tag){case 0:case 11:case 15:Ya(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Po(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,xn=r;else t:for(a=t;xn!==null;){r=xn;var l=r.sibling,c=r.return;if(e0(r),r===a){xn=null;break t}if(l!==null){l.return=c,xn=l;break t}xn=c}}}var gM={getCacheForType:function(t){var n=Mn(an),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Mn(an).controller.signal}},_M=typeof WeakMap=="function"?WeakMap:Map,Ne=0,Xe=null,xe=null,Me=0,Pe=0,ri=null,ja=!1,Er=!1,Bh=!1,_a=0,$e=0,Wa=0,zs=0,Nu=0,oi=0,Tr=0,$o=null,Wn=null,Fh=!1,Lu=0,d0=0,Ou=1/0,Pu=null,Za=null,Qe=0,Ni=null,Is=null,Ki=0,Hh=0,Gh=null,p0=null,br=null,Ar=null,Rr=null,tl=0,zu=null;function li(){return(Ne&2)!==0&&Me!==0?Me&-Me:Rt.T!==null?Qh():Wt()}function m0(){if(oi===0)if((Me&536870912)===0||_e){var t=vs;vs<<=1,(vs&3932160)===0&&(vs=262144),oi=t}else oi=536870912;return t=En.current,t!==null&&(t.flags|=32),oi}function Cr(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=Z0(oa(t.memoizedProps,a))),Ar===null&&(Ar=[]),Ar.push(n.bind(null,r))}}function Zn(t,n,a){(t===Xe&&(Pe===2||Pe===9)||t.cancelPendingCommit!==null)&&(wr(t,0),Ka(t,Me,oi,!1)),C(t,a),((Ne&2)===0||t!==Xe)&&(t===Xe&&((Ne&2)===0&&(zs|=a),$e===4&&Ka(t,Me,oi,!1)),Qi(t))}function g0(t,n,a){if((Ne&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Da(t,n),l=r?xM(t,n):Xh(t,n,!0),c=r;do{if(l===0){Er&&!r&&Ka(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!vM(a)){l=Xh(t,n,!1),c=!1;continue}if(l===2){if(c=n,t.errorRecoveryDisabledLanes&c)var m=0;else m=t.pendingLanes&-536870913,m=m!==0?m:m&536870912?536870912:0;if(m!==0){n=m;t:{var T=t;l=$o;var L=T.current.memoizedState.isDehydrated;if(L&&(wr(T,m).flags|=256),m=Xh(T,m,!1),m!==2&&m!==6){if(Bh&&!L){T.errorRecoveryDisabledLanes|=c,zs|=c,l=4;break t}c=Wn,Wn=l,c!==null&&(Wn===null?Wn=c:Wn.push.apply(Wn,c))}l=m}if(c=!1,l!==2)continue}}if(l===1){wr(t,0),Ka(t,n,0,!0);break}t:{switch(r=t,c=l,c){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Ka(r,n,oi,!ja);break t;case 2:Wn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(l=Lu+300-G(),10<l)){if(Ka(r,n,oi,!ja),aa(r,0,!0)!==0)break t;Ki=n,r.timeoutHandle=ld(_0.bind(null,r,a,Wn,Pu,Fh,n,oi,zs,Tr,ja,c,"Throttled",-0,0),l);break t}_0(r,a,Wn,Pu,Fh,n,oi,zs,Tr,ja,c,null,-0,0)}}break}while(!0);Qi(t)}function _0(t,n,a,r,l,c,m,T,L,j,at,pt,k,tt){t.timeoutHandle=-1;var Ut=n.subtreeFlags,qt=(c&335544064)===c;if(pt=null,(qt||Ut&8192||(Ut&16785408)===16785408)&&(pt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Gi},si=null,u0(n,c,pt),qt&&(Ut=pt,qt=t.containerInfo,qt=(qt.nodeType===9?qt:qt.ownerDocument).__reactViewTransition,qt!=null&&(Ut.count++,Ut.waitingForViewTransition=!0,Ut=ll.bind(Ut),qt.finished.then(Ut,Ut))),Ut=(c&62914560)===c?Lu-G():(c&4194048)===c?d0-G():0,Ut=ME(pt,Ut),Ut!==null)){Ki=c,t.cancelPendingCommit=Ut(b0.bind(null,t,n,c,a,r,l,m,T,L,j,at,pt,null,k,tt)),Ka(t,c,m,!j);return}b0(t,n,c,a,r,l,m,T,L,j,at,pt)}function vM(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var l=a[r],c=l.getSnapshot;l=l.value;try{if(!ii(c(),l))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ka(t,n,a,r){n=Mo(t,n),n&=~Nu,n&=~zs,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var l=n;0<l;){var c=31-Cn(l),m=1<<c;r[c]=-1,l&=~m}a!==0&&lt(t,a,n)}function Iu(){return(Ne&6)===0?(el(0),!1):!0}function Vh(){if(xe!==null){if(Pe===0)var t=xe.return;else t=xe,fa=Ts=null,Kf(t),mr=null,Bo=0,t=xe;for(;t!==null;)H_(t.alternate,t),t=t.return;xe=null}}function wr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,VM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Ki=0,Vh(),Xe=t,xe=a=ua(t.current,null),Me=n,Pe=0,ri=null,ja=!1,Er=Da(t,n),Bh=!1,Tr=oi=Nu=zs=Wa=$e=0,Wn=$o=null,Fh=!1,_a=Mo(t,n),Yl(),a}function v0(t,n){fe=null,Rt.H=gu,n===pr||n===nu?(n=bg(),Pe=3):n===If?(n=bg(),Pe=4):Pe=n===fh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ri=n,xe===null&&($e=1,_u(t,yi(n,t.current)))}function y0(){var t=En.current;return t===null?!0:(Me&4194048)===Me?Un===null:(Me&62914560)===Me||(Me&536870912)!==0?t===Un:!1}function x0(){var t=Rt.H;return Rt.H=gu,t===null?gu:t}function S0(){var t=Rt.A;return Rt.A=gM,t}function Bu(){$e=4,ja||(Me&4194048)!==Me&&En.current!==null||(Er=!0),(Wa&134217727)===0&&(zs&134217727)===0||Xe===null||Ka(Xe,Me,oi,!1)}function Xh(t,n,a){var r=Ne;Ne|=2;var l=x0(),c=S0();(Xe!==t||Me!==n)&&(Pu=null,wr(t,n)),n=!1;var m=$e;t:do try{if(Pe!==0&&xe!==null){var T=xe,L=ri;switch(Pe){case 8:Vh(),m=6;break t;case 3:case 2:case 9:case 6:En.current===null&&(n=!0);var j=Pe;if(Pe=0,ri=null,Dr(t,T,L,j),a&&Er){m=0;break t}break;default:j=Pe,Pe=0,ri=null,Dr(t,T,L,j)}}yM(),m=$e;break}catch(at){v0(t,at)}while(!0);return n&&t.shellSuspendCounter++,fa=Ts=null,Ne=r,Rt.H=l,Rt.A=c,xe===null&&(Xe=null,Me=0,Yl()),m}function yM(){for(;xe!==null;)M0(xe)}function xM(t,n){var a=Ne;Ne|=2;var r=x0(),l=S0();Xe!==t||Me!==n?(Pu=null,Ou=G()+500,wr(t,n)):Er=Da(t,n);t:do try{if(Pe!==0&&xe!==null){n=xe;var c=ri;e:switch(Pe){case 1:Pe=0,ri=null,Dr(t,n,c,1);break;case 2:case 9:if(Eg(c)){Pe=0,ri=null,E0(n);break}n=function(){Pe!==2&&Pe!==9||Xe!==t||(Pe=7),Qi(t)},c.then(n,n);break t;case 3:Pe=7;break t;case 4:Pe=5;break t;case 7:Eg(c)?(Pe=0,ri=null,E0(n)):(Pe=0,ri=null,Dr(t,n,c,7));break;case 5:var m=null;switch(xe.tag){case 26:m=xe.memoizedState;case 5:case 27:var T=xe;if(m?pv(m):T.stateNode.complete){Pe=0,ri=null;var L=T.sibling;if(L!==null)xe=L;else{var j=T.return;j!==null?(xe=j,Fu(j)):xe=null}break e}}Pe=0,ri=null,Dr(t,n,c,5);break;case 6:Pe=0,ri=null,Dr(t,n,c,6);break;case 8:Vh(),$e=6;break t;default:throw Error(s(462))}}SM();break}catch(at){v0(t,at)}while(!0);return fa=Ts=null,Rt.H=r,Rt.A=l,Ne=a,xe!==null?0:(Xe=null,Me=0,Yl(),$e)}function SM(){for(;xe!==null&&!se();)M0(xe)}function M0(t){var n=B_(t.alternate,t,_a);t.memoizedProps=t.pendingProps,n===null?Fu(t):xe=n}function E0(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=U_(a,n,n.pendingProps,n.type,void 0,Me);break;case 11:n=U_(a,n,n.pendingProps,n.type.render,n.ref,Me);break;case 5:Kf(n);var r=n;r===vn&&(_e?(Ql(r),r.tag===5&&r.stateNode!=null&&(ke=r.stateNode)):(Ql(r),_e=!0));default:H_(a,n),n=xe=hg(n,_a),n=B_(a,n,_a)}t.memoizedProps=t.pendingProps,n===null?Fu(t):xe=n}function Dr(t,n,a,r){fa=Ts=null,Kf(n),mr=null,Bo=0;var l=n.return;try{if(lM(t,l,n,a,Me)){$e=1,_u(t,yi(a,t.current)),xe=null;return}}catch(c){if(l!==null)throw xe=l,c;$e=1,_u(t,yi(a,t.current)),xe=null;return}n.flags&32768?(_e||r===1?t=!0:Er||(Me&536870912)!==0?t=!1:(ja=t=!0,(r===2||r===9||r===3||r===6)&&(r=En.current,r!==null&&r.tag===13&&(r.flags|=16384))),T0(n,t)):Fu(n)}function Fu(t){var n=t;do{if((n.flags&32768)!==0){T0(n,ja);return}t=n.return;var a=hM(n.alternate,n,_a);if(a!==null){xe=a;return}if(n=n.sibling,n!==null){xe=n;return}xe=n=t}while(n!==null);$e===0&&($e=5)}function T0(t,n){do{var a=dM(t.alternate,t);if(a!==null){a.flags&=32767,xe=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){xe=t;return}xe=t=a}while(t!==null);$e=6,xe=null}function b0(t,n,a,r,l,c,m,T,L,j,at,pt){t.cancelPendingCommit=null;do Hu();while(Qe!==0);if((Ne&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===Xe&&(xe=Xe=null,Me=0),Is=n,Ni=t,Ki=a,Gh=l,p0=r,MM(t,n,a,m,T,L,pt)}}function MM(t,n,a,r,l,c,m){var T=n.lanes|n.childLanes;if(Hh=T,T|=Tf,Z(t,a,T,r,l,c),Ar=null,(a&335544064)===a?(Rr=KS(t),r=10262):(Rr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,CM(zt,function(){return jh(),null})):(t.callbackNode=null,t.callbackPriority=0),bu=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Rt.T,Rt.T=null,l=wt.p,wt.p=2,c=Ne,Ne|=4;try{pM(t,n,a)}finally{Ne=c,wt.p=l,Rt.T=r}}Qe=1,bu?br=WM(m,t.containerInfo,Rr,kh,Yh,TM,qh,jh,EM):(kh(),Yh(),qh())}function EM(t){if(Qe!==0){var n=Ni.onRecoverableError;n(t,{componentStack:null})}}function TM(){Qe===3&&(Qe=0,o0(Is,Ni),Qe=4)}function kh(){if(Qe===1){Qe=0;var t=Ni,n=Is,a=Ki,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Rt.T,Rt.T=null;var l=wt.p;wt.p=2;var c=Ne;Ne|=4;try{Ko=Cu=!1,s0(n,t,a),a=sd;var m=ng(t.containerInfo),T=a.focusedElem,L=a.selectionRange;if(m!==T&&T&&T.ownerDocument&&eg(T.ownerDocument.documentElement,T)){if(L!==null&&yf(T)){var j=L.start,at=L.end;if(at===void 0&&(at=j),"selectionStart"in T)T.selectionStart=j,T.selectionEnd=Math.min(at,T.value.length);else{var pt=T.ownerDocument||document,k=pt&&pt.defaultView||window;if(k.getSelection){var tt=k.getSelection(),Ut=T.textContent.length,qt=Math.min(L.start,Ut),he=L.end===void 0?qt:Math.min(L.end,Ut);!tt.extend&&qt>he&&(m=he,he=qt,qt=m);var q=tg(T,qt),B=tg(T,he);if(q&&B&&(tt.rangeCount!==1||tt.anchorNode!==q.node||tt.anchorOffset!==q.offset||tt.focusNode!==B.node||tt.focusOffset!==B.offset)){var $=pt.createRange();$.setStart(q.node,q.offset),tt.removeAllRanges(),qt>he?(tt.addRange($),tt.extend(B.node,B.offset)):($.setEnd(B.node,B.offset),tt.addRange($))}}}}for(pt=[],tt=T;tt=tt.parentNode;)tt.nodeType===1&&pt.push({element:tt,left:tt.scrollLeft,top:tt.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<pt.length;T++){var dt=pt[T];dt.element.scrollLeft=dt.left,dt.element.scrollTop=dt.top}}Br=!!ad,sd=ad=null}finally{Ne=c,wt.p=l,Rt.T=r}}t.current=n,Qe=2}}function Yh(){if(Qe===2){Qe=0;var t=Ni,n=Is,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Rt.T,Rt.T=null;var r=wt.p;wt.p=2;var l=Ne;Ne|=4;try{$_(t,n.alternate,n)}finally{Ne=l,wt.p=r,Rt.T=a}}Qe=3}}function qh(){if(Qe===4||Qe===3){Qe=0;var t=br;br=null,Te();var n=Ni,a=Is,r=Ki,l=p0,c=(r&335544064)===r?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?Qe=5:(Qe=0,Is=Ni=null,A0(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(Za=null),Bt(r),a=a.stateNode,qe&&typeof qe.onCommitFiberRoot=="function")try{qe.onCommitFiberRoot(be,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=Rt.T,c=wt.p,wt.p=2,Rt.T=null;try{for(var m=n.onRecoverableError,T=0;T<l.length;T++){var L=l[T];m(L.value,{componentStack:L.stack})}}finally{Rt.T=a,wt.p=c}}if(l=Ar,m=Rr,Rr=null,l!==null&&(Ar=null,m===null&&(m=[]),t!==null))for(L=0;L<l.length;L++)a=(0,l[L])(m),a!==void 0&&t.finished.finally(a);(Ki&3)!==0&&Hu(),Qi(n),c=n.pendingLanes,(r&261930)!==0&&(c&42)!==0?n===zu?tl++:(tl=0,zu=n):(tl=0,zu=null),el(0)}}function A0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Po(n)))}function Hu(){return br!==null&&(br.skipTransition(),br=null),kh(),Yh(),qh(),jh()}function jh(){if(Qe!==5)return!1;var t=Ni,n=Hh;Hh=0;var a=Bt(Ki),r=Rt.T,l=wt.p;try{wt.p=32>a?32:a,Rt.T=null,a=Gh,Gh=null;var c=Ni,m=Ki;if(Qe=0,Is=Ni=null,Ki=0,(Ne&6)!==0)throw Error(s(331));var T=Ne;if(Ne|=4,f0(c.current),l0(c,c.current,m,a),Ne=T,el(0,!1),qe&&typeof qe.onPostCommitFiberRoot=="function")try{qe.onPostCommitFiberRoot(be,c)}catch{}return!0}finally{wt.p=l,Rt.T=r,A0(t,n)}}function R0(t,n,a){n=yi(a,n),n=ch(t.stateNode,n,2),t=Ga(t,n,2),t!==null&&(C(t,2),Qi(t))}function ze(t,n,a){if(t.tag===3)R0(t,t,a);else for(;n!==null;){if(n.tag===3){R0(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Za===null||!Za.has(r))){t=yi(a,t),a=E_(2),r=Ga(n,a,2),r!==null&&(T_(a,r,n,t),C(r,2),Qi(r));break}}n=n.return}}function Wh(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new _M;var l=new Set;r.set(n,l)}else l=r.get(n),l===void 0&&(l=new Set,r.set(n,l));l.has(a)||(Bh=!0,l.add(a),t=bM.bind(null,t,n,a),n.then(t,t))}function bM(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Xe===t&&(Me&a)===a&&(($e===4||$e===3&&(Me&62914560)===Me&&300>G()-Lu)&&(Ne&2)===0?wr(t,0):Nu|=a,Tr===Me&&(Tr=0)),Qi(t)}function C0(t,n){n===0&&(n=Ll()),t=Ss(t,n),t!==null&&(C(t,n),Qi(t))}function AM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),C0(t,a)}function RM(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),C0(t,a)}function CM(t,n){return Pt(t,n)}var Ur=null,Nr=null,Zh=!1,Gu=!1,Kh=!1,Qa=0;function Qi(t){t!==Nr&&t.next===null&&(Nr===null?Ur=Nr=t:Nr=Nr.next=t),Gu=!0,Zh||(Zh=!0,DM())}function el(t,n){if(!Kh&&Gu){Kh=!0;do for(var a=!1,r=Ur;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var c=0;else{var m=r.suspendedLanes,T=r.pingedLanes;c=(1<<31-Cn(42|t)+1)-1,c&=l&~(m&~T),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,N0(r,c))}else c=Me,c=aa(r,r===Xe?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||Da(r,c)||(a=!0,N0(r,c));r=r.next}while(a);Kh=!1}}function wM(){w0()}function w0(){Gu=Zh=!1;var t=0;Qa!==0&&GM()&&(t=Qa);for(var n=G(),a=null,r=Ur;r!==null;){var l=r.next,c=D0(r,n);c===0?(r.next=null,a===null?Ur=l:a.next=l,l===null&&(Nr=a)):(a=r,(t!==0||(c&3)!==0)&&(Gu=!0)),r=l}Qe!==0&&Qe!==5||el(t),Qa!==0&&(Qa=0)}function D0(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var m=31-Cn(c),T=1<<m,L=l[m];L===-1?((T&a)===0||(T&r)!==0)&&(l[m]=tf(T,n)):L<=n&&(t.expiredLanes|=T),c&=~T}if(n=Xe,a=Me,a=aa(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Pe===2||Pe===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&ie(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Da(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&ie(r),Bt(a)){case 2:case 8:a=yt;break;case 32:a=zt;break;case 268435456:a=ue;break;default:a=zt}return r=U0.bind(null,t),a=Pt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&ie(r),t.callbackPriority=2,t.callbackNode=null,2}function U0(t,n){if(Qe!==0&&Qe!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Hu()&&t.callbackNode!==a)return null;var r=Me;return r=aa(t,t===Xe?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(g0(t,r,n),D0(t,G()),t.callbackNode!=null&&t.callbackNode===a?U0.bind(null,t):null)}function N0(t,n){if(Hu())return null;g0(t,n,!0)}function DM(){XM(function(){(Ne&6)!==0?Pt(ut,wM):w0()})}function Qh(){if(Qa===0){var t=Rs;t===0&&(t=_s,_s<<=1,(_s&261888)===0&&(_s=256)),Qa=t}return Qa}function L0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Il(t)}function UM(t,n,a,r,l){if(n==="submit"&&a&&a.stateNode===l){var c=L0((l[Ft]||null).action),m=r.submitter;m&&(n=(n=m[Ft]||null)?L0(n.formAction):m.getAttribute("formAction"),n!==null&&(c=n,m=null));var T=new Gl("action","action",null,r,l);t.push({event:T,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Qa!==0){var L=new FormData(l,m);sh(a,{pending:!0,data:L,method:l.method,action:c},null,L)}}else typeof c=="function"&&(T.preventDefault(),L=new FormData(l,m),sh(a,{pending:!0,data:L,method:l.method,action:c},c,L))},currentTarget:l}]})}}for(var Jh=0;Jh<Ef.length;Jh++){var $h=Ef[Jh],NM=$h.toLowerCase(),LM=$h[0].toUpperCase()+$h.slice(1);Ci(NM,"on"+LM)}Ci(sg,"onAnimationEnd"),Ci(rg,"onAnimationIteration"),Ci(og,"onAnimationStart"),Ci("dblclick","onDoubleClick"),Ci("focusin","onFocus"),Ci("focusout","onBlur"),Ci(VS,"onTransitionRun"),Ci(XS,"onTransitionStart"),Ci(kS,"onTransitionCancel"),Ci(lg,"onTransitionEnd"),Pn("onMouseEnter",["mouseout","mouseover"]),Pn("onMouseLeave",["mouseout","mouseover"]),Pn("onPointerEnter",["pointerout","pointerover"]),Pn("onPointerLeave",["pointerout","pointerover"]),Dn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Dn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Dn("onBeforeInput",["compositionend","keypress","textInput","paste"]),Dn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Dn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Dn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var nl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),OM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(nl));function O0(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],l=r.event;r=r.listeners;t:{var c=void 0;if(n)for(var m=r.length-1;0<=m;m--){var T=r[m],L=T.instance,j=T.currentTarget;if(T=T.listener,L!==c&&l.isPropagationStopped())break t;c=T,l.currentTarget=j;try{c(l)}catch(at){kl(at)}l.currentTarget=null,c=L}else for(m=0;m<r.length;m++){if(T=r[m],L=T.instance,j=T.currentTarget,T=T.listener,L!==c&&l.isPropagationStopped())break t;c=T,l.currentTarget=j;try{c(l)}catch(at){kl(at)}l.currentTarget=null,c=L}}}}function Se(t,n){var a=n[Oe];a===void 0&&(a=n[Oe]=new Set);var r=t+"__bubble";a.has(r)||(P0(n,t,2,!1),a.add(r))}function td(t,n,a){var r=0;n&&(r|=4),P0(a,t,r,n)}var Vu="_reactListening"+Math.random().toString(36).slice(2);function ed(t){if(!t[Vu]){t[Vu]=!0,Ua.forEach(function(a){a!=="selectionchange"&&(OM.has(a)||td(a,!1,t),td(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Vu]||(n[Vu]=!0,td("selectionchange",!1,n))}}function P0(t,n,a,r){switch(Tv(n)){case 2:var l=AE;break;case 8:l=RE;break;default:l=Sd}a=l.bind(null,n,a,t),l=void 0,!uf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(n,a,{capture:!0,passive:l}):t.addEventListener(n,a,!0):l!==void 0?t.addEventListener(n,a,{passive:l}):t.addEventListener(n,a,!1)}function nd(t,n,a,r,l){var c=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var m=r.tag;if(m===3||m===4){var T=r.stateNode.containerInfo;if(T===l)break;if(m===4)for(m=r.return;m!==null;){var L=m.tag;if((L===3||L===4)&&m.stateNode.containerInfo===l)return;m=m.return}for(;T!==null;){if(m=cn(T),m===null)return;if(L=m.tag,L===5||L===6||L===26||L===27){r=c=m;continue t}T=T.parentNode}}r=r.return}Pm(function(){var j=c,at=of(a),pt=[];t:{var k=ug.get(t);if(k!==void 0){var tt=Gl,Ut=t;switch(t){case"keypress":if(Fl(a)===0)break t;case"keydown":case"keyup":tt=vS;break;case"focusin":Ut="focus",tt=df;break;case"focusout":Ut="blur",tt=df;break;case"beforeblur":case"afterblur":tt=df;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":tt=Bm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":tt=rS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":tt=ES;break;case sg:case rg:case og:tt=uS;break;case lg:tt=bS;break;case"scroll":case"scrollend":tt=aS;break;case"wheel":tt=RS;break;case"copy":case"cut":case"paste":tt=fS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":tt=Hm;break;case"submit":tt=SS;break;case"toggle":case"beforetoggle":tt=wS}var qt=(n&4)!==0,he=!qt&&(t==="scroll"||t==="scrollend"),q=qt?k!==null?k+"Capture":null:k;qt=[];for(var B=j,$;B!==null;){var dt=B;if($=dt.stateNode,dt=dt.tag,dt!==5&&dt!==26&&dt!==27||$===null||q===null||(dt=To(B,q),dt!=null&&qt.push(il(B,dt,$))),he)break;B=B.return}0<qt.length&&(k=new tt(k,Ut,null,a,at),pt.push({event:k,listeners:qt}))}}if((n&7)===0){t:{if(tt=t==="mouseover"||t==="pointerover",k=t==="mouseout"||t==="pointerout",tt&&a!==rf&&(Ut=a.relatedTarget||a.fromElement)&&(cn(Ut)||Ut[ge]))break t;(k||tt)&&(Ut=at.window===at?at:(tt=at.ownerDocument)?tt.defaultView||tt.parentWindow:window,k?(tt=a.relatedTarget||a.toElement,k=j,tt=tt?cn(tt):null,tt!==null&&(he=f(tt),qt=tt.tag,tt!==he||qt!==5&&qt!==27&&qt!==6)&&(tt=null)):(k=null,tt=j),k!==tt&&(qt=Bm,dt="onMouseLeave",q="onMouseEnter",B="mouse",(t==="pointerout"||t==="pointerover")&&(qt=Hm,dt="onPointerLeave",q="onPointerEnter",B="pointer"),he=k==null?Ut:fn(k),$=tt==null?Ut:fn(tt),Ut=new qt(dt,B+"leave",k,a,at),Ut.target=he,Ut.relatedTarget=$,dt=null,cn(at)===j&&(qt=new qt(q,B+"enter",tt,a,at),qt.target=$,qt.relatedTarget=he,dt=qt),he=dt,qt=k&&tt?F(k,tt,PM):null,k!==null&&z0(pt,Ut,k,qt,!1),tt!==null&&he!==null&&z0(pt,he,tt,qt,!0)))}t:{if(k=j?fn(j):window,tt=k.nodeName&&k.nodeName.toLowerCase(),tt==="select"||tt==="input"&&k.type==="file")var Yt=Wm;else if(qm(k))if(Zm)Yt=FS;else{Yt=IS;var Ee=zS}else tt=k.nodeName,!tt||tt.toLowerCase()!=="input"||k.type!=="checkbox"&&k.type!=="radio"?j&&sf(j.elementType)&&(Yt=Wm):Yt=BS;if(Yt&&(Yt=Yt(t,j))){jm(pt,Yt,a,at);break t}Ee&&Ee(t,k,j)}switch(Ee=j?fn(j):window,t){case"focusin":(qm(Ee)||Ee.contentEditable==="true")&&(rr=Ee,xf=j,No=null);break;case"focusout":No=xf=rr=null;break;case"mousedown":Sf=!0;break;case"contextmenu":case"mouseup":case"dragend":Sf=!1,ig(pt,a,at);break;case"selectionchange":if(GS)break;case"keydown":case"keyup":ig(pt,a,at)}var Jt;if(mf)t:{switch(t){case"compositionstart":var re="onCompositionStart";break t;case"compositionend":re="onCompositionEnd";break t;case"compositionupdate":re="onCompositionUpdate";break t}re=void 0}else sr?km(t,a)&&(re="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(re="onCompositionStart");re&&(Gm&&a.locale!=="ko"&&(sr||re!=="onCompositionStart"?re==="onCompositionEnd"&&sr&&(Jt=zm()):(Na=at,cf="value"in Na?Na.value:Na.textContent,sr=!0)),Ee=Xu(j,re),0<Ee.length&&(re=new Fm(re,t,null,a,at),pt.push({event:re,listeners:Ee}),Jt?re.data=Jt:(Jt=Ym(a),Jt!==null&&(re.data=Jt)))),(Jt=US?NS(t,a):LS(t,a))&&(re=Xu(j,"onBeforeInput"),0<re.length&&(Ee=new Fm("onBeforeInput","beforeinput",null,a,at),pt.push({event:Ee,listeners:re}),Ee.data=Jt)),UM(pt,t,j,a,at)}O0(pt,n)})}function il(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Xu(t,n){for(var a=n+"Capture",r=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=To(t,a),l!=null&&r.unshift(il(t,l,c)),l=To(t,n),l!=null&&r.push(il(t,l,c))),t.tag===3)return r;t=t.return}return[]}function PM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function z0(t,n,a,r,l){for(var c=n._reactName,m=[];a!==null&&a!==r;){var T=a,L=T.alternate,j=T.stateNode;if(T=T.tag,L!==null&&L===r)break;T!==5&&T!==26&&T!==27||j===null||(L=j,l?(j=To(a,c),j!=null&&m.unshift(il(a,j,L))):l||(j=To(a,c),j!=null&&m.push(il(a,j,L)))),a=a.return}m.length!==0&&t.push({event:n,listeners:m})}var zM=/\r\n?/g,IM=/\u0000|\uFFFD/g;function I0(t){return(typeof t=="string"?t:""+t).replace(zM,`
`).replace(IM,"")}function B0(t,n){return n=I0(n),I0(t)===n}function Ie(t,n,a,r,l,c){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||nr(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&nr(t,""+r);else return;break;case"className":zl(t,"class",r);break;case"tabIndex":zl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":zl(t,a,r);break;case"style":Lm(t,r,c);return;case"data":if(n!=="object"){zl(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Il(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&Ie(t,n,"name",l.name,l,null),Ie(t,n,"formEncType",l.formEncType,l,null),Ie(t,n,"formMethod",l.formMethod,l,null),Ie(t,n,"formTarget",l.formTarget,l,null)):(Ie(t,n,"encType",l.encType,l,null),Ie(t,n,"method",l.method,l,null),Ie(t,n,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Il(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Gi);return;case"onScroll":r!=null&&Se("scroll",t);return;case"onScrollEnd":r!=null&&Se("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Il(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Se("beforetoggle",t),Se("toggle",t),Pl(t,"popover",r);break;case"xlinkActuate":sa(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":sa(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":sa(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":sa(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":sa(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":sa(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":sa(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":sa(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":sa(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Pl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=nS.get(a)||a,Pl(t,a,r);else return}Ue=!0}function id(t,n,a,r,l,c){switch(a){case"style":Lm(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")nr(t,r);else if(typeof r=="number"||typeof r=="bigint")nr(t,""+r);else return;break;case"onScroll":r!=null&&Se("scroll",t);return;case"onScrollEnd":r!=null&&Se("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Gi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!On.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),c=a.slice(2,l?a.length-7:void 0),n=t[Ft]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,l),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,r,l);break t}Ue=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Pl(t,a,r)}return}Ue=!0}function An(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Se("error",t),Se("load",t);var r=!1,l=!1,c;for(c in a)if(a.hasOwnProperty(c)){var m=a[c];if(m!=null)switch(c){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ie(t,n,c,m,a,null)}}l&&Ie(t,n,"srcSet",a.srcSet,a,null),r&&Ie(t,n,"src",a.src,a,null);return;case"input":Se("invalid",t);var T=c=m=l=null,L=null,j=null;for(r in a)if(a.hasOwnProperty(r)){var at=a[r];if(at!=null)switch(r){case"name":l=at;break;case"type":m=at;break;case"checked":L=at;break;case"defaultChecked":j=at;break;case"value":c=at;break;case"defaultValue":T=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(s(137,n));break;default:Ie(t,n,r,at,a,null)}}wm(t,c,T,L,j,m,l,!1);return;case"select":Se("invalid",t),r=m=c=null;for(l in a)if(a.hasOwnProperty(l)&&(T=a[l],T!=null))switch(l){case"value":c=T;break;case"defaultValue":m=T;break;case"multiple":r=T;default:Ie(t,n,l,T,a,null)}n=c,a=m,t.multiple=!!r,n!=null?er(t,!!r,n,!1):a!=null&&er(t,!!r,a,!0);return;case"textarea":Se("invalid",t),c=l=r=null;for(m in a)if(a.hasOwnProperty(m)&&(T=a[m],T!=null))switch(m){case"value":r=T;break;case"defaultValue":l=T;break;case"children":c=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(s(91));break;default:Ie(t,n,m,T,a,null)}Um(t,r,l,c);return;case"option":for(L in a)if(a.hasOwnProperty(L)&&(r=a[L],r!=null))switch(L){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Ie(t,n,L,r,a,null)}return;case"dialog":Se("beforetoggle",t),Se("toggle",t),Se("cancel",t),Se("close",t);break;case"iframe":case"object":Se("load",t);break;case"video":case"audio":for(r=0;r<nl.length;r++)Se(nl[r],t);break;case"image":Se("error",t),Se("load",t);break;case"details":Se("toggle",t);break;case"embed":case"source":case"link":Se("error",t),Se("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(j in a)if(a.hasOwnProperty(j)&&(r=a[j],r!=null))switch(j){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ie(t,n,j,r,a,null)}return;default:if(sf(n)){for(at in a)a.hasOwnProperty(at)&&(r=a[at],r!==void 0&&id(t,n,at,r,a,void 0));return}}for(T in a)a.hasOwnProperty(T)&&(r=a[T],r!=null&&Ie(t,n,T,r,a,null))}var BM={};function FM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,m=null,T=null,L=null,j=null,at=null;for(tt in a){var pt=a[tt];if(a.hasOwnProperty(tt)&&pt!=null)switch(tt){case"checked":break;case"value":break;case"defaultValue":L=pt;default:r.hasOwnProperty(tt)||Ie(t,n,tt,null,r,pt)}}for(var k in r){var tt=r[k];if(pt=a[k],r.hasOwnProperty(k)&&(tt!=null||pt!=null))switch(k){case"type":tt!==pt&&(Ue=!0),c=tt;break;case"name":tt!==pt&&(Ue=!0),l=tt;break;case"checked":tt!==pt&&(Ue=!0),j=tt;break;case"defaultChecked":tt!==pt&&(Ue=!0),at=tt;break;case"value":tt!==pt&&(Ue=!0),m=tt;break;case"defaultValue":tt!==pt&&(Ue=!0),T=tt;break;case"children":case"dangerouslySetInnerHTML":if(tt!=null)throw Error(s(137,n));break;default:tt!==pt&&Ie(t,n,k,tt,r,pt)}}nf(t,m,T,L,j,at,c,l);return;case"select":tt=m=T=k=null;for(c in a)if(L=a[c],a.hasOwnProperty(c)&&L!=null)switch(c){case"value":break;case"multiple":tt=L;default:r.hasOwnProperty(c)||Ie(t,n,c,null,r,L)}for(l in r)if(c=r[l],L=a[l],r.hasOwnProperty(l)&&(c!=null||L!=null))switch(l){case"value":c!==L&&(Ue=!0),k=c;break;case"defaultValue":c!==L&&(Ue=!0),T=c;break;case"multiple":c!==L&&(Ue=!0),m=c;default:c!==L&&Ie(t,n,l,c,r,L)}n=T,a=m,r=tt,k!=null?er(t,!!a,k,!1):!!r!=!!a&&(n!=null?er(t,!!a,n,!0):er(t,!!a,a?[]:"",!1));return;case"textarea":tt=k=null;for(T in a)if(l=a[T],a.hasOwnProperty(T)&&l!=null&&!r.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:Ie(t,n,T,null,r,l)}for(m in r)if(l=r[m],c=a[m],r.hasOwnProperty(m)&&(l!=null||c!=null))switch(m){case"value":l!==c&&(Ue=!0),k=l;break;case"defaultValue":l!==c&&(Ue=!0),tt=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==c&&Ie(t,n,m,l,r,c)}Dm(t,k,tt);return;case"option":for(var Ut in a)if(k=a[Ut],a.hasOwnProperty(Ut)&&k!=null&&!r.hasOwnProperty(Ut))switch(Ut){case"selected":t.selected=!1;break;default:Ie(t,n,Ut,null,r,k)}for(L in r)if(k=r[L],tt=a[L],r.hasOwnProperty(L)&&k!==tt&&(k!=null||tt!=null))switch(L){case"selected":k!==tt&&(Ue=!0),t.selected=k&&typeof k!="function"&&typeof k!="symbol";break;default:Ie(t,n,L,k,r,tt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var qt in a)k=a[qt],a.hasOwnProperty(qt)&&k!=null&&!r.hasOwnProperty(qt)&&Ie(t,n,qt,null,r,k);for(j in r)if(k=r[j],tt=a[j],r.hasOwnProperty(j)&&k!==tt&&(k!=null||tt!=null))switch(j){case"children":case"dangerouslySetInnerHTML":if(k!=null)throw Error(s(137,n));break;default:Ie(t,n,j,k,r,tt)}return;default:if(sf(n)){for(var he in a)k=a[he],a.hasOwnProperty(he)&&k!==void 0&&!r.hasOwnProperty(he)&&id(t,n,he,void 0,r,k);for(at in r)k=r[at],tt=a[at],!r.hasOwnProperty(at)||k===tt||k===void 0&&tt===void 0||id(t,n,at,k,r,tt);return}}for(var q in a)k=a[q],a.hasOwnProperty(q)&&k!=null&&!r.hasOwnProperty(q)&&Ie(t,n,q,null,r,k);for(pt in r)k=r[pt],tt=a[pt],!r.hasOwnProperty(pt)||k===tt||k==null&&tt==null||Ie(t,n,pt,k,r,tt)}function F0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function HM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var l=a[r],c=l.transferSize,m=l.initiatorType,T=l.duration;if(c&&T&&F0(m)){for(m=0,T=l.responseEnd,r+=1;r<a.length;r++){var L=a[r],j=L.startTime;if(j>T)break;var at=L.transferSize,pt=L.initiatorType;at&&F0(pt)&&(L=L.responseEnd,m+=at*(L<T?1:(T-j)/(L-j)))}if(--r,n+=8*(c+m)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var ad=null,sd=null;function al(t){return t.nodeType===9?t:t.ownerDocument}function H0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function G0(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function V0(t,n,a,r){return a=al(a).createElement(t),a[Qt]=r,a[Ft]=n,An(a,t,n),ce(a),a}function rd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var od=null;function GM(){var t=window.event;return t&&t.type==="popstate"?t===od?!1:(od=t,!0):(od=null,!1)}var ld=typeof setTimeout=="function"?setTimeout:void 0,VM=typeof clearTimeout=="function"?clearTimeout:void 0,X0=typeof Promise=="function"?Promise:void 0,k0=typeof requestAnimationFrame=="function"?requestAnimationFrame:ld,XM=typeof queueMicrotask=="function"?queueMicrotask:typeof X0<"u"?function(t){return X0.resolve(null).then(t).catch(kM)}:ld;function kM(t){setTimeout(function(){throw t})}function Ja(t){return t==="head"}function Y0(t,n){var a=n,r=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(l),Fr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")gd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,gd(a);for(var c=a.firstChild;c;){var m=c.nextSibling,T=c.nodeName;c[jt]||T==="SCRIPT"||T==="STYLE"||T==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=m}}else a==="body"&&gd(t.ownerDocument.body);a=l}while(a);Fr(n)}function q0(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function j0(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var l=r=0;l<n.length;l++){var c=n[l];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function W0(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function YM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function ud(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return YM(n,a,t)}function qM(t){return t.documentElement.clientHeight}function jM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function WM(t,n,a,r,l,c,m,T,L){var j=n.nodeType===9?n:n.ownerDocument;try{var at=j.startViewTransition({update:function(){var k=j.defaultView,tt=k.navigation&&k.navigation.transition,Ut=j.fonts.status;r();var qt=[];if(Ut==="loaded"&&(qM(j),j.fonts.status==="loading"&&qt.push(j.fonts.ready)),Ut=qt.length,t!==null)for(var he=t.suspenseyImages,q=0,B=0;B<he.length;B++){var $=he[B];if(!$.complete){var dt=$.getBoundingClientRect();if(0<dt.bottom&&0<dt.right&&dt.top<k.innerHeight&&dt.left<k.innerWidth){if(q+=mv($),q>qu){qt.length=Ut;break}$=new Promise(jM.bind($)),qt.push($)}}}if(0<qt.length)return k=Promise.race([Promise.all(qt),new Promise(function(Yt){return setTimeout(Yt,500)})]).then(l,l),(tt?Promise.allSettled([tt.finished,k]):k).then(c,c);if(l(),tt)return tt.finished.then(c,c);c()},types:a});j.__reactViewTransition=at;var pt=[];return at.ready.then(function(){for(var k=j.documentElement.getAnimations({subtree:!0}),tt=0;tt<k.length;tt++){var Ut=k[tt],qt=Ut.effect,he=qt.pseudoElement;if(he!=null&&he.startsWith("::view-transition")){pt.push(Ut),Ut=qt.getKeyframes();for(var q=he=void 0,B=!0,$=0;$<Ut.length;$++){var dt=Ut[$],Yt=dt.width;if(he===void 0)he=Yt;else if(he!==Yt){B=!1;break}if(Yt=dt.height,q===void 0)q=Yt;else if(q!==Yt){B=!1;break}delete dt.width,delete dt.height,dt.transform==="none"&&delete dt.transform}B&&he!==void 0&&q!==void 0&&(qt.setKeyframes(Ut),B=getComputedStyle(qt.target,qt.pseudoElement),B.width!==he||B.height!==q)&&(B=Ut[0],B.width=he,B.height=q,B=Ut[Ut.length-1],B.width=he,B.height=q,qt.setKeyframes(Ut))}}m()},function(k){j.__reactViewTransition===at&&(j.__reactViewTransition=null);try{if(typeof k=="object"&&k!==null)switch(k.name){case"InvalidStateError":(k.message==="View transition was skipped because document visibility state is hidden."||k.message==="Skipping view transition because document visibility state has become hidden."||k.message==="Skipping view transition because viewport size changed."||k.message==="Transition was aborted because of invalid state")&&(k=null)}k!==null&&L(k)}finally{r(),l(),m()}}),at.finished.finally(function(){for(var k=0;k<pt.length;k++)pt[k].cancel();j.__reactViewTransition===at&&(j.__reactViewTransition=null),T()}),at}catch{return r(),l(),m(),null}}function Bs(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Bs.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:P({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Bs.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],l=0;l<a.length;l++){var c=a[l].effect;c!==null&&c.target===t&&c.pseudoElement===n&&r.push(a[l])}return r},Bs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Z0(t){return{name:t,group:new Bs("group",t),imagePair:new Bs("image-pair",t),old:new Bs("old",t),new:new Bs("new",t)}}function ui(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ui.prototype.addEventListener=function(t,n,a){var r=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(Q0(c,t,n,a)===-1){var m=this,T=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(T=function(L){m.removeEventListener(t,n,a),typeof n=="function"?n.call(this,L):n.handleEvent(L)}),r!==null&&(l=m.removeEventListener.bind(m,t,n,a),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=Lr(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:T,cleanup:l}),g(this._fragmentFiber.child,!1,ZM,t,T,r)}this._eventListeners=c}};function ZM(t,n,a,r){return y(t).addEventListener(n,a,r),!1}ui.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=Q0(r,t,n,a),n!==-1)){var l=r[n];a=l.attachedListener;var c=l.cleanup;l=Lr(l.optionsOrUseCapture),g(this._fragmentFiber.child,!1,KM,t,a,l),r.splice(n,1),c!==null&&c()}};function KM(t,n,a,r){return y(t).removeEventListener(n,a,r),!1}function Lr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function K0(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Q0(t,n,a,r){if(t.length===0)return-1;r=K0(r);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===n&&c.listener===a&&K0(c.optionsOrUseCapture)===r)return l}return-1}ui.prototype.dispatchEvent=function(t){var n=S(this._fragmentFiber);if(n===null)return!0;n=y(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var c=a[l];r.addEventListener(c.type,c.attachedListener,Lr(c.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(l=0;l<a.length;l++)c=a[l],r.removeEventListener(c.type,c.attachedListener,Lr(c.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},ui.prototype.focus=function(t){g(this._fragmentFiber.child,!0,J0,t,void 0,void 0)};function J0(t,n){return t.tag===6?!1:(t=y(t),lE(t,n))}ui.prototype.focusLast=function(t){var n=[];g(this._fragmentFiber.child,!0,cd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!J0(n[a],t);a--);};function cd(t,n){return n.push(t),!1}ui.prototype.blur=function(){var t=S(this._fragmentFiber);t!==null&&(t=y(t),t=al(t).activeElement,t!==null&&g(this._fragmentFiber.child,!1,QM,t,void 0,void 0))};function QM(t,n){return t.tag===6?!1:(t=y(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ui.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),g(this._fragmentFiber.child,!1,JM,t,void 0,void 0)};function JM(t,n){return t.tag===6||(t=y(t),n.observe(t)),!1}ui.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),g(this._fragmentFiber.child,!1,$M,t,void 0,void 0);for(var a=n=0;a<Li.length;a++){var r=Li[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Li[n++]=r}Li.length=n}};function $M(t,n){return t.tag===6||(t=y(t),n.unobserve(t)),!1}var Li=[],fd=!1;function tE(t,n,a){Li.push({fragmentInstance:t,observer:n,instance:a}),fd||(fd=!0,uE(function(){fd=!1;var r=Li;Li=[];for(var l=0;l<r.length;l++){var c=r[l];c.observer.unobserve(c.instance)}}))}ui.prototype.getClientRects=function(){var t=[];return g(this._fragmentFiber.child,!1,eE,t,void 0,void 0),t};function eE(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=y(t),n.push.apply(n,t.getClientRects());return!1}ui.prototype.getRootNode=function(t){var n=S(this._fragmentFiber);return n===null?this:y(n).getRootNode(t)},ui.prototype.compareDocumentPosition=function(t){var n=S(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,cd,a,void 0,void 0);var r=y(n);if(a.length===0){if(a=r,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var l=r=a.compareDocumentPosition(t);return a===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=y(a).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=y(a[0]),l=y(a[a.length-1]);var c=M(this._fragmentFiber)?n.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var m=n.compareDocumentPosition(t),T=l.compareDocumentPosition(t),L=m&Node.DOCUMENT_POSITION_CONTAINED_BY||T&Node.DOCUMENT_POSITION_CONTAINED_BY;return T=r&&c&&m&Node.DOCUMENT_POSITION_FOLLOWING&&T&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||c&&l===t||L||T?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:m,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||nE(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function nE(t,n,a,r,l){var c=cn(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=n,n=S(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=F(a,c,et),n===null?n=!1:(g(n,!0,z,c,a),c=x,x=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===r)&&(n=F(r,c,et),n===null?n=!1:(g(n,!0,U,c,r),c=x,O=x=null,n=c!==null)),n):!1}function $0(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ui.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,cd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=E(this._fragmentFiber);if(r=a?r[1]||r[0]||S(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=y(r),$0(t,a);return}if(r=y(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var l=n[r];l.tag===6?(l=y(l),$0(l,a)):y(l).scrollIntoView(t),r+=a?-1:1}};function iE(t,n){return t=y(t),tv(t,n),!1}function tv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function ev(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var l=a[r];t.addEventListener(l.type,l.attachedListener,Lr(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var m=0,T=0;T<Li.length;T++){var L=Li[T];(L.fragmentInstance!==n||L.observer!==c||L.instance!==t)&&(Li[m++]=L)}Li.length=m,c.observe(t)}),tv(t,n))}function aE(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var l=a[r];t.removeEventListener(l.type,l.attachedListener,Lr(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?tE(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function hd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":hd(a),Ae(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function sE(t,n,a,r){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[jt])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Ti(t.nextSibling),t===null)break}return null}function rE(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ti(t.nextSibling),t===null))return null;return t}function nv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ti(t.nextSibling),t===null))return null;return t}function dd(t){return t.data==="$?"||t.data==="$~"}function pd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function oE(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Ti(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var md=null;function iv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Ti(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function av(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function lE(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function uE(t){k0(function(){k0(function(n){return t(n)})})}function sv(t,n,a){switch(n=al(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function rv(t,n,a){for(var r in a){var l=a[r];a.hasOwnProperty(r)&&l!=null&&Ie(t,n,r,null,BM,l)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Gi&&(t.onclick=null),Ae(t)}function gd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ae(t)}var bi=new Map,ov=new Set;function sl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var va=wt.d;wt.d={f:cE,r:fE,D:hE,C:dE,L:pE,m:mE,X:_E,S:gE,M:vE};function cE(){var t=va.f(),n=Iu();return t||n}function fE(t){var n=ti(t);n!==null&&n.tag===5&&n.type==="form"?u_(n):va.r(t)}var Or=typeof document>"u"?null:document;function lv(t,n,a){var r=Or;if(r&&typeof n=="string"&&n){var l=_i(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),ov.has(l)||(ov.add(l),t={rel:t,crossOrigin:a,href:n},r.querySelector(l)===null&&(n=r.createElement("link"),An(n,"link",t),ce(n),r.head.appendChild(n)))}}function hE(t){va.D(t),lv("dns-prefetch",t,null)}function dE(t,n){va.C(t,n),lv("preconnect",t,n)}function pE(t,n,a){va.L(t,n,a);var r=Or;if(r&&t&&n){var l='link[rel="preload"][as="'+_i(n)+'"]';n==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+_i(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+_i(a.imageSizes)+'"]')):l+='[href="'+_i(t)+'"]';var c=l;switch(n){case"style":c=Pr(t);break;case"script":c=zr(t)}if(!(bi.has(c)||(t=P({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),bi.set(c,t),r.querySelector(l)!==null||n==="style"&&r.querySelector(rl(c))||n==="script"&&r.querySelector(ol(c))))){var m=r.createElement("link");An(m,"link",t),n==="style"&&(m[kn]=!0,m.onload=m.onerror=function(){ei(m)}),ce(m),r.head.appendChild(m)}}}function mE(t,n){va.m(t,n);var a=Or;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+_i(r)+'"][href="'+_i(t)+'"]',c=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=zr(t)}if(!bi.has(c)&&(t=P({rel:"modulepreload",href:t},n),bi.set(c,t),a.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(ol(c)))return}r=a.createElement("link"),An(r,"link",t),ce(r),a.head.appendChild(r)}}}function gE(t,n,a){va.S(t,n,a);var r=Or;if(r&&t){var l=gi(r).hoistableStyles,c=Pr(t);n=n||"default";var m=l.get(c);if(!m){var T={loading:0,preload:null};if(m=r.querySelector(rl(c)))T.loading=5;else{t=P({rel:"stylesheet",href:t,"data-precedence":n},a),(a=bi.get(c))&&_d(t,a);var L=m=r.createElement("link");ce(L),An(L,"link",t),L._p=new Promise(function(j,at){L.onload=j,L.onerror=at}),L.addEventListener("load",function(){T.loading|=1}),L.addEventListener("error",function(){T.loading|=2}),T.loading|=4,ku(m,n,r)}m={type:"stylesheet",instance:m,count:1,state:T},l.set(c,m)}}}function _E(t,n){va.X(t,n);var a=Or;if(a&&t){var r=gi(a).hoistableScripts,l=zr(t),c=r.get(l);c||(c=a.querySelector(ol(l)),c||(t=P({src:t,async:!0},n),(n=bi.get(l))&&vd(t,n),c=a.createElement("script"),ce(c),An(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function vE(t,n){va.M(t,n);var a=Or;if(a&&t){var r=gi(a).hoistableScripts,l=zr(t),c=r.get(l);c||(c=a.querySelector(ol(l)),c||(t=P({src:t,async:!0,type:"module"},n),(n=bi.get(l))&&vd(t,n),c=a.createElement("script"),ce(c),An(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function uv(t,n,a,r){var l=(l=N.current)?sl(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Pr(a.href),n=gi(l).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Pr(a.href);var c=gi(l).hoistableStyles,m=c.get(t);if(m||(l=l.ownerDocument||l,m={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,m),(c=l.querySelector(rl(t)))?c._p||(m.instance=c,m.state.loading=5):(c=bi.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},bi.set(t,c)),yE(l,t,c,m.state))),n&&r===null)throw Error(s(528,""));return m}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=zr(a),n=gi(l).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Pr(t){return'href="'+_i(t)+'"'}function rl(t){return'link[rel="stylesheet"]['+t+"]"}function cv(t){return P({},t,{"data-precedence":t.precedence,precedence:null})}function yE(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[kn]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[kn]=!0,n.onload=n.onerror=ei.bind(null,n),An(n,"link",a),ce(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function zr(t){return'[src="'+_i(t)+'"]'}function ol(t){return"script[async]"+t}function fv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+_i(a.href)+'"]');if(r)return n.instance=r,ce(r),r;var l=P({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),ce(r),An(r,"style",l),ku(r,a.precedence,t),n.instance=r;case"stylesheet":l=Pr(a.href);var c=t.querySelector(rl(l));if(c)return n.state.loading|=4,n.instance=c,ce(c),c;r=cv(a),(l=bi.get(l))&&_d(r,l),c=(t.ownerDocument||t).createElement("link"),ce(c);var m=c;return m._p=new Promise(function(T,L){m.onload=T,m.onerror=L}),An(c,"link",r),n.state.loading|=4,ku(c,a.precedence,t),n.instance=c;case"script":return c=zr(a.src),(l=t.querySelector(ol(c)))?(n.instance=l,ce(l),l):(r=a,(l=bi.get(c))&&(r=P({},a),vd(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),ce(l),An(l,"link",r),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,ku(r,a.precedence,t));return n.instance}function ku(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,c=l,m=0;m<r.length;m++){var T=r[m];if(T.dataset.precedence===n)c=T;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function _d(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function vd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Yu=null;function hv(t,n,a){if(Yu===null){var r=new Map,l=Yu=new Map;l.set(a,r)}else l=Yu,r=l.get(a),r||(r=new Map,l.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var c=a[l];if(!(c[jt]||c[Qt]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var m=c.getAttribute(n)||"";m=t+m;var T=r.get(m);T?T.push(c):r.set(m,[c])}}return r}function yd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function xE(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function dv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function pv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function mv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function gv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=mv(n),t.suspenseyImages.push(n)),t=EE.bind(t),n.decode().then(t,t))}function SE(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=Pr(r.href),c=n.querySelector(rl(l));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=ll.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,ce(c);return}c=n.ownerDocument||n,r=cv(r),(l=bi.get(l))&&_d(r,l),c=c.createElement("link"),ce(c);var m=c;m._p=new Promise(function(T,L){m.onload=T,m.onerror=L}),An(c,"link",r),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=ll.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var qu=0;function ME(t,n){return t.stylesheets&&t.count===0&&Wu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&Wu(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&qu===0&&(qu=62500*HM());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Wu(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>qu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function _v(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Wu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function ll(){this.count--,_v(this)}function EE(){this.imgCount--,_v(this)}var ju=null;function Wu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,ju=new Map,n.forEach(TE,t),ju=null,ll.call(t))}function TE(t,n){if(!(n.state.loading&4)){var a=ju.get(t);if(a)var r=a.get(null);else{a=new Map,ju.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var m=l[c];(m.nodeName==="LINK"||m.getAttribute("media")!=="not all")&&(a.set(m.dataset.precedence,m),r=m)}r&&a.set(null,r)}l=n.instance,m=l.getAttribute("data-precedence"),c=a.get(m)||r,c===r&&a.set(null,l),a.set(m,l),this.count++,r=ll.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Ir={$$typeof:ht,Provider:null,Consumer:null,_currentValue:Re,_currentValue2:Re,_threadCount:0};function bE(t,n,a,r,l,c,m,T,L){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Eo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Eo(0),this.hiddenUpdates=Eo(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=m,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=L,this.transitionTypes=null,this.incompleteTransitions=new Map}function vv(t,n,a,r,l,c,m,T,L,j,at,pt){return t=new bE(t,n,a,m,L,j,at,pt,T),n=1,c===!0&&(n|=24),c=Yn(3,null,null,n),t.current=c,c.stateNode=t,n=Of(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:r,isDehydrated:a,cache:n},Bf(c),t}function yv(t){return t?(t=ur,t):ur}function xv(t,n,a,r,l,c){l=yv(l),r.context===null?r.context=l:r.pendingContext=l,r=Ha(n),r.payload={element:a},c=c===void 0?null:c,c!==null&&(r.callback=c),a=Ga(t,r,n),a!==null&&(Zn(a,t,n),Fo(a,t,n))}function Sv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function xd(t,n){Sv(t,n),(t=t.alternate)&&Sv(t,n)}function Mv(t){if(t.tag===13||t.tag===31){var n=Ss(t,67108864);n!==null&&Zn(n,t,67108864),xd(t,67108864)}}function Ev(t){if(t.tag===13||t.tag===31){var n=li();n=At(n);var a=Ss(t,n);a!==null&&Zn(a,t,n),xd(t,n)}}var Br=!0;function AE(t,n,a,r){var l=Rt.T;Rt.T=null;var c=wt.p;try{wt.p=2,Sd(t,n,a,r)}finally{wt.p=c,Rt.T=l}}function RE(t,n,a,r){var l=Rt.T;Rt.T=null;var c=wt.p;try{wt.p=8,Sd(t,n,a,r)}finally{wt.p=c,Rt.T=l}}function Sd(t,n,a,r){if(Br){var l=Md(r);if(l===null)nd(t,n,r,Zu,a),bv(t,r);else if(wE(l,t,n,a,r))r.stopPropagation();else if(bv(t,r),n&4&&-1<CE.indexOf(t)){for(;l!==null;){var c=ti(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var m=Hi(c.pendingLanes);if(m!==0){var T=c;for(T.pendingLanes|=2,T.entangledLanes|=2;m;){var L=1<<31-Cn(m);T.entanglements[1]|=L,m&=~L}Qi(c),(Ne&6)===0&&(Ou=G()+500,el(0))}}break;case 31:case 13:T=Ss(c,2),T!==null&&Zn(T,c,2),Iu(),xd(c,2)}if(c=Md(r),c===null&&nd(t,n,r,Zu,a),c===l)break;l=c}l!==null&&r.stopPropagation()}else nd(t,n,r,null,a)}}function Md(t){return t=of(t),Ed(t)}var Zu=null;function Ed(t){if(Zu=null,t=cn(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Zu=t,null}function Tv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(bt()){case ut:return 2;case yt:return 8;case zt:case Ht:return 32;case ue:return 268435456;default:return 32}default:return 32}}var Td=!1,$a=null,ts=null,es=null,ul=new Map,cl=new Map,ns=[],CE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function bv(t,n){switch(t){case"focusin":case"focusout":$a=null;break;case"dragenter":case"dragleave":ts=null;break;case"mouseover":case"mouseout":es=null;break;case"pointerover":case"pointerout":ul.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":cl.delete(n.pointerId)}}function fl(t,n,a,r,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:c,targetContainers:[l]},n!==null&&(n=ti(n),n!==null&&Mv(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function wE(t,n,a,r,l){switch(n){case"focusin":return $a=fl($a,t,n,a,r,l),!0;case"dragenter":return ts=fl(ts,t,n,a,r,l),!0;case"mouseover":return es=fl(es,t,n,a,r,l),!0;case"pointerover":var c=l.pointerId;return ul.set(c,fl(ul.get(c)||null,t,n,a,r,l)),!0;case"gotpointercapture":return c=l.pointerId,cl.set(c,fl(cl.get(c)||null,t,n,a,r,l)),!0}return!1}function Av(t){var n=cn(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Zt(t.priority,function(){Ev(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Zt(t.priority,function(){Ev(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Ku(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Md(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);rf=r,a.target.dispatchEvent(r),rf=null}else return n=ti(a),n!==null&&Mv(n),t.blockedOn=a,!1;n.shift()}return!0}function Rv(t,n,a){Ku(t)&&a.delete(n)}function DE(){Td=!1,$a!==null&&Ku($a)&&($a=null),ts!==null&&Ku(ts)&&(ts=null),es!==null&&Ku(es)&&(es=null),ul.forEach(Rv),cl.forEach(Rv)}function Qu(t,n){t.blockedOn===n&&(t.blockedOn=null,Td||(Td=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,DE)))}var Ju=null;function Cv(t){Ju!==t&&(Ju=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Ju===t&&(Ju=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],l=t[n+2];if(typeof r!="function"){if(Ed(r||a)===null)continue;break}var c=ti(a);c!==null&&(t.splice(n,3),n-=3,sh(c,{pending:!0,data:l,method:a.method,action:r},r,l))}}))}function Fr(t){function n(L){return Qu(L,t)}$a!==null&&Qu($a,t),ts!==null&&Qu(ts,t),es!==null&&Qu(es,t),ul.forEach(n),cl.forEach(n);for(var a=0;a<ns.length;a++){var r=ns[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<ns.length&&(a=ns[0],a.blockedOn===null);)Av(a),a.blockedOn===null&&ns.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var l=a[r],c=a[r+1],m=l[Ft]||null;if(typeof c=="function")m||Cv(a);else if(m){var T=null;if(c&&c.hasAttribute("formAction")){if(l=c,m=c[Ft]||null)T=m.formAction;else if(Ed(l)!==null)continue}else T=m.action;typeof T=="function"?a[r+1]=T:(a.splice(r,3),r-=3),Cv(a)}}}function wv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(m){return l=m})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function bd(t){this._internalRoot=t}$u.prototype.render=bd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=li();xv(a,r,t,n,null,null)},$u.prototype.unmount=bd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;xv(t.current,2,null,t,null,null),Iu(),n[ge]=null}};function $u(t){this._internalRoot=t}$u.prototype.unstable_scheduleHydration=function(t){if(t){var n=Wt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<ns.length&&n!==0&&n<ns[a].priority;a++);ns.splice(a,0,t),a===0&&Av(t)}};var Dv=e.version;if(Dv!=="19.3.1")throw Error(s(527,Dv,"19.3.1"));wt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=_(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var UE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Rt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var tc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!tc.isDisabled&&tc.supportsFiber)try{be=tc.inject(UE),qe=tc}catch{}}return dl.createRoot=function(t,n){if(!u(t))throw Error(s(299));var a=!1,r="",l=y_,c=x_,m=S_;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(m=n.onRecoverableError)),n=vv(t,1,!1,null,null,a,r,null,l,c,m,wv),t[ge]=n.current,ed(t),new bd(n)},dl.hydrateRoot=function(t,n,a){if(!u(t))throw Error(s(299));var r=!1,l="",c=y_,m=x_,T=S_,L=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(m=a.onCaughtError),a.onRecoverableError!==void 0&&(T=a.onRecoverableError),a.formState!==void 0&&(L=a.formState)),n=vv(t,1,!0,n,a??null,r,l,L,c,m,T,wv),n.context=yv(null),a=n.current,r=li(),r=At(r),l=Ha(r),l.callback=null,Ga(a,l,r),a=r,n.current.lanes=a,C(n,a),Qi(n),t[ge]=n.current,ed(t),new $u(n)},dl.version="19.3.1",dl}var Hv;function GE(){if(Hv)return Cd.exports;Hv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Cd.exports=HE(),Cd.exports}var VE=GE();function jc(){return Date.now().toString(36)+Math.random().toString(36).slice(2,8)}function um(o,e,i){return`${o}|${e}|${i}`}function Oc(o,e){return o.name||`X${e+1}`}function Pc(o,e){return o.name||`Y${e+1}`}function ao(o,e){return o.name||`Z${e+1}`}function Nd(o,e,i){return Object.keys(o.cells).some(s=>s.split("|")[e]===i)}function cm(o,e,i){return Object.fromEntries(Object.entries(o).filter(([s])=>s.split("|")[e]!==i))}function lx(o){return{...o,rows:[...o.rows,{id:jc()}]}}function ux(o){return{...o,columns:[...o.columns,{id:jc(),name:""}]}}function Tl(o){return{...o,layers:[...o.layers,{id:jc(),name:""}]}}function XE(o,e){return{...o,rows:o.rows.filter(i=>i.id!==e),cells:cm(o.cells,0,e)}}function kE(o,e){return{...o,columns:o.columns.filter(i=>i.id!==e),cells:cm(o.cells,1,e)}}function YE(o,e){return{...o,layers:o.layers.filter(i=>i.id!==e),cells:cm(o.cells,2,e)}}function Gv(o,e,i){return{...o,columns:o.columns.map(s=>s.id===e?{...s,name:i}:s)}}function qE(o,e,i){return{...o,axisNames:{...o.axisNames,[e]:i}}}function Vv(o,e,i){return{...o,rows:o.rows.map(s=>s.id===e?{...s,name:i}:s)}}function jE(o,e,i){return{...o,layers:o.layers.map(s=>s.id===e?{...s,name:i}:s)}}function cx(o,e,i){const{[e]:s,...u}=o.cells;return i!==""&&(u[e]=i),{...o,cells:u}}function Xv(){let o={columns:[],rows:[],layers:[],cells:{}};for(let e=0;e<3;e++)o=Tl(lx(ux(o)));return o}const fx="cubrix",Rl="tables",hx="cube",WE="main";let kv;const _p=new BroadcastChannel(fx);function ZE(o){return _p.addEventListener("message",o),()=>_p.removeEventListener("message",o)}function dx(){return kv??(kv=new Promise((o,e)=>{const i=indexedDB.open(fx,1);i.onupgradeneeded=()=>i.result.createObjectStore(Rl),i.onsuccess=()=>o(i.result),i.onerror=()=>e(i.error)})),kv}async function Yv(o){const e=await dx();return new Promise((i,s)=>{const u=e.transaction(Rl).objectStore(Rl).get(o);u.onsuccess=()=>i(u.result),u.onerror=()=>s(u.error)})}function KE(o){var s;let e={columns:o.columns,rows:o.rows.map(({id:u})=>({id:u})),layers:[],cells:{}};e=Tl(Tl(Tl(e)));const i=((s=e.layers[0])==null?void 0:s.id)??jc();for(const u of o.rows)for(const[f,h]of Object.entries(u.cells))h!==""&&(e.cells[um(u.id,f,i)]=h);return e}async function qv(){const o=await Yv(hx);if(o)return o;const e=await Yv(WE);return e&&KE(e)}async function QE(o){const e=await dx();return new Promise((i,s)=>{const u=e.transaction(Rl,"readwrite");u.objectStore(Rl).put(o,hx),u.oncomplete=()=>{_p.postMessage("saved"),i()},u.onabort=()=>s(u.error)})}const JE=[{axis:"x",title:"X축 →",hint:"예: 제품"},{axis:"y",title:"Y축 ↓",hint:"예: 지역"},{axis:"z",title:"Z축 ↗",hint:"예: 월"}];function px({table:o,onChange:e}){return gt.jsx("div",{className:"axis-names",children:JE.map(({axis:i,title:s,hint:u})=>{var f;return gt.jsxs("label",{className:`axis-${i}`,children:[gt.jsx("b",{children:s}),gt.jsx("input",{value:((f=o.axisNames)==null?void 0:f[i])??"",placeholder:u,onChange:h=>e(qE(o,i,h.target.value))})]},i)})})}const Ld=-1,Od=-1,$E=6;function tT({table:o,onChange:e}){const i=tn.useRef(null),s=tn.useRef(""),[u,f]=tn.useState(""),h=Math.max(0,o.layers.findIndex(M=>M.id===u)),d=o.layers[h],p=o.layers.length,_=Array.from({length:Math.min(p-1,$E)},(M,E)=>(h+E+1)%p);function v(M,E){var y;const b=(y=i.current)==null?void 0:y.querySelector(`[data-cell="${M}:${E}"]`);return b?(b.focus(),b.select(),!0):!1}function g(M,E,b,y){if(M.nativeEvent.isComposing||M.keyCode===229||M.altKey||M.ctrlKey||M.metaKey)return;const x=M.currentTarget;let O=!1;if(M.key==="Escape")y(s.current);else if(M.key==="Tab")!M.shiftKey&&E!==Ld&&b===o.columns.length-1&&(O=v(E+1,Od));else{if(M.shiftKey&&M.key!=="Enter")return;if(M.key==="Enter")O=v(E+(M.shiftKey?-1:1),b);else if(M.key==="ArrowUp")O=v(E-1,b);else if(M.key==="ArrowDown")O=v(E+1,b);else if(M.key==="ArrowLeft"||M.key==="ArrowRight"){const z=M.key==="ArrowLeft",{selectionStart:U,selectionEnd:et,value:F}=x,P=U===0&&et===F.length,H=U===et&&U===(z?0:F.length);(P||H)&&(O=v(E,b+(z?-1:1)))}}O&&M.preventDefault()}function S(M,E){return!M||window.confirm(`${E}의 내용이 삭제됩니다. 삭제할까요?`)}return gt.jsxs("div",{ref:i,children:[gt.jsx(px,{table:o,onChange:e}),gt.jsxs("div",{className:"layer-bar",children:[gt.jsxs("div",{className:"layer-list",role:"group","aria-label":"Z 선택",children:[o.layers.map((M,E)=>gt.jsx("button",{type:"button",className:"chip","aria-pressed":M.id===d.id,onClick:()=>f(M.id),children:ao(M,E)},M.id)),gt.jsx("button",{type:"button",className:"chip",onClick:()=>{const M=Tl(o);e(M),f(M.layers[M.layers.length-1].id)},children:"+ Z"})]}),gt.jsxs("div",{className:"layer-tools",children:[gt.jsx("input",{"aria-label":"현재 Z 이름",placeholder:`Z${h+1} 이름`,value:d.name,onChange:M=>e(jE(o,d.id,M.target.value))}),gt.jsx("button",{type:"button",disabled:p===1,onClick:()=>{const M=ao(d,h);S(d.name!==""||Nd(o,2,d.id),M)&&e(YE(o,d.id))},children:"Z 삭제"})]})]}),gt.jsx("div",{className:"table-scroll",children:gt.jsxs("div",{className:"cube",style:{"--depth":_.length},children:[_.map((M,E)=>({layer:o.layers[M],layerIndex:M,depth:E+1})).reverse().map(({layer:M,layerIndex:E,depth:b})=>gt.jsx("button",{type:"button",className:"sheet",style:{"--level":b},"aria-label":`${ao(M,E)}을 앞으로`,tabIndex:-1,onClick:()=>f(M.id),children:gt.jsx("span",{children:ao(M,E)})},M.id)),gt.jsx("div",{className:"front",children:gt.jsxs("table",{children:[gt.jsx("thead",{children:gt.jsxs("tr",{children:[gt.jsx("th",{className:"row-head",scope:"col","aria-label":"Y 이름"}),o.columns.map((M,E)=>gt.jsx("th",{scope:"col",children:gt.jsxs("div",{className:"column-head",children:[gt.jsx("input",{"data-cell":`${Ld}:${E}`,"aria-label":`X${E+1} 이름`,placeholder:`X${E+1}`,value:M.name,onFocus:()=>s.current=M.name,onChange:b=>e(Gv(o,M.id,b.target.value)),onKeyDown:b=>g(b,Ld,E,y=>e(Gv(o,M.id,y)))}),gt.jsx("button",{type:"button",className:"remove","aria-label":`${Oc(M,E)} 삭제`,title:"X 삭제",disabled:o.columns.length===1,onClick:()=>{const b=M.name!==""||Nd(o,1,M.id);S(b,Oc(M,E))&&e(kE(o,M.id))},children:"×"})]})},M.id)),gt.jsx("th",{className:"add-column",children:gt.jsx("button",{type:"button","aria-label":"X 추가",title:"X 추가",onClick:()=>e(ux(o)),children:"+X"})})]})}),gt.jsx("tbody",{children:o.rows.map((M,E)=>gt.jsxs("tr",{children:[gt.jsx("th",{className:"row-head",scope:"row",children:gt.jsxs("div",{className:"column-head",children:[gt.jsx("input",{"data-cell":`${E}:${Od}`,"aria-label":`Y${E+1} 이름`,placeholder:`Y${E+1}`,value:M.name??"",onFocus:()=>s.current=M.name??"",onChange:b=>e(Vv(o,M.id,b.target.value)),onKeyDown:b=>g(b,E,Od,y=>e(Vv(o,M.id,y)))}),gt.jsx("button",{type:"button",className:"remove","aria-label":`${Pc(M,E)} 삭제`,title:"Y 삭제",disabled:o.rows.length===1,onClick:()=>{const b=!!M.name||Nd(o,0,M.id);S(b,Pc(M,E))&&e(XE(o,M.id))},children:"×"})]})}),o.columns.map((b,y)=>{const x=um(M.id,b.id,d.id),O=o.cells[x]??"",z=U=>e(cx(o,x,U));return gt.jsx("td",{children:gt.jsx("input",{"data-cell":`${E}:${y}`,"aria-label":`${ao(d,h)} ${Pc(M,E)} ${Oc(b,y)}`,value:O,onFocus:()=>s.current=O,onChange:U=>z(U.target.value),onKeyDown:U=>g(U,E,y,z)})},`${d.id}:${b.id}`)}),gt.jsx("td",{className:"add-column"})]},M.id))})]})})]})}),gt.jsx("button",{type:"button",className:"add-row",onClick:()=>e(lx(o)),children:"+ Y"})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const fm="170",oo={ROTATE:0,DOLLY:1,PAN:2},so={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},eT=0,jv=1,nT=2,mx=1,iT=2,Ta=3,ms=0,Jn=1,ba=2,hs=0,lo=1,Wv=2,Zv=3,Kv=4,aT=5,qs=100,sT=101,rT=102,oT=103,lT=104,uT=200,cT=201,fT=202,hT=203,vp=204,yp=205,dT=206,pT=207,mT=208,gT=209,_T=210,vT=211,yT=212,xT=213,ST=214,xp=0,Sp=1,Mp=2,fo=3,Ep=4,Tp=5,bp=6,Ap=7,gx=0,MT=1,ET=2,ds=0,TT=1,bT=2,AT=3,RT=4,CT=5,wT=6,DT=7,_x=300,ho=301,po=302,Rp=303,Cp=304,Wc=306,wp=1e3,Ws=1001,Dp=1002,Bi=1003,UT=1004,ec=1005,ta=1006,Pd=1007,Zs=1008,wa=1009,vx=1010,yx=1011,Cl=1012,hm=1013,Ks=1014,Aa=1015,wl=1016,dm=1017,pm=1018,mo=1020,xx=35902,Sx=1021,Mx=1022,Ii=1023,Ex=1024,Tx=1025,uo=1026,go=1027,bx=1028,mm=1029,Ax=1030,gm=1031,_m=1033,zc=33776,Ic=33777,Bc=33778,Fc=33779,Up=35840,Np=35841,Lp=35842,Op=35843,Pp=36196,zp=37492,Ip=37496,Bp=37808,Fp=37809,Hp=37810,Gp=37811,Vp=37812,Xp=37813,kp=37814,Yp=37815,qp=37816,jp=37817,Wp=37818,Zp=37819,Kp=37820,Qp=37821,Hc=36492,Jp=36494,$p=36495,Rx=36283,tm=36284,em=36285,nm=36286,NT=3200,LT=3201,Cx=0,OT=1,fs="",Qn="srgb",vo="srgb-linear",Zc="linear",Fe="srgb",Hr=7680,Qv=519,PT=512,zT=513,IT=514,wx=515,BT=516,FT=517,HT=518,GT=519,im=35044,Jv="300 es",Ra=2e3,Vc=2001;class $s{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){if(this._listeners===void 0)return;const u=this._listeners[e];if(u!==void 0){const f=u.indexOf(i);f!==-1&&u.splice(f,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const u=s.slice(0);for(let f=0,h=u.length;f<h;f++)u[f].call(this,e);e.target=null}}}const Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bl=Math.PI/180,am=180/Math.PI;function ps(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Nn[o&255]+Nn[o>>8&255]+Nn[o>>16&255]+Nn[o>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[i&63|128]+Nn[i>>8&255]+"-"+Nn[i>>16&255]+Nn[i>>24&255]+Nn[s&255]+Nn[s>>8&255]+Nn[s>>16&255]+Nn[s>>24&255]).toLowerCase()}function Vn(o,e,i){return Math.max(e,Math.min(i,o))}function VT(o,e){return(o%e+e)%e}function zd(o,e,i){return(1-i)*o+i*e}function $i(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function He(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const XT={DEG2RAD:bl};class ne{constructor(e=0,i=0){ne.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,u=e.elements;return this.x=u[0]*i+u[3]*s+u[6],this.y=u[1]*i+u[4]*s+u[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Vn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),u=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*s-h*u+e.x,this.y=f*u+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class de{constructor(e,i,s,u,f,h,d,p,_){de.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,u,f,h,d,p,_)}set(e,i,s,u,f,h,d,p,_){const v=this.elements;return v[0]=e,v[1]=u,v[2]=d,v[3]=i,v[4]=f,v[5]=p,v[6]=s,v[7]=h,v[8]=_,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,u=i.elements,f=this.elements,h=s[0],d=s[3],p=s[6],_=s[1],v=s[4],g=s[7],S=s[2],M=s[5],E=s[8],b=u[0],y=u[3],x=u[6],O=u[1],z=u[4],U=u[7],et=u[2],F=u[5],P=u[8];return f[0]=h*b+d*O+p*et,f[3]=h*y+d*z+p*F,f[6]=h*x+d*U+p*P,f[1]=_*b+v*O+g*et,f[4]=_*y+v*z+g*F,f[7]=_*x+v*U+g*P,f[2]=S*b+M*O+E*et,f[5]=S*y+M*z+E*F,f[8]=S*x+M*U+E*P,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],u=e[2],f=e[3],h=e[4],d=e[5],p=e[6],_=e[7],v=e[8];return i*h*v-i*d*_-s*f*v+s*d*p+u*f*_-u*h*p}invert(){const e=this.elements,i=e[0],s=e[1],u=e[2],f=e[3],h=e[4],d=e[5],p=e[6],_=e[7],v=e[8],g=v*h-d*_,S=d*p-v*f,M=_*f-h*p,E=i*g+s*S+u*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/E;return e[0]=g*b,e[1]=(u*_-v*s)*b,e[2]=(d*s-u*h)*b,e[3]=S*b,e[4]=(v*i-u*p)*b,e[5]=(u*f-d*i)*b,e[6]=M*b,e[7]=(s*p-_*i)*b,e[8]=(h*i-s*f)*b,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,u,f,h,d){const p=Math.cos(f),_=Math.sin(f);return this.set(s*p,s*_,-s*(p*h+_*d)+h+e,-u*_,u*p,-u*(-_*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Id.makeScale(e,i)),this}rotate(e){return this.premultiply(Id.makeRotation(-e)),this}translate(e,i){return this.premultiply(Id.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let u=0;u<9;u++)if(i[u]!==s[u])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Id=new de;function Dx(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Xc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function kT(){const o=Xc("canvas");return o.style.display="block",o}const $v={};function Ml(o){o in $v||($v[o]=!0,console.warn(o))}function YT(o,e,i){return new Promise(function(s,u){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}function qT(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function jT(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const De={enabled:!0,workingColorSpace:vo,spaces:{},convert:function(o,e,i){return this.enabled===!1||e===i||!e||!i||(this.spaces[e].transfer===Fe&&(o.r=Ca(o.r),o.g=Ca(o.g),o.b=Ca(o.b)),this.spaces[e].primaries!==this.spaces[i].primaries&&(o.applyMatrix3(this.spaces[e].toXYZ),o.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===Fe&&(o.r=co(o.r),o.g=co(o.g),o.b=co(o.b))),o},fromWorkingColorSpace:function(o,e){return this.convert(o,this.workingColorSpace,e)},toWorkingColorSpace:function(o,e){return this.convert(o,e,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===fs?Zc:this.spaces[o].transfer},getLuminanceCoefficients:function(o,e=this.workingColorSpace){return o.fromArray(this.spaces[e].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,e,i){return o.copy(this.spaces[e].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}};function Ca(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function co(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}const ty=[.64,.33,.3,.6,.15,.06],ey=[.2126,.7152,.0722],ny=[.3127,.329],iy=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ay=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);De.define({[vo]:{primaries:ty,whitePoint:ny,transfer:Zc,toXYZ:iy,fromXYZ:ay,luminanceCoefficients:ey,workingColorSpaceConfig:{unpackColorSpace:Qn},outputColorSpaceConfig:{drawingBufferColorSpace:Qn}},[Qn]:{primaries:ty,whitePoint:ny,transfer:Fe,toXYZ:iy,fromXYZ:ay,luminanceCoefficients:ey,outputColorSpaceConfig:{drawingBufferColorSpace:Qn}}});let Gr;class WT{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Gr===void 0&&(Gr=Xc("canvas")),Gr.width=e.width,Gr.height=e.height;const s=Gr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Gr}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Xc("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const u=s.getImageData(0,0,e.width,e.height),f=u.data;for(let h=0;h<f.length;h++)f[h]=Ca(f[h]/255)*255;return s.putImageData(u,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Ca(i[s]/255)*255):i[s]=Ca(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ZT=0;class Ux{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ZT++}),this.uuid=ps(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let h=0,d=u.length;h<d;h++)u[h].isDataTexture?f.push(Bd(u[h].image)):f.push(Bd(u[h]))}else f=Bd(u);s.url=f}return i||(e.images[this.uuid]=s),s}}function Bd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?WT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let KT=0;class Xn extends $s{constructor(e=Xn.DEFAULT_IMAGE,i=Xn.DEFAULT_MAPPING,s=Ws,u=Ws,f=ta,h=Zs,d=Ii,p=wa,_=Xn.DEFAULT_ANISOTROPY,v=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:KT++}),this.uuid=ps(),this.name="",this.source=new Ux(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=u,this.magFilter=f,this.minFilter=h,this.anisotropy=_,this.format=d,this.internalFormat=null,this.type=p,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_x)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wp:e.x=e.x-Math.floor(e.x);break;case Ws:e.x=e.x<0?0:1;break;case Dp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wp:e.y=e.y-Math.floor(e.y);break;case Ws:e.y=e.y<0?0:1;break;case Dp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=_x;Xn.DEFAULT_ANISOTROPY=1;class en{constructor(e=0,i=0,s=0,u=1){en.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=u}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,u){return this.x=e,this.y=i,this.z=s,this.w=u,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,u=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*u+h[12]*f,this.y=h[1]*i+h[5]*s+h[9]*u+h[13]*f,this.z=h[2]*i+h[6]*s+h[10]*u+h[14]*f,this.w=h[3]*i+h[7]*s+h[11]*u+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,u,f;const p=e.elements,_=p[0],v=p[4],g=p[8],S=p[1],M=p[5],E=p[9],b=p[2],y=p[6],x=p[10];if(Math.abs(v-S)<.01&&Math.abs(g-b)<.01&&Math.abs(E-y)<.01){if(Math.abs(v+S)<.1&&Math.abs(g+b)<.1&&Math.abs(E+y)<.1&&Math.abs(_+M+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const z=(_+1)/2,U=(M+1)/2,et=(x+1)/2,F=(v+S)/4,P=(g+b)/4,H=(E+y)/4;return z>U&&z>et?z<.01?(s=0,u=.707106781,f=.707106781):(s=Math.sqrt(z),u=F/s,f=P/s):U>et?U<.01?(s=.707106781,u=0,f=.707106781):(u=Math.sqrt(U),s=F/u,f=H/u):et<.01?(s=.707106781,u=.707106781,f=0):(f=Math.sqrt(et),s=P/f,u=H/f),this.set(s,u,f,i),this}let O=Math.sqrt((y-E)*(y-E)+(g-b)*(g-b)+(S-v)*(S-v));return Math.abs(O)<.001&&(O=1),this.x=(y-E)/O,this.y=(g-b)/O,this.z=(S-v)/O,this.w=Math.acos((_+M+x-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this.w=Math.max(e.w,Math.min(i.w,this.w)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this.w=Math.max(e,Math.min(i,this.w)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class QT extends $s{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new en(0,0,e,i),this.scissorTest=!1,this.viewport=new en(0,0,e,i);const u={width:e,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ta,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const f=new Xn(u,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);f.flipY=!1,f.generateMipmaps=s.generateMipmaps,f.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=e,this.textures[u].image.height=i,this.textures[u].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,u=e.textures.length;s<u;s++)this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const i=Object.assign({},e.texture.image);return this.texture.source=new Ux(i),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qs extends QT{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class Nx extends Xn{constructor(e=null,i=1,s=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:u},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class JT extends Xn{constructor(e=null,i=1,s=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:u},this.magFilter=Bi,this.minFilter=Bi,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Js{constructor(e=0,i=0,s=0,u=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=u}static slerpFlat(e,i,s,u,f,h,d){let p=s[u+0],_=s[u+1],v=s[u+2],g=s[u+3];const S=f[h+0],M=f[h+1],E=f[h+2],b=f[h+3];if(d===0){e[i+0]=p,e[i+1]=_,e[i+2]=v,e[i+3]=g;return}if(d===1){e[i+0]=S,e[i+1]=M,e[i+2]=E,e[i+3]=b;return}if(g!==b||p!==S||_!==M||v!==E){let y=1-d;const x=p*S+_*M+v*E+g*b,O=x>=0?1:-1,z=1-x*x;if(z>Number.EPSILON){const et=Math.sqrt(z),F=Math.atan2(et,x*O);y=Math.sin(y*F)/et,d=Math.sin(d*F)/et}const U=d*O;if(p=p*y+S*U,_=_*y+M*U,v=v*y+E*U,g=g*y+b*U,y===1-d){const et=1/Math.sqrt(p*p+_*_+v*v+g*g);p*=et,_*=et,v*=et,g*=et}}e[i]=p,e[i+1]=_,e[i+2]=v,e[i+3]=g}static multiplyQuaternionsFlat(e,i,s,u,f,h){const d=s[u],p=s[u+1],_=s[u+2],v=s[u+3],g=f[h],S=f[h+1],M=f[h+2],E=f[h+3];return e[i]=d*E+v*g+p*M-_*S,e[i+1]=p*E+v*S+_*g-d*M,e[i+2]=_*E+v*M+d*S-p*g,e[i+3]=v*E-d*g-p*S-_*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,u){return this._x=e,this._y=i,this._z=s,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,u=e._y,f=e._z,h=e._order,d=Math.cos,p=Math.sin,_=d(s/2),v=d(u/2),g=d(f/2),S=p(s/2),M=p(u/2),E=p(f/2);switch(h){case"XYZ":this._x=S*v*g+_*M*E,this._y=_*M*g-S*v*E,this._z=_*v*E+S*M*g,this._w=_*v*g-S*M*E;break;case"YXZ":this._x=S*v*g+_*M*E,this._y=_*M*g-S*v*E,this._z=_*v*E-S*M*g,this._w=_*v*g+S*M*E;break;case"ZXY":this._x=S*v*g-_*M*E,this._y=_*M*g+S*v*E,this._z=_*v*E+S*M*g,this._w=_*v*g-S*M*E;break;case"ZYX":this._x=S*v*g-_*M*E,this._y=_*M*g+S*v*E,this._z=_*v*E-S*M*g,this._w=_*v*g+S*M*E;break;case"YZX":this._x=S*v*g+_*M*E,this._y=_*M*g+S*v*E,this._z=_*v*E-S*M*g,this._w=_*v*g-S*M*E;break;case"XZY":this._x=S*v*g-_*M*E,this._y=_*M*g-S*v*E,this._z=_*v*E+S*M*g,this._w=_*v*g+S*M*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,u=Math.sin(s);return this._x=e.x*u,this._y=e.y*u,this._z=e.z*u,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],u=i[4],f=i[8],h=i[1],d=i[5],p=i[9],_=i[2],v=i[6],g=i[10],S=s+d+g;if(S>0){const M=.5/Math.sqrt(S+1);this._w=.25/M,this._x=(v-p)*M,this._y=(f-_)*M,this._z=(h-u)*M}else if(s>d&&s>g){const M=2*Math.sqrt(1+s-d-g);this._w=(v-p)/M,this._x=.25*M,this._y=(u+h)/M,this._z=(f+_)/M}else if(d>g){const M=2*Math.sqrt(1+d-s-g);this._w=(f-_)/M,this._x=(u+h)/M,this._y=.25*M,this._z=(p+v)/M}else{const M=2*Math.sqrt(1+g-s-d);this._w=(h-u)/M,this._x=(f+_)/M,this._y=(p+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vn(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const u=Math.min(1,i/s);return this.slerp(e,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,u=e._y,f=e._z,h=e._w,d=i._x,p=i._y,_=i._z,v=i._w;return this._x=s*v+h*d+u*_-f*p,this._y=u*v+h*p+f*d-s*_,this._z=f*v+h*_+s*p-u*d,this._w=h*v-s*d-u*p-f*_,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,u=this._y,f=this._z,h=this._w;let d=h*e._w+s*e._x+u*e._y+f*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=u,this._z=f,this;const p=1-d*d;if(p<=Number.EPSILON){const M=1-i;return this._w=M*h+i*this._w,this._x=M*s+i*this._x,this._y=M*u+i*this._y,this._z=M*f+i*this._z,this.normalize(),this}const _=Math.sqrt(p),v=Math.atan2(_,d),g=Math.sin((1-i)*v)/_,S=Math.sin(i*v)/_;return this._w=h*g+this._w*S,this._x=s*g+this._x*S,this._y=u*g+this._y*S,this._z=f*g+this._z*S,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),u=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(u*Math.sin(e),u*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{constructor(e=0,i=0,s=0){V.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(sy.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(sy.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[3]*s+f[6]*u,this.y=f[1]*i+f[4]*s+f[7]*u,this.z=f[2]*i+f[5]*s+f[8]*u,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,u=this.z,f=e.elements,h=1/(f[3]*i+f[7]*s+f[11]*u+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*u+f[12])*h,this.y=(f[1]*i+f[5]*s+f[9]*u+f[13])*h,this.z=(f[2]*i+f[6]*s+f[10]*u+f[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,u=this.z,f=e.x,h=e.y,d=e.z,p=e.w,_=2*(h*u-d*s),v=2*(d*i-f*u),g=2*(f*s-h*i);return this.x=i+p*_+h*g-d*v,this.y=s+p*v+d*_-f*g,this.z=u+p*g+f*v-h*_,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*u,this.y=f[1]*i+f[5]*s+f[9]*u,this.z=f[2]*i+f[6]*s+f[10]*u,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,u=e.y,f=e.z,h=i.x,d=i.y,p=i.z;return this.x=u*p-f*d,this.y=f*h-s*p,this.z=s*d-u*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Fd.copy(this).projectOnVector(e),this.sub(Fd)}reflect(e){return this.sub(Fd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Vn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,u=this.z-e.z;return i*i+s*s+u*u}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const u=Math.sin(i)*e;return this.x=u*Math.sin(s),this.y=Math.cos(i)*e,this.z=u*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),u=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=u,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fd=new V,sy=new Js;class Dl{constructor(e=new V(1/0,1/0,1/0),i=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Oi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Oi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Oi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Oi):Oi.fromBufferAttribute(f,h),Oi.applyMatrix4(e.matrixWorld),this.expandByPoint(Oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),nc.copy(s.boundingBox)),nc.applyMatrix4(e.matrixWorld),this.union(nc)}const u=e.children;for(let f=0,h=u.length;f<h;f++)this.expandByObject(u[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Oi),Oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pl),ic.subVectors(this.max,pl),Vr.subVectors(e.a,pl),Xr.subVectors(e.b,pl),kr.subVectors(e.c,pl),as.subVectors(Xr,Vr),ss.subVectors(kr,Xr),Fs.subVectors(Vr,kr);let i=[0,-as.z,as.y,0,-ss.z,ss.y,0,-Fs.z,Fs.y,as.z,0,-as.x,ss.z,0,-ss.x,Fs.z,0,-Fs.x,-as.y,as.x,0,-ss.y,ss.x,0,-Fs.y,Fs.x,0];return!Hd(i,Vr,Xr,kr,ic)||(i=[1,0,0,0,1,0,0,0,1],!Hd(i,Vr,Xr,kr,ic))?!1:(ac.crossVectors(as,ss),i=[ac.x,ac.y,ac.z],Hd(i,Vr,Xr,kr,ic))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ya[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ya[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ya[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ya[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ya[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ya[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ya[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ya[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ya),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ya=[new V,new V,new V,new V,new V,new V,new V,new V],Oi=new V,nc=new Dl,Vr=new V,Xr=new V,kr=new V,as=new V,ss=new V,Fs=new V,pl=new V,ic=new V,ac=new V,Hs=new V;function Hd(o,e,i,s,u){for(let f=0,h=o.length-3;f<=h;f+=3){Hs.fromArray(o,f);const d=u.x*Math.abs(Hs.x)+u.y*Math.abs(Hs.y)+u.z*Math.abs(Hs.z),p=e.dot(Hs),_=i.dot(Hs),v=s.dot(Hs);if(Math.max(-Math.max(p,_,v),Math.min(p,_,v))>d)return!1}return!0}const $T=new Dl,ml=new V,Gd=new V;class Kc{constructor(e=new V,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):$T.setFromPoints(e).getCenter(s);let u=0;for(let f=0,h=e.length;f<h;f++)u=Math.max(u,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(u),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ml.subVectors(e,this.center);const i=ml.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),u=(s-this.radius)*.5;this.center.addScaledVector(ml,u/s),this.radius+=u}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ml.copy(e.center).add(Gd)),this.expandByPoint(ml.copy(e.center).sub(Gd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const xa=new V,Vd=new V,sc=new V,rs=new V,Xd=new V,rc=new V,kd=new V;class Qc{constructor(e=new V,i=new V(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=xa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(xa.copy(this.origin).addScaledVector(this.direction,i),xa.distanceToSquared(e))}distanceSqToSegment(e,i,s,u){Vd.copy(e).add(i).multiplyScalar(.5),sc.copy(i).sub(e).normalize(),rs.copy(this.origin).sub(Vd);const f=e.distanceTo(i)*.5,h=-this.direction.dot(sc),d=rs.dot(this.direction),p=-rs.dot(sc),_=rs.lengthSq(),v=Math.abs(1-h*h);let g,S,M,E;if(v>0)if(g=h*p-d,S=h*d-p,E=f*v,g>=0)if(S>=-E)if(S<=E){const b=1/v;g*=b,S*=b,M=g*(g+h*S+2*d)+S*(h*g+S+2*p)+_}else S=f,g=Math.max(0,-(h*S+d)),M=-g*g+S*(S+2*p)+_;else S=-f,g=Math.max(0,-(h*S+d)),M=-g*g+S*(S+2*p)+_;else S<=-E?(g=Math.max(0,-(-h*f+d)),S=g>0?-f:Math.min(Math.max(-f,-p),f),M=-g*g+S*(S+2*p)+_):S<=E?(g=0,S=Math.min(Math.max(-f,-p),f),M=S*(S+2*p)+_):(g=Math.max(0,-(h*f+d)),S=g>0?f:Math.min(Math.max(-f,-p),f),M=-g*g+S*(S+2*p)+_);else S=h>0?-f:f,g=Math.max(0,-(h*S+d)),M=-g*g+S*(S+2*p)+_;return s&&s.copy(this.origin).addScaledVector(this.direction,g),u&&u.copy(Vd).addScaledVector(sc,S),M}intersectSphere(e,i){xa.subVectors(e.center,this.origin);const s=xa.dot(this.direction),u=xa.dot(xa)-s*s,f=e.radius*e.radius;if(u>f)return null;const h=Math.sqrt(f-u),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,u,f,h,d,p;const _=1/this.direction.x,v=1/this.direction.y,g=1/this.direction.z,S=this.origin;return _>=0?(s=(e.min.x-S.x)*_,u=(e.max.x-S.x)*_):(s=(e.max.x-S.x)*_,u=(e.min.x-S.x)*_),v>=0?(f=(e.min.y-S.y)*v,h=(e.max.y-S.y)*v):(f=(e.max.y-S.y)*v,h=(e.min.y-S.y)*v),s>h||f>u||((f>s||isNaN(s))&&(s=f),(h<u||isNaN(u))&&(u=h),g>=0?(d=(e.min.z-S.z)*g,p=(e.max.z-S.z)*g):(d=(e.max.z-S.z)*g,p=(e.min.z-S.z)*g),s>p||d>u)||((d>s||s!==s)&&(s=d),(p<u||u!==u)&&(u=p),u<0)?null:this.at(s>=0?s:u,i)}intersectsBox(e){return this.intersectBox(e,xa)!==null}intersectTriangle(e,i,s,u,f){Xd.subVectors(i,e),rc.subVectors(s,e),kd.crossVectors(Xd,rc);let h=this.direction.dot(kd),d;if(h>0){if(u)return null;d=1}else if(h<0)d=-1,h=-h;else return null;rs.subVectors(this.origin,e);const p=d*this.direction.dot(rc.crossVectors(rs,rc));if(p<0)return null;const _=d*this.direction.dot(Xd.cross(rs));if(_<0||p+_>h)return null;const v=-d*rs.dot(kd);return v<0?null:this.at(v/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class je{constructor(e,i,s,u,f,h,d,p,_,v,g,S,M,E,b,y){je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,u,f,h,d,p,_,v,g,S,M,E,b,y)}set(e,i,s,u,f,h,d,p,_,v,g,S,M,E,b,y){const x=this.elements;return x[0]=e,x[4]=i,x[8]=s,x[12]=u,x[1]=f,x[5]=h,x[9]=d,x[13]=p,x[2]=_,x[6]=v,x[10]=g,x[14]=S,x[3]=M,x[7]=E,x[11]=b,x[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new je().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,u=1/Yr.setFromMatrixColumn(e,0).length(),f=1/Yr.setFromMatrixColumn(e,1).length(),h=1/Yr.setFromMatrixColumn(e,2).length();return i[0]=s[0]*u,i[1]=s[1]*u,i[2]=s[2]*u,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,u=e.y,f=e.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(u),_=Math.sin(u),v=Math.cos(f),g=Math.sin(f);if(e.order==="XYZ"){const S=h*v,M=h*g,E=d*v,b=d*g;i[0]=p*v,i[4]=-p*g,i[8]=_,i[1]=M+E*_,i[5]=S-b*_,i[9]=-d*p,i[2]=b-S*_,i[6]=E+M*_,i[10]=h*p}else if(e.order==="YXZ"){const S=p*v,M=p*g,E=_*v,b=_*g;i[0]=S+b*d,i[4]=E*d-M,i[8]=h*_,i[1]=h*g,i[5]=h*v,i[9]=-d,i[2]=M*d-E,i[6]=b+S*d,i[10]=h*p}else if(e.order==="ZXY"){const S=p*v,M=p*g,E=_*v,b=_*g;i[0]=S-b*d,i[4]=-h*g,i[8]=E+M*d,i[1]=M+E*d,i[5]=h*v,i[9]=b-S*d,i[2]=-h*_,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const S=h*v,M=h*g,E=d*v,b=d*g;i[0]=p*v,i[4]=E*_-M,i[8]=S*_+b,i[1]=p*g,i[5]=b*_+S,i[9]=M*_-E,i[2]=-_,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const S=h*p,M=h*_,E=d*p,b=d*_;i[0]=p*v,i[4]=b-S*g,i[8]=E*g+M,i[1]=g,i[5]=h*v,i[9]=-d*v,i[2]=-_*v,i[6]=M*g+E,i[10]=S-b*g}else if(e.order==="XZY"){const S=h*p,M=h*_,E=d*p,b=d*_;i[0]=p*v,i[4]=-g,i[8]=_*v,i[1]=S*g+b,i[5]=h*v,i[9]=M*g-E,i[2]=E*g-M,i[6]=d*v,i[10]=b*g+S}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tb,e,eb)}lookAt(e,i,s){const u=this.elements;return ci.subVectors(e,i),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),os.crossVectors(s,ci),os.lengthSq()===0&&(Math.abs(s.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),os.crossVectors(s,ci)),os.normalize(),oc.crossVectors(ci,os),u[0]=os.x,u[4]=oc.x,u[8]=ci.x,u[1]=os.y,u[5]=oc.y,u[9]=ci.y,u[2]=os.z,u[6]=oc.z,u[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,u=i.elements,f=this.elements,h=s[0],d=s[4],p=s[8],_=s[12],v=s[1],g=s[5],S=s[9],M=s[13],E=s[2],b=s[6],y=s[10],x=s[14],O=s[3],z=s[7],U=s[11],et=s[15],F=u[0],P=u[4],H=u[8],D=u[12],A=u[1],I=u[5],ot=u[9],st=u[13],mt=u[2],ht=u[6],X=u[10],rt=u[14],Q=u[3],xt=u[7],St=u[11],Vt=u[15];return f[0]=h*F+d*A+p*mt+_*Q,f[4]=h*P+d*I+p*ht+_*xt,f[8]=h*H+d*ot+p*X+_*St,f[12]=h*D+d*st+p*rt+_*Vt,f[1]=v*F+g*A+S*mt+M*Q,f[5]=v*P+g*I+S*ht+M*xt,f[9]=v*H+g*ot+S*X+M*St,f[13]=v*D+g*st+S*rt+M*Vt,f[2]=E*F+b*A+y*mt+x*Q,f[6]=E*P+b*I+y*ht+x*xt,f[10]=E*H+b*ot+y*X+x*St,f[14]=E*D+b*st+y*rt+x*Vt,f[3]=O*F+z*A+U*mt+et*Q,f[7]=O*P+z*I+U*ht+et*xt,f[11]=O*H+z*ot+U*X+et*St,f[15]=O*D+z*st+U*rt+et*Vt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],u=e[8],f=e[12],h=e[1],d=e[5],p=e[9],_=e[13],v=e[2],g=e[6],S=e[10],M=e[14],E=e[3],b=e[7],y=e[11],x=e[15];return E*(+f*p*g-u*_*g-f*d*S+s*_*S+u*d*M-s*p*M)+b*(+i*p*M-i*_*S+f*h*S-u*h*M+u*_*v-f*p*v)+y*(+i*_*g-i*d*M-f*h*g+s*h*M+f*d*v-s*_*v)+x*(-u*d*v-i*p*g+i*d*S+u*h*g-s*h*S+s*p*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const u=this.elements;return e.isVector3?(u[12]=e.x,u[13]=e.y,u[14]=e.z):(u[12]=e,u[13]=i,u[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],u=e[2],f=e[3],h=e[4],d=e[5],p=e[6],_=e[7],v=e[8],g=e[9],S=e[10],M=e[11],E=e[12],b=e[13],y=e[14],x=e[15],O=g*y*_-b*S*_+b*p*M-d*y*M-g*p*x+d*S*x,z=E*S*_-v*y*_-E*p*M+h*y*M+v*p*x-h*S*x,U=v*b*_-E*g*_+E*d*M-h*b*M-v*d*x+h*g*x,et=E*g*p-v*b*p-E*d*S+h*b*S+v*d*y-h*g*y,F=i*O+s*z+u*U+f*et;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/F;return e[0]=O*P,e[1]=(b*S*f-g*y*f-b*u*M+s*y*M+g*u*x-s*S*x)*P,e[2]=(d*y*f-b*p*f+b*u*_-s*y*_-d*u*x+s*p*x)*P,e[3]=(g*p*f-d*S*f-g*u*_+s*S*_+d*u*M-s*p*M)*P,e[4]=z*P,e[5]=(v*y*f-E*S*f+E*u*M-i*y*M-v*u*x+i*S*x)*P,e[6]=(E*p*f-h*y*f-E*u*_+i*y*_+h*u*x-i*p*x)*P,e[7]=(h*S*f-v*p*f+v*u*_-i*S*_-h*u*M+i*p*M)*P,e[8]=U*P,e[9]=(E*g*f-v*b*f-E*s*M+i*b*M+v*s*x-i*g*x)*P,e[10]=(h*b*f-E*d*f+E*s*_-i*b*_-h*s*x+i*d*x)*P,e[11]=(v*d*f-h*g*f-v*s*_+i*g*_+h*s*M-i*d*M)*P,e[12]=et*P,e[13]=(v*b*u-E*g*u+E*s*S-i*b*S-v*s*y+i*g*y)*P,e[14]=(E*d*u-h*b*u-E*s*p+i*b*p+h*s*y-i*d*y)*P,e[15]=(h*g*u-v*d*u+v*s*p-i*g*p-h*s*S+i*d*S)*P,this}scale(e){const i=this.elements,s=e.x,u=e.y,f=e.z;return i[0]*=s,i[4]*=u,i[8]*=f,i[1]*=s,i[5]*=u,i[9]*=f,i[2]*=s,i[6]*=u,i[10]*=f,i[3]*=s,i[7]*=u,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],u=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,u))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),u=Math.sin(i),f=1-s,h=e.x,d=e.y,p=e.z,_=f*h,v=f*d;return this.set(_*h+s,_*d-u*p,_*p+u*d,0,_*d+u*p,v*d+s,v*p-u*h,0,_*p-u*d,v*p+u*h,f*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,u,f,h){return this.set(1,s,f,0,e,1,h,0,i,u,1,0,0,0,0,1),this}compose(e,i,s){const u=this.elements,f=i._x,h=i._y,d=i._z,p=i._w,_=f+f,v=h+h,g=d+d,S=f*_,M=f*v,E=f*g,b=h*v,y=h*g,x=d*g,O=p*_,z=p*v,U=p*g,et=s.x,F=s.y,P=s.z;return u[0]=(1-(b+x))*et,u[1]=(M+U)*et,u[2]=(E-z)*et,u[3]=0,u[4]=(M-U)*F,u[5]=(1-(S+x))*F,u[6]=(y+O)*F,u[7]=0,u[8]=(E+z)*P,u[9]=(y-O)*P,u[10]=(1-(S+b))*P,u[11]=0,u[12]=e.x,u[13]=e.y,u[14]=e.z,u[15]=1,this}decompose(e,i,s){const u=this.elements;let f=Yr.set(u[0],u[1],u[2]).length();const h=Yr.set(u[4],u[5],u[6]).length(),d=Yr.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),e.x=u[12],e.y=u[13],e.z=u[14],Pi.copy(this);const _=1/f,v=1/h,g=1/d;return Pi.elements[0]*=_,Pi.elements[1]*=_,Pi.elements[2]*=_,Pi.elements[4]*=v,Pi.elements[5]*=v,Pi.elements[6]*=v,Pi.elements[8]*=g,Pi.elements[9]*=g,Pi.elements[10]*=g,i.setFromRotationMatrix(Pi),s.x=f,s.y=h,s.z=d,this}makePerspective(e,i,s,u,f,h,d=Ra){const p=this.elements,_=2*f/(i-e),v=2*f/(s-u),g=(i+e)/(i-e),S=(s+u)/(s-u);let M,E;if(d===Ra)M=-(h+f)/(h-f),E=-2*h*f/(h-f);else if(d===Vc)M=-h/(h-f),E=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=_,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=v,p[9]=S,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,u,f,h,d=Ra){const p=this.elements,_=1/(i-e),v=1/(s-u),g=1/(h-f),S=(i+e)*_,M=(s+u)*v;let E,b;if(d===Ra)E=(h+f)*g,b=-2*g;else if(d===Vc)E=f*g,b=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*_,p[4]=0,p[8]=0,p[12]=-S,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=b,p[14]=-E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let u=0;u<16;u++)if(i[u]!==s[u])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const Yr=new V,Pi=new je,tb=new V(0,0,0),eb=new V(1,1,1),os=new V,oc=new V,ci=new V,ry=new je,oy=new Js;class ea{constructor(e=0,i=0,s=0,u=ea.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=u}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,u=this._order){return this._x=e,this._y=i,this._z=s,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const u=e.elements,f=u[0],h=u[4],d=u[8],p=u[1],_=u[5],v=u[9],g=u[2],S=u[6],M=u[10];switch(i){case"XYZ":this._y=Math.asin(Vn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(S,_),this._z=0);break;case"YXZ":this._x=Math.asin(-Vn(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(p,_)):(this._y=Math.atan2(-g,f),this._z=0);break;case"ZXY":this._x=Math.asin(Vn(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(-g,M),this._z=Math.atan2(-h,_)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-Vn(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(S,M),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-h,_));break;case"YZX":this._z=Math.asin(Vn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,_),this._y=Math.atan2(-g,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Vn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(S,_),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return ry.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ry,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return oy.setFromEuler(this),this.setFromQuaternion(oy,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ea.DEFAULT_ORDER="XYZ";class vm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let nb=0;const ly=new V,qr=new Js,Sa=new je,lc=new V,gl=new V,ib=new V,ab=new Js,uy=new V(1,0,0),cy=new V(0,1,0),fy=new V(0,0,1),hy={type:"added"},sb={type:"removed"},jr={type:"childadded",child:null},Yd={type:"childremoved",child:null};class un extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nb++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=un.DEFAULT_UP.clone();const e=new V,i=new ea,s=new Js,u=new V(1,1,1);function f(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new je},normalMatrix:{value:new de}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=un.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return qr.setFromAxisAngle(e,i),this.quaternion.multiply(qr),this}rotateOnWorldAxis(e,i){return qr.setFromAxisAngle(e,i),this.quaternion.premultiply(qr),this}rotateX(e){return this.rotateOnAxis(uy,e)}rotateY(e){return this.rotateOnAxis(cy,e)}rotateZ(e){return this.rotateOnAxis(fy,e)}translateOnAxis(e,i){return ly.copy(e).applyQuaternion(this.quaternion),this.position.add(ly.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(uy,e)}translateY(e){return this.translateOnAxis(cy,e)}translateZ(e){return this.translateOnAxis(fy,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sa.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?lc.copy(e):lc.set(e,i,s);const u=this.parent;this.updateWorldMatrix(!0,!1),gl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sa.lookAt(gl,lc,this.up):Sa.lookAt(lc,gl,this.up),this.quaternion.setFromRotationMatrix(Sa),u&&(Sa.extractRotation(u.matrixWorld),qr.setFromRotationMatrix(Sa),this.quaternion.premultiply(qr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hy),jr.child=e,this.dispatchEvent(jr),jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(sb),Yd.child=e,this.dispatchEvent(Yd),Yd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sa.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hy),jr.child=e,this.dispatchEvent(jr),jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,u=this.children.length;s<u;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,e,ib),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,ab,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,u=i.length;s<u;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,u=i.length;s<u;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,u=i.length;s<u;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.visibility=this._visibility,u.active=this._active,u.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.geometryCount=this._geometryCount,u.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(u.boundingSphere={center:u.boundingSphere.center.toArray(),radius:u.boundingSphere.radius}),this.boundingBox!==null&&(u.boundingBox={min:u.boundingBox.min.toArray(),max:u.boundingBox.max.toArray()}));function f(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let _=0,v=p.length;_<v;_++){const g=p[_];f(e.shapes,g)}else f(e.shapes,p)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,_=this.material.length;p<_;p++)d.push(f(e.materials,this.material[p]));u.material=d}else u.material=f(e.materials,this.material);if(this.children.length>0){u.children=[];for(let d=0;d<this.children.length;d++)u.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){u.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];u.animations.push(f(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),_=h(e.textures),v=h(e.images),g=h(e.shapes),S=h(e.skeletons),M=h(e.animations),E=h(e.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),_.length>0&&(s.textures=_),v.length>0&&(s.images=v),g.length>0&&(s.shapes=g),S.length>0&&(s.skeletons=S),M.length>0&&(s.animations=M),E.length>0&&(s.nodes=E)}return s.object=u,s;function h(d){const p=[];for(const _ in d){const v=d[_];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const u=e.children[s];this.add(u.clone())}return this}}un.DEFAULT_UP=new V(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const zi=new V,Ma=new V,qd=new V,Ea=new V,Wr=new V,Zr=new V,dy=new V,jd=new V,Wd=new V,Zd=new V,Kd=new en,Qd=new en,Jd=new en;class pi{constructor(e=new V,i=new V,s=new V){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,u){u.subVectors(s,i),zi.subVectors(e,i),u.cross(zi);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(e,i,s,u,f){zi.subVectors(u,i),Ma.subVectors(s,i),qd.subVectors(e,i);const h=zi.dot(zi),d=zi.dot(Ma),p=zi.dot(qd),_=Ma.dot(Ma),v=Ma.dot(qd),g=h*_-d*d;if(g===0)return f.set(0,0,0),null;const S=1/g,M=(_*p-d*v)*S,E=(h*v-d*p)*S;return f.set(1-M-E,E,M)}static containsPoint(e,i,s,u){return this.getBarycoord(e,i,s,u,Ea)===null?!1:Ea.x>=0&&Ea.y>=0&&Ea.x+Ea.y<=1}static getInterpolation(e,i,s,u,f,h,d,p){return this.getBarycoord(e,i,s,u,Ea)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,Ea.x),p.addScaledVector(h,Ea.y),p.addScaledVector(d,Ea.z),p)}static getInterpolatedAttribute(e,i,s,u,f,h){return Kd.setScalar(0),Qd.setScalar(0),Jd.setScalar(0),Kd.fromBufferAttribute(e,i),Qd.fromBufferAttribute(e,s),Jd.fromBufferAttribute(e,u),h.setScalar(0),h.addScaledVector(Kd,f.x),h.addScaledVector(Qd,f.y),h.addScaledVector(Jd,f.z),h}static isFrontFacing(e,i,s,u){return zi.subVectors(s,i),Ma.subVectors(e,i),zi.cross(Ma).dot(u)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,u){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[u]),this}setFromAttributeAndIndices(e,i,s,u){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,u),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zi.subVectors(this.c,this.b),Ma.subVectors(this.a,this.b),zi.cross(Ma).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return pi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,u,f){return pi.getInterpolation(e,this.a,this.b,this.c,i,s,u,f)}containsPoint(e){return pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,u=this.b,f=this.c;let h,d;Wr.subVectors(u,s),Zr.subVectors(f,s),jd.subVectors(e,s);const p=Wr.dot(jd),_=Zr.dot(jd);if(p<=0&&_<=0)return i.copy(s);Wd.subVectors(e,u);const v=Wr.dot(Wd),g=Zr.dot(Wd);if(v>=0&&g<=v)return i.copy(u);const S=p*g-v*_;if(S<=0&&p>=0&&v<=0)return h=p/(p-v),i.copy(s).addScaledVector(Wr,h);Zd.subVectors(e,f);const M=Wr.dot(Zd),E=Zr.dot(Zd);if(E>=0&&M<=E)return i.copy(f);const b=M*_-p*E;if(b<=0&&_>=0&&E<=0)return d=_/(_-E),i.copy(s).addScaledVector(Zr,d);const y=v*E-M*g;if(y<=0&&g-v>=0&&M-E>=0)return dy.subVectors(f,u),d=(g-v)/(g-v+(M-E)),i.copy(u).addScaledVector(dy,d);const x=1/(y+b+S);return h=b*x,d=S*x,i.copy(s).addScaledVector(Wr,h).addScaledVector(Zr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Lx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},uc={h:0,s:0,l:0};function $d(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class ye{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const u=e;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Qn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,De.toWorkingColorSpace(this,i),this}setRGB(e,i,s,u=De.workingColorSpace){return this.r=e,this.g=i,this.b=s,De.toWorkingColorSpace(this,u),this}setHSL(e,i,s,u=De.workingColorSpace){if(e=VT(e,1),i=Vn(i,0,1),s=Vn(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,h=2*s-f;this.r=$d(h,f,e+1/3),this.g=$d(h,f,e),this.b=$d(h,f,e-1/3)}return De.toWorkingColorSpace(this,u),this}setStyle(e,i=Qn){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=u[1],d=u[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=u[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Qn){const s=Lx[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ca(e.r),this.g=Ca(e.g),this.b=Ca(e.b),this}copyLinearToSRGB(e){return this.r=co(e.r),this.g=co(e.g),this.b=co(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qn){return De.fromWorkingColorSpace(Ln.copy(this),e),Math.round(Vn(Ln.r*255,0,255))*65536+Math.round(Vn(Ln.g*255,0,255))*256+Math.round(Vn(Ln.b*255,0,255))}getHexString(e=Qn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=De.workingColorSpace){De.fromWorkingColorSpace(Ln.copy(this),i);const s=Ln.r,u=Ln.g,f=Ln.b,h=Math.max(s,u,f),d=Math.min(s,u,f);let p,_;const v=(d+h)/2;if(d===h)p=0,_=0;else{const g=h-d;switch(_=v<=.5?g/(h+d):g/(2-h-d),h){case s:p=(u-f)/g+(u<f?6:0);break;case u:p=(f-s)/g+2;break;case f:p=(s-u)/g+4;break}p/=6}return e.h=p,e.s=_,e.l=v,e}getRGB(e,i=De.workingColorSpace){return De.fromWorkingColorSpace(Ln.copy(this),i),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=Qn){De.fromWorkingColorSpace(Ln.copy(this),e);const i=Ln.r,s=Ln.g,u=Ln.b;return e!==Qn?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(u*255)})`}offsetHSL(e,i,s){return this.getHSL(ls),this.setHSL(ls.h+e,ls.s+i,ls.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(ls),e.getHSL(uc);const s=zd(ls.h,uc.h,i),u=zd(ls.s,uc.s,i),f=zd(ls.l,uc.l,i);return this.setHSL(s,u,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,u=this.b,f=e.elements;return this.r=f[0]*i+f[3]*s+f[6]*u,this.g=f[1]*i+f[4]*s+f[7]*u,this.b=f[2]*i+f[5]*s+f[8]*u,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ln=new ye;ye.NAMES=Lx;let rb=0;class tr extends $s{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rb++}),this.uuid=ps(),this.name="",this.blending=lo,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vp,this.blendDst=yp,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hr,this.stencilZFail=Hr,this.stencilZPass=Hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(s):u&&u.isVector3&&s&&s.isVector3?u.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==lo&&(s.blending=this.blending),this.side!==ms&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==vp&&(s.blendSrc=this.blendSrc),this.blendDst!==yp&&(s.blendDst=this.blendDst),this.blendEquation!==qs&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==fo&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qv&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Hr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Hr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function u(f){const h=[];for(const d in f){const p=f[d];delete p.metadata,h.push(p)}return h}if(i){const f=u(e.textures),h=u(e.images);f.length>0&&(s.textures=f),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const u=i.length;s=new Array(u);for(let f=0;f!==u;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Jc extends tr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ea,this.combine=gx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ln=new V,cc=new ne;class Fi{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=im,this.updateRanges=[],this.gpuType=Aa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[e+u]=i.array[s+u];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)cc.fromBufferAttribute(this,i),cc.applyMatrix3(e),this.setXY(i,cc.x,cc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)ln.fromBufferAttribute(this,i),ln.applyMatrix3(e),this.setXYZ(i,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)ln.fromBufferAttribute(this,i),ln.applyMatrix4(e),this.setXYZ(i,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)ln.fromBufferAttribute(this,i),ln.applyNormalMatrix(e),this.setXYZ(i,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)ln.fromBufferAttribute(this,i),ln.transformDirection(e),this.setXYZ(i,ln.x,ln.y,ln.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=$i(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=He(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=$i(i,this.array)),i}setX(e,i){return this.normalized&&(i=He(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=$i(i,this.array)),i}setY(e,i){return this.normalized&&(i=He(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=$i(i,this.array)),i}setZ(e,i){return this.normalized&&(i=He(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=$i(i,this.array)),i}setW(e,i){return this.normalized&&(i=He(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=He(i,this.array),s=He(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,u){return e*=this.itemSize,this.normalized&&(i=He(i,this.array),s=He(s,this.array),u=He(u,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=u,this}setXYZW(e,i,s,u,f){return e*=this.itemSize,this.normalized&&(i=He(i,this.array),s=He(s,this.array),u=He(u,this.array),f=He(f,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=u,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==im&&(e.usage=this.usage),e}}class Ox extends Fi{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class Px extends Fi{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class $n extends Fi{constructor(e,i,s){super(new Float32Array(e),i,s)}}let ob=0;const Ai=new je,tp=new un,Kr=new V,fi=new Dl,_l=new Dl,Sn=new V;class Ri extends $s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ob++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dx(e)?Px:Ox)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new de().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(e),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,i,s){return Ai.makeTranslation(e,i,s),this.applyMatrix4(Ai),this}scale(e,i,s){return Ai.makeScale(e,i,s),this.applyMatrix4(Ai),this}lookAt(e){return tp.lookAt(e),tp.updateMatrix(),this.applyMatrix4(tp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kr).negate(),this.translate(Kr.x,Kr.y,Kr.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let u=0,f=e.length;u<f;u++){const h=e[u];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new $n(s,3))}else{for(let s=0,u=i.count;s<u;s++){const f=e[s];i.setXYZ(s,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,u=i.length;s<u;s++){const f=i[s];fi.setFromBufferAttribute(f),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kc);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){const s=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];_l.setFromBufferAttribute(d),this.morphTargetsRelative?(Sn.addVectors(fi.min,_l.min),fi.expandByPoint(Sn),Sn.addVectors(fi.max,_l.max),fi.expandByPoint(Sn)):(fi.expandByPoint(_l.min),fi.expandByPoint(_l.max))}fi.getCenter(s);let u=0;for(let f=0,h=e.count;f<h;f++)Sn.fromBufferAttribute(e,f),u=Math.max(u,s.distanceToSquared(Sn));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],p=this.morphTargetsRelative;for(let _=0,v=d.count;_<v;_++)Sn.fromBufferAttribute(d,_),p&&(Kr.fromBufferAttribute(e,_),Sn.add(Kr)),u=Math.max(u,s.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,u=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fi(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let H=0;H<s.count;H++)d[H]=new V,p[H]=new V;const _=new V,v=new V,g=new V,S=new ne,M=new ne,E=new ne,b=new V,y=new V;function x(H,D,A){_.fromBufferAttribute(s,H),v.fromBufferAttribute(s,D),g.fromBufferAttribute(s,A),S.fromBufferAttribute(f,H),M.fromBufferAttribute(f,D),E.fromBufferAttribute(f,A),v.sub(_),g.sub(_),M.sub(S),E.sub(S);const I=1/(M.x*E.y-E.x*M.y);isFinite(I)&&(b.copy(v).multiplyScalar(E.y).addScaledVector(g,-M.y).multiplyScalar(I),y.copy(g).multiplyScalar(M.x).addScaledVector(v,-E.x).multiplyScalar(I),d[H].add(b),d[D].add(b),d[A].add(b),p[H].add(y),p[D].add(y),p[A].add(y))}let O=this.groups;O.length===0&&(O=[{start:0,count:e.count}]);for(let H=0,D=O.length;H<D;++H){const A=O[H],I=A.start,ot=A.count;for(let st=I,mt=I+ot;st<mt;st+=3)x(e.getX(st+0),e.getX(st+1),e.getX(st+2))}const z=new V,U=new V,et=new V,F=new V;function P(H){et.fromBufferAttribute(u,H),F.copy(et);const D=d[H];z.copy(D),z.sub(et.multiplyScalar(et.dot(D))).normalize(),U.crossVectors(F,D);const I=U.dot(p[H])<0?-1:1;h.setXYZW(H,z.x,z.y,z.z,I)}for(let H=0,D=O.length;H<D;++H){const A=O[H],I=A.start,ot=A.count;for(let st=I,mt=I+ot;st<mt;st+=3)P(e.getX(st+0)),P(e.getX(st+1)),P(e.getX(st+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Fi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let S=0,M=s.count;S<M;S++)s.setXYZ(S,0,0,0);const u=new V,f=new V,h=new V,d=new V,p=new V,_=new V,v=new V,g=new V;if(e)for(let S=0,M=e.count;S<M;S+=3){const E=e.getX(S+0),b=e.getX(S+1),y=e.getX(S+2);u.fromBufferAttribute(i,E),f.fromBufferAttribute(i,b),h.fromBufferAttribute(i,y),v.subVectors(h,f),g.subVectors(u,f),v.cross(g),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,b),_.fromBufferAttribute(s,y),d.add(v),p.add(v),_.add(v),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(b,p.x,p.y,p.z),s.setXYZ(y,_.x,_.y,_.z)}else for(let S=0,M=i.count;S<M;S+=3)u.fromBufferAttribute(i,S+0),f.fromBufferAttribute(i,S+1),h.fromBufferAttribute(i,S+2),v.subVectors(h,f),g.subVectors(u,f),v.cross(g),s.setXYZ(S+0,v.x,v.y,v.z),s.setXYZ(S+1,v.x,v.y,v.z),s.setXYZ(S+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Sn.fromBufferAttribute(e,i),Sn.normalize(),e.setXYZ(i,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(d,p){const _=d.array,v=d.itemSize,g=d.normalized,S=new _.constructor(p.length*v);let M=0,E=0;for(let b=0,y=p.length;b<y;b++){d.isInterleavedBufferAttribute?M=p[b]*d.data.stride+d.offset:M=p[b]*v;for(let x=0;x<v;x++)S[E++]=_[M++]}return new Fi(S,v,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Ri,s=this.index.array,u=this.attributes;for(const d in u){const p=u[d],_=e(p,s);i.setAttribute(d,_)}const f=this.morphAttributes;for(const d in f){const p=[],_=f[d];for(let v=0,g=_.length;v<g;v++){const S=_[v],M=e(S,s);p.push(M)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const _=h[d];i.addGroup(_.start,_.count,_.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const _ in p)p[_]!==void 0&&(e[_]=p[_]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const _=s[p];e.data.attributes[p]=_.toJSON(e.data)}const u={};let f=!1;for(const p in this.morphAttributes){const _=this.morphAttributes[p],v=[];for(let g=0,S=_.length;g<S;g++){const M=_[g];v.push(M.toJSON(e.data))}v.length>0&&(u[p]=v,f=!0)}f&&(e.data.morphAttributes=u,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(i));const u=e.attributes;for(const _ in u){const v=u[_];this.setAttribute(_,v.clone(i))}const f=e.morphAttributes;for(const _ in f){const v=[],g=f[_];for(let S=0,M=g.length;S<M;S++)v.push(g[S].clone(i));this.morphAttributes[_]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let _=0,v=h.length;_<v;_++){const g=h[_];this.addGroup(g.start,g.count,g.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const py=new je,Gs=new Qc,fc=new Kc,my=new V,hc=new V,dc=new V,pc=new V,ep=new V,mc=new V,gy=new V,gc=new V;class mi extends un{constructor(e=new Ri,i=new Jc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const u=i[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const s=this.geometry,u=s.attributes.position,f=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(u,e);const d=this.morphTargetInfluences;if(f&&d){mc.set(0,0,0);for(let p=0,_=f.length;p<_;p++){const v=d[p],g=f[p];v!==0&&(ep.fromBufferAttribute(g,e),h?mc.addScaledVector(ep,v):mc.addScaledVector(ep.sub(i),v))}i.add(mc)}return i}raycast(e,i){const s=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),fc.copy(s.boundingSphere),fc.applyMatrix4(f),Gs.copy(e.ray).recast(e.near),!(fc.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(fc,my)===null||Gs.origin.distanceToSquared(my)>(e.far-e.near)**2))&&(py.copy(f).invert(),Gs.copy(e.ray).applyMatrix4(py),!(s.boundingBox!==null&&Gs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Gs)))}_computeIntersections(e,i,s){let u;const f=this.geometry,h=this.material,d=f.index,p=f.attributes.position,_=f.attributes.uv,v=f.attributes.uv1,g=f.attributes.normal,S=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,b=S.length;E<b;E++){const y=S[E],x=h[y.materialIndex],O=Math.max(y.start,M.start),z=Math.min(d.count,Math.min(y.start+y.count,M.start+M.count));for(let U=O,et=z;U<et;U+=3){const F=d.getX(U),P=d.getX(U+1),H=d.getX(U+2);u=_c(this,x,e,s,_,v,g,F,P,H),u&&(u.faceIndex=Math.floor(U/3),u.face.materialIndex=y.materialIndex,i.push(u))}}else{const E=Math.max(0,M.start),b=Math.min(d.count,M.start+M.count);for(let y=E,x=b;y<x;y+=3){const O=d.getX(y),z=d.getX(y+1),U=d.getX(y+2);u=_c(this,h,e,s,_,v,g,O,z,U),u&&(u.faceIndex=Math.floor(y/3),i.push(u))}}else if(p!==void 0)if(Array.isArray(h))for(let E=0,b=S.length;E<b;E++){const y=S[E],x=h[y.materialIndex],O=Math.max(y.start,M.start),z=Math.min(p.count,Math.min(y.start+y.count,M.start+M.count));for(let U=O,et=z;U<et;U+=3){const F=U,P=U+1,H=U+2;u=_c(this,x,e,s,_,v,g,F,P,H),u&&(u.faceIndex=Math.floor(U/3),u.face.materialIndex=y.materialIndex,i.push(u))}}else{const E=Math.max(0,M.start),b=Math.min(p.count,M.start+M.count);for(let y=E,x=b;y<x;y+=3){const O=y,z=y+1,U=y+2;u=_c(this,h,e,s,_,v,g,O,z,U),u&&(u.faceIndex=Math.floor(y/3),i.push(u))}}}}function lb(o,e,i,s,u,f,h,d){let p;if(e.side===Jn?p=s.intersectTriangle(h,f,u,!0,d):p=s.intersectTriangle(u,f,h,e.side===ms,d),p===null)return null;gc.copy(d),gc.applyMatrix4(o.matrixWorld);const _=i.ray.origin.distanceTo(gc);return _<i.near||_>i.far?null:{distance:_,point:gc.clone(),object:o}}function _c(o,e,i,s,u,f,h,d,p,_){o.getVertexPosition(d,hc),o.getVertexPosition(p,dc),o.getVertexPosition(_,pc);const v=lb(o,e,i,s,hc,dc,pc,gy);if(v){const g=new V;pi.getBarycoord(gy,hc,dc,pc,g),u&&(v.uv=pi.getInterpolatedAttribute(u,d,p,_,g,new ne)),f&&(v.uv1=pi.getInterpolatedAttribute(f,d,p,_,g,new ne)),h&&(v.normal=pi.getInterpolatedAttribute(h,d,p,_,g,new V),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const S={a:d,b:p,c:_,normal:new V,materialIndex:0};pi.getNormal(hc,dc,pc,S.normal),v.face=S,v.barycoord=g}return v}class yo extends Ri{constructor(e=1,i=1,s=1,u=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:u,heightSegments:f,depthSegments:h};const d=this;u=Math.floor(u),f=Math.floor(f),h=Math.floor(h);const p=[],_=[],v=[],g=[];let S=0,M=0;E("z","y","x",-1,-1,s,i,e,h,f,0),E("z","y","x",1,-1,s,i,-e,h,f,1),E("x","z","y",1,1,e,s,i,u,h,2),E("x","z","y",1,-1,e,s,-i,u,h,3),E("x","y","z",1,-1,e,i,s,u,f,4),E("x","y","z",-1,-1,e,i,-s,u,f,5),this.setIndex(p),this.setAttribute("position",new $n(_,3)),this.setAttribute("normal",new $n(v,3)),this.setAttribute("uv",new $n(g,2));function E(b,y,x,O,z,U,et,F,P,H,D){const A=U/P,I=et/H,ot=U/2,st=et/2,mt=F/2,ht=P+1,X=H+1;let rt=0,Q=0;const xt=new V;for(let St=0;St<X;St++){const Vt=St*I-st;for(let ae=0;ae<ht;ae++){const ve=ae*A-ot;xt[b]=ve*O,xt[y]=Vt*z,xt[x]=mt,_.push(xt.x,xt.y,xt.z),xt[b]=0,xt[y]=0,xt[x]=F>0?1:-1,v.push(xt.x,xt.y,xt.z),g.push(ae/P),g.push(1-St/H),rt+=1}}for(let St=0;St<H;St++)for(let Vt=0;Vt<P;Vt++){const ae=S+Vt+ht*St,ve=S+Vt+ht*(St+1),w=S+(Vt+1)+ht*(St+1),Y=S+(Vt+1)+ht*St;p.push(ae,ve,Y),p.push(ve,w,Y),Q+=6}d.addGroup(M,Q,D),M+=Q,S+=rt}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function _o(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const u=o[i][s];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=u.clone():Array.isArray(u)?e[i][s]=u.slice():e[i][s]=u}}return e}function Gn(o){const e={};for(let i=0;i<o.length;i++){const s=_o(o[i]);for(const u in s)e[u]=s[u]}return e}function ub(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function zx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:De.workingColorSpace}const cb={clone:_o,merge:Gn};var fb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gs extends tr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fb,this.fragmentShader=hb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_o(e.uniforms),this.uniformsGroups=ub(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const u in this.uniforms){const h=this.uniforms[u].value;h&&h.isTexture?i.uniforms[u]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[u]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[u]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[u]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[u]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[u]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[u]={type:"m4",value:h.toArray()}:i.uniforms[u]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const u in this.extensions)this.extensions[u]===!0&&(s[u]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class Ix extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=Ra}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const us=new V,_y=new ne,vy=new ne;class di extends Ix{constructor(e=50,i=1,s=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=u,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=am*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(bl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return am*2*Math.atan(Math.tan(bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,i){return this.getViewBounds(e,_y,vy),i.subVectors(vy,_y)}setViewOffset(e,i,s,u,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(bl*.5*this.fov)/this.zoom,s=2*i,u=this.aspect*s,f=-.5*u;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,_=h.fullHeight;f+=h.offsetX*u/p,i-=h.offsetY*s/_,u*=h.width/p,s*=h.height/_}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Qr=-90,Jr=1;class db extends un{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new di(Qr,Jr,e,i);u.layers=this.layers,this.add(u);const f=new di(Qr,Jr,e,i);f.layers=this.layers,this.add(f);const h=new di(Qr,Jr,e,i);h.layers=this.layers,this.add(h);const d=new di(Qr,Jr,e,i);d.layers=this.layers,this.add(d);const p=new di(Qr,Jr,e,i);p.layers=this.layers,this.add(p);const _=new di(Qr,Jr,e,i);_.layers=this.layers,this.add(_)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,u,f,h,d,p]=i;for(const _ of i)this.remove(_);if(e===Ra)s.up.set(0,1,0),s.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Vc)s.up.set(0,-1,0),s.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const _ of i)this.add(_),_.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:u}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,p,_,v]=this.children,g=e.getRenderTarget(),S=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const b=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,u),e.render(i,f),e.setRenderTarget(s,1,u),e.render(i,h),e.setRenderTarget(s,2,u),e.render(i,d),e.setRenderTarget(s,3,u),e.render(i,p),e.setRenderTarget(s,4,u),e.render(i,_),s.texture.generateMipmaps=b,e.setRenderTarget(s,5,u),e.render(i,v),e.setRenderTarget(g,S,M),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class Bx extends Xn{constructor(e,i,s,u,f,h,d,p,_,v){e=e!==void 0?e:[],i=i!==void 0?i:ho,super(e,i,s,u,f,h,d,p,_,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class pb extends Qs{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},u=[s,s,s,s,s,s];this.texture=new Bx(u,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:ta}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new yo(5,5,5),f=new gs({name:"CubemapFromEquirect",uniforms:_o(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Jn,blending:hs});f.uniforms.tEquirect.value=i;const h=new mi(u,f),d=i.minFilter;return i.minFilter===Zs&&(i.minFilter=ta),new db(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i,s,u){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,u);e.setRenderTarget(f)}}const np=new V,mb=new V,gb=new de;class cs{constructor(e=new V(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,u){return this.normal.set(e,i,s),this.constant=u,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const u=np.subVectors(s,i).cross(mb.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(u,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(np),u=this.normal.dot(s);if(u===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:i.copy(e.start).addScaledVector(s,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||gb.getNormalMatrix(e),u=this.coplanarPoint(np).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-u.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Vs=new Kc,vc=new V;class ym{constructor(e=new cs,i=new cs,s=new cs,u=new cs,f=new cs,h=new cs){this.planes=[e,i,s,u,f,h]}set(e,i,s,u,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(u),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Ra){const s=this.planes,u=e.elements,f=u[0],h=u[1],d=u[2],p=u[3],_=u[4],v=u[5],g=u[6],S=u[7],M=u[8],E=u[9],b=u[10],y=u[11],x=u[12],O=u[13],z=u[14],U=u[15];if(s[0].setComponents(p-f,S-_,y-M,U-x).normalize(),s[1].setComponents(p+f,S+_,y+M,U+x).normalize(),s[2].setComponents(p+h,S+v,y+E,U+O).normalize(),s[3].setComponents(p-h,S-v,y-E,U-O).normalize(),s[4].setComponents(p-d,S-g,y-b,U-z).normalize(),i===Ra)s[5].setComponents(p+d,S+g,y+b,U+z).normalize();else if(i===Vc)s[5].setComponents(d,g,b,z).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Vs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(e){return Vs.center.set(0,0,0),Vs.radius=.7071067811865476,Vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(e){const i=this.planes,s=e.center,u=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<u)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const u=i[s];if(vc.x=u.normal.x>0?e.max.x:e.min.x,vc.y=u.normal.y>0?e.max.y:e.min.y,vc.z=u.normal.z>0?e.max.z:e.min.z,u.distanceToPoint(vc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Fx(){let o=null,e=!1,i=null,s=null;function u(f,h){i(f,h),s=o.requestAnimationFrame(u)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(u),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function _b(o){const e=new WeakMap;function i(d,p){const _=d.array,v=d.usage,g=_.byteLength,S=o.createBuffer();o.bindBuffer(p,S),o.bufferData(p,_,v),d.onUploadCallback();let M;if(_ instanceof Float32Array)M=o.FLOAT;else if(_ instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(_ instanceof Int16Array)M=o.SHORT;else if(_ instanceof Uint32Array)M=o.UNSIGNED_INT;else if(_ instanceof Int32Array)M=o.INT;else if(_ instanceof Int8Array)M=o.BYTE;else if(_ instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(_ instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+_);return{buffer:S,type:M,bytesPerElement:_.BYTES_PER_ELEMENT,version:d.version,size:g}}function s(d,p,_){const v=p.array,g=p.updateRanges;if(o.bindBuffer(_,d),g.length===0)o.bufferSubData(_,0,v);else{g.sort((M,E)=>M.start-E.start);let S=0;for(let M=1;M<g.length;M++){const E=g[S],b=g[M];b.start<=E.start+E.count+1?E.count=Math.max(E.count,b.start+b.count-E.start):(++S,g[S]=b)}g.length=S+1;for(let M=0,E=g.length;M<E;M++){const b=g[M];o.bufferSubData(_,b.start*v.BYTES_PER_ELEMENT,v,b.start,b.count)}p.clearUpdateRanges()}p.onUploadCallback()}function u(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const _=e.get(d);if(_===void 0)e.set(d,i(d,p));else if(_.version<d.version){if(_.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(_.buffer,d,p),_.version=d.version}}return{get:u,remove:f,update:h}}class Ul extends Ri{constructor(e=1,i=1,s=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:u};const f=e/2,h=i/2,d=Math.floor(s),p=Math.floor(u),_=d+1,v=p+1,g=e/d,S=i/p,M=[],E=[],b=[],y=[];for(let x=0;x<v;x++){const O=x*S-h;for(let z=0;z<_;z++){const U=z*g-f;E.push(U,-O,0),b.push(0,0,1),y.push(z/d),y.push(1-x/p)}}for(let x=0;x<p;x++)for(let O=0;O<d;O++){const z=O+_*x,U=O+_*(x+1),et=O+1+_*(x+1),F=O+1+_*x;M.push(z,U,F),M.push(U,et,F)}this.setIndex(M),this.setAttribute("position",new $n(E,3)),this.setAttribute("normal",new $n(b,3)),this.setAttribute("uv",new $n(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ul(e.width,e.height,e.widthSegments,e.heightSegments)}}var vb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yb=`#ifdef USE_ALPHAHASH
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
#endif`,xb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Eb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tb=`#ifdef USE_AOMAP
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
#endif`,bb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ab=`#ifdef USE_BATCHING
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
#endif`,Rb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Db=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ub=`#ifdef USE_IRIDESCENCE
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
#endif`,Nb=`#ifdef USE_BUMPMAP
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
#endif`,Lb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ob=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ib=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gb=`#define PI 3.141592653589793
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
} // validated`,Vb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xb=`vec3 transformedNormal = objectNormal;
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
#endif`,kb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kb=`#ifdef USE_ENVMAP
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
#endif`,Qb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jb=`#ifdef USE_ENVMAP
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
#endif`,$b=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t1=`#ifdef USE_ENVMAP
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
#endif`,e1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s1=`#ifdef USE_GRADIENTMAP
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
}`,r1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u1=`uniform bool receiveShadow;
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
#endif`,c1=`#ifdef USE_ENVMAP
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
#endif`,f1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m1=`PhysicalMaterial material;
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
#endif`,g1=`struct PhysicalMaterial {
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
}`,_1=`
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
#endif`,v1=`#if defined( RE_IndirectDiffuse )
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
#endif`,y1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R1=`#if defined( USE_POINTS_UV )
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
#endif`,C1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,D1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,N1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L1=`#ifdef USE_MORPHTARGETS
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
#endif`,O1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,H1=`#ifdef USE_NORMALMAP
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
#endif`,G1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,j1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nA=`float getShadowMask() {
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
}`,iA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,aA=`#ifdef USE_SKINNING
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
#endif`,sA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rA=`#ifdef USE_SKINNING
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
#endif`,oA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fA=`#ifdef USE_TRANSMISSION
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
#endif`,hA=`#ifdef USE_TRANSMISSION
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
#endif`,dA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _A=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vA=`uniform sampler2D t2D;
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
}`,yA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,SA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,MA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EA=`#include <common>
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
}`,TA=`#if DEPTH_PACKING == 3200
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
}`,bA=`#define DISTANCE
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
}`,AA=`#define DISTANCE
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
}`,RA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,CA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wA=`uniform float scale;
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
}`,DA=`uniform vec3 diffuse;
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
}`,UA=`#include <common>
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
}`,NA=`uniform vec3 diffuse;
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
}`,LA=`#define LAMBERT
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
}`,OA=`#define LAMBERT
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
}`,PA=`#define MATCAP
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
}`,zA=`#define MATCAP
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
}`,IA=`#define NORMAL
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
}`,BA=`#define NORMAL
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
}`,FA=`#define PHONG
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
}`,HA=`#define PHONG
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
}`,GA=`#define STANDARD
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
}`,VA=`#define STANDARD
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
}`,XA=`#define TOON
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
}`,kA=`#define TOON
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
}`,YA=`uniform float size;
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
}`,qA=`uniform vec3 diffuse;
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
}`,jA=`#include <common>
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
}`,WA=`uniform vec3 color;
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
}`,ZA=`uniform float rotation;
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
}`,KA=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:vb,alphahash_pars_fragment:yb,alphamap_fragment:xb,alphamap_pars_fragment:Sb,alphatest_fragment:Mb,alphatest_pars_fragment:Eb,aomap_fragment:Tb,aomap_pars_fragment:bb,batching_pars_vertex:Ab,batching_vertex:Rb,begin_vertex:Cb,beginnormal_vertex:wb,bsdfs:Db,iridescence_fragment:Ub,bumpmap_pars_fragment:Nb,clipping_planes_fragment:Lb,clipping_planes_pars_fragment:Ob,clipping_planes_pars_vertex:Pb,clipping_planes_vertex:zb,color_fragment:Ib,color_pars_fragment:Bb,color_pars_vertex:Fb,color_vertex:Hb,common:Gb,cube_uv_reflection_fragment:Vb,defaultnormal_vertex:Xb,displacementmap_pars_vertex:kb,displacementmap_vertex:Yb,emissivemap_fragment:qb,emissivemap_pars_fragment:jb,colorspace_fragment:Wb,colorspace_pars_fragment:Zb,envmap_fragment:Kb,envmap_common_pars_fragment:Qb,envmap_pars_fragment:Jb,envmap_pars_vertex:$b,envmap_physical_pars_fragment:c1,envmap_vertex:t1,fog_vertex:e1,fog_pars_vertex:n1,fog_fragment:i1,fog_pars_fragment:a1,gradientmap_pars_fragment:s1,lightmap_pars_fragment:r1,lights_lambert_fragment:o1,lights_lambert_pars_fragment:l1,lights_pars_begin:u1,lights_toon_fragment:f1,lights_toon_pars_fragment:h1,lights_phong_fragment:d1,lights_phong_pars_fragment:p1,lights_physical_fragment:m1,lights_physical_pars_fragment:g1,lights_fragment_begin:_1,lights_fragment_maps:v1,lights_fragment_end:y1,logdepthbuf_fragment:x1,logdepthbuf_pars_fragment:S1,logdepthbuf_pars_vertex:M1,logdepthbuf_vertex:E1,map_fragment:T1,map_pars_fragment:b1,map_particle_fragment:A1,map_particle_pars_fragment:R1,metalnessmap_fragment:C1,metalnessmap_pars_fragment:w1,morphinstance_vertex:D1,morphcolor_vertex:U1,morphnormal_vertex:N1,morphtarget_pars_vertex:L1,morphtarget_vertex:O1,normal_fragment_begin:P1,normal_fragment_maps:z1,normal_pars_fragment:I1,normal_pars_vertex:B1,normal_vertex:F1,normalmap_pars_fragment:H1,clearcoat_normal_fragment_begin:G1,clearcoat_normal_fragment_maps:V1,clearcoat_pars_fragment:X1,iridescence_pars_fragment:k1,opaque_fragment:Y1,packing:q1,premultiplied_alpha_fragment:j1,project_vertex:W1,dithering_fragment:Z1,dithering_pars_fragment:K1,roughnessmap_fragment:Q1,roughnessmap_pars_fragment:J1,shadowmap_pars_fragment:$1,shadowmap_pars_vertex:tA,shadowmap_vertex:eA,shadowmask_pars_fragment:nA,skinbase_vertex:iA,skinning_pars_vertex:aA,skinning_vertex:sA,skinnormal_vertex:rA,specularmap_fragment:oA,specularmap_pars_fragment:lA,tonemapping_fragment:uA,tonemapping_pars_fragment:cA,transmission_fragment:fA,transmission_pars_fragment:hA,uv_pars_fragment:dA,uv_pars_vertex:pA,uv_vertex:mA,worldpos_vertex:gA,background_vert:_A,background_frag:vA,backgroundCube_vert:yA,backgroundCube_frag:xA,cube_vert:SA,cube_frag:MA,depth_vert:EA,depth_frag:TA,distanceRGBA_vert:bA,distanceRGBA_frag:AA,equirect_vert:RA,equirect_frag:CA,linedashed_vert:wA,linedashed_frag:DA,meshbasic_vert:UA,meshbasic_frag:NA,meshlambert_vert:LA,meshlambert_frag:OA,meshmatcap_vert:PA,meshmatcap_frag:zA,meshnormal_vert:IA,meshnormal_frag:BA,meshphong_vert:FA,meshphong_frag:HA,meshphysical_vert:GA,meshphysical_frag:VA,meshtoon_vert:XA,meshtoon_frag:kA,points_vert:YA,points_frag:qA,shadow_vert:jA,shadow_frag:WA,sprite_vert:ZA,sprite_frag:KA},It={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},Ji={basic:{uniforms:Gn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:Gn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new ye(0)}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:Gn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:Gn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:Gn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new ye(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:Gn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:Gn([It.points,It.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:Gn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:Gn([It.common,It.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:Gn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:Gn([It.sprite,It.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distanceRGBA:{uniforms:Gn([It.common,It.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distanceRGBA_vert,fragmentShader:me.distanceRGBA_frag},shadow:{uniforms:Gn([It.lights,It.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Ji.physical={uniforms:Gn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};const yc={r:0,b:0,g:0},Xs=new ea,QA=new je;function JA(o,e,i,s,u,f,h){const d=new ye(0);let p=f===!0?0:1,_,v,g=null,S=0,M=null;function E(O){let z=O.isScene===!0?O.background:null;return z&&z.isTexture&&(z=(O.backgroundBlurriness>0?i:e).get(z)),z}function b(O){let z=!1;const U=E(O);U===null?x(d,p):U&&U.isColor&&(x(U,1),z=!0);const et=o.xr.getEnvironmentBlendMode();et==="additive"?s.buffers.color.setClear(0,0,0,1,h):et==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||z)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(O,z){const U=E(z);U&&(U.isCubeTexture||U.mapping===Wc)?(v===void 0&&(v=new mi(new yo(1,1,1),new gs({name:"BackgroundCubeMaterial",uniforms:_o(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(et,F,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(v)),Xs.copy(z.backgroundRotation),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),v.material.uniforms.envMap.value=U,v.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=z.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(QA.makeRotationFromEuler(Xs)),v.material.toneMapped=De.getTransfer(U.colorSpace)!==Fe,(g!==U||S!==U.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,g=U,S=U.version,M=o.toneMapping),v.layers.enableAll(),O.unshift(v,v.geometry,v.material,0,0,null)):U&&U.isTexture&&(_===void 0&&(_=new mi(new Ul(2,2),new gs({name:"BackgroundMaterial",uniforms:_o(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1})),_.geometry.deleteAttribute("normal"),Object.defineProperty(_.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(_)),_.material.uniforms.t2D.value=U,_.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,_.material.toneMapped=De.getTransfer(U.colorSpace)!==Fe,U.matrixAutoUpdate===!0&&U.updateMatrix(),_.material.uniforms.uvTransform.value.copy(U.matrix),(g!==U||S!==U.version||M!==o.toneMapping)&&(_.material.needsUpdate=!0,g=U,S=U.version,M=o.toneMapping),_.layers.enableAll(),O.unshift(_,_.geometry,_.material,0,0,null))}function x(O,z){O.getRGB(yc,zx(o)),s.buffers.color.setClear(yc.r,yc.g,yc.b,z,h)}return{getClearColor:function(){return d},setClearColor:function(O,z=1){d.set(O),p=z,x(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(O){p=O,x(d,p)},render:b,addToRenderList:y}}function $A(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},u=S(null);let f=u,h=!1;function d(A,I,ot,st,mt){let ht=!1;const X=g(st,ot,I);f!==X&&(f=X,_(f.object)),ht=M(A,st,ot,mt),ht&&E(A,st,ot,mt),mt!==null&&e.update(mt,o.ELEMENT_ARRAY_BUFFER),(ht||h)&&(h=!1,U(A,I,ot,st),mt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(mt).buffer))}function p(){return o.createVertexArray()}function _(A){return o.bindVertexArray(A)}function v(A){return o.deleteVertexArray(A)}function g(A,I,ot){const st=ot.wireframe===!0;let mt=s[A.id];mt===void 0&&(mt={},s[A.id]=mt);let ht=mt[I.id];ht===void 0&&(ht={},mt[I.id]=ht);let X=ht[st];return X===void 0&&(X=S(p()),ht[st]=X),X}function S(A){const I=[],ot=[],st=[];for(let mt=0;mt<i;mt++)I[mt]=0,ot[mt]=0,st[mt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:ot,attributeDivisors:st,object:A,attributes:{},index:null}}function M(A,I,ot,st){const mt=f.attributes,ht=I.attributes;let X=0;const rt=ot.getAttributes();for(const Q in rt)if(rt[Q].location>=0){const St=mt[Q];let Vt=ht[Q];if(Vt===void 0&&(Q==="instanceMatrix"&&A.instanceMatrix&&(Vt=A.instanceMatrix),Q==="instanceColor"&&A.instanceColor&&(Vt=A.instanceColor)),St===void 0||St.attribute!==Vt||Vt&&St.data!==Vt.data)return!0;X++}return f.attributesNum!==X||f.index!==st}function E(A,I,ot,st){const mt={},ht=I.attributes;let X=0;const rt=ot.getAttributes();for(const Q in rt)if(rt[Q].location>=0){let St=ht[Q];St===void 0&&(Q==="instanceMatrix"&&A.instanceMatrix&&(St=A.instanceMatrix),Q==="instanceColor"&&A.instanceColor&&(St=A.instanceColor));const Vt={};Vt.attribute=St,St&&St.data&&(Vt.data=St.data),mt[Q]=Vt,X++}f.attributes=mt,f.attributesNum=X,f.index=st}function b(){const A=f.newAttributes;for(let I=0,ot=A.length;I<ot;I++)A[I]=0}function y(A){x(A,0)}function x(A,I){const ot=f.newAttributes,st=f.enabledAttributes,mt=f.attributeDivisors;ot[A]=1,st[A]===0&&(o.enableVertexAttribArray(A),st[A]=1),mt[A]!==I&&(o.vertexAttribDivisor(A,I),mt[A]=I)}function O(){const A=f.newAttributes,I=f.enabledAttributes;for(let ot=0,st=I.length;ot<st;ot++)I[ot]!==A[ot]&&(o.disableVertexAttribArray(ot),I[ot]=0)}function z(A,I,ot,st,mt,ht,X){X===!0?o.vertexAttribIPointer(A,I,ot,mt,ht):o.vertexAttribPointer(A,I,ot,st,mt,ht)}function U(A,I,ot,st){b();const mt=st.attributes,ht=ot.getAttributes(),X=I.defaultAttributeValues;for(const rt in ht){const Q=ht[rt];if(Q.location>=0){let xt=mt[rt];if(xt===void 0&&(rt==="instanceMatrix"&&A.instanceMatrix&&(xt=A.instanceMatrix),rt==="instanceColor"&&A.instanceColor&&(xt=A.instanceColor)),xt!==void 0){const St=xt.normalized,Vt=xt.itemSize,ae=e.get(xt);if(ae===void 0)continue;const ve=ae.buffer,w=ae.type,Y=ae.bytesPerElement,vt=w===o.INT||w===o.UNSIGNED_INT||xt.gpuType===hm;if(xt.isInterleavedBufferAttribute){const ft=xt.data,Ct=ft.stride,Nt=xt.offset;if(ft.isInstancedInterleavedBuffer){for(let Gt=0;Gt<Q.locationSize;Gt++)x(Q.location+Gt,ft.meshPerAttribute);A.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Gt=0;Gt<Q.locationSize;Gt++)y(Q.location+Gt);o.bindBuffer(o.ARRAY_BUFFER,ve);for(let Gt=0;Gt<Q.locationSize;Gt++)z(Q.location+Gt,Vt/Q.locationSize,w,St,Ct*Y,(Nt+Vt/Q.locationSize*Gt)*Y,vt)}else{if(xt.isInstancedBufferAttribute){for(let ft=0;ft<Q.locationSize;ft++)x(Q.location+ft,xt.meshPerAttribute);A.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let ft=0;ft<Q.locationSize;ft++)y(Q.location+ft);o.bindBuffer(o.ARRAY_BUFFER,ve);for(let ft=0;ft<Q.locationSize;ft++)z(Q.location+ft,Vt/Q.locationSize,w,St,Vt*Y,Vt/Q.locationSize*ft*Y,vt)}}else if(X!==void 0){const St=X[rt];if(St!==void 0)switch(St.length){case 2:o.vertexAttrib2fv(Q.location,St);break;case 3:o.vertexAttrib3fv(Q.location,St);break;case 4:o.vertexAttrib4fv(Q.location,St);break;default:o.vertexAttrib1fv(Q.location,St)}}}}O()}function et(){H();for(const A in s){const I=s[A];for(const ot in I){const st=I[ot];for(const mt in st)v(st[mt].object),delete st[mt];delete I[ot]}delete s[A]}}function F(A){if(s[A.id]===void 0)return;const I=s[A.id];for(const ot in I){const st=I[ot];for(const mt in st)v(st[mt].object),delete st[mt];delete I[ot]}delete s[A.id]}function P(A){for(const I in s){const ot=s[I];if(ot[A.id]===void 0)continue;const st=ot[A.id];for(const mt in st)v(st[mt].object),delete st[mt];delete ot[A.id]}}function H(){D(),h=!0,f!==u&&(f=u,_(f.object))}function D(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:d,reset:H,resetDefaultState:D,dispose:et,releaseStatesOfGeometry:F,releaseStatesOfProgram:P,initAttributes:b,enableAttribute:y,disableUnusedAttributes:O}}function tR(o,e,i){let s;function u(_){s=_}function f(_,v){o.drawArrays(s,_,v),i.update(v,s,1)}function h(_,v,g){g!==0&&(o.drawArraysInstanced(s,_,v,g),i.update(v,s,g))}function d(_,v,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,_,0,v,0,g);let M=0;for(let E=0;E<g;E++)M+=v[E];i.update(M,s,1)}function p(_,v,g,S){if(g===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let E=0;E<_.length;E++)h(_[E],v[E],S[E]);else{M.multiDrawArraysInstancedWEBGL(s,_,0,v,0,S,0,g);let E=0;for(let b=0;b<g;b++)E+=v[b]*S[b];i.update(E,s,1)}}this.setMode=u,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function eR(o,e,i,s){let u;function f(){if(u!==void 0)return u;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");u=o.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function h(P){return!(P!==Ii&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(P){const H=P===wl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==wa&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Aa&&!H)}function p(P){if(P==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let _=i.precision!==void 0?i.precision:"highp";const v=p(_);v!==_&&(console.warn("THREE.WebGLRenderer:",_,"not supported, using",v,"instead."),_=v);const g=i.logarithmicDepthBuffer===!0,S=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),O=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),z=o.getParameter(o.MAX_VARYING_VECTORS),U=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),et=E>0,F=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:_,logarithmicDepthBuffer:g,reverseDepthBuffer:S,maxTextures:M,maxVertexTextures:E,maxTextureSize:b,maxCubemapSize:y,maxAttributes:x,maxVertexUniforms:O,maxVaryings:z,maxFragmentUniforms:U,vertexTextures:et,maxSamples:F}}function nR(o){const e=this;let i=null,s=0,u=!1,f=!1;const h=new cs,d=new de,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,S){const M=g.length!==0||S||s!==0||u;return u=S,s=g.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(g,S){i=v(g,S,0)},this.setState=function(g,S,M){const E=g.clippingPlanes,b=g.clipIntersection,y=g.clipShadows,x=o.get(g);if(!u||E===null||E.length===0||f&&!y)f?v(null):_();else{const O=f?0:s,z=O*4;let U=x.clippingState||null;p.value=U,U=v(E,S,z,M);for(let et=0;et!==z;++et)U[et]=i[et];x.clippingState=U,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=O}};function _(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(g,S,M,E){const b=g!==null?g.length:0;let y=null;if(b!==0){if(y=p.value,E!==!0||y===null){const x=M+b*4,O=S.matrixWorldInverse;d.getNormalMatrix(O),(y===null||y.length<x)&&(y=new Float32Array(x));for(let z=0,U=M;z!==b;++z,U+=4)h.copy(g[z]).applyMatrix4(O,d),h.normal.toArray(y,U),y[U+3]=h.constant}p.value=y,p.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,y}}function iR(o){let e=new WeakMap;function i(h,d){return d===Rp?h.mapping=ho:d===Cp&&(h.mapping=po),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===Rp||d===Cp)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const _=new pb(p.height);return _.fromEquirectangularTexture(o,h),e.set(h,_),h.addEventListener("dispose",u),i(_.texture,h.mapping)}else return null}}return h}function u(h){const d=h.target;d.removeEventListener("dispose",u);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){e=new WeakMap}return{get:s,dispose:f}}class Al extends Ix{constructor(e=-1,i=1,s=1,u=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=u,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,u,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=s-e,h=s+e,d=u+i,p=u-i;if(this.view!==null&&this.view.enabled){const _=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=_*this.view.offsetX,h=f+_*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const ro=4,yy=[.125,.215,.35,.446,.526,.582],js=20,ip=new Al,xy=new ye;let ap=null,sp=0,rp=0,op=!1;const Ys=(1+Math.sqrt(5))/2,$r=1/Ys,Sy=[new V(-Ys,$r,0),new V(Ys,$r,0),new V(-$r,0,Ys),new V($r,0,Ys),new V(0,Ys,-$r),new V(0,Ys,$r),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)];class My{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,u=100){ap=this._renderer.getRenderTarget(),sp=this._renderer.getActiveCubeFace(),rp=this._renderer.getActiveMipmapLevel(),op=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(e,s,u,f),i>0&&this._blur(f,0,0,i),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=by(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ty(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ap,sp,rp),this._renderer.xr.enabled=op,e.scissorTest=!1,xc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===ho||e.mapping===po?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ap=this._renderer.getRenderTarget(),sp=this._renderer.getActiveCubeFace(),rp=this._renderer.getActiveMipmapLevel(),op=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:ta,minFilter:ta,generateMipmaps:!1,type:wl,format:Ii,colorSpace:vo,depthBuffer:!1},u=Ey(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ey(e,i,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=aR(f)),this._blurMaterial=sR(f,e,i)}return u}_compileMaterial(e){const i=new mi(this._lodPlanes[0],e);this._renderer.compile(i,ip)}_sceneToCubeUV(e,i,s,u){const d=new di(90,1,i,s),p=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],v=this._renderer,g=v.autoClear,S=v.toneMapping;v.getClearColor(xy),v.toneMapping=ds,v.autoClear=!1;const M=new Jc({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1}),E=new mi(new yo,M);let b=!1;const y=e.background;y?y.isColor&&(M.color.copy(y),e.background=null,b=!0):(M.color.copy(xy),b=!0);for(let x=0;x<6;x++){const O=x%3;O===0?(d.up.set(0,p[x],0),d.lookAt(_[x],0,0)):O===1?(d.up.set(0,0,p[x]),d.lookAt(0,_[x],0)):(d.up.set(0,p[x],0),d.lookAt(0,0,_[x]));const z=this._cubeSize;xc(u,O*z,x>2?z:0,z,z),v.setRenderTarget(u),b&&v.render(E,d),v.render(e,d)}E.geometry.dispose(),E.material.dispose(),v.toneMapping=S,v.autoClear=g,e.background=y}_textureToCubeUV(e,i){const s=this._renderer,u=e.mapping===ho||e.mapping===po;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=by()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ty());const f=u?this._cubemapMaterial:this._equirectMaterial,h=new mi(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=e;const p=this._cubeSize;xc(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(h,ip)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const u=this._lodPlanes.length;for(let f=1;f<u;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=Sy[(u-f-1)%Sy.length];this._blur(e,f-1,f,h,d)}i.autoClear=s}_blur(e,i,s,u,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,u,"latitudinal",f),this._halfBlur(h,e,s,s,u,"longitudinal",f)}_halfBlur(e,i,s,u,f,h,d){const p=this._renderer,_=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,g=new mi(this._lodPlanes[u],_),S=_.uniforms,M=this._sizeLods[s]-1,E=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*js-1),b=f/E,y=isFinite(f)?1+Math.floor(v*b):js;y>js&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${js}`);const x=[];let O=0;for(let P=0;P<js;++P){const H=P/b,D=Math.exp(-H*H/2);x.push(D),P===0?O+=D:P<y&&(O+=2*D)}for(let P=0;P<x.length;P++)x[P]=x[P]/O;S.envMap.value=e.texture,S.samples.value=y,S.weights.value=x,S.latitudinal.value=h==="latitudinal",d&&(S.poleAxis.value=d);const{_lodMax:z}=this;S.dTheta.value=E,S.mipInt.value=z-s;const U=this._sizeLods[u],et=3*U*(u>z-ro?u-z+ro:0),F=4*(this._cubeSize-U);xc(i,et,F,3*U,2*U),p.setRenderTarget(i),p.render(g,ip)}}function aR(o){const e=[],i=[],s=[];let u=o;const f=o-ro+1+yy.length;for(let h=0;h<f;h++){const d=Math.pow(2,u);i.push(d);let p=1/d;h>o-ro?p=yy[h-o+ro-1]:h===0&&(p=0),s.push(p);const _=1/(d-2),v=-_,g=1+_,S=[v,v,g,v,g,g,v,v,g,g,v,g],M=6,E=6,b=3,y=2,x=1,O=new Float32Array(b*E*M),z=new Float32Array(y*E*M),U=new Float32Array(x*E*M);for(let F=0;F<M;F++){const P=F%3*2/3-1,H=F>2?0:-1,D=[P,H,0,P+2/3,H,0,P+2/3,H+1,0,P,H,0,P+2/3,H+1,0,P,H+1,0];O.set(D,b*E*F),z.set(S,y*E*F);const A=[F,F,F,F,F,F];U.set(A,x*E*F)}const et=new Ri;et.setAttribute("position",new Fi(O,b)),et.setAttribute("uv",new Fi(z,y)),et.setAttribute("faceIndex",new Fi(U,x)),e.push(et),u>ro&&u--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function Ey(o,e,i){const s=new Qs(o,e,i);return s.texture.mapping=Wc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function xc(o,e,i,s,u){o.viewport.set(e,i,s,u),o.scissor.set(e,i,s,u)}function sR(o,e,i){const s=new Float32Array(js),u=new V(0,1,0);return new gs({name:"SphericalGaussianBlur",defines:{n:js,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:xm(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Ty(){return new gs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xm(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function by(){return new gs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xm(),fragmentShader:`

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
	`}function rR(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const p=d.mapping,_=p===Rp||p===Cp,v=p===ho||p===po;if(_||v){let g=e.get(d);const S=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==S)return i===null&&(i=new My(o)),g=_?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const M=d.image;return _&&M&&M.height>0||v&&M&&u(M)?(i===null&&(i=new My(o)),g=_?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",f),g.texture):null}}}return d}function u(d){let p=0;const _=6;for(let v=0;v<_;v++)d[v]!==void 0&&p++;return p===_}function f(d){const p=d.target;p.removeEventListener("dispose",f);const _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function oR(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let u;switch(s){case"WEBGL_depth_texture":u=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":u=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":u=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":u=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:u=o.getExtension(s)}return e[s]=u,u}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const u=i(s);return u===null&&Ml("THREE.WebGLRenderer: "+s+" extension not supported."),u}}}function lR(o,e,i,s){const u={},f=new WeakMap;function h(g){const S=g.target;S.index!==null&&e.remove(S.index);for(const E in S.attributes)e.remove(S.attributes[E]);for(const E in S.morphAttributes){const b=S.morphAttributes[E];for(let y=0,x=b.length;y<x;y++)e.remove(b[y])}S.removeEventListener("dispose",h),delete u[S.id];const M=f.get(S);M&&(e.remove(M),f.delete(S)),s.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,i.memory.geometries--}function d(g,S){return u[S.id]===!0||(S.addEventListener("dispose",h),u[S.id]=!0,i.memory.geometries++),S}function p(g){const S=g.attributes;for(const E in S)e.update(S[E],o.ARRAY_BUFFER);const M=g.morphAttributes;for(const E in M){const b=M[E];for(let y=0,x=b.length;y<x;y++)e.update(b[y],o.ARRAY_BUFFER)}}function _(g){const S=[],M=g.index,E=g.attributes.position;let b=0;if(M!==null){const O=M.array;b=M.version;for(let z=0,U=O.length;z<U;z+=3){const et=O[z+0],F=O[z+1],P=O[z+2];S.push(et,F,F,P,P,et)}}else if(E!==void 0){const O=E.array;b=E.version;for(let z=0,U=O.length/3-1;z<U;z+=3){const et=z+0,F=z+1,P=z+2;S.push(et,F,F,P,P,et)}}else return;const y=new(Dx(S)?Px:Ox)(S,1);y.version=b;const x=f.get(g);x&&e.remove(x),f.set(g,y)}function v(g){const S=f.get(g);if(S){const M=g.index;M!==null&&S.version<M.version&&_(g)}else _(g);return f.get(g)}return{get:d,update:p,getWireframeAttribute:v}}function uR(o,e,i){let s;function u(S){s=S}let f,h;function d(S){f=S.type,h=S.bytesPerElement}function p(S,M){o.drawElements(s,M,f,S*h),i.update(M,s,1)}function _(S,M,E){E!==0&&(o.drawElementsInstanced(s,M,f,S*h,E),i.update(M,s,E))}function v(S,M,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,S,0,E);let y=0;for(let x=0;x<E;x++)y+=M[x];i.update(y,s,1)}function g(S,M,E,b){if(E===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let x=0;x<S.length;x++)_(S[x]/h,M[x],b[x]);else{y.multiDrawElementsInstancedWEBGL(s,M,0,f,S,0,b,0,E);let x=0;for(let O=0;O<E;O++)x+=M[O]*b[O];i.update(x,s,1)}}this.setMode=u,this.setIndex=d,this.render=p,this.renderInstances=_,this.renderMultiDraw=v,this.renderMultiDrawInstances=g}function cR(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function u(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:u,update:s}}function fR(o,e,i){const s=new WeakMap,u=new en;function f(h,d,p){const _=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=v!==void 0?v.length:0;let S=s.get(d);if(S===void 0||S.count!==g){let A=function(){H.dispose(),s.delete(d),d.removeEventListener("dispose",A)};var M=A;S!==void 0&&S.texture.dispose();const E=d.morphAttributes.position!==void 0,b=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,x=d.morphAttributes.position||[],O=d.morphAttributes.normal||[],z=d.morphAttributes.color||[];let U=0;E===!0&&(U=1),b===!0&&(U=2),y===!0&&(U=3);let et=d.attributes.position.count*U,F=1;et>e.maxTextureSize&&(F=Math.ceil(et/e.maxTextureSize),et=e.maxTextureSize);const P=new Float32Array(et*F*4*g),H=new Nx(P,et,F,g);H.type=Aa,H.needsUpdate=!0;const D=U*4;for(let I=0;I<g;I++){const ot=x[I],st=O[I],mt=z[I],ht=et*F*4*I;for(let X=0;X<ot.count;X++){const rt=X*D;E===!0&&(u.fromBufferAttribute(ot,X),P[ht+rt+0]=u.x,P[ht+rt+1]=u.y,P[ht+rt+2]=u.z,P[ht+rt+3]=0),b===!0&&(u.fromBufferAttribute(st,X),P[ht+rt+4]=u.x,P[ht+rt+5]=u.y,P[ht+rt+6]=u.z,P[ht+rt+7]=0),y===!0&&(u.fromBufferAttribute(mt,X),P[ht+rt+8]=u.x,P[ht+rt+9]=u.y,P[ht+rt+10]=u.z,P[ht+rt+11]=mt.itemSize===4?u.w:1)}}S={count:g,texture:H,size:new ne(et,F)},s.set(d,S),d.addEventListener("dispose",A)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let E=0;for(let y=0;y<_.length;y++)E+=_[y];const b=d.morphTargetsRelative?1:1-E;p.getUniforms().setValue(o,"morphTargetBaseInfluence",b),p.getUniforms().setValue(o,"morphTargetInfluences",_)}p.getUniforms().setValue(o,"morphTargetsTexture",S.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",S.size)}return{update:f}}function hR(o,e,i,s){let u=new WeakMap;function f(p){const _=s.render.frame,v=p.geometry,g=e.get(p,v);if(u.get(g)!==_&&(e.update(g),u.set(g,_)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),u.get(p)!==_&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),u.set(p,_))),p.isSkinnedMesh){const S=p.skeleton;u.get(S)!==_&&(S.update(),u.set(S,_))}return g}function h(){u=new WeakMap}function d(p){const _=p.target;_.removeEventListener("dispose",d),i.remove(_.instanceMatrix),_.instanceColor!==null&&i.remove(_.instanceColor)}return{update:f,dispose:h}}class Hx extends Xn{constructor(e,i,s,u,f,h,d,p,_,v=uo){if(v!==uo&&v!==go)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&v===uo&&(s=Ks),s===void 0&&v===go&&(s=mo),super(null,u,f,h,d,p,v,s,_),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=d!==void 0?d:Bi,this.minFilter=p!==void 0?p:Bi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const Gx=new Xn,Ay=new Hx(1,1),Vx=new Nx,Xx=new JT,kx=new Bx,Ry=[],Cy=[],wy=new Float32Array(16),Dy=new Float32Array(9),Uy=new Float32Array(4);function xo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const u=e*i;let f=Ry[u];if(f===void 0&&(f=new Float32Array(u),Ry[u]=f),e!==0){s.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function pn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function mn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function $c(o,e){let i=Cy[e];i===void 0&&(i=new Int32Array(e),Cy[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function dR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function pR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(pn(i,e))return;o.uniform2fv(this.addr,e),mn(i,e)}}function mR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(pn(i,e))return;o.uniform3fv(this.addr,e),mn(i,e)}}function gR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(pn(i,e))return;o.uniform4fv(this.addr,e),mn(i,e)}}function _R(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(pn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),mn(i,e)}else{if(pn(i,s))return;Uy.set(s),o.uniformMatrix2fv(this.addr,!1,Uy),mn(i,s)}}function vR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(pn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),mn(i,e)}else{if(pn(i,s))return;Dy.set(s),o.uniformMatrix3fv(this.addr,!1,Dy),mn(i,s)}}function yR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(pn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),mn(i,e)}else{if(pn(i,s))return;wy.set(s),o.uniformMatrix4fv(this.addr,!1,wy),mn(i,s)}}function xR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function SR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(pn(i,e))return;o.uniform2iv(this.addr,e),mn(i,e)}}function MR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(pn(i,e))return;o.uniform3iv(this.addr,e),mn(i,e)}}function ER(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(pn(i,e))return;o.uniform4iv(this.addr,e),mn(i,e)}}function TR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function bR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(pn(i,e))return;o.uniform2uiv(this.addr,e),mn(i,e)}}function AR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(pn(i,e))return;o.uniform3uiv(this.addr,e),mn(i,e)}}function RR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(pn(i,e))return;o.uniform4uiv(this.addr,e),mn(i,e)}}function CR(o,e,i){const s=this.cache,u=i.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(Ay.compareFunction=wx,f=Ay):f=Gx,i.setTexture2D(e||f,u)}function wR(o,e,i){const s=this.cache,u=i.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),i.setTexture3D(e||Xx,u)}function DR(o,e,i){const s=this.cache,u=i.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),i.setTextureCube(e||kx,u)}function UR(o,e,i){const s=this.cache,u=i.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),i.setTexture2DArray(e||Vx,u)}function NR(o){switch(o){case 5126:return dR;case 35664:return pR;case 35665:return mR;case 35666:return gR;case 35674:return _R;case 35675:return vR;case 35676:return yR;case 5124:case 35670:return xR;case 35667:case 35671:return SR;case 35668:case 35672:return MR;case 35669:case 35673:return ER;case 5125:return TR;case 36294:return bR;case 36295:return AR;case 36296:return RR;case 35678:case 36198:case 36298:case 36306:case 35682:return CR;case 35679:case 36299:case 36307:return wR;case 35680:case 36300:case 36308:case 36293:return DR;case 36289:case 36303:case 36311:case 36292:return UR}}function LR(o,e){o.uniform1fv(this.addr,e)}function OR(o,e){const i=xo(e,this.size,2);o.uniform2fv(this.addr,i)}function PR(o,e){const i=xo(e,this.size,3);o.uniform3fv(this.addr,i)}function zR(o,e){const i=xo(e,this.size,4);o.uniform4fv(this.addr,i)}function IR(o,e){const i=xo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function BR(o,e){const i=xo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function FR(o,e){const i=xo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function HR(o,e){o.uniform1iv(this.addr,e)}function GR(o,e){o.uniform2iv(this.addr,e)}function VR(o,e){o.uniform3iv(this.addr,e)}function XR(o,e){o.uniform4iv(this.addr,e)}function kR(o,e){o.uniform1uiv(this.addr,e)}function YR(o,e){o.uniform2uiv(this.addr,e)}function qR(o,e){o.uniform3uiv(this.addr,e)}function jR(o,e){o.uniform4uiv(this.addr,e)}function WR(o,e,i){const s=this.cache,u=e.length,f=$c(i,u);pn(s,f)||(o.uniform1iv(this.addr,f),mn(s,f));for(let h=0;h!==u;++h)i.setTexture2D(e[h]||Gx,f[h])}function ZR(o,e,i){const s=this.cache,u=e.length,f=$c(i,u);pn(s,f)||(o.uniform1iv(this.addr,f),mn(s,f));for(let h=0;h!==u;++h)i.setTexture3D(e[h]||Xx,f[h])}function KR(o,e,i){const s=this.cache,u=e.length,f=$c(i,u);pn(s,f)||(o.uniform1iv(this.addr,f),mn(s,f));for(let h=0;h!==u;++h)i.setTextureCube(e[h]||kx,f[h])}function QR(o,e,i){const s=this.cache,u=e.length,f=$c(i,u);pn(s,f)||(o.uniform1iv(this.addr,f),mn(s,f));for(let h=0;h!==u;++h)i.setTexture2DArray(e[h]||Vx,f[h])}function JR(o){switch(o){case 5126:return LR;case 35664:return OR;case 35665:return PR;case 35666:return zR;case 35674:return IR;case 35675:return BR;case 35676:return FR;case 5124:case 35670:return HR;case 35667:case 35671:return GR;case 35668:case 35672:return VR;case 35669:case 35673:return XR;case 5125:return kR;case 36294:return YR;case 36295:return qR;case 36296:return jR;case 35678:case 36198:case 36298:case 36306:case 35682:return WR;case 35679:case 36299:case 36307:return ZR;case 35680:case 36300:case 36308:case 36293:return KR;case 36289:case 36303:case 36311:case 36292:return QR}}class $R{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=NR(i.type)}}class tC{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=JR(i.type)}}class eC{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const u=this.seq;for(let f=0,h=u.length;f!==h;++f){const d=u[f];d.setValue(e,i[d.id],s)}}}const lp=/(\w+)(\])?(\[|\.)?/g;function Ny(o,e){o.seq.push(e),o.map[e.id]=e}function nC(o,e,i){const s=o.name,u=s.length;for(lp.lastIndex=0;;){const f=lp.exec(s),h=lp.lastIndex;let d=f[1];const p=f[2]==="]",_=f[3];if(p&&(d=d|0),_===void 0||_==="["&&h+2===u){Ny(i,_===void 0?new $R(d,o,e):new tC(d,o,e));break}else{let g=i.map[d];g===void 0&&(g=new eC(d),Ny(i,g)),i=g}}}class Gc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let u=0;u<s;++u){const f=e.getActiveUniform(i,u),h=e.getUniformLocation(i,f.name);nC(f,h,this)}}setValue(e,i,s,u){const f=this.map[i];f!==void 0&&f.setValue(e,s,u)}setOptional(e,i,s){const u=i[s];u!==void 0&&this.setValue(e,s,u)}static upload(e,i,s,u){for(let f=0,h=i.length;f!==h;++f){const d=i[f],p=s[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,u)}}static seqWithValue(e,i){const s=[];for(let u=0,f=e.length;u!==f;++u){const h=e[u];h.id in i&&s.push(h)}return s}}function Ly(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const iC=37297;let aC=0;function sC(o,e){const i=o.split(`
`),s=[],u=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=u;h<f;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const Oy=new de;function rC(o){De._getMatrix(Oy,De.workingColorSpace,o);const e=`mat3( ${Oy.elements.map(i=>i.toFixed(4))} )`;switch(De.getTransfer(o)){case Zc:return[e,"LinearTransferOETF"];case Fe:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Py(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),u=o.getShaderInfoLog(e).trim();if(s&&u==="")return"";const f=/ERROR: 0:(\d+)/.exec(u);if(f){const h=parseInt(f[1]);return i.toUpperCase()+`

`+u+`

`+sC(o.getShaderSource(e),h)}else return u}function oC(o,e){const i=rC(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function lC(o,e){let i;switch(e){case TT:i="Linear";break;case bT:i="Reinhard";break;case AT:i="Cineon";break;case RT:i="ACESFilmic";break;case wT:i="AgX";break;case DT:i="Neutral";break;case CT:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Sc=new V;function uC(){De.getLuminanceCoefficients(Sc);const o=Sc.x.toFixed(4),e=Sc.y.toFixed(4),i=Sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cC(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(El).join(`
`)}function fC(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function hC(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let u=0;u<s;u++){const f=o.getActiveAttrib(e,u),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function El(o){return o!==""}function zy(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Iy(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const dC=/^[ \t]*#include +<([\w\d./]+)>/gm;function sm(o){return o.replace(dC,mC)}const pC=new Map;function mC(o,e){let i=me[e];if(i===void 0){const s=pC.get(e);if(s!==void 0)i=me[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return sm(i)}const gC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function By(o){return o.replace(gC,_C)}function _C(o,e,i,s){let u="";for(let f=parseInt(e);f<parseInt(i);f++)u+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function Fy(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function vC(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===mx?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===iT?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ta&&(e="SHADOWMAP_TYPE_VSM"),e}function yC(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case ho:case po:e="ENVMAP_TYPE_CUBE";break;case Wc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function xC(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case po:e="ENVMAP_MODE_REFRACTION";break}return e}function SC(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case gx:e="ENVMAP_BLENDING_MULTIPLY";break;case MT:e="ENVMAP_BLENDING_MIX";break;case ET:e="ENVMAP_BLENDING_ADD";break}return e}function MC(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function EC(o,e,i,s){const u=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=vC(i),_=yC(i),v=xC(i),g=SC(i),S=MC(i),M=cC(i),E=fC(f),b=u.createProgram();let y,x,O=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(El).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(El).join(`
`),x.length>0&&(x+=`
`)):(y=[Fy(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(El).join(`
`),x=[Fy(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.envMap?"#define "+v:"",i.envMap?"#define "+g:"",S?"#define CUBEUV_TEXEL_WIDTH "+S.texelWidth:"",S?"#define CUBEUV_TEXEL_HEIGHT "+S.texelHeight:"",S?"#define CUBEUV_MAX_MIP "+S.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ds?"#define TONE_MAPPING":"",i.toneMapping!==ds?me.tonemapping_pars_fragment:"",i.toneMapping!==ds?lC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,oC("linearToOutputTexel",i.outputColorSpace),uC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(El).join(`
`)),h=sm(h),h=zy(h,i),h=Iy(h,i),d=sm(d),d=zy(d,i),d=Iy(d,i),h=By(h),d=By(d),i.isRawShaderMaterial!==!0&&(O=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",i.glslVersion===Jv?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Jv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const z=O+y+h,U=O+x+d,et=Ly(u,u.VERTEX_SHADER,z),F=Ly(u,u.FRAGMENT_SHADER,U);u.attachShader(b,et),u.attachShader(b,F),i.index0AttributeName!==void 0?u.bindAttribLocation(b,0,i.index0AttributeName):i.morphTargets===!0&&u.bindAttribLocation(b,0,"position"),u.linkProgram(b);function P(I){if(o.debug.checkShaderErrors){const ot=u.getProgramInfoLog(b).trim(),st=u.getShaderInfoLog(et).trim(),mt=u.getShaderInfoLog(F).trim();let ht=!0,X=!0;if(u.getProgramParameter(b,u.LINK_STATUS)===!1)if(ht=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,b,et,F);else{const rt=Py(u,et,"vertex"),Q=Py(u,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(b,u.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+ot+`
`+rt+`
`+Q)}else ot!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ot):(st===""||mt==="")&&(X=!1);X&&(I.diagnostics={runnable:ht,programLog:ot,vertexShader:{log:st,prefix:y},fragmentShader:{log:mt,prefix:x}})}u.deleteShader(et),u.deleteShader(F),H=new Gc(u,b),D=hC(u,b)}let H;this.getUniforms=function(){return H===void 0&&P(this),H};let D;this.getAttributes=function(){return D===void 0&&P(this),D};let A=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=u.getProgramParameter(b,iC)),A},this.destroy=function(){s.releaseStatesOfProgram(this),u.deleteProgram(b),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=aC++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=et,this.fragmentShader=F,this}let TC=0;class bC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,u=this._getShaderStage(i),f=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(u)===!1&&(h.add(u),u.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new AC(e),i.set(e,s)),s}}class AC{constructor(e){this.id=TC++,this.code=e,this.usedTimes=0}}function RC(o,e,i,s,u,f,h){const d=new vm,p=new bC,_=new Set,v=[],g=u.logarithmicDepthBuffer,S=u.vertexTextures;let M=u.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(D){return _.add(D),D===0?"uv":`uv${D}`}function y(D,A,I,ot,st){const mt=ot.fog,ht=st.geometry,X=D.isMeshStandardMaterial?ot.environment:null,rt=(D.isMeshStandardMaterial?i:e).get(D.envMap||X),Q=rt&&rt.mapping===Wc?rt.image.height:null,xt=E[D.type];D.precision!==null&&(M=u.getMaxPrecision(D.precision),M!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",M,"instead."));const St=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,Vt=St!==void 0?St.length:0;let ae=0;ht.morphAttributes.position!==void 0&&(ae=1),ht.morphAttributes.normal!==void 0&&(ae=2),ht.morphAttributes.color!==void 0&&(ae=3);let ve,w,Y,vt;if(xt){const be=Ji[xt];ve=be.vertexShader,w=be.fragmentShader}else ve=D.vertexShader,w=D.fragmentShader,p.update(D),Y=p.getVertexShaderID(D),vt=p.getFragmentShaderID(D);const ft=o.getRenderTarget(),Ct=o.state.buffers.depth.getReversed(),Nt=st.isInstancedMesh===!0,Gt=st.isBatchedMesh===!0,Rt=!!D.map,wt=!!D.matcap,Re=!!rt,W=!!D.aoMap,Ke=!!D.lightMap,oe=!!D.bumpMap,$t=!!D.normalMap,Lt=!!D.displacementMap,pe=!!D.emissiveMap,Kt=!!D.metalnessMap,N=!!D.roughnessMap,R=D.anisotropy>0,it=D.clearcoat>0,_t=D.dispersion>0,J=D.iridescence>0,nt=D.sheen>0,Dt=D.transmission>0,Et=R&&!!D.anisotropyMap,Tt=it&&!!D.clearcoatMap,ee=it&&!!D.clearcoatNormalMap,Mt=it&&!!D.clearcoatRoughnessMap,Ot=J&&!!D.iridescenceMap,Xt=J&&!!D.iridescenceThicknessMap,kt=nt&&!!D.sheenColorMap,Pt=nt&&!!D.sheenRoughnessMap,ie=!!D.specularMap,se=!!D.specularColorMap,Te=!!D.specularIntensityMap,G=Dt&&!!D.transmissionMap,bt=Dt&&!!D.thicknessMap,ut=!!D.gradientMap,yt=!!D.alphaMap,zt=D.alphaTest>0,Ht=!!D.alphaHash,ue=!!D.extensions;let We=ds;D.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(We=o.toneMapping);const gn={shaderID:xt,shaderType:D.type,shaderName:D.name,vertexShader:ve,fragmentShader:w,defines:D.defines,customVertexShaderID:Y,customFragmentShaderID:vt,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:M,batching:Gt,batchingColor:Gt&&st._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&st.instanceColor!==null,instancingMorph:Nt&&st.morphTexture!==null,supportsVertexTextures:S,outputColorSpace:ft===null?o.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:vo,alphaToCoverage:!!D.alphaToCoverage,map:Rt,matcap:wt,envMap:Re,envMapMode:Re&&rt.mapping,envMapCubeUVHeight:Q,aoMap:W,lightMap:Ke,bumpMap:oe,normalMap:$t,displacementMap:S&&Lt,emissiveMap:pe,normalMapObjectSpace:$t&&D.normalMapType===OT,normalMapTangentSpace:$t&&D.normalMapType===Cx,metalnessMap:Kt,roughnessMap:N,anisotropy:R,anisotropyMap:Et,clearcoat:it,clearcoatMap:Tt,clearcoatNormalMap:ee,clearcoatRoughnessMap:Mt,dispersion:_t,iridescence:J,iridescenceMap:Ot,iridescenceThicknessMap:Xt,sheen:nt,sheenColorMap:kt,sheenRoughnessMap:Pt,specularMap:ie,specularColorMap:se,specularIntensityMap:Te,transmission:Dt,transmissionMap:G,thicknessMap:bt,gradientMap:ut,opaque:D.transparent===!1&&D.blending===lo&&D.alphaToCoverage===!1,alphaMap:yt,alphaTest:zt,alphaHash:Ht,combine:D.combine,mapUv:Rt&&b(D.map.channel),aoMapUv:W&&b(D.aoMap.channel),lightMapUv:Ke&&b(D.lightMap.channel),bumpMapUv:oe&&b(D.bumpMap.channel),normalMapUv:$t&&b(D.normalMap.channel),displacementMapUv:Lt&&b(D.displacementMap.channel),emissiveMapUv:pe&&b(D.emissiveMap.channel),metalnessMapUv:Kt&&b(D.metalnessMap.channel),roughnessMapUv:N&&b(D.roughnessMap.channel),anisotropyMapUv:Et&&b(D.anisotropyMap.channel),clearcoatMapUv:Tt&&b(D.clearcoatMap.channel),clearcoatNormalMapUv:ee&&b(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&b(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&b(D.iridescenceMap.channel),iridescenceThicknessMapUv:Xt&&b(D.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&b(D.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&b(D.sheenRoughnessMap.channel),specularMapUv:ie&&b(D.specularMap.channel),specularColorMapUv:se&&b(D.specularColorMap.channel),specularIntensityMapUv:Te&&b(D.specularIntensityMap.channel),transmissionMapUv:G&&b(D.transmissionMap.channel),thicknessMapUv:bt&&b(D.thicknessMap.channel),alphaMapUv:yt&&b(D.alphaMap.channel),vertexTangents:!!ht.attributes.tangent&&($t||R),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,pointsUvs:st.isPoints===!0&&!!ht.attributes.uv&&(Rt||yt),fog:!!mt,useFog:D.fog===!0,fogExp2:!!mt&&mt.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:Ct,skinning:st.isSkinnedMesh===!0,morphTargets:ht.morphAttributes.position!==void 0,morphNormals:ht.morphAttributes.normal!==void 0,morphColors:ht.morphAttributes.color!==void 0,morphTargetsCount:Vt,morphTextureStride:ae,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:D.dithering,shadowMapEnabled:o.shadowMap.enabled&&I.length>0,shadowMapType:o.shadowMap.type,toneMapping:We,decodeVideoTexture:Rt&&D.map.isVideoTexture===!0&&De.getTransfer(D.map.colorSpace)===Fe,decodeVideoTextureEmissive:pe&&D.emissiveMap.isVideoTexture===!0&&De.getTransfer(D.emissiveMap.colorSpace)===Fe,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===ba,flipSided:D.side===Jn,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:ue&&D.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&D.extensions.multiDraw===!0||Gt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return gn.vertexUv1s=_.has(1),gn.vertexUv2s=_.has(2),gn.vertexUv3s=_.has(3),_.clear(),gn}function x(D){const A=[];if(D.shaderID?A.push(D.shaderID):(A.push(D.customVertexShaderID),A.push(D.customFragmentShaderID)),D.defines!==void 0)for(const I in D.defines)A.push(I),A.push(D.defines[I]);return D.isRawShaderMaterial===!1&&(O(A,D),z(A,D),A.push(o.outputColorSpace)),A.push(D.customProgramCacheKey),A.join()}function O(D,A){D.push(A.precision),D.push(A.outputColorSpace),D.push(A.envMapMode),D.push(A.envMapCubeUVHeight),D.push(A.mapUv),D.push(A.alphaMapUv),D.push(A.lightMapUv),D.push(A.aoMapUv),D.push(A.bumpMapUv),D.push(A.normalMapUv),D.push(A.displacementMapUv),D.push(A.emissiveMapUv),D.push(A.metalnessMapUv),D.push(A.roughnessMapUv),D.push(A.anisotropyMapUv),D.push(A.clearcoatMapUv),D.push(A.clearcoatNormalMapUv),D.push(A.clearcoatRoughnessMapUv),D.push(A.iridescenceMapUv),D.push(A.iridescenceThicknessMapUv),D.push(A.sheenColorMapUv),D.push(A.sheenRoughnessMapUv),D.push(A.specularMapUv),D.push(A.specularColorMapUv),D.push(A.specularIntensityMapUv),D.push(A.transmissionMapUv),D.push(A.thicknessMapUv),D.push(A.combine),D.push(A.fogExp2),D.push(A.sizeAttenuation),D.push(A.morphTargetsCount),D.push(A.morphAttributeCount),D.push(A.numDirLights),D.push(A.numPointLights),D.push(A.numSpotLights),D.push(A.numSpotLightMaps),D.push(A.numHemiLights),D.push(A.numRectAreaLights),D.push(A.numDirLightShadows),D.push(A.numPointLightShadows),D.push(A.numSpotLightShadows),D.push(A.numSpotLightShadowsWithMaps),D.push(A.numLightProbes),D.push(A.shadowMapType),D.push(A.toneMapping),D.push(A.numClippingPlanes),D.push(A.numClipIntersection),D.push(A.depthPacking)}function z(D,A){d.disableAll(),A.supportsVertexTextures&&d.enable(0),A.instancing&&d.enable(1),A.instancingColor&&d.enable(2),A.instancingMorph&&d.enable(3),A.matcap&&d.enable(4),A.envMap&&d.enable(5),A.normalMapObjectSpace&&d.enable(6),A.normalMapTangentSpace&&d.enable(7),A.clearcoat&&d.enable(8),A.iridescence&&d.enable(9),A.alphaTest&&d.enable(10),A.vertexColors&&d.enable(11),A.vertexAlphas&&d.enable(12),A.vertexUv1s&&d.enable(13),A.vertexUv2s&&d.enable(14),A.vertexUv3s&&d.enable(15),A.vertexTangents&&d.enable(16),A.anisotropy&&d.enable(17),A.alphaHash&&d.enable(18),A.batching&&d.enable(19),A.dispersion&&d.enable(20),A.batchingColor&&d.enable(21),D.push(d.mask),d.disableAll(),A.fog&&d.enable(0),A.useFog&&d.enable(1),A.flatShading&&d.enable(2),A.logarithmicDepthBuffer&&d.enable(3),A.reverseDepthBuffer&&d.enable(4),A.skinning&&d.enable(5),A.morphTargets&&d.enable(6),A.morphNormals&&d.enable(7),A.morphColors&&d.enable(8),A.premultipliedAlpha&&d.enable(9),A.shadowMapEnabled&&d.enable(10),A.doubleSided&&d.enable(11),A.flipSided&&d.enable(12),A.useDepthPacking&&d.enable(13),A.dithering&&d.enable(14),A.transmission&&d.enable(15),A.sheen&&d.enable(16),A.opaque&&d.enable(17),A.pointsUvs&&d.enable(18),A.decodeVideoTexture&&d.enable(19),A.decodeVideoTextureEmissive&&d.enable(20),A.alphaToCoverage&&d.enable(21),D.push(d.mask)}function U(D){const A=E[D.type];let I;if(A){const ot=Ji[A];I=cb.clone(ot.uniforms)}else I=D.uniforms;return I}function et(D,A){let I;for(let ot=0,st=v.length;ot<st;ot++){const mt=v[ot];if(mt.cacheKey===A){I=mt,++I.usedTimes;break}}return I===void 0&&(I=new EC(o,A,D,f),v.push(I)),I}function F(D){if(--D.usedTimes===0){const A=v.indexOf(D);v[A]=v[v.length-1],v.pop(),D.destroy()}}function P(D){p.remove(D)}function H(){p.dispose()}return{getParameters:y,getProgramCacheKey:x,getUniforms:U,acquireProgram:et,releaseProgram:F,releaseShaderCache:P,programs:v,dispose:H}}function CC(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function u(h,d,p){o.get(h)[d]=p}function f(){o=new WeakMap}return{has:e,get:i,remove:s,update:u,dispose:f}}function wC(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Hy(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Gy(){const o=[];let e=0;const i=[],s=[],u=[];function f(){e=0,i.length=0,s.length=0,u.length=0}function h(g,S,M,E,b,y){let x=o[e];return x===void 0?(x={id:g.id,object:g,geometry:S,material:M,groupOrder:E,renderOrder:g.renderOrder,z:b,group:y},o[e]=x):(x.id=g.id,x.object=g,x.geometry=S,x.material=M,x.groupOrder=E,x.renderOrder=g.renderOrder,x.z=b,x.group=y),e++,x}function d(g,S,M,E,b,y){const x=h(g,S,M,E,b,y);M.transmission>0?s.push(x):M.transparent===!0?u.push(x):i.push(x)}function p(g,S,M,E,b,y){const x=h(g,S,M,E,b,y);M.transmission>0?s.unshift(x):M.transparent===!0?u.unshift(x):i.unshift(x)}function _(g,S){i.length>1&&i.sort(g||wC),s.length>1&&s.sort(S||Hy),u.length>1&&u.sort(S||Hy)}function v(){for(let g=e,S=o.length;g<S;g++){const M=o[g];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:s,transparent:u,init:f,push:d,unshift:p,finish:v,sort:_}}function DC(){let o=new WeakMap;function e(s,u){const f=o.get(s);let h;return f===void 0?(h=new Gy,o.set(s,[h])):u>=f.length?(h=new Gy,f.push(h)):h=f[u],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function UC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new V,color:new ye};break;case"SpotLight":i={position:new V,direction:new V,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new V,color:new ye,distance:0,decay:0};break;case"HemisphereLight":i={direction:new V,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":i={color:new ye,position:new V,halfWidth:new V,halfHeight:new V};break}return o[e.id]=i,i}}}function NC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let LC=0;function OC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function PC(o){const e=new UC,i=NC(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let _=0;_<9;_++)s.probe.push(new V);const u=new V,f=new je,h=new je;function d(_){let v=0,g=0,S=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let M=0,E=0,b=0,y=0,x=0,O=0,z=0,U=0,et=0,F=0,P=0;_.sort(OC);for(let D=0,A=_.length;D<A;D++){const I=_[D],ot=I.color,st=I.intensity,mt=I.distance,ht=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)v+=ot.r*st,g+=ot.g*st,S+=ot.b*st;else if(I.isLightProbe){for(let X=0;X<9;X++)s.probe[X].addScaledVector(I.sh.coefficients[X],st);P++}else if(I.isDirectionalLight){const X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const rt=I.shadow,Q=i.get(I);Q.shadowIntensity=rt.intensity,Q.shadowBias=rt.bias,Q.shadowNormalBias=rt.normalBias,Q.shadowRadius=rt.radius,Q.shadowMapSize=rt.mapSize,s.directionalShadow[M]=Q,s.directionalShadowMap[M]=ht,s.directionalShadowMatrix[M]=I.shadow.matrix,O++}s.directional[M]=X,M++}else if(I.isSpotLight){const X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(ot).multiplyScalar(st),X.distance=mt,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,s.spot[b]=X;const rt=I.shadow;if(I.map&&(s.spotLightMap[et]=I.map,et++,rt.updateMatrices(I),I.castShadow&&F++),s.spotLightMatrix[b]=rt.matrix,I.castShadow){const Q=i.get(I);Q.shadowIntensity=rt.intensity,Q.shadowBias=rt.bias,Q.shadowNormalBias=rt.normalBias,Q.shadowRadius=rt.radius,Q.shadowMapSize=rt.mapSize,s.spotShadow[b]=Q,s.spotShadowMap[b]=ht,U++}b++}else if(I.isRectAreaLight){const X=e.get(I);X.color.copy(ot).multiplyScalar(st),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),s.rectArea[y]=X,y++}else if(I.isPointLight){const X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){const rt=I.shadow,Q=i.get(I);Q.shadowIntensity=rt.intensity,Q.shadowBias=rt.bias,Q.shadowNormalBias=rt.normalBias,Q.shadowRadius=rt.radius,Q.shadowMapSize=rt.mapSize,Q.shadowCameraNear=rt.camera.near,Q.shadowCameraFar=rt.camera.far,s.pointShadow[E]=Q,s.pointShadowMap[E]=ht,s.pointShadowMatrix[E]=I.shadow.matrix,z++}s.point[E]=X,E++}else if(I.isHemisphereLight){const X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(st),X.groundColor.copy(I.groundColor).multiplyScalar(st),s.hemi[x]=X,x++}}y>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=It.LTC_FLOAT_1,s.rectAreaLTC2=It.LTC_FLOAT_2):(s.rectAreaLTC1=It.LTC_HALF_1,s.rectAreaLTC2=It.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=g,s.ambient[2]=S;const H=s.hash;(H.directionalLength!==M||H.pointLength!==E||H.spotLength!==b||H.rectAreaLength!==y||H.hemiLength!==x||H.numDirectionalShadows!==O||H.numPointShadows!==z||H.numSpotShadows!==U||H.numSpotMaps!==et||H.numLightProbes!==P)&&(s.directional.length=M,s.spot.length=b,s.rectArea.length=y,s.point.length=E,s.hemi.length=x,s.directionalShadow.length=O,s.directionalShadowMap.length=O,s.pointShadow.length=z,s.pointShadowMap.length=z,s.spotShadow.length=U,s.spotShadowMap.length=U,s.directionalShadowMatrix.length=O,s.pointShadowMatrix.length=z,s.spotLightMatrix.length=U+et-F,s.spotLightMap.length=et,s.numSpotLightShadowsWithMaps=F,s.numLightProbes=P,H.directionalLength=M,H.pointLength=E,H.spotLength=b,H.rectAreaLength=y,H.hemiLength=x,H.numDirectionalShadows=O,H.numPointShadows=z,H.numSpotShadows=U,H.numSpotMaps=et,H.numLightProbes=P,s.version=LC++)}function p(_,v){let g=0,S=0,M=0,E=0,b=0;const y=v.matrixWorldInverse;for(let x=0,O=_.length;x<O;x++){const z=_[x];if(z.isDirectionalLight){const U=s.directional[g];U.direction.setFromMatrixPosition(z.matrixWorld),u.setFromMatrixPosition(z.target.matrixWorld),U.direction.sub(u),U.direction.transformDirection(y),g++}else if(z.isSpotLight){const U=s.spot[M];U.position.setFromMatrixPosition(z.matrixWorld),U.position.applyMatrix4(y),U.direction.setFromMatrixPosition(z.matrixWorld),u.setFromMatrixPosition(z.target.matrixWorld),U.direction.sub(u),U.direction.transformDirection(y),M++}else if(z.isRectAreaLight){const U=s.rectArea[E];U.position.setFromMatrixPosition(z.matrixWorld),U.position.applyMatrix4(y),h.identity(),f.copy(z.matrixWorld),f.premultiply(y),h.extractRotation(f),U.halfWidth.set(z.width*.5,0,0),U.halfHeight.set(0,z.height*.5,0),U.halfWidth.applyMatrix4(h),U.halfHeight.applyMatrix4(h),E++}else if(z.isPointLight){const U=s.point[S];U.position.setFromMatrixPosition(z.matrixWorld),U.position.applyMatrix4(y),S++}else if(z.isHemisphereLight){const U=s.hemi[b];U.direction.setFromMatrixPosition(z.matrixWorld),U.direction.transformDirection(y),b++}}}return{setup:d,setupView:p,state:s}}function Vy(o){const e=new PC(o),i=[],s=[];function u(v){_.camera=v,i.length=0,s.length=0}function f(v){i.push(v)}function h(v){s.push(v)}function d(){e.setup(i)}function p(v){e.setupView(i,v)}const _={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:u,state:_,setupLights:d,setupLightsView:p,pushLight:f,pushShadow:h}}function zC(o){let e=new WeakMap;function i(u,f=0){const h=e.get(u);let d;return h===void 0?(d=new Vy(o),e.set(u,[d])):f>=h.length?(d=new Vy(o),h.push(d)):d=h[f],d}function s(){e=new WeakMap}return{get:i,dispose:s}}class IC extends tr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=NT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class BC extends tr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const FC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,HC=`uniform sampler2D shadow_pass;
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
}`;function GC(o,e,i){let s=new ym;const u=new ne,f=new ne,h=new en,d=new IC({depthPacking:LT}),p=new BC,_={},v=i.maxTextureSize,g={[ms]:Jn,[Jn]:ms,[ba]:ba},S=new gs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:FC,fragmentShader:HC}),M=S.clone();M.defines.HORIZONTAL_PASS=1;const E=new Ri;E.setAttribute("position",new Fi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new mi(E,S),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mx;let x=this.type;this.render=function(F,P,H){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||F.length===0)return;const D=o.getRenderTarget(),A=o.getActiveCubeFace(),I=o.getActiveMipmapLevel(),ot=o.state;ot.setBlending(hs),ot.buffers.color.setClear(1,1,1,1),ot.buffers.depth.setTest(!0),ot.setScissorTest(!1);const st=x!==Ta&&this.type===Ta,mt=x===Ta&&this.type!==Ta;for(let ht=0,X=F.length;ht<X;ht++){const rt=F[ht],Q=rt.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;u.copy(Q.mapSize);const xt=Q.getFrameExtents();if(u.multiply(xt),f.copy(Q.mapSize),(u.x>v||u.y>v)&&(u.x>v&&(f.x=Math.floor(v/xt.x),u.x=f.x*xt.x,Q.mapSize.x=f.x),u.y>v&&(f.y=Math.floor(v/xt.y),u.y=f.y*xt.y,Q.mapSize.y=f.y)),Q.map===null||st===!0||mt===!0){const Vt=this.type!==Ta?{minFilter:Bi,magFilter:Bi}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Qs(u.x,u.y,Vt),Q.map.texture.name=rt.name+".shadowMap",Q.camera.updateProjectionMatrix()}o.setRenderTarget(Q.map),o.clear();const St=Q.getViewportCount();for(let Vt=0;Vt<St;Vt++){const ae=Q.getViewport(Vt);h.set(f.x*ae.x,f.y*ae.y,f.x*ae.z,f.y*ae.w),ot.viewport(h),Q.updateMatrices(rt,Vt),s=Q.getFrustum(),U(P,H,Q.camera,rt,this.type)}Q.isPointLightShadow!==!0&&this.type===Ta&&O(Q,H),Q.needsUpdate=!1}x=this.type,y.needsUpdate=!1,o.setRenderTarget(D,A,I)};function O(F,P){const H=e.update(b);S.defines.VSM_SAMPLES!==F.blurSamples&&(S.defines.VSM_SAMPLES=F.blurSamples,M.defines.VSM_SAMPLES=F.blurSamples,S.needsUpdate=!0,M.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Qs(u.x,u.y)),S.uniforms.shadow_pass.value=F.map.texture,S.uniforms.resolution.value=F.mapSize,S.uniforms.radius.value=F.radius,o.setRenderTarget(F.mapPass),o.clear(),o.renderBufferDirect(P,null,H,S,b,null),M.uniforms.shadow_pass.value=F.mapPass.texture,M.uniforms.resolution.value=F.mapSize,M.uniforms.radius.value=F.radius,o.setRenderTarget(F.map),o.clear(),o.renderBufferDirect(P,null,H,M,b,null)}function z(F,P,H,D){let A=null;const I=H.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(I!==void 0)A=I;else if(A=H.isPointLight===!0?p:d,o.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const ot=A.uuid,st=P.uuid;let mt=_[ot];mt===void 0&&(mt={},_[ot]=mt);let ht=mt[st];ht===void 0&&(ht=A.clone(),mt[st]=ht,P.addEventListener("dispose",et)),A=ht}if(A.visible=P.visible,A.wireframe=P.wireframe,D===Ta?A.side=P.shadowSide!==null?P.shadowSide:P.side:A.side=P.shadowSide!==null?P.shadowSide:g[P.side],A.alphaMap=P.alphaMap,A.alphaTest=P.alphaTest,A.map=P.map,A.clipShadows=P.clipShadows,A.clippingPlanes=P.clippingPlanes,A.clipIntersection=P.clipIntersection,A.displacementMap=P.displacementMap,A.displacementScale=P.displacementScale,A.displacementBias=P.displacementBias,A.wireframeLinewidth=P.wireframeLinewidth,A.linewidth=P.linewidth,H.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const ot=o.properties.get(A);ot.light=H}return A}function U(F,P,H,D,A){if(F.visible===!1)return;if(F.layers.test(P.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&A===Ta)&&(!F.frustumCulled||s.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,F.matrixWorld);const st=e.update(F),mt=F.material;if(Array.isArray(mt)){const ht=st.groups;for(let X=0,rt=ht.length;X<rt;X++){const Q=ht[X],xt=mt[Q.materialIndex];if(xt&&xt.visible){const St=z(F,xt,D,A);F.onBeforeShadow(o,F,P,H,st,St,Q),o.renderBufferDirect(H,null,st,St,F,Q),F.onAfterShadow(o,F,P,H,st,St,Q)}}}else if(mt.visible){const ht=z(F,mt,D,A);F.onBeforeShadow(o,F,P,H,st,ht,null),o.renderBufferDirect(H,null,st,ht,F,null),F.onAfterShadow(o,F,P,H,st,ht,null)}}const ot=F.children;for(let st=0,mt=ot.length;st<mt;st++)U(ot[st],P,H,D,A)}function et(F){F.target.removeEventListener("dispose",et);for(const H in _){const D=_[H],A=F.target.uuid;A in D&&(D[A].dispose(),delete D[A])}}}const VC={[xp]:Sp,[Mp]:bp,[Ep]:Ap,[fo]:Tp,[Sp]:xp,[bp]:Mp,[Ap]:Ep,[Tp]:fo};function XC(o,e){function i(){let G=!1;const bt=new en;let ut=null;const yt=new en(0,0,0,0);return{setMask:function(zt){ut!==zt&&!G&&(o.colorMask(zt,zt,zt,zt),ut=zt)},setLocked:function(zt){G=zt},setClear:function(zt,Ht,ue,We,gn){gn===!0&&(zt*=We,Ht*=We,ue*=We),bt.set(zt,Ht,ue,We),yt.equals(bt)===!1&&(o.clearColor(zt,Ht,ue,We),yt.copy(bt))},reset:function(){G=!1,ut=null,yt.set(-1,0,0,0)}}}function s(){let G=!1,bt=!1,ut=null,yt=null,zt=null;return{setReversed:function(Ht){if(bt!==Ht){const ue=e.get("EXT_clip_control");bt?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT);const We=zt;zt=null,this.setClear(We)}bt=Ht},getReversed:function(){return bt},setTest:function(Ht){Ht?ft(o.DEPTH_TEST):Ct(o.DEPTH_TEST)},setMask:function(Ht){ut!==Ht&&!G&&(o.depthMask(Ht),ut=Ht)},setFunc:function(Ht){if(bt&&(Ht=VC[Ht]),yt!==Ht){switch(Ht){case xp:o.depthFunc(o.NEVER);break;case Sp:o.depthFunc(o.ALWAYS);break;case Mp:o.depthFunc(o.LESS);break;case fo:o.depthFunc(o.LEQUAL);break;case Ep:o.depthFunc(o.EQUAL);break;case Tp:o.depthFunc(o.GEQUAL);break;case bp:o.depthFunc(o.GREATER);break;case Ap:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}yt=Ht}},setLocked:function(Ht){G=Ht},setClear:function(Ht){zt!==Ht&&(bt&&(Ht=1-Ht),o.clearDepth(Ht),zt=Ht)},reset:function(){G=!1,ut=null,yt=null,zt=null,bt=!1}}}function u(){let G=!1,bt=null,ut=null,yt=null,zt=null,Ht=null,ue=null,We=null,gn=null;return{setTest:function(be){G||(be?ft(o.STENCIL_TEST):Ct(o.STENCIL_TEST))},setMask:function(be){bt!==be&&!G&&(o.stencilMask(be),bt=be)},setFunc:function(be,qe,_n){(ut!==be||yt!==qe||zt!==_n)&&(o.stencilFunc(be,qe,_n),ut=be,yt=qe,zt=_n)},setOp:function(be,qe,_n){(Ht!==be||ue!==qe||We!==_n)&&(o.stencilOp(be,qe,_n),Ht=be,ue=qe,We=_n)},setLocked:function(be){G=be},setClear:function(be){gn!==be&&(o.clearStencil(be),gn=be)},reset:function(){G=!1,bt=null,ut=null,yt=null,zt=null,Ht=null,ue=null,We=null,gn=null}}}const f=new i,h=new s,d=new u,p=new WeakMap,_=new WeakMap;let v={},g={},S=new WeakMap,M=[],E=null,b=!1,y=null,x=null,O=null,z=null,U=null,et=null,F=null,P=new ye(0,0,0),H=0,D=!1,A=null,I=null,ot=null,st=null,mt=null;const ht=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,rt=0;const Q=o.getParameter(o.VERSION);Q.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(Q)[1]),X=rt>=1):Q.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),X=rt>=2);let xt=null,St={};const Vt=o.getParameter(o.SCISSOR_BOX),ae=o.getParameter(o.VIEWPORT),ve=new en().fromArray(Vt),w=new en().fromArray(ae);function Y(G,bt,ut,yt){const zt=new Uint8Array(4),Ht=o.createTexture();o.bindTexture(G,Ht),o.texParameteri(G,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(G,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let ue=0;ue<ut;ue++)G===o.TEXTURE_3D||G===o.TEXTURE_2D_ARRAY?o.texImage3D(bt,0,o.RGBA,1,1,yt,0,o.RGBA,o.UNSIGNED_BYTE,zt):o.texImage2D(bt+ue,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,zt);return Ht}const vt={};vt[o.TEXTURE_2D]=Y(o.TEXTURE_2D,o.TEXTURE_2D,1),vt[o.TEXTURE_CUBE_MAP]=Y(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[o.TEXTURE_2D_ARRAY]=Y(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),vt[o.TEXTURE_3D]=Y(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ft(o.DEPTH_TEST),h.setFunc(fo),oe(!1),$t(jv),ft(o.CULL_FACE),W(hs);function ft(G){v[G]!==!0&&(o.enable(G),v[G]=!0)}function Ct(G){v[G]!==!1&&(o.disable(G),v[G]=!1)}function Nt(G,bt){return g[G]!==bt?(o.bindFramebuffer(G,bt),g[G]=bt,G===o.DRAW_FRAMEBUFFER&&(g[o.FRAMEBUFFER]=bt),G===o.FRAMEBUFFER&&(g[o.DRAW_FRAMEBUFFER]=bt),!0):!1}function Gt(G,bt){let ut=M,yt=!1;if(G){ut=S.get(bt),ut===void 0&&(ut=[],S.set(bt,ut));const zt=G.textures;if(ut.length!==zt.length||ut[0]!==o.COLOR_ATTACHMENT0){for(let Ht=0,ue=zt.length;Ht<ue;Ht++)ut[Ht]=o.COLOR_ATTACHMENT0+Ht;ut.length=zt.length,yt=!0}}else ut[0]!==o.BACK&&(ut[0]=o.BACK,yt=!0);yt&&o.drawBuffers(ut)}function Rt(G){return E!==G?(o.useProgram(G),E=G,!0):!1}const wt={[qs]:o.FUNC_ADD,[sT]:o.FUNC_SUBTRACT,[rT]:o.FUNC_REVERSE_SUBTRACT};wt[oT]=o.MIN,wt[lT]=o.MAX;const Re={[uT]:o.ZERO,[cT]:o.ONE,[fT]:o.SRC_COLOR,[vp]:o.SRC_ALPHA,[_T]:o.SRC_ALPHA_SATURATE,[mT]:o.DST_COLOR,[dT]:o.DST_ALPHA,[hT]:o.ONE_MINUS_SRC_COLOR,[yp]:o.ONE_MINUS_SRC_ALPHA,[gT]:o.ONE_MINUS_DST_COLOR,[pT]:o.ONE_MINUS_DST_ALPHA,[vT]:o.CONSTANT_COLOR,[yT]:o.ONE_MINUS_CONSTANT_COLOR,[xT]:o.CONSTANT_ALPHA,[ST]:o.ONE_MINUS_CONSTANT_ALPHA};function W(G,bt,ut,yt,zt,Ht,ue,We,gn,be){if(G===hs){b===!0&&(Ct(o.BLEND),b=!1);return}if(b===!1&&(ft(o.BLEND),b=!0),G!==aT){if(G!==y||be!==D){if((x!==qs||U!==qs)&&(o.blendEquation(o.FUNC_ADD),x=qs,U=qs),be)switch(G){case lo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Wv:o.blendFunc(o.ONE,o.ONE);break;case Zv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Kv:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case lo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Wv:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Zv:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Kv:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}O=null,z=null,et=null,F=null,P.set(0,0,0),H=0,y=G,D=be}return}zt=zt||bt,Ht=Ht||ut,ue=ue||yt,(bt!==x||zt!==U)&&(o.blendEquationSeparate(wt[bt],wt[zt]),x=bt,U=zt),(ut!==O||yt!==z||Ht!==et||ue!==F)&&(o.blendFuncSeparate(Re[ut],Re[yt],Re[Ht],Re[ue]),O=ut,z=yt,et=Ht,F=ue),(We.equals(P)===!1||gn!==H)&&(o.blendColor(We.r,We.g,We.b,gn),P.copy(We),H=gn),y=G,D=!1}function Ke(G,bt){G.side===ba?Ct(o.CULL_FACE):ft(o.CULL_FACE);let ut=G.side===Jn;bt&&(ut=!ut),oe(ut),G.blending===lo&&G.transparent===!1?W(hs):W(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),h.setFunc(G.depthFunc),h.setTest(G.depthTest),h.setMask(G.depthWrite),f.setMask(G.colorWrite);const yt=G.stencilWrite;d.setTest(yt),yt&&(d.setMask(G.stencilWriteMask),d.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),d.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),pe(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ft(o.SAMPLE_ALPHA_TO_COVERAGE):Ct(o.SAMPLE_ALPHA_TO_COVERAGE)}function oe(G){A!==G&&(G?o.frontFace(o.CW):o.frontFace(o.CCW),A=G)}function $t(G){G!==eT?(ft(o.CULL_FACE),G!==I&&(G===jv?o.cullFace(o.BACK):G===nT?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Ct(o.CULL_FACE),I=G}function Lt(G){G!==ot&&(X&&o.lineWidth(G),ot=G)}function pe(G,bt,ut){G?(ft(o.POLYGON_OFFSET_FILL),(st!==bt||mt!==ut)&&(o.polygonOffset(bt,ut),st=bt,mt=ut)):Ct(o.POLYGON_OFFSET_FILL)}function Kt(G){G?ft(o.SCISSOR_TEST):Ct(o.SCISSOR_TEST)}function N(G){G===void 0&&(G=o.TEXTURE0+ht-1),xt!==G&&(o.activeTexture(G),xt=G)}function R(G,bt,ut){ut===void 0&&(xt===null?ut=o.TEXTURE0+ht-1:ut=xt);let yt=St[ut];yt===void 0&&(yt={type:void 0,texture:void 0},St[ut]=yt),(yt.type!==G||yt.texture!==bt)&&(xt!==ut&&(o.activeTexture(ut),xt=ut),o.bindTexture(G,bt||vt[G]),yt.type=G,yt.texture=bt)}function it(){const G=St[xt];G!==void 0&&G.type!==void 0&&(o.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function _t(){try{o.compressedTexImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function J(){try{o.compressedTexImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function nt(){try{o.texSubImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Dt(){try{o.texSubImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Et(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Tt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ee(){try{o.texStorage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Mt(){try{o.texStorage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ot(){try{o.texImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Xt(){try{o.texImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function kt(G){ve.equals(G)===!1&&(o.scissor(G.x,G.y,G.z,G.w),ve.copy(G))}function Pt(G){w.equals(G)===!1&&(o.viewport(G.x,G.y,G.z,G.w),w.copy(G))}function ie(G,bt){let ut=_.get(bt);ut===void 0&&(ut=new WeakMap,_.set(bt,ut));let yt=ut.get(G);yt===void 0&&(yt=o.getUniformBlockIndex(bt,G.name),ut.set(G,yt))}function se(G,bt){const yt=_.get(bt).get(G);p.get(bt)!==yt&&(o.uniformBlockBinding(bt,yt,G.__bindingPointIndex),p.set(bt,yt))}function Te(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},xt=null,St={},g={},S=new WeakMap,M=[],E=null,b=!1,y=null,x=null,O=null,z=null,U=null,et=null,F=null,P=new ye(0,0,0),H=0,D=!1,A=null,I=null,ot=null,st=null,mt=null,ve.set(0,0,o.canvas.width,o.canvas.height),w.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:ft,disable:Ct,bindFramebuffer:Nt,drawBuffers:Gt,useProgram:Rt,setBlending:W,setMaterial:Ke,setFlipSided:oe,setCullFace:$t,setLineWidth:Lt,setPolygonOffset:pe,setScissorTest:Kt,activeTexture:N,bindTexture:R,unbindTexture:it,compressedTexImage2D:_t,compressedTexImage3D:J,texImage2D:Ot,texImage3D:Xt,updateUBOMapping:ie,uniformBlockBinding:se,texStorage2D:ee,texStorage3D:Mt,texSubImage2D:nt,texSubImage3D:Dt,compressedTexSubImage2D:Et,compressedTexSubImage3D:Tt,scissor:kt,viewport:Pt,reset:Te}}function Xy(o,e,i,s){const u=kC(s);switch(i){case Sx:return o*e;case Ex:return o*e;case Tx:return o*e*2;case bx:return o*e/u.components*u.byteLength;case mm:return o*e/u.components*u.byteLength;case Ax:return o*e*2/u.components*u.byteLength;case gm:return o*e*2/u.components*u.byteLength;case Mx:return o*e*3/u.components*u.byteLength;case Ii:return o*e*4/u.components*u.byteLength;case _m:return o*e*4/u.components*u.byteLength;case zc:case Ic:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Bc:case Fc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Np:case Op:return Math.max(o,16)*Math.max(e,8)/4;case Up:case Lp:return Math.max(o,8)*Math.max(e,8)/2;case Pp:case zp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Ip:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Bp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Fp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Hp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Gp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Vp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Xp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case kp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Yp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case qp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case jp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Wp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Zp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Kp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Qp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Hc:case Jp:case $p:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Rx:case tm:return Math.ceil(o/4)*Math.ceil(e/4)*8;case em:case nm:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function kC(o){switch(o){case wa:case vx:return{byteLength:1,components:1};case Cl:case yx:case wl:return{byteLength:2,components:1};case dm:case pm:return{byteLength:2,components:4};case Ks:case hm:case Aa:return{byteLength:4,components:1};case xx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}function YC(o,e,i,s,u,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),_=new ne,v=new WeakMap;let g;const S=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(N,R){return M?new OffscreenCanvas(N,R):Xc("canvas")}function b(N,R,it){let _t=1;const J=Kt(N);if((J.width>it||J.height>it)&&(_t=it/Math.max(J.width,J.height)),_t<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const nt=Math.floor(_t*J.width),Dt=Math.floor(_t*J.height);g===void 0&&(g=E(nt,Dt));const Et=R?E(nt,Dt):g;return Et.width=nt,Et.height=Dt,Et.getContext("2d").drawImage(N,0,0,nt,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+nt+"x"+Dt+")."),Et}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),N;return N}function y(N){return N.generateMipmaps}function x(N){o.generateMipmap(N)}function O(N){return N.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?o.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function z(N,R,it,_t,J=!1){if(N!==null){if(o[N]!==void 0)return o[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let nt=R;if(R===o.RED&&(it===o.FLOAT&&(nt=o.R32F),it===o.HALF_FLOAT&&(nt=o.R16F),it===o.UNSIGNED_BYTE&&(nt=o.R8)),R===o.RED_INTEGER&&(it===o.UNSIGNED_BYTE&&(nt=o.R8UI),it===o.UNSIGNED_SHORT&&(nt=o.R16UI),it===o.UNSIGNED_INT&&(nt=o.R32UI),it===o.BYTE&&(nt=o.R8I),it===o.SHORT&&(nt=o.R16I),it===o.INT&&(nt=o.R32I)),R===o.RG&&(it===o.FLOAT&&(nt=o.RG32F),it===o.HALF_FLOAT&&(nt=o.RG16F),it===o.UNSIGNED_BYTE&&(nt=o.RG8)),R===o.RG_INTEGER&&(it===o.UNSIGNED_BYTE&&(nt=o.RG8UI),it===o.UNSIGNED_SHORT&&(nt=o.RG16UI),it===o.UNSIGNED_INT&&(nt=o.RG32UI),it===o.BYTE&&(nt=o.RG8I),it===o.SHORT&&(nt=o.RG16I),it===o.INT&&(nt=o.RG32I)),R===o.RGB_INTEGER&&(it===o.UNSIGNED_BYTE&&(nt=o.RGB8UI),it===o.UNSIGNED_SHORT&&(nt=o.RGB16UI),it===o.UNSIGNED_INT&&(nt=o.RGB32UI),it===o.BYTE&&(nt=o.RGB8I),it===o.SHORT&&(nt=o.RGB16I),it===o.INT&&(nt=o.RGB32I)),R===o.RGBA_INTEGER&&(it===o.UNSIGNED_BYTE&&(nt=o.RGBA8UI),it===o.UNSIGNED_SHORT&&(nt=o.RGBA16UI),it===o.UNSIGNED_INT&&(nt=o.RGBA32UI),it===o.BYTE&&(nt=o.RGBA8I),it===o.SHORT&&(nt=o.RGBA16I),it===o.INT&&(nt=o.RGBA32I)),R===o.RGB&&it===o.UNSIGNED_INT_5_9_9_9_REV&&(nt=o.RGB9_E5),R===o.RGBA){const Dt=J?Zc:De.getTransfer(_t);it===o.FLOAT&&(nt=o.RGBA32F),it===o.HALF_FLOAT&&(nt=o.RGBA16F),it===o.UNSIGNED_BYTE&&(nt=Dt===Fe?o.SRGB8_ALPHA8:o.RGBA8),it===o.UNSIGNED_SHORT_4_4_4_4&&(nt=o.RGBA4),it===o.UNSIGNED_SHORT_5_5_5_1&&(nt=o.RGB5_A1)}return(nt===o.R16F||nt===o.R32F||nt===o.RG16F||nt===o.RG32F||nt===o.RGBA16F||nt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),nt}function U(N,R){let it;return N?R===null||R===Ks||R===mo?it=o.DEPTH24_STENCIL8:R===Aa?it=o.DEPTH32F_STENCIL8:R===Cl&&(it=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ks||R===mo?it=o.DEPTH_COMPONENT24:R===Aa?it=o.DEPTH_COMPONENT32F:R===Cl&&(it=o.DEPTH_COMPONENT16),it}function et(N,R){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==Bi&&N.minFilter!==ta?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function F(N){const R=N.target;R.removeEventListener("dispose",F),H(R),R.isVideoTexture&&v.delete(R)}function P(N){const R=N.target;R.removeEventListener("dispose",P),A(R)}function H(N){const R=s.get(N);if(R.__webglInit===void 0)return;const it=N.source,_t=S.get(it);if(_t){const J=_t[R.__cacheKey];J.usedTimes--,J.usedTimes===0&&D(N),Object.keys(_t).length===0&&S.delete(it)}s.remove(N)}function D(N){const R=s.get(N);o.deleteTexture(R.__webglTexture);const it=N.source,_t=S.get(it);delete _t[R.__cacheKey],h.memory.textures--}function A(N){const R=s.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),s.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(R.__webglFramebuffer[_t]))for(let J=0;J<R.__webglFramebuffer[_t].length;J++)o.deleteFramebuffer(R.__webglFramebuffer[_t][J]);else o.deleteFramebuffer(R.__webglFramebuffer[_t]);R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer[_t])}else{if(Array.isArray(R.__webglFramebuffer))for(let _t=0;_t<R.__webglFramebuffer.length;_t++)o.deleteFramebuffer(R.__webglFramebuffer[_t]);else o.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&o.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let _t=0;_t<R.__webglColorRenderbuffer.length;_t++)R.__webglColorRenderbuffer[_t]&&o.deleteRenderbuffer(R.__webglColorRenderbuffer[_t]);R.__webglDepthRenderbuffer&&o.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const it=N.textures;for(let _t=0,J=it.length;_t<J;_t++){const nt=s.get(it[_t]);nt.__webglTexture&&(o.deleteTexture(nt.__webglTexture),h.memory.textures--),s.remove(it[_t])}s.remove(N)}let I=0;function ot(){I=0}function st(){const N=I;return N>=u.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+u.maxTextures),I+=1,N}function mt(N){const R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function ht(N,R){const it=s.get(N);if(N.isVideoTexture&&Lt(N),N.isRenderTargetTexture===!1&&N.version>0&&it.__version!==N.version){const _t=N.image;if(_t===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{w(it,N,R);return}}i.bindTexture(o.TEXTURE_2D,it.__webglTexture,o.TEXTURE0+R)}function X(N,R){const it=s.get(N);if(N.version>0&&it.__version!==N.version){w(it,N,R);return}i.bindTexture(o.TEXTURE_2D_ARRAY,it.__webglTexture,o.TEXTURE0+R)}function rt(N,R){const it=s.get(N);if(N.version>0&&it.__version!==N.version){w(it,N,R);return}i.bindTexture(o.TEXTURE_3D,it.__webglTexture,o.TEXTURE0+R)}function Q(N,R){const it=s.get(N);if(N.version>0&&it.__version!==N.version){Y(it,N,R);return}i.bindTexture(o.TEXTURE_CUBE_MAP,it.__webglTexture,o.TEXTURE0+R)}const xt={[wp]:o.REPEAT,[Ws]:o.CLAMP_TO_EDGE,[Dp]:o.MIRRORED_REPEAT},St={[Bi]:o.NEAREST,[UT]:o.NEAREST_MIPMAP_NEAREST,[ec]:o.NEAREST_MIPMAP_LINEAR,[ta]:o.LINEAR,[Pd]:o.LINEAR_MIPMAP_NEAREST,[Zs]:o.LINEAR_MIPMAP_LINEAR},Vt={[PT]:o.NEVER,[GT]:o.ALWAYS,[zT]:o.LESS,[wx]:o.LEQUAL,[IT]:o.EQUAL,[HT]:o.GEQUAL,[BT]:o.GREATER,[FT]:o.NOTEQUAL};function ae(N,R){if(R.type===Aa&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===ta||R.magFilter===Pd||R.magFilter===ec||R.magFilter===Zs||R.minFilter===ta||R.minFilter===Pd||R.minFilter===ec||R.minFilter===Zs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(N,o.TEXTURE_WRAP_S,xt[R.wrapS]),o.texParameteri(N,o.TEXTURE_WRAP_T,xt[R.wrapT]),(N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY)&&o.texParameteri(N,o.TEXTURE_WRAP_R,xt[R.wrapR]),o.texParameteri(N,o.TEXTURE_MAG_FILTER,St[R.magFilter]),o.texParameteri(N,o.TEXTURE_MIN_FILTER,St[R.minFilter]),R.compareFunction&&(o.texParameteri(N,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(N,o.TEXTURE_COMPARE_FUNC,Vt[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Bi||R.minFilter!==ec&&R.minFilter!==Zs||R.type===Aa&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||s.get(R).__currentAnisotropy){const it=e.get("EXT_texture_filter_anisotropic");o.texParameterf(N,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,u.getMaxAnisotropy())),s.get(R).__currentAnisotropy=R.anisotropy}}}function ve(N,R){let it=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",F));const _t=R.source;let J=S.get(_t);J===void 0&&(J={},S.set(_t,J));const nt=mt(R);if(nt!==N.__cacheKey){J[nt]===void 0&&(J[nt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,it=!0),J[nt].usedTimes++;const Dt=J[N.__cacheKey];Dt!==void 0&&(J[N.__cacheKey].usedTimes--,Dt.usedTimes===0&&D(R)),N.__cacheKey=nt,N.__webglTexture=J[nt].texture}return it}function w(N,R,it){let _t=o.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(_t=o.TEXTURE_2D_ARRAY),R.isData3DTexture&&(_t=o.TEXTURE_3D);const J=ve(N,R),nt=R.source;i.bindTexture(_t,N.__webglTexture,o.TEXTURE0+it);const Dt=s.get(nt);if(nt.version!==Dt.__version||J===!0){i.activeTexture(o.TEXTURE0+it);const Et=De.getPrimaries(De.workingColorSpace),Tt=R.colorSpace===fs?null:De.getPrimaries(R.colorSpace),ee=R.colorSpace===fs||Et===Tt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let Mt=b(R.image,!1,u.maxTextureSize);Mt=pe(R,Mt);const Ot=f.convert(R.format,R.colorSpace),Xt=f.convert(R.type);let kt=z(R.internalFormat,Ot,Xt,R.colorSpace,R.isVideoTexture);ae(_t,R);let Pt;const ie=R.mipmaps,se=R.isVideoTexture!==!0,Te=Dt.__version===void 0||J===!0,G=nt.dataReady,bt=et(R,Mt);if(R.isDepthTexture)kt=U(R.format===go,R.type),Te&&(se?i.texStorage2D(o.TEXTURE_2D,1,kt,Mt.width,Mt.height):i.texImage2D(o.TEXTURE_2D,0,kt,Mt.width,Mt.height,0,Ot,Xt,null));else if(R.isDataTexture)if(ie.length>0){se&&Te&&i.texStorage2D(o.TEXTURE_2D,bt,kt,ie[0].width,ie[0].height);for(let ut=0,yt=ie.length;ut<yt;ut++)Pt=ie[ut],se?G&&i.texSubImage2D(o.TEXTURE_2D,ut,0,0,Pt.width,Pt.height,Ot,Xt,Pt.data):i.texImage2D(o.TEXTURE_2D,ut,kt,Pt.width,Pt.height,0,Ot,Xt,Pt.data);R.generateMipmaps=!1}else se?(Te&&i.texStorage2D(o.TEXTURE_2D,bt,kt,Mt.width,Mt.height),G&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Mt.width,Mt.height,Ot,Xt,Mt.data)):i.texImage2D(o.TEXTURE_2D,0,kt,Mt.width,Mt.height,0,Ot,Xt,Mt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){se&&Te&&i.texStorage3D(o.TEXTURE_2D_ARRAY,bt,kt,ie[0].width,ie[0].height,Mt.depth);for(let ut=0,yt=ie.length;ut<yt;ut++)if(Pt=ie[ut],R.format!==Ii)if(Ot!==null)if(se){if(G)if(R.layerUpdates.size>0){const zt=Xy(Pt.width,Pt.height,R.format,R.type);for(const Ht of R.layerUpdates){const ue=Pt.data.subarray(Ht*zt/Pt.data.BYTES_PER_ELEMENT,(Ht+1)*zt/Pt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ut,0,0,Ht,Pt.width,Pt.height,1,Ot,ue)}R.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ut,0,0,0,Pt.width,Pt.height,Mt.depth,Ot,Pt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ut,kt,Pt.width,Pt.height,Mt.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?G&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ut,0,0,0,Pt.width,Pt.height,Mt.depth,Ot,Xt,Pt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ut,kt,Pt.width,Pt.height,Mt.depth,0,Ot,Xt,Pt.data)}else{se&&Te&&i.texStorage2D(o.TEXTURE_2D,bt,kt,ie[0].width,ie[0].height);for(let ut=0,yt=ie.length;ut<yt;ut++)Pt=ie[ut],R.format!==Ii?Ot!==null?se?G&&i.compressedTexSubImage2D(o.TEXTURE_2D,ut,0,0,Pt.width,Pt.height,Ot,Pt.data):i.compressedTexImage2D(o.TEXTURE_2D,ut,kt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?G&&i.texSubImage2D(o.TEXTURE_2D,ut,0,0,Pt.width,Pt.height,Ot,Xt,Pt.data):i.texImage2D(o.TEXTURE_2D,ut,kt,Pt.width,Pt.height,0,Ot,Xt,Pt.data)}else if(R.isDataArrayTexture)if(se){if(Te&&i.texStorage3D(o.TEXTURE_2D_ARRAY,bt,kt,Mt.width,Mt.height,Mt.depth),G)if(R.layerUpdates.size>0){const ut=Xy(Mt.width,Mt.height,R.format,R.type);for(const yt of R.layerUpdates){const zt=Mt.data.subarray(yt*ut/Mt.data.BYTES_PER_ELEMENT,(yt+1)*ut/Mt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,yt,Mt.width,Mt.height,1,Ot,Xt,zt)}R.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Ot,Xt,Mt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,kt,Mt.width,Mt.height,Mt.depth,0,Ot,Xt,Mt.data);else if(R.isData3DTexture)se?(Te&&i.texStorage3D(o.TEXTURE_3D,bt,kt,Mt.width,Mt.height,Mt.depth),G&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Ot,Xt,Mt.data)):i.texImage3D(o.TEXTURE_3D,0,kt,Mt.width,Mt.height,Mt.depth,0,Ot,Xt,Mt.data);else if(R.isFramebufferTexture){if(Te)if(se)i.texStorage2D(o.TEXTURE_2D,bt,kt,Mt.width,Mt.height);else{let ut=Mt.width,yt=Mt.height;for(let zt=0;zt<bt;zt++)i.texImage2D(o.TEXTURE_2D,zt,kt,ut,yt,0,Ot,Xt,null),ut>>=1,yt>>=1}}else if(ie.length>0){if(se&&Te){const ut=Kt(ie[0]);i.texStorage2D(o.TEXTURE_2D,bt,kt,ut.width,ut.height)}for(let ut=0,yt=ie.length;ut<yt;ut++)Pt=ie[ut],se?G&&i.texSubImage2D(o.TEXTURE_2D,ut,0,0,Ot,Xt,Pt):i.texImage2D(o.TEXTURE_2D,ut,kt,Ot,Xt,Pt);R.generateMipmaps=!1}else if(se){if(Te){const ut=Kt(Mt);i.texStorage2D(o.TEXTURE_2D,bt,kt,ut.width,ut.height)}G&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Ot,Xt,Mt)}else i.texImage2D(o.TEXTURE_2D,0,kt,Ot,Xt,Mt);y(R)&&x(_t),Dt.__version=nt.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function Y(N,R,it){if(R.image.length!==6)return;const _t=ve(N,R),J=R.source;i.bindTexture(o.TEXTURE_CUBE_MAP,N.__webglTexture,o.TEXTURE0+it);const nt=s.get(J);if(J.version!==nt.__version||_t===!0){i.activeTexture(o.TEXTURE0+it);const Dt=De.getPrimaries(De.workingColorSpace),Et=R.colorSpace===fs?null:De.getPrimaries(R.colorSpace),Tt=R.colorSpace===fs||Dt===Et?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);const ee=R.isCompressedTexture||R.image[0].isCompressedTexture,Mt=R.image[0]&&R.image[0].isDataTexture,Ot=[];for(let yt=0;yt<6;yt++)!ee&&!Mt?Ot[yt]=b(R.image[yt],!0,u.maxCubemapSize):Ot[yt]=Mt?R.image[yt].image:R.image[yt],Ot[yt]=pe(R,Ot[yt]);const Xt=Ot[0],kt=f.convert(R.format,R.colorSpace),Pt=f.convert(R.type),ie=z(R.internalFormat,kt,Pt,R.colorSpace),se=R.isVideoTexture!==!0,Te=nt.__version===void 0||_t===!0,G=J.dataReady;let bt=et(R,Xt);ae(o.TEXTURE_CUBE_MAP,R);let ut;if(ee){se&&Te&&i.texStorage2D(o.TEXTURE_CUBE_MAP,bt,ie,Xt.width,Xt.height);for(let yt=0;yt<6;yt++){ut=Ot[yt].mipmaps;for(let zt=0;zt<ut.length;zt++){const Ht=ut[zt];R.format!==Ii?kt!==null?se?G&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt,0,0,Ht.width,Ht.height,kt,Ht.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt,ie,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):se?G&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt,0,0,Ht.width,Ht.height,kt,Pt,Ht.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt,ie,Ht.width,Ht.height,0,kt,Pt,Ht.data)}}}else{if(ut=R.mipmaps,se&&Te){ut.length>0&&bt++;const yt=Kt(Ot[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,bt,ie,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(Mt){se?G&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Ot[yt].width,Ot[yt].height,kt,Pt,Ot[yt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ie,Ot[yt].width,Ot[yt].height,0,kt,Pt,Ot[yt].data);for(let zt=0;zt<ut.length;zt++){const ue=ut[zt].image[yt].image;se?G&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt+1,0,0,ue.width,ue.height,kt,Pt,ue.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt+1,ie,ue.width,ue.height,0,kt,Pt,ue.data)}}else{se?G&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,kt,Pt,Ot[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ie,kt,Pt,Ot[yt]);for(let zt=0;zt<ut.length;zt++){const Ht=ut[zt];se?G&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt+1,0,0,kt,Pt,Ht.image[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,zt+1,ie,kt,Pt,Ht.image[yt])}}}y(R)&&x(o.TEXTURE_CUBE_MAP),nt.__version=J.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function vt(N,R,it,_t,J,nt){const Dt=f.convert(it.format,it.colorSpace),Et=f.convert(it.type),Tt=z(it.internalFormat,Dt,Et,it.colorSpace),ee=s.get(R),Mt=s.get(it);if(Mt.__renderTarget=R,!ee.__hasExternalTextures){const Ot=Math.max(1,R.width>>nt),Xt=Math.max(1,R.height>>nt);J===o.TEXTURE_3D||J===o.TEXTURE_2D_ARRAY?i.texImage3D(J,nt,Tt,Ot,Xt,R.depth,0,Dt,Et,null):i.texImage2D(J,nt,Tt,Ot,Xt,0,Dt,Et,null)}i.bindFramebuffer(o.FRAMEBUFFER,N),$t(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,_t,J,Mt.__webglTexture,0,oe(R)):(J===o.TEXTURE_2D||J>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,_t,J,Mt.__webglTexture,nt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function ft(N,R,it){if(o.bindRenderbuffer(o.RENDERBUFFER,N),R.depthBuffer){const _t=R.depthTexture,J=_t&&_t.isDepthTexture?_t.type:null,nt=U(R.stencilBuffer,J),Dt=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Et=oe(R);$t(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Et,nt,R.width,R.height):it?o.renderbufferStorageMultisample(o.RENDERBUFFER,Et,nt,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,nt,R.width,R.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Dt,o.RENDERBUFFER,N)}else{const _t=R.textures;for(let J=0;J<_t.length;J++){const nt=_t[J],Dt=f.convert(nt.format,nt.colorSpace),Et=f.convert(nt.type),Tt=z(nt.internalFormat,Dt,Et,nt.colorSpace),ee=oe(R);it&&$t(R)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ee,Tt,R.width,R.height):$t(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ee,Tt,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,Tt,R.width,R.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ct(N,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const _t=s.get(R.depthTexture);_t.__renderTarget=R,(!_t.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),ht(R.depthTexture,0);const J=_t.__webglTexture,nt=oe(R);if(R.depthTexture.format===uo)$t(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,J,0,nt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,J,0);else if(R.depthTexture.format===go)$t(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,J,0,nt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Nt(N){const R=s.get(N),it=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){const _t=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),_t){const J=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,_t.removeEventListener("dispose",J)};_t.addEventListener("dispose",J),R.__depthDisposeCallback=J}R.__boundDepthTexture=_t}if(N.depthTexture&&!R.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");Ct(R.__webglFramebuffer,N)}else if(it){R.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[_t]),R.__webglDepthbuffer[_t]===void 0)R.__webglDepthbuffer[_t]=o.createRenderbuffer(),ft(R.__webglDepthbuffer[_t],N,!1);else{const J=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,nt=R.__webglDepthbuffer[_t];o.bindRenderbuffer(o.RENDERBUFFER,nt),o.framebufferRenderbuffer(o.FRAMEBUFFER,J,o.RENDERBUFFER,nt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=o.createRenderbuffer(),ft(R.__webglDepthbuffer,N,!1);else{const _t=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,J=R.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,J),o.framebufferRenderbuffer(o.FRAMEBUFFER,_t,o.RENDERBUFFER,J)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Gt(N,R,it){const _t=s.get(N);R!==void 0&&vt(_t.__webglFramebuffer,N,N.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),it!==void 0&&Nt(N)}function Rt(N){const R=N.texture,it=s.get(N),_t=s.get(R);N.addEventListener("dispose",P);const J=N.textures,nt=N.isWebGLCubeRenderTarget===!0,Dt=J.length>1;if(Dt||(_t.__webglTexture===void 0&&(_t.__webglTexture=o.createTexture()),_t.__version=R.version,h.memory.textures++),nt){it.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(R.mipmaps&&R.mipmaps.length>0){it.__webglFramebuffer[Et]=[];for(let Tt=0;Tt<R.mipmaps.length;Tt++)it.__webglFramebuffer[Et][Tt]=o.createFramebuffer()}else it.__webglFramebuffer[Et]=o.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){it.__webglFramebuffer=[];for(let Et=0;Et<R.mipmaps.length;Et++)it.__webglFramebuffer[Et]=o.createFramebuffer()}else it.__webglFramebuffer=o.createFramebuffer();if(Dt)for(let Et=0,Tt=J.length;Et<Tt;Et++){const ee=s.get(J[Et]);ee.__webglTexture===void 0&&(ee.__webglTexture=o.createTexture(),h.memory.textures++)}if(N.samples>0&&$t(N)===!1){it.__webglMultisampledFramebuffer=o.createFramebuffer(),it.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let Et=0;Et<J.length;Et++){const Tt=J[Et];it.__webglColorRenderbuffer[Et]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,it.__webglColorRenderbuffer[Et]);const ee=f.convert(Tt.format,Tt.colorSpace),Mt=f.convert(Tt.type),Ot=z(Tt.internalFormat,ee,Mt,Tt.colorSpace,N.isXRRenderTarget===!0),Xt=oe(N);o.renderbufferStorageMultisample(o.RENDERBUFFER,Xt,Ot,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Et,o.RENDERBUFFER,it.__webglColorRenderbuffer[Et])}o.bindRenderbuffer(o.RENDERBUFFER,null),N.depthBuffer&&(it.__webglDepthRenderbuffer=o.createRenderbuffer(),ft(it.__webglDepthRenderbuffer,N,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(nt){i.bindTexture(o.TEXTURE_CUBE_MAP,_t.__webglTexture),ae(o.TEXTURE_CUBE_MAP,R);for(let Et=0;Et<6;Et++)if(R.mipmaps&&R.mipmaps.length>0)for(let Tt=0;Tt<R.mipmaps.length;Tt++)vt(it.__webglFramebuffer[Et][Tt],N,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Tt);else vt(it.__webglFramebuffer[Et],N,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);y(R)&&x(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Dt){for(let Et=0,Tt=J.length;Et<Tt;Et++){const ee=J[Et],Mt=s.get(ee);i.bindTexture(o.TEXTURE_2D,Mt.__webglTexture),ae(o.TEXTURE_2D,ee),vt(it.__webglFramebuffer,N,ee,o.COLOR_ATTACHMENT0+Et,o.TEXTURE_2D,0),y(ee)&&x(o.TEXTURE_2D)}i.unbindTexture()}else{let Et=o.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Et=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Et,_t.__webglTexture),ae(Et,R),R.mipmaps&&R.mipmaps.length>0)for(let Tt=0;Tt<R.mipmaps.length;Tt++)vt(it.__webglFramebuffer[Tt],N,R,o.COLOR_ATTACHMENT0,Et,Tt);else vt(it.__webglFramebuffer,N,R,o.COLOR_ATTACHMENT0,Et,0);y(R)&&x(Et),i.unbindTexture()}N.depthBuffer&&Nt(N)}function wt(N){const R=N.textures;for(let it=0,_t=R.length;it<_t;it++){const J=R[it];if(y(J)){const nt=O(N),Dt=s.get(J).__webglTexture;i.bindTexture(nt,Dt),x(nt),i.unbindTexture()}}}const Re=[],W=[];function Ke(N){if(N.samples>0){if($t(N)===!1){const R=N.textures,it=N.width,_t=N.height;let J=o.COLOR_BUFFER_BIT;const nt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Dt=s.get(N),Et=R.length>1;if(Et)for(let Tt=0;Tt<R.length;Tt++)i.bindFramebuffer(o.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Tt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Dt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Tt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Tt=0;Tt<R.length;Tt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(J|=o.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(J|=o.STENCIL_BUFFER_BIT)),Et){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Dt.__webglColorRenderbuffer[Tt]);const ee=s.get(R[Tt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,ee,0)}o.blitFramebuffer(0,0,it,_t,0,0,it,_t,J,o.NEAREST),p===!0&&(Re.length=0,W.length=0,Re.push(o.COLOR_ATTACHMENT0+Tt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Re.push(nt),W.push(nt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,W)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Re))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Et)for(let Tt=0;Tt<R.length;Tt++){i.bindFramebuffer(o.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Tt,o.RENDERBUFFER,Dt.__webglColorRenderbuffer[Tt]);const ee=s.get(R[Tt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Dt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Tt,o.TEXTURE_2D,ee,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&p){const R=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[R])}}}function oe(N){return Math.min(u.maxSamples,N.samples)}function $t(N){const R=s.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Lt(N){const R=h.render.frame;v.get(N)!==R&&(v.set(N,R),N.update())}function pe(N,R){const it=N.colorSpace,_t=N.format,J=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||it!==vo&&it!==fs&&(De.getTransfer(it)===Fe?(_t!==Ii||J!==wa)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),R}function Kt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(_.width=N.naturalWidth||N.width,_.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(_.width=N.displayWidth,_.height=N.displayHeight):(_.width=N.width,_.height=N.height),_}this.allocateTextureUnit=st,this.resetTextureUnits=ot,this.setTexture2D=ht,this.setTexture2DArray=X,this.setTexture3D=rt,this.setTextureCube=Q,this.rebindTextures=Gt,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=$t}function qC(o,e){function i(s,u=fs){let f;const h=De.getTransfer(u);if(s===wa)return o.UNSIGNED_BYTE;if(s===dm)return o.UNSIGNED_SHORT_4_4_4_4;if(s===pm)return o.UNSIGNED_SHORT_5_5_5_1;if(s===xx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===vx)return o.BYTE;if(s===yx)return o.SHORT;if(s===Cl)return o.UNSIGNED_SHORT;if(s===hm)return o.INT;if(s===Ks)return o.UNSIGNED_INT;if(s===Aa)return o.FLOAT;if(s===wl)return o.HALF_FLOAT;if(s===Sx)return o.ALPHA;if(s===Mx)return o.RGB;if(s===Ii)return o.RGBA;if(s===Ex)return o.LUMINANCE;if(s===Tx)return o.LUMINANCE_ALPHA;if(s===uo)return o.DEPTH_COMPONENT;if(s===go)return o.DEPTH_STENCIL;if(s===bx)return o.RED;if(s===mm)return o.RED_INTEGER;if(s===Ax)return o.RG;if(s===gm)return o.RG_INTEGER;if(s===_m)return o.RGBA_INTEGER;if(s===zc||s===Ic||s===Bc||s===Fc)if(h===Fe)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===zc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Ic)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Bc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Fc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===zc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Ic)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Bc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Fc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Up||s===Np||s===Lp||s===Op)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===Up)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Np)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Lp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Op)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Pp||s===zp||s===Ip)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===Pp||s===zp)return h===Fe?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===Ip)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Bp||s===Fp||s===Hp||s===Gp||s===Vp||s===Xp||s===kp||s===Yp||s===qp||s===jp||s===Wp||s===Zp||s===Kp||s===Qp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===Bp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Fp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Hp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Gp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Vp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Xp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===kp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Yp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===qp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===jp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Wp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Zp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Kp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Qp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Hc||s===Jp||s===$p)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===Hc)return h===Fe?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Jp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===$p)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Rx||s===tm||s===em||s===nm)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===Hc)return f.COMPRESSED_RED_RGTC1_EXT;if(s===tm)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===em)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===nm)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===mo?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}class jC extends di{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Mc extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}}const WC={type:"move"};class up{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let u=null,f=null,h=null;const d=this._targetRay,p=this._grip,_=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(_&&e.hand){h=!0;for(const b of e.hand.values()){const y=i.getJointPose(b,s),x=this._getHandJoint(_,b);y!==null&&(x.matrix.fromArray(y.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=y.radius),x.visible=y!==null}const v=_.joints["index-finger-tip"],g=_.joints["thumb-tip"],S=v.position.distanceTo(g.position),M=.02,E=.005;_.inputState.pinching&&S>M+E?(_.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!_.inputState.pinching&&S<=M-E&&(_.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,s),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(u=i.getPose(e.targetRaySpace,s),u===null&&f!==null&&(u=f),u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,u.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(u.linearVelocity)):d.hasLinearVelocity=!1,u.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(u.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(WC)))}return d!==null&&(d.visible=u!==null),p!==null&&(p.visible=f!==null),_!==null&&(_.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new Mc;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const ZC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,KC=`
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

}`;class QC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const u=new Xn,f=e.properties.get(u);f.__webglTexture=i.texture,(i.depthNear!=s.depthNear||i.depthFar!=s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=u}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new gs({vertexShader:ZC,fragmentShader:KC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new mi(new Ul(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class JC extends $s{constructor(e,i){super();const s=this;let u=null,f=1,h=null,d="local-floor",p=1,_=null,v=null,g=null,S=null,M=null,E=null;const b=new QC,y=i.getContextAttributes();let x=null,O=null;const z=[],U=[],et=new ne;let F=null;const P=new di;P.viewport=new en;const H=new di;H.viewport=new en;const D=[P,H],A=new jC;let I=null,ot=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let Y=z[w];return Y===void 0&&(Y=new up,z[w]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(w){let Y=z[w];return Y===void 0&&(Y=new up,z[w]=Y),Y.getGripSpace()},this.getHand=function(w){let Y=z[w];return Y===void 0&&(Y=new up,z[w]=Y),Y.getHandSpace()};function st(w){const Y=U.indexOf(w.inputSource);if(Y===-1)return;const vt=z[Y];vt!==void 0&&(vt.update(w.inputSource,w.frame,_||h),vt.dispatchEvent({type:w.type,data:w.inputSource}))}function mt(){u.removeEventListener("select",st),u.removeEventListener("selectstart",st),u.removeEventListener("selectend",st),u.removeEventListener("squeeze",st),u.removeEventListener("squeezestart",st),u.removeEventListener("squeezeend",st),u.removeEventListener("end",mt),u.removeEventListener("inputsourceschange",ht);for(let w=0;w<z.length;w++){const Y=U[w];Y!==null&&(U[w]=null,z[w].disconnect(Y))}I=null,ot=null,b.reset(),e.setRenderTarget(x),M=null,S=null,g=null,u=null,O=null,ve.stop(),s.isPresenting=!1,e.setPixelRatio(F),e.setSize(et.width,et.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){f=w,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){d=w,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return _||h},this.setReferenceSpace=function(w){_=w},this.getBaseLayer=function(){return S!==null?S:M},this.getBinding=function(){return g},this.getFrame=function(){return E},this.getSession=function(){return u},this.setSession=async function(w){if(u=w,u!==null){if(x=e.getRenderTarget(),u.addEventListener("select",st),u.addEventListener("selectstart",st),u.addEventListener("selectend",st),u.addEventListener("squeeze",st),u.addEventListener("squeezestart",st),u.addEventListener("squeezeend",st),u.addEventListener("end",mt),u.addEventListener("inputsourceschange",ht),y.xrCompatible!==!0&&await i.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(et),u.renderState.layers===void 0){const Y={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(u,i,Y),u.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),O=new Qs(M.framebufferWidth,M.framebufferHeight,{format:Ii,type:wa,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let Y=null,vt=null,ft=null;y.depth&&(ft=y.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Y=y.stencil?go:uo,vt=y.stencil?mo:Ks);const Ct={colorFormat:i.RGBA8,depthFormat:ft,scaleFactor:f};g=new XRWebGLBinding(u,i),S=g.createProjectionLayer(Ct),u.updateRenderState({layers:[S]}),e.setPixelRatio(1),e.setSize(S.textureWidth,S.textureHeight,!1),O=new Qs(S.textureWidth,S.textureHeight,{format:Ii,type:wa,depthTexture:new Hx(S.textureWidth,S.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:S.ignoreDepthValues===!1})}O.isXRRenderTarget=!0,this.setFoveation(p),_=null,h=await u.requestReferenceSpace(d),ve.setContext(u),ve.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function ht(w){for(let Y=0;Y<w.removed.length;Y++){const vt=w.removed[Y],ft=U.indexOf(vt);ft>=0&&(U[ft]=null,z[ft].disconnect(vt))}for(let Y=0;Y<w.added.length;Y++){const vt=w.added[Y];let ft=U.indexOf(vt);if(ft===-1){for(let Nt=0;Nt<z.length;Nt++)if(Nt>=U.length){U.push(vt),ft=Nt;break}else if(U[Nt]===null){U[Nt]=vt,ft=Nt;break}if(ft===-1)break}const Ct=z[ft];Ct&&Ct.connect(vt)}}const X=new V,rt=new V;function Q(w,Y,vt){X.setFromMatrixPosition(Y.matrixWorld),rt.setFromMatrixPosition(vt.matrixWorld);const ft=X.distanceTo(rt),Ct=Y.projectionMatrix.elements,Nt=vt.projectionMatrix.elements,Gt=Ct[14]/(Ct[10]-1),Rt=Ct[14]/(Ct[10]+1),wt=(Ct[9]+1)/Ct[5],Re=(Ct[9]-1)/Ct[5],W=(Ct[8]-1)/Ct[0],Ke=(Nt[8]+1)/Nt[0],oe=Gt*W,$t=Gt*Ke,Lt=ft/(-W+Ke),pe=Lt*-W;if(Y.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(pe),w.translateZ(Lt),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),Ct[10]===-1)w.projectionMatrix.copy(Y.projectionMatrix),w.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const Kt=Gt+Lt,N=Rt+Lt,R=oe-pe,it=$t+(ft-pe),_t=wt*Rt/N*Kt,J=Re*Rt/N*Kt;w.projectionMatrix.makePerspective(R,it,_t,J,Kt,N),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}}function xt(w,Y){Y===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices(Y.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(u===null)return;let Y=w.near,vt=w.far;b.texture!==null&&(b.depthNear>0&&(Y=b.depthNear),b.depthFar>0&&(vt=b.depthFar)),A.near=H.near=P.near=Y,A.far=H.far=P.far=vt,(I!==A.near||ot!==A.far)&&(u.updateRenderState({depthNear:A.near,depthFar:A.far}),I=A.near,ot=A.far),P.layers.mask=w.layers.mask|2,H.layers.mask=w.layers.mask|4,A.layers.mask=P.layers.mask|H.layers.mask;const ft=w.parent,Ct=A.cameras;xt(A,ft);for(let Nt=0;Nt<Ct.length;Nt++)xt(Ct[Nt],ft);Ct.length===2?Q(A,P,H):A.projectionMatrix.copy(P.projectionMatrix),St(w,A,ft)};function St(w,Y,vt){vt===null?w.matrix.copy(Y.matrixWorld):(w.matrix.copy(vt.matrixWorld),w.matrix.invert(),w.matrix.multiply(Y.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(Y.projectionMatrix),w.projectionMatrixInverse.copy(Y.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=am*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(S===null&&M===null))return p},this.setFoveation=function(w){p=w,S!==null&&(S.fixedFoveation=w),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=w)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(A)};let Vt=null;function ae(w,Y){if(v=Y.getViewerPose(_||h),E=Y,v!==null){const vt=v.views;M!==null&&(e.setRenderTargetFramebuffer(O,M.framebuffer),e.setRenderTarget(O));let ft=!1;vt.length!==A.cameras.length&&(A.cameras.length=0,ft=!0);for(let Nt=0;Nt<vt.length;Nt++){const Gt=vt[Nt];let Rt=null;if(M!==null)Rt=M.getViewport(Gt);else{const Re=g.getViewSubImage(S,Gt);Rt=Re.viewport,Nt===0&&(e.setRenderTargetTextures(O,Re.colorTexture,S.ignoreDepthValues?void 0:Re.depthStencilTexture),e.setRenderTarget(O))}let wt=D[Nt];wt===void 0&&(wt=new di,wt.layers.enable(Nt),wt.viewport=new en,D[Nt]=wt),wt.matrix.fromArray(Gt.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(Gt.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),Nt===0&&(A.matrix.copy(wt.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),ft===!0&&A.cameras.push(wt)}const Ct=u.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){const Nt=g.getDepthInformation(vt[0]);Nt&&Nt.isValid&&Nt.texture&&b.init(e,Nt,u.renderState)}}for(let vt=0;vt<z.length;vt++){const ft=U[vt],Ct=z[vt];ft!==null&&Ct!==void 0&&Ct.update(ft,Y,_||h)}Vt&&Vt(w,Y),Y.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Y}),E=null}const ve=new Fx;ve.setAnimationLoop(ae),this.setAnimationLoop=function(w){Vt=w},this.dispose=function(){}}}const ks=new ea,$C=new je;function tw(o,e){function i(y,x){y.matrixAutoUpdate===!0&&y.updateMatrix(),x.value.copy(y.matrix)}function s(y,x){x.color.getRGB(y.fogColor.value,zx(o)),x.isFog?(y.fogNear.value=x.near,y.fogFar.value=x.far):x.isFogExp2&&(y.fogDensity.value=x.density)}function u(y,x,O,z,U){x.isMeshBasicMaterial||x.isMeshLambertMaterial?f(y,x):x.isMeshToonMaterial?(f(y,x),g(y,x)):x.isMeshPhongMaterial?(f(y,x),v(y,x)):x.isMeshStandardMaterial?(f(y,x),S(y,x),x.isMeshPhysicalMaterial&&M(y,x,U)):x.isMeshMatcapMaterial?(f(y,x),E(y,x)):x.isMeshDepthMaterial?f(y,x):x.isMeshDistanceMaterial?(f(y,x),b(y,x)):x.isMeshNormalMaterial?f(y,x):x.isLineBasicMaterial?(h(y,x),x.isLineDashedMaterial&&d(y,x)):x.isPointsMaterial?p(y,x,O,z):x.isSpriteMaterial?_(y,x):x.isShadowMaterial?(y.color.value.copy(x.color),y.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function f(y,x){y.opacity.value=x.opacity,x.color&&y.diffuse.value.copy(x.color),x.emissive&&y.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(y.map.value=x.map,i(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,i(x.alphaMap,y.alphaMapTransform)),x.bumpMap&&(y.bumpMap.value=x.bumpMap,i(x.bumpMap,y.bumpMapTransform),y.bumpScale.value=x.bumpScale,x.side===Jn&&(y.bumpScale.value*=-1)),x.normalMap&&(y.normalMap.value=x.normalMap,i(x.normalMap,y.normalMapTransform),y.normalScale.value.copy(x.normalScale),x.side===Jn&&y.normalScale.value.negate()),x.displacementMap&&(y.displacementMap.value=x.displacementMap,i(x.displacementMap,y.displacementMapTransform),y.displacementScale.value=x.displacementScale,y.displacementBias.value=x.displacementBias),x.emissiveMap&&(y.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,y.emissiveMapTransform)),x.specularMap&&(y.specularMap.value=x.specularMap,i(x.specularMap,y.specularMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest);const O=e.get(x),z=O.envMap,U=O.envMapRotation;z&&(y.envMap.value=z,ks.copy(U),ks.x*=-1,ks.y*=-1,ks.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),y.envMapRotation.value.setFromMatrix4($C.makeRotationFromEuler(ks)),y.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=x.reflectivity,y.ior.value=x.ior,y.refractionRatio.value=x.refractionRatio),x.lightMap&&(y.lightMap.value=x.lightMap,y.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,y.lightMapTransform)),x.aoMap&&(y.aoMap.value=x.aoMap,y.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,y.aoMapTransform))}function h(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,x.map&&(y.map.value=x.map,i(x.map,y.mapTransform))}function d(y,x){y.dashSize.value=x.dashSize,y.totalSize.value=x.dashSize+x.gapSize,y.scale.value=x.scale}function p(y,x,O,z){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.size.value=x.size*O,y.scale.value=z*.5,x.map&&(y.map.value=x.map,i(x.map,y.uvTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,i(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function _(y,x){y.diffuse.value.copy(x.color),y.opacity.value=x.opacity,y.rotation.value=x.rotation,x.map&&(y.map.value=x.map,i(x.map,y.mapTransform)),x.alphaMap&&(y.alphaMap.value=x.alphaMap,i(x.alphaMap,y.alphaMapTransform)),x.alphaTest>0&&(y.alphaTest.value=x.alphaTest)}function v(y,x){y.specular.value.copy(x.specular),y.shininess.value=Math.max(x.shininess,1e-4)}function g(y,x){x.gradientMap&&(y.gradientMap.value=x.gradientMap)}function S(y,x){y.metalness.value=x.metalness,x.metalnessMap&&(y.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,y.metalnessMapTransform)),y.roughness.value=x.roughness,x.roughnessMap&&(y.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,y.roughnessMapTransform)),x.envMap&&(y.envMapIntensity.value=x.envMapIntensity)}function M(y,x,O){y.ior.value=x.ior,x.sheen>0&&(y.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),y.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(y.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,y.sheenColorMapTransform)),x.sheenRoughnessMap&&(y.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,y.sheenRoughnessMapTransform))),x.clearcoat>0&&(y.clearcoat.value=x.clearcoat,y.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(y.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,y.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(y.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Jn&&y.clearcoatNormalScale.value.negate())),x.dispersion>0&&(y.dispersion.value=x.dispersion),x.iridescence>0&&(y.iridescence.value=x.iridescence,y.iridescenceIOR.value=x.iridescenceIOR,y.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(y.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,y.iridescenceMapTransform)),x.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),x.transmission>0&&(y.transmission.value=x.transmission,y.transmissionSamplerMap.value=O.texture,y.transmissionSamplerSize.value.set(O.width,O.height),x.transmissionMap&&(y.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,y.transmissionMapTransform)),y.thickness.value=x.thickness,x.thicknessMap&&(y.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=x.attenuationDistance,y.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(y.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(y.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=x.specularIntensity,y.specularColor.value.copy(x.specularColor),x.specularColorMap&&(y.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,y.specularColorMapTransform)),x.specularIntensityMap&&(y.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,y.specularIntensityMapTransform))}function E(y,x){x.matcap&&(y.matcap.value=x.matcap)}function b(y,x){const O=e.get(x).light;y.referencePosition.value.setFromMatrixPosition(O.matrixWorld),y.nearDistance.value=O.shadow.camera.near,y.farDistance.value=O.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:u}}function ew(o,e,i,s){let u={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(O,z){const U=z.program;s.uniformBlockBinding(O,U)}function _(O,z){let U=u[O.id];U===void 0&&(E(O),U=v(O),u[O.id]=U,O.addEventListener("dispose",y));const et=z.program;s.updateUBOMapping(O,et);const F=e.render.frame;f[O.id]!==F&&(S(O),f[O.id]=F)}function v(O){const z=g();O.__bindingPointIndex=z;const U=o.createBuffer(),et=O.__size,F=O.usage;return o.bindBuffer(o.UNIFORM_BUFFER,U),o.bufferData(o.UNIFORM_BUFFER,et,F),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,z,U),U}function g(){for(let O=0;O<d;O++)if(h.indexOf(O)===-1)return h.push(O),O;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function S(O){const z=u[O.id],U=O.uniforms,et=O.__cache;o.bindBuffer(o.UNIFORM_BUFFER,z);for(let F=0,P=U.length;F<P;F++){const H=Array.isArray(U[F])?U[F]:[U[F]];for(let D=0,A=H.length;D<A;D++){const I=H[D];if(M(I,F,D,et)===!0){const ot=I.__offset,st=Array.isArray(I.value)?I.value:[I.value];let mt=0;for(let ht=0;ht<st.length;ht++){const X=st[ht],rt=b(X);typeof X=="number"||typeof X=="boolean"?(I.__data[0]=X,o.bufferSubData(o.UNIFORM_BUFFER,ot+mt,I.__data)):X.isMatrix3?(I.__data[0]=X.elements[0],I.__data[1]=X.elements[1],I.__data[2]=X.elements[2],I.__data[3]=0,I.__data[4]=X.elements[3],I.__data[5]=X.elements[4],I.__data[6]=X.elements[5],I.__data[7]=0,I.__data[8]=X.elements[6],I.__data[9]=X.elements[7],I.__data[10]=X.elements[8],I.__data[11]=0):(X.toArray(I.__data,mt),mt+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,ot,I.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(O,z,U,et){const F=O.value,P=z+"_"+U;if(et[P]===void 0)return typeof F=="number"||typeof F=="boolean"?et[P]=F:et[P]=F.clone(),!0;{const H=et[P];if(typeof F=="number"||typeof F=="boolean"){if(H!==F)return et[P]=F,!0}else if(H.equals(F)===!1)return H.copy(F),!0}return!1}function E(O){const z=O.uniforms;let U=0;const et=16;for(let P=0,H=z.length;P<H;P++){const D=Array.isArray(z[P])?z[P]:[z[P]];for(let A=0,I=D.length;A<I;A++){const ot=D[A],st=Array.isArray(ot.value)?ot.value:[ot.value];for(let mt=0,ht=st.length;mt<ht;mt++){const X=st[mt],rt=b(X),Q=U%et,xt=Q%rt.boundary,St=Q+xt;U+=xt,St!==0&&et-St<rt.storage&&(U+=et-St),ot.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),ot.__offset=U,U+=rt.storage}}}const F=U%et;return F>0&&(U+=et-F),O.__size=U,O.__cache={},this}function b(O){const z={boundary:0,storage:0};return typeof O=="number"||typeof O=="boolean"?(z.boundary=4,z.storage=4):O.isVector2?(z.boundary=8,z.storage=8):O.isVector3||O.isColor?(z.boundary=16,z.storage=12):O.isVector4?(z.boundary=16,z.storage=16):O.isMatrix3?(z.boundary=48,z.storage=48):O.isMatrix4?(z.boundary=64,z.storage=64):O.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",O),z}function y(O){const z=O.target;z.removeEventListener("dispose",y);const U=h.indexOf(z.__bindingPointIndex);h.splice(U,1),o.deleteBuffer(u[z.id]),delete u[z.id],delete f[z.id]}function x(){for(const O in u)o.deleteBuffer(u[O]);h=[],u={},f={}}return{bind:p,update:_,dispose:x}}class nw{constructor(e={}){const{canvas:i=kT(),context:s=null,depth:u=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:_=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:S=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=h;const E=new Uint32Array(4),b=new Int32Array(4);let y=null,x=null;const O=[],z=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qn,this.toneMapping=ds,this.toneMappingExposure=1;const U=this;let et=!1,F=0,P=0,H=null,D=-1,A=null;const I=new en,ot=new en;let st=null;const mt=new ye(0);let ht=0,X=i.width,rt=i.height,Q=1,xt=null,St=null;const Vt=new en(0,0,X,rt),ae=new en(0,0,X,rt);let ve=!1;const w=new ym;let Y=!1,vt=!1;const ft=new je,Ct=new je,Nt=new V,Gt=new en,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let wt=!1;function Re(){return H===null?Q:1}let W=s;function Ke(C,Z){return i.getContext(C,Z)}try{const C={alpha:!0,depth:u,stencil:f,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:_,powerPreference:v,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${fm}`),i.addEventListener("webglcontextlost",yt,!1),i.addEventListener("webglcontextrestored",zt,!1),i.addEventListener("webglcontextcreationerror",Ht,!1),W===null){const Z="webgl2";if(W=Ke(Z,C),W===null)throw Ke(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let oe,$t,Lt,pe,Kt,N,R,it,_t,J,nt,Dt,Et,Tt,ee,Mt,Ot,Xt,kt,Pt,ie,se,Te,G;function bt(){oe=new oR(W),oe.init(),se=new qC(W,oe),$t=new eR(W,oe,e,se),Lt=new XC(W,oe),$t.reverseDepthBuffer&&S&&Lt.buffers.depth.setReversed(!0),pe=new cR(W),Kt=new CC,N=new YC(W,oe,Lt,Kt,$t,se,pe),R=new iR(U),it=new rR(U),_t=new _b(W),Te=new $A(W,_t),J=new lR(W,_t,pe,Te),nt=new hR(W,J,_t,pe),kt=new fR(W,$t,N),Mt=new nR(Kt),Dt=new RC(U,R,it,oe,$t,Te,Mt),Et=new tw(U,Kt),Tt=new DC,ee=new zC(oe),Xt=new JA(U,R,it,Lt,nt,M,p),Ot=new GC(U,nt,$t),G=new ew(W,pe,$t,Lt),Pt=new tR(W,oe,pe),ie=new uR(W,oe,pe),pe.programs=Dt.programs,U.capabilities=$t,U.extensions=oe,U.properties=Kt,U.renderLists=Tt,U.shadowMap=Ot,U.state=Lt,U.info=pe}bt();const ut=new JC(U,W);this.xr=ut,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const C=oe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=oe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(C){C!==void 0&&(Q=C,this.setSize(X,rt,!1))},this.getSize=function(C){return C.set(X,rt)},this.setSize=function(C,Z,lt=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=C,rt=Z,i.width=Math.floor(C*Q),i.height=Math.floor(Z*Q),lt===!0&&(i.style.width=C+"px",i.style.height=Z+"px"),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(X*Q,rt*Q).floor()},this.setDrawingBufferSize=function(C,Z,lt){X=C,rt=Z,Q=lt,i.width=Math.floor(C*lt),i.height=Math.floor(Z*lt),this.setViewport(0,0,C,Z)},this.getCurrentViewport=function(C){return C.copy(I)},this.getViewport=function(C){return C.copy(Vt)},this.setViewport=function(C,Z,lt,ct){C.isVector4?Vt.set(C.x,C.y,C.z,C.w):Vt.set(C,Z,lt,ct),Lt.viewport(I.copy(Vt).multiplyScalar(Q).round())},this.getScissor=function(C){return C.copy(ae)},this.setScissor=function(C,Z,lt,ct){C.isVector4?ae.set(C.x,C.y,C.z,C.w):ae.set(C,Z,lt,ct),Lt.scissor(ot.copy(ae).multiplyScalar(Q).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(C){Lt.setScissorTest(ve=C)},this.setOpaqueSort=function(C){xt=C},this.setTransparentSort=function(C){St=C},this.getClearColor=function(C){return C.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor.apply(Xt,arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha.apply(Xt,arguments)},this.clear=function(C=!0,Z=!0,lt=!0){let ct=0;if(C){let K=!1;if(H!==null){const At=H.texture.format;K=At===_m||At===gm||At===mm}if(K){const At=H.texture.type,Bt=At===wa||At===Ks||At===Cl||At===mo||At===dm||At===pm,Wt=Xt.getClearColor(),Zt=Xt.getClearAlpha(),te=Wt.r,Qt=Wt.g,Ft=Wt.b;Bt?(E[0]=te,E[1]=Qt,E[2]=Ft,E[3]=Zt,W.clearBufferuiv(W.COLOR,0,E)):(b[0]=te,b[1]=Qt,b[2]=Ft,b[3]=Zt,W.clearBufferiv(W.COLOR,0,b))}else ct|=W.COLOR_BUFFER_BIT}Z&&(ct|=W.DEPTH_BUFFER_BIT),lt&&(ct|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",yt,!1),i.removeEventListener("webglcontextrestored",zt,!1),i.removeEventListener("webglcontextcreationerror",Ht,!1),Tt.dispose(),ee.dispose(),Kt.dispose(),R.dispose(),it.dispose(),nt.dispose(),Te.dispose(),G.dispose(),Dt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Cn),ut.removeEventListener("sessionend",Nl),na.stop()};function yt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),et=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),et=!1;const C=pe.autoReset,Z=Ot.enabled,lt=Ot.autoUpdate,ct=Ot.needsUpdate,K=Ot.type;bt(),pe.autoReset=C,Ot.enabled=Z,Ot.autoUpdate=lt,Ot.needsUpdate=ct,Ot.type=K}function Ht(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ue(C){const Z=C.target;Z.removeEventListener("dispose",ue),We(Z)}function We(C){gn(C),Kt.remove(C)}function gn(C){const Z=Kt.get(C).programs;Z!==void 0&&(Z.forEach(function(lt){Dt.releaseProgram(lt)}),C.isShaderMaterial&&Dt.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,lt,ct,K,At){Z===null&&(Z=Rt);const Bt=K.isMesh&&K.matrixWorld.determinant()<0,Wt=tf(C,Z,lt,ct,K);Lt.setMaterial(ct,Bt);let Zt=lt.index,te=1;if(ct.wireframe===!0){if(Zt=J.getWireframeAttribute(lt),Zt===void 0)return;te=2}const Qt=lt.drawRange,Ft=lt.attributes.position;let ge=Qt.start*te,Oe=(Qt.start+Qt.count)*te;At!==null&&(ge=Math.max(ge,At.start*te),Oe=Math.min(Oe,(At.start+At.count)*te)),Zt!==null?(ge=Math.max(ge,0),Oe=Math.min(Oe,Zt.count)):Ft!=null&&(ge=Math.max(ge,0),Oe=Math.min(Oe,Ft.count));const Ve=Oe-ge;if(Ve<0||Ve===1/0)return;Te.setup(K,ct,Wt,lt,Zt);let wn,we=Pt;if(Zt!==null&&(wn=_t.get(Zt),we=ie,we.setIndex(wn)),K.isMesh)ct.wireframe===!0?(Lt.setLineWidth(ct.wireframeLinewidth*Re()),we.setMode(W.LINES)):we.setMode(W.TRIANGLES);else if(K.isLine){let jt=ct.linewidth;jt===void 0&&(jt=1),Lt.setLineWidth(jt*Re()),K.isLineSegments?we.setMode(W.LINES):K.isLineLoop?we.setMode(W.LINE_LOOP):we.setMode(W.LINE_STRIP)}else K.isPoints?we.setMode(W.POINTS):K.isSprite&&we.setMode(W.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)we.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))we.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const jt=K._multiDrawStarts,kn=K._multiDrawCounts,Ae=K._multiDrawCount,cn=Zt?_t.get(Zt).bytesPerElement:1,ti=Kt.get(ct).currentProgram.getUniforms();for(let fn=0;fn<Ae;fn++)ti.setValue(W,"_gl_DrawID",fn),we.render(jt[fn]/cn,kn[fn])}else if(K.isInstancedMesh)we.renderInstances(ge,Ve,K.count);else if(lt.isInstancedBufferGeometry){const jt=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,kn=Math.min(lt.instanceCount,jt);we.renderInstances(ge,Ve,kn)}else we.render(ge,Ve)};function be(C,Z,lt){C.transparent===!0&&C.side===ba&&C.forceSinglePass===!1?(C.side=Jn,C.needsUpdate=!0,aa(C,Z,lt),C.side=ms,C.needsUpdate=!0,aa(C,Z,lt),C.side=ba):aa(C,Z,lt)}this.compile=function(C,Z,lt=null){lt===null&&(lt=C),x=ee.get(lt),x.init(Z),z.push(x),lt.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(x.pushLight(K),K.castShadow&&x.pushShadow(K))}),C!==lt&&C.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(x.pushLight(K),K.castShadow&&x.pushShadow(K))}),x.setupLights();const ct=new Set;return C.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const At=K.material;if(At)if(Array.isArray(At))for(let Bt=0;Bt<At.length;Bt++){const Wt=At[Bt];be(Wt,lt,K),ct.add(Wt)}else be(At,lt,K),ct.add(At)}),z.pop(),x=null,ct},this.compileAsync=function(C,Z,lt=null){const ct=this.compile(C,Z,lt);return new Promise(K=>{function At(){if(ct.forEach(function(Bt){Kt.get(Bt).currentProgram.isReady()&&ct.delete(Bt)}),ct.size===0){K(C);return}setTimeout(At,10)}oe.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let qe=null;function _n(C){qe&&qe(C)}function Cn(){na.stop()}function Nl(){na.start()}const na=new Fx;na.setAnimationLoop(_n),typeof self<"u"&&na.setContext(self),this.setAnimationLoop=function(C){qe=C,ut.setAnimationLoop(C),C===null?na.stop():na.start()},ut.addEventListener("sessionstart",Cn),ut.addEventListener("sessionend",Nl),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(et===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(Z),Z=ut.getCamera()),C.isScene===!0&&C.onBeforeRender(U,C,Z,H),x=ee.get(C,z.length),x.init(Z),z.push(x),Ct.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),w.setFromProjectionMatrix(Ct),vt=this.localClippingEnabled,Y=Mt.init(this.clippingPlanes,vt),y=Tt.get(C,O.length),y.init(),O.push(y),ut.enabled===!0&&ut.isPresenting===!0){const At=U.xr.getDepthSensingMesh();At!==null&&So(At,Z,-1/0,U.sortObjects)}So(C,Z,0,U.sortObjects),y.finish(),U.sortObjects===!0&&y.sort(xt,St),wt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,wt&&Xt.addToRenderList(y,C),this.info.render.frame++,Y===!0&&Mt.beginShadows();const lt=x.state.shadowsArray;Ot.render(lt,C,Z),Y===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ct=y.opaque,K=y.transmissive;if(x.setupLights(),Z.isArrayCamera){const At=Z.cameras;if(K.length>0)for(let Bt=0,Wt=At.length;Bt<Wt;Bt++){const Zt=At[Bt];vs(ct,K,C,Zt)}wt&&Xt.render(C);for(let Bt=0,Wt=At.length;Bt<Wt;Bt++){const Zt=At[Bt];_s(y,C,Zt,Zt.viewport)}}else K.length>0&&vs(ct,K,C,Z),wt&&Xt.render(C),_s(y,C,Z);H!==null&&(N.updateMultisampleRenderTarget(H),N.updateRenderTargetMipmap(H)),C.isScene===!0&&C.onAfterRender(U,C,Z),Te.resetDefaultState(),D=-1,A=null,z.pop(),z.length>0?(x=z[z.length-1],Y===!0&&Mt.setGlobalState(U.clippingPlanes,x.state.camera)):x=null,O.pop(),O.length>0?y=O[O.length-1]:y=null};function So(C,Z,lt,ct){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)lt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)x.pushLight(C),C.castShadow&&x.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||w.intersectsSprite(C)){ct&&Gt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ct);const Bt=nt.update(C),Wt=C.material;Wt.visible&&y.push(C,Bt,Wt,lt,Gt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||w.intersectsObject(C))){const Bt=nt.update(C),Wt=C.material;if(ct&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Gt.copy(C.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),Gt.copy(Bt.boundingSphere.center)),Gt.applyMatrix4(C.matrixWorld).applyMatrix4(Ct)),Array.isArray(Wt)){const Zt=Bt.groups;for(let te=0,Qt=Zt.length;te<Qt;te++){const Ft=Zt[te],ge=Wt[Ft.materialIndex];ge&&ge.visible&&y.push(C,Bt,ge,lt,Gt.z,Ft)}}else Wt.visible&&y.push(C,Bt,Wt,lt,Gt.z,null)}}const At=C.children;for(let Bt=0,Wt=At.length;Bt<Wt;Bt++)So(At[Bt],Z,lt,ct)}function _s(C,Z,lt,ct){const K=C.opaque,At=C.transmissive,Bt=C.transparent;x.setupLightsView(lt),Y===!0&&Mt.setGlobalState(U.clippingPlanes,lt),ct&&Lt.viewport(I.copy(ct)),K.length>0&&ia(K,Z,lt),At.length>0&&ia(At,Z,lt),Bt.length>0&&ia(Bt,Z,lt),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function vs(C,Z,lt,ct){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ct.id]===void 0&&(x.state.transmissionRenderTarget[ct.id]=new Qs(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?wl:wa,minFilter:Zs,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:De.workingColorSpace}));const At=x.state.transmissionRenderTarget[ct.id],Bt=ct.viewport||I;At.setSize(Bt.z,Bt.w);const Wt=U.getRenderTarget();U.setRenderTarget(At),U.getClearColor(mt),ht=U.getClearAlpha(),ht<1&&U.setClearColor(16777215,.5),U.clear(),wt&&Xt.render(lt);const Zt=U.toneMapping;U.toneMapping=ds;const te=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),x.setupLightsView(ct),Y===!0&&Mt.setGlobalState(U.clippingPlanes,ct),ia(C,lt,ct),N.updateMultisampleRenderTarget(At),N.updateRenderTargetMipmap(At),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Ft=0,ge=Z.length;Ft<ge;Ft++){const Oe=Z[Ft],Ve=Oe.object,wn=Oe.geometry,we=Oe.material,jt=Oe.group;if(we.side===ba&&Ve.layers.test(ct.layers)){const kn=we.side;we.side=Jn,we.needsUpdate=!0,Hi(Ve,lt,ct,wn,we,jt),we.side=kn,we.needsUpdate=!0,Qt=!0}}Qt===!0&&(N.updateMultisampleRenderTarget(At),N.updateRenderTargetMipmap(At))}U.setRenderTarget(Wt),U.setClearColor(mt,ht),te!==void 0&&(ct.viewport=te),U.toneMapping=Zt}function ia(C,Z,lt){const ct=Z.isScene===!0?Z.overrideMaterial:null;for(let K=0,At=C.length;K<At;K++){const Bt=C[K],Wt=Bt.object,Zt=Bt.geometry,te=ct===null?Bt.material:ct,Qt=Bt.group;Wt.layers.test(lt.layers)&&Hi(Wt,Z,lt,Zt,te,Qt)}}function Hi(C,Z,lt,ct,K,At){C.onBeforeRender(U,Z,lt,ct,K,At),C.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(U,Z,lt,ct,C,At),K.transparent===!0&&K.side===ba&&K.forceSinglePass===!1?(K.side=Jn,K.needsUpdate=!0,U.renderBufferDirect(lt,Z,ct,K,C,At),K.side=ms,K.needsUpdate=!0,U.renderBufferDirect(lt,Z,ct,K,C,At),K.side=ba):U.renderBufferDirect(lt,Z,ct,K,C,At),C.onAfterRender(U,Z,lt,ct,K,At)}function aa(C,Z,lt){Z.isScene!==!0&&(Z=Rt);const ct=Kt.get(C),K=x.state.lights,At=x.state.shadowsArray,Bt=K.state.version,Wt=Dt.getParameters(C,K.state,At,Z,lt),Zt=Dt.getProgramCacheKey(Wt);let te=ct.programs;ct.environment=C.isMeshStandardMaterial?Z.environment:null,ct.fog=Z.fog,ct.envMap=(C.isMeshStandardMaterial?it:R).get(C.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,te===void 0&&(C.addEventListener("dispose",ue),te=new Map,ct.programs=te);let Qt=te.get(Zt);if(Qt!==void 0){if(ct.currentProgram===Qt&&ct.lightsStateVersion===Bt)return Mo(C,Wt),Qt}else Wt.uniforms=Dt.getUniforms(C),C.onBeforeCompile(Wt,U),Qt=Dt.acquireProgram(Wt,Zt),te.set(Zt,Qt),ct.uniforms=Wt.uniforms;const Ft=ct.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ft.clippingPlanes=Mt.uniform),Mo(C,Wt),ct.needsLights=Eo(C),ct.lightsStateVersion=Bt,ct.needsLights&&(Ft.ambientLightColor.value=K.state.ambient,Ft.lightProbe.value=K.state.probe,Ft.directionalLights.value=K.state.directional,Ft.directionalLightShadows.value=K.state.directionalShadow,Ft.spotLights.value=K.state.spot,Ft.spotLightShadows.value=K.state.spotShadow,Ft.rectAreaLights.value=K.state.rectArea,Ft.ltc_1.value=K.state.rectAreaLTC1,Ft.ltc_2.value=K.state.rectAreaLTC2,Ft.pointLights.value=K.state.point,Ft.pointLightShadows.value=K.state.pointShadow,Ft.hemisphereLights.value=K.state.hemi,Ft.directionalShadowMap.value=K.state.directionalShadowMap,Ft.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ft.spotShadowMap.value=K.state.spotShadowMap,Ft.spotLightMatrix.value=K.state.spotLightMatrix,Ft.spotLightMap.value=K.state.spotLightMap,Ft.pointShadowMap.value=K.state.pointShadowMap,Ft.pointShadowMatrix.value=K.state.pointShadowMatrix),ct.currentProgram=Qt,ct.uniformsList=null,Qt}function Da(C){if(C.uniformsList===null){const Z=C.currentProgram.getUniforms();C.uniformsList=Gc.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function Mo(C,Z){const lt=Kt.get(C);lt.outputColorSpace=Z.outputColorSpace,lt.batching=Z.batching,lt.batchingColor=Z.batchingColor,lt.instancing=Z.instancing,lt.instancingColor=Z.instancingColor,lt.instancingMorph=Z.instancingMorph,lt.skinning=Z.skinning,lt.morphTargets=Z.morphTargets,lt.morphNormals=Z.morphNormals,lt.morphColors=Z.morphColors,lt.morphTargetsCount=Z.morphTargetsCount,lt.numClippingPlanes=Z.numClippingPlanes,lt.numIntersection=Z.numClipIntersection,lt.vertexAlphas=Z.vertexAlphas,lt.vertexTangents=Z.vertexTangents,lt.toneMapping=Z.toneMapping}function tf(C,Z,lt,ct,K){Z.isScene!==!0&&(Z=Rt),N.resetTextureUnits();const At=Z.fog,Bt=ct.isMeshStandardMaterial?Z.environment:null,Wt=H===null?U.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:vo,Zt=(ct.isMeshStandardMaterial?it:R).get(ct.envMap||Bt),te=ct.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,Qt=!!lt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Ft=!!lt.morphAttributes.position,ge=!!lt.morphAttributes.normal,Oe=!!lt.morphAttributes.color;let Ve=ds;ct.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ve=U.toneMapping);const wn=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,we=wn!==void 0?wn.length:0,jt=Kt.get(ct),kn=x.state.lights;if(Y===!0&&(vt===!0||C!==A)){const On=C===A&&ct.id===D;Mt.setState(ct,C,On)}let Ae=!1;ct.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==kn.state.version||jt.outputColorSpace!==Wt||K.isBatchedMesh&&jt.batching===!1||!K.isBatchedMesh&&jt.batching===!0||K.isBatchedMesh&&jt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&jt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&jt.instancing===!1||!K.isInstancedMesh&&jt.instancing===!0||K.isSkinnedMesh&&jt.skinning===!1||!K.isSkinnedMesh&&jt.skinning===!0||K.isInstancedMesh&&jt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&jt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&jt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&jt.instancingMorph===!1&&K.morphTexture!==null||jt.envMap!==Zt||ct.fog===!0&&jt.fog!==At||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==Mt.numPlanes||jt.numIntersection!==Mt.numIntersection)||jt.vertexAlphas!==te||jt.vertexTangents!==Qt||jt.morphTargets!==Ft||jt.morphNormals!==ge||jt.morphColors!==Oe||jt.toneMapping!==Ve||jt.morphTargetsCount!==we)&&(Ae=!0):(Ae=!0,jt.__version=ct.version);let cn=jt.currentProgram;Ae===!0&&(cn=aa(ct,Z,K));let ti=!1,fn=!1,gi=!1;const ce=cn.getUniforms(),ei=jt.uniforms;if(Lt.useProgram(cn.program)&&(ti=!0,fn=!0,gi=!0),ct.id!==D&&(D=ct.id,fn=!0),ti||A!==C){Lt.buffers.depth.getReversed()?(ft.copy(C.projectionMatrix),qT(ft),jT(ft),ce.setValue(W,"projectionMatrix",ft)):ce.setValue(W,"projectionMatrix",C.projectionMatrix),ce.setValue(W,"viewMatrix",C.matrixWorldInverse);const Dn=ce.map.cameraPosition;Dn!==void 0&&Dn.setValue(W,Nt.setFromMatrixPosition(C.matrixWorld)),$t.logarithmicDepthBuffer&&ce.setValue(W,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&ce.setValue(W,"isOrthographic",C.isOrthographicCamera===!0),A!==C&&(A=C,fn=!0,gi=!0)}if(K.isSkinnedMesh){ce.setOptional(W,K,"bindMatrix"),ce.setOptional(W,K,"bindMatrixInverse");const On=K.skeleton;On&&(On.boneTexture===null&&On.computeBoneTexture(),ce.setValue(W,"boneTexture",On.boneTexture,N))}K.isBatchedMesh&&(ce.setOptional(W,K,"batchingTexture"),ce.setValue(W,"batchingTexture",K._matricesTexture,N),ce.setOptional(W,K,"batchingIdTexture"),ce.setValue(W,"batchingIdTexture",K._indirectTexture,N),ce.setOptional(W,K,"batchingColorTexture"),K._colorsTexture!==null&&ce.setValue(W,"batchingColorTexture",K._colorsTexture,N));const Ua=lt.morphAttributes;if((Ua.position!==void 0||Ua.normal!==void 0||Ua.color!==void 0)&&kt.update(K,lt,cn),(fn||jt.receiveShadow!==K.receiveShadow)&&(jt.receiveShadow=K.receiveShadow,ce.setValue(W,"receiveShadow",K.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(ei.envMap.value=Zt,ei.flipEnvMap.value=Zt.isCubeTexture&&Zt.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&Z.environment!==null&&(ei.envMapIntensity.value=Z.environmentIntensity),fn&&(ce.setValue(W,"toneMappingExposure",U.toneMappingExposure),jt.needsLights&&Ll(ei,gi),At&&ct.fog===!0&&Et.refreshFogUniforms(ei,At),Et.refreshMaterialUniforms(ei,ct,Q,rt,x.state.transmissionRenderTarget[C.id]),Gc.upload(W,Da(jt),ei,N)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(Gc.upload(W,Da(jt),ei,N),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&ce.setValue(W,"center",K.center),ce.setValue(W,"modelViewMatrix",K.modelViewMatrix),ce.setValue(W,"normalMatrix",K.normalMatrix),ce.setValue(W,"modelMatrix",K.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){const On=ct.uniformsGroups;for(let Dn=0,Pn=On.length;Dn<Pn;Dn++){const Ol=On[Dn];G.update(Ol,cn),G.bind(Ol,cn)}}return cn}function Ll(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function Eo(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(C,Z,lt){Kt.get(C.texture).__webglTexture=Z,Kt.get(C.depthTexture).__webglTexture=lt;const ct=Kt.get(C);ct.__hasExternalTextures=!0,ct.__autoAllocateDepthBuffer=lt===void 0,ct.__autoAllocateDepthBuffer||oe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ct.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,Z){const lt=Kt.get(C);lt.__webglFramebuffer=Z,lt.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(C,Z=0,lt=0){H=C,F=Z,P=lt;let ct=!0,K=null,At=!1,Bt=!1;if(C){const Zt=Kt.get(C);if(Zt.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(W.FRAMEBUFFER,null),ct=!1;else if(Zt.__webglFramebuffer===void 0)N.setupRenderTarget(C);else if(Zt.__hasExternalTextures)N.rebindTextures(C,Kt.get(C.texture).__webglTexture,Kt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ft=C.depthTexture;if(Zt.__boundDepthTexture!==Ft){if(Ft!==null&&Kt.has(Ft)&&(C.width!==Ft.image.width||C.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(C)}}const te=C.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Bt=!0);const Qt=Kt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Qt[Z])?K=Qt[Z][lt]:K=Qt[Z],At=!0):C.samples>0&&N.useMultisampledRTT(C)===!1?K=Kt.get(C).__webglMultisampledFramebuffer:Array.isArray(Qt)?K=Qt[lt]:K=Qt,I.copy(C.viewport),ot.copy(C.scissor),st=C.scissorTest}else I.copy(Vt).multiplyScalar(Q).floor(),ot.copy(ae).multiplyScalar(Q).floor(),st=ve;if(Lt.bindFramebuffer(W.FRAMEBUFFER,K)&&ct&&Lt.drawBuffers(C,K),Lt.viewport(I),Lt.scissor(ot),Lt.setScissorTest(st),At){const Zt=Kt.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Zt.__webglTexture,lt)}else if(Bt){const Zt=Kt.get(C.texture),te=Z||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Zt.__webglTexture,lt||0,te)}D=-1},this.readRenderTargetPixels=function(C,Z,lt,ct,K,At,Bt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=Kt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Bt!==void 0&&(Wt=Wt[Bt]),Wt){Lt.bindFramebuffer(W.FRAMEBUFFER,Wt);try{const Zt=C.texture,te=Zt.format,Qt=Zt.type;if(!$t.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-ct&&lt>=0&&lt<=C.height-K&&W.readPixels(Z,lt,ct,K,se.convert(te),se.convert(Qt),At)}finally{const Zt=H!==null?Kt.get(H).__webglFramebuffer:null;Lt.bindFramebuffer(W.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(C,Z,lt,ct,K,At,Bt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=Kt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Bt!==void 0&&(Wt=Wt[Bt]),Wt){const Zt=C.texture,te=Zt.format,Qt=Zt.type;if(!$t.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=C.width-ct&&lt>=0&&lt<=C.height-K){Lt.bindFramebuffer(W.FRAMEBUFFER,Wt);const Ft=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Ft),W.bufferData(W.PIXEL_PACK_BUFFER,At.byteLength,W.STREAM_READ),W.readPixels(Z,lt,ct,K,se.convert(te),se.convert(Qt),0);const ge=H!==null?Kt.get(H).__webglFramebuffer:null;Lt.bindFramebuffer(W.FRAMEBUFFER,ge);const Oe=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await YT(W,Oe,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Ft),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,At),W.deleteBuffer(Ft),W.deleteSync(Oe),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,Z=null,lt=0){C.isTexture!==!0&&(Ml("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,C=arguments[1]);const ct=Math.pow(2,-lt),K=Math.floor(C.image.width*ct),At=Math.floor(C.image.height*ct),Bt=Z!==null?Z.x:0,Wt=Z!==null?Z.y:0;N.setTexture2D(C,0),W.copyTexSubImage2D(W.TEXTURE_2D,lt,0,0,Bt,Wt,K,At),Lt.unbindTexture()},this.copyTextureToTexture=function(C,Z,lt=null,ct=null,K=0){C.isTexture!==!0&&(Ml("WebGLRenderer: copyTextureToTexture function signature has changed."),ct=arguments[0]||null,C=arguments[1],Z=arguments[2],K=arguments[3]||0,lt=null);let At,Bt,Wt,Zt,te,Qt,Ft,ge,Oe;const Ve=C.isCompressedTexture?C.mipmaps[K]:C.image;lt!==null?(At=lt.max.x-lt.min.x,Bt=lt.max.y-lt.min.y,Wt=lt.isBox3?lt.max.z-lt.min.z:1,Zt=lt.min.x,te=lt.min.y,Qt=lt.isBox3?lt.min.z:0):(At=Ve.width,Bt=Ve.height,Wt=Ve.depth||1,Zt=0,te=0,Qt=0),ct!==null?(Ft=ct.x,ge=ct.y,Oe=ct.z):(Ft=0,ge=0,Oe=0);const wn=se.convert(Z.format),we=se.convert(Z.type);let jt;Z.isData3DTexture?(N.setTexture3D(Z,0),jt=W.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(N.setTexture2DArray(Z,0),jt=W.TEXTURE_2D_ARRAY):(N.setTexture2D(Z,0),jt=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,Z.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,Z.unpackAlignment);const kn=W.getParameter(W.UNPACK_ROW_LENGTH),Ae=W.getParameter(W.UNPACK_IMAGE_HEIGHT),cn=W.getParameter(W.UNPACK_SKIP_PIXELS),ti=W.getParameter(W.UNPACK_SKIP_ROWS),fn=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,Ve.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ve.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Zt),W.pixelStorei(W.UNPACK_SKIP_ROWS,te),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Qt);const gi=C.isDataArrayTexture||C.isData3DTexture,ce=Z.isDataArrayTexture||Z.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const ei=Kt.get(C),Ua=Kt.get(Z),On=Kt.get(ei.__renderTarget),Dn=Kt.get(Ua.__renderTarget);Lt.bindFramebuffer(W.READ_FRAMEBUFFER,On.__webglFramebuffer),Lt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Dn.__webglFramebuffer);for(let Pn=0;Pn<Wt;Pn++)gi&&W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Kt.get(C).__webglTexture,K,Qt+Pn),C.isDepthTexture?(ce&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Kt.get(Z).__webglTexture,K,Oe+Pn),W.blitFramebuffer(Zt,te,At,Bt,Ft,ge,At,Bt,W.DEPTH_BUFFER_BIT,W.NEAREST)):ce?W.copyTexSubImage3D(jt,K,Ft,ge,Oe+Pn,Zt,te,At,Bt):W.copyTexSubImage2D(jt,K,Ft,ge,Oe+Pn,Zt,te,At,Bt);Lt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else ce?C.isDataTexture||C.isData3DTexture?W.texSubImage3D(jt,K,Ft,ge,Oe,At,Bt,Wt,wn,we,Ve.data):Z.isCompressedArrayTexture?W.compressedTexSubImage3D(jt,K,Ft,ge,Oe,At,Bt,Wt,wn,Ve.data):W.texSubImage3D(jt,K,Ft,ge,Oe,At,Bt,Wt,wn,we,Ve):C.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,K,Ft,ge,At,Bt,wn,we,Ve.data):C.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,K,Ft,ge,Ve.width,Ve.height,wn,Ve.data):W.texSubImage2D(W.TEXTURE_2D,K,Ft,ge,At,Bt,wn,we,Ve);W.pixelStorei(W.UNPACK_ROW_LENGTH,kn),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ae),W.pixelStorei(W.UNPACK_SKIP_PIXELS,cn),W.pixelStorei(W.UNPACK_SKIP_ROWS,ti),W.pixelStorei(W.UNPACK_SKIP_IMAGES,fn),K===0&&Z.generateMipmaps&&W.generateMipmap(jt),Lt.unbindTexture()},this.copyTextureToTexture3D=function(C,Z,lt=null,ct=null,K=0){return C.isTexture!==!0&&(Ml("WebGLRenderer: copyTextureToTexture3D function signature has changed."),lt=arguments[0]||null,ct=arguments[1]||null,C=arguments[2],Z=arguments[3],K=arguments[4]||0),Ml('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,Z,lt,ct,K)},this.initRenderTarget=function(C){Kt.get(C).__webglFramebuffer===void 0&&N.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?N.setTextureCube(C,0):C.isData3DTexture?N.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?N.setTexture2DArray(C,0):N.setTexture2D(C,0),Lt.unbindTexture()},this.resetState=function(){F=0,P=0,H=null,Lt.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ra}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=De._getDrawingBufferColorSpace(e),i.unpackColorSpace=De._getUnpackColorSpace()}}class iw extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ea,this.environmentIntensity=1,this.environmentRotation=new ea,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class aw{constructor(e,i){this.isInterleavedBuffer=!0,this.array=e,this.stride=i,this.count=e!==void 0?e.length/i:0,this.usage=im,this.updateRanges=[],this.version=0,this.uuid=ps()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,i,s){e*=this.stride,s*=i.stride;for(let u=0,f=this.stride;u<f;u++)this.array[e+u]=i.array[s+u];return this}set(e,i=0){return this.array.set(e,i),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ps()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ps()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Hn=new V;class kc{constructor(e,i,s,u=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=i,this.offset=s,this.normalized=u}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let i=0,s=this.data.count;i<s;i++)Hn.fromBufferAttribute(this,i),Hn.applyMatrix4(e),this.setXYZ(i,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)Hn.fromBufferAttribute(this,i),Hn.applyNormalMatrix(e),this.setXYZ(i,Hn.x,Hn.y,Hn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)Hn.fromBufferAttribute(this,i),Hn.transformDirection(e),this.setXYZ(i,Hn.x,Hn.y,Hn.z);return this}getComponent(e,i){let s=this.array[e*this.data.stride+this.offset+i];return this.normalized&&(s=$i(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=He(s,this.array)),this.data.array[e*this.data.stride+this.offset+i]=s,this}setX(e,i){return this.normalized&&(i=He(i,this.array)),this.data.array[e*this.data.stride+this.offset]=i,this}setY(e,i){return this.normalized&&(i=He(i,this.array)),this.data.array[e*this.data.stride+this.offset+1]=i,this}setZ(e,i){return this.normalized&&(i=He(i,this.array)),this.data.array[e*this.data.stride+this.offset+2]=i,this}setW(e,i){return this.normalized&&(i=He(i,this.array)),this.data.array[e*this.data.stride+this.offset+3]=i,this}getX(e){let i=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(i=$i(i,this.array)),i}getY(e){let i=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(i=$i(i,this.array)),i}getZ(e){let i=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(i=$i(i,this.array)),i}getW(e){let i=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(i=$i(i,this.array)),i}setXY(e,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(i=He(i,this.array),s=He(s,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=s,this}setXYZ(e,i,s,u){return e=e*this.data.stride+this.offset,this.normalized&&(i=He(i,this.array),s=He(s,this.array),u=He(u,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=s,this.data.array[e+2]=u,this}setXYZW(e,i,s,u,f){return e=e*this.data.stride+this.offset,this.normalized&&(i=He(i,this.array),s=He(s,this.array),u=He(u,this.array),f=He(f,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=s,this.data.array[e+2]=u,this.data.array[e+3]=f,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const u=s*this.data.stride+this.offset;for(let f=0;f<this.itemSize;f++)i.push(this.data.array[u+f])}return new Fi(new this.array.constructor(i),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new kc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const u=s*this.data.stride+this.offset;for(let f=0;f<this.itemSize;f++)i.push(this.data.array[u+f])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Yx extends tr{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let to;const vl=new V,eo=new V,no=new V,io=new ne,yl=new ne,qx=new je,Ec=new V,xl=new V,Tc=new V,ky=new ne,cp=new ne,Yy=new ne;class sw extends un{constructor(e=new Yx){if(super(),this.isSprite=!0,this.type="Sprite",to===void 0){to=new Ri;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),s=new aw(i,5);to.setIndex([0,1,2,0,2,3]),to.setAttribute("position",new kc(s,3,0,!1)),to.setAttribute("uv",new kc(s,2,3,!1))}this.geometry=to,this.material=e,this.center=new ne(.5,.5)}raycast(e,i){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),eo.setFromMatrixScale(this.matrixWorld),qx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),no.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&eo.multiplyScalar(-no.z);const s=this.material.rotation;let u,f;s!==0&&(f=Math.cos(s),u=Math.sin(s));const h=this.center;bc(Ec.set(-.5,-.5,0),no,h,eo,u,f),bc(xl.set(.5,-.5,0),no,h,eo,u,f),bc(Tc.set(.5,.5,0),no,h,eo,u,f),ky.set(0,0),cp.set(1,0),Yy.set(1,1);let d=e.ray.intersectTriangle(Ec,xl,Tc,!1,vl);if(d===null&&(bc(xl.set(-.5,.5,0),no,h,eo,u,f),cp.set(0,1),d=e.ray.intersectTriangle(Ec,Tc,xl,!1,vl),d===null))return;const p=e.ray.origin.distanceTo(vl);p<e.near||p>e.far||i.push({distance:p,point:vl.clone(),uv:pi.getInterpolation(vl,Ec,xl,Tc,ky,cp,Yy,new ne),face:null,object:this})}copy(e,i){return super.copy(e,i),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function bc(o,e,i,s,u,f){io.subVectors(o,i).addScalar(.5).multiply(s),u!==void 0?(yl.x=f*io.x-u*io.y,yl.y=u*io.x+f*io.y):yl.copy(io),o.copy(e),o.x+=yl.x,o.y+=yl.y,o.applyMatrix4(qx)}class Sm extends tr{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Yc=new V,qc=new V,qy=new je,Sl=new Qc,Ac=new Kc,fp=new V,jy=new V;class jx extends un{constructor(e=new Ri,i=new Sm){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[0];for(let u=1,f=i.count;u<f;u++)Yc.fromBufferAttribute(i,u-1),qc.fromBufferAttribute(i,u),s[u]=s[u-1],s[u]+=Yc.distanceTo(qc);e.setAttribute("lineDistance",new $n(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const s=this.geometry,u=this.matrixWorld,f=e.params.Line.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Ac.copy(s.boundingSphere),Ac.applyMatrix4(u),Ac.radius+=f,e.ray.intersectsSphere(Ac)===!1)return;qy.copy(u).invert(),Sl.copy(e.ray).applyMatrix4(qy);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,_=this.isLineSegments?2:1,v=s.index,S=s.attributes.position;if(v!==null){const M=Math.max(0,h.start),E=Math.min(v.count,h.start+h.count);for(let b=M,y=E-1;b<y;b+=_){const x=v.getX(b),O=v.getX(b+1),z=Rc(this,e,Sl,p,x,O);z&&i.push(z)}if(this.isLineLoop){const b=v.getX(E-1),y=v.getX(M),x=Rc(this,e,Sl,p,b,y);x&&i.push(x)}}else{const M=Math.max(0,h.start),E=Math.min(S.count,h.start+h.count);for(let b=M,y=E-1;b<y;b+=_){const x=Rc(this,e,Sl,p,b,b+1);x&&i.push(x)}if(this.isLineLoop){const b=Rc(this,e,Sl,p,E-1,M);b&&i.push(b)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const u=i[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function Rc(o,e,i,s,u,f){const h=o.geometry.attributes.position;if(Yc.fromBufferAttribute(h,u),qc.fromBufferAttribute(h,f),i.distanceSqToSegment(Yc,qc,fp,jy)>s)return;fp.applyMatrix4(o.matrixWorld);const p=e.ray.origin.distanceTo(fp);if(!(p<e.near||p>e.far))return{distance:p,point:jy.clone().applyMatrix4(o.matrixWorld),index:u,face:null,faceIndex:null,barycoord:null,object:o}}const Wy=new V,Zy=new V;class rw extends jx{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[];for(let u=0,f=i.count;u<f;u+=2)Wy.fromBufferAttribute(i,u),Zy.fromBufferAttribute(i,u+1),s[u]=u===0?0:s[u-1],s[u+1]=s[u]+Wy.distanceTo(Zy);e.setAttribute("lineDistance",new $n(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Wx extends Xn{constructor(e,i,s,u,f,h,d,p,_){super(e,i,s,u,f,h,d,p,_),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Mm extends Ri{constructor(e=1,i=1,s=1,u=32,f=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:u,heightSegments:f,openEnded:h,thetaStart:d,thetaLength:p};const _=this;u=Math.floor(u),f=Math.floor(f);const v=[],g=[],S=[],M=[];let E=0;const b=[],y=s/2;let x=0;O(),h===!1&&(e>0&&z(!0),i>0&&z(!1)),this.setIndex(v),this.setAttribute("position",new $n(g,3)),this.setAttribute("normal",new $n(S,3)),this.setAttribute("uv",new $n(M,2));function O(){const U=new V,et=new V;let F=0;const P=(i-e)/s;for(let H=0;H<=f;H++){const D=[],A=H/f,I=A*(i-e)+e;for(let ot=0;ot<=u;ot++){const st=ot/u,mt=st*p+d,ht=Math.sin(mt),X=Math.cos(mt);et.x=I*ht,et.y=-A*s+y,et.z=I*X,g.push(et.x,et.y,et.z),U.set(ht,P,X).normalize(),S.push(U.x,U.y,U.z),M.push(st,1-A),D.push(E++)}b.push(D)}for(let H=0;H<u;H++)for(let D=0;D<f;D++){const A=b[D][H],I=b[D+1][H],ot=b[D+1][H+1],st=b[D][H+1];(e>0||D!==0)&&(v.push(A,I,st),F+=3),(i>0||D!==f-1)&&(v.push(I,ot,st),F+=3)}_.addGroup(x,F,0),x+=F}function z(U){const et=E,F=new ne,P=new V;let H=0;const D=U===!0?e:i,A=U===!0?1:-1;for(let ot=1;ot<=u;ot++)g.push(0,y*A,0),S.push(0,A,0),M.push(.5,.5),E++;const I=E;for(let ot=0;ot<=u;ot++){const mt=ot/u*p+d,ht=Math.cos(mt),X=Math.sin(mt);P.x=D*X,P.y=y*A,P.z=D*ht,g.push(P.x,P.y,P.z),S.push(0,A,0),F.x=ht*.5+.5,F.y=X*.5*A+.5,M.push(F.x,F.y),E++}for(let ot=0;ot<u;ot++){const st=et+ot,mt=I+ot;U===!0?v.push(mt,mt+1,st):v.push(mt+1,mt,st),H+=3}_.addGroup(x,H,U===!0?1:2),x+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mm(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const Cc=new V,wc=new V,hp=new V,Dc=new pi;class ow extends Ri{constructor(e=null,i=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:i},e!==null){const u=Math.pow(10,4),f=Math.cos(bl*i),h=e.getIndex(),d=e.getAttribute("position"),p=h?h.count:d.count,_=[0,0,0],v=["a","b","c"],g=new Array(3),S={},M=[];for(let E=0;E<p;E+=3){h?(_[0]=h.getX(E),_[1]=h.getX(E+1),_[2]=h.getX(E+2)):(_[0]=E,_[1]=E+1,_[2]=E+2);const{a:b,b:y,c:x}=Dc;if(b.fromBufferAttribute(d,_[0]),y.fromBufferAttribute(d,_[1]),x.fromBufferAttribute(d,_[2]),Dc.getNormal(hp),g[0]=`${Math.round(b.x*u)},${Math.round(b.y*u)},${Math.round(b.z*u)}`,g[1]=`${Math.round(y.x*u)},${Math.round(y.y*u)},${Math.round(y.z*u)}`,g[2]=`${Math.round(x.x*u)},${Math.round(x.y*u)},${Math.round(x.z*u)}`,!(g[0]===g[1]||g[1]===g[2]||g[2]===g[0]))for(let O=0;O<3;O++){const z=(O+1)%3,U=g[O],et=g[z],F=Dc[v[O]],P=Dc[v[z]],H=`${U}_${et}`,D=`${et}_${U}`;D in S&&S[D]?(hp.dot(S[D].normal)<=f&&(M.push(F.x,F.y,F.z),M.push(P.x,P.y,P.z)),S[D]=null):H in S||(S[H]={index0:_[O],index1:_[z],normal:hp.clone()})}}for(const E in S)if(S[E]){const{index0:b,index1:y}=S[E];Cc.fromBufferAttribute(d,b),wc.fromBufferAttribute(d,y),M.push(Cc.x,Cc.y,Cc.z),M.push(wc.x,wc.y,wc.z)}this.setAttribute("position",new $n(M,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class lw extends tr{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cx,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ea,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Zx extends un{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class uw extends Zx{constructor(e,i,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const dp=new je,Ky=new V,Qy=new V;class cw{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ym,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;Ky.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ky),Qy.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(Qy),i.updateMatrixWorld(),dp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dp),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(dp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class fw extends cw{constructor(){super(new Al(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hw extends Zx{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new fw}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Jy=new je;class $y{constructor(e,i,s=0,u=1/0){this.ray=new Qc(e,i),this.near=s,this.far=u,this.camera=null,this.layers=new vm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return Jy.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jy),this}intersectObject(e,i=!0,s=[]){return rm(e,this,s,i),s.sort(tx),s}intersectObjects(e,i=!0,s=[]){for(let u=0,f=e.length;u<f;u++)rm(e[u],this,s,i);return s.sort(tx),s}}function tx(o,e){return o.distance-e.distance}function rm(o,e,i,s){let u=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(u=!1),u===!0&&s===!0){const f=o.children;for(let h=0,d=f.length;h<d;h++)rm(f[h],e,i,!0)}}class ex{constructor(e=1,i=0,s=0){return this.radius=e,this.phi=i,this.theta=s,this}set(e,i,s){return this.radius=e,this.phi=i,this.theta=s,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,s){return this.radius=Math.sqrt(e*e+i*i+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,s),this.phi=Math.acos(Vn(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const nx=new V;let Uc,pp;class dw extends un{constructor(e=new V(0,0,1),i=new V(0,0,0),s=1,u=16776960,f=s*.2,h=f*.2){super(),this.type="ArrowHelper",Uc===void 0&&(Uc=new Ri,Uc.setAttribute("position",new $n([0,0,0,0,1,0],3)),pp=new Mm(0,.5,1,5,1),pp.translate(0,-.5,0)),this.position.copy(i),this.line=new jx(Uc,new Sm({color:u,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new mi(pp,new Jc({color:u,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(s,f,h)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{nx.set(e.z,0,-e.x).normalize();const i=Math.acos(e.y);this.quaternion.setFromAxisAngle(nx,i)}}setLength(e,i=e*.2,s=i*.2){this.line.scale.set(1,Math.max(1e-4,e-i),1),this.line.updateMatrix(),this.cone.scale.set(s,i,s),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class pw extends $s{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fm}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fm);const ix={type:"change"},Em={type:"start"},Kx={type:"end"},Nc=new Qc,ax=new cs,mw=Math.cos(70*XT.DEG2RAD),dn=new V,Kn=2*Math.PI,Ge={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},mp=1e-6;class gw extends pw{constructor(e,i=null){super(e,i),this.state=Ge.NONE,this.enabled=!0,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:oo.ROTATE,MIDDLE:oo.DOLLY,RIGHT:oo.PAN},this.touches={ONE:so.ROTATE,TWO:so.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new Js,this._lastTargetPosition=new V,this._quat=new Js().setFromUnitVectors(e.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ex,this._sphericalDelta=new ex,this._scale=1,this._panOffset=new V,this._rotateStart=new ne,this._rotateEnd=new ne,this._rotateDelta=new ne,this._panStart=new ne,this._panEnd=new ne,this._panDelta=new ne,this._dollyStart=new ne,this._dollyEnd=new ne,this._dollyDelta=new ne,this._dollyDirection=new V,this._mouse=new ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=vw.bind(this),this._onPointerDown=_w.bind(this),this._onPointerUp=yw.bind(this),this._onContextMenu=Aw.bind(this),this._onMouseWheel=Mw.bind(this),this._onKeyDown=Ew.bind(this),this._onTouchStart=Tw.bind(this),this._onTouchMove=bw.bind(this),this._onMouseDown=xw.bind(this),this._onMouseMove=Sw.bind(this),this._interceptControlDown=Rw.bind(this),this._interceptControlUp=Cw.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ix),this.update(),this.state=Ge.NONE}update(e=null){const i=this.object.position;dn.copy(i).sub(this.target),dn.applyQuaternion(this._quat),this._spherical.setFromVector3(dn),this.autoRotate&&this.state===Ge.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,u=this.maxAzimuthAngle;isFinite(s)&&isFinite(u)&&(s<-Math.PI?s+=Kn:s>Math.PI&&(s-=Kn),u<-Math.PI?u+=Kn:u>Math.PI&&(u-=Kn),s<=u?this._spherical.theta=Math.max(s,Math.min(u,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+u)/2?Math.max(s,this._spherical.theta):Math.min(u,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=h!=this._spherical.radius}if(dn.setFromSpherical(this._spherical),dn.applyQuaternion(this._quatInverse),i.copy(this.target).add(dn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=dn.length();h=this._clampDistance(d*this._scale);const p=d-h;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),f=!!p}else if(this.object.isOrthographicCamera){const d=new V(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=p!==this.object.zoom;const _=new V(this._mouse.x,this._mouse.y,0);_.unproject(this.object),this.object.position.sub(_).add(d),this.object.updateMatrixWorld(),h=dn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(Nc.origin.copy(this.object.position),Nc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Nc.direction))<mw?this.object.lookAt(this.target):(ax.setFromNormalAndCoplanarPoint(this.object.up,this.target),Nc.intersectPlane(ax,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>mp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>mp||this._lastTargetPosition.distanceToSquared(this.target)>mp?(this.dispatchEvent(ix),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Kn/60*this.autoRotateSpeed*e:Kn/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){dn.setFromMatrixColumn(i,0),dn.multiplyScalar(-e),this._panOffset.add(dn)}_panUp(e,i){this.screenSpacePanning===!0?dn.setFromMatrixColumn(i,1):(dn.setFromMatrixColumn(i,0),dn.crossVectors(this.object.up,dn)),dn.multiplyScalar(e),this._panOffset.add(dn)}_pan(e,i){const s=this.domElement;if(this.object.isPerspectiveCamera){const u=this.object.position;dn.copy(u).sub(this.target);let f=dn.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/s.clientHeight,this.object.matrix),this._panUp(2*i*f/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),u=e-s.left,f=i-s.top,h=s.width,d=s.height;this._mouse.x=u/h*2-1,this._mouse.y=-(f/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Kn*this._rotateDelta.x/i.clientHeight),this._rotateUp(Kn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Kn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Kn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Kn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Kn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),u=.5*(e.pageY+i.y);this._rotateStart.set(s,u)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),u=.5*(e.pageY+i.y);this._panStart.set(s,u)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,u=e.pageY-i.y,f=Math.sqrt(s*s+u*u);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),u=.5*(e.pageX+s.x),f=.5*(e.pageY+s.y);this._rotateEnd.set(u,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Kn*this._rotateDelta.x/i.clientHeight),this._rotateUp(Kn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),u=.5*(e.pageY+i.y);this._panEnd.set(s,u)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,u=e.pageY-i.y,f=Math.sqrt(s*s+u*u);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new ne,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function _w(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function vw(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function yw(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Kx),this.state=Ge.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function xw(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case oo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Ge.DOLLY;break;case oo.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ge.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ge.ROTATE}break;case oo.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ge.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ge.PAN}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent(Em)}function Sw(o){switch(this.state){case Ge.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Ge.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Ge.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function Mw(o){this.enabled===!1||this.enableZoom===!1||this.state!==Ge.NONE||(o.preventDefault(),this.dispatchEvent(Em),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(Kx))}function Ew(o){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(o)}function Tw(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case so.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=Ge.TOUCH_ROTATE;break;case so.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=Ge.TOUCH_PAN;break;default:this.state=Ge.NONE}break;case 2:switch(this.touches.TWO){case so.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Ge.TOUCH_DOLLY_PAN;break;case so.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Ge.TOUCH_DOLLY_ROTATE;break;default:this.state=Ge.NONE}break;default:this.state=Ge.NONE}this.state!==Ge.NONE&&this.dispatchEvent(Em)}function bw(o){switch(this._trackPointer(o),this.state){case Ge.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Ge.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Ge.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Ge.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Ge.NONE}}function Aw(o){this.enabled!==!1&&o.preventDefault()}function Rw(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Cw(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const sx={perspective:!1,gap:.08,layerGap:0,opacity:1,labels:"face",highlight:!1,heatmap:!1,isolate:!1,axis:"z",layer:0,view:"iso",sample:!0},om=.5,ww=3,Qx=.7,gp=.5,rx=.6,hi=["x","y","z"],Dw="#eef5fc",Lc=128;function Uw(o){const e=document.createElement("canvas"),i=e.getContext("2d"),s="600 64px system-ui, sans-serif",u=ww*Qx/om*Lc;i.font=s;const f=Array.from(o);let h=o;for(;f.length>1&&i.measureText(h).width>u-16;)f.pop(),h=f.join("")+"…";e.width=Math.ceil(Math.min(u,i.measureText(h).width+16)),e.height=Lc,i.font=s,i.fillStyle="#172b46",i.textAlign="center",i.textBaseline="middle",i.fillText(h,e.width/2,Lc/2);const d=new Wx(e);return d.colorSpace=Qn,{texture:d,width:e.width/Lc*om}}const ox={x:"#c62828",y:"#2e7d32",z:"#1565c0"};function Nw(o,e){const i=document.createElement("canvas"),s=i.getContext("2d"),u="700 64px system-ui, sans-serif";s.font=u,i.width=Math.ceil(Math.min(640,s.measureText(o).width+32)),i.height=96,s.font=u,s.fillStyle=e,s.textAlign="center",s.textBaseline="middle",s.fillText(o,i.width/2,48,i.width-16);const f=new Wx(i);f.colorSpace=Qn;const h=new Yx({map:f,depthTest:!1}),d=new sw(h);return d.scale.set(i.width/96*rx,rx,1),d.renderOrder=2,{sprite:d,material:h,texture:f}}function Lw(o,e){return o.layers.flatMap((i,s)=>o.rows.flatMap((u,f)=>o.columns.map((h,d)=>{const p=um(u.id,h.id,i.id);return{key:p,x:d,y:f,z:s,value:e?String(12+(d*17+f*29+s*11)%89):o.cells[p]??"",label:[Oc(h,d),Pc(u,f),ao(i,s)].join(" / ")}})))}function Ow(o,e,i,s){const u=Number(o);if(!e||!o.trim()||!Number.isFinite(u))return new ye(Dw);const f=s===i?.5:(u-i)/(s-i);return new ye("#53a8e7").lerp(new ye("#ef9861"),f)}function Pw({cells:o,size:e,axisNames:i,options:s,selected:u,onSelect:f,viewRequest:h,focusRequest:d}){const p=tn.useRef(null),_=tn.useRef(void 0),v=tn.useRef(-1),g=tn.useRef(0),[S,M]=tn.useState("");return tn.useEffect(()=>{const E=p.current;if(!E)return;let b;try{b=new nw({antialias:!0})}catch{M("이 환경에서는 WebGL을 시작할 수 없습니다.");return}b.setPixelRatio(Math.min(window.devicePixelRatio,2)),b.setClearColor("#f3f6fa"),E.appendChild(b.domElement);const y=new iw,x=[],O=new Map;if(s.labels!=="off")for(const{value:J}of o){if(!J||O.has(J))continue;const nt=Uw(J);O.set(J,nt),x.push(nt.texture)}const z=Array.from(O.values()).reduce((J,nt)=>Math.max(J,nt.width/Qx),1),U=new V(z,1,z),et=U.clone().addScalar(s.gap),F=e.map((J,nt)=>J*et.getComponent(nt)+(hi[nt]===s.axis?(J-1)*s.layerGap:0)),P=Object.fromEntries(hi.map(J=>{const nt=i==null?void 0:i[J];return[J,Nw(nt?`${J.toUpperCase()} · ${nt}`:J.toUpperCase(),ox[J])]})),H=Math.max(...hi.map(J=>P[J].sprite.scale.x)),D=Math.max(1,Math.hypot(...F)/2+gp+H),A=s.perspective?new di(38,1,.01,D*100):new Al(-D,D,D,-D,.01,D*100),I=new gw(A,b.domElement);I.enableDamping=!0,I.minDistance=.5,I.maxDistance=D*30,I.minZoom=.15,I.maxZoom=16;const ot=J=>new V((J.x-(e[0]-1)/2)*(et.x+(s.axis==="x"?s.layerGap:0)),-(J.y-(e[1]-1)/2)*(et.y+(s.axis==="y"?s.layerGap:0)),(J.z-(e[2]-1)/2)*(et.z+(s.axis==="z"?s.layerGap:0))),st=s.view==="iso"?new V(1,.8,1.2).normalize():s.view==="x"?new V(1,0,0):s.view==="y"?new V(0,1,.001).normalize():new V(0,0,1),mt=v.current!==h,ht=g.current!==d;v.current=h,g.current=d,ht&&u?(I.target.copy(ot(u)),A.position.copy(I.target).addScaledVector(st,3),A.zoom=A instanceof Al?Math.max(1,D/1.4):1):!mt&&_.current?(I.target.copy(_.current.target),A.position.copy(I.target).addScaledVector(_.current.direction,_.current.distance),A.zoom=_.current.zoom):A.position.copy(st.multiplyScalar(D*3.6)),A.updateProjectionMatrix(),I.update(),y.add(new uw("#ffffff","#71839b",2.3));const X=new hw("#ffffff",2);X.position.set(6,9,4),y.add(X);const rt=new yo(U.x,U.y,U.z),Q=new ow(rt),xt=[],St=[],Vt=[],ae=[],ve=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],w=o.filter(J=>J.value.trim()&&Number.isFinite(Number(J.value))).map(J=>Number(J.value)),Y=w.reduce((J,nt)=>Math.min(J,nt),1/0),vt=w.reduce((J,nt)=>Math.max(J,nt),-1/0);for(const J of o){if(s.isolate&&J[s.axis]!==Math.min(s.layer,e[hi.indexOf(s.axis)]-1))continue;const nt=ot(J),Dt=J.key===(u==null?void 0:u.key),Et=!u||hi.some(bt=>hi.filter(ut=>ut!==bt).every(ut=>J[ut]===u[ut])),Tt=s.highlight&&!Et,ee=Dt?1:s.opacity*(Tt?.18:1),Mt=Dt?new ye("#a3d9ff"):Ow(J.value,s.heatmap,Y,vt),Ot=new lw({color:Mt,transparent:ee<1,opacity:ee,depthWrite:ee>=1,roughness:.7});St.push(Ot);const Xt=new mi(rt,Ot);Xt.position.copy(nt),Xt.userData.key=J.key,y.add(Xt),Vt.push(Xt);const kt=new Sm({color:Dt?"#1285dd":"#829bb3",transparent:ee<1,opacity:ee});St.push(kt);const Pt=new rw(Q,kt);Pt.position.copy(nt),y.add(Pt);const ie=O.get(J.value);if(!ie)continue;const se=s.labels==="face",Te=new Jc({map:ie.texture,transparent:!0,opacity:Tt?.18:1,depthWrite:!1,depthTest:!se,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});St.push(Te);const G=new Ul(ie.width,om);if(xt.push(G),se){const bt=new mi(G,Te);bt.renderOrder=1,y.add(bt),ae.push({mesh:bt,owner:Xt,width:ie.width})}else for(const bt of ve){const ut=new mi(G,Te),yt=Math.abs(bt.dot(U))/2;ut.position.copy(nt).addScaledVector(bt,yt+.002),ut.quaternion.setFromUnitVectors(new V(0,0,1),bt),bt.y!==0&&(ut.rotation.z=bt.y>0?0:Math.PI),y.add(ut)}}const ft=new V(...F).multiplyScalar(.5),Ct={x:new V(1,0,0),y:new V(0,-1,0),z:new V(0,0,1)},Nt={};for(const J of hi){const nt=F[hi.indexOf(J)],Dt=new dw(Ct[J],new V,nt,ox[J],.35,.22);y.add(Dt),Nt[J]=Dt;const Et=P[J];y.add(Et.sprite),St.push(Et.material),x.push(Et.texture)}function Gt(){A.updateMatrixWorld();const J=A.position.clone().sub(I.target).normalize(),nt=new V().setFromMatrixColumn(A.matrixWorld,0),Dt=new V().setFromMatrixColumn(A.matrixWorld,1);hi.forEach((Et,Tt)=>{const ee=Ct[Et],[Mt,Ot]=[0,1,2].filter(G=>G!==Tt);let Xt;for(const G of[-1,1])for(const bt of[-1,1]){if(G*J.getComponent(Mt)>1e-6==bt*J.getComponent(Ot)>1e-6)continue;const ut=new V().setComponent(Mt,G*ft.getComponent(Mt)).setComponent(Ot,bt*ft.getComponent(Ot)),yt=new V().setComponent(Mt,G*gp).setComponent(Ot,bt*gp),zt=ut.dot(J)-.01*ut.dot(Dt)-.005*ut.dot(nt);(!Xt||zt>Xt.score)&&(Xt={offset:yt,middle:ut,score:zt})}const kt=Xt!==void 0&&Math.abs(ee.dot(J))<.97,Pt=Nt[Et],{sprite:ie}=P[Et];if(Pt.visible=ie.visible=kt,!Xt||!kt)return;const se=Xt.middle.clone().add(Xt.offset);Pt.position.copy(se).addScaledVector(ee,-F[Tt]/2);const Te=new ne(Xt.offset.dot(nt),Xt.offset.dot(Dt)).normalize();ie.position.copy(se).addScaledVector(nt,Te.x*(ie.scale.x/2+.15)).addScaledVector(Dt,Te.y*(ie.scale.y/2+.15))})}function Rt(){const J=E.clientWidth,nt=Math.max(1,E.clientHeight),Dt=Math.max(.01,J/nt);if(b.setSize(J,nt),A instanceof di)A.aspect=Dt;else{const Et=D*1.15*Math.max(1,1/Dt);A.left=-Et*Dt,A.right=Et*Dt,A.top=Et,A.bottom=-Et}A.updateProjectionMatrix()}const wt=new ResizeObserver(Rt);wt.observe(E),Rt();const Re=new ne,W=new $y;let Ke={x:0,y:0};function oe(J){Ke={x:J.clientX,y:J.clientY}}function $t(J){if(Math.hypot(J.clientX-Ke.x,J.clientY-Ke.y)>5)return;const nt=b.domElement.getBoundingClientRect();Re.set((J.clientX-nt.left)/nt.width*2-1,-(J.clientY-nt.top)/nt.height*2+1),W.setFromCamera(Re,A);const Dt=W.intersectObjects(Vt)[0];Dt&&f(Dt.object.userData.key)}b.domElement.addEventListener("pointerdown",oe),b.domElement.addEventListener("pointerup",$t);let Lt=0;const pe=new $y,Kt=new V,N=new ne;let R="";function it(){const J=[...A.position.toArray(),...A.quaternion.toArray(),A.zoom,A.projectionMatrix.elements[0]].map(Tt=>Tt.toFixed(4)).join();if(J===R)return;R=J,A.updateMatrixWorld(),y.updateMatrixWorld();const nt=Vt.filter(Tt=>Tt.material.opacity>=1),Dt=new V().setFromMatrixColumn(A.matrixWorld,0);function Et(Tt,ee){Kt.copy(Tt).project(A),pe.setFromCamera(N.set(Kt.x,Kt.y),A);const Mt=pe.ray.origin.distanceTo(Tt);return pe.intersectObjects(nt,!1).some(Ot=>Ot.object!==ee&&Ot.distance<Mt-.01)}for(const{mesh:Tt,owner:ee,width:Mt}of ae){Tt.quaternion.copy(A.quaternion);const Ot=A instanceof Al?A.position.clone().sub(I.target).normalize():A.position.clone().sub(ee.position).normalize(),Xt=ve.map(kt=>({normal:kt,facing:kt.dot(Ot)})).filter(kt=>kt.facing>.05).map(kt=>({...kt,area:kt.facing*U.x*U.y*U.z/Math.abs(kt.normal.dot(U))})).sort((kt,Pt)=>Pt.area-kt.area);Tt.visible=Xt.some(({normal:kt})=>{const Pt=ee.position.clone().addScaledVector(kt,Math.abs(kt.dot(U))/2),ie=[-.45,0,.45].some(se=>Et(Pt.clone().addScaledVector(Dt,Mt*se),ee));return ie||Tt.position.copy(Pt),!ie})}}function _t(){I.update(),Gt(),it(),b.render(y,A),Lt=requestAnimationFrame(_t)}return _t(),()=>{const J=A.position.clone().sub(I.target);_.current={direction:J.clone().normalize(),distance:J.length(),target:I.target.clone(),zoom:A.zoom},cancelAnimationFrame(Lt),wt.disconnect(),I.dispose(),b.domElement.removeEventListener("pointerdown",oe),b.domElement.removeEventListener("pointerup",$t),hi.forEach(nt=>Nt[nt].dispose()),rt.dispose(),Q.dispose(),xt.forEach(nt=>nt.dispose()),St.forEach(nt=>nt.dispose()),x.forEach(nt=>nt.dispose()),b.dispose(),b.domElement.remove()}},[o,e,i,s,u,f,h,d]),gt.jsx("div",{className:"lab-viewport",ref:p,children:S&&gt.jsx("p",{role:"alert",children:S})})}function zw({table:o,onChange:e}){const[i,s]=tn.useState(sx),[u,f]=tn.useState(""),[h,d]=tn.useState(0),[p,_]=tn.useState(0),v=Lw(o,i.sample),g=[o.columns.length,o.rows.length,o.layers.length],S=v.find(y=>y.key===u),M=g[hi.indexOf(i.axis)];function E(y,x){s(O=>({...O,[y]:x}))}function b(y){E("view",y),d(x=>x+1)}return gt.jsxs("section",{className:"cube-lab",children:[gt.jsxs("div",{className:"lab-heading",children:[gt.jsxs("div",{children:[gt.jsx("h1",{children:"큐브 보기 실험실"}),gt.jsx("p",{children:"회전하고 개별 셀을 선택하여 표시 방법을 비교하세요."})]}),gt.jsx("button",{onClick:()=>{s(sx),f(""),d(y=>y+1)},children:"초기화"})]}),gt.jsx(px,{table:o,onChange:e}),gt.jsxs("div",{className:"lab-layout",children:[gt.jsxs("div",{className:"lab-stage",children:[gt.jsxs("div",{className:"lab-toolbar",children:[gt.jsx("div",{className:"lab-button-group","aria-label":"카메라 방향",children:["iso",...hi].map(y=>gt.jsx("button",{onClick:()=>b(y),children:y==="iso"?"입체":y.toUpperCase()+" 정면"},y))}),gt.jsxs("span",{children:[g.join(" × ")," 셀"]})]}),gt.jsx(Pw,{cells:v,size:g,axisNames:o.axisNames,options:i,selected:S,onSelect:f,viewRequest:h,focusRequest:p}),gt.jsxs("div",{className:"lab-selection",children:[gt.jsxs("div",{children:[gt.jsx("small",{children:"선택 셀"}),gt.jsx("strong",{children:(S==null?void 0:S.label)??"큐브를 클릭하세요"})]}),S&&gt.jsxs(gt.Fragment,{children:[gt.jsxs("div",{className:"lab-value",children:[gt.jsx("small",{children:"값"}),i.sample?gt.jsx("b",{children:S.value}):gt.jsx("input",{"aria-label":"선택 셀 값",value:S.value,onChange:y=>e(cx(o,S.key,y.target.value))})]}),gt.jsx("button",{onClick:()=>_(y=>y+1),children:"선택 셀 확대"})]})]})]}),gt.jsxs("aside",{className:"lab-controls",children:[gt.jsx("h2",{children:"보기 설정"}),gt.jsxs("label",{children:["데이터",gt.jsxs("select",{value:i.sample?"sample":"actual",onChange:y=>E("sample",y.target.value==="sample"),children:[gt.jsx("option",{value:"sample",children:"비교용 샘플"}),gt.jsx("option",{value:"actual",children:"내 표 데이터"})]})]}),gt.jsxs("label",{children:["투영",gt.jsxs("select",{value:i.perspective?"perspective":"ortho",onChange:y=>E("perspective",y.target.value==="perspective"),children:[gt.jsx("option",{value:"ortho",children:"직교 투영"}),gt.jsx("option",{value:"perspective",children:"원근 투영"})]})]}),gt.jsxs("label",{children:["텍스트 표시",gt.jsxs("select",{value:i.labels,onChange:y=>E("labels",y.target.value),children:[gt.jsx("option",{value:"face",children:"카메라 방향"}),gt.jsx("option",{value:"surface",children:"큐브 6면"}),gt.jsx("option",{value:"off",children:"숨기기"})]})]}),gt.jsxs("label",{children:["셀 간격 ",gt.jsx("output",{children:i.gap.toFixed(2)}),gt.jsx("input",{type:"range",min:"0.02",max:"0.9",step:"0.02",value:i.gap,onChange:y=>E("gap",Number(y.target.value))})]}),gt.jsxs("label",{children:["층 간격 ",gt.jsx("output",{children:i.layerGap.toFixed(1)}),gt.jsx("input",{type:"range",min:"0",max:"2",step:"0.1",value:i.layerGap,onChange:y=>E("layerGap",Number(y.target.value))})]}),gt.jsxs("label",{children:["셀 투명도 ",gt.jsxs("output",{children:[Math.round(i.opacity*100),"%"]}),gt.jsx("input",{type:"range",min:"0.1",max:"1",step:"0.05",value:i.opacity,onChange:y=>E("opacity",Number(y.target.value))})]}),gt.jsxs("label",{children:["층 축",gt.jsx("select",{value:i.axis,onChange:y=>s(x=>({...x,axis:y.target.value,layer:0})),children:hi.map(y=>gt.jsx("option",{value:y,children:y.toUpperCase()},y))})]}),gt.jsxs("label",{className:"lab-check",children:[gt.jsx("input",{type:"checkbox",checked:i.isolate,onChange:y=>E("isolate",y.target.checked)}),"특정 층만 표시"]}),gt.jsxs("label",{children:["층 번호 ",gt.jsx("output",{children:Math.min(i.layer+1,M)}),gt.jsx("input",{type:"range",min:"0",max:Math.max(0,M-1),value:Math.min(i.layer,M-1),onChange:y=>E("layer",Number(y.target.value))})]}),gt.jsxs("label",{className:"lab-check",children:[gt.jsx("input",{type:"checkbox",checked:i.highlight,onChange:y=>E("highlight",y.target.checked)}),"선택 셀 및 축 강조"]}),gt.jsxs("label",{className:"lab-check",children:[gt.jsx("input",{type:"checkbox",checked:i.heatmap,onChange:y=>E("heatmap",y.target.checked)}),"데이터 색상 표시"]}),i.heatmap&&gt.jsxs("div",{className:"lab-legend",children:[gt.jsx("span",{children:"낮음"}),gt.jsx("i",{}),gt.jsx("span",{children:"높음"})]})]})]})]})}function Iw(){const[o,e]=tn.useState(),[i,s]=tn.useState(!1),[u,f]=tn.useState(!0),[h,d]=tn.useState(""),p=tn.useRef(0);tn.useEffect(()=>{qv().then(v=>e(v??Xv())).catch(()=>{f(!1),d("저장된 표를 불러오지 못했습니다. 지금 입력한 내용은 저장되지 않습니다."),e(Xv())})},[]),tn.useEffect(()=>ZE(()=>{qv().then(v=>v&&e(v)).catch(()=>d("다른 탭의 변경을 불러오지 못했습니다. 새로고침해 주세요."))}),[]),tn.useEffect(()=>{const v=g=>{p.current>0&&g.preventDefault()};return window.addEventListener("beforeunload",v),()=>window.removeEventListener("beforeunload",v)},[]);function _(v){e(v),u&&(p.current+=1,QE(v).then(()=>d("")).catch(()=>d("저장에 실패했습니다. 새로고침하면 최근 변경이 사라질 수 있습니다.")).finally(()=>p.current-=1))}return gt.jsxs(gt.Fragment,{children:[gt.jsxs("header",{className:"app-header",children:[gt.jsx("strong",{children:"Cubrix"}),gt.jsx("b",{children:"3차원 표"}),gt.jsx("span",{children:"입력하면 이 브라우저에 자동 저장됩니다"}),gt.jsxs("nav",{className:"app-view-switch","aria-label":"보기 전환",children:[gt.jsx("button",{"aria-pressed":!i,onClick:()=>s(!1),children:"표 편집"}),gt.jsx("button",{"aria-pressed":i,onClick:()=>s(!0),children:"큐브 실험"})]})]}),gt.jsxs("main",{children:[h&&gt.jsx("p",{className:"error",role:"alert",children:h}),o&&(i?gt.jsx(zw,{table:o,onChange:_}):gt.jsx(tT,{table:o,onChange:_}))]})]})}VE.createRoot(document.getElementById("root")).render(gt.jsx(tn.StrictMode,{children:gt.jsx(Iw,{})}));
