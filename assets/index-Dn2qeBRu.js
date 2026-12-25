(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))r(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(u){if(u.ep)return;u.ep=!0;const f=i(u);fetch(u.href,f)}})();var fd={exports:{}},sl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var c0;function nE(){if(c0)return sl;c0=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,u,f){var h=null;if(f!==void 0&&(h=""+f),u.key!==void 0&&(h=""+u.key),"key"in u){f={};for(var d in u)d!=="key"&&(f[d]=u[d])}else f=u;return u=f.ref,{$$typeof:o,type:r,key:h,ref:u!==void 0?u:null,props:f}}return sl.Fragment=e,sl.jsx=i,sl.jsxs=i,sl}var f0;function iE(){return f0||(f0=1,fd.exports=nE()),fd.exports}var _t=iE(),hd={exports:{}},ae={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var h0;function aE(){if(h0)return ae;h0=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),M=Symbol.iterator;function E(w){return w===null||typeof w!="object"?null:(w=M&&w[M]||w["@@iterator"],typeof w=="function"?w:null)}var b={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,S={};function O(w,X,mt){this.props=w,this.context=X,this.refs=S,this.updater=mt||b}O.prototype.isReactComponent={},O.prototype.setState=function(w,X){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,X,"setState")},O.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function L(){}L.prototype=O.prototype;function D(w,X,mt){this.props=w,this.context=X,this.refs=S,this.updater=mt||b}var nt=D.prototype=new L;nt.constructor=D,y(nt,O.prototype),nt.isPureReactComponent=!0;var F=Array.isArray;function z(){}var G={H:null,A:null,T:null,S:null},U=Object.prototype.hasOwnProperty;function C(w,X,mt){var ot=mt.ref;return{$$typeof:o,type:w,key:X,ref:ot!==void 0?ot:null,props:mt}}function B(w,X){return C(w.type,X,w.props)}function lt(w){return typeof w=="object"&&w!==null&&w.$$typeof===o}function rt(w){var X={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(mt){return X[mt]})}var vt=/\/+/g;function dt(w,X){return typeof w=="object"&&w!==null&&w.key!=null?rt(""+w.key):X.toString(36)}function k(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then(z,z):(w.status="pending",w.then(function(X){w.status==="pending"&&(w.status="fulfilled",w.value=X)},function(X){w.status==="pending"&&(w.status="rejected",w.reason=X)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function it(w,X,mt,ot,Rt){var Dt=typeof w;(Dt==="undefined"||Dt==="boolean")&&(w=null);var gt=!1;if(w===null)gt=!0;else switch(Dt){case"bigint":case"string":case"number":gt=!0;break;case"object":switch(w.$$typeof){case o:case e:gt=!0;break;case v:return gt=w._init,it(gt(w._payload),X,mt,ot,Rt)}}if(gt)return Rt=Rt(w),gt=ot===""?"."+dt(w,0):ot,F(Rt)?(mt="",gt!=null&&(mt=gt.replace(vt,"$&/")+"/"),it(Rt,X,mt,"",function(ge){return ge})):Rt!=null&&(lt(Rt)&&(Rt=B(Rt,mt+(Rt.key==null||w&&w.key===Rt.key?"":(""+Rt.key).replace(vt,"$&/")+"/")+gt)),X.push(Rt)),1;gt=0;var yt=ot===""?".":ot+":";if(F(w))for(var Tt=0;Tt<w.length;Tt++)ot=w[Tt],Dt=yt+dt(ot,Tt),gt+=it(ot,X,mt,Dt,Rt);else if(Tt=E(w),typeof Tt=="function")for(w=Tt.call(w),Tt=0;!(ot=w.next()).done;)ot=ot.value,Dt=yt+dt(ot,Tt++),gt+=it(ot,X,mt,Dt,Rt);else if(Dt==="object"){if(typeof w.then=="function")return it(k(w),X,mt,ot,Rt);throw X=String(w),Error("Objects are not valid as a React child (found: "+(X==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":X)+"). If you meant to render a collection of children, use an array instead.")}return gt}function K(w,X,mt){if(w==null)return w;var ot=[],Rt=0;return it(w,ot,"","",function(Dt){return X.call(mt,Dt,Rt++)}),ot}function Mt(w){if(w._status===-1){var X=w._result,mt=X();mt.then(function(ot){(w._status===0||w._status===-1)&&(w._status=1,w._result=ot,mt.status===void 0&&(mt.status="fulfilled",mt.value=ot))},function(ot){(w._status===0||w._status===-1)&&(w._status=2,w._result=ot,mt.status===void 0&&(mt.status="rejected",mt.reason=ot))}),w._status===-1&&(w._status=0,w._result=mt)}if(w._status===1)return w._result.default;throw w._result}var Et=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var X=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent(X))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)};function Ft(w){var X=G.T,mt={};mt.types=X!==null?X.types:null,G.T=mt;try{var ot=w(),Rt=G.S;Rt!==null&&Rt(mt,ot),typeof ot=="object"&&ot!==null&&typeof ot.then=="function"&&ot.then(z,Et)}catch(Dt){Et(Dt)}finally{X!==null&&mt.types!==null&&(X.types=mt.types),G.T=X}}function te(w){var X=G.T;if(X!==null){var mt=X.types;mt===null?X.types=[w]:mt.indexOf(w)===-1&&mt.push(w)}else Ft(te.bind(null,w))}var _e={map:K,forEach:function(w,X,mt){K(w,function(){X.apply(this,arguments)},mt)},count:function(w){var X=0;return K(w,function(){X++}),X},toArray:function(w){return K(w,function(X){return X})||[]},only:function(w){if(!lt(w))throw Error("React.Children.only expected to receive a single React element child.");return w}};return ae.Activity=_,ae.Children=_e,ae.Component=O,ae.Fragment=i,ae.Profiler=u,ae.PureComponent=D,ae.StrictMode=r,ae.Suspense=p,ae.ViewTransition=x,ae.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=G,ae.__COMPILER_RUNTIME={__proto__:null,c:function(w){return G.H.useMemoCache(w)}},ae.addTransitionType=te,ae.cache=function(w){return function(){return w.apply(null,arguments)}},ae.cacheSignal=function(){return null},ae.cloneElement=function(w,X,mt){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var ot=y({},w.props),Rt=w.key;if(X!=null)for(Dt in X.key!==void 0&&(Rt=""+X.key),X)!U.call(X,Dt)||Dt==="key"||Dt==="__self"||Dt==="__source"||Dt==="ref"&&X.ref===void 0||(ot[Dt]=X[Dt]);var Dt=arguments.length-2;if(Dt===1)ot.children=mt;else if(1<Dt){for(var gt=Array(Dt),yt=0;yt<Dt;yt++)gt[yt]=arguments[yt+2];ot.children=gt}return C(w.type,Rt,ot)},ae.createContext=function(w){return w={$$typeof:h,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:f,_context:w},w},ae.createElement=function(w,X,mt){var ot,Rt={},Dt=null;if(X!=null)for(ot in X.key!==void 0&&(Dt=""+X.key),X)U.call(X,ot)&&ot!=="key"&&ot!=="__self"&&ot!=="__source"&&(Rt[ot]=X[ot]);var gt=arguments.length-2;if(gt===1)Rt.children=mt;else if(1<gt){for(var yt=Array(gt),Tt=0;Tt<gt;Tt++)yt[Tt]=arguments[Tt+2];Rt.children=yt}if(w&&w.defaultProps)for(ot in gt=w.defaultProps,gt)Rt[ot]===void 0&&(Rt[ot]=gt[ot]);return C(w,Dt,Rt)},ae.createRef=function(){return{current:null}},ae.forwardRef=function(w){return{$$typeof:d,render:w}},ae.isValidElement=lt,ae.lazy=function(w){return{$$typeof:v,_payload:{_status:-1,_result:w},_init:Mt}},ae.memo=function(w,X){return{$$typeof:g,type:w,compare:X===void 0?null:X}},ae.startTransition=Ft,ae.unstable_useCacheRefresh=function(){return G.H.useCacheRefresh()},ae.use=function(w){return G.H.use(w)},ae.useActionState=function(w,X,mt){return G.H.useActionState(w,X,mt)},ae.useCallback=function(w,X){return G.H.useCallback(w,X)},ae.useContext=function(w){return G.H.useContext(w)},ae.useDebugValue=function(){},ae.useDeferredValue=function(w,X){return G.H.useDeferredValue(w,X)},ae.useEffect=function(w,X){return G.H.useEffect(w,X)},ae.useEffectEvent=function(w){return G.H.useEffectEvent(w)},ae.useId=function(){return G.H.useId()},ae.useImperativeHandle=function(w,X,mt){return G.H.useImperativeHandle(w,X,mt)},ae.useInsertionEffect=function(w,X){return G.H.useInsertionEffect(w,X)},ae.useLayoutEffect=function(w,X){return G.H.useLayoutEffect(w,X)},ae.useMemo=function(w,X){return G.H.useMemo(w,X)},ae.useOptimistic=function(w,X){return G.H.useOptimistic(w,X)},ae.useReducer=function(w,X,mt){return G.H.useReducer(w,X,mt)},ae.useRef=function(w){return G.H.useRef(w)},ae.useState=function(w){return G.H.useState(w)},ae.useSyncExternalStore=function(w,X,mt){return G.H.useSyncExternalStore(w,X,mt)},ae.useTransition=function(){return G.H.useTransition()},ae.version="19.3.1",ae}var d0;function Vp(){return d0||(d0=1,hd.exports=aE()),hd.exports}var $e=Vp(),dd={exports:{}},rl={},pd={exports:{}},md={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var p0;function sE(){return p0||(p0=1,(function(o){function e(k,it){var K=k.length;k.push(it);t:for(;0<K;){var Mt=K-1>>>1,Et=k[Mt];if(0<u(Et,it))k[Mt]=it,k[K]=Et,K=Mt;else break t}}function i(k){return k.length===0?null:k[0]}function r(k){if(k.length===0)return null;var it=k[0],K=k.pop();if(K!==it){k[0]=K;t:for(var Mt=0,Et=k.length,Ft=Et>>>1;Mt<Ft;){var te=2*(Mt+1)-1,_e=k[te],w=te+1,X=k[w];if(0>u(_e,K))w<Et&&0>u(X,_e)?(k[Mt]=X,k[w]=K,Mt=w):(k[Mt]=_e,k[te]=K,Mt=te);else if(w<Et&&0>u(X,K))k[Mt]=X,k[w]=K,Mt=w;else break t}}return it}function u(k,it){var K=k.sortIndex-it.sortIndex;return K!==0?K:k.id-it.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],g=[],v=1,_=null,x=3,M=!1,E=!1,b=!1,y=!1,S=typeof setTimeout=="function"?setTimeout:null,O=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function D(k){for(var it=i(g);it!==null;){if(it.callback===null)r(g);else if(it.startTime<=k)r(g),it.sortIndex=it.expirationTime,e(p,it);else break;it=i(g)}}function nt(k){if(b=!1,D(k),!E)if(i(p)!==null)E=!0,F||(F=!0,lt());else{var it=i(g);it!==null&&dt(nt,it.startTime-k)}}var F=!1,z=-1,G=5,U=-1;function C(){return y?!0:!(o.unstable_now()-U<G)}function B(){if(y=!1,F){var k=o.unstable_now();U=k;var it=!0;try{t:{E=!1,b&&(b=!1,O(z),z=-1),M=!0;var K=x;try{e:{for(D(k),_=i(p);_!==null&&!(_.expirationTime>k&&C());){var Mt=_.callback;if(typeof Mt=="function"){_.callback=null,x=_.priorityLevel;var Et=Mt(_.expirationTime<=k);if(k=o.unstable_now(),typeof Et=="function"){_.callback=Et,D(k),it=!0;break e}_===i(p)&&r(p),D(k)}else r(p);_=i(p)}if(_!==null)it=!0;else{var Ft=i(g);Ft!==null&&dt(nt,Ft.startTime-k),it=!1}}break t}finally{_=null,x=K,M=!1}it=void 0}}finally{it?lt():F=!1}}}var lt;if(typeof L=="function")lt=function(){L(B)};else if(typeof MessageChannel<"u"){var rt=new MessageChannel,vt=rt.port2;rt.port1.onmessage=B,lt=function(){vt.postMessage(null)}}else lt=function(){S(B,0)};function dt(k,it){z=S(function(){k(o.unstable_now())},it)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(k){k.callback=null},o.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):G=0<k?Math.floor(1e3/k):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(k){switch(x){case 1:case 2:case 3:var it=3;break;default:it=x}var K=x;x=it;try{return k()}finally{x=K}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(k,it){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var K=x;x=k;try{return it()}finally{x=K}},o.unstable_scheduleCallback=function(k,it,K){var Mt=o.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?Mt+K:Mt):K=Mt,k){case 1:var Et=-1;break;case 2:Et=250;break;case 5:Et=1073741823;break;case 4:Et=1e4;break;default:Et=5e3}return Et=K+Et,k={id:v++,callback:it,priorityLevel:k,startTime:K,expirationTime:Et,sortIndex:-1},K>Mt?(k.sortIndex=K,e(g,k),i(p)===null&&k===i(g)&&(b?(O(z),z=-1):b=!0,dt(nt,K-Mt))):(k.sortIndex=Et,e(p,k),E||M||(E=!0,F||(F=!0,lt()))),k},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(k){var it=x;return function(){var K=x;x=it;try{return k.apply(this,arguments)}finally{x=K}}}})(md)),md}var m0;function rE(){return m0||(m0=1,pd.exports=sE()),pd.exports}var _d={exports:{}},An={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _0;function oE(){if(_0)return An;_0=1;var o=Vp();function e(v){var _="https://react.dev/errors/"+v;if(1<arguments.length){_+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)_+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+v+"; visit "+_+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,_,x){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:M==null?null:M===h?h:""+M,children:v,containerInfo:_,implementation:x}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(v,_){if(v==="font")return"";if(typeof _=="string")return _==="use-credentials"?_:""}return An.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,An.browser=function(v){return{$$typeof:f,_reason:v}},An.createPortal=function(v,_){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_||_.nodeType!==1&&_.nodeType!==9&&_.nodeType!==11)throw Error(e(299));return d(v,_,null,x)},An.flushSync=function(v){var _=p.T,x=r.p;try{if(p.T=null,r.p=2,v)return v()}finally{p.T=_,r.p=x,r.d.f()}},An.preconnect=function(v,_){typeof v=="string"&&(_?(_=_.crossOrigin,_=typeof _=="string"?_==="use-credentials"?_:"":void 0):_=null,r.d.C(v,_))},An.prefetchDNS=function(v){typeof v=="string"&&r.d.D(v)},An.preinit=function(v,_){if(typeof v=="string"&&_&&typeof _.as=="string"){var x=_.as,M=g(x,_.crossOrigin),E=typeof _.integrity=="string"?_.integrity:void 0,b=typeof _.fetchPriority=="string"?_.fetchPriority:void 0;x==="style"?r.d.S(v,typeof _.precedence=="string"?_.precedence:void 0,{crossOrigin:M,integrity:E,fetchPriority:b}):x==="script"&&r.d.X(v,{crossOrigin:M,integrity:E,fetchPriority:b,nonce:typeof _.nonce=="string"?_.nonce:void 0})}},An.preinitModule=function(v,_){if(typeof v=="string")if(typeof _=="object"&&_!==null){if(_.as==null||_.as==="script"){var x=g(_.as,_.crossOrigin);r.d.M(v,{crossOrigin:x,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}}else _==null&&r.d.M(v)},An.preload=function(v,_){if(typeof v=="string"&&typeof _=="object"&&_!==null&&typeof _.as=="string"){var x=_.as,M=g(x,_.crossOrigin);r.d.L(v,x,{crossOrigin:M,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,type:typeof _.type=="string"?_.type:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0,referrerPolicy:typeof _.referrerPolicy=="string"?_.referrerPolicy:void 0,imageSrcSet:typeof _.imageSrcSet=="string"?_.imageSrcSet:void 0,imageSizes:typeof _.imageSizes=="string"?_.imageSizes:void 0,media:typeof _.media=="string"?_.media:void 0})}},An.preloadModule=function(v,_){if(typeof v=="string")if(_){var x=g(_.as,_.crossOrigin);r.d.m(v,{as:typeof _.as=="string"&&_.as!=="script"?_.as:void 0,crossOrigin:x,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}else r.d.m(v)},An.requestFormReset=function(v){r.d.r(v)},An.unstable_batchedUpdates=function(v,_){return v(_)},An.useFormState=function(v,_,x){return p.H.useFormState(v,_,x)},An.useFormStatus=function(){return p.H.useHostTransitionStatus()},An.version="19.3.1",An}var g0;function lE(){if(g0)return _d.exports;g0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),_d.exports=oE(),_d.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var v0;function uE(){if(v0)return rl;v0=1;var o=rE(),e=Vp(),i=lE();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(f(t)!==t)throw Error(r(188))}function g(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var l=a.return;if(l===null)break;var c=l.alternate;if(c===null){if(s=l.return,s!==null){a=s;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===a)return p(l),t;if(c===s)return p(l),n;c=c.sibling}throw Error(r(188))}if(a.return!==s.return)a=l,s=c;else{for(var m=!1,T=l.child;T;){if(T===a){m=!0,a=l,s=c;break}if(T===s){m=!0,s=l,a=c;break}T=T.sibling}if(!m){for(T=c.child;T;){if(T===a){m=!0,a=c,s=l;break}if(T===s){m=!0,s=c,a=l;break}T=T.sibling}if(!m)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function _(t,n,a,s,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,l,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&_(t.child,n,a,s,l,c))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=x(t);return a===null||b(n,t,a.child,{foundSelf:!1}),n}function b(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&b(t,n,a.child,s))return!0;a=a.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var S=null,O=null;function L(t,n,a){return t===a?!0:t===n?(S=t,!0):!1}function D(t,n,a){return t===a?(O=t,!1):t===n?(O!==null&&(S=t),!0):!1}function nt(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function F(t,n,a){for(var s=0,l=t;l;l=a(l))s++;l=0;for(var c=n;c;c=a(c))l++;for(;0<s-l;)t=a(t),s--;for(;0<l-s;)n=a(n),l--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var z=Object.assign,G=Symbol.for("react.element"),U=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),B=Symbol.for("react.fragment"),lt=Symbol.for("react.strict_mode"),rt=Symbol.for("react.profiler"),vt=Symbol.for("react.consumer"),dt=Symbol.for("react.context"),k=Symbol.for("react.forward_ref"),it=Symbol.for("react.suspense"),K=Symbol.for("react.suspense_list"),Mt=Symbol.for("react.memo"),Et=Symbol.for("react.lazy"),Ft=Symbol.for("react.activity"),te=Symbol.for("react.legacy_hidden"),_e=Symbol.for("react.memo_cache_sentinel"),w=Symbol.for("react.view_transition"),X=Symbol.for("react.recoverable"),mt=Symbol.iterator;function ot(t){return t===null||typeof t!="object"?null:(t=mt&&t[mt]||t["@@iterator"],typeof t=="function"?t:null)}var Rt=Symbol.for("react.client.reference");function Dt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Rt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case B:return"Fragment";case rt:return"Profiler";case lt:return"StrictMode";case it:return"Suspense";case K:return"SuspenseList";case Ft:return"Activity";case w:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case dt:return t.displayName||"Context";case vt:return(t._context.displayName||"Context")+".Consumer";case k:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Mt:return n=t.displayName||null,n!==null?n:Dt(t.type)||"Memo";case Et:n=t._payload,t=t._init;try{return Dt(t(n))}catch{}}return null}var gt=Array.isArray,yt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Tt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ge={pending:!1,data:null,method:null,action:null},j=[],Ye=-1;function ie(t){return{current:t}}function Qt(t){0>Ye||(t.current=j[Ye],j[Ye]=null,Ye--)}function Ct(t,n){Ye++,j[Ye]=t.current,t.current=n}var de=ie(null),Wt=ie(null),N=ie(null),A=ie(null);function $(t,n){switch(Ct(N,n),Ct(Wt,t),Ct(de,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?yv(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=yv(n),t=Sv(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Qt(de),Ct(de,t)}function ft(){Qt(de),Qt(Wt),Qt(N)}function xt(t){var n=t.memoizedState;n!==null&&(Lr._currentValue=n.memoizedState,Ct(A,t)),n=de.current;var a=Sv(n,t.type);n!==a&&(Ct(Wt,t),Ct(de,a))}function pt(t){Wt.current===t&&(Qt(de),Qt(Wt)),A.current===t&&(Qt(A),Lr._currentValue=ge)}var jt,Nt;function zt(t){if(jt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);jt=n&&n[1]||"",Nt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+jt+t+Nt}var ye=!1;function bt(t,n){if(!t||ye)return"";ye=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var ht=function(){throw Error()};if(Object.defineProperty(ht.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ht,[])}catch(wt){var V=wt}Reflect.construct(t,[],ht)}else{try{ht.call()}catch(wt){V=wt}ht=!1;try{var tt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),ht=!0,new t}finally{ht&&(tt!==void 0?Object.defineProperty(t.prototype,"props",tt):delete t.prototype.props)}}}else{try{throw Error()}catch(wt){V=wt}(ht=t())&&typeof ht.catch=="function"&&ht.catch(function(){})}}catch(wt){if(wt&&V&&typeof wt.stack=="string")return[wt.stack,V.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=s.DetermineComponentFrameRoot(),m=c[0],T=c[1];if(m&&T){var P=m.split(`
`),q=T.split(`
`);for(l=s=0;s<P.length&&!P[s].includes("DetermineComponentFrameRoot");)s++;for(;l<q.length&&!q[l].includes("DetermineComponentFrameRoot");)l++;if(s===P.length||l===q.length)for(s=P.length-1,l=q.length-1;1<=s&&0<=l&&P[s]!==q[l];)l--;for(;1<=s&&0<=l;s--,l--)if(P[s]!==q[l]){if(s!==1||l!==1)do if(s--,l--,0>l||P[s]!==q[l]){var et=`
`+P[s].replace(" at new "," at ");return t.displayName&&et.includes("<anonymous>")&&(et=et.replace("<anonymous>",t.displayName)),et}while(1<=s&&0<=l);break}}}finally{ye=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?zt(a):""}function Vt(t,n){switch(t.tag){case 26:case 27:case 5:return zt(t.type);case 16:return zt("Lazy");case 13:return t.child!==n&&n!==null?zt("Suspense Fallback"):zt("Suspense");case 19:return zt("SuspenseList");case 0:case 15:return bt(t.type,!1);case 11:return bt(t.type.render,!1);case 1:return bt(t.type,!0);case 31:return zt("Activity");case 30:return zt("ViewTransition");default:return""}}function $t(t){try{var n="",a=null;do n+=Vt(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var ne=Object.prototype.hasOwnProperty,Gt=o.unstable_scheduleCallback,ve=o.unstable_cancelCallback,oe=o.unstable_shouldYield,Ie=o.unstable_requestPaint,H=o.unstable_now,Lt=o.unstable_getCurrentPriorityLevel,ut=o.unstable_ImmediatePriority,St=o.unstable_UserBlockingPriority,Ot=o.unstable_NormalPriority,Bt=o.unstable_LowPriority,se=o.unstable_IdlePriority,je=o.log,pn=o.unstable_setDisableYieldValue,be=null,qe=null;function mn(t){if(typeof je=="function"&&pn(t),qe&&typeof qe.setStrictMode=="function")try{qe.setStrictMode(be,t)}catch{}}var Rn=Math.clz32?Math.clz32:po,Tl=Math.log,Ji=Math.LN2;function po(t){return t>>>=0,t===0?32:31-(Tl(t)/Ji|0)|0}var ds=256,ps=262144,$i=4194304;function Pi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ta(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var l=0,c=t.suspendedLanes,m=t.pingedLanes;t=t.warmLanes;var T=s&134217727;return T!==0?(s=T&~c,s!==0?l=Pi(s):(m&=T,m!==0?l=Pi(m):a||(a=T&~t,a!==0&&(l=Pi(a))))):(T=s&~c,T!==0?l=Pi(T):m!==0?l=Pi(m):a||(a=s&~t,a!==0&&(l=Pi(a)))),l===0?0:n!==0&&n!==l&&(n&c)===0&&(c=l&-l,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:l}function Ra(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function mo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-Rn(a),l=1<<s;n|=t[s],a&=~l}return n}function Fc(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function bl(){var t=$i;return $i<<=1,($i&62914560)===0&&($i=4194304),t}function _o(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function R(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function W(t,n,a,s,l,c){var m=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var T=t.entanglements,P=t.expirationTimes,q=t.hiddenUpdates;for(a=m&~a;0<a;){var et=31-Rn(a),ht=1<<et;T[et]=0,P[et]=-1;var V=q[et];if(V!==null)for(q[et]=null,et=0;et<V.length;et++){var tt=V[et];tt!==null&&(tt.lane&=-536870913)}a&=~ht}s!==0&&at(t,s,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(m&~n))}function at(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-Rn(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function st(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-Rn(a),l=1<<s;l&n|t[s]&n&&(t[s]|=n),a&=~l}}function Z(t,n){var a=n&-n;return a=(a&42)!==0?1:At(a),(a&(t.suspendedLanes|n))!==0?0:a}function At(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Pt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Yt(){var t=Tt.p;return t!==0?t:(t=window.event,t===void 0?32:i0(t.type))}function qt(t,n){var a=Tt.p;try{return Tt.p=t,n()}finally{Tt.p=a}}var Jt=Math.random().toString(36).slice(2),Zt="__reactFiber$"+Jt,It="__reactProps$"+Jt,pe="__reactContainer$"+Jt,Le="__reactEvents$"+Jt,Ge="__reactListeners$"+Jt,Cn="__reactHandles$"+Jt,Ce="__reactResources$"+Jt,kt="__reactMarker$"+Jt,Vn="__reactLoad$"+Jt;function Ae(t){delete t[Zt],delete t[It],delete t[Ge],delete t[Cn]}function ln(t){var n;if(n=t[Zt])return n;for(var a=t.parentNode;a;){if(n=a[pe]||a[Zt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Iv(t);t!==null;){if(a=t[Zt])return a;t=Iv(t)}return n}t=a,a=t.parentNode}return null}function Qn(t){if(t=t[Zt]||t[pe]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function un(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function fi(t){var n=t[Ce];return n||(n=t[Ce]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function re(t){t[kt]=!0}function Jn(t){t[Vn]=void 0}var Ca=new Set,Ln={};function wn(t,n){On(t,n),On(t+"Capture",n)}function On(t,n){for(Ln[t]=n,t=0;t<n.length;t++)Ca.add(n[t])}var Al=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),im={},am={};function xS(t){return ne.call(am,t)?!0:ne.call(im,t)?!1:Al.test(t)?am[t]=!0:(im[t]=!0,!1)}var De=!1;function sm(){var t=De;return De=!1,t}function Rl(t,n,a){if(xS(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Cl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ea(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function $n(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function rm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function MS(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var l=s.get,c=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(m){a=""+m,c.call(this,m)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(m){a=""+m},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Hc(t){if(!t._valueTracker){var n=rm(t)?"checked":"value";t._valueTracker=MS(t,n,""+t[n])}}function om(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=rm(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var ES=/[\n"\\]/g;function hi(t){return t.replace(ES,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Gc(t,n,a,s,l,c,m,T){t.name="",m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"?t.type=m:t.removeAttribute("type"),n!=null?m==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+$n(n)):t.value!==""+$n(n)&&(t.value=""+$n(n)):m!=="submit"&&m!=="reset"||t.removeAttribute("value"),n!=null?m==="number"&&t.value==n?Vc(t,$n(t.value)):Vc(t,$n(n)):a!=null?Vc(t,$n(a)):s!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?t.name=""+$n(T):t.removeAttribute("name")}function lm(t,n,a,s,l,c,m,T){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){Hc(t);return}a=a!=null?""+$n(a):"",n=n!=null?""+$n(n):a,T||n===t.value||(t.value=n),t.defaultValue=n}s=s??l,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=T?t.checked:!!s,t.defaultChecked=!!s,m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(t.name=m),Hc(t)}function Vc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function Qs(t,n,a,s){if(t=t.options,n){n={};for(var l=0;l<a.length;l++)n["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=n.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&s&&(t[a].defaultSelected=!0)}else{for(a=""+$n(a),n=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,s&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function um(t,n,a){if(n!=null&&(n=""+$n(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+$n(a):""}function cm(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(gt(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=$n(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),Hc(t)}function Js(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var TS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function fm(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||TS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function hm(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",De=!0);for(var l in n)s=n[l],n.hasOwnProperty(l)&&a[l]!==s&&(fm(t,l,s),De=!0)}else for(var c in n)n.hasOwnProperty(c)&&fm(t,c,n[c])}function Xc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var bS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),AS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function wl(t){return AS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function zi(){}var kc=null;function Yc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var $s=null,tr=null;function dm(t){var n=Qn(t);if(n&&(t=n.stateNode)){var a=t[It]||null;t:switch(t=n.stateNode,n.type){case"input":if(Gc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+hi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var l=s[It]||null;if(!l)throw Error(r(90));Gc(s,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&om(s)}break t;case"textarea":um(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Qs(t,!!a.multiple,n,!1)}}}var qc=!1;function pm(t,n,a){if(qc)return t(n,a);qc=!0;try{var s=t(n);return s}finally{if(qc=!1,($s!==null||tr!==null)&&(wu(),$s&&(n=$s,t=tr,tr=$s=null,dm(n),t)))for(n=0;n<t.length;n++)dm(t[n])}}function go(t,n){var a=t.stateNode;if(a===null)return null;var s=a[It]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var na=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),jc=!1;if(na)try{var vo={};Object.defineProperty(vo,"passive",{get:function(){jc=!0}}),window.addEventListener("test",vo,vo),window.removeEventListener("test",vo,vo)}catch{jc=!1}var wa=null,Wc=null,Dl=null;function mm(){if(Dl)return Dl;var t,n=Wc,a=n.length,s,l="value"in wa?wa.value:wa.textContent,c=l.length;for(t=0;t<a&&n[t]===l[t];t++);var m=a-t;for(s=1;s<=m&&n[a-s]===l[c-s];s++);return Dl=l.slice(t,1<s?1-s:void 0)}function Ul(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Nl(){return!0}function _m(){return!1}function Pn(t){function n(a,s,l,c,m){this._reactName=a,this._targetInst=l,this.type=s,this.nativeEvent=c,this.target=m,this.currentTarget=null;for(var T in t)t.hasOwnProperty(T)&&(a=t[T],this[T]=a?a(c):c[T]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Nl:_m,this.isPropagationStopped=_m,this}return z(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Nl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Nl)},persist:function(){},isPersistent:Nl}),n}var Da={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ll=Pn(Da),yo=z({},Da,{view:0,detail:0}),RS=Pn(yo),Zc,Kc,So,Ol=z({},yo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Jc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==So&&(So&&t.type==="mousemove"?(Zc=t.screenX-So.screenX,Kc=t.screenY-So.screenY):Kc=Zc=0,So=t),Zc)},movementY:function(t){return"movementY"in t?t.movementY:Kc}}),gm=Pn(Ol),CS=z({},Ol,{dataTransfer:0}),wS=Pn(CS),DS=z({},yo,{relatedTarget:0}),Qc=Pn(DS),US=z({},Da,{animationName:0,elapsedTime:0,pseudoElement:0}),NS=Pn(US),LS=z({},Da,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),OS=Pn(LS),PS=z({},Da,{data:0}),vm=Pn(PS),zS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},IS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},BS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function FS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=BS[t])?!!n[t]:!1}function Jc(){return FS}var HS=z({},yo,{key:function(t){if(t.key){var n=zS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Ul(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?IS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Jc,charCode:function(t){return t.type==="keypress"?Ul(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ul(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),GS=Pn(HS),VS=z({},Ol,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ym=Pn(VS),XS=z({},Da,{submitter:0}),kS=Pn(XS),YS=z({},yo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Jc}),qS=Pn(YS),jS=z({},Da,{propertyName:0,elapsedTime:0,pseudoElement:0}),WS=Pn(jS),ZS=z({},Ol,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),KS=Pn(ZS),QS=z({},Da,{newState:0,oldState:0,source:0}),JS=Pn(QS),$S=[9,13,27,32],$c=na&&"CompositionEvent"in window,xo=null;na&&"documentMode"in document&&(xo=document.documentMode);var tx=na&&"TextEvent"in window&&!xo,Sm=na&&(!$c||xo&&8<xo&&11>=xo),xm=" ",Mm=!1;function Em(t,n){switch(t){case"keyup":return $S.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Tm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var er=!1;function ex(t,n){switch(t){case"compositionend":return Tm(n);case"keypress":return n.which!==32?null:(Mm=!0,xm);case"textInput":return t=n.data,t===xm&&Mm?null:t;default:return null}}function nx(t,n){if(er)return t==="compositionend"||!$c&&Em(t,n)?(t=mm(),Dl=Wc=wa=null,er=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Sm&&n.locale!=="ko"?null:n.data;default:return null}}var ix={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function bm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!ix[t.type]:n==="textarea"}function Am(t,n,a,s){$s?tr?tr.push(s):tr=[s]:$s=s,n=Pu(n,"onChange"),0<n.length&&(a=new Ll("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var Mo=null,Eo=null;function ax(t){dv(t,0)}function Pl(t){var n=un(t);if(om(n))return t}function Rm(t,n){if(t==="change")return n}var Cm=!1;if(na){var tf;if(na){var ef="oninput"in document;if(!ef){var wm=document.createElement("div");wm.setAttribute("oninput","return;"),ef=typeof wm.oninput=="function"}tf=ef}else tf=!1;Cm=tf&&(!document.documentMode||9<document.documentMode)}function Dm(){Mo&&(Mo.detachEvent("onpropertychange",Um),Eo=Mo=null)}function Um(t){if(t.propertyName==="value"&&Pl(Eo)){var n=[];Am(n,Eo,t,Yc(t)),pm(ax,n)}}function sx(t,n,a){t==="focusin"?(Dm(),Mo=n,Eo=a,Mo.attachEvent("onpropertychange",Um)):t==="focusout"&&Dm()}function rx(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Pl(Eo)}function ox(t,n){if(t==="click")return Pl(n)}function lx(t,n){if(t==="input"||t==="change")return Pl(n)}function ux(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ti=typeof Object.is=="function"?Object.is:ux;function To(t,n){if(ti(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var l=a[s];if(!ne.call(n,l)||!ti(t[l],n[l]))return!1}return!0}function nf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Nm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Lm(t,n){var a=Nm(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Nm(a)}}function Om(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Om(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Pm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=nf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=nf(t.document)}return n}function af(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var cx=na&&"documentMode"in document&&11>=document.documentMode,nr=null,sf=null,bo=null,rf=!1;function zm(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;rf||nr==null||nr!==nf(s)||(s=nr,"selectionStart"in s&&af(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),bo&&To(bo,s)||(bo=s,s=Pu(sf,"onSelect"),0<s.length&&(n=new Ll("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=nr)))}function ms(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var ir={animationend:ms("Animation","AnimationEnd"),animationiteration:ms("Animation","AnimationIteration"),animationstart:ms("Animation","AnimationStart"),transitionrun:ms("Transition","TransitionRun"),transitionstart:ms("Transition","TransitionStart"),transitioncancel:ms("Transition","TransitionCancel"),transitionend:ms("Transition","TransitionEnd")},of={},Im={};na&&(Im=document.createElement("div").style,"AnimationEvent"in window||(delete ir.animationend.animation,delete ir.animationiteration.animation,delete ir.animationstart.animation),"TransitionEvent"in window||delete ir.transitionend.transition);function _s(t){if(of[t])return of[t];if(!ir[t])return t;var n=ir[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Im)return of[t]=n[a];return t}var Bm=_s("animationend"),Fm=_s("animationiteration"),Hm=_s("animationstart"),fx=_s("transitionrun"),hx=_s("transitionstart"),dx=_s("transitioncancel"),Gm=_s("transitionend"),Vm=new Map,lf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");lf.push("scrollEnd");function Ti(t,n){Vm.set(t,n),wn(n,[t])}var px=0;function ia(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ci.identifierPrefix;var a=px++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Xm(t){if(t==null||typeof t=="string")return t;var n=null,a=Er;if(a!==null)for(var s=0;s<a.length;s++){var l=t[a[s]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function aa(t,n){return t=Xm(t),n=Xm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var zl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},di=[],ar=0,uf=0;function Il(){for(var t=ar,n=uf=ar=0;n<t;){var a=di[n];di[n++]=null;var s=di[n];di[n++]=null;var l=di[n];di[n++]=null;var c=di[n];if(di[n++]=null,s!==null&&l!==null){var m=s.pending;m===null?l.next=l:(l.next=m.next,m.next=l),s.pending=l}c!==0&&km(a,l,c)}}function Bl(t,n,a,s){di[ar++]=t,di[ar++]=n,di[ar++]=a,di[ar++]=s,uf|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function cf(t,n,a,s){return Bl(t,n,a,s),Fl(t)}function gs(t,n){return Bl(t,null,null,n),Fl(t)}function km(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var l=!1,c=t.return;c!==null;)c.childLanes|=a,s=c.alternate,s!==null&&(s.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&n!==null&&(l=31-Rn(a),t=c.hiddenUpdates,s=t[l],s===null?t[l]=[n]:s.push(n),n.lane=a|536870912),c):null}function Fl(t){if(50<jo)throw jo=0,Cu=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var sr={};function mx(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Xn(t,n,a,s){return new mx(t,n,a,s)}function ff(t){return t=t.prototype,!(!t||!t.isReactComponent)}function sa(t,n){var a=t.alternate;return a===null?(a=Xn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Ym(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Hl(t,n,a,s,l,c){var m=0;if(s=t,typeof s=="function")ff(s)&&(m=1);else if(typeof s=="string")m=XM(t,a,de.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case Ft:return t=Xn(31,a,n,l),t.elementType=Ft,t.lanes=c,t;case B:return vs(a.children,l,c,n);case lt:m=8,l|=24;break;case rt:return t=Xn(12,a,n,l|2),t.elementType=rt,t.lanes=c,t;case it:return t=Xn(13,a,n,l),t.elementType=it,t.lanes=c,t;case K:return t=Xn(19,a,n,l),t.elementType=K,t.lanes=c,t;case te:case w:return t=l|32,t=Xn(30,a,n,t),t.elementType=w,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case dt:m=10;break t;case vt:m=9;break t;case k:m=11;break t;case Mt:m=14;break t;case Et:m=16,s=null;break t}m=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=Xn(m,a,n,l),n.elementType=t,n.type=s,n.lanes=c,n}function vs(t,n,a,s){return t=Xn(7,t,s,n),t.lanes=a,t}function hf(t,n,a){return t=Xn(6,t,null,n),t.lanes=a,t}function qm(t){var n=Xn(18,null,null,0);return n.stateNode=t,n}function df(t,n,a){return n=Xn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var jm=new WeakMap;function pi(t,n){if(typeof t=="object"&&t!==null){var a=jm.get(t);return a!==void 0?a:(n={value:t,source:n,stack:$t(n)},jm.set(t,n),n)}return{value:t,source:n,stack:$t(n)}}var rr=[],or=0,Gl=null,Ao=0,mi=[],_i=0,Ua=null,Ii=1,Bi="";function ra(t,n){rr[or++]=Ao,rr[or++]=Gl,Gl=t,Ao=n}function Wm(t,n,a){mi[_i++]=Ii,mi[_i++]=Bi,mi[_i++]=Ua,Ua=t;var s=Ii;t=Bi;var l=32-Rn(s)-1;s&=~(1<<l),a+=1;var c=32-Rn(n)+l;if(30<c){var m=l-l%5;c=(s&(1<<m)-1).toString(32),s>>=m,l-=m,Ii=1<<32-Rn(n)+l|a<<l|s,Bi=c+t}else Ii=1<<c|a<<l|s,Bi=t}function Vl(t){t.return!==null&&(ra(t,1),Wm(t,1,0))}function pf(t){for(;t===Gl;)Gl=rr[--or],rr[or]=null,Ao=rr[--or],rr[or]=null;for(;t===Ua;)Ua=mi[--_i],mi[_i]=null,Bi=mi[--_i],mi[_i]=null,Ii=mi[--_i],mi[_i]=null}function Zm(t,n){mi[_i++]=Ii,mi[_i++]=Bi,mi[_i++]=Ua,Ii=n.id,Bi=n.overflow,Ua=t}var _n=null,Xe=null,me=!1,Na=null,gi=!1,mf=Error(r(519));function La(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ro(pi(n,t)),mf}function Km(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[Zt]=t,n[It]=s,a){case"dialog":xe("cancel",n),xe("close",n);break;case"iframe":case"object":case"embed":xe("load",n);break;case"video":case"audio":for(a=0;a<Zo.length;a++)xe(Zo[a],n);break;case"source":xe("error",n);break;case"img":case"image":case"link":xe("error",n),xe("load",n);break;case"details":xe("toggle",n);break;case"input":xe("invalid",n),lm(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":xe("invalid",n);break;case"textarea":xe("invalid",n),cm(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||gv(n.textContent,a)?(s.popover!=null&&(xe("beforetoggle",n),xe("toggle",n)),s.onScroll!=null&&xe("scroll",n),s.onScrollEnd!=null&&xe("scrollend",n),s.onClick!=null&&(n.onclick=zi),n=!0):n=!1,n||La(t,!0)}function Xl(t){for(_n=t.return;_n;)switch(_n.tag){case 5:case 31:case 13:gi=!1;return;case 27:case 3:gi=!0;return;default:_n=_n.return}}function lr(t){if(t!==_n)return!1;if(!me)return Xl(t),me=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Yh(t.type,t.memoizedProps)),a=!a),a&&Xe&&La(t),Xl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Xe=zv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Xe=zv(t)}else n===27?(n=Xe,Za(t.type)?(t=td,td=null,Xe=t):Xe=n):Xe=_n?yi(t.stateNode.nextSibling):null;return!0}function ys(){Xe=_n=null,me=!1}function _f(){var t=Na;return t!==null&&(qn===null?qn=t:qn.push.apply(qn,t),Na=null),t}function Ro(t){Na===null?Na=[t]:Na.push(t)}var gf=ie(null),Ss=null,oa=null;function Oa(t,n,a){Ct(gf,n._currentValue),n._currentValue=a}function la(t){t._currentValue=gf.current,Qt(gf)}function kl(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function vf(t,n,a,s){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var m=l.child;c=c.firstContext;t:for(;c!==null;){var T=c;c=l;for(var P=0;P<n.length;P++)if(T.context===n[P]){c.lanes|=a,T=c.alternate,T!==null&&(T.lanes|=a),kl(c.return,a,t),s||(m=null);break t}c=T.next}}else if(l.tag===18){if(m=l.return,m===null)throw Error(r(341));m.lanes|=a,c=m.alternate,c!==null&&(c.lanes|=a),kl(m,a,t),m=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,m=l.alternate,m!==null&&(m.lanes|=a),kl(l.return,a,t),m=l.child,m=m!==null?m.sibling:null):m=l.child;if(m!==null)m.return=l;else for(m=l;m!==null;){if(m===t){m=null;break}if(l=m.sibling,l!==null){l.return=m.return,m=l;break}m=m.return}l=m}}function xs(t,n,a,s){t=null;for(var l=n,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var m=l.alternate;if(m===null)throw Error(r(387));if(m=m.memoizedProps,m!==null){var T=l.type;ti(l.pendingProps.value,m.value)||(t!==null?t.push(T):t=[T])}}else if(l===A.current){if(m=l.alternate,m===null)throw Error(r(387));m.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Lr):t=[Lr])}l=l.return}return t!==null&&vf(n,t,a,s),n.flags|=262144,t!==null}function Yl(t){for(t=t.firstContext;t!==null;){if(!ti(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ms(t){Ss=t,oa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function xn(t){return Qm(Ss,t)}function ql(t,n){return Ss===null&&Ms(t),Qm(t,n)}function Qm(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},oa===null){if(t===null)throw Error(r(308));oa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else oa=oa.next=n;return a}var _x=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},gx=o.unstable_scheduleCallback,vx=o.unstable_NormalPriority,nn={$$typeof:dt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function yf(){return{controller:new _x,data:new Map,refCount:0}}function Co(t){t.refCount--,t.refCount===0&&gx(vx,function(){t.controller.abort()})}function Jm(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var wo=null;function yx(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Do=null,Sf=0,Es=0,ur=null;function Sx(t,n){if(Do===null){var a=Do=[];Sf=0,Es=zh(),ur={status:"pending",value:void 0,then:function(s){a.push(s)}}}return Sf++,n.then($m,$m),n}function $m(){if(--Sf===0&&(wo=null,Do!==null)){ur!==null&&(ur.status="fulfilled");var t=Do;Do=null,Es=0,ur=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function xx(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var l=0;l<a.length;l++)(0,a[l])(n)},function(l){for(s.status="rejected",s.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),s}var t_=yt.S;yt.S=function(t,n){if(qg=H(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Sx(t,n),wo!==null)for(var a=Rr;a!==null;)Jm(a,wo),a=a.next;if(a=t.types,a!==null){for(var s=Rr;s!==null;)Jm(s,a),s=s.next;if(Es!==0){s=wo,s===null&&(s=wo=[]);for(var l=0;l<a.length;l++){var c=a[l];s.indexOf(c)===-1&&s.push(c)}}}t_!==null&&t_(t,n)};var Ts=ie(null);function xf(){var t=Ts.current;return t!==null?t:Ve.pooledCache}function jl(t,n){n===null?Ct(Ts,Ts.current):Ct(Ts,n.pool)}function e_(){var t=xf();return t===null?null:{parent:nn._currentValue,pool:t}}var cr=Error(r(460)),Mf=Error(r(474)),Wl=Error(r(542)),Zl={then:function(){}};function n_(t){return t=t.status,t==="fulfilled"||t==="rejected"}function i_(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(zi,zi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,s_(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(zi,zi);else{if(t=Ve,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=s}},function(s){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,s_(t),t}throw As=n,cr}}function bs(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(As=a,cr):a}}var As=null;function a_(){if(As===null)throw Error(r(459));var t=As;return As=null,t}function s_(t){if(t===cr||t===Wl)throw Error(r(483))}var fr=null,Uo=0;function Kl(t){var n=Uo;return Uo+=1,fr===null&&(fr=[]),i_(fr,t,n)}function Pa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Ql(t,n){throw n.$$typeof===G?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function r_(t){function n(Y,I){if(t){var J=Y.deletions;J===null?(Y.deletions=[I],Y.flags|=16):J.push(I)}}function a(Y,I){if(!t)return null;for(;I!==null;)n(Y,I),I=I.sibling;return null}function s(Y){for(var I=new Map;Y!==null;)Y.key===null?I.set(Y.index,Y):I.set(Y.key,Y),Y=Y.sibling;return I}function l(Y,I){return Y=sa(Y,I),Y.index=0,Y.sibling=null,Y}function c(Y,I,J){return Y.index=J,t?(J=Y.alternate,J!==null?(J=J.index,J<I?(Y.flags|=2,I):J):(Y.flags|=134217730,I)):(Y.flags|=1048576,I)}function m(Y){return t&&Y.alternate===null&&(Y.flags|=134217730),Y}function T(Y,I,J,ct){return I===null||I.tag!==6?(I=hf(J,Y.mode,ct),I.return=Y,I):(I=l(I,J),I.return=Y,I)}function P(Y,I,J,ct){var Ht=J.type;return Ht===B?(Y=et(Y,I,J.props.children,ct,J.key),Pa(Y,J),Y):I!==null&&(I.elementType===Ht||typeof Ht=="object"&&Ht!==null&&Ht.$$typeof===Et&&bs(Ht)===I.type)?(I=l(I,J.props),Pa(I,J),I.return=Y,I):(I=Hl(J.type,J.key,J.props,null,Y.mode,ct),Pa(I,J),I.return=Y,I)}function q(Y,I,J,ct){return I===null||I.tag!==4||I.stateNode.containerInfo!==J.containerInfo||I.stateNode.implementation!==J.implementation?(I=df(J,Y.mode,ct),I.return=Y,I):(I=l(I,J.children||[]),I.return=Y,I)}function et(Y,I,J,ct,Ht){return I===null||I.tag!==7?(I=vs(J,Y.mode,ct,Ht),I.return=Y,I):(I=l(I,J),I.return=Y,I)}function ht(Y,I,J){if(typeof I=="string"&&I!==""||typeof I=="number"||typeof I=="bigint")return I=hf(""+I,Y.mode,J),I.return=Y,I;if(typeof I=="object"&&I!==null){switch(I.$$typeof){case U:return J=Hl(I.type,I.key,I.props,null,Y.mode,J),Pa(J,I),J.return=Y,J;case C:return I=df(I,Y.mode,J),I.return=Y,I;case Et:return I=bs(I),ht(Y,I,J)}if(gt(I)||ot(I))return I=vs(I,Y.mode,J,null),I.return=Y,I;if(typeof I.then=="function")return ht(Y,Kl(I),J);if(I.$$typeof===dt)return ht(Y,ql(Y,I),J);Ql(Y,I)}return null}function V(Y,I,J,ct){var Ht=I!==null?I.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return Ht!==null?null:T(Y,I,""+J,ct);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case U:return J.key===Ht?P(Y,I,J,ct):null;case C:return J.key===Ht?q(Y,I,J,ct):null;case Et:return J=bs(J),V(Y,I,J,ct)}if(gt(J)||ot(J))return Ht!==null?null:et(Y,I,J,ct,null);if(typeof J.then=="function")return V(Y,I,Kl(J),ct);if(J.$$typeof===dt)return V(Y,I,ql(Y,J),ct);Ql(Y,J)}return null}function tt(Y,I,J,ct,Ht){if(typeof ct=="string"&&ct!==""||typeof ct=="number"||typeof ct=="bigint")return Y=Y.get(J)||null,T(I,Y,""+ct,Ht);if(typeof ct=="object"&&ct!==null){switch(ct.$$typeof){case U:return Y=Y.get(ct.key===null?J:ct.key)||null,P(I,Y,ct,Ht);case C:return Y=Y.get(ct.key===null?J:ct.key)||null,q(I,Y,ct,Ht);case Et:return ct=bs(ct),tt(Y,I,J,ct,Ht)}if(gt(ct)||ot(ct))return Y=Y.get(J)||null,et(I,Y,ct,Ht,null);if(typeof ct.then=="function")return tt(Y,I,J,Kl(ct),Ht);if(ct.$$typeof===dt)return tt(Y,I,J,ql(I,ct),Ht);Ql(I,ct)}return null}function wt(Y,I,J,ct){for(var Ht=null,Te=null,Kt=I,ee=I=0,rn=null;Kt!==null&&ee<J.length;ee++){Kt.index>ee?(rn=Kt,Kt=null):rn=Kt.sibling;var Re=V(Y,Kt,J[ee],ct);if(Re===null){Kt===null&&(Kt=rn);break}t&&Kt&&Re.alternate===null&&n(Y,Kt),I=c(Re,I,ee),Te===null?Ht=Re:Te.sibling=Re,Te=Re,Kt=rn}if(ee===J.length)return a(Y,Kt),me&&ra(Y,ee),Ht;if(Kt===null){for(;ee<J.length;ee++)Kt=ht(Y,J[ee],ct),Kt!==null&&(I=c(Kt,I,ee),Te===null?Ht=Kt:Te.sibling=Kt,Te=Kt);return me&&ra(Y,ee),Ht}for(Kt=s(Kt);ee<J.length;ee++)rn=tt(Kt,Y,ee,J[ee],ct),rn!==null&&(t&&(Re=rn.alternate,Re!==null&&Kt.delete(Re.key===null?ee:Re.key)),I=c(rn,I,ee),Te===null?Ht=rn:Te.sibling=rn,Te=rn);return t&&Kt.forEach(function(ts){return n(Y,ts)}),me&&ra(Y,ee),Ht}function Xt(Y,I,J,ct){if(J==null)throw Error(r(151));for(var Ht=null,Te=null,Kt=I,ee=I=0,rn=null,Re=J.next();Kt!==null&&!Re.done;ee++,Re=J.next()){Kt.index>ee?(rn=Kt,Kt=null):rn=Kt.sibling;var ts=V(Y,Kt,Re.value,ct);if(ts===null){Kt===null&&(Kt=rn);break}t&&Kt&&ts.alternate===null&&n(Y,Kt),I=c(ts,I,ee),Te===null?Ht=ts:Te.sibling=ts,Te=ts,Kt=rn}if(Re.done)return a(Y,Kt),me&&ra(Y,ee),Ht;if(Kt===null){for(;!Re.done;ee++,Re=J.next())Re=ht(Y,Re.value,ct),Re!==null&&(I=c(Re,I,ee),Te===null?Ht=Re:Te.sibling=Re,Te=Re);return me&&ra(Y,ee),Ht}for(Kt=s(Kt);!Re.done;ee++,Re=J.next())Re=tt(Kt,Y,ee,Re.value,ct),Re!==null&&(t&&(rn=Re.alternate,rn!==null&&Kt.delete(rn.key===null?ee:rn.key)),I=c(Re,I,ee),Te===null?Ht=Re:Te.sibling=Re,Te=Re);return t&&Kt.forEach(function(eE){return n(Y,eE)}),me&&ra(Y,ee),Ht}function ue(Y,I,J,ct){if(typeof J=="object"&&J!==null&&J.type===B&&J.key===null&&J.props.ref===void 0&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case U:t:{for(var Ht=J.key;I!==null;){if(I.key===Ht){if(Ht=J.type,Ht===B){if(I.tag===7){a(Y,I.sibling),ct=l(I,J.props.children),Pa(ct,J),ct.return=Y,Y=ct;break t}}else if(I.elementType===Ht||typeof Ht=="object"&&Ht!==null&&Ht.$$typeof===Et&&bs(Ht)===I.type){a(Y,I.sibling),ct=l(I,J.props),Pa(ct,J),ct.return=Y,Y=ct;break t}a(Y,I);break}else n(Y,I);I=I.sibling}J.type===B?(ct=vs(J.props.children,Y.mode,ct,J.key),Pa(ct,J),ct.return=Y,Y=ct):(ct=Hl(J.type,J.key,J.props,null,Y.mode,ct),Pa(ct,J),ct.return=Y,Y=ct)}return m(Y);case C:t:{for(Ht=J.key;I!==null;){if(I.key===Ht)if(I.tag===4&&I.stateNode.containerInfo===J.containerInfo&&I.stateNode.implementation===J.implementation){a(Y,I.sibling),ct=l(I,J.children||[]),ct.return=Y,Y=ct;break t}else{a(Y,I);break}else n(Y,I);I=I.sibling}ct=df(J,Y.mode,ct),ct.return=Y,Y=ct}return m(Y);case Et:return J=bs(J),ue(Y,I,J,ct)}if(gt(J))return wt(Y,I,J,ct);if(ot(J)){if(Ht=ot(J),typeof Ht!="function")throw Error(r(150));return J=Ht.call(J),Xt(Y,I,J,ct)}if(typeof J.then=="function")return ue(Y,I,Kl(J),ct);if(J.$$typeof===dt)return ue(Y,I,ql(Y,J),ct);Ql(Y,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,I!==null&&I.tag===6?(a(Y,I.sibling),ct=l(I,J),ct.return=Y,Y=ct):(a(Y,I),ct=hf(J,Y.mode,ct),ct.return=Y,Y=ct),m(Y)):a(Y,I)}return function(Y,I,J,ct){try{Uo=0;var Ht=ue(Y,I,J,ct);return fr=null,Ht}catch(Kt){if(Kt===cr||Kt===Wl)throw Kt;var Te=Xn(29,Kt,null,Y.mode);return Te.lanes=ct,Te.return=Y,Te}finally{}}}var Rs=r_(!0),o_=r_(!1),za=!1;function Ef(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Tf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ia(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ba(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Ue&2)!==0){var l=s.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),s.pending=n,n=Fl(t),km(t,null,a),n}return Bl(t,s,n,a),Fl(t)}function No(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,st(t,a)}}function bf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var l=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var m={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?l=c=m:c=c.next=m,a=a.next}while(a!==null);c===null?l=c=n:c=c.next=n}else l=c=n;a={baseState:s.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Af=!1;function Lo(){if(Af){var t=ur;if(t!==null)throw t}}function Oo(t,n,a,s){Af=!1;var l=t.updateQueue;za=!1;var c=l.firstBaseUpdate,m=l.lastBaseUpdate,T=l.shared.pending;if(T!==null){l.shared.pending=null;var P=T,q=P.next;P.next=null,m===null?c=q:m.next=q,m=P;var et=t.alternate;et!==null&&(et=et.updateQueue,T=et.lastBaseUpdate,T!==m&&(T===null?et.firstBaseUpdate=q:T.next=q,et.lastBaseUpdate=P))}if(c!==null){var ht=l.baseState;m=0,et=q=P=null,T=c;do{var V=T.lane&-536870913,tt=V!==T.lane;if(tt?(Ee&V)===V:(s&V)===V){V!==0&&V===Es&&(Af=!0),et!==null&&(et=et.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});t:{var wt=t,Xt=T;V=n;var ue=a;switch(Xt.tag){case 1:if(wt=Xt.payload,typeof wt=="function"){ht=wt.call(ue,ht,V);break t}ht=wt;break t;case 3:wt.flags=wt.flags&-65537|128;case 0:if(wt=Xt.payload,V=typeof wt=="function"?wt.call(ue,ht,V):wt,V==null)break t;ht=z({},ht,V);break t;case 2:za=!0}}V=T.callback,V!==null&&(t.flags|=64,tt&&(t.flags|=8192),tt=l.callbacks,tt===null?l.callbacks=[V]:tt.push(V))}else tt={lane:V,tag:T.tag,payload:T.payload,callback:T.callback,next:null},et===null?(q=et=tt,P=ht):et=et.next=tt,m|=V;if(T=T.next,T===null){if(T=l.shared.pending,T===null)break;tt=T,T=tt.next,tt.next=null,l.lastBaseUpdate=tt,l.shared.pending=null}}while(!0);et===null&&(P=ht),l.baseState=P,l.firstBaseUpdate=q,l.lastBaseUpdate=et,c===null&&(l.shared.lanes=0),Ya|=m,t.lanes=m,t.memoizedState=ht}}function l_(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function u_(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)l_(a[t],n)}var Fa=ie(null),Jl=ie(0);function c_(t,n){t=da,Ct(Jl,t),Ct(Fa,n),da=t|n.baseLanes}function Rf(){Ct(Jl,da),Ct(Fa,Fa.current)}function Cf(){da=Jl.current,Qt(Fa),Qt(Jl)}var Mn=ie(null),Dn=null;function Ha(t){var n=t.alternate;Ct(En,En.current&1),Ct(Mn,t),Dn===null&&(n===null||Fa.current!==null||n.memoizedState!==null)&&(Dn=t)}function wf(t){Ct(En,En.current),Ct(Mn,t),Dn===null&&(Dn=t)}function f_(t){t.tag===22?(Ct(En,En.current),Ct(Mn,t),Dn===null&&(Dn=t)):Ga()}function Ga(){Ct(En,En.current),Ct(Mn,Mn.current)}function ei(t){Qt(Mn),Dn===t&&(Dn=null),Qt(En)}var En=ie(0);function Po(t,n){Ct(Mn,Mn.current),Ct(En,n)}function Df(t){Qt(En),Qt(Mn),Dn===t&&(Dn=null)}function $l(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Jh(a)||$h(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ua=0,le=null,Be=null,an=null,tu=!1,hr=!1,Cs=!1,eu=0,zo=0,dr=null,Mx=0;function Qe(){throw Error(r(321))}function Uf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ti(t[a],n[a]))return!1;return!0}function Nf(t,n,a,s,l,c){return ua=c,le=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,yt.H=t===null||t.memoizedState===null?W_:Z_,Cs=!1,c=a(s,l),Cs=!1,hr&&(c=d_(n,a,s,l)),h_(t),c}function h_(t){yt.H=lu;var n=Be!==null&&Be.next!==null;if(ua=0,an=Be=le=null,tu=!1,zo=0,dr=null,n)throw Error(r(300));t===null||sn||(t=t.dependencies,t!==null&&Yl(t)&&(sn=!0))}function d_(t,n,a,s){le=t;var l=0;do{if(hr&&(dr=null),zo=0,hr=!1,25<=l)throw Error(r(301));if(l+=1,an=Be=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}yt.H=Dx,c=n(a,s)}while(hr);return c}function Ex(){var t=yt.H,n=t.useState()[0];return n=typeof n.then=="function"?Io(n):n,t=t.useState()[0],(Be!==null?Be.memoizedState:null)!==t&&(le.flags|=1024),n}function Lf(){var t=eu!==0;return eu=0,t}function Of(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Pf(t){if(tu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}tu=!1}ua=0,an=Be=le=null,hr=!1,zo=eu=0,dr=null}function zn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return an===null?le.memoizedState=an=t:an=an.next=t,an}function en(){if(Be===null){var t=le.alternate;t=t!==null?t.memoizedState:null}else t=Be.next;var n=an===null?le.memoizedState:an.next;if(n!==null)an=n,Be=t;else{if(t===null)throw le.alternate===null?Error(r(467)):Error(r(310));Be=t,t={memoizedState:Be.memoizedState,baseState:Be.baseState,baseQueue:Be.baseQueue,queue:Be.queue,next:null},an===null?le.memoizedState=an=t:an=an.next=t}return an}function nu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Io(t){var n=zo;return zo+=1,dr===null&&(dr=[]),t=i_(dr,t,n),n=le,(an===null?n.memoizedState:an.next)===null&&(n=n.alternate,yt.H=n===null||n.memoizedState===null?W_:Z_),t}function iu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Io(t);if(t.$$typeof===X)return;if(t.$$typeof===dt)return xn(t)}throw Error(r(438,String(t)))}function zf(t){var n=null,a=le.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=le.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=nu(),le.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=_e;return n.index++,a}function ca(t,n){return typeof n=="function"?n(t):n}function au(t){var n=en();return If(n,Be,t)}function If(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var l=t.baseQueue,c=s.pending;if(c!==null){if(l!==null){var m=l.next;l.next=c.next,c.next=m}n.baseQueue=l=c,s.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{n=l.next;var T=m=null,P=null,q=n,et=!1;do{var ht=q.lane&-536870913;if(ht!==q.lane?(Ee&ht)===ht:(ua&ht)===ht){var V=q.revertLane;if(V===0)P!==null&&(P=P.next={lane:0,revertLane:0,gesture:null,action:q.action,hasEagerState:q.hasEagerState,eagerState:q.eagerState,next:null}),ht===Es&&(et=!0);else if((ua&V)===V){q=q.next,V===Es&&(et=!0);continue}else ht={lane:0,revertLane:q.revertLane,gesture:null,action:q.action,hasEagerState:q.hasEagerState,eagerState:q.eagerState,next:null},P===null?(T=P=ht,m=c):P=P.next=ht,le.lanes|=V,Ya|=V;ht=q.action,Cs&&a(c,ht),c=q.hasEagerState?q.eagerState:a(c,ht)}else V={lane:ht,revertLane:q.revertLane,gesture:q.gesture,action:q.action,hasEagerState:q.hasEagerState,eagerState:q.eagerState,next:null},P===null?(T=P=V,m=c):P=P.next=V,le.lanes|=ht,Ya|=ht;q=q.next}while(q!==null&&q!==n);if(P===null?m=c:P.next=T,!ti(c,t.memoizedState)&&(sn=!0,et&&(a=ur,a!==null)))throw a;t.memoizedState=c,t.baseState=m,t.baseQueue=P,s.lastRenderedState=c}return l===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function Bf(t){var n=en(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,l=a.pending,c=n.memoizedState;if(l!==null){a.pending=null;var m=l=l.next;do c=t(c,m.action),m=m.next;while(m!==l);ti(c,n.memoizedState)||(sn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,s]}function p_(t,n,a){var s=le,l=en(),c=me;if(c){if(a===void 0)throw Error(r(407));a=a()}else a=n();var m=!ti((Be||l).memoizedState,a);if(m&&(l.memoizedState=a,sn=!0),l=l.queue,Gf(g_.bind(null,s,l,t),[t]),t=l.getSnapshot!==n||m||an!==null&&(an.memoizedState.tag&1)!==0,pr(t?9:8,{destroy:void 0},__.bind(null,s,l,a,n),null),t){if(s.flags|=2048,Ve===null)throw Error(r(349));c||(ua&127)!==0||m_(s,n,a)}return a}function m_(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=le.updateQueue,n===null?(n=nu(),le.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function __(t,n,a,s){n.value=a,n.getSnapshot=s,v_(n)&&y_(t)}function g_(t,n,a){return a(function(){v_(n)&&y_(t)})}function v_(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ti(t,a)}catch{return!0}}function y_(t){var n=gs(t,2);n!==null&&jn(n,t,2)}function Ff(t){var n=zn();if(typeof t=="function"){var a=t;if(t=a(),Cs){mn(!0);try{a()}finally{mn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:t},n}function S_(t,n,a,s){return t.baseState=a,If(t,Be,typeof s=="function"?s:ca)}function Tx(t,n,a,s,l){if(ou(t))throw Error(r(485));if(t=n.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(m){c.listeners.push(m)}};yt.T!==null?a(!0):c.isTransition=!1,s(c),a=n.pending,a===null?(c.next=n.pending=c,x_(n,c)):(c.next=a.next,n.pending=a.next=c)}}function x_(t,n){var a=n.action,s=n.payload,l=t.state;if(n.isTransition){var c=yt.T,m={};m.types=c!==null?c.types:null,yt.T=m;try{var T=a(l,s),P=yt.S;P!==null&&P(m,T),M_(t,n,T)}catch(q){Hf(t,n,q)}finally{c!==null&&m.types!==null&&(c.types=m.types),yt.T=c}}else try{c=a(l,s),M_(t,n,c)}catch(q){Hf(t,n,q)}}function M_(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){E_(t,n,s)},function(s){return Hf(t,n,s)}):E_(t,n,a)}function E_(t,n,a){n.status="fulfilled",n.value=a,T_(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,x_(t,a)))}function Hf(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,T_(n),n=n.next;while(n!==s)}t.action=null}function T_(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function b_(t,n){return n}function A_(t,n){if(me){var a=Ve.formState;if(a!==null){t:{var s=le;if(me){if(Xe){e:{for(var l=Xe,c=gi;l.nodeType!==8;){if(!c){l=null;break e}if(l=yi(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){Xe=yi(l.nextSibling),s=l.data==="F!";break t}}La(s)}s=!1}s&&(n=a[0])}}return a=zn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:b_,lastRenderedState:n},a.queue=s,a=Y_.bind(null,le,s),s.dispatch=a,s=Ff(!1),c=qf.bind(null,le,!1,s.queue),s=zn(),l={state:n,dispatch:null,action:t,pending:null},s.queue=l,a=Tx.bind(null,le,l,c,a),l.dispatch=a,s.memoizedState=t,[n,a,!1]}function R_(t){var n=en();return C_(n,Be,t)}function C_(t,n,a){if(n=If(t,n,b_)[0],t=au(ca)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Io(n)}catch(m){throw m===cr?Wl:m}else s=n;n=en();var l=n.queue,c=l.dispatch;return a!==n.memoizedState&&(le.flags|=2048,pr(9,{destroy:void 0},bx.bind(null,l,a),null)),[s,c,t]}function bx(t,n){t.action=n}function w_(t){var n=en(),a=Be;if(a!==null)return C_(n,a,t);en(),n=n.memoizedState,a=en();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function pr(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=le.updateQueue,n===null&&(n=nu(),le.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function D_(){return en().memoizedState}function su(t,n,a,s){var l=zn();le.flags|=t,l.memoizedState=pr(1|n,{destroy:void 0},a,s===void 0?null:s)}function ru(t,n,a,s){var l=en();s=s===void 0?null:s;var c=l.memoizedState.inst;Be!==null&&s!==null&&Uf(s,Be.memoizedState.deps)?l.memoizedState=pr(n,c,a,s):(le.flags|=t,l.memoizedState=pr(1|n,c,a,s))}function U_(t,n){su(8390656,8,t,n)}function Gf(t,n){ru(2048,8,t,n)}function Ax(t){le.flags|=4;var n=le.updateQueue;if(n===null)n=nu(),le.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function N_(t){var n=en().memoizedState;return Ax({ref:n,nextImpl:t}),function(){if((Ue&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function L_(t,n){return ru(4,2,t,n)}function O_(t,n){return ru(4,4,t,n)}function P_(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function z_(t,n,a){a=a!=null?a.concat([t]):null,ru(4,4,P_.bind(null,n,t),a)}function Vf(){}function I_(t,n){var a=en();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&Uf(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function B_(t,n){var a=en();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&Uf(n,s[1]))return s[0];if(s=t(),Cs){mn(!0);try{t()}finally{mn(!1)}}return a.memoizedState=[s,n],s}function Xf(t,n,a){return a===void 0||(ua&1073741824)!==0&&(Ee&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Wg(),le.lanes|=t,Ya|=t,a)}function F_(t,n,a,s){return ti(a,n)?a:Fa.current!==null?(t=Xf(t,a,s),ti(t,n)||(sn=!0),t):(ua&106)===0||(ua&1073741824)!==0&&(Ee&261930)===0?(sn=!0,t.memoizedState=a):(t=Wg(),le.lanes|=t,Ya|=t,n)}function H_(t,n,a,s,l){var c=Tt.p;Tt.p=c!==0&&8>c?c:8;var m=yt.T,T={};T.types=m!==null?m.types:null,yt.T=T,qf(t,!1,n,a);try{var P=l(),q=yt.S;if(q!==null&&q(T,P),P!==null&&typeof P=="object"&&typeof P.then=="function"){var et=xx(P,s);Bo(t,n,et,si(t))}else Bo(t,n,s,si(t))}catch(ht){Bo(t,n,{then:function(){},status:"rejected",reason:ht},si())}finally{Tt.p=c,m!==null&&T.types!==null&&(m.types=T.types),yt.T=m}}function Rx(){}function kf(t,n,a,s){if(t.tag!==5)throw Error(r(476));var l=G_(t).queue;H_(t,l,n,ge,a===null?Rx:function(){return V_(t),a(s)})}function G_(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:ge,baseState:ge,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:ge},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ca,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function V_(t){var n=G_(t);n.next===null&&(n=t.alternate.memoizedState),Bo(t,n.next.queue,{},si())}function Yf(){return xn(Lr)}function X_(){return en().memoizedState}function k_(){return en().memoizedState}function Cx(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=si();t=Ia(a);var s=Ba(n,t,a);s!==null&&(jn(s,n,a),No(s,n,a)),n={cache:yf()},t.payload=n;return}n=n.return}}function wx(t,n,a){var s=si();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},ou(t)?q_(n,a):(a=cf(t,n,a,s),a!==null&&(jn(a,t,s),j_(a,n,s)))}function Y_(t,n,a){var s=si();Bo(t,n,a,s)}function Bo(t,n,a,s){var l={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(ou(t))q_(n,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var m=n.lastRenderedState,T=c(m,a);if(l.hasEagerState=!0,l.eagerState=T,ti(T,m))return Bl(t,n,l,0),Ve===null&&Il(),!1}catch{}finally{}if(a=cf(t,n,l,s),a!==null)return jn(a,t,s),j_(a,n,s),!0}return!1}function qf(t,n,a,s){if(s={lane:2,revertLane:zh(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},ou(t)){if(n)throw Error(r(479))}else n=cf(t,a,s,2),n!==null&&jn(n,t,2)}function ou(t){var n=t.alternate;return t===le||n!==null&&n===le}function q_(t,n){hr=tu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function j_(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,st(t,a)}}var lu={readContext:xn,use:iu,useCallback:Qe,useContext:Qe,useEffect:Qe,useImperativeHandle:Qe,useLayoutEffect:Qe,useInsertionEffect:Qe,useMemo:Qe,useReducer:Qe,useRef:Qe,useState:Qe,useDebugValue:Qe,useDeferredValue:Qe,useTransition:Qe,useSyncExternalStore:Qe,useId:Qe,useHostTransitionStatus:Qe,useFormState:Qe,useActionState:Qe,useOptimistic:Qe,useMemoCache:Qe,useCacheRefresh:Qe,useEffectEvent:Qe},W_={readContext:xn,use:iu,useCallback:function(t,n){return zn().memoizedState=[t,n===void 0?null:n],t},useContext:xn,useEffect:U_,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,su(4194308,4,P_.bind(null,n,t),a)},useLayoutEffect:function(t,n){return su(4194308,4,t,n)},useInsertionEffect:function(t,n){su(4,2,t,n)},useMemo:function(t,n){var a=zn();n=n===void 0?null:n;var s=t();if(Cs){mn(!0);try{t()}finally{mn(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=zn();if(a!==void 0){var l=a(n);if(Cs){mn(!0);try{a(n)}finally{mn(!1)}}}else l=n;return s.memoizedState=s.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},s.queue=t,t=t.dispatch=wx.bind(null,le,t),[s.memoizedState,t]},useRef:function(t){var n=zn();return t={current:t},n.memoizedState=t},useState:function(t){t=Ff(t);var n=t.queue,a=Y_.bind(null,le,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Vf,useDeferredValue:function(t,n){var a=zn();return Xf(a,t,n)},useTransition:function(){var t=Ff(!1);return t=H_.bind(null,le,t.queue,!0,!1),zn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=le,l=zn();if(me){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Ve===null)throw Error(r(349));(Ee&127)!==0||m_(s,n,a)}l.memoizedState=a;var c={value:a,getSnapshot:n};return l.queue=c,U_(g_.bind(null,s,c,t),[t]),s.flags|=2048,pr(9,{destroy:void 0},__.bind(null,s,c,a,n),null),a},useId:function(){var t=zn(),n=Ve.identifierPrefix;if(me){var a=Bi,s=Ii;a=(s&~(1<<32-Rn(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=eu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=Mx++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Yf,useFormState:A_,useActionState:A_,useOptimistic:function(t){var n=zn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=qf.bind(null,le,!0,a),a.dispatch=n,[t,n]},useMemoCache:zf,useCacheRefresh:function(){return zn().memoizedState=Cx.bind(null,le)},useEffectEvent:function(t){var n=zn(),a={impl:t};return n.memoizedState=a,function(){if((Ue&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},Z_={readContext:xn,use:iu,useCallback:I_,useContext:xn,useEffect:Gf,useImperativeHandle:z_,useInsertionEffect:L_,useLayoutEffect:O_,useMemo:B_,useReducer:au,useRef:D_,useState:function(){return au(ca)},useDebugValue:Vf,useDeferredValue:function(t,n){var a=en();return F_(a,Be.memoizedState,t,n)},useTransition:function(){var t=au(ca)[0],n=en().memoizedState;return[typeof t=="boolean"?t:Io(t),n]},useSyncExternalStore:p_,useId:X_,useHostTransitionStatus:Yf,useFormState:R_,useActionState:R_,useOptimistic:function(t,n){var a=en();return S_(a,Be,t,n)},useMemoCache:zf,useCacheRefresh:k_,useEffectEvent:N_},Dx={readContext:xn,use:iu,useCallback:I_,useContext:xn,useEffect:Gf,useImperativeHandle:z_,useInsertionEffect:L_,useLayoutEffect:O_,useMemo:B_,useReducer:Bf,useRef:D_,useState:function(){return Bf(ca)},useDebugValue:Vf,useDeferredValue:function(t,n){var a=en();return Be===null?Xf(a,t,n):F_(a,Be.memoizedState,t,n)},useTransition:function(){var t=Bf(ca)[0],n=en().memoizedState;return[typeof t=="boolean"?t:Io(t),n]},useSyncExternalStore:p_,useId:X_,useHostTransitionStatus:Yf,useFormState:w_,useActionState:w_,useOptimistic:function(t,n){var a=en();return Be!==null?S_(a,Be,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:zf,useCacheRefresh:k_,useEffectEvent:N_};function jf(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:z({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Wf={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=si(),l=Ia(s);l.payload=n,a!=null&&(l.callback=a),n=Ba(t,l,s),n!==null&&(jn(n,t,s),No(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=si(),l=Ia(s);l.tag=1,l.payload=n,a!=null&&(l.callback=a),n=Ba(t,l,s),n!==null&&(jn(n,t,s),No(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=si(),s=Ia(a);s.tag=2,n!=null&&(s.callback=n),n=Ba(t,s,a),n!==null&&(jn(n,t,a),No(n,t,a))}};function K_(t,n,a,s,l,c,m){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,c,m):n.prototype&&n.prototype.isPureReactComponent?!To(a,s)||!To(l,c):!0}function Q_(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&Wf.enqueueReplaceState(n,n.state,null)}function ws(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=z({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function J_(t){zl(t)}function $_(t){console.error(t)}function tg(t){zl(t)}function uu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function eg(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Zf(t,n,a){return a=Ia(a),a.tag=3,a.payload={element:null},a.callback=function(){uu(t,n)},a}function ng(t){return t=Ia(t),t.tag=3,t}function ig(t,n,a,s){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var c=s.value;t.payload=function(){return l(c)},t.callback=function(){eg(n,a,s)}}var m=a.stateNode;m!==null&&typeof m.componentDidCatch=="function"&&(t.callback=function(){eg(n,a,s),typeof l!="function"&&(qa===null?qa=new Set([this]):qa.add(this));var T=s.stack;this.componentDidCatch(s.value,{componentStack:T!==null?T:""})})}function Ux(t,n,a,s,l){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&xs(n,a,l,!0),a=Mn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Dn===null?Du():a.alternate===null&&Je===0&&(Je=3),a.flags&=-257,a.flags|=65536,a.lanes=l,s===Zl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Lh(t,s,l)),!1;case 22:return a.flags|=65536,s===Zl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Lh(t,s,l)),!1}throw Error(r(435,a.tag))}return Lh(t,s,l),Du(),!1}if(me)return n=Mn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,s!==mf&&(t=Error(r(422),{cause:s}),Ro(pi(t,a)))):(s!==mf&&(n=Error(r(423),{cause:s}),Ro(pi(n,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,s=pi(s,a),l=Zf(t.stateNode,s,l),bf(t,l),Je!==4&&(Je=2)),!1;var c=Error(r(520),{cause:s});if(c=pi(c,a),qo===null?qo=[c]:qo.push(c),Je!==4&&(Je=2),n===null)return!0;s=pi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=Zf(a.stateNode,s,t),bf(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(qa===null||!qa.has(c))))return a.flags|=65536,l&=-l,a.lanes|=l,l=ng(l),ig(l,t,a,s),bf(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Kf=Error(r(461)),sn=!1;function cn(t,n,a,s){n.child=t===null?o_(n,null,a,s):Rs(n,t.child,a,s)}function ag(t,n,a,s,l){a=a.render;var c=n.ref;if("ref"in s){var m={};for(var T in s)T!=="ref"&&(m[T]=s[T])}else m=s;return Ms(n),s=Nf(t,n,a,m,c,l),T=Lf(),t!==null&&!sn?(Of(t,n,l),fa(t,n,l)):(me&&T&&Vl(n),n.flags|=1,cn(t,n,s,l),n.child)}function sg(t,n,a,s,l){if(t===null){var c=a.type;return typeof c=="function"&&!ff(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,rg(t,n,c,s,l)):(t=Hl(a.type,null,s,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!ah(t,l)){var m=c.memoizedProps;if(a=a.compare,a=a!==null?a:To,a(m,s)&&t.ref===n.ref)return fa(t,n,l)}return n.flags|=1,t=sa(c,s),t.ref=n.ref,t.return=n,n.child=t}function rg(t,n,a,s,l){if(t!==null){var c=t.memoizedProps;if(To(c,s)&&t.ref===n.ref)if(sn=!1,n.pendingProps=s=c,ah(t,l))(t.flags&131072)!==0&&(sn=!0);else return n.lanes=t.lanes,fa(t,n,l)}return Qf(t,n,a,s,l)}function og(t,n,a,s){var l=s.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(s=n.child=t.child,l=0;s!==null;)l=l|s.lanes|s.childLanes,s=s.sibling;s=l&~c}else s=0,n.child=null;return lg(t,n,c,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&jl(n,c!==null?c.cachePool:null),c!==null?c_(n,c):Rf(),f_(n);else return s=n.lanes=536870912,lg(t,n,c!==null?c.baseLanes|a:a,a,s)}else c!==null?(jl(n,c.cachePool),c_(n,c),Ga(),n.memoizedState=null):(t!==null&&jl(n,null),Rf(),Ga());return cn(t,n,l,a),n.child}function Fo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function lg(t,n,a,s,l){var c=xf();return c=c===null?null:{parent:nn._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&jl(n,null),Rf(),f_(n),t!==null&&xs(t,n,s,!0),n.childLanes=l,null}function cu(t,n){return n=fu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function ug(t,n,a){return Rs(n,t.child,null,a),t=cu(n,n.pendingProps),t.flags|=2,ei(n),n.memoizedState=null,t}function Nx(t,n,a){var s=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(me){if(s.mode==="hidden")return t=cu(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Fo(null,t);if(wf(n),(t=Xe)?(t=Pv(t,gi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ua!==null?{id:Ii,overflow:Bi}:null,retryLane:536870912,hydrationErrors:null},a=qm(t),a.return=n,n.child=a,_n=n,Xe=null)):t=null,t===null)throw La(n);return n.lanes=536870912,null}return cu(n,s)}var c=t.memoizedState;if(c!==null){var m=c.dehydrated;if(wf(n),l)if(n.flags&256)n.flags&=-257,n=ug(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(sn||xs(t,n,a,!1),l=(a&t.childLanes)!==0,sn||l){if(Fa.current===null){if(s=Ve,s!==null&&(m=Z(s,a),m!==0&&m!==c.retryLane))throw c.retryLane=m,gs(t,m),jn(s,t,m),Kf;Du()}n=ug(t,n,a)}else t=c.treeContext,Xe=yi(m.nextSibling),_n=n,me=!0,Na=null,gi=!1,t!==null&&Zm(n,t),n=cu(n,s),n.flags|=134221824;return n}return t=sa(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function mr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Qf(t,n,a,s,l){return Ms(n),a=Nf(t,n,a,s,void 0,l),s=Lf(),t!==null&&!sn?(Of(t,n,l),fa(t,n,l)):(me&&s&&Vl(n),n.flags|=1,cn(t,n,a,l),n.child)}function cg(t,n,a,s,l,c){return Ms(n),n.updateQueue=null,a=d_(n,s,a,l),h_(t),s=Lf(),t!==null&&!sn?(Of(t,n,c),fa(t,n,c)):(me&&s&&Vl(n),n.flags|=1,cn(t,n,a,c),n.child)}function fg(t,n,a,s,l){if(Ms(n),n.stateNode===null){var c=sr,m=a.contextType;typeof m=="object"&&m!==null&&(c=xn(m)),c=new a(s,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Wf,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=s,c.state=n.memoizedState,c.refs={},Ef(n),m=a.contextType,c.context=typeof m=="object"&&m!==null?xn(m):sr,c.state=n.memoizedState,m=a.getDerivedStateFromProps,typeof m=="function"&&(jf(n,a,m,s),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(m=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),m!==c.state&&Wf.enqueueReplaceState(c,c.state,null),Oo(n,s,c,l),Lo(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){c=n.stateNode;var T=n.memoizedProps,P=ws(a,T);c.props=P;var q=c.context,et=a.contextType;m=sr,typeof et=="object"&&et!==null&&(m=xn(et));var ht=a.getDerivedStateFromProps;et=typeof ht=="function"||typeof c.getSnapshotBeforeUpdate=="function",T=n.pendingProps!==T,et||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(T||q!==m)&&Q_(n,c,s,m),za=!1;var V=n.memoizedState;c.state=V,Oo(n,s,c,l),Lo(),q=n.memoizedState,T||V!==q||za?(typeof ht=="function"&&(jf(n,a,ht,s),q=n.memoizedState),(P=za||K_(n,a,P,s,V,q,m))?(et||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=q),c.props=s,c.state=q,c.context=m,s=P):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{c=n.stateNode,Tf(t,n),m=n.memoizedProps,et=ws(a,m),c.props=et,ht=n.pendingProps,V=c.context,q=a.contextType,P=sr,typeof q=="object"&&q!==null&&(P=xn(q)),T=a.getDerivedStateFromProps,(q=typeof T=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(m!==ht||V!==P)&&Q_(n,c,s,P),za=!1,V=n.memoizedState,c.state=V,Oo(n,s,c,l),Lo();var tt=n.memoizedState;m!==ht||V!==tt||za||t!==null&&t.dependencies!==null&&Yl(t.dependencies)?(typeof T=="function"&&(jf(n,a,T,s),tt=n.memoizedState),(et=za||K_(n,a,et,s,V,tt,P)||t!==null&&t.dependencies!==null&&Yl(t.dependencies))?(q||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(s,tt,P),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(s,tt,P)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||m===t.memoizedProps&&V===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&V===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=tt),c.props=s,c.state=tt,c.context=P,s=et):(typeof c.componentDidUpdate!="function"||m===t.memoizedProps&&V===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&V===t.memoizedState||(n.flags|=1024),s=!1)}return c=s,mr(t,n),s=(n.flags&128)!==0,c||s?(c=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&s?(n.child=Rs(n,t.child,null,l),n.child=Rs(n,null,a,l)):cn(t,n,a,l),n.memoizedState=c.state,t=n.child):t=fa(t,n,l),t}function hg(t,n,a,s){return ys(),n.flags|=256,cn(t,n,a,s),n.child}var Jf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function $f(t){return{baseLanes:t,cachePool:e_()}}function th(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ai),t}function dg(t,n,a){var s=n.pendingProps,l=!1,c=(n.flags&128)!==0,m;if((m=c)||(m=t!==null&&t.memoizedState===null?!1:(En.current&2)!==0),m&&(l=!0,n.flags&=-129),m=(n.flags&32)!==0,n.flags&=-33,t===null){if(me){if(l?Ha(n):Ga(),(t=Xe)?(t=Pv(t,gi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ua!==null?{id:Ii,overflow:Bi}:null,retryLane:536870912,hydrationErrors:null},a=qm(t),a.return=n,n.child=a,_n=n,Xe=null)):t=null,t===null)throw La(n);return $h(t)?n.lanes=32:n.lanes=536870912,null}return c=s.children,s=s.fallback,l?(Ga(),l=n.mode,c=fu({mode:"hidden",children:c},l),s=vs(s,l,a,null),c.return=n,s.return=n,c.sibling=s,n.child=c,s=n.child,s.memoizedState=$f(a),s.childLanes=th(t,m,a),n.memoizedState=Jf,Fo(null,s)):(Ha(n),eh(n,c))}var T=t.memoizedState;if(T!==null){var P=T.dehydrated;if(P!==null)return Lx(t,n,c,m,s,P,T,a)}return l?(Ga(),l=s.fallback,c=n.mode,T=t.child,P=T.sibling,s=sa(T,{mode:"hidden",children:s.children}),s.subtreeFlags=T.subtreeFlags&1206910976,P!==null?l=sa(P,l):(l=vs(l,c,a,null),l.flags|=2),l.return=n,s.return=n,s.sibling=l,n.child=s,Fo(null,s),s=n.child,l=t.child.memoizedState,l===null?l=$f(a):(c=l.cachePool,c!==null?(T=nn._currentValue,c=c.parent!==T?{parent:T,pool:T}:c):c=e_(),l={baseLanes:l.baseLanes|a,cachePool:c}),s.memoizedState=l,s.childLanes=th(t,m,a),n.memoizedState=Jf,Fo(t.child,s)):(Ha(n),a=t.child,t=a.sibling,a=sa(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(m=n.deletions,m===null?(n.deletions=[t],n.flags|=16):m.push(t)),n.child=a,n.memoizedState=null,a)}function eh(t,n){return n=fu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function fu(t,n){return t=Xn(22,t,null,n),t.lanes=0,t}function hu(t,n,a){return Rs(n,t.child,null,a),t=eh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Lx(t,n,a,s,l,c,m,T){if(a)return n.flags&256?(Ha(n),n.flags&=-257,hu(t,n,T)):n.memoizedState!==null?(Ga(),n.child=t.child,n.flags|=128,null):(Ga(),c=l.fallback,m=n.mode,l=fu({mode:"visible",children:l.children},m),c=vs(c,m,T,null),c.flags|=2,l.return=n,c.return=n,l.sibling=c,n.child=l,Rs(n,t.child,null,T),l=n.child,l.memoizedState=$f(T),l.childLanes=th(t,s,T),n.memoizedState=Jf,Fo(null,l));if(Ha(n),$h(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var P=s.dgst;return s=P,s!==""&&(l=Error(r(419)),l.stack="",l.digest=s,Ro({value:l,source:null,stack:null})),hu(t,n,T)}if(sn||xs(t,n,T,!1),s=(T&t.childLanes)!==0,sn||s){if(Fa.current!==null)return hu(t,n,T);if(s=Ve,s!==null&&(l=Z(s,T),l!==0&&l!==m.retryLane))throw m.retryLane=l,gs(t,l),jn(s,t,l),Kf;return Jh(c)||Du(),hu(t,n,T)}return Jh(c)?(n.flags|=192,n.child=t.child,null):(t=m.treeContext,Xe=yi(c.nextSibling),_n=n,me=!0,Na=null,gi=!1,t!==null&&Zm(n,t),n=eh(n,l.children),n.flags|=134221824,n)}function pg(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),kl(t.return,n,a)}function mg(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&$l(a)===null&&(n=t),t=t.sibling}return n}function du(t,n,a,s,l,c){var m=t.memoizedState;m===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:l,treeForkCount:c}:(m.isBackwards=n,m.rendering=null,m.renderingStartTime=0,m.last=s,m.tail=a,m.tailMode=l,m.treeForkCount=c)}function nh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function ih(t,n,a){var s=n.pendingProps,l=s.revealOrder,c=s.tail;s=s.children;var m=En.current;if(n.flags&128)return Po(n,m),null;var T=(m&2)!==0;if(T?(m=m&1|2,n.flags|=128):m&=1,Po(n,m),l==="backwards"&&t!==null?(nh(t),cn(t,n,s,a),nh(t)):cn(t,n,s,a),s=me?Ao:0,!T&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&pg(t,a,n);else if(t.tag===19)pg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":a=mg(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null,nh(n)),du(n,!0,l,null,c,s);break;case"unstable_legacy-backwards":for(a=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&$l(t)===null){n.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}du(n,!0,a,null,c,s);break;case"together":du(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=mg(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null),du(n,!1,l,a,c,s)}return n.child}function _g(t,n,a){var s=n.pendingProps;return Oa(n,n.type,s.value),cn(t,n,s.children,a),n.child}function fa(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Ya|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(xs(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=sa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=sa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function ah(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Yl(t)))}function Ox(t,n,a){switch(n.tag){case 3:$(n,n.stateNode.containerInfo),Oa(n,nn,t.memoizedState.cache),ys();break;case 27:case 5:xt(n);break;case 4:$(n,n.stateNode.containerInfo);break;case 10:Oa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,wf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Ha(n),n.flags|=128,null;s=xs(t,n,a,!1);var l=n.child.childLanes;return s||(a&l)!==0?dg(t,n,a):(Ha(n),t=fa(t,n,a),t!==null?t.sibling:null)}Ha(n);break;case 19:if(n.flags&128)return ih(t,n,a);if(l=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(xs(t,n,a,!1),s=(a&n.childLanes)!==0),l){if(s)return ih(t,n,a);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Po(n,En.current),s)break;return null;case 22:return n.lanes=0,og(t,n,a,n.pendingProps);case 24:Oa(n,nn,t.memoizedState.cache)}return fa(t,n,a)}function gg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)sn=!0;else{if(!ah(t,a)&&(n.flags&128)===0)return sn=!1,Ox(t,n,a);sn=(t.flags&131072)!==0}else sn=!1,me&&(n.flags&1048576)!==0&&Wm(n,Ao,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=bs(n.elementType),n.type=t,typeof t=="function")ff(t)?(s=ws(t,s),n.tag=1,n=fg(null,n,t,s,a)):(n.tag=0,n=Qf(null,n,t,s,a));else{if(t!=null){var l=t.$$typeof;if(l===k){n.tag=11,n=ag(null,n,t,s,a);break t}else if(l===Mt){n.tag=14,n=sg(null,n,t,s,a);break t}else if(l===dt){n.tag=10,n.type=t,n=_g(null,n,a);break t}}throw n=Dt(t)||t,Error(r(306,n,""))}}return n;case 0:return Qf(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,l=ws(s,n.pendingProps),fg(t,n,s,l,a);case 3:t:{if($(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var c=n.memoizedState;l=c.element,Tf(t,n),Oo(n,s,null,a);var m=n.memoizedState;if(s=m.cache,Oa(n,nn,s),s!==c.cache&&vf(n,[nn],a,!0),Lo(),s=m.element,c.isDehydrated)if(c={element:s,isDehydrated:!1,cache:m.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=hg(t,n,s,a);break t}else if(s!==l){l=pi(Error(r(424)),n),Ro(l),n=hg(t,n,s,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Xe=yi(t.firstChild),_n=n,me=!0,Na=null,gi=!0,a=o_(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(ys(),s===l){n=fa(t,n,a);break t}cn(t,n,s,a)}n=n.child}return n;case 26:return mr(t,n),t===null?(a=Vv(n.type,null,n.pendingProps,null))?n.memoizedState=a:me||(n.stateNode=xv(n.type,n.pendingProps,N.current,n)):n.memoizedState=Vv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return xt(n),t===null&&me&&(s=n.stateNode=Bv(n.type,n.pendingProps,N.current),_n=n,gi=!0,l=Xe,Za(n.type)?(td=l,Xe=yi(s.firstChild)):Xe=l),cn(t,n,n.pendingProps.children,a),mr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&me&&((l=s=Xe)&&(s=CM(s,n.type,n.pendingProps,gi),s!==null?(n.stateNode=s,_n=n,Xe=yi(s.firstChild),gi=!1,l=!0):l=!1),l||La(n)),xt(n),l=n.type,c=n.pendingProps,m=t!==null?t.memoizedProps:null,s=c.children,Yh(l,c)?s=null:m!==null&&Yh(l,m)&&(n.flags|=32),n.memoizedState!==null&&(l=Nf(t,n,Ex,null,null,a),Lr._currentValue=l),mr(t,n),cn(t,n,s,a),n.child;case 6:return t===null&&me&&((t=a=Xe)&&(a=wM(a,n.pendingProps,gi),a!==null?(n.stateNode=a,_n=n,Xe=null,t=!0):t=!1),t||La(n)),null;case 13:return dg(t,n,a);case 4:return $(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Rs(n,null,s,a):cn(t,n,s,a),n.child;case 11:return ag(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,mr(t,n),cn(t,n,s,a),n.child;case 8:return cn(t,n,n.pendingProps.children,a),n.child;case 12:return cn(t,n,n.pendingProps.children,a),n.child;case 10:return _g(t,n,a);case 9:return l=n.type._context,s=n.pendingProps.children,Ms(n),l=xn(l),s=s(l),n.flags|=1,cn(t,n,s,a),n.child;case 14:return sg(t,n,n.type,n.pendingProps,a);case 15:return rg(t,n,n.type,n.pendingProps,a);case 19:return ih(t,n,a);case 31:return Nx(t,n,a);case 22:return og(t,n,a,n.pendingProps);case 24:return Ms(n),s=xn(nn),t===null?(l=xf(),l===null&&(l=Ve,c=yf(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=a),l=c),n.memoizedState={parent:s,cache:l},Ef(n),Oa(n,nn,l)):((t.lanes&a)!==0&&(Tf(t,n),Oo(n,null,null,a),Lo()),l=t.memoizedState,c=n.memoizedState,l.parent!==s?(l={parent:s,cache:s},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),Oa(n,nn,s)):(s=c.cache,Oa(n,nn,s),s!==l.cache&&vf(n,[nn],a,!0))),cn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:me&&Vl(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:mr(t,n),cn(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function ha(t){t.flags|=4}function sh(t,n,a,s,l){var c;if((c=(t.mode&32)!==0)&&(c=a===null?qv(n,s):qv(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(Jg())t.flags|=8192;else throw As=Zl,Mf}else t.flags&=-16777217}function vg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!jv(n))if(Jg())t.flags|=8192;else throw As=Zl,Mf}function pu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?bl():536870912,t.lanes|=n,Sr|=n)}function Ho(t,n){if(!me)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function ke(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags&1206910976,s|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags,s|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function Px(t,n,a){var s=n.pendingProps;switch(pf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ke(n),null;case 1:return ke(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),la(nn),ft(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(lr(n)?ha(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,_f())),ke(n),null;case 26:var l=n.type,c=n.memoizedState;return t===null?(ha(n),c!==null?(ke(n),vg(n,c)):(ke(n),sh(n,l,null,s,a))):c?c!==t.memoizedState?(ha(n),ke(n),vg(n,c)):(ke(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&ha(n),ke(n),sh(n,l,t,s,a)),null;case 27:if(pt(n),a=N.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&ha(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return ke(n),n.subtreeFlags&=-33554433,null}t=de.current,lr(n)?Km(n):(t=Bv(l,s,a),n.stateNode=t,ha(n))}return ke(n),n.subtreeFlags&=-33554433,null;case 5:if(pt(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&ha(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return ke(n),n.subtreeFlags&=-33554433,null}if(c=de.current,lr(n))Km(n);else{var m=Qo(N.current);switch(c){case 1:c=m.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=m.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=m.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof s.is=="string"?m.createElement("select",{is:s.is}):m.createElement("select"),s.multiple?c.multiple=!0:s.size&&(c.size=s.size);break;default:c=typeof s.is=="string"?m.createElement(l,{is:s.is}):m.createElement(l)}}c[Zt]=n,c[It]=s;t:for(m=n.child;m!==null;){if(m.tag===5||m.tag===6)c.appendChild(m.stateNode);else if(m.tag!==4&&m.tag!==27&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===n)break t;for(;m.sibling===null;){if(m.return===null||m.return===n)break t;m=m.return}m.sibling.return=m.return,m=m.sibling}n.stateNode=c;t:switch(bn(c,l,s),l){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&ha(n)}}return ke(n),n.subtreeFlags&=-33554433,sh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&ha(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=N.current,lr(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,l=_n,l!==null)switch(l.tag){case 27:case 5:s=l.memoizedProps}t[Zt]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||gv(t.nodeValue,a)),t||La(n,!0)}else t=Qo(t).createTextNode(s),t[Zt]=n,n.stateNode=t}return ke(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=lr(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Zt]=n}else ys(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;ke(n),t=!1}else a=_f(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ei(n),n):(ei(n),null);if((n.flags&128)!==0)throw Error(r(558))}return ke(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=lr(n),s!==null&&s.dehydrated!==null){if(t===null){if(!l)throw Error(r(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(r(317));l[Zt]=n}else ys(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;ke(n),l=!1}else l=_f(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(ei(n),n):(ei(n),null)}return ei(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,l=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(l=s.alternate.memoizedState.cachePool.pool),c=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(c=s.memoizedState.cachePool.pool),c!==l&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),pu(n,n.updateQueue),ke(n),null);case 4:return ft(),t===null&&Hh(n.stateNode.containerInfo),n.flags|=67108864,ke(n),null;case 10:return la(n.type),ke(n),null;case 19:if(Df(n),s=n.memoizedState,s===null)return ke(n),null;if(l=(n.flags&128)!==0,c=s.rendering,c===null)if(l)Ho(s,!1);else{if(Je!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=$l(t),c!==null){for(n.flags|=128,Ho(s,!1),t=c.updateQueue,n.updateQueue=t,pu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Ym(a,t),a=a.sibling;return Po(n,En.current&1|2),me&&ra(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&H()>Au&&(n.flags|=128,l=!0,Ho(s,!1),n.lanes=4194304)}else{if(!l)if(t=$l(c),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,pu(n,t),Ho(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!c.alternate&&!me)return ke(n),null}else 2*H()-s.renderingStartTime>Au&&a!==536870912&&(n.flags|=128,l=!0,Ho(s,!1),n.lanes=4194304);s.isBackwards?(c.sibling=n.child,n.child=c):(t=s.last,t!==null?t.sibling=c:n.child=c,s.last=c)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=H(),t.sibling=null,c=En.current,c=l?c&1|2:c&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||me?Po(n,c):(a=c,Ct(Mn,n),Ct(En,a),Dn===null&&(Dn=n)),me&&ra(n,s.treeForkCount),t}return ke(n),null;case 22:case 23:return ei(n),Cf(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(ke(n),n.subtreeFlags&6&&(n.flags|=8192)):ke(n),a=n.updateQueue,a!==null&&pu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&Qt(Ts),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),la(nn),ke(n),null;case 25:return null;case 30:return n.flags|=33554432,ke(n),null}throw Error(r(156,n.tag))}function zx(t,n){switch(pf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return la(nn),ft(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return pt(n),null;case 31:if(n.memoizedState!==null){if(ei(n),n.alternate===null)throw Error(r(340));ys()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ei(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));ys()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Df(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return ft(),null;case 10:return la(n.type),null;case 22:case 23:return ei(n),Cf(),t!==null&&Qt(Ts),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return la(nn),null;case 25:return null;default:return null}}function yg(t,n){switch(pf(n),n.tag){case 3:la(nn),ft();break;case 26:case 27:case 5:pt(n);break;case 4:ft();break;case 31:n.memoizedState!==null&&ei(n);break;case 13:ei(n);break;case 19:Df(n);break;case 10:la(n.type);break;case 22:case 23:ei(n),Cf(),t!==null&&Qt(Ts);break;case 24:la(nn)}}function Go(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var l=s.next;a=l;do{if((a.tag&t)===t){s=void 0;var c=a.create,m=a.inst;s=c(),m.destroy=s}a=a.next}while(a!==l)}}catch(T){Pe(n,n.return,T)}}function Va(t,n,a){try{var s=n.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var c=l.next;s=c;do{if((s.tag&t)===t){var m=s.inst,T=m.destroy;if(T!==void 0){m.destroy=void 0,l=n;var P=a,q=T;try{q()}catch(et){Pe(l,P,et)}}}s=s.next}while(s!==c)}}catch(et){Pe(n,n.return,et)}}function Sg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{u_(n,a)}catch(s){Pe(t,t.return,s)}}}function xg(t,n,a){a.props=ws(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){Pe(t,n,s)}}function Fi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var l=t.stateNode,c=ia(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=Cv(c)),s=l.ref;break;case 7:if(t.stateNode===null){var m=new ri(t);_(t.child,!1,AM,m,void 0,void 0),t.stateNode=m}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(T){Pe(t,n,T)}}function Tn(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(l){Pe(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){Pe(t,n,l)}else a.current=null}function mu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Ov(t.stateNode,n[a])}function Mg(t){for(var n=t.return;n!==null&&(oh(n)&&Ov(t.stateNode,n.stateNode),!rh(n));)n=n.return}function Vo(t){for(var n=t.return;n!==null&&(oh(n)&&RM(t.stateNode,n.stateNode),!rh(n));)n=n.return}function rh(t){return t.tag===5||t.tag===3||t.tag===27}function oh(t){return t&&t.tag===7&&t.stateNode!==null}function lh(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(l){Pe(t,t.return,l)}}function uh(t,n,a){try{var s=t.stateNode;lM(s,t.type,a,n),s[It]=n}catch(l){Pe(t,t.return,l)}}function Eg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Za(t.type)||t.tag===4}function ch(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Eg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Za(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function fh(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(l),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=zi)),mu(t,s),De=!0;else if(l!==4&&(l===27&&(mu(t,s),s=null,Za(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(fh(t,n,a,s),t=t.sibling;t!==null;)fh(t,n,a,s),t=t.sibling}function _u(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?a.insertBefore(l,n):a.appendChild(l),mu(t,s),De=!0;else if(l!==4&&(l===27&&(mu(t,s),s=null,Za(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(_u(t,n,a,s),t=t.sibling;t!==null;)_u(t,n,a,s),t=t.sibling}function Tg(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);bn(n,s,a),n[Zt]=t,n[It]=a}catch(c){Pe(t,t.return,c)}}var gu=!1,ni=null;function bg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(gu=!0)}var Hi=null;function Ag(){var t=Hi;return Hi=null,t}var kn=0;function _r(t,n,a,s,l){return kn=0,Rg(t.child,n,a,s,l)}function Rg(t,n,a,s,l){for(var c=!1;t!==null;){if(t.tag===5){var m=t.stateNode;if(s!==null){var T=Wh(m);s.push(T),T.view&&(c=!0)}else c||Wh(m).view&&(c=!0);gu=!0,Av(m,kn===0?n:n+"_"+kn,a),kn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||Rg(t.child,n,a,s,l)&&(c=!0));t=t.sibling}return c}function Gi(t,n){for(;t!==null;)t.tag===5?Rv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Gi(t.child,n)),t=t.sibling}function vu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(vu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=aa(n.default,n.share),n!=="none"&&(_r(t,a,n,null,!1)||Gi(t.child,!1))}t=t.sibling}}function hh(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,l=ia(s,a),c=aa(s.default,a.paired?s.share:s.enter);c!=="none"?_r(t,l,c,null,!1)?(vu(t),a.paired||n||Tr(t,s.onEnter)):Gi(t.child,!1):vu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)hh(t,n),t=t.sibling;else vu(t)}function dh(t){if(ni!==null&&ni.size!==0){var n=ni;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var l=n.get(s);if(l!==void 0){var c=aa(a.default,a.share);if(c!=="none"&&(_r(t,s,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,Tr(t,a.onShare)):Gi(t.child,!1)),n.delete(s),n.size===0)break}}}dh(t)}t=t.sibling}}}function ph(t){if(t.tag===30){var n=t.memoizedProps,a=ia(n,t.stateNode),s=ni!==null?ni.get(a):void 0,l=aa(n.default,s!==void 0?n.share:n.exit);l!=="none"&&(_r(t,a,l,null,!1)?s!==void 0?(l=t.stateNode,s.paired=l,l.paired=s,ni.delete(a),Tr(t,n.onShare)):Tr(t,n.onExit):Gi(t.child,!1)),ni!==null&&dh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ph(t),t=t.sibling;else ni!==null&&dh(t)}function Cg(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=ia(n,t.stateNode);n=aa(n.default,n.update),t.flags&=-5,n!=="none"&&_r(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Cg(t);t=t.sibling}}function mh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Gi(t.child,!1))}mh(t)}t=t.sibling}}function yu(t){if(t.tag===30)t.stateNode.paired=null,Gi(t.child,!1),mh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)yu(t),t=t.sibling;else mh(t)}function wg(t){for(t=t.child;t!==null;)t.tag===30?Gi(t.child,!1):(t.subtreeFlags&33554432)!==0&&wg(t),t=t.sibling}function _h(t,n,a,s,l,c,m){for(var T=!1;n!==null;){if(n.tag===5){var P=n.stateNode;if(c!==null&&kn<c.length){var q=c[kn],et=Wh(P);(q.view||et.view)&&(T=!0);var ht;if(ht=(t.flags&4)===0)if(et.clip)ht=!0;else{ht=q.rect;var V=et.rect;ht=ht.y!==V.y||ht.x!==V.x||ht.height!==V.height||ht.width!==V.width}ht&&(t.flags|=4),et.abs?et=!q.abs:(q=q.rect,et=et.rect,et=q.height!==et.height||q.width!==et.width),et&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Av(P,kn===0?a:a+"_"+kn,l),T&&(t.flags&4)!==0||(Hi===null&&(Hi=[]),Hi.push(P,kn===0?s:s+"_"+kn,n.memoizedProps)),kn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&m?t.flags|=n.flags&32:_h(t,n.child,a,s,l,c,m)&&(T=!0));n=n.sibling}return T}function Dg(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,l=ia(a,s),c=aa(a.default,a.update),m;m=t.memoizedState,t.memoizedState=null,s=t;var T=t.child;kn=0,l=_h(s,T,l,l,c,m,!1),(t.flags&4)!==0&&l&&Tr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Dg(t);t=t.sibling}}var gn=!1,Ne=!1,Vi=!1,gh=!1,Ug=typeof WeakSet=="function"?WeakSet:Set,vn=null,Xi=!1,Xo=!1,Su=!1,vh=!1;function Ix(t,n,a){if(t=t.containerInfo,Xh=Or,t=Pm(t),af(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var c=l.anchorOffset,m=l.focusNode;l=l.focusOffset;try{s.nodeType,m.nodeType}catch{s=null;break t}var T=0,P=-1,q=-1,et=0,ht=0,V=t,tt=null;e:for(;;){for(var wt;V!==s||c!==0&&V.nodeType!==3||(P=T+c),V!==m||l!==0&&V.nodeType!==3||(q=T+l),V.nodeType===3&&(T+=V.nodeValue.length),(wt=V.firstChild)!==null;)tt=V,V=wt;for(;;){if(V===t)break e;if(tt===s&&++et===c&&(P=T),tt===m&&++ht===l&&(q=T),(wt=V.nextSibling)!==null)break;V=tt,tt=V.parentNode}V=wt}s=P===-1||q===-1?null:{start:P,end:q}}else s=null}s=s||{start:0,end:0}}else s=null;for(kh={focusedElem:t,selectionRange:s},Or=!1,a=(a&335544064)===a,vn=n,n=a?9270:1024;vn!==null;){if(t=vn,a&&(s=t.deletions,s!==null))for(c=0;c<s.length;c++)a&&ph(s[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&bg(t),xu(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&ph(s),xu(a);continue}else if(s!==null&&s.memoizedState!==null){a&&bg(t),xu(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,vn=s):(a&&Cg(t),xu(a))}}ni=null}function xu(t){for(;vn!==null;){var n=vn,a=t,s=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&s!==null){a=void 0,l=s.memoizedProps,s=s.memoizedState;var c=n.stateNode;try{var m=ws(n.type,l);a=c.getSnapshotBeforeUpdate(m,s),c.__reactInternalSnapshotBeforeUpdate=a}catch(T){Pe(n,n.return,T)}}break;case 3:if((l&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)Qh(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":Qh(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=ia(s.memoizedProps,s.stateNode),l=n.memoizedProps,l=aa(l.default,l.update),l!=="none"&&_r(s,a,l,s.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,vn=s;break}vn=n.return}}function Ng(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:ki(t,a),s&4&&Go(5,a);break;case 1:if(ki(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(m){Pe(a,a.return,m)}else{var l=ws(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(m){Pe(a,a.return,m)}}s&64&&Sg(a),s&512&&Fi(a,a.return);break;case 3:if(ki(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{u_(t,n)}catch(m){Pe(a,a.return,m)}}break;case 27:n===null&&s&4&&Tg(a);case 26:case 5:ki(t,a),n===null&&s&4&&lh(a),s&512&&Fi(a,a.return);break;case 12:ki(t,a);break;case 31:ki(t,a),s&4&&zg(t,a);break;case 13:ki(t,a),s&4&&Ig(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=Zx.bind(null,a),DM(t,a))));break;case 22:if(s=a.memoizedState!==null||gn,!s){var c=n!==null&&n.memoizedState!==null||Ne;n=gn,l=Ne,gn=s,(Ne=c)&&!l?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Ri(t,a,s)):ki(t,a),gn=n,Ne=l}break;case 30:ki(t,a),s&512&&Fi(a,a.return);break;case 7:s&512&&Fi(a,a.return);default:ki(t,a)}}function yh(t,n){for(t=t.child;t!==null;)Lg(t,n),t=t.sibling}function Lg(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,m=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=m==null||typeof m=="boolean"?"":(""+m).trim()}}catch(P){Pe(t,t.return,P)}Sh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,De=!0}catch(P){Pe(t,t.return,P)}break;case 18:try{var T=t.stateNode;n?bv(T,!0):bv(t.stateNode,!1)}catch(P){Pe(t,t.return,P)}break;case 22:case 23:t.memoizedState===null&&yh(t,n);break;default:yh(t,n)}}function Sh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:Lg(a,s);break t;case 22:a.memoizedState===null&&Sh(a,s);break t;default:Sh(a,s)}}t=t.sibling}}function Og(t){var n=t.alternate;n!==null&&(t.alternate=null,Og(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ae(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var We=null,Yn=!1;function bi(t,n,a){for(a=a.child;a!==null;)Pg(t,n,a),a=a.sibling}function Pg(t,n,a){if(qe&&typeof qe.onCommitFiberUnmount=="function")try{qe.onCommitFiberUnmount(be,a)}catch{}switch(a.tag){case 26:Ne||Tn(a,n),bi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ne&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ne||Tn(a,n),Vo(a);var s=We,l=Yn;Za(a.type)&&(We=a.stateNode,Yn=!1),bi(t,n,a),Fv(a.stateNode,a.type,a.memoizedProps),We=s,Yn=l;break;case 5:Ne||Tn(a,n),Vo(a);case 6:if(a.tag===6&&Vo(a),s=We,l=Yn,We=null,bi(t,n,a),We=s,Yn=l,We!==null)if(Yn)try{(We.nodeType===9?We.body:We.nodeName==="HTML"?We.ownerDocument.body:We).removeChild(a.stateNode),De=!0}catch(c){Pe(a,n,c)}else try{We.removeChild(a.stateNode),De=!0}catch(c){Pe(a,n,c)}break;case 18:We!==null&&(Yn?(t=We,Tv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Pr(t)):Tv(We,a.stateNode));break;case 4:s=We,l=Yn,We=a.stateNode.containerInfo,Yn=!0,bi(t,n,a),We=s,Yn=l;break;case 0:case 11:case 14:case 15:Va(2,a,n),Ne||Va(4,a,n),bi(t,n,a);break;case 1:Ne||(Tn(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&xg(a,n,s)),bi(t,n,a);break;case 21:bi(t,n,a);break;case 22:Ne=(s=Ne)||a.memoizedState!==null,bi(t,n,a),Ne=s;break;case 30:Tn(a,n),bi(t,n,a);break;case 7:Ne||Tn(a,n),bi(t,n,a);break;default:bi(t,n,a)}}function zg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Pr(t)}catch(a){Pe(n,n.return,a)}}}function Ig(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Pr(t)}catch(a){Pe(n,n.return,a)}}function Bx(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Ug),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Ug),n;default:throw Error(r(435,t.tag))}}function Mu(t,n){var a=Bx(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var l=Kx.bind(null,t,s);s.then(l,l)}})}function In(t,n,a){var s=n.deletions;if(s!==null)for(var l=0;l<s.length;l++){var c=s[l],m=t,T=n,P=T;t:for(;P!==null;){switch(P.tag){case 27:if(Za(P.type)){We=P.stateNode,Yn=!1;break t}break;case 5:We=P.stateNode,Yn=!1;break t;case 3:case 4:We=P.stateNode.containerInfo,Yn=!0;break t}P=P.return}if(We===null)throw Error(r(160));Pg(m,T,c),We=null,Yn=!1,m=c.alternate,m!==null&&(m.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Bg(n,t,a),n=n.sibling}var Ai=null;function Bg(t,n,a){var s=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var c=0;c<s.length;c++){var m=s[c];m.ref.impl=m.nextImpl}In(n,t,a),Bn(t),l&4&&(Va(3,t,t.return),Go(3,t),Va(5,t,t.return));break;case 1:In(n,t,a),Bn(t),l&512&&(Ne||s===null||Tn(s,s.return)),l&64&&gn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=Ai,In(n,t,a),Bn(t),l&512&&(Ne||s===null||Tn(s,s.return)),l&4)if(l=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(gn)t.stateNode=xv(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,l=c.ownerDocument||c;e:switch(n){case"title":s=l.getElementsByTagName("title")[0],(!s||s[kt]||s[Zt]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=l.createElement(n),l.head.insertBefore(s,l.querySelector("head > title"))),bn(s,n,a),s[Zt]=t,re(s),n=s;break t;case"link":if(c=Yv("link","href",l).get(n+(a.href||""))){for(m=0;m<c.length;m++)if(s=c[m],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(m,1);break e}}s=l.createElement(n),bn(s,n,a),l.head.appendChild(s);break;case"meta":if(c=Yv("meta","content",l).get(n+(a.content||""))){for(m=0;m<c.length;m++)if(s=c[m],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(m,1);break e}}s=l.createElement(n),bn(s,n,a),l.head.appendChild(s);break;default:throw Error(r(468,n))}s[Zt]=t,re(s),n=s}t.stateNode=n}else gn||ad(c,t.type,t.stateNode);else t.stateNode=kv(c,a,t.memoizedProps);else l!==a?(l===null?(n=s.stateNode,n===null||Ne||n.parentNode.removeChild(n)):l.count--,a===null?gn||ad(c,t.type,t.stateNode):kv(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&uh(t,t.memoizedProps,s.memoizedProps);break;case 27:In(n,t,a),Bn(t),l&512&&(Ne||s===null||Tn(s,s.return)),s!==null&&l&4&&uh(t,t.memoizedProps,s.memoizedProps);break;case 5:if(c=Vi,Vi=!1,In(n,t,a),Vi=c,Bn(t),l&512&&(Ne||s===null||Tn(s,s.return)),t.flags&32){n=t.stateNode;try{Js(n,""),De=!0}catch(et){Pe(t,t.return,et)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,uh(t,n,s!==null?s.memoizedProps:n)),l&1024&&(gh=!0);break;case 6:if(In(n,t,a),Bn(t),l&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,De=!0}catch(et){Pe(t,t.return,et)}}break;case 3:if(De=!1,Iu=null,c=Ai,Ai=Jo(n.containerInfo),In(n,t,a),Ai=c,Bn(t),l&4&&s!==null&&s.memoizedState.isDehydrated)try{Pr(n.containerInfo)}catch(et){Pe(t,t.return,et)}gh&&(gh=!1,Fg(t)),De=!1;break;case 4:l=Vi,Vi=gn,s=sm(),c=Ai,Ai=Jo(t.stateNode.containerInfo),In(n,t,a),Bn(t),Ai=c,De&&Xo&&(Su=!0),De=s,Vi=l;break;case 12:In(n,t,a),Bn(t);break;case 31:In(n,t,a),Bn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Mu(t,n)));break;case 13:In(n,t,a),Bn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(bu=H()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Mu(t,n)));break;case 22:c=t.memoizedState!==null,m=s!==null&&s.memoizedState!==null;var T=gn,P=Ne,q=Vi;gn=T||c,Vi=q||c,Ne=P||m,In(n,t,a),Ne=P,Vi=q,gn=T,Bn(t),l&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||s===null||m||gn||Ne||(n=m||Ne,a=gn,s=Ne,gn=c||gn,Ne=n,Xa(t,2),gn=a,Ne=s),!c&&Vi||yh(t,c)),l&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Mu(t,a))));break;case 19:In(n,t,a),Bn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Mu(t,n)));break;case 30:l&512&&(Ne||s===null||Tn(s,s.return)),l=sm(),c=Xo,m=(a&335544064)===a,T=t.memoizedProps,Xo=m&&aa(T.default,T.update)!=="none",In(n,t,a),Bn(t),m&&s!==null&&De&&(t.flags|=4),Xo=c,De=l;break;case 21:break;case 7:l&512&&(Ne||s===null||Tn(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:In(n,t,a),Bn(t)}}function Bn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(Eg(s)){a=s;break}s=s.return}s=null;for(var l=t.return;l!==null;){if(oh(l)){var c=l.stateNode;s===null?s=[c]:s.push(c)}if(rh(l))break;l=l.return}var m=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var T=a.stateNode,P=ch(t);_u(t,P,T,m);break;case 5:var q=a.stateNode;a.flags&32&&(Js(q,""),a.flags&=-33);var et=ch(t);_u(t,et,q,m);break;case 3:case 4:var ht=a.stateNode.containerInfo,V=ch(t);fh(t,V,ht,m);break;default:throw Error(r(161))}}catch(tt){Pe(t,t.return,tt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Fg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Fg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Or=!0,n.reset(),Or=!1),t=t.sibling}}function gr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Hg(n,t),n=n.sibling;else Dg(n)}function Hg(t,n){var a=t.alternate;if(a===null)hh(t,!1);else switch(t.tag){case 3:if(vh=Xi=!1,Ag(),gr(n,t),!Xi&&!Su){if(t=Hi,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var l=t[s+1];Rv(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),vh=!0}Hi=null;break;case 5:gr(n,t);break;case 4:s=Xi,Xi=!1,gr(n,t),Xi&&(Su=!0),Xi=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?hh(t,!1):gr(n,t));break;case 30:s=Xi,l=Ag(),Xi=!1,gr(n,t),Xi&&(t.flags|=4);var c=t.memoizedProps,m=t.stateNode;n=ia(c,m),m=ia(a.memoizedProps,m);var T=aa(c.default,c.update);T==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,kn=0,n=_h(t,a,n,m,T,c,!0),kn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Tr(t,t.memoizedProps.onUpdate),Hi=l):l!==null&&(l.push.apply(l,Hi),Hi=l),Xi=(t.flags&32)!==0?!0:s;break;default:gr(n,t)}}function ki(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Ng(t,n.alternate,n),n=n.sibling}function Xa(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:Va(4,a,a.return),Xa(a,s);break;case 1:Tn(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&xg(a,a.return,l),Xa(a,s);break;case 27:(s&2)!==0&&Fv(a.stateNode,a.type,a.memoizedProps);case 5:Tn(a,a.return),a.tag!==5&&a.tag!==27||Vo(a),Xa(a,s);break;case 6:Vo(a);break;case 26:Tn(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||Ne||l.parentNode.removeChild(l),Xa(a,s);break;case 22:a.memoizedState===null&&Xa(a,s);break;case 30:Tn(a,a.return),Xa(a,s);break;case 7:Tn(a,a.return);default:Xa(a,s)}t=t.sibling}}function Ri(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,l=t,c=n,m=c.flags,T=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Ri(l,c,a),Go(4,c);break;case 1:if(Ri(l,c,a),s=c,l=s.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(et){Pe(s,s.return,et)}if(s=c,l=s.updateQueue,l!==null){var P=s.stateNode;try{var q=l.shared.hiddenCallbacks;if(q!==null)for(l.shared.hiddenCallbacks=null,l=0;l<q.length;l++)l_(q[l],P)}catch(et){Pe(s,s.return,et)}}T&&m&64&&Sg(c),Fi(c,c.return);break;case 27:(a&2)!==0&&Tg(c);case 5:c.tag!==5&&c.tag!==27||Mg(c),Ri(l,c,a),T&&s===null&&m&4&&lh(c),Fi(c,c.return);break;case 6:Mg(c);break;case 26:P=c.stateNode,c.memoizedState!==null||P===null||gn||ad(Jo(P.ownerDocument),c.type,P),Ri(l,c,a),T&&s===null&&m&4&&lh(c),Fi(c,c.return);break;case 12:Ri(l,c,a);break;case 31:Ri(l,c,a),T&&m&4&&zg(l,c);break;case 13:Ri(l,c,a),T&&m&4&&Ig(l,c);break;case 22:c.memoizedState===null&&Ri(l,c,a),Fi(c,c.return);break;case 30:Ri(l,c,a),Fi(c,c.return);break;case 7:Fi(c,c.return);default:Ri(l,c,a)}n=n.sibling}}function xh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Co(a))}function Mh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Co(t))}function vi(t,n,a,s){var l=(a&335544064)===a;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)Gg(t,n,a,s),n=n.sibling;else l&&wg(n)}function Gg(t,n,a,s){var l=(a&335544064)===a;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&yu(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:vi(t,n,a,s),c&2048&&Go(9,n);break;case 1:vi(t,n,a,s);break;case 3:vi(t,n,a,s),l&&vh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Co(c)));break;case 12:if(c&2048){vi(t,n,a,s),c=n.stateNode;try{var m=n.memoizedProps,T=m.id,P=m.onPostCommit;typeof P=="function"&&P(T,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(q){Pe(n,n.return,q)}}else vi(t,n,a,s);break;case 31:vi(t,n,a,s);break;case 13:vi(t,n,a,s);break;case 23:break;case 22:m=n.stateNode,T=n.alternate,n.memoizedState!==null?(l&&T!==null&&T.memoizedState===null&&yu(T),m._visibility&2?vi(t,n,a,s):ko(t,n)):(l&&T!==null&&T.memoizedState!==null&&yu(n),m._visibility&2?vi(t,n,a,s):(m._visibility|=2,vr(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),c&2048&&xh(T,n);break;case 24:vi(t,n,a,s),c&2048&&Mh(n.alternate,n);break;case 30:l&&(c=n.alternate,c!==null&&(Gi(c.child,!0),Gi(n.child,!0))),vi(t,n,a,s);break;default:vi(t,n,a,s)}}function vr(t,n,a,s,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,m=n,T=a,P=s,q=m.flags;switch(m.tag){case 0:case 11:case 15:vr(c,m,T,P,l),Go(8,m);break;case 23:break;case 22:var et=m.stateNode;m.memoizedState!==null?et._visibility&2?vr(c,m,T,P,l):ko(c,m):(et._visibility|=2,vr(c,m,T,P,l)),l&&q&2048&&xh(m.alternate,m);break;case 24:vr(c,m,T,P,l),l&&q&2048&&Mh(m.alternate,m);break;default:vr(c,m,T,P,l)}n=n.sibling}}function ko(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,l=s.flags;switch(s.tag){case 22:ko(a,s),l&2048&&xh(s.alternate,s);break;case 24:ko(a,s),l&2048&&Mh(s.alternate,s);break;default:ko(a,s)}n=n.sibling}}var Ds=8192;function Us(t,n,a){if(t.subtreeFlags&Ds)for(t=t.child;t!==null;)Vg(t,n,a),t=t.sibling}function Vg(t,n,a){switch(t.tag){case 26:Us(t,n,a),t.flags&Ds&&(t.memoizedState!==null?kM(a,Ai,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Zv(a,t)));break;case 5:Us(t,n,a),t.flags&Ds&&(t=t.stateNode,(n&335544128)===n&&Zv(a,t));break;case 3:case 4:var s=Ai;Ai=Jo(t.stateNode.containerInfo),Us(t,n,a),Ai=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Ds,Ds=16777216,Us(t,n,a),Ds=s):Us(t,n,a));break;case 30:if((t.flags&Ds)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var l=t.stateNode;l.paired=null,ni===null&&(ni=new Map),ni.set(s,l)}Us(t,n,a);break;default:Us(t,n,a)}}function Xg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Yo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];vn=s,Yg(s,t)}Xg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)kg(t),t=t.sibling}function kg(t){switch(t.tag){case 0:case 11:case 15:Yo(t),t.flags&2048&&Va(9,t,t.return);break;case 3:Yo(t);break;case 12:Yo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Eu(t)):Yo(t);break;default:Yo(t)}}function Eu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];vn=s,Yg(s,t)}Xg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Va(8,n,n.return),Eu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Eu(n));break;default:Eu(n)}t=t.sibling}}function Yg(t,n){for(;vn!==null;){var a=vn;switch(a.tag){case 0:case 11:case 15:Va(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Co(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,vn=s;else t:for(a=t;vn!==null;){s=vn;var l=s.sibling,c=s.return;if(Og(s),s===a){vn=null;break t}if(l!==null){l.return=c,vn=l;break t}vn=c}}}var Fx={getCacheForType:function(t){var n=xn(nn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return xn(nn).controller.signal}},Hx=typeof WeakMap=="function"?WeakMap:Map,Ue=0,Ve=null,Se=null,Ee=0,Oe=0,ii=null,ka=!1,yr=!1,Eh=!1,da=0,Je=0,Ya=0,Ns=0,Tu=0,ai=0,Sr=0,qo=null,qn=null,Th=!1,bu=0,qg=0,Au=1/0,Ru=null,qa=null,Ke=0,Ci=null,Ls=null,Yi=0,bh=0,Ah=null,jg=null,xr=null,Mr=null,Er=null,jo=0,Cu=null;function si(){return(Ue&2)!==0&&Ee!==0?Ee&-Ee:yt.T!==null?zh():Yt()}function Wg(){if(ai===0)if((Ee&536870912)===0||me){var t=ps;ps<<=1,(ps&3932160)===0&&(ps=262144),ai=t}else ai=536870912;return t=Mn.current,t!==null&&(t.flags|=32),ai}function Tr(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=Cv(ia(t.memoizedProps,a))),Mr===null&&(Mr=[]),Mr.push(n.bind(null,s))}}function jn(t,n,a){(t===Ve&&(Oe===2||Oe===9)||t.cancelPendingCommit!==null)&&(br(t,0),ja(t,Ee,ai,!1)),R(t,a),((Ue&2)===0||t!==Ve)&&(t===Ve&&((Ue&2)===0&&(Ns|=a),Je===4&&ja(t,Ee,ai,!1)),qi(t))}function Zg(t,n,a){if((Ue&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ra(t,n),l=s?Xx(t,n):Ch(t,n,!0),c=s;do{if(l===0){yr&&!s&&ja(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!Gx(a)){l=Ch(t,n,!1),c=!1;continue}if(l===2){if(c=n,t.errorRecoveryDisabledLanes&c)var m=0;else m=t.pendingLanes&-536870913,m=m!==0?m:m&536870912?536870912:0;if(m!==0){n=m;t:{var T=t;l=qo;var P=T.current.memoizedState.isDehydrated;if(P&&(br(T,m).flags|=256),m=Ch(T,m,!1),m!==2&&m!==6){if(Eh&&!P){T.errorRecoveryDisabledLanes|=c,Ns|=c,l=4;break t}c=qn,qn=l,c!==null&&(qn===null?qn=c:qn.push.apply(qn,c))}l=m}if(c=!1,l!==2)continue}}if(l===1){br(t,0),ja(t,n,0,!0);break}t:{switch(s=t,c=l,c){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ja(s,n,ai,!ka);break t;case 2:qn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(l=bu+300-H(),10<l)){if(ja(s,n,ai,!ka),ta(s,0,!0)!==0)break t;Yi=n,s.timeoutHandle=jh(Kg.bind(null,s,a,qn,Ru,Th,n,ai,Ns,Sr,ka,c,"Throttled",-0,0),l);break t}Kg(s,a,qn,Ru,Th,n,ai,Ns,Sr,ka,c,null,-0,0)}}break}while(!0);qi(t)}function Kg(t,n,a,s,l,c,m,T,P,q,et,ht,V,tt){t.timeoutHandle=-1;var wt=n.subtreeFlags,Xt=(c&335544064)===c;if(ht=null,(Xt||wt&8192||(wt&16785408)===16785408)&&(ht={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:zi},ni=null,Vg(n,c,ht),Xt&&(wt=ht,Xt=t.containerInfo,Xt=(Xt.nodeType===9?Xt:Xt.ownerDocument).__reactViewTransition,Xt!=null&&(wt.count++,wt.waitingForViewTransition=!0,wt=el.bind(wt),Xt.finished.then(wt,wt))),wt=(c&62914560)===c?bu-H():(c&4194048)===c?qg-H():0,wt=YM(ht,wt),wt!==null)){Yi=c,t.cancelPendingCommit=wt(av.bind(null,t,n,c,a,s,l,m,T,P,q,et,ht,null,V,tt)),ja(t,c,m,!q);return}av(t,n,c,a,s,l,m,T,P,q,et,ht)}function Gx(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var l=a[s],c=l.getSnapshot;l=l.value;try{if(!ti(c(),l))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ja(t,n,a,s){n=mo(t,n),n&=~Tu,n&=~Ns,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var l=n;0<l;){var c=31-Rn(l),m=1<<c;s[c]=-1,l&=~m}a!==0&&at(t,a,n)}function wu(){return(Ue&6)===0?(Wo(0),!1):!0}function Rh(){if(Se!==null){if(Oe===0)var t=Se.return;else t=Se,oa=Ss=null,Pf(t),fr=null,Uo=0,t=Se;for(;t!==null;)yg(t.alternate,t),t=t.return;Se=null}}function br(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,fM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Yi=0,Rh(),Ve=t,Se=a=sa(t.current,null),Ee=n,Oe=0,ii=null,ka=!1,yr=Ra(t,n),Eh=!1,Sr=ai=Tu=Ns=Ya=Je=0,qn=qo=null,Th=!1,da=mo(t,n),Il(),a}function Qg(t,n){le=null,yt.H=lu,n===cr||n===Wl?(n=a_(),Oe=3):n===Mf?(n=a_(),Oe=4):Oe=n===Kf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ii=n,Se===null&&(Je=1,uu(t,pi(n,t.current)))}function Jg(){var t=Mn.current;return t===null?!0:(Ee&4194048)===Ee?Dn===null:(Ee&62914560)===Ee||(Ee&536870912)!==0?t===Dn:!1}function $g(){var t=yt.H;return yt.H=lu,t===null?lu:t}function tv(){var t=yt.A;return yt.A=Fx,t}function Du(){Je=4,ka||(Ee&4194048)!==Ee&&Mn.current!==null||(yr=!0),(Ya&134217727)===0&&(Ns&134217727)===0||Ve===null||ja(Ve,Ee,ai,!1)}function Ch(t,n,a){var s=Ue;Ue|=2;var l=$g(),c=tv();(Ve!==t||Ee!==n)&&(Ru=null,br(t,n)),n=!1;var m=Je;t:do try{if(Oe!==0&&Se!==null){var T=Se,P=ii;switch(Oe){case 8:Rh(),m=6;break t;case 3:case 2:case 9:case 6:Mn.current===null&&(n=!0);var q=Oe;if(Oe=0,ii=null,Ar(t,T,P,q),a&&yr){m=0;break t}break;default:q=Oe,Oe=0,ii=null,Ar(t,T,P,q)}}Vx(),m=Je;break}catch(et){Qg(t,et)}while(!0);return n&&t.shellSuspendCounter++,oa=Ss=null,Ue=s,yt.H=l,yt.A=c,Se===null&&(Ve=null,Ee=0,Il()),m}function Vx(){for(;Se!==null;)ev(Se)}function Xx(t,n){var a=Ue;Ue|=2;var s=$g(),l=tv();Ve!==t||Ee!==n?(Ru=null,Au=H()+500,br(t,n)):yr=Ra(t,n);t:do try{if(Oe!==0&&Se!==null){n=Se;var c=ii;e:switch(Oe){case 1:Oe=0,ii=null,Ar(t,n,c,1);break;case 2:case 9:if(n_(c)){Oe=0,ii=null,nv(n);break}n=function(){Oe!==2&&Oe!==9||Ve!==t||(Oe=7),qi(t)},c.then(n,n);break t;case 3:Oe=7;break t;case 4:Oe=5;break t;case 7:n_(c)?(Oe=0,ii=null,nv(n)):(Oe=0,ii=null,Ar(t,n,c,7));break;case 5:var m=null;switch(Se.tag){case 26:m=Se.memoizedState;case 5:case 27:var T=Se;if(m?jv(m):T.stateNode.complete){Oe=0,ii=null;var P=T.sibling;if(P!==null)Se=P;else{var q=T.return;q!==null?(Se=q,Uu(q)):Se=null}break e}}Oe=0,ii=null,Ar(t,n,c,5);break;case 6:Oe=0,ii=null,Ar(t,n,c,6);break;case 8:Rh(),Je=6;break t;default:throw Error(r(462))}}kx();break}catch(et){Qg(t,et)}while(!0);return oa=Ss=null,yt.H=s,yt.A=l,Ue=a,Se!==null?0:(Ve=null,Ee=0,Il(),Je)}function kx(){for(;Se!==null&&!oe();)ev(Se)}function ev(t){var n=gg(t.alternate,t,da);t.memoizedProps=t.pendingProps,n===null?Uu(t):Se=n}function nv(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=cg(a,n,n.pendingProps,n.type,void 0,Ee);break;case 11:n=cg(a,n,n.pendingProps,n.type.render,n.ref,Ee);break;case 5:Pf(n);var s=n;s===_n&&(me?(Xl(s),s.tag===5&&s.stateNode!=null&&(Xe=s.stateNode)):(Xl(s),me=!0));default:yg(a,n),n=Se=Ym(n,da),n=gg(a,n,da)}t.memoizedProps=t.pendingProps,n===null?Uu(t):Se=n}function Ar(t,n,a,s){oa=Ss=null,Pf(n),fr=null,Uo=0;var l=n.return;try{if(Ux(t,l,n,a,Ee)){Je=1,uu(t,pi(a,t.current)),Se=null;return}}catch(c){if(l!==null)throw Se=l,c;Je=1,uu(t,pi(a,t.current)),Se=null;return}n.flags&32768?(me||s===1?t=!0:yr||(Ee&536870912)!==0?t=!1:(ka=t=!0,(s===2||s===9||s===3||s===6)&&(s=Mn.current,s!==null&&s.tag===13&&(s.flags|=16384))),iv(n,t)):Uu(n)}function Uu(t){var n=t;do{if((n.flags&32768)!==0){iv(n,ka);return}t=n.return;var a=Px(n.alternate,n,da);if(a!==null){Se=a;return}if(n=n.sibling,n!==null){Se=n;return}Se=n=t}while(n!==null);Je===0&&(Je=5)}function iv(t,n){do{var a=zx(t.alternate,t);if(a!==null){a.flags&=32767,Se=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Se=t;return}Se=t=a}while(t!==null);Je=6,Se=null}function av(t,n,a,s,l,c,m,T,P,q,et,ht){t.cancelPendingCommit=null;do Nu();while(Ke!==0);if((Ue&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===Ve&&(Se=Ve=null,Ee=0),Ls=n,Ci=t,Yi=a,Ah=l,jg=s,Yx(t,n,a,m,T,P,ht)}}function Yx(t,n,a,s,l,c,m){var T=n.lanes|n.childLanes;if(bh=T,T|=uf,W(t,a,T,s,l,c),Mr=null,(a&335544064)===a?(Er=yx(t),s=10262):(Er=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,Qx(Ot,function(){return Nh(),null})):(t.callbackNode=null,t.callbackPriority=0),gu=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=yt.T,yt.T=null,l=Tt.p,Tt.p=2,c=Ue,Ue|=4;try{Ix(t,n,a)}finally{Ue=c,Tt.p=l,yt.T=s}}Ke=1,gu?xr=gM(m,t.containerInfo,Er,wh,Dh,jx,Uh,Nh,qx):(wh(),Dh(),Uh())}function qx(t){if(Ke!==0){var n=Ci.onRecoverableError;n(t,{componentStack:null})}}function jx(){Ke===3&&(Ke=0,Hg(Ls,Ci),Ke=4)}function wh(){if(Ke===1){Ke=0;var t=Ci,n=Ls,a=Yi,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=yt.T,yt.T=null;var l=Tt.p;Tt.p=2;var c=Ue;Ue|=4;try{Xo=Su=!1,Bg(n,t,a),a=kh;var m=Pm(t.containerInfo),T=a.focusedElem,P=a.selectionRange;if(m!==T&&T&&T.ownerDocument&&Om(T.ownerDocument.documentElement,T)){if(P!==null&&af(T)){var q=P.start,et=P.end;if(et===void 0&&(et=q),"selectionStart"in T)T.selectionStart=q,T.selectionEnd=Math.min(et,T.value.length);else{var ht=T.ownerDocument||document,V=ht&&ht.defaultView||window;if(V.getSelection){var tt=V.getSelection(),wt=T.textContent.length,Xt=Math.min(P.start,wt),ue=P.end===void 0?Xt:Math.min(P.end,wt);!tt.extend&&Xt>ue&&(m=ue,ue=Xt,Xt=m);var Y=Lm(T,Xt),I=Lm(T,ue);if(Y&&I&&(tt.rangeCount!==1||tt.anchorNode!==Y.node||tt.anchorOffset!==Y.offset||tt.focusNode!==I.node||tt.focusOffset!==I.offset)){var J=ht.createRange();J.setStart(Y.node,Y.offset),tt.removeAllRanges(),Xt>ue?(tt.addRange(J),tt.extend(I.node,I.offset)):(J.setEnd(I.node,I.offset),tt.addRange(J))}}}}for(ht=[],tt=T;tt=tt.parentNode;)tt.nodeType===1&&ht.push({element:tt,left:tt.scrollLeft,top:tt.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<ht.length;T++){var ct=ht[T];ct.element.scrollLeft=ct.left,ct.element.scrollTop=ct.top}}Or=!!Xh,kh=Xh=null}finally{Ue=c,Tt.p=l,yt.T=s}}t.current=n,Ke=2}}function Dh(){if(Ke===2){Ke=0;var t=Ci,n=Ls,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=yt.T,yt.T=null;var s=Tt.p;Tt.p=2;var l=Ue;Ue|=4;try{Ng(t,n.alternate,n)}finally{Ue=l,Tt.p=s,yt.T=a}}Ke=3}}function Uh(){if(Ke===4||Ke===3){Ke=0;var t=xr;xr=null,Ie();var n=Ci,a=Ls,s=Yi,l=jg,c=(s&335544064)===s?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?Ke=5:(Ke=0,Ls=Ci=null,sv(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(qa=null),Pt(s),a=a.stateNode,qe&&typeof qe.onCommitFiberRoot=="function")try{qe.onCommitFiberRoot(be,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=yt.T,c=Tt.p,Tt.p=2,yt.T=null;try{for(var m=n.onRecoverableError,T=0;T<l.length;T++){var P=l[T];m(P.value,{componentStack:P.stack})}}finally{yt.T=a,Tt.p=c}}if(l=Mr,m=Er,Er=null,l!==null&&(Mr=null,m===null&&(m=[]),t!==null))for(P=0;P<l.length;P++)a=(0,l[P])(m),a!==void 0&&t.finished.finally(a);(Yi&3)!==0&&Nu(),qi(n),c=n.pendingLanes,(s&261930)!==0&&(c&42)!==0?n===Cu?jo++:(jo=0,Cu=n):(jo=0,Cu=null),Wo(0)}}function sv(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Co(n)))}function Nu(){return xr!==null&&(xr.skipTransition(),xr=null),wh(),Dh(),Uh(),Nh()}function Nh(){if(Ke!==5)return!1;var t=Ci,n=bh;bh=0;var a=Pt(Yi),s=yt.T,l=Tt.p;try{Tt.p=32>a?32:a,yt.T=null,a=Ah,Ah=null;var c=Ci,m=Yi;if(Ke=0,Ls=Ci=null,Yi=0,(Ue&6)!==0)throw Error(r(331));var T=Ue;if(Ue|=4,kg(c.current),Gg(c,c.current,m,a),Ue=T,Wo(0,!1),qe&&typeof qe.onPostCommitFiberRoot=="function")try{qe.onPostCommitFiberRoot(be,c)}catch{}return!0}finally{Tt.p=l,yt.T=s,sv(t,n)}}function rv(t,n,a){n=pi(a,n),n=Zf(t.stateNode,n,2),t=Ba(t,n,2),t!==null&&(R(t,2),qi(t))}function Pe(t,n,a){if(t.tag===3)rv(t,t,a);else for(;n!==null;){if(n.tag===3){rv(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(qa===null||!qa.has(s))){t=pi(a,t),a=ng(2),s=Ba(n,a,2),s!==null&&(ig(a,s,n,t),R(s,2),qi(s));break}}n=n.return}}function Lh(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new Hx;var l=new Set;s.set(n,l)}else l=s.get(n),l===void 0&&(l=new Set,s.set(n,l));l.has(a)||(Eh=!0,l.add(a),t=Wx.bind(null,t,n,a),n.then(t,t))}function Wx(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ve===t&&(Ee&a)===a&&((Je===4||Je===3&&(Ee&62914560)===Ee&&300>H()-bu)&&(Ue&2)===0?br(t,0):Tu|=a,Sr===Ee&&(Sr=0)),qi(t)}function ov(t,n){n===0&&(n=bl()),t=gs(t,n),t!==null&&(R(t,n),qi(t))}function Zx(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),ov(t,a)}function Kx(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),ov(t,a)}function Qx(t,n){return Gt(t,n)}var Rr=null,Cr=null,Oh=!1,Lu=!1,Ph=!1,Wa=0;function qi(t){t!==Cr&&t.next===null&&(Cr===null?Rr=Cr=t:Cr=Cr.next=t),Lu=!0,Oh||(Oh=!0,$x())}function Wo(t,n){if(!Ph&&Lu){Ph=!0;do for(var a=!1,s=Rr;s!==null;){if(t!==0){var l=s.pendingLanes;if(l===0)var c=0;else{var m=s.suspendedLanes,T=s.pingedLanes;c=(1<<31-Rn(42|t)+1)-1,c&=l&~(m&~T),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,fv(s,c))}else c=Ee,c=ta(s,s===Ve?c:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(c&3)===0||Ra(s,c)||(a=!0,fv(s,c));s=s.next}while(a);Ph=!1}}function Jx(){lv()}function lv(){Lu=Oh=!1;var t=0;Wa!==0&&cM()&&(t=Wa);for(var n=H(),a=null,s=Rr;s!==null;){var l=s.next,c=uv(s,n);c===0?(s.next=null,a===null?Rr=l:a.next=l,l===null&&(Cr=a)):(a=s,(t!==0||(c&3)!==0)&&(Lu=!0)),s=l}Ke!==0&&Ke!==5||Wo(t),Wa!==0&&(Wa=0)}function uv(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var m=31-Rn(c),T=1<<m,P=l[m];P===-1?((T&a)===0||(T&s)!==0)&&(l[m]=Fc(T,n)):P<=n&&(t.expiredLanes|=T),c&=~T}if(n=Ve,a=Ee,a=ta(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(Oe===2||Oe===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&ve(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ra(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&ve(s),Pt(a)){case 2:case 8:a=St;break;case 32:a=Ot;break;case 268435456:a=se;break;default:a=Ot}return s=cv.bind(null,t),a=Gt(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&ve(s),t.callbackPriority=2,t.callbackNode=null,2}function cv(t,n){if(Ke!==0&&Ke!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Nu()&&t.callbackNode!==a)return null;var s=Ee;return s=ta(t,t===Ve?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(Zg(t,s,n),uv(t,H()),t.callbackNode!=null&&t.callbackNode===a?cv.bind(null,t):null)}function fv(t,n){if(Nu())return null;Zg(t,n,!0)}function $x(){hM(function(){(Ue&6)!==0?Gt(ut,Jx):lv()})}function zh(){if(Wa===0){var t=Es;t===0&&(t=ds,ds<<=1,(ds&261888)===0&&(ds=256)),Wa=t}return Wa}function hv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:wl(t)}function tM(t,n,a,s,l){if(n==="submit"&&a&&a.stateNode===l){var c=hv((l[It]||null).action),m=s.submitter;m&&(n=(n=m[It]||null)?hv(n.formAction):m.getAttribute("formAction"),n!==null&&(c=n,m=null));var T=new Ll("action","action",null,s,l);t.push({event:T,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(Wa!==0){var P=new FormData(l,m);kf(a,{pending:!0,data:P,method:l.method,action:c},null,P)}}else typeof c=="function"&&(T.preventDefault(),P=new FormData(l,m),kf(a,{pending:!0,data:P,method:l.method,action:c},c,P))},currentTarget:l}]})}}for(var Ih=0;Ih<lf.length;Ih++){var Bh=lf[Ih],eM=Bh.toLowerCase(),nM=Bh[0].toUpperCase()+Bh.slice(1);Ti(eM,"on"+nM)}Ti(Bm,"onAnimationEnd"),Ti(Fm,"onAnimationIteration"),Ti(Hm,"onAnimationStart"),Ti("dblclick","onDoubleClick"),Ti("focusin","onFocus"),Ti("focusout","onBlur"),Ti(fx,"onTransitionRun"),Ti(hx,"onTransitionStart"),Ti(dx,"onTransitionCancel"),Ti(Gm,"onTransitionEnd"),On("onMouseEnter",["mouseout","mouseover"]),On("onMouseLeave",["mouseout","mouseover"]),On("onPointerEnter",["pointerout","pointerover"]),On("onPointerLeave",["pointerout","pointerover"]),wn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),wn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),wn("onBeforeInput",["compositionend","keypress","textInput","paste"]),wn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),wn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),wn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Zo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),iM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Zo));function dv(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],l=s.event;s=s.listeners;t:{var c=void 0;if(n)for(var m=s.length-1;0<=m;m--){var T=s[m],P=T.instance,q=T.currentTarget;if(T=T.listener,P!==c&&l.isPropagationStopped())break t;c=T,l.currentTarget=q;try{c(l)}catch(et){zl(et)}l.currentTarget=null,c=P}else for(m=0;m<s.length;m++){if(T=s[m],P=T.instance,q=T.currentTarget,T=T.listener,P!==c&&l.isPropagationStopped())break t;c=T,l.currentTarget=q;try{c(l)}catch(et){zl(et)}l.currentTarget=null,c=P}}}}function xe(t,n){var a=n[Le];a===void 0&&(a=n[Le]=new Set);var s=t+"__bubble";a.has(s)||(pv(n,t,2,!1),a.add(s))}function Fh(t,n,a){var s=0;n&&(s|=4),pv(a,t,s,n)}var Ou="_reactListening"+Math.random().toString(36).slice(2);function Hh(t){if(!t[Ou]){t[Ou]=!0,Ca.forEach(function(a){a!=="selectionchange"&&(iM.has(a)||Fh(a,!1,t),Fh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Ou]||(n[Ou]=!0,Fh("selectionchange",!1,n))}}function pv(t,n,a,s){switch(i0(n)){case 2:var l=ZM;break;case 8:l=KM;break;default:l=rd}a=l.bind(null,n,a,t),l=void 0,!jc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),s?l!==void 0?t.addEventListener(n,a,{capture:!0,passive:l}):t.addEventListener(n,a,!0):l!==void 0?t.addEventListener(n,a,{passive:l}):t.addEventListener(n,a,!1)}function Gh(t,n,a,s,l){var c=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var m=s.tag;if(m===3||m===4){var T=s.stateNode.containerInfo;if(T===l)break;if(m===4)for(m=s.return;m!==null;){var P=m.tag;if((P===3||P===4)&&m.stateNode.containerInfo===l)return;m=m.return}for(;T!==null;){if(m=ln(T),m===null)return;if(P=m.tag,P===5||P===6||P===26||P===27){s=c=m;continue t}T=T.parentNode}}s=s.return}pm(function(){var q=c,et=Yc(a),ht=[];t:{var V=Vm.get(t);if(V!==void 0){var tt=Ll,wt=t;switch(t){case"keypress":if(Ul(a)===0)break t;case"keydown":case"keyup":tt=GS;break;case"focusin":wt="focus",tt=Qc;break;case"focusout":wt="blur",tt=Qc;break;case"beforeblur":case"afterblur":tt=Qc;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":tt=gm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":tt=wS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":tt=qS;break;case Bm:case Fm:case Hm:tt=NS;break;case Gm:tt=WS;break;case"scroll":case"scrollend":tt=RS;break;case"wheel":tt=KS;break;case"copy":case"cut":case"paste":tt=OS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":tt=ym;break;case"submit":tt=kS;break;case"toggle":case"beforetoggle":tt=JS}var Xt=(n&4)!==0,ue=!Xt&&(t==="scroll"||t==="scrollend"),Y=Xt?V!==null?V+"Capture":null:V;Xt=[];for(var I=q,J;I!==null;){var ct=I;if(J=ct.stateNode,ct=ct.tag,ct!==5&&ct!==26&&ct!==27||J===null||Y===null||(ct=go(I,Y),ct!=null&&Xt.push(Ko(I,ct,J))),ue)break;I=I.return}0<Xt.length&&(V=new tt(V,wt,null,a,et),ht.push({event:V,listeners:Xt}))}}if((n&7)===0){t:{if(tt=t==="mouseover"||t==="pointerover",V=t==="mouseout"||t==="pointerout",tt&&a!==kc&&(wt=a.relatedTarget||a.fromElement)&&(ln(wt)||wt[pe]))break t;(V||tt)&&(wt=et.window===et?et:(tt=et.ownerDocument)?tt.defaultView||tt.parentWindow:window,V?(tt=a.relatedTarget||a.toElement,V=q,tt=tt?ln(tt):null,tt!==null&&(ue=f(tt),Xt=tt.tag,tt!==ue||Xt!==5&&Xt!==27&&Xt!==6)&&(tt=null)):(V=null,tt=q),V!==tt&&(Xt=gm,ct="onMouseLeave",Y="onMouseEnter",I="mouse",(t==="pointerout"||t==="pointerover")&&(Xt=ym,ct="onPointerLeave",Y="onPointerEnter",I="pointer"),ue=V==null?wt:un(V),J=tt==null?wt:un(tt),wt=new Xt(ct,I+"leave",V,a,et),wt.target=ue,wt.relatedTarget=J,ct=null,ln(et)===q&&(Xt=new Xt(Y,I+"enter",tt,a,et),Xt.target=J,Xt.relatedTarget=ue,ct=Xt),ue=ct,Xt=V&&tt?F(V,tt,aM):null,V!==null&&mv(ht,wt,V,Xt,!1),tt!==null&&ue!==null&&mv(ht,ue,tt,Xt,!0)))}t:{if(V=q?un(q):window,tt=V.nodeName&&V.nodeName.toLowerCase(),tt==="select"||tt==="input"&&V.type==="file")var Ht=Rm;else if(bm(V))if(Cm)Ht=lx;else{Ht=rx;var Te=sx}else tt=V.nodeName,!tt||tt.toLowerCase()!=="input"||V.type!=="checkbox"&&V.type!=="radio"?q&&Xc(q.elementType)&&(Ht=Rm):Ht=ox;if(Ht&&(Ht=Ht(t,q))){Am(ht,Ht,a,et);break t}Te&&Te(t,V,q)}switch(Te=q?un(q):window,t){case"focusin":(bm(Te)||Te.contentEditable==="true")&&(nr=Te,sf=q,bo=null);break;case"focusout":bo=sf=nr=null;break;case"mousedown":rf=!0;break;case"contextmenu":case"mouseup":case"dragend":rf=!1,zm(ht,a,et);break;case"selectionchange":if(cx)break;case"keydown":case"keyup":zm(ht,a,et)}var Kt;if($c)t:{switch(t){case"compositionstart":var ee="onCompositionStart";break t;case"compositionend":ee="onCompositionEnd";break t;case"compositionupdate":ee="onCompositionUpdate";break t}ee=void 0}else er?Em(t,a)&&(ee="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ee="onCompositionStart");ee&&(Sm&&a.locale!=="ko"&&(er||ee!=="onCompositionStart"?ee==="onCompositionEnd"&&er&&(Kt=mm()):(wa=et,Wc="value"in wa?wa.value:wa.textContent,er=!0)),Te=Pu(q,ee),0<Te.length&&(ee=new vm(ee,t,null,a,et),ht.push({event:ee,listeners:Te}),Kt?ee.data=Kt:(Kt=Tm(a),Kt!==null&&(ee.data=Kt)))),(Kt=tx?ex(t,a):nx(t,a))&&(ee=Pu(q,"onBeforeInput"),0<ee.length&&(Te=new vm("onBeforeInput","beforeinput",null,a,et),ht.push({event:Te,listeners:ee}),Te.data=Kt)),tM(ht,t,q,a,et)}dv(ht,n)})}function Ko(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Pu(t,n){for(var a=n+"Capture",s=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=go(t,a),l!=null&&s.unshift(Ko(t,l,c)),l=go(t,n),l!=null&&s.push(Ko(t,l,c))),t.tag===3)return s;t=t.return}return[]}function aM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function mv(t,n,a,s,l){for(var c=n._reactName,m=[];a!==null&&a!==s;){var T=a,P=T.alternate,q=T.stateNode;if(T=T.tag,P!==null&&P===s)break;T!==5&&T!==26&&T!==27||q===null||(P=q,l?(q=go(a,c),q!=null&&m.unshift(Ko(a,q,P))):l||(q=go(a,c),q!=null&&m.push(Ko(a,q,P)))),a=a.return}m.length!==0&&t.push({event:n,listeners:m})}var sM=/\r\n?/g,rM=/\u0000|\uFFFD/g;function _v(t){return(typeof t=="string"?t:""+t).replace(sM,`
`).replace(rM,"")}function gv(t,n){return n=_v(n),_v(t)===n}function ze(t,n,a,s,l,c){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||Js(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&Js(t,""+s);else return;break;case"className":Cl(t,"class",s);break;case"tabIndex":Cl(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Cl(t,a,s);break;case"style":hm(t,s,c);return;case"data":if(n!=="object"){Cl(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=wl(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&ze(t,n,"name",l.name,l,null),ze(t,n,"formEncType",l.formEncType,l,null),ze(t,n,"formMethod",l.formMethod,l,null),ze(t,n,"formTarget",l.formTarget,l,null)):(ze(t,n,"encType",l.encType,l,null),ze(t,n,"method",l.method,l,null),ze(t,n,"target",l.target,l,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=wl(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=zi);return;case"onScroll":s!=null&&xe("scroll",t);return;case"onScrollEnd":s!=null&&xe("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=wl(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":xe("beforetoggle",t),xe("toggle",t),Rl(t,"popover",s);break;case"xlinkActuate":ea(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":ea(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":ea(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":ea(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":ea(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":ea(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":ea(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":ea(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":ea(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Rl(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=bS.get(a)||a,Rl(t,a,s);else return}De=!0}function Vh(t,n,a,s,l,c){switch(a){case"style":hm(t,s,c);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")Js(t,s);else if(typeof s=="number"||typeof s=="bigint")Js(t,""+s);else return;break;case"onScroll":s!=null&&xe("scroll",t);return;case"onScrollEnd":s!=null&&xe("scrollend",t);return;case"onClick":s!=null&&(t.onclick=zi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ln.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),c=a.slice(2,l?a.length-7:void 0),n=t[It]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,l),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,s,l);break t}De=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):Rl(t,a,s)}return}De=!0}function bn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":xe("error",t),xe("load",t);var s=!1,l=!1,c;for(c in a)if(a.hasOwnProperty(c)){var m=a[c];if(m!=null)switch(c){case"src":s=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:ze(t,n,c,m,a,null)}}l&&ze(t,n,"srcSet",a.srcSet,a,null),s&&ze(t,n,"src",a.src,a,null);return;case"input":xe("invalid",t);var T=c=m=l=null,P=null,q=null;for(s in a)if(a.hasOwnProperty(s)){var et=a[s];if(et!=null)switch(s){case"name":l=et;break;case"type":m=et;break;case"checked":P=et;break;case"defaultChecked":q=et;break;case"value":c=et;break;case"defaultValue":T=et;break;case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(r(137,n));break;default:ze(t,n,s,et,a,null)}}lm(t,c,T,P,q,m,l,!1);return;case"select":xe("invalid",t),s=m=c=null;for(l in a)if(a.hasOwnProperty(l)&&(T=a[l],T!=null))switch(l){case"value":c=T;break;case"defaultValue":m=T;break;case"multiple":s=T;default:ze(t,n,l,T,a,null)}n=c,a=m,t.multiple=!!s,n!=null?Qs(t,!!s,n,!1):a!=null&&Qs(t,!!s,a,!0);return;case"textarea":xe("invalid",t),c=l=s=null;for(m in a)if(a.hasOwnProperty(m)&&(T=a[m],T!=null))switch(m){case"value":s=T;break;case"defaultValue":l=T;break;case"children":c=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(r(91));break;default:ze(t,n,m,T,a,null)}cm(t,s,l,c);return;case"option":for(P in a)if(a.hasOwnProperty(P)&&(s=a[P],s!=null))switch(P){case"selected":t.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:ze(t,n,P,s,a,null)}return;case"dialog":xe("beforetoggle",t),xe("toggle",t),xe("cancel",t),xe("close",t);break;case"iframe":case"object":xe("load",t);break;case"video":case"audio":for(s=0;s<Zo.length;s++)xe(Zo[s],t);break;case"image":xe("error",t),xe("load",t);break;case"details":xe("toggle",t);break;case"embed":case"source":case"link":xe("error",t),xe("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(q in a)if(a.hasOwnProperty(q)&&(s=a[q],s!=null))switch(q){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:ze(t,n,q,s,a,null)}return;default:if(Xc(n)){for(et in a)a.hasOwnProperty(et)&&(s=a[et],s!==void 0&&Vh(t,n,et,s,a,void 0));return}}for(T in a)a.hasOwnProperty(T)&&(s=a[T],s!=null&&ze(t,n,T,s,a,null))}var oM={};function lM(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,m=null,T=null,P=null,q=null,et=null;for(tt in a){var ht=a[tt];if(a.hasOwnProperty(tt)&&ht!=null)switch(tt){case"checked":break;case"value":break;case"defaultValue":P=ht;default:s.hasOwnProperty(tt)||ze(t,n,tt,null,s,ht)}}for(var V in s){var tt=s[V];if(ht=a[V],s.hasOwnProperty(V)&&(tt!=null||ht!=null))switch(V){case"type":tt!==ht&&(De=!0),c=tt;break;case"name":tt!==ht&&(De=!0),l=tt;break;case"checked":tt!==ht&&(De=!0),q=tt;break;case"defaultChecked":tt!==ht&&(De=!0),et=tt;break;case"value":tt!==ht&&(De=!0),m=tt;break;case"defaultValue":tt!==ht&&(De=!0),T=tt;break;case"children":case"dangerouslySetInnerHTML":if(tt!=null)throw Error(r(137,n));break;default:tt!==ht&&ze(t,n,V,tt,s,ht)}}Gc(t,m,T,P,q,et,c,l);return;case"select":tt=m=T=V=null;for(c in a)if(P=a[c],a.hasOwnProperty(c)&&P!=null)switch(c){case"value":break;case"multiple":tt=P;default:s.hasOwnProperty(c)||ze(t,n,c,null,s,P)}for(l in s)if(c=s[l],P=a[l],s.hasOwnProperty(l)&&(c!=null||P!=null))switch(l){case"value":c!==P&&(De=!0),V=c;break;case"defaultValue":c!==P&&(De=!0),T=c;break;case"multiple":c!==P&&(De=!0),m=c;default:c!==P&&ze(t,n,l,c,s,P)}n=T,a=m,s=tt,V!=null?Qs(t,!!a,V,!1):!!s!=!!a&&(n!=null?Qs(t,!!a,n,!0):Qs(t,!!a,a?[]:"",!1));return;case"textarea":tt=V=null;for(T in a)if(l=a[T],a.hasOwnProperty(T)&&l!=null&&!s.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:ze(t,n,T,null,s,l)}for(m in s)if(l=s[m],c=a[m],s.hasOwnProperty(m)&&(l!=null||c!=null))switch(m){case"value":l!==c&&(De=!0),V=l;break;case"defaultValue":l!==c&&(De=!0),tt=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(r(91));break;default:l!==c&&ze(t,n,m,l,s,c)}um(t,V,tt);return;case"option":for(var wt in a)if(V=a[wt],a.hasOwnProperty(wt)&&V!=null&&!s.hasOwnProperty(wt))switch(wt){case"selected":t.selected=!1;break;default:ze(t,n,wt,null,s,V)}for(P in s)if(V=s[P],tt=a[P],s.hasOwnProperty(P)&&V!==tt&&(V!=null||tt!=null))switch(P){case"selected":V!==tt&&(De=!0),t.selected=V&&typeof V!="function"&&typeof V!="symbol";break;default:ze(t,n,P,V,s,tt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Xt in a)V=a[Xt],a.hasOwnProperty(Xt)&&V!=null&&!s.hasOwnProperty(Xt)&&ze(t,n,Xt,null,s,V);for(q in s)if(V=s[q],tt=a[q],s.hasOwnProperty(q)&&V!==tt&&(V!=null||tt!=null))switch(q){case"children":case"dangerouslySetInnerHTML":if(V!=null)throw Error(r(137,n));break;default:ze(t,n,q,V,s,tt)}return;default:if(Xc(n)){for(var ue in a)V=a[ue],a.hasOwnProperty(ue)&&V!==void 0&&!s.hasOwnProperty(ue)&&Vh(t,n,ue,void 0,s,V);for(et in s)V=s[et],tt=a[et],!s.hasOwnProperty(et)||V===tt||V===void 0&&tt===void 0||Vh(t,n,et,V,s,tt);return}}for(var Y in a)V=a[Y],a.hasOwnProperty(Y)&&V!=null&&!s.hasOwnProperty(Y)&&ze(t,n,Y,null,s,V);for(ht in s)V=s[ht],tt=a[ht],!s.hasOwnProperty(ht)||V===tt||V==null&&tt==null||ze(t,n,ht,V,s,tt)}function vv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function uM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var l=a[s],c=l.transferSize,m=l.initiatorType,T=l.duration;if(c&&T&&vv(m)){for(m=0,T=l.responseEnd,s+=1;s<a.length;s++){var P=a[s],q=P.startTime;if(q>T)break;var et=P.transferSize,ht=P.initiatorType;et&&vv(ht)&&(P=P.responseEnd,m+=et*(P<T?1:(T-q)/(P-q)))}if(--s,n+=8*(c+m)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Xh=null,kh=null;function Qo(t){return t.nodeType===9?t:t.ownerDocument}function yv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Sv(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function xv(t,n,a,s){return a=Qo(a).createElement(t),a[Zt]=s,a[It]=n,bn(a,t,n),re(a),a}function Yh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var qh=null;function cM(){var t=window.event;return t&&t.type==="popstate"?t===qh?!1:(qh=t,!0):(qh=null,!1)}var jh=typeof setTimeout=="function"?setTimeout:void 0,fM=typeof clearTimeout=="function"?clearTimeout:void 0,Mv=typeof Promise=="function"?Promise:void 0,Ev=typeof requestAnimationFrame=="function"?requestAnimationFrame:jh,hM=typeof queueMicrotask=="function"?queueMicrotask:typeof Mv<"u"?function(t){return Mv.resolve(null).then(t).catch(dM)}:jh;function dM(t){setTimeout(function(){throw t})}function Za(t){return t==="head"}function Tv(t,n){var a=n,s=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(l),Pr(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")ed(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,ed(a);for(var c=a.firstChild;c;){var m=c.nextSibling,T=c.nodeName;c[kt]||T==="SCRIPT"||T==="STYLE"||T==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=m}}else a==="body"&&ed(t.ownerDocument.body);a=l}while(a);Pr(n)}function bv(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function Av(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var l=s=0;l<n.length;l++){var c=n[l];0<c.width&&0<c.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Rv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function pM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Wh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return pM(n,a,t)}function mM(t){return t.documentElement.clientHeight}function _M(t){this.addEventListener("load",t),this.addEventListener("error",t)}function gM(t,n,a,s,l,c,m,T,P){var q=n.nodeType===9?n:n.ownerDocument;try{var et=q.startViewTransition({update:function(){var V=q.defaultView,tt=V.navigation&&V.navigation.transition,wt=q.fonts.status;s();var Xt=[];if(wt==="loaded"&&(mM(q),q.fonts.status==="loading"&&Xt.push(q.fonts.ready)),wt=Xt.length,t!==null)for(var ue=t.suspenseyImages,Y=0,I=0;I<ue.length;I++){var J=ue[I];if(!J.complete){var ct=J.getBoundingClientRect();if(0<ct.bottom&&0<ct.right&&ct.top<V.innerHeight&&ct.left<V.innerWidth){if(Y+=Wv(J),Y>Bu){Xt.length=wt;break}J=new Promise(_M.bind(J)),Xt.push(J)}}}if(0<Xt.length)return V=Promise.race([Promise.all(Xt),new Promise(function(Ht){return setTimeout(Ht,500)})]).then(l,l),(tt?Promise.allSettled([tt.finished,V]):V).then(c,c);if(l(),tt)return tt.finished.then(c,c);c()},types:a});q.__reactViewTransition=et;var ht=[];return et.ready.then(function(){for(var V=q.documentElement.getAnimations({subtree:!0}),tt=0;tt<V.length;tt++){var wt=V[tt],Xt=wt.effect,ue=Xt.pseudoElement;if(ue!=null&&ue.startsWith("::view-transition")){ht.push(wt),wt=Xt.getKeyframes();for(var Y=ue=void 0,I=!0,J=0;J<wt.length;J++){var ct=wt[J],Ht=ct.width;if(ue===void 0)ue=Ht;else if(ue!==Ht){I=!1;break}if(Ht=ct.height,Y===void 0)Y=Ht;else if(Y!==Ht){I=!1;break}delete ct.width,delete ct.height,ct.transform==="none"&&delete ct.transform}I&&ue!==void 0&&Y!==void 0&&(Xt.setKeyframes(wt),I=getComputedStyle(Xt.target,Xt.pseudoElement),I.width!==ue||I.height!==Y)&&(I=wt[0],I.width=ue,I.height=Y,I=wt[wt.length-1],I.width=ue,I.height=Y,Xt.setKeyframes(wt))}}m()},function(V){q.__reactViewTransition===et&&(q.__reactViewTransition=null);try{if(typeof V=="object"&&V!==null)switch(V.name){case"InvalidStateError":(V.message==="View transition was skipped because document visibility state is hidden."||V.message==="Skipping view transition because document visibility state has become hidden."||V.message==="Skipping view transition because viewport size changed."||V.message==="Transition was aborted because of invalid state")&&(V=null)}V!==null&&P(V)}finally{s(),l(),m()}}),et.finished.finally(function(){for(var V=0;V<ht.length;V++)ht[V].cancel();q.__reactViewTransition===et&&(q.__reactViewTransition=null),T()}),et}catch{return s(),l(),m(),null}}function Os(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Os.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:z({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Os.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],l=0;l<a.length;l++){var c=a[l].effect;c!==null&&c.target===t&&c.pseudoElement===n&&s.push(a[l])}return s},Os.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Cv(t){return{name:t,group:new Os("group",t),imagePair:new Os("image-pair",t),old:new Os("old",t),new:new Os("new",t)}}function ri(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ri.prototype.addEventListener=function(t,n,a){var s=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(Dv(c,t,n,a)===-1){var m=this,T=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(T=function(P){m.removeEventListener(t,n,a),typeof n=="function"?n.call(this,P):n.handleEvent(P)}),s!==null&&(l=m.removeEventListener.bind(m,t,n,a),s.addEventListener("abort",l,{once:!0}),l=s.removeEventListener.bind(s,"abort",l)),s=wr(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:T,cleanup:l}),_(this._fragmentFiber.child,!1,vM,t,T,s)}this._eventListeners=c}};function vM(t,n,a,s){return y(t).addEventListener(n,a,s),!1}ri.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=Dv(s,t,n,a),n!==-1)){var l=s[n];a=l.attachedListener;var c=l.cleanup;l=wr(l.optionsOrUseCapture),_(this._fragmentFiber.child,!1,yM,t,a,l),s.splice(n,1),c!==null&&c()}};function yM(t,n,a,s){return y(t).removeEventListener(n,a,s),!1}function wr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function wv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Dv(t,n,a,s){if(t.length===0)return-1;s=wv(s);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===n&&c.listener===a&&wv(c.optionsOrUseCapture)===s)return l}return-1}ri.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=y(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var c=a[l];s.addEventListener(c.type,c.attachedListener,wr(c.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(l=0;l<a.length;l++)c=a[l],s.removeEventListener(c.type,c.attachedListener,wr(c.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},ri.prototype.focus=function(t){_(this._fragmentFiber.child,!0,Uv,t,void 0,void 0)};function Uv(t,n){return t.tag===6?!1:(t=y(t),UM(t,n))}ri.prototype.focusLast=function(t){var n=[];_(this._fragmentFiber.child,!0,Zh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Uv(n[a],t);a--);};function Zh(t,n){return n.push(t),!1}ri.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=y(t),t=Qo(t).activeElement,t!==null&&_(this._fragmentFiber.child,!1,SM,t,void 0,void 0))};function SM(t,n){return t.tag===6?!1:(t=y(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ri.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),_(this._fragmentFiber.child,!1,xM,t,void 0,void 0)};function xM(t,n){return t.tag===6||(t=y(t),n.observe(t)),!1}ri.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),_(this._fragmentFiber.child,!1,MM,t,void 0,void 0);for(var a=n=0;a<wi.length;a++){var s=wi[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):wi[n++]=s}wi.length=n}};function MM(t,n){return t.tag===6||(t=y(t),n.unobserve(t)),!1}var wi=[],Kh=!1;function EM(t,n,a){wi.push({fragmentInstance:t,observer:n,instance:a}),Kh||(Kh=!0,NM(function(){Kh=!1;var s=wi;wi=[];for(var l=0;l<s.length;l++){var c=s[l];c.observer.unobserve(c.instance)}}))}ri.prototype.getClientRects=function(){var t=[];return _(this._fragmentFiber.child,!1,TM,t,void 0,void 0),t};function TM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=y(t),n.push.apply(n,t.getClientRects());return!1}ri.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:y(n).getRootNode(t)},ri.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];_(this._fragmentFiber.child,!1,Zh,a,void 0,void 0);var s=y(n);if(a.length===0){if(a=s,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var l=s=a.compareDocumentPosition(t);return a===t?l=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=y(a).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=y(a[0]),l=y(a[a.length-1]);var c=M(this._fragmentFiber)?n.parentElement:s;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var m=n.compareDocumentPosition(t),T=l.compareDocumentPosition(t),P=m&Node.DOCUMENT_POSITION_CONTAINED_BY||T&Node.DOCUMENT_POSITION_CONTAINED_BY;return T=s&&c&&m&Node.DOCUMENT_POSITION_FOLLOWING&&T&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||c&&l===t||P||T?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:m,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||bM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function bM(t,n,a,s,l){var c=ln(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=n,n=x(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=F(a,c,nt),n===null?n=!1:(_(n,!0,L,c,a),c=S,S=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===s)&&(n=F(s,c,nt),n===null?n=!1:(_(n,!0,D,c,s),c=S,O=S=null,n=c!==null)),n):!1}function Nv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ri.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];_(this._fragmentFiber.child,!1,Zh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=E(this._fragmentFiber);if(s=a?s[1]||s[0]||x(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=y(s),Nv(t,a);return}if(s=y(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var l=n[s];l.tag===6?(l=y(l),Nv(l,a)):y(l).scrollIntoView(t),s+=a?-1:1}};function AM(t,n){return t=y(t),Lv(t,n),!1}function Lv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Ov(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.addEventListener(l.type,l.attachedListener,wr(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var m=0,T=0;T<wi.length;T++){var P=wi[T];(P.fragmentInstance!==n||P.observer!==c||P.instance!==t)&&(wi[m++]=P)}wi.length=m,c.observe(t)}),Lv(t,n))}function RM(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.removeEventListener(l.type,l.attachedListener,wr(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?EM(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Qh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Qh(a),Ae(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function CM(t,n,a,s){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[kt])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=yi(t.nextSibling),t===null)break}return null}function wM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=yi(t.nextSibling),t===null))return null;return t}function Pv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=yi(t.nextSibling),t===null))return null;return t}function Jh(t){return t.data==="$?"||t.data==="$~"}function $h(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function DM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function yi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var td=null;function zv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return yi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Iv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function UM(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function NM(t){Ev(function(){Ev(function(n){return t(n)})})}function Bv(t,n,a){switch(n=Qo(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function Fv(t,n,a){for(var s in a){var l=a[s];a.hasOwnProperty(s)&&l!=null&&ze(t,n,s,null,oM,l)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===zi&&(t.onclick=null),Ae(t)}function ed(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ae(t)}var Si=new Map,Hv=new Set;function Jo(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var pa=Tt.d;Tt.d={f:LM,r:OM,D:PM,C:zM,L:IM,m:BM,X:HM,S:FM,M:GM};function LM(){var t=pa.f(),n=wu();return t||n}function OM(t){var n=Qn(t);n!==null&&n.tag===5&&n.type==="form"?V_(n):pa.r(t)}var Dr=typeof document>"u"?null:document;function Gv(t,n,a){var s=Dr;if(s&&typeof n=="string"&&n){var l=hi(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),Hv.has(l)||(Hv.add(l),t={rel:t,crossOrigin:a,href:n},s.querySelector(l)===null&&(n=s.createElement("link"),bn(n,"link",t),re(n),s.head.appendChild(n)))}}function PM(t){pa.D(t),Gv("dns-prefetch",t,null)}function zM(t,n){pa.C(t,n),Gv("preconnect",t,n)}function IM(t,n,a){pa.L(t,n,a);var s=Dr;if(s&&t&&n){var l='link[rel="preload"][as="'+hi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+hi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+hi(a.imageSizes)+'"]')):l+='[href="'+hi(t)+'"]';var c=l;switch(n){case"style":c=Ur(t);break;case"script":c=Nr(t)}if(!(Si.has(c)||(t=z({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Si.set(c,t),s.querySelector(l)!==null||n==="style"&&s.querySelector($o(c))||n==="script"&&s.querySelector(tl(c))))){var m=s.createElement("link");bn(m,"link",t),n==="style"&&(m[Vn]=!0,m.onload=m.onerror=function(){Jn(m)}),re(m),s.head.appendChild(m)}}}function BM(t,n){pa.m(t,n);var a=Dr;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+hi(s)+'"][href="'+hi(t)+'"]',c=l;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Nr(t)}if(!Si.has(c)&&(t=z({rel:"modulepreload",href:t},n),Si.set(c,t),a.querySelector(l)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(tl(c)))return}s=a.createElement("link"),bn(s,"link",t),re(s),a.head.appendChild(s)}}}function FM(t,n,a){pa.S(t,n,a);var s=Dr;if(s&&t){var l=fi(s).hoistableStyles,c=Ur(t);n=n||"default";var m=l.get(c);if(!m){var T={loading:0,preload:null};if(m=s.querySelector($o(c)))T.loading=5;else{t=z({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Si.get(c))&&nd(t,a);var P=m=s.createElement("link");re(P),bn(P,"link",t),P._p=new Promise(function(q,et){P.onload=q,P.onerror=et}),P.addEventListener("load",function(){T.loading|=1}),P.addEventListener("error",function(){T.loading|=2}),T.loading|=4,zu(m,n,s)}m={type:"stylesheet",instance:m,count:1,state:T},l.set(c,m)}}}function HM(t,n){pa.X(t,n);var a=Dr;if(a&&t){var s=fi(a).hoistableScripts,l=Nr(t),c=s.get(l);c||(c=a.querySelector(tl(l)),c||(t=z({src:t,async:!0},n),(n=Si.get(l))&&id(t,n),c=a.createElement("script"),re(c),bn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(l,c))}}function GM(t,n){pa.M(t,n);var a=Dr;if(a&&t){var s=fi(a).hoistableScripts,l=Nr(t),c=s.get(l);c||(c=a.querySelector(tl(l)),c||(t=z({src:t,async:!0,type:"module"},n),(n=Si.get(l))&&id(t,n),c=a.createElement("script"),re(c),bn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},s.set(l,c))}}function Vv(t,n,a,s){var l=(l=N.current)?Jo(l):null;if(!l)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Ur(a.href),n=fi(l).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Ur(a.href);var c=fi(l).hoistableStyles,m=c.get(t);if(m||(l=l.ownerDocument||l,m={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,m),(c=l.querySelector($o(t)))?c._p||(m.instance=c,m.state.loading=5):(c=Si.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Si.set(t,c)),VM(l,t,c,m.state))),n&&s===null)throw Error(r(528,""));return m}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Nr(a),n=fi(l).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Ur(t){return'href="'+hi(t)+'"'}function $o(t){return'link[rel="stylesheet"]['+t+"]"}function Xv(t){return z({},t,{"data-precedence":t.precedence,precedence:null})}function VM(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Vn]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[Vn]=!0,n.onload=n.onerror=Jn.bind(null,n),bn(n,"link",a),re(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Nr(t){return'[src="'+hi(t)+'"]'}function tl(t){return"script[async]"+t}function kv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+hi(a.href)+'"]');if(s)return n.instance=s,re(s),s;var l=z({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),re(s),bn(s,"style",l),zu(s,a.precedence,t),n.instance=s;case"stylesheet":l=Ur(a.href);var c=t.querySelector($o(l));if(c)return n.state.loading|=4,n.instance=c,re(c),c;s=Xv(a),(l=Si.get(l))&&nd(s,l),c=(t.ownerDocument||t).createElement("link"),re(c);var m=c;return m._p=new Promise(function(T,P){m.onload=T,m.onerror=P}),bn(c,"link",s),n.state.loading|=4,zu(c,a.precedence,t),n.instance=c;case"script":return c=Nr(a.src),(l=t.querySelector(tl(c)))?(n.instance=l,re(l),l):(s=a,(l=Si.get(c))&&(s=z({},a),id(s,l)),t=t.ownerDocument||t,l=t.createElement("script"),re(l),bn(l,"link",s),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,zu(s,a.precedence,t));return n.instance}function zu(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=s.length?s[s.length-1]:null,c=l,m=0;m<s.length;m++){var T=s[m];if(T.dataset.precedence===n)c=T;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function nd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function id(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Iu=null;function Yv(t,n,a){if(Iu===null){var s=new Map,l=Iu=new Map;l.set(a,s)}else l=Iu,s=l.get(a),s||(s=new Map,l.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var c=a[l];if(!(c[kt]||c[Zt]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var m=c.getAttribute(n)||"";m=t+m;var T=s.get(m);T?T.push(c):s.set(m,[c])}}return s}function ad(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function XM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function qv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function jv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Wv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Zv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Wv(n),t.suspenseyImages.push(n)),t=qM.bind(t),n.decode().then(t,t))}function kM(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=Ur(s.href),c=n.querySelector($o(l));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=el.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,re(c);return}c=n.ownerDocument||n,s=Xv(s),(l=Si.get(l))&&nd(s,l),c=c.createElement("link"),re(c);var m=c;m._p=new Promise(function(T,P){m.onload=T,m.onerror=P}),bn(c,"link",s),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=el.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Bu=0;function YM(t,n){return t.stylesheets&&t.count===0&&Hu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&Hu(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&Bu===0&&(Bu=62500*uM());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Hu(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Bu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(l)}}:null}function Kv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Hu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function el(){this.count--,Kv(this)}function qM(){this.imgCount--,Kv(this)}var Fu=null;function Hu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Fu=new Map,n.forEach(jM,t),Fu=null,el.call(t))}function jM(t,n){if(!(n.state.loading&4)){var a=Fu.get(t);if(a)var s=a.get(null);else{a=new Map,Fu.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var m=l[c];(m.nodeName==="LINK"||m.getAttribute("media")!=="not all")&&(a.set(m.dataset.precedence,m),s=m)}s&&a.set(null,s)}l=n.instance,m=l.getAttribute("data-precedence"),c=a.get(m)||s,c===s&&a.set(null,l),a.set(m,l),this.count++,s=el.bind(this),l.addEventListener("load",s),l.addEventListener("error",s),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Lr={$$typeof:dt,Provider:null,Consumer:null,_currentValue:ge,_currentValue2:ge,_threadCount:0};function WM(t,n,a,s,l,c,m,T,P){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=_o(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=_o(0),this.hiddenUpdates=_o(null),this.identifierPrefix=s,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=m,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=P,this.transitionTypes=null,this.incompleteTransitions=new Map}function Qv(t,n,a,s,l,c,m,T,P,q,et,ht){return t=new WM(t,n,a,m,P,q,et,ht,T),n=1,c===!0&&(n|=24),c=Xn(3,null,null,n),t.current=c,c.stateNode=t,n=yf(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:s,isDehydrated:a,cache:n},Ef(c),t}function Jv(t){return t?(t=sr,t):sr}function $v(t,n,a,s,l,c){l=Jv(l),s.context===null?s.context=l:s.pendingContext=l,s=Ia(n),s.payload={element:a},c=c===void 0?null:c,c!==null&&(s.callback=c),a=Ba(t,s,n),a!==null&&(jn(a,t,n),No(a,t,n))}function t0(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function sd(t,n){t0(t,n),(t=t.alternate)&&t0(t,n)}function e0(t){if(t.tag===13||t.tag===31){var n=gs(t,67108864);n!==null&&jn(n,t,67108864),sd(t,67108864)}}function n0(t){if(t.tag===13||t.tag===31){var n=si();n=At(n);var a=gs(t,n);a!==null&&jn(a,t,n),sd(t,n)}}var Or=!0;function ZM(t,n,a,s){var l=yt.T;yt.T=null;var c=Tt.p;try{Tt.p=2,rd(t,n,a,s)}finally{Tt.p=c,yt.T=l}}function KM(t,n,a,s){var l=yt.T;yt.T=null;var c=Tt.p;try{Tt.p=8,rd(t,n,a,s)}finally{Tt.p=c,yt.T=l}}function rd(t,n,a,s){if(Or){var l=od(s);if(l===null)Gh(t,n,s,Gu,a),a0(t,s);else if(JM(l,t,n,a,s))s.stopPropagation();else if(a0(t,s),n&4&&-1<QM.indexOf(t)){for(;l!==null;){var c=Qn(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var m=Pi(c.pendingLanes);if(m!==0){var T=c;for(T.pendingLanes|=2,T.entangledLanes|=2;m;){var P=1<<31-Rn(m);T.entanglements[1]|=P,m&=~P}qi(c),(Ue&6)===0&&(Au=H()+500,Wo(0))}}break;case 31:case 13:T=gs(c,2),T!==null&&jn(T,c,2),wu(),sd(c,2)}if(c=od(s),c===null&&Gh(t,n,s,Gu,a),c===l)break;l=c}l!==null&&s.stopPropagation()}else Gh(t,n,s,null,a)}}function od(t){return t=Yc(t),ld(t)}var Gu=null;function ld(t){if(Gu=null,t=ln(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Gu=t,null}function i0(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Lt()){case ut:return 2;case St:return 8;case Ot:case Bt:return 32;case se:return 268435456;default:return 32}default:return 32}}var ud=!1,Ka=null,Qa=null,Ja=null,nl=new Map,il=new Map,$a=[],QM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function a0(t,n){switch(t){case"focusin":case"focusout":Ka=null;break;case"dragenter":case"dragleave":Qa=null;break;case"mouseover":case"mouseout":Ja=null;break;case"pointerover":case"pointerout":nl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":il.delete(n.pointerId)}}function al(t,n,a,s,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:c,targetContainers:[l]},n!==null&&(n=Qn(n),n!==null&&e0(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function JM(t,n,a,s,l){switch(n){case"focusin":return Ka=al(Ka,t,n,a,s,l),!0;case"dragenter":return Qa=al(Qa,t,n,a,s,l),!0;case"mouseover":return Ja=al(Ja,t,n,a,s,l),!0;case"pointerover":var c=l.pointerId;return nl.set(c,al(nl.get(c)||null,t,n,a,s,l)),!0;case"gotpointercapture":return c=l.pointerId,il.set(c,al(il.get(c)||null,t,n,a,s,l)),!0}return!1}function s0(t){var n=ln(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,qt(t.priority,function(){n0(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,qt(t.priority,function(){n0(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Vu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=od(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);kc=s,a.target.dispatchEvent(s),kc=null}else return n=Qn(a),n!==null&&e0(n),t.blockedOn=a,!1;n.shift()}return!0}function r0(t,n,a){Vu(t)&&a.delete(n)}function $M(){ud=!1,Ka!==null&&Vu(Ka)&&(Ka=null),Qa!==null&&Vu(Qa)&&(Qa=null),Ja!==null&&Vu(Ja)&&(Ja=null),nl.forEach(r0),il.forEach(r0)}function Xu(t,n){t.blockedOn===n&&(t.blockedOn=null,ud||(ud=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,$M)))}var ku=null;function o0(t){ku!==t&&(ku=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){ku===t&&(ku=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],l=t[n+2];if(typeof s!="function"){if(ld(s||a)===null)continue;break}var c=Qn(a);c!==null&&(t.splice(n,3),n-=3,kf(c,{pending:!0,data:l,method:a.method,action:s},s,l))}}))}function Pr(t){function n(P){return Xu(P,t)}Ka!==null&&Xu(Ka,t),Qa!==null&&Xu(Qa,t),Ja!==null&&Xu(Ja,t),nl.forEach(n),il.forEach(n);for(var a=0;a<$a.length;a++){var s=$a[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<$a.length&&(a=$a[0],a.blockedOn===null);)s0(a),a.blockedOn===null&&$a.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var l=a[s],c=a[s+1],m=l[It]||null;if(typeof c=="function")m||o0(a);else if(m){var T=null;if(c&&c.hasAttribute("formAction")){if(l=c,m=c[It]||null)T=m.formAction;else if(ld(l)!==null)continue}else T=m.action;typeof T=="function"?a[s+1]=T:(a.splice(s,3),s-=3),o0(a)}}}function l0(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(m){return l=m})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function cd(t){this._internalRoot=t}Yu.prototype.render=cd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=si();$v(a,s,t,n,null,null)},Yu.prototype.unmount=cd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;$v(t.current,2,null,t,null,null),wu(),n[pe]=null}};function Yu(t){this._internalRoot=t}Yu.prototype.unstable_scheduleHydration=function(t){if(t){var n=Yt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<$a.length&&n!==0&&n<$a[a].priority;a++);$a.splice(a,0,t),a===0&&s0(t)}};var u0=e.version;if(u0!=="19.3.1")throw Error(r(527,u0,"19.3.1"));Tt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=g(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var tE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:yt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var qu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!qu.isDisabled&&qu.supportsFiber)try{be=qu.inject(tE),qe=qu}catch{}}return rl.createRoot=function(t,n){if(!u(t))throw Error(r(299));var a=!1,s="",l=J_,c=$_,m=tg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(m=n.onRecoverableError)),n=Qv(t,1,!1,null,null,a,s,null,l,c,m,l0),t[pe]=n.current,Hh(t),new cd(n)},rl.hydrateRoot=function(t,n,a){if(!u(t))throw Error(r(299));var s=!1,l="",c=J_,m=$_,T=tg,P=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(m=a.onCaughtError),a.onRecoverableError!==void 0&&(T=a.onRecoverableError),a.formState!==void 0&&(P=a.formState)),n=Qv(t,1,!0,n,a??null,s,l,P,c,m,T,l0),n.context=Jv(null),a=n.current,s=si(),s=At(s),l=Ia(s),l.callback=null,Ba(a,l,s),a=s,n.current.lanes=a,R(n,a),qi(n),t[pe]=n.current,Hh(t),new Yu(n)},rl.version="19.3.1",rl}var y0;function cE(){if(y0)return dd.exports;y0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),dd.exports=uE(),dd.exports}var fE=cE();function Lc(){return Date.now().toString(36)+Math.random().toString(36).slice(2,8)}function Xp(o,e,i){return`${o}|${e}|${i}`}function xc(o,e){return o.name||`X${e+1}`}function Mc(o,e){return o.name||`Y${e+1}`}function Kr(o,e){return o.name||`Z${e+1}`}function gd(o,e,i){return Object.keys(o.cells).some(r=>r.split("|")[e]===i)}function kp(o,e,i){return Object.fromEntries(Object.entries(o).filter(([r])=>r.split("|")[e]!==i))}function zy(o){return{...o,rows:[...o.rows,{id:Lc()}]}}function Iy(o){return{...o,columns:[...o.columns,{id:Lc(),name:""}]}}function ml(o){return{...o,layers:[...o.layers,{id:Lc(),name:""}]}}function hE(o,e){return{...o,rows:o.rows.filter(i=>i.id!==e),cells:kp(o.cells,0,e)}}function dE(o,e){return{...o,columns:o.columns.filter(i=>i.id!==e),cells:kp(o.cells,1,e)}}function pE(o,e){return{...o,layers:o.layers.filter(i=>i.id!==e),cells:kp(o.cells,2,e)}}function S0(o,e,i){return{...o,columns:o.columns.map(r=>r.id===e?{...r,name:i}:r)}}function x0(o,e,i){return{...o,rows:o.rows.map(r=>r.id===e?{...r,name:i}:r)}}function mE(o,e,i){return{...o,layers:o.layers.map(r=>r.id===e?{...r,name:i}:r)}}function By(o,e,i){const{[e]:r,...u}=o.cells;return i!==""&&(u[e]=i),{...o,cells:u}}function M0(){let o={columns:[],rows:[],layers:[],cells:{}};for(let e=0;e<3;e++)o=ml(zy(Iy(o)));return o}const Fy="cubrix",vl="tables",Hy="cube",_E="main";let E0;const $d=new BroadcastChannel(Fy);function gE(o){return $d.addEventListener("message",o),()=>$d.removeEventListener("message",o)}function Gy(){return E0??(E0=new Promise((o,e)=>{const i=indexedDB.open(Fy,1);i.onupgradeneeded=()=>i.result.createObjectStore(vl),i.onsuccess=()=>o(i.result),i.onerror=()=>e(i.error)})),E0}async function T0(o){const e=await Gy();return new Promise((i,r)=>{const u=e.transaction(vl).objectStore(vl).get(o);u.onsuccess=()=>i(u.result),u.onerror=()=>r(u.error)})}function vE(o){var r;let e={columns:o.columns,rows:o.rows.map(({id:u})=>({id:u})),layers:[],cells:{}};e=ml(ml(ml(e)));const i=((r=e.layers[0])==null?void 0:r.id)??Lc();for(const u of o.rows)for(const[f,h]of Object.entries(u.cells))h!==""&&(e.cells[Xp(u.id,f,i)]=h);return e}async function b0(){const o=await T0(Hy);if(o)return o;const e=await T0(_E);return e&&vE(e)}async function yE(o){const e=await Gy();return new Promise((i,r)=>{const u=e.transaction(vl,"readwrite");u.objectStore(vl).put(o,Hy),u.oncomplete=()=>{$d.postMessage("saved"),i()},u.onabort=()=>r(u.error)})}const vd=-1,yd=-1,SE=6;function xE({table:o,onChange:e}){const i=$e.useRef(null),r=$e.useRef(""),[u,f]=$e.useState(""),h=Math.max(0,o.layers.findIndex(M=>M.id===u)),d=o.layers[h],p=o.layers.length,g=Array.from({length:Math.min(p-1,SE)},(M,E)=>(h+E+1)%p);function v(M,E){var y;const b=(y=i.current)==null?void 0:y.querySelector(`[data-cell="${M}:${E}"]`);return b?(b.focus(),b.select(),!0):!1}function _(M,E,b,y){if(M.nativeEvent.isComposing||M.keyCode===229||M.altKey||M.ctrlKey||M.metaKey)return;const S=M.currentTarget;let O=!1;if(M.key==="Escape")y(r.current);else if(M.key==="Tab")!M.shiftKey&&E!==vd&&b===o.columns.length-1&&(O=v(E+1,yd));else{if(M.shiftKey&&M.key!=="Enter")return;if(M.key==="Enter")O=v(E+(M.shiftKey?-1:1),b);else if(M.key==="ArrowUp")O=v(E-1,b);else if(M.key==="ArrowDown")O=v(E+1,b);else if(M.key==="ArrowLeft"||M.key==="ArrowRight"){const L=M.key==="ArrowLeft",{selectionStart:D,selectionEnd:nt,value:F}=S,z=D===0&&nt===F.length,G=D===nt&&D===(L?0:F.length);(z||G)&&(O=v(E,b+(L?-1:1)))}}O&&M.preventDefault()}function x(M,E){return!M||window.confirm(`${E}의 내용이 삭제됩니다. 삭제할까요?`)}return _t.jsxs("div",{ref:i,children:[_t.jsxs("div",{className:"layer-bar",children:[_t.jsxs("div",{className:"layer-list",role:"group","aria-label":"Z 선택",children:[o.layers.map((M,E)=>_t.jsx("button",{type:"button",className:"chip","aria-pressed":M.id===d.id,onClick:()=>f(M.id),children:Kr(M,E)},M.id)),_t.jsx("button",{type:"button",className:"chip",onClick:()=>{const M=ml(o);e(M),f(M.layers[M.layers.length-1].id)},children:"+ Z"})]}),_t.jsxs("div",{className:"layer-tools",children:[_t.jsx("input",{"aria-label":"현재 Z 이름",placeholder:`Z${h+1} 이름`,value:d.name,onChange:M=>e(mE(o,d.id,M.target.value))}),_t.jsx("button",{type:"button",disabled:p===1,onClick:()=>{const M=Kr(d,h);x(d.name!==""||gd(o,2,d.id),M)&&e(pE(o,d.id))},children:"Z 삭제"})]})]}),_t.jsx("div",{className:"table-scroll",children:_t.jsxs("div",{className:"cube",style:{"--depth":g.length},children:[g.map((M,E)=>({layer:o.layers[M],layerIndex:M,depth:E+1})).reverse().map(({layer:M,layerIndex:E,depth:b})=>_t.jsx("button",{type:"button",className:"sheet",style:{"--level":b},"aria-label":`${Kr(M,E)}을 앞으로`,tabIndex:-1,onClick:()=>f(M.id),children:_t.jsx("span",{children:Kr(M,E)})},M.id)),_t.jsx("div",{className:"front",children:_t.jsxs("table",{children:[_t.jsx("thead",{children:_t.jsxs("tr",{children:[_t.jsx("th",{className:"row-head",scope:"col","aria-label":"Y 이름"}),o.columns.map((M,E)=>_t.jsx("th",{scope:"col",children:_t.jsxs("div",{className:"column-head",children:[_t.jsx("input",{"data-cell":`${vd}:${E}`,"aria-label":`X${E+1} 이름`,placeholder:`X${E+1}`,value:M.name,onFocus:()=>r.current=M.name,onChange:b=>e(S0(o,M.id,b.target.value)),onKeyDown:b=>_(b,vd,E,y=>e(S0(o,M.id,y)))}),_t.jsx("button",{type:"button",className:"remove","aria-label":`${xc(M,E)} 삭제`,title:"X 삭제",disabled:o.columns.length===1,onClick:()=>{const b=M.name!==""||gd(o,1,M.id);x(b,xc(M,E))&&e(dE(o,M.id))},children:"×"})]})},M.id)),_t.jsx("th",{className:"add-column",children:_t.jsx("button",{type:"button","aria-label":"X 추가",title:"X 추가",onClick:()=>e(Iy(o)),children:"+X"})})]})}),_t.jsx("tbody",{children:o.rows.map((M,E)=>_t.jsxs("tr",{children:[_t.jsx("th",{className:"row-head",scope:"row",children:_t.jsxs("div",{className:"column-head",children:[_t.jsx("input",{"data-cell":`${E}:${yd}`,"aria-label":`Y${E+1} 이름`,placeholder:`Y${E+1}`,value:M.name??"",onFocus:()=>r.current=M.name??"",onChange:b=>e(x0(o,M.id,b.target.value)),onKeyDown:b=>_(b,E,yd,y=>e(x0(o,M.id,y)))}),_t.jsx("button",{type:"button",className:"remove","aria-label":`${Mc(M,E)} 삭제`,title:"Y 삭제",disabled:o.rows.length===1,onClick:()=>{const b=!!M.name||gd(o,0,M.id);x(b,Mc(M,E))&&e(hE(o,M.id))},children:"×"})]})}),o.columns.map((b,y)=>{const S=Xp(M.id,b.id,d.id),O=o.cells[S]??"",L=D=>e(By(o,S,D));return _t.jsx("td",{children:_t.jsx("input",{"data-cell":`${E}:${y}`,"aria-label":`${Kr(d,h)} ${Mc(M,E)} ${xc(b,y)}`,value:O,onFocus:()=>r.current=O,onChange:D=>L(D.target.value),onKeyDown:D=>_(D,E,y,L)})},`${d.id}:${b.id}`)}),_t.jsx("td",{className:"add-column"})]},M.id))})]})})]})}),_t.jsx("button",{type:"button",className:"add-row",onClick:()=>e(zy(o)),children:"+ Y"})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Yp="170",$r={ROTATE:0,DOLLY:1,PAN:2},Qr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ME=0,A0=1,EE=2,Vy=1,TE=2,Sa=3,fs=0,Kn=1,xa=2,us=0,to=1,R0=2,C0=3,w0=4,bE=5,Vs=100,AE=101,RE=102,CE=103,wE=104,DE=200,UE=201,NE=202,LE=203,tp=204,ep=205,OE=206,PE=207,zE=208,IE=209,BE=210,FE=211,HE=212,GE=213,VE=214,np=0,ip=1,ap=2,io=3,sp=4,rp=5,op=6,lp=7,Xy=0,XE=1,kE=2,cs=0,YE=1,qE=2,jE=3,WE=4,ZE=5,KE=6,QE=7,ky=300,ao=301,so=302,up=303,cp=304,Oc=306,fp=1e3,ks=1001,hp=1002,Oi=1003,JE=1004,ju=1005,Wi=1006,Sd=1007,Ys=1008,ba=1009,Yy=1010,qy=1011,yl=1012,qp=1013,js=1014,Ma=1015,Sl=1016,jp=1017,Wp=1018,ro=1020,jy=35902,Wy=1021,Zy=1022,Li=1023,Ky=1024,Qy=1025,eo=1026,oo=1027,Jy=1028,Zp=1029,$y=1030,Kp=1031,Qp=1033,Ec=33776,Tc=33777,bc=33778,Ac=33779,dp=35840,pp=35841,mp=35842,_p=35843,gp=36196,vp=37492,yp=37496,Sp=37808,xp=37809,Mp=37810,Ep=37811,Tp=37812,bp=37813,Ap=37814,Rp=37815,Cp=37816,wp=37817,Dp=37818,Up=37819,Np=37820,Lp=37821,Rc=36492,Op=36494,Pp=36495,tS=36283,zp=36284,Ip=36285,Bp=36286,$E=3200,tT=3201,eS=0,eT=1,ls="",ui="srgb",uo="srgb-linear",Pc="linear",Fe="srgb",zr=7680,D0=519,nT=512,iT=513,aT=514,nS=515,sT=516,rT=517,oT=518,lT=519,U0=35044,N0="300 es",Ea=2e3,wc=2001;class Ks{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){if(this._listeners===void 0)return;const u=this._listeners[e];if(u!==void 0){const f=u.indexOf(i);f!==-1&&u.splice(f,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const u=r.slice(0);for(let f=0,h=u.length;f<h;f++)u[f].call(this,e);e.target=null}}}const Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_l=Math.PI/180,Fp=180/Math.PI;function xl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Un[o&255]+Un[o>>8&255]+Un[o>>16&255]+Un[o>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[i&63|128]+Un[i>>8&255]+"-"+Un[i>>16&255]+Un[i>>24&255]+Un[r&255]+Un[r>>8&255]+Un[r>>16&255]+Un[r>>24&255]).toLowerCase()}function Hn(o,e,i){return Math.max(e,Math.min(i,o))}function uT(o,e){return(o%e+e)%e}function xd(o,e,i){return(1-i)*o+i*e}function ol(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Wn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const cT={DEG2RAD:_l};class ce{constructor(e=0,i=0){ce.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,u=e.elements;return this.x=u[0]*i+u[3]*r+u[6],this.y=u[1]*i+u[4]*r+u[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Hn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),u=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*r-h*u+e.x,this.y=f*u+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fe{constructor(e,i,r,u,f,h,d,p,g){fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,u,f,h,d,p,g)}set(e,i,r,u,f,h,d,p,g){const v=this.elements;return v[0]=e,v[1]=u,v[2]=d,v[3]=i,v[4]=f,v[5]=p,v[6]=r,v[7]=h,v[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,u=i.elements,f=this.elements,h=r[0],d=r[3],p=r[6],g=r[1],v=r[4],_=r[7],x=r[2],M=r[5],E=r[8],b=u[0],y=u[3],S=u[6],O=u[1],L=u[4],D=u[7],nt=u[2],F=u[5],z=u[8];return f[0]=h*b+d*O+p*nt,f[3]=h*y+d*L+p*F,f[6]=h*S+d*D+p*z,f[1]=g*b+v*O+_*nt,f[4]=g*y+v*L+_*F,f[7]=g*S+v*D+_*z,f[2]=x*b+M*O+E*nt,f[5]=x*y+M*L+E*F,f[8]=x*S+M*D+E*z,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],v=e[8];return i*h*v-i*d*g-r*f*v+r*d*p+u*f*g-u*h*p}invert(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],v=e[8],_=v*h-d*g,x=d*p-v*f,M=g*f-h*p,E=i*_+r*x+u*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/E;return e[0]=_*b,e[1]=(u*g-v*r)*b,e[2]=(d*r-u*h)*b,e[3]=x*b,e[4]=(v*i-u*p)*b,e[5]=(u*f-d*i)*b,e[6]=M*b,e[7]=(r*p-g*i)*b,e[8]=(h*i-r*f)*b,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,u,f,h,d){const p=Math.cos(f),g=Math.sin(f);return this.set(r*p,r*g,-r*(p*h+g*d)+h+e,-u*g,u*p,-u*(-g*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Md.makeScale(e,i)),this}rotate(e){return this.premultiply(Md.makeRotation(-e)),this}translate(e,i){return this.premultiply(Md.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let u=0;u<9;u++)if(i[u]!==r[u])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Md=new fe;function iS(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Dc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function fT(){const o=Dc("canvas");return o.style.display="block",o}const L0={};function dl(o){o in L0||(L0[o]=!0,console.warn(o))}function hT(o,e,i){return new Promise(function(r,u){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}function dT(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function pT(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const we={enabled:!0,workingColorSpace:uo,spaces:{},convert:function(o,e,i){return this.enabled===!1||e===i||!e||!i||(this.spaces[e].transfer===Fe&&(o.r=Ta(o.r),o.g=Ta(o.g),o.b=Ta(o.b)),this.spaces[e].primaries!==this.spaces[i].primaries&&(o.applyMatrix3(this.spaces[e].toXYZ),o.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===Fe&&(o.r=no(o.r),o.g=no(o.g),o.b=no(o.b))),o},fromWorkingColorSpace:function(o,e){return this.convert(o,this.workingColorSpace,e)},toWorkingColorSpace:function(o,e){return this.convert(o,e,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===ls?Pc:this.spaces[o].transfer},getLuminanceCoefficients:function(o,e=this.workingColorSpace){return o.fromArray(this.spaces[e].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,e,i){return o.copy(this.spaces[e].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}};function Ta(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function no(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}const O0=[.64,.33,.3,.6,.15,.06],P0=[.2126,.7152,.0722],z0=[.3127,.329],I0=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),B0=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);we.define({[uo]:{primaries:O0,whitePoint:z0,transfer:Pc,toXYZ:I0,fromXYZ:B0,luminanceCoefficients:P0,workingColorSpaceConfig:{unpackColorSpace:ui},outputColorSpaceConfig:{drawingBufferColorSpace:ui}},[ui]:{primaries:O0,whitePoint:z0,transfer:Fe,toXYZ:I0,fromXYZ:B0,luminanceCoefficients:P0,outputColorSpaceConfig:{drawingBufferColorSpace:ui}}});let Ir;class mT{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ir===void 0&&(Ir=Dc("canvas")),Ir.width=e.width,Ir.height=e.height;const r=Ir.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ir}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Dc("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const u=r.getImageData(0,0,e.width,e.height),f=u.data;for(let h=0;h<f.length;h++)f[h]=Ta(f[h]/255)*255;return r.putImageData(u,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Ta(i[r]/255)*255):i[r]=Ta(i[r]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let _T=0;class aS{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_T++}),this.uuid=xl(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let h=0,d=u.length;h<d;h++)u[h].isDataTexture?f.push(Ed(u[h].image)):f.push(Ed(u[h]))}else f=Ed(u);r.url=f}return i||(e.images[this.uuid]=r),r}}function Ed(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?mT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let gT=0;class Gn extends Ks{constructor(e=Gn.DEFAULT_IMAGE,i=Gn.DEFAULT_MAPPING,r=ks,u=ks,f=Wi,h=Ys,d=Li,p=ba,g=Gn.DEFAULT_ANISOTROPY,v=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gT++}),this.uuid=xl(),this.name="",this.source=new aS(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=u,this.magFilter=f,this.minFilter=h,this.anisotropy=g,this.format=d,this.internalFormat=null,this.type=p,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ky)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fp:e.x=e.x-Math.floor(e.x);break;case ks:e.x=e.x<0?0:1;break;case hp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fp:e.y=e.y-Math.floor(e.y);break;case ks:e.y=e.y<0?0:1;break;case hp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=ky;Gn.DEFAULT_ANISOTROPY=1;class tn{constructor(e=0,i=0,r=0,u=1){tn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=u}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,u){return this.x=e,this.y=i,this.z=r,this.w=u,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,u=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*r+h[8]*u+h[12]*f,this.y=h[1]*i+h[5]*r+h[9]*u+h[13]*f,this.z=h[2]*i+h[6]*r+h[10]*u+h[14]*f,this.w=h[3]*i+h[7]*r+h[11]*u+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,u,f;const p=e.elements,g=p[0],v=p[4],_=p[8],x=p[1],M=p[5],E=p[9],b=p[2],y=p[6],S=p[10];if(Math.abs(v-x)<.01&&Math.abs(_-b)<.01&&Math.abs(E-y)<.01){if(Math.abs(v+x)<.1&&Math.abs(_+b)<.1&&Math.abs(E+y)<.1&&Math.abs(g+M+S-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const L=(g+1)/2,D=(M+1)/2,nt=(S+1)/2,F=(v+x)/4,z=(_+b)/4,G=(E+y)/4;return L>D&&L>nt?L<.01?(r=0,u=.707106781,f=.707106781):(r=Math.sqrt(L),u=F/r,f=z/r):D>nt?D<.01?(r=.707106781,u=0,f=.707106781):(u=Math.sqrt(D),r=F/u,f=G/u):nt<.01?(r=.707106781,u=.707106781,f=0):(f=Math.sqrt(nt),r=z/f,u=G/f),this.set(r,u,f,i),this}let O=Math.sqrt((y-E)*(y-E)+(_-b)*(_-b)+(x-v)*(x-v));return Math.abs(O)<.001&&(O=1),this.x=(y-E)/O,this.y=(_-b)/O,this.z=(x-v)/O,this.w=Math.acos((g+M+S-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this.w=Math.max(e.w,Math.min(i.w,this.w)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this.w=Math.max(e,Math.min(i,this.w)),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class vT extends Ks{constructor(e=1,i=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new tn(0,0,e,i),this.scissorTest=!1,this.viewport=new tn(0,0,e,i);const u={width:e,height:i,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const f=new Gn(u,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);f.flipY=!1,f.generateMipmaps=r.generateMipmaps,f.internalFormat=r.internalFormat,this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=e,this.textures[u].image.height=i,this.textures[u].image.depth=r;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,u=e.textures.length;r<u;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const i=Object.assign({},e.texture.image);return this.texture.source=new aS(i),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ws extends vT{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class sS extends Gn{constructor(e=null,i=1,r=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:u},this.magFilter=Oi,this.minFilter=Oi,this.wrapR=ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class yT extends Gn{constructor(e=null,i=1,r=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:u},this.magFilter=Oi,this.minFilter=Oi,this.wrapR=ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zs{constructor(e=0,i=0,r=0,u=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=u}static slerpFlat(e,i,r,u,f,h,d){let p=r[u+0],g=r[u+1],v=r[u+2],_=r[u+3];const x=f[h+0],M=f[h+1],E=f[h+2],b=f[h+3];if(d===0){e[i+0]=p,e[i+1]=g,e[i+2]=v,e[i+3]=_;return}if(d===1){e[i+0]=x,e[i+1]=M,e[i+2]=E,e[i+3]=b;return}if(_!==b||p!==x||g!==M||v!==E){let y=1-d;const S=p*x+g*M+v*E+_*b,O=S>=0?1:-1,L=1-S*S;if(L>Number.EPSILON){const nt=Math.sqrt(L),F=Math.atan2(nt,S*O);y=Math.sin(y*F)/nt,d=Math.sin(d*F)/nt}const D=d*O;if(p=p*y+x*D,g=g*y+M*D,v=v*y+E*D,_=_*y+b*D,y===1-d){const nt=1/Math.sqrt(p*p+g*g+v*v+_*_);p*=nt,g*=nt,v*=nt,_*=nt}}e[i]=p,e[i+1]=g,e[i+2]=v,e[i+3]=_}static multiplyQuaternionsFlat(e,i,r,u,f,h){const d=r[u],p=r[u+1],g=r[u+2],v=r[u+3],_=f[h],x=f[h+1],M=f[h+2],E=f[h+3];return e[i]=d*E+v*_+p*M-g*x,e[i+1]=p*E+v*x+g*_-d*M,e[i+2]=g*E+v*M+d*x-p*_,e[i+3]=v*E-d*_-p*x-g*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,u){return this._x=e,this._y=i,this._z=r,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,u=e._y,f=e._z,h=e._order,d=Math.cos,p=Math.sin,g=d(r/2),v=d(u/2),_=d(f/2),x=p(r/2),M=p(u/2),E=p(f/2);switch(h){case"XYZ":this._x=x*v*_+g*M*E,this._y=g*M*_-x*v*E,this._z=g*v*E+x*M*_,this._w=g*v*_-x*M*E;break;case"YXZ":this._x=x*v*_+g*M*E,this._y=g*M*_-x*v*E,this._z=g*v*E-x*M*_,this._w=g*v*_+x*M*E;break;case"ZXY":this._x=x*v*_-g*M*E,this._y=g*M*_+x*v*E,this._z=g*v*E+x*M*_,this._w=g*v*_-x*M*E;break;case"ZYX":this._x=x*v*_-g*M*E,this._y=g*M*_+x*v*E,this._z=g*v*E-x*M*_,this._w=g*v*_+x*M*E;break;case"YZX":this._x=x*v*_+g*M*E,this._y=g*M*_+x*v*E,this._z=g*v*E-x*M*_,this._w=g*v*_-x*M*E;break;case"XZY":this._x=x*v*_-g*M*E,this._y=g*M*_-x*v*E,this._z=g*v*E+x*M*_,this._w=g*v*_+x*M*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,u=Math.sin(r);return this._x=e.x*u,this._y=e.y*u,this._z=e.z*u,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],u=i[4],f=i[8],h=i[1],d=i[5],p=i[9],g=i[2],v=i[6],_=i[10],x=r+d+_;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(v-p)*M,this._y=(f-g)*M,this._z=(h-u)*M}else if(r>d&&r>_){const M=2*Math.sqrt(1+r-d-_);this._w=(v-p)/M,this._x=.25*M,this._y=(u+h)/M,this._z=(f+g)/M}else if(d>_){const M=2*Math.sqrt(1+d-r-_);this._w=(f-g)/M,this._x=(u+h)/M,this._y=.25*M,this._z=(p+v)/M}else{const M=2*Math.sqrt(1+_-r-d);this._w=(h-u)/M,this._x=(f+g)/M,this._y=(p+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Hn(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const u=Math.min(1,i/r);return this.slerp(e,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,u=e._y,f=e._z,h=e._w,d=i._x,p=i._y,g=i._z,v=i._w;return this._x=r*v+h*d+u*g-f*p,this._y=u*v+h*p+f*d-r*g,this._z=f*v+h*g+r*p-u*d,this._w=h*v-r*d-u*p-f*g,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const r=this._x,u=this._y,f=this._z,h=this._w;let d=h*e._w+r*e._x+u*e._y+f*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=r,this._y=u,this._z=f,this;const p=1-d*d;if(p<=Number.EPSILON){const M=1-i;return this._w=M*h+i*this._w,this._x=M*r+i*this._x,this._y=M*u+i*this._y,this._z=M*f+i*this._z,this.normalize(),this}const g=Math.sqrt(p),v=Math.atan2(g,d),_=Math.sin((1-i)*v)/g,x=Math.sin(i*v)/g;return this._w=h*_+this._w*x,this._x=r*_+this._x*x,this._y=u*_+this._y*x,this._z=f*_+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),u=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(u*Math.sin(e),u*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Q{constructor(e=0,i=0,r=0){Q.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(F0.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(F0.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[3]*r+f[6]*u,this.y=f[1]*i+f[4]*r+f[7]*u,this.z=f[2]*i+f[5]*r+f[8]*u,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,u=this.z,f=e.elements,h=1/(f[3]*i+f[7]*r+f[11]*u+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*u+f[12])*h,this.y=(f[1]*i+f[5]*r+f[9]*u+f[13])*h,this.z=(f[2]*i+f[6]*r+f[10]*u+f[14])*h,this}applyQuaternion(e){const i=this.x,r=this.y,u=this.z,f=e.x,h=e.y,d=e.z,p=e.w,g=2*(h*u-d*r),v=2*(d*i-f*u),_=2*(f*r-h*i);return this.x=i+p*g+h*_-d*v,this.y=r+p*v+d*g-f*_,this.z=u+p*_+f*v-h*g,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,u=this.z,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*u,this.y=f[1]*i+f[5]*r+f[9]*u,this.z=f[2]*i+f[6]*r+f[10]*u,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(i,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,u=e.y,f=e.z,h=i.x,d=i.y,p=i.z;return this.x=u*p-f*d,this.y=f*h-r*p,this.z=r*d-u*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Td.copy(this).projectOnVector(e),this.sub(Td)}reflect(e){return this.sub(Td.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Hn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,u=this.z-e.z;return i*i+r*r+u*u}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const u=Math.sin(i)*e;return this.x=u*Math.sin(r),this.y=Math.cos(i)*e,this.z=u*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),u=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=u,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Td=new Q,F0=new Zs;class Ml{constructor(e=new Q(1/0,1/0,1/0),i=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Di.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Di.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Di.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Di):Di.fromBufferAttribute(f,h),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wu.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Wu.copy(r.boundingBox)),Wu.applyMatrix4(e.matrixWorld),this.union(Wu)}const u=e.children;for(let f=0,h=u.length;f<h;f++)this.expandByObject(u[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ll),Zu.subVectors(this.max,ll),Br.subVectors(e.a,ll),Fr.subVectors(e.b,ll),Hr.subVectors(e.c,ll),es.subVectors(Fr,Br),ns.subVectors(Hr,Fr),Ps.subVectors(Br,Hr);let i=[0,-es.z,es.y,0,-ns.z,ns.y,0,-Ps.z,Ps.y,es.z,0,-es.x,ns.z,0,-ns.x,Ps.z,0,-Ps.x,-es.y,es.x,0,-ns.y,ns.x,0,-Ps.y,Ps.x,0];return!bd(i,Br,Fr,Hr,Zu)||(i=[1,0,0,0,1,0,0,0,1],!bd(i,Br,Fr,Hr,Zu))?!1:(Ku.crossVectors(es,ns),i=[Ku.x,Ku.y,Ku.z],bd(i,Br,Fr,Hr,Zu))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ma[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ma[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ma[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ma[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ma[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ma[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ma[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ma[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ma),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ma=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Di=new Q,Wu=new Ml,Br=new Q,Fr=new Q,Hr=new Q,es=new Q,ns=new Q,Ps=new Q,ll=new Q,Zu=new Q,Ku=new Q,zs=new Q;function bd(o,e,i,r,u){for(let f=0,h=o.length-3;f<=h;f+=3){zs.fromArray(o,f);const d=u.x*Math.abs(zs.x)+u.y*Math.abs(zs.y)+u.z*Math.abs(zs.z),p=e.dot(zs),g=i.dot(zs),v=r.dot(zs);if(Math.max(-Math.max(p,g,v),Math.min(p,g,v))>d)return!1}return!0}const ST=new Ml,ul=new Q,Ad=new Q;class zc{constructor(e=new Q,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):ST.setFromPoints(e).getCenter(r);let u=0;for(let f=0,h=e.length;f<h;f++)u=Math.max(u,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(u),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ul.subVectors(e,this.center);const i=ul.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),u=(r-this.radius)*.5;this.center.addScaledVector(ul,u/r),this.radius+=u}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ad.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ul.copy(e.center).add(Ad)),this.expandByPoint(ul.copy(e.center).sub(Ad))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _a=new Q,Rd=new Q,Qu=new Q,is=new Q,Cd=new Q,Ju=new Q,wd=new Q;class Ic{constructor(e=new Q,i=new Q(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_a)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=_a.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(_a.copy(this.origin).addScaledVector(this.direction,i),_a.distanceToSquared(e))}distanceSqToSegment(e,i,r,u){Rd.copy(e).add(i).multiplyScalar(.5),Qu.copy(i).sub(e).normalize(),is.copy(this.origin).sub(Rd);const f=e.distanceTo(i)*.5,h=-this.direction.dot(Qu),d=is.dot(this.direction),p=-is.dot(Qu),g=is.lengthSq(),v=Math.abs(1-h*h);let _,x,M,E;if(v>0)if(_=h*p-d,x=h*d-p,E=f*v,_>=0)if(x>=-E)if(x<=E){const b=1/v;_*=b,x*=b,M=_*(_+h*x+2*d)+x*(h*_+x+2*p)+g}else x=f,_=Math.max(0,-(h*x+d)),M=-_*_+x*(x+2*p)+g;else x=-f,_=Math.max(0,-(h*x+d)),M=-_*_+x*(x+2*p)+g;else x<=-E?(_=Math.max(0,-(-h*f+d)),x=_>0?-f:Math.min(Math.max(-f,-p),f),M=-_*_+x*(x+2*p)+g):x<=E?(_=0,x=Math.min(Math.max(-f,-p),f),M=x*(x+2*p)+g):(_=Math.max(0,-(h*f+d)),x=_>0?f:Math.min(Math.max(-f,-p),f),M=-_*_+x*(x+2*p)+g);else x=h>0?-f:f,_=Math.max(0,-(h*x+d)),M=-_*_+x*(x+2*p)+g;return r&&r.copy(this.origin).addScaledVector(this.direction,_),u&&u.copy(Rd).addScaledVector(Qu,x),M}intersectSphere(e,i){_a.subVectors(e.center,this.origin);const r=_a.dot(this.direction),u=_a.dot(_a)-r*r,f=e.radius*e.radius;if(u>f)return null;const h=Math.sqrt(f-u),d=r-h,p=r+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,u,f,h,d,p;const g=1/this.direction.x,v=1/this.direction.y,_=1/this.direction.z,x=this.origin;return g>=0?(r=(e.min.x-x.x)*g,u=(e.max.x-x.x)*g):(r=(e.max.x-x.x)*g,u=(e.min.x-x.x)*g),v>=0?(f=(e.min.y-x.y)*v,h=(e.max.y-x.y)*v):(f=(e.max.y-x.y)*v,h=(e.min.y-x.y)*v),r>h||f>u||((f>r||isNaN(r))&&(r=f),(h<u||isNaN(u))&&(u=h),_>=0?(d=(e.min.z-x.z)*_,p=(e.max.z-x.z)*_):(d=(e.max.z-x.z)*_,p=(e.min.z-x.z)*_),r>p||d>u)||((d>r||r!==r)&&(r=d),(p<u||u!==u)&&(u=p),u<0)?null:this.at(r>=0?r:u,i)}intersectsBox(e){return this.intersectBox(e,_a)!==null}intersectTriangle(e,i,r,u,f){Cd.subVectors(i,e),Ju.subVectors(r,e),wd.crossVectors(Cd,Ju);let h=this.direction.dot(wd),d;if(h>0){if(u)return null;d=1}else if(h<0)d=-1,h=-h;else return null;is.subVectors(this.origin,e);const p=d*this.direction.dot(Ju.crossVectors(is,Ju));if(p<0)return null;const g=d*this.direction.dot(Cd.cross(is));if(g<0||p+g>h)return null;const v=-d*is.dot(wd);return v<0?null:this.at(v/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ze{constructor(e,i,r,u,f,h,d,p,g,v,_,x,M,E,b,y){Ze.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,u,f,h,d,p,g,v,_,x,M,E,b,y)}set(e,i,r,u,f,h,d,p,g,v,_,x,M,E,b,y){const S=this.elements;return S[0]=e,S[4]=i,S[8]=r,S[12]=u,S[1]=f,S[5]=h,S[9]=d,S[13]=p,S[2]=g,S[6]=v,S[10]=_,S[14]=x,S[3]=M,S[7]=E,S[11]=b,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ze().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,u=1/Gr.setFromMatrixColumn(e,0).length(),f=1/Gr.setFromMatrixColumn(e,1).length(),h=1/Gr.setFromMatrixColumn(e,2).length();return i[0]=r[0]*u,i[1]=r[1]*u,i[2]=r[2]*u,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,u=e.y,f=e.z,h=Math.cos(r),d=Math.sin(r),p=Math.cos(u),g=Math.sin(u),v=Math.cos(f),_=Math.sin(f);if(e.order==="XYZ"){const x=h*v,M=h*_,E=d*v,b=d*_;i[0]=p*v,i[4]=-p*_,i[8]=g,i[1]=M+E*g,i[5]=x-b*g,i[9]=-d*p,i[2]=b-x*g,i[6]=E+M*g,i[10]=h*p}else if(e.order==="YXZ"){const x=p*v,M=p*_,E=g*v,b=g*_;i[0]=x+b*d,i[4]=E*d-M,i[8]=h*g,i[1]=h*_,i[5]=h*v,i[9]=-d,i[2]=M*d-E,i[6]=b+x*d,i[10]=h*p}else if(e.order==="ZXY"){const x=p*v,M=p*_,E=g*v,b=g*_;i[0]=x-b*d,i[4]=-h*_,i[8]=E+M*d,i[1]=M+E*d,i[5]=h*v,i[9]=b-x*d,i[2]=-h*g,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const x=h*v,M=h*_,E=d*v,b=d*_;i[0]=p*v,i[4]=E*g-M,i[8]=x*g+b,i[1]=p*_,i[5]=b*g+x,i[9]=M*g-E,i[2]=-g,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const x=h*p,M=h*g,E=d*p,b=d*g;i[0]=p*v,i[4]=b-x*_,i[8]=E*_+M,i[1]=_,i[5]=h*v,i[9]=-d*v,i[2]=-g*v,i[6]=M*_+E,i[10]=x-b*_}else if(e.order==="XZY"){const x=h*p,M=h*g,E=d*p,b=d*g;i[0]=p*v,i[4]=-_,i[8]=g*v,i[1]=x*_+b,i[5]=h*v,i[9]=M*_-E,i[2]=E*_-M,i[6]=d*v,i[10]=b*_+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xT,e,MT)}lookAt(e,i,r){const u=this.elements;return oi.subVectors(e,i),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),as.crossVectors(r,oi),as.lengthSq()===0&&(Math.abs(r.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),as.crossVectors(r,oi)),as.normalize(),$u.crossVectors(oi,as),u[0]=as.x,u[4]=$u.x,u[8]=oi.x,u[1]=as.y,u[5]=$u.y,u[9]=oi.y,u[2]=as.z,u[6]=$u.z,u[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,u=i.elements,f=this.elements,h=r[0],d=r[4],p=r[8],g=r[12],v=r[1],_=r[5],x=r[9],M=r[13],E=r[2],b=r[6],y=r[10],S=r[14],O=r[3],L=r[7],D=r[11],nt=r[15],F=u[0],z=u[4],G=u[8],U=u[12],C=u[1],B=u[5],lt=u[9],rt=u[13],vt=u[2],dt=u[6],k=u[10],it=u[14],K=u[3],Mt=u[7],Et=u[11],Ft=u[15];return f[0]=h*F+d*C+p*vt+g*K,f[4]=h*z+d*B+p*dt+g*Mt,f[8]=h*G+d*lt+p*k+g*Et,f[12]=h*U+d*rt+p*it+g*Ft,f[1]=v*F+_*C+x*vt+M*K,f[5]=v*z+_*B+x*dt+M*Mt,f[9]=v*G+_*lt+x*k+M*Et,f[13]=v*U+_*rt+x*it+M*Ft,f[2]=E*F+b*C+y*vt+S*K,f[6]=E*z+b*B+y*dt+S*Mt,f[10]=E*G+b*lt+y*k+S*Et,f[14]=E*U+b*rt+y*it+S*Ft,f[3]=O*F+L*C+D*vt+nt*K,f[7]=O*z+L*B+D*dt+nt*Mt,f[11]=O*G+L*lt+D*k+nt*Et,f[15]=O*U+L*rt+D*it+nt*Ft,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],u=e[8],f=e[12],h=e[1],d=e[5],p=e[9],g=e[13],v=e[2],_=e[6],x=e[10],M=e[14],E=e[3],b=e[7],y=e[11],S=e[15];return E*(+f*p*_-u*g*_-f*d*x+r*g*x+u*d*M-r*p*M)+b*(+i*p*M-i*g*x+f*h*x-u*h*M+u*g*v-f*p*v)+y*(+i*g*_-i*d*M-f*h*_+r*h*M+f*d*v-r*g*v)+S*(-u*d*v-i*p*_+i*d*x+u*h*_-r*h*x+r*p*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const u=this.elements;return e.isVector3?(u[12]=e.x,u[13]=e.y,u[14]=e.z):(u[12]=e,u[13]=i,u[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],u=e[2],f=e[3],h=e[4],d=e[5],p=e[6],g=e[7],v=e[8],_=e[9],x=e[10],M=e[11],E=e[12],b=e[13],y=e[14],S=e[15],O=_*y*g-b*x*g+b*p*M-d*y*M-_*p*S+d*x*S,L=E*x*g-v*y*g-E*p*M+h*y*M+v*p*S-h*x*S,D=v*b*g-E*_*g+E*d*M-h*b*M-v*d*S+h*_*S,nt=E*_*p-v*b*p-E*d*x+h*b*x+v*d*y-h*_*y,F=i*O+r*L+u*D+f*nt;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/F;return e[0]=O*z,e[1]=(b*x*f-_*y*f-b*u*M+r*y*M+_*u*S-r*x*S)*z,e[2]=(d*y*f-b*p*f+b*u*g-r*y*g-d*u*S+r*p*S)*z,e[3]=(_*p*f-d*x*f-_*u*g+r*x*g+d*u*M-r*p*M)*z,e[4]=L*z,e[5]=(v*y*f-E*x*f+E*u*M-i*y*M-v*u*S+i*x*S)*z,e[6]=(E*p*f-h*y*f-E*u*g+i*y*g+h*u*S-i*p*S)*z,e[7]=(h*x*f-v*p*f+v*u*g-i*x*g-h*u*M+i*p*M)*z,e[8]=D*z,e[9]=(E*_*f-v*b*f-E*r*M+i*b*M+v*r*S-i*_*S)*z,e[10]=(h*b*f-E*d*f+E*r*g-i*b*g-h*r*S+i*d*S)*z,e[11]=(v*d*f-h*_*f-v*r*g+i*_*g+h*r*M-i*d*M)*z,e[12]=nt*z,e[13]=(v*b*u-E*_*u+E*r*x-i*b*x-v*r*y+i*_*y)*z,e[14]=(E*d*u-h*b*u-E*r*p+i*b*p+h*r*y-i*d*y)*z,e[15]=(h*_*u-v*d*u+v*r*p-i*_*p-h*r*x+i*d*x)*z,this}scale(e){const i=this.elements,r=e.x,u=e.y,f=e.z;return i[0]*=r,i[4]*=u,i[8]*=f,i[1]*=r,i[5]*=u,i[9]*=f,i[2]*=r,i[6]*=u,i[10]*=f,i[3]*=r,i[7]*=u,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],u=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,u))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),u=Math.sin(i),f=1-r,h=e.x,d=e.y,p=e.z,g=f*h,v=f*d;return this.set(g*h+r,g*d-u*p,g*p+u*d,0,g*d+u*p,v*d+r,v*p-u*h,0,g*p-u*d,v*p+u*h,f*p*p+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,u,f,h){return this.set(1,r,f,0,e,1,h,0,i,u,1,0,0,0,0,1),this}compose(e,i,r){const u=this.elements,f=i._x,h=i._y,d=i._z,p=i._w,g=f+f,v=h+h,_=d+d,x=f*g,M=f*v,E=f*_,b=h*v,y=h*_,S=d*_,O=p*g,L=p*v,D=p*_,nt=r.x,F=r.y,z=r.z;return u[0]=(1-(b+S))*nt,u[1]=(M+D)*nt,u[2]=(E-L)*nt,u[3]=0,u[4]=(M-D)*F,u[5]=(1-(x+S))*F,u[6]=(y+O)*F,u[7]=0,u[8]=(E+L)*z,u[9]=(y-O)*z,u[10]=(1-(x+b))*z,u[11]=0,u[12]=e.x,u[13]=e.y,u[14]=e.z,u[15]=1,this}decompose(e,i,r){const u=this.elements;let f=Gr.set(u[0],u[1],u[2]).length();const h=Gr.set(u[4],u[5],u[6]).length(),d=Gr.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),e.x=u[12],e.y=u[13],e.z=u[14],Ui.copy(this);const g=1/f,v=1/h,_=1/d;return Ui.elements[0]*=g,Ui.elements[1]*=g,Ui.elements[2]*=g,Ui.elements[4]*=v,Ui.elements[5]*=v,Ui.elements[6]*=v,Ui.elements[8]*=_,Ui.elements[9]*=_,Ui.elements[10]*=_,i.setFromRotationMatrix(Ui),r.x=f,r.y=h,r.z=d,this}makePerspective(e,i,r,u,f,h,d=Ea){const p=this.elements,g=2*f/(i-e),v=2*f/(r-u),_=(i+e)/(i-e),x=(r+u)/(r-u);let M,E;if(d===Ea)M=-(h+f)/(h-f),E=-2*h*f/(h-f);else if(d===wc)M=-h/(h-f),E=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=g,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=v,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,r,u,f,h,d=Ea){const p=this.elements,g=1/(i-e),v=1/(r-u),_=1/(h-f),x=(i+e)*g,M=(r+u)*v;let E,b;if(d===Ea)E=(h+f)*_,b=-2*_;else if(d===wc)E=f*_,b=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*g,p[4]=0,p[8]=0,p[12]=-x,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=b,p[14]=-E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let u=0;u<16;u++)if(i[u]!==r[u])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const Gr=new Q,Ui=new Ze,xT=new Q(0,0,0),MT=new Q(1,1,1),as=new Q,$u=new Q,oi=new Q,H0=new Ze,G0=new Zs;class Qi{constructor(e=0,i=0,r=0,u=Qi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=u}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,u=this._order){return this._x=e,this._y=i,this._z=r,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const u=e.elements,f=u[0],h=u[4],d=u[8],p=u[1],g=u[5],v=u[9],_=u[2],x=u[6],M=u[10];switch(i){case"XYZ":this._y=Math.asin(Hn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(x,g),this._z=0);break;case"YXZ":this._x=Math.asin(-Hn(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-_,f),this._z=0);break;case"ZXY":this._x=Math.asin(Hn(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-_,M),this._z=Math.atan2(-h,g)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-Hn(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-h,g));break;case"YZX":this._z=Math.asin(Hn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,g),this._y=Math.atan2(-_,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Hn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,g),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return H0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(H0,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return G0.setFromEuler(this),this.setFromQuaternion(G0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qi.DEFAULT_ORDER="XYZ";class Jp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ET=0;const V0=new Q,Vr=new Zs,ga=new Ze,tc=new Q,cl=new Q,TT=new Q,bT=new Zs,X0=new Q(1,0,0),k0=new Q(0,1,0),Y0=new Q(0,0,1),q0={type:"added"},AT={type:"removed"},Xr={type:"childadded",child:null},Dd={type:"childremoved",child:null};class Sn extends Ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ET++}),this.uuid=xl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Sn.DEFAULT_UP.clone();const e=new Q,i=new Qi,r=new Zs,u=new Q(1,1,1);function f(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new Ze},normalMatrix:{value:new fe}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=Sn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Vr.setFromAxisAngle(e,i),this.quaternion.multiply(Vr),this}rotateOnWorldAxis(e,i){return Vr.setFromAxisAngle(e,i),this.quaternion.premultiply(Vr),this}rotateX(e){return this.rotateOnAxis(X0,e)}rotateY(e){return this.rotateOnAxis(k0,e)}rotateZ(e){return this.rotateOnAxis(Y0,e)}translateOnAxis(e,i){return V0.copy(e).applyQuaternion(this.quaternion),this.position.add(V0.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(X0,e)}translateY(e){return this.translateOnAxis(k0,e)}translateZ(e){return this.translateOnAxis(Y0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ga.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?tc.copy(e):tc.set(e,i,r);const u=this.parent;this.updateWorldMatrix(!0,!1),cl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ga.lookAt(cl,tc,this.up):ga.lookAt(tc,cl,this.up),this.quaternion.setFromRotationMatrix(ga),u&&(ga.extractRotation(u.matrixWorld),Vr.setFromRotationMatrix(ga),this.quaternion.premultiply(Vr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(q0),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(AT),Dd.child=e,this.dispatchEvent(Dd),Dd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ga.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ga.multiply(e.parent.matrixWorld)),e.applyMatrix4(ga),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(q0),Xr.child=e,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,u=this.children.length;r<u;r++){const h=this.children[r].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cl,e,TT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cl,bT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,u=i.length;r<u;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const u=this.children;for(let f=0,h=u.length;f<h;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.visibility=this._visibility,u.active=this._active,u.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.geometryCount=this._geometryCount,u.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(u.boundingSphere={center:u.boundingSphere.center.toArray(),radius:u.boundingSphere.radius}),this.boundingBox!==null&&(u.boundingBox={min:u.boundingBox.min.toArray(),max:u.boundingBox.max.toArray()}));function f(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let g=0,v=p.length;g<v;g++){const _=p[g];f(e.shapes,_)}else f(e.shapes,p)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,g=this.material.length;p<g;p++)d.push(f(e.materials,this.material[p]));u.material=d}else u.material=f(e.materials,this.material);if(this.children.length>0){u.children=[];for(let d=0;d<this.children.length;d++)u.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){u.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];u.animations.push(f(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),g=h(e.textures),v=h(e.images),_=h(e.shapes),x=h(e.skeletons),M=h(e.animations),E=h(e.nodes);d.length>0&&(r.geometries=d),p.length>0&&(r.materials=p),g.length>0&&(r.textures=g),v.length>0&&(r.images=v),_.length>0&&(r.shapes=_),x.length>0&&(r.skeletons=x),M.length>0&&(r.animations=M),E.length>0&&(r.nodes=E)}return r.object=u,r;function h(d){const p=[];for(const g in d){const v=d[g];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const u=e.children[r];this.add(u.clone())}return this}}Sn.DEFAULT_UP=new Q(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ni=new Q,va=new Q,Ud=new Q,ya=new Q,kr=new Q,Yr=new Q,j0=new Q,Nd=new Q,Ld=new Q,Od=new Q,Pd=new tn,zd=new tn,Id=new tn;class Mi{constructor(e=new Q,i=new Q,r=new Q){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,u){u.subVectors(r,i),Ni.subVectors(e,i),u.cross(Ni);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(e,i,r,u,f){Ni.subVectors(u,i),va.subVectors(r,i),Ud.subVectors(e,i);const h=Ni.dot(Ni),d=Ni.dot(va),p=Ni.dot(Ud),g=va.dot(va),v=va.dot(Ud),_=h*g-d*d;if(_===0)return f.set(0,0,0),null;const x=1/_,M=(g*p-d*v)*x,E=(h*v-d*p)*x;return f.set(1-M-E,E,M)}static containsPoint(e,i,r,u){return this.getBarycoord(e,i,r,u,ya)===null?!1:ya.x>=0&&ya.y>=0&&ya.x+ya.y<=1}static getInterpolation(e,i,r,u,f,h,d,p){return this.getBarycoord(e,i,r,u,ya)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,ya.x),p.addScaledVector(h,ya.y),p.addScaledVector(d,ya.z),p)}static getInterpolatedAttribute(e,i,r,u,f,h){return Pd.setScalar(0),zd.setScalar(0),Id.setScalar(0),Pd.fromBufferAttribute(e,i),zd.fromBufferAttribute(e,r),Id.fromBufferAttribute(e,u),h.setScalar(0),h.addScaledVector(Pd,f.x),h.addScaledVector(zd,f.y),h.addScaledVector(Id,f.z),h}static isFrontFacing(e,i,r,u){return Ni.subVectors(r,i),va.subVectors(e,i),Ni.cross(va).dot(u)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,u){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[u]),this}setFromAttributeAndIndices(e,i,r,u){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,u),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),va.subVectors(this.a,this.b),Ni.cross(va).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Mi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Mi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,u,f){return Mi.getInterpolation(e,this.a,this.b,this.c,i,r,u,f)}containsPoint(e){return Mi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Mi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,u=this.b,f=this.c;let h,d;kr.subVectors(u,r),Yr.subVectors(f,r),Nd.subVectors(e,r);const p=kr.dot(Nd),g=Yr.dot(Nd);if(p<=0&&g<=0)return i.copy(r);Ld.subVectors(e,u);const v=kr.dot(Ld),_=Yr.dot(Ld);if(v>=0&&_<=v)return i.copy(u);const x=p*_-v*g;if(x<=0&&p>=0&&v<=0)return h=p/(p-v),i.copy(r).addScaledVector(kr,h);Od.subVectors(e,f);const M=kr.dot(Od),E=Yr.dot(Od);if(E>=0&&M<=E)return i.copy(f);const b=M*g-p*E;if(b<=0&&g>=0&&E<=0)return d=g/(g-E),i.copy(r).addScaledVector(Yr,d);const y=v*E-M*_;if(y<=0&&_-v>=0&&M-E>=0)return j0.subVectors(f,u),d=(_-v)/(_-v+(M-E)),i.copy(u).addScaledVector(j0,d);const S=1/(y+b+x);return h=b*S,d=x*S,i.copy(r).addScaledVector(kr,h).addScaledVector(Yr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const rS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},ec={h:0,s:0,l:0};function Bd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Me{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const u=e;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=ui){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,we.toWorkingColorSpace(this,i),this}setRGB(e,i,r,u=we.workingColorSpace){return this.r=e,this.g=i,this.b=r,we.toWorkingColorSpace(this,u),this}setHSL(e,i,r,u=we.workingColorSpace){if(e=uT(e,1),i=Hn(i,0,1),r=Hn(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,h=2*r-f;this.r=Bd(h,f,e+1/3),this.g=Bd(h,f,e),this.b=Bd(h,f,e-1/3)}return we.toWorkingColorSpace(this,u),this}setStyle(e,i=ui){function r(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=u[1],d=u[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=u[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=ui){const r=rS[e.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ta(e.r),this.g=Ta(e.g),this.b=Ta(e.b),this}copyLinearToSRGB(e){return this.r=no(e.r),this.g=no(e.g),this.b=no(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ui){return we.fromWorkingColorSpace(Nn.copy(this),e),Math.round(Hn(Nn.r*255,0,255))*65536+Math.round(Hn(Nn.g*255,0,255))*256+Math.round(Hn(Nn.b*255,0,255))}getHexString(e=ui){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=we.workingColorSpace){we.fromWorkingColorSpace(Nn.copy(this),i);const r=Nn.r,u=Nn.g,f=Nn.b,h=Math.max(r,u,f),d=Math.min(r,u,f);let p,g;const v=(d+h)/2;if(d===h)p=0,g=0;else{const _=h-d;switch(g=v<=.5?_/(h+d):_/(2-h-d),h){case r:p=(u-f)/_+(u<f?6:0);break;case u:p=(f-r)/_+2;break;case f:p=(r-u)/_+4;break}p/=6}return e.h=p,e.s=g,e.l=v,e}getRGB(e,i=we.workingColorSpace){return we.fromWorkingColorSpace(Nn.copy(this),i),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=ui){we.fromWorkingColorSpace(Nn.copy(this),e);const i=Nn.r,r=Nn.g,u=Nn.b;return e!==ui?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(u*255)})`}offsetHSL(e,i,r){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+i,ss.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(ss),e.getHSL(ec);const r=xd(ss.h,ec.h,i),u=xd(ss.s,ec.s,i),f=xd(ss.l,ec.l,i);return this.setHSL(r,u,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,u=this.b,f=e.elements;return this.r=f[0]*i+f[3]*r+f[6]*u,this.g=f[1]*i+f[4]*r+f[7]*u,this.b=f[2]*i+f[5]*r+f[8]*u,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nn=new Me;Me.NAMES=rS;let RT=0;class co extends Ks{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:RT++}),this.uuid=xl(),this.name="",this.blending=to,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tp,this.blendDst=ep,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=D0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zr,this.stencilZFail=zr,this.stencilZPass=zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const u=this[i];if(u===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(r):u&&u.isVector3&&r&&r.isVector3?u.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==to&&(r.blending=this.blending),this.side!==fs&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==tp&&(r.blendSrc=this.blendSrc),this.blendDst!==ep&&(r.blendDst=this.blendDst),this.blendEquation!==Vs&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==io&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==D0&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zr&&(r.stencilFail=this.stencilFail),this.stencilZFail!==zr&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==zr&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function u(f){const h=[];for(const d in f){const p=f[d];delete p.metadata,h.push(p)}return h}if(i){const f=u(e.textures),h=u(e.images);f.length>0&&(r.textures=f),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const u=i.length;r=new Array(u);for(let f=0;f!==u;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class $p extends co{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=Xy,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const on=new Q,nc=new ce;class Zi{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=U0,this.updateRanges=[],this.gpuType=Ma,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[e+u]=i.array[r+u];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)nc.fromBufferAttribute(this,i),nc.applyMatrix3(e),this.setXY(i,nc.x,nc.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)on.fromBufferAttribute(this,i),on.applyMatrix3(e),this.setXYZ(i,on.x,on.y,on.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)on.fromBufferAttribute(this,i),on.applyMatrix4(e),this.setXYZ(i,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)on.fromBufferAttribute(this,i),on.applyNormalMatrix(e),this.setXYZ(i,on.x,on.y,on.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)on.fromBufferAttribute(this,i),on.transformDirection(e),this.setXYZ(i,on.x,on.y,on.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=ol(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=Wn(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=ol(i,this.array)),i}setX(e,i){return this.normalized&&(i=Wn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=ol(i,this.array)),i}setY(e,i){return this.normalized&&(i=Wn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=ol(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Wn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=ol(i,this.array)),i}setW(e,i){return this.normalized&&(i=Wn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=Wn(i,this.array),r=Wn(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,u){return e*=this.itemSize,this.normalized&&(i=Wn(i,this.array),r=Wn(r,this.array),u=Wn(u,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=u,this}setXYZW(e,i,r,u,f){return e*=this.itemSize,this.normalized&&(i=Wn(i,this.array),r=Wn(r,this.array),u=Wn(u,this.array),f=Wn(f,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=u,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==U0&&(e.usage=this.usage),e}}class oS extends Zi{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class lS extends Zi{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class Ki extends Zi{constructor(e,i,r){super(new Float32Array(e),i,r)}}let CT=0;const xi=new Ze,Fd=new Sn,qr=new Q,li=new Ml,fl=new Ml,yn=new Q;class Aa extends Ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:CT++}),this.uuid=xl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(iS(e)?lS:oS)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new fe().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(e),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,i,r){return xi.makeTranslation(e,i,r),this.applyMatrix4(xi),this}scale(e,i,r){return xi.makeScale(e,i,r),this.applyMatrix4(xi),this}lookAt(e){return Fd.lookAt(e),Fd.updateMatrix(),this.applyMatrix4(Fd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qr).negate(),this.translate(qr.x,qr.y,qr.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let u=0,f=e.length;u<f;u++){const h=e[u];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Ki(r,3))}else{for(let r=0,u=i.count;r<u;r++){const f=e[r];i.setXYZ(r,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ml);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,u=i.length;r<u;r++){const f=i[r];li.setFromBufferAttribute(f),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zc);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){const r=this.boundingSphere.center;if(li.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];fl.setFromBufferAttribute(d),this.morphTargetsRelative?(yn.addVectors(li.min,fl.min),li.expandByPoint(yn),yn.addVectors(li.max,fl.max),li.expandByPoint(yn)):(li.expandByPoint(fl.min),li.expandByPoint(fl.max))}li.getCenter(r);let u=0;for(let f=0,h=e.count;f<h;f++)yn.fromBufferAttribute(e,f),u=Math.max(u,r.distanceToSquared(yn));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],p=this.morphTargetsRelative;for(let g=0,v=d.count;g<v;g++)yn.fromBufferAttribute(d,g),p&&(qr.fromBufferAttribute(e,g),yn.add(qr)),u=Math.max(u,r.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,u=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zi(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let G=0;G<r.count;G++)d[G]=new Q,p[G]=new Q;const g=new Q,v=new Q,_=new Q,x=new ce,M=new ce,E=new ce,b=new Q,y=new Q;function S(G,U,C){g.fromBufferAttribute(r,G),v.fromBufferAttribute(r,U),_.fromBufferAttribute(r,C),x.fromBufferAttribute(f,G),M.fromBufferAttribute(f,U),E.fromBufferAttribute(f,C),v.sub(g),_.sub(g),M.sub(x),E.sub(x);const B=1/(M.x*E.y-E.x*M.y);isFinite(B)&&(b.copy(v).multiplyScalar(E.y).addScaledVector(_,-M.y).multiplyScalar(B),y.copy(_).multiplyScalar(M.x).addScaledVector(v,-E.x).multiplyScalar(B),d[G].add(b),d[U].add(b),d[C].add(b),p[G].add(y),p[U].add(y),p[C].add(y))}let O=this.groups;O.length===0&&(O=[{start:0,count:e.count}]);for(let G=0,U=O.length;G<U;++G){const C=O[G],B=C.start,lt=C.count;for(let rt=B,vt=B+lt;rt<vt;rt+=3)S(e.getX(rt+0),e.getX(rt+1),e.getX(rt+2))}const L=new Q,D=new Q,nt=new Q,F=new Q;function z(G){nt.fromBufferAttribute(u,G),F.copy(nt);const U=d[G];L.copy(U),L.sub(nt.multiplyScalar(nt.dot(U))).normalize(),D.crossVectors(F,U);const B=D.dot(p[G])<0?-1:1;h.setXYZW(G,L.x,L.y,L.z,B)}for(let G=0,U=O.length;G<U;++G){const C=O[G],B=C.start,lt=C.count;for(let rt=B,vt=B+lt;rt<vt;rt+=3)z(e.getX(rt+0)),z(e.getX(rt+1)),z(e.getX(rt+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Zi(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let x=0,M=r.count;x<M;x++)r.setXYZ(x,0,0,0);const u=new Q,f=new Q,h=new Q,d=new Q,p=new Q,g=new Q,v=new Q,_=new Q;if(e)for(let x=0,M=e.count;x<M;x+=3){const E=e.getX(x+0),b=e.getX(x+1),y=e.getX(x+2);u.fromBufferAttribute(i,E),f.fromBufferAttribute(i,b),h.fromBufferAttribute(i,y),v.subVectors(h,f),_.subVectors(u,f),v.cross(_),d.fromBufferAttribute(r,E),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),d.add(v),p.add(v),g.add(v),r.setXYZ(E,d.x,d.y,d.z),r.setXYZ(b,p.x,p.y,p.z),r.setXYZ(y,g.x,g.y,g.z)}else for(let x=0,M=i.count;x<M;x+=3)u.fromBufferAttribute(i,x+0),f.fromBufferAttribute(i,x+1),h.fromBufferAttribute(i,x+2),v.subVectors(h,f),_.subVectors(u,f),v.cross(_),r.setXYZ(x+0,v.x,v.y,v.z),r.setXYZ(x+1,v.x,v.y,v.z),r.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)yn.fromBufferAttribute(e,i),yn.normalize(),e.setXYZ(i,yn.x,yn.y,yn.z)}toNonIndexed(){function e(d,p){const g=d.array,v=d.itemSize,_=d.normalized,x=new g.constructor(p.length*v);let M=0,E=0;for(let b=0,y=p.length;b<y;b++){d.isInterleavedBufferAttribute?M=p[b]*d.data.stride+d.offset:M=p[b]*v;for(let S=0;S<v;S++)x[E++]=g[M++]}return new Zi(x,v,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Aa,r=this.index.array,u=this.attributes;for(const d in u){const p=u[d],g=e(p,r);i.setAttribute(d,g)}const f=this.morphAttributes;for(const d in f){const p=[],g=f[d];for(let v=0,_=g.length;v<_;v++){const x=g[v],M=e(x,r);p.push(M)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const g=h[d];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(e[g]=p[g]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const p in r){const g=r[p];e.data.attributes[p]=g.toJSON(e.data)}const u={};let f=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],v=[];for(let _=0,x=g.length;_<x;_++){const M=g[_];v.push(M.toJSON(e.data))}v.length>0&&(u[p]=v,f=!0)}f&&(e.data.morphAttributes=u,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(i));const u=e.attributes;for(const g in u){const v=u[g];this.setAttribute(g,v.clone(i))}const f=e.morphAttributes;for(const g in f){const v=[],_=f[g];for(let x=0,M=_.length;x<M;x++)v.push(_[x].clone(i));this.morphAttributes[g]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let g=0,v=h.length;g<v;g++){const _=h[g];this.addGroup(_.start,_.count,_.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const W0=new Ze,Is=new Ic,ic=new zc,Z0=new Q,ac=new Q,sc=new Q,rc=new Q,Hd=new Q,oc=new Q,K0=new Q,lc=new Q;class Ei extends Sn{constructor(e=new Aa,i=new $p){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const u=i[r[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const r=this.geometry,u=r.attributes.position,f=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(u,e);const d=this.morphTargetInfluences;if(f&&d){oc.set(0,0,0);for(let p=0,g=f.length;p<g;p++){const v=d[p],_=f[p];v!==0&&(Hd.fromBufferAttribute(_,e),h?oc.addScaledVector(Hd,v):oc.addScaledVector(Hd.sub(i),v))}i.add(oc)}return i}raycast(e,i){const r=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),ic.copy(r.boundingSphere),ic.applyMatrix4(f),Is.copy(e.ray).recast(e.near),!(ic.containsPoint(Is.origin)===!1&&(Is.intersectSphere(ic,Z0)===null||Is.origin.distanceToSquared(Z0)>(e.far-e.near)**2))&&(W0.copy(f).invert(),Is.copy(e.ray).applyMatrix4(W0),!(r.boundingBox!==null&&Is.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Is)))}_computeIntersections(e,i,r){let u;const f=this.geometry,h=this.material,d=f.index,p=f.attributes.position,g=f.attributes.uv,v=f.attributes.uv1,_=f.attributes.normal,x=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,b=x.length;E<b;E++){const y=x[E],S=h[y.materialIndex],O=Math.max(y.start,M.start),L=Math.min(d.count,Math.min(y.start+y.count,M.start+M.count));for(let D=O,nt=L;D<nt;D+=3){const F=d.getX(D),z=d.getX(D+1),G=d.getX(D+2);u=uc(this,S,e,r,g,v,_,F,z,G),u&&(u.faceIndex=Math.floor(D/3),u.face.materialIndex=y.materialIndex,i.push(u))}}else{const E=Math.max(0,M.start),b=Math.min(d.count,M.start+M.count);for(let y=E,S=b;y<S;y+=3){const O=d.getX(y),L=d.getX(y+1),D=d.getX(y+2);u=uc(this,h,e,r,g,v,_,O,L,D),u&&(u.faceIndex=Math.floor(y/3),i.push(u))}}else if(p!==void 0)if(Array.isArray(h))for(let E=0,b=x.length;E<b;E++){const y=x[E],S=h[y.materialIndex],O=Math.max(y.start,M.start),L=Math.min(p.count,Math.min(y.start+y.count,M.start+M.count));for(let D=O,nt=L;D<nt;D+=3){const F=D,z=D+1,G=D+2;u=uc(this,S,e,r,g,v,_,F,z,G),u&&(u.faceIndex=Math.floor(D/3),u.face.materialIndex=y.materialIndex,i.push(u))}}else{const E=Math.max(0,M.start),b=Math.min(p.count,M.start+M.count);for(let y=E,S=b;y<S;y+=3){const O=y,L=y+1,D=y+2;u=uc(this,h,e,r,g,v,_,O,L,D),u&&(u.faceIndex=Math.floor(y/3),i.push(u))}}}}function wT(o,e,i,r,u,f,h,d){let p;if(e.side===Kn?p=r.intersectTriangle(h,f,u,!0,d):p=r.intersectTriangle(u,f,h,e.side===fs,d),p===null)return null;lc.copy(d),lc.applyMatrix4(o.matrixWorld);const g=i.ray.origin.distanceTo(lc);return g<i.near||g>i.far?null:{distance:g,point:lc.clone(),object:o}}function uc(o,e,i,r,u,f,h,d,p,g){o.getVertexPosition(d,ac),o.getVertexPosition(p,sc),o.getVertexPosition(g,rc);const v=wT(o,e,i,r,ac,sc,rc,K0);if(v){const _=new Q;Mi.getBarycoord(K0,ac,sc,rc,_),u&&(v.uv=Mi.getInterpolatedAttribute(u,d,p,g,_,new ce)),f&&(v.uv1=Mi.getInterpolatedAttribute(f,d,p,g,_,new ce)),h&&(v.normal=Mi.getInterpolatedAttribute(h,d,p,g,_,new Q),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const x={a:d,b:p,c:g,normal:new Q,materialIndex:0};Mi.getNormal(ac,sc,rc,x.normal),v.face=x,v.barycoord=_}return v}class fo extends Aa{constructor(e=1,i=1,r=1,u=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:u,heightSegments:f,depthSegments:h};const d=this;u=Math.floor(u),f=Math.floor(f),h=Math.floor(h);const p=[],g=[],v=[],_=[];let x=0,M=0;E("z","y","x",-1,-1,r,i,e,h,f,0),E("z","y","x",1,-1,r,i,-e,h,f,1),E("x","z","y",1,1,e,r,i,u,h,2),E("x","z","y",1,-1,e,r,-i,u,h,3),E("x","y","z",1,-1,e,i,r,u,f,4),E("x","y","z",-1,-1,e,i,-r,u,f,5),this.setIndex(p),this.setAttribute("position",new Ki(g,3)),this.setAttribute("normal",new Ki(v,3)),this.setAttribute("uv",new Ki(_,2));function E(b,y,S,O,L,D,nt,F,z,G,U){const C=D/z,B=nt/G,lt=D/2,rt=nt/2,vt=F/2,dt=z+1,k=G+1;let it=0,K=0;const Mt=new Q;for(let Et=0;Et<k;Et++){const Ft=Et*B-rt;for(let te=0;te<dt;te++){const _e=te*C-lt;Mt[b]=_e*O,Mt[y]=Ft*L,Mt[S]=vt,g.push(Mt.x,Mt.y,Mt.z),Mt[b]=0,Mt[y]=0,Mt[S]=F>0?1:-1,v.push(Mt.x,Mt.y,Mt.z),_.push(te/z),_.push(1-Et/G),it+=1}}for(let Et=0;Et<G;Et++)for(let Ft=0;Ft<z;Ft++){const te=x+Ft+dt*Et,_e=x+Ft+dt*(Et+1),w=x+(Ft+1)+dt*(Et+1),X=x+(Ft+1)+dt*Et;p.push(te,_e,X),p.push(_e,w,X),K+=6}d.addGroup(M,K,U),M+=K,x+=it}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function lo(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const u=o[i][r];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=u.clone():Array.isArray(u)?e[i][r]=u.slice():e[i][r]=u}}return e}function Fn(o){const e={};for(let i=0;i<o.length;i++){const r=lo(o[i]);for(const u in r)e[u]=r[u]}return e}function DT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function uS(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:we.workingColorSpace}const UT={clone:lo,merge:Fn};var NT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,LT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hs extends co{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=NT,this.fragmentShader=LT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lo(e.uniforms),this.uniformsGroups=DT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const u in this.uniforms){const h=this.uniforms[u].value;h&&h.isTexture?i.uniforms[u]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[u]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[u]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[u]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[u]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[u]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[u]={type:"m4",value:h.toArray()}:i.uniforms[u]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const u in this.extensions)this.extensions[u]===!0&&(r[u]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class cS extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Ea}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const rs=new Q,Q0=new ce,J0=new ce;class ci extends cS{constructor(e=50,i=1,r=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=u,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Fp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(_l*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fp*2*Math.atan(Math.tan(_l*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,i){return this.getViewBounds(e,Q0,J0),i.subVectors(J0,Q0)}setViewOffset(e,i,r,u,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(_l*.5*this.fov)/this.zoom,r=2*i,u=this.aspect*r,f=-.5*u;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,g=h.fullHeight;f+=h.offsetX*u/p,i-=h.offsetY*r/g,u*=h.width/p,r*=h.height/g}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,i,i-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const jr=-90,Wr=1;class OT extends Sn{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new ci(jr,Wr,e,i);u.layers=this.layers,this.add(u);const f=new ci(jr,Wr,e,i);f.layers=this.layers,this.add(f);const h=new ci(jr,Wr,e,i);h.layers=this.layers,this.add(h);const d=new ci(jr,Wr,e,i);d.layers=this.layers,this.add(d);const p=new ci(jr,Wr,e,i);p.layers=this.layers,this.add(p);const g=new ci(jr,Wr,e,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,u,f,h,d,p]=i;for(const g of i)this.remove(g);if(e===Ea)r.up.set(0,1,0),r.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===wc)r.up.set(0,-1,0),r.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const g of i)this.add(g),g.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:u}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,p,g,v]=this.children,_=e.getRenderTarget(),x=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const b=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,u),e.render(i,f),e.setRenderTarget(r,1,u),e.render(i,h),e.setRenderTarget(r,2,u),e.render(i,d),e.setRenderTarget(r,3,u),e.render(i,p),e.setRenderTarget(r,4,u),e.render(i,g),r.texture.generateMipmaps=b,e.setRenderTarget(r,5,u),e.render(i,v),e.setRenderTarget(_,x,M),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class fS extends Gn{constructor(e,i,r,u,f,h,d,p,g,v){e=e!==void 0?e:[],i=i!==void 0?i:ao,super(e,i,r,u,f,h,d,p,g,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class PT extends Ws{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},u=[r,r,r,r,r,r];this.texture=new fS(u,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Wi}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new fo(5,5,5),f=new hs({name:"CubemapFromEquirect",uniforms:lo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Kn,blending:us});f.uniforms.tEquirect.value=i;const h=new Ei(u,f),d=i.minFilter;return i.minFilter===Ys&&(i.minFilter=Wi),new OT(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i,r,u){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,r,u);e.setRenderTarget(f)}}const Gd=new Q,zT=new Q,IT=new fe;class os{constructor(e=new Q(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,u){return this.normal.set(e,i,r),this.constant=u,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const u=Gd.subVectors(r,i).cross(zT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(u,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(Gd),u=this.normal.dot(r);if(u===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:i.copy(e.start).addScaledVector(r,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||IT.getNormalMatrix(e),u=this.coplanarPoint(Gd).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-u.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bs=new zc,cc=new Q;class tm{constructor(e=new os,i=new os,r=new os,u=new os,f=new os,h=new os){this.planes=[e,i,r,u,f,h]}set(e,i,r,u,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(r),d[3].copy(u),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=Ea){const r=this.planes,u=e.elements,f=u[0],h=u[1],d=u[2],p=u[3],g=u[4],v=u[5],_=u[6],x=u[7],M=u[8],E=u[9],b=u[10],y=u[11],S=u[12],O=u[13],L=u[14],D=u[15];if(r[0].setComponents(p-f,x-g,y-M,D-S).normalize(),r[1].setComponents(p+f,x+g,y+M,D+S).normalize(),r[2].setComponents(p+h,x+v,y+E,D+O).normalize(),r[3].setComponents(p-h,x-v,y-E,D-O).normalize(),r[4].setComponents(p-d,x-_,y-b,D-L).normalize(),i===Ea)r[5].setComponents(p+d,x+_,y+b,D+L).normalize();else if(i===wc)r[5].setComponents(d,_,b,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Bs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(e){return Bs.center.set(0,0,0),Bs.radius=.7071067811865476,Bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(e){const i=this.planes,r=e.center,u=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<u)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const u=i[r];if(cc.x=u.normal.x>0?e.max.x:e.min.x,cc.y=u.normal.y>0?e.max.y:e.min.y,cc.z=u.normal.z>0?e.max.z:e.min.z,u.distanceToPoint(cc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function hS(){let o=null,e=!1,i=null,r=null;function u(f,h){i(f,h),r=o.requestAnimationFrame(u)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(u),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function BT(o){const e=new WeakMap;function i(d,p){const g=d.array,v=d.usage,_=g.byteLength,x=o.createBuffer();o.bindBuffer(p,x),o.bufferData(p,g,v),d.onUploadCallback();let M;if(g instanceof Float32Array)M=o.FLOAT;else if(g instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=o.SHORT;else if(g instanceof Uint32Array)M=o.UNSIGNED_INT;else if(g instanceof Int32Array)M=o.INT;else if(g instanceof Int8Array)M=o.BYTE;else if(g instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:x,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:d.version,size:_}}function r(d,p,g){const v=p.array,_=p.updateRanges;if(o.bindBuffer(g,d),_.length===0)o.bufferSubData(g,0,v);else{_.sort((M,E)=>M.start-E.start);let x=0;for(let M=1;M<_.length;M++){const E=_[x],b=_[M];b.start<=E.start+E.count+1?E.count=Math.max(E.count,b.start+b.count-E.start):(++x,_[x]=b)}_.length=x+1;for(let M=0,E=_.length;M<E;M++){const b=_[M];o.bufferSubData(g,b.start*v.BYTES_PER_ELEMENT,v,b.start,b.count)}p.clearUpdateRanges()}p.onUploadCallback()}function u(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const g=e.get(d);if(g===void 0)e.set(d,i(d,p));else if(g.version<d.version){if(g.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,d,p),g.version=d.version}}return{get:u,remove:f,update:h}}class El extends Aa{constructor(e=1,i=1,r=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:u};const f=e/2,h=i/2,d=Math.floor(r),p=Math.floor(u),g=d+1,v=p+1,_=e/d,x=i/p,M=[],E=[],b=[],y=[];for(let S=0;S<v;S++){const O=S*x-h;for(let L=0;L<g;L++){const D=L*_-f;E.push(D,-O,0),b.push(0,0,1),y.push(L/d),y.push(1-S/p)}}for(let S=0;S<p;S++)for(let O=0;O<d;O++){const L=O+g*S,D=O+g*(S+1),nt=O+1+g*(S+1),F=O+1+g*S;M.push(L,D,F),M.push(D,nt,F)}this.setIndex(M),this.setAttribute("position",new Ki(E,3)),this.setAttribute("normal",new Ki(b,3)),this.setAttribute("uv",new Ki(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new El(e.width,e.height,e.widthSegments,e.heightSegments)}}var FT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,HT=`#ifdef USE_ALPHAHASH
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
#endif`,GT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,VT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,XT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,YT=`#ifdef USE_AOMAP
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
#endif`,qT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jT=`#ifdef USE_BATCHING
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
#endif`,WT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ZT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,KT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,QT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,JT=`#ifdef USE_IRIDESCENCE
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
#endif`,$T=`#ifdef USE_BUMPMAP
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
#endif`,tb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ib=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ab=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ob=`#if defined( USE_COLOR_ALPHA )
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
#endif`,lb=`#define PI 3.141592653589793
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
} // validated`,ub=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cb=`vec3 transformedNormal = objectNormal;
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
#endif`,fb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,db=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mb="gl_FragColor = linearToOutputTexel( gl_FragColor );",_b=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gb=`#ifdef USE_ENVMAP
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
#endif`,vb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yb=`#ifdef USE_ENVMAP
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
#endif`,Sb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xb=`#ifdef USE_ENVMAP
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
#endif`,Mb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Eb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ab=`#ifdef USE_GRADIENTMAP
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
}`,Rb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Db=`uniform bool receiveShadow;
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
#endif`,Ub=`#ifdef USE_ENVMAP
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
#endif`,Nb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ob=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zb=`PhysicalMaterial material;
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
#endif`,Ib=`struct PhysicalMaterial {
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
}`,Bb=`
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
#endif`,Fb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wb=`#if defined( USE_POINTS_UV )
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
#endif`,Zb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$b=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t1=`#ifdef USE_MORPHTARGETS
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
#endif`,e1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,i1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,o1=`#ifdef USE_NORMALMAP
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
#endif`,l1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,p1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,E1=`float getShadowMask() {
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
}`,T1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b1=`#ifdef USE_SKINNING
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
#endif`,A1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R1=`#ifdef USE_SKINNING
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
#endif`,C1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N1=`#ifdef USE_TRANSMISSION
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
#endif`,L1=`#ifdef USE_TRANSMISSION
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
#endif`,O1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const B1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F1=`uniform sampler2D t2D;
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
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,V1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k1=`#include <common>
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
}`,Y1=`#if DEPTH_PACKING == 3200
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
}`,q1=`#define DISTANCE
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
}`,j1=`#define DISTANCE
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
}`,W1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K1=`uniform float scale;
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
}`,Q1=`uniform vec3 diffuse;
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
}`,J1=`#include <common>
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
}`,$1=`uniform vec3 diffuse;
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
}`,tA=`#define LAMBERT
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
}`,eA=`#define LAMBERT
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
}`,nA=`#define MATCAP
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
}`,iA=`#define MATCAP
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
}`,aA=`#define NORMAL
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
}`,sA=`#define NORMAL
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
}`,rA=`#define PHONG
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
}`,oA=`#define PHONG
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
}`,lA=`#define STANDARD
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
}`,uA=`#define STANDARD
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
}`,cA=`#define TOON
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
}`,fA=`#define TOON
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
}`,hA=`uniform float size;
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
}`,dA=`uniform vec3 diffuse;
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
}`,pA=`#include <common>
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
}`,mA=`uniform vec3 color;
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
}`,_A=`uniform float rotation;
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
}`,gA=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:FT,alphahash_pars_fragment:HT,alphamap_fragment:GT,alphamap_pars_fragment:VT,alphatest_fragment:XT,alphatest_pars_fragment:kT,aomap_fragment:YT,aomap_pars_fragment:qT,batching_pars_vertex:jT,batching_vertex:WT,begin_vertex:ZT,beginnormal_vertex:KT,bsdfs:QT,iridescence_fragment:JT,bumpmap_pars_fragment:$T,clipping_planes_fragment:tb,clipping_planes_pars_fragment:eb,clipping_planes_pars_vertex:nb,clipping_planes_vertex:ib,color_fragment:ab,color_pars_fragment:sb,color_pars_vertex:rb,color_vertex:ob,common:lb,cube_uv_reflection_fragment:ub,defaultnormal_vertex:cb,displacementmap_pars_vertex:fb,displacementmap_vertex:hb,emissivemap_fragment:db,emissivemap_pars_fragment:pb,colorspace_fragment:mb,colorspace_pars_fragment:_b,envmap_fragment:gb,envmap_common_pars_fragment:vb,envmap_pars_fragment:yb,envmap_pars_vertex:Sb,envmap_physical_pars_fragment:Ub,envmap_vertex:xb,fog_vertex:Mb,fog_pars_vertex:Eb,fog_fragment:Tb,fog_pars_fragment:bb,gradientmap_pars_fragment:Ab,lightmap_pars_fragment:Rb,lights_lambert_fragment:Cb,lights_lambert_pars_fragment:wb,lights_pars_begin:Db,lights_toon_fragment:Nb,lights_toon_pars_fragment:Lb,lights_phong_fragment:Ob,lights_phong_pars_fragment:Pb,lights_physical_fragment:zb,lights_physical_pars_fragment:Ib,lights_fragment_begin:Bb,lights_fragment_maps:Fb,lights_fragment_end:Hb,logdepthbuf_fragment:Gb,logdepthbuf_pars_fragment:Vb,logdepthbuf_pars_vertex:Xb,logdepthbuf_vertex:kb,map_fragment:Yb,map_pars_fragment:qb,map_particle_fragment:jb,map_particle_pars_fragment:Wb,metalnessmap_fragment:Zb,metalnessmap_pars_fragment:Kb,morphinstance_vertex:Qb,morphcolor_vertex:Jb,morphnormal_vertex:$b,morphtarget_pars_vertex:t1,morphtarget_vertex:e1,normal_fragment_begin:n1,normal_fragment_maps:i1,normal_pars_fragment:a1,normal_pars_vertex:s1,normal_vertex:r1,normalmap_pars_fragment:o1,clearcoat_normal_fragment_begin:l1,clearcoat_normal_fragment_maps:u1,clearcoat_pars_fragment:c1,iridescence_pars_fragment:f1,opaque_fragment:h1,packing:d1,premultiplied_alpha_fragment:p1,project_vertex:m1,dithering_fragment:_1,dithering_pars_fragment:g1,roughnessmap_fragment:v1,roughnessmap_pars_fragment:y1,shadowmap_pars_fragment:S1,shadowmap_pars_vertex:x1,shadowmap_vertex:M1,shadowmask_pars_fragment:E1,skinbase_vertex:T1,skinning_pars_vertex:b1,skinning_vertex:A1,skinnormal_vertex:R1,specularmap_fragment:C1,specularmap_pars_fragment:w1,tonemapping_fragment:D1,tonemapping_pars_fragment:U1,transmission_fragment:N1,transmission_pars_fragment:L1,uv_pars_fragment:O1,uv_pars_vertex:P1,uv_vertex:z1,worldpos_vertex:I1,background_vert:B1,background_frag:F1,backgroundCube_vert:H1,backgroundCube_frag:G1,cube_vert:V1,cube_frag:X1,depth_vert:k1,depth_frag:Y1,distanceRGBA_vert:q1,distanceRGBA_frag:j1,equirect_vert:W1,equirect_frag:Z1,linedashed_vert:K1,linedashed_frag:Q1,meshbasic_vert:J1,meshbasic_frag:$1,meshlambert_vert:tA,meshlambert_frag:eA,meshmatcap_vert:nA,meshmatcap_frag:iA,meshnormal_vert:aA,meshnormal_frag:sA,meshphong_vert:rA,meshphong_frag:oA,meshphysical_vert:lA,meshphysical_frag:uA,meshtoon_vert:cA,meshtoon_frag:fA,points_vert:hA,points_frag:dA,shadow_vert:pA,shadow_frag:mA,sprite_vert:_A,sprite_frag:gA},Ut={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},ji={basic:{uniforms:Fn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Fn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Me(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Fn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Fn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Fn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Me(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Fn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Fn([Ut.points,Ut.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Fn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Fn([Ut.common,Ut.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Fn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Fn([Ut.sprite,Ut.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:Fn([Ut.common,Ut.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:Fn([Ut.lights,Ut.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};ji.physical={uniforms:Fn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const fc={r:0,b:0,g:0},Fs=new Qi,vA=new Ze;function yA(o,e,i,r,u,f,h){const d=new Me(0);let p=f===!0?0:1,g,v,_=null,x=0,M=null;function E(O){let L=O.isScene===!0?O.background:null;return L&&L.isTexture&&(L=(O.backgroundBlurriness>0?i:e).get(L)),L}function b(O){let L=!1;const D=E(O);D===null?S(d,p):D&&D.isColor&&(S(D,1),L=!0);const nt=o.xr.getEnvironmentBlendMode();nt==="additive"?r.buffers.color.setClear(0,0,0,1,h):nt==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||L)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(O,L){const D=E(L);D&&(D.isCubeTexture||D.mapping===Oc)?(v===void 0&&(v=new Ei(new fo(1,1,1),new hs({name:"BackgroundCubeMaterial",uniforms:lo(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(nt,F,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(v)),Fs.copy(L.backgroundRotation),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),v.material.uniforms.envMap.value=D,v.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(vA.makeRotationFromEuler(Fs)),v.material.toneMapped=we.getTransfer(D.colorSpace)!==Fe,(_!==D||x!==D.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,_=D,x=D.version,M=o.toneMapping),v.layers.enableAll(),O.unshift(v,v.geometry,v.material,0,0,null)):D&&D.isTexture&&(g===void 0&&(g=new Ei(new El(2,2),new hs({name:"BackgroundMaterial",uniforms:lo(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(g)),g.material.uniforms.t2D.value=D,g.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,g.material.toneMapped=we.getTransfer(D.colorSpace)!==Fe,D.matrixAutoUpdate===!0&&D.updateMatrix(),g.material.uniforms.uvTransform.value.copy(D.matrix),(_!==D||x!==D.version||M!==o.toneMapping)&&(g.material.needsUpdate=!0,_=D,x=D.version,M=o.toneMapping),g.layers.enableAll(),O.unshift(g,g.geometry,g.material,0,0,null))}function S(O,L){O.getRGB(fc,uS(o)),r.buffers.color.setClear(fc.r,fc.g,fc.b,L,h)}return{getClearColor:function(){return d},setClearColor:function(O,L=1){d.set(O),p=L,S(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(O){p=O,S(d,p)},render:b,addToRenderList:y}}function SA(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},u=x(null);let f=u,h=!1;function d(C,B,lt,rt,vt){let dt=!1;const k=_(rt,lt,B);f!==k&&(f=k,g(f.object)),dt=M(C,rt,lt,vt),dt&&E(C,rt,lt,vt),vt!==null&&e.update(vt,o.ELEMENT_ARRAY_BUFFER),(dt||h)&&(h=!1,D(C,B,lt,rt),vt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(vt).buffer))}function p(){return o.createVertexArray()}function g(C){return o.bindVertexArray(C)}function v(C){return o.deleteVertexArray(C)}function _(C,B,lt){const rt=lt.wireframe===!0;let vt=r[C.id];vt===void 0&&(vt={},r[C.id]=vt);let dt=vt[B.id];dt===void 0&&(dt={},vt[B.id]=dt);let k=dt[rt];return k===void 0&&(k=x(p()),dt[rt]=k),k}function x(C){const B=[],lt=[],rt=[];for(let vt=0;vt<i;vt++)B[vt]=0,lt[vt]=0,rt[vt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:lt,attributeDivisors:rt,object:C,attributes:{},index:null}}function M(C,B,lt,rt){const vt=f.attributes,dt=B.attributes;let k=0;const it=lt.getAttributes();for(const K in it)if(it[K].location>=0){const Et=vt[K];let Ft=dt[K];if(Ft===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(Ft=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(Ft=C.instanceColor)),Et===void 0||Et.attribute!==Ft||Ft&&Et.data!==Ft.data)return!0;k++}return f.attributesNum!==k||f.index!==rt}function E(C,B,lt,rt){const vt={},dt=B.attributes;let k=0;const it=lt.getAttributes();for(const K in it)if(it[K].location>=0){let Et=dt[K];Et===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(Et=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(Et=C.instanceColor));const Ft={};Ft.attribute=Et,Et&&Et.data&&(Ft.data=Et.data),vt[K]=Ft,k++}f.attributes=vt,f.attributesNum=k,f.index=rt}function b(){const C=f.newAttributes;for(let B=0,lt=C.length;B<lt;B++)C[B]=0}function y(C){S(C,0)}function S(C,B){const lt=f.newAttributes,rt=f.enabledAttributes,vt=f.attributeDivisors;lt[C]=1,rt[C]===0&&(o.enableVertexAttribArray(C),rt[C]=1),vt[C]!==B&&(o.vertexAttribDivisor(C,B),vt[C]=B)}function O(){const C=f.newAttributes,B=f.enabledAttributes;for(let lt=0,rt=B.length;lt<rt;lt++)B[lt]!==C[lt]&&(o.disableVertexAttribArray(lt),B[lt]=0)}function L(C,B,lt,rt,vt,dt,k){k===!0?o.vertexAttribIPointer(C,B,lt,vt,dt):o.vertexAttribPointer(C,B,lt,rt,vt,dt)}function D(C,B,lt,rt){b();const vt=rt.attributes,dt=lt.getAttributes(),k=B.defaultAttributeValues;for(const it in dt){const K=dt[it];if(K.location>=0){let Mt=vt[it];if(Mt===void 0&&(it==="instanceMatrix"&&C.instanceMatrix&&(Mt=C.instanceMatrix),it==="instanceColor"&&C.instanceColor&&(Mt=C.instanceColor)),Mt!==void 0){const Et=Mt.normalized,Ft=Mt.itemSize,te=e.get(Mt);if(te===void 0)continue;const _e=te.buffer,w=te.type,X=te.bytesPerElement,mt=w===o.INT||w===o.UNSIGNED_INT||Mt.gpuType===qp;if(Mt.isInterleavedBufferAttribute){const ot=Mt.data,Rt=ot.stride,Dt=Mt.offset;if(ot.isInstancedInterleavedBuffer){for(let gt=0;gt<K.locationSize;gt++)S(K.location+gt,ot.meshPerAttribute);C.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let gt=0;gt<K.locationSize;gt++)y(K.location+gt);o.bindBuffer(o.ARRAY_BUFFER,_e);for(let gt=0;gt<K.locationSize;gt++)L(K.location+gt,Ft/K.locationSize,w,Et,Rt*X,(Dt+Ft/K.locationSize*gt)*X,mt)}else{if(Mt.isInstancedBufferAttribute){for(let ot=0;ot<K.locationSize;ot++)S(K.location+ot,Mt.meshPerAttribute);C.isInstancedMesh!==!0&&rt._maxInstanceCount===void 0&&(rt._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let ot=0;ot<K.locationSize;ot++)y(K.location+ot);o.bindBuffer(o.ARRAY_BUFFER,_e);for(let ot=0;ot<K.locationSize;ot++)L(K.location+ot,Ft/K.locationSize,w,Et,Ft*X,Ft/K.locationSize*ot*X,mt)}}else if(k!==void 0){const Et=k[it];if(Et!==void 0)switch(Et.length){case 2:o.vertexAttrib2fv(K.location,Et);break;case 3:o.vertexAttrib3fv(K.location,Et);break;case 4:o.vertexAttrib4fv(K.location,Et);break;default:o.vertexAttrib1fv(K.location,Et)}}}}O()}function nt(){G();for(const C in r){const B=r[C];for(const lt in B){const rt=B[lt];for(const vt in rt)v(rt[vt].object),delete rt[vt];delete B[lt]}delete r[C]}}function F(C){if(r[C.id]===void 0)return;const B=r[C.id];for(const lt in B){const rt=B[lt];for(const vt in rt)v(rt[vt].object),delete rt[vt];delete B[lt]}delete r[C.id]}function z(C){for(const B in r){const lt=r[B];if(lt[C.id]===void 0)continue;const rt=lt[C.id];for(const vt in rt)v(rt[vt].object),delete rt[vt];delete lt[C.id]}}function G(){U(),h=!0,f!==u&&(f=u,g(f.object))}function U(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:d,reset:G,resetDefaultState:U,dispose:nt,releaseStatesOfGeometry:F,releaseStatesOfProgram:z,initAttributes:b,enableAttribute:y,disableUnusedAttributes:O}}function xA(o,e,i){let r;function u(g){r=g}function f(g,v){o.drawArrays(r,g,v),i.update(v,r,1)}function h(g,v,_){_!==0&&(o.drawArraysInstanced(r,g,v,_),i.update(v,r,_))}function d(g,v,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,g,0,v,0,_);let M=0;for(let E=0;E<_;E++)M+=v[E];i.update(M,r,1)}function p(g,v,_,x){if(_===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let E=0;E<g.length;E++)h(g[E],v[E],x[E]);else{M.multiDrawArraysInstancedWEBGL(r,g,0,v,0,x,0,_);let E=0;for(let b=0;b<_;b++)E+=v[b]*x[b];i.update(E,r,1)}}this.setMode=u,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function MA(o,e,i,r){let u;function f(){if(u!==void 0)return u;if(e.has("EXT_texture_filter_anisotropic")===!0){const z=e.get("EXT_texture_filter_anisotropic");u=o.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function h(z){return!(z!==Li&&r.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(z){const G=z===Sl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(z!==ba&&r.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==Ma&&!G)}function p(z){if(z==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const v=p(g);v!==g&&(console.warn("THREE.WebGLRenderer:",g,"not supported, using",v,"instead."),g=v);const _=i.logarithmicDepthBuffer===!0,x=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),O=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),L=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),nt=E>0,F=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:g,logarithmicDepthBuffer:_,reverseDepthBuffer:x,maxTextures:M,maxVertexTextures:E,maxTextureSize:b,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:O,maxVaryings:L,maxFragmentUniforms:D,vertexTextures:nt,maxSamples:F}}function EA(o){const e=this;let i=null,r=0,u=!1,f=!1;const h=new os,d=new fe,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,x){const M=_.length!==0||x||r!==0||u;return u=x,r=_.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(_,x){i=v(_,x,0)},this.setState=function(_,x,M){const E=_.clippingPlanes,b=_.clipIntersection,y=_.clipShadows,S=o.get(_);if(!u||E===null||E.length===0||f&&!y)f?v(null):g();else{const O=f?0:r,L=O*4;let D=S.clippingState||null;p.value=D,D=v(E,x,L,M);for(let nt=0;nt!==L;++nt)D[nt]=i[nt];S.clippingState=D,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=O}};function g(){p.value!==i&&(p.value=i,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(_,x,M,E){const b=_!==null?_.length:0;let y=null;if(b!==0){if(y=p.value,E!==!0||y===null){const S=M+b*4,O=x.matrixWorldInverse;d.getNormalMatrix(O),(y===null||y.length<S)&&(y=new Float32Array(S));for(let L=0,D=M;L!==b;++L,D+=4)h.copy(_[L]).applyMatrix4(O,d),h.normal.toArray(y,D),y[D+3]=h.constant}p.value=y,p.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,y}}function TA(o){let e=new WeakMap;function i(h,d){return d===up?h.mapping=ao:d===cp&&(h.mapping=so),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===up||d===cp)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const g=new PT(p.height);return g.fromEquirectangularTexture(o,h),e.set(h,g),h.addEventListener("dispose",u),i(g.texture,h.mapping)}else return null}}return h}function u(h){const d=h.target;d.removeEventListener("dispose",u);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){e=new WeakMap}return{get:r,dispose:f}}class gl extends cS{constructor(e=-1,i=1,r=1,u=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=u,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,u,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=u,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=r-e,h=r+e,d=u+i,p=u-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=g*this.view.offsetX,h=f+g*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const Jr=4,$0=[.125,.215,.35,.446,.526,.582],Xs=20,Vd=new gl,ty=new Me;let Xd=null,kd=0,Yd=0,qd=!1;const Gs=(1+Math.sqrt(5))/2,Zr=1/Gs,ey=[new Q(-Gs,Zr,0),new Q(Gs,Zr,0),new Q(-Zr,0,Gs),new Q(Zr,0,Gs),new Q(0,Gs,-Zr),new Q(0,Gs,Zr),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)];class ny{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,r=.1,u=100){Xd=this._renderer.getRenderTarget(),kd=this._renderer.getActiveCubeFace(),Yd=this._renderer.getActiveMipmapLevel(),qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(e,r,u,f),i>0&&this._blur(f,0,0,i),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ay(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xd,kd,Yd),this._renderer.xr.enabled=qd,e.scissorTest=!1,hc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===ao||e.mapping===so?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xd=this._renderer.getRenderTarget(),kd=this._renderer.getActiveCubeFace(),Yd=this._renderer.getActiveMipmapLevel(),qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Wi,minFilter:Wi,generateMipmaps:!1,type:Sl,format:Li,colorSpace:uo,depthBuffer:!1},u=iy(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=iy(e,i,r);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bA(f)),this._blurMaterial=AA(f,e,i)}return u}_compileMaterial(e){const i=new Ei(this._lodPlanes[0],e);this._renderer.compile(i,Vd)}_sceneToCubeUV(e,i,r,u){const d=new ci(90,1,i,r),p=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],v=this._renderer,_=v.autoClear,x=v.toneMapping;v.getClearColor(ty),v.toneMapping=cs,v.autoClear=!1;const M=new $p({name:"PMREM.Background",side:Kn,depthWrite:!1,depthTest:!1}),E=new Ei(new fo,M);let b=!1;const y=e.background;y?y.isColor&&(M.color.copy(y),e.background=null,b=!0):(M.color.copy(ty),b=!0);for(let S=0;S<6;S++){const O=S%3;O===0?(d.up.set(0,p[S],0),d.lookAt(g[S],0,0)):O===1?(d.up.set(0,0,p[S]),d.lookAt(0,g[S],0)):(d.up.set(0,p[S],0),d.lookAt(0,0,g[S]));const L=this._cubeSize;hc(u,O*L,S>2?L:0,L,L),v.setRenderTarget(u),b&&v.render(E,d),v.render(e,d)}E.geometry.dispose(),E.material.dispose(),v.toneMapping=x,v.autoClear=_,e.background=y}_textureToCubeUV(e,i){const r=this._renderer,u=e.mapping===ao||e.mapping===so;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=sy()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ay());const f=u?this._cubemapMaterial:this._equirectMaterial,h=new Ei(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=e;const p=this._cubeSize;hc(i,0,0,3*p,2*p),r.setRenderTarget(i),r.render(h,Vd)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const u=this._lodPlanes.length;for(let f=1;f<u;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=ey[(u-f-1)%ey.length];this._blur(e,f-1,f,h,d)}i.autoClear=r}_blur(e,i,r,u,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,r,u,"latitudinal",f),this._halfBlur(h,e,r,r,u,"longitudinal",f)}_halfBlur(e,i,r,u,f,h,d){const p=this._renderer,g=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,_=new Ei(this._lodPlanes[u],g),x=g.uniforms,M=this._sizeLods[r]-1,E=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Xs-1),b=f/E,y=isFinite(f)?1+Math.floor(v*b):Xs;y>Xs&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Xs}`);const S=[];let O=0;for(let z=0;z<Xs;++z){const G=z/b,U=Math.exp(-G*G/2);S.push(U),z===0?O+=U:z<y&&(O+=2*U)}for(let z=0;z<S.length;z++)S[z]=S[z]/O;x.envMap.value=e.texture,x.samples.value=y,x.weights.value=S,x.latitudinal.value=h==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:L}=this;x.dTheta.value=E,x.mipInt.value=L-r;const D=this._sizeLods[u],nt=3*D*(u>L-Jr?u-L+Jr:0),F=4*(this._cubeSize-D);hc(i,nt,F,3*D,2*D),p.setRenderTarget(i),p.render(_,Vd)}}function bA(o){const e=[],i=[],r=[];let u=o;const f=o-Jr+1+$0.length;for(let h=0;h<f;h++){const d=Math.pow(2,u);i.push(d);let p=1/d;h>o-Jr?p=$0[h-o+Jr-1]:h===0&&(p=0),r.push(p);const g=1/(d-2),v=-g,_=1+g,x=[v,v,_,v,_,_,v,v,_,_,v,_],M=6,E=6,b=3,y=2,S=1,O=new Float32Array(b*E*M),L=new Float32Array(y*E*M),D=new Float32Array(S*E*M);for(let F=0;F<M;F++){const z=F%3*2/3-1,G=F>2?0:-1,U=[z,G,0,z+2/3,G,0,z+2/3,G+1,0,z,G,0,z+2/3,G+1,0,z,G+1,0];O.set(U,b*E*F),L.set(x,y*E*F);const C=[F,F,F,F,F,F];D.set(C,S*E*F)}const nt=new Aa;nt.setAttribute("position",new Zi(O,b)),nt.setAttribute("uv",new Zi(L,y)),nt.setAttribute("faceIndex",new Zi(D,S)),e.push(nt),u>Jr&&u--}return{lodPlanes:e,sizeLods:i,sigmas:r}}function iy(o,e,i){const r=new Ws(o,e,i);return r.texture.mapping=Oc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function hc(o,e,i,r,u){o.viewport.set(e,i,r,u),o.scissor.set(e,i,r,u)}function AA(o,e,i){const r=new Float32Array(Xs),u=new Q(0,1,0);return new hs({name:"SphericalGaussianBlur",defines:{n:Xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:em(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function ay(){return new hs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:em(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function sy(){return new hs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:em(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:us,depthTest:!1,depthWrite:!1})}function em(){return`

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
	`}function RA(o){let e=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const p=d.mapping,g=p===up||p===cp,v=p===ao||p===so;if(g||v){let _=e.get(d);const x=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new ny(o)),_=g?i.fromEquirectangular(d,_):i.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),_.texture;if(_!==void 0)return _.texture;{const M=d.image;return g&&M&&M.height>0||v&&M&&u(M)?(i===null&&(i=new ny(o)),_=g?i.fromEquirectangular(d):i.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),d.addEventListener("dispose",f),_.texture):null}}}return d}function u(d){let p=0;const g=6;for(let v=0;v<g;v++)d[v]!==void 0&&p++;return p===g}function f(d){const p=d.target;p.removeEventListener("dispose",f);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function CA(o){const e={};function i(r){if(e[r]!==void 0)return e[r];let u;switch(r){case"WEBGL_depth_texture":u=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":u=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":u=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":u=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:u=o.getExtension(r)}return e[r]=u,u}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const u=i(r);return u===null&&dl("THREE.WebGLRenderer: "+r+" extension not supported."),u}}}function wA(o,e,i,r){const u={},f=new WeakMap;function h(_){const x=_.target;x.index!==null&&e.remove(x.index);for(const E in x.attributes)e.remove(x.attributes[E]);for(const E in x.morphAttributes){const b=x.morphAttributes[E];for(let y=0,S=b.length;y<S;y++)e.remove(b[y])}x.removeEventListener("dispose",h),delete u[x.id];const M=f.get(x);M&&(e.remove(M),f.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function d(_,x){return u[x.id]===!0||(x.addEventListener("dispose",h),u[x.id]=!0,i.memory.geometries++),x}function p(_){const x=_.attributes;for(const E in x)e.update(x[E],o.ARRAY_BUFFER);const M=_.morphAttributes;for(const E in M){const b=M[E];for(let y=0,S=b.length;y<S;y++)e.update(b[y],o.ARRAY_BUFFER)}}function g(_){const x=[],M=_.index,E=_.attributes.position;let b=0;if(M!==null){const O=M.array;b=M.version;for(let L=0,D=O.length;L<D;L+=3){const nt=O[L+0],F=O[L+1],z=O[L+2];x.push(nt,F,F,z,z,nt)}}else if(E!==void 0){const O=E.array;b=E.version;for(let L=0,D=O.length/3-1;L<D;L+=3){const nt=L+0,F=L+1,z=L+2;x.push(nt,F,F,z,z,nt)}}else return;const y=new(iS(x)?lS:oS)(x,1);y.version=b;const S=f.get(_);S&&e.remove(S),f.set(_,y)}function v(_){const x=f.get(_);if(x){const M=_.index;M!==null&&x.version<M.version&&g(_)}else g(_);return f.get(_)}return{get:d,update:p,getWireframeAttribute:v}}function DA(o,e,i){let r;function u(x){r=x}let f,h;function d(x){f=x.type,h=x.bytesPerElement}function p(x,M){o.drawElements(r,M,f,x*h),i.update(M,r,1)}function g(x,M,E){E!==0&&(o.drawElementsInstanced(r,M,f,x*h,E),i.update(M,r,E))}function v(x,M,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,M,0,f,x,0,E);let y=0;for(let S=0;S<E;S++)y+=M[S];i.update(y,r,1)}function _(x,M,E,b){if(E===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let S=0;S<x.length;S++)g(x[S]/h,M[S],b[S]);else{y.multiDrawElementsInstancedWEBGL(r,M,0,f,x,0,b,0,E);let S=0;for(let O=0;O<E;O++)S+=M[O]*b[O];i.update(S,r,1)}}this.setMode=u,this.setIndex=d,this.render=p,this.renderInstances=g,this.renderMultiDraw=v,this.renderMultiDrawInstances=_}function UA(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function u(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:u,update:r}}function NA(o,e,i){const r=new WeakMap,u=new tn;function f(h,d,p){const g=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=v!==void 0?v.length:0;let x=r.get(d);if(x===void 0||x.count!==_){let C=function(){G.dispose(),r.delete(d),d.removeEventListener("dispose",C)};var M=C;x!==void 0&&x.texture.dispose();const E=d.morphAttributes.position!==void 0,b=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],O=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let D=0;E===!0&&(D=1),b===!0&&(D=2),y===!0&&(D=3);let nt=d.attributes.position.count*D,F=1;nt>e.maxTextureSize&&(F=Math.ceil(nt/e.maxTextureSize),nt=e.maxTextureSize);const z=new Float32Array(nt*F*4*_),G=new sS(z,nt,F,_);G.type=Ma,G.needsUpdate=!0;const U=D*4;for(let B=0;B<_;B++){const lt=S[B],rt=O[B],vt=L[B],dt=nt*F*4*B;for(let k=0;k<lt.count;k++){const it=k*U;E===!0&&(u.fromBufferAttribute(lt,k),z[dt+it+0]=u.x,z[dt+it+1]=u.y,z[dt+it+2]=u.z,z[dt+it+3]=0),b===!0&&(u.fromBufferAttribute(rt,k),z[dt+it+4]=u.x,z[dt+it+5]=u.y,z[dt+it+6]=u.z,z[dt+it+7]=0),y===!0&&(u.fromBufferAttribute(vt,k),z[dt+it+8]=u.x,z[dt+it+9]=u.y,z[dt+it+10]=u.z,z[dt+it+11]=vt.itemSize===4?u.w:1)}}x={count:_,texture:G,size:new ce(nt,F)},r.set(d,x),d.addEventListener("dispose",C)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let E=0;for(let y=0;y<g.length;y++)E+=g[y];const b=d.morphTargetsRelative?1:1-E;p.getUniforms().setValue(o,"morphTargetBaseInfluence",b),p.getUniforms().setValue(o,"morphTargetInfluences",g)}p.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:f}}function LA(o,e,i,r){let u=new WeakMap;function f(p){const g=r.render.frame,v=p.geometry,_=e.get(p,v);if(u.get(_)!==g&&(e.update(_),u.set(_,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),u.get(p)!==g&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),u.set(p,g))),p.isSkinnedMesh){const x=p.skeleton;u.get(x)!==g&&(x.update(),u.set(x,g))}return _}function h(){u=new WeakMap}function d(p){const g=p.target;g.removeEventListener("dispose",d),i.remove(g.instanceMatrix),g.instanceColor!==null&&i.remove(g.instanceColor)}return{update:f,dispose:h}}class dS extends Gn{constructor(e,i,r,u,f,h,d,p,g,v=eo){if(v!==eo&&v!==oo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&v===eo&&(r=js),r===void 0&&v===oo&&(r=ro),super(null,u,f,h,d,p,v,r,g),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=d!==void 0?d:Oi,this.minFilter=p!==void 0?p:Oi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const pS=new Gn,ry=new dS(1,1),mS=new sS,_S=new yT,gS=new fS,oy=[],ly=[],uy=new Float32Array(16),cy=new Float32Array(9),fy=new Float32Array(4);function ho(o,e,i){const r=o[0];if(r<=0||r>0)return o;const u=e*i;let f=oy[u];if(f===void 0&&(f=new Float32Array(u),oy[u]=f),e!==0){r.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function hn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function dn(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function Bc(o,e){let i=ly[e];i===void 0&&(i=new Int32Array(e),ly[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function OA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function PA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(hn(i,e))return;o.uniform2fv(this.addr,e),dn(i,e)}}function zA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(hn(i,e))return;o.uniform3fv(this.addr,e),dn(i,e)}}function IA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(hn(i,e))return;o.uniform4fv(this.addr,e),dn(i,e)}}function BA(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(hn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),dn(i,e)}else{if(hn(i,r))return;fy.set(r),o.uniformMatrix2fv(this.addr,!1,fy),dn(i,r)}}function FA(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(hn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),dn(i,e)}else{if(hn(i,r))return;cy.set(r),o.uniformMatrix3fv(this.addr,!1,cy),dn(i,r)}}function HA(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(hn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),dn(i,e)}else{if(hn(i,r))return;uy.set(r),o.uniformMatrix4fv(this.addr,!1,uy),dn(i,r)}}function GA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function VA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(hn(i,e))return;o.uniform2iv(this.addr,e),dn(i,e)}}function XA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(hn(i,e))return;o.uniform3iv(this.addr,e),dn(i,e)}}function kA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(hn(i,e))return;o.uniform4iv(this.addr,e),dn(i,e)}}function YA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function qA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(hn(i,e))return;o.uniform2uiv(this.addr,e),dn(i,e)}}function jA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(hn(i,e))return;o.uniform3uiv(this.addr,e),dn(i,e)}}function WA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(hn(i,e))return;o.uniform4uiv(this.addr,e),dn(i,e)}}function ZA(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(ry.compareFunction=nS,f=ry):f=pS,i.setTexture2D(e||f,u)}function KA(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),i.setTexture3D(e||_S,u)}function QA(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),i.setTextureCube(e||gS,u)}function JA(o,e,i){const r=this.cache,u=i.allocateTextureUnit();r[0]!==u&&(o.uniform1i(this.addr,u),r[0]=u),i.setTexture2DArray(e||mS,u)}function $A(o){switch(o){case 5126:return OA;case 35664:return PA;case 35665:return zA;case 35666:return IA;case 35674:return BA;case 35675:return FA;case 35676:return HA;case 5124:case 35670:return GA;case 35667:case 35671:return VA;case 35668:case 35672:return XA;case 35669:case 35673:return kA;case 5125:return YA;case 36294:return qA;case 36295:return jA;case 36296:return WA;case 35678:case 36198:case 36298:case 36306:case 35682:return ZA;case 35679:case 36299:case 36307:return KA;case 35680:case 36300:case 36308:case 36293:return QA;case 36289:case 36303:case 36311:case 36292:return JA}}function tR(o,e){o.uniform1fv(this.addr,e)}function eR(o,e){const i=ho(e,this.size,2);o.uniform2fv(this.addr,i)}function nR(o,e){const i=ho(e,this.size,3);o.uniform3fv(this.addr,i)}function iR(o,e){const i=ho(e,this.size,4);o.uniform4fv(this.addr,i)}function aR(o,e){const i=ho(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function sR(o,e){const i=ho(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function rR(o,e){const i=ho(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function oR(o,e){o.uniform1iv(this.addr,e)}function lR(o,e){o.uniform2iv(this.addr,e)}function uR(o,e){o.uniform3iv(this.addr,e)}function cR(o,e){o.uniform4iv(this.addr,e)}function fR(o,e){o.uniform1uiv(this.addr,e)}function hR(o,e){o.uniform2uiv(this.addr,e)}function dR(o,e){o.uniform3uiv(this.addr,e)}function pR(o,e){o.uniform4uiv(this.addr,e)}function mR(o,e,i){const r=this.cache,u=e.length,f=Bc(i,u);hn(r,f)||(o.uniform1iv(this.addr,f),dn(r,f));for(let h=0;h!==u;++h)i.setTexture2D(e[h]||pS,f[h])}function _R(o,e,i){const r=this.cache,u=e.length,f=Bc(i,u);hn(r,f)||(o.uniform1iv(this.addr,f),dn(r,f));for(let h=0;h!==u;++h)i.setTexture3D(e[h]||_S,f[h])}function gR(o,e,i){const r=this.cache,u=e.length,f=Bc(i,u);hn(r,f)||(o.uniform1iv(this.addr,f),dn(r,f));for(let h=0;h!==u;++h)i.setTextureCube(e[h]||gS,f[h])}function vR(o,e,i){const r=this.cache,u=e.length,f=Bc(i,u);hn(r,f)||(o.uniform1iv(this.addr,f),dn(r,f));for(let h=0;h!==u;++h)i.setTexture2DArray(e[h]||mS,f[h])}function yR(o){switch(o){case 5126:return tR;case 35664:return eR;case 35665:return nR;case 35666:return iR;case 35674:return aR;case 35675:return sR;case 35676:return rR;case 5124:case 35670:return oR;case 35667:case 35671:return lR;case 35668:case 35672:return uR;case 35669:case 35673:return cR;case 5125:return fR;case 36294:return hR;case 36295:return dR;case 36296:return pR;case 35678:case 36198:case 36298:case 36306:case 35682:return mR;case 35679:case 36299:case 36307:return _R;case 35680:case 36300:case 36308:case 36293:return gR;case 36289:case 36303:case 36311:case 36292:return vR}}class SR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=$A(i.type)}}class xR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=yR(i.type)}}class MR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const u=this.seq;for(let f=0,h=u.length;f!==h;++f){const d=u[f];d.setValue(e,i[d.id],r)}}}const jd=/(\w+)(\])?(\[|\.)?/g;function hy(o,e){o.seq.push(e),o.map[e.id]=e}function ER(o,e,i){const r=o.name,u=r.length;for(jd.lastIndex=0;;){const f=jd.exec(r),h=jd.lastIndex;let d=f[1];const p=f[2]==="]",g=f[3];if(p&&(d=d|0),g===void 0||g==="["&&h+2===u){hy(i,g===void 0?new SR(d,o,e):new xR(d,o,e));break}else{let _=i.map[d];_===void 0&&(_=new MR(d),hy(i,_)),i=_}}}class Cc{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let u=0;u<r;++u){const f=e.getActiveUniform(i,u),h=e.getUniformLocation(i,f.name);ER(f,h,this)}}setValue(e,i,r,u){const f=this.map[i];f!==void 0&&f.setValue(e,r,u)}setOptional(e,i,r){const u=i[r];u!==void 0&&this.setValue(e,r,u)}static upload(e,i,r,u){for(let f=0,h=i.length;f!==h;++f){const d=i[f],p=r[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,u)}}static seqWithValue(e,i){const r=[];for(let u=0,f=e.length;u!==f;++u){const h=e[u];h.id in i&&r.push(h)}return r}}function dy(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const TR=37297;let bR=0;function AR(o,e){const i=o.split(`
`),r=[],u=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=u;h<f;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const py=new fe;function RR(o){we._getMatrix(py,we.workingColorSpace,o);const e=`mat3( ${py.elements.map(i=>i.toFixed(4))} )`;switch(we.getTransfer(o)){case Pc:return[e,"LinearTransferOETF"];case Fe:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function my(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),u=o.getShaderInfoLog(e).trim();if(r&&u==="")return"";const f=/ERROR: 0:(\d+)/.exec(u);if(f){const h=parseInt(f[1]);return i.toUpperCase()+`

`+u+`

`+AR(o.getShaderSource(e),h)}else return u}function CR(o,e){const i=RR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function wR(o,e){let i;switch(e){case YE:i="Linear";break;case qE:i="Reinhard";break;case jE:i="Cineon";break;case WE:i="ACESFilmic";break;case KE:i="AgX";break;case QE:i="Neutral";break;case ZE:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const dc=new Q;function DR(){we.getLuminanceCoefficients(dc);const o=dc.x.toFixed(4),e=dc.y.toFixed(4),i=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function UR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pl).join(`
`)}function NR(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function LR(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let u=0;u<r;u++){const f=o.getActiveAttrib(e,u),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function pl(o){return o!==""}function _y(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function gy(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const OR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hp(o){return o.replace(OR,zR)}const PR=new Map;function zR(o,e){let i=he[e];if(i===void 0){const r=PR.get(e);if(r!==void 0)i=he[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Hp(i)}const IR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vy(o){return o.replace(IR,BR)}function BR(o,e,i,r){let u="";for(let f=parseInt(e);f<parseInt(i);f++)u+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function yy(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function FR(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Vy?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===TE?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Sa&&(e="SHADOWMAP_TYPE_VSM"),e}function HR(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case ao:case so:e="ENVMAP_TYPE_CUBE";break;case Oc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function GR(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case so:e="ENVMAP_MODE_REFRACTION";break}return e}function VR(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Xy:e="ENVMAP_BLENDING_MULTIPLY";break;case XE:e="ENVMAP_BLENDING_MIX";break;case kE:e="ENVMAP_BLENDING_ADD";break}return e}function XR(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function kR(o,e,i,r){const u=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=FR(i),g=HR(i),v=GR(i),_=VR(i),x=XR(i),M=UR(i),E=NR(f),b=u.createProgram();let y,S,O=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(pl).join(`
`),y.length>0&&(y+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(pl).join(`
`),S.length>0&&(S+=`
`)):(y=[yy(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pl).join(`
`),S=[yy(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",i.envMap?"#define "+_:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==cs?"#define TONE_MAPPING":"",i.toneMapping!==cs?he.tonemapping_pars_fragment:"",i.toneMapping!==cs?wR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,CR("linearToOutputTexel",i.outputColorSpace),DR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(pl).join(`
`)),h=Hp(h),h=_y(h,i),h=gy(h,i),d=Hp(d),d=_y(d,i),d=gy(d,i),h=vy(h),d=vy(d),i.isRawShaderMaterial!==!0&&(O=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,S=["#define varying in",i.glslVersion===N0?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===N0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const L=O+y+h,D=O+S+d,nt=dy(u,u.VERTEX_SHADER,L),F=dy(u,u.FRAGMENT_SHADER,D);u.attachShader(b,nt),u.attachShader(b,F),i.index0AttributeName!==void 0?u.bindAttribLocation(b,0,i.index0AttributeName):i.morphTargets===!0&&u.bindAttribLocation(b,0,"position"),u.linkProgram(b);function z(B){if(o.debug.checkShaderErrors){const lt=u.getProgramInfoLog(b).trim(),rt=u.getShaderInfoLog(nt).trim(),vt=u.getShaderInfoLog(F).trim();let dt=!0,k=!0;if(u.getProgramParameter(b,u.LINK_STATUS)===!1)if(dt=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,b,nt,F);else{const it=my(u,nt,"vertex"),K=my(u,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(b,u.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+lt+`
`+it+`
`+K)}else lt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",lt):(rt===""||vt==="")&&(k=!1);k&&(B.diagnostics={runnable:dt,programLog:lt,vertexShader:{log:rt,prefix:y},fragmentShader:{log:vt,prefix:S}})}u.deleteShader(nt),u.deleteShader(F),G=new Cc(u,b),U=LR(u,b)}let G;this.getUniforms=function(){return G===void 0&&z(this),G};let U;this.getAttributes=function(){return U===void 0&&z(this),U};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=u.getProgramParameter(b,TR)),C},this.destroy=function(){r.releaseStatesOfProgram(this),u.deleteProgram(b),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=bR++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=nt,this.fragmentShader=F,this}let YR=0;class qR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,u=this._getShaderStage(i),f=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(u)===!1&&(h.add(u),u.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new jR(e),i.set(e,r)),r}}class jR{constructor(e){this.id=YR++,this.code=e,this.usedTimes=0}}function WR(o,e,i,r,u,f,h){const d=new Jp,p=new qR,g=new Set,v=[],_=u.logarithmicDepthBuffer,x=u.vertexTextures;let M=u.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(U){return g.add(U),U===0?"uv":`uv${U}`}function y(U,C,B,lt,rt){const vt=lt.fog,dt=rt.geometry,k=U.isMeshStandardMaterial?lt.environment:null,it=(U.isMeshStandardMaterial?i:e).get(U.envMap||k),K=it&&it.mapping===Oc?it.image.height:null,Mt=E[U.type];U.precision!==null&&(M=u.getMaxPrecision(U.precision),M!==U.precision&&console.warn("THREE.WebGLProgram.getParameters:",U.precision,"not supported, using",M,"instead."));const Et=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,Ft=Et!==void 0?Et.length:0;let te=0;dt.morphAttributes.position!==void 0&&(te=1),dt.morphAttributes.normal!==void 0&&(te=2),dt.morphAttributes.color!==void 0&&(te=3);let _e,w,X,mt;if(Mt){const be=ji[Mt];_e=be.vertexShader,w=be.fragmentShader}else _e=U.vertexShader,w=U.fragmentShader,p.update(U),X=p.getVertexShaderID(U),mt=p.getFragmentShaderID(U);const ot=o.getRenderTarget(),Rt=o.state.buffers.depth.getReversed(),Dt=rt.isInstancedMesh===!0,gt=rt.isBatchedMesh===!0,yt=!!U.map,Tt=!!U.matcap,ge=!!it,j=!!U.aoMap,Ye=!!U.lightMap,ie=!!U.bumpMap,Qt=!!U.normalMap,Ct=!!U.displacementMap,de=!!U.emissiveMap,Wt=!!U.metalnessMap,N=!!U.roughnessMap,A=U.anisotropy>0,$=U.clearcoat>0,ft=U.dispersion>0,xt=U.iridescence>0,pt=U.sheen>0,jt=U.transmission>0,Nt=A&&!!U.anisotropyMap,zt=$&&!!U.clearcoatMap,ye=$&&!!U.clearcoatNormalMap,bt=$&&!!U.clearcoatRoughnessMap,Vt=xt&&!!U.iridescenceMap,$t=xt&&!!U.iridescenceThicknessMap,ne=pt&&!!U.sheenColorMap,Gt=pt&&!!U.sheenRoughnessMap,ve=!!U.specularMap,oe=!!U.specularColorMap,Ie=!!U.specularIntensityMap,H=jt&&!!U.transmissionMap,Lt=jt&&!!U.thicknessMap,ut=!!U.gradientMap,St=!!U.alphaMap,Ot=U.alphaTest>0,Bt=!!U.alphaHash,se=!!U.extensions;let je=cs;U.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(je=o.toneMapping);const pn={shaderID:Mt,shaderType:U.type,shaderName:U.name,vertexShader:_e,fragmentShader:w,defines:U.defines,customVertexShaderID:X,customFragmentShaderID:mt,isRawShaderMaterial:U.isRawShaderMaterial===!0,glslVersion:U.glslVersion,precision:M,batching:gt,batchingColor:gt&&rt._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&rt.instanceColor!==null,instancingMorph:Dt&&rt.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:ot===null?o.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:uo,alphaToCoverage:!!U.alphaToCoverage,map:yt,matcap:Tt,envMap:ge,envMapMode:ge&&it.mapping,envMapCubeUVHeight:K,aoMap:j,lightMap:Ye,bumpMap:ie,normalMap:Qt,displacementMap:x&&Ct,emissiveMap:de,normalMapObjectSpace:Qt&&U.normalMapType===eT,normalMapTangentSpace:Qt&&U.normalMapType===eS,metalnessMap:Wt,roughnessMap:N,anisotropy:A,anisotropyMap:Nt,clearcoat:$,clearcoatMap:zt,clearcoatNormalMap:ye,clearcoatRoughnessMap:bt,dispersion:ft,iridescence:xt,iridescenceMap:Vt,iridescenceThicknessMap:$t,sheen:pt,sheenColorMap:ne,sheenRoughnessMap:Gt,specularMap:ve,specularColorMap:oe,specularIntensityMap:Ie,transmission:jt,transmissionMap:H,thicknessMap:Lt,gradientMap:ut,opaque:U.transparent===!1&&U.blending===to&&U.alphaToCoverage===!1,alphaMap:St,alphaTest:Ot,alphaHash:Bt,combine:U.combine,mapUv:yt&&b(U.map.channel),aoMapUv:j&&b(U.aoMap.channel),lightMapUv:Ye&&b(U.lightMap.channel),bumpMapUv:ie&&b(U.bumpMap.channel),normalMapUv:Qt&&b(U.normalMap.channel),displacementMapUv:Ct&&b(U.displacementMap.channel),emissiveMapUv:de&&b(U.emissiveMap.channel),metalnessMapUv:Wt&&b(U.metalnessMap.channel),roughnessMapUv:N&&b(U.roughnessMap.channel),anisotropyMapUv:Nt&&b(U.anisotropyMap.channel),clearcoatMapUv:zt&&b(U.clearcoatMap.channel),clearcoatNormalMapUv:ye&&b(U.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&b(U.clearcoatRoughnessMap.channel),iridescenceMapUv:Vt&&b(U.iridescenceMap.channel),iridescenceThicknessMapUv:$t&&b(U.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&b(U.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&b(U.sheenRoughnessMap.channel),specularMapUv:ve&&b(U.specularMap.channel),specularColorMapUv:oe&&b(U.specularColorMap.channel),specularIntensityMapUv:Ie&&b(U.specularIntensityMap.channel),transmissionMapUv:H&&b(U.transmissionMap.channel),thicknessMapUv:Lt&&b(U.thicknessMap.channel),alphaMapUv:St&&b(U.alphaMap.channel),vertexTangents:!!dt.attributes.tangent&&(Qt||A),vertexColors:U.vertexColors,vertexAlphas:U.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,pointsUvs:rt.isPoints===!0&&!!dt.attributes.uv&&(yt||St),fog:!!vt,useFog:U.fog===!0,fogExp2:!!vt&&vt.isFogExp2,flatShading:U.flatShading===!0,sizeAttenuation:U.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:Rt,skinning:rt.isSkinnedMesh===!0,morphTargets:dt.morphAttributes.position!==void 0,morphNormals:dt.morphAttributes.normal!==void 0,morphColors:dt.morphAttributes.color!==void 0,morphTargetsCount:Ft,morphTextureStride:te,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:U.dithering,shadowMapEnabled:o.shadowMap.enabled&&B.length>0,shadowMapType:o.shadowMap.type,toneMapping:je,decodeVideoTexture:yt&&U.map.isVideoTexture===!0&&we.getTransfer(U.map.colorSpace)===Fe,decodeVideoTextureEmissive:de&&U.emissiveMap.isVideoTexture===!0&&we.getTransfer(U.emissiveMap.colorSpace)===Fe,premultipliedAlpha:U.premultipliedAlpha,doubleSided:U.side===xa,flipSided:U.side===Kn,useDepthPacking:U.depthPacking>=0,depthPacking:U.depthPacking||0,index0AttributeName:U.index0AttributeName,extensionClipCullDistance:se&&U.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&U.extensions.multiDraw===!0||gt)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:U.customProgramCacheKey()};return pn.vertexUv1s=g.has(1),pn.vertexUv2s=g.has(2),pn.vertexUv3s=g.has(3),g.clear(),pn}function S(U){const C=[];if(U.shaderID?C.push(U.shaderID):(C.push(U.customVertexShaderID),C.push(U.customFragmentShaderID)),U.defines!==void 0)for(const B in U.defines)C.push(B),C.push(U.defines[B]);return U.isRawShaderMaterial===!1&&(O(C,U),L(C,U),C.push(o.outputColorSpace)),C.push(U.customProgramCacheKey),C.join()}function O(U,C){U.push(C.precision),U.push(C.outputColorSpace),U.push(C.envMapMode),U.push(C.envMapCubeUVHeight),U.push(C.mapUv),U.push(C.alphaMapUv),U.push(C.lightMapUv),U.push(C.aoMapUv),U.push(C.bumpMapUv),U.push(C.normalMapUv),U.push(C.displacementMapUv),U.push(C.emissiveMapUv),U.push(C.metalnessMapUv),U.push(C.roughnessMapUv),U.push(C.anisotropyMapUv),U.push(C.clearcoatMapUv),U.push(C.clearcoatNormalMapUv),U.push(C.clearcoatRoughnessMapUv),U.push(C.iridescenceMapUv),U.push(C.iridescenceThicknessMapUv),U.push(C.sheenColorMapUv),U.push(C.sheenRoughnessMapUv),U.push(C.specularMapUv),U.push(C.specularColorMapUv),U.push(C.specularIntensityMapUv),U.push(C.transmissionMapUv),U.push(C.thicknessMapUv),U.push(C.combine),U.push(C.fogExp2),U.push(C.sizeAttenuation),U.push(C.morphTargetsCount),U.push(C.morphAttributeCount),U.push(C.numDirLights),U.push(C.numPointLights),U.push(C.numSpotLights),U.push(C.numSpotLightMaps),U.push(C.numHemiLights),U.push(C.numRectAreaLights),U.push(C.numDirLightShadows),U.push(C.numPointLightShadows),U.push(C.numSpotLightShadows),U.push(C.numSpotLightShadowsWithMaps),U.push(C.numLightProbes),U.push(C.shadowMapType),U.push(C.toneMapping),U.push(C.numClippingPlanes),U.push(C.numClipIntersection),U.push(C.depthPacking)}function L(U,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),U.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reverseDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),U.push(d.mask)}function D(U){const C=E[U.type];let B;if(C){const lt=ji[C];B=UT.clone(lt.uniforms)}else B=U.uniforms;return B}function nt(U,C){let B;for(let lt=0,rt=v.length;lt<rt;lt++){const vt=v[lt];if(vt.cacheKey===C){B=vt,++B.usedTimes;break}}return B===void 0&&(B=new kR(o,C,U,f),v.push(B)),B}function F(U){if(--U.usedTimes===0){const C=v.indexOf(U);v[C]=v[v.length-1],v.pop(),U.destroy()}}function z(U){p.remove(U)}function G(){p.dispose()}return{getParameters:y,getProgramCacheKey:S,getUniforms:D,acquireProgram:nt,releaseProgram:F,releaseShaderCache:z,programs:v,dispose:G}}function ZR(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function r(h){o.delete(h)}function u(h,d,p){o.get(h)[d]=p}function f(){o=new WeakMap}return{has:e,get:i,remove:r,update:u,dispose:f}}function KR(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Sy(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function xy(){const o=[];let e=0;const i=[],r=[],u=[];function f(){e=0,i.length=0,r.length=0,u.length=0}function h(_,x,M,E,b,y){let S=o[e];return S===void 0?(S={id:_.id,object:_,geometry:x,material:M,groupOrder:E,renderOrder:_.renderOrder,z:b,group:y},o[e]=S):(S.id=_.id,S.object=_,S.geometry=x,S.material=M,S.groupOrder=E,S.renderOrder=_.renderOrder,S.z=b,S.group=y),e++,S}function d(_,x,M,E,b,y){const S=h(_,x,M,E,b,y);M.transmission>0?r.push(S):M.transparent===!0?u.push(S):i.push(S)}function p(_,x,M,E,b,y){const S=h(_,x,M,E,b,y);M.transmission>0?r.unshift(S):M.transparent===!0?u.unshift(S):i.unshift(S)}function g(_,x){i.length>1&&i.sort(_||KR),r.length>1&&r.sort(x||Sy),u.length>1&&u.sort(x||Sy)}function v(){for(let _=e,x=o.length;_<x;_++){const M=o[_];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:r,transparent:u,init:f,push:d,unshift:p,finish:v,sort:g}}function QR(){let o=new WeakMap;function e(r,u){const f=o.get(r);let h;return f===void 0?(h=new xy,o.set(r,[h])):u>=f.length?(h=new xy,f.push(h)):h=f[u],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function JR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new Q,color:new Me};break;case"SpotLight":i={position:new Q,direction:new Q,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new Q,color:new Me,distance:0,decay:0};break;case"HemisphereLight":i={direction:new Q,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":i={color:new Me,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return o[e.id]=i,i}}}function $R(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let tC=0;function eC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function nC(o){const e=new JR,i=$R(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)r.probe.push(new Q);const u=new Q,f=new Ze,h=new Ze;function d(g){let v=0,_=0,x=0;for(let U=0;U<9;U++)r.probe[U].set(0,0,0);let M=0,E=0,b=0,y=0,S=0,O=0,L=0,D=0,nt=0,F=0,z=0;g.sort(eC);for(let U=0,C=g.length;U<C;U++){const B=g[U],lt=B.color,rt=B.intensity,vt=B.distance,dt=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)v+=lt.r*rt,_+=lt.g*rt,x+=lt.b*rt;else if(B.isLightProbe){for(let k=0;k<9;k++)r.probe[k].addScaledVector(B.sh.coefficients[k],rt);z++}else if(B.isDirectionalLight){const k=e.get(B);if(k.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const it=B.shadow,K=i.get(B);K.shadowIntensity=it.intensity,K.shadowBias=it.bias,K.shadowNormalBias=it.normalBias,K.shadowRadius=it.radius,K.shadowMapSize=it.mapSize,r.directionalShadow[M]=K,r.directionalShadowMap[M]=dt,r.directionalShadowMatrix[M]=B.shadow.matrix,O++}r.directional[M]=k,M++}else if(B.isSpotLight){const k=e.get(B);k.position.setFromMatrixPosition(B.matrixWorld),k.color.copy(lt).multiplyScalar(rt),k.distance=vt,k.coneCos=Math.cos(B.angle),k.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),k.decay=B.decay,r.spot[b]=k;const it=B.shadow;if(B.map&&(r.spotLightMap[nt]=B.map,nt++,it.updateMatrices(B),B.castShadow&&F++),r.spotLightMatrix[b]=it.matrix,B.castShadow){const K=i.get(B);K.shadowIntensity=it.intensity,K.shadowBias=it.bias,K.shadowNormalBias=it.normalBias,K.shadowRadius=it.radius,K.shadowMapSize=it.mapSize,r.spotShadow[b]=K,r.spotShadowMap[b]=dt,D++}b++}else if(B.isRectAreaLight){const k=e.get(B);k.color.copy(lt).multiplyScalar(rt),k.halfWidth.set(B.width*.5,0,0),k.halfHeight.set(0,B.height*.5,0),r.rectArea[y]=k,y++}else if(B.isPointLight){const k=e.get(B);if(k.color.copy(B.color).multiplyScalar(B.intensity),k.distance=B.distance,k.decay=B.decay,B.castShadow){const it=B.shadow,K=i.get(B);K.shadowIntensity=it.intensity,K.shadowBias=it.bias,K.shadowNormalBias=it.normalBias,K.shadowRadius=it.radius,K.shadowMapSize=it.mapSize,K.shadowCameraNear=it.camera.near,K.shadowCameraFar=it.camera.far,r.pointShadow[E]=K,r.pointShadowMap[E]=dt,r.pointShadowMatrix[E]=B.shadow.matrix,L++}r.point[E]=k,E++}else if(B.isHemisphereLight){const k=e.get(B);k.skyColor.copy(B.color).multiplyScalar(rt),k.groundColor.copy(B.groundColor).multiplyScalar(rt),r.hemi[S]=k,S++}}y>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ut.LTC_FLOAT_1,r.rectAreaLTC2=Ut.LTC_FLOAT_2):(r.rectAreaLTC1=Ut.LTC_HALF_1,r.rectAreaLTC2=Ut.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=_,r.ambient[2]=x;const G=r.hash;(G.directionalLength!==M||G.pointLength!==E||G.spotLength!==b||G.rectAreaLength!==y||G.hemiLength!==S||G.numDirectionalShadows!==O||G.numPointShadows!==L||G.numSpotShadows!==D||G.numSpotMaps!==nt||G.numLightProbes!==z)&&(r.directional.length=M,r.spot.length=b,r.rectArea.length=y,r.point.length=E,r.hemi.length=S,r.directionalShadow.length=O,r.directionalShadowMap.length=O,r.pointShadow.length=L,r.pointShadowMap.length=L,r.spotShadow.length=D,r.spotShadowMap.length=D,r.directionalShadowMatrix.length=O,r.pointShadowMatrix.length=L,r.spotLightMatrix.length=D+nt-F,r.spotLightMap.length=nt,r.numSpotLightShadowsWithMaps=F,r.numLightProbes=z,G.directionalLength=M,G.pointLength=E,G.spotLength=b,G.rectAreaLength=y,G.hemiLength=S,G.numDirectionalShadows=O,G.numPointShadows=L,G.numSpotShadows=D,G.numSpotMaps=nt,G.numLightProbes=z,r.version=tC++)}function p(g,v){let _=0,x=0,M=0,E=0,b=0;const y=v.matrixWorldInverse;for(let S=0,O=g.length;S<O;S++){const L=g[S];if(L.isDirectionalLight){const D=r.directional[_];D.direction.setFromMatrixPosition(L.matrixWorld),u.setFromMatrixPosition(L.target.matrixWorld),D.direction.sub(u),D.direction.transformDirection(y),_++}else if(L.isSpotLight){const D=r.spot[M];D.position.setFromMatrixPosition(L.matrixWorld),D.position.applyMatrix4(y),D.direction.setFromMatrixPosition(L.matrixWorld),u.setFromMatrixPosition(L.target.matrixWorld),D.direction.sub(u),D.direction.transformDirection(y),M++}else if(L.isRectAreaLight){const D=r.rectArea[E];D.position.setFromMatrixPosition(L.matrixWorld),D.position.applyMatrix4(y),h.identity(),f.copy(L.matrixWorld),f.premultiply(y),h.extractRotation(f),D.halfWidth.set(L.width*.5,0,0),D.halfHeight.set(0,L.height*.5,0),D.halfWidth.applyMatrix4(h),D.halfHeight.applyMatrix4(h),E++}else if(L.isPointLight){const D=r.point[x];D.position.setFromMatrixPosition(L.matrixWorld),D.position.applyMatrix4(y),x++}else if(L.isHemisphereLight){const D=r.hemi[b];D.direction.setFromMatrixPosition(L.matrixWorld),D.direction.transformDirection(y),b++}}}return{setup:d,setupView:p,state:r}}function My(o){const e=new nC(o),i=[],r=[];function u(v){g.camera=v,i.length=0,r.length=0}function f(v){i.push(v)}function h(v){r.push(v)}function d(){e.setup(i)}function p(v){e.setupView(i,v)}const g={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:u,state:g,setupLights:d,setupLightsView:p,pushLight:f,pushShadow:h}}function iC(o){let e=new WeakMap;function i(u,f=0){const h=e.get(u);let d;return h===void 0?(d=new My(o),e.set(u,[d])):f>=h.length?(d=new My(o),h.push(d)):d=h[f],d}function r(){e=new WeakMap}return{get:i,dispose:r}}class aC extends co{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=$E,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class sC extends co{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const rC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oC=`uniform sampler2D shadow_pass;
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
}`;function lC(o,e,i){let r=new tm;const u=new ce,f=new ce,h=new tn,d=new aC({depthPacking:tT}),p=new sC,g={},v=i.maxTextureSize,_={[fs]:Kn,[Kn]:fs,[xa]:xa},x=new hs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:rC,fragmentShader:oC}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const E=new Aa;E.setAttribute("position",new Zi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new Ei(E,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vy;let S=this.type;this.render=function(F,z,G){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||F.length===0)return;const U=o.getRenderTarget(),C=o.getActiveCubeFace(),B=o.getActiveMipmapLevel(),lt=o.state;lt.setBlending(us),lt.buffers.color.setClear(1,1,1,1),lt.buffers.depth.setTest(!0),lt.setScissorTest(!1);const rt=S!==Sa&&this.type===Sa,vt=S===Sa&&this.type!==Sa;for(let dt=0,k=F.length;dt<k;dt++){const it=F[dt],K=it.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;u.copy(K.mapSize);const Mt=K.getFrameExtents();if(u.multiply(Mt),f.copy(K.mapSize),(u.x>v||u.y>v)&&(u.x>v&&(f.x=Math.floor(v/Mt.x),u.x=f.x*Mt.x,K.mapSize.x=f.x),u.y>v&&(f.y=Math.floor(v/Mt.y),u.y=f.y*Mt.y,K.mapSize.y=f.y)),K.map===null||rt===!0||vt===!0){const Ft=this.type!==Sa?{minFilter:Oi,magFilter:Oi}:{};K.map!==null&&K.map.dispose(),K.map=new Ws(u.x,u.y,Ft),K.map.texture.name=it.name+".shadowMap",K.camera.updateProjectionMatrix()}o.setRenderTarget(K.map),o.clear();const Et=K.getViewportCount();for(let Ft=0;Ft<Et;Ft++){const te=K.getViewport(Ft);h.set(f.x*te.x,f.y*te.y,f.x*te.z,f.y*te.w),lt.viewport(h),K.updateMatrices(it,Ft),r=K.getFrustum(),D(z,G,K.camera,it,this.type)}K.isPointLightShadow!==!0&&this.type===Sa&&O(K,G),K.needsUpdate=!1}S=this.type,y.needsUpdate=!1,o.setRenderTarget(U,C,B)};function O(F,z){const G=e.update(b);x.defines.VSM_SAMPLES!==F.blurSamples&&(x.defines.VSM_SAMPLES=F.blurSamples,M.defines.VSM_SAMPLES=F.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Ws(u.x,u.y)),x.uniforms.shadow_pass.value=F.map.texture,x.uniforms.resolution.value=F.mapSize,x.uniforms.radius.value=F.radius,o.setRenderTarget(F.mapPass),o.clear(),o.renderBufferDirect(z,null,G,x,b,null),M.uniforms.shadow_pass.value=F.mapPass.texture,M.uniforms.resolution.value=F.mapSize,M.uniforms.radius.value=F.radius,o.setRenderTarget(F.map),o.clear(),o.renderBufferDirect(z,null,G,M,b,null)}function L(F,z,G,U){let C=null;const B=G.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(B!==void 0)C=B;else if(C=G.isPointLight===!0?p:d,o.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){const lt=C.uuid,rt=z.uuid;let vt=g[lt];vt===void 0&&(vt={},g[lt]=vt);let dt=vt[rt];dt===void 0&&(dt=C.clone(),vt[rt]=dt,z.addEventListener("dispose",nt)),C=dt}if(C.visible=z.visible,C.wireframe=z.wireframe,U===Sa?C.side=z.shadowSide!==null?z.shadowSide:z.side:C.side=z.shadowSide!==null?z.shadowSide:_[z.side],C.alphaMap=z.alphaMap,C.alphaTest=z.alphaTest,C.map=z.map,C.clipShadows=z.clipShadows,C.clippingPlanes=z.clippingPlanes,C.clipIntersection=z.clipIntersection,C.displacementMap=z.displacementMap,C.displacementScale=z.displacementScale,C.displacementBias=z.displacementBias,C.wireframeLinewidth=z.wireframeLinewidth,C.linewidth=z.linewidth,G.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const lt=o.properties.get(C);lt.light=G}return C}function D(F,z,G,U,C){if(F.visible===!1)return;if(F.layers.test(z.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&C===Sa)&&(!F.frustumCulled||r.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,F.matrixWorld);const rt=e.update(F),vt=F.material;if(Array.isArray(vt)){const dt=rt.groups;for(let k=0,it=dt.length;k<it;k++){const K=dt[k],Mt=vt[K.materialIndex];if(Mt&&Mt.visible){const Et=L(F,Mt,U,C);F.onBeforeShadow(o,F,z,G,rt,Et,K),o.renderBufferDirect(G,null,rt,Et,F,K),F.onAfterShadow(o,F,z,G,rt,Et,K)}}}else if(vt.visible){const dt=L(F,vt,U,C);F.onBeforeShadow(o,F,z,G,rt,dt,null),o.renderBufferDirect(G,null,rt,dt,F,null),F.onAfterShadow(o,F,z,G,rt,dt,null)}}const lt=F.children;for(let rt=0,vt=lt.length;rt<vt;rt++)D(lt[rt],z,G,U,C)}function nt(F){F.target.removeEventListener("dispose",nt);for(const G in g){const U=g[G],C=F.target.uuid;C in U&&(U[C].dispose(),delete U[C])}}}const uC={[np]:ip,[ap]:op,[sp]:lp,[io]:rp,[ip]:np,[op]:ap,[lp]:sp,[rp]:io};function cC(o,e){function i(){let H=!1;const Lt=new tn;let ut=null;const St=new tn(0,0,0,0);return{setMask:function(Ot){ut!==Ot&&!H&&(o.colorMask(Ot,Ot,Ot,Ot),ut=Ot)},setLocked:function(Ot){H=Ot},setClear:function(Ot,Bt,se,je,pn){pn===!0&&(Ot*=je,Bt*=je,se*=je),Lt.set(Ot,Bt,se,je),St.equals(Lt)===!1&&(o.clearColor(Ot,Bt,se,je),St.copy(Lt))},reset:function(){H=!1,ut=null,St.set(-1,0,0,0)}}}function r(){let H=!1,Lt=!1,ut=null,St=null,Ot=null;return{setReversed:function(Bt){if(Lt!==Bt){const se=e.get("EXT_clip_control");Lt?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT);const je=Ot;Ot=null,this.setClear(je)}Lt=Bt},getReversed:function(){return Lt},setTest:function(Bt){Bt?ot(o.DEPTH_TEST):Rt(o.DEPTH_TEST)},setMask:function(Bt){ut!==Bt&&!H&&(o.depthMask(Bt),ut=Bt)},setFunc:function(Bt){if(Lt&&(Bt=uC[Bt]),St!==Bt){switch(Bt){case np:o.depthFunc(o.NEVER);break;case ip:o.depthFunc(o.ALWAYS);break;case ap:o.depthFunc(o.LESS);break;case io:o.depthFunc(o.LEQUAL);break;case sp:o.depthFunc(o.EQUAL);break;case rp:o.depthFunc(o.GEQUAL);break;case op:o.depthFunc(o.GREATER);break;case lp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}St=Bt}},setLocked:function(Bt){H=Bt},setClear:function(Bt){Ot!==Bt&&(Lt&&(Bt=1-Bt),o.clearDepth(Bt),Ot=Bt)},reset:function(){H=!1,ut=null,St=null,Ot=null,Lt=!1}}}function u(){let H=!1,Lt=null,ut=null,St=null,Ot=null,Bt=null,se=null,je=null,pn=null;return{setTest:function(be){H||(be?ot(o.STENCIL_TEST):Rt(o.STENCIL_TEST))},setMask:function(be){Lt!==be&&!H&&(o.stencilMask(be),Lt=be)},setFunc:function(be,qe,mn){(ut!==be||St!==qe||Ot!==mn)&&(o.stencilFunc(be,qe,mn),ut=be,St=qe,Ot=mn)},setOp:function(be,qe,mn){(Bt!==be||se!==qe||je!==mn)&&(o.stencilOp(be,qe,mn),Bt=be,se=qe,je=mn)},setLocked:function(be){H=be},setClear:function(be){pn!==be&&(o.clearStencil(be),pn=be)},reset:function(){H=!1,Lt=null,ut=null,St=null,Ot=null,Bt=null,se=null,je=null,pn=null}}}const f=new i,h=new r,d=new u,p=new WeakMap,g=new WeakMap;let v={},_={},x=new WeakMap,M=[],E=null,b=!1,y=null,S=null,O=null,L=null,D=null,nt=null,F=null,z=new Me(0,0,0),G=0,U=!1,C=null,B=null,lt=null,rt=null,vt=null;const dt=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,it=0;const K=o.getParameter(o.VERSION);K.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(K)[1]),k=it>=1):K.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),k=it>=2);let Mt=null,Et={};const Ft=o.getParameter(o.SCISSOR_BOX),te=o.getParameter(o.VIEWPORT),_e=new tn().fromArray(Ft),w=new tn().fromArray(te);function X(H,Lt,ut,St){const Ot=new Uint8Array(4),Bt=o.createTexture();o.bindTexture(H,Bt),o.texParameteri(H,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(H,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let se=0;se<ut;se++)H===o.TEXTURE_3D||H===o.TEXTURE_2D_ARRAY?o.texImage3D(Lt,0,o.RGBA,1,1,St,0,o.RGBA,o.UNSIGNED_BYTE,Ot):o.texImage2D(Lt+se,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ot);return Bt}const mt={};mt[o.TEXTURE_2D]=X(o.TEXTURE_2D,o.TEXTURE_2D,1),mt[o.TEXTURE_CUBE_MAP]=X(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[o.TEXTURE_2D_ARRAY]=X(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),mt[o.TEXTURE_3D]=X(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ot(o.DEPTH_TEST),h.setFunc(io),ie(!1),Qt(A0),ot(o.CULL_FACE),j(us);function ot(H){v[H]!==!0&&(o.enable(H),v[H]=!0)}function Rt(H){v[H]!==!1&&(o.disable(H),v[H]=!1)}function Dt(H,Lt){return _[H]!==Lt?(o.bindFramebuffer(H,Lt),_[H]=Lt,H===o.DRAW_FRAMEBUFFER&&(_[o.FRAMEBUFFER]=Lt),H===o.FRAMEBUFFER&&(_[o.DRAW_FRAMEBUFFER]=Lt),!0):!1}function gt(H,Lt){let ut=M,St=!1;if(H){ut=x.get(Lt),ut===void 0&&(ut=[],x.set(Lt,ut));const Ot=H.textures;if(ut.length!==Ot.length||ut[0]!==o.COLOR_ATTACHMENT0){for(let Bt=0,se=Ot.length;Bt<se;Bt++)ut[Bt]=o.COLOR_ATTACHMENT0+Bt;ut.length=Ot.length,St=!0}}else ut[0]!==o.BACK&&(ut[0]=o.BACK,St=!0);St&&o.drawBuffers(ut)}function yt(H){return E!==H?(o.useProgram(H),E=H,!0):!1}const Tt={[Vs]:o.FUNC_ADD,[AE]:o.FUNC_SUBTRACT,[RE]:o.FUNC_REVERSE_SUBTRACT};Tt[CE]=o.MIN,Tt[wE]=o.MAX;const ge={[DE]:o.ZERO,[UE]:o.ONE,[NE]:o.SRC_COLOR,[tp]:o.SRC_ALPHA,[BE]:o.SRC_ALPHA_SATURATE,[zE]:o.DST_COLOR,[OE]:o.DST_ALPHA,[LE]:o.ONE_MINUS_SRC_COLOR,[ep]:o.ONE_MINUS_SRC_ALPHA,[IE]:o.ONE_MINUS_DST_COLOR,[PE]:o.ONE_MINUS_DST_ALPHA,[FE]:o.CONSTANT_COLOR,[HE]:o.ONE_MINUS_CONSTANT_COLOR,[GE]:o.CONSTANT_ALPHA,[VE]:o.ONE_MINUS_CONSTANT_ALPHA};function j(H,Lt,ut,St,Ot,Bt,se,je,pn,be){if(H===us){b===!0&&(Rt(o.BLEND),b=!1);return}if(b===!1&&(ot(o.BLEND),b=!0),H!==bE){if(H!==y||be!==U){if((S!==Vs||D!==Vs)&&(o.blendEquation(o.FUNC_ADD),S=Vs,D=Vs),be)switch(H){case to:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case R0:o.blendFunc(o.ONE,o.ONE);break;case C0:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case w0:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case to:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case R0:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case C0:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case w0:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}O=null,L=null,nt=null,F=null,z.set(0,0,0),G=0,y=H,U=be}return}Ot=Ot||Lt,Bt=Bt||ut,se=se||St,(Lt!==S||Ot!==D)&&(o.blendEquationSeparate(Tt[Lt],Tt[Ot]),S=Lt,D=Ot),(ut!==O||St!==L||Bt!==nt||se!==F)&&(o.blendFuncSeparate(ge[ut],ge[St],ge[Bt],ge[se]),O=ut,L=St,nt=Bt,F=se),(je.equals(z)===!1||pn!==G)&&(o.blendColor(je.r,je.g,je.b,pn),z.copy(je),G=pn),y=H,U=!1}function Ye(H,Lt){H.side===xa?Rt(o.CULL_FACE):ot(o.CULL_FACE);let ut=H.side===Kn;Lt&&(ut=!ut),ie(ut),H.blending===to&&H.transparent===!1?j(us):j(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),h.setFunc(H.depthFunc),h.setTest(H.depthTest),h.setMask(H.depthWrite),f.setMask(H.colorWrite);const St=H.stencilWrite;d.setTest(St),St&&(d.setMask(H.stencilWriteMask),d.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),d.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),de(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ot(o.SAMPLE_ALPHA_TO_COVERAGE):Rt(o.SAMPLE_ALPHA_TO_COVERAGE)}function ie(H){C!==H&&(H?o.frontFace(o.CW):o.frontFace(o.CCW),C=H)}function Qt(H){H!==ME?(ot(o.CULL_FACE),H!==B&&(H===A0?o.cullFace(o.BACK):H===EE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Rt(o.CULL_FACE),B=H}function Ct(H){H!==lt&&(k&&o.lineWidth(H),lt=H)}function de(H,Lt,ut){H?(ot(o.POLYGON_OFFSET_FILL),(rt!==Lt||vt!==ut)&&(o.polygonOffset(Lt,ut),rt=Lt,vt=ut)):Rt(o.POLYGON_OFFSET_FILL)}function Wt(H){H?ot(o.SCISSOR_TEST):Rt(o.SCISSOR_TEST)}function N(H){H===void 0&&(H=o.TEXTURE0+dt-1),Mt!==H&&(o.activeTexture(H),Mt=H)}function A(H,Lt,ut){ut===void 0&&(Mt===null?ut=o.TEXTURE0+dt-1:ut=Mt);let St=Et[ut];St===void 0&&(St={type:void 0,texture:void 0},Et[ut]=St),(St.type!==H||St.texture!==Lt)&&(Mt!==ut&&(o.activeTexture(ut),Mt=ut),o.bindTexture(H,Lt||mt[H]),St.type=H,St.texture=Lt)}function $(){const H=Et[Mt];H!==void 0&&H.type!==void 0&&(o.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function ft(){try{o.compressedTexImage2D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function xt(){try{o.compressedTexImage3D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pt(){try{o.texSubImage2D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function jt(){try{o.texSubImage3D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Nt(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function zt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ye(){try{o.texStorage2D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function bt(){try{o.texStorage3D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Vt(){try{o.texImage2D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function $t(){try{o.texImage3D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ne(H){_e.equals(H)===!1&&(o.scissor(H.x,H.y,H.z,H.w),_e.copy(H))}function Gt(H){w.equals(H)===!1&&(o.viewport(H.x,H.y,H.z,H.w),w.copy(H))}function ve(H,Lt){let ut=g.get(Lt);ut===void 0&&(ut=new WeakMap,g.set(Lt,ut));let St=ut.get(H);St===void 0&&(St=o.getUniformBlockIndex(Lt,H.name),ut.set(H,St))}function oe(H,Lt){const St=g.get(Lt).get(H);p.get(Lt)!==St&&(o.uniformBlockBinding(Lt,St,H.__bindingPointIndex),p.set(Lt,St))}function Ie(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},Mt=null,Et={},_={},x=new WeakMap,M=[],E=null,b=!1,y=null,S=null,O=null,L=null,D=null,nt=null,F=null,z=new Me(0,0,0),G=0,U=!1,C=null,B=null,lt=null,rt=null,vt=null,_e.set(0,0,o.canvas.width,o.canvas.height),w.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:ot,disable:Rt,bindFramebuffer:Dt,drawBuffers:gt,useProgram:yt,setBlending:j,setMaterial:Ye,setFlipSided:ie,setCullFace:Qt,setLineWidth:Ct,setPolygonOffset:de,setScissorTest:Wt,activeTexture:N,bindTexture:A,unbindTexture:$,compressedTexImage2D:ft,compressedTexImage3D:xt,texImage2D:Vt,texImage3D:$t,updateUBOMapping:ve,uniformBlockBinding:oe,texStorage2D:ye,texStorage3D:bt,texSubImage2D:pt,texSubImage3D:jt,compressedTexSubImage2D:Nt,compressedTexSubImage3D:zt,scissor:ne,viewport:Gt,reset:Ie}}function Ey(o,e,i,r){const u=fC(r);switch(i){case Wy:return o*e;case Ky:return o*e;case Qy:return o*e*2;case Jy:return o*e/u.components*u.byteLength;case Zp:return o*e/u.components*u.byteLength;case $y:return o*e*2/u.components*u.byteLength;case Kp:return o*e*2/u.components*u.byteLength;case Zy:return o*e*3/u.components*u.byteLength;case Li:return o*e*4/u.components*u.byteLength;case Qp:return o*e*4/u.components*u.byteLength;case Ec:case Tc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case bc:case Ac:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case pp:case _p:return Math.max(o,16)*Math.max(e,8)/4;case dp:case mp:return Math.max(o,8)*Math.max(e,8)/2;case gp:case vp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case yp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Sp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case xp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Mp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Ep:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Tp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case bp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Ap:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Rp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Cp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case wp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Dp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Up:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Np:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Lp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Rc:case Op:case Pp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case tS:case zp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Ip:case Bp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function fC(o){switch(o){case ba:case Yy:return{byteLength:1,components:1};case yl:case qy:case Sl:return{byteLength:2,components:1};case jp:case Wp:return{byteLength:2,components:4};case js:case qp:case Ma:return{byteLength:4,components:1};case jy:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}function hC(o,e,i,r,u,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new ce,v=new WeakMap;let _;const x=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(N,A){return M?new OffscreenCanvas(N,A):Dc("canvas")}function b(N,A,$){let ft=1;const xt=Wt(N);if((xt.width>$||xt.height>$)&&(ft=$/Math.max(xt.width,xt.height)),ft<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const pt=Math.floor(ft*xt.width),jt=Math.floor(ft*xt.height);_===void 0&&(_=E(pt,jt));const Nt=A?E(pt,jt):_;return Nt.width=pt,Nt.height=jt,Nt.getContext("2d").drawImage(N,0,0,pt,jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+pt+"x"+jt+")."),Nt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),N;return N}function y(N){return N.generateMipmaps}function S(N){o.generateMipmap(N)}function O(N){return N.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?o.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(N,A,$,ft,xt=!1){if(N!==null){if(o[N]!==void 0)return o[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let pt=A;if(A===o.RED&&($===o.FLOAT&&(pt=o.R32F),$===o.HALF_FLOAT&&(pt=o.R16F),$===o.UNSIGNED_BYTE&&(pt=o.R8)),A===o.RED_INTEGER&&($===o.UNSIGNED_BYTE&&(pt=o.R8UI),$===o.UNSIGNED_SHORT&&(pt=o.R16UI),$===o.UNSIGNED_INT&&(pt=o.R32UI),$===o.BYTE&&(pt=o.R8I),$===o.SHORT&&(pt=o.R16I),$===o.INT&&(pt=o.R32I)),A===o.RG&&($===o.FLOAT&&(pt=o.RG32F),$===o.HALF_FLOAT&&(pt=o.RG16F),$===o.UNSIGNED_BYTE&&(pt=o.RG8)),A===o.RG_INTEGER&&($===o.UNSIGNED_BYTE&&(pt=o.RG8UI),$===o.UNSIGNED_SHORT&&(pt=o.RG16UI),$===o.UNSIGNED_INT&&(pt=o.RG32UI),$===o.BYTE&&(pt=o.RG8I),$===o.SHORT&&(pt=o.RG16I),$===o.INT&&(pt=o.RG32I)),A===o.RGB_INTEGER&&($===o.UNSIGNED_BYTE&&(pt=o.RGB8UI),$===o.UNSIGNED_SHORT&&(pt=o.RGB16UI),$===o.UNSIGNED_INT&&(pt=o.RGB32UI),$===o.BYTE&&(pt=o.RGB8I),$===o.SHORT&&(pt=o.RGB16I),$===o.INT&&(pt=o.RGB32I)),A===o.RGBA_INTEGER&&($===o.UNSIGNED_BYTE&&(pt=o.RGBA8UI),$===o.UNSIGNED_SHORT&&(pt=o.RGBA16UI),$===o.UNSIGNED_INT&&(pt=o.RGBA32UI),$===o.BYTE&&(pt=o.RGBA8I),$===o.SHORT&&(pt=o.RGBA16I),$===o.INT&&(pt=o.RGBA32I)),A===o.RGB&&$===o.UNSIGNED_INT_5_9_9_9_REV&&(pt=o.RGB9_E5),A===o.RGBA){const jt=xt?Pc:we.getTransfer(ft);$===o.FLOAT&&(pt=o.RGBA32F),$===o.HALF_FLOAT&&(pt=o.RGBA16F),$===o.UNSIGNED_BYTE&&(pt=jt===Fe?o.SRGB8_ALPHA8:o.RGBA8),$===o.UNSIGNED_SHORT_4_4_4_4&&(pt=o.RGBA4),$===o.UNSIGNED_SHORT_5_5_5_1&&(pt=o.RGB5_A1)}return(pt===o.R16F||pt===o.R32F||pt===o.RG16F||pt===o.RG32F||pt===o.RGBA16F||pt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),pt}function D(N,A){let $;return N?A===null||A===js||A===ro?$=o.DEPTH24_STENCIL8:A===Ma?$=o.DEPTH32F_STENCIL8:A===yl&&($=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===js||A===ro?$=o.DEPTH_COMPONENT24:A===Ma?$=o.DEPTH_COMPONENT32F:A===yl&&($=o.DEPTH_COMPONENT16),$}function nt(N,A){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==Oi&&N.minFilter!==Wi?Math.log2(Math.max(A.width,A.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?A.mipmaps.length:1}function F(N){const A=N.target;A.removeEventListener("dispose",F),G(A),A.isVideoTexture&&v.delete(A)}function z(N){const A=N.target;A.removeEventListener("dispose",z),C(A)}function G(N){const A=r.get(N);if(A.__webglInit===void 0)return;const $=N.source,ft=x.get($);if(ft){const xt=ft[A.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&U(N),Object.keys(ft).length===0&&x.delete($)}r.remove(N)}function U(N){const A=r.get(N);o.deleteTexture(A.__webglTexture);const $=N.source,ft=x.get($);delete ft[A.__cacheKey],h.memory.textures--}function C(N){const A=r.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),r.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(A.__webglFramebuffer[ft]))for(let xt=0;xt<A.__webglFramebuffer[ft].length;xt++)o.deleteFramebuffer(A.__webglFramebuffer[ft][xt]);else o.deleteFramebuffer(A.__webglFramebuffer[ft]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[ft])}else{if(Array.isArray(A.__webglFramebuffer))for(let ft=0;ft<A.__webglFramebuffer.length;ft++)o.deleteFramebuffer(A.__webglFramebuffer[ft]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ft=0;ft<A.__webglColorRenderbuffer.length;ft++)A.__webglColorRenderbuffer[ft]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[ft]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const $=N.textures;for(let ft=0,xt=$.length;ft<xt;ft++){const pt=r.get($[ft]);pt.__webglTexture&&(o.deleteTexture(pt.__webglTexture),h.memory.textures--),r.remove($[ft])}r.remove(N)}let B=0;function lt(){B=0}function rt(){const N=B;return N>=u.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+u.maxTextures),B+=1,N}function vt(N){const A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function dt(N,A){const $=r.get(N);if(N.isVideoTexture&&Ct(N),N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){const ft=N.image;if(ft===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{w($,N,A);return}}i.bindTexture(o.TEXTURE_2D,$.__webglTexture,o.TEXTURE0+A)}function k(N,A){const $=r.get(N);if(N.version>0&&$.__version!==N.version){w($,N,A);return}i.bindTexture(o.TEXTURE_2D_ARRAY,$.__webglTexture,o.TEXTURE0+A)}function it(N,A){const $=r.get(N);if(N.version>0&&$.__version!==N.version){w($,N,A);return}i.bindTexture(o.TEXTURE_3D,$.__webglTexture,o.TEXTURE0+A)}function K(N,A){const $=r.get(N);if(N.version>0&&$.__version!==N.version){X($,N,A);return}i.bindTexture(o.TEXTURE_CUBE_MAP,$.__webglTexture,o.TEXTURE0+A)}const Mt={[fp]:o.REPEAT,[ks]:o.CLAMP_TO_EDGE,[hp]:o.MIRRORED_REPEAT},Et={[Oi]:o.NEAREST,[JE]:o.NEAREST_MIPMAP_NEAREST,[ju]:o.NEAREST_MIPMAP_LINEAR,[Wi]:o.LINEAR,[Sd]:o.LINEAR_MIPMAP_NEAREST,[Ys]:o.LINEAR_MIPMAP_LINEAR},Ft={[nT]:o.NEVER,[lT]:o.ALWAYS,[iT]:o.LESS,[nS]:o.LEQUAL,[aT]:o.EQUAL,[oT]:o.GEQUAL,[sT]:o.GREATER,[rT]:o.NOTEQUAL};function te(N,A){if(A.type===Ma&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Wi||A.magFilter===Sd||A.magFilter===ju||A.magFilter===Ys||A.minFilter===Wi||A.minFilter===Sd||A.minFilter===ju||A.minFilter===Ys)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(N,o.TEXTURE_WRAP_S,Mt[A.wrapS]),o.texParameteri(N,o.TEXTURE_WRAP_T,Mt[A.wrapT]),(N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY)&&o.texParameteri(N,o.TEXTURE_WRAP_R,Mt[A.wrapR]),o.texParameteri(N,o.TEXTURE_MAG_FILTER,Et[A.magFilter]),o.texParameteri(N,o.TEXTURE_MIN_FILTER,Et[A.minFilter]),A.compareFunction&&(o.texParameteri(N,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(N,o.TEXTURE_COMPARE_FUNC,Ft[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Oi||A.minFilter!==ju&&A.minFilter!==Ys||A.type===Ma&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");o.texParameterf(N,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,u.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function _e(N,A){let $=!1;N.__webglInit===void 0&&(N.__webglInit=!0,A.addEventListener("dispose",F));const ft=A.source;let xt=x.get(ft);xt===void 0&&(xt={},x.set(ft,xt));const pt=vt(A);if(pt!==N.__cacheKey){xt[pt]===void 0&&(xt[pt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,$=!0),xt[pt].usedTimes++;const jt=xt[N.__cacheKey];jt!==void 0&&(xt[N.__cacheKey].usedTimes--,jt.usedTimes===0&&U(A)),N.__cacheKey=pt,N.__webglTexture=xt[pt].texture}return $}function w(N,A,$){let ft=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ft=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ft=o.TEXTURE_3D);const xt=_e(N,A),pt=A.source;i.bindTexture(ft,N.__webglTexture,o.TEXTURE0+$);const jt=r.get(pt);if(pt.version!==jt.__version||xt===!0){i.activeTexture(o.TEXTURE0+$);const Nt=we.getPrimaries(we.workingColorSpace),zt=A.colorSpace===ls?null:we.getPrimaries(A.colorSpace),ye=A.colorSpace===ls||Nt===zt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let bt=b(A.image,!1,u.maxTextureSize);bt=de(A,bt);const Vt=f.convert(A.format,A.colorSpace),$t=f.convert(A.type);let ne=L(A.internalFormat,Vt,$t,A.colorSpace,A.isVideoTexture);te(ft,A);let Gt;const ve=A.mipmaps,oe=A.isVideoTexture!==!0,Ie=jt.__version===void 0||xt===!0,H=pt.dataReady,Lt=nt(A,bt);if(A.isDepthTexture)ne=D(A.format===oo,A.type),Ie&&(oe?i.texStorage2D(o.TEXTURE_2D,1,ne,bt.width,bt.height):i.texImage2D(o.TEXTURE_2D,0,ne,bt.width,bt.height,0,Vt,$t,null));else if(A.isDataTexture)if(ve.length>0){oe&&Ie&&i.texStorage2D(o.TEXTURE_2D,Lt,ne,ve[0].width,ve[0].height);for(let ut=0,St=ve.length;ut<St;ut++)Gt=ve[ut],oe?H&&i.texSubImage2D(o.TEXTURE_2D,ut,0,0,Gt.width,Gt.height,Vt,$t,Gt.data):i.texImage2D(o.TEXTURE_2D,ut,ne,Gt.width,Gt.height,0,Vt,$t,Gt.data);A.generateMipmaps=!1}else oe?(Ie&&i.texStorage2D(o.TEXTURE_2D,Lt,ne,bt.width,bt.height),H&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,bt.width,bt.height,Vt,$t,bt.data)):i.texImage2D(o.TEXTURE_2D,0,ne,bt.width,bt.height,0,Vt,$t,bt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){oe&&Ie&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Lt,ne,ve[0].width,ve[0].height,bt.depth);for(let ut=0,St=ve.length;ut<St;ut++)if(Gt=ve[ut],A.format!==Li)if(Vt!==null)if(oe){if(H)if(A.layerUpdates.size>0){const Ot=Ey(Gt.width,Gt.height,A.format,A.type);for(const Bt of A.layerUpdates){const se=Gt.data.subarray(Bt*Ot/Gt.data.BYTES_PER_ELEMENT,(Bt+1)*Ot/Gt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ut,0,0,Bt,Gt.width,Gt.height,1,Vt,se)}A.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ut,0,0,0,Gt.width,Gt.height,bt.depth,Vt,Gt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ut,ne,Gt.width,Gt.height,bt.depth,0,Gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?H&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ut,0,0,0,Gt.width,Gt.height,bt.depth,Vt,$t,Gt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ut,ne,Gt.width,Gt.height,bt.depth,0,Vt,$t,Gt.data)}else{oe&&Ie&&i.texStorage2D(o.TEXTURE_2D,Lt,ne,ve[0].width,ve[0].height);for(let ut=0,St=ve.length;ut<St;ut++)Gt=ve[ut],A.format!==Li?Vt!==null?oe?H&&i.compressedTexSubImage2D(o.TEXTURE_2D,ut,0,0,Gt.width,Gt.height,Vt,Gt.data):i.compressedTexImage2D(o.TEXTURE_2D,ut,ne,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?H&&i.texSubImage2D(o.TEXTURE_2D,ut,0,0,Gt.width,Gt.height,Vt,$t,Gt.data):i.texImage2D(o.TEXTURE_2D,ut,ne,Gt.width,Gt.height,0,Vt,$t,Gt.data)}else if(A.isDataArrayTexture)if(oe){if(Ie&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Lt,ne,bt.width,bt.height,bt.depth),H)if(A.layerUpdates.size>0){const ut=Ey(bt.width,bt.height,A.format,A.type);for(const St of A.layerUpdates){const Ot=bt.data.subarray(St*ut/bt.data.BYTES_PER_ELEMENT,(St+1)*ut/bt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,St,bt.width,bt.height,1,Vt,$t,Ot)}A.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Vt,$t,bt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ne,bt.width,bt.height,bt.depth,0,Vt,$t,bt.data);else if(A.isData3DTexture)oe?(Ie&&i.texStorage3D(o.TEXTURE_3D,Lt,ne,bt.width,bt.height,bt.depth),H&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Vt,$t,bt.data)):i.texImage3D(o.TEXTURE_3D,0,ne,bt.width,bt.height,bt.depth,0,Vt,$t,bt.data);else if(A.isFramebufferTexture){if(Ie)if(oe)i.texStorage2D(o.TEXTURE_2D,Lt,ne,bt.width,bt.height);else{let ut=bt.width,St=bt.height;for(let Ot=0;Ot<Lt;Ot++)i.texImage2D(o.TEXTURE_2D,Ot,ne,ut,St,0,Vt,$t,null),ut>>=1,St>>=1}}else if(ve.length>0){if(oe&&Ie){const ut=Wt(ve[0]);i.texStorage2D(o.TEXTURE_2D,Lt,ne,ut.width,ut.height)}for(let ut=0,St=ve.length;ut<St;ut++)Gt=ve[ut],oe?H&&i.texSubImage2D(o.TEXTURE_2D,ut,0,0,Vt,$t,Gt):i.texImage2D(o.TEXTURE_2D,ut,ne,Vt,$t,Gt);A.generateMipmaps=!1}else if(oe){if(Ie){const ut=Wt(bt);i.texStorage2D(o.TEXTURE_2D,Lt,ne,ut.width,ut.height)}H&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Vt,$t,bt)}else i.texImage2D(o.TEXTURE_2D,0,ne,Vt,$t,bt);y(A)&&S(ft),jt.__version=pt.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function X(N,A,$){if(A.image.length!==6)return;const ft=_e(N,A),xt=A.source;i.bindTexture(o.TEXTURE_CUBE_MAP,N.__webglTexture,o.TEXTURE0+$);const pt=r.get(xt);if(xt.version!==pt.__version||ft===!0){i.activeTexture(o.TEXTURE0+$);const jt=we.getPrimaries(we.workingColorSpace),Nt=A.colorSpace===ls?null:we.getPrimaries(A.colorSpace),zt=A.colorSpace===ls||jt===Nt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);const ye=A.isCompressedTexture||A.image[0].isCompressedTexture,bt=A.image[0]&&A.image[0].isDataTexture,Vt=[];for(let St=0;St<6;St++)!ye&&!bt?Vt[St]=b(A.image[St],!0,u.maxCubemapSize):Vt[St]=bt?A.image[St].image:A.image[St],Vt[St]=de(A,Vt[St]);const $t=Vt[0],ne=f.convert(A.format,A.colorSpace),Gt=f.convert(A.type),ve=L(A.internalFormat,ne,Gt,A.colorSpace),oe=A.isVideoTexture!==!0,Ie=pt.__version===void 0||ft===!0,H=xt.dataReady;let Lt=nt(A,$t);te(o.TEXTURE_CUBE_MAP,A);let ut;if(ye){oe&&Ie&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Lt,ve,$t.width,$t.height);for(let St=0;St<6;St++){ut=Vt[St].mipmaps;for(let Ot=0;Ot<ut.length;Ot++){const Bt=ut[Ot];A.format!==Li?ne!==null?oe?H&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ot,0,0,Bt.width,Bt.height,ne,Bt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ot,ve,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?H&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ot,0,0,Bt.width,Bt.height,ne,Gt,Bt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ot,ve,Bt.width,Bt.height,0,ne,Gt,Bt.data)}}}else{if(ut=A.mipmaps,oe&&Ie){ut.length>0&&Lt++;const St=Wt(Vt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Lt,ve,St.width,St.height)}for(let St=0;St<6;St++)if(bt){oe?H&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Vt[St].width,Vt[St].height,ne,Gt,Vt[St].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ve,Vt[St].width,Vt[St].height,0,ne,Gt,Vt[St].data);for(let Ot=0;Ot<ut.length;Ot++){const se=ut[Ot].image[St].image;oe?H&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ot+1,0,0,se.width,se.height,ne,Gt,se.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ot+1,ve,se.width,se.height,0,ne,Gt,se.data)}}else{oe?H&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,ne,Gt,Vt[St]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ve,ne,Gt,Vt[St]);for(let Ot=0;Ot<ut.length;Ot++){const Bt=ut[Ot];oe?H&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ot+1,0,0,ne,Gt,Bt.image[St]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Ot+1,ve,ne,Gt,Bt.image[St])}}}y(A)&&S(o.TEXTURE_CUBE_MAP),pt.__version=xt.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function mt(N,A,$,ft,xt,pt){const jt=f.convert($.format,$.colorSpace),Nt=f.convert($.type),zt=L($.internalFormat,jt,Nt,$.colorSpace),ye=r.get(A),bt=r.get($);if(bt.__renderTarget=A,!ye.__hasExternalTextures){const Vt=Math.max(1,A.width>>pt),$t=Math.max(1,A.height>>pt);xt===o.TEXTURE_3D||xt===o.TEXTURE_2D_ARRAY?i.texImage3D(xt,pt,zt,Vt,$t,A.depth,0,jt,Nt,null):i.texImage2D(xt,pt,zt,Vt,$t,0,jt,Nt,null)}i.bindFramebuffer(o.FRAMEBUFFER,N),Qt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,ft,xt,bt.__webglTexture,0,ie(A)):(xt===o.TEXTURE_2D||xt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,ft,xt,bt.__webglTexture,pt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function ot(N,A,$){if(o.bindRenderbuffer(o.RENDERBUFFER,N),A.depthBuffer){const ft=A.depthTexture,xt=ft&&ft.isDepthTexture?ft.type:null,pt=D(A.stencilBuffer,xt),jt=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Nt=ie(A);Qt(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Nt,pt,A.width,A.height):$?o.renderbufferStorageMultisample(o.RENDERBUFFER,Nt,pt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,pt,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,jt,o.RENDERBUFFER,N)}else{const ft=A.textures;for(let xt=0;xt<ft.length;xt++){const pt=ft[xt],jt=f.convert(pt.format,pt.colorSpace),Nt=f.convert(pt.type),zt=L(pt.internalFormat,jt,Nt,pt.colorSpace),ye=ie(A);$&&Qt(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ye,zt,A.width,A.height):Qt(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ye,zt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,zt,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Rt(N,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ft=r.get(A.depthTexture);ft.__renderTarget=A,(!ft.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),dt(A.depthTexture,0);const xt=ft.__webglTexture,pt=ie(A);if(A.depthTexture.format===eo)Qt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,xt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,xt,0);else if(A.depthTexture.format===oo)Qt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,xt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,xt,0);else throw new Error("Unknown depthTexture format")}function Dt(N){const A=r.get(N),$=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){const ft=N.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ft){const xt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ft.removeEventListener("dispose",xt)};ft.addEventListener("dispose",xt),A.__depthDisposeCallback=xt}A.__boundDepthTexture=ft}if(N.depthTexture&&!A.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");Rt(A.__webglFramebuffer,N)}else if($){A.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[ft]),A.__webglDepthbuffer[ft]===void 0)A.__webglDepthbuffer[ft]=o.createRenderbuffer(),ot(A.__webglDepthbuffer[ft],N,!1);else{const xt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pt=A.__webglDepthbuffer[ft];o.bindRenderbuffer(o.RENDERBUFFER,pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,xt,o.RENDERBUFFER,pt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),ot(A.__webglDepthbuffer,N,!1);else{const ft=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,xt=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,xt),o.framebufferRenderbuffer(o.FRAMEBUFFER,ft,o.RENDERBUFFER,xt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function gt(N,A,$){const ft=r.get(N);A!==void 0&&mt(ft.__webglFramebuffer,N,N.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),$!==void 0&&Dt(N)}function yt(N){const A=N.texture,$=r.get(N),ft=r.get(A);N.addEventListener("dispose",z);const xt=N.textures,pt=N.isWebGLCubeRenderTarget===!0,jt=xt.length>1;if(jt||(ft.__webglTexture===void 0&&(ft.__webglTexture=o.createTexture()),ft.__version=A.version,h.memory.textures++),pt){$.__webglFramebuffer=[];for(let Nt=0;Nt<6;Nt++)if(A.mipmaps&&A.mipmaps.length>0){$.__webglFramebuffer[Nt]=[];for(let zt=0;zt<A.mipmaps.length;zt++)$.__webglFramebuffer[Nt][zt]=o.createFramebuffer()}else $.__webglFramebuffer[Nt]=o.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){$.__webglFramebuffer=[];for(let Nt=0;Nt<A.mipmaps.length;Nt++)$.__webglFramebuffer[Nt]=o.createFramebuffer()}else $.__webglFramebuffer=o.createFramebuffer();if(jt)for(let Nt=0,zt=xt.length;Nt<zt;Nt++){const ye=r.get(xt[Nt]);ye.__webglTexture===void 0&&(ye.__webglTexture=o.createTexture(),h.memory.textures++)}if(N.samples>0&&Qt(N)===!1){$.__webglMultisampledFramebuffer=o.createFramebuffer(),$.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Nt=0;Nt<xt.length;Nt++){const zt=xt[Nt];$.__webglColorRenderbuffer[Nt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,$.__webglColorRenderbuffer[Nt]);const ye=f.convert(zt.format,zt.colorSpace),bt=f.convert(zt.type),Vt=L(zt.internalFormat,ye,bt,zt.colorSpace,N.isXRRenderTarget===!0),$t=ie(N);o.renderbufferStorageMultisample(o.RENDERBUFFER,$t,Vt,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.RENDERBUFFER,$.__webglColorRenderbuffer[Nt])}o.bindRenderbuffer(o.RENDERBUFFER,null),N.depthBuffer&&($.__webglDepthRenderbuffer=o.createRenderbuffer(),ot($.__webglDepthRenderbuffer,N,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(pt){i.bindTexture(o.TEXTURE_CUBE_MAP,ft.__webglTexture),te(o.TEXTURE_CUBE_MAP,A);for(let Nt=0;Nt<6;Nt++)if(A.mipmaps&&A.mipmaps.length>0)for(let zt=0;zt<A.mipmaps.length;zt++)mt($.__webglFramebuffer[Nt][zt],N,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,zt);else mt($.__webglFramebuffer[Nt],N,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0);y(A)&&S(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(jt){for(let Nt=0,zt=xt.length;Nt<zt;Nt++){const ye=xt[Nt],bt=r.get(ye);i.bindTexture(o.TEXTURE_2D,bt.__webglTexture),te(o.TEXTURE_2D,ye),mt($.__webglFramebuffer,N,ye,o.COLOR_ATTACHMENT0+Nt,o.TEXTURE_2D,0),y(ye)&&S(o.TEXTURE_2D)}i.unbindTexture()}else{let Nt=o.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Nt=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Nt,ft.__webglTexture),te(Nt,A),A.mipmaps&&A.mipmaps.length>0)for(let zt=0;zt<A.mipmaps.length;zt++)mt($.__webglFramebuffer[zt],N,A,o.COLOR_ATTACHMENT0,Nt,zt);else mt($.__webglFramebuffer,N,A,o.COLOR_ATTACHMENT0,Nt,0);y(A)&&S(Nt),i.unbindTexture()}N.depthBuffer&&Dt(N)}function Tt(N){const A=N.textures;for(let $=0,ft=A.length;$<ft;$++){const xt=A[$];if(y(xt)){const pt=O(N),jt=r.get(xt).__webglTexture;i.bindTexture(pt,jt),S(pt),i.unbindTexture()}}}const ge=[],j=[];function Ye(N){if(N.samples>0){if(Qt(N)===!1){const A=N.textures,$=N.width,ft=N.height;let xt=o.COLOR_BUFFER_BIT;const pt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,jt=r.get(N),Nt=A.length>1;if(Nt)for(let zt=0;zt<A.length;zt++)i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,jt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let zt=0;zt<A.length;zt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(xt|=o.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(xt|=o.STENCIL_BUFFER_BIT)),Nt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,jt.__webglColorRenderbuffer[zt]);const ye=r.get(A[zt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,ye,0)}o.blitFramebuffer(0,0,$,ft,0,0,$,ft,xt,o.NEAREST),p===!0&&(ge.length=0,j.length=0,ge.push(o.COLOR_ATTACHMENT0+zt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(ge.push(pt),j.push(pt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,j)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ge))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Nt)for(let zt=0;zt<A.length;zt++){i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,jt.__webglColorRenderbuffer[zt]);const ye=r.get(A[zt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,ye,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&p){const A=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function ie(N){return Math.min(u.maxSamples,N.samples)}function Qt(N){const A=r.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ct(N){const A=h.render.frame;v.get(N)!==A&&(v.set(N,A),N.update())}function de(N,A){const $=N.colorSpace,ft=N.format,xt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||$!==uo&&$!==ls&&(we.getTransfer($)===Fe?(ft!==Li||xt!==ba)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),A}function Wt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(g.width=N.naturalWidth||N.width,g.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(g.width=N.displayWidth,g.height=N.displayHeight):(g.width=N.width,g.height=N.height),g}this.allocateTextureUnit=rt,this.resetTextureUnits=lt,this.setTexture2D=dt,this.setTexture2DArray=k,this.setTexture3D=it,this.setTextureCube=K,this.rebindTextures=gt,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=Tt,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Qt}function dC(o,e){function i(r,u=ls){let f;const h=we.getTransfer(u);if(r===ba)return o.UNSIGNED_BYTE;if(r===jp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===Wp)return o.UNSIGNED_SHORT_5_5_5_1;if(r===jy)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===Yy)return o.BYTE;if(r===qy)return o.SHORT;if(r===yl)return o.UNSIGNED_SHORT;if(r===qp)return o.INT;if(r===js)return o.UNSIGNED_INT;if(r===Ma)return o.FLOAT;if(r===Sl)return o.HALF_FLOAT;if(r===Wy)return o.ALPHA;if(r===Zy)return o.RGB;if(r===Li)return o.RGBA;if(r===Ky)return o.LUMINANCE;if(r===Qy)return o.LUMINANCE_ALPHA;if(r===eo)return o.DEPTH_COMPONENT;if(r===oo)return o.DEPTH_STENCIL;if(r===Jy)return o.RED;if(r===Zp)return o.RED_INTEGER;if(r===$y)return o.RG;if(r===Kp)return o.RG_INTEGER;if(r===Qp)return o.RGBA_INTEGER;if(r===Ec||r===Tc||r===bc||r===Ac)if(h===Fe)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===Ec)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Tc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===bc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ac)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===Ec)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Tc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===bc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ac)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===dp||r===pp||r===mp||r===_p)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===dp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===pp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===mp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===_p)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===gp||r===vp||r===yp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===gp||r===vp)return h===Fe?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===yp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Sp||r===xp||r===Mp||r===Ep||r===Tp||r===bp||r===Ap||r===Rp||r===Cp||r===wp||r===Dp||r===Up||r===Np||r===Lp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===Sp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===xp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Mp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ep)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Tp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===bp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ap)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Rp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Cp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===wp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Dp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Up)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Np)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Lp)return h===Fe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Rc||r===Op||r===Pp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===Rc)return h===Fe?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Op)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Pp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===tS||r===zp||r===Ip||r===Bp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===Rc)return f.COMPRESSED_RED_RGTC1_EXT;if(r===zp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ip)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Bp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ro?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}class pC extends ci{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class pc extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const mC={type:"move"};class Wd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let u=null,f=null,h=null;const d=this._targetRay,p=this._grip,g=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(g&&e.hand){h=!0;for(const b of e.hand.values()){const y=i.getJointPose(b,r),S=this._getHandJoint(g,b);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const v=g.joints["index-finger-tip"],_=g.joints["thumb-tip"],x=v.position.distanceTo(_.position),M=.02,E=.005;g.inputState.pinching&&x>M+E?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!g.inputState.pinching&&x<=M-E&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,r),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(u=i.getPose(e.targetRaySpace,r),u===null&&f!==null&&(u=f),u!==null&&(d.matrix.fromArray(u.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,u.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(u.linearVelocity)):d.hasLinearVelocity=!1,u.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(u.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(mC)))}return d!==null&&(d.visible=u!==null),p!==null&&(p.visible=f!==null),g!==null&&(g.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new pc;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}const _C=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gC=`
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

}`;class vC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,r){if(this.texture===null){const u=new Gn,f=e.properties.get(u);f.__webglTexture=i.texture,(i.depthNear!=r.depthNear||i.depthFar!=r.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=u}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new hs({vertexShader:_C,fragmentShader:gC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Ei(new El(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yC extends Ks{constructor(e,i){super();const r=this;let u=null,f=1,h=null,d="local-floor",p=1,g=null,v=null,_=null,x=null,M=null,E=null;const b=new vC,y=i.getContextAttributes();let S=null,O=null;const L=[],D=[],nt=new ce;let F=null;const z=new ci;z.viewport=new tn;const G=new ci;G.viewport=new tn;const U=[z,G],C=new pC;let B=null,lt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let X=L[w];return X===void 0&&(X=new Wd,L[w]=X),X.getTargetRaySpace()},this.getControllerGrip=function(w){let X=L[w];return X===void 0&&(X=new Wd,L[w]=X),X.getGripSpace()},this.getHand=function(w){let X=L[w];return X===void 0&&(X=new Wd,L[w]=X),X.getHandSpace()};function rt(w){const X=D.indexOf(w.inputSource);if(X===-1)return;const mt=L[X];mt!==void 0&&(mt.update(w.inputSource,w.frame,g||h),mt.dispatchEvent({type:w.type,data:w.inputSource}))}function vt(){u.removeEventListener("select",rt),u.removeEventListener("selectstart",rt),u.removeEventListener("selectend",rt),u.removeEventListener("squeeze",rt),u.removeEventListener("squeezestart",rt),u.removeEventListener("squeezeend",rt),u.removeEventListener("end",vt),u.removeEventListener("inputsourceschange",dt);for(let w=0;w<L.length;w++){const X=D[w];X!==null&&(D[w]=null,L[w].disconnect(X))}B=null,lt=null,b.reset(),e.setRenderTarget(S),M=null,x=null,_=null,u=null,O=null,_e.stop(),r.isPresenting=!1,e.setPixelRatio(F),e.setSize(nt.width,nt.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){f=w,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){d=w,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||h},this.setReferenceSpace=function(w){g=w},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return _},this.getFrame=function(){return E},this.getSession=function(){return u},this.setSession=async function(w){if(u=w,u!==null){if(S=e.getRenderTarget(),u.addEventListener("select",rt),u.addEventListener("selectstart",rt),u.addEventListener("selectend",rt),u.addEventListener("squeeze",rt),u.addEventListener("squeezestart",rt),u.addEventListener("squeezeend",rt),u.addEventListener("end",vt),u.addEventListener("inputsourceschange",dt),y.xrCompatible!==!0&&await i.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(nt),u.renderState.layers===void 0){const X={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(u,i,X),u.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),O=new Ws(M.framebufferWidth,M.framebufferHeight,{format:Li,type:ba,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let X=null,mt=null,ot=null;y.depth&&(ot=y.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,X=y.stencil?oo:eo,mt=y.stencil?ro:js);const Rt={colorFormat:i.RGBA8,depthFormat:ot,scaleFactor:f};_=new XRWebGLBinding(u,i),x=_.createProjectionLayer(Rt),u.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),O=new Ws(x.textureWidth,x.textureHeight,{format:Li,type:ba,depthTexture:new dS(x.textureWidth,x.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}O.isXRRenderTarget=!0,this.setFoveation(p),g=null,h=await u.requestReferenceSpace(d),_e.setContext(u),_e.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function dt(w){for(let X=0;X<w.removed.length;X++){const mt=w.removed[X],ot=D.indexOf(mt);ot>=0&&(D[ot]=null,L[ot].disconnect(mt))}for(let X=0;X<w.added.length;X++){const mt=w.added[X];let ot=D.indexOf(mt);if(ot===-1){for(let Dt=0;Dt<L.length;Dt++)if(Dt>=D.length){D.push(mt),ot=Dt;break}else if(D[Dt]===null){D[Dt]=mt,ot=Dt;break}if(ot===-1)break}const Rt=L[ot];Rt&&Rt.connect(mt)}}const k=new Q,it=new Q;function K(w,X,mt){k.setFromMatrixPosition(X.matrixWorld),it.setFromMatrixPosition(mt.matrixWorld);const ot=k.distanceTo(it),Rt=X.projectionMatrix.elements,Dt=mt.projectionMatrix.elements,gt=Rt[14]/(Rt[10]-1),yt=Rt[14]/(Rt[10]+1),Tt=(Rt[9]+1)/Rt[5],ge=(Rt[9]-1)/Rt[5],j=(Rt[8]-1)/Rt[0],Ye=(Dt[8]+1)/Dt[0],ie=gt*j,Qt=gt*Ye,Ct=ot/(-j+Ye),de=Ct*-j;if(X.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(de),w.translateZ(Ct),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),Rt[10]===-1)w.projectionMatrix.copy(X.projectionMatrix),w.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{const Wt=gt+Ct,N=yt+Ct,A=ie-de,$=Qt+(ot-de),ft=Tt*yt/N*Wt,xt=ge*yt/N*Wt;w.projectionMatrix.makePerspective(A,$,ft,xt,Wt,N),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}}function Mt(w,X){X===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices(X.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(u===null)return;let X=w.near,mt=w.far;b.texture!==null&&(b.depthNear>0&&(X=b.depthNear),b.depthFar>0&&(mt=b.depthFar)),C.near=G.near=z.near=X,C.far=G.far=z.far=mt,(B!==C.near||lt!==C.far)&&(u.updateRenderState({depthNear:C.near,depthFar:C.far}),B=C.near,lt=C.far),z.layers.mask=w.layers.mask|2,G.layers.mask=w.layers.mask|4,C.layers.mask=z.layers.mask|G.layers.mask;const ot=w.parent,Rt=C.cameras;Mt(C,ot);for(let Dt=0;Dt<Rt.length;Dt++)Mt(Rt[Dt],ot);Rt.length===2?K(C,z,G):C.projectionMatrix.copy(z.projectionMatrix),Et(w,C,ot)};function Et(w,X,mt){mt===null?w.matrix.copy(X.matrixWorld):(w.matrix.copy(mt.matrixWorld),w.matrix.invert(),w.matrix.multiply(X.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(X.projectionMatrix),w.projectionMatrixInverse.copy(X.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=Fp*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(x===null&&M===null))return p},this.setFoveation=function(w){p=w,x!==null&&(x.fixedFoveation=w),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=w)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(C)};let Ft=null;function te(w,X){if(v=X.getViewerPose(g||h),E=X,v!==null){const mt=v.views;M!==null&&(e.setRenderTargetFramebuffer(O,M.framebuffer),e.setRenderTarget(O));let ot=!1;mt.length!==C.cameras.length&&(C.cameras.length=0,ot=!0);for(let Dt=0;Dt<mt.length;Dt++){const gt=mt[Dt];let yt=null;if(M!==null)yt=M.getViewport(gt);else{const ge=_.getViewSubImage(x,gt);yt=ge.viewport,Dt===0&&(e.setRenderTargetTextures(O,ge.colorTexture,x.ignoreDepthValues?void 0:ge.depthStencilTexture),e.setRenderTarget(O))}let Tt=U[Dt];Tt===void 0&&(Tt=new ci,Tt.layers.enable(Dt),Tt.viewport=new tn,U[Dt]=Tt),Tt.matrix.fromArray(gt.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(gt.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(yt.x,yt.y,yt.width,yt.height),Dt===0&&(C.matrix.copy(Tt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ot===!0&&C.cameras.push(Tt)}const Rt=u.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){const Dt=_.getDepthInformation(mt[0]);Dt&&Dt.isValid&&Dt.texture&&b.init(e,Dt,u.renderState)}}for(let mt=0;mt<L.length;mt++){const ot=D[mt],Rt=L[mt];ot!==null&&Rt!==void 0&&Rt.update(ot,X,g||h)}Ft&&Ft(w,X),X.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:X}),E=null}const _e=new hS;_e.setAnimationLoop(te),this.setAnimationLoop=function(w){Ft=w},this.dispose=function(){}}}const Hs=new Qi,SC=new Ze;function xC(o,e){function i(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function r(y,S){S.color.getRGB(y.fogColor.value,uS(o)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function u(y,S,O,L,D){S.isMeshBasicMaterial||S.isMeshLambertMaterial?f(y,S):S.isMeshToonMaterial?(f(y,S),_(y,S)):S.isMeshPhongMaterial?(f(y,S),v(y,S)):S.isMeshStandardMaterial?(f(y,S),x(y,S),S.isMeshPhysicalMaterial&&M(y,S,D)):S.isMeshMatcapMaterial?(f(y,S),E(y,S)):S.isMeshDepthMaterial?f(y,S):S.isMeshDistanceMaterial?(f(y,S),b(y,S)):S.isMeshNormalMaterial?f(y,S):S.isLineBasicMaterial?(h(y,S),S.isLineDashedMaterial&&d(y,S)):S.isPointsMaterial?p(y,S,O,L):S.isSpriteMaterial?g(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function f(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,i(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,i(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===Kn&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,i(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===Kn&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,i(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,i(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,i(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const O=e.get(S),L=O.envMap,D=O.envMapRotation;L&&(y.envMap.value=L,Hs.copy(D),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),y.envMapRotation.value.setFromMatrix4(SC.makeRotationFromEuler(Hs)),y.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,i(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,i(S.aoMap,y.aoMapTransform))}function h(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,i(S.map,y.mapTransform))}function d(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function p(y,S,O,L){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*O,y.scale.value=L*.5,S.map&&(y.map.value=S.map,i(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function g(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,i(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,i(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function v(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function _(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function x(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,i(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,i(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function M(y,S,O){y.ior.value=S.ior,S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,i(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,i(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,i(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,i(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,i(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===Kn&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,i(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,i(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=O.texture,y.transmissionSamplerSize.value.set(O.width,O.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,i(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,i(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,i(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,i(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,i(S.specularIntensityMap,y.specularIntensityMapTransform))}function E(y,S){S.matcap&&(y.matcap.value=S.matcap)}function b(y,S){const O=e.get(S).light;y.referencePosition.value.setFromMatrixPosition(O.matrixWorld),y.nearDistance.value=O.shadow.camera.near,y.farDistance.value=O.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:u}}function MC(o,e,i,r){let u={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(O,L){const D=L.program;r.uniformBlockBinding(O,D)}function g(O,L){let D=u[O.id];D===void 0&&(E(O),D=v(O),u[O.id]=D,O.addEventListener("dispose",y));const nt=L.program;r.updateUBOMapping(O,nt);const F=e.render.frame;f[O.id]!==F&&(x(O),f[O.id]=F)}function v(O){const L=_();O.__bindingPointIndex=L;const D=o.createBuffer(),nt=O.__size,F=O.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,nt,F),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,L,D),D}function _(){for(let O=0;O<d;O++)if(h.indexOf(O)===-1)return h.push(O),O;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(O){const L=u[O.id],D=O.uniforms,nt=O.__cache;o.bindBuffer(o.UNIFORM_BUFFER,L);for(let F=0,z=D.length;F<z;F++){const G=Array.isArray(D[F])?D[F]:[D[F]];for(let U=0,C=G.length;U<C;U++){const B=G[U];if(M(B,F,U,nt)===!0){const lt=B.__offset,rt=Array.isArray(B.value)?B.value:[B.value];let vt=0;for(let dt=0;dt<rt.length;dt++){const k=rt[dt],it=b(k);typeof k=="number"||typeof k=="boolean"?(B.__data[0]=k,o.bufferSubData(o.UNIFORM_BUFFER,lt+vt,B.__data)):k.isMatrix3?(B.__data[0]=k.elements[0],B.__data[1]=k.elements[1],B.__data[2]=k.elements[2],B.__data[3]=0,B.__data[4]=k.elements[3],B.__data[5]=k.elements[4],B.__data[6]=k.elements[5],B.__data[7]=0,B.__data[8]=k.elements[6],B.__data[9]=k.elements[7],B.__data[10]=k.elements[8],B.__data[11]=0):(k.toArray(B.__data,vt),vt+=it.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,lt,B.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(O,L,D,nt){const F=O.value,z=L+"_"+D;if(nt[z]===void 0)return typeof F=="number"||typeof F=="boolean"?nt[z]=F:nt[z]=F.clone(),!0;{const G=nt[z];if(typeof F=="number"||typeof F=="boolean"){if(G!==F)return nt[z]=F,!0}else if(G.equals(F)===!1)return G.copy(F),!0}return!1}function E(O){const L=O.uniforms;let D=0;const nt=16;for(let z=0,G=L.length;z<G;z++){const U=Array.isArray(L[z])?L[z]:[L[z]];for(let C=0,B=U.length;C<B;C++){const lt=U[C],rt=Array.isArray(lt.value)?lt.value:[lt.value];for(let vt=0,dt=rt.length;vt<dt;vt++){const k=rt[vt],it=b(k),K=D%nt,Mt=K%it.boundary,Et=K+Mt;D+=Mt,Et!==0&&nt-Et<it.storage&&(D+=nt-Et),lt.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),lt.__offset=D,D+=it.storage}}}const F=D%nt;return F>0&&(D+=nt-F),O.__size=D,O.__cache={},this}function b(O){const L={boundary:0,storage:0};return typeof O=="number"||typeof O=="boolean"?(L.boundary=4,L.storage=4):O.isVector2?(L.boundary=8,L.storage=8):O.isVector3||O.isColor?(L.boundary=16,L.storage=12):O.isVector4?(L.boundary=16,L.storage=16):O.isMatrix3?(L.boundary=48,L.storage=48):O.isMatrix4?(L.boundary=64,L.storage=64):O.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",O),L}function y(O){const L=O.target;L.removeEventListener("dispose",y);const D=h.indexOf(L.__bindingPointIndex);h.splice(D,1),o.deleteBuffer(u[L.id]),delete u[L.id],delete f[L.id]}function S(){for(const O in u)o.deleteBuffer(u[O]);h=[],u={},f={}}return{bind:p,update:g,dispose:S}}class EC{constructor(e={}){const{canvas:i=fT(),context:r=null,depth:u=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:_=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=h;const E=new Uint32Array(4),b=new Int32Array(4);let y=null,S=null;const O=[],L=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ui,this.toneMapping=cs,this.toneMappingExposure=1;const D=this;let nt=!1,F=0,z=0,G=null,U=-1,C=null;const B=new tn,lt=new tn;let rt=null;const vt=new Me(0);let dt=0,k=i.width,it=i.height,K=1,Mt=null,Et=null;const Ft=new tn(0,0,k,it),te=new tn(0,0,k,it);let _e=!1;const w=new tm;let X=!1,mt=!1;const ot=new Ze,Rt=new Ze,Dt=new Q,gt=new tn,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Tt=!1;function ge(){return G===null?K:1}let j=r;function Ye(R,W){return i.getContext(R,W)}try{const R={alpha:!0,depth:u,stencil:f,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:v,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Yp}`),i.addEventListener("webglcontextlost",St,!1),i.addEventListener("webglcontextrestored",Ot,!1),i.addEventListener("webglcontextcreationerror",Bt,!1),j===null){const W="webgl2";if(j=Ye(W,R),j===null)throw Ye(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ie,Qt,Ct,de,Wt,N,A,$,ft,xt,pt,jt,Nt,zt,ye,bt,Vt,$t,ne,Gt,ve,oe,Ie,H;function Lt(){ie=new CA(j),ie.init(),oe=new dC(j,ie),Qt=new MA(j,ie,e,oe),Ct=new cC(j,ie),Qt.reverseDepthBuffer&&x&&Ct.buffers.depth.setReversed(!0),de=new UA(j),Wt=new ZR,N=new hC(j,ie,Ct,Wt,Qt,oe,de),A=new TA(D),$=new RA(D),ft=new BT(j),Ie=new SA(j,ft),xt=new wA(j,ft,de,Ie),pt=new LA(j,xt,ft,de),ne=new NA(j,Qt,N),bt=new EA(Wt),jt=new WR(D,A,$,ie,Qt,Ie,bt),Nt=new xC(D,Wt),zt=new QR,ye=new iC(ie),$t=new yA(D,A,$,Ct,pt,M,p),Vt=new lC(D,pt,Qt),H=new MC(j,de,Qt,Ct),Gt=new xA(j,ie,de),ve=new DA(j,ie,de),de.programs=jt.programs,D.capabilities=Qt,D.extensions=ie,D.properties=Wt,D.renderLists=zt,D.shadowMap=Vt,D.state=Ct,D.info=de}Lt();const ut=new yC(D,j);this.xr=ut,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){const R=ie.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ie.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(R){R!==void 0&&(K=R,this.setSize(k,it,!1))},this.getSize=function(R){return R.set(k,it)},this.setSize=function(R,W,at=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=R,it=W,i.width=Math.floor(R*K),i.height=Math.floor(W*K),at===!0&&(i.style.width=R+"px",i.style.height=W+"px"),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(k*K,it*K).floor()},this.setDrawingBufferSize=function(R,W,at){k=R,it=W,K=at,i.width=Math.floor(R*at),i.height=Math.floor(W*at),this.setViewport(0,0,R,W)},this.getCurrentViewport=function(R){return R.copy(B)},this.getViewport=function(R){return R.copy(Ft)},this.setViewport=function(R,W,at,st){R.isVector4?Ft.set(R.x,R.y,R.z,R.w):Ft.set(R,W,at,st),Ct.viewport(B.copy(Ft).multiplyScalar(K).round())},this.getScissor=function(R){return R.copy(te)},this.setScissor=function(R,W,at,st){R.isVector4?te.set(R.x,R.y,R.z,R.w):te.set(R,W,at,st),Ct.scissor(lt.copy(te).multiplyScalar(K).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(R){Ct.setScissorTest(_e=R)},this.setOpaqueSort=function(R){Mt=R},this.setTransparentSort=function(R){Et=R},this.getClearColor=function(R){return R.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor.apply($t,arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha.apply($t,arguments)},this.clear=function(R=!0,W=!0,at=!0){let st=0;if(R){let Z=!1;if(G!==null){const At=G.texture.format;Z=At===Qp||At===Kp||At===Zp}if(Z){const At=G.texture.type,Pt=At===ba||At===js||At===yl||At===ro||At===jp||At===Wp,Yt=$t.getClearColor(),qt=$t.getClearAlpha(),Jt=Yt.r,Zt=Yt.g,It=Yt.b;Pt?(E[0]=Jt,E[1]=Zt,E[2]=It,E[3]=qt,j.clearBufferuiv(j.COLOR,0,E)):(b[0]=Jt,b[1]=Zt,b[2]=It,b[3]=qt,j.clearBufferiv(j.COLOR,0,b))}else st|=j.COLOR_BUFFER_BIT}W&&(st|=j.DEPTH_BUFFER_BIT),at&&(st|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",St,!1),i.removeEventListener("webglcontextrestored",Ot,!1),i.removeEventListener("webglcontextcreationerror",Bt,!1),zt.dispose(),ye.dispose(),Wt.dispose(),A.dispose(),$.dispose(),pt.dispose(),Ie.dispose(),H.dispose(),jt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Rn),ut.removeEventListener("sessionend",Tl),Ji.stop()};function St(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),nt=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),nt=!1;const R=de.autoReset,W=Vt.enabled,at=Vt.autoUpdate,st=Vt.needsUpdate,Z=Vt.type;Lt(),de.autoReset=R,Vt.enabled=W,Vt.autoUpdate=at,Vt.needsUpdate=st,Vt.type=Z}function Bt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function se(R){const W=R.target;W.removeEventListener("dispose",se),je(W)}function je(R){pn(R),Wt.remove(R)}function pn(R){const W=Wt.get(R).programs;W!==void 0&&(W.forEach(function(at){jt.releaseProgram(at)}),R.isShaderMaterial&&jt.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,at,st,Z,At){W===null&&(W=yt);const Pt=Z.isMesh&&Z.matrixWorld.determinant()<0,Yt=Fc(R,W,at,st,Z);Ct.setMaterial(st,Pt);let qt=at.index,Jt=1;if(st.wireframe===!0){if(qt=xt.getWireframeAttribute(at),qt===void 0)return;Jt=2}const Zt=at.drawRange,It=at.attributes.position;let pe=Zt.start*Jt,Le=(Zt.start+Zt.count)*Jt;At!==null&&(pe=Math.max(pe,At.start*Jt),Le=Math.min(Le,(At.start+At.count)*Jt)),qt!==null?(pe=Math.max(pe,0),Le=Math.min(Le,qt.count)):It!=null&&(pe=Math.max(pe,0),Le=Math.min(Le,It.count));const Ge=Le-pe;if(Ge<0||Ge===1/0)return;Ie.setup(Z,st,Yt,at,qt);let Cn,Ce=Gt;if(qt!==null&&(Cn=ft.get(qt),Ce=ve,Ce.setIndex(Cn)),Z.isMesh)st.wireframe===!0?(Ct.setLineWidth(st.wireframeLinewidth*ge()),Ce.setMode(j.LINES)):Ce.setMode(j.TRIANGLES);else if(Z.isLine){let kt=st.linewidth;kt===void 0&&(kt=1),Ct.setLineWidth(kt*ge()),Z.isLineSegments?Ce.setMode(j.LINES):Z.isLineLoop?Ce.setMode(j.LINE_LOOP):Ce.setMode(j.LINE_STRIP)}else Z.isPoints?Ce.setMode(j.POINTS):Z.isSprite&&Ce.setMode(j.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)Ce.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))Ce.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const kt=Z._multiDrawStarts,Vn=Z._multiDrawCounts,Ae=Z._multiDrawCount,ln=qt?ft.get(qt).bytesPerElement:1,Qn=Wt.get(st).currentProgram.getUniforms();for(let un=0;un<Ae;un++)Qn.setValue(j,"_gl_DrawID",un),Ce.render(kt[un]/ln,Vn[un])}else if(Z.isInstancedMesh)Ce.renderInstances(pe,Ge,Z.count);else if(at.isInstancedBufferGeometry){const kt=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,Vn=Math.min(at.instanceCount,kt);Ce.renderInstances(pe,Ge,Vn)}else Ce.render(pe,Ge)};function be(R,W,at){R.transparent===!0&&R.side===xa&&R.forceSinglePass===!1?(R.side=Kn,R.needsUpdate=!0,ta(R,W,at),R.side=fs,R.needsUpdate=!0,ta(R,W,at),R.side=xa):ta(R,W,at)}this.compile=function(R,W,at=null){at===null&&(at=R),S=ye.get(at),S.init(W),L.push(S),at.traverseVisible(function(Z){Z.isLight&&Z.layers.test(W.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),R!==at&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(W.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),S.setupLights();const st=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const At=Z.material;if(At)if(Array.isArray(At))for(let Pt=0;Pt<At.length;Pt++){const Yt=At[Pt];be(Yt,at,Z),st.add(Yt)}else be(At,at,Z),st.add(At)}),L.pop(),S=null,st},this.compileAsync=function(R,W,at=null){const st=this.compile(R,W,at);return new Promise(Z=>{function At(){if(st.forEach(function(Pt){Wt.get(Pt).currentProgram.isReady()&&st.delete(Pt)}),st.size===0){Z(R);return}setTimeout(At,10)}ie.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let qe=null;function mn(R){qe&&qe(R)}function Rn(){Ji.stop()}function Tl(){Ji.start()}const Ji=new hS;Ji.setAnimationLoop(mn),typeof self<"u"&&Ji.setContext(self),this.setAnimationLoop=function(R){qe=R,ut.setAnimationLoop(R),R===null?Ji.stop():Ji.start()},ut.addEventListener("sessionstart",Rn),ut.addEventListener("sessionend",Tl),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(nt===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(W),W=ut.getCamera()),R.isScene===!0&&R.onBeforeRender(D,R,W,G),S=ye.get(R,L.length),S.init(W),L.push(S),Rt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),w.setFromProjectionMatrix(Rt),mt=this.localClippingEnabled,X=bt.init(this.clippingPlanes,mt),y=zt.get(R,O.length),y.init(),O.push(y),ut.enabled===!0&&ut.isPresenting===!0){const At=D.xr.getDepthSensingMesh();At!==null&&po(At,W,-1/0,D.sortObjects)}po(R,W,0,D.sortObjects),y.finish(),D.sortObjects===!0&&y.sort(Mt,Et),Tt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Tt&&$t.addToRenderList(y,R),this.info.render.frame++,X===!0&&bt.beginShadows();const at=S.state.shadowsArray;Vt.render(at,R,W),X===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();const st=y.opaque,Z=y.transmissive;if(S.setupLights(),W.isArrayCamera){const At=W.cameras;if(Z.length>0)for(let Pt=0,Yt=At.length;Pt<Yt;Pt++){const qt=At[Pt];ps(st,Z,R,qt)}Tt&&$t.render(R);for(let Pt=0,Yt=At.length;Pt<Yt;Pt++){const qt=At[Pt];ds(y,R,qt,qt.viewport)}}else Z.length>0&&ps(st,Z,R,W),Tt&&$t.render(R),ds(y,R,W);G!==null&&(N.updateMultisampleRenderTarget(G),N.updateRenderTargetMipmap(G)),R.isScene===!0&&R.onAfterRender(D,R,W),Ie.resetDefaultState(),U=-1,C=null,L.pop(),L.length>0?(S=L[L.length-1],X===!0&&bt.setGlobalState(D.clippingPlanes,S.state.camera)):S=null,O.pop(),O.length>0?y=O[O.length-1]:y=null};function po(R,W,at,st){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)at=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||w.intersectsSprite(R)){st&&gt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Rt);const Pt=pt.update(R),Yt=R.material;Yt.visible&&y.push(R,Pt,Yt,at,gt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||w.intersectsObject(R))){const Pt=pt.update(R),Yt=R.material;if(st&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),gt.copy(R.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),gt.copy(Pt.boundingSphere.center)),gt.applyMatrix4(R.matrixWorld).applyMatrix4(Rt)),Array.isArray(Yt)){const qt=Pt.groups;for(let Jt=0,Zt=qt.length;Jt<Zt;Jt++){const It=qt[Jt],pe=Yt[It.materialIndex];pe&&pe.visible&&y.push(R,Pt,pe,at,gt.z,It)}}else Yt.visible&&y.push(R,Pt,Yt,at,gt.z,null)}}const At=R.children;for(let Pt=0,Yt=At.length;Pt<Yt;Pt++)po(At[Pt],W,at,st)}function ds(R,W,at,st){const Z=R.opaque,At=R.transmissive,Pt=R.transparent;S.setupLightsView(at),X===!0&&bt.setGlobalState(D.clippingPlanes,at),st&&Ct.viewport(B.copy(st)),Z.length>0&&$i(Z,W,at),At.length>0&&$i(At,W,at),Pt.length>0&&$i(Pt,W,at),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function ps(R,W,at,st){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[st.id]===void 0&&(S.state.transmissionRenderTarget[st.id]=new Ws(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?Sl:ba,minFilter:Ys,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace}));const At=S.state.transmissionRenderTarget[st.id],Pt=st.viewport||B;At.setSize(Pt.z,Pt.w);const Yt=D.getRenderTarget();D.setRenderTarget(At),D.getClearColor(vt),dt=D.getClearAlpha(),dt<1&&D.setClearColor(16777215,.5),D.clear(),Tt&&$t.render(at);const qt=D.toneMapping;D.toneMapping=cs;const Jt=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),S.setupLightsView(st),X===!0&&bt.setGlobalState(D.clippingPlanes,st),$i(R,at,st),N.updateMultisampleRenderTarget(At),N.updateRenderTargetMipmap(At),ie.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let It=0,pe=W.length;It<pe;It++){const Le=W[It],Ge=Le.object,Cn=Le.geometry,Ce=Le.material,kt=Le.group;if(Ce.side===xa&&Ge.layers.test(st.layers)){const Vn=Ce.side;Ce.side=Kn,Ce.needsUpdate=!0,Pi(Ge,at,st,Cn,Ce,kt),Ce.side=Vn,Ce.needsUpdate=!0,Zt=!0}}Zt===!0&&(N.updateMultisampleRenderTarget(At),N.updateRenderTargetMipmap(At))}D.setRenderTarget(Yt),D.setClearColor(vt,dt),Jt!==void 0&&(st.viewport=Jt),D.toneMapping=qt}function $i(R,W,at){const st=W.isScene===!0?W.overrideMaterial:null;for(let Z=0,At=R.length;Z<At;Z++){const Pt=R[Z],Yt=Pt.object,qt=Pt.geometry,Jt=st===null?Pt.material:st,Zt=Pt.group;Yt.layers.test(at.layers)&&Pi(Yt,W,at,qt,Jt,Zt)}}function Pi(R,W,at,st,Z,At){R.onBeforeRender(D,W,at,st,Z,At),R.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(D,W,at,st,R,At),Z.transparent===!0&&Z.side===xa&&Z.forceSinglePass===!1?(Z.side=Kn,Z.needsUpdate=!0,D.renderBufferDirect(at,W,st,Z,R,At),Z.side=fs,Z.needsUpdate=!0,D.renderBufferDirect(at,W,st,Z,R,At),Z.side=xa):D.renderBufferDirect(at,W,st,Z,R,At),R.onAfterRender(D,W,at,st,Z,At)}function ta(R,W,at){W.isScene!==!0&&(W=yt);const st=Wt.get(R),Z=S.state.lights,At=S.state.shadowsArray,Pt=Z.state.version,Yt=jt.getParameters(R,Z.state,At,W,at),qt=jt.getProgramCacheKey(Yt);let Jt=st.programs;st.environment=R.isMeshStandardMaterial?W.environment:null,st.fog=W.fog,st.envMap=(R.isMeshStandardMaterial?$:A).get(R.envMap||st.environment),st.envMapRotation=st.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,Jt===void 0&&(R.addEventListener("dispose",se),Jt=new Map,st.programs=Jt);let Zt=Jt.get(qt);if(Zt!==void 0){if(st.currentProgram===Zt&&st.lightsStateVersion===Pt)return mo(R,Yt),Zt}else Yt.uniforms=jt.getUniforms(R),R.onBeforeCompile(Yt,D),Zt=jt.acquireProgram(Yt,qt),Jt.set(qt,Zt),st.uniforms=Yt.uniforms;const It=st.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(It.clippingPlanes=bt.uniform),mo(R,Yt),st.needsLights=_o(R),st.lightsStateVersion=Pt,st.needsLights&&(It.ambientLightColor.value=Z.state.ambient,It.lightProbe.value=Z.state.probe,It.directionalLights.value=Z.state.directional,It.directionalLightShadows.value=Z.state.directionalShadow,It.spotLights.value=Z.state.spot,It.spotLightShadows.value=Z.state.spotShadow,It.rectAreaLights.value=Z.state.rectArea,It.ltc_1.value=Z.state.rectAreaLTC1,It.ltc_2.value=Z.state.rectAreaLTC2,It.pointLights.value=Z.state.point,It.pointLightShadows.value=Z.state.pointShadow,It.hemisphereLights.value=Z.state.hemi,It.directionalShadowMap.value=Z.state.directionalShadowMap,It.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,It.spotShadowMap.value=Z.state.spotShadowMap,It.spotLightMatrix.value=Z.state.spotLightMatrix,It.spotLightMap.value=Z.state.spotLightMap,It.pointShadowMap.value=Z.state.pointShadowMap,It.pointShadowMatrix.value=Z.state.pointShadowMatrix),st.currentProgram=Zt,st.uniformsList=null,Zt}function Ra(R){if(R.uniformsList===null){const W=R.currentProgram.getUniforms();R.uniformsList=Cc.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function mo(R,W){const at=Wt.get(R);at.outputColorSpace=W.outputColorSpace,at.batching=W.batching,at.batchingColor=W.batchingColor,at.instancing=W.instancing,at.instancingColor=W.instancingColor,at.instancingMorph=W.instancingMorph,at.skinning=W.skinning,at.morphTargets=W.morphTargets,at.morphNormals=W.morphNormals,at.morphColors=W.morphColors,at.morphTargetsCount=W.morphTargetsCount,at.numClippingPlanes=W.numClippingPlanes,at.numIntersection=W.numClipIntersection,at.vertexAlphas=W.vertexAlphas,at.vertexTangents=W.vertexTangents,at.toneMapping=W.toneMapping}function Fc(R,W,at,st,Z){W.isScene!==!0&&(W=yt),N.resetTextureUnits();const At=W.fog,Pt=st.isMeshStandardMaterial?W.environment:null,Yt=G===null?D.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:uo,qt=(st.isMeshStandardMaterial?$:A).get(st.envMap||Pt),Jt=st.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,Zt=!!at.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),It=!!at.morphAttributes.position,pe=!!at.morphAttributes.normal,Le=!!at.morphAttributes.color;let Ge=cs;st.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Ge=D.toneMapping);const Cn=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,Ce=Cn!==void 0?Cn.length:0,kt=Wt.get(st),Vn=S.state.lights;if(X===!0&&(mt===!0||R!==C)){const Ln=R===C&&st.id===U;bt.setState(st,R,Ln)}let Ae=!1;st.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Vn.state.version||kt.outputColorSpace!==Yt||Z.isBatchedMesh&&kt.batching===!1||!Z.isBatchedMesh&&kt.batching===!0||Z.isBatchedMesh&&kt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&kt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&kt.instancing===!1||!Z.isInstancedMesh&&kt.instancing===!0||Z.isSkinnedMesh&&kt.skinning===!1||!Z.isSkinnedMesh&&kt.skinning===!0||Z.isInstancedMesh&&kt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&kt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&kt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&kt.instancingMorph===!1&&Z.morphTexture!==null||kt.envMap!==qt||st.fog===!0&&kt.fog!==At||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==bt.numPlanes||kt.numIntersection!==bt.numIntersection)||kt.vertexAlphas!==Jt||kt.vertexTangents!==Zt||kt.morphTargets!==It||kt.morphNormals!==pe||kt.morphColors!==Le||kt.toneMapping!==Ge||kt.morphTargetsCount!==Ce)&&(Ae=!0):(Ae=!0,kt.__version=st.version);let ln=kt.currentProgram;Ae===!0&&(ln=ta(st,W,Z));let Qn=!1,un=!1,fi=!1;const re=ln.getUniforms(),Jn=kt.uniforms;if(Ct.useProgram(ln.program)&&(Qn=!0,un=!0,fi=!0),st.id!==U&&(U=st.id,un=!0),Qn||C!==R){Ct.buffers.depth.getReversed()?(ot.copy(R.projectionMatrix),dT(ot),pT(ot),re.setValue(j,"projectionMatrix",ot)):re.setValue(j,"projectionMatrix",R.projectionMatrix),re.setValue(j,"viewMatrix",R.matrixWorldInverse);const wn=re.map.cameraPosition;wn!==void 0&&wn.setValue(j,Dt.setFromMatrixPosition(R.matrixWorld)),Qt.logarithmicDepthBuffer&&re.setValue(j,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&re.setValue(j,"isOrthographic",R.isOrthographicCamera===!0),C!==R&&(C=R,un=!0,fi=!0)}if(Z.isSkinnedMesh){re.setOptional(j,Z,"bindMatrix"),re.setOptional(j,Z,"bindMatrixInverse");const Ln=Z.skeleton;Ln&&(Ln.boneTexture===null&&Ln.computeBoneTexture(),re.setValue(j,"boneTexture",Ln.boneTexture,N))}Z.isBatchedMesh&&(re.setOptional(j,Z,"batchingTexture"),re.setValue(j,"batchingTexture",Z._matricesTexture,N),re.setOptional(j,Z,"batchingIdTexture"),re.setValue(j,"batchingIdTexture",Z._indirectTexture,N),re.setOptional(j,Z,"batchingColorTexture"),Z._colorsTexture!==null&&re.setValue(j,"batchingColorTexture",Z._colorsTexture,N));const Ca=at.morphAttributes;if((Ca.position!==void 0||Ca.normal!==void 0||Ca.color!==void 0)&&ne.update(Z,at,ln),(un||kt.receiveShadow!==Z.receiveShadow)&&(kt.receiveShadow=Z.receiveShadow,re.setValue(j,"receiveShadow",Z.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(Jn.envMap.value=qt,Jn.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&W.environment!==null&&(Jn.envMapIntensity.value=W.environmentIntensity),un&&(re.setValue(j,"toneMappingExposure",D.toneMappingExposure),kt.needsLights&&bl(Jn,fi),At&&st.fog===!0&&Nt.refreshFogUniforms(Jn,At),Nt.refreshMaterialUniforms(Jn,st,K,it,S.state.transmissionRenderTarget[R.id]),Cc.upload(j,Ra(kt),Jn,N)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Cc.upload(j,Ra(kt),Jn,N),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&re.setValue(j,"center",Z.center),re.setValue(j,"modelViewMatrix",Z.modelViewMatrix),re.setValue(j,"normalMatrix",Z.normalMatrix),re.setValue(j,"modelMatrix",Z.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){const Ln=st.uniformsGroups;for(let wn=0,On=Ln.length;wn<On;wn++){const Al=Ln[wn];H.update(Al,ln),H.bind(Al,ln)}}return ln}function bl(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function _o(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(R,W,at){Wt.get(R.texture).__webglTexture=W,Wt.get(R.depthTexture).__webglTexture=at;const st=Wt.get(R);st.__hasExternalTextures=!0,st.__autoAllocateDepthBuffer=at===void 0,st.__autoAllocateDepthBuffer||ie.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),st.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,W){const at=Wt.get(R);at.__webglFramebuffer=W,at.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,at=0){G=R,F=W,z=at;let st=!0,Z=null,At=!1,Pt=!1;if(R){const qt=Wt.get(R);if(qt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(j.FRAMEBUFFER,null),st=!1;else if(qt.__webglFramebuffer===void 0)N.setupRenderTarget(R);else if(qt.__hasExternalTextures)N.rebindTextures(R,Wt.get(R.texture).__webglTexture,Wt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const It=R.depthTexture;if(qt.__boundDepthTexture!==It){if(It!==null&&Wt.has(It)&&(R.width!==It.image.width||R.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(R)}}const Jt=R.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Pt=!0);const Zt=Wt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Zt[W])?Z=Zt[W][at]:Z=Zt[W],At=!0):R.samples>0&&N.useMultisampledRTT(R)===!1?Z=Wt.get(R).__webglMultisampledFramebuffer:Array.isArray(Zt)?Z=Zt[at]:Z=Zt,B.copy(R.viewport),lt.copy(R.scissor),rt=R.scissorTest}else B.copy(Ft).multiplyScalar(K).floor(),lt.copy(te).multiplyScalar(K).floor(),rt=_e;if(Ct.bindFramebuffer(j.FRAMEBUFFER,Z)&&st&&Ct.drawBuffers(R,Z),Ct.viewport(B),Ct.scissor(lt),Ct.setScissorTest(rt),At){const qt=Wt.get(R.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+W,qt.__webglTexture,at)}else if(Pt){const qt=Wt.get(R.texture),Jt=W||0;j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,qt.__webglTexture,at||0,Jt)}U=-1},this.readRenderTargetPixels=function(R,W,at,st,Z,At,Pt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=Wt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pt!==void 0&&(Yt=Yt[Pt]),Yt){Ct.bindFramebuffer(j.FRAMEBUFFER,Yt);try{const qt=R.texture,Jt=qt.format,Zt=qt.type;if(!Qt.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qt.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-st&&at>=0&&at<=R.height-Z&&j.readPixels(W,at,st,Z,oe.convert(Jt),oe.convert(Zt),At)}finally{const qt=G!==null?Wt.get(G).__webglFramebuffer:null;Ct.bindFramebuffer(j.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(R,W,at,st,Z,At,Pt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=Wt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Pt!==void 0&&(Yt=Yt[Pt]),Yt){const qt=R.texture,Jt=qt.format,Zt=qt.type;if(!Qt.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qt.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=R.width-st&&at>=0&&at<=R.height-Z){Ct.bindFramebuffer(j.FRAMEBUFFER,Yt);const It=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,It),j.bufferData(j.PIXEL_PACK_BUFFER,At.byteLength,j.STREAM_READ),j.readPixels(W,at,st,Z,oe.convert(Jt),oe.convert(Zt),0);const pe=G!==null?Wt.get(G).__webglFramebuffer:null;Ct.bindFramebuffer(j.FRAMEBUFFER,pe);const Le=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await hT(j,Le,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,It),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,At),j.deleteBuffer(It),j.deleteSync(Le),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,W=null,at=0){R.isTexture!==!0&&(dl("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,R=arguments[1]);const st=Math.pow(2,-at),Z=Math.floor(R.image.width*st),At=Math.floor(R.image.height*st),Pt=W!==null?W.x:0,Yt=W!==null?W.y:0;N.setTexture2D(R,0),j.copyTexSubImage2D(j.TEXTURE_2D,at,0,0,Pt,Yt,Z,At),Ct.unbindTexture()},this.copyTextureToTexture=function(R,W,at=null,st=null,Z=0){R.isTexture!==!0&&(dl("WebGLRenderer: copyTextureToTexture function signature has changed."),st=arguments[0]||null,R=arguments[1],W=arguments[2],Z=arguments[3]||0,at=null);let At,Pt,Yt,qt,Jt,Zt,It,pe,Le;const Ge=R.isCompressedTexture?R.mipmaps[Z]:R.image;at!==null?(At=at.max.x-at.min.x,Pt=at.max.y-at.min.y,Yt=at.isBox3?at.max.z-at.min.z:1,qt=at.min.x,Jt=at.min.y,Zt=at.isBox3?at.min.z:0):(At=Ge.width,Pt=Ge.height,Yt=Ge.depth||1,qt=0,Jt=0,Zt=0),st!==null?(It=st.x,pe=st.y,Le=st.z):(It=0,pe=0,Le=0);const Cn=oe.convert(W.format),Ce=oe.convert(W.type);let kt;W.isData3DTexture?(N.setTexture3D(W,0),kt=j.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(N.setTexture2DArray(W,0),kt=j.TEXTURE_2D_ARRAY):(N.setTexture2D(W,0),kt=j.TEXTURE_2D),j.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,W.flipY),j.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),j.pixelStorei(j.UNPACK_ALIGNMENT,W.unpackAlignment);const Vn=j.getParameter(j.UNPACK_ROW_LENGTH),Ae=j.getParameter(j.UNPACK_IMAGE_HEIGHT),ln=j.getParameter(j.UNPACK_SKIP_PIXELS),Qn=j.getParameter(j.UNPACK_SKIP_ROWS),un=j.getParameter(j.UNPACK_SKIP_IMAGES);j.pixelStorei(j.UNPACK_ROW_LENGTH,Ge.width),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Ge.height),j.pixelStorei(j.UNPACK_SKIP_PIXELS,qt),j.pixelStorei(j.UNPACK_SKIP_ROWS,Jt),j.pixelStorei(j.UNPACK_SKIP_IMAGES,Zt);const fi=R.isDataArrayTexture||R.isData3DTexture,re=W.isDataArrayTexture||W.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const Jn=Wt.get(R),Ca=Wt.get(W),Ln=Wt.get(Jn.__renderTarget),wn=Wt.get(Ca.__renderTarget);Ct.bindFramebuffer(j.READ_FRAMEBUFFER,Ln.__webglFramebuffer),Ct.bindFramebuffer(j.DRAW_FRAMEBUFFER,wn.__webglFramebuffer);for(let On=0;On<Yt;On++)fi&&j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Wt.get(R).__webglTexture,Z,Zt+On),R.isDepthTexture?(re&&j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Wt.get(W).__webglTexture,Z,Le+On),j.blitFramebuffer(qt,Jt,At,Pt,It,pe,At,Pt,j.DEPTH_BUFFER_BIT,j.NEAREST)):re?j.copyTexSubImage3D(kt,Z,It,pe,Le+On,qt,Jt,At,Pt):j.copyTexSubImage2D(kt,Z,It,pe,Le+On,qt,Jt,At,Pt);Ct.bindFramebuffer(j.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else re?R.isDataTexture||R.isData3DTexture?j.texSubImage3D(kt,Z,It,pe,Le,At,Pt,Yt,Cn,Ce,Ge.data):W.isCompressedArrayTexture?j.compressedTexSubImage3D(kt,Z,It,pe,Le,At,Pt,Yt,Cn,Ge.data):j.texSubImage3D(kt,Z,It,pe,Le,At,Pt,Yt,Cn,Ce,Ge):R.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Z,It,pe,At,Pt,Cn,Ce,Ge.data):R.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Z,It,pe,Ge.width,Ge.height,Cn,Ge.data):j.texSubImage2D(j.TEXTURE_2D,Z,It,pe,At,Pt,Cn,Ce,Ge);j.pixelStorei(j.UNPACK_ROW_LENGTH,Vn),j.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Ae),j.pixelStorei(j.UNPACK_SKIP_PIXELS,ln),j.pixelStorei(j.UNPACK_SKIP_ROWS,Qn),j.pixelStorei(j.UNPACK_SKIP_IMAGES,un),Z===0&&W.generateMipmaps&&j.generateMipmap(kt),Ct.unbindTexture()},this.copyTextureToTexture3D=function(R,W,at=null,st=null,Z=0){return R.isTexture!==!0&&(dl("WebGLRenderer: copyTextureToTexture3D function signature has changed."),at=arguments[0]||null,st=arguments[1]||null,R=arguments[2],W=arguments[3],Z=arguments[4]||0),dl('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,W,at,st,Z)},this.initRenderTarget=function(R){Wt.get(R).__webglFramebuffer===void 0&&N.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?N.setTextureCube(R,0):R.isData3DTexture?N.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?N.setTexture2DArray(R,0):N.setTexture2D(R,0),Ct.unbindTexture()},this.resetState=function(){F=0,z=0,G=null,Ct.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ea}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=we._getDrawingBufferColorSpace(e),i.unpackColorSpace=we._getUnpackColorSpace()}}class TC extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class vS extends co{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Uc=new Q,Nc=new Q,Ty=new Ze,hl=new Ic,mc=new zc,Zd=new Q,by=new Q;class bC extends Sn{constructor(e=new Aa,i=new vS){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[0];for(let u=1,f=i.count;u<f;u++)Uc.fromBufferAttribute(i,u-1),Nc.fromBufferAttribute(i,u),r[u]=r[u-1],r[u]+=Uc.distanceTo(Nc);e.setAttribute("lineDistance",new Ki(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const r=this.geometry,u=this.matrixWorld,f=e.params.Line.threshold,h=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),mc.copy(r.boundingSphere),mc.applyMatrix4(u),mc.radius+=f,e.ray.intersectsSphere(mc)===!1)return;Ty.copy(u).invert(),hl.copy(e.ray).applyMatrix4(Ty);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,g=this.isLineSegments?2:1,v=r.index,x=r.attributes.position;if(v!==null){const M=Math.max(0,h.start),E=Math.min(v.count,h.start+h.count);for(let b=M,y=E-1;b<y;b+=g){const S=v.getX(b),O=v.getX(b+1),L=_c(this,e,hl,p,S,O);L&&i.push(L)}if(this.isLineLoop){const b=v.getX(E-1),y=v.getX(M),S=_c(this,e,hl,p,b,y);S&&i.push(S)}}else{const M=Math.max(0,h.start),E=Math.min(x.count,h.start+h.count);for(let b=M,y=E-1;b<y;b+=g){const S=_c(this,e,hl,p,b,b+1);S&&i.push(S)}if(this.isLineLoop){const b=_c(this,e,hl,p,E-1,M);b&&i.push(b)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const u=i[r[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=u.length;f<h;f++){const d=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function _c(o,e,i,r,u,f){const h=o.geometry.attributes.position;if(Uc.fromBufferAttribute(h,u),Nc.fromBufferAttribute(h,f),i.distanceSqToSegment(Uc,Nc,Zd,by)>r)return;Zd.applyMatrix4(o.matrixWorld);const p=e.ray.origin.distanceTo(Zd);if(!(p<e.near||p>e.far))return{distance:p,point:by.clone().applyMatrix4(o.matrixWorld),index:u,face:null,faceIndex:null,barycoord:null,object:o}}const Ay=new Q,Ry=new Q;class AC extends bC{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,r=[];for(let u=0,f=i.count;u<f;u+=2)Ay.fromBufferAttribute(i,u),Ry.fromBufferAttribute(i,u+1),r[u]=u===0?0:r[u-1],r[u+1]=r[u]+Ay.distanceTo(Ry);e.setAttribute("lineDistance",new Ki(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class RC extends Gn{constructor(e,i,r,u,f,h,d,p,g){super(e,i,r,u,f,h,d,p,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}const gc=new Q,vc=new Q,Kd=new Q,yc=new Mi;class CC extends Aa{constructor(e=null,i=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:i},e!==null){const u=Math.pow(10,4),f=Math.cos(_l*i),h=e.getIndex(),d=e.getAttribute("position"),p=h?h.count:d.count,g=[0,0,0],v=["a","b","c"],_=new Array(3),x={},M=[];for(let E=0;E<p;E+=3){h?(g[0]=h.getX(E),g[1]=h.getX(E+1),g[2]=h.getX(E+2)):(g[0]=E,g[1]=E+1,g[2]=E+2);const{a:b,b:y,c:S}=yc;if(b.fromBufferAttribute(d,g[0]),y.fromBufferAttribute(d,g[1]),S.fromBufferAttribute(d,g[2]),yc.getNormal(Kd),_[0]=`${Math.round(b.x*u)},${Math.round(b.y*u)},${Math.round(b.z*u)}`,_[1]=`${Math.round(y.x*u)},${Math.round(y.y*u)},${Math.round(y.z*u)}`,_[2]=`${Math.round(S.x*u)},${Math.round(S.y*u)},${Math.round(S.z*u)}`,!(_[0]===_[1]||_[1]===_[2]||_[2]===_[0]))for(let O=0;O<3;O++){const L=(O+1)%3,D=_[O],nt=_[L],F=yc[v[O]],z=yc[v[L]],G=`${D}_${nt}`,U=`${nt}_${D}`;U in x&&x[U]?(Kd.dot(x[U].normal)<=f&&(M.push(F.x,F.y,F.z),M.push(z.x,z.y,z.z)),x[U]=null):G in x||(x[G]={index0:g[O],index1:g[L],normal:Kd.clone()})}}for(const E in x)if(x[E]){const{index0:b,index1:y}=x[E];gc.fromBufferAttribute(d,b),vc.fromBufferAttribute(d,y),M.push(gc.x,gc.y,gc.z),M.push(vc.x,vc.y,vc.z)}this.setAttribute("position",new Ki(M,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class wC extends co{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eS,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class yS extends Sn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class DC extends yS{constructor(e,i,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const Qd=new Ze,Cy=new Q,wy=new Q;class UC{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tm,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;Cy.setFromMatrixPosition(e.matrixWorld),i.position.copy(Cy),wy.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(wy),i.updateMatrixWorld(),Qd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qd),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Qd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class NC extends UC{constructor(){super(new gl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class LC extends yS{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new NC}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Dy=new Ze;class OC{constructor(e,i,r=0,u=1/0){this.ray=new Ic(e,i),this.near=r,this.far=u,this.camera=null,this.layers=new Jp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return Dy.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dy),this}intersectObject(e,i=!0,r=[]){return Gp(e,this,r,i),r.sort(Uy),r}intersectObjects(e,i=!0,r=[]){for(let u=0,f=e.length;u<f;u++)Gp(e[u],this,r,i);return r.sort(Uy),r}}function Uy(o,e){return o.distance-e.distance}function Gp(o,e,i,r){let u=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(u=!1),u===!0&&r===!0){const f=o.children;for(let h=0,d=f.length;h<d;h++)Gp(f[h],e,i,!0)}}class Ny{constructor(e=1,i=0,r=0){return this.radius=e,this.phi=i,this.theta=r,this}set(e,i,r){return this.radius=e,this.phi=i,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,r){return this.radius=Math.sqrt(e*e+i*i+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(Hn(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class PC extends Ks{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yp);const Ly={type:"change"},nm={type:"start"},SS={type:"end"},Sc=new Ic,Oy=new os,zC=Math.cos(70*cT.DEG2RAD),fn=new Q,Zn=2*Math.PI,He={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Jd=1e-6;class IC extends PC{constructor(e,i=null){super(e,i),this.state=He.NONE,this.enabled=!0,this.target=new Q,this.cursor=new Q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$r.ROTATE,MIDDLE:$r.DOLLY,RIGHT:$r.PAN},this.touches={ONE:Qr.ROTATE,TWO:Qr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new Q,this._lastQuaternion=new Zs,this._lastTargetPosition=new Q,this._quat=new Zs().setFromUnitVectors(e.up,new Q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ny,this._sphericalDelta=new Ny,this._scale=1,this._panOffset=new Q,this._rotateStart=new ce,this._rotateEnd=new ce,this._rotateDelta=new ce,this._panStart=new ce,this._panEnd=new ce,this._panDelta=new ce,this._dollyStart=new ce,this._dollyEnd=new ce,this._dollyDelta=new ce,this._dollyDirection=new Q,this._mouse=new ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=FC.bind(this),this._onPointerDown=BC.bind(this),this._onPointerUp=HC.bind(this),this._onContextMenu=jC.bind(this),this._onMouseWheel=XC.bind(this),this._onKeyDown=kC.bind(this),this._onTouchStart=YC.bind(this),this._onTouchMove=qC.bind(this),this._onMouseDown=GC.bind(this),this._onMouseMove=VC.bind(this),this._interceptControlDown=WC.bind(this),this._interceptControlUp=ZC.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ly),this.update(),this.state=He.NONE}update(e=null){const i=this.object.position;fn.copy(i).sub(this.target),fn.applyQuaternion(this._quat),this._spherical.setFromVector3(fn),this.autoRotate&&this.state===He.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,u=this.maxAzimuthAngle;isFinite(r)&&isFinite(u)&&(r<-Math.PI?r+=Zn:r>Math.PI&&(r-=Zn),u<-Math.PI?u+=Zn:u>Math.PI&&(u-=Zn),r<=u?this._spherical.theta=Math.max(r,Math.min(u,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+u)/2?Math.max(r,this._spherical.theta):Math.min(u,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=h!=this._spherical.radius}if(fn.setFromSpherical(this._spherical),fn.applyQuaternion(this._quatInverse),i.copy(this.target).add(fn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=fn.length();h=this._clampDistance(d*this._scale);const p=d-h;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),f=!!p}else if(this.object.isOrthographicCamera){const d=new Q(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=p!==this.object.zoom;const g=new Q(this._mouse.x,this._mouse.y,0);g.unproject(this.object),this.object.position.sub(g).add(d),this.object.updateMatrixWorld(),h=fn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(Sc.origin.copy(this.object.position),Sc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Sc.direction))<zC?this.object.lookAt(this.target):(Oy.setFromNormalAndCoplanarPoint(this.object.up,this.target),Sc.intersectPlane(Oy,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>Jd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Jd||this._lastTargetPosition.distanceToSquared(this.target)>Jd?(this.dispatchEvent(Ly),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Zn/60*this.autoRotateSpeed*e:Zn/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){fn.setFromMatrixColumn(i,0),fn.multiplyScalar(-e),this._panOffset.add(fn)}_panUp(e,i){this.screenSpacePanning===!0?fn.setFromMatrixColumn(i,1):(fn.setFromMatrixColumn(i,0),fn.crossVectors(this.object.up,fn)),fn.multiplyScalar(e),this._panOffset.add(fn)}_pan(e,i){const r=this.domElement;if(this.object.isPerspectiveCamera){const u=this.object.position;fn.copy(u).sub(this.target);let f=fn.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/r.clientHeight,this.object.matrix),this._panUp(2*i*f/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),u=e-r.left,f=i-r.top,h=r.width,d=r.height;this._mouse.x=u/h*2-1,this._mouse.y=-(f/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Zn*this._rotateDelta.x/i.clientHeight),this._rotateUp(Zn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Zn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Zn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Zn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Zn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),u=.5*(e.pageY+i.y);this._rotateStart.set(r,u)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),u=.5*(e.pageY+i.y);this._panStart.set(r,u)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,u=e.pageY-i.y,f=Math.sqrt(r*r+u*u);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),u=.5*(e.pageX+r.x),f=.5*(e.pageY+r.y);this._rotateEnd.set(u,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Zn*this._rotateDelta.x/i.clientHeight),this._rotateUp(Zn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),u=.5*(e.pageY+i.y);this._panEnd.set(r,u)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),r=e.pageX-i.x,u=e.pageY-i.y,f=Math.sqrt(r*r+u*u);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new ce,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function BC(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function FC(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function HC(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(SS),this.state=He.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function GC(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case $r.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=He.DOLLY;break;case $r.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=He.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=He.ROTATE}break;case $r.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=He.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=He.PAN}break;default:this.state=He.NONE}this.state!==He.NONE&&this.dispatchEvent(nm)}function VC(o){switch(this.state){case He.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case He.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case He.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function XC(o){this.enabled===!1||this.enableZoom===!1||this.state!==He.NONE||(o.preventDefault(),this.dispatchEvent(nm),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(SS))}function kC(o){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(o)}function YC(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case Qr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=He.TOUCH_ROTATE;break;case Qr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=He.TOUCH_PAN;break;default:this.state=He.NONE}break;case 2:switch(this.touches.TWO){case Qr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=He.TOUCH_DOLLY_PAN;break;case Qr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=He.TOUCH_DOLLY_ROTATE;break;default:this.state=He.NONE}break;default:this.state=He.NONE}this.state!==He.NONE&&this.dispatchEvent(nm)}function qC(o){switch(this._trackPointer(o),this.state){case He.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case He.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case He.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case He.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=He.NONE}}function jC(o){this.enabled!==!1&&o.preventDefault()}function WC(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ZC(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Py={perspective:!1,gap:.08,layerGap:0,opacity:1,labels:"face",highlight:!1,heatmap:!1,isolate:!1,axis:"z",layer:0,view:"iso",sample:!0},qs=["x","y","z"],KC="#eef5fc";function QC(o){const e=document.createElement("canvas");e.width=256,e.height=256;const i=e.getContext("2d");i.fillStyle="#172b46",i.textAlign="center",i.textBaseline="middle",i.font="600 64px system-ui";const r=o.length>8?o.slice(0,7)+"…":o;i.fillText(r,128,128,225);const u=new RC(e);return u.colorSpace=ui,u}function JC(o,e){return o.layers.flatMap((i,r)=>o.rows.flatMap((u,f)=>o.columns.map((h,d)=>{const p=Xp(u.id,h.id,i.id);return{key:p,x:d,y:f,z:r,value:e?String(12+(d*17+f*29+r*11)%89):o.cells[p]??"",label:[xc(h,d),Mc(u,f),Kr(i,r)].join(" / ")}})))}function $C(o,e,i,r){const u=Number(o);if(!e||!o.trim()||!Number.isFinite(u))return new Me(KC);const f=r===i?.5:(u-i)/(r-i);return new Me("#53a8e7").lerp(new Me("#ef9861"),f)}function tw({cells:o,size:e,options:i,selected:r,onSelect:u,viewRequest:f,focusRequest:h}){const d=$e.useRef(null),p=$e.useRef(void 0),g=$e.useRef(-1),v=$e.useRef(0),[_,x]=$e.useState("");return $e.useEffect(()=>{const M=d.current;if(!M)return;let E;try{E=new EC({antialias:!0})}catch{x("이 환경에서는 WebGL을 시작할 수 없습니다.");return}E.setPixelRatio(Math.min(window.devicePixelRatio,2)),E.setClearColor("#f3f6fa"),M.appendChild(E.domElement);const b=new TC,y=1+i.gap,S=e.map((gt,yt)=>gt*y+(qs[yt]===i.axis?(gt-1)*i.layerGap:0)),O=Math.max(1,Math.hypot(...S)/2),L=i.perspective?new ci(38,1,.01,O*100):new gl(-O,O,O,-O,.01,O*100),D=new IC(L,E.domElement);D.enableDamping=!0,D.minDistance=.5,D.maxDistance=O*30,D.minZoom=.15,D.maxZoom=16;const nt=gt=>new Q((gt.x-(e[0]-1)/2)*(y+(i.axis==="x"?i.layerGap:0)),-(gt.y-(e[1]-1)/2)*(y+(i.axis==="y"?i.layerGap:0)),(gt.z-(e[2]-1)/2)*(y+(i.axis==="z"?i.layerGap:0))),F=i.view==="iso"?new Q(1,.8,1.2).normalize():i.view==="x"?new Q(1,0,0):i.view==="y"?new Q(0,1,.001).normalize():new Q(0,0,1),z=g.current!==f,G=v.current!==h;g.current=f,v.current=h,G&&r?(D.target.copy(nt(r)),L.position.copy(D.target).addScaledVector(F,3),L.zoom=L instanceof gl?Math.max(1,O/1.4):1):!z&&p.current?(D.target.copy(p.current.target),L.position.copy(D.target).addScaledVector(p.current.direction,p.current.distance),L.zoom=p.current.zoom):L.position.copy(F.multiplyScalar(O*3.6)),L.updateProjectionMatrix(),D.update(),b.add(new DC("#ffffff","#71839b",2.3));const U=new LC("#ffffff",2);U.position.set(6,9,4),b.add(U);const C=new fo(1,1,1),B=new CC(C),lt=new El(.9,.9),rt=[],vt=[],dt=[],k=[],it=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],K=o.filter(gt=>gt.value.trim()&&Number.isFinite(Number(gt.value))).map(gt=>Number(gt.value)),Mt=K.reduce((gt,yt)=>Math.min(gt,yt),1/0),Et=K.reduce((gt,yt)=>Math.max(gt,yt),-1/0);for(const gt of o){if(i.isolate&&gt[i.axis]!==Math.min(i.layer,e[qs.indexOf(i.axis)]-1))continue;const yt=nt(gt),Tt=gt.key===(r==null?void 0:r.key),ge=!r||qs.some($=>qs.filter(ft=>ft!==$).every(ft=>gt[ft]===r[ft])),j=i.highlight&&!ge,Ye=Tt?1:i.opacity*(j?.18:1),ie=Tt?new Me("#a3d9ff"):$C(gt.value,i.heatmap,Mt,Et),Qt=new wC({color:ie,transparent:Ye<1,opacity:Ye,depthWrite:Ye>=1,roughness:.7});rt.push(Qt);const Ct=new Ei(C,Qt);Ct.position.copy(yt),Ct.userData.key=gt.key,b.add(Ct),dt.push(Ct);const de=new vS({color:Tt?"#1285dd":"#829bb3",transparent:Ye<1,opacity:Ye});rt.push(de);const Wt=new AC(B,de);if(Wt.position.copy(yt),b.add(Wt),i.labels==="off"||!gt.value)continue;const N=QC(gt.value);vt.push(N);const A=new $p({map:N,transparent:!0,opacity:j?.18:1,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});if(rt.push(A),i.labels==="surface")for(const $ of it){const ft=new Ei(lt,A);ft.position.copy(yt).addScaledVector($,.502),ft.quaternion.setFromUnitVectors(new Q(0,0,1),$),$.y!==0&&(ft.rotation.z=$.y>0?0:Math.PI),b.add(ft)}else{const $=new Ei(lt,A);b.add($),k.push({mesh:$,center:yt,normals:it})}}function Ft(){const gt=M.clientWidth,yt=Math.max(1,M.clientHeight),Tt=Math.max(.01,gt/yt);if(E.setSize(gt,yt),L instanceof ci)L.aspect=Tt;else{const ge=O*1.15*Math.max(1,1/Tt);L.left=-ge*Tt,L.right=ge*Tt,L.top=ge,L.bottom=-ge}L.updateProjectionMatrix()}const te=new ResizeObserver(Ft);te.observe(M),Ft();const _e=new ce,w=new OC;let X={x:0,y:0};function mt(gt){X={x:gt.clientX,y:gt.clientY}}function ot(gt){if(Math.hypot(gt.clientX-X.x,gt.clientY-X.y)>5)return;const yt=E.domElement.getBoundingClientRect();_e.set((gt.clientX-yt.left)/yt.width*2-1,-(gt.clientY-yt.top)/yt.height*2+1),w.setFromCamera(_e,L);const Tt=w.intersectObjects(dt)[0];Tt&&u(Tt.object.userData.key)}E.domElement.addEventListener("pointerdown",mt),E.domElement.addEventListener("pointerup",ot);let Rt=0;function Dt(){D.update();for(const gt of k){const yt=L instanceof gl?L.position.clone().sub(D.target).normalize():L.position.clone().sub(gt.center).normalize(),Tt=.502/Math.max(Math.abs(yt.x),Math.abs(yt.y),Math.abs(yt.z));gt.mesh.position.copy(gt.center).addScaledVector(yt,Tt+.02),gt.mesh.quaternion.copy(L.quaternion)}E.render(b,L),Rt=requestAnimationFrame(Dt)}return Dt(),()=>{const gt=L.position.clone().sub(D.target);p.current={direction:gt.clone().normalize(),distance:gt.length(),target:D.target.clone(),zoom:L.zoom},cancelAnimationFrame(Rt),te.disconnect(),D.dispose(),E.domElement.removeEventListener("pointerdown",mt),E.domElement.removeEventListener("pointerup",ot),C.dispose(),B.dispose(),lt.dispose(),rt.forEach(yt=>yt.dispose()),vt.forEach(yt=>yt.dispose()),E.dispose(),E.domElement.remove()}},[o,e,i,r,u,f,h]),_t.jsx("div",{className:"lab-viewport",ref:d,children:_&&_t.jsx("p",{role:"alert",children:_})})}function ew({table:o,onChange:e}){const[i,r]=$e.useState(Py),[u,f]=$e.useState(""),[h,d]=$e.useState(0),[p,g]=$e.useState(0),v=JC(o,i.sample),_=[o.columns.length,o.rows.length,o.layers.length],x=v.find(y=>y.key===u),M=_[qs.indexOf(i.axis)];function E(y,S){r(O=>({...O,[y]:S}))}function b(y){E("view",y),d(S=>S+1)}return _t.jsxs("section",{className:"cube-lab",children:[_t.jsxs("div",{className:"lab-heading",children:[_t.jsxs("div",{children:[_t.jsx("h1",{children:"큐브 보기 실험실"}),_t.jsx("p",{children:"회전하고 개별 셀을 선택하여 표시 방법을 비교하세요."})]}),_t.jsx("button",{onClick:()=>{r(Py),f(""),d(y=>y+1)},children:"초기화"})]}),_t.jsxs("div",{className:"lab-layout",children:[_t.jsxs("div",{className:"lab-stage",children:[_t.jsxs("div",{className:"lab-toolbar",children:[_t.jsx("div",{className:"lab-button-group","aria-label":"카메라 방향",children:["iso",...qs].map(y=>_t.jsx("button",{onClick:()=>b(y),children:y==="iso"?"입체":y.toUpperCase()+" 정면"},y))}),_t.jsxs("span",{children:[_.join(" × ")," 셀"]})]}),_t.jsx(tw,{cells:v,size:_,options:i,selected:x,onSelect:f,viewRequest:h,focusRequest:p}),_t.jsxs("div",{className:"lab-selection",children:[_t.jsxs("div",{children:[_t.jsx("small",{children:"선택 셀"}),_t.jsx("strong",{children:(x==null?void 0:x.label)??"큐브를 클릭하세요"})]}),x&&_t.jsxs(_t.Fragment,{children:[_t.jsxs("div",{className:"lab-value",children:[_t.jsx("small",{children:"값"}),i.sample?_t.jsx("b",{children:x.value}):_t.jsx("input",{"aria-label":"선택 셀 값",value:x.value,onChange:y=>e(By(o,x.key,y.target.value))})]}),_t.jsx("button",{onClick:()=>g(y=>y+1),children:"선택 셀 확대"})]})]})]}),_t.jsxs("aside",{className:"lab-controls",children:[_t.jsx("h2",{children:"보기 설정"}),_t.jsxs("label",{children:["데이터",_t.jsxs("select",{value:i.sample?"sample":"actual",onChange:y=>E("sample",y.target.value==="sample"),children:[_t.jsx("option",{value:"sample",children:"비교용 샘플"}),_t.jsx("option",{value:"actual",children:"내 표 데이터"})]})]}),_t.jsxs("label",{children:["투영",_t.jsxs("select",{value:i.perspective?"perspective":"ortho",onChange:y=>E("perspective",y.target.value==="perspective"),children:[_t.jsx("option",{value:"ortho",children:"직교 투영"}),_t.jsx("option",{value:"perspective",children:"원근 투영"})]})]}),_t.jsxs("label",{children:["텍스트 표시",_t.jsxs("select",{value:i.labels,onChange:y=>E("labels",y.target.value),children:[_t.jsx("option",{value:"face",children:"카메라 방향"}),_t.jsx("option",{value:"surface",children:"큐브 6면"}),_t.jsx("option",{value:"off",children:"숨기기"})]})]}),_t.jsxs("label",{children:["셀 간격 ",_t.jsx("output",{children:i.gap.toFixed(2)}),_t.jsx("input",{type:"range",min:"0.02",max:"0.9",step:"0.02",value:i.gap,onChange:y=>E("gap",Number(y.target.value))})]}),_t.jsxs("label",{children:["층 간격 ",_t.jsx("output",{children:i.layerGap.toFixed(1)}),_t.jsx("input",{type:"range",min:"0",max:"2",step:"0.1",value:i.layerGap,onChange:y=>E("layerGap",Number(y.target.value))})]}),_t.jsxs("label",{children:["셀 투명도 ",_t.jsxs("output",{children:[Math.round(i.opacity*100),"%"]}),_t.jsx("input",{type:"range",min:"0.1",max:"1",step:"0.05",value:i.opacity,onChange:y=>E("opacity",Number(y.target.value))})]}),_t.jsxs("label",{children:["층 축",_t.jsx("select",{value:i.axis,onChange:y=>r(S=>({...S,axis:y.target.value,layer:0})),children:qs.map(y=>_t.jsx("option",{value:y,children:y.toUpperCase()},y))})]}),_t.jsxs("label",{className:"lab-check",children:[_t.jsx("input",{type:"checkbox",checked:i.isolate,onChange:y=>E("isolate",y.target.checked)}),"특정 층만 표시"]}),_t.jsxs("label",{children:["층 번호 ",_t.jsx("output",{children:Math.min(i.layer+1,M)}),_t.jsx("input",{type:"range",min:"0",max:Math.max(0,M-1),value:Math.min(i.layer,M-1),onChange:y=>E("layer",Number(y.target.value))})]}),_t.jsxs("label",{className:"lab-check",children:[_t.jsx("input",{type:"checkbox",checked:i.highlight,onChange:y=>E("highlight",y.target.checked)}),"선택 셀 및 축 강조"]}),_t.jsxs("label",{className:"lab-check",children:[_t.jsx("input",{type:"checkbox",checked:i.heatmap,onChange:y=>E("heatmap",y.target.checked)}),"데이터 색상 표시"]}),i.heatmap&&_t.jsxs("div",{className:"lab-legend",children:[_t.jsx("span",{children:"낮음"}),_t.jsx("i",{}),_t.jsx("span",{children:"높음"})]})]})]})]})}function nw(){const[o,e]=$e.useState(),[i,r]=$e.useState(!1),[u,f]=$e.useState(!0),[h,d]=$e.useState(""),p=$e.useRef(0);$e.useEffect(()=>{b0().then(v=>e(v??M0())).catch(()=>{f(!1),d("저장된 표를 불러오지 못했습니다. 지금 입력한 내용은 저장되지 않습니다."),e(M0())})},[]),$e.useEffect(()=>gE(()=>{b0().then(v=>v&&e(v)).catch(()=>d("다른 탭의 변경을 불러오지 못했습니다. 새로고침해 주세요."))}),[]),$e.useEffect(()=>{const v=_=>{p.current>0&&_.preventDefault()};return window.addEventListener("beforeunload",v),()=>window.removeEventListener("beforeunload",v)},[]);function g(v){e(v),u&&(p.current+=1,yE(v).then(()=>d("")).catch(()=>d("저장에 실패했습니다. 새로고침하면 최근 변경이 사라질 수 있습니다.")).finally(()=>p.current-=1))}return _t.jsxs(_t.Fragment,{children:[_t.jsxs("header",{className:"app-header",children:[_t.jsx("strong",{children:"Cubrix"}),_t.jsx("b",{children:"3차원 표"}),_t.jsx("span",{children:"입력하면 이 브라우저에 자동 저장됩니다"}),_t.jsxs("nav",{className:"app-view-switch","aria-label":"보기 전환",children:[_t.jsx("button",{"aria-pressed":!i,onClick:()=>r(!1),children:"표 편집"}),_t.jsx("button",{"aria-pressed":i,onClick:()=>r(!0),children:"큐브 실험"})]})]}),_t.jsxs("main",{children:[h&&_t.jsx("p",{className:"error",role:"alert",children:h}),o&&(i?_t.jsx(ew,{table:o,onChange:g}):_t.jsx(xE,{table:o,onChange:g}))]})]})}fE.createRoot(document.getElementById("root")).render(_t.jsx($e.StrictMode,{children:_t.jsx(nw,{})}));
