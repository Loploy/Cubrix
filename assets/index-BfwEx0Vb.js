(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();var Nd={exports:{}},Ml={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xv;function jE(){if(Xv)return Ml;Xv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,f){var h=null;if(f!==void 0&&(h=""+f),l.key!==void 0&&(h=""+l.key),"key"in l){f={};for(var d in l)d!=="key"&&(f[d]=l[d])}else f=l;return l=f.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:f}}return Ml.Fragment=e,Ml.jsx=i,Ml.jsxs=i,Ml}var kv;function WE(){return kv||(kv=1,Nd.exports=jE()),Nd.exports}var nt=WE(),Ld={exports:{}},ue={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yv;function ZE(){if(Yv)return ue;Yv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),y=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),g=Symbol.for("react.view_transition"),M=Symbol.iterator;function E(C){return C===null||typeof C!="object"?null:(C=M&&C[M]||C["@@iterator"],typeof C=="function"?C:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,x={};function I(C,Y,_t){this.props=C,this.context=Y,this.refs=x,this.updater=_t||A}I.prototype.isReactComponent={},I.prototype.setState=function(C,Y){if(typeof C!="object"&&typeof C!="function"&&C!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,C,Y,"setState")},I.prototype.forceUpdate=function(C){this.updater.enqueueForceUpdate(this,C,"forceUpdate")};function O(){}O.prototype=I.prototype;function U(C,Y,_t){this.props=C,this.context=Y,this.refs=x,this.updater=_t||A}var z=U.prototype=new O;z.constructor=U,S(z,I.prototype),z.isPureReactComponent=!0;var P=Array.isArray;function N(){}var F={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function R(C,Y,_t){var pt=_t.ref;return{$$typeof:o,type:C,key:Y,ref:pt!==void 0?pt:null,props:_t}}function G(C,Y){return R(C.type,Y,C.props)}function at(C){return typeof C=="object"&&C!==null&&C.$$typeof===o}function tt(C){var Y={"=":"=0",":":"=2"};return"$"+C.replace(/[=:]/g,function(_t){return Y[_t]})}var et=/\/+/g;function ut(C,Y){return typeof C=="object"&&C!==null&&C.key!=null?tt(""+C.key):Y.toString(36)}function q(C){switch(C.status){case"fulfilled":return C.value;case"rejected":throw C.reason;default:switch(typeof C.status=="string"?C.then(N,N):(C.status="pending",C.then(function(Y){C.status==="pending"&&(C.status="fulfilled",C.value=Y)},function(Y){C.status==="pending"&&(C.status="rejected",C.reason=Y)})),C.status){case"fulfilled":return C.value;case"rejected":throw C.reason}}throw C}function lt(C,Y,_t,pt,Dt){var Nt=typeof C;(Nt==="undefined"||Nt==="boolean")&&(C=null);var zt=!1;if(C===null)zt=!0;else switch(Nt){case"bigint":case"string":case"number":zt=!0;break;case"object":switch(C.$$typeof){case o:case e:zt=!0;break;case v:return zt=C._init,lt(zt(C._payload),Y,_t,pt,Dt)}}if(zt)return Dt=Dt(C),zt=pt===""?"."+ut(C,0):pt,P(Dt)?(_t="",zt!=null&&(_t=zt.replace(et,"$&/")+"/"),lt(Dt,Y,_t,"",function(we){return we})):Dt!=null&&(at(Dt)&&(Dt=G(Dt,_t+(Dt.key==null||C&&C.key===Dt.key?"":(""+Dt.key).replace(et,"$&/")+"/")+zt)),Y.push(Dt)),1;zt=0;var Ut=pt===""?".":pt+":";if(P(C))for(var Lt=0;Lt<C.length;Lt++)pt=C[Lt],Nt=Ut+ut(pt,Lt),zt+=lt(pt,Y,_t,Nt,Dt);else if(Lt=E(C),typeof Lt=="function")for(C=Lt.call(C),Lt=0;!(pt=C.next()).done;)pt=pt.value,Nt=Ut+ut(pt,Lt++),zt+=lt(pt,Y,_t,Nt,Dt);else if(Nt==="object"){if(typeof C.then=="function")return lt(q(C),Y,_t,pt,Dt);throw Y=String(C),Error("Objects are not valid as a React child (found: "+(Y==="[object Object]"?"object with keys {"+Object.keys(C).join(", ")+"}":Y)+"). If you meant to render a collection of children, use an array instead.")}return zt}function H(C,Y,_t){if(C==null)return C;var pt=[],Dt=0;return lt(C,pt,"","",function(Nt){return Y.call(_t,Nt,Dt++)}),pt}function ot(C){if(C._status===-1){var Y=C._result,_t=Y();_t.then(function(pt){(C._status===0||C._status===-1)&&(C._status=1,C._result=pt,_t.status===void 0&&(_t.status="fulfilled",_t.value=pt))},function(pt){(C._status===0||C._status===-1)&&(C._status=2,C._result=pt,_t.status===void 0&&(_t.status="rejected",_t.reason=pt))}),C._status===-1&&(C._status=0,C._result=_t)}if(C._status===1)return C._result.default;throw C._result}var dt=typeof reportError=="function"?reportError:function(C){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Y=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof C=="object"&&C!==null&&typeof C.message=="string"?String(C.message):String(C),error:C});if(!window.dispatchEvent(Y))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",C);return}console.error(C)};function bt(C){var Y=F.T,_t={};_t.types=Y!==null?Y.types:null,F.T=_t;try{var pt=C(),Dt=F.S;Dt!==null&&Dt(_t,pt),typeof pt=="object"&&pt!==null&&typeof pt.then=="function"&&pt.then(N,dt)}catch(Nt){dt(Nt)}finally{Y!==null&&_t.types!==null&&(Y.types=_t.types),F.T=Y}}function It(C){var Y=F.T;if(Y!==null){var _t=Y.types;_t===null?Y.types=[C]:_t.indexOf(C)===-1&&_t.push(C)}else bt(It.bind(null,C))}var se={map:H,forEach:function(C,Y,_t){H(C,function(){Y.apply(this,arguments)},_t)},count:function(C){var Y=0;return H(C,function(){Y++}),Y},toArray:function(C){return H(C,function(Y){return Y})||[]},only:function(C){if(!at(C))throw Error("React.Children.only expected to receive a single React element child.");return C}};return ue.Activity=m,ue.Children=se,ue.Component=I,ue.Fragment=i,ue.Profiler=l,ue.PureComponent=U,ue.StrictMode=s,ue.Suspense=p,ue.ViewTransition=g,ue.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=F,ue.__COMPILER_RUNTIME={__proto__:null,c:function(C){return F.H.useMemoCache(C)}},ue.addTransitionType=It,ue.cache=function(C){return function(){return C.apply(null,arguments)}},ue.cacheSignal=function(){return null},ue.cloneElement=function(C,Y,_t){if(C==null)throw Error("The argument must be a React element, but you passed "+C+".");var pt=S({},C.props),Dt=C.key;if(Y!=null)for(Nt in Y.key!==void 0&&(Dt=""+Y.key),Y)!D.call(Y,Nt)||Nt==="key"||Nt==="__self"||Nt==="__source"||Nt==="ref"&&Y.ref===void 0||(pt[Nt]=Y[Nt]);var Nt=arguments.length-2;if(Nt===1)pt.children=_t;else if(1<Nt){for(var zt=Array(Nt),Ut=0;Ut<Nt;Ut++)zt[Ut]=arguments[Ut+2];pt.children=zt}return R(C.type,Dt,pt)},ue.createContext=function(C){return C={$$typeof:h,_currentValue:C,_currentValue2:C,_threadCount:0,Provider:null,Consumer:null},C.Provider=C,C.Consumer={$$typeof:f,_context:C},C},ue.createElement=function(C,Y,_t){var pt,Dt={},Nt=null;if(Y!=null)for(pt in Y.key!==void 0&&(Nt=""+Y.key),Y)D.call(Y,pt)&&pt!=="key"&&pt!=="__self"&&pt!=="__source"&&(Dt[pt]=Y[pt]);var zt=arguments.length-2;if(zt===1)Dt.children=_t;else if(1<zt){for(var Ut=Array(zt),Lt=0;Lt<zt;Lt++)Ut[Lt]=arguments[Lt+2];Dt.children=Ut}if(C&&C.defaultProps)for(pt in zt=C.defaultProps,zt)Dt[pt]===void 0&&(Dt[pt]=zt[pt]);return R(C,Nt,Dt)},ue.createRef=function(){return{current:null}},ue.forwardRef=function(C){return{$$typeof:d,render:C}},ue.isValidElement=at,ue.lazy=function(C){return{$$typeof:v,_payload:{_status:-1,_result:C},_init:ot}},ue.memo=function(C,Y){return{$$typeof:y,type:C,compare:Y===void 0?null:Y}},ue.startTransition=bt,ue.unstable_useCacheRefresh=function(){return F.H.useCacheRefresh()},ue.use=function(C){return F.H.use(C)},ue.useActionState=function(C,Y,_t){return F.H.useActionState(C,Y,_t)},ue.useCallback=function(C,Y){return F.H.useCallback(C,Y)},ue.useContext=function(C){return F.H.useContext(C)},ue.useDebugValue=function(){},ue.useDeferredValue=function(C,Y){return F.H.useDeferredValue(C,Y)},ue.useEffect=function(C,Y){return F.H.useEffect(C,Y)},ue.useEffectEvent=function(C){return F.H.useEffectEvent(C)},ue.useId=function(){return F.H.useId()},ue.useImperativeHandle=function(C,Y,_t){return F.H.useImperativeHandle(C,Y,_t)},ue.useInsertionEffect=function(C,Y){return F.H.useInsertionEffect(C,Y)},ue.useLayoutEffect=function(C,Y){return F.H.useLayoutEffect(C,Y)},ue.useMemo=function(C,Y){return F.H.useMemo(C,Y)},ue.useOptimistic=function(C,Y){return F.H.useOptimistic(C,Y)},ue.useReducer=function(C,Y,_t){return F.H.useReducer(C,Y,_t)},ue.useRef=function(C){return F.H.useRef(C)},ue.useState=function(C){return F.H.useState(C)},ue.useSyncExternalStore=function(C,Y,_t){return F.H.useSyncExternalStore(C,Y,_t)},ue.useTransition=function(){return F.H.useTransition()},ue.version="19.3.1",ue}var qv;function gm(){return qv||(qv=1,Ld.exports=ZE()),Ld.exports}var Re=gm(),Od={exports:{}},El={},Pd={exports:{}},zd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jv;function KE(){return jv||(jv=1,(function(o){function e(q,lt){var H=q.length;q.push(lt);t:for(;0<H;){var ot=H-1>>>1,dt=q[ot];if(0<l(dt,lt))q[ot]=lt,q[H]=dt,H=ot;else break t}}function i(q){return q.length===0?null:q[0]}function s(q){if(q.length===0)return null;var lt=q[0],H=q.pop();if(H!==lt){q[0]=H;t:for(var ot=0,dt=q.length,bt=dt>>>1;ot<bt;){var It=2*(ot+1)-1,se=q[It],C=It+1,Y=q[C];if(0>l(se,H))C<dt&&0>l(Y,se)?(q[ot]=Y,q[C]=H,ot=C):(q[ot]=se,q[It]=H,ot=It);else if(C<dt&&0>l(Y,H))q[ot]=Y,q[C]=H,ot=C;else break t}}return lt}function l(q,lt){var H=q.sortIndex-lt.sortIndex;return H!==0?H:q.id-lt.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],y=[],v=1,m=null,g=3,M=!1,E=!1,A=!1,S=!1,x=typeof setTimeout=="function"?setTimeout:null,I=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function U(q){for(var lt=i(y);lt!==null;){if(lt.callback===null)s(y);else if(lt.startTime<=q)s(y),lt.sortIndex=lt.expirationTime,e(p,lt);else break;lt=i(y)}}function z(q){if(A=!1,U(q),!E)if(i(p)!==null)E=!0,P||(P=!0,at());else{var lt=i(y);lt!==null&&ut(z,lt.startTime-q)}}var P=!1,N=-1,F=5,D=-1;function R(){return S?!0:!(o.unstable_now()-D<F)}function G(){if(S=!1,P){var q=o.unstable_now();D=q;var lt=!0;try{t:{E=!1,A&&(A=!1,I(N),N=-1),M=!0;var H=g;try{e:{for(U(q),m=i(p);m!==null&&!(m.expirationTime>q&&R());){var ot=m.callback;if(typeof ot=="function"){m.callback=null,g=m.priorityLevel;var dt=ot(m.expirationTime<=q);if(q=o.unstable_now(),typeof dt=="function"){m.callback=dt,U(q),lt=!0;break e}m===i(p)&&s(p),U(q)}else s(p);m=i(p)}if(m!==null)lt=!0;else{var bt=i(y);bt!==null&&ut(z,bt.startTime-q),lt=!1}}break t}finally{m=null,g=H,M=!1}lt=void 0}}finally{lt?at():P=!1}}}var at;if(typeof O=="function")at=function(){O(G)};else if(typeof MessageChannel<"u"){var tt=new MessageChannel,et=tt.port2;tt.port1.onmessage=G,at=function(){et.postMessage(null)}}else at=function(){x(G,0)};function ut(q,lt){N=x(function(){q(o.unstable_now())},lt)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):F=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return g},o.unstable_next=function(q){switch(g){case 1:case 2:case 3:var lt=3;break;default:lt=g}var H=g;g=lt;try{return q()}finally{g=H}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(q,lt){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var H=g;g=q;try{return lt()}finally{g=H}},o.unstable_scheduleCallback=function(q,lt,H){var ot=o.unstable_now();switch(typeof H=="object"&&H!==null?(H=H.delay,H=typeof H=="number"&&0<H?ot+H:ot):H=ot,q){case 1:var dt=-1;break;case 2:dt=250;break;case 5:dt=1073741823;break;case 4:dt=1e4;break;default:dt=5e3}return dt=H+dt,q={id:v++,callback:lt,priorityLevel:q,startTime:H,expirationTime:dt,sortIndex:-1},H>ot?(q.sortIndex=H,e(y,q),i(p)===null&&q===i(y)&&(A?(I(N),N=-1):A=!0,ut(z,H-ot))):(q.sortIndex=dt,e(p,q),E||M||(E=!0,P||(P=!0,at()))),q},o.unstable_shouldYield=R,o.unstable_wrapCallback=function(q){var lt=g;return function(){var H=g;g=lt;try{return q.apply(this,arguments)}finally{g=H}}}})(zd)),zd}var Wv;function QE(){return Wv||(Wv=1,Pd.exports=KE()),Pd.exports}var Id={exports:{}},Cn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zv;function JE(){if(Zv)return Cn;Zv=1;var o=gm();function e(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)m+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,m,g){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:M==null?null:M===h?h:""+M,children:v,containerInfo:m,implementation:g}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function y(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Cn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Cn.browser=function(v){return{$$typeof:f,_reason:v}},Cn.createPortal=function(v,m){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return d(v,m,null,g)},Cn.flushSync=function(v){var m=p.T,g=s.p;try{if(p.T=null,s.p=2,v)return v()}finally{p.T=m,s.p=g,s.d.f()}},Cn.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(v,m))},Cn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},Cn.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var g=m.as,M=y(g,m.crossOrigin),E=typeof m.integrity=="string"?m.integrity:void 0,A=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;g==="style"?s.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:M,integrity:E,fetchPriority:A}):g==="script"&&s.d.X(v,{crossOrigin:M,integrity:E,fetchPriority:A,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Cn.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var g=y(m.as,m.crossOrigin);s.d.M(v,{crossOrigin:g,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(v)},Cn.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var g=m.as,M=y(g,m.crossOrigin);s.d.L(v,g,{crossOrigin:M,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Cn.preloadModule=function(v,m){if(typeof v=="string")if(m){var g=y(m.as,m.crossOrigin);s.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:g,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(v)},Cn.requestFormReset=function(v){s.d.r(v)},Cn.unstable_batchedUpdates=function(v,m){return v(m)},Cn.useFormState=function(v,m,g){return p.H.useFormState(v,m,g)},Cn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Cn.version="19.3.1",Cn}var Kv;function $E(){if(Kv)return Id.exports;Kv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Id.exports=JE(),Id.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qv;function tT(){if(Qv)return El;Qv=1;var o=QE(),e=gm(),i=$E();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(f(t)!==t)throw Error(s(188))}function y(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var u=a.return;if(u===null)break;var c=u.alternate;if(c===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===c.child){for(c=u.child;c;){if(c===a)return p(u),t;if(c===r)return p(u),n;c=c.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=c;else{for(var _=!1,T=u.child;T;){if(T===a){_=!0,a=u,r=c;break}if(T===r){_=!0,r=u,a=c;break}T=T.sibling}if(!_){for(T=c.child;T;){if(T===a){_=!0,a=c,r=u;break}if(T===r){_=!0,r=c,a=u;break}T=T.sibling}if(!_)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,r,u,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,u,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,r,u,c))return!0;t=t.sibling}return!1}function g(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=g(t);return a===null||A(n,t,a.child,{foundSelf:!1}),n}function A(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&A(t,n,a.child,r))return!0;a=a.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var x=null,I=null;function O(t,n,a){return t===a?!0:t===n?(x=t,!0):!1}function U(t,n,a){return t===a?(I=t,!1):t===n?(I!==null&&(x=t),!0):!1}function z(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function P(t,n,a){for(var r=0,u=t;u;u=a(u))r++;u=0;for(var c=n;c;c=a(c))u++;for(;0<r-u;)t=a(t),r--;for(;0<u-r;)n=a(n),u--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var N=Object.assign,F=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),R=Symbol.for("react.portal"),G=Symbol.for("react.fragment"),at=Symbol.for("react.strict_mode"),tt=Symbol.for("react.profiler"),et=Symbol.for("react.consumer"),ut=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),lt=Symbol.for("react.suspense"),H=Symbol.for("react.suspense_list"),ot=Symbol.for("react.memo"),dt=Symbol.for("react.lazy"),bt=Symbol.for("react.activity"),It=Symbol.for("react.legacy_hidden"),se=Symbol.for("react.memo_cache_sentinel"),C=Symbol.for("react.view_transition"),Y=Symbol.for("react.recoverable"),_t=Symbol.iterator;function pt(t){return t===null||typeof t!="object"?null:(t=_t&&t[_t]||t["@@iterator"],typeof t=="function"?t:null)}var Dt=Symbol.for("react.client.reference");function Nt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Dt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case G:return"Fragment";case tt:return"Profiler";case at:return"StrictMode";case lt:return"Suspense";case H:return"SuspenseList";case bt:return"Activity";case C:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case R:return"Portal";case ut:return t.displayName||"Context";case et:return(t._context.displayName||"Context")+".Consumer";case q:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case ot:return n=t.displayName||null,n!==null?n:Nt(t.type)||"Memo";case dt:n=t._payload,t=t._init;try{return Nt(t(n))}catch{}}return null}var zt=Array.isArray,Ut=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Lt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,we={pending:!1,data:null,method:null,action:null},K=[],$e=-1;function le(t){return{current:t}}function ne(t){0>$e||(t.current=K[$e],K[$e]=null,$e--)}function Pt(t,n){$e++,K[$e]=t.current,t.current=n}var ve=le(null),Jt=le(null),L=le(null),b=le(null);function st(t,n){switch(Pt(L,n),Pt(Jt,t),Pt(ve,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?J0(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=J0(n),t=$0(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ne(ve),Pt(ve,t)}function Mt(){ne(ve),ne(Jt),ne(L)}function Tt(t){var n=t.memoizedState;n!==null&&(kr._currentValue=n.memoizedState,Pt(b,t)),n=ve.current;var a=$0(n,t.type);n!==a&&(Pt(Jt,t),Pt(ve,a))}function xt(t){Jt.current===t&&(ne(ve),ne(Jt)),b.current===t&&(ne(b),kr._currentValue=we)}var jt,Bt;function Ft(t){if(jt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);jt=n&&n[1]||"",Bt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+jt+t+Bt}var ye=!1;function Et(t,n){if(!t||ye)return"";ye=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var yt=function(){throw Error()};if(Object.defineProperty(yt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(yt,[])}catch(Ot){var j=Ot}Reflect.construct(t,[],yt)}else{try{yt.call()}catch(Ot){j=Ot}yt=!1;try{var it=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),yt=!0,new t}finally{yt&&(it!==void 0?Object.defineProperty(t.prototype,"props",it):delete t.prototype.props)}}}else{try{throw Error()}catch(Ot){j=Ot}(yt=t())&&typeof yt.catch=="function"&&yt.catch(function(){})}}catch(Ot){if(Ot&&j&&typeof Ot.stack=="string")return[Ot.stack,j.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),_=c[0],T=c[1];if(_&&T){var B=_.split(`
`),Z=T.split(`
`);for(u=r=0;r<B.length&&!B[r].includes("DetermineComponentFrameRoot");)r++;for(;u<Z.length&&!Z[u].includes("DetermineComponentFrameRoot");)u++;if(r===B.length||u===Z.length)for(r=B.length-1,u=Z.length-1;1<=r&&0<=u&&B[r]!==Z[u];)u--;for(;1<=r&&0<=u;r--,u--)if(B[r]!==Z[u]){if(r!==1||u!==1)do if(r--,u--,0>u||B[r]!==Z[u]){var rt=`
`+B[r].replace(" at new "," at ");return t.displayName&&rt.includes("<anonymous>")&&(rt=rt.replace("<anonymous>",t.displayName)),rt}while(1<=r&&0<=u);break}}}finally{ye=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Ft(a):""}function Xt(t,n){switch(t.tag){case 26:case 27:case 5:return Ft(t.type);case 16:return Ft("Lazy");case 13:return t.child!==n&&n!==null?Ft("Suspense Fallback"):Ft("Suspense");case 19:return Ft("SuspenseList");case 0:case 15:return Et(t.type,!1);case 11:return Et(t.type.render,!1);case 1:return Et(t.type,!0);case 31:return Ft("Activity");case 30:return Ft("ViewTransition");default:return""}}function ie(t){try{var n="",a=null;do n+=Xt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var mt=Object.prototype.hasOwnProperty,St=o.unstable_scheduleCallback,qt=o.unstable_cancelCallback,kt=o.unstable_shouldYield,fe=o.unstable_requestPaint,V=o.unstable_now,At=o.unstable_getCurrentPriorityLevel,ft=o.unstable_ImmediatePriority,gt=o.unstable_UserBlockingPriority,Ct=o.unstable_NormalPriority,Rt=o.unstable_LowPriority,te=o.unstable_IdlePriority,he=o.log,We=o.unstable_setDisableYieldValue,de=null,De=null;function Oe(t){if(typeof he=="function"&&We(t),De&&typeof De.setStrictMode=="function")try{De.setStrictMode(de,t)}catch{}}var Be=Math.clz32?Math.clz32:ca,si=Math.log,ri=Math.LN2;function ca(t){return t>>>=0,t===0?32:31-(si(t)/ri|0)|0}var Ki=256,fa=262144,Ei=4194304;function oi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ke(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var u=0,c=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var T=r&134217727;return T!==0?(r=T&~c,r!==0?u=oi(r):(_&=T,_!==0?u=oi(_):a||(a=T&~t,a!==0&&(u=oi(a))))):(T=r&~c,T!==0?u=oi(T):_!==0?u=oi(_):a||(a=r&~t,a!==0&&(u=oi(a)))),u===0?0:n!==0&&n!==u&&(n&c)===0&&(c=u&-u,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:u}function wn(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Kn(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Be(a),u=1<<r;n|=t[r],a&=~u}return n}function No(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function As(){var t=Ei;return Ei<<=1,(Ei&62914560)===0&&(Ei=4194304),t}function Lo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function w(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Q(t,n,a,r,u,c){var _=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var T=t.entanglements,B=t.expirationTimes,Z=t.hiddenUpdates;for(a=_&~a;0<a;){var rt=31-Be(a),yt=1<<rt;T[rt]=0,B[rt]=-1;var j=Z[rt];if(j!==null)for(Z[rt]=null,rt=0;rt<j.length;rt++){var it=j[rt];it!==null&&(it.lane&=-536870913)}a&=~yt}r!==0&&ct(t,r,0),c!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=c&~(_&~n))}function ct(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Be(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function ht(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Be(a),u=1<<r;u&n|t[r]&n&&(t[r]|=n),a&=~u}}function J(t,n){var a=n&-n;return a=(a&42)!==0?1:wt(a),(a&(t.suspendedLanes|n))!==0?0:a}function wt(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Gt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Kt(){var t=Lt.p;return t!==0?t:(t=window.event,t===void 0?32:zv(t.type))}function Qt(t,n){var a=Lt.p;try{return Lt.p=t,n()}finally{Lt.p=a}}var ae=Math.random().toString(36).slice(2),$t="__reactFiber$"+ae,Vt="__reactProps$"+ae,xe="__reactContainer$"+ae,Fe="__reactEvents$"+ae,Ze="__reactListeners$"+ae,Dn="__reactHandles$"+ae,Ne="__reactResources$"+ae,Zt="__reactMarker$"+ae,Qn="__reactLoad$"+ae;function Ae(t){delete t[$t],delete t[Vt],delete t[Ze],delete t[Dn]}function dn(t){var n;if(n=t[$t])return n;for(var a=t.parentNode;a;){if(n=a[xe]||a[$t]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=gv(t);t!==null;){if(a=t[$t])return a;t=gv(t)}return n}t=a,a=t.parentNode}return null}function li(t){if(t=t[$t]||t[xe]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function pn(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Ti(t){var n=t[Ne];return n||(n=t[Ne]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function ce(t){t[Zt]=!0}function ui(t){t[Qn]=void 0}var Fa=new Set,Bn={};function Un(t,n){Fn(t,n),Fn(t+"Capture",n)}function Fn(t,n){for(Bn[t]=n,t=0;t<n.length;t++)Fa.add(n[t])}var Xl=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),zm={},Im={};function hS(t){return mt.call(Im,t)?!0:mt.call(zm,t)?!1:Xl.test(t)?Im[t]=!0:(zm[t]=!0,!1)}var Pe=!1;function Bm(){var t=Pe;return Pe=!1,t}function kl(t,n,a){if(hS(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Yl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ha(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function ci(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Fm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function dS(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,c=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(_){a=""+_,c.call(this,_)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function lf(t){if(!t._valueTracker){var n=Fm(t)?"checked":"value";t._valueTracker=dS(t,n,""+t[n])}}function Hm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=Fm(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var pS=/[\n"\\]/g;function bi(t){return t.replace(pS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function uf(t,n,a,r,u,c,_,T){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ci(n)):t.value!==""+ci(n)&&(t.value=""+ci(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?_==="number"&&t.value==n?cf(t,ci(t.value)):cf(t,ci(n)):a!=null?cf(t,ci(a)):r!=null&&t.removeAttribute("value"),u==null&&c!=null&&(t.defaultChecked=!!c),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?t.name=""+ci(T):t.removeAttribute("name")}function Gm(t,n,a,r,u,c,_,T){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){lf(t);return}a=a!=null?""+ci(a):"",n=n!=null?""+ci(n):a,T||n===t.value||(t.value=n),t.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=T?t.checked:!!r,t.defaultChecked=!!r,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),lf(t)}function cf(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function lr(t,n,a,r){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&r&&(t[a].defaultSelected=!0)}else{for(a=""+ci(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,r&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function Vm(t,n,a){if(n!=null&&(n=""+ci(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ci(a):""}function Xm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(zt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ci(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),lf(t)}function ur(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var mS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function km(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||mS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Ym(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Pe=!0);for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&(km(t,u,r),Pe=!0)}else for(var c in n)n.hasOwnProperty(c)&&km(t,c,n[c])}function ff(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var gS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),_S=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ql(t){return _S.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Qi(){}var hf=null;function df(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var cr=null,fr=null;function qm(t){var n=li(t);if(n&&(t=n.stateNode)){var a=t[Vt]||null;t:switch(t=n.stateNode,n.type){case"input":if(uf(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+bi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var u=r[Vt]||null;if(!u)throw Error(s(90));uf(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&Hm(r)}break t;case"textarea":Vm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&lr(t,!!a.multiple,n,!1)}}}var pf=!1;function jm(t,n,a){if(pf)return t(n,a);pf=!0;try{var r=t(n);return r}finally{if(pf=!1,(cr!==null||fr!==null)&&(qu(),cr&&(n=cr,t=fr,fr=cr=null,qm(n),t)))for(n=0;n<t.length;n++)qm(t[n])}}function Oo(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Vt]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var da=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),mf=!1;if(da)try{var Po={};Object.defineProperty(Po,"passive",{get:function(){mf=!0}}),window.addEventListener("test",Po,Po),window.removeEventListener("test",Po,Po)}catch{mf=!1}var Ha=null,gf=null,jl=null;function Wm(){if(jl)return jl;var t,n=gf,a=n.length,r,u="value"in Ha?Ha.value:Ha.textContent,c=u.length;for(t=0;t<a&&n[t]===u[t];t++);var _=a-t;for(r=1;r<=_&&n[a-r]===u[c-r];r++);return jl=u.slice(t,1<r?1-r:void 0)}function Wl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Zl(){return!0}function Zm(){return!1}function Hn(t){function n(a,r,u,c,_){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=c,this.target=_,this.currentTarget=null;for(var T in t)t.hasOwnProperty(T)&&(a=t[T],this[T]=a?a(c):c[T]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Zl:Zm,this.isPropagationStopped=Zm,this}return N(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Zl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Zl)},persist:function(){},isPersistent:Zl}),n}var Ga={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Kl=Hn(Ga),zo=N({},Ga,{view:0,detail:0}),vS=Hn(zo),_f,vf,Io,Ql=N({},zo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:xf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Io&&(Io&&t.type==="mousemove"?(_f=t.screenX-Io.screenX,vf=t.screenY-Io.screenY):vf=_f=0,Io=t),_f)},movementY:function(t){return"movementY"in t?t.movementY:vf}}),Km=Hn(Ql),yS=N({},Ql,{dataTransfer:0}),xS=Hn(yS),SS=N({},zo,{relatedTarget:0}),yf=Hn(SS),MS=N({},Ga,{animationName:0,elapsedTime:0,pseudoElement:0}),ES=Hn(MS),TS=N({},Ga,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),bS=Hn(TS),AS=N({},Ga,{data:0}),Qm=Hn(AS),RS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},CS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},wS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function DS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=wS[t])?!!n[t]:!1}function xf(){return DS}var US=N({},zo,{key:function(t){if(t.key){var n=RS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Wl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?CS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:xf,charCode:function(t){return t.type==="keypress"?Wl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Wl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),NS=Hn(US),LS=N({},Ql,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Jm=Hn(LS),OS=N({},Ga,{submitter:0}),PS=Hn(OS),zS=N({},zo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:xf}),IS=Hn(zS),BS=N({},Ga,{propertyName:0,elapsedTime:0,pseudoElement:0}),FS=Hn(BS),HS=N({},Ql,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),GS=Hn(HS),VS=N({},Ga,{newState:0,oldState:0,source:0}),XS=Hn(VS),kS=[9,13,27,32],Sf=da&&"CompositionEvent"in window,Bo=null;da&&"documentMode"in document&&(Bo=document.documentMode);var YS=da&&"TextEvent"in window&&!Bo,$m=da&&(!Sf||Bo&&8<Bo&&11>=Bo),tg=" ",eg=!1;function ng(t,n){switch(t){case"keyup":return kS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ig(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var hr=!1;function qS(t,n){switch(t){case"compositionend":return ig(n);case"keypress":return n.which!==32?null:(eg=!0,tg);case"textInput":return t=n.data,t===tg&&eg?null:t;default:return null}}function jS(t,n){if(hr)return t==="compositionend"||!Sf&&ng(t,n)?(t=Wm(),jl=gf=Ha=null,hr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return $m&&n.locale!=="ko"?null:n.data;default:return null}}var WS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ag(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!WS[t.type]:n==="textarea"}function sg(t,n,a,r){cr?fr?fr.push(r):fr=[r]:cr=r,n=Ju(n,"onChange"),0<n.length&&(a=new Kl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Fo=null,Ho=null;function ZS(t){q0(t,0)}function Jl(t){var n=pn(t);if(Hm(n))return t}function rg(t,n){if(t==="change")return n}var og=!1;if(da){var Mf;if(da){var Ef="oninput"in document;if(!Ef){var lg=document.createElement("div");lg.setAttribute("oninput","return;"),Ef=typeof lg.oninput=="function"}Mf=Ef}else Mf=!1;og=Mf&&(!document.documentMode||9<document.documentMode)}function ug(){Fo&&(Fo.detachEvent("onpropertychange",cg),Ho=Fo=null)}function cg(t){if(t.propertyName==="value"&&Jl(Ho)){var n=[];sg(n,Ho,t,df(t)),jm(ZS,n)}}function KS(t,n,a){t==="focusin"?(ug(),Fo=n,Ho=a,Fo.attachEvent("onpropertychange",cg)):t==="focusout"&&ug()}function QS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Jl(Ho)}function JS(t,n){if(t==="click")return Jl(n)}function $S(t,n){if(t==="input"||t==="change")return Jl(n)}function tM(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var fi=typeof Object.is=="function"?Object.is:tM;function Go(t,n){if(fi(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!mt.call(n,u)||!fi(t[u],n[u]))return!1}return!0}function Tf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function fg(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function hg(t,n){var a=fg(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=fg(a)}}function dg(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?dg(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function pg(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Tf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Tf(t.document)}return n}function bf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var eM=da&&"documentMode"in document&&11>=document.documentMode,dr=null,Af=null,Vo=null,Rf=!1;function mg(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Rf||dr==null||dr!==Tf(r)||(r=dr,"selectionStart"in r&&bf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Vo&&Go(Vo,r)||(Vo=r,r=Ju(Af,"onSelect"),0<r.length&&(n=new Kl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=dr)))}function Rs(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var pr={animationend:Rs("Animation","AnimationEnd"),animationiteration:Rs("Animation","AnimationIteration"),animationstart:Rs("Animation","AnimationStart"),transitionrun:Rs("Transition","TransitionRun"),transitionstart:Rs("Transition","TransitionStart"),transitioncancel:Rs("Transition","TransitionCancel"),transitionend:Rs("Transition","TransitionEnd")},Cf={},gg={};da&&(gg=document.createElement("div").style,"AnimationEvent"in window||(delete pr.animationend.animation,delete pr.animationiteration.animation,delete pr.animationstart.animation),"TransitionEvent"in window||delete pr.transitionend.transition);function Cs(t){if(Cf[t])return Cf[t];if(!pr[t])return t;var n=pr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in gg)return Cf[t]=n[a];return t}var _g=Cs("animationend"),vg=Cs("animationiteration"),yg=Cs("animationstart"),nM=Cs("transitionrun"),iM=Cs("transitionstart"),aM=Cs("transitioncancel"),xg=Cs("transitionend"),Sg=new Map,wf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");wf.push("scrollEnd");function zi(t,n){Sg.set(t,n),Un(n,[t])}var sM=0;function pa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Hi.identifierPrefix;var a=sM++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Mg(t){if(t==null||typeof t=="string")return t;var n=null,a=Or;if(a!==null)for(var r=0;r<a.length;r++){var u=t[a[r]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function ma(t,n){return t=Mg(t),n=Mg(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var $l=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ai=[],mr=0,Df=0;function tu(){for(var t=mr,n=Df=mr=0;n<t;){var a=Ai[n];Ai[n++]=null;var r=Ai[n];Ai[n++]=null;var u=Ai[n];Ai[n++]=null;var c=Ai[n];if(Ai[n++]=null,r!==null&&u!==null){var _=r.pending;_===null?u.next=u:(u.next=_.next,_.next=u),r.pending=u}c!==0&&Eg(a,u,c)}}function eu(t,n,a,r){Ai[mr++]=t,Ai[mr++]=n,Ai[mr++]=a,Ai[mr++]=r,Df|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function Uf(t,n,a,r){return eu(t,n,a,r),nu(t)}function ws(t,n){return eu(t,null,null,n),nu(t)}function Eg(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var u=!1,c=t.return;c!==null;)c.childLanes|=a,r=c.alternate,r!==null&&(r.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(u=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,u&&n!==null&&(u=31-Be(a),t=c.hiddenUpdates,r=t[u],r===null?t[u]=[n]:r.push(n),n.lane=a|536870912),c):null}function nu(t){if(50<cl)throw cl=0,Yu=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var gr={};function rM(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Jn(t,n,a,r){return new rM(t,n,a,r)}function Nf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ga(t,n){var a=t.alternate;return a===null?(a=Jn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Tg(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function iu(t,n,a,r,u,c){var _=0;if(r=t,typeof r=="function")Nf(r)&&(_=1);else if(typeof r=="string")_=OE(t,a,ve.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case bt:return t=Jn(31,a,n,u),t.elementType=bt,t.lanes=c,t;case G:return Ds(a.children,u,c,n);case at:_=8,u|=24;break;case tt:return t=Jn(12,a,n,u|2),t.elementType=tt,t.lanes=c,t;case lt:return t=Jn(13,a,n,u),t.elementType=lt,t.lanes=c,t;case H:return t=Jn(19,a,n,u),t.elementType=H,t.lanes=c,t;case It:case C:return t=u|32,t=Jn(30,a,n,t),t.elementType=C,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ut:_=10;break t;case et:_=9;break t;case q:_=11;break t;case ot:_=14;break t;case dt:_=16,r=null;break t}_=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Jn(_,a,n,u),n.elementType=t,n.type=r,n.lanes=c,n}function Ds(t,n,a,r){return t=Jn(7,t,r,n),t.lanes=a,t}function Lf(t,n,a){return t=Jn(6,t,null,n),t.lanes=a,t}function bg(t){var n=Jn(18,null,null,0);return n.stateNode=t,n}function Of(t,n,a){return n=Jn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Ag=new WeakMap;function Ri(t,n){if(typeof t=="object"&&t!==null){var a=Ag.get(t);return a!==void 0?a:(n={value:t,source:n,stack:ie(n)},Ag.set(t,n),n)}return{value:t,source:n,stack:ie(n)}}var _r=[],vr=0,au=null,Xo=0,Ci=[],wi=0,Va=null,Ji=1,$i="";function _a(t,n){_r[vr++]=Xo,_r[vr++]=au,au=t,Xo=n}function Rg(t,n,a){Ci[wi++]=Ji,Ci[wi++]=$i,Ci[wi++]=Va,Va=t;var r=Ji;t=$i;var u=32-Be(r)-1;r&=~(1<<u),a+=1;var c=32-Be(n)+u;if(30<c){var _=u-u%5;c=(r&(1<<_)-1).toString(32),r>>=_,u-=_,Ji=1<<32-Be(n)+u|a<<u|r,$i=c+t}else Ji=1<<c|a<<u|r,$i=t}function su(t){t.return!==null&&(_a(t,1),Rg(t,1,0))}function Pf(t){for(;t===au;)au=_r[--vr],_r[vr]=null,Xo=_r[--vr],_r[vr]=null;for(;t===Va;)Va=Ci[--wi],Ci[wi]=null,$i=Ci[--wi],Ci[wi]=null,Ji=Ci[--wi],Ci[wi]=null}function Cg(t,n){Ci[wi++]=Ji,Ci[wi++]=$i,Ci[wi++]=Va,Ji=n.id,$i=n.overflow,Va=t}var yn=null,Qe=null,Se=!1,Xa=null,Di=!1,zf=Error(s(519));function ka(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ko(Ri(n,t)),zf}function wg(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[$t]=t,n[Vt]=r,a){case"dialog":Ee("cancel",n),Ee("close",n);break;case"iframe":case"object":case"embed":Ee("load",n);break;case"video":case"audio":for(a=0;a<hl.length;a++)Ee(hl[a],n);break;case"source":Ee("error",n);break;case"img":case"image":case"link":Ee("error",n),Ee("load",n);break;case"details":Ee("toggle",n);break;case"input":Ee("invalid",n),Gm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Ee("invalid",n);break;case"textarea":Ee("invalid",n),Xm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||K0(n.textContent,a)?(r.popover!=null&&(Ee("beforetoggle",n),Ee("toggle",n)),r.onScroll!=null&&Ee("scroll",n),r.onScrollEnd!=null&&Ee("scrollend",n),r.onClick!=null&&(n.onclick=Qi),n=!0):n=!1,n||ka(t,!0)}function ru(t){for(yn=t.return;yn;)switch(yn.tag){case 5:case 31:case 13:Di=!1;return;case 27:case 3:Di=!0;return;default:yn=yn.return}}function yr(t){if(t!==yn)return!1;if(!Se)return ru(t),Se=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||hd(t.type,t.memoizedProps)),a=!a),a&&Qe&&ka(t),ru(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Qe=mv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Qe=mv(t)}else n===27?(n=Qe,rs(t.type)?(t=Sd,Sd=null,Qe=t):Qe=n):Qe=yn?Ni(t.stateNode.nextSibling):null;return!0}function Us(){Qe=yn=null,Se=!1}function If(){var t=Xa;return t!==null&&(ei===null?ei=t:ei.push.apply(ei,t),Xa=null),t}function ko(t){Xa===null?Xa=[t]:Xa.push(t)}var Bf=le(null),Ns=null,va=null;function Ya(t,n,a){Pt(Bf,n._currentValue),n._currentValue=a}function ya(t){t._currentValue=Bf.current,ne(Bf)}function ou(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function Ff(t,n,a,r){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var c=u.dependencies;if(c!==null){var _=u.child;c=c.firstContext;t:for(;c!==null;){var T=c;c=u;for(var B=0;B<n.length;B++)if(T.context===n[B]){c.lanes|=a,T=c.alternate,T!==null&&(T.lanes|=a),ou(c.return,a,t),r||(_=null);break t}c=T.next}}else if(u.tag===18){if(_=u.return,_===null)throw Error(s(341));_.lanes|=a,c=_.alternate,c!==null&&(c.lanes|=a),ou(_,a,t),_=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,_=u.alternate,_!==null&&(_.lanes|=a),ou(u.return,a,t),_=u.child,_=_!==null?_.sibling:null):_=u.child;if(_!==null)_.return=u;else for(_=u;_!==null;){if(_===t){_=null;break}if(u=_.sibling,u!==null){u.return=_.return,_=u;break}_=_.return}u=_}}function Ls(t,n,a,r){t=null;for(var u=n,c=!1;u!==null;){if(!c){if((u.flags&524288)!==0)c=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var _=u.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var T=u.type;fi(u.pendingProps.value,_.value)||(t!==null?t.push(T):t=[T])}}else if(u===b.current){if(_=u.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(kr):t=[kr])}u=u.return}return t!==null&&Ff(n,t,a,r),n.flags|=262144,t!==null}function lu(t){for(t=t.firstContext;t!==null;){if(!fi(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Os(t){Ns=t,va=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function En(t){return Dg(Ns,t)}function uu(t,n){return Ns===null&&Os(t),Dg(t,n)}function Dg(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},va===null){if(t===null)throw Error(s(308));va=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else va=va.next=n;return a}var oM=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},lM=o.unstable_scheduleCallback,uM=o.unstable_NormalPriority,ln={$$typeof:ut,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Hf(){return{controller:new oM,data:new Map,refCount:0}}function Yo(t){t.refCount--,t.refCount===0&&lM(uM,function(){t.controller.abort()})}function Ug(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var qo=null;function cM(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var jo=null,Gf=0,Ps=0,xr=null;function fM(t,n){if(jo===null){var a=jo=[];Gf=0,Ps=id(),xr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Gf++,n.then(Ng,Ng),n}function Ng(){if(--Gf===0&&(qo=null,jo!==null)){xr!==null&&(xr.status="fulfilled");var t=jo;jo=null,Ps=0,xr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function hM(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var Lg=Ut.S;Ut.S=function(t,n){if(b0=V(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&fM(t,n),qo!==null)for(var a=Br;a!==null;)Ug(a,qo),a=a.next;if(a=t.types,a!==null){for(var r=Br;r!==null;)Ug(r,a),r=r.next;if(Ps!==0){r=qo,r===null&&(r=qo=[]);for(var u=0;u<a.length;u++){var c=a[u];r.indexOf(c)===-1&&r.push(c)}}}Lg!==null&&Lg(t,n)};var zs=le(null);function Vf(){var t=zs.current;return t!==null?t:Ke.pooledCache}function cu(t,n){n===null?Pt(zs,zs.current):Pt(zs,n.pool)}function Og(){var t=Vf();return t===null?null:{parent:ln._currentValue,pool:t}}var Sr=Error(s(460)),Xf=Error(s(474)),fu=Error(s(542)),hu={then:function(){}};function Pg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function zg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Qi,Qi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Bg(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Qi,Qi);else{if(t=Ke,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Bg(t),t}throw Bs=n,Sr}}function Is(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Bs=a,Sr):a}}var Bs=null;function Ig(){if(Bs===null)throw Error(s(459));var t=Bs;return Bs=null,t}function Bg(t){if(t===Sr||t===fu)throw Error(s(483))}var Mr=null,Wo=0;function du(t){var n=Wo;return Wo+=1,Mr===null&&(Mr=[]),zg(Mr,t,n)}function qa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function pu(t,n){throw n.$$typeof===F?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Fg(t){function n(W,X){if(t){var $=W.deletions;$===null?(W.deletions=[X],W.flags|=16):$.push(X)}}function a(W,X){if(!t)return null;for(;X!==null;)n(W,X),X=X.sibling;return null}function r(W){for(var X=new Map;W!==null;)W.key===null?X.set(W.index,W):X.set(W.key,W),W=W.sibling;return X}function u(W,X){return W=ga(W,X),W.index=0,W.sibling=null,W}function c(W,X,$){return W.index=$,t?($=W.alternate,$!==null?($=$.index,$<X?(W.flags|=2,X):$):(W.flags|=134217730,X)):(W.flags|=1048576,X)}function _(W){return t&&W.alternate===null&&(W.flags|=134217730),W}function T(W,X,$,vt){return X===null||X.tag!==6?(X=Lf($,W.mode,vt),X.return=W,X):(X=u(X,$),X.return=W,X)}function B(W,X,$,vt){var Yt=$.type;return Yt===G?(W=rt(W,X,$.props.children,vt,$.key),qa(W,$),W):X!==null&&(X.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===dt&&Is(Yt)===X.type)?(X=u(X,$.props),qa(X,$),X.return=W,X):(X=iu($.type,$.key,$.props,null,W.mode,vt),qa(X,$),X.return=W,X)}function Z(W,X,$,vt){return X===null||X.tag!==4||X.stateNode.containerInfo!==$.containerInfo||X.stateNode.implementation!==$.implementation?(X=Of($,W.mode,vt),X.return=W,X):(X=u(X,$.children||[]),X.return=W,X)}function rt(W,X,$,vt,Yt){return X===null||X.tag!==7?(X=Ds($,W.mode,vt,Yt),X.return=W,X):(X=u(X,$),X.return=W,X)}function yt(W,X,$){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=Lf(""+X,W.mode,$),X.return=W,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case D:return $=iu(X.type,X.key,X.props,null,W.mode,$),qa($,X),$.return=W,$;case R:return X=Of(X,W.mode,$),X.return=W,X;case dt:return X=Is(X),yt(W,X,$)}if(zt(X)||pt(X))return X=Ds(X,W.mode,$,null),X.return=W,X;if(typeof X.then=="function")return yt(W,du(X),$);if(X.$$typeof===ut)return yt(W,uu(W,X),$);pu(W,X)}return null}function j(W,X,$,vt){var Yt=X!==null?X.key:null;if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return Yt!==null?null:T(W,X,""+$,vt);if(typeof $=="object"&&$!==null){switch($.$$typeof){case D:return $.key===Yt?B(W,X,$,vt):null;case R:return $.key===Yt?Z(W,X,$,vt):null;case dt:return $=Is($),j(W,X,$,vt)}if(zt($)||pt($))return Yt!==null?null:rt(W,X,$,vt,null);if(typeof $.then=="function")return j(W,X,du($),vt);if($.$$typeof===ut)return j(W,X,uu(W,$),vt);pu(W,$)}return null}function it(W,X,$,vt,Yt){if(typeof vt=="string"&&vt!==""||typeof vt=="number"||typeof vt=="bigint")return W=W.get($)||null,T(X,W,""+vt,Yt);if(typeof vt=="object"&&vt!==null){switch(vt.$$typeof){case D:return W=W.get(vt.key===null?$:vt.key)||null,B(X,W,vt,Yt);case R:return W=W.get(vt.key===null?$:vt.key)||null,Z(X,W,vt,Yt);case dt:return vt=Is(vt),it(W,X,$,vt,Yt)}if(zt(vt)||pt(vt))return W=W.get($)||null,rt(X,W,vt,Yt,null);if(typeof vt.then=="function")return it(W,X,$,du(vt),Yt);if(vt.$$typeof===ut)return it(W,X,$,uu(X,vt),Yt);pu(X,vt)}return null}function Ot(W,X,$,vt){for(var Yt=null,be=null,ee=X,oe=X=0,fn=null;ee!==null&&oe<$.length;oe++){ee.index>oe?(fn=ee,ee=null):fn=ee.sibling;var Ue=j(W,ee,$[oe],vt);if(Ue===null){ee===null&&(ee=fn);break}t&&ee&&Ue.alternate===null&&n(W,ee),X=c(Ue,X,oe),be===null?Yt=Ue:be.sibling=Ue,be=Ue,ee=fn}if(oe===$.length)return a(W,ee),Se&&_a(W,oe),Yt;if(ee===null){for(;oe<$.length;oe++)ee=yt(W,$[oe],vt),ee!==null&&(X=c(ee,X,oe),be===null?Yt=ee:be.sibling=ee,be=ee);return Se&&_a(W,oe),Yt}for(ee=r(ee);oe<$.length;oe++)fn=it(ee,W,oe,$[oe],vt),fn!==null&&(t&&(Ue=fn.alternate,Ue!==null&&ee.delete(Ue.key===null?oe:Ue.key)),X=c(fn,X,oe),be===null?Yt=fn:be.sibling=fn,be=fn);return t&&ee.forEach(function(fs){return n(W,fs)}),Se&&_a(W,oe),Yt}function Wt(W,X,$,vt){if($==null)throw Error(s(151));for(var Yt=null,be=null,ee=X,oe=X=0,fn=null,Ue=$.next();ee!==null&&!Ue.done;oe++,Ue=$.next()){ee.index>oe?(fn=ee,ee=null):fn=ee.sibling;var fs=j(W,ee,Ue.value,vt);if(fs===null){ee===null&&(ee=fn);break}t&&ee&&fs.alternate===null&&n(W,ee),X=c(fs,X,oe),be===null?Yt=fs:be.sibling=fs,be=fs,ee=fn}if(Ue.done)return a(W,ee),Se&&_a(W,oe),Yt;if(ee===null){for(;!Ue.done;oe++,Ue=$.next())Ue=yt(W,Ue.value,vt),Ue!==null&&(X=c(Ue,X,oe),be===null?Yt=Ue:be.sibling=Ue,be=Ue);return Se&&_a(W,oe),Yt}for(ee=r(ee);!Ue.done;oe++,Ue=$.next())Ue=it(ee,W,oe,Ue.value,vt),Ue!==null&&(t&&(fn=Ue.alternate,fn!==null&&ee.delete(fn.key===null?oe:fn.key)),X=c(Ue,X,oe),be===null?Yt=Ue:be.sibling=Ue,be=Ue);return t&&ee.forEach(function(qE){return n(W,qE)}),Se&&_a(W,oe),Yt}function me(W,X,$,vt){if(typeof $=="object"&&$!==null&&$.type===G&&$.key===null&&$.props.ref===void 0&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case D:t:{for(var Yt=$.key;X!==null;){if(X.key===Yt){if(Yt=$.type,Yt===G){if(X.tag===7){a(W,X.sibling),vt=u(X,$.props.children),qa(vt,$),vt.return=W,W=vt;break t}}else if(X.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===dt&&Is(Yt)===X.type){a(W,X.sibling),vt=u(X,$.props),qa(vt,$),vt.return=W,W=vt;break t}a(W,X);break}else n(W,X);X=X.sibling}$.type===G?(vt=Ds($.props.children,W.mode,vt,$.key),qa(vt,$),vt.return=W,W=vt):(vt=iu($.type,$.key,$.props,null,W.mode,vt),qa(vt,$),vt.return=W,W=vt)}return _(W);case R:t:{for(Yt=$.key;X!==null;){if(X.key===Yt)if(X.tag===4&&X.stateNode.containerInfo===$.containerInfo&&X.stateNode.implementation===$.implementation){a(W,X.sibling),vt=u(X,$.children||[]),vt.return=W,W=vt;break t}else{a(W,X);break}else n(W,X);X=X.sibling}vt=Of($,W.mode,vt),vt.return=W,W=vt}return _(W);case dt:return $=Is($),me(W,X,$,vt)}if(zt($))return Ot(W,X,$,vt);if(pt($)){if(Yt=pt($),typeof Yt!="function")throw Error(s(150));return $=Yt.call($),Wt(W,X,$,vt)}if(typeof $.then=="function")return me(W,X,du($),vt);if($.$$typeof===ut)return me(W,X,uu(W,$),vt);pu(W,$)}return typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint"?($=""+$,X!==null&&X.tag===6?(a(W,X.sibling),vt=u(X,$),vt.return=W,W=vt):(a(W,X),vt=Lf($,W.mode,vt),vt.return=W,W=vt),_(W)):a(W,X)}return function(W,X,$,vt){try{Wo=0;var Yt=me(W,X,$,vt);return Mr=null,Yt}catch(ee){if(ee===Sr||ee===fu)throw ee;var be=Jn(29,ee,null,W.mode);return be.lanes=vt,be.return=W,be}finally{}}}var Fs=Fg(!0),Hg=Fg(!1),ja=!1;function kf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Yf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Wa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Za(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(ze&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=nu(t),Eg(t,null,a),n}return eu(t,r,n,a),nu(t)}function Zo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,ht(t,a)}}function qf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?u=c=_:c=c.next=_,a=a.next}while(a!==null);c===null?u=c=n:c=c.next=n}else u=c=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var jf=!1;function Ko(){if(jf){var t=xr;if(t!==null)throw t}}function Qo(t,n,a,r){jf=!1;var u=t.updateQueue;ja=!1;var c=u.firstBaseUpdate,_=u.lastBaseUpdate,T=u.shared.pending;if(T!==null){u.shared.pending=null;var B=T,Z=B.next;B.next=null,_===null?c=Z:_.next=Z,_=B;var rt=t.alternate;rt!==null&&(rt=rt.updateQueue,T=rt.lastBaseUpdate,T!==_&&(T===null?rt.firstBaseUpdate=Z:T.next=Z,rt.lastBaseUpdate=B))}if(c!==null){var yt=u.baseState;_=0,rt=Z=B=null,T=c;do{var j=T.lane&-536870913,it=j!==T.lane;if(it?(Te&j)===j:(r&j)===j){j!==0&&j===Ps&&(jf=!0),rt!==null&&(rt=rt.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});t:{var Ot=t,Wt=T;j=n;var me=a;switch(Wt.tag){case 1:if(Ot=Wt.payload,typeof Ot=="function"){yt=Ot.call(me,yt,j);break t}yt=Ot;break t;case 3:Ot.flags=Ot.flags&-65537|128;case 0:if(Ot=Wt.payload,j=typeof Ot=="function"?Ot.call(me,yt,j):Ot,j==null)break t;yt=N({},yt,j);break t;case 2:ja=!0}}j=T.callback,j!==null&&(t.flags|=64,it&&(t.flags|=8192),it=u.callbacks,it===null?u.callbacks=[j]:it.push(j))}else it={lane:j,tag:T.tag,payload:T.payload,callback:T.callback,next:null},rt===null?(Z=rt=it,B=yt):rt=rt.next=it,_|=j;if(T=T.next,T===null){if(T=u.shared.pending,T===null)break;it=T,T=it.next,it.next=null,u.lastBaseUpdate=it,u.shared.pending=null}}while(!0);rt===null&&(B=yt),u.baseState=B,u.firstBaseUpdate=Z,u.lastBaseUpdate=rt,c===null&&(u.shared.lanes=0),ns|=_,t.lanes=_,t.memoizedState=yt}}function Gg(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function Vg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Gg(a[t],n)}var Ka=le(null),mu=le(0);function Xg(t,n){t=Ta,Pt(mu,t),Pt(Ka,n),Ta=t|n.baseLanes}function Wf(){Pt(mu,Ta),Pt(Ka,Ka.current)}function Zf(){Ta=mu.current,ne(Ka),ne(mu)}var Tn=le(null),Nn=null;function Qa(t){var n=t.alternate;Pt(bn,bn.current&1),Pt(Tn,t),Nn===null&&(n===null||Ka.current!==null||n.memoizedState!==null)&&(Nn=t)}function Kf(t){Pt(bn,bn.current),Pt(Tn,t),Nn===null&&(Nn=t)}function kg(t){t.tag===22?(Pt(bn,bn.current),Pt(Tn,t),Nn===null&&(Nn=t)):Ja()}function Ja(){Pt(bn,bn.current),Pt(Tn,Tn.current)}function hi(t){ne(Tn),Nn===t&&(Nn=null),ne(bn)}var bn=le(0);function Jo(t,n){Pt(Tn,Tn.current),Pt(bn,n)}function Qf(t){ne(bn),ne(Tn),Nn===t&&(Nn=null)}function gu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||yd(a)||xd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var xa=0,pe=null,Ye=null,un=null,_u=!1,Er=!1,Hs=!1,vu=0,$o=0,Tr=null,dM=0;function an(){throw Error(s(321))}function Jf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!fi(t[a],n[a]))return!1;return!0}function $f(t,n,a,r,u,c){return xa=c,pe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Ut.H=t===null||t.memoizedState===null?R_:C_,Hs=!1,c=a(r,u),Hs=!1,Er&&(c=qg(n,a,r,u)),Yg(t),c}function Yg(t){Ut.H=bu;var n=Ye!==null&&Ye.next!==null;if(xa=0,un=Ye=pe=null,_u=!1,$o=0,Tr=null,n)throw Error(s(300));t===null||cn||(t=t.dependencies,t!==null&&lu(t)&&(cn=!0))}function qg(t,n,a,r){pe=t;var u=0;do{if(Er&&(Tr=null),$o=0,Er=!1,25<=u)throw Error(s(301));if(u+=1,un=Ye=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Ut.H=SM,c=n(a,r)}while(Er);return c}function pM(){var t=Ut.H,n=t.useState()[0];return n=typeof n.then=="function"?tl(n):n,t=t.useState()[0],(Ye!==null?Ye.memoizedState:null)!==t&&(pe.flags|=1024),n}function th(){var t=vu!==0;return vu=0,t}function eh(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function nh(t){if(_u){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}_u=!1}xa=0,un=Ye=pe=null,Er=!1,$o=vu=0,Tr=null}function Gn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?pe.memoizedState=un=t:un=un.next=t,un}function rn(){if(Ye===null){var t=pe.alternate;t=t!==null?t.memoizedState:null}else t=Ye.next;var n=un===null?pe.memoizedState:un.next;if(n!==null)un=n,Ye=t;else{if(t===null)throw pe.alternate===null?Error(s(467)):Error(s(310));Ye=t,t={memoizedState:Ye.memoizedState,baseState:Ye.baseState,baseQueue:Ye.baseQueue,queue:Ye.queue,next:null},un===null?pe.memoizedState=un=t:un=un.next=t}return un}function yu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function tl(t){var n=$o;return $o+=1,Tr===null&&(Tr=[]),t=zg(Tr,t,n),n=pe,(un===null?n.memoizedState:un.next)===null&&(n=n.alternate,Ut.H=n===null||n.memoizedState===null?R_:C_),t}function xu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return tl(t);if(t.$$typeof===Y)return;if(t.$$typeof===ut)return En(t)}throw Error(s(438,String(t)))}function ih(t){var n=null,a=pe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=pe.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=yu(),pe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=se;return n.index++,a}function Sa(t,n){return typeof n=="function"?n(t):n}function Su(t){var n=rn();return ah(n,Ye,t)}function ah(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=t.baseQueue,c=r.pending;if(c!==null){if(u!==null){var _=u.next;u.next=c.next,c.next=_}n.baseQueue=u=c,r.pending=null}if(c=t.baseState,u===null)t.memoizedState=c;else{n=u.next;var T=_=null,B=null,Z=n,rt=!1;do{var yt=Z.lane&-536870913;if(yt!==Z.lane?(Te&yt)===yt:(xa&yt)===yt){var j=Z.revertLane;if(j===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null}),yt===Ps&&(rt=!0);else if((xa&j)===j){Z=Z.next,j===Ps&&(rt=!0);continue}else yt={lane:0,revertLane:Z.revertLane,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},B===null?(T=B=yt,_=c):B=B.next=yt,pe.lanes|=j,ns|=j;yt=Z.action,Hs&&a(c,yt),c=Z.hasEagerState?Z.eagerState:a(c,yt)}else j={lane:yt,revertLane:Z.revertLane,gesture:Z.gesture,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},B===null?(T=B=j,_=c):B=B.next=j,pe.lanes|=yt,ns|=yt;Z=Z.next}while(Z!==null&&Z!==n);if(B===null?_=c:B.next=T,!fi(c,t.memoizedState)&&(cn=!0,rt&&(a=xr,a!==null)))throw a;t.memoizedState=c,t.baseState=_,t.baseQueue=B,r.lastRenderedState=c}return u===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function sh(t){var n=rn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,u=a.pending,c=n.memoizedState;if(u!==null){a.pending=null;var _=u=u.next;do c=t(c,_.action),_=_.next;while(_!==u);fi(c,n.memoizedState)||(cn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,r]}function jg(t,n,a){var r=pe,u=rn(),c=Se;if(c){if(a===void 0)throw Error(s(407));a=a()}else a=n();var _=!fi((Ye||u).memoizedState,a);if(_&&(u.memoizedState=a,cn=!0),u=u.queue,lh(Kg.bind(null,r,u,t),[t]),t=u.getSnapshot!==n||_||un!==null&&(un.memoizedState.tag&1)!==0,br(t?9:8,{destroy:void 0},Zg.bind(null,r,u,a,n),null),t){if(r.flags|=2048,Ke===null)throw Error(s(349));c||(xa&127)!==0||Wg(r,n,a)}return a}function Wg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=pe.updateQueue,n===null?(n=yu(),pe.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Zg(t,n,a,r){n.value=a,n.getSnapshot=r,Qg(n)&&Jg(t)}function Kg(t,n,a){return a(function(){Qg(n)&&Jg(t)})}function Qg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!fi(t,a)}catch{return!0}}function Jg(t){var n=ws(t,2);n!==null&&ni(n,t,2)}function rh(t){var n=Gn();if(typeof t=="function"){var a=t;if(t=a(),Hs){Oe(!0);try{a()}finally{Oe(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:t},n}function $g(t,n,a,r){return t.baseState=a,ah(t,Ye,typeof r=="function"?r:Sa)}function mM(t,n,a,r,u){if(Tu(t))throw Error(s(485));if(t=n.action,t!==null){var c={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){c.listeners.push(_)}};Ut.T!==null?a(!0):c.isTransition=!1,r(c),a=n.pending,a===null?(c.next=n.pending=c,t_(n,c)):(c.next=a.next,n.pending=a.next=c)}}function t_(t,n){var a=n.action,r=n.payload,u=t.state;if(n.isTransition){var c=Ut.T,_={};_.types=c!==null?c.types:null,Ut.T=_;try{var T=a(u,r),B=Ut.S;B!==null&&B(_,T),e_(t,n,T)}catch(Z){oh(t,n,Z)}finally{c!==null&&_.types!==null&&(c.types=_.types),Ut.T=c}}else try{c=a(u,r),e_(t,n,c)}catch(Z){oh(t,n,Z)}}function e_(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){n_(t,n,r)},function(r){return oh(t,n,r)}):n_(t,n,a)}function n_(t,n,a){n.status="fulfilled",n.value=a,i_(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,t_(t,a)))}function oh(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,i_(n),n=n.next;while(n!==r)}t.action=null}function i_(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function a_(t,n){return n}function s_(t,n){if(Se){var a=Ke.formState;if(a!==null){t:{var r=pe;if(Se){if(Qe){e:{for(var u=Qe,c=Di;u.nodeType!==8;){if(!c){u=null;break e}if(u=Ni(u.nextSibling),u===null){u=null;break e}}c=u.data,u=c==="F!"||c==="F"?u:null}if(u){Qe=Ni(u.nextSibling),r=u.data==="F!";break t}}ka(r)}r=!1}r&&(n=a[0])}}return a=Gn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:a_,lastRenderedState:n},a.queue=r,a=T_.bind(null,pe,r),r.dispatch=a,r=rh(!1),c=dh.bind(null,pe,!1,r.queue),r=Gn(),u={state:n,dispatch:null,action:t,pending:null},r.queue=u,a=mM.bind(null,pe,u,c,a),u.dispatch=a,r.memoizedState=t,[n,a,!1]}function r_(t){var n=rn();return o_(n,Ye,t)}function o_(t,n,a){if(n=ah(t,n,a_)[0],t=Su(Sa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=tl(n)}catch(_){throw _===Sr?fu:_}else r=n;n=rn();var u=n.queue,c=u.dispatch;return a!==n.memoizedState&&(pe.flags|=2048,br(9,{destroy:void 0},gM.bind(null,u,a),null)),[r,c,t]}function gM(t,n){t.action=n}function l_(t){var n=rn(),a=Ye;if(a!==null)return o_(n,a,t);rn(),n=n.memoizedState,a=rn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function br(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=pe.updateQueue,n===null&&(n=yu(),pe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function u_(){return rn().memoizedState}function Mu(t,n,a,r){var u=Gn();pe.flags|=t,u.memoizedState=br(1|n,{destroy:void 0},a,r===void 0?null:r)}function Eu(t,n,a,r){var u=rn();r=r===void 0?null:r;var c=u.memoizedState.inst;Ye!==null&&r!==null&&Jf(r,Ye.memoizedState.deps)?u.memoizedState=br(n,c,a,r):(pe.flags|=t,u.memoizedState=br(1|n,c,a,r))}function c_(t,n){Mu(8390656,8,t,n)}function lh(t,n){Eu(2048,8,t,n)}function _M(t){pe.flags|=4;var n=pe.updateQueue;if(n===null)n=yu(),pe.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function f_(t){var n=rn().memoizedState;return _M({ref:n,nextImpl:t}),function(){if((ze&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function h_(t,n){return Eu(4,2,t,n)}function d_(t,n){return Eu(4,4,t,n)}function p_(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function m_(t,n,a){a=a!=null?a.concat([t]):null,Eu(4,4,p_.bind(null,n,t),a)}function uh(){}function g_(t,n){var a=rn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Jf(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function __(t,n){var a=rn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Jf(n,r[1]))return r[0];if(r=t(),Hs){Oe(!0);try{t()}finally{Oe(!1)}}return a.memoizedState=[r,n],r}function ch(t,n,a){return a===void 0||(xa&1073741824)!==0&&(Te&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=R0(),pe.lanes|=t,ns|=t,a)}function v_(t,n,a,r){return fi(a,n)?a:Ka.current!==null?(t=ch(t,a,r),fi(t,n)||(cn=!0),t):(xa&106)===0||(xa&1073741824)!==0&&(Te&261930)===0?(cn=!0,t.memoizedState=a):(t=R0(),pe.lanes|=t,ns|=t,n)}function y_(t,n,a,r,u){var c=Lt.p;Lt.p=c!==0&&8>c?c:8;var _=Ut.T,T={};T.types=_!==null?_.types:null,Ut.T=T,dh(t,!1,n,a);try{var B=u(),Z=Ut.S;if(Z!==null&&Z(T,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var rt=hM(B,r);el(t,n,rt,gi(t))}else el(t,n,r,gi(t))}catch(yt){el(t,n,{then:function(){},status:"rejected",reason:yt},gi())}finally{Lt.p=c,_!==null&&T.types!==null&&(_.types=T.types),Ut.T=_}}function vM(){}function fh(t,n,a,r){if(t.tag!==5)throw Error(s(476));var u=x_(t).queue;y_(t,u,n,we,a===null?vM:function(){return S_(t),a(r)})}function x_(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:we,baseState:we,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:we},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function S_(t){var n=x_(t);n.next===null&&(n=t.alternate.memoizedState),el(t,n.next.queue,{},gi())}function hh(){return En(kr)}function M_(){return rn().memoizedState}function E_(){return rn().memoizedState}function yM(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=gi();t=Wa(a);var r=Za(n,t,a);r!==null&&(ni(r,n,a),Zo(r,n,a)),n={cache:Hf()},t.payload=n;return}n=n.return}}function xM(t,n,a){var r=gi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Tu(t)?b_(n,a):(a=Uf(t,n,a,r),a!==null&&(ni(a,t,r),A_(a,n,r)))}function T_(t,n,a){var r=gi();el(t,n,a,r)}function el(t,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Tu(t))b_(n,u);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var _=n.lastRenderedState,T=c(_,a);if(u.hasEagerState=!0,u.eagerState=T,fi(T,_))return eu(t,n,u,0),Ke===null&&tu(),!1}catch{}finally{}if(a=Uf(t,n,u,r),a!==null)return ni(a,t,r),A_(a,n,r),!0}return!1}function dh(t,n,a,r){if(r={lane:2,revertLane:id(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Tu(t)){if(n)throw Error(s(479))}else n=Uf(t,a,r,2),n!==null&&ni(n,t,2)}function Tu(t){var n=t.alternate;return t===pe||n!==null&&n===pe}function b_(t,n){Er=_u=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function A_(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,ht(t,a)}}var bu={readContext:En,use:xu,useCallback:an,useContext:an,useEffect:an,useImperativeHandle:an,useLayoutEffect:an,useInsertionEffect:an,useMemo:an,useReducer:an,useRef:an,useState:an,useDebugValue:an,useDeferredValue:an,useTransition:an,useSyncExternalStore:an,useId:an,useHostTransitionStatus:an,useFormState:an,useActionState:an,useOptimistic:an,useMemoCache:an,useCacheRefresh:an,useEffectEvent:an},R_={readContext:En,use:xu,useCallback:function(t,n){return Gn().memoizedState=[t,n===void 0?null:n],t},useContext:En,useEffect:c_,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Mu(4194308,4,p_.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Mu(4194308,4,t,n)},useInsertionEffect:function(t,n){Mu(4,2,t,n)},useMemo:function(t,n){var a=Gn();n=n===void 0?null:n;var r=t();if(Hs){Oe(!0);try{t()}finally{Oe(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Gn();if(a!==void 0){var u=a(n);if(Hs){Oe(!0);try{a(n)}finally{Oe(!1)}}}else u=n;return r.memoizedState=r.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},r.queue=t,t=t.dispatch=xM.bind(null,pe,t),[r.memoizedState,t]},useRef:function(t){var n=Gn();return t={current:t},n.memoizedState=t},useState:function(t){t=rh(t);var n=t.queue,a=T_.bind(null,pe,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:uh,useDeferredValue:function(t,n){var a=Gn();return ch(a,t,n)},useTransition:function(){var t=rh(!1);return t=y_.bind(null,pe,t.queue,!0,!1),Gn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=pe,u=Gn();if(Se){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Ke===null)throw Error(s(349));(Te&127)!==0||Wg(r,n,a)}u.memoizedState=a;var c={value:a,getSnapshot:n};return u.queue=c,c_(Kg.bind(null,r,c,t),[t]),r.flags|=2048,br(9,{destroy:void 0},Zg.bind(null,r,c,a,n),null),a},useId:function(){var t=Gn(),n=Ke.identifierPrefix;if(Se){var a=$i,r=Ji;a=(r&~(1<<32-Be(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=vu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=dM++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:hh,useFormState:s_,useActionState:s_,useOptimistic:function(t){var n=Gn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=dh.bind(null,pe,!0,a),a.dispatch=n,[t,n]},useMemoCache:ih,useCacheRefresh:function(){return Gn().memoizedState=yM.bind(null,pe)},useEffectEvent:function(t){var n=Gn(),a={impl:t};return n.memoizedState=a,function(){if((ze&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},C_={readContext:En,use:xu,useCallback:g_,useContext:En,useEffect:lh,useImperativeHandle:m_,useInsertionEffect:h_,useLayoutEffect:d_,useMemo:__,useReducer:Su,useRef:u_,useState:function(){return Su(Sa)},useDebugValue:uh,useDeferredValue:function(t,n){var a=rn();return v_(a,Ye.memoizedState,t,n)},useTransition:function(){var t=Su(Sa)[0],n=rn().memoizedState;return[typeof t=="boolean"?t:tl(t),n]},useSyncExternalStore:jg,useId:M_,useHostTransitionStatus:hh,useFormState:r_,useActionState:r_,useOptimistic:function(t,n){var a=rn();return $g(a,Ye,t,n)},useMemoCache:ih,useCacheRefresh:E_,useEffectEvent:f_},SM={readContext:En,use:xu,useCallback:g_,useContext:En,useEffect:lh,useImperativeHandle:m_,useInsertionEffect:h_,useLayoutEffect:d_,useMemo:__,useReducer:sh,useRef:u_,useState:function(){return sh(Sa)},useDebugValue:uh,useDeferredValue:function(t,n){var a=rn();return Ye===null?ch(a,t,n):v_(a,Ye.memoizedState,t,n)},useTransition:function(){var t=sh(Sa)[0],n=rn().memoizedState;return[typeof t=="boolean"?t:tl(t),n]},useSyncExternalStore:jg,useId:M_,useHostTransitionStatus:hh,useFormState:l_,useActionState:l_,useOptimistic:function(t,n){var a=rn();return Ye!==null?$g(a,Ye,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:ih,useCacheRefresh:E_,useEffectEvent:f_};function ph(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:N({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var mh={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=gi(),u=Wa(r);u.payload=n,a!=null&&(u.callback=a),n=Za(t,u,r),n!==null&&(ni(n,t,r),Zo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=gi(),u=Wa(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Za(t,u,r),n!==null&&(ni(n,t,r),Zo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=gi(),r=Wa(a);r.tag=2,n!=null&&(r.callback=n),n=Za(t,r,a),n!==null&&(ni(n,t,a),Zo(n,t,a))}};function w_(t,n,a,r,u,c,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,_):n.prototype&&n.prototype.isPureReactComponent?!Go(a,r)||!Go(u,c):!0}function D_(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&mh.enqueueReplaceState(n,n.state,null)}function Gs(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=N({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function U_(t){$l(t)}function N_(t){console.error(t)}function L_(t){$l(t)}function Au(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function O_(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function gh(t,n,a){return a=Wa(a),a.tag=3,a.payload={element:null},a.callback=function(){Au(t,n)},a}function P_(t){return t=Wa(t),t.tag=3,t}function z_(t,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var c=r.value;t.payload=function(){return u(c)},t.callback=function(){O_(n,a,r)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){O_(n,a,r),typeof u!="function"&&(is===null?is=new Set([this]):is.add(this));var T=r.stack;this.componentDidCatch(r.value,{componentStack:T!==null?T:""})})}function MM(t,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Ls(n,a,u,!0),a=Tn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Nn===null?ju():a.alternate===null&&sn===0&&(sn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===hu?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),td(t,r,u)),!1;case 22:return a.flags|=65536,r===hu?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),td(t,r,u)),!1}throw Error(s(435,a.tag))}return td(t,r,u),ju(),!1}if(Se)return n=Tn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==zf&&(t=Error(s(422),{cause:r}),ko(Ri(t,a)))):(r!==zf&&(n=Error(s(423),{cause:r}),ko(Ri(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,r=Ri(r,a),u=gh(t.stateNode,r,u),qf(t,u),sn!==4&&(sn=2)),!1;var c=Error(s(520),{cause:r});if(c=Ri(c,a),ul===null?ul=[c]:ul.push(c),sn!==4&&(sn=2),n===null)return!0;r=Ri(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=gh(a.stateNode,r,t),qf(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(is===null||!is.has(c))))return a.flags|=65536,u&=-u,a.lanes|=u,u=P_(u),z_(u,t,a,r),qf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var _h=Error(s(461)),cn=!1;function mn(t,n,a,r){n.child=t===null?Hg(n,null,a,r):Fs(n,t.child,a,r)}function I_(t,n,a,r,u){a=a.render;var c=n.ref;if("ref"in r){var _={};for(var T in r)T!=="ref"&&(_[T]=r[T])}else _=r;return Os(n),r=$f(t,n,a,_,c,u),T=th(),t!==null&&!cn?(eh(t,n,u),Ma(t,n,u)):(Se&&T&&su(n),n.flags|=1,mn(t,n,r,u),n.child)}function B_(t,n,a,r,u){if(t===null){var c=a.type;return typeof c=="function"&&!Nf(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,F_(t,n,c,r,u)):(t=iu(a.type,null,r,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!bh(t,u)){var _=c.memoizedProps;if(a=a.compare,a=a!==null?a:Go,a(_,r)&&t.ref===n.ref)return Ma(t,n,u)}return n.flags|=1,t=ga(c,r),t.ref=n.ref,t.return=n,n.child=t}function F_(t,n,a,r,u){if(t!==null){var c=t.memoizedProps;if(Go(c,r)&&t.ref===n.ref)if(cn=!1,n.pendingProps=r=c,bh(t,u))(t.flags&131072)!==0&&(cn=!0);else return n.lanes=t.lanes,Ma(t,n,u)}return vh(t,n,a,r,u)}function H_(t,n,a,r){var u=r.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(r=n.child=t.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~c}else r=0,n.child=null;return G_(t,n,c,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&cu(n,c!==null?c.cachePool:null),c!==null?Xg(n,c):Wf(),kg(n);else return r=n.lanes=536870912,G_(t,n,c!==null?c.baseLanes|a:a,a,r)}else c!==null?(cu(n,c.cachePool),Xg(n,c),Ja(),n.memoizedState=null):(t!==null&&cu(n,null),Wf(),Ja());return mn(t,n,u,a),n.child}function nl(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function G_(t,n,a,r,u){var c=Vf();return c=c===null?null:{parent:ln._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&cu(n,null),Wf(),kg(n),t!==null&&Ls(t,n,r,!0),n.childLanes=u,null}function Ru(t,n){return n=Cu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function V_(t,n,a){return Fs(n,t.child,null,a),t=Ru(n,n.pendingProps),t.flags|=2,hi(n),n.memoizedState=null,t}function EM(t,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Se){if(r.mode==="hidden")return t=Ru(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},nl(null,t);if(Kf(n),(t=Qe)?(t=pv(t,Di),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Va!==null?{id:Ji,overflow:$i}:null,retryLane:536870912,hydrationErrors:null},a=bg(t),a.return=n,n.child=a,yn=n,Qe=null)):t=null,t===null)throw ka(n);return n.lanes=536870912,null}return Ru(n,r)}var c=t.memoizedState;if(c!==null){var _=c.dehydrated;if(Kf(n),u)if(n.flags&256)n.flags&=-257,n=V_(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(cn||Ls(t,n,a,!1),u=(a&t.childLanes)!==0,cn||u){if(Ka.current===null){if(r=Ke,r!==null&&(_=J(r,a),_!==0&&_!==c.retryLane))throw c.retryLane=_,ws(t,_),ni(r,t,_),_h;ju()}n=V_(t,n,a)}else t=c.treeContext,Qe=Ni(_.nextSibling),yn=n,Se=!0,Xa=null,Di=!1,t!==null&&Cg(n,t),n=Ru(n,r),n.flags|=134221824;return n}return t=ga(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Ar(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function vh(t,n,a,r,u){return Os(n),a=$f(t,n,a,r,void 0,u),r=th(),t!==null&&!cn?(eh(t,n,u),Ma(t,n,u)):(Se&&r&&su(n),n.flags|=1,mn(t,n,a,u),n.child)}function X_(t,n,a,r,u,c){return Os(n),n.updateQueue=null,a=qg(n,r,a,u),Yg(t),r=th(),t!==null&&!cn?(eh(t,n,c),Ma(t,n,c)):(Se&&r&&su(n),n.flags|=1,mn(t,n,a,c),n.child)}function k_(t,n,a,r,u){if(Os(n),n.stateNode===null){var c=gr,_=a.contextType;typeof _=="object"&&_!==null&&(c=En(_)),c=new a(r,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=mh,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=r,c.state=n.memoizedState,c.refs={},kf(n),_=a.contextType,c.context=typeof _=="object"&&_!==null?En(_):gr,c.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(ph(n,a,_,r),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(_=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),_!==c.state&&mh.enqueueReplaceState(c,c.state,null),Qo(n,r,c,u),Ko(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){c=n.stateNode;var T=n.memoizedProps,B=Gs(a,T);c.props=B;var Z=c.context,rt=a.contextType;_=gr,typeof rt=="object"&&rt!==null&&(_=En(rt));var yt=a.getDerivedStateFromProps;rt=typeof yt=="function"||typeof c.getSnapshotBeforeUpdate=="function",T=n.pendingProps!==T,rt||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(T||Z!==_)&&D_(n,c,r,_),ja=!1;var j=n.memoizedState;c.state=j,Qo(n,r,c,u),Ko(),Z=n.memoizedState,T||j!==Z||ja?(typeof yt=="function"&&(ph(n,a,yt,r),Z=n.memoizedState),(B=ja||w_(n,a,B,r,j,Z,_))?(rt||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=Z),c.props=r,c.state=Z,c.context=_,r=B):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{c=n.stateNode,Yf(t,n),_=n.memoizedProps,rt=Gs(a,_),c.props=rt,yt=n.pendingProps,j=c.context,Z=a.contextType,B=gr,typeof Z=="object"&&Z!==null&&(B=En(Z)),T=a.getDerivedStateFromProps,(Z=typeof T=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(_!==yt||j!==B)&&D_(n,c,r,B),ja=!1,j=n.memoizedState,c.state=j,Qo(n,r,c,u),Ko();var it=n.memoizedState;_!==yt||j!==it||ja||t!==null&&t.dependencies!==null&&lu(t.dependencies)?(typeof T=="function"&&(ph(n,a,T,r),it=n.memoizedState),(rt=ja||w_(n,a,rt,r,j,it,B)||t!==null&&t.dependencies!==null&&lu(t.dependencies))?(Z||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,it,B),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,it,B)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||_===t.memoizedProps&&j===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&j===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=it),c.props=r,c.state=it,c.context=B,r=rt):(typeof c.componentDidUpdate!="function"||_===t.memoizedProps&&j===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&j===t.memoizedState||(n.flags|=1024),r=!1)}return c=r,Ar(t,n),r=(n.flags&128)!==0,c||r?(c=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&r?(n.child=Fs(n,t.child,null,u),n.child=Fs(n,null,a,u)):mn(t,n,a,u),n.memoizedState=c.state,t=n.child):t=Ma(t,n,u),t}function Y_(t,n,a,r){return Us(),n.flags|=256,mn(t,n,a,r),n.child}var yh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function xh(t){return{baseLanes:t,cachePool:Og()}}function Sh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=mi),t}function q_(t,n,a){var r=n.pendingProps,u=!1,c=(n.flags&128)!==0,_;if((_=c)||(_=t!==null&&t.memoizedState===null?!1:(bn.current&2)!==0),_&&(u=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(Se){if(u?Qa(n):Ja(),(t=Qe)?(t=pv(t,Di),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Va!==null?{id:Ji,overflow:$i}:null,retryLane:536870912,hydrationErrors:null},a=bg(t),a.return=n,n.child=a,yn=n,Qe=null)):t=null,t===null)throw ka(n);return xd(t)?n.lanes=32:n.lanes=536870912,null}return c=r.children,r=r.fallback,u?(Ja(),u=n.mode,c=Cu({mode:"hidden",children:c},u),r=Ds(r,u,a,null),c.return=n,r.return=n,c.sibling=r,n.child=c,r=n.child,r.memoizedState=xh(a),r.childLanes=Sh(t,_,a),n.memoizedState=yh,nl(null,r)):(Qa(n),Mh(n,c))}var T=t.memoizedState;if(T!==null){var B=T.dehydrated;if(B!==null)return TM(t,n,c,_,r,B,T,a)}return u?(Ja(),u=r.fallback,c=n.mode,T=t.child,B=T.sibling,r=ga(T,{mode:"hidden",children:r.children}),r.subtreeFlags=T.subtreeFlags&1206910976,B!==null?u=ga(B,u):(u=Ds(u,c,a,null),u.flags|=2),u.return=n,r.return=n,r.sibling=u,n.child=r,nl(null,r),r=n.child,u=t.child.memoizedState,u===null?u=xh(a):(c=u.cachePool,c!==null?(T=ln._currentValue,c=c.parent!==T?{parent:T,pool:T}:c):c=Og(),u={baseLanes:u.baseLanes|a,cachePool:c}),r.memoizedState=u,r.childLanes=Sh(t,_,a),n.memoizedState=yh,nl(t.child,r)):(Qa(n),a=t.child,t=a.sibling,a=ga(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=a,n.memoizedState=null,a)}function Mh(t,n){return n=Cu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Cu(t,n){return t=Jn(22,t,null,n),t.lanes=0,t}function wu(t,n,a){return Fs(n,t.child,null,a),t=Mh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function TM(t,n,a,r,u,c,_,T){if(a)return n.flags&256?(Qa(n),n.flags&=-257,wu(t,n,T)):n.memoizedState!==null?(Ja(),n.child=t.child,n.flags|=128,null):(Ja(),c=u.fallback,_=n.mode,u=Cu({mode:"visible",children:u.children},_),c=Ds(c,_,T,null),c.flags|=2,u.return=n,c.return=n,u.sibling=c,n.child=u,Fs(n,t.child,null,T),u=n.child,u.memoizedState=xh(T),u.childLanes=Sh(t,r,T),n.memoizedState=yh,nl(null,u));if(Qa(n),xd(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var B=r.dgst;return r=B,r!==""&&(u=Error(s(419)),u.stack="",u.digest=r,ko({value:u,source:null,stack:null})),wu(t,n,T)}if(cn||Ls(t,n,T,!1),r=(T&t.childLanes)!==0,cn||r){if(Ka.current!==null)return wu(t,n,T);if(r=Ke,r!==null&&(u=J(r,T),u!==0&&u!==_.retryLane))throw _.retryLane=u,ws(t,u),ni(r,t,u),_h;return yd(c)||ju(),wu(t,n,T)}return yd(c)?(n.flags|=192,n.child=t.child,null):(t=_.treeContext,Qe=Ni(c.nextSibling),yn=n,Se=!0,Xa=null,Di=!1,t!==null&&Cg(n,t),n=Mh(n,u.children),n.flags|=134221824,n)}function j_(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),ou(t.return,n,a)}function W_(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&gu(a)===null&&(n=t),t=t.sibling}return n}function Du(t,n,a,r,u,c){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:c}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=r,_.tail=a,_.tailMode=u,_.treeForkCount=c)}function Eh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Th(t,n,a){var r=n.pendingProps,u=r.revealOrder,c=r.tail;r=r.children;var _=bn.current;if(n.flags&128)return Jo(n,_),null;var T=(_&2)!==0;if(T?(_=_&1|2,n.flags|=128):_&=1,Jo(n,_),u==="backwards"&&t!==null?(Eh(t),mn(t,n,r,a),Eh(t)):mn(t,n,r,a),r=Se?Xo:0,!T&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&j_(t,a,n);else if(t.tag===19)j_(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=W_(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,Eh(n)),Du(n,!0,u,null,c,r);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&gu(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}Du(n,!0,a,null,c,r);break;case"together":Du(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=W_(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Du(n,!1,u,a,c,r)}return n.child}function Z_(t,n,a){var r=n.pendingProps;return Ya(n,n.type,r.value),mn(t,n,r.children,a),n.child}function Ma(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),ns|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Ls(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=ga(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ga(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function bh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&lu(t)))}function bM(t,n,a){switch(n.tag){case 3:st(n,n.stateNode.containerInfo),Ya(n,ln,t.memoizedState.cache),Us();break;case 27:case 5:Tt(n);break;case 4:st(n,n.stateNode.containerInfo);break;case 10:Ya(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Kf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Qa(n),n.flags|=128,null;r=Ls(t,n,a,!1);var u=n.child.childLanes;return r||(a&u)!==0?q_(t,n,a):(Qa(n),t=Ma(t,n,a),t!==null?t.sibling:null)}Qa(n);break;case 19:if(n.flags&128)return Th(t,n,a);if(u=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Ls(t,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return Th(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Jo(n,bn.current),r)break;return null;case 22:return n.lanes=0,H_(t,n,a,n.pendingProps);case 24:Ya(n,ln,t.memoizedState.cache)}return Ma(t,n,a)}function K_(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)cn=!0;else{if(!bh(t,a)&&(n.flags&128)===0)return cn=!1,bM(t,n,a);cn=(t.flags&131072)!==0}else cn=!1,Se&&(n.flags&1048576)!==0&&Rg(n,Xo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Is(n.elementType),n.type=t,typeof t=="function")Nf(t)?(r=Gs(t,r),n.tag=1,n=k_(null,n,t,r,a)):(n.tag=0,n=vh(null,n,t,r,a));else{if(t!=null){var u=t.$$typeof;if(u===q){n.tag=11,n=I_(null,n,t,r,a);break t}else if(u===ot){n.tag=14,n=B_(null,n,t,r,a);break t}else if(u===ut){n.tag=10,n.type=t,n=Z_(null,n,a);break t}}throw n=Nt(t)||t,Error(s(306,n,""))}}return n;case 0:return vh(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=Gs(r,n.pendingProps),k_(t,n,r,u,a);case 3:t:{if(st(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var c=n.memoizedState;u=c.element,Yf(t,n),Qo(n,r,null,a);var _=n.memoizedState;if(r=_.cache,Ya(n,ln,r),r!==c.cache&&Ff(n,[ln],a,!0),Ko(),r=_.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=Y_(t,n,r,a);break t}else if(r!==u){u=Ri(Error(s(424)),n),ko(u),n=Y_(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Qe=Ni(t.firstChild),yn=n,Se=!0,Xa=null,Di=!0,a=Hg(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Us(),r===u){n=Ma(t,n,a);break t}mn(t,n,r,a)}n=n.child}return n;case 26:return Ar(t,n),t===null?(a=Sv(n.type,null,n.pendingProps,null))?n.memoizedState=a:Se||(n.stateNode=tv(n.type,n.pendingProps,L.current,n)):n.memoizedState=Sv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Tt(n),t===null&&Se&&(r=n.stateNode=_v(n.type,n.pendingProps,L.current),yn=n,Di=!0,u=Qe,rs(n.type)?(Sd=u,Qe=Ni(r.firstChild)):Qe=u),mn(t,n,n.pendingProps.children,a),Ar(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Se&&((u=r=Qe)&&(r=yE(r,n.type,n.pendingProps,Di),r!==null?(n.stateNode=r,yn=n,Qe=Ni(r.firstChild),Di=!1,u=!0):u=!1),u||ka(n)),Tt(n),u=n.type,c=n.pendingProps,_=t!==null?t.memoizedProps:null,r=c.children,hd(u,c)?r=null:_!==null&&hd(u,_)&&(n.flags|=32),n.memoizedState!==null&&(u=$f(t,n,pM,null,null,a),kr._currentValue=u),Ar(t,n),mn(t,n,r,a),n.child;case 6:return t===null&&Se&&((t=a=Qe)&&(a=xE(a,n.pendingProps,Di),a!==null?(n.stateNode=a,yn=n,Qe=null,t=!0):t=!1),t||ka(n)),null;case 13:return q_(t,n,a);case 4:return st(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Fs(n,null,r,a):mn(t,n,r,a),n.child;case 11:return I_(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Ar(t,n),mn(t,n,r,a),n.child;case 8:return mn(t,n,n.pendingProps.children,a),n.child;case 12:return mn(t,n,n.pendingProps.children,a),n.child;case 10:return Z_(t,n,a);case 9:return u=n.type._context,r=n.pendingProps.children,Os(n),u=En(u),r=r(u),n.flags|=1,mn(t,n,r,a),n.child;case 14:return B_(t,n,n.type,n.pendingProps,a);case 15:return F_(t,n,n.type,n.pendingProps,a);case 19:return Th(t,n,a);case 31:return EM(t,n,a);case 22:return H_(t,n,a,n.pendingProps);case 24:return Os(n),r=En(ln),t===null?(u=Vf(),u===null&&(u=Ke,c=Hf(),u.pooledCache=c,c.refCount++,c!==null&&(u.pooledCacheLanes|=a),u=c),n.memoizedState={parent:r,cache:u},kf(n),Ya(n,ln,u)):((t.lanes&a)!==0&&(Yf(t,n),Qo(n,null,null,a),Ko()),u=t.memoizedState,c=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Ya(n,ln,r)):(r=c.cache,Ya(n,ln,r),r!==u.cache&&Ff(n,[ln],a,!0))),mn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:Se&&su(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:Ar(t,n),mn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Ea(t){t.flags|=4}function Ah(t,n,a,r,u){var c;if((c=(t.mode&32)!==0)&&(c=a===null?bv(n,r):bv(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(U0())t.flags|=8192;else throw Bs=hu,Xf}else t.flags&=-16777217}function Q_(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Av(n))if(U0())t.flags|=8192;else throw Bs=hu,Xf}function Uu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?As():536870912,t.lanes|=n,Ur|=n)}function il(t,n){if(!Se)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Je(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&1206910976,r|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function AM(t,n,a){var r=n.pendingProps;switch(Pf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Je(n),null;case 1:return Je(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ya(ln),Mt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(yr(n)?Ea(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,If())),Je(n),null;case 26:var u=n.type,c=n.memoizedState;return t===null?(Ea(n),c!==null?(Je(n),Q_(n,c)):(Je(n),Ah(n,u,null,r,a))):c?c!==t.memoizedState?(Ea(n),Je(n),Q_(n,c)):(Je(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&Ea(n),Je(n),Ah(n,u,t,r,a)),null;case 27:if(xt(n),a=L.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Ea(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Je(n),n.subtreeFlags&=-33554433,null}t=ve.current,yr(n)?wg(n):(t=_v(u,r,a),n.stateNode=t,Ea(n))}return Je(n),n.subtreeFlags&=-33554433,null;case 5:if(xt(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Ea(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Je(n),n.subtreeFlags&=-33554433,null}if(c=ve.current,yr(n))wg(n);else{var _=pl(L.current);switch(c){case 1:c=_.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:c=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":c=_.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":c=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":c=_.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?_.createElement("select",{is:r.is}):_.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?_.createElement(u,{is:r.is}):_.createElement(u)}}c[$t]=n,c[Vt]=r;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)c.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=c;t:switch(Rn(c,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Ea(n)}}return Je(n),n.subtreeFlags&=-33554433,Ah(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&Ea(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=L.current,yr(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,u=yn,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}t[$t]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||K0(t.nodeValue,a)),t||ka(n,!0)}else t=pl(t).createTextNode(r),t[$t]=n,n.stateNode=t}return Je(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=yr(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[$t]=n}else Us(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),t=!1}else a=If(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(hi(n),n):(hi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Je(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=yr(n),r!==null&&r.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[$t]=n}else Us(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),u=!1}else u=If(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(hi(n),n):(hi(n),null)}return hi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==u&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Uu(n,n.updateQueue),Je(n),null);case 4:return Mt(),t===null&&od(n.stateNode.containerInfo),n.flags|=67108864,Je(n),null;case 10:return ya(n.type),Je(n),null;case 19:if(Qf(n),r=n.memoizedState,r===null)return Je(n),null;if(u=(n.flags&128)!==0,c=r.rendering,c===null)if(u)il(r,!1);else{if(sn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=gu(t),c!==null){for(n.flags|=128,il(r,!1),t=c.updateQueue,n.updateQueue=t,Uu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Tg(a,t),a=a.sibling;return Jo(n,bn.current&1|2),Se&&_a(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&V()>Xu&&(n.flags|=128,u=!0,il(r,!1),n.lanes=4194304)}else{if(!u)if(t=gu(c),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Uu(n,t),il(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!Se)return Je(n),null}else 2*V()-r.renderingStartTime>Xu&&a!==536870912&&(n.flags|=128,u=!0,il(r,!1),n.lanes=4194304);r.isBackwards?(c.sibling=n.child,n.child=c):(t=r.last,t!==null?t.sibling=c:n.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=V(),t.sibling=null,c=bn.current,c=u?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||Se?Jo(n,c):(a=c,Pt(Tn,n),Pt(bn,a),Nn===null&&(Nn=n)),Se&&_a(n,r.treeForkCount),t}return Je(n),null;case 22:case 23:return hi(n),Zf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Je(n),n.subtreeFlags&6&&(n.flags|=8192)):Je(n),a=n.updateQueue,a!==null&&Uu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&ne(zs),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ya(ln),Je(n),null;case 25:return null;case 30:return n.flags|=33554432,Je(n),null}throw Error(s(156,n.tag))}function RM(t,n){switch(Pf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ya(ln),Mt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return xt(n),null;case 31:if(n.memoizedState!==null){if(hi(n),n.alternate===null)throw Error(s(340));Us()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(hi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Us()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Qf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return Mt(),null;case 10:return ya(n.type),null;case 22:case 23:return hi(n),Zf(),t!==null&&ne(zs),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ya(ln),null;case 25:return null;default:return null}}function J_(t,n){switch(Pf(n),n.tag){case 3:ya(ln),Mt();break;case 26:case 27:case 5:xt(n);break;case 4:Mt();break;case 31:n.memoizedState!==null&&hi(n);break;case 13:hi(n);break;case 19:Qf(n);break;case 10:ya(n.type);break;case 22:case 23:hi(n),Zf(),t!==null&&ne(zs);break;case 24:ya(ln)}}function al(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&t)===t){r=void 0;var c=a.create,_=a.inst;r=c(),_.destroy=r}a=a.next}while(a!==u)}}catch(T){Ge(n,n.return,T)}}function $a(t,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var c=u.next;r=c;do{if((r.tag&t)===t){var _=r.inst,T=_.destroy;if(T!==void 0){_.destroy=void 0,u=n;var B=a,Z=T;try{Z()}catch(rt){Ge(u,B,rt)}}}r=r.next}while(r!==c)}}catch(rt){Ge(n,n.return,rt)}}function $_(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Vg(n,a)}catch(r){Ge(t,t.return,r)}}}function t0(t,n,a){a.props=Gs(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Ge(t,n,r)}}function ta(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var u=t.stateNode,c=pa(t.memoizedProps,u);(u.ref===null||u.ref.name!==c)&&(u.ref=ov(c)),r=u.ref;break;case 7:if(t.stateNode===null){var _=new _i(t);m(t.child,!1,_E,_,void 0,void 0),t.stateNode=_}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(T){Ge(t,n,T)}}function An(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){Ge(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Ge(t,n,u)}else a.current=null}function Nu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)dv(t.stateNode,n[a])}function e0(t){for(var n=t.return;n!==null&&(Ch(n)&&dv(t.stateNode,n.stateNode),!Rh(n));)n=n.return}function sl(t){for(var n=t.return;n!==null&&(Ch(n)&&vE(t.stateNode,n.stateNode),!Rh(n));)n=n.return}function Rh(t){return t.tag===5||t.tag===3||t.tag===27}function Ch(t){return t&&t.tag===7&&t.stateNode!==null}function wh(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){Ge(t,t.return,u)}}function Dh(t,n,a){try{var r=t.stateNode;$M(r,t.type,a,n),r[Vt]=n}catch(u){Ge(t,t.return,u)}}function n0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&rs(t.type)||t.tag===4}function Uh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||n0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&rs(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Nh(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Qi)),Nu(t,r),Pe=!0;else if(u!==4&&(u===27&&(Nu(t,r),r=null,rs(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Nh(t,n,a,r),t=t.sibling;t!==null;)Nh(t,n,a,r),t=t.sibling}function Lu(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Nu(t,r),Pe=!0;else if(u!==4&&(u===27&&(Nu(t,r),r=null,rs(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Lu(t,n,a,r),t=t.sibling;t!==null;)Lu(t,n,a,r),t=t.sibling}function i0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Rn(n,r,a),n[$t]=t,n[Vt]=a}catch(c){Ge(t,t.return,c)}}var Ou=!1,di=null;function a0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Ou=!0)}var ea=null;function s0(){var t=ea;return ea=null,t}var $n=0;function Rr(t,n,a,r,u){return $n=0,r0(t.child,n,a,r,u)}function r0(t,n,a,r,u){for(var c=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(r!==null){var T=md(_);r.push(T),T.view&&(c=!0)}else c||md(_).view&&(c=!0);Ou=!0,sv(_,$n===0?n:n+"_"+$n,a),$n++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||r0(t.child,n,a,r,u)&&(c=!0));t=t.sibling}return c}function na(t,n){for(;t!==null;)t.tag===5?rv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||na(t.child,n)),t=t.sibling}function Pu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Pu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=ma(n.default,n.share),n!=="none"&&(Rr(t,a,n,null,!1)||na(t.child,!1))}t=t.sibling}}function Lh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,u=pa(r,a),c=ma(r.default,a.paired?r.share:r.enter);c!=="none"?Rr(t,u,c,null,!1)?(Pu(t),a.paired||n||Pr(t,r.onEnter)):na(t.child,!1):Pu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Lh(t,n),t=t.sibling;else Pu(t)}function Oh(t){if(di!==null&&di.size!==0){var n=di;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var u=n.get(r);if(u!==void 0){var c=ma(a.default,a.share);if(c!=="none"&&(Rr(t,r,c,null,!1)?(c=t.stateNode,u.paired=c,c.paired=u,Pr(t,a.onShare)):na(t.child,!1)),n.delete(r),n.size===0)break}}}Oh(t)}t=t.sibling}}}function Ph(t){if(t.tag===30){var n=t.memoizedProps,a=pa(n,t.stateNode),r=di!==null?di.get(a):void 0,u=ma(n.default,r!==void 0?n.share:n.exit);u!=="none"&&(Rr(t,a,u,null,!1)?r!==void 0?(u=t.stateNode,r.paired=u,u.paired=r,di.delete(a),Pr(t,n.onShare)):Pr(t,n.onExit):na(t.child,!1)),di!==null&&Oh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ph(t),t=t.sibling;else di!==null&&Oh(t)}function o0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=pa(n,t.stateNode);n=ma(n.default,n.update),t.flags&=-5,n!=="none"&&Rr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&o0(t);t=t.sibling}}function zh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,na(t.child,!1))}zh(t)}t=t.sibling}}function zu(t){if(t.tag===30)t.stateNode.paired=null,na(t.child,!1),zh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)zu(t),t=t.sibling;else zh(t)}function l0(t){for(t=t.child;t!==null;)t.tag===30?na(t.child,!1):(t.subtreeFlags&33554432)!==0&&l0(t),t=t.sibling}function Ih(t,n,a,r,u,c,_){for(var T=!1;n!==null;){if(n.tag===5){var B=n.stateNode;if(c!==null&&$n<c.length){var Z=c[$n],rt=md(B);(Z.view||rt.view)&&(T=!0);var yt;if(yt=(t.flags&4)===0)if(rt.clip)yt=!0;else{yt=Z.rect;var j=rt.rect;yt=yt.y!==j.y||yt.x!==j.x||yt.height!==j.height||yt.width!==j.width}yt&&(t.flags|=4),rt.abs?rt=!Z.abs:(Z=Z.rect,rt=rt.rect,rt=Z.height!==rt.height||Z.width!==rt.width),rt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&sv(B,$n===0?a:a+"_"+$n,u),T&&(t.flags&4)!==0||(ea===null&&(ea=[]),ea.push(B,$n===0?r:r+"_"+$n,n.memoizedProps)),$n++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&_?t.flags|=n.flags&32:Ih(t,n.child,a,r,u,c,_)&&(T=!0));n=n.sibling}return T}function u0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,u=pa(a,r),c=ma(a.default,a.update),_;_=t.memoizedState,t.memoizedState=null,r=t;var T=t.child;$n=0,u=Ih(r,T,u,u,c,_,!1),(t.flags&4)!==0&&u&&Pr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&u0(t);t=t.sibling}}var xn=!1,Ie=!1,ia=!1,Bh=!1,c0=typeof WeakSet=="function"?WeakSet:Set,Sn=null,aa=!1,rl=!1,Iu=!1,Fh=!1;function CM(t,n,a){if(t=t.containerInfo,cd=Yr,t=pg(t),bf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var u=r.getSelection&&r.getSelection();if(u&&u.rangeCount!==0){r=u.anchorNode;var c=u.anchorOffset,_=u.focusNode;u=u.focusOffset;try{r.nodeType,_.nodeType}catch{r=null;break t}var T=0,B=-1,Z=-1,rt=0,yt=0,j=t,it=null;e:for(;;){for(var Ot;j!==r||c!==0&&j.nodeType!==3||(B=T+c),j!==_||u!==0&&j.nodeType!==3||(Z=T+u),j.nodeType===3&&(T+=j.nodeValue.length),(Ot=j.firstChild)!==null;)it=j,j=Ot;for(;;){if(j===t)break e;if(it===r&&++rt===c&&(B=T),it===_&&++yt===u&&(Z=T),(Ot=j.nextSibling)!==null)break;j=it,it=j.parentNode}j=Ot}r=B===-1||Z===-1?null:{start:B,end:Z}}else r=null}r=r||{start:0,end:0}}else r=null;for(fd={focusedElem:t,selectionRange:r},Yr=!1,a=(a&335544064)===a,Sn=n,n=a?9270:1024;Sn!==null;){if(t=Sn,a&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)a&&Ph(r[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&a0(t),Bu(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&Ph(r),Bu(a);continue}else if(r!==null&&r.memoizedState!==null){a&&a0(t),Bu(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,Sn=r):(a&&o0(t),Bu(a))}}di=null}function Bu(t){for(;Sn!==null;){var n=Sn,a=t,r=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&r!==null){a=void 0,u=r.memoizedProps,r=r.memoizedState;var c=n.stateNode;try{var _=Gs(n.type,u);a=c.getSnapshotBeforeUpdate(_,r),c.__reactInternalSnapshotBeforeUpdate=a}catch(T){Ge(n,n.return,T)}}break;case 3:if((u&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)vd(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":vd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=pa(r.memoizedProps,r.stateNode),u=n.memoizedProps,u=ma(u.default,u.update),u!=="none"&&Rr(r,a,u,r.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Sn=r;break}Sn=n.return}}function f0(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:sa(t,a),r&4&&al(5,a);break;case 1:if(sa(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(_){Ge(a,a.return,_)}else{var u=Gs(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){Ge(a,a.return,_)}}r&64&&$_(a),r&512&&ta(a,a.return);break;case 3:if(sa(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Vg(t,n)}catch(_){Ge(a,a.return,_)}}break;case 27:n===null&&r&4&&i0(a);case 26:case 5:sa(t,a),n===null&&r&4&&wh(a),r&512&&ta(a,a.return);break;case 12:sa(t,a);break;case 31:sa(t,a),r&4&&m0(t,a);break;case 13:sa(t,a),r&4&&g0(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=HM.bind(null,a),SE(t,a))));break;case 22:if(r=a.memoizedState!==null||xn,!r){var c=n!==null&&n.memoizedState!==null||Ie;n=xn,u=Ie,xn=r,(Ie=c)&&!u?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Fi(t,a,r)):sa(t,a),xn=n,Ie=u}break;case 30:sa(t,a),r&512&&ta(a,a.return);break;case 7:r&512&&ta(a,a.return);default:sa(t,a)}}function Hh(t,n){for(t=t.child;t!==null;)h0(t,n),t=t.sibling}function h0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var u=t.stateNode,c=t.memoizedProps.style,_=c!=null&&c.hasOwnProperty("display")?c.display:null;u.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(B){Ge(t,t.return,B)}Gh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Pe=!0}catch(B){Ge(t,t.return,B)}break;case 18:try{var T=t.stateNode;n?av(T,!0):av(t.stateNode,!1)}catch(B){Ge(t,t.return,B)}break;case 22:case 23:t.memoizedState===null&&Hh(t,n);break;default:Hh(t,n)}}function Gh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:h0(a,r);break t;case 22:a.memoizedState===null&&Gh(a,r);break t;default:Gh(a,r)}}t=t.sibling}}function d0(t){var n=t.alternate;n!==null&&(t.alternate=null,d0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ae(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var tn=null,ti=!1;function Ii(t,n,a){for(a=a.child;a!==null;)p0(t,n,a),a=a.sibling}function p0(t,n,a){if(De&&typeof De.onCommitFiberUnmount=="function")try{De.onCommitFiberUnmount(de,a)}catch{}switch(a.tag){case 26:Ie||An(a,n),Ii(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ie&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ie||An(a,n),sl(a);var r=tn,u=ti;rs(a.type)&&(tn=a.stateNode,ti=!1),Ii(t,n,a),vv(a.stateNode,a.type,a.memoizedProps),tn=r,ti=u;break;case 5:Ie||An(a,n),sl(a);case 6:if(a.tag===6&&sl(a),r=tn,u=ti,tn=null,Ii(t,n,a),tn=r,ti=u,tn!==null)if(ti)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(a.stateNode),Pe=!0}catch(c){Ge(a,n,c)}else try{tn.removeChild(a.stateNode),Pe=!0}catch(c){Ge(a,n,c)}break;case 18:tn!==null&&(ti?(t=tn,iv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),qr(t)):iv(tn,a.stateNode));break;case 4:r=tn,u=ti,tn=a.stateNode.containerInfo,ti=!0,Ii(t,n,a),tn=r,ti=u;break;case 0:case 11:case 14:case 15:$a(2,a,n),Ie||$a(4,a,n),Ii(t,n,a);break;case 1:Ie||(An(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&t0(a,n,r)),Ii(t,n,a);break;case 21:Ii(t,n,a);break;case 22:Ie=(r=Ie)||a.memoizedState!==null,Ii(t,n,a),Ie=r;break;case 30:An(a,n),Ii(t,n,a);break;case 7:Ie||An(a,n),Ii(t,n,a);break;default:Ii(t,n,a)}}function m0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{qr(t)}catch(a){Ge(n,n.return,a)}}}function g0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{qr(t)}catch(a){Ge(n,n.return,a)}}function wM(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new c0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new c0),n;default:throw Error(s(435,t.tag))}}function Fu(t,n){var a=wM(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=GM.bind(null,t,r);r.then(u,u)}})}function Vn(t,n,a){var r=n.deletions;if(r!==null)for(var u=0;u<r.length;u++){var c=r[u],_=t,T=n,B=T;t:for(;B!==null;){switch(B.tag){case 27:if(rs(B.type)){tn=B.stateNode,ti=!1;break t}break;case 5:tn=B.stateNode,ti=!1;break t;case 3:case 4:tn=B.stateNode.containerInfo,ti=!0;break t}B=B.return}if(tn===null)throw Error(s(160));p0(_,T,c),tn=null,ti=!1,_=c.alternate,_!==null&&(_.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)_0(n,t,a),n=n.sibling}var Bi=null;function _0(t,n,a){var r=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var _=r[c];_.ref.impl=_.nextImpl}Vn(n,t,a),Xn(t),u&4&&($a(3,t,t.return),al(3,t),$a(5,t,t.return));break;case 1:Vn(n,t,a),Xn(t),u&512&&(Ie||r===null||An(r,r.return)),u&64&&xn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=Bi,Vn(n,t,a),Xn(t),u&512&&(Ie||r===null||An(r,r.return)),u&4)if(u=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(xn)t.stateNode=tv(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=c.ownerDocument||c;e:switch(n){case"title":r=u.getElementsByTagName("title")[0],(!r||r[Zt]||r[$t]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=u.createElement(n),u.head.insertBefore(r,u.querySelector("head > title"))),Rn(r,n,a),r[$t]=t,ce(r),n=r;break t;case"link":if(c=Tv("link","href",u).get(n+(a.href||""))){for(_=0;_<c.length;_++)if(r=c[_],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(_,1);break e}}r=u.createElement(n),Rn(r,n,a),u.head.appendChild(r);break;case"meta":if(c=Tv("meta","content",u).get(n+(a.content||""))){for(_=0;_<c.length;_++)if(r=c[_],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(_,1);break e}}r=u.createElement(n),Rn(r,n,a),u.head.appendChild(r);break;default:throw Error(s(468,n))}r[$t]=t,ce(r),n=r}t.stateNode=n}else xn||bd(c,t.type,t.stateNode);else t.stateNode=Ev(c,a,t.memoizedProps);else u!==a?(u===null?(n=r.stateNode,n===null||Ie||n.parentNode.removeChild(n)):u.count--,a===null?xn||bd(c,t.type,t.stateNode):Ev(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Dh(t,t.memoizedProps,r.memoizedProps);break;case 27:Vn(n,t,a),Xn(t),u&512&&(Ie||r===null||An(r,r.return)),r!==null&&u&4&&Dh(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=ia,ia=!1,Vn(n,t,a),ia=c,Xn(t),u&512&&(Ie||r===null||An(r,r.return)),t.flags&32){n=t.stateNode;try{ur(n,""),Pe=!0}catch(rt){Ge(t,t.return,rt)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,Dh(t,n,r!==null?r.memoizedProps:n)),u&1024&&(Bh=!0);break;case 6:if(Vn(n,t,a),Xn(t),u&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Pe=!0}catch(rt){Ge(t,t.return,rt)}}break;case 3:if(Pe=!1,tc=null,c=Bi,Bi=ml(n.containerInfo),Vn(n,t,a),Bi=c,Xn(t),u&4&&r!==null&&r.memoizedState.isDehydrated)try{qr(n.containerInfo)}catch(rt){Ge(t,t.return,rt)}Bh&&(Bh=!1,v0(t)),Pe=!1;break;case 4:u=ia,ia=xn,r=Bm(),c=Bi,Bi=ml(t.stateNode.containerInfo),Vn(n,t,a),Xn(t),Bi=c,Pe&&rl&&(Iu=!0),Pe=r,ia=u;break;case 12:Vn(n,t,a),Xn(t);break;case 31:Vn(n,t,a),Xn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Fu(t,n)));break;case 13:Vn(n,t,a),Xn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Vu=V()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Fu(t,n)));break;case 22:c=t.memoizedState!==null,_=r!==null&&r.memoizedState!==null;var T=xn,B=Ie,Z=ia;xn=T||c,ia=Z||c,Ie=B||_,Vn(n,t,a),Ie=B,ia=Z,xn=T,Xn(t),u&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||r===null||_||xn||Ie||(n=_||Ie,a=xn,r=Ie,xn=c||xn,Ie=n,ts(t,2),xn=a,Ie=r),!c&&ia||Hh(t,c)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Fu(t,a))));break;case 19:Vn(n,t,a),Xn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Fu(t,n)));break;case 30:u&512&&(Ie||r===null||An(r,r.return)),u=Bm(),c=rl,_=(a&335544064)===a,T=t.memoizedProps,rl=_&&ma(T.default,T.update)!=="none",Vn(n,t,a),Xn(t),_&&r!==null&&Pe&&(t.flags|=4),rl=c,Pe=u;break;case 21:break;case 7:u&512&&(Ie||r===null||An(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Vn(n,t,a),Xn(t)}}function Xn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(n0(r)){a=r;break}r=r.return}r=null;for(var u=t.return;u!==null;){if(Ch(u)){var c=u.stateNode;r===null?r=[c]:r.push(c)}if(Rh(u))break;u=u.return}var _=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var T=a.stateNode,B=Uh(t);Lu(t,B,T,_);break;case 5:var Z=a.stateNode;a.flags&32&&(ur(Z,""),a.flags&=-33);var rt=Uh(t);Lu(t,rt,Z,_);break;case 3:case 4:var yt=a.stateNode.containerInfo,j=Uh(t);Nh(t,j,yt,_);break;default:throw Error(s(161))}}catch(it){Ge(t,t.return,it)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function v0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;v0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Yr=!0,n.reset(),Yr=!1),t=t.sibling}}function Cr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)y0(n,t),n=n.sibling;else u0(n)}function y0(t,n){var a=t.alternate;if(a===null)Lh(t,!1);else switch(t.tag){case 3:if(Fh=aa=!1,s0(),Cr(n,t),!aa&&!Iu){if(t=ea,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var u=t[r+1];rv(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Fh=!0}ea=null;break;case 5:Cr(n,t);break;case 4:r=aa,aa=!1,Cr(n,t),aa&&(Iu=!0),aa=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Lh(t,!1):Cr(n,t));break;case 30:r=aa,u=s0(),aa=!1,Cr(n,t),aa&&(t.flags|=4);var c=t.memoizedProps,_=t.stateNode;n=pa(c,_),_=pa(a.memoizedProps,_);var T=ma(c.default,c.update);T==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,$n=0,n=Ih(t,a,n,_,T,c,!0),$n!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Pr(t,t.memoizedProps.onUpdate),ea=u):u!==null&&(u.push.apply(u,ea),ea=u),aa=(t.flags&32)!==0?!0:r;break;default:Cr(n,t)}}function sa(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)f0(t,n.alternate,n),n=n.sibling}function ts(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:$a(4,a,a.return),ts(a,r);break;case 1:An(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&t0(a,a.return,u),ts(a,r);break;case 27:(r&2)!==0&&vv(a.stateNode,a.type,a.memoizedProps);case 5:An(a,a.return),a.tag!==5&&a.tag!==27||sl(a),ts(a,r);break;case 6:sl(a);break;case 26:An(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Ie||u.parentNode.removeChild(u),ts(a,r);break;case 22:a.memoizedState===null&&ts(a,r);break;case 30:An(a,a.return),ts(a,r);break;case 7:An(a,a.return);default:ts(a,r)}t=t.sibling}}function Fi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,u=t,c=n,_=c.flags,T=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Fi(u,c,a),al(4,c);break;case 1:if(Fi(u,c,a),r=c,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(rt){Ge(r,r.return,rt)}if(r=c,u=r.updateQueue,u!==null){var B=r.stateNode;try{var Z=u.shared.hiddenCallbacks;if(Z!==null)for(u.shared.hiddenCallbacks=null,u=0;u<Z.length;u++)Gg(Z[u],B)}catch(rt){Ge(r,r.return,rt)}}T&&_&64&&$_(c),ta(c,c.return);break;case 27:(a&2)!==0&&i0(c);case 5:c.tag!==5&&c.tag!==27||e0(c),Fi(u,c,a),T&&r===null&&_&4&&wh(c),ta(c,c.return);break;case 6:e0(c);break;case 26:B=c.stateNode,c.memoizedState!==null||B===null||xn||bd(ml(B.ownerDocument),c.type,B),Fi(u,c,a),T&&r===null&&_&4&&wh(c),ta(c,c.return);break;case 12:Fi(u,c,a);break;case 31:Fi(u,c,a),T&&_&4&&m0(u,c);break;case 13:Fi(u,c,a),T&&_&4&&g0(u,c);break;case 22:c.memoizedState===null&&Fi(u,c,a),ta(c,c.return);break;case 30:Fi(u,c,a),ta(c,c.return);break;case 7:ta(c,c.return);default:Fi(u,c,a)}n=n.sibling}}function Vh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Yo(a))}function Xh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Yo(t))}function Ui(t,n,a,r){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)x0(t,n,a,r),n=n.sibling;else u&&l0(n)}function x0(t,n,a,r){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&zu(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:Ui(t,n,a,r),c&2048&&al(9,n);break;case 1:Ui(t,n,a,r);break;case 3:Ui(t,n,a,r),u&&Fh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Yo(c)));break;case 12:if(c&2048){Ui(t,n,a,r),c=n.stateNode;try{var _=n.memoizedProps,T=_.id,B=_.onPostCommit;typeof B=="function"&&B(T,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(Z){Ge(n,n.return,Z)}}else Ui(t,n,a,r);break;case 31:Ui(t,n,a,r);break;case 13:Ui(t,n,a,r);break;case 23:break;case 22:_=n.stateNode,T=n.alternate,n.memoizedState!==null?(u&&T!==null&&T.memoizedState===null&&zu(T),_._visibility&2?Ui(t,n,a,r):ol(t,n)):(u&&T!==null&&T.memoizedState!==null&&zu(n),_._visibility&2?Ui(t,n,a,r):(_._visibility|=2,wr(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),c&2048&&Vh(T,n);break;case 24:Ui(t,n,a,r),c&2048&&Xh(n.alternate,n);break;case 30:u&&(c=n.alternate,c!==null&&(na(c.child,!0),na(n.child,!0))),Ui(t,n,a,r);break;default:Ui(t,n,a,r)}}function wr(t,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,_=n,T=a,B=r,Z=_.flags;switch(_.tag){case 0:case 11:case 15:wr(c,_,T,B,u),al(8,_);break;case 23:break;case 22:var rt=_.stateNode;_.memoizedState!==null?rt._visibility&2?wr(c,_,T,B,u):ol(c,_):(rt._visibility|=2,wr(c,_,T,B,u)),u&&Z&2048&&Vh(_.alternate,_);break;case 24:wr(c,_,T,B,u),u&&Z&2048&&Xh(_.alternate,_);break;default:wr(c,_,T,B,u)}n=n.sibling}}function ol(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,u=r.flags;switch(r.tag){case 22:ol(a,r),u&2048&&Vh(r.alternate,r);break;case 24:ol(a,r),u&2048&&Xh(r.alternate,r);break;default:ol(a,r)}n=n.sibling}}var Vs=8192;function Xs(t,n,a){if(t.subtreeFlags&Vs)for(t=t.child;t!==null;)S0(t,n,a),t=t.sibling}function S0(t,n,a){switch(t.tag){case 26:Xs(t,n,a),t.flags&Vs&&(t.memoizedState!==null?PE(a,Bi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Cv(a,t)));break;case 5:Xs(t,n,a),t.flags&Vs&&(t=t.stateNode,(n&335544128)===n&&Cv(a,t));break;case 3:case 4:var r=Bi;Bi=ml(t.stateNode.containerInfo),Xs(t,n,a),Bi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Vs,Vs=16777216,Xs(t,n,a),Vs=r):Xs(t,n,a));break;case 30:if((t.flags&Vs)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var u=t.stateNode;u.paired=null,di===null&&(di=new Map),di.set(r,u)}Xs(t,n,a);break;default:Xs(t,n,a)}}function M0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function ll(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Sn=r,T0(r,t)}M0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)E0(t),t=t.sibling}function E0(t){switch(t.tag){case 0:case 11:case 15:ll(t),t.flags&2048&&$a(9,t,t.return);break;case 3:ll(t);break;case 12:ll(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Hu(t)):ll(t);break;default:ll(t)}}function Hu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Sn=r,T0(r,t)}M0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:$a(8,n,n.return),Hu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Hu(n));break;default:Hu(n)}t=t.sibling}}function T0(t,n){for(;Sn!==null;){var a=Sn;switch(a.tag){case 0:case 11:case 15:$a(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Yo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Sn=r;else t:for(a=t;Sn!==null;){r=Sn;var u=r.sibling,c=r.return;if(d0(r),r===a){Sn=null;break t}if(u!==null){u.return=c,Sn=u;break t}Sn=c}}}var DM={getCacheForType:function(t){var n=En(ln),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return En(ln).controller.signal}},UM=typeof WeakMap=="function"?WeakMap:Map,ze=0,Ke=null,Me=null,Te=0,He=0,pi=null,es=!1,Dr=!1,kh=!1,Ta=0,sn=0,ns=0,ks=0,Gu=0,mi=0,Ur=0,ul=null,ei=null,Yh=!1,Vu=0,b0=0,Xu=1/0,ku=null,is=null,en=0,Hi=null,Ys=null,ra=0,qh=0,jh=null,A0=null,Nr=null,Lr=null,Or=null,cl=0,Yu=null;function gi(){return(ze&2)!==0&&Te!==0?Te&-Te:Ut.T!==null?id():Kt()}function R0(){if(mi===0)if((Te&536870912)===0||Se){var t=fa;fa<<=1,(fa&3932160)===0&&(fa=262144),mi=t}else mi=536870912;return t=Tn.current,t!==null&&(t.flags|=32),mi}function Pr(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=ov(pa(t.memoizedProps,a))),Lr===null&&(Lr=[]),Lr.push(n.bind(null,r))}}function ni(t,n,a){(t===Ke&&(He===2||He===9)||t.cancelPendingCommit!==null)&&(zr(t,0),as(t,Te,mi,!1)),w(t,a),((ze&2)===0||t!==Ke)&&(t===Ke&&((ze&2)===0&&(ks|=a),sn===4&&as(t,Te,mi,!1)),oa(t))}function C0(t,n,a){if((ze&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||wn(t,n),u=r?OM(t,n):Zh(t,n,!0),c=r;do{if(u===0){Dr&&!r&&as(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!NM(a)){u=Zh(t,n,!1),c=!1;continue}if(u===2){if(c=n,t.errorRecoveryDisabledLanes&c)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var T=t;u=ul;var B=T.current.memoizedState.isDehydrated;if(B&&(zr(T,_).flags|=256),_=Zh(T,_,!1),_!==2&&_!==6){if(kh&&!B){T.errorRecoveryDisabledLanes|=c,ks|=c,u=4;break t}c=ei,ei=u,c!==null&&(ei===null?ei=c:ei.push.apply(ei,c))}u=_}if(c=!1,u!==2)continue}}if(u===1){zr(t,0),as(t,n,0,!0);break}t:{switch(r=t,c=u,c){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:as(r,n,mi,!es);break t;case 2:ei=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Vu+300-V(),10<u)){if(as(r,n,mi,!es),ke(r,0,!0)!==0)break t;ra=n,r.timeoutHandle=pd(w0.bind(null,r,a,ei,ku,Yh,n,mi,ks,Ur,es,c,"Throttled",-0,0),u);break t}w0(r,a,ei,ku,Yh,n,mi,ks,Ur,es,c,null,-0,0)}}break}while(!0);oa(t)}function w0(t,n,a,r,u,c,_,T,B,Z,rt,yt,j,it){t.timeoutHandle=-1;var Ot=n.subtreeFlags,Wt=(c&335544064)===c;if(yt=null,(Wt||Ot&8192||(Ot&16785408)===16785408)&&(yt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Qi},di=null,S0(n,c,yt),Wt&&(Ot=yt,Wt=t.containerInfo,Wt=(Wt.nodeType===9?Wt:Wt.ownerDocument).__reactViewTransition,Wt!=null&&(Ot.count++,Ot.waitingForViewTransition=!0,Ot=vl.bind(Ot),Wt.finished.then(Ot,Ot))),Ot=(c&62914560)===c?Vu-V():(c&4194048)===c?b0-V():0,Ot=zE(yt,Ot),Ot!==null)){ra=c,t.cancelPendingCommit=Ot(I0.bind(null,t,n,c,a,r,u,_,T,B,Z,rt,yt,null,j,it)),as(t,c,_,!Z);return}I0(t,n,c,a,r,u,_,T,B,Z,rt,yt)}function NM(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],c=u.getSnapshot;u=u.value;try{if(!fi(c(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function as(t,n,a,r){n=Kn(t,n),n&=~Gu,n&=~ks,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var u=n;0<u;){var c=31-Be(u),_=1<<c;r[c]=-1,u&=~_}a!==0&&ct(t,a,n)}function qu(){return(ze&6)===0?(fl(0),!1):!0}function Wh(){if(Me!==null){if(He===0)var t=Me.return;else t=Me,va=Ns=null,nh(t),Mr=null,Wo=0,t=Me;for(;t!==null;)J_(t.alternate,t),t=t.return;Me=null}}function zr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,nE(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ra=0,Wh(),Ke=t,Me=a=ga(t.current,null),Te=n,He=0,pi=null,es=!1,Dr=wn(t,n),kh=!1,Ur=mi=Gu=ks=ns=sn=0,ei=ul=null,Yh=!1,Ta=Kn(t,n),tu(),a}function D0(t,n){pe=null,Ut.H=bu,n===Sr||n===fu?(n=Ig(),He=3):n===Xf?(n=Ig(),He=4):He=n===_h?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,pi=n,Me===null&&(sn=1,Au(t,Ri(n,t.current)))}function U0(){var t=Tn.current;return t===null?!0:(Te&4194048)===Te?Nn===null:(Te&62914560)===Te||(Te&536870912)!==0?t===Nn:!1}function N0(){var t=Ut.H;return Ut.H=bu,t===null?bu:t}function L0(){var t=Ut.A;return Ut.A=DM,t}function ju(){sn=4,es||(Te&4194048)!==Te&&Tn.current!==null||(Dr=!0),(ns&134217727)===0&&(ks&134217727)===0||Ke===null||as(Ke,Te,mi,!1)}function Zh(t,n,a){var r=ze;ze|=2;var u=N0(),c=L0();(Ke!==t||Te!==n)&&(ku=null,zr(t,n)),n=!1;var _=sn;t:do try{if(He!==0&&Me!==null){var T=Me,B=pi;switch(He){case 8:Wh(),_=6;break t;case 3:case 2:case 9:case 6:Tn.current===null&&(n=!0);var Z=He;if(He=0,pi=null,Ir(t,T,B,Z),a&&Dr){_=0;break t}break;default:Z=He,He=0,pi=null,Ir(t,T,B,Z)}}LM(),_=sn;break}catch(rt){D0(t,rt)}while(!0);return n&&t.shellSuspendCounter++,va=Ns=null,ze=r,Ut.H=u,Ut.A=c,Me===null&&(Ke=null,Te=0,tu()),_}function LM(){for(;Me!==null;)O0(Me)}function OM(t,n){var a=ze;ze|=2;var r=N0(),u=L0();Ke!==t||Te!==n?(ku=null,Xu=V()+500,zr(t,n)):Dr=wn(t,n);t:do try{if(He!==0&&Me!==null){n=Me;var c=pi;e:switch(He){case 1:He=0,pi=null,Ir(t,n,c,1);break;case 2:case 9:if(Pg(c)){He=0,pi=null,P0(n);break}n=function(){He!==2&&He!==9||Ke!==t||(He=7),oa(t)},c.then(n,n);break t;case 3:He=7;break t;case 4:He=5;break t;case 7:Pg(c)?(He=0,pi=null,P0(n)):(He=0,pi=null,Ir(t,n,c,7));break;case 5:var _=null;switch(Me.tag){case 26:_=Me.memoizedState;case 5:case 27:var T=Me;if(_?Av(_):T.stateNode.complete){He=0,pi=null;var B=T.sibling;if(B!==null)Me=B;else{var Z=T.return;Z!==null?(Me=Z,Wu(Z)):Me=null}break e}}He=0,pi=null,Ir(t,n,c,5);break;case 6:He=0,pi=null,Ir(t,n,c,6);break;case 8:Wh(),sn=6;break t;default:throw Error(s(462))}}PM();break}catch(rt){D0(t,rt)}while(!0);return va=Ns=null,Ut.H=r,Ut.A=u,ze=a,Me!==null?0:(Ke=null,Te=0,tu(),sn)}function PM(){for(;Me!==null&&!kt();)O0(Me)}function O0(t){var n=K_(t.alternate,t,Ta);t.memoizedProps=t.pendingProps,n===null?Wu(t):Me=n}function P0(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=X_(a,n,n.pendingProps,n.type,void 0,Te);break;case 11:n=X_(a,n,n.pendingProps,n.type.render,n.ref,Te);break;case 5:nh(n);var r=n;r===yn&&(Se?(ru(r),r.tag===5&&r.stateNode!=null&&(Qe=r.stateNode)):(ru(r),Se=!0));default:J_(a,n),n=Me=Tg(n,Ta),n=K_(a,n,Ta)}t.memoizedProps=t.pendingProps,n===null?Wu(t):Me=n}function Ir(t,n,a,r){va=Ns=null,nh(n),Mr=null,Wo=0;var u=n.return;try{if(MM(t,u,n,a,Te)){sn=1,Au(t,Ri(a,t.current)),Me=null;return}}catch(c){if(u!==null)throw Me=u,c;sn=1,Au(t,Ri(a,t.current)),Me=null;return}n.flags&32768?(Se||r===1?t=!0:Dr||(Te&536870912)!==0?t=!1:(es=t=!0,(r===2||r===9||r===3||r===6)&&(r=Tn.current,r!==null&&r.tag===13&&(r.flags|=16384))),z0(n,t)):Wu(n)}function Wu(t){var n=t;do{if((n.flags&32768)!==0){z0(n,es);return}t=n.return;var a=AM(n.alternate,n,Ta);if(a!==null){Me=a;return}if(n=n.sibling,n!==null){Me=n;return}Me=n=t}while(n!==null);sn===0&&(sn=5)}function z0(t,n){do{var a=RM(t.alternate,t);if(a!==null){a.flags&=32767,Me=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Me=t;return}Me=t=a}while(t!==null);sn=6,Me=null}function I0(t,n,a,r,u,c,_,T,B,Z,rt,yt){t.cancelPendingCommit=null;do Zu();while(en!==0);if((ze&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===Ke&&(Me=Ke=null,Te=0),Ys=n,Hi=t,ra=a,jh=u,A0=r,zM(t,n,a,_,T,B,yt)}}function zM(t,n,a,r,u,c,_){var T=n.lanes|n.childLanes;if(qh=T,T|=Df,Q(t,a,T,r,u,c),Lr=null,(a&335544064)===a?(Or=cM(t),r=10262):(Or=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,VM(Ct,function(){return $h(),null})):(t.callbackNode=null,t.callbackPriority=0),Ou=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Ut.T,Ut.T=null,u=Lt.p,Lt.p=2,c=ze,ze|=4;try{CM(t,n,a)}finally{ze=c,Lt.p=u,Ut.T=r}}en=1,Ou?Nr=lE(_,t.containerInfo,Or,Kh,Qh,BM,Jh,$h,IM):(Kh(),Qh(),Jh())}function IM(t){if(en!==0){var n=Hi.onRecoverableError;n(t,{componentStack:null})}}function BM(){en===3&&(en=0,y0(Ys,Hi),en=4)}function Kh(){if(en===1){en=0;var t=Hi,n=Ys,a=ra,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Ut.T,Ut.T=null;var u=Lt.p;Lt.p=2;var c=ze;ze|=4;try{rl=Iu=!1,_0(n,t,a),a=fd;var _=pg(t.containerInfo),T=a.focusedElem,B=a.selectionRange;if(_!==T&&T&&T.ownerDocument&&dg(T.ownerDocument.documentElement,T)){if(B!==null&&bf(T)){var Z=B.start,rt=B.end;if(rt===void 0&&(rt=Z),"selectionStart"in T)T.selectionStart=Z,T.selectionEnd=Math.min(rt,T.value.length);else{var yt=T.ownerDocument||document,j=yt&&yt.defaultView||window;if(j.getSelection){var it=j.getSelection(),Ot=T.textContent.length,Wt=Math.min(B.start,Ot),me=B.end===void 0?Wt:Math.min(B.end,Ot);!it.extend&&Wt>me&&(_=me,me=Wt,Wt=_);var W=hg(T,Wt),X=hg(T,me);if(W&&X&&(it.rangeCount!==1||it.anchorNode!==W.node||it.anchorOffset!==W.offset||it.focusNode!==X.node||it.focusOffset!==X.offset)){var $=yt.createRange();$.setStart(W.node,W.offset),it.removeAllRanges(),Wt>me?(it.addRange($),it.extend(X.node,X.offset)):($.setEnd(X.node,X.offset),it.addRange($))}}}}for(yt=[],it=T;it=it.parentNode;)it.nodeType===1&&yt.push({element:it,left:it.scrollLeft,top:it.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<yt.length;T++){var vt=yt[T];vt.element.scrollLeft=vt.left,vt.element.scrollTop=vt.top}}Yr=!!cd,fd=cd=null}finally{ze=c,Lt.p=u,Ut.T=r}}t.current=n,en=2}}function Qh(){if(en===2){en=0;var t=Hi,n=Ys,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Ut.T,Ut.T=null;var r=Lt.p;Lt.p=2;var u=ze;ze|=4;try{f0(t,n.alternate,n)}finally{ze=u,Lt.p=r,Ut.T=a}}en=3}}function Jh(){if(en===4||en===3){en=0;var t=Nr;Nr=null,fe();var n=Hi,a=Ys,r=ra,u=A0,c=(r&335544064)===r?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?en=5:(en=0,Ys=Hi=null,B0(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(is=null),Gt(r),a=a.stateNode,De&&typeof De.onCommitFiberRoot=="function")try{De.onCommitFiberRoot(de,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=Ut.T,c=Lt.p,Lt.p=2,Ut.T=null;try{for(var _=n.onRecoverableError,T=0;T<u.length;T++){var B=u[T];_(B.value,{componentStack:B.stack})}}finally{Ut.T=a,Lt.p=c}}if(u=Lr,_=Or,Or=null,u!==null&&(Lr=null,_===null&&(_=[]),t!==null))for(B=0;B<u.length;B++)a=(0,u[B])(_),a!==void 0&&t.finished.finally(a);(ra&3)!==0&&Zu(),oa(n),c=n.pendingLanes,(r&261930)!==0&&(c&42)!==0?n===Yu?cl++:(cl=0,Yu=n):(cl=0,Yu=null),fl(0)}}function B0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Yo(n)))}function Zu(){return Nr!==null&&(Nr.skipTransition(),Nr=null),Kh(),Qh(),Jh(),$h()}function $h(){if(en!==5)return!1;var t=Hi,n=qh;qh=0;var a=Gt(ra),r=Ut.T,u=Lt.p;try{Lt.p=32>a?32:a,Ut.T=null,a=jh,jh=null;var c=Hi,_=ra;if(en=0,Ys=Hi=null,ra=0,(ze&6)!==0)throw Error(s(331));var T=ze;if(ze|=4,E0(c.current),x0(c,c.current,_,a),ze=T,fl(0,!1),De&&typeof De.onPostCommitFiberRoot=="function")try{De.onPostCommitFiberRoot(de,c)}catch{}return!0}finally{Lt.p=u,Ut.T=r,B0(t,n)}}function F0(t,n,a){n=Ri(a,n),n=gh(t.stateNode,n,2),t=Za(t,n,2),t!==null&&(w(t,2),oa(t))}function Ge(t,n,a){if(t.tag===3)F0(t,t,a);else for(;n!==null;){if(n.tag===3){F0(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(is===null||!is.has(r))){t=Ri(a,t),a=P_(2),r=Za(n,a,2),r!==null&&(z_(a,r,n,t),w(r,2),oa(r));break}}n=n.return}}function td(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new UM;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(kh=!0,u.add(a),t=FM.bind(null,t,n,a),n.then(t,t))}function FM(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ke===t&&(Te&a)===a&&((sn===4||sn===3&&(Te&62914560)===Te&&300>V()-Vu)&&(ze&2)===0?zr(t,0):Gu|=a,Ur===Te&&(Ur=0)),oa(t)}function H0(t,n){n===0&&(n=As()),t=ws(t,n),t!==null&&(w(t,n),oa(t))}function HM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),H0(t,a)}function GM(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),H0(t,a)}function VM(t,n){return St(t,n)}var Br=null,Fr=null,ed=!1,Ku=!1,nd=!1,ss=0;function oa(t){t!==Fr&&t.next===null&&(Fr===null?Br=Fr=t:Fr=Fr.next=t),Ku=!0,ed||(ed=!0,kM())}function fl(t,n){if(!nd&&Ku){nd=!0;do for(var a=!1,r=Br;r!==null;){if(t!==0){var u=r.pendingLanes;if(u===0)var c=0;else{var _=r.suspendedLanes,T=r.pingedLanes;c=(1<<31-Be(42|t)+1)-1,c&=u&~(_&~T),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,k0(r,c))}else c=Te,c=ke(r,r===Ke?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||wn(r,c)||(a=!0,k0(r,c));r=r.next}while(a);nd=!1}}function XM(){G0()}function G0(){Ku=ed=!1;var t=0;ss!==0&&eE()&&(t=ss);for(var n=V(),a=null,r=Br;r!==null;){var u=r.next,c=V0(r,n);c===0?(r.next=null,a===null?Br=u:a.next=u,u===null&&(Fr=a)):(a=r,(t!==0||(c&3)!==0)&&(Ku=!0)),r=u}en!==0&&en!==5||fl(t),ss!==0&&(ss=0)}function V0(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,u=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var _=31-Be(c),T=1<<_,B=u[_];B===-1?((T&a)===0||(T&r)!==0)&&(u[_]=No(T,n)):B<=n&&(t.expiredLanes|=T),c&=~T}if(n=Ke,a=Te,a=ke(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(He===2||He===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&qt(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||wn(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&qt(r),Gt(a)){case 2:case 8:a=gt;break;case 32:a=Ct;break;case 268435456:a=te;break;default:a=Ct}return r=X0.bind(null,t),a=St(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&qt(r),t.callbackPriority=2,t.callbackNode=null,2}function X0(t,n){if(en!==0&&en!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Zu()&&t.callbackNode!==a)return null;var r=Te;return r=ke(t,t===Ke?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(C0(t,r,n),V0(t,V()),t.callbackNode!=null&&t.callbackNode===a?X0.bind(null,t):null)}function k0(t,n){if(Zu())return null;C0(t,n,!0)}function kM(){iE(function(){(ze&6)!==0?St(ft,XM):G0()})}function id(){if(ss===0){var t=Ps;t===0&&(t=Ki,Ki<<=1,(Ki&261888)===0&&(Ki=256)),ss=t}return ss}function Y0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:ql(t)}function YM(t,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var c=Y0((u[Vt]||null).action),_=r.submitter;_&&(n=(n=_[Vt]||null)?Y0(n.formAction):_.getAttribute("formAction"),n!==null&&(c=n,_=null));var T=new Kl("action","action",null,r,u);t.push({event:T,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ss!==0){var B=new FormData(u,_);fh(a,{pending:!0,data:B,method:u.method,action:c},null,B)}}else typeof c=="function"&&(T.preventDefault(),B=new FormData(u,_),fh(a,{pending:!0,data:B,method:u.method,action:c},c,B))},currentTarget:u}]})}}for(var ad=0;ad<wf.length;ad++){var sd=wf[ad],qM=sd.toLowerCase(),jM=sd[0].toUpperCase()+sd.slice(1);zi(qM,"on"+jM)}zi(_g,"onAnimationEnd"),zi(vg,"onAnimationIteration"),zi(yg,"onAnimationStart"),zi("dblclick","onDoubleClick"),zi("focusin","onFocus"),zi("focusout","onBlur"),zi(nM,"onTransitionRun"),zi(iM,"onTransitionStart"),zi(aM,"onTransitionCancel"),zi(xg,"onTransitionEnd"),Fn("onMouseEnter",["mouseout","mouseover"]),Fn("onMouseLeave",["mouseout","mouseover"]),Fn("onPointerEnter",["pointerout","pointerover"]),Fn("onPointerLeave",["pointerout","pointerover"]),Un("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Un("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Un("onBeforeInput",["compositionend","keypress","textInput","paste"]),Un("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Un("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Un("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var hl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),WM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(hl));function q0(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],u=r.event;r=r.listeners;t:{var c=void 0;if(n)for(var _=r.length-1;0<=_;_--){var T=r[_],B=T.instance,Z=T.currentTarget;if(T=T.listener,B!==c&&u.isPropagationStopped())break t;c=T,u.currentTarget=Z;try{c(u)}catch(rt){$l(rt)}u.currentTarget=null,c=B}else for(_=0;_<r.length;_++){if(T=r[_],B=T.instance,Z=T.currentTarget,T=T.listener,B!==c&&u.isPropagationStopped())break t;c=T,u.currentTarget=Z;try{c(u)}catch(rt){$l(rt)}u.currentTarget=null,c=B}}}}function Ee(t,n){var a=n[Fe];a===void 0&&(a=n[Fe]=new Set);var r=t+"__bubble";a.has(r)||(j0(n,t,2,!1),a.add(r))}function rd(t,n,a){var r=0;n&&(r|=4),j0(a,t,r,n)}var Qu="_reactListening"+Math.random().toString(36).slice(2);function od(t){if(!t[Qu]){t[Qu]=!0,Fa.forEach(function(a){a!=="selectionchange"&&(WM.has(a)||rd(a,!1,t),rd(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Qu]||(n[Qu]=!0,rd("selectionchange",!1,n))}}function j0(t,n,a,r){switch(zv(n)){case 2:var u=HE;break;case 8:u=GE;break;default:u=Rd}a=u.bind(null,n,a,t),u=void 0,!mf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function ld(t,n,a,r,u){var c=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var _=r.tag;if(_===3||_===4){var T=r.stateNode.containerInfo;if(T===u)break;if(_===4)for(_=r.return;_!==null;){var B=_.tag;if((B===3||B===4)&&_.stateNode.containerInfo===u)return;_=_.return}for(;T!==null;){if(_=dn(T),_===null)return;if(B=_.tag,B===5||B===6||B===26||B===27){r=c=_;continue t}T=T.parentNode}}r=r.return}jm(function(){var Z=c,rt=df(a),yt=[];t:{var j=Sg.get(t);if(j!==void 0){var it=Kl,Ot=t;switch(t){case"keypress":if(Wl(a)===0)break t;case"keydown":case"keyup":it=NS;break;case"focusin":Ot="focus",it=yf;break;case"focusout":Ot="blur",it=yf;break;case"beforeblur":case"afterblur":it=yf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":it=Km;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":it=xS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":it=IS;break;case _g:case vg:case yg:it=ES;break;case xg:it=FS;break;case"scroll":case"scrollend":it=vS;break;case"wheel":it=GS;break;case"copy":case"cut":case"paste":it=bS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":it=Jm;break;case"submit":it=PS;break;case"toggle":case"beforetoggle":it=XS}var Wt=(n&4)!==0,me=!Wt&&(t==="scroll"||t==="scrollend"),W=Wt?j!==null?j+"Capture":null:j;Wt=[];for(var X=Z,$;X!==null;){var vt=X;if($=vt.stateNode,vt=vt.tag,vt!==5&&vt!==26&&vt!==27||$===null||W===null||(vt=Oo(X,W),vt!=null&&Wt.push(dl(X,vt,$))),me)break;X=X.return}0<Wt.length&&(j=new it(j,Ot,null,a,rt),yt.push({event:j,listeners:Wt}))}}if((n&7)===0){t:{if(it=t==="mouseover"||t==="pointerover",j=t==="mouseout"||t==="pointerout",it&&a!==hf&&(Ot=a.relatedTarget||a.fromElement)&&(dn(Ot)||Ot[xe]))break t;(j||it)&&(Ot=rt.window===rt?rt:(it=rt.ownerDocument)?it.defaultView||it.parentWindow:window,j?(it=a.relatedTarget||a.toElement,j=Z,it=it?dn(it):null,it!==null&&(me=f(it),Wt=it.tag,it!==me||Wt!==5&&Wt!==27&&Wt!==6)&&(it=null)):(j=null,it=Z),j!==it&&(Wt=Km,vt="onMouseLeave",W="onMouseEnter",X="mouse",(t==="pointerout"||t==="pointerover")&&(Wt=Jm,vt="onPointerLeave",W="onPointerEnter",X="pointer"),me=j==null?Ot:pn(j),$=it==null?Ot:pn(it),Ot=new Wt(vt,X+"leave",j,a,rt),Ot.target=me,Ot.relatedTarget=$,vt=null,dn(rt)===Z&&(Wt=new Wt(W,X+"enter",it,a,rt),Wt.target=$,Wt.relatedTarget=me,vt=Wt),me=vt,Wt=j&&it?P(j,it,ZM):null,j!==null&&W0(yt,Ot,j,Wt,!1),it!==null&&me!==null&&W0(yt,me,it,Wt,!0)))}t:{if(j=Z?pn(Z):window,it=j.nodeName&&j.nodeName.toLowerCase(),it==="select"||it==="input"&&j.type==="file")var Yt=rg;else if(ag(j))if(og)Yt=$S;else{Yt=QS;var be=KS}else it=j.nodeName,!it||it.toLowerCase()!=="input"||j.type!=="checkbox"&&j.type!=="radio"?Z&&ff(Z.elementType)&&(Yt=rg):Yt=JS;if(Yt&&(Yt=Yt(t,Z))){sg(yt,Yt,a,rt);break t}be&&be(t,j,Z)}switch(be=Z?pn(Z):window,t){case"focusin":(ag(be)||be.contentEditable==="true")&&(dr=be,Af=Z,Vo=null);break;case"focusout":Vo=Af=dr=null;break;case"mousedown":Rf=!0;break;case"contextmenu":case"mouseup":case"dragend":Rf=!1,mg(yt,a,rt);break;case"selectionchange":if(eM)break;case"keydown":case"keyup":mg(yt,a,rt)}var ee;if(Sf)t:{switch(t){case"compositionstart":var oe="onCompositionStart";break t;case"compositionend":oe="onCompositionEnd";break t;case"compositionupdate":oe="onCompositionUpdate";break t}oe=void 0}else hr?ng(t,a)&&(oe="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(oe="onCompositionStart");oe&&($m&&a.locale!=="ko"&&(hr||oe!=="onCompositionStart"?oe==="onCompositionEnd"&&hr&&(ee=Wm()):(Ha=rt,gf="value"in Ha?Ha.value:Ha.textContent,hr=!0)),be=Ju(Z,oe),0<be.length&&(oe=new Qm(oe,t,null,a,rt),yt.push({event:oe,listeners:be}),ee?oe.data=ee:(ee=ig(a),ee!==null&&(oe.data=ee)))),(ee=YS?qS(t,a):jS(t,a))&&(oe=Ju(Z,"onBeforeInput"),0<oe.length&&(be=new Qm("onBeforeInput","beforeinput",null,a,rt),yt.push({event:be,listeners:oe}),be.data=ee)),YM(yt,t,Z,a,rt)}q0(yt,n)})}function dl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Ju(t,n){for(var a=n+"Capture",r=[];t!==null;){var u=t,c=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||c===null||(u=Oo(t,a),u!=null&&r.unshift(dl(t,u,c)),u=Oo(t,n),u!=null&&r.push(dl(t,u,c))),t.tag===3)return r;t=t.return}return[]}function ZM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function W0(t,n,a,r,u){for(var c=n._reactName,_=[];a!==null&&a!==r;){var T=a,B=T.alternate,Z=T.stateNode;if(T=T.tag,B!==null&&B===r)break;T!==5&&T!==26&&T!==27||Z===null||(B=Z,u?(Z=Oo(a,c),Z!=null&&_.unshift(dl(a,Z,B))):u||(Z=Oo(a,c),Z!=null&&_.push(dl(a,Z,B)))),a=a.return}_.length!==0&&t.push({event:n,listeners:_})}var KM=/\r\n?/g,QM=/\u0000|\uFFFD/g;function Z0(t){return(typeof t=="string"?t:""+t).replace(KM,`
`).replace(QM,"")}function K0(t,n){return n=Z0(n),Z0(t)===n}function Ve(t,n,a,r,u,c){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||ur(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&ur(t,""+r);else return;break;case"className":Yl(t,"class",r);break;case"tabIndex":Yl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Yl(t,a,r);break;case"style":Ym(t,r,c);return;case"data":if(n!=="object"){Yl(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=ql(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&Ve(t,n,"name",u.name,u,null),Ve(t,n,"formEncType",u.formEncType,u,null),Ve(t,n,"formMethod",u.formMethod,u,null),Ve(t,n,"formTarget",u.formTarget,u,null)):(Ve(t,n,"encType",u.encType,u,null),Ve(t,n,"method",u.method,u,null),Ve(t,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=ql(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Qi);return;case"onScroll":r!=null&&Ee("scroll",t);return;case"onScrollEnd":r!=null&&Ee("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=ql(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Ee("beforetoggle",t),Ee("toggle",t),kl(t,"popover",r);break;case"xlinkActuate":ha(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ha(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ha(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ha(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ha(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ha(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ha(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ha(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ha(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":kl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=gS.get(a)||a,kl(t,a,r);else return}Pe=!0}function ud(t,n,a,r,u,c){switch(a){case"style":Ym(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")ur(t,r);else if(typeof r=="number"||typeof r=="bigint")ur(t,""+r);else return;break;case"onScroll":r!=null&&Ee("scroll",t);return;case"onScrollEnd":r!=null&&Ee("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Qi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Bn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),c=a.slice(2,u?a.length-7:void 0),n=t[Vt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,u),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,r,u);break t}Pe=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):kl(t,a,r)}return}Pe=!0}function Rn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ee("error",t),Ee("load",t);var r=!1,u=!1,c;for(c in a)if(a.hasOwnProperty(c)){var _=a[c];if(_!=null)switch(c){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ve(t,n,c,_,a,null)}}u&&Ve(t,n,"srcSet",a.srcSet,a,null),r&&Ve(t,n,"src",a.src,a,null);return;case"input":Ee("invalid",t);var T=c=_=u=null,B=null,Z=null;for(r in a)if(a.hasOwnProperty(r)){var rt=a[r];if(rt!=null)switch(r){case"name":u=rt;break;case"type":_=rt;break;case"checked":B=rt;break;case"defaultChecked":Z=rt;break;case"value":c=rt;break;case"defaultValue":T=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(s(137,n));break;default:Ve(t,n,r,rt,a,null)}}Gm(t,c,T,B,Z,_,u,!1);return;case"select":Ee("invalid",t),r=_=c=null;for(u in a)if(a.hasOwnProperty(u)&&(T=a[u],T!=null))switch(u){case"value":c=T;break;case"defaultValue":_=T;break;case"multiple":r=T;default:Ve(t,n,u,T,a,null)}n=c,a=_,t.multiple=!!r,n!=null?lr(t,!!r,n,!1):a!=null&&lr(t,!!r,a,!0);return;case"textarea":Ee("invalid",t),c=u=r=null;for(_ in a)if(a.hasOwnProperty(_)&&(T=a[_],T!=null))switch(_){case"value":r=T;break;case"defaultValue":u=T;break;case"children":c=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(s(91));break;default:Ve(t,n,_,T,a,null)}Xm(t,r,u,c);return;case"option":for(B in a)if(a.hasOwnProperty(B)&&(r=a[B],r!=null))switch(B){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Ve(t,n,B,r,a,null)}return;case"dialog":Ee("beforetoggle",t),Ee("toggle",t),Ee("cancel",t),Ee("close",t);break;case"iframe":case"object":Ee("load",t);break;case"video":case"audio":for(r=0;r<hl.length;r++)Ee(hl[r],t);break;case"image":Ee("error",t),Ee("load",t);break;case"details":Ee("toggle",t);break;case"embed":case"source":case"link":Ee("error",t),Ee("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Z in a)if(a.hasOwnProperty(Z)&&(r=a[Z],r!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ve(t,n,Z,r,a,null)}return;default:if(ff(n)){for(rt in a)a.hasOwnProperty(rt)&&(r=a[rt],r!==void 0&&ud(t,n,rt,r,a,void 0));return}}for(T in a)a.hasOwnProperty(T)&&(r=a[T],r!=null&&Ve(t,n,T,r,a,null))}var JM={};function $M(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,c=null,_=null,T=null,B=null,Z=null,rt=null;for(it in a){var yt=a[it];if(a.hasOwnProperty(it)&&yt!=null)switch(it){case"checked":break;case"value":break;case"defaultValue":B=yt;default:r.hasOwnProperty(it)||Ve(t,n,it,null,r,yt)}}for(var j in r){var it=r[j];if(yt=a[j],r.hasOwnProperty(j)&&(it!=null||yt!=null))switch(j){case"type":it!==yt&&(Pe=!0),c=it;break;case"name":it!==yt&&(Pe=!0),u=it;break;case"checked":it!==yt&&(Pe=!0),Z=it;break;case"defaultChecked":it!==yt&&(Pe=!0),rt=it;break;case"value":it!==yt&&(Pe=!0),_=it;break;case"defaultValue":it!==yt&&(Pe=!0),T=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(s(137,n));break;default:it!==yt&&Ve(t,n,j,it,r,yt)}}uf(t,_,T,B,Z,rt,c,u);return;case"select":it=_=T=j=null;for(c in a)if(B=a[c],a.hasOwnProperty(c)&&B!=null)switch(c){case"value":break;case"multiple":it=B;default:r.hasOwnProperty(c)||Ve(t,n,c,null,r,B)}for(u in r)if(c=r[u],B=a[u],r.hasOwnProperty(u)&&(c!=null||B!=null))switch(u){case"value":c!==B&&(Pe=!0),j=c;break;case"defaultValue":c!==B&&(Pe=!0),T=c;break;case"multiple":c!==B&&(Pe=!0),_=c;default:c!==B&&Ve(t,n,u,c,r,B)}n=T,a=_,r=it,j!=null?lr(t,!!a,j,!1):!!r!=!!a&&(n!=null?lr(t,!!a,n,!0):lr(t,!!a,a?[]:"",!1));return;case"textarea":it=j=null;for(T in a)if(u=a[T],a.hasOwnProperty(T)&&u!=null&&!r.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:Ve(t,n,T,null,r,u)}for(_ in r)if(u=r[_],c=a[_],r.hasOwnProperty(_)&&(u!=null||c!=null))switch(_){case"value":u!==c&&(Pe=!0),j=u;break;case"defaultValue":u!==c&&(Pe=!0),it=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==c&&Ve(t,n,_,u,r,c)}Vm(t,j,it);return;case"option":for(var Ot in a)if(j=a[Ot],a.hasOwnProperty(Ot)&&j!=null&&!r.hasOwnProperty(Ot))switch(Ot){case"selected":t.selected=!1;break;default:Ve(t,n,Ot,null,r,j)}for(B in r)if(j=r[B],it=a[B],r.hasOwnProperty(B)&&j!==it&&(j!=null||it!=null))switch(B){case"selected":j!==it&&(Pe=!0),t.selected=j&&typeof j!="function"&&typeof j!="symbol";break;default:Ve(t,n,B,j,r,it)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Wt in a)j=a[Wt],a.hasOwnProperty(Wt)&&j!=null&&!r.hasOwnProperty(Wt)&&Ve(t,n,Wt,null,r,j);for(Z in r)if(j=r[Z],it=a[Z],r.hasOwnProperty(Z)&&j!==it&&(j!=null||it!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":if(j!=null)throw Error(s(137,n));break;default:Ve(t,n,Z,j,r,it)}return;default:if(ff(n)){for(var me in a)j=a[me],a.hasOwnProperty(me)&&j!==void 0&&!r.hasOwnProperty(me)&&ud(t,n,me,void 0,r,j);for(rt in r)j=r[rt],it=a[rt],!r.hasOwnProperty(rt)||j===it||j===void 0&&it===void 0||ud(t,n,rt,j,r,it);return}}for(var W in a)j=a[W],a.hasOwnProperty(W)&&j!=null&&!r.hasOwnProperty(W)&&Ve(t,n,W,null,r,j);for(yt in r)j=r[yt],it=a[yt],!r.hasOwnProperty(yt)||j===it||j==null&&it==null||Ve(t,n,yt,j,r,it)}function Q0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function tE(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],c=u.transferSize,_=u.initiatorType,T=u.duration;if(c&&T&&Q0(_)){for(_=0,T=u.responseEnd,r+=1;r<a.length;r++){var B=a[r],Z=B.startTime;if(Z>T)break;var rt=B.transferSize,yt=B.initiatorType;rt&&Q0(yt)&&(B=B.responseEnd,_+=rt*(B<T?1:(T-Z)/(B-Z)))}if(--r,n+=8*(c+_)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var cd=null,fd=null;function pl(t){return t.nodeType===9?t:t.ownerDocument}function J0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function $0(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function tv(t,n,a,r){return a=pl(a).createElement(t),a[$t]=r,a[Vt]=n,Rn(a,t,n),ce(a),a}function hd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var dd=null;function eE(){var t=window.event;return t&&t.type==="popstate"?t===dd?!1:(dd=t,!0):(dd=null,!1)}var pd=typeof setTimeout=="function"?setTimeout:void 0,nE=typeof clearTimeout=="function"?clearTimeout:void 0,ev=typeof Promise=="function"?Promise:void 0,nv=typeof requestAnimationFrame=="function"?requestAnimationFrame:pd,iE=typeof queueMicrotask=="function"?queueMicrotask:typeof ev<"u"?function(t){return ev.resolve(null).then(t).catch(aE)}:pd;function aE(t){setTimeout(function(){throw t})}function rs(t){return t==="head"}function iv(t,n){var a=n,r=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(u),qr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")Md(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Md(a);for(var c=a.firstChild;c;){var _=c.nextSibling,T=c.nodeName;c[Zt]||T==="SCRIPT"||T==="STYLE"||T==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=_}}else a==="body"&&Md(t.ownerDocument.body);a=u}while(a);qr(n)}function av(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function sv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var u=r=0;u<n.length;u++){var c=n[u];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function rv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function sE(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function md(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return sE(n,a,t)}function rE(t){return t.documentElement.clientHeight}function oE(t){this.addEventListener("load",t),this.addEventListener("error",t)}function lE(t,n,a,r,u,c,_,T,B){var Z=n.nodeType===9?n:n.ownerDocument;try{var rt=Z.startViewTransition({update:function(){var j=Z.defaultView,it=j.navigation&&j.navigation.transition,Ot=Z.fonts.status;r();var Wt=[];if(Ot==="loaded"&&(rE(Z),Z.fonts.status==="loading"&&Wt.push(Z.fonts.ready)),Ot=Wt.length,t!==null)for(var me=t.suspenseyImages,W=0,X=0;X<me.length;X++){var $=me[X];if(!$.complete){var vt=$.getBoundingClientRect();if(0<vt.bottom&&0<vt.right&&vt.top<j.innerHeight&&vt.left<j.innerWidth){if(W+=Rv($),W>ec){Wt.length=Ot;break}$=new Promise(oE.bind($)),Wt.push($)}}}if(0<Wt.length)return j=Promise.race([Promise.all(Wt),new Promise(function(Yt){return setTimeout(Yt,500)})]).then(u,u),(it?Promise.allSettled([it.finished,j]):j).then(c,c);if(u(),it)return it.finished.then(c,c);c()},types:a});Z.__reactViewTransition=rt;var yt=[];return rt.ready.then(function(){for(var j=Z.documentElement.getAnimations({subtree:!0}),it=0;it<j.length;it++){var Ot=j[it],Wt=Ot.effect,me=Wt.pseudoElement;if(me!=null&&me.startsWith("::view-transition")){yt.push(Ot),Ot=Wt.getKeyframes();for(var W=me=void 0,X=!0,$=0;$<Ot.length;$++){var vt=Ot[$],Yt=vt.width;if(me===void 0)me=Yt;else if(me!==Yt){X=!1;break}if(Yt=vt.height,W===void 0)W=Yt;else if(W!==Yt){X=!1;break}delete vt.width,delete vt.height,vt.transform==="none"&&delete vt.transform}X&&me!==void 0&&W!==void 0&&(Wt.setKeyframes(Ot),X=getComputedStyle(Wt.target,Wt.pseudoElement),X.width!==me||X.height!==W)&&(X=Ot[0],X.width=me,X.height=W,X=Ot[Ot.length-1],X.width=me,X.height=W,Wt.setKeyframes(Ot))}}_()},function(j){Z.__reactViewTransition===rt&&(Z.__reactViewTransition=null);try{if(typeof j=="object"&&j!==null)switch(j.name){case"InvalidStateError":(j.message==="View transition was skipped because document visibility state is hidden."||j.message==="Skipping view transition because document visibility state has become hidden."||j.message==="Skipping view transition because viewport size changed."||j.message==="Transition was aborted because of invalid state")&&(j=null)}j!==null&&B(j)}finally{r(),u(),_()}}),rt.finished.finally(function(){for(var j=0;j<yt.length;j++)yt[j].cancel();Z.__reactViewTransition===rt&&(Z.__reactViewTransition=null),T()}),rt}catch{return r(),u(),_(),null}}function qs(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}qs.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:N({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},qs.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],u=0;u<a.length;u++){var c=a[u].effect;c!==null&&c.target===t&&c.pseudoElement===n&&r.push(a[u])}return r},qs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function ov(t){return{name:t,group:new qs("group",t),imagePair:new qs("image-pair",t),old:new qs("old",t),new:new qs("new",t)}}function _i(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}_i.prototype.addEventListener=function(t,n,a){var r=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(uv(c,t,n,a)===-1){var _=this,T=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(T=function(B){_.removeEventListener(t,n,a),typeof n=="function"?n.call(this,B):n.handleEvent(B)}),r!==null&&(u=_.removeEventListener.bind(_,t,n,a),r.addEventListener("abort",u,{once:!0}),u=r.removeEventListener.bind(r,"abort",u)),r=Hr(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:T,cleanup:u}),m(this._fragmentFiber.child,!1,uE,t,T,r)}this._eventListeners=c}};function uE(t,n,a,r){return S(t).addEventListener(n,a,r),!1}_i.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=uv(r,t,n,a),n!==-1)){var u=r[n];a=u.attachedListener;var c=u.cleanup;u=Hr(u.optionsOrUseCapture),m(this._fragmentFiber.child,!1,cE,t,a,u),r.splice(n,1),c!==null&&c()}};function cE(t,n,a,r){return S(t).removeEventListener(n,a,r),!1}function Hr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function lv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function uv(t,n,a,r){if(t.length===0)return-1;r=lv(r);for(var u=0;u<t.length;u++){var c=t[u];if(c.type===n&&c.listener===a&&lv(c.optionsOrUseCapture)===r)return u}return-1}_i.prototype.dispatchEvent=function(t){var n=g(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var c=a[u];r.addEventListener(c.type,c.attachedListener,Hr(c.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(u=0;u<a.length;u++)c=a[u],r.removeEventListener(c.type,c.attachedListener,Hr(c.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},_i.prototype.focus=function(t){m(this._fragmentFiber.child,!0,cv,t,void 0,void 0)};function cv(t,n){return t.tag===6?!1:(t=S(t),ME(t,n))}_i.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,gd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!cv(n[a],t);a--);};function gd(t,n){return n.push(t),!1}_i.prototype.blur=function(){var t=g(this._fragmentFiber);t!==null&&(t=S(t),t=pl(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,fE,t,void 0,void 0))};function fE(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}_i.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,hE,t,void 0,void 0)};function hE(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}_i.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,dE,t,void 0,void 0);for(var a=n=0;a<Gi.length;a++){var r=Gi[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Gi[n++]=r}Gi.length=n}};function dE(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var Gi=[],_d=!1;function pE(t,n,a){Gi.push({fragmentInstance:t,observer:n,instance:a}),_d||(_d=!0,EE(function(){_d=!1;var r=Gi;Gi=[];for(var u=0;u<r.length;u++){var c=r[u];c.observer.unobserve(c.instance)}}))}_i.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,mE,t,void 0,void 0),t};function mE(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}_i.prototype.getRootNode=function(t){var n=g(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},_i.prototype.compareDocumentPosition=function(t){var n=g(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,gd,a,void 0,void 0);var r=S(n);if(a.length===0){if(a=r,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=r=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=S(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),u=S(a[a.length-1]);var c=M(this._fragmentFiber)?n.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=n.compareDocumentPosition(t),T=u.compareDocumentPosition(t),B=_&Node.DOCUMENT_POSITION_CONTAINED_BY||T&Node.DOCUMENT_POSITION_CONTAINED_BY;return T=r&&c&&_&Node.DOCUMENT_POSITION_FOLLOWING&&T&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||c&&u===t||B||T?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!c&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||gE(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function gE(t,n,a,r,u){var c=dn(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=u.ownerDocument,u===c||u===c.documentElement||u===c.body;t:{for(c=n,n=g(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=P(a,c,z),n===null?n=!1:(m(n,!0,O,c,a),c=x,x=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===r)&&(n=P(r,c,z),n===null?n=!1:(m(n,!0,U,c,r),c=x,I=x=null,n=c!==null)),n):!1}function fv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}_i.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];m(this._fragmentFiber.child,!1,gd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=E(this._fragmentFiber);if(r=a?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=S(r),fv(t,a);return}if(r=S(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var u=n[r];u.tag===6?(u=S(u),fv(u,a)):S(u).scrollIntoView(t),r+=a?-1:1}};function _E(t,n){return t=S(t),hv(t,n),!1}function hv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function dv(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.addEventListener(u.type,u.attachedListener,Hr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var _=0,T=0;T<Gi.length;T++){var B=Gi[T];(B.fragmentInstance!==n||B.observer!==c||B.instance!==t)&&(Gi[_++]=B)}Gi.length=_,c.observe(t)}),hv(t,n))}function vE(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.removeEventListener(u.type,u.attachedListener,Hr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?pE(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function vd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":vd(a),Ae(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function yE(t,n,a,r){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Zt])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Ni(t.nextSibling),t===null)break}return null}function xE(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ni(t.nextSibling),t===null))return null;return t}function pv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ni(t.nextSibling),t===null))return null;return t}function yd(t){return t.data==="$?"||t.data==="$~"}function xd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function SE(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Ni(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Sd=null;function mv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Ni(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function gv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function ME(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function EE(t){nv(function(){nv(function(n){return t(n)})})}function _v(t,n,a){switch(n=pl(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function vv(t,n,a){for(var r in a){var u=a[r];a.hasOwnProperty(r)&&u!=null&&Ve(t,n,r,null,JM,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Qi&&(t.onclick=null),Ae(t)}function Md(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ae(t)}var Li=new Map,yv=new Set;function ml(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ba=Lt.d;Lt.d={f:TE,r:bE,D:AE,C:RE,L:CE,m:wE,X:UE,S:DE,M:NE};function TE(){var t=ba.f(),n=qu();return t||n}function bE(t){var n=li(t);n!==null&&n.tag===5&&n.type==="form"?S_(n):ba.r(t)}var Gr=typeof document>"u"?null:document;function xv(t,n,a){var r=Gr;if(r&&typeof n=="string"&&n){var u=bi(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),yv.has(u)||(yv.add(u),t={rel:t,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),Rn(n,"link",t),ce(n),r.head.appendChild(n)))}}function AE(t){ba.D(t),xv("dns-prefetch",t,null)}function RE(t,n){ba.C(t,n),xv("preconnect",t,n)}function CE(t,n,a){ba.L(t,n,a);var r=Gr;if(r&&t&&n){var u='link[rel="preload"][as="'+bi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+bi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+bi(a.imageSizes)+'"]')):u+='[href="'+bi(t)+'"]';var c=u;switch(n){case"style":c=Vr(t);break;case"script":c=Xr(t)}if(!(Li.has(c)||(t=N({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Li.set(c,t),r.querySelector(u)!==null||n==="style"&&r.querySelector(gl(c))||n==="script"&&r.querySelector(_l(c))))){var _=r.createElement("link");Rn(_,"link",t),n==="style"&&(_[Qn]=!0,_.onload=_.onerror=function(){ui(_)}),ce(_),r.head.appendChild(_)}}}function wE(t,n){ba.m(t,n);var a=Gr;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+bi(r)+'"][href="'+bi(t)+'"]',c=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Xr(t)}if(!Li.has(c)&&(t=N({rel:"modulepreload",href:t},n),Li.set(c,t),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(_l(c)))return}r=a.createElement("link"),Rn(r,"link",t),ce(r),a.head.appendChild(r)}}}function DE(t,n,a){ba.S(t,n,a);var r=Gr;if(r&&t){var u=Ti(r).hoistableStyles,c=Vr(t);n=n||"default";var _=u.get(c);if(!_){var T={loading:0,preload:null};if(_=r.querySelector(gl(c)))T.loading=5;else{t=N({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Li.get(c))&&Ed(t,a);var B=_=r.createElement("link");ce(B),Rn(B,"link",t),B._p=new Promise(function(Z,rt){B.onload=Z,B.onerror=rt}),B.addEventListener("load",function(){T.loading|=1}),B.addEventListener("error",function(){T.loading|=2}),T.loading|=4,$u(_,n,r)}_={type:"stylesheet",instance:_,count:1,state:T},u.set(c,_)}}}function UE(t,n){ba.X(t,n);var a=Gr;if(a&&t){var r=Ti(a).hoistableScripts,u=Xr(t),c=r.get(u);c||(c=a.querySelector(_l(u)),c||(t=N({src:t,async:!0},n),(n=Li.get(u))&&Td(t,n),c=a.createElement("script"),ce(c),Rn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(u,c))}}function NE(t,n){ba.M(t,n);var a=Gr;if(a&&t){var r=Ti(a).hoistableScripts,u=Xr(t),c=r.get(u);c||(c=a.querySelector(_l(u)),c||(t=N({src:t,async:!0,type:"module"},n),(n=Li.get(u))&&Td(t,n),c=a.createElement("script"),ce(c),Rn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(u,c))}}function Sv(t,n,a,r){var u=(u=L.current)?ml(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Vr(a.href),n=Ti(u).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Vr(a.href);var c=Ti(u).hoistableStyles,_=c.get(t);if(_||(u=u.ownerDocument||u,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,_),(c=u.querySelector(gl(t)))?c._p||(_.instance=c,_.state.loading=5):(c=Li.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Li.set(t,c)),LE(u,t,c,_.state))),n&&r===null)throw Error(s(528,""));return _}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Xr(a),n=Ti(u).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Vr(t){return'href="'+bi(t)+'"'}function gl(t){return'link[rel="stylesheet"]['+t+"]"}function Mv(t){return N({},t,{"data-precedence":t.precedence,precedence:null})}function LE(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Qn]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Qn]=!0,n.onload=n.onerror=ui.bind(null,n),Rn(n,"link",a),ce(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Xr(t){return'[src="'+bi(t)+'"]'}function _l(t){return"script[async]"+t}function Ev(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+bi(a.href)+'"]');if(r)return n.instance=r,ce(r),r;var u=N({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),ce(r),Rn(r,"style",u),$u(r,a.precedence,t),n.instance=r;case"stylesheet":u=Vr(a.href);var c=t.querySelector(gl(u));if(c)return n.state.loading|=4,n.instance=c,ce(c),c;r=Mv(a),(u=Li.get(u))&&Ed(r,u),c=(t.ownerDocument||t).createElement("link"),ce(c);var _=c;return _._p=new Promise(function(T,B){_.onload=T,_.onerror=B}),Rn(c,"link",r),n.state.loading|=4,$u(c,a.precedence,t),n.instance=c;case"script":return c=Xr(a.src),(u=t.querySelector(_l(c)))?(n.instance=u,ce(u),u):(r=a,(u=Li.get(c))&&(r=N({},a),Td(r,u)),t=t.ownerDocument||t,u=t.createElement("script"),ce(u),Rn(u,"link",r),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,$u(r,a.precedence,t));return n.instance}function $u(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,c=u,_=0;_<r.length;_++){var T=r[_];if(T.dataset.precedence===n)c=T;else if(c!==u)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Ed(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Td(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var tc=null;function Tv(t,n,a){if(tc===null){var r=new Map,u=tc=new Map;u.set(a,r)}else u=tc,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var c=a[u];if(!(c[Zt]||c[$t]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var _=c.getAttribute(n)||"";_=t+_;var T=r.get(_);T?T.push(c):r.set(_,[c])}}return r}function bd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function OE(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function bv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Av(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Rv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Cv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Rv(n),t.suspenseyImages.push(n)),t=IE.bind(t),n.decode().then(t,t))}function PE(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Vr(r.href),c=n.querySelector(gl(u));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=vl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,ce(c);return}c=n.ownerDocument||n,r=Mv(r),(u=Li.get(u))&&Ed(r,u),c=c.createElement("link"),ce(c);var _=c;_._p=new Promise(function(T,B){_.onload=T,_.onerror=B}),Rn(c,"link",r),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=vl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var ec=0;function zE(t,n){return t.stylesheets&&t.count===0&&ic(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&ic(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&ec===0&&(ec=62500*tE());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&ic(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>ec?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function wv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)ic(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function vl(){this.count--,wv(this)}function IE(){this.imgCount--,wv(this)}var nc=null;function ic(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,nc=new Map,n.forEach(BE,t),nc=null,vl.call(t))}function BE(t,n){if(!(n.state.loading&4)){var a=nc.get(t);if(a)var r=a.get(null);else{a=new Map,nc.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<u.length;c++){var _=u[c];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),r=_)}r&&a.set(null,r)}u=n.instance,_=u.getAttribute("data-precedence"),c=a.get(_)||r,c===r&&a.set(null,u),a.set(_,u),this.count++,r=vl.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),c?c.parentNode.insertBefore(u,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var kr={$$typeof:ut,Provider:null,Consumer:null,_currentValue:we,_currentValue2:we,_threadCount:0};function FE(t,n,a,r,u,c,_,T,B){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Lo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Lo(0),this.hiddenUpdates=Lo(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=c,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.transitionTypes=null,this.incompleteTransitions=new Map}function Dv(t,n,a,r,u,c,_,T,B,Z,rt,yt){return t=new FE(t,n,a,_,B,Z,rt,yt,T),n=1,c===!0&&(n|=24),c=Jn(3,null,null,n),t.current=c,c.stateNode=t,n=Hf(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:r,isDehydrated:a,cache:n},kf(c),t}function Uv(t){return t?(t=gr,t):gr}function Nv(t,n,a,r,u,c){u=Uv(u),r.context===null?r.context=u:r.pendingContext=u,r=Wa(n),r.payload={element:a},c=c===void 0?null:c,c!==null&&(r.callback=c),a=Za(t,r,n),a!==null&&(ni(a,t,n),Zo(a,t,n))}function Lv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Ad(t,n){Lv(t,n),(t=t.alternate)&&Lv(t,n)}function Ov(t){if(t.tag===13||t.tag===31){var n=ws(t,67108864);n!==null&&ni(n,t,67108864),Ad(t,67108864)}}function Pv(t){if(t.tag===13||t.tag===31){var n=gi();n=wt(n);var a=ws(t,n);a!==null&&ni(a,t,n),Ad(t,n)}}var Yr=!0;function HE(t,n,a,r){var u=Ut.T;Ut.T=null;var c=Lt.p;try{Lt.p=2,Rd(t,n,a,r)}finally{Lt.p=c,Ut.T=u}}function GE(t,n,a,r){var u=Ut.T;Ut.T=null;var c=Lt.p;try{Lt.p=8,Rd(t,n,a,r)}finally{Lt.p=c,Ut.T=u}}function Rd(t,n,a,r){if(Yr){var u=Cd(r);if(u===null)ld(t,n,r,ac,a),Iv(t,r);else if(XE(u,t,n,a,r))r.stopPropagation();else if(Iv(t,r),n&4&&-1<VE.indexOf(t)){for(;u!==null;){var c=li(u);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var _=oi(c.pendingLanes);if(_!==0){var T=c;for(T.pendingLanes|=2,T.entangledLanes|=2;_;){var B=1<<31-Be(_);T.entanglements[1]|=B,_&=~B}oa(c),(ze&6)===0&&(Xu=V()+500,fl(0))}}break;case 31:case 13:T=ws(c,2),T!==null&&ni(T,c,2),qu(),Ad(c,2)}if(c=Cd(r),c===null&&ld(t,n,r,ac,a),c===u)break;u=c}u!==null&&r.stopPropagation()}else ld(t,n,r,null,a)}}function Cd(t){return t=df(t),wd(t)}var ac=null;function wd(t){if(ac=null,t=dn(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return ac=t,null}function zv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(At()){case ft:return 2;case gt:return 8;case Ct:case Rt:return 32;case te:return 268435456;default:return 32}default:return 32}}var Dd=!1,os=null,ls=null,us=null,yl=new Map,xl=new Map,cs=[],VE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Iv(t,n){switch(t){case"focusin":case"focusout":os=null;break;case"dragenter":case"dragleave":ls=null;break;case"mouseover":case"mouseout":us=null;break;case"pointerover":case"pointerout":yl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":xl.delete(n.pointerId)}}function Sl(t,n,a,r,u,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:c,targetContainers:[u]},n!==null&&(n=li(n),n!==null&&Ov(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function XE(t,n,a,r,u){switch(n){case"focusin":return os=Sl(os,t,n,a,r,u),!0;case"dragenter":return ls=Sl(ls,t,n,a,r,u),!0;case"mouseover":return us=Sl(us,t,n,a,r,u),!0;case"pointerover":var c=u.pointerId;return yl.set(c,Sl(yl.get(c)||null,t,n,a,r,u)),!0;case"gotpointercapture":return c=u.pointerId,xl.set(c,Sl(xl.get(c)||null,t,n,a,r,u)),!0}return!1}function Bv(t){var n=dn(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Qt(t.priority,function(){Pv(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Qt(t.priority,function(){Pv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function sc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Cd(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);hf=r,a.target.dispatchEvent(r),hf=null}else return n=li(a),n!==null&&Ov(n),t.blockedOn=a,!1;n.shift()}return!0}function Fv(t,n,a){sc(t)&&a.delete(n)}function kE(){Dd=!1,os!==null&&sc(os)&&(os=null),ls!==null&&sc(ls)&&(ls=null),us!==null&&sc(us)&&(us=null),yl.forEach(Fv),xl.forEach(Fv)}function rc(t,n){t.blockedOn===n&&(t.blockedOn=null,Dd||(Dd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,kE)))}var oc=null;function Hv(t){oc!==t&&(oc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){oc===t&&(oc=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],u=t[n+2];if(typeof r!="function"){if(wd(r||a)===null)continue;break}var c=li(a);c!==null&&(t.splice(n,3),n-=3,fh(c,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function qr(t){function n(B){return rc(B,t)}os!==null&&rc(os,t),ls!==null&&rc(ls,t),us!==null&&rc(us,t),yl.forEach(n),xl.forEach(n);for(var a=0;a<cs.length;a++){var r=cs[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<cs.length&&(a=cs[0],a.blockedOn===null);)Bv(a),a.blockedOn===null&&cs.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],c=a[r+1],_=u[Vt]||null;if(typeof c=="function")_||Hv(a);else if(_){var T=null;if(c&&c.hasAttribute("formAction")){if(u=c,_=c[Vt]||null)T=_.formAction;else if(wd(u)!==null)continue}else T=_.action;typeof T=="function"?a[r+1]=T:(a.splice(r,3),r-=3),Hv(a)}}}function Gv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(_){return u=_})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Ud(t){this._internalRoot=t}lc.prototype.render=Ud.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=gi();Nv(a,r,t,n,null,null)},lc.prototype.unmount=Ud.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Nv(t.current,2,null,t,null,null),qu(),n[xe]=null}};function lc(t){this._internalRoot=t}lc.prototype.unstable_scheduleHydration=function(t){if(t){var n=Kt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<cs.length&&n!==0&&n<cs[a].priority;a++);cs.splice(a,0,t),a===0&&Bv(t)}};var Vv=e.version;if(Vv!=="19.3.1")throw Error(s(527,Vv,"19.3.1"));Lt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=y(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var YE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ut,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var uc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!uc.isDisabled&&uc.supportsFiber)try{de=uc.inject(YE),De=uc}catch{}}return El.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",u=U_,c=N_,_=L_;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=Dv(t,1,!1,null,null,a,r,null,u,c,_,Gv),t[xe]=n.current,od(t),new Ud(n)},El.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,u="",c=U_,_=N_,T=L_,B=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(T=a.onRecoverableError),a.formState!==void 0&&(B=a.formState)),n=Dv(t,1,!0,n,a??null,r,u,B,c,_,T,Gv),n.context=Uv(null),a=n.current,r=gi(),r=wt(r),u=Wa(r),u.callback=null,Za(a,u,r),a=r,n.current.lanes=a,w(n,a),oa(n),t[xe]=n.current,od(t),new lc(n)},El.version="19.3.1",El}var Jv;function eT(){if(Jv)return Od.exports;Jv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Od.exports=tT(),Od.exports}var nT=eT();function ef(){return Date.now().toString(36)+Math.random().toString(36).slice(2,8)}function zl(o,e,i){return`${o}|${e}|${i}`}function xs(o,e){return o.name||`X${e+1}`}function Ss(o,e){return o.name||`Y${e+1}`}function xi(o,e){return o.name||`Z${e+1}`}function po(o,e,i){return Object.keys(o.cells).some(s=>s.split("|")[e]===i)}function _m(o,e,i){return Object.fromEntries(Object.entries(o).filter(([s])=>s.split("|")[e]!==i))}function vm(o){return{...o,rows:[...o.rows,{id:ef()}]}}function ym(o){return{...o,columns:[...o.columns,{id:ef(),name:""}]}}function mo(o){return{...o,layers:[...o.layers,{id:ef(),name:""}]}}function Tx(o,e){return{...o,rows:o.rows.filter(i=>i.id!==e),cells:_m(o.cells,0,e)}}function bx(o,e){return{...o,columns:o.columns.filter(i=>i.id!==e),cells:_m(o.cells,1,e)}}function Ax(o,e){return{...o,layers:o.layers.filter(i=>i.id!==e),cells:_m(o.cells,2,e)}}function Ep(o,e,i){return{...o,columns:o.columns.map(s=>s.id===e?{...s,name:i}:s)}}function iT(o,e,i){return{...o,axisNames:{...o.axisNames,[e]:i}}}function Tp(o,e,i){return{...o,rows:o.rows.map(s=>s.id===e?{...s,name:i}:s)}}function Rx(o,e,i){return{...o,layers:o.layers.map(s=>s.id===e?{...s,name:i}:s)}}function Zc(o,e,i){const{[e]:s,...l}=o.cells;return i!==""&&(l[e]=i),{...o,cells:l}}function $v(){let o={columns:[],rows:[],layers:[],cells:{}};for(let e=0;e<3;e++)o=mo(vm(ym(o)));return o}const Cx="cubrix",Il="tables",wx="cube",aT="main";let ty;const bp=new BroadcastChannel(Cx);function sT(o){return bp.addEventListener("message",o),()=>bp.removeEventListener("message",o)}function Dx(){return ty??(ty=new Promise((o,e)=>{const i=indexedDB.open(Cx,1);i.onupgradeneeded=()=>i.result.createObjectStore(Il),i.onsuccess=()=>o(i.result),i.onerror=()=>e(i.error)})),ty}async function ey(o){const e=await Dx();return new Promise((i,s)=>{const l=e.transaction(Il).objectStore(Il).get(o);l.onsuccess=()=>i(l.result),l.onerror=()=>s(l.error)})}function rT(o){var s;let e={columns:o.columns,rows:o.rows.map(({id:l})=>({id:l})),layers:[],cells:{}};e=mo(mo(mo(e)));const i=((s=e.layers[0])==null?void 0:s.id)??ef();for(const l of o.rows)for(const[f,h]of Object.entries(l.cells))h!==""&&(e.cells[zl(l.id,f,i)]=h);return e}async function ny(){const o=await ey(wx);if(o)return o;const e=await ey(aT);return e&&rT(e)}async function oT(o){const e=await Dx();return new Promise((i,s)=>{const l=e.transaction(Il,"readwrite");l.objectStore(Il).put(o,wx),l.oncomplete=()=>{bp.postMessage("saved"),i()},l.onabort=()=>s(l.error)})}const lT=[{axis:"x",title:"X축 →",hint:"예: 제품"},{axis:"y",title:"Y축 ↓",hint:"예: 지역"},{axis:"z",title:"Z축 ↗",hint:"예: 월"}];function xm({table:o,onChange:e}){return nt.jsx("div",{className:"axis-names",children:lT.map(({axis:i,title:s,hint:l})=>{var f;return nt.jsxs("label",{className:`axis-${i}`,children:[nt.jsx("b",{children:s}),nt.jsx("input",{value:((f=o.axisNames)==null?void 0:f[i])??"",placeholder:l,onChange:h=>e(iT(o,i,h.target.value))})]},i)})})}const uT=60,cT=350,iy=1.25,fT=200,hT=16;function dT(o,e){const i=Re.useRef(e);i.current=e,Re.useEffect(()=>{const s=o.current;if(!s)return;let l=0,f=0,h=0,d=0;function p(g){if(!g.ctrlKey)return;g.preventDefault();const M=performance.now();M-h>fT&&(l=0),h=M,!(M<f)&&(l+=g.deltaY*(g.deltaMode===WheelEvent.DOM_DELTA_PIXEL?1:hT),!(Math.abs(l)<uT)&&(i.current(l<0?1:-1),l=0,f=performance.now()+cT))}function y(g){const[M,E]=[g.touches[0],g.touches[1]];return Math.hypot(M.clientX-E.clientX,M.clientY-E.clientY)}function v(g){d=g.touches.length===2?y(g):0}function m(g){if(g.touches.length!==2||(g.preventDefault(),!d))return;const M=y(g)/d;M<iy&&M>1/iy||(i.current(M>1?1:-1),d=0)}return s.addEventListener("wheel",p,{passive:!1}),s.addEventListener("touchstart",v,{passive:!0}),s.addEventListener("touchmove",m,{passive:!1}),()=>{s.removeEventListener("wheel",p),s.removeEventListener("touchstart",v),s.removeEventListener("touchmove",m)}},[o])}const Bd=-1,Fd=-1,ay=6;function pT({table:o,onChange:e}){var U;const i=Re.useRef(null),s=Re.useRef(""),[l,f]=Re.useState(""),h=Math.max(0,o.layers.findIndex(z=>z.id===l)),d=o.layers[h],p=o.layers.length,y=Array.from({length:Math.min(p-1-h,ay)},(z,P)=>h+P+1),v=Re.useRef(null),m=Re.useRef(null),g=Re.useRef(void 0),[M,E]=Re.useState();function A(z){var F,D;const P=o.layers[h+z];if(!P)return;const N=document.activeElement;N instanceof HTMLElement&&((F=i.current)!=null&&F.contains(N))&&((D=m.current)!=null&&D.contains(N)&&(g.current=N.dataset.cell),N instanceof HTMLInputElement&&N.blur()),z===1&&S(),E(z===1?"in":"out"),f(P.id)}dT(v,A);function S(){const z=m.current;if(!z||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const P=z.cloneNode(!0);P.className="front ghost",P.inert=!0,P.setAttribute("aria-hidden","true"),P.querySelectorAll("[data-cell]").forEach(N=>N.removeAttribute("data-cell")),P.style.top=`${z.offsetTop}px`,P.style.left=`${z.offsetLeft}px`,z.parentElement.appendChild(P),P.animate([{transform:"scale(1)",opacity:1},{transform:"scale(1.35)",opacity:0}],{duration:300,easing:"ease-in"}).finished.finally(()=>P.remove())}Re.useEffect(()=>{var P,N;const z=g.current;z&&(g.current=void 0,(N=(P=i.current)==null?void 0:P.querySelector(`[data-cell="${z}"]`))==null||N.focus())},[d.id]);function x(z,P){var F;const N=(F=i.current)==null?void 0:F.querySelector(`[data-cell="${z}:${P}"]`);return N?(N.focus(),N.select(),!0):!1}function I(z,P,N,F){if(z.nativeEvent.isComposing||z.keyCode===229||z.altKey||z.ctrlKey||z.metaKey)return;if(z.key==="PageDown"||z.key==="PageUp"){z.preventDefault(),A(z.key==="PageDown"?1:-1);return}const D=z.currentTarget;let R=!1;if(z.key==="Escape")F(s.current);else if(z.key==="Tab")!z.shiftKey&&P!==Bd&&N===o.columns.length-1&&(R=x(P+1,Fd));else{if(z.shiftKey&&z.key!=="Enter")return;if(z.key==="Enter")R=x(P+(z.shiftKey?-1:1),N);else if(z.key==="ArrowUp")R=x(P-1,N);else if(z.key==="ArrowDown")R=x(P+1,N);else if(z.key==="ArrowLeft"||z.key==="ArrowRight"){const G=z.key==="ArrowLeft",{selectionStart:at,selectionEnd:tt,value:et}=D,ut=at===0&&tt===et.length,q=at===tt&&at===(G?0:et.length);(ut||q)&&(R=x(P,N+(G?-1:1)))}}R&&z.preventDefault()}function O(z,P){return!z||window.confirm(`${P}의 내용이 삭제됩니다. 삭제할까요?`)}return nt.jsxs("div",{ref:i,children:[nt.jsx(xm,{table:o,onChange:e}),nt.jsxs("div",{className:"layer-bar",children:[nt.jsxs("div",{className:"layer-list",role:"group","aria-label":"Z 선택",children:[o.layers.map((z,P)=>nt.jsx("button",{type:"button",className:"chip","aria-pressed":z.id===d.id,onClick:()=>f(z.id),children:xi(z,P)},z.id)),nt.jsx("button",{type:"button",className:"chip",onClick:()=>{const z=mo(o);e(z),f(z.layers[z.layers.length-1].id)},children:"+ Z"})]}),nt.jsxs("div",{className:"layer-tools",children:[nt.jsx("input",{"aria-label":"현재 Z 이름",placeholder:`Z${h+1} 이름`,value:d.name,onChange:z=>e(Rx(o,d.id,z.target.value))}),nt.jsx("button",{type:"button",disabled:p===1,onClick:()=>{const z=xi(d,h);O(d.name!==""||po(o,2,d.id),z)&&e(Ax(o,d.id))},children:"Z 삭제"})]})]}),nt.jsxs("div",{className:"depth-bar",children:[nt.jsx("button",{type:"button",disabled:h===0,onClick:()=>A(-1),children:"− 이전"}),nt.jsxs("p",{"aria-live":"polite",children:[nt.jsx("span",{children:((U=o.axisNames)==null?void 0:U.z)||"Z"}),nt.jsx("strong",{children:xi(d,h)}),nt.jsxs("span",{children:[h+1," / ",p]})]}),nt.jsx("button",{type:"button",disabled:h===p-1,onClick:()=>A(1),children:"다음 +"}),nt.jsx("small",{children:"표 위에서 Ctrl+휠 또는 두 손가락으로 확대하면 다음 층으로 들어감"})]}),nt.jsx("div",{className:"table-scroll",ref:v,children:nt.jsxs("div",{className:"cube",style:{"--depth":Math.min(p-1,ay)},children:[y.map((z,P)=>({layer:o.layers[z],layerIndex:z,depth:P+1})).reverse().map(({layer:z,layerIndex:P,depth:N})=>nt.jsx("button",{type:"button",className:"sheet",style:{"--level":N},"aria-label":`${xi(z,P)}을 앞으로`,tabIndex:-1,onClick:()=>f(z.id),children:nt.jsx("span",{children:xi(z,P)})},z.id)),nt.jsx("div",{ref:m,className:M?`front arrive-${M}`:"front",children:nt.jsxs("table",{children:[nt.jsx("thead",{children:nt.jsxs("tr",{children:[nt.jsx("th",{className:"row-head",scope:"col","aria-label":"Y 이름"}),o.columns.map((z,P)=>nt.jsx("th",{scope:"col",children:nt.jsxs("div",{className:"column-head",children:[nt.jsx("input",{"data-cell":`${Bd}:${P}`,"aria-label":`X${P+1} 이름`,placeholder:`X${P+1}`,value:z.name,onFocus:()=>s.current=z.name,onChange:N=>e(Ep(o,z.id,N.target.value)),onKeyDown:N=>I(N,Bd,P,F=>e(Ep(o,z.id,F)))}),nt.jsx("button",{type:"button",className:"remove","aria-label":`${xs(z,P)} 삭제`,title:"X 삭제",disabled:o.columns.length===1,onClick:()=>{const N=z.name!==""||po(o,1,z.id);O(N,xs(z,P))&&e(bx(o,z.id))},children:"×"})]})},z.id)),nt.jsx("th",{className:"add-column",children:nt.jsx("button",{type:"button","aria-label":"X 추가",title:"X 추가",onClick:()=>e(ym(o)),children:"+X"})})]})}),nt.jsx("tbody",{children:o.rows.map((z,P)=>nt.jsxs("tr",{children:[nt.jsx("th",{className:"row-head",scope:"row",children:nt.jsxs("div",{className:"column-head",children:[nt.jsx("input",{"data-cell":`${P}:${Fd}`,"aria-label":`Y${P+1} 이름`,placeholder:`Y${P+1}`,value:z.name??"",onFocus:()=>s.current=z.name??"",onChange:N=>e(Tp(o,z.id,N.target.value)),onKeyDown:N=>I(N,P,Fd,F=>e(Tp(o,z.id,F)))}),nt.jsx("button",{type:"button",className:"remove","aria-label":`${Ss(z,P)} 삭제`,title:"Y 삭제",disabled:o.rows.length===1,onClick:()=>{const N=!!z.name||po(o,0,z.id);O(N,Ss(z,P))&&e(Tx(o,z.id))},children:"×"})]})}),o.columns.map((N,F)=>{const D=zl(z.id,N.id,d.id),R=o.cells[D]??"",G=at=>e(Zc(o,D,at));return nt.jsx("td",{children:nt.jsx("input",{"data-cell":`${P}:${F}`,"aria-label":`${xi(d,h)} ${Ss(z,P)} ${xs(N,F)}`,value:R,onFocus:()=>s.current=R,onChange:at=>G(at.target.value),onKeyDown:at=>I(at,P,F,G)})},`${d.id}:${N.id}`)}),nt.jsx("td",{className:"add-column"})]},z.id))})]})},d.id)]})}),nt.jsx("button",{type:"button",className:"add-row",onClick:()=>e(vm(o)),children:"+ Y"})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Sm="170",go={ROTATE:0,DOLLY:1,PAN:2},fo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},mT=0,sy=1,gT=2,Ux=1,_T=2,Ua=3,Ts=0,ai=1,Na=2,Ms=0,_o=1,ry=2,oy=3,ly=4,vT=5,tr=100,yT=101,xT=102,ST=103,MT=104,ET=200,TT=201,bT=202,AT=203,Ap=204,Rp=205,RT=206,CT=207,wT=208,DT=209,UT=210,NT=211,LT=212,OT=213,PT=214,Cp=0,wp=1,Dp=2,So=3,Up=4,Np=5,Lp=6,Op=7,Nx=0,zT=1,IT=2,Es=0,BT=1,FT=2,HT=3,GT=4,VT=5,XT=6,kT=7,Lx=300,Mo=301,Eo=302,Pp=303,zp=304,nf=306,Ip=1e3,nr=1001,Bp=1002,Wi=1003,YT=1004,cc=1005,ua=1006,Hd=1007,ir=1008,Ia=1009,Ox=1010,Px=1011,Bl=1012,Mm=1013,ar=1014,La=1015,Gl=1016,Em=1017,Tm=1018,To=1020,zx=35902,Ix=1021,Bx=1022,ji=1023,Fx=1024,Hx=1025,vo=1026,bo=1027,Gx=1028,bm=1029,Vx=1030,Am=1031,Rm=1033,Vc=33776,Xc=33777,kc=33778,Yc=33779,Fp=35840,Hp=35841,Gp=35842,Vp=35843,Xp=36196,kp=37492,Yp=37496,qp=37808,jp=37809,Wp=37810,Zp=37811,Kp=37812,Qp=37813,Jp=37814,$p=37815,tm=37816,em=37817,nm=37818,im=37819,am=37820,sm=37821,qc=36492,rm=36494,om=36495,Xx=36283,lm=36284,um=36285,cm=36286,qT=3200,jT=3201,WT=0,ZT=1,ys="",qn="srgb",Ro="srgb-linear",af="linear",qe="srgb",jr=7680,uy=519,KT=512,QT=513,JT=514,kx=515,$T=516,tb=517,eb=518,nb=519,fm=35044,cy="300 es",Oa=2e3,Kc=2001;class or{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){if(this._listeners===void 0)return;const l=this._listeners[e];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let f=0,h=l.length;f<h;f++)l[f].call(this,e);e.target=null}}}const Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let fy=1234567;const yo=Math.PI/180,Fl=180/Math.PI;function Pa(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Ln[o&255]+Ln[o>>8&255]+Ln[o>>16&255]+Ln[o>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[i&63|128]+Ln[i>>8&255]+"-"+Ln[i>>16&255]+Ln[i>>24&255]+Ln[s&255]+Ln[s>>8&255]+Ln[s>>16&255]+Ln[s>>24&255]).toLowerCase()}function zn(o,e,i){return Math.max(e,Math.min(i,o))}function Cm(o,e){return(o%e+e)%e}function ib(o,e,i,s,l){return s+(o-e)*(l-s)/(i-e)}function ab(o,e,i){return o!==e?(i-o)/(e-o):0}function Pl(o,e,i){return(1-i)*o+i*e}function sb(o,e,i,s){return Pl(o,e,1-Math.exp(-i*s))}function rb(o,e=1){return e-Math.abs(Cm(o,e*2)-e)}function ob(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function lb(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function ub(o,e){return o+Math.floor(Math.random()*(e-o+1))}function cb(o,e){return o+Math.random()*(e-o)}function fb(o){return o*(.5-Math.random())}function hb(o){o!==void 0&&(fy=o);let e=fy+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function db(o){return o*yo}function pb(o){return o*Fl}function mb(o){return(o&o-1)===0&&o!==0}function gb(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function _b(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function vb(o,e,i,s,l){const f=Math.cos,h=Math.sin,d=f(i/2),p=h(i/2),y=f((e+s)/2),v=h((e+s)/2),m=f((e-s)/2),g=h((e-s)/2),M=f((s-e)/2),E=h((s-e)/2);switch(l){case"XYX":o.set(d*v,p*m,p*g,d*y);break;case"YZY":o.set(p*g,d*v,p*m,d*y);break;case"ZXZ":o.set(p*m,p*g,d*v,d*y);break;case"XZX":o.set(d*v,p*E,p*M,d*y);break;case"YXY":o.set(p*M,d*v,p*E,d*y);break;case"ZYZ":o.set(p*E,p*M,d*v,d*y);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function qi(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Xe(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Yi={DEG2RAD:yo,RAD2DEG:Fl,generateUUID:Pa,clamp:zn,euclideanModulo:Cm,mapLinear:ib,inverseLerp:ab,lerp:Pl,damp:sb,pingpong:rb,smoothstep:ob,smootherstep:lb,randInt:ub,randFloat:cb,randFloatSpread:fb,seededRandom:hb,degToRad:db,radToDeg:pb,isPowerOfTwo:mb,ceilPowerOfTwo:gb,floorPowerOfTwo:_b,setQuaternionFromProperEuler:vb,normalize:Xe,denormalize:qi};class re{constructor(e=0,i=0){re.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(zn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*s-h*l+e.x,this.y=f*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ge{constructor(e,i,s,l,f,h,d,p,y){ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,h,d,p,y)}set(e,i,s,l,f,h,d,p,y){const v=this.elements;return v[0]=e,v[1]=l,v[2]=d,v[3]=i,v[4]=f,v[5]=p,v[6]=s,v[7]=h,v[8]=y,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,h=s[0],d=s[3],p=s[6],y=s[1],v=s[4],m=s[7],g=s[2],M=s[5],E=s[8],A=l[0],S=l[3],x=l[6],I=l[1],O=l[4],U=l[7],z=l[2],P=l[5],N=l[8];return f[0]=h*A+d*I+p*z,f[3]=h*S+d*O+p*P,f[6]=h*x+d*U+p*N,f[1]=y*A+v*I+m*z,f[4]=y*S+v*O+m*P,f[7]=y*x+v*U+m*N,f[2]=g*A+M*I+E*z,f[5]=g*S+M*O+E*P,f[8]=g*x+M*U+E*N,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],y=e[7],v=e[8];return i*h*v-i*d*y-s*f*v+s*d*p+l*f*y-l*h*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],y=e[7],v=e[8],m=v*h-d*y,g=d*p-v*f,M=y*f-h*p,E=i*m+s*g+l*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=m*A,e[1]=(l*y-v*s)*A,e[2]=(d*s-l*h)*A,e[3]=g*A,e[4]=(v*i-l*p)*A,e[5]=(l*f-d*i)*A,e[6]=M*A,e[7]=(s*p-y*i)*A,e[8]=(h*i-s*f)*A,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,f,h,d){const p=Math.cos(f),y=Math.sin(f);return this.set(s*p,s*y,-s*(p*h+y*d)+h+e,-l*y,l*p,-l*(-y*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Gd.makeScale(e,i)),this}rotate(e){return this.premultiply(Gd.makeRotation(-e)),this}translate(e,i){return this.premultiply(Gd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Gd=new ge;function Yx(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Qc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function yb(){const o=Qc("canvas");return o.style.display="block",o}const hy={};function Nl(o){o in hy||(hy[o]=!0,console.warn(o))}function xb(o,e,i){return new Promise(function(s,l){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}function Sb(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Mb(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Le={enabled:!0,workingColorSpace:Ro,spaces:{},convert:function(o,e,i){return this.enabled===!1||e===i||!e||!i||(this.spaces[e].transfer===qe&&(o.r=za(o.r),o.g=za(o.g),o.b=za(o.b)),this.spaces[e].primaries!==this.spaces[i].primaries&&(o.applyMatrix3(this.spaces[e].toXYZ),o.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===qe&&(o.r=xo(o.r),o.g=xo(o.g),o.b=xo(o.b))),o},fromWorkingColorSpace:function(o,e){return this.convert(o,this.workingColorSpace,e)},toWorkingColorSpace:function(o,e){return this.convert(o,e,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===ys?af:this.spaces[o].transfer},getLuminanceCoefficients:function(o,e=this.workingColorSpace){return o.fromArray(this.spaces[e].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,e,i){return o.copy(this.spaces[e].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}};function za(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function xo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}const dy=[.64,.33,.3,.6,.15,.06],py=[.2126,.7152,.0722],my=[.3127,.329],gy=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_y=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Le.define({[Ro]:{primaries:dy,whitePoint:my,transfer:af,toXYZ:gy,fromXYZ:_y,luminanceCoefficients:py,workingColorSpaceConfig:{unpackColorSpace:qn},outputColorSpaceConfig:{drawingBufferColorSpace:qn}},[qn]:{primaries:dy,whitePoint:my,transfer:qe,toXYZ:gy,fromXYZ:_y,luminanceCoefficients:py,outputColorSpaceConfig:{drawingBufferColorSpace:qn}}});let Wr;class Eb{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Wr===void 0&&(Wr=Qc("canvas")),Wr.width=e.width,Wr.height=e.height;const s=Wr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Wr}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Qc("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),f=l.data;for(let h=0;h<f.length;h++)f[h]=za(f[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(za(i[s]/255)*255):i[s]=za(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Tb=0;class qx{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tb++}),this.uuid=Pa(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?f.push(Vd(l[h].image)):f.push(Vd(l[h]))}else f=Vd(l);s.url=f}return i||(e.images[this.uuid]=s),s}}function Vd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Eb.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let bb=0;class Wn extends or{constructor(e=Wn.DEFAULT_IMAGE,i=Wn.DEFAULT_MAPPING,s=nr,l=nr,f=ua,h=ir,d=ji,p=Ia,y=Wn.DEFAULT_ANISOTROPY,v=ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bb++}),this.uuid=Pa(),this.name="",this.source=new qx(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=f,this.minFilter=h,this.anisotropy=y,this.format=d,this.internalFormat=null,this.type=p,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ip:e.x=e.x-Math.floor(e.x);break;case nr:e.x=e.x<0?0:1;break;case Bp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ip:e.y=e.y-Math.floor(e.y);break;case nr:e.y=e.y<0?0:1;break;case Bp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=Lx;Wn.DEFAULT_ANISOTROPY=1;class on{constructor(e=0,i=0,s=0,l=1){on.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*f,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*f,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*f,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,f;const p=e.elements,y=p[0],v=p[4],m=p[8],g=p[1],M=p[5],E=p[9],A=p[2],S=p[6],x=p[10];if(Math.abs(v-g)<.01&&Math.abs(m-A)<.01&&Math.abs(E-S)<.01){if(Math.abs(v+g)<.1&&Math.abs(m+A)<.1&&Math.abs(E+S)<.1&&Math.abs(y+M+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const O=(y+1)/2,U=(M+1)/2,z=(x+1)/2,P=(v+g)/4,N=(m+A)/4,F=(E+S)/4;return O>U&&O>z?O<.01?(s=0,l=.707106781,f=.707106781):(s=Math.sqrt(O),l=P/s,f=N/s):U>z?U<.01?(s=.707106781,l=0,f=.707106781):(l=Math.sqrt(U),s=P/l,f=F/l):z<.01?(s=.707106781,l=.707106781,f=0):(f=Math.sqrt(z),s=N/f,l=F/f),this.set(s,l,f,i),this}let I=Math.sqrt((S-E)*(S-E)+(m-A)*(m-A)+(g-v)*(g-v));return Math.abs(I)<.001&&(I=1),this.x=(S-E)/I,this.y=(m-A)/I,this.z=(g-v)/I,this.w=Math.acos((y+M+x-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this.w=Math.max(e.w,Math.min(i.w,this.w)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this.w=Math.max(e,Math.min(i,this.w)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ab extends or{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new on(0,0,e,i),this.scissorTest=!1,this.viewport=new on(0,0,e,i);const l={width:e,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ua,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const f=new Wn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);f.flipY=!1,f.generateMipmaps=s.generateMipmaps,f.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,l=e.textures.length;s<l;s++)this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const i=Object.assign({},e.texture.image);return this.texture.source=new qx(i),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sr extends Ab{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class jx extends Wn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Wi,this.minFilter=Wi,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Rb extends Wn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Wi,this.minFilter=Wi,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class rr{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,f,h,d){let p=s[l+0],y=s[l+1],v=s[l+2],m=s[l+3];const g=f[h+0],M=f[h+1],E=f[h+2],A=f[h+3];if(d===0){e[i+0]=p,e[i+1]=y,e[i+2]=v,e[i+3]=m;return}if(d===1){e[i+0]=g,e[i+1]=M,e[i+2]=E,e[i+3]=A;return}if(m!==A||p!==g||y!==M||v!==E){let S=1-d;const x=p*g+y*M+v*E+m*A,I=x>=0?1:-1,O=1-x*x;if(O>Number.EPSILON){const z=Math.sqrt(O),P=Math.atan2(z,x*I);S=Math.sin(S*P)/z,d=Math.sin(d*P)/z}const U=d*I;if(p=p*S+g*U,y=y*S+M*U,v=v*S+E*U,m=m*S+A*U,S===1-d){const z=1/Math.sqrt(p*p+y*y+v*v+m*m);p*=z,y*=z,v*=z,m*=z}}e[i]=p,e[i+1]=y,e[i+2]=v,e[i+3]=m}static multiplyQuaternionsFlat(e,i,s,l,f,h){const d=s[l],p=s[l+1],y=s[l+2],v=s[l+3],m=f[h],g=f[h+1],M=f[h+2],E=f[h+3];return e[i]=d*E+v*m+p*M-y*g,e[i+1]=p*E+v*g+y*m-d*M,e[i+2]=y*E+v*M+d*g-p*m,e[i+3]=v*E-d*m-p*g-y*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,f=e._z,h=e._order,d=Math.cos,p=Math.sin,y=d(s/2),v=d(l/2),m=d(f/2),g=p(s/2),M=p(l/2),E=p(f/2);switch(h){case"XYZ":this._x=g*v*m+y*M*E,this._y=y*M*m-g*v*E,this._z=y*v*E+g*M*m,this._w=y*v*m-g*M*E;break;case"YXZ":this._x=g*v*m+y*M*E,this._y=y*M*m-g*v*E,this._z=y*v*E-g*M*m,this._w=y*v*m+g*M*E;break;case"ZXY":this._x=g*v*m-y*M*E,this._y=y*M*m+g*v*E,this._z=y*v*E+g*M*m,this._w=y*v*m-g*M*E;break;case"ZYX":this._x=g*v*m-y*M*E,this._y=y*M*m+g*v*E,this._z=y*v*E-g*M*m,this._w=y*v*m+g*M*E;break;case"YZX":this._x=g*v*m+y*M*E,this._y=y*M*m+g*v*E,this._z=y*v*E-g*M*m,this._w=y*v*m-g*M*E;break;case"XZY":this._x=g*v*m-y*M*E,this._y=y*M*m-g*v*E,this._z=y*v*E+g*M*m,this._w=y*v*m+g*M*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],f=i[8],h=i[1],d=i[5],p=i[9],y=i[2],v=i[6],m=i[10],g=s+d+m;if(g>0){const M=.5/Math.sqrt(g+1);this._w=.25/M,this._x=(v-p)*M,this._y=(f-y)*M,this._z=(h-l)*M}else if(s>d&&s>m){const M=2*Math.sqrt(1+s-d-m);this._w=(v-p)/M,this._x=.25*M,this._y=(l+h)/M,this._z=(f+y)/M}else if(d>m){const M=2*Math.sqrt(1+d-s-m);this._w=(f-y)/M,this._x=(l+h)/M,this._y=.25*M,this._z=(p+v)/M}else{const M=2*Math.sqrt(1+m-s-d);this._w=(h-l)/M,this._x=(f+y)/M,this._y=(p+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zn(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,f=e._z,h=e._w,d=i._x,p=i._y,y=i._z,v=i._w;return this._x=s*v+h*d+l*y-f*p,this._y=l*v+h*p+f*d-s*y,this._z=f*v+h*y+s*p-l*d,this._w=h*v-s*d-l*p-f*y,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,f=this._z,h=this._w;let d=h*e._w+s*e._x+l*e._y+f*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=l,this._z=f,this;const p=1-d*d;if(p<=Number.EPSILON){const M=1-i;return this._w=M*h+i*this._w,this._x=M*s+i*this._x,this._y=M*l+i*this._y,this._z=M*f+i*this._z,this.normalize(),this}const y=Math.sqrt(p),v=Math.atan2(y,d),m=Math.sin((1-i)*v)/y,g=Math.sin(i*v)/y;return this._w=h*m+this._w*g,this._x=s*m+this._x*g,this._y=l*m+this._y*g,this._z=f*m+this._z*g,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(e=0,i=0,s=0){k.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(vy.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(vy.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[3]*s+f[6]*l,this.y=f[1]*i+f[4]*s+f[7]*l,this.z=f[2]*i+f[5]*s+f[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=e.elements,h=1/(f[3]*i+f[7]*s+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*l+f[12])*h,this.y=(f[1]*i+f[5]*s+f[9]*l+f[13])*h,this.z=(f[2]*i+f[6]*s+f[10]*l+f[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,f=e.x,h=e.y,d=e.z,p=e.w,y=2*(h*l-d*s),v=2*(d*i-f*l),m=2*(f*s-h*i);return this.x=i+p*y+h*m-d*v,this.y=s+p*v+d*y-f*m,this.z=l+p*m+f*v-h*y,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*l,this.y=f[1]*i+f[5]*s+f[9]*l,this.z=f[2]*i+f[6]*s+f[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,f=e.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-f*d,this.y=f*h-s*p,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Xd.copy(this).projectOnVector(e),this.sub(Xd)}reflect(e){return this.sub(Xd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(zn(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Xd=new k,vy=new rr;class Co{constructor(e=new k(1/0,1/0,1/0),i=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Vi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Vi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Vi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Vi):Vi.fromBufferAttribute(f,h),Vi.applyMatrix4(e.matrixWorld),this.expandByPoint(Vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),fc.copy(s.boundingBox)),fc.applyMatrix4(e.matrixWorld),this.union(fc)}const l=e.children;for(let f=0,h=l.length;f<h;f++)this.expandByObject(l[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vi),Vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Tl),hc.subVectors(this.max,Tl),Zr.subVectors(e.a,Tl),Kr.subVectors(e.b,Tl),Qr.subVectors(e.c,Tl),hs.subVectors(Kr,Zr),ds.subVectors(Qr,Kr),js.subVectors(Zr,Qr);let i=[0,-hs.z,hs.y,0,-ds.z,ds.y,0,-js.z,js.y,hs.z,0,-hs.x,ds.z,0,-ds.x,js.z,0,-js.x,-hs.y,hs.x,0,-ds.y,ds.x,0,-js.y,js.x,0];return!kd(i,Zr,Kr,Qr,hc)||(i=[1,0,0,0,1,0,0,0,1],!kd(i,Zr,Kr,Qr,hc))?!1:(dc.crossVectors(hs,ds),i=[dc.x,dc.y,dc.z],kd(i,Zr,Kr,Qr,hc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Aa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Aa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Aa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Aa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Aa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Aa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Aa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Aa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Aa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Aa=[new k,new k,new k,new k,new k,new k,new k,new k],Vi=new k,fc=new Co,Zr=new k,Kr=new k,Qr=new k,hs=new k,ds=new k,js=new k,Tl=new k,hc=new k,dc=new k,Ws=new k;function kd(o,e,i,s,l){for(let f=0,h=o.length-3;f<=h;f+=3){Ws.fromArray(o,f);const d=l.x*Math.abs(Ws.x)+l.y*Math.abs(Ws.y)+l.z*Math.abs(Ws.z),p=e.dot(Ws),y=i.dot(Ws),v=s.dot(Ws);if(Math.max(-Math.max(p,y,v),Math.min(p,y,v))>d)return!1}return!0}const Cb=new Co,bl=new k,Yd=new k;class sf{constructor(e=new k,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):Cb.setFromPoints(e).getCenter(s);let l=0;for(let f=0,h=e.length;f<h;f++)l=Math.max(l,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bl.subVectors(e,this.center);const i=bl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(bl,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bl.copy(e.center).add(Yd)),this.expandByPoint(bl.copy(e.center).sub(Yd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ra=new k,qd=new k,pc=new k,ps=new k,jd=new k,mc=new k,Wd=new k;class rf{constructor(e=new k,i=new k(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ra)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Ra.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Ra.copy(this.origin).addScaledVector(this.direction,i),Ra.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){qd.copy(e).add(i).multiplyScalar(.5),pc.copy(i).sub(e).normalize(),ps.copy(this.origin).sub(qd);const f=e.distanceTo(i)*.5,h=-this.direction.dot(pc),d=ps.dot(this.direction),p=-ps.dot(pc),y=ps.lengthSq(),v=Math.abs(1-h*h);let m,g,M,E;if(v>0)if(m=h*p-d,g=h*d-p,E=f*v,m>=0)if(g>=-E)if(g<=E){const A=1/v;m*=A,g*=A,M=m*(m+h*g+2*d)+g*(h*m+g+2*p)+y}else g=f,m=Math.max(0,-(h*g+d)),M=-m*m+g*(g+2*p)+y;else g=-f,m=Math.max(0,-(h*g+d)),M=-m*m+g*(g+2*p)+y;else g<=-E?(m=Math.max(0,-(-h*f+d)),g=m>0?-f:Math.min(Math.max(-f,-p),f),M=-m*m+g*(g+2*p)+y):g<=E?(m=0,g=Math.min(Math.max(-f,-p),f),M=g*(g+2*p)+y):(m=Math.max(0,-(h*f+d)),g=m>0?f:Math.min(Math.max(-f,-p),f),M=-m*m+g*(g+2*p)+y);else g=h>0?-f:f,m=Math.max(0,-(h*g+d)),M=-m*m+g*(g+2*p)+y;return s&&s.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(qd).addScaledVector(pc,g),M}intersectSphere(e,i){Ra.subVectors(e.center,this.origin);const s=Ra.dot(this.direction),l=Ra.dot(Ra)-s*s,f=e.radius*e.radius;if(l>f)return null;const h=Math.sqrt(f-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,f,h,d,p;const y=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,g=this.origin;return y>=0?(s=(e.min.x-g.x)*y,l=(e.max.x-g.x)*y):(s=(e.max.x-g.x)*y,l=(e.min.x-g.x)*y),v>=0?(f=(e.min.y-g.y)*v,h=(e.max.y-g.y)*v):(f=(e.max.y-g.y)*v,h=(e.min.y-g.y)*v),s>h||f>l||((f>s||isNaN(s))&&(s=f),(h<l||isNaN(l))&&(l=h),m>=0?(d=(e.min.z-g.z)*m,p=(e.max.z-g.z)*m):(d=(e.max.z-g.z)*m,p=(e.min.z-g.z)*m),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,Ra)!==null}intersectTriangle(e,i,s,l,f){jd.subVectors(i,e),mc.subVectors(s,e),Wd.crossVectors(jd,mc);let h=this.direction.dot(Wd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;ps.subVectors(this.origin,e);const p=d*this.direction.dot(mc.crossVectors(ps,mc));if(p<0)return null;const y=d*this.direction.dot(jd.cross(ps));if(y<0||p+y>h)return null;const v=-d*ps.dot(Wd);return v<0?null:this.at(v/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nn{constructor(e,i,s,l,f,h,d,p,y,v,m,g,M,E,A,S){nn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,h,d,p,y,v,m,g,M,E,A,S)}set(e,i,s,l,f,h,d,p,y,v,m,g,M,E,A,S){const x=this.elements;return x[0]=e,x[4]=i,x[8]=s,x[12]=l,x[1]=f,x[5]=h,x[9]=d,x[13]=p,x[2]=y,x[6]=v,x[10]=m,x[14]=g,x[3]=M,x[7]=E,x[11]=A,x[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nn().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/Jr.setFromMatrixColumn(e,0).length(),f=1/Jr.setFromMatrixColumn(e,1).length(),h=1/Jr.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,f=e.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),y=Math.sin(l),v=Math.cos(f),m=Math.sin(f);if(e.order==="XYZ"){const g=h*v,M=h*m,E=d*v,A=d*m;i[0]=p*v,i[4]=-p*m,i[8]=y,i[1]=M+E*y,i[5]=g-A*y,i[9]=-d*p,i[2]=A-g*y,i[6]=E+M*y,i[10]=h*p}else if(e.order==="YXZ"){const g=p*v,M=p*m,E=y*v,A=y*m;i[0]=g+A*d,i[4]=E*d-M,i[8]=h*y,i[1]=h*m,i[5]=h*v,i[9]=-d,i[2]=M*d-E,i[6]=A+g*d,i[10]=h*p}else if(e.order==="ZXY"){const g=p*v,M=p*m,E=y*v,A=y*m;i[0]=g-A*d,i[4]=-h*m,i[8]=E+M*d,i[1]=M+E*d,i[5]=h*v,i[9]=A-g*d,i[2]=-h*y,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const g=h*v,M=h*m,E=d*v,A=d*m;i[0]=p*v,i[4]=E*y-M,i[8]=g*y+A,i[1]=p*m,i[5]=A*y+g,i[9]=M*y-E,i[2]=-y,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const g=h*p,M=h*y,E=d*p,A=d*y;i[0]=p*v,i[4]=A-g*m,i[8]=E*m+M,i[1]=m,i[5]=h*v,i[9]=-d*v,i[2]=-y*v,i[6]=M*m+E,i[10]=g-A*m}else if(e.order==="XZY"){const g=h*p,M=h*y,E=d*p,A=d*y;i[0]=p*v,i[4]=-m,i[8]=y*v,i[1]=g*m+A,i[5]=h*v,i[9]=M*m-E,i[2]=E*m-M,i[6]=d*v,i[10]=A*m+g}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wb,e,Db)}lookAt(e,i,s){const l=this.elements;return vi.subVectors(e,i),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),ms.crossVectors(s,vi),ms.lengthSq()===0&&(Math.abs(s.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),ms.crossVectors(s,vi)),ms.normalize(),gc.crossVectors(vi,ms),l[0]=ms.x,l[4]=gc.x,l[8]=vi.x,l[1]=ms.y,l[5]=gc.y,l[9]=vi.y,l[2]=ms.z,l[6]=gc.z,l[10]=vi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,h=s[0],d=s[4],p=s[8],y=s[12],v=s[1],m=s[5],g=s[9],M=s[13],E=s[2],A=s[6],S=s[10],x=s[14],I=s[3],O=s[7],U=s[11],z=s[15],P=l[0],N=l[4],F=l[8],D=l[12],R=l[1],G=l[5],at=l[9],tt=l[13],et=l[2],ut=l[6],q=l[10],lt=l[14],H=l[3],ot=l[7],dt=l[11],bt=l[15];return f[0]=h*P+d*R+p*et+y*H,f[4]=h*N+d*G+p*ut+y*ot,f[8]=h*F+d*at+p*q+y*dt,f[12]=h*D+d*tt+p*lt+y*bt,f[1]=v*P+m*R+g*et+M*H,f[5]=v*N+m*G+g*ut+M*ot,f[9]=v*F+m*at+g*q+M*dt,f[13]=v*D+m*tt+g*lt+M*bt,f[2]=E*P+A*R+S*et+x*H,f[6]=E*N+A*G+S*ut+x*ot,f[10]=E*F+A*at+S*q+x*dt,f[14]=E*D+A*tt+S*lt+x*bt,f[3]=I*P+O*R+U*et+z*H,f[7]=I*N+O*G+U*ut+z*ot,f[11]=I*F+O*at+U*q+z*dt,f[15]=I*D+O*tt+U*lt+z*bt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],f=e[12],h=e[1],d=e[5],p=e[9],y=e[13],v=e[2],m=e[6],g=e[10],M=e[14],E=e[3],A=e[7],S=e[11],x=e[15];return E*(+f*p*m-l*y*m-f*d*g+s*y*g+l*d*M-s*p*M)+A*(+i*p*M-i*y*g+f*h*g-l*h*M+l*y*v-f*p*v)+S*(+i*y*m-i*d*M-f*h*m+s*h*M+f*d*v-s*y*v)+x*(-l*d*v-i*p*m+i*d*g+l*h*m-s*h*g+s*p*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],y=e[7],v=e[8],m=e[9],g=e[10],M=e[11],E=e[12],A=e[13],S=e[14],x=e[15],I=m*S*y-A*g*y+A*p*M-d*S*M-m*p*x+d*g*x,O=E*g*y-v*S*y-E*p*M+h*S*M+v*p*x-h*g*x,U=v*A*y-E*m*y+E*d*M-h*A*M-v*d*x+h*m*x,z=E*m*p-v*A*p-E*d*g+h*A*g+v*d*S-h*m*S,P=i*I+s*O+l*U+f*z;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/P;return e[0]=I*N,e[1]=(A*g*f-m*S*f-A*l*M+s*S*M+m*l*x-s*g*x)*N,e[2]=(d*S*f-A*p*f+A*l*y-s*S*y-d*l*x+s*p*x)*N,e[3]=(m*p*f-d*g*f-m*l*y+s*g*y+d*l*M-s*p*M)*N,e[4]=O*N,e[5]=(v*S*f-E*g*f+E*l*M-i*S*M-v*l*x+i*g*x)*N,e[6]=(E*p*f-h*S*f-E*l*y+i*S*y+h*l*x-i*p*x)*N,e[7]=(h*g*f-v*p*f+v*l*y-i*g*y-h*l*M+i*p*M)*N,e[8]=U*N,e[9]=(E*m*f-v*A*f-E*s*M+i*A*M+v*s*x-i*m*x)*N,e[10]=(h*A*f-E*d*f+E*s*y-i*A*y-h*s*x+i*d*x)*N,e[11]=(v*d*f-h*m*f-v*s*y+i*m*y+h*s*M-i*d*M)*N,e[12]=z*N,e[13]=(v*A*l-E*m*l+E*s*g-i*A*g-v*s*S+i*m*S)*N,e[14]=(E*d*l-h*A*l-E*s*p+i*A*p+h*s*S-i*d*S)*N,e[15]=(h*m*l-v*d*l+v*s*p-i*m*p-h*s*g+i*d*g)*N,this}scale(e){const i=this.elements,s=e.x,l=e.y,f=e.z;return i[0]*=s,i[4]*=l,i[8]*=f,i[1]*=s,i[5]*=l,i[9]*=f,i[2]*=s,i[6]*=l,i[10]*=f,i[3]*=s,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),f=1-s,h=e.x,d=e.y,p=e.z,y=f*h,v=f*d;return this.set(y*h+s,y*d-l*p,y*p+l*d,0,y*d+l*p,v*d+s,v*p-l*h,0,y*p-l*d,v*p+l*h,f*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,f,h){return this.set(1,s,f,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,f=i._x,h=i._y,d=i._z,p=i._w,y=f+f,v=h+h,m=d+d,g=f*y,M=f*v,E=f*m,A=h*v,S=h*m,x=d*m,I=p*y,O=p*v,U=p*m,z=s.x,P=s.y,N=s.z;return l[0]=(1-(A+x))*z,l[1]=(M+U)*z,l[2]=(E-O)*z,l[3]=0,l[4]=(M-U)*P,l[5]=(1-(g+x))*P,l[6]=(S+I)*P,l[7]=0,l[8]=(E+O)*N,l[9]=(S-I)*N,l[10]=(1-(g+A))*N,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let f=Jr.set(l[0],l[1],l[2]).length();const h=Jr.set(l[4],l[5],l[6]).length(),d=Jr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(f=-f),e.x=l[12],e.y=l[13],e.z=l[14],Xi.copy(this);const y=1/f,v=1/h,m=1/d;return Xi.elements[0]*=y,Xi.elements[1]*=y,Xi.elements[2]*=y,Xi.elements[4]*=v,Xi.elements[5]*=v,Xi.elements[6]*=v,Xi.elements[8]*=m,Xi.elements[9]*=m,Xi.elements[10]*=m,i.setFromRotationMatrix(Xi),s.x=f,s.y=h,s.z=d,this}makePerspective(e,i,s,l,f,h,d=Oa){const p=this.elements,y=2*f/(i-e),v=2*f/(s-l),m=(i+e)/(i-e),g=(s+l)/(s-l);let M,E;if(d===Oa)M=-(h+f)/(h-f),E=-2*h*f/(h-f);else if(d===Kc)M=-h/(h-f),E=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=y,p[4]=0,p[8]=m,p[12]=0,p[1]=0,p[5]=v,p[9]=g,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,f,h,d=Oa){const p=this.elements,y=1/(i-e),v=1/(s-l),m=1/(h-f),g=(i+e)*y,M=(s+l)*v;let E,A;if(d===Oa)E=(h+f)*m,A=-2*m;else if(d===Kc)E=f*m,A=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*y,p[4]=0,p[8]=0,p[12]=-g,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=A,p[14]=-E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const Jr=new k,Xi=new nn,wb=new k(0,0,0),Db=new k(1,1,1),ms=new k,gc=new k,vi=new k,yy=new nn,xy=new rr;class Ba{constructor(e=0,i=0,s=0,l=Ba.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,f=l[0],h=l[4],d=l[8],p=l[1],y=l[5],v=l[9],m=l[2],g=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(zn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(g,y),this._z=0);break;case"YXZ":this._x=Math.asin(-zn(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(p,y)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(zn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-m,M),this._z=Math.atan2(-h,y)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-zn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(g,M),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-h,y));break;case"YZX":this._z=Math.asin(zn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,y),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-zn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(g,y),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return yy.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yy,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return xy.setFromEuler(this),this.setFromQuaternion(xy,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ba.DEFAULT_ORDER="XYZ";class wm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ub=0;const Sy=new k,$r=new rr,Ca=new nn,_c=new k,Al=new k,Nb=new k,Lb=new rr,My=new k(1,0,0),Ey=new k(0,1,0),Ty=new k(0,0,1),by={type:"added"},Ob={type:"removed"},to={type:"childadded",child:null},Zd={type:"childremoved",child:null};class In extends or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ub++}),this.uuid=Pa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=In.DEFAULT_UP.clone();const e=new k,i=new Ba,s=new rr,l=new k(1,1,1);function f(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new nn},normalMatrix:{value:new ge}}),this.matrix=new nn,this.matrixWorld=new nn,this.matrixAutoUpdate=In.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return $r.setFromAxisAngle(e,i),this.quaternion.multiply($r),this}rotateOnWorldAxis(e,i){return $r.setFromAxisAngle(e,i),this.quaternion.premultiply($r),this}rotateX(e){return this.rotateOnAxis(My,e)}rotateY(e){return this.rotateOnAxis(Ey,e)}rotateZ(e){return this.rotateOnAxis(Ty,e)}translateOnAxis(e,i){return Sy.copy(e).applyQuaternion(this.quaternion),this.position.add(Sy.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(My,e)}translateY(e){return this.translateOnAxis(Ey,e)}translateZ(e){return this.translateOnAxis(Ty,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ca.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?_c.copy(e):_c.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Al.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ca.lookAt(Al,_c,this.up):Ca.lookAt(_c,Al,this.up),this.quaternion.setFromRotationMatrix(Ca),l&&(Ca.extractRotation(l.matrixWorld),$r.setFromRotationMatrix(Ca),this.quaternion.premultiply($r.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(by),to.child=e,this.dispatchEvent(to),to.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(Ob),Zd.child=e,this.dispatchEvent(Zd),Zd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ca.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ca.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ca),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(by),to.child=e,this.dispatchEvent(to),to.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Al,e,Nb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Al,Lb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function f(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let y=0,v=p.length;y<v;y++){const m=p[y];f(e.shapes,m)}else f(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,y=this.material.length;p<y;p++)d.push(f(e.materials,this.material[p]));l.material=d}else l.material=f(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(f(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),y=h(e.textures),v=h(e.images),m=h(e.shapes),g=h(e.skeletons),M=h(e.animations),E=h(e.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),y.length>0&&(s.textures=y),v.length>0&&(s.images=v),m.length>0&&(s.shapes=m),g.length>0&&(s.skeletons=g),M.length>0&&(s.animations=M),E.length>0&&(s.nodes=E)}return s.object=l,s;function h(d){const p=[];for(const y in d){const v=d[y];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}In.DEFAULT_UP=new k(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ki=new k,wa=new k,Kd=new k,Da=new k,eo=new k,no=new k,Ay=new k,Qd=new k,Jd=new k,$d=new k,tp=new on,ep=new on,np=new on;class Si{constructor(e=new k,i=new k,s=new k){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),ki.subVectors(e,i),l.cross(ki);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(e,i,s,l,f){ki.subVectors(l,i),wa.subVectors(s,i),Kd.subVectors(e,i);const h=ki.dot(ki),d=ki.dot(wa),p=ki.dot(Kd),y=wa.dot(wa),v=wa.dot(Kd),m=h*y-d*d;if(m===0)return f.set(0,0,0),null;const g=1/m,M=(y*p-d*v)*g,E=(h*v-d*p)*g;return f.set(1-M-E,E,M)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,Da)===null?!1:Da.x>=0&&Da.y>=0&&Da.x+Da.y<=1}static getInterpolation(e,i,s,l,f,h,d,p){return this.getBarycoord(e,i,s,l,Da)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,Da.x),p.addScaledVector(h,Da.y),p.addScaledVector(d,Da.z),p)}static getInterpolatedAttribute(e,i,s,l,f,h){return tp.setScalar(0),ep.setScalar(0),np.setScalar(0),tp.fromBufferAttribute(e,i),ep.fromBufferAttribute(e,s),np.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(tp,f.x),h.addScaledVector(ep,f.y),h.addScaledVector(np,f.z),h}static isFrontFacing(e,i,s,l){return ki.subVectors(s,i),wa.subVectors(e,i),ki.cross(wa).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ki.subVectors(this.c,this.b),wa.subVectors(this.a,this.b),ki.cross(wa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Si.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,f){return Si.getInterpolation(e,this.a,this.b,this.c,i,s,l,f)}containsPoint(e){return Si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,f=this.c;let h,d;eo.subVectors(l,s),no.subVectors(f,s),Qd.subVectors(e,s);const p=eo.dot(Qd),y=no.dot(Qd);if(p<=0&&y<=0)return i.copy(s);Jd.subVectors(e,l);const v=eo.dot(Jd),m=no.dot(Jd);if(v>=0&&m<=v)return i.copy(l);const g=p*m-v*y;if(g<=0&&p>=0&&v<=0)return h=p/(p-v),i.copy(s).addScaledVector(eo,h);$d.subVectors(e,f);const M=eo.dot($d),E=no.dot($d);if(E>=0&&M<=E)return i.copy(f);const A=M*y-p*E;if(A<=0&&y>=0&&E<=0)return d=y/(y-E),i.copy(s).addScaledVector(no,d);const S=v*E-M*m;if(S<=0&&m-v>=0&&M-E>=0)return Ay.subVectors(f,l),d=(m-v)/(m-v+(M-E)),i.copy(l).addScaledVector(Ay,d);const x=1/(S+A+g);return h=A*x,d=g*x,i.copy(s).addScaledVector(eo,h).addScaledVector(no,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Wx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},vc={h:0,s:0,l:0};function ip(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Ce{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=qn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Le.toWorkingColorSpace(this,i),this}setRGB(e,i,s,l=Le.workingColorSpace){return this.r=e,this.g=i,this.b=s,Le.toWorkingColorSpace(this,l),this}setHSL(e,i,s,l=Le.workingColorSpace){if(e=Cm(e,1),i=zn(i,0,1),s=zn(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,h=2*s-f;this.r=ip(h,f,e+1/3),this.g=ip(h,f,e),this.b=ip(h,f,e-1/3)}return Le.toWorkingColorSpace(this,l),this}setStyle(e,i=qn){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=l[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=qn){const s=Wx[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=za(e.r),this.g=za(e.g),this.b=za(e.b),this}copyLinearToSRGB(e){return this.r=xo(e.r),this.g=xo(e.g),this.b=xo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qn){return Le.fromWorkingColorSpace(On.copy(this),e),Math.round(zn(On.r*255,0,255))*65536+Math.round(zn(On.g*255,0,255))*256+Math.round(zn(On.b*255,0,255))}getHexString(e=qn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Le.workingColorSpace){Le.fromWorkingColorSpace(On.copy(this),i);const s=On.r,l=On.g,f=On.b,h=Math.max(s,l,f),d=Math.min(s,l,f);let p,y;const v=(d+h)/2;if(d===h)p=0,y=0;else{const m=h-d;switch(y=v<=.5?m/(h+d):m/(2-h-d),h){case s:p=(l-f)/m+(l<f?6:0);break;case l:p=(f-s)/m+2;break;case f:p=(s-l)/m+4;break}p/=6}return e.h=p,e.s=y,e.l=v,e}getRGB(e,i=Le.workingColorSpace){return Le.fromWorkingColorSpace(On.copy(this),i),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=qn){Le.fromWorkingColorSpace(On.copy(this),e);const i=On.r,s=On.g,l=On.b;return e!==qn?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(gs),this.setHSL(gs.h+e,gs.s+i,gs.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(gs),e.getHSL(vc);const s=Pl(gs.h,vc.h,i),l=Pl(gs.s,vc.s,i),f=Pl(gs.l,vc.l,i);return this.setHSL(s,l,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,f=e.elements;return this.r=f[0]*i+f[3]*s+f[6]*l,this.g=f[1]*i+f[4]*s+f[7]*l,this.b=f[2]*i+f[5]*s+f[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const On=new Ce;Ce.NAMES=Wx;let Pb=0;class wo extends or{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pb++}),this.uuid=Pa(),this.name="",this.blending=_o,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ap,this.blendDst=Rp,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=So,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uy,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jr,this.stencilZFail=jr,this.stencilZPass=jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==_o&&(s.blending=this.blending),this.side!==Ts&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Ap&&(s.blendSrc=this.blendSrc),this.blendDst!==Rp&&(s.blendDst=this.blendDst),this.blendEquation!==tr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==So&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uy&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==jr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==jr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==jr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(f){const h=[];for(const d in f){const p=f[d];delete p.metadata,h.push(p)}return h}if(i){const f=l(e.textures),h=l(e.images);f.length>0&&(s.textures=f),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let f=0;f!==l;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Hl extends wo{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ba,this.combine=Nx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const hn=new k,yc=new re;class Zi{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=fm,this.updateRanges=[],this.gpuType=La,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)yc.fromBufferAttribute(this,i),yc.applyMatrix3(e),this.setXY(i,yc.x,yc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.applyMatrix3(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.applyMatrix4(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.applyNormalMatrix(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)hn.fromBufferAttribute(this,i),hn.transformDirection(e),this.setXYZ(i,hn.x,hn.y,hn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=qi(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Xe(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=qi(i,this.array)),i}setX(e,i){return this.normalized&&(i=Xe(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=qi(i,this.array)),i}setY(e,i){return this.normalized&&(i=Xe(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=qi(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Xe(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=qi(i,this.array)),i}setW(e,i){return this.normalized&&(i=Xe(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Xe(i,this.array),s=Xe(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=Xe(i,this.array),s=Xe(s,this.array),l=Xe(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,f){return e*=this.itemSize,this.normalized&&(i=Xe(i,this.array),s=Xe(s,this.array),l=Xe(l,this.array),f=Xe(f,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fm&&(e.usage=this.usage),e}}class Zx extends Zi{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class Kx extends Zi{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class Zn extends Zi{constructor(e,i,s){super(new Float32Array(e),i,s)}}let zb=0;const Oi=new nn,ap=new In,io=new k,yi=new Co,Rl=new Co,Mn=new k;class Pi extends or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zb++}),this.uuid=Pa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yx(e)?Kx:Zx)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new ge().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Oi.makeRotationFromQuaternion(e),this.applyMatrix4(Oi),this}rotateX(e){return Oi.makeRotationX(e),this.applyMatrix4(Oi),this}rotateY(e){return Oi.makeRotationY(e),this.applyMatrix4(Oi),this}rotateZ(e){return Oi.makeRotationZ(e),this.applyMatrix4(Oi),this}translate(e,i,s){return Oi.makeTranslation(e,i,s),this.applyMatrix4(Oi),this}scale(e,i,s){return Oi.makeScale(e,i,s),this.applyMatrix4(Oi),this}lookAt(e){return ap.lookAt(e),ap.updateMatrix(),this.applyMatrix4(ap.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(io).negate(),this.translate(io.x,io.y,io.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,f=e.length;l<f;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Zn(s,3))}else{for(let s=0,l=i.count;s<l;s++){const f=e[s];i.setXYZ(s,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Co);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const f=i[s];yi.setFromBufferAttribute(f),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,yi.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sf);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const s=this.boundingSphere.center;if(yi.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];Rl.setFromBufferAttribute(d),this.morphTargetsRelative?(Mn.addVectors(yi.min,Rl.min),yi.expandByPoint(Mn),Mn.addVectors(yi.max,Rl.max),yi.expandByPoint(Mn)):(yi.expandByPoint(Rl.min),yi.expandByPoint(Rl.max))}yi.getCenter(s);let l=0;for(let f=0,h=e.count;f<h;f++)Mn.fromBufferAttribute(e,f),l=Math.max(l,s.distanceToSquared(Mn));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],p=this.morphTargetsRelative;for(let y=0,v=d.count;y<v;y++)Mn.fromBufferAttribute(d,y),p&&(io.fromBufferAttribute(e,y),Mn.add(io)),l=Math.max(l,s.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zi(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let F=0;F<s.count;F++)d[F]=new k,p[F]=new k;const y=new k,v=new k,m=new k,g=new re,M=new re,E=new re,A=new k,S=new k;function x(F,D,R){y.fromBufferAttribute(s,F),v.fromBufferAttribute(s,D),m.fromBufferAttribute(s,R),g.fromBufferAttribute(f,F),M.fromBufferAttribute(f,D),E.fromBufferAttribute(f,R),v.sub(y),m.sub(y),M.sub(g),E.sub(g);const G=1/(M.x*E.y-E.x*M.y);isFinite(G)&&(A.copy(v).multiplyScalar(E.y).addScaledVector(m,-M.y).multiplyScalar(G),S.copy(m).multiplyScalar(M.x).addScaledVector(v,-E.x).multiplyScalar(G),d[F].add(A),d[D].add(A),d[R].add(A),p[F].add(S),p[D].add(S),p[R].add(S))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let F=0,D=I.length;F<D;++F){const R=I[F],G=R.start,at=R.count;for(let tt=G,et=G+at;tt<et;tt+=3)x(e.getX(tt+0),e.getX(tt+1),e.getX(tt+2))}const O=new k,U=new k,z=new k,P=new k;function N(F){z.fromBufferAttribute(l,F),P.copy(z);const D=d[F];O.copy(D),O.sub(z.multiplyScalar(z.dot(D))).normalize(),U.crossVectors(P,D);const G=U.dot(p[F])<0?-1:1;h.setXYZW(F,O.x,O.y,O.z,G)}for(let F=0,D=I.length;F<D;++F){const R=I[F],G=R.start,at=R.count;for(let tt=G,et=G+at;tt<et;tt+=3)N(e.getX(tt+0)),N(e.getX(tt+1)),N(e.getX(tt+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Zi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let g=0,M=s.count;g<M;g++)s.setXYZ(g,0,0,0);const l=new k,f=new k,h=new k,d=new k,p=new k,y=new k,v=new k,m=new k;if(e)for(let g=0,M=e.count;g<M;g+=3){const E=e.getX(g+0),A=e.getX(g+1),S=e.getX(g+2);l.fromBufferAttribute(i,E),f.fromBufferAttribute(i,A),h.fromBufferAttribute(i,S),v.subVectors(h,f),m.subVectors(l,f),v.cross(m),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,A),y.fromBufferAttribute(s,S),d.add(v),p.add(v),y.add(v),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(A,p.x,p.y,p.z),s.setXYZ(S,y.x,y.y,y.z)}else for(let g=0,M=i.count;g<M;g+=3)l.fromBufferAttribute(i,g+0),f.fromBufferAttribute(i,g+1),h.fromBufferAttribute(i,g+2),v.subVectors(h,f),m.subVectors(l,f),v.cross(m),s.setXYZ(g+0,v.x,v.y,v.z),s.setXYZ(g+1,v.x,v.y,v.z),s.setXYZ(g+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Mn.fromBufferAttribute(e,i),Mn.normalize(),e.setXYZ(i,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(d,p){const y=d.array,v=d.itemSize,m=d.normalized,g=new y.constructor(p.length*v);let M=0,E=0;for(let A=0,S=p.length;A<S;A++){d.isInterleavedBufferAttribute?M=p[A]*d.data.stride+d.offset:M=p[A]*v;for(let x=0;x<v;x++)g[E++]=y[M++]}return new Zi(g,v,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Pi,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],y=e(p,s);i.setAttribute(d,y)}const f=this.morphAttributes;for(const d in f){const p=[],y=f[d];for(let v=0,m=y.length;v<m;v++){const g=y[v],M=e(g,s);p.push(M)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const y=h[d];i.addGroup(y.start,y.count,y.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const y in p)p[y]!==void 0&&(e[y]=p[y]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const y=s[p];e.data.attributes[p]=y.toJSON(e.data)}const l={};let f=!1;for(const p in this.morphAttributes){const y=this.morphAttributes[p],v=[];for(let m=0,g=y.length;m<g;m++){const M=y[m];v.push(M.toJSON(e.data))}v.length>0&&(l[p]=v,f=!0)}f&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(i));const l=e.attributes;for(const y in l){const v=l[y];this.setAttribute(y,v.clone(i))}const f=e.morphAttributes;for(const y in f){const v=[],m=f[y];for(let g=0,M=m.length;g<M;g++)v.push(m[g].clone(i));this.morphAttributes[y]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let y=0,v=h.length;y<v;y++){const m=h[y];this.addGroup(m.start,m.count,m.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ry=new nn,Zs=new rf,xc=new sf,Cy=new k,Sc=new k,Mc=new k,Ec=new k,sp=new k,Tc=new k,wy=new k,bc=new k;class Mi extends In{constructor(e=new Pi,i=new Hl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,f=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(f&&d){Tc.set(0,0,0);for(let p=0,y=f.length;p<y;p++){const v=d[p],m=f[p];v!==0&&(sp.fromBufferAttribute(m,e),h?Tc.addScaledVector(sp,v):Tc.addScaledVector(sp.sub(i),v))}i.add(Tc)}return i}raycast(e,i){const s=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),xc.copy(s.boundingSphere),xc.applyMatrix4(f),Zs.copy(e.ray).recast(e.near),!(xc.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(xc,Cy)===null||Zs.origin.distanceToSquared(Cy)>(e.far-e.near)**2))&&(Ry.copy(f).invert(),Zs.copy(e.ray).applyMatrix4(Ry),!(s.boundingBox!==null&&Zs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Zs)))}_computeIntersections(e,i,s){let l;const f=this.geometry,h=this.material,d=f.index,p=f.attributes.position,y=f.attributes.uv,v=f.attributes.uv1,m=f.attributes.normal,g=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,A=g.length;E<A;E++){const S=g[E],x=h[S.materialIndex],I=Math.max(S.start,M.start),O=Math.min(d.count,Math.min(S.start+S.count,M.start+M.count));for(let U=I,z=O;U<z;U+=3){const P=d.getX(U),N=d.getX(U+1),F=d.getX(U+2);l=Ac(this,x,e,s,y,v,m,P,N,F),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const E=Math.max(0,M.start),A=Math.min(d.count,M.start+M.count);for(let S=E,x=A;S<x;S+=3){const I=d.getX(S),O=d.getX(S+1),U=d.getX(S+2);l=Ac(this,h,e,s,y,v,m,I,O,U),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let E=0,A=g.length;E<A;E++){const S=g[E],x=h[S.materialIndex],I=Math.max(S.start,M.start),O=Math.min(p.count,Math.min(S.start+S.count,M.start+M.count));for(let U=I,z=O;U<z;U+=3){const P=U,N=U+1,F=U+2;l=Ac(this,x,e,s,y,v,m,P,N,F),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const E=Math.max(0,M.start),A=Math.min(p.count,M.start+M.count);for(let S=E,x=A;S<x;S+=3){const I=S,O=S+1,U=S+2;l=Ac(this,h,e,s,y,v,m,I,O,U),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function Ib(o,e,i,s,l,f,h,d){let p;if(e.side===ai?p=s.intersectTriangle(h,f,l,!0,d):p=s.intersectTriangle(l,f,h,e.side===Ts,d),p===null)return null;bc.copy(d),bc.applyMatrix4(o.matrixWorld);const y=i.ray.origin.distanceTo(bc);return y<i.near||y>i.far?null:{distance:y,point:bc.clone(),object:o}}function Ac(o,e,i,s,l,f,h,d,p,y){o.getVertexPosition(d,Sc),o.getVertexPosition(p,Mc),o.getVertexPosition(y,Ec);const v=Ib(o,e,i,s,Sc,Mc,Ec,wy);if(v){const m=new k;Si.getBarycoord(wy,Sc,Mc,Ec,m),l&&(v.uv=Si.getInterpolatedAttribute(l,d,p,y,m,new re)),f&&(v.uv1=Si.getInterpolatedAttribute(f,d,p,y,m,new re)),h&&(v.normal=Si.getInterpolatedAttribute(h,d,p,y,m,new k),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const g={a:d,b:p,c:y,normal:new k,materialIndex:0};Si.getNormal(Sc,Mc,Ec,g.normal),v.face=g,v.barycoord=m}return v}class Do extends Pi{constructor(e=1,i=1,s=1,l=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:f,depthSegments:h};const d=this;l=Math.floor(l),f=Math.floor(f),h=Math.floor(h);const p=[],y=[],v=[],m=[];let g=0,M=0;E("z","y","x",-1,-1,s,i,e,h,f,0),E("z","y","x",1,-1,s,i,-e,h,f,1),E("x","z","y",1,1,e,s,i,l,h,2),E("x","z","y",1,-1,e,s,-i,l,h,3),E("x","y","z",1,-1,e,i,s,l,f,4),E("x","y","z",-1,-1,e,i,-s,l,f,5),this.setIndex(p),this.setAttribute("position",new Zn(y,3)),this.setAttribute("normal",new Zn(v,3)),this.setAttribute("uv",new Zn(m,2));function E(A,S,x,I,O,U,z,P,N,F,D){const R=U/N,G=z/F,at=U/2,tt=z/2,et=P/2,ut=N+1,q=F+1;let lt=0,H=0;const ot=new k;for(let dt=0;dt<q;dt++){const bt=dt*G-tt;for(let It=0;It<ut;It++){const se=It*R-at;ot[A]=se*I,ot[S]=bt*O,ot[x]=et,y.push(ot.x,ot.y,ot.z),ot[A]=0,ot[S]=0,ot[x]=P>0?1:-1,v.push(ot.x,ot.y,ot.z),m.push(It/N),m.push(1-dt/F),lt+=1}}for(let dt=0;dt<F;dt++)for(let bt=0;bt<N;bt++){const It=g+bt+ut*dt,se=g+bt+ut*(dt+1),C=g+(bt+1)+ut*(dt+1),Y=g+(bt+1)+ut*dt;p.push(It,se,Y),p.push(se,C,Y),H+=6}d.addGroup(M,H,D),M+=H,g+=lt}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Do(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ao(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function Yn(o){const e={};for(let i=0;i<o.length;i++){const s=Ao(o[i]);for(const l in s)e[l]=s[l]}return e}function Bb(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Qx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Le.workingColorSpace}const Fb={clone:Ao,merge:Yn};var Hb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bs extends wo{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hb,this.fragmentShader=Gb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ao(e.uniforms),this.uniformsGroups=Bb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class Jx extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nn,this.projectionMatrix=new nn,this.projectionMatrixInverse=new nn,this.coordinateSystem=Oa}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const _s=new k,Dy=new re,Uy=new re;class jn extends Jx{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Fl*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(yo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fl*2*Math.atan(Math.tan(yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_s.x,_s.y).multiplyScalar(-e/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(_s.x,_s.y).multiplyScalar(-e/_s.z)}getViewSize(e,i){return this.getViewBounds(e,Dy,Uy),i.subVectors(Uy,Dy)}setViewOffset(e,i,s,l,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(yo*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,f=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,y=h.fullHeight;f+=h.offsetX*l/p,i-=h.offsetY*s/y,l*=h.width/p,s*=h.height/y}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const ao=-90,so=1;class Vb extends In{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new jn(ao,so,e,i);l.layers=this.layers,this.add(l);const f=new jn(ao,so,e,i);f.layers=this.layers,this.add(f);const h=new jn(ao,so,e,i);h.layers=this.layers,this.add(h);const d=new jn(ao,so,e,i);d.layers=this.layers,this.add(d);const p=new jn(ao,so,e,i);p.layers=this.layers,this.add(p);const y=new jn(ao,so,e,i);y.layers=this.layers,this.add(y)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,f,h,d,p]=i;for(const y of i)this.remove(y);if(e===Oa)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Kc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const y of i)this.add(y),y.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,p,y,v]=this.children,m=e.getRenderTarget(),g=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const A=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,f),e.setRenderTarget(s,1,l),e.render(i,h),e.setRenderTarget(s,2,l),e.render(i,d),e.setRenderTarget(s,3,l),e.render(i,p),e.setRenderTarget(s,4,l),e.render(i,y),s.texture.generateMipmaps=A,e.setRenderTarget(s,5,l),e.render(i,v),e.setRenderTarget(m,g,M),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class $x extends Wn{constructor(e,i,s,l,f,h,d,p,y,v){e=e!==void 0?e:[],i=i!==void 0?i:Mo,super(e,i,s,l,f,h,d,p,y,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Xb extends sr{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new $x(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:ua}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Do(5,5,5),f=new bs({name:"CubemapFromEquirect",uniforms:Ao(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ai,blending:Ms});f.uniforms.tEquirect.value=i;const h=new Mi(l,f),d=i.minFilter;return i.minFilter===ir&&(i.minFilter=ua),new Vb(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i,s,l){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(f)}}const rp=new k,kb=new k,Yb=new ge;class vs{constructor(e=new k(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=rp.subVectors(s,i).cross(kb.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(rp),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/l;return f<0||f>1?null:i.copy(e.start).addScaledVector(s,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||Yb.getNormalMatrix(e),l=this.coplanarPoint(rp).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ks=new sf,Rc=new k;class tS{constructor(e=new vs,i=new vs,s=new vs,l=new vs,f=new vs,h=new vs){this.planes=[e,i,s,l,f,h]}set(e,i,s,l,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Oa){const s=this.planes,l=e.elements,f=l[0],h=l[1],d=l[2],p=l[3],y=l[4],v=l[5],m=l[6],g=l[7],M=l[8],E=l[9],A=l[10],S=l[11],x=l[12],I=l[13],O=l[14],U=l[15];if(s[0].setComponents(p-f,g-y,S-M,U-x).normalize(),s[1].setComponents(p+f,g+y,S+M,U+x).normalize(),s[2].setComponents(p+h,g+v,S+E,U+I).normalize(),s[3].setComponents(p-h,g-v,S-E,U-I).normalize(),s[4].setComponents(p-d,g-m,S-A,U-O).normalize(),i===Oa)s[5].setComponents(p+d,g+m,S+A,U+O).normalize();else if(i===Kc)s[5].setComponents(d,m,A,O).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Ks.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(e){return Ks.center.set(0,0,0),Ks.radius=.7071067811865476,Ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Rc.x=l.normal.x>0?e.max.x:e.min.x,Rc.y=l.normal.y>0?e.max.y:e.min.y,Rc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Rc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function eS(){let o=null,e=!1,i=null,s=null;function l(f,h){i(f,h),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function qb(o){const e=new WeakMap;function i(d,p){const y=d.array,v=d.usage,m=y.byteLength,g=o.createBuffer();o.bindBuffer(p,g),o.bufferData(p,y,v),d.onUploadCallback();let M;if(y instanceof Float32Array)M=o.FLOAT;else if(y instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(y instanceof Int16Array)M=o.SHORT;else if(y instanceof Uint32Array)M=o.UNSIGNED_INT;else if(y instanceof Int32Array)M=o.INT;else if(y instanceof Int8Array)M=o.BYTE;else if(y instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(y instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+y);return{buffer:g,type:M,bytesPerElement:y.BYTES_PER_ELEMENT,version:d.version,size:m}}function s(d,p,y){const v=p.array,m=p.updateRanges;if(o.bindBuffer(y,d),m.length===0)o.bufferSubData(y,0,v);else{m.sort((M,E)=>M.start-E.start);let g=0;for(let M=1;M<m.length;M++){const E=m[g],A=m[M];A.start<=E.start+E.count+1?E.count=Math.max(E.count,A.start+A.count-E.start):(++g,m[g]=A)}m.length=g+1;for(let M=0,E=m.length;M<E;M++){const A=m[M];o.bufferSubData(y,A.start*v.BYTES_PER_ELEMENT,v,A.start,A.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const y=e.get(d);if(y===void 0)e.set(d,i(d,p));else if(y.version<d.version){if(y.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(y.buffer,d,p),y.version=d.version}}return{get:l,remove:f,update:h}}class Vl extends Pi{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const f=e/2,h=i/2,d=Math.floor(s),p=Math.floor(l),y=d+1,v=p+1,m=e/d,g=i/p,M=[],E=[],A=[],S=[];for(let x=0;x<v;x++){const I=x*g-h;for(let O=0;O<y;O++){const U=O*m-f;E.push(U,-I,0),A.push(0,0,1),S.push(O/d),S.push(1-x/p)}}for(let x=0;x<p;x++)for(let I=0;I<d;I++){const O=I+y*x,U=I+y*(x+1),z=I+1+y*(x+1),P=I+1+y*x;M.push(O,U,P),M.push(U,z,P)}this.setIndex(M),this.setAttribute("position",new Zn(E,3)),this.setAttribute("normal",new Zn(A,3)),this.setAttribute("uv",new Zn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vl(e.width,e.height,e.widthSegments,e.heightSegments)}}var jb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wb=`#ifdef USE_ALPHAHASH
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
#endif`,Zb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$b=`#ifdef USE_AOMAP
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
#endif`,t1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e1=`#ifdef USE_BATCHING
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
#endif`,n1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,i1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,r1=`#ifdef USE_IRIDESCENCE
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
#endif`,o1=`#ifdef USE_BUMPMAP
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
#endif`,l1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,d1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,p1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,m1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,g1=`#define PI 3.141592653589793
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
} // validated`,_1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,v1=`vec3 transformedNormal = objectNormal;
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
#endif`,y1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E1="gl_FragColor = linearToOutputTexel( gl_FragColor );",T1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,b1=`#ifdef USE_ENVMAP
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
#endif`,A1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,R1=`#ifdef USE_ENVMAP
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
#endif`,C1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,w1=`#ifdef USE_ENVMAP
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
#endif`,D1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,N1=`#ifdef USE_FOG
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
#endif`,O1=`#ifdef USE_GRADIENTMAP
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
}`,P1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B1=`uniform bool receiveShadow;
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
#endif`,F1=`#ifdef USE_ENVMAP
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
#endif`,H1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,k1=`PhysicalMaterial material;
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
#endif`,Y1=`struct PhysicalMaterial {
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
}`,q1=`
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
#endif`,j1=`#if defined( RE_IndirectDiffuse )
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
#endif`,W1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Z1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nA=`#if defined( USE_POINTS_UV )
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
#endif`,iA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,aA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,oA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lA=`#ifdef USE_MORPHTARGETS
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
#endif`,uA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mA=`#ifdef USE_NORMALMAP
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
#endif`,gA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_A=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,SA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,MA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,EA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,TA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,AA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,RA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,CA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,DA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,UA=`float getShadowMask() {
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
}`,NA=`#ifdef USE_SKINNING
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
#endif`,OA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,PA=`#ifdef USE_SKINNING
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
#endif`,zA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,IA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,BA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,FA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,HA=`#ifdef USE_TRANSMISSION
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
#endif`,GA=`#ifdef USE_TRANSMISSION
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
#endif`,VA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,YA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jA=`uniform sampler2D t2D;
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
}`,WA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,KA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,QA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JA=`#include <common>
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
}`,$A=`#if DEPTH_PACKING == 3200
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
}`,tR=`#define DISTANCE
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
}`,eR=`#define DISTANCE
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
}`,nR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aR=`uniform float scale;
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
}`,sR=`uniform vec3 diffuse;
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
}`,rR=`#include <common>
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
}`,oR=`uniform vec3 diffuse;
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
}`,lR=`#define LAMBERT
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
}`,uR=`#define LAMBERT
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
}`,cR=`#define MATCAP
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
}`,fR=`#define MATCAP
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
}`,hR=`#define NORMAL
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
}`,dR=`#define NORMAL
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
}`,pR=`#define PHONG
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
}`,mR=`#define PHONG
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
}`,gR=`#define STANDARD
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
}`,_R=`#define STANDARD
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
}`,vR=`#define TOON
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
}`,yR=`#define TOON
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
}`,xR=`uniform float size;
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
}`,SR=`uniform vec3 diffuse;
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
}`,MR=`#include <common>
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
}`,ER=`uniform vec3 color;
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
}`,TR=`uniform float rotation;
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
}`,bR=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:jb,alphahash_pars_fragment:Wb,alphamap_fragment:Zb,alphamap_pars_fragment:Kb,alphatest_fragment:Qb,alphatest_pars_fragment:Jb,aomap_fragment:$b,aomap_pars_fragment:t1,batching_pars_vertex:e1,batching_vertex:n1,begin_vertex:i1,beginnormal_vertex:a1,bsdfs:s1,iridescence_fragment:r1,bumpmap_pars_fragment:o1,clipping_planes_fragment:l1,clipping_planes_pars_fragment:u1,clipping_planes_pars_vertex:c1,clipping_planes_vertex:f1,color_fragment:h1,color_pars_fragment:d1,color_pars_vertex:p1,color_vertex:m1,common:g1,cube_uv_reflection_fragment:_1,defaultnormal_vertex:v1,displacementmap_pars_vertex:y1,displacementmap_vertex:x1,emissivemap_fragment:S1,emissivemap_pars_fragment:M1,colorspace_fragment:E1,colorspace_pars_fragment:T1,envmap_fragment:b1,envmap_common_pars_fragment:A1,envmap_pars_fragment:R1,envmap_pars_vertex:C1,envmap_physical_pars_fragment:F1,envmap_vertex:w1,fog_vertex:D1,fog_pars_vertex:U1,fog_fragment:N1,fog_pars_fragment:L1,gradientmap_pars_fragment:O1,lightmap_pars_fragment:P1,lights_lambert_fragment:z1,lights_lambert_pars_fragment:I1,lights_pars_begin:B1,lights_toon_fragment:H1,lights_toon_pars_fragment:G1,lights_phong_fragment:V1,lights_phong_pars_fragment:X1,lights_physical_fragment:k1,lights_physical_pars_fragment:Y1,lights_fragment_begin:q1,lights_fragment_maps:j1,lights_fragment_end:W1,logdepthbuf_fragment:Z1,logdepthbuf_pars_fragment:K1,logdepthbuf_pars_vertex:Q1,logdepthbuf_vertex:J1,map_fragment:$1,map_pars_fragment:tA,map_particle_fragment:eA,map_particle_pars_fragment:nA,metalnessmap_fragment:iA,metalnessmap_pars_fragment:aA,morphinstance_vertex:sA,morphcolor_vertex:rA,morphnormal_vertex:oA,morphtarget_pars_vertex:lA,morphtarget_vertex:uA,normal_fragment_begin:cA,normal_fragment_maps:fA,normal_pars_fragment:hA,normal_pars_vertex:dA,normal_vertex:pA,normalmap_pars_fragment:mA,clearcoat_normal_fragment_begin:gA,clearcoat_normal_fragment_maps:_A,clearcoat_pars_fragment:vA,iridescence_pars_fragment:yA,opaque_fragment:xA,packing:SA,premultiplied_alpha_fragment:MA,project_vertex:EA,dithering_fragment:TA,dithering_pars_fragment:bA,roughnessmap_fragment:AA,roughnessmap_pars_fragment:RA,shadowmap_pars_fragment:CA,shadowmap_pars_vertex:wA,shadowmap_vertex:DA,shadowmask_pars_fragment:UA,skinbase_vertex:NA,skinning_pars_vertex:LA,skinning_vertex:OA,skinnormal_vertex:PA,specularmap_fragment:zA,specularmap_pars_fragment:IA,tonemapping_fragment:BA,tonemapping_pars_fragment:FA,transmission_fragment:HA,transmission_pars_fragment:GA,uv_pars_fragment:VA,uv_pars_vertex:XA,uv_vertex:kA,worldpos_vertex:YA,background_vert:qA,background_frag:jA,backgroundCube_vert:WA,backgroundCube_frag:ZA,cube_vert:KA,cube_frag:QA,depth_vert:JA,depth_frag:$A,distanceRGBA_vert:tR,distanceRGBA_frag:eR,equirect_vert:nR,equirect_frag:iR,linedashed_vert:aR,linedashed_frag:sR,meshbasic_vert:rR,meshbasic_frag:oR,meshlambert_vert:lR,meshlambert_frag:uR,meshmatcap_vert:cR,meshmatcap_frag:fR,meshnormal_vert:hR,meshnormal_frag:dR,meshphong_vert:pR,meshphong_frag:mR,meshphysical_vert:gR,meshphysical_frag:_R,meshtoon_vert:vR,meshtoon_frag:yR,points_vert:xR,points_frag:SR,shadow_vert:MR,shadow_frag:ER,sprite_vert:TR,sprite_frag:bR},Ht={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},la={basic:{uniforms:Yn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Yn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Ce(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Yn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Yn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Yn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new Ce(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Yn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Yn([Ht.points,Ht.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Yn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Yn([Ht.common,Ht.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Yn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Yn([Ht.sprite,Ht.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:Yn([Ht.common,Ht.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:Yn([Ht.lights,Ht.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};la.physical={uniforms:Yn([la.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const Cc={r:0,b:0,g:0},Qs=new Ba,AR=new nn;function RR(o,e,i,s,l,f,h){const d=new Ce(0);let p=f===!0?0:1,y,v,m=null,g=0,M=null;function E(I){let O=I.isScene===!0?I.background:null;return O&&O.isTexture&&(O=(I.backgroundBlurriness>0?i:e).get(O)),O}function A(I){let O=!1;const U=E(I);U===null?x(d,p):U&&U.isColor&&(x(U,1),O=!0);const z=o.xr.getEnvironmentBlendMode();z==="additive"?s.buffers.color.setClear(0,0,0,1,h):z==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||O)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(I,O){const U=E(O);U&&(U.isCubeTexture||U.mapping===nf)?(v===void 0&&(v=new Mi(new Do(1,1,1),new bs({name:"BackgroundCubeMaterial",uniforms:Ao(la.backgroundCube.uniforms),vertexShader:la.backgroundCube.vertexShader,fragmentShader:la.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(z,P,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),Qs.copy(O.backgroundRotation),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),v.material.uniforms.envMap.value=U,v.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(AR.makeRotationFromEuler(Qs)),v.material.toneMapped=Le.getTransfer(U.colorSpace)!==qe,(m!==U||g!==U.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,m=U,g=U.version,M=o.toneMapping),v.layers.enableAll(),I.unshift(v,v.geometry,v.material,0,0,null)):U&&U.isTexture&&(y===void 0&&(y=new Mi(new Vl(2,2),new bs({name:"BackgroundMaterial",uniforms:Ao(la.background.uniforms),vertexShader:la.background.vertexShader,fragmentShader:la.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1})),y.geometry.deleteAttribute("normal"),Object.defineProperty(y.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(y)),y.material.uniforms.t2D.value=U,y.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,y.material.toneMapped=Le.getTransfer(U.colorSpace)!==qe,U.matrixAutoUpdate===!0&&U.updateMatrix(),y.material.uniforms.uvTransform.value.copy(U.matrix),(m!==U||g!==U.version||M!==o.toneMapping)&&(y.material.needsUpdate=!0,m=U,g=U.version,M=o.toneMapping),y.layers.enableAll(),I.unshift(y,y.geometry,y.material,0,0,null))}function x(I,O){I.getRGB(Cc,Qx(o)),s.buffers.color.setClear(Cc.r,Cc.g,Cc.b,O,h)}return{getClearColor:function(){return d},setClearColor:function(I,O=1){d.set(I),p=O,x(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(I){p=I,x(d,p)},render:A,addToRenderList:S}}function CR(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=g(null);let f=l,h=!1;function d(R,G,at,tt,et){let ut=!1;const q=m(tt,at,G);f!==q&&(f=q,y(f.object)),ut=M(R,tt,at,et),ut&&E(R,tt,at,et),et!==null&&e.update(et,o.ELEMENT_ARRAY_BUFFER),(ut||h)&&(h=!1,U(R,G,at,tt),et!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(et).buffer))}function p(){return o.createVertexArray()}function y(R){return o.bindVertexArray(R)}function v(R){return o.deleteVertexArray(R)}function m(R,G,at){const tt=at.wireframe===!0;let et=s[R.id];et===void 0&&(et={},s[R.id]=et);let ut=et[G.id];ut===void 0&&(ut={},et[G.id]=ut);let q=ut[tt];return q===void 0&&(q=g(p()),ut[tt]=q),q}function g(R){const G=[],at=[],tt=[];for(let et=0;et<i;et++)G[et]=0,at[et]=0,tt[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:at,attributeDivisors:tt,object:R,attributes:{},index:null}}function M(R,G,at,tt){const et=f.attributes,ut=G.attributes;let q=0;const lt=at.getAttributes();for(const H in lt)if(lt[H].location>=0){const dt=et[H];let bt=ut[H];if(bt===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&(bt=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&(bt=R.instanceColor)),dt===void 0||dt.attribute!==bt||bt&&dt.data!==bt.data)return!0;q++}return f.attributesNum!==q||f.index!==tt}function E(R,G,at,tt){const et={},ut=G.attributes;let q=0;const lt=at.getAttributes();for(const H in lt)if(lt[H].location>=0){let dt=ut[H];dt===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&(dt=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&(dt=R.instanceColor));const bt={};bt.attribute=dt,dt&&dt.data&&(bt.data=dt.data),et[H]=bt,q++}f.attributes=et,f.attributesNum=q,f.index=tt}function A(){const R=f.newAttributes;for(let G=0,at=R.length;G<at;G++)R[G]=0}function S(R){x(R,0)}function x(R,G){const at=f.newAttributes,tt=f.enabledAttributes,et=f.attributeDivisors;at[R]=1,tt[R]===0&&(o.enableVertexAttribArray(R),tt[R]=1),et[R]!==G&&(o.vertexAttribDivisor(R,G),et[R]=G)}function I(){const R=f.newAttributes,G=f.enabledAttributes;for(let at=0,tt=G.length;at<tt;at++)G[at]!==R[at]&&(o.disableVertexAttribArray(at),G[at]=0)}function O(R,G,at,tt,et,ut,q){q===!0?o.vertexAttribIPointer(R,G,at,et,ut):o.vertexAttribPointer(R,G,at,tt,et,ut)}function U(R,G,at,tt){A();const et=tt.attributes,ut=at.getAttributes(),q=G.defaultAttributeValues;for(const lt in ut){const H=ut[lt];if(H.location>=0){let ot=et[lt];if(ot===void 0&&(lt==="instanceMatrix"&&R.instanceMatrix&&(ot=R.instanceMatrix),lt==="instanceColor"&&R.instanceColor&&(ot=R.instanceColor)),ot!==void 0){const dt=ot.normalized,bt=ot.itemSize,It=e.get(ot);if(It===void 0)continue;const se=It.buffer,C=It.type,Y=It.bytesPerElement,_t=C===o.INT||C===o.UNSIGNED_INT||ot.gpuType===Mm;if(ot.isInterleavedBufferAttribute){const pt=ot.data,Dt=pt.stride,Nt=ot.offset;if(pt.isInstancedInterleavedBuffer){for(let zt=0;zt<H.locationSize;zt++)x(H.location+zt,pt.meshPerAttribute);R.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let zt=0;zt<H.locationSize;zt++)S(H.location+zt);o.bindBuffer(o.ARRAY_BUFFER,se);for(let zt=0;zt<H.locationSize;zt++)O(H.location+zt,bt/H.locationSize,C,dt,Dt*Y,(Nt+bt/H.locationSize*zt)*Y,_t)}else{if(ot.isInstancedBufferAttribute){for(let pt=0;pt<H.locationSize;pt++)x(H.location+pt,ot.meshPerAttribute);R.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let pt=0;pt<H.locationSize;pt++)S(H.location+pt);o.bindBuffer(o.ARRAY_BUFFER,se);for(let pt=0;pt<H.locationSize;pt++)O(H.location+pt,bt/H.locationSize,C,dt,bt*Y,bt/H.locationSize*pt*Y,_t)}}else if(q!==void 0){const dt=q[lt];if(dt!==void 0)switch(dt.length){case 2:o.vertexAttrib2fv(H.location,dt);break;case 3:o.vertexAttrib3fv(H.location,dt);break;case 4:o.vertexAttrib4fv(H.location,dt);break;default:o.vertexAttrib1fv(H.location,dt)}}}}I()}function z(){F();for(const R in s){const G=s[R];for(const at in G){const tt=G[at];for(const et in tt)v(tt[et].object),delete tt[et];delete G[at]}delete s[R]}}function P(R){if(s[R.id]===void 0)return;const G=s[R.id];for(const at in G){const tt=G[at];for(const et in tt)v(tt[et].object),delete tt[et];delete G[at]}delete s[R.id]}function N(R){for(const G in s){const at=s[G];if(at[R.id]===void 0)continue;const tt=at[R.id];for(const et in tt)v(tt[et].object),delete tt[et];delete at[R.id]}}function F(){D(),h=!0,f!==l&&(f=l,y(f.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:F,resetDefaultState:D,dispose:z,releaseStatesOfGeometry:P,releaseStatesOfProgram:N,initAttributes:A,enableAttribute:S,disableUnusedAttributes:I}}function wR(o,e,i){let s;function l(y){s=y}function f(y,v){o.drawArrays(s,y,v),i.update(v,s,1)}function h(y,v,m){m!==0&&(o.drawArraysInstanced(s,y,v,m),i.update(v,s,m))}function d(y,v,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,y,0,v,0,m);let M=0;for(let E=0;E<m;E++)M+=v[E];i.update(M,s,1)}function p(y,v,m,g){if(m===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let E=0;E<y.length;E++)h(y[E],v[E],g[E]);else{M.multiDrawArraysInstancedWEBGL(s,y,0,v,0,g,0,m);let E=0;for(let A=0;A<m;A++)E+=v[A]*g[A];i.update(E,s,1)}}this.setMode=l,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function DR(o,e,i,s){let l;function f(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const N=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(N){return!(N!==ji&&s.convert(N)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(N){const F=N===Gl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(N!==Ia&&s.convert(N)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==La&&!F)}function p(N){if(N==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let y=i.precision!==void 0?i.precision:"highp";const v=p(y);v!==y&&(console.warn("THREE.WebGLRenderer:",y,"not supported, using",v,"instead."),y=v);const m=i.logarithmicDepthBuffer===!0,g=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),I=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),O=o.getParameter(o.MAX_VARYING_VECTORS),U=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),z=E>0,P=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:y,logarithmicDepthBuffer:m,reverseDepthBuffer:g,maxTextures:M,maxVertexTextures:E,maxTextureSize:A,maxCubemapSize:S,maxAttributes:x,maxVertexUniforms:I,maxVaryings:O,maxFragmentUniforms:U,vertexTextures:z,maxSamples:P}}function UR(o){const e=this;let i=null,s=0,l=!1,f=!1;const h=new vs,d=new ge,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,g){const M=m.length!==0||g||s!==0||l;return l=g,s=m.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,g){i=v(m,g,0)},this.setState=function(m,g,M){const E=m.clippingPlanes,A=m.clipIntersection,S=m.clipShadows,x=o.get(m);if(!l||E===null||E.length===0||f&&!S)f?v(null):y();else{const I=f?0:s,O=I*4;let U=x.clippingState||null;p.value=U,U=v(E,g,O,M);for(let z=0;z!==O;++z)U[z]=i[z];x.clippingState=U,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=I}};function y(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(m,g,M,E){const A=m!==null?m.length:0;let S=null;if(A!==0){if(S=p.value,E!==!0||S===null){const x=M+A*4,I=g.matrixWorldInverse;d.getNormalMatrix(I),(S===null||S.length<x)&&(S=new Float32Array(x));for(let O=0,U=M;O!==A;++O,U+=4)h.copy(m[O]).applyMatrix4(I,d),h.normal.toArray(S,U),S[U+3]=h.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,S}}function NR(o){let e=new WeakMap;function i(h,d){return d===Pp?h.mapping=Mo:d===zp&&(h.mapping=Eo),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===Pp||d===zp)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const y=new Xb(p.height);return y.fromEquirectangularTexture(o,h),e.set(h,y),h.addEventListener("dispose",l),i(y.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){e=new WeakMap}return{get:s,dispose:f}}class jc extends Jx{constructor(e=-1,i=1,s=1,l=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=s-e,h=s+e,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const y=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=y*this.view.offsetX,h=f+y*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const ho=4,Ny=[.125,.215,.35,.446,.526,.582],er=20,op=new jc,Ly=new Ce;let lp=null,up=0,cp=0,fp=!1;const $s=(1+Math.sqrt(5))/2,ro=1/$s,Oy=[new k(-$s,ro,0),new k($s,ro,0),new k(-ro,0,$s),new k(ro,0,$s),new k(0,$s,-ro),new k(0,$s,ro),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class Py{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100){lp=this._renderer.getRenderTarget(),up=this._renderer.getActiveCubeFace(),cp=this._renderer.getActiveMipmapLevel(),fp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(e,s,l,f),i>0&&this._blur(f,0,0,i),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=By(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Iy(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(lp,up,cp),this._renderer.xr.enabled=fp,e.scissorTest=!1,wc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===Mo||e.mapping===Eo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lp=this._renderer.getRenderTarget(),up=this._renderer.getActiveCubeFace(),cp=this._renderer.getActiveMipmapLevel(),fp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:ua,minFilter:ua,generateMipmaps:!1,type:Gl,format:ji,colorSpace:Ro,depthBuffer:!1},l=zy(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zy(e,i,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=LR(f)),this._blurMaterial=OR(f,e,i)}return l}_compileMaterial(e){const i=new Mi(this._lodPlanes[0],e);this._renderer.compile(i,op)}_sceneToCubeUV(e,i,s,l){const d=new jn(90,1,i,s),p=[1,-1,1,1,1,1],y=[1,1,1,-1,-1,-1],v=this._renderer,m=v.autoClear,g=v.toneMapping;v.getClearColor(Ly),v.toneMapping=Es,v.autoClear=!1;const M=new Hl({name:"PMREM.Background",side:ai,depthWrite:!1,depthTest:!1}),E=new Mi(new Do,M);let A=!1;const S=e.background;S?S.isColor&&(M.color.copy(S),e.background=null,A=!0):(M.color.copy(Ly),A=!0);for(let x=0;x<6;x++){const I=x%3;I===0?(d.up.set(0,p[x],0),d.lookAt(y[x],0,0)):I===1?(d.up.set(0,0,p[x]),d.lookAt(0,y[x],0)):(d.up.set(0,p[x],0),d.lookAt(0,0,y[x]));const O=this._cubeSize;wc(l,I*O,x>2?O:0,O,O),v.setRenderTarget(l),A&&v.render(E,d),v.render(e,d)}E.geometry.dispose(),E.material.dispose(),v.toneMapping=g,v.autoClear=m,e.background=S}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===Mo||e.mapping===Eo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=By()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Iy());const f=l?this._cubemapMaterial:this._equirectMaterial,h=new Mi(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=e;const p=this._cubeSize;wc(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(h,op)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let f=1;f<l;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=Oy[(l-f-1)%Oy.length];this._blur(e,f-1,f,h,d)}i.autoClear=s}_blur(e,i,s,l,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,l,"latitudinal",f),this._halfBlur(h,e,s,s,l,"longitudinal",f)}_halfBlur(e,i,s,l,f,h,d){const p=this._renderer,y=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,m=new Mi(this._lodPlanes[l],y),g=y.uniforms,M=this._sizeLods[s]-1,E=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*er-1),A=f/E,S=isFinite(f)?1+Math.floor(v*A):er;S>er&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${er}`);const x=[];let I=0;for(let N=0;N<er;++N){const F=N/A,D=Math.exp(-F*F/2);x.push(D),N===0?I+=D:N<S&&(I+=2*D)}for(let N=0;N<x.length;N++)x[N]=x[N]/I;g.envMap.value=e.texture,g.samples.value=S,g.weights.value=x,g.latitudinal.value=h==="latitudinal",d&&(g.poleAxis.value=d);const{_lodMax:O}=this;g.dTheta.value=E,g.mipInt.value=O-s;const U=this._sizeLods[l],z=3*U*(l>O-ho?l-O+ho:0),P=4*(this._cubeSize-U);wc(i,z,P,3*U,2*U),p.setRenderTarget(i),p.render(m,op)}}function LR(o){const e=[],i=[],s=[];let l=o;const f=o-ho+1+Ny.length;for(let h=0;h<f;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>o-ho?p=Ny[h-o+ho-1]:h===0&&(p=0),s.push(p);const y=1/(d-2),v=-y,m=1+y,g=[v,v,m,v,m,m,v,v,m,m,v,m],M=6,E=6,A=3,S=2,x=1,I=new Float32Array(A*E*M),O=new Float32Array(S*E*M),U=new Float32Array(x*E*M);for(let P=0;P<M;P++){const N=P%3*2/3-1,F=P>2?0:-1,D=[N,F,0,N+2/3,F,0,N+2/3,F+1,0,N,F,0,N+2/3,F+1,0,N,F+1,0];I.set(D,A*E*P),O.set(g,S*E*P);const R=[P,P,P,P,P,P];U.set(R,x*E*P)}const z=new Pi;z.setAttribute("position",new Zi(I,A)),z.setAttribute("uv",new Zi(O,S)),z.setAttribute("faceIndex",new Zi(U,x)),e.push(z),l>ho&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function zy(o,e,i){const s=new sr(o,e,i);return s.texture.mapping=nf,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function wc(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function OR(o,e,i){const s=new Float32Array(er),l=new k(0,1,0);return new bs({name:"SphericalGaussianBlur",defines:{n:er,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Dm(),fragmentShader:`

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
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function Iy(){return new bs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dm(),fragmentShader:`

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
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function By(){return new bs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function Dm(){return`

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
	`}function PR(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const p=d.mapping,y=p===Pp||p===zp,v=p===Mo||p===Eo;if(y||v){let m=e.get(d);const g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Py(o)),m=y?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const M=d.image;return y&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new Py(o)),m=y?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function l(d){let p=0;const y=6;for(let v=0;v<y;v++)d[v]!==void 0&&p++;return p===y}function f(d){const p=d.target;p.removeEventListener("dispose",f);const y=e.get(p);y!==void 0&&(e.delete(p),y.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function zR(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Nl("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function IR(o,e,i,s){const l={},f=new WeakMap;function h(m){const g=m.target;g.index!==null&&e.remove(g.index);for(const E in g.attributes)e.remove(g.attributes[E]);for(const E in g.morphAttributes){const A=g.morphAttributes[E];for(let S=0,x=A.length;S<x;S++)e.remove(A[S])}g.removeEventListener("dispose",h),delete l[g.id];const M=f.get(g);M&&(e.remove(M),f.delete(g)),s.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,i.memory.geometries--}function d(m,g){return l[g.id]===!0||(g.addEventListener("dispose",h),l[g.id]=!0,i.memory.geometries++),g}function p(m){const g=m.attributes;for(const E in g)e.update(g[E],o.ARRAY_BUFFER);const M=m.morphAttributes;for(const E in M){const A=M[E];for(let S=0,x=A.length;S<x;S++)e.update(A[S],o.ARRAY_BUFFER)}}function y(m){const g=[],M=m.index,E=m.attributes.position;let A=0;if(M!==null){const I=M.array;A=M.version;for(let O=0,U=I.length;O<U;O+=3){const z=I[O+0],P=I[O+1],N=I[O+2];g.push(z,P,P,N,N,z)}}else if(E!==void 0){const I=E.array;A=E.version;for(let O=0,U=I.length/3-1;O<U;O+=3){const z=O+0,P=O+1,N=O+2;g.push(z,P,P,N,N,z)}}else return;const S=new(Yx(g)?Kx:Zx)(g,1);S.version=A;const x=f.get(m);x&&e.remove(x),f.set(m,S)}function v(m){const g=f.get(m);if(g){const M=m.index;M!==null&&g.version<M.version&&y(m)}else y(m);return f.get(m)}return{get:d,update:p,getWireframeAttribute:v}}function BR(o,e,i){let s;function l(g){s=g}let f,h;function d(g){f=g.type,h=g.bytesPerElement}function p(g,M){o.drawElements(s,M,f,g*h),i.update(M,s,1)}function y(g,M,E){E!==0&&(o.drawElementsInstanced(s,M,f,g*h,E),i.update(M,s,E))}function v(g,M,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,g,0,E);let S=0;for(let x=0;x<E;x++)S+=M[x];i.update(S,s,1)}function m(g,M,E,A){if(E===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let x=0;x<g.length;x++)y(g[x]/h,M[x],A[x]);else{S.multiDrawElementsInstancedWEBGL(s,M,0,f,g,0,A,0,E);let x=0;for(let I=0;I<E;I++)x+=M[I]*A[I];i.update(x,s,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=y,this.renderMultiDraw=v,this.renderMultiDrawInstances=m}function FR(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function HR(o,e,i){const s=new WeakMap,l=new on;function f(h,d,p){const y=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=v!==void 0?v.length:0;let g=s.get(d);if(g===void 0||g.count!==m){let R=function(){F.dispose(),s.delete(d),d.removeEventListener("dispose",R)};var M=R;g!==void 0&&g.texture.dispose();const E=d.morphAttributes.position!==void 0,A=d.morphAttributes.normal!==void 0,S=d.morphAttributes.color!==void 0,x=d.morphAttributes.position||[],I=d.morphAttributes.normal||[],O=d.morphAttributes.color||[];let U=0;E===!0&&(U=1),A===!0&&(U=2),S===!0&&(U=3);let z=d.attributes.position.count*U,P=1;z>e.maxTextureSize&&(P=Math.ceil(z/e.maxTextureSize),z=e.maxTextureSize);const N=new Float32Array(z*P*4*m),F=new jx(N,z,P,m);F.type=La,F.needsUpdate=!0;const D=U*4;for(let G=0;G<m;G++){const at=x[G],tt=I[G],et=O[G],ut=z*P*4*G;for(let q=0;q<at.count;q++){const lt=q*D;E===!0&&(l.fromBufferAttribute(at,q),N[ut+lt+0]=l.x,N[ut+lt+1]=l.y,N[ut+lt+2]=l.z,N[ut+lt+3]=0),A===!0&&(l.fromBufferAttribute(tt,q),N[ut+lt+4]=l.x,N[ut+lt+5]=l.y,N[ut+lt+6]=l.z,N[ut+lt+7]=0),S===!0&&(l.fromBufferAttribute(et,q),N[ut+lt+8]=l.x,N[ut+lt+9]=l.y,N[ut+lt+10]=l.z,N[ut+lt+11]=et.itemSize===4?l.w:1)}}g={count:m,texture:F,size:new re(z,P)},s.set(d,g),d.addEventListener("dispose",R)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let E=0;for(let S=0;S<y.length;S++)E+=y[S];const A=d.morphTargetsRelative?1:1-E;p.getUniforms().setValue(o,"morphTargetBaseInfluence",A),p.getUniforms().setValue(o,"morphTargetInfluences",y)}p.getUniforms().setValue(o,"morphTargetsTexture",g.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",g.size)}return{update:f}}function GR(o,e,i,s){let l=new WeakMap;function f(p){const y=s.render.frame,v=p.geometry,m=e.get(p,v);if(l.get(m)!==y&&(e.update(m),l.set(m,y)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==y&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,y))),p.isSkinnedMesh){const g=p.skeleton;l.get(g)!==y&&(g.update(),l.set(g,y))}return m}function h(){l=new WeakMap}function d(p){const y=p.target;y.removeEventListener("dispose",d),i.remove(y.instanceMatrix),y.instanceColor!==null&&i.remove(y.instanceColor)}return{update:f,dispose:h}}class nS extends Wn{constructor(e,i,s,l,f,h,d,p,y,v=vo){if(v!==vo&&v!==bo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&v===vo&&(s=ar),s===void 0&&v===bo&&(s=To),super(null,l,f,h,d,p,v,s,y),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=d!==void 0?d:Wi,this.minFilter=p!==void 0?p:Wi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const iS=new Wn,Fy=new nS(1,1),aS=new jx,sS=new Rb,rS=new $x,Hy=[],Gy=[],Vy=new Float32Array(16),Xy=new Float32Array(9),ky=new Float32Array(4);function Uo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let f=Hy[l];if(f===void 0&&(f=new Float32Array(l),Hy[l]=f),e!==0){s.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function _n(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function vn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function of(o,e){let i=Gy[e];i===void 0&&(i=new Int32Array(e),Gy[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function VR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function XR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2fv(this.addr,e),vn(i,e)}}function kR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(_n(i,e))return;o.uniform3fv(this.addr,e),vn(i,e)}}function YR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4fv(this.addr,e),vn(i,e)}}function qR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),vn(i,e)}else{if(_n(i,s))return;ky.set(s),o.uniformMatrix2fv(this.addr,!1,ky),vn(i,s)}}function jR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),vn(i,e)}else{if(_n(i,s))return;Xy.set(s),o.uniformMatrix3fv(this.addr,!1,Xy),vn(i,s)}}function WR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),vn(i,e)}else{if(_n(i,s))return;Vy.set(s),o.uniformMatrix4fv(this.addr,!1,Vy),vn(i,s)}}function ZR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function KR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2iv(this.addr,e),vn(i,e)}}function QR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3iv(this.addr,e),vn(i,e)}}function JR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4iv(this.addr,e),vn(i,e)}}function $R(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function tC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2uiv(this.addr,e),vn(i,e)}}function eC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3uiv(this.addr,e),vn(i,e)}}function nC(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4uiv(this.addr,e),vn(i,e)}}function iC(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?(Fy.compareFunction=kx,f=Fy):f=iS,i.setTexture2D(e||f,l)}function aC(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||sS,l)}function sC(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||rS,l)}function rC(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||aS,l)}function oC(o){switch(o){case 5126:return VR;case 35664:return XR;case 35665:return kR;case 35666:return YR;case 35674:return qR;case 35675:return jR;case 35676:return WR;case 5124:case 35670:return ZR;case 35667:case 35671:return KR;case 35668:case 35672:return QR;case 35669:case 35673:return JR;case 5125:return $R;case 36294:return tC;case 36295:return eC;case 36296:return nC;case 35678:case 36198:case 36298:case 36306:case 35682:return iC;case 35679:case 36299:case 36307:return aC;case 35680:case 36300:case 36308:case 36293:return sC;case 36289:case 36303:case 36311:case 36292:return rC}}function lC(o,e){o.uniform1fv(this.addr,e)}function uC(o,e){const i=Uo(e,this.size,2);o.uniform2fv(this.addr,i)}function cC(o,e){const i=Uo(e,this.size,3);o.uniform3fv(this.addr,i)}function fC(o,e){const i=Uo(e,this.size,4);o.uniform4fv(this.addr,i)}function hC(o,e){const i=Uo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function dC(o,e){const i=Uo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function pC(o,e){const i=Uo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function mC(o,e){o.uniform1iv(this.addr,e)}function gC(o,e){o.uniform2iv(this.addr,e)}function _C(o,e){o.uniform3iv(this.addr,e)}function vC(o,e){o.uniform4iv(this.addr,e)}function yC(o,e){o.uniform1uiv(this.addr,e)}function xC(o,e){o.uniform2uiv(this.addr,e)}function SC(o,e){o.uniform3uiv(this.addr,e)}function MC(o,e){o.uniform4uiv(this.addr,e)}function EC(o,e,i){const s=this.cache,l=e.length,f=of(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||iS,f[h])}function TC(o,e,i){const s=this.cache,l=e.length,f=of(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||sS,f[h])}function bC(o,e,i){const s=this.cache,l=e.length,f=of(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||rS,f[h])}function AC(o,e,i){const s=this.cache,l=e.length,f=of(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||aS,f[h])}function RC(o){switch(o){case 5126:return lC;case 35664:return uC;case 35665:return cC;case 35666:return fC;case 35674:return hC;case 35675:return dC;case 35676:return pC;case 5124:case 35670:return mC;case 35667:case 35671:return gC;case 35668:case 35672:return _C;case 35669:case 35673:return vC;case 5125:return yC;case 36294:return xC;case 36295:return SC;case 36296:return MC;case 35678:case 36198:case 36298:case 36306:case 35682:return EC;case 35679:case 36299:case 36307:return TC;case 35680:case 36300:case 36308:case 36293:return bC;case 36289:case 36303:case 36311:case 36292:return AC}}class CC{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=oC(i.type)}}class wC{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=RC(i.type)}}class DC{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let f=0,h=l.length;f!==h;++f){const d=l[f];d.setValue(e,i[d.id],s)}}}const hp=/(\w+)(\])?(\[|\.)?/g;function Yy(o,e){o.seq.push(e),o.map[e.id]=e}function UC(o,e,i){const s=o.name,l=s.length;for(hp.lastIndex=0;;){const f=hp.exec(s),h=hp.lastIndex;let d=f[1];const p=f[2]==="]",y=f[3];if(p&&(d=d|0),y===void 0||y==="["&&h+2===l){Yy(i,y===void 0?new CC(d,o,e):new wC(d,o,e));break}else{let m=i.map[d];m===void 0&&(m=new DC(d),Yy(i,m)),i=m}}}class Wc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const f=e.getActiveUniform(i,l),h=e.getUniformLocation(i,f.name);UC(f,h,this)}}setValue(e,i,s,l){const f=this.map[i];f!==void 0&&f.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let f=0,h=i.length;f!==h;++f){const d=i[f],p=s[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,f=e.length;l!==f;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function qy(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const NC=37297;let LC=0;function OC(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=l;h<f;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const jy=new ge;function PC(o){Le._getMatrix(jy,Le.workingColorSpace,o);const e=`mat3( ${jy.elements.map(i=>i.toFixed(4))} )`;switch(Le.getTransfer(o)){case af:return[e,"LinearTransferOETF"];case qe:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Wy(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(s&&l==="")return"";const f=/ERROR: 0:(\d+)/.exec(l);if(f){const h=parseInt(f[1]);return i.toUpperCase()+`

`+l+`

`+OC(o.getShaderSource(e),h)}else return l}function zC(o,e){const i=PC(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function IC(o,e){let i;switch(e){case BT:i="Linear";break;case FT:i="Reinhard";break;case HT:i="Cineon";break;case GT:i="ACESFilmic";break;case XT:i="AgX";break;case kT:i="Neutral";break;case VT:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Dc=new k;function BC(){Le.getLuminanceCoefficients(Dc);const o=Dc.x.toFixed(4),e=Dc.y.toFixed(4),i=Dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function FC(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ll).join(`
`)}function HC(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function GC(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const f=o.getActiveAttrib(e,l),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function Ll(o){return o!==""}function Zy(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ky(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const VC=/^[ \t]*#include +<([\w\d./]+)>/gm;function hm(o){return o.replace(VC,kC)}const XC=new Map;function kC(o,e){let i=_e[e];if(i===void 0){const s=XC.get(e);if(s!==void 0)i=_e[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return hm(i)}const YC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qy(o){return o.replace(YC,qC)}function qC(o,e,i,s){let l="";for(let f=parseInt(e);f<parseInt(i);f++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function Jy(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function jC(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Ux?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===_T?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ua&&(e="SHADOWMAP_TYPE_VSM"),e}function WC(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Mo:case Eo:e="ENVMAP_TYPE_CUBE";break;case nf:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ZC(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case Eo:e="ENVMAP_MODE_REFRACTION";break}return e}function KC(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Nx:e="ENVMAP_BLENDING_MULTIPLY";break;case zT:e="ENVMAP_BLENDING_MIX";break;case IT:e="ENVMAP_BLENDING_ADD";break}return e}function QC(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function JC(o,e,i,s){const l=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=jC(i),y=WC(i),v=ZC(i),m=KC(i),g=QC(i),M=FC(i),E=HC(f),A=l.createProgram();let S,x,I=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Ll).join(`
`),S.length>0&&(S+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Ll).join(`
`),x.length>0&&(x+=`
`)):(S=[Jy(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ll).join(`
`),x=[Jy(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+y:"",i.envMap?"#define "+v:"",i.envMap?"#define "+m:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Es?"#define TONE_MAPPING":"",i.toneMapping!==Es?_e.tonemapping_pars_fragment:"",i.toneMapping!==Es?IC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,zC("linearToOutputTexel",i.outputColorSpace),BC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Ll).join(`
`)),h=hm(h),h=Zy(h,i),h=Ky(h,i),d=hm(d),d=Zy(d,i),d=Ky(d,i),h=Qy(h),d=Qy(d),i.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,x=["#define varying in",i.glslVersion===cy?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===cy?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const O=I+S+h,U=I+x+d,z=qy(l,l.VERTEX_SHADER,O),P=qy(l,l.FRAGMENT_SHADER,U);l.attachShader(A,z),l.attachShader(A,P),i.index0AttributeName!==void 0?l.bindAttribLocation(A,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(A,0,"position"),l.linkProgram(A);function N(G){if(o.debug.checkShaderErrors){const at=l.getProgramInfoLog(A).trim(),tt=l.getShaderInfoLog(z).trim(),et=l.getShaderInfoLog(P).trim();let ut=!0,q=!0;if(l.getProgramParameter(A,l.LINK_STATUS)===!1)if(ut=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,A,z,P);else{const lt=Wy(l,z,"vertex"),H=Wy(l,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(A,l.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+at+`
`+lt+`
`+H)}else at!==""?console.warn("THREE.WebGLProgram: Program Info Log:",at):(tt===""||et==="")&&(q=!1);q&&(G.diagnostics={runnable:ut,programLog:at,vertexShader:{log:tt,prefix:S},fragmentShader:{log:et,prefix:x}})}l.deleteShader(z),l.deleteShader(P),F=new Wc(l,A),D=GC(l,A)}let F;this.getUniforms=function(){return F===void 0&&N(this),F};let D;this.getAttributes=function(){return D===void 0&&N(this),D};let R=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=l.getProgramParameter(A,NC)),R},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=LC++,this.cacheKey=e,this.usedTimes=1,this.program=A,this.vertexShader=z,this.fragmentShader=P,this}let $C=0;class tw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),f=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new ew(e),i.set(e,s)),s}}class ew{constructor(e){this.id=$C++,this.code=e,this.usedTimes=0}}function nw(o,e,i,s,l,f,h){const d=new wm,p=new tw,y=new Set,v=[],m=l.logarithmicDepthBuffer,g=l.vertexTextures;let M=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(D){return y.add(D),D===0?"uv":`uv${D}`}function S(D,R,G,at,tt){const et=at.fog,ut=tt.geometry,q=D.isMeshStandardMaterial?at.environment:null,lt=(D.isMeshStandardMaterial?i:e).get(D.envMap||q),H=lt&&lt.mapping===nf?lt.image.height:null,ot=E[D.type];D.precision!==null&&(M=l.getMaxPrecision(D.precision),M!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",M,"instead."));const dt=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,bt=dt!==void 0?dt.length:0;let It=0;ut.morphAttributes.position!==void 0&&(It=1),ut.morphAttributes.normal!==void 0&&(It=2),ut.morphAttributes.color!==void 0&&(It=3);let se,C,Y,_t;if(ot){const de=la[ot];se=de.vertexShader,C=de.fragmentShader}else se=D.vertexShader,C=D.fragmentShader,p.update(D),Y=p.getVertexShaderID(D),_t=p.getFragmentShaderID(D);const pt=o.getRenderTarget(),Dt=o.state.buffers.depth.getReversed(),Nt=tt.isInstancedMesh===!0,zt=tt.isBatchedMesh===!0,Ut=!!D.map,Lt=!!D.matcap,we=!!lt,K=!!D.aoMap,$e=!!D.lightMap,le=!!D.bumpMap,ne=!!D.normalMap,Pt=!!D.displacementMap,ve=!!D.emissiveMap,Jt=!!D.metalnessMap,L=!!D.roughnessMap,b=D.anisotropy>0,st=D.clearcoat>0,Mt=D.dispersion>0,Tt=D.iridescence>0,xt=D.sheen>0,jt=D.transmission>0,Bt=b&&!!D.anisotropyMap,Ft=st&&!!D.clearcoatMap,ye=st&&!!D.clearcoatNormalMap,Et=st&&!!D.clearcoatRoughnessMap,Xt=Tt&&!!D.iridescenceMap,ie=Tt&&!!D.iridescenceThicknessMap,mt=xt&&!!D.sheenColorMap,St=xt&&!!D.sheenRoughnessMap,qt=!!D.specularMap,kt=!!D.specularColorMap,fe=!!D.specularIntensityMap,V=jt&&!!D.transmissionMap,At=jt&&!!D.thicknessMap,ft=!!D.gradientMap,gt=!!D.alphaMap,Ct=D.alphaTest>0,Rt=!!D.alphaHash,te=!!D.extensions;let he=Es;D.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(he=o.toneMapping);const We={shaderID:ot,shaderType:D.type,shaderName:D.name,vertexShader:se,fragmentShader:C,defines:D.defines,customVertexShaderID:Y,customFragmentShaderID:_t,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:M,batching:zt,batchingColor:zt&&tt._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&tt.instanceColor!==null,instancingMorph:Nt&&tt.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:pt===null?o.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Ro,alphaToCoverage:!!D.alphaToCoverage,map:Ut,matcap:Lt,envMap:we,envMapMode:we&&lt.mapping,envMapCubeUVHeight:H,aoMap:K,lightMap:$e,bumpMap:le,normalMap:ne,displacementMap:g&&Pt,emissiveMap:ve,normalMapObjectSpace:ne&&D.normalMapType===ZT,normalMapTangentSpace:ne&&D.normalMapType===WT,metalnessMap:Jt,roughnessMap:L,anisotropy:b,anisotropyMap:Bt,clearcoat:st,clearcoatMap:Ft,clearcoatNormalMap:ye,clearcoatRoughnessMap:Et,dispersion:Mt,iridescence:Tt,iridescenceMap:Xt,iridescenceThicknessMap:ie,sheen:xt,sheenColorMap:mt,sheenRoughnessMap:St,specularMap:qt,specularColorMap:kt,specularIntensityMap:fe,transmission:jt,transmissionMap:V,thicknessMap:At,gradientMap:ft,opaque:D.transparent===!1&&D.blending===_o&&D.alphaToCoverage===!1,alphaMap:gt,alphaTest:Ct,alphaHash:Rt,combine:D.combine,mapUv:Ut&&A(D.map.channel),aoMapUv:K&&A(D.aoMap.channel),lightMapUv:$e&&A(D.lightMap.channel),bumpMapUv:le&&A(D.bumpMap.channel),normalMapUv:ne&&A(D.normalMap.channel),displacementMapUv:Pt&&A(D.displacementMap.channel),emissiveMapUv:ve&&A(D.emissiveMap.channel),metalnessMapUv:Jt&&A(D.metalnessMap.channel),roughnessMapUv:L&&A(D.roughnessMap.channel),anisotropyMapUv:Bt&&A(D.anisotropyMap.channel),clearcoatMapUv:Ft&&A(D.clearcoatMap.channel),clearcoatNormalMapUv:ye&&A(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&A(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Xt&&A(D.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&A(D.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&A(D.sheenColorMap.channel),sheenRoughnessMapUv:St&&A(D.sheenRoughnessMap.channel),specularMapUv:qt&&A(D.specularMap.channel),specularColorMapUv:kt&&A(D.specularColorMap.channel),specularIntensityMapUv:fe&&A(D.specularIntensityMap.channel),transmissionMapUv:V&&A(D.transmissionMap.channel),thicknessMapUv:At&&A(D.thicknessMap.channel),alphaMapUv:gt&&A(D.alphaMap.channel),vertexTangents:!!ut.attributes.tangent&&(ne||b),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,pointsUvs:tt.isPoints===!0&&!!ut.attributes.uv&&(Ut||gt),fog:!!et,useFog:D.fog===!0,fogExp2:!!et&&et.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:Dt,skinning:tt.isSkinnedMesh===!0,morphTargets:ut.morphAttributes.position!==void 0,morphNormals:ut.morphAttributes.normal!==void 0,morphColors:ut.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:It,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:D.dithering,shadowMapEnabled:o.shadowMap.enabled&&G.length>0,shadowMapType:o.shadowMap.type,toneMapping:he,decodeVideoTexture:Ut&&D.map.isVideoTexture===!0&&Le.getTransfer(D.map.colorSpace)===qe,decodeVideoTextureEmissive:ve&&D.emissiveMap.isVideoTexture===!0&&Le.getTransfer(D.emissiveMap.colorSpace)===qe,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===Na,flipSided:D.side===ai,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:te&&D.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&D.extensions.multiDraw===!0||zt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return We.vertexUv1s=y.has(1),We.vertexUv2s=y.has(2),We.vertexUv3s=y.has(3),y.clear(),We}function x(D){const R=[];if(D.shaderID?R.push(D.shaderID):(R.push(D.customVertexShaderID),R.push(D.customFragmentShaderID)),D.defines!==void 0)for(const G in D.defines)R.push(G),R.push(D.defines[G]);return D.isRawShaderMaterial===!1&&(I(R,D),O(R,D),R.push(o.outputColorSpace)),R.push(D.customProgramCacheKey),R.join()}function I(D,R){D.push(R.precision),D.push(R.outputColorSpace),D.push(R.envMapMode),D.push(R.envMapCubeUVHeight),D.push(R.mapUv),D.push(R.alphaMapUv),D.push(R.lightMapUv),D.push(R.aoMapUv),D.push(R.bumpMapUv),D.push(R.normalMapUv),D.push(R.displacementMapUv),D.push(R.emissiveMapUv),D.push(R.metalnessMapUv),D.push(R.roughnessMapUv),D.push(R.anisotropyMapUv),D.push(R.clearcoatMapUv),D.push(R.clearcoatNormalMapUv),D.push(R.clearcoatRoughnessMapUv),D.push(R.iridescenceMapUv),D.push(R.iridescenceThicknessMapUv),D.push(R.sheenColorMapUv),D.push(R.sheenRoughnessMapUv),D.push(R.specularMapUv),D.push(R.specularColorMapUv),D.push(R.specularIntensityMapUv),D.push(R.transmissionMapUv),D.push(R.thicknessMapUv),D.push(R.combine),D.push(R.fogExp2),D.push(R.sizeAttenuation),D.push(R.morphTargetsCount),D.push(R.morphAttributeCount),D.push(R.numDirLights),D.push(R.numPointLights),D.push(R.numSpotLights),D.push(R.numSpotLightMaps),D.push(R.numHemiLights),D.push(R.numRectAreaLights),D.push(R.numDirLightShadows),D.push(R.numPointLightShadows),D.push(R.numSpotLightShadows),D.push(R.numSpotLightShadowsWithMaps),D.push(R.numLightProbes),D.push(R.shadowMapType),D.push(R.toneMapping),D.push(R.numClippingPlanes),D.push(R.numClipIntersection),D.push(R.depthPacking)}function O(D,R){d.disableAll(),R.supportsVertexTextures&&d.enable(0),R.instancing&&d.enable(1),R.instancingColor&&d.enable(2),R.instancingMorph&&d.enable(3),R.matcap&&d.enable(4),R.envMap&&d.enable(5),R.normalMapObjectSpace&&d.enable(6),R.normalMapTangentSpace&&d.enable(7),R.clearcoat&&d.enable(8),R.iridescence&&d.enable(9),R.alphaTest&&d.enable(10),R.vertexColors&&d.enable(11),R.vertexAlphas&&d.enable(12),R.vertexUv1s&&d.enable(13),R.vertexUv2s&&d.enable(14),R.vertexUv3s&&d.enable(15),R.vertexTangents&&d.enable(16),R.anisotropy&&d.enable(17),R.alphaHash&&d.enable(18),R.batching&&d.enable(19),R.dispersion&&d.enable(20),R.batchingColor&&d.enable(21),D.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reverseDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),D.push(d.mask)}function U(D){const R=E[D.type];let G;if(R){const at=la[R];G=Fb.clone(at.uniforms)}else G=D.uniforms;return G}function z(D,R){let G;for(let at=0,tt=v.length;at<tt;at++){const et=v[at];if(et.cacheKey===R){G=et,++G.usedTimes;break}}return G===void 0&&(G=new JC(o,R,D,f),v.push(G)),G}function P(D){if(--D.usedTimes===0){const R=v.indexOf(D);v[R]=v[v.length-1],v.pop(),D.destroy()}}function N(D){p.remove(D)}function F(){p.dispose()}return{getParameters:S,getProgramCacheKey:x,getUniforms:U,acquireProgram:z,releaseProgram:P,releaseShaderCache:N,programs:v,dispose:F}}function iw(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function f(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:f}}function aw(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function $y(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function tx(){const o=[];let e=0;const i=[],s=[],l=[];function f(){e=0,i.length=0,s.length=0,l.length=0}function h(m,g,M,E,A,S){let x=o[e];return x===void 0?(x={id:m.id,object:m,geometry:g,material:M,groupOrder:E,renderOrder:m.renderOrder,z:A,group:S},o[e]=x):(x.id=m.id,x.object=m,x.geometry=g,x.material=M,x.groupOrder=E,x.renderOrder=m.renderOrder,x.z=A,x.group=S),e++,x}function d(m,g,M,E,A,S){const x=h(m,g,M,E,A,S);M.transmission>0?s.push(x):M.transparent===!0?l.push(x):i.push(x)}function p(m,g,M,E,A,S){const x=h(m,g,M,E,A,S);M.transmission>0?s.unshift(x):M.transparent===!0?l.unshift(x):i.unshift(x)}function y(m,g){i.length>1&&i.sort(m||aw),s.length>1&&s.sort(g||$y),l.length>1&&l.sort(g||$y)}function v(){for(let m=e,g=o.length;m<g;m++){const M=o[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:s,transparent:l,init:f,push:d,unshift:p,finish:v,sort:y}}function sw(){let o=new WeakMap;function e(s,l){const f=o.get(s);let h;return f===void 0?(h=new tx,o.set(s,[h])):l>=f.length?(h=new tx,f.push(h)):h=f[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function rw(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new k,color:new Ce};break;case"SpotLight":i={position:new k,direction:new k,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new k,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":i={direction:new k,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":i={color:new Ce,position:new k,halfWidth:new k,halfHeight:new k};break}return o[e.id]=i,i}}}function ow(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let lw=0;function uw(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function cw(o){const e=new rw,i=ow(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let y=0;y<9;y++)s.probe.push(new k);const l=new k,f=new nn,h=new nn;function d(y){let v=0,m=0,g=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let M=0,E=0,A=0,S=0,x=0,I=0,O=0,U=0,z=0,P=0,N=0;y.sort(uw);for(let D=0,R=y.length;D<R;D++){const G=y[D],at=G.color,tt=G.intensity,et=G.distance,ut=G.shadow&&G.shadow.map?G.shadow.map.texture:null;if(G.isAmbientLight)v+=at.r*tt,m+=at.g*tt,g+=at.b*tt;else if(G.isLightProbe){for(let q=0;q<9;q++)s.probe[q].addScaledVector(G.sh.coefficients[q],tt);N++}else if(G.isDirectionalLight){const q=e.get(G);if(q.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const lt=G.shadow,H=i.get(G);H.shadowIntensity=lt.intensity,H.shadowBias=lt.bias,H.shadowNormalBias=lt.normalBias,H.shadowRadius=lt.radius,H.shadowMapSize=lt.mapSize,s.directionalShadow[M]=H,s.directionalShadowMap[M]=ut,s.directionalShadowMatrix[M]=G.shadow.matrix,I++}s.directional[M]=q,M++}else if(G.isSpotLight){const q=e.get(G);q.position.setFromMatrixPosition(G.matrixWorld),q.color.copy(at).multiplyScalar(tt),q.distance=et,q.coneCos=Math.cos(G.angle),q.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),q.decay=G.decay,s.spot[A]=q;const lt=G.shadow;if(G.map&&(s.spotLightMap[z]=G.map,z++,lt.updateMatrices(G),G.castShadow&&P++),s.spotLightMatrix[A]=lt.matrix,G.castShadow){const H=i.get(G);H.shadowIntensity=lt.intensity,H.shadowBias=lt.bias,H.shadowNormalBias=lt.normalBias,H.shadowRadius=lt.radius,H.shadowMapSize=lt.mapSize,s.spotShadow[A]=H,s.spotShadowMap[A]=ut,U++}A++}else if(G.isRectAreaLight){const q=e.get(G);q.color.copy(at).multiplyScalar(tt),q.halfWidth.set(G.width*.5,0,0),q.halfHeight.set(0,G.height*.5,0),s.rectArea[S]=q,S++}else if(G.isPointLight){const q=e.get(G);if(q.color.copy(G.color).multiplyScalar(G.intensity),q.distance=G.distance,q.decay=G.decay,G.castShadow){const lt=G.shadow,H=i.get(G);H.shadowIntensity=lt.intensity,H.shadowBias=lt.bias,H.shadowNormalBias=lt.normalBias,H.shadowRadius=lt.radius,H.shadowMapSize=lt.mapSize,H.shadowCameraNear=lt.camera.near,H.shadowCameraFar=lt.camera.far,s.pointShadow[E]=H,s.pointShadowMap[E]=ut,s.pointShadowMatrix[E]=G.shadow.matrix,O++}s.point[E]=q,E++}else if(G.isHemisphereLight){const q=e.get(G);q.skyColor.copy(G.color).multiplyScalar(tt),q.groundColor.copy(G.groundColor).multiplyScalar(tt),s.hemi[x]=q,x++}}S>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ht.LTC_FLOAT_1,s.rectAreaLTC2=Ht.LTC_FLOAT_2):(s.rectAreaLTC1=Ht.LTC_HALF_1,s.rectAreaLTC2=Ht.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=m,s.ambient[2]=g;const F=s.hash;(F.directionalLength!==M||F.pointLength!==E||F.spotLength!==A||F.rectAreaLength!==S||F.hemiLength!==x||F.numDirectionalShadows!==I||F.numPointShadows!==O||F.numSpotShadows!==U||F.numSpotMaps!==z||F.numLightProbes!==N)&&(s.directional.length=M,s.spot.length=A,s.rectArea.length=S,s.point.length=E,s.hemi.length=x,s.directionalShadow.length=I,s.directionalShadowMap.length=I,s.pointShadow.length=O,s.pointShadowMap.length=O,s.spotShadow.length=U,s.spotShadowMap.length=U,s.directionalShadowMatrix.length=I,s.pointShadowMatrix.length=O,s.spotLightMatrix.length=U+z-P,s.spotLightMap.length=z,s.numSpotLightShadowsWithMaps=P,s.numLightProbes=N,F.directionalLength=M,F.pointLength=E,F.spotLength=A,F.rectAreaLength=S,F.hemiLength=x,F.numDirectionalShadows=I,F.numPointShadows=O,F.numSpotShadows=U,F.numSpotMaps=z,F.numLightProbes=N,s.version=lw++)}function p(y,v){let m=0,g=0,M=0,E=0,A=0;const S=v.matrixWorldInverse;for(let x=0,I=y.length;x<I;x++){const O=y[x];if(O.isDirectionalLight){const U=s.directional[m];U.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(S),m++}else if(O.isSpotLight){const U=s.spot[M];U.position.setFromMatrixPosition(O.matrixWorld),U.position.applyMatrix4(S),U.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(S),M++}else if(O.isRectAreaLight){const U=s.rectArea[E];U.position.setFromMatrixPosition(O.matrixWorld),U.position.applyMatrix4(S),h.identity(),f.copy(O.matrixWorld),f.premultiply(S),h.extractRotation(f),U.halfWidth.set(O.width*.5,0,0),U.halfHeight.set(0,O.height*.5,0),U.halfWidth.applyMatrix4(h),U.halfHeight.applyMatrix4(h),E++}else if(O.isPointLight){const U=s.point[g];U.position.setFromMatrixPosition(O.matrixWorld),U.position.applyMatrix4(S),g++}else if(O.isHemisphereLight){const U=s.hemi[A];U.direction.setFromMatrixPosition(O.matrixWorld),U.direction.transformDirection(S),A++}}}return{setup:d,setupView:p,state:s}}function ex(o){const e=new cw(o),i=[],s=[];function l(v){y.camera=v,i.length=0,s.length=0}function f(v){i.push(v)}function h(v){s.push(v)}function d(){e.setup(i)}function p(v){e.setupView(i,v)}const y={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:y,setupLights:d,setupLightsView:p,pushLight:f,pushShadow:h}}function fw(o){let e=new WeakMap;function i(l,f=0){const h=e.get(l);let d;return h===void 0?(d=new ex(o),e.set(l,[d])):f>=h.length?(d=new ex(o),h.push(d)):d=h[f],d}function s(){e=new WeakMap}return{get:i,dispose:s}}class hw extends wo{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=qT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class dw extends wo{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const pw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mw=`uniform sampler2D shadow_pass;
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
}`;function gw(o,e,i){let s=new tS;const l=new re,f=new re,h=new on,d=new hw({depthPacking:jT}),p=new dw,y={},v=i.maxTextureSize,m={[Ts]:ai,[ai]:Ts,[Na]:Na},g=new bs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:pw,fragmentShader:mw}),M=g.clone();M.defines.HORIZONTAL_PASS=1;const E=new Pi;E.setAttribute("position",new Zi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new Mi(E,g),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ux;let x=this.type;this.render=function(P,N,F){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||P.length===0)return;const D=o.getRenderTarget(),R=o.getActiveCubeFace(),G=o.getActiveMipmapLevel(),at=o.state;at.setBlending(Ms),at.buffers.color.setClear(1,1,1,1),at.buffers.depth.setTest(!0),at.setScissorTest(!1);const tt=x!==Ua&&this.type===Ua,et=x===Ua&&this.type!==Ua;for(let ut=0,q=P.length;ut<q;ut++){const lt=P[ut],H=lt.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",lt,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;l.copy(H.mapSize);const ot=H.getFrameExtents();if(l.multiply(ot),f.copy(H.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(f.x=Math.floor(v/ot.x),l.x=f.x*ot.x,H.mapSize.x=f.x),l.y>v&&(f.y=Math.floor(v/ot.y),l.y=f.y*ot.y,H.mapSize.y=f.y)),H.map===null||tt===!0||et===!0){const bt=this.type!==Ua?{minFilter:Wi,magFilter:Wi}:{};H.map!==null&&H.map.dispose(),H.map=new sr(l.x,l.y,bt),H.map.texture.name=lt.name+".shadowMap",H.camera.updateProjectionMatrix()}o.setRenderTarget(H.map),o.clear();const dt=H.getViewportCount();for(let bt=0;bt<dt;bt++){const It=H.getViewport(bt);h.set(f.x*It.x,f.y*It.y,f.x*It.z,f.y*It.w),at.viewport(h),H.updateMatrices(lt,bt),s=H.getFrustum(),U(N,F,H.camera,lt,this.type)}H.isPointLightShadow!==!0&&this.type===Ua&&I(H,F),H.needsUpdate=!1}x=this.type,S.needsUpdate=!1,o.setRenderTarget(D,R,G)};function I(P,N){const F=e.update(A);g.defines.VSM_SAMPLES!==P.blurSamples&&(g.defines.VSM_SAMPLES=P.blurSamples,M.defines.VSM_SAMPLES=P.blurSamples,g.needsUpdate=!0,M.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new sr(l.x,l.y)),g.uniforms.shadow_pass.value=P.map.texture,g.uniforms.resolution.value=P.mapSize,g.uniforms.radius.value=P.radius,o.setRenderTarget(P.mapPass),o.clear(),o.renderBufferDirect(N,null,F,g,A,null),M.uniforms.shadow_pass.value=P.mapPass.texture,M.uniforms.resolution.value=P.mapSize,M.uniforms.radius.value=P.radius,o.setRenderTarget(P.map),o.clear(),o.renderBufferDirect(N,null,F,M,A,null)}function O(P,N,F,D){let R=null;const G=F.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(G!==void 0)R=G;else if(R=F.isPointLight===!0?p:d,o.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){const at=R.uuid,tt=N.uuid;let et=y[at];et===void 0&&(et={},y[at]=et);let ut=et[tt];ut===void 0&&(ut=R.clone(),et[tt]=ut,N.addEventListener("dispose",z)),R=ut}if(R.visible=N.visible,R.wireframe=N.wireframe,D===Ua?R.side=N.shadowSide!==null?N.shadowSide:N.side:R.side=N.shadowSide!==null?N.shadowSide:m[N.side],R.alphaMap=N.alphaMap,R.alphaTest=N.alphaTest,R.map=N.map,R.clipShadows=N.clipShadows,R.clippingPlanes=N.clippingPlanes,R.clipIntersection=N.clipIntersection,R.displacementMap=N.displacementMap,R.displacementScale=N.displacementScale,R.displacementBias=N.displacementBias,R.wireframeLinewidth=N.wireframeLinewidth,R.linewidth=N.linewidth,F.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const at=o.properties.get(R);at.light=F}return R}function U(P,N,F,D,R){if(P.visible===!1)return;if(P.layers.test(N.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&R===Ua)&&(!P.frustumCulled||s.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,P.matrixWorld);const tt=e.update(P),et=P.material;if(Array.isArray(et)){const ut=tt.groups;for(let q=0,lt=ut.length;q<lt;q++){const H=ut[q],ot=et[H.materialIndex];if(ot&&ot.visible){const dt=O(P,ot,D,R);P.onBeforeShadow(o,P,N,F,tt,dt,H),o.renderBufferDirect(F,null,tt,dt,P,H),P.onAfterShadow(o,P,N,F,tt,dt,H)}}}else if(et.visible){const ut=O(P,et,D,R);P.onBeforeShadow(o,P,N,F,tt,ut,null),o.renderBufferDirect(F,null,tt,ut,P,null),P.onAfterShadow(o,P,N,F,tt,ut,null)}}const at=P.children;for(let tt=0,et=at.length;tt<et;tt++)U(at[tt],N,F,D,R)}function z(P){P.target.removeEventListener("dispose",z);for(const F in y){const D=y[F],R=P.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}const _w={[Cp]:wp,[Dp]:Lp,[Up]:Op,[So]:Np,[wp]:Cp,[Lp]:Dp,[Op]:Up,[Np]:So};function vw(o,e){function i(){let V=!1;const At=new on;let ft=null;const gt=new on(0,0,0,0);return{setMask:function(Ct){ft!==Ct&&!V&&(o.colorMask(Ct,Ct,Ct,Ct),ft=Ct)},setLocked:function(Ct){V=Ct},setClear:function(Ct,Rt,te,he,We){We===!0&&(Ct*=he,Rt*=he,te*=he),At.set(Ct,Rt,te,he),gt.equals(At)===!1&&(o.clearColor(Ct,Rt,te,he),gt.copy(At))},reset:function(){V=!1,ft=null,gt.set(-1,0,0,0)}}}function s(){let V=!1,At=!1,ft=null,gt=null,Ct=null;return{setReversed:function(Rt){if(At!==Rt){const te=e.get("EXT_clip_control");At?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT);const he=Ct;Ct=null,this.setClear(he)}At=Rt},getReversed:function(){return At},setTest:function(Rt){Rt?pt(o.DEPTH_TEST):Dt(o.DEPTH_TEST)},setMask:function(Rt){ft!==Rt&&!V&&(o.depthMask(Rt),ft=Rt)},setFunc:function(Rt){if(At&&(Rt=_w[Rt]),gt!==Rt){switch(Rt){case Cp:o.depthFunc(o.NEVER);break;case wp:o.depthFunc(o.ALWAYS);break;case Dp:o.depthFunc(o.LESS);break;case So:o.depthFunc(o.LEQUAL);break;case Up:o.depthFunc(o.EQUAL);break;case Np:o.depthFunc(o.GEQUAL);break;case Lp:o.depthFunc(o.GREATER);break;case Op:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}gt=Rt}},setLocked:function(Rt){V=Rt},setClear:function(Rt){Ct!==Rt&&(At&&(Rt=1-Rt),o.clearDepth(Rt),Ct=Rt)},reset:function(){V=!1,ft=null,gt=null,Ct=null,At=!1}}}function l(){let V=!1,At=null,ft=null,gt=null,Ct=null,Rt=null,te=null,he=null,We=null;return{setTest:function(de){V||(de?pt(o.STENCIL_TEST):Dt(o.STENCIL_TEST))},setMask:function(de){At!==de&&!V&&(o.stencilMask(de),At=de)},setFunc:function(de,De,Oe){(ft!==de||gt!==De||Ct!==Oe)&&(o.stencilFunc(de,De,Oe),ft=de,gt=De,Ct=Oe)},setOp:function(de,De,Oe){(Rt!==de||te!==De||he!==Oe)&&(o.stencilOp(de,De,Oe),Rt=de,te=De,he=Oe)},setLocked:function(de){V=de},setClear:function(de){We!==de&&(o.clearStencil(de),We=de)},reset:function(){V=!1,At=null,ft=null,gt=null,Ct=null,Rt=null,te=null,he=null,We=null}}}const f=new i,h=new s,d=new l,p=new WeakMap,y=new WeakMap;let v={},m={},g=new WeakMap,M=[],E=null,A=!1,S=null,x=null,I=null,O=null,U=null,z=null,P=null,N=new Ce(0,0,0),F=0,D=!1,R=null,G=null,at=null,tt=null,et=null;const ut=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,lt=0;const H=o.getParameter(o.VERSION);H.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(H)[1]),q=lt>=1):H.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),q=lt>=2);let ot=null,dt={};const bt=o.getParameter(o.SCISSOR_BOX),It=o.getParameter(o.VIEWPORT),se=new on().fromArray(bt),C=new on().fromArray(It);function Y(V,At,ft,gt){const Ct=new Uint8Array(4),Rt=o.createTexture();o.bindTexture(V,Rt),o.texParameteri(V,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(V,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let te=0;te<ft;te++)V===o.TEXTURE_3D||V===o.TEXTURE_2D_ARRAY?o.texImage3D(At,0,o.RGBA,1,1,gt,0,o.RGBA,o.UNSIGNED_BYTE,Ct):o.texImage2D(At+te,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ct);return Rt}const _t={};_t[o.TEXTURE_2D]=Y(o.TEXTURE_2D,o.TEXTURE_2D,1),_t[o.TEXTURE_CUBE_MAP]=Y(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[o.TEXTURE_2D_ARRAY]=Y(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),_t[o.TEXTURE_3D]=Y(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),pt(o.DEPTH_TEST),h.setFunc(So),le(!1),ne(sy),pt(o.CULL_FACE),K(Ms);function pt(V){v[V]!==!0&&(o.enable(V),v[V]=!0)}function Dt(V){v[V]!==!1&&(o.disable(V),v[V]=!1)}function Nt(V,At){return m[V]!==At?(o.bindFramebuffer(V,At),m[V]=At,V===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=At),V===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=At),!0):!1}function zt(V,At){let ft=M,gt=!1;if(V){ft=g.get(At),ft===void 0&&(ft=[],g.set(At,ft));const Ct=V.textures;if(ft.length!==Ct.length||ft[0]!==o.COLOR_ATTACHMENT0){for(let Rt=0,te=Ct.length;Rt<te;Rt++)ft[Rt]=o.COLOR_ATTACHMENT0+Rt;ft.length=Ct.length,gt=!0}}else ft[0]!==o.BACK&&(ft[0]=o.BACK,gt=!0);gt&&o.drawBuffers(ft)}function Ut(V){return E!==V?(o.useProgram(V),E=V,!0):!1}const Lt={[tr]:o.FUNC_ADD,[yT]:o.FUNC_SUBTRACT,[xT]:o.FUNC_REVERSE_SUBTRACT};Lt[ST]=o.MIN,Lt[MT]=o.MAX;const we={[ET]:o.ZERO,[TT]:o.ONE,[bT]:o.SRC_COLOR,[Ap]:o.SRC_ALPHA,[UT]:o.SRC_ALPHA_SATURATE,[wT]:o.DST_COLOR,[RT]:o.DST_ALPHA,[AT]:o.ONE_MINUS_SRC_COLOR,[Rp]:o.ONE_MINUS_SRC_ALPHA,[DT]:o.ONE_MINUS_DST_COLOR,[CT]:o.ONE_MINUS_DST_ALPHA,[NT]:o.CONSTANT_COLOR,[LT]:o.ONE_MINUS_CONSTANT_COLOR,[OT]:o.CONSTANT_ALPHA,[PT]:o.ONE_MINUS_CONSTANT_ALPHA};function K(V,At,ft,gt,Ct,Rt,te,he,We,de){if(V===Ms){A===!0&&(Dt(o.BLEND),A=!1);return}if(A===!1&&(pt(o.BLEND),A=!0),V!==vT){if(V!==S||de!==D){if((x!==tr||U!==tr)&&(o.blendEquation(o.FUNC_ADD),x=tr,U=tr),de)switch(V){case _o:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case ry:o.blendFunc(o.ONE,o.ONE);break;case oy:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case ly:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case _o:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case ry:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case oy:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case ly:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}I=null,O=null,z=null,P=null,N.set(0,0,0),F=0,S=V,D=de}return}Ct=Ct||At,Rt=Rt||ft,te=te||gt,(At!==x||Ct!==U)&&(o.blendEquationSeparate(Lt[At],Lt[Ct]),x=At,U=Ct),(ft!==I||gt!==O||Rt!==z||te!==P)&&(o.blendFuncSeparate(we[ft],we[gt],we[Rt],we[te]),I=ft,O=gt,z=Rt,P=te),(he.equals(N)===!1||We!==F)&&(o.blendColor(he.r,he.g,he.b,We),N.copy(he),F=We),S=V,D=!1}function $e(V,At){V.side===Na?Dt(o.CULL_FACE):pt(o.CULL_FACE);let ft=V.side===ai;At&&(ft=!ft),le(ft),V.blending===_o&&V.transparent===!1?K(Ms):K(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),h.setFunc(V.depthFunc),h.setTest(V.depthTest),h.setMask(V.depthWrite),f.setMask(V.colorWrite);const gt=V.stencilWrite;d.setTest(gt),gt&&(d.setMask(V.stencilWriteMask),d.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),d.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ve(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?pt(o.SAMPLE_ALPHA_TO_COVERAGE):Dt(o.SAMPLE_ALPHA_TO_COVERAGE)}function le(V){R!==V&&(V?o.frontFace(o.CW):o.frontFace(o.CCW),R=V)}function ne(V){V!==mT?(pt(o.CULL_FACE),V!==G&&(V===sy?o.cullFace(o.BACK):V===gT?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Dt(o.CULL_FACE),G=V}function Pt(V){V!==at&&(q&&o.lineWidth(V),at=V)}function ve(V,At,ft){V?(pt(o.POLYGON_OFFSET_FILL),(tt!==At||et!==ft)&&(o.polygonOffset(At,ft),tt=At,et=ft)):Dt(o.POLYGON_OFFSET_FILL)}function Jt(V){V?pt(o.SCISSOR_TEST):Dt(o.SCISSOR_TEST)}function L(V){V===void 0&&(V=o.TEXTURE0+ut-1),ot!==V&&(o.activeTexture(V),ot=V)}function b(V,At,ft){ft===void 0&&(ot===null?ft=o.TEXTURE0+ut-1:ft=ot);let gt=dt[ft];gt===void 0&&(gt={type:void 0,texture:void 0},dt[ft]=gt),(gt.type!==V||gt.texture!==At)&&(ot!==ft&&(o.activeTexture(ft),ot=ft),o.bindTexture(V,At||_t[V]),gt.type=V,gt.texture=At)}function st(){const V=dt[ot];V!==void 0&&V.type!==void 0&&(o.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Mt(){try{o.compressedTexImage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Tt(){try{o.compressedTexImage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function xt(){try{o.texSubImage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function jt(){try{o.texSubImage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Bt(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ft(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ye(){try{o.texStorage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Et(){try{o.texStorage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Xt(){try{o.texImage2D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ie(){try{o.texImage3D.apply(o,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function mt(V){se.equals(V)===!1&&(o.scissor(V.x,V.y,V.z,V.w),se.copy(V))}function St(V){C.equals(V)===!1&&(o.viewport(V.x,V.y,V.z,V.w),C.copy(V))}function qt(V,At){let ft=y.get(At);ft===void 0&&(ft=new WeakMap,y.set(At,ft));let gt=ft.get(V);gt===void 0&&(gt=o.getUniformBlockIndex(At,V.name),ft.set(V,gt))}function kt(V,At){const gt=y.get(At).get(V);p.get(At)!==gt&&(o.uniformBlockBinding(At,gt,V.__bindingPointIndex),p.set(At,gt))}function fe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},ot=null,dt={},m={},g=new WeakMap,M=[],E=null,A=!1,S=null,x=null,I=null,O=null,U=null,z=null,P=null,N=new Ce(0,0,0),F=0,D=!1,R=null,G=null,at=null,tt=null,et=null,se.set(0,0,o.canvas.width,o.canvas.height),C.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:pt,disable:Dt,bindFramebuffer:Nt,drawBuffers:zt,useProgram:Ut,setBlending:K,setMaterial:$e,setFlipSided:le,setCullFace:ne,setLineWidth:Pt,setPolygonOffset:ve,setScissorTest:Jt,activeTexture:L,bindTexture:b,unbindTexture:st,compressedTexImage2D:Mt,compressedTexImage3D:Tt,texImage2D:Xt,texImage3D:ie,updateUBOMapping:qt,uniformBlockBinding:kt,texStorage2D:ye,texStorage3D:Et,texSubImage2D:xt,texSubImage3D:jt,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Ft,scissor:mt,viewport:St,reset:fe}}function nx(o,e,i,s){const l=yw(s);switch(i){case Ix:return o*e;case Fx:return o*e;case Hx:return o*e*2;case Gx:return o*e/l.components*l.byteLength;case bm:return o*e/l.components*l.byteLength;case Vx:return o*e*2/l.components*l.byteLength;case Am:return o*e*2/l.components*l.byteLength;case Bx:return o*e*3/l.components*l.byteLength;case ji:return o*e*4/l.components*l.byteLength;case Rm:return o*e*4/l.components*l.byteLength;case Vc:case Xc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case kc:case Yc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Hp:case Vp:return Math.max(o,16)*Math.max(e,8)/4;case Fp:case Gp:return Math.max(o,8)*Math.max(e,8)/2;case Xp:case kp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Yp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case qp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case jp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Wp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Zp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Kp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Qp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Jp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case $p:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case tm:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case em:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case nm:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case im:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case am:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case sm:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case qc:case rm:case om:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Xx:case lm:return Math.ceil(o/4)*Math.ceil(e/4)*8;case um:case cm:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function yw(o){switch(o){case Ia:case Ox:return{byteLength:1,components:1};case Bl:case Px:case Gl:return{byteLength:2,components:1};case Em:case Tm:return{byteLength:2,components:4};case ar:case Mm:case La:return{byteLength:4,components:1};case zx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}function xw(o,e,i,s,l,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),y=new re,v=new WeakMap;let m;const g=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(L,b){return M?new OffscreenCanvas(L,b):Qc("canvas")}function A(L,b,st){let Mt=1;const Tt=Jt(L);if((Tt.width>st||Tt.height>st)&&(Mt=st/Math.max(Tt.width,Tt.height)),Mt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const xt=Math.floor(Mt*Tt.width),jt=Math.floor(Mt*Tt.height);m===void 0&&(m=E(xt,jt));const Bt=b?E(xt,jt):m;return Bt.width=xt,Bt.height=jt,Bt.getContext("2d").drawImage(L,0,0,xt,jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Tt.width+"x"+Tt.height+") to ("+xt+"x"+jt+")."),Bt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Tt.width+"x"+Tt.height+")."),L;return L}function S(L){return L.generateMipmaps}function x(L){o.generateMipmap(L)}function I(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function O(L,b,st,Mt,Tt=!1){if(L!==null){if(o[L]!==void 0)return o[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let xt=b;if(b===o.RED&&(st===o.FLOAT&&(xt=o.R32F),st===o.HALF_FLOAT&&(xt=o.R16F),st===o.UNSIGNED_BYTE&&(xt=o.R8)),b===o.RED_INTEGER&&(st===o.UNSIGNED_BYTE&&(xt=o.R8UI),st===o.UNSIGNED_SHORT&&(xt=o.R16UI),st===o.UNSIGNED_INT&&(xt=o.R32UI),st===o.BYTE&&(xt=o.R8I),st===o.SHORT&&(xt=o.R16I),st===o.INT&&(xt=o.R32I)),b===o.RG&&(st===o.FLOAT&&(xt=o.RG32F),st===o.HALF_FLOAT&&(xt=o.RG16F),st===o.UNSIGNED_BYTE&&(xt=o.RG8)),b===o.RG_INTEGER&&(st===o.UNSIGNED_BYTE&&(xt=o.RG8UI),st===o.UNSIGNED_SHORT&&(xt=o.RG16UI),st===o.UNSIGNED_INT&&(xt=o.RG32UI),st===o.BYTE&&(xt=o.RG8I),st===o.SHORT&&(xt=o.RG16I),st===o.INT&&(xt=o.RG32I)),b===o.RGB_INTEGER&&(st===o.UNSIGNED_BYTE&&(xt=o.RGB8UI),st===o.UNSIGNED_SHORT&&(xt=o.RGB16UI),st===o.UNSIGNED_INT&&(xt=o.RGB32UI),st===o.BYTE&&(xt=o.RGB8I),st===o.SHORT&&(xt=o.RGB16I),st===o.INT&&(xt=o.RGB32I)),b===o.RGBA_INTEGER&&(st===o.UNSIGNED_BYTE&&(xt=o.RGBA8UI),st===o.UNSIGNED_SHORT&&(xt=o.RGBA16UI),st===o.UNSIGNED_INT&&(xt=o.RGBA32UI),st===o.BYTE&&(xt=o.RGBA8I),st===o.SHORT&&(xt=o.RGBA16I),st===o.INT&&(xt=o.RGBA32I)),b===o.RGB&&st===o.UNSIGNED_INT_5_9_9_9_REV&&(xt=o.RGB9_E5),b===o.RGBA){const jt=Tt?af:Le.getTransfer(Mt);st===o.FLOAT&&(xt=o.RGBA32F),st===o.HALF_FLOAT&&(xt=o.RGBA16F),st===o.UNSIGNED_BYTE&&(xt=jt===qe?o.SRGB8_ALPHA8:o.RGBA8),st===o.UNSIGNED_SHORT_4_4_4_4&&(xt=o.RGBA4),st===o.UNSIGNED_SHORT_5_5_5_1&&(xt=o.RGB5_A1)}return(xt===o.R16F||xt===o.R32F||xt===o.RG16F||xt===o.RG32F||xt===o.RGBA16F||xt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),xt}function U(L,b){let st;return L?b===null||b===ar||b===To?st=o.DEPTH24_STENCIL8:b===La?st=o.DEPTH32F_STENCIL8:b===Bl&&(st=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ar||b===To?st=o.DEPTH_COMPONENT24:b===La?st=o.DEPTH_COMPONENT32F:b===Bl&&(st=o.DEPTH_COMPONENT16),st}function z(L,b){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==Wi&&L.minFilter!==ua?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function P(L){const b=L.target;b.removeEventListener("dispose",P),F(b),b.isVideoTexture&&v.delete(b)}function N(L){const b=L.target;b.removeEventListener("dispose",N),R(b)}function F(L){const b=s.get(L);if(b.__webglInit===void 0)return;const st=L.source,Mt=g.get(st);if(Mt){const Tt=Mt[b.__cacheKey];Tt.usedTimes--,Tt.usedTimes===0&&D(L),Object.keys(Mt).length===0&&g.delete(st)}s.remove(L)}function D(L){const b=s.get(L);o.deleteTexture(b.__webglTexture);const st=L.source,Mt=g.get(st);delete Mt[b.__cacheKey],h.memory.textures--}function R(L){const b=s.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),s.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Mt=0;Mt<6;Mt++){if(Array.isArray(b.__webglFramebuffer[Mt]))for(let Tt=0;Tt<b.__webglFramebuffer[Mt].length;Tt++)o.deleteFramebuffer(b.__webglFramebuffer[Mt][Tt]);else o.deleteFramebuffer(b.__webglFramebuffer[Mt]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[Mt])}else{if(Array.isArray(b.__webglFramebuffer))for(let Mt=0;Mt<b.__webglFramebuffer.length;Mt++)o.deleteFramebuffer(b.__webglFramebuffer[Mt]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Mt=0;Mt<b.__webglColorRenderbuffer.length;Mt++)b.__webglColorRenderbuffer[Mt]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[Mt]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const st=L.textures;for(let Mt=0,Tt=st.length;Mt<Tt;Mt++){const xt=s.get(st[Mt]);xt.__webglTexture&&(o.deleteTexture(xt.__webglTexture),h.memory.textures--),s.remove(st[Mt])}s.remove(L)}let G=0;function at(){G=0}function tt(){const L=G;return L>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+l.maxTextures),G+=1,L}function et(L){const b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function ut(L,b){const st=s.get(L);if(L.isVideoTexture&&Pt(L),L.isRenderTargetTexture===!1&&L.version>0&&st.__version!==L.version){const Mt=L.image;if(Mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{C(st,L,b);return}}i.bindTexture(o.TEXTURE_2D,st.__webglTexture,o.TEXTURE0+b)}function q(L,b){const st=s.get(L);if(L.version>0&&st.__version!==L.version){C(st,L,b);return}i.bindTexture(o.TEXTURE_2D_ARRAY,st.__webglTexture,o.TEXTURE0+b)}function lt(L,b){const st=s.get(L);if(L.version>0&&st.__version!==L.version){C(st,L,b);return}i.bindTexture(o.TEXTURE_3D,st.__webglTexture,o.TEXTURE0+b)}function H(L,b){const st=s.get(L);if(L.version>0&&st.__version!==L.version){Y(st,L,b);return}i.bindTexture(o.TEXTURE_CUBE_MAP,st.__webglTexture,o.TEXTURE0+b)}const ot={[Ip]:o.REPEAT,[nr]:o.CLAMP_TO_EDGE,[Bp]:o.MIRRORED_REPEAT},dt={[Wi]:o.NEAREST,[YT]:o.NEAREST_MIPMAP_NEAREST,[cc]:o.NEAREST_MIPMAP_LINEAR,[ua]:o.LINEAR,[Hd]:o.LINEAR_MIPMAP_NEAREST,[ir]:o.LINEAR_MIPMAP_LINEAR},bt={[KT]:o.NEVER,[nb]:o.ALWAYS,[QT]:o.LESS,[kx]:o.LEQUAL,[JT]:o.EQUAL,[eb]:o.GEQUAL,[$T]:o.GREATER,[tb]:o.NOTEQUAL};function It(L,b){if(b.type===La&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===ua||b.magFilter===Hd||b.magFilter===cc||b.magFilter===ir||b.minFilter===ua||b.minFilter===Hd||b.minFilter===cc||b.minFilter===ir)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,ot[b.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,ot[b.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,ot[b.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,dt[b.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,dt[b.minFilter]),b.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,bt[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Wi||b.minFilter!==cc&&b.minFilter!==ir||b.type===La&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||s.get(b).__currentAnisotropy){const st=e.get("EXT_texture_filter_anisotropic");o.texParameterf(L,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,l.getMaxAnisotropy())),s.get(b).__currentAnisotropy=b.anisotropy}}}function se(L,b){let st=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",P));const Mt=b.source;let Tt=g.get(Mt);Tt===void 0&&(Tt={},g.set(Mt,Tt));const xt=et(b);if(xt!==L.__cacheKey){Tt[xt]===void 0&&(Tt[xt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,st=!0),Tt[xt].usedTimes++;const jt=Tt[L.__cacheKey];jt!==void 0&&(Tt[L.__cacheKey].usedTimes--,jt.usedTimes===0&&D(b)),L.__cacheKey=xt,L.__webglTexture=Tt[xt].texture}return st}function C(L,b,st){let Mt=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Mt=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Mt=o.TEXTURE_3D);const Tt=se(L,b),xt=b.source;i.bindTexture(Mt,L.__webglTexture,o.TEXTURE0+st);const jt=s.get(xt);if(xt.version!==jt.__version||Tt===!0){i.activeTexture(o.TEXTURE0+st);const Bt=Le.getPrimaries(Le.workingColorSpace),Ft=b.colorSpace===ys?null:Le.getPrimaries(b.colorSpace),ye=b.colorSpace===ys||Bt===Ft?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Et=A(b.image,!1,l.maxTextureSize);Et=ve(b,Et);const Xt=f.convert(b.format,b.colorSpace),ie=f.convert(b.type);let mt=O(b.internalFormat,Xt,ie,b.colorSpace,b.isVideoTexture);It(Mt,b);let St;const qt=b.mipmaps,kt=b.isVideoTexture!==!0,fe=jt.__version===void 0||Tt===!0,V=xt.dataReady,At=z(b,Et);if(b.isDepthTexture)mt=U(b.format===bo,b.type),fe&&(kt?i.texStorage2D(o.TEXTURE_2D,1,mt,Et.width,Et.height):i.texImage2D(o.TEXTURE_2D,0,mt,Et.width,Et.height,0,Xt,ie,null));else if(b.isDataTexture)if(qt.length>0){kt&&fe&&i.texStorage2D(o.TEXTURE_2D,At,mt,qt[0].width,qt[0].height);for(let ft=0,gt=qt.length;ft<gt;ft++)St=qt[ft],kt?V&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,St.width,St.height,Xt,ie,St.data):i.texImage2D(o.TEXTURE_2D,ft,mt,St.width,St.height,0,Xt,ie,St.data);b.generateMipmaps=!1}else kt?(fe&&i.texStorage2D(o.TEXTURE_2D,At,mt,Et.width,Et.height),V&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Et.width,Et.height,Xt,ie,Et.data)):i.texImage2D(o.TEXTURE_2D,0,mt,Et.width,Et.height,0,Xt,ie,Et.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){kt&&fe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,At,mt,qt[0].width,qt[0].height,Et.depth);for(let ft=0,gt=qt.length;ft<gt;ft++)if(St=qt[ft],b.format!==ji)if(Xt!==null)if(kt){if(V)if(b.layerUpdates.size>0){const Ct=nx(St.width,St.height,b.format,b.type);for(const Rt of b.layerUpdates){const te=St.data.subarray(Rt*Ct/St.data.BYTES_PER_ELEMENT,(Rt+1)*Ct/St.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,Rt,St.width,St.height,1,Xt,te)}b.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,0,St.width,St.height,Et.depth,Xt,St.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ft,mt,St.width,St.height,Et.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?V&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,0,St.width,St.height,Et.depth,Xt,ie,St.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ft,mt,St.width,St.height,Et.depth,0,Xt,ie,St.data)}else{kt&&fe&&i.texStorage2D(o.TEXTURE_2D,At,mt,qt[0].width,qt[0].height);for(let ft=0,gt=qt.length;ft<gt;ft++)St=qt[ft],b.format!==ji?Xt!==null?kt?V&&i.compressedTexSubImage2D(o.TEXTURE_2D,ft,0,0,St.width,St.height,Xt,St.data):i.compressedTexImage2D(o.TEXTURE_2D,ft,mt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?V&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,St.width,St.height,Xt,ie,St.data):i.texImage2D(o.TEXTURE_2D,ft,mt,St.width,St.height,0,Xt,ie,St.data)}else if(b.isDataArrayTexture)if(kt){if(fe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,At,mt,Et.width,Et.height,Et.depth),V)if(b.layerUpdates.size>0){const ft=nx(Et.width,Et.height,b.format,b.type);for(const gt of b.layerUpdates){const Ct=Et.data.subarray(gt*ft/Et.data.BYTES_PER_ELEMENT,(gt+1)*ft/Et.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,gt,Et.width,Et.height,1,Xt,ie,Ct)}b.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,Xt,ie,Et.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,mt,Et.width,Et.height,Et.depth,0,Xt,ie,Et.data);else if(b.isData3DTexture)kt?(fe&&i.texStorage3D(o.TEXTURE_3D,At,mt,Et.width,Et.height,Et.depth),V&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,Xt,ie,Et.data)):i.texImage3D(o.TEXTURE_3D,0,mt,Et.width,Et.height,Et.depth,0,Xt,ie,Et.data);else if(b.isFramebufferTexture){if(fe)if(kt)i.texStorage2D(o.TEXTURE_2D,At,mt,Et.width,Et.height);else{let ft=Et.width,gt=Et.height;for(let Ct=0;Ct<At;Ct++)i.texImage2D(o.TEXTURE_2D,Ct,mt,ft,gt,0,Xt,ie,null),ft>>=1,gt>>=1}}else if(qt.length>0){if(kt&&fe){const ft=Jt(qt[0]);i.texStorage2D(o.TEXTURE_2D,At,mt,ft.width,ft.height)}for(let ft=0,gt=qt.length;ft<gt;ft++)St=qt[ft],kt?V&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,Xt,ie,St):i.texImage2D(o.TEXTURE_2D,ft,mt,Xt,ie,St);b.generateMipmaps=!1}else if(kt){if(fe){const ft=Jt(Et);i.texStorage2D(o.TEXTURE_2D,At,mt,ft.width,ft.height)}V&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Xt,ie,Et)}else i.texImage2D(o.TEXTURE_2D,0,mt,Xt,ie,Et);S(b)&&x(Mt),jt.__version=xt.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Y(L,b,st){if(b.image.length!==6)return;const Mt=se(L,b),Tt=b.source;i.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+st);const xt=s.get(Tt);if(Tt.version!==xt.__version||Mt===!0){i.activeTexture(o.TEXTURE0+st);const jt=Le.getPrimaries(Le.workingColorSpace),Bt=b.colorSpace===ys?null:Le.getPrimaries(b.colorSpace),Ft=b.colorSpace===ys||jt===Bt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);const ye=b.isCompressedTexture||b.image[0].isCompressedTexture,Et=b.image[0]&&b.image[0].isDataTexture,Xt=[];for(let gt=0;gt<6;gt++)!ye&&!Et?Xt[gt]=A(b.image[gt],!0,l.maxCubemapSize):Xt[gt]=Et?b.image[gt].image:b.image[gt],Xt[gt]=ve(b,Xt[gt]);const ie=Xt[0],mt=f.convert(b.format,b.colorSpace),St=f.convert(b.type),qt=O(b.internalFormat,mt,St,b.colorSpace),kt=b.isVideoTexture!==!0,fe=xt.__version===void 0||Mt===!0,V=Tt.dataReady;let At=z(b,ie);It(o.TEXTURE_CUBE_MAP,b);let ft;if(ye){kt&&fe&&i.texStorage2D(o.TEXTURE_CUBE_MAP,At,qt,ie.width,ie.height);for(let gt=0;gt<6;gt++){ft=Xt[gt].mipmaps;for(let Ct=0;Ct<ft.length;Ct++){const Rt=ft[Ct];b.format!==ji?mt!==null?kt?V&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ct,0,0,Rt.width,Rt.height,mt,Rt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ct,qt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ct,0,0,Rt.width,Rt.height,mt,St,Rt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ct,qt,Rt.width,Rt.height,0,mt,St,Rt.data)}}}else{if(ft=b.mipmaps,kt&&fe){ft.length>0&&At++;const gt=Jt(Xt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,At,qt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(Et){kt?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Xt[gt].width,Xt[gt].height,mt,St,Xt[gt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,qt,Xt[gt].width,Xt[gt].height,0,mt,St,Xt[gt].data);for(let Ct=0;Ct<ft.length;Ct++){const te=ft[Ct].image[gt].image;kt?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ct+1,0,0,te.width,te.height,mt,St,te.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ct+1,qt,te.width,te.height,0,mt,St,te.data)}}else{kt?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,mt,St,Xt[gt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,qt,mt,St,Xt[gt]);for(let Ct=0;Ct<ft.length;Ct++){const Rt=ft[Ct];kt?V&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ct+1,0,0,mt,St,Rt.image[gt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Ct+1,qt,mt,St,Rt.image[gt])}}}S(b)&&x(o.TEXTURE_CUBE_MAP),xt.__version=Tt.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function _t(L,b,st,Mt,Tt,xt){const jt=f.convert(st.format,st.colorSpace),Bt=f.convert(st.type),Ft=O(st.internalFormat,jt,Bt,st.colorSpace),ye=s.get(b),Et=s.get(st);if(Et.__renderTarget=b,!ye.__hasExternalTextures){const Xt=Math.max(1,b.width>>xt),ie=Math.max(1,b.height>>xt);Tt===o.TEXTURE_3D||Tt===o.TEXTURE_2D_ARRAY?i.texImage3D(Tt,xt,Ft,Xt,ie,b.depth,0,jt,Bt,null):i.texImage2D(Tt,xt,Ft,Xt,ie,0,jt,Bt,null)}i.bindFramebuffer(o.FRAMEBUFFER,L),ne(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Mt,Tt,Et.__webglTexture,0,le(b)):(Tt===o.TEXTURE_2D||Tt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Tt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Mt,Tt,Et.__webglTexture,xt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function pt(L,b,st){if(o.bindRenderbuffer(o.RENDERBUFFER,L),b.depthBuffer){const Mt=b.depthTexture,Tt=Mt&&Mt.isDepthTexture?Mt.type:null,xt=U(b.stencilBuffer,Tt),jt=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Bt=le(b);ne(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Bt,xt,b.width,b.height):st?o.renderbufferStorageMultisample(o.RENDERBUFFER,Bt,xt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,xt,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,jt,o.RENDERBUFFER,L)}else{const Mt=b.textures;for(let Tt=0;Tt<Mt.length;Tt++){const xt=Mt[Tt],jt=f.convert(xt.format,xt.colorSpace),Bt=f.convert(xt.type),Ft=O(xt.internalFormat,jt,Bt,xt.colorSpace),ye=le(b);st&&ne(b)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ye,Ft,b.width,b.height):ne(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ye,Ft,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,Ft,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Dt(L,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Mt=s.get(b.depthTexture);Mt.__renderTarget=b,(!Mt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),ut(b.depthTexture,0);const Tt=Mt.__webglTexture,xt=le(b);if(b.depthTexture.format===vo)ne(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Tt,0,xt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Tt,0);else if(b.depthTexture.format===bo)ne(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Tt,0,xt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Tt,0);else throw new Error("Unknown depthTexture format")}function Nt(L){const b=s.get(L),st=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){const Mt=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Mt){const Tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Mt.removeEventListener("dispose",Tt)};Mt.addEventListener("dispose",Tt),b.__depthDisposeCallback=Tt}b.__boundDepthTexture=Mt}if(L.depthTexture&&!b.__autoAllocateDepthBuffer){if(st)throw new Error("target.depthTexture not supported in Cube render targets");Dt(b.__webglFramebuffer,L)}else if(st){b.__webglDepthbuffer=[];for(let Mt=0;Mt<6;Mt++)if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[Mt]),b.__webglDepthbuffer[Mt]===void 0)b.__webglDepthbuffer[Mt]=o.createRenderbuffer(),pt(b.__webglDepthbuffer[Mt],L,!1);else{const Tt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,xt=b.__webglDepthbuffer[Mt];o.bindRenderbuffer(o.RENDERBUFFER,xt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Tt,o.RENDERBUFFER,xt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),pt(b.__webglDepthbuffer,L,!1);else{const Mt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Tt=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Tt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,Tt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function zt(L,b,st){const Mt=s.get(L);b!==void 0&&_t(Mt.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),st!==void 0&&Nt(L)}function Ut(L){const b=L.texture,st=s.get(L),Mt=s.get(b);L.addEventListener("dispose",N);const Tt=L.textures,xt=L.isWebGLCubeRenderTarget===!0,jt=Tt.length>1;if(jt||(Mt.__webglTexture===void 0&&(Mt.__webglTexture=o.createTexture()),Mt.__version=b.version,h.memory.textures++),xt){st.__webglFramebuffer=[];for(let Bt=0;Bt<6;Bt++)if(b.mipmaps&&b.mipmaps.length>0){st.__webglFramebuffer[Bt]=[];for(let Ft=0;Ft<b.mipmaps.length;Ft++)st.__webglFramebuffer[Bt][Ft]=o.createFramebuffer()}else st.__webglFramebuffer[Bt]=o.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){st.__webglFramebuffer=[];for(let Bt=0;Bt<b.mipmaps.length;Bt++)st.__webglFramebuffer[Bt]=o.createFramebuffer()}else st.__webglFramebuffer=o.createFramebuffer();if(jt)for(let Bt=0,Ft=Tt.length;Bt<Ft;Bt++){const ye=s.get(Tt[Bt]);ye.__webglTexture===void 0&&(ye.__webglTexture=o.createTexture(),h.memory.textures++)}if(L.samples>0&&ne(L)===!1){st.__webglMultisampledFramebuffer=o.createFramebuffer(),st.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let Bt=0;Bt<Tt.length;Bt++){const Ft=Tt[Bt];st.__webglColorRenderbuffer[Bt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,st.__webglColorRenderbuffer[Bt]);const ye=f.convert(Ft.format,Ft.colorSpace),Et=f.convert(Ft.type),Xt=O(Ft.internalFormat,ye,Et,Ft.colorSpace,L.isXRRenderTarget===!0),ie=le(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,ie,Xt,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Bt,o.RENDERBUFFER,st.__webglColorRenderbuffer[Bt])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(st.__webglDepthRenderbuffer=o.createRenderbuffer(),pt(st.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(xt){i.bindTexture(o.TEXTURE_CUBE_MAP,Mt.__webglTexture),It(o.TEXTURE_CUBE_MAP,b);for(let Bt=0;Bt<6;Bt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Ft=0;Ft<b.mipmaps.length;Ft++)_t(st.__webglFramebuffer[Bt][Ft],L,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ft);else _t(st.__webglFramebuffer[Bt],L,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0);S(b)&&x(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(jt){for(let Bt=0,Ft=Tt.length;Bt<Ft;Bt++){const ye=Tt[Bt],Et=s.get(ye);i.bindTexture(o.TEXTURE_2D,Et.__webglTexture),It(o.TEXTURE_2D,ye),_t(st.__webglFramebuffer,L,ye,o.COLOR_ATTACHMENT0+Bt,o.TEXTURE_2D,0),S(ye)&&x(o.TEXTURE_2D)}i.unbindTexture()}else{let Bt=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Bt=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Bt,Mt.__webglTexture),It(Bt,b),b.mipmaps&&b.mipmaps.length>0)for(let Ft=0;Ft<b.mipmaps.length;Ft++)_t(st.__webglFramebuffer[Ft],L,b,o.COLOR_ATTACHMENT0,Bt,Ft);else _t(st.__webglFramebuffer,L,b,o.COLOR_ATTACHMENT0,Bt,0);S(b)&&x(Bt),i.unbindTexture()}L.depthBuffer&&Nt(L)}function Lt(L){const b=L.textures;for(let st=0,Mt=b.length;st<Mt;st++){const Tt=b[st];if(S(Tt)){const xt=I(L),jt=s.get(Tt).__webglTexture;i.bindTexture(xt,jt),x(xt),i.unbindTexture()}}}const we=[],K=[];function $e(L){if(L.samples>0){if(ne(L)===!1){const b=L.textures,st=L.width,Mt=L.height;let Tt=o.COLOR_BUFFER_BIT;const xt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,jt=s.get(L),Bt=b.length>1;if(Bt)for(let Ft=0;Ft<b.length;Ft++)i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ft,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ft,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,jt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let Ft=0;Ft<b.length;Ft++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Tt|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Tt|=o.STENCIL_BUFFER_BIT)),Bt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,jt.__webglColorRenderbuffer[Ft]);const ye=s.get(b[Ft]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,ye,0)}o.blitFramebuffer(0,0,st,Mt,0,0,st,Mt,Tt,o.NEAREST),p===!0&&(we.length=0,K.length=0,we.push(o.COLOR_ATTACHMENT0+Ft),L.depthBuffer&&L.resolveDepthBuffer===!1&&(we.push(xt),K.push(xt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,K)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,we))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Bt)for(let Ft=0;Ft<b.length;Ft++){i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ft,o.RENDERBUFFER,jt.__webglColorRenderbuffer[Ft]);const ye=s.get(b[Ft]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,jt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ft,o.TEXTURE_2D,ye,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,jt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&p){const b=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function le(L){return Math.min(l.maxSamples,L.samples)}function ne(L){const b=s.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Pt(L){const b=h.render.frame;v.get(L)!==b&&(v.set(L,b),L.update())}function ve(L,b){const st=L.colorSpace,Mt=L.format,Tt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||st!==Ro&&st!==ys&&(Le.getTransfer(st)===qe?(Mt!==ji||Tt!==Ia)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",st)),b}function Jt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(y.width=L.naturalWidth||L.width,y.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(y.width=L.displayWidth,y.height=L.displayHeight):(y.width=L.width,y.height=L.height),y}this.allocateTextureUnit=tt,this.resetTextureUnits=at,this.setTexture2D=ut,this.setTexture2DArray=q,this.setTexture3D=lt,this.setTextureCube=H,this.rebindTextures=zt,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=Lt,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=ne}function Sw(o,e){function i(s,l=ys){let f;const h=Le.getTransfer(l);if(s===Ia)return o.UNSIGNED_BYTE;if(s===Em)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Tm)return o.UNSIGNED_SHORT_5_5_5_1;if(s===zx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===Ox)return o.BYTE;if(s===Px)return o.SHORT;if(s===Bl)return o.UNSIGNED_SHORT;if(s===Mm)return o.INT;if(s===ar)return o.UNSIGNED_INT;if(s===La)return o.FLOAT;if(s===Gl)return o.HALF_FLOAT;if(s===Ix)return o.ALPHA;if(s===Bx)return o.RGB;if(s===ji)return o.RGBA;if(s===Fx)return o.LUMINANCE;if(s===Hx)return o.LUMINANCE_ALPHA;if(s===vo)return o.DEPTH_COMPONENT;if(s===bo)return o.DEPTH_STENCIL;if(s===Gx)return o.RED;if(s===bm)return o.RED_INTEGER;if(s===Vx)return o.RG;if(s===Am)return o.RG_INTEGER;if(s===Rm)return o.RGBA_INTEGER;if(s===Vc||s===Xc||s===kc||s===Yc)if(h===qe)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===Vc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Xc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===kc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Yc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===Vc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Xc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===kc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Yc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Fp||s===Hp||s===Gp||s===Vp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===Fp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Hp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Gp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Vp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Xp||s===kp||s===Yp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===Xp||s===kp)return h===qe?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===Yp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===qp||s===jp||s===Wp||s===Zp||s===Kp||s===Qp||s===Jp||s===$p||s===tm||s===em||s===nm||s===im||s===am||s===sm)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===qp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===jp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Wp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Zp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Kp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Qp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Jp)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===$p)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===tm)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===em)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===nm)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===im)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===am)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===sm)return h===qe?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===qc||s===rm||s===om)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===qc)return h===qe?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===rm)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===om)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Xx||s===lm||s===um||s===cm)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===qc)return f.COMPRESSED_RED_RGTC1_EXT;if(s===lm)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===um)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===cm)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===To?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}class Mw extends jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ol extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ew={type:"move"};class dp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ol,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ol,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ol,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,f=null,h=null;const d=this._targetRay,p=this._grip,y=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(y&&e.hand){h=!0;for(const A of e.hand.values()){const S=i.getJointPose(A,s),x=this._getHandJoint(y,A);S!==null&&(x.matrix.fromArray(S.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=S.radius),x.visible=S!==null}const v=y.joints["index-finger-tip"],m=y.joints["thumb-tip"],g=v.position.distanceTo(m.position),M=.02,E=.005;y.inputState.pinching&&g>M+E?(y.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!y.inputState.pinching&&g<=M-E&&(y.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,s),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&f!==null&&(l=f),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(Ew)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=f!==null),y!==null&&(y.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new Ol;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const Tw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bw=`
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

}`;class Aw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const l=new Wn,f=e.properties.get(l);f.__webglTexture=i.texture,(i.depthNear!=s.depthNear||i.depthFar!=s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new bs({vertexShader:Tw,fragmentShader:bw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Mi(new Vl(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Rw extends or{constructor(e,i){super();const s=this;let l=null,f=1,h=null,d="local-floor",p=1,y=null,v=null,m=null,g=null,M=null,E=null;const A=new Aw,S=i.getContextAttributes();let x=null,I=null;const O=[],U=[],z=new re;let P=null;const N=new jn;N.viewport=new on;const F=new jn;F.viewport=new on;const D=[N,F],R=new Mw;let G=null,at=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let Y=O[C];return Y===void 0&&(Y=new dp,O[C]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(C){let Y=O[C];return Y===void 0&&(Y=new dp,O[C]=Y),Y.getGripSpace()},this.getHand=function(C){let Y=O[C];return Y===void 0&&(Y=new dp,O[C]=Y),Y.getHandSpace()};function tt(C){const Y=U.indexOf(C.inputSource);if(Y===-1)return;const _t=O[Y];_t!==void 0&&(_t.update(C.inputSource,C.frame,y||h),_t.dispatchEvent({type:C.type,data:C.inputSource}))}function et(){l.removeEventListener("select",tt),l.removeEventListener("selectstart",tt),l.removeEventListener("selectend",tt),l.removeEventListener("squeeze",tt),l.removeEventListener("squeezestart",tt),l.removeEventListener("squeezeend",tt),l.removeEventListener("end",et),l.removeEventListener("inputsourceschange",ut);for(let C=0;C<O.length;C++){const Y=U[C];Y!==null&&(U[C]=null,O[C].disconnect(Y))}G=null,at=null,A.reset(),e.setRenderTarget(x),M=null,g=null,m=null,l=null,I=null,se.stop(),s.isPresenting=!1,e.setPixelRatio(P),e.setSize(z.width,z.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){f=C,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){d=C,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return y||h},this.setReferenceSpace=function(C){y=C},this.getBaseLayer=function(){return g!==null?g:M},this.getBinding=function(){return m},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(C){if(l=C,l!==null){if(x=e.getRenderTarget(),l.addEventListener("select",tt),l.addEventListener("selectstart",tt),l.addEventListener("selectend",tt),l.addEventListener("squeeze",tt),l.addEventListener("squeezestart",tt),l.addEventListener("squeezeend",tt),l.addEventListener("end",et),l.addEventListener("inputsourceschange",ut),S.xrCompatible!==!0&&await i.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(z),l.renderState.layers===void 0){const Y={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(l,i,Y),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),I=new sr(M.framebufferWidth,M.framebufferHeight,{format:ji,type:Ia,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let Y=null,_t=null,pt=null;S.depth&&(pt=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Y=S.stencil?bo:vo,_t=S.stencil?To:ar);const Dt={colorFormat:i.RGBA8,depthFormat:pt,scaleFactor:f};m=new XRWebGLBinding(l,i),g=m.createProjectionLayer(Dt),l.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),I=new sr(g.textureWidth,g.textureHeight,{format:ji,type:Ia,depthTexture:new nS(g.textureWidth,g.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(p),y=null,h=await l.requestReferenceSpace(d),se.setContext(l),se.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function ut(C){for(let Y=0;Y<C.removed.length;Y++){const _t=C.removed[Y],pt=U.indexOf(_t);pt>=0&&(U[pt]=null,O[pt].disconnect(_t))}for(let Y=0;Y<C.added.length;Y++){const _t=C.added[Y];let pt=U.indexOf(_t);if(pt===-1){for(let Nt=0;Nt<O.length;Nt++)if(Nt>=U.length){U.push(_t),pt=Nt;break}else if(U[Nt]===null){U[Nt]=_t,pt=Nt;break}if(pt===-1)break}const Dt=O[pt];Dt&&Dt.connect(_t)}}const q=new k,lt=new k;function H(C,Y,_t){q.setFromMatrixPosition(Y.matrixWorld),lt.setFromMatrixPosition(_t.matrixWorld);const pt=q.distanceTo(lt),Dt=Y.projectionMatrix.elements,Nt=_t.projectionMatrix.elements,zt=Dt[14]/(Dt[10]-1),Ut=Dt[14]/(Dt[10]+1),Lt=(Dt[9]+1)/Dt[5],we=(Dt[9]-1)/Dt[5],K=(Dt[8]-1)/Dt[0],$e=(Nt[8]+1)/Nt[0],le=zt*K,ne=zt*$e,Pt=pt/(-K+$e),ve=Pt*-K;if(Y.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(ve),C.translateZ(Pt),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert(),Dt[10]===-1)C.projectionMatrix.copy(Y.projectionMatrix),C.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const Jt=zt+Pt,L=Ut+Pt,b=le-ve,st=ne+(pt-ve),Mt=Lt*Ut/L*Jt,Tt=we*Ut/L*Jt;C.projectionMatrix.makePerspective(b,st,Mt,Tt,Jt,L),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}}function ot(C,Y){Y===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(Y.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(l===null)return;let Y=C.near,_t=C.far;A.texture!==null&&(A.depthNear>0&&(Y=A.depthNear),A.depthFar>0&&(_t=A.depthFar)),R.near=F.near=N.near=Y,R.far=F.far=N.far=_t,(G!==R.near||at!==R.far)&&(l.updateRenderState({depthNear:R.near,depthFar:R.far}),G=R.near,at=R.far),N.layers.mask=C.layers.mask|2,F.layers.mask=C.layers.mask|4,R.layers.mask=N.layers.mask|F.layers.mask;const pt=C.parent,Dt=R.cameras;ot(R,pt);for(let Nt=0;Nt<Dt.length;Nt++)ot(Dt[Nt],pt);Dt.length===2?H(R,N,F):R.projectionMatrix.copy(N.projectionMatrix),dt(C,R,pt)};function dt(C,Y,_t){_t===null?C.matrix.copy(Y.matrixWorld):(C.matrix.copy(_t.matrixWorld),C.matrix.invert(),C.matrix.multiply(Y.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(Y.projectionMatrix),C.projectionMatrixInverse.copy(Y.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=Fl*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(g===null&&M===null))return p},this.setFoveation=function(C){p=C,g!==null&&(g.fixedFoveation=C),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=C)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(R)};let bt=null;function It(C,Y){if(v=Y.getViewerPose(y||h),E=Y,v!==null){const _t=v.views;M!==null&&(e.setRenderTargetFramebuffer(I,M.framebuffer),e.setRenderTarget(I));let pt=!1;_t.length!==R.cameras.length&&(R.cameras.length=0,pt=!0);for(let Nt=0;Nt<_t.length;Nt++){const zt=_t[Nt];let Ut=null;if(M!==null)Ut=M.getViewport(zt);else{const we=m.getViewSubImage(g,zt);Ut=we.viewport,Nt===0&&(e.setRenderTargetTextures(I,we.colorTexture,g.ignoreDepthValues?void 0:we.depthStencilTexture),e.setRenderTarget(I))}let Lt=D[Nt];Lt===void 0&&(Lt=new jn,Lt.layers.enable(Nt),Lt.viewport=new on,D[Nt]=Lt),Lt.matrix.fromArray(zt.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(zt.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),Nt===0&&(R.matrix.copy(Lt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),pt===!0&&R.cameras.push(Lt)}const Dt=l.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){const Nt=m.getDepthInformation(_t[0]);Nt&&Nt.isValid&&Nt.texture&&A.init(e,Nt,l.renderState)}}for(let _t=0;_t<O.length;_t++){const pt=U[_t],Dt=O[_t];pt!==null&&Dt!==void 0&&Dt.update(pt,Y,y||h)}bt&&bt(C,Y),Y.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Y}),E=null}const se=new eS;se.setAnimationLoop(It),this.setAnimationLoop=function(C){bt=C},this.dispose=function(){}}}const Js=new Ba,Cw=new nn;function ww(o,e){function i(S,x){S.matrixAutoUpdate===!0&&S.updateMatrix(),x.value.copy(S.matrix)}function s(S,x){x.color.getRGB(S.fogColor.value,Qx(o)),x.isFog?(S.fogNear.value=x.near,S.fogFar.value=x.far):x.isFogExp2&&(S.fogDensity.value=x.density)}function l(S,x,I,O,U){x.isMeshBasicMaterial||x.isMeshLambertMaterial?f(S,x):x.isMeshToonMaterial?(f(S,x),m(S,x)):x.isMeshPhongMaterial?(f(S,x),v(S,x)):x.isMeshStandardMaterial?(f(S,x),g(S,x),x.isMeshPhysicalMaterial&&M(S,x,U)):x.isMeshMatcapMaterial?(f(S,x),E(S,x)):x.isMeshDepthMaterial?f(S,x):x.isMeshDistanceMaterial?(f(S,x),A(S,x)):x.isMeshNormalMaterial?f(S,x):x.isLineBasicMaterial?(h(S,x),x.isLineDashedMaterial&&d(S,x)):x.isPointsMaterial?p(S,x,I,O):x.isSpriteMaterial?y(S,x):x.isShadowMaterial?(S.color.value.copy(x.color),S.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function f(S,x){S.opacity.value=x.opacity,x.color&&S.diffuse.value.copy(x.color),x.emissive&&S.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(S.map.value=x.map,i(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.bumpMap&&(S.bumpMap.value=x.bumpMap,i(x.bumpMap,S.bumpMapTransform),S.bumpScale.value=x.bumpScale,x.side===ai&&(S.bumpScale.value*=-1)),x.normalMap&&(S.normalMap.value=x.normalMap,i(x.normalMap,S.normalMapTransform),S.normalScale.value.copy(x.normalScale),x.side===ai&&S.normalScale.value.negate()),x.displacementMap&&(S.displacementMap.value=x.displacementMap,i(x.displacementMap,S.displacementMapTransform),S.displacementScale.value=x.displacementScale,S.displacementBias.value=x.displacementBias),x.emissiveMap&&(S.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,S.emissiveMapTransform)),x.specularMap&&(S.specularMap.value=x.specularMap,i(x.specularMap,S.specularMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest);const I=e.get(x),O=I.envMap,U=I.envMapRotation;O&&(S.envMap.value=O,Js.copy(U),Js.x*=-1,Js.y*=-1,Js.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),S.envMapRotation.value.setFromMatrix4(Cw.makeRotationFromEuler(Js)),S.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=x.reflectivity,S.ior.value=x.ior,S.refractionRatio.value=x.refractionRatio),x.lightMap&&(S.lightMap.value=x.lightMap,S.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,S.lightMapTransform)),x.aoMap&&(S.aoMap.value=x.aoMap,S.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,S.aoMapTransform))}function h(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,x.map&&(S.map.value=x.map,i(x.map,S.mapTransform))}function d(S,x){S.dashSize.value=x.dashSize,S.totalSize.value=x.dashSize+x.gapSize,S.scale.value=x.scale}function p(S,x,I,O){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.size.value=x.size*I,S.scale.value=O*.5,x.map&&(S.map.value=x.map,i(x.map,S.uvTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function y(S,x){S.diffuse.value.copy(x.color),S.opacity.value=x.opacity,S.rotation.value=x.rotation,x.map&&(S.map.value=x.map,i(x.map,S.mapTransform)),x.alphaMap&&(S.alphaMap.value=x.alphaMap,i(x.alphaMap,S.alphaMapTransform)),x.alphaTest>0&&(S.alphaTest.value=x.alphaTest)}function v(S,x){S.specular.value.copy(x.specular),S.shininess.value=Math.max(x.shininess,1e-4)}function m(S,x){x.gradientMap&&(S.gradientMap.value=x.gradientMap)}function g(S,x){S.metalness.value=x.metalness,x.metalnessMap&&(S.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,S.metalnessMapTransform)),S.roughness.value=x.roughness,x.roughnessMap&&(S.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,S.roughnessMapTransform)),x.envMap&&(S.envMapIntensity.value=x.envMapIntensity)}function M(S,x,I){S.ior.value=x.ior,x.sheen>0&&(S.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),S.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(S.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,S.sheenColorMapTransform)),x.sheenRoughnessMap&&(S.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,S.sheenRoughnessMapTransform))),x.clearcoat>0&&(S.clearcoat.value=x.clearcoat,S.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(S.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,S.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(S.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ai&&S.clearcoatNormalScale.value.negate())),x.dispersion>0&&(S.dispersion.value=x.dispersion),x.iridescence>0&&(S.iridescence.value=x.iridescence,S.iridescenceIOR.value=x.iridescenceIOR,S.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(S.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,S.iridescenceMapTransform)),x.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),x.transmission>0&&(S.transmission.value=x.transmission,S.transmissionSamplerMap.value=I.texture,S.transmissionSamplerSize.value.set(I.width,I.height),x.transmissionMap&&(S.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,S.transmissionMapTransform)),S.thickness.value=x.thickness,x.thicknessMap&&(S.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=x.attenuationDistance,S.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(S.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(S.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=x.specularIntensity,S.specularColor.value.copy(x.specularColor),x.specularColorMap&&(S.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,S.specularColorMapTransform)),x.specularIntensityMap&&(S.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,S.specularIntensityMapTransform))}function E(S,x){x.matcap&&(S.matcap.value=x.matcap)}function A(S,x){const I=e.get(x).light;S.referencePosition.value.setFromMatrixPosition(I.matrixWorld),S.nearDistance.value=I.shadow.camera.near,S.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function Dw(o,e,i,s){let l={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(I,O){const U=O.program;s.uniformBlockBinding(I,U)}function y(I,O){let U=l[I.id];U===void 0&&(E(I),U=v(I),l[I.id]=U,I.addEventListener("dispose",S));const z=O.program;s.updateUBOMapping(I,z);const P=e.render.frame;f[I.id]!==P&&(g(I),f[I.id]=P)}function v(I){const O=m();I.__bindingPointIndex=O;const U=o.createBuffer(),z=I.__size,P=I.usage;return o.bindBuffer(o.UNIFORM_BUFFER,U),o.bufferData(o.UNIFORM_BUFFER,z,P),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,O,U),U}function m(){for(let I=0;I<d;I++)if(h.indexOf(I)===-1)return h.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(I){const O=l[I.id],U=I.uniforms,z=I.__cache;o.bindBuffer(o.UNIFORM_BUFFER,O);for(let P=0,N=U.length;P<N;P++){const F=Array.isArray(U[P])?U[P]:[U[P]];for(let D=0,R=F.length;D<R;D++){const G=F[D];if(M(G,P,D,z)===!0){const at=G.__offset,tt=Array.isArray(G.value)?G.value:[G.value];let et=0;for(let ut=0;ut<tt.length;ut++){const q=tt[ut],lt=A(q);typeof q=="number"||typeof q=="boolean"?(G.__data[0]=q,o.bufferSubData(o.UNIFORM_BUFFER,at+et,G.__data)):q.isMatrix3?(G.__data[0]=q.elements[0],G.__data[1]=q.elements[1],G.__data[2]=q.elements[2],G.__data[3]=0,G.__data[4]=q.elements[3],G.__data[5]=q.elements[4],G.__data[6]=q.elements[5],G.__data[7]=0,G.__data[8]=q.elements[6],G.__data[9]=q.elements[7],G.__data[10]=q.elements[8],G.__data[11]=0):(q.toArray(G.__data,et),et+=lt.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,at,G.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(I,O,U,z){const P=I.value,N=O+"_"+U;if(z[N]===void 0)return typeof P=="number"||typeof P=="boolean"?z[N]=P:z[N]=P.clone(),!0;{const F=z[N];if(typeof P=="number"||typeof P=="boolean"){if(F!==P)return z[N]=P,!0}else if(F.equals(P)===!1)return F.copy(P),!0}return!1}function E(I){const O=I.uniforms;let U=0;const z=16;for(let N=0,F=O.length;N<F;N++){const D=Array.isArray(O[N])?O[N]:[O[N]];for(let R=0,G=D.length;R<G;R++){const at=D[R],tt=Array.isArray(at.value)?at.value:[at.value];for(let et=0,ut=tt.length;et<ut;et++){const q=tt[et],lt=A(q),H=U%z,ot=H%lt.boundary,dt=H+ot;U+=ot,dt!==0&&z-dt<lt.storage&&(U+=z-dt),at.__data=new Float32Array(lt.storage/Float32Array.BYTES_PER_ELEMENT),at.__offset=U,U+=lt.storage}}}const P=U%z;return P>0&&(U+=z-P),I.__size=U,I.__cache={},this}function A(I){const O={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(O.boundary=4,O.storage=4):I.isVector2?(O.boundary=8,O.storage=8):I.isVector3||I.isColor?(O.boundary=16,O.storage=12):I.isVector4?(O.boundary=16,O.storage=16):I.isMatrix3?(O.boundary=48,O.storage=48):I.isMatrix4?(O.boundary=64,O.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),O}function S(I){const O=I.target;O.removeEventListener("dispose",S);const U=h.indexOf(O.__bindingPointIndex);h.splice(U,1),o.deleteBuffer(l[O.id]),delete l[O.id],delete f[O.id]}function x(){for(const I in l)o.deleteBuffer(l[I]);h=[],l={},f={}}return{bind:p,update:y,dispose:x}}class Uw{constructor(e={}){const{canvas:i=yb(),context:s=null,depth:l=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:y=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:g=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=h;const E=new Uint32Array(4),A=new Int32Array(4);let S=null,x=null;const I=[],O=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qn,this.toneMapping=Es,this.toneMappingExposure=1;const U=this;let z=!1,P=0,N=0,F=null,D=-1,R=null;const G=new on,at=new on;let tt=null;const et=new Ce(0);let ut=0,q=i.width,lt=i.height,H=1,ot=null,dt=null;const bt=new on(0,0,q,lt),It=new on(0,0,q,lt);let se=!1;const C=new tS;let Y=!1,_t=!1;const pt=new nn,Dt=new nn,Nt=new k,zt=new on,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Lt=!1;function we(){return F===null?H:1}let K=s;function $e(w,Q){return i.getContext(w,Q)}try{const w={alpha:!0,depth:l,stencil:f,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:y,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Sm}`),i.addEventListener("webglcontextlost",gt,!1),i.addEventListener("webglcontextrestored",Ct,!1),i.addEventListener("webglcontextcreationerror",Rt,!1),K===null){const Q="webgl2";if(K=$e(Q,w),K===null)throw $e(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let le,ne,Pt,ve,Jt,L,b,st,Mt,Tt,xt,jt,Bt,Ft,ye,Et,Xt,ie,mt,St,qt,kt,fe,V;function At(){le=new zR(K),le.init(),kt=new Sw(K,le),ne=new DR(K,le,e,kt),Pt=new vw(K,le),ne.reverseDepthBuffer&&g&&Pt.buffers.depth.setReversed(!0),ve=new FR(K),Jt=new iw,L=new xw(K,le,Pt,Jt,ne,kt,ve),b=new NR(U),st=new PR(U),Mt=new qb(K),fe=new CR(K,Mt),Tt=new IR(K,Mt,ve,fe),xt=new GR(K,Tt,Mt,ve),mt=new HR(K,ne,L),Et=new UR(Jt),jt=new nw(U,b,st,le,ne,fe,Et),Bt=new ww(U,Jt),Ft=new sw,ye=new fw(le),ie=new RR(U,b,st,Pt,xt,M,p),Xt=new gw(U,xt,ne),V=new Dw(K,ve,ne,Pt),St=new wR(K,le,ve),qt=new BR(K,le,ve),ve.programs=jt.programs,U.capabilities=ne,U.extensions=le,U.properties=Jt,U.renderLists=Ft,U.shadowMap=Xt,U.state=Pt,U.info=ve}At();const ft=new Rw(U,K);this.xr=ft,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){const w=le.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=le.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(q,lt,!1))},this.getSize=function(w){return w.set(q,lt)},this.setSize=function(w,Q,ct=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=w,lt=Q,i.width=Math.floor(w*H),i.height=Math.floor(Q*H),ct===!0&&(i.style.width=w+"px",i.style.height=Q+"px"),this.setViewport(0,0,w,Q)},this.getDrawingBufferSize=function(w){return w.set(q*H,lt*H).floor()},this.setDrawingBufferSize=function(w,Q,ct){q=w,lt=Q,H=ct,i.width=Math.floor(w*ct),i.height=Math.floor(Q*ct),this.setViewport(0,0,w,Q)},this.getCurrentViewport=function(w){return w.copy(G)},this.getViewport=function(w){return w.copy(bt)},this.setViewport=function(w,Q,ct,ht){w.isVector4?bt.set(w.x,w.y,w.z,w.w):bt.set(w,Q,ct,ht),Pt.viewport(G.copy(bt).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy(It)},this.setScissor=function(w,Q,ct,ht){w.isVector4?It.set(w.x,w.y,w.z,w.w):It.set(w,Q,ct,ht),Pt.scissor(at.copy(It).multiplyScalar(H).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(w){Pt.setScissorTest(se=w)},this.setOpaqueSort=function(w){ot=w},this.setTransparentSort=function(w){dt=w},this.getClearColor=function(w){return w.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor.apply(ie,arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha.apply(ie,arguments)},this.clear=function(w=!0,Q=!0,ct=!0){let ht=0;if(w){let J=!1;if(F!==null){const wt=F.texture.format;J=wt===Rm||wt===Am||wt===bm}if(J){const wt=F.texture.type,Gt=wt===Ia||wt===ar||wt===Bl||wt===To||wt===Em||wt===Tm,Kt=ie.getClearColor(),Qt=ie.getClearAlpha(),ae=Kt.r,$t=Kt.g,Vt=Kt.b;Gt?(E[0]=ae,E[1]=$t,E[2]=Vt,E[3]=Qt,K.clearBufferuiv(K.COLOR,0,E)):(A[0]=ae,A[1]=$t,A[2]=Vt,A[3]=Qt,K.clearBufferiv(K.COLOR,0,A))}else ht|=K.COLOR_BUFFER_BIT}Q&&(ht|=K.DEPTH_BUFFER_BIT),ct&&(ht|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",gt,!1),i.removeEventListener("webglcontextrestored",Ct,!1),i.removeEventListener("webglcontextcreationerror",Rt,!1),Ft.dispose(),ye.dispose(),Jt.dispose(),b.dispose(),st.dispose(),xt.dispose(),fe.dispose(),V.dispose(),jt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Be),ft.removeEventListener("sessionend",si),ri.stop()};function gt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;const w=ve.autoReset,Q=Xt.enabled,ct=Xt.autoUpdate,ht=Xt.needsUpdate,J=Xt.type;At(),ve.autoReset=w,Xt.enabled=Q,Xt.autoUpdate=ct,Xt.needsUpdate=ht,Xt.type=J}function Rt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function te(w){const Q=w.target;Q.removeEventListener("dispose",te),he(Q)}function he(w){We(w),Jt.remove(w)}function We(w){const Q=Jt.get(w).programs;Q!==void 0&&(Q.forEach(function(ct){jt.releaseProgram(ct)}),w.isShaderMaterial&&jt.releaseShaderCache(w))}this.renderBufferDirect=function(w,Q,ct,ht,J,wt){Q===null&&(Q=Ut);const Gt=J.isMesh&&J.matrixWorld.determinant()<0,Kt=No(w,Q,ct,ht,J);Pt.setMaterial(ht,Gt);let Qt=ct.index,ae=1;if(ht.wireframe===!0){if(Qt=Tt.getWireframeAttribute(ct),Qt===void 0)return;ae=2}const $t=ct.drawRange,Vt=ct.attributes.position;let xe=$t.start*ae,Fe=($t.start+$t.count)*ae;wt!==null&&(xe=Math.max(xe,wt.start*ae),Fe=Math.min(Fe,(wt.start+wt.count)*ae)),Qt!==null?(xe=Math.max(xe,0),Fe=Math.min(Fe,Qt.count)):Vt!=null&&(xe=Math.max(xe,0),Fe=Math.min(Fe,Vt.count));const Ze=Fe-xe;if(Ze<0||Ze===1/0)return;fe.setup(J,ht,Kt,ct,Qt);let Dn,Ne=St;if(Qt!==null&&(Dn=Mt.get(Qt),Ne=qt,Ne.setIndex(Dn)),J.isMesh)ht.wireframe===!0?(Pt.setLineWidth(ht.wireframeLinewidth*we()),Ne.setMode(K.LINES)):Ne.setMode(K.TRIANGLES);else if(J.isLine){let Zt=ht.linewidth;Zt===void 0&&(Zt=1),Pt.setLineWidth(Zt*we()),J.isLineSegments?Ne.setMode(K.LINES):J.isLineLoop?Ne.setMode(K.LINE_LOOP):Ne.setMode(K.LINE_STRIP)}else J.isPoints?Ne.setMode(K.POINTS):J.isSprite&&Ne.setMode(K.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Ne.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))Ne.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const Zt=J._multiDrawStarts,Qn=J._multiDrawCounts,Ae=J._multiDrawCount,dn=Qt?Mt.get(Qt).bytesPerElement:1,li=Jt.get(ht).currentProgram.getUniforms();for(let pn=0;pn<Ae;pn++)li.setValue(K,"_gl_DrawID",pn),Ne.render(Zt[pn]/dn,Qn[pn])}else if(J.isInstancedMesh)Ne.renderInstances(xe,Ze,J.count);else if(ct.isInstancedBufferGeometry){const Zt=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Qn=Math.min(ct.instanceCount,Zt);Ne.renderInstances(xe,Ze,Qn)}else Ne.render(xe,Ze)};function de(w,Q,ct){w.transparent===!0&&w.side===Na&&w.forceSinglePass===!1?(w.side=ai,w.needsUpdate=!0,ke(w,Q,ct),w.side=Ts,w.needsUpdate=!0,ke(w,Q,ct),w.side=Na):ke(w,Q,ct)}this.compile=function(w,Q,ct=null){ct===null&&(ct=w),x=ye.get(ct),x.init(Q),O.push(x),ct.traverseVisible(function(J){J.isLight&&J.layers.test(Q.layers)&&(x.pushLight(J),J.castShadow&&x.pushShadow(J))}),w!==ct&&w.traverseVisible(function(J){J.isLight&&J.layers.test(Q.layers)&&(x.pushLight(J),J.castShadow&&x.pushShadow(J))}),x.setupLights();const ht=new Set;return w.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const wt=J.material;if(wt)if(Array.isArray(wt))for(let Gt=0;Gt<wt.length;Gt++){const Kt=wt[Gt];de(Kt,ct,J),ht.add(Kt)}else de(wt,ct,J),ht.add(wt)}),O.pop(),x=null,ht},this.compileAsync=function(w,Q,ct=null){const ht=this.compile(w,Q,ct);return new Promise(J=>{function wt(){if(ht.forEach(function(Gt){Jt.get(Gt).currentProgram.isReady()&&ht.delete(Gt)}),ht.size===0){J(w);return}setTimeout(wt,10)}le.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let De=null;function Oe(w){De&&De(w)}function Be(){ri.stop()}function si(){ri.start()}const ri=new eS;ri.setAnimationLoop(Oe),typeof self<"u"&&ri.setContext(self),this.setAnimationLoop=function(w){De=w,ft.setAnimationLoop(w),w===null?ri.stop():ri.start()},ft.addEventListener("sessionstart",Be),ft.addEventListener("sessionend",si),this.render=function(w,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(Q),Q=ft.getCamera()),w.isScene===!0&&w.onBeforeRender(U,w,Q,F),x=ye.get(w,O.length),x.init(Q),O.push(x),Dt.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),C.setFromProjectionMatrix(Dt),_t=this.localClippingEnabled,Y=Et.init(this.clippingPlanes,_t),S=Ft.get(w,I.length),S.init(),I.push(S),ft.enabled===!0&&ft.isPresenting===!0){const wt=U.xr.getDepthSensingMesh();wt!==null&&ca(wt,Q,-1/0,U.sortObjects)}ca(w,Q,0,U.sortObjects),S.finish(),U.sortObjects===!0&&S.sort(ot,dt),Lt=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Lt&&ie.addToRenderList(S,w),this.info.render.frame++,Y===!0&&Et.beginShadows();const ct=x.state.shadowsArray;Xt.render(ct,w,Q),Y===!0&&Et.endShadows(),this.info.autoReset===!0&&this.info.reset();const ht=S.opaque,J=S.transmissive;if(x.setupLights(),Q.isArrayCamera){const wt=Q.cameras;if(J.length>0)for(let Gt=0,Kt=wt.length;Gt<Kt;Gt++){const Qt=wt[Gt];fa(ht,J,w,Qt)}Lt&&ie.render(w);for(let Gt=0,Kt=wt.length;Gt<Kt;Gt++){const Qt=wt[Gt];Ki(S,w,Qt,Qt.viewport)}}else J.length>0&&fa(ht,J,w,Q),Lt&&ie.render(w),Ki(S,w,Q);F!==null&&(L.updateMultisampleRenderTarget(F),L.updateRenderTargetMipmap(F)),w.isScene===!0&&w.onAfterRender(U,w,Q),fe.resetDefaultState(),D=-1,R=null,O.pop(),O.length>0?(x=O[O.length-1],Y===!0&&Et.setGlobalState(U.clippingPlanes,x.state.camera)):x=null,I.pop(),I.length>0?S=I[I.length-1]:S=null};function ca(w,Q,ct,ht){if(w.visible===!1)return;if(w.layers.test(Q.layers)){if(w.isGroup)ct=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(Q);else if(w.isLight)x.pushLight(w),w.castShadow&&x.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||C.intersectsSprite(w)){ht&&zt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Dt);const Gt=xt.update(w),Kt=w.material;Kt.visible&&S.push(w,Gt,Kt,ct,zt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||C.intersectsObject(w))){const Gt=xt.update(w),Kt=w.material;if(ht&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),zt.copy(w.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),zt.copy(Gt.boundingSphere.center)),zt.applyMatrix4(w.matrixWorld).applyMatrix4(Dt)),Array.isArray(Kt)){const Qt=Gt.groups;for(let ae=0,$t=Qt.length;ae<$t;ae++){const Vt=Qt[ae],xe=Kt[Vt.materialIndex];xe&&xe.visible&&S.push(w,Gt,xe,ct,zt.z,Vt)}}else Kt.visible&&S.push(w,Gt,Kt,ct,zt.z,null)}}const wt=w.children;for(let Gt=0,Kt=wt.length;Gt<Kt;Gt++)ca(wt[Gt],Q,ct,ht)}function Ki(w,Q,ct,ht){const J=w.opaque,wt=w.transmissive,Gt=w.transparent;x.setupLightsView(ct),Y===!0&&Et.setGlobalState(U.clippingPlanes,ct),ht&&Pt.viewport(G.copy(ht)),J.length>0&&Ei(J,Q,ct),wt.length>0&&Ei(wt,Q,ct),Gt.length>0&&Ei(Gt,Q,ct),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function fa(w,Q,ct,ht){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ht.id]===void 0&&(x.state.transmissionRenderTarget[ht.id]=new sr(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?Gl:Ia,minFilter:ir,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Le.workingColorSpace}));const wt=x.state.transmissionRenderTarget[ht.id],Gt=ht.viewport||G;wt.setSize(Gt.z,Gt.w);const Kt=U.getRenderTarget();U.setRenderTarget(wt),U.getClearColor(et),ut=U.getClearAlpha(),ut<1&&U.setClearColor(16777215,.5),U.clear(),Lt&&ie.render(ct);const Qt=U.toneMapping;U.toneMapping=Es;const ae=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),x.setupLightsView(ht),Y===!0&&Et.setGlobalState(U.clippingPlanes,ht),Ei(w,ct,ht),L.updateMultisampleRenderTarget(wt),L.updateRenderTargetMipmap(wt),le.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Vt=0,xe=Q.length;Vt<xe;Vt++){const Fe=Q[Vt],Ze=Fe.object,Dn=Fe.geometry,Ne=Fe.material,Zt=Fe.group;if(Ne.side===Na&&Ze.layers.test(ht.layers)){const Qn=Ne.side;Ne.side=ai,Ne.needsUpdate=!0,oi(Ze,ct,ht,Dn,Ne,Zt),Ne.side=Qn,Ne.needsUpdate=!0,$t=!0}}$t===!0&&(L.updateMultisampleRenderTarget(wt),L.updateRenderTargetMipmap(wt))}U.setRenderTarget(Kt),U.setClearColor(et,ut),ae!==void 0&&(ht.viewport=ae),U.toneMapping=Qt}function Ei(w,Q,ct){const ht=Q.isScene===!0?Q.overrideMaterial:null;for(let J=0,wt=w.length;J<wt;J++){const Gt=w[J],Kt=Gt.object,Qt=Gt.geometry,ae=ht===null?Gt.material:ht,$t=Gt.group;Kt.layers.test(ct.layers)&&oi(Kt,Q,ct,Qt,ae,$t)}}function oi(w,Q,ct,ht,J,wt){w.onBeforeRender(U,Q,ct,ht,J,wt),w.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),J.onBeforeRender(U,Q,ct,ht,w,wt),J.transparent===!0&&J.side===Na&&J.forceSinglePass===!1?(J.side=ai,J.needsUpdate=!0,U.renderBufferDirect(ct,Q,ht,J,w,wt),J.side=Ts,J.needsUpdate=!0,U.renderBufferDirect(ct,Q,ht,J,w,wt),J.side=Na):U.renderBufferDirect(ct,Q,ht,J,w,wt),w.onAfterRender(U,Q,ct,ht,J,wt)}function ke(w,Q,ct){Q.isScene!==!0&&(Q=Ut);const ht=Jt.get(w),J=x.state.lights,wt=x.state.shadowsArray,Gt=J.state.version,Kt=jt.getParameters(w,J.state,wt,Q,ct),Qt=jt.getProgramCacheKey(Kt);let ae=ht.programs;ht.environment=w.isMeshStandardMaterial?Q.environment:null,ht.fog=Q.fog,ht.envMap=(w.isMeshStandardMaterial?st:b).get(w.envMap||ht.environment),ht.envMapRotation=ht.environment!==null&&w.envMap===null?Q.environmentRotation:w.envMapRotation,ae===void 0&&(w.addEventListener("dispose",te),ae=new Map,ht.programs=ae);let $t=ae.get(Qt);if($t!==void 0){if(ht.currentProgram===$t&&ht.lightsStateVersion===Gt)return Kn(w,Kt),$t}else Kt.uniforms=jt.getUniforms(w),w.onBeforeCompile(Kt,U),$t=jt.acquireProgram(Kt,Qt),ae.set(Qt,$t),ht.uniforms=Kt.uniforms;const Vt=ht.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Vt.clippingPlanes=Et.uniform),Kn(w,Kt),ht.needsLights=Lo(w),ht.lightsStateVersion=Gt,ht.needsLights&&(Vt.ambientLightColor.value=J.state.ambient,Vt.lightProbe.value=J.state.probe,Vt.directionalLights.value=J.state.directional,Vt.directionalLightShadows.value=J.state.directionalShadow,Vt.spotLights.value=J.state.spot,Vt.spotLightShadows.value=J.state.spotShadow,Vt.rectAreaLights.value=J.state.rectArea,Vt.ltc_1.value=J.state.rectAreaLTC1,Vt.ltc_2.value=J.state.rectAreaLTC2,Vt.pointLights.value=J.state.point,Vt.pointLightShadows.value=J.state.pointShadow,Vt.hemisphereLights.value=J.state.hemi,Vt.directionalShadowMap.value=J.state.directionalShadowMap,Vt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Vt.spotShadowMap.value=J.state.spotShadowMap,Vt.spotLightMatrix.value=J.state.spotLightMatrix,Vt.spotLightMap.value=J.state.spotLightMap,Vt.pointShadowMap.value=J.state.pointShadowMap,Vt.pointShadowMatrix.value=J.state.pointShadowMatrix),ht.currentProgram=$t,ht.uniformsList=null,$t}function wn(w){if(w.uniformsList===null){const Q=w.currentProgram.getUniforms();w.uniformsList=Wc.seqWithValue(Q.seq,w.uniforms)}return w.uniformsList}function Kn(w,Q){const ct=Jt.get(w);ct.outputColorSpace=Q.outputColorSpace,ct.batching=Q.batching,ct.batchingColor=Q.batchingColor,ct.instancing=Q.instancing,ct.instancingColor=Q.instancingColor,ct.instancingMorph=Q.instancingMorph,ct.skinning=Q.skinning,ct.morphTargets=Q.morphTargets,ct.morphNormals=Q.morphNormals,ct.morphColors=Q.morphColors,ct.morphTargetsCount=Q.morphTargetsCount,ct.numClippingPlanes=Q.numClippingPlanes,ct.numIntersection=Q.numClipIntersection,ct.vertexAlphas=Q.vertexAlphas,ct.vertexTangents=Q.vertexTangents,ct.toneMapping=Q.toneMapping}function No(w,Q,ct,ht,J){Q.isScene!==!0&&(Q=Ut),L.resetTextureUnits();const wt=Q.fog,Gt=ht.isMeshStandardMaterial?Q.environment:null,Kt=F===null?U.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Ro,Qt=(ht.isMeshStandardMaterial?st:b).get(ht.envMap||Gt),ae=ht.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,$t=!!ct.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),Vt=!!ct.morphAttributes.position,xe=!!ct.morphAttributes.normal,Fe=!!ct.morphAttributes.color;let Ze=Es;ht.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ze=U.toneMapping);const Dn=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Ne=Dn!==void 0?Dn.length:0,Zt=Jt.get(ht),Qn=x.state.lights;if(Y===!0&&(_t===!0||w!==R)){const Bn=w===R&&ht.id===D;Et.setState(ht,w,Bn)}let Ae=!1;ht.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==Qn.state.version||Zt.outputColorSpace!==Kt||J.isBatchedMesh&&Zt.batching===!1||!J.isBatchedMesh&&Zt.batching===!0||J.isBatchedMesh&&Zt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Zt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Zt.instancing===!1||!J.isInstancedMesh&&Zt.instancing===!0||J.isSkinnedMesh&&Zt.skinning===!1||!J.isSkinnedMesh&&Zt.skinning===!0||J.isInstancedMesh&&Zt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Zt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Zt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Zt.instancingMorph===!1&&J.morphTexture!==null||Zt.envMap!==Qt||ht.fog===!0&&Zt.fog!==wt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==Et.numPlanes||Zt.numIntersection!==Et.numIntersection)||Zt.vertexAlphas!==ae||Zt.vertexTangents!==$t||Zt.morphTargets!==Vt||Zt.morphNormals!==xe||Zt.morphColors!==Fe||Zt.toneMapping!==Ze||Zt.morphTargetsCount!==Ne)&&(Ae=!0):(Ae=!0,Zt.__version=ht.version);let dn=Zt.currentProgram;Ae===!0&&(dn=ke(ht,Q,J));let li=!1,pn=!1,Ti=!1;const ce=dn.getUniforms(),ui=Zt.uniforms;if(Pt.useProgram(dn.program)&&(li=!0,pn=!0,Ti=!0),ht.id!==D&&(D=ht.id,pn=!0),li||R!==w){Pt.buffers.depth.getReversed()?(pt.copy(w.projectionMatrix),Sb(pt),Mb(pt),ce.setValue(K,"projectionMatrix",pt)):ce.setValue(K,"projectionMatrix",w.projectionMatrix),ce.setValue(K,"viewMatrix",w.matrixWorldInverse);const Un=ce.map.cameraPosition;Un!==void 0&&Un.setValue(K,Nt.setFromMatrixPosition(w.matrixWorld)),ne.logarithmicDepthBuffer&&ce.setValue(K,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&ce.setValue(K,"isOrthographic",w.isOrthographicCamera===!0),R!==w&&(R=w,pn=!0,Ti=!0)}if(J.isSkinnedMesh){ce.setOptional(K,J,"bindMatrix"),ce.setOptional(K,J,"bindMatrixInverse");const Bn=J.skeleton;Bn&&(Bn.boneTexture===null&&Bn.computeBoneTexture(),ce.setValue(K,"boneTexture",Bn.boneTexture,L))}J.isBatchedMesh&&(ce.setOptional(K,J,"batchingTexture"),ce.setValue(K,"batchingTexture",J._matricesTexture,L),ce.setOptional(K,J,"batchingIdTexture"),ce.setValue(K,"batchingIdTexture",J._indirectTexture,L),ce.setOptional(K,J,"batchingColorTexture"),J._colorsTexture!==null&&ce.setValue(K,"batchingColorTexture",J._colorsTexture,L));const Fa=ct.morphAttributes;if((Fa.position!==void 0||Fa.normal!==void 0||Fa.color!==void 0)&&mt.update(J,ct,dn),(pn||Zt.receiveShadow!==J.receiveShadow)&&(Zt.receiveShadow=J.receiveShadow,ce.setValue(K,"receiveShadow",J.receiveShadow)),ht.isMeshGouraudMaterial&&ht.envMap!==null&&(ui.envMap.value=Qt,ui.flipEnvMap.value=Qt.isCubeTexture&&Qt.isRenderTargetTexture===!1?-1:1),ht.isMeshStandardMaterial&&ht.envMap===null&&Q.environment!==null&&(ui.envMapIntensity.value=Q.environmentIntensity),pn&&(ce.setValue(K,"toneMappingExposure",U.toneMappingExposure),Zt.needsLights&&As(ui,Ti),wt&&ht.fog===!0&&Bt.refreshFogUniforms(ui,wt),Bt.refreshMaterialUniforms(ui,ht,H,lt,x.state.transmissionRenderTarget[w.id]),Wc.upload(K,wn(Zt),ui,L)),ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(Wc.upload(K,wn(Zt),ui,L),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&ce.setValue(K,"center",J.center),ce.setValue(K,"modelViewMatrix",J.modelViewMatrix),ce.setValue(K,"normalMatrix",J.normalMatrix),ce.setValue(K,"modelMatrix",J.matrixWorld),ht.isShaderMaterial||ht.isRawShaderMaterial){const Bn=ht.uniformsGroups;for(let Un=0,Fn=Bn.length;Un<Fn;Un++){const Xl=Bn[Un];V.update(Xl,dn),V.bind(Xl,dn)}}return dn}function As(w,Q){w.ambientLightColor.needsUpdate=Q,w.lightProbe.needsUpdate=Q,w.directionalLights.needsUpdate=Q,w.directionalLightShadows.needsUpdate=Q,w.pointLights.needsUpdate=Q,w.pointLightShadows.needsUpdate=Q,w.spotLights.needsUpdate=Q,w.spotLightShadows.needsUpdate=Q,w.rectAreaLights.needsUpdate=Q,w.hemisphereLights.needsUpdate=Q}function Lo(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(w,Q,ct){Jt.get(w.texture).__webglTexture=Q,Jt.get(w.depthTexture).__webglTexture=ct;const ht=Jt.get(w);ht.__hasExternalTextures=!0,ht.__autoAllocateDepthBuffer=ct===void 0,ht.__autoAllocateDepthBuffer||le.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ht.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,Q){const ct=Jt.get(w);ct.__webglFramebuffer=Q,ct.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(w,Q=0,ct=0){F=w,P=Q,N=ct;let ht=!0,J=null,wt=!1,Gt=!1;if(w){const Qt=Jt.get(w);if(Qt.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(K.FRAMEBUFFER,null),ht=!1;else if(Qt.__webglFramebuffer===void 0)L.setupRenderTarget(w);else if(Qt.__hasExternalTextures)L.rebindTextures(w,Jt.get(w.texture).__webglTexture,Jt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Vt=w.depthTexture;if(Qt.__boundDepthTexture!==Vt){if(Vt!==null&&Jt.has(Vt)&&(w.width!==Vt.image.width||w.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(w)}}const ae=w.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(Gt=!0);const $t=Jt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray($t[Q])?J=$t[Q][ct]:J=$t[Q],wt=!0):w.samples>0&&L.useMultisampledRTT(w)===!1?J=Jt.get(w).__webglMultisampledFramebuffer:Array.isArray($t)?J=$t[ct]:J=$t,G.copy(w.viewport),at.copy(w.scissor),tt=w.scissorTest}else G.copy(bt).multiplyScalar(H).floor(),at.copy(It).multiplyScalar(H).floor(),tt=se;if(Pt.bindFramebuffer(K.FRAMEBUFFER,J)&&ht&&Pt.drawBuffers(w,J),Pt.viewport(G),Pt.scissor(at),Pt.setScissorTest(tt),wt){const Qt=Jt.get(w.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Qt.__webglTexture,ct)}else if(Gt){const Qt=Jt.get(w.texture),ae=Q||0;K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,Qt.__webglTexture,ct||0,ae)}D=-1},this.readRenderTargetPixels=function(w,Q,ct,ht,J,wt,Gt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=Jt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Gt!==void 0&&(Kt=Kt[Gt]),Kt){Pt.bindFramebuffer(K.FRAMEBUFFER,Kt);try{const Qt=w.texture,ae=Qt.format,$t=Qt.type;if(!ne.textureFormatReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=w.width-ht&&ct>=0&&ct<=w.height-J&&K.readPixels(Q,ct,ht,J,kt.convert(ae),kt.convert($t),wt)}finally{const Qt=F!==null?Jt.get(F).__webglFramebuffer:null;Pt.bindFramebuffer(K.FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(w,Q,ct,ht,J,wt,Gt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=Jt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Gt!==void 0&&(Kt=Kt[Gt]),Kt){const Qt=w.texture,ae=Qt.format,$t=Qt.type;if(!ne.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=w.width-ht&&ct>=0&&ct<=w.height-J){Pt.bindFramebuffer(K.FRAMEBUFFER,Kt);const Vt=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,Vt),K.bufferData(K.PIXEL_PACK_BUFFER,wt.byteLength,K.STREAM_READ),K.readPixels(Q,ct,ht,J,kt.convert(ae),kt.convert($t),0);const xe=F!==null?Jt.get(F).__webglFramebuffer:null;Pt.bindFramebuffer(K.FRAMEBUFFER,xe);const Fe=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await xb(K,Fe,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,Vt),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,wt),K.deleteBuffer(Vt),K.deleteSync(Fe),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,Q=null,ct=0){w.isTexture!==!0&&(Nl("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,w=arguments[1]);const ht=Math.pow(2,-ct),J=Math.floor(w.image.width*ht),wt=Math.floor(w.image.height*ht),Gt=Q!==null?Q.x:0,Kt=Q!==null?Q.y:0;L.setTexture2D(w,0),K.copyTexSubImage2D(K.TEXTURE_2D,ct,0,0,Gt,Kt,J,wt),Pt.unbindTexture()},this.copyTextureToTexture=function(w,Q,ct=null,ht=null,J=0){w.isTexture!==!0&&(Nl("WebGLRenderer: copyTextureToTexture function signature has changed."),ht=arguments[0]||null,w=arguments[1],Q=arguments[2],J=arguments[3]||0,ct=null);let wt,Gt,Kt,Qt,ae,$t,Vt,xe,Fe;const Ze=w.isCompressedTexture?w.mipmaps[J]:w.image;ct!==null?(wt=ct.max.x-ct.min.x,Gt=ct.max.y-ct.min.y,Kt=ct.isBox3?ct.max.z-ct.min.z:1,Qt=ct.min.x,ae=ct.min.y,$t=ct.isBox3?ct.min.z:0):(wt=Ze.width,Gt=Ze.height,Kt=Ze.depth||1,Qt=0,ae=0,$t=0),ht!==null?(Vt=ht.x,xe=ht.y,Fe=ht.z):(Vt=0,xe=0,Fe=0);const Dn=kt.convert(Q.format),Ne=kt.convert(Q.type);let Zt;Q.isData3DTexture?(L.setTexture3D(Q,0),Zt=K.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(L.setTexture2DArray(Q,0),Zt=K.TEXTURE_2D_ARRAY):(L.setTexture2D(Q,0),Zt=K.TEXTURE_2D),K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,Q.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,Q.unpackAlignment);const Qn=K.getParameter(K.UNPACK_ROW_LENGTH),Ae=K.getParameter(K.UNPACK_IMAGE_HEIGHT),dn=K.getParameter(K.UNPACK_SKIP_PIXELS),li=K.getParameter(K.UNPACK_SKIP_ROWS),pn=K.getParameter(K.UNPACK_SKIP_IMAGES);K.pixelStorei(K.UNPACK_ROW_LENGTH,Ze.width),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Ze.height),K.pixelStorei(K.UNPACK_SKIP_PIXELS,Qt),K.pixelStorei(K.UNPACK_SKIP_ROWS,ae),K.pixelStorei(K.UNPACK_SKIP_IMAGES,$t);const Ti=w.isDataArrayTexture||w.isData3DTexture,ce=Q.isDataArrayTexture||Q.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){const ui=Jt.get(w),Fa=Jt.get(Q),Bn=Jt.get(ui.__renderTarget),Un=Jt.get(Fa.__renderTarget);Pt.bindFramebuffer(K.READ_FRAMEBUFFER,Bn.__webglFramebuffer),Pt.bindFramebuffer(K.DRAW_FRAMEBUFFER,Un.__webglFramebuffer);for(let Fn=0;Fn<Kt;Fn++)Ti&&K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Jt.get(w).__webglTexture,J,$t+Fn),w.isDepthTexture?(ce&&K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Jt.get(Q).__webglTexture,J,Fe+Fn),K.blitFramebuffer(Qt,ae,wt,Gt,Vt,xe,wt,Gt,K.DEPTH_BUFFER_BIT,K.NEAREST)):ce?K.copyTexSubImage3D(Zt,J,Vt,xe,Fe+Fn,Qt,ae,wt,Gt):K.copyTexSubImage2D(Zt,J,Vt,xe,Fe+Fn,Qt,ae,wt,Gt);Pt.bindFramebuffer(K.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else ce?w.isDataTexture||w.isData3DTexture?K.texSubImage3D(Zt,J,Vt,xe,Fe,wt,Gt,Kt,Dn,Ne,Ze.data):Q.isCompressedArrayTexture?K.compressedTexSubImage3D(Zt,J,Vt,xe,Fe,wt,Gt,Kt,Dn,Ze.data):K.texSubImage3D(Zt,J,Vt,xe,Fe,wt,Gt,Kt,Dn,Ne,Ze):w.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,J,Vt,xe,wt,Gt,Dn,Ne,Ze.data):w.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,J,Vt,xe,Ze.width,Ze.height,Dn,Ze.data):K.texSubImage2D(K.TEXTURE_2D,J,Vt,xe,wt,Gt,Dn,Ne,Ze);K.pixelStorei(K.UNPACK_ROW_LENGTH,Qn),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Ae),K.pixelStorei(K.UNPACK_SKIP_PIXELS,dn),K.pixelStorei(K.UNPACK_SKIP_ROWS,li),K.pixelStorei(K.UNPACK_SKIP_IMAGES,pn),J===0&&Q.generateMipmaps&&K.generateMipmap(Zt),Pt.unbindTexture()},this.copyTextureToTexture3D=function(w,Q,ct=null,ht=null,J=0){return w.isTexture!==!0&&(Nl("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ct=arguments[0]||null,ht=arguments[1]||null,w=arguments[2],Q=arguments[3],J=arguments[4]||0),Nl('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,Q,ct,ht,J)},this.initRenderTarget=function(w){Jt.get(w).__webglFramebuffer===void 0&&L.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?L.setTextureCube(w,0):w.isData3DTexture?L.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?L.setTexture2DArray(w,0):L.setTexture2D(w,0),Pt.unbindTexture()},this.resetState=function(){P=0,N=0,F=null,Pt.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=Le._getDrawingBufferColorSpace(e),i.unpackColorSpace=Le._getUnpackColorSpace()}}class Nw extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ba,this.environmentIntensity=1,this.environmentRotation=new Ba,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class Lw{constructor(e,i){this.isInterleavedBuffer=!0,this.array=e,this.stride=i,this.count=e!==void 0?e.length/i:0,this.usage=fm,this.updateRanges=[],this.version=0,this.uuid=Pa()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,i,s){e*=this.stride,s*=i.stride;for(let l=0,f=this.stride;l<f;l++)this.array[e+l]=i.array[s+l];return this}set(e,i=0){return this.array.set(e,i),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pa()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pa()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const kn=new k;class Jc{constructor(e,i,s,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=i,this.offset=s,this.normalized=l}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let i=0,s=this.data.count;i<s;i++)kn.fromBufferAttribute(this,i),kn.applyMatrix4(e),this.setXYZ(i,kn.x,kn.y,kn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)kn.fromBufferAttribute(this,i),kn.applyNormalMatrix(e),this.setXYZ(i,kn.x,kn.y,kn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)kn.fromBufferAttribute(this,i),kn.transformDirection(e),this.setXYZ(i,kn.x,kn.y,kn.z);return this}getComponent(e,i){let s=this.array[e*this.data.stride+this.offset+i];return this.normalized&&(s=qi(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Xe(s,this.array)),this.data.array[e*this.data.stride+this.offset+i]=s,this}setX(e,i){return this.normalized&&(i=Xe(i,this.array)),this.data.array[e*this.data.stride+this.offset]=i,this}setY(e,i){return this.normalized&&(i=Xe(i,this.array)),this.data.array[e*this.data.stride+this.offset+1]=i,this}setZ(e,i){return this.normalized&&(i=Xe(i,this.array)),this.data.array[e*this.data.stride+this.offset+2]=i,this}setW(e,i){return this.normalized&&(i=Xe(i,this.array)),this.data.array[e*this.data.stride+this.offset+3]=i,this}getX(e){let i=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(i=qi(i,this.array)),i}getY(e){let i=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(i=qi(i,this.array)),i}getZ(e){let i=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(i=qi(i,this.array)),i}getW(e){let i=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(i=qi(i,this.array)),i}setXY(e,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(i=Xe(i,this.array),s=Xe(s,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=s,this}setXYZ(e,i,s,l){return e=e*this.data.stride+this.offset,this.normalized&&(i=Xe(i,this.array),s=Xe(s,this.array),l=Xe(l,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=s,this.data.array[e+2]=l,this}setXYZW(e,i,s,l,f){return e=e*this.data.stride+this.offset,this.normalized&&(i=Xe(i,this.array),s=Xe(s,this.array),l=Xe(l,this.array),f=Xe(f,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=s,this.data.array[e+2]=l,this.data.array[e+3]=f,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let f=0;f<this.itemSize;f++)i.push(this.data.array[l+f])}return new Zi(new this.array.constructor(i),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Jc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let f=0;f<this.itemSize;f++)i.push(this.data.array[l+f])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Um extends wo{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let oo;const Cl=new k,lo=new k,uo=new k,co=new re,wl=new re,oS=new nn,Uc=new k,Dl=new k,Nc=new k,ix=new re,pp=new re,ax=new re;class lS extends In{constructor(e=new Um){if(super(),this.isSprite=!0,this.type="Sprite",oo===void 0){oo=new Pi;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),s=new Lw(i,5);oo.setIndex([0,1,2,0,2,3]),oo.setAttribute("position",new Jc(s,3,0,!1)),oo.setAttribute("uv",new Jc(s,2,3,!1))}this.geometry=oo,this.material=e,this.center=new re(.5,.5)}raycast(e,i){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),lo.setFromMatrixScale(this.matrixWorld),oS.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),uo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&lo.multiplyScalar(-uo.z);const s=this.material.rotation;let l,f;s!==0&&(f=Math.cos(s),l=Math.sin(s));const h=this.center;Lc(Uc.set(-.5,-.5,0),uo,h,lo,l,f),Lc(Dl.set(.5,-.5,0),uo,h,lo,l,f),Lc(Nc.set(.5,.5,0),uo,h,lo,l,f),ix.set(0,0),pp.set(1,0),ax.set(1,1);let d=e.ray.intersectTriangle(Uc,Dl,Nc,!1,Cl);if(d===null&&(Lc(Dl.set(-.5,.5,0),uo,h,lo,l,f),pp.set(0,1),d=e.ray.intersectTriangle(Uc,Nc,Dl,!1,Cl),d===null))return;const p=e.ray.origin.distanceTo(Cl);p<e.near||p>e.far||i.push({distance:p,point:Cl.clone(),uv:Si.getInterpolation(Cl,Uc,Dl,Nc,ix,pp,ax,new re),face:null,object:this})}copy(e,i){return super.copy(e,i),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Lc(o,e,i,s,l,f){co.subVectors(o,i).addScalar(.5).multiply(s),l!==void 0?(wl.x=f*co.x-l*co.y,wl.y=l*co.x+f*co.y):wl.copy(co),o.copy(e),o.x+=wl.x,o.y+=wl.y,o.applyMatrix4(oS)}class Nm extends wo{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const $c=new k,tf=new k,sx=new nn,Ul=new rf,Oc=new sf,mp=new k,rx=new k;class uS extends In{constructor(e=new Pi,i=new Nm){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[0];for(let l=1,f=i.count;l<f;l++)$c.fromBufferAttribute(i,l-1),tf.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=$c.distanceTo(tf);e.setAttribute("lineDistance",new Zn(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,f=e.params.Line.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Oc.copy(s.boundingSphere),Oc.applyMatrix4(l),Oc.radius+=f,e.ray.intersectsSphere(Oc)===!1)return;sx.copy(l).invert(),Ul.copy(e.ray).applyMatrix4(sx);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,y=this.isLineSegments?2:1,v=s.index,g=s.attributes.position;if(v!==null){const M=Math.max(0,h.start),E=Math.min(v.count,h.start+h.count);for(let A=M,S=E-1;A<S;A+=y){const x=v.getX(A),I=v.getX(A+1),O=Pc(this,e,Ul,p,x,I);O&&i.push(O)}if(this.isLineLoop){const A=v.getX(E-1),S=v.getX(M),x=Pc(this,e,Ul,p,A,S);x&&i.push(x)}}else{const M=Math.max(0,h.start),E=Math.min(g.count,h.start+h.count);for(let A=M,S=E-1;A<S;A+=y){const x=Pc(this,e,Ul,p,A,A+1);x&&i.push(x)}if(this.isLineLoop){const A=Pc(this,e,Ul,p,E-1,M);A&&i.push(A)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function Pc(o,e,i,s,l,f){const h=o.geometry.attributes.position;if($c.fromBufferAttribute(h,l),tf.fromBufferAttribute(h,f),i.distanceSqToSegment($c,tf,mp,rx)>s)return;mp.applyMatrix4(o.matrixWorld);const p=e.ray.origin.distanceTo(mp);if(!(p<e.near||p>e.far))return{distance:p,point:rx.clone().applyMatrix4(o.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:o}}const ox=new k,lx=new k;class Ow extends uS{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[];for(let l=0,f=i.count;l<f;l+=2)ox.fromBufferAttribute(i,l),lx.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+ox.distanceTo(lx);e.setAttribute("lineDistance",new Zn(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Lm extends Wn{constructor(e,i,s,l,f,h,d,p,y){super(e,i,s,l,f,h,d,p,y),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Om extends Pi{constructor(e=1,i=1,s=1,l=32,f=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:f,openEnded:h,thetaStart:d,thetaLength:p};const y=this;l=Math.floor(l),f=Math.floor(f);const v=[],m=[],g=[],M=[];let E=0;const A=[],S=s/2;let x=0;I(),h===!1&&(e>0&&O(!0),i>0&&O(!1)),this.setIndex(v),this.setAttribute("position",new Zn(m,3)),this.setAttribute("normal",new Zn(g,3)),this.setAttribute("uv",new Zn(M,2));function I(){const U=new k,z=new k;let P=0;const N=(i-e)/s;for(let F=0;F<=f;F++){const D=[],R=F/f,G=R*(i-e)+e;for(let at=0;at<=l;at++){const tt=at/l,et=tt*p+d,ut=Math.sin(et),q=Math.cos(et);z.x=G*ut,z.y=-R*s+S,z.z=G*q,m.push(z.x,z.y,z.z),U.set(ut,N,q).normalize(),g.push(U.x,U.y,U.z),M.push(tt,1-R),D.push(E++)}A.push(D)}for(let F=0;F<l;F++)for(let D=0;D<f;D++){const R=A[D][F],G=A[D+1][F],at=A[D+1][F+1],tt=A[D][F+1];(e>0||D!==0)&&(v.push(R,G,tt),P+=3),(i>0||D!==f-1)&&(v.push(G,at,tt),P+=3)}y.addGroup(x,P,0),x+=P}function O(U){const z=E,P=new re,N=new k;let F=0;const D=U===!0?e:i,R=U===!0?1:-1;for(let at=1;at<=l;at++)m.push(0,S*R,0),g.push(0,R,0),M.push(.5,.5),E++;const G=E;for(let at=0;at<=l;at++){const et=at/l*p+d,ut=Math.cos(et),q=Math.sin(et);N.x=D*q,N.y=S*R,N.z=D*ut,m.push(N.x,N.y,N.z),g.push(0,R,0),P.x=ut*.5+.5,P.y=q*.5*R+.5,M.push(P.x,P.y),E++}for(let at=0;at<l;at++){const tt=z+at,et=G+at;U===!0?v.push(et,et+1,tt):v.push(et+1,et,tt),F+=3}y.addGroup(x,F,U===!0?1:2),x+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Om(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const zc=new k,Ic=new k,gp=new k,Bc=new Si;class Pw extends Pi{constructor(e=null,i=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:i},e!==null){const l=Math.pow(10,4),f=Math.cos(yo*i),h=e.getIndex(),d=e.getAttribute("position"),p=h?h.count:d.count,y=[0,0,0],v=["a","b","c"],m=new Array(3),g={},M=[];for(let E=0;E<p;E+=3){h?(y[0]=h.getX(E),y[1]=h.getX(E+1),y[2]=h.getX(E+2)):(y[0]=E,y[1]=E+1,y[2]=E+2);const{a:A,b:S,c:x}=Bc;if(A.fromBufferAttribute(d,y[0]),S.fromBufferAttribute(d,y[1]),x.fromBufferAttribute(d,y[2]),Bc.getNormal(gp),m[0]=`${Math.round(A.x*l)},${Math.round(A.y*l)},${Math.round(A.z*l)}`,m[1]=`${Math.round(S.x*l)},${Math.round(S.y*l)},${Math.round(S.z*l)}`,m[2]=`${Math.round(x.x*l)},${Math.round(x.y*l)},${Math.round(x.z*l)}`,!(m[0]===m[1]||m[1]===m[2]||m[2]===m[0]))for(let I=0;I<3;I++){const O=(I+1)%3,U=m[I],z=m[O],P=Bc[v[I]],N=Bc[v[O]],F=`${U}_${z}`,D=`${z}_${U}`;D in g&&g[D]?(gp.dot(g[D].normal)<=f&&(M.push(P.x,P.y,P.z),M.push(N.x,N.y,N.z)),g[D]=null):F in g||(g[F]={index0:y[I],index1:y[O],normal:gp.clone()})}}for(const E in g)if(g[E]){const{index0:A,index1:S}=g[E];zc.fromBufferAttribute(d,A),Ic.fromBufferAttribute(d,S),M.push(zc.x,zc.y,zc.z),M.push(Ic.x,Ic.y,Ic.z)}this.setAttribute("position",new Zn(M,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}const ux=new nn;class dm{constructor(e,i,s=0,l=1/0){this.ray=new rf(e,i),this.near=s,this.far=l,this.camera=null,this.layers=new wm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return ux.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ux),this}intersectObject(e,i=!0,s=[]){return pm(e,this,s,i),s.sort(cx),s}intersectObjects(e,i=!0,s=[]){for(let l=0,f=e.length;l<f;l++)pm(e[l],this,s,i);return s.sort(cx),s}}function cx(o,e){return o.distance-e.distance}function pm(o,e,i,s){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&s===!0){const f=o.children;for(let h=0,d=f.length;h<d;h++)pm(f[h],e,i,!0)}}class fx{constructor(e=1,i=0,s=0){return this.radius=e,this.phi=i,this.theta=s,this}set(e,i,s){return this.radius=e,this.phi=i,this.theta=s,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,s){return this.radius=Math.sqrt(e*e+i*i+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,s),this.phi=Math.acos(zn(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const hx=new k;let Fc,_p;class zw extends In{constructor(e=new k(0,0,1),i=new k(0,0,0),s=1,l=16776960,f=s*.2,h=f*.2){super(),this.type="ArrowHelper",Fc===void 0&&(Fc=new Pi,Fc.setAttribute("position",new Zn([0,0,0,0,1,0],3)),_p=new Om(0,.5,1,5,1),_p.translate(0,-.5,0)),this.position.copy(i),this.line=new uS(Fc,new Nm({color:l,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Mi(_p,new Hl({color:l,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(s,f,h)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{hx.set(e.z,0,-e.x).normalize();const i=Math.acos(e.y);this.quaternion.setFromAxisAngle(hx,i)}}setLength(e,i=e*.2,s=i*.2){this.line.scale.set(1,Math.max(1e-4,e-i),1),this.line.updateMatrix(),this.cone.scale.set(s,i,s),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class Iw extends or{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sm}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sm);const dx={type:"change"},Pm={type:"start"},cS={type:"end"},Hc=new rf,px=new vs,Bw=Math.cos(70*Yi.DEG2RAD),gn=new k,ii=2*Math.PI,je={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},vp=1e-6;class Fw extends Iw{constructor(e,i=null){super(e,i),this.state=je.NONE,this.enabled=!0,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:go.ROTATE,MIDDLE:go.DOLLY,RIGHT:go.PAN},this.touches={ONE:fo.ROTATE,TWO:fo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new rr,this._lastTargetPosition=new k,this._quat=new rr().setFromUnitVectors(e.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new fx,this._sphericalDelta=new fx,this._scale=1,this._panOffset=new k,this._rotateStart=new re,this._rotateEnd=new re,this._rotateDelta=new re,this._panStart=new re,this._panEnd=new re,this._panDelta=new re,this._dollyStart=new re,this._dollyEnd=new re,this._dollyDelta=new re,this._dollyDirection=new k,this._mouse=new re,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Gw.bind(this),this._onPointerDown=Hw.bind(this),this._onPointerUp=Vw.bind(this),this._onContextMenu=Zw.bind(this),this._onMouseWheel=Yw.bind(this),this._onKeyDown=qw.bind(this),this._onTouchStart=jw.bind(this),this._onTouchMove=Ww.bind(this),this._onMouseDown=Xw.bind(this),this._onMouseMove=kw.bind(this),this._interceptControlDown=Kw.bind(this),this._interceptControlUp=Qw.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(dx),this.update(),this.state=je.NONE}update(e=null){const i=this.object.position;gn.copy(i).sub(this.target),gn.applyQuaternion(this._quat),this._spherical.setFromVector3(gn),this.autoRotate&&this.state===je.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(s)&&isFinite(l)&&(s<-Math.PI?s+=ii:s>Math.PI&&(s-=ii),l<-Math.PI?l+=ii:l>Math.PI&&(l-=ii),s<=l?this._spherical.theta=Math.max(s,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+l)/2?Math.max(s,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=h!=this._spherical.radius}if(gn.setFromSpherical(this._spherical),gn.applyQuaternion(this._quatInverse),i.copy(this.target).add(gn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=gn.length();h=this._clampDistance(d*this._scale);const p=d-h;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),f=!!p}else if(this.object.isOrthographicCamera){const d=new k(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=p!==this.object.zoom;const y=new k(this._mouse.x,this._mouse.y,0);y.unproject(this.object),this.object.position.sub(y).add(d),this.object.updateMatrixWorld(),h=gn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(Hc.origin.copy(this.object.position),Hc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Hc.direction))<Bw?this.object.lookAt(this.target):(px.setFromNormalAndCoplanarPoint(this.object.up,this.target),Hc.intersectPlane(px,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>vp||8*(1-this._lastQuaternion.dot(this.object.quaternion))>vp||this._lastTargetPosition.distanceToSquared(this.target)>vp?(this.dispatchEvent(dx),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ii/60*this.autoRotateSpeed*e:ii/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){gn.setFromMatrixColumn(i,0),gn.multiplyScalar(-e),this._panOffset.add(gn)}_panUp(e,i){this.screenSpacePanning===!0?gn.setFromMatrixColumn(i,1):(gn.setFromMatrixColumn(i,0),gn.crossVectors(this.object.up,gn)),gn.multiplyScalar(e),this._panOffset.add(gn)}_pan(e,i){const s=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;gn.copy(l).sub(this.target);let f=gn.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/s.clientHeight,this.object.matrix),this._panUp(2*i*f/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),l=e-s.left,f=i-s.top,h=s.width,d=s.height;this._mouse.x=l/h*2-1,this._mouse.y=-(f/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ii*this._rotateDelta.x/i.clientHeight),this._rotateUp(ii*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(ii*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-ii*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(ii*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-ii*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._rotateStart.set(s,l)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panStart.set(s,l)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(s*s+l*l);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),l=.5*(e.pageX+s.x),f=.5*(e.pageY+s.y);this._rotateEnd.set(l,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(ii*this._rotateDelta.x/i.clientHeight),this._rotateUp(ii*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panEnd.set(s,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(s*s+l*l);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new re,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function Hw(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function Gw(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function Vw(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(cS),this.state=je.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function Xw(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case go.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=je.DOLLY;break;case go.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=je.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=je.ROTATE}break;case go.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=je.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=je.PAN}break;default:this.state=je.NONE}this.state!==je.NONE&&this.dispatchEvent(Pm)}function kw(o){switch(this.state){case je.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case je.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case je.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function Yw(o){this.enabled===!1||this.enableZoom===!1||this.state!==je.NONE||(o.preventDefault(),this.dispatchEvent(Pm),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(cS))}function qw(o){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(o)}function jw(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case fo.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=je.TOUCH_ROTATE;break;case fo.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=je.TOUCH_PAN;break;default:this.state=je.NONE}break;case 2:switch(this.touches.TWO){case fo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=je.TOUCH_DOLLY_PAN;break;case fo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=je.TOUCH_DOLLY_ROTATE;break;default:this.state=je.NONE}break;default:this.state=je.NONE}this.state!==je.NONE&&this.dispatchEvent(Pm)}function Ww(o){switch(this._trackPointer(o),this.state){case je.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case je.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case je.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case je.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=je.NONE}}function Zw(o){this.enabled!==!1&&o.preventDefault()}function Kw(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Qw(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function yp(){return{travel:0,goal:0,direction:new k(0,0,1),distance:1,target:new k,zoom:1,lastInput:0,heading:1,face:new k(0,0,1)}}const Jw=.0025,$w=.14,t2=280,mx=.2,e2=600,gx=300,n2=1.8,i2=.85,a2=4,s2=.24,r2=.2,_x=.18,vx=["x","y","z"];function o2({camera:o,controls:e,element:i,state:s,cells:l,counts:f,spacing:h,size:d,margin:p,onChange:y}){let v=0,m="",g=0;const M=new re;let E=!1;const A=new re,S=new dm,x={fov:o.fov,near:o.near,far:o.far};let I=0,O="";function U(){const H=vx.reduce((Y,_t,pt)=>Math.abs(s.face.getComponent(pt))>.5?_t:Y,"z"),ot=vx.indexOf(H),dt=h.getComponent(ot),bt=f[H],It=Y=>Math.round(((bt-1)/2*dt-Y.center.dot(s.face))/dt),se=d.getComponent(H==="x"?2:0),C=d.getComponent(H==="y"?2:1);return{axis:H,step:dt,count:bt,depthOf:It,front:(bt-1)/2*dt,width:se+p.x,height:C+p.y}}function z({width:H,height:ot}){return Math.max(ot/2,H/2/o.aspect)}function P(){o.updateMatrixWorld();const H=Math.tan(Yi.degToRad(o.fov/2))/o.zoom,ot=H*o.aspect,dt=new k().setFromMatrixColumn(o.matrixWorld,0),bt=new k().setFromMatrixColumn(o.matrixWorld,1),It=o.position.clone().sub(e.target).normalize();let se=0;const C=d.clone().addScalar(p.x);for(let Y=0;Y<8;Y++){const _t=new k(Y&1?.5:-.5,Y&2?.5:-.5,Y&4?.5:-.5).multiply(C).sub(e.target),pt=_t.dot(It);se=Math.max(se,pt+Math.abs(_t.dot(dt))/ot,pt+Math.abs(_t.dot(bt))/H)}return se}function N(H){S.setFromCamera(M,o);const ot=E?S.intersectObjects(l.map(bt=>bt.mesh),!1)[0]:void 0;if(ot!=null&&ot.face)return ot.face.normal.clone().round();const dt=[0,1,2].reduce((bt,It)=>Math.abs(H.getComponent(It))>Math.abs(H.getComponent(bt))?It:bt,2);return new k().setComponent(dt,Math.sign(H.getComponent(dt))||1)}function F(H,ot){const dt=(s2+A.x*_x)*ot,bt=(r2+A.y*_x)*ot;if(H==="y")return s.face.clone().add(new k(dt,0,.001+bt)).normalize();const It=new k(0,1,0).cross(s.face);return s.face.clone().addScaledVector(It,dt).add(new k(0,bt,0)).normalize()}function D(H,ot){H.traverse(dt=>{var C;const bt=dt.material;if(!bt)return;(C=bt.userData).base??(C.base={opacity:bt.opacity,transparent:bt.transparent,depthWrite:bt.depthWrite});const It=bt.userData.base,se=It.transparent||ot<1;bt.transparent!==se&&(bt.needsUpdate=!0),bt.transparent=se,bt.depthWrite=It.depthWrite&&ot>=1,bt.opacity=It.opacity*ot})}function R(){const H=U(),ot=Math.min(1,s.travel),dt=Math.max(0,s.travel-1),bt=H.step+n2*ot,It=ot*ot*(3-2*ot),se=Math.sin(Math.PI*(dt-Math.floor(dt))),C=Yi.lerp(x.fov,Yi.lerp(a2,x.fov,se),It),_t=Yi.lerp(s.distance*Math.tan(Yi.degToRad(x.fov/2)),z(H),It)/Math.tan(Yi.degToRad(C/2))+H.step/2*It,pt=z(H)/Math.tan(Yi.degToRad(x.fov/2))*i2;for(const Nt of l){const zt=H.depthOf(Nt)-dt,Ut=zt>=0?H.front-zt*bt:H.front-zt*pt;Nt.group.position.copy(s.face).multiplyScalar(Ut-Nt.center.dot(s.face));const Lt=zt>=0?1:Math.max(0,1+zt)**2;Nt.group.visible=Lt>.01,Nt.group.userData.active=zt>-.5,D(Nt.group,Lt)}const Dt=s.direction.clone().lerp(F(H.axis,se),It).normalize();e.target.copy(s.target).lerp(s.face.clone().multiplyScalar(H.front),It),o.position.copy(e.target).addScaledVector(Dt,_t),o.zoom=Yi.lerp(s.zoom,1,It),o.fov=C,o.near=s.travel>0?_t*.05:x.near,o.far=s.travel>0?_t*4:x.far,o.updateProjectionMatrix(),o.lookAt(e.target)}function G(H){if(H===0)return;const ot=performance.now();if(s.lastInput=ot,s.heading=Math.sign(H),s.goal===0&&s.travel===0){const dt=o.position.clone().sub(e.target),bt=P();if(H<0||dt.length()>bt*1.001){const It=dt.length()*Math.exp(-H*.0015);dt.setLength(H>0?Math.max(bt,It):Math.min(e.maxDistance,It)),o.position.copy(e.target).add(dt),H>0&&dt.length()<=bt*1.001&&(I=ot+gx);return}if(ot<I){I=ot+gx/2;return}s.distance=dt.length(),s.direction.copy(dt.normalize()),s.face.copy(N(s.direction)),s.target.copy(e.target),s.zoom=o.zoom}s.goal=Yi.clamp(s.goal+H*Jw,0,U().count)}function at(H){H.preventDefault();const ot=H.deltaMode===WheelEvent.DOM_DELTA_PIXEL?1:16;G(-H.deltaY*ot*(H.ctrlKey?6:1))}function tt(H){if(H.touches.length!==2)return 0;const[ot,dt]=[H.touches[0],H.touches[1]];return Math.hypot(ot.clientX-dt.clientX,ot.clientY-dt.clientY)}function et(H){v=tt(H)}function ut(H){const ot=tt(H);!ot||!v||(H.preventDefault(),G(Math.log(ot/v)*e2),v=ot)}function q(H){if(H.pointerType!=="mouse")return;E=!0;const ot=i.getBoundingClientRect();M.set((H.clientX-ot.left)/ot.width*2-1,1-(H.clientY-ot.top)/ot.height*2)}function lt(){E=!1,M.set(0,0)}return i.addEventListener("wheel",at,{passive:!1}),i.addEventListener("touchstart",et,{passive:!0}),i.addEventListener("touchmove",ut,{passive:!1}),i.addEventListener("pointermove",q),i.addEventListener("pointerleave",lt),{version:()=>g,extent(H){const ot=new Co;for(const dt of l)dt.group.userData.active&&ot.expandByPoint(dt.center.clone().add(dt.group.position));if(!ot.isEmpty())return{center:ot.getCenter(new k),half:ot.getSize(new k).add(H).multiplyScalar(.5)}},update(){var Y;if(s.goal>0&&performance.now()-s.lastInput>t2){const _t=Math.floor(s.goal),pt=s.goal-_t,Dt=s.heading>0?pt>mx:pt>1-mx;s.goal=Math.min(U().count,_t+(Dt?1:0))}s.travel+=(s.goal-s.travel)*$w,Math.abs(s.goal-s.travel)<.001&&(s.travel=s.goal),A.lerp(M,.08);const H=s.travel>0;e.enableRotate=e.enablePan=!H,e.enableDamping=!H;const ot=H?[s.travel,A.x,A.y,o.aspect].map(_t=>_t.toFixed(3)).join():"0";(H||O!==""&&O!=="0")&&(R(),ot!==O&&(g+=1)),O=ot;const dt=U(),bt=Math.min(dt.count-1,Math.round(Math.max(0,s.travel-1))),It=((Y=l.find(_t=>dt.depthOf(_t)===bt))==null?void 0:Y.index[dt.axis])??0,se=s.travel>.95,C=`${se}:${dt.axis}:${It}`;C!==m&&(m=C,y(se,dt.axis,It))},dispose(){i.removeEventListener("wheel",at),i.removeEventListener("touchstart",et),i.removeEventListener("touchmove",ut),i.removeEventListener("pointermove",q),i.removeEventListener("pointerleave",lt)}}}const yx={perspective:!0,gap:0,layerGap:0,opacity:1,labels:"face",highlight:!1,heatmap:!1,isolate:!1,axis:"z",layer:0,view:"iso",sample:!1},mm=.5,l2=3,fS=.7,xp=.5,xx=.6,Sx=.6,u2=.96,Pn=["x","y","z"],c2="#ffffff",f2=["#e9edf3","#e9edf3","#f4f6f9","#f4f6f9","#ffffff","#ffffff"],Gc=128;function h2(o){const e=document.createElement("canvas"),i=e.getContext("2d"),s="600 64px system-ui, sans-serif",l=l2*fS/mm*Gc;i.font=s;const f=Array.from(o);let h=o;for(;f.length>1&&i.measureText(h).width>l-16;)f.pop(),h=f.join("")+"…";e.width=Math.ceil(Math.min(l,i.measureText(h).width+16)),e.height=Gc,i.font=s,i.fillStyle="#172b46",i.textAlign="center",i.textBaseline="middle",i.fillText(h,e.width/2,Gc/2);const d=new Lm(e);return d.colorSpace=qn,{texture:d,width:e.width/Gc*mm}}const Mx={x:"#c62828",y:"#2e7d32",z:"#1565c0"};function d2(o,e){const i=document.createElement("canvas"),s=i.getContext("2d"),l="700 64px system-ui, sans-serif";s.font=l,i.width=Math.ceil(Math.min(640,s.measureText(o).width+32)),i.height=96,s.font=l,s.fillStyle=e,s.textAlign="center",s.textBaseline="middle",s.fillText(o,i.width/2,48,i.width-16);const f=new Lm(i);f.colorSpace=qn;const h=new Um({map:f,depthTest:!1}),d=new lS(h);return d.scale.set(i.width/96*xx,xx,1),d.renderOrder=2,{sprite:d,material:h,texture:f}}function p2(o,e,i){const s=document.createElement("canvas");s.width=Math.ceil(e*128),s.height=Math.ceil(i*128);const l=s.getContext("2d");l.fillStyle="#eef0f4",l.fillRect(0,0,s.width,s.height),l.strokeStyle="#9aa6b8",l.lineWidth=3,l.strokeRect(1.5,1.5,s.width-3,s.height-3),l.fillStyle="#0f172a",l.font="600 32px system-ui, sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillText(o,s.width/2,s.height/2,s.width-12);const f=new Lm(s);f.colorSpace=qn;const h=new Um({map:f,depthTest:!1}),d=new lS(h);return d.scale.set(e,i,1),d.renderOrder=2,{sprite:d,material:h,texture:f}}function m2(o,e){return o.layers.flatMap((i,s)=>o.rows.flatMap((l,f)=>o.columns.map((h,d)=>{const p=zl(l.id,h.id,i.id);return{key:p,x:d,y:f,z:s,value:e?String(12+(d*17+f*29+s*11)%89):o.cells[p]??"",label:[xs(h,d),Ss(l,f),xi(i,s)].join(" / ")}})))}function g2(o,e,i,s){const l=Number(o);if(!e||!o.trim()||!Number.isFinite(l))return new Ce(c2);const f=s===i?.5:(l-i)/(s-i);return new Ce("#53a8e7").lerp(new Ce("#ef9861"),f)}function _2({cells:o,size:e,axisNames:i,itemNames:s,options:l,selected:f,onSelect:h,viewRequest:d,focusRequest:p}){const y=Re.useRef(null),v=Re.useRef(void 0),m=Re.useRef(-1),g=Re.useRef(0),M=Re.useRef(yp()),[E,A]=Re.useState({inside:!1,axis:"z",index:0}),[S,x]=Re.useState("");return Re.useEffect(()=>{const I=y.current;if(!I)return;let O;try{O=new Uw({antialias:!0})}catch{x("이 환경에서는 WebGL을 시작할 수 없습니다.");return}O.setPixelRatio(Math.min(window.devicePixelRatio,2)),O.setClearColor("#f3f6fa"),I.appendChild(O.domElement);const U=new Nw,z=[],P=new Map;if(l.labels!=="off")for(const{value:mt}of o){if(!mt||P.has(mt))continue;const St=h2(mt);P.set(mt,St),z.push(St.texture)}const N=Array.from(P.values()).reduce((mt,St)=>Math.max(mt,St.width/fS),1),F=new k(N,1,N),D=F.clone().addScalar(l.gap),R=e.map((mt,St)=>mt*D.getComponent(St)+(Pn[St]===l.axis?(mt-1)*l.layerGap:0)),G=Object.fromEntries(Pn.map(mt=>{const St=i==null?void 0:i[mt];return[mt,d2(St?`${mt.toUpperCase()} · ${St}`:mt.toUpperCase(),Mx[mt])]})),at=Math.max(...Pn.map(mt=>G[mt].sprite.scale.x)),tt=Math.max(1,Math.hypot(...R)/2+xp+at),et=l.perspective?new jn(38,1,.01,tt*100):new jc(-tt,tt,tt,-tt,.01,tt*100),ut=new Fw(et,O.domElement);ut.enableDamping=!0,ut.minDistance=.5,ut.maxDistance=tt*30,et instanceof jn&&(ut.enableZoom=!1,ut.touches.TWO=null);const q=mt=>new k((mt.x-(e[0]-1)/2)*(D.x+(l.axis==="x"?l.layerGap:0)),-(mt.y-(e[1]-1)/2)*(D.y+(l.axis==="y"?l.layerGap:0)),((e[2]-1)/2-mt.z)*(D.z+(l.axis==="z"?l.layerGap:0))),lt=l.view==="iso"?new k(1,.8,1.2).normalize():l.view==="x"?new k(1,0,0):l.view==="y"?new k(0,1,.001).normalize():new k(0,0,1),H=m.current!==d,ot=g.current!==p;(H||ot)&&(M.current=yp()),m.current=d,g.current=p,ot&&f?(ut.target.copy(q(f)),et.position.copy(ut.target).addScaledVector(lt,3),et.zoom=et instanceof jc?Math.max(1,tt/1.4):1):!H&&v.current?(ut.target.copy(v.current.target),et.position.copy(ut.target).addScaledVector(v.current.direction,v.current.distance),et.zoom=v.current.zoom):et.position.copy(lt.multiplyScalar(tt*3.6)),et.updateProjectionMatrix(),ut.update();const dt=new Do(F.x,F.y,F.z),bt=f2.flatMap(mt=>{const{r:St,g:qt,b:kt}=new Ce(mt);return Array.from({length:4},()=>[St,qt,kt]).flat()});dt.setAttribute("color",new Zn(bt,3));const It=new Pw(dt),se=[],C=[],Y=[],_t=[],pt=[],Dt=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Nt=o.filter(mt=>mt.value.trim()&&Number.isFinite(Number(mt.value))).map(mt=>Number(mt.value)),zt=Nt.reduce((mt,St)=>Math.min(mt,St),1/0),Ut=Nt.reduce((mt,St)=>Math.max(mt,St),-1/0);for(const mt of o){if(l.isolate&&mt[l.axis]!==Math.min(l.layer,e[Pn.indexOf(l.axis)]-1))continue;const St=q(mt),qt=mt.key===(f==null?void 0:f.key),kt=!f||Pn.some(Oe=>Pn.filter(Be=>Be!==Oe).every(Be=>mt[Be]===f[Be])),fe=l.highlight&&!kt,V=qt?1:l.opacity*(fe?.18:1),At=qt?new Ce("#a3d9ff"):g2(mt.value,l.heatmap,zt,Ut),ft=new Hl({color:At,vertexColors:!0,transparent:V<1,opacity:V,depthWrite:V>=1,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1});C.push(ft);const gt=new Mi(dt,ft);gt.position.copy(St),gt.userData.key=mt.key;const Ct=new Ol;Ct.userData.active=!0,U.add(Ct),_t.push({group:Ct,mesh:gt,center:St,index:{x:mt.x,y:mt.y,z:mt.z}}),Ct.add(gt),Y.push(gt);const Rt=new Nm({color:qt?"#1285dd":"#9aa6b8",transparent:V<1,opacity:V});C.push(Rt);const te=new Ow(It,Rt);te.position.copy(St),Ct.add(te);const he=P.get(mt.value);if(!he)continue;const We=l.labels==="face",de=new Hl({map:he.texture,transparent:!0,opacity:fe?.18:1,depthWrite:!1,depthTest:!We,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});C.push(de);const De=new Vl(he.width,mm);if(se.push(De),We){const Oe=new Mi(De,de);Oe.renderOrder=1,Ct.add(Oe),pt.push({mesh:Oe,owner:gt,width:he.width})}else for(const Oe of Dt){const Be=new Mi(De,de),si=Math.abs(Oe.dot(F))/2;Be.position.copy(St).addScaledVector(Oe,si+.002),Be.quaternion.setFromUnitVectors(new k(0,0,1),Oe),Oe.y!==0&&(Be.rotation.z=Oe.y>0?0:Math.PI),Ct.add(Be)}}const Lt=new k(...R).multiplyScalar(.5),we={x:new k(1,0,0),y:new k(0,-1,0),z:new k(0,0,-1)},K={};for(const mt of Pn){const St=R[Pn.indexOf(mt)],qt=new zw(we[mt],new k,St,Mx[mt],.35,.22);U.add(qt),K[mt]=qt;const kt=G[mt];U.add(kt.sprite),C.push(kt.material),z.push(kt.texture)}const $e=Object.fromEntries(Pn.map(mt=>{const St=Pn.indexOf(mt),qt=mt==="y"?u2:F.getComponent(St)*.98,kt=s[mt].map((fe,V)=>{const At=mt==="y"?Math.max(1,F.x):qt,ft=mt==="y"?qt:Sx,gt=p2(fe,At,ft);U.add(gt.sprite),C.push(gt.material),z.push(gt.texture);const Ct=D.getComponent(St)+(l.axis===mt?l.layerGap:0);return{...gt,width:At,height:ft,stepping:Ct,offset:(V-(s[mt].length-1)/2)*Ct}});return[mt,kt]}));function le(){et.updateMatrixWorld();const mt=et.position.clone().sub(ut.target).normalize(),St=new k().setFromMatrixColumn(et.matrixWorld,0),qt=new k().setFromMatrixColumn(et.matrixWorld,1),kt=Et==null?void 0:Et.extent(F),fe=(kt==null?void 0:kt.half)??Lt,V=(kt==null?void 0:kt.center)??new k;Pn.forEach((At,ft)=>{var oi;const gt=we[At],Ct=fe.getComponent(ft)*2;K[At].setLength(Ct,.35,.22);const[Rt,te]=[0,1,2].filter(ke=>ke!==ft);let he;for(const ke of[-1,1])for(const wn of[-1,1]){if(ke*mt.getComponent(Rt)>1e-6==wn*mt.getComponent(te)>1e-6)continue;const Kn=new k().setComponent(Rt,ke*fe.getComponent(Rt)).setComponent(te,wn*fe.getComponent(te)),No=new k().setComponent(Rt,ke*xp).setComponent(te,wn*xp);Kn.add(V);const As=Kn.dot(mt)-.01*Kn.dot(qt)-.005*Kn.dot(St);(!he||As>he.score)&&(he={offset:No,middle:Kn,score:As})}const We=he!==void 0&&Math.abs(gt.dot(mt))<.97,de=K[At],{sprite:De}=G[At];de.visible=De.visible=We;const Oe=M.current.travel>0&&Math.abs(M.current.face.getComponent(ft))>.5,Be=l.isolate&&l.axis===At?Math.min(l.layer,e[ft]-1):void 0;if($e[At].forEach((ke,wn)=>ke.sprite.visible=We&&!Oe&&(Be===void 0||wn===Be)),!he||!We)return;const si=new re(he.offset.dot(St),he.offset.dot(qt)).normalize(),ri=St.clone().multiplyScalar(si.x).addScaledVector(qt,si.y);for(const ke of $e[At]){const wn=Math.max(Math.abs(gt.dot(St))*ke.stepping/ke.width,Math.abs(gt.dot(qt))*ke.stepping/ke.height),Kn=Yi.clamp(wn,.25,1);ke.sprite.scale.set(ke.width*Kn,ke.height*Kn,1)}const ca=(oi=$e[At][0])==null?void 0:oi.sprite.scale,Ki=ca?Math.abs(si.x)*ca.x+Math.abs(si.y)*ca.y:0,fa=he.middle.clone().addScaledVector(gt,-he.middle.dot(gt));for(const ke of $e[At])ke.sprite.position.copy(fa).addScaledVector(gt,ke.offset).addScaledVector(ri,Ki/2+.05);const Ei=he.middle.clone().addScaledVector(ri,Ki+.3);de.position.copy(Ei).addScaledVector(gt,-Ct/2),De.position.copy(Ei).addScaledVector(ri,Math.abs(si.x)*De.scale.x/2+Math.abs(si.y)*De.scale.y/2+.15)})}function ne(){const mt=I.clientWidth,St=Math.max(1,I.clientHeight),qt=Math.max(.01,mt/St);if(O.setSize(mt,St),et instanceof jn)et.aspect=qt;else{const kt=tt*1.15*Math.max(1,1/qt);et.left=-kt*qt,et.right=kt*qt,et.top=kt,et.bottom=-kt}et.updateProjectionMatrix()}const Pt=new ResizeObserver(ne);Pt.observe(I),ne();const ve=new re,Jt=new dm;let L={x:0,y:0},b=!1;function st(mt){b=!mt.isPrimary,mt.isPrimary&&(L={x:mt.clientX,y:mt.clientY})}function Mt(mt){if(b||Math.hypot(mt.clientX-L.x,mt.clientY-L.y)>5)return;const St=O.domElement.getBoundingClientRect();ve.set((mt.clientX-St.left)/St.width*2-1,-(mt.clientY-St.top)/St.height*2+1),Jt.setFromCamera(ve,et);const qt=Jt.intersectObjects(Y.filter(kt=>{var fe;return(fe=kt.parent)==null?void 0:fe.userData.active}))[0];qt&&h(qt.object.userData.key)}O.domElement.addEventListener("pointerdown",st),O.domElement.addEventListener("pointerup",Mt);let Tt=0;const xt=new dm,jt=new k,Bt=new re;let Ft="";function ye(){var fe;const mt=[...et.position.toArray(),...et.quaternion.toArray(),et.zoom,et.projectionMatrix.elements[0]].map(V=>V.toFixed(4)).join();if(mt===Ft&&Xt===((Et==null?void 0:Et.version())??0))return;Ft=mt,Xt=(Et==null?void 0:Et.version())??0,et.updateMatrixWorld(),U.updateMatrixWorld();const St=Y.filter(V=>{var At;return((At=V.parent)==null?void 0:At.userData.active)&&V.material.opacity>=1}),qt=new k().setFromMatrixColumn(et.matrixWorld,0);function kt(V,At){jt.copy(V).project(et),xt.setFromCamera(Bt.set(jt.x,jt.y),et);const ft=xt.ray.origin.distanceTo(V);return xt.intersectObjects(St,!1).some(gt=>gt.object!==At&&gt.distance<ft-.01)}for(const{mesh:V,owner:At,width:ft}of pt){if(!((fe=At.parent)!=null&&fe.visible))continue;V.quaternion.copy(et.quaternion);const gt=et instanceof jc?et.position.clone().sub(ut.target).normalize():et.position.clone().sub(At.getWorldPosition(new k)).normalize(),Ct=Dt.map(Rt=>({normal:Rt,facing:Rt.dot(gt)})).filter(Rt=>Rt.facing>.05).map(Rt=>({...Rt,area:Rt.facing*F.x*F.y*F.z/Math.abs(Rt.normal.dot(F))})).sort((Rt,te)=>te.area-Rt.area);V.visible=Ct.some(({normal:Rt})=>{const te=At.getWorldPosition(new k).addScaledVector(Rt,Math.abs(Rt.dot(F))/2),he=[-.45,0,.45].some(We=>kt(te.clone().addScaledVector(qt,ft*We),At));return he||V.position.copy(te).sub(V.parent.position),!he})}}const Et=et instanceof jn?o2({camera:et,controls:ut,element:O.domElement,state:M.current,cells:_t,counts:{x:e[0],y:e[1],z:e[2]},spacing:new k(...Pn.map(mt=>D[mt]+(l.axis===mt?l.layerGap:0))),size:new k(...R),margin:new re(2*(F.x+.3),2*(Sx+.3)),onChange:(mt,St,qt)=>A({inside:mt,axis:St,index:qt})}):void 0;Et||(M.current=yp(),A({inside:!1,axis:"z",index:0}));let Xt=-1;function ie(){ut.update(),Et==null||Et.update(),le(),ye(),O.render(U,et),Tt=requestAnimationFrame(ie)}return ie(),()=>{const mt=et.position.clone().sub(ut.target);v.current={direction:mt.clone().normalize(),distance:mt.length(),target:ut.target.clone(),zoom:et.zoom},cancelAnimationFrame(Tt),Pt.disconnect(),Et==null||Et.dispose(),ut.dispose(),O.domElement.removeEventListener("pointerdown",st),O.domElement.removeEventListener("pointerup",Mt),Pn.forEach(St=>K[St].dispose()),dt.dispose(),It.dispose(),se.forEach(St=>St.dispose()),C.forEach(St=>St.dispose()),z.forEach(St=>St.dispose()),O.dispose(),O.domElement.remove()}},[o,e,i,s,l,f,h,d,p]),nt.jsxs("div",{className:"lab-viewport",ref:y,children:[S&&nt.jsx("p",{role:"alert",children:S}),nt.jsx("p",{className:"lab-depth","aria-live":"polite",children:E.inside?nt.jsxs(nt.Fragment,{children:[nt.jsx("span",{children:(i==null?void 0:i[E.axis])||E.axis.toUpperCase()}),nt.jsx("strong",{children:s[E.axis][E.index]}),nt.jsxs("span",{children:[E.index+1," / ",s[E.axis].length]})]}):nt.jsx("span",{children:l.perspective?"큐브가 화면에 찬 뒤 면을 가리키고 더 확대하면 2D 표가 됨":"원근 투영에서 안으로 들어갈 수 있음"})})]})}function v2({table:o,onChange:e}){const[i,s]=Re.useState(yx),[l,f]=Re.useState(""),[h,d]=Re.useState(0),[p,y]=Re.useState(0),v=m2(o,i.sample),m=[o.columns.length,o.rows.length,o.layers.length],g=v.find(S=>S.key===l),M=m[Pn.indexOf(i.axis)];function E(S,x){s(I=>({...I,[S]:x}))}function A(S){E("view",S),d(x=>x+1)}return nt.jsxs("section",{className:"cube-lab",children:[nt.jsxs("div",{className:"lab-heading",children:[nt.jsxs("div",{children:[nt.jsx("h1",{children:"큐브 보기 실험실"}),nt.jsx("p",{children:"회전하고 개별 셀을 선택하여 표시 방법을 비교하세요."})]}),nt.jsx("button",{onClick:()=>{s(yx),f(""),d(S=>S+1)},children:"초기화"})]}),nt.jsx(xm,{table:o,onChange:e}),nt.jsxs("div",{className:"lab-layout",children:[nt.jsxs("div",{className:"lab-stage",children:[nt.jsxs("div",{className:"lab-toolbar",children:[nt.jsx("div",{className:"lab-button-group","aria-label":"카메라 방향",children:["iso",...Pn].map(S=>nt.jsx("button",{onClick:()=>A(S),children:S==="iso"?"입체":S.toUpperCase()+" 정면"},S))}),nt.jsxs("span",{children:[m.join(" × ")," 셀"]})]}),nt.jsx(_2,{cells:v,size:m,axisNames:o.axisNames,itemNames:{x:o.columns.map(xs),y:o.rows.map(Ss),z:o.layers.map(xi)},options:i,selected:g,onSelect:f,viewRequest:h,focusRequest:p}),nt.jsxs("div",{className:"lab-selection",children:[nt.jsxs("div",{children:[nt.jsx("small",{children:"선택 셀"}),nt.jsx("strong",{children:(g==null?void 0:g.label)??"큐브를 클릭하세요"})]}),g&&nt.jsxs(nt.Fragment,{children:[nt.jsxs("div",{className:"lab-value",children:[nt.jsx("small",{children:"값"}),i.sample?nt.jsx("b",{children:g.value}):nt.jsx("input",{"aria-label":"선택 셀 값",value:g.value,onChange:S=>e(Zc(o,g.key,S.target.value))})]}),nt.jsx("button",{onClick:()=>y(S=>S+1),children:"선택 셀 확대"})]})]})]}),nt.jsxs("aside",{className:"lab-controls",children:[nt.jsx("h2",{children:"보기 설정"}),nt.jsxs("label",{children:["데이터",nt.jsxs("select",{value:i.sample?"sample":"actual",onChange:S=>E("sample",S.target.value==="sample"),children:[nt.jsx("option",{value:"sample",children:"비교용 샘플"}),nt.jsx("option",{value:"actual",children:"내 표 데이터"})]})]}),nt.jsxs("label",{children:["투영",nt.jsxs("select",{value:i.perspective?"perspective":"ortho",onChange:S=>E("perspective",S.target.value==="perspective"),children:[nt.jsx("option",{value:"ortho",children:"직교 투영"}),nt.jsx("option",{value:"perspective",children:"원근 투영"})]})]}),nt.jsxs("label",{children:["텍스트 표시",nt.jsxs("select",{value:i.labels,onChange:S=>E("labels",S.target.value),children:[nt.jsx("option",{value:"face",children:"카메라 방향"}),nt.jsx("option",{value:"surface",children:"큐브 6면"}),nt.jsx("option",{value:"off",children:"숨기기"})]})]}),nt.jsxs("label",{children:["셀 간격 ",nt.jsx("output",{children:i.gap.toFixed(2)}),nt.jsx("input",{type:"range",min:"0",max:"0.9",step:"0.02",value:i.gap,onChange:S=>E("gap",Number(S.target.value))})]}),nt.jsxs("label",{children:["층 간격 ",nt.jsx("output",{children:i.layerGap.toFixed(1)}),nt.jsx("input",{type:"range",min:"0",max:"2",step:"0.1",value:i.layerGap,onChange:S=>E("layerGap",Number(S.target.value))})]}),nt.jsxs("label",{children:["셀 투명도 ",nt.jsxs("output",{children:[Math.round(i.opacity*100),"%"]}),nt.jsx("input",{type:"range",min:"0.1",max:"1",step:"0.05",value:i.opacity,onChange:S=>E("opacity",Number(S.target.value))})]}),nt.jsxs("label",{children:["층 축",nt.jsx("select",{value:i.axis,onChange:S=>s(x=>({...x,axis:S.target.value,layer:0})),children:Pn.map(S=>nt.jsx("option",{value:S,children:S.toUpperCase()},S))})]}),nt.jsxs("label",{className:"lab-check",children:[nt.jsx("input",{type:"checkbox",checked:i.isolate,onChange:S=>E("isolate",S.target.checked)}),"특정 층만 표시"]}),nt.jsxs("label",{children:["층 번호 ",nt.jsx("output",{children:Math.min(i.layer+1,M)}),nt.jsx("input",{type:"range",min:"0",max:Math.max(0,M-1),value:Math.min(i.layer,M-1),onChange:S=>E("layer",Number(S.target.value))})]}),nt.jsxs("label",{className:"lab-check",children:[nt.jsx("input",{type:"checkbox",checked:i.highlight,onChange:S=>E("highlight",S.target.checked)}),"선택 셀 및 축 강조"]}),nt.jsxs("label",{className:"lab-check",children:[nt.jsx("input",{type:"checkbox",checked:i.heatmap,onChange:S=>E("heatmap",S.target.checked)}),"데이터 색상 표시"]}),i.heatmap&&nt.jsxs("div",{className:"lab-legend",children:[nt.jsx("span",{children:"낮음"}),nt.jsx("i",{}),nt.jsx("span",{children:"높음"})]})]})]})]})}function Sp(o,e){return!o||window.confirm(`${e}의 내용이 삭제됩니다. 삭제할까요?`)}let Ex=new Set;function y2({table:o,onChange:e}){const i=Re.useRef(null),s=Re.useRef(""),l=Re.useRef(""),[f,h]=Re.useState(Ex);Ex=f;function d(g){h(M=>{const E=new Set(M);return E.delete(g)||E.add(g),E})}function p(g,M,E){var S;const A=(S=i.current)==null?void 0:S.querySelector(`[data-value="${g}:${M}:${E}"]`);return A?(A.focus(),A.select(),!0):!1}function y(g,M,E,A,S){if(g.nativeEvent.isComposing||g.keyCode===229||g.altKey||g.ctrlKey||g.metaKey)return;if(g.key==="Escape"){(o.cells[S]??"")===l.current&&(l.current=s.current,e(Zc(o,S,s.current)));return}if(g.shiftKey&&g.key!=="Enter")return;const x=g.key==="ArrowUp"||g.key==="Enter"&&g.shiftKey,I=g.key==="ArrowDown"||g.key==="Enter"&&!g.shiftKey;if(!x&&!I)return;const O=A+(I?1:-1);let U=O>=0&&O<o.layers.length&&p(M,E,O);for(let z=M+(I?1:-1);!U&&z>=0&&z<o.rows.length;z+=I?1:-1)U=p(z,E,I?0:o.layers.length-1);U&&g.preventDefault()}const v=o.rows.flatMap(g=>o.columns.map(M=>`${g.id}|${M.id}`)),m=v.every(g=>f.has(g));return nt.jsxs("div",{ref:i,children:[nt.jsx(xm,{table:o,onChange:e}),nt.jsxs("div",{className:"z-list",role:"group","aria-label":"Z 항목 관리",children:[o.layers.map((g,M)=>nt.jsxs("span",{className:"z-item",children:[nt.jsx("input",{"aria-label":`Z${M+1} 이름`,placeholder:`Z${M+1}`,value:g.name,onChange:E=>e(Rx(o,g.id,E.target.value))}),nt.jsx("button",{type:"button","aria-label":`${xi(g,M)} 삭제`,title:"Z 삭제",disabled:o.layers.length===1,onClick:()=>{const E=g.name!==""||po(o,2,g.id);Sp(E,xi(g,M))&&e(Ax(o,g.id))},children:"×"})]},g.id)),nt.jsx("button",{type:"button",className:"chip",onClick:()=>e(mo(o)),children:"+ Z"}),nt.jsx("button",{type:"button",className:"chip",onClick:()=>h(new Set(m?[]:v)),children:m?"모두 펼치기":"모두 접기"})]}),nt.jsx("div",{className:"table-scroll",children:nt.jsxs("table",{className:"grouped",children:[nt.jsx("thead",{children:nt.jsxs("tr",{children:[nt.jsx("th",{className:"row-head",scope:"col","aria-label":"Y 이름"}),o.columns.map((g,M)=>nt.jsx("th",{scope:"col",children:nt.jsxs("div",{className:"column-head",children:[nt.jsx("input",{"aria-label":`X${M+1} 이름`,placeholder:`X${M+1}`,value:g.name,onChange:E=>e(Ep(o,g.id,E.target.value))}),nt.jsx("button",{type:"button",className:"remove","aria-label":`${xs(g,M)} 삭제`,title:"X 삭제",disabled:o.columns.length===1,onClick:()=>{const E=g.name!==""||po(o,1,g.id);Sp(E,xs(g,M))&&e(bx(o,g.id))},children:"×"})]})},g.id)),nt.jsx("th",{className:"add-column",children:nt.jsx("button",{type:"button","aria-label":"X 추가",title:"X 추가",onClick:()=>e(ym(o)),children:"+X"})})]})}),nt.jsx("tbody",{children:o.rows.map((g,M)=>nt.jsxs("tr",{children:[nt.jsx("th",{className:"row-head",scope:"row",children:nt.jsxs("div",{className:"column-head",children:[nt.jsx("input",{"aria-label":`Y${M+1} 이름`,placeholder:`Y${M+1}`,value:g.name??"",onChange:E=>e(Tp(o,g.id,E.target.value))}),nt.jsx("button",{type:"button",className:"remove","aria-label":`${Ss(g,M)} 삭제`,title:"Y 삭제",disabled:o.rows.length===1,onClick:()=>{const E=!!g.name||po(o,0,g.id);Sp(E,Ss(g,M))&&e(Tx(o,g.id))},children:"×"})]})}),o.columns.map((E,A)=>{const S=`${g.id}|${E.id}`,x=f.has(S),I=`${Ss(g,M)} ${xs(E,A)}`,O=o.layers.filter(U=>o.cells[zl(g.id,E.id,U.id)]).length;return nt.jsxs("td",{className:"group-cell",children:[nt.jsx("button",{type:"button",className:"fold","aria-expanded":!x,"aria-label":x?`${I} 값 펼치기, ${o.layers.length}개 중 ${O}개 입력`:`${I} 값 접기`,onClick:()=>d(S),children:x?`▶ ${O}/${o.layers.length} 입력`:"▼"}),!x&&o.layers.map((U,z)=>{const P=zl(g.id,E.id,U.id),N=o.cells[P]??"";return nt.jsxs("label",{children:[nt.jsx("span",{title:xi(U,z),children:xi(U,z)}),nt.jsx("input",{"data-value":`${M}:${A}:${z}`,"aria-label":`${I} ${xi(U,z)}`,value:N,onFocus:()=>s.current=l.current=N,onChange:F=>{l.current=F.target.value,e(Zc(o,P,F.target.value))},onKeyDown:F=>y(F,M,A,z,P)})]},U.id)})]},E.id)}),nt.jsx("td",{className:"add-column"})]},g.id))})]})}),nt.jsx("button",{type:"button",className:"add-row",onClick:()=>e(vm(o)),children:"+ Y"})]})}const Mp=[{id:"grouped",title:"묶음 표",View:y2},{id:"layers",title:"층별 표",View:pT},{id:"cube",title:"큐브",View:v2}];function x2(){const[o,e]=Re.useState(),[i,s]=Re.useState(Mp[0].id),[l,f]=Re.useState(!0),[h,d]=Re.useState(""),p=Re.useRef(0);Re.useEffect(()=>{ny().then(v=>e(v??$v())).catch(()=>{f(!1),d("저장된 표를 불러오지 못했습니다. 지금 입력한 내용은 저장되지 않습니다."),e($v())})},[]),Re.useEffect(()=>sT(()=>{ny().then(v=>v&&e(v)).catch(()=>d("다른 탭의 변경을 불러오지 못했습니다. 새로고침해 주세요."))}),[]),Re.useEffect(()=>{const v=m=>{p.current>0&&m.preventDefault()};return window.addEventListener("beforeunload",v),()=>window.removeEventListener("beforeunload",v)},[]);function y(v){e(v),l&&(p.current+=1,oT(v).then(()=>d("")).catch(()=>d("저장에 실패했습니다. 새로고침하면 최근 변경이 사라질 수 있습니다.")).finally(()=>p.current-=1))}return nt.jsxs(nt.Fragment,{children:[nt.jsxs("header",{className:"app-header",children:[nt.jsx("strong",{children:"Cubrix"}),nt.jsx("b",{children:"3차원 표"}),nt.jsx("span",{children:"입력하면 이 브라우저에 자동 저장됩니다"}),nt.jsx("nav",{className:"app-view-switch","aria-label":"보기 전환",children:Mp.map(({id:v,title:m})=>nt.jsx("button",{"aria-pressed":i===v,onClick:()=>s(v),children:m},v))})]}),nt.jsxs("main",{children:[h&&nt.jsx("p",{className:"error",role:"alert",children:h}),o&&Mp.map(({id:v,View:m})=>v===i?nt.jsx(m,{table:o,onChange:y},v):null)]})]})}nT.createRoot(document.getElementById("root")).render(nt.jsx(Re.StrictMode,{children:nt.jsx(x2,{})}));
