(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const f of l)if(f.type==="childList")for(const h of f.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const f={};return l.integrity&&(f.integrity=l.integrity),l.referrerPolicy&&(f.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?f.credentials="include":l.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(l){if(l.ep)return;l.ep=!0;const f=i(l);fetch(l.href,f)}})();var wd={exports:{}},ml={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ov;function GE(){if(Ov)return ml;Ov=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,f){var h=null;if(f!==void 0&&(h=""+f),l.key!==void 0&&(h=""+l.key),"key"in l){f={};for(var d in l)d!=="key"&&(f[d]=l[d])}else f=l;return l=f.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:f}}return ml.Fragment=e,ml.jsx=i,ml.jsxs=i,ml}var Pv;function VE(){return Pv||(Pv=1,wd.exports=GE()),wd.exports}var ft=VE(),Dd={exports:{}},le={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zv;function XE(){if(zv)return le;zv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),_=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),M=Symbol.iterator;function T(w){return w===null||typeof w!="object"?null:(w=M&&w[M]||w["@@iterator"],typeof w=="function"?w:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,y={};function B(w,W,vt){this.props=w,this.context=W,this.refs=y,this.updater=vt||R}B.prototype.isReactComponent={},B.prototype.setState=function(w,W){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,W,"setState")},B.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function P(){}P.prototype=B.prototype;function U(w,W,vt){this.props=w,this.context=W,this.refs=y,this.updater=vt||R}var z=U.prototype=new P;z.constructor=U,S(z,B.prototype),z.isPureReactComponent=!0;var O=Array.isArray;function L(){}var F={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function A(w,W,vt){var ht=vt.ref;return{$$typeof:o,type:w,key:W,ref:ht!==void 0?ht:null,props:vt}}function H(w,W){return A(w.type,W,w.props)}function it(w){return typeof w=="object"&&w!==null&&w.$$typeof===o}function X(w){var W={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(vt){return W[vt]})}var q=/\/+/g;function at(w,W){return typeof w=="object"&&w!==null&&w.key!=null?X(""+w.key):W.toString(36)}function k(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then(L,L):(w.status="pending",w.then(function(W){w.status==="pending"&&(w.status="fulfilled",w.value=W)},function(W){w.status==="pending"&&(w.status="rejected",w.reason=W)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function ot(w,W,vt,ht,wt){var Ot=typeof w;(Ot==="undefined"||Ot==="boolean")&&(w=null);var Ht=!1;if(w===null)Ht=!0;else switch(Ot){case"bigint":case"string":case"number":Ht=!0;break;case"object":switch(w.$$typeof){case o:case e:Ht=!0;break;case v:return Ht=w._init,ot(Ht(w._payload),W,vt,ht,wt)}}if(Ht)return wt=wt(w),Ht=ht===""?"."+at(w,0):ht,O(wt)?(vt="",Ht!=null&&(vt=Ht.replace(q,"$&/")+"/"),ot(wt,W,vt,"",function(Ce){return Ce})):wt!=null&&(it(wt)&&(wt=H(wt,vt+(wt.key==null||w&&w.key===wt.key?"":(""+wt.key).replace(q,"$&/")+"/")+Ht)),W.push(wt)),1;Ht=0;var Ct=ht===""?".":ht+":";if(O(w))for(var Dt=0;Dt<w.length;Dt++)ht=w[Dt],Ot=Ct+at(ht,Dt),Ht+=ot(ht,W,vt,Ot,wt);else if(Dt=T(w),typeof Dt=="function")for(w=Dt.call(w),Dt=0;!(ht=w.next()).done;)ht=ht.value,Ot=Ct+at(ht,Dt++),Ht+=ot(ht,W,vt,Ot,wt);else if(Ot==="object"){if(typeof w.then=="function")return ot(k(w),W,vt,ht,wt);throw W=String(w),Error("Objects are not valid as a React child (found: "+(W==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":W)+"). If you meant to render a collection of children, use an array instead.")}return Ht}function tt(w,W,vt){if(w==null)return w;var ht=[],wt=0;return ot(w,ht,"","",function(Ot){return W.call(vt,Ot,wt++)}),ht}function Mt(w){if(w._status===-1){var W=w._result,vt=W();vt.then(function(ht){(w._status===0||w._status===-1)&&(w._status=1,w._result=ht,vt.status===void 0&&(vt.status="fulfilled",vt.value=ht))},function(ht){(w._status===0||w._status===-1)&&(w._status=2,w._result=ht,vt.status===void 0&&(vt.status="rejected",vt.reason=ht))}),w._status===-1&&(w._status=0,w._result=vt)}if(w._status===1)return w._result.default;throw w._result}var Et=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var W=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent(W))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)};function Gt(w){var W=F.T,vt={};vt.types=W!==null?W.types:null,F.T=vt;try{var ht=w(),wt=F.S;wt!==null&&wt(vt,ht),typeof ht=="object"&&ht!==null&&typeof ht.then=="function"&&ht.then(L,Et)}catch(Ot){Et(Ot)}finally{W!==null&&vt.types!==null&&(W.types=vt.types),F.T=W}}function se(w){var W=F.T;if(W!==null){var vt=W.types;vt===null?W.types=[w]:vt.indexOf(w)===-1&&vt.push(w)}else Gt(se.bind(null,w))}var Se={map:tt,forEach:function(w,W,vt){tt(w,function(){W.apply(this,arguments)},vt)},count:function(w){var W=0;return tt(w,function(){W++}),W},toArray:function(w){return tt(w,function(W){return W})||[]},only:function(w){if(!it(w))throw Error("React.Children.only expected to receive a single React element child.");return w}};return le.Activity=m,le.Children=Se,le.Component=B,le.Fragment=i,le.Profiler=l,le.PureComponent=U,le.StrictMode=s,le.Suspense=p,le.ViewTransition=x,le.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=F,le.__COMPILER_RUNTIME={__proto__:null,c:function(w){return F.H.useMemoCache(w)}},le.addTransitionType=se,le.cache=function(w){return function(){return w.apply(null,arguments)}},le.cacheSignal=function(){return null},le.cloneElement=function(w,W,vt){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var ht=S({},w.props),wt=w.key;if(W!=null)for(Ot in W.key!==void 0&&(wt=""+W.key),W)!D.call(W,Ot)||Ot==="key"||Ot==="__self"||Ot==="__source"||Ot==="ref"&&W.ref===void 0||(ht[Ot]=W[Ot]);var Ot=arguments.length-2;if(Ot===1)ht.children=vt;else if(1<Ot){for(var Ht=Array(Ot),Ct=0;Ct<Ot;Ct++)Ht[Ct]=arguments[Ct+2];ht.children=Ht}return A(w.type,wt,ht)},le.createContext=function(w){return w={$$typeof:h,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:f,_context:w},w},le.createElement=function(w,W,vt){var ht,wt={},Ot=null;if(W!=null)for(ht in W.key!==void 0&&(Ot=""+W.key),W)D.call(W,ht)&&ht!=="key"&&ht!=="__self"&&ht!=="__source"&&(wt[ht]=W[ht]);var Ht=arguments.length-2;if(Ht===1)wt.children=vt;else if(1<Ht){for(var Ct=Array(Ht),Dt=0;Dt<Ht;Dt++)Ct[Dt]=arguments[Dt+2];wt.children=Ct}if(w&&w.defaultProps)for(ht in Ht=w.defaultProps,Ht)wt[ht]===void 0&&(wt[ht]=Ht[ht]);return A(w,Ot,wt)},le.createRef=function(){return{current:null}},le.forwardRef=function(w){return{$$typeof:d,render:w}},le.isValidElement=it,le.lazy=function(w){return{$$typeof:v,_payload:{_status:-1,_result:w},_init:Mt}},le.memo=function(w,W){return{$$typeof:_,type:w,compare:W===void 0?null:W}},le.startTransition=Gt,le.unstable_useCacheRefresh=function(){return F.H.useCacheRefresh()},le.use=function(w){return F.H.use(w)},le.useActionState=function(w,W,vt){return F.H.useActionState(w,W,vt)},le.useCallback=function(w,W){return F.H.useCallback(w,W)},le.useContext=function(w){return F.H.useContext(w)},le.useDebugValue=function(){},le.useDeferredValue=function(w,W){return F.H.useDeferredValue(w,W)},le.useEffect=function(w,W){return F.H.useEffect(w,W)},le.useEffectEvent=function(w){return F.H.useEffectEvent(w)},le.useId=function(){return F.H.useId()},le.useImperativeHandle=function(w,W,vt){return F.H.useImperativeHandle(w,W,vt)},le.useInsertionEffect=function(w,W){return F.H.useInsertionEffect(w,W)},le.useLayoutEffect=function(w,W){return F.H.useLayoutEffect(w,W)},le.useMemo=function(w,W){return F.H.useMemo(w,W)},le.useOptimistic=function(w,W){return F.H.useOptimistic(w,W)},le.useReducer=function(w,W,vt){return F.H.useReducer(w,W,vt)},le.useRef=function(w){return F.H.useRef(w)},le.useState=function(w){return F.H.useState(w)},le.useSyncExternalStore=function(w,W,vt){return F.H.useSyncExternalStore(w,W,vt)},le.useTransition=function(){return F.H.useTransition()},le.version="19.3.1",le}var Iv;function cm(){return Iv||(Iv=1,Dd.exports=XE()),Dd.exports}var ze=cm(),Ud={exports:{}},gl={},Ld={exports:{}},Nd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bv;function kE(){return Bv||(Bv=1,(function(o){function e(k,ot){var tt=k.length;k.push(ot);t:for(;0<tt;){var Mt=tt-1>>>1,Et=k[Mt];if(0<l(Et,ot))k[Mt]=ot,k[tt]=Et,tt=Mt;else break t}}function i(k){return k.length===0?null:k[0]}function s(k){if(k.length===0)return null;var ot=k[0],tt=k.pop();if(tt!==ot){k[0]=tt;t:for(var Mt=0,Et=k.length,Gt=Et>>>1;Mt<Gt;){var se=2*(Mt+1)-1,Se=k[se],w=se+1,W=k[w];if(0>l(Se,tt))w<Et&&0>l(W,Se)?(k[Mt]=W,k[w]=tt,Mt=w):(k[Mt]=Se,k[se]=tt,Mt=se);else if(w<Et&&0>l(W,tt))k[Mt]=W,k[w]=tt,Mt=w;else break t}}return ot}function l(k,ot){var tt=k.sortIndex-ot.sortIndex;return tt!==0?tt:k.id-ot.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],_=[],v=1,m=null,x=3,M=!1,T=!1,R=!1,S=!1,y=typeof setTimeout=="function"?setTimeout:null,B=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function U(k){for(var ot=i(_);ot!==null;){if(ot.callback===null)s(_);else if(ot.startTime<=k)s(_),ot.sortIndex=ot.expirationTime,e(p,ot);else break;ot=i(_)}}function z(k){if(R=!1,U(k),!T)if(i(p)!==null)T=!0,O||(O=!0,it());else{var ot=i(_);ot!==null&&at(z,ot.startTime-k)}}var O=!1,L=-1,F=5,D=-1;function A(){return S?!0:!(o.unstable_now()-D<F)}function H(){if(S=!1,O){var k=o.unstable_now();D=k;var ot=!0;try{t:{T=!1,R&&(R=!1,B(L),L=-1),M=!0;var tt=x;try{e:{for(U(k),m=i(p);m!==null&&!(m.expirationTime>k&&A());){var Mt=m.callback;if(typeof Mt=="function"){m.callback=null,x=m.priorityLevel;var Et=Mt(m.expirationTime<=k);if(k=o.unstable_now(),typeof Et=="function"){m.callback=Et,U(k),ot=!0;break e}m===i(p)&&s(p),U(k)}else s(p);m=i(p)}if(m!==null)ot=!0;else{var Gt=i(_);Gt!==null&&at(z,Gt.startTime-k),ot=!1}}break t}finally{m=null,x=tt,M=!1}ot=void 0}}finally{ot?it():O=!1}}}var it;if(typeof P=="function")it=function(){P(H)};else if(typeof MessageChannel<"u"){var X=new MessageChannel,q=X.port2;X.port1.onmessage=H,it=function(){q.postMessage(null)}}else it=function(){y(H,0)};function at(k,ot){L=y(function(){k(o.unstable_now())},ot)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(k){k.callback=null},o.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):F=0<k?Math.floor(1e3/k):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(k){switch(x){case 1:case 2:case 3:var ot=3;break;default:ot=x}var tt=x;x=ot;try{return k()}finally{x=tt}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(k,ot){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var tt=x;x=k;try{return ot()}finally{x=tt}},o.unstable_scheduleCallback=function(k,ot,tt){var Mt=o.unstable_now();switch(typeof tt=="object"&&tt!==null?(tt=tt.delay,tt=typeof tt=="number"&&0<tt?Mt+tt:Mt):tt=Mt,k){case 1:var Et=-1;break;case 2:Et=250;break;case 5:Et=1073741823;break;case 4:Et=1e4;break;default:Et=5e3}return Et=tt+Et,k={id:v++,callback:ot,priorityLevel:k,startTime:tt,expirationTime:Et,sortIndex:-1},tt>Mt?(k.sortIndex=tt,e(_,k),i(p)===null&&k===i(_)&&(R?(B(L),L=-1):R=!0,at(z,tt-Mt))):(k.sortIndex=Et,e(p,k),T||M||(T=!0,O||(O=!0,it()))),k},o.unstable_shouldYield=A,o.unstable_wrapCallback=function(k){var ot=x;return function(){var tt=x;x=ot;try{return k.apply(this,arguments)}finally{x=tt}}}})(Nd)),Nd}var Fv;function YE(){return Fv||(Fv=1,Ld.exports=kE()),Ld.exports}var Od={exports:{}},Cn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hv;function qE(){if(Hv)return Cn;Hv=1;var o=cm();function e(v){var m="https://react.dev/errors/"+v;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)m+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+v+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,m,x){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:M==null?null:M===h?h:""+M,children:v,containerInfo:m,implementation:x}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function _(v,m){if(v==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Cn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Cn.browser=function(v){return{$$typeof:f,_reason:v}},Cn.createPortal=function(v,m){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return d(v,m,null,x)},Cn.flushSync=function(v){var m=p.T,x=s.p;try{if(p.T=null,s.p=2,v)return v()}finally{p.T=m,s.p=x,s.d.f()}},Cn.preconnect=function(v,m){typeof v=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(v,m))},Cn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},Cn.preinit=function(v,m){if(typeof v=="string"&&m&&typeof m.as=="string"){var x=m.as,M=_(x,m.crossOrigin),T=typeof m.integrity=="string"?m.integrity:void 0,R=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;x==="style"?s.d.S(v,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:M,integrity:T,fetchPriority:R}):x==="script"&&s.d.X(v,{crossOrigin:M,integrity:T,fetchPriority:R,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Cn.preinitModule=function(v,m){if(typeof v=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var x=_(m.as,m.crossOrigin);s.d.M(v,{crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(v)},Cn.preload=function(v,m){if(typeof v=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var x=m.as,M=_(x,m.crossOrigin);s.d.L(v,x,{crossOrigin:M,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Cn.preloadModule=function(v,m){if(typeof v=="string")if(m){var x=_(m.as,m.crossOrigin);s.d.m(v,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(v)},Cn.requestFormReset=function(v){s.d.r(v)},Cn.unstable_batchedUpdates=function(v,m){return v(m)},Cn.useFormState=function(v,m,x){return p.H.useFormState(v,m,x)},Cn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Cn.version="19.3.1",Cn}var Gv;function jE(){if(Gv)return Od.exports;Gv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Od.exports=qE(),Od.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vv;function WE(){if(Vv)return gl;Vv=1;var o=YE(),e=cm(),i=jE();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(f(t)!==t)throw Error(s(188))}function _(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var u=a.return;if(u===null)break;var c=u.alternate;if(c===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===c.child){for(c=u.child;c;){if(c===a)return p(u),t;if(c===r)return p(u),n;c=c.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=c;else{for(var g=!1,E=u.child;E;){if(E===a){g=!0,a=u,r=c;break}if(E===r){g=!0,r=u,a=c;break}E=E.sibling}if(!g){for(E=c.child;E;){if(E===a){g=!0,a=c,r=u;break}if(E===r){g=!0,r=c,a=u;break}E=E.sibling}if(!g)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,r,u,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,u,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,r,u,c))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=x(t);return a===null||R(n,t,a.child,{foundSelf:!1}),n}function R(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&R(t,n,a.child,r))return!0;a=a.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var y=null,B=null;function P(t,n,a){return t===a?!0:t===n?(y=t,!0):!1}function U(t,n,a){return t===a?(B=t,!1):t===n?(B!==null&&(y=t),!0):!1}function z(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function O(t,n,a){for(var r=0,u=t;u;u=a(u))r++;u=0;for(var c=n;c;c=a(c))u++;for(;0<r-u;)t=a(t),r--;for(;0<u-r;)n=a(n),u--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var L=Object.assign,F=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),A=Symbol.for("react.portal"),H=Symbol.for("react.fragment"),it=Symbol.for("react.strict_mode"),X=Symbol.for("react.profiler"),q=Symbol.for("react.consumer"),at=Symbol.for("react.context"),k=Symbol.for("react.forward_ref"),ot=Symbol.for("react.suspense"),tt=Symbol.for("react.suspense_list"),Mt=Symbol.for("react.memo"),Et=Symbol.for("react.lazy"),Gt=Symbol.for("react.activity"),se=Symbol.for("react.legacy_hidden"),Se=Symbol.for("react.memo_cache_sentinel"),w=Symbol.for("react.view_transition"),W=Symbol.for("react.recoverable"),vt=Symbol.iterator;function ht(t){return t===null||typeof t!="object"?null:(t=vt&&t[vt]||t["@@iterator"],typeof t=="function"?t:null)}var wt=Symbol.for("react.client.reference");function Ot(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===wt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case H:return"Fragment";case X:return"Profiler";case it:return"StrictMode";case ot:return"Suspense";case tt:return"SuspenseList";case Gt:return"Activity";case w:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case A:return"Portal";case at:return t.displayName||"Context";case q:return(t._context.displayName||"Context")+".Consumer";case k:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Mt:return n=t.displayName||null,n!==null?n:Ot(t.type)||"Memo";case Et:n=t._payload,t=t._init;try{return Ot(t(n))}catch{}}return null}var Ht=Array.isArray,Ct=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Dt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ce={pending:!1,data:null,method:null,action:null},Q=[],an=-1;function oe(t){return{current:t}}function ee(t){0>an||(t.current=Q[an],Q[an]=null,an--)}function Nt(t,n){an++,Q[an]=t.current,t.current=n}var _e=oe(null),Kt=oe(null),N=oe(null),b=oe(null);function st(t,n){switch(Nt(N,n),Nt(Kt,t),Nt(_e,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?X0(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=X0(n),t=k0(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ee(_e),Nt(_e,t)}function yt(){ee(_e),ee(Kt),ee(N)}function St(t){var n=t.memoizedState;n!==null&&(Fr._currentValue=n.memoizedState,Nt(b,t)),n=_e.current;var a=k0(n,t.type);n!==a&&(Nt(Kt,t),Nt(_e,a))}function _t(t){Kt.current===t&&(ee(_e),ee(Kt)),b.current===t&&(ee(b),Fr._currentValue=Ce)}var Yt,Pt;function zt(t){if(Yt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Yt=n&&n[1]||"",Pt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Yt+t+Pt}var ve=!1;function Tt(t,n){if(!t||ve)return"";ve=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var gt=function(){throw Error()};if(Object.defineProperty(gt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(gt,[])}catch(Lt){var j=Lt}Reflect.construct(t,[],gt)}else{try{gt.call()}catch(Lt){j=Lt}gt=!1;try{var nt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),gt=!0,new t}finally{gt&&(nt!==void 0?Object.defineProperty(t.prototype,"props",nt):delete t.prototype.props)}}}else{try{throw Error()}catch(Lt){j=Lt}(gt=t())&&typeof gt.catch=="function"&&gt.catch(function(){})}}catch(Lt){if(Lt&&j&&typeof Lt.stack=="string")return[Lt.stack,j.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),g=c[0],E=c[1];if(g&&E){var I=g.split(`
`),K=E.split(`
`);for(u=r=0;r<I.length&&!I[r].includes("DetermineComponentFrameRoot");)r++;for(;u<K.length&&!K[u].includes("DetermineComponentFrameRoot");)u++;if(r===I.length||u===K.length)for(r=I.length-1,u=K.length-1;1<=r&&0<=u&&I[r]!==K[u];)u--;for(;1<=r&&0<=u;r--,u--)if(I[r]!==K[u]){if(r!==1||u!==1)do if(r--,u--,0>u||I[r]!==K[u]){var rt=`
`+I[r].replace(" at new "," at ");return t.displayName&&rt.includes("<anonymous>")&&(rt=rt.replace("<anonymous>",t.displayName)),rt}while(1<=r&&0<=u);break}}}finally{ve=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?zt(a):""}function Vt(t,n){switch(t.tag){case 26:case 27:case 5:return zt(t.type);case 16:return zt("Lazy");case 13:return t.child!==n&&n!==null?zt("Suspense Fallback"):zt("Suspense");case 19:return zt("SuspenseList");case 0:case 15:return Tt(t.type,!1);case 11:return Tt(t.type.render,!1);case 1:return Tt(t.type,!0);case 31:return zt("Activity");case 30:return zt("ViewTransition");default:return""}}function ne(t){try{var n="",a=null;do n+=Vt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var pt=Object.prototype.hasOwnProperty,xt=o.unstable_scheduleCallback,Qt=o.unstable_cancelCallback,qt=o.unstable_shouldYield,me=o.unstable_requestPaint,G=o.unstable_now,At=o.unstable_getCurrentPriorityLevel,ct=o.unstable_ImmediatePriority,dt=o.unstable_UserBlockingPriority,Ut=o.unstable_NormalPriority,bt=o.unstable_LowPriority,Jt=o.unstable_IdlePriority,we=o.log,qe=o.unstable_setDisableYieldValue,ue=null,de=null;function Ue(t){if(typeof we=="function"&&qe(t),de&&typeof de.setStrictMode=="function")try{de.setStrictMode(ue,t)}catch{}}var rn=Math.clz32?Math.clz32:To,vs=Math.log,na=Math.LN2;function To(t){return t>>>=0,t===0?32:31-(vs(t)/na|0)|0}var ys=256,xs=262144,ia=4194304;function Gi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function aa(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var u=0,c=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var E=r&134217727;return E!==0?(r=E&~c,r!==0?u=Gi(r):(g&=E,g!==0?u=Gi(g):a||(a=E&~t,a!==0&&(u=Gi(a))))):(E=r&~c,E!==0?u=Gi(E):g!==0?u=Gi(g):a||(a=r&~t,a!==0&&(u=Gi(a)))),u===0?0:n!==0&&n!==u&&(n&c)===0&&(c=u&-u,a=n&-n,c>=a||c===32&&(a&4194048)!==0)?n:u}function Ua(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function bo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-rn(a),u=1<<r;n|=t[r],a&=~u}return n}function af(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Il(){var t=ia;return ia<<=1,(ia&62914560)===0&&(ia=4194304),t}function Ao(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function C(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function J(t,n,a,r,u,c){var g=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var E=t.entanglements,I=t.expirationTimes,K=t.hiddenUpdates;for(a=g&~a;0<a;){var rt=31-rn(a),gt=1<<rt;E[rt]=0,I[rt]=-1;var j=K[rt];if(j!==null)for(K[rt]=null,rt=0;rt<j.length;rt++){var nt=j[rt];nt!==null&&(nt.lane&=-536870913)}a&=~gt}r!==0&&lt(t,r,0),c!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=c&~(g&~n))}function lt(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-rn(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function ut(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-rn(a),u=1<<r;u&n|t[r]&n&&(t[r]|=n),a&=~u}}function $(t,n){var a=n&-n;return a=(a&42)!==0?1:Rt(a),(a&(t.suspendedLanes|n))!==0?0:a}function Rt(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Bt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Wt(){var t=Dt.p;return t!==0?t:(t=window.event,t===void 0?32:Rv(t.type))}function Zt(t,n){var a=Dt.p;try{return Dt.p=t,n()}finally{Dt.p=a}}var ie=Math.random().toString(36).slice(2),$t="__reactFiber$"+ie,Ft="__reactProps$"+ie,ye="__reactContainer$"+ie,Be="__reactEvents$"+ie,je="__reactListeners$"+ie,wn="__reactHandles$"+ie,Le="__reactResources$"+ie,jt="__reactMarker$"+ie,kn="__reactLoad$"+ie;function Re(t){delete t[$t],delete t[Ft],delete t[je],delete t[wn]}function dn(t){var n;if(n=t[$t])return n;for(var a=t.parentNode;a;){if(n=a[ye]||a[$t]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=ov(t);t!==null;){if(a=t[$t])return a;t=ov(t)}return n}t=a,a=t.parentNode}return null}function ti(t){if(t=t[$t]||t[ye]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function pn(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function gi(t){var n=t[Le];return n||(n=t[Le]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function ce(t){t[jt]=!0}function ei(t){t[kn]=void 0}var La=new Set,Pn={};function Dn(t,n){zn(t,n),zn(t+"Capture",n)}function zn(t,n){for(Pn[t]=n,t=0;t<n.length;t++)La.add(n[t])}var Bl=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Rm={},Cm={};function rS(t){return pt.call(Cm,t)?!0:pt.call(Rm,t)?!1:Bl.test(t)?Cm[t]=!0:(Rm[t]=!0,!1)}var Oe=!1;function wm(){var t=Oe;return Oe=!1,t}function Fl(t,n,a){if(rS(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Hl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function sa(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function ni(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Dm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function oS(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,c=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(g){a=""+g,c.call(this,g)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(g){a=""+g},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function sf(t){if(!t._valueTracker){var n=Dm(t)?"checked":"value";t._valueTracker=oS(t,n,""+t[n])}}function Um(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=Dm(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var lS=/[\n"\\]/g;function _i(t){return t.replace(lS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function rf(t,n,a,r,u,c,g,E){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),n!=null?g==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ni(n)):t.value!==""+ni(n)&&(t.value=""+ni(n)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),n!=null?g==="number"&&t.value==n?of(t,ni(t.value)):of(t,ni(n)):a!=null?of(t,ni(a)):r!=null&&t.removeAttribute("value"),u==null&&c!=null&&(t.defaultChecked=!!c),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+ni(E):t.removeAttribute("name")}function Lm(t,n,a,r,u,c,g,E){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||a!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){sf(t);return}a=a!=null?""+ni(a):"",n=n!=null?""+ni(n):a,E||n===t.value||(t.value=n),t.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=E?t.checked:!!r,t.defaultChecked=!!r,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),sf(t)}function of(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function ir(t,n,a,r){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&r&&(t[a].defaultSelected=!0)}else{for(a=""+ni(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,r&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function Nm(t,n,a){if(n!=null&&(n=""+ni(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ni(a):""}function Om(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Ht(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ni(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),sf(t)}function ar(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var uS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Pm(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||uS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function zm(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Oe=!0);for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&(Pm(t,u,r),Oe=!0)}else for(var c in n)n.hasOwnProperty(c)&&Pm(t,c,n[c])}function lf(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var cS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),fS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Gl(t){return fS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Vi(){}var uf=null;function cf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var sr=null,rr=null;function Im(t){var n=ti(t);if(n&&(t=n.stateNode)){var a=t[Ft]||null;t:switch(t=n.stateNode,n.type){case"input":if(rf(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+_i(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var u=r[Ft]||null;if(!u)throw Error(s(90));rf(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&Um(r)}break t;case"textarea":Nm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&ir(t,!!a.multiple,n,!1)}}}var ff=!1;function Bm(t,n,a){if(ff)return t(n,a);ff=!0;try{var r=t(n);return r}finally{if(ff=!1,(sr!==null||rr!==null)&&(Gu(),sr&&(n=sr,t=rr,rr=sr=null,Im(n),t)))for(n=0;n<t.length;n++)Im(t[n])}}function Ro(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Ft]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ra=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),hf=!1;if(ra)try{var Co={};Object.defineProperty(Co,"passive",{get:function(){hf=!0}}),window.addEventListener("test",Co,Co),window.removeEventListener("test",Co,Co)}catch{hf=!1}var Na=null,df=null,Vl=null;function Fm(){if(Vl)return Vl;var t,n=df,a=n.length,r,u="value"in Na?Na.value:Na.textContent,c=u.length;for(t=0;t<a&&n[t]===u[t];t++);var g=a-t;for(r=1;r<=g&&n[a-r]===u[c-r];r++);return Vl=u.slice(t,1<r?1-r:void 0)}function Xl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function kl(){return!0}function Hm(){return!1}function In(t){function n(a,r,u,c,g){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=c,this.target=g,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(a=t[E],this[E]=a?a(c):c[E]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?kl:Hm,this.isPropagationStopped=Hm,this}return L(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=kl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=kl)},persist:function(){},isPersistent:kl}),n}var Oa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Yl=In(Oa),wo=L({},Oa,{view:0,detail:0}),hS=In(wo),pf,mf,Do,ql=L({},wo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:_f,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Do&&(Do&&t.type==="mousemove"?(pf=t.screenX-Do.screenX,mf=t.screenY-Do.screenY):mf=pf=0,Do=t),pf)},movementY:function(t){return"movementY"in t?t.movementY:mf}}),Gm=In(ql),dS=L({},ql,{dataTransfer:0}),pS=In(dS),mS=L({},wo,{relatedTarget:0}),gf=In(mS),gS=L({},Oa,{animationName:0,elapsedTime:0,pseudoElement:0}),_S=In(gS),vS=L({},Oa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),yS=In(vS),xS=L({},Oa,{data:0}),Vm=In(xS),SS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},MS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ES={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function TS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=ES[t])?!!n[t]:!1}function _f(){return TS}var bS=L({},wo,{key:function(t){if(t.key){var n=SS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Xl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?MS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:_f,charCode:function(t){return t.type==="keypress"?Xl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Xl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),AS=In(bS),RS=L({},ql,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Xm=In(RS),CS=L({},Oa,{submitter:0}),wS=In(CS),DS=L({},wo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:_f}),US=In(DS),LS=L({},Oa,{propertyName:0,elapsedTime:0,pseudoElement:0}),NS=In(LS),OS=L({},ql,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),PS=In(OS),zS=L({},Oa,{newState:0,oldState:0,source:0}),IS=In(zS),BS=[9,13,27,32],vf=ra&&"CompositionEvent"in window,Uo=null;ra&&"documentMode"in document&&(Uo=document.documentMode);var FS=ra&&"TextEvent"in window&&!Uo,km=ra&&(!vf||Uo&&8<Uo&&11>=Uo),Ym=" ",qm=!1;function jm(t,n){switch(t){case"keyup":return BS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Wm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var or=!1;function HS(t,n){switch(t){case"compositionend":return Wm(n);case"keypress":return n.which!==32?null:(qm=!0,Ym);case"textInput":return t=n.data,t===Ym&&qm?null:t;default:return null}}function GS(t,n){if(or)return t==="compositionend"||!vf&&jm(t,n)?(t=Fm(),Vl=df=Na=null,or=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return km&&n.locale!=="ko"?null:n.data;default:return null}}var VS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Zm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!VS[t.type]:n==="textarea"}function Km(t,n,a,r){sr?rr?rr.push(r):rr=[r]:sr=r,n=ju(n,"onChange"),0<n.length&&(a=new Yl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Lo=null,No=null;function XS(t){I0(t,0)}function jl(t){var n=pn(t);if(Um(n))return t}function Qm(t,n){if(t==="change")return n}var Jm=!1;if(ra){var yf;if(ra){var xf="oninput"in document;if(!xf){var $m=document.createElement("div");$m.setAttribute("oninput","return;"),xf=typeof $m.oninput=="function"}yf=xf}else yf=!1;Jm=yf&&(!document.documentMode||9<document.documentMode)}function tg(){Lo&&(Lo.detachEvent("onpropertychange",eg),No=Lo=null)}function eg(t){if(t.propertyName==="value"&&jl(No)){var n=[];Km(n,No,t,cf(t)),Bm(XS,n)}}function kS(t,n,a){t==="focusin"?(tg(),Lo=n,No=a,Lo.attachEvent("onpropertychange",eg)):t==="focusout"&&tg()}function YS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return jl(No)}function qS(t,n){if(t==="click")return jl(n)}function jS(t,n){if(t==="input"||t==="change")return jl(n)}function WS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ii=typeof Object.is=="function"?Object.is:WS;function Oo(t,n){if(ii(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!pt.call(n,u)||!ii(t[u],n[u]))return!1}return!0}function Sf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function ng(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function ig(t,n){var a=ng(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=ng(a)}}function ag(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?ag(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function sg(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Sf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Sf(t.document)}return n}function Mf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var ZS=ra&&"documentMode"in document&&11>=document.documentMode,lr=null,Ef=null,Po=null,Tf=!1;function rg(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Tf||lr==null||lr!==Sf(r)||(r=lr,"selectionStart"in r&&Mf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Po&&Oo(Po,r)||(Po=r,r=ju(Ef,"onSelect"),0<r.length&&(n=new Yl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=lr)))}function Ss(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var ur={animationend:Ss("Animation","AnimationEnd"),animationiteration:Ss("Animation","AnimationIteration"),animationstart:Ss("Animation","AnimationStart"),transitionrun:Ss("Transition","TransitionRun"),transitionstart:Ss("Transition","TransitionStart"),transitioncancel:Ss("Transition","TransitionCancel"),transitionend:Ss("Transition","TransitionEnd")},bf={},og={};ra&&(og=document.createElement("div").style,"AnimationEvent"in window||(delete ur.animationend.animation,delete ur.animationiteration.animation,delete ur.animationstart.animation),"TransitionEvent"in window||delete ur.transitionend.transition);function Ms(t){if(bf[t])return bf[t];if(!ur[t])return t;var n=ur[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in og)return bf[t]=n[a];return t}var lg=Ms("animationend"),ug=Ms("animationiteration"),cg=Ms("animationstart"),KS=Ms("transitionrun"),QS=Ms("transitionstart"),JS=Ms("transitioncancel"),fg=Ms("transitionend"),hg=new Map,Af="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Af.push("scrollEnd");function Ci(t,n){hg.set(t,n),Dn(n,[t])}var $S=0;function oa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Li.identifierPrefix;var a=$S++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function dg(t){if(t==null||typeof t=="string")return t;var n=null,a=wr;if(a!==null)for(var r=0;r<a.length;r++){var u=t[a[r]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function la(t,n){return t=dg(t),n=dg(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Wl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},vi=[],cr=0,Rf=0;function Zl(){for(var t=cr,n=Rf=cr=0;n<t;){var a=vi[n];vi[n++]=null;var r=vi[n];vi[n++]=null;var u=vi[n];vi[n++]=null;var c=vi[n];if(vi[n++]=null,r!==null&&u!==null){var g=r.pending;g===null?u.next=u:(u.next=g.next,g.next=u),r.pending=u}c!==0&&pg(a,u,c)}}function Kl(t,n,a,r){vi[cr++]=t,vi[cr++]=n,vi[cr++]=a,vi[cr++]=r,Rf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function Cf(t,n,a,r){return Kl(t,n,a,r),Ql(t)}function Es(t,n){return Kl(t,null,null,n),Ql(t)}function pg(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var u=!1,c=t.return;c!==null;)c.childLanes|=a,r=c.alternate,r!==null&&(r.childLanes|=a),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(u=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,u&&n!==null&&(u=31-rn(a),t=c.hiddenUpdates,r=t[u],r===null?t[u]=[n]:r.push(n),n.lane=a|536870912),c):null}function Ql(t){if(50<il)throw il=0,Hu=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var fr={};function tM(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Yn(t,n,a,r){return new tM(t,n,a,r)}function wf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ua(t,n){var a=t.alternate;return a===null?(a=Yn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function mg(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Jl(t,n,a,r,u,c){var g=0;if(r=t,typeof r=="function")wf(r)&&(g=1);else if(typeof r=="string")g=CE(t,a,_e.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Gt:return t=Yn(31,a,n,u),t.elementType=Gt,t.lanes=c,t;case H:return Ts(a.children,u,c,n);case it:g=8,u|=24;break;case X:return t=Yn(12,a,n,u|2),t.elementType=X,t.lanes=c,t;case ot:return t=Yn(13,a,n,u),t.elementType=ot,t.lanes=c,t;case tt:return t=Yn(19,a,n,u),t.elementType=tt,t.lanes=c,t;case se:case w:return t=u|32,t=Yn(30,a,n,t),t.elementType=w,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case at:g=10;break t;case q:g=9;break t;case k:g=11;break t;case Mt:g=14;break t;case Et:g=16,r=null;break t}g=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Yn(g,a,n,u),n.elementType=t,n.type=r,n.lanes=c,n}function Ts(t,n,a,r){return t=Yn(7,t,r,n),t.lanes=a,t}function Df(t,n,a){return t=Yn(6,t,null,n),t.lanes=a,t}function gg(t){var n=Yn(18,null,null,0);return n.stateNode=t,n}function Uf(t,n,a){return n=Yn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var _g=new WeakMap;function yi(t,n){if(typeof t=="object"&&t!==null){var a=_g.get(t);return a!==void 0?a:(n={value:t,source:n,stack:ne(n)},_g.set(t,n),n)}return{value:t,source:n,stack:ne(n)}}var hr=[],dr=0,$l=null,zo=0,xi=[],Si=0,Pa=null,Xi=1,ki="";function ca(t,n){hr[dr++]=zo,hr[dr++]=$l,$l=t,zo=n}function vg(t,n,a){xi[Si++]=Xi,xi[Si++]=ki,xi[Si++]=Pa,Pa=t;var r=Xi;t=ki;var u=32-rn(r)-1;r&=~(1<<u),a+=1;var c=32-rn(n)+u;if(30<c){var g=u-u%5;c=(r&(1<<g)-1).toString(32),r>>=g,u-=g,Xi=1<<32-rn(n)+u|a<<u|r,ki=c+t}else Xi=1<<c|a<<u|r,ki=t}function tu(t){t.return!==null&&(ca(t,1),vg(t,1,0))}function Lf(t){for(;t===$l;)$l=hr[--dr],hr[dr]=null,zo=hr[--dr],hr[dr]=null;for(;t===Pa;)Pa=xi[--Si],xi[Si]=null,ki=xi[--Si],xi[Si]=null,Xi=xi[--Si],xi[Si]=null}function yg(t,n){xi[Si++]=Xi,xi[Si++]=ki,xi[Si++]=Pa,Xi=n.id,ki=n.overflow,Pa=t}var yn=null,Ze=null,xe=!1,za=null,Mi=!1,Nf=Error(s(519));function Ia(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Io(yi(n,t)),Nf}function xg(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[$t]=t,n[Ft]=r,a){case"dialog":Te("cancel",n),Te("close",n);break;case"iframe":case"object":case"embed":Te("load",n);break;case"video":case"audio":for(a=0;a<sl.length;a++)Te(sl[a],n);break;case"source":Te("error",n);break;case"img":case"image":case"link":Te("error",n),Te("load",n);break;case"details":Te("toggle",n);break;case"input":Te("invalid",n),Lm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Te("invalid",n);break;case"textarea":Te("invalid",n),Om(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||G0(n.textContent,a)?(r.popover!=null&&(Te("beforetoggle",n),Te("toggle",n)),r.onScroll!=null&&Te("scroll",n),r.onScrollEnd!=null&&Te("scrollend",n),r.onClick!=null&&(n.onclick=Vi),n=!0):n=!1,n||Ia(t,!0)}function eu(t){for(yn=t.return;yn;)switch(yn.tag){case 5:case 31:case 13:Mi=!1;return;case 27:case 3:Mi=!0;return;default:yn=yn.return}}function pr(t){if(t!==yn)return!1;if(!xe)return eu(t),xe=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||ud(t.type,t.memoizedProps)),a=!a),a&&Ze&&Ia(t),eu(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ze=rv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ze=rv(t)}else n===27?(n=Ze,$a(t.type)?(t=vd,vd=null,Ze=t):Ze=n):Ze=yn?Ti(t.stateNode.nextSibling):null;return!0}function bs(){Ze=yn=null,xe=!1}function Of(){var t=za;return t!==null&&(Wn===null?Wn=t:Wn.push.apply(Wn,t),za=null),t}function Io(t){za===null?za=[t]:za.push(t)}var Pf=oe(null),As=null,fa=null;function Ba(t,n,a){Nt(Pf,n._currentValue),n._currentValue=a}function ha(t){t._currentValue=Pf.current,ee(Pf)}function nu(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function zf(t,n,a,r){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var c=u.dependencies;if(c!==null){var g=u.child;c=c.firstContext;t:for(;c!==null;){var E=c;c=u;for(var I=0;I<n.length;I++)if(E.context===n[I]){c.lanes|=a,E=c.alternate,E!==null&&(E.lanes|=a),nu(c.return,a,t),r||(g=null);break t}c=E.next}}else if(u.tag===18){if(g=u.return,g===null)throw Error(s(341));g.lanes|=a,c=g.alternate,c!==null&&(c.lanes|=a),nu(g,a,t),g=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,g=u.alternate,g!==null&&(g.lanes|=a),nu(u.return,a,t),g=u.child,g=g!==null?g.sibling:null):g=u.child;if(g!==null)g.return=u;else for(g=u;g!==null;){if(g===t){g=null;break}if(u=g.sibling,u!==null){u.return=g.return,g=u;break}g=g.return}u=g}}function Rs(t,n,a,r){t=null;for(var u=n,c=!1;u!==null;){if(!c){if((u.flags&524288)!==0)c=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var g=u.alternate;if(g===null)throw Error(s(387));if(g=g.memoizedProps,g!==null){var E=u.type;ii(u.pendingProps.value,g.value)||(t!==null?t.push(E):t=[E])}}else if(u===b.current){if(g=u.alternate,g===null)throw Error(s(387));g.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Fr):t=[Fr])}u=u.return}return t!==null&&zf(n,t,a,r),n.flags|=262144,t!==null}function iu(t){for(t=t.firstContext;t!==null;){if(!ii(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Cs(t){As=t,fa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function En(t){return Sg(As,t)}function au(t,n){return As===null&&Cs(t),Sg(t,n)}function Sg(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},fa===null){if(t===null)throw Error(s(308));fa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else fa=fa.next=n;return a}var eM=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},nM=o.unstable_scheduleCallback,iM=o.unstable_NormalPriority,on={$$typeof:at,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function If(){return{controller:new eM,data:new Map,refCount:0}}function Bo(t){t.refCount--,t.refCount===0&&nM(iM,function(){t.controller.abort()})}function Mg(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Fo=null;function aM(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Ho=null,Bf=0,ws=0,mr=null;function sM(t,n){if(Ho===null){var a=Ho=[];Bf=0,ws=td(),mr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Bf++,n.then(Eg,Eg),n}function Eg(){if(--Bf===0&&(Fo=null,Ho!==null)){mr!==null&&(mr.status="fulfilled");var t=Ho;Ho=null,ws=0,mr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function rM(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var Tg=Ct.S;Ct.S=function(t,n){if(g0=G(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&sM(t,n),Fo!==null)for(var a=Nr;a!==null;)Mg(a,Fo),a=a.next;if(a=t.types,a!==null){for(var r=Nr;r!==null;)Mg(r,a),r=r.next;if(ws!==0){r=Fo,r===null&&(r=Fo=[]);for(var u=0;u<a.length;u++){var c=a[u];r.indexOf(c)===-1&&r.push(c)}}}Tg!==null&&Tg(t,n)};var Ds=oe(null);function Ff(){var t=Ds.current;return t!==null?t:We.pooledCache}function su(t,n){n===null?Nt(Ds,Ds.current):Nt(Ds,n.pool)}function bg(){var t=Ff();return t===null?null:{parent:on._currentValue,pool:t}}var gr=Error(s(460)),Hf=Error(s(474)),ru=Error(s(542)),ou={then:function(){}};function Ag(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Rg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Vi,Vi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,wg(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Vi,Vi);else{if(t=We,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,wg(t),t}throw Ls=n,gr}}function Us(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ls=a,gr):a}}var Ls=null;function Cg(){if(Ls===null)throw Error(s(459));var t=Ls;return Ls=null,t}function wg(t){if(t===gr||t===ru)throw Error(s(483))}var _r=null,Go=0;function lu(t){var n=Go;return Go+=1,_r===null&&(_r=[]),Rg(_r,t,n)}function Fa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function uu(t,n){throw n.$$typeof===F?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Dg(t){function n(Z,V){if(t){var et=Z.deletions;et===null?(Z.deletions=[V],Z.flags|=16):et.push(V)}}function a(Z,V){if(!t)return null;for(;V!==null;)n(Z,V),V=V.sibling;return null}function r(Z){for(var V=new Map;Z!==null;)Z.key===null?V.set(Z.index,Z):V.set(Z.key,Z),Z=Z.sibling;return V}function u(Z,V){return Z=ua(Z,V),Z.index=0,Z.sibling=null,Z}function c(Z,V,et){return Z.index=et,t?(et=Z.alternate,et!==null?(et=et.index,et<V?(Z.flags|=2,V):et):(Z.flags|=134217730,V)):(Z.flags|=1048576,V)}function g(Z){return t&&Z.alternate===null&&(Z.flags|=134217730),Z}function E(Z,V,et,mt){return V===null||V.tag!==6?(V=Df(et,Z.mode,mt),V.return=Z,V):(V=u(V,et),V.return=Z,V)}function I(Z,V,et,mt){var Xt=et.type;return Xt===H?(Z=rt(Z,V,et.props.children,mt,et.key),Fa(Z,et),Z):V!==null&&(V.elementType===Xt||typeof Xt=="object"&&Xt!==null&&Xt.$$typeof===Et&&Us(Xt)===V.type)?(V=u(V,et.props),Fa(V,et),V.return=Z,V):(V=Jl(et.type,et.key,et.props,null,Z.mode,mt),Fa(V,et),V.return=Z,V)}function K(Z,V,et,mt){return V===null||V.tag!==4||V.stateNode.containerInfo!==et.containerInfo||V.stateNode.implementation!==et.implementation?(V=Uf(et,Z.mode,mt),V.return=Z,V):(V=u(V,et.children||[]),V.return=Z,V)}function rt(Z,V,et,mt,Xt){return V===null||V.tag!==7?(V=Ts(et,Z.mode,mt,Xt),V.return=Z,V):(V=u(V,et),V.return=Z,V)}function gt(Z,V,et){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=Df(""+V,Z.mode,et),V.return=Z,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case D:return et=Jl(V.type,V.key,V.props,null,Z.mode,et),Fa(et,V),et.return=Z,et;case A:return V=Uf(V,Z.mode,et),V.return=Z,V;case Et:return V=Us(V),gt(Z,V,et)}if(Ht(V)||ht(V))return V=Ts(V,Z.mode,et,null),V.return=Z,V;if(typeof V.then=="function")return gt(Z,lu(V),et);if(V.$$typeof===at)return gt(Z,au(Z,V),et);uu(Z,V)}return null}function j(Z,V,et,mt){var Xt=V!==null?V.key:null;if(typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint")return Xt!==null?null:E(Z,V,""+et,mt);if(typeof et=="object"&&et!==null){switch(et.$$typeof){case D:return et.key===Xt?I(Z,V,et,mt):null;case A:return et.key===Xt?K(Z,V,et,mt):null;case Et:return et=Us(et),j(Z,V,et,mt)}if(Ht(et)||ht(et))return Xt!==null?null:rt(Z,V,et,mt,null);if(typeof et.then=="function")return j(Z,V,lu(et),mt);if(et.$$typeof===at)return j(Z,V,au(Z,et),mt);uu(Z,et)}return null}function nt(Z,V,et,mt,Xt){if(typeof mt=="string"&&mt!==""||typeof mt=="number"||typeof mt=="bigint")return Z=Z.get(et)||null,E(V,Z,""+mt,Xt);if(typeof mt=="object"&&mt!==null){switch(mt.$$typeof){case D:return Z=Z.get(mt.key===null?et:mt.key)||null,I(V,Z,mt,Xt);case A:return Z=Z.get(mt.key===null?et:mt.key)||null,K(V,Z,mt,Xt);case Et:return mt=Us(mt),nt(Z,V,et,mt,Xt)}if(Ht(mt)||ht(mt))return Z=Z.get(et)||null,rt(V,Z,mt,Xt,null);if(typeof mt.then=="function")return nt(Z,V,et,lu(mt),Xt);if(mt.$$typeof===at)return nt(Z,V,et,au(V,mt),Xt);uu(V,mt)}return null}function Lt(Z,V,et,mt){for(var Xt=null,Ae=null,te=V,re=V=0,cn=null;te!==null&&re<et.length;re++){te.index>re?(cn=te,te=null):cn=te.sibling;var De=j(Z,te,et[re],mt);if(De===null){te===null&&(te=cn);break}t&&te&&De.alternate===null&&n(Z,te),V=c(De,V,re),Ae===null?Xt=De:Ae.sibling=De,Ae=De,te=cn}if(re===et.length)return a(Z,te),xe&&ca(Z,re),Xt;if(te===null){for(;re<et.length;re++)te=gt(Z,et[re],mt),te!==null&&(V=c(te,V,re),Ae===null?Xt=te:Ae.sibling=te,Ae=te);return xe&&ca(Z,re),Xt}for(te=r(te);re<et.length;re++)cn=nt(te,Z,re,et[re],mt),cn!==null&&(t&&(De=cn.alternate,De!==null&&te.delete(De.key===null?re:De.key)),V=c(cn,V,re),Ae===null?Xt=cn:Ae.sibling=cn,Ae=cn);return t&&te.forEach(function(as){return n(Z,as)}),xe&&ca(Z,re),Xt}function kt(Z,V,et,mt){if(et==null)throw Error(s(151));for(var Xt=null,Ae=null,te=V,re=V=0,cn=null,De=et.next();te!==null&&!De.done;re++,De=et.next()){te.index>re?(cn=te,te=null):cn=te.sibling;var as=j(Z,te,De.value,mt);if(as===null){te===null&&(te=cn);break}t&&te&&as.alternate===null&&n(Z,te),V=c(as,V,re),Ae===null?Xt=as:Ae.sibling=as,Ae=as,te=cn}if(De.done)return a(Z,te),xe&&ca(Z,re),Xt;if(te===null){for(;!De.done;re++,De=et.next())De=gt(Z,De.value,mt),De!==null&&(V=c(De,V,re),Ae===null?Xt=De:Ae.sibling=De,Ae=De);return xe&&ca(Z,re),Xt}for(te=r(te);!De.done;re++,De=et.next())De=nt(te,Z,re,De.value,mt),De!==null&&(t&&(cn=De.alternate,cn!==null&&te.delete(cn.key===null?re:cn.key)),V=c(De,V,re),Ae===null?Xt=De:Ae.sibling=De,Ae=De);return t&&te.forEach(function(HE){return n(Z,HE)}),xe&&ca(Z,re),Xt}function he(Z,V,et,mt){if(typeof et=="object"&&et!==null&&et.type===H&&et.key===null&&et.props.ref===void 0&&(et=et.props.children),typeof et=="object"&&et!==null){switch(et.$$typeof){case D:t:{for(var Xt=et.key;V!==null;){if(V.key===Xt){if(Xt=et.type,Xt===H){if(V.tag===7){a(Z,V.sibling),mt=u(V,et.props.children),Fa(mt,et),mt.return=Z,Z=mt;break t}}else if(V.elementType===Xt||typeof Xt=="object"&&Xt!==null&&Xt.$$typeof===Et&&Us(Xt)===V.type){a(Z,V.sibling),mt=u(V,et.props),Fa(mt,et),mt.return=Z,Z=mt;break t}a(Z,V);break}else n(Z,V);V=V.sibling}et.type===H?(mt=Ts(et.props.children,Z.mode,mt,et.key),Fa(mt,et),mt.return=Z,Z=mt):(mt=Jl(et.type,et.key,et.props,null,Z.mode,mt),Fa(mt,et),mt.return=Z,Z=mt)}return g(Z);case A:t:{for(Xt=et.key;V!==null;){if(V.key===Xt)if(V.tag===4&&V.stateNode.containerInfo===et.containerInfo&&V.stateNode.implementation===et.implementation){a(Z,V.sibling),mt=u(V,et.children||[]),mt.return=Z,Z=mt;break t}else{a(Z,V);break}else n(Z,V);V=V.sibling}mt=Uf(et,Z.mode,mt),mt.return=Z,Z=mt}return g(Z);case Et:return et=Us(et),he(Z,V,et,mt)}if(Ht(et))return Lt(Z,V,et,mt);if(ht(et)){if(Xt=ht(et),typeof Xt!="function")throw Error(s(150));return et=Xt.call(et),kt(Z,V,et,mt)}if(typeof et.then=="function")return he(Z,V,lu(et),mt);if(et.$$typeof===at)return he(Z,V,au(Z,et),mt);uu(Z,et)}return typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint"?(et=""+et,V!==null&&V.tag===6?(a(Z,V.sibling),mt=u(V,et),mt.return=Z,Z=mt):(a(Z,V),mt=Df(et,Z.mode,mt),mt.return=Z,Z=mt),g(Z)):a(Z,V)}return function(Z,V,et,mt){try{Go=0;var Xt=he(Z,V,et,mt);return _r=null,Xt}catch(te){if(te===gr||te===ru)throw te;var Ae=Yn(29,te,null,Z.mode);return Ae.lanes=mt,Ae.return=Z,Ae}finally{}}}var Ns=Dg(!0),Ug=Dg(!1),Ha=!1;function Gf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Vf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ga(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Va(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Pe&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=Ql(t),pg(t,null,a),n}return Kl(t,r,n,a),Ql(t)}function Vo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,ut(t,a)}}function Xf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,c=null;if(a=a.firstBaseUpdate,a!==null){do{var g={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};c===null?u=c=g:c=c.next=g,a=a.next}while(a!==null);c===null?u=c=n:c=c.next=n}else u=c=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var kf=!1;function Xo(){if(kf){var t=mr;if(t!==null)throw t}}function ko(t,n,a,r){kf=!1;var u=t.updateQueue;Ha=!1;var c=u.firstBaseUpdate,g=u.lastBaseUpdate,E=u.shared.pending;if(E!==null){u.shared.pending=null;var I=E,K=I.next;I.next=null,g===null?c=K:g.next=K,g=I;var rt=t.alternate;rt!==null&&(rt=rt.updateQueue,E=rt.lastBaseUpdate,E!==g&&(E===null?rt.firstBaseUpdate=K:E.next=K,rt.lastBaseUpdate=I))}if(c!==null){var gt=u.baseState;g=0,rt=K=I=null,E=c;do{var j=E.lane&-536870913,nt=j!==E.lane;if(nt?(be&j)===j:(r&j)===j){j!==0&&j===ws&&(kf=!0),rt!==null&&(rt=rt.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Lt=t,kt=E;j=n;var he=a;switch(kt.tag){case 1:if(Lt=kt.payload,typeof Lt=="function"){gt=Lt.call(he,gt,j);break t}gt=Lt;break t;case 3:Lt.flags=Lt.flags&-65537|128;case 0:if(Lt=kt.payload,j=typeof Lt=="function"?Lt.call(he,gt,j):Lt,j==null)break t;gt=L({},gt,j);break t;case 2:Ha=!0}}j=E.callback,j!==null&&(t.flags|=64,nt&&(t.flags|=8192),nt=u.callbacks,nt===null?u.callbacks=[j]:nt.push(j))}else nt={lane:j,tag:E.tag,payload:E.payload,callback:E.callback,next:null},rt===null?(K=rt=nt,I=gt):rt=rt.next=nt,g|=j;if(E=E.next,E===null){if(E=u.shared.pending,E===null)break;nt=E,E=nt.next,nt.next=null,u.lastBaseUpdate=nt,u.shared.pending=null}}while(!0);rt===null&&(I=gt),u.baseState=I,u.firstBaseUpdate=K,u.lastBaseUpdate=rt,c===null&&(u.shared.lanes=0),Za|=g,t.lanes=g,t.memoizedState=gt}}function Lg(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function Ng(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Lg(a[t],n)}var Xa=oe(null),cu=oe(0);function Og(t,n){t=_a,Nt(cu,t),Nt(Xa,n),_a=t|n.baseLanes}function Yf(){Nt(cu,_a),Nt(Xa,Xa.current)}function qf(){_a=cu.current,ee(Xa),ee(cu)}var Tn=oe(null),Un=null;function ka(t){var n=t.alternate;Nt(bn,bn.current&1),Nt(Tn,t),Un===null&&(n===null||Xa.current!==null||n.memoizedState!==null)&&(Un=t)}function jf(t){Nt(bn,bn.current),Nt(Tn,t),Un===null&&(Un=t)}function Pg(t){t.tag===22?(Nt(bn,bn.current),Nt(Tn,t),Un===null&&(Un=t)):Ya()}function Ya(){Nt(bn,bn.current),Nt(Tn,Tn.current)}function ai(t){ee(Tn),Un===t&&(Un=null),ee(bn)}var bn=oe(0);function Yo(t,n){Nt(Tn,Tn.current),Nt(bn,n)}function Wf(t){ee(bn),ee(Tn),Un===t&&(Un=null)}function fu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||gd(a)||_d(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var da=0,fe=null,Xe=null,ln=null,hu=!1,vr=!1,Os=!1,du=0,qo=0,yr=null,oM=0;function tn(){throw Error(s(321))}function Zf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ii(t[a],n[a]))return!1;return!0}function Kf(t,n,a,r,u,c){return da=c,fe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Ct.H=t===null||t.memoizedState===null?v_:y_,Os=!1,c=a(r,u),Os=!1,vr&&(c=Ig(n,a,r,u)),zg(t),c}function zg(t){Ct.H=xu;var n=Xe!==null&&Xe.next!==null;if(da=0,ln=Xe=fe=null,hu=!1,qo=0,yr=null,n)throw Error(s(300));t===null||un||(t=t.dependencies,t!==null&&iu(t)&&(un=!0))}function Ig(t,n,a,r){fe=t;var u=0;do{if(vr&&(yr=null),qo=0,vr=!1,25<=u)throw Error(s(301));if(u+=1,ln=Xe=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Ct.H=mM,c=n(a,r)}while(vr);return c}function lM(){var t=Ct.H,n=t.useState()[0];return n=typeof n.then=="function"?jo(n):n,t=t.useState()[0],(Xe!==null?Xe.memoizedState:null)!==t&&(fe.flags|=1024),n}function Qf(){var t=du!==0;return du=0,t}function Jf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function $f(t){if(hu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}hu=!1}da=0,ln=Xe=fe=null,vr=!1,qo=du=0,yr=null}function Bn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ln===null?fe.memoizedState=ln=t:ln=ln.next=t,ln}function sn(){if(Xe===null){var t=fe.alternate;t=t!==null?t.memoizedState:null}else t=Xe.next;var n=ln===null?fe.memoizedState:ln.next;if(n!==null)ln=n,Xe=t;else{if(t===null)throw fe.alternate===null?Error(s(467)):Error(s(310));Xe=t,t={memoizedState:Xe.memoizedState,baseState:Xe.baseState,baseQueue:Xe.baseQueue,queue:Xe.queue,next:null},ln===null?fe.memoizedState=ln=t:ln=ln.next=t}return ln}function pu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function jo(t){var n=qo;return qo+=1,yr===null&&(yr=[]),t=Rg(yr,t,n),n=fe,(ln===null?n.memoizedState:ln.next)===null&&(n=n.alternate,Ct.H=n===null||n.memoizedState===null?v_:y_),t}function mu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return jo(t);if(t.$$typeof===W)return;if(t.$$typeof===at)return En(t)}throw Error(s(438,String(t)))}function th(t){var n=null,a=fe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=fe.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=pu(),fe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=Se;return n.index++,a}function pa(t,n){return typeof n=="function"?n(t):n}function gu(t){var n=sn();return eh(n,Xe,t)}function eh(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=t.baseQueue,c=r.pending;if(c!==null){if(u!==null){var g=u.next;u.next=c.next,c.next=g}n.baseQueue=u=c,r.pending=null}if(c=t.baseState,u===null)t.memoizedState=c;else{n=u.next;var E=g=null,I=null,K=n,rt=!1;do{var gt=K.lane&-536870913;if(gt!==K.lane?(be&gt)===gt:(da&gt)===gt){var j=K.revertLane;if(j===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null}),gt===ws&&(rt=!0);else if((da&j)===j){K=K.next,j===ws&&(rt=!0);continue}else gt={lane:0,revertLane:K.revertLane,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},I===null?(E=I=gt,g=c):I=I.next=gt,fe.lanes|=j,Za|=j;gt=K.action,Os&&a(c,gt),c=K.hasEagerState?K.eagerState:a(c,gt)}else j={lane:gt,revertLane:K.revertLane,gesture:K.gesture,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},I===null?(E=I=j,g=c):I=I.next=j,fe.lanes|=gt,Za|=gt;K=K.next}while(K!==null&&K!==n);if(I===null?g=c:I.next=E,!ii(c,t.memoizedState)&&(un=!0,rt&&(a=mr,a!==null)))throw a;t.memoizedState=c,t.baseState=g,t.baseQueue=I,r.lastRenderedState=c}return u===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function nh(t){var n=sn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,u=a.pending,c=n.memoizedState;if(u!==null){a.pending=null;var g=u=u.next;do c=t(c,g.action),g=g.next;while(g!==u);ii(c,n.memoizedState)||(un=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),a.lastRenderedState=c}return[c,r]}function Bg(t,n,a){var r=fe,u=sn(),c=xe;if(c){if(a===void 0)throw Error(s(407));a=a()}else a=n();var g=!ii((Xe||u).memoizedState,a);if(g&&(u.memoizedState=a,un=!0),u=u.queue,sh(Gg.bind(null,r,u,t),[t]),t=u.getSnapshot!==n||g||ln!==null&&(ln.memoizedState.tag&1)!==0,xr(t?9:8,{destroy:void 0},Hg.bind(null,r,u,a,n),null),t){if(r.flags|=2048,We===null)throw Error(s(349));c||(da&127)!==0||Fg(r,n,a)}return a}function Fg(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=fe.updateQueue,n===null?(n=pu(),fe.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Hg(t,n,a,r){n.value=a,n.getSnapshot=r,Vg(n)&&Xg(t)}function Gg(t,n,a){return a(function(){Vg(n)&&Xg(t)})}function Vg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ii(t,a)}catch{return!0}}function Xg(t){var n=Es(t,2);n!==null&&Zn(n,t,2)}function ih(t){var n=Bn();if(typeof t=="function"){var a=t;if(t=a(),Os){Ue(!0);try{a()}finally{Ue(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:t},n}function kg(t,n,a,r){return t.baseState=a,eh(t,Xe,typeof r=="function"?r:pa)}function uM(t,n,a,r,u){if(yu(t))throw Error(s(485));if(t=n.action,t!==null){var c={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){c.listeners.push(g)}};Ct.T!==null?a(!0):c.isTransition=!1,r(c),a=n.pending,a===null?(c.next=n.pending=c,Yg(n,c)):(c.next=a.next,n.pending=a.next=c)}}function Yg(t,n){var a=n.action,r=n.payload,u=t.state;if(n.isTransition){var c=Ct.T,g={};g.types=c!==null?c.types:null,Ct.T=g;try{var E=a(u,r),I=Ct.S;I!==null&&I(g,E),qg(t,n,E)}catch(K){ah(t,n,K)}finally{c!==null&&g.types!==null&&(c.types=g.types),Ct.T=c}}else try{c=a(u,r),qg(t,n,c)}catch(K){ah(t,n,K)}}function qg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){jg(t,n,r)},function(r){return ah(t,n,r)}):jg(t,n,a)}function jg(t,n,a){n.status="fulfilled",n.value=a,Wg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Yg(t,a)))}function ah(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,Wg(n),n=n.next;while(n!==r)}t.action=null}function Wg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Zg(t,n){return n}function Kg(t,n){if(xe){var a=We.formState;if(a!==null){t:{var r=fe;if(xe){if(Ze){e:{for(var u=Ze,c=Mi;u.nodeType!==8;){if(!c){u=null;break e}if(u=Ti(u.nextSibling),u===null){u=null;break e}}c=u.data,u=c==="F!"||c==="F"?u:null}if(u){Ze=Ti(u.nextSibling),r=u.data==="F!";break t}}Ia(r)}r=!1}r&&(n=a[0])}}return a=Bn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Zg,lastRenderedState:n},a.queue=r,a=m_.bind(null,fe,r),r.dispatch=a,r=ih(!1),c=ch.bind(null,fe,!1,r.queue),r=Bn(),u={state:n,dispatch:null,action:t,pending:null},r.queue=u,a=uM.bind(null,fe,u,c,a),u.dispatch=a,r.memoizedState=t,[n,a,!1]}function Qg(t){var n=sn();return Jg(n,Xe,t)}function Jg(t,n,a){if(n=eh(t,n,Zg)[0],t=gu(pa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=jo(n)}catch(g){throw g===gr?ru:g}else r=n;n=sn();var u=n.queue,c=u.dispatch;return a!==n.memoizedState&&(fe.flags|=2048,xr(9,{destroy:void 0},cM.bind(null,u,a),null)),[r,c,t]}function cM(t,n){t.action=n}function $g(t){var n=sn(),a=Xe;if(a!==null)return Jg(n,a,t);sn(),n=n.memoizedState,a=sn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function xr(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=fe.updateQueue,n===null&&(n=pu(),fe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function t_(){return sn().memoizedState}function _u(t,n,a,r){var u=Bn();fe.flags|=t,u.memoizedState=xr(1|n,{destroy:void 0},a,r===void 0?null:r)}function vu(t,n,a,r){var u=sn();r=r===void 0?null:r;var c=u.memoizedState.inst;Xe!==null&&r!==null&&Zf(r,Xe.memoizedState.deps)?u.memoizedState=xr(n,c,a,r):(fe.flags|=t,u.memoizedState=xr(1|n,c,a,r))}function e_(t,n){_u(8390656,8,t,n)}function sh(t,n){vu(2048,8,t,n)}function fM(t){fe.flags|=4;var n=fe.updateQueue;if(n===null)n=pu(),fe.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function n_(t){var n=sn().memoizedState;return fM({ref:n,nextImpl:t}),function(){if((Pe&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function i_(t,n){return vu(4,2,t,n)}function a_(t,n){return vu(4,4,t,n)}function s_(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function r_(t,n,a){a=a!=null?a.concat([t]):null,vu(4,4,s_.bind(null,n,t),a)}function rh(){}function o_(t,n){var a=sn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Zf(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function l_(t,n){var a=sn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Zf(n,r[1]))return r[0];if(r=t(),Os){Ue(!0);try{t()}finally{Ue(!1)}}return a.memoizedState=[r,n],r}function oh(t,n,a){return a===void 0||(da&1073741824)!==0&&(be&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=v0(),fe.lanes|=t,Za|=t,a)}function u_(t,n,a,r){return ii(a,n)?a:Xa.current!==null?(t=oh(t,a,r),ii(t,n)||(un=!0),t):(da&106)===0||(da&1073741824)!==0&&(be&261930)===0?(un=!0,t.memoizedState=a):(t=v0(),fe.lanes|=t,Za|=t,n)}function c_(t,n,a,r,u){var c=Dt.p;Dt.p=c!==0&&8>c?c:8;var g=Ct.T,E={};E.types=g!==null?g.types:null,Ct.T=E,ch(t,!1,n,a);try{var I=u(),K=Ct.S;if(K!==null&&K(E,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var rt=rM(I,r);Wo(t,n,rt,li(t))}else Wo(t,n,r,li(t))}catch(gt){Wo(t,n,{then:function(){},status:"rejected",reason:gt},li())}finally{Dt.p=c,g!==null&&E.types!==null&&(g.types=E.types),Ct.T=g}}function hM(){}function lh(t,n,a,r){if(t.tag!==5)throw Error(s(476));var u=f_(t).queue;c_(t,u,n,Ce,a===null?hM:function(){return h_(t),a(r)})}function f_(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:Ce,baseState:Ce,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:Ce},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function h_(t){var n=f_(t);n.next===null&&(n=t.alternate.memoizedState),Wo(t,n.next.queue,{},li())}function uh(){return En(Fr)}function d_(){return sn().memoizedState}function p_(){return sn().memoizedState}function dM(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=li();t=Ga(a);var r=Va(n,t,a);r!==null&&(Zn(r,n,a),Vo(r,n,a)),n={cache:If()},t.payload=n;return}n=n.return}}function pM(t,n,a){var r=li();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},yu(t)?g_(n,a):(a=Cf(t,n,a,r),a!==null&&(Zn(a,t,r),__(a,n,r)))}function m_(t,n,a){var r=li();Wo(t,n,a,r)}function Wo(t,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(yu(t))g_(n,u);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var g=n.lastRenderedState,E=c(g,a);if(u.hasEagerState=!0,u.eagerState=E,ii(E,g))return Kl(t,n,u,0),We===null&&Zl(),!1}catch{}finally{}if(a=Cf(t,n,u,r),a!==null)return Zn(a,t,r),__(a,n,r),!0}return!1}function ch(t,n,a,r){if(r={lane:2,revertLane:td(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},yu(t)){if(n)throw Error(s(479))}else n=Cf(t,a,r,2),n!==null&&Zn(n,t,2)}function yu(t){var n=t.alternate;return t===fe||n!==null&&n===fe}function g_(t,n){vr=hu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function __(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,ut(t,a)}}var xu={readContext:En,use:mu,useCallback:tn,useContext:tn,useEffect:tn,useImperativeHandle:tn,useLayoutEffect:tn,useInsertionEffect:tn,useMemo:tn,useReducer:tn,useRef:tn,useState:tn,useDebugValue:tn,useDeferredValue:tn,useTransition:tn,useSyncExternalStore:tn,useId:tn,useHostTransitionStatus:tn,useFormState:tn,useActionState:tn,useOptimistic:tn,useMemoCache:tn,useCacheRefresh:tn,useEffectEvent:tn},v_={readContext:En,use:mu,useCallback:function(t,n){return Bn().memoizedState=[t,n===void 0?null:n],t},useContext:En,useEffect:e_,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,_u(4194308,4,s_.bind(null,n,t),a)},useLayoutEffect:function(t,n){return _u(4194308,4,t,n)},useInsertionEffect:function(t,n){_u(4,2,t,n)},useMemo:function(t,n){var a=Bn();n=n===void 0?null:n;var r=t();if(Os){Ue(!0);try{t()}finally{Ue(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Bn();if(a!==void 0){var u=a(n);if(Os){Ue(!0);try{a(n)}finally{Ue(!1)}}}else u=n;return r.memoizedState=r.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},r.queue=t,t=t.dispatch=pM.bind(null,fe,t),[r.memoizedState,t]},useRef:function(t){var n=Bn();return t={current:t},n.memoizedState=t},useState:function(t){t=ih(t);var n=t.queue,a=m_.bind(null,fe,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:rh,useDeferredValue:function(t,n){var a=Bn();return oh(a,t,n)},useTransition:function(){var t=ih(!1);return t=c_.bind(null,fe,t.queue,!0,!1),Bn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=fe,u=Bn();if(xe){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),We===null)throw Error(s(349));(be&127)!==0||Fg(r,n,a)}u.memoizedState=a;var c={value:a,getSnapshot:n};return u.queue=c,e_(Gg.bind(null,r,c,t),[t]),r.flags|=2048,xr(9,{destroy:void 0},Hg.bind(null,r,c,a,n),null),a},useId:function(){var t=Bn(),n=We.identifierPrefix;if(xe){var a=ki,r=Xi;a=(r&~(1<<32-rn(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=du++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=oM++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:uh,useFormState:Kg,useActionState:Kg,useOptimistic:function(t){var n=Bn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=ch.bind(null,fe,!0,a),a.dispatch=n,[t,n]},useMemoCache:th,useCacheRefresh:function(){return Bn().memoizedState=dM.bind(null,fe)},useEffectEvent:function(t){var n=Bn(),a={impl:t};return n.memoizedState=a,function(){if((Pe&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},y_={readContext:En,use:mu,useCallback:o_,useContext:En,useEffect:sh,useImperativeHandle:r_,useInsertionEffect:i_,useLayoutEffect:a_,useMemo:l_,useReducer:gu,useRef:t_,useState:function(){return gu(pa)},useDebugValue:rh,useDeferredValue:function(t,n){var a=sn();return u_(a,Xe.memoizedState,t,n)},useTransition:function(){var t=gu(pa)[0],n=sn().memoizedState;return[typeof t=="boolean"?t:jo(t),n]},useSyncExternalStore:Bg,useId:d_,useHostTransitionStatus:uh,useFormState:Qg,useActionState:Qg,useOptimistic:function(t,n){var a=sn();return kg(a,Xe,t,n)},useMemoCache:th,useCacheRefresh:p_,useEffectEvent:n_},mM={readContext:En,use:mu,useCallback:o_,useContext:En,useEffect:sh,useImperativeHandle:r_,useInsertionEffect:i_,useLayoutEffect:a_,useMemo:l_,useReducer:nh,useRef:t_,useState:function(){return nh(pa)},useDebugValue:rh,useDeferredValue:function(t,n){var a=sn();return Xe===null?oh(a,t,n):u_(a,Xe.memoizedState,t,n)},useTransition:function(){var t=nh(pa)[0],n=sn().memoizedState;return[typeof t=="boolean"?t:jo(t),n]},useSyncExternalStore:Bg,useId:d_,useHostTransitionStatus:uh,useFormState:$g,useActionState:$g,useOptimistic:function(t,n){var a=sn();return Xe!==null?kg(a,Xe,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:th,useCacheRefresh:p_,useEffectEvent:n_};function fh(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:L({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var hh={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=li(),u=Ga(r);u.payload=n,a!=null&&(u.callback=a),n=Va(t,u,r),n!==null&&(Zn(n,t,r),Vo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=li(),u=Ga(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Va(t,u,r),n!==null&&(Zn(n,t,r),Vo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=li(),r=Ga(a);r.tag=2,n!=null&&(r.callback=n),n=Va(t,r,a),n!==null&&(Zn(n,t,a),Vo(n,t,a))}};function x_(t,n,a,r,u,c,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,g):n.prototype&&n.prototype.isPureReactComponent?!Oo(a,r)||!Oo(u,c):!0}function S_(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&hh.enqueueReplaceState(n,n.state,null)}function Ps(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=L({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function M_(t){Wl(t)}function E_(t){console.error(t)}function T_(t){Wl(t)}function Su(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function b_(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function dh(t,n,a){return a=Ga(a),a.tag=3,a.payload={element:null},a.callback=function(){Su(t,n)},a}function A_(t){return t=Ga(t),t.tag=3,t}function R_(t,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var c=r.value;t.payload=function(){return u(c)},t.callback=function(){b_(n,a,r)}}var g=a.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){b_(n,a,r),typeof u!="function"&&(Ka===null?Ka=new Set([this]):Ka.add(this));var E=r.stack;this.componentDidCatch(r.value,{componentStack:E!==null?E:""})})}function gM(t,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Rs(n,a,u,!0),a=Tn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Un===null?Vu():a.alternate===null&&en===0&&(en=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===ou?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Qh(t,r,u)),!1;case 22:return a.flags|=65536,r===ou?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Qh(t,r,u)),!1}throw Error(s(435,a.tag))}return Qh(t,r,u),Vu(),!1}if(xe)return n=Tn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==Nf&&(t=Error(s(422),{cause:r}),Io(yi(t,a)))):(r!==Nf&&(n=Error(s(423),{cause:r}),Io(yi(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,r=yi(r,a),u=dh(t.stateNode,r,u),Xf(t,u),en!==4&&(en=2)),!1;var c=Error(s(520),{cause:r});if(c=yi(c,a),nl===null?nl=[c]:nl.push(c),en!==4&&(en=2),n===null)return!0;r=yi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=dh(a.stateNode,r,t),Xf(a,t),!1;case 1:if(n=a.type,c=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(Ka===null||!Ka.has(c))))return a.flags|=65536,u&=-u,a.lanes|=u,u=A_(u),R_(u,t,a,r),Xf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var ph=Error(s(461)),un=!1;function mn(t,n,a,r){n.child=t===null?Ug(n,null,a,r):Ns(n,t.child,a,r)}function C_(t,n,a,r,u){a=a.render;var c=n.ref;if("ref"in r){var g={};for(var E in r)E!=="ref"&&(g[E]=r[E])}else g=r;return Cs(n),r=Kf(t,n,a,g,c,u),E=Qf(),t!==null&&!un?(Jf(t,n,u),ma(t,n,u)):(xe&&E&&tu(n),n.flags|=1,mn(t,n,r,u),n.child)}function w_(t,n,a,r,u){if(t===null){var c=a.type;return typeof c=="function"&&!wf(c)&&c.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=c,D_(t,n,c,r,u)):(t=Jl(a.type,null,r,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!Mh(t,u)){var g=c.memoizedProps;if(a=a.compare,a=a!==null?a:Oo,a(g,r)&&t.ref===n.ref)return ma(t,n,u)}return n.flags|=1,t=ua(c,r),t.ref=n.ref,t.return=n,n.child=t}function D_(t,n,a,r,u){if(t!==null){var c=t.memoizedProps;if(Oo(c,r)&&t.ref===n.ref)if(un=!1,n.pendingProps=r=c,Mh(t,u))(t.flags&131072)!==0&&(un=!0);else return n.lanes=t.lanes,ma(t,n,u)}return mh(t,n,a,r,u)}function U_(t,n,a,r){var u=r.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|a:a,t!==null){for(r=n.child=t.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~c}else r=0,n.child=null;return L_(t,n,c,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&su(n,c!==null?c.cachePool:null),c!==null?Og(n,c):Yf(),Pg(n);else return r=n.lanes=536870912,L_(t,n,c!==null?c.baseLanes|a:a,a,r)}else c!==null?(su(n,c.cachePool),Og(n,c),Ya(),n.memoizedState=null):(t!==null&&su(n,null),Yf(),Ya());return mn(t,n,u,a),n.child}function Zo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function L_(t,n,a,r,u){var c=Ff();return c=c===null?null:{parent:on._currentValue,pool:c},n.memoizedState={baseLanes:a,cachePool:c},t!==null&&su(n,null),Yf(),Pg(n),t!==null&&Rs(t,n,r,!0),n.childLanes=u,null}function Mu(t,n){return n=Eu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function N_(t,n,a){return Ns(n,t.child,null,a),t=Mu(n,n.pendingProps),t.flags|=2,ai(n),n.memoizedState=null,t}function _M(t,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(xe){if(r.mode==="hidden")return t=Mu(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Zo(null,t);if(jf(n),(t=Ze)?(t=sv(t,Mi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Pa!==null?{id:Xi,overflow:ki}:null,retryLane:536870912,hydrationErrors:null},a=gg(t),a.return=n,n.child=a,yn=n,Ze=null)):t=null,t===null)throw Ia(n);return n.lanes=536870912,null}return Mu(n,r)}var c=t.memoizedState;if(c!==null){var g=c.dehydrated;if(jf(n),u)if(n.flags&256)n.flags&=-257,n=N_(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(un||Rs(t,n,a,!1),u=(a&t.childLanes)!==0,un||u){if(Xa.current===null){if(r=We,r!==null&&(g=$(r,a),g!==0&&g!==c.retryLane))throw c.retryLane=g,Es(t,g),Zn(r,t,g),ph;Vu()}n=N_(t,n,a)}else t=c.treeContext,Ze=Ti(g.nextSibling),yn=n,xe=!0,za=null,Mi=!1,t!==null&&yg(n,t),n=Mu(n,r),n.flags|=134221824;return n}return t=ua(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Sr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function mh(t,n,a,r,u){return Cs(n),a=Kf(t,n,a,r,void 0,u),r=Qf(),t!==null&&!un?(Jf(t,n,u),ma(t,n,u)):(xe&&r&&tu(n),n.flags|=1,mn(t,n,a,u),n.child)}function O_(t,n,a,r,u,c){return Cs(n),n.updateQueue=null,a=Ig(n,r,a,u),zg(t),r=Qf(),t!==null&&!un?(Jf(t,n,c),ma(t,n,c)):(xe&&r&&tu(n),n.flags|=1,mn(t,n,a,c),n.child)}function P_(t,n,a,r,u){if(Cs(n),n.stateNode===null){var c=fr,g=a.contextType;typeof g=="object"&&g!==null&&(c=En(g)),c=new a(r,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=hh,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=r,c.state=n.memoizedState,c.refs={},Gf(n),g=a.contextType,c.context=typeof g=="object"&&g!==null?En(g):fr,c.state=n.memoizedState,g=a.getDerivedStateFromProps,typeof g=="function"&&(fh(n,a,g,r),c.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(g=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),g!==c.state&&hh.enqueueReplaceState(c,c.state,null),ko(n,r,c,u),Xo(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){c=n.stateNode;var E=n.memoizedProps,I=Ps(a,E);c.props=I;var K=c.context,rt=a.contextType;g=fr,typeof rt=="object"&&rt!==null&&(g=En(rt));var gt=a.getDerivedStateFromProps;rt=typeof gt=="function"||typeof c.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,rt||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(E||K!==g)&&S_(n,c,r,g),Ha=!1;var j=n.memoizedState;c.state=j,ko(n,r,c,u),Xo(),K=n.memoizedState,E||j!==K||Ha?(typeof gt=="function"&&(fh(n,a,gt,r),K=n.memoizedState),(I=Ha||x_(n,a,I,r,j,K,g))?(rt||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=K),c.props=r,c.state=K,c.context=g,r=I):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{c=n.stateNode,Vf(t,n),g=n.memoizedProps,rt=Ps(a,g),c.props=rt,gt=n.pendingProps,j=c.context,K=a.contextType,I=fr,typeof K=="object"&&K!==null&&(I=En(K)),E=a.getDerivedStateFromProps,(K=typeof E=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(g!==gt||j!==I)&&S_(n,c,r,I),Ha=!1,j=n.memoizedState,c.state=j,ko(n,r,c,u),Xo();var nt=n.memoizedState;g!==gt||j!==nt||Ha||t!==null&&t.dependencies!==null&&iu(t.dependencies)?(typeof E=="function"&&(fh(n,a,E,r),nt=n.memoizedState),(rt=Ha||x_(n,a,rt,r,j,nt,I)||t!==null&&t.dependencies!==null&&iu(t.dependencies))?(K||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,nt,I),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,nt,I)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&j===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&j===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=nt),c.props=r,c.state=nt,c.context=I,r=rt):(typeof c.componentDidUpdate!="function"||g===t.memoizedProps&&j===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&j===t.memoizedState||(n.flags|=1024),r=!1)}return c=r,Sr(t,n),r=(n.flags&128)!==0,c||r?(c=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&r?(n.child=Ns(n,t.child,null,u),n.child=Ns(n,null,a,u)):mn(t,n,a,u),n.memoizedState=c.state,t=n.child):t=ma(t,n,u),t}function z_(t,n,a,r){return bs(),n.flags|=256,mn(t,n,a,r),n.child}var gh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function _h(t){return{baseLanes:t,cachePool:bg()}}function vh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=oi),t}function I_(t,n,a){var r=n.pendingProps,u=!1,c=(n.flags&128)!==0,g;if((g=c)||(g=t!==null&&t.memoizedState===null?!1:(bn.current&2)!==0),g&&(u=!0,n.flags&=-129),g=(n.flags&32)!==0,n.flags&=-33,t===null){if(xe){if(u?ka(n):Ya(),(t=Ze)?(t=sv(t,Mi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Pa!==null?{id:Xi,overflow:ki}:null,retryLane:536870912,hydrationErrors:null},a=gg(t),a.return=n,n.child=a,yn=n,Ze=null)):t=null,t===null)throw Ia(n);return _d(t)?n.lanes=32:n.lanes=536870912,null}return c=r.children,r=r.fallback,u?(Ya(),u=n.mode,c=Eu({mode:"hidden",children:c},u),r=Ts(r,u,a,null),c.return=n,r.return=n,c.sibling=r,n.child=c,r=n.child,r.memoizedState=_h(a),r.childLanes=vh(t,g,a),n.memoizedState=gh,Zo(null,r)):(ka(n),yh(n,c))}var E=t.memoizedState;if(E!==null){var I=E.dehydrated;if(I!==null)return vM(t,n,c,g,r,I,E,a)}return u?(Ya(),u=r.fallback,c=n.mode,E=t.child,I=E.sibling,r=ua(E,{mode:"hidden",children:r.children}),r.subtreeFlags=E.subtreeFlags&1206910976,I!==null?u=ua(I,u):(u=Ts(u,c,a,null),u.flags|=2),u.return=n,r.return=n,r.sibling=u,n.child=r,Zo(null,r),r=n.child,u=t.child.memoizedState,u===null?u=_h(a):(c=u.cachePool,c!==null?(E=on._currentValue,c=c.parent!==E?{parent:E,pool:E}:c):c=bg(),u={baseLanes:u.baseLanes|a,cachePool:c}),r.memoizedState=u,r.childLanes=vh(t,g,a),n.memoizedState=gh,Zo(t.child,r)):(ka(n),a=t.child,t=a.sibling,a=ua(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(g=n.deletions,g===null?(n.deletions=[t],n.flags|=16):g.push(t)),n.child=a,n.memoizedState=null,a)}function yh(t,n){return n=Eu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Eu(t,n){return t=Yn(22,t,null,n),t.lanes=0,t}function Tu(t,n,a){return Ns(n,t.child,null,a),t=yh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function vM(t,n,a,r,u,c,g,E){if(a)return n.flags&256?(ka(n),n.flags&=-257,Tu(t,n,E)):n.memoizedState!==null?(Ya(),n.child=t.child,n.flags|=128,null):(Ya(),c=u.fallback,g=n.mode,u=Eu({mode:"visible",children:u.children},g),c=Ts(c,g,E,null),c.flags|=2,u.return=n,c.return=n,u.sibling=c,n.child=u,Ns(n,t.child,null,E),u=n.child,u.memoizedState=_h(E),u.childLanes=vh(t,r,E),n.memoizedState=gh,Zo(null,u));if(ka(n),_d(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var I=r.dgst;return r=I,r!==""&&(u=Error(s(419)),u.stack="",u.digest=r,Io({value:u,source:null,stack:null})),Tu(t,n,E)}if(un||Rs(t,n,E,!1),r=(E&t.childLanes)!==0,un||r){if(Xa.current!==null)return Tu(t,n,E);if(r=We,r!==null&&(u=$(r,E),u!==0&&u!==g.retryLane))throw g.retryLane=u,Es(t,u),Zn(r,t,u),ph;return gd(c)||Vu(),Tu(t,n,E)}return gd(c)?(n.flags|=192,n.child=t.child,null):(t=g.treeContext,Ze=Ti(c.nextSibling),yn=n,xe=!0,za=null,Mi=!1,t!==null&&yg(n,t),n=yh(n,u.children),n.flags|=134221824,n)}function B_(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),nu(t.return,n,a)}function F_(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&fu(a)===null&&(n=t),t=t.sibling}return n}function bu(t,n,a,r,u,c){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:c}:(g.isBackwards=n,g.rendering=null,g.renderingStartTime=0,g.last=r,g.tail=a,g.tailMode=u,g.treeForkCount=c)}function xh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Sh(t,n,a){var r=n.pendingProps,u=r.revealOrder,c=r.tail;r=r.children;var g=bn.current;if(n.flags&128)return Yo(n,g),null;var E=(g&2)!==0;if(E?(g=g&1|2,n.flags|=128):g&=1,Yo(n,g),u==="backwards"&&t!==null?(xh(t),mn(t,n,r,a),xh(t)):mn(t,n,r,a),r=xe?zo:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&B_(t,a,n);else if(t.tag===19)B_(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=F_(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,xh(n)),bu(n,!0,u,null,c,r);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&fu(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}bu(n,!0,a,null,c,r);break;case"together":bu(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=F_(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),bu(n,!1,u,a,c,r)}return n.child}function H_(t,n,a){var r=n.pendingProps;return Ba(n,n.type,r.value),mn(t,n,r.children,a),n.child}function ma(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Za|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Rs(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=ua(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ua(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Mh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&iu(t)))}function yM(t,n,a){switch(n.tag){case 3:st(n,n.stateNode.containerInfo),Ba(n,on,t.memoizedState.cache),bs();break;case 27:case 5:St(n);break;case 4:st(n,n.stateNode.containerInfo);break;case 10:Ba(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,jf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return ka(n),n.flags|=128,null;r=Rs(t,n,a,!1);var u=n.child.childLanes;return r||(a&u)!==0?I_(t,n,a):(ka(n),t=ma(t,n,a),t!==null?t.sibling:null)}ka(n);break;case 19:if(n.flags&128)return Sh(t,n,a);if(u=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Rs(t,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return Sh(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Yo(n,bn.current),r)break;return null;case 22:return n.lanes=0,U_(t,n,a,n.pendingProps);case 24:Ba(n,on,t.memoizedState.cache)}return ma(t,n,a)}function G_(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)un=!0;else{if(!Mh(t,a)&&(n.flags&128)===0)return un=!1,yM(t,n,a);un=(t.flags&131072)!==0}else un=!1,xe&&(n.flags&1048576)!==0&&vg(n,zo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Us(n.elementType),n.type=t,typeof t=="function")wf(t)?(r=Ps(t,r),n.tag=1,n=P_(null,n,t,r,a)):(n.tag=0,n=mh(null,n,t,r,a));else{if(t!=null){var u=t.$$typeof;if(u===k){n.tag=11,n=C_(null,n,t,r,a);break t}else if(u===Mt){n.tag=14,n=w_(null,n,t,r,a);break t}else if(u===at){n.tag=10,n.type=t,n=H_(null,n,a);break t}}throw n=Ot(t)||t,Error(s(306,n,""))}}return n;case 0:return mh(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=Ps(r,n.pendingProps),P_(t,n,r,u,a);case 3:t:{if(st(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var c=n.memoizedState;u=c.element,Vf(t,n),ko(n,r,null,a);var g=n.memoizedState;if(r=g.cache,Ba(n,on,r),r!==c.cache&&zf(n,[on],a,!0),Xo(),r=g.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:g.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=z_(t,n,r,a);break t}else if(r!==u){u=yi(Error(s(424)),n),Io(u),n=z_(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Ze=Ti(t.firstChild),yn=n,xe=!0,za=null,Mi=!0,a=Ug(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(bs(),r===u){n=ma(t,n,a);break t}mn(t,n,r,a)}n=n.child}return n;case 26:return Sr(t,n),t===null?(a=hv(n.type,null,n.pendingProps,null))?n.memoizedState=a:xe||(n.stateNode=Y0(n.type,n.pendingProps,N.current,n)):n.memoizedState=hv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return St(n),t===null&&xe&&(r=n.stateNode=lv(n.type,n.pendingProps,N.current),yn=n,Mi=!0,u=Ze,$a(n.type)?(vd=u,Ze=Ti(r.firstChild)):Ze=u),mn(t,n,n.pendingProps.children,a),Sr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&xe&&((u=r=Ze)&&(r=dE(r,n.type,n.pendingProps,Mi),r!==null?(n.stateNode=r,yn=n,Ze=Ti(r.firstChild),Mi=!1,u=!0):u=!1),u||Ia(n)),St(n),u=n.type,c=n.pendingProps,g=t!==null?t.memoizedProps:null,r=c.children,ud(u,c)?r=null:g!==null&&ud(u,g)&&(n.flags|=32),n.memoizedState!==null&&(u=Kf(t,n,lM,null,null,a),Fr._currentValue=u),Sr(t,n),mn(t,n,r,a),n.child;case 6:return t===null&&xe&&((t=a=Ze)&&(a=pE(a,n.pendingProps,Mi),a!==null?(n.stateNode=a,yn=n,Ze=null,t=!0):t=!1),t||Ia(n)),null;case 13:return I_(t,n,a);case 4:return st(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Ns(n,null,r,a):mn(t,n,r,a),n.child;case 11:return C_(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Sr(t,n),mn(t,n,r,a),n.child;case 8:return mn(t,n,n.pendingProps.children,a),n.child;case 12:return mn(t,n,n.pendingProps.children,a),n.child;case 10:return H_(t,n,a);case 9:return u=n.type._context,r=n.pendingProps.children,Cs(n),u=En(u),r=r(u),n.flags|=1,mn(t,n,r,a),n.child;case 14:return w_(t,n,n.type,n.pendingProps,a);case 15:return D_(t,n,n.type,n.pendingProps,a);case 19:return Sh(t,n,a);case 31:return _M(t,n,a);case 22:return U_(t,n,a,n.pendingProps);case 24:return Cs(n),r=En(on),t===null?(u=Ff(),u===null&&(u=We,c=If(),u.pooledCache=c,c.refCount++,c!==null&&(u.pooledCacheLanes|=a),u=c),n.memoizedState={parent:r,cache:u},Gf(n),Ba(n,on,u)):((t.lanes&a)!==0&&(Vf(t,n),ko(n,null,null,a),Xo()),u=t.memoizedState,c=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Ba(n,on,r)):(r=c.cache,Ba(n,on,r),r!==u.cache&&zf(n,[on],a,!0))),mn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:xe&&tu(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:Sr(t,n),mn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function ga(t){t.flags|=4}function Eh(t,n,a,r,u){var c;if((c=(t.mode&32)!==0)&&(c=a===null?gv(n,r):gv(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),c){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(M0())t.flags|=8192;else throw Ls=ou,Hf}else t.flags&=-16777217}function V_(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!_v(n))if(M0())t.flags|=8192;else throw Ls=ou,Hf}function Au(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Il():536870912,t.lanes|=n,Ar|=n)}function Ko(t,n){if(!xe)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Ke(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&1206910976,r|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function xM(t,n,a){var r=n.pendingProps;switch(Lf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ke(n),null;case 1:return Ke(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ha(on),yt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(pr(n)?ga(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Of())),Ke(n),null;case 26:var u=n.type,c=n.memoizedState;return t===null?(ga(n),c!==null?(Ke(n),V_(n,c)):(Ke(n),Eh(n,u,null,r,a))):c?c!==t.memoizedState?(ga(n),Ke(n),V_(n,c)):(Ke(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&ga(n),Ke(n),Eh(n,u,t,r,a)),null;case 27:if(_t(n),a=N.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&ga(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Ke(n),n.subtreeFlags&=-33554433,null}t=_e.current,pr(n)?xg(n):(t=lv(u,r,a),n.stateNode=t,ga(n))}return Ke(n),n.subtreeFlags&=-33554433,null;case 5:if(_t(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&ga(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Ke(n),n.subtreeFlags&=-33554433,null}if(c=_e.current,pr(n))xg(n);else{var g=ol(N.current);switch(c){case 1:c=g.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:c=g.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":c=g.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":c=g.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":c=g.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?g.createElement("select",{is:r.is}):g.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?g.createElement(u,{is:r.is}):g.createElement(u)}}c[$t]=n,c[Ft]=r;t:for(g=n.child;g!==null;){if(g.tag===5||g.tag===6)c.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===n)break t;for(;g.sibling===null;){if(g.return===null||g.return===n)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}n.stateNode=c;t:switch(Rn(c,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&ga(n)}}return Ke(n),n.subtreeFlags&=-33554433,Eh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&ga(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=N.current,pr(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,u=yn,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}t[$t]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||G0(t.nodeValue,a)),t||Ia(n,!0)}else t=ol(t).createTextNode(r),t[$t]=n,n.stateNode=t}return Ke(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=pr(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[$t]=n}else bs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ke(n),t=!1}else a=Of(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ai(n),n):(ai(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Ke(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=pr(n),r!==null&&r.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[$t]=n}else bs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ke(n),u=!1}else u=Of(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ai(n),n):(ai(n),null)}return ai(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==u&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Au(n,n.updateQueue),Ke(n),null);case 4:return yt(),t===null&&ad(n.stateNode.containerInfo),n.flags|=67108864,Ke(n),null;case 10:return ha(n.type),Ke(n),null;case 19:if(Wf(n),r=n.memoizedState,r===null)return Ke(n),null;if(u=(n.flags&128)!==0,c=r.rendering,c===null)if(u)Ko(r,!1);else{if(en!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=fu(t),c!==null){for(n.flags|=128,Ko(r,!1),t=c.updateQueue,n.updateQueue=t,Au(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)mg(a,t),a=a.sibling;return Yo(n,bn.current&1|2),xe&&ca(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&G()>Bu&&(n.flags|=128,u=!0,Ko(r,!1),n.lanes=4194304)}else{if(!u)if(t=fu(c),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Au(n,t),Ko(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!xe)return Ke(n),null}else 2*G()-r.renderingStartTime>Bu&&a!==536870912&&(n.flags|=128,u=!0,Ko(r,!1),n.lanes=4194304);r.isBackwards?(c.sibling=n.child,n.child=c):(t=r.last,t!==null?t.sibling=c:n.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=G(),t.sibling=null,c=bn.current,c=u?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||xe?Yo(n,c):(a=c,Nt(Tn,n),Nt(bn,a),Un===null&&(Un=n)),xe&&ca(n,r.treeForkCount),t}return Ke(n),null;case 22:case 23:return ai(n),qf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Ke(n),n.subtreeFlags&6&&(n.flags|=8192)):Ke(n),a=n.updateQueue,a!==null&&Au(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&ee(Ds),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ha(on),Ke(n),null;case 25:return null;case 30:return n.flags|=33554432,Ke(n),null}throw Error(s(156,n.tag))}function SM(t,n){switch(Lf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ha(on),yt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return _t(n),null;case 31:if(n.memoizedState!==null){if(ai(n),n.alternate===null)throw Error(s(340));bs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ai(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));bs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Wf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return yt(),null;case 10:return ha(n.type),null;case 22:case 23:return ai(n),qf(),t!==null&&ee(Ds),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ha(on),null;case 25:return null;default:return null}}function X_(t,n){switch(Lf(n),n.tag){case 3:ha(on),yt();break;case 26:case 27:case 5:_t(n);break;case 4:yt();break;case 31:n.memoizedState!==null&&ai(n);break;case 13:ai(n);break;case 19:Wf(n);break;case 10:ha(n.type);break;case 22:case 23:ai(n),qf(),t!==null&&ee(Ds);break;case 24:ha(on)}}function Qo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&t)===t){r=void 0;var c=a.create,g=a.inst;r=c(),g.destroy=r}a=a.next}while(a!==u)}}catch(E){He(n,n.return,E)}}function qa(t,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var c=u.next;r=c;do{if((r.tag&t)===t){var g=r.inst,E=g.destroy;if(E!==void 0){g.destroy=void 0,u=n;var I=a,K=E;try{K()}catch(rt){He(u,I,rt)}}}r=r.next}while(r!==c)}}catch(rt){He(n,n.return,rt)}}function k_(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{Ng(n,a)}catch(r){He(t,t.return,r)}}}function Y_(t,n,a){a.props=Ps(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){He(t,n,r)}}function Yi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var u=t.stateNode,c=oa(t.memoizedProps,u);(u.ref===null||u.ref.name!==c)&&(u.ref=J0(c)),r=u.ref;break;case 7:if(t.stateNode===null){var g=new ui(t);m(t.child,!1,fE,g,void 0,void 0),t.stateNode=g}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(E){He(t,n,E)}}function An(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){He(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){He(t,n,u)}else a.current=null}function Ru(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)av(t.stateNode,n[a])}function q_(t){for(var n=t.return;n!==null&&(bh(n)&&av(t.stateNode,n.stateNode),!Th(n));)n=n.return}function Jo(t){for(var n=t.return;n!==null&&(bh(n)&&hE(t.stateNode,n.stateNode),!Th(n));)n=n.return}function Th(t){return t.tag===5||t.tag===3||t.tag===27}function bh(t){return t&&t.tag===7&&t.stateNode!==null}function Ah(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){He(t,t.return,u)}}function Rh(t,n,a){try{var r=t.stateNode;jM(r,t.type,a,n),r[Ft]=n}catch(u){He(t,t.return,u)}}function j_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&$a(t.type)||t.tag===4}function Ch(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||j_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&$a(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function wh(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Vi)),Ru(t,r),Oe=!0;else if(u!==4&&(u===27&&(Ru(t,r),r=null,$a(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(wh(t,n,a,r),t=t.sibling;t!==null;)wh(t,n,a,r),t=t.sibling}function Cu(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Ru(t,r),Oe=!0;else if(u!==4&&(u===27&&(Ru(t,r),r=null,$a(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Cu(t,n,a,r),t=t.sibling;t!==null;)Cu(t,n,a,r),t=t.sibling}function W_(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Rn(n,r,a),n[$t]=t,n[Ft]=a}catch(c){He(t,t.return,c)}}var wu=!1,si=null;function Z_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(wu=!0)}var qi=null;function K_(){var t=qi;return qi=null,t}var qn=0;function Mr(t,n,a,r,u){return qn=0,Q_(t.child,n,a,r,u)}function Q_(t,n,a,r,u){for(var c=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(r!==null){var E=hd(g);r.push(E),E.view&&(c=!0)}else c||hd(g).view&&(c=!0);wu=!0,K0(g,qn===0?n:n+"_"+qn,a),qn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||Q_(t.child,n,a,r,u)&&(c=!0));t=t.sibling}return c}function ji(t,n){for(;t!==null;)t.tag===5?Q0(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ji(t.child,n)),t=t.sibling}function Du(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Du(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=la(n.default,n.share),n!=="none"&&(Mr(t,a,n,null,!1)||ji(t.child,!1))}t=t.sibling}}function Dh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,u=oa(r,a),c=la(r.default,a.paired?r.share:r.enter);c!=="none"?Mr(t,u,c,null,!1)?(Du(t),a.paired||n||Dr(t,r.onEnter)):ji(t.child,!1):Du(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Dh(t,n),t=t.sibling;else Du(t)}function Uh(t){if(si!==null&&si.size!==0){var n=si;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var u=n.get(r);if(u!==void 0){var c=la(a.default,a.share);if(c!=="none"&&(Mr(t,r,c,null,!1)?(c=t.stateNode,u.paired=c,c.paired=u,Dr(t,a.onShare)):ji(t.child,!1)),n.delete(r),n.size===0)break}}}Uh(t)}t=t.sibling}}}function Lh(t){if(t.tag===30){var n=t.memoizedProps,a=oa(n,t.stateNode),r=si!==null?si.get(a):void 0,u=la(n.default,r!==void 0?n.share:n.exit);u!=="none"&&(Mr(t,a,u,null,!1)?r!==void 0?(u=t.stateNode,r.paired=u,u.paired=r,si.delete(a),Dr(t,n.onShare)):Dr(t,n.onExit):ji(t.child,!1)),si!==null&&Uh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Lh(t),t=t.sibling;else si!==null&&Uh(t)}function J_(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=oa(n,t.stateNode);n=la(n.default,n.update),t.flags&=-5,n!=="none"&&Mr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&J_(t);t=t.sibling}}function Nh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ji(t.child,!1))}Nh(t)}t=t.sibling}}function Uu(t){if(t.tag===30)t.stateNode.paired=null,ji(t.child,!1),Nh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Uu(t),t=t.sibling;else Nh(t)}function $_(t){for(t=t.child;t!==null;)t.tag===30?ji(t.child,!1):(t.subtreeFlags&33554432)!==0&&$_(t),t=t.sibling}function Oh(t,n,a,r,u,c,g){for(var E=!1;n!==null;){if(n.tag===5){var I=n.stateNode;if(c!==null&&qn<c.length){var K=c[qn],rt=hd(I);(K.view||rt.view)&&(E=!0);var gt;if(gt=(t.flags&4)===0)if(rt.clip)gt=!0;else{gt=K.rect;var j=rt.rect;gt=gt.y!==j.y||gt.x!==j.x||gt.height!==j.height||gt.width!==j.width}gt&&(t.flags|=4),rt.abs?rt=!K.abs:(K=K.rect,rt=rt.rect,rt=K.height!==rt.height||K.width!==rt.width),rt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&K0(I,qn===0?a:a+"_"+qn,u),E&&(t.flags&4)!==0||(qi===null&&(qi=[]),qi.push(I,qn===0?r:r+"_"+qn,n.memoizedProps)),qn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&g?t.flags|=n.flags&32:Oh(t,n.child,a,r,u,c,g)&&(E=!0));n=n.sibling}return E}function t0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,u=oa(a,r),c=la(a.default,a.update),g;g=t.memoizedState,t.memoizedState=null,r=t;var E=t.child;qn=0,u=Oh(r,E,u,u,c,g,!1),(t.flags&4)!==0&&u&&Dr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&t0(t);t=t.sibling}}var xn=!1,Ie=!1,Wi=!1,Ph=!1,e0=typeof WeakSet=="function"?WeakSet:Set,Sn=null,Zi=!1,$o=!1,Lu=!1,zh=!1;function MM(t,n,a){if(t=t.containerInfo,od=Hr,t=sg(t),Mf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var u=r.getSelection&&r.getSelection();if(u&&u.rangeCount!==0){r=u.anchorNode;var c=u.anchorOffset,g=u.focusNode;u=u.focusOffset;try{r.nodeType,g.nodeType}catch{r=null;break t}var E=0,I=-1,K=-1,rt=0,gt=0,j=t,nt=null;e:for(;;){for(var Lt;j!==r||c!==0&&j.nodeType!==3||(I=E+c),j!==g||u!==0&&j.nodeType!==3||(K=E+u),j.nodeType===3&&(E+=j.nodeValue.length),(Lt=j.firstChild)!==null;)nt=j,j=Lt;for(;;){if(j===t)break e;if(nt===r&&++rt===c&&(I=E),nt===g&&++gt===u&&(K=E),(Lt=j.nextSibling)!==null)break;j=nt,nt=j.parentNode}j=Lt}r=I===-1||K===-1?null:{start:I,end:K}}else r=null}r=r||{start:0,end:0}}else r=null;for(ld={focusedElem:t,selectionRange:r},Hr=!1,a=(a&335544064)===a,Sn=n,n=a?9270:1024;Sn!==null;){if(t=Sn,a&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)a&&Lh(r[c]);if(t.alternate===null&&(t.flags&2)!==0)a&&Z_(t),Nu(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&Lh(r),Nu(a);continue}else if(r!==null&&r.memoizedState!==null){a&&Z_(t),Nu(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,Sn=r):(a&&J_(t),Nu(a))}}si=null}function Nu(t){for(;Sn!==null;){var n=Sn,a=t,r=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&r!==null){a=void 0,u=r.memoizedProps,r=r.memoizedState;var c=n.stateNode;try{var g=Ps(n.type,u);a=c.getSnapshotBeforeUpdate(g,r),c.__reactInternalSnapshotBeforeUpdate=a}catch(E){He(n,n.return,E)}}break;case 3:if((u&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)md(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":md(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=oa(r.memoizedProps,r.stateNode),u=n.memoizedProps,u=la(u.default,u.update),u!=="none"&&Mr(r,a,u,r.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Sn=r;break}Sn=n.return}}function n0(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:Ki(t,a),r&4&&Qo(5,a);break;case 1:if(Ki(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(g){He(a,a.return,g)}else{var u=Ps(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(g){He(a,a.return,g)}}r&64&&k_(a),r&512&&Yi(a,a.return);break;case 3:if(Ki(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Ng(t,n)}catch(g){He(a,a.return,g)}}break;case 27:n===null&&r&4&&W_(a);case 26:case 5:Ki(t,a),n===null&&r&4&&Ah(a),r&512&&Yi(a,a.return);break;case 12:Ki(t,a);break;case 31:Ki(t,a),r&4&&r0(t,a);break;case 13:Ki(t,a),r&4&&o0(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=OM.bind(null,a),mE(t,a))));break;case 22:if(r=a.memoizedState!==null||xn,!r){var c=n!==null&&n.memoizedState!==null||Ie;n=xn,u=Ie,xn=r,(Ie=c)&&!u?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Ui(t,a,r)):Ki(t,a),xn=n,Ie=u}break;case 30:Ki(t,a),r&512&&Yi(a,a.return);break;case 7:r&512&&Yi(a,a.return);default:Ki(t,a)}}function Ih(t,n){for(t=t.child;t!==null;)i0(t,n),t=t.sibling}function i0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var u=t.stateNode,c=t.memoizedProps.style,g=c!=null&&c.hasOwnProperty("display")?c.display:null;u.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(I){He(t,t.return,I)}Bh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Oe=!0}catch(I){He(t,t.return,I)}break;case 18:try{var E=t.stateNode;n?Z0(E,!0):Z0(t.stateNode,!1)}catch(I){He(t,t.return,I)}break;case 22:case 23:t.memoizedState===null&&Ih(t,n);break;default:Ih(t,n)}}function Bh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:i0(a,r);break t;case 22:a.memoizedState===null&&Bh(a,r);break t;default:Bh(a,r)}}t=t.sibling}}function a0(t){var n=t.alternate;n!==null&&(t.alternate=null,a0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Re(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Je=null,jn=!1;function wi(t,n,a){for(a=a.child;a!==null;)s0(t,n,a),a=a.sibling}function s0(t,n,a){if(de&&typeof de.onCommitFiberUnmount=="function")try{de.onCommitFiberUnmount(ue,a)}catch{}switch(a.tag){case 26:Ie||An(a,n),wi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ie&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ie||An(a,n),Jo(a);var r=Je,u=jn;$a(a.type)&&(Je=a.stateNode,jn=!1),wi(t,n,a),uv(a.stateNode,a.type,a.memoizedProps),Je=r,jn=u;break;case 5:Ie||An(a,n),Jo(a);case 6:if(a.tag===6&&Jo(a),r=Je,u=jn,Je=null,wi(t,n,a),Je=r,jn=u,Je!==null)if(jn)try{(Je.nodeType===9?Je.body:Je.nodeName==="HTML"?Je.ownerDocument.body:Je).removeChild(a.stateNode),Oe=!0}catch(c){He(a,n,c)}else try{Je.removeChild(a.stateNode),Oe=!0}catch(c){He(a,n,c)}break;case 18:Je!==null&&(jn?(t=Je,W0(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Gr(t)):W0(Je,a.stateNode));break;case 4:r=Je,u=jn,Je=a.stateNode.containerInfo,jn=!0,wi(t,n,a),Je=r,jn=u;break;case 0:case 11:case 14:case 15:qa(2,a,n),Ie||qa(4,a,n),wi(t,n,a);break;case 1:Ie||(An(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Y_(a,n,r)),wi(t,n,a);break;case 21:wi(t,n,a);break;case 22:Ie=(r=Ie)||a.memoizedState!==null,wi(t,n,a),Ie=r;break;case 30:An(a,n),wi(t,n,a);break;case 7:Ie||An(a,n),wi(t,n,a);break;default:wi(t,n,a)}}function r0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Gr(t)}catch(a){He(n,n.return,a)}}}function o0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Gr(t)}catch(a){He(n,n.return,a)}}function EM(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new e0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new e0),n;default:throw Error(s(435,t.tag))}}function Ou(t,n){var a=EM(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=PM.bind(null,t,r);r.then(u,u)}})}function Fn(t,n,a){var r=n.deletions;if(r!==null)for(var u=0;u<r.length;u++){var c=r[u],g=t,E=n,I=E;t:for(;I!==null;){switch(I.tag){case 27:if($a(I.type)){Je=I.stateNode,jn=!1;break t}break;case 5:Je=I.stateNode,jn=!1;break t;case 3:case 4:Je=I.stateNode.containerInfo,jn=!0;break t}I=I.return}if(Je===null)throw Error(s(160));s0(g,E,c),Je=null,jn=!1,g=c.alternate,g!==null&&(g.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)l0(n,t,a),n=n.sibling}var Di=null;function l0(t,n,a){var r=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var g=r[c];g.ref.impl=g.nextImpl}Fn(n,t,a),Hn(t),u&4&&(qa(3,t,t.return),Qo(3,t),qa(5,t,t.return));break;case 1:Fn(n,t,a),Hn(t),u&512&&(Ie||r===null||An(r,r.return)),u&64&&xn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(c=Di,Fn(n,t,a),Hn(t),u&512&&(Ie||r===null||An(r,r.return)),u&4)if(u=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(xn)t.stateNode=Y0(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=c.ownerDocument||c;e:switch(n){case"title":r=u.getElementsByTagName("title")[0],(!r||r[jt]||r[$t]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=u.createElement(n),u.head.insertBefore(r,u.querySelector("head > title"))),Rn(r,n,a),r[$t]=t,ce(r),n=r;break t;case"link":if(c=mv("link","href",u).get(n+(a.href||""))){for(g=0;g<c.length;g++)if(r=c[g],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){c.splice(g,1);break e}}r=u.createElement(n),Rn(r,n,a),u.head.appendChild(r);break;case"meta":if(c=mv("meta","content",u).get(n+(a.content||""))){for(g=0;g<c.length;g++)if(r=c[g],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){c.splice(g,1);break e}}r=u.createElement(n),Rn(r,n,a),u.head.appendChild(r);break;default:throw Error(s(468,n))}r[$t]=t,ce(r),n=r}t.stateNode=n}else xn||Md(c,t.type,t.stateNode);else t.stateNode=pv(c,a,t.memoizedProps);else u!==a?(u===null?(n=r.stateNode,n===null||Ie||n.parentNode.removeChild(n)):u.count--,a===null?xn||Md(c,t.type,t.stateNode):pv(c,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Rh(t,t.memoizedProps,r.memoizedProps);break;case 27:Fn(n,t,a),Hn(t),u&512&&(Ie||r===null||An(r,r.return)),r!==null&&u&4&&Rh(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=Wi,Wi=!1,Fn(n,t,a),Wi=c,Hn(t),u&512&&(Ie||r===null||An(r,r.return)),t.flags&32){n=t.stateNode;try{ar(n,""),Oe=!0}catch(rt){He(t,t.return,rt)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,Rh(t,n,r!==null?r.memoizedProps:n)),u&1024&&(Ph=!0);break;case 6:if(Fn(n,t,a),Hn(t),u&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Oe=!0}catch(rt){He(t,t.return,rt)}}break;case 3:if(Oe=!1,Zu=null,c=Di,Di=ll(n.containerInfo),Fn(n,t,a),Di=c,Hn(t),u&4&&r!==null&&r.memoizedState.isDehydrated)try{Gr(n.containerInfo)}catch(rt){He(t,t.return,rt)}Ph&&(Ph=!1,u0(t)),Oe=!1;break;case 4:u=Wi,Wi=xn,r=wm(),c=Di,Di=ll(t.stateNode.containerInfo),Fn(n,t,a),Hn(t),Di=c,Oe&&$o&&(Lu=!0),Oe=r,Wi=u;break;case 12:Fn(n,t,a),Hn(t);break;case 31:Fn(n,t,a),Hn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Ou(t,n)));break;case 13:Fn(n,t,a),Hn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Iu=G()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Ou(t,n)));break;case 22:c=t.memoizedState!==null,g=r!==null&&r.memoizedState!==null;var E=xn,I=Ie,K=Wi;xn=E||c,Wi=K||c,Ie=I||g,Fn(n,t,a),Ie=I,Wi=K,xn=E,Hn(t),u&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||r===null||g||xn||Ie||(n=g||Ie,a=xn,r=Ie,xn=c||xn,Ie=n,ja(t,2),xn=a,Ie=r),!c&&Wi||Ih(t,c)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Ou(t,a))));break;case 19:Fn(n,t,a),Hn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Ou(t,n)));break;case 30:u&512&&(Ie||r===null||An(r,r.return)),u=wm(),c=$o,g=(a&335544064)===a,E=t.memoizedProps,$o=g&&la(E.default,E.update)!=="none",Fn(n,t,a),Hn(t),g&&r!==null&&Oe&&(t.flags|=4),$o=c,Oe=u;break;case 21:break;case 7:u&512&&(Ie||r===null||An(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Fn(n,t,a),Hn(t)}}function Hn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(j_(r)){a=r;break}r=r.return}r=null;for(var u=t.return;u!==null;){if(bh(u)){var c=u.stateNode;r===null?r=[c]:r.push(c)}if(Th(u))break;u=u.return}var g=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var E=a.stateNode,I=Ch(t);Cu(t,I,E,g);break;case 5:var K=a.stateNode;a.flags&32&&(ar(K,""),a.flags&=-33);var rt=Ch(t);Cu(t,rt,K,g);break;case 3:case 4:var gt=a.stateNode.containerInfo,j=Ch(t);wh(t,j,gt,g);break;default:throw Error(s(161))}}catch(nt){He(t,t.return,nt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function u0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;u0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Hr=!0,n.reset(),Hr=!1),t=t.sibling}}function Er(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)c0(n,t),n=n.sibling;else t0(n)}function c0(t,n){var a=t.alternate;if(a===null)Dh(t,!1);else switch(t.tag){case 3:if(zh=Zi=!1,K_(),Er(n,t),!Zi&&!Lu){if(t=qi,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var u=t[r+1];Q0(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),zh=!0}qi=null;break;case 5:Er(n,t);break;case 4:r=Zi,Zi=!1,Er(n,t),Zi&&(Lu=!0),Zi=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Dh(t,!1):Er(n,t));break;case 30:r=Zi,u=K_(),Zi=!1,Er(n,t),Zi&&(t.flags|=4);var c=t.memoizedProps,g=t.stateNode;n=oa(c,g),g=oa(a.memoizedProps,g);var E=la(c.default,c.update);E==="none"?n=!1:(c=a.memoizedState,a.memoizedState=null,a=t.child,qn=0,n=Oh(t,a,n,g,E,c,!0),qn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Dr(t,t.memoizedProps.onUpdate),qi=u):u!==null&&(u.push.apply(u,qi),qi=u),Zi=(t.flags&32)!==0?!0:r;break;default:Er(n,t)}}function Ki(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)n0(t,n.alternate,n),n=n.sibling}function ja(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:qa(4,a,a.return),ja(a,r);break;case 1:An(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&Y_(a,a.return,u),ja(a,r);break;case 27:(r&2)!==0&&uv(a.stateNode,a.type,a.memoizedProps);case 5:An(a,a.return),a.tag!==5&&a.tag!==27||Jo(a),ja(a,r);break;case 6:Jo(a);break;case 26:An(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Ie||u.parentNode.removeChild(u),ja(a,r);break;case 22:a.memoizedState===null&&ja(a,r);break;case 30:An(a,a.return),ja(a,r);break;case 7:An(a,a.return);default:ja(a,r)}t=t.sibling}}function Ui(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,u=t,c=n,g=c.flags,E=(a&1)!==0;switch(c.tag){case 0:case 11:case 15:Ui(u,c,a),Qo(4,c);break;case 1:if(Ui(u,c,a),r=c,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(rt){He(r,r.return,rt)}if(r=c,u=r.updateQueue,u!==null){var I=r.stateNode;try{var K=u.shared.hiddenCallbacks;if(K!==null)for(u.shared.hiddenCallbacks=null,u=0;u<K.length;u++)Lg(K[u],I)}catch(rt){He(r,r.return,rt)}}E&&g&64&&k_(c),Yi(c,c.return);break;case 27:(a&2)!==0&&W_(c);case 5:c.tag!==5&&c.tag!==27||q_(c),Ui(u,c,a),E&&r===null&&g&4&&Ah(c),Yi(c,c.return);break;case 6:q_(c);break;case 26:I=c.stateNode,c.memoizedState!==null||I===null||xn||Md(ll(I.ownerDocument),c.type,I),Ui(u,c,a),E&&r===null&&g&4&&Ah(c),Yi(c,c.return);break;case 12:Ui(u,c,a);break;case 31:Ui(u,c,a),E&&g&4&&r0(u,c);break;case 13:Ui(u,c,a),E&&g&4&&o0(u,c);break;case 22:c.memoizedState===null&&Ui(u,c,a),Yi(c,c.return);break;case 30:Ui(u,c,a),Yi(c,c.return);break;case 7:Yi(c,c.return);default:Ui(u,c,a)}n=n.sibling}}function Fh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Bo(a))}function Hh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Bo(t))}function Ei(t,n,a,r){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)f0(t,n,a,r),n=n.sibling;else u&&$_(n)}function f0(t,n,a,r){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Uu(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:Ei(t,n,a,r),c&2048&&Qo(9,n);break;case 1:Ei(t,n,a,r);break;case 3:Ei(t,n,a,r),u&&zh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Bo(c)));break;case 12:if(c&2048){Ei(t,n,a,r),c=n.stateNode;try{var g=n.memoizedProps,E=g.id,I=g.onPostCommit;typeof I=="function"&&I(E,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(K){He(n,n.return,K)}}else Ei(t,n,a,r);break;case 31:Ei(t,n,a,r);break;case 13:Ei(t,n,a,r);break;case 23:break;case 22:g=n.stateNode,E=n.alternate,n.memoizedState!==null?(u&&E!==null&&E.memoizedState===null&&Uu(E),g._visibility&2?Ei(t,n,a,r):tl(t,n)):(u&&E!==null&&E.memoizedState!==null&&Uu(n),g._visibility&2?Ei(t,n,a,r):(g._visibility|=2,Tr(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),c&2048&&Fh(E,n);break;case 24:Ei(t,n,a,r),c&2048&&Hh(n.alternate,n);break;case 30:u&&(c=n.alternate,c!==null&&(ji(c.child,!0),ji(n.child,!0))),Ei(t,n,a,r);break;default:Ei(t,n,a,r)}}function Tr(t,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,g=n,E=a,I=r,K=g.flags;switch(g.tag){case 0:case 11:case 15:Tr(c,g,E,I,u),Qo(8,g);break;case 23:break;case 22:var rt=g.stateNode;g.memoizedState!==null?rt._visibility&2?Tr(c,g,E,I,u):tl(c,g):(rt._visibility|=2,Tr(c,g,E,I,u)),u&&K&2048&&Fh(g.alternate,g);break;case 24:Tr(c,g,E,I,u),u&&K&2048&&Hh(g.alternate,g);break;default:Tr(c,g,E,I,u)}n=n.sibling}}function tl(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,u=r.flags;switch(r.tag){case 22:tl(a,r),u&2048&&Fh(r.alternate,r);break;case 24:tl(a,r),u&2048&&Hh(r.alternate,r);break;default:tl(a,r)}n=n.sibling}}var zs=8192;function Is(t,n,a){if(t.subtreeFlags&zs)for(t=t.child;t!==null;)h0(t,n,a),t=t.sibling}function h0(t,n,a){switch(t.tag){case 26:Is(t,n,a),t.flags&zs&&(t.memoizedState!==null?wE(a,Di,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&yv(a,t)));break;case 5:Is(t,n,a),t.flags&zs&&(t=t.stateNode,(n&335544128)===n&&yv(a,t));break;case 3:case 4:var r=Di;Di=ll(t.stateNode.containerInfo),Is(t,n,a),Di=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=zs,zs=16777216,Is(t,n,a),zs=r):Is(t,n,a));break;case 30:if((t.flags&zs)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var u=t.stateNode;u.paired=null,si===null&&(si=new Map),si.set(r,u)}Is(t,n,a);break;default:Is(t,n,a)}}function d0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function el(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Sn=r,m0(r,t)}d0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)p0(t),t=t.sibling}function p0(t){switch(t.tag){case 0:case 11:case 15:el(t),t.flags&2048&&qa(9,t,t.return);break;case 3:el(t);break;case 12:el(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Pu(t)):el(t);break;default:el(t)}}function Pu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Sn=r,m0(r,t)}d0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:qa(8,n,n.return),Pu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Pu(n));break;default:Pu(n)}t=t.sibling}}function m0(t,n){for(;Sn!==null;){var a=Sn;switch(a.tag){case 0:case 11:case 15:qa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Bo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Sn=r;else t:for(a=t;Sn!==null;){r=Sn;var u=r.sibling,c=r.return;if(a0(r),r===a){Sn=null;break t}if(u!==null){u.return=c,Sn=u;break t}Sn=c}}}var TM={getCacheForType:function(t){var n=En(on),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return En(on).controller.signal}},bM=typeof WeakMap=="function"?WeakMap:Map,Pe=0,We=null,Ee=null,be=0,Fe=0,ri=null,Wa=!1,br=!1,Gh=!1,_a=0,en=0,Za=0,Bs=0,zu=0,oi=0,Ar=0,nl=null,Wn=null,Vh=!1,Iu=0,g0=0,Bu=1/0,Fu=null,Ka=null,$e=0,Li=null,Fs=null,Qi=0,Xh=0,kh=null,_0=null,Rr=null,Cr=null,wr=null,il=0,Hu=null;function li(){return(Pe&2)!==0&&be!==0?be&-be:Ct.T!==null?td():Wt()}function v0(){if(oi===0)if((be&536870912)===0||xe){var t=xs;xs<<=1,(xs&3932160)===0&&(xs=262144),oi=t}else oi=536870912;return t=Tn.current,t!==null&&(t.flags|=32),oi}function Dr(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=J0(oa(t.memoizedProps,a))),Cr===null&&(Cr=[]),Cr.push(n.bind(null,r))}}function Zn(t,n,a){(t===We&&(Fe===2||Fe===9)||t.cancelPendingCommit!==null)&&(Ur(t,0),Qa(t,be,oi,!1)),C(t,a),((Pe&2)===0||t!==We)&&(t===We&&((Pe&2)===0&&(Bs|=a),en===4&&Qa(t,be,oi,!1)),Ji(t))}function y0(t,n,a){if((Pe&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ua(t,n),u=r?CM(t,n):qh(t,n,!0),c=r;do{if(u===0){br&&!r&&Qa(t,n,0,!1);break}else{if(a=t.current.alternate,c&&!AM(a)){u=qh(t,n,!1),c=!1;continue}if(u===2){if(c=n,t.errorRecoveryDisabledLanes&c)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){n=g;t:{var E=t;u=nl;var I=E.current.memoizedState.isDehydrated;if(I&&(Ur(E,g).flags|=256),g=qh(E,g,!1),g!==2&&g!==6){if(Gh&&!I){E.errorRecoveryDisabledLanes|=c,Bs|=c,u=4;break t}c=Wn,Wn=u,c!==null&&(Wn===null?Wn=c:Wn.push.apply(Wn,c))}u=g}if(c=!1,u!==2)continue}}if(u===1){Ur(t,0),Qa(t,n,0,!0);break}t:{switch(r=t,c=u,c){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Qa(r,n,oi,!Wa);break t;case 2:Wn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Iu+300-G(),10<u)){if(Qa(r,n,oi,!Wa),aa(r,0,!0)!==0)break t;Qi=n,r.timeoutHandle=fd(x0.bind(null,r,a,Wn,Fu,Vh,n,oi,Bs,Ar,Wa,c,"Throttled",-0,0),u);break t}x0(r,a,Wn,Fu,Vh,n,oi,Bs,Ar,Wa,c,null,-0,0)}}break}while(!0);Ji(t)}function x0(t,n,a,r,u,c,g,E,I,K,rt,gt,j,nt){t.timeoutHandle=-1;var Lt=n.subtreeFlags,kt=(c&335544064)===c;if(gt=null,(kt||Lt&8192||(Lt&16785408)===16785408)&&(gt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Vi},si=null,h0(n,c,gt),kt&&(Lt=gt,kt=t.containerInfo,kt=(kt.nodeType===9?kt:kt.ownerDocument).__reactViewTransition,kt!=null&&(Lt.count++,Lt.waitingForViewTransition=!0,Lt=fl.bind(Lt),kt.finished.then(Lt,Lt))),Lt=(c&62914560)===c?Iu-G():(c&4194048)===c?g0-G():0,Lt=DE(gt,Lt),Lt!==null)){Qi=c,t.cancelPendingCommit=Lt(C0.bind(null,t,n,c,a,r,u,g,E,I,K,rt,gt,null,j,nt)),Qa(t,c,g,!K);return}C0(t,n,c,a,r,u,g,E,I,K,rt,gt)}function AM(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],c=u.getSnapshot;u=u.value;try{if(!ii(c(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Qa(t,n,a,r){n=bo(t,n),n&=~zu,n&=~Bs,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var u=n;0<u;){var c=31-rn(u),g=1<<c;r[c]=-1,u&=~g}a!==0&&lt(t,a,n)}function Gu(){return(Pe&6)===0?(al(0),!1):!0}function Yh(){if(Ee!==null){if(Fe===0)var t=Ee.return;else t=Ee,fa=As=null,$f(t),_r=null,Go=0,t=Ee;for(;t!==null;)X_(t.alternate,t),t=t.return;Ee=null}}function Ur(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,KM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Qi=0,Yh(),We=t,Ee=a=ua(t.current,null),be=n,Fe=0,ri=null,Wa=!1,br=Ua(t,n),Gh=!1,Ar=oi=zu=Bs=Za=en=0,Wn=nl=null,Vh=!1,_a=bo(t,n),Zl(),a}function S0(t,n){fe=null,Ct.H=xu,n===gr||n===ru?(n=Cg(),Fe=3):n===Hf?(n=Cg(),Fe=4):Fe=n===ph?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ri=n,Ee===null&&(en=1,Su(t,yi(n,t.current)))}function M0(){var t=Tn.current;return t===null?!0:(be&4194048)===be?Un===null:(be&62914560)===be||(be&536870912)!==0?t===Un:!1}function E0(){var t=Ct.H;return Ct.H=xu,t===null?xu:t}function T0(){var t=Ct.A;return Ct.A=TM,t}function Vu(){en=4,Wa||(be&4194048)!==be&&Tn.current!==null||(br=!0),(Za&134217727)===0&&(Bs&134217727)===0||We===null||Qa(We,be,oi,!1)}function qh(t,n,a){var r=Pe;Pe|=2;var u=E0(),c=T0();(We!==t||be!==n)&&(Fu=null,Ur(t,n)),n=!1;var g=en;t:do try{if(Fe!==0&&Ee!==null){var E=Ee,I=ri;switch(Fe){case 8:Yh(),g=6;break t;case 3:case 2:case 9:case 6:Tn.current===null&&(n=!0);var K=Fe;if(Fe=0,ri=null,Lr(t,E,I,K),a&&br){g=0;break t}break;default:K=Fe,Fe=0,ri=null,Lr(t,E,I,K)}}RM(),g=en;break}catch(rt){S0(t,rt)}while(!0);return n&&t.shellSuspendCounter++,fa=As=null,Pe=r,Ct.H=u,Ct.A=c,Ee===null&&(We=null,be=0,Zl()),g}function RM(){for(;Ee!==null;)b0(Ee)}function CM(t,n){var a=Pe;Pe|=2;var r=E0(),u=T0();We!==t||be!==n?(Fu=null,Bu=G()+500,Ur(t,n)):br=Ua(t,n);t:do try{if(Fe!==0&&Ee!==null){n=Ee;var c=ri;e:switch(Fe){case 1:Fe=0,ri=null,Lr(t,n,c,1);break;case 2:case 9:if(Ag(c)){Fe=0,ri=null,A0(n);break}n=function(){Fe!==2&&Fe!==9||We!==t||(Fe=7),Ji(t)},c.then(n,n);break t;case 3:Fe=7;break t;case 4:Fe=5;break t;case 7:Ag(c)?(Fe=0,ri=null,A0(n)):(Fe=0,ri=null,Lr(t,n,c,7));break;case 5:var g=null;switch(Ee.tag){case 26:g=Ee.memoizedState;case 5:case 27:var E=Ee;if(g?_v(g):E.stateNode.complete){Fe=0,ri=null;var I=E.sibling;if(I!==null)Ee=I;else{var K=E.return;K!==null?(Ee=K,Xu(K)):Ee=null}break e}}Fe=0,ri=null,Lr(t,n,c,5);break;case 6:Fe=0,ri=null,Lr(t,n,c,6);break;case 8:Yh(),en=6;break t;default:throw Error(s(462))}}wM();break}catch(rt){S0(t,rt)}while(!0);return fa=As=null,Ct.H=r,Ct.A=u,Pe=a,Ee!==null?0:(We=null,be=0,Zl(),en)}function wM(){for(;Ee!==null&&!qt();)b0(Ee)}function b0(t){var n=G_(t.alternate,t,_a);t.memoizedProps=t.pendingProps,n===null?Xu(t):Ee=n}function A0(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=O_(a,n,n.pendingProps,n.type,void 0,be);break;case 11:n=O_(a,n,n.pendingProps,n.type.render,n.ref,be);break;case 5:$f(n);var r=n;r===yn&&(xe?(eu(r),r.tag===5&&r.stateNode!=null&&(Ze=r.stateNode)):(eu(r),xe=!0));default:X_(a,n),n=Ee=mg(n,_a),n=G_(a,n,_a)}t.memoizedProps=t.pendingProps,n===null?Xu(t):Ee=n}function Lr(t,n,a,r){fa=As=null,$f(n),_r=null,Go=0;var u=n.return;try{if(gM(t,u,n,a,be)){en=1,Su(t,yi(a,t.current)),Ee=null;return}}catch(c){if(u!==null)throw Ee=u,c;en=1,Su(t,yi(a,t.current)),Ee=null;return}n.flags&32768?(xe||r===1?t=!0:br||(be&536870912)!==0?t=!1:(Wa=t=!0,(r===2||r===9||r===3||r===6)&&(r=Tn.current,r!==null&&r.tag===13&&(r.flags|=16384))),R0(n,t)):Xu(n)}function Xu(t){var n=t;do{if((n.flags&32768)!==0){R0(n,Wa);return}t=n.return;var a=xM(n.alternate,n,_a);if(a!==null){Ee=a;return}if(n=n.sibling,n!==null){Ee=n;return}Ee=n=t}while(n!==null);en===0&&(en=5)}function R0(t,n){do{var a=SM(t.alternate,t);if(a!==null){a.flags&=32767,Ee=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Ee=t;return}Ee=t=a}while(t!==null);en=6,Ee=null}function C0(t,n,a,r,u,c,g,E,I,K,rt,gt){t.cancelPendingCommit=null;do ku();while($e!==0);if((Pe&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===We&&(Ee=We=null,be=0),Fs=n,Li=t,Qi=a,kh=u,_0=r,DM(t,n,a,g,E,I,gt)}}function DM(t,n,a,r,u,c,g){var E=n.lanes|n.childLanes;if(Xh=E,E|=Rf,J(t,a,E,r,u,c),Cr=null,(a&335544064)===a?(wr=aM(t),r=10262):(wr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,zM(Ut,function(){return Kh(),null})):(t.callbackNode=null,t.callbackPriority=0),wu=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Ct.T,Ct.T=null,u=Dt.p,Dt.p=2,c=Pe,Pe|=4;try{MM(t,n,a)}finally{Pe=c,Dt.p=u,Ct.T=r}}$e=1,wu?Rr=nE(g,t.containerInfo,wr,jh,Wh,LM,Zh,Kh,UM):(jh(),Wh(),Zh())}function UM(t){if($e!==0){var n=Li.onRecoverableError;n(t,{componentStack:null})}}function LM(){$e===3&&($e=0,c0(Fs,Li),$e=4)}function jh(){if($e===1){$e=0;var t=Li,n=Fs,a=Qi,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Ct.T,Ct.T=null;var u=Dt.p;Dt.p=2;var c=Pe;Pe|=4;try{$o=Lu=!1,l0(n,t,a),a=ld;var g=sg(t.containerInfo),E=a.focusedElem,I=a.selectionRange;if(g!==E&&E&&E.ownerDocument&&ag(E.ownerDocument.documentElement,E)){if(I!==null&&Mf(E)){var K=I.start,rt=I.end;if(rt===void 0&&(rt=K),"selectionStart"in E)E.selectionStart=K,E.selectionEnd=Math.min(rt,E.value.length);else{var gt=E.ownerDocument||document,j=gt&&gt.defaultView||window;if(j.getSelection){var nt=j.getSelection(),Lt=E.textContent.length,kt=Math.min(I.start,Lt),he=I.end===void 0?kt:Math.min(I.end,Lt);!nt.extend&&kt>he&&(g=he,he=kt,kt=g);var Z=ig(E,kt),V=ig(E,he);if(Z&&V&&(nt.rangeCount!==1||nt.anchorNode!==Z.node||nt.anchorOffset!==Z.offset||nt.focusNode!==V.node||nt.focusOffset!==V.offset)){var et=gt.createRange();et.setStart(Z.node,Z.offset),nt.removeAllRanges(),kt>he?(nt.addRange(et),nt.extend(V.node,V.offset)):(et.setEnd(V.node,V.offset),nt.addRange(et))}}}}for(gt=[],nt=E;nt=nt.parentNode;)nt.nodeType===1&&gt.push({element:nt,left:nt.scrollLeft,top:nt.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<gt.length;E++){var mt=gt[E];mt.element.scrollLeft=mt.left,mt.element.scrollTop=mt.top}}Hr=!!od,ld=od=null}finally{Pe=c,Dt.p=u,Ct.T=r}}t.current=n,$e=2}}function Wh(){if($e===2){$e=0;var t=Li,n=Fs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Ct.T,Ct.T=null;var r=Dt.p;Dt.p=2;var u=Pe;Pe|=4;try{n0(t,n.alternate,n)}finally{Pe=u,Dt.p=r,Ct.T=a}}$e=3}}function Zh(){if($e===4||$e===3){$e=0;var t=Rr;Rr=null,me();var n=Li,a=Fs,r=Qi,u=_0,c=(r&335544064)===r?10262:10256;if((a.subtreeFlags&c)!==0||(a.flags&c)!==0?$e=5:($e=0,Fs=Li=null,w0(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(Ka=null),Bt(r),a=a.stateNode,de&&typeof de.onCommitFiberRoot=="function")try{de.onCommitFiberRoot(ue,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=Ct.T,c=Dt.p,Dt.p=2,Ct.T=null;try{for(var g=n.onRecoverableError,E=0;E<u.length;E++){var I=u[E];g(I.value,{componentStack:I.stack})}}finally{Ct.T=a,Dt.p=c}}if(u=Cr,g=wr,wr=null,u!==null&&(Cr=null,g===null&&(g=[]),t!==null))for(I=0;I<u.length;I++)a=(0,u[I])(g),a!==void 0&&t.finished.finally(a);(Qi&3)!==0&&ku(),Ji(n),c=n.pendingLanes,(r&261930)!==0&&(c&42)!==0?n===Hu?il++:(il=0,Hu=n):(il=0,Hu=null),al(0)}}function w0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Bo(n)))}function ku(){return Rr!==null&&(Rr.skipTransition(),Rr=null),jh(),Wh(),Zh(),Kh()}function Kh(){if($e!==5)return!1;var t=Li,n=Xh;Xh=0;var a=Bt(Qi),r=Ct.T,u=Dt.p;try{Dt.p=32>a?32:a,Ct.T=null,a=kh,kh=null;var c=Li,g=Qi;if($e=0,Fs=Li=null,Qi=0,(Pe&6)!==0)throw Error(s(331));var E=Pe;if(Pe|=4,p0(c.current),f0(c,c.current,g,a),Pe=E,al(0,!1),de&&typeof de.onPostCommitFiberRoot=="function")try{de.onPostCommitFiberRoot(ue,c)}catch{}return!0}finally{Dt.p=u,Ct.T=r,w0(t,n)}}function D0(t,n,a){n=yi(a,n),n=dh(t.stateNode,n,2),t=Va(t,n,2),t!==null&&(C(t,2),Ji(t))}function He(t,n,a){if(t.tag===3)D0(t,t,a);else for(;n!==null;){if(n.tag===3){D0(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ka===null||!Ka.has(r))){t=yi(a,t),a=A_(2),r=Va(n,a,2),r!==null&&(R_(a,r,n,t),C(r,2),Ji(r));break}}n=n.return}}function Qh(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new bM;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(Gh=!0,u.add(a),t=NM.bind(null,t,n,a),n.then(t,t))}function NM(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,We===t&&(be&a)===a&&((en===4||en===3&&(be&62914560)===be&&300>G()-Iu)&&(Pe&2)===0?Ur(t,0):zu|=a,Ar===be&&(Ar=0)),Ji(t)}function U0(t,n){n===0&&(n=Il()),t=Es(t,n),t!==null&&(C(t,n),Ji(t))}function OM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),U0(t,a)}function PM(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),U0(t,a)}function zM(t,n){return xt(t,n)}var Nr=null,Or=null,Jh=!1,Yu=!1,$h=!1,Ja=0;function Ji(t){t!==Or&&t.next===null&&(Or===null?Nr=Or=t:Or=Or.next=t),Yu=!0,Jh||(Jh=!0,BM())}function al(t,n){if(!$h&&Yu){$h=!0;do for(var a=!1,r=Nr;r!==null;){if(t!==0){var u=r.pendingLanes;if(u===0)var c=0;else{var g=r.suspendedLanes,E=r.pingedLanes;c=(1<<31-rn(42|t)+1)-1,c&=u&~(g&~E),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(a=!0,P0(r,c))}else c=be,c=aa(r,r===We?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||Ua(r,c)||(a=!0,P0(r,c));r=r.next}while(a);$h=!1}}function IM(){L0()}function L0(){Yu=Jh=!1;var t=0;Ja!==0&&ZM()&&(t=Ja);for(var n=G(),a=null,r=Nr;r!==null;){var u=r.next,c=N0(r,n);c===0?(r.next=null,a===null?Nr=u:a.next=u,u===null&&(Or=a)):(a=r,(t!==0||(c&3)!==0)&&(Yu=!0)),r=u}$e!==0&&$e!==5||al(t),Ja!==0&&(Ja=0)}function N0(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,u=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var g=31-rn(c),E=1<<g,I=u[g];I===-1?((E&a)===0||(E&r)!==0)&&(u[g]=af(E,n)):I<=n&&(t.expiredLanes|=E),c&=~E}if(n=We,a=be,a=aa(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Fe===2||Fe===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&Qt(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ua(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&Qt(r),Bt(a)){case 2:case 8:a=dt;break;case 32:a=Ut;break;case 268435456:a=Jt;break;default:a=Ut}return r=O0.bind(null,t),a=xt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&Qt(r),t.callbackPriority=2,t.callbackNode=null,2}function O0(t,n){if($e!==0&&$e!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(ku()&&t.callbackNode!==a)return null;var r=be;return r=aa(t,t===We?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(y0(t,r,n),N0(t,G()),t.callbackNode!=null&&t.callbackNode===a?O0.bind(null,t):null)}function P0(t,n){if(ku())return null;y0(t,n,!0)}function BM(){QM(function(){(Pe&6)!==0?xt(ct,IM):L0()})}function td(){if(Ja===0){var t=ws;t===0&&(t=ys,ys<<=1,(ys&261888)===0&&(ys=256)),Ja=t}return Ja}function z0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Gl(t)}function FM(t,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var c=z0((u[Ft]||null).action),g=r.submitter;g&&(n=(n=g[Ft]||null)?z0(n.formAction):g.getAttribute("formAction"),n!==null&&(c=n,g=null));var E=new Yl("action","action",null,r,u);t.push({event:E,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Ja!==0){var I=new FormData(u,g);lh(a,{pending:!0,data:I,method:u.method,action:c},null,I)}}else typeof c=="function"&&(E.preventDefault(),I=new FormData(u,g),lh(a,{pending:!0,data:I,method:u.method,action:c},c,I))},currentTarget:u}]})}}for(var ed=0;ed<Af.length;ed++){var nd=Af[ed],HM=nd.toLowerCase(),GM=nd[0].toUpperCase()+nd.slice(1);Ci(HM,"on"+GM)}Ci(lg,"onAnimationEnd"),Ci(ug,"onAnimationIteration"),Ci(cg,"onAnimationStart"),Ci("dblclick","onDoubleClick"),Ci("focusin","onFocus"),Ci("focusout","onBlur"),Ci(KS,"onTransitionRun"),Ci(QS,"onTransitionStart"),Ci(JS,"onTransitionCancel"),Ci(fg,"onTransitionEnd"),zn("onMouseEnter",["mouseout","mouseover"]),zn("onMouseLeave",["mouseout","mouseover"]),zn("onPointerEnter",["pointerout","pointerover"]),zn("onPointerLeave",["pointerout","pointerover"]),Dn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Dn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Dn("onBeforeInput",["compositionend","keypress","textInput","paste"]),Dn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Dn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Dn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var sl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),VM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(sl));function I0(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],u=r.event;r=r.listeners;t:{var c=void 0;if(n)for(var g=r.length-1;0<=g;g--){var E=r[g],I=E.instance,K=E.currentTarget;if(E=E.listener,I!==c&&u.isPropagationStopped())break t;c=E,u.currentTarget=K;try{c(u)}catch(rt){Wl(rt)}u.currentTarget=null,c=I}else for(g=0;g<r.length;g++){if(E=r[g],I=E.instance,K=E.currentTarget,E=E.listener,I!==c&&u.isPropagationStopped())break t;c=E,u.currentTarget=K;try{c(u)}catch(rt){Wl(rt)}u.currentTarget=null,c=I}}}}function Te(t,n){var a=n[Be];a===void 0&&(a=n[Be]=new Set);var r=t+"__bubble";a.has(r)||(B0(n,t,2,!1),a.add(r))}function id(t,n,a){var r=0;n&&(r|=4),B0(a,t,r,n)}var qu="_reactListening"+Math.random().toString(36).slice(2);function ad(t){if(!t[qu]){t[qu]=!0,La.forEach(function(a){a!=="selectionchange"&&(VM.has(a)||id(a,!1,t),id(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[qu]||(n[qu]=!0,id("selectionchange",!1,n))}}function B0(t,n,a,r){switch(Rv(n)){case 2:var u=OE;break;case 8:u=PE;break;default:u=Td}a=u.bind(null,n,a,t),u=void 0,!hf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function sd(t,n,a,r,u){var c=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var g=r.tag;if(g===3||g===4){var E=r.stateNode.containerInfo;if(E===u)break;if(g===4)for(g=r.return;g!==null;){var I=g.tag;if((I===3||I===4)&&g.stateNode.containerInfo===u)return;g=g.return}for(;E!==null;){if(g=dn(E),g===null)return;if(I=g.tag,I===5||I===6||I===26||I===27){r=c=g;continue t}E=E.parentNode}}r=r.return}Bm(function(){var K=c,rt=cf(a),gt=[];t:{var j=hg.get(t);if(j!==void 0){var nt=Yl,Lt=t;switch(t){case"keypress":if(Xl(a)===0)break t;case"keydown":case"keyup":nt=AS;break;case"focusin":Lt="focus",nt=gf;break;case"focusout":Lt="blur",nt=gf;break;case"beforeblur":case"afterblur":nt=gf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":nt=Gm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":nt=pS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":nt=US;break;case lg:case ug:case cg:nt=_S;break;case fg:nt=NS;break;case"scroll":case"scrollend":nt=hS;break;case"wheel":nt=PS;break;case"copy":case"cut":case"paste":nt=yS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":nt=Xm;break;case"submit":nt=wS;break;case"toggle":case"beforetoggle":nt=IS}var kt=(n&4)!==0,he=!kt&&(t==="scroll"||t==="scrollend"),Z=kt?j!==null?j+"Capture":null:j;kt=[];for(var V=K,et;V!==null;){var mt=V;if(et=mt.stateNode,mt=mt.tag,mt!==5&&mt!==26&&mt!==27||et===null||Z===null||(mt=Ro(V,Z),mt!=null&&kt.push(rl(V,mt,et))),he)break;V=V.return}0<kt.length&&(j=new nt(j,Lt,null,a,rt),gt.push({event:j,listeners:kt}))}}if((n&7)===0){t:{if(nt=t==="mouseover"||t==="pointerover",j=t==="mouseout"||t==="pointerout",nt&&a!==uf&&(Lt=a.relatedTarget||a.fromElement)&&(dn(Lt)||Lt[ye]))break t;(j||nt)&&(Lt=rt.window===rt?rt:(nt=rt.ownerDocument)?nt.defaultView||nt.parentWindow:window,j?(nt=a.relatedTarget||a.toElement,j=K,nt=nt?dn(nt):null,nt!==null&&(he=f(nt),kt=nt.tag,nt!==he||kt!==5&&kt!==27&&kt!==6)&&(nt=null)):(j=null,nt=K),j!==nt&&(kt=Gm,mt="onMouseLeave",Z="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(kt=Xm,mt="onPointerLeave",Z="onPointerEnter",V="pointer"),he=j==null?Lt:pn(j),et=nt==null?Lt:pn(nt),Lt=new kt(mt,V+"leave",j,a,rt),Lt.target=he,Lt.relatedTarget=et,mt=null,dn(rt)===K&&(kt=new kt(Z,V+"enter",nt,a,rt),kt.target=et,kt.relatedTarget=he,mt=kt),he=mt,kt=j&&nt?O(j,nt,XM):null,j!==null&&F0(gt,Lt,j,kt,!1),nt!==null&&he!==null&&F0(gt,he,nt,kt,!0)))}t:{if(j=K?pn(K):window,nt=j.nodeName&&j.nodeName.toLowerCase(),nt==="select"||nt==="input"&&j.type==="file")var Xt=Qm;else if(Zm(j))if(Jm)Xt=jS;else{Xt=YS;var Ae=kS}else nt=j.nodeName,!nt||nt.toLowerCase()!=="input"||j.type!=="checkbox"&&j.type!=="radio"?K&&lf(K.elementType)&&(Xt=Qm):Xt=qS;if(Xt&&(Xt=Xt(t,K))){Km(gt,Xt,a,rt);break t}Ae&&Ae(t,j,K)}switch(Ae=K?pn(K):window,t){case"focusin":(Zm(Ae)||Ae.contentEditable==="true")&&(lr=Ae,Ef=K,Po=null);break;case"focusout":Po=Ef=lr=null;break;case"mousedown":Tf=!0;break;case"contextmenu":case"mouseup":case"dragend":Tf=!1,rg(gt,a,rt);break;case"selectionchange":if(ZS)break;case"keydown":case"keyup":rg(gt,a,rt)}var te;if(vf)t:{switch(t){case"compositionstart":var re="onCompositionStart";break t;case"compositionend":re="onCompositionEnd";break t;case"compositionupdate":re="onCompositionUpdate";break t}re=void 0}else or?jm(t,a)&&(re="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(re="onCompositionStart");re&&(km&&a.locale!=="ko"&&(or||re!=="onCompositionStart"?re==="onCompositionEnd"&&or&&(te=Fm()):(Na=rt,df="value"in Na?Na.value:Na.textContent,or=!0)),Ae=ju(K,re),0<Ae.length&&(re=new Vm(re,t,null,a,rt),gt.push({event:re,listeners:Ae}),te?re.data=te:(te=Wm(a),te!==null&&(re.data=te)))),(te=FS?HS(t,a):GS(t,a))&&(re=ju(K,"onBeforeInput"),0<re.length&&(Ae=new Vm("onBeforeInput","beforeinput",null,a,rt),gt.push({event:Ae,listeners:re}),Ae.data=te)),FM(gt,t,K,a,rt)}I0(gt,n)})}function rl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function ju(t,n){for(var a=n+"Capture",r=[];t!==null;){var u=t,c=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||c===null||(u=Ro(t,a),u!=null&&r.unshift(rl(t,u,c)),u=Ro(t,n),u!=null&&r.push(rl(t,u,c))),t.tag===3)return r;t=t.return}return[]}function XM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function F0(t,n,a,r,u){for(var c=n._reactName,g=[];a!==null&&a!==r;){var E=a,I=E.alternate,K=E.stateNode;if(E=E.tag,I!==null&&I===r)break;E!==5&&E!==26&&E!==27||K===null||(I=K,u?(K=Ro(a,c),K!=null&&g.unshift(rl(a,K,I))):u||(K=Ro(a,c),K!=null&&g.push(rl(a,K,I)))),a=a.return}g.length!==0&&t.push({event:n,listeners:g})}var kM=/\r\n?/g,YM=/\u0000|\uFFFD/g;function H0(t){return(typeof t=="string"?t:""+t).replace(kM,`
`).replace(YM,"")}function G0(t,n){return n=H0(n),H0(t)===n}function Ge(t,n,a,r,u,c){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||ar(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&ar(t,""+r);else return;break;case"className":Hl(t,"class",r);break;case"tabIndex":Hl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Hl(t,a,r);break;case"style":zm(t,r,c);return;case"data":if(n!=="object"){Hl(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Gl(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(a==="formAction"?(n!=="input"&&Ge(t,n,"name",u.name,u,null),Ge(t,n,"formEncType",u.formEncType,u,null),Ge(t,n,"formMethod",u.formMethod,u,null),Ge(t,n,"formTarget",u.formTarget,u,null)):(Ge(t,n,"encType",u.encType,u,null),Ge(t,n,"method",u.method,u,null),Ge(t,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Gl(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Vi);return;case"onScroll":r!=null&&Te("scroll",t);return;case"onScrollEnd":r!=null&&Te("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Gl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Te("beforetoggle",t),Te("toggle",t),Fl(t,"popover",r);break;case"xlinkActuate":sa(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":sa(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":sa(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":sa(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":sa(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":sa(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":sa(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":sa(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":sa(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Fl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=cS.get(a)||a,Fl(t,a,r);else return}Oe=!0}function rd(t,n,a,r,u,c){switch(a){case"style":zm(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")ar(t,r);else if(typeof r=="number"||typeof r=="bigint")ar(t,""+r);else return;break;case"onScroll":r!=null&&Te("scroll",t);return;case"onScrollEnd":r!=null&&Te("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Vi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Pn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),c=a.slice(2,u?a.length-7:void 0),n=t[Ft]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(c,n,u),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(c,r,u);break t}Oe=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Fl(t,a,r)}return}Oe=!0}function Rn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Te("error",t),Te("load",t);var r=!1,u=!1,c;for(c in a)if(a.hasOwnProperty(c)){var g=a[c];if(g!=null)switch(c){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ge(t,n,c,g,a,null)}}u&&Ge(t,n,"srcSet",a.srcSet,a,null),r&&Ge(t,n,"src",a.src,a,null);return;case"input":Te("invalid",t);var E=c=g=u=null,I=null,K=null;for(r in a)if(a.hasOwnProperty(r)){var rt=a[r];if(rt!=null)switch(r){case"name":u=rt;break;case"type":g=rt;break;case"checked":I=rt;break;case"defaultChecked":K=rt;break;case"value":c=rt;break;case"defaultValue":E=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(s(137,n));break;default:Ge(t,n,r,rt,a,null)}}Lm(t,c,E,I,K,g,u,!1);return;case"select":Te("invalid",t),r=g=c=null;for(u in a)if(a.hasOwnProperty(u)&&(E=a[u],E!=null))switch(u){case"value":c=E;break;case"defaultValue":g=E;break;case"multiple":r=E;default:Ge(t,n,u,E,a,null)}n=c,a=g,t.multiple=!!r,n!=null?ir(t,!!r,n,!1):a!=null&&ir(t,!!r,a,!0);return;case"textarea":Te("invalid",t),c=u=r=null;for(g in a)if(a.hasOwnProperty(g)&&(E=a[g],E!=null))switch(g){case"value":r=E;break;case"defaultValue":u=E;break;case"children":c=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(s(91));break;default:Ge(t,n,g,E,a,null)}Om(t,r,u,c);return;case"option":for(I in a)if(a.hasOwnProperty(I)&&(r=a[I],r!=null))switch(I){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Ge(t,n,I,r,a,null)}return;case"dialog":Te("beforetoggle",t),Te("toggle",t),Te("cancel",t),Te("close",t);break;case"iframe":case"object":Te("load",t);break;case"video":case"audio":for(r=0;r<sl.length;r++)Te(sl[r],t);break;case"image":Te("error",t),Te("load",t);break;case"details":Te("toggle",t);break;case"embed":case"source":case"link":Te("error",t),Te("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(K in a)if(a.hasOwnProperty(K)&&(r=a[K],r!=null))switch(K){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ge(t,n,K,r,a,null)}return;default:if(lf(n)){for(rt in a)a.hasOwnProperty(rt)&&(r=a[rt],r!==void 0&&rd(t,n,rt,r,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(r=a[E],r!=null&&Ge(t,n,E,r,a,null))}var qM={};function jM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,c=null,g=null,E=null,I=null,K=null,rt=null;for(nt in a){var gt=a[nt];if(a.hasOwnProperty(nt)&&gt!=null)switch(nt){case"checked":break;case"value":break;case"defaultValue":I=gt;default:r.hasOwnProperty(nt)||Ge(t,n,nt,null,r,gt)}}for(var j in r){var nt=r[j];if(gt=a[j],r.hasOwnProperty(j)&&(nt!=null||gt!=null))switch(j){case"type":nt!==gt&&(Oe=!0),c=nt;break;case"name":nt!==gt&&(Oe=!0),u=nt;break;case"checked":nt!==gt&&(Oe=!0),K=nt;break;case"defaultChecked":nt!==gt&&(Oe=!0),rt=nt;break;case"value":nt!==gt&&(Oe=!0),g=nt;break;case"defaultValue":nt!==gt&&(Oe=!0),E=nt;break;case"children":case"dangerouslySetInnerHTML":if(nt!=null)throw Error(s(137,n));break;default:nt!==gt&&Ge(t,n,j,nt,r,gt)}}rf(t,g,E,I,K,rt,c,u);return;case"select":nt=g=E=j=null;for(c in a)if(I=a[c],a.hasOwnProperty(c)&&I!=null)switch(c){case"value":break;case"multiple":nt=I;default:r.hasOwnProperty(c)||Ge(t,n,c,null,r,I)}for(u in r)if(c=r[u],I=a[u],r.hasOwnProperty(u)&&(c!=null||I!=null))switch(u){case"value":c!==I&&(Oe=!0),j=c;break;case"defaultValue":c!==I&&(Oe=!0),E=c;break;case"multiple":c!==I&&(Oe=!0),g=c;default:c!==I&&Ge(t,n,u,c,r,I)}n=E,a=g,r=nt,j!=null?ir(t,!!a,j,!1):!!r!=!!a&&(n!=null?ir(t,!!a,n,!0):ir(t,!!a,a?[]:"",!1));return;case"textarea":nt=j=null;for(E in a)if(u=a[E],a.hasOwnProperty(E)&&u!=null&&!r.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Ge(t,n,E,null,r,u)}for(g in r)if(u=r[g],c=a[g],r.hasOwnProperty(g)&&(u!=null||c!=null))switch(g){case"value":u!==c&&(Oe=!0),j=u;break;case"defaultValue":u!==c&&(Oe=!0),nt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==c&&Ge(t,n,g,u,r,c)}Nm(t,j,nt);return;case"option":for(var Lt in a)if(j=a[Lt],a.hasOwnProperty(Lt)&&j!=null&&!r.hasOwnProperty(Lt))switch(Lt){case"selected":t.selected=!1;break;default:Ge(t,n,Lt,null,r,j)}for(I in r)if(j=r[I],nt=a[I],r.hasOwnProperty(I)&&j!==nt&&(j!=null||nt!=null))switch(I){case"selected":j!==nt&&(Oe=!0),t.selected=j&&typeof j!="function"&&typeof j!="symbol";break;default:Ge(t,n,I,j,r,nt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var kt in a)j=a[kt],a.hasOwnProperty(kt)&&j!=null&&!r.hasOwnProperty(kt)&&Ge(t,n,kt,null,r,j);for(K in r)if(j=r[K],nt=a[K],r.hasOwnProperty(K)&&j!==nt&&(j!=null||nt!=null))switch(K){case"children":case"dangerouslySetInnerHTML":if(j!=null)throw Error(s(137,n));break;default:Ge(t,n,K,j,r,nt)}return;default:if(lf(n)){for(var he in a)j=a[he],a.hasOwnProperty(he)&&j!==void 0&&!r.hasOwnProperty(he)&&rd(t,n,he,void 0,r,j);for(rt in r)j=r[rt],nt=a[rt],!r.hasOwnProperty(rt)||j===nt||j===void 0&&nt===void 0||rd(t,n,rt,j,r,nt);return}}for(var Z in a)j=a[Z],a.hasOwnProperty(Z)&&j!=null&&!r.hasOwnProperty(Z)&&Ge(t,n,Z,null,r,j);for(gt in r)j=r[gt],nt=a[gt],!r.hasOwnProperty(gt)||j===nt||j==null&&nt==null||Ge(t,n,gt,j,r,nt)}function V0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function WM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],c=u.transferSize,g=u.initiatorType,E=u.duration;if(c&&E&&V0(g)){for(g=0,E=u.responseEnd,r+=1;r<a.length;r++){var I=a[r],K=I.startTime;if(K>E)break;var rt=I.transferSize,gt=I.initiatorType;rt&&V0(gt)&&(I=I.responseEnd,g+=rt*(I<E?1:(E-K)/(I-K)))}if(--r,n+=8*(c+g)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var od=null,ld=null;function ol(t){return t.nodeType===9?t:t.ownerDocument}function X0(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function k0(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Y0(t,n,a,r){return a=ol(a).createElement(t),a[$t]=r,a[Ft]=n,Rn(a,t,n),ce(a),a}function ud(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var cd=null;function ZM(){var t=window.event;return t&&t.type==="popstate"?t===cd?!1:(cd=t,!0):(cd=null,!1)}var fd=typeof setTimeout=="function"?setTimeout:void 0,KM=typeof clearTimeout=="function"?clearTimeout:void 0,q0=typeof Promise=="function"?Promise:void 0,j0=typeof requestAnimationFrame=="function"?requestAnimationFrame:fd,QM=typeof queueMicrotask=="function"?queueMicrotask:typeof q0<"u"?function(t){return q0.resolve(null).then(t).catch(JM)}:fd;function JM(t){setTimeout(function(){throw t})}function $a(t){return t==="head"}function W0(t,n){var a=n,r=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(u),Gr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")yd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,yd(a);for(var c=a.firstChild;c;){var g=c.nextSibling,E=c.nodeName;c[jt]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&c.rel.toLowerCase()==="stylesheet"||a.removeChild(c),c=g}}else a==="body"&&yd(t.ownerDocument.body);a=u}while(a);Gr(n)}function Z0(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function K0(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var u=r=0;u<n.length;u++){var c=n[u];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Q0(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function $M(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function hd(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return $M(n,a,t)}function tE(t){return t.documentElement.clientHeight}function eE(t){this.addEventListener("load",t),this.addEventListener("error",t)}function nE(t,n,a,r,u,c,g,E,I){var K=n.nodeType===9?n:n.ownerDocument;try{var rt=K.startViewTransition({update:function(){var j=K.defaultView,nt=j.navigation&&j.navigation.transition,Lt=K.fonts.status;r();var kt=[];if(Lt==="loaded"&&(tE(K),K.fonts.status==="loading"&&kt.push(K.fonts.ready)),Lt=kt.length,t!==null)for(var he=t.suspenseyImages,Z=0,V=0;V<he.length;V++){var et=he[V];if(!et.complete){var mt=et.getBoundingClientRect();if(0<mt.bottom&&0<mt.right&&mt.top<j.innerHeight&&mt.left<j.innerWidth){if(Z+=vv(et),Z>Ku){kt.length=Lt;break}et=new Promise(eE.bind(et)),kt.push(et)}}}if(0<kt.length)return j=Promise.race([Promise.all(kt),new Promise(function(Xt){return setTimeout(Xt,500)})]).then(u,u),(nt?Promise.allSettled([nt.finished,j]):j).then(c,c);if(u(),nt)return nt.finished.then(c,c);c()},types:a});K.__reactViewTransition=rt;var gt=[];return rt.ready.then(function(){for(var j=K.documentElement.getAnimations({subtree:!0}),nt=0;nt<j.length;nt++){var Lt=j[nt],kt=Lt.effect,he=kt.pseudoElement;if(he!=null&&he.startsWith("::view-transition")){gt.push(Lt),Lt=kt.getKeyframes();for(var Z=he=void 0,V=!0,et=0;et<Lt.length;et++){var mt=Lt[et],Xt=mt.width;if(he===void 0)he=Xt;else if(he!==Xt){V=!1;break}if(Xt=mt.height,Z===void 0)Z=Xt;else if(Z!==Xt){V=!1;break}delete mt.width,delete mt.height,mt.transform==="none"&&delete mt.transform}V&&he!==void 0&&Z!==void 0&&(kt.setKeyframes(Lt),V=getComputedStyle(kt.target,kt.pseudoElement),V.width!==he||V.height!==Z)&&(V=Lt[0],V.width=he,V.height=Z,V=Lt[Lt.length-1],V.width=he,V.height=Z,kt.setKeyframes(Lt))}}g()},function(j){K.__reactViewTransition===rt&&(K.__reactViewTransition=null);try{if(typeof j=="object"&&j!==null)switch(j.name){case"InvalidStateError":(j.message==="View transition was skipped because document visibility state is hidden."||j.message==="Skipping view transition because document visibility state has become hidden."||j.message==="Skipping view transition because viewport size changed."||j.message==="Transition was aborted because of invalid state")&&(j=null)}j!==null&&I(j)}finally{r(),u(),g()}}),rt.finished.finally(function(){for(var j=0;j<gt.length;j++)gt[j].cancel();K.__reactViewTransition===rt&&(K.__reactViewTransition=null),E()}),rt}catch{return r(),u(),g(),null}}function Hs(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Hs.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:L({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Hs.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],u=0;u<a.length;u++){var c=a[u].effect;c!==null&&c.target===t&&c.pseudoElement===n&&r.push(a[u])}return r},Hs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function J0(t){return{name:t,group:new Hs("group",t),imagePair:new Hs("image-pair",t),old:new Hs("old",t),new:new Hs("new",t)}}function ui(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ui.prototype.addEventListener=function(t,n,a){var r=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(tv(c,t,n,a)===-1){var g=this,E=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(E=function(I){g.removeEventListener(t,n,a),typeof n=="function"?n.call(this,I):n.handleEvent(I)}),r!==null&&(u=g.removeEventListener.bind(g,t,n,a),r.addEventListener("abort",u,{once:!0}),u=r.removeEventListener.bind(r,"abort",u)),r=Pr(a),c.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:E,cleanup:u}),m(this._fragmentFiber.child,!1,iE,t,E,r)}this._eventListeners=c}};function iE(t,n,a,r){return S(t).addEventListener(n,a,r),!1}ui.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=tv(r,t,n,a),n!==-1)){var u=r[n];a=u.attachedListener;var c=u.cleanup;u=Pr(u.optionsOrUseCapture),m(this._fragmentFiber.child,!1,aE,t,a,u),r.splice(n,1),c!==null&&c()}};function aE(t,n,a,r){return S(t).removeEventListener(n,a,r),!1}function Pr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function $0(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function tv(t,n,a,r){if(t.length===0)return-1;r=$0(r);for(var u=0;u<t.length;u++){var c=t[u];if(c.type===n&&c.listener===a&&$0(c.optionsOrUseCapture)===r)return u}return-1}ui.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var c=a[u];r.addEventListener(c.type,c.attachedListener,Pr(c.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(u=0;u<a.length;u++)c=a[u],r.removeEventListener(c.type,c.attachedListener,Pr(c.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},ui.prototype.focus=function(t){m(this._fragmentFiber.child,!0,ev,t,void 0,void 0)};function ev(t,n){return t.tag===6?!1:(t=S(t),gE(t,n))}ui.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,dd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!ev(n[a],t);a--);};function dd(t,n){return n.push(t),!1}ui.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=S(t),t=ol(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,sE,t,void 0,void 0))};function sE(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ui.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,rE,t,void 0,void 0)};function rE(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}ui.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,oE,t,void 0,void 0);for(var a=n=0;a<Ni.length;a++){var r=Ni[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Ni[n++]=r}Ni.length=n}};function oE(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var Ni=[],pd=!1;function lE(t,n,a){Ni.push({fragmentInstance:t,observer:n,instance:a}),pd||(pd=!0,_E(function(){pd=!1;var r=Ni;Ni=[];for(var u=0;u<r.length;u++){var c=r[u];c.observer.unobserve(c.instance)}}))}ui.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,uE,t,void 0,void 0),t};function uE(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}ui.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},ui.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,dd,a,void 0,void 0);var r=S(n);if(a.length===0){if(a=r,M(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=r=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=S(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),u=S(a[a.length-1]);var c=M(this._fragmentFiber)?n.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=n.compareDocumentPosition(t),E=u.compareDocumentPosition(t),I=g&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=r&&c&&g&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||c&&u===t||I||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!c&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||cE(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function cE(t,n,a,r,u){var c=dn(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){a=!0;break t}c=c.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=u.ownerDocument,u===c||u===c.documentElement||u===c.body;t:{for(c=n,n=x(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===a)&&(n=O(a,c,z),n===null?n=!1:(m(n,!0,P,c,a),c=y,y=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===r)&&(n=O(r,c,z),n===null?n=!1:(m(n,!0,U,c,r),c=y,B=y=null,n=c!==null)),n):!1}function nv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ui.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];m(this._fragmentFiber.child,!1,dd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=T(this._fragmentFiber);if(r=a?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=S(r),nv(t,a);return}if(r=S(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var u=n[r];u.tag===6?(u=S(u),nv(u,a)):S(u).scrollIntoView(t),r+=a?-1:1}};function fE(t,n){return t=S(t),iv(t,n),!1}function iv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function av(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.addEventListener(u.type,u.attachedListener,Pr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){for(var g=0,E=0;E<Ni.length;E++){var I=Ni[E];(I.fragmentInstance!==n||I.observer!==c||I.instance!==t)&&(Ni[g++]=I)}Ni.length=g,c.observe(t)}),iv(t,n))}function hE(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.removeEventListener(u.type,u.attachedListener,Pr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(c){typeof c.rootMargin=="string"?lE(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function md(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":md(a),Re(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function dE(t,n,a,r){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[jt])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=Ti(t.nextSibling),t===null)break}return null}function pE(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ti(t.nextSibling),t===null))return null;return t}function sv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ti(t.nextSibling),t===null))return null;return t}function gd(t){return t.data==="$?"||t.data==="$~"}function _d(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function mE(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Ti(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var vd=null;function rv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Ti(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function ov(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function gE(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function _E(t){j0(function(){j0(function(n){return t(n)})})}function lv(t,n,a){switch(n=ol(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function uv(t,n,a){for(var r in a){var u=a[r];a.hasOwnProperty(r)&&u!=null&&Ge(t,n,r,null,qM,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Vi&&(t.onclick=null),Re(t)}function yd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Re(t)}var bi=new Map,cv=new Set;function ll(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var va=Dt.d;Dt.d={f:vE,r:yE,D:xE,C:SE,L:ME,m:EE,X:bE,S:TE,M:AE};function vE(){var t=va.f(),n=Gu();return t||n}function yE(t){var n=ti(t);n!==null&&n.tag===5&&n.type==="form"?h_(n):va.r(t)}var zr=typeof document>"u"?null:document;function fv(t,n,a){var r=zr;if(r&&typeof n=="string"&&n){var u=_i(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),cv.has(u)||(cv.add(u),t={rel:t,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),Rn(n,"link",t),ce(n),r.head.appendChild(n)))}}function xE(t){va.D(t),fv("dns-prefetch",t,null)}function SE(t,n){va.C(t,n),fv("preconnect",t,n)}function ME(t,n,a){va.L(t,n,a);var r=zr;if(r&&t&&n){var u='link[rel="preload"][as="'+_i(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+_i(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+_i(a.imageSizes)+'"]')):u+='[href="'+_i(t)+'"]';var c=u;switch(n){case"style":c=Ir(t);break;case"script":c=Br(t)}if(!(bi.has(c)||(t=L({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),bi.set(c,t),r.querySelector(u)!==null||n==="style"&&r.querySelector(ul(c))||n==="script"&&r.querySelector(cl(c))))){var g=r.createElement("link");Rn(g,"link",t),n==="style"&&(g[kn]=!0,g.onload=g.onerror=function(){ei(g)}),ce(g),r.head.appendChild(g)}}}function EE(t,n){va.m(t,n);var a=zr;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+_i(r)+'"][href="'+_i(t)+'"]',c=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Br(t)}if(!bi.has(c)&&(t=L({rel:"modulepreload",href:t},n),bi.set(c,t),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(cl(c)))return}r=a.createElement("link"),Rn(r,"link",t),ce(r),a.head.appendChild(r)}}}function TE(t,n,a){va.S(t,n,a);var r=zr;if(r&&t){var u=gi(r).hoistableStyles,c=Ir(t);n=n||"default";var g=u.get(c);if(!g){var E={loading:0,preload:null};if(g=r.querySelector(ul(c)))E.loading=5;else{t=L({rel:"stylesheet",href:t,"data-precedence":n},a),(a=bi.get(c))&&xd(t,a);var I=g=r.createElement("link");ce(I),Rn(I,"link",t),I._p=new Promise(function(K,rt){I.onload=K,I.onerror=rt}),I.addEventListener("load",function(){E.loading|=1}),I.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Wu(g,n,r)}g={type:"stylesheet",instance:g,count:1,state:E},u.set(c,g)}}}function bE(t,n){va.X(t,n);var a=zr;if(a&&t){var r=gi(a).hoistableScripts,u=Br(t),c=r.get(u);c||(c=a.querySelector(cl(u)),c||(t=L({src:t,async:!0},n),(n=bi.get(u))&&Sd(t,n),c=a.createElement("script"),ce(c),Rn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(u,c))}}function AE(t,n){va.M(t,n);var a=zr;if(a&&t){var r=gi(a).hoistableScripts,u=Br(t),c=r.get(u);c||(c=a.querySelector(cl(u)),c||(t=L({src:t,async:!0,type:"module"},n),(n=bi.get(u))&&Sd(t,n),c=a.createElement("script"),ce(c),Rn(c,"link",t),a.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(u,c))}}function hv(t,n,a,r){var u=(u=N.current)?ll(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Ir(a.href),n=gi(u).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Ir(a.href);var c=gi(u).hoistableStyles,g=c.get(t);if(g||(u=u.ownerDocument||u,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,g),(c=u.querySelector(ul(t)))?c._p||(g.instance=c,g.state.loading=5):(c=bi.get(t),c||(c={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},bi.set(t,c)),RE(u,t,c,g.state))),n&&r===null)throw Error(s(528,""));return g}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Br(a),n=gi(u).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Ir(t){return'href="'+_i(t)+'"'}function ul(t){return'link[rel="stylesheet"]['+t+"]"}function dv(t){return L({},t,{"data-precedence":t.precedence,precedence:null})}function RE(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[kn]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[kn]=!0,n.onload=n.onerror=ei.bind(null,n),Rn(n,"link",a),ce(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Br(t){return'[src="'+_i(t)+'"]'}function cl(t){return"script[async]"+t}function pv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+_i(a.href)+'"]');if(r)return n.instance=r,ce(r),r;var u=L({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),ce(r),Rn(r,"style",u),Wu(r,a.precedence,t),n.instance=r;case"stylesheet":u=Ir(a.href);var c=t.querySelector(ul(u));if(c)return n.state.loading|=4,n.instance=c,ce(c),c;r=dv(a),(u=bi.get(u))&&xd(r,u),c=(t.ownerDocument||t).createElement("link"),ce(c);var g=c;return g._p=new Promise(function(E,I){g.onload=E,g.onerror=I}),Rn(c,"link",r),n.state.loading|=4,Wu(c,a.precedence,t),n.instance=c;case"script":return c=Br(a.src),(u=t.querySelector(cl(c)))?(n.instance=u,ce(u),u):(r=a,(u=bi.get(c))&&(r=L({},a),Sd(r,u)),t=t.ownerDocument||t,u=t.createElement("script"),ce(u),Rn(u,"link",r),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Wu(r,a.precedence,t));return n.instance}function Wu(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,c=u,g=0;g<r.length;g++){var E=r[g];if(E.dataset.precedence===n)c=E;else if(c!==u)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function xd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Sd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Zu=null;function mv(t,n,a){if(Zu===null){var r=new Map,u=Zu=new Map;u.set(a,r)}else u=Zu,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var c=a[u];if(!(c[jt]||c[$t]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var g=c.getAttribute(n)||"";g=t+g;var E=r.get(g);E?E.push(c):r.set(g,[c])}}return r}function Md(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function CE(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function gv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function _v(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function vv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function yv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=vv(n),t.suspenseyImages.push(n)),t=UE.bind(t),n.decode().then(t,t))}function wE(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Ir(r.href),c=n.querySelector(ul(u));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=fl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=c,ce(c);return}c=n.ownerDocument||n,r=dv(r),(u=bi.get(u))&&xd(r,u),c=c.createElement("link"),ce(c);var g=c;g._p=new Promise(function(E,I){g.onload=E,g.onerror=I}),Rn(c,"link",r),a.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=fl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Ku=0;function DE(t,n){return t.stylesheets&&t.count===0&&Ju(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&Ju(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&Ku===0&&(Ku=62500*WM());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Ju(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Ku?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function xv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Ju(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function fl(){this.count--,xv(this)}function UE(){this.imgCount--,xv(this)}var Qu=null;function Ju(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Qu=new Map,n.forEach(LE,t),Qu=null,fl.call(t))}function LE(t,n){if(!(n.state.loading&4)){var a=Qu.get(t);if(a)var r=a.get(null);else{a=new Map,Qu.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<u.length;c++){var g=u[c];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(a.set(g.dataset.precedence,g),r=g)}r&&a.set(null,r)}u=n.instance,g=u.getAttribute("data-precedence"),c=a.get(g)||r,c===r&&a.set(null,u),a.set(g,u),this.count++,r=fl.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),c?c.parentNode.insertBefore(u,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Fr={$$typeof:at,Provider:null,Consumer:null,_currentValue:Ce,_currentValue2:Ce,_threadCount:0};function NE(t,n,a,r,u,c,g,E,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ao(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ao(0),this.hiddenUpdates=Ao(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=c,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function Sv(t,n,a,r,u,c,g,E,I,K,rt,gt){return t=new NE(t,n,a,g,I,K,rt,gt,E),n=1,c===!0&&(n|=24),c=Yn(3,null,null,n),t.current=c,c.stateNode=t,n=If(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:r,isDehydrated:a,cache:n},Gf(c),t}function Mv(t){return t?(t=fr,t):fr}function Ev(t,n,a,r,u,c){u=Mv(u),r.context===null?r.context=u:r.pendingContext=u,r=Ga(n),r.payload={element:a},c=c===void 0?null:c,c!==null&&(r.callback=c),a=Va(t,r,n),a!==null&&(Zn(a,t,n),Vo(a,t,n))}function Tv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Ed(t,n){Tv(t,n),(t=t.alternate)&&Tv(t,n)}function bv(t){if(t.tag===13||t.tag===31){var n=Es(t,67108864);n!==null&&Zn(n,t,67108864),Ed(t,67108864)}}function Av(t){if(t.tag===13||t.tag===31){var n=li();n=Rt(n);var a=Es(t,n);a!==null&&Zn(a,t,n),Ed(t,n)}}var Hr=!0;function OE(t,n,a,r){var u=Ct.T;Ct.T=null;var c=Dt.p;try{Dt.p=2,Td(t,n,a,r)}finally{Dt.p=c,Ct.T=u}}function PE(t,n,a,r){var u=Ct.T;Ct.T=null;var c=Dt.p;try{Dt.p=8,Td(t,n,a,r)}finally{Dt.p=c,Ct.T=u}}function Td(t,n,a,r){if(Hr){var u=bd(r);if(u===null)sd(t,n,r,$u,a),Cv(t,r);else if(IE(u,t,n,a,r))r.stopPropagation();else if(Cv(t,r),n&4&&-1<zE.indexOf(t)){for(;u!==null;){var c=ti(u);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var g=Gi(c.pendingLanes);if(g!==0){var E=c;for(E.pendingLanes|=2,E.entangledLanes|=2;g;){var I=1<<31-rn(g);E.entanglements[1]|=I,g&=~I}Ji(c),(Pe&6)===0&&(Bu=G()+500,al(0))}}break;case 31:case 13:E=Es(c,2),E!==null&&Zn(E,c,2),Gu(),Ed(c,2)}if(c=bd(r),c===null&&sd(t,n,r,$u,a),c===u)break;u=c}u!==null&&r.stopPropagation()}else sd(t,n,r,null,a)}}function bd(t){return t=cf(t),Ad(t)}var $u=null;function Ad(t){if($u=null,t=dn(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return $u=t,null}function Rv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(At()){case ct:return 2;case dt:return 8;case Ut:case bt:return 32;case Jt:return 268435456;default:return 32}default:return 32}}var Rd=!1,ts=null,es=null,ns=null,hl=new Map,dl=new Map,is=[],zE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Cv(t,n){switch(t){case"focusin":case"focusout":ts=null;break;case"dragenter":case"dragleave":es=null;break;case"mouseover":case"mouseout":ns=null;break;case"pointerover":case"pointerout":hl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":dl.delete(n.pointerId)}}function pl(t,n,a,r,u,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:c,targetContainers:[u]},n!==null&&(n=ti(n),n!==null&&bv(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function IE(t,n,a,r,u){switch(n){case"focusin":return ts=pl(ts,t,n,a,r,u),!0;case"dragenter":return es=pl(es,t,n,a,r,u),!0;case"mouseover":return ns=pl(ns,t,n,a,r,u),!0;case"pointerover":var c=u.pointerId;return hl.set(c,pl(hl.get(c)||null,t,n,a,r,u)),!0;case"gotpointercapture":return c=u.pointerId,dl.set(c,pl(dl.get(c)||null,t,n,a,r,u)),!0}return!1}function wv(t){var n=dn(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Zt(t.priority,function(){Av(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Zt(t.priority,function(){Av(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function tc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=bd(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);uf=r,a.target.dispatchEvent(r),uf=null}else return n=ti(a),n!==null&&bv(n),t.blockedOn=a,!1;n.shift()}return!0}function Dv(t,n,a){tc(t)&&a.delete(n)}function BE(){Rd=!1,ts!==null&&tc(ts)&&(ts=null),es!==null&&tc(es)&&(es=null),ns!==null&&tc(ns)&&(ns=null),hl.forEach(Dv),dl.forEach(Dv)}function ec(t,n){t.blockedOn===n&&(t.blockedOn=null,Rd||(Rd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,BE)))}var nc=null;function Uv(t){nc!==t&&(nc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){nc===t&&(nc=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],u=t[n+2];if(typeof r!="function"){if(Ad(r||a)===null)continue;break}var c=ti(a);c!==null&&(t.splice(n,3),n-=3,lh(c,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function Gr(t){function n(I){return ec(I,t)}ts!==null&&ec(ts,t),es!==null&&ec(es,t),ns!==null&&ec(ns,t),hl.forEach(n),dl.forEach(n);for(var a=0;a<is.length;a++){var r=is[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<is.length&&(a=is[0],a.blockedOn===null);)wv(a),a.blockedOn===null&&is.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],c=a[r+1],g=u[Ft]||null;if(typeof c=="function")g||Uv(a);else if(g){var E=null;if(c&&c.hasAttribute("formAction")){if(u=c,g=c[Ft]||null)E=g.formAction;else if(Ad(u)!==null)continue}else E=g.action;typeof E=="function"?a[r+1]=E:(a.splice(r,3),r-=3),Uv(a)}}}function Lv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(g){return u=g})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Cd(t){this._internalRoot=t}ic.prototype.render=Cd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=li();Ev(a,r,t,n,null,null)},ic.prototype.unmount=Cd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Ev(t.current,2,null,t,null,null),Gu(),n[ye]=null}};function ic(t){this._internalRoot=t}ic.prototype.unstable_scheduleHydration=function(t){if(t){var n=Wt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<is.length&&n!==0&&n<is[a].priority;a++);is.splice(a,0,t),a===0&&wv(t)}};var Nv=e.version;if(Nv!=="19.3.1")throw Error(s(527,Nv,"19.3.1"));Dt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=_(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var FE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ct,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ac=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ac.isDisabled&&ac.supportsFiber)try{ue=ac.inject(FE),de=ac}catch{}}return gl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",u=M_,c=E_,g=T_;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(g=n.onRecoverableError)),n=Sv(t,1,!1,null,null,a,r,null,u,c,g,Lv),t[ye]=n.current,ad(t),new Cd(n)},gl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,u="",c=M_,g=E_,E=T_,I=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(c=a.onUncaughtError),a.onCaughtError!==void 0&&(g=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=Sv(t,1,!0,n,a??null,r,u,I,c,g,E,Lv),n.context=Mv(null),a=n.current,r=li(),r=Rt(r),u=Ga(r),u.callback=null,Va(a,u,r),a=r,n.current.lanes=a,C(n,a),Ji(n),t[ye]=n.current,ad(t),new ic(n)},gl.version="19.3.1",gl}var Xv;function ZE(){if(Xv)return Ud.exports;Xv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Ud.exports=WE(),Ud.exports}var KE=ZE();function Kc(){return Date.now().toString(36)+Math.random().toString(36).slice(2,8)}function fm(o,e,i){return`${o}|${e}|${i}`}function Ic(o,e){return o.name||`X${e+1}`}function Bc(o,e){return o.name||`Y${e+1}`}function fs(o,e){return o.name||`Z${e+1}`}function Pd(o,e,i){return Object.keys(o.cells).some(s=>s.split("|")[e]===i)}function hm(o,e,i){return Object.fromEntries(Object.entries(o).filter(([s])=>s.split("|")[e]!==i))}function gx(o){return{...o,rows:[...o.rows,{id:Kc()}]}}function _x(o){return{...o,columns:[...o.columns,{id:Kc(),name:""}]}}function wl(o){return{...o,layers:[...o.layers,{id:Kc(),name:""}]}}function QE(o,e){return{...o,rows:o.rows.filter(i=>i.id!==e),cells:hm(o.cells,0,e)}}function JE(o,e){return{...o,columns:o.columns.filter(i=>i.id!==e),cells:hm(o.cells,1,e)}}function $E(o,e){return{...o,layers:o.layers.filter(i=>i.id!==e),cells:hm(o.cells,2,e)}}function kv(o,e,i){return{...o,columns:o.columns.map(s=>s.id===e?{...s,name:i}:s)}}function tT(o,e,i){return{...o,axisNames:{...o.axisNames,[e]:i}}}function Yv(o,e,i){return{...o,rows:o.rows.map(s=>s.id===e?{...s,name:i}:s)}}function eT(o,e,i){return{...o,layers:o.layers.map(s=>s.id===e?{...s,name:i}:s)}}function vx(o,e,i){const{[e]:s,...l}=o.cells;return i!==""&&(l[e]=i),{...o,cells:l}}function qv(){let o={columns:[],rows:[],layers:[],cells:{}};for(let e=0;e<3;e++)o=wl(gx(_x(o)));return o}const yx="cubrix",Ul="tables",xx="cube",nT="main";let jv;const vp=new BroadcastChannel(yx);function iT(o){return vp.addEventListener("message",o),()=>vp.removeEventListener("message",o)}function Sx(){return jv??(jv=new Promise((o,e)=>{const i=indexedDB.open(yx,1);i.onupgradeneeded=()=>i.result.createObjectStore(Ul),i.onsuccess=()=>o(i.result),i.onerror=()=>e(i.error)})),jv}async function Wv(o){const e=await Sx();return new Promise((i,s)=>{const l=e.transaction(Ul).objectStore(Ul).get(o);l.onsuccess=()=>i(l.result),l.onerror=()=>s(l.error)})}function aT(o){var s;let e={columns:o.columns,rows:o.rows.map(({id:l})=>({id:l})),layers:[],cells:{}};e=wl(wl(wl(e)));const i=((s=e.layers[0])==null?void 0:s.id)??Kc();for(const l of o.rows)for(const[f,h]of Object.entries(l.cells))h!==""&&(e.cells[fm(l.id,f,i)]=h);return e}async function Zv(){const o=await Wv(xx);if(o)return o;const e=await Wv(nT);return e&&aT(e)}async function sT(o){const e=await Sx();return new Promise((i,s)=>{const l=e.transaction(Ul,"readwrite");l.objectStore(Ul).put(o,xx),l.oncomplete=()=>{vp.postMessage("saved"),i()},l.onabort=()=>s(l.error)})}const rT=[{axis:"x",title:"X축 →",hint:"예: 제품"},{axis:"y",title:"Y축 ↓",hint:"예: 지역"},{axis:"z",title:"Z축 ↗",hint:"예: 월"}];function Mx({table:o,onChange:e}){return ft.jsx("div",{className:"axis-names",children:rT.map(({axis:i,title:s,hint:l})=>{var f;return ft.jsxs("label",{className:`axis-${i}`,children:[ft.jsx("b",{children:s}),ft.jsx("input",{value:((f=o.axisNames)==null?void 0:f[i])??"",placeholder:l,onChange:h=>e(tT(o,i,h.target.value))})]},i)})})}const oT=60,lT=350,Kv=1.25,uT=200,cT=16;function fT(o,e){const i=ze.useRef(e);i.current=e,ze.useEffect(()=>{const s=o.current;if(!s)return;let l=0,f=0,h=0,d=0;function p(x){if(!x.ctrlKey)return;x.preventDefault();const M=performance.now();M-h>uT&&(l=0),h=M,!(M<f)&&(l+=x.deltaY*(x.deltaMode===WheelEvent.DOM_DELTA_PIXEL?1:cT),!(Math.abs(l)<oT)&&(i.current(l<0?1:-1),l=0,f=performance.now()+lT))}function _(x){const[M,T]=[x.touches[0],x.touches[1]];return Math.hypot(M.clientX-T.clientX,M.clientY-T.clientY)}function v(x){d=x.touches.length===2?_(x):0}function m(x){if(x.touches.length!==2||(x.preventDefault(),!d))return;const M=_(x)/d;M<Kv&&M>1/Kv||(i.current(M>1?1:-1),d=0)}return s.addEventListener("wheel",p,{passive:!1}),s.addEventListener("touchstart",v,{passive:!0}),s.addEventListener("touchmove",m,{passive:!1}),()=>{s.removeEventListener("wheel",p),s.removeEventListener("touchstart",v),s.removeEventListener("touchmove",m)}},[o])}const zd=-1,Id=-1,Qv=6;function hT({table:o,onChange:e}){var U;const i=ze.useRef(null),s=ze.useRef(""),[l,f]=ze.useState(""),h=Math.max(0,o.layers.findIndex(z=>z.id===l)),d=o.layers[h],p=o.layers.length,_=Array.from({length:Math.min(p-1-h,Qv)},(z,O)=>h+O+1),v=ze.useRef(null),m=ze.useRef(null),x=ze.useRef(void 0),[M,T]=ze.useState();function R(z){var F,D;const O=o.layers[h+z];if(!O)return;const L=document.activeElement;L instanceof HTMLElement&&((F=i.current)!=null&&F.contains(L))&&((D=m.current)!=null&&D.contains(L)&&(x.current=L.dataset.cell),L instanceof HTMLInputElement&&L.blur()),z===1&&S(),T(z===1?"in":"out"),f(O.id)}fT(v,R);function S(){const z=m.current;if(!z||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const O=z.cloneNode(!0);O.className="front ghost",O.inert=!0,O.setAttribute("aria-hidden","true"),O.querySelectorAll("[data-cell]").forEach(L=>L.removeAttribute("data-cell")),O.style.top=`${z.offsetTop}px`,O.style.left=`${z.offsetLeft}px`,z.parentElement.appendChild(O),O.animate([{transform:"scale(1)",opacity:1},{transform:"scale(1.35)",opacity:0}],{duration:300,easing:"ease-in"}).finished.finally(()=>O.remove())}ze.useEffect(()=>{var O,L;const z=x.current;z&&(x.current=void 0,(L=(O=i.current)==null?void 0:O.querySelector(`[data-cell="${z}"]`))==null||L.focus())},[d.id]);function y(z,O){var F;const L=(F=i.current)==null?void 0:F.querySelector(`[data-cell="${z}:${O}"]`);return L?(L.focus(),L.select(),!0):!1}function B(z,O,L,F){if(z.nativeEvent.isComposing||z.keyCode===229||z.altKey||z.ctrlKey||z.metaKey)return;if(z.key==="PageDown"||z.key==="PageUp"){z.preventDefault(),R(z.key==="PageDown"?1:-1);return}const D=z.currentTarget;let A=!1;if(z.key==="Escape")F(s.current);else if(z.key==="Tab")!z.shiftKey&&O!==zd&&L===o.columns.length-1&&(A=y(O+1,Id));else{if(z.shiftKey&&z.key!=="Enter")return;if(z.key==="Enter")A=y(O+(z.shiftKey?-1:1),L);else if(z.key==="ArrowUp")A=y(O-1,L);else if(z.key==="ArrowDown")A=y(O+1,L);else if(z.key==="ArrowLeft"||z.key==="ArrowRight"){const H=z.key==="ArrowLeft",{selectionStart:it,selectionEnd:X,value:q}=D,at=it===0&&X===q.length,k=it===X&&it===(H?0:q.length);(at||k)&&(A=y(O,L+(H?-1:1)))}}A&&z.preventDefault()}function P(z,O){return!z||window.confirm(`${O}의 내용이 삭제됩니다. 삭제할까요?`)}return ft.jsxs("div",{ref:i,children:[ft.jsx(Mx,{table:o,onChange:e}),ft.jsxs("div",{className:"layer-bar",children:[ft.jsxs("div",{className:"layer-list",role:"group","aria-label":"Z 선택",children:[o.layers.map((z,O)=>ft.jsx("button",{type:"button",className:"chip","aria-pressed":z.id===d.id,onClick:()=>f(z.id),children:fs(z,O)},z.id)),ft.jsx("button",{type:"button",className:"chip",onClick:()=>{const z=wl(o);e(z),f(z.layers[z.layers.length-1].id)},children:"+ Z"})]}),ft.jsxs("div",{className:"layer-tools",children:[ft.jsx("input",{"aria-label":"현재 Z 이름",placeholder:`Z${h+1} 이름`,value:d.name,onChange:z=>e(eT(o,d.id,z.target.value))}),ft.jsx("button",{type:"button",disabled:p===1,onClick:()=>{const z=fs(d,h);P(d.name!==""||Pd(o,2,d.id),z)&&e($E(o,d.id))},children:"Z 삭제"})]})]}),ft.jsxs("div",{className:"depth-bar",children:[ft.jsx("button",{type:"button",disabled:h===0,onClick:()=>R(-1),children:"− 이전"}),ft.jsxs("p",{"aria-live":"polite",children:[ft.jsx("span",{children:((U=o.axisNames)==null?void 0:U.z)||"Z"}),ft.jsx("strong",{children:fs(d,h)}),ft.jsxs("span",{children:[h+1," / ",p]})]}),ft.jsx("button",{type:"button",disabled:h===p-1,onClick:()=>R(1),children:"다음 +"}),ft.jsx("small",{children:"표 위에서 Ctrl+휠 또는 두 손가락으로 확대하면 다음 층으로 들어감"})]}),ft.jsx("div",{className:"table-scroll",ref:v,children:ft.jsxs("div",{className:"cube",style:{"--depth":Math.min(p-1,Qv)},children:[_.map((z,O)=>({layer:o.layers[z],layerIndex:z,depth:O+1})).reverse().map(({layer:z,layerIndex:O,depth:L})=>ft.jsx("button",{type:"button",className:"sheet",style:{"--level":L},"aria-label":`${fs(z,O)}을 앞으로`,tabIndex:-1,onClick:()=>f(z.id),children:ft.jsx("span",{children:fs(z,O)})},z.id)),ft.jsx("div",{ref:m,className:M?`front arrive-${M}`:"front",children:ft.jsxs("table",{children:[ft.jsx("thead",{children:ft.jsxs("tr",{children:[ft.jsx("th",{className:"row-head",scope:"col","aria-label":"Y 이름"}),o.columns.map((z,O)=>ft.jsx("th",{scope:"col",children:ft.jsxs("div",{className:"column-head",children:[ft.jsx("input",{"data-cell":`${zd}:${O}`,"aria-label":`X${O+1} 이름`,placeholder:`X${O+1}`,value:z.name,onFocus:()=>s.current=z.name,onChange:L=>e(kv(o,z.id,L.target.value)),onKeyDown:L=>B(L,zd,O,F=>e(kv(o,z.id,F)))}),ft.jsx("button",{type:"button",className:"remove","aria-label":`${Ic(z,O)} 삭제`,title:"X 삭제",disabled:o.columns.length===1,onClick:()=>{const L=z.name!==""||Pd(o,1,z.id);P(L,Ic(z,O))&&e(JE(o,z.id))},children:"×"})]})},z.id)),ft.jsx("th",{className:"add-column",children:ft.jsx("button",{type:"button","aria-label":"X 추가",title:"X 추가",onClick:()=>e(_x(o)),children:"+X"})})]})}),ft.jsx("tbody",{children:o.rows.map((z,O)=>ft.jsxs("tr",{children:[ft.jsx("th",{className:"row-head",scope:"row",children:ft.jsxs("div",{className:"column-head",children:[ft.jsx("input",{"data-cell":`${O}:${Id}`,"aria-label":`Y${O+1} 이름`,placeholder:`Y${O+1}`,value:z.name??"",onFocus:()=>s.current=z.name??"",onChange:L=>e(Yv(o,z.id,L.target.value)),onKeyDown:L=>B(L,O,Id,F=>e(Yv(o,z.id,F)))}),ft.jsx("button",{type:"button",className:"remove","aria-label":`${Bc(z,O)} 삭제`,title:"Y 삭제",disabled:o.rows.length===1,onClick:()=>{const L=!!z.name||Pd(o,0,z.id);P(L,Bc(z,O))&&e(QE(o,z.id))},children:"×"})]})}),o.columns.map((L,F)=>{const D=fm(z.id,L.id,d.id),A=o.cells[D]??"",H=it=>e(vx(o,D,it));return ft.jsx("td",{children:ft.jsx("input",{"data-cell":`${O}:${F}`,"aria-label":`${fs(d,h)} ${Bc(z,O)} ${Ic(L,F)}`,value:A,onFocus:()=>s.current=A,onChange:it=>H(it.target.value),onKeyDown:it=>B(it,O,F,H)})},`${d.id}:${L.id}`)}),ft.jsx("td",{className:"add-column"})]},z.id))})]})},d.id)]})}),ft.jsx("button",{type:"button",className:"add-row",onClick:()=>e(gx(o)),children:"+ Y"})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const dm="170",lo={ROTATE:0,DOLLY:1,PAN:2},ro={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},dT=0,Jv=1,pT=2,Ex=1,mT=2,Ta=3,gs=0,Jn=1,ba=2,ps=0,uo=1,$v=2,ty=3,ey=4,gT=5,Ws=100,_T=101,vT=102,yT=103,xT=104,ST=200,MT=201,ET=202,TT=203,yp=204,xp=205,bT=206,AT=207,RT=208,CT=209,wT=210,DT=211,UT=212,LT=213,NT=214,Sp=0,Mp=1,Ep=2,mo=3,Tp=4,bp=5,Ap=6,Rp=7,Tx=0,OT=1,PT=2,ms=0,zT=1,IT=2,BT=3,FT=4,HT=5,GT=6,VT=7,bx=300,go=301,_o=302,Cp=303,wp=304,Qc=306,Dp=1e3,Ks=1001,Up=1002,Fi=1003,XT=1004,sc=1005,ta=1006,Bd=1007,Qs=1008,Da=1009,Ax=1010,Rx=1011,Ll=1012,pm=1013,Js=1014,Aa=1015,Ol=1016,mm=1017,gm=1018,vo=1020,Cx=35902,wx=1021,Dx=1022,Bi=1023,Ux=1024,Lx=1025,co=1026,yo=1027,Nx=1028,_m=1029,Ox=1030,vm=1031,ym=1033,Fc=33776,Hc=33777,Gc=33778,Vc=33779,Lp=35840,Np=35841,Op=35842,Pp=35843,zp=36196,Ip=37492,Bp=37496,Fp=37808,Hp=37809,Gp=37810,Vp=37811,Xp=37812,kp=37813,Yp=37814,qp=37815,jp=37816,Wp=37817,Zp=37818,Kp=37819,Qp=37820,Jp=37821,Xc=36492,$p=36494,tm=36495,Px=36283,em=36284,nm=36285,im=36286,kT=3200,YT=3201,zx=0,qT=1,ds="",Qn="srgb",So="srgb-linear",Jc="linear",ke="srgb",Vr=7680,ny=519,jT=512,WT=513,ZT=514,Ix=515,KT=516,QT=517,JT=518,$T=519,am=35044,iy="300 es",Ra=2e3,Yc=2001;class er{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){if(this._listeners===void 0)return;const l=this._listeners[e];if(l!==void 0){const f=l.indexOf(i);f!==-1&&l.splice(f,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let f=0,h=l.length;f<h;f++)l[f].call(this,e);e.target=null}}}const Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ay=1234567;const fo=Math.PI/180,Nl=180/Math.PI;function Ca(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Ln[o&255]+Ln[o>>8&255]+Ln[o>>16&255]+Ln[o>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[i&63|128]+Ln[i>>8&255]+"-"+Ln[i>>16&255]+Ln[i>>24&255]+Ln[s&255]+Ln[s>>8&255]+Ln[s>>16&255]+Ln[s>>24&255]).toLowerCase()}function On(o,e,i){return Math.max(e,Math.min(i,o))}function xm(o,e){return(o%e+e)%e}function tb(o,e,i,s,l){return s+(o-e)*(l-s)/(i-e)}function eb(o,e,i){return o!==e?(i-o)/(e-o):0}function Dl(o,e,i){return(1-i)*o+i*e}function nb(o,e,i,s){return Dl(o,e,1-Math.exp(-i*s))}function ib(o,e=1){return e-Math.abs(xm(o,e*2)-e)}function ab(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function sb(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function rb(o,e){return o+Math.floor(Math.random()*(e-o+1))}function ob(o,e){return o+Math.random()*(e-o)}function lb(o){return o*(.5-Math.random())}function ub(o){o!==void 0&&(ay=o);let e=ay+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cb(o){return o*fo}function fb(o){return o*Nl}function hb(o){return(o&o-1)===0&&o!==0}function db(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function pb(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function mb(o,e,i,s,l){const f=Math.cos,h=Math.sin,d=f(i/2),p=h(i/2),_=f((e+s)/2),v=h((e+s)/2),m=f((e-s)/2),x=h((e-s)/2),M=f((s-e)/2),T=h((s-e)/2);switch(l){case"XYX":o.set(d*v,p*m,p*x,d*_);break;case"YZY":o.set(p*x,d*v,p*m,d*_);break;case"ZXZ":o.set(p*m,p*x,d*v,d*_);break;case"XZX":o.set(d*v,p*T,p*M,d*_);break;case"YXY":o.set(p*M,d*v,p*T,d*_);break;case"ZYZ":o.set(p*T,p*M,d*v,d*_);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function Ii(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Ve(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const sm={DEG2RAD:fo,RAD2DEG:Nl,generateUUID:Ca,clamp:On,euclideanModulo:xm,mapLinear:tb,inverseLerp:eb,lerp:Dl,damp:nb,pingpong:ib,smoothstep:ab,smootherstep:sb,randInt:rb,randFloat:ob,randFloatSpread:lb,seededRandom:ub,degToRad:cb,radToDeg:fb,isPowerOfTwo:hb,ceilPowerOfTwo:db,floorPowerOfTwo:pb,setQuaternionFromProperEuler:mb,normalize:Ve,denormalize:Ii};class ae{constructor(e=0,i=0){ae.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(On(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),f=this.x-e.x,h=this.y-e.y;return this.x=f*s-h*l+e.x,this.y=f*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class pe{constructor(e,i,s,l,f,h,d,p,_){pe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,h,d,p,_)}set(e,i,s,l,f,h,d,p,_){const v=this.elements;return v[0]=e,v[1]=l,v[2]=d,v[3]=i,v[4]=f,v[5]=p,v[6]=s,v[7]=h,v[8]=_,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,h=s[0],d=s[3],p=s[6],_=s[1],v=s[4],m=s[7],x=s[2],M=s[5],T=s[8],R=l[0],S=l[3],y=l[6],B=l[1],P=l[4],U=l[7],z=l[2],O=l[5],L=l[8];return f[0]=h*R+d*B+p*z,f[3]=h*S+d*P+p*O,f[6]=h*y+d*U+p*L,f[1]=_*R+v*B+m*z,f[4]=_*S+v*P+m*O,f[7]=_*y+v*U+m*L,f[2]=x*R+M*B+T*z,f[5]=x*S+M*P+T*O,f[8]=x*y+M*U+T*L,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],_=e[7],v=e[8];return i*h*v-i*d*_-s*f*v+s*d*p+l*f*_-l*h*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],_=e[7],v=e[8],m=v*h-d*_,x=d*p-v*f,M=_*f-h*p,T=i*m+s*x+l*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/T;return e[0]=m*R,e[1]=(l*_-v*s)*R,e[2]=(d*s-l*h)*R,e[3]=x*R,e[4]=(v*i-l*p)*R,e[5]=(l*f-d*i)*R,e[6]=M*R,e[7]=(s*p-_*i)*R,e[8]=(h*i-s*f)*R,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,f,h,d){const p=Math.cos(f),_=Math.sin(f);return this.set(s*p,s*_,-s*(p*h+_*d)+h+e,-l*_,l*p,-l*(-_*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Fd.makeScale(e,i)),this}rotate(e){return this.premultiply(Fd.makeRotation(-e)),this}translate(e,i){return this.premultiply(Fd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Fd=new pe;function Bx(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function qc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function gb(){const o=qc("canvas");return o.style.display="block",o}const sy={};function Al(o){o in sy||(sy[o]=!0,console.warn(o))}function _b(o,e,i){return new Promise(function(s,l){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:s()}}setTimeout(f,i)})}function vb(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function yb(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ne={enabled:!0,workingColorSpace:So,spaces:{},convert:function(o,e,i){return this.enabled===!1||e===i||!e||!i||(this.spaces[e].transfer===ke&&(o.r=wa(o.r),o.g=wa(o.g),o.b=wa(o.b)),this.spaces[e].primaries!==this.spaces[i].primaries&&(o.applyMatrix3(this.spaces[e].toXYZ),o.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===ke&&(o.r=ho(o.r),o.g=ho(o.g),o.b=ho(o.b))),o},fromWorkingColorSpace:function(o,e){return this.convert(o,this.workingColorSpace,e)},toWorkingColorSpace:function(o,e){return this.convert(o,e,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===ds?Jc:this.spaces[o].transfer},getLuminanceCoefficients:function(o,e=this.workingColorSpace){return o.fromArray(this.spaces[e].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,e,i){return o.copy(this.spaces[e].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}};function wa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ho(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}const ry=[.64,.33,.3,.6,.15,.06],oy=[.2126,.7152,.0722],ly=[.3127,.329],uy=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cy=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ne.define({[So]:{primaries:ry,whitePoint:ly,transfer:Jc,toXYZ:uy,fromXYZ:cy,luminanceCoefficients:oy,workingColorSpaceConfig:{unpackColorSpace:Qn},outputColorSpaceConfig:{drawingBufferColorSpace:Qn}},[Qn]:{primaries:ry,whitePoint:ly,transfer:ke,toXYZ:uy,fromXYZ:cy,luminanceCoefficients:oy,outputColorSpaceConfig:{drawingBufferColorSpace:Qn}}});let Xr;class xb{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Xr===void 0&&(Xr=qc("canvas")),Xr.width=e.width,Xr.height=e.height;const s=Xr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Xr}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=qc("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),f=l.data;for(let h=0;h<f.length;h++)f[h]=wa(f[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(wa(i[s]/255)*255):i[s]=wa(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Sb=0;class Fx{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sb++}),this.uuid=Ca(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let f;if(Array.isArray(l)){f=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?f.push(Hd(l[h].image)):f.push(Hd(l[h]))}else f=Hd(l);s.url=f}return i||(e.images[this.uuid]=s),s}}function Hd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?xb.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Mb=0;class Xn extends er{constructor(e=Xn.DEFAULT_IMAGE,i=Xn.DEFAULT_MAPPING,s=Ks,l=Ks,f=ta,h=Qs,d=Bi,p=Da,_=Xn.DEFAULT_ANISOTROPY,v=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mb++}),this.uuid=Ca(),this.name="",this.source=new Fx(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=f,this.minFilter=h,this.anisotropy=_,this.format=d,this.internalFormat=null,this.type=p,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Dp:e.x=e.x-Math.floor(e.x);break;case Ks:e.x=e.x<0?0:1;break;case Up:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Dp:e.y=e.y-Math.floor(e.y);break;case Ks:e.y=e.y<0?0:1;break;case Up:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=bx;Xn.DEFAULT_ANISOTROPY=1;class nn{constructor(e=0,i=0,s=0,l=1){nn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*f,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*f,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*f,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,f;const p=e.elements,_=p[0],v=p[4],m=p[8],x=p[1],M=p[5],T=p[9],R=p[2],S=p[6],y=p[10];if(Math.abs(v-x)<.01&&Math.abs(m-R)<.01&&Math.abs(T-S)<.01){if(Math.abs(v+x)<.1&&Math.abs(m+R)<.1&&Math.abs(T+S)<.1&&Math.abs(_+M+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const P=(_+1)/2,U=(M+1)/2,z=(y+1)/2,O=(v+x)/4,L=(m+R)/4,F=(T+S)/4;return P>U&&P>z?P<.01?(s=0,l=.707106781,f=.707106781):(s=Math.sqrt(P),l=O/s,f=L/s):U>z?U<.01?(s=.707106781,l=0,f=.707106781):(l=Math.sqrt(U),s=O/l,f=F/l):z<.01?(s=.707106781,l=.707106781,f=0):(f=Math.sqrt(z),s=L/f,l=F/f),this.set(s,l,f,i),this}let B=Math.sqrt((S-T)*(S-T)+(m-R)*(m-R)+(x-v)*(x-v));return Math.abs(B)<.001&&(B=1),this.x=(S-T)/B,this.y=(m-R)/B,this.z=(x-v)/B,this.w=Math.acos((_+M+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this.w=Math.max(e.w,Math.min(i.w,this.w)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this.w=Math.max(e,Math.min(i,this.w)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Eb extends er{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new nn(0,0,e,i),this.scissorTest=!1,this.viewport=new nn(0,0,e,i);const l={width:e,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ta,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const f=new Xn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);f.flipY=!1,f.generateMipmaps=s.generateMipmaps,f.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=f.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,f=this.textures.length;l<f;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,l=e.textures.length;s<l;s++)this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const i=Object.assign({},e.texture.image);return this.texture.source=new Fx(i),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $s extends Eb{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class Hx extends Xn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Fi,this.minFilter=Fi,this.wrapR=Ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Tb extends Xn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Fi,this.minFilter=Fi,this.wrapR=Ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class tr{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,f,h,d){let p=s[l+0],_=s[l+1],v=s[l+2],m=s[l+3];const x=f[h+0],M=f[h+1],T=f[h+2],R=f[h+3];if(d===0){e[i+0]=p,e[i+1]=_,e[i+2]=v,e[i+3]=m;return}if(d===1){e[i+0]=x,e[i+1]=M,e[i+2]=T,e[i+3]=R;return}if(m!==R||p!==x||_!==M||v!==T){let S=1-d;const y=p*x+_*M+v*T+m*R,B=y>=0?1:-1,P=1-y*y;if(P>Number.EPSILON){const z=Math.sqrt(P),O=Math.atan2(z,y*B);S=Math.sin(S*O)/z,d=Math.sin(d*O)/z}const U=d*B;if(p=p*S+x*U,_=_*S+M*U,v=v*S+T*U,m=m*S+R*U,S===1-d){const z=1/Math.sqrt(p*p+_*_+v*v+m*m);p*=z,_*=z,v*=z,m*=z}}e[i]=p,e[i+1]=_,e[i+2]=v,e[i+3]=m}static multiplyQuaternionsFlat(e,i,s,l,f,h){const d=s[l],p=s[l+1],_=s[l+2],v=s[l+3],m=f[h],x=f[h+1],M=f[h+2],T=f[h+3];return e[i]=d*T+v*m+p*M-_*x,e[i+1]=p*T+v*x+_*m-d*M,e[i+2]=_*T+v*M+d*x-p*m,e[i+3]=v*T-d*m-p*x-_*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,f=e._z,h=e._order,d=Math.cos,p=Math.sin,_=d(s/2),v=d(l/2),m=d(f/2),x=p(s/2),M=p(l/2),T=p(f/2);switch(h){case"XYZ":this._x=x*v*m+_*M*T,this._y=_*M*m-x*v*T,this._z=_*v*T+x*M*m,this._w=_*v*m-x*M*T;break;case"YXZ":this._x=x*v*m+_*M*T,this._y=_*M*m-x*v*T,this._z=_*v*T-x*M*m,this._w=_*v*m+x*M*T;break;case"ZXY":this._x=x*v*m-_*M*T,this._y=_*M*m+x*v*T,this._z=_*v*T+x*M*m,this._w=_*v*m-x*M*T;break;case"ZYX":this._x=x*v*m-_*M*T,this._y=_*M*m+x*v*T,this._z=_*v*T-x*M*m,this._w=_*v*m+x*M*T;break;case"YZX":this._x=x*v*m+_*M*T,this._y=_*M*m+x*v*T,this._z=_*v*T-x*M*m,this._w=_*v*m-x*M*T;break;case"XZY":this._x=x*v*m-_*M*T,this._y=_*M*m-x*v*T,this._z=_*v*T+x*M*m,this._w=_*v*m+x*M*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],f=i[8],h=i[1],d=i[5],p=i[9],_=i[2],v=i[6],m=i[10],x=s+d+m;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(v-p)*M,this._y=(f-_)*M,this._z=(h-l)*M}else if(s>d&&s>m){const M=2*Math.sqrt(1+s-d-m);this._w=(v-p)/M,this._x=.25*M,this._y=(l+h)/M,this._z=(f+_)/M}else if(d>m){const M=2*Math.sqrt(1+d-s-m);this._w=(f-_)/M,this._x=(l+h)/M,this._y=.25*M,this._z=(p+v)/M}else{const M=2*Math.sqrt(1+m-s-d);this._w=(h-l)/M,this._x=(f+_)/M,this._y=(p+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(On(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,f=e._z,h=e._w,d=i._x,p=i._y,_=i._z,v=i._w;return this._x=s*v+h*d+l*_-f*p,this._y=l*v+h*p+f*d-s*_,this._z=f*v+h*_+s*p-l*d,this._w=h*v-s*d-l*p-f*_,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,f=this._z,h=this._w;let d=h*e._w+s*e._x+l*e._y+f*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=l,this._z=f,this;const p=1-d*d;if(p<=Number.EPSILON){const M=1-i;return this._w=M*h+i*this._w,this._x=M*s+i*this._x,this._y=M*l+i*this._y,this._z=M*f+i*this._z,this.normalize(),this}const _=Math.sqrt(p),v=Math.atan2(_,d),m=Math.sin((1-i)*v)/_,x=Math.sin(i*v)/_;return this._w=h*m+this._w*x,this._x=s*m+this._x*x,this._y=l*m+this._y*x,this._z=f*m+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Y{constructor(e=0,i=0,s=0){Y.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(fy.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(fy.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[3]*s+f[6]*l,this.y=f[1]*i+f[4]*s+f[7]*l,this.z=f[2]*i+f[5]*s+f[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,f=e.elements,h=1/(f[3]*i+f[7]*s+f[11]*l+f[15]);return this.x=(f[0]*i+f[4]*s+f[8]*l+f[12])*h,this.y=(f[1]*i+f[5]*s+f[9]*l+f[13])*h,this.z=(f[2]*i+f[6]*s+f[10]*l+f[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,f=e.x,h=e.y,d=e.z,p=e.w,_=2*(h*l-d*s),v=2*(d*i-f*l),m=2*(f*s-h*i);return this.x=i+p*_+h*m-d*v,this.y=s+p*v+d*_-f*m,this.z=l+p*m+f*v-h*_,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,f=e.elements;return this.x=f[0]*i+f[4]*s+f[8]*l,this.y=f[1]*i+f[5]*s+f[9]*l,this.z=f[2]*i+f[6]*s+f[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Math.max(e.x,Math.min(i.x,this.x)),this.y=Math.max(e.y,Math.min(i.y,this.y)),this.z=Math.max(e.z,Math.min(i.z,this.z)),this}clampScalar(e,i){return this.x=Math.max(e,Math.min(i,this.x)),this.y=Math.max(e,Math.min(i,this.y)),this.z=Math.max(e,Math.min(i,this.z)),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(e,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,f=e.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-f*d,this.y=f*h-s*p,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Gd.copy(this).projectOnVector(e),this.sub(Gd)}reflect(e){return this.sub(Gd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(On(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Gd=new Y,fy=new tr;class Pl{constructor(e=new Y(1/0,1/0,1/0),i=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Oi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Oi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Oi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=f.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Oi):Oi.fromBufferAttribute(f,h),Oi.applyMatrix4(e.matrixWorld),this.expandByPoint(Oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),rc.copy(s.boundingBox)),rc.applyMatrix4(e.matrixWorld),this.union(rc)}const l=e.children;for(let f=0,h=l.length;f<h;f++)this.expandByObject(l[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Oi),Oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_l),oc.subVectors(this.max,_l),kr.subVectors(e.a,_l),Yr.subVectors(e.b,_l),qr.subVectors(e.c,_l),ss.subVectors(Yr,kr),rs.subVectors(qr,Yr),Gs.subVectors(kr,qr);let i=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Gs.z,Gs.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Gs.z,0,-Gs.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Gs.y,Gs.x,0];return!Vd(i,kr,Yr,qr,oc)||(i=[1,0,0,0,1,0,0,0,1],!Vd(i,kr,Yr,qr,oc))?!1:(lc.crossVectors(ss,rs),i=[lc.x,lc.y,lc.z],Vd(i,kr,Yr,qr,oc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ya[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ya[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ya[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ya[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ya[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ya[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ya[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ya[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ya),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ya=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Oi=new Y,rc=new Pl,kr=new Y,Yr=new Y,qr=new Y,ss=new Y,rs=new Y,Gs=new Y,_l=new Y,oc=new Y,lc=new Y,Vs=new Y;function Vd(o,e,i,s,l){for(let f=0,h=o.length-3;f<=h;f+=3){Vs.fromArray(o,f);const d=l.x*Math.abs(Vs.x)+l.y*Math.abs(Vs.y)+l.z*Math.abs(Vs.z),p=e.dot(Vs),_=i.dot(Vs),v=s.dot(Vs);if(Math.max(-Math.max(p,_,v),Math.min(p,_,v))>d)return!1}return!0}const bb=new Pl,vl=new Y,Xd=new Y;class $c{constructor(e=new Y,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):bb.setFromPoints(e).getCenter(s);let l=0;for(let f=0,h=e.length;f<h;f++)l=Math.max(l,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vl.subVectors(e,this.center);const i=vl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(vl,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vl.copy(e.center).add(Xd)),this.expandByPoint(vl.copy(e.center).sub(Xd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const xa=new Y,kd=new Y,uc=new Y,os=new Y,Yd=new Y,cc=new Y,qd=new Y;class tf{constructor(e=new Y,i=new Y(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=xa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(xa.copy(this.origin).addScaledVector(this.direction,i),xa.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){kd.copy(e).add(i).multiplyScalar(.5),uc.copy(i).sub(e).normalize(),os.copy(this.origin).sub(kd);const f=e.distanceTo(i)*.5,h=-this.direction.dot(uc),d=os.dot(this.direction),p=-os.dot(uc),_=os.lengthSq(),v=Math.abs(1-h*h);let m,x,M,T;if(v>0)if(m=h*p-d,x=h*d-p,T=f*v,m>=0)if(x>=-T)if(x<=T){const R=1/v;m*=R,x*=R,M=m*(m+h*x+2*d)+x*(h*m+x+2*p)+_}else x=f,m=Math.max(0,-(h*x+d)),M=-m*m+x*(x+2*p)+_;else x=-f,m=Math.max(0,-(h*x+d)),M=-m*m+x*(x+2*p)+_;else x<=-T?(m=Math.max(0,-(-h*f+d)),x=m>0?-f:Math.min(Math.max(-f,-p),f),M=-m*m+x*(x+2*p)+_):x<=T?(m=0,x=Math.min(Math.max(-f,-p),f),M=x*(x+2*p)+_):(m=Math.max(0,-(h*f+d)),x=m>0?f:Math.min(Math.max(-f,-p),f),M=-m*m+x*(x+2*p)+_);else x=h>0?-f:f,m=Math.max(0,-(h*x+d)),M=-m*m+x*(x+2*p)+_;return s&&s.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(kd).addScaledVector(uc,x),M}intersectSphere(e,i){xa.subVectors(e.center,this.origin);const s=xa.dot(this.direction),l=xa.dot(xa)-s*s,f=e.radius*e.radius;if(l>f)return null;const h=Math.sqrt(f-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,f,h,d,p;const _=1/this.direction.x,v=1/this.direction.y,m=1/this.direction.z,x=this.origin;return _>=0?(s=(e.min.x-x.x)*_,l=(e.max.x-x.x)*_):(s=(e.max.x-x.x)*_,l=(e.min.x-x.x)*_),v>=0?(f=(e.min.y-x.y)*v,h=(e.max.y-x.y)*v):(f=(e.max.y-x.y)*v,h=(e.min.y-x.y)*v),s>h||f>l||((f>s||isNaN(s))&&(s=f),(h<l||isNaN(l))&&(l=h),m>=0?(d=(e.min.z-x.z)*m,p=(e.max.z-x.z)*m):(d=(e.max.z-x.z)*m,p=(e.min.z-x.z)*m),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,xa)!==null}intersectTriangle(e,i,s,l,f){Yd.subVectors(i,e),cc.subVectors(s,e),qd.crossVectors(Yd,cc);let h=this.direction.dot(qd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;os.subVectors(this.origin,e);const p=d*this.direction.dot(cc.crossVectors(os,cc));if(p<0)return null;const _=d*this.direction.dot(Yd.cross(os));if(_<0||p+_>h)return null;const v=-d*os.dot(qd);return v<0?null:this.at(v/h,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qe{constructor(e,i,s,l,f,h,d,p,_,v,m,x,M,T,R,S){Qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,f,h,d,p,_,v,m,x,M,T,R,S)}set(e,i,s,l,f,h,d,p,_,v,m,x,M,T,R,S){const y=this.elements;return y[0]=e,y[4]=i,y[8]=s,y[12]=l,y[1]=f,y[5]=h,y[9]=d,y[13]=p,y[2]=_,y[6]=v,y[10]=m,y[14]=x,y[3]=M,y[7]=T,y[11]=R,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qe().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/jr.setFromMatrixColumn(e,0).length(),f=1/jr.setFromMatrixColumn(e,1).length(),h=1/jr.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*f,i[5]=s[5]*f,i[6]=s[6]*f,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,f=e.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),_=Math.sin(l),v=Math.cos(f),m=Math.sin(f);if(e.order==="XYZ"){const x=h*v,M=h*m,T=d*v,R=d*m;i[0]=p*v,i[4]=-p*m,i[8]=_,i[1]=M+T*_,i[5]=x-R*_,i[9]=-d*p,i[2]=R-x*_,i[6]=T+M*_,i[10]=h*p}else if(e.order==="YXZ"){const x=p*v,M=p*m,T=_*v,R=_*m;i[0]=x+R*d,i[4]=T*d-M,i[8]=h*_,i[1]=h*m,i[5]=h*v,i[9]=-d,i[2]=M*d-T,i[6]=R+x*d,i[10]=h*p}else if(e.order==="ZXY"){const x=p*v,M=p*m,T=_*v,R=_*m;i[0]=x-R*d,i[4]=-h*m,i[8]=T+M*d,i[1]=M+T*d,i[5]=h*v,i[9]=R-x*d,i[2]=-h*_,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const x=h*v,M=h*m,T=d*v,R=d*m;i[0]=p*v,i[4]=T*_-M,i[8]=x*_+R,i[1]=p*m,i[5]=R*_+x,i[9]=M*_-T,i[2]=-_,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const x=h*p,M=h*_,T=d*p,R=d*_;i[0]=p*v,i[4]=R-x*m,i[8]=T*m+M,i[1]=m,i[5]=h*v,i[9]=-d*v,i[2]=-_*v,i[6]=M*m+T,i[10]=x-R*m}else if(e.order==="XZY"){const x=h*p,M=h*_,T=d*p,R=d*_;i[0]=p*v,i[4]=-m,i[8]=_*v,i[1]=x*m+R,i[5]=h*v,i[9]=M*m-T,i[2]=T*m-M,i[6]=d*v,i[10]=R*m+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ab,e,Rb)}lookAt(e,i,s){const l=this.elements;return ci.subVectors(e,i),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),ls.crossVectors(s,ci),ls.lengthSq()===0&&(Math.abs(s.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),ls.crossVectors(s,ci)),ls.normalize(),fc.crossVectors(ci,ls),l[0]=ls.x,l[4]=fc.x,l[8]=ci.x,l[1]=ls.y,l[5]=fc.y,l[9]=ci.y,l[2]=ls.z,l[6]=fc.z,l[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,f=this.elements,h=s[0],d=s[4],p=s[8],_=s[12],v=s[1],m=s[5],x=s[9],M=s[13],T=s[2],R=s[6],S=s[10],y=s[14],B=s[3],P=s[7],U=s[11],z=s[15],O=l[0],L=l[4],F=l[8],D=l[12],A=l[1],H=l[5],it=l[9],X=l[13],q=l[2],at=l[6],k=l[10],ot=l[14],tt=l[3],Mt=l[7],Et=l[11],Gt=l[15];return f[0]=h*O+d*A+p*q+_*tt,f[4]=h*L+d*H+p*at+_*Mt,f[8]=h*F+d*it+p*k+_*Et,f[12]=h*D+d*X+p*ot+_*Gt,f[1]=v*O+m*A+x*q+M*tt,f[5]=v*L+m*H+x*at+M*Mt,f[9]=v*F+m*it+x*k+M*Et,f[13]=v*D+m*X+x*ot+M*Gt,f[2]=T*O+R*A+S*q+y*tt,f[6]=T*L+R*H+S*at+y*Mt,f[10]=T*F+R*it+S*k+y*Et,f[14]=T*D+R*X+S*ot+y*Gt,f[3]=B*O+P*A+U*q+z*tt,f[7]=B*L+P*H+U*at+z*Mt,f[11]=B*F+P*it+U*k+z*Et,f[15]=B*D+P*X+U*ot+z*Gt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],f=e[12],h=e[1],d=e[5],p=e[9],_=e[13],v=e[2],m=e[6],x=e[10],M=e[14],T=e[3],R=e[7],S=e[11],y=e[15];return T*(+f*p*m-l*_*m-f*d*x+s*_*x+l*d*M-s*p*M)+R*(+i*p*M-i*_*x+f*h*x-l*h*M+l*_*v-f*p*v)+S*(+i*_*m-i*d*M-f*h*m+s*h*M+f*d*v-s*_*v)+y*(-l*d*v-i*p*m+i*d*x+l*h*m-s*h*x+s*p*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],f=e[3],h=e[4],d=e[5],p=e[6],_=e[7],v=e[8],m=e[9],x=e[10],M=e[11],T=e[12],R=e[13],S=e[14],y=e[15],B=m*S*_-R*x*_+R*p*M-d*S*M-m*p*y+d*x*y,P=T*x*_-v*S*_-T*p*M+h*S*M+v*p*y-h*x*y,U=v*R*_-T*m*_+T*d*M-h*R*M-v*d*y+h*m*y,z=T*m*p-v*R*p-T*d*x+h*R*x+v*d*S-h*m*S,O=i*B+s*P+l*U+f*z;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/O;return e[0]=B*L,e[1]=(R*x*f-m*S*f-R*l*M+s*S*M+m*l*y-s*x*y)*L,e[2]=(d*S*f-R*p*f+R*l*_-s*S*_-d*l*y+s*p*y)*L,e[3]=(m*p*f-d*x*f-m*l*_+s*x*_+d*l*M-s*p*M)*L,e[4]=P*L,e[5]=(v*S*f-T*x*f+T*l*M-i*S*M-v*l*y+i*x*y)*L,e[6]=(T*p*f-h*S*f-T*l*_+i*S*_+h*l*y-i*p*y)*L,e[7]=(h*x*f-v*p*f+v*l*_-i*x*_-h*l*M+i*p*M)*L,e[8]=U*L,e[9]=(T*m*f-v*R*f-T*s*M+i*R*M+v*s*y-i*m*y)*L,e[10]=(h*R*f-T*d*f+T*s*_-i*R*_-h*s*y+i*d*y)*L,e[11]=(v*d*f-h*m*f-v*s*_+i*m*_+h*s*M-i*d*M)*L,e[12]=z*L,e[13]=(v*R*l-T*m*l+T*s*x-i*R*x-v*s*S+i*m*S)*L,e[14]=(T*d*l-h*R*l-T*s*p+i*R*p+h*s*S-i*d*S)*L,e[15]=(h*m*l-v*d*l+v*s*p-i*m*p-h*s*x+i*d*x)*L,this}scale(e){const i=this.elements,s=e.x,l=e.y,f=e.z;return i[0]*=s,i[4]*=l,i[8]*=f,i[1]*=s,i[5]*=l,i[9]*=f,i[2]*=s,i[6]*=l,i[10]*=f,i[3]*=s,i[7]*=l,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),f=1-s,h=e.x,d=e.y,p=e.z,_=f*h,v=f*d;return this.set(_*h+s,_*d-l*p,_*p+l*d,0,_*d+l*p,v*d+s,v*p-l*h,0,_*p-l*d,v*p+l*h,f*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,f,h){return this.set(1,s,f,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,f=i._x,h=i._y,d=i._z,p=i._w,_=f+f,v=h+h,m=d+d,x=f*_,M=f*v,T=f*m,R=h*v,S=h*m,y=d*m,B=p*_,P=p*v,U=p*m,z=s.x,O=s.y,L=s.z;return l[0]=(1-(R+y))*z,l[1]=(M+U)*z,l[2]=(T-P)*z,l[3]=0,l[4]=(M-U)*O,l[5]=(1-(x+y))*O,l[6]=(S+B)*O,l[7]=0,l[8]=(T+P)*L,l[9]=(S-B)*L,l[10]=(1-(x+R))*L,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let f=jr.set(l[0],l[1],l[2]).length();const h=jr.set(l[4],l[5],l[6]).length(),d=jr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(f=-f),e.x=l[12],e.y=l[13],e.z=l[14],Pi.copy(this);const _=1/f,v=1/h,m=1/d;return Pi.elements[0]*=_,Pi.elements[1]*=_,Pi.elements[2]*=_,Pi.elements[4]*=v,Pi.elements[5]*=v,Pi.elements[6]*=v,Pi.elements[8]*=m,Pi.elements[9]*=m,Pi.elements[10]*=m,i.setFromRotationMatrix(Pi),s.x=f,s.y=h,s.z=d,this}makePerspective(e,i,s,l,f,h,d=Ra){const p=this.elements,_=2*f/(i-e),v=2*f/(s-l),m=(i+e)/(i-e),x=(s+l)/(s-l);let M,T;if(d===Ra)M=-(h+f)/(h-f),T=-2*h*f/(h-f);else if(d===Yc)M=-h/(h-f),T=-h*f/(h-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=_,p[4]=0,p[8]=m,p[12]=0,p[1]=0,p[5]=v,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=T,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,f,h,d=Ra){const p=this.elements,_=1/(i-e),v=1/(s-l),m=1/(h-f),x=(i+e)*_,M=(s+l)*v;let T,R;if(d===Ra)T=(h+f)*m,R=-2*m;else if(d===Yc)T=f*m,R=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*_,p[4]=0,p[8]=0,p[12]=-x,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=R,p[14]=-T,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const jr=new Y,Pi=new Qe,Ab=new Y(0,0,0),Rb=new Y(1,1,1),ls=new Y,fc=new Y,ci=new Y,hy=new Qe,dy=new tr;class ea{constructor(e=0,i=0,s=0,l=ea.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,f=l[0],h=l[4],d=l[8],p=l[1],_=l[5],v=l[9],m=l[2],x=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(On(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-h,f)):(this._x=Math.atan2(x,_),this._z=0);break;case"YXZ":this._x=Math.asin(-On(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(p,_)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(On(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-m,M),this._z=Math.atan2(-h,_)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-On(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-h,_));break;case"YZX":this._z=Math.asin(On(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,_),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-On(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,_),this._y=Math.atan2(d,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return hy.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hy,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return dy.setFromEuler(this),this.setFromQuaternion(dy,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ea.DEFAULT_ORDER="XYZ";class Sm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Cb=0;const py=new Y,Wr=new tr,Sa=new Qe,hc=new Y,yl=new Y,wb=new Y,Db=new tr,my=new Y(1,0,0),gy=new Y(0,1,0),_y=new Y(0,0,1),vy={type:"added"},Ub={type:"removed"},Zr={type:"childadded",child:null},jd={type:"childremoved",child:null};class hn extends er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cb++}),this.uuid=Ca(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=hn.DEFAULT_UP.clone();const e=new Y,i=new ea,s=new tr,l=new Y(1,1,1);function f(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(f),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Qe},normalMatrix:{value:new pe}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=hn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Wr.setFromAxisAngle(e,i),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(e,i){return Wr.setFromAxisAngle(e,i),this.quaternion.premultiply(Wr),this}rotateX(e){return this.rotateOnAxis(my,e)}rotateY(e){return this.rotateOnAxis(gy,e)}rotateZ(e){return this.rotateOnAxis(_y,e)}translateOnAxis(e,i){return py.copy(e).applyQuaternion(this.quaternion),this.position.add(py.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(my,e)}translateY(e){return this.translateOnAxis(gy,e)}translateZ(e){return this.translateOnAxis(_y,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sa.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?hc.copy(e):hc.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),yl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sa.lookAt(yl,hc,this.up):Sa.lookAt(hc,yl,this.up),this.quaternion.setFromRotationMatrix(Sa),l&&(Sa.extractRotation(l.matrixWorld),Wr.setFromRotationMatrix(Sa),this.quaternion.premultiply(Wr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vy),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(Ub),jd.child=e,this.dispatchEvent(jd),jd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sa.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vy),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yl,e,wb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yl,Db,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let f=0,h=l.length;f<h;f++)l[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function f(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=f(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let _=0,v=p.length;_<v;_++){const m=p[_];f(e.shapes,m)}else f(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,_=this.material.length;p<_;p++)d.push(f(e.materials,this.material[p]));l.material=d}else l.material=f(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(f(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),_=h(e.textures),v=h(e.images),m=h(e.shapes),x=h(e.skeletons),M=h(e.animations),T=h(e.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),_.length>0&&(s.textures=_),v.length>0&&(s.images=v),m.length>0&&(s.shapes=m),x.length>0&&(s.skeletons=x),M.length>0&&(s.animations=M),T.length>0&&(s.nodes=T)}return s.object=l,s;function h(d){const p=[];for(const _ in d){const v=d[_];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}hn.DEFAULT_UP=new Y(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const zi=new Y,Ma=new Y,Wd=new Y,Ea=new Y,Kr=new Y,Qr=new Y,yy=new Y,Zd=new Y,Kd=new Y,Qd=new Y,Jd=new nn,$d=new nn,tp=new nn;class pi{constructor(e=new Y,i=new Y,s=new Y){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),zi.subVectors(e,i),l.cross(zi);const f=l.lengthSq();return f>0?l.multiplyScalar(1/Math.sqrt(f)):l.set(0,0,0)}static getBarycoord(e,i,s,l,f){zi.subVectors(l,i),Ma.subVectors(s,i),Wd.subVectors(e,i);const h=zi.dot(zi),d=zi.dot(Ma),p=zi.dot(Wd),_=Ma.dot(Ma),v=Ma.dot(Wd),m=h*_-d*d;if(m===0)return f.set(0,0,0),null;const x=1/m,M=(_*p-d*v)*x,T=(h*v-d*p)*x;return f.set(1-M-T,T,M)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,Ea)===null?!1:Ea.x>=0&&Ea.y>=0&&Ea.x+Ea.y<=1}static getInterpolation(e,i,s,l,f,h,d,p){return this.getBarycoord(e,i,s,l,Ea)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,Ea.x),p.addScaledVector(h,Ea.y),p.addScaledVector(d,Ea.z),p)}static getInterpolatedAttribute(e,i,s,l,f,h){return Jd.setScalar(0),$d.setScalar(0),tp.setScalar(0),Jd.fromBufferAttribute(e,i),$d.fromBufferAttribute(e,s),tp.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(Jd,f.x),h.addScaledVector($d,f.y),h.addScaledVector(tp,f.z),h}static isFrontFacing(e,i,s,l){return zi.subVectors(s,i),Ma.subVectors(e,i),zi.cross(Ma).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zi.subVectors(this.c,this.b),Ma.subVectors(this.a,this.b),zi.cross(Ma).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return pi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,f){return pi.getInterpolation(e,this.a,this.b,this.c,i,s,l,f)}containsPoint(e){return pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,f=this.c;let h,d;Kr.subVectors(l,s),Qr.subVectors(f,s),Zd.subVectors(e,s);const p=Kr.dot(Zd),_=Qr.dot(Zd);if(p<=0&&_<=0)return i.copy(s);Kd.subVectors(e,l);const v=Kr.dot(Kd),m=Qr.dot(Kd);if(v>=0&&m<=v)return i.copy(l);const x=p*m-v*_;if(x<=0&&p>=0&&v<=0)return h=p/(p-v),i.copy(s).addScaledVector(Kr,h);Qd.subVectors(e,f);const M=Kr.dot(Qd),T=Qr.dot(Qd);if(T>=0&&M<=T)return i.copy(f);const R=M*_-p*T;if(R<=0&&_>=0&&T<=0)return d=_/(_-T),i.copy(s).addScaledVector(Qr,d);const S=v*T-M*m;if(S<=0&&m-v>=0&&M-T>=0)return yy.subVectors(f,l),d=(m-v)/(m-v+(M-T)),i.copy(l).addScaledVector(yy,d);const y=1/(S+R+x);return h=R*y,d=x*y,i.copy(s).addScaledVector(Kr,h).addScaledVector(Qr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Gx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},dc={h:0,s:0,l:0};function ep(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Me{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Qn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ne.toWorkingColorSpace(this,i),this}setRGB(e,i,s,l=Ne.workingColorSpace){return this.r=e,this.g=i,this.b=s,Ne.toWorkingColorSpace(this,l),this}setHSL(e,i,s,l=Ne.workingColorSpace){if(e=xm(e,1),i=On(i,0,1),s=On(s,0,1),i===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+i):s+i-s*i,h=2*s-f;this.r=ep(h,f,e+1/3),this.g=ep(h,f,e),this.b=ep(h,f,e-1/3)}return Ne.toWorkingColorSpace(this,l),this}setStyle(e,i=Qn){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=l[1],h=f.length;if(h===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Qn){const s=Gx[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wa(e.r),this.g=wa(e.g),this.b=wa(e.b),this}copyLinearToSRGB(e){return this.r=ho(e.r),this.g=ho(e.g),this.b=ho(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qn){return Ne.fromWorkingColorSpace(Nn.copy(this),e),Math.round(On(Nn.r*255,0,255))*65536+Math.round(On(Nn.g*255,0,255))*256+Math.round(On(Nn.b*255,0,255))}getHexString(e=Qn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Ne.workingColorSpace){Ne.fromWorkingColorSpace(Nn.copy(this),i);const s=Nn.r,l=Nn.g,f=Nn.b,h=Math.max(s,l,f),d=Math.min(s,l,f);let p,_;const v=(d+h)/2;if(d===h)p=0,_=0;else{const m=h-d;switch(_=v<=.5?m/(h+d):m/(2-h-d),h){case s:p=(l-f)/m+(l<f?6:0);break;case l:p=(f-s)/m+2;break;case f:p=(s-l)/m+4;break}p/=6}return e.h=p,e.s=_,e.l=v,e}getRGB(e,i=Ne.workingColorSpace){return Ne.fromWorkingColorSpace(Nn.copy(this),i),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=Qn){Ne.fromWorkingColorSpace(Nn.copy(this),e);const i=Nn.r,s=Nn.g,l=Nn.b;return e!==Qn?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(us),this.setHSL(us.h+e,us.s+i,us.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(us),e.getHSL(dc);const s=Dl(us.h,dc.h,i),l=Dl(us.s,dc.s,i),f=Dl(us.l,dc.l,i);return this.setHSL(s,l,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,f=e.elements;return this.r=f[0]*i+f[3]*s+f[6]*l,this.g=f[1]*i+f[4]*s+f[7]*l,this.b=f[2]*i+f[5]*s+f[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nn=new Me;Me.NAMES=Gx;let Lb=0;class nr extends er{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lb++}),this.uuid=Ca(),this.name="",this.blending=uo,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yp,this.blendDst=xp,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ny,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vr,this.stencilZFail=Vr,this.stencilZPass=Vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==uo&&(s.blending=this.blending),this.side!==gs&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==yp&&(s.blendSrc=this.blendSrc),this.blendDst!==xp&&(s.blendDst=this.blendDst),this.blendEquation!==Ws&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==mo&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ny&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Vr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Vr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(f){const h=[];for(const d in f){const p=f[d];delete p.metadata,h.push(p)}return h}if(i){const f=l(e.textures),h=l(e.images);f.length>0&&(s.textures=f),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let f=0;f!==l;++f)s[f]=i[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ef extends nr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ea,this.combine=Tx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const fn=new Y,pc=new ae;class Hi{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=am,this.updateRanges=[],this.gpuType=Aa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,f=this.itemSize;l<f;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)pc.fromBufferAttribute(this,i),pc.applyMatrix3(e),this.setXY(i,pc.x,pc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)fn.fromBufferAttribute(this,i),fn.applyMatrix3(e),this.setXYZ(i,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)fn.fromBufferAttribute(this,i),fn.applyMatrix4(e),this.setXYZ(i,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)fn.fromBufferAttribute(this,i),fn.applyNormalMatrix(e),this.setXYZ(i,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)fn.fromBufferAttribute(this,i),fn.transformDirection(e),this.setXYZ(i,fn.x,fn.y,fn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=Ii(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Ve(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=Ii(i,this.array)),i}setX(e,i){return this.normalized&&(i=Ve(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=Ii(i,this.array)),i}setY(e,i){return this.normalized&&(i=Ve(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=Ii(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Ve(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=Ii(i,this.array)),i}setW(e,i){return this.normalized&&(i=Ve(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Ve(i,this.array),s=Ve(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=Ve(i,this.array),s=Ve(s,this.array),l=Ve(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,f){return e*=this.itemSize,this.normalized&&(i=Ve(i,this.array),s=Ve(s,this.array),l=Ve(l,this.array),f=Ve(f,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==am&&(e.usage=this.usage),e}}class Vx extends Hi{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class Xx extends Hi{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class $n extends Hi{constructor(e,i,s){super(new Float32Array(e),i,s)}}let Nb=0;const Ai=new Qe,np=new hn,Jr=new Y,fi=new Pl,xl=new Pl,Mn=new Y;class Ri extends er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nb++}),this.uuid=Ca(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bx(e)?Xx:Vx)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new pe().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,i,s){return Ai.makeTranslation(e,i,s),this.applyMatrix4(Ai),this}scale(e,i,s){return Ai.makeScale(e,i,s),this.applyMatrix4(Ai),this}lookAt(e){return np.lookAt(e),np.updateMatrix(),this.applyMatrix4(np.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,f=e.length;l<f;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new $n(s,3))}else{for(let s=0,l=i.count;s<l;s++){const f=e[s];i.setXYZ(s,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const f=i[s];fi.setFromBufferAttribute(f),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $c);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){const s=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),i)for(let f=0,h=i.length;f<h;f++){const d=i[f];xl.setFromBufferAttribute(d),this.morphTargetsRelative?(Mn.addVectors(fi.min,xl.min),fi.expandByPoint(Mn),Mn.addVectors(fi.max,xl.max),fi.expandByPoint(Mn)):(fi.expandByPoint(xl.min),fi.expandByPoint(xl.max))}fi.getCenter(s);let l=0;for(let f=0,h=e.count;f<h;f++)Mn.fromBufferAttribute(e,f),l=Math.max(l,s.distanceToSquared(Mn));if(i)for(let f=0,h=i.length;f<h;f++){const d=i[f],p=this.morphTargetsRelative;for(let _=0,v=d.count;_<v;_++)Mn.fromBufferAttribute(d,_),p&&(Jr.fromBufferAttribute(e,_),Mn.add(Jr)),l=Math.max(l,s.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Hi(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let F=0;F<s.count;F++)d[F]=new Y,p[F]=new Y;const _=new Y,v=new Y,m=new Y,x=new ae,M=new ae,T=new ae,R=new Y,S=new Y;function y(F,D,A){_.fromBufferAttribute(s,F),v.fromBufferAttribute(s,D),m.fromBufferAttribute(s,A),x.fromBufferAttribute(f,F),M.fromBufferAttribute(f,D),T.fromBufferAttribute(f,A),v.sub(_),m.sub(_),M.sub(x),T.sub(x);const H=1/(M.x*T.y-T.x*M.y);isFinite(H)&&(R.copy(v).multiplyScalar(T.y).addScaledVector(m,-M.y).multiplyScalar(H),S.copy(m).multiplyScalar(M.x).addScaledVector(v,-T.x).multiplyScalar(H),d[F].add(R),d[D].add(R),d[A].add(R),p[F].add(S),p[D].add(S),p[A].add(S))}let B=this.groups;B.length===0&&(B=[{start:0,count:e.count}]);for(let F=0,D=B.length;F<D;++F){const A=B[F],H=A.start,it=A.count;for(let X=H,q=H+it;X<q;X+=3)y(e.getX(X+0),e.getX(X+1),e.getX(X+2))}const P=new Y,U=new Y,z=new Y,O=new Y;function L(F){z.fromBufferAttribute(l,F),O.copy(z);const D=d[F];P.copy(D),P.sub(z.multiplyScalar(z.dot(D))).normalize(),U.crossVectors(O,D);const H=U.dot(p[F])<0?-1:1;h.setXYZW(F,P.x,P.y,P.z,H)}for(let F=0,D=B.length;F<D;++F){const A=B[F],H=A.start,it=A.count;for(let X=H,q=H+it;X<q;X+=3)L(e.getX(X+0)),L(e.getX(X+1)),L(e.getX(X+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Hi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let x=0,M=s.count;x<M;x++)s.setXYZ(x,0,0,0);const l=new Y,f=new Y,h=new Y,d=new Y,p=new Y,_=new Y,v=new Y,m=new Y;if(e)for(let x=0,M=e.count;x<M;x+=3){const T=e.getX(x+0),R=e.getX(x+1),S=e.getX(x+2);l.fromBufferAttribute(i,T),f.fromBufferAttribute(i,R),h.fromBufferAttribute(i,S),v.subVectors(h,f),m.subVectors(l,f),v.cross(m),d.fromBufferAttribute(s,T),p.fromBufferAttribute(s,R),_.fromBufferAttribute(s,S),d.add(v),p.add(v),_.add(v),s.setXYZ(T,d.x,d.y,d.z),s.setXYZ(R,p.x,p.y,p.z),s.setXYZ(S,_.x,_.y,_.z)}else for(let x=0,M=i.count;x<M;x+=3)l.fromBufferAttribute(i,x+0),f.fromBufferAttribute(i,x+1),h.fromBufferAttribute(i,x+2),v.subVectors(h,f),m.subVectors(l,f),v.cross(m),s.setXYZ(x+0,v.x,v.y,v.z),s.setXYZ(x+1,v.x,v.y,v.z),s.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Mn.fromBufferAttribute(e,i),Mn.normalize(),e.setXYZ(i,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(d,p){const _=d.array,v=d.itemSize,m=d.normalized,x=new _.constructor(p.length*v);let M=0,T=0;for(let R=0,S=p.length;R<S;R++){d.isInterleavedBufferAttribute?M=p[R]*d.data.stride+d.offset:M=p[R]*v;for(let y=0;y<v;y++)x[T++]=_[M++]}return new Hi(x,v,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Ri,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],_=e(p,s);i.setAttribute(d,_)}const f=this.morphAttributes;for(const d in f){const p=[],_=f[d];for(let v=0,m=_.length;v<m;v++){const x=_[v],M=e(x,s);p.push(M)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const _=h[d];i.addGroup(_.start,_.count,_.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const _ in p)p[_]!==void 0&&(e[_]=p[_]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const _=s[p];e.data.attributes[p]=_.toJSON(e.data)}const l={};let f=!1;for(const p in this.morphAttributes){const _=this.morphAttributes[p],v=[];for(let m=0,x=_.length;m<x;m++){const M=_[m];v.push(M.toJSON(e.data))}v.length>0&&(l[p]=v,f=!0)}f&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(i));const l=e.attributes;for(const _ in l){const v=l[_];this.setAttribute(_,v.clone(i))}const f=e.morphAttributes;for(const _ in f){const v=[],m=f[_];for(let x=0,M=m.length;x<M;x++)v.push(m[x].clone(i));this.morphAttributes[_]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let _=0,v=h.length;_<v;_++){const m=h[_];this.addGroup(m.start,m.count,m.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xy=new Qe,Xs=new tf,mc=new $c,Sy=new Y,gc=new Y,_c=new Y,vc=new Y,ip=new Y,yc=new Y,My=new Y,xc=new Y;class mi extends hn{constructor(e=new Ri,i=new ef){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,f=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(f&&d){yc.set(0,0,0);for(let p=0,_=f.length;p<_;p++){const v=d[p],m=f[p];v!==0&&(ip.fromBufferAttribute(m,e),h?yc.addScaledVector(ip,v):yc.addScaledVector(ip.sub(i),v))}i.add(yc)}return i}raycast(e,i){const s=this.geometry,l=this.material,f=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),mc.copy(s.boundingSphere),mc.applyMatrix4(f),Xs.copy(e.ray).recast(e.near),!(mc.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(mc,Sy)===null||Xs.origin.distanceToSquared(Sy)>(e.far-e.near)**2))&&(xy.copy(f).invert(),Xs.copy(e.ray).applyMatrix4(xy),!(s.boundingBox!==null&&Xs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Xs)))}_computeIntersections(e,i,s){let l;const f=this.geometry,h=this.material,d=f.index,p=f.attributes.position,_=f.attributes.uv,v=f.attributes.uv1,m=f.attributes.normal,x=f.groups,M=f.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,R=x.length;T<R;T++){const S=x[T],y=h[S.materialIndex],B=Math.max(S.start,M.start),P=Math.min(d.count,Math.min(S.start+S.count,M.start+M.count));for(let U=B,z=P;U<z;U+=3){const O=d.getX(U),L=d.getX(U+1),F=d.getX(U+2);l=Sc(this,y,e,s,_,v,m,O,L,F),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const T=Math.max(0,M.start),R=Math.min(d.count,M.start+M.count);for(let S=T,y=R;S<y;S+=3){const B=d.getX(S),P=d.getX(S+1),U=d.getX(S+2);l=Sc(this,h,e,s,_,v,m,B,P,U),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let T=0,R=x.length;T<R;T++){const S=x[T],y=h[S.materialIndex],B=Math.max(S.start,M.start),P=Math.min(p.count,Math.min(S.start+S.count,M.start+M.count));for(let U=B,z=P;U<z;U+=3){const O=U,L=U+1,F=U+2;l=Sc(this,y,e,s,_,v,m,O,L,F),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=S.materialIndex,i.push(l))}}else{const T=Math.max(0,M.start),R=Math.min(p.count,M.start+M.count);for(let S=T,y=R;S<y;S+=3){const B=S,P=S+1,U=S+2;l=Sc(this,h,e,s,_,v,m,B,P,U),l&&(l.faceIndex=Math.floor(S/3),i.push(l))}}}}function Ob(o,e,i,s,l,f,h,d){let p;if(e.side===Jn?p=s.intersectTriangle(h,f,l,!0,d):p=s.intersectTriangle(l,f,h,e.side===gs,d),p===null)return null;xc.copy(d),xc.applyMatrix4(o.matrixWorld);const _=i.ray.origin.distanceTo(xc);return _<i.near||_>i.far?null:{distance:_,point:xc.clone(),object:o}}function Sc(o,e,i,s,l,f,h,d,p,_){o.getVertexPosition(d,gc),o.getVertexPosition(p,_c),o.getVertexPosition(_,vc);const v=Ob(o,e,i,s,gc,_c,vc,My);if(v){const m=new Y;pi.getBarycoord(My,gc,_c,vc,m),l&&(v.uv=pi.getInterpolatedAttribute(l,d,p,_,m,new ae)),f&&(v.uv1=pi.getInterpolatedAttribute(f,d,p,_,m,new ae)),h&&(v.normal=pi.getInterpolatedAttribute(h,d,p,_,m,new Y),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const x={a:d,b:p,c:_,normal:new Y,materialIndex:0};pi.getNormal(gc,_c,vc,x.normal),v.face=x,v.barycoord=m}return v}class Mo extends Ri{constructor(e=1,i=1,s=1,l=1,f=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:f,depthSegments:h};const d=this;l=Math.floor(l),f=Math.floor(f),h=Math.floor(h);const p=[],_=[],v=[],m=[];let x=0,M=0;T("z","y","x",-1,-1,s,i,e,h,f,0),T("z","y","x",1,-1,s,i,-e,h,f,1),T("x","z","y",1,1,e,s,i,l,h,2),T("x","z","y",1,-1,e,s,-i,l,h,3),T("x","y","z",1,-1,e,i,s,l,f,4),T("x","y","z",-1,-1,e,i,-s,l,f,5),this.setIndex(p),this.setAttribute("position",new $n(_,3)),this.setAttribute("normal",new $n(v,3)),this.setAttribute("uv",new $n(m,2));function T(R,S,y,B,P,U,z,O,L,F,D){const A=U/L,H=z/F,it=U/2,X=z/2,q=O/2,at=L+1,k=F+1;let ot=0,tt=0;const Mt=new Y;for(let Et=0;Et<k;Et++){const Gt=Et*H-X;for(let se=0;se<at;se++){const Se=se*A-it;Mt[R]=Se*B,Mt[S]=Gt*P,Mt[y]=q,_.push(Mt.x,Mt.y,Mt.z),Mt[R]=0,Mt[S]=0,Mt[y]=O>0?1:-1,v.push(Mt.x,Mt.y,Mt.z),m.push(se/L),m.push(1-Et/F),ot+=1}}for(let Et=0;Et<F;Et++)for(let Gt=0;Gt<L;Gt++){const se=x+Gt+at*Et,Se=x+Gt+at*(Et+1),w=x+(Gt+1)+at*(Et+1),W=x+(Gt+1)+at*Et;p.push(se,Se,W),p.push(Se,w,W),tt+=6}d.addGroup(M,tt,D),M+=tt,x+=ot}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function xo(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function Vn(o){const e={};for(let i=0;i<o.length;i++){const s=xo(o[i]);for(const l in s)e[l]=s[l]}return e}function Pb(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function kx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ne.workingColorSpace}const zb={clone:xo,merge:Vn};var Ib=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _s extends nr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ib,this.fragmentShader=Bb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xo(e.uniforms),this.uniformsGroups=Pb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class Yx extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Ra}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const cs=new Y,Ey=new ae,Ty=new ae;class di extends Yx{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Nl*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(fo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Nl*2*Math.atan(Math.tan(fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,i){return this.getViewBounds(e,Ey,Ty),i.subVectors(Ty,Ey)}setViewOffset(e,i,s,l,f,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(fo*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,f=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,_=h.fullHeight;f+=h.offsetX*l/p,i-=h.offsetY*s/_,l*=h.width/p,s*=h.height/_}const d=this.filmOffset;d!==0&&(f+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+l,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const $r=-90,to=1;class Fb extends hn{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new di($r,to,e,i);l.layers=this.layers,this.add(l);const f=new di($r,to,e,i);f.layers=this.layers,this.add(f);const h=new di($r,to,e,i);h.layers=this.layers,this.add(h);const d=new di($r,to,e,i);d.layers=this.layers,this.add(d);const p=new di($r,to,e,i);p.layers=this.layers,this.add(p);const _=new di($r,to,e,i);_.layers=this.layers,this.add(_)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,f,h,d,p]=i;for(const _ of i)this.remove(_);if(e===Ra)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Yc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const _ of i)this.add(_),_.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,h,d,p,_,v]=this.children,m=e.getRenderTarget(),x=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const R=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,f),e.setRenderTarget(s,1,l),e.render(i,h),e.setRenderTarget(s,2,l),e.render(i,d),e.setRenderTarget(s,3,l),e.render(i,p),e.setRenderTarget(s,4,l),e.render(i,_),s.texture.generateMipmaps=R,e.setRenderTarget(s,5,l),e.render(i,v),e.setRenderTarget(m,x,M),e.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class qx extends Xn{constructor(e,i,s,l,f,h,d,p,_,v){e=e!==void 0?e:[],i=i!==void 0?i:go,super(e,i,s,l,f,h,d,p,_,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Hb extends $s{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new qx(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:ta}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Mo(5,5,5),f=new _s({name:"CubemapFromEquirect",uniforms:xo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Jn,blending:ps});f.uniforms.tEquirect.value=i;const h=new mi(l,f),d=i.minFilter;return i.minFilter===Qs&&(i.minFilter=ta),new Fb(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i,s,l){const f=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(f)}}const ap=new Y,Gb=new Y,Vb=new pe;class hs{constructor(e=new Y(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=ap.subVectors(s,i).cross(Gb.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(ap),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/l;return f<0||f>1?null:i.copy(e.start).addScaledVector(s,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||Vb.getNormalMatrix(e),l=this.coplanarPoint(ap).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ks=new $c,Mc=new Y;class Mm{constructor(e=new hs,i=new hs,s=new hs,l=new hs,f=new hs,h=new hs){this.planes=[e,i,s,l,f,h]}set(e,i,s,l,f,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(f),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Ra){const s=this.planes,l=e.elements,f=l[0],h=l[1],d=l[2],p=l[3],_=l[4],v=l[5],m=l[6],x=l[7],M=l[8],T=l[9],R=l[10],S=l[11],y=l[12],B=l[13],P=l[14],U=l[15];if(s[0].setComponents(p-f,x-_,S-M,U-y).normalize(),s[1].setComponents(p+f,x+_,S+M,U+y).normalize(),s[2].setComponents(p+h,x+v,S+T,U+B).normalize(),s[3].setComponents(p-h,x-v,S-T,U-B).normalize(),s[4].setComponents(p-d,x-m,S-R,U-P).normalize(),i===Ra)s[5].setComponents(p+d,x+m,S+R,U+P).normalize();else if(i===Yc)s[5].setComponents(d,m,R,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),ks.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){return ks.center.set(0,0,0),ks.radius=.7071067811865476,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Mc.x=l.normal.x>0?e.max.x:e.min.x,Mc.y=l.normal.y>0?e.max.y:e.min.y,Mc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Mc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function jx(){let o=null,e=!1,i=null,s=null;function l(f,h){i(f,h),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function Xb(o){const e=new WeakMap;function i(d,p){const _=d.array,v=d.usage,m=_.byteLength,x=o.createBuffer();o.bindBuffer(p,x),o.bufferData(p,_,v),d.onUploadCallback();let M;if(_ instanceof Float32Array)M=o.FLOAT;else if(_ instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(_ instanceof Int16Array)M=o.SHORT;else if(_ instanceof Uint32Array)M=o.UNSIGNED_INT;else if(_ instanceof Int32Array)M=o.INT;else if(_ instanceof Int8Array)M=o.BYTE;else if(_ instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(_ instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+_);return{buffer:x,type:M,bytesPerElement:_.BYTES_PER_ELEMENT,version:d.version,size:m}}function s(d,p,_){const v=p.array,m=p.updateRanges;if(o.bindBuffer(_,d),m.length===0)o.bufferSubData(_,0,v);else{m.sort((M,T)=>M.start-T.start);let x=0;for(let M=1;M<m.length;M++){const T=m[x],R=m[M];R.start<=T.start+T.count+1?T.count=Math.max(T.count,R.start+R.count-T.start):(++x,m[x]=R)}m.length=x+1;for(let M=0,T=m.length;M<T;M++){const R=m[M];o.bufferSubData(_,R.start*v.BYTES_PER_ELEMENT,v,R.start,R.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function f(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const _=e.get(d);if(_===void 0)e.set(d,i(d,p));else if(_.version<d.version){if(_.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(_.buffer,d,p),_.version=d.version}}return{get:l,remove:f,update:h}}class zl extends Ri{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const f=e/2,h=i/2,d=Math.floor(s),p=Math.floor(l),_=d+1,v=p+1,m=e/d,x=i/p,M=[],T=[],R=[],S=[];for(let y=0;y<v;y++){const B=y*x-h;for(let P=0;P<_;P++){const U=P*m-f;T.push(U,-B,0),R.push(0,0,1),S.push(P/d),S.push(1-y/p)}}for(let y=0;y<p;y++)for(let B=0;B<d;B++){const P=B+_*y,U=B+_*(y+1),z=B+1+_*(y+1),O=B+1+_*y;M.push(P,U,O),M.push(U,z,O)}this.setIndex(M),this.setAttribute("position",new $n(T,3)),this.setAttribute("normal",new $n(R,3)),this.setAttribute("uv",new $n(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zl(e.width,e.height,e.widthSegments,e.heightSegments)}}var kb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yb=`#ifdef USE_ALPHAHASH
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
#endif`,qb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kb=`#ifdef USE_AOMAP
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
#endif`,Qb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jb=`#ifdef USE_BATCHING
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
#endif`,$b=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,t1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,e1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,n1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,i1=`#ifdef USE_IRIDESCENCE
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
#endif`,a1=`#ifdef USE_BUMPMAP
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
#endif`,s1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,o1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,l1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,c1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,f1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,h1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,d1=`#define PI 3.141592653589793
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
} // validated`,p1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,m1=`vec3 transformedNormal = objectNormal;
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
#endif`,g1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,y1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x1="gl_FragColor = linearToOutputTexel( gl_FragColor );",S1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,M1=`#ifdef USE_ENVMAP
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
#endif`,E1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,T1=`#ifdef USE_ENVMAP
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
#endif`,b1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A1=`#ifdef USE_ENVMAP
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
#endif`,R1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,C1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,D1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U1=`#ifdef USE_GRADIENTMAP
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
}`,L1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P1=`uniform bool receiveShadow;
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
#endif`,z1=`#ifdef USE_ENVMAP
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
#endif`,I1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,H1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G1=`PhysicalMaterial material;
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
#endif`,V1=`struct PhysicalMaterial {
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
}`,X1=`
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
#endif`,k1=`#if defined( RE_IndirectDiffuse )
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
#endif`,Y1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,j1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,K1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$1=`#if defined( USE_POINTS_UV )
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
#endif`,tA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,iA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,aA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sA=`#ifdef USE_MORPHTARGETS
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
#endif`,rA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,uA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hA=`#ifdef USE_NORMALMAP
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
#endif`,dA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_A=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,SA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,MA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,EA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,TA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,AA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,RA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,CA=`float getShadowMask() {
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
}`,wA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,DA=`#ifdef USE_SKINNING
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
#endif`,UA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,LA=`#ifdef USE_SKINNING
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
#endif`,NA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,OA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,PA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,IA=`#ifdef USE_TRANSMISSION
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
#endif`,BA=`#ifdef USE_TRANSMISSION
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
#endif`,FA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,HA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,GA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const XA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kA=`uniform sampler2D t2D;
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
}`,YA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,WA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZA=`#include <common>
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
}`,KA=`#if DEPTH_PACKING == 3200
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
}`,QA=`#define DISTANCE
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
}`,JA=`#define DISTANCE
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
}`,$A=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eR=`uniform float scale;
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
}`,nR=`uniform vec3 diffuse;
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
}`,iR=`#include <common>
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
}`,aR=`uniform vec3 diffuse;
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
}`,sR=`#define LAMBERT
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
}`,rR=`#define LAMBERT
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
}`,oR=`#define MATCAP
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
}`,lR=`#define MATCAP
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
}`,uR=`#define NORMAL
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
}`,cR=`#define NORMAL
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
}`,fR=`#define PHONG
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
}`,hR=`#define PHONG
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
}`,dR=`#define STANDARD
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
}`,pR=`#define STANDARD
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
}`,mR=`#define TOON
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
}`,gR=`#define TOON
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
}`,_R=`uniform float size;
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
}`,vR=`uniform vec3 diffuse;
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
}`,yR=`#include <common>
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
}`,xR=`uniform vec3 color;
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
}`,SR=`uniform float rotation;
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
}`,MR=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:kb,alphahash_pars_fragment:Yb,alphamap_fragment:qb,alphamap_pars_fragment:jb,alphatest_fragment:Wb,alphatest_pars_fragment:Zb,aomap_fragment:Kb,aomap_pars_fragment:Qb,batching_pars_vertex:Jb,batching_vertex:$b,begin_vertex:t1,beginnormal_vertex:e1,bsdfs:n1,iridescence_fragment:i1,bumpmap_pars_fragment:a1,clipping_planes_fragment:s1,clipping_planes_pars_fragment:r1,clipping_planes_pars_vertex:o1,clipping_planes_vertex:l1,color_fragment:u1,color_pars_fragment:c1,color_pars_vertex:f1,color_vertex:h1,common:d1,cube_uv_reflection_fragment:p1,defaultnormal_vertex:m1,displacementmap_pars_vertex:g1,displacementmap_vertex:_1,emissivemap_fragment:v1,emissivemap_pars_fragment:y1,colorspace_fragment:x1,colorspace_pars_fragment:S1,envmap_fragment:M1,envmap_common_pars_fragment:E1,envmap_pars_fragment:T1,envmap_pars_vertex:b1,envmap_physical_pars_fragment:z1,envmap_vertex:A1,fog_vertex:R1,fog_pars_vertex:C1,fog_fragment:w1,fog_pars_fragment:D1,gradientmap_pars_fragment:U1,lightmap_pars_fragment:L1,lights_lambert_fragment:N1,lights_lambert_pars_fragment:O1,lights_pars_begin:P1,lights_toon_fragment:I1,lights_toon_pars_fragment:B1,lights_phong_fragment:F1,lights_phong_pars_fragment:H1,lights_physical_fragment:G1,lights_physical_pars_fragment:V1,lights_fragment_begin:X1,lights_fragment_maps:k1,lights_fragment_end:Y1,logdepthbuf_fragment:q1,logdepthbuf_pars_fragment:j1,logdepthbuf_pars_vertex:W1,logdepthbuf_vertex:Z1,map_fragment:K1,map_pars_fragment:Q1,map_particle_fragment:J1,map_particle_pars_fragment:$1,metalnessmap_fragment:tA,metalnessmap_pars_fragment:eA,morphinstance_vertex:nA,morphcolor_vertex:iA,morphnormal_vertex:aA,morphtarget_pars_vertex:sA,morphtarget_vertex:rA,normal_fragment_begin:oA,normal_fragment_maps:lA,normal_pars_fragment:uA,normal_pars_vertex:cA,normal_vertex:fA,normalmap_pars_fragment:hA,clearcoat_normal_fragment_begin:dA,clearcoat_normal_fragment_maps:pA,clearcoat_pars_fragment:mA,iridescence_pars_fragment:gA,opaque_fragment:_A,packing:vA,premultiplied_alpha_fragment:yA,project_vertex:xA,dithering_fragment:SA,dithering_pars_fragment:MA,roughnessmap_fragment:EA,roughnessmap_pars_fragment:TA,shadowmap_pars_fragment:bA,shadowmap_pars_vertex:AA,shadowmap_vertex:RA,shadowmask_pars_fragment:CA,skinbase_vertex:wA,skinning_pars_vertex:DA,skinning_vertex:UA,skinnormal_vertex:LA,specularmap_fragment:NA,specularmap_pars_fragment:OA,tonemapping_fragment:PA,tonemapping_pars_fragment:zA,transmission_fragment:IA,transmission_pars_fragment:BA,uv_pars_fragment:FA,uv_pars_vertex:HA,uv_vertex:GA,worldpos_vertex:VA,background_vert:XA,background_frag:kA,backgroundCube_vert:YA,backgroundCube_frag:qA,cube_vert:jA,cube_frag:WA,depth_vert:ZA,depth_frag:KA,distanceRGBA_vert:QA,distanceRGBA_frag:JA,equirect_vert:$A,equirect_frag:tR,linedashed_vert:eR,linedashed_frag:nR,meshbasic_vert:iR,meshbasic_frag:aR,meshlambert_vert:sR,meshlambert_frag:rR,meshmatcap_vert:oR,meshmatcap_frag:lR,meshnormal_vert:uR,meshnormal_frag:cR,meshphong_vert:fR,meshphong_frag:hR,meshphysical_vert:dR,meshphysical_frag:pR,meshtoon_vert:mR,meshtoon_frag:gR,points_vert:_R,points_frag:vR,shadow_vert:yR,shadow_frag:xR,sprite_vert:SR,sprite_frag:MR},It={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},$i={basic:{uniforms:Vn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:Vn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Me(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:Vn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:Vn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:Vn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Me(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:Vn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:Vn([It.points,It.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:Vn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:Vn([It.common,It.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:Vn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:Vn([It.sprite,It.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:Vn([It.common,It.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:Vn([It.lights,It.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};$i.physical={uniforms:Vn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};const Ec={r:0,b:0,g:0},Ys=new ea,ER=new Qe;function TR(o,e,i,s,l,f,h){const d=new Me(0);let p=f===!0?0:1,_,v,m=null,x=0,M=null;function T(B){let P=B.isScene===!0?B.background:null;return P&&P.isTexture&&(P=(B.backgroundBlurriness>0?i:e).get(P)),P}function R(B){let P=!1;const U=T(B);U===null?y(d,p):U&&U.isColor&&(y(U,1),P=!0);const z=o.xr.getEnvironmentBlendMode();z==="additive"?s.buffers.color.setClear(0,0,0,1,h):z==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||P)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(B,P){const U=T(P);U&&(U.isCubeTexture||U.mapping===Qc)?(v===void 0&&(v=new mi(new Mo(1,1,1),new _s({name:"BackgroundCubeMaterial",uniforms:xo($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(z,O,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),Ys.copy(P.backgroundRotation),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),v.material.uniforms.envMap.value=U,v.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(ER.makeRotationFromEuler(Ys)),v.material.toneMapped=Ne.getTransfer(U.colorSpace)!==ke,(m!==U||x!==U.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,m=U,x=U.version,M=o.toneMapping),v.layers.enableAll(),B.unshift(v,v.geometry,v.material,0,0,null)):U&&U.isTexture&&(_===void 0&&(_=new mi(new zl(2,2),new _s({name:"BackgroundMaterial",uniforms:xo($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1})),_.geometry.deleteAttribute("normal"),Object.defineProperty(_.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(_)),_.material.uniforms.t2D.value=U,_.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,_.material.toneMapped=Ne.getTransfer(U.colorSpace)!==ke,U.matrixAutoUpdate===!0&&U.updateMatrix(),_.material.uniforms.uvTransform.value.copy(U.matrix),(m!==U||x!==U.version||M!==o.toneMapping)&&(_.material.needsUpdate=!0,m=U,x=U.version,M=o.toneMapping),_.layers.enableAll(),B.unshift(_,_.geometry,_.material,0,0,null))}function y(B,P){B.getRGB(Ec,kx(o)),s.buffers.color.setClear(Ec.r,Ec.g,Ec.b,P,h)}return{getClearColor:function(){return d},setClearColor:function(B,P=1){d.set(B),p=P,y(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(B){p=B,y(d,p)},render:R,addToRenderList:S}}function bR(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=x(null);let f=l,h=!1;function d(A,H,it,X,q){let at=!1;const k=m(X,it,H);f!==k&&(f=k,_(f.object)),at=M(A,X,it,q),at&&T(A,X,it,q),q!==null&&e.update(q,o.ELEMENT_ARRAY_BUFFER),(at||h)&&(h=!1,U(A,H,it,X),q!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function p(){return o.createVertexArray()}function _(A){return o.bindVertexArray(A)}function v(A){return o.deleteVertexArray(A)}function m(A,H,it){const X=it.wireframe===!0;let q=s[A.id];q===void 0&&(q={},s[A.id]=q);let at=q[H.id];at===void 0&&(at={},q[H.id]=at);let k=at[X];return k===void 0&&(k=x(p()),at[X]=k),k}function x(A){const H=[],it=[],X=[];for(let q=0;q<i;q++)H[q]=0,it[q]=0,X[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:it,attributeDivisors:X,object:A,attributes:{},index:null}}function M(A,H,it,X){const q=f.attributes,at=H.attributes;let k=0;const ot=it.getAttributes();for(const tt in ot)if(ot[tt].location>=0){const Et=q[tt];let Gt=at[tt];if(Gt===void 0&&(tt==="instanceMatrix"&&A.instanceMatrix&&(Gt=A.instanceMatrix),tt==="instanceColor"&&A.instanceColor&&(Gt=A.instanceColor)),Et===void 0||Et.attribute!==Gt||Gt&&Et.data!==Gt.data)return!0;k++}return f.attributesNum!==k||f.index!==X}function T(A,H,it,X){const q={},at=H.attributes;let k=0;const ot=it.getAttributes();for(const tt in ot)if(ot[tt].location>=0){let Et=at[tt];Et===void 0&&(tt==="instanceMatrix"&&A.instanceMatrix&&(Et=A.instanceMatrix),tt==="instanceColor"&&A.instanceColor&&(Et=A.instanceColor));const Gt={};Gt.attribute=Et,Et&&Et.data&&(Gt.data=Et.data),q[tt]=Gt,k++}f.attributes=q,f.attributesNum=k,f.index=X}function R(){const A=f.newAttributes;for(let H=0,it=A.length;H<it;H++)A[H]=0}function S(A){y(A,0)}function y(A,H){const it=f.newAttributes,X=f.enabledAttributes,q=f.attributeDivisors;it[A]=1,X[A]===0&&(o.enableVertexAttribArray(A),X[A]=1),q[A]!==H&&(o.vertexAttribDivisor(A,H),q[A]=H)}function B(){const A=f.newAttributes,H=f.enabledAttributes;for(let it=0,X=H.length;it<X;it++)H[it]!==A[it]&&(o.disableVertexAttribArray(it),H[it]=0)}function P(A,H,it,X,q,at,k){k===!0?o.vertexAttribIPointer(A,H,it,q,at):o.vertexAttribPointer(A,H,it,X,q,at)}function U(A,H,it,X){R();const q=X.attributes,at=it.getAttributes(),k=H.defaultAttributeValues;for(const ot in at){const tt=at[ot];if(tt.location>=0){let Mt=q[ot];if(Mt===void 0&&(ot==="instanceMatrix"&&A.instanceMatrix&&(Mt=A.instanceMatrix),ot==="instanceColor"&&A.instanceColor&&(Mt=A.instanceColor)),Mt!==void 0){const Et=Mt.normalized,Gt=Mt.itemSize,se=e.get(Mt);if(se===void 0)continue;const Se=se.buffer,w=se.type,W=se.bytesPerElement,vt=w===o.INT||w===o.UNSIGNED_INT||Mt.gpuType===pm;if(Mt.isInterleavedBufferAttribute){const ht=Mt.data,wt=ht.stride,Ot=Mt.offset;if(ht.isInstancedInterleavedBuffer){for(let Ht=0;Ht<tt.locationSize;Ht++)y(tt.location+Ht,ht.meshPerAttribute);A.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Ht=0;Ht<tt.locationSize;Ht++)S(tt.location+Ht);o.bindBuffer(o.ARRAY_BUFFER,Se);for(let Ht=0;Ht<tt.locationSize;Ht++)P(tt.location+Ht,Gt/tt.locationSize,w,Et,wt*W,(Ot+Gt/tt.locationSize*Ht)*W,vt)}else{if(Mt.isInstancedBufferAttribute){for(let ht=0;ht<tt.locationSize;ht++)y(tt.location+ht,Mt.meshPerAttribute);A.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let ht=0;ht<tt.locationSize;ht++)S(tt.location+ht);o.bindBuffer(o.ARRAY_BUFFER,Se);for(let ht=0;ht<tt.locationSize;ht++)P(tt.location+ht,Gt/tt.locationSize,w,Et,Gt*W,Gt/tt.locationSize*ht*W,vt)}}else if(k!==void 0){const Et=k[ot];if(Et!==void 0)switch(Et.length){case 2:o.vertexAttrib2fv(tt.location,Et);break;case 3:o.vertexAttrib3fv(tt.location,Et);break;case 4:o.vertexAttrib4fv(tt.location,Et);break;default:o.vertexAttrib1fv(tt.location,Et)}}}}B()}function z(){F();for(const A in s){const H=s[A];for(const it in H){const X=H[it];for(const q in X)v(X[q].object),delete X[q];delete H[it]}delete s[A]}}function O(A){if(s[A.id]===void 0)return;const H=s[A.id];for(const it in H){const X=H[it];for(const q in X)v(X[q].object),delete X[q];delete H[it]}delete s[A.id]}function L(A){for(const H in s){const it=s[H];if(it[A.id]===void 0)continue;const X=it[A.id];for(const q in X)v(X[q].object),delete X[q];delete it[A.id]}}function F(){D(),h=!0,f!==l&&(f=l,_(f.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:F,resetDefaultState:D,dispose:z,releaseStatesOfGeometry:O,releaseStatesOfProgram:L,initAttributes:R,enableAttribute:S,disableUnusedAttributes:B}}function AR(o,e,i){let s;function l(_){s=_}function f(_,v){o.drawArrays(s,_,v),i.update(v,s,1)}function h(_,v,m){m!==0&&(o.drawArraysInstanced(s,_,v,m),i.update(v,s,m))}function d(_,v,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,_,0,v,0,m);let M=0;for(let T=0;T<m;T++)M+=v[T];i.update(M,s,1)}function p(_,v,m,x){if(m===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let T=0;T<_.length;T++)h(_[T],v[T],x[T]);else{M.multiDrawArraysInstancedWEBGL(s,_,0,v,0,x,0,m);let T=0;for(let R=0;R<m;R++)T+=v[R]*x[R];i.update(T,s,1)}}this.setMode=l,this.render=f,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function RR(o,e,i,s){let l;function f(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(L){return!(L!==Bi&&s.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(L){const F=L===Ol&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Da&&s.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Aa&&!F)}function p(L){if(L==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let _=i.precision!==void 0?i.precision:"highp";const v=p(_);v!==_&&(console.warn("THREE.WebGLRenderer:",_,"not supported, using",v,"instead."),_=v);const m=i.logarithmicDepthBuffer===!0,x=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),B=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),P=o.getParameter(o.MAX_VARYING_VECTORS),U=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),z=T>0,O=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:_,logarithmicDepthBuffer:m,reverseDepthBuffer:x,maxTextures:M,maxVertexTextures:T,maxTextureSize:R,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:B,maxVaryings:P,maxFragmentUniforms:U,vertexTextures:z,maxSamples:O}}function CR(o){const e=this;let i=null,s=0,l=!1,f=!1;const h=new hs,d=new pe,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,x){const M=m.length!==0||x||s!==0||l;return l=x,s=m.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,x){i=v(m,x,0)},this.setState=function(m,x,M){const T=m.clippingPlanes,R=m.clipIntersection,S=m.clipShadows,y=o.get(m);if(!l||T===null||T.length===0||f&&!S)f?v(null):_();else{const B=f?0:s,P=B*4;let U=y.clippingState||null;p.value=U,U=v(T,x,P,M);for(let z=0;z!==P;++z)U[z]=i[z];y.clippingState=U,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=B}};function _(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(m,x,M,T){const R=m!==null?m.length:0;let S=null;if(R!==0){if(S=p.value,T!==!0||S===null){const y=M+R*4,B=x.matrixWorldInverse;d.getNormalMatrix(B),(S===null||S.length<y)&&(S=new Float32Array(y));for(let P=0,U=M;P!==R;++P,U+=4)h.copy(m[P]).applyMatrix4(B,d),h.normal.toArray(S,U),S[U+3]=h.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,S}}function wR(o){let e=new WeakMap;function i(h,d){return d===Cp?h.mapping=go:d===wp&&(h.mapping=_o),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===Cp||d===wp)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const _=new Hb(p.height);return _.fromEquirectangularTexture(o,h),e.set(h,_),h.addEventListener("dispose",l),i(_.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){e=new WeakMap}return{get:s,dispose:f}}class po extends Yx{constructor(e=-1,i=1,s=1,l=-1,f=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=f,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,f,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=f,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let f=s-e,h=s+e,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const _=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=_*this.view.offsetX,h=f+_*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(f,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const oo=4,by=[.125,.215,.35,.446,.526,.582],Zs=20,sp=new po,Ay=new Me;let rp=null,op=0,lp=0,up=!1;const js=(1+Math.sqrt(5))/2,eo=1/js,Ry=[new Y(-js,eo,0),new Y(js,eo,0),new Y(-eo,0,js),new Y(eo,0,js),new Y(0,js,-eo),new Y(0,js,eo),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)];class Cy{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100){rp=this._renderer.getRenderTarget(),op=this._renderer.getActiveCubeFace(),lp=this._renderer.getActiveMipmapLevel(),up=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(e,s,l,f),i>0&&this._blur(f,0,0,i),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dy(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(rp,op,lp),this._renderer.xr.enabled=up,e.scissorTest=!1,Tc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===go||e.mapping===_o?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),rp=this._renderer.getRenderTarget(),op=this._renderer.getActiveCubeFace(),lp=this._renderer.getActiveMipmapLevel(),up=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:ta,minFilter:ta,generateMipmaps:!1,type:Ol,format:Bi,colorSpace:So,depthBuffer:!1},l=wy(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wy(e,i,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=DR(f)),this._blurMaterial=UR(f,e,i)}return l}_compileMaterial(e){const i=new mi(this._lodPlanes[0],e);this._renderer.compile(i,sp)}_sceneToCubeUV(e,i,s,l){const d=new di(90,1,i,s),p=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],v=this._renderer,m=v.autoClear,x=v.toneMapping;v.getClearColor(Ay),v.toneMapping=ms,v.autoClear=!1;const M=new ef({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1}),T=new mi(new Mo,M);let R=!1;const S=e.background;S?S.isColor&&(M.color.copy(S),e.background=null,R=!0):(M.color.copy(Ay),R=!0);for(let y=0;y<6;y++){const B=y%3;B===0?(d.up.set(0,p[y],0),d.lookAt(_[y],0,0)):B===1?(d.up.set(0,0,p[y]),d.lookAt(0,_[y],0)):(d.up.set(0,p[y],0),d.lookAt(0,0,_[y]));const P=this._cubeSize;Tc(l,B*P,y>2?P:0,P,P),v.setRenderTarget(l),R&&v.render(T,d),v.render(e,d)}T.geometry.dispose(),T.material.dispose(),v.toneMapping=x,v.autoClear=m,e.background=S}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===go||e.mapping===_o;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uy()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dy());const f=l?this._cubemapMaterial:this._equirectMaterial,h=new mi(this._lodPlanes[0],f),d=f.uniforms;d.envMap.value=e;const p=this._cubeSize;Tc(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(h,sp)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let f=1;f<l;f++){const h=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),d=Ry[(l-f-1)%Ry.length];this._blur(e,f-1,f,h,d)}i.autoClear=s}_blur(e,i,s,l,f){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,l,"latitudinal",f),this._halfBlur(h,e,s,s,l,"longitudinal",f)}_halfBlur(e,i,s,l,f,h,d){const p=this._renderer,_=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,m=new mi(this._lodPlanes[l],_),x=_.uniforms,M=this._sizeLods[s]-1,T=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Zs-1),R=f/T,S=isFinite(f)?1+Math.floor(v*R):Zs;S>Zs&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Zs}`);const y=[];let B=0;for(let L=0;L<Zs;++L){const F=L/R,D=Math.exp(-F*F/2);y.push(D),L===0?B+=D:L<S&&(B+=2*D)}for(let L=0;L<y.length;L++)y[L]=y[L]/B;x.envMap.value=e.texture,x.samples.value=S,x.weights.value=y,x.latitudinal.value=h==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:P}=this;x.dTheta.value=T,x.mipInt.value=P-s;const U=this._sizeLods[l],z=3*U*(l>P-oo?l-P+oo:0),O=4*(this._cubeSize-U);Tc(i,z,O,3*U,2*U),p.setRenderTarget(i),p.render(m,sp)}}function DR(o){const e=[],i=[],s=[];let l=o;const f=o-oo+1+by.length;for(let h=0;h<f;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>o-oo?p=by[h-o+oo-1]:h===0&&(p=0),s.push(p);const _=1/(d-2),v=-_,m=1+_,x=[v,v,m,v,m,m,v,v,m,m,v,m],M=6,T=6,R=3,S=2,y=1,B=new Float32Array(R*T*M),P=new Float32Array(S*T*M),U=new Float32Array(y*T*M);for(let O=0;O<M;O++){const L=O%3*2/3-1,F=O>2?0:-1,D=[L,F,0,L+2/3,F,0,L+2/3,F+1,0,L,F,0,L+2/3,F+1,0,L,F+1,0];B.set(D,R*T*O),P.set(x,S*T*O);const A=[O,O,O,O,O,O];U.set(A,y*T*O)}const z=new Ri;z.setAttribute("position",new Hi(B,R)),z.setAttribute("uv",new Hi(P,S)),z.setAttribute("faceIndex",new Hi(U,y)),e.push(z),l>oo&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function wy(o,e,i){const s=new $s(o,e,i);return s.texture.mapping=Qc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Tc(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function UR(o,e,i){const s=new Float32Array(Zs),l=new Y(0,1,0);return new _s({name:"SphericalGaussianBlur",defines:{n:Zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Em(),fragmentShader:`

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
		`,blending:ps,depthTest:!1,depthWrite:!1})}function Dy(){return new _s({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Em(),fragmentShader:`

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
		`,blending:ps,depthTest:!1,depthWrite:!1})}function Uy(){return new _s({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Em(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ps,depthTest:!1,depthWrite:!1})}function Em(){return`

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
	`}function LR(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const p=d.mapping,_=p===Cp||p===wp,v=p===go||p===_o;if(_||v){let m=e.get(d);const x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new Cy(o)),m=_?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const M=d.image;return _&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new Cy(o)),m=_?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",f),m.texture):null}}}return d}function l(d){let p=0;const _=6;for(let v=0;v<_;v++)d[v]!==void 0&&p++;return p===_}function f(d){const p=d.target;p.removeEventListener("dispose",f);const _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function NR(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Al("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function OR(o,e,i,s){const l={},f=new WeakMap;function h(m){const x=m.target;x.index!==null&&e.remove(x.index);for(const T in x.attributes)e.remove(x.attributes[T]);for(const T in x.morphAttributes){const R=x.morphAttributes[T];for(let S=0,y=R.length;S<y;S++)e.remove(R[S])}x.removeEventListener("dispose",h),delete l[x.id];const M=f.get(x);M&&(e.remove(M),f.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function d(m,x){return l[x.id]===!0||(x.addEventListener("dispose",h),l[x.id]=!0,i.memory.geometries++),x}function p(m){const x=m.attributes;for(const T in x)e.update(x[T],o.ARRAY_BUFFER);const M=m.morphAttributes;for(const T in M){const R=M[T];for(let S=0,y=R.length;S<y;S++)e.update(R[S],o.ARRAY_BUFFER)}}function _(m){const x=[],M=m.index,T=m.attributes.position;let R=0;if(M!==null){const B=M.array;R=M.version;for(let P=0,U=B.length;P<U;P+=3){const z=B[P+0],O=B[P+1],L=B[P+2];x.push(z,O,O,L,L,z)}}else if(T!==void 0){const B=T.array;R=T.version;for(let P=0,U=B.length/3-1;P<U;P+=3){const z=P+0,O=P+1,L=P+2;x.push(z,O,O,L,L,z)}}else return;const S=new(Bx(x)?Xx:Vx)(x,1);S.version=R;const y=f.get(m);y&&e.remove(y),f.set(m,S)}function v(m){const x=f.get(m);if(x){const M=m.index;M!==null&&x.version<M.version&&_(m)}else _(m);return f.get(m)}return{get:d,update:p,getWireframeAttribute:v}}function PR(o,e,i){let s;function l(x){s=x}let f,h;function d(x){f=x.type,h=x.bytesPerElement}function p(x,M){o.drawElements(s,M,f,x*h),i.update(M,s,1)}function _(x,M,T){T!==0&&(o.drawElementsInstanced(s,M,f,x*h,T),i.update(M,s,T))}function v(x,M,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,x,0,T);let S=0;for(let y=0;y<T;y++)S+=M[y];i.update(S,s,1)}function m(x,M,T,R){if(T===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let y=0;y<x.length;y++)_(x[y]/h,M[y],R[y]);else{S.multiDrawElementsInstancedWEBGL(s,M,0,f,x,0,R,0,T);let y=0;for(let B=0;B<T;B++)y+=M[B]*R[B];i.update(y,s,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=_,this.renderMultiDraw=v,this.renderMultiDrawInstances=m}function zR(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(f/3);break;case o.LINES:i.lines+=d*(f/2);break;case o.LINE_STRIP:i.lines+=d*(f-1);break;case o.LINE_LOOP:i.lines+=d*f;break;case o.POINTS:i.points+=d*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function IR(o,e,i){const s=new WeakMap,l=new nn;function f(h,d,p){const _=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=v!==void 0?v.length:0;let x=s.get(d);if(x===void 0||x.count!==m){let A=function(){F.dispose(),s.delete(d),d.removeEventListener("dispose",A)};var M=A;x!==void 0&&x.texture.dispose();const T=d.morphAttributes.position!==void 0,R=d.morphAttributes.normal!==void 0,S=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],B=d.morphAttributes.normal||[],P=d.morphAttributes.color||[];let U=0;T===!0&&(U=1),R===!0&&(U=2),S===!0&&(U=3);let z=d.attributes.position.count*U,O=1;z>e.maxTextureSize&&(O=Math.ceil(z/e.maxTextureSize),z=e.maxTextureSize);const L=new Float32Array(z*O*4*m),F=new Hx(L,z,O,m);F.type=Aa,F.needsUpdate=!0;const D=U*4;for(let H=0;H<m;H++){const it=y[H],X=B[H],q=P[H],at=z*O*4*H;for(let k=0;k<it.count;k++){const ot=k*D;T===!0&&(l.fromBufferAttribute(it,k),L[at+ot+0]=l.x,L[at+ot+1]=l.y,L[at+ot+2]=l.z,L[at+ot+3]=0),R===!0&&(l.fromBufferAttribute(X,k),L[at+ot+4]=l.x,L[at+ot+5]=l.y,L[at+ot+6]=l.z,L[at+ot+7]=0),S===!0&&(l.fromBufferAttribute(q,k),L[at+ot+8]=l.x,L[at+ot+9]=l.y,L[at+ot+10]=l.z,L[at+ot+11]=q.itemSize===4?l.w:1)}}x={count:m,texture:F,size:new ae(z,O)},s.set(d,x),d.addEventListener("dispose",A)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let T=0;for(let S=0;S<_.length;S++)T+=_[S];const R=d.morphTargetsRelative?1:1-T;p.getUniforms().setValue(o,"morphTargetBaseInfluence",R),p.getUniforms().setValue(o,"morphTargetInfluences",_)}p.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:f}}function BR(o,e,i,s){let l=new WeakMap;function f(p){const _=s.render.frame,v=p.geometry,m=e.get(p,v);if(l.get(m)!==_&&(e.update(m),l.set(m,_)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==_&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,_))),p.isSkinnedMesh){const x=p.skeleton;l.get(x)!==_&&(x.update(),l.set(x,_))}return m}function h(){l=new WeakMap}function d(p){const _=p.target;_.removeEventListener("dispose",d),i.remove(_.instanceMatrix),_.instanceColor!==null&&i.remove(_.instanceColor)}return{update:f,dispose:h}}class Wx extends Xn{constructor(e,i,s,l,f,h,d,p,_,v=co){if(v!==co&&v!==yo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&v===co&&(s=Js),s===void 0&&v===yo&&(s=vo),super(null,l,f,h,d,p,v,s,_),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=d!==void 0?d:Fi,this.minFilter=p!==void 0?p:Fi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const Zx=new Xn,Ly=new Wx(1,1),Kx=new Hx,Qx=new Tb,Jx=new qx,Ny=[],Oy=[],Py=new Float32Array(16),zy=new Float32Array(9),Iy=new Float32Array(4);function Eo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let f=Ny[l];if(f===void 0&&(f=new Float32Array(l),Ny[l]=f),e!==0){s.toArray(f,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(f,d)}return f}function _n(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function vn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function nf(o,e){let i=Oy[e];i===void 0&&(i=new Int32Array(e),Oy[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function FR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function HR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2fv(this.addr,e),vn(i,e)}}function GR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(_n(i,e))return;o.uniform3fv(this.addr,e),vn(i,e)}}function VR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4fv(this.addr,e),vn(i,e)}}function XR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),vn(i,e)}else{if(_n(i,s))return;Iy.set(s),o.uniformMatrix2fv(this.addr,!1,Iy),vn(i,s)}}function kR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),vn(i,e)}else{if(_n(i,s))return;zy.set(s),o.uniformMatrix3fv(this.addr,!1,zy),vn(i,s)}}function YR(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),vn(i,e)}else{if(_n(i,s))return;Py.set(s),o.uniformMatrix4fv(this.addr,!1,Py),vn(i,s)}}function qR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function jR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2iv(this.addr,e),vn(i,e)}}function WR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3iv(this.addr,e),vn(i,e)}}function ZR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4iv(this.addr,e),vn(i,e)}}function KR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function QR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2uiv(this.addr,e),vn(i,e)}}function JR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3uiv(this.addr,e),vn(i,e)}}function $R(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4uiv(this.addr,e),vn(i,e)}}function tC(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let f;this.type===o.SAMPLER_2D_SHADOW?(Ly.compareFunction=Ix,f=Ly):f=Zx,i.setTexture2D(e||f,l)}function eC(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||Qx,l)}function nC(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||Jx,l)}function iC(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||Kx,l)}function aC(o){switch(o){case 5126:return FR;case 35664:return HR;case 35665:return GR;case 35666:return VR;case 35674:return XR;case 35675:return kR;case 35676:return YR;case 5124:case 35670:return qR;case 35667:case 35671:return jR;case 35668:case 35672:return WR;case 35669:case 35673:return ZR;case 5125:return KR;case 36294:return QR;case 36295:return JR;case 36296:return $R;case 35678:case 36198:case 36298:case 36306:case 35682:return tC;case 35679:case 36299:case 36307:return eC;case 35680:case 36300:case 36308:case 36293:return nC;case 36289:case 36303:case 36311:case 36292:return iC}}function sC(o,e){o.uniform1fv(this.addr,e)}function rC(o,e){const i=Eo(e,this.size,2);o.uniform2fv(this.addr,i)}function oC(o,e){const i=Eo(e,this.size,3);o.uniform3fv(this.addr,i)}function lC(o,e){const i=Eo(e,this.size,4);o.uniform4fv(this.addr,i)}function uC(o,e){const i=Eo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function cC(o,e){const i=Eo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function fC(o,e){const i=Eo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function hC(o,e){o.uniform1iv(this.addr,e)}function dC(o,e){o.uniform2iv(this.addr,e)}function pC(o,e){o.uniform3iv(this.addr,e)}function mC(o,e){o.uniform4iv(this.addr,e)}function gC(o,e){o.uniform1uiv(this.addr,e)}function _C(o,e){o.uniform2uiv(this.addr,e)}function vC(o,e){o.uniform3uiv(this.addr,e)}function yC(o,e){o.uniform4uiv(this.addr,e)}function xC(o,e,i){const s=this.cache,l=e.length,f=nf(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||Zx,f[h])}function SC(o,e,i){const s=this.cache,l=e.length,f=nf(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||Qx,f[h])}function MC(o,e,i){const s=this.cache,l=e.length,f=nf(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||Jx,f[h])}function EC(o,e,i){const s=this.cache,l=e.length,f=nf(i,l);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||Kx,f[h])}function TC(o){switch(o){case 5126:return sC;case 35664:return rC;case 35665:return oC;case 35666:return lC;case 35674:return uC;case 35675:return cC;case 35676:return fC;case 5124:case 35670:return hC;case 35667:case 35671:return dC;case 35668:case 35672:return pC;case 35669:case 35673:return mC;case 5125:return gC;case 36294:return _C;case 36295:return vC;case 36296:return yC;case 35678:case 36198:case 36298:case 36306:case 35682:return xC;case 35679:case 36299:case 36307:return SC;case 35680:case 36300:case 36308:case 36293:return MC;case 36289:case 36303:case 36311:case 36292:return EC}}class bC{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=aC(i.type)}}class AC{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=TC(i.type)}}class RC{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let f=0,h=l.length;f!==h;++f){const d=l[f];d.setValue(e,i[d.id],s)}}}const cp=/(\w+)(\])?(\[|\.)?/g;function By(o,e){o.seq.push(e),o.map[e.id]=e}function CC(o,e,i){const s=o.name,l=s.length;for(cp.lastIndex=0;;){const f=cp.exec(s),h=cp.lastIndex;let d=f[1];const p=f[2]==="]",_=f[3];if(p&&(d=d|0),_===void 0||_==="["&&h+2===l){By(i,_===void 0?new bC(d,o,e):new AC(d,o,e));break}else{let m=i.map[d];m===void 0&&(m=new RC(d),By(i,m)),i=m}}}class kc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const f=e.getActiveUniform(i,l),h=e.getUniformLocation(i,f.name);CC(f,h,this)}}setValue(e,i,s,l){const f=this.map[i];f!==void 0&&f.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let f=0,h=i.length;f!==h;++f){const d=i[f],p=s[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,f=e.length;l!==f;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function Fy(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const wC=37297;let DC=0;function UC(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let h=l;h<f;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const Hy=new pe;function LC(o){Ne._getMatrix(Hy,Ne.workingColorSpace,o);const e=`mat3( ${Hy.elements.map(i=>i.toFixed(4))} )`;switch(Ne.getTransfer(o)){case Jc:return[e,"LinearTransferOETF"];case ke:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Gy(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(s&&l==="")return"";const f=/ERROR: 0:(\d+)/.exec(l);if(f){const h=parseInt(f[1]);return i.toUpperCase()+`

`+l+`

`+UC(o.getShaderSource(e),h)}else return l}function NC(o,e){const i=LC(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function OC(o,e){let i;switch(e){case zT:i="Linear";break;case IT:i="Reinhard";break;case BT:i="Cineon";break;case FT:i="ACESFilmic";break;case GT:i="AgX";break;case VT:i="Neutral";break;case HT:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const bc=new Y;function PC(){Ne.getLuminanceCoefficients(bc);const o=bc.x.toFixed(4),e=bc.y.toFixed(4),i=bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zC(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rl).join(`
`)}function IC(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function BC(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const f=o.getActiveAttrib(e,l),h=f.name;let d=1;f.type===o.FLOAT_MAT2&&(d=2),f.type===o.FLOAT_MAT3&&(d=3),f.type===o.FLOAT_MAT4&&(d=4),i[h]={type:f.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function Rl(o){return o!==""}function Vy(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xy(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const FC=/^[ \t]*#include +<([\w\d./]+)>/gm;function rm(o){return o.replace(FC,GC)}const HC=new Map;function GC(o,e){let i=ge[e];if(i===void 0){const s=HC.get(e);if(s!==void 0)i=ge[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return rm(i)}const VC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ky(o){return o.replace(VC,XC)}function XC(o,e,i,s){let l="";for(let f=parseInt(e);f<parseInt(i);f++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return l}function Yy(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function kC(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Ex?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===mT?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ta&&(e="SHADOWMAP_TYPE_VSM"),e}function YC(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case go:case _o:e="ENVMAP_TYPE_CUBE";break;case Qc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function qC(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case _o:e="ENVMAP_MODE_REFRACTION";break}return e}function jC(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Tx:e="ENVMAP_BLENDING_MULTIPLY";break;case OT:e="ENVMAP_BLENDING_MIX";break;case PT:e="ENVMAP_BLENDING_ADD";break}return e}function WC(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function ZC(o,e,i,s){const l=o.getContext(),f=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=kC(i),_=YC(i),v=qC(i),m=jC(i),x=WC(i),M=zC(i),T=IC(f),R=l.createProgram();let S,y,B=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(Rl).join(`
`),S.length>0&&(S+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(Rl).join(`
`),y.length>0&&(y+=`
`)):(S=[Yy(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rl).join(`
`),y=[Yy(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.envMap?"#define "+v:"",i.envMap?"#define "+m:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ms?"#define TONE_MAPPING":"",i.toneMapping!==ms?ge.tonemapping_pars_fragment:"",i.toneMapping!==ms?OC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,NC("linearToOutputTexel",i.outputColorSpace),PC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Rl).join(`
`)),h=rm(h),h=Vy(h,i),h=Xy(h,i),d=rm(d),d=Vy(d,i),d=Xy(d,i),h=ky(h),d=ky(d),i.isRawShaderMaterial!==!0&&(B=`#version 300 es
`,S=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,y=["#define varying in",i.glslVersion===iy?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===iy?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const P=B+S+h,U=B+y+d,z=Fy(l,l.VERTEX_SHADER,P),O=Fy(l,l.FRAGMENT_SHADER,U);l.attachShader(R,z),l.attachShader(R,O),i.index0AttributeName!==void 0?l.bindAttribLocation(R,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(R,0,"position"),l.linkProgram(R);function L(H){if(o.debug.checkShaderErrors){const it=l.getProgramInfoLog(R).trim(),X=l.getShaderInfoLog(z).trim(),q=l.getShaderInfoLog(O).trim();let at=!0,k=!0;if(l.getProgramParameter(R,l.LINK_STATUS)===!1)if(at=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,R,z,O);else{const ot=Gy(l,z,"vertex"),tt=Gy(l,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(R,l.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+it+`
`+ot+`
`+tt)}else it!==""?console.warn("THREE.WebGLProgram: Program Info Log:",it):(X===""||q==="")&&(k=!1);k&&(H.diagnostics={runnable:at,programLog:it,vertexShader:{log:X,prefix:S},fragmentShader:{log:q,prefix:y}})}l.deleteShader(z),l.deleteShader(O),F=new kc(l,R),D=BC(l,R)}let F;this.getUniforms=function(){return F===void 0&&L(this),F};let D;this.getAttributes=function(){return D===void 0&&L(this),D};let A=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=l.getProgramParameter(R,wC)),A},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=DC++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=z,this.fragmentShader=O,this}let KC=0;class QC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),f=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(f)===!1&&(h.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new JC(e),i.set(e,s)),s}}class JC{constructor(e){this.id=KC++,this.code=e,this.usedTimes=0}}function $C(o,e,i,s,l,f,h){const d=new Sm,p=new QC,_=new Set,v=[],m=l.logarithmicDepthBuffer,x=l.vertexTextures;let M=l.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(D){return _.add(D),D===0?"uv":`uv${D}`}function S(D,A,H,it,X){const q=it.fog,at=X.geometry,k=D.isMeshStandardMaterial?it.environment:null,ot=(D.isMeshStandardMaterial?i:e).get(D.envMap||k),tt=ot&&ot.mapping===Qc?ot.image.height:null,Mt=T[D.type];D.precision!==null&&(M=l.getMaxPrecision(D.precision),M!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",M,"instead."));const Et=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,Gt=Et!==void 0?Et.length:0;let se=0;at.morphAttributes.position!==void 0&&(se=1),at.morphAttributes.normal!==void 0&&(se=2),at.morphAttributes.color!==void 0&&(se=3);let Se,w,W,vt;if(Mt){const ue=$i[Mt];Se=ue.vertexShader,w=ue.fragmentShader}else Se=D.vertexShader,w=D.fragmentShader,p.update(D),W=p.getVertexShaderID(D),vt=p.getFragmentShaderID(D);const ht=o.getRenderTarget(),wt=o.state.buffers.depth.getReversed(),Ot=X.isInstancedMesh===!0,Ht=X.isBatchedMesh===!0,Ct=!!D.map,Dt=!!D.matcap,Ce=!!ot,Q=!!D.aoMap,an=!!D.lightMap,oe=!!D.bumpMap,ee=!!D.normalMap,Nt=!!D.displacementMap,_e=!!D.emissiveMap,Kt=!!D.metalnessMap,N=!!D.roughnessMap,b=D.anisotropy>0,st=D.clearcoat>0,yt=D.dispersion>0,St=D.iridescence>0,_t=D.sheen>0,Yt=D.transmission>0,Pt=b&&!!D.anisotropyMap,zt=st&&!!D.clearcoatMap,ve=st&&!!D.clearcoatNormalMap,Tt=st&&!!D.clearcoatRoughnessMap,Vt=St&&!!D.iridescenceMap,ne=St&&!!D.iridescenceThicknessMap,pt=_t&&!!D.sheenColorMap,xt=_t&&!!D.sheenRoughnessMap,Qt=!!D.specularMap,qt=!!D.specularColorMap,me=!!D.specularIntensityMap,G=Yt&&!!D.transmissionMap,At=Yt&&!!D.thicknessMap,ct=!!D.gradientMap,dt=!!D.alphaMap,Ut=D.alphaTest>0,bt=!!D.alphaHash,Jt=!!D.extensions;let we=ms;D.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(we=o.toneMapping);const qe={shaderID:Mt,shaderType:D.type,shaderName:D.name,vertexShader:Se,fragmentShader:w,defines:D.defines,customVertexShaderID:W,customFragmentShaderID:vt,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:M,batching:Ht,batchingColor:Ht&&X._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&X.instanceColor!==null,instancingMorph:Ot&&X.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:ht===null?o.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:So,alphaToCoverage:!!D.alphaToCoverage,map:Ct,matcap:Dt,envMap:Ce,envMapMode:Ce&&ot.mapping,envMapCubeUVHeight:tt,aoMap:Q,lightMap:an,bumpMap:oe,normalMap:ee,displacementMap:x&&Nt,emissiveMap:_e,normalMapObjectSpace:ee&&D.normalMapType===qT,normalMapTangentSpace:ee&&D.normalMapType===zx,metalnessMap:Kt,roughnessMap:N,anisotropy:b,anisotropyMap:Pt,clearcoat:st,clearcoatMap:zt,clearcoatNormalMap:ve,clearcoatRoughnessMap:Tt,dispersion:yt,iridescence:St,iridescenceMap:Vt,iridescenceThicknessMap:ne,sheen:_t,sheenColorMap:pt,sheenRoughnessMap:xt,specularMap:Qt,specularColorMap:qt,specularIntensityMap:me,transmission:Yt,transmissionMap:G,thicknessMap:At,gradientMap:ct,opaque:D.transparent===!1&&D.blending===uo&&D.alphaToCoverage===!1,alphaMap:dt,alphaTest:Ut,alphaHash:bt,combine:D.combine,mapUv:Ct&&R(D.map.channel),aoMapUv:Q&&R(D.aoMap.channel),lightMapUv:an&&R(D.lightMap.channel),bumpMapUv:oe&&R(D.bumpMap.channel),normalMapUv:ee&&R(D.normalMap.channel),displacementMapUv:Nt&&R(D.displacementMap.channel),emissiveMapUv:_e&&R(D.emissiveMap.channel),metalnessMapUv:Kt&&R(D.metalnessMap.channel),roughnessMapUv:N&&R(D.roughnessMap.channel),anisotropyMapUv:Pt&&R(D.anisotropyMap.channel),clearcoatMapUv:zt&&R(D.clearcoatMap.channel),clearcoatNormalMapUv:ve&&R(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&R(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Vt&&R(D.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&R(D.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&R(D.sheenColorMap.channel),sheenRoughnessMapUv:xt&&R(D.sheenRoughnessMap.channel),specularMapUv:Qt&&R(D.specularMap.channel),specularColorMapUv:qt&&R(D.specularColorMap.channel),specularIntensityMapUv:me&&R(D.specularIntensityMap.channel),transmissionMapUv:G&&R(D.transmissionMap.channel),thicknessMapUv:At&&R(D.thicknessMap.channel),alphaMapUv:dt&&R(D.alphaMap.channel),vertexTangents:!!at.attributes.tangent&&(ee||b),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!at.attributes.uv&&(Ct||dt),fog:!!q,useFog:D.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:wt,skinning:X.isSkinnedMesh===!0,morphTargets:at.morphAttributes.position!==void 0,morphNormals:at.morphAttributes.normal!==void 0,morphColors:at.morphAttributes.color!==void 0,morphTargetsCount:Gt,morphTextureStride:se,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:D.dithering,shadowMapEnabled:o.shadowMap.enabled&&H.length>0,shadowMapType:o.shadowMap.type,toneMapping:we,decodeVideoTexture:Ct&&D.map.isVideoTexture===!0&&Ne.getTransfer(D.map.colorSpace)===ke,decodeVideoTextureEmissive:_e&&D.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(D.emissiveMap.colorSpace)===ke,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===ba,flipSided:D.side===Jn,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:Jt&&D.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&D.extensions.multiDraw===!0||Ht)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return qe.vertexUv1s=_.has(1),qe.vertexUv2s=_.has(2),qe.vertexUv3s=_.has(3),_.clear(),qe}function y(D){const A=[];if(D.shaderID?A.push(D.shaderID):(A.push(D.customVertexShaderID),A.push(D.customFragmentShaderID)),D.defines!==void 0)for(const H in D.defines)A.push(H),A.push(D.defines[H]);return D.isRawShaderMaterial===!1&&(B(A,D),P(A,D),A.push(o.outputColorSpace)),A.push(D.customProgramCacheKey),A.join()}function B(D,A){D.push(A.precision),D.push(A.outputColorSpace),D.push(A.envMapMode),D.push(A.envMapCubeUVHeight),D.push(A.mapUv),D.push(A.alphaMapUv),D.push(A.lightMapUv),D.push(A.aoMapUv),D.push(A.bumpMapUv),D.push(A.normalMapUv),D.push(A.displacementMapUv),D.push(A.emissiveMapUv),D.push(A.metalnessMapUv),D.push(A.roughnessMapUv),D.push(A.anisotropyMapUv),D.push(A.clearcoatMapUv),D.push(A.clearcoatNormalMapUv),D.push(A.clearcoatRoughnessMapUv),D.push(A.iridescenceMapUv),D.push(A.iridescenceThicknessMapUv),D.push(A.sheenColorMapUv),D.push(A.sheenRoughnessMapUv),D.push(A.specularMapUv),D.push(A.specularColorMapUv),D.push(A.specularIntensityMapUv),D.push(A.transmissionMapUv),D.push(A.thicknessMapUv),D.push(A.combine),D.push(A.fogExp2),D.push(A.sizeAttenuation),D.push(A.morphTargetsCount),D.push(A.morphAttributeCount),D.push(A.numDirLights),D.push(A.numPointLights),D.push(A.numSpotLights),D.push(A.numSpotLightMaps),D.push(A.numHemiLights),D.push(A.numRectAreaLights),D.push(A.numDirLightShadows),D.push(A.numPointLightShadows),D.push(A.numSpotLightShadows),D.push(A.numSpotLightShadowsWithMaps),D.push(A.numLightProbes),D.push(A.shadowMapType),D.push(A.toneMapping),D.push(A.numClippingPlanes),D.push(A.numClipIntersection),D.push(A.depthPacking)}function P(D,A){d.disableAll(),A.supportsVertexTextures&&d.enable(0),A.instancing&&d.enable(1),A.instancingColor&&d.enable(2),A.instancingMorph&&d.enable(3),A.matcap&&d.enable(4),A.envMap&&d.enable(5),A.normalMapObjectSpace&&d.enable(6),A.normalMapTangentSpace&&d.enable(7),A.clearcoat&&d.enable(8),A.iridescence&&d.enable(9),A.alphaTest&&d.enable(10),A.vertexColors&&d.enable(11),A.vertexAlphas&&d.enable(12),A.vertexUv1s&&d.enable(13),A.vertexUv2s&&d.enable(14),A.vertexUv3s&&d.enable(15),A.vertexTangents&&d.enable(16),A.anisotropy&&d.enable(17),A.alphaHash&&d.enable(18),A.batching&&d.enable(19),A.dispersion&&d.enable(20),A.batchingColor&&d.enable(21),D.push(d.mask),d.disableAll(),A.fog&&d.enable(0),A.useFog&&d.enable(1),A.flatShading&&d.enable(2),A.logarithmicDepthBuffer&&d.enable(3),A.reverseDepthBuffer&&d.enable(4),A.skinning&&d.enable(5),A.morphTargets&&d.enable(6),A.morphNormals&&d.enable(7),A.morphColors&&d.enable(8),A.premultipliedAlpha&&d.enable(9),A.shadowMapEnabled&&d.enable(10),A.doubleSided&&d.enable(11),A.flipSided&&d.enable(12),A.useDepthPacking&&d.enable(13),A.dithering&&d.enable(14),A.transmission&&d.enable(15),A.sheen&&d.enable(16),A.opaque&&d.enable(17),A.pointsUvs&&d.enable(18),A.decodeVideoTexture&&d.enable(19),A.decodeVideoTextureEmissive&&d.enable(20),A.alphaToCoverage&&d.enable(21),D.push(d.mask)}function U(D){const A=T[D.type];let H;if(A){const it=$i[A];H=zb.clone(it.uniforms)}else H=D.uniforms;return H}function z(D,A){let H;for(let it=0,X=v.length;it<X;it++){const q=v[it];if(q.cacheKey===A){H=q,++H.usedTimes;break}}return H===void 0&&(H=new ZC(o,A,D,f),v.push(H)),H}function O(D){if(--D.usedTimes===0){const A=v.indexOf(D);v[A]=v[v.length-1],v.pop(),D.destroy()}}function L(D){p.remove(D)}function F(){p.dispose()}return{getParameters:S,getProgramCacheKey:y,getUniforms:U,acquireProgram:z,releaseProgram:O,releaseShaderCache:L,programs:v,dispose:F}}function tw(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function f(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:f}}function ew(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function qy(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function jy(){const o=[];let e=0;const i=[],s=[],l=[];function f(){e=0,i.length=0,s.length=0,l.length=0}function h(m,x,M,T,R,S){let y=o[e];return y===void 0?(y={id:m.id,object:m,geometry:x,material:M,groupOrder:T,renderOrder:m.renderOrder,z:R,group:S},o[e]=y):(y.id=m.id,y.object=m,y.geometry=x,y.material=M,y.groupOrder=T,y.renderOrder=m.renderOrder,y.z=R,y.group=S),e++,y}function d(m,x,M,T,R,S){const y=h(m,x,M,T,R,S);M.transmission>0?s.push(y):M.transparent===!0?l.push(y):i.push(y)}function p(m,x,M,T,R,S){const y=h(m,x,M,T,R,S);M.transmission>0?s.unshift(y):M.transparent===!0?l.unshift(y):i.unshift(y)}function _(m,x){i.length>1&&i.sort(m||ew),s.length>1&&s.sort(x||qy),l.length>1&&l.sort(x||qy)}function v(){for(let m=e,x=o.length;m<x;m++){const M=o[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:s,transparent:l,init:f,push:d,unshift:p,finish:v,sort:_}}function nw(){let o=new WeakMap;function e(s,l){const f=o.get(s);let h;return f===void 0?(h=new jy,o.set(s,[h])):l>=f.length?(h=new jy,f.push(h)):h=f[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function iw(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new Y,color:new Me};break;case"SpotLight":i={position:new Y,direction:new Y,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new Y,color:new Me,distance:0,decay:0};break;case"HemisphereLight":i={direction:new Y,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":i={color:new Me,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return o[e.id]=i,i}}}function aw(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let sw=0;function rw(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function ow(o){const e=new iw,i=aw(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let _=0;_<9;_++)s.probe.push(new Y);const l=new Y,f=new Qe,h=new Qe;function d(_){let v=0,m=0,x=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let M=0,T=0,R=0,S=0,y=0,B=0,P=0,U=0,z=0,O=0,L=0;_.sort(rw);for(let D=0,A=_.length;D<A;D++){const H=_[D],it=H.color,X=H.intensity,q=H.distance,at=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)v+=it.r*X,m+=it.g*X,x+=it.b*X;else if(H.isLightProbe){for(let k=0;k<9;k++)s.probe[k].addScaledVector(H.sh.coefficients[k],X);L++}else if(H.isDirectionalLight){const k=e.get(H);if(k.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const ot=H.shadow,tt=i.get(H);tt.shadowIntensity=ot.intensity,tt.shadowBias=ot.bias,tt.shadowNormalBias=ot.normalBias,tt.shadowRadius=ot.radius,tt.shadowMapSize=ot.mapSize,s.directionalShadow[M]=tt,s.directionalShadowMap[M]=at,s.directionalShadowMatrix[M]=H.shadow.matrix,B++}s.directional[M]=k,M++}else if(H.isSpotLight){const k=e.get(H);k.position.setFromMatrixPosition(H.matrixWorld),k.color.copy(it).multiplyScalar(X),k.distance=q,k.coneCos=Math.cos(H.angle),k.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),k.decay=H.decay,s.spot[R]=k;const ot=H.shadow;if(H.map&&(s.spotLightMap[z]=H.map,z++,ot.updateMatrices(H),H.castShadow&&O++),s.spotLightMatrix[R]=ot.matrix,H.castShadow){const tt=i.get(H);tt.shadowIntensity=ot.intensity,tt.shadowBias=ot.bias,tt.shadowNormalBias=ot.normalBias,tt.shadowRadius=ot.radius,tt.shadowMapSize=ot.mapSize,s.spotShadow[R]=tt,s.spotShadowMap[R]=at,U++}R++}else if(H.isRectAreaLight){const k=e.get(H);k.color.copy(it).multiplyScalar(X),k.halfWidth.set(H.width*.5,0,0),k.halfHeight.set(0,H.height*.5,0),s.rectArea[S]=k,S++}else if(H.isPointLight){const k=e.get(H);if(k.color.copy(H.color).multiplyScalar(H.intensity),k.distance=H.distance,k.decay=H.decay,H.castShadow){const ot=H.shadow,tt=i.get(H);tt.shadowIntensity=ot.intensity,tt.shadowBias=ot.bias,tt.shadowNormalBias=ot.normalBias,tt.shadowRadius=ot.radius,tt.shadowMapSize=ot.mapSize,tt.shadowCameraNear=ot.camera.near,tt.shadowCameraFar=ot.camera.far,s.pointShadow[T]=tt,s.pointShadowMap[T]=at,s.pointShadowMatrix[T]=H.shadow.matrix,P++}s.point[T]=k,T++}else if(H.isHemisphereLight){const k=e.get(H);k.skyColor.copy(H.color).multiplyScalar(X),k.groundColor.copy(H.groundColor).multiplyScalar(X),s.hemi[y]=k,y++}}S>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=It.LTC_FLOAT_1,s.rectAreaLTC2=It.LTC_FLOAT_2):(s.rectAreaLTC1=It.LTC_HALF_1,s.rectAreaLTC2=It.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=m,s.ambient[2]=x;const F=s.hash;(F.directionalLength!==M||F.pointLength!==T||F.spotLength!==R||F.rectAreaLength!==S||F.hemiLength!==y||F.numDirectionalShadows!==B||F.numPointShadows!==P||F.numSpotShadows!==U||F.numSpotMaps!==z||F.numLightProbes!==L)&&(s.directional.length=M,s.spot.length=R,s.rectArea.length=S,s.point.length=T,s.hemi.length=y,s.directionalShadow.length=B,s.directionalShadowMap.length=B,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=U,s.spotShadowMap.length=U,s.directionalShadowMatrix.length=B,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=U+z-O,s.spotLightMap.length=z,s.numSpotLightShadowsWithMaps=O,s.numLightProbes=L,F.directionalLength=M,F.pointLength=T,F.spotLength=R,F.rectAreaLength=S,F.hemiLength=y,F.numDirectionalShadows=B,F.numPointShadows=P,F.numSpotShadows=U,F.numSpotMaps=z,F.numLightProbes=L,s.version=sw++)}function p(_,v){let m=0,x=0,M=0,T=0,R=0;const S=v.matrixWorldInverse;for(let y=0,B=_.length;y<B;y++){const P=_[y];if(P.isDirectionalLight){const U=s.directional[m];U.direction.setFromMatrixPosition(P.matrixWorld),l.setFromMatrixPosition(P.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(S),m++}else if(P.isSpotLight){const U=s.spot[M];U.position.setFromMatrixPosition(P.matrixWorld),U.position.applyMatrix4(S),U.direction.setFromMatrixPosition(P.matrixWorld),l.setFromMatrixPosition(P.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(S),M++}else if(P.isRectAreaLight){const U=s.rectArea[T];U.position.setFromMatrixPosition(P.matrixWorld),U.position.applyMatrix4(S),h.identity(),f.copy(P.matrixWorld),f.premultiply(S),h.extractRotation(f),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),U.halfWidth.applyMatrix4(h),U.halfHeight.applyMatrix4(h),T++}else if(P.isPointLight){const U=s.point[x];U.position.setFromMatrixPosition(P.matrixWorld),U.position.applyMatrix4(S),x++}else if(P.isHemisphereLight){const U=s.hemi[R];U.direction.setFromMatrixPosition(P.matrixWorld),U.direction.transformDirection(S),R++}}}return{setup:d,setupView:p,state:s}}function Wy(o){const e=new ow(o),i=[],s=[];function l(v){_.camera=v,i.length=0,s.length=0}function f(v){i.push(v)}function h(v){s.push(v)}function d(){e.setup(i)}function p(v){e.setupView(i,v)}const _={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:_,setupLights:d,setupLightsView:p,pushLight:f,pushShadow:h}}function lw(o){let e=new WeakMap;function i(l,f=0){const h=e.get(l);let d;return h===void 0?(d=new Wy(o),e.set(l,[d])):f>=h.length?(d=new Wy(o),h.push(d)):d=h[f],d}function s(){e=new WeakMap}return{get:i,dispose:s}}class uw extends nr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=kT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class cw extends nr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const fw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hw=`uniform sampler2D shadow_pass;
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
}`;function dw(o,e,i){let s=new Mm;const l=new ae,f=new ae,h=new nn,d=new uw({depthPacking:YT}),p=new cw,_={},v=i.maxTextureSize,m={[gs]:Jn,[Jn]:gs,[ba]:ba},x=new _s({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:fw,fragmentShader:hw}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const T=new Ri;T.setAttribute("position",new Hi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new mi(T,x),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ex;let y=this.type;this.render=function(O,L,F){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||O.length===0)return;const D=o.getRenderTarget(),A=o.getActiveCubeFace(),H=o.getActiveMipmapLevel(),it=o.state;it.setBlending(ps),it.buffers.color.setClear(1,1,1,1),it.buffers.depth.setTest(!0),it.setScissorTest(!1);const X=y!==Ta&&this.type===Ta,q=y===Ta&&this.type!==Ta;for(let at=0,k=O.length;at<k;at++){const ot=O[at],tt=ot.shadow;if(tt===void 0){console.warn("THREE.WebGLShadowMap:",ot,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;l.copy(tt.mapSize);const Mt=tt.getFrameExtents();if(l.multiply(Mt),f.copy(tt.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(f.x=Math.floor(v/Mt.x),l.x=f.x*Mt.x,tt.mapSize.x=f.x),l.y>v&&(f.y=Math.floor(v/Mt.y),l.y=f.y*Mt.y,tt.mapSize.y=f.y)),tt.map===null||X===!0||q===!0){const Gt=this.type!==Ta?{minFilter:Fi,magFilter:Fi}:{};tt.map!==null&&tt.map.dispose(),tt.map=new $s(l.x,l.y,Gt),tt.map.texture.name=ot.name+".shadowMap",tt.camera.updateProjectionMatrix()}o.setRenderTarget(tt.map),o.clear();const Et=tt.getViewportCount();for(let Gt=0;Gt<Et;Gt++){const se=tt.getViewport(Gt);h.set(f.x*se.x,f.y*se.y,f.x*se.z,f.y*se.w),it.viewport(h),tt.updateMatrices(ot,Gt),s=tt.getFrustum(),U(L,F,tt.camera,ot,this.type)}tt.isPointLightShadow!==!0&&this.type===Ta&&B(tt,F),tt.needsUpdate=!1}y=this.type,S.needsUpdate=!1,o.setRenderTarget(D,A,H)};function B(O,L){const F=e.update(R);x.defines.VSM_SAMPLES!==O.blurSamples&&(x.defines.VSM_SAMPLES=O.blurSamples,M.defines.VSM_SAMPLES=O.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new $s(l.x,l.y)),x.uniforms.shadow_pass.value=O.map.texture,x.uniforms.resolution.value=O.mapSize,x.uniforms.radius.value=O.radius,o.setRenderTarget(O.mapPass),o.clear(),o.renderBufferDirect(L,null,F,x,R,null),M.uniforms.shadow_pass.value=O.mapPass.texture,M.uniforms.resolution.value=O.mapSize,M.uniforms.radius.value=O.radius,o.setRenderTarget(O.map),o.clear(),o.renderBufferDirect(L,null,F,M,R,null)}function P(O,L,F,D){let A=null;const H=F.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(H!==void 0)A=H;else if(A=F.isPointLight===!0?p:d,o.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const it=A.uuid,X=L.uuid;let q=_[it];q===void 0&&(q={},_[it]=q);let at=q[X];at===void 0&&(at=A.clone(),q[X]=at,L.addEventListener("dispose",z)),A=at}if(A.visible=L.visible,A.wireframe=L.wireframe,D===Ta?A.side=L.shadowSide!==null?L.shadowSide:L.side:A.side=L.shadowSide!==null?L.shadowSide:m[L.side],A.alphaMap=L.alphaMap,A.alphaTest=L.alphaTest,A.map=L.map,A.clipShadows=L.clipShadows,A.clippingPlanes=L.clippingPlanes,A.clipIntersection=L.clipIntersection,A.displacementMap=L.displacementMap,A.displacementScale=L.displacementScale,A.displacementBias=L.displacementBias,A.wireframeLinewidth=L.wireframeLinewidth,A.linewidth=L.linewidth,F.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const it=o.properties.get(A);it.light=F}return A}function U(O,L,F,D,A){if(O.visible===!1)return;if(O.layers.test(L.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&A===Ta)&&(!O.frustumCulled||s.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,O.matrixWorld);const X=e.update(O),q=O.material;if(Array.isArray(q)){const at=X.groups;for(let k=0,ot=at.length;k<ot;k++){const tt=at[k],Mt=q[tt.materialIndex];if(Mt&&Mt.visible){const Et=P(O,Mt,D,A);O.onBeforeShadow(o,O,L,F,X,Et,tt),o.renderBufferDirect(F,null,X,Et,O,tt),O.onAfterShadow(o,O,L,F,X,Et,tt)}}}else if(q.visible){const at=P(O,q,D,A);O.onBeforeShadow(o,O,L,F,X,at,null),o.renderBufferDirect(F,null,X,at,O,null),O.onAfterShadow(o,O,L,F,X,at,null)}}const it=O.children;for(let X=0,q=it.length;X<q;X++)U(it[X],L,F,D,A)}function z(O){O.target.removeEventListener("dispose",z);for(const F in _){const D=_[F],A=O.target.uuid;A in D&&(D[A].dispose(),delete D[A])}}}const pw={[Sp]:Mp,[Ep]:Ap,[Tp]:Rp,[mo]:bp,[Mp]:Sp,[Ap]:Ep,[Rp]:Tp,[bp]:mo};function mw(o,e){function i(){let G=!1;const At=new nn;let ct=null;const dt=new nn(0,0,0,0);return{setMask:function(Ut){ct!==Ut&&!G&&(o.colorMask(Ut,Ut,Ut,Ut),ct=Ut)},setLocked:function(Ut){G=Ut},setClear:function(Ut,bt,Jt,we,qe){qe===!0&&(Ut*=we,bt*=we,Jt*=we),At.set(Ut,bt,Jt,we),dt.equals(At)===!1&&(o.clearColor(Ut,bt,Jt,we),dt.copy(At))},reset:function(){G=!1,ct=null,dt.set(-1,0,0,0)}}}function s(){let G=!1,At=!1,ct=null,dt=null,Ut=null;return{setReversed:function(bt){if(At!==bt){const Jt=e.get("EXT_clip_control");At?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT);const we=Ut;Ut=null,this.setClear(we)}At=bt},getReversed:function(){return At},setTest:function(bt){bt?ht(o.DEPTH_TEST):wt(o.DEPTH_TEST)},setMask:function(bt){ct!==bt&&!G&&(o.depthMask(bt),ct=bt)},setFunc:function(bt){if(At&&(bt=pw[bt]),dt!==bt){switch(bt){case Sp:o.depthFunc(o.NEVER);break;case Mp:o.depthFunc(o.ALWAYS);break;case Ep:o.depthFunc(o.LESS);break;case mo:o.depthFunc(o.LEQUAL);break;case Tp:o.depthFunc(o.EQUAL);break;case bp:o.depthFunc(o.GEQUAL);break;case Ap:o.depthFunc(o.GREATER);break;case Rp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}dt=bt}},setLocked:function(bt){G=bt},setClear:function(bt){Ut!==bt&&(At&&(bt=1-bt),o.clearDepth(bt),Ut=bt)},reset:function(){G=!1,ct=null,dt=null,Ut=null,At=!1}}}function l(){let G=!1,At=null,ct=null,dt=null,Ut=null,bt=null,Jt=null,we=null,qe=null;return{setTest:function(ue){G||(ue?ht(o.STENCIL_TEST):wt(o.STENCIL_TEST))},setMask:function(ue){At!==ue&&!G&&(o.stencilMask(ue),At=ue)},setFunc:function(ue,de,Ue){(ct!==ue||dt!==de||Ut!==Ue)&&(o.stencilFunc(ue,de,Ue),ct=ue,dt=de,Ut=Ue)},setOp:function(ue,de,Ue){(bt!==ue||Jt!==de||we!==Ue)&&(o.stencilOp(ue,de,Ue),bt=ue,Jt=de,we=Ue)},setLocked:function(ue){G=ue},setClear:function(ue){qe!==ue&&(o.clearStencil(ue),qe=ue)},reset:function(){G=!1,At=null,ct=null,dt=null,Ut=null,bt=null,Jt=null,we=null,qe=null}}}const f=new i,h=new s,d=new l,p=new WeakMap,_=new WeakMap;let v={},m={},x=new WeakMap,M=[],T=null,R=!1,S=null,y=null,B=null,P=null,U=null,z=null,O=null,L=new Me(0,0,0),F=0,D=!1,A=null,H=null,it=null,X=null,q=null;const at=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,ot=0;const tt=o.getParameter(o.VERSION);tt.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(tt)[1]),k=ot>=1):tt.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),k=ot>=2);let Mt=null,Et={};const Gt=o.getParameter(o.SCISSOR_BOX),se=o.getParameter(o.VIEWPORT),Se=new nn().fromArray(Gt),w=new nn().fromArray(se);function W(G,At,ct,dt){const Ut=new Uint8Array(4),bt=o.createTexture();o.bindTexture(G,bt),o.texParameteri(G,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(G,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Jt=0;Jt<ct;Jt++)G===o.TEXTURE_3D||G===o.TEXTURE_2D_ARRAY?o.texImage3D(At,0,o.RGBA,1,1,dt,0,o.RGBA,o.UNSIGNED_BYTE,Ut):o.texImage2D(At+Jt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ut);return bt}const vt={};vt[o.TEXTURE_2D]=W(o.TEXTURE_2D,o.TEXTURE_2D,1),vt[o.TEXTURE_CUBE_MAP]=W(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[o.TEXTURE_2D_ARRAY]=W(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),vt[o.TEXTURE_3D]=W(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ht(o.DEPTH_TEST),h.setFunc(mo),oe(!1),ee(Jv),ht(o.CULL_FACE),Q(ps);function ht(G){v[G]!==!0&&(o.enable(G),v[G]=!0)}function wt(G){v[G]!==!1&&(o.disable(G),v[G]=!1)}function Ot(G,At){return m[G]!==At?(o.bindFramebuffer(G,At),m[G]=At,G===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=At),G===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=At),!0):!1}function Ht(G,At){let ct=M,dt=!1;if(G){ct=x.get(At),ct===void 0&&(ct=[],x.set(At,ct));const Ut=G.textures;if(ct.length!==Ut.length||ct[0]!==o.COLOR_ATTACHMENT0){for(let bt=0,Jt=Ut.length;bt<Jt;bt++)ct[bt]=o.COLOR_ATTACHMENT0+bt;ct.length=Ut.length,dt=!0}}else ct[0]!==o.BACK&&(ct[0]=o.BACK,dt=!0);dt&&o.drawBuffers(ct)}function Ct(G){return T!==G?(o.useProgram(G),T=G,!0):!1}const Dt={[Ws]:o.FUNC_ADD,[_T]:o.FUNC_SUBTRACT,[vT]:o.FUNC_REVERSE_SUBTRACT};Dt[yT]=o.MIN,Dt[xT]=o.MAX;const Ce={[ST]:o.ZERO,[MT]:o.ONE,[ET]:o.SRC_COLOR,[yp]:o.SRC_ALPHA,[wT]:o.SRC_ALPHA_SATURATE,[RT]:o.DST_COLOR,[bT]:o.DST_ALPHA,[TT]:o.ONE_MINUS_SRC_COLOR,[xp]:o.ONE_MINUS_SRC_ALPHA,[CT]:o.ONE_MINUS_DST_COLOR,[AT]:o.ONE_MINUS_DST_ALPHA,[DT]:o.CONSTANT_COLOR,[UT]:o.ONE_MINUS_CONSTANT_COLOR,[LT]:o.CONSTANT_ALPHA,[NT]:o.ONE_MINUS_CONSTANT_ALPHA};function Q(G,At,ct,dt,Ut,bt,Jt,we,qe,ue){if(G===ps){R===!0&&(wt(o.BLEND),R=!1);return}if(R===!1&&(ht(o.BLEND),R=!0),G!==gT){if(G!==S||ue!==D){if((y!==Ws||U!==Ws)&&(o.blendEquation(o.FUNC_ADD),y=Ws,U=Ws),ue)switch(G){case uo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case $v:o.blendFunc(o.ONE,o.ONE);break;case ty:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case ey:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case uo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case $v:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case ty:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case ey:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}B=null,P=null,z=null,O=null,L.set(0,0,0),F=0,S=G,D=ue}return}Ut=Ut||At,bt=bt||ct,Jt=Jt||dt,(At!==y||Ut!==U)&&(o.blendEquationSeparate(Dt[At],Dt[Ut]),y=At,U=Ut),(ct!==B||dt!==P||bt!==z||Jt!==O)&&(o.blendFuncSeparate(Ce[ct],Ce[dt],Ce[bt],Ce[Jt]),B=ct,P=dt,z=bt,O=Jt),(we.equals(L)===!1||qe!==F)&&(o.blendColor(we.r,we.g,we.b,qe),L.copy(we),F=qe),S=G,D=!1}function an(G,At){G.side===ba?wt(o.CULL_FACE):ht(o.CULL_FACE);let ct=G.side===Jn;At&&(ct=!ct),oe(ct),G.blending===uo&&G.transparent===!1?Q(ps):Q(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),h.setFunc(G.depthFunc),h.setTest(G.depthTest),h.setMask(G.depthWrite),f.setMask(G.colorWrite);const dt=G.stencilWrite;d.setTest(dt),dt&&(d.setMask(G.stencilWriteMask),d.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),d.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),_e(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ht(o.SAMPLE_ALPHA_TO_COVERAGE):wt(o.SAMPLE_ALPHA_TO_COVERAGE)}function oe(G){A!==G&&(G?o.frontFace(o.CW):o.frontFace(o.CCW),A=G)}function ee(G){G!==dT?(ht(o.CULL_FACE),G!==H&&(G===Jv?o.cullFace(o.BACK):G===pT?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):wt(o.CULL_FACE),H=G}function Nt(G){G!==it&&(k&&o.lineWidth(G),it=G)}function _e(G,At,ct){G?(ht(o.POLYGON_OFFSET_FILL),(X!==At||q!==ct)&&(o.polygonOffset(At,ct),X=At,q=ct)):wt(o.POLYGON_OFFSET_FILL)}function Kt(G){G?ht(o.SCISSOR_TEST):wt(o.SCISSOR_TEST)}function N(G){G===void 0&&(G=o.TEXTURE0+at-1),Mt!==G&&(o.activeTexture(G),Mt=G)}function b(G,At,ct){ct===void 0&&(Mt===null?ct=o.TEXTURE0+at-1:ct=Mt);let dt=Et[ct];dt===void 0&&(dt={type:void 0,texture:void 0},Et[ct]=dt),(dt.type!==G||dt.texture!==At)&&(Mt!==ct&&(o.activeTexture(ct),Mt=ct),o.bindTexture(G,At||vt[G]),dt.type=G,dt.texture=At)}function st(){const G=Et[Mt];G!==void 0&&G.type!==void 0&&(o.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function yt(){try{o.compressedTexImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function St(){try{o.compressedTexImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _t(){try{o.texSubImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Yt(){try{o.texSubImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pt(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function zt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ve(){try{o.texStorage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Tt(){try{o.texStorage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Vt(){try{o.texImage2D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ne(){try{o.texImage3D.apply(o,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pt(G){Se.equals(G)===!1&&(o.scissor(G.x,G.y,G.z,G.w),Se.copy(G))}function xt(G){w.equals(G)===!1&&(o.viewport(G.x,G.y,G.z,G.w),w.copy(G))}function Qt(G,At){let ct=_.get(At);ct===void 0&&(ct=new WeakMap,_.set(At,ct));let dt=ct.get(G);dt===void 0&&(dt=o.getUniformBlockIndex(At,G.name),ct.set(G,dt))}function qt(G,At){const dt=_.get(At).get(G);p.get(At)!==dt&&(o.uniformBlockBinding(At,dt,G.__bindingPointIndex),p.set(At,dt))}function me(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},Mt=null,Et={},m={},x=new WeakMap,M=[],T=null,R=!1,S=null,y=null,B=null,P=null,U=null,z=null,O=null,L=new Me(0,0,0),F=0,D=!1,A=null,H=null,it=null,X=null,q=null,Se.set(0,0,o.canvas.width,o.canvas.height),w.set(0,0,o.canvas.width,o.canvas.height),f.reset(),h.reset(),d.reset()}return{buffers:{color:f,depth:h,stencil:d},enable:ht,disable:wt,bindFramebuffer:Ot,drawBuffers:Ht,useProgram:Ct,setBlending:Q,setMaterial:an,setFlipSided:oe,setCullFace:ee,setLineWidth:Nt,setPolygonOffset:_e,setScissorTest:Kt,activeTexture:N,bindTexture:b,unbindTexture:st,compressedTexImage2D:yt,compressedTexImage3D:St,texImage2D:Vt,texImage3D:ne,updateUBOMapping:Qt,uniformBlockBinding:qt,texStorage2D:ve,texStorage3D:Tt,texSubImage2D:_t,texSubImage3D:Yt,compressedTexSubImage2D:Pt,compressedTexSubImage3D:zt,scissor:pt,viewport:xt,reset:me}}function Zy(o,e,i,s){const l=gw(s);switch(i){case wx:return o*e;case Ux:return o*e;case Lx:return o*e*2;case Nx:return o*e/l.components*l.byteLength;case _m:return o*e/l.components*l.byteLength;case Ox:return o*e*2/l.components*l.byteLength;case vm:return o*e*2/l.components*l.byteLength;case Dx:return o*e*3/l.components*l.byteLength;case Bi:return o*e*4/l.components*l.byteLength;case ym:return o*e*4/l.components*l.byteLength;case Fc:case Hc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Gc:case Vc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Np:case Pp:return Math.max(o,16)*Math.max(e,8)/4;case Lp:case Op:return Math.max(o,8)*Math.max(e,8)/2;case zp:case Ip:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Bp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Fp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Hp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Gp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Vp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Xp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case kp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Yp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case qp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case jp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Wp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Zp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Kp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Qp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Jp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Xc:case $p:case tm:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Px:case em:return Math.ceil(o/4)*Math.ceil(e/4)*8;case nm:case im:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function gw(o){switch(o){case Da:case Ax:return{byteLength:1,components:1};case Ll:case Rx:case Ol:return{byteLength:2,components:1};case mm:case gm:return{byteLength:2,components:4};case Js:case pm:case Aa:return{byteLength:4,components:1};case Cx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}function _w(o,e,i,s,l,f,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),_=new ae,v=new WeakMap;let m;const x=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(N,b){return M?new OffscreenCanvas(N,b):qc("canvas")}function R(N,b,st){let yt=1;const St=Kt(N);if((St.width>st||St.height>st)&&(yt=st/Math.max(St.width,St.height)),yt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const _t=Math.floor(yt*St.width),Yt=Math.floor(yt*St.height);m===void 0&&(m=T(_t,Yt));const Pt=b?T(_t,Yt):m;return Pt.width=_t,Pt.height=Yt,Pt.getContext("2d").drawImage(N,0,0,_t,Yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+_t+"x"+Yt+")."),Pt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),N;return N}function S(N){return N.generateMipmaps}function y(N){o.generateMipmap(N)}function B(N){return N.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?o.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function P(N,b,st,yt,St=!1){if(N!==null){if(o[N]!==void 0)return o[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let _t=b;if(b===o.RED&&(st===o.FLOAT&&(_t=o.R32F),st===o.HALF_FLOAT&&(_t=o.R16F),st===o.UNSIGNED_BYTE&&(_t=o.R8)),b===o.RED_INTEGER&&(st===o.UNSIGNED_BYTE&&(_t=o.R8UI),st===o.UNSIGNED_SHORT&&(_t=o.R16UI),st===o.UNSIGNED_INT&&(_t=o.R32UI),st===o.BYTE&&(_t=o.R8I),st===o.SHORT&&(_t=o.R16I),st===o.INT&&(_t=o.R32I)),b===o.RG&&(st===o.FLOAT&&(_t=o.RG32F),st===o.HALF_FLOAT&&(_t=o.RG16F),st===o.UNSIGNED_BYTE&&(_t=o.RG8)),b===o.RG_INTEGER&&(st===o.UNSIGNED_BYTE&&(_t=o.RG8UI),st===o.UNSIGNED_SHORT&&(_t=o.RG16UI),st===o.UNSIGNED_INT&&(_t=o.RG32UI),st===o.BYTE&&(_t=o.RG8I),st===o.SHORT&&(_t=o.RG16I),st===o.INT&&(_t=o.RG32I)),b===o.RGB_INTEGER&&(st===o.UNSIGNED_BYTE&&(_t=o.RGB8UI),st===o.UNSIGNED_SHORT&&(_t=o.RGB16UI),st===o.UNSIGNED_INT&&(_t=o.RGB32UI),st===o.BYTE&&(_t=o.RGB8I),st===o.SHORT&&(_t=o.RGB16I),st===o.INT&&(_t=o.RGB32I)),b===o.RGBA_INTEGER&&(st===o.UNSIGNED_BYTE&&(_t=o.RGBA8UI),st===o.UNSIGNED_SHORT&&(_t=o.RGBA16UI),st===o.UNSIGNED_INT&&(_t=o.RGBA32UI),st===o.BYTE&&(_t=o.RGBA8I),st===o.SHORT&&(_t=o.RGBA16I),st===o.INT&&(_t=o.RGBA32I)),b===o.RGB&&st===o.UNSIGNED_INT_5_9_9_9_REV&&(_t=o.RGB9_E5),b===o.RGBA){const Yt=St?Jc:Ne.getTransfer(yt);st===o.FLOAT&&(_t=o.RGBA32F),st===o.HALF_FLOAT&&(_t=o.RGBA16F),st===o.UNSIGNED_BYTE&&(_t=Yt===ke?o.SRGB8_ALPHA8:o.RGBA8),st===o.UNSIGNED_SHORT_4_4_4_4&&(_t=o.RGBA4),st===o.UNSIGNED_SHORT_5_5_5_1&&(_t=o.RGB5_A1)}return(_t===o.R16F||_t===o.R32F||_t===o.RG16F||_t===o.RG32F||_t===o.RGBA16F||_t===o.RGBA32F)&&e.get("EXT_color_buffer_float"),_t}function U(N,b){let st;return N?b===null||b===Js||b===vo?st=o.DEPTH24_STENCIL8:b===Aa?st=o.DEPTH32F_STENCIL8:b===Ll&&(st=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Js||b===vo?st=o.DEPTH_COMPONENT24:b===Aa?st=o.DEPTH_COMPONENT32F:b===Ll&&(st=o.DEPTH_COMPONENT16),st}function z(N,b){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==Fi&&N.minFilter!==ta?Math.log2(Math.max(b.width,b.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?b.mipmaps.length:1}function O(N){const b=N.target;b.removeEventListener("dispose",O),F(b),b.isVideoTexture&&v.delete(b)}function L(N){const b=N.target;b.removeEventListener("dispose",L),A(b)}function F(N){const b=s.get(N);if(b.__webglInit===void 0)return;const st=N.source,yt=x.get(st);if(yt){const St=yt[b.__cacheKey];St.usedTimes--,St.usedTimes===0&&D(N),Object.keys(yt).length===0&&x.delete(st)}s.remove(N)}function D(N){const b=s.get(N);o.deleteTexture(b.__webglTexture);const st=N.source,yt=x.get(st);delete yt[b.__cacheKey],h.memory.textures--}function A(N){const b=s.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),s.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let yt=0;yt<6;yt++){if(Array.isArray(b.__webglFramebuffer[yt]))for(let St=0;St<b.__webglFramebuffer[yt].length;St++)o.deleteFramebuffer(b.__webglFramebuffer[yt][St]);else o.deleteFramebuffer(b.__webglFramebuffer[yt]);b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer[yt])}else{if(Array.isArray(b.__webglFramebuffer))for(let yt=0;yt<b.__webglFramebuffer.length;yt++)o.deleteFramebuffer(b.__webglFramebuffer[yt]);else o.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&o.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&o.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let yt=0;yt<b.__webglColorRenderbuffer.length;yt++)b.__webglColorRenderbuffer[yt]&&o.deleteRenderbuffer(b.__webglColorRenderbuffer[yt]);b.__webglDepthRenderbuffer&&o.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const st=N.textures;for(let yt=0,St=st.length;yt<St;yt++){const _t=s.get(st[yt]);_t.__webglTexture&&(o.deleteTexture(_t.__webglTexture),h.memory.textures--),s.remove(st[yt])}s.remove(N)}let H=0;function it(){H=0}function X(){const N=H;return N>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+l.maxTextures),H+=1,N}function q(N){const b=[];return b.push(N.wrapS),b.push(N.wrapT),b.push(N.wrapR||0),b.push(N.magFilter),b.push(N.minFilter),b.push(N.anisotropy),b.push(N.internalFormat),b.push(N.format),b.push(N.type),b.push(N.generateMipmaps),b.push(N.premultiplyAlpha),b.push(N.flipY),b.push(N.unpackAlignment),b.push(N.colorSpace),b.join()}function at(N,b){const st=s.get(N);if(N.isVideoTexture&&Nt(N),N.isRenderTargetTexture===!1&&N.version>0&&st.__version!==N.version){const yt=N.image;if(yt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{w(st,N,b);return}}i.bindTexture(o.TEXTURE_2D,st.__webglTexture,o.TEXTURE0+b)}function k(N,b){const st=s.get(N);if(N.version>0&&st.__version!==N.version){w(st,N,b);return}i.bindTexture(o.TEXTURE_2D_ARRAY,st.__webglTexture,o.TEXTURE0+b)}function ot(N,b){const st=s.get(N);if(N.version>0&&st.__version!==N.version){w(st,N,b);return}i.bindTexture(o.TEXTURE_3D,st.__webglTexture,o.TEXTURE0+b)}function tt(N,b){const st=s.get(N);if(N.version>0&&st.__version!==N.version){W(st,N,b);return}i.bindTexture(o.TEXTURE_CUBE_MAP,st.__webglTexture,o.TEXTURE0+b)}const Mt={[Dp]:o.REPEAT,[Ks]:o.CLAMP_TO_EDGE,[Up]:o.MIRRORED_REPEAT},Et={[Fi]:o.NEAREST,[XT]:o.NEAREST_MIPMAP_NEAREST,[sc]:o.NEAREST_MIPMAP_LINEAR,[ta]:o.LINEAR,[Bd]:o.LINEAR_MIPMAP_NEAREST,[Qs]:o.LINEAR_MIPMAP_LINEAR},Gt={[jT]:o.NEVER,[$T]:o.ALWAYS,[WT]:o.LESS,[Ix]:o.LEQUAL,[ZT]:o.EQUAL,[JT]:o.GEQUAL,[KT]:o.GREATER,[QT]:o.NOTEQUAL};function se(N,b){if(b.type===Aa&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===ta||b.magFilter===Bd||b.magFilter===sc||b.magFilter===Qs||b.minFilter===ta||b.minFilter===Bd||b.minFilter===sc||b.minFilter===Qs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(N,o.TEXTURE_WRAP_S,Mt[b.wrapS]),o.texParameteri(N,o.TEXTURE_WRAP_T,Mt[b.wrapT]),(N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY)&&o.texParameteri(N,o.TEXTURE_WRAP_R,Mt[b.wrapR]),o.texParameteri(N,o.TEXTURE_MAG_FILTER,Et[b.magFilter]),o.texParameteri(N,o.TEXTURE_MIN_FILTER,Et[b.minFilter]),b.compareFunction&&(o.texParameteri(N,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(N,o.TEXTURE_COMPARE_FUNC,Gt[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Fi||b.minFilter!==sc&&b.minFilter!==Qs||b.type===Aa&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||s.get(b).__currentAnisotropy){const st=e.get("EXT_texture_filter_anisotropic");o.texParameterf(N,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,l.getMaxAnisotropy())),s.get(b).__currentAnisotropy=b.anisotropy}}}function Se(N,b){let st=!1;N.__webglInit===void 0&&(N.__webglInit=!0,b.addEventListener("dispose",O));const yt=b.source;let St=x.get(yt);St===void 0&&(St={},x.set(yt,St));const _t=q(b);if(_t!==N.__cacheKey){St[_t]===void 0&&(St[_t]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,st=!0),St[_t].usedTimes++;const Yt=St[N.__cacheKey];Yt!==void 0&&(St[N.__cacheKey].usedTimes--,Yt.usedTimes===0&&D(b)),N.__cacheKey=_t,N.__webglTexture=St[_t].texture}return st}function w(N,b,st){let yt=o.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(yt=o.TEXTURE_2D_ARRAY),b.isData3DTexture&&(yt=o.TEXTURE_3D);const St=Se(N,b),_t=b.source;i.bindTexture(yt,N.__webglTexture,o.TEXTURE0+st);const Yt=s.get(_t);if(_t.version!==Yt.__version||St===!0){i.activeTexture(o.TEXTURE0+st);const Pt=Ne.getPrimaries(Ne.workingColorSpace),zt=b.colorSpace===ds?null:Ne.getPrimaries(b.colorSpace),ve=b.colorSpace===ds||Pt===zt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let Tt=R(b.image,!1,l.maxTextureSize);Tt=_e(b,Tt);const Vt=f.convert(b.format,b.colorSpace),ne=f.convert(b.type);let pt=P(b.internalFormat,Vt,ne,b.colorSpace,b.isVideoTexture);se(yt,b);let xt;const Qt=b.mipmaps,qt=b.isVideoTexture!==!0,me=Yt.__version===void 0||St===!0,G=_t.dataReady,At=z(b,Tt);if(b.isDepthTexture)pt=U(b.format===yo,b.type),me&&(qt?i.texStorage2D(o.TEXTURE_2D,1,pt,Tt.width,Tt.height):i.texImage2D(o.TEXTURE_2D,0,pt,Tt.width,Tt.height,0,Vt,ne,null));else if(b.isDataTexture)if(Qt.length>0){qt&&me&&i.texStorage2D(o.TEXTURE_2D,At,pt,Qt[0].width,Qt[0].height);for(let ct=0,dt=Qt.length;ct<dt;ct++)xt=Qt[ct],qt?G&&i.texSubImage2D(o.TEXTURE_2D,ct,0,0,xt.width,xt.height,Vt,ne,xt.data):i.texImage2D(o.TEXTURE_2D,ct,pt,xt.width,xt.height,0,Vt,ne,xt.data);b.generateMipmaps=!1}else qt?(me&&i.texStorage2D(o.TEXTURE_2D,At,pt,Tt.width,Tt.height),G&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Tt.width,Tt.height,Vt,ne,Tt.data)):i.texImage2D(o.TEXTURE_2D,0,pt,Tt.width,Tt.height,0,Vt,ne,Tt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){qt&&me&&i.texStorage3D(o.TEXTURE_2D_ARRAY,At,pt,Qt[0].width,Qt[0].height,Tt.depth);for(let ct=0,dt=Qt.length;ct<dt;ct++)if(xt=Qt[ct],b.format!==Bi)if(Vt!==null)if(qt){if(G)if(b.layerUpdates.size>0){const Ut=Zy(xt.width,xt.height,b.format,b.type);for(const bt of b.layerUpdates){const Jt=xt.data.subarray(bt*Ut/xt.data.BYTES_PER_ELEMENT,(bt+1)*Ut/xt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,bt,xt.width,xt.height,1,Vt,Jt)}b.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,0,xt.width,xt.height,Tt.depth,Vt,xt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ct,pt,xt.width,xt.height,Tt.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?G&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ct,0,0,0,xt.width,xt.height,Tt.depth,Vt,ne,xt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ct,pt,xt.width,xt.height,Tt.depth,0,Vt,ne,xt.data)}else{qt&&me&&i.texStorage2D(o.TEXTURE_2D,At,pt,Qt[0].width,Qt[0].height);for(let ct=0,dt=Qt.length;ct<dt;ct++)xt=Qt[ct],b.format!==Bi?Vt!==null?qt?G&&i.compressedTexSubImage2D(o.TEXTURE_2D,ct,0,0,xt.width,xt.height,Vt,xt.data):i.compressedTexImage2D(o.TEXTURE_2D,ct,pt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?G&&i.texSubImage2D(o.TEXTURE_2D,ct,0,0,xt.width,xt.height,Vt,ne,xt.data):i.texImage2D(o.TEXTURE_2D,ct,pt,xt.width,xt.height,0,Vt,ne,xt.data)}else if(b.isDataArrayTexture)if(qt){if(me&&i.texStorage3D(o.TEXTURE_2D_ARRAY,At,pt,Tt.width,Tt.height,Tt.depth),G)if(b.layerUpdates.size>0){const ct=Zy(Tt.width,Tt.height,b.format,b.type);for(const dt of b.layerUpdates){const Ut=Tt.data.subarray(dt*ct/Tt.data.BYTES_PER_ELEMENT,(dt+1)*ct/Tt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,dt,Tt.width,Tt.height,1,Vt,ne,Ut)}b.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,Vt,ne,Tt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,pt,Tt.width,Tt.height,Tt.depth,0,Vt,ne,Tt.data);else if(b.isData3DTexture)qt?(me&&i.texStorage3D(o.TEXTURE_3D,At,pt,Tt.width,Tt.height,Tt.depth),G&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,Vt,ne,Tt.data)):i.texImage3D(o.TEXTURE_3D,0,pt,Tt.width,Tt.height,Tt.depth,0,Vt,ne,Tt.data);else if(b.isFramebufferTexture){if(me)if(qt)i.texStorage2D(o.TEXTURE_2D,At,pt,Tt.width,Tt.height);else{let ct=Tt.width,dt=Tt.height;for(let Ut=0;Ut<At;Ut++)i.texImage2D(o.TEXTURE_2D,Ut,pt,ct,dt,0,Vt,ne,null),ct>>=1,dt>>=1}}else if(Qt.length>0){if(qt&&me){const ct=Kt(Qt[0]);i.texStorage2D(o.TEXTURE_2D,At,pt,ct.width,ct.height)}for(let ct=0,dt=Qt.length;ct<dt;ct++)xt=Qt[ct],qt?G&&i.texSubImage2D(o.TEXTURE_2D,ct,0,0,Vt,ne,xt):i.texImage2D(o.TEXTURE_2D,ct,pt,Vt,ne,xt);b.generateMipmaps=!1}else if(qt){if(me){const ct=Kt(Tt);i.texStorage2D(o.TEXTURE_2D,At,pt,ct.width,ct.height)}G&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Vt,ne,Tt)}else i.texImage2D(o.TEXTURE_2D,0,pt,Vt,ne,Tt);S(b)&&y(yt),Yt.__version=_t.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function W(N,b,st){if(b.image.length!==6)return;const yt=Se(N,b),St=b.source;i.bindTexture(o.TEXTURE_CUBE_MAP,N.__webglTexture,o.TEXTURE0+st);const _t=s.get(St);if(St.version!==_t.__version||yt===!0){i.activeTexture(o.TEXTURE0+st);const Yt=Ne.getPrimaries(Ne.workingColorSpace),Pt=b.colorSpace===ds?null:Ne.getPrimaries(b.colorSpace),zt=b.colorSpace===ds||Yt===Pt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,b.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,b.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);const ve=b.isCompressedTexture||b.image[0].isCompressedTexture,Tt=b.image[0]&&b.image[0].isDataTexture,Vt=[];for(let dt=0;dt<6;dt++)!ve&&!Tt?Vt[dt]=R(b.image[dt],!0,l.maxCubemapSize):Vt[dt]=Tt?b.image[dt].image:b.image[dt],Vt[dt]=_e(b,Vt[dt]);const ne=Vt[0],pt=f.convert(b.format,b.colorSpace),xt=f.convert(b.type),Qt=P(b.internalFormat,pt,xt,b.colorSpace),qt=b.isVideoTexture!==!0,me=_t.__version===void 0||yt===!0,G=St.dataReady;let At=z(b,ne);se(o.TEXTURE_CUBE_MAP,b);let ct;if(ve){qt&&me&&i.texStorage2D(o.TEXTURE_CUBE_MAP,At,Qt,ne.width,ne.height);for(let dt=0;dt<6;dt++){ct=Vt[dt].mipmaps;for(let Ut=0;Ut<ct.length;Ut++){const bt=ct[Ut];b.format!==Bi?pt!==null?qt?G&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ut,0,0,bt.width,bt.height,pt,bt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ut,Qt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?G&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ut,0,0,bt.width,bt.height,pt,xt,bt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ut,Qt,bt.width,bt.height,0,pt,xt,bt.data)}}}else{if(ct=b.mipmaps,qt&&me){ct.length>0&&At++;const dt=Kt(Vt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,At,Qt,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(Tt){qt?G&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Vt[dt].width,Vt[dt].height,pt,xt,Vt[dt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Qt,Vt[dt].width,Vt[dt].height,0,pt,xt,Vt[dt].data);for(let Ut=0;Ut<ct.length;Ut++){const Jt=ct[Ut].image[dt].image;qt?G&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ut+1,0,0,Jt.width,Jt.height,pt,xt,Jt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ut+1,Qt,Jt.width,Jt.height,0,pt,xt,Jt.data)}}else{qt?G&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,pt,xt,Vt[dt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,Qt,pt,xt,Vt[dt]);for(let Ut=0;Ut<ct.length;Ut++){const bt=ct[Ut];qt?G&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ut+1,0,0,pt,xt,bt.image[dt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ut+1,Qt,pt,xt,bt.image[dt])}}}S(b)&&y(o.TEXTURE_CUBE_MAP),_t.__version=St.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function vt(N,b,st,yt,St,_t){const Yt=f.convert(st.format,st.colorSpace),Pt=f.convert(st.type),zt=P(st.internalFormat,Yt,Pt,st.colorSpace),ve=s.get(b),Tt=s.get(st);if(Tt.__renderTarget=b,!ve.__hasExternalTextures){const Vt=Math.max(1,b.width>>_t),ne=Math.max(1,b.height>>_t);St===o.TEXTURE_3D||St===o.TEXTURE_2D_ARRAY?i.texImage3D(St,_t,zt,Vt,ne,b.depth,0,Yt,Pt,null):i.texImage2D(St,_t,zt,Vt,ne,0,Yt,Pt,null)}i.bindFramebuffer(o.FRAMEBUFFER,N),ee(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,yt,St,Tt.__webglTexture,0,oe(b)):(St===o.TEXTURE_2D||St>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,yt,St,Tt.__webglTexture,_t),i.bindFramebuffer(o.FRAMEBUFFER,null)}function ht(N,b,st){if(o.bindRenderbuffer(o.RENDERBUFFER,N),b.depthBuffer){const yt=b.depthTexture,St=yt&&yt.isDepthTexture?yt.type:null,_t=U(b.stencilBuffer,St),Yt=b.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Pt=oe(b);ee(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Pt,_t,b.width,b.height):st?o.renderbufferStorageMultisample(o.RENDERBUFFER,Pt,_t,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,_t,b.width,b.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Yt,o.RENDERBUFFER,N)}else{const yt=b.textures;for(let St=0;St<yt.length;St++){const _t=yt[St],Yt=f.convert(_t.format,_t.colorSpace),Pt=f.convert(_t.type),zt=P(_t.internalFormat,Yt,Pt,_t.colorSpace),ve=oe(b);st&&ee(b)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ve,zt,b.width,b.height):ee(b)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ve,zt,b.width,b.height):o.renderbufferStorage(o.RENDERBUFFER,zt,b.width,b.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function wt(N,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,N),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const yt=s.get(b.depthTexture);yt.__renderTarget=b,(!yt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),at(b.depthTexture,0);const St=yt.__webglTexture,_t=oe(b);if(b.depthTexture.format===co)ee(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0,_t):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0);else if(b.depthTexture.format===yo)ee(b)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0,_t):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function Ot(N){const b=s.get(N),st=N.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==N.depthTexture){const yt=N.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),yt){const St=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,yt.removeEventListener("dispose",St)};yt.addEventListener("dispose",St),b.__depthDisposeCallback=St}b.__boundDepthTexture=yt}if(N.depthTexture&&!b.__autoAllocateDepthBuffer){if(st)throw new Error("target.depthTexture not supported in Cube render targets");wt(b.__webglFramebuffer,N)}else if(st){b.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer[yt]),b.__webglDepthbuffer[yt]===void 0)b.__webglDepthbuffer[yt]=o.createRenderbuffer(),ht(b.__webglDepthbuffer[yt],N,!1);else{const St=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,_t=b.__webglDepthbuffer[yt];o.bindRenderbuffer(o.RENDERBUFFER,_t),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,_t)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=o.createRenderbuffer(),ht(b.__webglDepthbuffer,N,!1);else{const yt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,St=b.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,St),o.framebufferRenderbuffer(o.FRAMEBUFFER,yt,o.RENDERBUFFER,St)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Ht(N,b,st){const yt=s.get(N);b!==void 0&&vt(yt.__webglFramebuffer,N,N.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),st!==void 0&&Ot(N)}function Ct(N){const b=N.texture,st=s.get(N),yt=s.get(b);N.addEventListener("dispose",L);const St=N.textures,_t=N.isWebGLCubeRenderTarget===!0,Yt=St.length>1;if(Yt||(yt.__webglTexture===void 0&&(yt.__webglTexture=o.createTexture()),yt.__version=b.version,h.memory.textures++),_t){st.__webglFramebuffer=[];for(let Pt=0;Pt<6;Pt++)if(b.mipmaps&&b.mipmaps.length>0){st.__webglFramebuffer[Pt]=[];for(let zt=0;zt<b.mipmaps.length;zt++)st.__webglFramebuffer[Pt][zt]=o.createFramebuffer()}else st.__webglFramebuffer[Pt]=o.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){st.__webglFramebuffer=[];for(let Pt=0;Pt<b.mipmaps.length;Pt++)st.__webglFramebuffer[Pt]=o.createFramebuffer()}else st.__webglFramebuffer=o.createFramebuffer();if(Yt)for(let Pt=0,zt=St.length;Pt<zt;Pt++){const ve=s.get(St[Pt]);ve.__webglTexture===void 0&&(ve.__webglTexture=o.createTexture(),h.memory.textures++)}if(N.samples>0&&ee(N)===!1){st.__webglMultisampledFramebuffer=o.createFramebuffer(),st.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let Pt=0;Pt<St.length;Pt++){const zt=St[Pt];st.__webglColorRenderbuffer[Pt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,st.__webglColorRenderbuffer[Pt]);const ve=f.convert(zt.format,zt.colorSpace),Tt=f.convert(zt.type),Vt=P(zt.internalFormat,ve,Tt,zt.colorSpace,N.isXRRenderTarget===!0),ne=oe(N);o.renderbufferStorageMultisample(o.RENDERBUFFER,ne,Vt,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,st.__webglColorRenderbuffer[Pt])}o.bindRenderbuffer(o.RENDERBUFFER,null),N.depthBuffer&&(st.__webglDepthRenderbuffer=o.createRenderbuffer(),ht(st.__webglDepthRenderbuffer,N,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(_t){i.bindTexture(o.TEXTURE_CUBE_MAP,yt.__webglTexture),se(o.TEXTURE_CUBE_MAP,b);for(let Pt=0;Pt<6;Pt++)if(b.mipmaps&&b.mipmaps.length>0)for(let zt=0;zt<b.mipmaps.length;zt++)vt(st.__webglFramebuffer[Pt][zt],N,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,zt);else vt(st.__webglFramebuffer[Pt],N,b,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0);S(b)&&y(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Yt){for(let Pt=0,zt=St.length;Pt<zt;Pt++){const ve=St[Pt],Tt=s.get(ve);i.bindTexture(o.TEXTURE_2D,Tt.__webglTexture),se(o.TEXTURE_2D,ve),vt(st.__webglFramebuffer,N,ve,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,0),S(ve)&&y(o.TEXTURE_2D)}i.unbindTexture()}else{let Pt=o.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Pt=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Pt,yt.__webglTexture),se(Pt,b),b.mipmaps&&b.mipmaps.length>0)for(let zt=0;zt<b.mipmaps.length;zt++)vt(st.__webglFramebuffer[zt],N,b,o.COLOR_ATTACHMENT0,Pt,zt);else vt(st.__webglFramebuffer,N,b,o.COLOR_ATTACHMENT0,Pt,0);S(b)&&y(Pt),i.unbindTexture()}N.depthBuffer&&Ot(N)}function Dt(N){const b=N.textures;for(let st=0,yt=b.length;st<yt;st++){const St=b[st];if(S(St)){const _t=B(N),Yt=s.get(St).__webglTexture;i.bindTexture(_t,Yt),y(_t),i.unbindTexture()}}}const Ce=[],Q=[];function an(N){if(N.samples>0){if(ee(N)===!1){const b=N.textures,st=N.width,yt=N.height;let St=o.COLOR_BUFFER_BIT;const _t=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Yt=s.get(N),Pt=b.length>1;if(Pt)for(let zt=0;zt<b.length;zt++)i.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let zt=0;zt<b.length;zt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(St|=o.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(St|=o.STENCIL_BUFFER_BIT)),Pt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Yt.__webglColorRenderbuffer[zt]);const ve=s.get(b[zt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,ve,0)}o.blitFramebuffer(0,0,st,yt,0,0,st,yt,St,o.NEAREST),p===!0&&(Ce.length=0,Q.length=0,Ce.push(o.COLOR_ATTACHMENT0+zt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Ce.push(_t),Q.push(_t),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Q)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Ce))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Pt)for(let zt=0;zt<b.length;zt++){i.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,Yt.__webglColorRenderbuffer[zt]);const ve=s.get(b[zt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,ve,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&p){const b=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[b])}}}function oe(N){return Math.min(l.maxSamples,N.samples)}function ee(N){const b=s.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Nt(N){const b=h.render.frame;v.get(N)!==b&&(v.set(N,b),N.update())}function _e(N,b){const st=N.colorSpace,yt=N.format,St=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||st!==So&&st!==ds&&(Ne.getTransfer(st)===ke?(yt!==Bi||St!==Da)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",st)),b}function Kt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(_.width=N.naturalWidth||N.width,_.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(_.width=N.displayWidth,_.height=N.displayHeight):(_.width=N.width,_.height=N.height),_}this.allocateTextureUnit=X,this.resetTextureUnits=it,this.setTexture2D=at,this.setTexture2DArray=k,this.setTexture3D=ot,this.setTextureCube=tt,this.rebindTextures=Ht,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=Dt,this.updateMultisampleRenderTarget=an,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=ee}function vw(o,e){function i(s,l=ds){let f;const h=Ne.getTransfer(l);if(s===Da)return o.UNSIGNED_BYTE;if(s===mm)return o.UNSIGNED_SHORT_4_4_4_4;if(s===gm)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Cx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===Ax)return o.BYTE;if(s===Rx)return o.SHORT;if(s===Ll)return o.UNSIGNED_SHORT;if(s===pm)return o.INT;if(s===Js)return o.UNSIGNED_INT;if(s===Aa)return o.FLOAT;if(s===Ol)return o.HALF_FLOAT;if(s===wx)return o.ALPHA;if(s===Dx)return o.RGB;if(s===Bi)return o.RGBA;if(s===Ux)return o.LUMINANCE;if(s===Lx)return o.LUMINANCE_ALPHA;if(s===co)return o.DEPTH_COMPONENT;if(s===yo)return o.DEPTH_STENCIL;if(s===Nx)return o.RED;if(s===_m)return o.RED_INTEGER;if(s===Ox)return o.RG;if(s===vm)return o.RG_INTEGER;if(s===ym)return o.RGBA_INTEGER;if(s===Fc||s===Hc||s===Gc||s===Vc)if(h===ke)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===Fc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Hc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Gc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Vc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===Fc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Hc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Gc)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Vc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Lp||s===Np||s===Op||s===Pp)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===Lp)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Np)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Op)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Pp)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===zp||s===Ip||s===Bp)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===zp||s===Ip)return h===ke?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===Bp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Fp||s===Hp||s===Gp||s===Vp||s===Xp||s===kp||s===Yp||s===qp||s===jp||s===Wp||s===Zp||s===Kp||s===Qp||s===Jp)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===Fp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Hp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Gp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Vp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Xp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===kp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Yp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===qp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===jp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Wp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Zp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Kp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Qp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Jp)return h===ke?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Xc||s===$p||s===tm)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===Xc)return h===ke?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===$p)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===tm)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Px||s===em||s===nm||s===im)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===Xc)return f.COMPRESSED_RED_RGTC1_EXT;if(s===em)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===nm)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===im)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===vo?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}class yw extends di{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Cl extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xw={type:"move"};class fp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,f=null,h=null;const d=this._targetRay,p=this._grip,_=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(_&&e.hand){h=!0;for(const R of e.hand.values()){const S=i.getJointPose(R,s),y=this._getHandJoint(_,R);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const v=_.joints["index-finger-tip"],m=_.joints["thumb-tip"],x=v.position.distanceTo(m.position),M=.02,T=.005;_.inputState.pinching&&x>M+T?(_.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!_.inputState.pinching&&x<=M-T&&(_.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,s),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&f!==null&&(l=f),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(xw)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=f!==null),_!==null&&(_.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new Cl;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const Sw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mw=`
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

}`;class Ew{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const l=new Xn,f=e.properties.get(l);f.__webglTexture=i.texture,(i.depthNear!=s.depthNear||i.depthFar!=s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new _s({vertexShader:Sw,fragmentShader:Mw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new mi(new zl(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Tw extends er{constructor(e,i){super();const s=this;let l=null,f=1,h=null,d="local-floor",p=1,_=null,v=null,m=null,x=null,M=null,T=null;const R=new Ew,S=i.getContextAttributes();let y=null,B=null;const P=[],U=[],z=new ae;let O=null;const L=new di;L.viewport=new nn;const F=new di;F.viewport=new nn;const D=[L,F],A=new yw;let H=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let W=P[w];return W===void 0&&(W=new fp,P[w]=W),W.getTargetRaySpace()},this.getControllerGrip=function(w){let W=P[w];return W===void 0&&(W=new fp,P[w]=W),W.getGripSpace()},this.getHand=function(w){let W=P[w];return W===void 0&&(W=new fp,P[w]=W),W.getHandSpace()};function X(w){const W=U.indexOf(w.inputSource);if(W===-1)return;const vt=P[W];vt!==void 0&&(vt.update(w.inputSource,w.frame,_||h),vt.dispatchEvent({type:w.type,data:w.inputSource}))}function q(){l.removeEventListener("select",X),l.removeEventListener("selectstart",X),l.removeEventListener("selectend",X),l.removeEventListener("squeeze",X),l.removeEventListener("squeezestart",X),l.removeEventListener("squeezeend",X),l.removeEventListener("end",q),l.removeEventListener("inputsourceschange",at);for(let w=0;w<P.length;w++){const W=U[w];W!==null&&(U[w]=null,P[w].disconnect(W))}H=null,it=null,R.reset(),e.setRenderTarget(y),M=null,x=null,m=null,l=null,B=null,Se.stop(),s.isPresenting=!1,e.setPixelRatio(O),e.setSize(z.width,z.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){f=w,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){d=w,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return _||h},this.setReferenceSpace=function(w){_=w},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return m},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(w){if(l=w,l!==null){if(y=e.getRenderTarget(),l.addEventListener("select",X),l.addEventListener("selectstart",X),l.addEventListener("selectend",X),l.addEventListener("squeeze",X),l.addEventListener("squeezestart",X),l.addEventListener("squeezeend",X),l.addEventListener("end",q),l.addEventListener("inputsourceschange",at),S.xrCompatible!==!0&&await i.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(z),l.renderState.layers===void 0){const W={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(l,i,W),l.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),B=new $s(M.framebufferWidth,M.framebufferHeight,{format:Bi,type:Da,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let W=null,vt=null,ht=null;S.depth&&(ht=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,W=S.stencil?yo:co,vt=S.stencil?vo:Js);const wt={colorFormat:i.RGBA8,depthFormat:ht,scaleFactor:f};m=new XRWebGLBinding(l,i),x=m.createProjectionLayer(wt),l.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),B=new $s(x.textureWidth,x.textureHeight,{format:Bi,type:Da,depthTexture:new Wx(x.textureWidth,x.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}B.isXRRenderTarget=!0,this.setFoveation(p),_=null,h=await l.requestReferenceSpace(d),Se.setContext(l),Se.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function at(w){for(let W=0;W<w.removed.length;W++){const vt=w.removed[W],ht=U.indexOf(vt);ht>=0&&(U[ht]=null,P[ht].disconnect(vt))}for(let W=0;W<w.added.length;W++){const vt=w.added[W];let ht=U.indexOf(vt);if(ht===-1){for(let Ot=0;Ot<P.length;Ot++)if(Ot>=U.length){U.push(vt),ht=Ot;break}else if(U[Ot]===null){U[Ot]=vt,ht=Ot;break}if(ht===-1)break}const wt=P[ht];wt&&wt.connect(vt)}}const k=new Y,ot=new Y;function tt(w,W,vt){k.setFromMatrixPosition(W.matrixWorld),ot.setFromMatrixPosition(vt.matrixWorld);const ht=k.distanceTo(ot),wt=W.projectionMatrix.elements,Ot=vt.projectionMatrix.elements,Ht=wt[14]/(wt[10]-1),Ct=wt[14]/(wt[10]+1),Dt=(wt[9]+1)/wt[5],Ce=(wt[9]-1)/wt[5],Q=(wt[8]-1)/wt[0],an=(Ot[8]+1)/Ot[0],oe=Ht*Q,ee=Ht*an,Nt=ht/(-Q+an),_e=Nt*-Q;if(W.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(_e),w.translateZ(Nt),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),wt[10]===-1)w.projectionMatrix.copy(W.projectionMatrix),w.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const Kt=Ht+Nt,N=Ct+Nt,b=oe-_e,st=ee+(ht-_e),yt=Dt*Ct/N*Kt,St=Ce*Ct/N*Kt;w.projectionMatrix.makePerspective(b,st,yt,St,Kt,N),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}}function Mt(w,W){W===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices(W.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(l===null)return;let W=w.near,vt=w.far;R.texture!==null&&(R.depthNear>0&&(W=R.depthNear),R.depthFar>0&&(vt=R.depthFar)),A.near=F.near=L.near=W,A.far=F.far=L.far=vt,(H!==A.near||it!==A.far)&&(l.updateRenderState({depthNear:A.near,depthFar:A.far}),H=A.near,it=A.far),L.layers.mask=w.layers.mask|2,F.layers.mask=w.layers.mask|4,A.layers.mask=L.layers.mask|F.layers.mask;const ht=w.parent,wt=A.cameras;Mt(A,ht);for(let Ot=0;Ot<wt.length;Ot++)Mt(wt[Ot],ht);wt.length===2?tt(A,L,F):A.projectionMatrix.copy(L.projectionMatrix),Et(w,A,ht)};function Et(w,W,vt){vt===null?w.matrix.copy(W.matrixWorld):(w.matrix.copy(vt.matrixWorld),w.matrix.invert(),w.matrix.multiply(W.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(W.projectionMatrix),w.projectionMatrixInverse.copy(W.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=Nl*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(x===null&&M===null))return p},this.setFoveation=function(w){p=w,x!==null&&(x.fixedFoveation=w),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=w)},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(A)};let Gt=null;function se(w,W){if(v=W.getViewerPose(_||h),T=W,v!==null){const vt=v.views;M!==null&&(e.setRenderTargetFramebuffer(B,M.framebuffer),e.setRenderTarget(B));let ht=!1;vt.length!==A.cameras.length&&(A.cameras.length=0,ht=!0);for(let Ot=0;Ot<vt.length;Ot++){const Ht=vt[Ot];let Ct=null;if(M!==null)Ct=M.getViewport(Ht);else{const Ce=m.getViewSubImage(x,Ht);Ct=Ce.viewport,Ot===0&&(e.setRenderTargetTextures(B,Ce.colorTexture,x.ignoreDepthValues?void 0:Ce.depthStencilTexture),e.setRenderTarget(B))}let Dt=D[Ot];Dt===void 0&&(Dt=new di,Dt.layers.enable(Ot),Dt.viewport=new nn,D[Ot]=Dt),Dt.matrix.fromArray(Ht.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(Ht.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),Ot===0&&(A.matrix.copy(Dt.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),ht===!0&&A.cameras.push(Dt)}const wt=l.enabledFeatures;if(wt&&wt.includes("depth-sensing")){const Ot=m.getDepthInformation(vt[0]);Ot&&Ot.isValid&&Ot.texture&&R.init(e,Ot,l.renderState)}}for(let vt=0;vt<P.length;vt++){const ht=U[vt],wt=P[vt];ht!==null&&wt!==void 0&&wt.update(ht,W,_||h)}Gt&&Gt(w,W),W.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:W}),T=null}const Se=new jx;Se.setAnimationLoop(se),this.setAnimationLoop=function(w){Gt=w},this.dispose=function(){}}}const qs=new ea,bw=new Qe;function Aw(o,e){function i(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function s(S,y){y.color.getRGB(S.fogColor.value,kx(o)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function l(S,y,B,P,U){y.isMeshBasicMaterial||y.isMeshLambertMaterial?f(S,y):y.isMeshToonMaterial?(f(S,y),m(S,y)):y.isMeshPhongMaterial?(f(S,y),v(S,y)):y.isMeshStandardMaterial?(f(S,y),x(S,y),y.isMeshPhysicalMaterial&&M(S,y,U)):y.isMeshMatcapMaterial?(f(S,y),T(S,y)):y.isMeshDepthMaterial?f(S,y):y.isMeshDistanceMaterial?(f(S,y),R(S,y)):y.isMeshNormalMaterial?f(S,y):y.isLineBasicMaterial?(h(S,y),y.isLineDashedMaterial&&d(S,y)):y.isPointsMaterial?p(S,y,B,P):y.isSpriteMaterial?_(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function f(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,i(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,i(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===Jn&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,i(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===Jn&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,i(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,i(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const B=e.get(y),P=B.envMap,U=B.envMapRotation;P&&(S.envMap.value=P,qs.copy(U),qs.x*=-1,qs.y*=-1,qs.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),S.envMapRotation.value.setFromMatrix4(bw.makeRotationFromEuler(qs)),S.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,S.aoMapTransform))}function h(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,i(y.map,S.mapTransform))}function d(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function p(S,y,B,P){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*B,S.scale.value=P*.5,y.map&&(S.map.value=y.map,i(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function _(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,i(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function v(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function m(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function x(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function M(S,y,B){S.ior.value=y.ior,y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Jn&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=B.texture,S.transmissionSamplerSize.value.set(B.width,B.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,S.specularIntensityMapTransform))}function T(S,y){y.matcap&&(S.matcap.value=y.matcap)}function R(S,y){const B=e.get(y).light;S.referencePosition.value.setFromMatrixPosition(B.matrixWorld),S.nearDistance.value=B.shadow.camera.near,S.farDistance.value=B.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function Rw(o,e,i,s){let l={},f={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(B,P){const U=P.program;s.uniformBlockBinding(B,U)}function _(B,P){let U=l[B.id];U===void 0&&(T(B),U=v(B),l[B.id]=U,B.addEventListener("dispose",S));const z=P.program;s.updateUBOMapping(B,z);const O=e.render.frame;f[B.id]!==O&&(x(B),f[B.id]=O)}function v(B){const P=m();B.__bindingPointIndex=P;const U=o.createBuffer(),z=B.__size,O=B.usage;return o.bindBuffer(o.UNIFORM_BUFFER,U),o.bufferData(o.UNIFORM_BUFFER,z,O),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,P,U),U}function m(){for(let B=0;B<d;B++)if(h.indexOf(B)===-1)return h.push(B),B;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(B){const P=l[B.id],U=B.uniforms,z=B.__cache;o.bindBuffer(o.UNIFORM_BUFFER,P);for(let O=0,L=U.length;O<L;O++){const F=Array.isArray(U[O])?U[O]:[U[O]];for(let D=0,A=F.length;D<A;D++){const H=F[D];if(M(H,O,D,z)===!0){const it=H.__offset,X=Array.isArray(H.value)?H.value:[H.value];let q=0;for(let at=0;at<X.length;at++){const k=X[at],ot=R(k);typeof k=="number"||typeof k=="boolean"?(H.__data[0]=k,o.bufferSubData(o.UNIFORM_BUFFER,it+q,H.__data)):k.isMatrix3?(H.__data[0]=k.elements[0],H.__data[1]=k.elements[1],H.__data[2]=k.elements[2],H.__data[3]=0,H.__data[4]=k.elements[3],H.__data[5]=k.elements[4],H.__data[6]=k.elements[5],H.__data[7]=0,H.__data[8]=k.elements[6],H.__data[9]=k.elements[7],H.__data[10]=k.elements[8],H.__data[11]=0):(k.toArray(H.__data,q),q+=ot.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,it,H.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(B,P,U,z){const O=B.value,L=P+"_"+U;if(z[L]===void 0)return typeof O=="number"||typeof O=="boolean"?z[L]=O:z[L]=O.clone(),!0;{const F=z[L];if(typeof O=="number"||typeof O=="boolean"){if(F!==O)return z[L]=O,!0}else if(F.equals(O)===!1)return F.copy(O),!0}return!1}function T(B){const P=B.uniforms;let U=0;const z=16;for(let L=0,F=P.length;L<F;L++){const D=Array.isArray(P[L])?P[L]:[P[L]];for(let A=0,H=D.length;A<H;A++){const it=D[A],X=Array.isArray(it.value)?it.value:[it.value];for(let q=0,at=X.length;q<at;q++){const k=X[q],ot=R(k),tt=U%z,Mt=tt%ot.boundary,Et=tt+Mt;U+=Mt,Et!==0&&z-Et<ot.storage&&(U+=z-Et),it.__data=new Float32Array(ot.storage/Float32Array.BYTES_PER_ELEMENT),it.__offset=U,U+=ot.storage}}}const O=U%z;return O>0&&(U+=z-O),B.__size=U,B.__cache={},this}function R(B){const P={boundary:0,storage:0};return typeof B=="number"||typeof B=="boolean"?(P.boundary=4,P.storage=4):B.isVector2?(P.boundary=8,P.storage=8):B.isVector3||B.isColor?(P.boundary=16,P.storage=12):B.isVector4?(P.boundary=16,P.storage=16):B.isMatrix3?(P.boundary=48,P.storage=48):B.isMatrix4?(P.boundary=64,P.storage=64):B.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",B),P}function S(B){const P=B.target;P.removeEventListener("dispose",S);const U=h.indexOf(P.__bindingPointIndex);h.splice(U,1),o.deleteBuffer(l[P.id]),delete l[P.id],delete f[P.id]}function y(){for(const B in l)o.deleteBuffer(l[B]);h=[],l={},f={}}return{bind:p,update:_,dispose:y}}class Cw{constructor(e={}){const{canvas:i=gb(),context:s=null,depth:l=!0,stencil:f=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:_=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=h;const T=new Uint32Array(4),R=new Int32Array(4);let S=null,y=null;const B=[],P=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qn,this.toneMapping=ms,this.toneMappingExposure=1;const U=this;let z=!1,O=0,L=0,F=null,D=-1,A=null;const H=new nn,it=new nn;let X=null;const q=new Me(0);let at=0,k=i.width,ot=i.height,tt=1,Mt=null,Et=null;const Gt=new nn(0,0,k,ot),se=new nn(0,0,k,ot);let Se=!1;const w=new Mm;let W=!1,vt=!1;const ht=new Qe,wt=new Qe,Ot=new Y,Ht=new nn,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Dt=!1;function Ce(){return F===null?tt:1}let Q=s;function an(C,J){return i.getContext(C,J)}try{const C={alpha:!0,depth:l,stencil:f,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:_,powerPreference:v,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${dm}`),i.addEventListener("webglcontextlost",dt,!1),i.addEventListener("webglcontextrestored",Ut,!1),i.addEventListener("webglcontextcreationerror",bt,!1),Q===null){const J="webgl2";if(Q=an(J,C),Q===null)throw an(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let oe,ee,Nt,_e,Kt,N,b,st,yt,St,_t,Yt,Pt,zt,ve,Tt,Vt,ne,pt,xt,Qt,qt,me,G;function At(){oe=new NR(Q),oe.init(),qt=new vw(Q,oe),ee=new RR(Q,oe,e,qt),Nt=new mw(Q,oe),ee.reverseDepthBuffer&&x&&Nt.buffers.depth.setReversed(!0),_e=new zR(Q),Kt=new tw,N=new _w(Q,oe,Nt,Kt,ee,qt,_e),b=new wR(U),st=new LR(U),yt=new Xb(Q),me=new bR(Q,yt),St=new OR(Q,yt,_e,me),_t=new BR(Q,St,yt,_e),pt=new IR(Q,ee,N),Tt=new CR(Kt),Yt=new $C(U,b,st,oe,ee,me,Tt),Pt=new Aw(U,Kt),zt=new nw,ve=new lw(oe),ne=new TR(U,b,st,Nt,_t,M,p),Vt=new dw(U,_t,ee),G=new Rw(Q,_e,ee,Nt),xt=new AR(Q,oe,_e),Qt=new PR(Q,oe,_e),_e.programs=Yt.programs,U.capabilities=ee,U.extensions=oe,U.properties=Kt,U.renderLists=zt,U.shadowMap=Vt,U.state=Nt,U.info=_e}At();const ct=new Tw(U,Q);this.xr=ct,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){const C=oe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=oe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(C){C!==void 0&&(tt=C,this.setSize(k,ot,!1))},this.getSize=function(C){return C.set(k,ot)},this.setSize=function(C,J,lt=!0){if(ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=C,ot=J,i.width=Math.floor(C*tt),i.height=Math.floor(J*tt),lt===!0&&(i.style.width=C+"px",i.style.height=J+"px"),this.setViewport(0,0,C,J)},this.getDrawingBufferSize=function(C){return C.set(k*tt,ot*tt).floor()},this.setDrawingBufferSize=function(C,J,lt){k=C,ot=J,tt=lt,i.width=Math.floor(C*lt),i.height=Math.floor(J*lt),this.setViewport(0,0,C,J)},this.getCurrentViewport=function(C){return C.copy(H)},this.getViewport=function(C){return C.copy(Gt)},this.setViewport=function(C,J,lt,ut){C.isVector4?Gt.set(C.x,C.y,C.z,C.w):Gt.set(C,J,lt,ut),Nt.viewport(H.copy(Gt).multiplyScalar(tt).round())},this.getScissor=function(C){return C.copy(se)},this.setScissor=function(C,J,lt,ut){C.isVector4?se.set(C.x,C.y,C.z,C.w):se.set(C,J,lt,ut),Nt.scissor(it.copy(se).multiplyScalar(tt).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(C){Nt.setScissorTest(Se=C)},this.setOpaqueSort=function(C){Mt=C},this.setTransparentSort=function(C){Et=C},this.getClearColor=function(C){return C.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor.apply(ne,arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha.apply(ne,arguments)},this.clear=function(C=!0,J=!0,lt=!0){let ut=0;if(C){let $=!1;if(F!==null){const Rt=F.texture.format;$=Rt===ym||Rt===vm||Rt===_m}if($){const Rt=F.texture.type,Bt=Rt===Da||Rt===Js||Rt===Ll||Rt===vo||Rt===mm||Rt===gm,Wt=ne.getClearColor(),Zt=ne.getClearAlpha(),ie=Wt.r,$t=Wt.g,Ft=Wt.b;Bt?(T[0]=ie,T[1]=$t,T[2]=Ft,T[3]=Zt,Q.clearBufferuiv(Q.COLOR,0,T)):(R[0]=ie,R[1]=$t,R[2]=Ft,R[3]=Zt,Q.clearBufferiv(Q.COLOR,0,R))}else ut|=Q.COLOR_BUFFER_BIT}J&&(ut|=Q.DEPTH_BUFFER_BIT),lt&&(ut|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",dt,!1),i.removeEventListener("webglcontextrestored",Ut,!1),i.removeEventListener("webglcontextcreationerror",bt,!1),zt.dispose(),ve.dispose(),Kt.dispose(),b.dispose(),st.dispose(),_t.dispose(),me.dispose(),G.dispose(),Yt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",rn),ct.removeEventListener("sessionend",vs),na.stop()};function dt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;const C=_e.autoReset,J=Vt.enabled,lt=Vt.autoUpdate,ut=Vt.needsUpdate,$=Vt.type;At(),_e.autoReset=C,Vt.enabled=J,Vt.autoUpdate=lt,Vt.needsUpdate=ut,Vt.type=$}function bt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Jt(C){const J=C.target;J.removeEventListener("dispose",Jt),we(J)}function we(C){qe(C),Kt.remove(C)}function qe(C){const J=Kt.get(C).programs;J!==void 0&&(J.forEach(function(lt){Yt.releaseProgram(lt)}),C.isShaderMaterial&&Yt.releaseShaderCache(C))}this.renderBufferDirect=function(C,J,lt,ut,$,Rt){J===null&&(J=Ct);const Bt=$.isMesh&&$.matrixWorld.determinant()<0,Wt=af(C,J,lt,ut,$);Nt.setMaterial(ut,Bt);let Zt=lt.index,ie=1;if(ut.wireframe===!0){if(Zt=St.getWireframeAttribute(lt),Zt===void 0)return;ie=2}const $t=lt.drawRange,Ft=lt.attributes.position;let ye=$t.start*ie,Be=($t.start+$t.count)*ie;Rt!==null&&(ye=Math.max(ye,Rt.start*ie),Be=Math.min(Be,(Rt.start+Rt.count)*ie)),Zt!==null?(ye=Math.max(ye,0),Be=Math.min(Be,Zt.count)):Ft!=null&&(ye=Math.max(ye,0),Be=Math.min(Be,Ft.count));const je=Be-ye;if(je<0||je===1/0)return;me.setup($,ut,Wt,lt,Zt);let wn,Le=xt;if(Zt!==null&&(wn=yt.get(Zt),Le=Qt,Le.setIndex(wn)),$.isMesh)ut.wireframe===!0?(Nt.setLineWidth(ut.wireframeLinewidth*Ce()),Le.setMode(Q.LINES)):Le.setMode(Q.TRIANGLES);else if($.isLine){let jt=ut.linewidth;jt===void 0&&(jt=1),Nt.setLineWidth(jt*Ce()),$.isLineSegments?Le.setMode(Q.LINES):$.isLineLoop?Le.setMode(Q.LINE_LOOP):Le.setMode(Q.LINE_STRIP)}else $.isPoints?Le.setMode(Q.POINTS):$.isSprite&&Le.setMode(Q.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Le.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(oe.get("WEBGL_multi_draw"))Le.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const jt=$._multiDrawStarts,kn=$._multiDrawCounts,Re=$._multiDrawCount,dn=Zt?yt.get(Zt).bytesPerElement:1,ti=Kt.get(ut).currentProgram.getUniforms();for(let pn=0;pn<Re;pn++)ti.setValue(Q,"_gl_DrawID",pn),Le.render(jt[pn]/dn,kn[pn])}else if($.isInstancedMesh)Le.renderInstances(ye,je,$.count);else if(lt.isInstancedBufferGeometry){const jt=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,kn=Math.min(lt.instanceCount,jt);Le.renderInstances(ye,je,kn)}else Le.render(ye,je)};function ue(C,J,lt){C.transparent===!0&&C.side===ba&&C.forceSinglePass===!1?(C.side=Jn,C.needsUpdate=!0,aa(C,J,lt),C.side=gs,C.needsUpdate=!0,aa(C,J,lt),C.side=ba):aa(C,J,lt)}this.compile=function(C,J,lt=null){lt===null&&(lt=C),y=ve.get(lt),y.init(J),P.push(y),lt.traverseVisible(function($){$.isLight&&$.layers.test(J.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),C!==lt&&C.traverseVisible(function($){$.isLight&&$.layers.test(J.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),y.setupLights();const ut=new Set;return C.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Rt=$.material;if(Rt)if(Array.isArray(Rt))for(let Bt=0;Bt<Rt.length;Bt++){const Wt=Rt[Bt];ue(Wt,lt,$),ut.add(Wt)}else ue(Rt,lt,$),ut.add(Rt)}),P.pop(),y=null,ut},this.compileAsync=function(C,J,lt=null){const ut=this.compile(C,J,lt);return new Promise($=>{function Rt(){if(ut.forEach(function(Bt){Kt.get(Bt).currentProgram.isReady()&&ut.delete(Bt)}),ut.size===0){$(C);return}setTimeout(Rt,10)}oe.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let de=null;function Ue(C){de&&de(C)}function rn(){na.stop()}function vs(){na.start()}const na=new jx;na.setAnimationLoop(Ue),typeof self<"u"&&na.setContext(self),this.setAnimationLoop=function(C){de=C,ct.setAnimationLoop(C),C===null?na.stop():na.start()},ct.addEventListener("sessionstart",rn),ct.addEventListener("sessionend",vs),this.render=function(C,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(J),J=ct.getCamera()),C.isScene===!0&&C.onBeforeRender(U,C,J,F),y=ve.get(C,P.length),y.init(J),P.push(y),wt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),w.setFromProjectionMatrix(wt),vt=this.localClippingEnabled,W=Tt.init(this.clippingPlanes,vt),S=zt.get(C,B.length),S.init(),B.push(S),ct.enabled===!0&&ct.isPresenting===!0){const Rt=U.xr.getDepthSensingMesh();Rt!==null&&To(Rt,J,-1/0,U.sortObjects)}To(C,J,0,U.sortObjects),S.finish(),U.sortObjects===!0&&S.sort(Mt,Et),Dt=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Dt&&ne.addToRenderList(S,C),this.info.render.frame++,W===!0&&Tt.beginShadows();const lt=y.state.shadowsArray;Vt.render(lt,C,J),W===!0&&Tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ut=S.opaque,$=S.transmissive;if(y.setupLights(),J.isArrayCamera){const Rt=J.cameras;if($.length>0)for(let Bt=0,Wt=Rt.length;Bt<Wt;Bt++){const Zt=Rt[Bt];xs(ut,$,C,Zt)}Dt&&ne.render(C);for(let Bt=0,Wt=Rt.length;Bt<Wt;Bt++){const Zt=Rt[Bt];ys(S,C,Zt,Zt.viewport)}}else $.length>0&&xs(ut,$,C,J),Dt&&ne.render(C),ys(S,C,J);F!==null&&(N.updateMultisampleRenderTarget(F),N.updateRenderTargetMipmap(F)),C.isScene===!0&&C.onAfterRender(U,C,J),me.resetDefaultState(),D=-1,A=null,P.pop(),P.length>0?(y=P[P.length-1],W===!0&&Tt.setGlobalState(U.clippingPlanes,y.state.camera)):y=null,B.pop(),B.length>0?S=B[B.length-1]:S=null};function To(C,J,lt,ut){if(C.visible===!1)return;if(C.layers.test(J.layers)){if(C.isGroup)lt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(J);else if(C.isLight)y.pushLight(C),C.castShadow&&y.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||w.intersectsSprite(C)){ut&&Ht.setFromMatrixPosition(C.matrixWorld).applyMatrix4(wt);const Bt=_t.update(C),Wt=C.material;Wt.visible&&S.push(C,Bt,Wt,lt,Ht.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||w.intersectsObject(C))){const Bt=_t.update(C),Wt=C.material;if(ut&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ht.copy(C.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),Ht.copy(Bt.boundingSphere.center)),Ht.applyMatrix4(C.matrixWorld).applyMatrix4(wt)),Array.isArray(Wt)){const Zt=Bt.groups;for(let ie=0,$t=Zt.length;ie<$t;ie++){const Ft=Zt[ie],ye=Wt[Ft.materialIndex];ye&&ye.visible&&S.push(C,Bt,ye,lt,Ht.z,Ft)}}else Wt.visible&&S.push(C,Bt,Wt,lt,Ht.z,null)}}const Rt=C.children;for(let Bt=0,Wt=Rt.length;Bt<Wt;Bt++)To(Rt[Bt],J,lt,ut)}function ys(C,J,lt,ut){const $=C.opaque,Rt=C.transmissive,Bt=C.transparent;y.setupLightsView(lt),W===!0&&Tt.setGlobalState(U.clippingPlanes,lt),ut&&Nt.viewport(H.copy(ut)),$.length>0&&ia($,J,lt),Rt.length>0&&ia(Rt,J,lt),Bt.length>0&&ia(Bt,J,lt),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function xs(C,J,lt,ut){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ut.id]===void 0&&(y.state.transmissionRenderTarget[ut.id]=new $s(1,1,{generateMipmaps:!0,type:oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float")?Ol:Da,minFilter:Qs,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ne.workingColorSpace}));const Rt=y.state.transmissionRenderTarget[ut.id],Bt=ut.viewport||H;Rt.setSize(Bt.z,Bt.w);const Wt=U.getRenderTarget();U.setRenderTarget(Rt),U.getClearColor(q),at=U.getClearAlpha(),at<1&&U.setClearColor(16777215,.5),U.clear(),Dt&&ne.render(lt);const Zt=U.toneMapping;U.toneMapping=ms;const ie=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),y.setupLightsView(ut),W===!0&&Tt.setGlobalState(U.clippingPlanes,ut),ia(C,lt,ut),N.updateMultisampleRenderTarget(Rt),N.updateRenderTargetMipmap(Rt),oe.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Ft=0,ye=J.length;Ft<ye;Ft++){const Be=J[Ft],je=Be.object,wn=Be.geometry,Le=Be.material,jt=Be.group;if(Le.side===ba&&je.layers.test(ut.layers)){const kn=Le.side;Le.side=Jn,Le.needsUpdate=!0,Gi(je,lt,ut,wn,Le,jt),Le.side=kn,Le.needsUpdate=!0,$t=!0}}$t===!0&&(N.updateMultisampleRenderTarget(Rt),N.updateRenderTargetMipmap(Rt))}U.setRenderTarget(Wt),U.setClearColor(q,at),ie!==void 0&&(ut.viewport=ie),U.toneMapping=Zt}function ia(C,J,lt){const ut=J.isScene===!0?J.overrideMaterial:null;for(let $=0,Rt=C.length;$<Rt;$++){const Bt=C[$],Wt=Bt.object,Zt=Bt.geometry,ie=ut===null?Bt.material:ut,$t=Bt.group;Wt.layers.test(lt.layers)&&Gi(Wt,J,lt,Zt,ie,$t)}}function Gi(C,J,lt,ut,$,Rt){C.onBeforeRender(U,J,lt,ut,$,Rt),C.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),$.onBeforeRender(U,J,lt,ut,C,Rt),$.transparent===!0&&$.side===ba&&$.forceSinglePass===!1?($.side=Jn,$.needsUpdate=!0,U.renderBufferDirect(lt,J,ut,$,C,Rt),$.side=gs,$.needsUpdate=!0,U.renderBufferDirect(lt,J,ut,$,C,Rt),$.side=ba):U.renderBufferDirect(lt,J,ut,$,C,Rt),C.onAfterRender(U,J,lt,ut,$,Rt)}function aa(C,J,lt){J.isScene!==!0&&(J=Ct);const ut=Kt.get(C),$=y.state.lights,Rt=y.state.shadowsArray,Bt=$.state.version,Wt=Yt.getParameters(C,$.state,Rt,J,lt),Zt=Yt.getProgramCacheKey(Wt);let ie=ut.programs;ut.environment=C.isMeshStandardMaterial?J.environment:null,ut.fog=J.fog,ut.envMap=(C.isMeshStandardMaterial?st:b).get(C.envMap||ut.environment),ut.envMapRotation=ut.environment!==null&&C.envMap===null?J.environmentRotation:C.envMapRotation,ie===void 0&&(C.addEventListener("dispose",Jt),ie=new Map,ut.programs=ie);let $t=ie.get(Zt);if($t!==void 0){if(ut.currentProgram===$t&&ut.lightsStateVersion===Bt)return bo(C,Wt),$t}else Wt.uniforms=Yt.getUniforms(C),C.onBeforeCompile(Wt,U),$t=Yt.acquireProgram(Wt,Zt),ie.set(Zt,$t),ut.uniforms=Wt.uniforms;const Ft=ut.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ft.clippingPlanes=Tt.uniform),bo(C,Wt),ut.needsLights=Ao(C),ut.lightsStateVersion=Bt,ut.needsLights&&(Ft.ambientLightColor.value=$.state.ambient,Ft.lightProbe.value=$.state.probe,Ft.directionalLights.value=$.state.directional,Ft.directionalLightShadows.value=$.state.directionalShadow,Ft.spotLights.value=$.state.spot,Ft.spotLightShadows.value=$.state.spotShadow,Ft.rectAreaLights.value=$.state.rectArea,Ft.ltc_1.value=$.state.rectAreaLTC1,Ft.ltc_2.value=$.state.rectAreaLTC2,Ft.pointLights.value=$.state.point,Ft.pointLightShadows.value=$.state.pointShadow,Ft.hemisphereLights.value=$.state.hemi,Ft.directionalShadowMap.value=$.state.directionalShadowMap,Ft.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ft.spotShadowMap.value=$.state.spotShadowMap,Ft.spotLightMatrix.value=$.state.spotLightMatrix,Ft.spotLightMap.value=$.state.spotLightMap,Ft.pointShadowMap.value=$.state.pointShadowMap,Ft.pointShadowMatrix.value=$.state.pointShadowMatrix),ut.currentProgram=$t,ut.uniformsList=null,$t}function Ua(C){if(C.uniformsList===null){const J=C.currentProgram.getUniforms();C.uniformsList=kc.seqWithValue(J.seq,C.uniforms)}return C.uniformsList}function bo(C,J){const lt=Kt.get(C);lt.outputColorSpace=J.outputColorSpace,lt.batching=J.batching,lt.batchingColor=J.batchingColor,lt.instancing=J.instancing,lt.instancingColor=J.instancingColor,lt.instancingMorph=J.instancingMorph,lt.skinning=J.skinning,lt.morphTargets=J.morphTargets,lt.morphNormals=J.morphNormals,lt.morphColors=J.morphColors,lt.morphTargetsCount=J.morphTargetsCount,lt.numClippingPlanes=J.numClippingPlanes,lt.numIntersection=J.numClipIntersection,lt.vertexAlphas=J.vertexAlphas,lt.vertexTangents=J.vertexTangents,lt.toneMapping=J.toneMapping}function af(C,J,lt,ut,$){J.isScene!==!0&&(J=Ct),N.resetTextureUnits();const Rt=J.fog,Bt=ut.isMeshStandardMaterial?J.environment:null,Wt=F===null?U.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:So,Zt=(ut.isMeshStandardMaterial?st:b).get(ut.envMap||Bt),ie=ut.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,$t=!!lt.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),Ft=!!lt.morphAttributes.position,ye=!!lt.morphAttributes.normal,Be=!!lt.morphAttributes.color;let je=ms;ut.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(je=U.toneMapping);const wn=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Le=wn!==void 0?wn.length:0,jt=Kt.get(ut),kn=y.state.lights;if(W===!0&&(vt===!0||C!==A)){const Pn=C===A&&ut.id===D;Tt.setState(ut,C,Pn)}let Re=!1;ut.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==kn.state.version||jt.outputColorSpace!==Wt||$.isBatchedMesh&&jt.batching===!1||!$.isBatchedMesh&&jt.batching===!0||$.isBatchedMesh&&jt.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&jt.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&jt.instancing===!1||!$.isInstancedMesh&&jt.instancing===!0||$.isSkinnedMesh&&jt.skinning===!1||!$.isSkinnedMesh&&jt.skinning===!0||$.isInstancedMesh&&jt.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&jt.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&jt.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&jt.instancingMorph===!1&&$.morphTexture!==null||jt.envMap!==Zt||ut.fog===!0&&jt.fog!==Rt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==Tt.numPlanes||jt.numIntersection!==Tt.numIntersection)||jt.vertexAlphas!==ie||jt.vertexTangents!==$t||jt.morphTargets!==Ft||jt.morphNormals!==ye||jt.morphColors!==Be||jt.toneMapping!==je||jt.morphTargetsCount!==Le)&&(Re=!0):(Re=!0,jt.__version=ut.version);let dn=jt.currentProgram;Re===!0&&(dn=aa(ut,J,$));let ti=!1,pn=!1,gi=!1;const ce=dn.getUniforms(),ei=jt.uniforms;if(Nt.useProgram(dn.program)&&(ti=!0,pn=!0,gi=!0),ut.id!==D&&(D=ut.id,pn=!0),ti||A!==C){Nt.buffers.depth.getReversed()?(ht.copy(C.projectionMatrix),vb(ht),yb(ht),ce.setValue(Q,"projectionMatrix",ht)):ce.setValue(Q,"projectionMatrix",C.projectionMatrix),ce.setValue(Q,"viewMatrix",C.matrixWorldInverse);const Dn=ce.map.cameraPosition;Dn!==void 0&&Dn.setValue(Q,Ot.setFromMatrixPosition(C.matrixWorld)),ee.logarithmicDepthBuffer&&ce.setValue(Q,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&ce.setValue(Q,"isOrthographic",C.isOrthographicCamera===!0),A!==C&&(A=C,pn=!0,gi=!0)}if($.isSkinnedMesh){ce.setOptional(Q,$,"bindMatrix"),ce.setOptional(Q,$,"bindMatrixInverse");const Pn=$.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),ce.setValue(Q,"boneTexture",Pn.boneTexture,N))}$.isBatchedMesh&&(ce.setOptional(Q,$,"batchingTexture"),ce.setValue(Q,"batchingTexture",$._matricesTexture,N),ce.setOptional(Q,$,"batchingIdTexture"),ce.setValue(Q,"batchingIdTexture",$._indirectTexture,N),ce.setOptional(Q,$,"batchingColorTexture"),$._colorsTexture!==null&&ce.setValue(Q,"batchingColorTexture",$._colorsTexture,N));const La=lt.morphAttributes;if((La.position!==void 0||La.normal!==void 0||La.color!==void 0)&&pt.update($,lt,dn),(pn||jt.receiveShadow!==$.receiveShadow)&&(jt.receiveShadow=$.receiveShadow,ce.setValue(Q,"receiveShadow",$.receiveShadow)),ut.isMeshGouraudMaterial&&ut.envMap!==null&&(ei.envMap.value=Zt,ei.flipEnvMap.value=Zt.isCubeTexture&&Zt.isRenderTargetTexture===!1?-1:1),ut.isMeshStandardMaterial&&ut.envMap===null&&J.environment!==null&&(ei.envMapIntensity.value=J.environmentIntensity),pn&&(ce.setValue(Q,"toneMappingExposure",U.toneMappingExposure),jt.needsLights&&Il(ei,gi),Rt&&ut.fog===!0&&Pt.refreshFogUniforms(ei,Rt),Pt.refreshMaterialUniforms(ei,ut,tt,ot,y.state.transmissionRenderTarget[C.id]),kc.upload(Q,Ua(jt),ei,N)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(kc.upload(Q,Ua(jt),ei,N),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&ce.setValue(Q,"center",$.center),ce.setValue(Q,"modelViewMatrix",$.modelViewMatrix),ce.setValue(Q,"normalMatrix",$.normalMatrix),ce.setValue(Q,"modelMatrix",$.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){const Pn=ut.uniformsGroups;for(let Dn=0,zn=Pn.length;Dn<zn;Dn++){const Bl=Pn[Dn];G.update(Bl,dn),G.bind(Bl,dn)}}return dn}function Il(C,J){C.ambientLightColor.needsUpdate=J,C.lightProbe.needsUpdate=J,C.directionalLights.needsUpdate=J,C.directionalLightShadows.needsUpdate=J,C.pointLights.needsUpdate=J,C.pointLightShadows.needsUpdate=J,C.spotLights.needsUpdate=J,C.spotLightShadows.needsUpdate=J,C.rectAreaLights.needsUpdate=J,C.hemisphereLights.needsUpdate=J}function Ao(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(C,J,lt){Kt.get(C.texture).__webglTexture=J,Kt.get(C.depthTexture).__webglTexture=lt;const ut=Kt.get(C);ut.__hasExternalTextures=!0,ut.__autoAllocateDepthBuffer=lt===void 0,ut.__autoAllocateDepthBuffer||oe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ut.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,J){const lt=Kt.get(C);lt.__webglFramebuffer=J,lt.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(C,J=0,lt=0){F=C,O=J,L=lt;let ut=!0,$=null,Rt=!1,Bt=!1;if(C){const Zt=Kt.get(C);if(Zt.__useDefaultFramebuffer!==void 0)Nt.bindFramebuffer(Q.FRAMEBUFFER,null),ut=!1;else if(Zt.__webglFramebuffer===void 0)N.setupRenderTarget(C);else if(Zt.__hasExternalTextures)N.rebindTextures(C,Kt.get(C.texture).__webglTexture,Kt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ft=C.depthTexture;if(Zt.__boundDepthTexture!==Ft){if(Ft!==null&&Kt.has(Ft)&&(C.width!==Ft.image.width||C.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(C)}}const ie=C.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(Bt=!0);const $t=Kt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($t[J])?$=$t[J][lt]:$=$t[J],Rt=!0):C.samples>0&&N.useMultisampledRTT(C)===!1?$=Kt.get(C).__webglMultisampledFramebuffer:Array.isArray($t)?$=$t[lt]:$=$t,H.copy(C.viewport),it.copy(C.scissor),X=C.scissorTest}else H.copy(Gt).multiplyScalar(tt).floor(),it.copy(se).multiplyScalar(tt).floor(),X=Se;if(Nt.bindFramebuffer(Q.FRAMEBUFFER,$)&&ut&&Nt.drawBuffers(C,$),Nt.viewport(H),Nt.scissor(it),Nt.setScissorTest(X),Rt){const Zt=Kt.get(C.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+J,Zt.__webglTexture,lt)}else if(Bt){const Zt=Kt.get(C.texture),ie=J||0;Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Zt.__webglTexture,lt||0,ie)}D=-1},this.readRenderTargetPixels=function(C,J,lt,ut,$,Rt,Bt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=Kt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Bt!==void 0&&(Wt=Wt[Bt]),Wt){Nt.bindFramebuffer(Q.FRAMEBUFFER,Wt);try{const Zt=C.texture,ie=Zt.format,$t=Zt.type;if(!ee.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=C.width-ut&&lt>=0&&lt<=C.height-$&&Q.readPixels(J,lt,ut,$,qt.convert(ie),qt.convert($t),Rt)}finally{const Zt=F!==null?Kt.get(F).__webglFramebuffer:null;Nt.bindFramebuffer(Q.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(C,J,lt,ut,$,Rt,Bt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=Kt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Bt!==void 0&&(Wt=Wt[Bt]),Wt){const Zt=C.texture,ie=Zt.format,$t=Zt.type;if(!ee.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(J>=0&&J<=C.width-ut&&lt>=0&&lt<=C.height-$){Nt.bindFramebuffer(Q.FRAMEBUFFER,Wt);const Ft=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Ft),Q.bufferData(Q.PIXEL_PACK_BUFFER,Rt.byteLength,Q.STREAM_READ),Q.readPixels(J,lt,ut,$,qt.convert(ie),qt.convert($t),0);const ye=F!==null?Kt.get(F).__webglFramebuffer:null;Nt.bindFramebuffer(Q.FRAMEBUFFER,ye);const Be=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await _b(Q,Be,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Ft),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,Rt),Q.deleteBuffer(Ft),Q.deleteSync(Be),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,J=null,lt=0){C.isTexture!==!0&&(Al("WebGLRenderer: copyFramebufferToTexture function signature has changed."),J=arguments[0]||null,C=arguments[1]);const ut=Math.pow(2,-lt),$=Math.floor(C.image.width*ut),Rt=Math.floor(C.image.height*ut),Bt=J!==null?J.x:0,Wt=J!==null?J.y:0;N.setTexture2D(C,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,lt,0,0,Bt,Wt,$,Rt),Nt.unbindTexture()},this.copyTextureToTexture=function(C,J,lt=null,ut=null,$=0){C.isTexture!==!0&&(Al("WebGLRenderer: copyTextureToTexture function signature has changed."),ut=arguments[0]||null,C=arguments[1],J=arguments[2],$=arguments[3]||0,lt=null);let Rt,Bt,Wt,Zt,ie,$t,Ft,ye,Be;const je=C.isCompressedTexture?C.mipmaps[$]:C.image;lt!==null?(Rt=lt.max.x-lt.min.x,Bt=lt.max.y-lt.min.y,Wt=lt.isBox3?lt.max.z-lt.min.z:1,Zt=lt.min.x,ie=lt.min.y,$t=lt.isBox3?lt.min.z:0):(Rt=je.width,Bt=je.height,Wt=je.depth||1,Zt=0,ie=0,$t=0),ut!==null?(Ft=ut.x,ye=ut.y,Be=ut.z):(Ft=0,ye=0,Be=0);const wn=qt.convert(J.format),Le=qt.convert(J.type);let jt;J.isData3DTexture?(N.setTexture3D(J,0),jt=Q.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(N.setTexture2DArray(J,0),jt=Q.TEXTURE_2D_ARRAY):(N.setTexture2D(J,0),jt=Q.TEXTURE_2D),Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,J.flipY),Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),Q.pixelStorei(Q.UNPACK_ALIGNMENT,J.unpackAlignment);const kn=Q.getParameter(Q.UNPACK_ROW_LENGTH),Re=Q.getParameter(Q.UNPACK_IMAGE_HEIGHT),dn=Q.getParameter(Q.UNPACK_SKIP_PIXELS),ti=Q.getParameter(Q.UNPACK_SKIP_ROWS),pn=Q.getParameter(Q.UNPACK_SKIP_IMAGES);Q.pixelStorei(Q.UNPACK_ROW_LENGTH,je.width),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,je.height),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,Zt),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,ie),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,$t);const gi=C.isDataArrayTexture||C.isData3DTexture,ce=J.isDataArrayTexture||J.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const ei=Kt.get(C),La=Kt.get(J),Pn=Kt.get(ei.__renderTarget),Dn=Kt.get(La.__renderTarget);Nt.bindFramebuffer(Q.READ_FRAMEBUFFER,Pn.__webglFramebuffer),Nt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,Dn.__webglFramebuffer);for(let zn=0;zn<Wt;zn++)gi&&Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Kt.get(C).__webglTexture,$,$t+zn),C.isDepthTexture?(ce&&Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Kt.get(J).__webglTexture,$,Be+zn),Q.blitFramebuffer(Zt,ie,Rt,Bt,Ft,ye,Rt,Bt,Q.DEPTH_BUFFER_BIT,Q.NEAREST)):ce?Q.copyTexSubImage3D(jt,$,Ft,ye,Be+zn,Zt,ie,Rt,Bt):Q.copyTexSubImage2D(jt,$,Ft,ye,Be+zn,Zt,ie,Rt,Bt);Nt.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else ce?C.isDataTexture||C.isData3DTexture?Q.texSubImage3D(jt,$,Ft,ye,Be,Rt,Bt,Wt,wn,Le,je.data):J.isCompressedArrayTexture?Q.compressedTexSubImage3D(jt,$,Ft,ye,Be,Rt,Bt,Wt,wn,je.data):Q.texSubImage3D(jt,$,Ft,ye,Be,Rt,Bt,Wt,wn,Le,je):C.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,$,Ft,ye,Rt,Bt,wn,Le,je.data):C.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,$,Ft,ye,je.width,je.height,wn,je.data):Q.texSubImage2D(Q.TEXTURE_2D,$,Ft,ye,Rt,Bt,wn,Le,je);Q.pixelStorei(Q.UNPACK_ROW_LENGTH,kn),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Re),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,dn),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,ti),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,pn),$===0&&J.generateMipmaps&&Q.generateMipmap(jt),Nt.unbindTexture()},this.copyTextureToTexture3D=function(C,J,lt=null,ut=null,$=0){return C.isTexture!==!0&&(Al("WebGLRenderer: copyTextureToTexture3D function signature has changed."),lt=arguments[0]||null,ut=arguments[1]||null,C=arguments[2],J=arguments[3],$=arguments[4]||0),Al('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,J,lt,ut,$)},this.initRenderTarget=function(C){Kt.get(C).__webglFramebuffer===void 0&&N.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?N.setTextureCube(C,0):C.isData3DTexture?N.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?N.setTexture2DArray(C,0):N.setTexture2D(C,0),Nt.unbindTexture()},this.resetState=function(){O=0,L=0,F=null,Nt.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ra}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=Ne._getDrawingBufferColorSpace(e),i.unpackColorSpace=Ne._getUnpackColorSpace()}}class ww extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ea,this.environmentIntensity=1,this.environmentRotation=new ea,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class Dw{constructor(e,i){this.isInterleavedBuffer=!0,this.array=e,this.stride=i,this.count=e!==void 0?e.length/i:0,this.usage=am,this.updateRanges=[],this.version=0,this.uuid=Ca()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,i,s){e*=this.stride,s*=i.stride;for(let l=0,f=this.stride;l<f;l++)this.array[e+l]=i.array[s+l];return this}set(e,i=0){return this.array.set(e,i),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ca()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ca()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Gn=new Y;class jc{constructor(e,i,s,l=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=i,this.offset=s,this.normalized=l}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let i=0,s=this.data.count;i<s;i++)Gn.fromBufferAttribute(this,i),Gn.applyMatrix4(e),this.setXYZ(i,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)Gn.fromBufferAttribute(this,i),Gn.applyNormalMatrix(e),this.setXYZ(i,Gn.x,Gn.y,Gn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)Gn.fromBufferAttribute(this,i),Gn.transformDirection(e),this.setXYZ(i,Gn.x,Gn.y,Gn.z);return this}getComponent(e,i){let s=this.array[e*this.data.stride+this.offset+i];return this.normalized&&(s=Ii(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Ve(s,this.array)),this.data.array[e*this.data.stride+this.offset+i]=s,this}setX(e,i){return this.normalized&&(i=Ve(i,this.array)),this.data.array[e*this.data.stride+this.offset]=i,this}setY(e,i){return this.normalized&&(i=Ve(i,this.array)),this.data.array[e*this.data.stride+this.offset+1]=i,this}setZ(e,i){return this.normalized&&(i=Ve(i,this.array)),this.data.array[e*this.data.stride+this.offset+2]=i,this}setW(e,i){return this.normalized&&(i=Ve(i,this.array)),this.data.array[e*this.data.stride+this.offset+3]=i,this}getX(e){let i=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(i=Ii(i,this.array)),i}getY(e){let i=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(i=Ii(i,this.array)),i}getZ(e){let i=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(i=Ii(i,this.array)),i}getW(e){let i=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(i=Ii(i,this.array)),i}setXY(e,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(i=Ve(i,this.array),s=Ve(s,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=s,this}setXYZ(e,i,s,l){return e=e*this.data.stride+this.offset,this.normalized&&(i=Ve(i,this.array),s=Ve(s,this.array),l=Ve(l,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=s,this.data.array[e+2]=l,this}setXYZW(e,i,s,l,f){return e=e*this.data.stride+this.offset,this.normalized&&(i=Ve(i,this.array),s=Ve(s,this.array),l=Ve(l,this.array),f=Ve(f,this.array)),this.data.array[e+0]=i,this.data.array[e+1]=s,this.data.array[e+2]=l,this.data.array[e+3]=f,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let f=0;f<this.itemSize;f++)i.push(this.data.array[l+f])}return new Hi(new this.array.constructor(i),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new jc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const i=[];for(let s=0;s<this.count;s++){const l=s*this.data.stride+this.offset;for(let f=0;f<this.itemSize;f++)i.push(this.data.array[l+f])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class $x extends nr{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let no;const Sl=new Y,io=new Y,ao=new Y,so=new ae,Ml=new ae,tS=new Qe,Ac=new Y,El=new Y,Rc=new Y,Ky=new ae,hp=new ae,Qy=new ae;class Uw extends hn{constructor(e=new $x){if(super(),this.isSprite=!0,this.type="Sprite",no===void 0){no=new Ri;const i=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),s=new Dw(i,5);no.setIndex([0,1,2,0,2,3]),no.setAttribute("position",new jc(s,3,0,!1)),no.setAttribute("uv",new jc(s,2,3,!1))}this.geometry=no,this.material=e,this.center=new ae(.5,.5)}raycast(e,i){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),io.setFromMatrixScale(this.matrixWorld),tS.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ao.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&io.multiplyScalar(-ao.z);const s=this.material.rotation;let l,f;s!==0&&(f=Math.cos(s),l=Math.sin(s));const h=this.center;Cc(Ac.set(-.5,-.5,0),ao,h,io,l,f),Cc(El.set(.5,-.5,0),ao,h,io,l,f),Cc(Rc.set(.5,.5,0),ao,h,io,l,f),Ky.set(0,0),hp.set(1,0),Qy.set(1,1);let d=e.ray.intersectTriangle(Ac,El,Rc,!1,Sl);if(d===null&&(Cc(El.set(-.5,.5,0),ao,h,io,l,f),hp.set(0,1),d=e.ray.intersectTriangle(Ac,Rc,El,!1,Sl),d===null))return;const p=e.ray.origin.distanceTo(Sl);p<e.near||p>e.far||i.push({distance:p,point:Sl.clone(),uv:pi.getInterpolation(Sl,Ac,El,Rc,Ky,hp,Qy,new ae),face:null,object:this})}copy(e,i){return super.copy(e,i),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Cc(o,e,i,s,l,f){so.subVectors(o,i).addScalar(.5).multiply(s),l!==void 0?(Ml.x=f*so.x-l*so.y,Ml.y=l*so.x+f*so.y):Ml.copy(so),o.copy(e),o.x+=Ml.x,o.y+=Ml.y,o.applyMatrix4(tS)}class Tm extends nr{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Wc=new Y,Zc=new Y,Jy=new Qe,Tl=new tf,wc=new $c,dp=new Y,$y=new Y;class eS extends hn{constructor(e=new Ri,i=new Tm){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[0];for(let l=1,f=i.count;l<f;l++)Wc.fromBufferAttribute(i,l-1),Zc.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=Wc.distanceTo(Zc);e.setAttribute("lineDistance",new $n(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,f=e.params.Line.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),wc.copy(s.boundingSphere),wc.applyMatrix4(l),wc.radius+=f,e.ray.intersectsSphere(wc)===!1)return;Jy.copy(l).invert(),Tl.copy(e.ray).applyMatrix4(Jy);const d=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,_=this.isLineSegments?2:1,v=s.index,x=s.attributes.position;if(v!==null){const M=Math.max(0,h.start),T=Math.min(v.count,h.start+h.count);for(let R=M,S=T-1;R<S;R+=_){const y=v.getX(R),B=v.getX(R+1),P=Dc(this,e,Tl,p,y,B);P&&i.push(P)}if(this.isLineLoop){const R=v.getX(T-1),S=v.getX(M),y=Dc(this,e,Tl,p,R,S);y&&i.push(y)}}else{const M=Math.max(0,h.start),T=Math.min(x.count,h.start+h.count);for(let R=M,S=T-1;R<S;R+=_){const y=Dc(this,e,Tl,p,R,R+1);y&&i.push(y)}if(this.isLineLoop){const R=Dc(this,e,Tl,p,T-1,M);R&&i.push(R)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,h=l.length;f<h;f++){const d=l[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=f}}}}}function Dc(o,e,i,s,l,f){const h=o.geometry.attributes.position;if(Wc.fromBufferAttribute(h,l),Zc.fromBufferAttribute(h,f),i.distanceSqToSegment(Wc,Zc,dp,$y)>s)return;dp.applyMatrix4(o.matrixWorld);const p=e.ray.origin.distanceTo(dp);if(!(p<e.near||p>e.far))return{distance:p,point:$y.clone().applyMatrix4(o.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:o}}const tx=new Y,ex=new Y;class Lw extends eS{constructor(e,i){super(e,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const i=e.attributes.position,s=[];for(let l=0,f=i.count;l<f;l+=2)tx.fromBufferAttribute(i,l),ex.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+tx.distanceTo(ex);e.setAttribute("lineDistance",new $n(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class nS extends Xn{constructor(e,i,s,l,f,h,d,p,_){super(e,i,s,l,f,h,d,p,_),this.isCanvasTexture=!0,this.needsUpdate=!0}}class bm extends Ri{constructor(e=1,i=1,s=1,l=32,f=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:f,openEnded:h,thetaStart:d,thetaLength:p};const _=this;l=Math.floor(l),f=Math.floor(f);const v=[],m=[],x=[],M=[];let T=0;const R=[],S=s/2;let y=0;B(),h===!1&&(e>0&&P(!0),i>0&&P(!1)),this.setIndex(v),this.setAttribute("position",new $n(m,3)),this.setAttribute("normal",new $n(x,3)),this.setAttribute("uv",new $n(M,2));function B(){const U=new Y,z=new Y;let O=0;const L=(i-e)/s;for(let F=0;F<=f;F++){const D=[],A=F/f,H=A*(i-e)+e;for(let it=0;it<=l;it++){const X=it/l,q=X*p+d,at=Math.sin(q),k=Math.cos(q);z.x=H*at,z.y=-A*s+S,z.z=H*k,m.push(z.x,z.y,z.z),U.set(at,L,k).normalize(),x.push(U.x,U.y,U.z),M.push(X,1-A),D.push(T++)}R.push(D)}for(let F=0;F<l;F++)for(let D=0;D<f;D++){const A=R[D][F],H=R[D+1][F],it=R[D+1][F+1],X=R[D][F+1];(e>0||D!==0)&&(v.push(A,H,X),O+=3),(i>0||D!==f-1)&&(v.push(H,it,X),O+=3)}_.addGroup(y,O,0),y+=O}function P(U){const z=T,O=new ae,L=new Y;let F=0;const D=U===!0?e:i,A=U===!0?1:-1;for(let it=1;it<=l;it++)m.push(0,S*A,0),x.push(0,A,0),M.push(.5,.5),T++;const H=T;for(let it=0;it<=l;it++){const q=it/l*p+d,at=Math.cos(q),k=Math.sin(q);L.x=D*k,L.y=S*A,L.z=D*at,m.push(L.x,L.y,L.z),x.push(0,A,0),O.x=at*.5+.5,O.y=k*.5*A+.5,M.push(O.x,O.y),T++}for(let it=0;it<l;it++){const X=z+it,q=H+it;U===!0?v.push(q,q+1,X):v.push(q+1,q,X),F+=3}_.addGroup(y,F,U===!0?1:2),y+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bm(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const Uc=new Y,Lc=new Y,pp=new Y,Nc=new pi;class Nw extends Ri{constructor(e=null,i=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:i},e!==null){const l=Math.pow(10,4),f=Math.cos(fo*i),h=e.getIndex(),d=e.getAttribute("position"),p=h?h.count:d.count,_=[0,0,0],v=["a","b","c"],m=new Array(3),x={},M=[];for(let T=0;T<p;T+=3){h?(_[0]=h.getX(T),_[1]=h.getX(T+1),_[2]=h.getX(T+2)):(_[0]=T,_[1]=T+1,_[2]=T+2);const{a:R,b:S,c:y}=Nc;if(R.fromBufferAttribute(d,_[0]),S.fromBufferAttribute(d,_[1]),y.fromBufferAttribute(d,_[2]),Nc.getNormal(pp),m[0]=`${Math.round(R.x*l)},${Math.round(R.y*l)},${Math.round(R.z*l)}`,m[1]=`${Math.round(S.x*l)},${Math.round(S.y*l)},${Math.round(S.z*l)}`,m[2]=`${Math.round(y.x*l)},${Math.round(y.y*l)},${Math.round(y.z*l)}`,!(m[0]===m[1]||m[1]===m[2]||m[2]===m[0]))for(let B=0;B<3;B++){const P=(B+1)%3,U=m[B],z=m[P],O=Nc[v[B]],L=Nc[v[P]],F=`${U}_${z}`,D=`${z}_${U}`;D in x&&x[D]?(pp.dot(x[D].normal)<=f&&(M.push(O.x,O.y,O.z),M.push(L.x,L.y,L.z)),x[D]=null):F in x||(x[F]={index0:_[B],index1:_[P],normal:pp.clone()})}}for(const T in x)if(x[T]){const{index0:R,index1:S}=x[T];Uc.fromBufferAttribute(d,R),Lc.fromBufferAttribute(d,S),M.push(Uc.x,Uc.y,Uc.z),M.push(Lc.x,Lc.y,Lc.z)}this.setAttribute("position",new $n(M,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Ow extends nr{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zx,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ea,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class iS extends hn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class Pw extends iS{constructor(e,i,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const mp=new Qe,nx=new Y,ix=new Y;class zw{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mm,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new nn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;nx.setFromMatrixPosition(e.matrixWorld),i.position.copy(nx),ix.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(ix),i.updateMatrixWorld(),mp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mp),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(mp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Iw extends zw{constructor(){super(new po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Bw extends iS{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new Iw}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const ax=new Qe;class sx{constructor(e,i,s=0,l=1/0){this.ray=new tf(e,i),this.near=s,this.far=l,this.camera=null,this.layers=new Sm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return ax.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ax),this}intersectObject(e,i=!0,s=[]){return om(e,this,s,i),s.sort(rx),s}intersectObjects(e,i=!0,s=[]){for(let l=0,f=e.length;l<f;l++)om(e[l],this,s,i);return s.sort(rx),s}}function rx(o,e){return o.distance-e.distance}function om(o,e,i,s){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&s===!0){const f=o.children;for(let h=0,d=f.length;h<d;h++)om(f[h],e,i,!0)}}class ox{constructor(e=1,i=0,s=0){return this.radius=e,this.phi=i,this.theta=s,this}set(e,i,s){return this.radius=e,this.phi=i,this.theta=s,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,i,s){return this.radius=Math.sqrt(e*e+i*i+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,s),this.phi=Math.acos(On(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const lx=new Y;let Oc,gp;class Fw extends hn{constructor(e=new Y(0,0,1),i=new Y(0,0,0),s=1,l=16776960,f=s*.2,h=f*.2){super(),this.type="ArrowHelper",Oc===void 0&&(Oc=new Ri,Oc.setAttribute("position",new $n([0,0,0,0,1,0],3)),gp=new bm(0,.5,1,5,1),gp.translate(0,-.5,0)),this.position.copy(i),this.line=new eS(Oc,new Tm({color:l,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new mi(gp,new ef({color:l,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(s,f,h)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{lx.set(e.z,0,-e.x).normalize();const i=Math.acos(e.y);this.quaternion.setFromAxisAngle(lx,i)}}setLength(e,i=e*.2,s=i*.2){this.line.scale.set(1,Math.max(1e-4,e-i),1),this.line.updateMatrix(),this.cone.scale.set(s,i,s),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class Hw extends er{constructor(e,i=null){super(),this.object=e,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dm}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dm);const ux={type:"change"},Am={type:"start"},aS={type:"end"},Pc=new tf,cx=new hs,Gw=Math.cos(70*sm.DEG2RAD),gn=new Y,Kn=2*Math.PI,Ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},_p=1e-6;class Vw extends Hw{constructor(e,i=null){super(e,i),this.state=Ye.NONE,this.enabled=!0,this.target=new Y,this.cursor=new Y,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:lo.ROTATE,MIDDLE:lo.DOLLY,RIGHT:lo.PAN},this.touches={ONE:ro.ROTATE,TWO:ro.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new Y,this._lastQuaternion=new tr,this._lastTargetPosition=new Y,this._quat=new tr().setFromUnitVectors(e.up,new Y(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ox,this._sphericalDelta=new ox,this._scale=1,this._panOffset=new Y,this._rotateStart=new ae,this._rotateEnd=new ae,this._rotateDelta=new ae,this._panStart=new ae,this._panEnd=new ae,this._panDelta=new ae,this._dollyStart=new ae,this._dollyEnd=new ae,this._dollyDelta=new ae,this._dollyDirection=new Y,this._mouse=new ae,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=kw.bind(this),this._onPointerDown=Xw.bind(this),this._onPointerUp=Yw.bind(this),this._onContextMenu=Jw.bind(this),this._onMouseWheel=Ww.bind(this),this._onKeyDown=Zw.bind(this),this._onTouchStart=Kw.bind(this),this._onTouchMove=Qw.bind(this),this._onMouseDown=qw.bind(this),this._onMouseMove=jw.bind(this),this._interceptControlDown=$w.bind(this),this._interceptControlUp=t2.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ux),this.update(),this.state=Ye.NONE}update(e=null){const i=this.object.position;gn.copy(i).sub(this.target),gn.applyQuaternion(this._quat),this._spherical.setFromVector3(gn),this.autoRotate&&this.state===Ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(s)&&isFinite(l)&&(s<-Math.PI?s+=Kn:s>Math.PI&&(s-=Kn),l<-Math.PI?l+=Kn:l>Math.PI&&(l-=Kn),s<=l?this._spherical.theta=Math.max(s,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+l)/2?Math.max(s,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let f=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),f=h!=this._spherical.radius}if(gn.setFromSpherical(this._spherical),gn.applyQuaternion(this._quatInverse),i.copy(this.target).add(gn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=gn.length();h=this._clampDistance(d*this._scale);const p=d-h;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),f=!!p}else if(this.object.isOrthographicCamera){const d=new Y(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),f=p!==this.object.zoom;const _=new Y(this._mouse.x,this._mouse.y,0);_.unproject(this.object),this.object.position.sub(_).add(d),this.object.updateMatrixWorld(),h=gn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(Pc.origin.copy(this.object.position),Pc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Pc.direction))<Gw?this.object.lookAt(this.target):(cx.setFromNormalAndCoplanarPoint(this.object.up,this.target),Pc.intersectPlane(cx,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),f=!0)}return this._scale=1,this._performCursorZoom=!1,f||this._lastPosition.distanceToSquared(this.object.position)>_p||8*(1-this._lastQuaternion.dot(this.object.quaternion))>_p||this._lastTargetPosition.distanceToSquared(this.target)>_p?(this.dispatchEvent(ux),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Kn/60*this.autoRotateSpeed*e:Kn/60/60*this.autoRotateSpeed}_getZoomScale(e){const i=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,i){gn.setFromMatrixColumn(i,0),gn.multiplyScalar(-e),this._panOffset.add(gn)}_panUp(e,i){this.screenSpacePanning===!0?gn.setFromMatrixColumn(i,1):(gn.setFromMatrixColumn(i,0),gn.crossVectors(this.object.up,gn)),gn.multiplyScalar(e),this._panOffset.add(gn)}_pan(e,i){const s=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;gn.copy(l).sub(this.target);let f=gn.length();f*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*f/s.clientHeight,this.object.matrix),this._panUp(2*i*f/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),l=e-s.left,f=i-s.top,h=s.width,d=s.height;this._mouse.x=l/h*2-1,this._mouse.y=-(f/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Kn*this._rotateDelta.x/i.clientHeight),this._rotateUp(Kn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let i=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Kn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Kn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Kn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Kn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._rotateStart.set(s,l)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panStart.set(s,l)}}_handleTouchStartDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(s*s+l*l);this._dollyStart.set(0,f)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const s=this._getSecondPointerPosition(e),l=.5*(e.pageX+s.x),f=.5*(e.pageY+s.y);this._rotateEnd.set(l,f)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(Kn*this._rotateDelta.x/i.clientHeight),this._rotateUp(Kn*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),l=.5*(e.pageY+i.y);this._panEnd.set(s,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const i=this._getSecondPointerPosition(e),s=e.pageX-i.x,l=e.pageY-i.y,f=Math.sqrt(s*s+l*l);this._dollyEnd.set(0,f),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(e.pageX+i.x)*.5,d=(e.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(e){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==e.pointerId)return!0;return!1}_trackPointer(e){let i=this._pointerPositions[e.pointerId];i===void 0&&(i=new ae,this._pointerPositions[e.pointerId]=i),i.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const i=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(e){const i=e.deltaMode,s={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(i){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function Xw(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o)))}function kw(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function Yw(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(aS),this.state=Ye.NONE;break;case 1:const e=this._pointers[0],i=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:i.x,pageY:i.y});break}}function qw(o){let e;switch(o.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case lo.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Ye.DOLLY;break;case lo.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ye.ROTATE}break;case lo.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ye.PAN}break;default:this.state=Ye.NONE}this.state!==Ye.NONE&&this.dispatchEvent(Am)}function jw(o){switch(this.state){case Ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function Ww(o){this.enabled===!1||this.enableZoom===!1||this.state!==Ye.NONE||(o.preventDefault(),this.dispatchEvent(Am),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(aS))}function Zw(o){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(o)}function Kw(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case ro.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(o),this.state=Ye.TOUCH_ROTATE;break;case ro.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(o),this.state=Ye.TOUCH_PAN;break;default:this.state=Ye.NONE}break;case 2:switch(this.touches.TWO){case ro.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Ye.TOUCH_DOLLY_PAN;break;case ro.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Ye.TOUCH_DOLLY_ROTATE;break;default:this.state=Ye.NONE}break;default:this.state=Ye.NONE}this.state!==Ye.NONE&&this.dispatchEvent(Am)}function Qw(o){switch(this._trackPointer(o),this.state){case Ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Ye.NONE}}function Jw(o){this.enabled!==!1&&o.preventDefault()}function $w(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function t2(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const e2=.0015,n2=60,fx=400,i2=200,hx=300,dx=.15,a2=600;function s2({camera:o,controls:e,element:i,state:s,layers:l,spacing:f,fitWidth:h,fitHeight:d,onChange:p}){let _,v,m=0,x=0,M=0,T=0;s.depth=Math.min(s.depth,Math.max(0,l.length-1));const R=X=>((l.length-1)/2-X)*f;function S(){l.forEach((X,q)=>{X.userData.active=!s.inside||q>=s.depth,X.visible=X.userData.active,X.scale.setScalar(1)}),v=void 0,e.enableRotate=e.enablePan=!s.inside}function y(){let X,q;return o instanceof po?(X=o.right,q=o.top):(q=Math.max(.1,o.position.distanceTo(e.target)-f/2)*Math.tan(sm.degToRad(o.fov/2)),X=q*o.aspect),Math.min(X/(h/2),q/(d/2))}function B(){return o.position.clone().sub(e.target).normalize()}function P(X,q,at){s.pending={target:X,direction:q,zoom:at},_={start:performance.now(),fromTarget:e.target.clone(),toTarget:X,fromDir:B(),toDir:q,fromZoom:o.zoom,toZoom:at},e.enabled=!1}function U(X,q,at){const k=o.position.distanceTo(e.target);e.target.copy(X),o.position.copy(X).addScaledVector(q,k),o.zoom=at,o.lookAt(X),o.updateProjectionMatrix(),s.pending=void 0}const z=()=>({target:new Y(0,0,R(s.depth)),direction:new Y(0,0,1)});function O(){P(z().target,z().direction,y())}function L(X){const q=performance.now();if(q-x>i2&&(m=0),x=q,q<M||X===0)return;if(!s.inside){const k=y(),ot=o.zoom*Math.exp(X*e2);X>0&&ot>=k?(s.returnDirection.copy(B()),s.inside=!0,s.depth=0,S(),O(),M=q+fx,p()):(o.zoom=Math.max(dx,Math.min(ot,Math.max(k,o.zoom))),o.updateProjectionMatrix());return}if(m+=X,Math.abs(m)<n2)return;const at=m>0;if(m=0,M=q+fx,at){if(s.depth>=l.length-1)return;const k=l[s.depth];s.depth+=1,S(),k.visible=!0,v={group:k,start:q},O()}else s.depth>0?(s.depth-=1,S(),O()):(s.inside=!1,S(),P(new Y,s.returnDirection.clone(),Math.max(dx,y()*.7)));p()}function F(X){X.preventDefault();const q=X.deltaMode===WheelEvent.DOM_DELTA_PIXEL?1:16;L(-X.deltaY*q*(X.ctrlKey?6:1))}function D(X){if(X.touches.length!==2)return 0;const[q,at]=[X.touches[0],X.touches[1]];return Math.hypot(q.clientX-at.clientX,q.clientY-at.clientY)}function A(X){T=D(X)}function H(X){const q=D(X);!q||!T||(X.preventDefault(),L(Math.log(q/T)*a2),T=q)}i.addEventListener("wheel",F,{passive:!1}),i.addEventListener("touchstart",A,{passive:!0}),i.addEventListener("touchmove",H,{passive:!1}),S(),s.inside?U(z().target,z().direction,y()):s.pending&&U(s.pending.target,s.pending.direction,s.pending.zoom);const it=new ResizeObserver(()=>{s.inside&&(_?_.toZoom=y():U(z().target,z().direction,y()))});return it.observe(i),{shift:()=>s.inside?R(s.depth)-R(0):0,update(){const X=performance.now();if(_){const q=Math.min(1,(X-_.start)/hx),at=1-(1-q)**3,k=o.position.distanceTo(e.target),ot=_.fromDir.clone().lerp(_.toDir,at).normalize();e.target.lerpVectors(_.fromTarget,_.toTarget,at),o.position.copy(e.target).addScaledVector(ot,k),o.zoom=sm.lerp(_.fromZoom,_.toZoom,at),o.lookAt(e.target),o.updateProjectionMatrix(),q===1&&(_=void 0,s.pending=void 0,e.enabled=!0)}if(v){const q=Math.min(1,(X-v.start)/hx);v.group.scale.setScalar(1+q*.5),q===1&&(v.group.visible=!1,v.group.scale.setScalar(1),v=void 0)}},dispose(){it.disconnect(),i.removeEventListener("wheel",F),i.removeEventListener("touchstart",A),i.removeEventListener("touchmove",H)}}}const px={perspective:!1,gap:.08,layerGap:0,opacity:1,labels:"face",highlight:!1,heatmap:!1,isolate:!1,axis:"z",layer:0,view:"iso",sample:!0},lm=.5,r2=3,sS=.7,bl=.5,um=.6,hi=["x","y","z"],o2="#eef5fc",zc=128;function l2(o){const e=document.createElement("canvas"),i=e.getContext("2d"),s="600 64px system-ui, sans-serif",l=r2*sS/lm*zc;i.font=s;const f=Array.from(o);let h=o;for(;f.length>1&&i.measureText(h).width>l-16;)f.pop(),h=f.join("")+"…";e.width=Math.ceil(Math.min(l,i.measureText(h).width+16)),e.height=zc,i.font=s,i.fillStyle="#172b46",i.textAlign="center",i.textBaseline="middle",i.fillText(h,e.width/2,zc/2);const d=new nS(e);return d.colorSpace=Qn,{texture:d,width:e.width/zc*lm}}const mx={x:"#c62828",y:"#2e7d32",z:"#1565c0"};function u2(o,e){const i=document.createElement("canvas"),s=i.getContext("2d"),l="700 64px system-ui, sans-serif";s.font=l,i.width=Math.ceil(Math.min(640,s.measureText(o).width+32)),i.height=96,s.font=l,s.fillStyle=e,s.textAlign="center",s.textBaseline="middle",s.fillText(o,i.width/2,48,i.width-16);const f=new nS(i);f.colorSpace=Qn;const h=new $x({map:f,depthTest:!1}),d=new Uw(h);return d.scale.set(i.width/96*um,um,1),d.renderOrder=2,{sprite:d,material:h,texture:f}}function c2(o,e){return o.layers.flatMap((i,s)=>o.rows.flatMap((l,f)=>o.columns.map((h,d)=>{const p=fm(l.id,h.id,i.id);return{key:p,x:d,y:f,z:s,value:e?String(12+(d*17+f*29+s*11)%89):o.cells[p]??"",label:[Ic(h,d),Bc(l,f),fs(i,s)].join(" / ")}})))}function f2(o,e,i,s){const l=Number(o);if(!e||!o.trim()||!Number.isFinite(l))return new Me(o2);const f=s===i?.5:(l-i)/(s-i);return new Me("#53a8e7").lerp(new Me("#ef9861"),f)}function h2({cells:o,size:e,axisNames:i,layerNames:s,options:l,selected:f,onSelect:h,viewRequest:d,focusRequest:p}){const _=ze.useRef(null),v=ze.useRef(void 0),m=ze.useRef(-1),x=ze.useRef(0),M=ze.useRef({inside:!1,depth:0,returnDirection:new Y(1,.8,1.2).normalize()}),[T,R]=ze.useState({inside:!1,depth:0}),[S,y]=ze.useState("");return ze.useEffect(()=>{const B=_.current;if(!B)return;let P;try{P=new Cw({antialias:!0})}catch{y("이 환경에서는 WebGL을 시작할 수 없습니다.");return}P.setPixelRatio(Math.min(window.devicePixelRatio,2)),P.setClearColor("#f3f6fa"),B.appendChild(P.domElement);const U=new ww,z=[],O=new Map;if(l.labels!=="off")for(const{value:pt}of o){if(!pt||O.has(pt))continue;const xt=l2(pt);O.set(pt,xt),z.push(xt.texture)}const L=Array.from(O.values()).reduce((pt,xt)=>Math.max(pt,xt.width/sS),1),F=new Y(L,1,L),D=F.clone().addScalar(l.gap),A=e.map((pt,xt)=>pt*D.getComponent(xt)+(hi[xt]===l.axis?(pt-1)*l.layerGap:0)),H=Object.fromEntries(hi.map(pt=>{const xt=i==null?void 0:i[pt];return[pt,u2(xt?`${pt.toUpperCase()} · ${xt}`:pt.toUpperCase(),mx[pt])]})),it=Math.max(...hi.map(pt=>H[pt].sprite.scale.x)),X=Math.max(1,Math.hypot(...A)/2+bl+it),q=l.perspective?new di(38,1,.01,X*100):new po(-X,X,X,-X,.01,X*100),at=new Vw(q,P.domElement);at.enableDamping=!0,at.minDistance=.5,at.maxDistance=X*30,at.enableZoom=!1,at.touches.TWO=null;const k=pt=>new Y((pt.x-(e[0]-1)/2)*(D.x+(l.axis==="x"?l.layerGap:0)),-(pt.y-(e[1]-1)/2)*(D.y+(l.axis==="y"?l.layerGap:0)),((e[2]-1)/2-pt.z)*(D.z+(l.axis==="z"?l.layerGap:0))),ot=l.view==="iso"?new Y(1,.8,1.2).normalize():l.view==="x"?new Y(1,0,0):l.view==="y"?new Y(0,1,.001).normalize():new Y(0,0,1),tt=m.current!==d,Mt=x.current!==p;(tt||Mt)&&(M.current.inside=!1,M.current.pending=void 0),m.current=d,x.current=p,Mt&&f?(at.target.copy(k(f)),q.position.copy(at.target).addScaledVector(ot,3),q.zoom=q instanceof po?Math.max(1,X/1.4):1):!tt&&v.current?(at.target.copy(v.current.target),q.position.copy(at.target).addScaledVector(v.current.direction,v.current.distance),q.zoom=v.current.zoom):q.position.copy(ot.multiplyScalar(X*3.6)),q.updateProjectionMatrix(),at.update(),U.add(new Pw("#ffffff","#71839b",2.3));const Et=new Bw("#ffffff",2);Et.position.set(6,9,4),U.add(Et);const Gt=new Mo(F.x,F.y,F.z),se=new Nw(Gt),Se=[],w=[],W=[],vt=Array.from({length:e[2]},()=>new Cl);vt.forEach(pt=>U.add(pt));const ht=[],wt=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],Ot=o.filter(pt=>pt.value.trim()&&Number.isFinite(Number(pt.value))).map(pt=>Number(pt.value)),Ht=Ot.reduce((pt,xt)=>Math.min(pt,xt),1/0),Ct=Ot.reduce((pt,xt)=>Math.max(pt,xt),-1/0);for(const pt of o){if(l.isolate&&pt[l.axis]!==Math.min(l.layer,e[hi.indexOf(l.axis)]-1))continue;const xt=k(pt),Qt=pt.key===(f==null?void 0:f.key),qt=!f||hi.some(de=>hi.filter(Ue=>Ue!==de).every(Ue=>pt[Ue]===f[Ue])),me=l.highlight&&!qt,G=Qt?1:l.opacity*(me?.18:1),At=Qt?new Me("#a3d9ff"):f2(pt.value,l.heatmap,Ht,Ct),ct=new Ow({color:At,transparent:G<1,opacity:G,depthWrite:G>=1,roughness:.7});w.push(ct);const dt=new mi(Gt,ct);dt.position.copy(xt),dt.userData.key=pt.key,vt[pt.z].add(dt),W.push(dt);const Ut=new Tm({color:Qt?"#1285dd":"#829bb3",transparent:G<1,opacity:G});w.push(Ut);const bt=new Lw(se,Ut);bt.position.copy(xt),vt[pt.z].add(bt);const Jt=O.get(pt.value);if(!Jt)continue;const we=l.labels==="face",qe=new ef({map:Jt.texture,transparent:!0,opacity:me?.18:1,depthWrite:!1,depthTest:!we,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});w.push(qe);const ue=new zl(Jt.width,lm);if(Se.push(ue),we){const de=new mi(ue,qe);de.renderOrder=1,vt[pt.z].add(de),ht.push({mesh:de,owner:dt,width:Jt.width})}else for(const de of wt){const Ue=new mi(ue,qe),rn=Math.abs(de.dot(F))/2;Ue.position.copy(xt).addScaledVector(de,rn+.002),Ue.quaternion.setFromUnitVectors(new Y(0,0,1),de),de.y!==0&&(Ue.rotation.z=de.y>0?0:Math.PI),vt[pt.z].add(Ue)}}const Dt=new Y(...A).multiplyScalar(.5),Ce={x:new Y(1,0,0),y:new Y(0,-1,0),z:new Y(0,0,-1)},Q={};for(const pt of hi){const xt=A[hi.indexOf(pt)],Qt=new Fw(Ce[pt],new Y,xt,mx[pt],.35,.22);U.add(Qt),Q[pt]=Qt;const qt=H[pt];U.add(qt.sprite),w.push(qt.material),z.push(qt.texture)}function an(){q.updateMatrixWorld();const pt=q.position.clone().sub(at.target).normalize(),xt=new Y().setFromMatrixColumn(q.matrixWorld,0),Qt=new Y().setFromMatrixColumn(q.matrixWorld,1);hi.forEach((qt,me)=>{const G=Ce[qt],[At,ct]=[0,1,2].filter(ue=>ue!==me);let dt;for(const ue of[-1,1])for(const de of[-1,1]){if(ue*pt.getComponent(At)>1e-6==de*pt.getComponent(ct)>1e-6)continue;const Ue=new Y().setComponent(At,ue*Dt.getComponent(At)).setComponent(ct,de*Dt.getComponent(ct)),rn=new Y().setComponent(At,ue*bl).setComponent(ct,de*bl),vs=Ue.dot(pt)-.01*Ue.dot(Qt)-.005*Ue.dot(xt);(!dt||vs>dt.score)&&(dt={offset:rn,middle:Ue,score:vs})}const Ut=dt!==void 0&&Math.abs(G.dot(pt))<.97,bt=Q[qt],{sprite:Jt}=H[qt];if(bt.visible=Jt.visible=Ut,!dt||!Ut)return;const we=dt.middle.clone().add(dt.offset);qt!=="z"&&(we.z+=Vt.shift()),bt.position.copy(we).addScaledVector(G,-A[me]/2);const qe=new ae(dt.offset.dot(xt),dt.offset.dot(Qt)).normalize();Jt.position.copy(we).addScaledVector(xt,qe.x*(Jt.scale.x/2+.15)).addScaledVector(Qt,qe.y*(Jt.scale.y/2+.15))})}function oe(){const pt=B.clientWidth,xt=Math.max(1,B.clientHeight),Qt=Math.max(.01,pt/xt);if(P.setSize(pt,xt),q instanceof di)q.aspect=Qt;else{const qt=X*1.15*Math.max(1,1/Qt);q.left=-qt*Qt,q.right=qt*Qt,q.top=qt,q.bottom=-qt}q.updateProjectionMatrix()}const ee=new ResizeObserver(oe);ee.observe(B),oe();const Nt=new ae,_e=new sx;let Kt={x:0,y:0},N=!1;function b(pt){N=!pt.isPrimary,pt.isPrimary&&(Kt={x:pt.clientX,y:pt.clientY})}function st(pt){if(N||Math.hypot(pt.clientX-Kt.x,pt.clientY-Kt.y)>5)return;const xt=P.domElement.getBoundingClientRect();Nt.set((pt.clientX-xt.left)/xt.width*2-1,-(pt.clientY-xt.top)/xt.height*2+1),_e.setFromCamera(Nt,q);const Qt=_e.intersectObjects(W.filter(qt=>{var me;return(me=qt.parent)==null?void 0:me.userData.active}))[0];Qt&&h(Qt.object.userData.key)}P.domElement.addEventListener("pointerdown",b),P.domElement.addEventListener("pointerup",st);let yt=0;const St=new sx,_t=new Y,Yt=new ae;let Pt="";function zt(){var me;const pt=[...q.position.toArray(),...q.quaternion.toArray(),q.zoom,q.projectionMatrix.elements[0]].map(G=>G.toFixed(4)).join();if(pt===Pt)return;Pt=pt,q.updateMatrixWorld(),U.updateMatrixWorld();const xt=W.filter(G=>{var At;return((At=G.parent)==null?void 0:At.userData.active)&&G.material.opacity>=1}),Qt=new Y().setFromMatrixColumn(q.matrixWorld,0);function qt(G,At){_t.copy(G).project(q),St.setFromCamera(Yt.set(_t.x,_t.y),q);const ct=St.ray.origin.distanceTo(G);return St.intersectObjects(xt,!1).some(dt=>dt.object!==At&&dt.distance<ct-.01)}for(const{mesh:G,owner:At,width:ct}of ht){if(!((me=At.parent)!=null&&me.userData.active))continue;G.quaternion.copy(q.quaternion);const dt=q instanceof po?q.position.clone().sub(at.target).normalize():q.position.clone().sub(At.position).normalize(),Ut=wt.map(bt=>({normal:bt,facing:bt.dot(dt)})).filter(bt=>bt.facing>.05).map(bt=>({...bt,area:bt.facing*F.x*F.y*F.z/Math.abs(bt.normal.dot(F))})).sort((bt,Jt)=>Jt.area-bt.area);G.visible=Ut.some(({normal:bt})=>{const Jt=At.position.clone().addScaledVector(bt,Math.abs(bt.dot(F))/2),we=[-.45,0,.45].some(qe=>qt(Jt.clone().addScaledVector(Qt,ct*qe),At));return we||G.position.copy(Jt),!we})}}const ve=2*(bl+it+.2),Tt=2*(bl+um+.2),Vt=s2({camera:q,controls:at,element:P.domElement,state:M.current,layers:vt,spacing:D.z+(l.axis==="z"?l.layerGap:0),fitWidth:A[0]+ve,fitHeight:A[1]+Tt,onChange:()=>{Pt="",R({inside:M.current.inside,depth:M.current.depth})}});R({inside:M.current.inside,depth:M.current.depth});function ne(){at.update(),Vt.update(),an(),zt(),P.render(U,q),yt=requestAnimationFrame(ne)}return ne(),()=>{const pt=q.position.clone().sub(at.target);v.current={direction:pt.clone().normalize(),distance:pt.length(),target:at.target.clone(),zoom:q.zoom},cancelAnimationFrame(yt),ee.disconnect(),Vt.dispose(),at.dispose(),P.domElement.removeEventListener("pointerdown",b),P.domElement.removeEventListener("pointerup",st),hi.forEach(xt=>Q[xt].dispose()),Gt.dispose(),se.dispose(),Se.forEach(xt=>xt.dispose()),w.forEach(xt=>xt.dispose()),z.forEach(xt=>xt.dispose()),P.dispose(),P.domElement.remove()}},[o,e,i,l,f,h,d,p]),ft.jsxs("div",{className:"lab-viewport",ref:_,children:[S&&ft.jsx("p",{role:"alert",children:S}),ft.jsx("p",{className:"lab-depth","aria-live":"polite",children:T.inside?ft.jsxs(ft.Fragment,{children:[ft.jsx("span",{children:(i==null?void 0:i.z)||"Z"}),ft.jsx("strong",{children:s[T.depth]}),ft.jsxs("span",{children:[T.depth+1," / ",s.length]})]}):ft.jsx("span",{children:"확대하면 표 보기, 더 확대하면 다음 층"})})]})}function d2({table:o,onChange:e}){const[i,s]=ze.useState(px),[l,f]=ze.useState(""),[h,d]=ze.useState(0),[p,_]=ze.useState(0),v=c2(o,i.sample),m=[o.columns.length,o.rows.length,o.layers.length],x=v.find(S=>S.key===l),M=m[hi.indexOf(i.axis)];function T(S,y){s(B=>({...B,[S]:y}))}function R(S){T("view",S),d(y=>y+1)}return ft.jsxs("section",{className:"cube-lab",children:[ft.jsxs("div",{className:"lab-heading",children:[ft.jsxs("div",{children:[ft.jsx("h1",{children:"큐브 보기 실험실"}),ft.jsx("p",{children:"회전하고 개별 셀을 선택하여 표시 방법을 비교하세요."})]}),ft.jsx("button",{onClick:()=>{s(px),f(""),d(S=>S+1)},children:"초기화"})]}),ft.jsx(Mx,{table:o,onChange:e}),ft.jsxs("div",{className:"lab-layout",children:[ft.jsxs("div",{className:"lab-stage",children:[ft.jsxs("div",{className:"lab-toolbar",children:[ft.jsx("div",{className:"lab-button-group","aria-label":"카메라 방향",children:["iso",...hi].map(S=>ft.jsx("button",{onClick:()=>R(S),children:S==="iso"?"입체":S.toUpperCase()+" 정면"},S))}),ft.jsxs("span",{children:[m.join(" × ")," 셀"]})]}),ft.jsx(h2,{cells:v,size:m,axisNames:o.axisNames,layerNames:o.layers.map(fs),options:i,selected:x,onSelect:f,viewRequest:h,focusRequest:p}),ft.jsxs("div",{className:"lab-selection",children:[ft.jsxs("div",{children:[ft.jsx("small",{children:"선택 셀"}),ft.jsx("strong",{children:(x==null?void 0:x.label)??"큐브를 클릭하세요"})]}),x&&ft.jsxs(ft.Fragment,{children:[ft.jsxs("div",{className:"lab-value",children:[ft.jsx("small",{children:"값"}),i.sample?ft.jsx("b",{children:x.value}):ft.jsx("input",{"aria-label":"선택 셀 값",value:x.value,onChange:S=>e(vx(o,x.key,S.target.value))})]}),ft.jsx("button",{onClick:()=>_(S=>S+1),children:"선택 셀 확대"})]})]})]}),ft.jsxs("aside",{className:"lab-controls",children:[ft.jsx("h2",{children:"보기 설정"}),ft.jsxs("label",{children:["데이터",ft.jsxs("select",{value:i.sample?"sample":"actual",onChange:S=>T("sample",S.target.value==="sample"),children:[ft.jsx("option",{value:"sample",children:"비교용 샘플"}),ft.jsx("option",{value:"actual",children:"내 표 데이터"})]})]}),ft.jsxs("label",{children:["투영",ft.jsxs("select",{value:i.perspective?"perspective":"ortho",onChange:S=>T("perspective",S.target.value==="perspective"),children:[ft.jsx("option",{value:"ortho",children:"직교 투영"}),ft.jsx("option",{value:"perspective",children:"원근 투영"})]})]}),ft.jsxs("label",{children:["텍스트 표시",ft.jsxs("select",{value:i.labels,onChange:S=>T("labels",S.target.value),children:[ft.jsx("option",{value:"face",children:"카메라 방향"}),ft.jsx("option",{value:"surface",children:"큐브 6면"}),ft.jsx("option",{value:"off",children:"숨기기"})]})]}),ft.jsxs("label",{children:["셀 간격 ",ft.jsx("output",{children:i.gap.toFixed(2)}),ft.jsx("input",{type:"range",min:"0.02",max:"0.9",step:"0.02",value:i.gap,onChange:S=>T("gap",Number(S.target.value))})]}),ft.jsxs("label",{children:["층 간격 ",ft.jsx("output",{children:i.layerGap.toFixed(1)}),ft.jsx("input",{type:"range",min:"0",max:"2",step:"0.1",value:i.layerGap,onChange:S=>T("layerGap",Number(S.target.value))})]}),ft.jsxs("label",{children:["셀 투명도 ",ft.jsxs("output",{children:[Math.round(i.opacity*100),"%"]}),ft.jsx("input",{type:"range",min:"0.1",max:"1",step:"0.05",value:i.opacity,onChange:S=>T("opacity",Number(S.target.value))})]}),ft.jsxs("label",{children:["층 축",ft.jsx("select",{value:i.axis,onChange:S=>s(y=>({...y,axis:S.target.value,layer:0})),children:hi.map(S=>ft.jsx("option",{value:S,children:S.toUpperCase()},S))})]}),ft.jsxs("label",{className:"lab-check",children:[ft.jsx("input",{type:"checkbox",checked:i.isolate,onChange:S=>T("isolate",S.target.checked)}),"특정 층만 표시"]}),ft.jsxs("label",{children:["층 번호 ",ft.jsx("output",{children:Math.min(i.layer+1,M)}),ft.jsx("input",{type:"range",min:"0",max:Math.max(0,M-1),value:Math.min(i.layer,M-1),onChange:S=>T("layer",Number(S.target.value))})]}),ft.jsxs("label",{className:"lab-check",children:[ft.jsx("input",{type:"checkbox",checked:i.highlight,onChange:S=>T("highlight",S.target.checked)}),"선택 셀 및 축 강조"]}),ft.jsxs("label",{className:"lab-check",children:[ft.jsx("input",{type:"checkbox",checked:i.heatmap,onChange:S=>T("heatmap",S.target.checked)}),"데이터 색상 표시"]}),i.heatmap&&ft.jsxs("div",{className:"lab-legend",children:[ft.jsx("span",{children:"낮음"}),ft.jsx("i",{}),ft.jsx("span",{children:"높음"})]})]})]})]})}function p2(){const[o,e]=ze.useState(),[i,s]=ze.useState(!1),[l,f]=ze.useState(!0),[h,d]=ze.useState(""),p=ze.useRef(0);ze.useEffect(()=>{Zv().then(v=>e(v??qv())).catch(()=>{f(!1),d("저장된 표를 불러오지 못했습니다. 지금 입력한 내용은 저장되지 않습니다."),e(qv())})},[]),ze.useEffect(()=>iT(()=>{Zv().then(v=>v&&e(v)).catch(()=>d("다른 탭의 변경을 불러오지 못했습니다. 새로고침해 주세요."))}),[]),ze.useEffect(()=>{const v=m=>{p.current>0&&m.preventDefault()};return window.addEventListener("beforeunload",v),()=>window.removeEventListener("beforeunload",v)},[]);function _(v){e(v),l&&(p.current+=1,sT(v).then(()=>d("")).catch(()=>d("저장에 실패했습니다. 새로고침하면 최근 변경이 사라질 수 있습니다.")).finally(()=>p.current-=1))}return ft.jsxs(ft.Fragment,{children:[ft.jsxs("header",{className:"app-header",children:[ft.jsx("strong",{children:"Cubrix"}),ft.jsx("b",{children:"3차원 표"}),ft.jsx("span",{children:"입력하면 이 브라우저에 자동 저장됩니다"}),ft.jsxs("nav",{className:"app-view-switch","aria-label":"보기 전환",children:[ft.jsx("button",{"aria-pressed":!i,onClick:()=>s(!1),children:"표 편집"}),ft.jsx("button",{"aria-pressed":i,onClick:()=>s(!0),children:"큐브 실험"})]})]}),ft.jsxs("main",{children:[h&&ft.jsx("p",{className:"error",role:"alert",children:h}),o&&(i?ft.jsx(d2,{table:o,onChange:_}):ft.jsx(hT,{table:o,onChange:_}))]})]})}KE.createRoot(document.getElementById("root")).render(ft.jsx(ze.StrictMode,{children:ft.jsx(p2,{})}));
