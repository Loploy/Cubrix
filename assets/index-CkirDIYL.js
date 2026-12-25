(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();var Dd={exports:{}},ml={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zv;function XE(){if(zv)return ml;zv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,f){var h=null;if(f!==void 0&&(h=""+f),l.key!==void 0&&(h=""+l.key),"key"in l){f={};for(var d in l)d!=="key"&&(f[d]=l[d])}else f=l;return l=f.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:f}}return ml.Fragment=e,ml.jsx=i,ml.jsxs=i,ml}var Iv;function kE(){return Iv||(Iv=1,Dd.exports=XE()),Dd.exports}var ft=kE(),Ud={exports:{}},fe={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bv;function YE(){if(Bv)return fe;Bv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),_=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),M=Symbol.iterator;function T(w){return w===null||typeof w!="object"?null:(w=M&&w[M]||w["@@iterator"],typeof w=="function"?w:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,y={};function B(w,j,yt){this.props=w,this.context=j,this.refs=y,this.updater=yt||R}B.prototype.isReactComponent={},B.prototype.setState=function(w,j){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,j,"setState")},B.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function P(){}P.prototype=B.prototype;function U(w,j,yt){this.props=w,this.context=j,this.refs=y,this.updater=yt||R}var z=U.prototype=new P;z.constructor=U,S(z,B.prototype),z.isPureReactComponent=!0;var O=Array.isArray;function L(){}var H={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function A(w,j,yt){var ht=yt.ref;return{$$typeof:o,type:w,key:j,ref:ht!==void 0?ht:null,props:yt}}function G(w,j){return A(w.type,j,w.props)}function st(w){return typeof w=="object"&&w!==null&&w.$$typeof===o}function nt(w){var j={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(yt){return j[yt]})}var it=/\/+/g;function q(w,j){return typeof w=="object"&&w!==null&&w.key!=null?nt(""+w.key):j.toString(36)}function F(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then(L,L):(w.status="pending",w.then(function(j){w.status==="pending"&&(w.status="fulfilled",w.value=j)},function(j){w.status==="pending"&&(w.status="rejected",w.reason=j)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function K(w,j,yt,ht,Dt){var zt=typeof w;(zt==="undefined"||zt==="boolean")&&(w=null);var Vt=!1;if(w===null)Vt=!0;else switch(zt){case"bigint":case"string":case"number":Vt=!0;break;case"object":switch(w.$$typeof){case o:case e:Vt=!0;break;case v:return Vt=w._init,K(Vt(w._payload),j,yt,ht,Dt)}}if(Vt)return Dt=Dt(w),Vt=ht===""?"."+q(w,0):ht,O(Dt)?(yt="",Vt!=null&&(yt=Vt.replace(it,"$&/")+"/"),K(Dt,j,yt,"",function(Ce){return Ce})):Dt!=null&&(st(Dt)&&(Dt=G(Dt,yt+(Dt.key==null||w&&w.key===Dt.key?"":(""+Dt.key).replace(it,"$&/")+"/")+Vt)),j.push(Dt)),1;Vt=0;var Ct=ht===""?".":ht+":";if(O(w))for(var Lt=0;Lt<w.length;Lt++)ht=w[Lt],zt=Ct+q(ht,Lt),Vt+=K(ht,j,yt,zt,Dt);else if(Lt=T(w),typeof Lt=="function")for(w=Lt.call(w),Lt=0;!(ht=w.next()).done;)ht=ht.value,zt=Ct+q(ht,Lt++),Vt+=K(ht,j,yt,zt,Dt);else if(zt==="object"){if(typeof w.then=="function")return K(F(w),j,yt,ht,Dt);throw j=String(w),Error("Objects are not valid as a React child (found: "+(j==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":j)+"). If you meant to render a collection of children, use an array instead.")}return Vt}function Y(w,j,yt){if(w==null)return w;var ht=[],Dt=0;return K(w,ht,"","",function(zt){return j.call(yt,zt,Dt++)}),ht}function vt(w){if(w._status===-1){var j=w._result,yt=j();yt.then(function(ht){(w._status===0||w._status===-1)&&(w._status=1,w._result=ht,yt.status===void 0&&(yt.status="fulfilled",yt.value=ht))},function(ht){(w._status===0||w._status===-1)&&(w._status=2,w._result=ht,yt.status===void 0&&(yt.status="rejected",yt.reason=ht))}),w._status===-1&&(w._status=0,w._result=yt)}if(w._status===1)return w._result.default;throw w._result}var St=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var j=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent(j))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)};function Ot(w){var j=H.T,yt={};yt.types=j!==null?j.types:null,H.T=yt;try{var ht=w(),Dt=H.S;Dt!==null&&Dt(yt,ht),typeof ht=="object"&&ht!==null&&typeof ht.then=="function"&&ht.then(L,St)}catch(zt){St(zt)}finally{j!==null&&yt.types!==null&&(j.types=yt.types),H.T=j}}function Yt(w){var j=H.T;if(j!==null){var yt=j.types;yt===null?j.types=[w]:yt.indexOf(w)===-1&&yt.push(w)}else Ot(Yt.bind(null,w))}var se={map:Y,forEach:function(w,j,yt){Y(w,function(){j.apply(this,arguments)},yt)},count:function(w){var j=0;return Y(w,function(){j++}),j},toArray:function(w){return Y(w,function(j){return j})||[]},only:function(w){if(!st(w))throw Error("React.Children.only expected to receive a single React element child.");return w}};return fe.Activity=m,fe.Children=se,fe.Component=B,fe.Fragment=i,fe.Profiler=l,fe.PureComponent=U,fe.StrictMode=s,fe.Suspense=p,fe.ViewTransition=x,fe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=H,fe.__COMPILER_RUNTIME={__proto__:null,c:function(w){return H.H.useMemoCache(w)}},fe.addTransitionType=Yt,fe.cache=function(w){return function(){return w.apply(null,arguments)}},fe.cacheSignal=function(){return null},fe.cloneElement=function(w,j,yt){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var ht=S({},w.props),Dt=w.key;if(j!=null)for(zt in j.key!==void 0&&(Dt=""+j.key),j)!D.call(j,zt)||zt==="key"||zt==="__self"||zt==="__source"||zt==="ref"&&j.ref===void 0||(ht[zt]=j[zt]);var zt=arguments.length-2;if(zt===1)ht.children=yt;else if(1<zt){for(var Vt=Array(zt),Ct=0;Ct<zt;Ct++)Vt[Ct]=arguments[Ct+2];ht.children=Vt}return A(w.type,Dt,ht)},fe.createContext=function(w){return w={$$typeof:h,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:f,_context:w},w},fe.createElement=function(w,j,yt){var ht,Dt={},zt=null;if(j!=null)for(ht in j.key!==void 0&&(zt=""+j.key),j)D.call(j,ht)&&ht!=="key"&&ht!=="__self"&&ht!=="__source"&&(Dt[ht]=j[ht]);var Vt=arguments.length-2;if(Vt===1)Dt.children=yt;else if(1<Vt){for(var Ct=Array(Vt),Lt=0;Lt<Vt;Lt++)Ct[Lt]=arguments[Lt+2];Dt.children=Ct}if(w&&w.defaultProps)for(ht in Vt=w.defaultProps,Vt)Dt[ht]===void 0&&(Dt[ht]=Vt[ht]);return A(w,zt,Dt)},fe.createRef=function(){return{current:null}},fe.forwardRef=function(w){return{$$typeof:d,render:w}},fe.isValidElement=st,fe.lazy=function(w){return{$$typeof:v,_payload:{_status:-1,_result:w},_init:vt}},fe.memo=function(w,j){return{$$typeof:_,type:w,compare:j===void 0?null:j}},fe.startTransition=Ot,fe.unstable_useCacheRefresh=function(){return H.H.useCacheRefresh()},fe.use=function(w){return H.H.use(w)},fe.useActionState=function(w,j,yt){return H.H.useActionState(w,j,yt)},fe.useCallback=function(w,j){return H.H.useCallback(w,j)},fe.useContext=function(w){return H.H.useContext(w)},fe.useDebugValue=function(){},fe.useDeferredValue=function(w,j){return H.H.useDeferredValue(w,j)},fe.useEffect=function(w,j){return H.H.useEffect(w,j)},fe.useEffectEvent=function(w){return H.H.useEffectEvent(w)},fe.useId=function(){return H.H.useId()},fe.useImperativeHandle=function(w,j,yt){return H.H.useImperativeHandle(w,j,yt)},fe.useInsertionEffect=function(w,j){return H.H.useInsertionEffect(w,j)},fe.useLayoutEffect=function(w,j){return H.H.useLayoutEffect(w,j)},fe.useMemo=function(w,j){return H.H.useMemo(w,j)},fe.useOptimistic=function(w,j){return H.H.useOptimistic(w,j)},fe.useReducer=function(w,j,yt){return H.H.useReducer(w,j,yt)},fe.useRef=function(w){return H.H.useRef(w)},fe.useState=function(w){return H.H.useState(w)},fe.useSyncExternalStore=function(w,j,yt){return H.H.useSyncExternalStore(w,j,yt)},fe.useTransition=function(){return H.H.useTransition()},fe.version="19.3.1",fe}var Fv;function hm(){return Fv||(Fv=1,Ud.exports=YE()),Ud.exports}var ze=hm(),Ld={exports:{}},gl={},Nd={exports:{}},Od={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hv;function qE(){return Hv||(Hv=1,(function(o){function e(F,K){var Y=F.length;F.push(K);t:for(;0<Y;){var vt=Y-1>>>1,St=F[vt];if(0<l(St,K))F[vt]=K,F[Y]=St,Y=vt;else break t}}function i(F){return F.length===0?null:F[0]}function s(F){if(F.length===0)return null;var K=F[0],Y=F.pop();if(Y!==K){F[0]=Y;t:for(var vt=0,St=F.length,Ot=St>>>1;vt<Ot;){var Yt=2*(vt+1)-1,se=F[Yt],w=Yt+1,j=F[w];if(0>l(se,Y))w<St&&0>l(j,se)?(F[vt]=j,F[w]=Y,vt=w):(F[vt]=se,F[Yt]=Y,vt=Yt);else if(w<St&&0>l(j,Y))F[vt]=j,F[w]=Y,vt=w;else break t}}return K}function l(F,K){var Y=F.sortIndex-K.sortIndex;return Y!==0?Y:F.id-K.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],_=[],v=1,m=null,x=3,M=!1,T=!1,R=!1,S=!1,y=typeof setTimeout=="function"?setTimeout:null,B=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function U(F){for(var K=i(_);K!==null;){if(K.callback===null)s(_);else if(K.startTime<=F)s(_),K.sortIndex=K.expirationTime,e(p,K);else break;K=i(_)}}function z(F){if(R=!1,U(F),!T)if(i(p)!==null)T=!0,O||(O=!0,st());else{var K=i(_);K!==null&&q(z,K.startTime-F)}}var O=!1,L=-1,H=5,D=-1;function A(){return S?!0:!(o.unstable_now()-D<H)}function G(){if(S=!1,O){var F=o.unstable_now();D=F;var K=!0;try{t:{T=!1,R&&(R=!1,B(L),L=-1),M=!0;var Y=x;try{e:{for(U(F),m=i(p);m!==null&&!(m.expirationTime>F&&A());){var vt=m.callback;if(typeof vt=="function"){m.callback=null,x=m.priorityLevel;var St=vt(m.expirationTime<=F);if(F=o.unstable_now(),typeof St=="function"){m.callback=St,U(F),K=!0;break e}m===i(p)&&s(p),U(F)}else s(p);m=i(p)}if(m!==null)K=!0;else{var Ot=i(_);Ot!==null&&q(z,Ot.startTime-F),K=!1}}break t}finally{m=null,x=Y,M=!1}K=void 0}}finally{K?st():O=!1}}}var st;if(typeof P=="function")st=function(){P(G)};else if(typeof MessageChannel<"u"){var nt=new MessageChannel,it=nt.port2;nt.port1.onmessage=G,st=function(){it.postMessage(null)}}else st=function(){y(G,0)};function q(F,K){L=y(function(){F(o.unstable_now())},K)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(F){F.callback=null},o.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):H=0<F?Math.floor(1e3/F):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(F){switch(x){case 1:case 2:case 3:var K=3;break;default:K=x}var Y=x;x=K;try{return F()}finally{x=Y}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(F,K){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var Y=x;x=F;try{return K()}finally{x=Y}},o.unstable_scheduleCallback=function(F,K,Y){var vt=o.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?vt+Y:vt):Y=vt,F){case 1:var St=-1;break;case 2:St=250;break;case 5:St=1073741823;break;case 4:St=1e4;break;default:St=5e3}return St=Y+St,F={id:v++,callback:K,priorityLevel:F,startTime:Y,expirationTime:St,sortIndex:-1},Y>vt?(F.sortIndex=Y,e(_,F),i(p)===null&&F===i(_)&&(R?(B(L),L=-1):R=!0,q(z,Y-vt))):(F.sortIndex=St,e(p,F),T||M||(T=!0,O||(O=!0,st()))),F},o.unstable_shouldYield=A,o.unstable_wrapCallback=function(F){var K=x;return function(){var Y=x;x=K;try{return F.apply(this,arguments)}finally{x=Y}}}})(Od)),Od}var Gv;function jE(){return Gv||(Gv=1,Nd.exports=qE()),Nd.exports}var Pd={exports:{}},Cn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vv;function WE(){if(Vv)return Cn;Vv=1;var o=hm();function e(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)m+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,m,x){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:M==null?null:M===h?h:""+M,children:v,containerInfo:m,implementation:x}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function _(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Cn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Cn.browser=function(v){return{$$typeof:f,_reason:v}},Cn.createPortal=function(v,m){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return d(v,m,null,x)},Cn.flushSync=function(v){var m=p.T,x=s.p;try{if(p.T=null,s.p=2,v)return v()}finally{p.T=m,s.p=x,s.d.f()}},Cn.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(v,m))},Cn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},Cn.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var x=m.as,M=_(x,m.crossOrigin),T=typeof m.integrity=="string"?m.integrity:void 0,R=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;x==="style"?s.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:M,integrity:T,fetchPriority:R}):x==="script"&&s.d.X(v,{crossOrigin:M,integrity:T,fetchPriority:R,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Cn.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var x=_(m.as,m.crossOrigin);s.d.M(v,{crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(v)},Cn.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var x=m.as,M=_(x,m.crossOrigin);s.d.L(v,x,{crossOrigin:M,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Cn.preloadModule=function(v,m){if(typeof v=="string")if(m){var x=_(m.as,m.crossOrigin);s.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(v)},Cn.requestFormReset=function(v){s.d.r(v)},Cn.unstable_batchedUpdates=function(v,m){return v(m)},Cn.useFormState=function(v,m,x){return p.H.useFormState(v,m,x)},Cn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Cn.version="19.3.1",Cn}var Xv;function ZE(){if(Xv)return Pd.exports;Xv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Pd.exports=WE(),Pd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kv;function KE(){if(kv)return gl;kv=1;var o=jE(),e=hm(),i=ZE();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(f(t)!==t)throw Error(s(188))}function _(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var u=a.return;if(u===null)break;var c=u.alternate;if(c===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===c.child){for(c=u.child;c;){if(c===a)return p(u),t;if(c===r)return p(u),n;c=c.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=c;else{for(var g=!1,E=u.child;E;){if(E===a){g=!0,a=u,r=c;break}if(E===r){g=!0,r=u,a=c;break}E=E.sibling}if(!g){for(E=c.child;E;){if(E===a){g=!0,a=c,r=u;break}if(E===r){g=!0,r=c,a=u;break}E=E.sibling}if(!g)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,r,u,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,u,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,r,u,c))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=x(t);return a===null||R(n,t,a.child,{foundSelf:!1}),n}function R(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&R(t,n,a.child,r))return!0;a=a.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var y=null,B=null;function P(t,n,a){return t===a?!0:t===n?(y=t,!0):!1}function U(t,n,a){return t===a?(B=t,!1):t===n?(B!==null&&(y=t),!0):!1}function z(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function O(t,n,a){for(var r=0,u=t;u;u=a(u))r++;u=0;for(var c=n;c;c=a(c))u++;for(;0<r-u;)t=a(t),r--;for(;0<u-r;)n=a(n),u--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var L=Object.assign,H=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),A=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),st=Symbol.for("react.strict_mode"),nt=Symbol.for("react.profiler"),it=Symbol.for("react.consumer"),q=Symbol.for("react.context"),F=Symbol.for("react.forward_ref"),K=Symbol.for("react.suspense"),Y=Symbol.for("react.suspense_list"),vt=Symbol.for("react.memo"),St=Symbol.for("react.lazy"),Ot=Symbol.for("react.activity"),Yt=Symbol.for("react.legacy_hidden"),se=Symbol.for("react.memo_cache_sentinel"),w=Symbol.for("react.view_transition"),j=Symbol.for("react.recoverable"),yt=Symbol.iterator;function ht(t){return t===null||typeof t!="object"?null:(t=yt&&t[yt]||t["@@iterator"],typeof t=="function"?t:null)}var Dt=Symbol.for("react.client.reference");function zt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Dt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case G:return"Fragment";case nt:return"Profiler";case st:return"StrictMode";case K:return"Suspense";case Y:return"SuspenseList";case Ot:return"Activity";case w:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case A:return"Portal";case q:return t.displayName||"Context";case it:return(t._context.displayName||"Context")+".Consumer";case F:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case vt:return n=t.displayName||null,n!==null?n:zt(t.type)||"Memo";case St:n=t._payload,t=t._init;try{return zt(t(n))}catch{}}return null}var Vt=Array.isArray,Ct=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Lt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ce={pending:!1,data:null,method:null,action:null},J=[],sn=-1;function ce(t){return{current:t}}function ne(t){0>sn||(t.current=J[sn],J[sn]=null,sn--)}function Pt(t,n){sn++,J[sn]=t.current,t.current=n}var ye=ce(null),Jt=ce(null),N=ce(null),b=ce(null);function rt(t,n){switch(Pt(N,n),Pt(Jt,t),Pt(ye,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Y0(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Y0(n),t=q0(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ne(ye),Pt(ye,t)}function xt(){ne(ye),ne(Jt),ne(N)}function Mt(t){var n=t.memoizedState;n!==null&&(Hr._currentValue=n.memoizedState,Pt(b,t)),n=ye.current;var a=q0(n,t.type);n!==a&&(Pt(Jt,t),Pt(ye,a))}function _t(t){Jt.current===t&&(ne(ye),ne(Jt)),b.current===t&&(ne(b),Hr._currentValue=Ce)}var jt,It;function Bt(t){if(jt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);jt=n&&n[1]||"",It=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+jt+t+It}var re=!1;function bt(t,n){if(!t||re)return"";re=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var mt=function(){throw Error()};if(Object.defineProperty(mt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(mt,[])}catch(Nt){var W=Nt}Reflect.construct(t,[],mt)}else{try{mt.call()}catch(Nt){W=Nt}mt=!1;try{var at=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),mt=!0,new t}finally{mt&&(at!==void 0?Object.defineProperty(t.prototype,"props",at):delete t.prototype.props)}}}else{try{throw Error()}catch(Nt){W=Nt}(mt=t())&&typeof mt.catch=="function"&&mt.catch(function(){})}}catch(Nt){if(Nt&&W&&typeof Nt.stack=="string")return[Nt.stack,W.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),g=c[0],E=c[1];if(g&&E){var I=g.split(`
`),Q=E.split(`
`);for(u=r=0;r<I.length&&!I[r].includes("DetermineComponentFrameRoot");)r++;for(;u<Q.length&&!Q[u].includes("DetermineComponentFrameRoot");)u++;if(r===I.length||u===Q.length)for(r=I.length-1,u=Q.length-1;1<=r&&0<=u&&I[r]!==Q[u];)u--;for(;1<=r&&0<=u;r--,u--)if(I[r]!==Q[u]){if(r!==1||u!==1)do if(r--,u--,0>u||I[r]!==Q[u]){var ot=`
`+I[r].replace(" at new "," at ");return t.displayName&&ot.includes("<anonymous>")&&(ot=ot.replace("<anonymous>",t.displayName)),ot}while(1<=r&&0<=u);break}}}finally{re=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Bt(a):""}function Xt(t,n){switch(t.tag){case 26:case 27:case 5:return Bt(t.type);case 16:return Bt("Lazy");case 13:return t.child!==n&&n!==null?Bt("Suspense Fallback"):Bt("Suspense");case 19:return Bt("SuspenseList");case 0:case 15:return bt(t.type,!1);case 11:return bt(t.type.render,!1);case 1:return bt(t.type,!0);case 31:return Bt("Activity");case 30:return Bt("ViewTransition");default:return""}}function dt(t){try{var n="",a=null;do n+=Xt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Tt=Object.prototype.hasOwnProperty,At=o.unstable_scheduleCallback,$t=o.unstable_cancelCallback,ie=o.unstable_shouldYield,ue=o.unstable_requestPaint,V=o.unstable_now,Ut=o.unstable_getCurrentPriorityLevel,ut=o.unstable_ImmediatePriority,gt=o.unstable_UserBlockingPriority,Et=o.unstable_NormalPriority,wt=o.unstable_LowPriority,Wt=o.unstable_IdlePriority,Le=o.log,Ke=o.unstable_setDisableYieldValue,he=null,_e=null;function Oe(t){if(typeof Le=="function"&&Ke(t),_e&&typeof _e.setStrictMode=="function")try{_e.setStrictMode(he,t)}catch{}}var Je=Math.clz32?Math.clz32:xs,La=Math.log,Pn=Math.LN2;function xs(t){return t>>>=0,t===0?32:31-(La(t)/Pn|0)|0}var Vi=256,Ss=262144,aa=4194304;function Xi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function sa(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var u=0,c=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var E=r&134217727;return E!==0?(r=E&~c,r!==0?u=Xi(r):(g&=E,g!==0?u=Xi(g):a||(a=E&~t,a!==0&&(u=Xi(a))))):(E=r&~c,E!==0?u=Xi(E):g!==0?u=Xi(g):a||(a=r&~t,a!==0&&(u=Xi(a)))),u===0?0:n!==0&&n!==u&&(n&c)===0&&(c=u&-u,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:u}function Na(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function bo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Je(a),u=1<<r;n|=t[r],a&=~u}return n}function sf(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Hl(){var t=aa;return aa<<=1,(aa&62914560)===0&&(aa=4194304),t}function Ao(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function C(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function $(t,n,a,r,u,c){var g=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var E=t.entanglements,I=t.expirationTimes,Q=t.hiddenUpdates;for(a=g&~a;0<a;){var ot=31-Je(a),mt=1<<ot;E[ot]=0,I[ot]=-1;var W=Q[ot];if(W!==null)for(Q[ot]=null,ot=0;ot<W.length;ot++){var at=W[ot];at!==null&&(at.lane&=-536870913)}a&=~mt}r!==0&&lt(t,r,0),c!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=c&~(g&~n))}function lt(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Je(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function ct(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Je(a),u=1<<r;u&n|t[r]&n&&(t[r]|=n),a&=~u}}function tt(t,n){var a=n&-n;return a=(a&42)!==0?1:Rt(a),(a&(t.suspendedLanes|n))!==0?0:a}function Rt(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Ht(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Kt(){var t=Lt.p;return t!==0?t:(t=window.event,t===void 0?32:wv(t.type))}function Qt(t,n){var a=Lt.p;try{return Lt.p=t,n()}finally{Lt.p=a}}var oe=Math.random().toString(36).slice(2),te="__reactFiber$"+oe,Gt="__reactProps$"+oe,xe="__reactContainer$"+oe,Be="__reactEvents$"+oe,qe="__reactListeners$"+oe,wn="__reactHandles$"+oe,De="__reactResources$"+oe,Zt="__reactMarker$"+oe,qn="__reactLoad$"+oe;function Re(t){delete t[te],delete t[Gt],delete t[qe],delete t[wn]}function dn(t){var n;if(n=t[te])return n;for(var a=t.parentNode;a;){if(n=a[xe]||a[te]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=uv(t);t!==null;){if(a=t[te])return a;t=uv(t)}return n}t=a,a=t.parentNode}return null}function ii(t){if(t=t[te]||t[xe]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function pn(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function _i(t){var n=t[De];return n||(n=t[De]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function de(t){t[Zt]=!0}function ai(t){t[qn]=void 0}var Oa=new Set,zn={};function Dn(t,n){In(t,n),In(t+"Capture",n)}function In(t,n){for(zn[t]=n,t=0;t<n.length;t++)Oa.add(n[t])}var Gl=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),wm={},Dm={};function lS(t){return Tt.call(Dm,t)?!0:Tt.call(wm,t)?!1:Gl.test(t)?Dm[t]=!0:(wm[t]=!0,!1)}var Ne=!1;function Um(){var t=Ne;return Ne=!1,t}function Vl(t,n,a){if(lS(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Xl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ra(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function si(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Lm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function uS(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,c=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(g){a=""+g,c.call(this,g)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(g){a=""+g},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function rf(t){if(!t._valueTracker){var n=Lm(t)?"checked":"value";t._valueTracker=uS(t,n,""+t[n])}}function Nm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=Lm(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var cS=/[\n"\\]/g;function vi(t){return t.replace(cS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function of(t,n,a,r,u,c,g,E){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),n!=null?g==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+si(n)):t.value!==""+si(n)&&(t.value=""+si(n)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),n!=null?g==="number"&&t.value==n?lf(t,si(t.value)):lf(t,si(n)):a!=null?lf(t,si(a)):r!=null&&t.removeAttribute("value"),u==null&&c!=null&&(t.defaultChecked=!!c),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+si(E):t.removeAttribute("name")}function Om(t,n,a,r,u,c,g,E){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){rf(t);return}a=a!=null?""+si(a):"",n=n!=null?""+si(n):a,E||n===t.value||(t.value=n),t.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=E?t.checked:!!r,t.defaultChecked=!!r,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),rf(t)}function lf(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function ar(t,n,a,r){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&r&&(t[a].defaultSelected=!0)}else{for(a=""+si(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,r&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function Pm(t,n,a){if(n!=null&&(n=""+si(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+si(a):""}function zm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Vt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=si(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),rf(t)}function sr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var fS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Im(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||fS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Bm(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Ne=!0);for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&(Im(t,u,r),Ne=!0)}else for(var c in n)n.hasOwnProperty(c)&&Im(t,c,n[c])}function uf(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var hS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),dS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function kl(t){return dS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function ki(){}var cf=null;function ff(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var rr=null,or=null;function Fm(t){var n=ii(t);if(n&&(t=n.stateNode)){var a=t[Gt]||null;t:switch(t=n.stateNode,n.type){case"input":if(of(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+vi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var u=r[Gt]||null;if(!u)throw Error(s(90));of(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&Nm(r)}break t;case"textarea":Pm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&ar(t,!!a.multiple,n,!1)}}}var hf=!1;function Hm(t,n,a){if(hf)return t(n,a);hf=!0;try{var r=t(n);return r}finally{if(hf=!1,(rr!==null||or!==null)&&(ku(),rr&&(n=rr,t=or,or=rr=null,Fm(n),t)))for(n=0;n<t.length;n++)Fm(t[n])}}function Ro(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Gt]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var oa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),df=!1;if(oa)try{var Co={};Object.defineProperty(Co,"passive",{get:function(){df=!0}}),window.addEventListener("test",Co,Co),window.removeEventListener("test",Co,Co)}catch{df=!1}var Pa=null,pf=null,Yl=null;function Gm(){if(Yl)return Yl;var t,n=pf,a=n.length,r,u="value"in Pa?Pa.value:Pa.textContent,c=u.length;for(t=0;t<a&&n[t]===u[t];t++);var g=a-t;for(r=1;r<=g&&n[a-r]===u[c-r];r++);return Yl=u.slice(t,1<r?1-r:void 0)}function ql(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function jl(){return!0}function Vm(){return!1}function Bn(t){function n(a,r,u,c,g){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=c,this.target=g,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(a=t[E],this[E]=a?a(c):c[E]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?jl:Vm,this.isPropagationStopped=Vm,this}return L(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=jl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=jl)},persist:function(){},isPersistent:jl}),n}var za={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Wl=Bn(za),wo=L({},za,{view:0,detail:0}),pS=Bn(wo),mf,gf,Do,Zl=L({},wo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:vf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Do&&(Do&&t.type==="mousemove"?(mf=t.screenX-Do.screenX,gf=t.screenY-Do.screenY):gf=mf=0,Do=t),mf)},movementY:function(t){return"movementY"in t?t.movementY:gf}}),Xm=Bn(Zl),mS=L({},Zl,{dataTransfer:0}),gS=Bn(mS),_S=L({},wo,{relatedTarget:0}),_f=Bn(_S),vS=L({},za,{animationName:0,elapsedTime:0,pseudoElement:0}),yS=Bn(vS),xS=L({},za,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),SS=Bn(xS),MS=L({},za,{data:0}),km=Bn(MS),ES={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},TS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},bS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function AS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=bS[t])?!!n[t]:!1}function vf(){return AS}var RS=L({},wo,{key:function(t){if(t.key){var n=ES[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=ql(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?TS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:vf,charCode:function(t){return t.type==="keypress"?ql(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?ql(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),CS=Bn(RS),wS=L({},Zl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ym=Bn(wS),DS=L({},za,{submitter:0}),US=Bn(DS),LS=L({},wo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:vf}),NS=Bn(LS),OS=L({},za,{propertyName:0,elapsedTime:0,pseudoElement:0}),PS=Bn(OS),zS=L({},Zl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),IS=Bn(zS),BS=L({},za,{newState:0,oldState:0,source:0}),FS=Bn(BS),HS=[9,13,27,32],yf=oa&&"CompositionEvent"in window,Uo=null;oa&&"documentMode"in document&&(Uo=document.documentMode);var GS=oa&&"TextEvent"in window&&!Uo,qm=oa&&(!yf||Uo&&8<Uo&&11>=Uo),jm=" ",Wm=!1;function Zm(t,n){switch(t){case"keyup":return HS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Km(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var lr=!1;function VS(t,n){switch(t){case"compositionend":return Km(n);case"keypress":return n.which!==32?null:(Wm=!0,jm);case"textInput":return t=n.data,t===jm&&Wm?null:t;default:return null}}function XS(t,n){if(lr)return t==="compositionend"||!yf&&Zm(t,n)?(t=Gm(),Yl=pf=Pa=null,lr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return qm&&n.locale!=="ko"?null:n.data;default:return null}}var kS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Qm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!kS[t.type]:n==="textarea"}function Jm(t,n,a,r){rr?or?or.push(r):or=[r]:rr=r,n=Ku(n,"onChange"),0<n.length&&(a=new Wl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Lo=null,No=null;function YS(t){F0(t,0)}function Kl(t){var n=pn(t);if(Nm(n))return t}function $m(t,n){if(t==="change")return n}var tg=!1;if(oa){var xf;if(oa){var Sf="oninput"in document;if(!Sf){var eg=document.createElement("div");eg.setAttribute("oninput","return;"),Sf=typeof eg.oninput=="function"}xf=Sf}else xf=!1;tg=xf&&(!document.documentMode||9<document.documentMode)}function ng(){Lo&&(Lo.detachEvent("onpropertychange",ig),No=Lo=null)}function ig(t){if(t.propertyName==="value"&&Kl(No)){var n=[];Jm(n,No,t,ff(t)),Hm(YS,n)}}function qS(t,n,a){t==="focusin"?(ng(),Lo=n,No=a,Lo.attachEvent("onpropertychange",ig)):t==="focusout"&&ng()}function jS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Kl(No)}function WS(t,n){if(t==="click")return Kl(n)}function ZS(t,n){if(t==="input"||t==="change")return Kl(n)}function KS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ri=typeof Object.is=="function"?Object.is:KS;function Oo(t,n){if(ri(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!Tt.call(n,u)||!ri(t[u],n[u]))return!1}return!0}function Mf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function ag(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function sg(t,n){var a=ag(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=ag(a)}}function rg(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?rg(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function og(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Mf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Mf(t.document)}return n}function Ef(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var QS=oa&&"documentMode"in document&&11>=document.documentMode,ur=null,Tf=null,Po=null,bf=!1;function lg(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;bf||ur==null||ur!==Mf(r)||(r=ur,"selectionStart"in r&&Ef(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Po&&Oo(Po,r)||(Po=r,r=Ku(Tf,"onSelect"),0<r.length&&(n=new Wl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=ur)))}function Ms(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var cr={animationend:Ms("Animation","AnimationEnd"),animationiteration:Ms("Animation","AnimationIteration"),animationstart:Ms("Animation","AnimationStart"),transitionrun:Ms("Transition","TransitionRun"),transitionstart:Ms("Transition","TransitionStart"),transitioncancel:Ms("Transition","TransitionCancel"),transitionend:Ms("Transition","TransitionEnd")},Af={},ug={};oa&&(ug=document.createElement("div").style,"AnimationEvent"in window||(delete cr.animationend.animation,delete cr.animationiteration.animation,delete cr.animationstart.animation),"TransitionEvent"in window||delete cr.transitionend.transition);function Es(t){if(Af[t])return Af[t];if(!cr[t])return t;var n=cr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in ug)return Af[t]=n[a];return t}var cg=Es("animationend"),fg=Es("animationiteration"),hg=Es("animationstart"),JS=Es("transitionrun"),$S=Es("transitionstart"),tM=Es("transitioncancel"),dg=Es("transitionend"),pg=new Map,Rf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Rf.push("scrollEnd");function wi(t,n){pg.set(t,n),Dn(n,[t])}var eM=0;function la(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ni.identifierPrefix;var a=eM++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function mg(t){if(t==null||typeof t=="string")return t;var n=null,a=Dr;if(a!==null)for(var r=0;r<a.length;r++){var u=t[a[r]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function ua(t,n){return t=mg(t),n=mg(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Ql=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},yi=[],fr=0,Cf=0;function Jl(){for(var t=fr,n=Cf=fr=0;n<t;){var a=yi[n];yi[n++]=null;var r=yi[n];yi[n++]=null;var u=yi[n];yi[n++]=null;var c=yi[n];if(yi[n++]=null,r!==null&&u!==null){var g=r.pending;g===null?u.next=u:(u.next=g.next,g.next=u),r.pending=u}c!==0&&gg(a,u,c)}}function $l(t,n,a,r){yi[fr++]=t,yi[fr++]=n,yi[fr++]=a,yi[fr++]=r,Cf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function wf(t,n,a,r){return $l(t,n,a,r),tu(t)}function Ts(t,n){return $l(t,null,null,n),tu(t)}function gg(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var u=!1,c=t.return;c!==null;)c.childLanes|=a,r=c.alternate,r!==null&&(r.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(u=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,u&&n!==null&&(u=31-Je(a),t=c.hiddenUpdates,r=t[u],r===null?t[u]=[n]:r.push(n),n.lane=a|536870912),c):null}function tu(t){if(50<il)throw il=0,Xu=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var hr={};function nM(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function jn(t,n,a,r){return new nM(t,n,a,r)}function Df(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ca(t,n){var a=t.alternate;return a===null?(a=jn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function _g(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function eu(t,n,a,r,u,c){var g=0;if(r=t,typeof r=="function")Df(r)&&(g=1);else if(typeof r=="string")g=DE(t,a,ye.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Ot:return t=jn(31,a,n,u),t.elementType=Ot,t.lanes=c,t;case G:return bs(a.children,u,c,n);case st:g=8,u|=24;break;case nt:return t=jn(12,a,n,u|2),t.elementType=nt,t.lanes=c,t;case K:return t=jn(13,a,n,u),t.elementType=K,t.lanes=c,t;case Y:return t=jn(19,a,n,u),t.elementType=Y,t.lanes=c,t;case Yt:case w:return t=u|32,t=jn(30,a,n,t),t.elementType=w,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case q:g=10;break t;case it:g=9;break t;case F:g=11;break t;case vt:g=14;break t;case St:g=16,r=null;break t}g=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=jn(g,a,n,u),n.elementType=t,n.type=r,n.lanes=c,n}function bs(t,n,a,r){return t=jn(7,t,r,n),t.lanes=a,t}function Uf(t,n,a){return t=jn(6,t,null,n),t.lanes=a,t}function vg(t){var n=jn(18,null,null,0);return n.stateNode=t,n}function Lf(t,n,a){return n=jn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var yg=new WeakMap;function xi(t,n){if(typeof t=="object"&&t!==null){var a=yg.get(t);return a!==void 0?a:(n={value:t,source:n,stack:dt(n)},yg.set(t,n),n)}return{value:t,source:n,stack:dt(n)}}var dr=[],pr=0,nu=null,zo=0,Si=[],Mi=0,Ia=null,Yi=1,qi="";function fa(t,n){dr[pr++]=zo,dr[pr++]=nu,nu=t,zo=n}function xg(t,n,a){Si[Mi++]=Yi,Si[Mi++]=qi,Si[Mi++]=Ia,Ia=t;var r=Yi;t=qi;var u=32-Je(r)-1;r&=~(1<<u),a+=1;var c=32-Je(n)+u;if(30<c){var g=u-u%5;c=(r&(1<<g)-1).toString(32),r>>=g,u-=g,Yi=1<<32-Je(n)+u|a<<u|r,qi=c+t}else Yi=1<<c|a<<u|r,qi=t}function iu(t){t.return!==null&&(fa(t,1),xg(t,1,0))}function Nf(t){for(;t===nu;)nu=dr[--pr],dr[pr]=null,zo=dr[--pr],dr[pr]=null;for(;t===Ia;)Ia=Si[--Mi],Si[Mi]=null,qi=Si[--Mi],Si[Mi]=null,Yi=Si[--Mi],Si[Mi]=null}function Sg(t,n){Si[Mi++]=Yi,Si[Mi++]=qi,Si[Mi++]=Ia,Yi=n.id,qi=n.overflow,Ia=t}var yn=null,We=null,Se=!1,Ba=null,Ei=!1,Of=Error(s(519));function Fa(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Io(xi(n,t)),Of}function Mg(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[te]=t,n[Gt]=r,a){case"dialog":Te("cancel",n),Te("close",n);break;case"iframe":case"object":case"embed":Te("load",n);break;case"video":case"audio":for(a=0;a<sl.length;a++)Te(sl[a],n);break;case"source":Te("error",n);break;case"img":case"image":case"link":Te("error",n),Te("load",n);break;case"details":Te("toggle",n);break;case"input":Te("invalid",n),Om(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Te("invalid",n);break;case"textarea":Te("invalid",n),zm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||X0(n.textContent,a)?(r.popover!=null&&(Te("beforetoggle",n),Te("toggle",n)),r.onScroll!=null&&Te("scroll",n),r.onScrollEnd!=null&&Te("scrollend",n),r.onClick!=null&&(n.onclick=ki),n=!0):n=!1,n||Fa(t,!0)}function au(t){for(yn=t.return;yn;)switch(yn.tag){case 5:case 31:case 13:Ei=!1;return;case 27:case 3:Ei=!0;return;default:yn=yn.return}}function mr(t){if(t!==yn)return!1;if(!Se)return au(t),Se=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||cd(t.type,t.memoizedProps)),a=!a),a&&We&&Fa(t),au(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));We=lv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));We=lv(t)}else n===27?(n=We,es(t.type)?(t=yd,yd=null,We=t):We=n):We=yn?bi(t.stateNode.nextSibling):null;return!0}function As(){We=yn=null,Se=!1}function Pf(){var t=Ba;return t!==null&&(Kn===null?Kn=t:Kn.push.apply(Kn,t),Ba=null),t}function Io(t){Ba===null?Ba=[t]:Ba.push(t)}var zf=ce(null),Rs=null,ha=null;function Ha(t,n,a){Pt(zf,n._currentValue),n._currentValue=a}function da(t){t._currentValue=zf.current,ne(zf)}function su(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function If(t,n,a,r){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var c=u.dependencies;if(c!==null){var g=u.child;c=c.firstContext;t:for(;c!==null;){var E=c;c=u;for(var I=0;I<n.length;I++)if(E.context===n[I]){c.lanes|=a,E=c.alternate,E!==null&&(E.lanes|=a),su(c.return,a,t),r||(g=null);break t}c=E.next}}else if(u.tag===18){if(g=u.return,g===null)throw Error(s(341));g.lanes|=a,c=g.alternate,c!==null&&(c.lanes|=a),su(g,a,t),g=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,g=u.alternate,g!==null&&(g.lanes|=a),su(u.return,a,t),g=u.child,g=g!==null?g.sibling:null):g=u.child;if(g!==null)g.return=u;else for(g=u;g!==null;){if(g===t){g=null;break}if(u=g.sibling,u!==null){u.return=g.return,g=u;break}g=g.return}u=g}}function Cs(t,n,a,r){t=null;for(var u=n,c=!1;u!==null;){if(!c){if((u.flags&524288)!==0)c=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var g=u.alternate;if(g===null)throw Error(s(387));if(g=g.memoizedProps,g!==null){var E=u.type;ri(u.pendingProps.value,g.value)||(t!==null?t.push(E):t=[E])}}else if(u===b.current){if(g=u.alternate,g===null)throw Error(s(387));g.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Hr):t=[Hr])}u=u.return}return t!==null&&If(n,t,a,r),n.flags|=262144,t!==null}function ru(t){for(t=t.firstContext;t!==null;){if(!ri(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function ws(t){Rs=t,ha=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function En(t){return Eg(Rs,t)}function ou(t,n){return Rs===null&&ws(t),Eg(t,n)}function Eg(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ha===null){if(t===null)throw Error(s(308));ha=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ha=ha.next=n;return a}var iM=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},aM=o.unstable_scheduleCallback,sM=o.unstable_NormalPriority,on={$$typeof:q,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Bf(){return{controller:new iM,data:new Map,refCount:0}}function Bo(t){t.refCount--,t.refCount===0&&aM(sM,function(){t.controller.abort()})}function Tg(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Fo=null;function rM(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Ho=null,Ff=0,Ds=0,gr=null;function oM(t,n){if(Ho===null){var a=Ho=[];Ff=0,Ds=ed(),gr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Ff++,n.then(bg,bg),n}function bg(){if(--Ff===0&&(Fo=null,Ho!==null)){gr!==null&&(gr.status="fulfilled");var t=Ho;Ho=null,Ds=0,gr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function lM(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var Ag=Ct.S;Ct.S=function(t,n){if(v0=V(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&oM(t,n),Fo!==null)for(var a=Or;a!==null;)Tg(a,Fo),a=a.next;if(a=t.types,a!==null){for(var r=Or;r!==null;)Tg(r,a),r=r.next;if(Ds!==0){r=Fo,r===null&&(r=Fo=[]);for(var u=0;u<a.length;u++){var c=a[u];r.indexOf(c)===-1&&r.push(c)}}}Ag!==null&&Ag(t,n)};var Us=ce(null);function Hf(){var t=Us.current;return t!==null?t:je.pooledCache}function lu(t,n){n===null?Pt(Us,Us.current):Pt(Us,n.pool)}function Rg(){var t=Hf();return t===null?null:{parent:on._currentValue,pool:t}}var _r=Error(s(460)),Gf=Error(s(474)),uu=Error(s(542)),cu={then:function(){}};function Cg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function wg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(ki,ki),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Ug(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(ki,ki);else{if(t=je,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Ug(t),t}throw Ns=n,_r}}function Ls(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ns=a,_r):a}}var Ns=null;function Dg(){if(Ns===null)throw Error(s(459));var t=Ns;return Ns=null,t}function Ug(t){if(t===_r||t===uu)throw Error(s(483))}var vr=null,Go=0;function fu(t){var n=Go;return Go+=1,vr===null&&(vr=[]),wg(vr,t,n)}function Ga(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function hu(t,n){throw n.$$typeof===H?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Lg(t){function n(Z,X){if(t){var et=Z.deletions;et===null?(Z.deletions=[X],Z.flags|=16):et.push(X)}}function a(Z,X){if(!t)return null;for(;X!==null;)n(Z,X),X=X.sibling;return null}function r(Z){for(var X=new Map;Z!==null;)Z.key===null?X.set(Z.index,Z):X.set(Z.key,Z),Z=Z.sibling;return X}function u(Z,X){return Z=ca(Z,X),Z.index=0,Z.sibling=null,Z}function c(Z,X,et){return Z.index=et,t?(et=Z.alternate,et!==null?(et=et.index,et<X?(Z.flags|=2,X):et):(Z.flags|=134217730,X)):(Z.flags|=1048576,X)}function g(Z){return t&&Z.alternate===null&&(Z.flags|=134217730),Z}function E(Z,X,et,pt){return X===null||X.tag!==6?(X=Uf(et,Z.mode,pt),X.return=Z,X):(X=u(X,et),X.return=Z,X)}function I(Z,X,et,pt){var kt=et.type;return kt===G?(Z=ot(Z,X,et.props.children,pt,et.key),Ga(Z,et),Z):X!==null&&(X.elementType===kt||typeof kt=="object"&&kt!==null&&kt.$$typeof===St&&Ls(kt)===X.type)?(X=u(X,et.props),Ga(X,et),X.return=Z,X):(X=eu(et.type,et.key,et.props,null,Z.mode,pt),Ga(X,et),X.return=Z,X)}function Q(Z,X,et,pt){return X===null||X.tag!==4||X.stateNode.containerInfo!==et.containerInfo||X.stateNode.implementation!==et.implementation?(X=Lf(et,Z.mode,pt),X.return=Z,X):(X=u(X,et.children||[]),X.return=Z,X)}function ot(Z,X,et,pt,kt){return X===null||X.tag!==7?(X=bs(et,Z.mode,pt,kt),X.return=Z,X):(X=u(X,et),X.return=Z,X)}function mt(Z,X,et){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=Uf(""+X,Z.mode,et),X.return=Z,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case D:return et=eu(X.type,X.key,X.props,null,Z.mode,et),Ga(et,X),et.return=Z,et;case A:return X=Lf(X,Z.mode,et),X.return=Z,X;case St:return X=Ls(X),mt(Z,X,et)}if(Vt(X)||ht(X))return X=bs(X,Z.mode,et,null),X.return=Z,X;if(typeof X.then=="function")return mt(Z,fu(X),et);if(X.$$typeof===q)return mt(Z,ou(Z,X),et);hu(Z,X)}return null}function W(Z,X,et,pt){var kt=X!==null?X.key:null;if(typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint")return kt!==null?null:E(Z,X,""+et,pt);if(typeof et=="object"&&et!==null){switch(et.$$typeof){case D:return et.key===kt?I(Z,X,et,pt):null;case A:return et.key===kt?Q(Z,X,et,pt):null;case St:return et=Ls(et),W(Z,X,et,pt)}if(Vt(et)||ht(et))return kt!==null?null:ot(Z,X,et,pt,null);if(typeof et.then=="function")return W(Z,X,fu(et),pt);if(et.$$typeof===q)return W(Z,X,ou(Z,et),pt);hu(Z,et)}return null}function at(Z,X,et,pt,kt){if(typeof pt=="string"&&pt!==""||typeof pt=="number"||typeof pt=="bigint")return Z=Z.get(et)||null,E(X,Z,""+pt,kt);if(typeof pt=="object"&&pt!==null){switch(pt.$$typeof){case D:return Z=Z.get(pt.key===null?et:pt.key)||null,I(X,Z,pt,kt);case A:return Z=Z.get(pt.key===null?et:pt.key)||null,Q(X,Z,pt,kt);case St:return pt=Ls(pt),at(Z,X,et,pt,kt)}if(Vt(pt)||ht(pt))return Z=Z.get(et)||null,ot(X,Z,pt,kt,null);if(typeof pt.then=="function")return at(Z,X,et,fu(pt),kt);if(pt.$$typeof===q)return at(Z,X,et,ou(X,pt),kt);hu(X,pt)}return null}function Nt(Z,X,et,pt){for(var kt=null,Ae=null,ee=X,le=X=0,cn=null;ee!==null&&le<et.length;le++){ee.index>le?(cn=ee,ee=null):cn=ee.sibling;var we=W(Z,ee,et[le],pt);if(we===null){ee===null&&(ee=cn);break}t&&ee&&we.alternate===null&&n(Z,ee),X=c(we,X,le),Ae===null?kt=we:Ae.sibling=we,Ae=we,ee=cn}if(le===et.length)return a(Z,ee),Se&&fa(Z,le),kt;if(ee===null){for(;le<et.length;le++)ee=mt(Z,et[le],pt),ee!==null&&(X=c(ee,X,le),Ae===null?kt=ee:Ae.sibling=ee,Ae=ee);return Se&&fa(Z,le),kt}for(ee=r(ee);le<et.length;le++)cn=at(ee,Z,le,et[le],pt),cn!==null&&(t&&(we=cn.alternate,we!==null&&ee.delete(we.key===null?le:we.key)),X=c(cn,X,le),Ae===null?kt=cn:Ae.sibling=cn,Ae=cn);return t&&ee.forEach(function(rs){return n(Z,rs)}),Se&&fa(Z,le),kt}function qt(Z,X,et,pt){if(et==null)throw Error(s(151));for(var kt=null,Ae=null,ee=X,le=X=0,cn=null,we=et.next();ee!==null&&!we.done;le++,we=et.next()){ee.index>le?(cn=ee,ee=null):cn=ee.sibling;var rs=W(Z,ee,we.value,pt);if(rs===null){ee===null&&(ee=cn);break}t&&ee&&rs.alternate===null&&n(Z,ee),X=c(rs,X,le),Ae===null?kt=rs:Ae.sibling=rs,Ae=rs,ee=cn}if(we.done)return a(Z,ee),Se&&fa(Z,le),kt;if(ee===null){for(;!we.done;le++,we=et.next())we=mt(Z,we.value,pt),we!==null&&(X=c(we,X,le),Ae===null?kt=we:Ae.sibling=we,Ae=we);return Se&&fa(Z,le),kt}for(ee=r(ee);!we.done;le++,we=et.next())we=at(ee,Z,le,we.value,pt),we!==null&&(t&&(cn=we.alternate,cn!==null&&ee.delete(cn.key===null?le:cn.key)),X=c(we,X,le),Ae===null?kt=we:Ae.sibling=we,Ae=we);return t&&ee.forEach(function(VE){return n(Z,VE)}),Se&&fa(Z,le),kt}function me(Z,X,et,pt){if(typeof et=="object"&&et!==null&&et.type===G&&et.key===null&&et.props.ref===void 0&&(et=et.props.children),typeof et=="object"&&et!==null){switch(et.$$typeof){case D:t:{for(var kt=et.key;X!==null;){if(X.key===kt){if(kt=et.type,kt===G){if(X.tag===7){a(Z,X.sibling),pt=u(X,et.props.children),Ga(pt,et),pt.return=Z,Z=pt;break t}}else if(X.elementType===kt||typeof kt=="object"&&kt!==null&&kt.$$typeof===St&&Ls(kt)===X.type){a(Z,X.sibling),pt=u(X,et.props),Ga(pt,et),pt.return=Z,Z=pt;break t}a(Z,X);break}else n(Z,X);X=X.sibling}et.type===G?(pt=bs(et.props.children,Z.mode,pt,et.key),Ga(pt,et),pt.return=Z,Z=pt):(pt=eu(et.type,et.key,et.props,null,Z.mode,pt),Ga(pt,et),pt.return=Z,Z=pt)}return g(Z);case A:t:{for(kt=et.key;X!==null;){if(X.key===kt)if(X.tag===4&&X.stateNode.containerInfo===et.containerInfo&&X.stateNode.implementation===et.implementation){a(Z,X.sibling),pt=u(X,et.children||[]),pt.return=Z,Z=pt;break t}else{a(Z,X);break}else n(Z,X);X=X.sibling}pt=Lf(et,Z.mode,pt),pt.return=Z,Z=pt}return g(Z);case St:return et=Ls(et),me(Z,X,et,pt)}if(Vt(et))return Nt(Z,X,et,pt);if(ht(et)){if(kt=ht(et),typeof kt!="function")throw Error(s(150));return et=kt.call(et),qt(Z,X,et,pt)}if(typeof et.then=="function")return me(Z,X,fu(et),pt);if(et.$$typeof===q)return me(Z,X,ou(Z,et),pt);hu(Z,et)}return typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint"?(et=""+et,X!==null&&X.tag===6?(a(Z,X.sibling),pt=u(X,et),pt.return=Z,Z=pt):(a(Z,X),pt=Uf(et,Z.mode,pt),pt.return=Z,Z=pt),g(Z)):a(Z,X)}return function(Z,X,et,pt){try{Go=0;var kt=me(Z,X,et,pt);return vr=null,kt}catch(ee){if(ee===_r||ee===uu)throw ee;var Ae=jn(29,ee,null,Z.mode);return Ae.lanes=pt,Ae.return=Z,Ae}finally{}}}var Os=Lg(!0),Ng=Lg(!1),Va=!1;function Vf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Xf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Xa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function ka(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Pe&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=tu(t),gg(t,null,a),n}return $l(t,r,n,a),tu(t)}function Vo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,ct(t,a)}}function kf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var g={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?u=c=g:c=c.next=g,a=a.next}while(a!==null);c===null?u=c=n:c=c.next=n}else u=c=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Yf=!1;function Xo(){if(Yf){var t=gr;if(t!==null)throw t}}function ko(t,n,a,r){Yf=!1;var u=t.updateQueue;Va=!1;var c=u.firstBaseUpdate,g=u.lastBaseUpdate,E=u.shared.pending;if(E!==null){u.shared.pending=null;var I=E,Q=I.next;I.next=null,g===null?c=Q:g.next=Q,g=I;var ot=t.alternate;ot!==null&&(ot=ot.updateQueue,E=ot.lastBaseUpdate,E!==g&&(E===null?ot.firstBaseUpdate=Q:E.next=Q,ot.lastBaseUpdate=I))}if(c!==null){var mt=u.baseState;g=0,ot=Q=I=null,E=c;do{var W=E.lane&-536870913,at=W!==E.lane;if(at?(be&W)===W:(r&W)===W){W!==0&&W===Ds&&(Yf=!0),ot!==null&&(ot=ot.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Nt=t,qt=E;W=n;var me=a;switch(qt.tag){case 1:if(Nt=qt.payload,typeof Nt=="function"){mt=Nt.call(me,mt,W);break t}mt=Nt;break t;case 3:Nt.flags=Nt.flags&-65537|128;case 0:if(Nt=qt.payload,W=typeof Nt=="function"?Nt.call(me,mt,W):Nt,W==null)break t;mt=L({},mt,W);break t;case 2:Va=!0}}W=E.callback,W!==null&&(t.flags|=64,at&&(t.flags|=8192),at=u.callbacks,at===null?u.callbacks=[W]:at.push(W))}else at={lane:W,tag:E.tag,payload:E.payload,callback:E.callback,next:null},ot===null?(Q=ot=at,I=mt):ot=ot.next=at,g|=W;if(E=E.next,E===null){if(E=u.shared.pending,E===null)break;at=E,E=at.next,at.next=null,u.lastBaseUpdate=at,u.shared.pending=null}}while(!0);ot===null&&(I=mt),u.baseState=I,u.firstBaseUpdate=Q,u.lastBaseUpdate=ot,c===null&&(u.shared.lanes=0),Qa|=g,t.lanes=g,t.memoizedState=mt}}function Og(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function Pg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Og(a[t],n)}var Ya=ce(null),du=ce(0);function zg(t,n){t=va,Pt(du,t),Pt(Ya,n),va=t|n.baseLanes}function qf(){Pt(du,va),Pt(Ya,Ya.current)}function jf(){va=du.current,ne(Ya),ne(du)}var Tn=ce(null),Un=null;function qa(t){var n=t.alternate;Pt(bn,bn.current&1),Pt(Tn,t),Un===null&&(n===null||Ya.current!==null||n.memoizedState!==null)&&(Un=t)}function Wf(t){Pt(bn,bn.current),Pt(Tn,t),Un===null&&(Un=t)}function Ig(t){t.tag===22?(Pt(bn,bn.current),Pt(Tn,t),Un===null&&(Un=t)):ja()}function ja(){Pt(bn,bn.current),Pt(Tn,Tn.current)}function oi(t){ne(Tn),Un===t&&(Un=null),ne(bn)}var bn=ce(0);function Yo(t,n){Pt(Tn,Tn.current),Pt(bn,n)}function Zf(t){ne(bn),ne(Tn),Un===t&&(Un=null)}function pu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||_d(a)||vd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var pa=0,pe=null,Xe=null,ln=null,mu=!1,yr=!1,Ps=!1,gu=0,qo=0,xr=null,uM=0;function en(){throw Error(s(321))}function Kf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ri(t[a],n[a]))return!1;return!0}function Qf(t,n,a,r,u,c){return pa=c,pe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Ct.H=t===null||t.memoizedState===null?x_:S_,Ps=!1,c=a(r,u),Ps=!1,yr&&(c=Fg(n,a,r,u)),Bg(t),c}function Bg(t){Ct.H=Eu;var n=Xe!==null&&Xe.next!==null;if(pa=0,ln=Xe=pe=null,mu=!1,qo=0,xr=null,n)throw Error(s(300));t===null||un||(t=t.dependencies,t!==null&&ru(t)&&(un=!0))}function Fg(t,n,a,r){pe=t;var u=0;do{if(yr&&(xr=null),qo=0,yr=!1,25<=u)throw Error(s(301));if(u+=1,ln=Xe=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Ct.H=_M,c=n(a,r)}while(yr);return c}function cM(){var t=Ct.H,n=t.useState()[0];return n=typeof n.then=="function"?jo(n):n,t=t.useState()[0],(Xe!==null?Xe.memoizedState:null)!==t&&(pe.flags|=1024),n}function Jf(){var t=gu!==0;return gu=0,t}function $f(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function th(t){if(mu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}mu=!1}pa=0,ln=Xe=pe=null,yr=!1,qo=gu=0,xr=null}function Fn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ln===null?pe.memoizedState=ln=t:ln=ln.next=t,ln}function rn(){if(Xe===null){var t=pe.alternate;t=t!==null?t.memoizedState:null}else t=Xe.next;var n=ln===null?pe.memoizedState:ln.next;if(n!==null)ln=n,Xe=t;else{if(t===null)throw pe.alternate===null?Error(s(467)):Error(s(310));Xe=t,t={memoizedState:Xe.memoizedState,baseState:Xe.baseState,baseQueue:Xe.baseQueue,queue:Xe.queue,next:null},ln===null?pe.memoizedState=ln=t:ln=ln.next=t}return ln}function _u(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function jo(t){var n=qo;return qo+=1,xr===null&&(xr=[]),t=wg(xr,t,n),n=pe,(ln===null?n.memoizedState:ln.next)===null&&(n=n.alternate,Ct.H=n===null||n.memoizedState===null?x_:S_),t}function vu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return jo(t);if(t.$$typeof===j)return;if(t.$$typeof===q)return En(t)}throw Error(s(438,String(t)))}function eh(t){var n=null,a=pe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=pe.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=_u(),pe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=se;return n.index++,a}function ma(t,n){return typeof n=="function"?n(t):n}function yu(t){var n=rn();return nh(n,Xe,t)}function nh(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=t.baseQueue,c=r.pending;if(c!==null){if(u!==null){var g=u.next;u.next=c.next,c.next=g}n.baseQueue=u=c,r.pending=null}if(c=t.baseState,u===null)t.memoizedState=c;else{n=u.next;var E=g=null,I=null,Q=n,ot=!1;do{var mt=Q.lane&-536870913;if(mt!==Q.lane?(be&mt)===mt:(pa&mt)===mt){var W=Q.revertLane;if(W===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),mt===Ds&&(ot=!0);else if((pa&W)===W){Q=Q.next,W===Ds&&(ot=!0);continue}else mt={lane:0,revertLane:Q.revertLane,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},I===null?(E=I=mt,g=c):I=I.next=mt,pe.lanes|=W,Qa|=W;mt=Q.action,Ps&&a(c,mt),c=Q.hasEagerState?Q.eagerState:a(c,mt)}else W={lane:mt,revertLane:Q.revertLane,gesture:Q.gesture,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},I===null?(E=I=W,g=c):I=I.next=W,pe.lanes|=mt,Qa|=mt;Q=Q.next}while(Q!==null&&Q!==n);if(I===null?g=c:I.next=E,!ri(c,t.memoizedState)&&(un=!0,ot&&(a=gr,a!==null)))throw a;t.memoizedState=c,t.baseState=g,t.baseQueue=I,r.lastRenderedState=c}return u===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function ih(t){var n=rn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,u=a.pending,c=n.memoizedState;if(u!==null){a.pending=null;var g=u=u.next;do c=t(c,g.action),g=g.next;while(g!==u);ri(c,n.memoizedState)||(un=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,r]}function Hg(t,n,a){var r=pe,u=rn(),c=Se;if(c){if(a===void 0)throw Error(s(407));a=a()}else a=n();var g=!ri((Xe||u).memoizedState,a);if(g&&(u.memoizedState=a,un=!0),u=u.queue,rh(Xg.bind(null,r,u,t),[t]),t=u.getSnapshot!==n||g||ln!==null&&(ln.memoizedState.tag&1)!==0,Sr(t?9:8,{destroy:void 0},Vg.bind(null,r,u,a,n),null),t){if(r.flags|=2048,je===null)throw Error(s(349));c||(pa&127)!==0||Gg(r,n,a)}return a}function Gg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=pe.updateQueue,n===null?(n=_u(),pe.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Vg(t,n,a,r){n.value=a,n.getSnapshot=r,kg(n)&&Yg(t)}function Xg(t,n,a){return a(function(){kg(n)&&Yg(t)})}function kg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ri(t,a)}catch{return!0}}function Yg(t){var n=Ts(t,2);n!==null&&Qn(n,t,2)}function ah(t){var n=Fn();if(typeof t=="function"){var a=t;if(t=a(),Ps){Oe(!0);try{a()}finally{Oe(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ma,lastRenderedState:t},n}function qg(t,n,a,r){return t.baseState=a,nh(t,Xe,typeof r=="function"?r:ma)}function fM(t,n,a,r,u){if(Mu(t))throw Error(s(485));if(t=n.action,t!==null){var c={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){c.listeners.push(g)}};Ct.T!==null?a(!0):c.isTransition=!1,r(c),a=n.pending,a===null?(c.next=n.pending=c,jg(n,c)):(c.next=a.next,n.pending=a.next=c)}}function jg(t,n){var a=n.action,r=n.payload,u=t.state;if(n.isTransition){var c=Ct.T,g={};g.types=c!==null?c.types:null,Ct.T=g;try{var E=a(u,r),I=Ct.S;I!==null&&I(g,E),Wg(t,n,E)}catch(Q){sh(t,n,Q)}finally{c!==null&&g.types!==null&&(c.types=g.types),Ct.T=c}}else try{c=a(u,r),Wg(t,n,c)}catch(Q){sh(t,n,Q)}}function Wg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){Zg(t,n,r)},function(r){return sh(t,n,r)}):Zg(t,n,a)}function Zg(t,n,a){n.status="fulfilled",n.value=a,Kg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,jg(t,a)))}function sh(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,Kg(n),n=n.next;while(n!==r)}t.action=null}function Kg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Qg(t,n){return n}function Jg(t,n){if(Se){var a=je.formState;if(a!==null){t:{var r=pe;if(Se){if(We){e:{for(var u=We,c=Ei;u.nodeType!==8;){if(!c){u=null;break e}if(u=bi(u.nextSibling),u===null){u=null;break e}}c=u.data,u=c==="F!"||c==="F"?u:null}if(u){We=bi(u.nextSibling),r=u.data==="F!";break t}}Fa(r)}r=!1}r&&(n=a[0])}}return a=Fn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qg,lastRenderedState:n},a.queue=r,a=__.bind(null,pe,r),r.dispatch=a,r=ah(!1),c=fh.bind(null,pe,!1,r.queue),r=Fn(),u={state:n,dispatch:null,action:t,pending:null},r.queue=u,a=fM.bind(null,pe,u,c,a),u.dispatch=a,r.memoizedState=t,[n,a,!1]}function $g(t){var n=rn();return t_(n,Xe,t)}function t_(t,n,a){if(n=nh(t,n,Qg)[0],t=yu(ma)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=jo(n)}catch(g){throw g===_r?uu:g}else r=n;n=rn();var u=n.queue,c=u.dispatch;return a!==n.memoizedState&&(pe.flags|=2048,Sr(9,{destroy:void 0},hM.bind(null,u,a),null)),[r,c,t]}function hM(t,n){t.action=n}function e_(t){var n=rn(),a=Xe;if(a!==null)return t_(n,a,t);rn(),n=n.memoizedState,a=rn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function Sr(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=pe.updateQueue,n===null&&(n=_u(),pe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function n_(){return rn().memoizedState}function xu(t,n,a,r){var u=Fn();pe.flags|=t,u.memoizedState=Sr(1|n,{destroy:void 0},a,r===void 0?null:r)}function Su(t,n,a,r){var u=rn();r=r===void 0?null:r;var c=u.memoizedState.inst;Xe!==null&&r!==null&&Kf(r,Xe.memoizedState.deps)?u.memoizedState=Sr(n,c,a,r):(pe.flags|=t,u.memoizedState=Sr(1|n,c,a,r))}function i_(t,n){xu(8390656,8,t,n)}function rh(t,n){Su(2048,8,t,n)}function dM(t){pe.flags|=4;var n=pe.updateQueue;if(n===null)n=_u(),pe.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function a_(t){var n=rn().memoizedState;return dM({ref:n,nextImpl:t}),function(){if((Pe&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function s_(t,n){return Su(4,2,t,n)}function r_(t,n){return Su(4,4,t,n)}function o_(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function l_(t,n,a){a=a!=null?a.concat([t]):null,Su(4,4,o_.bind(null,n,t),a)}function oh(){}function u_(t,n){var a=rn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Kf(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function c_(t,n){var a=rn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Kf(n,r[1]))return r[0];if(r=t(),Ps){Oe(!0);try{t()}finally{Oe(!1)}}return a.memoizedState=[r,n],r}function lh(t,n,a){return a===void 0||(pa&1073741824)!==0&&(be&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=x0(),pe.lanes|=t,Qa|=t,a)}function f_(t,n,a,r){return ri(a,n)?a:Ya.current!==null?(t=lh(t,a,r),ri(t,n)||(un=!0),t):(pa&106)===0||(pa&1073741824)!==0&&(be&261930)===0?(un=!0,t.memoizedState=a):(t=x0(),pe.lanes|=t,Qa|=t,n)}function h_(t,n,a,r,u){var c=Lt.p;Lt.p=c!==0&&8>c?c:8;var g=Ct.T,E={};E.types=g!==null?g.types:null,Ct.T=E,fh(t,!1,n,a);try{var I=u(),Q=Ct.S;if(Q!==null&&Q(E,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var ot=lM(I,r);Wo(t,n,ot,fi(t))}else Wo(t,n,r,fi(t))}catch(mt){Wo(t,n,{then:function(){},status:"rejected",reason:mt},fi())}finally{Lt.p=c,g!==null&&E.types!==null&&(g.types=E.types),Ct.T=g}}function pM(){}function uh(t,n,a,r){if(t.tag!==5)throw Error(s(476));var u=d_(t).queue;h_(t,u,n,Ce,a===null?pM:function(){return p_(t),a(r)})}function d_(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:Ce,baseState:Ce,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ma,lastRenderedState:Ce},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ma,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function p_(t){var n=d_(t);n.next===null&&(n=t.alternate.memoizedState),Wo(t,n.next.queue,{},fi())}function ch(){return En(Hr)}function m_(){return rn().memoizedState}function g_(){return rn().memoizedState}function mM(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=fi();t=Xa(a);var r=ka(n,t,a);r!==null&&(Qn(r,n,a),Vo(r,n,a)),n={cache:Bf()},t.payload=n;return}n=n.return}}function gM(t,n,a){var r=fi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Mu(t)?v_(n,a):(a=wf(t,n,a,r),a!==null&&(Qn(a,t,r),y_(a,n,r)))}function __(t,n,a){var r=fi();Wo(t,n,a,r)}function Wo(t,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Mu(t))v_(n,u);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var g=n.lastRenderedState,E=c(g,a);if(u.hasEagerState=!0,u.eagerState=E,ri(E,g))return $l(t,n,u,0),je===null&&Jl(),!1}catch{}finally{}if(a=wf(t,n,u,r),a!==null)return Qn(a,t,r),y_(a,n,r),!0}return!1}function fh(t,n,a,r){if(r={lane:2,revertLane:ed(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Mu(t)){if(n)throw Error(s(479))}else n=wf(t,a,r,2),n!==null&&Qn(n,t,2)}function Mu(t){var n=t.alternate;return t===pe||n!==null&&n===pe}function v_(t,n){yr=mu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function y_(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,ct(t,a)}}var Eu={readContext:En,use:vu,useCallback:en,useContext:en,useEffect:en,useImperativeHandle:en,useLayoutEffect:en,useInsertionEffect:en,useMemo:en,useReducer:en,useRef:en,useState:en,useDebugValue:en,useDeferredValue:en,useTransition:en,useSyncExternalStore:en,useId:en,useHostTransitionStatus:en,useFormState:en,useActionState:en,useOptimistic:en,useMemoCache:en,useCacheRefresh:en,useEffectEvent:en},x_={readContext:En,use:vu,useCallback:function(t,n){return Fn().memoizedState=[t,n===void 0?null:n],t},useContext:En,useEffect:i_,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,xu(4194308,4,o_.bind(null,n,t),a)},useLayoutEffect:function(t,n){return xu(4194308,4,t,n)},useInsertionEffect:function(t,n){xu(4,2,t,n)},useMemo:function(t,n){var a=Fn();n=n===void 0?null:n;var r=t();if(Ps){Oe(!0);try{t()}finally{Oe(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Fn();if(a!==void 0){var u=a(n);if(Ps){Oe(!0);try{a(n)}finally{Oe(!1)}}}else u=n;return r.memoizedState=r.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},r.queue=t,t=t.dispatch=gM.bind(null,pe,t),[r.memoizedState,t]},useRef:function(t){var n=Fn();return t={current:t},n.memoizedState=t},useState:function(t){t=ah(t);var n=t.queue,a=__.bind(null,pe,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:oh,useDeferredValue:function(t,n){var a=Fn();return lh(a,t,n)},useTransition:function(){var t=ah(!1);return t=h_.bind(null,pe,t.queue,!0,!1),Fn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=pe,u=Fn();if(Se){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),je===null)throw Error(s(349));(be&127)!==0||Gg(r,n,a)}u.memoizedState=a;var c={value:a,getSnapshot:n};return u.queue=c,i_(Xg.bind(null,r,c,t),[t]),r.flags|=2048,Sr(9,{destroy:void 0},Vg.bind(null,r,c,a,n),null),a},useId:function(){var t=Fn(),n=je.identifierPrefix;if(Se){var a=qi,r=Yi;a=(r&~(1<<32-Je(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=gu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=uM++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:ch,useFormState:Jg,useActionState:Jg,useOptimistic:function(t){var n=Fn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=fh.bind(null,pe,!0,a),a.dispatch=n,[t,n]},useMemoCache:eh,useCacheRefresh:function(){return Fn().memoizedState=mM.bind(null,pe)},useEffectEvent:function(t){var n=Fn(),a={impl:t};return n.memoizedState=a,function(){if((Pe&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},S_={readContext:En,use:vu,useCallback:u_,useContext:En,useEffect:rh,useImperativeHandle:l_,useInsertionEffect:s_,useLayoutEffect:r_,useMemo:c_,useReducer:yu,useRef:n_,useState:function(){return yu(ma)},useDebugValue:oh,useDeferredValue:function(t,n){var a=rn();return f_(a,Xe.memoizedState,t,n)},useTransition:function(){var t=yu(ma)[0],n=rn().memoizedState;return[typeof t=="boolean"?t:jo(t),n]},useSyncExternalStore:Hg,useId:m_,useHostTransitionStatus:ch,useFormState:$g,useActionState:$g,useOptimistic:function(t,n){var a=rn();return qg(a,Xe,t,n)},useMemoCache:eh,useCacheRefresh:g_,useEffectEvent:a_},_M={readContext:En,use:vu,useCallback:u_,useContext:En,useEffect:rh,useImperativeHandle:l_,useInsertionEffect:s_,useLayoutEffect:r_,useMemo:c_,useReducer:ih,useRef:n_,useState:function(){return ih(ma)},useDebugValue:oh,useDeferredValue:function(t,n){var a=rn();return Xe===null?lh(a,t,n):f_(a,Xe.memoizedState,t,n)},useTransition:function(){var t=ih(ma)[0],n=rn().memoizedState;return[typeof t=="boolean"?t:jo(t),n]},useSyncExternalStore:Hg,useId:m_,useHostTransitionStatus:ch,useFormState:e_,useActionState:e_,useOptimistic:function(t,n){var a=rn();return Xe!==null?qg(a,Xe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:eh,useCacheRefresh:g_,useEffectEvent:a_};function hh(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:L({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var dh={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=fi(),u=Xa(r);u.payload=n,a!=null&&(u.callback=a),n=ka(t,u,r),n!==null&&(Qn(n,t,r),Vo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=fi(),u=Xa(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=ka(t,u,r),n!==null&&(Qn(n,t,r),Vo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=fi(),r=Xa(a);r.tag=2,n!=null&&(r.callback=n),n=ka(t,r,a),n!==null&&(Qn(n,t,a),Vo(n,t,a))}};function M_(t,n,a,r,u,c,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,g):n.prototype&&n.prototype.isPureReactComponent?!Oo(a,r)||!Oo(u,c):!0}function E_(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&dh.enqueueReplaceState(n,n.state,null)}function zs(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=L({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function T_(t){Ql(t)}function b_(t){console.error(t)}function A_(t){Ql(t)}function Tu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function R_(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function ph(t,n,a){return a=Xa(a),a.tag=3,a.payload={element:null},a.callback=function(){Tu(t,n)},a}function C_(t){return t=Xa(t),t.tag=3,t}function w_(t,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var c=r.value;t.payload=function(){return u(c)},t.callback=function(){R_(n,a,r)}}var g=a.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){R_(n,a,r),typeof u!="function"&&(Ja===null?Ja=new Set([this]):Ja.add(this));var E=r.stack;this.componentDidCatch(r.value,{componentStack:E!==null?E:""})})}function vM(t,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Cs(n,a,u,!0),a=Tn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Un===null?Yu():a.alternate===null&&nn===0&&(nn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===cu?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Jh(t,r,u)),!1;case 22:return a.flags|=65536,r===cu?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Jh(t,r,u)),!1}throw Error(s(435,a.tag))}return Jh(t,r,u),Yu(),!1}if(Se)return n=Tn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==Of&&(t=Error(s(422),{cause:r}),Io(xi(t,a)))):(r!==Of&&(n=Error(s(423),{cause:r}),Io(xi(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,r=xi(r,a),u=ph(t.stateNode,r,u),kf(t,u),nn!==4&&(nn=2)),!1;var c=Error(s(520),{cause:r});if(c=xi(c,a),nl===null?nl=[c]:nl.push(c),nn!==4&&(nn=2),n===null)return!0;r=xi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=ph(a.stateNode,r,t),kf(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(Ja===null||!Ja.has(c))))return a.flags|=65536,u&=-u,a.lanes|=u,u=C_(u),w_(u,t,a,r),kf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var mh=Error(s(461)),un=!1;function mn(t,n,a,r){n.child=t===null?Ng(n,null,a,r):Os(n,t.child,a,r)}function D_(t,n,a,r,u){a=a.render;var c=n.ref;if("ref"in r){var g={};for(var E in r)E!=="ref"&&(g[E]=r[E])}else g=r;return ws(n),r=Qf(t,n,a,g,c,u),E=Jf(),t!==null&&!un?($f(t,n,u),ga(t,n,u)):(Se&&E&&iu(n),n.flags|=1,mn(t,n,r,u),n.child)}function U_(t,n,a,r,u){if(t===null){var c=a.type;return typeof c=="function"&&!Df(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,L_(t,n,c,r,u)):(t=eu(a.type,null,r,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!Eh(t,u)){var g=c.memoizedProps;if(a=a.compare,a=a!==null?a:Oo,a(g,r)&&t.ref===n.ref)return ga(t,n,u)}return n.flags|=1,t=ca(c,r),t.ref=n.ref,t.return=n,n.child=t}function L_(t,n,a,r,u){if(t!==null){var c=t.memoizedProps;if(Oo(c,r)&&t.ref===n.ref)if(un=!1,n.pendingProps=r=c,Eh(t,u))(t.flags&131072)!==0&&(un=!0);else return n.lanes=t.lanes,ga(t,n,u)}return gh(t,n,a,r,u)}function N_(t,n,a,r){var u=r.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(r=n.child=t.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~c}else r=0,n.child=null;return O_(t,n,c,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&lu(n,c!==null?c.cachePool:null),c!==null?zg(n,c):qf(),Ig(n);else return r=n.lanes=536870912,O_(t,n,c!==null?c.baseLanes|a:a,a,r)}else c!==null?(lu(n,c.cachePool),zg(n,c),ja(),n.memoizedState=null):(t!==null&&lu(n,null),qf(),ja());return mn(t,n,u,a),n.child}function Zo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function O_(t,n,a,r,u){var c=Hf();return c=c===null?null:{parent:on._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&lu(n,null),qf(),Ig(n),t!==null&&Cs(t,n,r,!0),n.childLanes=u,null}function bu(t,n){return n=Au({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function P_(t,n,a){return Os(n,t.child,null,a),t=bu(n,n.pendingProps),t.flags|=2,oi(n),n.memoizedState=null,t}function yM(t,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Se){if(r.mode==="hidden")return t=bu(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Zo(null,t);if(Wf(n),(t=We)?(t=ov(t,Ei),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ia!==null?{id:Yi,overflow:qi}:null,retryLane:536870912,hydrationErrors:null},a=vg(t),a.return=n,n.child=a,yn=n,We=null)):t=null,t===null)throw Fa(n);return n.lanes=536870912,null}return bu(n,r)}var c=t.memoizedState;if(c!==null){var g=c.dehydrated;if(Wf(n),u)if(n.flags&256)n.flags&=-257,n=P_(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(un||Cs(t,n,a,!1),u=(a&t.childLanes)!==0,un||u){if(Ya.current===null){if(r=je,r!==null&&(g=tt(r,a),g!==0&&g!==c.retryLane))throw c.retryLane=g,Ts(t,g),Qn(r,t,g),mh;Yu()}n=P_(t,n,a)}else t=c.treeContext,We=bi(g.nextSibling),yn=n,Se=!0,Ba=null,Ei=!1,t!==null&&Sg(n,t),n=bu(n,r),n.flags|=134221824;return n}return t=ca(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Mr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function gh(t,n,a,r,u){return ws(n),a=Qf(t,n,a,r,void 0,u),r=Jf(),t!==null&&!un?($f(t,n,u),ga(t,n,u)):(Se&&r&&iu(n),n.flags|=1,mn(t,n,a,u),n.child)}function z_(t,n,a,r,u,c){return ws(n),n.updateQueue=null,a=Fg(n,r,a,u),Bg(t),r=Jf(),t!==null&&!un?($f(t,n,c),ga(t,n,c)):(Se&&r&&iu(n),n.flags|=1,mn(t,n,a,c),n.child)}function I_(t,n,a,r,u){if(ws(n),n.stateNode===null){var c=hr,g=a.contextType;typeof g=="object"&&g!==null&&(c=En(g)),c=new a(r,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=dh,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=r,c.state=n.memoizedState,c.refs={},Vf(n),g=a.contextType,c.context=typeof g=="object"&&g!==null?En(g):hr,c.state=n.memoizedState,g=a.getDerivedStateFromProps,typeof g=="function"&&(hh(n,a,g,r),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(g=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),g!==c.state&&dh.enqueueReplaceState(c,c.state,null),ko(n,r,c,u),Xo(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){c=n.stateNode;var E=n.memoizedProps,I=zs(a,E);c.props=I;var Q=c.context,ot=a.contextType;g=hr,typeof ot=="object"&&ot!==null&&(g=En(ot));var mt=a.getDerivedStateFromProps;ot=typeof mt=="function"||typeof c.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,ot||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(E||Q!==g)&&E_(n,c,r,g),Va=!1;var W=n.memoizedState;c.state=W,ko(n,r,c,u),Xo(),Q=n.memoizedState,E||W!==Q||Va?(typeof mt=="function"&&(hh(n,a,mt,r),Q=n.memoizedState),(I=Va||M_(n,a,I,r,W,Q,g))?(ot||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=Q),c.props=r,c.state=Q,c.context=g,r=I):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{c=n.stateNode,Xf(t,n),g=n.memoizedProps,ot=zs(a,g),c.props=ot,mt=n.pendingProps,W=c.context,Q=a.contextType,I=hr,typeof Q=="object"&&Q!==null&&(I=En(Q)),E=a.getDerivedStateFromProps,(Q=typeof E=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(g!==mt||W!==I)&&E_(n,c,r,I),Va=!1,W=n.memoizedState,c.state=W,ko(n,r,c,u),Xo();var at=n.memoizedState;g!==mt||W!==at||Va||t!==null&&t.dependencies!==null&&ru(t.dependencies)?(typeof E=="function"&&(hh(n,a,E,r),at=n.memoizedState),(ot=Va||M_(n,a,ot,r,W,at,I)||t!==null&&t.dependencies!==null&&ru(t.dependencies))?(Q||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,at,I),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,at,I)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=at),c.props=r,c.state=at,c.context=I,r=ot):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),r=!1)}return c=r,Mr(t,n),r=(n.flags&128)!==0,c||r?(c=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&r?(n.child=Os(n,t.child,null,u),n.child=Os(n,null,a,u)):mn(t,n,a,u),n.memoizedState=c.state,t=n.child):t=ga(t,n,u),t}function B_(t,n,a,r){return As(),n.flags|=256,mn(t,n,a,r),n.child}var _h={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function vh(t){return{baseLanes:t,cachePool:Rg()}}function yh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ci),t}function F_(t,n,a){var r=n.pendingProps,u=!1,c=(n.flags&128)!==0,g;if((g=c)||(g=t!==null&&t.memoizedState===null?!1:(bn.current&2)!==0),g&&(u=!0,n.flags&=-129),g=(n.flags&32)!==0,n.flags&=-33,t===null){if(Se){if(u?qa(n):ja(),(t=We)?(t=ov(t,Ei),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ia!==null?{id:Yi,overflow:qi}:null,retryLane:536870912,hydrationErrors:null},a=vg(t),a.return=n,n.child=a,yn=n,We=null)):t=null,t===null)throw Fa(n);return vd(t)?n.lanes=32:n.lanes=536870912,null}return c=r.children,r=r.fallback,u?(ja(),u=n.mode,c=Au({mode:"hidden",children:c},u),r=bs(r,u,a,null),c.return=n,r.return=n,c.sibling=r,n.child=c,r=n.child,r.memoizedState=vh(a),r.childLanes=yh(t,g,a),n.memoizedState=_h,Zo(null,r)):(qa(n),xh(n,c))}var E=t.memoizedState;if(E!==null){var I=E.dehydrated;if(I!==null)return xM(t,n,c,g,r,I,E,a)}return u?(ja(),u=r.fallback,c=n.mode,E=t.child,I=E.sibling,r=ca(E,{mode:"hidden",children:r.children}),r.subtreeFlags=E.subtreeFlags&1206910976,I!==null?u=ca(I,u):(u=bs(u,c,a,null),u.flags|=2),u.return=n,r.return=n,r.sibling=u,n.child=r,Zo(null,r),r=n.child,u=t.child.memoizedState,u===null?u=vh(a):(c=u.cachePool,c!==null?(E=on._currentValue,c=c.parent!==E?{parent:E,pool:E}:c):c=Rg(),u={baseLanes:u.baseLanes|a,cachePool:c}),r.memoizedState=u,r.childLanes=yh(t,g,a),n.memoizedState=_h,Zo(t.child,r)):(qa(n),a=t.child,t=a.sibling,a=ca(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(g=n.deletions,g===null?(n.deletions=[t],n.flags|=16):g.push(t)),n.child=a,n.memoizedState=null,a)}function xh(t,n){return n=Au({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Au(t,n){return t=jn(22,t,null,n),t.lanes=0,t}function Ru(t,n,a){return Os(n,t.child,null,a),t=xh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function xM(t,n,a,r,u,c,g,E){if(a)return n.flags&256?(qa(n),n.flags&=-257,Ru(t,n,E)):n.memoizedState!==null?(ja(),n.child=t.child,n.flags|=128,null):(ja(),c=u.fallback,g=n.mode,u=Au({mode:"visible",children:u.children},g),c=bs(c,g,E,null),c.flags|=2,u.return=n,c.return=n,u.sibling=c,n.child=u,Os(n,t.child,null,E),u=n.child,u.memoizedState=vh(E),u.childLanes=yh(t,r,E),n.memoizedState=_h,Zo(null,u));if(qa(n),vd(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var I=r.dgst;return r=I,r!==""&&(u=Error(s(419)),u.stack="",u.digest=r,Io({value:u,source:null,stack:null})),Ru(t,n,E)}if(un||Cs(t,n,E,!1),r=(E&t.childLanes)!==0,un||r){if(Ya.current!==null)return Ru(t,n,E);if(r=je,r!==null&&(u=tt(r,E),u!==0&&u!==g.retryLane))throw g.retryLane=u,Ts(t,u),Qn(r,t,u),mh;return _d(c)||Yu(),Ru(t,n,E)}return _d(c)?(n.flags|=192,n.child=t.child,null):(t=g.treeContext,We=bi(c.nextSibling),yn=n,Se=!0,Ba=null,Ei=!1,t!==null&&Sg(n,t),n=xh(n,u.children),n.flags|=134221824,n)}function H_(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),su(t.return,n,a)}function G_(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&pu(a)===null&&(n=t),t=t.sibling}return n}function Cu(t,n,a,r,u,c){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:c}:(g.isBackwards=n,g.rendering=null,g.renderingStartTime=0,g.last=r,g.tail=a,g.tailMode=u,g.treeForkCount=c)}function Sh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Mh(t,n,a){var r=n.pendingProps,u=r.revealOrder,c=r.tail;r=r.children;var g=bn.current;if(n.flags&128)return Yo(n,g),null;var E=(g&2)!==0;if(E?(g=g&1|2,n.flags|=128):g&=1,Yo(n,g),u==="backwards"&&t!==null?(Sh(t),mn(t,n,r,a),Sh(t)):mn(t,n,r,a),r=Se?zo:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&H_(t,a,n);else if(t.tag===19)H_(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=G_(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,Sh(n)),Cu(n,!0,u,null,c,r);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&pu(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}Cu(n,!0,a,null,c,r);break;case"together":Cu(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=G_(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Cu(n,!1,u,a,c,r)}return n.child}function V_(t,n,a){var r=n.pendingProps;return Ha(n,n.type,r.value),mn(t,n,r.children,a),n.child}function ga(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Qa|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Cs(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=ca(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ca(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Eh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&ru(t)))}function SM(t,n,a){switch(n.tag){case 3:rt(n,n.stateNode.containerInfo),Ha(n,on,t.memoizedState.cache),As();break;case 27:case 5:Mt(n);break;case 4:rt(n,n.stateNode.containerInfo);break;case 10:Ha(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Wf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return qa(n),n.flags|=128,null;r=Cs(t,n,a,!1);var u=n.child.childLanes;return r||(a&u)!==0?F_(t,n,a):(qa(n),t=ga(t,n,a),t!==null?t.sibling:null)}qa(n);break;case 19:if(n.flags&128)return Mh(t,n,a);if(u=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Cs(t,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return Mh(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Yo(n,bn.current),r)break;return null;case 22:return n.lanes=0,N_(t,n,a,n.pendingProps);case 24:Ha(n,on,t.memoizedState.cache)}return ga(t,n,a)}function X_(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)un=!0;else{if(!Eh(t,a)&&(n.flags&128)===0)return un=!1,SM(t,n,a);un=(t.flags&131072)!==0}else un=!1,Se&&(n.flags&1048576)!==0&&xg(n,zo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Ls(n.elementType),n.type=t,typeof t=="function")Df(t)?(r=zs(t,r),n.tag=1,n=I_(null,n,t,r,a)):(n.tag=0,n=gh(null,n,t,r,a));else{if(t!=null){var u=t.$$typeof;if(u===F){n.tag=11,n=D_(null,n,t,r,a);break t}else if(u===vt){n.tag=14,n=U_(null,n,t,r,a);break t}else if(u===q){n.tag=10,n.type=t,n=V_(null,n,a);break t}}throw n=zt(t)||t,Error(s(306,n,""))}}return n;case 0:return gh(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=zs(r,n.pendingProps),I_(t,n,r,u,a);case 3:t:{if(rt(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var c=n.memoizedState;u=c.element,Xf(t,n),ko(n,r,null,a);var g=n.memoizedState;if(r=g.cache,Ha(n,on,r),r!==c.cache&&If(n,[on],a,!0),Xo(),r=g.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:g.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=B_(t,n,r,a);break t}else if(r!==u){u=xi(Error(s(424)),n),Io(u),n=B_(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(We=bi(t.firstChild),yn=n,Se=!0,Ba=null,Ei=!0,a=Ng(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(As(),r===u){n=ga(t,n,a);break t}mn(t,n,r,a)}n=n.child}return n;case 26:return Mr(t,n),t===null?(a=pv(n.type,null,n.pendingProps,null))?n.memoizedState=a:Se||(n.stateNode=j0(n.type,n.pendingProps,N.current,n)):n.memoizedState=pv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Mt(n),t===null&&Se&&(r=n.stateNode=cv(n.type,n.pendingProps,N.current),yn=n,Ei=!0,u=We,es(n.type)?(yd=u,We=bi(r.firstChild)):We=u),mn(t,n,n.pendingProps.children,a),Mr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Se&&((u=r=We)&&(r=mE(r,n.type,n.pendingProps,Ei),r!==null?(n.stateNode=r,yn=n,We=bi(r.firstChild),Ei=!1,u=!0):u=!1),u||Fa(n)),Mt(n),u=n.type,c=n.pendingProps,g=t!==null?t.memoizedProps:null,r=c.children,cd(u,c)?r=null:g!==null&&cd(u,g)&&(n.flags|=32),n.memoizedState!==null&&(u=Qf(t,n,cM,null,null,a),Hr._currentValue=u),Mr(t,n),mn(t,n,r,a),n.child;case 6:return t===null&&Se&&((t=a=We)&&(a=gE(a,n.pendingProps,Ei),a!==null?(n.stateNode=a,yn=n,We=null,t=!0):t=!1),t||Fa(n)),null;case 13:return F_(t,n,a);case 4:return rt(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Os(n,null,r,a):mn(t,n,r,a),n.child;case 11:return D_(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Mr(t,n),mn(t,n,r,a),n.child;case 8:return mn(t,n,n.pendingProps.children,a),n.child;case 12:return mn(t,n,n.pendingProps.children,a),n.child;case 10:return V_(t,n,a);case 9:return u=n.type._context,r=n.pendingProps.children,ws(n),u=En(u),r=r(u),n.flags|=1,mn(t,n,r,a),n.child;case 14:return U_(t,n,n.type,n.pendingProps,a);case 15:return L_(t,n,n.type,n.pendingProps,a);case 19:return Mh(t,n,a);case 31:return yM(t,n,a);case 22:return N_(t,n,a,n.pendingProps);case 24:return ws(n),r=En(on),t===null?(u=Hf(),u===null&&(u=je,c=Bf(),u.pooledCache=c,c.refCount++,c!==null&&(u.pooledCacheLanes|=a),u=c),n.memoizedState={parent:r,cache:u},Vf(n),Ha(n,on,u)):((t.lanes&a)!==0&&(Xf(t,n),ko(n,null,null,a),Xo()),u=t.memoizedState,c=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Ha(n,on,r)):(r=c.cache,Ha(n,on,r),r!==u.cache&&If(n,[on],a,!0))),mn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:Se&&iu(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:Mr(t,n),mn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function _a(t){t.flags|=4}function Th(t,n,a,r,u){var c;if((c=(t.mode&32)!==0)&&(c=a===null?vv(n,r):vv(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(T0())t.flags|=8192;else throw Ns=cu,Gf}else t.flags&=-16777217}function k_(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!yv(n))if(T0())t.flags|=8192;else throw Ns=cu,Gf}function wu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Hl():536870912,t.lanes|=n,Rr|=n)}function Ko(t,n){if(!Se)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Ze(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&1206910976,r|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function MM(t,n,a){var r=n.pendingProps;switch(Nf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ze(n),null;case 1:return Ze(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),da(on),xt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(mr(n)?_a(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Pf())),Ze(n),null;case 26:var u=n.type,c=n.memoizedState;return t===null?(_a(n),c!==null?(Ze(n),k_(n,c)):(Ze(n),Th(n,u,null,r,a))):c?c!==t.memoizedState?(_a(n),Ze(n),k_(n,c)):(Ze(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&_a(n),Ze(n),Th(n,u,t,r,a)),null;case 27:if(_t(n),a=N.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&_a(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Ze(n),n.subtreeFlags&=-33554433,null}t=ye.current,mr(n)?Mg(n):(t=cv(u,r,a),n.stateNode=t,_a(n))}return Ze(n),n.subtreeFlags&=-33554433,null;case 5:if(_t(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&_a(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Ze(n),n.subtreeFlags&=-33554433,null}if(c=ye.current,mr(n))Mg(n);else{var g=ol(N.current);switch(c){case 1:c=g.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:c=g.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":c=g.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":c=g.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":c=g.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?g.createElement("select",{is:r.is}):g.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?g.createElement(u,{is:r.is}):g.createElement(u)}}c[te]=n,c[Gt]=r;t:for(g=n.child;g!==null;){if(g.tag===5||g.tag===6)c.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===n)break t;for(;g.sibling===null;){if(g.return===null||g.return===n)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}n.stateNode=c;t:switch(Rn(c,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&_a(n)}}return Ze(n),n.subtreeFlags&=-33554433,Th(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&_a(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=N.current,mr(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,u=yn,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}t[te]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||X0(t.nodeValue,a)),t||Fa(n,!0)}else t=ol(t).createTextNode(r),t[te]=n,n.stateNode=t}return Ze(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=mr(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[te]=n}else As(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ze(n),t=!1}else a=Pf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(oi(n),n):(oi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Ze(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=mr(n),r!==null&&r.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[te]=n}else As(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ze(n),u=!1}else u=Pf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(oi(n),n):(oi(n),null)}return oi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==u&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),wu(n,n.updateQueue),Ze(n),null);case 4:return xt(),t===null&&sd(n.stateNode.containerInfo),n.flags|=67108864,Ze(n),null;case 10:return da(n.type),Ze(n),null;case 19:if(Zf(n),r=n.memoizedState,r===null)return Ze(n),null;if(u=(n.flags&128)!==0,c=r.rendering,c===null)if(u)Ko(r,!1);else{if(nn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=pu(t),c!==null){for(n.flags|=128,Ko(r,!1),t=c.updateQueue,n.updateQueue=t,wu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)_g(a,t),a=a.sibling;return Yo(n,bn.current&1|2),Se&&fa(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&V()>Gu&&(n.flags|=128,u=!0,Ko(r,!1),n.lanes=4194304)}else{if(!u)if(t=pu(c),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,wu(n,t),Ko(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!Se)return Ze(n),null}else 2*V()-r.renderingStartTime>Gu&&a!==536870912&&(n.flags|=128,u=!0,Ko(r,!1),n.lanes=4194304);r.isBackwards?(c.sibling=n.child,n.child=c):(t=r.last,t!==null?t.sibling=c:n.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=V(),t.sibling=null,c=bn.current,c=u?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||Se?Yo(n,c):(a=c,Pt(Tn,n),Pt(bn,a),Un===null&&(Un=n)),Se&&fa(n,r.treeForkCount),t}return Ze(n),null;case 22:case 23:return oi(n),jf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Ze(n),n.subtreeFlags&6&&(n.flags|=8192)):Ze(n),a=n.updateQueue,a!==null&&wu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&ne(Us),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),da(on),Ze(n),null;case 25:return null;case 30:return n.flags|=33554432,Ze(n),null}throw Error(s(156,n.tag))}function EM(t,n){switch(Nf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return da(on),xt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return _t(n),null;case 31:if(n.memoizedState!==null){if(oi(n),n.alternate===null)throw Error(s(340));As()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(oi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));As()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Zf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return xt(),null;case 10:return da(n.type),null;case 22:case 23:return oi(n),jf(),t!==null&&ne(Us),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return da(on),null;case 25:return null;default:return null}}function Y_(t,n){switch(Nf(n),n.tag){case 3:da(on),xt();break;case 26:case 27:case 5:_t(n);break;case 4:xt();break;case 31:n.memoizedState!==null&&oi(n);break;case 13:oi(n);break;case 19:Zf(n);break;case 10:da(n.type);break;case 22:case 23:oi(n),jf(),t!==null&&ne(Us);break;case 24:da(on)}}function Qo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&t)===t){r=void 0;var c=a.create,g=a.inst;r=c(),g.destroy=r}a=a.next}while(a!==u)}}catch(E){He(n,n.return,E)}}function Wa(t,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var c=u.next;r=c;do{if((r.tag&t)===t){var g=r.inst,E=g.destroy;if(E!==void 0){g.destroy=void 0,u=n;var I=a,Q=E;try{Q()}catch(ot){He(u,I,ot)}}}r=r.next}while(r!==c)}}catch(ot){He(n,n.return,ot)}}function q_(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Pg(n,a)}catch(r){He(t,t.return,r)}}}function j_(t,n,a){a.props=zs(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){He(t,n,r)}}function ji(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var u=t.stateNode,c=la(t.memoizedProps,u);(u.ref===null||u.ref.name!==c)&&(u.ref=tv(c)),r=u.ref;break;case 7:if(t.stateNode===null){var g=new hi(t);m(t.child,!1,dE,g,void 0,void 0),t.stateNode=g}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(E){He(t,n,E)}}function An(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){He(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){He(t,n,u)}else a.current=null}function Du(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)rv(t.stateNode,n[a])}function W_(t){for(var n=t.return;n!==null&&(Ah(n)&&rv(t.stateNode,n.stateNode),!bh(n));)n=n.return}function Jo(t){for(var n=t.return;n!==null&&(Ah(n)&&pE(t.stateNode,n.stateNode),!bh(n));)n=n.return}function bh(t){return t.tag===5||t.tag===3||t.tag===27}function Ah(t){return t&&t.tag===7&&t.stateNode!==null}function Rh(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){He(t,t.return,u)}}function Ch(t,n,a){try{var r=t.stateNode;ZM(r,t.type,a,n),r[Gt]=n}catch(u){He(t,t.return,u)}}function Z_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&es(t.type)||t.tag===4}function wh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Z_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&es(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Dh(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=ki)),Du(t,r),Ne=!0;else if(u!==4&&(u===27&&(Du(t,r),r=null,es(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Dh(t,n,a,r),t=t.sibling;t!==null;)Dh(t,n,a,r),t=t.sibling}function Uu(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Du(t,r),Ne=!0;else if(u!==4&&(u===27&&(Du(t,r),r=null,es(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Uu(t,n,a,r),t=t.sibling;t!==null;)Uu(t,n,a,r),t=t.sibling}function K_(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Rn(n,r,a),n[te]=t,n[Gt]=a}catch(c){He(t,t.return,c)}}var Lu=!1,li=null;function Q_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Lu=!0)}var Wi=null;function J_(){var t=Wi;return Wi=null,t}var Wn=0;function Er(t,n,a,r,u){return Wn=0,$_(t.child,n,a,r,u)}function $_(t,n,a,r,u){for(var c=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(r!==null){var E=dd(g);r.push(E),E.view&&(c=!0)}else c||dd(g).view&&(c=!0);Lu=!0,J0(g,Wn===0?n:n+"_"+Wn,a),Wn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||$_(t.child,n,a,r,u)&&(c=!0));t=t.sibling}return c}function Zi(t,n){for(;t!==null;)t.tag===5?$0(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Zi(t.child,n)),t=t.sibling}function Nu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Nu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=ua(n.default,n.share),n!=="none"&&(Er(t,a,n,null,!1)||Zi(t.child,!1))}t=t.sibling}}function Uh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,u=la(r,a),c=ua(r.default,a.paired?r.share:r.enter);c!=="none"?Er(t,u,c,null,!1)?(Nu(t),a.paired||n||Ur(t,r.onEnter)):Zi(t.child,!1):Nu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Uh(t,n),t=t.sibling;else Nu(t)}function Lh(t){if(li!==null&&li.size!==0){var n=li;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var u=n.get(r);if(u!==void 0){var c=ua(a.default,a.share);if(c!=="none"&&(Er(t,r,c,null,!1)?(c=t.stateNode,u.paired=c,c.paired=u,Ur(t,a.onShare)):Zi(t.child,!1)),n.delete(r),n.size===0)break}}}Lh(t)}t=t.sibling}}}function Nh(t){if(t.tag===30){var n=t.memoizedProps,a=la(n,t.stateNode),r=li!==null?li.get(a):void 0,u=ua(n.default,r!==void 0?n.share:n.exit);u!=="none"&&(Er(t,a,u,null,!1)?r!==void 0?(u=t.stateNode,r.paired=u,u.paired=r,li.delete(a),Ur(t,n.onShare)):Ur(t,n.onExit):Zi(t.child,!1)),li!==null&&Lh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Nh(t),t=t.sibling;else li!==null&&Lh(t)}function t0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=la(n,t.stateNode);n=ua(n.default,n.update),t.flags&=-5,n!=="none"&&Er(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&t0(t);t=t.sibling}}function Oh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Zi(t.child,!1))}Oh(t)}t=t.sibling}}function Ou(t){if(t.tag===30)t.stateNode.paired=null,Zi(t.child,!1),Oh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ou(t),t=t.sibling;else Oh(t)}function e0(t){for(t=t.child;t!==null;)t.tag===30?Zi(t.child,!1):(t.subtreeFlags&33554432)!==0&&e0(t),t=t.sibling}function Ph(t,n,a,r,u,c,g){for(var E=!1;n!==null;){if(n.tag===5){var I=n.stateNode;if(c!==null&&Wn<c.length){var Q=c[Wn],ot=dd(I);(Q.view||ot.view)&&(E=!0);var mt;if(mt=(t.flags&4)===0)if(ot.clip)mt=!0;else{mt=Q.rect;var W=ot.rect;mt=mt.y!==W.y||mt.x!==W.x||mt.height!==W.height||mt.width!==W.width}mt&&(t.flags|=4),ot.abs?ot=!Q.abs:(Q=Q.rect,ot=ot.rect,ot=Q.height!==ot.height||Q.width!==ot.width),ot&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&J0(I,Wn===0?a:a+"_"+Wn,u),E&&(t.flags&4)!==0||(Wi===null&&(Wi=[]),Wi.push(I,Wn===0?r:r+"_"+Wn,n.memoizedProps)),Wn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&g?t.flags|=n.flags&32:Ph(t,n.child,a,r,u,c,g)&&(E=!0));n=n.sibling}return E}function n0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,u=la(a,r),c=ua(a.default,a.update),g;g=t.memoizedState,t.memoizedState=null,r=t;var E=t.child;Wn=0,u=Ph(r,E,u,u,c,g,!1),(t.flags&4)!==0&&u&&Ur(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&n0(t);t=t.sibling}}var xn=!1,Ie=!1,Ki=!1,zh=!1,i0=typeof WeakSet=="function"?WeakSet:Set,Sn=null,Qi=!1,$o=!1,Pu=!1,Ih=!1;function TM(t,n,a){if(t=t.containerInfo,ld=Gr,t=og(t),Ef(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var u=r.getSelection&&r.getSelection();if(u&&u.rangeCount!==0){r=u.anchorNode;var c=u.anchorOffset,g=u.focusNode;u=u.focusOffset;try{r.nodeType,g.nodeType}catch{r=null;break t}var E=0,I=-1,Q=-1,ot=0,mt=0,W=t,at=null;e:for(;;){for(var Nt;W!==r||c!==0&&W.nodeType!==3||(I=E+c),W!==g||u!==0&&W.nodeType!==3||(Q=E+u),W.nodeType===3&&(E+=W.nodeValue.length),(Nt=W.firstChild)!==null;)at=W,W=Nt;for(;;){if(W===t)break e;if(at===r&&++ot===c&&(I=E),at===g&&++mt===u&&(Q=E),(Nt=W.nextSibling)!==null)break;W=at,at=W.parentNode}W=Nt}r=I===-1||Q===-1?null:{start:I,end:Q}}else r=null}r=r||{start:0,end:0}}else r=null;for(ud={focusedElem:t,selectionRange:r},Gr=!1,a=(a&335544064)===a,Sn=n,n=a?9270:1024;Sn!==null;){if(t=Sn,a&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)a&&Nh(r[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&Q_(t),zu(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&Nh(r),zu(a);continue}else if(r!==null&&r.memoizedState!==null){a&&Q_(t),zu(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,Sn=r):(a&&t0(t),zu(a))}}li=null}function zu(t){for(;Sn!==null;){var n=Sn,a=t,r=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&r!==null){a=void 0,u=r.memoizedProps,r=r.memoizedState;var c=n.stateNode;try{var g=zs(n.type,u);a=c.getSnapshotBeforeUpdate(g,r),c.__reactInternalSnapshotBeforeUpdate=a}catch(E){He(n,n.return,E)}}break;case 3:if((u&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)gd(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":gd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=la(r.memoizedProps,r.stateNode),u=n.memoizedProps,u=ua(u.default,u.update),u!=="none"&&Er(r,a,u,r.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Sn=r;break}Sn=n.return}}function a0(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:Ji(t,a),r&4&&Qo(5,a);break;case 1:if(Ji(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(g){He(a,a.return,g)}else{var u=zs(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(g){He(a,a.return,g)}}r&64&&q_(a),r&512&&ji(a,a.return);break;case 3:if(Ji(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Pg(t,n)}catch(g){He(a,a.return,g)}}break;case 27:n===null&&r&4&&K_(a);case 26:case 5:Ji(t,a),n===null&&r&4&&Rh(a),r&512&&ji(a,a.return);break;case 12:Ji(t,a);break;case 31:Ji(t,a),r&4&&l0(t,a);break;case 13:Ji(t,a),r&4&&u0(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=zM.bind(null,a),_E(t,a))));break;case 22:if(r=a.memoizedState!==null||xn,!r){var c=n!==null&&n.memoizedState!==null||Ie;n=xn,u=Ie,xn=r,(Ie=c)&&!u?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Li(t,a,r)):Ji(t,a),xn=n,Ie=u}break;case 30:Ji(t,a),r&512&&ji(a,a.return);break;case 7:r&512&&ji(a,a.return);default:Ji(t,a)}}function Bh(t,n){for(t=t.child;t!==null;)s0(t,n),t=t.sibling}function s0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var u=t.stateNode,c=t.memoizedProps.style,g=c!=null&&c.hasOwnProperty("display")?c.display:null;u.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(I){He(t,t.return,I)}Fh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ne=!0}catch(I){He(t,t.return,I)}break;case 18:try{var E=t.stateNode;n?Q0(E,!0):Q0(t.stateNode,!1)}catch(I){He(t,t.return,I)}break;case 22:case 23:t.memoizedState===null&&Bh(t,n);break;default:Bh(t,n)}}function Fh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:s0(a,r);break t;case 22:a.memoizedState===null&&Fh(a,r);break t;default:Fh(a,r)}}t=t.sibling}}function r0(t){var n=t.alternate;n!==null&&(t.alternate=null,r0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Re(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var $e=null,Zn=!1;function Di(t,n,a){for(a=a.child;a!==null;)o0(t,n,a),a=a.sibling}function o0(t,n,a){if(_e&&typeof _e.onCommitFiberUnmount=="function")try{_e.onCommitFiberUnmount(he,a)}catch{}switch(a.tag){case 26:Ie||An(a,n),Di(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ie&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ie||An(a,n),Jo(a);var r=$e,u=Zn;es(a.type)&&($e=a.stateNode,Zn=!1),Di(t,n,a),fv(a.stateNode,a.type,a.memoizedProps),$e=r,Zn=u;break;case 5:Ie||An(a,n),Jo(a);case 6:if(a.tag===6&&Jo(a),r=$e,u=Zn,$e=null,Di(t,n,a),$e=r,Zn=u,$e!==null)if(Zn)try{($e.nodeType===9?$e.body:$e.nodeName==="HTML"?$e.ownerDocument.body:$e).removeChild(a.stateNode),Ne=!0}catch(c){He(a,n,c)}else try{$e.removeChild(a.stateNode),Ne=!0}catch(c){He(a,n,c)}break;case 18:$e!==null&&(Zn?(t=$e,K0(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Vr(t)):K0($e,a.stateNode));break;case 4:r=$e,u=Zn,$e=a.stateNode.containerInfo,Zn=!0,Di(t,n,a),$e=r,Zn=u;break;case 0:case 11:case 14:case 15:Wa(2,a,n),Ie||Wa(4,a,n),Di(t,n,a);break;case 1:Ie||(An(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&j_(a,n,r)),Di(t,n,a);break;case 21:Di(t,n,a);break;case 22:Ie=(r=Ie)||a.memoizedState!==null,Di(t,n,a),Ie=r;break;case 30:An(a,n),Di(t,n,a);break;case 7:Ie||An(a,n),Di(t,n,a);break;default:Di(t,n,a)}}function l0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Vr(t)}catch(a){He(n,n.return,a)}}}function u0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Vr(t)}catch(a){He(n,n.return,a)}}function bM(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new i0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new i0),n;default:throw Error(s(435,t.tag))}}function Iu(t,n){var a=bM(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=IM.bind(null,t,r);r.then(u,u)}})}function Hn(t,n,a){var r=n.deletions;if(r!==null)for(var u=0;u<r.length;u++){var c=r[u],g=t,E=n,I=E;t:for(;I!==null;){switch(I.tag){case 27:if(es(I.type)){$e=I.stateNode,Zn=!1;break t}break;case 5:$e=I.stateNode,Zn=!1;break t;case 3:case 4:$e=I.stateNode.containerInfo,Zn=!0;break t}I=I.return}if($e===null)throw Error(s(160));o0(g,E,c),$e=null,Zn=!1,g=c.alternate,g!==null&&(g.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)c0(n,t,a),n=n.sibling}var Ui=null;function c0(t,n,a){var r=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var g=r[c];g.ref.impl=g.nextImpl}Hn(n,t,a),Gn(t),u&4&&(Wa(3,t,t.return),Qo(3,t),Wa(5,t,t.return));break;case 1:Hn(n,t,a),Gn(t),u&512&&(Ie||r===null||An(r,r.return)),u&64&&xn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=Ui,Hn(n,t,a),Gn(t),u&512&&(Ie||r===null||An(r,r.return)),u&4)if(u=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(xn)t.stateNode=j0(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=c.ownerDocument||c;e:switch(n){case"title":r=u.getElementsByTagName("title")[0],(!r||r[Zt]||r[te]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=u.createElement(n),u.head.insertBefore(r,u.querySelector("head > title"))),Rn(r,n,a),r[te]=t,de(r),n=r;break t;case"link":if(c=_v("link","href",u).get(n+(a.href||""))){for(g=0;g<c.length;g++)if(r=c[g],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(g,1);break e}}r=u.createElement(n),Rn(r,n,a),u.head.appendChild(r);break;case"meta":if(c=_v("meta","content",u).get(n+(a.content||""))){for(g=0;g<c.length;g++)if(r=c[g],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(g,1);break e}}r=u.createElement(n),Rn(r,n,a),u.head.appendChild(r);break;default:throw Error(s(468,n))}r[te]=t,de(r),n=r}t.stateNode=n}else xn||Ed(c,t.type,t.stateNode);else t.stateNode=gv(c,a,t.memoizedProps);else u!==a?(u===null?(n=r.stateNode,n===null||Ie||n.parentNode.removeChild(n)):u.count--,a===null?xn||Ed(c,t.type,t.stateNode):gv(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Ch(t,t.memoizedProps,r.memoizedProps);break;case 27:Hn(n,t,a),Gn(t),u&512&&(Ie||r===null||An(r,r.return)),r!==null&&u&4&&Ch(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=Ki,Ki=!1,Hn(n,t,a),Ki=c,Gn(t),u&512&&(Ie||r===null||An(r,r.return)),t.flags&32){n=t.stateNode;try{sr(n,""),Ne=!0}catch(ot){He(t,t.return,ot)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,Ch(t,n,r!==null?r.memoizedProps:n)),u&1024&&(zh=!0);break;case 6:if(Hn(n,t,a),Gn(t),u&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Ne=!0}catch(ot){He(t,t.return,ot)}}break;case 3:if(Ne=!1,Ju=null,c=Ui,Ui=ll(n.containerInfo),Hn(n,t,a),Ui=c,Gn(t),u&4&&r!==null&&r.memoizedState.isDehydrated)try{Vr(n.containerInfo)}catch(ot){He(t,t.return,ot)}zh&&(zh=!1,f0(t)),Ne=!1;break;case 4:u=Ki,Ki=xn,r=Um(),c=Ui,Ui=ll(t.stateNode.containerInfo),Hn(n,t,a),Gn(t),Ui=c,Ne&&$o&&(Pu=!0),Ne=r,Ki=u;break;case 12:Hn(n,t,a),Gn(t);break;case 31:Hn(n,t,a),Gn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Iu(t,n)));break;case 13:Hn(n,t,a),Gn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Hu=V()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Iu(t,n)));break;case 22:c=t.memoizedState!==null,g=r!==null&&r.memoizedState!==null;var E=xn,I=Ie,Q=Ki;xn=E||c,Ki=Q||c,Ie=I||g,Hn(n,t,a),Ie=I,Ki=Q,xn=E,Gn(t),u&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||r===null||g||xn||Ie||(n=g||Ie,a=xn,r=Ie,xn=c||xn,Ie=n,Za(t,2),xn=a,Ie=r),!c&&Ki||Bh(t,c)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Iu(t,a))));break;case 19:Hn(n,t,a),Gn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Iu(t,n)));break;case 30:u&512&&(Ie||r===null||An(r,r.return)),u=Um(),c=$o,g=(a&335544064)===a,E=t.memoizedProps,$o=g&&ua(E.default,E.update)!=="none",Hn(n,t,a),Gn(t),g&&r!==null&&Ne&&(t.flags|=4),$o=c,Ne=u;break;case 21:break;case 7:u&512&&(Ie||r===null||An(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Hn(n,t,a),Gn(t)}}function Gn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(Z_(r)){a=r;break}r=r.return}r=null;for(var u=t.return;u!==null;){if(Ah(u)){var c=u.stateNode;r===null?r=[c]:r.push(c)}if(bh(u))break;u=u.return}var g=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var E=a.stateNode,I=wh(t);Uu(t,I,E,g);break;case 5:var Q=a.stateNode;a.flags&32&&(sr(Q,""),a.flags&=-33);var ot=wh(t);Uu(t,ot,Q,g);break;case 3:case 4:var mt=a.stateNode.containerInfo,W=wh(t);Dh(t,W,mt,g);break;default:throw Error(s(161))}}catch(at){He(t,t.return,at)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function f0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;f0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Gr=!0,n.reset(),Gr=!1),t=t.sibling}}function Tr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)h0(n,t),n=n.sibling;else n0(n)}function h0(t,n){var a=t.alternate;if(a===null)Uh(t,!1);else switch(t.tag){case 3:if(Ih=Qi=!1,J_(),Tr(n,t),!Qi&&!Pu){if(t=Wi,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var u=t[r+1];$0(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Ih=!0}Wi=null;break;case 5:Tr(n,t);break;case 4:r=Qi,Qi=!1,Tr(n,t),Qi&&(Pu=!0),Qi=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Uh(t,!1):Tr(n,t));break;case 30:r=Qi,u=J_(),Qi=!1,Tr(n,t),Qi&&(t.flags|=4);var c=t.memoizedProps,g=t.stateNode;n=la(c,g),g=la(a.memoizedProps,g);var E=ua(c.default,c.update);E==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,Wn=0,n=Ph(t,a,n,g,E,c,!0),Wn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Ur(t,t.memoizedProps.onUpdate),Wi=u):u!==null&&(u.push.apply(u,Wi),Wi=u),Qi=(t.flags&32)!==0?!0:r;break;default:Tr(n,t)}}function Ji(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)a0(t,n.alternate,n),n=n.sibling}function Za(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:Wa(4,a,a.return),Za(a,r);break;case 1:An(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&j_(a,a.return,u),Za(a,r);break;case 27:(r&2)!==0&&fv(a.stateNode,a.type,a.memoizedProps);case 5:An(a,a.return),a.tag!==5&&a.tag!==27||Jo(a),Za(a,r);break;case 6:Jo(a);break;case 26:An(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Ie||u.parentNode.removeChild(u),Za(a,r);break;case 22:a.memoizedState===null&&Za(a,r);break;case 30:An(a,a.return),Za(a,r);break;case 7:An(a,a.return);default:Za(a,r)}t=t.sibling}}function Li(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,u=t,c=n,g=c.flags,E=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Li(u,c,a),Qo(4,c);break;case 1:if(Li(u,c,a),r=c,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(ot){He(r,r.return,ot)}if(r=c,u=r.updateQueue,u!==null){var I=r.stateNode;try{var Q=u.shared.hiddenCallbacks;if(Q!==null)for(u.shared.hiddenCallbacks=null,u=0;u<Q.length;u++)Og(Q[u],I)}catch(ot){He(r,r.return,ot)}}E&&g&64&&q_(c),ji(c,c.return);break;case 27:(a&2)!==0&&K_(c);case 5:c.tag!==5&&c.tag!==27||W_(c),Li(u,c,a),E&&r===null&&g&4&&Rh(c),ji(c,c.return);break;case 6:W_(c);break;case 26:I=c.stateNode,c.memoizedState!==null||I===null||xn||Ed(ll(I.ownerDocument),c.type,I),Li(u,c,a),E&&r===null&&g&4&&Rh(c),ji(c,c.return);break;case 12:Li(u,c,a);break;case 31:Li(u,c,a),E&&g&4&&l0(u,c);break;case 13:Li(u,c,a),E&&g&4&&u0(u,c);break;case 22:c.memoizedState===null&&Li(u,c,a),ji(c,c.return);break;case 30:Li(u,c,a),ji(c,c.return);break;case 7:ji(c,c.return);default:Li(u,c,a)}n=n.sibling}}function Hh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Bo(a))}function Gh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Bo(t))}function Ti(t,n,a,r){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)d0(t,n,a,r),n=n.sibling;else u&&e0(n)}function d0(t,n,a,r){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Ou(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:Ti(t,n,a,r),c&2048&&Qo(9,n);break;case 1:Ti(t,n,a,r);break;case 3:Ti(t,n,a,r),u&&Ih&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Bo(c)));break;case 12:if(c&2048){Ti(t,n,a,r),c=n.stateNode;try{var g=n.memoizedProps,E=g.id,I=g.onPostCommit;typeof I=="function"&&I(E,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(Q){He(n,n.return,Q)}}else Ti(t,n,a,r);break;case 31:Ti(t,n,a,r);break;case 13:Ti(t,n,a,r);break;case 23:break;case 22:g=n.stateNode,E=n.alternate,n.memoizedState!==null?(u&&E!==null&&E.memoizedState===null&&Ou(E),g._visibility&2?Ti(t,n,a,r):tl(t,n)):(u&&E!==null&&E.memoizedState!==null&&Ou(n),g._visibility&2?Ti(t,n,a,r):(g._visibility|=2,br(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),c&2048&&Hh(E,n);break;case 24:Ti(t,n,a,r),c&2048&&Gh(n.alternate,n);break;case 30:u&&(c=n.alternate,c!==null&&(Zi(c.child,!0),Zi(n.child,!0))),Ti(t,n,a,r);break;default:Ti(t,n,a,r)}}function br(t,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,g=n,E=a,I=r,Q=g.flags;switch(g.tag){case 0:case 11:case 15:br(c,g,E,I,u),Qo(8,g);break;case 23:break;case 22:var ot=g.stateNode;g.memoizedState!==null?ot._visibility&2?br(c,g,E,I,u):tl(c,g):(ot._visibility|=2,br(c,g,E,I,u)),u&&Q&2048&&Hh(g.alternate,g);break;case 24:br(c,g,E,I,u),u&&Q&2048&&Gh(g.alternate,g);break;default:br(c,g,E,I,u)}n=n.sibling}}function tl(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,u=r.flags;switch(r.tag){case 22:tl(a,r),u&2048&&Hh(r.alternate,r);break;case 24:tl(a,r),u&2048&&Gh(r.alternate,r);break;default:tl(a,r)}n=n.sibling}}var Is=8192;function Bs(t,n,a){if(t.subtreeFlags&Is)for(t=t.child;t!==null;)p0(t,n,a),t=t.sibling}function p0(t,n,a){switch(t.tag){case 26:Bs(t,n,a),t.flags&Is&&(t.memoizedState!==null?UE(a,Ui,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Sv(a,t)));break;case 5:Bs(t,n,a),t.flags&Is&&(t=t.stateNode,(n&335544128)===n&&Sv(a,t));break;case 3:case 4:var r=Ui;Ui=ll(t.stateNode.containerInfo),Bs(t,n,a),Ui=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Is,Is=16777216,Bs(t,n,a),Is=r):Bs(t,n,a));break;case 30:if((t.flags&Is)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var u=t.stateNode;u.paired=null,li===null&&(li=new Map),li.set(r,u)}Bs(t,n,a);break;default:Bs(t,n,a)}}function m0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function el(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Sn=r,_0(r,t)}m0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)g0(t),t=t.sibling}function g0(t){switch(t.tag){case 0:case 11:case 15:el(t),t.flags&2048&&Wa(9,t,t.return);break;case 3:el(t);break;case 12:el(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Bu(t)):el(t);break;default:el(t)}}function Bu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Sn=r,_0(r,t)}m0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Wa(8,n,n.return),Bu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Bu(n));break;default:Bu(n)}t=t.sibling}}function _0(t,n){for(;Sn!==null;){var a=Sn;switch(a.tag){case 0:case 11:case 15:Wa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Bo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Sn=r;else t:for(a=t;Sn!==null;){r=Sn;var u=r.sibling,c=r.return;if(r0(r),r===a){Sn=null;break t}if(u!==null){u.return=c,Sn=u;break t}Sn=c}}}var AM={getCacheForType:function(t){var n=En(on),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return En(on).controller.signal}},RM=typeof WeakMap=="function"?WeakMap:Map,Pe=0,je=null,Ee=null,be=0,Fe=0,ui=null,Ka=!1,Ar=!1,Vh=!1,va=0,nn=0,Qa=0,Fs=0,Fu=0,ci=0,Rr=0,nl=null,Kn=null,Xh=!1,Hu=0,v0=0,Gu=1/0,Vu=null,Ja=null,tn=0,Ni=null,Hs=null,$i=0,kh=0,Yh=null,y0=null,Cr=null,wr=null,Dr=null,il=0,Xu=null;function fi(){return(Pe&2)!==0&&be!==0?be&-be:Ct.T!==null?ed():Kt()}function x0(){if(ci===0)if((be&536870912)===0||Se){var t=Ss;Ss<<=1,(Ss&3932160)===0&&(Ss=262144),ci=t}else ci=536870912;return t=Tn.current,t!==null&&(t.flags|=32),ci}function Ur(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=tv(la(t.memoizedProps,a))),wr===null&&(wr=[]),wr.push(n.bind(null,r))}}function Qn(t,n,a){(t===je&&(Fe===2||Fe===9)||t.cancelPendingCommit!==null)&&(Lr(t,0),$a(t,be,ci,!1)),C(t,a),((Pe&2)===0||t!==je)&&(t===je&&((Pe&2)===0&&(Fs|=a),nn===4&&$a(t,be,ci,!1)),ta(t))}function S0(t,n,a){if((Pe&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Na(t,n),u=r?DM(t,n):jh(t,n,!0),c=r;do{if(u===0){Ar&&!r&&$a(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!CM(a)){u=jh(t,n,!1),c=!1;continue}if(u===2){if(c=n,t.errorRecoveryDisabledLanes&c)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){n=g;t:{var E=t;u=nl;var I=E.current.memoizedState.isDehydrated;if(I&&(Lr(E,g).flags|=256),g=jh(E,g,!1),g!==2&&g!==6){if(Vh&&!I){E.errorRecoveryDisabledLanes|=c,Fs|=c,u=4;break t}c=Kn,Kn=u,c!==null&&(Kn===null?Kn=c:Kn.push.apply(Kn,c))}u=g}if(c=!1,u!==2)continue}}if(u===1){Lr(t,0),$a(t,n,0,!0);break}t:{switch(r=t,c=u,c){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:$a(r,n,ci,!Ka);break t;case 2:Kn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Hu+300-V(),10<u)){if($a(r,n,ci,!Ka),sa(r,0,!0)!==0)break t;$i=n,r.timeoutHandle=hd(M0.bind(null,r,a,Kn,Vu,Xh,n,ci,Fs,Rr,Ka,c,"Throttled",-0,0),u);break t}M0(r,a,Kn,Vu,Xh,n,ci,Fs,Rr,Ka,c,null,-0,0)}}break}while(!0);ta(t)}function M0(t,n,a,r,u,c,g,E,I,Q,ot,mt,W,at){t.timeoutHandle=-1;var Nt=n.subtreeFlags,qt=(c&335544064)===c;if(mt=null,(qt||Nt&8192||(Nt&16785408)===16785408)&&(mt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ki},li=null,p0(n,c,mt),qt&&(Nt=mt,qt=t.containerInfo,qt=(qt.nodeType===9?qt:qt.ownerDocument).__reactViewTransition,qt!=null&&(Nt.count++,Nt.waitingForViewTransition=!0,Nt=fl.bind(Nt),qt.finished.then(Nt,Nt))),Nt=(c&62914560)===c?Hu-V():(c&4194048)===c?v0-V():0,Nt=LE(mt,Nt),Nt!==null)){$i=c,t.cancelPendingCommit=Nt(D0.bind(null,t,n,c,a,r,u,g,E,I,Q,ot,mt,null,W,at)),$a(t,c,g,!Q);return}D0(t,n,c,a,r,u,g,E,I,Q,ot,mt)}function CM(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],c=u.getSnapshot;u=u.value;try{if(!ri(c(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function $a(t,n,a,r){n=bo(t,n),n&=~Fu,n&=~Fs,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var u=n;0<u;){var c=31-Je(u),g=1<<c;r[c]=-1,u&=~g}a!==0&&lt(t,a,n)}function ku(){return(Pe&6)===0?(al(0),!1):!0}function qh(){if(Ee!==null){if(Fe===0)var t=Ee.return;else t=Ee,ha=Rs=null,th(t),vr=null,Go=0,t=Ee;for(;t!==null;)Y_(t.alternate,t),t=t.return;Ee=null}}function Lr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,JM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),$i=0,qh(),je=t,Ee=a=ca(t.current,null),be=n,Fe=0,ui=null,Ka=!1,Ar=Na(t,n),Vh=!1,Rr=ci=Fu=Fs=Qa=nn=0,Kn=nl=null,Xh=!1,va=bo(t,n),Jl(),a}function E0(t,n){pe=null,Ct.H=Eu,n===_r||n===uu?(n=Dg(),Fe=3):n===Gf?(n=Dg(),Fe=4):Fe=n===mh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ui=n,Ee===null&&(nn=1,Tu(t,xi(n,t.current)))}function T0(){var t=Tn.current;return t===null?!0:(be&4194048)===be?Un===null:(be&62914560)===be||(be&536870912)!==0?t===Un:!1}function b0(){var t=Ct.H;return Ct.H=Eu,t===null?Eu:t}function A0(){var t=Ct.A;return Ct.A=AM,t}function Yu(){nn=4,Ka||(be&4194048)!==be&&Tn.current!==null||(Ar=!0),(Qa&134217727)===0&&(Fs&134217727)===0||je===null||$a(je,be,ci,!1)}function jh(t,n,a){var r=Pe;Pe|=2;var u=b0(),c=A0();(je!==t||be!==n)&&(Vu=null,Lr(t,n)),n=!1;var g=nn;t:do try{if(Fe!==0&&Ee!==null){var E=Ee,I=ui;switch(Fe){case 8:qh(),g=6;break t;case 3:case 2:case 9:case 6:Tn.current===null&&(n=!0);var Q=Fe;if(Fe=0,ui=null,Nr(t,E,I,Q),a&&Ar){g=0;break t}break;default:Q=Fe,Fe=0,ui=null,Nr(t,E,I,Q)}}wM(),g=nn;break}catch(ot){E0(t,ot)}while(!0);return n&&t.shellSuspendCounter++,ha=Rs=null,Pe=r,Ct.H=u,Ct.A=c,Ee===null&&(je=null,be=0,Jl()),g}function wM(){for(;Ee!==null;)R0(Ee)}function DM(t,n){var a=Pe;Pe|=2;var r=b0(),u=A0();je!==t||be!==n?(Vu=null,Gu=V()+500,Lr(t,n)):Ar=Na(t,n);t:do try{if(Fe!==0&&Ee!==null){n=Ee;var c=ui;e:switch(Fe){case 1:Fe=0,ui=null,Nr(t,n,c,1);break;case 2:case 9:if(Cg(c)){Fe=0,ui=null,C0(n);break}n=function(){Fe!==2&&Fe!==9||je!==t||(Fe=7),ta(t)},c.then(n,n);break t;case 3:Fe=7;break t;case 4:Fe=5;break t;case 7:Cg(c)?(Fe=0,ui=null,C0(n)):(Fe=0,ui=null,Nr(t,n,c,7));break;case 5:var g=null;switch(Ee.tag){case 26:g=Ee.memoizedState;case 5:case 27:var E=Ee;if(g?yv(g):E.stateNode.complete){Fe=0,ui=null;var I=E.sibling;if(I!==null)Ee=I;else{var Q=E.return;Q!==null?(Ee=Q,qu(Q)):Ee=null}break e}}Fe=0,ui=null,Nr(t,n,c,5);break;case 6:Fe=0,ui=null,Nr(t,n,c,6);break;case 8:qh(),nn=6;break t;default:throw Error(s(462))}}UM();break}catch(ot){E0(t,ot)}while(!0);return ha=Rs=null,Ct.H=r,Ct.A=u,Pe=a,Ee!==null?0:(je=null,be=0,Jl(),nn)}function UM(){for(;Ee!==null&&!ie();)R0(Ee)}function R0(t){var n=X_(t.alternate,t,va);t.memoizedProps=t.pendingProps,n===null?qu(t):Ee=n}function C0(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=z_(a,n,n.pendingProps,n.type,void 0,be);break;case 11:n=z_(a,n,n.pendingProps,n.type.render,n.ref,be);break;case 5:th(n);var r=n;r===yn&&(Se?(au(r),r.tag===5&&r.stateNode!=null&&(We=r.stateNode)):(au(r),Se=!0));default:Y_(a,n),n=Ee=_g(n,va),n=X_(a,n,va)}t.memoizedProps=t.pendingProps,n===null?qu(t):Ee=n}function Nr(t,n,a,r){ha=Rs=null,th(n),vr=null,Go=0;var u=n.return;try{if(vM(t,u,n,a,be)){nn=1,Tu(t,xi(a,t.current)),Ee=null;return}}catch(c){if(u!==null)throw Ee=u,c;nn=1,Tu(t,xi(a,t.current)),Ee=null;return}n.flags&32768?(Se||r===1?t=!0:Ar||(be&536870912)!==0?t=!1:(Ka=t=!0,(r===2||r===9||r===3||r===6)&&(r=Tn.current,r!==null&&r.tag===13&&(r.flags|=16384))),w0(n,t)):qu(n)}function qu(t){var n=t;do{if((n.flags&32768)!==0){w0(n,Ka);return}t=n.return;var a=MM(n.alternate,n,va);if(a!==null){Ee=a;return}if(n=n.sibling,n!==null){Ee=n;return}Ee=n=t}while(n!==null);nn===0&&(nn=5)}function w0(t,n){do{var a=EM(t.alternate,t);if(a!==null){a.flags&=32767,Ee=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Ee=t;return}Ee=t=a}while(t!==null);nn=6,Ee=null}function D0(t,n,a,r,u,c,g,E,I,Q,ot,mt){t.cancelPendingCommit=null;do ju();while(tn!==0);if((Pe&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===je&&(Ee=je=null,be=0),Hs=n,Ni=t,$i=a,Yh=u,y0=r,LM(t,n,a,g,E,I,mt)}}function LM(t,n,a,r,u,c,g){var E=n.lanes|n.childLanes;if(kh=E,E|=Cf,$(t,a,E,r,u,c),wr=null,(a&335544064)===a?(Dr=rM(t),r=10262):(Dr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,BM(Et,function(){return Qh(),null})):(t.callbackNode=null,t.callbackPriority=0),Lu=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Ct.T,Ct.T=null,u=Lt.p,Lt.p=2,c=Pe,Pe|=4;try{TM(t,n,a)}finally{Pe=c,Lt.p=u,Ct.T=r}}tn=1,Lu?Cr=aE(g,t.containerInfo,Dr,Wh,Zh,OM,Kh,Qh,NM):(Wh(),Zh(),Kh())}function NM(t){if(tn!==0){var n=Ni.onRecoverableError;n(t,{componentStack:null})}}function OM(){tn===3&&(tn=0,h0(Hs,Ni),tn=4)}function Wh(){if(tn===1){tn=0;var t=Ni,n=Hs,a=$i,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Ct.T,Ct.T=null;var u=Lt.p;Lt.p=2;var c=Pe;Pe|=4;try{$o=Pu=!1,c0(n,t,a),a=ud;var g=og(t.containerInfo),E=a.focusedElem,I=a.selectionRange;if(g!==E&&E&&E.ownerDocument&&rg(E.ownerDocument.documentElement,E)){if(I!==null&&Ef(E)){var Q=I.start,ot=I.end;if(ot===void 0&&(ot=Q),"selectionStart"in E)E.selectionStart=Q,E.selectionEnd=Math.min(ot,E.value.length);else{var mt=E.ownerDocument||document,W=mt&&mt.defaultView||window;if(W.getSelection){var at=W.getSelection(),Nt=E.textContent.length,qt=Math.min(I.start,Nt),me=I.end===void 0?qt:Math.min(I.end,Nt);!at.extend&&qt>me&&(g=me,me=qt,qt=g);var Z=sg(E,qt),X=sg(E,me);if(Z&&X&&(at.rangeCount!==1||at.anchorNode!==Z.node||at.anchorOffset!==Z.offset||at.focusNode!==X.node||at.focusOffset!==X.offset)){var et=mt.createRange();et.setStart(Z.node,Z.offset),at.removeAllRanges(),qt>me?(at.addRange(et),at.extend(X.node,X.offset)):(et.setEnd(X.node,X.offset),at.addRange(et))}}}}for(mt=[],at=E;at=at.parentNode;)at.nodeType===1&&mt.push({element:at,left:at.scrollLeft,top:at.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<mt.length;E++){var pt=mt[E];pt.element.scrollLeft=pt.left,pt.element.scrollTop=pt.top}}Gr=!!ld,ud=ld=null}finally{Pe=c,Lt.p=u,Ct.T=r}}t.current=n,tn=2}}function Zh(){if(tn===2){tn=0;var t=Ni,n=Hs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Ct.T,Ct.T=null;var r=Lt.p;Lt.p=2;var u=Pe;Pe|=4;try{a0(t,n.alternate,n)}finally{Pe=u,Lt.p=r,Ct.T=a}}tn=3}}function Kh(){if(tn===4||tn===3){tn=0;var t=Cr;Cr=null,ue();var n=Ni,a=Hs,r=$i,u=y0,c=(r&335544064)===r?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?tn=5:(tn=0,Hs=Ni=null,U0(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(Ja=null),Ht(r),a=a.stateNode,_e&&typeof _e.onCommitFiberRoot=="function")try{_e.onCommitFiberRoot(he,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=Ct.T,c=Lt.p,Lt.p=2,Ct.T=null;try{for(var g=n.onRecoverableError,E=0;E<u.length;E++){var I=u[E];g(I.value,{componentStack:I.stack})}}finally{Ct.T=a,Lt.p=c}}if(u=wr,g=Dr,Dr=null,u!==null&&(wr=null,g===null&&(g=[]),t!==null))for(I=0;I<u.length;I++)a=(0,u[I])(g),a!==void 0&&t.finished.finally(a);($i&3)!==0&&ju(),ta(n),c=n.pendingLanes,(r&261930)!==0&&(c&42)!==0?n===Xu?il++:(il=0,Xu=n):(il=0,Xu=null),al(0)}}function U0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Bo(n)))}function ju(){return Cr!==null&&(Cr.skipTransition(),Cr=null),Wh(),Zh(),Kh(),Qh()}function Qh(){if(tn!==5)return!1;var t=Ni,n=kh;kh=0;var a=Ht($i),r=Ct.T,u=Lt.p;try{Lt.p=32>a?32:a,Ct.T=null,a=Yh,Yh=null;var c=Ni,g=$i;if(tn=0,Hs=Ni=null,$i=0,(Pe&6)!==0)throw Error(s(331));var E=Pe;if(Pe|=4,g0(c.current),d0(c,c.current,g,a),Pe=E,al(0,!1),_e&&typeof _e.onPostCommitFiberRoot=="function")try{_e.onPostCommitFiberRoot(he,c)}catch{}return!0}finally{Lt.p=u,Ct.T=r,U0(t,n)}}function L0(t,n,a){n=xi(a,n),n=ph(t.stateNode,n,2),t=ka(t,n,2),t!==null&&(C(t,2),ta(t))}function He(t,n,a){if(t.tag===3)L0(t,t,a);else for(;n!==null;){if(n.tag===3){L0(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ja===null||!Ja.has(r))){t=xi(a,t),a=C_(2),r=ka(n,a,2),r!==null&&(w_(a,r,n,t),C(r,2),ta(r));break}}n=n.return}}function Jh(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new RM;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(Vh=!0,u.add(a),t=PM.bind(null,t,n,a),n.then(t,t))}function PM(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,je===t&&(be&a)===a&&((nn===4||nn===3&&(be&62914560)===be&&300>V()-Hu)&&(Pe&2)===0?Lr(t,0):Fu|=a,Rr===be&&(Rr=0)),ta(t)}function N0(t,n){n===0&&(n=Hl()),t=Ts(t,n),t!==null&&(C(t,n),ta(t))}function zM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),N0(t,a)}function IM(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),N0(t,a)}function BM(t,n){return At(t,n)}var Or=null,Pr=null,$h=!1,Wu=!1,td=!1,ts=0;function ta(t){t!==Pr&&t.next===null&&(Pr===null?Or=Pr=t:Pr=Pr.next=t),Wu=!0,$h||($h=!0,HM())}function al(t,n){if(!td&&Wu){td=!0;do for(var a=!1,r=Or;r!==null;){if(t!==0){var u=r.pendingLanes;if(u===0)var c=0;else{var g=r.suspendedLanes,E=r.pingedLanes;c=(1<<31-Je(42|t)+1)-1,c&=u&~(g&~E),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,I0(r,c))}else c=be,c=sa(r,r===je?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||Na(r,c)||(a=!0,I0(r,c));r=r.next}while(a);td=!1}}function FM(){O0()}function O0(){Wu=$h=!1;var t=0;ts!==0&&QM()&&(t=ts);for(var n=V(),a=null,r=Or;r!==null;){var u=r.next,c=P0(r,n);c===0?(r.next=null,a===null?Or=u:a.next=u,u===null&&(Pr=a)):(a=r,(t!==0||(c&3)!==0)&&(Wu=!0)),r=u}tn!==0&&tn!==5||al(t),ts!==0&&(ts=0)}function P0(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,u=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var g=31-Je(c),E=1<<g,I=u[g];I===-1?((E&a)===0||(E&r)!==0)&&(u[g]=sf(E,n)):I<=n&&(t.expiredLanes|=E),c&=~E}if(n=je,a=be,a=sa(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Fe===2||Fe===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&$t(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Na(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&$t(r),Ht(a)){case 2:case 8:a=gt;break;case 32:a=Et;break;case 268435456:a=Wt;break;default:a=Et}return r=z0.bind(null,t),a=At(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&$t(r),t.callbackPriority=2,t.callbackNode=null,2}function z0(t,n){if(tn!==0&&tn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(ju()&&t.callbackNode!==a)return null;var r=be;return r=sa(t,t===je?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(S0(t,r,n),P0(t,V()),t.callbackNode!=null&&t.callbackNode===a?z0.bind(null,t):null)}function I0(t,n){if(ju())return null;S0(t,n,!0)}function HM(){$M(function(){(Pe&6)!==0?At(ut,FM):O0()})}function ed(){if(ts===0){var t=Ds;t===0&&(t=Vi,Vi<<=1,(Vi&261888)===0&&(Vi=256)),ts=t}return ts}function B0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:kl(t)}function GM(t,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var c=B0((u[Gt]||null).action),g=r.submitter;g&&(n=(n=g[Gt]||null)?B0(n.formAction):g.getAttribute("formAction"),n!==null&&(c=n,g=null));var E=new Wl("action","action",null,r,u);t.push({event:E,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ts!==0){var I=new FormData(u,g);uh(a,{pending:!0,data:I,method:u.method,action:c},null,I)}}else typeof c=="function"&&(E.preventDefault(),I=new FormData(u,g),uh(a,{pending:!0,data:I,method:u.method,action:c},c,I))},currentTarget:u}]})}}for(var nd=0;nd<Rf.length;nd++){var id=Rf[nd],VM=id.toLowerCase(),XM=id[0].toUpperCase()+id.slice(1);wi(VM,"on"+XM)}wi(cg,"onAnimationEnd"),wi(fg,"onAnimationIteration"),wi(hg,"onAnimationStart"),wi("dblclick","onDoubleClick"),wi("focusin","onFocus"),wi("focusout","onBlur"),wi(JS,"onTransitionRun"),wi($S,"onTransitionStart"),wi(tM,"onTransitionCancel"),wi(dg,"onTransitionEnd"),In("onMouseEnter",["mouseout","mouseover"]),In("onMouseLeave",["mouseout","mouseover"]),In("onPointerEnter",["pointerout","pointerover"]),In("onPointerLeave",["pointerout","pointerover"]),Dn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Dn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Dn("onBeforeInput",["compositionend","keypress","textInput","paste"]),Dn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Dn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Dn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var sl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),kM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(sl));function F0(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],u=r.event;r=r.listeners;t:{var c=void 0;if(n)for(var g=r.length-1;0<=g;g--){var E=r[g],I=E.instance,Q=E.currentTarget;if(E=E.listener,I!==c&&u.isPropagationStopped())break t;c=E,u.currentTarget=Q;try{c(u)}catch(ot){Ql(ot)}u.currentTarget=null,c=I}else for(g=0;g<r.length;g++){if(E=r[g],I=E.instance,Q=E.currentTarget,E=E.listener,I!==c&&u.isPropagationStopped())break t;c=E,u.currentTarget=Q;try{c(u)}catch(ot){Ql(ot)}u.currentTarget=null,c=I}}}}function Te(t,n){var a=n[Be];a===void 0&&(a=n[Be]=new Set);var r=t+"__bubble";a.has(r)||(H0(n,t,2,!1),a.add(r))}function ad(t,n,a){var r=0;n&&(r|=4),H0(a,t,r,n)}var Zu="_reactListening"+Math.random().toString(36).slice(2);function sd(t){if(!t[Zu]){t[Zu]=!0,Oa.forEach(function(a){a!=="selectionchange"&&(kM.has(a)||ad(a,!1,t),ad(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Zu]||(n[Zu]=!0,ad("selectionchange",!1,n))}}function H0(t,n,a,r){switch(wv(n)){case 2:var u=zE;break;case 8:u=IE;break;default:u=bd}a=u.bind(null,n,a,t),u=void 0,!df||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function rd(t,n,a,r,u){var c=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var g=r.tag;if(g===3||g===4){var E=r.stateNode.containerInfo;if(E===u)break;if(g===4)for(g=r.return;g!==null;){var I=g.tag;if((I===3||I===4)&&g.stateNode.containerInfo===u)return;g=g.return}for(;E!==null;){if(g=dn(E),g===null)return;if(I=g.tag,I===5||I===6||I===26||I===27){r=c=g;continue t}E=E.parentNode}}r=r.return}Hm(function(){var Q=c,ot=ff(a),mt=[];t:{var W=pg.get(t);if(W!==void 0){var at=Wl,Nt=t;switch(t){case"keypress":if(ql(a)===0)break t;case"keydown":case"keyup":at=CS;break;case"focusin":Nt="focus",at=_f;break;case"focusout":Nt="blur",at=_f;break;case"beforeblur":case"afterblur":at=_f;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":at=Xm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":at=gS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":at=NS;break;case cg:case fg:case hg:at=yS;break;case dg:at=PS;break;case"scroll":case"scrollend":at=pS;break;case"wheel":at=IS;break;case"copy":case"cut":case"paste":at=SS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":at=Ym;break;case"submit":at=US;break;case"toggle":case"beforetoggle":at=FS}var qt=(n&4)!==0,me=!qt&&(t==="scroll"||t==="scrollend"),Z=qt?W!==null?W+"Capture":null:W;qt=[];for(var X=Q,et;X!==null;){var pt=X;if(et=pt.stateNode,pt=pt.tag,pt!==5&&pt!==26&&pt!==27||et===null||Z===null||(pt=Ro(X,Z),pt!=null&&qt.push(rl(X,pt,et))),me)break;X=X.return}0<qt.length&&(W=new at(W,Nt,null,a,ot),mt.push({event:W,listeners:qt}))}}if((n&7)===0){t:{if(at=t==="mouseover"||t==="pointerover",W=t==="mouseout"||t==="pointerout",at&&a!==cf&&(Nt=a.relatedTarget||a.fromElement)&&(dn(Nt)||Nt[xe]))break t;(W||at)&&(Nt=ot.window===ot?ot:(at=ot.ownerDocument)?at.defaultView||at.parentWindow:window,W?(at=a.relatedTarget||a.toElement,W=Q,at=at?dn(at):null,at!==null&&(me=f(at),qt=at.tag,at!==me||qt!==5&&qt!==27&&qt!==6)&&(at=null)):(W=null,at=Q),W!==at&&(qt=Xm,pt="onMouseLeave",Z="onMouseEnter",X="mouse",(t==="pointerout"||t==="pointerover")&&(qt=Ym,pt="onPointerLeave",Z="onPointerEnter",X="pointer"),me=W==null?Nt:pn(W),et=at==null?Nt:pn(at),Nt=new qt(pt,X+"leave",W,a,ot),Nt.target=me,Nt.relatedTarget=et,pt=null,dn(ot)===Q&&(qt=new qt(Z,X+"enter",at,a,ot),qt.target=et,qt.relatedTarget=me,pt=qt),me=pt,qt=W&&at?O(W,at,YM):null,W!==null&&G0(mt,Nt,W,qt,!1),at!==null&&me!==null&&G0(mt,me,at,qt,!0)))}t:{if(W=Q?pn(Q):window,at=W.nodeName&&W.nodeName.toLowerCase(),at==="select"||at==="input"&&W.type==="file")var kt=$m;else if(Qm(W))if(tg)kt=ZS;else{kt=jS;var Ae=qS}else at=W.nodeName,!at||at.toLowerCase()!=="input"||W.type!=="checkbox"&&W.type!=="radio"?Q&&uf(Q.elementType)&&(kt=$m):kt=WS;if(kt&&(kt=kt(t,Q))){Jm(mt,kt,a,ot);break t}Ae&&Ae(t,W,Q)}switch(Ae=Q?pn(Q):window,t){case"focusin":(Qm(Ae)||Ae.contentEditable==="true")&&(ur=Ae,Tf=Q,Po=null);break;case"focusout":Po=Tf=ur=null;break;case"mousedown":bf=!0;break;case"contextmenu":case"mouseup":case"dragend":bf=!1,lg(mt,a,ot);break;case"selectionchange":if(QS)break;case"keydown":case"keyup":lg(mt,a,ot)}var ee;if(yf)t:{switch(t){case"compositionstart":var le="onCompositionStart";break t;case"compositionend":le="onCompositionEnd";break t;case"compositionupdate":le="onCompositionUpdate";break t}le=void 0}else lr?Zm(t,a)&&(le="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(le="onCompositionStart");le&&(qm&&a.locale!=="ko"&&(lr||le!=="onCompositionStart"?le==="onCompositionEnd"&&lr&&(ee=Gm()):(Pa=ot,pf="value"in Pa?Pa.value:Pa.textContent,lr=!0)),Ae=Ku(Q,le),0<Ae.length&&(le=new km(le,t,null,a,ot),mt.push({event:le,listeners:Ae}),ee?le.data=ee:(ee=Km(a),ee!==null&&(le.data=ee)))),(ee=GS?VS(t,a):XS(t,a))&&(le=Ku(Q,"onBeforeInput"),0<le.length&&(Ae=new km("onBeforeInput","beforeinput",null,a,ot),mt.push({event:Ae,listeners:le}),Ae.data=ee)),GM(mt,t,Q,a,ot)}F0(mt,n)})}function rl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Ku(t,n){for(var a=n+"Capture",r=[];t!==null;){var u=t,c=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||c===null||(u=Ro(t,a),u!=null&&r.unshift(rl(t,u,c)),u=Ro(t,n),u!=null&&r.push(rl(t,u,c))),t.tag===3)return r;t=t.return}return[]}function YM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function G0(t,n,a,r,u){for(var c=n._reactName,g=[];a!==null&&a!==r;){var E=a,I=E.alternate,Q=E.stateNode;if(E=E.tag,I!==null&&I===r)break;E!==5&&E!==26&&E!==27||Q===null||(I=Q,u?(Q=Ro(a,c),Q!=null&&g.unshift(rl(a,Q,I))):u||(Q=Ro(a,c),Q!=null&&g.push(rl(a,Q,I)))),a=a.return}g.length!==0&&t.push({event:n,listeners:g})}var qM=/\r\n?/g,jM=/\u0000|\uFFFD/g;function V0(t){return(typeof t=="string"?t:""+t).replace(qM,`
`).replace(jM,"")}function X0(t,n){return n=V0(n),V0(t)===n}function Ge(t,n,a,r,u,c){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||sr(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&sr(t,""+r);else return;break;case"className":Xl(t,"class",r);break;case"tabIndex":Xl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Xl(t,a,r);break;case"style":Bm(t,r,c);return;case"data":if(n!=="object"){Xl(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=kl(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&Ge(t,n,"name",u.name,u,null),Ge(t,n,"formEncType",u.formEncType,u,null),Ge(t,n,"formMethod",u.formMethod,u,null),Ge(t,n,"formTarget",u.formTarget,u,null)):(Ge(t,n,"encType",u.encType,u,null),Ge(t,n,"method",u.method,u,null),Ge(t,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=kl(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=ki);return;case"onScroll":r!=null&&Te("scroll",t);return;case"onScrollEnd":r!=null&&Te("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=kl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Te("beforetoggle",t),Te("toggle",t),Vl(t,"popover",r);break;case"xlinkActuate":ra(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ra(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ra(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ra(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ra(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ra(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ra(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ra(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ra(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Vl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=hS.get(a)||a,Vl(t,a,r);else return}Ne=!0}function od(t,n,a,r,u,c){switch(a){case"style":Bm(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")sr(t,r);else if(typeof r=="number"||typeof r=="bigint")sr(t,""+r);else return;break;case"onScroll":r!=null&&Te("scroll",t);return;case"onScrollEnd":r!=null&&Te("scrollend",t);return;case"onClick":r!=null&&(t.onclick=ki);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!zn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),c=a.slice(2,u?a.length-7:void 0),n=t[Gt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,u),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,r,u);break t}Ne=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Vl(t,a,r)}return}Ne=!0}function Rn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Te("error",t),Te("load",t);var r=!1,u=!1,c;for(c in a)if(a.hasOwnProperty(c)){var g=a[c];if(g!=null)switch(c){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ge(t,n,c,g,a,null)}}u&&Ge(t,n,"srcSet",a.srcSet,a,null),r&&Ge(t,n,"src",a.src,a,null);return;case"input":Te("invalid",t);var E=c=g=u=null,I=null,Q=null;for(r in a)if(a.hasOwnProperty(r)){var ot=a[r];if(ot!=null)switch(r){case"name":u=ot;break;case"type":g=ot;break;case"checked":I=ot;break;case"defaultChecked":Q=ot;break;case"value":c=ot;break;case"defaultValue":E=ot;break;case"children":case"dangerouslySetInnerHTML":if(ot!=null)throw Error(s(137,n));break;default:Ge(t,n,r,ot,a,null)}}Om(t,c,E,I,Q,g,u,!1);return;case"select":Te("invalid",t),r=g=c=null;for(u in a)if(a.hasOwnProperty(u)&&(E=a[u],E!=null))switch(u){case"value":c=E;break;case"defaultValue":g=E;break;case"multiple":r=E;default:Ge(t,n,u,E,a,null)}n=c,a=g,t.multiple=!!r,n!=null?ar(t,!!r,n,!1):a!=null&&ar(t,!!r,a,!0);return;case"textarea":Te("invalid",t),c=u=r=null;for(g in a)if(a.hasOwnProperty(g)&&(E=a[g],E!=null))switch(g){case"value":r=E;break;case"defaultValue":u=E;break;case"children":c=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(s(91));break;default:Ge(t,n,g,E,a,null)}zm(t,r,u,c);return;case"option":for(I in a)if(a.hasOwnProperty(I)&&(r=a[I],r!=null))switch(I){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Ge(t,n,I,r,a,null)}return;case"dialog":Te("beforetoggle",t),Te("toggle",t),Te("cancel",t),Te("close",t);break;case"iframe":case"object":Te("load",t);break;case"video":case"audio":for(r=0;r<sl.length;r++)Te(sl[r],t);break;case"image":Te("error",t),Te("load",t);break;case"details":Te("toggle",t);break;case"embed":case"source":case"link":Te("error",t),Te("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Q in a)if(a.hasOwnProperty(Q)&&(r=a[Q],r!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ge(t,n,Q,r,a,null)}return;default:if(uf(n)){for(ot in a)a.hasOwnProperty(ot)&&(r=a[ot],r!==void 0&&od(t,n,ot,r,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(r=a[E],r!=null&&Ge(t,n,E,r,a,null))}var WM={};function ZM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,c=null,g=null,E=null,I=null,Q=null,ot=null;for(at in a){var mt=a[at];if(a.hasOwnProperty(at)&&mt!=null)switch(at){case"checked":break;case"value":break;case"defaultValue":I=mt;default:r.hasOwnProperty(at)||Ge(t,n,at,null,r,mt)}}for(var W in r){var at=r[W];if(mt=a[W],r.hasOwnProperty(W)&&(at!=null||mt!=null))switch(W){case"type":at!==mt&&(Ne=!0),c=at;break;case"name":at!==mt&&(Ne=!0),u=at;break;case"checked":at!==mt&&(Ne=!0),Q=at;break;case"defaultChecked":at!==mt&&(Ne=!0),ot=at;break;case"value":at!==mt&&(Ne=!0),g=at;break;case"defaultValue":at!==mt&&(Ne=!0),E=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(s(137,n));break;default:at!==mt&&Ge(t,n,W,at,r,mt)}}of(t,g,E,I,Q,ot,c,u);return;case"select":at=g=E=W=null;for(c in a)if(I=a[c],a.hasOwnProperty(c)&&I!=null)switch(c){case"value":break;case"multiple":at=I;default:r.hasOwnProperty(c)||Ge(t,n,c,null,r,I)}for(u in r)if(c=r[u],I=a[u],r.hasOwnProperty(u)&&(c!=null||I!=null))switch(u){case"value":c!==I&&(Ne=!0),W=c;break;case"defaultValue":c!==I&&(Ne=!0),E=c;break;case"multiple":c!==I&&(Ne=!0),g=c;default:c!==I&&Ge(t,n,u,c,r,I)}n=E,a=g,r=at,W!=null?ar(t,!!a,W,!1):!!r!=!!a&&(n!=null?ar(t,!!a,n,!0):ar(t,!!a,a?[]:"",!1));return;case"textarea":at=W=null;for(E in a)if(u=a[E],a.hasOwnProperty(E)&&u!=null&&!r.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Ge(t,n,E,null,r,u)}for(g in r)if(u=r[g],c=a[g],r.hasOwnProperty(g)&&(u!=null||c!=null))switch(g){case"value":u!==c&&(Ne=!0),W=u;break;case"defaultValue":u!==c&&(Ne=!0),at=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==c&&Ge(t,n,g,u,r,c)}Pm(t,W,at);return;case"option":for(var Nt in a)if(W=a[Nt],a.hasOwnProperty(Nt)&&W!=null&&!r.hasOwnProperty(Nt))switch(Nt){case"selected":t.selected=!1;break;default:Ge(t,n,Nt,null,r,W)}for(I in r)if(W=r[I],at=a[I],r.hasOwnProperty(I)&&W!==at&&(W!=null||at!=null))switch(I){case"selected":W!==at&&(Ne=!0),t.selected=W&&typeof W!="function"&&typeof W!="symbol";break;default:Ge(t,n,I,W,r,at)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var qt in a)W=a[qt],a.hasOwnProperty(qt)&&W!=null&&!r.hasOwnProperty(qt)&&Ge(t,n,qt,null,r,W);for(Q in r)if(W=r[Q],at=a[Q],r.hasOwnProperty(Q)&&W!==at&&(W!=null||at!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":if(W!=null)throw Error(s(137,n));break;default:Ge(t,n,Q,W,r,at)}return;default:if(uf(n)){for(var me in a)W=a[me],a.hasOwnProperty(me)&&W!==void 0&&!r.hasOwnProperty(me)&&od(t,n,me,void 0,r,W);for(ot in r)W=r[ot],at=a[ot],!r.hasOwnProperty(ot)||W===at||W===void 0&&at===void 0||od(t,n,ot,W,r,at);return}}for(var Z in a)W=a[Z],a.hasOwnProperty(Z)&&W!=null&&!r.hasOwnProperty(Z)&&Ge(t,n,Z,null,r,W);for(mt in r)W=r[mt],at=a[mt],!r.hasOwnProperty(mt)||W===at||W==null&&at==null||Ge(t,n,mt,W,r,at)}function k0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function KM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],c=u.transferSize,g=u.initiatorType,E=u.duration;if(c&&E&&k0(g)){for(g=0,E=u.responseEnd,r+=1;r<a.length;r++){var I=a[r],Q=I.startTime;if(Q>E)break;var ot=I.transferSize,mt=I.initiatorType;ot&&k0(mt)&&(I=I.responseEnd,g+=ot*(I<E?1:(E-Q)/(I-Q)))}if(--r,n+=8*(c+g)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var ld=null,ud=null;function ol(t){return t.nodeType===9?t:t.ownerDocument}function Y0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function q0(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function j0(t,n,a,r){return a=ol(a).createElement(t),a[te]=r,a[Gt]=n,Rn(a,t,n),de(a),a}function cd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var fd=null;function QM(){var t=window.event;return t&&t.type==="popstate"?t===fd?!1:(fd=t,!0):(fd=null,!1)}var hd=typeof setTimeout=="function"?setTimeout:void 0,JM=typeof clearTimeout=="function"?clearTimeout:void 0,W0=typeof Promise=="function"?Promise:void 0,Z0=typeof requestAnimationFrame=="function"?requestAnimationFrame:hd,$M=typeof queueMicrotask=="function"?queueMicrotask:typeof W0<"u"?function(t){return W0.resolve(null).then(t).catch(tE)}:hd;function tE(t){setTimeout(function(){throw t})}function es(t){return t==="head"}function K0(t,n){var a=n,r=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(u),Vr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")xd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,xd(a);for(var c=a.firstChild;c;){var g=c.nextSibling,E=c.nodeName;c[Zt]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=g}}else a==="body"&&xd(t.ownerDocument.body);a=u}while(a);Vr(n)}function Q0(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function J0(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var u=r=0;u<n.length;u++){var c=n[u];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function $0(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function eE(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function dd(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return eE(n,a,t)}function nE(t){return t.documentElement.clientHeight}function iE(t){this.addEventListener("load",t),this.addEventListener("error",t)}function aE(t,n,a,r,u,c,g,E,I){var Q=n.nodeType===9?n:n.ownerDocument;try{var ot=Q.startViewTransition({update:function(){var W=Q.defaultView,at=W.navigation&&W.navigation.transition,Nt=Q.fonts.status;r();var qt=[];if(Nt==="loaded"&&(nE(Q),Q.fonts.status==="loading"&&qt.push(Q.fonts.ready)),Nt=qt.length,t!==null)for(var me=t.suspenseyImages,Z=0,X=0;X<me.length;X++){var et=me[X];if(!et.complete){var pt=et.getBoundingClientRect();if(0<pt.bottom&&0<pt.right&&pt.top<W.innerHeight&&pt.left<W.innerWidth){if(Z+=xv(et),Z>$u){qt.length=Nt;break}et=new Promise(iE.bind(et)),qt.push(et)}}}if(0<qt.length)return W=Promise.race([Promise.all(qt),new Promise(function(kt){return setTimeout(kt,500)})]).then(u,u),(at?Promise.allSettled([at.finished,W]):W).then(c,c);if(u(),at)return at.finished.then(c,c);c()},types:a});Q.__reactViewTransition=ot;var mt=[];return ot.ready.then(function(){for(var W=Q.documentElement.getAnimations({subtree:!0}),at=0;at<W.length;at++){var Nt=W[at],qt=Nt.effect,me=qt.pseudoElement;if(me!=null&&me.startsWith("::view-transition")){mt.push(Nt),Nt=qt.getKeyframes();for(var Z=me=void 0,X=!0,et=0;et<Nt.length;et++){var pt=Nt[et],kt=pt.width;if(me===void 0)me=kt;else if(me!==kt){X=!1;break}if(kt=pt.height,Z===void 0)Z=kt;else if(Z!==kt){X=!1;break}delete pt.width,delete pt.height,pt.transform==="none"&&delete pt.transform}X&&me!==void 0&&Z!==void 0&&(qt.setKeyframes(Nt),X=getComputedStyle(qt.target,qt.pseudoElement),X.width!==me||X.height!==Z)&&(X=Nt[0],X.width=me,X.height=Z,X=Nt[Nt.length-1],X.width=me,X.height=Z,qt.setKeyframes(Nt))}}g()},function(W){Q.__reactViewTransition===ot&&(Q.__reactViewTransition=null);try{if(typeof W=="object"&&W!==null)switch(W.name){case"InvalidStateError":(W.message==="View transition was skipped because document visibility state is hidden."||W.message==="Skipping view transition because document visibility state has become hidden."||W.message==="Skipping view transition because viewport size changed."||W.message==="Transition was aborted because of invalid state")&&(W=null)}W!==null&&I(W)}finally{r(),u(),g()}}),ot.finished.finally(function(){for(var W=0;W<mt.length;W++)mt[W].cancel();Q.__reactViewTransition===ot&&(Q.__reactViewTransition=null),E()}),ot}catch{return r(),u(),g(),null}}function Gs(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Gs.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:L({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Gs.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],u=0;u<a.length;u++){var c=a[u].effect;c!==null&&c.target===t&&c.pseudoElement===n&&r.push(a[u])}return r},Gs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function tv(t){return{name:t,group:new Gs("group",t),imagePair:new Gs("image-pair",t),old:new Gs("old",t),new:new Gs("new",t)}}function hi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}hi.prototype.addEventListener=function(t,n,a){var r=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(nv(c,t,n,a)===-1){var g=this,E=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(E=function(I){g.removeEventListener(t,n,a),typeof n=="function"?n.call(this,I):n.handleEvent(I)}),r!==null&&(u=g.removeEventListener.bind(g,t,n,a),r.addEventListener("abort",u,{once:!0}),u=r.removeEventListener.bind(r,"abort",u)),r=zr(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:E,cleanup:u}),m(this._fragmentFiber.child,!1,sE,t,E,r)}this._eventListeners=c}};function sE(t,n,a,r){return S(t).addEventListener(n,a,r),!1}hi.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=nv(r,t,n,a),n!==-1)){var u=r[n];a=u.attachedListener;var c=u.cleanup;u=zr(u.optionsOrUseCapture),m(this._fragmentFiber.child,!1,rE,t,a,u),r.splice(n,1),c!==null&&c()}};function rE(t,n,a,r){return S(t).removeEventListener(n,a,r),!1}function zr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function ev(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function nv(t,n,a,r){if(t.length===0)return-1;r=ev(r);for(var u=0;u<t.length;u++){var c=t[u];if(c.type===n&&c.listener===a&&ev(c.optionsOrUseCapture)===r)return u}return-1}hi.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var c=a[u];r.addEventListener(c.type,c.attachedListener,zr(c.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(u=0;u<a.length;u++)c=a[u],r.removeEventListener(c.type,c.attachedListener,zr(c.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},hi.prototype.focus=function(t){m(this._fragmentFiber.child,!0,iv,t,void 0,void 0)};function iv(t,n){return t.tag===6?!1:(t=S(t),vE(t,n))}hi.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,pd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!iv(n[a],t);a--);};function pd(t,n){return n.push(t),!1}hi.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=S(t),t=ol(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,oE,t,void 0,void 0))};function oE(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}hi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,lE,t,void 0,void 0)};function lE(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}hi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,uE,t,void 0,void 0);for(var a=n=0;a<Oi.length;a++){var r=Oi[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Oi[n++]=r}Oi.length=n}};function uE(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var Oi=[],md=!1;function cE(t,n,a){Oi.push({fragmentInstance:t,observer:n,instance:a}),md||(md=!0,yE(function(){md=!1;var r=Oi;Oi=[];for(var u=0;u<r.length;u++){var c=r[u];c.observer.unobserve(c.instance)}}))}hi.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,fE,t,void 0,void 0),t};function fE(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}hi.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},hi.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,pd,a,void 0,void 0);var r=S(n);if(a.length===0){if(a=r,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=r=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=S(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),u=S(a[a.length-1]);var c=M(this._fragmentFiber)?n.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=n.compareDocumentPosition(t),E=u.compareDocumentPosition(t),I=g&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=r&&c&&g&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||c&&u===t||I||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!c&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||hE(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function hE(t,n,a,r,u){var c=dn(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=u.ownerDocument,u===c||u===c.documentElement||u===c.body;t:{for(c=n,n=x(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=O(a,c,z),n===null?n=!1:(m(n,!0,P,c,a),c=y,y=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===r)&&(n=O(r,c,z),n===null?n=!1:(m(n,!0,U,c,r),c=y,B=y=null,n=c!==null)),n):!1}function av(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}hi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];m(this._fragmentFiber.child,!1,pd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=T(this._fragmentFiber);if(r=a?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=S(r),av(t,a);return}if(r=S(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var u=n[r];u.tag===6?(u=S(u),av(u,a)):S(u).scrollIntoView(t),r+=a?-1:1}};function dE(t,n){return t=S(t),sv(t,n),!1}function sv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function rv(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.addEventListener(u.type,u.attachedListener,zr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var g=0,E=0;E<Oi.length;E++){var I=Oi[E];(I.fragmentInstance!==n||I.observer!==c||I.instance!==t)&&(Oi[g++]=I)}Oi.length=g,c.observe(t)}),sv(t,n))}function pE(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.removeEventListener(u.type,u.attachedListener,zr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?cE(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function gd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":gd(a),Re(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function mE(t,n,a,r){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Zt])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=bi(t.nextSibling),t===null)break}return null}function gE(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=bi(t.nextSibling),t===null))return null;return t}function ov(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=bi(t.nextSibling),t===null))return null;return t}function _d(t){return t.data==="$?"||t.data==="$~"}function vd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function _E(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function bi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var yd=null;function lv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return bi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function uv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function vE(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function yE(t){Z0(function(){Z0(function(n){return t(n)})})}function cv(t,n,a){switch(n=ol(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function fv(t,n,a){for(var r in a){var u=a[r];a.hasOwnProperty(r)&&u!=null&&Ge(t,n,r,null,WM,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===ki&&(t.onclick=null),Re(t)}function xd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Re(t)}var Ai=new Map,hv=new Set;function ll(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ya=Lt.d;Lt.d={f:xE,r:SE,D:ME,C:EE,L:TE,m:bE,X:RE,S:AE,M:CE};function xE(){var t=ya.f(),n=ku();return t||n}function SE(t){var n=ii(t);n!==null&&n.tag===5&&n.type==="form"?p_(n):ya.r(t)}var Ir=typeof document>"u"?null:document;function dv(t,n,a){var r=Ir;if(r&&typeof n=="string"&&n){var u=vi(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),hv.has(u)||(hv.add(u),t={rel:t,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),Rn(n,"link",t),de(n),r.head.appendChild(n)))}}function ME(t){ya.D(t),dv("dns-prefetch",t,null)}function EE(t,n){ya.C(t,n),dv("preconnect",t,n)}function TE(t,n,a){ya.L(t,n,a);var r=Ir;if(r&&t&&n){var u='link[rel="preload"][as="'+vi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+vi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+vi(a.imageSizes)+'"]')):u+='[href="'+vi(t)+'"]';var c=u;switch(n){case"style":c=Br(t);break;case"script":c=Fr(t)}if(!(Ai.has(c)||(t=L({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Ai.set(c,t),r.querySelector(u)!==null||n==="style"&&r.querySelector(ul(c))||n==="script"&&r.querySelector(cl(c))))){var g=r.createElement("link");Rn(g,"link",t),n==="style"&&(g[qn]=!0,g.onload=g.onerror=function(){ai(g)}),de(g),r.head.appendChild(g)}}}function bE(t,n){ya.m(t,n);var a=Ir;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+vi(r)+'"][href="'+vi(t)+'"]',c=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Fr(t)}if(!Ai.has(c)&&(t=L({rel:"modulepreload",href:t},n),Ai.set(c,t),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(cl(c)))return}r=a.createElement("link"),Rn(r,"link",t),de(r),a.head.appendChild(r)}}}function AE(t,n,a){ya.S(t,n,a);var r=Ir;if(r&&t){var u=_i(r).hoistableStyles,c=Br(t);n=n||"default";var g=u.get(c);if(!g){var E={loading:0,preload:null};if(g=r.querySelector(ul(c)))E.loading=5;else{t=L({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Ai.get(c))&&Sd(t,a);var I=g=r.createElement("link");de(I),Rn(I,"link",t),I._p=new Promise(function(Q,ot){I.onload=Q,I.onerror=ot}),I.addEventListener("load",function(){E.loading|=1}),I.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Qu(g,n,r)}g={type:"stylesheet",instance:g,count:1,state:E},u.set(c,g)}}}function RE(t,n){ya.X(t,n);var a=Ir;if(a&&t){var r=_i(a).hoistableScripts,u=Fr(t),c=r.get(u);c||(c=a.querySelector(cl(u)),c||(t=L({src:t,async:!0},n),(n=Ai.get(u))&&Md(t,n),c=a.createElement("script"),de(c),Rn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(u,c))}}function CE(t,n){ya.M(t,n);var a=Ir;if(a&&t){var r=_i(a).hoistableScripts,u=Fr(t),c=r.get(u);c||(c=a.querySelector(cl(u)),c||(t=L({src:t,async:!0,type:"module"},n),(n=Ai.get(u))&&Md(t,n),c=a.createElement("script"),de(c),Rn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(u,c))}}function pv(t,n,a,r){var u=(u=N.current)?ll(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Br(a.href),n=_i(u).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Br(a.href);var c=_i(u).hoistableStyles,g=c.get(t);if(g||(u=u.ownerDocument||u,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,g),(c=u.querySelector(ul(t)))?c._p||(g.instance=c,g.state.loading=5):(c=Ai.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ai.set(t,c)),wE(u,t,c,g.state))),n&&r===null)throw Error(s(528,""));return g}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Fr(a),n=_i(u).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Br(t){return'href="'+vi(t)+'"'}function ul(t){return'link[rel="stylesheet"]['+t+"]"}function mv(t){return L({},t,{"data-precedence":t.precedence,precedence:null})}function wE(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[qn]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[qn]=!0,n.onload=n.onerror=ai.bind(null,n),Rn(n,"link",a),de(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Fr(t){return'[src="'+vi(t)+'"]'}function cl(t){return"script[async]"+t}function gv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+vi(a.href)+'"]');if(r)return n.instance=r,de(r),r;var u=L({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),de(r),Rn(r,"style",u),Qu(r,a.precedence,t),n.instance=r;case"stylesheet":u=Br(a.href);var c=t.querySelector(ul(u));if(c)return n.state.loading|=4,n.instance=c,de(c),c;r=mv(a),(u=Ai.get(u))&&Sd(r,u),c=(t.ownerDocument||t).createElement("link"),de(c);var g=c;return g._p=new Promise(function(E,I){g.onload=E,g.onerror=I}),Rn(c,"link",r),n.state.loading|=4,Qu(c,a.precedence,t),n.instance=c;case"script":return c=Fr(a.src),(u=t.querySelector(cl(c)))?(n.instance=u,de(u),u):(r=a,(u=Ai.get(c))&&(r=L({},a),Md(r,u)),t=t.ownerDocument||t,u=t.createElement("script"),de(u),Rn(u,"link",r),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Qu(r,a.precedence,t));return n.instance}function Qu(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,c=u,g=0;g<r.length;g++){var E=r[g];if(E.dataset.precedence===n)c=E;else if(c!==u)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Sd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Md(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Ju=null;function _v(t,n,a){if(Ju===null){var r=new Map,u=Ju=new Map;u.set(a,r)}else u=Ju,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var c=a[u];if(!(c[Zt]||c[te]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var g=c.getAttribute(n)||"";g=t+g;var E=r.get(g);E?E.push(c):r.set(g,[c])}}return r}function Ed(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function DE(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function vv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function yv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function xv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Sv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=xv(n),t.suspenseyImages.push(n)),t=NE.bind(t),n.decode().then(t,t))}function UE(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Br(r.href),c=n.querySelector(ul(u));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=fl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,de(c);return}c=n.ownerDocument||n,r=mv(r),(u=Ai.get(u))&&Sd(r,u),c=c.createElement("link"),de(c);var g=c;g._p=new Promise(function(E,I){g.onload=E,g.onerror=I}),Rn(c,"link",r),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=fl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var $u=0;function LE(t,n){return t.stylesheets&&t.count===0&&ec(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&ec(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&$u===0&&($u=62500*KM());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&ec(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>$u?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function Mv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)ec(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function fl(){this.count--,Mv(this)}function NE(){this.imgCount--,Mv(this)}var tc=null;function ec(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,tc=new Map,n.forEach(OE,t),tc=null,fl.call(t))}function OE(t,n){if(!(n.state.loading&4)){var a=tc.get(t);if(a)var r=a.get(null);else{a=new Map,tc.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<u.length;c++){var g=u[c];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(a.set(g.dataset.precedence,g),r=g)}r&&a.set(null,r)}u=n.instance,g=u.getAttribute("data-precedence"),c=a.get(g)||r,c===r&&a.set(null,u),a.set(g,u),this.count++,r=fl.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),c?c.parentNode.insertBefore(u,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Hr={$$typeof:q,Provider:null,Consumer:null,_currentValue:Ce,_currentValue2:Ce,_threadCount:0};function PE(t,n,a,r,u,c,g,E,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ao(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ao(0),this.hiddenUpdates=Ao(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=c,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function Ev(t,n,a,r,u,c,g,E,I,Q,ot,mt){return t=new PE(t,n,a,g,I,Q,ot,mt,E),n=1,c===!0&&(n|=24),c=jn(3,null,null,n),t.current=c,c.stateNode=t,n=Bf(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:r,isDehydrated:a,cache:n},Vf(c),t}function Tv(t){return t?(t=hr,t):hr}function bv(t,n,a,r,u,c){u=Tv(u),r.context===null?r.context=u:r.pendingContext=u,r=Xa(n),r.payload={element:a},c=c===void 0?null:c,c!==null&&(r.callback=c),a=ka(t,r,n),a!==null&&(Qn(a,t,n),Vo(a,t,n))}function Av(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Td(t,n){Av(t,n),(t=t.alternate)&&Av(t,n)}function Rv(t){if(t.tag===13||t.tag===31){var n=Ts(t,67108864);n!==null&&Qn(n,t,67108864),Td(t,67108864)}}function Cv(t){if(t.tag===13||t.tag===31){var n=fi();n=Rt(n);var a=Ts(t,n);a!==null&&Qn(a,t,n),Td(t,n)}}var Gr=!0;function zE(t,n,a,r){var u=Ct.T;Ct.T=null;var c=Lt.p;try{Lt.p=2,bd(t,n,a,r)}finally{Lt.p=c,Ct.T=u}}function IE(t,n,a,r){var u=Ct.T;Ct.T=null;var c=Lt.p;try{Lt.p=8,bd(t,n,a,r)}finally{Lt.p=c,Ct.T=u}}function bd(t,n,a,r){if(Gr){var u=Ad(r);if(u===null)rd(t,n,r,nc,a),Dv(t,r);else if(FE(u,t,n,a,r))r.stopPropagation();else if(Dv(t,r),n&4&&-1<BE.indexOf(t)){for(;u!==null;){var c=ii(u);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var g=Xi(c.pendingLanes);if(g!==0){var E=c;for(E.pendingLanes|=2,E.entangledLanes|=2;g;){var I=1<<31-Je(g);E.entanglements[1]|=I,g&=~I}ta(c),(Pe&6)===0&&(Gu=V()+500,al(0))}}break;case 31:case 13:E=Ts(c,2),E!==null&&Qn(E,c,2),ku(),Td(c,2)}if(c=Ad(r),c===null&&rd(t,n,r,nc,a),c===u)break;u=c}u!==null&&r.stopPropagation()}else rd(t,n,r,null,a)}}function Ad(t){return t=ff(t),Rd(t)}var nc=null;function Rd(t){if(nc=null,t=dn(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return nc=t,null}function wv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ut()){case ut:return 2;case gt:return 8;case Et:case wt:return 32;case Wt:return 268435456;default:return 32}default:return 32}}var Cd=!1,ns=null,is=null,as=null,hl=new Map,dl=new Map,ss=[],BE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Dv(t,n){switch(t){case"focusin":case"focusout":ns=null;break;case"dragenter":case"dragleave":is=null;break;case"mouseover":case"mouseout":as=null;break;case"pointerover":case"pointerout":hl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":dl.delete(n.pointerId)}}function pl(t,n,a,r,u,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:c,targetContainers:[u]},n!==null&&(n=ii(n),n!==null&&Rv(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function FE(t,n,a,r,u){switch(n){case"focusin":return ns=pl(ns,t,n,a,r,u),!0;case"dragenter":return is=pl(is,t,n,a,r,u),!0;case"mouseover":return as=pl(as,t,n,a,r,u),!0;case"pointerover":var c=u.pointerId;return hl.set(c,pl(hl.get(c)||null,t,n,a,r,u)),!0;case"gotpointercapture":return c=u.pointerId,dl.set(c,pl(dl.get(c)||null,t,n,a,r,u)),!0}return!1}function Uv(t){var n=dn(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Qt(t.priority,function(){Cv(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Qt(t.priority,function(){Cv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ic(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Ad(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);cf=r,a.target.dispatchEvent(r),cf=null}else return n=ii(a),n!==null&&Rv(n),t.blockedOn=a,!1;n.shift()}return!0}function Lv(t,n,a){ic(t)&&a.delete(n)}function HE(){Cd=!1,ns!==null&&ic(ns)&&(ns=null),is!==null&&ic(is)&&(is=null),as!==null&&ic(as)&&(as=null),hl.forEach(Lv),dl.forEach(Lv)}function ac(t,n){t.blockedOn===n&&(t.blockedOn=null,Cd||(Cd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,HE)))}var sc=null;function Nv(t){sc!==t&&(sc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){sc===t&&(sc=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],u=t[n+2];if(typeof r!="function"){if(Rd(r||a)===null)continue;break}var c=ii(a);c!==null&&(t.splice(n,3),n-=3,uh(c,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function Vr(t){function n(I){return ac(I,t)}ns!==null&&ac(ns,t),is!==null&&ac(is,t),as!==null&&ac(as,t),hl.forEach(n),dl.forEach(n);for(var a=0;a<ss.length;a++){var r=ss[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<ss.length&&(a=ss[0],a.blockedOn===null);)Uv(a),a.blockedOn===null&&ss.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],c=a[r+1],g=u[Gt]||null;if(typeof c=="function")g||Nv(a);else if(g){var E=null;if(c&&c.hasAttribute("formAction")){if(u=c,g=c[Gt]||null)E=g.formAction;else if(Rd(u)!==null)continue}else E=g.action;typeof E=="function"?a[r+1]=E:(a.splice(r,3),r-=3),Nv(a)}}}function Ov(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(g){return u=g})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function wd(t){this._internalRoot=t}rc.prototype.render=wd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=fi();bv(a,r,t,n,null,null)},rc.prototype.unmount=wd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;bv(t.current,2,null,t,null,null),ku(),n[xe]=null}};function rc(t){this._internalRoot=t}rc.prototype.unstable_scheduleHydration=function(t){if(t){var n=Kt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<ss.length&&n!==0&&n<ss[a].priority;a++);ss.splice(a,0,t),a===0&&Uv(t)}};var Pv=e.version;if(Pv!=="19.3.1")throw Error(s(527,Pv,"19.3.1"));Lt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=_(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var GE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ct,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var oc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!oc.isDisabled&&oc.supportsFiber)try{he=oc.inject(GE),_e=oc}catch{}}return gl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",u=T_,c=b_,g=A_;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(g=n.onRecoverableError)),n=Ev(t,1,!1,null,null,a,r,null,u,c,g,Ov),t[xe]=n.current,sd(t),new wd(n)},gl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,u="",c=T_,g=b_,E=A_,I=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(g=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=Ev(t,1,!0,n,a??null,r,u,I,c,g,E,Ov),n.context=Tv(null),a=n.current,r=fi(),r=Rt(r),u=Xa(r),u.callback=null,ka(a,u,r),a=r,n.current.lanes=a,C(n,a),ta(n),t[xe]=n.current,sd(t),new rc(n)},gl.version="19.3.1",gl}var Yv;function QE(){if(Yv)return Ld.exports;Yv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Ld.exports=KE(),Ld.exports}var JE=QE();function Qc(){return Date.now().toString(36)+Math.random().toString(36).slice(2,8)}function dm(o,e,i){return`${o}|${e}|${i}`}function Dl(o,e){return o.name||`X${e+1}`}function Ul(o,e){return o.name||`Y${e+1}`}function ds(o,e){return o.name||`Z${e+1}`}function zd(o,e,i){return Object.keys(o.cells).some(s=>s.split("|")[e]===i)}function pm(o,e,i){return Object.fromEntries(Object.entries(o).filter(([s])=>s.split("|")[e]!==i))}function vx(o){return{...o,rows:[...o.rows,{id:Qc()}]}}function yx(o){return{...o,columns:[...o.columns,{id:Qc(),name:""}]}}function Ll(o){return{...o,layers:[...o.layers,{id:Qc(),name:""}]}}function $E(o,e){return{...o,rows:o.rows.filter(i=>i.id!==e),cells:pm(o.cells,0,e)}}function tT(o,e){return{...o,columns:o.columns.filter(i=>i.id!==e),cells:pm(o.cells,1,e)}}function eT(o,e){return{...o,layers:o.layers.filter(i=>i.id!==e),cells:pm(o.cells,2,e)}}function qv(o,e,i){return{...o,columns:o.columns.map(s=>s.id===e?{...s,name:i}:s)}}function nT(o,e,i){return{...o,axisNames:{...o.axisNames,[e]:i}}}function jv(o,e,i){return{...o,rows:o.rows.map(s=>s.id===e?{...s,name:i}:s)}}function iT(o,e,i){return{...o,layers:o.layers.map(s=>s.id===e?{...s,name:i}:s)}}function xx(o,e,i){const{[e]:s,...l}=o.cells;return i!==""&&(l[e]=i),{...o,cells:l}}function Wv(){let o={columns:[],rows:[],layers:[],cells:{}};for(let e=0;e<3;e++)o=Ll(vx(yx(o)));return o}const Sx="cubrix",Pl="tables",Mx="cube",aT="main";let Zv;const xp=new BroadcastChannel(Sx);function sT(o){return xp.addEventListener("message",o),()=>xp.removeEventListener("message",o)}function Ex(){return Zv??(Zv=new Promise((o,e)=>{const i=indexedDB.open(Sx,1);i.onupgradeneeded=()=>i.result.createObjectStore(Pl),i.onsuccess=()=>o(i.result),i.onerror=()=>e(i.error)})),Zv}async function Kv(o){const e=await Ex();return new Promise((i,s)=>{const l=e.transaction(Pl).objectStore(Pl).get(o);l.onsuccess=()=>i(l.result),l.onerror=()=>s(l.error)})}function rT(o){var s;let e={columns:o.columns,rows:o.rows.map(({id:l})=>({id:l})),layers:[],cells:{}};e=Ll(Ll(Ll(e)));const i=((s=e.layers[0])==null?void 0:s.id)??Qc();for(const l of o.rows)for(const[f,h]of Object.entries(l.cells))h!==""&&(e.cells[dm(l.id,f,i)]=h);return e}async function Qv(){const o=await Kv(Mx);if(o)return o;const e=await Kv(aT);return e&&rT(e)}async function oT(o){const e=await Ex();return new Promise((i,s)=>{const l=e.transaction(Pl,"readwrite");l.objectStore(Pl).put(o,Mx),l.oncomplete=()=>{xp.postMessage("saved"),i()},l.onabort=()=>s(l.error)})}const lT=[{axis:"x",title:"X축 →",hint:"예: 제품"},{axis:"y",title:"Y축 ↓",hint:"예: 지역"},{axis:"z",title:"Z축 ↗",hint:"예: 월"}];function Tx({table:o,onChange:e}){return ft.jsx("div",{className:"axis-names",children:lT.map(({axis:i,title:s,hint:l})=>{var f;return ft.jsxs("label",{className:`axis-${i}`,children:[ft.jsx("b",{children:s}),ft.jsx("input",{value:((f=o.axisNames)==null?void 0:f[i])??"",placeholder:l,onChange:h=>e(nT(o,i,h.target.value))})]},i)})})}const uT=60,cT=350,Jv=1.25,fT=200,hT=16;function dT(o,e){const i=ze.useRef(e);i.current=e,ze.useEffect(()=>{const s=o.current;if(!s)return;let l=0,f=0,h=0,d=0;function p(x){if(!x.ctrlKey)return;x.preventDefault();const M=performance.now();M-h>fT&&(l=0),h=M,!(M<f)&&(l+=x.deltaY*(x.deltaMode===WheelEvent.DOM_DELTA_PIXEL?1:hT),!(Math.abs(l)<uT)&&(i.current(l<0?1:-1),l=0,f=performance.now()+cT))}function _(x){const[M,T]=[x.touches[0],x.touches[1]];return Math.hypot(M.clientX-T.clientX,M.clientY-T.clientY)}function v(x){d=x.touches.length===2?_(x):0}function m(x){if(x.touches.length!==2||(x.preventDefault(),!d))return;const M=_(x)/d;M<Jv&&M>1/Jv||(i.current(M>1?1:-1),d=0)}return s.addEventListener("wheel",p,{passive:!1}),s.addEventListener("touchstart",v,{passive:!0}),s.addEventListener("touchmove",m,{passive:!1}),()=>{s.removeEventListener("wheel",p),s.removeEventListener("touchstart",v),s.removeEventListener("touchmove",m)}},[o])}const Id=-1,Bd=-1,$v=6;function pT({table:o,onChange:e}){var U;const i=ze.useRef(null),s=ze.useRef(""),[l,f]=ze.useState(""),h=Math.max(0,o.layers.findIndex(z=>z.id===l)),d=o.layers[h],p=o.layers.length,_=Array.from({length:Math.min(p-1-h,$v)},(z,O)=>h+O+1),v=ze.useRef(null),m=ze.useRef(null),x=ze.useRef(void 0),[M,T]=ze.useState();function R(z){var H,D;const O=o.layers[h+z];if(!O)return;const L=document.activeElement;L instanceof HTMLElement&&((H=i.current)!=null&&H.contains(L))&&((D=m.current)!=null&&D.contains(L)&&(x.current=L.dataset.cell),L instanceof HTMLInputElement&&L.blur()),z===1&&S(),T(z===1?"in":"out"),f(O.id)}dT(v,R);function S(){const z=m.current;if(!z||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const O=z.cloneNode(!0);O.className="front ghost",O.inert=!0,O.setAttribute("aria-hidden","true"),O.querySelectorAll("[data-cell]").forEach(L=>L.removeAttribute("data-cell")),O.style.top=`${z.offsetTop}px`,O.style.left=`${z.offsetLeft}px`,z.parentElement.appendChild(O),O.animate([{transform:"scale(1)",opacity:1},{transform:"scale(1.35)",opacity:0}],{duration:300,easing:"ease-in"}).finished.finally(()=>O.remove())}ze.useEffect(()=>{var O,L;const z=x.current;z&&(x.current=void 0,(L=(O=i.current)==null?void 0:O.querySelector(`[data-cell="${z}"]`))==null||L.focus())},[d.id]);function y(z,O){var H;const L=(H=i.current)==null?void 0:H.querySelector(`[data-cell="${z}:${O}"]`);return L?(L.focus(),L.select(),!0):!1}function B(z,O,L,H){if(z.nativeEvent.isComposing||z.keyCode===229||z.altKey||z.ctrlKey||z.metaKey)return;if(z.key==="PageDown"||z.key==="PageUp"){z.preventDefault(),R(z.key==="PageDown"?1:-1);return}const D=z.currentTarget;let A=!1;if(z.key==="Escape")H(s.current);else if(z.key==="Tab")!z.shiftKey&&O!==Id&&L===o.columns.length-1&&(A=y(O+1,Bd));else{if(z.shiftKey&&z.key!=="Enter")return;if(z.key==="Enter")A=y(O+(z.shiftKey?-1:1),L);else if(z.key==="ArrowUp")A=y(O-1,L);else if(z.key==="ArrowDown")A=y(O+1,L);else if(z.key==="ArrowLeft"||z.key==="ArrowRight"){const G=z.key==="ArrowLeft",{selectionStart:st,selectionEnd:nt,value:it}=D,q=st===0&&nt===it.length,F=st===nt&&st===(G?0:it.length);(q||F)&&(A=y(O,L+(G?-1:1)))}}A&&z.preventDefault()}function P(z,O){return!z||window.confirm(`${O}의 내용이 삭제됩니다. 삭제할까요?`)}return ft.jsxs("div",{ref:i,children:[ft.jsx(Tx,{table:o,onChange:e}),ft.jsxs("div",{className:"layer-bar",children:[ft.jsxs("div",{className:"layer-list",role:"group","aria-label":"Z 선택",children:[o.layers.map((z,O)=>ft.jsx("button",{type:"button",className:"chip","aria-pressed":z.id===d.id,onClick:()=>f(z.id),children:ds(z,O)},z.id)),ft.jsx("button",{type:"button",className:"chip",onClick:()=>{const z=Ll(o);e(z),f(z.layers[z.layers.length-1].id)},children:"+ Z"})]}),ft.jsxs("div",{className:"layer-tools",children:[ft.jsx("input",{"aria-label":"현재 Z 이름",placeholder:`Z${h+1} 이름`,value:d.name,onChange:z=>e(iT(o,d.id,z.target.value))}),ft.jsx("button",{type:"button",disabled:p===1,onClick:()=>{const z=ds(d,h);P(d.name!==""||zd(o,2,d.id),z)&&e(eT(o,d.id))},children:"Z 삭제"})]})]}),ft.jsxs("div",{className:"depth-bar",children:[ft.jsx("button",{type:"button",disabled:h===0,onClick:()=>R(-1),children:"− 이전"}),ft.jsxs("p",{"aria-live":"polite",children:[ft.jsx("span",{children:((U=o.axisNames)==null?void 0:U.z)||"Z"}),ft.jsx("strong",{children:ds(d,h)}),ft.jsxs("span",{children:[h+1," / ",p]})]}),ft.jsx("button",{type:"button",disabled:h===p-1,onClick:()=>R(1),children:"다음 +"}),ft.jsx("small",{children:"표 위에서 Ctrl+휠 또는 두 손가락으로 확대하면 다음 층으로 들어감"})]}),ft.jsx("div",{className:"table-scroll",ref:v,children:ft.jsxs("div",{className:"cube",style:{"--depth":Math.min(p-1,$v)},children:[_.map((z,O)=>({layer:o.layers[z],layerIndex:z,depth:O+1})).reverse().map(({layer:z,layerIndex:O,depth:L})=>ft.jsx("button",{type:"button",className:"sheet",style:{"--level":L},"aria-label":`${ds(z,O)}을 앞으로`,tabIndex:-1,onClick:()=>f(z.id),children:ft.jsx("span",{children:ds(z,O)})},z.id)),ft.jsx("div",{ref:m,className:M?`front arrive-${M}`:"front",children:ft.jsxs("table",{children:[ft.jsx("thead",{children:ft.jsxs("tr",{children:[ft.jsx("th",{className:"row-head",scope:"col","aria-label":"Y 이름"}),o.columns.map((z,O)=>ft.jsx("th",{scope:"col",children:ft.jsxs("div",{className:"column-head",children:[ft.jsx("input",{"data-cell":`${Id}:${O}`,"aria-label":`X${O+1} 이름`,placeholder:`X${O+1}`,value:z.name,onFocus:()=>s.current=z.name,onChange:L=>e(qv(o,z.id,L.target.value)),onKeyDown:L=>B(L,Id,O,H=>e(qv(o,z.id,H)))}),ft.jsx("button",{type:"button",className:"remove","aria-label":`${Dl(z,O)} 삭제`,title:"X 삭제",disabled:o.columns.length===1,onClick:()=>{const L=z.name!==""||zd(o,1,z.id);P(L,Dl(z,O))&&e(tT(o,z.id))},children:"×"})]})},z.id)),ft.jsx("th",{className:"add-column",children:ft.jsx("button",{type:"button","aria-label":"X 추가",title:"X 추가",onClick:()=>e(yx(o)),children:"+X"})})]})}),ft.jsx("tbody",{children:o.rows.map((z,O)=>ft.jsxs("tr",{children:[ft.jsx("th",{className:"row-head",scope:"row",children:ft.jsxs("div",{className:"column-head",children:[ft.jsx("input",{"data-cell":`${O}:${Bd}`,"aria-label":`Y${O+1} 이름`,placeholder:`Y${O+1}`,value:z.name??"",onFocus:()=>s.current=z.name??"",onChange:L=>e(jv(o,z.id,L.target.value)),onKeyDown:L=>B(L,O,Bd,H=>e(jv(o,z.id,H)))}),ft.jsx("button",{type:"button",className:"remove","aria-label":`${Ul(z,O)} 삭제`,title:"Y 삭제",disabled:o.rows.length===1,onClick:()=>{const L=!!z.name||zd(o,0,z.id);P(L,Ul(z,O))&&e($E(o,z.id))},children:"×"})]})}),o.columns.map((L,H)=>{const D=dm(z.id,L.id,d.id),A=o.cells[D]??"",G=st=>e(xx(o,D,st));return ft.jsx("td",{children:ft.jsx("input",{"data-cell":`${O}:${H}`,"aria-label":`${ds(d,h)} ${Ul(z,O)} ${Dl(L,H)}`,value:A,onFocus:()=>s.current=A,onChange:st=>G(st.target.value),onKeyDown:st=>B(st,O,H,G)})},`${d.id}:${L.id}`)}),ft.jsx("td",{className:"add-column"})]},z.id))})]})},d.id)]})}),ft.jsx("button",{type:"button",className:"add-row",onClick:()=>e(vx(o)),children:"+ Y"})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const mm="170",uo={ROTATE:0,DOLLY:1,PAN:2},oo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},mT=0,ty=1,gT=2,bx=1,_T=2,ba=3,vs=0,ei=1,Aa=2,gs=0,co=1,ey=2,ny=3,iy=4,vT=5,Zs=100,yT=101,xT=102,ST=103,MT=104,ET=200,TT=201,bT=202,AT=203,Sp=204,Mp=205,RT=206,CT=207,wT=208,DT=209,UT=210,LT=211,NT=212,OT=213,PT=214,Ep=0,Tp=1,bp=2,mo=3,Ap=4,Rp=5,Cp=6,wp=7,Ax=0,zT=1,IT=2,_s=0,BT=1,FT=2,HT=3,GT=4,VT=5,XT=6,kT=7,Rx=300,go=301,_o=302,Dp=303,Up=304,Jc=306,Lp=1e3,Qs=1001,Np=1002,Hi=1003,YT=1004,lc=1005,na=1006,Fd=1007,Js=1008,Ua=1009,Cx=1010,wx=1011,zl=1012,gm=1013,$s=1014,Ra=1015,Bl=1016,_m=1017,vm=1018,vo=1020,Dx=35902,Ux=1021,Lx=1022,Fi=1023,Nx=1024,Ox=1025,fo=1026,yo=1027,Px=1028,ym=1029,zx=1030,xm=1031,Sm=1033,Hc=33776,Gc=33777,Vc=33778,Xc=33779,Op=35840,Pp=35841,zp=35842,Ip=35843,Bp=36196,Fp=37492,Hp=37496,Gp=37808,Vp=37809,Xp=37810,kp=37811,Yp=37812,qp=37813,jp=37814,Wp=37815,Zp=37816,Kp=37817,Qp=37818,Jp=37819,$p=37820,tm=37821,kc=36492,em=36494,nm=36495,Ix=36283,im=36284,am=36285,sm=36286,qT=3200,jT=3201,Bx=0,WT=1,ms="",ti="srgb",So="srgb-linear",$c="linear",ke="srgb",Xr=7680,ay=519,ZT=512,KT=513,QT=514,Fx=515,JT=516,$T=517,tb=518,eb=519,rm=35044,sy="300 es",Ca=2e3,qc=2001;class nr{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){if(this._listeners===void 0)return;const l=this._listeners[e];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let f=0,h=l.length;f<h;f++)l[f].call(this,e);e.target=null}}}const Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ry=1234567;const ho=Math.PI/180,Il=180/Math.PI;function wa(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Ln[o&255]+Ln[o>>8&255]+Ln[o>>16&255]+Ln[o>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[i&63|128]+Ln[i>>8&255]+"-"+Ln[i>>16&255]+Ln[i>>24&255]+Ln[s&255]+Ln[s>>8&255]+Ln[s>>16&255]+Ln[s>>24&255]).toLowerCase()}function On(o,e,i){return Math.max(e,Math.min(i,o))}function Mm(o,e){return(o%e+e)%e}function nb(o,e,i,s,l){return s+(o-e)*(l-s)/(i-e)}function ib(o,e,i){return o!==e?(i-o)/(e-o):0}function Nl(o,e,i){return(1-i)*o+i*e}function ab(o,e,i,s){return Nl(o,e,1-Math.exp(-i*s))}function sb(o,e=1){return e-Math.abs(Mm(o,e*2)-e)}function rb(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function ob(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function lb(o,e){return o+Math.floor(Math.random()*(e-o+1))}function ub(o,e){return o+Math.random()*(e-o)}function cb(o){return o*(.5-Math.random())}function fb(o){o!==void 0&&(ry=o);let e=ry+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function hb(o){return o*ho}function db(o){return o*Il}function pb(o){return(o&o-1)===0&&o!==0}function mb(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function gb(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function _b(o,e,i,s,l){const f=Math.cos,h=Math.sin,d=f(i/2),p=h(i/2),_=f((e+s)/2),v=h((e+s)/2),m=f((e-s)/2),x=h((e-s)/2),M=f((s-e)/2),T=h((s-e)/2);switch(l){case"XYX":o.set(d*v,p*m,p*x,d*_);break;case"YZY":o.set(p*x,d*v,p*m,d*_);break;case"ZXZ":o.set(p*m,p*x,d*v,d*_);break;case"XZX":o.set(d*v,p*T,p*M,d*_);break;case"YXY":o.set(p*M,d*v,p*T,d*_);break;case"ZYZ":o.set(p*T,p*M,d*v,d*_);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function Bi(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Ve(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Al={DEG2RAD:ho,RAD2DEG:Il,generateUUID:wa,clamp:On,euclideanModulo:Mm,mapLinear:nb,inverseLerp:ib,lerp:Nl,damp:ab,pingpong:sb,smoothstep:rb,smootherstep:ob,randInt:lb,randFloat:ub,randFloatSpread:cb,seededRandom:fb,degToRad:hb,radToDeg:db,isPowerOfTwo:pb,ceilPowerOfTwo:mb,floorPowerOfTwo:gb,setQuaternionFromProperEuler:_b,normalize:Ve,denormalize:Bi};class ae{constructor(e=0,i=0){ae.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(On(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*s-h*l+e.x,this.y=f*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ge{constructor(e,i,s,l,f,h,d,p,_){ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,h,d,p,_)}set(e,i,s,l,f,h,d,p,_){const v=this.elements;return v[0]=e,v[1]=l,v[2]=d,v[3]=i,v[4]=f,v[5]=p,v[6]=s,v[7]=h,v[8]=_,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,h=s[0],d=s[3],p=s[6],_=s[1],v=s[4],m=s[7],x=s[2],M=s[5],T=s[8],R=l[0],S=l[3],y=l[6],B=l[1],P=l[4],U=l[7],z=l[2],O=l[5],L=l[8];return f[0]=h*R+d*B+p*z,f[3]=h*S+d*P+p*O,f[6]=h*y+d*U+p*L,f[1]=_*R+v*B+m*z,f[4]=_*S+v*P+m*O,f[7]=_*y+v*U+m*L,f[2]=x*R+M*B+T*z,f[5]=x*S+M*P+T*O,f[8]=x*y+M*U+T*L,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],_=e[7],v=e[8];return i*h*v-i*d*_-s*f*v+s*d*p+l*f*_-l*h*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],_=e[7],v=e[8],m=v*h-d*_,x=d*p-v*f,M=_*f-h*p,T=i*m+s*x+l*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/T;return e[0]=m*R,e[1]=(l*_-v*s)*R,e[2]=(d*s-l*h)*R,e[3]=x*R,e[4]=(v*i-l*p)*R,e[5]=(l*f-d*i)*R,e[6]=M*R,e[7]=(s*p-_*i)*R,e[8]=(h*i-s*f)*R,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,f,h,d){const p=Math.cos(f),_=Math.sin(f);return this.set(s*p,s*_,-s*(p*h+_*d)+h+e,-l*_,l*p,-l*(-_*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Hd.makeScale(e,i)),this}rotate(e){return this.premultiply(Hd.makeRotation(-e)),this}translate(e,i){return this.premultiply(Hd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Hd=new ge;function Hx(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function jc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function vb(){const o=jc("canvas");return o.style.display="block",o}const oy={};function Rl(o){o in oy||(oy[o]=!0,console.warn(o))}function yb(o,e,i){return new Promise(function(s,l){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}function xb(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Sb(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ue={enabled:!0,workingColorSpace:So,spaces:{},convert:function(o,e,i){return this.enabled===!1||e===i||!e||!i||(this.spaces[e].transfer===ke&&(o.r=Da(o.r),o.g=Da(o.g),o.b=Da(o.b)),this.spaces[e].primaries!==this.spaces[i].primaries&&(o.applyMatrix3(this.spaces[e].toXYZ),o.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===ke&&(o.r=po(o.r),o.g=po(o.g),o.b=po(o.b))),o},fromWorkingColorSpace:function(o,e){return this.convert(o,this.workingColorSpace,e)},toWorkingColorSpace:function(o,e){return this.convert(o,e,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===ms?$c:this.spaces[o].transfer},getLuminanceCoefficients:function(o,e=this.workingColorSpace){return o.fromArray(this.spaces[e].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,e,i){return o.copy(this.spaces[e].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}};function Da(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function po(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}const ly=[.64,.33,.3,.6,.15,.06],uy=[.2126,.7152,.0722],cy=[.3127,.329],fy=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hy=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ue.define({[So]:{primaries:ly,whitePoint:cy,transfer:$c,toXYZ:fy,fromXYZ:hy,luminanceCoefficients:uy,workingColorSpaceConfig:{unpackColorSpace:ti},outputColorSpaceConfig:{drawingBufferColorSpace:ti}},[ti]:{primaries:ly,whitePoint:cy,transfer:ke,toXYZ:fy,fromXYZ:hy,luminanceCoefficients:uy,outputColorSpaceConfig:{drawingBufferColorSpace:ti}}});let kr;class Mb{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{kr===void 0&&(kr=jc("canvas")),kr.width=e.width,kr.height=e.height;const s=kr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=kr}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=jc("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),f=l.data;for(let h=0;h<f.length;h++)f[h]=Da(f[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Da(i[s]/255)*255):i[s]=Da(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Eb=0;class Gx{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Eb++}),this.uuid=wa(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?f.push(Gd(l[h].image)):f.push(Gd(l[h]))}else f=Gd(l);s.url=f}return i||(e.images[this.uuid]=s),s}}function Gd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Mb.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Tb=0;class Yn extends nr{constructor(e=Yn.DEFAULT_IMAGE,i=Yn.DEFAULT_MAPPING,s=Qs,l=Qs,f=na,h=Js,d=Fi,p=Ua,_=Yn.DEFAULT_ANISOTROPY,v=ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tb++}),this.uuid=wa(),this.name="",this.source=new Gx(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=f,this.minFilter=h,this.anisotropy=_,this.format=d,this.internalFormat=null,this.type=p,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Lp:e.x=e.x-Math.floor(e.x);break;case Qs:e.x=e.x<0?0:1;break;case Np:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Lp:e.y=e.y-Math.floor(e.y);break;case Qs:e.y=e.y<0?0:1;break;case Np:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=Rx;Yn.DEFAULT_ANISOTROPY=1;class an{constructor(e=0,i=0,s=0,l=1){an.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*f,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*f,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*f,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,f;const p=e.elements,_=p[0],v=p[4],m=p[8],x=p[1],M=p[5],T=p[9],R=p[2],S=p[6],y=p[10];if(Math.abs(v-x)<.01&&Math.abs(m-R)<.01&&Math.abs(T-S)<.01){if(Math.abs(v+x)<.1&&Math.abs(m+R)<.1&&Math.abs(T+S)<.1&&Math.abs(_+M+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const P=(_+1)/2,U=(M+1)/2,z=(y+1)/2,O=(v+x)/4,L=(m+R)/4,H=(T+S)/4;return P>U&&P>z?P<.01?(s=0,l=.707106781,f=.707106781):(s=Math.sqrt(P),l=O/s,f=L/s):U>z?U<.01?(s=.707106781,l=0,f=.707106781):(l=Math.sqrt(U),s=O/l,f=H/l):z<.01?(s=.707106781,l=.707106781,f=0):(f=Math.sqrt(z),s=L/f,l=H/f),this.set(s,l,f,i),this}let B=Math.sqrt((S-T)*(S-T)+(m-R)*(m-R)+(x-v)*(x-v));return Math.abs(B)<.001&&(B=1),this.x=(S-T)/B,this.y=(m-R)/B,this.z=(x-v)/B,this.w=Math.acos((_+M+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this.w=Math.max(e.w,Math.min(i.w,this.w)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this.w=Math.max(e,Math.min(i,this.w)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bb extends nr{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new an(0,0,e,i),this.scissorTest=!1,this.viewport=new an(0,0,e,i);const l={width:e,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:na,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const f=new Yn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);f.flipY=!1,f.generateMipmaps=s.generateMipmaps,f.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,l=e.textures.length;s<l;s++)this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const i=Object.assign({},e.texture.image);return this.texture.source=new Gx(i),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class tr extends bb{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class Vx extends Yn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Hi,this.minFilter=Hi,this.wrapR=Qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ab extends Yn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Hi,this.minFilter=Hi,this.wrapR=Qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class er{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,f,h,d){let p=s[l+0],_=s[l+1],v=s[l+2],m=s[l+3];const x=f[h+0],M=f[h+1],T=f[h+2],R=f[h+3];if(d===0){e[i+0]=p,e[i+1]=_,e[i+2]=v,e[i+3]=m;return}if(d===1){e[i+0]=x,e[i+1]=M,e[i+2]=T,e[i+3]=R;return}if(m!==R||p!==x||_!==M||v!==T){let S=1-d;const y=p*x+_*M+v*T+m*R,B=y>=0?1:-1,P=1-y*y;if(P>Number.EPSILON){const z=Math.sqrt(P),O=Math.atan2(z,y*B);S=Math.sin(S*O)/z,d=Math.sin(d*O)/z}const U=d*B;if(p=p*S+x*U,_=_*S+M*U,v=v*S+T*U,m=m*S+R*U,S===1-d){const z=1/Math.sqrt(p*p+_*_+v*v+m*m);p*=z,_*=z,v*=z,m*=z}}e[i]=p,e[i+1]=_,e[i+2]=v,e[i+3]=m}static multiplyQuaternionsFlat(e,i,s,l,f,h){const d=s[l],p=s[l+1],_=s[l+2],v=s[l+3],m=f[h],x=f[h+1],M=f[h+2],T=f[h+3];return e[i]=d*T+v*m+p*M-_*x,e[i+1]=p*T+v*x+_*m-d*M,e[i+2]=_*T+v*M+d*x-p*m,e[i+3]=v*T-d*m-p*x-_*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,f=e._z,h=e._order,d=Math.cos,p=Math.sin,_=d(s/2),v=d(l/2),m=d(f/2),x=p(s/2),M=p(l/2),T=p(f/2);switch(h){case"XYZ":this._x=x*v*m+_*M*T,this._y=_*M*m-x*v*T,this._z=_*v*T+x*M*m,this._w=_*v*m-x*M*T;break;case"YXZ":this._x=x*v*m+_*M*T,this._y=_*M*m-x*v*T,this._z=_*v*T-x*M*m,this._w=_*v*m+x*M*T;break;case"ZXY":this._x=x*v*m-_*M*T,this._y=_*M*m+x*v*T,this._z=_*v*T+x*M*m,this._w=_*v*m-x*M*T;break;case"ZYX":this._x=x*v*m-_*M*T,this._y=_*M*m+x*v*T,this._z=_*v*T-x*M*m,this._w=_*v*m+x*M*T;break;case"YZX":this._x=x*v*m+_*M*T,this._y=_*M*m+x*v*T,this._z=_*v*T-x*M*m,this._w=_*v*m-x*M*T;break;case"XZY":this._x=x*v*m-_*M*T,this._y=_*M*m-x*v*T,this._z=_*v*T+x*M*m,this._w=_*v*m+x*M*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],f=i[8],h=i[1],d=i[5],p=i[9],_=i[2],v=i[6],m=i[10],x=s+d+m;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(v-p)*M,this._y=(f-_)*M,this._z=(h-l)*M}else if(s>d&&s>m){const M=2*Math.sqrt(1+s-d-m);this._w=(v-p)/M,this._x=.25*M,this._y=(l+h)/M,this._z=(f+_)/M}else if(d>m){const M=2*Math.sqrt(1+d-s-m);this._w=(f-_)/M,this._x=(l+h)/M,this._y=.25*M,this._z=(p+v)/M}else{const M=2*Math.sqrt(1+m-s-d);this._w=(h-l)/M,this._x=(f+_)/M,this._y=(p+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(On(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,f=e._z,h=e._w,d=i._x,p=i._y,_=i._z,v=i._w;return this._x=s*v+h*d+l*_-f*p,this._y=l*v+h*p+f*d-s*_,this._z=f*v+h*_+s*p-l*d,this._w=h*v-s*d-l*p-f*_,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,f=this._z,h=this._w;let d=h*e._w+s*e._x+l*e._y+f*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=l,this._z=f,this;const p=1-d*d;if(p<=Number.EPSILON){const M=1-i;return this._w=M*h+i*this._w,this._x=M*s+i*this._x,this._y=M*l+i*this._y,this._z=M*f+i*this._z,this.normalize(),this}const _=Math.sqrt(p),v=Math.atan2(_,d),m=Math.sin((1-i)*v)/_,x=Math.sin(i*v)/_;return this._w=h*m+this._w*x,this._x=s*m+this._x*x,this._y=l*m+this._y*x,this._z=f*m+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(e=0,i=0,s=0){k.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(dy.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(dy.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[3]*s+f[6]*l,this.y=f[1]*i+f[4]*s+f[7]*l,this.z=f[2]*i+f[5]*s+f[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=e.elements,h=1/(f[3]*i+f[7]*s+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*l+f[12])*h,this.y=(f[1]*i+f[5]*s+f[9]*l+f[13])*h,this.z=(f[2]*i+f[6]*s+f[10]*l+f[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,f=e.x,h=e.y,d=e.z,p=e.w,_=2*(h*l-d*s),v=2*(d*i-f*l),m=2*(f*s-h*i);return this.x=i+p*_+h*m-d*v,this.y=s+p*v+d*_-f*m,this.z=l+p*m+f*v-h*_,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*l,this.y=f[1]*i+f[5]*s+f[9]*l,this.z=f[2]*i+f[6]*s+f[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,f=e.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-f*d,this.y=f*h-s*p,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Vd.copy(this).projectOnVector(e),this.sub(Vd)}reflect(e){return this.sub(Vd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(On(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Vd=new k,dy=new er;class Mo{constructor(e=new k(1/0,1/0,1/0),i=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Pi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Pi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Pi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Pi):Pi.fromBufferAttribute(f,h),Pi.applyMatrix4(e.matrixWorld),this.expandByPoint(Pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),uc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),uc.copy(s.boundingBox)),uc.applyMatrix4(e.matrixWorld),this.union(uc)}const l=e.children;for(let f=0,h=l.length;f<h;f++)this.expandByObject(l[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pi),Pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_l),cc.subVectors(this.max,_l),Yr.subVectors(e.a,_l),qr.subVectors(e.b,_l),jr.subVectors(e.c,_l),os.subVectors(qr,Yr),ls.subVectors(jr,qr),Vs.subVectors(Yr,jr);let i=[0,-os.z,os.y,0,-ls.z,ls.y,0,-Vs.z,Vs.y,os.z,0,-os.x,ls.z,0,-ls.x,Vs.z,0,-Vs.x,-os.y,os.x,0,-ls.y,ls.x,0,-Vs.y,Vs.x,0];return!Xd(i,Yr,qr,jr,cc)||(i=[1,0,0,0,1,0,0,0,1],!Xd(i,Yr,qr,jr,cc))?!1:(fc.crossVectors(os,ls),i=[fc.x,fc.y,fc.z],Xd(i,Yr,qr,jr,cc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const xa=[new k,new k,new k,new k,new k,new k,new k,new k],Pi=new k,uc=new Mo,Yr=new k,qr=new k,jr=new k,os=new k,ls=new k,Vs=new k,_l=new k,cc=new k,fc=new k,Xs=new k;function Xd(o,e,i,s,l){for(let f=0,h=o.length-3;f<=h;f+=3){Xs.fromArray(o,f);const d=l.x*Math.abs(Xs.x)+l.y*Math.abs(Xs.y)+l.z*Math.abs(Xs.z),p=e.dot(Xs),_=i.dot(Xs),v=s.dot(Xs);if(Math.max(-Math.max(p,_,v),Math.min(p,_,v))>d)return!1}return!0}const Rb=new Mo,vl=new k,kd=new k;class tf{constructor(e=new k,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):Rb.setFromPoints(e).getCenter(s);let l=0;for(let f=0,h=e.length;f<h;f++)l=Math.max(l,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vl.subVectors(e,this.center);const i=vl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(vl,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vl.copy(e.center).add(kd)),this.expandByPoint(vl.copy(e.center).sub(kd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Sa=new k,Yd=new k,hc=new k,us=new k,qd=new k,dc=new k,jd=new k;class ef{constructor(e=new k,i=new k(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Sa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Sa.copy(this.origin).addScaledVector(this.direction,i),Sa.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Yd.copy(e).add(i).multiplyScalar(.5),hc.copy(i).sub(e).normalize(),us.copy(this.origin).sub(Yd);const f=e.distanceTo(i)*.5,h=-this.direction.dot(hc),d=us.dot(this.direction),p=-us.dot(hc),_=us.lengthSq(),v=Math.abs(1-h*h);let m,x,M,T;if(v>0)if(m=h*p-d,x=h*d-p,T=f*v,m>=0)if(x>=-T)if(x<=T){const R=1/v;m*=R,x*=R,M=m*(m+h*x+2*d)+x*(h*m+x+2*p)+_}else x=f,m=Math.max(0,-(h*x+d)),M=-m*m+x*(x+2*p)+_;else x=-f,m=Math.max(0,-(h*x+d)),M=-m*m+x*(x+2*p)+_;else x<=-T?(m=Math.max(0,-(-h*f+d)),x=m>0?-f:Math.min(Math.max(-f,-p),f),M=-m*m+x*(x+2*p)+_):x<=T?(m=0,x=Math.min(Math.max(-f,-p),f),M=x*(x+2*p)+_):(m=Math.max(0,-(h*f+d)),x=m>0?f:Math.min(Math.max(-f,-p),f),M=-m*m+x*(x+2*p)+_);else x=h>0?-f:f,m=Math.max(0,-(h*x+d)),M=-m*m+x*(x+2*p)+_;return s&&s.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(Yd).addScaledVector(hc,x),M}intersectSphere(e,i){Sa.subVectors(e.center,this.origin);const s=Sa.dot(this.direction),l=Sa.dot(Sa)-s*s,f=e.radius*e.radius;if(l>f)return null;const h=Math.sqrt(f-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,f,h,d,p;const _=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,x=this.origin;return _>=0?(s=(e.min.x-x.x)*_,l=(e.max.x-x.x)*_):(s=(e.max.x-x.x)*_,l=(e.min.x-x.x)*_),v>=0?(f=(e.min.y-x.y)*v,h=(e.max.y-x.y)*v):(f=(e.max.y-x.y)*v,h=(e.min.y-x.y)*v),s>h||f>l||((f>s||isNaN(s))&&(s=f),(h<l||isNaN(l))&&(l=h),m>=0?(d=(e.min.z-x.z)*m,p=(e.max.z-x.z)*m):(d=(e.max.z-x.z)*m,p=(e.min.z-x.z)*m),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,Sa)!==null}intersectTriangle(e,i,s,l,f){qd.subVectors(i,e),dc.subVectors(s,e),jd.crossVectors(qd,dc);let h=this.direction.dot(jd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;us.subVectors(this.origin,e);const p=d*this.direction.dot(dc.crossVectors(us,dc));if(p<0)return null;const _=d*this.direction.dot(qd.cross(us));if(_<0||p+_>h)return null;const v=-d*us.dot(jd);return v<0?null:this.at(v/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qe{constructor(e,i,s,l,f,h,d,p,_,v,m,x,M,T,R,S){Qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,h,d,p,_,v,m,x,M,T,R,S)}set(e,i,s,l,f,h,d,p,_,v,m,x,M,T,R,S){const y=this.elements;return y[0]=e,y[4]=i,y[8]=s,y[12]=l,y[1]=f,y[5]=h,y[9]=d,y[13]=p,y[2]=_,y[6]=v,y[10]=m,y[14]=x,y[3]=M,y[7]=T,y[11]=R,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qe().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/Wr.setFromMatrixColumn(e,0).length(),f=1/Wr.setFromMatrixColumn(e,1).length(),h=1/Wr.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,f=e.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),_=Math.sin(l),v=Math.cos(f),m=Math.sin(f);if(e.order==="XYZ"){const x=h*v,M=h*m,T=d*v,R=d*m;i[0]=p*v,i[4]=-p*m,i[8]=_,i[1]=M+T*_,i[5]=x-R*_,i[9]=-d*p,i[2]=R-x*_,i[6]=T+M*_,i[10]=h*p}else if(e.order==="YXZ"){const x=p*v,M=p*m,T=_*v,R=_*m;i[0]=x+R*d,i[4]=T*d-M,i[8]=h*_,i[1]=h*m,i[5]=h*v,i[9]=-d,i[2]=M*d-T,i[6]=R+x*d,i[10]=h*p}else if(e.order==="ZXY"){const x=p*v,M=p*m,T=_*v,R=_*m;i[0]=x-R*d,i[4]=-h*m,i[8]=T+M*d,i[1]=M+T*d,i[5]=h*v,i[9]=R-x*d,i[2]=-h*_,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const x=h*v,M=h*m,T=d*v,R=d*m;i[0]=p*v,i[4]=T*_-M,i[8]=x*_+R,i[1]=p*m,i[5]=R*_+x,i[9]=M*_-T,i[2]=-_,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const x=h*p,M=h*_,T=d*p,R=d*_;i[0]=p*v,i[4]=R-x*m,i[8]=T*m+M,i[1]=m,i[5]=h*v,i[9]=-d*v,i[2]=-_*v,i[6]=M*m+T,i[10]=x-R*m}else if(e.order==="XZY"){const x=h*p,M=h*_,T=d*p,R=d*_;i[0]=p*v,i[4]=-m,i[8]=_*v,i[1]=x*m+R,i[5]=h*v,i[9]=M*m-T,i[2]=T*m-M,i[6]=d*v,i[10]=R*m+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cb,e,wb)}lookAt(e,i,s){const l=this.elements;return di.subVectors(e,i),di.lengthSq()===0&&(di.z=1),di.normalize(),cs.crossVectors(s,di),cs.lengthSq()===0&&(Math.abs(s.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),cs.crossVectors(s,di)),cs.normalize(),pc.crossVectors(di,cs),l[0]=cs.x,l[4]=pc.x,l[8]=di.x,l[1]=cs.y,l[5]=pc.y,l[9]=di.y,l[2]=cs.z,l[6]=pc.z,l[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,h=s[0],d=s[4],p=s[8],_=s[12],v=s[1],m=s[5],x=s[9],M=s[13],T=s[2],R=s[6],S=s[10],y=s[14],B=s[3],P=s[7],U=s[11],z=s[15],O=l[0],L=l[4],H=l[8],D=l[12],A=l[1],G=l[5],st=l[9],nt=l[13],it=l[2],q=l[6],F=l[10],K=l[14],Y=l[3],vt=l[7],St=l[11],Ot=l[15];return f[0]=h*O+d*A+p*it+_*Y,f[4]=h*L+d*G+p*q+_*vt,f[8]=h*H+d*st+p*F+_*St,f[12]=h*D+d*nt+p*K+_*Ot,f[1]=v*O+m*A+x*it+M*Y,f[5]=v*L+m*G+x*q+M*vt,f[9]=v*H+m*st+x*F+M*St,f[13]=v*D+m*nt+x*K+M*Ot,f[2]=T*O+R*A+S*it+y*Y,f[6]=T*L+R*G+S*q+y*vt,f[10]=T*H+R*st+S*F+y*St,f[14]=T*D+R*nt+S*K+y*Ot,f[3]=B*O+P*A+U*it+z*Y,f[7]=B*L+P*G+U*q+z*vt,f[11]=B*H+P*st+U*F+z*St,f[15]=B*D+P*nt+U*K+z*Ot,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],f=e[12],h=e[1],d=e[5],p=e[9],_=e[13],v=e[2],m=e[6],x=e[10],M=e[14],T=e[3],R=e[7],S=e[11],y=e[15];return T*(+f*p*m-l*_*m-f*d*x+s*_*x+l*d*M-s*p*M)+R*(+i*p*M-i*_*x+f*h*x-l*h*M+l*_*v-f*p*v)+S*(+i*_*m-i*d*M-f*h*m+s*h*M+f*d*v-s*_*v)+y*(-l*d*v-i*p*m+i*d*x+l*h*m-s*h*x+s*p*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],_=e[7],v=e[8],m=e[9],x=e[10],M=e[11],T=e[12],R=e[13],S=e[14],y=e[15],B=m*S*_-R*x*_+R*p*M-d*S*M-m*p*y+d*x*y,P=T*x*_-v*S*_-T*p*M+h*S*M+v*p*y-h*x*y,U=v*R*_-T*m*_+T*d*M-h*R*M-v*d*y+h*m*y,z=T*m*p-v*R*p-T*d*x+h*R*x+v*d*S-h*m*S,O=i*B+s*P+l*U+f*z;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/O;return e[0]=B*L,e[1]=(R*x*f-m*S*f-R*l*M+s*S*M+m*l*y-s*x*y)*L,e[2]=(d*S*f-R*p*f+R*l*_-s*S*_-d*l*y+s*p*y)*L,e[3]=(m*p*f-d*x*f-m*l*_+s*x*_+d*l*M-s*p*M)*L,e[4]=P*L,e[5]=(v*S*f-T*x*f+T*l*M-i*S*M-v*l*y+i*x*y)*L,e[6]=(T*p*f-h*S*f-T*l*_+i*S*_+h*l*y-i*p*y)*L,e[7]=(h*x*f-v*p*f+v*l*_-i*x*_-h*l*M+i*p*M)*L,e[8]=U*L,e[9]=(T*m*f-v*R*f-T*s*M+i*R*M+v*s*y-i*m*y)*L,e[10]=(h*R*f-T*d*f+T*s*_-i*R*_-h*s*y+i*d*y)*L,e[11]=(v*d*f-h*m*f-v*s*_+i*m*_+h*s*M-i*d*M)*L,e[12]=z*L,e[13]=(v*R*l-T*m*l+T*s*x-i*R*x-v*s*S+i*m*S)*L,e[14]=(T*d*l-h*R*l-T*s*p+i*R*p+h*s*S-i*d*S)*L,e[15]=(h*m*l-v*d*l+v*s*p-i*m*p-h*s*x+i*d*x)*L,this}scale(e){const i=this.elements,s=e.x,l=e.y,f=e.z;return i[0]*=s,i[4]*=l,i[8]*=f,i[1]*=s,i[5]*=l,i[9]*=f,i[2]*=s,i[6]*=l,i[10]*=f,i[3]*=s,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),f=1-s,h=e.x,d=e.y,p=e.z,_=f*h,v=f*d;return this.set(_*h+s,_*d-l*p,_*p+l*d,0,_*d+l*p,v*d+s,v*p-l*h,0,_*p-l*d,v*p+l*h,f*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,f,h){return this.set(1,s,f,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,f=i._x,h=i._y,d=i._z,p=i._w,_=f+f,v=h+h,m=d+d,x=f*_,M=f*v,T=f*m,R=h*v,S=h*m,y=d*m,B=p*_,P=p*v,U=p*m,z=s.x,O=s.y,L=s.z;return l[0]=(1-(R+y))*z,l[1]=(M+U)*z,l[2]=(T-P)*z,l[3]=0,l[4]=(M-U)*O,l[5]=(1-(x+y))*O,l[6]=(S+B)*O,l[7]=0,l[8]=(T+P)*L,l[9]=(S-B)*L,l[10]=(1-(x+R))*L,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let f=Wr.set(l[0],l[1],l[2]).length();const h=Wr.set(l[4],l[5],l[6]).length(),d=Wr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(f=-f),e.x=l[12],e.y=l[13],e.z=l[14],zi.copy(this);const _=1/f,v=1/h,m=1/d;return zi.elements[0]*=_,zi.elements[1]*=_,zi.elements[2]*=_,zi.elements[4]*=v,zi.elements[5]*=v,zi.elements[6]*=v,zi.elements[8]*=m,zi.elements[9]*=m,zi.elements[10]*=m,i.setFromRotationMatrix(zi),s.x=f,s.y=h,s.z=d,this}makePerspective(e,i,s,l,f,h,d=Ca){const p=this.elements,_=2*f/(i-e),v=2*f/(s-l),m=(i+e)/(i-e),x=(s+l)/(s-l);let M,T;if(d===Ca)M=-(h+f)/(h-f),T=-2*h*f/(h-f);else if(d===qc)M=-h/(h-f),T=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=_,p[4]=0,p[8]=m,p[12]=0,p[1]=0,p[5]=v,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=T,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,f,h,d=Ca){const p=this.elements,_=1/(i-e),v=1/(s-l),m=1/(h-f),x=(i+e)*_,M=(s+l)*v;let T,R;if(d===Ca)T=(h+f)*m,R=-2*m;else if(d===qc)T=f*m,R=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*_,p[4]=0,p[8]=0,p[12]=-x,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=R,p[14]=-T,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const Wr=new k,zi=new Qe,Cb=new k(0,0,0),wb=new k(1,1,1),cs=new k,pc=new k,di=new k,py=new Qe,my=new er;class ia{constructor(e=0,i=0,s=0,l=ia.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,f=l[0],h=l[4],d=l[8],p=l[1],_=l[5],v=l[9],m=l[2],x=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(On(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(x,_),this._z=0);break;case"YXZ":this._x=Math.asin(-On(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(p,_)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(On(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-m,M),this._z=Math.atan2(-h,_)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-On(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-h,_));break;case"YZX":this._z=Math.asin(On(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,_),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-On(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,_),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return py.makeRotationFromQuaternion(e),this.setFromRotationMatrix(py,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return my.setFromEuler(this),this.setFromQuaternion(my,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ia.DEFAULT_ORDER="XYZ";class Em{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Db=0;const gy=new k,Zr=new er,Ma=new Qe,mc=new k,yl=new k,Ub=new k,Lb=new er,_y=new k(1,0,0),vy=new k(0,1,0),yy=new k(0,0,1),xy={type:"added"},Nb={type:"removed"},Kr={type:"childadded",child:null},Wd={type:"childremoved",child:null};class hn extends nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Db++}),this.uuid=wa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=hn.DEFAULT_UP.clone();const e=new k,i=new ia,s=new er,l=new k(1,1,1);function f(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Qe},normalMatrix:{value:new ge}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=hn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Em,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Zr.setFromAxisAngle(e,i),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(e,i){return Zr.setFromAxisAngle(e,i),this.quaternion.premultiply(Zr),this}rotateX(e){return this.rotateOnAxis(_y,e)}rotateY(e){return this.rotateOnAxis(vy,e)}rotateZ(e){return this.rotateOnAxis(yy,e)}translateOnAxis(e,i){return gy.copy(e).applyQuaternion(this.quaternion),this.position.add(gy.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(_y,e)}translateY(e){return this.translateOnAxis(vy,e)}translateZ(e){return this.translateOnAxis(yy,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ma.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?mc.copy(e):mc.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),yl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ma.lookAt(yl,mc,this.up):Ma.lookAt(mc,yl,this.up),this.quaternion.setFromRotationMatrix(Ma),l&&(Ma.extractRotation(l.matrixWorld),Zr.setFromRotationMatrix(Ma),this.quaternion.premultiply(Zr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xy),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(Nb),Wd.child=e,this.dispatchEvent(Wd),Wd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ma.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ma.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ma),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xy),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yl,e,Ub),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yl,Lb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function f(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let _=0,v=p.length;_<v;_++){const m=p[_];f(e.shapes,m)}else f(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,_=this.material.length;p<_;p++)d.push(f(e.materials,this.material[p]));l.material=d}else l.material=f(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(f(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),_=h(e.textures),v=h(e.images),m=h(e.shapes),x=h(e.skeletons),M=h(e.animations),T=h(e.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),_.length>0&&(s.textures=_),v.length>0&&(s.images=v),m.length>0&&(s.shapes=m),x.length>0&&(s.skeletons=x),M.length>0&&(s.animations=M),T.length>0&&(s.nodes=T)}return s.object=l,s;function h(d){const p=[];for(const _ in d){const v=d[_];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}hn.DEFAULT_UP=new k(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ii=new k,Ea=new k,Zd=new k,Ta=new k,Qr=new k,Jr=new k,Sy=new k,Kd=new k,Qd=new k,Jd=new k,$d=new an,tp=new an,ep=new an;class mi{constructor(e=new k,i=new k,s=new k){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Ii.subVectors(e,i),l.cross(Ii);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(e,i,s,l,f){Ii.subVectors(l,i),Ea.subVectors(s,i),Zd.subVectors(e,i);const h=Ii.dot(Ii),d=Ii.dot(Ea),p=Ii.dot(Zd),_=Ea.dot(Ea),v=Ea.dot(Zd),m=h*_-d*d;if(m===0)return f.set(0,0,0),null;const x=1/m,M=(_*p-d*v)*x,T=(h*v-d*p)*x;return f.set(1-M-T,T,M)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,Ta)===null?!1:Ta.x>=0&&Ta.y>=0&&Ta.x+Ta.y<=1}static getInterpolation(e,i,s,l,f,h,d,p){return this.getBarycoord(e,i,s,l,Ta)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,Ta.x),p.addScaledVector(h,Ta.y),p.addScaledVector(d,Ta.z),p)}static getInterpolatedAttribute(e,i,s,l,f,h){return $d.setScalar(0),tp.setScalar(0),ep.setScalar(0),$d.fromBufferAttribute(e,i),tp.fromBufferAttribute(e,s),ep.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector($d,f.x),h.addScaledVector(tp,f.y),h.addScaledVector(ep,f.z),h}static isFrontFacing(e,i,s,l){return Ii.subVectors(s,i),Ea.subVectors(e,i),Ii.cross(Ea).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ii.subVectors(this.c,this.b),Ea.subVectors(this.a,this.b),Ii.cross(Ea).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return mi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return mi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,f){return mi.getInterpolation(e,this.a,this.b,this.c,i,s,l,f)}containsPoint(e){return mi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return mi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,f=this.c;let h,d;Qr.subVectors(l,s),Jr.subVectors(f,s),Kd.subVectors(e,s);const p=Qr.dot(Kd),_=Jr.dot(Kd);if(p<=0&&_<=0)return i.copy(s);Qd.subVectors(e,l);const v=Qr.dot(Qd),m=Jr.dot(Qd);if(v>=0&&m<=v)return i.copy(l);const x=p*m-v*_;if(x<=0&&p>=0&&v<=0)return h=p/(p-v),i.copy(s).addScaledVector(Qr,h);Jd.subVectors(e,f);const M=Qr.dot(Jd),T=Jr.dot(Jd);if(T>=0&&M<=T)return i.copy(f);const R=M*_-p*T;if(R<=0&&_>=0&&T<=0)return d=_/(_-T),i.copy(s).addScaledVector(Jr,d);const S=v*T-M*m;if(S<=0&&m-v>=0&&M-T>=0)return Sy.subVectors(f,l),d=(m-v)/(m-v+(M-T)),i.copy(l).addScaledVector(Sy,d);const y=1/(S+R+x);return h=R*y,d=x*y,i.copy(s).addScaledVector(Qr,h).addScaledVector(Jr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Xx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},gc={h:0,s:0,l:0};function np(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Me{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=ti){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ue.toWorkingColorSpace(this,i),this}setRGB(e,i,s,l=Ue.workingColorSpace){return this.r=e,this.g=i,this.b=s,Ue.toWorkingColorSpace(this,l),this}setHSL(e,i,s,l=Ue.workingColorSpace){if(e=Mm(e,1),i=On(i,0,1),s=On(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,h=2*s-f;this.r=np(h,f,e+1/3),this.g=np(h,f,e),this.b=np(h,f,e-1/3)}return Ue.toWorkingColorSpace(this,l),this}setStyle(e,i=ti){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=l[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=ti){const s=Xx[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Da(e.r),this.g=Da(e.g),this.b=Da(e.b),this}copyLinearToSRGB(e){return this.r=po(e.r),this.g=po(e.g),this.b=po(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ti){return Ue.fromWorkingColorSpace(Nn.copy(this),e),Math.round(On(Nn.r*255,0,255))*65536+Math.round(On(Nn.g*255,0,255))*256+Math.round(On(Nn.b*255,0,255))}getHexString(e=ti){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ue.workingColorSpace){Ue.fromWorkingColorSpace(Nn.copy(this),i);const s=Nn.r,l=Nn.g,f=Nn.b,h=Math.max(s,l,f),d=Math.min(s,l,f);let p,_;const v=(d+h)/2;if(d===h)p=0,_=0;else{const m=h-d;switch(_=v<=.5?m/(h+d):m/(2-h-d),h){case s:p=(l-f)/m+(l<f?6:0);break;case l:p=(f-s)/m+2;break;case f:p=(s-l)/m+4;break}p/=6}return e.h=p,e.s=_,e.l=v,e}getRGB(e,i=Ue.workingColorSpace){return Ue.fromWorkingColorSpace(Nn.copy(this),i),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=ti){Ue.fromWorkingColorSpace(Nn.copy(this),e);const i=Nn.r,s=Nn.g,l=Nn.b;return e!==ti?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(fs),this.setHSL(fs.h+e,fs.s+i,fs.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(fs),e.getHSL(gc);const s=Nl(fs.h,gc.h,i),l=Nl(fs.s,gc.s,i),f=Nl(fs.l,gc.l,i);return this.setHSL(s,l,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,f=e.elements;return this.r=f[0]*i+f[3]*s+f[6]*l,this.g=f[1]*i+f[4]*s+f[7]*l,this.b=f[2]*i+f[5]*s+f[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nn=new Me;Me.NAMES=Xx;let Ob=0;class ir extends nr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ob++}),this.uuid=wa(),this.name="",this.blending=co,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sp,this.blendDst=Mp,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ay,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xr,this.stencilZFail=Xr,this.stencilZPass=Xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==co&&(s.blending=this.blending),this.side!==vs&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Sp&&(s.blendSrc=this.blendSrc),this.blendDst!==Mp&&(s.blendDst=this.blendDst),this.blendEquation!==Zs&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==mo&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ay&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Xr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Xr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(f){const h=[];for(const d in f){const p=f[d];delete p.metadata,h.push(p)}return h}if(i){const f=l(e.textures),h=l(e.images);f.length>0&&(s.textures=f),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let f=0;f!==l;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class nf extends ir{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ia,this.combine=Ax,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const fn=new k,_c=new ae;class Gi{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=rm,this.updateRanges=[],this.gpuType=Ra,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)_c.fromBufferAttribute(this,i),_c.applyMatrix3(e),this.setXY(i,_c.x,_c.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)fn.fromBufferAttribute(this,i),fn.applyMatrix3(e),this.setXYZ(i,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)fn.fromBufferAttribute(this,i),fn.applyMatrix4(e),this.setXYZ(i,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)fn.fromBufferAttribute(this,i),fn.applyNormalMatrix(e),this.setXYZ(i,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)fn.fromBufferAttribute(this,i),fn.transformDirection(e),this.setXYZ(i,fn.x,fn.y,fn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=Bi(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Ve(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Bi(i,this.array)),i}setX(e,i){return this.normalized&&(i=Ve(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Bi(i,this.array)),i}setY(e,i){return this.normalized&&(i=Ve(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Bi(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Ve(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Bi(i,this.array)),i}setW(e,i){return this.normalized&&(i=Ve(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Ve(i,this.array),s=Ve(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=Ve(i,this.array),s=Ve(s,this.array),l=Ve(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,f){return e*=this.itemSize,this.normalized&&(i=Ve(i,this.array),s=Ve(s,this.array),l=Ve(l,this.array),f=Ve(f,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rm&&(e.usage=this.usage),e}}class kx extends Gi{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class Yx extends Gi{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class ni extends Gi{constructor(e,i,s){super(new Float32Array(e),i,s)}}let Pb=0;const Ri=new Qe,ip=new hn,$r=new k,pi=new Mo,xl=new Mo,Mn=new k;class Ci extends nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pb++}),this.uuid=wa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hx(e)?Yx:kx)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new ge().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,i,s){return Ri.makeTranslation(e,i,s),this.applyMatrix4(Ri),this}scale(e,i,s){return Ri.makeScale(e,i,s),this.applyMatrix4(Ri),this}lookAt(e){return ip.lookAt(e),ip.updateMatrix(),this.applyMatrix4(ip.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,f=e.length;l<f;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new ni(s,3))}else{for(let s=0,l=i.count;s<l;s++){const f=e[s];i.setXYZ(s,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mo);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const f=i[s];pi.setFromBufferAttribute(f),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tf);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const s=this.boundingSphere.center;if(pi.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];xl.setFromBufferAttribute(d),this.morphTargetsRelative?(Mn.addVectors(pi.min,xl.min),pi.expandByPoint(Mn),Mn.addVectors(pi.max,xl.max),pi.expandByPoint(Mn)):(pi.expandByPoint(xl.min),pi.expandByPoint(xl.max))}pi.getCenter(s);let l=0;for(let f=0,h=e.count;f<h;f++)Mn.fromBufferAttribute(e,f),l=Math.max(l,s.distanceToSquared(Mn));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],p=this.morphTargetsRelative;for(let _=0,v=d.count;_<v;_++)Mn.fromBufferAttribute(d,_),p&&($r.fromBufferAttribute(e,_),Mn.add($r)),l=Math.max(l,s.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gi(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let H=0;H<s.count;H++)d[H]=new k,p[H]=new k;const _=new k,v=new k,m=new k,x=new ae,M=new ae,T=new ae,R=new k,S=new k;function y(H,D,A){_.fromBufferAttribute(s,H),v.fromBufferAttribute(s,D),m.fromBufferAttribute(s,A),x.fromBufferAttribute(f,H),M.fromBufferAttribute(f,D),T.fromBufferAttribute(f,A),v.sub(_),m.sub(_),M.sub(x),T.sub(x);const G=1/(M.x*T.y-T.x*M.y);isFinite(G)&&(R.copy(v).multiplyScalar(T.y).addScaledVector(m,-M.y).multiplyScalar(G),S.copy(m).multiplyScalar(M.x).addScaledVector(v,-T.x).multiplyScalar(G),d[H].add(R),d[D].add(R),d[A].add(R),p[H].add(S),p[D].add(S),p[A].add(S))}let B=this.groups;B.length===0&&(B=[{start:0,count:e.count}]);for(let H=0,D=B.length;H<D;++H){const A=B[H],G=A.start,st=A.count;for(let nt=G,it=G+st;nt<it;nt+=3)y(e.getX(nt+0),e.getX(nt+1),e.getX(nt+2))}const P=new k,U=new k,z=new k,O=new k;function L(H){z.fromBufferAttribute(l,H),O.copy(z);const D=d[H];P.copy(D),P.sub(z.multiplyScalar(z.dot(D))).normalize(),U.crossVectors(O,D);const G=U.dot(p[H])<0?-1:1;h.setXYZW(H,P.x,P.y,P.z,G)}for(let H=0,D=B.length;H<D;++H){const A=B[H],G=A.start,st=A.count;for(let nt=G,it=G+st;nt<it;nt+=3)L(e.getX(nt+0)),L(e.getX(nt+1)),L(e.getX(nt+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Gi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let x=0,M=s.count;x<M;x++)s.setXYZ(x,0,0,0);const l=new k,f=new k,h=new k,d=new k,p=new k,_=new k,v=new k,m=new k;if(e)for(let x=0,M=e.count;x<M;x+=3){const T=e.getX(x+0),R=e.getX(x+1),S=e.getX(x+2);l.fromBufferAttribute(i,T),f.fromBufferAttribute(i,R),h.fromBufferAttribute(i,S),v.subVectors(h,f),m.subVectors(l,f),v.cross(m),d.fromBufferAttribute(s,T),p.fromBufferAttribute(s,R),_.fromBufferAttribute(s,S),d.add(v),p.add(v),_.add(v),s.setXYZ(T,d.x,d.y,d.z),s.setXYZ(R,p.x,p.y,p.z),s.setXYZ(S,_.x,_.y,_.z)}else for(let x=0,M=i.count;x<M;x+=3)l.fromBufferAttribute(i,x+0),f.fromBufferAttribute(i,x+1),h.fromBufferAttribute(i,x+2),v.subVectors(h,f),m.subVectors(l,f),v.cross(m),s.setXYZ(x+0,v.x,v.y,v.z),s.setXYZ(x+1,v.x,v.y,v.z),s.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Mn.fromBufferAttribute(e,i),Mn.normalize(),e.setXYZ(i,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(d,p){const _=d.array,v=d.itemSize,m=d.normalized,x=new _.constructor(p.length*v);let M=0,T=0;for(let R=0,S=p.length;R<S;R++){d.isInterleavedBufferAttribute?M=p[R]*d.data.stride+d.offset:M=p[R]*v;for(let y=0;y<v;y++)x[T++]=_[M++]}return new Gi(x,v,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Ci,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],_=e(p,s);i.setAttribute(d,_)}const f=this.morphAttributes;for(const d in f){const p=[],_=f[d];for(let v=0,m=_.length;v<m;v++){const x=_[v],M=e(x,s);p.push(M)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const _=h[d];i.addGroup(_.start,_.count,_.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const _ in p)p[_]!==void 0&&(e[_]=p[_]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const _=s[p];e.data.attributes[p]=_.toJSON(e.data)}const l={};let f=!1;for(const p in this.morphAttributes){const _=this.morphAttributes[p],v=[];for(let m=0,x=_.length;m<x;m++){const M=_[m];v.push(M.toJSON(e.data))}v.length>0&&(l[p]=v,f=!0)}f&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(i));const l=e.attributes;for(const _ in l){const v=l[_];this.setAttribute(_,v.clone(i))}const f=e.morphAttributes;for(const _ in f){const v=[],m=f[_];for(let x=0,M=m.length;x<M;x++)v.push(m[x].clone(i));this.morphAttributes[_]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let _=0,v=h.length;_<v;_++){const m=h[_];this.addGroup(m.start,m.count,m.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const My=new Qe,ks=new ef,vc=new tf,Ey=new k,yc=new k,xc=new k,Sc=new k,ap=new k,Mc=new k,Ty=new k,Ec=new k;class gi extends hn{constructor(e=new Ci,i=new nf){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,f=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(f&&d){Mc.set(0,0,0);for(let p=0,_=f.length;p<_;p++){const v=d[p],m=f[p];v!==0&&(ap.fromBufferAttribute(m,e),h?Mc.addScaledVector(ap,v):Mc.addScaledVector(ap.sub(i),v))}i.add(Mc)}return i}raycast(e,i){const s=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),vc.copy(s.boundingSphere),vc.applyMatrix4(f),ks.copy(e.ray).recast(e.near),!(vc.containsPoint(ks.origin)===!1&&(ks.intersectSphere(vc,Ey)===null||ks.origin.distanceToSquared(Ey)>(e.far-e.near)**2))&&(My.copy(f).invert(),ks.copy(e.ray).applyMatrix4(My),!(s.boundingBox!==null&&ks.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,ks)))}_computeIntersections(e,i,s){let l;const f=this.geometry,h=this.material,d=f.index,p=f.attributes.position,_=f.attributes.uv,v=f.attributes.uv1,m=f.attributes.normal,x=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,R=x.length;T<R;T++){const S=x[T],y=h[S.materialIndex],B=Math.max(S.start,M.start),P=Math.min(d.count,Math.min(S.start+S.count,M.start+M.count));for(let U=B,z=P;U<z;U+=3){const O=d.getX(U),L=d.getX(U+1),H=d.getX(U+2);l=Tc(this,y,e,s,_,v,m,O,L,H),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const T=Math.max(0,M.start),R=Math.min(d.count,M.start+M.count);for(let S=T,y=R;S<y;S+=3){const B=d.getX(S),P=d.getX(S+1),U=d.getX(S+2);l=Tc(this,h,e,s,_,v,m,B,P,U),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let T=0,R=x.length;T<R;T++){const S=x[T],y=h[S.materialIndex],B=Math.max(S.start,M.start),P=Math.min(p.count,Math.min(S.start+S.count,M.start+M.count));for(let U=B,z=P;U<z;U+=3){const O=U,L=U+1,H=U+2;l=Tc(this,y,e,s,_,v,m,O,L,H),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const T=Math.max(0,M.start),R=Math.min(p.count,M.start+M.count);for(let S=T,y=R;S<y;S+=3){const B=S,P=S+1,U=S+2;l=Tc(this,h,e,s,_,v,m,B,P,U),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function zb(o,e,i,s,l,f,h,d){let p;if(e.side===ei?p=s.intersectTriangle(h,f,l,!0,d):p=s.intersectTriangle(l,f,h,e.side===vs,d),p===null)return null;Ec.copy(d),Ec.applyMatrix4(o.matrixWorld);const _=i.ray.origin.distanceTo(Ec);return _<i.near||_>i.far?null:{distance:_,point:Ec.clone(),object:o}}function Tc(o,e,i,s,l,f,h,d,p,_){o.getVertexPosition(d,yc),o.getVertexPosition(p,xc),o.getVertexPosition(_,Sc);const v=zb(o,e,i,s,yc,xc,Sc,Ty);if(v){const m=new k;mi.getBarycoord(Ty,yc,xc,Sc,m),l&&(v.uv=mi.getInterpolatedAttribute(l,d,p,_,m,new ae)),f&&(v.uv1=mi.getInterpolatedAttribute(f,d,p,_,m,new ae)),h&&(v.normal=mi.getInterpolatedAttribute(h,d,p,_,m,new k),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const x={a:d,b:p,c:_,normal:new k,materialIndex:0};mi.getNormal(yc,xc,Sc,x.normal),v.face=x,v.barycoord=m}return v}class Eo extends Ci{constructor(e=1,i=1,s=1,l=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:f,depthSegments:h};const d=this;l=Math.floor(l),f=Math.floor(f),h=Math.floor(h);const p=[],_=[],v=[],m=[];let x=0,M=0;T("z","y","x",-1,-1,s,i,e,h,f,0),T("z","y","x",1,-1,s,i,-e,h,f,1),T("x","z","y",1,1,e,s,i,l,h,2),T("x","z","y",1,-1,e,s,-i,l,h,3),T("x","y","z",1,-1,e,i,s,l,f,4),T("x","y","z",-1,-1,e,i,-s,l,f,5),this.setIndex(p),this.setAttribute("position",new ni(_,3)),this.setAttribute("normal",new ni(v,3)),this.setAttribute("uv",new ni(m,2));function T(R,S,y,B,P,U,z,O,L,H,D){const A=U/L,G=z/H,st=U/2,nt=z/2,it=O/2,q=L+1,F=H+1;let K=0,Y=0;const vt=new k;for(let St=0;St<F;St++){const Ot=St*G-nt;for(let Yt=0;Yt<q;Yt++){const se=Yt*A-st;vt[R]=se*B,vt[S]=Ot*P,vt[y]=it,_.push(vt.x,vt.y,vt.z),vt[R]=0,vt[S]=0,vt[y]=O>0?1:-1,v.push(vt.x,vt.y,vt.z),m.push(Yt/L),m.push(1-St/H),K+=1}}for(let St=0;St<H;St++)for(let Ot=0;Ot<L;Ot++){const Yt=x+Ot+q*St,se=x+Ot+q*(St+1),w=x+(Ot+1)+q*(St+1),j=x+(Ot+1)+q*St;p.push(Yt,se,j),p.push(se,w,j),Y+=6}d.addGroup(M,Y,D),M+=Y,x+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Eo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function xo(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function Xn(o){const e={};for(let i=0;i<o.length;i++){const s=xo(o[i]);for(const l in s)e[l]=s[l]}return e}function Ib(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function qx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ue.workingColorSpace}const Bb={clone:xo,merge:Xn};var Fb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ys extends ir{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fb,this.fragmentShader=Hb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xo(e.uniforms),this.uniformsGroups=Ib(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class jx extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Ca}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const hs=new k,by=new ae,Ay=new ae;class kn extends jx{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Il*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ho*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Il*2*Math.atan(Math.tan(ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,i){return this.getViewBounds(e,by,Ay),i.subVectors(Ay,by)}setViewOffset(e,i,s,l,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(ho*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,f=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,_=h.fullHeight;f+=h.offsetX*l/p,i-=h.offsetY*s/_,l*=h.width/p,s*=h.height/_}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const to=-90,eo=1;class Gb extends hn{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new kn(to,eo,e,i);l.layers=this.layers,this.add(l);const f=new kn(to,eo,e,i);f.layers=this.layers,this.add(f);const h=new kn(to,eo,e,i);h.layers=this.layers,this.add(h);const d=new kn(to,eo,e,i);d.layers=this.layers,this.add(d);const p=new kn(to,eo,e,i);p.layers=this.layers,this.add(p);const _=new kn(to,eo,e,i);_.layers=this.layers,this.add(_)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,f,h,d,p]=i;for(const _ of i)this.remove(_);if(e===Ca)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===qc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const _ of i)this.add(_),_.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,p,_,v]=this.children,m=e.getRenderTarget(),x=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const R=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,f),e.setRenderTarget(s,1,l),e.render(i,h),e.setRenderTarget(s,2,l),e.render(i,d),e.setRenderTarget(s,3,l),e.render(i,p),e.setRenderTarget(s,4,l),e.render(i,_),s.texture.generateMipmaps=R,e.setRenderTarget(s,5,l),e.render(i,v),e.setRenderTarget(m,x,M),e.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class Wx extends Yn{constructor(e,i,s,l,f,h,d,p,_,v){e=e!==void 0?e:[],i=i!==void 0?i:go,super(e,i,s,l,f,h,d,p,_,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Vb extends tr{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new Wx(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:na}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Eo(5,5,5),f=new ys({name:"CubemapFromEquirect",uniforms:xo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ei,blending:gs});f.uniforms.tEquirect.value=i;const h=new gi(l,f),d=i.minFilter;return i.minFilter===Js&&(i.minFilter=na),new Gb(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i,s,l){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(f)}}const sp=new k,Xb=new k,kb=new ge;class ps{constructor(e=new k(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=sp.subVectors(s,i).cross(Xb.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(sp),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/l;return f<0||f>1?null:i.copy(e.start).addScaledVector(s,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||kb.getNormalMatrix(e),l=this.coplanarPoint(sp).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ys=new tf,bc=new k;class Tm{constructor(e=new ps,i=new ps,s=new ps,l=new ps,f=new ps,h=new ps){this.planes=[e,i,s,l,f,h]}set(e,i,s,l,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Ca){const s=this.planes,l=e.elements,f=l[0],h=l[1],d=l[2],p=l[3],_=l[4],v=l[5],m=l[6],x=l[7],M=l[8],T=l[9],R=l[10],S=l[11],y=l[12],B=l[13],P=l[14],U=l[15];if(s[0].setComponents(p-f,x-_,S-M,U-y).normalize(),s[1].setComponents(p+f,x+_,S+M,U+y).normalize(),s[2].setComponents(p+h,x+v,S+T,U+B).normalize(),s[3].setComponents(p-h,x-v,S-T,U-B).normalize(),s[4].setComponents(p-d,x-m,S-R,U-P).normalize(),i===Ca)s[5].setComponents(p+d,x+m,S+R,U+P).normalize();else if(i===qc)s[5].setComponents(d,m,R,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Ys.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(e){return Ys.center.set(0,0,0),Ys.radius=.7071067811865476,Ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(bc.x=l.normal.x>0?e.max.x:e.min.x,bc.y=l.normal.y>0?e.max.y:e.min.y,bc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(bc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Zx(){let o=null,e=!1,i=null,s=null;function l(f,h){i(f,h),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function Yb(o){const e=new WeakMap;function i(d,p){const _=d.array,v=d.usage,m=_.byteLength,x=o.createBuffer();o.bindBuffer(p,x),o.bufferData(p,_,v),d.onUploadCallback();let M;if(_ instanceof Float32Array)M=o.FLOAT;else if(_ instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(_ instanceof Int16Array)M=o.SHORT;else if(_ instanceof Uint32Array)M=o.UNSIGNED_INT;else if(_ instanceof Int32Array)M=o.INT;else if(_ instanceof Int8Array)M=o.BYTE;else if(_ instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(_ instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+_);return{buffer:x,type:M,bytesPerElement:_.BYTES_PER_ELEMENT,version:d.version,size:m}}function s(d,p,_){const v=p.array,m=p.updateRanges;if(o.bindBuffer(_,d),m.length===0)o.bufferSubData(_,0,v);else{m.sort((M,T)=>M.start-T.start);let x=0;for(let M=1;M<m.length;M++){const T=m[x],R=m[M];R.start<=T.start+T.count+1?T.count=Math.max(T.count,R.start+R.count-T.start):(++x,m[x]=R)}m.length=x+1;for(let M=0,T=m.length;M<T;M++){const R=m[M];o.bufferSubData(_,R.start*v.BYTES_PER_ELEMENT,v,R.start,R.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const _=e.get(d);if(_===void 0)e.set(d,i(d,p));else if(_.version<d.version){if(_.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(_.buffer,d,p),_.version=d.version}}return{get:l,remove:f,update:h}}class Fl extends Ci{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const f=e/2,h=i/2,d=Math.floor(s),p=Math.floor(l),_=d+1,v=p+1,m=e/d,x=i/p,M=[],T=[],R=[],S=[];for(let y=0;y<v;y++){const B=y*x-h;for(let P=0;P<_;P++){const U=P*m-f;T.push(U,-B,0),R.push(0,0,1),S.push(P/d),S.push(1-y/p)}}for(let y=0;y<p;y++)for(let B=0;B<d;B++){const P=B+_*y,U=B+_*(y+1),z=B+1+_*(y+1),O=B+1+_*y;M.push(P,U,O),M.push(U,z,O)}this.setIndex(M),this.setAttribute("position",new ni(T,3)),this.setAttribute("normal",new ni(R,3)),this.setAttribute("uv",new ni(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fl(e.width,e.height,e.widthSegments,e.heightSegments)}}var qb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jb=`#ifdef USE_ALPHAHASH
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
#endif`,Wb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jb=`#ifdef USE_AOMAP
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
#endif`,$b=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t1=`#ifdef USE_BATCHING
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
#endif`,e1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,a1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s1=`#ifdef USE_IRIDESCENCE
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
#endif`,r1=`#ifdef USE_BUMPMAP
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
#endif`,o1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,f1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,h1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,d1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,p1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,m1=`#define PI 3.141592653589793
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
} // validated`,g1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_1=`vec3 transformedNormal = objectNormal;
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
#endif`,v1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,x1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M1="gl_FragColor = linearToOutputTexel( gl_FragColor );",E1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T1=`#ifdef USE_ENVMAP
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
#endif`,b1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,A1=`#ifdef USE_ENVMAP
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
#endif`,R1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,C1=`#ifdef USE_ENVMAP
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
#endif`,w1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,D1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,U1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N1=`#ifdef USE_GRADIENTMAP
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
}`,O1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,I1=`uniform bool receiveShadow;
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
#endif`,B1=`#ifdef USE_ENVMAP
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
#endif`,F1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X1=`PhysicalMaterial material;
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
#endif`,k1=`struct PhysicalMaterial {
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
}`,Y1=`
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
#endif`,q1=`#if defined( RE_IndirectDiffuse )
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
#endif`,j1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,W1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,eA=`#if defined( USE_POINTS_UV )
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
#endif`,nA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,aA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oA=`#ifdef USE_MORPHTARGETS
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
#endif`,lA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pA=`#ifdef USE_NORMALMAP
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
#endif`,mA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_A=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,SA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,MA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,EA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,TA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,AA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,RA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,CA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,DA=`float getShadowMask() {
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
}`,UA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,LA=`#ifdef USE_SKINNING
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
#endif`,NA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,OA=`#ifdef USE_SKINNING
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
#endif`,PA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,IA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,BA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,FA=`#ifdef USE_TRANSMISSION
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
#endif`,HA=`#ifdef USE_TRANSMISSION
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
#endif`,GA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const YA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qA=`uniform sampler2D t2D;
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
}`,jA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,WA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ZA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QA=`#include <common>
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
}`,JA=`#if DEPTH_PACKING == 3200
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
}`,$A=`#define DISTANCE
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
}`,tR=`#define DISTANCE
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
}`,eR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iR=`uniform float scale;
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
}`,aR=`uniform vec3 diffuse;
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
}`,sR=`#include <common>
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
}`,rR=`uniform vec3 diffuse;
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
}`,oR=`#define LAMBERT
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
}`,lR=`#define LAMBERT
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
}`,uR=`#define MATCAP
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
}`,cR=`#define MATCAP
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
}`,fR=`#define NORMAL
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
}`,hR=`#define NORMAL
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
}`,dR=`#define PHONG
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
}`,pR=`#define PHONG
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
}`,mR=`#define STANDARD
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
}`,gR=`#define STANDARD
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
}`,_R=`#define TOON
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
}`,vR=`#define TOON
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
}`,yR=`uniform float size;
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
}`,xR=`uniform vec3 diffuse;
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
}`,SR=`#include <common>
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
}`,MR=`uniform vec3 color;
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
}`,ER=`uniform float rotation;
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
}`,TR=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:qb,alphahash_pars_fragment:jb,alphamap_fragment:Wb,alphamap_pars_fragment:Zb,alphatest_fragment:Kb,alphatest_pars_fragment:Qb,aomap_fragment:Jb,aomap_pars_fragment:$b,batching_pars_vertex:t1,batching_vertex:e1,begin_vertex:n1,beginnormal_vertex:i1,bsdfs:a1,iridescence_fragment:s1,bumpmap_pars_fragment:r1,clipping_planes_fragment:o1,clipping_planes_pars_fragment:l1,clipping_planes_pars_vertex:u1,clipping_planes_vertex:c1,color_fragment:f1,color_pars_fragment:h1,color_pars_vertex:d1,color_vertex:p1,common:m1,cube_uv_reflection_fragment:g1,defaultnormal_vertex:_1,displacementmap_pars_vertex:v1,displacementmap_vertex:y1,emissivemap_fragment:x1,emissivemap_pars_fragment:S1,colorspace_fragment:M1,colorspace_pars_fragment:E1,envmap_fragment:T1,envmap_common_pars_fragment:b1,envmap_pars_fragment:A1,envmap_pars_vertex:R1,envmap_physical_pars_fragment:B1,envmap_vertex:C1,fog_vertex:w1,fog_pars_vertex:D1,fog_fragment:U1,fog_pars_fragment:L1,gradientmap_pars_fragment:N1,lightmap_pars_fragment:O1,lights_lambert_fragment:P1,lights_lambert_pars_fragment:z1,lights_pars_begin:I1,lights_toon_fragment:F1,lights_toon_pars_fragment:H1,lights_phong_fragment:G1,lights_phong_pars_fragment:V1,lights_physical_fragment:X1,lights_physical_pars_fragment:k1,lights_fragment_begin:Y1,lights_fragment_maps:q1,lights_fragment_end:j1,logdepthbuf_fragment:W1,logdepthbuf_pars_fragment:Z1,logdepthbuf_pars_vertex:K1,logdepthbuf_vertex:Q1,map_fragment:J1,map_pars_fragment:$1,map_particle_fragment:tA,map_particle_pars_fragment:eA,metalnessmap_fragment:nA,metalnessmap_pars_fragment:iA,morphinstance_vertex:aA,morphcolor_vertex:sA,morphnormal_vertex:rA,morphtarget_pars_vertex:oA,morphtarget_vertex:lA,normal_fragment_begin:uA,normal_fragment_maps:cA,normal_pars_fragment:fA,normal_pars_vertex:hA,normal_vertex:dA,normalmap_pars_fragment:pA,clearcoat_normal_fragment_begin:mA,clearcoat_normal_fragment_maps:gA,clearcoat_pars_fragment:_A,iridescence_pars_fragment:vA,opaque_fragment:yA,packing:xA,premultiplied_alpha_fragment:SA,project_vertex:MA,dithering_fragment:EA,dithering_pars_fragment:TA,roughnessmap_fragment:bA,roughnessmap_pars_fragment:AA,shadowmap_pars_fragment:RA,shadowmap_pars_vertex:CA,shadowmap_vertex:wA,shadowmask_pars_fragment:DA,skinbase_vertex:UA,skinning_pars_vertex:LA,skinning_vertex:NA,skinnormal_vertex:OA,specularmap_fragment:PA,specularmap_pars_fragment:zA,tonemapping_fragment:IA,tonemapping_pars_fragment:BA,transmission_fragment:FA,transmission_pars_fragment:HA,uv_pars_fragment:GA,uv_pars_vertex:VA,uv_vertex:XA,worldpos_vertex:kA,background_vert:YA,background_frag:qA,backgroundCube_vert:jA,backgroundCube_frag:WA,cube_vert:ZA,cube_frag:KA,depth_vert:QA,depth_frag:JA,distanceRGBA_vert:$A,distanceRGBA_frag:tR,equirect_vert:eR,equirect_frag:nR,linedashed_vert:iR,linedashed_frag:aR,meshbasic_vert:sR,meshbasic_frag:rR,meshlambert_vert:oR,meshlambert_frag:lR,meshmatcap_vert:uR,meshmatcap_frag:cR,meshnormal_vert:fR,meshnormal_frag:hR,meshphong_vert:dR,meshphong_frag:pR,meshphysical_vert:mR,meshphysical_frag:gR,meshtoon_vert:_R,meshtoon_frag:vR,points_vert:yR,points_frag:xR,shadow_vert:SR,shadow_frag:MR,sprite_vert:ER,sprite_frag:TR},Ft={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},ea={basic:{uniforms:Xn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:Xn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Me(0)}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:Xn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:Xn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:Xn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new Me(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:Xn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:Xn([Ft.points,Ft.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:Xn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:Xn([Ft.common,Ft.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:Xn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:Xn([Ft.sprite,Ft.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distanceRGBA:{uniforms:Xn([Ft.common,Ft.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distanceRGBA_vert,fragmentShader:ve.distanceRGBA_frag},shadow:{uniforms:Xn([Ft.lights,Ft.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};ea.physical={uniforms:Xn([ea.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};const Ac={r:0,b:0,g:0},qs=new ia,bR=new Qe;function AR(o,e,i,s,l,f,h){const d=new Me(0);let p=f===!0?0:1,_,v,m=null,x=0,M=null;function T(B){let P=B.isScene===!0?B.background:null;return P&&P.isTexture&&(P=(B.backgroundBlurriness>0?i:e).get(P)),P}function R(B){let P=!1;const U=T(B);U===null?y(d,p):U&&U.isColor&&(y(U,1),P=!0);const z=o.xr.getEnvironmentBlendMode();z==="additive"?s.buffers.color.setClear(0,0,0,1,h):z==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||P)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(B,P){const U=T(P);U&&(U.isCubeTexture||U.mapping===Jc)?(v===void 0&&(v=new gi(new Eo(1,1,1),new ys({name:"BackgroundCubeMaterial",uniforms:xo(ea.backgroundCube.uniforms),vertexShader:ea.backgroundCube.vertexShader,fragmentShader:ea.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(z,O,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),qs.copy(P.backgroundRotation),qs.x*=-1,qs.y*=-1,qs.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),v.material.uniforms.envMap.value=U,v.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(bR.makeRotationFromEuler(qs)),v.material.toneMapped=Ue.getTransfer(U.colorSpace)!==ke,(m!==U||x!==U.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,m=U,x=U.version,M=o.toneMapping),v.layers.enableAll(),B.unshift(v,v.geometry,v.material,0,0,null)):U&&U.isTexture&&(_===void 0&&(_=new gi(new Fl(2,2),new ys({name:"BackgroundMaterial",uniforms:xo(ea.background.uniforms),vertexShader:ea.background.vertexShader,fragmentShader:ea.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1})),_.geometry.deleteAttribute("normal"),Object.defineProperty(_.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(_)),_.material.uniforms.t2D.value=U,_.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,_.material.toneMapped=Ue.getTransfer(U.colorSpace)!==ke,U.matrixAutoUpdate===!0&&U.updateMatrix(),_.material.uniforms.uvTransform.value.copy(U.matrix),(m!==U||x!==U.version||M!==o.toneMapping)&&(_.material.needsUpdate=!0,m=U,x=U.version,M=o.toneMapping),_.layers.enableAll(),B.unshift(_,_.geometry,_.material,0,0,null))}function y(B,P){B.getRGB(Ac,qx(o)),s.buffers.color.setClear(Ac.r,Ac.g,Ac.b,P,h)}return{getClearColor:function(){return d},setClearColor:function(B,P=1){d.set(B),p=P,y(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(B){p=B,y(d,p)},render:R,addToRenderList:S}}function RR(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=x(null);let f=l,h=!1;function d(A,G,st,nt,it){let q=!1;const F=m(nt,st,G);f!==F&&(f=F,_(f.object)),q=M(A,nt,st,it),q&&T(A,nt,st,it),it!==null&&e.update(it,o.ELEMENT_ARRAY_BUFFER),(q||h)&&(h=!1,U(A,G,st,nt),it!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(it).buffer))}function p(){return o.createVertexArray()}function _(A){return o.bindVertexArray(A)}function v(A){return o.deleteVertexArray(A)}function m(A,G,st){const nt=st.wireframe===!0;let it=s[A.id];it===void 0&&(it={},s[A.id]=it);let q=it[G.id];q===void 0&&(q={},it[G.id]=q);let F=q[nt];return F===void 0&&(F=x(p()),q[nt]=F),F}function x(A){const G=[],st=[],nt=[];for(let it=0;it<i;it++)G[it]=0,st[it]=0,nt[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:st,attributeDivisors:nt,object:A,attributes:{},index:null}}function M(A,G,st,nt){const it=f.attributes,q=G.attributes;let F=0;const K=st.getAttributes();for(const Y in K)if(K[Y].location>=0){const St=it[Y];let Ot=q[Y];if(Ot===void 0&&(Y==="instanceMatrix"&&A.instanceMatrix&&(Ot=A.instanceMatrix),Y==="instanceColor"&&A.instanceColor&&(Ot=A.instanceColor)),St===void 0||St.attribute!==Ot||Ot&&St.data!==Ot.data)return!0;F++}return f.attributesNum!==F||f.index!==nt}function T(A,G,st,nt){const it={},q=G.attributes;let F=0;const K=st.getAttributes();for(const Y in K)if(K[Y].location>=0){let St=q[Y];St===void 0&&(Y==="instanceMatrix"&&A.instanceMatrix&&(St=A.instanceMatrix),Y==="instanceColor"&&A.instanceColor&&(St=A.instanceColor));const Ot={};Ot.attribute=St,St&&St.data&&(Ot.data=St.data),it[Y]=Ot,F++}f.attributes=it,f.attributesNum=F,f.index=nt}function R(){const A=f.newAttributes;for(let G=0,st=A.length;G<st;G++)A[G]=0}function S(A){y(A,0)}function y(A,G){const st=f.newAttributes,nt=f.enabledAttributes,it=f.attributeDivisors;st[A]=1,nt[A]===0&&(o.enableVertexAttribArray(A),nt[A]=1),it[A]!==G&&(o.vertexAttribDivisor(A,G),it[A]=G)}function B(){const A=f.newAttributes,G=f.enabledAttributes;for(let st=0,nt=G.length;st<nt;st++)G[st]!==A[st]&&(o.disableVertexAttribArray(st),G[st]=0)}function P(A,G,st,nt,it,q,F){F===!0?o.vertexAttribIPointer(A,G,st,it,q):o.vertexAttribPointer(A,G,st,nt,it,q)}function U(A,G,st,nt){R();const it=nt.attributes,q=st.getAttributes(),F=G.defaultAttributeValues;for(const K in q){const Y=q[K];if(Y.location>=0){let vt=it[K];if(vt===void 0&&(K==="instanceMatrix"&&A.instanceMatrix&&(vt=A.instanceMatrix),K==="instanceColor"&&A.instanceColor&&(vt=A.instanceColor)),vt!==void 0){const St=vt.normalized,Ot=vt.itemSize,Yt=e.get(vt);if(Yt===void 0)continue;const se=Yt.buffer,w=Yt.type,j=Yt.bytesPerElement,yt=w===o.INT||w===o.UNSIGNED_INT||vt.gpuType===gm;if(vt.isInterleavedBufferAttribute){const ht=vt.data,Dt=ht.stride,zt=vt.offset;if(ht.isInstancedInterleavedBuffer){for(let Vt=0;Vt<Y.locationSize;Vt++)y(Y.location+Vt,ht.meshPerAttribute);A.isInstancedMesh!==!0&&nt._maxInstanceCount===void 0&&(nt._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Vt=0;Vt<Y.locationSize;Vt++)S(Y.location+Vt);o.bindBuffer(o.ARRAY_BUFFER,se);for(let Vt=0;Vt<Y.locationSize;Vt++)P(Y.location+Vt,Ot/Y.locationSize,w,St,Dt*j,(zt+Ot/Y.locationSize*Vt)*j,yt)}else{if(vt.isInstancedBufferAttribute){for(let ht=0;ht<Y.locationSize;ht++)y(Y.location+ht,vt.meshPerAttribute);A.isInstancedMesh!==!0&&nt._maxInstanceCount===void 0&&(nt._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let ht=0;ht<Y.locationSize;ht++)S(Y.location+ht);o.bindBuffer(o.ARRAY_BUFFER,se);for(let ht=0;ht<Y.locationSize;ht++)P(Y.location+ht,Ot/Y.locationSize,w,St,Ot*j,Ot/Y.locationSize*ht*j,yt)}}else if(F!==void 0){const St=F[K];if(St!==void 0)switch(St.length){case 2:o.vertexAttrib2fv(Y.location,St);break;case 3:o.vertexAttrib3fv(Y.location,St);break;case 4:o.vertexAttrib4fv(Y.location,St);break;default:o.vertexAttrib1fv(Y.location,St)}}}}B()}function z(){H();for(const A in s){const G=s[A];for(const st in G){const nt=G[st];for(const it in nt)v(nt[it].object),delete nt[it];delete G[st]}delete s[A]}}function O(A){if(s[A.id]===void 0)return;const G=s[A.id];for(const st in G){const nt=G[st];for(const it in nt)v(nt[it].object),delete nt[it];delete G[st]}delete s[A.id]}function L(A){for(const G in s){const st=s[G];if(st[A.id]===void 0)continue;const nt=st[A.id];for(const it in nt)v(nt[it].object),delete nt[it];delete st[A.id]}}function H(){D(),h=!0,f!==l&&(f=l,_(f.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:H,resetDefaultState:D,dispose:z,releaseStatesOfGeometry:O,releaseStatesOfProgram:L,initAttributes:R,enableAttribute:S,disableUnusedAttributes:B}}function CR(o,e,i){let s;function l(_){s=_}function f(_,v){o.drawArrays(s,_,v),i.update(v,s,1)}function h(_,v,m){m!==0&&(o.drawArraysInstanced(s,_,v,m),i.update(v,s,m))}function d(_,v,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,_,0,v,0,m);let M=0;for(let T=0;T<m;T++)M+=v[T];i.update(M,s,1)}function p(_,v,m,x){if(m===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let T=0;T<_.length;T++)h(_[T],v[T],x[T]);else{M.multiDrawArraysInstancedWEBGL(s,_,0,v,0,x,0,m);let T=0;for(let R=0;R<m;R++)T+=v[R]*x[R];i.update(T,s,1)}}this.setMode=l,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function wR(o,e,i,s){let l;function f(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(L){return!(L!==Fi&&s.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(L){const H=L===Bl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Ua&&s.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Ra&&!H)}function p(L){if(L==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let _=i.precision!==void 0?i.precision:"highp";const v=p(_);v!==_&&(console.warn("THREE.WebGLRenderer:",_,"not supported, using",v,"instead."),_=v);const m=i.logarithmicDepthBuffer===!0,x=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),B=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),P=o.getParameter(o.MAX_VARYING_VECTORS),U=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),z=T>0,O=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:_,logarithmicDepthBuffer:m,reverseDepthBuffer:x,maxTextures:M,maxVertexTextures:T,maxTextureSize:R,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:B,maxVaryings:P,maxFragmentUniforms:U,vertexTextures:z,maxSamples:O}}function DR(o){const e=this;let i=null,s=0,l=!1,f=!1;const h=new ps,d=new ge,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,x){const M=m.length!==0||x||s!==0||l;return l=x,s=m.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,x){i=v(m,x,0)},this.setState=function(m,x,M){const T=m.clippingPlanes,R=m.clipIntersection,S=m.clipShadows,y=o.get(m);if(!l||T===null||T.length===0||f&&!S)f?v(null):_();else{const B=f?0:s,P=B*4;let U=y.clippingState||null;p.value=U,U=v(T,x,P,M);for(let z=0;z!==P;++z)U[z]=i[z];y.clippingState=U,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=B}};function _(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(m,x,M,T){const R=m!==null?m.length:0;let S=null;if(R!==0){if(S=p.value,T!==!0||S===null){const y=M+R*4,B=x.matrixWorldInverse;d.getNormalMatrix(B),(S===null||S.length<y)&&(S=new Float32Array(y));for(let P=0,U=M;P!==R;++P,U+=4)h.copy(m[P]).applyMatrix4(B,d),h.normal.toArray(S,U),S[U+3]=h.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,S}}function UR(o){let e=new WeakMap;function i(h,d){return d===Dp?h.mapping=go:d===Up&&(h.mapping=_o),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===Dp||d===Up)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const _=new Vb(p.height);return _.fromEquirectangularTexture(o,h),e.set(h,_),h.addEventListener("dispose",l),i(_.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){e=new WeakMap}return{get:s,dispose:f}}class Ol extends jx{constructor(e=-1,i=1,s=1,l=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=s-e,h=s+e,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const _=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=_*this.view.offsetX,h=f+_*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const lo=4,Ry=[.125,.215,.35,.446,.526,.582],Ks=20,rp=new Ol,Cy=new Me;let op=null,lp=0,up=0,cp=!1;const Ws=(1+Math.sqrt(5))/2,no=1/Ws,wy=[new k(-Ws,no,0),new k(Ws,no,0),new k(-no,0,Ws),new k(no,0,Ws),new k(0,Ws,-no),new k(0,Ws,no),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class Dy{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100){op=this._renderer.getRenderTarget(),lp=this._renderer.getActiveCubeFace(),up=this._renderer.getActiveMipmapLevel(),cp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(e,s,l,f),i>0&&this._blur(f,0,0,i),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ny(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ly(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(op,lp,up),this._renderer.xr.enabled=cp,e.scissorTest=!1,Rc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===go||e.mapping===_o?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),op=this._renderer.getRenderTarget(),lp=this._renderer.getActiveCubeFace(),up=this._renderer.getActiveMipmapLevel(),cp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:na,minFilter:na,generateMipmaps:!1,type:Bl,format:Fi,colorSpace:So,depthBuffer:!1},l=Uy(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uy(e,i,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=LR(f)),this._blurMaterial=NR(f,e,i)}return l}_compileMaterial(e){const i=new gi(this._lodPlanes[0],e);this._renderer.compile(i,rp)}_sceneToCubeUV(e,i,s,l){const d=new kn(90,1,i,s),p=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],v=this._renderer,m=v.autoClear,x=v.toneMapping;v.getClearColor(Cy),v.toneMapping=_s,v.autoClear=!1;const M=new nf({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1}),T=new gi(new Eo,M);let R=!1;const S=e.background;S?S.isColor&&(M.color.copy(S),e.background=null,R=!0):(M.color.copy(Cy),R=!0);for(let y=0;y<6;y++){const B=y%3;B===0?(d.up.set(0,p[y],0),d.lookAt(_[y],0,0)):B===1?(d.up.set(0,0,p[y]),d.lookAt(0,_[y],0)):(d.up.set(0,p[y],0),d.lookAt(0,0,_[y]));const P=this._cubeSize;Rc(l,B*P,y>2?P:0,P,P),v.setRenderTarget(l),R&&v.render(T,d),v.render(e,d)}T.geometry.dispose(),T.material.dispose(),v.toneMapping=x,v.autoClear=m,e.background=S}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===go||e.mapping===_o;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ny()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ly());const f=l?this._cubemapMaterial:this._equirectMaterial,h=new gi(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=e;const p=this._cubeSize;Rc(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(h,rp)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let f=1;f<l;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=wy[(l-f-1)%wy.length];this._blur(e,f-1,f,h,d)}i.autoClear=s}_blur(e,i,s,l,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,l,"latitudinal",f),this._halfBlur(h,e,s,s,l,"longitudinal",f)}_halfBlur(e,i,s,l,f,h,d){const p=this._renderer,_=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,m=new gi(this._lodPlanes[l],_),x=_.uniforms,M=this._sizeLods[s]-1,T=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Ks-1),R=f/T,S=isFinite(f)?1+Math.floor(v*R):Ks;S>Ks&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Ks}`);const y=[];let B=0;for(let L=0;L<Ks;++L){const H=L/R,D=Math.exp(-H*H/2);y.push(D),L===0?B+=D:L<S&&(B+=2*D)}for(let L=0;L<y.length;L++)y[L]=y[L]/B;x.envMap.value=e.texture,x.samples.value=S,x.weights.value=y,x.latitudinal.value=h==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:P}=this;x.dTheta.value=T,x.mipInt.value=P-s;const U=this._sizeLods[l],z=3*U*(l>P-lo?l-P+lo:0),O=4*(this._cubeSize-U);Rc(i,z,O,3*U,2*U),p.setRenderTarget(i),p.render(m,rp)}}function LR(o){const e=[],i=[],s=[];let l=o;const f=o-lo+1+Ry.length;for(let h=0;h<f;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>o-lo?p=Ry[h-o+lo-1]:h===0&&(p=0),s.push(p);const _=1/(d-2),v=-_,m=1+_,x=[v,v,m,v,m,m,v,v,m,m,v,m],M=6,T=6,R=3,S=2,y=1,B=new Float32Array(R*T*M),P=new Float32Array(S*T*M),U=new Float32Array(y*T*M);for(let O=0;O<M;O++){const L=O%3*2/3-1,H=O>2?0:-1,D=[L,H,0,L+2/3,H,0,L+2/3,H+1,0,L,H,0,L+2/3,H+1,0,L,H+1,0];B.set(D,R*T*O),P.set(x,S*T*O);const A=[O,O,O,O,O,O];U.set(A,y*T*O)}const z=new Ci;z.setAttribute("position",new Gi(B,R)),z.setAttribute("uv",new Gi(P,S)),z.setAttribute("faceIndex",new Gi(U,y)),e.push(z),l>lo&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function Uy(o,e,i){const s=new tr(o,e,i);return s.texture.mapping=Jc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Rc(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function NR(o,e,i){const s=new Float32Array(Ks),l=new k(0,1,0);return new ys({name:"SphericalGaussianBlur",defines:{n:Ks,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:bm(),fragmentShader:`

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
		`,blending:gs,depthTest:!1,depthWrite:!1})}function Ly(){return new ys({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bm(),fragmentShader:`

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
		`,blending:gs,depthTest:!1,depthWrite:!1})}function Ny(){return new ys({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gs,depthTest:!1,depthWrite:!1})}function bm(){return`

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
	`}function OR(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const p=d.mapping,_=p===Dp||p===Up,v=p===go||p===_o;if(_||v){let m=e.get(d);const x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new Dy(o)),m=_?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const M=d.image;return _&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new Dy(o)),m=_?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function l(d){let p=0;const _=6;for(let v=0;v<_;v++)d[v]!==void 0&&p++;return p===_}function f(d){const p=d.target;p.removeEventListener("dispose",f);const _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function PR(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Rl("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function zR(o,e,i,s){const l={},f=new WeakMap;function h(m){const x=m.target;x.index!==null&&e.remove(x.index);for(const T in x.attributes)e.remove(x.attributes[T]);for(const T in x.morphAttributes){const R=x.morphAttributes[T];for(let S=0,y=R.length;S<y;S++)e.remove(R[S])}x.removeEventListener("dispose",h),delete l[x.id];const M=f.get(x);M&&(e.remove(M),f.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function d(m,x){return l[x.id]===!0||(x.addEventListener("dispose",h),l[x.id]=!0,i.memory.geometries++),x}function p(m){const x=m.attributes;for(const T in x)e.update(x[T],o.ARRAY_BUFFER);const M=m.morphAttributes;for(const T in M){const R=M[T];for(let S=0,y=R.length;S<y;S++)e.update(R[S],o.ARRAY_BUFFER)}}function _(m){const x=[],M=m.index,T=m.attributes.position;let R=0;if(M!==null){const B=M.array;R=M.version;for(let P=0,U=B.length;P<U;P+=3){const z=B[P+0],O=B[P+1],L=B[P+2];x.push(z,O,O,L,L,z)}}else if(T!==void 0){const B=T.array;R=T.version;for(let P=0,U=B.length/3-1;P<U;P+=3){const z=P+0,O=P+1,L=P+2;x.push(z,O,O,L,L,z)}}else return;const S=new(Hx(x)?Yx:kx)(x,1);S.version=R;const y=f.get(m);y&&e.remove(y),f.set(m,S)}function v(m){const x=f.get(m);if(x){const M=m.index;M!==null&&x.version<M.version&&_(m)}else _(m);return f.get(m)}return{get:d,update:p,getWireframeAttribute:v}}function IR(o,e,i){let s;function l(x){s=x}let f,h;function d(x){f=x.type,h=x.bytesPerElement}function p(x,M){o.drawElements(s,M,f,x*h),i.update(M,s,1)}function _(x,M,T){T!==0&&(o.drawElementsInstanced(s,M,f,x*h,T),i.update(M,s,T))}function v(x,M,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,x,0,T);let S=0;for(let y=0;y<T;y++)S+=M[y];i.update(S,s,1)}function m(x,M,T,R){if(T===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let y=0;y<x.length;y++)_(x[y]/h,M[y],R[y]);else{S.multiDrawElementsInstancedWEBGL(s,M,0,f,x,0,R,0,T);let y=0;for(let B=0;B<T;B++)y+=M[B]*R[B];i.update(y,s,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=_,this.renderMultiDraw=v,this.renderMultiDrawInstances=m}function BR(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function FR(o,e,i){const s=new WeakMap,l=new an;function f(h,d,p){const _=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=v!==void 0?v.length:0;let x=s.get(d);if(x===void 0||x.count!==m){let A=function(){H.dispose(),s.delete(d),d.removeEventListener("dispose",A)};var M=A;x!==void 0&&x.texture.dispose();const T=d.morphAttributes.position!==void 0,R=d.morphAttributes.normal!==void 0,S=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],B=d.morphAttributes.normal||[],P=d.morphAttributes.color||[];let U=0;T===!0&&(U=1),R===!0&&(U=2),S===!0&&(U=3);let z=d.attributes.position.count*U,O=1;z>e.maxTextureSize&&(O=Math.ceil(z/e.maxTextureSize),z=e.maxTextureSize);const L=new Float32Array(z*O*4*m),H=new Vx(L,z,O,m);H.type=Ra,H.needsUpdate=!0;const D=U*4;for(let G=0;G<m;G++){const st=y[G],nt=B[G],it=P[G],q=z*O*4*G;for(let F=0;F<st.count;F++){const K=F*D;T===!0&&(l.fromBufferAttribute(st,F),L[q+K+0]=l.x,L[q+K+1]=l.y,L[q+K+2]=l.z,L[q+K+3]=0),R===!0&&(l.fromBufferAttribute(nt,F),L[q+K+4]=l.x,L[q+K+5]=l.y,L[q+K+6]=l.z,L[q+K+7]=0),S===!0&&(l.fromBufferAttribute(it,F),L[q+K+8]=l.x,L[q+K+9]=l.y,L[q+K+10]=l.z,L[q+K+11]=it.itemSize===4?l.w:1)}}x={count:m,texture:H,size:new ae(z,O)},s.set(d,x),d.addEventListener("dispose",A)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let T=0;for(let S=0;S<_.length;S++)T+=_[S];const R=d.morphTargetsRelative?1:1-T;p.getUniforms().setValue(o,"morphTargetBaseInfluence",R),p.getUniforms().setValue(o,"morphTargetInfluences",_)}p.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:f}}function HR(o,e,i,s){let l=new WeakMap;function f(p){const _=s.render.frame,v=p.geometry,m=e.get(p,v);if(l.get(m)!==_&&(e.update(m),l.set(m,_)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==_&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,_))),p.isSkinnedMesh){const x=p.skeleton;l.get(x)!==_&&(x.update(),l.set(x,_))}return m}function h(){l=new WeakMap}function d(p){const _=p.target;_.removeEventListener("dispose",d),i.remove(_.instanceMatrix),_.instanceColor!==null&&i.remove(_.instanceColor)}return{update:f,dispose:h}}class Kx extends Yn{constructor(e,i,s,l,f,h,d,p,_,v=fo){if(v!==fo&&v!==yo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&v===fo&&(s=$s),s===void 0&&v===yo&&(s=vo),super(null,l,f,h,d,p,v,s,_),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=d!==void 0?d:Hi,this.minFilter=p!==void 0?p:Hi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const Qx=new Yn,Oy=new Kx(1,1),Jx=new Vx,$x=new Ab,tS=new Wx,Py=[],zy=[],Iy=new Float32Array(16),By=new Float32Array(9),Fy=new Float32Array(4);function To(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let f=Py[l];if(f===void 0&&(f=new Float32Array(l),Py[l]=f),e!==0){s.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function _n(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function vn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function af(o,e){let i=zy[e];i===void 0&&(i=new Int32Array(e),zy[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function GR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function VR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2fv(this.addr,e),vn(i,e)}}function XR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(_n(i,e))return;o.uniform3fv(this.addr,e),vn(i,e)}}function kR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4fv(this.addr,e),vn(i,e)}}function YR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),vn(i,e)}else{if(_n(i,s))return;Fy.set(s),o.uniformMatrix2fv(this.addr,!1,Fy),vn(i,s)}}function qR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),vn(i,e)}else{if(_n(i,s))return;By.set(s),o.uniformMatrix3fv(this.addr,!1,By),vn(i,s)}}function jR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),vn(i,e)}else{if(_n(i,s))return;Iy.set(s),o.uniformMatrix4fv(this.addr,!1,Iy),vn(i,s)}}function WR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function ZR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2iv(this.addr,e),vn(i,e)}}function KR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3iv(this.addr,e),vn(i,e)}}function QR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4iv(this.addr,e),vn(i,e)}}function JR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function $R(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2uiv(this.addr,e),vn(i,e)}}function tC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3uiv(this.addr,e),vn(i,e)}}function eC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4uiv(this.addr,e),vn(i,e)}}function nC(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?(Oy.compareFunction=Fx,f=Oy):f=Qx,i.setTexture2D(e||f,l)}function iC(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||$x,l)}function aC(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||tS,l)}function sC(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||Jx,l)}function rC(o){switch(o){case 5126:return GR;case 35664:return VR;case 35665:return XR;case 35666:return kR;case 35674:return YR;case 35675:return qR;case 35676:return jR;case 5124:case 35670:return WR;case 35667:case 35671:return ZR;case 35668:case 35672:return KR;case 35669:case 35673:return QR;case 5125:return JR;case 36294:return $R;case 36295:return tC;case 36296:return eC;case 35678:case 36198:case 36298:case 36306:case 35682:return nC;case 35679:case 36299:case 36307:return iC;case 35680:case 36300:case 36308:case 36293:return aC;case 36289:case 36303:case 36311:case 36292:return sC}}function oC(o,e){o.uniform1fv(this.addr,e)}function lC(o,e){const i=To(e,this.size,2);o.uniform2fv(this.addr,i)}function uC(o,e){const i=To(e,this.size,3);o.uniform3fv(this.addr,i)}function cC(o,e){const i=To(e,this.size,4);o.uniform4fv(this.addr,i)}function fC(o,e){const i=To(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function hC(o,e){const i=To(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function dC(o,e){const i=To(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function pC(o,e){o.uniform1iv(this.addr,e)}function mC(o,e){o.uniform2iv(this.addr,e)}function gC(o,e){o.uniform3iv(this.addr,e)}function _C(o,e){o.uniform4iv(this.addr,e)}function vC(o,e){o.uniform1uiv(this.addr,e)}function yC(o,e){o.uniform2uiv(this.addr,e)}function xC(o,e){o.uniform3uiv(this.addr,e)}function SC(o,e){o.uniform4uiv(this.addr,e)}function MC(o,e,i){const s=this.cache,l=e.length,f=af(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||Qx,f[h])}function EC(o,e,i){const s=this.cache,l=e.length,f=af(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||$x,f[h])}function TC(o,e,i){const s=this.cache,l=e.length,f=af(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||tS,f[h])}function bC(o,e,i){const s=this.cache,l=e.length,f=af(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||Jx,f[h])}function AC(o){switch(o){case 5126:return oC;case 35664:return lC;case 35665:return uC;case 35666:return cC;case 35674:return fC;case 35675:return hC;case 35676:return dC;case 5124:case 35670:return pC;case 35667:case 35671:return mC;case 35668:case 35672:return gC;case 35669:case 35673:return _C;case 5125:return vC;case 36294:return yC;case 36295:return xC;case 36296:return SC;case 35678:case 36198:case 36298:case 36306:case 35682:return MC;case 35679:case 36299:case 36307:return EC;case 35680:case 36300:case 36308:case 36293:return TC;case 36289:case 36303:case 36311:case 36292:return bC}}class RC{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=rC(i.type)}}class CC{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=AC(i.type)}}class wC{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let f=0,h=l.length;f!==h;++f){const d=l[f];d.setValue(e,i[d.id],s)}}}const fp=/(\w+)(\])?(\[|\.)?/g;function Hy(o,e){o.seq.push(e),o.map[e.id]=e}function DC(o,e,i){const s=o.name,l=s.length;for(fp.lastIndex=0;;){const f=fp.exec(s),h=fp.lastIndex;let d=f[1];const p=f[2]==="]",_=f[3];if(p&&(d=d|0),_===void 0||_==="["&&h+2===l){Hy(i,_===void 0?new RC(d,o,e):new CC(d,o,e));break}else{let m=i.map[d];m===void 0&&(m=new wC(d),Hy(i,m)),i=m}}}class Yc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const f=e.getActiveUniform(i,l),h=e.getUniformLocation(i,f.name);DC(f,h,this)}}setValue(e,i,s,l){const f=this.map[i];f!==void 0&&f.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let f=0,h=i.length;f!==h;++f){const d=i[f],p=s[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,f=e.length;l!==f;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function Gy(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const UC=37297;let LC=0;function NC(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=l;h<f;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const Vy=new ge;function OC(o){Ue._getMatrix(Vy,Ue.workingColorSpace,o);const e=`mat3( ${Vy.elements.map(i=>i.toFixed(4))} )`;switch(Ue.getTransfer(o)){case $c:return[e,"LinearTransferOETF"];case ke:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Xy(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(s&&l==="")return"";const f=/ERROR: 0:(\d+)/.exec(l);if(f){const h=parseInt(f[1]);return i.toUpperCase()+`

`+l+`

`+NC(o.getShaderSource(e),h)}else return l}function PC(o,e){const i=OC(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function zC(o,e){let i;switch(e){case BT:i="Linear";break;case FT:i="Reinhard";break;case HT:i="Cineon";break;case GT:i="ACESFilmic";break;case XT:i="AgX";break;case kT:i="Neutral";break;case VT:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Cc=new k;function IC(){Ue.getLuminanceCoefficients(Cc);const o=Cc.x.toFixed(4),e=Cc.y.toFixed(4),i=Cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function BC(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cl).join(`
`)}function FC(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function HC(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const f=o.getActiveAttrib(e,l),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function Cl(o){return o!==""}function ky(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yy(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const GC=/^[ \t]*#include +<([\w\d./]+)>/gm;function om(o){return o.replace(GC,XC)}const VC=new Map;function XC(o,e){let i=ve[e];if(i===void 0){const s=VC.get(e);if(s!==void 0)i=ve[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return om(i)}const kC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qy(o){return o.replace(kC,YC)}function YC(o,e,i,s){let l="";for(let f=parseInt(e);f<parseInt(i);f++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function jy(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function qC(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===bx?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===_T?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===ba&&(e="SHADOWMAP_TYPE_VSM"),e}function jC(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case go:case _o:e="ENVMAP_TYPE_CUBE";break;case Jc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function WC(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case _o:e="ENVMAP_MODE_REFRACTION";break}return e}function ZC(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Ax:e="ENVMAP_BLENDING_MULTIPLY";break;case zT:e="ENVMAP_BLENDING_MIX";break;case IT:e="ENVMAP_BLENDING_ADD";break}return e}function KC(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function QC(o,e,i,s){const l=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=qC(i),_=jC(i),v=WC(i),m=ZC(i),x=KC(i),M=BC(i),T=FC(f),R=l.createProgram();let S,y,B=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(Cl).join(`
`),S.length>0&&(S+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(Cl).join(`
`),y.length>0&&(y+=`
`)):(S=[jy(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cl).join(`
`),y=[jy(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.envMap?"#define "+v:"",i.envMap?"#define "+m:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==_s?"#define TONE_MAPPING":"",i.toneMapping!==_s?ve.tonemapping_pars_fragment:"",i.toneMapping!==_s?zC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,PC("linearToOutputTexel",i.outputColorSpace),IC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Cl).join(`
`)),h=om(h),h=ky(h,i),h=Yy(h,i),d=om(d),d=ky(d,i),d=Yy(d,i),h=qy(h),d=qy(d),i.isRawShaderMaterial!==!0&&(B=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,y=["#define varying in",i.glslVersion===sy?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===sy?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const P=B+S+h,U=B+y+d,z=Gy(l,l.VERTEX_SHADER,P),O=Gy(l,l.FRAGMENT_SHADER,U);l.attachShader(R,z),l.attachShader(R,O),i.index0AttributeName!==void 0?l.bindAttribLocation(R,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(R,0,"position"),l.linkProgram(R);function L(G){if(o.debug.checkShaderErrors){const st=l.getProgramInfoLog(R).trim(),nt=l.getShaderInfoLog(z).trim(),it=l.getShaderInfoLog(O).trim();let q=!0,F=!0;if(l.getProgramParameter(R,l.LINK_STATUS)===!1)if(q=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,R,z,O);else{const K=Xy(l,z,"vertex"),Y=Xy(l,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(R,l.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+st+`
`+K+`
`+Y)}else st!==""?console.warn("THREE.WebGLProgram: Program Info Log:",st):(nt===""||it==="")&&(F=!1);F&&(G.diagnostics={runnable:q,programLog:st,vertexShader:{log:nt,prefix:S},fragmentShader:{log:it,prefix:y}})}l.deleteShader(z),l.deleteShader(O),H=new Yc(l,R),D=HC(l,R)}let H;this.getUniforms=function(){return H===void 0&&L(this),H};let D;this.getAttributes=function(){return D===void 0&&L(this),D};let A=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=l.getProgramParameter(R,UC)),A},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=LC++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=z,this.fragmentShader=O,this}let JC=0;class $C{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),f=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new tw(e),i.set(e,s)),s}}class tw{constructor(e){this.id=JC++,this.code=e,this.usedTimes=0}}function ew(o,e,i,s,l,f,h){const d=new Em,p=new $C,_=new Set,v=[],m=l.logarithmicDepthBuffer,x=l.vertexTextures;let M=l.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(D){return _.add(D),D===0?"uv":`uv${D}`}function S(D,A,G,st,nt){const it=st.fog,q=nt.geometry,F=D.isMeshStandardMaterial?st.environment:null,K=(D.isMeshStandardMaterial?i:e).get(D.envMap||F),Y=K&&K.mapping===Jc?K.image.height:null,vt=T[D.type];D.precision!==null&&(M=l.getMaxPrecision(D.precision),M!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",M,"instead."));const St=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ot=St!==void 0?St.length:0;let Yt=0;q.morphAttributes.position!==void 0&&(Yt=1),q.morphAttributes.normal!==void 0&&(Yt=2),q.morphAttributes.color!==void 0&&(Yt=3);let se,w,j,yt;if(vt){const he=ea[vt];se=he.vertexShader,w=he.fragmentShader}else se=D.vertexShader,w=D.fragmentShader,p.update(D),j=p.getVertexShaderID(D),yt=p.getFragmentShaderID(D);const ht=o.getRenderTarget(),Dt=o.state.buffers.depth.getReversed(),zt=nt.isInstancedMesh===!0,Vt=nt.isBatchedMesh===!0,Ct=!!D.map,Lt=!!D.matcap,Ce=!!K,J=!!D.aoMap,sn=!!D.lightMap,ce=!!D.bumpMap,ne=!!D.normalMap,Pt=!!D.displacementMap,ye=!!D.emissiveMap,Jt=!!D.metalnessMap,N=!!D.roughnessMap,b=D.anisotropy>0,rt=D.clearcoat>0,xt=D.dispersion>0,Mt=D.iridescence>0,_t=D.sheen>0,jt=D.transmission>0,It=b&&!!D.anisotropyMap,Bt=rt&&!!D.clearcoatMap,re=rt&&!!D.clearcoatNormalMap,bt=rt&&!!D.clearcoatRoughnessMap,Xt=Mt&&!!D.iridescenceMap,dt=Mt&&!!D.iridescenceThicknessMap,Tt=_t&&!!D.sheenColorMap,At=_t&&!!D.sheenRoughnessMap,$t=!!D.specularMap,ie=!!D.specularColorMap,ue=!!D.specularIntensityMap,V=jt&&!!D.transmissionMap,Ut=jt&&!!D.thicknessMap,ut=!!D.gradientMap,gt=!!D.alphaMap,Et=D.alphaTest>0,wt=!!D.alphaHash,Wt=!!D.extensions;let Le=_s;D.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Le=o.toneMapping);const Ke={shaderID:vt,shaderType:D.type,shaderName:D.name,vertexShader:se,fragmentShader:w,defines:D.defines,customVertexShaderID:j,customFragmentShaderID:yt,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:M,batching:Vt,batchingColor:Vt&&nt._colorsTexture!==null,instancing:zt,instancingColor:zt&&nt.instanceColor!==null,instancingMorph:zt&&nt.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:ht===null?o.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:So,alphaToCoverage:!!D.alphaToCoverage,map:Ct,matcap:Lt,envMap:Ce,envMapMode:Ce&&K.mapping,envMapCubeUVHeight:Y,aoMap:J,lightMap:sn,bumpMap:ce,normalMap:ne,displacementMap:x&&Pt,emissiveMap:ye,normalMapObjectSpace:ne&&D.normalMapType===WT,normalMapTangentSpace:ne&&D.normalMapType===Bx,metalnessMap:Jt,roughnessMap:N,anisotropy:b,anisotropyMap:It,clearcoat:rt,clearcoatMap:Bt,clearcoatNormalMap:re,clearcoatRoughnessMap:bt,dispersion:xt,iridescence:Mt,iridescenceMap:Xt,iridescenceThicknessMap:dt,sheen:_t,sheenColorMap:Tt,sheenRoughnessMap:At,specularMap:$t,specularColorMap:ie,specularIntensityMap:ue,transmission:jt,transmissionMap:V,thicknessMap:Ut,gradientMap:ut,opaque:D.transparent===!1&&D.blending===co&&D.alphaToCoverage===!1,alphaMap:gt,alphaTest:Et,alphaHash:wt,combine:D.combine,mapUv:Ct&&R(D.map.channel),aoMapUv:J&&R(D.aoMap.channel),lightMapUv:sn&&R(D.lightMap.channel),bumpMapUv:ce&&R(D.bumpMap.channel),normalMapUv:ne&&R(D.normalMap.channel),displacementMapUv:Pt&&R(D.displacementMap.channel),emissiveMapUv:ye&&R(D.emissiveMap.channel),metalnessMapUv:Jt&&R(D.metalnessMap.channel),roughnessMapUv:N&&R(D.roughnessMap.channel),anisotropyMapUv:It&&R(D.anisotropyMap.channel),clearcoatMapUv:Bt&&R(D.clearcoatMap.channel),clearcoatNormalMapUv:re&&R(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&R(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Xt&&R(D.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&R(D.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&R(D.sheenColorMap.channel),sheenRoughnessMapUv:At&&R(D.sheenRoughnessMap.channel),specularMapUv:$t&&R(D.specularMap.channel),specularColorMapUv:ie&&R(D.specularColorMap.channel),specularIntensityMapUv:ue&&R(D.specularIntensityMap.channel),transmissionMapUv:V&&R(D.transmissionMap.channel),thicknessMapUv:Ut&&R(D.thicknessMap.channel),alphaMapUv:gt&&R(D.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(ne||b),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:nt.isPoints===!0&&!!q.attributes.uv&&(Ct||gt),fog:!!it,useFog:D.fog===!0,fogExp2:!!it&&it.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:Dt,skinning:nt.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Ot,morphTextureStride:Yt,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:D.dithering,shadowMapEnabled:o.shadowMap.enabled&&G.length>0,shadowMapType:o.shadowMap.type,toneMapping:Le,decodeVideoTexture:Ct&&D.map.isVideoTexture===!0&&Ue.getTransfer(D.map.colorSpace)===ke,decodeVideoTextureEmissive:ye&&D.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(D.emissiveMap.colorSpace)===ke,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===Aa,flipSided:D.side===ei,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:Wt&&D.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&D.extensions.multiDraw===!0||Vt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return Ke.vertexUv1s=_.has(1),Ke.vertexUv2s=_.has(2),Ke.vertexUv3s=_.has(3),_.clear(),Ke}function y(D){const A=[];if(D.shaderID?A.push(D.shaderID):(A.push(D.customVertexShaderID),A.push(D.customFragmentShaderID)),D.defines!==void 0)for(const G in D.defines)A.push(G),A.push(D.defines[G]);return D.isRawShaderMaterial===!1&&(B(A,D),P(A,D),A.push(o.outputColorSpace)),A.push(D.customProgramCacheKey),A.join()}function B(D,A){D.push(A.precision),D.push(A.outputColorSpace),D.push(A.envMapMode),D.push(A.envMapCubeUVHeight),D.push(A.mapUv),D.push(A.alphaMapUv),D.push(A.lightMapUv),D.push(A.aoMapUv),D.push(A.bumpMapUv),D.push(A.normalMapUv),D.push(A.displacementMapUv),D.push(A.emissiveMapUv),D.push(A.metalnessMapUv),D.push(A.roughnessMapUv),D.push(A.anisotropyMapUv),D.push(A.clearcoatMapUv),D.push(A.clearcoatNormalMapUv),D.push(A.clearcoatRoughnessMapUv),D.push(A.iridescenceMapUv),D.push(A.iridescenceThicknessMapUv),D.push(A.sheenColorMapUv),D.push(A.sheenRoughnessMapUv),D.push(A.specularMapUv),D.push(A.specularColorMapUv),D.push(A.specularIntensityMapUv),D.push(A.transmissionMapUv),D.push(A.thicknessMapUv),D.push(A.combine),D.push(A.fogExp2),D.push(A.sizeAttenuation),D.push(A.morphTargetsCount),D.push(A.morphAttributeCount),D.push(A.numDirLights),D.push(A.numPointLights),D.push(A.numSpotLights),D.push(A.numSpotLightMaps),D.push(A.numHemiLights),D.push(A.numRectAreaLights),D.push(A.numDirLightShadows),D.push(A.numPointLightShadows),D.push(A.numSpotLightShadows),D.push(A.numSpotLightShadowsWithMaps),D.push(A.numLightProbes),D.push(A.shadowMapType),D.push(A.toneMapping),D.push(A.numClippingPlanes),D.push(A.numClipIntersection),D.push(A.depthPacking)}function P(D,A){d.disableAll(),A.supportsVertexTextures&&d.enable(0),A.instancing&&d.enable(1),A.instancingColor&&d.enable(2),A.instancingMorph&&d.enable(3),A.matcap&&d.enable(4),A.envMap&&d.enable(5),A.normalMapObjectSpace&&d.enable(6),A.normalMapTangentSpace&&d.enable(7),A.clearcoat&&d.enable(8),A.iridescence&&d.enable(9),A.alphaTest&&d.enable(10),A.vertexColors&&d.enable(11),A.vertexAlphas&&d.enable(12),A.vertexUv1s&&d.enable(13),A.vertexUv2s&&d.enable(14),A.vertexUv3s&&d.enable(15),A.vertexTangents&&d.enable(16),A.anisotropy&&d.enable(17),A.alphaHash&&d.enable(18),A.batching&&d.enable(19),A.dispersion&&d.enable(20),A.batchingColor&&d.enable(21),D.push(d.mask),d.disableAll(),A.fog&&d.enable(0),A.useFog&&d.enable(1),A.flatShading&&d.enable(2),A.logarithmicDepthBuffer&&d.enable(3),A.reverseDepthBuffer&&d.enable(4),A.skinning&&d.enable(5),A.morphTargets&&d.enable(6),A.morphNormals&&d.enable(7),A.morphColors&&d.enable(8),A.premultipliedAlpha&&d.enable(9),A.shadowMapEnabled&&d.enable(10),A.doubleSided&&d.enable(11),A.flipSided&&d.enable(12),A.useDepthPacking&&d.enable(13),A.dithering&&d.enable(14),A.transmission&&d.enable(15),A.sheen&&d.enable(16),A.opaque&&d.enable(17),A.pointsUvs&&d.enable(18),A.decodeVideoTexture&&d.enable(19),A.decodeVideoTextureEmissive&&d.enable(20),A.alphaToCoverage&&d.enable(21),D.push(d.mask)}function U(D){const A=T[D.type];let G;if(A){const st=ea[A];G=Bb.clone(st.uniforms)}else G=D.uniforms;return G}function z(D,A){let G;for(let st=0,nt=v.length;st<nt;st++){const it=v[st];if(it.cacheKey===A){G=it,++G.usedTimes;break}}return G===void 0&&(G=new QC(o,A,D,f),v.push(G)),G}function O(D){if(--D.usedTimes===0){const A=v.indexOf(D);v[A]=v[v.length-1],v.pop(),D.destroy()}}function L(D){p.remove(D)}function H(){p.dispose()}return{getParameters:S,getProgramCacheKey:y,getUniforms:U,acquireProgram:z,releaseProgram:O,releaseShaderCache:L,programs:v,dispose:H}}function nw(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function f(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:f}}function iw(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Wy(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Zy(){const o=[];let e=0;const i=[],s=[],l=[];function f(){e=0,i.length=0,s.length=0,l.length=0}function h(m,x,M,T,R,S){let y=o[e];return y===void 0?(y={id:m.id,object:m,geometry:x,material:M,groupOrder:T,renderOrder:m.renderOrder,z:R,group:S},o[e]=y):(y.id=m.id,y.object=m,y.geometry=x,y.material=M,y.groupOrder=T,y.renderOrder=m.renderOrder,y.z=R,y.group=S),e++,y}function d(m,x,M,T,R,S){const y=h(m,x,M,T,R,S);M.transmission>0?s.push(y):M.transparent===!0?l.push(y):i.push(y)}function p(m,x,M,T,R,S){const y=h(m,x,M,T,R,S);M.transmission>0?s.unshift(y):M.transparent===!0?l.unshift(y):i.unshift(y)}function _(m,x){i.length>1&&i.sort(m||iw),s.length>1&&s.sort(x||Wy),l.length>1&&l.sort(x||Wy)}function v(){for(let m=e,x=o.length;m<x;m++){const M=o[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:s,transparent:l,init:f,push:d,unshift:p,finish:v,sort:_}}function aw(){let o=new WeakMap;function e(s,l){const f=o.get(s);let h;return f===void 0?(h=new Zy,o.set(s,[h])):l>=f.length?(h=new Zy,f.push(h)):h=f[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function sw(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new k,color:new Me};break;case"SpotLight":i={position:new k,direction:new k,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new k,color:new Me,distance:0,decay:0};break;case"HemisphereLight":i={direction:new k,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":i={color:new Me,position:new k,halfWidth:new k,halfHeight:new k};break}return o[e.id]=i,i}}}function rw(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let ow=0;function lw(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function uw(o){const e=new sw,i=rw(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let _=0;_<9;_++)s.probe.push(new k);const l=new k,f=new Qe,h=new Qe;function d(_){let v=0,m=0,x=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let M=0,T=0,R=0,S=0,y=0,B=0,P=0,U=0,z=0,O=0,L=0;_.sort(lw);for(let D=0,A=_.length;D<A;D++){const G=_[D],st=G.color,nt=G.intensity,it=G.distance,q=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)v+=st.r*nt,m+=st.g*nt,x+=st.b*nt;else if(G.isLightProbe){for(let F=0;F<9;F++)s.probe[F].addScaledVector(G.sh.coefficients[F],nt);L++}else if(G.isDirectionalLight){const F=e.get(G);if(F.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const K=G.shadow,Y=i.get(G);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,s.directionalShadow[M]=Y,s.directionalShadowMap[M]=q,s.directionalShadowMatrix[M]=G.shadow.matrix,B++}s.directional[M]=F,M++}else if(G.isSpotLight){const F=e.get(G);F.position.setFromMatrixPosition(G.matrixWorld),F.color.copy(st).multiplyScalar(nt),F.distance=it,F.coneCos=Math.cos(G.angle),F.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),F.decay=G.decay,s.spot[R]=F;const K=G.shadow;if(G.map&&(s.spotLightMap[z]=G.map,z++,K.updateMatrices(G),G.castShadow&&O++),s.spotLightMatrix[R]=K.matrix,G.castShadow){const Y=i.get(G);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,s.spotShadow[R]=Y,s.spotShadowMap[R]=q,U++}R++}else if(G.isRectAreaLight){const F=e.get(G);F.color.copy(st).multiplyScalar(nt),F.halfWidth.set(G.width*.5,0,0),F.halfHeight.set(0,G.height*.5,0),s.rectArea[S]=F,S++}else if(G.isPointLight){const F=e.get(G);if(F.color.copy(G.color).multiplyScalar(G.intensity),F.distance=G.distance,F.decay=G.decay,G.castShadow){const K=G.shadow,Y=i.get(G);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,Y.shadowCameraNear=K.camera.near,Y.shadowCameraFar=K.camera.far,s.pointShadow[T]=Y,s.pointShadowMap[T]=q,s.pointShadowMatrix[T]=G.shadow.matrix,P++}s.point[T]=F,T++}else if(G.isHemisphereLight){const F=e.get(G);F.skyColor.copy(G.color).multiplyScalar(nt),F.groundColor.copy(G.groundColor).multiplyScalar(nt),s.hemi[y]=F,y++}}S>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ft.LTC_FLOAT_1,s.rectAreaLTC2=Ft.LTC_FLOAT_2):(s.rectAreaLTC1=Ft.LTC_HALF_1,s.rectAreaLTC2=Ft.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=m,s.ambient[2]=x;const H=s.hash;(H.directionalLength!==M||H.pointLength!==T||H.spotLength!==R||H.rectAreaLength!==S||H.hemiLength!==y||H.numDirectionalShadows!==B||H.numPointShadows!==P||H.numSpotShadows!==U||H.numSpotMaps!==z||H.numLightProbes!==L)&&(s.directional.length=M,s.spot.length=R,s.rectArea.length=S,s.point.length=T,s.hemi.length=y,s.directionalShadow.length=B,s.directionalShadowMap.length=B,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=U,s.spotShadowMap.length=U,s.directionalShadowMatrix.length=B,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=U+z-O,s.spotLightMap.length=z,s.numSpotLightShadowsWithMaps=O,s.numLightProbes=L,H.directionalLength=M,H.pointLength=T,H.spotLength=R,H.rectAreaLength=S,H.hemiLength=y,H.numDirectionalShadows=B,H.numPointShadows=P,H.numSpotShadows=U,H.numSpotMaps=z,H.numLightProbes=L,s.version=ow++)}function p(_,v){let m=0,x=0,M=0,T=0,R=0;const S=v.matrixWorldInverse;for(let y=0,B=_.length;y<B;y++){const P=_[y];if(P.isDirectionalLight){const U=s.directional[m];U.direction.setFromMatrixPosition(P.matrixWorld),l.setFromMatrixPosition(P.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(S),m++}else if(P.isSpotLight){const U=s.spot[M];U.position.setFromMatrixPosition(P.matrixWorld),U.position.applyMatrix4(S),U.direction.setFromMatrixPosition(P.matrixWorld),l.setFromMatrixPosition(P.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(S),M++}else if(P.isRectAreaLight){const U=s.rectArea[T];U.position.setFromMatrixPosition(P.matrixWorld),U.position.applyMatrix4(S),h.identity(),f.copy(P.matrixWorld),f.premultiply(S),h.extractRotation(f),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),U.halfWidth.applyMatrix4(h),U.halfHeight.applyMatrix4(h),T++}else if(P.isPointLight){const U=s.point[x];U.position.setFromMatrixPosition(P.matrixWorld),U.position.applyMatrix4(S),x++}else if(P.isHemisphereLight){const U=s.hemi[R];U.direction.setFromMatrixPosition(P.matrixWorld),U.direction.transformDirection(S),R++}}}return{setup:d,setupView:p,state:s}}function Ky(o){const e=new uw(o),i=[],s=[];function l(v){_.camera=v,i.length=0,s.length=0}function f(v){i.push(v)}function h(v){s.push(v)}function d(){e.setup(i)}function p(v){e.setupView(i,v)}const _={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:_,setupLights:d,setupLightsView:p,pushLight:f,pushShadow:h}}function cw(o){let e=new WeakMap;function i(l,f=0){const h=e.get(l);let d;return h===void 0?(d=new Ky(o),e.set(l,[d])):f>=h.length?(d=new Ky(o),h.push(d)):d=h[f],d}function s(){e=new WeakMap}return{get:i,dispose:s}}class fw extends ir{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=qT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class hw extends ir{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const dw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pw=`uniform sampler2D shadow_pass;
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
}`;function mw(o,e,i){let s=new Tm;const l=new ae,f=new ae,h=new an,d=new fw({depthPacking:jT}),p=new hw,_={},v=i.maxTextureSize,m={[vs]:ei,[ei]:vs,[Aa]:Aa},x=new ys({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:dw,fragmentShader:pw}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const T=new Ci;T.setAttribute("position",new Gi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new gi(T,x),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bx;let y=this.type;this.render=function(O,L,H){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||O.length===0)return;const D=o.getRenderTarget(),A=o.getActiveCubeFace(),G=o.getActiveMipmapLevel(),st=o.state;st.setBlending(gs),st.buffers.color.setClear(1,1,1,1),st.buffers.depth.setTest(!0),st.setScissorTest(!1);const nt=y!==ba&&this.type===ba,it=y===ba&&this.type!==ba;for(let q=0,F=O.length;q<F;q++){const K=O[q],Y=K.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;l.copy(Y.mapSize);const vt=Y.getFrameExtents();if(l.multiply(vt),f.copy(Y.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(f.x=Math.floor(v/vt.x),l.x=f.x*vt.x,Y.mapSize.x=f.x),l.y>v&&(f.y=Math.floor(v/vt.y),l.y=f.y*vt.y,Y.mapSize.y=f.y)),Y.map===null||nt===!0||it===!0){const Ot=this.type!==ba?{minFilter:Hi,magFilter:Hi}:{};Y.map!==null&&Y.map.dispose(),Y.map=new tr(l.x,l.y,Ot),Y.map.texture.name=K.name+".shadowMap",Y.camera.updateProjectionMatrix()}o.setRenderTarget(Y.map),o.clear();const St=Y.getViewportCount();for(let Ot=0;Ot<St;Ot++){const Yt=Y.getViewport(Ot);h.set(f.x*Yt.x,f.y*Yt.y,f.x*Yt.z,f.y*Yt.w),st.viewport(h),Y.updateMatrices(K,Ot),s=Y.getFrustum(),U(L,H,Y.camera,K,this.type)}Y.isPointLightShadow!==!0&&this.type===ba&&B(Y,H),Y.needsUpdate=!1}y=this.type,S.needsUpdate=!1,o.setRenderTarget(D,A,G)};function B(O,L){const H=e.update(R);x.defines.VSM_SAMPLES!==O.blurSamples&&(x.defines.VSM_SAMPLES=O.blurSamples,M.defines.VSM_SAMPLES=O.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new tr(l.x,l.y)),x.uniforms.shadow_pass.value=O.map.texture,x.uniforms.resolution.value=O.mapSize,x.uniforms.radius.value=O.radius,o.setRenderTarget(O.mapPass),o.clear(),o.renderBufferDirect(L,null,H,x,R,null),M.uniforms.shadow_pass.value=O.mapPass.texture,M.uniforms.resolution.value=O.mapSize,M.uniforms.radius.value=O.radius,o.setRenderTarget(O.map),o.clear(),o.renderBufferDirect(L,null,H,M,R,null)}function P(O,L,H,D){let A=null;const G=H.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(G!==void 0)A=G;else if(A=H.isPointLight===!0?p:d,o.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const st=A.uuid,nt=L.uuid;let it=_[st];it===void 0&&(it={},_[st]=it);let q=it[nt];q===void 0&&(q=A.clone(),it[nt]=q,L.addEventListener("dispose",z)),A=q}if(A.visible=L.visible,A.wireframe=L.wireframe,D===ba?A.side=L.shadowSide!==null?L.shadowSide:L.side:A.side=L.shadowSide!==null?L.shadowSide:m[L.side],A.alphaMap=L.alphaMap,A.alphaTest=L.alphaTest,A.map=L.map,A.clipShadows=L.clipShadows,A.clippingPlanes=L.clippingPlanes,A.clipIntersection=L.clipIntersection,A.displacementMap=L.displacementMap,A.displacementScale=L.displacementScale,A.displacementBias=L.displacementBias,A.wireframeLinewidth=L.wireframeLinewidth,A.linewidth=L.linewidth,H.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const st=o.properties.get(A);st.light=H}return A}function U(O,L,H,D,A){if(O.visible===!1)return;if(O.layers.test(L.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&A===ba)&&(!O.frustumCulled||s.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,O.matrixWorld);const nt=e.update(O),it=O.material;if(Array.isArray(it)){const q=nt.groups;for(let F=0,K=q.length;F<K;F++){const Y=q[F],vt=it[Y.materialIndex];if(vt&&vt.visible){const St=P(O,vt,D,A);O.onBeforeShadow(o,O,L,H,nt,St,Y),o.renderBufferDirect(H,null,nt,St,O,Y),O.onAfterShadow(o,O,L,H,nt,St,Y)}}}else if(it.visible){const q=P(O,it,D,A);O.onBeforeShadow(o,O,L,H,nt,q,null),o.renderBufferDirect(H,null,nt,q,O,null),O.onAfterShadow(o,O,L,H,nt,q,null)}}const st=O.children;for(let nt=0,it=st.length;nt<it;nt++)U(st[nt],L,H,D,A)}function z(O){O.target.removeEventListener("dispose",z);for(const H in _){const D=_[H],A=O.target.uuid;A in D&&(D[A].dispose(),delete D[A])}}}const gw={[Ep]:Tp,[bp]:Cp,[Ap]:wp,[mo]:Rp,[Tp]:Ep,[Cp]:bp,[wp]:Ap,[Rp]:mo};function _w(o,e){function i(){let V=!1;const Ut=new an;let ut=null;const gt=new an(0,0,0,0);return{setMask:function(Et){ut!==Et&&!V&&(o.colorMask(Et,Et,Et,Et),ut=Et)},setLocked:function(Et){V=Et},setClear:function(Et,wt,Wt,Le,Ke){Ke===!0&&(Et*=Le,wt*=Le,Wt*=Le),Ut.set(Et,wt,Wt,Le),gt.equals(Ut)===!1&&(o.clearColor(Et,wt,Wt,Le),gt.copy(Ut))},reset:function(){V=!1,ut=null,gt.set(-1,0,0,0)}}}function s(){let V=!1,Ut=!1,ut=null,gt=null,Et=null;return{setReversed:function(wt){if(Ut!==wt){const Wt=e.get("EXT_clip_control");Ut?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);const Le=Et;Et=null,this.setClear(Le)}Ut=wt},getReversed:function(){return Ut},setTest:function(wt){wt?ht(o.DEPTH_TEST):Dt(o.DEPTH_TEST)},setMask:function(wt){ut!==wt&&!V&&(o.depthMask(wt),ut=wt)},setFunc:function(wt){if(Ut&&(wt=gw[wt]),gt!==wt){switch(wt){case Ep:o.depthFunc(o.NEVER);break;case Tp:o.depthFunc(o.ALWAYS);break;case bp:o.depthFunc(o.LESS);break;case mo:o.depthFunc(o.LEQUAL);break;case Ap:o.depthFunc(o.EQUAL);break;case Rp:o.depthFunc(o.GEQUAL);break;case Cp:o.depthFunc(o.GREATER);break;case wp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}gt=wt}},setLocked:function(wt){V=wt},setClear:function(wt){Et!==wt&&(Ut&&(wt=1-wt),o.clearDepth(wt),Et=wt)},reset:function(){V=!1,ut=null,gt=null,Et=null,Ut=!1}}}function l(){let V=!1,Ut=null,ut=null,gt=null,Et=null,wt=null,Wt=null,Le=null,Ke=null;return{setTest:function(he){V||(he?ht(o.STENCIL_TEST):Dt(o.STENCIL_TEST))},setMask:function(he){Ut!==he&&!V&&(o.stencilMask(he),Ut=he)},setFunc:function(he,_e,Oe){(ut!==he||gt!==_e||Et!==Oe)&&(o.stencilFunc(he,_e,Oe),ut=he,gt=_e,Et=Oe)},setOp:function(he,_e,Oe){(wt!==he||Wt!==_e||Le!==Oe)&&(o.stencilOp(he,_e,Oe),wt=he,Wt=_e,Le=Oe)},setLocked:function(he){V=he},setClear:function(he){Ke!==he&&(o.clearStencil(he),Ke=he)},reset:function(){V=!1,Ut=null,ut=null,gt=null,Et=null,wt=null,Wt=null,Le=null,Ke=null}}}const f=new i,h=new s,d=new l,p=new WeakMap,_=new WeakMap;let v={},m={},x=new WeakMap,M=[],T=null,R=!1,S=null,y=null,B=null,P=null,U=null,z=null,O=null,L=new Me(0,0,0),H=0,D=!1,A=null,G=null,st=null,nt=null,it=null;const q=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,K=0;const Y=o.getParameter(o.VERSION);Y.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(Y)[1]),F=K>=1):Y.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),F=K>=2);let vt=null,St={};const Ot=o.getParameter(o.SCISSOR_BOX),Yt=o.getParameter(o.VIEWPORT),se=new an().fromArray(Ot),w=new an().fromArray(Yt);function j(V,Ut,ut,gt){const Et=new Uint8Array(4),wt=o.createTexture();o.bindTexture(V,wt),o.texParameteri(V,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(V,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Wt=0;Wt<ut;Wt++)V===o.TEXTURE_3D||V===o.TEXTURE_2D_ARRAY?o.texImage3D(Ut,0,o.RGBA,1,1,gt,0,o.RGBA,o.UNSIGNED_BYTE,Et):o.texImage2D(Ut+Wt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Et);return wt}const yt={};yt[o.TEXTURE_2D]=j(o.TEXTURE_2D,o.TEXTURE_2D,1),yt[o.TEXTURE_CUBE_MAP]=j(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[o.TEXTURE_2D_ARRAY]=j(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),yt[o.TEXTURE_3D]=j(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ht(o.DEPTH_TEST),h.setFunc(mo),ce(!1),ne(ty),ht(o.CULL_FACE),J(gs);function ht(V){v[V]!==!0&&(o.enable(V),v[V]=!0)}function Dt(V){v[V]!==!1&&(o.disable(V),v[V]=!1)}function zt(V,Ut){return m[V]!==Ut?(o.bindFramebuffer(V,Ut),m[V]=Ut,V===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Ut),V===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Ut),!0):!1}function Vt(V,Ut){let ut=M,gt=!1;if(V){ut=x.get(Ut),ut===void 0&&(ut=[],x.set(Ut,ut));const Et=V.textures;if(ut.length!==Et.length||ut[0]!==o.COLOR_ATTACHMENT0){for(let wt=0,Wt=Et.length;wt<Wt;wt++)ut[wt]=o.COLOR_ATTACHMENT0+wt;ut.length=Et.length,gt=!0}}else ut[0]!==o.BACK&&(ut[0]=o.BACK,gt=!0);gt&&o.drawBuffers(ut)}function Ct(V){return T!==V?(o.useProgram(V),T=V,!0):!1}const Lt={[Zs]:o.FUNC_ADD,[yT]:o.FUNC_SUBTRACT,[xT]:o.FUNC_REVERSE_SUBTRACT};Lt[ST]=o.MIN,Lt[MT]=o.MAX;const Ce={[ET]:o.ZERO,[TT]:o.ONE,[bT]:o.SRC_COLOR,[Sp]:o.SRC_ALPHA,[UT]:o.SRC_ALPHA_SATURATE,[wT]:o.DST_COLOR,[RT]:o.DST_ALPHA,[AT]:o.ONE_MINUS_SRC_COLOR,[Mp]:o.ONE_MINUS_SRC_ALPHA,[DT]:o.ONE_MINUS_DST_COLOR,[CT]:o.ONE_MINUS_DST_ALPHA,[LT]:o.CONSTANT_COLOR,[NT]:o.ONE_MINUS_CONSTANT_COLOR,[OT]:o.CONSTANT_ALPHA,[PT]:o.ONE_MINUS_CONSTANT_ALPHA};function J(V,Ut,ut,gt,Et,wt,Wt,Le,Ke,he){if(V===gs){R===!0&&(Dt(o.BLEND),R=!1);return}if(R===!1&&(ht(o.BLEND),R=!0),V!==vT){if(V!==S||he!==D){if((y!==Zs||U!==Zs)&&(o.blendEquation(o.FUNC_ADD),y=Zs,U=Zs),he)switch(V){case co:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case ey:o.blendFunc(o.ONE,o.ONE);break;case ny:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case iy:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case co:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case ey:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case ny:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case iy:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}B=null,P=null,z=null,O=null,L.set(0,0,0),H=0,S=V,D=he}return}Et=Et||Ut,wt=wt||ut,Wt=Wt||gt,(Ut!==y||Et!==U)&&(o.blendEquationSeparate(Lt[Ut],Lt[Et]),y=Ut,U=Et),(ut!==B||gt!==P||wt!==z||Wt!==O)&&(o.blendFuncSeparate(Ce[ut],Ce[gt],Ce[wt],Ce[Wt]),B=ut,P=gt,z=wt,O=Wt),(Le.equals(L)===!1||Ke!==H)&&(o.blendColor(Le.r,Le.g,Le.b,Ke),L.copy(Le),H=Ke),S=V,D=!1}function sn(V,Ut){V.side===Aa?Dt(o.CULL_FACE):ht(o.CULL_FACE);let ut=V.side===ei;Ut&&(ut=!ut),ce(ut),V.blending===co&&V.transparent===!1?J(gs):J(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),h.setFunc(V.depthFunc),h.setTest(V.depthTest),h.setMask(V.depthWrite),f.setMask(V.colorWrite);const gt=V.stencilWrite;d.setTest(gt),gt&&(d.setMask(V.stencilWriteMask),d.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),d.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ye(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ht(o.SAMPLE_ALPHA_TO_COVERAGE):Dt(o.SAMPLE_ALPHA_TO_COVERAGE)}function ce(V){A!==V&&(V?o.frontFace(o.CW):o.frontFace(o.CCW),A=V)}function ne(V){V!==mT?(ht(o.CULL_FACE),V!==G&&(V===ty?o.cullFace(o.BACK):V===gT?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Dt(o.CULL_FACE),G=V}function Pt(V){V!==st&&(F&&o.lineWidth(V),st=V)}function ye(V,Ut,ut){V?(ht(o.POLYGON_OFFSET_FILL),(nt!==Ut||it!==ut)&&(o.polygonOffset(Ut,ut),nt=Ut,it=ut)):Dt(o.POLYGON_OFFSET_FILL)}function Jt(V){V?ht(o.SCISSOR_TEST):Dt(o.SCISSOR_TEST)}function N(V){V===void 0&&(V=o.TEXTURE0+q-1),vt!==V&&(o.activeTexture(V),vt=V)}function b(V,Ut,ut){ut===void 0&&(vt===null?ut=o.TEXTURE0+q-1:ut=vt);let gt=St[ut];gt===void 0&&(gt={type:void 0,texture:void 0},St[ut]=gt),(gt.type!==V||gt.texture!==Ut)&&(vt!==ut&&(o.activeTexture(ut),vt=ut),o.bindTexture(V,Ut||yt[V]),gt.type=V,gt.texture=Ut)}function rt(){const V=St[vt];V!==void 0&&V.type!==void 0&&(o.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function xt(){try{o.compressedTexImage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Mt(){try{o.compressedTexImage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function _t(){try{o.texSubImage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function jt(){try{o.texSubImage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function It(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Bt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function re(){try{o.texStorage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function bt(){try{o.texStorage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Xt(){try{o.texImage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function dt(){try{o.texImage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Tt(V){se.equals(V)===!1&&(o.scissor(V.x,V.y,V.z,V.w),se.copy(V))}function At(V){w.equals(V)===!1&&(o.viewport(V.x,V.y,V.z,V.w),w.copy(V))}function $t(V,Ut){let ut=_.get(Ut);ut===void 0&&(ut=new WeakMap,_.set(Ut,ut));let gt=ut.get(V);gt===void 0&&(gt=o.getUniformBlockIndex(Ut,V.name),ut.set(V,gt))}function ie(V,Ut){const gt=_.get(Ut).get(V);p.get(Ut)!==gt&&(o.uniformBlockBinding(Ut,gt,V.__bindingPointIndex),p.set(Ut,gt))}function ue(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},vt=null,St={},m={},x=new WeakMap,M=[],T=null,R=!1,S=null,y=null,B=null,P=null,U=null,z=null,O=null,L=new Me(0,0,0),H=0,D=!1,A=null,G=null,st=null,nt=null,it=null,se.set(0,0,o.canvas.width,o.canvas.height),w.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:ht,disable:Dt,bindFramebuffer:zt,drawBuffers:Vt,useProgram:Ct,setBlending:J,setMaterial:sn,setFlipSided:ce,setCullFace:ne,setLineWidth:Pt,setPolygonOffset:ye,setScissorTest:Jt,activeTexture:N,bindTexture:b,unbindTexture:rt,compressedTexImage2D:xt,compressedTexImage3D:Mt,texImage2D:Xt,texImage3D:dt,updateUBOMapping:$t,uniformBlockBinding:ie,texStorage2D:re,texStorage3D:bt,texSubImage2D:_t,texSubImage3D:jt,compressedTexSubImage2D:It,compressedTexSubImage3D:Bt,scissor:Tt,viewport:At,reset:ue}}function Qy(o,e,i,s){const l=vw(s);switch(i){case Ux:return o*e;case Nx:return o*e;case Ox:return o*e*2;case Px:return o*e/l.components*l.byteLength;case ym:return o*e/l.components*l.byteLength;case zx:return o*e*2/l.components*l.byteLength;case xm:return o*e*2/l.components*l.byteLength;case Lx:return o*e*3/l.components*l.byteLength;case Fi:return o*e*4/l.components*l.byteLength;case Sm:return o*e*4/l.components*l.byteLength;case Hc:case Gc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Vc:case Xc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Pp:case Ip:return Math.max(o,16)*Math.max(e,8)/4;case Op:case zp:return Math.max(o,8)*Math.max(e,8)/2;case Bp:case Fp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Hp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Gp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Vp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Xp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case kp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Yp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case qp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case jp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Wp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Zp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Kp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Qp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Jp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case $p:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case tm:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case kc:case em:case nm:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Ix:case im:return Math.ceil(o/4)*Math.ceil(e/4)*8;case am:case sm:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function vw(o){switch(o){case Ua:case Cx:return{byteLength:1,components:1};case zl:case wx:case Bl:return{byteLength:2,components:1};case _m:case vm:return{byteLength:2,components:4};case $s:case gm:case Ra:return{byteLength:4,components:1};case Dx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}function yw(o,e,i,s,l,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),_=new ae,v=new WeakMap;let m;const x=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(N,b){return M?new OffscreenCanvas(N,b):jc("canvas")}function R(N,b,rt){let xt=1;const Mt=Jt(N);if((Mt.width>rt||Mt.height>rt)&&(xt=rt/Math.max(Mt.width,Mt.height)),xt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const _t=Math.floor(xt*Mt.width),jt=Math.floor(xt*Mt.height);m===void 0&&(m=T(_t,jt));const It=b?T(_t,jt):m;return It.width=_t,It.height=jt,It.getContext("2d").drawImage(N,0,0,_t,jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+_t+"x"+jt+")."),It}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),N;return N}function S(N){return N.generateMipmaps}function y(N){o.generateMipmap(N)}function B(N){return N.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?o.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function P(N,b,rt,xt,Mt=!1){if(N!==null){if(o[N]!==void 0)return o[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let _t=b;if(b===o.RED&&(rt===o.FLOAT&&(_t=o.R32F),rt===o.HALF_FLOAT&&(_t=o.R16F),rt===o.UNSIGNED_BYTE&&(_t=o.R8)),b===o.RED_INTEGER&&(rt===o.UNSIGNED_BYTE&&(_t=o.R8UI),rt===o.UNSIGNED_SHORT&&(_t=o.R16UI),rt===o.UNSIGNED_INT&&(_t=o.R32UI),rt===o.BYTE&&(_t=o.R8I),rt===o.SHORT&&(_t=o.R16I),rt===o.INT&&(_t=o.R32I)),b===o.RG&&(rt===o.FLOAT&&(_t=o.RG32F),rt===o.HALF_FLOAT&&(_t=o.RG16F),rt===o.UNSIGNED_BYTE&&(_t=o.RG8)),b===o.RG_INTEGER&&(rt===o.UNSIGNED_BYTE&&(_t=o.RG8UI),rt===o.UNSIGNED_SHORT&&(_t=o.RG16UI),rt===o.UNSIGNED_INT&&(_t=o.RG32UI),rt===o.BYTE&&(_t=o.RG8I),rt===o.SHORT&&(_t=o.RG16I),rt===o.INT&&(_t=o.RG32I)),b===o.RGB_INTEGER&&(rt===o.UNSIGNED_BYTE&&(_t=o.RGB8UI),rt===o.UNSIGNED_SHORT&&(_t=o.RGB16UI),rt===o.UNSIGNED_INT&&(_t=o.RGB32UI),rt===o.BYTE&&(_t=o.RGB8I),rt===o.SHORT&&(_t=o.RGB16I),rt===o.INT&&(_t=o.RGB32I)),b===o.RGBA_INTEGER&&(rt===o.UNSIGNED_BYTE&&(_t=o.RGBA8UI),rt===o.UNSIGNED_SHORT&&(_t=o.RGBA16UI),rt===o.UNSIGNED_INT&&(_t=o.RGBA32UI),rt===o.BYTE&&(_t=o.RGBA8I),rt===o.SHORT&&(_t=o.RGBA16I),rt===o.INT&&(_t=o.RGBA32I)),b===o.RGB&&rt===o.UNSIGNED_INT_5_9_9_9_REV&&(_t=o.RGB9_E5),b===o.RGBA){const jt=Mt?$c:Ue.getTransfer(xt);rt===o.FLOAT&&(_t=o.RGBA32F),rt===o.HALF_FLOAT&&(_t=o.RGBA16F),rt===o.UNSIGNED_BYTE&&(_t=jt===ke?o.SRGB8_ALPHA8:o.RGBA8),rt===o.UNSIGNED_SHORT_4_4_4_4&&(_t=o.RGBA4),rt===o.UNSIGNED_SHORT_5_5_5_1&&(_t=o.RGB5_A1)}return(_t===o.R16F||_t===o.R32F||_t===o.RG16F||_t===o.RG32F||_t===o.RGBA16F||_t===o.RGBA32F)&&e.get("EXT_color_buffer_float"),_t}function U(N,b){let rt;return N?b===null||b===$s||b===vo?rt=o.DEPTH24_STENCIL8:b===Ra?rt=o.DEPTH32F_STENCIL8:b===zl&&(rt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===$s||b===vo?rt=o.DEPTH_COMPONENT24:b===Ra?rt=o.DEPTH_COMPONENT32F:b===zl&&(rt=o.DEPTH_COMPONENT16),rt}function z(N,b){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==Hi&&N.minFilter!==na?Math.log2(Math.max(b.width,b.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?b.mipmaps.length:1}function O(N){const b=N.target;b.removeEventListener("dispose",O),H(b),b.isVideoTexture&&v.delete(b)}function L(N){const b=N.target;b.removeEventListener("dispose",L),A(b)}function H(N){const b=s.get(N);if(b.__webglInit===void 0)return;const rt=N.source,xt=x.get(rt);if(xt){const Mt=xt[b.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&D(N),Object.keys(xt).length===0&&x.delete(rt)}s.remove(N)}function D(N){const b=s.get(N);o.deleteTexture(b.__webglTexture);const rt=N.source,xt=x.get(rt);delete xt[b.__cacheKey],h.memory.textures--}function A(N){const b=s.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),s.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(b.__webglFramebuffer[xt]))for(let Mt=0;Mt<b.__webglFramebuffer[xt].length;Mt++)o.deleteFramebuffer(b.__webglFramebuffer[xt][Mt]);else o.deleteFramebuffer(b.__webglFramebuffer[xt]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[xt])}else{if(Array.isArray(b.__webglFramebuffer))for(let xt=0;xt<b.__webglFramebuffer.length;xt++)o.deleteFramebuffer(b.__webglFramebuffer[xt]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let xt=0;xt<b.__webglColorRenderbuffer.length;xt++)b.__webglColorRenderbuffer[xt]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[xt]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const rt=N.textures;for(let xt=0,Mt=rt.length;xt<Mt;xt++){const _t=s.get(rt[xt]);_t.__webglTexture&&(o.deleteTexture(_t.__webglTexture),h.memory.textures--),s.remove(rt[xt])}s.remove(N)}let G=0;function st(){G=0}function nt(){const N=G;return N>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+l.maxTextures),G+=1,N}function it(N){const b=[];return b.push(N.wrapS),b.push(N.wrapT),b.push(N.wrapR||0),b.push(N.magFilter),b.push(N.minFilter),b.push(N.anisotropy),b.push(N.internalFormat),b.push(N.format),b.push(N.type),b.push(N.generateMipmaps),b.push(N.premultiplyAlpha),b.push(N.flipY),b.push(N.unpackAlignment),b.push(N.colorSpace),b.join()}function q(N,b){const rt=s.get(N);if(N.isVideoTexture&&Pt(N),N.isRenderTargetTexture===!1&&N.version>0&&rt.__version!==N.version){const xt=N.image;if(xt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{w(rt,N,b);return}}i.bindTexture(o.TEXTURE_2D,rt.__webglTexture,o.TEXTURE0+b)}function F(N,b){const rt=s.get(N);if(N.version>0&&rt.__version!==N.version){w(rt,N,b);return}i.bindTexture(o.TEXTURE_2D_ARRAY,rt.__webglTexture,o.TEXTURE0+b)}function K(N,b){const rt=s.get(N);if(N.version>0&&rt.__version!==N.version){w(rt,N,b);return}i.bindTexture(o.TEXTURE_3D,rt.__webglTexture,o.TEXTURE0+b)}function Y(N,b){const rt=s.get(N);if(N.version>0&&rt.__version!==N.version){j(rt,N,b);return}i.bindTexture(o.TEXTURE_CUBE_MAP,rt.__webglTexture,o.TEXTURE0+b)}const vt={[Lp]:o.REPEAT,[Qs]:o.CLAMP_TO_EDGE,[Np]:o.MIRRORED_REPEAT},St={[Hi]:o.NEAREST,[YT]:o.NEAREST_MIPMAP_NEAREST,[lc]:o.NEAREST_MIPMAP_LINEAR,[na]:o.LINEAR,[Fd]:o.LINEAR_MIPMAP_NEAREST,[Js]:o.LINEAR_MIPMAP_LINEAR},Ot={[ZT]:o.NEVER,[eb]:o.ALWAYS,[KT]:o.LESS,[Fx]:o.LEQUAL,[QT]:o.EQUAL,[tb]:o.GEQUAL,[JT]:o.GREATER,[$T]:o.NOTEQUAL};function Yt(N,b){if(b.type===Ra&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===na||b.magFilter===Fd||b.magFilter===lc||b.magFilter===Js||b.minFilter===na||b.minFilter===Fd||b.minFilter===lc||b.minFilter===Js)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(N,o.TEXTURE_WRAP_S,vt[b.wrapS]),o.texParameteri(N,o.TEXTURE_WRAP_T,vt[b.wrapT]),(N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY)&&o.texParameteri(N,o.TEXTURE_WRAP_R,vt[b.wrapR]),o.texParameteri(N,o.TEXTURE_MAG_FILTER,St[b.magFilter]),o.texParameteri(N,o.TEXTURE_MIN_FILTER,St[b.minFilter]),b.compareFunction&&(o.texParameteri(N,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(N,o.TEXTURE_COMPARE_FUNC,Ot[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Hi||b.minFilter!==lc&&b.minFilter!==Js||b.type===Ra&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||s.get(b).__currentAnisotropy){const rt=e.get("EXT_texture_filter_anisotropic");o.texParameterf(N,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,l.getMaxAnisotropy())),s.get(b).__currentAnisotropy=b.anisotropy}}}function se(N,b){let rt=!1;N.__webglInit===void 0&&(N.__webglInit=!0,b.addEventListener("dispose",O));const xt=b.source;let Mt=x.get(xt);Mt===void 0&&(Mt={},x.set(xt,Mt));const _t=it(b);if(_t!==N.__cacheKey){Mt[_t]===void 0&&(Mt[_t]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,rt=!0),Mt[_t].usedTimes++;const jt=Mt[N.__cacheKey];jt!==void 0&&(Mt[N.__cacheKey].usedTimes--,jt.usedTimes===0&&D(b)),N.__cacheKey=_t,N.__webglTexture=Mt[_t].texture}return rt}function w(N,b,rt){let xt=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(xt=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(xt=o.TEXTURE_3D);const Mt=se(N,b),_t=b.source;i.bindTexture(xt,N.__webglTexture,o.TEXTURE0+rt);const jt=s.get(_t);if(_t.version!==jt.__version||Mt===!0){i.activeTexture(o.TEXTURE0+rt);const It=Ue.getPrimaries(Ue.workingColorSpace),Bt=b.colorSpace===ms?null:Ue.getPrimaries(b.colorSpace),re=b.colorSpace===ms||It===Bt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let bt=R(b.image,!1,l.maxTextureSize);bt=ye(b,bt);const Xt=f.convert(b.format,b.colorSpace),dt=f.convert(b.type);let Tt=P(b.internalFormat,Xt,dt,b.colorSpace,b.isVideoTexture);Yt(xt,b);let At;const $t=b.mipmaps,ie=b.isVideoTexture!==!0,ue=jt.__version===void 0||Mt===!0,V=_t.dataReady,Ut=z(b,bt);if(b.isDepthTexture)Tt=U(b.format===yo,b.type),ue&&(ie?i.texStorage2D(o.TEXTURE_2D,1,Tt,bt.width,bt.height):i.texImage2D(o.TEXTURE_2D,0,Tt,bt.width,bt.height,0,Xt,dt,null));else if(b.isDataTexture)if($t.length>0){ie&&ue&&i.texStorage2D(o.TEXTURE_2D,Ut,Tt,$t[0].width,$t[0].height);for(let ut=0,gt=$t.length;ut<gt;ut++)At=$t[ut],ie?V&&i.texSubImage2D(o.TEXTURE_2D,ut,0,0,At.width,At.height,Xt,dt,At.data):i.texImage2D(o.TEXTURE_2D,ut,Tt,At.width,At.height,0,Xt,dt,At.data);b.generateMipmaps=!1}else ie?(ue&&i.texStorage2D(o.TEXTURE_2D,Ut,Tt,bt.width,bt.height),V&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,bt.width,bt.height,Xt,dt,bt.data)):i.texImage2D(o.TEXTURE_2D,0,Tt,bt.width,bt.height,0,Xt,dt,bt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ie&&ue&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Ut,Tt,$t[0].width,$t[0].height,bt.depth);for(let ut=0,gt=$t.length;ut<gt;ut++)if(At=$t[ut],b.format!==Fi)if(Xt!==null)if(ie){if(V)if(b.layerUpdates.size>0){const Et=Qy(At.width,At.height,b.format,b.type);for(const wt of b.layerUpdates){const Wt=At.data.subarray(wt*Et/At.data.BYTES_PER_ELEMENT,(wt+1)*Et/At.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ut,0,0,wt,At.width,At.height,1,Xt,Wt)}b.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ut,0,0,0,At.width,At.height,bt.depth,Xt,At.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ut,Tt,At.width,At.height,bt.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?V&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ut,0,0,0,At.width,At.height,bt.depth,Xt,dt,At.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ut,Tt,At.width,At.height,bt.depth,0,Xt,dt,At.data)}else{ie&&ue&&i.texStorage2D(o.TEXTURE_2D,Ut,Tt,$t[0].width,$t[0].height);for(let ut=0,gt=$t.length;ut<gt;ut++)At=$t[ut],b.format!==Fi?Xt!==null?ie?V&&i.compressedTexSubImage2D(o.TEXTURE_2D,ut,0,0,At.width,At.height,Xt,At.data):i.compressedTexImage2D(o.TEXTURE_2D,ut,Tt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?V&&i.texSubImage2D(o.TEXTURE_2D,ut,0,0,At.width,At.height,Xt,dt,At.data):i.texImage2D(o.TEXTURE_2D,ut,Tt,At.width,At.height,0,Xt,dt,At.data)}else if(b.isDataArrayTexture)if(ie){if(ue&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Ut,Tt,bt.width,bt.height,bt.depth),V)if(b.layerUpdates.size>0){const ut=Qy(bt.width,bt.height,b.format,b.type);for(const gt of b.layerUpdates){const Et=bt.data.subarray(gt*ut/bt.data.BYTES_PER_ELEMENT,(gt+1)*ut/bt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,gt,bt.width,bt.height,1,Xt,dt,Et)}b.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Xt,dt,bt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Tt,bt.width,bt.height,bt.depth,0,Xt,dt,bt.data);else if(b.isData3DTexture)ie?(ue&&i.texStorage3D(o.TEXTURE_3D,Ut,Tt,bt.width,bt.height,bt.depth),V&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Xt,dt,bt.data)):i.texImage3D(o.TEXTURE_3D,0,Tt,bt.width,bt.height,bt.depth,0,Xt,dt,bt.data);else if(b.isFramebufferTexture){if(ue)if(ie)i.texStorage2D(o.TEXTURE_2D,Ut,Tt,bt.width,bt.height);else{let ut=bt.width,gt=bt.height;for(let Et=0;Et<Ut;Et++)i.texImage2D(o.TEXTURE_2D,Et,Tt,ut,gt,0,Xt,dt,null),ut>>=1,gt>>=1}}else if($t.length>0){if(ie&&ue){const ut=Jt($t[0]);i.texStorage2D(o.TEXTURE_2D,Ut,Tt,ut.width,ut.height)}for(let ut=0,gt=$t.length;ut<gt;ut++)At=$t[ut],ie?V&&i.texSubImage2D(o.TEXTURE_2D,ut,0,0,Xt,dt,At):i.texImage2D(o.TEXTURE_2D,ut,Tt,Xt,dt,At);b.generateMipmaps=!1}else if(ie){if(ue){const ut=Jt(bt);i.texStorage2D(o.TEXTURE_2D,Ut,Tt,ut.width,ut.height)}V&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Xt,dt,bt)}else i.texImage2D(o.TEXTURE_2D,0,Tt,Xt,dt,bt);S(b)&&y(xt),jt.__version=_t.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function j(N,b,rt){if(b.image.length!==6)return;const xt=se(N,b),Mt=b.source;i.bindTexture(o.TEXTURE_CUBE_MAP,N.__webglTexture,o.TEXTURE0+rt);const _t=s.get(Mt);if(Mt.version!==_t.__version||xt===!0){i.activeTexture(o.TEXTURE0+rt);const jt=Ue.getPrimaries(Ue.workingColorSpace),It=b.colorSpace===ms?null:Ue.getPrimaries(b.colorSpace),Bt=b.colorSpace===ms||jt===It?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);const re=b.isCompressedTexture||b.image[0].isCompressedTexture,bt=b.image[0]&&b.image[0].isDataTexture,Xt=[];for(let gt=0;gt<6;gt++)!re&&!bt?Xt[gt]=R(b.image[gt],!0,l.maxCubemapSize):Xt[gt]=bt?b.image[gt].image:b.image[gt],Xt[gt]=ye(b,Xt[gt]);const dt=Xt[0],Tt=f.convert(b.format,b.colorSpace),At=f.convert(b.type),$t=P(b.internalFormat,Tt,At,b.colorSpace),ie=b.isVideoTexture!==!0,ue=_t.__version===void 0||xt===!0,V=Mt.dataReady;let Ut=z(b,dt);Yt(o.TEXTURE_CUBE_MAP,b);let ut;if(re){ie&&ue&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Ut,$t,dt.width,dt.height);for(let gt=0;gt<6;gt++){ut=Xt[gt].mipmaps;for(let Et=0;Et<ut.length;Et++){const wt=ut[Et];b.format!==Fi?Tt!==null?ie?V&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Et,0,0,wt.width,wt.height,Tt,wt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Et,$t,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ie?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Et,0,0,wt.width,wt.height,Tt,At,wt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Et,$t,wt.width,wt.height,0,Tt,At,wt.data)}}}else{if(ut=b.mipmaps,ie&&ue){ut.length>0&&Ut++;const gt=Jt(Xt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Ut,$t,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(bt){ie?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Xt[gt].width,Xt[gt].height,Tt,At,Xt[gt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,$t,Xt[gt].width,Xt[gt].height,0,Tt,At,Xt[gt].data);for(let Et=0;Et<ut.length;Et++){const Wt=ut[Et].image[gt].image;ie?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Et+1,0,0,Wt.width,Wt.height,Tt,At,Wt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Et+1,$t,Wt.width,Wt.height,0,Tt,At,Wt.data)}}else{ie?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Tt,At,Xt[gt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,$t,Tt,At,Xt[gt]);for(let Et=0;Et<ut.length;Et++){const wt=ut[Et];ie?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Et+1,0,0,Tt,At,wt.image[gt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Et+1,$t,Tt,At,wt.image[gt])}}}S(b)&&y(o.TEXTURE_CUBE_MAP),_t.__version=Mt.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function yt(N,b,rt,xt,Mt,_t){const jt=f.convert(rt.format,rt.colorSpace),It=f.convert(rt.type),Bt=P(rt.internalFormat,jt,It,rt.colorSpace),re=s.get(b),bt=s.get(rt);if(bt.__renderTarget=b,!re.__hasExternalTextures){const Xt=Math.max(1,b.width>>_t),dt=Math.max(1,b.height>>_t);Mt===o.TEXTURE_3D||Mt===o.TEXTURE_2D_ARRAY?i.texImage3D(Mt,_t,Bt,Xt,dt,b.depth,0,jt,It,null):i.texImage2D(Mt,_t,Bt,Xt,dt,0,jt,It,null)}i.bindFramebuffer(o.FRAMEBUFFER,N),ne(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,xt,Mt,bt.__webglTexture,0,ce(b)):(Mt===o.TEXTURE_2D||Mt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,xt,Mt,bt.__webglTexture,_t),i.bindFramebuffer(o.FRAMEBUFFER,null)}function ht(N,b,rt){if(o.bindRenderbuffer(o.RENDERBUFFER,N),b.depthBuffer){const xt=b.depthTexture,Mt=xt&&xt.isDepthTexture?xt.type:null,_t=U(b.stencilBuffer,Mt),jt=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,It=ce(b);ne(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,It,_t,b.width,b.height):rt?o.renderbufferStorageMultisample(o.RENDERBUFFER,It,_t,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,_t,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,jt,o.RENDERBUFFER,N)}else{const xt=b.textures;for(let Mt=0;Mt<xt.length;Mt++){const _t=xt[Mt],jt=f.convert(_t.format,_t.colorSpace),It=f.convert(_t.type),Bt=P(_t.internalFormat,jt,It,_t.colorSpace),re=ce(b);rt&&ne(b)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,re,Bt,b.width,b.height):ne(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,re,Bt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,Bt,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Dt(N,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,N),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const xt=s.get(b.depthTexture);xt.__renderTarget=b,(!xt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),q(b.depthTexture,0);const Mt=xt.__webglTexture,_t=ce(b);if(b.depthTexture.format===fo)ne(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0,_t):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0);else if(b.depthTexture.format===yo)ne(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0,_t):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function zt(N){const b=s.get(N),rt=N.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==N.depthTexture){const xt=N.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),xt){const Mt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,xt.removeEventListener("dispose",Mt)};xt.addEventListener("dispose",Mt),b.__depthDisposeCallback=Mt}b.__boundDepthTexture=xt}if(N.depthTexture&&!b.__autoAllocateDepthBuffer){if(rt)throw new Error("target.depthTexture not supported in Cube render targets");Dt(b.__webglFramebuffer,N)}else if(rt){b.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[xt]),b.__webglDepthbuffer[xt]===void 0)b.__webglDepthbuffer[xt]=o.createRenderbuffer(),ht(b.__webglDepthbuffer[xt],N,!1);else{const Mt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,_t=b.__webglDepthbuffer[xt];o.bindRenderbuffer(o.RENDERBUFFER,_t),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,_t)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),ht(b.__webglDepthbuffer,N,!1);else{const xt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Mt=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,xt,o.RENDERBUFFER,Mt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Vt(N,b,rt){const xt=s.get(N);b!==void 0&&yt(xt.__webglFramebuffer,N,N.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),rt!==void 0&&zt(N)}function Ct(N){const b=N.texture,rt=s.get(N),xt=s.get(b);N.addEventListener("dispose",L);const Mt=N.textures,_t=N.isWebGLCubeRenderTarget===!0,jt=Mt.length>1;if(jt||(xt.__webglTexture===void 0&&(xt.__webglTexture=o.createTexture()),xt.__version=b.version,h.memory.textures++),_t){rt.__webglFramebuffer=[];for(let It=0;It<6;It++)if(b.mipmaps&&b.mipmaps.length>0){rt.__webglFramebuffer[It]=[];for(let Bt=0;Bt<b.mipmaps.length;Bt++)rt.__webglFramebuffer[It][Bt]=o.createFramebuffer()}else rt.__webglFramebuffer[It]=o.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){rt.__webglFramebuffer=[];for(let It=0;It<b.mipmaps.length;It++)rt.__webglFramebuffer[It]=o.createFramebuffer()}else rt.__webglFramebuffer=o.createFramebuffer();if(jt)for(let It=0,Bt=Mt.length;It<Bt;It++){const re=s.get(Mt[It]);re.__webglTexture===void 0&&(re.__webglTexture=o.createTexture(),h.memory.textures++)}if(N.samples>0&&ne(N)===!1){rt.__webglMultisampledFramebuffer=o.createFramebuffer(),rt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,rt.__webglMultisampledFramebuffer);for(let It=0;It<Mt.length;It++){const Bt=Mt[It];rt.__webglColorRenderbuffer[It]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,rt.__webglColorRenderbuffer[It]);const re=f.convert(Bt.format,Bt.colorSpace),bt=f.convert(Bt.type),Xt=P(Bt.internalFormat,re,bt,Bt.colorSpace,N.isXRRenderTarget===!0),dt=ce(N);o.renderbufferStorageMultisample(o.RENDERBUFFER,dt,Xt,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.RENDERBUFFER,rt.__webglColorRenderbuffer[It])}o.bindRenderbuffer(o.RENDERBUFFER,null),N.depthBuffer&&(rt.__webglDepthRenderbuffer=o.createRenderbuffer(),ht(rt.__webglDepthRenderbuffer,N,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(_t){i.bindTexture(o.TEXTURE_CUBE_MAP,xt.__webglTexture),Yt(o.TEXTURE_CUBE_MAP,b);for(let It=0;It<6;It++)if(b.mipmaps&&b.mipmaps.length>0)for(let Bt=0;Bt<b.mipmaps.length;Bt++)yt(rt.__webglFramebuffer[It][Bt],N,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+It,Bt);else yt(rt.__webglFramebuffer[It],N,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+It,0);S(b)&&y(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(jt){for(let It=0,Bt=Mt.length;It<Bt;It++){const re=Mt[It],bt=s.get(re);i.bindTexture(o.TEXTURE_2D,bt.__webglTexture),Yt(o.TEXTURE_2D,re),yt(rt.__webglFramebuffer,N,re,o.COLOR_ATTACHMENT0+It,o.TEXTURE_2D,0),S(re)&&y(o.TEXTURE_2D)}i.unbindTexture()}else{let It=o.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(It=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(It,xt.__webglTexture),Yt(It,b),b.mipmaps&&b.mipmaps.length>0)for(let Bt=0;Bt<b.mipmaps.length;Bt++)yt(rt.__webglFramebuffer[Bt],N,b,o.COLOR_ATTACHMENT0,It,Bt);else yt(rt.__webglFramebuffer,N,b,o.COLOR_ATTACHMENT0,It,0);S(b)&&y(It),i.unbindTexture()}N.depthBuffer&&zt(N)}function Lt(N){const b=N.textures;for(let rt=0,xt=b.length;rt<xt;rt++){const Mt=b[rt];if(S(Mt)){const _t=B(N),jt=s.get(Mt).__webglTexture;i.bindTexture(_t,jt),y(_t),i.unbindTexture()}}}const Ce=[],J=[];function sn(N){if(N.samples>0){if(ne(N)===!1){const b=N.textures,rt=N.width,xt=N.height;let Mt=o.COLOR_BUFFER_BIT;const _t=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,jt=s.get(N),It=b.length>1;if(It)for(let Bt=0;Bt<b.length;Bt++)i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Bt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Bt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,jt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let Bt=0;Bt<b.length;Bt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(Mt|=o.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(Mt|=o.STENCIL_BUFFER_BIT)),It){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,jt.__webglColorRenderbuffer[Bt]);const re=s.get(b[Bt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,re,0)}o.blitFramebuffer(0,0,rt,xt,0,0,rt,xt,Mt,o.NEAREST),p===!0&&(Ce.length=0,J.length=0,Ce.push(o.COLOR_ATTACHMENT0+Bt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Ce.push(_t),J.push(_t),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,J)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Ce))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),It)for(let Bt=0;Bt<b.length;Bt++){i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Bt,o.RENDERBUFFER,jt.__webglColorRenderbuffer[Bt]);const re=s.get(b[Bt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Bt,o.TEXTURE_2D,re,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&p){const b=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function ce(N){return Math.min(l.maxSamples,N.samples)}function ne(N){const b=s.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Pt(N){const b=h.render.frame;v.get(N)!==b&&(v.set(N,b),N.update())}function ye(N,b){const rt=N.colorSpace,xt=N.format,Mt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||rt!==So&&rt!==ms&&(Ue.getTransfer(rt)===ke?(xt!==Fi||Mt!==Ua)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",rt)),b}function Jt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(_.width=N.naturalWidth||N.width,_.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(_.width=N.displayWidth,_.height=N.displayHeight):(_.width=N.width,_.height=N.height),_}this.allocateTextureUnit=nt,this.resetTextureUnits=st,this.setTexture2D=q,this.setTexture2DArray=F,this.setTexture3D=K,this.setTextureCube=Y,this.rebindTextures=Vt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=Lt,this.updateMultisampleRenderTarget=sn,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=ne}function xw(o,e){function i(s,l=ms){let f;const h=Ue.getTransfer(l);if(s===Ua)return o.UNSIGNED_BYTE;if(s===_m)return o.UNSIGNED_SHORT_4_4_4_4;if(s===vm)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Dx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===Cx)return o.BYTE;if(s===wx)return o.SHORT;if(s===zl)return o.UNSIGNED_SHORT;if(s===gm)return o.INT;if(s===$s)return o.UNSIGNED_INT;if(s===Ra)return o.FLOAT;if(s===Bl)return o.HALF_FLOAT;if(s===Ux)return o.ALPHA;if(s===Lx)return o.RGB;if(s===Fi)return o.RGBA;if(s===Nx)return o.LUMINANCE;if(s===Ox)return o.LUMINANCE_ALPHA;if(s===fo)return o.DEPTH_COMPONENT;if(s===yo)return o.DEPTH_STENCIL;if(s===Px)return o.RED;if(s===ym)return o.RED_INTEGER;if(s===zx)return o.RG;if(s===xm)return o.RG_INTEGER;if(s===Sm)return o.RGBA_INTEGER;if(s===Hc||s===Gc||s===Vc||s===Xc)if(h===ke)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===Hc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Gc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Vc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Xc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===Hc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Gc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Vc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Xc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Op||s===Pp||s===zp||s===Ip)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===Op)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Pp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===zp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Ip)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Bp||s===Fp||s===Hp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===Bp||s===Fp)return h===ke?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===Hp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Gp||s===Vp||s===Xp||s===kp||s===Yp||s===qp||s===jp||s===Wp||s===Zp||s===Kp||s===Qp||s===Jp||s===$p||s===tm)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===Gp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Vp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Xp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===kp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Yp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===qp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===jp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Wp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Zp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Kp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Qp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Jp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===$p)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===tm)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===kc||s===em||s===nm)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===kc)return h===ke?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===em)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===nm)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Ix||s===im||s===am||s===sm)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===kc)return f.COMPRESSED_RED_RGTC1_EXT;if(s===im)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===am)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===sm)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===vo?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}class Sw extends kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class wl extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Mw={type:"move"};class hp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,f=null,h=null;const d=this._targetRay,p=this._grip,_=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(_&&e.hand){h=!0;for(const R of e.hand.values()){const S=i.getJointPose(R,s),y=this._getHandJoint(_,R);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const v=_.joints["index-finger-tip"],m=_.joints["thumb-tip"],x=v.position.distanceTo(m.position),M=.02,T=.005;_.inputState.pinching&&x>M+T?(_.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!_.inputState.pinching&&x<=M-T&&(_.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,s),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&f!==null&&(l=f),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(Mw)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=f!==null),_!==null&&(_.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new wl;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const Ew=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tw=`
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

}`;class bw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const l=new Yn,f=e.properties.get(l);f.__webglTexture=i.texture,(i.depthNear!=s.depthNear||i.depthFar!=s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new ys({vertexShader:Ew,fragmentShader:Tw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new gi(new Fl(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Aw extends nr{constructor(e,i){super();const s=this;let l=null,f=1,h=null,d="local-floor",p=1,_=null,v=null,m=null,x=null,M=null,T=null;const R=new bw,S=i.getContextAttributes();let y=null,B=null;const P=[],U=[],z=new ae;let O=null;const L=new kn;L.viewport=new an;const H=new kn;H.viewport=new an;const D=[L,H],A=new Sw;let G=null,st=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let j=P[w];return j===void 0&&(j=new hp,P[w]=j),j.getTargetRaySpace()},this.getControllerGrip=function(w){let j=P[w];return j===void 0&&(j=new hp,P[w]=j),j.getGripSpace()},this.getHand=function(w){let j=P[w];return j===void 0&&(j=new hp,P[w]=j),j.getHandSpace()};function nt(w){const j=U.indexOf(w.inputSource);if(j===-1)return;const yt=P[j];yt!==void 0&&(yt.update(w.inputSource,w.frame,_||h),yt.dispatchEvent({type:w.type,data:w.inputSource}))}function it(){l.removeEventListener("select",nt),l.removeEventListener("selectstart",nt),l.removeEventListener("selectend",nt),l.removeEventListener("squeeze",nt),l.removeEventListener("squeezestart",nt),l.removeEventListener("squeezeend",nt),l.removeEventListener("end",it),l.removeEventListener("inputsourceschange",q);for(let w=0;w<P.length;w++){const j=U[w];j!==null&&(U[w]=null,P[w].disconnect(j))}G=null,st=null,R.reset(),e.setRenderTarget(y),M=null,x=null,m=null,l=null,B=null,se.stop(),s.isPresenting=!1,e.setPixelRatio(O),e.setSize(z.width,z.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){f=w,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){d=w,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return _||h},this.setReferenceSpace=function(w){_=w},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return m},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(w){if(l=w,l!==null){if(y=e.getRenderTarget(),l.addEventListener("select",nt),l.addEventListener("selectstart",nt),l.addEventListener("selectend",nt),l.addEventListener("squeeze",nt),l.addEventListener("squeezestart",nt),l.addEventListener("squeezeend",nt),l.addEventListener("end",it),l.addEventListener("inputsourceschange",q),S.xrCompatible!==!0&&await i.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(z),l.renderState.layers===void 0){const j={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(l,i,j),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),B=new tr(M.framebufferWidth,M.framebufferHeight,{format:Fi,type:Ua,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let j=null,yt=null,ht=null;S.depth&&(ht=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,j=S.stencil?yo:fo,yt=S.stencil?vo:$s);const Dt={colorFormat:i.RGBA8,depthFormat:ht,scaleFactor:f};m=new XRWebGLBinding(l,i),x=m.createProjectionLayer(Dt),l.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),B=new tr(x.textureWidth,x.textureHeight,{format:Fi,type:Ua,depthTexture:new Kx(x.textureWidth,x.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}B.isXRRenderTarget=!0,this.setFoveation(p),_=null,h=await l.requestReferenceSpace(d),se.setContext(l),se.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function q(w){for(let j=0;j<w.removed.length;j++){const yt=w.removed[j],ht=U.indexOf(yt);ht>=0&&(U[ht]=null,P[ht].disconnect(yt))}for(let j=0;j<w.added.length;j++){const yt=w.added[j];let ht=U.indexOf(yt);if(ht===-1){for(let zt=0;zt<P.length;zt++)if(zt>=U.length){U.push(yt),ht=zt;break}else if(U[zt]===null){U[zt]=yt,ht=zt;break}if(ht===-1)break}const Dt=P[ht];Dt&&Dt.connect(yt)}}const F=new k,K=new k;function Y(w,j,yt){F.setFromMatrixPosition(j.matrixWorld),K.setFromMatrixPosition(yt.matrixWorld);const ht=F.distanceTo(K),Dt=j.projectionMatrix.elements,zt=yt.projectionMatrix.elements,Vt=Dt[14]/(Dt[10]-1),Ct=Dt[14]/(Dt[10]+1),Lt=(Dt[9]+1)/Dt[5],Ce=(Dt[9]-1)/Dt[5],J=(Dt[8]-1)/Dt[0],sn=(zt[8]+1)/zt[0],ce=Vt*J,ne=Vt*sn,Pt=ht/(-J+sn),ye=Pt*-J;if(j.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(ye),w.translateZ(Pt),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),Dt[10]===-1)w.projectionMatrix.copy(j.projectionMatrix),w.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const Jt=Vt+Pt,N=Ct+Pt,b=ce-ye,rt=ne+(ht-ye),xt=Lt*Ct/N*Jt,Mt=Ce*Ct/N*Jt;w.projectionMatrix.makePerspective(b,rt,xt,Mt,Jt,N),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}}function vt(w,j){j===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices(j.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(l===null)return;let j=w.near,yt=w.far;R.texture!==null&&(R.depthNear>0&&(j=R.depthNear),R.depthFar>0&&(yt=R.depthFar)),A.near=H.near=L.near=j,A.far=H.far=L.far=yt,(G!==A.near||st!==A.far)&&(l.updateRenderState({depthNear:A.near,depthFar:A.far}),G=A.near,st=A.far),L.layers.mask=w.layers.mask|2,H.layers.mask=w.layers.mask|4,A.layers.mask=L.layers.mask|H.layers.mask;const ht=w.parent,Dt=A.cameras;vt(A,ht);for(let zt=0;zt<Dt.length;zt++)vt(Dt[zt],ht);Dt.length===2?Y(A,L,H):A.projectionMatrix.copy(L.projectionMatrix),St(w,A,ht)};function St(w,j,yt){yt===null?w.matrix.copy(j.matrixWorld):(w.matrix.copy(yt.matrixWorld),w.matrix.invert(),w.matrix.multiply(j.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(j.projectionMatrix),w.projectionMatrixInverse.copy(j.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=Il*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(x===null&&M===null))return p},this.setFoveation=function(w){p=w,x!==null&&(x.fixedFoveation=w),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=w)},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(A)};let Ot=null;function Yt(w,j){if(v=j.getViewerPose(_||h),T=j,v!==null){const yt=v.views;M!==null&&(e.setRenderTargetFramebuffer(B,M.framebuffer),e.setRenderTarget(B));let ht=!1;yt.length!==A.cameras.length&&(A.cameras.length=0,ht=!0);for(let zt=0;zt<yt.length;zt++){const Vt=yt[zt];let Ct=null;if(M!==null)Ct=M.getViewport(Vt);else{const Ce=m.getViewSubImage(x,Vt);Ct=Ce.viewport,zt===0&&(e.setRenderTargetTextures(B,Ce.colorTexture,x.ignoreDepthValues?void 0:Ce.depthStencilTexture),e.setRenderTarget(B))}let Lt=D[zt];Lt===void 0&&(Lt=new kn,Lt.layers.enable(zt),Lt.viewport=new an,D[zt]=Lt),Lt.matrix.fromArray(Vt.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(Vt.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),zt===0&&(A.matrix.copy(Lt.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),ht===!0&&A.cameras.push(Lt)}const Dt=l.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){const zt=m.getDepthInformation(yt[0]);zt&&zt.isValid&&zt.texture&&R.init(e,zt,l.renderState)}}for(let yt=0;yt<P.length;yt++){const ht=U[yt],Dt=P[yt];ht!==null&&Dt!==void 0&&Dt.update(ht,j,_||h)}Ot&&Ot(w,j),j.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:j}),T=null}const se=new Zx;se.setAnimationLoop(Yt),this.setAnimationLoop=function(w){Ot=w},this.dispose=function(){}}}const js=new ia,Rw=new Qe;function Cw(o,e){function i(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function s(S,y){y.color.getRGB(S.fogColor.value,qx(o)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function l(S,y,B,P,U){y.isMeshBasicMaterial||y.isMeshLambertMaterial?f(S,y):y.isMeshToonMaterial?(f(S,y),m(S,y)):y.isMeshPhongMaterial?(f(S,y),v(S,y)):y.isMeshStandardMaterial?(f(S,y),x(S,y),y.isMeshPhysicalMaterial&&M(S,y,U)):y.isMeshMatcapMaterial?(f(S,y),T(S,y)):y.isMeshDepthMaterial?f(S,y):y.isMeshDistanceMaterial?(f(S,y),R(S,y)):y.isMeshNormalMaterial?f(S,y):y.isLineBasicMaterial?(h(S,y),y.isLineDashedMaterial&&d(S,y)):y.isPointsMaterial?p(S,y,B,P):y.isSpriteMaterial?_(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function f(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,i(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,i(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===ei&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,i(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===ei&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,i(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,i(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const B=e.get(y),P=B.envMap,U=B.envMapRotation;P&&(S.envMap.value=P,js.copy(U),js.x*=-1,js.y*=-1,js.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(js.y*=-1,js.z*=-1),S.envMapRotation.value.setFromMatrix4(Rw.makeRotationFromEuler(js)),S.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,S.aoMapTransform))}function h(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,i(y.map,S.mapTransform))}function d(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function p(S,y,B,P){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*B,S.scale.value=P*.5,y.map&&(S.map.value=y.map,i(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function _(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,i(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function v(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function m(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function x(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function M(S,y,B){S.ior.value=y.ior,y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ei&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=B.texture,S.transmissionSamplerSize.value.set(B.width,B.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,S.specularIntensityMapTransform))}function T(S,y){y.matcap&&(S.matcap.value=y.matcap)}function R(S,y){const B=e.get(y).light;S.referencePosition.value.setFromMatrixPosition(B.matrixWorld),S.nearDistance.value=B.shadow.camera.near,S.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function ww(o,e,i,s){let l={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(B,P){const U=P.program;s.uniformBlockBinding(B,U)}function _(B,P){let U=l[B.id];U===void 0&&(T(B),U=v(B),l[B.id]=U,B.addEventListener("dispose",S));const z=P.program;s.updateUBOMapping(B,z);const O=e.render.frame;f[B.id]!==O&&(x(B),f[B.id]=O)}function v(B){const P=m();B.__bindingPointIndex=P;const U=o.createBuffer(),z=B.__size,O=B.usage;return o.bindBuffer(o.UNIFORM_BUFFER,U),o.bufferData(o.UNIFORM_BUFFER,z,O),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,P,U),U}function m(){for(let B=0;B<d;B++)if(h.indexOf(B)===-1)return h.push(B),B;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(B){const P=l[B.id],U=B.uniforms,z=B.__cache;o.bindBuffer(o.UNIFORM_BUFFER,P);for(let O=0,L=U.length;O<L;O++){const H=Array.isArray(U[O])?U[O]:[U[O]];for(let D=0,A=H.length;D<A;D++){const G=H[D];if(M(G,O,D,z)===!0){const st=G.__offset,nt=Array.isArray(G.value)?G.value:[G.value];let it=0;for(let q=0;q<nt.length;q++){const F=nt[q],K=R(F);typeof F=="number"||typeof F=="boolean"?(G.__data[0]=F,o.bufferSubData(o.UNIFORM_BUFFER,st+it,G.__data)):F.isMatrix3?(G.__data[0]=F.elements[0],G.__data[1]=F.elements[1],G.__data[2]=F.elements[2],G.__data[3]=0,G.__data[4]=F.elements[3],G.__data[5]=F.elements[4],G.__data[6]=F.elements[5],G.__data[7]=0,G.__data[8]=F.elements[6],G.__data[9]=F.elements[7],G.__data[10]=F.elements[8],G.__data[11]=0):(F.toArray(G.__data,it),it+=K.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,st,G.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(B,P,U,z){const O=B.value,L=P+"_"+U;if(z[L]===void 0)return typeof O=="number"||typeof O=="boolean"?z[L]=O:z[L]=O.clone(),!0;{const H=z[L];if(typeof O=="number"||typeof O=="boolean"){if(H!==O)return z[L]=O,!0}else if(H.equals(O)===!1)return H.copy(O),!0}return!1}function T(B){const P=B.uniforms;let U=0;const z=16;for(let L=0,H=P.length;L<H;L++){const D=Array.isArray(P[L])?P[L]:[P[L]];for(let A=0,G=D.length;A<G;A++){const st=D[A],nt=Array.isArray(st.value)?st.value:[st.value];for(let it=0,q=nt.length;it<q;it++){const F=nt[it],K=R(F),Y=U%z,vt=Y%K.boundary,St=Y+vt;U+=vt,St!==0&&z-St<K.storage&&(U+=z-St),st.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),st.__offset=U,U+=K.storage}}}const O=U%z;return O>0&&(U+=z-O),B.__size=U,B.__cache={},this}function R(B){const P={boundary:0,storage:0};return typeof B=="number"||typeof B=="boolean"?(P.boundary=4,P.storage=4):B.isVector2?(P.boundary=8,P.storage=8):B.isVector3||B.isColor?(P.boundary=16,P.storage=12):B.isVector4?(P.boundary=16,P.storage=16):B.isMatrix3?(P.boundary=48,P.storage=48):B.isMatrix4?(P.boundary=64,P.storage=64):B.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",B),P}function S(B){const P=B.target;P.removeEventListener("dispose",S);const U=h.indexOf(P.__bindingPointIndex);h.splice(U,1),o.deleteBuffer(l[P.id]),delete l[P.id],delete f[P.id]}function y(){for(const B in l)o.deleteBuffer(l[B]);h=[],l={},f={}}return{bind:p,update:_,dispose:y}}class Dw{constructor(e={}){const{canvas:i=vb(),context:s=null,depth:l=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:_=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=h;const T=new Uint32Array(4),R=new Int32Array(4);let S=null,y=null;const B=[],P=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ti,this.toneMapping=_s,this.toneMappingExposure=1;const U=this;let z=!1,O=0,L=0,H=null,D=-1,A=null;const G=new an,st=new an;let nt=null;const it=new Me(0);let q=0,F=i.width,K=i.height,Y=1,vt=null,St=null;const Ot=new an(0,0,F,K),Yt=new an(0,0,F,K);let se=!1;const w=new Tm;let j=!1,yt=!1;const ht=new Qe,Dt=new Qe,zt=new k,Vt=new an,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Lt=!1;function Ce(){return H===null?Y:1}let J=s;function sn(C,$){return i.getContext(C,$)}try{const C={alpha:!0,depth:l,stencil:f,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:_,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${mm}`),i.addEventListener("webglcontextlost",gt,!1),i.addEventListener("webglcontextrestored",Et,!1),i.addEventListener("webglcontextcreationerror",wt,!1),J===null){const $="webgl2";if(J=sn($,C),J===null)throw sn($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ce,ne,Pt,ye,Jt,N,b,rt,xt,Mt,_t,jt,It,Bt,re,bt,Xt,dt,Tt,At,$t,ie,ue,V;function Ut(){ce=new PR(J),ce.init(),ie=new xw(J,ce),ne=new wR(J,ce,e,ie),Pt=new _w(J,ce),ne.reverseDepthBuffer&&x&&Pt.buffers.depth.setReversed(!0),ye=new BR(J),Jt=new nw,N=new yw(J,ce,Pt,Jt,ne,ie,ye),b=new UR(U),rt=new OR(U),xt=new Yb(J),ue=new RR(J,xt),Mt=new zR(J,xt,ye,ue),_t=new HR(J,Mt,xt,ye),Tt=new FR(J,ne,N),bt=new DR(Jt),jt=new ew(U,b,rt,ce,ne,ue,bt),It=new Cw(U,Jt),Bt=new aw,re=new cw(ce),dt=new AR(U,b,rt,Pt,_t,M,p),Xt=new mw(U,_t,ne),V=new ww(J,ye,ne,Pt),At=new CR(J,ce,ye),$t=new IR(J,ce,ye),ye.programs=jt.programs,U.capabilities=ne,U.extensions=ce,U.properties=Jt,U.renderLists=Bt,U.shadowMap=Xt,U.state=Pt,U.info=ye}Ut();const ut=new Aw(U,J);this.xr=ut,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){const C=ce.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=ce.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(C){C!==void 0&&(Y=C,this.setSize(F,K,!1))},this.getSize=function(C){return C.set(F,K)},this.setSize=function(C,$,lt=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,K=$,i.width=Math.floor(C*Y),i.height=Math.floor($*Y),lt===!0&&(i.style.width=C+"px",i.style.height=$+"px"),this.setViewport(0,0,C,$)},this.getDrawingBufferSize=function(C){return C.set(F*Y,K*Y).floor()},this.setDrawingBufferSize=function(C,$,lt){F=C,K=$,Y=lt,i.width=Math.floor(C*lt),i.height=Math.floor($*lt),this.setViewport(0,0,C,$)},this.getCurrentViewport=function(C){return C.copy(G)},this.getViewport=function(C){return C.copy(Ot)},this.setViewport=function(C,$,lt,ct){C.isVector4?Ot.set(C.x,C.y,C.z,C.w):Ot.set(C,$,lt,ct),Pt.viewport(G.copy(Ot).multiplyScalar(Y).round())},this.getScissor=function(C){return C.copy(Yt)},this.setScissor=function(C,$,lt,ct){C.isVector4?Yt.set(C.x,C.y,C.z,C.w):Yt.set(C,$,lt,ct),Pt.scissor(st.copy(Yt).multiplyScalar(Y).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(C){Pt.setScissorTest(se=C)},this.setOpaqueSort=function(C){vt=C},this.setTransparentSort=function(C){St=C},this.getClearColor=function(C){return C.copy(dt.getClearColor())},this.setClearColor=function(){dt.setClearColor.apply(dt,arguments)},this.getClearAlpha=function(){return dt.getClearAlpha()},this.setClearAlpha=function(){dt.setClearAlpha.apply(dt,arguments)},this.clear=function(C=!0,$=!0,lt=!0){let ct=0;if(C){let tt=!1;if(H!==null){const Rt=H.texture.format;tt=Rt===Sm||Rt===xm||Rt===ym}if(tt){const Rt=H.texture.type,Ht=Rt===Ua||Rt===$s||Rt===zl||Rt===vo||Rt===_m||Rt===vm,Kt=dt.getClearColor(),Qt=dt.getClearAlpha(),oe=Kt.r,te=Kt.g,Gt=Kt.b;Ht?(T[0]=oe,T[1]=te,T[2]=Gt,T[3]=Qt,J.clearBufferuiv(J.COLOR,0,T)):(R[0]=oe,R[1]=te,R[2]=Gt,R[3]=Qt,J.clearBufferiv(J.COLOR,0,R))}else ct|=J.COLOR_BUFFER_BIT}$&&(ct|=J.DEPTH_BUFFER_BIT),lt&&(ct|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",gt,!1),i.removeEventListener("webglcontextrestored",Et,!1),i.removeEventListener("webglcontextcreationerror",wt,!1),Bt.dispose(),re.dispose(),Jt.dispose(),b.dispose(),rt.dispose(),_t.dispose(),ue.dispose(),V.dispose(),jt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Je),ut.removeEventListener("sessionend",La),Pn.stop()};function gt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;const C=ye.autoReset,$=Xt.enabled,lt=Xt.autoUpdate,ct=Xt.needsUpdate,tt=Xt.type;Ut(),ye.autoReset=C,Xt.enabled=$,Xt.autoUpdate=lt,Xt.needsUpdate=ct,Xt.type=tt}function wt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Wt(C){const $=C.target;$.removeEventListener("dispose",Wt),Le($)}function Le(C){Ke(C),Jt.remove(C)}function Ke(C){const $=Jt.get(C).programs;$!==void 0&&($.forEach(function(lt){jt.releaseProgram(lt)}),C.isShaderMaterial&&jt.releaseShaderCache(C))}this.renderBufferDirect=function(C,$,lt,ct,tt,Rt){$===null&&($=Ct);const Ht=tt.isMesh&&tt.matrixWorld.determinant()<0,Kt=sf(C,$,lt,ct,tt);Pt.setMaterial(ct,Ht);let Qt=lt.index,oe=1;if(ct.wireframe===!0){if(Qt=Mt.getWireframeAttribute(lt),Qt===void 0)return;oe=2}const te=lt.drawRange,Gt=lt.attributes.position;let xe=te.start*oe,Be=(te.start+te.count)*oe;Rt!==null&&(xe=Math.max(xe,Rt.start*oe),Be=Math.min(Be,(Rt.start+Rt.count)*oe)),Qt!==null?(xe=Math.max(xe,0),Be=Math.min(Be,Qt.count)):Gt!=null&&(xe=Math.max(xe,0),Be=Math.min(Be,Gt.count));const qe=Be-xe;if(qe<0||qe===1/0)return;ue.setup(tt,ct,Kt,lt,Qt);let wn,De=At;if(Qt!==null&&(wn=xt.get(Qt),De=$t,De.setIndex(wn)),tt.isMesh)ct.wireframe===!0?(Pt.setLineWidth(ct.wireframeLinewidth*Ce()),De.setMode(J.LINES)):De.setMode(J.TRIANGLES);else if(tt.isLine){let Zt=ct.linewidth;Zt===void 0&&(Zt=1),Pt.setLineWidth(Zt*Ce()),tt.isLineSegments?De.setMode(J.LINES):tt.isLineLoop?De.setMode(J.LINE_LOOP):De.setMode(J.LINE_STRIP)}else tt.isPoints?De.setMode(J.POINTS):tt.isSprite&&De.setMode(J.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)De.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))De.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const Zt=tt._multiDrawStarts,qn=tt._multiDrawCounts,Re=tt._multiDrawCount,dn=Qt?xt.get(Qt).bytesPerElement:1,ii=Jt.get(ct).currentProgram.getUniforms();for(let pn=0;pn<Re;pn++)ii.setValue(J,"_gl_DrawID",pn),De.render(Zt[pn]/dn,qn[pn])}else if(tt.isInstancedMesh)De.renderInstances(xe,qe,tt.count);else if(lt.isInstancedBufferGeometry){const Zt=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,qn=Math.min(lt.instanceCount,Zt);De.renderInstances(xe,qe,qn)}else De.render(xe,qe)};function he(C,$,lt){C.transparent===!0&&C.side===Aa&&C.forceSinglePass===!1?(C.side=ei,C.needsUpdate=!0,sa(C,$,lt),C.side=vs,C.needsUpdate=!0,sa(C,$,lt),C.side=Aa):sa(C,$,lt)}this.compile=function(C,$,lt=null){lt===null&&(lt=C),y=re.get(lt),y.init($),P.push(y),lt.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(y.pushLight(tt),tt.castShadow&&y.pushShadow(tt))}),C!==lt&&C.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(y.pushLight(tt),tt.castShadow&&y.pushShadow(tt))}),y.setupLights();const ct=new Set;return C.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const Rt=tt.material;if(Rt)if(Array.isArray(Rt))for(let Ht=0;Ht<Rt.length;Ht++){const Kt=Rt[Ht];he(Kt,lt,tt),ct.add(Kt)}else he(Rt,lt,tt),ct.add(Rt)}),P.pop(),y=null,ct},this.compileAsync=function(C,$,lt=null){const ct=this.compile(C,$,lt);return new Promise(tt=>{function Rt(){if(ct.forEach(function(Ht){Jt.get(Ht).currentProgram.isReady()&&ct.delete(Ht)}),ct.size===0){tt(C);return}setTimeout(Rt,10)}ce.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let _e=null;function Oe(C){_e&&_e(C)}function Je(){Pn.stop()}function La(){Pn.start()}const Pn=new Zx;Pn.setAnimationLoop(Oe),typeof self<"u"&&Pn.setContext(self),this.setAnimationLoop=function(C){_e=C,ut.setAnimationLoop(C),C===null?Pn.stop():Pn.start()},ut.addEventListener("sessionstart",Je),ut.addEventListener("sessionend",La),this.render=function(C,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera($),$=ut.getCamera()),C.isScene===!0&&C.onBeforeRender(U,C,$,H),y=re.get(C,P.length),y.init($),P.push(y),Dt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),w.setFromProjectionMatrix(Dt),yt=this.localClippingEnabled,j=bt.init(this.clippingPlanes,yt),S=Bt.get(C,B.length),S.init(),B.push(S),ut.enabled===!0&&ut.isPresenting===!0){const Rt=U.xr.getDepthSensingMesh();Rt!==null&&xs(Rt,$,-1/0,U.sortObjects)}xs(C,$,0,U.sortObjects),S.finish(),U.sortObjects===!0&&S.sort(vt,St),Lt=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,Lt&&dt.addToRenderList(S,C),this.info.render.frame++,j===!0&&bt.beginShadows();const lt=y.state.shadowsArray;Xt.render(lt,C,$),j===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ct=S.opaque,tt=S.transmissive;if(y.setupLights(),$.isArrayCamera){const Rt=$.cameras;if(tt.length>0)for(let Ht=0,Kt=Rt.length;Ht<Kt;Ht++){const Qt=Rt[Ht];Ss(ct,tt,C,Qt)}Lt&&dt.render(C);for(let Ht=0,Kt=Rt.length;Ht<Kt;Ht++){const Qt=Rt[Ht];Vi(S,C,Qt,Qt.viewport)}}else tt.length>0&&Ss(ct,tt,C,$),Lt&&dt.render(C),Vi(S,C,$);H!==null&&(N.updateMultisampleRenderTarget(H),N.updateRenderTargetMipmap(H)),C.isScene===!0&&C.onAfterRender(U,C,$),ue.resetDefaultState(),D=-1,A=null,P.pop(),P.length>0?(y=P[P.length-1],j===!0&&bt.setGlobalState(U.clippingPlanes,y.state.camera)):y=null,B.pop(),B.length>0?S=B[B.length-1]:S=null};function xs(C,$,lt,ct){if(C.visible===!1)return;if(C.layers.test($.layers)){if(C.isGroup)lt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update($);else if(C.isLight)y.pushLight(C),C.castShadow&&y.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||w.intersectsSprite(C)){ct&&Vt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Dt);const Ht=_t.update(C),Kt=C.material;Kt.visible&&S.push(C,Ht,Kt,lt,Vt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||w.intersectsObject(C))){const Ht=_t.update(C),Kt=C.material;if(ct&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Vt.copy(C.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),Vt.copy(Ht.boundingSphere.center)),Vt.applyMatrix4(C.matrixWorld).applyMatrix4(Dt)),Array.isArray(Kt)){const Qt=Ht.groups;for(let oe=0,te=Qt.length;oe<te;oe++){const Gt=Qt[oe],xe=Kt[Gt.materialIndex];xe&&xe.visible&&S.push(C,Ht,xe,lt,Vt.z,Gt)}}else Kt.visible&&S.push(C,Ht,Kt,lt,Vt.z,null)}}const Rt=C.children;for(let Ht=0,Kt=Rt.length;Ht<Kt;Ht++)xs(Rt[Ht],$,lt,ct)}function Vi(C,$,lt,ct){const tt=C.opaque,Rt=C.transmissive,Ht=C.transparent;y.setupLightsView(lt),j===!0&&bt.setGlobalState(U.clippingPlanes,lt),ct&&Pt.viewport(G.copy(ct)),tt.length>0&&aa(tt,$,lt),Rt.length>0&&aa(Rt,$,lt),Ht.length>0&&aa(Ht,$,lt),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Ss(C,$,lt,ct){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ct.id]===void 0&&(y.state.transmissionRenderTarget[ct.id]=new tr(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?Bl:Ua,minFilter:Js,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ue.workingColorSpace}));const Rt=y.state.transmissionRenderTarget[ct.id],Ht=ct.viewport||G;Rt.setSize(Ht.z,Ht.w);const Kt=U.getRenderTarget();U.setRenderTarget(Rt),U.getClearColor(it),q=U.getClearAlpha(),q<1&&U.setClearColor(16777215,.5),U.clear(),Lt&&dt.render(lt);const Qt=U.toneMapping;U.toneMapping=_s;const oe=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),y.setupLightsView(ct),j===!0&&bt.setGlobalState(U.clippingPlanes,ct),aa(C,lt,ct),N.updateMultisampleRenderTarget(Rt),N.updateRenderTargetMipmap(Rt),ce.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Gt=0,xe=$.length;Gt<xe;Gt++){const Be=$[Gt],qe=Be.object,wn=Be.geometry,De=Be.material,Zt=Be.group;if(De.side===Aa&&qe.layers.test(ct.layers)){const qn=De.side;De.side=ei,De.needsUpdate=!0,Xi(qe,lt,ct,wn,De,Zt),De.side=qn,De.needsUpdate=!0,te=!0}}te===!0&&(N.updateMultisampleRenderTarget(Rt),N.updateRenderTargetMipmap(Rt))}U.setRenderTarget(Kt),U.setClearColor(it,q),oe!==void 0&&(ct.viewport=oe),U.toneMapping=Qt}function aa(C,$,lt){const ct=$.isScene===!0?$.overrideMaterial:null;for(let tt=0,Rt=C.length;tt<Rt;tt++){const Ht=C[tt],Kt=Ht.object,Qt=Ht.geometry,oe=ct===null?Ht.material:ct,te=Ht.group;Kt.layers.test(lt.layers)&&Xi(Kt,$,lt,Qt,oe,te)}}function Xi(C,$,lt,ct,tt,Rt){C.onBeforeRender(U,$,lt,ct,tt,Rt),C.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),tt.onBeforeRender(U,$,lt,ct,C,Rt),tt.transparent===!0&&tt.side===Aa&&tt.forceSinglePass===!1?(tt.side=ei,tt.needsUpdate=!0,U.renderBufferDirect(lt,$,ct,tt,C,Rt),tt.side=vs,tt.needsUpdate=!0,U.renderBufferDirect(lt,$,ct,tt,C,Rt),tt.side=Aa):U.renderBufferDirect(lt,$,ct,tt,C,Rt),C.onAfterRender(U,$,lt,ct,tt,Rt)}function sa(C,$,lt){$.isScene!==!0&&($=Ct);const ct=Jt.get(C),tt=y.state.lights,Rt=y.state.shadowsArray,Ht=tt.state.version,Kt=jt.getParameters(C,tt.state,Rt,$,lt),Qt=jt.getProgramCacheKey(Kt);let oe=ct.programs;ct.environment=C.isMeshStandardMaterial?$.environment:null,ct.fog=$.fog,ct.envMap=(C.isMeshStandardMaterial?rt:b).get(C.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&C.envMap===null?$.environmentRotation:C.envMapRotation,oe===void 0&&(C.addEventListener("dispose",Wt),oe=new Map,ct.programs=oe);let te=oe.get(Qt);if(te!==void 0){if(ct.currentProgram===te&&ct.lightsStateVersion===Ht)return bo(C,Kt),te}else Kt.uniforms=jt.getUniforms(C),C.onBeforeCompile(Kt,U),te=jt.acquireProgram(Kt,Qt),oe.set(Qt,te),ct.uniforms=Kt.uniforms;const Gt=ct.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Gt.clippingPlanes=bt.uniform),bo(C,Kt),ct.needsLights=Ao(C),ct.lightsStateVersion=Ht,ct.needsLights&&(Gt.ambientLightColor.value=tt.state.ambient,Gt.lightProbe.value=tt.state.probe,Gt.directionalLights.value=tt.state.directional,Gt.directionalLightShadows.value=tt.state.directionalShadow,Gt.spotLights.value=tt.state.spot,Gt.spotLightShadows.value=tt.state.spotShadow,Gt.rectAreaLights.value=tt.state.rectArea,Gt.ltc_1.value=tt.state.rectAreaLTC1,Gt.ltc_2.value=tt.state.rectAreaLTC2,Gt.pointLights.value=tt.state.point,Gt.pointLightShadows.value=tt.state.pointShadow,Gt.hemisphereLights.value=tt.state.hemi,Gt.directionalShadowMap.value=tt.state.directionalShadowMap,Gt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Gt.spotShadowMap.value=tt.state.spotShadowMap,Gt.spotLightMatrix.value=tt.state.spotLightMatrix,Gt.spotLightMap.value=tt.state.spotLightMap,Gt.pointShadowMap.value=tt.state.pointShadowMap,Gt.pointShadowMatrix.value=tt.state.pointShadowMatrix),ct.currentProgram=te,ct.uniformsList=null,te}function Na(C){if(C.uniformsList===null){const $=C.currentProgram.getUniforms();C.uniformsList=Yc.seqWithValue($.seq,C.uniforms)}return C.uniformsList}function bo(C,$){const lt=Jt.get(C);lt.outputColorSpace=$.outputColorSpace,lt.batching=$.batching,lt.batchingColor=$.batchingColor,lt.instancing=$.instancing,lt.instancingColor=$.instancingColor,lt.instancingMorph=$.instancingMorph,lt.skinning=$.skinning,lt.morphTargets=$.morphTargets,lt.morphNormals=$.morphNormals,lt.morphColors=$.morphColors,lt.morphTargetsCount=$.morphTargetsCount,lt.numClippingPlanes=$.numClippingPlanes,lt.numIntersection=$.numClipIntersection,lt.vertexAlphas=$.vertexAlphas,lt.vertexTangents=$.vertexTangents,lt.toneMapping=$.toneMapping}function sf(C,$,lt,ct,tt){$.isScene!==!0&&($=Ct),N.resetTextureUnits();const Rt=$.fog,Ht=ct.isMeshStandardMaterial?$.environment:null,Kt=H===null?U.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:So,Qt=(ct.isMeshStandardMaterial?rt:b).get(ct.envMap||Ht),oe=ct.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,te=!!lt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Gt=!!lt.morphAttributes.position,xe=!!lt.morphAttributes.normal,Be=!!lt.morphAttributes.color;let qe=_s;ct.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(qe=U.toneMapping);const wn=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,De=wn!==void 0?wn.length:0,Zt=Jt.get(ct),qn=y.state.lights;if(j===!0&&(yt===!0||C!==A)){const zn=C===A&&ct.id===D;bt.setState(ct,C,zn)}let Re=!1;ct.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==qn.state.version||Zt.outputColorSpace!==Kt||tt.isBatchedMesh&&Zt.batching===!1||!tt.isBatchedMesh&&Zt.batching===!0||tt.isBatchedMesh&&Zt.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&Zt.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&Zt.instancing===!1||!tt.isInstancedMesh&&Zt.instancing===!0||tt.isSkinnedMesh&&Zt.skinning===!1||!tt.isSkinnedMesh&&Zt.skinning===!0||tt.isInstancedMesh&&Zt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Zt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Zt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Zt.instancingMorph===!1&&tt.morphTexture!==null||Zt.envMap!==Qt||ct.fog===!0&&Zt.fog!==Rt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==bt.numPlanes||Zt.numIntersection!==bt.numIntersection)||Zt.vertexAlphas!==oe||Zt.vertexTangents!==te||Zt.morphTargets!==Gt||Zt.morphNormals!==xe||Zt.morphColors!==Be||Zt.toneMapping!==qe||Zt.morphTargetsCount!==De)&&(Re=!0):(Re=!0,Zt.__version=ct.version);let dn=Zt.currentProgram;Re===!0&&(dn=sa(ct,$,tt));let ii=!1,pn=!1,_i=!1;const de=dn.getUniforms(),ai=Zt.uniforms;if(Pt.useProgram(dn.program)&&(ii=!0,pn=!0,_i=!0),ct.id!==D&&(D=ct.id,pn=!0),ii||A!==C){Pt.buffers.depth.getReversed()?(ht.copy(C.projectionMatrix),xb(ht),Sb(ht),de.setValue(J,"projectionMatrix",ht)):de.setValue(J,"projectionMatrix",C.projectionMatrix),de.setValue(J,"viewMatrix",C.matrixWorldInverse);const Dn=de.map.cameraPosition;Dn!==void 0&&Dn.setValue(J,zt.setFromMatrixPosition(C.matrixWorld)),ne.logarithmicDepthBuffer&&de.setValue(J,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&de.setValue(J,"isOrthographic",C.isOrthographicCamera===!0),A!==C&&(A=C,pn=!0,_i=!0)}if(tt.isSkinnedMesh){de.setOptional(J,tt,"bindMatrix"),de.setOptional(J,tt,"bindMatrixInverse");const zn=tt.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),de.setValue(J,"boneTexture",zn.boneTexture,N))}tt.isBatchedMesh&&(de.setOptional(J,tt,"batchingTexture"),de.setValue(J,"batchingTexture",tt._matricesTexture,N),de.setOptional(J,tt,"batchingIdTexture"),de.setValue(J,"batchingIdTexture",tt._indirectTexture,N),de.setOptional(J,tt,"batchingColorTexture"),tt._colorsTexture!==null&&de.setValue(J,"batchingColorTexture",tt._colorsTexture,N));const Oa=lt.morphAttributes;if((Oa.position!==void 0||Oa.normal!==void 0||Oa.color!==void 0)&&Tt.update(tt,lt,dn),(pn||Zt.receiveShadow!==tt.receiveShadow)&&(Zt.receiveShadow=tt.receiveShadow,de.setValue(J,"receiveShadow",tt.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(ai.envMap.value=Qt,ai.flipEnvMap.value=Qt.isCubeTexture&&Qt.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&$.environment!==null&&(ai.envMapIntensity.value=$.environmentIntensity),pn&&(de.setValue(J,"toneMappingExposure",U.toneMappingExposure),Zt.needsLights&&Hl(ai,_i),Rt&&ct.fog===!0&&It.refreshFogUniforms(ai,Rt),It.refreshMaterialUniforms(ai,ct,Y,K,y.state.transmissionRenderTarget[C.id]),Yc.upload(J,Na(Zt),ai,N)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(Yc.upload(J,Na(Zt),ai,N),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&de.setValue(J,"center",tt.center),de.setValue(J,"modelViewMatrix",tt.modelViewMatrix),de.setValue(J,"normalMatrix",tt.normalMatrix),de.setValue(J,"modelMatrix",tt.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){const zn=ct.uniformsGroups;for(let Dn=0,In=zn.length;Dn<In;Dn++){const Gl=zn[Dn];V.update(Gl,dn),V.bind(Gl,dn)}}return dn}function Hl(C,$){C.ambientLightColor.needsUpdate=$,C.lightProbe.needsUpdate=$,C.directionalLights.needsUpdate=$,C.directionalLightShadows.needsUpdate=$,C.pointLights.needsUpdate=$,C.pointLightShadows.needsUpdate=$,C.spotLights.needsUpdate=$,C.spotLightShadows.needsUpdate=$,C.rectAreaLights.needsUpdate=$,C.hemisphereLights.needsUpdate=$}function Ao(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(C,$,lt){Jt.get(C.texture).__webglTexture=$,Jt.get(C.depthTexture).__webglTexture=lt;const ct=Jt.get(C);ct.__hasExternalTextures=!0,ct.__autoAllocateDepthBuffer=lt===void 0,ct.__autoAllocateDepthBuffer||ce.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ct.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,$){const lt=Jt.get(C);lt.__webglFramebuffer=$,lt.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(C,$=0,lt=0){H=C,O=$,L=lt;let ct=!0,tt=null,Rt=!1,Ht=!1;if(C){const Qt=Jt.get(C);if(Qt.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(J.FRAMEBUFFER,null),ct=!1;else if(Qt.__webglFramebuffer===void 0)N.setupRenderTarget(C);else if(Qt.__hasExternalTextures)N.rebindTextures(C,Jt.get(C.texture).__webglTexture,Jt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Gt=C.depthTexture;if(Qt.__boundDepthTexture!==Gt){if(Gt!==null&&Jt.has(Gt)&&(C.width!==Gt.image.width||C.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(C)}}const oe=C.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(Ht=!0);const te=Jt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(te[$])?tt=te[$][lt]:tt=te[$],Rt=!0):C.samples>0&&N.useMultisampledRTT(C)===!1?tt=Jt.get(C).__webglMultisampledFramebuffer:Array.isArray(te)?tt=te[lt]:tt=te,G.copy(C.viewport),st.copy(C.scissor),nt=C.scissorTest}else G.copy(Ot).multiplyScalar(Y).floor(),st.copy(Yt).multiplyScalar(Y).floor(),nt=se;if(Pt.bindFramebuffer(J.FRAMEBUFFER,tt)&&ct&&Pt.drawBuffers(C,tt),Pt.viewport(G),Pt.scissor(st),Pt.setScissorTest(nt),Rt){const Qt=Jt.get(C.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+$,Qt.__webglTexture,lt)}else if(Ht){const Qt=Jt.get(C.texture),oe=$||0;J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,Qt.__webglTexture,lt||0,oe)}D=-1},this.readRenderTargetPixels=function(C,$,lt,ct,tt,Rt,Ht){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=Jt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ht!==void 0&&(Kt=Kt[Ht]),Kt){Pt.bindFramebuffer(J.FRAMEBUFFER,Kt);try{const Qt=C.texture,oe=Qt.format,te=Qt.type;if(!ne.textureFormatReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=C.width-ct&&lt>=0&&lt<=C.height-tt&&J.readPixels($,lt,ct,tt,ie.convert(oe),ie.convert(te),Rt)}finally{const Qt=H!==null?Jt.get(H).__webglFramebuffer:null;Pt.bindFramebuffer(J.FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(C,$,lt,ct,tt,Rt,Ht){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=Jt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ht!==void 0&&(Kt=Kt[Ht]),Kt){const Qt=C.texture,oe=Qt.format,te=Qt.type;if(!ne.textureFormatReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=C.width-ct&&lt>=0&&lt<=C.height-tt){Pt.bindFramebuffer(J.FRAMEBUFFER,Kt);const Gt=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,Gt),J.bufferData(J.PIXEL_PACK_BUFFER,Rt.byteLength,J.STREAM_READ),J.readPixels($,lt,ct,tt,ie.convert(oe),ie.convert(te),0);const xe=H!==null?Jt.get(H).__webglFramebuffer:null;Pt.bindFramebuffer(J.FRAMEBUFFER,xe);const Be=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await yb(J,Be,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,Gt),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,Rt),J.deleteBuffer(Gt),J.deleteSync(Be),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,$=null,lt=0){C.isTexture!==!0&&(Rl("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,C=arguments[1]);const ct=Math.pow(2,-lt),tt=Math.floor(C.image.width*ct),Rt=Math.floor(C.image.height*ct),Ht=$!==null?$.x:0,Kt=$!==null?$.y:0;N.setTexture2D(C,0),J.copyTexSubImage2D(J.TEXTURE_2D,lt,0,0,Ht,Kt,tt,Rt),Pt.unbindTexture()},this.copyTextureToTexture=function(C,$,lt=null,ct=null,tt=0){C.isTexture!==!0&&(Rl("WebGLRenderer: copyTextureToTexture function signature has changed."),ct=arguments[0]||null,C=arguments[1],$=arguments[2],tt=arguments[3]||0,lt=null);let Rt,Ht,Kt,Qt,oe,te,Gt,xe,Be;const qe=C.isCompressedTexture?C.mipmaps[tt]:C.image;lt!==null?(Rt=lt.max.x-lt.min.x,Ht=lt.max.y-lt.min.y,Kt=lt.isBox3?lt.max.z-lt.min.z:1,Qt=lt.min.x,oe=lt.min.y,te=lt.isBox3?lt.min.z:0):(Rt=qe.width,Ht=qe.height,Kt=qe.depth||1,Qt=0,oe=0,te=0),ct!==null?(Gt=ct.x,xe=ct.y,Be=ct.z):(Gt=0,xe=0,Be=0);const wn=ie.convert($.format),De=ie.convert($.type);let Zt;$.isData3DTexture?(N.setTexture3D($,0),Zt=J.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(N.setTexture2DArray($,0),Zt=J.TEXTURE_2D_ARRAY):(N.setTexture2D($,0),Zt=J.TEXTURE_2D),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,$.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,$.unpackAlignment);const qn=J.getParameter(J.UNPACK_ROW_LENGTH),Re=J.getParameter(J.UNPACK_IMAGE_HEIGHT),dn=J.getParameter(J.UNPACK_SKIP_PIXELS),ii=J.getParameter(J.UNPACK_SKIP_ROWS),pn=J.getParameter(J.UNPACK_SKIP_IMAGES);J.pixelStorei(J.UNPACK_ROW_LENGTH,qe.width),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,qe.height),J.pixelStorei(J.UNPACK_SKIP_PIXELS,Qt),J.pixelStorei(J.UNPACK_SKIP_ROWS,oe),J.pixelStorei(J.UNPACK_SKIP_IMAGES,te);const _i=C.isDataArrayTexture||C.isData3DTexture,de=$.isDataArrayTexture||$.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const ai=Jt.get(C),Oa=Jt.get($),zn=Jt.get(ai.__renderTarget),Dn=Jt.get(Oa.__renderTarget);Pt.bindFramebuffer(J.READ_FRAMEBUFFER,zn.__webglFramebuffer),Pt.bindFramebuffer(J.DRAW_FRAMEBUFFER,Dn.__webglFramebuffer);for(let In=0;In<Kt;In++)_i&&J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Jt.get(C).__webglTexture,tt,te+In),C.isDepthTexture?(de&&J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Jt.get($).__webglTexture,tt,Be+In),J.blitFramebuffer(Qt,oe,Rt,Ht,Gt,xe,Rt,Ht,J.DEPTH_BUFFER_BIT,J.NEAREST)):de?J.copyTexSubImage3D(Zt,tt,Gt,xe,Be+In,Qt,oe,Rt,Ht):J.copyTexSubImage2D(Zt,tt,Gt,xe,Be+In,Qt,oe,Rt,Ht);Pt.bindFramebuffer(J.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else de?C.isDataTexture||C.isData3DTexture?J.texSubImage3D(Zt,tt,Gt,xe,Be,Rt,Ht,Kt,wn,De,qe.data):$.isCompressedArrayTexture?J.compressedTexSubImage3D(Zt,tt,Gt,xe,Be,Rt,Ht,Kt,wn,qe.data):J.texSubImage3D(Zt,tt,Gt,xe,Be,Rt,Ht,Kt,wn,De,qe):C.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,tt,Gt,xe,Rt,Ht,wn,De,qe.data):C.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,tt,Gt,xe,qe.width,qe.height,wn,qe.data):J.texSubImage2D(J.TEXTURE_2D,tt,Gt,xe,Rt,Ht,wn,De,qe);J.pixelStorei(J.UNPACK_ROW_LENGTH,qn),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Re),J.pixelStorei(J.UNPACK_SKIP_PIXELS,dn),J.pixelStorei(J.UNPACK_SKIP_ROWS,ii),J.pixelStorei(J.UNPACK_SKIP_IMAGES,pn),tt===0&&$.generateMipmaps&&J.generateMipmap(Zt),Pt.unbindTexture()},this.copyTextureToTexture3D=function(C,$,lt=null,ct=null,tt=0){return C.isTexture!==!0&&(Rl("WebGLRenderer: copyTextureToTexture3D function signature has changed."),lt=arguments[0]||null,ct=arguments[1]||null,C=arguments[2],$=arguments[3],tt=arguments[4]||0),Rl('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,$,lt,ct,tt)},this.initRenderTarget=function(C){Jt.get(C).__webglFramebuffer===void 0&&N.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?N.setTextureCube(C,0):C.isData3DTexture?N.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?N.setTexture2DArray(C,0):N.setTexture2D(C,0),Pt.unbindTexture()},this.resetState=function(){O=0,L=0,H=null,Pt.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ca}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=Ue._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ue._getUnpackColorSpace()}}class Uw extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ia,this.environmentIntensity=1,this.environmentRotation=new ia,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class Lw{constructor(e,i){this.isInterleavedBuffer=!0,this.array=e,this.stride=i,this.count=e!==void 0?e.length/i:0,this.usage=rm,this.updateRanges=[],this.version=0,this.uuid=wa()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,i,s){e*=this.stride,s*=i.stride;for(let l=0,f=this.stride;l<f;l++)this.array[e+l]=i.array[s+l];return this}set(e,i=0){return this.array.set(e,i),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wa()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wa()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Vn=new k;class Wc{constructor(e,i,s,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=i,this.offset=s,this.normalized=l}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let i=0,s=this.data.count;i<s;i++)Vn.fromBufferAttribute(this,i),Vn.applyMatrix4(e),this.setXYZ(i,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)Vn.fromBufferAttribute(this,i),Vn.applyNormalMatrix(e),this.setXYZ(i,Vn.x,Vn.y,Vn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)Vn.fromBufferAttribute(this,i),Vn.transformDirection(e),this.setXYZ(i,Vn.x,Vn.y,Vn.z);return this}getComponent(e,i){let s=this.array[e*this.data.stride+this.offset+i];return this.normalized&&(s=Bi(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Ve(s,this.array)),this.data.array[e*this.data.stride+this.offset+i]=s,this}setX(e,i){return this.normalized&&(i=Ve(i,this.array)),this.data.array[e*this.data.stride+this.offset]=i,this}setY(e,i){return this.normalized&&(i=Ve(i,this.array)),this.data.array[e*this.data.stride+this.offset+1]=i,this}setZ(e,i){return this.normalized&&(i=Ve(i,this.array)),this.data.array[e*this.data.stride+this.offset+2]=i,this}setW(e,i){return this.normalized&&(i=Ve(i,this.array)),this.data.array[e*this.data.stride+this.offset+3]=i,this}getX(e){let i=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(i=Bi(i,this.array)),i}getY(e){let i=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(i=Bi(i,this.array)),i}getZ(e){let i=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(i=Bi(i,this.array)),i}getW(e){let i=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(i=Bi(i,this.array)),i}setXY(e,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(i=Ve(i,this.array),s=Ve(s,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=s,this}setXYZ(e,i,s,l){return e=e*this.data.stride+this.offset,this.normalized&&(i=Ve(i,this.array),s=Ve(s,this.array),l=Ve(l,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=s,this.data.array[e+2]=l,this}setXYZW(e,i,s,l,f){return e=e*this.data.stride+this.offset,this.normalized&&(i=Ve(i,this.array),s=Ve(s,this.array),l=Ve(l,this.array),f=Ve(f,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=s,this.data.array[e+2]=l,this.data.array[e+3]=f,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let f=0;f<this.itemSize;f++)i.push(this.data.array[l+f])}return new Gi(new this.array.constructor(i),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Wc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let f=0;f<this.itemSize;f++)i.push(this.data.array[l+f])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class eS extends ir{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let io;const Sl=new k,ao=new k,so=new k,ro=new ae,Ml=new ae,nS=new Qe,wc=new k,El=new k,Dc=new k,Jy=new ae,dp=new ae,$y=new ae;class Nw extends hn{constructor(e=new eS){if(super(),this.isSprite=!0,this.type="Sprite",io===void 0){io=new Ci;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),s=new Lw(i,5);io.setIndex([0,1,2,0,2,3]),io.setAttribute("position",new Wc(s,3,0,!1)),io.setAttribute("uv",new Wc(s,2,3,!1))}this.geometry=io,this.material=e,this.center=new ae(.5,.5)}raycast(e,i){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ao.setFromMatrixScale(this.matrixWorld),nS.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),so.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ao.multiplyScalar(-so.z);const s=this.material.rotation;let l,f;s!==0&&(f=Math.cos(s),l=Math.sin(s));const h=this.center;Uc(wc.set(-.5,-.5,0),so,h,ao,l,f),Uc(El.set(.5,-.5,0),so,h,ao,l,f),Uc(Dc.set(.5,.5,0),so,h,ao,l,f),Jy.set(0,0),dp.set(1,0),$y.set(1,1);let d=e.ray.intersectTriangle(wc,El,Dc,!1,Sl);if(d===null&&(Uc(El.set(-.5,.5,0),so,h,ao,l,f),dp.set(0,1),d=e.ray.intersectTriangle(wc,Dc,El,!1,Sl),d===null))return;const p=e.ray.origin.distanceTo(Sl);p<e.near||p>e.far||i.push({distance:p,point:Sl.clone(),uv:mi.getInterpolation(Sl,wc,El,Dc,Jy,dp,$y,new ae),face:null,object:this})}copy(e,i){return super.copy(e,i),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Uc(o,e,i,s,l,f){ro.subVectors(o,i).addScalar(.5).multiply(s),l!==void 0?(Ml.x=f*ro.x-l*ro.y,Ml.y=l*ro.x+f*ro.y):Ml.copy(ro),o.copy(e),o.x+=Ml.x,o.y+=Ml.y,o.applyMatrix4(nS)}class Am extends ir{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Zc=new k,Kc=new k,tx=new Qe,Tl=new ef,Lc=new tf,pp=new k,ex=new k;class iS extends hn{constructor(e=new Ci,i=new Am){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[0];for(let l=1,f=i.count;l<f;l++)Zc.fromBufferAttribute(i,l-1),Kc.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=Zc.distanceTo(Kc);e.setAttribute("lineDistance",new ni(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,f=e.params.Line.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Lc.copy(s.boundingSphere),Lc.applyMatrix4(l),Lc.radius+=f,e.ray.intersectsSphere(Lc)===!1)return;tx.copy(l).invert(),Tl.copy(e.ray).applyMatrix4(tx);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,_=this.isLineSegments?2:1,v=s.index,x=s.attributes.position;if(v!==null){const M=Math.max(0,h.start),T=Math.min(v.count,h.start+h.count);for(let R=M,S=T-1;R<S;R+=_){const y=v.getX(R),B=v.getX(R+1),P=Nc(this,e,Tl,p,y,B);P&&i.push(P)}if(this.isLineLoop){const R=v.getX(T-1),S=v.getX(M),y=Nc(this,e,Tl,p,R,S);y&&i.push(y)}}else{const M=Math.max(0,h.start),T=Math.min(x.count,h.start+h.count);for(let R=M,S=T-1;R<S;R+=_){const y=Nc(this,e,Tl,p,R,R+1);y&&i.push(y)}if(this.isLineLoop){const R=Nc(this,e,Tl,p,T-1,M);R&&i.push(R)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function Nc(o,e,i,s,l,f){const h=o.geometry.attributes.position;if(Zc.fromBufferAttribute(h,l),Kc.fromBufferAttribute(h,f),i.distanceSqToSegment(Zc,Kc,pp,ex)>s)return;pp.applyMatrix4(o.matrixWorld);const p=e.ray.origin.distanceTo(pp);if(!(p<e.near||p>e.far))return{distance:p,point:ex.clone().applyMatrix4(o.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:o}}const nx=new k,ix=new k;class Ow extends iS{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[];for(let l=0,f=i.count;l<f;l+=2)nx.fromBufferAttribute(i,l),ix.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+nx.distanceTo(ix);e.setAttribute("lineDistance",new ni(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class aS extends Yn{constructor(e,i,s,l,f,h,d,p,_){super(e,i,s,l,f,h,d,p,_),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Rm extends Ci{constructor(e=1,i=1,s=1,l=32,f=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:f,openEnded:h,thetaStart:d,thetaLength:p};const _=this;l=Math.floor(l),f=Math.floor(f);const v=[],m=[],x=[],M=[];let T=0;const R=[],S=s/2;let y=0;B(),h===!1&&(e>0&&P(!0),i>0&&P(!1)),this.setIndex(v),this.setAttribute("position",new ni(m,3)),this.setAttribute("normal",new ni(x,3)),this.setAttribute("uv",new ni(M,2));function B(){const U=new k,z=new k;let O=0;const L=(i-e)/s;for(let H=0;H<=f;H++){const D=[],A=H/f,G=A*(i-e)+e;for(let st=0;st<=l;st++){const nt=st/l,it=nt*p+d,q=Math.sin(it),F=Math.cos(it);z.x=G*q,z.y=-A*s+S,z.z=G*F,m.push(z.x,z.y,z.z),U.set(q,L,F).normalize(),x.push(U.x,U.y,U.z),M.push(nt,1-A),D.push(T++)}R.push(D)}for(let H=0;H<l;H++)for(let D=0;D<f;D++){const A=R[D][H],G=R[D+1][H],st=R[D+1][H+1],nt=R[D][H+1];(e>0||D!==0)&&(v.push(A,G,nt),O+=3),(i>0||D!==f-1)&&(v.push(G,st,nt),O+=3)}_.addGroup(y,O,0),y+=O}function P(U){const z=T,O=new ae,L=new k;let H=0;const D=U===!0?e:i,A=U===!0?1:-1;for(let st=1;st<=l;st++)m.push(0,S*A,0),x.push(0,A,0),M.push(.5,.5),T++;const G=T;for(let st=0;st<=l;st++){const it=st/l*p+d,q=Math.cos(it),F=Math.sin(it);L.x=D*F,L.y=S*A,L.z=D*q,m.push(L.x,L.y,L.z),x.push(0,A,0),O.x=q*.5+.5,O.y=F*.5*A+.5,M.push(O.x,O.y),T++}for(let st=0;st<l;st++){const nt=z+st,it=G+st;U===!0?v.push(it,it+1,nt):v.push(it+1,it,nt),H+=3}_.addGroup(y,H,U===!0?1:2),y+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rm(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const Oc=new k,Pc=new k,mp=new k,zc=new mi;class Pw extends Ci{constructor(e=null,i=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:i},e!==null){const l=Math.pow(10,4),f=Math.cos(ho*i),h=e.getIndex(),d=e.getAttribute("position"),p=h?h.count:d.count,_=[0,0,0],v=["a","b","c"],m=new Array(3),x={},M=[];for(let T=0;T<p;T+=3){h?(_[0]=h.getX(T),_[1]=h.getX(T+1),_[2]=h.getX(T+2)):(_[0]=T,_[1]=T+1,_[2]=T+2);const{a:R,b:S,c:y}=zc;if(R.fromBufferAttribute(d,_[0]),S.fromBufferAttribute(d,_[1]),y.fromBufferAttribute(d,_[2]),zc.getNormal(mp),m[0]=`${Math.round(R.x*l)},${Math.round(R.y*l)},${Math.round(R.z*l)}`,m[1]=`${Math.round(S.x*l)},${Math.round(S.y*l)},${Math.round(S.z*l)}`,m[2]=`${Math.round(y.x*l)},${Math.round(y.y*l)},${Math.round(y.z*l)}`,!(m[0]===m[1]||m[1]===m[2]||m[2]===m[0]))for(let B=0;B<3;B++){const P=(B+1)%3,U=m[B],z=m[P],O=zc[v[B]],L=zc[v[P]],H=`${U}_${z}`,D=`${z}_${U}`;D in x&&x[D]?(mp.dot(x[D].normal)<=f&&(M.push(O.x,O.y,O.z),M.push(L.x,L.y,L.z)),x[D]=null):H in x||(x[H]={index0:_[B],index1:_[P],normal:mp.clone()})}}for(const T in x)if(x[T]){const{index0:R,index1:S}=x[T];Oc.fromBufferAttribute(d,R),Pc.fromBufferAttribute(d,S),M.push(Oc.x,Oc.y,Oc.z),M.push(Pc.x,Pc.y,Pc.z)}this.setAttribute("position",new ni(M,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class zw extends ir{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bx,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ia,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class sS extends hn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class Iw extends sS{constructor(e,i,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const gp=new Qe,ax=new k,sx=new k;class Bw{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tm,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;ax.setFromMatrixPosition(e.matrixWorld),i.position.copy(ax),sx.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(sx),i.updateMatrixWorld(),gp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gp),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(gp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Fw extends Bw{constructor(){super(new Ol(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Hw extends sS{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new Fw}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const rx=new Qe;class lm{constructor(e,i,s=0,l=1/0){this.ray=new ef(e,i),this.near=s,this.far=l,this.camera=null,this.layers=new Em,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return rx.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rx),this}intersectObject(e,i=!0,s=[]){return um(e,this,s,i),s.sort(ox),s}intersectObjects(e,i=!0,s=[]){for(let l=0,f=e.length;l<f;l++)um(e[l],this,s,i);return s.sort(ox),s}}function ox(o,e){return o.distance-e.distance}function um(o,e,i,s){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&s===!0){const f=o.children;for(let h=0,d=f.length;h<d;h++)um(f[h],e,i,!0)}}class lx{constructor(e=1,i=0,s=0){return this.radius=e,this.phi=i,this.theta=s,this}set(e,i,s){return this.radius=e,this.phi=i,this.theta=s,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,s){return this.radius=Math.sqrt(e*e+i*i+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,s),this.phi=Math.acos(On(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const ux=new k;let Ic,_p;class Gw extends hn{constructor(e=new k(0,0,1),i=new k(0,0,0),s=1,l=16776960,f=s*.2,h=f*.2){super(),this.type="ArrowHelper",Ic===void 0&&(Ic=new Ci,Ic.setAttribute("position",new ni([0,0,0,0,1,0],3)),_p=new Rm(0,.5,1,5,1),_p.translate(0,-.5,0)),this.position.copy(i),this.line=new iS(Ic,new Am({color:l,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new gi(_p,new nf({color:l,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(s,f,h)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{ux.set(e.z,0,-e.x).normalize();const i=Math.acos(e.y);this.quaternion.setFromAxisAngle(ux,i)}}setLength(e,i=e*.2,s=i*.2){this.line.scale.set(1,Math.max(1e-4,e-i),1),this.line.updateMatrix(),this.cone.scale.set(s,i,s),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class Vw extends nr{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mm}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mm);const cx={type:"change"},Cm={type:"start"},rS={type:"end"},Bc=new ef,fx=new ps,Xw=Math.cos(70*Al.DEG2RAD),gn=new k,Jn=2*Math.PI,Ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},vp=1e-6;class kw extends Vw{constructor(e,i=null){super(e,i),this.state=Ye.NONE,this.enabled=!0,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:uo.ROTATE,MIDDLE:uo.DOLLY,RIGHT:uo.PAN},this.touches={ONE:oo.ROTATE,TWO:oo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new er,this._lastTargetPosition=new k,this._quat=new er().setFromUnitVectors(e.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new lx,this._sphericalDelta=new lx,this._scale=1,this._panOffset=new k,this._rotateStart=new ae,this._rotateEnd=new ae,this._rotateDelta=new ae,this._panStart=new ae,this._panEnd=new ae,this._panDelta=new ae,this._dollyStart=new ae,this._dollyEnd=new ae,this._dollyDelta=new ae,this._dollyDirection=new k,this._mouse=new ae,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=qw.bind(this),this._onPointerDown=Yw.bind(this),this._onPointerUp=jw.bind(this),this._onContextMenu=t2.bind(this),this._onMouseWheel=Kw.bind(this),this._onKeyDown=Qw.bind(this),this._onTouchStart=Jw.bind(this),this._onTouchMove=$w.bind(this),this._onMouseDown=Ww.bind(this),this._onMouseMove=Zw.bind(this),this._interceptControlDown=e2.bind(this),this._interceptControlUp=n2.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(cx),this.update(),this.state=Ye.NONE}update(e=null){const i=this.object.position;gn.copy(i).sub(this.target),gn.applyQuaternion(this._quat),this._spherical.setFromVector3(gn),this.autoRotate&&this.state===Ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(s)&&isFinite(l)&&(s<-Math.PI?s+=Jn:s>Math.PI&&(s-=Jn),l<-Math.PI?l+=Jn:l>Math.PI&&(l-=Jn),s<=l?this._spherical.theta=Math.max(s,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+l)/2?Math.max(s,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=h!=this._spherical.radius}if(gn.setFromSpherical(this._spherical),gn.applyQuaternion(this._quatInverse),i.copy(this.target).add(gn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=gn.length();h=this._clampDistance(d*this._scale);const p=d-h;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),f=!!p}else if(this.object.isOrthographicCamera){const d=new k(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=p!==this.object.zoom;const _=new k(this._mouse.x,this._mouse.y,0);_.unproject(this.object),this.object.position.sub(_).add(d),this.object.updateMatrixWorld(),h=gn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(Bc.origin.copy(this.object.position),Bc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Bc.direction))<Xw?this.object.lookAt(this.target):(fx.setFromNormalAndCoplanarPoint(this.object.up,this.target),Bc.intersectPlane(fx,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>vp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>vp||this._lastTargetPosition.distanceToSquared(this.target)>vp?(this.dispatchEvent(cx),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Jn/60*this.autoRotateSpeed*e:Jn/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){gn.setFromMatrixColumn(i,0),gn.multiplyScalar(-e),this._panOffset.add(gn)}_panUp(e,i){this.screenSpacePanning===!0?gn.setFromMatrixColumn(i,1):(gn.setFromMatrixColumn(i,0),gn.crossVectors(this.object.up,gn)),gn.multiplyScalar(e),this._panOffset.add(gn)}_pan(e,i){const s=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;gn.copy(l).sub(this.target);let f=gn.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/s.clientHeight,this.object.matrix),this._panUp(2*i*f/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),l=e-s.left,f=i-s.top,h=s.width,d=s.height;this._mouse.x=l/h*2-1,this._mouse.y=-(f/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Jn*this._rotateDelta.x/i.clientHeight),this._rotateUp(Jn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Jn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Jn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Jn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Jn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._rotateStart.set(s,l)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panStart.set(s,l)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(s*s+l*l);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),l=.5*(e.pageX+s.x),f=.5*(e.pageY+s.y);this._rotateEnd.set(l,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Jn*this._rotateDelta.x/i.clientHeight),this._rotateUp(Jn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panEnd.set(s,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(s*s+l*l);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new ae,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function Yw(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function qw(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function jw(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(rS),this.state=Ye.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function Ww(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case uo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Ye.DOLLY;break;case uo.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ye.ROTATE}break;case uo.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ye.PAN}break;default:this.state=Ye.NONE}this.state!==Ye.NONE&&this.dispatchEvent(Cm)}function Zw(o){switch(this.state){case Ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function Kw(o){this.enabled===!1||this.enableZoom===!1||this.state!==Ye.NONE||(o.preventDefault(),this.dispatchEvent(Cm),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(rS))}function Qw(o){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(o)}function Jw(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case oo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=Ye.TOUCH_ROTATE;break;case oo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=Ye.TOUCH_PAN;break;default:this.state=Ye.NONE}break;case 2:switch(this.touches.TWO){case oo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Ye.TOUCH_DOLLY_PAN;break;case oo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Ye.TOUCH_DOLLY_ROTATE;break;default:this.state=Ye.NONE}break;default:this.state=Ye.NONE}this.state!==Ye.NONE&&this.dispatchEvent(Cm)}function $w(o){switch(this._trackPointer(o),this.state){case Ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Ye.NONE}}function t2(o){this.enabled!==!1&&o.preventDefault()}function e2(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function n2(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function yp(){return{travel:0,goal:0,direction:new k(0,0,1),distance:1,target:new k,zoom:1,lastInput:0,heading:1,face:new k(0,0,1)}}const i2=.0025,a2=.14,s2=280,hx=.2,r2=600,o2=1.8,l2=.85,dx=.24,u2=.2,px=.18,mx=["x","y","z"];function c2({camera:o,controls:e,element:i,state:s,cells:l,counts:f,spacing:h,size:d,margin:p,onChange:_}){let v=0,m="",x=0;const M=new ae;let T=!1;const R=new ae,S=new lm;let y="";function B(){const q=mx.reduce((Yt,se,w)=>Math.abs(s.face.getComponent(w))>.5?se:Yt,"z"),F=mx.indexOf(q),K=h.getComponent(F),Y=f[q],vt=Yt=>Math.round(((Y-1)/2*K-Yt.center.dot(s.face))/K),St=d.getComponent(q==="x"?2:0),Ot=d.getComponent(q==="y"?2:1);return{axis:q,step:K,count:Y,depthOf:vt,front:(Y-1)/2*K,width:St+p.x,height:Ot+p.y}}function P({width:q,height:F,step:K}){const Y=Math.tan(Al.degToRad(o.fov/2));return Math.max(F/2/Y,q/2/(Y*o.aspect))+K/2}function U(q){S.setFromCamera(M,o);const F=T?S.intersectObjects(l.map(Y=>Y.mesh),!1)[0]:void 0;if(F!=null&&F.face)return F.face.normal.clone().round();const K=[0,1,2].reduce((Y,vt)=>Math.abs(q.getComponent(vt))>Math.abs(q.getComponent(Y))?vt:Y,2);return new k().setComponent(K,Math.sign(q.getComponent(K))||1)}function z(q){const F=R.x*px,K=R.y*px;if(q==="y")return s.face.clone().add(new k(.02+F,0,dx-K)).normalize();const Y=new k(0,1,0).cross(s.face);return s.face.clone().addScaledVector(Y,dx+F).add(new k(0,u2+K,0)).normalize()}function O(q,F){q.traverse(K=>{var Ot;const Y=K.material;if(!Y)return;(Ot=Y.userData).base??(Ot.base={opacity:Y.opacity,transparent:Y.transparent,depthWrite:Y.depthWrite});const vt=Y.userData.base,St=vt.transparent||F<1;Y.transparent!==St&&(Y.needsUpdate=!0),Y.transparent=St,Y.depthWrite=vt.depthWrite&&F>=1,Y.opacity=vt.opacity*F})}function L(){const q=B(),F=Math.min(1,s.travel),K=Math.max(0,s.travel-1),Y=q.step+o2*F,vt=P(q);for(const Yt of l){const se=q.depthOf(Yt)-K,w=se>=0?q.front-se*Y:q.front-se*vt*l2;Yt.group.position.copy(s.face).multiplyScalar(w-Yt.center.dot(s.face));const j=se>=0?1:Math.max(0,1+se)**2;Yt.group.visible=j>.01,Yt.group.userData.active=se>-.5,O(Yt.group,j)}const St=F*F*(3-2*F),Ot=s.direction.clone().lerp(z(q.axis),St).normalize();e.target.copy(s.target).lerp(s.face.clone().multiplyScalar(q.front),St),o.position.copy(e.target).addScaledVector(Ot,Al.lerp(s.distance,vt,St)),o.zoom=Al.lerp(s.zoom,1,St),o.updateProjectionMatrix(),o.lookAt(e.target)}function H(q){if(q!==0){if(s.lastInput=performance.now(),s.heading=Math.sign(q),s.goal===0&&s.travel===0){if(q<0){const K=o.position.clone().sub(e.target);K.setLength(Math.min(e.maxDistance,K.length()*Math.exp(-q*.0015))),o.position.copy(e.target).add(K);return}const F=o.position.clone().sub(e.target);s.distance=F.length(),s.direction.copy(F.normalize()),s.face.copy(U(s.direction)),s.target.copy(e.target),s.zoom=o.zoom}s.goal=Al.clamp(s.goal+q*i2,0,B().count)}}function D(q){q.preventDefault();const F=q.deltaMode===WheelEvent.DOM_DELTA_PIXEL?1:16;H(-q.deltaY*F*(q.ctrlKey?6:1))}function A(q){if(q.touches.length!==2)return 0;const[F,K]=[q.touches[0],q.touches[1]];return Math.hypot(F.clientX-K.clientX,F.clientY-K.clientY)}function G(q){v=A(q)}function st(q){const F=A(q);!F||!v||(q.preventDefault(),H(Math.log(F/v)*r2),v=F)}function nt(q){if(q.pointerType!=="mouse")return;T=!0;const F=i.getBoundingClientRect();M.set((q.clientX-F.left)/F.width*2-1,1-(q.clientY-F.top)/F.height*2)}function it(){T=!1,M.set(0,0)}return i.addEventListener("wheel",D,{passive:!1}),i.addEventListener("touchstart",G,{passive:!0}),i.addEventListener("touchmove",st,{passive:!1}),i.addEventListener("pointermove",nt),i.addEventListener("pointerleave",it),{version:()=>x,extent(q){const F=new Mo;for(const K of l)K.group.userData.active&&F.expandByPoint(K.center.clone().add(K.group.position));if(!F.isEmpty())return{center:F.getCenter(new k),half:F.getSize(new k).add(q).multiplyScalar(.5)}},update(){var Yt;if(s.goal>0&&performance.now()-s.lastInput>s2){const se=Math.floor(s.goal),w=s.goal-se,j=s.heading>0?w>hx:w>1-hx;s.goal=Math.min(B().count,se+(j?1:0))}s.travel+=(s.goal-s.travel)*a2,Math.abs(s.goal-s.travel)<.001&&(s.travel=s.goal),R.lerp(M,.08);const q=s.travel>0;e.enableRotate=e.enablePan=!q,e.enableDamping=!q;const F=q?[s.travel,R.x,R.y,o.aspect].map(se=>se.toFixed(3)).join():"0";(q||y!==""&&y!=="0")&&(L(),F!==y&&(x+=1)),y=F;const K=B(),Y=Math.min(K.count-1,Math.round(Math.max(0,s.travel-1))),vt=((Yt=l.find(se=>K.depthOf(se)===Y))==null?void 0:Yt.index[K.axis])??0,St=s.travel>.95,Ot=`${St}:${K.axis}:${vt}`;Ot!==m&&(m=Ot,_(St,K.axis,vt))},dispose(){i.removeEventListener("wheel",D),i.removeEventListener("touchstart",G),i.removeEventListener("touchmove",st),i.removeEventListener("pointermove",nt),i.removeEventListener("pointerleave",it)}}}const gx={perspective:!0,gap:.08,layerGap:0,opacity:1,labels:"face",highlight:!1,heatmap:!1,isolate:!1,axis:"z",layer:0,view:"iso",sample:!0},cm=.5,f2=3,oS=.7,bl=.5,fm=.6,$n=["x","y","z"],h2="#eef5fc",Fc=128;function d2(o){const e=document.createElement("canvas"),i=e.getContext("2d"),s="600 64px system-ui, sans-serif",l=f2*oS/cm*Fc;i.font=s;const f=Array.from(o);let h=o;for(;f.length>1&&i.measureText(h).width>l-16;)f.pop(),h=f.join("")+"…";e.width=Math.ceil(Math.min(l,i.measureText(h).width+16)),e.height=Fc,i.font=s,i.fillStyle="#172b46",i.textAlign="center",i.textBaseline="middle",i.fillText(h,e.width/2,Fc/2);const d=new aS(e);return d.colorSpace=ti,{texture:d,width:e.width/Fc*cm}}const _x={x:"#c62828",y:"#2e7d32",z:"#1565c0"};function p2(o,e){const i=document.createElement("canvas"),s=i.getContext("2d"),l="700 64px system-ui, sans-serif";s.font=l,i.width=Math.ceil(Math.min(640,s.measureText(o).width+32)),i.height=96,s.font=l,s.fillStyle=e,s.textAlign="center",s.textBaseline="middle",s.fillText(o,i.width/2,48,i.width-16);const f=new aS(i);f.colorSpace=ti;const h=new eS({map:f,depthTest:!1}),d=new Nw(h);return d.scale.set(i.width/96*fm,fm,1),d.renderOrder=2,{sprite:d,material:h,texture:f}}function m2(o,e){return o.layers.flatMap((i,s)=>o.rows.flatMap((l,f)=>o.columns.map((h,d)=>{const p=dm(l.id,h.id,i.id);return{key:p,x:d,y:f,z:s,value:e?String(12+(d*17+f*29+s*11)%89):o.cells[p]??"",label:[Dl(h,d),Ul(l,f),ds(i,s)].join(" / ")}})))}function g2(o,e,i,s){const l=Number(o);if(!e||!o.trim()||!Number.isFinite(l))return new Me(h2);const f=s===i?.5:(l-i)/(s-i);return new Me("#53a8e7").lerp(new Me("#ef9861"),f)}function _2({cells:o,size:e,axisNames:i,itemNames:s,options:l,selected:f,onSelect:h,viewRequest:d,focusRequest:p}){const _=ze.useRef(null),v=ze.useRef(void 0),m=ze.useRef(-1),x=ze.useRef(0),M=ze.useRef(yp()),[T,R]=ze.useState({inside:!1,axis:"z",index:0}),[S,y]=ze.useState("");return ze.useEffect(()=>{const B=_.current;if(!B)return;let P;try{P=new Dw({antialias:!0})}catch{y("이 환경에서는 WebGL을 시작할 수 없습니다.");return}P.setPixelRatio(Math.min(window.devicePixelRatio,2)),P.setClearColor("#f3f6fa"),B.appendChild(P.domElement);const U=new Uw,z=[],O=new Map;if(l.labels!=="off")for(const{value:dt}of o){if(!dt||O.has(dt))continue;const Tt=d2(dt);O.set(dt,Tt),z.push(Tt.texture)}const L=Array.from(O.values()).reduce((dt,Tt)=>Math.max(dt,Tt.width/oS),1),H=new k(L,1,L),D=H.clone().addScalar(l.gap),A=e.map((dt,Tt)=>dt*D.getComponent(Tt)+($n[Tt]===l.axis?(dt-1)*l.layerGap:0)),G=Object.fromEntries($n.map(dt=>{const Tt=i==null?void 0:i[dt];return[dt,p2(Tt?`${dt.toUpperCase()} · ${Tt}`:dt.toUpperCase(),_x[dt])]})),st=Math.max(...$n.map(dt=>G[dt].sprite.scale.x)),nt=Math.max(1,Math.hypot(...A)/2+bl+st),it=l.perspective?new kn(38,1,.01,nt*100):new Ol(-nt,nt,nt,-nt,.01,nt*100),q=new kw(it,P.domElement);q.enableDamping=!0,q.minDistance=.5,q.maxDistance=nt*30,it instanceof kn&&(q.enableZoom=!1,q.touches.TWO=null);const F=dt=>new k((dt.x-(e[0]-1)/2)*(D.x+(l.axis==="x"?l.layerGap:0)),-(dt.y-(e[1]-1)/2)*(D.y+(l.axis==="y"?l.layerGap:0)),((e[2]-1)/2-dt.z)*(D.z+(l.axis==="z"?l.layerGap:0))),K=l.view==="iso"?new k(1,.8,1.2).normalize():l.view==="x"?new k(1,0,0):l.view==="y"?new k(0,1,.001).normalize():new k(0,0,1),Y=m.current!==d,vt=x.current!==p;(Y||vt)&&(M.current=yp()),m.current=d,x.current=p,vt&&f?(q.target.copy(F(f)),it.position.copy(q.target).addScaledVector(K,3),it.zoom=it instanceof Ol?Math.max(1,nt/1.4):1):!Y&&v.current?(q.target.copy(v.current.target),it.position.copy(q.target).addScaledVector(v.current.direction,v.current.distance),it.zoom=v.current.zoom):it.position.copy(K.multiplyScalar(nt*3.6)),it.updateProjectionMatrix(),q.update(),U.add(new Iw("#ffffff","#71839b",2.3));const St=new Hw("#ffffff",2);St.position.set(6,9,4),U.add(St);const Ot=new Eo(H.x,H.y,H.z),Yt=new Pw(Ot),se=[],w=[],j=[],yt=[],ht=[],Dt=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],zt=o.filter(dt=>dt.value.trim()&&Number.isFinite(Number(dt.value))).map(dt=>Number(dt.value)),Vt=zt.reduce((dt,Tt)=>Math.min(dt,Tt),1/0),Ct=zt.reduce((dt,Tt)=>Math.max(dt,Tt),-1/0);for(const dt of o){if(l.isolate&&dt[l.axis]!==Math.min(l.layer,e[$n.indexOf(l.axis)]-1))continue;const Tt=F(dt),At=dt.key===(f==null?void 0:f.key),$t=!f||$n.some(_e=>$n.filter(Oe=>Oe!==_e).every(Oe=>dt[Oe]===f[Oe])),ie=l.highlight&&!$t,ue=At?1:l.opacity*(ie?.18:1),V=At?new Me("#a3d9ff"):g2(dt.value,l.heatmap,Vt,Ct),Ut=new zw({color:V,transparent:ue<1,opacity:ue,depthWrite:ue>=1,roughness:.7});w.push(Ut);const ut=new gi(Ot,Ut);ut.position.copy(Tt),ut.userData.key=dt.key;const gt=new wl;gt.userData.active=!0,U.add(gt),yt.push({group:gt,mesh:ut,center:Tt,index:{x:dt.x,y:dt.y,z:dt.z}}),gt.add(ut),j.push(ut);const Et=new Am({color:At?"#1285dd":"#829bb3",transparent:ue<1,opacity:ue});w.push(Et);const wt=new Ow(Yt,Et);wt.position.copy(Tt),gt.add(wt);const Wt=O.get(dt.value);if(!Wt)continue;const Le=l.labels==="face",Ke=new nf({map:Wt.texture,transparent:!0,opacity:ie?.18:1,depthWrite:!1,depthTest:!Le,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});w.push(Ke);const he=new Fl(Wt.width,cm);if(se.push(he),Le){const _e=new gi(he,Ke);_e.renderOrder=1,gt.add(_e),ht.push({mesh:_e,owner:ut,width:Wt.width})}else for(const _e of Dt){const Oe=new gi(he,Ke),Je=Math.abs(_e.dot(H))/2;Oe.position.copy(Tt).addScaledVector(_e,Je+.002),Oe.quaternion.setFromUnitVectors(new k(0,0,1),_e),_e.y!==0&&(Oe.rotation.z=_e.y>0?0:Math.PI),gt.add(Oe)}}const Lt=new k(...A).multiplyScalar(.5),Ce={x:new k(1,0,0),y:new k(0,-1,0),z:new k(0,0,-1)},J={};for(const dt of $n){const Tt=A[$n.indexOf(dt)],At=new Gw(Ce[dt],new k,Tt,_x[dt],.35,.22);U.add(At),J[dt]=At;const $t=G[dt];U.add($t.sprite),w.push($t.material),z.push($t.texture)}function sn(){it.updateMatrixWorld();const dt=it.position.clone().sub(q.target).normalize(),Tt=new k().setFromMatrixColumn(it.matrixWorld,0),At=new k().setFromMatrixColumn(it.matrixWorld,1),$t=re==null?void 0:re.extent(H),ie=($t==null?void 0:$t.half)??Lt,ue=($t==null?void 0:$t.center)??new k;$n.forEach((V,Ut)=>{const ut=Ce[V],gt=ie.getComponent(Ut)*2;J[V].setLength(gt,.35,.22);const[Et,wt]=[0,1,2].filter(Je=>Je!==Ut);let Wt;for(const Je of[-1,1])for(const La of[-1,1]){if(Je*dt.getComponent(Et)>1e-6==La*dt.getComponent(wt)>1e-6)continue;const Pn=new k().setComponent(Et,Je*ie.getComponent(Et)).setComponent(wt,La*ie.getComponent(wt)),xs=new k().setComponent(Et,Je*bl).setComponent(wt,La*bl);Pn.add(ue);const Vi=Pn.dot(dt)-.01*Pn.dot(At)-.005*Pn.dot(Tt);(!Wt||Vi>Wt.score)&&(Wt={offset:xs,middle:Pn,score:Vi})}const Le=Wt!==void 0&&Math.abs(ut.dot(dt))<.97,Ke=J[V],{sprite:he}=G[V];if(Ke.visible=he.visible=Le,!Wt||!Le)return;const _e=Wt.middle.clone().add(Wt.offset);Ke.position.copy(_e).addScaledVector(ut,-gt/2);const Oe=new ae(Wt.offset.dot(Tt),Wt.offset.dot(At)).normalize();he.position.copy(_e).addScaledVector(Tt,Oe.x*(he.scale.x/2+.15)).addScaledVector(At,Oe.y*(he.scale.y/2+.15))})}function ce(){const dt=B.clientWidth,Tt=Math.max(1,B.clientHeight),At=Math.max(.01,dt/Tt);if(P.setSize(dt,Tt),it instanceof kn)it.aspect=At;else{const $t=nt*1.15*Math.max(1,1/At);it.left=-$t*At,it.right=$t*At,it.top=$t,it.bottom=-$t}it.updateProjectionMatrix()}const ne=new ResizeObserver(ce);ne.observe(B),ce();const Pt=new ae,ye=new lm;let Jt={x:0,y:0},N=!1;function b(dt){N=!dt.isPrimary,dt.isPrimary&&(Jt={x:dt.clientX,y:dt.clientY})}function rt(dt){if(N||Math.hypot(dt.clientX-Jt.x,dt.clientY-Jt.y)>5)return;const Tt=P.domElement.getBoundingClientRect();Pt.set((dt.clientX-Tt.left)/Tt.width*2-1,-(dt.clientY-Tt.top)/Tt.height*2+1),ye.setFromCamera(Pt,it);const At=ye.intersectObjects(j.filter($t=>{var ie;return(ie=$t.parent)==null?void 0:ie.userData.active}))[0];At&&h(At.object.userData.key)}P.domElement.addEventListener("pointerdown",b),P.domElement.addEventListener("pointerup",rt);let xt=0;const Mt=new lm,_t=new k,jt=new ae;let It="";function Bt(){var ie;const dt=[...it.position.toArray(),...it.quaternion.toArray(),it.zoom,it.projectionMatrix.elements[0]].map(ue=>ue.toFixed(4)).join();if(dt===It&&bt===((re==null?void 0:re.version())??0))return;It=dt,bt=(re==null?void 0:re.version())??0,it.updateMatrixWorld(),U.updateMatrixWorld();const Tt=j.filter(ue=>{var V;return((V=ue.parent)==null?void 0:V.userData.active)&&ue.material.opacity>=1}),At=new k().setFromMatrixColumn(it.matrixWorld,0);function $t(ue,V){_t.copy(ue).project(it),Mt.setFromCamera(jt.set(_t.x,_t.y),it);const Ut=Mt.ray.origin.distanceTo(ue);return Mt.intersectObjects(Tt,!1).some(ut=>ut.object!==V&&ut.distance<Ut-.01)}for(const{mesh:ue,owner:V,width:Ut}of ht){if(!((ie=V.parent)!=null&&ie.visible))continue;ue.quaternion.copy(it.quaternion);const ut=it instanceof Ol?it.position.clone().sub(q.target).normalize():it.position.clone().sub(V.getWorldPosition(new k)).normalize(),gt=Dt.map(Et=>({normal:Et,facing:Et.dot(ut)})).filter(Et=>Et.facing>.05).map(Et=>({...Et,area:Et.facing*H.x*H.y*H.z/Math.abs(Et.normal.dot(H))})).sort((Et,wt)=>wt.area-Et.area);ue.visible=gt.some(({normal:Et})=>{const wt=V.getWorldPosition(new k).addScaledVector(Et,Math.abs(Et.dot(H))/2),Wt=[-.45,0,.45].some(Le=>$t(wt.clone().addScaledVector(At,Ut*Le),V));return Wt||ue.position.copy(wt).sub(ue.parent.position),!Wt})}}const re=it instanceof kn?c2({camera:it,controls:q,element:P.domElement,state:M.current,cells:yt,counts:{x:e[0],y:e[1],z:e[2]},spacing:new k(...$n.map(dt=>D[dt]+(l.axis===dt?l.layerGap:0))),size:new k(...A),margin:new ae(2*bl+st,2*(bl+fm)),onChange:(dt,Tt,At)=>R({inside:dt,axis:Tt,index:At})}):void 0;re||(M.current=yp(),R({inside:!1,axis:"z",index:0}));let bt=-1;function Xt(){q.update(),re==null||re.update(),sn(),Bt(),P.render(U,it),xt=requestAnimationFrame(Xt)}return Xt(),()=>{const dt=it.position.clone().sub(q.target);v.current={direction:dt.clone().normalize(),distance:dt.length(),target:q.target.clone(),zoom:it.zoom},cancelAnimationFrame(xt),ne.disconnect(),re==null||re.dispose(),q.dispose(),P.domElement.removeEventListener("pointerdown",b),P.domElement.removeEventListener("pointerup",rt),$n.forEach(Tt=>J[Tt].dispose()),Ot.dispose(),Yt.dispose(),se.forEach(Tt=>Tt.dispose()),w.forEach(Tt=>Tt.dispose()),z.forEach(Tt=>Tt.dispose()),P.dispose(),P.domElement.remove()}},[o,e,i,l,f,h,d,p]),ft.jsxs("div",{className:"lab-viewport",ref:_,children:[S&&ft.jsx("p",{role:"alert",children:S}),ft.jsx("p",{className:"lab-depth","aria-live":"polite",children:T.inside?ft.jsxs(ft.Fragment,{children:[ft.jsx("span",{children:(i==null?void 0:i[T.axis])||T.axis.toUpperCase()}),ft.jsx("strong",{children:s[T.axis][T.index]}),ft.jsxs("span",{children:[T.index+1," / ",s[T.axis].length]})]}):ft.jsx("span",{children:l.perspective?"원하는 면을 가리키고 확대하면 안으로 들어감":"원근 투영에서 안으로 들어갈 수 있음"})})]})}function v2({table:o,onChange:e}){const[i,s]=ze.useState(gx),[l,f]=ze.useState(""),[h,d]=ze.useState(0),[p,_]=ze.useState(0),v=m2(o,i.sample),m=[o.columns.length,o.rows.length,o.layers.length],x=v.find(S=>S.key===l),M=m[$n.indexOf(i.axis)];function T(S,y){s(B=>({...B,[S]:y}))}function R(S){T("view",S),d(y=>y+1)}return ft.jsxs("section",{className:"cube-lab",children:[ft.jsxs("div",{className:"lab-heading",children:[ft.jsxs("div",{children:[ft.jsx("h1",{children:"큐브 보기 실험실"}),ft.jsx("p",{children:"회전하고 개별 셀을 선택하여 표시 방법을 비교하세요."})]}),ft.jsx("button",{onClick:()=>{s(gx),f(""),d(S=>S+1)},children:"초기화"})]}),ft.jsx(Tx,{table:o,onChange:e}),ft.jsxs("div",{className:"lab-layout",children:[ft.jsxs("div",{className:"lab-stage",children:[ft.jsxs("div",{className:"lab-toolbar",children:[ft.jsx("div",{className:"lab-button-group","aria-label":"카메라 방향",children:["iso",...$n].map(S=>ft.jsx("button",{onClick:()=>R(S),children:S==="iso"?"입체":S.toUpperCase()+" 정면"},S))}),ft.jsxs("span",{children:[m.join(" × ")," 셀"]})]}),ft.jsx(_2,{cells:v,size:m,axisNames:o.axisNames,itemNames:{x:o.columns.map(Dl),y:o.rows.map(Ul),z:o.layers.map(ds)},options:i,selected:x,onSelect:f,viewRequest:h,focusRequest:p}),ft.jsxs("div",{className:"lab-selection",children:[ft.jsxs("div",{children:[ft.jsx("small",{children:"선택 셀"}),ft.jsx("strong",{children:(x==null?void 0:x.label)??"큐브를 클릭하세요"})]}),x&&ft.jsxs(ft.Fragment,{children:[ft.jsxs("div",{className:"lab-value",children:[ft.jsx("small",{children:"값"}),i.sample?ft.jsx("b",{children:x.value}):ft.jsx("input",{"aria-label":"선택 셀 값",value:x.value,onChange:S=>e(xx(o,x.key,S.target.value))})]}),ft.jsx("button",{onClick:()=>_(S=>S+1),children:"선택 셀 확대"})]})]})]}),ft.jsxs("aside",{className:"lab-controls",children:[ft.jsx("h2",{children:"보기 설정"}),ft.jsxs("label",{children:["데이터",ft.jsxs("select",{value:i.sample?"sample":"actual",onChange:S=>T("sample",S.target.value==="sample"),children:[ft.jsx("option",{value:"sample",children:"비교용 샘플"}),ft.jsx("option",{value:"actual",children:"내 표 데이터"})]})]}),ft.jsxs("label",{children:["투영",ft.jsxs("select",{value:i.perspective?"perspective":"ortho",onChange:S=>T("perspective",S.target.value==="perspective"),children:[ft.jsx("option",{value:"ortho",children:"직교 투영"}),ft.jsx("option",{value:"perspective",children:"원근 투영"})]})]}),ft.jsxs("label",{children:["텍스트 표시",ft.jsxs("select",{value:i.labels,onChange:S=>T("labels",S.target.value),children:[ft.jsx("option",{value:"face",children:"카메라 방향"}),ft.jsx("option",{value:"surface",children:"큐브 6면"}),ft.jsx("option",{value:"off",children:"숨기기"})]})]}),ft.jsxs("label",{children:["셀 간격 ",ft.jsx("output",{children:i.gap.toFixed(2)}),ft.jsx("input",{type:"range",min:"0.02",max:"0.9",step:"0.02",value:i.gap,onChange:S=>T("gap",Number(S.target.value))})]}),ft.jsxs("label",{children:["층 간격 ",ft.jsx("output",{children:i.layerGap.toFixed(1)}),ft.jsx("input",{type:"range",min:"0",max:"2",step:"0.1",value:i.layerGap,onChange:S=>T("layerGap",Number(S.target.value))})]}),ft.jsxs("label",{children:["셀 투명도 ",ft.jsxs("output",{children:[Math.round(i.opacity*100),"%"]}),ft.jsx("input",{type:"range",min:"0.1",max:"1",step:"0.05",value:i.opacity,onChange:S=>T("opacity",Number(S.target.value))})]}),ft.jsxs("label",{children:["층 축",ft.jsx("select",{value:i.axis,onChange:S=>s(y=>({...y,axis:S.target.value,layer:0})),children:$n.map(S=>ft.jsx("option",{value:S,children:S.toUpperCase()},S))})]}),ft.jsxs("label",{className:"lab-check",children:[ft.jsx("input",{type:"checkbox",checked:i.isolate,onChange:S=>T("isolate",S.target.checked)}),"특정 층만 표시"]}),ft.jsxs("label",{children:["층 번호 ",ft.jsx("output",{children:Math.min(i.layer+1,M)}),ft.jsx("input",{type:"range",min:"0",max:Math.max(0,M-1),value:Math.min(i.layer,M-1),onChange:S=>T("layer",Number(S.target.value))})]}),ft.jsxs("label",{className:"lab-check",children:[ft.jsx("input",{type:"checkbox",checked:i.highlight,onChange:S=>T("highlight",S.target.checked)}),"선택 셀 및 축 강조"]}),ft.jsxs("label",{className:"lab-check",children:[ft.jsx("input",{type:"checkbox",checked:i.heatmap,onChange:S=>T("heatmap",S.target.checked)}),"데이터 색상 표시"]}),i.heatmap&&ft.jsxs("div",{className:"lab-legend",children:[ft.jsx("span",{children:"낮음"}),ft.jsx("i",{}),ft.jsx("span",{children:"높음"})]})]})]})]})}function y2(){const[o,e]=ze.useState(),[i,s]=ze.useState(!1),[l,f]=ze.useState(!0),[h,d]=ze.useState(""),p=ze.useRef(0);ze.useEffect(()=>{Qv().then(v=>e(v??Wv())).catch(()=>{f(!1),d("저장된 표를 불러오지 못했습니다. 지금 입력한 내용은 저장되지 않습니다."),e(Wv())})},[]),ze.useEffect(()=>sT(()=>{Qv().then(v=>v&&e(v)).catch(()=>d("다른 탭의 변경을 불러오지 못했습니다. 새로고침해 주세요."))}),[]),ze.useEffect(()=>{const v=m=>{p.current>0&&m.preventDefault()};return window.addEventListener("beforeunload",v),()=>window.removeEventListener("beforeunload",v)},[]);function _(v){e(v),l&&(p.current+=1,oT(v).then(()=>d("")).catch(()=>d("저장에 실패했습니다. 새로고침하면 최근 변경이 사라질 수 있습니다.")).finally(()=>p.current-=1))}return ft.jsxs(ft.Fragment,{children:[ft.jsxs("header",{className:"app-header",children:[ft.jsx("strong",{children:"Cubrix"}),ft.jsx("b",{children:"3차원 표"}),ft.jsx("span",{children:"입력하면 이 브라우저에 자동 저장됩니다"}),ft.jsxs("nav",{className:"app-view-switch","aria-label":"보기 전환",children:[ft.jsx("button",{"aria-pressed":!i,onClick:()=>s(!1),children:"표 편집"}),ft.jsx("button",{"aria-pressed":i,onClick:()=>s(!0),children:"큐브 실험"})]})]}),ft.jsxs("main",{children:[h&&ft.jsx("p",{className:"error",role:"alert",children:h}),o&&(i?ft.jsx(v2,{table:o,onChange:_}):ft.jsx(pT,{table:o,onChange:_}))]})]})}JE.createRoot(document.getElementById("root")).render(ft.jsx(ze.StrictMode,{children:ft.jsx(y2,{})}));
